"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Zap,
  Users,
  BarChart3,
  Target,
  BookOpen,
  HelpCircle,
  Settings,
  Award,
  Shield,
  Clock,
  Building,
  FileText,
  Cookie,
  Scale,
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navCategories = [
    {
      name: "Product",
      items: [
        { name: "Features", href: "#features", icon: Zap },
        { name: "How it works", href: "#how-it-works", icon: Settings },
        { name: "Use cases", href: "#use-cases", icon: Users },
        { name: "Pricing", href: "#pricing", icon: BarChart3 },
      ],
    },
    {
      name: "Solutions",
      items: [
        { name: "For Product Marketing", href: "#", icon: Target },
        { name: "For Growth Marketing", href: "#", icon: BarChart3 },
        { name: "For Product Management", href: "#", icon: Settings },
        { name: "For Sales Engineering", href: "#", icon: Users },
        { name: "Talk to a GTM expert", href: "#", icon: HelpCircle },
      ],
    },
    {
      name: "Resources",
      items: [
        { name: "Blog", href: "/blog", icon: BookOpen },
        {
          name: "Knowledge Base",
          href: "https://docs.echo.software/kb",
          icon: HelpCircle,
        },
        {
          name: "Changelog",
          href: "https://echo.software/changelog",
          icon: Clock,
        },
        { name: "Showcase", href: "#", icon: Award },
        { name: "Case studies", href: "#", icon: FileText },
      ],
    },
    {
      name: "Company",
      items: [
        {
          name: "Privacy Policy",
          href: "https://echo.software/privacy",
          icon: Shield,
        },
        {
          name: "Terms of Service",
          href: "https://echo.software/terms",
          icon: FileText,
        },
        {
          name: "Cookie Policy",
          href: "https://echo.software/cookie-policy",
          icon: Cookie,
        },
        {
          name: "Security",
          href: "https://echo.software/security",
          icon: Shield,
        },
        { name: "Status", href: "https://echo.statuspage.io/", icon: Clock },
        { name: "Legal", href: "#", icon: Scale },
      ],
    },
  ];

  return (
    <div className="fixed left-0 right-0 top-0 z-50 px-0 transition-all duration-200 md:px-6">
      <nav
        className={`transition-all duration-200 ${
          isScrolled
            ? "mx-auto mt-4 max-w-7xl rounded-3xl border border-white/20 bg-white/90 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-gray-900/90"
            : "mx-0 mt-0 bg-transparent backdrop-blur-0"
        }`}
        style={{
          transitionTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      >
        <div className={`px-8 py-3 transition-all duration-200`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.a
              href="#"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.6, 0.6, 0, 1] }}
              className="-gap-x-2 flex items-center"
            >
              <Image
                src="/logo.png"
                alt="Logo"
                width={64}
                height={64}
                className={`transition-all duration-200 ${isScrolled ? "h-12 w-12" : "h-14 w-14"} object-contain`}
              />
              <span
                className={`font-bold tracking-tighter text-[#111827] transition-all duration-200 dark:text-white ${
                  isScrolled ? "text-xl" : "text-2xl"
                }`}
              >
                SOURCE
              </span>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-6 md:flex">
              {navCategories.map((category, index) => (
                <div
                  key={category.name}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(category.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <motion.button
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.1,
                      duration: 0.6,
                      ease: [0.6, 0.6, 0, 1],
                    }}
                    className={`flex items-center gap-1 font-medium text-[#111827] transition-all duration-200 hover:text-[#2142E7] dark:text-gray-300 dark:hover:text-[#03B5ED] ${
                      isScrolled ? "text-xs" : "text-sm"
                    }`}
                  >
                    {category.name}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === category.name ? "rotate-180" : ""}`}
                    />
                  </motion.button>

                  <AnimatePresence>
                    {activeDropdown === category.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-[#111827]/10 bg-white shadow-arcade-xl dark:border-white/10 dark:bg-[#1F2937]"
                      >
                        {category.items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <a
                              key={item.name}
                              href={item.href}
                              className="hover:animated-gradient-text flex items-center gap-3 px-4 py-3 text-sm text-[#111827] transition-colors hover:bg-[#2142E7]/5 dark:text-gray-300 dark:hover:bg-[#03B5ED]/5"
                            >
                              <div className="nav-icon-parent flex-shrink-0">
                                <Icon className="nav-icon h-4 w-4 text-[#111827]/60 transition-colors group-hover:text-[#2142E7] dark:text-gray-400 dark:group-hover:text-[#03B5ED]" />
                              </div>
                              <span>{item.name}</span>
                            </a>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden items-center gap-3 md:flex">
              <Link href="/auth">
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: [0.6, 0.6, 0, 1] }}
                  className={`font-semibold text-[#111827] transition-all duration-200 hover:text-[#2142E7] dark:text-gray-300 dark:hover:text-[#03B5ED] ${
                    isScrolled ? "px-4 py-2 text-xs" : "px-6 py-2.5 text-sm"
                  }`}
                >
                  Sign in
                </motion.button>
              </Link>
              <Link href="/signup">
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.1,
                    duration: 0.6,
                    ease: [0.6, 0.6, 0, 1],
                  }}
                  className={`animated-gradient rounded-xl font-semibold text-white shadow-arcade-md transition-all duration-200 ease-arcade hover:shadow-arcade-xl ${
                    isScrolled ? "px-5 py-2.5 text-sm" : "px-8 py-3 text-base"
                  }`}
                >
                  Sign up for free
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#111827] transition-colors hover:text-[#2142E7] md:hidden dark:text-gray-300 dark:hover:text-[#03B5ED]"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.6, 0.6, 0, 1] }}
              className="mt-4 space-y-2 pb-4 md:hidden"
            >
              {navCategories.map((category) => (
                <div key={category.name}>
                  <button
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === category.name ? null : category.name
                      )
                    }
                    className="flex w-full items-center justify-between py-2 text-sm font-semibold text-[#111827] transition-colors hover:text-[#2142E7] dark:text-gray-300 dark:hover:text-[#03B5ED]"
                  >
                    {category.name}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === category.name ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {activeDropdown === category.name && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-1 pl-4"
                      >
                        {category.items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <a
                              key={item.name}
                              href={item.href}
                              onClick={() => setIsOpen(false)}
                              className="flex items-center gap-3 py-2 text-sm text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                            >
                              <div className="nav-icon-parent flex-shrink-0">
                                <Icon className="nav-icon h-4 w-4 text-[#111827]/50 dark:text-white/50" />
                              </div>
                              <span>{item.name}</span>
                            </a>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <div className="space-y-2 pt-3">
                <Link href="/auth" onClick={() => setIsOpen(false)}>
                  <button className="w-full px-6 py-2.5 text-left text-sm font-semibold text-[#111827] transition-colors hover:text-[#2142E7] dark:text-gray-300">
                    Sign in
                  </button>
                </Link>
                <Link href="/signup" onClick={() => setIsOpen(false)}>
                  <button className="animated-gradient w-full rounded-xl px-6 py-3 text-base font-semibold text-white shadow-arcade-md transition-all duration-200 hover:shadow-arcade-xl">
                    Sign up for free
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </nav>
    </div>
  );
}
