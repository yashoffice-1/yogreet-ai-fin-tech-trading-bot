"use client"

import { useParams } from "next/navigation"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"
import { blogPosts } from "@/lib/blog"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Clock, Calendar, ArrowLeft, User, Share2 } from "lucide-react"
import { notFound } from "next/navigation"

export default function BlogPostPage() {
    const params = useParams()
    const slug = params.slug as string
    const post = blogPosts.find((p) => p.slug === slug)

    if (!post) {
        notFound()
    }

    return (
        <SmoothScroll>
            <main className="min-h-screen bg-background">
                <Navbar />

                {/* Article Progress Bar (Optional UI Polish) */}
                <div className="fixed top-0 left-0 w-full h-1 bg-primary/20 z-[60]">
                    <motion.div
                        className="h-full bg-primary"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.5 }}
                        style={{ originX: 0 }}
                    />
                </div>

                <section className="pt-32 pb-20">
                    <div className="max-w-4xl mx-auto px-4">
                        {/* Back Button */}
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group"
                        >
                            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                            Back to Blog
                        </Link>

                        {/* Header */}
                        <div className="mb-12">
                            <span className="inline-block bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-primary/20 mb-6">
                                {post.category}
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                                {post.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-b border-border pb-8">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                                        <User size={14} className="text-primary" />
                                    </div>
                                    <span>{post.author}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} className="text-primary/70" />
                                    <span>{post.publishDate}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={16} className="text-primary/70" />
                                    <span>{post.readTime}</span>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <article className="prose prose-invert prose-red max-w-none">
                            <div className="blog-content text-muted-foreground leading-relaxed text-lg space-y-8">
                                {/* Intro */}
                                <p className="text-xl text-foreground font-medium italic border-l-4 border-primary pl-6 py-2">
                                    {post.metaDescription}
                                </p>

                                {/* Rendering the content based on double-hashes for sections */}
                                <div className="space-y-6">
                                    {post.content.split('##').map((section, i) => {
                                        if (!section.trim()) return null;
                                        const [title, ...content] = section.split('\n');
                                        return (
                                            <div key={i} className="space-y-4">
                                                <h2 className="text-2xl md:text-3xl font-bold text-foreground pt-4">
                                                    {title.trim()}
                                                </h2>
                                                <div className="space-y-4 whitespace-pre-line">
                                                    {content.join('\n').trim()}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </article>

                        {/* CTA Inside Blog */}
                        <div className="mt-20 p-8 md:p-12 rounded-3xl bg-secondary/30 border border-border relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 transition-colors group-hover:bg-primary/10" />
                            <div className="relative z-10 text-center md:text-left md:flex items-center justify-between gap-8">
                                <div>
                                    <h3 className="text-2xl font-bold text-foreground mb-4">Want to Experience AI Trading?</h3>
                                    <p className="text-muted-foreground">Start free and pay only when you profit. No upfront costs, no catches.</p>
                                </div>
                                <Link href="/onboarding" className="mt-8 md:mt-0 flex-shrink-0">
                                    <Button size="lg" className="shimmer-btn bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 font-bold">
                                        Start Free
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Share & Tags */}
                        <div className="mt-12 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-6">
                            <div className="flex items-center gap-3">
                                <span className="text-sm font-bold text-foreground">Tags:</span>
                                <span className="text-xs bg-secondary/50 px-3 py-1 rounded-full border border-border">AI</span>
                                <span className="text-xs bg-secondary/50 px-3 py-1 rounded-full border border-border">Trading</span>
                                <span className="text-xs bg-secondary/50 px-3 py-1 rounded-full border border-border">{post.category}</span>
                            </div>
                            <Button variant="outline" size="sm" className="rounded-full gap-2">
                                <Share2 size={14} /> Share Article
                            </Button>
                        </div>
                    </div>
                </section>

                <FinalCTA />
                <Footer />
            </main>

            <style jsx global>{`
        .blog-content h2 {
          color: white;
          margin-top: 2.5rem;
          margin-bottom: 1.5rem;
          font-weight: 700;
        }
        .blog-content p {
          margin-bottom: 1.5rem;
        }
        .blog-content ul {
          list-style-type: none;
          padding-left: 0;
          margin-bottom: 2rem;
        }
        .blog-content ul li {
          position: relative;
          padding-left: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .blog-content ul li::before {
          content: "→";
          position: absolute;
          left: 0;
          color: #ED3226;
          font-weight: bold;
        }
        .blog-content strong {
          color: #ED3226;
          font-weight: 600;
        }
      `}</style>
        </SmoothScroll>
    )
}
