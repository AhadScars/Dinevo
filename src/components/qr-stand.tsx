export function QrStand({
  name,
  address,
  city,
  qrSrc,
  alt,
}: {
  name: string;
  address: string;
  city: string;
  qrSrc: string;
  alt: string;
}) {
  const street = address.trim();
  const town = city.trim();
  const place =
    street && town && !street.toLowerCase().includes(town.toLowerCase()) ? `${street} · ${town}` : street || town;

  return (
    <article className="qr-stand relative mx-auto w-full max-w-[440px] break-inside-avoid" style={{ containerType: "inline-size" }}>
      <style>{`
        @media print {
          @page { size: 100mm 133.33mm; margin: 0; }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            width: 100mm !important;
            height: 133.33mm !important;
            overflow: hidden !important;
            background: #fff !important;
          }
          body * { visibility: hidden; }
          .qr-stand, .qr-stand * { visibility: visible; }
          .qr-stand {
            position: fixed;
            left: 0;
            top: 0;
            width: 100mm !important;
            height: 133.33mm !important;
            max-width: none !important;
            margin: 0 !important;
            box-shadow: none !important;
          }
        }
      `}</style>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/menu-qr-card.png" alt="" className="block h-auto w-full" />
      <div
        className="absolute flex items-center justify-center bg-[#fefdf9] px-[2cqi] text-center text-[#0c1c38]"
        style={{ left: "30.5%", top: "13.45%", width: "39%", height: "4.5%" }}
      >
        <p
          className="font-display leading-none uppercase"
          style={{ fontSize: name.trim().length > 16 ? "3.5cqi" : "5cqi", letterSpacing: name.trim().length > 16 ? "0.04em" : "0.12em" }}
        >
          {name}
        </p>
      </div>
      <div
        className="absolute flex items-center justify-center bg-[#fdfcf8] px-[2cqi] text-center text-[#0c1c38]"
        style={{ left: "28%", top: "18.15%", width: "44%", height: "2.15%" }}
      >
        <p
          className="font-semibold leading-none uppercase"
          style={{ fontSize: place.length > 34 ? "1.25cqi" : "1.65cqi", letterSpacing: "0.12em" }}
        >
          {place}
        </p>
      </div>
      <div className="absolute bg-white" style={{ left: "31.2%", top: "39.5%", width: "37.8%", height: "28%" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={qrSrc} alt={alt} className="absolute bg-white" style={{ left: "34.1%", top: "41.8%", width: "31.7%", height: "23.5%" }} />
      <Corner style={{ left: "32.31%", top: "40.54%", borderTopWidth: "0.58cqi", borderLeftWidth: "0.58cqi" }} />
      <Corner style={{ left: "63.07%", top: "40.54%", borderTopWidth: "0.58cqi", borderRightWidth: "0.58cqi" }} />
      <Corner style={{ left: "32.31%", top: "63.31%", borderBottomWidth: "0.58cqi", borderLeftWidth: "0.58cqi" }} />
      <Corner style={{ left: "63.07%", top: "63.31%", borderBottomWidth: "0.58cqi", borderRightWidth: "0.58cqi" }} />
    </article>
  );
}

function Corner({ style }: { style: React.CSSProperties }) {
  return (
    <span
      className="pointer-events-none absolute box-border border-[#224edc]"
      style={{ width: "4.51%", height: "3.34%", borderStyle: "solid", ...style }}
      aria-hidden="true"
    />
  );
}
