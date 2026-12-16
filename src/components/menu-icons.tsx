export function Spark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path
        d="M16 3v8M16 21v8M5 9l6 4M21 19l6 4M5 23l6-4M21 13l6-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#e4d2a4]" aria-hidden>
      <path
        d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="11" r="2" fill="currentColor" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[1em] w-[1em] shrink-0 text-[#e4d2a4]" aria-hidden>
      <path
        fill="currentColor"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
      />
    </svg>
  );
}

export function ClocheIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path
        d="M6 22h20M8 22a8 8 0 0 1 16 0M16 8v2M13 7h6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BurgerIcon({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M9 22c0-8 6.5-14 15-14s15 6 15 14" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
      <circle cx="17" cy="14" r="1.3" fill="currentColor" />
      <circle cx="24" cy="12" r="1.3" fill="currentColor" />
      <circle cx="31" cy="14" r="1.3" fill="currentColor" />
      <path d="M8 25c2.2 2 5 2 7.4 0s5.2-2 7.6 0 5 2 7.6 0 5.2-2 7.4 0" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M9 30h30" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M12 35c2 4 6 6.5 12 6.5s10-2.5 12-6.5" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

export function PizzaIcon({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M24 6 42 40H6L24 6z" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M11 34c4 5 8 7 13 7s9-2 13-7" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="24" cy="22" r="2" fill="currentColor" />
      <circle cx="18" cy="30" r="2" fill="currentColor" />
      <circle cx="29" cy="29" r="1.7" fill="currentColor" />
    </svg>
  );
}

export function FriesIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M15 20h18l-2 18H17L15 20z" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M18 20 16 8M24 20V6M30 20l3-11" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

export function BasketIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M6.5 9h11l-1 11h-9l-1-11z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 9V7.5a3 3 0 0 1 6 0V9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function BowlIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M5 14h22c-1 8-5.5 12-11 12S6 22 5 14z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 14c.6-4 3-7 7-7s6.4 3 7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}


