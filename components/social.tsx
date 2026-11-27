// Add your real links here.
export const SOCIAL_LINKS = {
  instagram: "", // e.g. "https://www.instagram.com/yourpage"
  facebook: "",
  tiktok: "",
  youtube: "",
};

// Country code + number, digits only. Sri Lanka: 94, then the number without the first 0.
const WHATSAPP_NUMBER = "";
const WHATSAPP_MESSAGE = "Hello Printive, I would like to ask about an order.";

export const whatsappUrl = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  : "";

export const socialPaths = {
  instagram: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 16a4 4 0 100-8 4 4 0 000 8zM17 7h.01",
  facebook: "M14 21v-8h3l.5-3H14V8c0-1 .5-2 2-2h2V3h-3c-3 0-4 2-4 4v3H8v3h3v8",
  tiktok: "M14 3v12a4 4 0 11-4-4M14 3c0 3 2 5 5 5",
  youtube: "M3 7q0-2 2-2h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2zM10 9l5 3-5 3z",
  whatsapp: "M3 21l1.6-4.8A9 9 0 1112 21a9 9 0 01-4.4-1.2zM8.5 8c-.5 3.5 4 8 7.500 7.500l.5-1.8-2.500-1.2-1 1.2c-1.5-.6-2.6-1.7-3.200-3.200l1.200-1-1.200-2.500z",
};

export function SocialIcon({ name, className = "h-5 w-5" }: { name: keyof typeof socialPaths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={socialPaths[name]} />
    </svg>
  );
}

// Opens in a new tab once a link is set.
export const linkProps = (url: string) =>
  url ? { href: url, target: "_blank", rel: "noopener noreferrer" } : { href: "#" };
