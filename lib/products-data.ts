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
  description: string
  benefits: string[]
  ingredients: string[]
  weight: string
  isHalal: boolean
  isOrganic: boolean
  isSustainable: boolean
  stock: number
  featured: boolean
}

export interface Transaction {
  id: string
  date: string
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  items: Array<{
    product: Product
    quantity: number
    price: number
  }>
  total: number
  shippingCost: number
  paymentMethod: string
  shippingAddress: {
    name: string
    phone: string
    address: string
    city: string
    postalCode: string
  }
  trackingNumber?: string
  estimatedDelivery?: string
}

export const productCategories = [
  {
    id: "abon-ikan",
    name: "Abon Ikan Laut",
    description: "Abon ikan berkualitas tinggi dari hasil tangkapan lokal",
    image: "/images/categories/abon-ikan.svg",
  },
  {
    id: "sarden",
    name: "Sarden Kaleng",
    description: "Sarden segar dalam kemasan kaleng higienis",
    image: "/images/categories/sarden.svg",
  },
  {
    id: "sambal-cumi",
    name: "Sambal Cumi",
    description: "Sambal cumi pedas dengan rasa autentik Madura",
    image: "/images/categories/sambal-cumi.svg",
  },
  {
    id: "garam-herbal",
    name: "Garam Herbal",
    description: "Garam laut alami dengan campuran herbal pilihan",
    image: "/images/categories/garam-herbal.svg",
  },
  {
    id: "agar-agar",
    name: "Agar-Agar Rumput Laut",
    description: "Agar-agar alami dari rumput laut berkualitas",
    image: "/images/categories/agar-agar.svg",
  },
  {
    id: "sea-salt-scrub",
    name: "Sea Salt Scrub",
    description: "Scrub alami untuk perawatan kulit dari garam laut",
    image: "/images/categories/sea-salt-scrub.svg",
  },
  {
    id: "dodol",
    name: "Dodol Rumput Laut",
    description: "Dodol manis dengan kandungan rumput laut",
    image: "/images/categories/dodol.svg",
  },
  {
    id: "nori",
    name: "Nori Ibu Laut",
    description: "Nori berkualitas premium untuk berbagai kebutuhan",
    image: "/images/categories/nori.svg",
  },
]

