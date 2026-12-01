import type {
  Customer,
  DashboardSummary,
  OperatorSession,
  Product,
  Sale,
  SidebarTab,
  SipwkStore,
  Stock,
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
const STORE_KEY = "sipwk_prototype_store_v1";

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

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prd-1",
    code: "BRG-001",
    name: "Minyak Goreng Bimoli 1L",
    price: 18_500,
    unit: "botol",
  },
  {
    id: "prd-2",
    code: "BRG-002",
    name: "Gula Pasir Gulaku 1kg",
    price: 17_000,
    unit: "kg",
  },
  {
    id: "prd-3",
    code: "BRG-003",
    name: "Telur Ayam Negeri",
    price: 29_000,
    unit: "kg",
  },
  {
    id: "prd-4",
    code: "BRG-004",
    name: "Gas LPG 3kg",
    price: 22_000,
    unit: "tabung",
  },
  {
    id: "prd-5",
    code: "BRG-005",
    name: "Beras Ramos 5kg",
    price: 74_000,
    unit: "sak",
  },
  {
    id: "prd-6",
    code: "BRG-006",
    name: "Indomie Goreng",
    price: 3_500,
    unit: "pcs",
  },
  {
    id: "prd-7",
    code: "BRG-007",
    name: "Kopi Kapal Api 165g",
    price: 16_500,
    unit: "pcs",
  },
  {
    id: "prd-8",
    code: "BRG-008",
    name: "Teh Celup Sariwangi",
    price: 9_000,
    unit: "kotak",
  },
  {
    id: "prd-9",
    code: "BRG-009",
    name: "Kecap Manis Bango 275ml",
    price: 14_500,
    unit: "botol",
  },
  {
    id: "prd-10",
    code: "BRG-010",
    name: "Tepung Terigu Segitiga Biru 1kg",
    price: 13_500,
    unit: "kg",
  },
  {
    id: "prd-11",
    code: "BRG-011",
    name: "Sabun Cuci Piring Sunlight 650ml",
    price: 15_000,
    unit: "pcs",
  },
  {
    id: "prd-12",
    code: "BRG-012",
    name: "Air Mineral Aqua 600ml",
    price: 4_000,
    unit: "botol",
  },
];

export const INITIAL_STOCKS: Stock[] = [
  { id: "stk-1", productId: "prd-1", quantity: 3, minimum: 10 },
  { id: "stk-2", productId: "prd-2", quantity: 4, minimum: 8 },
  { id: "stk-3", productId: "prd-3", quantity: 2, minimum: 5 },
  { id: "stk-4", productId: "prd-4", quantity: 1, minimum: 6 },
  { id: "stk-5", productId: "prd-5", quantity: 14, minimum: 5 },
  { id: "stk-6", productId: "prd-6", quantity: 72, minimum: 20 },
  { id: "stk-7", productId: "prd-7", quantity: 18, minimum: 6 },
  { id: "stk-8", productId: "prd-8", quantity: 22, minimum: 8 },
  { id: "stk-9", productId: "prd-9", quantity: 16, minimum: 6 },
  { id: "stk-10", productId: "prd-10", quantity: 20, minimum: 8 },
  { id: "stk-11", productId: "prd-11", quantity: 16, minimum: 6 },
  { id: "stk-12", productId: "prd-12", quantity: 60, minimum: 24 },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: "cst-1",
    code: "PLG-001",
    name: "Ibu Sari",
    phone: "0812-3456-7801",
    address: "Jl. Melati No. 12",
  },
  {
    id: "cst-2",
    code: "PLG-002",
    name: "Pak Hendra",
    phone: "0813-9821-4402",
    address: "Jl. Kenanga No. 5",
  },
  {
    id: "cst-3",
    code: "PLG-003",
    name: "Bu Rina",
    phone: "0857-2201-9913",
    address: "Gang Mawar RT 03",
  },
  {
    id: "cst-4",
    code: "PLG-004",
    name: "Mas Wahyu",
    phone: "0821-7765-3304",
    address: "Jl. Anggrek No. 18",
  },
];

