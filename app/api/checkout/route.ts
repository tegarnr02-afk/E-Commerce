import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

type CartItem = { id: number; qty: number };

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nama, alamat, metode, items } = body as {
      nama: string;
      alamat: string;
      metode: string;
      items: CartItem[];
    };

    if (!nama || !alamat || !metode || !items || items.length === 0) {
      return NextResponse.json(
        { error: "Data pesanan tidak lengkap" },
        { status: 400 }
      );
    }

    const session = await getSession();

    const result = await prisma.$transaction(async (tx) => {
      const produkList = await tx.produk.findMany({
        where: { id: { in: items.map((i) => i.id) } },
      });

      let total = 0;
      const ringkasan: string[] = [];

      for (const item of items) {
        const p = produkList.find((pr) => pr.id === item.id);
        if (!p) throw new Error(`Produk ID ${item.id} tidak ditemukan`);
        if (p.stok < item.qty) {
          throw new Error(`Stok "${p.nama}" tidak mencukupi`);
        }
        total += p.harga * item.qty;
        ringkasan.push(`${p.nama} x${item.qty}`);
      }

      for (const item of items) {
        await tx.produk.update({
          where: { id: item.id },
          data: { stok: { decrement: item.qty }, terjual: { increment: item.qty } },
        });
      }

      const transaksi = await tx.transaksi.create({
        data: {
          userId: session?.userId,
          nama,
          alamat,
          metode,
          produk: ringkasan.join(", "),
          total,
        },
      });

      return transaksi;
    });

    return NextResponse.json({ message: "Pembayaran berhasil", transaksi: result });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memproses pesanan";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