export const products: Product[] = [
  {
    id: 1,
    name: "Abon Ikan Tuna Premium",
    category: "abon-ikan",
    price: 45000,
    originalPrice: 55000,
    image: "/images/categories/abon-ikan.svg",
    images: [
      "/images/products/abon-ikan-1.svg",
      "/images/products/abon-ikan-2.svg",
      "/images/products/abon-ikan-3.svg",
    ],
    rating: 4.8,
    reviews: 124,
    sold: 500,
    description:
      "Abon ikan tuna premium yang dibuat dari ikan tuna segar pilihan nelayan lokal Madura. Diproses dengan teknologi modern namun tetap mempertahankan cita rasa tradisional.",
    benefits: [
      "Tinggi protein dan omega-3",
      "Bebas pengawet buatan",
      "Mendukung ekonomi nelayan lokal",
      "Kemasan higienis dan tahan lama",
    ],
    ingredients: ["Ikan Tuna Segar", "Garam Laut", "Rempah Tradisional", "Minyak Kelapa"],
    weight: "150g",
    isHalal: true,
    isOrganic: true,
    isSustainable: true,
    stock: 25,
    featured: true,
  },
  {
    id: 2,
    name: "Sarden Kaleng Ikan Lemuru",
    category: "sarden",
    price: 28000,
    image: "/images/categories/sarden.svg",
    images: [
      "/images/products/sarden-1.svg",
      "/images/products/sarden-2.svg",
      "/images/products/sarden-3.svg",
    ],
    rating: 4.7,
    reviews: 89,
    sold: 320,
    description:
      "Sarden kaleng dari ikan lemuru segar yang kaya nutrisi. Diproses dengan standar internasional untuk menjaga kualitas dan kesegaran.",
    benefits: ["Sumber protein tinggi", "Kaya akan vitamin D", "Praktis dan siap konsumsi", "Kemasan ramah lingkungan"],
    ingredients: ["Ikan Lemuru", "Minyak Nabati", "Garam", "Tomat"],
    weight: "425g",
    isHalal: true,
    isOrganic: false,
    isSustainable: true,
    stock: 40,
    featured: true,
  },
  {
    id: 3,
    name: "Sambal Cumi Pedas Manis",
    category: "sambal-cumi",
    price: 35000,
    image: "/images/categories/sambal-cumi.svg",
    images: [
      "/images/products/sambal-cumi-1.svg",
      "/images/products/sambal-cumi-2.svg",
      "/images/products/sambal-cumi-3.svg",
    ],
    rating: 4.9,
    reviews: 156,
    sold: 280,
    description:
      "Sambal cumi dengan perpaduan rasa pedas dan manis yang khas. Dibuat dari cumi segar dan cabai pilihan dengan resep turun temurun.",
    benefits: ["Rasa autentik Madura", "Tanpa MSG", "Cumi segar berkualitas", "Cocok untuk berbagai hidangan"],
    ingredients: ["Cumi Segar", "Cabai Merah", "Gula Aren", "Bawang", "Rempah Tradisional"],
    weight: "200g",
    isHalal: true,
    isOrganic: true,
    isSustainable: true,
    stock: 30,
    featured: true,
  },
  {
    id: 4,
    name: "Garam Herbal Kunyit",
    category: "garam-herbal",
    price: 22000,
    image: "/images/categories/garam-herbal.svg",
    images: [
      "/images/products/garam-herbal-1.svg",
      "/images/products/garam-herbal-2.svg",
      "/images/products/garam-herbal-3.svg",
    ],
    rating: 4.6,
    reviews: 73,
    sold: 180,
    description:
      "Garam laut alami yang diperkaya dengan kunyit untuk memberikan manfaat kesehatan tambahan. Diproses secara tradisional tanpa bahan kimia.",
    benefits: ["Antioksidan alami dari kunyit", "Garam laut murni", "Mendukung sistem imun", "Bebas bahan kimia"],
    ingredients: ["Garam Laut", "Kunyit Organik", "Jahe", "Temulawak"],
    weight: "250g",
    isHalal: true,
    isOrganic: true,
    isSustainable: true,
    stock: 35,
    featured: false,
  },
  {
    id: 5,
    name: "Agar-Agar Rumput Laut Alami",
    category: "agar-agar",
    price: 18000,
    image: "/images/categories/agar-agar.svg",
    images: [
      "/images/products/agar-agar-1.svg",
      "/images/products/agar-agar-2.svg",
      "/images/products/agar-agar-3.svg",
    ],
    rating: 4.5,
    reviews: 92,
    sold: 220,
    description:
      "Agar-agar berkualitas tinggi dari rumput laut pilihan. Kaya serat dan mineral alami yang baik untuk kesehatan pencernaan.",
    benefits: ["Tinggi serat alami", "Rendah kalori", "Kaya mineral laut", "Mudah diolah"],
    ingredients: ["Rumput Laut Gracilaria", "Air Laut Murni"],
    weight: "100g",
    isHalal: true,
    isOrganic: true,
    isSustainable: true,
    stock: 50,
    featured: false,
  },
  {
    id: 6,
    name: "Sea Salt Scrub Lavender",
    category: "sea-salt-scrub",
    price: 65000,
    image: "/images/categories/sea-salt-scrub.svg",
    images: [
      "/images/products/sea-salt-scrub-1.svg",
      "/images/products/sea-salt-scrub-2.svg",
      "/images/products/sea-salt-scrub-3.svg",
    ],
    rating: 4.8,
    reviews: 67,
    sold: 150,
    description:
      "Scrub alami dari garam laut dengan aroma lavender yang menenangkan. Membantu mengangkat sel kulit mati dan melembapkan kulit.",
    benefits: ["Eksfoliasi alami", "Melembapkan kulit", "Aroma terapi lavender", "Bahan 100% alami"],
    ingredients: ["Garam Laut", "Minyak Kelapa", "Essential Oil Lavender", "Vitamin E"],
    weight: "300g",
    isHalal: true,
    isOrganic: true,
    isSustainable: true,
    stock: 25,
    featured: true,
  },
  {
    id: 7,
    name: "Dodol Rumput Laut Original",
    category: "dodol",
    price: 32000,
    image: "/images/categories/dodol.svg",
    images: [
      "/images/products/dodol-1.svg",
      "/images/products/dodol-2.svg",
      "/images/products/dodol-3.svg",
    ],
    rating: 4.4,
    reviews: 45,
    sold: 95,
    description:
      "Dodol tradisional dengan inovasi rumput laut yang kaya nutrisi. Perpaduan manis dan gurih yang unik dengan tekstur kenyal khas.",
    benefits: [
      "Camilan sehat dan bergizi",
      "Kaya yodium alami",
      "Rasa tradisional yang autentik",
      "Tanpa pewarna buatan",
    ],
    ingredients: ["Rumput Laut", "Gula Aren", "Santan Kelapa", "Tepung Ketan"],
    weight: "250g",
    isHalal: true,
    isOrganic: true,
    isSustainable: true,
    stock: 40,
    featured: false,
  },
  {
    id: 8,
    name: "Nori Ibu Laut Premium",
    category: "nori",
    price: 42000,
    image: "/images/categories/nori.svg",
    images: [
      "/images/products/nori-1.svg",
      "/images/products/nori-2.svg",
      "/images/products/nori-3.svg",
    ],
    rating: 4.7,
    reviews: 108,
    sold: 340,
    description:
      "Nori premium dari rumput laut terbaik yang diproses dengan teknologi modern. Cocok untuk sushi, onigiri, atau camilan sehat.",
    benefits: ["Kualitas premium", "Rasa umami yang kuat", "Tekstur renyah", "Kemasan kedap udara"],
    ingredients: ["Rumput Laut Porphyra", "Garam Laut"],
    weight: "50g (10 lembar)",
    isHalal: true,
    isOrganic: true,
    isSustainable: true,
    stock: 30,
    featured: true,
  },
]

