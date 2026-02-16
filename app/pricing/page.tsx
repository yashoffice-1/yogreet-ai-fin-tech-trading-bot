import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { PricingDetailed } from "@/components/pricing-detailed"
import { SectionDivider } from "@/components/section-divider"
import { PricingExamples } from "@/components/pricing-examples"
import { SectionCTA } from "@/components/section-cta"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Pricing - TradeAI | Pay Only When You Profit",
  description:
    "Simple, honest pricing. No subscriptions, no hidden fees. Only 5% of profit generated. If you don't profit, you don't pay.",
}

export default function PricingPage() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-background">
        <Navbar />
        <PageHero
          label="Pricing"
          title="No Profit = No Fee"
          description="Free forever. No subscriptions. We only earn when you earn."
        />
        <PricingDetailed />
        <SectionDivider text="Real examples" />
        {/* <PricingExamples /> */}
        <SectionCTA
          text="Start Free - Pay Only When You Profit"
          subtext="Zero risk. Zero upfront cost. Just results."
        />
        <FinalCTA />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
