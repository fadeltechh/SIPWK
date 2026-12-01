"use client";

import { FormEvent, useMemo, useState } from "react";
import { Modal } from "@/components/sipwk/Modal";
import type { Product, Stock } from "@/types";

export interface StockFormPayload {
  id: string;
  quantity: number;
  minimum: number;
}

interface EditingStockState {
  stock: Stock;
  productName: string;
}

interface StokViewProps {
  products: Product[];
  stocks: Stock[];
  onSaveStock: (payload: StockFormPayload) => boolean;
}

export function StokView({ products, stocks, onSaveStock }: StokViewProps) {
  const [editing, setEditing] = useState<EditingStockState | null>(null);

  const productMap = useMemo(() => {
    const map = new Map<string, Product>();
    for (const product of products) {
      map.set(product.id, product);
    }
    return map;
  }, [products]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editing) return;
    const fd = new FormData(event.currentTarget);
    const saved = onSaveStock({
      id: editing.stock.id,
      quantity: Number(fd.get("quantity")),
      minimum: Number(fd.get("minimum")),
    });
    if (saved) {
      setEditing(null);
    }
  };

  return (
    <section className="panel">
      <div className="panel-title">
        <div>
          <h2>Stok Barang</h2>
          <p className="muted">Sesuaikan stok fisik dan batas minimum.</p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="sipwk-table">
          <thead>
            <tr>
              <th>Barang</th>
              <th>Stok Saat Ini</th>
              <th>Batas Minimum</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {stocks.length > 0 ? (
              stocks.map((stock) => {
                const product = productMap.get(stock.productId);
                const isLow = stock.quantity <= stock.minimum;
                return (
                  <tr key={stock.id}>
                    <td>{product?.name || "-"}</td>
                    <td>
                      {stock.quantity} {product?.unit || ""}
                    </td>
                    <td>{stock.minimum}</td>
                    <td>
                      <span className={`pill ${isLow ? "warn" : "safe"}`}>
                        {isLow ? "Menipis" : "Aman"}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="sipwk-btn"
                        onClick={() =>
                          setEditing({
                            stock,
                            productName: product?.name || "-",
                          })
                        }
                      >
                        Sesuaikan
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5}>
                  <div className="empty">Belum ada data stok.</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <Modal
          title={`Sesuaikan Stok — ${editing.productName}`}
          onClose={() => setEditing(null)}
        >
          <form
            key={editing.stock.id}
            onSubmit={handleSubmit}
            className="form-stack"
          >
            <label className="sipwk-field">
              Jumlah stok
              <input
                className="sipwk-input"
                name="quantity"
                type="number"
                min="0"
                defaultValue={editing.stock.quantity}
                required
              />
            </label>
            <label className="sipwk-field">
              Batas minimum
              <input
                className="sipwk-input"
                name="minimum"
                type="number"
                min="0"
                defaultValue={editing.stock.minimum}
                required
              />
            </label>

            <div className="modal-actions">
              <button
                type="button"
                className="sipwk-btn"
                onClick={() => setEditing(null)}
              >
                Batal
              </button>
              <button type="submit" className="sipwk-btn primary">
                Simpan Stok
              </button>
            </div>
          </form>
        </Modal>
      )}
    </section>
  );
}
