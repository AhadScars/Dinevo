import Link from "next/link";
import { CompanyFrame, modernPrimary, modernQuiet } from "@/components/company-site";
import { CardRings, SoftDots } from "@/components/navy-motion";
import { NetworkMark } from "@/components/network-mark";

export const metadata = {
  title: { absolute: "Our vision · Scanora Digital" },
  description: "Scanora Digital is shaping a smarter digital future. Technology that is simple, accessible, and built for businesses of every size.",
};

const aspirations = [
  ["Expand Our Reach", "Build a technology brand that serves businesses across India and eventually beyond."],
  ["Create Innovative Products", "Develop useful software products that solve real-world problems."],
  ["Support Business Growth", "Help businesses of different sizes embrace digital technology."],
  ["Build Lasting Trust", "Become a dependable name for secure and reliable digital solutions."],
  ["Keep Innovating", "Continuously explore new technologies and opportunities."],
];

export default function VisionPage() {
  return (
    <CompanyFrame>
      <article>
        <section className="relative overflow-hidden">
          <div className="relative mx-auto grid max-w-6xl items-end gap-10 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
            <div className="relative overflow-hidden">
              <NetworkMark />
              <p className="page-kicker relative text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Our vision</p>
              <h1 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-[#0b1f44] sm:text-6xl">Shaping A Smarter <span className="end-gradient">Digital Future.</span></h1>
              <p className="relative mt-4 max-w-md text-lg leading-8 text-[#2f6bff]">Turning today&apos;s possibilities into tomorrow&apos;s digital experiences.</p>
            </div>
            <div className="grid gap-4 text-base leading-7 text-[#3d4d66]">
              <p>At Scanora Digital, we envision a future where technology becomes a natural part of everyday life, making businesses smarter, processes faster, and experiences more seamless.</p>
              <p>We aspire to transform traditional ways of working into modern digital experiences through innovative, accessible, and reliable software solutions.</p>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e7eb] bg-[#f4f7ff]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 text-base leading-7 text-[#3d4d66] md:grid-cols-2 md:py-16">
            <p>Our vision goes beyond creating technology. We want to build meaningful digital solutions that simplify everyday challenges, empower businesses, and make digital transformation possible for everyone.</p>
            <p>We aim to become a trusted name in the digital technology industry by continuously innovating, adapting, and creating solutions that move the world forward.</p>
          </div>
        </section>

        <section className="has-card-rings navy-sheen bg-[#0b1f44] text-white">
          <CardRings />
          <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 md:py-20">
            <p className="text-xs tracking-[0.18em] text-[#9eb6ff] uppercase">The world we imagine</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl tracking-tight sm:text-4xl">A World Where Everything Is Digital</h2>
            <div className="mt-8 grid gap-5 text-base leading-7 text-[#c9d4e8] md:grid-cols-3">
              <p>We imagine a world where accessing information, connecting with businesses, and completing everyday tasks becomes effortless.</p>
              <p>A world where traditional paperwork, complicated processes, and unnecessary delays are replaced with simple and smart digital experiences.</p>
              <p>We believe digital technology should not be limited to large organizations. Every business, regardless of its size, should have access to modern tools that help it grow, compete, and succeed in the digital era.</p>
            </div>
            <p className="mt-8 font-display text-2xl text-white">At Scanora Digital, we want to contribute to making this future a reality.</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-4 px-5 py-14 md:grid-cols-2 md:py-20">
          <article className="card-lift rounded-[28px] border border-[#e5e7eb] bg-white p-6 shadow-[0_16px_40px_rgba(11,31,68,0.06)] sm:p-8">
            <p className="text-xs tracking-[0.16em] text-[#5b6b80] uppercase">For every business</p>
            <h2 className="mt-3 font-display text-3xl text-[#0b1f44]">Technology For Everyone</h2>
            <div className="mt-4 grid gap-4 text-sm leading-6 text-[#3d4d66]">
              <p>We envision a future where technology is simple, affordable, and accessible to businesses of all sizes.</p>
              <p>We believe innovation should not be complicated or difficult to adopt. Our goal is to develop user-friendly digital solutions that allow businesses to embrace technology without unnecessary complexity.</p>
              <p>Whether it is a small local business or a growing enterprise, we want to make digital transformation easier for everyone.</p>
            </div>
          </article>
          <article className="navy-sheen card-lift has-soft-dots rounded-[28px] bg-[#0b1f44] p-6 text-white sm:p-8">
            <SoftDots />
            <p className="relative z-10 text-xs tracking-[0.16em] text-[#9eb6ff] uppercase">For every industry</p>
            <h2 className="mt-3 font-display text-3xl">Driving Digital Transformation</h2>
            <div className="mt-4 grid gap-4 text-sm leading-6 text-[#c9d4e8]">
              <p>We see digital transformation as an important part of the future of every industry.</p>
              <p>Our vision is to help businesses move beyond traditional methods and adopt smarter ways of operating.</p>
              <p>By combining technology, innovation, and practical thinking, we aim to develop solutions that improve efficiency, reduce unnecessary manual work, and create better customer experiences.</p>
              <p>We want to be a part of the transformation that makes businesses more connected, productive, and future-ready.</p>
            </div>
          </article>
        </section>

        <section className="border-t border-[#e5e7eb] bg-[#f4f7ff]">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-[0.85fr_1.15fr] md:py-20">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Beyond the first product</p>
              <h2 className="mt-3 font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">Innovation Beyond <span className="end-gradient">QR Codes</span></h2>
            </div>
            <div className="grid gap-4 text-base leading-7 text-[#3d4d66]">
              <p>Our journey begins with QR-based software solutions, but our ambitions extend much further.</p>
              <p>We envision Scanora Digital as a growing technology brand that develops innovative software products for different industries and everyday needs.</p>
              <p>We aim to explore new technologies, identify real-world challenges, and transform ideas into practical digital solutions.</p>
              <p className="font-display text-2xl leading-snug text-[#0b1f44]">For us, innovation is not a destination. It is a continuous journey of learning, building, and improving.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Trust</p>
            <h2 className="mt-3 font-display text-3xl text-[#0b1f44]">Building A Future On Trust</h2>
            <div className="mt-4 grid gap-4 text-base leading-7 text-[#3d4d66]">
              <p>We envision a digital world where people and businesses can rely on technology with confidence.</p>
              <p>Trust, security, and reliability are essential to every digital experience. We aim to build solutions that prioritize data protection, dependable performance, and user confidence.</p>
              <p>Our goal is to create long-lasting relationships with customers by delivering technology they can depend on.</p>
            </div>
          </div>
          <div>
            <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Tomorrow</p>
            <h2 className="mt-3 font-display text-3xl text-[#0b1f44]">Empowering Businesses For Tomorrow</h2>
            <div className="mt-4 grid gap-4 text-base leading-7 text-[#3d4d66]">
              <p>We want to empower businesses with the technology they need to grow in an increasingly digital world.</p>
              <p>We envision a future where businesses spend less time managing complicated processes and more time focusing on growth, customer satisfaction, and innovation.</p>
              <p>Through practical software solutions, we aim to help businesses become more efficient, adaptable, and prepared for tomorrow&apos;s opportunities.</p>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e7eb] bg-[#f4f7ff]">
          <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
            <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Where this goes</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">Our Long-Term Aspirations</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {aspirations.map(([title, text], index) => (
                <li key={title} className="navy-sheen card-lift has-soft-dots rounded-2xl border border-[#0b1f44] bg-[#0b1f44] p-6 text-white">
                  <SoftDots />
                  <p className="relative z-10 text-xs tracking-[0.16em] text-[#9eb6ff]">0{index + 1}</p>
                  <h3 className="mt-3 font-display text-2xl text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14 text-center md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Our philosophy</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl leading-tight tracking-tight text-[#0b1f44] sm:text-5xl">Technology Should Simplify Life, Empower People, And Create Possibilities.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#3d4d66]">
            We don&apos;t believe in technology just for the sake of technology. We believe in building solutions that have a purpose, solve problems, and make a meaningful difference.
          </p>
        </section>

        <section className="has-card-rings navy-sheen bg-[#0b1f44] text-white">
          <CardRings />
          <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 md:py-20">
            <p className="text-xs tracking-[0.18em] text-[#9eb6ff] uppercase">The future we are building</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl tracking-tight sm:text-5xl">Every Great Digital Transformation Begins With An Idea.</h2>
            <div className="mt-6 grid max-w-3xl gap-4 text-base leading-7 text-[#c9d4e8]">
              <p>At Scanora Digital, we are starting with a simple belief: the future should be smarter, faster, more secure, and more connected.</p>
              <p>From our first innovation, Dinevo, to the digital solutions we aspire to create in the future, every step represents our commitment to making technology more useful and accessible.</p>
              <p>We are not just preparing for the digital future. We want to help build it.</p>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
            <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Take the next step</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl tracking-tight text-[#0b1f44] sm:text-5xl">The Future Is Digital. Let&apos;s Make It <span className="end-gradient">Smarter.</span></h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={modernPrimary}>
                Contact us
              </Link>
              <Link href="/who-we-are" className={modernQuiet}>
                Who we are
              </Link>
            </div>
          </div>
        </section>
      </article>
    </CompanyFrame>
  );
}


