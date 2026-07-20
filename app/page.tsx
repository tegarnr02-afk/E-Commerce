import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Waves,
  Leaf,
  Heart,
  Users,
  ShoppingCart,
  Star,
  ArrowRight,
  Fish,
  Anchor,
  Globe,
  Shield,
  Award,
  Mail,
} from "lucide-react"
import { products, blogPosts } from "@/lib/products-data"
import { CartDropdown } from "@/components/cart-dropdown"

export default function HomePage() {
  const featuredProducts = products.filter((product) => product.featured).slice(0, 4)
  const values = [
    {
      icon: Waves,
      title: "Kelestarian Laut",
      description: "Berkomitmen menjaga ekosistem laut melalui praktik penangkapan berkelanjutan",
    },
    {
      icon: Users,
      title: "Pemberdayaan Lokal",
      description: "Mendukung ekonomi masyarakat pesisir Madura dengan teknologi dan pelatihan",
    },
    {
      icon: Leaf,
      title: "Produk Organik",
      description: "Mengolah hasil laut dengan metode alami tanpa bahan kimia berbahaya",
    },
    {
      icon: Heart,
      title: "Kualitas Terjamin",
      description: "Setiap produk melalui kontrol kualitas ketat untuk kepuasan pelanggan",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-ocean-foam to-white">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Waves className="h-8 w-8 text-ocean-deep animate-wave" />
                <div className="absolute inset-0 bg-ocean-coral rounded-full opacity-20 animate-ripple"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-ocean-deep to-ocean-wave bg-clip-text text-transparent">
                Ibu Laut
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#home" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Beranda
              </Link>
              <Link href="/shop" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Marketplace
              </Link>
              <Link href="/blog" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Kontak
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <CartDropdown />
              <Link href="/shop">
                <Button className="bg-ocean-deep hover:bg-ocean-wave">Belanja Sekarang</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-wave-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-ocean-seaweed text-white px-4 py-2">
                  <Leaf className="h-4 w-4 mr-2" />
                  Produk Berkelanjutan
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-ocean-deep leading-tight">
                  Hasil Laut Madura
                  <span className="block bg-gradient-to-r from-ocean-coral to-ocean-wave bg-clip-text text-transparent">
                    untuk Indonesia
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Ibu Laut menghadirkan produk olahan laut berkualitas tinggi yang mendukung kelestarian ekosistem laut
                  dan memberdayakan masyarakat pesisir Madura melalui inovasi berkelanjutan.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/shop">
                  <Button size="lg" className="bg-ocean-deep hover:bg-ocean-wave group">
                    Jelajahi Produk
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="#mission">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-ocean-deep text-ocean-deep hover:bg-ocean-deep hover:text-white bg-transparent"
                  >
                    Pelajari Misi Kami
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-ocean-deep">500+</div>
                  <div className="text-sm text-gray-600">Produk Berkualitas</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-ocean-deep">100+</div>
                  <div className="text-sm text-gray-600">Nelayan Mitra</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-ocean-deep">10K+</div>
                  <div className="text-sm text-gray-600">Pelanggan Puas</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="/images/hero/hero-produk-laut.svg"
                  alt="Produk Laut Madura"
                  width={500}
                  height={600}
                  className="rounded-2xl shadow-2xl animate-float"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-ocean-coral rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-64 h-64 bg-ocean-seaweed rounded-full opacity-20 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-ocean-deep text-white mb-4">
              <Anchor className="h-4 w-4 mr-2" />
              Nilai-Nilai Kami
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-ocean-deep mb-4">Komitmen untuk Laut dan Masyarakat</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Setiap produk yang kami hasilkan mencerminkan dedikasi terhadap kelestarian laut dan kesejahteraan
              masyarakat pesisir
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-ocean-foam"
              >
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-ocean-deep to-ocean-wave rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-ocean-deep group-hover:text-ocean-coral transition-colors">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-gray-600 leading-relaxed">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-br from-ocean-deep/10 to-ocean-foam">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-ocean-coral text-white mb-4">
              <Fish className="h-4 w-4 mr-2" />
              Produk Unggulan
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-ocean-deep mb-4">Pilihan Terbaik dari Laut Madura</h2>
            <p className="text-xl text-gray-600">Produk berkualitas tinggi yang telah dipercaya ribuan pelanggan</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {featuredProducts.map((product) => (
              <Card
                key={product.id}
                className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-0"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={300}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isHalal && (
                      <Badge className="bg-ocean-seaweed text-white">
                        <Shield className="h-3 w-3 mr-1" />
                        Halal
                      </Badge>
                    )}
                    {product.isOrganic && (
                      <Badge className="bg-green-500 text-white">
                        <Leaf className="h-3 w-3 mr-1" />
                        Organik
                      </Badge>
                    )}
                  </div>
                  {product.originalPrice && (
                    <Badge className="absolute top-4 right-4 bg-ocean-coral text-white">
                      HEMAT {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </Badge>
                  )}
                </div>

                <CardContent className="p-6">
                  <h3 className="font-semibold text-ocean-deep mb-2 group-hover:text-ocean-coral transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                    <span className="text-sm text-gray-500 ml-auto">{product.sold} terjual</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-ocean-deep">Rp {product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through ml-2">
                          Rp {product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <Button size="sm" className="bg-ocean-deep hover:bg-ocean-wave">
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Beli
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/shop">
              <Button
                size="lg"
                variant="outline"
                className="border-ocean-deep text-ocean-deep hover:bg-ocean-deep hover:text-white bg-transparent"
              >
                Lihat Semua Produk
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <Badge className="bg-ocean-wave text-white mb-4">
                  <Globe className="h-4 w-4 mr-2" />
                  Misi Kami
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-ocean-deep mb-6">
                  Melestarikan Laut, Memberdayakan Masyarakat
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Ibu Laut lahir dari visi untuk menciptakan ekosistem ekonomi berkelanjutan yang menghormati laut
                  sebagai warisan alam vital. Kami berkomitmen mengubah hasil laut lokal menjadi produk bernilai tinggi
                  sambil menjaga kelestarian ekosistem laut.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Melalui teknologi modern dan kearifan tradisional, kami memberdayakan masyarakat pesisir Madura untuk
                  menciptakan masa depan yang lebih sejahtera tanpa mengorbankan kelestarian lingkungan.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-ocean-foam to-white p-6 rounded-xl">
                  <Award className="h-8 w-8 text-ocean-coral mb-3" />
                  <h4 className="font-semibold text-ocean-deep mb-2">Kualitas Premium</h4>
                  <p className="text-sm text-gray-600">Standar internasional dengan sertifikasi halal dan organik</p>
                </div>
                <div className="bg-gradient-to-br from-ocean-foam to-white p-6 rounded-xl">
                  <Leaf className="h-8 w-8 text-ocean-seaweed mb-3" />
                  <h4 className="font-semibold text-ocean-deep mb-2">Ramah Lingkungan</h4>
                  <p className="text-sm text-gray-600">Proses produksi yang meminimalkan dampak terhadap ekosistem</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/images/hero/hero-misi.svg"
                alt="Misi Ibu Laut"
                width={600}
                height={500}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-ocean-deep text-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Users className="h-8 w-8" />
                  <div>
                    <div className="font-bold text-lg">100+</div>
                    <div className="text-sm opacity-90">Keluarga Nelayan</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-gradient-to-br from-ocean-deep/10 to-ocean-foam">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-ocean-seaweed text-white mb-4">
              <Waves className="h-4 w-4 mr-2" />
              Blog & Edukasi
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-ocean-deep mb-4">Cerita dari Laut dan Masyarakat</h2>
            <p className="text-xl text-gray-600">
              Pelajari lebih lanjut tentang kelestarian laut dan kisah inspiratif masyarakat pesisir
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-0"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 left-4 bg-ocean-deep text-white">{post.category}</Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span>{new Date(post.date).toLocaleDateString("id-ID")}</span>
                    <span className="mx-2">•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-semibold text-ocean-deep mb-3 group-hover:text-ocean-coral transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-4">{post.excerpt}</p>
                  <Button variant="ghost" className="text-ocean-deep hover:text-ocean-coral p-0">
                    Baca Selengkapnya
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/blog">
              <Button
                size="lg"
                variant="outline"
                className="border-ocean-deep text-ocean-deep hover:bg-ocean-deep hover:text-white bg-transparent"
              >
                Lihat Semua Artikel
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-ocean-deep text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Tetap Terhubung dengan Ibu Laut</h2>
              <p className="text-xl text-ocean-foam">
                Dapatkan update terbaru tentang produk, cerita masyarakat pesisir, dan tips kelestarian laut
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <div className="flex gap-4">
                <Input
                  placeholder="Masukkan email Anda"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                />
                <Button className="bg-ocean-coral hover:bg-orange-600 text-white">
                  <Mail className="h-4 w-4 mr-2" />
                  Berlangganan
                </Button>
              </div>
              <p className="text-sm text-ocean-foam mt-3">
                Kami menghormati privasi Anda. Berhenti berlangganan kapan saja.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Waves className="h-8 w-8 text-ocean-coral" />
                <span className="text-2xl font-bold">Ibu Laut</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Menghadirkan hasil laut berkualitas tinggi sambil melestarikan ekosistem laut dan memberdayakan
                masyarakat pesisir Madura.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon" className="text-gray-300 hover:text-ocean-coral">
                  <span className="sr-only">Facebook</span>📘
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-300 hover:text-ocean-coral">
                  <span className="sr-only">Instagram</span>📷
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-300 hover:text-ocean-coral">
                  <span className="sr-only">Twitter</span>🐦
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-ocean-coral">Produk</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/shop?category=abon-ikan" className="hover:text-white transition-colors">
                    Abon Ikan
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=sarden" className="hover:text-white transition-colors">
                    Sarden Kaleng
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=sambal-cumi" className="hover:text-white transition-colors">
                    Sambal Cumi
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=garam-herbal" className="hover:text-white transition-colors">
                    Garam Herbal
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-ocean-coral">Perusahaan</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="#mission" className="hover:text-white transition-colors">
                    Tentang Kami
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Kontak
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Karir
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-ocean-coral">Bantuan</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Pengiriman
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Kebijakan Privasi
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Syarat & Ketentuan
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Ibu Laut. Semua hak dilindungi. Dibuat dengan ❤️ untuk kelestarian laut Indonesia.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
