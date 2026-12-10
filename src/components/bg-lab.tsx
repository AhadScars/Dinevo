"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { NetworkMark } from "@/components/network-mark";

type Tile = { id: number; name: string; kind: string; style: CSSProperties };
type Network = { id: number; name: string; bg: string; line: string; signal: string; node: string; core: string };
type CardScan = { id: number; name: string; kind: string; bg: string; line: string };
type QrMarkTile = { id: number; name: string; kind: string; stage: string; card: string; ink: string; accent: string; line: string };

const navy = ["#12284f", "#16315f", "#1a3d78", "#1e4a8c", "#244e96", "#0e2a58"];
const glow = ["#9eb6ff", "#7aa0ff", "#c5d4f5", "#2f6bff"];

function buildTiles(start: number): Tile[] {
  const list: Tile[] = [];
  const add = (name: string, kind: string, style: Record<string, string>) => {
    list.push({ id: start + list.length + 1, name, kind, style: style as CSSProperties });
  };

  for (const angle of [18, 42, 70, 96, 124, 150, 168]) {
    add(`Sheen ${angle}°`, "lab-sheen", { "--angle": `${angle}deg`, "--mid": "#1a3d78", "--dur": `${4 + (angle % 4)}s` });
    add(`Soft sheen ${angle}°`, "lab-sheen", { "--angle": `${angle}deg`, "--mid": "rgba(158,182,255,0.55)", "--dur": `${6 + (angle % 3)}s` });
  }

  const pans: Array<[string, string, string]> = [
    ["#1a3d78", "#0b1f44", "28deg"],
    ["#16315f", "#244e96", "90deg"],
    ["#0e2a58", "#1e4a8c", "140deg"],
    ["#1a3d78", "#9eb6ff", "200deg"],
    ["#12284f", "#2f6bff", "320deg"],
  ];
  pans.forEach(([c1, c2, angle], index) => {
    add(`Pan ${angle}`, "lab-pan", { "--angle": angle, "--mid": c1, "--mid2": c2, "--dur": `${7 + index}s` });
    add(`Slow pan ${angle}`, "lab-pan", { "--angle": angle, "--mid": c2, "--mid2": "#0b1f44", "--dur": `${12 + index}s` });
  });

  const spots = ["18% 20%", "82% 18%", "50% 50%", "16% 78%", "84% 80%", "50% 8%", "6% 48%", "94% 42%", "32% 62%", "70% 34%"];
  spots.forEach((spot, index) => {
    const [x, y] = spot.split(" ");
    add(`Glow ${spot}`, "lab-radial", { "--x": x, "--y": y, "--mid": index % 2 ? glow[index % glow.length] : navy[index % navy.length], "--dur": `${4.5 + (index % 4)}s` });
  });

  for (let index = 0; index < 10; index += 1) {
    add(`Orbs ${index + 1}`, "lab-orbs", {
      "--x": `${8 + (index % 5) * 6}%`,
      "--y": `${10 + (index % 4) * 8}%`,
      "--s": `${46 + index * 6}px`,
      "--dx": `${index % 2 ? 18 : -22}px`,
      "--dy": `${index % 3 ? -16 : 20}px`,
      "--mid": navy[index % navy.length],
      "--mid2": glow[index % glow.length],
      "--dur": `${5 + (index % 4)}s`,
    });
  }

  for (let index = 0; index < 8; index += 1) {
    add(`Spin ${index + 1}`, "lab-conic", { "--mid": navy[index % navy.length], "--mid2": glow[index % glow.length], "--dur": `${8 + index * 2}s` });
  }

  [12, 28, 45, 70, 100, 125, 150, 175].forEach((angle, index) => {
    add(`Stripes ${angle}°`, "lab-stripes", { "--angle": `${angle}deg`, "--mid": index % 2 ? "#1e4a8c" : "rgba(158,182,255,0.35)", "--dur": `${3 + index}s` });
  });

  [12, 16, 20, 26, 32, 14, 22, 28].forEach((gap, index) => {
    add(`Dots ${gap}`, "lab-dots", { "--gap": `${gap}px`, "--mid": index % 2 ? "#9eb6ff" : "#1e4a8c", "--dur": `${4 + (index % 5)}s` });
  });

  for (let index = 0; index < 6; index += 1) {
    add(`Wave ${index + 1}`, "lab-wave", { "--mid": navy[index], "--mid2": glow[index % glow.length], "--dur": `${5 + index}s` });
  }

  ["50% 50%", "20% 30%", "80% 28%", "24% 74%", "78% 72%", "50% 20%"].forEach((spot, index) => {
    const [x, y] = spot.split(" ");
    add(`Ripple ${spot}`, "lab-ripple", { "--x": x, "--y": y, "--mid": index % 2 ? "#9eb6ff" : "#2f6bff", "--dur": `${2.4 + index * 0.4}s` });
  });

  for (let index = 0; index < 3; index += 1) {
    add(`Scan down ${index + 1}`, "lab-scan", { "--mid": index === 2 ? "rgba(47,107,255,0.75)" : "rgba(158,182,255,0.45)", "--dur": `${2.2 + index}s` });
    add(`Scan across ${index + 1}`, "lab-scan-x", { "--mid": index === 0 ? "rgba(26,61,120,0.95)" : "rgba(158,182,255,0.4)", "--dur": `${2.6 + index}s` });
  }

  const mesh = [
    ["15% 20%", "80% 70%"],
    ["70% 15%", "20% 80%"],
    ["40% 40%", "85% 30%"],
    ["10% 75%", "60% 20%"],
    ["90% 50%", "25% 40%"],
    ["50% 10%", "50% 90%"],
    ["30% 55%", "75% 45%"],
    ["8% 40%", "92% 60%"],
  ];
  mesh.forEach(([a, b], index) => {
    const [x, y] = a.split(" ");
    const [x2, y2] = b.split(" ");
    add(`Mesh ${index + 1}`, "lab-mesh", { "--x": x, "--y": y, "--x2": x2, "--y2": y2, "--mid": navy[index % navy.length], "--mid2": glow[index % glow.length], "--dur": `${6 + (index % 4)}s` });
  });

  navy.forEach((mid, index) => {
    add(`Breathe ${index + 1}`, "lab-breathe", { "--mid": mid, "--dur": `${3.5 + index * 0.6}s` });
  });

  ["0% 0%", "100% 0%", "0% 100%", "100% 100%", "50% 0%", "0% 50%", "100% 50%", "50% 100%"].forEach((spot, index) => {
    const [x, y] = spot.split(" ");
    add(`Corner ${spot}`, "lab-corner", { "--x": x, "--y": y, "--mid": index % 2 ? glow[index % glow.length] : navy[index % navy.length], "--dur": `${4 + (index % 3)}s` });
  });

  for (let index = 0; index < 6; index += 1) {
    add(`Lines ${index + 1}`, "lab-bars", { "--mid": index % 2 ? "rgba(158,182,255,0.4)" : "#16315f", "--dur": `${3 + index}s` });
  }

  [18, 24, 30, 16, 28, 36].forEach((gap, index) => {
    add(`Diamond ${gap}`, "lab-diamond", { "--gap": `${gap}px`, "--mid": index % 2 ? "rgba(158,182,255,0.28)" : "#1a3d78", "--dur": `${4 + index}s` });
  });

  [25, 50, 75, 110, 140, 160].forEach((angle, index) => {
    add(`Cross ${angle}°`, "lab-cross", { "--angle": `${angle}deg`, "--mid": "rgba(158,182,255,0.55)", "--mid2": "#1e4a8c", "--dur": `${5 + index}s` });
  });

  return list;
}

