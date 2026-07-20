export interface Product {
  id: number
  name: string
  category: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  rating: number
  reviews: number
  sold: number
  seller: Seller
  description: string
  specifications: Record<string, string>
  isNew?: boolean
  discount?: number
  stock: number
  weight: string
  origin: string
}

export interface Seller {
  id: number
  name: string
  location: string
  rating: number
  products: number
  joined: string
  avatar?: string
  description?: string
  verified: boolean
}

export interface Category {
  id: string
  name: string
  description: string
  image: string
  productCount: number
  featured: boolean
}

export interface Review {
  id: number
  productId: number
  user: string
  rating: number
  date: string
  comment: string
  helpful: number
  images?: string[]
}

export const categories: Category[] = [
  {
    id: "ikan-asin",
    name: "Ikan Asin",
    description: "Berbagai jenis ikan asin berkualitas tinggi dari perairan Madura",
    image: "/images/categories/ikan-asin.svg",
    productCount: 45,
    featured: true,
  },
  {
    id: "kerupuk",
    name: "Kerupuk",
    description: "Kerupuk ikan dan udang renyah dengan cita rasa autentik",
    image: "/images/categories/kerupuk.svg",
    productCount: 32,
    featured: true,
  },
  {
    id: "terasi",
    name: "Terasi",
    description: "Terasi udang premium dengan aroma dan rasa yang khas",
    image: "/images/categories/terasi.svg",
    productCount: 18,
    featured: true,
  },
  {
    id: "abon",
    name: "Abon Ikan",
    description: "Abon ikan dengan berbagai varian rasa yang lezat",
    image: "/images/categories/abon.svg",
    productCount: 24,
    featured: false,
  },
  {
    id: "petis",
    name: "Petis",
    description: "Petis udang dan ikan dengan rasa manis gurih yang menggugah selera",
    image: "/images/categories/petis.svg",
    productCount: 15,
    featured: false,
  },
  {
    id: "olahan-laut",
    name: "Olahan Laut Lainnya",
    description: "Berbagai produk olahan laut unik khas Madura",
    image: "/images/categories/olahan-laut.svg",
    productCount: 28,
    featured: false,
  },
]

export const sellers: Seller[] = [
  {
    id: 1,
    name: "Pak Hasan",
    location: "Sampang, Madura",
    rating: 4.9,
    products: 45,
    joined: "2020",
    verified: true,
    description: "Nelayan berpengalaman 25 tahun dengan spesialisasi ikan asin berkualitas premium",
  },
  {
    id: 2,
    name: "Bu Siti",
    location: "Bangkalan, Madura",
    rating: 4.8,
    products: 32,
    joined: "2019",
    verified: true,
    description: "Pengrajin kerupuk turun temurun dengan resep rahasia keluarga",
  },
  {
    id: 3,
    name: "Pak Joko",
    location: "Pamekasan, Madura",
    rating: 4.7,
    products: 28,
    joined: "2021",
    verified: true,
    description: "Spesialis terasi dan petis dengan proses pembuatan tradisional",
  },
  {
    id: 4,
    name: "Bu Fatimah",
    location: "Sumenep, Madura",
    rating: 4.6,
    products: 38,
    joined: "2020",
    verified: true,
    description: "Ahli pembuat abon ikan dengan berbagai varian rasa inovatif",
  },
  {
    id: 5,
    name: "Pak Ahmad",
    location: "Sampang, Madura",
    rating: 4.5,
    products: 22,
    joined: "2022",
    verified: false,
    description: "Nelayan muda dengan semangat melestarikan tradisi pengolahan ikan",
  },
  {
    id: 6,
    name: "Bu Aminah",
    location: "Bangkalan, Madura",
    rating: 4.8,
    products: 35,
    joined: "2018",
    verified: true,
    description: "Pengusaha kerupuk dengan jaringan distribusi luas di Jawa Timur",
  },
]

