import postgres from "postgres";

export type SqlValue = string | number | bigint | null | boolean | Uint8Array;

export type Sql = {
  exec(sql: string): Promise<void>;
  all(sql: string, params?: readonly SqlValue[]): Promise<unknown[][]>;
  get(sql: string, params?: readonly SqlValue[]): Promise<unknown[] | undefined>;
  run(sql: string, params?: readonly SqlValue[]): Promise<number>;
};

/** Turn SQLite `?` binds into Postgres `$1` binds. Quoted text is left as it is. */
export function toPostgres(sql: string): string {
  let out = "";
  let index = 0;
  for (let i = 0; i < sql.length; i++) {
    const char = sql[i];
    if (char === "'") {
      out += char;
      i += 1;
      while (i < sql.length) {
        out += sql[i];
        if (sql[i] === "'") {
          if (sql[i + 1] === "'") {
            out += sql[i + 1];
            i += 2;
            continue;
          }
          break;
        }
        i += 1;
      }
      continue;
    }
    if (char === "?") {
      index += 1;
      out += `$${index}`;
      continue;
    }
    out += char;
  }
  return out;
}

function splitSql(sql: string): string[] {
  return sql
    .split(";")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

function bind(params: readonly SqlValue[] = []): SqlValue[] {
  return params.map((value) => (value === undefined ? null : value));
}

/**
 * Transaction pooler (6543) accepts a parameterized read, then leaves the next
 * update waiting on the server. Session pooler (5432) finishes that update.
 */
function sessionPooler(url: string): string {
  const at = url.lastIndexOf("@");
  if (at < 0) return url;
  const tail = url.slice(at + 1);
  const marker = ".pooler.supabase.com:6543/";
  const port = tail.indexOf(marker);
  if (port < 0) return url;
  return url.slice(0, at + 1) + tail.replace(marker, ".pooler.supabase.com:5432/");
}

/** One pooled connection. Prepared statements stay off so a recycled session is safe. */
export function openPostgres(url: string): { sql: Sql; close: () => Promise<void> } {
  const pg = postgres(sessionPooler(url), {
    prepare: false,
    // Transaction pooler cannot describe types. Fetching them stalls the first query.
    fetch_types: false,
    max: 1,
    ssl: "require",
    connect_timeout: 15,
    idle_timeout: 5,
    // A cold connection to the Seoul pool can take longer than a few seconds.
    query_timeout: 20,
    onnotice: false,
  });

  async function query(text: string, params?: readonly SqlValue[]) {
    return pg.unsafe(toPostgres(text), bind(params) as never[]);
  }

  const sql: Sql = {
    async exec(text) {
      for (const statement of splitSql(text)) await pg.unsafe(statement);
    },
    async all(text, params) {
      const result = await query(text, params);
      return result.map((row) => Object.values(row as Record<string, unknown>));
    },
    async get(text, params) {
      const rows = await this.all(text, params);
      return rows[0];
    },
    async run(text, params) {
      const result = await query(text, params);
      return Number(result.count ?? 0);
    },
  };

  return {
    sql,
    close: () => pg.end({ timeout: 5 }),
  };
}
