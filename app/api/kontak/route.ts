import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { namaDepan, namaBelakang, email, telepon, subjek, pesan } = body;

    if (!namaDepan || !email || !subjek || !pesan) {
      return NextResponse.json(
        { error: "Mohon lengkapi form terlebih dahulu" },
        { status: 400 }
      );
    }

    await prisma.pesanKontak.create({
      data: {
        namaDepan,
        namaBelakang: namaBelakang || "",
        email,
        telepon: telepon || "",
        subjek,
        pesan,
      },
    });

    return NextResponse.json({ message: "Pesan berhasil dikirim" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal mengirim pesan" }, { status: 500 });
  }
}
