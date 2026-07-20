"use client"

import { useState } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Navbar } from "@/components/navbar"
import { Heart, Share2, Star, MapPin, Package, Truck, Shield, Plus, Minus, ShoppingCart, Zap } from "lucide-react"
import { products } from "@/lib/products-data"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"

interface ProductDetailPageProps {
  params: {
    id: string
  }
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  const { dispatch: cartDispatch } = useCart()
  const { dispatch: wishlistDispatch, isInWishlist } = useWishlist()

  const product = products.find((p) => p.id === Number.parseInt(params.id))

  if (!product) {
    notFound()
  }

  // ---- SAFE FALL-BACKS -------------------------------------------------
  const tags = product?.tags ?? [] // always an array
  const productImages = product?.images?.length ? product.images : [product.image] // at least one image
  // ---------------------------------------------------------------------

  // Fallback seller data if the field is missing
  const sellerName = product?.seller ?? "Penjual"

  const isWishlisted = isInWishlist(product.id)

  const addToCart = () => {
    cartDispatch({ type: "ADD_TO_CART", product, quantity })
    alert(`${product.name} berhasil ditambahkan ke keranjang!`)
  }

  const buyNow = () => {
    cartDispatch({ type: "ADD_TO_CART", product, quantity })
    window.location.href = "/checkout"
  }

  const toggleWishlist = () => {
    if (isWishlisted) {
      wishlistDispatch({ type: "REMOVE_FROM_WISHLIST", productId: product.id })
    } else {
      wishlistDispatch({ type: "ADD_TO_WISHLIST", product })
    }
  }

  const shareProduct = async () => {
    const shareData = {
      title: product.name,
      text: `Lihat produk ${product.name} di Ibu Laut`,
      url: window.location.href,
    }

    try {
      // Check if Web Share API is supported and available
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData)
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(window.location.href)
        alert("Link produk berhasil disalin ke clipboard!")
      }
    } catch (error) {
      // If Web Share API fails or user cancels, fallback to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href)
        alert("Link produk berhasil disalin ke clipboard!")
      } catch (clipboardError) {
        // Final fallback - show the URL
        alert(`Bagikan link ini: ${window.location.href}`)
      }
    }
  }

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  // Mock additional images for gallery
  // const productImages = [product.image, product.image, product.image]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-ocean-deep">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-ocean-deep">
            Marketplace
          </Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-white">
              <Image
                src={productImages[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex space-x-2">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? "border-ocean-deep" : "border-gray-200"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 1}`}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{product.rating}</span>
                  <span className="text-gray-600">({product.reviews} ulasan)</span>
                </div>
                <Badge variant="secondary">{product.category}</Badge>
              </div>
              <div className="text-3xl font-bold text-ocean-deep mb-4">Rp {(product.price || 0).toLocaleString()}</div>
            </div>

            <Separator />

            {/* Seller Info */}
            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-ocean-deep rounded-full flex items-center justify-center">
                <span className="text-white font-bold">{sellerName.charAt(0)}</span>
              </div>
              <div>
                <h3 className="font-semibold">{sellerName}</h3>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-1" />
                  {product.location}
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Deskripsi Produk</h3>
                <p className="text-gray-700">{product.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Stok:</span>
                  <span className="ml-2 font-medium">{product.stock} unit</span>
                </div>
                <div>
                  <span className="text-gray-600">Berat:</span>
                  <span className="ml-2 font-medium">{product.weight}g</span>
                </div>
                <div>
                  <span className="text-gray-600">Dimensi:</span>
                  <span className="ml-2 font-medium">{product.dimensions}</span>
                </div>
                <div>
                  <span className="text-gray-600">Kategori:</span>
                  <span className="ml-2 font-medium">{product.category}</span>
                </div>
              </div>

              {/* Tags */}
              <div>
                <h4 className="font-medium mb-2">Tags:</h4>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <Separator />

            {/* Quantity Selector */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Jumlah</label>
                <div className="flex items-center space-x-3">
                  <Button variant="outline" size="icon" onClick={decrementQuantity} disabled={quantity <= 1}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={incrementQuantity}
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                  <span className="text-sm text-gray-600">Stok tersedia: {product.stock}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <div className="flex space-x-3">
                  <Button
                    onClick={addToCart}
                    className="flex-1 bg-white border-2 border-ocean-deep text-ocean-deep hover:bg-ocean-deep hover:text-white"
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Tambah ke Keranjang
                  </Button>
                  <Button
                    onClick={buyNow}
                    className="flex-1 bg-ocean-deep hover:bg-ocean-wave"
                    disabled={product.stock === 0}
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Beli Sekarang
                  </Button>
                </div>

                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={toggleWishlist}
                    className={`flex-1 ${
                      isWishlisted ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100" : "hover:bg-gray-50"
                    }`}
                  >
                    <Heart className={`h-4 w-4 mr-2 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
                    {isWishlisted ? "Hapus dari Favorit" : "Tambah ke Favorit"}
                  </Button>
                  <Button variant="outline" onClick={shareProduct} className="flex-1 bg-transparent">
                    <Share2 className="h-4 w-4 mr-2" />
                    Bagikan
                  </Button>
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3 flex items-center">
                  <Truck className="h-5 w-5 mr-2 text-ocean-deep" />
                  Informasi Pengiriman
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <Package className="h-4 w-4 mr-2 text-gray-400" />
                    <span>Gratis ongkir untuk pembelian di atas Rp 100.000</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="h-4 w-4 mr-2 text-gray-400" />
                    <span>Garansi produk segar dan berkualitas</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">Produk Serupa</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products
              .filter((p) => p.category === product.category && p.id !== product.id)
              .slice(0, 4)
              .map((relatedProduct) => (
                <Card key={relatedProduct.id} className="group hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <Link href={`/shop/${relatedProduct.id}`}>
                      <div className="aspect-square overflow-hidden rounded-t-lg">
                        <Image
                          src={relatedProduct.image || "/placeholder.svg"}
                          alt={relatedProduct.name}
                          width={300}
                          height={300}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                    </Link>
                    <div className="p-4">
                      <Link href={`/shop/${relatedProduct.id}`}>
                        <h3 className="font-semibold line-clamp-2 group-hover:text-ocean-deep">
                          {relatedProduct.name}
                        </h3>
                      </Link>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-lg font-bold text-ocean-deep">
                          Rp {(relatedProduct.price || 0).toLocaleString()}
                        </span>
                        <div className="flex items-center text-sm text-gray-600">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                          {relatedProduct.rating}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
