"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import type { Product } from "@/lib/products"
import { formatPrice, categories } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Minus, Plus, ShoppingBag, Check } from "lucide-react"

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)
  const { addItem } = useCart()

  const category = categories.find((c) => c.id === product.category)

  const handleAddToCart = () => {
    addItem(product, quantity)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="font-sans text-sm">戻る</span>
          </Link>
          <Link href="/" className="font-serif text-xl tracking-widest text-foreground">
            i my me
          </Link>
          <div className="w-16" />
        </div>
      </header>

      <main className="pt-24 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8 opacity-0 animate-[fadeIn_0.6s_ease-out_forwards]">
            <ol className="flex items-center gap-2 font-sans text-xs text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  ホーム
                </Link>
              </li>
              <li>/</li>
              {category && (
                <>
                  <li>
                    <Link
                      href={`/#${category.id}`}
                      className="hover:text-foreground transition-colors"
                    >
                      {category.title}
                    </Link>
                  </li>
                  <li>/</li>
                </>
              )}
              <li className="text-foreground">{product.name}</li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image Gallery */}
            <div className="space-y-4 opacity-0 animate-[fadeIn_0.6s_ease-out_0.1s_forwards]">
              {/* Main Image */}
              <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover transition-opacity duration-500"
                  priority
                  crossOrigin="anonymous"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 h-20 rounded-md overflow-hidden transition-all duration-300 ${
                      selectedImage === index
                        ? "ring-2 ring-accent ring-offset-2 ring-offset-background"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover"
                      crossOrigin="anonymous"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              {/* Title & Price */}
              <div className="opacity-0 animate-[fadeIn_0.6s_ease-out_0.2s_forwards]">
                <p className="font-serif text-xs text-primary tracking-wider mb-2">
                  {product.nameEn}
                </p>
                <h1 className="font-sans text-2xl md:text-3xl text-foreground mb-4">
                  {product.name}
                </h1>
                <p className="font-sans text-2xl text-accent">
                  {formatPrice(product.price)}
                  <span className="text-sm text-muted-foreground ml-2">（税込）</span>
                </p>
              </div>

              {/* Description */}
              <div className="opacity-0 animate-[fadeIn_0.6s_ease-out_0.3s_forwards]">
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {product.longDescription}
                </p>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="space-y-4 opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
                <div className="flex items-center gap-4">
                  <span className="font-sans text-sm text-foreground">数量</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors"
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-sans text-lg w-8 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-10 h-10 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <Button
                  onClick={handleAddToCart}
                  className={`w-full h-14 text-base transition-all duration-300 ${
                    isAdded
                      ? "bg-primary hover:bg-primary text-primary-foreground"
                      : "bg-accent hover:bg-accent/90 text-accent-foreground"
                  }`}
                  disabled={isAdded}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-5 h-5 mr-2" />
                      カートに追加しました
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5 mr-2" />
                      カートに追加
                    </>
                  )}
                </Button>
              </div>

              {/* Product Details */}
              <div className="space-y-6 pt-8 border-t border-border opacity-0 animate-[fadeIn_0.6s_ease-out_0.5s_forwards]">
                <div>
                  <h3 className="font-sans text-sm text-foreground mb-2">原材料</h3>
                  <p className="font-sans text-sm text-muted-foreground">
                    {product.ingredients.join("、")}
                  </p>
                </div>

                <div>
                  <h3 className="font-sans text-sm text-foreground mb-2">アレルギー</h3>
                  <p className="font-sans text-sm text-muted-foreground">
                    {product.allergens.join("、")}
                  </p>
                </div>

                <div>
                  <h3 className="font-sans text-sm text-foreground mb-2">保存方法</h3>
                  <p className="font-sans text-sm text-muted-foreground">{product.storage}</p>
                </div>

                <div>
                  <h3 className="font-sans text-sm text-foreground mb-2">賞味期限</h3>
                  <p className="font-sans text-sm text-muted-foreground">{product.shelfLife}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
