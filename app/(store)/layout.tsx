import { Suspense, type ReactNode } from "react";
import { StoreFooter } from "@/components/StoreFooter";
import { StoreHeader } from "@/components/StoreHeader";
import { StoreShell } from "@/components/StoreShell";
import { getSession } from "@/lib/auth";

async function HeaderWithSession() {
  const user = await getSession();
  return <StoreHeader user={user} />;
}

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <StoreShell
      header={
        <Suspense fallback={<div className="h-[130px] bg-[var(--header-surface)]" />}>
          <HeaderWithSession />
        </Suspense>
      }
      footer={<StoreFooter />}
    >
      {children}
    </StoreShell>
  );
}
