import Image from "next/image";
import Link from "next/link";
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path
        d="M33 9.5A17 17 0 1 0 33 38.5"
        fill="none"
        stroke="#1f4db8"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M14 18c6-5 12 2 18-1.5 4-2.3 7-4.5 12-3.5-4 1.5-6.5 4.5-11 6.8-6.2 3.2-11.6-3.8-19-1.8Z" fill="#dc2a2a" />
      <path d="M14 25.5c6-5 12 2 18-1.5 4-2.3 7-4.5 12-3.5-4 1.5-6.5 4.5-11 6.8-6.2 3.2-11.6-3.8-19-1.8Z" fill="#dc2a2a" />
      <path d="M17 33c5-4 10 1.6 15-1.2 3.4-1.9 5.8-3.6 10-2.8-3.4 1.2-5.4 3.7-9.2 5.6-5.2 2.6-9.6-3.2-15.8-1.6Z" fill="#dc2a2a" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="VENTIMETAUX – retour à l'accueil"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <LogoMark className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:rotate-[-8deg]" />
      <span className="flex flex-col leading-none">
        <span className="text-[1.3rem] font-extrabold tracking-tight">
          <span className="text-accent-500">VENTI</span>
          <span className={tone === "dark" ? "text-brand-700" : "text-white"}>METAUX</span>
        </span>
        <span
          className={`mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.28em] ${
            tone === "dark" ? "text-slate-500" : "text-slate-400"
          }`}
        >
          SARL · Ventilation
        </span>
      </span>
    </Link>
  );
}

/** Logo officiel (image fournie par le client). */
export function LogoImage({ className = "h-14 w-auto" }: { className?: string }) {
  return (
    <Link href="/" aria-label="VENTIMETAUX SARL – retour à l'accueil" className="inline-flex shrink-0">
      <Image src="/images/logo-ventimetaux.webp" alt="VENTIMETAUX SARL" width={270} height={160} priority className={className} />
    </Link>
  );
}
