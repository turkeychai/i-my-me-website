import Link from "next/link"
import { ChevronLeft, CreditCard, Truck, RefreshCw, MessageCircle } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "お買い物ガイド | i my me",
}

const sections = [
  {
    icon: CreditCard,
    title: "お支払い方法",
    items: [
      {
        heading: "クレジットカード",
        body: "VISA / Mastercard / JCB / American Express\nご利用いただけます。お支払いは注文確定時となります。",
      },
    ],
  },
  {
    icon: Truck,
    title: "配送・送料",
    items: [
      {
        heading: "送料",
        body: "全国一律 500円（税込）\n※5,000円（税込）以上のご注文で送料無料",
      },
      {
        heading: "発送までの日数",
        body: "ご注文後2〜5営業日以内に発送いたします。\n土日祝日はお休みをいただいております。",
      },
      {
        heading: "配送業者",
        body: "ヤマト運輸または佐川急便にてお届けします。\n発送後、追跡番号をメールにてお知らせします。",
      },
    ],
  },
  {
    icon: RefreshCw,
    title: "返品・交換",
    items: [
      {
        heading: "返品・交換をお受けできる場合",
        body: "商品到着日より7日以内に、以下の場合のみ対応いたします。\n・商品の破損・汚損があった場合\n・ご注文と異なる商品が届いた場合\n・初期不良があった場合",
      },
      {
        heading: "お受けできない場合",
        body: "食品のため、お客様都合による返品・交換はお受けできません。\nまた、以下の場合もご対応できかねます。\n・到着より8日以上経過した場合\n・開封済みの商品",
      },
      {
        heading: "返品・交換の手順",
        body: "1. info@waraimirai.com へご連絡\n2. 商品の状態・写真をお送りください\n3. 確認後、交換品の発送または返金をご案内します",
      },
    ],
  },
  {
    icon: MessageCircle,
    title: "お問い合わせ",
    items: [
      {
        heading: "メール",
        body: "info@waraimirai.com\n受付時間：平日 9:00〜17:00（土日祝日除く）\n2営業日以内にご返信いたします。",
      },
    ],
  },
]

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="font-sans text-sm">トップへ戻る</span>
          </Link>
          <Link href="/" className="font-serif text-xl tracking-widest text-foreground">
            i my me
          </Link>
          <div className="w-24" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-12">
          <p className="font-serif text-xs text-primary tracking-wider mb-3">Guide</p>
          <h1 className="font-sans text-2xl md:text-3xl text-foreground mb-4">
            お買い物ガイド
          </h1>
          <p className="font-sans text-sm text-muted-foreground">
            ご注文からお届けまでの流れ、お支払い・配送・返品についてご案内します。
          </p>
        </div>

        <div className="space-y-12">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <div key={section.title}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <h2 className="font-sans text-lg text-foreground">{section.title}</h2>
                </div>

                <div className="space-y-4 pl-11">
                  {section.items.map((item) => (
                    <div key={item.heading} className="bg-card border border-border rounded-lg p-5">
                      <h3 className="font-sans text-sm font-medium text-foreground mb-2">
                        {item.heading}
                      </h3>
                      <p className="font-sans text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Links */}
        <div className="mt-16 pt-8 border-t border-border flex flex-wrap gap-4 justify-center">
          <Link href="/law" className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors">
            特定商取引法に基づく表記
          </Link>
          <span className="text-border">|</span>
          <Link href="/privacy" className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors">
            プライバシーポリシー
          </Link>
          <span className="text-border">|</span>
          <Link href="/terms" className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors">
            利用規約
          </Link>
        </div>
      </main>
    </div>
  )
}
