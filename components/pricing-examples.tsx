"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const examples = [
  {
    scenario: "Small Account",
    capital: "$1,000",
    monthlyProfit: "$120",
    fee: "$6",
    youKeep: "$114",
    percent: "11.4%",
  },
  {
    scenario: "Medium Account",
    capital: "$5,000",
    monthlyProfit: "$620",
    fee: "$31",
    youKeep: "$589",
    percent: "11.8%",
  },
  {
    scenario: "Large Account",
    capital: "$25,000",
    monthlyProfit: "$3,100",
    fee: "$155",
    youKeep: "$2,945",
    percent: "11.8%",
  },
]

export function PricingExamples() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section className="py-16 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-instrument-sans)" }}
          >
            What It Looks Like in Practice
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Based on average monthly performance. Results may vary.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {examples.map((ex, index) => (
            <motion.div
              key={ex.scenario}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <h3 className="text-sm font-medium text-primary mb-4 uppercase tracking-wider">{ex.scenario}</h3>

              <div className="flex flex-col gap-3 mb-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Starting Capital</span>
                  <span className="text-foreground font-medium">{ex.capital}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Monthly Profit</span>
                  <span className="text-foreground font-medium">{ex.monthlyProfit}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">5% Fee</span>
                  <span className="text-foreground font-medium">{ex.fee}</span>
                </div>
                <hr className="border-border" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground font-semibold">You Keep</span>
                  <span className="text-primary font-bold text-lg">{ex.youKeep}</span>
                </div>
              </div>

              <div className="text-center px-3 py-2 rounded-lg bg-primary/10">
                <span className="text-sm text-primary font-medium">{ex.percent} net return</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center text-xs text-muted-foreground mt-6"
        >
          Past performance does not guarantee future results. Returns are illustrative and based on historical averages.
        </motion.p>
      </div>
    </section>
  )
}
