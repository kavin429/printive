import Image from "next/image";
import Link from "next/link";
import { Nunito } from "next/font/google";
import { SectionHeading, limeButton } from "@/app/components/site";

const font = Nunito({ subsets: ["latin"] });

// Sample services: edit to match what you offer.
const services = [
  { name: "Planner & Journal Design", text: "Covers and inside pages made around how you plan.", image: "cat-planners" },
  { name: "Wall Art & Illustration", text: "Artwork for your home, office or gift.", image: "cat-wall-art" },
  { name: "Calendar Design", text: "Calendars with your photos, artwork or brand.", image: "cat-calendars" },
  { name: "Sticker Design", text: "Characters, labels and decorative stickers.", image: "cat-stickers" },
  { name: "Greeting Card Design", text: "Cards for birthdays, thank-yous and events.", image: "cat-cards" },
  { name: "Coloring Book Design", text: "Line art and activity pages for young readers.", image: "cat-coloring" },
];

const steps = [
  ["Send your brief", "Tell us what you need, who it is for and the style you like."],
  ["Review the draft", "Look over the first design and tell us what to change."],
  ["Get the final design", "Approve the finished design for printing or digital use."],
];

export default function DesignServicesPage() {
  return (
    <div className={`${font.className} min-h-screen w-full bg-[var(--surface)] text-[var(--ink)]`}>
      <div>
        {/* Hero */}
        <section className="bg-gradient-to-r from-[var(--accent-soft)] to-[var(--border-strong)]">
          <div className="mx-auto grid max-w-[1200px] items-center gap-6 px-4 py-10 sm:px-10 md:grid-cols-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand)]">Design Services</p>
              <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">Creative Designs<br />for Your Ideas</h1>
              <p className="mt-4 max-w-sm font-semibold">Modern, stylish and meaningful designs for personal, school, event and business needs.</p>
              <Link href="/custom-orders#quote" className={`${limeButton} mt-6 px-7 py-3`}>Request a Design <span>→</span></Link>
            </div>
            <Image src="/hero.jpg" alt="Planner, mug, framed art and desk calendar designs" width={749} height={370} priority className="h-auto w-full rounded-3xl shadow-lg" />
          </div>
        </section>

        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-10">
          <SectionHeading title="What We Design" link="Ask about your project" href="/custom-orders#quote" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.name} className="flex flex-col overflow-hidden rounded-2xl bg-[var(--panel)] shadow-sm">
                <Image src={`/${s.image}.jpg`} alt="" width={170} height={140} className="aspect-[170/120] w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-lg font-extrabold">{s.name}</h3>
                  <p className="mt-1 text-sm">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <section className="mt-10">
            <h2 className="mb-5 text-2xl font-extrabold sm:text-3xl">Our Design Process</h2>
            <ol className="grid gap-4 md:grid-cols-3">
              {steps.map(([title, text], i) => (
                <li key={title} className="rounded-2xl bg-[var(--panel)] p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--lime-bright)] font-black">{i + 1}</span>
                  <h3 className="mt-3 font-extrabold">{title}</h3>
                  <p className="mt-1 text-sm">{text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-10 rounded-3xl bg-[var(--accent-muted)] p-8 text-center">
            <h2 className="text-2xl font-black sm:text-3xl">Have a design in mind?</h2>
            <p className="mt-2 font-semibold">Share your idea with us and ask for a quote.</p>
            <Link href="/custom-orders#quote" className={`${limeButton} mt-5 px-7 py-3`}>Get a Quote <span>→</span></Link>
          </section>
        </div>
      </div>
    </div>
  );
}