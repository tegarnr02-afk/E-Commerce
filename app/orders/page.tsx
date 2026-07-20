"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Waves, Package, Clock, CheckCircle, XCircle, Truck, Eye, Copy, MessageCircle } from "lucide-react"
import { mockTransactions } from "@/lib/products-data"

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("all")

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />
      case "processing":
        return <Package className="h-4 w-4" />
      case "shipped":
        return <Truck className="h-4 w-4" />
      case "delivered":
        return <CheckCircle className="h-4 w-4" />
      case "cancelled":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "processing":
        return "bg-blue-100 text-blue-800"
      case "shipped":
        return "bg-purple-100 text-purple-800"
      case "delivered":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "Menunggu Pembayaran"
      case "processing":
        return "Diproses"
      case "shipped":
        return "Dikirim"
      case "delivered":
        return "Selesai"
      case "cancelled":
        return "Dibatalkan"
      default:
        return "Unknown"
    }
  }

  const filteredOrders = mockTransactions.filter((order) => {
    if (activeTab === "all") return true
    return order.status === activeTab
  })

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert("Berhasil disalin!")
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
              <Link href="/orders" className="text-ocean-coral font-medium">
                Pesanan
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/shop">
                <Button className="bg-ocean-deep hover:bg-ocean-wave">Belanja</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-ocean-deep mb-2">Pesanan Saya</h1>
          <p className="text-gray-600">Kelola dan pantau status pesanan Anda</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-ocean-deep/10">
            <TabsTrigger value="all" className="data-[state=active]:bg-ocean-deep data-[state=active]:text-white">
              Semua
            </TabsTrigger>
            <TabsTrigger value="pending" className="data-[state=active]:bg-ocean-deep data-[state=active]:text-white">
              Belum Bayar
            </TabsTrigger>
            <TabsTrigger
              value="processing"
              className="data-[state=active]:bg-ocean-deep data-[state=active]:text-white"
            >
              Diproses
            </TabsTrigger>
            <TabsTrigger value="shipped" className="data-[state=active]:bg-ocean-deep data-[state=active]:text-white">
              Dikirim
            </TabsTrigger>
            <TabsTrigger value="delivered" className="data-[state=active]:bg-ocean-deep data-[state=active]:text-white">
              Selesai
            </TabsTrigger>
            <TabsTrigger value="cancelled" className="data-[state=active]:bg-ocean-deep data-[state=active]:text-white">
              Dibatalkan
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            <div className="space-y-6">
              {filteredOrders.length === 0 ? (
                <Card className="border-0 shadow-lg">
                  <CardContent className="text-center py-12">
                    <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Tidak ada pesanan</h3>
                    <p className="text-gray-600 mb-6">Anda belum memiliki pesanan dengan status ini</p>
                    <Link href="/shop">
                      <Button className="bg-ocean-deep hover:bg-ocean-wave">Mulai Belanja</Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                filteredOrders.map((order) => (
                  <Card key={order.id} className="border-0 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg text-ocean-deep">Pesanan #{order.id}</CardTitle>
                          <CardDescription>
                            Dipesan pada {new Date(order.date).toLocaleDateString("id-ID")}
                          </CardDescription>
                        </div>
                        <Badge className={getStatusColor(order.status)}>
                          {getStatusIcon(order.status)}
                          <span className="ml-1">{getStatusText(order.status)}</span>
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Order Items */}
                      <div className="space-y-3">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex items-center space-x-4">
                            <Image
                              src={item.product.image || "/placeholder.svg"}
                              alt={item.product.name}
                              width={60}
                              height={60}
                              className="rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-medium">{item.product.name}</h4>
                              <p className="text-sm text-gray-600">
                                {item.quantity}x Rp {item.price.toLocaleString()}
                              </p>
                            </div>
                            <div className="font-medium">Rp {(item.price * item.quantity).toLocaleString()}</div>
                          </div>
                        ))}
                      </div>

                      <Separator />

                      {/* Order Details */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Metode Pembayaran:</span>
                            <span className="font-medium">{order.paymentMethod}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Alamat Pengiriman:</span>
                            <div className="text-right">
                              <p className="font-medium">{order.shippingAddress.name}</p>
                              <p className="text-xs text-gray-600">{order.shippingAddress.city}</p>
                            </div>
                          </div>
                          {order.trackingNumber && (
                            <div className="flex justify-between text-sm">
                              <span>Nomor Resi:</span>
                              <div className="flex items-center space-x-2">
                                <span className="font-medium">{order.trackingNumber}</span>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => copyToClipboard(order.trackingNumber!)}
                                >
                                  <Copy className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          )}
                          {order.estimatedDelivery && (
                            <div className="flex justify-between text-sm">
                              <span>Estimasi Tiba:</span>
                              <span className="font-medium">
                                {new Date(order.estimatedDelivery).toLocaleDateString("id-ID")}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-lg font-bold">
                            <span>Total:</span>
                            <span className="text-ocean-deep">Rp {order.total.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      <Separator />

                      {/* Action Buttons */}
                      <div className="flex flex-wrap gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-ocean-deep text-ocean-deep bg-transparent"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          Detail Pesanan
                        </Button>

                        {order.status === "pending" && (
                          <Button size="sm" className="bg-ocean-coral hover:bg-orange-600">
                            Bayar Sekarang
                          </Button>
                        )}

                        {order.trackingNumber && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-ocean-deep text-ocean-deep bg-transparent"
                          >
                            <Truck className="h-4 w-4 mr-2" />
                            Lacak Paket
                          </Button>
                        )}

                        {order.status === "delivered" && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-ocean-deep text-ocean-deep bg-transparent"
                          >
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Beri Ulasan
                          </Button>
                        )}

                        {order.status === "pending" && (
                          <Button variant="destructive" size="sm">
                            Batalkan Pesanan
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
