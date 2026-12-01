import { Button } from "@/components/ui/Button";
import { HOME_FEATURES, SITE_CONFIG } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="space-y-6 text-center">
        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          Next.js App Router + TypeScript + Tailwind CSS
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Selamat Datang di {SITE_CONFIG.name}
        </h1>
        <p className="mx-auto max-w-2xl text-base text-slate-600 sm:text-lg dark:text-zinc-400">
          {SITE_CONFIG.description}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button href="/about">Pelajari Struktur</Button>
          <Button href="/api/health" variant="outline">
            Cek API Health
          </Button>
        </div>
      </section>

      <section className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {HOME_FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border border-slate-200 p-6 transition-colors hover:border-slate-300 dark:border-zinc-800 dark:hover:border-zinc-700"
          >
            <h2 className="text-lg font-semibold">{feature.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
              {feature.description}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
