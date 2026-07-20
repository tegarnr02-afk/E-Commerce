import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Waves, MapPin, Phone, Mail, Clock, Send, MessageCircle, Users, Anchor, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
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
              <Link href="/" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Beranda
              </Link>
              <Link href="/shop" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Marketplace
              </Link>
              <Link href="/blog" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="text-ocean-coral font-medium">
                Kontak
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" className="text-ocean-deep hover:text-ocean-coral">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Kembali
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-ocean-deep text-white mb-4">
            <MessageCircle className="h-4 w-4 mr-2" />
            Hubungi Kami
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-ocean-deep mb-6">
            Mari Terhubung dengan
            <span className="block bg-gradient-to-r from-ocean-coral to-ocean-wave bg-clip-text text-transparent">
              Ibu Laut
            </span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Kami siap membantu Anda dengan pertanyaan tentang produk, kemitraan, atau informasi lainnya. Tim kami
            berkomitmen memberikan pelayanan terbaik untuk mendukung misi kelestarian laut bersama.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-ocean-deep mb-6">Informasi Kontak</h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Kantor pusat kami berlokasi di Madura, dekat dengan sumber hasil laut terbaik. Kami juga melayani
                  konsultasi online untuk seluruh Indonesia.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="border-0 bg-gradient-to-br from-ocean-foam to-white">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-ocean-deep rounded-full flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-ocean-deep mb-2">Alamat Kantor</h3>
                        <p className="text-gray-600">
                          Jl. Pantai Madura No. 123
                          <br />
                          Bangkalan, Madura 69116
                          <br />
                          Jawa Timur, Indonesia
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-gradient-to-br from-ocean-foam to-white">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-ocean-coral rounded-full flex items-center justify-center">
                        <Phone className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-ocean-deep mb-2">Telepon & WhatsApp</h3>
                        <p className="text-gray-600">
                          +62 812-3456-7890
                          <br />
                          +62 21-1234-5678
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-gradient-to-br from-ocean-foam to-white">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-ocean-wave rounded-full flex items-center justify-center">
                        <Mail className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-ocean-deep mb-2">Email</h3>
                        <p className="text-gray-600">
                          info@ibulaut.co.id
                          <br />
                          support@ibulaut.co.id
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-gradient-to-br from-ocean-foam to-white">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-ocean-seaweed rounded-full flex items-center justify-center">
                        <Clock className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-ocean-deep mb-2">Jam Operasional</h3>
                        <p className="text-gray-600">
                          Senin - Jumat: 08:00 - 17:00 WIB
                          <br />
                          Sabtu: 08:00 - 15:00 WIB
                          <br />
                          Minggu: Tutup
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-ocean-deep">Kirim Pesan</CardTitle>
                  <CardDescription>Isi formulir di bawah ini dan kami akan merespons dalam 24 jam</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Depan *
                      </label>
                      <Input
                        id="firstName"
                        placeholder="Masukkan nama depan"
                        className="border-gray-300 focus:border-ocean-deep focus:ring-ocean-deep"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Belakang *
                      </label>
                      <Input
                        id="lastName"
                        placeholder="Masukkan nama belakang"
                        className="border-gray-300 focus:border-ocean-deep focus:ring-ocean-deep"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="nama@email.com"
                      className="border-gray-300 focus:border-ocean-deep focus:ring-ocean-deep"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Nomor Telepon
                    </label>
                    <Input
                      id="phone"
                      placeholder="+62 812-3456-7890"
                      className="border-gray-300 focus:border-ocean-deep focus:ring-ocean-deep"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Subjek *
                    </label>
                    <Input
                      id="subject"
                      placeholder="Tentang apa pesan Anda?"
                      className="border-gray-300 focus:border-ocean-deep focus:ring-ocean-deep"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Pesan *
                    </label>
                    <Textarea
                      id="message"
                      rows={5}
                      placeholder="Tulis pesan Anda di sini..."
                      className="border-gray-300 focus:border-ocean-deep focus:ring-ocean-deep"
                    />
                  </div>

                  <Button className="w-full bg-ocean-deep hover:bg-ocean-wave">
                    <Send className="h-4 w-4 mr-2" />
                    Kirim Pesan
                  </Button>

                  <p className="text-sm text-gray-500 text-center">
                    Dengan mengirim pesan ini, Anda menyetujui{" "}
                    <Link href="#" className="text-ocean-deep hover:underline">
                      kebijakan privasi
                    </Link>{" "}
                    kami.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-ocean-deep/10 to-ocean-foam">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-ocean-coral text-white mb-4">
              <Anchor className="h-4 w-4 mr-2" />
              Pertanyaan Umum
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-ocean-deep mb-4">Pertanyaan yang Sering Diajukan</h2>
            <p className="text-xl text-gray-600">Temukan jawaban untuk pertanyaan yang paling sering ditanyakan</p>
          </div>

          <div className="space-y-6">
            <Card className="border-0 bg-white">
              <CardContent className="p-6">
                <h3 className="font-semibold text-ocean-deep mb-3">Bagaimana cara memesan produk Ibu Laut?</h3>
                <p className="text-gray-600">
                  Anda dapat memesan produk kami melalui website ini dengan mengklik tombol "Beli" pada produk yang
                  diinginkan. Kami juga melayani pemesanan melalui WhatsApp di +62 812-3456-7890.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white">
              <CardContent className="p-6">
                <h3 className="font-semibold text-ocean-deep mb-3">
                  Apakah produk Ibu Laut tersedia di seluruh Indonesia?
                </h3>
                <p className="text-gray-600">
                  Ya, kami melayani pengiriman ke seluruh Indonesia. Biaya pengiriman akan dihitung otomatis berdasarkan
                  lokasi tujuan saat checkout.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white">
              <CardContent className="p-6">
                <h3 className="font-semibold text-ocean-deep mb-3">Bagaimana cara menjadi mitra nelayan Ibu Laut?</h3>
                <p className="text-gray-600">
                  Kami selalu terbuka untuk kemitraan dengan nelayan lokal. Silakan hubungi kami melalui email
                  info@ibulaut.co.id atau telepon untuk informasi lebih lanjut tentang program kemitraan.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white">
              <CardContent className="p-6">
                <h3 className="font-semibold text-ocean-deep mb-3">
                  Apakah semua produk Ibu Laut bersertifikat halal?
                </h3>
                <p className="text-gray-600">
                  Ya, semua produk kami telah mendapatkan sertifikasi halal dari MUI. Kami juga memiliki sertifikasi
                  organik untuk produk-produk tertentu.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-ocean-deep text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Siap Bergabung dengan Misi Kelestarian Laut?</h2>
              <p className="text-xl text-ocean-foam">
                Mari bersama-sama melestarikan laut Indonesia sambil menikmati hasil laut berkualitas tinggi
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop">
                <Button size="lg" className="bg-ocean-coral hover:bg-orange-600 text-white">
                  Belanja Sekarang
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-ocean-deep bg-transparent"
              >
                <Users className="h-5 w-5 mr-2" />
                Jadi Mitra
              </Button>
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
                  <Link href="/#mission" className="hover:text-white transition-colors">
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
