import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { BentoGrid } from "@/components/bento-grid"
import { Audience } from "@/components/audience"
import { Pricing } from "@/components/pricing"
import { ComparisonTable } from "@/components/comparison-table"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-background">
        <Navbar />
        <Hero />
        <HowItWorks />
        <BentoGrid />
        <Audience />
        <Pricing />
        <ComparisonTable />
        <FinalCTA />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
