import Image from "next/image";
import Link from "next/link";
import { Nunito } from "next/font/google";
import { Icon, SectionHeading, limeButton } from "@/app/components/site";

const font = Nunito({ subsets: ["latin"] });

// Replace the text in [square brackets] with your real details.
const story = [
  "[How and when Printive started, and who is behind it.]",
  "[What you enjoy making and what you want customers to experience.]",
];

const values = [
  ["diamond", "High Quality Prints", "Vibrant & Long Lasting"],
  ["wand", "Personalized for You", "Add names, photos & more"],
  ["layers", "Creative & Unique Designs", "Modern, stylish & meaningful"],
  ["headset", "Friendly Support", "We're here to help"],
] as const;

const offers = [
  ["Custom Printing", "Personalized gifts and printed products.", "/custom-orders"],
  ["Design Services", "Creative designs for your ideas.", "/design-services"],
  ["Digital Templates", "Templates and printables.", "/templates"],
];

export default function AboutPage() {
  return (
    <div className={`${font.className} min-h-screen w-full bg-[var(--surface)] text-[var(--ink)]`}>
      <div>
        {/* Page banner */}
        <section className="bg-gradient-to-r from-[var(--accent-soft)] to-[var(--border-strong)] px-4 py-12 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand)]">About Printive</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">Design. Print. Personalize.</h1>
          <p className="mx-auto mt-4 max-w-lg font-semibold">Beautiful designs, high-quality prints and personalized products for every occasion.</p>
        </section>

        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-10">
          {/* Story */}
          <section className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Our Story</h2>
              <span className="mt-2 block h-1 w-16 rounded-full bg-[var(--lime)]" />
              {story.map((text) => (
                <p key={text} className="mt-4 rounded-xl border-2 border-dashed border-[var(--accent-soft)] p-4">{text}</p>
              ))}
            </div>
            <Image src="/hero.jpg" alt="Planner, mug, framed art and desk calendar" width={749} height={370} className="h-auto w-full rounded-3xl shadow-lg" />
          </section>

          {/* Values */}
          <section className="mt-12">
            <SectionHeading title="Why Printive" link="Browse categories" href="/categories" />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(([icon, title, text]) => (
                <li key={title} className="rounded-2xl bg-[var(--panel)] p-6 text-center">
                  <Icon name={icon} className="mx-auto h-12 w-12 text-[var(--accent)]" />
                  <h3 className="mt-3 font-extrabold">{title}</h3>
                  <p className="mt-1 text-sm">{text}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* What we do */}
          <section className="mt-12">
            <h2 className="mb-5 text-2xl font-extrabold sm:text-3xl">What We Do</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {offers.map(([title, text, href]) => (
                <Link key={href} href={href} className="rounded-2xl bg-[var(--accent-muted)] p-6 transition hover:-translate-y-1">
                  <h3 className="text-lg font-extrabold">{title}</h3>
                  <p className="mt-1 text-sm">{text}</p>
                  <span className="mt-3 block text-sm font-bold">Learn more →</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-12 rounded-3xl bg-[var(--panel)] p-8 text-center">
            <h2 className="text-2xl font-black sm:text-3xl">Let&apos;s bring your ideas to life</h2>
            <Link href="/custom-orders#quote" className={`${limeButton} mt-5 px-7 py-3`}>Get a Custom Quote <span>→</span></Link>
          </section>
        </div>
      </div>
    </div>
  );
}