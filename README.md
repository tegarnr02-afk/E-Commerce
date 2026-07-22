# Ibu Laut - E-Commerce (Next.js + PostgreSQL)

Rewrite dari versi PHP + MySQL ke Next.js supaya bisa di-deploy ke Vercel,
lengkap dengan database sungguhan (bukan data statis).

## Fitur

- Autentikasi (register/login/logout) dengan password ter-enkripsi (bcrypt)
- Marketplace produk dengan pencarian & sorting
- Keranjang belanja (client-side) + checkout yang otomatis mengurangi stok
- Form kontak & newsletter tersimpan ke database
- Panel admin (dashboard statistik + CRUD semua tabel), hanya bisa diakses akun admin

## 1. Setup Database (gratis, ~5 menit)

Project ini pakai PostgreSQL. Paling gampang pakai **Neon** (gratis, serverless, cocok untuk Vercel):

1. Buka [neon.tech](https://neon.tech) -> Sign up (bisa pakai akun GitHub)
2. Buat project baru
3. Di dashboard, copy **Connection String** (format: `postgresql://user:pass@host/db?sslmode=require`)

Alternatif lain: [Supabase](https://supabase.com) atau [Vercel Postgres](https://vercel.com/storage/postgres) -- caranya mirip, tinggal copy connection string-nya.

## 2. Setup di Komputer (Local)

```bash
npm install
```

Buat file `.env` di root project (copy dari `.env.example`), isi dengan connection string dari Neon:

```
DATABASE_URL="postgresql://user:pass@host/db?sslmode=require"
JWT_SECRET="isi-dengan-string-acak-yang-panjang"
```

> Generate JWT_SECRET acak, misalnya jalankan: `openssl rand -base64 32`

Push schema database (bikin semua tabel otomatis):

```bash
npm run db:push
```

Isi data awal (8 produk + akun admin):

```bash
npm run db:seed
```

Login admin setelah seed: **username `admin`, password `admin123`** -- segera ganti password ini lewat halaman admin setelah live.

Jalankan development server:

```bash
npm run dev
```

Buka http://localhost:3000

## 3. Deploy ke Vercel

1. Push project ini ke GitHub (repo baru)
2. Buka vercel.com/new -> Import repo tersebut
3. Framework Preset: **Next.js** (otomatis terdeteksi)
4. Di bagian **Environment Variables**, tambahkan:
   - `DATABASE_URL` -> connection string Neon kamu
   - `JWT_SECRET` -> string rahasia yang sama seperti di `.env` lokal
5. Klik **Deploy**

Vercel otomatis menjalankan `prisma generate` saat build (sudah di-setup di `package.json`), jadi tidak perlu langkah tambahan.

**Penting:** setelah deploy pertama kali, database masih kosong (schema push & seed harus dilakukan dari komputer kamu terhubung ke database yang sama -- cukup dilakukan sekali di langkah 2 di atas, tidak perlu diulang tiap deploy).

## Struktur Tabel Database

| Tabel | Keterangan |
|---|---|
| `User` | akun pengguna & admin (password ter-hash) |
| `Produk` | katalog produk |
| `Transaksi` | riwayat pesanan/checkout |
| `Langganan` | daftar email newsletter |
| `PesanKontak` | pesan dari form kontak |

## Perintah Berguna

```bash
npm run db:studio   # buka GUI untuk lihat/edit data database langsung
npm run db:push     # sinkronkan schema.prisma ke database
npm run db:seed     # isi ulang data awal
```
