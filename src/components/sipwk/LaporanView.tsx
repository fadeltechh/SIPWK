"use client";

import { useEffect, useMemo, useState } from "react";
import { formatRupiah } from "@/lib/sipwk-mock";
import type { Sale } from "@/types";

interface LaporanViewProps {
  sales: Sale[];
}

function toLocalDateKey(value: Date | string): string {
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function LaporanView({ sales }: LaporanViewProps) {
  const [period, setPeriod] = useState({ start: "", end: "" });

  useEffect(() => {
    const todayKey = toLocalDateKey(new Date());
    setPeriod({
      start: `${todayKey.slice(0, 8)}01`,
      end: todayKey,
    });
  }, []);

  const filteredSales = useMemo(() => {
    return sales.filter((sale) => {
      const dateKey = toLocalDateKey(sale.soldAt);
      if (!dateKey) return false;
      if (period.start && dateKey < period.start) return false;
      if (period.end && dateKey > period.end) return false;
      return true;
    });
  }, [sales, period]);

  const totalSalesAmount = useMemo(
    () => filteredSales.reduce((sum, sale) => sum + sale.total, 0),
    [filteredSales],
  );

  return (
    <section className="panel report">
      <div className="panel-title">
        <div>
          <h2>Laporan Penjualan</h2>
          <p className="muted">
            Data dihitung langsung dari transaksi tersimpan.
          </p>
        </div>
        <button
          type="button"
          className="sipwk-btn primary print-hide"
          onClick={() => window.print()}
        >
          Cetak laporan
        </button>
      </div>

      <div className="filters">
        <label className="sipwk-field">
          Tanggal awal
          <input
            className="sipwk-input"
            type="date"
            value={period.start}
            onChange={(e) =>
              setPeriod((previous) => ({ ...previous, start: e.target.value }))
            }
          />
        </label>
        <label className="sipwk-field">
          Tanggal akhir
          <input
            className="sipwk-input"
            type="date"
            value={period.end}
            onChange={(e) =>
              setPeriod((previous) => ({ ...previous, end: e.target.value }))
            }
          />
        </label>
        <div>
          <span>Total Penjualan</span>
          <b>{formatRupiah(totalSalesAmount)}</b>
        </div>
        <div>
          <span>Jumlah Transaksi</span>
          <b>{filteredSales.length}</b>
        </div>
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
            {filteredSales.length > 0 ? (
              filteredSales.map((sale) => (
                <tr key={sale.id}>
                  <td>{sale.invoice}</td>
                  <td>{new Date(sale.soldAt).toLocaleString("id-ID")}</td>
                  <td>{sale.customerName || "Pelanggan umum"}</td>
                  <td>{formatRupiah(sale.total)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4}>
                  <div className="empty">
                    Tidak ada transaksi pada periode ini.
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
