"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronDown, ChevronRight, TrendingUp } from "lucide-react"

const accordionItems = [
  {
    title: "Product Development & Innovation",
    description:
      "We design and build robust digital products with a strong emphasis on usability, performance, and scalable growth to help businesses thrive.",
  },
  {
    title: "Technology Solutions & Security",
    description:
      "Modern, secure technology solutions aligned with your business needs, ensuring data protection and system reliability at every level.",
  },
  {
    title: "Platform Innovation & Automation",
    description:
      "Leveraging automation and smart design to streamline operations, reduce manual effort, and create smarter workflows for your business.",
  },
  {
    title: "Strategic Consulting & Support",
    description:
      "Expert guidance and ongoing support to help you navigate the technology landscape and achieve sustainable long-term success.",
  },
]

export function PassionSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-24 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl leading-tight text-balance">
              We Are Passionate About{" "}
              <span className="bg-gradient-to-r from-primary to-teal-400 bg-clip-text text-transparent">
                Empowering Businesses
              </span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              At Aashaz Technology, we build digital platforms that help businesses 
              streamline operations, drive efficiency, and achieve sustainable growth 
              through innovative technology solutions.
            </p>

            {/* Accordion */}
            <div className="relative mt-10">
              {/* Vertical active bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-border">
                <div
                  className="absolute left-0 w-1 rounded-full bg-primary transition-all duration-500 ease-in-out"
                  style={{
                    top: `${(activeIndex / accordionItems.length) * 100}%`,
                    height: `${100 / accordionItems.length}%`,
                  }}
                />
              </div>

              <div className="flex flex-col">
                {accordionItems.map((item, index) => {
                  const isActive = activeIndex === index
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="group w-full text-left pl-6 py-4 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between">
                        <h3
                          className={`text-base font-semibold transition-colors duration-300 sm:text-lg ${
                            isActive ? "text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {item.title}
                        </h3>
                        {isActive ? (
                          <ChevronDown className="h-5 w-5 text-primary shrink-0" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0" />
                        )}
                      </div>
                      <div
                        className={`grid transition-all duration-500 ease-in-out ${
                          isActive ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="text-muted-foreground leading-relaxed pr-8">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Image with floating cards */}
          <div className="relative hidden lg:block">
            <div className="relative flex items-center justify-center">
              <Image
                src="/images/passion-illustration.png"
                alt="Business growth and technology illustration"
                width={500}
                height={500}
                className="w-full h-full"
              />
            </div>

          
          </div>
        </div>
      </div>
    </section>
  )
}
