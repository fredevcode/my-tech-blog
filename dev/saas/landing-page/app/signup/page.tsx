"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function SignupPage() {
  const [isSignIn, setIsSignIn] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.6, 0.6, 0, 1] }}
        className="w-full max-w-md"
      >
        <div className="bg-white dark:bg-[#111827] rounded-3xl shadow-arcade-xl border border-[#111827]/10 dark:border-white/10 p-8">
          <div className="text-center mb-8">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/logo.png"
                alt="SOURCE Logo"
                width={64}
                height={64}
                className="w-16 h-16 mx-auto object-contain"
              />
            </Link>
            <h1 className="text-3xl font-bold text-[#111827] dark:text-white tracking-tight mb-2">
              {isSignIn ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-sm text-[#111827]/60 dark:text-white/60">
              {isSignIn ? "Sign in to continue to SOURCE" : "Start your journey with SOURCE"}
            </p>
          </div>

          <form className="space-y-5">
            {!isSignIn && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#111827] dark:text-white mb-2">
                  Full name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 bg-[#F9FAFB] dark:bg-[#1F2937] border border-[#111827]/10 dark:border-white/10 rounded-xl text-[#111827] dark:text-white placeholder-[#111827]/40 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#2142E7] focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#111827] dark:text-white mb-2">
                Email address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 bg-[#F9FAFB] dark:bg-[#1F2937] border border-[#111827]/10 dark:border-white/10 rounded-xl text-[#111827] dark:text-white placeholder-[#111827]/40 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#2142E7] focus:border-transparent transition-all"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#111827] dark:text-white mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                className="w-full px-4 py-3 bg-[#F9FAFB] dark:bg-[#1F2937] border border-[#111827]/10 dark:border-white/10 rounded-xl text-[#111827] dark:text-white placeholder-[#111827]/40 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#2142E7] focus:border-transparent transition-all"
                placeholder="••••••••"
              />
            </div>
            {!isSignIn && (
              <div>
                <label htmlFor="confirm-password" className="block text-sm font-medium text-[#111827] dark:text-white mb-2">
                  Confirm password
                </label>
                <input
                  type="password"
                  id="confirm-password"
                  name="confirm-password"
                  className="w-full px-4 py-3 bg-[#F9FAFB] dark:bg-[#1F2937] border border-[#111827]/10 dark:border-white/10 rounded-xl text-[#111827] dark:text-white placeholder-[#111827]/40 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#2142E7] focus:border-transparent transition-all"
                  placeholder="••••••••"
                />
              </div>
            )}
            {isSignIn && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-[#111827]/20 dark:border-white/20 bg-[#F9FAFB] dark:bg-[#1F2937] text-[#2142E7] focus:ring-[#2142E7]"
                  />
                  <span className="text-sm text-[#111827]/60 dark:text-white/60">Remember me</span>
                </label>
                <a href="#" className="text-sm text-[#2142E7] dark:text-[#03B5ED] hover:underline">
                  Forgot password?
                </a>
              </div>
            )}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 px-4 animated-gradient text-white font-semibold rounded-xl hover:shadow-arcade-lg transition-all duration-200 shadow-arcade-md"
            >
              {isSignIn ? "Sign in" : "Create account"}
            </motion.button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#111827]/10 dark:border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white dark:bg-[#111827] text-[#111827]/50 dark:text-white/50">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="mt-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-3 px-4 py-4 bg-[#F9FAFB] dark:bg-[#1F2937] border border-[#111827]/10 dark:border-white/10 rounded-xl text-[#111827] dark:text-white hover:bg-[#F3F4F6] dark:hover:bg-[#374151] transition-all"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span className="text-lg font-semibold">Google</span>
              </motion.button>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-[#111827]/60 dark:text-white/60">
            {isSignIn ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsSignIn(!isSignIn)}
              className="font-semibold text-[#2142E7] dark:text-[#03B5ED] hover:underline"
            >
              {isSignIn ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[#111827]/40 dark:text-white/40">
          By continuing, you agree to our{" "}
          <a href="#" className="hover:underline">Terms of Service</a>
          {" "}and{" "}
          <a href="#" className="hover:underline">Privacy Policy</a>
        </p>
      </motion.div>
    </div>
  );
}
