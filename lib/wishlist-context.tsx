"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"
import type { Product, WishlistState } from "./types"

type WishlistAction =
  | { type: "ADD_TO_WISHLIST"; product: Product }
  | { type: "REMOVE_FROM_WISHLIST"; productId: number }
  | { type: "CLEAR_WISHLIST" }
  | { type: "LOAD_WISHLIST"; wishlist: WishlistState }

const WishlistContext = createContext<{
  state: WishlistState
  dispatch: React.Dispatch<WishlistAction>
  isInWishlist: (productId: number) => boolean
} | null>(null)

const initialState: WishlistState = {
  items: [],
  itemCount: 0,
}

function wishlistReducer(state: WishlistState, action: WishlistAction): WishlistState {
  switch (action.type) {
    case "ADD_TO_WISHLIST": {
      const existingItem = state.items.find((item) => item.product.id === action.product.id)
      if (existingItem) {
        return state // Already in wishlist
      }

      const newItems = [...state.items, { product: action.product, addedAt: new Date() }]
      return { items: newItems, itemCount: newItems.length }
    }

    case "REMOVE_FROM_WISHLIST": {
      const newItems = state.items.filter((item) => item.product.id !== action.productId)
      return { items: newItems, itemCount: newItems.length }
    }

    case "CLEAR_WISHLIST":
      return initialState

    case "LOAD_WISHLIST":
      return action.wishlist

    default:
      return state
  }
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(wishlistReducer, initialState)

  const isInWishlist = (productId: number) => {
    return state.items.some((item) => item.product.id === productId)
  }

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem("wishlist")
    if (savedWishlist) {
      try {
        const parsedWishlist = JSON.parse(savedWishlist)
        dispatch({ type: "LOAD_WISHLIST", wishlist: parsedWishlist })
      } catch (error) {
        console.error("Failed to load wishlist from localStorage:", error)
      }
    }
  }, [])

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(state))
  }, [state])

  return <WishlistContext.Provider value={{ state, dispatch, isInWishlist }}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}
