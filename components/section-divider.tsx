"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

interface SectionDividerProps {
  text?: string
}

export function SectionDivider({ text }: SectionDividerProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center gap-4 py-10"
    >
      {/* Animated dot cluster */}
      <div className="relative w-20 h-20">
        <motion.div
          className="absolute inset-0 rounded-full border border-primary/20"
          animate={isInView ? { rotate: 360 } : {}}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-3 rounded-full border border-primary/30"
          animate={isInView ? { rotate: -360 } : {}}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-3 h-3 rounded-full bg-primary"
            animate={isInView ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
      {text && (
        <p className="text-xs text-muted-foreground tracking-wider uppercase">{text}</p>
      )}
    </motion.div>
  )
}
