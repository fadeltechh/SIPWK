import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-semibold text-slate-500 dark:text-zinc-400">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400">
        Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <div className="mt-6">
        <Button href="/">Kembali ke Beranda</Button>
      </div>
    </div>
  );
}
