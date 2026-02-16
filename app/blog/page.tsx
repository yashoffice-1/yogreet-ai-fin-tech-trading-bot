"use client"

import { useState } from "react"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"
import { blogPosts, BlogPost } from "@/lib/blog"
import { motion } from "framer-motion"
import Link from "next/link"
import { Clock, Calendar, ArrowRight, Search } from "lucide-react"

const categories = [
    "All",
    "AI Trading",
    "Automation",
    "Platform Updates",
    "Security & Compliance",
    "Beginner Guides",
    "Market Insights",
]

export default function BlogPage() {
    const [activeCategory, setActiveCategory] = useState("All")

    const filteredPosts = activeCategory === "All"
        ? blogPosts
        : blogPosts.filter(post => post.category === activeCategory)

    return (
        <SmoothScroll>
            <main className="min-h-screen bg-background">
                <Navbar />
                <PageHero
                    label="Blog"
                    title="Insights, Updates & AI Trading Knowledge"
                    description="Stay updated with the latest insights on AI trading, automation, market trends, and platform updates. Learn how AI can simplify trading and help you make smarter decisions."
                />

                {/* Categories Section */}
                <section className="py-12 border-b border-border">
                    <div className="max-w-6xl mx-auto px-4">
                        <div className="flex flex-wrap justify-center gap-3">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary border border-border"
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Blog Posts Grid */}
                <section className="py-20">
                    <div className="max-w-6xl mx-auto px-4">
                        {filteredPosts.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {filteredPosts.map((post, index) => (
                                    <BlogCard key={post.slug} post={post} index={index} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-secondary/20 rounded-2xl border border-dashed border-border">
                                <Search className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="text-xl font-semibold text-foreground">No posts found</h3>
                                <p className="text-muted-foreground mt-2">Try selecting a different category.</p>
                            </div>
                        )}
                    </div>
                </section>

                <FinalCTA />
                <Footer />
            </main>
        </SmoothScroll>
    )
}

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group"
        >
            <Link href={`/blog/${post.slug}`} className="block h-full">
                <div className="flex flex-col h-full bg-card/40 backdrop-blur-sm border border-border rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary/50 hover:bg-card/60">
                    {/* Card Header/Thumbnail Placeholder */}
                    <div className="aspect-[16/9] w-full bg-secondary/30 relative">
                        <div className="absolute inset-0 flex items-center justify-center opacity-20">
                            <span className="text-4xl font-bold">{post.category.charAt(0)}</span>
                        </div>
                        <div className="absolute top-4 left-4">
                            <span className="bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border border-primary/20">
                                {post.category}
                            </span>
                        </div>
                    </div>

                    <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-3 line-clamp-2">
                            {post.title}
                        </h3>
                        <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">
                            {post.description}
                        </p>

                        <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground uppercase tracking-widest pt-5 border-t border-border">
                            <div className="flex items-center gap-3">
                                <span className="flex items-center gap-1">
                                    <Clock size={12} className="text-primary/70" /> {post.readTime}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Calendar size={12} className="text-primary/70" /> {post.publishDate}
                                </span>
                            </div>
                            <span className="text-primary group-hover:translate-x-1 transition-transform flex items-center gap-1 font-bold">
                                Read More <ArrowRight size={14} />
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}
