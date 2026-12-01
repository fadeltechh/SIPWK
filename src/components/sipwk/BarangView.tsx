"use client";

import { FormEvent, useMemo, useState } from "react";
import { Modal } from "@/components/sipwk/Modal";
import { formatRupiah } from "@/lib/sipwk-mock";
import type { Product, Stock } from "@/types";

export interface ProductFormPayload {
  id?: string;
  code: string;
  name: string;
  price: number;
  unit: string;
}

interface BarangViewProps {
  products: Product[];
  stocks: Stock[];
  onSaveProduct: (payload: ProductFormPayload) => boolean;
  onDeleteProduct: (product: Product) => void;
}

export function BarangView({
  products,
  stocks,
  onSaveProduct,
  onDeleteProduct,
}: BarangViewProps) {
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Partial<Product> | null>(null);

  const stockMap = useMemo(() => {
    const map = new Map<string, Stock>();
    for (const stock of stocks) {
      map.set(stock.productId, stock);
    }
    return map;
  }, [stocks]);

  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    const list = keyword
      ? products.filter(
          (item) =>
            item.name.toLowerCase().includes(keyword) ||
            item.code.toLowerCase().includes(keyword),
        )
      : products;
    return [...list].sort((a, b) => a.name.localeCompare(b.name, "id-ID"));
  }, [products, search]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const saved = onSaveProduct({
      id: editing?.id,
      code: String(fd.get("code") ?? "").trim(),
      name: String(fd.get("name") ?? "").trim(),
      price: Number(fd.get("price")),
      unit: String(fd.get("unit") ?? "").trim(),
    });
    if (saved) {
      setEditing(null);
    }
  };

  return (
    <section className="panel">
      <div className="toolbar">
        <h2>Daftar Barang</h2>
        <div>
          <input
            className="sipwk-input"
            placeholder="Cari data..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Cari barang"
          />
          <button
            type="button"
            className="sipwk-btn primary"
            onClick={() => setEditing({})}
          >
            + Tambah barang
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table className="sipwk-table">
          <thead>
            <tr>
              <th>ID Barang</th>
              <th>Nama Barang</th>
              <th>Harga</th>
              <th>Satuan</th>
              <th>Stok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.code}</td>
                  <td>{product.name}</td>
                  <td>{formatRupiah(product.price)}</td>
                  <td>{product.unit}</td>
                  <td>{stockMap.get(product.id)?.quantity ?? 0}</td>
                  <td>
                    <div className="actions">
                      <button
                        type="button"
                        className="sipwk-btn"
                        onClick={() => setEditing(product)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="sipwk-btn danger"
                        onClick={() => {
                          if (window.confirm(`Hapus ${product.name}?`)) {
                            onDeleteProduct(product);
                          }
                        }}
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6}>
                  <div className="empty">Barang tidak ditemukan.</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <Modal
          title={editing.id ? "Edit Barang" : "Tambah Barang"}
          onClose={() => setEditing(null)}
        >
          <form
            key={editing.id ?? "new-product"}
            onSubmit={handleSubmit}
            className="form-grid"
          >
            <label className="sipwk-field">
              ID Barang
              <input
                className="sipwk-input"
                name="code"
                defaultValue={editing.code ?? ""}
                placeholder="BRG-013"
                required
              />
            </label>
            <label className="sipwk-field">
              Nama Barang
              <input
                className="sipwk-input"
                name="name"
                defaultValue={editing.name ?? ""}
                placeholder="Nama produk"
                required
              />
            </label>
            <label className="sipwk-field">
              Harga
              <input
                className="sipwk-input"
                name="price"
                type="number"
                min="1"
                defaultValue={editing.price ?? ""}
                placeholder="10000"
                required
              />
            </label>
            <label className="sipwk-field">
              Satuan
              <input
                className="sipwk-input"
                name="unit"
                defaultValue={editing.unit ?? ""}
                placeholder="kg / pcs / liter"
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
                Simpan Barang
              </button>
            </div>
          </form>
        </Modal>
      )}
    </section>
  );
}
