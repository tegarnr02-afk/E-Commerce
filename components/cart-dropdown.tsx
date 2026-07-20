"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, Plus, Minus, Trash2, X } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export function CartDropdown() {
  const { state, dispatch } = useCart()
  const [isOpen, setIsOpen] = useState(false)

  const updateQuantity = (productId: number, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", productId, quantity })
  }

  const removeItem = (productId: number) => {
    dispatch({ type: "REMOVE_FROM_CART", productId })
  }

  return (
    <div className="relative">
      <Button variant="ghost" size="icon" className="relative" onClick={() => setIsOpen(!isOpen)}>
        <ShoppingCart className="h-5 w-5" />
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
                <h3 className="font-semibold text-ocean-deep">Keranjang Belanja</h3>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {state.items.length === 0 ? (
                <div className="p-6 text-center">
                  <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Keranjang Anda kosong</p>
                  <Link href="/shop">
                    <Button className="bg-ocean-deep hover:bg-ocean-wave" onClick={() => setIsOpen(false)}>
                      Mulai Belanja
                    </Button>
                  </Link>
                </div>
              ) : (
                <>
                  <div className="max-h-96 overflow-y-auto">
                    {state.items.map((item) => (
                      <div key={item.product.id} className="p-4 border-b">
                        <div className="flex items-center space-x-3">
                          <Image
                            src={item.product.image || "/placeholder.svg"}
                            alt={item.product.name}
                            width={60}
                            height={60}
                            className="rounded-lg object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm line-clamp-2">{item.product.name}</h4>
                            <p className="text-sm text-gray-600">Rp {(item.product.price || 0).toLocaleString()}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-6 w-6 bg-transparent"
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-6 w-6 bg-transparent"
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-red-500 hover:text-red-700"
                                onClick={() => removeItem(item.product.id)}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          <div className="text-sm font-medium">
                            Rp {((item.product.price || 0) * item.quantity).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 border-t bg-gray-50">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-semibold">Total:</span>
                      <span className="font-bold text-lg text-ocean-deep">
                        Rp {(state.total || 0).toLocaleString()}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <Link href="/cart">
                        <Button
                          variant="outline"
                          className="w-full border-ocean-deep text-ocean-deep bg-transparent"
                          onClick={() => setIsOpen(false)}
                        >
                          Lihat Keranjang
                        </Button>
                      </Link>
                      <Link href="/checkout">
                        <Button className="w-full bg-ocean-deep hover:bg-ocean-wave" onClick={() => setIsOpen(false)}>
                          Checkout
                        </Button>
                      </Link>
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
