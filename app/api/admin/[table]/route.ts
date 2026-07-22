import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const TABLE_MAP: Record<string, keyof typeof prisma> = {
  produk: "produk",
  pengguna: "user",
  pesanan: "transaksi",
  langganan: "langganan",
  feedback: "pesanKontak",
};

async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return null;
  }
  return session;
}

function getModel(table: string) {
  const key = TABLE_MAP[table];
  if (!key) return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (prisma as any)[key];
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ table: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 403 });

  const { table } = await params;
  const model = getModel(table);
  if (!model) return NextResponse.json({ error: "Tabel tidak ditemukan" }, { status: 404 });

  const data = await model.findMany({ orderBy: { id: "desc" } });

  if (table === "pengguna") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data.forEach((u: any) => delete u.password);
  }

  return NextResponse.json({ data });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ table: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 403 });

  const { table } = await params;
  const model = getModel(table);
  if (!model) return NextResponse.json({ error: "Tabel tidak ditemukan" }, { status: 404 });

  const body = await req.json();

  try {
    const created = await model.create({ data: body });
    return NextResponse.json({ data: created });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal menambahkan data" }, { status: 400 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ table: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 403 });

  const { table } = await params;
  const model = getModel(table);
  if (!model) return NextResponse.json({ error: "Tabel tidak ditemukan" }, { status: 404 });

  const body = await req.json();
  const { id, ...fields } = body;
  if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

  delete fields.password; // password tidak diedit lewat form generik ini

  try {
    const updated = await model.update({
      where: { id: Number(id) },
      data: fields,
    });
    return NextResponse.json({ data: updated });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal memperbarui data" }, { status: 400 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ table: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 403 });

  const { table } = await params;
  const model = getModel(table);
  if (!model) return NextResponse.json({ error: "Tabel tidak ditemukan" }, { status: 404 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

  try {
    await model.delete({ where: { id: Number(id) } });
    return NextResponse.json({ message: "Data berhasil dihapus" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Gagal menghapus data" }, { status: 400 });
  }
}
