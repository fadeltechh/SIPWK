"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DashboardView } from "@/components/sipwk/DashboardView";
import { clearStoredSession, loadStoredSession } from "@/lib/sipwk-mock";
import type { OperatorSession } from "@/types";

export default function TransaksiPage() {
  const router = useRouter();
  const [session, setSession] = useState<OperatorSession | null>(null);

  useEffect(() => {
    const existing = loadStoredSession();
    if (!existing) {
      router.replace("/login");
      return;
    }
    setSession(existing);
  }, [router]);

  if (!session) {
    return (
      <main className="center">
        <div className="loader" />
        <p>Menyiapkan SIPWK...</p>
      </main>
    );
  }

  return (
    <DashboardView
      session={session}
      initialTab="Transaksi"
      onLogout={() => {
        clearStoredSession();
        router.push("/login");
      }}
    />
  );
}