export const blogPosts = [
  {
    id: 1,
    title: "Menjaga Kelestarian Laut untuk Generasi Mendatang",
    excerpt: "Bagaimana praktik penangkapan ikan berkelanjutan dapat membantu melestarikan ekosistem laut...",
    image: "/images/blog/terumbu-karang.svg",
    date: "2024-01-15",
    category: "Sustainability",
    readTime: "5 min",
  },
  {
    id: 2,
    title: "Kisah Inspiratif Nelayan Madura: Dari Tradisional ke Modern",
    excerpt:
      "Perjalanan para nelayan Madura dalam mengadopsi teknologi modern sambil mempertahankan nilai tradisional...",
    image: "/images/blog/pak-hasan.svg",
    date: "2024-01-10",
    category: "Community",
    readTime: "7 min",
  },
  {
    id: 3,
    title: "Manfaat Rumput Laut untuk Kesehatan dan Lingkungan",
    excerpt: "Eksplorasi mendalam tentang kandungan nutrisi rumput laut dan dampak positifnya bagi lingkungan...",
    image: "/images/blog/manfaat-rumput.svg",
    date: "2024-01-05",
    category: "Education",
    readTime: "6 min",
  },
]

export const mockTransactions: Transaction[] = [
  {
    id: "TXN001",
    date: "2024-01-15",
    status: "pending",
    items: [
      { product: products[0], quantity: 2, price: products[0].price },
      { product: products[1], quantity: 1, price: products[1].price },
    ],
    total: 118000,
    shippingCost: 15000,
    paymentMethod: "Transfer Bank",
    shippingAddress: {
      name: "Sari Wijaya",
      phone: "081234567890",
      address: "Jl. Merdeka No. 123",
      city: "Jakarta",
      postalCode: "12345",
    },
  },
  {
    id: "TXN002",
    date: "2024-01-10",
    status: "shipped",
    items: [{ product: products[2], quantity: 1, price: products[2].price }],
    total: 50000,
    shippingCost: 15000,
    paymentMethod: "E-Wallet",
    shippingAddress: {
      name: "Budi Santoso",
      phone: "081234567891",
      address: "Jl. Sudirman No. 456",
      city: "Surabaya",
      postalCode: "60123",
    },
    trackingNumber: "JNE123456789",
    estimatedDelivery: "2024-01-17",
  },
  {
    id: "TXN003",
    date: "2024-01-05",
    status: "delivered",
    items: [
      { product: products[3], quantity: 1, price: products[3].price },
      { product: products[4], quantity: 2, price: products[4].price },
    ],
    total: 79000,
    shippingCost: 15000,
    paymentMethod: "COD",
    shippingAddress: {
      name: "Maya Rahayu",
      phone: "081234567892",
      address: "Jl. Gatot Subroto No. 789",
      city: "Bandung",
      postalCode: "40123",
    },
    trackingNumber: "JNT987654321",
  },
]
