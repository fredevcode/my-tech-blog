"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ExplorerDropdown } from "@/components/layout/ExplorerDropdown";
import { cn } from "@/lib/utils";

/**
 * Main header component with navigation
 * Features:
 * - Auto-hide on scroll down, show on scroll up
 * - Explorer dropdown with last/popular articles
 * - Theme toggle box (light/dark/system)
 * - Always visible Posts and Explorer (no mobile menu)
 * - Centered content
 */
export function Header() {
  const pathname = usePathname();
  const [lastArticles, setLastArticles] = useState<
    Array<{ slug: string; title: string }>
  >([]);
  const [popularArticles, setPopularArticles] = useState<
    Array<{ slug: string; title: string }>
  >([]);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Fetch articles for Explorer dropdown
  useEffect(() => {
    async function fetchArticles() {
      try {
        const response = await fetch("/api/articles");
        const data = await response.json();
        setLastArticles(data.lastArticles || []);
        setPopularArticles(data.popularArticles || []);
      } catch (error) {
        console.error("Error fetching articles:", error);
      }
    }
    fetchArticles();
  }, []);

  // Handle scroll to hide/show navbar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        // Always show at top
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down - hide navbar
        setIsVisible(false);
      } else {
        // Scrolling up - show navbar
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-transform duration-300",
        isVisible ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-center gap-8 px-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-lg font-bold tracking-tight transition-colors hover:text-primary sm:text-xl"
        >
          Made Simple
        </Link>

        {/* Navigation - Always visible */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/posts"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname.startsWith("/posts")
                ? "text-foreground"
                : "text-muted-foreground"
            )}
          >
            Posts
          </Link>
          <ExplorerDropdown
            lastArticles={lastArticles}
            popularArticles={popularArticles}
          />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
