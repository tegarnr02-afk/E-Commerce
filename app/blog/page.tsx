import Image from "next/image";

const posts = [
  {
    img: "/img/blog1.png",
    title: "Menjaga Kelestarian Terumbu Karang untuk Masa Depan Laut Indonesia",
    excerpt:
      "Terumbu karang adalah rumah bagi ribuan spesies laut. Simak upaya Ibu Laut dalam mendukung konservasi ekosistem pesisir Madura.",
  },
  {
    img: "/img/blog2.png",
    title: "Manfaat Luar Biasa Rumput Laut untuk Kesehatan dan Kecantikan",
    excerpt:
      "Rumput laut kaya akan mineral dan serat. Ketahui manfaatnya bagi tubuh serta bagaimana produk Ibu Laut mengolahnya secara alami.",
  },
  {
    img: "/img/blog3.png",
    title: "Kisah Inspiratif Nelayan Madura yang Bertransformasi Jadi Pengusaha",
    excerpt:
      "Perjalanan para mitra nelayan Ibu Laut dalam mengembangkan usaha olahan laut sambil tetap menjaga tradisi dan lingkungan.",
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-center text-[#0f172a] mb-2">
        Blog Ibu Laut
      </h1>
      <p className="text-center text-slate-500 mb-10">
        Cerita, edukasi, dan inspirasi seputar laut dan produk lokal Madura
      </p>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article
            key={post.title}
            className="bg-white rounded-xl shadow-sm overflow-hidden"
          >
            <Image
              src={post.img}
              alt={post.title}
              width={400}
              height={220}
              className="w-full h-[180px] object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-[#0f172a] mb-2 line-clamp-2">
                {post.title}
              </h2>
              <p className="text-sm text-slate-500 line-clamp-3">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
