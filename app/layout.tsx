import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { CartProvider } from "@/components/CartProvider";
import { StoreFooter } from "@/components/StoreFooter";
import { StoreHeader } from "@/components/StoreHeader";
import { StoreShell } from "@/components/StoreShell";
import { ThemeProvider } from "@/components/ThemeProvider";
import { getSession } from "@/lib/auth";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Printive — Design. Print. Personalize.",
  description: "Custom prints, cash-on-delivery orders and online courier tracking.",
};

async function HeaderWithSession() {
  const user = await getSession();
  return <StoreHeader user={user} />;
}

function HeaderFallback() {
  return <div className="h-[130px] bg-[var(--header-surface)]" />;
}

function Shell({ children }: { children: import("react").ReactNode }) {
  return (
    <StoreShell
      header={
        <Suspense fallback={<HeaderFallback />}>
          <HeaderWithSession />
        </Suspense>
      }
      footer={<StoreFooter />}
    >
      {children}
    </StoreShell>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <CartProvider>
            <Shell>{children}</Shell>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