export const products: Product[] = [
  {
    id: 1,
    name: "Ikan Asin Jambal Roti Premium",
    category: "ikan-asin",
    price: 45000,
    originalPrice: 55000,
    image: "/images/categories/ikan-asin.svg",
    images: [
      "/images/products/data-ikan-asin-1.svg",
      "/images/products/data-ikan-asin-2.svg",
      "/images/products/data-ikan-asin-3.svg",
      "/images/products/data-ikan-asin-4.svg",
    ],
    rating: 4.8,
    reviews: 124,
    sold: 500,
    seller: sellers[0],
    description:
      "Ikan jambal roti kualitas premium yang dikeringkan dengan metode tradisional turun temurun. Dipilih dari ikan segar terbaik dan diproses dengan standar kebersihan tinggi. Memiliki rasa gurih yang khas dan tekstur yang pas, cocok untuk berbagai olahan masakan.",
    specifications: {
      Berat: "500 gram",
      "Jenis Ikan": "Jambal Roti",
      "Metode Pengeringan": "Tradisional",
      "Masa Simpan": "6 bulan",
      Kemasan: "Plastik vakum",
    },
    isNew: true,
    discount: 18,
    stock: 25,
    weight: "500g",
    origin: "Sampang, Madura",
  },
  {
    id: 2,
    name: "Kerupuk Ikan Tenggiri Asli",
    category: "kerupuk",
    price: 25000,
    image: "/images/categories/kerupuk.svg",
    images: [
      "/images/products/data-kerupuk-1.svg",
      "/images/products/data-kerupuk-2.svg",
      "/images/products/data-kerupuk-3.svg",
    ],
    rating: 4.9,
    reviews: 89,
    sold: 320,
    seller: sellers[1],
    description:
      "Kerupuk ikan tenggiri renyah dan gurih, tanpa pengawet. Dibuat dari ikan tenggiri segar pilihan dengan resep turun temurun. Tekstur renyah dan rasa ikan yang kuat membuatnya cocok sebagai camilan atau pelengkap makanan.",
    specifications: {
      Berat: "250 gram",
      "Jenis Ikan": "Tenggiri",
      "Bahan Utama": "Ikan tenggiri, tepung tapioka",
      "Masa Simpan": "3 bulan",
      Kemasan: "Plastik kedap udara",
    },
    stock: 40,
    weight: "250g",
    origin: "Bangkalan, Madura",
  },
  {
    id: 3,
    name: "Terasi Udang Premium",
    category: "terasi",
    price: 35000,
    image: "/images/categories/terasi.svg",
    images: [
      "/images/products/data-terasi-1.svg",
      "/images/products/data-terasi-2.svg",
      "/images/products/data-terasi-3.svg",
    ],
    rating: 4.7,
    reviews: 156,
    sold: 280,
    seller: sellers[2],
    description:
      "Terasi udang berkualitas tinggi dengan aroma khas yang menggugah selera. Dibuat dari udang rebon segar yang difermentasi dengan teknik tradisional. Cocok untuk berbagai masakan Indonesia dan memberikan cita rasa umami yang kuat.",
    specifications: {
      Berat: "200 gram",
      "Bahan Utama": "Udang rebon",
      Proses: "Fermentasi tradisional",
      "Masa Simpan": "12 bulan",
      Kemasan: "Plastik vakum",
    },
    stock: 30,
    weight: "200g",
    origin: "Pamekasan, Madura",
  },
  {
    id: 4,
    name: "Abon Ikan Tuna Pedas",
    category: "abon",
    price: 42000,
    image: "/images/categories/abon.svg",
    images: [
      "/images/products/data-abon-1.svg",
      "/images/products/data-abon-2.svg",
      "/images/products/data-abon-3.svg",
    ],
    rating: 4.6,
    reviews: 73,
    sold: 180,
    seller: sellers[3],
    description:
      "Abon ikan tuna dengan bumbu pedas khas Madura, cocok untuk lauk. Dibuat dari ikan tuna segar yang diolah dengan bumbu rempah pilihan. Tekstur halus dan rasa pedas yang pas membuatnya cocok untuk berbagai hidangan.",
    specifications: {
      Berat: "150 gram",
      "Jenis Ikan": "Tuna",
      "Level Pedas": "Sedang",
      "Masa Simpan": "4 bulan",
      Kemasan: "Toples plastik",
    },
    stock: 35,
    weight: "150g",
    origin: "Sumenep, Madura",
  },
  {
    id: 5,
    name: "Ikan Asin Sepat Siam",
    category: "ikan-asin",
    price: 28000,
    image: "/images/categories/ikan-asin.svg",
    images: [
      "/images/products/data-ikan-asin-1.svg",
      "/images/products/data-ikan-asin-2.svg",
      "/images/products/data-ikan-asin-3.svg",
    ],
    rating: 4.5,
    reviews: 92,
    sold: 220,
    seller: sellers[4],
    description:
      "Ikan sepat siam asin dengan rasa gurih dan tekstur yang pas. Diproses dengan metode pengeringan alami menggunakan sinar matahari. Cocok untuk berbagai olahan masakan tradisional Indonesia.",
    specifications: {
      Berat: "400 gram",
      "Jenis Ikan": "Sepat Siam",
      "Metode Pengeringan": "Sinar matahari",
      "Masa Simpan": "5 bulan",
      Kemasan: "Plastik vakum",
    },
    stock: 20,
    weight: "400g",
    origin: "Sampang, Madura",
  },
  {
    id: 6,
    name: "Kerupuk Udang Jumbo",
    category: "kerupuk",
    price: 32000,
    image: "/images/categories/kerupuk.svg",
    images: [
      "/images/products/data-kerupuk-1.svg",
      "/images/products/data-kerupuk-2.svg",
      "/images/products/data-kerupuk-3.svg",
    ],
    rating: 4.8,
    reviews: 67,
    sold: 150,
    seller: sellers[5],
    description:
      "Kerupuk udang jumbo dengan rasa udang yang kuat dan tekstur renyah. Dibuat dari udang segar pilihan dengan ukuran jumbo. Proses pembuatan menggunakan teknik tradisional untuk menghasilkan kerupuk berkualitas tinggi.",
    specifications: {
      Berat: "300 gram",
      "Jenis Udang": "Udang jumbo",
      Ukuran: "Besar",
      "Masa Simpan": "4 bulan",
      Kemasan: "Plastik kedap udara",
    },
    stock: 25,
    weight: "300g",
    origin: "Bangkalan, Madura",
  },
  {
    id: 7,
    name: "Petis Udang Kental",
    category: "petis",
    price: 18000,
    image: "/images/categories/petis.svg",
    images: ["/images/products/data-petis-1.svg", "/images/products/data-petis-2.svg"],
    rating: 4.4,
    reviews: 45,
    sold: 95,
    seller: sellers[2],
    description:
      "Petis udang kental dengan rasa manis gurih, cocok untuk rujak. Dibuat dari sari udang yang dimasak hingga mengental dengan tambahan gula aren. Memberikan cita rasa manis gurih yang khas pada berbagai hidangan.",
    specifications: {
      Berat: "250 gram",
      "Bahan Utama": "Sari udang, gula aren",
      Konsistensi: "Kental",
      "Masa Simpan": "8 bulan",
      Kemasan: "Botol plastik",
    },
    stock: 45,
    weight: "250g",
    origin: "Pamekasan, Madura",
  },
  {
    id: 8,
    name: "Ikan Teri Medan Krispi",
    category: "ikan-asin",
    price: 38000,
    image: "/images/categories/ikan-asin.svg",
    images: [
      "/images/products/data-ikan-asin-1.svg",
      "/images/products/data-ikan-asin-2.svg",
      "/images/products/data-ikan-asin-3.svg",
    ],
    rating: 4.7,
    reviews: 108,
    sold: 340,
    seller: sellers[3],
    description:
      "Ikan teri medan yang digoreng krispi, siap santap. Ikan teri pilihan yang sudah digoreng dengan minyak berkualitas hingga krispi. Cocok sebagai camilan atau lauk pendamping nasi.",
    specifications: {
      Berat: "200 gram",
      "Jenis Ikan": "Teri Medan",
      Kondisi: "Siap santap",
      "Masa Simpan": "2 bulan",
      Kemasan: "Plastik kedap udara",
    },
    stock: 30,
    weight: "200g",
    origin: "Sumenep, Madura",
  },
  {
    id: 9,
    name: "Abon Ikan Cakalang Original",
    category: "abon",
    price: 48000,
    image: "/images/categories/abon.svg",
    images: [
      "/images/products/data-abon-1.svg",
      "/images/products/data-abon-2.svg",
      "/images/products/data-abon-3.svg",
    ],
    rating: 4.9,
    reviews: 134,
    sold: 260,
    seller: sellers[3],
    description:
      "Abon ikan cakalang dengan rasa original yang gurih. Dibuat dari ikan cakalang segar yang diolah dengan bumbu minimal untuk mempertahankan rasa ikan yang alami. Tekstur halus dan rasa yang gurih.",
    specifications: {
      Berat: "180 gram",
      "Jenis Ikan": "Cakalang",
      Varian: "Original",
      "Masa Simpan": "5 bulan",
      Kemasan: "Toples plastik",
    },
    stock: 28,
    weight: "180g",
    origin: "Sumenep, Madura",
  },
  {
    id: 10,
    name: "Kerupuk Ikan Patin Spesial",
    category: "kerupuk",
    price: 29000,
    image: "/images/categories/kerupuk.svg",
    images: [
      "/images/products/data-kerupuk-1.svg",
      "/images/products/data-kerupuk-2.svg",
      "/images/products/data-kerupuk-3.svg",
    ],
    rating: 4.6,
    reviews: 78,
    sold: 190,
    seller: sellers[1],
    description:
      "Kerupuk ikan patin spesial dengan tekstur yang unik. Dibuat dari ikan patin segar dengan teknik khusus yang menghasilkan kerupuk dengan tekstur yang berbeda dari kerupuk biasa. Rasa ikan yang kuat dan tekstur yang renyah.",
    specifications: {
      Berat: "275 gram",
      "Jenis Ikan": "Patin",
      "Teknik Khusus": "Fermentasi singkat",
      "Masa Simpan": "3 bulan",
      Kemasan: "Plastik kedap udara",
    },
    stock: 22,
    weight: "275g",
    origin: "Bangkalan, Madura",
  },
  {
    id: 11,
    name: "Terasi Ikan Teri Halus",
    category: "terasi",
    price: 22000,
    image: "/images/categories/terasi.svg",
    images: ["/images/products/data-terasi-2.svg", "/images/products/data-terasi-3.svg"],
    rating: 4.3,
    reviews: 56,
    sold: 120,
    seller: sellers[2],
    description:
      "Terasi ikan teri dengan tekstur halus dan aroma yang tidak terlalu menyengat. Cocok untuk yang baru mencoba terasi atau yang tidak suka aroma terlalu kuat. Memberikan rasa umami yang lembut pada masakan.",
    specifications: {
      Berat: "150 gram",
      "Bahan Utama": "Ikan teri",
      Tekstur: "Halus",
      "Masa Simpan": "10 bulan",
      Kemasan: "Plastik vakum",
    },
    stock: 38,
    weight: "150g",
    origin: "Pamekasan, Madura",
  },
  {
    id: 12,
    name: "Petis Ikan Khas Madura",
    category: "petis",
    price: 24000,
    image: "/images/categories/petis.svg",
    images: [
      "/images/products/data-petis-1.svg",
      "/images/products/data-petis-2.svg",
      "/images/products/data-petis-3.svg",
    ],
    rating: 4.5,
    reviews: 89,
    sold: 165,
    seller: sellers[2],
    description:
      "Petis ikan dengan resep khas Madura yang turun temurun. Dibuat dari berbagai jenis ikan dengan proses pemasakan yang lama hingga menghasilkan petis dengan rasa yang kompleks dan kaya.",
    specifications: {
      Berat: "300 gram",
      "Bahan Utama": "Campuran ikan",
      Resep: "Khas Madura",
      "Masa Simpan": "9 bulan",
      Kemasan: "Botol plastik",
    },
    stock: 32,
    weight: "300g",
    origin: "Pamekasan, Madura",
  },
]

