"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { products, categories, formatPrice } from "@/lib/products"
import type { Product, ProductCategory } from "@/lib/products"

function ProductCard({ product, isVisible, delay }: { product: Product; isVisible: boolean; delay: number }) {
  return (
    <div
      className={`group transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square rounded-lg overflow-hidden mb-4 bg-muted">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            crossOrigin="anonymous"
          />
        </div>
        <p className="font-serif text-[10px] text-primary tracking-wider mb-1">{product.nameEn}</p>
        <h4 className="font-sans text-base text-foreground mb-1">{product.name}</h4>
        <p className="font-sans text-sm text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
        <p className="font-sans text-sm text-accent">{formatPrice(product.price)}</p>
      </Link>
      <Button
        asChild
        variant="outline"
        className="mt-4 w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors duration-300"
      >
        <Link href={`/products/${product.slug}`}>詳しく見る</Link>
      </Button>
    </div>
  )
}

function CategorySection({ category, index }: { category: ProductCategory; index: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const categoryProducts = products.filter((p) => p.category === category.id)

  return (
    <div ref={sectionRef} id={category.id} className={`${index > 0 ? "mt-24" : ""}`}>
      <div
        className={`text-center mb-12 transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <p className="font-serif text-xs text-primary tracking-wider mb-2">{category.subtitle}</p>
        <h3 className="font-sans text-xl md:text-2xl text-foreground mb-3">{category.title}</h3>
        <p className="font-sans text-sm text-muted-foreground max-w-md mx-auto">{category.description}</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
        {categoryProducts.map((product, productIndex) => (
          <ProductCard
            key={product.id}
            product={product}
            isVisible={isVisible}
            delay={100 + productIndex * 100}
          />
        ))}
      </div>
    </div>
  )
}

export function ProductsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.2 }
    )

    if (headerRef.current) {
      observer.observe(headerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <div
          ref={headerRef}
          className={`text-center mb-20 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="font-sans text-2xl md:text-3xl text-foreground mb-4">
            おやつの、えらびかた。
          </h2>
          <p className="font-serif text-sm text-muted-foreground tracking-wider">
            How to choose your treats
          </p>
        </div>

        {categories.map((category, index) => (
          <CategorySection key={category.id} category={category} index={index} />
        ))}
      </div>
    </section>
  )
}
