"use client";

import { FormEvent, useMemo, useState } from "react";
import { Modal } from "@/components/sipwk/Modal";
import type { Customer } from "@/types";

export interface CustomerFormPayload {
  id?: string;
  code: string;
  name: string;
  phone: string;
  address: string;
}

interface PelangganViewProps {
  customers: Customer[];
  onSaveCustomer: (payload: CustomerFormPayload) => boolean;
  onDeleteCustomer: (customer: Customer) => void;
}

export function PelangganView({
  customers,
  onSaveCustomer,
  onDeleteCustomer,
}: PelangganViewProps) {
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Partial<Customer> | null>(null);

  const filteredCustomers = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    const list = keyword
      ? customers.filter(
          (item) =>
            item.name.toLowerCase().includes(keyword) ||
            item.code.toLowerCase().includes(keyword),
        )
      : customers;
    return [...list].sort((a, b) => a.name.localeCompare(b.name, "id-ID"));
  }, [customers, search]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const saved = onSaveCustomer({
      id: editing?.id,
      code: String(fd.get("code") ?? "").trim(),
      name: String(fd.get("name") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      address: String(fd.get("address") ?? "").trim(),
    });
    if (saved) {
      setEditing(null);
    }
  };

  return (
    <section className="panel">
      <div className="toolbar">
        <h2>Data Pelanggan</h2>
        <div>
          <input
            className="sipwk-input"
            placeholder="Cari data..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Cari pelanggan"
          />
          <button
            type="button"
            className="sipwk-btn primary"
            onClick={() => setEditing({})}
          >
            + Tambah pelanggan
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table className="sipwk-table">
          <thead>
            <tr>
              <th>ID Pelanggan</th>
              <th>Nama</th>
              <th>No. HP</th>
              <th>Alamat</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.code}</td>
                  <td>{customer.name}</td>
                  <td>{customer.phone || "-"}</td>
                  <td>{customer.address || "-"}</td>
                  <td>
                    <div className="actions">
                      <button
                        type="button"
                        className="sipwk-btn"
                        onClick={() => setEditing(customer)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="sipwk-btn danger"
                        onClick={() => {
                          if (window.confirm(`Hapus ${customer.name}?`)) {
                            onDeleteCustomer(customer);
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
                <td colSpan={5}>
                  <div className="empty">Pelanggan tidak ditemukan.</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <Modal
          title={editing.id ? "Edit Pelanggan" : "Tambah Pelanggan"}
          onClose={() => setEditing(null)}
        >
          <form
            key={editing.id ?? "new-customer"}
            onSubmit={handleSubmit}
            className="form-grid"
          >
            <label className="sipwk-field">
              ID Pelanggan
              <input
                className="sipwk-input"
                name="code"
                defaultValue={editing.code ?? ""}
                placeholder="PLG-005"
                required
              />
            </label>
            <label className="sipwk-field">
              Nama
              <input
                className="sipwk-input"
                name="name"
                defaultValue={editing.name ?? ""}
                placeholder="Nama pelanggan"
                required
              />
            </label>
            <label className="sipwk-field">
              No. HP
              <input
                className="sipwk-input"
                name="phone"
                inputMode="tel"
                defaultValue={editing.phone ?? ""}
                placeholder="0812-3456-7890"
              />
            </label>
            <label className="sipwk-field">
              Alamat
              <input
                className="sipwk-input"
                name="address"
                defaultValue={editing.address ?? ""}
                placeholder="Alamat pelanggan"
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
                Simpan Pelanggan
              </button>
            </div>
          </form>
        </Modal>
      )}
    </section>
  );
}
