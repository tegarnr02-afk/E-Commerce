"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Users,
  Mail,
  MessageSquare,
  Package,
  type LucideIcon,
} from "lucide-react";

type Stats = {
  totalPesanan: number;
  totalPengguna: number;
  pelangganNewsletter: number;
  pesanMasuk: number;
  totalProduk: number;
};

const CARD_CONFIG: {
  key: keyof Stats;
  label: string;
  href: string;
  icon: LucideIcon;
  color: string;
}[] = [
  { key: "totalPesanan", label: "Total Pesanan", href: "/admin/pesanan", icon: ShoppingBag, color: "#0f3557" },
  { key: "totalPengguna", label: "Total Pengguna", href: "/admin/pengguna", icon: Users, color: "#6d28d9" },
  { key: "pelangganNewsletter", label: "Pelanggan Newsletter", href: "/admin/newsletter", icon: Mail, color: "#005f73" },
  { key: "pesanMasuk", label: "Pesan Masuk", href: "/admin/pesan", icon: MessageSquare, color: "#7c8b9a" },
  { key: "totalProduk", label: "Total Produk", href: "/admin/produk", icon: Package, color: "#b45309" },
];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then((d) => setStats(d))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#0f3557] mb-6">Dashboard Admin</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {CARD_CONFIG.map((card) => {
          const Icon = card.icon;
          const value = stats ? stats[card.key] : null;
          return (
            <Link
              key={card.key}
              href={card.href}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col gap-3"
            >
              <Icon size={26} color={card.color} strokeWidth={1.75} />
              <div>
                <p className="text-2xl font-bold text-[#0f3557]">
                  {loading ? (
                    <span className="inline-block h-7 w-10 bg-gray-100 rounded animate-pulse" />
                  ) : (
                    value ?? "-"
                  )}
                </p>
                <p className="text-sm text-gray-500 mt-1">{card.label}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}