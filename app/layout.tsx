import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import SiteChrome from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Ibu Laut - Hasil Laut Madura untuk Indonesia",
  description:
    "Ibu Laut menghadirkan produk olahan laut berkualitas tinggi yang mendukung kelestarian ekosistem laut dan memberdayakan masyarakat pesisir Madura.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#f1faff] text-[#0f172a]">
        <CartProvider>
          <SiteChrome>{children}</SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}