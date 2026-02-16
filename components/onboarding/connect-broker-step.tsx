"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Shield, Lock, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ConnectBrokerStepProps {
  onNext: () => void
  onBack: () => void
}

const brokers = [
  { id: "binance", name: "Binance", status: "Popular" },
  { id: "bybit", name: "Bybit", status: "Recommended" },
  { id: "okx", name: "OKX", status: "" },
  { id: "kucoin", name: "KuCoin", status: "" },
]

export function ConnectBrokerStep({ onNext, onBack }: ConnectBrokerStepProps) {
  const [selectedBroker, setSelectedBroker] = useState<string | null>(null)
  const [apiKey, setApiKey] = useState("")
  const [apiSecret, setApiSecret] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onNext()
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground tracking-tight text-balance">
          Connect Your Trading Account
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Your funds stay in your account. We never withdraw money.
        </p>
      </div>

      {/* Trust indicators */}
      <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-primary" />
          Read-only access
        </span>
        <span className="flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-primary" />
          Encrypted connection
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Broker selection */}
        <div className="space-y-3">
          <Label className="text-sm text-foreground">Select Your Broker</Label>
          <div className="grid grid-cols-2 gap-3">
            {brokers.map((broker) => (
              <motion.button
                key={broker.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedBroker(broker.id)}
                className={`
                  relative flex items-center justify-between p-4 rounded-xl border transition-all duration-200 text-left
                  ${
                    selectedBroker === broker.id
                      ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                      : "border-border bg-card hover:border-muted-foreground/30"
                  }
                `}
              >
                <div>
                  <div className="font-medium text-sm text-foreground">{broker.name}</div>
                  {broker.status && (
                    <div className="text-xs text-primary mt-0.5">{broker.status}</div>
                  )}
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </motion.button>
            ))}
          </div>
        </div>

        {/* API Key inputs */}
        {selectedBroker && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="apiKey" className="text-sm text-foreground">API Key</Label>
              <Input
                id="apiKey"
                type="text"
                placeholder="Enter your API key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                required
                className="h-12 bg-card border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary font-mono text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apiSecret" className="text-sm text-foreground">API Secret</Label>
              <Input
                id="apiSecret"
                type="password"
                placeholder="Enter your API secret"
                value={apiSecret}
                onChange={(e) => setApiSecret(e.target.value)}
                required
                className="h-12 bg-card border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary font-mono text-sm"
              />
            </div>
          </motion.div>
        )}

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
            disabled={!selectedBroker}
            className="flex-1 h-12 shimmer-btn bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl text-base font-medium disabled:opacity-40"
          >
            Securely Connect
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}
