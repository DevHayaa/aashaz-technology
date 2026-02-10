"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Target, Eye, Lightbulb, TrendingUp, Users, Globe, ArrowRight, Sparkles, Shield, Zap } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { PassionSection } from "@/components/passion-section"
import { useEffect, useRef } from "react"

const features = [
  {
    icon: Lightbulb,
    title: "Technical Expertise",
    description: "A skilled team focused on innovation and technical excellence.",
    color: "from-primary to-teal-400",
    stat: "10+",
    statLabel: "Experts",
  },
  {
    icon: TrendingUp,
    title: "Scalable Platforms",
    description: "Future-ready digital solutions designed to grow with your business.",
    color: "from-teal-400 to-cyan-400",
    stat: "99%",
    statLabel: "Uptime",
  },
  {
    icon: Target,
    title: "Strong Focus",
    description: "Deep commitment to innovation, performance, and measurable results.",
    color: "from-cyan-400 to-primary",
    stat: "100%",
    statLabel: "Dedicated",
  },
  {
    icon: Eye,
    title: "Long-term Vision",
    description: "Strategic product development aimed at sustainable success.",
    color: "from-primary to-emerald-400",
    stat: "5+",
    statLabel: "Years",
  },
]

const values = [
  {
    icon: Sparkles,
    title: "Innovation",
    description: "We constantly push boundaries to create cutting-edge solutions that redefine industry standards.",
    gradient: "from-primary/20 to-teal-400/20",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with our partners and clients to achieve shared goals and mutual growth.",
    gradient: "from-teal-400/20 to-cyan-400/20",
  },
  {
    icon: Shield,
    title: "Excellence",
    description: "We maintain the highest standards in everything we build, ensuring quality at every step.",
    gradient: "from-cyan-400/20 to-primary/20",
  },
  {
    icon: Zap,
    title: "Growth",
    description: "We focus on sustainable growth for both our company and our clients through strategic innovation.",
    gradient: "from-primary/20 to-emerald-400/20",
  },
]

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view")
          }
        }
      },
      { threshold: 0.1 }
    )

    const el = ref.current
    if (el) {
      const children = el.querySelectorAll(".scroll-animate")
      for (const child of children) {
        observer.observe(child)
      }
    }

    return () => observer.disconnect()
  }, [])

  return ref
}

