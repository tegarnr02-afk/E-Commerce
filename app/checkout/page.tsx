"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Waves, ArrowLeft, MapPin, CreditCard, Truck, Shield, CheckCircle, Heart, ShoppingCart } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { CartDropdown } from "@/components/cart-dropdown"

export default function CheckoutPage() {
  const { state, dispatch } = useCart()
  const [paymentMethod, setPaymentMethod] = useState("transfer")
  const [shippingMethod, setShippingMethod] = useState("regular")
  const [isProcessing, setIsProcessing] = useState(false)

  const shippingCost = state.total >= 100000 ? 0 : 15000
  const finalTotal = (state.total || 0) + shippingCost

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate order processing
    setTimeout(() => {
      dispatch({ type: "CLEAR_CART" })
      window.location.href = "/orders?success=true"
    }, 2000)
  }

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-ocean-foam to-white flex items-center justify-center">
        <div className="text-center">
          <ShoppingCart className="h-24 w-24 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Keranjang Anda kosong</h2>
          <p className="text-gray-600 mb-8">Tambahkan produk ke keranjang sebelum checkout</p>
          <Link href="/shop">
            <Button className="bg-ocean-deep hover:bg-ocean-wave">Mulai Belanja</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-ocean-foam to-white">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Waves className="h-8 w-8 text-ocean-deep animate-wave" />
              <span className="text-2xl font-bold bg-gradient-to-r from-ocean-deep to-ocean-wave bg-clip-text text-transparent">
                Ibu Laut
              </span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Beranda
              </Link>
              <Link href="/shop" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Produk
              </Link>
              <Link href="/blog" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Kontak
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="relative">
                <Heart className="h-5 w-5" />
              </Button>
              <CartDropdown />
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/cart">
            <Button
              variant="outline"
              className="mb-4 border-ocean-deep text-ocean-deep hover:bg-ocean-deep hover:text-white bg-transparent"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Keranjang
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-ocean-deep mb-2">Checkout</h1>
          <p className="text-gray-600">Lengkapi informasi untuk menyelesaikan pesanan Anda</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping Information */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center text-ocean-deep">
                    <MapPin className="h-5 w-5 mr-2" />
                    Informasi Pengiriman
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Nama Depan</Label>
                      <Input id="firstName" required />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Nama Belakang</Label>
                      <Input id="lastName" required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required />
                  </div>
                  <div>
                    <Label htmlFor="phone">Nomor Telepon</Label>
                    <Input id="phone" type="tel" required />
                  </div>
                  <div>
                    <Label htmlFor="address">Alamat Lengkap</Label>
                    <Textarea id="address" required />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">Kota</Label>
                      <Input id="city" required />
                    </div>
                    <div>
                      <Label htmlFor="province">Provinsi</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih provinsi" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="jawa-timur">Jawa Timur</SelectItem>
                          <SelectItem value="jawa-tengah">Jawa Tengah</SelectItem>
                          <SelectItem value="jawa-barat">Jawa Barat</SelectItem>
                          <SelectItem value="jakarta">DKI Jakarta</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Kode Pos</Label>
                      <Input id="postalCode" required />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Method */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center text-ocean-deep">
                    <Truck className="h-5 w-5 mr-2" />
                    Metode Pengiriman
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={shippingMethod} onValueChange={setShippingMethod}>
                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="regular" id="regular" />
                      <Label htmlFor="regular" className="flex-1 cursor-pointer">
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="font-medium">Pengiriman Regular</div>
                            <div className="text-sm text-gray-600">3-5 hari kerja</div>
                          </div>
                          <div className="font-medium">{state.total >= 100000 ? "GRATIS" : "Rp 15.000"}</div>
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="express" id="express" />
                      <Label htmlFor="express" className="flex-1 cursor-pointer">
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="font-medium">Pengiriman Express</div>
                            <div className="text-sm text-gray-600">1-2 hari kerja</div>
                          </div>
                          <div className="font-medium">Rp 25.000</div>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center text-ocean-deep">
                    <CreditCard className="h-5 w-5 mr-2" />
                    Metode Pembayaran
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="transfer" id="transfer" />
                      <Label htmlFor="transfer" className="flex-1 cursor-pointer">
                        <div className="font-medium">Transfer Bank</div>
                        <div className="text-sm text-gray-600">BCA, Mandiri, BNI, BRI</div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="ewallet" id="ewallet" />
                      <Label htmlFor="ewallet" className="flex-1 cursor-pointer">
                        <div className="font-medium">E-Wallet</div>
                        <div className="text-sm text-gray-600">GoPay, OVO, DANA, ShopeePay</div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="cod" id="cod" />
                      <Label htmlFor="cod" className="flex-1 cursor-pointer">
                        <div className="font-medium">Bayar di Tempat (COD)</div>
                        <div className="text-sm text-gray-600">Bayar saat barang diterima</div>
                      </Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-lg sticky top-24">
                <CardHeader>
                  <CardTitle className="text-ocean-deep">Ringkasan Pesanan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Order Items */}
                  <div className="space-y-3">
                    {state.items.map((item) => (
                      <div key={item.product.id} className="flex items-center space-x-3">
                        <Image
                          src={item.product.image || "/placeholder.svg"}
                          alt={item.product.name}
                          width={60}
                          height={60}
                          className="rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm line-clamp-2">{item.product.name}</h4>
                          <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        </div>
                        <div className="text-sm font-medium">
                          Rp {((item.product.price || 0) * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  {/* Price Breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal ({state.itemCount} item)</span>
                      <span>Rp {(state.total || 0).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Ongkos Kirim</span>
                      <span>
                        {shippingCost === 0 ? (
                          <span className="text-green-600">GRATIS</span>
                        ) : (
                          `Rp ${shippingCost.toLocaleString()}`
                        )}
                      </span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-ocean-deep">Rp {finalTotal.toLocaleString()}</span>
                  </div>

                  {/* Security Badge */}
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                    <Shield className="h-4 w-4" />
                    <span>Pembayaran aman & terjamin</span>
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" className="w-full bg-ocean-deep hover:bg-ocean-wave" disabled={isProcessing}>
                    {isProcessing ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Memproses...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4" />
                        <span>Buat Pesanan</span>
                      </div>
                    )}
                  </Button>

                  <p className="text-xs text-gray-600 text-center">
                    Dengan melanjutkan, Anda menyetujui{" "}
                    <Link href="/terms" className="text-ocean-deep hover:underline">
                      Syarat & Ketentuan
                    </Link>{" "}
                    dan{" "}
                    <Link href="/privacy" className="text-ocean-deep hover:underline">
                      Kebijakan Privasi
                    </Link>{" "}
                    kami.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
