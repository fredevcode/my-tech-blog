"use client";

import { motion } from "framer-motion";
import { Check, Zap, Lock, Star, ArrowRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    description: "Perfect for casual learners",
    monthlyPrice: "Free",
    yearlyPrice: "Free",
    period: "forever",
    features: [
      "10 explanations per month",
      "Basic concept identification",
      "Web browser extension",
      "Email support"
    ],
    cta: "Get started free",
    popular: false,
    icon: Zap
  },
  {
    name: "Pro",
    description: "Most popular for serious learners",
    monthlyPrice: "$12",
    yearlyPrice: "$9",
    period: "per month",
    features: [
      "Unlimited explanations",
      "Advanced concept analysis",
      "Browser + mobile apps",
      "Priority support",
      "Offline mode",
      "Custom learning paths",
      "Export to notes"
    ],
    cta: "Start 7-day free trial",
    popular: true,
    icon: Star
  },
  {
    name: "Team",
    description: "For teams and classrooms",
    monthlyPrice: "$29",
    yearlyPrice: "$23",
    period: "per user/month",
    features: [
      "Everything in Pro",
      "Team analytics dashboard",
      "Shared learning resources",
      "Admin controls",
      "SSO integration",
      "Priority API access",
      "Dedicated account manager"
    ],
    cta: "Contact sales",
    popular: false,
    icon: Lock
  }
];

export function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-32 px-6 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-5 py-2 mb-8 text-xs font-semibold bg-white dark:bg-white/5 rounded-xl border border-[#2142E7]/20 shadow-arcade-sm">
            <span className="animated-gradient-text tracking-tight">Pricing</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Simple, transparent pricing
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Start free, upgrade when you&apos;re ready. No hidden fees.
          </p>
        </motion.div>

        {/* Billing toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center justify-center mb-12"
        >
          <div className="bg-white dark:bg-white/5 p-1 rounded-xl border border-[#2142E7]/20 shadow-arcade-sm">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                !isYearly
                  ? 'bg-[#2142E7] text-white shadow-arcade-md'
                  : 'text-[#111827] dark:text-white hover:bg-white/50 dark:hover:bg-white/10'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 relative ${
                isYearly
                  ? 'bg-[#2142E7] text-white shadow-arcade-md'
                  : 'text-[#111827] dark:text-white hover:bg-white/50 dark:hover:bg-white/10'
              }`}
            >
              Yearly
              <span className="absolute -top-2 -right-2 bg-gradient-to-r from-[#2142E7] to-[#03B5ED] text-white text-xs px-2 py-0.5 rounded-full font-bold">
                -25%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative p-8 rounded-3xl border-2 transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-b from-white to-gray-50 dark:from-gray-950/50 dark:to-gray-950 border-[#2142E7] dark:border-[#03B5ED] shadow-2xl scale-105"
                    : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:border-[#2142E7]/20 dark:hover:border-[#03B5ED]/20"
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="inline-block px-5 py-2 text-xs font-semibold bg-white dark:bg-white/5 rounded-xl border border-[#2142E7]/20 shadow-arcade-sm">
                      <span className="animated-gradient-text tracking-tight">Most Popular</span>
                    </div>
                  </div>
                )}

                {/* Plan icon */}
                <div className="flex justify-center mb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                    plan.popular
                      ? "bg-gradient-to-br from-[#2142E7] to-[#03B5ED]"
                      : "bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900"
                  }`}>
                    <Icon className={`w-8 h-8 ${
                      plan.popular ? "text-white" : "text-gray-600 dark:text-gray-400"
                    }`} />
                  </div>
                </div>

                {/* Plan name */}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-gray-900 dark:text-white">
                      {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400">
                      {plan.monthlyPrice === 'Free' ? 'forever' : isYearly ? 'per month (billed yearly)' : plan.period}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                        plan.popular
                          ? "bg-[#2142E7]/10 dark:bg-[#03B5ED]/10"
                          : "bg-gray-100 dark:bg-gray-800"
                      }`}>
                        <Check className={`w-3 h-3 ${
                          plan.popular ? "text-[#2142E7] dark:text-[#03B5ED]" : "text-gray-600 dark:text-gray-400"
                        }`} />
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA button */}
                <Link href="/signup">
                   <button className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                    plan.popular
                      ? "animated-gradient text-white hover:shadow-lg"
                      : "bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100"
                  }`}>
                    {plan.cta}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-8 text-sm text-gray-600 dark:text-gray-400"
        >
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Cancel anytime</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>30-day money-back guarantee</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
