"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Hero banner background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-banner.png"
          alt=""
          fill
          priority
          className="object-center"
        />
        {/* Overlay for text readability */}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 text-center">
        {/* Badge */}
        <div className={`mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"}`}>
          <Sparkles className="h-4 w-4 animate-pulse" />
          <span>Innovative Technology Company</span>
        </div>

        {/* Main headline */}
        <h1 className={`text-balance mx-auto max-w-5xl text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          Innovative Technology{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-primary via-teal-400 to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient-shift_3s_ease-in-out_infinite]">
              Platforms
            </span>
          </span>
          {" "}Built for Growth
        </h1>

        {/* Subheadline */}
        <p className={`mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl transition-all duration-700 delay-400 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          We help you streamline operations, drive efficiency, and achieve sustainable growth.
        </p>

        {/* CTA Buttons */}
        <div className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <Button 
            size="lg" 
            className="group bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 animate-pulse-glow"
            asChild
          >
            <Link href="/platforms">
              Explore Our Platforms
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-border text-foreground hover:bg-secondary px-8 py-6 text-base rounded-full bg-transparent transition-all duration-300"
            asChild
          >
            <Link href="/contact">
              Contact Us
            </Link>
          </Button>
        </div>


      </div>

      {/* Scroll indicator */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-700 delay-800 ${mounted ? "opacity-100" : "opacity-0"}`}>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 rounded-full bg-primary/60 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
