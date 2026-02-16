import type React from "react"
import type { Metadata } from "next"
import { Manrope, Instrument_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { CookieConsent } from "@/components/cookie-consent"
import "./globals.css"

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
})

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "AI Trading Bot - Automated AI Trading | Pay Only When You Profit",
  description:
    "Fully automated AI trading bot. No upfront fees, no subscriptions. Connect your account, activate the bot, and earn profits 24/7. Only 5% of profit generated.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${manrope.variable} ${instrumentSans.variable} font-sans antialiased`}>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
        <Analytics />
        <CookieConsent />
      </body>
    </html>
  )
}
