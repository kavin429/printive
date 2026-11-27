"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logoutAction } from "@/app/actions/auth";

const links = [
  { href: "/admin", label: "Overview", icon: "M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z" },
  { href: "/admin/customers", label: "Customers", icon: "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 3.5a4 4 0 010 7.500M18 15.500c2.500.700 4 2.500 4 5.500" },
  { href: "/admin/categories", label: "Categories", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { href: "/admin/templates", label: "Templates", icon: "M4 3h16v18H4zM8 7h8M8 11h8M8 15h5" },
  { href: "/admin/products", label: "Products", icon: "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10" },
  { href: "/admin/orders", label: "Orders", icon: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" },
  { href: "/admin/account", label: "Account", icon: "M12 11a4 4 0 100-8 4 4 0 000 8zM4 21c0-5 3.500-7 8-7s8 2 8 7" },
];

const storeIcon = "M3 10l2-6h14l2 6M3 10h18M5 10v10h14V10M10 20v-6h4v6";
const logoutIcon = "M10 4H4v16h6M16 8l4 4-4 4M20 12H9";

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const item = "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition";
const idle = "text-white/80 hover:bg-white/10 hover:text-white";

export function AdminNav({ adminName }: { adminName?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // While the mobile menu is open: close it with Escape and stop the page scrolling.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-30 flex h-16 items-center gap-3 bg-[var(--brand)] px-4 text-white shadow-md lg:hidden">
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="admin-sidebar" className="rounded-lg p-2 hover:bg-white/10">
          <Icon path="M4 6h16M4 12h16M4 18h16" />
        </button>
        <span className="text-lg font-black">PRINTIVE Admin</span>
      </div>

      {/* Dark background behind the mobile menu */}
      {open && <div onClick={close} aria-hidden="true" className="fixed inset-0 z-40 bg-black/50 lg:hidden" />}

      <aside
        id="admin-sidebar"
        className={`fixed left-0 top-0 z-50 flex h-dvh w-64 flex-col bg-[var(--brand)] text-white shadow-xl transition-[translate,visibility] duration-300 lg:visible lg:translate-x-0 ${
          open ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/15 px-5 py-5">
          <Link href="/admin" onClick={close} className="flex items-center gap-2">
            <Image src="/logo-mark.png" alt="" width={40} height={38} priority />
            <span>
              <span className="block text-xl font-black leading-none">PRINTIVE</span>
              <span className="block text-xs font-semibold text-white/70">Admin Panel</span>
            </span>
          </Link>
          <button type="button" onClick={close} aria-label="Close menu" className="rounded-lg p-1 hover:bg-white/10 lg:hidden">
            <Icon path="M6 6l12 12M18 6L6 18" />
          </button>
        </div>

        {/* This part scrolls if the screen is short */}
        <nav aria-label="Admin" className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
          {links.map(({ href, label, icon }) => {
            const active = href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                onClick={close}
                aria-current={active ? "page" : undefined}
                className={`${item} ${active ? "bg-[var(--lime-bright)] text-[var(--ink)] shadow-md" : idle}`}
              >
                <Icon path={icon} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-white/15 px-3 py-4">
          {adminName && <p className="truncate px-4 pb-2 text-xs text-white/70">Signed in as {adminName}</p>}
          <Link href="/" onClick={close} className={`${item} ${idle}`}>
            <Icon path={storeIcon} />
            View Store
          </Link>
          <form action={logoutAction}>
            <button type="submit" className={`${item} ${idle}`}>
              <Icon path={logoutIcon} />
              Logout
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}