const networkSource = [
  { name: "Network, same as Vision", bg: "#f4f7ff", line: "#2f6bff", signal: "#2f6bff", node: "#0b1f44", core: "#2f6bff" },
  { name: "Network ice on navy", bg: "#0b1f44", line: "#9eb6ff", signal: "#d5e2f5", node: "#9eb6ff", core: "#2f6bff" },
  { name: "Network blue on navy", bg: "#0b1f44", line: "#2f6bff", signal: "#9eb6ff", node: "#ffffff", core: "#2f6bff" },
  { name: "Network soft navy", bg: "#12284f", line: "#7aa0ff", signal: "#2f6bff", node: "#c5d4f5", core: "#9eb6ff" },
  { name: "Network deep", bg: "#0b1f44", line: "#1e4a8c", signal: "#7aa0ff", node: "#c5d4f5", core: "#2f6bff" },
  { name: "Network pale lines", bg: "#0e2a58", line: "#c5d4f5", signal: "#2f6bff", node: "#9eb6ff", core: "#ffffff" },
];

const cardSource = [
  { name: "Scan down", kind: "labq-down", bg: "#0b1f44", line: "#9eb6ff" },
  { name: "Scan up", kind: "labq-up", bg: "#0b1f44", line: "#9eb6ff" },
  { name: "Slow glow", kind: "labq-glow", bg: "#0b1f44", line: "#7aa0ff" },
  { name: "Wide wash", kind: "labq-wash", bg: "#0b1f44", line: "#1a3d78" },
  { name: "Deep glow", kind: "labq-glow", bg: "#12284f", line: "#2f6bff" },
  { name: "Corner frame", kind: "labq-frame", bg: "#0b1f44", line: "#9eb6ff" },
  { name: "Rings", kind: "labq-ringcard", bg: "#0b1f44", line: "#2f6bff" },
  { name: "Rings from the top right", kind: "labq-corner-rings", bg: "#0b1f44", line: "#2f6bff" },
  { name: "Soft dots", kind: "labq-dotcard", bg: "#0e2a58", line: "#9eb6ff" },
  { name: "Edge draw", kind: "labq-draw", bg: "#0b1f44", line: "#9eb6ff" },
];

