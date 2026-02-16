"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ChevronDown, Shield, Banknote, AlertTriangle, Settings, Eye } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

interface FAQCategory {
  icon: typeof Shield
  label: string
  items: FAQItem[]
}

const categories: FAQCategory[] = [
  {
    icon: Shield,
    label: "Security",
    items: [
      {
        question: "Are my funds safe?",
        answer:
          "Absolutely. Your funds always remain in your own brokerage account. We never have withdrawal access. The bot connects via read-and-trade API keys only -- it can place trades but cannot move your money.",
      },
      {
        question: "Is my data encrypted?",
        answer:
          "Yes. All API connections use AES-256 encryption, and your credentials are stored using industry-standard hashing. We follow strict security protocols to protect your information.",
      },
      {
        question: "Can TradeAI withdraw my funds?",
        answer:
          "No. The API keys you provide only allow trading access. We have zero ability to withdraw, transfer, or move your funds in any way.",
      },
    ],
  },
  {
    icon: Banknote,
    label: "Pricing",
    items: [
      {
        question: "How much does TradeAI cost?",
        answer:
          "Nothing upfront. There are no subscriptions, no monthly fees, and no hidden charges. We only take 5% of the profit the bot generates. If there is no profit, you pay nothing.",
      },
      {
        question: "When is the fee charged?",
        answer:
          "Fees are calculated and deducted automatically at the end of each billing cycle, based on net profit generated during that period.",
      },
      {
        question: "What if the bot loses money?",
        answer:
          "You pay nothing. Our fee is strictly profit-based. If the bot does not generate a net profit in a given period, there is no charge at all.",
      },
    ],
  },
  {
    icon: AlertTriangle,
    label: "Risk",
    items: [
      {
        question: "Is there risk involved?",
        answer:
          "Yes. All trading carries inherent market risk. While our AI is designed to minimize losses and maximize gains, past performance does not guarantee future results. We recommend only trading with capital you can afford to lose.",
      },
      {
        question: "Can I set my own risk level?",
        answer:
          "Yes. During activation, you choose from Conservative, Moderate, or Aggressive risk profiles. You can change your risk level at any time from your dashboard.",
      },
      {
        question: "Does the bot use leverage?",
        answer:
          "This depends on your risk profile and broker settings. The bot can operate with or without leverage based on your preferences.",
      },
    ],
  },
  {
    icon: Settings,
    label: "Account Setup",
    items: [
      {
        question: "How do I get started?",
        answer:
          "Sign up for free, connect your brokerage account via API key, choose your risk level, and activate the bot. The entire process takes under 5 minutes.",
      },
      {
        question: "Which brokers are supported?",
        answer:
          "We support all major brokers that offer API trading access. During onboarding, you will see the full list of supported brokers and setup instructions.",
      },
      {
        question: "Do I need trading experience?",
        answer:
          "Not at all. TradeAI is designed for complete beginners. The AI handles all the complexity. You just need a brokerage account and a few minutes to set things up.",
      },
    ],
  },
  {
    icon: Eye,
    label: "Control & Transparency",
    items: [
      {
        question: "Can I stop the bot anytime?",
        answer:
          "Yes. You can pause or completely stop the bot at any moment from your dashboard. There are no lock-in periods and no penalties for stopping.",
      },
      {
        question: "Can I see what trades the bot makes?",
        answer:
          "Yes. Every trade is logged and visible in your dashboard in real time. You can also download detailed trade reports.",
      },
      {
        question: "Do you share or expose the trading strategy?",
        answer:
          "No. Our trading logic is proprietary and never shared. This ensures the strategy remains effective and your edge is protected.",
      },
    ],
  },
]

function FAQAccordionItem({ item }: { item: FAQItem }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-4 w-full py-5 px-1 text-left group"
      >
        <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <p className="text-sm text-muted-foreground leading-relaxed pb-5 px-1">
          {item.answer}
        </p>
      </motion.div>
    </div>
  )
}

export function FAQSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section className="py-16 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">
        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {categories.map((cat, index) => {
            const Icon = cat.icon
            return (
              <button
                key={cat.label}
                onClick={() => setActiveCategory(index)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === index
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
                {cat.label}
              </button>
            )
          })}
        </motion.div>

        {/* FAQ items */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="p-6 rounded-2xl bg-card border border-border"
        >
          {categories[activeCategory].items.map((item) => (
            <FAQAccordionItem key={item.question} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