export const INITIAL_SALES: Sale[] = [
  {
    id: "sale-1",
    invoice: "TRX-20261201-006",
    soldAt: "2026-12-01T14:25:00+08:00",
    customerId: "cst-1",
    customerName: "Ibu Sari",
    total: 142_500,
    paid: 150_000,
    change: 7_500,
    items: [
      {
        productId: "prd-5",
        name: "Beras Ramos 5kg",
        quantity: 1,
        price: 74_000,
        subtotal: 74_000,
      },
      {
        productId: "prd-1",
        name: "Minyak Goreng Bimoli 1L",
        quantity: 2,
        price: 18_500,
        subtotal: 37_000,
      },
      {
        productId: "prd-2",
        name: "Gula Pasir Gulaku 1kg",
        quantity: 1,
        price: 17_000,
        subtotal: 17_000,
      },
      {
        productId: "prd-9",
        name: "Kecap Manis Bango 275ml",
        quantity: 1,
        price: 14_500,
        subtotal: 14_500,
      },
    ],
  },
  {
    id: "sale-2",
    invoice: "TRX-20261201-005",
    soldAt: "2026-12-01T12:10:00+08:00",
    customerId: null,
    customerName: "Pelanggan umum",
    total: 58_000,
    paid: 60_000,
    change: 2_000,
    items: [
      {
        productId: "prd-3",
        name: "Telur Ayam Negeri",
        quantity: 2,
        price: 29_000,
        subtotal: 58_000,
      },
    ],
  },
  {
    id: "sale-3",
    invoice: "TRX-20261201-004",
    soldAt: "2026-12-01T09:45:00+08:00",
    customerId: "cst-2",
    customerName: "Pak Hendra",
    total: 215_000,
    paid: 220_000,
    change: 5_000,
    items: [
      {
        productId: "prd-5",
        name: "Beras Ramos 5kg",
        quantity: 2,
        price: 74_000,
        subtotal: 148_000,
      },
      {
        productId: "prd-4",
        name: "Gas LPG 3kg",
        quantity: 2,
        price: 22_000,
        subtotal: 44_000,
      },
      {
        productId: "prd-12",
        name: "Air Mineral Aqua 600ml",
        quantity: 2,
        price: 4_000,
        subtotal: 8_000,
      },
      {
        productId: "prd-11",
        name: "Sabun Cuci Piring Sunlight 650ml",
        quantity: 1,
        price: 15_000,
        subtotal: 15_000,
      },
    ],
  },
  {
    id: "sale-4",
    invoice: "TRX-20261130-003",
    soldAt: "2026-11-30T19:15:00+08:00",
    customerId: "cst-3",
    customerName: "Bu Rina",
    total: 87_500,
    paid: 100_000,
    change: 12_500,
    items: [
      {
        productId: "prd-6",
        name: "Indomie Goreng",
        quantity: 10,
        price: 3_500,
        subtotal: 35_000,
      },
      {
        productId: "prd-7",
        name: "Kopi Kapal Api 165g",
        quantity: 2,
        price: 16_500,
        subtotal: 33_000,
      },
      {
        productId: "prd-8",
        name: "Teh Celup Sariwangi",
        quantity: 1,
        price: 9_000,
        subtotal: 9_000,
      },
      {
        productId: "prd-6",
        name: "Indomie Goreng",
        quantity: 3,
        price: 3_500,
        subtotal: 10_500,
      },
    ],
  },
  {
    id: "sale-5",
    invoice: "TRX-20261130-002",
    soldAt: "2026-11-30T16:05:00+08:00",
    customerId: null,
    customerName: "Pelanggan umum",
    total: 34_000,
    paid: 50_000,
    change: 16_000,
    items: [
      {
        productId: "prd-2",
        name: "Gula Pasir Gulaku 1kg",
        quantity: 2,
        price: 17_000,
        subtotal: 34_000,
      },
    ],
  },
  {
    id: "sale-6",
    invoice: "TRX-20261130-001",
    soldAt: "2026-11-30T10:30:00+08:00",
    customerId: "cst-4",
    customerName: "Mas Wahyu",
    total: 164_000,
    paid: 200_000,
    change: 36_000,
    items: [
      {
        productId: "prd-5",
        name: "Beras Ramos 5kg",
        quantity: 2,
        price: 74_000,
        subtotal: 148_000,
      },
      {
        productId: "prd-12",
        name: "Air Mineral Aqua 600ml",
        quantity: 4,
        price: 4_000,
        subtotal: 16_000,
      },
    ],
  },
];

export function createInitialStore(): SipwkStore {
  return {
    products: INITIAL_PRODUCTS.map((item) => ({ ...item })),
    stocks: INITIAL_STOCKS.map((item) => ({ ...item })),
    customers: INITIAL_CUSTOMERS.map((item) => ({ ...item })),
    sales: INITIAL_SALES.map((sale) => ({
      ...sale,
      items: sale.items.map((item) => ({ ...item })),
    })),
  };
}

export function loadSipwkStore(): SipwkStore {
  if (typeof window === "undefined") return createInitialStore();
  try {
    const raw = window.sessionStorage.getItem(STORE_KEY);
    if (!raw) return createInitialStore();
    const parsed = JSON.parse(raw) as Partial<SipwkStore>;
    if (
      Array.isArray(parsed.products) &&
      Array.isArray(parsed.stocks) &&
      Array.isArray(parsed.customers) &&
      Array.isArray(parsed.sales)
    ) {
      return {
        products: parsed.products,
        stocks: parsed.stocks,
        customers: parsed.customers,
        sales: parsed.sales,
      };
    }
    return createInitialStore();
  } catch {
    return createInitialStore();
  }
}

export function saveSipwkStore(store: SipwkStore): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    // Abaikan kegagalan storage pada mode private browsing.
  }
}

export const MOCK_DASHBOARD_DATA: DashboardSummary = {
  totalProducts: INITIAL_PRODUCTS.length,
  totalStockUnits: INITIAL_STOCKS.reduce((sum, item) => sum + item.quantity, 0),
  totalTransactions: INITIAL_SALES.length,
  totalSalesAmount: INITIAL_SALES.reduce((sum, item) => sum + item.total, 0),
  recentSales: INITIAL_SALES.slice(0, 6).map((sale) => ({
    id: sale.id,
    invoice: sale.invoice,
    soldAt: sale.soldAt,
    customerName: sale.customerName,
    total: sale.total,
  })),
  lowStocks: INITIAL_STOCKS.filter((item) => item.quantity <= item.minimum).map(
    (item) => {
      const product = INITIAL_PRODUCTS.find((p) => p.id === item.productId);
      return {
        id: item.id,
        name: product?.name || "-",
        unit: product?.unit || "",
        quantity: item.quantity,
        minimum: item.minimum,
      };
    },
  ),
};
