"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Heart, ShoppingCart, Trash2, Star } from "lucide-react"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"

export default function WishlistPage() {
  const { state, dispatch } = useWishlist()
  const { dispatch: cartDispatch } = useCart()

  const removeFromWishlist = (productId: number) => {
    dispatch({ type: "REMOVE_FROM_WISHLIST", productId })
  }

  const addToCart = (product: any) => {
    cartDispatch({ type: "ADD_TO_CART", product, quantity: 1 })
  }

  const moveToCart = (product: any) => {
    addToCart(product)
    removeFromWishlist(product.id)
  }

  const clearWishlist = () => {
    if (confirm("Apakah Anda yakin ingin menghapus semua item dari daftar favorit?")) {
      dispatch({ type: "CLEAR_WISHLIST" })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Daftar Favorit</h1>
            <p className="text-gray-600 mt-2">{state.itemCount} produk dalam daftar favorit Anda</p>
          </div>
          {state.items.length > 0 && (
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => {
                  state.items.forEach((item) => addToCart(item.product))
                }}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Tambah Semua ke Keranjang
              </Button>
              <Button
                variant="outline"
                onClick={clearWishlist}
                className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Hapus Semua
              </Button>
            </div>
          )}
        </div>

        {state.items.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Daftar favorit kosong</h2>
            <p className="text-gray-600 mb-8">Mulai tambahkan produk ke daftar favorit Anda untuk melihatnya di sini</p>
            <Link href="/shop">
              <Button className="bg-ocean-deep hover:bg-ocean-wave">Jelajahi Produk</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {state.items.map((item) => (
              <Card key={item.product.id} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="relative">
                    <Link href={`/shop/${item.product.id}`}>
                      <div className="aspect-square overflow-hidden rounded-t-lg">
                        <Image
                          src={item.product.image || "/placeholder.svg"}
                          alt={item.product.name}
                          width={300}
                          height={300}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 bg-white/80 hover:bg-white text-red-500 hover:text-red-700"
                      onClick={() => removeFromWishlist(item.product.id)}
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </Button>
                  </div>

                  <div className="p-4">
                    <Link href={`/shop/${item.product.id}`}>
                      <h3 className="font-semibold line-clamp-2 group-hover:text-ocean-deep mb-2">
                        {item.product.name}
                      </h3>
                    </Link>

                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold text-ocean-deep">
                        Rp {(item.product.price || 0).toLocaleString()}
                      </span>
                      <div className="flex items-center text-sm text-gray-600">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                        {item.product.rating}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Button
                        className="w-full bg-ocean-deep hover:bg-ocean-wave"
                        onClick={() => moveToCart(item.product)}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Tambah ke Keranjang
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                        onClick={() => removeFromWishlist(item.product.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Hapus dari Favorit
                      </Button>
                    </div>

                    <p className="text-xs text-gray-500 mt-2">
                      Ditambahkan: {new Date(item.addedAt).toLocaleDateString("id-ID")}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
