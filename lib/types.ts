export type Produk = {
  id: number;
  nama: string;
  deskripsi: string;
  harga: number;
  hargaAsli: number | null;
  gambar: string;
  stok: number;
  rating: number;
  terjual: number;
  unggulan: boolean;
};

export function formatRupiah(n: number) {
  return "Rp " + n.toLocaleString("id-ID");
}
