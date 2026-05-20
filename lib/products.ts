export interface Product {
  id: string
  slug: string
  name: string
  nameEn: string
  description: string
  longDescription: string
  price: number
  images: string[]
  category: "mail" | "subscription" | "gift"
  ingredients: string[]
  allergens: string[]
  storage: string
  shelfLife: string
}

export interface ProductCategory {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  heroImage: string
  products: Product[]
}

export const products: Product[] = [
  // じぶん用メール便
  {
    id: "otameshi-set",
    slug: "otameshi-set",
    name: "おためしセット",
    nameEn: "Trial Set",
    description: "初めての方に。人気の3種類を少しずつ。",
    longDescription: "i my meの人気焼き菓子を少しずつ試せる、初めての方にぴったりのセットです。プレーンクッキー、きなこクッキー、ココアクッキーの3種類が入っています。すべて白砂糖不使用、添加物不使用で、国産小麦と北海道産バターを使用した、からだにやさしいお菓子です。",
    price: 1200,
    images: [
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80",
      "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=800&q=80",
      "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=800&q=80",
    ],
    category: "mail",
    ingredients: ["国産小麦粉", "北海道産バター", "てんさい糖", "有機ココアパウダー", "国産きなこ", "自然塩"],
    allergens: ["小麦", "乳"],
    storage: "直射日光、高温多湿を避けて保存してください",
    shelfLife: "製造日より30日",
  },
  {
    id: "teiban-cookie-5",
    slug: "teiban-cookie-5",
    name: "定番クッキー5袋",
    nameEn: "Classic Cookies 5pc",
    description: "プレーン、ココア、きなこなど定番の味わい。",
    longDescription: "毎日のおやつにぴったりの、定番クッキー5袋セットです。プレーン2袋、ココア1袋、きなこ1袋、紅茶1袋の組み合わせ。一つひとつ丁寧に手作りしたクッキーは、素材のやさしい甘みと香りをお楽しみいただけます。メール便でポストにお届けするので、お受け取りの手間もありません。",
    price: 1800,
    images: [
      "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=800&q=80",
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80",
      "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=800&q=80",
    ],
    category: "mail",
    ingredients: ["国産小麦粉", "北海道産バター", "てんさい糖", "有機ココアパウダー", "国産きなこ", "有機紅茶", "自然塩"],
    allergens: ["小麦", "乳"],
    storage: "直射日光、高温多湿を避けて保存してください",
    shelfLife: "製造日より30日",
  },
  // 定期便
  {
    id: "tsukigawari-oyatsu",
    slug: "tsukigawari-oyatsu",
    name: "月替わりおやつ便",
    nameEn: "Monthly Treats",
    description: "季節の素材を使った、その月だけの特別なお菓子。",
    longDescription: "毎月届く、季節を感じるお菓子の定期便です。春はさくら、夏はレモン、秋は栗やさつまいも、冬は柚子やりんごなど、旬の素材を使った焼き菓子をお届けします。定番の焼き菓子に加え、その月だけの限定品も入った特別な詰め合わせです。",
    price: 2800,
    images: [
      "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=800&q=80",
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800&q=80",
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80",
    ],
    category: "subscription",
    ingredients: ["国産小麦粉", "北海道産バター", "てんさい糖", "季節の素材", "自然塩"],
    allergens: ["小麦", "乳"],
    storage: "直射日光、高温多湿を避けて保存してください",
    shelfLife: "製造日より14日",
  },
  {
    id: "maternity-teikibin",
    slug: "maternity-teikibin",
    name: "マタニティ定期便",
    nameEn: "Maternity Monthly",
    description: "妊婦さんに嬉しい栄養を考えたお菓子をお届け。",
    longDescription: "妊娠中のからだにやさしい、栄養を考えた焼き菓子の定期便です。鉄分を含むほうれん草クッキーや、葉酸豊富なアボカドケーキなど、マタニティ期に嬉しいお菓子をセレクト。甘さ控えめで、つわり中でも食べやすいと好評です。",
    price: 3200,
    images: [
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800&q=80",
      "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=800&q=80",
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80",
    ],
    category: "subscription",
    ingredients: ["国産小麦粉", "北海道産バター", "てんさい糖", "国産ほうれん草パウダー", "自然塩"],
    allergens: ["小麦", "乳"],
    storage: "直射日光、高温多湿を避けて保存してください",
    shelfLife: "製造日より14日",
  },
  // ギフトボックス
  {
    id: "shussan-iwai-gift",
    slug: "shussan-iwai-gift",
    name: "出産祝いギフト",
    nameEn: "Baby Celebration Gift",
    description: "新しい命の誕生を祝う、やさしい贈り物。",
    longDescription: "赤ちゃんの誕生を祝う、特別なギフトボックスです。授乳中のお母さんにも安心して召し上がっていただける、添加物不使用の焼き菓子をたっぷり詰め合わせました。可愛らしいオリジナルボックスに入れてお届けします。のし対応も可能です。",
    price: 4500,
    images: [
      "https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=800&q=80",
      "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&q=80",
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80",
    ],
    category: "gift",
    ingredients: ["国産小麦粉", "北海道産バター", "てんさい糖", "有機ココアパウダー", "国産きなこ", "自然塩"],
    allergens: ["小麦", "乳"],
    storage: "直射日光、高温多湿を避けて保存してください",
    shelfLife: "製造日より21日",
  },
  {
    id: "kisetsu-assort",
    slug: "kisetsu-assort",
    name: "季節のアソート",
    nameEn: "Seasonal Assortment",
    description: "人気の焼き菓子を詰め合わせた、華やかなギフト。",
    longDescription: "季節の焼き菓子を華やかに詰め合わせた、贈り物にぴったりのアソートボックスです。定番のクッキーに加え、季節限定の焼き菓子も入った贅沢な内容。大切な方への感謝の気持ちを込めて、心を込めてお作りします。",
    price: 3800,
    images: [
      "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&q=80",
      "https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=800&q=80",
      "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=800&q=80",
    ],
    category: "gift",
    ingredients: ["国産小麦粉", "北海道産バター", "てんさい糖", "季節の素材", "自然塩"],
    allergens: ["小麦", "乳"],
    storage: "直射日光、高温多湿を避けて保存してください",
    shelfLife: "製造日より21日",
  },
]

export const categories: ProductCategory[] = [
  {
    id: "mail",
    slug: "mail",
    title: "じぶん用メール便",
    subtitle: "For Yourself",
    description: "毎日のご褒美に、ひとつずつ。ポストにお届けするので、受け取りの手間もありません。",
    heroImage: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=1200&q=80",
    products: products.filter((p) => p.category === "mail"),
  },
  {
    id: "subscription",
    slug: "subscription",
    title: "定期便",
    subtitle: "Monthly Subscription",
    description: "毎月、あなたのもとへ届く幸せ。季節を感じる、特別なお菓子の定期便。",
    heroImage: "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=1200&q=80",
    products: products.filter((p) => p.category === "subscription"),
  },
  {
    id: "gift",
    slug: "gift",
    title: "ギフトボックス",
    subtitle: "Gift Box",
    description: "大切なひとへ、気持ちをつめた箱。心を込めた贈り物に。",
    heroImage: "https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=1200&q=80",
    products: products.filter((p) => p.category === "gift"),
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return categories.find((c) => c.slug === slug)
}

export function formatPrice(price: number): string {
  return `¥${price.toLocaleString()}`
}
