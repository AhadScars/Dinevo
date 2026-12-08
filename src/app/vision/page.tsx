import { CompanyFrame, CompanyIntro } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Our vision · Scanora Digital" },
  description: "A scan should open the thing a person came for. Each Scanora product stays on its own page.",
};

const aims = [
  ["The scan", "A person points a phone at a code and should see the thing they came for."],
  ["No extra step", "They should not have to make an account just to see it."],
  ["Its own page", "The price and the account stay on the product page. The homepage only introduces it, and we list it when people can use it."],
];

export default function VisionPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Our vision"
          title="A scan should open the right thing"
          lede="Someone scans a code and should land on what they came for. The company site stays separate from the product."
        />
        <div className="mt-10 space-y-4">
          {aims.map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_12px_32px_rgba(11,31,68,0.06)]">
              <h2 className="font-display text-2xl text-[#0b1f44]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#3d4d66]">{text}</p>
            </article>
          ))}
        </div>
      </article>
    </CompanyFrame>
  );
}
