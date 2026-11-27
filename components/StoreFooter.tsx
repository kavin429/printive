import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { SOCIAL_LINKS, SocialIcon, linkProps, whatsappUrl } from "./social";

const columns = [
  {
    title: "Shop",
    links: [
      ["All Products", "/shop"],
      ["Custom Orders", "/custom-orders"],
      ["Design Services", "/design-services"],
    ],
  },
  {
    title: "Help",
    links: [
      ["About Us", "/about"],
      ["Contact Us", "/contact"],
      ["Track Your Order", "/track"],
    ],
  },
];

const socials = ["instagram", "facebook", "tiktok", "youtube"] as const;

function Heading({ children }: { children: string }) {
  return (
    <h2 className="text-base font-extrabold">
      {children}
      <span className="mt-1.5 block h-1 w-10 rounded-full bg-[var(--lime-bright)]" />
    </h2>
  );
}

async function getFooterYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function StoreFooter() {
  const year = await getFooterYear();

  return (
    <footer className="mt-16 bg-[var(--brand)] text-sm text-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
        {/* Brand and social media */}
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo-mark.png" alt="" width={48} height={46} />
            <span>
              <span className="block text-2xl font-black leading-none">PRINTIVE</span>
              <span className="block text-xs font-semibold">Design. Print. Personalize.</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs leading-6 text-white/80">
            Beautiful designs, high-quality prints and personalized products for every occasion.
          </p>
          <ul className="mt-5 flex gap-3">
            {socials.map((name) => (
              <li key={name}>
                <a {...linkProps(SOCIAL_LINKS[name])} aria-label={name} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-[var(--lime-bright)] hover:text-[#2e0f57]">
                  <SocialIcon name={name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <Heading>{column.title}</Heading>
            <ul className="mt-4 space-y-3">
              {column.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-white/80 transition hover:text-[var(--lime-bright)]">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Payment, delivery and WhatsApp */}
        <div>
          <Heading>Payment &amp; Delivery</Heading>
          <p className="mt-4 leading-6 text-white/80">
            Cash on Delivery only. No online payment required. We deliver island-wide by courier.
          </p>
          <a {...linkProps(whatsappUrl)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#25d366] px-5 py-3 font-bold text-[#06351a] transition hover:brightness-105">
            <SocialIcon name="whatsapp" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Bottom bar: extra bottom space keeps clear of the floating WhatsApp button */}
      <div className="border-t border-white/15 px-6 pb-24 pt-5 text-center text-xs text-white/70">
        © {year} Printive. All rights reserved.
      </div>
    </footer>
  );
}
