"use client";

import { motion } from "framer-motion";
import { Play, Sparkles, ArrowRight } from "lucide-react";

export function VisualDemo() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-white to-gray-50 dark:from-black dark:to-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-24"
        >
          <div className="inline-block px-5 py-2 mb-8 text-xs font-semibold bg-white dark:bg-white/5 rounded-xl border border-[#2142E7]/20 shadow-arcade-sm">
            <span className="animated-gradient-text tracking-tight">How it works</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            One tap. Instant clarity.
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Experience the power of AI-driven learning in real-time
          </p>
        </motion.div>

        {/* Visual demonstration */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side: iPhone mockup */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center"
          >
            {/* Phone frame */}
            <div className="relative w-[300px] sm:w-[340px] h-[600px] sm:h-[680px] bg-gray-900 rounded-[3.5rem] p-4 shadow-2xl border-8 border-gray-800">
              {/* Screen */}
              <div className="w-full h-full bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black rounded-[3rem] overflow-hidden relative">
                {/* Status bar */}
                <div className="absolute top-0 left-0 right-0 h-14 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md flex items-center justify-between px-8 text-xs border-b border-gray-200 dark:border-gray-800">
                  <span className="font-semibold dark:text-white">9:41</span>
                  <div className="flex gap-1.5">
                    <div className="w-5 h-3 border-2 border-gray-400 rounded-sm"></div>
                    <div className="w-1.5 h-3 bg-gray-400 rounded-sm"></div>
                  </div>
                </div>

                {/* Video preview */}
                <div className="absolute top-20 left-5 right-5 h-56 bg-gray-900 rounded-3xl overflow-hidden shadow-xl">
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2142E7] via-[#03B5ED] to-[#2142E7]">
                    <div className="relative">
                      <div className="absolute inset-0 bg-white/20 rounded-full blur-xl"></div>
                      <Play className="relative w-16 h-16 text-white drop-shadow-lg" fill="white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                    <p className="text-white text-sm font-semibold mb-1">
                      Philosophy of Language
                    </p>
                    <p className="text-white/80 text-xs">
                      &quot;The Sapir-Whorf hypothesis suggests...&quot;
                    </p>
                  </div>
                </div>

                {/* Main button */}
                <div className="absolute bottom-36 left-1/2 transform -translate-x-1/2">
                  <motion.button
                    animate={{
                      scale: [1, 1.08, 1],
                      boxShadow: [
                        "0 0 0 0 rgba(33, 66, 231, 0.5)",
                        "0 0 0 24px rgba(33, 66, 231, 0)",
                        "0 0 0 0 rgba(33, 66, 231, 0)",
                      ],
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-28 h-28 bg-gradient-to-br from-[#2142E7] to-[#03B5ED] rounded-full flex items-center justify-center shadow-2xl"
                  >
                    <Sparkles className="w-12 h-12 text-white drop-shadow-lg" />
                  </motion.button>
                  <p className="text-center mt-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Tap to SOURCE
                  </p>
                </div>

                {/* Recently found */}
                <div className="absolute bottom-8 left-4 right-4">
                  <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl p-4 shadow-lg">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Recently Found</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-[#2142E7] rounded-full"></div>
                        <span className="text-gray-700 dark:text-gray-300 font-medium">Sapir-Whorf hypothesis</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                        <span className="text-gray-500 dark:text-gray-400">Dunning-Kruger effect</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notch */}
              <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-full"></div>
            </div>

            {/* Glow effect */}
            <div className="absolute inset-0 bg-[#2142E7]/20 blur-3xl rounded-full"></div>
          </motion.div>

          {/* Right side: Explanation output */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Arrow indicator */}
            <div className="hidden lg:flex items-center gap-3 mb-8">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#2142E7]/30 to-transparent dark:via-[#03B5ED]/30"></div>
              <ArrowRight className="w-5 h-5 text-[#2142E7] dark:text-[#03B5ED]" />
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#2142E7]/30 to-transparent dark:via-[#03B5ED]/30"></div>
            </div>

            {/* Output card */}
            <div className="relative bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden">
              {/* Gradient accent */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#2142E7]/10 to-[#03B5ED]/10 blur-3xl rounded-full"></div>

              <div className="relative">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-[#2142E7] to-[#03B5ED] rounded-xl shadow-lg">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Sapir-Whorf Hypothesis
                    </h3>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#2142E7]/10 dark:bg-[#03B5ED]/10 rounded-lg border border-[#2142E7]/20 dark:border-[#03B5ED]/20">
                      <div className="w-1.5 h-1.5 bg-[#2142E7] rounded-full"></div>
                      <span className="text-xs font-semibold text-[#2142E7] dark:text-[#03B5ED]">
                        Linguistics · Philosophy
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <span className="text-base">💡</span>
                      Simple explanation
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
                      The language you speak shapes how you think and perceive the world.
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <span className="text-base">🔍</span>
                      Context
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
                      Proposed by linguists Edward Sapir and Benjamin Lee Whorf in the early 20th century.
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <span className="text-base">✨</span>
                      Example
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
                      Inuit languages have many words for snow, potentially making speakers more aware of snow variations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key metrics */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 text-center">
                <p className="text-3xl font-bold animated-gradient-text mb-1">2s</p>
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Detection</p>
              </div>
              <div className="p-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 text-center">
                <p className="text-3xl font-bold animated-gradient-text mb-1">95%</p>
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Accuracy</p>
              </div>
              <div className="p-5 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 text-center">
                <p className="text-3xl font-bold animated-gradient-text mb-1">10K</p>
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Concepts</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