const markSource = [
  { name: "QR scan down", kind: "labm-down", stage: "#f4f7ff", card: "#ffffff", ink: "#0b1f44", accent: "#2f6bff", line: "#2f6bff" },
  { name: "QR scan up", kind: "labm-up", stage: "#f4f7ff", card: "#ffffff", ink: "#0b1f44", accent: "#2f6bff", line: "#2f6bff" },
  { name: "QR slow glow", kind: "labm-glow", stage: "#f4f7ff", card: "#ffffff", ink: "#0b1f44", accent: "#2f6bff", line: "#2f6bff" },
  { name: "QR navy scan", kind: "labm-down", stage: "#0b1f44", card: "#0b1f44", ink: "#d5e2f5", accent: "#9eb6ff", line: "#9eb6ff" },
  { name: "QR deep scan", kind: "labm-glow", stage: "#0e2a58", card: "#12284f", ink: "#c5d4f5", accent: "#2f6bff", line: "#7aa0ff" },
  { name: "QR scanner frame", kind: "labm-frame", stage: "#f4f7ff", card: "#ffffff", ink: "#0b1f44", accent: "#2f6bff", line: "#2f6bff" },
  { name: "QR scan rings", kind: "labm-rings", stage: "#f4f7ff", card: "#ffffff", ink: "#0b1f44", accent: "#2f6bff", line: "#2f6bff" },
  { name: "QR lights", kind: "labm-bits", stage: "#0b1f44", card: "#0b1f44", ink: "#d5e2f5", accent: "#2f6bff", line: "#9eb6ff" },
  { name: "QR draw on", kind: "labm-draw", stage: "#f4f7ff", card: "#ffffff", ink: "#0b1f44", accent: "#2f6bff", line: "#2f6bff" },
];

const networks: Network[] = networkSource.map((item, index) => ({ ...item, id: index + 1 }));
const cards: CardScan[] = cardSource.map((item, index) => ({ ...item, id: networks.length + index + 1 }));
const marks: QrMarkTile[] = markSource.map((item, index) => ({ ...item, id: networks.length + cards.length + index + 1 }));
const tiles = buildTiles(networks.length + cards.length + marks.length);
const total = networks.length + cards.length + marks.length + tiles.length;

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

