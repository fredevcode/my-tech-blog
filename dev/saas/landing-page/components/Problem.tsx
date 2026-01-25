"use client";

import { motion } from "framer-motion";
import { Brain, Clock, Search, Zap } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Videos are fast",
    description: "Ideas are cited without explanation, survolées, impossible to catch",
  },
  {
    icon: Search,
    title: "No time to search",
    description: "Looking up concepts interrupts your flow and breaks focus",
  },
  {
    icon: Brain,
    title: "Hard to remember",
    description: "Complex ideas vanish from memory within seconds",
  },
  {
    icon: Zap,
    title: "High cognitive load",
    description: "Too much mental effort to understand and retain information",
  },
];

export function Problem() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-white to-gray-50/50 dark:from-[#111827] dark:to-gray-950/50">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.6, 0.6, 0, 1] }}
          className="text-center mb-20"
        >
          <div className="inline-block px-5 py-2 mb-8 text-xs font-semibold bg-white dark:bg-white/5 rounded-xl border border-[#111827]/10 dark:border-white/10 shadow-arcade-sm">
            <span className="animated-gradient-text tracking-tight">The problem</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#111827] dark:text-white mb-6 tracking-tighter text-balance leading-[1.1]">
            Educational videos move{" "}
            <span className="animated-gradient-text">
              too fast
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-[#111827]/70 dark:text-white/70 max-w-3xl mx-auto tracking-tight leading-relaxed">
            Dense content. Complex ideas. Zero context. Your brain can&apos;t keep up.
          </p>
        </motion.div>

        {/* Problem cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.6, 0.6, 0, 1] }}
              className="group relative p-8 bg-white dark:bg-white/5 rounded-3xl border border-[#111827]/10 dark:border-white/10 hover:border-[#2142E7]/20 dark:hover:border-[#03B5ED]/20 hover:shadow-arcade-lg transition-all duration-200 ease-arcade"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#2142E7]/5 to-[#03B5ED]/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>

              <div className="relative flex items-start gap-5">
                <div className="p-3.5 bg-gradient-to-br from-[#2142E7] to-[#03B5ED] rounded-2xl shadow-arcade-md flex-shrink-0">
                  <problem.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#111827] dark:text-white mb-3 tracking-tight">
                    {problem.title}
                  </h3>
                  <p className="text-[#111827]/70 dark:text-white/70 leading-relaxed tracking-tight">
                    {problem.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom emphasis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.6, 0.6, 0, 1] }}
          className="mt-20 text-center"
        >
          <div className="inline-block px-6 py-3 bg-white dark:bg-white/5 rounded-2xl border border-[#111827]/10 dark:border-white/10 shadow-arcade-sm">
            <p className="text-base font-semibold text-[#111827] dark:text-white tracking-tight">
              🚨 High friction = Lost value
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
