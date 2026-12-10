const dotSpots = [
  ["12%", "18%"],
  ["78%", "14%"],
  ["88%", "46%"],
  ["8%", "62%"],
  ["70%", "78%"],
  ["22%", "84%"],
  ["46%", "12%"],
  ["92%", "72%"],
];

export function SoftDots() {
  return (
    <span className="soft-dots" aria-hidden="true">
      {dotSpots.map(([left, top], index) => (
        <i key={`${left}-${top}`} style={{ left, top, animationDelay: `${index * 0.18}s` }} />
      ))}
    </span>
  );
}

export function CardRings() {
  return (
    <span className="card-rings" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
