"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { UserPlus, Cpu, TrendingUp, DollarSign } from "lucide-react"

const journey = [
  {
    icon: UserPlus,
    title: "Sign Up Free",
    time: "30 seconds",
    description: "Create your account with just an email. No credit card required.",
  },
  {
    icon: Cpu,
    title: "Connect & Activate",
    time: "2 minutes",
    description: "Link your broker via secure API and activate the AI bot with your preferred risk level.",
  },
  {
    icon: TrendingUp,
    title: "AI Starts Trading",
    time: "Immediately",
    description: "The bot begins scanning markets and placing trades automatically, 24/7.",
  },
  {
    icon: DollarSign,
    title: "Profit Flows In",
    time: "Ongoing",
    description: "Watch your earnings grow in real time. Withdraw profits anytime from your broker account.",
  },
]

export function HowItWorksTimeline() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-instrument-sans)" }}
          >
            Your Journey at a Glance
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From sign-up to first profit in under 5 minutes.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {journey.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 text-center"
              >
                {/* Arrow connector on desktop */}
                {index < journey.length - 1 && (
                  <div className="absolute top-1/2 -right-3 w-6 h-px bg-border hidden lg:block" />
                )}

                <div className="mx-auto p-3 rounded-xl bg-secondary w-fit mb-4 group-hover:bg-primary/10 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <div className="inline-block px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
                  {item.time}
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
