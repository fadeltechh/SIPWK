import type { FeatureItem, NavItem } from "@/types";

export const SITE_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || "SIPWK Web",
  description:
    "Struktur awal website modern menggunakan Next.js App Router, TypeScript, dan Tailwind CSS.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/about" },
];

export const HOME_FEATURES: FeatureItem[] = [
  {
    title: "App Router",
    description:
      "Menggunakan arsitektur routing modern Next.js dengan Server Components dan layout bersarang.",
  },
  {
    title: "TypeScript Ketat",
    description:
      "Konfigurasi TypeScript strict dengan alias path @/* untuk impor yang bersih dan aman.",
  },
  {
    title: "Tailwind CSS",
    description:
      "Styling cepat dan responsif dengan dukungan dark mode otomatis serta desain minimalis.",
  },
];
