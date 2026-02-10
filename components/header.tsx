"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X, Home, Users, Layers, Briefcase, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: Users },
  { name: "Platforms", href: "/platforms", icon: Layers },
  { name: "Services", href: "/services", icon: Briefcase },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className="mx-auto"
        style={{
          maxWidth: scrolled ? "100%" : "960px",
          padding: scrolled ? "0" : "16px 16px 0",
          transition: "max-width 0.6s cubic-bezier(0.4, 0, 0.2, 1), padding 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <nav
          style={{
            transition: "box-shadow 0.6s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.6s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.4s ease",
          }}
          className={`flex items-center justify-between ${
            scrolled
              ? "bg-background/95 backdrop-blur-xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.35)] border-b border-border/50"
              : "bg-background/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)] border border-border/40"
          }`}
        >
          {/* Logo */}
          <div className="flex items-center pl-6 py-3 lg:pl-10 lg:py-4">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/Aashaz_Logo.png"
                alt="Aashaz Technology Logo"
                width={140}
                height={140}
                style={{ transition: "height 0.5s cubic-bezier(0.4, 0, 0.2, 1)" }}
                className={`w-auto drop-shadow-[0_0_8px_rgba(13,148,136,0.4)] ${
                  scrolled  ? "h-16 sm:h-16 lg:h-16" : "h-16 sm:h-16 lg:h-16" 
                }`}
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex lg:items-center lg:gap-x-1 px-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-primary hover:bg-primary/5 group"
              >
                <item.icon className="h-4 w-4 transition-colors duration-300 group-hover:text-primary" />
                <span>{item.name}</span>
                <span className="absolute bottom-1 left-4 right-4 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="hidden lg:flex lg:items-center lg:pr-6 xl:pr-10">
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 px-6 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              asChild
            >
              <Link href="/contact">
                <Mail className="h-4 w-4" />
                Contact Us
              </Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden pr-4">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-lg p-2.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors duration-200"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile menu panel */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-xs bg-background border-l border-border shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <Link
            href="/"
            className="flex items-center"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Image
              src="/Aashaz_Logo.png"
              alt="Aashaz Technology Logo"
              width={80}
              height={80}
              className="h-10 w-auto"
            />
          </Link>
          <button
            type="button"
            className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="sr-only">Close menu</span>
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="px-4 py-6">
          <div className="flex flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-4 py-3.5 text-base font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-border">
            <Button
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
              asChild
            >
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Mail className="h-4 w-4" />
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
