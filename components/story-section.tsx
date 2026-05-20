"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const storyParagraphs = [
  {
    text: "妊娠がわかったとき、私の中で何かが変わりました。お腹の中の小さな命のために、自分が口にするものを、もっと大切に選びたいと思うようになったのです。",
  },
  {
    text: "けれど、市販のお菓子の原材料を見ると、知らない添加物がたくさん。「安心して食べられる、シンプルなおやつがほしい」——その想いから、自分で作り始めました。",
  },
  {
    text: "国産の素材、白砂糖を使わない甘み、余計なものを加えない。そんなお菓子を友人に分けたところ、「これ、売ってほしい」という声が。それが i my me のはじまりです。",
  },
]

export function StorySection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2
          className={`font-sans text-2xl md:text-3xl text-foreground text-center mb-16 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          はじまりは、おなかの中の小さな命でした。
        </h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8 order-2 md:order-1">
            {storyParagraphs.map((para, index) => (
              <p
                key={index}
                className={`font-sans text-base md:text-lg leading-relaxed text-foreground transition-all duration-700 ease-out ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                {para.text}
              </p>
            ))}
          </div>

          {/* Image */}
          <div
            className={`relative aspect-[4/5] rounded-lg overflow-hidden order-1 md:order-2 transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <Image
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80"
              alt="Hand-made cookies with natural ingredients"
              fill
              className="object-cover"
              crossOrigin="anonymous"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
