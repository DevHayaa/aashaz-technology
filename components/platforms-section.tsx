import { Button } from "@/components/ui/button"
import { ArrowUpRight, Users, FileText, BarChart3, Workflow, Globe, Layers, Zap } from "lucide-react"
import Link from "next/link"

const platforms = [
  {
    name: "BnR360",
    tagline: "Integrated Business Solutions Platform",
    description: "A comprehensive business solutions platform that modernizes recruitment, bid management, resource planning, and analytics through a single, unified system.",
    features: [
      { icon: Users, label: "Recruitment & talent management" },
      { icon: FileText, label: "Bid and proposal automation" },
      { icon: Workflow, label: "Resource & workflow planning" },
      { icon: BarChart3, label: "Data insights & reporting" },
    ],
    gradient: "from-primary to-teal-400",
    href: "#",
  },
  {
    name: "Alayrix",
    tagline: "Digital Content & Communication Platform",
    description: "A modern digital content and communication platform that enables businesses and professionals to create, refine, and scale high-quality content for diverse audiences.",
    features: [
      { icon: Layers, label: "Content creation & enhancement" },
      { icon: Globe, label: "Multilingual communication support" },
      { icon: Zap, label: "Digital publishing & scalability" },
    ],
    gradient: "from-teal-400 to-primary",
    href: "#",
  },
]

export function PlatformsSection() {
  return (
    <section id="platforms" className="relative py-24 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Our Platforms
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Technology Products That Drive Results
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We proudly own and manage digital platforms designed to simplify operations, 
            enhance productivity, and support business growth.
          </p>
        </div>

        {/* Platform cards */}
        <div className="mt-16 space-y-12">
          {platforms.map((platform, index) => (
            <div
              key={platform.name}
              className={`relative overflow-hidden rounded-3xl border border-border bg-card ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="grid lg:grid-cols-2">
                {/* Content side */}
                <div className="relative p-8 lg:p-12">
                  <div className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${platform.gradient} px-4 py-1.5 text-sm font-medium text-white`}>
                    {platform.name}
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl">
                    {platform.tagline}
                  </h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {platform.description}
                  </p>

                  {/* Features */}
                  <div className="mt-8 space-y-4">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      Key Capabilities
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {platform.features.map((feature) => (
                        <div
                          key={feature.label}
                          className="flex items-center gap-3 rounded-lg bg-secondary/50 px-4 py-3"
                        >
                          <feature.icon className="h-5 w-5 text-primary flex-shrink-0" />
                          <span className="text-sm text-foreground">{feature.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button 
                    className="mt-8 group bg-primary text-primary-foreground hover:bg-primary/90"
                    asChild
                  >
                    <Link href={platform.href}>
                      Explore {platform.name}
                      <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </Button>
                </div>

                {/* Visual side */}
                <div className={`relative min-h-[300px] lg:min-h-full ${index % 2 === 1 ? "lg:order-first" : ""}`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${platform.gradient} opacity-20`} />
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    {/* Platform visual mockup */}
                    <div className="relative w-full max-w-md">
                      <div className="rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm p-4 shadow-2xl">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-3 h-3 rounded-full bg-red-500/70" />
                          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                          <div className="w-3 h-3 rounded-full bg-green-500/70" />
                          <span className="ml-2 text-xs text-white/50">{platform.name.toLowerCase()}.app</span>
                        </div>
                        <div className="space-y-3">
                          <div className="h-8 rounded bg-white/10" />
                          <div className="grid grid-cols-3 gap-2">
                            <div className="h-20 rounded bg-white/5" />
                            <div className="h-20 rounded bg-white/5" />
                            <div className="h-20 rounded bg-white/5" />
                          </div>
                          <div className="h-24 rounded bg-white/5" />
                          <div className="flex gap-2">
                            <div className="h-6 w-20 rounded bg-primary/50" />
                            <div className="h-6 w-16 rounded bg-white/10" />
                          </div>
                        </div>
                      </div>
                      {/* Floating elements */}
                      <div className="absolute -top-4 -right-4 w-24 h-24 rounded-xl bg-gradient-to-br from-primary/30 to-transparent blur-xl" />
                      <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-xl bg-gradient-to-br from-teal-400/20 to-transparent blur-xl" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
