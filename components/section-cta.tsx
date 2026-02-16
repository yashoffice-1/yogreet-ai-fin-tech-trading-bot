"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface SectionCTAProps {
  text?: string
  subtext?: string
}

export function SectionCTA({
  text = "Start Free",
  subtext,
}: SectionCTAProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center gap-3 py-12"
    >
      {subtext && (
        <p className="text-sm text-muted-foreground text-center max-w-md">{subtext}</p>
      )}
      <Link href="/onboarding">
        <Button
          size="lg"
          className="shimmer-btn bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 h-12 text-base font-medium shadow-lg shadow-primary/20"
        >
          {text}
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </Link>
    </motion.div>
  )
}
