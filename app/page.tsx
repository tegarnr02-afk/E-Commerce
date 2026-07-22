import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ProdukCard from "@/components/ProdukCard";
import NewsletterForm from "@/components/NewsletterForm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const produkUnggulan = await prisma.produk.findMany({
    orderBy: { unggulan: "desc" },
    take: 4,
  });

  return (
    <div>
      {/* HERO */}
      <section className="bg-gradient-to-br from-[#e0f2fe] to-white">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block bg-[#d1fae5] text-[#047857] text-xs font-semibold px-3 py-1 rounded-full mb-4">
              🌱 Produk Berkelanjutan
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0f172a] leading-tight mb-4">
              Hasil Laut Madura <br /> untuk Indonesia
            </h1>
            <p className="text-slate-600 mb-6 max-w-md">
              Ibu Laut menghadirkan produk olahan laut berkualitas tinggi yang
              mendukung kelestarian ekosistem laut dan memberdayakan
              masyarakat pesisir Madura melalui inovasi berkelanjutan.
            </p>
            <div className="flex gap-4">
              <Link
                href="/produk"
                className="px-6 py-3 rounded-md bg-[#005f73] text-white font-semibold"
              >
                Jelajahi Produk
              </Link>
              <Link
                href="#misi"
                className="px-6 py-3 rounded-md border border-[#005f73] text-[#005f73] font-semibold"
              >
                Pelajari Misi Kami
              </Link>
            </div>
            <div className="flex gap-8 mt-10">
              <div>
                <div className="text-2xl font-bold text-[#005f73]">500+</div>
                <div className="text-sm text-slate-500">Produk Berkualitas</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#005f73]">100+</div>
                <div className="text-sm text-slate-500">Nelayan Mitra</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#005f73]">10K+</div>
                <div className="text-sm text-slate-500">Pelanggan Puas</div>
              </div>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl h-[420px] md:h-[480px]">
  <Image
    src="/img/home1.jpg"
    alt="Produk Laut Madura"
    fill
    className="object-cover"
  />
</div>
        </div>
      </section>

      {/* NILAI-NILAI */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <span className="inline-block bg-[#cffafe] text-[#0e7490] text-xs font-semibold px-3 py-1 rounded-full mb-3">
          🌊 Nilai-Nilai Kami
        </span>
        <h2 className="text-3xl font-bold text-[#004b6b] mb-3">
          Komitmen untuk Laut dan Masyarakat
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto mb-10">
          Setiap produk yang kami hasilkan mencerminkan dedikasi terhadap
          kelestarian laut dan kesejahteraan masyarakat pesisir
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: "🌊", title: "Kelestarian Laut", desc: "Berkomitmen menjaga ekosistem laut melalui praktik penangkapan berkelanjutan" },
            { icon: "👥", title: "Pemberdayaan Lokal", desc: "Mendukung ekonomi masyarakat pesisir Madura dengan teknologi dan pelatihan" },
            { icon: "🌿", title: "Produk Organik", desc: "Mengolah hasil laut dengan metode alami tanpa bahan kimia berbahaya" },
            { icon: "❤️", title: "Kualitas Terjamin", desc: "Setiap produk melalui kontrol kualitas ketat untuk kepuasan pelanggan" },
          ].map((v) => (
            <div key={v.title} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl mb-3">{v.icon}</div>
              <h3 className="font-semibold text-[#0f172a] mb-2">{v.title}</h3>
              <p className="text-sm text-slate-500">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUK UNGGULAN */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            🎣 Produk Unggulan
          </span>
          <h2 className="text-3xl font-bold text-[#004b6b] mb-3">
            Pilihan Terbaik dari Laut Madura
          </h2>
          <p className="text-slate-600 mb-10">
            Produk berkualitas tinggi yang telah dipercaya ribuan pelanggan
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {produkUnggulan.map((p) => (
              <ProdukCard key={p.id} produk={p} />
            ))}
          </div>
          <Link
            href="/produk"
            className="inline-block mt-10 text-[#005f73] font-semibold"
          >
            Lihat Semua Produk →
          </Link>
        </div>
      </section>

      {/* MISI */}
      <section id="misi" className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
      <div className="relative rounded-2xl overflow-hidden shadow-xl h-[380px] md:h-[440px] order-2 md:order-1">
  <Image
    src="/img/misi.jpg"
    alt="Misi Ibu Laut"
    fill
    className="object-cover"
  />
</div>
        <div className="order-1 md:order-2">
          <span className="inline-block bg-teal-100 text-teal-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            🌐 Misi Kami
          </span>
          <h2 className="text-3xl font-bold text-[#0f172a] mb-4">
            Melestarikan Laut, Memberdayakan Masyarakat
          </h2>
          <p className="text-slate-600 mb-4">
            Ibu Laut lahir dari visi untuk menjadi pelopor bisnis kelautan
            berbasis lokal yang menggabungkan nilai ekonomi, sosial, dan
            lingkungan secara berkelanjutan.
          </p>
          <p className="text-slate-600">
            Melalui teknologi modern dan kearifan tradisional, kami
            memberdayakan masyarakat pesisir Madura untuk menciptakan masa
            depan yang lebih sejahtera tanpa mengorbankan kelestarian
            lingkungan.
          </p>
        </div>
      </section>

     {/* NEWSLETTER */}
<section className="bg-[#005f73]">
  <div className="max-w-6xl mx-auto px-6 py-14 text-white text-center">
    <h2 className="text-2xl font-bold mb-2">Dapatkan Info Promo Terbaru</h2>
    <p className="text-white/80 mb-6">
      Berlangganan newsletter kami untuk info produk dan promo eksklusif.
    </p>
    <div className="flex justify-center">
      <NewsletterForm />
    </div>
  </div>
</section>
    </div>
  );
}
