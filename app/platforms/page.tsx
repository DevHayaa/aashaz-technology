"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import {
  ArrowUpRight,
  Users,
  FileText,
  BarChart3,
  Workflow,
  Globe,
  Layers,
  Zap,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef } from "react"

const platforms = [
  {
    id: "bnr360",
    name: "BnR360",
    tagline: "Integrated Business Solutions Platform",
    description:
      "A comprehensive business solutions platform that modernizes recruitment, bid management, resource planning, and analytics through a single, unified system.",
    longDescription:
      "BnR360 is designed to streamline your entire business operations workflow. From managing talent acquisition to handling complex bid processes, our platform provides a centralized hub for all your operational needs. With powerful analytics and reporting capabilities, you can make data-driven decisions that drive growth.",
    features: [
      {
        icon: Users,
        label: "Recruitment & Talent Management",
        description:
          "Streamline your hiring process with intelligent candidate tracking and management.",
      },
      {
        icon: FileText,
        label: "Bid & Proposal Automation",
        description:
          "Create, manage, and track proposals with automated workflows and templates.",
      },
      {
        icon: Workflow,
        label: "Resource & Workflow Planning",
        description:
          "Optimize resource allocation and project workflows for maximum efficiency.",
      },
      {
        icon: BarChart3,
        label: "Data Insights & Reporting",
        description:
          "Gain actionable insights with comprehensive analytics and custom reports.",
      },
    ],
    benefits: [
      "Reduce administrative overhead by up to 60%",
      "Improve proposal win rates with standardized processes",
      "Real-time visibility into resource utilization",
      "Centralized data management and reporting",
    ],
    image: "/images/bnr360-laptop.png",
    gradient: "from-primary to-teal-400",
    url: "https://bnr360.com/",
  },
  {
    id: "alayrix",
    name: "Alayrix",
    tagline: "Digital Content & Communication Platform",
    description:
      "A modern digital content and communication platform that enables businesses and professionals to create, refine, and scale high-quality content for diverse audiences.",
    longDescription:
      "Alayrix empowers teams to create compelling content at scale. Whether you're developing marketing materials, internal communications, or customer-facing content, our platform provides the tools you need to maintain consistency, quality, and brand voice across all channels.",
    features: [
      {
        icon: Layers,
        label: "Content Creation & Enhancement",
        description:
          "Create and refine content with intelligent editing and enhancement tools.",
      },
      {
        icon: Globe,
        label: "Multilingual Communication",
        description:
          "Reach global audiences with built-in translation and localization features.",
      },
      {
        icon: Zap,
        label: "Digital Publishing & Scalability",
        description:
          "Publish content across multiple channels with ease and consistency.",
      },
    ],
    benefits: [
      "Accelerate content production by 3x",
      "Maintain brand consistency across all channels",
      "Reach global audiences with localization support",
      "Streamline content approval workflows",
    ],
    image: "/images/alayrix-laptop.png",
    gradient: "from-teal-400 to-primary",
    url: "https://alayrix.com/",
  },
]

const stats = [
  { label: "Platforms", value: "2" },
  { label: "Features", value: "10" },
  { label: "Benefits", value: "8" },
  { label: "Users", value: "500+" },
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

export default function PlatformsPage() {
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
              Our Digital Products
            </div>
            <h1
              className="animate-fade-up delay-100 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance"
            >
              Platforms Built for{" "}
              <span
                className="bg-gradient-to-r from-primary via-teal-400 to-primary bg-[length:200%_auto] bg-clip-text text-transparent"
                style={{ animation: "gradient-shift 4s ease-in-out infinite" }}
              >
                Modern Business
              </span>
            </h1>
            <p className="animate-fade-up delay-200 mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
              We proudly own and manage digital platforms designed to simplify
              operations, enhance productivity, and support business growth.
            </p>
          </div>


        </div>
      </section>

      {/* Platform Sections */}
      {platforms.map((platform, index) => (
        <section
          key={platform.id}
          id={platform.id}
          className={`py-24 sm:py-32 ${index % 2 === 1 ? "bg-secondary/30" : ""} overflow-hidden`}
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            {/* Platform Header */}
            <div data-animate className="mx-auto max-w-3xl text-center mb-20">
              <div
                className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${platform.gradient} px-5 py-2 text-sm font-semibold text-primary-foreground shadow-lg`}
              >
                <Sparkles className="h-4 w-4" />
                {platform.name}
              </div>
              <h2 className="mt-6 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
                {platform.tagline}
              </h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                {platform.description}
              </p>
            </div>

            <div
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Image Side */}
              <div data-animate className="relative">
                {/* Decorative ring */}
                <div className="absolute -top-6 -left-6 w-full h-full" />

                {/* Main image */}
                <div className="relative z-10">
                  <Image
                    src={platform.image || "/placeholder.svg"}
                    alt={platform.name}
                    width={800}
                    height={500}
                    className="w-full h-auto object-contain transition-transform duration-700 hover:scale-105"
                  />
                  {/* Gradient overlay */}
                 
                </div>

              

                {/* Floating feature badge */}
                <div className="absolute -top-3 right-4 sm:right-12 z-20 rounded-full border border-border bg-card px-4 py-2 shadow-lg animate-float delay-500">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {platform.features.length} Features
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div>
                {/* Long description */}
                <p
                  data-animate
                  className="text-lg text-muted-foreground leading-relaxed"
                >
                  {platform.longDescription}
                </p>

                {/* Benefits */}
                <div data-animate className="mt-10">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-primary flex items-center gap-2">
                    <div className="w-6 h-0.5 bg-primary" />
                    Key Benefits
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {platform.benefits.map((benefit) => (
                      <li key={benefit} className="group flex items-start gap-3">
                        <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary">
                          <CheckCircle2 className="h-3 w-3 text-primary transition-colors group-hover:text-primary-foreground" />
                        </div>
                        <span className="text-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div data-animate className="mt-10">
                  <Button
                    size="lg"
                    className="group rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8"
                    asChild
                  >
                    <a href={platform.url} target="_blank" rel="noopener noreferrer">
                      Explore {platform.name}
                      <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {platform.features.map((feature, fIndex) => (
                <div
                  key={feature.label}
                  data-animate
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                >
                  {/* Top accent */}
                  <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-teal-400 transition-all duration-500 group-hover:w-full" />

                  {/* Number */}
                  <span className="text-5xl font-bold text-muted-foreground/10 transition-colors group-hover:text-primary/15">
                    {String(fIndex + 1).padStart(2, "0")}
                  </span>

                  {/* Icon */}
                  <div className="mt-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/20">
                    <feature.icon className="h-6 w-6 text-primary transition-colors group-hover:text-primary-foreground" />
                  </div>

                  {/* Content */}
                  <h4 className="mt-4 font-semibold text-foreground">
                    {feature.label}
                  </h4>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Bottom blur */}
                  <div className="absolute -bottom-6 -right-6 h-20 w-20 rounded-full bg-primary/10 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div
            data-animate
            className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-8 text-center md:p-16"
          >
            {/* Decorative */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl text-balance">
                Ready to Get Started?
              </h3>
              <p className="mt-6 text-muted-foreground max-w-2xl mx-auto text-lg">
                Contact us to learn more about how our platforms can transform
                your business operations.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  className="group rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 animate-pulse-glow"
                  asChild
                >
                  <Link href="/contact">
                    Contact Us Today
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
