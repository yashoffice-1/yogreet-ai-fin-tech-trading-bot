"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Link2, Power, Bot, Wallet, BadgePercent } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Link2,
    title: "Connect Your Account",
    description: "Securely connect your trading account. Your funds always stay with you.",
  },
  {
    number: "02",
    icon: Power,
    title: "Activate the AI Bot",
    description: "Turn on the bot with a single click. No setup complexity.",
  },
  {
    number: "03",
    icon: Bot,
    title: "AI Trades Automatically",
    description: "The bot scans markets, detects opportunities, and executes trades 24/7.",
  },
  {
    number: "04",
    icon: Wallet,
    title: "You Earn Profits",
    description: "When the bot makes profit, it's added directly to your account.",
  },
  {
    number: "05",
    icon: BadgePercent,
    title: "Pay Only If You Profit",
    description: "We take just 5% of the profit — nothing if there's no profit.",
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="how-it-works" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-3">How It Works</p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-instrument-sans)" }}
          >
            Start earning in 5 simple steps
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            No coding. No trading knowledge required. Just results.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Connecting line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="flex flex-col gap-6">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.number}
                  variants={itemVariants}
                  className="group relative flex items-start gap-6 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
                >
                  {/* Step number + icon */}
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                      {step.number.replace("0", "")}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
