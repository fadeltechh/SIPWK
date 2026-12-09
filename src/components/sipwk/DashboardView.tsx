"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BarangView,
  type ProductFormPayload,
} from "@/components/sipwk/BarangView";
import { LaporanView } from "@/components/sipwk/LaporanView";
import {
  PelangganView,
  type CustomerFormPayload,
} from "@/components/sipwk/PelangganView";
import {
  StokView,
  type StockFormPayload,
} from "@/components/sipwk/StokView";
import {
  TransaksiView,
  type CheckoutPayload,
} from "@/components/sipwk/TransaksiView";
import {
  SIDEBAR_TABS,
  createInitialStore,
  formatRupiah,
  loadSipwkStore,
  saveSipwkStore,
} from "@/lib/sipwk-mock";
import type {
  CartItem,
  Customer,
  OperatorSession,
  Product,
  ReceiptData,
  Sale,
  SaleItem,
  SidebarTab,
  SipwkStore,
} from "@/types";

const AVAILABLE_TABS: ReadonlySet<SidebarTab> = new Set([
  "Dashboard",
  "Barang",
  "Stok",
  "Transaksi",
  "Pelanggan",
  "Laporan",
]);

interface DashboardViewProps {
  session: OperatorSession;
  onLogout: () => void;
  initialTab?: SidebarTab;
}

