import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Image src="/img/logo.png" alt="Ibu Laut" width={32} height={32} />
            <span className="text-lg font-bold text-[#fb7a3c]">Ibu Laut</span>
          </div>
          <p className="text-sm text-slate-300 max-w-xs">
            Menghadirkan hasil laut berkualitas tinggi sambil melestarikan
            ekosistem laut dan memberdayakan masyarakat pesisir Madura.
          </p>
        </div>
        <div>
          <h4 className="text-[#fb7a3c] font-semibold mb-3">Produk</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>Abon Ikan</li>
            <li>Sarden Kaleng</li>
            <li>Sambal Cumi</li>
            <li>Garam Herbal</li>
          </ul>
        </div>
        <div>
          <h4 className="text-[#fb7a3c] font-semibold mb-3">Perusahaan</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>Tentang Kami</li>
            <li>Blog</li>
            <li>Kontak</li>
          </ul>
        </div>
        <div>
          <h4 className="text-[#fb7a3c] font-semibold mb-3">Ikuti Kami</h4>
          <div className="flex gap-2 text-sm">
            <a href="#" className="border border-green-500 text-green-400 rounded px-3 py-1">
              WhatsApp
            </a>
            <a href="#" className="border border-pink-500 text-pink-400 rounded px-3 py-1">
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="text-center text-slate-400 text-sm py-4 border-t border-slate-800">
        © 2025 Ibu Laut. Semua hak dilindungi. Dibuat dengan ❤️ untuk kelestarian laut Indonesia.
      </div>
    </footer>
  );
}
