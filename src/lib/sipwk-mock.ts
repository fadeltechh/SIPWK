import type {
  DashboardSummary,
  OperatorSession,
  SidebarTab,
} from "@/types";

export const SIDEBAR_TABS: SidebarTab[] = [
  "Dashboard",
  "Barang",
  "Stok",
  "Transaksi",
  "Pelanggan",
  "Laporan",
];

const SESSION_KEY = "sipwk_operator_session";

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value || 0);
}

export function formatDisplayName(username: string): string {
  const cleaned = username.trim();
  if (!cleaned) return "Operator Warung";
  return cleaned
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export function loadStoredSession(): OperatorSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OperatorSession>;
    if (parsed.username && parsed.name) {
      return {
        username: parsed.username,
        name: parsed.name,
        role: parsed.role || "Operator Warung",
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveStoredSession(session: OperatorSession): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Abaikan kegagalan storage pada mode private browsing.
  }
}

export function clearStoredSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Abaikan kegagalan storage.
  }
}

export const MOCK_DASHBOARD_DATA: DashboardSummary = {
  totalProducts: 12,
  totalStockUnits: 248,
  totalTransactions: 18,
  totalSalesAmount: 1_845_000,
  recentSales: [
    {
      id: "sale-1",
      invoice: "TRX-20261201-006",
      soldAt: "2026-12-01T14:25:00+08:00",
      customerName: "Ibu Sari",
      total: 142_500,
    },
    {
      id: "sale-2",
      invoice: "TRX-20261201-005",
      soldAt: "2026-12-01T12:10:00+08:00",
      customerName: "Pelanggan umum",
      total: 58_000,
    },
    {
      id: "sale-3",
      invoice: "TRX-20261201-004",
      soldAt: "2026-12-01T09:45:00+08:00",
      customerName: "Pak Hendra",
      total: 215_000,
    },
    {
      id: "sale-4",
      invoice: "TRX-20261130-003",
      soldAt: "2026-11-30T19:15:00+08:00",
      customerName: "Bu Rina",
      total: 87_500,
    },
    {
      id: "sale-5",
      invoice: "TRX-20261130-002",
      soldAt: "2026-11-30T16:05:00+08:00",
      customerName: "Pelanggan umum",
      total: 34_000,
    },
    {
      id: "sale-6",
      invoice: "TRX-20261130-001",
      soldAt: "2026-11-30T10:30:00+08:00",
      customerName: "Mas Wahyu",
      total: 164_000,
    },
  ],
  lowStocks: [
    {
      id: "stk-1",
      name: "Minyak Goreng Bimoli 1L",
      unit: "botol",
      quantity: 3,
      minimum: 10,
    },
    {
      id: "stk-2",
      name: "Gula Pasir Gulaku 1kg",
      unit: "kg",
      quantity: 4,
      minimum: 8,
    },
    {
      id: "stk-3",
      name: "Telur Ayam Negeri",
      unit: "kg",
      quantity: 2,
      minimum: 5,
    },
    {
      id: "stk-4",
      name: "Gas LPG 3kg",
      unit: "tabung",
      quantity: 1,
      minimum: 6,
    },
  ],
};
