"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "95%",
    label: "Accuracy rate",
    description: "Industry-leading precision",
  },
  {
    value: "2s",
    label: "Response time",
    description: "Lightning-fast explanations",
  },
  {
    value: "10K+",
    label: "Concepts covered",
    description: "Across all domains",
  },
  {
    value: "24/7",
    label: "Availability",
    description: "Learn anytime, anywhere",
  },
];

// Create multiple copies for infinite scroll effect
const infiniteStats = [...stats, ...stats, ...stats, ...stats];

export function Stats() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-[#111827] dark:via-gray-950/30 dark:to-[#111827]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.6, 0.6, 0, 1] }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#111827] dark:text-white mb-5 tracking-tighter text-balance leading-[1.1]">
            Trusted by learners worldwide
          </h2>
          <p className="text-lg text-[#111827]/70 dark:text-white/70 max-w-2xl mx-auto tracking-tight leading-relaxed">
            Backed by cutting-edge AI research and rigorous testing
          </p>
        </motion.div>

        {/* Infinite scrolling banner - Inspired by Arcade */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{
              x: [0, -100 * stats.length * 2.5], // Move by the width of one set of stats
            }}
            transition={{
              duration: 40, // 40 seconds for smooth infinite scroll
              ease: "linear",
              repeat: Infinity,
            }}
            style={{ width: `${infiniteStats.length * 320}px` }} // Approximate width per stat item
          >
            {infiniteStats.map((stat, index) => (
              <motion.div
                key={`${stat.value}-${index}`}
                className="flex-shrink-0 group text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-72 p-8 bg-white/90 dark:bg-white/5 backdrop-blur-sm rounded-3xl border border-[#111827]/10 dark:border-white/10 hover:border-[#2142E7]/30 dark:hover:border-[#03B5ED]/30 hover:shadow-arcade-lg transition-all duration-300 ease-arcade">
                  <div className="text-4xl sm:text-5xl font-bold animated-gradient-text mb-3 tracking-tighter">
                    {stat.value}
                  </div>
                  <div className="text-base font-bold text-[#111827] dark:text-white mb-2 tracking-tight">
                    {stat.label}
                  </div>
                  <div className="text-sm text-[#111827]/60 dark:text-white/60 tracking-tight">
                    {stat.description}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Gradient fade effects on edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-white/80 to-transparent dark:from-[#111827] dark:via-[#111827]/80 dark:to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-white/80 to-transparent dark:from-[#111827] dark:via-[#111827]/80 dark:to-transparent pointer-events-none z-10" />
        </div>

        {/* Additional visual elements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex justify-center mt-12"
        >
          <div className="flex items-center gap-4 text-sm text-[#111827]/50 dark:text-white/50">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-2 h-2 animated-gradient-small rounded-full"
            />
            <span>Real-time metrics updated daily</span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
              className="w-2 h-2 animated-gradient-small rounded-full"
            />
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes logoSlide {
          0% {
            transform: translate3d(0%, 0px, 0px);
          }
          100% {
            transform: translate3d(-100%, 0px, 0px);
          }
        }
      `}</style>
    </section>
  );
}
