import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function TermsPage() {
    return (
        <SmoothScroll>
            <div className="min-h-screen bg-background text-foreground font-sans">
                <Navbar />

                <main className="pt-32 pb-16 container mx-auto px-4 max-w-4xl">
                    <h1 className="text-3xl md:text-5xl font-bold mb-8">Terms & Conditions</h1>
                    <p className="text-muted-foreground mb-12">Last updated: {new Date().toLocaleDateString()}</p>

                    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
                        <section>
                            <h2 className="text-2xl font-semibold mb-4">Welcome to TradeAI</h2>
                            <p>
                                These Terms & Conditions (“Terms”) govern your use of our website and services. By accessing or using our platform, you agree to be bound by these Terms.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h3>
                            <p>
                                You must be at least 18 years old to use our services. By using this website, you confirm that you meet this eligibility requirement.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">2. Services Provided</h3>
                            <p>
                                We provide automated trading technology and tools (“Services”) powered by AI. Use of these Services is subject to your acceptance of all terms, policies, and disclaimers stated here.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">3. User Accounts</h3>
                            <p>
                                You agree to provide accurate, current, and complete information during registration. You are responsible for maintaining the confidentiality of your account credentials.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">4. Use of Services</h3>
                            <p>
                                You agree not to misuse our Services or attempt to access areas that are restricted or require authorization. You must comply with all applicable laws and regulations.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">5. Payments & Billing</h3>
                            <p>
                                Our Services may involve fees as per the pricing model displayed on our Pricing page. You agree to pay all charges associated with your use of the Services.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">6. Third-Party Tools & Links</h3>
                            <p>
                                We may provide links to third-party tools or services. We do not monitor or control these third parties and are not responsible for their content or practices.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">7. Limitation of Liability</h3>
                            <p>
                                To the maximum extent permitted by law, we shall not be liable for direct, indirect, incidental, consequential, or punitive damages arising from your use of our Services.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">8. Amendments</h3>
                            <p>
                                We may revise these Terms at any time by posting updated Terms on the website. Your continued use after revisions means you accept the changes.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">9. Governing Law</h3>
                            <p>
                                These Terms are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of courts in India.
                            </p>
                        </section>
                    </div>
                </main>

                <Footer />
            </div>
        </SmoothScroll>
    )
}
