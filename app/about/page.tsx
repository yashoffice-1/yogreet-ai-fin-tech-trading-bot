import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Check, Mail, Shield, Zap, RefreshCw, BarChart, Lock, Sliders, Users, Briefcase, TrendingUp, Rocket, Brain, Puzzle, Eye, Phone } from "lucide-react"

export default function AboutPage() {
    return (
        <SmoothScroll>
            <div className="min-h-screen bg-background text-foreground font-sans">
                <Navbar />

                {/* Hero Section */}
                <section className="pt-32 pb-16 md:pt-48 md:pb-32 px-4 container mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                        Trading, <span className="text-primary">Simplified by AI</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
                        We built this platform with one clear mission: make intelligent trading accessible, transparent, and risk-aligned for everyone.
                    </p>
                    <div className="max-w-2xl mx-auto text-lg text-muted-foreground">
                        <p className="mb-4">
                            Traditional trading is complex, emotional, and time-consuming. Our AI-powered trading bot removes those barriers by using advanced automation and smart algorithms to trade on your behalf — without requiring you to understand charts, indicators, or strategies.
                        </p>
                    </div>
                </section>

                {/* Mission Section */}
                <section className="py-16 bg-muted/30">
                    <div className="container mx-auto px-4 text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary">
                            <Rocket className="w-4 h-4" /> Our Mission
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-12">Empowering Individuals with AI</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                            {[
                                { title: "Simple to use", icon: Zap, desc: "No complex setup required." },
                                { title: "Secure by design", icon: Shield, desc: "Your funds stay safe." },
                                { title: "Fairly priced", icon: RefreshCw, desc: "Pay only when you profit." },
                                { title: "Performance-focused", icon: BarChart, desc: "Optimized for results." },
                            ].map((item, index) => (
                                <Card key={index} className="bg-background/50 border-border/50 hover:border-primary/50 transition-colors">
                                    <CardContent className="pt-6 flex flex-col items-center">
                                        <div className="p-3 rounded-full bg-primary/10 mb-4">
                                            <item.icon className="w-6 h-6 text-primary" />
                                        </div>
                                        <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                        <p className="mt-8 text-lg font-medium">
                            We believe users should only pay when they earn — not before.
                        </p>
                    </div>
                </section>

                {/* Differentiators Section */}
                <section className="py-16 md:py-24 container mx-auto px-4">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary">
                            <Brain className="w-4 h-4" /> What Makes Us Different
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold">Why Choose Us?</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <Card className="border-border/50">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                    <TrendingUp className="w-6 h-6 text-primary" />
                                </div>
                                <CardTitle className="text-xl mb-2">Profit-Aligned Model</CardTitle>
                                <CardDescription>
                                    We don’t charge subscriptions or upfront fees. We succeed only when you succeed.
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-border/50">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                    <Lock className="w-6 h-6 text-primary" />
                                </div>
                                <CardTitle className="text-xl mb-2">Security First</CardTitle>
                                <CardDescription>
                                    <ul className="space-y-2 text-sm mt-2">
                                        <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 text-primary" /> Your funds remain in your trading account</li>
                                        <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 text-primary" /> We never withdraw or control your money</li>
                                        <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 text-primary" /> Secure API connections only</li>
                                    </ul>
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-border/50">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                    <Briefcase className="w-6 h-6 text-primary" />
                                </div>
                                <CardTitle className="text-xl mb-2">Proprietary AI Technology</CardTitle>
                                <CardDescription>
                                    Our vibe-coded AI logic is built to:
                                    <ul className="space-y-2 text-sm mt-2">
                                        <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 text-primary" /> Analyze market conditions continuously</li>
                                        <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 text-primary" /> Execute trades automatically</li>
                                        <li className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5 text-primary" /> Adapt to changing trends</li>
                                    </ul>
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card className="border-border/50">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                    <Sliders className="w-6 h-6 text-primary" />
                                </div>
                                <CardTitle className="text-xl mb-2">Transparency & Control</CardTitle>
                                <CardDescription>
                                    You can start, pause, or stop the bot at any time. Full visibility. No lock-ins.
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                </section>

                {/* Who We Serve Section */}
                <section className="py-16 bg-muted/30">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary">
                                <Users className="w-4 h-4" /> Who We Serve
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold">Built For Everyone</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto text-center">
                            <div className="p-6 bg-background rounded-xl border border-border/50">
                                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                    <Users className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">Beginners</h3>
                                <p className="text-muted-foreground text-sm">Entering trading with confidence</p>
                            </div>
                            <div className="p-6 bg-background rounded-xl border border-border/50">
                                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                    <Briefcase className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">Busy Professionals</h3>
                                <p className="text-muted-foreground text-sm">Automating wealth generation</p>
                            </div>
                            <div className="p-6 bg-background rounded-xl border border-border/50">
                                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                    <TrendingUp className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">Passive Seekers</h3>
                                <p className="text-muted-foreground text-sm">Generating income hands-free</p>
                            </div>
                        </div>

                        <div className="text-center mt-12 max-w-2xl mx-auto">
                            <h3 className="text-xl font-semibold mb-4 flex items-center justify-center gap-2">
                                <Eye className="w-5 h-5 text-primary" /> Our Vision
                            </h3>
                            <p className="text-muted-foreground">
                                To become the most trusted AI-powered trading automation platform, where technology works for people — not the other way around.
                            </p>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 text-center container mx-auto px-4">
                    <div className="bg-gradient-to-br from-primary/20 via-background to-background border border-primary/20 rounded-3xl p-8 md:p-16 max-w-4xl mx-auto relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-3xl rounded-full -mr-32 -mt-32 pointer-events-none" />

                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Start Free. Trade with AI.</h2>
                        <p className="text-xl md:text-2xl text-muted-foreground mb-8">Pay Only When You Profit.</p>
                        <Button size="lg" className="text-lg px-8 h-12 rounded-full">
                            Get Started Now
                        </Button>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="py-16 md:py-24 bg-muted/30">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

                            {/* Contact Info */}
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary">
                                    <Phone className="w-4 h-4" /> Contact Us
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold mb-6">We’re Here to Help</h2>
                                <p className="text-lg text-muted-foreground mb-8">
                                    Have questions about setup, security, or pricing? Our team is ready to assist you.
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-background rounded-lg border border-border/50">
                                            <Mail className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold mb-1">Get in Touch</h3>
                                            <p className="text-muted-foreground">support@yourdomain.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-background rounded-lg border border-border/50">
                                            <Users className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold mb-1">Business Hours</h3>
                                            <p className="text-muted-foreground">Monday – Friday, 9 AM – 6 PM</p>
                                        </div>
                                    </div>

                                    <div className="mt-8 p-6 bg-background rounded-xl border border-border/50">
                                        <h3 className="font-semibold mb-4 flex items-center gap-2">
                                            <Shield className="w-5 h-5 text-primary" /> Support & Trust
                                        </h3>
                                        <ul className="space-y-3 text-sm text-muted-foreground">
                                            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Fast response time</li>
                                            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Secure communication</li>
                                            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> No spam, ever</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Send us a Message</CardTitle>
                                    <CardDescription>Fill out the form below and we'll get back to you.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Full Name</Label>
                                            <Input id="name" placeholder="John Doe" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email Address</Label>
                                            <Input id="email" type="email" placeholder="john@example.com" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="subject">Subject</Label>
                                            <Input id="subject" placeholder="How can we help?" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="message">Message</Label>
                                            <Textarea id="message" placeholder="Your message..." rows={4} />
                                        </div>
                                        <Button type="submit" className="w-full">Send Message</Button>
                                    </form>
                                </CardContent>
                            </Card>

                        </div>
                    </div>
                </section>

                <Footer />
            </div>
        </SmoothScroll>
    )
}
