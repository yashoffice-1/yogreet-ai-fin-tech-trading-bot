"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Check, ArrowRight, Gift, ShieldCheck, Banknote } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const benefits = [
  "Free Lifetime Access",
  "No Monthly Fees",
  "No Upfront Cost",
  "Unlimited Trading Duration",
  "Continuous AI Improvements",
  "No Renewals or Subscriptions",
  "Full Trade Transparency",
  "Cancel Anytime",
]

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Your Money Stays With You",
    description: "We never hold or access your funds. Everything stays in your brokerage account.",
  },
  {
    icon: Banknote,
    title: "No Profit = No Fee",
    description: "Simple as that. If the bot doesn't generate profit, you pay absolutely nothing.",
  },
  {
    icon: Gift,
    title: "Lifetime Benefits Included",
    description: "One-time setup with unlimited trading. No recurring charges, no renewal headaches.",
  },
]

function BorderBeam() {
  return (
    <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
      <div
        className="absolute w-24 h-24 bg-primary/30 blur-xl border-beam"
        style={{ offsetPath: "rect(0 100% 100% 0 round 16px)" }}
      />
    </div>
  )
}

export function PricingDetailed() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section className="py-16 px-4" ref={ref}>
      <div className="max-w-5xl mx-auto">
        {/* Main pricing card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative p-10 rounded-2xl bg-card border border-primary/30 glow-pulse mb-12 max-w-2xl mx-auto"
        >
          <BorderBeam />
          <div className="absolute -top-3 left-6 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
            Pay-As-You-Profit
          </div>

          <div className="text-center mb-8 mt-2">
            <div className="flex items-baseline justify-center gap-2 mb-3">
              <span className="text-6xl font-bold text-foreground">5%</span>
              <span className="text-muted-foreground text-lg">of profit only</span>
            </div>
            <p className="text-muted-foreground">
              If the bot does not generate profit, you pay nothing. Zero risk.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-sm text-foreground">
                <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={2} />
                {benefit}
              </li>
            ))}
          </ul>

          <Link href="/onboarding" className="block">
            <Button className="w-full shimmer-btn bg-primary text-primary-foreground hover:bg-primary/90 rounded-full h-13 text-base font-medium">
              Start Free - Pay Only When You Profit
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>

        {/* Trust points */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {trustPoints.map((point, index) => {
            const Icon = point.icon
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 text-center"
              >
                <div className="mx-auto p-3 rounded-xl bg-secondary w-fit mb-4 group-hover:bg-primary/10 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">{point.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{point.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
