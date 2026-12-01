export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export type SidebarTab =
  | "Dashboard"
  | "Barang"
  | "Stok"
  | "Transaksi"
  | "Pelanggan"
  | "Laporan";

export interface OperatorSession {
  username: string;
  name: string;
  role: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  price: number;
  unit: string;
}

export interface Stock {
  id: string;
  productId: string;
  quantity: number;
  minimum: number;
}

export interface Customer {
  id: string;
  code: string;
  name: string;
  phone: string;
  address: string;
}

export interface SaleItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Sale {
  id: string;
  invoice: string;
  soldAt: string;
  customerId: string | null;
  customerName: string;
  total: number;
  paid: number;
  change: number;
  items: SaleItem[];
}

export interface CartItem {
  id: string;
  code: string;
  name: string;
  price: number;
  unit: string;
  quantity: number;
  stock: number;
}

export interface ReceiptData {
  invoice: string;
  date: string;
  total: number;
  paid: number;
  change: number;
  items: Array<{
    name: string;
    quantity: number;
    subtotal: number;
  }>;
}

export interface SipwkStore {
  products: Product[];
  stocks: Stock[];
  customers: Customer[];
  sales: Sale[];
}

export interface RecentSaleItem {
  id: string;
  invoice: string;
  soldAt: string;
  customerName: string;
  total: number;
}

export interface LowStockItem {
  id: string;
  name: string;
  unit: string;
  quantity: number;
  minimum: number;
}

export interface DashboardSummary {
  totalProducts: number;
  totalStockUnits: number;
  totalTransactions: number;
  totalSalesAmount: number;
  recentSales: RecentSaleItem[];
  lowStocks: LowStockItem[];
}
