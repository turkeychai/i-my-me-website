"use client"

import Image from "next/image"
import { ScrollIndicator } from "./scroll-indicator"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1920&q=80"
          alt="Warm cookies on wooden table with natural sunlight"
          fill
          className="object-cover"
          priority
          crossOrigin="anonymous"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-background/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground tracking-widest mb-8 opacity-0 animate-[fadeIn_1s_ease-out_0.2s_forwards]">
          i my me
        </h1>
        <p className="font-sans text-lg md:text-2xl text-foreground mb-4 opacity-0 animate-[fadeIn_1s_ease-out_0.5s_forwards]">
          わたしとあなたに、やさしいおやつを。
        </p>
        <p className="font-serif text-sm md:text-base text-muted-foreground tracking-wider opacity-0 animate-[fadeIn_1s_ease-out_0.8s_forwards]">
          additive-free baked sweets
        </p>
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </section>
  )
}
