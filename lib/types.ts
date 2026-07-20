export interface Product {
  id: number
  name: string
  price: number
  image: string
  description: string
  category: string
  stock: number
  rating: number
  reviews: number
  seller: string
  location: string
  weight: number
  dimensions: string
  tags: string[]
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartState {
  items: CartItem[]
  total: number
  itemCount: number
}

export interface WishlistItem {
  product: Product
  addedAt: Date
}

export interface WishlistState {
  items: WishlistItem[]
  itemCount: number
}