export function DashboardView({
  session,
  onLogout,
  initialTab = "Dashboard",
}: DashboardViewProps) {
  const [activeTab, setActiveTab] = useState<SidebarTab>(
    AVAILABLE_TABS.has(initialTab) ? initialTab : "Dashboard",
  );
  const [store, setStore] = useState<SipwkStore>(() => createInitialStore());
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [infoNotice, setInfoNotice] = useState("");
  const [todayLabel, setTodayLabel] = useState("");

  useEffect(() => {
    setStore(loadSipwkStore());
    setHydrated(true);
    setTodayLabel(
      new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    );
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveSipwkStore(store);
    }
  }, [store, hydrated]);

  const handleNavClick = (item: SidebarTab) => {
    if (AVAILABLE_TABS.has(item)) {
      setActiveTab(item);
      setError("");
      setNotice("");
      setInfoNotice("");
      return;
    }
    setError("");
    setNotice("");
    setInfoNotice(
      `Menu "${item}" belum tersedia pada tahap ini. Saat ini tampilan tersedia untuk Login, Dashboard, Barang, Stok, dan Transaksi.`,
    );
  };

  const handleSaveProduct = (payload: ProductFormPayload): boolean => {
    setError("");
    setNotice("");
    setInfoNotice("");

    const code = payload.code.trim();
    const name = payload.name.trim();
    const unit = payload.unit.trim();
    const price = Number(payload.price);

    if (!code || !name || !unit || Number.isNaN(price) || price <= 0) {
      setError("Lengkapi data barang dan gunakan harga lebih dari nol.");
      return false;
    }

    const duplicate = store.products.some(
      (item) =>
        item.code.toLowerCase() === code.toLowerCase() &&
        item.id !== payload.id,
    );
    if (duplicate) {
      setError("ID Barang sudah digunakan.");
      return false;
    }

    if (payload.id) {
      setStore((previous) => ({
        ...previous,
        products: previous.products.map((item) =>
          item.id === payload.id
            ? { ...item, code, name, price, unit }
            : item,
        ),
      }));
      setCart((previous) =>
        previous.map((item) =>
          item.id === payload.id
            ? { ...item, code, name, price, unit }
            : item,
        ),
      );
      setNotice("Barang berhasil diperbarui.");
      return true;
    }

    const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newProductId = `prd-${uniqueSuffix}`;
    const newStockId = `stk-${uniqueSuffix}`;

    setStore((previous) => ({
      ...previous,
      products: [
        ...previous.products,
        { id: newProductId, code, name, price, unit },
      ],
      stocks: [
        ...previous.stocks,
        { id: newStockId, productId: newProductId, quantity: 0, minimum: 5 },
      ],
    }));
    setNotice("Barang berhasil ditambahkan.");
    return true;
  };

  const handleDeleteProduct = (product: Product) => {
    setError("");
    setNotice("");
    setInfoNotice("");

    const usedInSales = store.sales.some((sale) =>
      sale.items.some((item) => item.productId === product.id),
    );
    if (usedInSales) {
      setError(
        "Barang sudah memiliki riwayat transaksi dan tidak dapat dihapus.",
      );
      return;
    }

    setStore((previous) => ({
      ...previous,
      products: previous.products.filter((item) => item.id !== product.id),
      stocks: previous.stocks.filter((item) => item.productId !== product.id),
    }));
    setCart((previous) => previous.filter((item) => item.id !== product.id));
    setNotice("Barang berhasil dihapus.");
  };

  const handleSaveStock = (payload: StockFormPayload): boolean => {
    setError("");
    setNotice("");
    setInfoNotice("");

    const quantity = Math.floor(Number(payload.quantity));
    const minimum = Math.floor(Number(payload.minimum));

    if (
      Number.isNaN(quantity) ||
      Number.isNaN(minimum) ||
      quantity < 0 ||
      minimum < 0
    ) {
      setError("Stok dan batas minimum tidak boleh negatif.");
      return false;
    }

    const targetStock = store.stocks.find((item) => item.id === payload.id);
    if (!targetStock) {
      setError("Data stok tidak ditemukan.");
      return false;
    }

    setStore((previous) => ({
      ...previous,
      stocks: previous.stocks.map((item) =>
        item.id === payload.id ? { ...item, quantity, minimum } : item,
      ),
    }));

    setCart((previous) =>
      previous
        .map((item) =>
          item.id === targetStock.productId
            ? {
                ...item,
                stock: quantity,
                quantity: Math.min(item.quantity, quantity),
              }
            : item,
        )
        .filter((item) => item.quantity > 0 && item.stock > 0),
    );

    setNotice("Stok berhasil diperbarui.");
    return true;
  };

  const handleSaveCustomer = (payload: CustomerFormPayload): boolean => {
    setError("");
    setNotice("");
    setInfoNotice("");

    const code = payload.code.trim();
    const name = payload.name.trim();
    const phone = payload.phone.trim();
    const address = payload.address.trim();

    if (!code || !name) {
      setError("ID dan nama pelanggan wajib diisi.");
      return false;
    }

    const duplicate = store.customers.some(
      (item) =>
        item.code.toLowerCase() === code.toLowerCase() &&
        item.id !== payload.id,
    );
    if (duplicate) {
      setError("ID Pelanggan sudah digunakan.");
      return false;
    }

    if (payload.id) {
      setStore((previous) => ({
        ...previous,
        customers: previous.customers.map((item) =>
          item.id === payload.id
            ? { ...item, code, name, phone, address }
            : item,
        ),
        sales: previous.sales.map((sale) =>
          sale.customerId === payload.id
            ? { ...sale, customerName: name }
            : sale,
        ),
      }));
      setNotice("Pelanggan berhasil diperbarui.");
      return true;
    }

    const newCustomerId = `cst-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    setStore((previous) => ({
      ...previous,
      customers: [
        ...previous.customers,
        { id: newCustomerId, code, name, phone, address },
      ],
    }));
    setNotice("Pelanggan berhasil ditambahkan.");
    return true;
  };

  const handleDeleteCustomer = (customer: Customer) => {
    setError("");
    setNotice("");
    setInfoNotice("");

    setStore((previous) => ({
      ...previous,
      customers: previous.customers.filter((item) => item.id !== customer.id),
      sales: previous.sales.map((sale) =>
        sale.customerId === customer.id ? { ...sale, customerId: null } : sale,
      ),
    }));
    setNotice("Pelanggan berhasil dihapus.");
  };

  const handleCheckout = (payload: CheckoutPayload): ReceiptData | null => {
    setError("");
    setNotice("");
    setInfoNotice("");

    if (!payload.items.length) {
      setError("Keranjang masih kosong.");
      return null;
    }

    const loaded = payload.items.map((item) => {
      const product = store.products.find((p) => p.id === item.productId);
      const stock = store.stocks.find((s) => s.productId === item.productId);
      return {
        product,
        stock,
        quantity: Math.floor(Number(item.quantity)),
      };
    });

    if (
      loaded.some(
        (entry) =>
          !entry.product ||
          !entry.stock ||
          entry.quantity < 1 ||
          entry.quantity > entry.stock.quantity,
      )
    ) {
      setError("Jumlah pembelian tidak valid atau melebihi stok.");
      return null;
    }

    const saleItems: SaleItem[] = loaded.map((entry) => ({
      productId: entry.product!.id,
      name: entry.product!.name,
      quantity: entry.quantity,
      price: entry.product!.price,
      subtotal: entry.product!.price * entry.quantity,
    }));

    const total = saleItems.reduce((sum, item) => sum + item.subtotal, 0);
    const paid = Number(payload.paid);
    if (Number.isNaN(paid) || paid < total) {
      setError("Jumlah pembayaran masih kurang.");
      return null;
    }

    const change = paid - total;
    const nowIso = new Date().toISOString();
    const invoice = `TRX-${Date.now()}`;
    const customer = store.customers.find((c) => c.id === payload.customerId);

    const newSale: Sale = {
      id: `sale-${Date.now()}`,
      invoice,
      soldAt: nowIso,
      customerId: customer?.id ?? null,
      customerName: customer?.name ?? "Pelanggan umum",
      total,
      paid,
      change,
      items: saleItems,
    };

    const deductedMap = new Map<string, number>();
    for (const item of saleItems) {
      deductedMap.set(
        item.productId,
        (deductedMap.get(item.productId) ?? 0) + item.quantity,
      );
    }

    setStore((previous) => ({
      ...previous,
      stocks: previous.stocks.map((stock) => {
        const deducted = deductedMap.get(stock.productId);
        if (!deducted) return stock;
        return {
          ...stock,
          quantity: Math.max(0, stock.quantity - deducted),
        };
      }),
      sales: [newSale, ...previous.sales],
    }));

    setNotice("Transaksi berhasil disimpan.");

    return {
      invoice,
      date: nowIso,
      total,
      paid,
      change,
      items: saleItems.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        subtotal: item.subtotal,
      })),
    };
  };

  const totalStockUnits = useMemo(
    () => store.stocks.reduce((sum, item) => sum + item.quantity, 0),
    [store.stocks],
  );

  const totalSalesAmount = useMemo(
    () => store.sales.reduce((sum, item) => sum + item.total, 0),
    [store.sales],
  );

  const lowStocks = useMemo(
    () =>
      store.stocks
        .filter((stock) => stock.quantity <= stock.minimum)
        .map((stock) => {
          const product = store.products.find((p) => p.id === stock.productId);
          return {
            id: stock.id,
            name: product?.name || "-",
            unit: product?.unit || "",
            quantity: stock.quantity,
            minimum: stock.minimum,
          };
        }),
    [store.products, store.stocks],
  );

  const recentSales = useMemo(() => store.sales.slice(0, 6), [store.sales]);

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <b>SW</b>
          <span>
            SIPWK
            <small>Warung Kelontong</small>
          </span>
        </div>

        <nav aria-label="Navigasi utama">
          {SIDEBAR_TABS.map((item) => (
            <button
              key={item}
              type="button"
              className={item === activeTab ? "active" : ""}
              onClick={() => handleNavClick(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="user">
          <div>
            <b>{session.name}</b>
            <small>{session.role}</small>
          </div>
          <button type="button" onClick={onLogout}>
            Keluar
          </button>
        </div>
      </aside>

      <main className="content">
        <header>
          <div>
            <p className="eyebrow">SIPWK / {activeTab.toUpperCase()}</p>
            <h1>{activeTab}</h1>
          </div>
          {todayLabel && <div className="date">{todayLabel}</div>}
        </header>

        {error && (
          <div className="alert error" role="alert">
            <span>{error}</span>
            <button
              type="button"
              aria-label="Tutup pesan kesalahan"
              onClick={() => setError("")}
            >
              ×
            </button>
          </div>
        )}

        {notice && (
          <div className="alert success" role="status">
            <span>{notice}</span>
            <button
              type="button"
              aria-label="Tutup pemberitahuan"
              onClick={() => setNotice("")}
            >
              ×
            </button>
          </div>
        )}

        {infoNotice && (
          <div className="alert info" role="status">
            <span>{infoNotice}</span>
            <button
              type="button"
              aria-label="Tutup informasi"
              onClick={() => setInfoNotice("")}
            >
              ×
            </button>
          </div>
        )}

        {activeTab === "Dashboard" && (
          <>
            <section className="metrics" aria-label="Ringkasan metrik warung">
              <article>
                <span>Jumlah Barang</span>
                <strong>{store.products.length}</strong>
                <small>Jenis produk aktif</small>
              </article>
              <article>
                <span>Total Stok</span>
                <strong>{totalStockUnits}</strong>
                <small>Unit tersedia</small>
              </article>
              <article>
                <span>Transaksi</span>
                <strong>{store.sales.length}</strong>
                <small>Seluruh penjualan</small>
              </article>
              <article className="accent">
                <span>Total Penjualan</span>
                <strong>{formatRupiah(totalSalesAmount)}</strong>
                <small>Omzet tercatat</small>
              </article>
            </section>

            <div className="grid-two">
              <section className="panel">
                <div className="panel-title">
                  <h2>Transaksi terbaru</h2>
                  <button
                    type="button"
                    onClick={() => handleNavClick("Laporan")}
                  >
                    Lihat laporan
                  </button>
                </div>

                <div className="table-wrap">
                  <table className="sipwk-table">
                    <thead>
                      <tr>
                        <th>ID Transaksi</th>
                        <th>Tanggal</th>
                        <th>Pelanggan</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentSales.length > 0 ? (
                        recentSales.map((sale) => (
                          <tr key={sale.id}>
                            <td>{sale.invoice}</td>
                            <td>
                              {new Date(sale.soldAt).toLocaleDateString(
                                "id-ID",
                              )}
                            </td>
                            <td>{sale.customerName}</td>
                            <td>{formatRupiah(sale.total)}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4}>
                            <div className="empty">Belum ada transaksi.</div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="panel">
                <div className="panel-title">
                  <h2>Stok menipis</h2>
                  <span className="pill warn">{lowStocks.length} barang</span>
                </div>

                {lowStocks.length > 0 ? (
                  lowStocks.map((item) => (
                    <div className="stock-alert" key={item.id}>
                      <div>
                        <b>{item.name}</b>
                        <small>
                          Minimum {item.minimum} {item.unit}
                        </small>
                      </div>
                      <strong>{item.quantity}</strong>
                    </div>
                  ))
                ) : (
                  <div className="empty">Semua stok dalam kondisi aman.</div>
                )}
              </section>
            </div>
          </>
        )}

        {activeTab === "Barang" && (
          <BarangView
            products={store.products}
            stocks={store.stocks}
            onSaveProduct={handleSaveProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        )}

        {activeTab === "Stok" && (
          <StokView
            products={store.products}
            stocks={store.stocks}
            onSaveStock={handleSaveStock}
          />
        )}

        {activeTab === "Transaksi" && (
          <TransaksiView
            products={store.products}
            stocks={store.stocks}
            customers={store.customers}
            cart={cart}
            setCart={setCart}
            onCheckout={handleCheckout}
          />
        )}

        {activeTab === "Pelanggan" && (
          <PelangganView
            customers={store.customers}
            onSaveCustomer={handleSaveCustomer}
            onDeleteCustomer={handleDeleteCustomer}
          />
        )}

        {activeTab === "Laporan" && <LaporanView sales={store.sales} />}
      </main>
    </div>
  );
}
