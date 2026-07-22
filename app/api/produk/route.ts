import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const cari = searchParams.get("cari") || "";
  const sort = searchParams.get("sort") || "unggulan";

  let orderBy: Record<string, "asc" | "desc"> = {};
  switch (sort) {
    case "terendah":
      orderBy = { harga: "asc" };
      break;
    case "tertinggi":
      orderBy = { harga: "desc" };
      break;
    case "terbaru":
      orderBy = { createdAt: "desc" };
      break;
    case "unggulan":
    default:
      orderBy = { unggulan: "desc" };
      break;
  }

  const produk = await prisma.produk.findMany({
    where: cari
      ? { nama: { contains: cari, mode: "insensitive" } }
      : undefined,
    orderBy,
  });

  return NextResponse.json({ produk });
}
