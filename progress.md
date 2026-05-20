# i my me — 進捗ログ

> ブランド: 無添加おやつ / 妊娠・授乳中ママ・健康志向女性向け

---

## 現在のフェーズ

**Phase 1 — サイト構築（ローカル動作確認済み）**

---

## 作業ログ

### 2026-05-18

#### 決定事項
- **技術構成確定**: Next.js 14 (App Router) + shadcn/ui + Tailwind CSS v4 + Shopify Headless (後フェーズ)
- **デプロイ先**: Vercel
- **カラーパレット確定（3色・くすみカラー）**:
  - ベース: くすみホワイト `#F4EFE6`
  - メイン: セージグリーン `#8A9E84`
  - アクセント: テラコッタ `#C27A5B`
- **フォント確定**:
  - 英字見出し: Cormorant Garamond (Google Fonts)
  - 日本語: Noto Serif JP / Noto Sans JP
- **商品カテゴリ確定（3種）**:
  - じぶん用メール便（少量・手軽）
  - 定期便（月次サブスク）
  - ギフトボックス（出産祝い・誕生日）
- **参考サイト**: https://shiroishi-yougashiten.com/（ストーリー性・アニメーション）

#### 実装完了
- [x] Next.js プロジェクト基盤セットアップ（v0ダウンロードZIPベース）
- [x] globals.css — ブランドカラー・フォント変数設定
- [x] app/layout.tsx — Google Fonts読み込み
- [x] components/loading-screen.tsx — ローディングアニメーション（1.5秒フェードイン→フェードアウト）
- [x] hooks/use-scroll-reveal.ts — スクロールトリガーフック（Intersection Observer）
- [x] app/page.tsx — 全セクション実装:
  - Navigation（固定ヘッダー）
  - Hero（フルスクリーン・テキスト浮き上がり）
  - Story（スクロールで行ごとに出現）
  - 3つの約束（セージグリーン背景）
  - Products 3カテゴリ（仮画像・ホバーアニメーション）
  - Instagram枠（6グリッド）
  - Footer（ダーク背景）
- [x] ローカル動作確認（http://localhost:3000）

#### ソースコード場所
```
C:\Users\user\Desktop\AI開発用\.claude\worktrees\zen-wilson-e7e28a\web-projects\i-my-me\src\
```

---

## 次にやること

- [ ] Vercelデプロイ（URLを発行して外から見られるようにする）
- [ ] 実際の商品写真に差し替え
- [ ] ロゴ制作・差し替え
- [ ] Shopifyアカウント作成 → Storefront API連携（Phase 2）
- [ ] ドメイン取得（例: i-my-me.jp）
- [ ] Instagram / X / TikTok アカウント開設

---

## 未決定事項

- [ ] 正式ロゴデザイン
- [ ] ドメイン名
- [ ] Shopifyアカウント（まだ未作成）
