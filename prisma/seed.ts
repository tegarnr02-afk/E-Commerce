import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const produk = [
  {
    nama: "Abon Ikan Tuna Premium",
    deskripsi:
      "Abon ikan tuna premium yang dibuat dari ikan tuna segar pilihan nelayan lokal Madura. Diproses dengan teknologi modern namun tetap mempertahankan cita rasa tradisional.",
    harga: 45000,
    hargaAsli: 55000,
    gambar: "/img/produk1.png",
    stok: 50,
    rating: 4.8,
    terjual: 500,
    unggulan: true,
  },
  {
    nama: "Sarden Kaleng Ikan Lemuru",
    deskripsi:
      "Sarden kaleng dari ikan lemuru segar yang kaya nutrisi. Diproses higienis dan siap saji kapan saja.",
    harga: 28000,
    hargaAsli: null,
    gambar: "/img/produk2.png",
    stok: 80,
    rating: 4.7,
    terjual: 320,
    unggulan: false,
  },
  {
    nama: "Sambal Cumi Pedas Manis",
    deskripsi:
      "Sambal cumi dengan perpaduan rasa pedas dan manis yang khas, cocok untuk teman makan sehari-hari.",
    harga: 35000,
    hargaAsli: null,
    gambar: "/img/produk3.png",
    stok: 40,
    rating: 4.9,
    terjual: 280,
    unggulan: false,
  },
  {
    nama: "Sea Salt Scrub Lavender",
    deskripsi:
      "Scrub alami dari garam laut dengan aroma lavender yang menenangkan, membantu mengangkat sel kulit mati.",
    harga: 65000,
    hargaAsli: null,
    gambar: "/img/produk4.png",
    stok: 25,
    rating: 4.8,
    terjual: 150,
    unggulan: false,
  },
  {
    nama: "Nori Ibu Laut Premium",
    deskripsi:
      "Nori premium dari rumput laut terbaik yang diproses dengan standar tinggi untuk kualitas terbaik.",
    harga: 42000,
    hargaAsli: null,
    gambar: "/img/produk5.png",
    stok: 60,
    rating: 4.7,
    terjual: 340,
    unggulan: true,
  },
  {
    nama: "Dodol Rumput Laut Original",
    deskripsi:
      "Dodol tradisional dengan inovasi rumput laut yang kaya nutrisi dan tetap legit khas Madura.",
    harga: 32000,
    hargaAsli: null,
    gambar: "/img/produk6.png",
    stok: 35,
    rating: 4.4,
    terjual: 95,
    unggulan: false,
  },
  {
    nama: "Agar-Agar Rumput Alami",
    deskripsi:
      "Agar-agar berkualitas tinggi dari rumput laut pilihan. Kaya serat dan cocok untuk hidangan sehat.",
    harga: 18000,
    hargaAsli: null,
    gambar: "/img/produk7.png",
    stok: 70,
    rating: 4.5,
    terjual: 220,
    unggulan: false,
  },
  {
    nama: "Garam Herbal Kunyit",
    deskripsi:
      "Garam laut alami yang diperkaya dengan kunyit untuk memberikan cita rasa dan manfaat kesehatan tambahan.",
    harga: 22000,
    hargaAsli: null,
    gambar: "/img/produk8.png",
    stok: 55,
    rating: 4.6,
    terjual: 180,
    unggulan: false,
  },
];

async function main() {
  console.log("Seeding database...");

  for (const p of produk) {
    await prisma.produk.upsert({
      where: { id: produk.indexOf(p) + 1 },
      update: {},
      create: p,
    });
  }

  const adminPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      password: adminPassword,
      nama: "Administrator",
      email: "admin@ibulaut.com",
      role: "admin",
    },
  });

  console.log("Seeding selesai!");
  console.log("Login admin -> username: admin | password: admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
