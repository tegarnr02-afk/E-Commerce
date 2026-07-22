import { NextResponse } from "next/server";

// TODO: ganti dengan query asli ke database kamu (Prisma/Drizzle/dll).
// Ini cuma contoh struktur response yang dipakai halaman /admin.
export async function GET() {
  // Contoh dengan Prisma (hapus/ganti sesuai ORM yang dipakai):
  // const [totalPesanan, totalPengguna, pelangganNewsletter, pesanMasuk, totalProduk] =
  //   await Promise.all([
  //     prisma.pesanan.count(),
  //     prisma.user.count(),
  //     prisma.newsletter.count(),
  //     prisma.pesanMasuk.count({ where: { dibaca: false } }),
  //     prisma.produk.count(),
  //   ]);

  const totalPesanan = 0;
  const totalPengguna = 1;
  const pelangganNewsletter = 0;
  const pesanMasuk = 0;
  const totalProduk = 8;

  return NextResponse.json({
    totalPesanan,
    totalPengguna,
    pelangganNewsletter,
    pesanMasuk,
    totalProduk,
  });
}