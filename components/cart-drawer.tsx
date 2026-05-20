"use client"

import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet"
import { Minus, Plus, Trash2, ShoppingBag, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice, clearCart } = useCart()

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="bg-background border-border w-full sm:max-w-md flex flex-col">
        <SheetHeader className="border-b border-border pb-4">
          <SheetTitle className="font-sans text-lg text-foreground flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            カート
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <ShoppingBag className="w-16 h-16 text-muted-foreground/50 mb-4" />
            <p className="font-sans text-muted-foreground mb-4">
              カートは空です
            </p>
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              お買い物を続ける
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-4 bg-card rounded-lg border border-border"
                >
                  <div className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      crossOrigin="anonymous"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-sans text-sm text-foreground truncate">
                      {item.product.name}
                    </h4>
                    <p className="font-sans text-xs text-muted-foreground mt-1">
                      {formatPrice(item.product.price)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-sans text-sm w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="ml-auto w-7 h-7 flex items-center justify-center rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <SheetFooter className="border-t border-border pt-4 flex-col gap-4">
              <div className="flex items-center justify-between w-full">
                <span className="font-sans text-muted-foreground">小計</span>
                <span className="font-sans text-lg text-foreground">
                  {formatPrice(totalPrice)}
                </span>
              </div>
              <p className="font-sans text-xs text-muted-foreground text-center">
                送料は購入手続き時に計算されます
              </p>
              <Button
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                asChild
              >
                <Link href="/checkout" onClick={() => setIsOpen(false)}>
                  購入手続きへ
                </Link>
              </Button>
              <button
                onClick={clearCart}
                className="font-sans text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                カートを空にする
              </button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

export function CartButton() {
  const { setIsOpen, totalItems } = useCart()

  return (
    <button
      onClick={() => setIsOpen(true)}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-accent text-accent-foreground rounded-full shadow-lg flex items-center justify-center hover:bg-accent/90 transition-all hover:scale-105"
      aria-label="カートを開く"
    >
      <ShoppingBag className="w-6 h-6" />
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-sans">
          {totalItems}
        </span>
      )}
    </button>
  )
}
