import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "プライバシーポリシー | i my me",
}

export default function PrivacyPage() {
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
          <p className="font-serif text-xs text-primary tracking-wider mb-3">Privacy</p>
          <h1 className="font-sans text-2xl md:text-3xl text-foreground mb-4">
            プライバシーポリシー
          </h1>
          <p className="font-sans text-sm text-muted-foreground">
            合同会社わらいみらい（以下「当社」）は、お客様の個人情報の保護を重要な責務と考え、
            以下のとおりプライバシーポリシーを定めます。
          </p>
        </div>

        <div className="space-y-10 font-sans text-sm text-muted-foreground leading-relaxed">

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第1条（個人情報の定義）</h2>
            <p>
              本ポリシーにおける「個人情報」とは、個人情報保護法に定める個人情報を指し、
              生存する個人に関する情報であって、氏名・生年月日・住所・電話番号・メールアドレス等、
              特定の個人を識別できる情報をいいます。
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第2条（個人情報の収集）</h2>
            <p>当社は、以下の場合に個人情報を収集することがあります。</p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>商品のご注文・お届けに際して</li>
              <li>お問い合わせをいただいた際</li>
              <li>メールマガジン・ニュースレターへのご登録時</li>
              <li>各種キャンペーン・アンケートへのご参加時</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第3条（個人情報の利用目的）</h2>
            <p>収集した個人情報は、以下の目的のみに使用します。</p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>ご注文商品の発送・配送状況のご連絡</li>
              <li>お問い合わせへの回答</li>
              <li>商品・サービスに関するご案内（同意をいただいた場合）</li>
              <li>サービス改善のための分析・統計</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第4条（個人情報の第三者提供）</h2>
            <p>
              当社は、以下の場合を除き、お客様の同意なく個人情報を第三者に提供しません。
            </p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>法令に基づく場合</li>
              <li>人の生命・身体または財産の保護のために必要な場合</li>
              <li>商品の配送のため、運送業者に氏名・住所等を提供する場合</li>
              <li>決済処理のため、決済代行会社に必要情報を提供する場合</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第5条（個人情報の管理）</h2>
            <p>
              当社は、個人情報の漏洩・滅失・毀損の防止のため、適切なセキュリティ対策を講じます。
              個人情報を取り扱う業務に従事する者に対して、適切な監督を行います。
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第6条（Cookieの使用）</h2>
            <p>
              当サイトでは、サービス向上を目的としてCookieを使用することがあります。
              Cookieの使用を拒否することができますが、一部のサービスが利用できなくなる場合があります。
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第7条（個人情報の開示・訂正・削除）</h2>
            <p>
              お客様は、当社が保有する自己の個人情報について、開示・訂正・削除を請求することができます。
              ご希望の場合は下記お問い合わせ先までご連絡ください。
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第8条（プライバシーポリシーの変更）</h2>
            <p>
              当社は、必要に応じて本ポリシーを変更することがあります。
              変更後のポリシーは、当サイト上に掲載した時点から有効となります。
            </p>
          </section>

          <section>
            <h2 className="text-base font-medium text-foreground mb-3">第9条（お問い合わせ）</h2>
            <div className="bg-muted rounded-lg p-6 space-y-1">
              <p className="font-medium text-foreground mb-2">個人情報取扱い事業者</p>
              <p>合同会社わらいみらい</p>
              <p>〒395-0821 長野県飯田市松尾新井6222-1</p>
              <p>TEL：070-8362-7095（平日 9:00〜17:00）</p>
              <p>
                Email：{" "}
                <a href="mailto:info@waraimirai.com" className="text-accent hover:underline">
                  info@waraimirai.com
                </a>
              </p>
            </div>
          </section>

          <p className="text-xs pt-4 border-t border-border">
            制定日：2024年1月1日
          </p>
        </div>
      </main>
    </div>
  )
}