function LabQr({ ink, accent, bits = false, draw = false }: { ink: string; accent: string; bits?: boolean; draw?: boolean }) {
  const delays = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1.05, 1.2, 1.35];
  let bit = 0;
  const cell = (x: number, y: number, tone: string) => {
    const delay = delays[bit % delays.length];
    bit += 1;
    return <rect x={x} y={y} width="4" height="4" fill={tone} className={bits ? "labm-bit" : undefined} style={bits ? { animationDelay: `${delay}s` } : undefined} />;
  };
  return (
    <svg viewBox="0 0 64 64" className="h-[78%] w-[78%]" aria-hidden="true">
      <rect x="6" y="6" width="16" height="16" rx="2" fill="none" stroke={ink} strokeWidth="2.4" className={draw ? "labm-finder" : undefined} />
      <rect x="10" y="10" width="8" height="8" fill={ink} className={draw ? "labm-finder-fill" : undefined} />
      <rect x="42" y="6" width="16" height="16" rx="2" fill="none" stroke={ink} strokeWidth="2.4" className={draw ? "labm-finder" : undefined} />
      <rect x="46" y="10" width="8" height="8" fill={ink} className={draw ? "labm-finder-fill" : undefined} />
      <rect x="6" y="42" width="16" height="16" rx="2" fill="none" stroke={ink} strokeWidth="2.4" className={draw ? "labm-finder" : undefined} />
      <rect x="10" y="46" width="8" height="8" fill={ink} className={draw ? "labm-finder-fill" : undefined} />
      {cell(30, 8, accent)}
      {cell(30, 16, ink)}
      {cell(38, 30, accent)}
      {cell(46, 30, ink)}
      {cell(54, 30, accent)}
      {cell(30, 38, ink)}
      {cell(30, 46, accent)}
      {cell(38, 46, ink)}
      {cell(46, 46, accent)}
      {cell(54, 46, ink)}
      {cell(38, 54, accent)}
      {cell(46, 54, ink)}
    </svg>
  );
}

function Badge({ id, light = false }: { id: number; light?: boolean }) {
  return <span className={`absolute top-2 left-2 z-10 rounded-full px-2 py-0.5 text-xs font-semibold ${light ? "bg-[#0b1f44] text-white" : "bg-white text-[#0b1f44]"}`}>{id}</span>;
}

function NetworkFace({ item, large = false }: { item: Network; large?: boolean }) {
  return (
    <span className={`relative block overflow-hidden rounded-2xl ${large ? "h-52 sm:h-64" : "h-40"}`} style={{ backgroundColor: item.bg }}>
      <NetworkMark className="pointer-events-none absolute inset-0 h-full w-full" line={item.line} signal={item.signal} node={item.node} core={item.core} />
      <Badge id={item.id} light={item.bg === "#f4f7ff"} />
    </span>
  );
}

function CardFace({ item }: { item: CardScan }) {
  const rings = item.kind === "labq-ringcard" || item.kind === "labq-corner-rings";
  return (
    <span className={`labq-stage ${item.kind}`} style={{ backgroundColor: item.bg, ["--line" as string]: item.line }}>
      {rings ? <span className="labq-rings" aria-hidden="true"><i /><i /><i /></span> : null}
      {item.kind === "labq-frame" ? <span className="labq-brackets" aria-hidden="true"><i /><i /><i /><i /></span> : null}
      {item.kind === "labq-dotcard" ? (
        <span className="labq-dots" aria-hidden="true">
          {dotSpots.map(([left, top], index) => <i key={`${left}-${top}`} style={{ left, top, animationDelay: `${index * 0.18}s` }} />)}
        </span>
      ) : null}
      {item.kind === "labq-draw" ? (
        <svg className="labq-draw-frame" viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="95" height="65" rx="4" pathLength={1} className="labq-finder" />
        </svg>
      ) : null}
      {item.kind === "labq-down" || item.kind === "labq-up" || item.kind === "labq-glow" || item.kind === "labq-wash" ? <span className="labq-line" aria-hidden="true" /> : null}
      <span className="labq-copy">
        <span className="labq-kicker">For your guests</span>
        <span className="labq-title">Guests read the menu.</span>
        <span className="labq-body">The waiter takes the order.</span>
      </span>
      <Badge id={item.id} />
    </span>
  );
}

function MarkFace({ item }: { item: QrMarkTile }) {
  return (
    <span className={`labm-stage ${item.kind}`} style={{ backgroundColor: item.stage, ["--line" as string]: item.line }}>
      {item.kind === "labm-rings" ? <span className="labm-rings" aria-hidden="true"><i /><i /><i /></span> : null}
      {item.kind === "labm-frame" ? <span className="labm-brackets" aria-hidden="true"><i /><i /><i /><i /></span> : null}
      <span className="labm-card" style={{ backgroundColor: item.card, borderColor: item.card === "#ffffff" ? "#e5e7eb" : "#1e4a8c" }}>
        <LabQr ink={item.ink} accent={item.accent} bits={item.kind === "labm-bits"} draw={item.kind === "labm-draw"} />
        <span className="labm-line" />
      </span>
      <Badge id={item.id} light={item.stage !== "#f4f7ff"} />
    </span>
  );
}

