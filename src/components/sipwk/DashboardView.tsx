"use client";

import { useEffect, useState } from "react";
import {
  MOCK_DASHBOARD_DATA,
  SIDEBAR_TABS,
  formatRupiah,
} from "@/lib/sipwk-mock";
import type { OperatorSession, SidebarTab } from "@/types";

interface DashboardViewProps {
  session: OperatorSession;
  onLogout: () => void;
}

export function DashboardView({ session, onLogout }: DashboardViewProps) {
  const [notice, setNotice] = useState("");
  const [todayLabel, setTodayLabel] = useState("");

  useEffect(() => {
    setTodayLabel(
      new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    );
  }, []);

  const handleNavClick = (item: SidebarTab) => {
    if (item === "Dashboard") {
      setNotice("");
      return;
    }
    setNotice(
      `Menu "${item}" belum tersedia pada tahap ini. Saat ini tampilan difokuskan pada Login dan Dashboard.`,
    );
  };

  const {
    totalProducts,
    totalStockUnits,
    totalTransactions,
    totalSalesAmount,
    recentSales,
    lowStocks,
  } = MOCK_DASHBOARD_DATA;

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
              className={item === "Dashboard" ? "active" : ""}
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
            <p className="eyebrow">SIPWK / DASHBOARD</p>
            <h1>Dashboard</h1>
          </div>
          {todayLabel && <div className="date">{todayLabel}</div>}
        </header>

        {notice && (
          <div className="alert info" role="status">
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

        <section className="metrics" aria-label="Ringkasan metrik warung">
          <article>
            <span>Jumlah Barang</span>
            <strong>{totalProducts}</strong>
            <small>Jenis produk aktif</small>
          </article>
          <article>
            <span>Total Stok</span>
            <strong>{totalStockUnits}</strong>
            <small>Unit tersedia</small>
          </article>
          <article>
            <span>Transaksi</span>
            <strong>{totalTransactions}</strong>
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
                          {new Date(sale.soldAt).toLocaleDateString("id-ID")}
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
      </main>
    </div>
  );
}
