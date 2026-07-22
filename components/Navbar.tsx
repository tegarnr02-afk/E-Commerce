"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import CartDropdown from "./CartDropdown";

type Session = { username: string; role: string } | null;

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/produk", label: "Marketplace" },
  { href: "/blog", label: "Blog" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const [session, setSession] = useState<Session>(null);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartRef = useRef<HTMLDivElement>(null);
  const { totalItems } = useCart();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setSession(d.user))
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (cartRef.current && !cartRef.current.contains(e.target as Node)) {
        setCartOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Tutup menu mobile otomatis kalau layar di-resize ke desktop
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) setMobileOpen(false);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image src="/img/logo.png" alt="Ibu Laut" width={40} height={40} className="w-9 h-9 sm:w-11 sm:h-11" />
          <span className="text-base sm:text-lg font-semibold text-[#005f73]">Ibu Laut</span>
        </Link>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#0f3557]">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-[#f1670b]">
              {link.label}
            </Link>
          ))}
          {session?.role === "admin" && (
            <Link href="/admin" className="hover:text-[#f1670b]">
              Admin
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative" ref={cartRef}>
            <button
              onClick={() => setCartOpen((v) => !v)}
              className="relative px-2.5 sm:px-3 py-2 rounded-md text-[#005f73] hover:bg-[#e0f4f3]"
              aria-label="Keranjang"
            >
              🛒
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full px-1.5">
                  {totalItems}
                </span>
              )}
            </button>
            {cartOpen && <CartDropdown onClose={() => setCartOpen(false)} />}
          </div>

          {/* Auth desktop */}
          <div className="hidden sm:flex items-center gap-3">
            {!ready ? null : session ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-md bg-[#005f73] text-white text-sm"
              >
                Logout
              </button>
            ) : (
              <>
                <Link href="/login" className="px-4 py-2 rounded-md bg-[#005f73] text-white text-sm">
                  Login
                </Link>
                <Link href="/register" className="px-4 py-2 rounded-md border border-[#005f73] text-[#005f73] text-sm">
                  Daftar
                </Link>
              </>
            )}
          </div>

          {/* Tombol hamburger, cuma tampil di mobile */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-md text-[#005f73] hover:bg-[#e0f4f3]"
            aria-label="Buka menu"
            aria-expanded={mobileOpen}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu mobile (dropdown) */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out border-t border-gray-100 ${
          mobileOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-4 py-3 gap-1 text-sm font-medium text-[#0f3557]">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-2 py-2.5 rounded-md hover:bg-[#e0f4f3] hover:text-[#f1670b]"
            >
              {link.label}
            </Link>
          ))}
          {session?.role === "admin" && (
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="px-2 py-2.5 rounded-md hover:bg-[#e0f4f3] hover:text-[#f1670b]"
            >
              Dashboard Admin
            </Link>
          )}

          <div className="sm:hidden pt-2 mt-2 border-t border-gray-100 flex flex-col gap-2">
            {!ready ? null : session ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2.5 rounded-md bg-[#005f73] text-white text-sm text-center"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 rounded-md bg-[#005f73] text-white text-sm text-center"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 rounded-md border border-[#005f73] text-[#005f73] text-sm text-center"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}