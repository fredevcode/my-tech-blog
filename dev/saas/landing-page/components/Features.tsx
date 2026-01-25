"use client";

import { motion } from "framer-motion";

export function Features() {
  return (
    <section id="features" className="bg-white px-6 py-32 dark:bg-[#111827]">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.6, 0.6, 0, 1] }}
          className="mb-20 text-center"
        >
          <div className="mb-8 inline-block rounded-xl border border-[#2142E7]/20 bg-white px-5 py-2 text-xs font-semibold shadow-arcade-sm dark:bg-white/5">
            <span className="animated-gradient-text tracking-tight">
              Features
            </span>
          </div>
          <h2 className="mb-6 text-balance text-4xl font-bold leading-[1.1] tracking-tighter text-[#111827] sm:text-5xl md:text-6xl dark:text-white">
            Powerful capabilities
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed tracking-tight text-[#111827]/70 sm:text-xl dark:text-white/70">
            Built with cutting-edge AI to transform how you learn from video
            content
          </p>
        </motion.div>

        {/* Progressive text display - Inspired by Arcade with scroll effects */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.6, 0.6, 0, 1] }}
          className="mx-auto max-w-4xl"
        >
          <motion.div
            className="rounded-3xl border border-[#111827]/10 bg-white/80 p-8 shadow-arcade-xl backdrop-blur-sm md:p-12 dark:border-white/10 dark:bg-white/5"
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.6, 0.6, 0, 1] }}
          >
            <div className="text-progressive-display mobile-version text-lg leading-relaxed tracking-tight text-[#111827] md:text-xl dark:text-white">
              {/* First paragraph - fade in from left */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                In a world overflowing with information, understanding complex
                topics should&apos;t be overwhelming.
                <br />
                <br />
              </motion.div>

              {/* Second paragraph with 7.2x effect */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Learners are choosing SOURCE and achieving{" "}
                <motion.span
                  className="seven-bg animated-gradient rounded-lg px-2 py-1 text-xl font-bold text-white"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-10px" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.6,
                    type: "spring",
                    stiffness: 200,
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  7.2x
                </motion.span>{" "}
                faster understanding.
                <br />
                <br />
              </motion.div>

              {/* Third paragraph */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Why? It&apos;s not generic AI. SOURCE generates personalized
                explanations based on your current knowledge and learning
                objectives.
                <br />
                <br />
              </motion.div>

              {/* Fourth paragraph with icons */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.7, delay: 0.6 }}
              >
                It keeps every
                <motion.span
                  className="demo-icon mx-1 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-blue-600"
                  initial={{ rotate: -10, opacity: 0 }}
                  whileInView={{ rotate: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  <svg
                    className="h-3 w-3 text-white"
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
                </motion.span>
                explanation,
                <motion.span
                  className="video-icon mx-1 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-purple-600"
                  initial={{ rotate: 10, opacity: 0 }}
                  whileInView={{ rotate: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.9 }}
                  whileHover={{ scale: 1.2, rotate: -5 }}
                >
                  <svg
                    className="h-3 w-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </motion.span>
                video,{" "}
                <span className="and font-medium text-[#111827]/60 dark:text-white/60">
                  and
                </span>
                <motion.span
                  className="visual-icon mx-1 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600"
                  initial={{ rotate: -10, opacity: 0 }}
                  whileInView={{ rotate: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 1.0 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  <svg
                    className="h-3 w-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </motion.span>
                visual content beautiful and personalized while accelerating
                your learning.
                <br />
                <br />
              </motion.div>

              {/* Fifth paragraph with 6 minutes */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                With SOURCE, the median time to understand is{" "}
                <motion.span
                  className="inline-block rounded-lg bg-gradient-to-r from-green-500 to-teal-600 px-3 py-1 font-bold text-white"
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-10px" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.9,
                    type: "spring",
                    stiffness: 150,
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  6 minutes
                </motion.span>
                .<br />
                <br />
              </motion.div>

              {/* Sixth paragraph with live effect */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                Your learning is a{" "}
                <motion.span
                  className="text-span-9 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text font-bold text-transparent"
                  initial={{ backgroundPosition: "0% 50%" }}
                  whileInView={{ backgroundPosition: "100% 50%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 1.0 }}
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  style={{
                    background:
                      "linear-gradient(90deg, #fb923c, #ef4444, #fb923c)",
                    backgroundSize: "200% 200%",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  live
                </motion.span>{" "}
                experience that can be enhanced at any time.
                <br />
                <br />
              </motion.div>

              {/* Final paragraph */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                You don&apos;t need to be an expert to understand something
                complex.
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
