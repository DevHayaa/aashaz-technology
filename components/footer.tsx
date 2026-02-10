import Image from "next/image"
import Link from "next/link"

const platformLinks = [
  { name: "BnR360", href: "https://bnr360.com/" },
  { name: "Alayrix", href: "https://alayrix.com/" },
]

const companyLinks = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/Aashaz_Logo.png"
                alt="Aashaz Technology Logo"
                width={36}
                height={36}
                className="h-9 w-auto"
              />
              <span className="text-lg font-semibold text-foreground">
                Aashaz Technology
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              A technology company building and scaling digital platforms 
              that empower modern businesses.
            </p>
          </div>

          {/* Platforms */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Platforms</h3>
            <ul className="mt-4 space-y-3">
              {platformLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Aashaz Technology. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Technology Platforms:</span>
            <a href="https://bnr360.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">BnR360</a>
            <span>|</span>
            <a href="https://alayrix.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Alayrix</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