export default function AboutPage() {
  const strengthsRef = useScrollAnimation()
  const valuesRef = useScrollAnimation()
  const heroRef = useScrollAnimation()
  const missionRef = useScrollAnimation()
  const ctaRef = useScrollAnimation()

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden">
        {/* Hero banner background */}
        <div className="absolute inset-0">
          <Image src="/images/hero-banner.png" alt="" fill priority className="object-center" />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-6">
                <Sparkles className="h-3.5 w-3.5" />
                About Aashaz Technology
              </span>
            </div>
            <h1 className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Who We{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-primary via-teal-400 to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient-shift_3s_ease-in-out_infinite]">
                  Are
                </span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 12" preserveAspectRatio="none">
                  <path d="M0,8 Q25,0 50,8 Q75,16 100,8" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary/30" />
                </svg>
              </span>
            </h1>
            <p className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-200 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0 mt-8 text-lg leading-8 text-muted-foreground sm:text-xl max-w-2xl mx-auto">
              Aashaz Technology is a technology company committed to creating digital platforms 
              that deliver measurable business value. We operate as a parent company, developing and managing 
              our own technology products while continuously investing in innovation and growth.
            </p>
          </div>
        </div>
      </section>

      {/* Passion Section */}
      <PassionSection />

      {/* Mission & Vision */}
      <section ref={missionRef} className="py-24 sm:py-32 bg-secondary/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/5 rounded-full blur-3xl" />
        
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0 text-sm font-semibold uppercase tracking-widest text-primary">
              Our Purpose
            </h2>
            <p className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0 mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Mission & Vision
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="scroll-animate opacity-0 -translate-x-8 transition-all duration-700 delay-200 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-x-0 group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/20">
                  <Target className="h-7 w-7 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-foreground">Our Mission</h3>
                <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
                  To design and deliver digital platforms that help businesses improve efficiency, 
                  make smarter decisions, and achieve sustainable growth.
                </p>
              </div>
            </div>

            <div className="scroll-animate opacity-0 translate-x-8 transition-all duration-700 delay-300 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-x-0 group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/20">
                  <Eye className="h-7 w-7 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-foreground">Our Vision</h3>
                <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
                  To become a trusted technology group known for innovative platforms, 
                  strong digital ecosystems, and long-term value creation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Strengths - Modern Creative */}
      <section ref={strengthsRef} className="py-24 sm:py-32 relative overflow-hidden">
        {/* Background accents */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent rounded-full" />
        
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-20">
            <h2 className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0 text-sm font-semibold uppercase tracking-widest text-primary">
              Our Strengths
            </h2>
            <p className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0 mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Why Choose Aashaz Technology
            </p>
            <p className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-200 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0 mt-6 text-lg text-muted-foreground">
              Our unique advantages that set us apart in delivering exceptional digital solutions.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`scroll-animate opacity-0 translate-y-12 transition-all duration-700 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0`}
                style={{ transitionDelay: `${(index + 1) * 150}ms` }}
              >
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2">
                  {/* Top gradient line */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} transform origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100`} />
                  
                  {/* Stat badge */}
                  <div className="absolute top-6 right-6 flex flex-col items-end">
                    <span className="text-2xl font-bold bg-gradient-to-r from-primary to-teal-400 bg-clip-text text-transparent">
                      {feature.stat}
                    </span>
                    <span className="text-xs text-muted-foreground">{feature.statLabel}</span>
                  </div>

                  {/* Icon with animated background */}
                  <div className="relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-500 group-hover:bg-primary group-hover:rounded-xl group-hover:shadow-lg group-hover:shadow-primary/25">
                      <feature.icon className="h-7 w-7 text-primary transition-colors duration-500 group-hover:text-primary-foreground" />
                    </div>
                    {/* Animated ring */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-primary/0 transition-all duration-500 group-hover:border-primary/20 group-hover:scale-125 group-hover:rounded-xl" />
                  </div>

                  {/* Content */}
                  <h4 className="mt-6 text-lg font-bold text-foreground">{feature.title}</h4>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{feature.description}</p>

                  {/* Bottom decorative element */}
                  <div className={`absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br ${feature.color} opacity-0 blur-xl transition-all duration-500 group-hover:opacity-10 group-hover:-bottom-4 group-hover:-right-4`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Drives Us - Modern Creative */}
      <section ref={valuesRef} className="py-24 sm:py-32 bg-secondary/30 relative overflow-hidden">
        {/* Background shapes */}
        <div className="absolute top-20 -left-20 w-40 h-40 border border-primary/10 rounded-full" />
        <div className="absolute top-40 -left-10 w-20 h-20 border border-primary/10 rounded-full" />
        <div className="absolute bottom-20 -right-20 w-40 h-40 border border-primary/10 rounded-full" />
        <div className="absolute bottom-40 -right-10 w-20 h-20 border border-primary/10 rounded-full" />
        
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-20">
            <h2 className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0 text-sm font-semibold uppercase tracking-widest text-primary">
              What Drives Us
            </h2>
            <p className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0 mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Our Core Values
            </p>
            <p className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-200 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0 mt-6 text-lg text-muted-foreground">
              The principles that guide every decision we make and every product we build.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="scroll-animate opacity-0 translate-y-12 transition-all duration-700 ease-out [&.in-view]:opacity-100 [&.in-view]:translate-y-0"
                style={{ transitionDelay: `${(index + 1) * 150}ms` }}
              >
                <div className="group relative text-center h-full">
                  {/* Connecting line (hidden on last) */}
                  {index < values.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/20 to-transparent" />
                  )}

                  {/* Numbered badge */}
                  <div className="absolute -top-3 -right-1 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-110">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* Icon container */}
                  <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
                    {/* Outer animated ring */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${value.gradient} transition-all duration-500 group-hover:scale-110 group-hover:rounded-xl`} />
                    {/* Rotating border on hover */}
                    <div className="absolute -inset-1 rounded-2xl border border-dashed border-primary/0 transition-all duration-700 group-hover:border-primary/30 group-hover:rotate-45 group-hover:rounded-xl" />
                    {/* Icon */}
                    <div className="relative flex h-full w-full items-center justify-center rounded-2xl border border-border bg-card transition-all duration-500 group-hover:border-primary/30 group-hover:rounded-xl group-hover:shadow-lg">
                      <value.icon className="h-8 w-8 text-primary transition-transform duration-500 group-hover:scale-110" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="mt-8 text-xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">{value.title}</h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{value.description}</p>

                  {/* Bottom animated bar */}
                  <div className="mx-auto mt-6 h-1 w-0 rounded-full bg-gradient-to-r from-primary to-teal-400 transition-all duration-500 group-hover:w-16" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-teal-400/5 rounded-full blur-3xl animate-float delay-500" />
        
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="scroll-animate opacity-0 scale-95 transition-all duration-700 ease-out [&.in-view]:opacity-100 [&.in-view]:scale-100 relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-10 text-center md:p-16">
            {/* Gradient border glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/10 via-transparent to-teal-400/10" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            
            <div className="relative">
              <h3 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
                Want to Learn More?
              </h3>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
                Explore our platforms or get in touch to discuss how we can help transform your business.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg"
                  className="group rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 shadow-lg shadow-primary/20 transition-shadow hover:shadow-xl hover:shadow-primary/30"
                  asChild
                >
                  <Link href="/platforms">
                    Explore Platforms
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="rounded-full border-border text-foreground hover:bg-secondary bg-transparent px-8"
                  asChild
                >
                  <Link href="/contact">
                    Contact Us
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
