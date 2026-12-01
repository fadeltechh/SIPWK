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
