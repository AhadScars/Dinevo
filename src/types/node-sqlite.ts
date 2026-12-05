declare module "node:sqlite" {
  export class DatabaseSync {
    constructor(path: string, options?: { readOnly?: boolean; timeout?: number });
    close(): void;
    exec(sql: string): void;
    prepare(sql: string): StatementSync;
  }

  export class StatementSync {
    setReturnArrays(enabled: boolean): this;
    all(...params: ReadonlyArray<string | number | bigint | null | Uint8Array>): unknown[][];
    get(...params: ReadonlyArray<string | number | bigint | null | Uint8Array>): unknown[] | undefined;
    run(...params: ReadonlyArray<string | number | bigint | null | Uint8Array>): {
      changes: number | bigint;
      lastInsertRowid: number | bigint;
    };
  }
}