const css = `
.lab-stage { position: relative; height: 7.5rem; overflow: hidden; border-radius: 1rem; background-color: #0b1f44; }
.lab-sheen { background-image: linear-gradient(var(--angle), transparent 36%, var(--mid) 50%, transparent 64%); background-size: 240% 240%; animation: lab-sheen var(--dur) ease-in-out infinite; }
.lab-pan { background-image: linear-gradient(var(--angle), #0b1f44, var(--mid), var(--mid2), #0b1f44); background-size: 240% 240%; animation: lab-pan var(--dur) ease-in-out infinite alternate; }
.lab-radial { background-image: radial-gradient(circle at var(--x) var(--y), var(--mid), transparent 58%); background-repeat: no-repeat; animation: lab-radial var(--dur) ease-in-out infinite; }
.lab-orbs::before, .lab-orbs::after { content: ""; position: absolute; width: var(--s); height: var(--s); border-radius: 999px; background: var(--mid); filter: blur(12px); animation: lab-float var(--dur) ease-in-out infinite alternate; }
.lab-orbs::before { left: var(--x); top: var(--y); }
.lab-orbs::after { right: var(--x); bottom: var(--y); background: var(--mid2); animation-duration: calc(var(--dur) * 1.25); }
.lab-conic::before { content: ""; position: absolute; inset: -55%; background: conic-gradient(from 0deg, #0b1f44, var(--mid), #0b1f44 42%, var(--mid2), #0b1f44); animation: lab-spin var(--dur) linear infinite; }
.lab-stripes { background-image: repeating-linear-gradient(var(--angle), #0b1f44 0 11px, var(--mid) 11px 13px); animation: lab-drift var(--dur) linear infinite; }
.lab-dots { background-image: radial-gradient(circle, var(--mid) 1.4px, transparent 1.6px); background-size: var(--gap) var(--gap); animation: lab-drift var(--dur) linear infinite; }
.lab-wave { background-image: radial-gradient(120% 80% at 50% 120%, var(--mid) 0%, transparent 60%), radial-gradient(90% 60% at 50% -20%, var(--mid2) 0%, transparent 55%); background-repeat: no-repeat; animation: lab-wave var(--dur) ease-in-out infinite; }
.lab-ripple::before, .lab-ripple::after { content: ""; position: absolute; left: var(--x); top: var(--y); width: 18px; height: 18px; margin: -9px 0 0 -9px; border: 2px solid var(--mid); border-radius: 999px; animation: lab-ripple var(--dur) ease-out infinite; }
.lab-ripple::after { animation-delay: calc(var(--dur) * -0.5); }
.lab-scan::after, .lab-scan-x::after { content: ""; position: absolute; background: linear-gradient(var(--dir, 180deg), transparent, var(--mid), transparent); }
.lab-scan::after { left: 0; right: 0; height: 24%; animation: lab-scan-y var(--dur) ease-in-out infinite; }
.lab-scan-x::after { top: 0; bottom: 0; width: 24%; --dir: 90deg; animation: lab-scan-x var(--dur) ease-in-out infinite; }
.lab-mesh { background-image: radial-gradient(circle at var(--x) var(--y), var(--mid), transparent 46%), radial-gradient(circle at var(--x2) var(--y2), var(--mid2), transparent 42%); animation: lab-mesh var(--dur) ease-in-out infinite alternate; }
.lab-breathe { animation: lab-breathe var(--dur) ease-in-out infinite; }
.lab-corner { background-image: radial-gradient(circle at var(--x) var(--y), var(--mid), transparent 58%); background-repeat: no-repeat; animation: lab-corner var(--dur) ease-in-out infinite alternate; }
.lab-bars { background-image: repeating-linear-gradient(#0b1f44 0 8px, var(--mid) 8px 10px); animation: lab-bars var(--dur) linear infinite; }
.lab-diamond { background-color: #0b1f44; background-image: linear-gradient(45deg, var(--mid) 25%, transparent 25%), linear-gradient(-45deg, var(--mid) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--mid) 75%), linear-gradient(-45deg, transparent 75%, var(--mid) 75%); background-size: var(--gap) var(--gap); background-position: 0 0, 0 12px, 12px -12px, -12px 0; animation: lab-diamond var(--dur) linear infinite; }
.lab-cross { background-image: linear-gradient(var(--angle), transparent 42%, var(--mid) 50%, transparent 58%), linear-gradient(calc(var(--angle) + 90deg), transparent 42%, var(--mid2) 50%, transparent 58%); background-size: 220% 220%, 220% 220%; animation: lab-cross var(--dur) linear infinite; }
@keyframes lab-sheen { from { background-position: 130% 0; } to { background-position: -130% 0; } }
@keyframes lab-pan { from { background-position: 0% 40%; } to { background-position: 100% 60%; } }
@keyframes lab-radial { 0%, 100% { background-size: 55% 55%; } 50% { background-size: 150% 150%; } }
@keyframes lab-float { to { transform: translate(var(--dx), var(--dy)) scale(1.18); } }
@keyframes lab-spin { to { transform: rotate(1turn); } }
@keyframes lab-drift { to { background-position: 36px 28px; } }
@keyframes lab-wave { 0%, 100% { background-position: 0 10px, 0 0; } 50% { background-position: 0 -18px, 0 14px; } }
@keyframes lab-ripple { 0% { transform: scale(0.4); opacity: 0.75; } 100% { transform: scale(12); opacity: 0; } }
@keyframes lab-scan-y { from { top: -30%; } to { top: 110%; } }
@keyframes lab-scan-x { from { left: -30%; } to { left: 110%; } }
@keyframes lab-mesh { to { background-position: 10% -8%, -10% 12%; } }
@keyframes lab-breathe { 0%, 100% { box-shadow: inset 0 0 0 0 transparent; } 50% { box-shadow: inset 0 0 46px 10px var(--mid); } }
@keyframes lab-corner { from { background-size: 60% 60%; } to { background-size: 160% 160%; } }
@keyframes lab-bars { to { background-position: 0 22px; } }
@keyframes lab-diamond { to { background-position: 28px 28px, 28px 40px, 40px 16px, 16px 28px; } }
@keyframes lab-cross { from { background-position: 120% 0, 0 120%; } to { background-position: -120% 0, 100% -120%; } }
.labq-stage { position: relative; display: block; min-height: 11.5rem; overflow: hidden; border-radius: 1rem; isolation: isolate; }
.labq-copy { position: relative; z-index: 2; display: block; padding: 1.6rem 1rem 1rem; }
.labq-kicker { display: block; font-size: 0.68rem; letter-spacing: 0.16em; text-transform: uppercase; color: #9eb6ff; }
.labq-title { display: block; margin-top: 0.35rem; font-size: 1.05rem; line-height: 1.25; font-weight: 600; color: #fff; }
.labq-body { display: block; margin-top: 0.35rem; font-size: 0.8rem; line-height: 1.45; color: #c9d4e8; }
.labq-line { position: absolute; z-index: 1; right: 0; left: 0; height: 2px; background: var(--line); box-shadow: 0 0 16px var(--line); pointer-events: none; animation: labq-down 2.6s ease-in-out infinite; }
.labq-up .labq-line { animation-name: labq-up; }
.labq-glow .labq-line { height: 3px; animation-duration: 3.8s; box-shadow: 0 0 18px var(--line), 0 0 36px var(--line); }
.labq-wash .labq-line { height: 34%; background: linear-gradient(180deg, transparent, var(--line), transparent); box-shadow: none; opacity: 0.55; }
.labq-rings, .labq-dots, .labq-brackets, .labq-draw-frame { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.labq-rings i { position: absolute; top: 50%; left: 50%; width: 8rem; height: 8rem; border: 1.5px solid var(--line); border-radius: 999px; opacity: 0; animation: labq-ring 4.4s ease-out infinite; }
.labq-rings i:nth-child(2) { animation-delay: 1.45s; }
.labq-rings i:nth-child(3) { animation-delay: 2.9s; }
.labq-corner-rings .labq-rings i { top: 22%; right: 16%; left: auto; width: 120px; height: 120px; animation-name: labq-ring-corner; }
.labq-brackets i { position: absolute; width: 1rem; height: 1rem; border: 2px solid var(--line); animation: labq-blink 2.2s ease-in-out infinite; }
.labq-brackets i:nth-child(1) { top: 0.55rem; left: 0.55rem; border-right: 0; border-bottom: 0; }
.labq-brackets i:nth-child(2) { top: 0.55rem; right: 0.55rem; border-bottom: 0; border-left: 0; }
.labq-brackets i:nth-child(3) { bottom: 0.55rem; left: 0.55rem; border-top: 0; border-right: 0; }
.labq-brackets i:nth-child(4) { right: 0.55rem; bottom: 0.55rem; border-top: 0; border-left: 0; }
.labq-dots i { position: absolute; width: 7px; height: 7px; border-radius: 2px; background: var(--line); animation: labq-bit 2.6s ease-in-out infinite; }
.labq-draw-frame { inset: 0.4rem; width: calc(100% - 0.8rem); height: calc(100% - 0.8rem); }
.labq-finder { fill: none; stroke: var(--line); stroke-width: 1.4; stroke-dasharray: 1; stroke-dashoffset: 1; animation: labq-draw 3s ease-in-out infinite; }
@keyframes labq-down { 0% { top: 8%; opacity: 0; } 12% { opacity: 0.9; } 88% { opacity: 0.9; } 100% { top: 88%; opacity: 0; } }
@keyframes labq-up { 0% { top: 88%; opacity: 0; } 12% { opacity: 0.9; } 88% { opacity: 0.9; } 100% { top: 8%; opacity: 0; } }
@keyframes labq-ring { 0% { transform: translate(-50%, -50%) scale(0.35); opacity: 0.45; } 100% { transform: translate(-50%, -50%) scale(1.7); opacity: 0; } }
@keyframes labq-ring-corner { 0% { transform: translate(50%, -50%) scale(0.28); opacity: 0.7; } 100% { transform: translate(50%, -50%) scale(2.4); opacity: 0; } }
@keyframes labq-blink { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
@keyframes labq-bit { 0%, 100% { opacity: 0.15; } 45% { opacity: 0.85; } }
@keyframes labq-draw { 0% { stroke-dashoffset: 1; } 46%, 78% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 1; } }
.labm-stage { position: relative; display: grid; height: 11rem; place-items: center; overflow: hidden; border-radius: 1rem; }
.labm-card { position: relative; z-index: 1; display: grid; width: 7.25rem; height: 7.25rem; place-items: center; overflow: hidden; border: 1px solid; border-radius: 1.15rem; }
.labm-line { position: absolute; right: 12%; left: 12%; height: 2px; border-radius: 999px; background: var(--line); box-shadow: 0 0 12px var(--line); animation: labm-down 2.4s ease-in-out infinite; }
.labm-up .labm-line { animation-name: labm-up; }
.labm-glow .labm-line { height: 3px; animation-duration: 3.6s; }
.labm-rings i { position: absolute; top: 50%; left: 50%; width: 7.5rem; height: 7.5rem; border: 1.5px solid rgba(47,107,255,0.45); border-radius: 999px; opacity: 0; animation: labm-ring 4.2s ease-out infinite; }
.labm-rings i:nth-child(2) { animation-delay: 1.4s; }
.labm-rings i:nth-child(3) { animation-delay: 2.8s; }
.labm-brackets i { position: absolute; width: 1.15rem; height: 1.15rem; border: 2px solid #2f6bff; animation: labq-blink 2.2s ease-in-out infinite; }
.labm-brackets i:nth-child(1) { top: 14%; left: 18%; border-right: 0; border-bottom: 0; }
.labm-brackets i:nth-child(2) { top: 14%; right: 18%; border-bottom: 0; border-left: 0; }
.labm-brackets i:nth-child(3) { bottom: 14%; left: 18%; border-top: 0; border-right: 0; }
.labm-brackets i:nth-child(4) { right: 18%; bottom: 14%; border-top: 0; border-left: 0; }
.labm-bit { animation: labq-bit 2.6s ease-in-out infinite; }
.labm-finder { stroke-dasharray: 64; stroke-dashoffset: 64; animation: labm-draw 2.8s ease-in-out infinite; }
.labm-finder-fill { opacity: 0; animation: labm-fill 2.8s ease-in-out infinite; }
@keyframes labm-down { 0% { top: 14%; opacity: 0; } 14% { opacity: 1; } 86% { opacity: 1; } 100% { top: 84%; opacity: 0; } }
@keyframes labm-up { 0% { top: 84%; opacity: 0; } 14% { opacity: 1; } 86% { opacity: 1; } 100% { top: 14%; opacity: 0; } }
@keyframes labm-ring { 0% { transform: translate(-50%, -50%) scale(0.72); opacity: 0.6; } 100% { transform: translate(-50%, -50%) scale(1.85); opacity: 0; } }
@keyframes labm-draw { 0% { stroke-dashoffset: 64; } 42%, 78% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 64; } }
@keyframes labm-fill { 0%, 18% { opacity: 0; } 42%, 78% { opacity: 1; } 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .lab-stage, .lab-stage::before, .lab-stage::after,
  .labq-line, .labq-rings i, .labq-brackets i, .labq-dots i, .labq-finder,
  .labm-line, .labm-rings i, .labm-brackets i, .labm-bit, .labm-finder, .labm-finder-fill { animation: none !important; }
  .labq-line, .labm-line { top: 48%; opacity: 0.55; }
  .labq-finder, .labm-finder { stroke-dashoffset: 0; }
  .labm-finder-fill, .labm-bit, .labq-dots i { opacity: 0.7; }
}
`;

