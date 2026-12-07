const scenes = [
  { title: "Tears and stains", kind: "tear" },
  { title: "Prices written over", kind: "price" },
  { title: "Passed hand to hand", kind: "hands" },
  { title: "Carried table to table", kind: "tables" },
] as const;

export function PaperMenuScenes() {
  return (
    <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {scenes.map((scene) => (
        <li key={scene.kind} className="rounded-2xl border border-[#f3e0b8] bg-[#fff6e8] px-2 py-3">
          <div className="grid h-16 place-items-center" aria-hidden>
            {scene.kind === "tear" ? <TearScene /> : null}
            {scene.kind === "price" ? <PriceScene /> : null}
            {scene.kind === "hands" ? <HandsScene /> : null}
            {scene.kind === "tables" ? <TablesScene /> : null}
          </div>
          <p className="mt-2 text-center text-xs leading-4 text-[#5c3a32]">{scene.title}</p>
        </li>
      ))}
    </ul>
  );
}

function TearScene() {
  return (
    <div className="paper-tear relative h-14 w-11 rounded-[4px] bg-white shadow-[0_4px_10px_rgba(122,21,48,0.12)]">
      <span className="absolute inset-x-1.5 top-2 h-1 rounded-full bg-[#7a1530]" />
      <span className="absolute inset-x-1.5 top-5 h-1 rounded-full bg-[#f0d7a8]" />
      <span className="absolute inset-x-1.5 top-8 h-1 rounded-full bg-[#f0d7a8]" />
      <span className="paper-stain absolute right-1 bottom-1 h-3.5 w-3.5 rounded-full bg-[#c4a574]" />
    </div>
  );
}

function PriceScene() {
  return (
    <div className="relative grid h-14 w-16 place-items-center rounded-[4px] bg-white shadow-[0_4px_10px_rgba(122,21,48,0.12)]">
      <span className="paper-price-old font-display text-lg text-[#7a1530] line-through decoration-[#c62828]">₹180</span>
      <span className="paper-price-new absolute font-display text-lg font-semibold text-[#7a1530]">₹210</span>
    </div>
  );
}

function HandsScene() {
  return (
    <div className="relative h-14 w-16">
      <span className="absolute inset-x-1 top-4 h-8 rounded-[4px] bg-white shadow-[0_4px_10px_rgba(122,21,48,0.12)]" />
      <span className="paper-hand absolute top-1 left-1 h-3.5 w-3.5 rounded-full bg-[#e7b89a]" />
      <span className="paper-hand absolute top-0 left-5 h-3.5 w-3.5 rounded-full bg-[#d7a07a] [animation-delay:180ms]" />
      <span className="paper-hand absolute top-1 right-1 h-3.5 w-3.5 rounded-full bg-[#efc7aa] [animation-delay:360ms]" />
    </div>
  );
}

function TablesScene() {
  return (
    <div className="relative h-14 w-16">
      <span className="absolute bottom-2 left-1 h-2.5 w-2.5 rounded-full bg-[#7a1530]" />
      <span className="absolute bottom-2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#7a1530]/50" />
      <span className="absolute right-1 bottom-2 h-2.5 w-2.5 rounded-full bg-[#7a1530]/30" />
      <span className="paper-pass absolute top-1 left-0 h-6 w-5 rounded-[3px] border border-[#f0d7a8] bg-white shadow-sm" />
    </div>
  );
}
