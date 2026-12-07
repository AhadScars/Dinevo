import { CompanyFrame, CompanyIntro } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Our vision · Scanora Digital" },
  description: "A scan should open the thing a person came for. Each Scanora product stays on its own page.",
};

const aims = [
  ["The scan", "A person points a phone at a code and should see the thing they came for."],
  ["No extra step", "They should not have to make an account just to see it."],
  ["Its own page", "A product is not folded into this company site. It is listed when people can use it."],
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
