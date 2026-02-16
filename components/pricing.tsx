"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Check, ArrowRight, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const benefits = [
  "Free Lifetime Access",
  "No Monthly Fees",
  "No Upfront Cost",
  "Unlimited trading duration",
  "Continuous AI improvements",
  "No renewals or subscriptions",
]

const lifetimePerks = [
  "One-time setup",
  "Unlimited trading duration",
  "Continuous AI improvements",
  "No renewals or subscriptions",
]

function BorderBeam() {
  return (
    <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
      <div
        className="absolute w-24 h-24 bg-primary/30 blur-xl border-beam"
        style={{
          offsetPath: "rect(0 100% 100% 0 round 16px)",
        }}
      />
    </div>
  )
}

export function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="pricing" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-3">Pricing</p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-instrument-sans)" }}
          >
            Simple, honest pricing
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            No subscriptions. No hidden fees. You only pay when the bot generates profit for you.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Main pricing card */}
          <div className="relative p-8 rounded-2xl bg-card border border-primary/30 glow-pulse md:col-span-1">
            <BorderBeam />
            <div className="absolute -top-3 left-6 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
              Pay-As-You-Profit
            </div>

            <div className="mb-6 mt-2">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl font-bold text-foreground">5%</span>
                <span className="text-muted-foreground text-base">of profit only</span>
              </div>
              <p className="text-sm text-muted-foreground">
                If the bot doesn't make profit, you pay nothing.
              </p>
            </div>

            <ul className="flex flex-col gap-3 mb-8">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-sm text-foreground">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={2} />
                  {benefit}
                </li>
              ))}
            </ul>

            <Link href="/onboarding" className="block">
              <Button className="w-full shimmer-btn bg-primary text-primary-foreground hover:bg-primary/90 rounded-full h-12 text-base font-medium">
                Activate Your AI Bot
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Lifetime benefits card */}
          <div className="relative p-8 rounded-2xl bg-card border border-border md:col-span-1">
            <div className="p-3 rounded-xl bg-secondary w-fit mb-5">
              <Gift className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Lifetime Benefits</h3>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Set it up once and benefit forever. No recurring charges, no renewal headaches.
            </p>
            <ul className="flex flex-col gap-4">
              {lifetimePerks.map((perk) => (
                <li key={perk} className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <div>
                    <span className="text-sm text-foreground font-medium">{perk}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
