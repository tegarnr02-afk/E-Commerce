"use client";

import { useState } from "react";

export default function KontakPage() {
  const [form, setForm] = useState({
    namaDepan: "",
    namaBelakang: "",
    email: "",
    telepon: "",
    subjek: "",
    pesan: "",
  });
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const res = await fetch("/api/kontak", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    setStatus({ ok: res.ok, msg: res.ok ? data.message : data.error });
    if (res.ok) {
      setForm({
        namaDepan: "",
        namaBelakang: "",
        email: "",
        telepon: "",
        subjek: "",
        pesan: "",
      });
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-center text-[#0f172a] mb-2">
        Hubungi Kami
      </h1>
      <p className="text-center text-slate-500 mb-10">
        Ada pertanyaan atau masukan? Kirimkan pesan kamu ke tim Ibu Laut.
      </p>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm space-y-4">
        {status && (
          <div
            className={`text-sm px-3 py-2 rounded-md ${
              status.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
            }`}
          >
            {status.msg}
          </div>
        )}
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nama Depan</label>
            <input
              required
              value={form.namaDepan}
              onChange={(e) => setForm({ ...form, namaDepan: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Nama Belakang</label>
            <input
              value={form.namaBelakang}
              onChange={(e) => setForm({ ...form, namaBelakang: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Telepon</label>
            <input
              value={form.telepon}
              onChange={(e) => setForm({ ...form, telepon: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-md"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Subjek</label>
          <input
            required
            value={form.subjek}
            onChange={(e) => setForm({ ...form, subjek: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Pesan</label>
          <textarea
            required
            rows={5}
            value={form.pesan}
            onChange={(e) => setForm({ ...form, pesan: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 rounded-md"
          />
        </div>
        <button
          disabled={loading}
          className="w-full py-3 rounded-md bg-[#005f73] text-white font-semibold disabled:opacity-50"
        >
          {loading ? "Mengirim..." : "Kirim Pesan"}
        </button>
      </form>
    </div>
  );
}
