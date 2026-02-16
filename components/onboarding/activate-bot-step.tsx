"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Zap, ShieldCheck, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

interface ActivateBotStepProps {
  onNext: () => void
  onBack: () => void
}

const riskLevels = [
  {
    id: "low",
    label: "Conservative",
    description: "Lower risk, steady returns",
    icon: ShieldCheck,
    color: "text-primary",
  },
  {
    id: "medium",
    label: "Balanced",
    description: "Moderate risk and returns",
    icon: TrendingUp,
    color: "text-chart-4",
  },
  {
    id: "high",
    label: "Aggressive",
    description: "Higher risk, higher potential",
    icon: Zap,
    color: "text-chart-5",
  },
]

export function ActivateBotStep({ onNext, onBack }: ActivateBotStepProps) {
  const [riskLevel, setRiskLevel] = useState("medium")
  const [capital, setCapital] = useState([500])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onNext()
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground tracking-tight text-balance">
          Activate AI Trading Bot
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Choose your risk preference and capital allocation.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Risk level */}
        <div className="space-y-3">
          <Label className="text-sm text-foreground">Risk Level</Label>
          <div className="grid gap-3">
            {riskLevels.map((level) => {
              const Icon = level.icon
              return (
                <motion.button
                  key={level.id}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setRiskLevel(level.id)}
                  className={`
                    relative flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left
                    ${
                      riskLevel === level.id
                        ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                        : "border-border bg-card hover:border-muted-foreground/30"
                    }
                  `}
                >
                  <div className={`w-10 h-10 rounded-lg bg-secondary flex items-center justify-center ${level.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm text-foreground">{level.label}</div>
                    <div className="text-xs text-muted-foreground">{level.description}</div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                      riskLevel === level.id ? "border-primary" : "border-border"
                    }`}
                  >
                    {riskLevel === level.id && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Capital allocation */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm text-foreground">Capital Allocation</Label>
            <span className="text-lg font-bold text-primary">${capital[0].toLocaleString()}</span>
          </div>
          <Slider
            value={capital}
            onValueChange={setCapital}
            min={100}
            max={10000}
            step={100}
            className="w-full"
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>$100</span>
            <span>$10,000</span>
          </div>
        </div>

        {/* Summary card */}
        <div className="p-4 rounded-xl bg-secondary/50 border border-border space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Risk Level</span>
            <span className="text-foreground font-medium capitalize">
              {riskLevels.find((r) => r.id === riskLevel)?.label}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Capital</span>
            <span className="text-foreground font-medium">${capital[0].toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Fee</span>
            <span className="text-primary font-medium">5% of profit only</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={onBack}
            className="h-12 rounded-xl border-border text-muted-foreground hover:text-foreground hover:bg-secondary bg-transparent"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <Button
            type="submit"
            size="lg"
            className="flex-1 h-12 shimmer-btn bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl text-base font-medium"
          >
            Activate Bot
            <Zap className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}
