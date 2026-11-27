"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { logoutAction } from "@/app/actions/auth";
import type { SessionUser } from "@/lib/types";
import { useTheme } from "./ThemeProvider";
import { SOCIAL_LINKS, SocialIcon, linkProps, whatsappUrl } from "./social";

const nav = [
  ["Home", "/"],
  ["Shop", "/shop"],
  ["Custom Orders", "/custom-orders"],
  ["Design Services", "/design-services"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

function Icon({ name, className = "h-6 w-6" }: { name: "user" | "cart" | "search" | "sun" | "moon"; className?: string }) {
  const paths = {
    user: "M12 11a4 4 0 100-8 4 4 0 000 8zM4 21c0-5 3.5-7 8-7s8 2 8 7z",
    cart: "M2 3h3l3 12h11l2-8H6M9 21a1 1 0 100-2 1 1 0 000 2zM18 21a1 1 0 100-2 1 1 0 000 2z",
    search: "M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15zM16 16l5 5",
    sun: "M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6 4.2 4.2M19.8 19.8l-1.4-1.4M18.4 5.6l1.4-1.4M4.2 19.8l1.4-1.4M12 7a5 5 0 100 10 5 5 0 000-10z",
    moon: "M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z",
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export function StoreHeader({ user, cartCount = 0 }: { user: SessionUser | null; cartCount?: number }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <>
      <div className="bg-[var(--brand)] text-sm text-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-2 lg:justify-between lg:pl-60">
          <div className="flex flex-wrap items-center justify-center gap-x-4">
            <span className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5" aria-hidden="true">
                <path d="M2 6h12v10H2zM14 9h4l4 4v3h-8M6 19a2 2 0 100-4 2 2 0 000 4zM18 19a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
              Sri Lanka Wide Delivery
            </span>
            <span className="hidden md:inline">| &nbsp; Custom Design &amp; Print</span>
            <span className="hidden md:inline">| &nbsp; Bulk Orders for Schools, Events &amp; Businesses</span>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            {(["instagram", "facebook", "tiktok", "youtube"] as const).map((name) => (
              <a key={name} {...linkProps(SOCIAL_LINKS[name])} aria-label={name} className="hover:text-[var(--lime-bright)]">
                <SocialIcon name={name} />
              </a>
            ))}
            <a {...linkProps(whatsappUrl)} aria-label="WhatsApp" className="hover:text-[var(--lime-bright)]">
              <SocialIcon name="whatsapp" />
            </a>
          </div>
        </div>
      </div>

      <header className="bg-[var(--header-surface)]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-y-3 px-4 py-3 sm:px-10 lg:px-16">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo-mark.png" alt="" width={60} height={57} priority />
            <span>
              <span className="block text-3xl font-black leading-none">PRINTIVE</span>
              <span className="block text-sm font-semibold">Design. Print. Personalize.</span>
            </span>
          </Link>

          <nav className="order-last flex w-full gap-6 overflow-x-auto whitespace-nowrap text-sm font-bold lg:order-none lg:w-auto">
            {nav.map(([label, href]) => {
              const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-1 border-b-2 pb-1 hover:text-[var(--accent)] ${
                    active ? "border-[var(--lime)] text-[var(--lime-ink)]" : "border-transparent"
                  }`}
                >
                  {label}
                  {href === "/shop" && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="h-3.5 w-3.5" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-5">
            <Link href="/track" aria-label="Track order" className="hover:text-[var(--accent)]">
              <Icon name="search" className="h-7 w-7" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Light theme" : "Dark theme"}
              className="hover:text-[var(--accent)]"
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} className="h-6 w-6" />
            </button>

            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label="Account menu"
                aria-expanded={menuOpen}
                className="flex items-center gap-1 hover:text-[var(--accent)]"
              >
                <Icon name="user" className="h-7 w-7" />
                {user && <span className="hidden max-w-24 truncate text-sm font-bold sm:inline">
                  {user.name.split(" ")[0]}
                </span>}
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] py-1 text-sm shadow-xl">
                  {user ? (
                    <>
                      <div className="border-b border-[var(--divider)] px-4 py-2">
                        <p className="truncate font-bold">{user.name}</p>
                        <p className="truncate text-xs text-[var(--accent)]">{user.email}</p>
                      </div>
                      <Link href="/profile" className="block px-4 py-2 hover:bg-[var(--panel)]" onClick={() => setMenuOpen(false)}>
                        My Profile
                      </Link>
                      <Link href="/profile#orders" className="block px-4 py-2 hover:bg-[var(--panel)]" onClick={() => setMenuOpen(false)}>
                        My Orders
                      </Link>
                      <Link href="/track" className="block px-4 py-2 hover:bg-[var(--panel)]" onClick={() => setMenuOpen(false)}>
                        Track an Order
                      </Link>
                      <form action={logoutAction}>
                        <button type="submit" className="block w-full px-4 py-2 text-left hover:bg-[var(--panel)]">
                          Logout
                        </button>
                      </form>
                    </>
                  ) : (
                    <>
                      <Link href="/login" className="block px-4 py-2 hover:bg-[var(--panel)]" onClick={() => setMenuOpen(false)}>
                        Login
                      </Link>
                      <Link href="/register" className="block px-4 py-2 hover:bg-[var(--panel)]" onClick={() => setMenuOpen(false)}>
                        Create Customer Account
                      </Link>
                      <Link href="/track" className="block px-4 py-2 hover:bg-[var(--panel)]" onClick={() => setMenuOpen(false)}>
                        Track an Order
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            <Link href="/cart" aria-label="Cart" className="relative">
              <Icon name="cart" className="h-7 w-7" />
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-[var(--lime-bright)] px-1 text-xs font-bold text-[#2e0f57]">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Floating WhatsApp button */}
      <a
        {...linkProps(whatsappUrl)}
        aria-label="Chat with us on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition hover:scale-105"
      >
        <SocialIcon name="whatsapp" className="h-8 w-8" />
      </a>
    </>
  );
}
