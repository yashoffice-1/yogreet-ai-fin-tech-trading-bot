"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { X } from "lucide-react"

export function CookieConsent() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        // Check if user has already accepted cookies
        const consent = localStorage.getItem("cookie-consent")
        if (!consent) {
            // Show with a small delay for better UX
            const timer = setTimeout(() => setIsVisible(true), 1000)
            return () => clearTimeout(timer)
        }
    }, [])

    const handleAccept = () => {
        localStorage.setItem("cookie-consent", "true")
        setIsVisible(false)
    }

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50 p-6 bg-card border border-border rounded-xl shadow-lg"
                >
                    <button
                        onClick={() => setIsVisible(false)}
                        className="absolute top-2 right-2 p-1 text-muted-foreground hover:text-foreground"
                    >
                        <X size={16} />
                    </button>

                    <h3 className="font-semibold mb-2">We use cookies 🍪</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        We use cookies to improve your experience and analyze our traffic. By clicking "Accept", you agree to our use of cookies.
                    </p>

                    <div className="flex gap-3">
                        <Button size="sm" onClick={handleAccept} className="w-full">
                            Accept
                        </Button>
                        <Link href="/cookie-policy" className="w-full">
                            <Button variant="outline" size="sm" className="w-full">
                                Learn More
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
