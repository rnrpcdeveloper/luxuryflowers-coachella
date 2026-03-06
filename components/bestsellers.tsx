'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Heart, ShoppingCart } from 'lucide-react'

interface BestsellerItem {
  id: string
  name: string
  price: number
  rating: number
  reviews: number
  image: string
  isFavorite?: boolean
}

export function Bestsellers() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const bestsellerItems: BestsellerItem[] = [
    {
      id: '1',
      name: 'Red Romance Bouquet',
      price: 89.99,
      rating: 4.9,
      reviews: 234,
      image: 'https://images.unsplash.com/photo-1518895949389-7d71bcdd2f20?w=500&h=500&fit=crop',
    },
    {
      id: '2',
      name: 'Sunny Day Arrangement',
      price: 79.99,
      rating: 4.8,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=500&h=500&fit=crop',
    },
    {
      id: '3',
      name: 'Garden Dream Collection',
      price: 99.99,
      rating: 5.0,
      reviews: 312,
      image: 'https://images.unsplash.com/photo-1549927065-cb4c6e688c30?w=500&h=500&fit=crop',
    },
    {
      id: '4',
      name: 'Tropical Paradise Mix',
      price: 94.99,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=500&h=500&fit=crop',
    },
  ]

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(id)) {
        newFavorites.delete(id)
      } else {
        newFavorites.add(id)
      }
      return newFavorites
    })
  }

  return (
    <section id="bestsellers" className="bg-background py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold">
              Customer Favorites
            </span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">Bestselling Arrangements</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the flower arrangements our customers love most. Handpicked selections that bring joy to every occasion.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellerItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-lg overflow-hidden border border-muted hover:border-accent transition-all duration-300 hover:shadow-xl"
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(item.id)}
                  className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all duration-200"
                  aria-label="Add to favorites"
                >
                  <Heart
                    className={`w-5 h-5 transition-all duration-200 ${
                      favorites.has(item.id)
                        ? 'fill-accent text-accent'
                        : 'text-muted-foreground hover:text-accent'
                    }`}
                  />
                </button>

                {/* Add to Cart Button - appears on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <button className="bg-accent text-accent-foreground px-6 py-2 rounded font-bold flex items-center gap-2 hover:opacity-90 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="font-bold text-foreground text-lg mb-2 line-clamp-2">
                  {item.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-sm ${
                          i < Math.floor(item.rating)
                            ? 'text-accent'
                            : 'text-muted'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {item.rating} ({item.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="pt-3 border-t border-muted">
                  <p className="text-2xl font-bold text-accent">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <button className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded font-bold hover:opacity-90 transition-opacity">
            View All Arrangements
          </button>
        </div>
      </div>
    </section>
  )
}
