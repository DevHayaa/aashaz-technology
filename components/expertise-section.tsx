import { Code2, Shield, Cpu, Compass } from "lucide-react"

const services = [
  {
    icon: Code2,
    title: "Product Development",
    description: "We design and develop robust digital products with a strong emphasis on usability, efficiency, and growth.",
  },
  {
    icon: Shield,
    title: "Technology Solutions",
    description: "We deliver modern, secure, and efficient technology solutions that align with evolving business needs.",
  },
  {
    icon: Cpu,
    title: "Platform Innovation",
    description: "Our platforms leverage automation, data insights, and smart design to help organizations operate smarter and faster.",
  },
  {
    icon: Compass,
    title: "Strategic Consulting",
    description: "We provide expert guidance to help businesses adopt the right technology strategies for sustainable success.",
  },
]

export function ExpertiseSection() {
  return (
    <section id="expertise" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">
            What We Do
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Expertise
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            At Aashaz Technology, we focus on building technology platforms that are designed 
            for performance, security, and long-term scalability.
          </p>
        </div>

        {/* Services grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
                {/* Number indicator */}
                <div className="absolute top-4 right-4 text-6xl font-bold text-muted/30">
                  {String(index + 1).padStart(2, "0")}
                </div>
                
                {/* Icon */}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="relative z-10 mt-6 text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="relative z-10 mt-4 text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom highlight */}
        <div className="mt-20 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 p-8 text-center md:p-12">
          <h3 className="text-2xl font-semibold text-foreground">
            Ready to Transform Your Business?
          </h3>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Our team brings together technical excellence, strategic thinking, and a deep understanding 
            of modern business challenges to build solutions that are reliable, scalable, and impactful.
          </p>
        </div>
      </div>
    </section>
  )
}
