import Image from "next/image";
import Link from "next/link";
import { Nunito } from "next/font/google";

const font = Nunito({ subsets: ["latin"] });

const icons = {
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

function Icon({ name, className = "h-5 w-5" }: { name: keyof typeof icons; className?: string }) {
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

const features = [
  ["diamond", "High Quality Prints", "Vibrant & Long Lasting"],
  ["wand", "Personalized for You", "Add names, photos & more"],
  ["layers", "Creative & Unique Designs", "Modern, stylish & meaningful"],
  ["headset", "Friendly Support", "We're here to help"],
] as const;

const categories = [
  ["planners", "Planners & Journals"], ["wall-art", "Wall Art & Prints"], ["calendars", "Calendars"],
  ["stickers", "Stickers"], ["cards", "Greeting Cards"], ["coloring", "Coloring Books"],
];

const promos = [
  { tag: "Custom Printing", title: ["Personalized", "Gifts"], text: "Design and print unique gifts for your loved ones.", cta: "Create Yours", href: "/custom-orders", image: "promo-gifts", width: 318, height: 219 },
  { tag: "Digital Products", title: ["Design Templates", "& Printables"], text: "Editable, ready-to-use templates for your personal or business needs.", cta: "Browse Templates", href: "/templates", image: "promo-templates", width: 258, height: 192 },
];

const products = [
  ["fox-book", "The Fox Who Lost the Morning book"], ["planner", "Floral planner"], ["wall-art", "Mountain wall art"],
  ["sticker", "Fox sticker"], ["calendar", "2026 desk calendar"], ["thank-you", "Thank you card"],
];

const limeButton = "inline-flex items-center gap-3 rounded-xl bg-[#e2fb52] font-bold text-[#2e0f57] shadow-md transition hover:brightness-95";

function SectionHeading({ title, link, href }: { title: string; link: string; href: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <h2 className="text-2xl font-extrabold sm:text-3xl">
        {title}
        <span className="mt-1 block h-1 w-16 rounded-full bg-[#c5e83b]" />
      </h2>
      <Link href={href} className="shrink-0 text-sm font-bold hover:text-[#7b3fa0]">{link} →</Link>
    </div>
  );
}

export default function Home() {
  return (
    <div className={`${font.className} min-h-screen w-full bg-white text-[#2e0f57]`}>
      {/* Top bar */}
      <div className="bg-[#5b2a7e] text-sm text-white">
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
      <header className="bg-[#f9f4fb]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-y-3 px-4 py-3 sm:px-10 lg:px-16">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo-mark.png" alt="" width={60} height={57} priority />
            <span>
              <span className="block text-3xl font-black leading-none">PRINTIVE</span>
              <span className="block text-sm font-semibold">Design. Print. Personalize.</span>
            </span>
          </Link>
          <nav className="order-last flex w-full gap-6 overflow-x-auto whitespace-nowrap text-sm font-bold lg:order-none lg:w-auto">
            {nav.map(([label, href], i) => (
              <Link key={href} href={href} className={`border-b-2 pb-1 hover:text-[#7b3fa0] ${i === 0 ? "border-[#c5e83b] text-[#7da012]" : "border-transparent"}`}>{label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <button aria-label="Search"><Icon name="search" className="h-7 w-7" /></button>
            <Link href="/account" aria-label="Account"><Icon name="user" className="h-7 w-7" /></Link>
            <Link href="/cart" aria-label="Cart" className="relative">
              <Icon name="cart" className="h-7 w-7" />
              <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-[#e2fb52] text-xs font-bold">0</span>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-gradient-to-r from-[#c9a9e0] to-[#dcc6ec]">
          <div className="mx-auto flex max-w-[1200px] flex-col lg:relative lg:h-[370px]">
            <div className="relative z-10 px-6 py-10 sm:px-20 lg:w-[480px] lg:pr-0 lg:pt-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5b2a7e]">Custom Prints &amp; Creative Designs</p>
              <h1 className="mt-4 text-5xl font-black leading-[1.02]">
                Bring Your<br />Ideas to{" "}
                <span className="border-b-4 border-[#c5e83b] text-[#8a9a2b] [text-shadow:0_0_14px_#f1ff8a]">Life</span>
              </h1>
              <p className="mt-5 max-w-sm font-semibold">Beautiful designs, high-quality prints and personalized products for every occasion.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/shop" className={`${limeButton} px-7 py-3`}>Shop Now <span>→</span></Link>
                <Link href="/quote" className="rounded-xl border-2 border-[#5b2a7e] px-6 py-2.5 font-bold hover:bg-white/50">Get a Custom Quote</Link>
              </div>
            </div>
            <Image src="/hero.jpg" alt="Floral planner, mug, framed art and 2026 desk calendar" width={749} height={370} priority className="h-auto w-full lg:absolute lg:right-0 lg:top-0 lg:h-full lg:w-[749px] lg:[mask-image:linear-gradient(to_right,transparent,black_8%)]" />
          </div>
        </section>

        <div className="mx-auto max-w-[1200px] px-4 pb-10 sm:px-10">
          {/* Features */}
          <ul className="relative z-10 -mt-2 grid gap-4 rounded-3xl bg-[#f8f1fa] p-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(([icon, title, text]) => (
              <li key={title} className="flex items-center justify-center gap-4 border-[#dcc6ec] max-sm:justify-start lg:border-r lg:last:border-r-0">
                <Icon name={icon} className="h-10 w-10 shrink-0 text-[#7b3fa0]" />
                <div><p className="text-sm font-extrabold">{title}</p><p className="text-xs">{text}</p></div>
              </li>
            ))}
          </ul>

          {/* Categories */}
          <section className="mt-6">
            <SectionHeading title="Shop by Category" link="View All Categories" href="/categories" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {categories.map(([id, label]) => (
                <Link key={id} href={`/categories/${id}`} className="group text-center text-sm font-bold">
                  <Image src={`/cat-${id}.jpg`} alt="" width={166} height={147} className="aspect-[166/147] w-full rounded-2xl object-cover transition group-hover:-translate-y-1" />
                  <span className="mt-2 block">{label}</span>
                </Link>
              ))}
              <Link href="/templates" className="group text-center text-sm font-bold">
                <span className="grid aspect-[166/147] place-items-center rounded-2xl bg-[#ebf4dc] transition group-hover:-translate-y-1">
                  <Icon name="download" className="h-24 w-24" />
                </span>
                <span className="mt-2 block">Templates<br /><span className="font-semibold">(Digital Download)</span></span>
              </Link>
            </div>
          </section>

          {/* Promo banners */}
          <section className="mt-8 grid gap-4 lg:grid-cols-2">
            {promos.map((p) => (
              <div key={p.tag} className="flex flex-col overflow-hidden rounded-2xl bg-[#d9c0ea] sm:min-h-[220px] sm:flex-row sm:items-center sm:justify-between">
                <div className="p-6 sm:max-w-[290px] lg:pr-0">
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5b2a7e]">{p.tag}</p>
                  <h3 className="mt-1 text-2xl font-black leading-tight xl:text-3xl">{p.title[0]}<br />{p.title[1]}</h3>
                  <p className="mt-2 max-w-[240px] text-sm font-semibold">{p.text}</p>
                  <Link href={p.href} className={`${limeButton} mt-4 px-5 py-2 text-sm`}>{p.cta} <span>→</span></Link>
                </div>
                <Image src={`/${p.image}.jpg`} alt="" width={p.width} height={p.height} className="h-auto w-full min-w-0 self-end sm:w-1/2 [mask-image:linear-gradient(to_right,transparent,black_15%)]" />
              </div>
            ))}
          </section>

          {/* Popular products */}
          <section className="mt-6">
            <SectionHeading title="Popular Products" link="View All" href="/shop" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {products.map(([id, name]) => (
                <Link key={id} href={`/products/${id}`}>
                  <Image src={`/product-${id}.jpg`} alt={name} width={170} height={133} className="aspect-[170/133] w-full rounded-2xl object-cover transition hover:-translate-y-1" />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
