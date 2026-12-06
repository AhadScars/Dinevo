import { CompanyFrame, CompanyIntro, CompanyMore } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Our vision · Scanora Digital" },
  description: "A scan should open something useful right away. For a restaurant, that is the menu on the phone the guest already has.",
};

const aims = [
  ["One job", "Each Scanora product does one job clearly. Dinevo's job is the table menu."],
  ["Open at once", "The person who scans should see the useful thing immediately. No extra account for a guest."],
  ["Room to grow", "Later products will have their own page and their own account. They are listed when they are ready."],
];

export default function VisionPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Our vision"
          title="A scan should open something useful"
          lede="For a restaurant, that useful thing is the menu: the name of the place, the dishes, and the prices, on the phone the guest already has."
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
      <CompanyMore except="/vision" />
    </CompanyFrame>
  );
}
