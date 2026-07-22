"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const res = await fetch("/api/langganan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    setStatus(res.ok ? data.message : data.error);
    if (res.ok) setEmail("");
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
      <input
        type="email"
        required
        placeholder="Masukkan email kamu"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 px-4 py-2 rounded-md text-slate-900"
      />
      <button
        disabled={loading}
        className="px-5 py-2 rounded-md bg-[#f1670b] text-white font-semibold disabled:opacity-50"
      >
        {loading ? "..." : "Berlangganan"}
      </button>
      {status && <p className="text-sm text-white/90 sm:hidden">{status}</p>}
      {status && <p className="hidden sm:block basis-full text-sm text-white/90">{status}</p>}
    </form>
  );
}
