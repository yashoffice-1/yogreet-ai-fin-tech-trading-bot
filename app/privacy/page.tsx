import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
    return (
        <SmoothScroll>
            <div className="min-h-screen bg-background text-foreground font-sans">
                <Navbar />

                <main className="pt-32 pb-16 container mx-auto px-4 max-w-4xl">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Privacy Policy</h1>
                    <p className="text-primary font-medium mb-12">Effective Date: 26 August 2024</p>

                    <div className="prose prose-invert max-w-none space-y-12 text-muted-foreground leading-relaxed text-lg">
                        <section>
                            <p className="text-xl text-foreground">
                                Welcome to **SelfConnect**. This application (“App”) is developed and managed by **Yogreet Global LLP**.
                            </p>
                            <p className="mt-4">
                                This Privacy Policy explains how we collect, use, protect, and disclose your information when you use our App, including communication via WhatsApp Business API within the Meta (Facebook) environment. This policy applies to all users of the App.
                            </p>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">1</span>
                                Information We Collect
                            </h2>

                            <div className="space-y-4 pl-11">
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground mb-2">a) Personal Information</h3>
                                    <p>When you register or interact with SelfConnect, we may collect:</p>
                                    <ul className="list-disc pl-5 mt-2 space-y-1">
                                        <li>Name</li>
                                        <li>Email address</li>
                                        <li>Phone number</li>
                                        <li>Any other information you voluntarily provide</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold text-foreground mb-2">b) Usage & Device Information</h3>
                                    <p>We automatically collect technical information including:</p>
                                    <ul className="list-disc pl-5 mt-2 space-y-1">
                                        <li>IP address</li>
                                        <li>Device type</li>
                                        <li>Operating system</li>
                                        <li>App usage and interaction data</li>
                                    </ul>
                                    <p className="mt-2 italic">This information helps us enhance performance, security, and user experience.</p>
                                </div>

                                <div>
                                    <h3 className="text-lg font-semibold text-foreground mb-2">c) Communications Information</h3>
                                    <p>When using WhatsApp messaging features, we process message content and communication data exchanged via the WhatsApp Business API.</p>
                                    <p className="mt-2 text-sm italic">This data is processed only for customer communication, automation, and support, and in accordance with Meta and WhatsApp policies.</p>
                                </div>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">2</span>
                                Use of Information
                            </h2>
                            <div className="pl-11 space-y-4">
                                <p>We use your information to:</p>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>Provide, operate, and improve the App</li>
                                    <li>Enable WhatsApp-based communication and automation</li>
                                    <li>Send service-related and marketing messages (with lawful consent)</li>
                                    <li>Monitor analytics, security, and performance</li>
                                    <li>Personalize content and improve user experience</li>
                                </ul>
                                <p className="font-medium text-primary mt-4 italic">We do not misuse, spam, or sell your personal information.</p>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">3</span>
                                Sharing & Disclosure of Information
                            </h2>
                            <div className="pl-11 space-y-4 text-sm">
                                <p>We do not sell, trade, or rent your personal data.</p>
                                <p>Information may be shared only when:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Required to deliver services (e.g., hosting, analytics, CRM, customer support providers)</li>
                                    <li>Required by law, regulation, court order, or government request</li>
                                    <li>Necessary to protect legal rights, public safety, or platform integrity</li>
                                    <li>In case of a merger, acquisition, or sale of assets</li>
                                </ul>
                                <p className="italic">All third parties are obligated to maintain strict confidentiality and data security.</p>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">4</span>
                                Data Security
                            </h2>
                            <div className="pl-11">
                                <p>We implement appropriate technical and organizational safeguards to protect your data against unauthorized access, loss, or misuse. While no system is completely secure, we continuously improve our security measures.</p>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">5</span>
                                User Data Deletion
                            </h2>
                            <div className="pl-11">
                                <p>Users may request deletion of their personal data at any time.</p>
                                <div className="mt-4 bg-secondary/30 p-6 rounded-2xl border border-border space-y-4">
                                    <ul className="list-none space-y-2">
                                        <li>📧 **Email**: [support@yogreet.com](mailto:support@yogreet.com)</li>
                                        <li>📝 **Subject line**: “Data Deletion Request – SelfConnect”</li>
                                        <li>👤 **Inclusions**: Your connected Facebook or Instagram username</li>
                                    </ul>
                                    <p className="mt-4">After verification, all related data (including message history and identifiers) will be deleted within 7 working days.</p>
                                    <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm font-bold uppercase tracking-widest text-center">
                                        ⚠️ Deleted data cannot be recovered.
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-mono">6</span>
                                Changes to This Privacy Policy
                            </h2>
                            <div className="pl-11">
                                <p>We may update this Privacy Policy periodically to reflect changes in legal, technical, or business requirements. Updates will be posted on this page with a revised effective date.</p>
                            </div>
                        </section>

                        <section className="bg-card p-8 rounded-3xl border border-border">
                            <h2 className="text-2xl font-bold text-foreground mb-4">Contact Us</h2>
                            <p className="mb-4 text-muted-foreground">If you have questions or concerns about this Privacy Policy, please contact us:</p>
                            <a href="mailto:support@yogreet.com" className="inline-flex items-center gap-3 text-primary font-bold text-xl hover:underline mb-6">
                                📧 support@yogreet.com
                            </a>
                            <p className="font-bold text-lg text-foreground pt-4 border-t border-border/50">Yogreet Global LLP</p>
                        </section>
                    </div>
                </main>

                <Footer />
            </div>
        </SmoothScroll>
    )
}
