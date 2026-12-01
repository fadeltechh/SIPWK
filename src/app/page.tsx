"use client";

import { useEffect, useState } from "react";
import { DashboardView } from "@/components/sipwk/DashboardView";
import { LoginView } from "@/components/sipwk/LoginView";
import { clearStoredSession, loadStoredSession } from "@/lib/sipwk-mock";
import type { OperatorSession } from "@/types";

export default function HomePage() {
  const [session, setSession] = useState<OperatorSession | null | undefined>(
    undefined,
  );

  useEffect(() => {
    setSession(loadStoredSession());
  }, []);

  if (session === undefined) {
    return (
      <main className="center">
        <div className="loader" />
        <p>Menyiapkan SIPWK...</p>
      </main>
    );
  }

  if (!session) {
    return <LoginView onSuccess={(nextSession) => setSession(nextSession)} />;
  }

  return (
    <DashboardView
      session={session}
      onLogout={() => {
        clearStoredSession();
        setSession(null);
      }}
    />
  );
}
