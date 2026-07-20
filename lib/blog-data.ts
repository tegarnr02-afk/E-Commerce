export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  image: string
  author: {
    name: string
    avatar: string
    bio: string
  }
  category: {
    id: string
    name: string
    color: string
  }
  tags: string[]
  publishedAt: string
  readTime: number
  featured: boolean
  views: number
  likes: number
}

export interface BlogCategory {
  id: string
  name: string
  description: string
  color: string
  count: number
}

export const blogCategories: BlogCategory[] = [
  {
    id: "kelestarian-laut",
    name: "Kelestarian Laut",
    description: "Artikel tentang konservasi dan pelestarian ekosistem laut",
    color: "bg-blue-500",
    count: 12,
  },
  {
    id: "komunitas-nelayan",
    name: "Komunitas Nelayan",
    description: "Cerita dan kisah inspiratif dari masyarakat pesisir",
    color: "bg-green-500",
    count: 8,
  },
  {
    id: "produk-laut",
    name: "Produk Laut",
    description: "Informasi tentang pengolahan dan manfaat produk laut",
    color: "bg-orange-500",
    count: 15,
  },
  {
    id: "teknologi-maritim",
    name: "Teknologi Maritim",
    description: "Inovasi dan teknologi dalam industri kelautan",
    color: "bg-purple-500",
    count: 6,
  },
  {
    id: "resep-masakan",
    name: "Resep Masakan",
    description: "Resep dan tips memasak dengan bahan laut",
    color: "bg-red-500",
    count: 10,
  },
  {
    id: "berita-maritim",
    name: "Berita Maritim",
    description: "Berita terkini seputar dunia kelautan Indonesia",
    color: "bg-indigo-500",
    count: 9,
  },
]

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Menjaga Kelestarian Terumbu Karang untuk Masa Depan Laut Indonesia",
    slug: "menjaga-kelestarian-terumbu-karang",
    excerpt:
      "Terumbu karang Indonesia menghadapi ancaman serius. Pelajari bagaimana kita bisa berkontribusi dalam melestarikan ekosistem laut yang vital ini.",
    content: `
      <p>Indonesia memiliki terumbu karang terluas kedua di dunia setelah Australia, dengan luas mencapai 2.5 juta hektar. Terumbu karang bukan hanya keindahan bawah laut, tetapi juga rumah bagi 25% spesies laut dunia dan sumber penghidupan jutaan nelayan Indonesia.</p>
      
      <h2>Ancaman Terhadap Terumbu Karang</h2>
      <p>Sayangnya, terumbu karang Indonesia menghadapi berbagai ancaman:</p>
      <ul>
        <li><strong>Pemanasan Global:</strong> Kenaikan suhu laut menyebabkan pemutihan karang (coral bleaching)</li>
        <li><strong>Polusi Laut:</strong> Sampah plastik dan limbah industri merusak ekosistem karang</li>
        <li><strong>Penangkapan Ikan Destruktif:</strong> Penggunaan bom dan sianida merusak struktur karang</li>
        <li><strong>Sedimentasi:</strong> Erosi dari daratan menutupi karang dan menghambat fotosintesis</li>
      </ul>
      
      <h2>Upaya Konservasi yang Dilakukan</h2>
      <p>Berbagai upaya konservasi telah dilakukan untuk melindungi terumbu karang:</p>
      
      <h3>1. Kawasan Konservasi Laut</h3>
      <p>Pemerintah telah menetapkan lebih dari 20 juta hektar kawasan konservasi laut, termasuk Taman Nasional Bunaken, Raja Ampat, dan Wakatobi.</p>
      
      <h3>2. Transplantasi Karang</h3>
      <p>Program transplantasi karang dilakukan untuk memulihkan area yang rusak. Fragmen karang sehat dipindahkan ke area yang rusak untuk mempercepat pemulihan.</p>
      
      <h3>3. Edukasi Masyarakat</h3>
      <p>Program edukasi kepada nelayan dan masyarakat pesisir tentang pentingnya menjaga kelestarian terumbu karang.</p>
      
      <h2>Peran Ibu Laut dalam Konservasi</h2>
      <p>Sebagai platform yang menghubungkan produk laut dengan konsumen, Ibu Laut berkomitmen mendukung praktik penangkapan ikan berkelanjutan:</p>
      <ul>
        <li>Bermitra hanya dengan nelayan yang menggunakan metode ramah lingkungan</li>
        <li>Mendukung program konservasi laut melalui alokasi keuntungan</li>
        <li>Mengedukasi konsumen tentang pentingnya memilih produk laut berkelanjutan</li>
      </ul>
      
      <h2>Apa yang Bisa Kita Lakukan?</h2>
      <p>Setiap individu dapat berkontribusi dalam melestarikan terumbu karang:</p>
      <ol>
        <li><strong>Pilih Produk Berkelanjutan:</strong> Beli produk laut dari sumber yang bertanggung jawab</li>
        <li><strong>Kurangi Penggunaan Plastik:</strong> Hindari produk sekali pakai yang berakhir di laut</li>
        <li><strong>Dukung Ekowisata:</strong> Pilih operator wisata yang peduli lingkungan</li>
        <li><strong>Edukasi Orang Lain:</strong> Bagikan pengetahuan tentang pentingnya terumbu karang</li>
      </ol>
      
      <p>Terumbu karang adalah warisan alam yang harus kita jaga bersama. Dengan tindakan kolektif, kita dapat memastikan keindahan dan manfaat terumbu karang tetap lestari untuk generasi mendatang.</p>
    `,
    image: "/images/blog/terumbu-karang.svg",
    author: {
      name: "Dr. Sari Lestari",
      avatar: "/images/avatars/sari-lestari.svg",
      bio: "Ahli biologi kelautan dengan fokus pada konservasi terumbu karang",
    },
    category: {
      id: "kelestarian-laut",
      name: "Kelestarian Laut",
      color: "bg-blue-500",
    },
    tags: ["terumbu karang", "konservasi", "ekosistem laut", "berkelanjutan"],
    publishedAt: "2024-01-20",
    readTime: 8,
    featured: true,
    views: 1250,
    likes: 89,
  },
  {
    id: 2,
    title: "Kisah Inspiratif Pak Hasan: Dari Nelayan Tradisional Menjadi Pengusaha Abon Ikan",
    slug: "kisah-pak-hasan-nelayan-pengusaha",
    excerpt:
      "Perjalanan luar biasa seorang nelayan Madura yang berhasil mengubah hidupnya melalui inovasi pengolahan hasil laut.",
    content: `
      <p>Di pesisir utara Madura, tepatnya di Desa Sampang, hiduplah seorang nelayan bernama Pak Hasan. Selama 25 tahun, ia mengarungi lautan dengan perahu tradisional, mengandalkan hasil tangkapan untuk menghidupi keluarga.</p>
      
      <h2>Tantangan Nelayan Tradisional</h2>
      <p>Seperti kebanyakan nelayan di Indonesia, Pak Hasan menghadapi berbagai tantangan:</p>
      <ul>
        <li>Hasil tangkapan yang tidak menentu</li>
        <li>Harga ikan yang fluktuatif</li>
        <li>Keterbatasan akses ke pasar yang lebih luas</li>
        <li>Ikan cepat busuk jika tidak segera dijual</li>
      </ul>
      
      <h2>Titik Balik: Mengenal Pengolahan Ikan</h2>
      <p>Pada tahun 2018, Pak Hasan mengikuti pelatihan pengolahan hasil laut yang diselenggarakan oleh Dinas Kelautan setempat. Di sana, ia belajar cara membuat abon ikan yang tahan lama dan memiliki nilai jual tinggi.</p>
      
      <blockquote>
        "Awalnya saya ragu, tapi istri saya mendukung untuk mencoba. Kami mulai dengan modal seadanya, mengolah ikan yang tidak laku dijual segar," kenang Pak Hasan.
      </blockquote>
      
      <h2>Memulai Usaha Abon Ikan</h2>
      <p>Dengan modal Rp 500.000, Pak Hasan memulai usaha abon ikan dari rumah. Ia menggunakan ikan tuna dan cakalang hasil tangkapannya sendiri. Proses pembuatan abon dilakukan secara tradisional dengan bantuan istri dan anak-anaknya.</p>
      
      <h3>Tantangan Awal</h3>
      <ul>
        <li>Mencari resep yang pas untuk lidah lokal</li>
        <li>Mengatur suhu dan waktu pengolahan</li>
        <li>Mencari kemasan yang menarik dan tahan lama</li>
        <li>Membangun kepercayaan konsumen</li>
      </ul>
      
      <h2>Bergabung dengan Ibu Laut</h2>
      <p>Pada tahun 2020, Pak Hasan bergabung dengan platform Ibu Laut. Ini menjadi titik balik besar dalam usahanya:</p>
      
      <h3>Manfaat yang Dirasakan:</h3>
      <ul>
        <li><strong>Akses Pasar Lebih Luas:</strong> Produknya bisa dijual ke seluruh Indonesia</li>
        <li><strong>Pelatihan Berkelanjutan:</strong> Mendapat bimbingan untuk meningkatkan kualitas produk</li>
        <li><strong>Bantuan Pemasaran:</strong> Produk dipromosikan melalui platform digital</li>
        <li><strong>Harga yang Adil:</strong> Mendapat margin keuntungan yang layak</li>
      </ul>
      
      <h2>Dampak Positif untuk Keluarga dan Komunitas</h2>
      <p>Keberhasilan Pak Hasan tidak hanya mengubah hidupnya, tetapi juga memberikan dampak positif:</p>
      
      <h3>Untuk Keluarga:</h3>
      <ul>
        <li>Pendapatan meningkat 300% dari sebelumnya</li>
        <li>Anak-anak bisa melanjutkan pendidikan ke jenjang yang lebih tinggi</li>
        <li>Memiliki rumah yang lebih layak</li>
      </ul>
      
      <h3>Untuk Komunitas:</h3>
      <ul>
        <li>Membuka lapangan kerja untuk 8 orang tetangga</li>
        <li>Menginspirasi nelayan lain untuk mengolah hasil tangkapan</li>
        <li>Meningkatkan ekonomi desa</li>
      </ul>
      
      <h2>Visi ke Depan</h2>
      <p>Pak Hasan tidak berhenti di sini. Ia memiliki visi untuk:</p>
      <ul>
        <li>Mendirikan koperasi nelayan pengolah ikan</li>
        <li>Mengembangkan produk olahan laut lainnya</li>
        <li>Memberikan pelatihan kepada nelayan muda</li>
        <li>Menjaga kelestarian laut untuk generasi mendatang</li>
      </ul>
      
      <blockquote>
        "Laut telah memberikan hidup kepada kami. Sekarang saatnya kami memberikan kembali dengan menjaga kelestariannya," ujar Pak Hasan dengan penuh semangat.
      </blockquote>
      
      <p>Kisah Pak Hasan membuktikan bahwa dengan dukungan yang tepat, nelayan tradisional dapat berkembang menjadi pengusaha sukses sambil tetap menjaga kelestarian laut.</p>
    `,
    image: "/images/blog/pak-hasan.svg",
    author: {
      name: "Ahmad Fauzi",
      avatar: "/images/avatars/ahmad-fauzi.svg",
      bio: "Jurnalis dan aktivis pemberdayaan masyarakat pesisir",
    },
    category: {
      id: "komunitas-nelayan",
      name: "Komunitas Nelayan",
      color: "bg-green-500",
    },
    tags: ["nelayan", "inspirasi", "pengusaha", "abon ikan", "madura"],
    publishedAt: "2024-01-18",
    readTime: 6,
    featured: true,
    views: 980,
    likes: 67,
  },
  {
    id: 3,
    title: "Manfaat Luar Biasa Rumput Laut untuk Kesehatan dan Kecantikan",
    slug: "manfaat-rumput-laut-kesehatan-kecantikan",
    excerpt:
      "Rumput laut bukan hanya makanan lezat, tetapi juga superfood yang kaya nutrisi dan memiliki berbagai manfaat untuk kesehatan dan kecantikan.",
    content: `
      <p>Rumput laut telah menjadi bagian dari diet masyarakat Asia selama ribuan tahun. Di Indonesia, rumput laut tidak hanya dikonsumsi sebagai makanan, tetapi juga dimanfaatkan untuk berbagai keperluan kesehatan dan kecantikan.</p>
      
      <h2>Kandungan Nutrisi Rumput Laut</h2>
      <p>Rumput laut adalah salah satu sumber nutrisi terlengkap di alam:</p>
      
      <h3>Mineral Penting:</h3>
      <ul>
        <li><strong>Yodium:</strong> Penting untuk fungsi tiroid</li>
        <li><strong>Kalsium:</strong> Lebih tinggi dari susu sapi</li>
        <li><strong>Zat Besi:</strong> Mencegah anemia</li>
        <li><strong>Magnesium:</strong> Mendukung fungsi otot dan saraf</li>
        <li><strong>Kalium:</strong> Menjaga tekanan darah</li>
      </ul>
      
      <h3>Vitamin:</h3>
      <ul>
        <li><strong>Vitamin A:</strong> Baik untuk mata dan kulit</li>
        <li><strong>Vitamin C:</strong> Antioksidan alami</li>
        <li><strong>Vitamin K:</strong> Penting untuk pembekuan darah</li>
        <li><strong>Vitamin B12:</strong> Jarang ditemukan pada tumbuhan</li>
      </ul>
      
      <h2>Manfaat untuk Kesehatan</h2>
      
      <h3>1. Mendukung Fungsi Tiroid</h3>
      <p>Kandungan yodium yang tinggi dalam rumput laut membantu menjaga kesehatan kelenjar tiroid, yang mengatur metabolisme tubuh.</p>
      
      <h3>2. Meningkatkan Kesehatan Jantung</h3>
      <p>Serat larut dalam rumput laut dapat membantu menurunkan kolesterol dan tekanan darah, mengurangi risiko penyakit jantung.</p>
      
      <h3>3. Mendukung Kesehatan Pencernaan</h3>
      <p>Rumput laut mengandung prebiotik yang mendukung pertumbuhan bakteri baik dalam usus.</p>
      
      <h3>4. Membantu Mengontrol Gula Darah</h3>
      <p>Senyawa alginat dalam rumput laut dapat membantu memperlambat penyerapan gula, bermanfaat untuk penderita diabetes.</p>
      
      <h3>5. Sumber Antioksidan</h3>
      <p>Rumput laut kaya akan antioksidan yang melindungi sel dari kerusakan akibat radikal bebas.</p>
      
      <h2>Manfaat untuk Kecantikan</h2>
      
      <h3>1. Perawatan Kulit</h3>
      <p>Rumput laut mengandung:</p>
      <ul>
        <li><strong>Asam amino:</strong> Membantu regenerasi sel kulit</li>
        <li><strong>Vitamin E:</strong> Melindungi kulit dari penuaan dini</li>
        <li><strong>Mineral:</strong> Menjaga kelembaban kulit</li>
      </ul>
      
      <h3>2. Perawatan Rambut</h3>
      <p>Ekstrak rumput laut dapat:</p>
      <ul>
        <li>Menguatkan akar rambut</li>
        <li>Memberikan kilau alami</li>
        <li>Mencegah kerontokan rambut</li>
      </ul>
      
      <h3>3. Detoksifikasi</h3>
      <p>Rumput laut membantu mengeluarkan racun dari tubuh, yang berdampak positif pada kesehatan kulit.</p>
      
      <h2>Jenis-Jenis Rumput Laut dan Kegunaannya</h2>
      
      <h3>1. Nori</h3>
      <p>Kaya protein dan vitamin B12, cocok untuk vegetarian dan vegan.</p>
      
      <h3>2. Wakame</h3>
      <p>Tinggi kalsium dan magnesium, baik untuk kesehatan tulang.</p>
      
      <h3>3. Kombu</h3>
      <p>Sumber alami glutamat, memberikan rasa umami pada masakan.</p>
      
      <h3>4. Dulse</h3>
      <p>Tinggi zat besi dan protein, dapat dimakan mentah sebagai camilan.</p>
      
      <h2>Cara Mengonsumsi Rumput Laut</h2>
      
      <h3>Dalam Masakan:</h3>
      <ul>
        <li>Sup rumput laut</li>
        <li>Salad rumput laut</li>
        <li>Sushi dan onigiri</li>
        <li>Smoothie hijau</li>
      </ul>
      
      <h3>Sebagai Suplemen:</h3>
      <ul>
        <li>Kapsul ekstrak rumput laut</li>
        <li>Bubuk rumput laut</li>
        <li>Tablet spirulina</li>
      </ul>
      
      <h2>Produk Rumput Laut Ibu Laut</h2>
      <p>Ibu Laut menyediakan berbagai produk rumput laut berkualitas tinggi:</p>
      <ul>
        <li><strong>Nori Premium:</strong> Untuk sushi dan camilan sehat</li>
        <li><strong>Agar-agar Alami:</strong> Untuk dessert dan diet</li>
        <li><strong>Sea Salt Scrub:</strong> Untuk perawatan kulit</li>
        <li><strong>Dodol Rumput Laut:</strong> Camilan sehat tradisional</li>
      </ul>
      
      <h2>Tips Konsumsi yang Aman</h2>
      <ul>
        <li>Mulai dengan porsi kecil untuk menghindari kelebihan yodium</li>
        <li>Pilih rumput laut dari sumber yang terpercaya</li>
        <li>Konsultasi dengan dokter jika memiliki masalah tiroid</li>
        <li>Variasikan jenis rumput laut untuk mendapat manfaat optimal</li>
      </ul>
      
      <p>Rumput laut adalah anugerah laut yang luar biasa. Dengan mengonsumsinya secara teratur dan seimbang, kita dapat merasakan manfaatnya untuk kesehatan dan kecantikan sambil mendukung industri rumput laut Indonesia.</p>
    `,
    image: "/images/blog/manfaat-rumput.svg",
    author: {
      name: "Dr. Maya Sari",
      avatar: "/images/avatars/maya-sari.svg",
      bio: "Ahli gizi dan peneliti produk laut fungsional",
    },
    category: {
      id: "produk-laut",
      name: "Produk Laut",
      color: "bg-orange-500",
    },
    tags: ["rumput laut", "kesehatan", "kecantikan", "nutrisi", "superfood"],
    publishedAt: "2024-01-15",
    readTime: 7,
    featured: true,
    views: 1450,
    likes: 102,
  },
  {
    id: 4,
    title: "Teknologi IoT Revolusioner untuk Budidaya Rumput Laut Modern",
    slug: "teknologi-iot-budidaya-rumput-laut",
    excerpt:
      "Bagaimana teknologi Internet of Things (IoT) mengubah cara budidaya rumput laut tradisional menjadi lebih efisien dan produktif.",
    content: `
      <p>Budidaya rumput laut di Indonesia mengalami transformasi besar dengan hadirnya teknologi Internet of Things (IoT). Teknologi ini memungkinkan petani rumput laut memantau dan mengoptimalkan kondisi budidaya secara real-time.</p>
      
      <h2>Tantangan Budidaya Rumput Laut Tradisional</h2>
      <p>Petani rumput laut tradisional menghadapi berbagai kendala:</p>
      <ul>
        <li>Sulit memantau kondisi air secara kontinyu</li>
        <li>Prediksi cuaca yang tidak akurat</li>
        <li>Serangan hama dan penyakit yang sulit dideteksi dini</li>
        <li>Kualitas air yang berfluktuasi</li>
        <li>Waktu panen yang tidak optimal</li>
      </ul>
      
      <h2>Solusi Teknologi IoT</h2>
      
      <h3>1. Sensor Kualitas Air</h3>
      <p>Sensor IoT dapat memantau parameter penting seperti:</p>
      <ul>
        <li><strong>pH Air:</strong> Optimal 7.5-8.5 untuk pertumbuhan rumput laut</li>
        <li><strong>Suhu:</strong> Monitoring suhu air 24/7</li>
        <li><strong>Salinitas:</strong> Kadar garam yang tepat untuk pertumbuhan</li>
        <li><strong>Oksigen Terlarut:</strong> Memastikan kondisi aerobik yang baik</li>
        <li><strong>Turbiditas:</strong> Kejernihan air yang mempengaruhi fotosintesis</li>
      </ul>
      
      <h3>2. Sistem Monitoring Cuaca</h3>
      <p>Stasiun cuaca IoT memberikan data:</p>
      <ul>
        <li>Kecepatan dan arah angin</li>
        <li>Tinggi gelombang</li>
        <li>Intensitas cahaya matahari</li>
        <li>Prediksi badai dan cuaca ekstrem</li>
      </ul>
      
      <h3>3. Kamera Underwater</h3>
      <p>Kamera bawah air dengan AI dapat:</p>
      <ul>
        <li>Memantau pertumbuhan rumput laut</li>
        <li>Mendeteksi serangan hama</li>
        <li>Menganalisis kesehatan tanaman</li>
        <li>Menentukan waktu panen optimal</li>
      </ul>
      
      <h2>Implementasi di Indonesia</h2>
      
      <h3>Pilot Project di Lombok</h3>
      <p>Pada tahun 2023, sebuah pilot project IoT diluncurkan di Lombok dengan hasil menggembirakan:</p>
      <ul>
        <li>Peningkatan produktivitas 35%</li>
        <li>Pengurangan gagal panen 60%</li>
        <li>Efisiensi waktu monitoring 80%</li>
        <li>Kualitas rumput laut lebih konsisten</li>
      </ul>
      
      <h3>Kemitraan dengan Universitas</h3>
      <p>Beberapa universitas terlibat dalam pengembangan:</p>
      <ul>
        <li><strong>ITB:</strong> Pengembangan sensor dan algoritma</li>
        <li><strong>IPB:</strong> Penelitian biologi rumput laut</li>
        <li><strong>ITS:</strong> Sistem komunikasi dan networking</li>
      </ul>
      
      <h2>Manfaat Ekonomi</h2>
      
      <h3>Untuk Petani:</h3>
      <ul>
        <li>Peningkatan pendapatan 40-50%</li>
        <li>Pengurangan biaya operasional</li>
        <li>Risiko kerugian yang lebih rendah</li>
        <li>Akses ke pasar premium</li>
      </ul>
      
      <h3>Untuk Industri:</h3>
      <ul>
        <li>Pasokan bahan baku yang stabil</li>
        <li>Kualitas produk yang konsisten</li>
        <li>Traceability yang lebih baik</li>
        <li>Sertifikasi internasional</li>
      </ul>
      
      <h2>Komponen Sistem IoT</h2>
      
      <h3>Hardware:</h3>
      <ul>
        <li><strong>Sensor Nodes:</strong> Perangkat tahan air dengan baterai tahan lama</li>
        <li><strong>Gateway:</strong> Mengumpulkan data dari berbagai sensor</li>
        <li><strong>Communication Module:</strong> LoRaWAN atau 4G untuk transmisi data</li>
        <li><strong>Solar Panel:</strong> Sumber energi berkelanjutan</li>
      </ul>
      
      <h3>Software:</h3>
      <ul>
        <li><strong>Dashboard Web:</strong> Interface untuk monitoring</li>
        <li><strong>Mobile App:</strong> Notifikasi dan kontrol remote</li>
        <li><strong>AI Analytics:</strong> Prediksi dan rekomendasi</li>
        <li><strong>Cloud Storage:</strong> Penyimpanan data historis</li>
      </ul>
      
      <h2>Tantangan Implementasi</h2>
      
      <h3>Teknis:</h3>
      <ul>
        <li>Kondisi laut yang keras untuk perangkat elektronik</li>
        <li>Konektivitas internet di area terpencil</li>
        <li>Maintenance perangkat di laut</li>
        <li>Kalibrasi sensor yang akurat</li>
      </ul>
      
      <h3>Non-Teknis:</h3>
      <ul>
        <li>Edukasi petani tentang teknologi</li>
        <li>Investasi awal yang cukup besar</li>
        <li>Regulasi dan standarisasi</li>
        <li>Dukungan pemerintah</li>
      </ul>
      
      <h2>Masa Depan Budidaya Rumput Laut</h2>
      
      <h3>Integrasi dengan AI:</h3>
      <ul>
        <li>Prediksi hasil panen dengan machine learning</li>
        <li>Optimasi jadwal tanam dan panen</li>
        <li>Deteksi penyakit dengan computer vision</li>
        <li>Rekomendasi treatment otomatis</li>
      </ul>
      
      <h3>Blockchain untuk Traceability:</h3>
      <ul>
        <li>Pelacakan dari benih hingga konsumen</li>
        <li>Sertifikasi kualitas digital</li>
        <li>Transparansi supply chain</li>
        <li>Fair trade verification</li>
      </ul>
      
      <h2>Dukungan Ibu Laut</h2>
      <p>Ibu Laut mendukung adopsi teknologi IoT melalui:</p>
      <ul>
        <li>Program pelatihan teknologi untuk mitra petani</li>
        <li>Bantuan investasi perangkat IoT</li>
        <li>Jaminan pembelian hasil panen berkualitas</li>
        <li>Akses ke pasar premium untuk produk berteknologi</li>
      </ul>
      
      <p>Teknologi IoT membuka peluang besar untuk memodernisasi budidaya rumput laut Indonesia. Dengan dukungan yang tepat, teknologi ini dapat meningkatkan kesejahteraan petani sambil menjaga kelestarian lingkungan laut.</p>
    `,
    image: "/images/blog/iot-rumput-laut.svg",
    author: {
      name: "Ir. Budi Teknologi",
      avatar: "/images/avatars/budi-teknologi.svg",
      bio: "Insinyur sistem dan konsultan teknologi maritim",
    },
    category: {
      id: "teknologi-maritim",
      name: "Teknologi Maritim",
      color: "bg-purple-500",
    },
    tags: ["IoT", "teknologi", "budidaya", "rumput laut", "inovasi"],
    publishedAt: "2024-01-12",
    readTime: 9,
    featured: false,
    views: 756,
    likes: 43,
  },
  {
    id: 5,
    title: "Resep Sarden Sambal Matah Khas Bali dengan Sentuhan Madura",
    slug: "resep-sarden-sambal-matah-bali-madura",
    excerpt:
      "Perpaduan unik antara sarden kaleng berkualitas dengan sambal matah Bali dan bumbu khas Madura yang menggugah selera.",
    content: `
      <p>Siapa bilang sarden kaleng hanya bisa diolah dengan cara yang itu-itu saja? Kali ini, kita akan membuat kreasi istimewa: Sarden Sambal Matah dengan sentuhan bumbu Madura yang akan memanjakan lidah Anda.</p>
      
      <h2>Bahan-Bahan</h2>
      
      <h3>Bahan Utama:</h3>
      <ul>
        <li>2 kaleng sarden Ibu Laut (425g)</li>
        <li>200g nasi putih hangat</li>
        <li>2 butir telur ayam</li>
        <li>100g kacang panjang, potong 3cm</li>
        <li>50g tauge segar</li>
      </ul>
      
      <h3>Sambal Matah:</h3>
      <ul>
        <li>8 buah cabai rawit merah</li>
        <li>4 buah cabai rawit hijau</li>
        <li>6 siung bawang merah, iris tipis</li>
        <li>4 siung bawang putih, iris tipis</li>
        <li>2 batang serai, ambil bagian putihnya, iris tipis</li>
        <li>4 lembar daun jeruk, buang tulang daun, iris halus</li>
        <li>1 sdt terasi bakar (khas Madura)</li>
        <li>1 sdt garam</li>
        <li>1 sdt gula pasir</li>
        <li>3 sdm minyak kelapa</li>
        <li>2 sdm air jeruk nipis</li>
      </ul>
      
      <h3>Bumbu Pelengkap Madura:</h3>
      <ul>
        <li>1 sdt ketumbar sangrai, tumbuk kasar</li>
        <li>1/2 sdt jinten sangrai, tumbuk kasar</li>
        <li>2 lembar daun salam</li>
        <li>1 ruas lengkuas, memarkan</li>
      </ul>
      
      <h2>Cara Membuat</h2>
      
      <h3>Langkah 1: Persiapan Sambal Matah</h3>
      <ol>
        <li>Iris tipis semua cabai, bawang merah, bawang putih, dan serai</li>
        <li>Campurkan dengan daun jeruk yang sudah diiris halus</li>
        <li>Tambahkan terasi bakar yang sudah dihaluskan</li>
        <li>Beri garam dan gula, aduk rata</li>
        <li>Siram dengan minyak kelapa panas</li>
        <li>Tambahkan air jeruk nipis, aduk hingga tercampur sempurna</li>
        <li>Diamkan 15 menit agar bumbu meresap</li>
      </ol>
      
      <h3>Langkah 2: Mengolah Sarden</h3>
      <ol>
        <li>Buka kaleng sarden, pisahkan ikan dari sausnya</li>
        <li>Panaskan wajan, tumis bumbu pelengkap Madura hingga harum</li>
        <li>Masukkan saus sarden, masak hingga mengental</li>
        <li>Tambahkan potongan ikan sarden, aduk perlahan</li>
        <li>Masak 5 menit dengan api kecil</li>
        <li>Koreksi rasa, angkat dan sisihkan</li>
      </ol>
      
      <h3>Langkah 3: Persiapan Pelengkap</h3>
      <ol>
        <li>Rebus kacang panjang hingga matang tapi masih renyah</li>
        <li>Rebus tauge sebentar, tiriskan</li>
        <li>Goreng telur mata sapi atau orak-arik sesuai selera</li>
      </ol>
      
      <h3>Langkah 4: Penyajian</h3>
      <ol>
        <li>Tata nasi putih hangat di piring</li>
        <li>Letakkan sarden yang sudah diolah di atas nasi</li>
        <li>Tambahkan sambal matah secukupnya</li>
        <li>Lengkapi dengan telur, kacang panjang, dan tauge</li>
        <li>Sajikan selagi hangat</li>
      </ol>
      
      <h2>Tips Memasak</h2>
      
      <h3>Memilih Sarden Berkualitas:</h3>
      <ul>
        <li>Pilih sarden dengan daging ikan yang utuh</li>
        <li>Pastikan kemasan tidak penyok atau berkarat</li>
        <li>Perhatikan tanggal kedaluwarsa</li>
        <li>Sarden Ibu Laut menggunakan ikan lemuru segar berkualitas tinggi</li>
      </ul>
      
      <h3>Membuat Sambal Matah yang Sempurna:</h3>
      <ul>
        <li>Iris bahan-bahan dengan ketebalan yang sama</li>
        <li>Gunakan minyak kelapa untuk aroma yang lebih autentik</li>
        <li>Jangan terlalu lama mengaduk setelah disiram minyak panas</li>
        <li>Tambahkan jeruk nipis di akhir untuk kesegaran</li>
      </ul>
      
      <h3>Sentuhan Madura:</h3>
      <ul>
        <li>Terasi bakar memberikan aroma khas yang mendalam</li>
        <li>Ketumbar dan jinten sangrai menambah kompleksitas rasa</li>
        <li>Lengkuas memberikan aroma segar yang khas</li>
      </ul>
      
      <h2>Variasi Resep</h2>
      
      <h3>Sarden Sambal Matah Pedas:</h3>
      <ul>
        <li>Tambahkan cabai merah keriting untuk rasa lebih pedas</li>
        <li>Gunakan cabai rawit super untuk sensasi terbakar</li>
      </ul>
      
      <h3>Sarden Sambal Matah Manis:</h3>
      <ul>
        <li>Tambahkan gula merah sedikit untuk rasa manis</li>
        <li>Gunakan bawang bombay untuk rasa yang lebih mild</li>
      </ul>
      
      <h3>Sarden Sambal Matah Vegetarian:</h3>
      <ul>
        <li>Ganti terasi dengan pasta udang vegetarian</li>
        <li>Tambahkan jamur tiram untuk tekstur</li>
      </ul>
      
      <h2>Nilai Gizi</h2>
      <p>Satu porsi Sarden Sambal Matah mengandung:</p>
      <ul>
        <li><strong>Kalori:</strong> 450-500 kkal</li>
        <li><strong>Protein:</strong> 25-30g (dari sarden dan telur)</li>
        <li><strong>Lemak Sehat:</strong> Omega-3 dari ikan</li>
        <li><strong>Vitamin D:</strong> Tinggi dari sarden</li>
        <li><strong>Kalsium:</strong> Dari tulang ikan yang halus</li>
        <li><strong>Vitamin C:</strong> Dari sambal matah</li>
      </ul>
      
      <h2>Sejarah dan Budaya</h2>
      
      <h3>Sambal Matah Bali:</h3>
      <p>Sambal matah adalah sambal khas Bali yang tidak dimasak. Nama "matah" berarti mentah dalam bahasa Bali. Sambal ini biasanya disajikan dengan ayam betutu atau ikan bakar.</p>
      
      <h3>Pengaruh Madura:</h3>
      <p>Penambahan terasi dan rempah-rempah sangrai adalah ciri khas masakan Madura yang kaya akan rasa dan aroma.</p>
      
      <h2>Penyimpanan</h2>
      <ul>
        <li><strong>Sambal Matah:</strong> Tahan 2-3 hari di kulkas</li>
        <li><strong>Sarden Olahan:</strong> Tahan 3-4 hari di kulkas</li>
        <li><strong>Tips:</strong> Simpan dalam wadah tertutup rapat</li>
        <li><strong>Pemanasan:</strong> Panaskan sebentar sebelum disajikan</li>
      </ul>
      
      <h2>Rekomendasi Penyajian</h2>
      
      <h3>Untuk Sarapan:</h3>
      <ul>
        <li>Sajikan dengan nasi hangat dan kerupuk</li>
        <li>Tambahkan segelas teh manis hangat</li>
      </ul>
      
      <h3>Untuk Makan Siang:</h3>
      <ul>
        <li>Lengkapi dengan sayur asem atau gado-gado</li>
        <li>Tambahkan es teh atau jus buah segar</li>
      </ul>
      
      <h3>Untuk Makan Malam:</h3>
      <ul>
        <li>Sajikan dengan lalapan segar</li>
        <li>Tambahkan sup hangat sebagai pelengkap</li>
      </ul>
      
      <p>Resep Sarden Sambal Matah ini membuktikan bahwa makanan kaleng pun bisa diolah menjadi hidangan istimewa. Dengan kreativitas dan bahan-bahan berkualitas dari Ibu Laut, Anda bisa menciptakan cita rasa nusantara yang autentik di rumah.</p>
      
      <blockquote>
        "Masakan terbaik adalah yang dibuat dengan cinta dan bahan-bahan berkualitas. Sarden Ibu Laut memberikan fondasi yang sempurna untuk kreasi kuliner Anda." - Chef Maya Sari
      </blockquote>
    `,
    image: "/images/blog/resep-sarden.svg",
    author: {
      name: "Chef Maya Sari",
      avatar: "/images/avatars/chef-maya-sari.svg",
      bio: "Chef profesional spesialis masakan nusantara dan seafood",
    },
    category: {
      id: "resep-masakan",
      name: "Resep Masakan",
      color: "bg-red-500",
    },
    tags: ["resep", "sarden", "sambal matah", "masakan nusantara", "seafood"],
    publishedAt: "2024-01-10",
    readTime: 10,
    featured: false,
    views: 1120,
    likes: 78,
  },
  {
    id: 6,
    title: "Indonesia Raih Penghargaan Internasional untuk Program Konservasi Laut",
    slug: "indonesia-penghargaan-konservasi-laut-internasional",
    excerpt:
      "Pemerintah Indonesia meraih pengakuan dunia atas komitmennya dalam melestarikan ekosistem laut dan memberdayakan masyarakat pesisir.",
    content: `
      <p>Jakarta - Indonesia kembali menorehkan prestasi membanggakan di kancah internasional. Pada Ocean Conservation Summit 2024 yang diselenggarakan di Monaco, Indonesia meraih penghargaan "Outstanding Marine Conservation Leadership Award" atas dedikasi luar biasa dalam melestarikan ekosistem laut.</p>
      
      <h2>Penghargaan Bergengsi</h2>
      <p>Penghargaan yang diberikan oleh International Marine Conservation Alliance ini mengakui upaya komprehensif Indonesia dalam:</p>
      <ul>
        <li>Memperluas kawasan konservasi laut hingga 23.14 juta hektar</li>
        <li>Mengurangi sampah plastik laut sebesar 40% dalam 3 tahun terakhir</li>
        <li>Memberdayakan 2.5 juta nelayan melalui program berkelanjutan</li>
        <li>Memulihkan 150,000 hektar terumbu karang yang rusak</li>
      </ul>
      
      <h2>Program-Program Unggulan</h2>
      
      <h3>1. Kawasan Konservasi Laut Nasional</h3>
      <p>Indonesia telah menetapkan 20 kawasan konservasi laut baru, termasuk:</p>
      <ul>
        <li><strong>Taman Nasional Laut Sawu:</strong> 3.5 juta hektar</li>
        <li><strong>Suaka Alam Perairan Natuna:</strong> 2.8 juta hektar</li>
        <li><strong>Cagar Alam Laut Banda:</strong> 1.2 juta hektar</li>
      </ul>
      
      <h3>2. Program Blue Economy</h3>
      <p>Inisiatif ekonomi biru yang mengintegrasikan:</p>
      <ul>
        <li>Budidaya laut berkelanjutan</li>
        <li>Ekowisata bahari</li>
        <li>Industri bioteknologi kelautan</li>
        <li>Energi terbarukan dari laut</li>
      </ul>
      
      <h3>3. Gerakan Bersih Pantai Nasional</h3>
      <p>Program yang melibatkan seluruh lapisan masyarakat:</p>
      <ul>
        <li>1000 komunitas pesisir aktif</li>
        <li>500 ton sampah plastik dikumpulkan per bulan</li>
        <li>200 bank sampah pesisir beroperasi</li>
        <li>50 pabrik daur ulang plastik laut</li>
      </ul>
      
      <h2>Dampak Positif yang Terukur</h2>
      
      <h3>Lingkungan:</h3>
      <ul>
        <li><strong>Populasi Ikan:</strong> Meningkat 35% di kawasan konservasi</li>
        <li><strong>Terumbu Karang:</strong> 60% menunjukkan tanda-tanda pemulihan</li>
        <li><strong>Kualitas Air Laut:</strong> Membaik di 80% lokasi monitoring</li>
        <li><strong>Biodiversitas:</strong> 15 spesies baru ditemukan</li>
      </ul>
      
      <h3>Ekonomi:</h3>
      <ul>
        <li><strong>Pendapatan Nelayan:</strong> Meningkat rata-rata 45%</li>
        <li><strong>Wisata Bahari:</strong> Kontribusi $2.3 miliar ke PDB</li>
        <li><strong>Ekspor Produk Laut:</strong> Naik 28% dengan sertifikasi berkelanjutan</li>
        <li><strong>Lapangan Kerja:</strong> 500,000 pekerjaan hijau baru</li>
      </ul>
      
      <h3>Sosial:</h3>
      <ul>
        <li><strong>Edukasi:</strong> 10 juta siswa mengikuti program literasi laut</li>
        <li><strong>Kesehatan:</strong> Penurunan penyakit akibat polusi laut 30%</li>
        <li><strong>Pemberdayaan Perempuan:</strong> 40% peserta program adalah perempuan</li>
      </ul>
      
      <h2>Peran Teknologi</h2>
      
      <h3>Sistem Monitoring Digital:</h3>
      <ul>
        <li><strong>Satelit:</strong> Pemantauan real-time kawasan konservasi</li>
        <li><strong>Drone:</strong> Patroli anti-illegal fishing</li>
        <li><strong>IoT Sensors:</strong> Monitoring kualitas air otomatis</li>
        <li><strong>AI Analytics:</strong> Prediksi perubahan ekosistem</li>
      </ul>
      
      <h3>Platform Digital:</h3>
      <ul>
        <li><strong>Marine Conservation App:</strong> Laporan masyarakat</li>
        <li><strong>Fisher Connect:</strong> Platform nelayan berkelanjutan</li>
        <li><strong>Ocean Data Portal:</strong> Database terbuka untuk peneliti</li>
      </ul>
      
      <h2>Kemitraan Strategis</h2>
      
      <h3>Internasional:</h3>
      <ul>
        <li><strong>WWF:</strong> Program konservasi terumbu karang</li>
        <li><strong>The Nature Conservancy:</strong> Restorasi mangrove</li>
        <li><strong>Ocean Conservancy:</strong> Pengurangan sampah plastik</li>
        <li><strong>Blue Marine Foundation:</strong> Kawasan perlindungan laut</li>
      </ul>
      
      <h3>Nasional:</h3>
      <ul>
        <li><strong>Universitas:</strong> 25 institusi penelitian terlibat</li>
        <li><strong>Swasta:</strong> 100+ perusahaan berkomitmen</li>
        <li><strong>NGO:</strong> 200 organisasi masyarakat sipil</li>
        <li><strong>Media:</strong> Kampanye kesadaran massal</li>
      </ul>
      
      <h2>Tantangan yang Dihadapi</h2>
      
      <h3>Teknis:</h3>
      <ul>
        <li>Luasnya wilayah laut Indonesia (5.8 juta km²)</li>
        <li>Keterbatasan sumber daya manusia terlatih</li>
        <li>Infrastruktur monitoring yang belum merata</li>
        <li>Koordinasi antar daerah yang kompleks</li>
      </ul>
      
      <h3>Sosial-Ekonomi:</h3>
      <ul>
        <li>Resistensi dari praktik penangkapan tradisional</li>
        <li>Kebutuhan alternatif mata pencaharian</li>
        <li>Edukasi masyarakat yang berkelanjutan</li>
        <li>Penegakan hukum yang konsisten</li>
      </ul>
      
      <h2>Rencana ke Depan</h2>
      
      <h3>Target 2025:</h3>
      <ul>
        <li><strong>Kawasan Konservasi:</strong> 30 juta hektar</li>
        <li><strong>Sampah Plastik:</strong> Pengurangan 70%</li>
        <li><strong>Nelayan Berkelanjutan:</strong> 5 juta orang</li>
        <li><strong>Terumbu Karang:</strong> Pemulihan 80%</li>
      </ul>
      
      <h3>Inovasi Baru:</h3>
      <ul>
        <li><strong>Blue Carbon Credits:</strong> Perdagangan karbon biru</li>
        <li><strong>Marine Biotechnology:</strong> Industri bioteknologi laut</li>
        <li><strong>Ocean Renewable Energy:</strong> Energi gelombang dan arus</li>
        <li><strong>Smart Aquaculture:</strong> Budidaya laut pintar</li>
      </ul>
      
      <h2>Peran Sektor Swasta</h2>
      
      <h3>Ibu Laut sebagai Pionir:</h3>
      <p>Platform Ibu Laut menjadi contoh bagaimana sektor swasta dapat berkontribusi:</p>
      <ul>
        <li>Menerapkan standar penangkapan berkelanjutan</li>
        <li>Memberdayakan nelayan lokal dengan teknologi</li>
        <li>Edukasi konsumen tentang produk ramah lingkungan</li>
        <li>Alokasi keuntungan untuk program konservasi</li>
      </ul>
      
      <h3>Komitmen Industri:</h3>
      <ul>
        <li><strong>Perikanan:</strong> 100% sertifikasi berkelanjutan</li>
        <li><strong>Pariwisata:</strong> Eco-tourism certification</li>
        <li><strong>Shipping:</strong> Pengurangan emisi 50%</li>
        <li><strong>Plastik:</strong> 100% recyclable packaging</li>
      </ul>
      
      <h2>Pengakuan Internasional Lainnya</h2>
      
      <h3>Penghargaan Sebelumnya:</h3>
      <ul>
        <li><strong>2023:</strong> UN Ocean Hero Award</li>
        <li><strong>2022:</strong> Global Blue Economy Excellence</li>
        <li><strong>2021:</strong> Marine Conservation Innovation Prize</li>
        <li><strong>2020:</strong> Sustainable Fisheries Leadership Award</li>
      </ul>
      
      <h2>Dampak Global</h2>
      <p>Keberhasilan Indonesia menjadi inspirasi bagi negara-negara lain:</p>
      <ul>
        <li><strong>ASEAN:</strong> Adopsi model konservasi Indonesia</li>
        <li><strong>Pacific Islands:</strong> Kerjasama program blue economy</li>
        <li><strong>Africa:</strong> Transfer teknologi monitoring laut</li>
        <li><strong>Latin America:</strong> Pertukaran best practices</li>
      </ul>
      
      <h2>Pesan dari Penerima Penghargaan</h2>
      <blockquote>
        "Penghargaan ini bukan hanya milik pemerintah, tetapi milik seluruh rakyat Indonesia yang telah bersama-sama menjaga laut kita. Laut adalah masa depan Indonesia, dan kita semua adalah penjaganya." - Menteri Kelautan dan Perikanan RI
      </blockquote>
      
      <blockquote>
        "Sebagai platform yang menghubungkan hasil laut dengan masyarakat, Ibu Laut bangga menjadi bagian dari gerakan konservasi laut Indonesia. Setiap produk yang kita jual adalah komitmen terhadap kelestarian laut." - CEO Ibu Laut
      </blockquote>
      
      <h2>Ajakan untuk Berpartisipasi</h2>
      <p>Masyarakat dapat berkontribusi melalui:</p>
      <ul>
        <li><strong>Konsumsi Berkelanjutan:</strong> Pilih produk laut bersertifikat</li>
        <li><strong>Reduce Plastic:</strong> Kurangi penggunaan plastik sekali pakai</li>
        <li><strong>Beach Clean-up:</strong> Ikut kegiatan bersih pantai</li>
        <li><strong>Edukasi:</strong> Bagikan informasi konservasi laut</li>
        <li><strong>Dukungan:</strong> Dukung bisnis ramah lingkungan</li>
      </ul>
      
      <p>Penghargaan internasional ini membuktikan bahwa Indonesia mampu menjadi pemimpin dalam konservasi laut global. Dengan dukungan semua pihak, Indonesia akan terus menjadi contoh bagi dunia dalam menjaga kelestarian laut untuk generasi mendatang.</p>
    `,
    image: "/images/blog/penghargaan.svg",
    author: {
      name: "Tim Redaksi Maritim",
      avatar: "/images/avatars/tim-redaksi.svg",
      bio: "Tim jurnalis spesialis berita kelautan dan perikanan Indonesia",
    },
    category: {
      id: "berita-maritim",
      name: "Berita Maritim",
      color: "bg-indigo-500",
    },
    tags: ["berita", "penghargaan", "konservasi laut", "indonesia", "internasional"],
    publishedAt: "2024-01-08",
    readTime: 12,
    featured: false,
    views: 2100,
    likes: 156,
  },
]
