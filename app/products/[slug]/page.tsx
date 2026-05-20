import { notFound } from "next/navigation"
import { getProductBySlug, products } from "@/lib/products"
import { ProductDetail } from "@/components/product-detail"

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const product = getProductBySlug(slug)
    if (!product) {
      return { title: "商品が見つかりません | i my me" }
    }
    return {
      title: `${product.name} | i my me`,
      description: product.description,
    }
  })
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  return <ProductDetail product={product} />
}
