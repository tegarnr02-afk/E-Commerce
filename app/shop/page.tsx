"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Waves, Search, Star, ShoppingCart, Heart, Grid, List, Leaf, Shield, SlidersHorizontal } from "lucide-react"
import { products } from "@/lib/products-data"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"
import { CartDropdown } from "@/components/cart-dropdown"
import type { Product } from "@/lib/types"

export default function ShopPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("featured")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState([0, 100000])
  const [filters, setFilters] = useState({
    isHalal: false,
    isOrganic: false,
    isSustainable: false,
    inStock: false,
  })

  const maxPrice = Math.max(...products.map((p) => p.price))

  const { dispatch: cartDispatch } = useCart()
  const { dispatch: wishlistDispatch, isInWishlist } = useWishlist()

  const addToCart = (product: Product) => {
    cartDispatch({ type: "ADD_TO_CART", product })
  }

  const toggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) {
      wishlistDispatch({ type: "REMOVE_FROM_WISHLIST", productId: product.id })
    } else {
      wishlistDispatch({ type: "ADD_TO_WISHLIST", product })
    }
  }

  const buyNow = (product: Product) => {
    // Add to cart and redirect to checkout
    cartDispatch({ type: "ADD_TO_CART", product })
    window.location.href = "/checkout"
  }

  const shareProduct = (product: Product) => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: `${window.location.origin}/shop/${product.id}`,
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${window.location.origin}/shop/${product.id}`)
      alert("Link produk telah disalin ke clipboard!")
    }
  }

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch =
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
        const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
        const matchesHalal = !filters.isHalal || product.isHalal
        const matchesOrganic = !filters.isOrganic || product.isOrganic
        const matchesSustainable = !filters.isSustainable || product.isSustainable
        const matchesStock = !filters.inStock || product.stock > 0

        return (
          matchesSearch &&
          matchesCategory &&
          matchesPrice &&
          matchesHalal &&
          matchesOrganic &&
          matchesSustainable &&
          matchesStock
        )
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "price-low":
            return a.price - b.price
          case "price-high":
            return b.price - a.price
          case "rating":
            return b.rating - a.rating
          case "newest":
            return b.id - a.id
          case "featured":
          default:
            return b.featured ? 1 : -1
        }
      })
  }, [searchTerm, selectedCategory, sortBy, priceRange, filters])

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
              <Link href="/shop" className="text-ocean-coral font-medium">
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
          <h1 className="text-3xl font-bold text-ocean-deep mb-2">Produk Laut Berkualitas</h1>
          <p className="text-gray-600">Temukan berbagai produk olahan laut berkelanjutan dari Madura</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Cari produk..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Produk Unggulan</SelectItem>
                  <SelectItem value="newest">Terbaru</SelectItem>
                  <SelectItem value="price-low">Harga Terendah</SelectItem>
                  <SelectItem value="price-high">Harga Tertinggi</SelectItem>
                  <SelectItem value="rating">Rating Tertinggi</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="border-ocean-deep text-ocean-deep"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filter
              </Button>

              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={viewMode === "grid" ? "bg-ocean-deep" : ""}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={viewMode === "list" ? "bg-ocean-deep" : ""}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <h4 className="font-medium text-ocean-deep mb-3">Rentang Harga</h4>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={maxPrice}
                    step={1000}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Rp {priceRange[0].toLocaleString()}</span>
                    <span>Rp {priceRange[1].toLocaleString()}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-ocean-deep mb-3">Sertifikasi</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="halal"
                        checked={filters.isHalal}
                        onCheckedChange={(checked) => setFilters({ ...filters, isHalal: !!checked })}
                      />
                      <label htmlFor="halal" className="text-sm flex items-center">
                        <Shield className="h-4 w-4 mr-1 text-ocean-seaweed" />
                        Halal
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="organic"
                        checked={filters.isOrganic}
                        onCheckedChange={(checked) => setFilters({ ...filters, isOrganic: !!checked })}
                      />
                      <label htmlFor="organic" className="text-sm flex items-center">
                        <Leaf className="h-4 w-4 mr-1 text-green-500" />
                        Organik
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-ocean-deep mb-3">Keberlanjutan</h4>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="sustainable"
                      checked={filters.isSustainable}
                      onCheckedChange={(checked) => setFilters({ ...filters, isSustainable: !!checked })}
                    />
                    <label htmlFor="sustainable" className="text-sm">
                      Produk Berkelanjutan
                    </label>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-ocean-deep mb-3">Ketersediaan</h4>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="inStock"
                      checked={filters.inStock}
                      onCheckedChange={(checked) => setFilters({ ...filters, inStock: !!checked })}
                    />
                    <label htmlFor="inStock" className="text-sm">
                      Tersedia
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Menampilkan {filteredProducts.length} dari {products.length} produk
          </p>
        </div>

        {/* Products Grid/List */}
        {viewMode === "grid" ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-0"
              >
                <div className="relative overflow-hidden">
                  <Link href={`/shop/${product.id}`}>
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={300}
                      height={300}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </Link>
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
                  <Button
                    variant="ghost"
                    size="icon"
                    className={`absolute top-4 right-4 bg-white/80 hover:bg-white ${
                      isInWishlist(product.id) ? "text-red-500" : "text-gray-600"
                    }`}
                    onClick={() => toggleWishlist(product)}
                  >
                    <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? "fill-current" : ""}`} />
                  </Button>
                </div>

                <CardContent className="p-6">
                  <Link href={`/shop/${product.id}`}>
                    <h3 className="font-semibold text-ocean-deep mb-2 group-hover:text-ocean-coral transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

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

                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-lg font-bold text-ocean-deep">Rp {product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through ml-2">
                          Rp {product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Button
                      size="sm"
                      className="w-full bg-ocean-deep hover:bg-ocean-wave"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Tambah ke Keranjang
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full border-ocean-coral text-ocean-coral hover:bg-ocean-coral hover:text-white bg-transparent"
                      onClick={() => buyNow(product)}
                    >
                      Beli Sekarang
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-0"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-6">
                    <div className="relative flex-shrink-0">
                      <Link href={`/shop/${product.id}`}>
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={200}
                          height={200}
                          className="w-32 h-32 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
                      <div className="absolute top-2 left-2 flex flex-col gap-1">
                        {product.isHalal && (
                          <Badge className="bg-ocean-seaweed text-white text-xs">
                            <Shield className="h-3 w-3 mr-1" />
                            Halal
                          </Badge>
                        )}
                        {product.isOrganic && (
                          <Badge className="bg-green-500 text-white text-xs">
                            <Leaf className="h-3 w-3 mr-1" />
                            Organik
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Link href={`/shop/${product.id}`}>
                            <h3 className="text-xl font-semibold text-ocean-deep mb-2 group-hover:text-ocean-coral transition-colors">
                              {product.name}
                            </h3>
                          </Link>
                          <p className="text-gray-600 mb-4 line-clamp-3">{product.description}</p>

                          <div className="flex items-center space-x-4 mb-4">
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm text-gray-600 ml-1">
                                {product.rating} ({product.reviews} ulasan)
                              </span>
                            </div>
                            <span className="text-sm text-gray-500">{product.sold} terjual</span>
                            <span className="text-sm text-gray-500">Berat: {product.weight}</span>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {product.benefits.slice(0, 3).map((benefit, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {benefit}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="text-right ml-6">
                          <div className="mb-4">
                            <span className="text-2xl font-bold text-ocean-deep">
                              Rp {product.price.toLocaleString()}
                            </span>
                            {product.originalPrice && (
                              <div className="text-sm text-gray-400 line-through">
                                Rp {product.originalPrice.toLocaleString()}
                              </div>
                            )}
                          </div>

                          <div className="flex flex-col gap-2">
                            <Button className="bg-ocean-deep hover:bg-ocean-wave" onClick={() => addToCart(product)}>
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              Tambah ke Keranjang
                            </Button>
                            <Button
                              variant="outline"
                              className="border-ocean-coral text-ocean-coral hover:bg-ocean-coral hover:text-white bg-transparent"
                              onClick={() => buyNow(product)}
                            >
                              Beli Sekarang
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className={`border-ocean-deep hover:bg-ocean-deep hover:text-white bg-transparent ${
                                isInWishlist(product.id) ? "text-red-500 border-red-500" : "text-ocean-deep"
                              }`}
                              onClick={() => toggleWishlist(product)}
                            >
                              <Heart className={`h-4 w-4 mr-2 ${isInWishlist(product.id) ? "fill-current" : ""}`} />
                              Wishlist
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Produk tidak ditemukan</h3>
            <p className="text-gray-600 mb-6">Coba ubah kata kunci pencarian atau filter</p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
                setFilters({
                  isHalal: false,
                  isOrganic: false,
                  isSustainable: false,
                  inStock: false,
                })
                setPriceRange([0, maxPrice])
              }}
            >
              Reset Filter
            </Button>
          </div>
        )}

        {/* Load More */}
        {filteredProducts.length > 0 && (
          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="border-ocean-deep text-ocean-deep hover:bg-ocean-deep hover:text-white bg-transparent"
            >
              Muat Lebih Banyak
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
