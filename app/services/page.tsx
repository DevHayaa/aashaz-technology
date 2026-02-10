"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import {
  Code2,
  Shield,
  Cpu,
  Compass,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Rocket,
  Settings,
  Users,
  Sparkles,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef } from "react"

const services = [
  {
    icon: Code2,
    title: "Product Development",
    description:
      "We design and develop robust digital products with a strong emphasis on usability, efficiency, and growth.",
    features: [
      "Full-stack web and mobile development",
      "User-centered design approach",
      "Agile development methodology",
      "Quality assurance and testing",
      "Continuous integration and deployment",
    ],
  },
  {
    icon: Shield,
    title: "Technology Solutions",
    description:
      "We deliver modern, secure, and efficient technology solutions that align with evolving business needs.",
    features: [
      "Cloud infrastructure and migration",
      "Security and compliance solutions",
      "API development and integration",
      "Database design and optimization",
      "Performance optimization",
    ],
  },
  {
    icon: Cpu,
    title: "Platform Innovation",
    description:
      "Our platforms leverage automation, data insights, and smart design to help organizations operate smarter and faster.",
    features: [
      "Process automation solutions",
      "Data analytics and insights",
      "AI and machine learning integration",
      "Custom platform development",
      "Scalability and performance",
    ],
  },
  {
    icon: Compass,
    title: "Strategic Consulting",
    description:
      "We provide expert guidance to help businesses adopt the right technology strategies for sustainable success.",
    features: [
      "Technology roadmap development",
      "Digital transformation strategy",
      "Architecture review and planning",
      "Vendor selection and management",
      "Change management support",
    ],
  },
]

const highlights = [
  {
    letter: "P",
    title: "Product Development",
    description:
      "We build high-quality digital products using modern frameworks and agile development practices.",
    image: "/images/service-product.jpg",
  },
  {
    letter: "T",
    title: "Technology Solutions",
    description:
      "Secure and scalable technology solutions for cloud, APIs, and infrastructure optimization.",
    image: "/images/service-tech.jpg",
  },
  {
    letter: "I",
    title: "Platform Innovation",
    description:
      "Smart platforms powered by automation, analytics, and intelligent design for modern businesses.",
    image: "/images/service-innovation.jpg",
  },
]

const process = [
  {
    icon: Lightbulb,
    title: "Discovery",
    description:
      "We start by understanding your business goals, challenges, and requirements through in-depth consultation.",
  },
  {
    icon: Settings,
    title: "Planning",
    description:
      "We develop a comprehensive roadmap with clear milestones, timelines, and deliverables.",
  },
  {
    icon: Rocket,
    title: "Execution",
    description:
      "Our team builds and implements solutions using best practices and agile methodologies.",
  },
  {
    icon: Users,
    title: "Support",
    description:
      "We provide ongoing support and optimization to ensure long-term success.",
  },
]

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up")
            entry.target.classList.remove("opacity-0")
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    )
    const children = el.querySelectorAll("[data-animate]")
    for (const child of children) {
      child.classList.add("opacity-0")
      observer.observe(child)
    }
    return () => observer.disconnect()
  }, [])
  return ref
}

