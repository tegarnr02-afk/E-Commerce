"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { Produk } from "@/lib/types";
import { formatRupiah } from "@/lib/types";
import { useCart } from "./CartProvider";

export default function ProdukCard({ produk }: { produk: Produk }) {
  const { addItem } = useCart();
  const router = useRouter();

  const diskon =
    produk.hargaAsli && produk.hargaAsli > produk.harga
      ? Math.round((1 - produk.harga / produk.hargaAsli) * 100)
      : null;

  function handleBeliSekarang() {
    addItem(produk);
    router.push("/keranjang");
  }

  return (
    <div className="w-full max-w-[300px] mx-auto border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden relative">
      <div className="h-[220px] flex items-center justify-center border-b relative bg-white">
        <Image
          src={produk.gambar}
          alt={produk.nama}
          width={280}
          height={220}
          className="object-contain w-full h-full"
        />
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          <span className="text-[11px] px-2 py-0.5 rounded-full text-white bg-green-600 font-semibold">
            Halal
          </span>
          <span className="text-[11px] px-2 py-0.5 rounded-full text-white bg-teal-500 font-semibold">
            Organik
          </span>
          {diskon && (
            <span className="text-[11px] px-2 py-0.5 rounded-full text-white bg-red-500 font-semibold">
              HEMAT {diskon}%
            </span>
          )}
        </div>
      </div>
      <div className="p-3.5">
        <h3 className="text-sm font-semibold text-[#004d61] mb-1">{produk.nama}</h3>
        <p className="text-xs text-slate-600 mb-2 line-clamp-2">{produk.deskripsi}</p>
        <div className="text-xs text-amber-500 mb-1">
          ⭐ {produk.rating.toFixed(1)}{" "}
          <span className="text-slate-500">· {produk.terjual} terjual</span>
        </div>
        <div className="mb-2">
          <strong className="text-[17px]">{formatRupiah(produk.harga)}</strong>
          {produk.hargaAsli && (
            <span className="ml-2 text-xs text-slate-400 line-through">
              {formatRupiah(produk.hargaAsli)}
            </span>
          )}
        </div>
        <div className="text-xs text-slate-500 mb-2">Stok: {produk.stok}</div>

        <button
          onClick={() => addItem(produk)}
          disabled={produk.stok === 0}
          className="w-full py-2 rounded-lg text-sm font-bold bg-[#005c63] text-white disabled:opacity-40 mb-2"
        >
          🛒 Tambahkan Ke Keranjang
        </button>
        <button
          onClick={handleBeliSekarang}
          disabled={produk.stok === 0}
          className="w-full py-2 rounded-lg text-sm font-bold border-2 border-[#f4741f] text-[#f4741f] disabled:opacity-40"
        >
          Beli Sekarang
        </button>
      </div>
    </div>
  );
}
