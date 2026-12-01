"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LoginView } from "@/components/sipwk/LoginView";
import { loadStoredSession } from "@/lib/sipwk-mock";

export default function LoginPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const existing = loadStoredSession();
    if (existing) {
      router.replace("/dashboard");
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <main className="center">
        <div className="loader" />
        <p>Menyiapkan SIPWK...</p>
      </main>
    );
  }

  return <LoginView onSuccess={() => router.push("/dashboard")} />;
}