function TileButton({ id, name, picked, onPick, children }: { id: number; name: string; picked: boolean; onPick: (id: number) => void; children: ReactNode }) {
  return (
    <button type="button" onClick={() => onPick(id)} className={`rounded-2xl border bg-white p-2 text-left ${picked ? "border-[#2f6bff] ring-2 ring-[#2f6bff]" : "border-[#e5e7eb]"}`}>
      {children}
      <span className="mt-2 block truncate px-1 text-xs font-medium text-[#3d4d66]">{id}. {name}</span>
    </button>
  );
}

export function BgLab() {
  const [pick, setPick] = useState<number | null>(null);
  const featured = networks[0];

  return (
    <div className="min-h-dvh bg-white text-[#0b1f44]">
      <style>{css}</style>
      <div className="sticky top-0 z-20 border-b border-[#e5e7eb] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#5b6b80] uppercase">Temporary</p>
            <h1 className="font-display text-2xl tracking-tight sm:text-3xl">Background lab</h1>
            <p className="mt-1 text-sm text-[#5b6b80]">{total} designs: networks, QR scans, and backgrounds. Click a tile and tell us the number.</p>
          </div>
          <div className="text-right">
            <p className="text-xs tracking-[0.16em] text-[#5b6b80] uppercase">Picked</p>
            <p className="font-display text-4xl text-[#2f6bff]">{pick ?? "—"}</p>
            <Link href="/dinevo" className="text-sm font-semibold text-[#2f6bff]">Back to Dinevo</Link>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 pt-6">
        <h2 className="font-display text-xl">Networks</h2>
        <button type="button" onClick={() => setPick(featured.id)} className={`mt-3 w-full rounded-2xl border bg-white p-2 text-left ${pick === featured.id ? "border-[#2f6bff] ring-2 ring-[#2f6bff]" : "border-[#e5e7eb]"}`}>
          <NetworkFace item={featured} large />
          <span className="mt-2 block px-1 text-sm font-medium text-[#3d4d66]">{featured.id}. {featured.name}</span>
        </button>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {networks.slice(1).map((item) => (
            <TileButton key={item.id} id={item.id} name={item.name} picked={pick === item.id} onPick={setPick}>
              <NetworkFace item={item} />
            </TileButton>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-8">
        <h2 className="font-display text-xl">QR behind the card text</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {cards.map((item) => (
            <TileButton key={item.id} id={item.id} name={item.name} picked={pick === item.id} onPick={setPick}>
              <CardFace item={item} />
            </TileButton>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-8">
        <h2 className="font-display text-xl">QR scans</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {marks.map((item) => (
            <TileButton key={item.id} id={item.id} name={item.name} picked={pick === item.id} onPick={setPick}>
              <MarkFace item={item} />
            </TileButton>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-8 pb-8">
        <h2 className="font-display text-xl">Backgrounds</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {tiles.map((tile) => (
            <TileButton key={tile.id} id={tile.id} name={tile.name} picked={pick === tile.id} onPick={setPick}>
              <span className="relative block">
                <span className={`lab-stage block ${tile.kind}`} style={tile.style} />
                <Badge id={tile.id} />
              </span>
            </TileButton>
          ))}
        </div>
      </section>
    </div>
  );
}
