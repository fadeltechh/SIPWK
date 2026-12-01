import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Informasi struktur awal proyek Next.js.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Tentang Proyek</h1>
      <p className="text-slate-600 dark:text-zinc-400">
        Halaman ini adalah contoh rute sekunder menggunakan Next.js App Router
        di dalam direktori{" "}
        <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm dark:bg-zinc-800">
          src/app/about/page.tsx
        </code>
        .
      </p>
      <div className="rounded-xl border border-slate-200 p-6 dark:border-zinc-800">
        <h2 className="text-lg font-semibold">Konvensi Direktori</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-zinc-400">
          <li>
            <strong>src/app/</strong>: Halaman, layout, metadata, dan API route
            handlers.
          </li>
          <li>
            <strong>src/components/</strong>: Komponen UI dan layout yang dapat
            digunakan ulang.
          </li>
          <li>
            <strong>src/lib/</strong>: Konstanta, konfigurasi, dan fungsi
            utilitas.
          </li>
          <li>
            <strong>src/types/</strong>: Definisi tipe TypeScript bersama.
          </li>
        </ul>
      </div>
      <div>
        <Button href="/" variant="outline">
          Kembali ke Beranda
        </Button>
      </div>
    </div>
  );
}
