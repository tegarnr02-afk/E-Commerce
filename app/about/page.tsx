import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Waves,
  Users,
  Target,
  Heart,
  Award,
  Truck,
  Shield,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Star,
  CheckCircle,
} from "lucide-react"
import { teamMembers, companyStats, milestones } from "@/lib/data"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Kualitas Terjamin",
      description:
        "Kami berkomitmen untuk menyediakan produk laut berkualitas tinggi dengan standar keamanan pangan yang ketat.",
    },
    {
      icon: Users,
      title: "Pemberdayaan Masyarakat",
      description:
        "Membantu meningkatkan kesejahteraan nelayan dan pengrajin lokal melalui platform digital yang mudah diakses.",
    },
    {
      icon: Target,
      title: "Pelestarian Tradisi",
      description: "Melestarikan teknik pengolahan tradisional yang telah turun temurun dari generasi ke generasi.",
    },
    {
      icon: Shield,
      title: "Kepercayaan Pelanggan",
      description: "Membangun kepercayaan melalui transparansi, pelayanan terbaik, dan jaminan kualitas produk.",
    },
  ]

  const achievements = [
    {
      icon: Award,
      title: "Sertifikasi HACCP",
      description: "Standar keamanan pangan internasional",
    },
    {
      icon: CheckCircle,
      title: "Sertifikat Halal",
      description: "Terjamin halal untuk semua produk",
    },
    {
      icon: Star,
      title: "Rating 4.8/5",
      description: "Kepuasan pelanggan tinggi",
    },
    {
      icon: Truck,
      title: "Pengiriman Nasional",
      description: "Melayani seluruh Indonesia",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Waves className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-blue-900">Ibu Laut</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600">
                Beranda
              </Link>
              <Link href="/products" className="text-gray-700 hover:text-blue-600">
                Produk
              </Link>
              <Link href="/categories" className="text-gray-700 hover:text-blue-600">
                Kategori
              </Link>
              <Link href="/about" className="text-blue-600 font-medium">
                Tentang
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="outline">Masuk</Button>
              </Link>
              <Link href="/register">
                <Button>Daftar</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Tentang Ibu Laut</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Menghubungkan kekayaan laut Madura dengan seluruh Indonesia melalui platform digital yang memberdayakan
            masyarakat lokal
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" variant="secondary">
                Jelajahi Produk
              </Button>
            </Link>
            <Link href="#contact">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600"
              >
                Hubungi Kami
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {companyStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">Cerita Kami</h2>
              <div className="space-y-4 text-gray-700 text-lg">
                <p>
                  Ibu Laut lahir dari keprihatinan terhadap kesulitan nelayan dan pengrajin Madura dalam memasarkan
                  hasil olahan laut mereka. Meskipun memiliki kualitas yang sangat baik dan cita rasa yang autentik,
                  produk-produk ini sulit dijangkau oleh konsumen di luar Madura.
                </p>
                <p>
                  Pada tahun 2020, kami memulai perjalanan dengan visi sederhana: menghubungkan kekayaan laut Madura
                  dengan seluruh Indonesia. Kami percaya bahwa teknologi dapat menjadi jembatan untuk memberdayakan
                  masyarakat lokal sambil memperkenalkan warisan kuliner Indonesia kepada generasi baru.
                </p>
                <p>
                  Hari ini, Ibu Laut telah menjadi platform terdepan untuk produk olahan laut Madura, melayani ribuan
                  pelanggan di seluruh Indonesia dan bermitra dengan ratusan nelayan serta pengrajin lokal.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/hero/hero-nelayan.svg"
                alt="Nelayan Madura"
                width={600}
                height={500}
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Waves className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-blue-900">Sejak 2020</div>
                    <div className="text-sm text-gray-600">Melayani Indonesia</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Misi & Visi</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Komitmen kami untuk membangun ekosistem yang berkelanjutan
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl text-blue-900">Visi Kami</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-700 text-lg leading-relaxed">
                  Menjadi platform digital terdepan yang menghubungkan produk laut berkualitas tinggi dari Madura ke
                  seluruh Indonesia, sambil memberdayakan masyarakat pesisir dan melestarikan tradisi kuliner nusantara.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl text-blue-900">Misi Kami</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                    Menyediakan produk laut berkualitas tinggi dengan harga yang adil
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                    Memberdayakan nelayan dan pengrajin lokal Madura
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                    Melestarikan teknik pengolahan tradisional
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                    Membangun ekosistem perdagangan yang berkelanjutan
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Nilai-Nilai Kami</h2>
            <p className="text-xl text-gray-600">Prinsip yang memandu setiap langkah perjalanan kami</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <value.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <CardTitle className="text-blue-900">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Perjalanan Kami</h2>
            <p className="text-xl text-gray-600">Milestone penting dalam pengembangan Ibu Laut</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <Card className="p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          {milestone.year}
                        </Badge>
                        <Calendar className="h-4 w-4 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-blue-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </Card>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Tim Kami</h2>
            <p className="text-xl text-gray-600">Orang-orang hebat di balik Ibu Laut</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-semibold text-blue-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 text-sm mb-3">{member.position}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Pencapaian Kami</h2>
            <p className="text-xl text-gray-600">Pengakuan dan sertifikasi yang kami raih</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <achievement.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-blue-900 mb-2">{achievement.title}</h3>
                  <p className="text-gray-600 text-sm">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Hubungi Kami</h2>
            <p className="text-xl opacity-90">Kami siap membantu Anda</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/10 border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Telepon</h3>
                <p className="opacity-90">+62 812-3456-7890</p>
                <p className="text-sm opacity-75 mt-1">Senin - Jumat, 08:00 - 17:00</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <Mail className="h-8 w-8 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="opacity-90">info@ibulaut.com</p>
                <p className="text-sm opacity-75 mt-1">Respon dalam 24 jam</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <MapPin className="h-8 w-8 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Alamat</h3>
                <p className="opacity-90">Jl. Raya Bangkalan No. 123</p>
                <p className="text-sm opacity-75 mt-1">Bangkalan, Madura 69116</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" variant="secondary">
                Mulai Berbelanja
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Waves className="h-8 w-8" />
                <span className="text-2xl font-bold">Ibu Laut</span>
              </div>
              <p className="text-blue-200">Menghubungkan hasil laut Madura dengan seluruh Indonesia</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Produk</h3>
              <ul className="space-y-2 text-blue-200">
                <li>
                  <Link href="/products" className="hover:text-white">
                    Ikan Asin
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-white">
                    Kerupuk
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-white">
                    Terasi
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-white">
                    Abon Ikan
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Perusahaan</h3>
              <ul className="space-y-2 text-blue-200">
                <li>
                  <Link href="/about" className="hover:text-white">
                    Tentang Kami
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="hover:text-white">
                    Kontak
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Karir
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Bantuan</h3>
              <ul className="space-y-2 text-blue-200">
                <li>
                  <Link href="#" className="hover:text-white">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Pengiriman
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Pengembalian
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Dukungan
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <Separator className="my-8 bg-blue-800" />
          <div className="text-center text-blue-200">
            <p>&copy; 2024 Ibu Laut. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
