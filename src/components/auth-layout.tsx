export function AuthLayout({
  title,
  text,
  children,
  footer,
}: {
  title: string;
  text: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="min-h-full lg:grid lg:grid-cols-[minmax(300px,420px)_1fr]">
      <aside className="flex flex-col bg-[#141413] px-8 py-10 text-[#f4f3f0]">
        <p className="font-display text-4xl">Dinevo</p>
        <p className="mt-1 text-sm text-[#a39e96]">DigiHub Solutions</p>
        <p className="mt-10 max-w-xs text-xl leading-snug">A QR on the table. The menu on the phone. The order with the waiter.</p>
        <ul className="mt-6 space-y-2 text-sm text-[#c8c4bc] lg:mt-auto">
          <li>A super admin approves every new restaurant.</li>
          <li>One QR for the restaurant. Print it on every table.</li>
          <li>Guests do not place orders from the menu.</li>
        </ul>
      </aside>
      <main className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <h1 className="font-display text-4xl tracking-tight">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
          <div className="mt-6">{children}</div>
          {footer ? <div className="mt-5 text-sm text-muted">{footer}</div> : null}
        </div>
      </main>
    </div>
  );
}
