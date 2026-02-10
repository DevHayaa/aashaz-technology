"use client"

import React from "react"

import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code2, Shield, Cpu, Compass } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

const services = [
  {
    icon: Code2,
    title: "Product Development",
    description: "Robust digital products with emphasis on usability and growth.",
  },
  {
    icon: Shield,
    title: "Technology Solutions",
    description: "Modern, secure solutions aligned with business needs.",
  },
  {
    icon: Cpu,
    title: "Platform Innovation",
    description: "Automation and smart design for smarter operations.",
  },
  {
    icon: Compass,
    title: "Strategic Consulting",
    description: "Expert guidance for sustainable technology success.",
  },
]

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

function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, inView } = useInView()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${className} ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroSection />
      
      {/* Services Preview Section */}
      <section className="py-24 sm:py-32 bg-secondary/30 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
                What We Do
              </h2>
              <p className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
                Services We Provide For Our Customers
              </p>
            </div>
          </AnimatedSection>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <AnimatedSection key={service.title} delay={i * 150}>
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 flex flex-col justify-between transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 hover:-translate-y-2 h-full">
                  {/* Icon */}
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/25">
                      <service.icon className="h-7 w-7 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                    </div>

                    {/* Title */}
                    <h3 className="mt-6 text-xl font-bold text-foreground">{service.title}</h3>

                    {/* Description */}
                    <p className="mt-3 text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>

                  {/* View Service Link */}
                  <Link 
                    href="/services" 
                    className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline transition-colors"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/30 transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:scale-110">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    View Service
                  </Link>

                  {/* Decorative circle accent */}
                  <div className="absolute -bottom-6 -right-6 h-20 w-20 rounded-full bg-primary/15 transition-all duration-500 group-hover:scale-150 group-hover:bg-primary/10" />
                  <div className="absolute -bottom-3 -right-3 h-10 w-10 rounded-full bg-primary/25 transition-all duration-500 group-hover:scale-125 group-hover:bg-primary/20" />
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={600}>
            <div className="mt-14 text-center">
              <Button 
                size="lg"
                className="group rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                asChild
              >
                <Link href="/services">
                  Explore All Services
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Platforms Preview */}
      <section className="py-24 sm:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
                Our Platforms
              </h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Technology Products That Drive Results
              </p>
            </div>
          </AnimatedSection>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {/* BnR360 Card */}
            <AnimatedSection delay={100}>
              <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                
                {/* Animated top border */}
                <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-teal-400 transition-all duration-700 group-hover:w-full" />
                
                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-teal-400 px-4 py-1.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20">
                    BnR360
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-foreground">Integrated Business Solutions</h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    An all-in-one platform that modernizes recruitment, manages bids, optimizes resource planning, and provides actionable analytics, all in a single, integrated solution.
                  </p>
                  
                  {/* Feature pills */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Recruitment", "Bid Management", "Analytics", "Resource Planning"].map((tag) => (
                      <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="mt-6 border-border text-foreground hover:bg-secondary bg-transparent group/btn"
                    asChild
                  >
                    <a href="https://bnr360.com/" target="_blank" rel="noopener noreferrer">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </Button>
                </div>
              </div>
            </AnimatedSection>

            {/* Alayrix Card */}
            <AnimatedSection delay={300}>
              <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                
                {/* Animated top border */}
                <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-teal-400 to-primary transition-all duration-700 group-hover:w-full" />
                
                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-primary px-4 py-1.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20">
                    Alayrix
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-foreground">Digital Content & Communication</h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    A collaborative platform that empowers your team to create, refine, approve, and publish high-quality content efficiently, ensuring consistency at scale.
                  </p>
                  
                  {/* Feature pills */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Content Creation", "Collaboration", "Publishing", "Approval Workflows"].map((tag) => (
                      <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="mt-6 border-border text-foreground hover:bg-secondary bg-transparent group/btn"
                    asChild
                  >
                    <a href="https://alayrix.com/" target="_blank" rel="noopener noreferrer">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-primary/5 p-10 text-center md:p-16 overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/8 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
              
              <div className="relative">
                <h3 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">
                  Ready to Transform Your Business?
                </h3>
                <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Let us help you build technology solutions that are reliable, scalable, and impactful.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button 
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                    asChild
                  >
                    <Link href="/contact">
                      Get in Touch
                    </Link>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-border text-foreground hover:bg-secondary bg-transparent rounded-full px-8 transition-all duration-300"
                    asChild
                  >
                    <Link href="/about">
                      Learn About Us
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  )
}
