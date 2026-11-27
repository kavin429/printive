import Link from "next/link";
import { Nunito } from "next/font/google";
import { limeButton } from "@/app/components/site";
import { CONTACT } from "@/app/components/contact-details";
import ContactForm from "./ContactForm";

const font = Nunito({ subsets: ["latin"] });

const details = [
  ["Email", CONTACT.email],
  ["Phone / WhatsApp", CONTACT.phone],
  ["Location", CONTACT.location],
  ["Opening Hours", CONTACT.hours],
];

export default function ContactPage() {
  return (
    <div className={`${font.className} min-h-screen w-full bg-[var(--surface)] text-[var(--ink)]`}>
      <div>
        {/* Page banner */}
        <section className="bg-gradient-to-r from-[var(--accent-soft)] to-[var(--border-strong)] px-4 py-12 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand)]">Contact Us</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">We&apos;re Here to Help</h1>
          <p className="mx-auto mt-4 max-w-md font-semibold">Send us your question about our products, designs or orders.</p>
        </section>

        <div className="mx-auto grid max-w-[1200px] items-start gap-8 px-4 py-10 sm:px-10 lg:grid-cols-[1fr_2fr]">
          <div className="grid gap-4">
            <dl className="grid gap-4">
              {details.map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-[var(--panel)] p-5">
                  <dt className="text-xs font-extrabold uppercase tracking-widest text-[var(--accent)]">{label}</dt>
                  <dd className="mt-1 break-words font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="rounded-2xl bg-[var(--accent-muted)] p-5">
              <h2 className="text-xl font-black">Need a custom order?</h2>
              <Link href="/custom-orders#quote" className={`${limeButton} mt-3 px-5 py-2 text-sm`}>Get a Quote <span>→</span></Link>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}