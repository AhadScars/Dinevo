export function QrStand({ name, qrSrc, alt }: { name: string; qrSrc: string; alt: string }) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const lead = words[0] ?? name;
  const tail = words.slice(1).join(" ");

  return (
    <article className="qr-stand mx-auto w-full max-w-[420px] break-inside-avoid overflow-hidden bg-white text-center text-[#0b1f44] shadow-[0_18px_40px_rgba(11,31,68,0.12)]">
      <div className="relative px-6 pt-8 pb-6">
        <svg viewBox="0 0 420 150" className="pointer-events-none absolute inset-x-0 top-0 h-36 w-full" aria-hidden="true">
          <path d="M250 0h170v78c-48-36-92 8-150-18 28-28 8-60-20-60z" fill="#2f6bff" />
          <path d="M300 0h120v46c-36 22-70-16-108 6 22-24 8-52-12-52z" fill="#8eb6ff" />
        </svg>
        <div className="relative">
          <ChefHat />
          <h1 className="mt-3 font-sans text-[2.35rem] leading-none font-extrabold tracking-tight">
            {lead}
            {tail ? <span className="text-[#2f6bff]"> {tail}</span> : null}
          </h1>
          <div className="mx-auto mt-3 h-px w-24 bg-[#d5e2f5]" />
          <p className="mt-4 text-[1.35rem] leading-tight font-semibold">Scan or Tap to view Our</p>
          <p className="mx-auto mt-3 inline-flex rounded-full bg-[#2f6bff] px-5 py-2 text-[1.35rem] leading-none font-extrabold text-white">Digital menu</p>
          <div className="relative mx-auto mt-6 w-[250px]">
            <span className="qr-corner qr-corner-tl" />
            <span className="qr-corner qr-corner-tr" />
            <span className="qr-corner qr-corner-bl" />
            <span className="qr-corner qr-corner-br" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qrSrc} alt={alt} width={280} height={280} className="mx-auto w-[210px] bg-white p-2" />
          </div>
        </div>
      </div>
      <div className="bg-[#0b1f44] text-white">
        <svg viewBox="0 0 420 36" className="block w-full" aria-hidden="true">
          <path d="M0 36V22C70 4 130 34 210 16c70-16 120 4 210-8v28z" fill="#0b1f44" />
          <path d="M0 22C70 4 130 34 210 16c70-16 120 4 210-8v8C330 32 280 8 210 24 130 42 70 12 0 28z" fill="#2f6bff" />
        </svg>
        <p className="-mt-1 text-sm font-semibold tracking-[0.08em]">Powered by</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/scanora-logo.png" alt="Scanora Digital" className="mx-auto mt-2 mb-5 h-9 w-auto rounded-md bg-white px-2 py-1" />
      </div>
    </article>
  );
}

function ChefHat() {
  return (
    <svg viewBox="0 0 64 52" className="mx-auto h-12 w-14" fill="none" aria-hidden="true">
      <path d="M18 28c-6 0-10-4.2-10-9.2C8 13.2 12.4 9 18 9c1.2-3.6 4.6-6 8.6-6 3.2 0 6 1.6 7.4 4 1.4-2.4 4.2-4 7.4-4 4 0 7.4 2.4 8.6 6 5.6 0 10 4.2 10 9.8S58 28 52 28" stroke="#0b1f44" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M16 27.5h32v12.5c0 3.2-2.4 5.5-5.2 5.5H21.2c-2.8 0-5.2-2.3-5.2-5.5V27.5z" stroke="#0b1f44" strokeWidth="2.4" />
      <path d="M27 28v18M37 28v18" stroke="#0b1f44" strokeWidth="2.2" />
    </svg>
  );
}
