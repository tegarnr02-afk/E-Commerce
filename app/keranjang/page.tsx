"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { formatRupiah } from "@/lib/types";

export default function KeranjangPage() {
  const { items, removeItem, totalHarga, clearCart } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({ nama: "", alamat: "", metode: "Transfer Bank" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        items: items.map((i) => ({ id: i.produk.id, qty: i.qty })),
      }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error);
      return;
    }

    clearCart();
    alert("Pembayaran berhasil! Terima kasih sudah berbelanja di Ibu Laut.");
    router.push("/produk");
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <p className="text-4xl mb-4">🛒</p>
        <h1 className="text-xl font-semibold mb-2">Keranjang kamu kosong</h1>
        <p className="text-slate-500 mb-6">Yuk mulai belanja produk laut Madura terbaik.</p>
        <button
          onClick={() => router.push("/produk")}
          className="px-6 py-2 rounded-md bg-[#005f73] text-white font-semibold"
        >
          Lihat Produk
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8">
      <div>
        <h1 className="text-xl font-bold mb-4">🛒 Keranjang Belanja</h1>
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.produk.id}
              className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm"
            >
              <Image
                src={item.produk.gambar}
                alt={item.produk.nama}
                width={50}
                height={50}
                className="rounded-md object-cover"
              />
              <div className="flex-1">
                <div className="text-sm font-semibold">{item.produk.nama}</div>
                <div className="text-xs text-slate-500">
                  x{item.qty} • {formatRupiah(item.produk.harga * item.qty)}
                </div>
              </div>
              <button
                onClick={() => removeItem(item.produk.id)}
                className="text-red-500 text-lg px-2"
                title="Hapus"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between font-semibold text-lg border-t pt-4">
          <span>Total</span>
          <span>{formatRupiah(totalHarga)}</span>
        </div>
        {!showCheckout && (
          <button
            onClick={() => setShowCheckout(true)}
            className="mt-4 w-full py-3 rounded-md bg-green-600 text-white font-semibold"
          >
            Lanjutkan ke Pembayaran
          </button>
        )}
      </div>

      {showCheckout && (
        <div>
          <h2 className="text-xl font-bold mb-4">Data Pengiriman</h2>
          <form onSubmit={handleCheckout} className="bg-white p-6 rounded-xl shadow-sm space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-md">
                {error}
              </div>
            )}
            <div>
              <label className="block text-sm font-medium mb-1">Nama Penerima</label>
              <input
                required
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Alamat Lengkap</label>
              <textarea
                required
                rows={3}
                value={form.alamat}
                onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Metode Pembayaran</label>
              <select
                value={form.metode}
                onChange={(e) => setForm({ ...form, metode: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white"
              >
                <option>Transfer Bank</option>
                <option>COD (Bayar di Tempat)</option>
                <option>E-Wallet</option>
              </select>
            </div>
            <button
              disabled={loading}
              className="w-full py-3 rounded-md bg-[#005f73] text-white font-semibold disabled:opacity-50"
            >
              {loading ? "Memproses..." : "Bayar Sekarang"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
