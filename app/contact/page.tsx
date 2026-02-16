import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Clock, Shield, Check, MessageSquare, Twitter, Disc, Phone, Globe, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
    return (
        <SmoothScroll>
            <div className="min-h-screen bg-background text-foreground font-sans">
                <Navbar />

                {/* Header Section */}
                <section className="pt-32 pb-16 md:pt-48 md:pb-32 px-4 container mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary">
                        <Phone className="w-4 h-4" /> Contact Us
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                        We’re Here to Help
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
                        Have questions about setup, security, or pricing? Our team is ready to assist you.
                    </p>
                </section>

                {/* Contact Content */}
                <section className="pb-24 container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

                        {/* Contact Info Side */}
                        <div className="space-y-8">
                            <div className="bg-muted/30 p-8 rounded-2xl border border-border/50">
                                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                    <Mail className="w-5 h-5" /> Get in Touch
                                </h2>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-background rounded-lg border border-border/50">
                                            <Mail className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold mb-1">Email</h3>
                                            <p className="text-muted-foreground">support@yourdomain.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-background rounded-lg border border-border/50">
                                            <Clock className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold mb-1">Business Hours</h3>
                                            <p className="text-muted-foreground">Monday – Friday, 9 AM – 6 PM</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-muted/30 p-8 rounded-2xl border border-border/50">
                                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                    <Shield className="w-5 h-5" /> Support & Trust
                                </h2>
                                <ul className="space-y-4">
                                    <li className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <Check className="w-4 h-4" />
                                        </div>
                                        <span className="text-lg">Fast response time</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <Shield className="w-4 h-4" />
                                        </div>
                                        <span className="text-lg">Secure communication</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <Check className="w-4 h-4" />
                                        </div>
                                        <span className="text-lg">No spam, ever</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="bg-primary/5 p-8 rounded-2xl border border-primary/20">
                                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                    <Globe className="w-5 h-5" /> Stay Connected
                                </h2>
                                <p className="text-muted-foreground mb-6">
                                    Follow us for updates, product improvements, and AI insights.
                                </p>
                                <div className="flex gap-4">
                                    <Button variant="outline" size="icon" className="rounded-full">
                                        <Twitter className="w-5 h-5" />
                                    </Button>
                                    <Button variant="outline" size="icon" className="rounded-full">
                                        <MessageSquare className="w-5 h-5" />
                                    </Button>
                                    <Button variant="outline" size="icon" className="rounded-full">
                                        <Disc className="w-5 h-5" />
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form Side */}
                        <Card className="h-fit">
                            <CardHeader>
                                <CardTitle className="text-2xl">Contact Form</CardTitle>
                                <CardDescription>
                                    Fill out the form below and we'll get back to you as soon as possible.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form className="space-y-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="fullname">Full Name</Label>
                                        <Input id="fullname" placeholder="John Doe" />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input id="email" type="email" placeholder="john@example.com" />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="subject">Subject</Label>
                                        <Input id="subject" placeholder="What is this regarding?" />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="message">Message</Label>
                                        <Textarea
                                            id="message"
                                            placeholder="Type your message here..."
                                            className="min-h-[150px]"
                                        />
                                    </div>

                                    <Button type="submit" className="w-full text-lg h-12">
                                        Send Message
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                    </div>
                </section>

                {/* Disclaimer Section */}
                <section className="py-12 bg-muted/50 border-t border-border/50">
                    <div className="container mx-auto px-4 max-w-4xl text-center">
                        <div className="inline-flex items-center justify-center p-3 mb-6 rounded-full bg-primary/10 text-primary dark:text-primary">
                            <AlertTriangle className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Disclaimer</h3>
                        <p className="text-muted-foreground">
                            We provide automated trading tools and technology. We do not provide financial advice. Trading involves market risk.
                        </p>
                    </div>
                </section>

                <Footer />
            </div>
        </SmoothScroll>
    )
}
