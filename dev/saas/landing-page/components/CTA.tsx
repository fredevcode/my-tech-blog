"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Check } from "lucide-react";
import { useState } from "react";

export function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send to your backend/email service
    setSubmitted(true);
    setTimeout(() => {
      setEmail("");
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="relative overflow-hidden bg-white px-6 py-32 dark:bg-[#111827]">
      {/* Massive gradient blur orbs - Arcade style */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-[700px] w-[700px] rounded-full bg-[#2142E7]/10 blur-huge"></div>
        <div className="absolute bottom-0 right-1/4 h-[700px] w-[700px] rounded-full bg-[#03B5ED]/10 blur-huge"></div>
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(17,24,39,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,24,39,0.03)_1px,transparent_1px)] bg-[size:40px_40px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)]"></div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.6, 0.6, 0, 1] }}
        >
          {/* Badge */}
          <div className="mb-10 inline-block rounded-xl border border-[#2142E7]/20 bg-white px-5 py-2.5 text-xs font-semibold shadow-arcade-sm dark:bg-white/5">
            <span className="animated-gradient-text tracking-tight">
              🚀 Coming soon to iOS
            </span>
          </div>

          {/* Heading */}
          <h2 className="mb-6 text-balance text-4xl font-bold leading-[1.1] tracking-tighter text-[#111827] sm:text-5xl md:text-6xl dark:text-white">
            Get early access to
            <br />
            <span className="animated-gradient-text">
              the future of learning
            </span>
          </h2>

          {/* Subheading */}
          <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed tracking-tight text-[#111827]/70 sm:text-xl dark:text-white/70">
            Join 10,000+ curious minds on the waitlist. Be the first to
            experience instant understanding.
          </p>

          {/* Email form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.6, 0.6, 0, 1] }}
            onSubmit={handleSubmit}
            className="mx-auto mb-12 max-w-lg"
          >
            <div className="relative rounded-2xl border border-[#111827]/10 bg-white p-2 shadow-arcade-xl dark:border-white/10 dark:bg-white/5">
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transform text-[#111827]/40 dark:text-white/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    disabled={submitted}
                    className="w-full rounded-xl border-0 bg-transparent py-4 pl-12 pr-4 text-[#111827] placeholder:text-[#111827]/40 focus:outline-none focus:ring-2 focus:ring-[#2142E7] disabled:opacity-50 dark:text-white dark:placeholder:text-white/40"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitted}
                  className="animated-gradient flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-8 py-4 text-base font-semibold text-white shadow-arcade-lg transition-all duration-200 ease-arcade hover:shadow-arcade-2xl disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {submitted ? (
                    <>
                      <Check className="h-5 w-5" />
                      Joined!
                    </>
                  ) : (
                    <>
                      Get early access
                      <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.form>

          {/* Privacy note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.6, 0.6, 0, 1] }}
            className="text-sm tracking-tight text-[#111827]/50 dark:text-white/50"
          >
            🔒 We respect your privacy. No spam, unsubscribe anytime.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
