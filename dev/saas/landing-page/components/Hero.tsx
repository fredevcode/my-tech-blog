"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-white pt-20 dark:bg-[#111827]">
      {/* Massive gradient blur orbs - Arcade style */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-[800px] w-[800px] rounded-full bg-[#2142E7]/10 blur-huge"></div>
        <div className="absolute bottom-1/4 right-1/4 h-[800px] w-[800px] rounded-full bg-[#03B5ED]/10 blur-huge"></div>
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#2142E7]/5 to-[#03B5ED]/5 blur-huge"></div>
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(17,24,39,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,24,39,0.03)_1px,transparent_1px)] bg-[size:40px_40px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)]"></div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-32 text-left">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0, ease: [0.6, 0.6, 0, 1] }}
          className="mb-10 inline-flex items-center gap-2.5 rounded-xl border border-[#2142E7]/20 bg-white px-5 py-2.5 text-xs font-semibold shadow-arcade-sm transition-all duration-200 ease-arcade hover:shadow-arcade-md dark:bg-white/5"
        >
          <span className="animated-gradient-text tracking-tight">
            Introducing SOURCE — The Shazam for ideas
          </span>
        </motion.div>

        {/* Main heading with aggressive letter-spacing */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.6, 0.6, 0, 1] }}
          className="mb-6 text-balance text-5xl font-bold leading-[1.05] tracking-tighter text-[#111827] sm:text-6xl md:text-7xl lg:text-[88px] dark:text-white"
        >
          Understand complex ideas
          <br />
          <span className="animated-gradient-text">in seconds</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.6, 0.6, 0, 1] }}
          className="mb-12 max-w-3xl text-lg leading-relaxed tracking-tight text-[#111827]/70 sm:text-xl md:text-2xl dark:text-white/70"
        >
          SOURCE instantly detects and explains complex concepts mentioned in
          videos.
          <br />
          One tap. Zero friction. Complete clarity.
        </motion.p>

        {/* CTA buttons with Arcade rounded corners */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.6, 0.6, 0, 1] }}
          className="mb-8 flex flex-col items-start justify-start gap-4 sm:flex-row"
        >
          <Link href="/signup">
            <button className="animated-gradient rounded-2xl px-10 py-4 text-base font-semibold text-white shadow-arcade-lg transition-all duration-200 ease-arcade hover:shadow-arcade-2xl">
              Get early access
            </button>
          </Link>
          <Link href="/contact-sales">
            <button className="rounded-2xl border border-gray-200 bg-white px-10 py-4 text-base font-semibold text-[#111827] shadow-arcade transition-all duration-200 hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10">
              Talk to a GTM expert
            </button>
          </Link>
        </motion.div>

        {/* Interactive Demo Showcase - Inspired by Arcade */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.6, 0.6, 0, 1] }}
          className="glass-wrapper-arcade glass-wrapper-arcade-thin anim-fade-speed-1 relative mt-8"
        >
          <div className="overflow-hidden rounded-3xl bg-white/90 shadow-arcade-xl backdrop-blur-md dark:bg-white/5">
            {/* Header */}
            <div className="p-6 pb-4 text-center"></div>

            {/* Tab Navigation */}
            <div className="px-6 pb-4">
              <div className="mb-4 flex justify-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 rounded-xl bg-[#2142E7] px-4 py-2 text-sm font-medium text-white shadow-sm"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m3.507 5.415 5.127 14.833c.451 1.307 2.28 1.359 2.805.08l2.35-5.72a1.5 1.5 0 0 1 .818-.818l5.721-2.351c1.279-.525 1.227-2.354-.08-2.805L5.415 3.507C4.232 3.1 3.1 4.232 3.507 5.415Z"
                    />
                  </svg>
                  Interactive Demo
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 rounded-xl bg-white/50 px-4 py-2 text-sm font-medium text-[#111827] transition-colors hover:bg-white/70 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  Video
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 rounded-xl bg-white/50 px-4 py-2 text-sm font-medium text-[#111827] transition-colors hover:bg-white/70 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Visuals
                </motion.button>
              </div>
            </div>

            {/* Demo Content Area */}
            <div className="relative mx-6 mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
              <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-[#2142E7]/10 to-[#03B5ED]/10 dark:from-[#2142E7]/20 dark:to-[#03B5ED]/20">
                <div className="text-center">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2142E7] to-[#03B5ED] shadow-lg"
                  >
                    <svg
                      className="h-8 w-8 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="m3.507 5.415 5.127 14.833c.451 1.307 2.28 1.359 2.805.08l2.35-5.72a1.5 1.5 0 0 1 .818-.818l5.721-2.351c1.279-.525 1.227-2.354-.08-2.805L5.415 3.507C4.232 3.1 3.1 4.232 3.507 5.415Z"
                      />
                    </svg>
                  </motion.div>
                  <p className="mb-2 text-sm font-semibold text-[#111827] dark:text-white">
                    SOURCE Interactive Demo
                  </p>
                  <p className="text-xs text-[#111827]/60 dark:text-white/60">
                    Click to explore SOURCE&apos;s AI capabilities
                  </p>
                </div>
              </div>

              {/* Floating indicator */}
              <div className="absolute right-4 top-4 rounded-lg bg-white/90 px-3 py-1 shadow-sm backdrop-blur-sm dark:bg-gray-800/90">
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-green-500"></div>
                  <span className="text-xs font-medium text-[#111827] dark:text-white">
                    Live Demo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
