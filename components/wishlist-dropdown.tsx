"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, X, ShoppingCart, Trash2 } from "lucide-react"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"

export function WishlistDropdown() {
  const { state, dispatch } = useWishlist()
  const { dispatch: cartDispatch } = useCart()
  const [isOpen, setIsOpen] = useState(false)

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

  return (
    <div className="relative">
      <Button variant="ghost" size="icon" className="relative" onClick={() => setIsOpen(!isOpen)}>
        <Heart className="h-5 w-5" />
        {state.itemCount > 0 && (
          <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-ocean-coral">
            {state.itemCount}
          </Badge>
        )}
      </Button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <Card className="absolute right-0 top-full mt-2 w-96 z-50 shadow-xl border-0">
            <CardContent className="p-0">
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="font-semibold text-ocean-deep">Daftar Favorit</h3>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {state.items.length === 0 ? (
                <div className="p-6 text-center">
                  <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Belum ada produk favorit</p>
                  <Link href="/shop">
                    <Button className="bg-ocean-deep hover:bg-ocean-wave" onClick={() => setIsOpen(false)}>
                      Jelajahi Produk
                    </Button>
                  </Link>
                </div>
              ) : (
                <>
                  <div className="max-h-96 overflow-y-auto">
                    {state.items.map((item) => (
                      <div key={item.product.id} className="p-4 border-b">
                        <div className="flex items-center space-x-3">
                          <Link href={`/shop/${item.product.id}`} onClick={() => setIsOpen(false)}>
                            <Image
                              src={item.product.image || "/placeholder.svg"}
                              alt={item.product.name}
                              width={60}
                              height={60}
                              className="rounded-lg object-cover cursor-pointer hover:opacity-80"
                            />
                          </Link>
                          <div className="flex-1 min-w-0">
                            <Link href={`/shop/${item.product.id}`} onClick={() => setIsOpen(false)}>
                              <h4 className="font-medium text-sm line-clamp-2 hover:text-ocean-deep cursor-pointer">
                                {item.product.name}
                              </h4>
                            </Link>
                            <p className="text-sm text-gray-600">Rp {(item.product.price || 0).toLocaleString()}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs bg-ocean-deep text-white hover:bg-ocean-wave"
                                onClick={() => moveToCart(item.product)}
                              >
                                <ShoppingCart className="h-3 w-3 mr-1" />
                                Tambah ke Keranjang
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-red-500 hover:text-red-700"
                                onClick={() => removeFromWishlist(item.product.id)}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 border-t bg-gray-50">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-semibold">Total Item:</span>
                      <span className="font-bold text-lg text-ocean-deep">{state.itemCount}</span>
                    </div>
                    <div className="space-y-2">
                      <Link href="/wishlist">
                        <Button
                          variant="outline"
                          className="w-full border-ocean-deep text-ocean-deep bg-transparent"
                          onClick={() => setIsOpen(false)}
                        >
                          Lihat Semua Favorit
                        </Button>
                      </Link>
                      <Button
                        className="w-full bg-ocean-deep hover:bg-ocean-wave"
                        onClick={() => {
                          state.items.forEach((item) => moveToCart(item.product))
                          setIsOpen(false)
                        }}
                        disabled={state.items.length === 0}
                      >
                        Pindah Semua ke Keranjang
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
