const categories = [
  {
    name: "Starters",
    slug: "starters",
    src: "/categories/library/starters.jpg",
    dishes: [
      { name: "Paneer Tikka", price: "₹220", veg: true },
      { name: "Chicken Tikka", price: "₹280", veg: false },
    ],
  },
  {
    name: "Main",
    slug: "main",
    src: "/categories/library/main-course.jpg",
    dishes: [
      { name: "Butter Chicken", price: "₹320", veg: false },
      { name: "Dal Tadka", price: "₹160", veg: true },
    ],
  },
  {
    name: "Breads",
    slug: "breads",
    src: "/categories/library/breads.jpg",
    dishes: [
      { name: "Butter Naan", price: "₹40", veg: true },
      { name: "Tandoori Roti", price: "₹20", veg: true },
    ],
  },
  {
    name: "Drinks",
    slug: "drinks",
    src: "/categories/library/drinks.jpg",
    dishes: [
      { name: "Masala Chai", price: "₹30", veg: true },
      { name: "Sweet Lassi", price: "₹80", veg: true },
    ],
  },
];

export function DinevoPreview({ group }: { group: string }) {
  const css = categories
    .map(
      (category) => `
        #${group} input[data-cat="${category.slug}"]:checked ~ .sheet [data-panel="${category.slug}"] { display: grid; }
        #${group} input[data-cat="${category.slug}"]:checked ~ .sheet [data-chip="${category.slug}"] img { border-color: #c6a36a; }
        #${group} input[data-cat="${category.slug}"]:checked ~ .sheet [data-chip="${category.slug}"] p { color: #0b1f44; font-weight: 600; }
      `,
    )
    .join("");

  return (
    <aside id={group} className="card-lift relative mx-auto w-full max-w-sm overflow-hidden rounded-[28px] border border-[#ead9b0] bg-[#fbf7ef] text-[#0b1f44] shadow-[0_16px_40px_rgba(11,31,68,0.16)]">
      <style>{`#${group} .panel { display: none; } ${css}`}</style>
      {categories.map((category, index) => (
        <input
          key={category.slug}
          id={`${group}-${category.slug}`}
          name={group}
          type="radio"
          data-cat={category.slug}
          defaultChecked={index === 0}
          className="absolute h-px w-px opacity-0"
        />
      ))}
      <div className="navy-sheen bg-[#0e1e38] px-6 pt-7 pb-6 text-center text-white">
        <p className="text-[11px] tracking-[0.16em] text-[#e4d2a4] uppercase">Menu preview</p>
        <p className="mt-2 font-[family-name:var(--font-menu)] text-4xl leading-none">The Tandoor Room</p>
        <p className="mt-3 text-sm text-[#f6edd8]">MG Road · 98765 00000</p>
      </div>
      <svg viewBox="0 0 360 40" preserveAspectRatio="none" className="block h-8 w-full" aria-hidden>
        <path fill="#0e1e38" d="M0 0H360V8C270 0 90 0 0 8Z" />
        <path fill="#c6a36a" d="M0 8C90 0 270 0 360 8V22C270 10 90 10 0 22Z" />
        <path fill="#fbf7ef" d="M0 22C90 10 270 10 360 22V40H0Z" />
      </svg>
      <div className="sheet px-5 pb-5">
        <p className="text-center font-[family-name:var(--font-menu)] text-3xl text-[#0e1e38]">Our Menu</p>
        <p className="text-center text-sm font-semibold text-[#c6a36a]">Fresh. Tasty. Served hot.</p>
        <div className="mt-4 flex justify-between gap-2">
          {categories.map((category) => (
            <label key={category.slug} htmlFor={`${group}-${category.slug}`} data-chip={category.slug} className="w-16 cursor-pointer text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={category.src} alt="" className="mx-auto h-14 w-14 rounded-full border-2 border-[#ead9b0] object-cover" />
              <p className="mt-1 text-[11px] leading-tight">{category.name}</p>
            </label>
          ))}
        </div>
        {categories.map((category) => (
          <ul key={category.slug} data-panel={category.slug} className="panel mt-4 gap-2">
            {category.dishes.map((dish) => (
              <SampleDish key={dish.name} name={dish.name} price={dish.price} veg={dish.veg} />
            ))}
          </ul>
        ))}
        <p className="mt-4 text-center text-xs leading-5 text-[#5b6b80]">
          Please tell your waiter what you would like. Orders are not placed from this page.
        </p>
      </div>
    </aside>
  );
}

function SampleDish({ name, price, veg }: { name: string; price: string; veg: boolean }) {
  const color = veg ? "#1b7a3a" : "#c62828";
  return (
    <li className="flex items-center justify-between gap-3 rounded-2xl bg-white px-3 py-3">
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#5b6b80]">
          <span
            className="inline-grid h-3.5 w-3.5 place-items-center rounded-[3px] border bg-white"
            style={{ borderColor: color }}
            aria-label={veg ? "Veg" : "Non-veg"}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
          </span>
          {veg ? "Veg" : "Non-Veg"}
        </span>
        <span className="mt-1 block text-sm font-bold text-[#0e1e38]">{name}</span>
      </span>
      <span className="rounded-lg bg-[#f6edd8] px-3 py-1 font-display text-sm font-bold text-[#0e1e38]">{price}</span>
    </li>
  );
}
