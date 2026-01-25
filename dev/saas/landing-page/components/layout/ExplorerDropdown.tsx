"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ExplorerDropdownProps {
  lastArticles: Array<{ slug: string; title: string }>;
  popularArticles: Array<{ slug: string; title: string }>;
}

/**
 * Explorer dropdown component
 * Shows last articles and popular articles in a dropdown menu
 */
export function ExplorerDropdown({
  lastArticles,
  popularArticles,
}: ExplorerDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary",
          isOpen ? "text-foreground" : "text-muted-foreground"
        )}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        Explorer
        <ChevronDown
          size={16}
          className={cn("transition-transform", isOpen && "rotate-180")}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 rounded-lg border bg-background shadow-lg">
          <div className="p-4">
            {/* Last Articles Section */}
            <div className="mb-6">
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                Last Articles
              </h3>
              <ul className="space-y-2">
                {lastArticles.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/posts/${article.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="block text-sm text-muted-foreground transition-colors hover:text-primary line-clamp-1"
                    >
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Separator */}
            <div className="my-4 border-t" />

            {/* Popular Articles Section */}
            <div>
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                Popular Articles
              </h3>
              <ul className="space-y-2">
                {popularArticles.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/posts/${article.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="block text-sm text-muted-foreground transition-colors hover:text-primary line-clamp-1"
                    >
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