export const reviews: Review[] = [
  {
    id: 1,
    productId: 1,
    user: "Sari W.",
    rating: 5,
    date: "2 hari lalu",
    comment: "Ikan asinnya enak banget! Gurih dan tidak terlalu asin. Packing juga rapi.",
    helpful: 12,
  },
  {
    id: 2,
    productId: 1,
    user: "Budi S.",
    rating: 4,
    date: "1 minggu lalu",
    comment: "Kualitas bagus sesuai harga. Pengiriman cepat. Akan order lagi.",
    helpful: 8,
  },
  {
    id: 3,
    productId: 1,
    user: "Maya R.",
    rating: 5,
    date: "2 minggu lalu",
    comment: "Rasanya autentik seperti ikan asin buatan nenek. Sangat puas!",
    helpful: 15,
  },
  {
    id: 4,
    productId: 2,
    user: "Andi P.",
    rating: 5,
    date: "3 hari lalu",
    comment: "Kerupuknya renyah banget dan rasa ikannya kuat. Recommended!",
    helpful: 9,
  },
  {
    id: 5,
    productId: 2,
    user: "Lina K.",
    rating: 4,
    date: "1 minggu lalu",
    comment: "Enak, tapi agak mahal. Overall worth it sih.",
    helpful: 5,
  },
  {
    id: 6,
    productId: 3,
    user: "Joko M.",
    rating: 5,
    date: "4 hari lalu",
    comment: "Terasi terbaik yang pernah saya beli online. Aromanya pas banget.",
    helpful: 18,
  },
]

