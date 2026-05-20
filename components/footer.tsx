"use client"

import Link from "next/link"

const mainLinks = [
  { label: "ブランドについて", href: "/#story" },
  { label: "商品一覧", href: "/#products" },
  { label: "定期便", href: "/#subscription" },
  { label: "ギフト", href: "/#gift" },
  { label: "お買い物ガイド", href: "/guide" },
]

const legalLinks = [
  { label: "特定商取引法に基づく表記", href: "/law" },
  { label: "プライバシーポリシー", href: "/privacy" },
  { label: "利用規約", href: "/terms" },
]

export function Footer() {
  return (
    <footer className="py-16 px-6 bg-background border-t border-border">
      <div className="max-w-5xl mx-auto text-center">
        <h3 className="font-serif text-2xl md:text-3xl text-foreground tracking-widest mb-8">
          i my me
        </h3>

        {/* メインナビ */}
        <nav className="flex flex-wrap justify-center gap-6 md:gap-8 mb-6">
          {mainLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* 法的ページリンク */}
        <nav className="flex flex-wrap justify-center gap-4 md:gap-6 mb-10">
          {legalLinks.map((link, index) => (
            <span key={link.label} className="flex items-center gap-4">
              <Link
                href={link.href}
                className="font-sans text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
              {index < legalLinks.length - 1 && (
                <span className="text-xs text-border">|</span>
              )}
            </span>
          ))}
        </nav>

        {/* 運営会社 */}
        <p className="font-sans text-xs text-muted-foreground mb-1">
          運営：合同会社わらいみらい
        </p>
        <p className="font-sans text-xs text-muted-foreground">
          © 2024 i my me. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
