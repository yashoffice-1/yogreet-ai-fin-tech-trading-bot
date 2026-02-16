import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { FeaturesDetailed } from "@/components/features-detailed"
import { SectionCTA } from "@/components/section-cta"
import { StickyCTA } from "@/components/sticky-cta"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Features - TradeAI | Fully Automated, Secure AI Trading",
  description:
    "Explore TradeAI features: fully automated 24/7 trading, bank-level security, no strategy sharing, profit-based pricing, and beginner-friendly design.",
}

export default function FeaturesPage() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-background">
        <Navbar />
        <PageHero
          label="Features"
          title="Built for Trust, Designed for Profit"
          description="Every feature is engineered to protect your funds, maximize your returns, and keep things simple."
        />
        <FeaturesDetailed />
        <StickyCTA />
        <FinalCTA />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
