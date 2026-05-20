"use client"

import { useEffect, useRef, useState } from "react"

const commitments = [
  {
    icon: (
      <svg
        className="w-10 h-10 text-accent"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="24" cy="24" r="16" />
        <path d="M16 24h16M24 16v16" strokeLinecap="round" />
        <path d="M18 18l12 12M30 18l-12 12" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
    title: "白砂糖不使用",
    subtitle: "No white sugar",
    description: "きび砂糖やメープルシロップなど、自然な甘みだけを使用しています。",
  },
  {
    icon: (
      <svg
        className="w-10 h-10 text-accent"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M24 8C20 8 16 12 16 20c0 10 8 20 8 20s8-10 8-20c0-8-4-12-8-12z" />
        <path d="M24 14v12M20 20h8" strokeLinecap="round" />
      </svg>
    ),
    title: "添加物不使用",
    subtitle: "No food additives",
    description: "保存料、着色料、香料など、余計な添加物は一切使いません。",
  },
  {
    icon: (
      <svg
        className="w-10 h-10 text-accent"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <ellipse cx="24" cy="32" rx="14" ry="8" />
        <path d="M24 8v16M18 12c0-4 3-4 6-4s6 0 6 4M16 16h16" strokeLinecap="round" />
        <path d="M24 24c-2 0-4 2-4 4" strokeLinecap="round" />
      </svg>
    ),
    title: "国産素材",
    subtitle: "Domestic Japanese ingredients",
    description: "小麦粉、卵、バターなど、できる限り国産の素材を選んでいます。",
  },
]

export function CommitmentSection() {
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
    <section ref={sectionRef} className="py-24 md:py-32 px-6 bg-muted">
      <div className="max-w-5xl mx-auto">
        <h2
          className={`font-sans text-2xl md:text-3xl text-foreground text-center mb-4 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          i my me の3つの約束
        </h2>
        <p
          className={`font-serif text-sm text-muted-foreground text-center mb-16 tracking-wider transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "100ms" }}
        >
          Our three commitments
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {commitments.map((item, index) => (
            <div
              key={index}
              className={`bg-card p-8 rounded-lg text-center transition-all duration-700 ease-out hover:shadow-md ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="flex justify-center mb-6">{item.icon}</div>
              <h3 className="font-sans text-lg text-foreground mb-1">{item.title}</h3>
              <p className="font-serif text-xs text-accent mb-4 tracking-wider">
                {item.subtitle}
              </p>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
