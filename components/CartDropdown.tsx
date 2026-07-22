"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatRupiah } from "@/lib/types";

export default function CartDropdown({ onClose }: { onClose: () => void }) {
  const { items, removeItem, totalHarga } = useCart();

  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-100 z-50">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-[#0f172a]">Keranjang Belanja</h3>
      </div>

      {items.length === 0 ? (
        <div className="p-6 text-center text-sm text-slate-500">
          Keranjang kamu masih kosong.
        </div>
      ) : (
        <>
          <div className="max-h-72 overflow-y-auto divide-y">
            {items.map((item) => (
              <div key={item.produk.id} className="flex items-center gap-3 p-3">
                <Image
                  src={item.produk.gambar}
                  alt={item.produk.nama}
                  width={44}
                  height={44}
                  className="rounded-md object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#0f172a] truncate">
                    {item.produk.nama}
                  </div>
                  <div className="text-xs text-slate-500">
                    x{item.qty} · {formatRupiah(item.produk.harga * item.qty)}
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.produk.id)}
                  className="text-red-500 text-lg px-1"
                  title="Hapus"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>

          <div className="p-4 border-t">
            <div className="flex justify-between text-sm font-semibold mb-3">
              <span>Total</span>
              <span>{formatRupiah(totalHarga)}</span>
            </div>
            <Link
              href="/keranjang"
              onClick={onClose}
              className="block w-full text-center py-2 rounded-md bg-[#005f73] text-white text-sm font-semibold"
            >
              Lihat Keranjang & Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}