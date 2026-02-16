"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  Smartphone,
  Lock,
  BrainCircuit,
  Clock,
  Eye,
  HeartHandshake,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { SectionDivider } from "@/components/section-divider"

const features = [
  {
    icon: Clock,
    title: "Fully Automated Trading",
    description:
      "The bot trades 24 hours a day, 7 days a week. It never sleeps, never gets emotional, and never misses an opportunity. Set it once and let AI handle the rest.",
    highlights: [
      "Round-the-clock market monitoring",
      "Emotion-free execution",
      "No manual intervention needed",
      "Works across multiple markets simultaneously",
    ],
  },
  {
    icon: Lock,
    title: "Secure & Transparent",
    description:
      "Your funds always remain in your own brokerage account. We never touch your money. All connections are encrypted, and you have full visibility into every trade.",
    highlights: [
      "Funds stay in your account at all times",
      "Bank-level encryption (AES-256)",
      "No withdrawal access",
      "Full audit trail of every trade",
    ],
  },
  {
    icon: BrainCircuit,
    title: "No Strategy Sharing",
    description:
      "Unlike most platforms, we never expose our trading logic. Our proprietary AI remains protected, ensuring your competitive edge is never compromised.",
    highlights: [
      "Proprietary AI algorithms",
      "No copied or leaked strategies",
      "Continuously evolving logic",
      "Your edge stays protected",
    ],
  },
  {
    icon: HeartHandshake,
    title: "Profit-Based Pricing",
    description:
      "We only earn when you earn. A simple 5% fee on profits generated means our interests are perfectly aligned with yours. No profit? No fee.",
    highlights: [
      "Zero upfront cost",
      "Zero subscriptions",
      "5% of profit only",
      "Aligned incentives",
    ],
  },
  {
    icon: Smartphone,
    title: "Beginner Friendly",
    description:
      "Designed for people with zero trading experience. The interface is clean, the setup is guided, and the AI does all the heavy lifting.",
    highlights: [
      "Step-by-step onboarding",
      "No coding required",
      "Intuitive dashboard",
      "Setup in under 5 minutes",
    ],
  },
  {
    icon: Eye,
    title: "Full Control & Visibility",
    description:
      "Pause or stop the bot anytime. View every trade in real time. Download reports. You are always in the driver's seat.",
    highlights: [
      "Pause or stop instantly",
      "Real-time trade monitoring",
      "Downloadable reports",
      "No lock-in or hidden terms",
    ],
  },
]

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export function FeaturesDetailed() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section className="py-16 px-4" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const isReversed = index % 2 !== 0
            return (
              <div key={feature.title}>
                <motion.div
                  variants={itemVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  transition={{ delay: index * 0.08 }}
                  className={`group flex flex-col md:flex-row ${
                    isReversed ? "md:flex-row-reverse" : ""
                  } items-start gap-8 p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300`}
                >
                  {/* Icon + number */}
                  <div className="flex-shrink-0">
                    <div className="relative w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                      <Icon className="w-9 h-9 text-primary" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-foreground mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-5">{feature.description}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {feature.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {/* Mid-section CTAs */}
                {(index === 1 || index === 3) && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex justify-center py-8"
                  >
                    <Link href="/onboarding">
                      <Button
                        variant="outline"
                        className="rounded-full px-6 h-11 text-sm font-medium border-primary/30 text-primary hover:bg-primary/10 hover:text-primary hover:border-primary/50 bg-transparent"
                      >
                        See AI in Action - Start Free
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </motion.div>
                )}

                {/* Divider between feature pairs */}
                {index === 2 && <SectionDivider text="AI is preparing insights" />}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
