"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bot, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { StepIndicator } from "@/components/onboarding/step-indicator"
import { CreateAccountStep } from "@/components/onboarding/create-account-step"
import { ConnectBrokerStep } from "@/components/onboarding/connect-broker-step"
import { ActivateBotStep } from "@/components/onboarding/activate-bot-step"
import { DashboardStep } from "@/components/onboarding/dashboard-step"
import { TransitionAnimation } from "@/components/onboarding/transition-animation"

const TOTAL_STEPS = 4

const microCopy = [
  "AI analyzing market opportunities...",
  "Setting up secure trading environment...",
  "Preparing profit-driven strategy...",
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [transitionCopy, setTransitionCopy] = useState("")

  function handleNextStep() {
    const copyIndex = currentStep - 1
    setTransitionCopy(microCopy[copyIndex] || microCopy[0])
    setIsTransitioning(true)

    setTimeout(() => {
      setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS))
      setIsTransitioning(false)
    }, 2800)
  }

  function handlePrevStep() {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border">
        <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </Link>
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Bot className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-foreground">TradeAI</span>
        </Link>
        <div className="w-16" />
      </header>

      {/* Progress */}
      {currentStep < TOTAL_STEPS && (
        <div className="px-6 pt-6">
          <StepIndicator currentStep={currentStep} totalSteps={TOTAL_STEPS - 1} />
        </div>
      )}

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <AnimatePresence mode="wait">
          {isTransitioning ? (
            <TransitionAnimation key="transition" copy={transitionCopy} />
          ) : (
            <motion.div
              key={`step-${currentStep}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-lg"
            >
              {currentStep === 1 && <CreateAccountStep onNext={handleNextStep} />}
              {currentStep === 2 && <ConnectBrokerStep onNext={handleNextStep} onBack={handlePrevStep} />}
              {currentStep === 3 && <ActivateBotStep onNext={handleNextStep} onBack={handlePrevStep} />}
              {currentStep === 4 && <DashboardStep />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
