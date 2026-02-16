import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { HowItWorksSteps } from "@/components/how-it-works-steps"
import { SectionCTA } from "@/components/section-cta"
import { SectionDivider } from "@/components/section-divider"
import { HowItWorksTimeline } from "@/components/how-it-works-timeline"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "How It Works - TradeAI | Start Earning in 5 Steps",
  description:
    "Learn how TradeAI works: connect your account, activate the AI bot, and start earning profits automatically. No coding or trading experience needed.",
}

export default function HowItWorksPage() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-background">
        <Navbar />
        <PageHero
          label="How It Works"
          title="5 Steps to Automated Profit"
          description="No coding. No trading knowledge. Connect, activate, and earn."
        />
        <HowItWorksSteps />
        <SectionCTA
          text="Start Free"
          subtext="Ready to let AI trade for you? Get started in under 2 minutes."
        />
        <SectionDivider text="See the full journey" />
        <HowItWorksTimeline />
        <SectionCTA
          text="Start Free"
          subtext="Join 2,400+ traders already earning with AI."
        />
        <FinalCTA />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
