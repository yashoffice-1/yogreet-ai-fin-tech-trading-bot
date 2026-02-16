"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Link2, Power, Bot, Wallet, BadgePercent } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Link2,
    title: "Connect Your Account",
    description:
      "Link your existing trading account securely via API. Your funds always remain in your brokerage - we never hold your money.",
    detail: "Supports all major brokers. Encrypted API connection. Read-only access to start.",
  },
  {
    number: "02",
    icon: Power,
    title: "Activate the AI Bot",
    description:
      "Turn on the bot with one click. Choose your risk level and let our proprietary AI begin analyzing the markets.",
    detail: "Conservative, Moderate, or Aggressive profiles available.",
  },
  {
    number: "03",
    icon: Bot,
    title: "AI Trades Automatically",
    description:
      "The bot scans thousands of signals, detects opportunities, and executes trades 24/7. No emotional decisions, no missed opportunities.",
    detail: "Real-time market scanning. Instant order execution. No human delay.",
  },
  {
    number: "04",
    icon: Wallet,
    title: "You Earn Profits",
    description:
      "Profits are deposited directly into your trading account. Full transparency - you see every trade, every return.",
    detail: "Instant profit reflection. Detailed trade history and analytics.",
  },
  {
    number: "05",
    icon: BadgePercent,
    title: "Pay Only If You Profit",
    description:
      "We take just 5% of the profit generated. If the bot doesn't make you money, you pay absolutely nothing.",
    detail: "No profit = no fee. No hidden charges. No subscriptions.",
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export function HowItWorksSteps() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Vertical connecting line */}
          <div className="absolute left-[2.5rem] top-8 bottom-8 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent hidden md:block" />

          <div className="flex flex-col gap-8">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.number}
                  variants={itemVariants}
                  className="group relative flex items-start gap-6 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                      <Icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>

                  <div className="flex-1 pt-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-3">{step.description}</p>
                    <p className="text-xs text-primary/70 font-medium">{step.detail}</p>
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
