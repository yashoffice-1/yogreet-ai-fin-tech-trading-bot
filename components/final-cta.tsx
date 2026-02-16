"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, ShieldCheck, Hand, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const controlPoints = [
  { icon: Hand, text: "Stop the bot anytime" },
  { icon: Eye, text: "Full visibility of trades" },
  { icon: ShieldCheck, text: "No lock-in, no hidden terms" },
]

export function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 px-4">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto"
      >
        {/* Control strip */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-12">
          {controlPoints.map((point) => {
            const Icon = point.icon
            return (
              <div key={point.text} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon className="w-4 h-4 text-primary" strokeWidth={1.5} />
                {point.text}
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight text-balance"
          >
            Start Trading with AI
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            No upfront cost. No subscriptions. Only pay when you earn.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/onboarding">
              <Button
                size="lg"
                className="shimmer-btn bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 h-14 text-base font-medium shadow-lg shadow-primary/20"
              >
                Activate Your AI Bot Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 p-4 rounded-xl bg-card border border-border"
        >
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            <span className="font-medium text-foreground/70">Disclaimer:</span> Trading involves market risk. Past
            performance does not guarantee future results. This platform provides automated trading tools and does not
            offer financial advice. Please trade responsibly.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