export default function ServicesPage() {
  const animRef = useScrollAnimation()

  return (
    <main ref={animRef} className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden">
        {/* Hero banner background */}
        <div className="absolute inset-0">
          <Image src="/images/hero-banner.png" alt="" fill priority className="object-center" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <Sparkles className="h-4 w-4" />
              What We Do
            </div>
            <h1 className="animate-fade-up delay-100 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Our{" "}
              <span
                className="bg-gradient-to-r from-primary via-teal-400 to-primary bg-[length:200%_auto] bg-clip-text text-transparent"
                style={{ animation: "gradient-shift 4s ease-in-out infinite" }}
              >
                Services
              </span>
            </h1>
            <p className="animate-fade-up delay-200 mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
              At Aashaz Technology, we focus on building technology platforms
              that are designed for performance, security, and long-term
              scalability.
            </p>
          </div>
        </div>
      </section>

      {/* Discover Section */}
      <section className="py-24 sm:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Illustration */}
            <div data-animate className="relative flex items-center justify-center">
              <Image
                src="/images/scalable-platforms.png"
                alt="Scalable cloud platforms illustration"
                width={500}
                height={500}
                className="w-full max-w-md h-full"
              />
            </div>

            {/* Right - Content */}
            <div>
              <div data-animate className="flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-primary/40">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <Cpu className="h-7 w-7 text-primary" />
                </div>
              </div>

              <div data-animate className="mt-6 flex items-center gap-3">
                <div className="w-8 h-0.5 bg-primary" />
                <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                  Discover More Now
                </span>
              </div>

              <h2 data-animate className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
                Building Scalable Platforms for Modern Business
              </h2>

              <p data-animate className="mt-6 text-muted-foreground leading-relaxed text-lg">
                We design platforms that help businesses automate operations,
                leverage data insights, and scale with confidence. Our approach
                combines technical excellence with strategic thinking.
              </p>

              <div data-animate className="mt-8 space-y-4">
                {[
                  "End-to-end product development and deployment",
                  "Cloud-native architecture for maximum scalability",
                  "Data-driven insights for smarter decisions",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                      <ArrowRight className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <span className="font-medium text-foreground">{point}</span>
                  </div>
                ))}
              </div>

              <div data-animate className="mt-10">
                <Button
                  size="lg"
                  className="bg-foreground text-background hover:bg-foreground/90 px-8 uppercase tracking-wider text-sm font-semibold"
                  asChild
                >
                  <Link href="/contact">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-24 sm:py-32 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div data-animate className="mx-auto max-w-2xl text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              Core Focus Areas
            </div>
            <p className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What Sets Us Apart
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                data-animate
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30"
              >
                {/* Decorative square */}
                <div className="absolute top-0 right-0 w-4 h-4 bg-primary/60 transition-all duration-300 group-hover:w-6 group-hover:h-6" />

                {/* Image + Letter */}
                <div className="flex items-center gap-5">
                  <div className="relative flex-shrink-0">
                    <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-border">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        width={120}
                        height={120}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="absolute -top-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-lg">
                      {item.letter}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {item.title}
                  </h3>
                </div>

                <p className="mt-5 text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div data-animate className="mx-auto max-w-2xl text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              What We Offer
            </div>
            <p className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Comprehensive Technology Services
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((service, index) => (
              <div
                key={service.title}
                data-animate
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
              >
                {/* Animated top border */}
                <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-teal-400 transition-all duration-500 group-hover:w-full" />

                {/* Number */}
                <div className="absolute top-6 right-6 text-7xl font-bold text-muted-foreground/10 transition-colors group-hover:text-primary/15 leading-none">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Icon */}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/20">
                  <service.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>

                <h3 className="relative z-10 mt-6 text-2xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="relative z-10 mt-4 text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                <ul className="relative z-10 mt-6 space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 sm:py-32 bg-secondary/30 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div data-animate className="mx-auto max-w-2xl text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-4">
              How We Work
            </div>
            <p className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Process
            </p>
            <p className="mt-6 text-lg text-muted-foreground">
              We follow a structured approach to ensure successful project
              delivery.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <div key={step.title} data-animate className="group relative">
                <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 h-full">
                  {/* Top accent */}
                  <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-teal-400 transition-all duration-500 group-hover:w-full" />

                  {/* Number + Icon */}
                  <div className="flex items-center gap-4">
                    <span className="text-4xl font-bold text-primary/20 transition-colors duration-300 group-hover:text-primary/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/20">
                      <step.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
                    </div>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>

                  {/* Bottom blur */}
                  <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div
            data-animate
            className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-8 text-center md:p-16"
          >
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl text-balance">
                Ready to Transform Your Business?
              </h3>
              <p className="mt-6 text-muted-foreground max-w-2xl mx-auto text-lg">
                Our team brings together technical excellence, strategic
                thinking, and a deep understanding of modern business challenges.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  className="group rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 animate-pulse-glow"
                  asChild
                >
                  <Link href="/contact">
                    Start Your Project
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-border text-foreground hover:bg-secondary px-8 bg-transparent"
                  asChild
                >
                  <Link href="/about">Learn About Us</Link>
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
