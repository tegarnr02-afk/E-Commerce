"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Waves, ShoppingCart, Plus, Minus, Trash2, ArrowLeft, Heart } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { CartDropdown } from "@/components/cart-dropdown"

export default function CartPage() {
  const { state, dispatch } = useCart()

  const updateQuantity = (productId: number, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", productId, quantity })
  }

  const removeItem = (productId: number) => {
    dispatch({ type: "REMOVE_FROM_CART", productId })
  }

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  const shippingCost = state.total >= 100000 ? 0 : 15000
  const finalTotal = state.total + shippingCost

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
          <Link href="/shop">
            <Button
              variant="outline"
              className="mb-4 border-ocean-deep text-ocean-deep hover:bg-ocean-deep hover:text-white bg-transparent"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Lanjut Belanja
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-ocean-deep mb-2">Keranjang Belanja</h1>
          <p className="text-gray-600">Kelola produk yang akan Anda beli</p>
        </div>

        {state.items.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart className="h-24 w-24 text-gray-400 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Keranjang Anda kosong</h2>
            <p className="text-gray-600 mb-8">Mulai berbelanja dan tambahkan produk ke keranjang Anda</p>
            <Link href="/shop">
              <Button className="bg-ocean-deep hover:bg-ocean-wave">Mulai Belanja</Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-ocean-deep">Produk ({state.itemCount} item)</h2>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearCart}
                  className="text-red-600 border-red-600 hover:bg-red-600 hover:text-white bg-transparent"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Kosongkan Keranjang
                </Button>
              </div>

              {state.items.map((item) => (
                <Card key={item.product.id} className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Image
                        src={item.product.image || "/placeholder.svg"}
                        alt={item.product.name}
                        width={120}
                        height={120}
                        className="rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <Link href={`/shop/${item.product.id}`}>
                          <h3 className="font-semibold text-ocean-deep mb-2 hover:text-ocean-coral transition-colors">
                            {item.product.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.product.description}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center border-2 border-ocean-deep rounded-lg">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                className="text-ocean-deep hover:bg-ocean-foam h-8 w-8"
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="px-4 py-1 font-medium text-ocean-deep">{item.quantity}</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                disabled={item.quantity >= item.product.stock}
                                className="text-ocean-deep hover:bg-ocean-foam h-8 w-8"
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeItem(item.product.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Hapus
                            </Button>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-ocean-deep">
                              Rp {((item.product.price || 0) * item.quantity).toLocaleString()}
                            </div>
                            <div className="text-sm text-gray-600">
                              Rp {(item.product.price || 0).toLocaleString()} / item
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-lg sticky top-24">
                <CardHeader>
                  <CardTitle className="text-ocean-deep">Ringkasan Pesanan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal ({state.itemCount} item)</span>
                    <span className="font-medium">Rp {(state.total || 0).toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Ongkos Kirim</span>
                    <span className="font-medium">
                      {shippingCost === 0 ? (
                        <span className="text-green-600">GRATIS</span>
                      ) : (
                        `Rp ${shippingCost.toLocaleString()}`
                      )}
                    </span>
                  </div>

                  {state.total < 100000 && (
                    <div className="text-sm text-gray-600 bg-ocean-foam p-3 rounded-lg">
                      Belanja Rp {(100000 - state.total).toLocaleString()} lagi untuk mendapatkan gratis ongkir!
                    </div>
                  )}

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-ocean-deep">Rp {finalTotal.toLocaleString()}</span>
                  </div>

                  <Link href="/checkout">
                    <Button className="w-full bg-ocean-deep hover:bg-ocean-wave">Lanjut ke Checkout</Button>
                  </Link>

                  <Link href="/shop">
                    <Button variant="outline" className="w-full border-ocean-deep text-ocean-deep bg-transparent">
                      Lanjut Belanja
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
