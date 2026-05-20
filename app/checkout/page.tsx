"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronLeft, Minus, Plus, Trash2 } from "lucide-react"

export default function CheckoutPage() {
  const { items, updateQuantity, removeItem, totalPrice } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const shippingCost = totalPrice >= 5000 ? 0 : 500
  const grandTotal = totalPrice + shippingCost

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Shopify checkout would be integrated here
    await new Promise((resolve) => setTimeout(resolve, 1500))
    alert("Shopifyチェックアウトへ遷移します")
    setIsSubmitting(false)
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
        <h1 className="font-sans text-2xl text-foreground mb-4">カートは空です</h1>
        <p className="font-sans text-muted-foreground mb-8">商品を追加してください</p>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/">お買い物を続ける</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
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

      <main className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="font-sans text-2xl md:text-3xl text-foreground mb-8">ご注文内容</h1>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 p-4 bg-card rounded-lg border border-border"
              >
                <div className="relative w-24 h-24 rounded-md overflow-hidden flex-shrink-0">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    crossOrigin="anonymous"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${item.product.slug}`}
                    className="font-sans text-foreground hover:text-accent transition-colors"
                  >
                    {item.product.name}
                  </Link>
                  <p className="font-sans text-sm text-muted-foreground mt-1">
                    {formatPrice(item.product.price)}
                  </p>
                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-sans text-sm w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="ml-auto text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-sans text-foreground">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg border border-border p-6 sticky top-6">
              <h2 className="font-sans text-lg text-foreground mb-6">ご注文の概要</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between font-sans text-sm">
                  <span className="text-muted-foreground">小計</span>
                  <span className="text-foreground">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between font-sans text-sm">
                  <span className="text-muted-foreground">送料</span>
                  <span className="text-foreground">
                    {shippingCost === 0 ? "無料" : formatPrice(shippingCost)}
                  </span>
                </div>
                {totalPrice < 5000 && (
                  <p className="font-sans text-xs text-primary">
                    あと{formatPrice(5000 - totalPrice)}で送料無料
                  </p>
                )}
                <div className="border-t border-border pt-3 flex justify-between font-sans">
                  <span className="text-foreground">合計</span>
                  <span className="text-lg text-accent">{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="email" className="font-sans text-sm text-foreground">
                    メールアドレス
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    className="mt-1"
                    placeholder="your@email.com"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "処理中..." : "購入手続きへ進む"}
                </Button>

                <p className="font-sans text-xs text-muted-foreground text-center">
                  Shopifyの安全なチェックアウトに遷移します
                </p>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
