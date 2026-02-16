"use client"

import { motion } from "framer-motion"
import { CheckCircle2, TrendingUp, BarChart3, Receipt, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const dashboardItems = [
  {
    icon: CheckCircle2,
    label: "Bot Activated",
    value: "Running",
    color: "text-primary",
  },
  {
    icon: BarChart3,
    label: "Live Performance",
    value: "Monitoring",
    color: "text-chart-2",
  },
  {
    icon: TrendingUp,
    label: "Profit Tracking",
    value: "Active",
    color: "text-chart-4",
  },
  {
    icon: Receipt,
    label: "Fee Structure",
    value: "5% of profit",
    color: "text-primary",
  },
]

export function DashboardStep() {
  return (
    <div className="space-y-8">
      {/* Success header */}
      <div className="text-center space-y-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.2,
          }}
          className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center glow-pulse"
        >
          <CheckCircle2 className="w-10 h-10 text-primary" />
        </motion.div>
        <h1 className="text-3xl font-bold text-foreground tracking-tight">
          You&apos;re All Set
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Your AI trading bot is now live and working for you 24/7.
        </p>
      </div>

      {/* Dashboard cards */}
      <div className="grid grid-cols-2 gap-3">
        {dashboardItems.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              className="p-4 rounded-xl bg-card border border-border space-y-3"
            >
              <div className={`w-9 h-9 rounded-lg bg-secondary flex items-center justify-center ${item.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">{item.label}</div>
                <div className="text-sm font-semibold text-foreground">{item.value}</div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Live indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.8 }}
        className="p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-center gap-3"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-primary pulse-glow shrink-0" />
        <div className="flex-1">
          <div className="text-sm font-medium text-foreground">AI Bot is Live</div>
          <div className="text-xs text-muted-foreground">
            Actively scanning markets and executing trades.
          </div>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 1 }}
      >
        <Link href="/">
          <Button
            size="lg"
            className="w-full h-12 shimmer-btn bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl text-base font-medium"
          >
            Go to Dashboard
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}
