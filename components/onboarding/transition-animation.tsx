"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface TransitionAnimationProps {
  copy: string
}

export function TransitionAnimation({ copy }: TransitionAnimationProps) {
  const [dotCount, setDotCount] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setDotCount((prev) => (prev + 1) % 4)
    }, 400)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center gap-8 py-12"
    >
      {/* Animated trading bot visualization */}
      <div className="relative w-48 h-48">
        {/* Outer ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-primary/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        {/* Middle ring */}
        <motion.div
          className="absolute inset-4 rounded-full border-2 border-primary/30"
          animate={{ rotate: -360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
        {/* Inner ring */}
        <motion.div
          className="absolute inset-8 rounded-full border-2 border-primary/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        {/* Center pulse */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div
              className="w-10 h-10 rounded-full bg-primary/40 flex items-center justify-center"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            >
              <div className="w-5 h-5 rounded-full bg-primary" />
            </motion.div>
          </motion.div>
        </div>
        {/* Orbiting dots */}
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute w-2.5 h-2.5 rounded-full bg-primary"
            style={{
              top: "50%",
              left: "50%",
              marginTop: -5,
              marginLeft: -5,
            }}
            animate={{
              x: [0, Math.cos(i * (Math.PI / 2)) * 70],
              y: [0, Math.sin(i * (Math.PI / 2)) * 70],
              opacity: [0, 1, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      {/* Microcopy */}
      <div className="text-center">
        <p className="text-muted-foreground text-base">
          {copy.replace(/\.{3}$/, "")}{".".repeat(dotCount)}
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-64 h-1 bg-secondary rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.6, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  )
}
