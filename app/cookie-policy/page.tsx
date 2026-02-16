import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function CookiePage() {
    return (
        <SmoothScroll>
            <div className="min-h-screen bg-background text-foreground font-sans">
                <Navbar />

                <main className="pt-32 pb-16 container mx-auto px-4 max-w-4xl">
                    <h1 className="text-3xl md:text-5xl font-bold mb-8">Cookie Policy</h1>
                    <p className="text-muted-foreground mb-12">Last updated: {new Date().toLocaleDateString()}</p>

                    <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
                        <section>
                            <h3 className="text-xl font-semibold mb-3">What Are Cookies?</h3>
                            <p>
                                Cookies are small text files placed on your device when you visit a website to store information about your preferences and activity.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">Types of Cookies We Use</h3>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><span className="font-semibold">Essential Cookies:</span> Required for basic site functionality.</li>
                                <li><span className="font-semibold">Analytics Cookies:</span> Help us analyze use of our site to improve features.</li>
                                <li><span className="font-semibold">Performance Cookies:</span> Enable better performance and service delivery.</li>
                            </ul>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">Third-Party Cookies</h3>
                            <p>
                                We may allow trusted third parties (like analytics platforms) to place cookies to help us improve Services.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">Your Choices</h3>
                            <p>
                                You can manage or disable cookies through your browser settings. Disabling cookies may affect how the site functions.
                            </p>
                        </section>

                        <section>
                            <h3 className="text-xl font-semibold mb-3">Changes</h3>
                            <p>
                                We may update this Cookie Policy. Continued use of the site indicates acceptance.
                            </p>
                        </section>
                    </div>
                </main>

                <Footer />
            </div>
        </SmoothScroll>
    )
}
