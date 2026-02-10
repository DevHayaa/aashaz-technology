import { Target, Eye, Lightbulb, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Lightbulb,
    title: "Technical Expertise",
    description: "A skilled team focused on innovation and technical excellence.",
  },
  {
    icon: TrendingUp,
    title: "Scalable platforms",
    description: "Future-ready digital solutions designed to grow with your business.",
  },
  {
    icon: Target,
    title: "Strong focus",
    description: "Deep commitment to innovation, performance, and measurable results.",
  },
  {
    icon: Eye,
    title: "Long-term vision",
    description: "Strategic product development aimed at sustainable success.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            About Us
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Who We Are
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Aashaz Technology is a technology company committed to creating digital platforms 
            that deliver measurable business value. We operate as a parent company, developing and managing 
            our own technology products while continuously investing in innovation and growth.
          </p>
        </div>

        {/* Mission & Vision cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-foreground">Our Mission</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                To design and deliver digital platforms that help businesses improve efficiency, 
                make smarter decisions, and achieve sustainable growth.
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-foreground">Our Vision</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                To become a trusted technology group known for innovative platforms, 
                strong digital ecosystems, and long-term value creation.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mt-24">
          <h3 className="text-center text-2xl font-semibold text-foreground">
            Why Choose Aashaz Technology
          </h3>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative rounded-xl border border-border bg-card/50 p-6 transition-all hover:border-primary/30 hover:bg-card"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h4 className="mt-4 font-semibold text-foreground">{feature.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
