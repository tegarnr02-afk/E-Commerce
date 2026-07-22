"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Mail,
  MessageSquare,
  Package,
  Newspaper,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const ADMIN_LINKS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/pesanan", label: "Pesanan", icon: ShoppingBag },
  { href: "/admin/pengguna", label: "Pengguna", icon: Users },
  { href: "/admin/newsletter", label: "Newsletter", icon: Mail },
  { href: "/admin/pesan", label: "Pesan Masuk", icon: MessageSquare },
  { href: "/admin/produk", label: "Produk", icon: Package },
  { href: "/admin/blog", label: "Blog", icon: Newspaper },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: Settings },
];

async function handleLogout() {
  await fetch("/api/auth/logout", { method: "POST" });
  window.location.href = "/";
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full">
      <Link href="/" className="flex items-center gap-2 px-5 h-16 shrink-0 border-b border-white/10">
        <Image src="/img/logo.png" alt="Ibu Laut" width={32} height={32} className="rounded" />
        <span className="text-white font-semibold text-base">Ibu Laut Admin</span>
      </Link>

      <nav className="flex-1 overflow-y-auto py-3 px-3 flex flex-col gap-1">
        {ADMIN_LINKS.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? "bg-[#f1670b] text-white"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white"
        >
          <LogOut size={18} />
          Keluar
        </button>
      </div>
    </div>
  );
}

export default function AdminSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Topbar mobile, cuma tampil di bawah md */}
      <header className="md:hidden sticky top-0 z-40 flex items-center justify-between h-14 px-4 bg-[#0f3557] text-white">
        <div className="flex items-center gap-2">
          <Image src="/img/logo.png" alt="Ibu Laut" width={28} height={28} className="rounded" />
          <span className="font-semibold text-sm">Ibu Laut Admin</span>
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Buka menu admin"
          className="p-2 rounded-md hover:bg-white/10"
        >
          <Menu size={22} />
        </button>
      </header>

      {/* Sidebar desktop, fixed di kiri */}
      <aside className="hidden md:flex md:flex-col md:w-64 md:shrink-0 md:h-screen md:sticky md:top-0 bg-[#0f3557]">
        <SidebarContent />
      </aside>

      {/* Drawer mobile */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[80%] bg-[#0f3557] shadow-xl">
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Tutup menu"
              className="absolute top-4 right-4 text-white/80 hover:text-white"
            >
              <X size={22} />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}