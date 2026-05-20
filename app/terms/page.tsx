import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "利用規約 | i my me",
}

export default function TermsPage() {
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
          <p className="font-serif text-xs text-primary tracking-wider mb-3">Terms</p>
          <h1 className="font-sans text-2xl md:text-3xl text-foreground mb-4">
            利用規約
          </h1>
          <p className="font-sans text-sm text-muted-foreground">
            本規約は、合同会社わらいみらい（以下「当社」）が運営する
            「i my me」オンラインショップのご利用に関する条件を定めるものです。
            ご購入の前に必ずお読みください。
          </p>
        </div>

        <div className="space-y-10 font-sans text-sm text-muted-foreground leading-relaxed">

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第1条（適用）</h2>
            <p>
              本規約は、お客様が当サイトを利用する際のすべてに適用されます。
              当サイトをご利用いただいた時点で、本規約に同意いただいたものとみなします。
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第2条（ご注文）</h2>
            <ul className="space-y-2 list-disc list-inside">
              <li>ご注文は、カートに商品を入れ、決済を完了した時点で確定となります。</li>
              <li>注文確定後、確認メールをお送りします。メールが届かない場合はお問い合わせください。</li>
              <li>在庫状況により、ご注文をお受けできない場合がございます。</li>
              <li>ご注文確定後のキャンセル・変更はお受けできません。</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第3条（商品について）</h2>
            <ul className="space-y-2 list-disc list-inside">
              <li>商品の写真はイメージです。実際の商品と異なる場合があります。</li>
              <li>当社の商品はすべて白砂糖不使用・添加物不使用ですが、アレルギー情報を必ずご確認ください。</li>
              <li>食品の性質上、開封後はお早めにお召し上がりください。</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第4条（支払い）</h2>
            <ul className="space-y-2 list-disc list-inside">
              <li>お支払いはクレジットカードのみご利用いただけます。</li>
              <li>価格はすべて税込表示です。</li>
              <li>5,000円（税込）以上のご注文は送料無料です。</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第5条（配送）</h2>
            <ul className="space-y-2 list-disc list-inside">
              <li>ご注文後2〜5営業日以内に発送いたします。</li>
              <li>離島・一部地域は追加送料が発生する場合があります。</li>
              <li>配送業者の都合により、お届け日時が変更になる場合があります。</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第6条（返品・交換）</h2>
            <ul className="space-y-2 list-disc list-inside">
              <li>商品到着後7日以内の初期不良・破損・誤配送の場合のみ、返品・交換をお受けします。</li>
              <li>お客様都合による返品・交換はお受けできません（食品のため）。</li>
              <li>返品・交換をご希望の場合は、事前にメールにてご連絡ください。</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第7条（禁止事項）</h2>
            <p>お客様は以下の行為を行ってはなりません。</p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>虚偽の情報を入力してのご注文</li>
              <li>当サイトの運営を妨害する行為</li>
              <li>不正な手段による商品の購入</li>
              <li>当サイトのコンテンツの無断転載・複製</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第8条（免責事項）</h2>
            <p>
              当社は、当サイトの利用に関連して生じた損害について、
              当社の故意または重大な過失による場合を除き、責任を負いません。
              また、当サイトのサービスは予告なく変更・停止される場合があります。
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第9条（準拠法・管轄裁判所）</h2>
            <p>
              本規約は日本法に準拠します。本規約に関する紛争については、
              長野地方裁判所を第一審の専属的合意管轄裁判所とします。
            </p>
          </section>

          <p className="text-xs pt-4 border-t border-border">
            制定日：2024年1月1日
          </p>
        </div>
      </main>
    </div>
  )
}