export const teamMembers = [
  {
    name: "Budi Santoso",
    position: "Founder & CEO",
    image: "/images/avatars/budi-santoso.svg",
    description: "Mantan eksekutif teknologi yang berdedikasi untuk memberdayakan nelayan Madura",
  },
  {
    name: "Siti Nurhaliza",
    position: "Head of Operations",
    image: "/images/avatars/siti-nurhaliza.svg",
    description: "Ahli supply chain dengan pengalaman 10 tahun di industri makanan",
  },
  {
    name: "Ahmad Fauzi",
    position: "Community Manager",
    image: "/images/avatars/ahmad-fauzi.svg",
    description: "Putra asli Madura yang memahami budaya dan tradisi lokal",
  },
  {
    name: "Maya Sari",
    position: "Head of Marketing",
    image: "/images/avatars/maya-sari.svg",
    description: "Spesialis digital marketing dengan fokus pada produk lokal Indonesia",
  },
]

export const companyStats = [
  { label: "Produk Tersedia", value: "500+", icon: "📦" },
  { label: "Mitra Nelayan", value: "100+", icon: "🎣" },
  { label: "Pelanggan Aktif", value: "10K+", icon: "👥" },
  { label: "Kota Terjangkau", value: "50+", icon: "🏙️" },
]

export const milestones = [
  {
    year: "2020",
    title: "Pendirian Ibu Laut",
    description: "Dimulai sebagai platform kecil untuk membantu nelayan lokal Madura",
  },
  {
    year: "2021",
    title: "Ekspansi Produk",
    description: "Menambah kategori produk dan bermitra dengan 50+ nelayan",
  },
  {
    year: "2022",
    title: "Jangkauan Nasional",
    description: "Melayani pengiriman ke seluruh Indonesia dengan 5000+ pelanggan",
  },
  {
    year: "2023",
    title: "Sertifikasi Kualitas",
    description: "Mendapat sertifikasi HACCP dan halal untuk semua produk",
  },
  {
    year: "2024",
    title: "Platform Digital Terdepan",
    description: "Menjadi marketplace terbesar untuk produk laut Madura",
  },
]
