"use client";

import { FormEvent, useState } from "react";
import { formatDisplayName, saveStoredSession } from "@/lib/sipwk-mock";
import type { OperatorSession } from "@/types";

interface LoginViewProps {
  onSuccess: (session: OperatorSession) => void;
}

export function LoginView({ onSuccess }: LoginViewProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanUser = username.trim();

    if (!cleanUser || !password) {
      setError("Username dan password wajib diisi.");
      return;
    }

    setError("");
    setBusy(true);

    // Simulasi singkat proses autentikasi pada mode prototype frontend.
    window.setTimeout(() => {
      const session: OperatorSession = {
        username: cleanUser.toLowerCase(),
        name: formatDisplayName(cleanUser),
        role: "Operator Warung",
      };
      saveStoredSession(session);
      setBusy(false);
      onSuccess(session);
    }, 250);
  };

  return (
    <main className="login-shell">
      <section className="login-card">
        <p className="eyebrow">SISTEM INFORMASI PENJUALAN WARUNG KELONTONG</p>
        <h1>
          Warung lebih tertata,
          <br />
          penjualan lebih mudah.
        </h1>
        <p className="muted">
          Kelola barang, stok, pelanggan, dan transaksi dalam satu tempat.
        </p>

        <form onSubmit={handleSubmit} className="form-stack">
          <label className="sipwk-field">
            Username
            <input
              className="sipwk-input"
              name="username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username"
              required
            />
          </label>

          <label className="sipwk-field">
            Password
            <input
              className="sipwk-input"
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              required
            />
          </label>

          {error && (
            <div className="alert error" role="alert">
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="sipwk-btn primary" disabled={busy}>
            {busy ? "Memeriksa..." : "Masuk ke SIPWK"}
          </button>
        </form>

        <p className="login-hint">
          Mode tampilan prototype frontend: masukkan username dan password apa
          saja (misalnya <strong>kasir</strong> / <strong>123456</strong>)
          untuk membuka Dashboard.
        </p>
      </section>

      <aside className="login-visual">
        <div>
          <span>WARUNG DIGITAL</span>
          <h2>Semua kebutuhan operasional warung, dalam satu layar.</h2>
          <p>Data tersimpan aman dan saling terhubung.</p>
        </div>
      </aside>
    </main>
  );
}
