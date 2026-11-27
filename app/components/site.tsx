import Image from "next/image";
import Link from "next/link";

export const icons = {
  truck: "M2 6h12v10H2zM14 9h4l4 4v3h-8M6 19a2 2 0 100-4 2 2 0 000 4zM18 19a2 2 0 100-4 2 2 0 000 4z",
  search: "M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15zM16 16l5 5",
  user: "M12 11a4 4 0 100-8 4 4 0 000 8zM4 21c0-5 3.5-7 8-7s8 2 8 7z",
  cart: "M2 3h3l3 12h11l2-8H6M9 21a1 1 0 100-2 1 1 0 000 2zM18 21a1 1 0 100-2 1 1 0 000 2z",
  diamond: "M6 3h12l4 6-10 12L2 9zM2 9h20M8 9l4 12 4-12-4-6z",
  wand: "M4 20L15 9M13 7l4 4M18 2v4M16 4h4M7 4v4M5 6h4M20 14v4M18 16h4",
  layers: "M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",
  headset: "M4 14v-3a8 8 0 0116 0v3M4 13h3v6H4zM17 13h3v6h-3zM18 19c0 2-2 2-5 2",
  download: "M4 16V4h16v12M1 19h22M12 7v6M9 11l3 3 3-3",
  instagram: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 16a4 4 0 100-8 4 4 0 000 8zM17 7h.01",
  facebook: "M14 21v-8h3l.5-3H14V8c0-1 .5-2 2-2h2V3h-3c-3 0-4 2-4 4v3H8v3h3v8",
  tiktok: "M14 3v12a4 4 0 11-4-4M14 3c0 3 2 5 5 5",
  youtube: "M3 7q0-2 2-2h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2zM10 9l5 3-5 3z",
};

export function Icon({ name, className = "h-5 w-5" }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

const nav = [
  ["Home", "/"], ["Shop ⌄", "/shop"], ["Custom Orders", "/custom-orders"],
  ["Design Services", "/design-services"], ["About", "/about"], ["Contact", "/contact"],
];

export const limeButton = "inline-flex items-center gap-3 rounded-xl bg-[var(--lime-bright)] font-bold text-[var(--ink)] shadow-md transition hover:brightness-95";

export function SectionHeading({ title, link, href }: { title: string; link: string; href: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <h2 className="text-2xl font-extrabold sm:text-3xl">
        {title}
        <span className="mt-1 block h-1 w-16 rounded-full bg-[var(--lime)]" />
      </h2>
      <Link href={href} className="shrink-0 text-sm font-bold hover:text-[var(--accent)]">{link} →</Link>
    </div>
  );
}

export function SiteHeader({ active }: { active: string }) {
  return (
    <>
      {/* Top bar */}
      <div className="bg-[var(--brand)] text-sm text-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-4 px-4 py-2 lg:justify-between lg:pl-60">
          <div className="flex flex-wrap items-center justify-center gap-x-4">
            <span className="flex items-center gap-2"><Icon name="truck" />Sri Lanka Wide Delivery</span>
            <span className="hidden md:inline">| &nbsp; Custom Design &amp; Print</span>
            <span className="hidden md:inline">| &nbsp; Bulk Orders for Schools, Events &amp; Businesses</span>
          </div>
          <div className="hidden gap-4 lg:flex">
            {(["instagram", "facebook", "tiktok", "youtube"] as const).map((s) => (
              <a key={s} href="#" aria-label={s}><Icon name={s} /></a>
            ))}
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-[var(--header-surface)]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-y-3 px-4 py-3 sm:px-10 lg:px-16">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/printive/logo-mark.png" alt="" width={60} height={57} priority />
            <span>
              <span className="block text-3xl font-black leading-none">PRINTIVE</span>
              <span className="block text-sm font-semibold">Design. Print. Personalize.</span>
            </span>
          </Link>
          <nav className="order-last flex w-full gap-6 overflow-x-auto whitespace-nowrap text-sm font-bold lg:order-none lg:w-auto">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} className={`border-b-2 pb-1 hover:text-[var(--accent)] ${href === active ? "border-[var(--lime)] text-[var(--lime-ink)]" : "border-transparent"}`}>{label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <button aria-label="Search"><Icon name="search" className="h-7 w-7" /></button>
            <Link href="/account" aria-label="Account"><Icon name="user" className="h-7 w-7" /></Link>
            <Link href="/cart" aria-label="Cart" className="relative">
              <Icon name="cart" className="h-7 w-7" />
              <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-[var(--lime-bright)] text-xs font-bold">0</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
