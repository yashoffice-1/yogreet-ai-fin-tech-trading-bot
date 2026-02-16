"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

interface StepIndicatorProps {
  currentStep: number
  totalSteps: number
}

const stepLabels = ["Create Account", "Connect Broker", "Activate Bot"]

export function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-2 max-w-md mx-auto">
      {Array.from({ length: totalSteps }, (_, i) => {
        const step = i + 1
        const isCompleted = currentStep > step
        const isActive = currentStep === step

        return (
          <div key={step} className="flex items-center gap-2 flex-1">
            <div className="flex flex-col items-center gap-1.5 flex-1">
              <div className="flex items-center gap-2 w-full">
                <div
                  className={`
                    w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium shrink-0 transition-colors duration-300
                    ${isCompleted ? "bg-primary text-primary-foreground" : ""}
                    ${isActive ? "bg-primary text-primary-foreground" : ""}
                    ${!isCompleted && !isActive ? "bg-secondary text-muted-foreground" : ""}
                  `}
                >
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    step
                  )}
                </div>
                {i < totalSteps - 1 && (
                  <div className="h-px flex-1 bg-border relative overflow-hidden">
                    {isCompleted && (
                      <motion.div
                        className="absolute inset-0 bg-primary"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.4 }}
                        style={{ transformOrigin: "left" }}
                      />
                    )}
                  </div>
                )}
              </div>
              <span
                className={`text-xs transition-colors duration-300 ${
                  isActive || isCompleted ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {stepLabels[i]}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
