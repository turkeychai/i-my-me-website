"use client"

import { useState } from "react"
import { LoadingScreen } from "@/components/loading-screen"
import { HeroSection } from "@/components/hero-section"
import { StorySection } from "@/components/story-section"
import { CommitmentSection } from "@/components/commitment-section"
import { ProductsSection } from "@/components/products-section"
import { InstagramSection } from "@/components/instagram-section"
import { Footer } from "@/components/footer"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      <LoadingScreen onComplete={() => setIsLoading(false)} />
      
      <main
        className={`transition-opacity duration-500 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
      >
        <HeroSection />
        <StorySection />
        <CommitmentSection />
        <ProductsSection />
        <InstagramSection />
        <Footer />
      </main>
    </>
  )
}
