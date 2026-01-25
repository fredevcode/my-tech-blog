"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Mail, Phone, MessageSquare, Calendar, Users, Target, Zap } from "lucide-react";
import Link from "next/link";

export default function ContactSales() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#111827]">
      {/* Header */}
      <div className="relative overflow-hidden">
        {/* Background gradients */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-[#2142E7]/10 rounded-full blur-huge"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[800px] h-[800px] bg-[#03B5ED]/10 rounded-full blur-huge"></div>
        </div>

        {/* Back button */}
        <div className="relative z-10 pt-8 px-6">
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#111827] dark:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </motion.button>
          </Link>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-5 py-2 mb-8 text-xs font-semibold bg-white dark:bg-white/5 rounded-xl border border-[#2142E7]/20 shadow-arcade-sm"
          >
            <span className="animated-gradient-text tracking-tight">Contact Sales</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#111827] dark:text-white mb-6"
          >
            Talk to a GTM expert about SOURCE
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-[#111827]/70 dark:text-white/70 mb-12 max-w-3xl mx-auto"
          >
            Get a personalized demo and learn how SOURCE can transform your team&apos;s learning experience with AI-powered video understanding.
          </motion.p>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white dark:bg-white/5 backdrop-blur-sm rounded-3xl border border-[#111827]/10 dark:border-white/10 p-8 shadow-arcade-xl"
          >
            <h3 className="text-2xl font-bold text-[#111827] dark:text-white mb-6">Get in touch</h3>

            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#111827] dark:text-white mb-2">First name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-[#111827]/20 dark:border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2142E7]/50"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111827] dark:text-white mb-2">Last name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-[#111827]/20 dark:border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2142E7]/50"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#111827] dark:text-white mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-[#111827]/20 dark:border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2142E7]/50"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#111827] dark:text-white mb-2">Company</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-[#111827]/20 dark:border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2142E7]/50"
                  placeholder="Acme Corp"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#111827] dark:text-white mb-2">Company size</label>
                <select className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-[#111827]/20 dark:border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2142E7]/50">
                  <option>Select company size</option>
                  <option>1-10 employees</option>
                  <option>11-50 employees</option>
                  <option>51-200 employees</option>
                  <option>201-1000 employees</option>
                  <option>1000+ employees</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#111827] dark:text-white mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-white dark:bg-white/5 border border-[#111827]/20 dark:border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2142E7]/50 resize-none"
                  placeholder="Tell us about your learning challenges and how SOURCE can help..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 text-base font-semibold text-white animated-gradient rounded-2xl hover:shadow-arcade-2xl transition-all duration-200 ease-arcade shadow-arcade-lg"
              >
                Schedule a demo
              </button>
            </form>
          </motion.div>

          {/* Contact Options */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Quick Contact Methods */}
            <div className="bg-white dark:bg-white/5 backdrop-blur-sm rounded-3xl border border-[#111827]/10 dark:border-white/10 p-8 shadow-arcade-xl">
              <h3 className="text-2xl font-bold text-[#111827] dark:text-white mb-6">Other ways to connect</h3>

              <div className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl cursor-pointer hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2142E7] to-[#03B5ED] rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111827] dark:text-white">Live Chat</h4>
                    <p className="text-sm text-[#111827]/70 dark:text-white/70">Chat with our sales team instantly</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl cursor-pointer hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111827] dark:text-white">Phone Call</h4>
                    <p className="text-sm text-[#111827]/70 dark:text-white/70">Schedule a direct call with an expert</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl cursor-pointer hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111827] dark:text-white">Book Meeting</h4>
                    <p className="text-sm text-[#111827]/70 dark:text-white/70">Choose a convenient time for your demo</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Why Choose SOURCE */}
            <div className="bg-gradient-to-br from-[#2142E7]/10 to-[#03B5ED]/10 dark:from-[#2142E7]/20 dark:to-[#03B5ED]/20 backdrop-blur-sm rounded-3xl border border-[#2142E7]/20 p-8">
              <h3 className="text-2xl font-bold text-[#111827] dark:text-white mb-6">Why SOURCE?</h3>

              <div className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-[#2142E7] to-[#03B5ED] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111827] dark:text-white">Instant Understanding</h4>
                    <p className="text-sm text-[#111827]/70 dark:text-white/70">Get answers from videos in seconds, not hours</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-[#2142E7] to-[#03B5ED] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111827] dark:text-white">Team Collaboration</h4>
                    <p className="text-sm text-[#111827]/70 dark:text-white/70">Share insights and learn together seamlessly</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-[#2142E7] to-[#03B5ED] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111827] dark:text-white">Personalized Learning</h4>
                    <p className="text-sm text-[#111827]/70 dark:text-white/70">AI adapts to your learning style and needs</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-[#111827]/10 dark:border-white/10 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[#111827]/60 dark:text-white/60">
              Ready to transform your team&apos;s learning experience?
            </p>
            <div className="flex items-center gap-4">
              <Link href="mailto:sales@echo.ai" className="text-sm text-[#2142E7] hover:underline">
                sales@echo.ai
              </Link>
              <span className="text-[#111827]/40 dark:text-white/40">|</span>
              <span className="text-sm text-[#111827]/60 dark:text-white/60">
                Response within 24 hours
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}