import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    if (!email) {
      return NextResponse.json({ error: "Email wajib diisi" }, { status: 400 });
    }

    const existing = await prisma.langganan.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Email sudah terdaftar" }, { status: 409 });
    }

    await prisma.langganan.create({ data: { email } });
    return NextResponse.json({ message: "Berlangganan berhasil!" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal menyimpan data" }, { status: 500 });
  }
}
