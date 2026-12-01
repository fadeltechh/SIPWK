"use client";

import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { Modal } from "@/components/sipwk/Modal";
import { formatRupiah } from "@/lib/sipwk-mock";
import type {
  CartItem,
  Customer,
  Product,
  ReceiptData,
  Stock,
} from "@/types";

export interface CheckoutPayload {
  customerId: string;
  paid: number;
  items: Array<{ productId: string; quantity: number }>;
}

interface TransaksiViewProps {
  products: Product[];
  stocks: Stock[];
  customers: Customer[];
  cart: CartItem[];
  setCart: Dispatch<SetStateAction<CartItem[]>>;
  onCheckout: (payload: CheckoutPayload) => ReceiptData | null;
}

export function TransaksiView({
  products,
  stocks,
  customers,
  cart,
  setCart,
  onCheckout,
}: TransaksiViewProps) {
  const [search, setSearch] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [paid, setPaid] = useState("");
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);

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

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );

  const addToCart = (product: Product, availableStock: number) => {
    if (availableStock <= 0) return;
    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);
      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? {
                ...item,
                name: product.name,
                price: product.price,
                unit: product.unit,
                stock: availableStock,
                quantity: Math.min(item.quantity + 1, availableStock),
              }
            : item,
        );
      }
      return [
        ...previous,
        {
          id: product.id,
          code: product.code,
          name: product.name,
          price: product.price,
          unit: product.unit,
          quantity: 1,
          stock: availableStock,
        },
      ];
    });
  };

  const updateCartQuantity = (productId: string, rawValue: string) => {
    const maxStock = stockMap.get(productId)?.quantity ?? 1;
    const numericValue = Number(rawValue);
    const clamped = Math.max(
      1,
      Math.min(maxStock, Number.isNaN(numericValue) ? 1 : Math.floor(numericValue)),
    );
    setCart((previous) =>
      previous.map((item) =>
        item.id === productId
          ? { ...item, quantity: clamped, stock: maxStock }
          : item,
      ),
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((previous) => previous.filter((item) => item.id !== productId));
  };

  const handleCheckout = () => {
    const nextReceipt = onCheckout({
      customerId,
      paid: Number(paid),
      items: cart.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    });

    if (nextReceipt) {
      setReceipt(nextReceipt);
      setCart([]);
      setPaid("");
      setCustomerId("");
    }
  };

  const paidAmount = Number(paid) || 0;
  const changeAmount = Math.max(0, paidAmount - cartTotal);

  return (
    <>
      <div className="pos-grid">
        <section className="panel">
          <div className="panel-title">
            <div>
              <h2>Pilih Barang</h2>
              <p className="muted">Klik barang untuk menambah ke keranjang.</p>
            </div>
          </div>

          <input
            className="sipwk-input wide-search"
            placeholder="Cari nama barang..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Cari nama barang"
          />

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => {
                const availableStock = stockMap.get(product.id)?.quantity ?? 0;
                return (
                  <button
                    type="button"
                    className="product-card"
                    key={product.id}
                    disabled={availableStock <= 0}
                    onClick={() => addToCart(product, availableStock)}
                  >
                    <b>{product.name}</b>
                    <span>
                      {formatRupiah(product.price)} / {product.unit}
                    </span>
                    <small>Stok: {availableStock}</small>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="empty">Barang tidak ditemukan.</div>
          )}
        </section>

        <section className="panel cart">
          <div className="panel-title">
            <h2>Keranjang</h2>
            <span className="pill">{cart.length} item</span>
          </div>

          {cart.length > 0 ? (
            cart.map((item) => {
              const liveStock = stockMap.get(item.id)?.quantity ?? item.stock;
              return (
                <div className="cart-row" key={item.id}>
                  <div>
                    <b>{item.name}</b>
                    <small>{formatRupiah(item.price)}</small>
                  </div>
                  <input
                    className="sipwk-input"
                    type="number"
                    min={1}
                    max={liveStock}
                    value={item.quantity}
                    aria-label={`Jumlah ${item.name}`}
                    onChange={(e) =>
                      updateCartQuantity(item.id, e.target.value)
                    }
                  />
                  <strong>{formatRupiah(item.price * item.quantity)}</strong>
                  <button
                    type="button"
                    aria-label={`Hapus ${item.name} dari keranjang`}
                    onClick={() => removeFromCart(item.id)}
                  >
                    ×
                  </button>
                </div>
              );
            })
          ) : (
            <div className="empty">Belum ada barang di keranjang.</div>
          )}

          <div className="checkout">
            <label className="sipwk-field">
              Pelanggan
              <select
                className="sipwk-input"
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
              >
                <option value="">Pelanggan umum</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="total">
              <span>Total Pembayaran</span>
              <strong>{formatRupiah(cartTotal)}</strong>
            </div>

            <label className="sipwk-field">
              Uang Dibayar
              <input
                className="sipwk-input"
                type="number"
                min="0"
                value={paid}
                onChange={(e) => setPaid(e.target.value)}
                placeholder="0"
              />
            </label>

            <div className="change">
              <span>Kembalian</span>
              <b>{formatRupiah(changeAmount)}</b>
            </div>

            <button
              type="button"
              className="sipwk-btn primary"
              disabled={!cart.length}
              onClick={handleCheckout}
            >
              Proses Pembayaran
            </button>
          </div>
        </section>
      </div>

      {receipt && (
        <Modal
          title="Pembayaran Berhasil"
          onClose={() => setReceipt(null)}
        >
          <div className="receipt">
            <div className="receipt-head">
              <b>SIPWK — WARUNG KELONTONG</b>
              <span>{receipt.invoice}</span>
              <small>{new Date(receipt.date).toLocaleString("id-ID")}</small>
            </div>

            {receipt.items.map((item, index) => (
              <div className="receipt-line" key={`${item.name}-${index}`}>
                <span>
                  {item.name} × {item.quantity}
                </span>
                <b>{formatRupiah(item.subtotal)}</b>
              </div>
            ))}

            <div className="receipt-total">
              <span>Total</span>
              <b>{formatRupiah(receipt.total)}</b>
              <span>Bayar</span>
              <b>{formatRupiah(receipt.paid)}</b>
              <span>Kembali</span>
              <b>{formatRupiah(receipt.change)}</b>
            </div>

            <button
              type="button"
              className="sipwk-btn primary print-hide"
              onClick={() => window.print()}
            >
              Cetak Struk
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
