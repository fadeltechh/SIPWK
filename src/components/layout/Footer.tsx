import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 py-8 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-zinc-400">
        <p>
          &copy; {year} {SITE_CONFIG.name}. Dibangun dengan Next.js.
        </p>
        <p>App Router &bull; TypeScript &bull; Tailwind CSS</p>
      </div>
    </footer>
  );
}
