const lines = [
  "M40 180l70-40 60 30 80-70 70 20 80-50",
  "M110 140l40 70 90-20 50 60",
  "M250 100l30 80 90-10",
];

const nodes: Array<[number, number, boolean]> = [
  [40, 180, false],
  [110, 140, false],
  [170, 170, false],
  [250, 100, true],
  [320, 120, false],
  [400, 70, false],
  [150, 210, false],
  [240, 190, false],
  [290, 250, false],
  [280, 180, false],
  [370, 170, false],
];

export function NetworkMark({
  className = "network-web pointer-events-none absolute -top-8 -left-8 hidden h-64 w-[30rem] text-[#2f6bff] lg:block",
  line = "currentColor",
  signal = "#2f6bff",
  node = "#0b1f44",
  core = "#2f6bff",
}: {
  className?: string;
  line?: string;
  signal?: string;
  node?: string;
  core?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 460 300" fill="none" aria-hidden="true">
      <g stroke={line} strokeWidth="1.25" strokeOpacity="0.28">
        {lines.map((d, index) => (
          <path key={d} d={d} pathLength={1} className="network-line" style={{ animationDelay: `${index * 0.28}s` }} />
        ))}
      </g>
      <g stroke={signal} strokeWidth="1.7" strokeLinecap="round">
        {lines.map((d, index) => (
          <path key={d} d={d} pathLength={1} className="network-signal" style={{ animationDelay: `${1.1 + index * 0.7}s` }} />
        ))}
      </g>
      {nodes.map(([x, y, isCore], index) => (
        <g key={`${x}-${y}`}>
          {isCore ? <circle className="network-ping" cx={x} cy={y} r="6" style={{ stroke: core }} /> : null}
          <circle className="network-node" cx={x} cy={y} r={isCore ? 6 : 4} fill={isCore ? core : node} style={{ animationDelay: `${index * 0.16}s` }} />
        </g>
      ))}
    </svg>
  );
}
