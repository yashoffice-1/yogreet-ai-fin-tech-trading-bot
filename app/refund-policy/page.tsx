import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function RefundPage() {
    return (
        <SmoothScroll>
            <div className="min-h-screen bg-background text-foreground font-sans">
                <Navbar />

                <main className="pt-32 pb-16 container mx-auto px-4 max-w-4xl">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Refund Policy</h1>
                    <div className="h-1 w-20 bg-primary mb-12"></div>

                    <div className="prose prose-invert max-w-none space-y-12 text-muted-foreground leading-relaxed text-lg">
                        <section>
                            <h2 className="text-2xl font-bold text-foreground mb-4 font-sans">Company Overview</h2>
                            <p>
                                Yogreet Global LLP specializes in providing AI-based chatbot and automation solutions for platforms such as WhatsApp, Facebook, and other digital communication channels, serving a wide range of customer needs.
                            </p>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">1</span>
                                Eligibility for Refund
                            </h2>
                            <div className="pl-11 space-y-4">
                                <p>We offer a “No Questions Asked” refund policy for all eligible purchases made on our platform.</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>This policy applies to purchases of our digital products and services.</li>
                                    <li>No justification is required to request a refund within the eligible period.</li>
                                </ul>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">2</span>
                                Refund Period
                            </h2>
                            <div className="pl-11">
                                <p className="text-foreground font-semibold">Refund requests must be submitted within 7 days from the date of purchase.</p>
                                <p className="mt-2">Requests made after this period will not be eligible for a refund.</p>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">3</span>
                                How to Request a Refund
                            </h2>
                            <div className="pl-11">
                                <p>To initiate a refund request, customers must:</p>
                                <div className="mt-4 bg-secondary/30 p-6 rounded-2xl border border-border">
                                    <p className="flex items-center gap-2 mb-4">
                                        📧 Email: <a href="mailto:support@yogreet.com" className="text-primary font-bold hover:underline">support@yogreet.com</a>
                                    </p>
                                    <p className="font-semibold text-foreground mb-2">Share the following details:</p>
                                    <ul className="list-disc pl-5 space-y-1">
                                        <li>Transaction ID</li>
                                        <li>Date of purchase</li>
                                    </ul>
                                    <p className="mt-4 italic text-sm">No additional explanation or documentation is required.</p>
                                </div>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">4</span>
                                Refund Processing
                            </h2>
                            <div className="pl-11 space-y-4">
                                <p>Once a valid refund request is received, it will be reviewed and approved promptly.</p>
                                <p>Approved refunds will be credited to the original method of payment.</p>
                                <p>The refund amount will reflect in the customer’s account within 5–7 working days from the date of approval.</p>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">5</span>
                                Limitations
                            </h2>
                            <div className="pl-11 space-y-4">
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Refunds are applicable only to the original purchase amount.</li>
                                    <li>Any additional costs, third-party charges, or expenses incurred are non-refundable.</li>
                                    <li>Services used or accessed beyond the 7-day refund window are not eligible for refunds.</li>
                                </ul>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">6</span>
                                Legal Compliance
                            </h2>
                            <div className="pl-11">
                                <p>Yogreet Global LLP is registered in India and operates in compliance with all applicable laws and regulations under the Indian judicial system.</p>
                                <p className="mt-2">This Refund Policy adheres to relevant Indian consumer protection and digital service regulations.</p>
                            </div>
                        </section>

                        <section className="bg-card p-8 rounded-3xl border border-border">
                            <h2 className="text-2xl font-bold text-foreground mb-4">Customer Support</h2>
                            <p className="mb-4">For questions, clarification, or assistance regarding refunds, please contact our support team:</p>
                            <a href="mailto:support@yogreet.com" className="inline-flex items-center gap-3 text-primary font-bold text-xl hover:underline">
                                📧 support@yogreet.com
                            </a>
                        </section>

                        <section className="pt-8 border-t border-border">
                            <p className="text-sm">
                                <span className="font-bold text-foreground">Policy Updates:</span> This Refund Policy may be updated periodically to reflect changes in services, business practices, or regulatory requirements. Customers are encouraged to review this page regularly.
                            </p>
                        </section>
                    </div>
                </main>

                <Footer />
            </div>
        </SmoothScroll>
    )
}
