"use client"

import React, { useState, useEffect, useRef } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  MapPin,
  Mail,
  Send,
  Phone,
  CheckCircle2,
} from "lucide-react"

function useScrollAnimate() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const targets = entry.target.querySelectorAll("[data-animate]")
            targets.forEach((target, i) => {
              ;(target as HTMLElement).style.transitionDelay = `${i * 100}ms`
              target.classList.add("animate-fade-up")
              target.classList.remove("opacity-0", "translate-y-8")
            })
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

const locations = [
  {
    country: "Canada",
    address: "343 Preston Street, Ottawa, Canada",
    phones: ["+1 613-691-8396", "+1 613-567-1875"],
    emails: ["sales@aashaztechnology.com", "support@aashaztechnology.com"],
  },
  {
    country: "United States",
    address: "5539 Carrollton Court, Oakland Twp, MI, USA 48306",
    phones: ["+1 586-215-6282"],
    emails: ["sales@aashaztechnology.com", "support@aashaztechnology.com"],
  },
  {
    country: "United Kingdom",
    address: "Unit 4, Smith House, Elmwood Avenue, Feltham, London, UK",
    phones: ["+44 7440132278"],
    emails: ["sales@aashaztechnology.com", "support@aashaztechnology.com"],
  },
  {
    country: "Australia",
    address: "Suite 207, Level 2/45 Leakes Road, Laverton North VIC 3026, Australia",
    phones: ["+61 415 574 545"],
    emails: ["sales@aashaztechnology.com", "support@aashaztechnology.com"],
  },
  {
    country: "New Zealand",
    address: "46 John Gray Street, Takanini, Auckland, New Zealand",
    phones: ["+64 22 400 6349"],
    emails: ["sales@aashaztechnology.com", "support@aashaztechnology.com"],
  },
]

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const heroRef = useScrollAnimate()
  const formRef = useScrollAnimate()
  const locationsRef = useScrollAnimate()
  const faqRef = useScrollAnimate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/hero-banner.png" alt="" fill priority className="object-center" />
        </div>

        <div ref={heroRef} className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div data-animate className="opacity-0 translate-y-8 transition-all duration-700">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                <Phone className="h-3.5 w-3.5" />
                Contact Us
              </span>
            </div>
            <h1 data-animate className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl opacity-0 translate-y-8 transition-all duration-700">
              Let{"'"}s Build Something{" "}
              <span className="bg-gradient-to-r from-primary to-teal-400 bg-clip-text text-transparent">
                Great Together
              </span>
            </h1>
            <p data-animate className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl opacity-0 translate-y-8 transition-all duration-700">
              Have a project in mind or want to learn more about our platforms? We are here to help you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Let's Connect Form Section */}
      <section className="py-16 sm:py-24 bg-secondary/30">
        <div ref={formRef} className="mx-auto max-w-5xl px-6 lg:px-8">
          <div data-animate className="text-center mb-12 opacity-0 translate-y-8 transition-all duration-700">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Let{"'"}s Connect
            </h2>
          </div>

          <div data-animate className="opacity-0 translate-y-8 transition-all duration-700">
            <div className="rounded-2xl border border-border bg-card p-8 lg:p-12">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center text-center py-16">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-6">
                    <CheckCircle2 className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Thank You!</h3>
                  <p className="mt-4 text-muted-foreground max-w-md">
                    Your message has been sent successfully. Our team will review your inquiry and get back to you within 24 hours.
                  </p>
                  <Button
                    className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Row 1: First Name + Last Name */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-foreground text-sm font-medium">
                        First Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="firstName"
                        type="text"
                        placeholder="Enter your first name"
                        required
                        className="h-12 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-foreground text-sm font-medium">
                        Last Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Enter your last name"
                        required
                        className="h-12 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email + Phone */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground text-sm font-medium">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        required
                        className="h-12 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-foreground text-sm font-medium">
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        className="h-12 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Row 3: Organization Type + Request Type */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="orgType" className="text-foreground text-sm font-medium">
                        Organization Type <span className="text-destructive">*</span>
                      </Label>
                      <select
                        id="orgType"
                        required
                        className="flex h-12 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground ring-offset-background focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                      >
                        <option value="">Organization Type</option>
                        <option value="startup">Startup</option>
                        <option value="small-business">Small Business</option>
                        <option value="mid-market">Mid-Market</option>
                        <option value="enterprise">Enterprise</option>
                        <option value="government">Government</option>
                        <option value="non-profit">Non-Profit</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="requestType" className="text-foreground text-sm font-medium">
                        Request Type <span className="text-destructive">*</span>
                      </Label>
                      <select
                        id="requestType"
                        required
                        className="flex h-12 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground ring-offset-background focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                      >
                        <option value="">Select request type</option>
                        <option value="bnr360">BnR360 Platform</option>
                        <option value="alayrix">Alayrix Platform</option>
                        <option value="consulting">Technology Consulting</option>
                        <option value="partnership">Partnership Inquiry</option>
                        <option value="support">Technical Support</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Country + Number of Users */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="country" className="text-foreground text-sm font-medium">
                        Country <span className="text-destructive">*</span>
                      </Label>
                      <select
                        id="country"
                        required
                        className="flex h-12 w-full rounded-md border border-border bg-background px-3 py-2 text-foreground ring-offset-background focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                      >
                        <option value="">Select your country</option>
                        <option value="CA">Canada</option>
                        <option value="US">United States</option>
                        <option value="GB">United Kingdom</option>
                        <option value="AU">Australia</option>
                        <option value="NZ">New Zealand</option>
                        <option value="IN">India</option>
                        <option value="DE">Germany</option>
                        <option value="FR">France</option>
                        <option value="AE">UAE</option>
                        <option value="SG">Singapore</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="numUsers" className="text-foreground text-sm font-medium">
                        Number of Users
                      </Label>
                      <Input
                        id="numUsers"
                        type="text"
                        placeholder="Enter number of users"
                        className="h-12 bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Row 5: Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-foreground text-sm font-medium">
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your request"
                      rows={6}
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-base"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-4 w-4" />
                        Submit
                      </span>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By submitting this form, you agree to our privacy policy. We will never share your data with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Our Locations Section */}
      <section className="py-16 sm:py-24">
        <div ref={locationsRef} className="mx-auto max-w-7xl px-6 lg:px-8">
          <div data-animate className="text-center mb-12 opacity-0 translate-y-8 transition-all duration-700">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Locations
            </h2>
          </div>

          {/* Top row: 3 cards */}
          <div className="grid gap-6 md:grid-cols-3">
            {locations.slice(0, 3).map((loc) => (
              <div
                key={loc.country}
                data-animate
                className="opacity-0 translate-y-8 transition-all duration-700 group rounded-2xl border border-border bg-card p-6 lg:p-8 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{loc.country}</h3>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">{loc.address}</p>

                <div className="mt-4 space-y-1">
                  {loc.phones.map((phone) => (
                    <div key={phone} className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {phone}
                      </a>
                    </div>
                  ))}
                </div>

                <div className="mt-3 space-y-1">
                  {loc.emails.map((email) => (
                    <div key={email} className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                      <a href={`mailto:${email}`} className="text-sm text-primary hover:underline">
                        {email}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom row: 2 cards */}
          <div className="grid gap-6 md:grid-cols-2 mt-6">
            {locations.slice(3).map((loc) => (
              <div
                key={loc.country}
                data-animate
                className="opacity-0 translate-y-8 transition-all duration-700 group rounded-2xl border border-border bg-card p-6 lg:p-8 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{loc.country}</h3>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">{loc.address}</p>

                <div className="mt-4 space-y-1">
                  {loc.phones.map((phone) => (
                    <div key={phone} className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {phone}
                      </a>
                    </div>
                  ))}
                </div>

                <div className="mt-3 space-y-1">
                  {loc.emails.map((email) => (
                    <div key={email} className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                      <a href={`mailto:${email}`} className="text-sm text-primary hover:underline">
                        {email}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-24 bg-secondary/30">
        <div ref={faqRef} className="mx-auto max-w-4xl px-6 lg:px-8">
          <div data-animate className="text-center mb-12 opacity-0 translate-y-8 transition-all duration-700">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">FAQ</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked Questions
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "What services does Aashaz Technology offer?",
                a: "We specialize in product development, technology consulting, platform innovation, and building scalable digital solutions through our platforms BnR360 and Alayrix.",
              },
              {
                q: "How quickly will I receive a response?",
                a: "Our team typically responds to inquiries within 24 hours during business days. For urgent matters, we recommend reaching out via phone.",
              },
              {
                q: "Can I schedule a demo of your platforms?",
                a: "Absolutely! You can request a demo through the contact form above by selecting the platform you are interested in. Our team will reach out to schedule a personalized walkthrough.",
              },
              {
                q: "Do you offer ongoing support?",
                a: "Yes, we provide 24/7 support for all our platforms. Our dedicated support team is always available to help with any technical questions or issues.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                data-animate
                className="opacity-0 translate-y-8 transition-all duration-700 group rounded-2xl border border-border bg-card p-6 hover:border-primary/30 hover:shadow-md"
              >
                <h3 className="text-base font-semibold text-foreground">{faq.q}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
