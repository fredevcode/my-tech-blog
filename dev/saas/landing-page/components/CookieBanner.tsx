"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X } from "lucide-react";

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const cookieChoice = localStorage.getItem('cookie-consent');
    if (!cookieChoice) {
      // Show banner after a short delay
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
    // Here you would typically initialize your cookie/analytics scripts
  };

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="fixed bottom-6 left-6 right-6 z-50"
        >
          <div className="bg-white dark:bg-[#111827] backdrop-blur-md rounded-3xl border border-[#111827]/10 dark:border-white/10 shadow-arcade-xl p-4 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <p className="text-xs text-[#111827] dark:text-white leading-relaxed">
                  We use cookies to enhance your experience and analyze site traffic.{" "}
                  <a
                    href="/cookie-policy"
                    className="text-[#2142E7] hover:underline font-medium text-xs"
                  >
                    Learn more
                  </a>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={declineCookies}
                  className="px-4 py-1.5 text-xs font-medium text-[#111827] dark:text-white bg-white dark:bg-white/5 rounded-xl border border-[#111827]/20 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/10 transition-all"
                >
                  Decline
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={acceptCookies}
                  className="px-4 py-1.5 text-xs font-medium text-white bg-gradient-to-r from-[#2142E7] to-[#03B5ED] rounded-xl hover:shadow-arcade-lg transition-all"
                >
                  Accept
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}