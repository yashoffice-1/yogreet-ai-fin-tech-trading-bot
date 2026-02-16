"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Check, X } from "lucide-react"

const rows = [
  { feature: "Automation", ours: true, traditional: false },
  { feature: "Upfront Fees", ours: false, traditional: true },
  { feature: "Emotional Trading", ours: false, traditional: true },
  { feature: "Strategy Exposure", ours: false, traditional: true },
  { feature: "Pay Only on Profit", ours: true, traditional: false },
]

function Cell({ value, positive }: { value: boolean; positive: boolean }) {
  const isGood = positive ? value : !value
  return (
    <span
      className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${
        isGood ? "bg-primary/15 text-primary" : "bg-destructive/15 text-destructive"
      }`}
    >
      {isGood ? <Check className="w-4 h-4" strokeWidth={2.5} /> : <X className="w-4 h-4" strokeWidth={2.5} />}
    </span>
  )
}

export function ComparisonTable() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="compare" className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-3">Comparison</p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-instrument-sans)" }}
          >
            What makes us different
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl border border-border overflow-hidden"
        >
          {/* Header */}
          <div className="grid grid-cols-3 bg-card px-6 py-4 border-b border-border">
            <div className="text-sm font-medium text-muted-foreground">Feature</div>
            <div className="text-sm font-medium text-primary text-center">Our Bot</div>
            <div className="text-sm font-medium text-muted-foreground text-center">Traditional</div>
          </div>

          {/* Rows */}
          {rows.map((row, index) => (
            <motion.div
              key={row.feature}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
              className={`grid grid-cols-3 px-6 py-4 items-center ${
                index < rows.length - 1 ? "border-b border-border" : ""
              } ${index % 2 === 0 ? "bg-card/50" : "bg-background"}`}
            >
              <div className="text-sm text-foreground font-medium">{row.feature}</div>
              <div className="flex justify-center">
                <Cell value={row.ours} positive={row.feature !== "Upfront Fees" && row.feature !== "Emotional Trading" && row.feature !== "Strategy Exposure"} />
              </div>
              <div className="flex justify-center">
                <Cell value={row.traditional} positive={row.feature !== "Upfront Fees" && row.feature !== "Emotional Trading" && row.feature !== "Strategy Exposure"} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
