import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { FAQSection } from "@/components/faq-section"
import { SectionCTA } from "@/components/section-cta"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "FAQ - TradeAI | Your Questions Answered",
  description:
    "Get answers about TradeAI's security, pricing, risk management, account setup, and how the AI trading bot works.",
}

export default function FAQPage() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-background">
        <Navbar />
        <PageHero
          label="FAQ"
          title="Got Questions? We Have Answers."
          description="Everything you need to know about TradeAI, security, pricing, and more."
        />
        <FAQSection />
        <SectionCTA
          text="Still Have Questions? Start Free & Explore"
          subtext="Experience the platform firsthand. No commitment required."
        />
        <FinalCTA />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
