"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ChevronDown,
  HelpCircle,
  Shield,
  Zap,
  Languages,
  MessageSquare,
  Video,
  TrendingUp,
  Clock,
} from "lucide-react";

const faqData = [
  {
    question: "What is SOURCE?",
    answer:
      "SOURCE is the Shazam for ideas. It instantly identifies, understands, and saves key concepts from any video. No more pausing, googling, or rewatching—just clear, structured explanations on demand.",
    icon: HelpCircle,
  },
  {
    question: "How does SOURCE work?",
    answer:
      "Watch any video (YouTube, TikTok, Instagram...), tap \"Tap to Source\" when an idea catches your attention. SOURCE detects the concept and generates a clear explanation, key takeaways, and related concepts. One tap. No interruption.",
    icon: TrendingUp,
  },
  {
    question: "How much does SOURCE cost?",
    answer:
      "SOURCE uses a freemium model: Free tier with limited daily explanations, and Pro subscription for unlimited sourcing, advanced explanations, personal library, and premium features. Exact pricing announced at launch.",
    icon: Shield,
  },
  {
    question: "Which platforms is SOURCE available on?",
    answer:
      "Mobile-first: iOS at launch, Android shortly after, web version planned. Built to work wherever ideas appear.",
    icon: Video,
  },
  {
    question: "How fast are the explanations?",
    answer:
      "Seconds. The experience feels as instant and natural as Shazam—fast enough to stay in the flow of what you're watching.",
    icon: Zap,
  },
  {
    question: "What subjects does SOURCE cover?",
    answer:
      "High-value educational content: science & technology, philosophy & psychology, business & economics, personal development, history & culture. If a video contains a real idea worth understanding, SOURCE can extract it.",
    icon: Clock,
  },
  {
    question: "Can I save my explanations?",
    answer:
      "Yes. Every explanation can be saved to your personal idea library. Revisit, search, and build your own knowledge collection over time.",
    icon: MessageSquare,
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. Your data is encrypted and protected. SOURCE only processes what's necessary and never sells personal data. You stay in control.",
    icon: Languages,
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-50 px-6 py-32 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <div className="mb-8 inline-block rounded-xl border border-[#2142E7]/20 bg-white px-5 py-2 text-xs font-semibold shadow-arcade-sm dark:bg-white/5">
            <span className="animated-gradient-text tracking-tight">
              Common Questions
            </span>
          </div>
          <h2 className="mb-6 text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 sm:text-xl dark:text-gray-400">
            Everything you need to know about SOURCE
          </p>
        </motion.div>

        {/* FAQ items */}
        <div className="flex flex-col gap-4">
          {faqData.map((item, index) => {
            const Icon = item.icon;
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors duration-200 hover:bg-gray-50 dark:hover:bg-gray-900"
                >
                  <div className="flex flex-1 items-center gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2142E7] to-[#03B5ED]">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      {item.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="h-6 w-6 text-gray-400" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.6, 0.6, 0.1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pt-2 leading-relaxed text-gray-600 dark:text-gray-400">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="mb-4 text-gray-600 dark:text-gray-400">
            Still have questions?
          </p>
          <Link href="/contact-sales">
            <button className="animated-gradient inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:shadow-lg">
              <MessageSquare className="h-5 w-5" />
              Contact support
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
