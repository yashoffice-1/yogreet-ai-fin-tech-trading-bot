"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Smartphone, Lock, BrainCircuit, Clock } from "lucide-react"

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const features = [
  {
    icon: Smartphone,
    title: "Easy to Use",
    description: "Beginner-friendly with zero coding or trading experience needed. Set up in minutes and let the AI work for you.",
    highlights: ["Beginner-friendly", "No coding required", "Setup in minutes"],
    span: "md:col-span-1",
  },
  {
    icon: Lock,
    title: "Secure & Transparent",
    description: "Your funds stay in your account at all times. No withdrawal access, encrypted connections, full transparency.",
    highlights: ["Funds stay in your account", "No withdrawal access", "Encrypted connections"],
    span: "md:col-span-1",
  },
  {
    icon: BrainCircuit,
    title: "No Strategy Sharing",
    description: "Our proprietary AI logic stays protected. No copied strategies - your edge remains your edge.",
    highlights: ["Proprietary AI logic", "No copied strategies", "Your edge stays protected"],
    span: "md:col-span-1",
  },
  {
    icon: Clock,
    title: "Fully Automated 24/7",
    description: "The bot trades around the clock with no emotional decisions. It works even while you sleep, never missing an opportunity.",
    highlights: ["Trades 24/7", "No emotional decisions", "Works while you sleep"],
    span: "md:col-span-1",
  },
]

export function BentoGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-primary font-medium uppercase tracking-wider mb-3">Why Choose Us</p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-instrument-sans)" }}
          >
            Built for everyone, designed for profit
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you are a complete beginner or a seasoned pro, our AI bot handles the complexity so you do not have to.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className={`group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:scale-[1.02] transition-all duration-300 ${feature.span}`}
              >
                <div className="p-3 rounded-xl bg-secondary w-fit mb-5 group-hover:bg-primary/10 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{feature.description}</p>
                <ul className="flex flex-col gap-2">
                  {feature.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
