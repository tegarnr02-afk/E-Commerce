"use client";

import { useEffect, useState, useCallback } from "react";
import ProdukCard from "@/components/ProdukCard";
import type { Produk } from "@/lib/types";

export default function ProdukPage() {
  const [produk, setProduk] = useState<Produk[]>([]);
  const [cari, setCari] = useState("");
  const [sort, setSort] = useState("unggulan");
  const [loading, setLoading] = useState(true);

  const fetchProduk = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ cari, sort });
    const res = await fetch(`/api/produk?${params}`);
    const data = await res.json();
    setProduk(data.produk);
    setLoading(false);
  }, [cari, sort]);

  useEffect(() => {
    fetchProduk();
  }, [fetchProduk]);

  return (
    <div>
      <section className="text-center pt-10 pb-6 px-4">
        <h2 className="text-3xl font-bold text-[#075985] mb-2">
          Produk Laut Berkualitas
        </h2>
        <p className="text-slate-500 mb-8">
          Temukan berbagai produk olahan laut berkelanjutan dari Madura
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchProduk();
          }}
          className="flex flex-wrap justify-center items-center gap-3 mb-8"
        >
          <input
            type="text"
            placeholder="Cari produk..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="w-56 px-3 py-2 border border-slate-300 rounded-md"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-md bg-white"
          >
            <option value="unggulan">Produk Unggulan</option>
            <option value="terendah">Harga Terendah</option>
            <option value="tertinggi">Harga Tertinggi</option>
            <option value="terbaru">Terbaru</option>
          </select>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md"
          >
            Cari
          </button>
          <button
            type="button"
            onClick={() => {
              setCari("");
              setSort("unggulan");
            }}
            className="px-4 py-2 bg-red-500 text-white rounded-md"
          >
            Reset
          </button>
        </form>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16">
        {loading ? (
          <p className="text-center text-slate-500">Memuat produk...</p>
        ) : produk.length === 0 ? (
          <p className="text-center text-slate-500">Produk tidak ditemukan.</p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {produk.map((p) => (
              <ProdukCard key={p.id} produk={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
