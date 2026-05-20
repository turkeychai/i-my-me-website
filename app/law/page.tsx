import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記 | i my me",
}

const lawItems = [
  { label: "販売業者", value: "合同会社わらいみらい" },
  { label: "運営責任者", value: "富田亮" },
  { label: "所在地", value: "〒395-0821 長野県飯田市松尾新井6222-1" },
  {
    label: "電話番号",
    value: "070-8362-7095\n受付時間：平日 9:00〜17:00（土日祝日除く）",
  },
  { label: "メールアドレス", value: "info@waraimirai.com" },
  { label: "販売価格", value: "各商品ページに記載（税込）" },
  {
    label: "送料",
    value: "全国一律500円\n※5,000円（税込）以上のご注文で送料無料",
  },
  {
    label: "支払方法",
    value: "クレジットカード（VISA / Mastercard / JCB / American Express）",
  },
  { label: "支払時期", value: "注文確定時" },
  {
    label: "商品の引渡し時期",
    value: "ご注文後2〜5営業日以内に発送いたします",
  },
  { label: "申込みの有効期限", value: "ご注文日を含めて7日間" },
  {
    label: "返品・交換について",
    value:
      "商品到着日より7日以内の初期不良・破損・誤配送の場合のみ返品・交換をお受けします。\nお客様都合による返品・交換はお受けできません。\nご返品の際は事前にメールにてご連絡ください。",
  },
  {
    label: "特別条件",
    value: "食品のため、お客様のご都合による返品はお断りしております。",
  },
]

export default function LawPage() {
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
          <p className="font-serif text-xs text-primary tracking-wider mb-3">Legal</p>
          <h1 className="font-sans text-2xl md:text-3xl text-foreground mb-4">
            特定商取引法に基づく表記
          </h1>
          <p className="font-sans text-sm text-muted-foreground">
            特定商取引に関する法律第11条に基づき、以下の通り表記します。
          </p>
        </div>

        <div className="border border-border rounded-lg overflow-hidden">
          {lawItems.map((item, index) => (
            <div
              key={item.label}
              className={`grid md:grid-cols-3 ${
                index !== lawItems.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="bg-muted px-6 py-4 md:py-5">
                <p className="font-sans text-sm font-medium text-foreground">{item.label}</p>
              </div>
              <div className="md:col-span-2 px-6 py-4 md:py-5">
                <p className="font-sans text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="font-sans text-xs text-muted-foreground mt-8 text-center">
          ご不明な点は{" "}
          <a
            href="mailto:info@waraimirai.com"
            className="text-accent hover:underline"
          >
            info@waraimirai.com
          </a>{" "}
          までお問い合わせください。
        </p>
      </main>
    </div>
  )
}
