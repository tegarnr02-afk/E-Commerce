"use client";

import { useEffect, useState, use as usePromise } from "react";
import Link from "next/link";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

const LABELS: Record<string, string> = {
  produk: "Produk",
  pengguna: "Pengguna",
  pesanan: "Pesanan",
  langganan: "Langganan Newsletter",
  feedback: "Pesan Masuk (Kontak)",
};

const EDITABLE_SKIP = new Set(["id", "createdAt", "password"]);

export default function AdminTablePage({
  params,
}: {
  params: Promise<{ table: string }>;
}) {
  const { table } = usePromise(params);
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Row | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch(`/api/admin/${table}`);
    if (res.ok) {
      const data = await res.json();
      setRows(data.data);
    } else {
      const data = await res.json();
      setError(data.error || "Gagal memuat data");
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table]);

  async function handleDelete(id: number) {
    if (!confirm("Yakin ingin menghapus data ini?")) return;
    const res = await fetch(`/api/admin/${table}?id=${id}`, { method: "DELETE" });
    if (res.ok) load();
    else alert("Gagal menghapus data");
  }

  async function handleSave() {
    if (!editing) return;
    const res = await fetch(`/api/admin/${table}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    if (res.ok) {
      setEditing(null);
      load();
    } else {
      const data = await res.json();
      alert(data.error || "Gagal menyimpan perubahan");
    }
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12 text-center text-red-600">
        {error}
      </div>
    );
  }

  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link href="/admin" className="text-sm text-[#005f73]">
            ← Kembali ke Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-[#0f172a] mt-1">
            {LABELS[table] || table}
          </h1>
        </div>
      </div>

      {loading ? (
        <p className="text-slate-500">Memuat data...</p>
      ) : rows.length === 0 ? (
        <p className="text-slate-500">Belum ada data.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left">
              <tr>
                {columns.map((c) => (
                  <th key={c} className="px-4 py-3 font-semibold text-slate-600 whitespace-nowrap">
                    {c}
                  </th>
                ))}
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t">
                  {columns.map((c) => (
                    <td key={c} className="px-4 py-3 max-w-[220px] truncate">
                      {String(row[c] ?? "")}
                    </td>
                  ))}
                  <td className="px-4 py-3 flex gap-2 whitespace-nowrap">
                    <button
                      onClick={() => setEditing(row)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(row.id)}
                      className="text-red-600 hover:underline"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <h2 className="text-lg font-bold mb-4">Edit Data #{editing.id}</h2>
            <div className="space-y-3">
              {Object.keys(editing)
                .filter((k) => !EDITABLE_SKIP.has(k))
                .map((k) => (
                  <div key={k}>
                    <label className="block text-xs font-medium text-slate-500 mb-1">
                      {k}
                    </label>
                    <input
                      value={editing[k] ?? ""}
                      onChange={(e) => {
                        const raw = e.target.value;
                        const isNumberField = typeof editing[k] === "number";
                        setEditing({
                          ...editing,
                          [k]: isNumberField && raw !== "" ? Number(raw) : raw,
                        });
                      }}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                    />
                  </div>
                ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSave}
                className="flex-1 py-2 rounded-md bg-[#005f73] text-white font-semibold"
              >
                Simpan
              </button>
              <button
                onClick={() => setEditing(null)}
                className="flex-1 py-2 rounded-md border border-slate-300"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
