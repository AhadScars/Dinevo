import { CompanyFrame, CompanyIntro } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Our vision · Scanora Digital" },
  description: "A guest scans a code and should see the restaurant menu. No app, and no account.",
};

const aims = [
  ["The menu", "Dinevo shows one restaurant's dishes and prices. That is the whole product."],
  ["No extra step", "The guest does not download an app or make an account. The phone they already have is enough."],
  ["Other products later", "When we have another product, it will have its own page. It will not be added to Dinevo."],
];

export default function VisionPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Our vision"
          title="The scan should open the menu"
          lede="A guest points their phone at the code and should see the restaurant name, the dishes, and the prices. Not a signup, and not an app to install."
        />
        <div className="mt-10 space-y-4">
          {aims.map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-[#f3e0b8] bg-white p-5">
              <h2 className="font-display text-2xl text-[#7a1530]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#5c3a32]">{text}</p>
            </article>
          ))}
        </div>
      </article>
    </CompanyFrame>
  );
}
