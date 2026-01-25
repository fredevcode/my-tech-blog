"use client";

import { Linkedin } from "lucide-react";
import Image from "next/image";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#111827]/10 bg-white px-4 py-8 dark:border-white/10 dark:bg-[#111827]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-6">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <Image
                src="/logo.png"
                alt="SOURCE Logo"
                width={48}
                height={48}
                className="h-12 w-12"
              />
            </div>
            <p className="text-sm tracking-tight text-[#111827]/50 dark:text-white/50">
              © {currentYear} SOURCE. All rights reserved.
            </p>

            {/* Social links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                className="rounded-xl p-2.5 text-[#111827]/60 transition-all duration-200 hover:bg-[#2142E7]/5 hover:text-[#2142E7] dark:text-white/60 dark:hover:bg-[#03B5ED]/5 dark:hover:text-[#03B5ED]"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="rounded-xl p-2.5 text-[#111827]/60 transition-all duration-200 hover:bg-[#2142E7]/5 hover:text-[#2142E7] dark:text-white/60 dark:hover:bg-[#03B5ED]/5 dark:hover:text-[#03B5ED]"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="text-center">
            <h4 className="mb-4 text-sm font-bold tracking-tight text-[#111827] dark:text-white">
              Product
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#features"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="#use-cases"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Use cases
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="text-center">
            <h4 className="mb-4 text-sm font-bold tracking-tight text-[#111827] dark:text-white">
              Solutions
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  For Product Marketing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  For Growth Marketing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  For Product Management
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  For Sales Engineering
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Talk to a GTM expert
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="text-center">
            <h4 className="mb-4 text-sm font-bold tracking-tight text-[#111827] dark:text-white">
              Resources
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/blog"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="https://docs.echo.software/kb"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Knowledge Base
                </a>
              </li>
              <li>
                <a
                  href="https://echo.software/changelog"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Changelog
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="text-center">
            <h4 className="mb-4 text-sm font-bold tracking-tight text-[#111827] dark:text-white">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/privacy"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/cookie-policy"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Cookie Policy
                </a>
              </li>
              <li>
                <a
                  href="/security"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Security
                </a>
              </li>
              <li>
                <a
                  href="/status"
                  className="text-sm tracking-tight text-[#111827]/70 transition-colors hover:text-[#2142E7] dark:text-white/70 dark:hover:text-[#03B5ED]"
                >
                  Status
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-64 flex flex-col items-center justify-center gap-1 border-t border-[#111827]/10 pb-2 pt-2 opacity-40 md:flex-row dark:border-white/10">
          <Image
            src="/logo.png"
            alt="Logo"
            width={192}
            height={192}
            className="massive-logo h-[12rem] w-[12rem] object-contain"
          />
          <p className="text-[8rem] font-bold leading-none tracking-tighter text-[#9CA3AF] dark:text-[#6B7280]">
            SOURCE
          </p>
        </div>
      </div>
    </footer>
  );
}
