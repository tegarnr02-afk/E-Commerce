"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Waves } from "lucide-react"
import { blogPosts } from "@/lib/blog-data"

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("latest")

  const filteredPosts = useMemo(() => {
    return blogPosts
      .filter((post) => {
        const matchesSearch =
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
        const matchesCategory = selectedCategory === "all" || post.category.id === selectedCategory
        return matchesSearch && matchesCategory
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "popular":
            return b.views - a.views
          case "liked":
            return b.likes - a.likes
          case "latest":
          default:
            return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        }
      })
  }, [searchTerm, selectedCategory, sortBy])

  const featuredPosts = blogPosts.filter((post) => post.featured).slice(0, 3)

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
              <Link href="/blog" className="text-ocean-coral font-medium">
                Blog
              </Link>
              <Link href="/contact" className="text-ocean-deep hover:text-ocean-coral transition-colors">
                Kontak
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

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-ocean-deep mb-4">Blog Ibu Laut</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Jelajahi dunia kelautan Indonesia melalui artikel-artikel inspiratif tentang kelestarian laut, komunitas
            nelayan, dan inovasi produk laut berkelanjutan
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Featured Posts */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-ocean-deep">Artikel Unggulan</h2>
            <Badge className="bg-ocean-coral text-white">Featured</Badge>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <Card
                key={post.id}
                className="group overflow-hidden border-0 hover:shadow-xl transition-all duration-300"
              >
                <Link href={`/blog/${post.slug}`}>
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                <div className="p-6 space-y-3">
                  <div className="flex items-center text-xs text-gray-500">
                    <span>{new Date(post.publishedAt).toLocaleDateString("id-ID")}</span>
                    <span className="mx-2">•</span>
                    <span>{post.readTime} menit baca</span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="font-semibold text-ocean-deep leading-tight group-hover:text-ocean-coral transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-gray-600 text-sm line-clamp-3">{post.excerpt}</p>

                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="ghost" className="text-ocean-deep hover:text-ocean-coral p-0">
                      Baca Selengkapnya
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
