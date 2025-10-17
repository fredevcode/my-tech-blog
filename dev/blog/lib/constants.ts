import { CategoryInfo } from "@/types/post";

/**
 * Site-wide configuration constants
 */
export const SITE_CONFIG = {
  name: "Made Simple",
  description: "Exploring Science, Technology and Innovation - Making Complex Concepts Accessible",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  tagline: "Exploring Science, Technology and Innovation",
  author: "Made Simple",
  postsPerPage: 9,
};

/**
 * Category information with descriptions and colors
 */
export const CATEGORIES: Record<string, CategoryInfo> = {
  nextjs: {
    name: "Next.js",
    slug: "nextjs",
    description:
      "Tutorials and guides on Next.js, the React framework for production",
    color: "bg-black dark:bg-white text-white dark:text-black",
  },
  react: {
    name: "React",
    slug: "react",
    description:
      "Everything about React: hooks, patterns, performance and best practices",
    color: "bg-blue-500 text-white",
  },
  typescript: {
    name: "TypeScript",
    slug: "typescript",
    description:
      "Master TypeScript for robust and maintainable applications",
    color: "bg-blue-600 text-white",
  },
  javascript: {
    name: "JavaScript",
    slug: "javascript",
    description:
      "Modern JavaScript: ES6+, async/await, and language fundamentals",
    color: "bg-yellow-400 text-black",
  },
  tools: {
    name: "Tools",
    slug: "tools",
    description:
      "Development tools, configuration and workflow optimization",
    color: "bg-purple-500 text-white",
  },
  ai: {
    name: "Artificial Intelligence",
    slug: "ai",
    description: "AI, Machine Learning and practical applications for developers",
    color: "bg-pink-500 text-white",
  },
  performance: {
    name: "Performance",
    slug: "performance",
    description:
      "Web performance optimization: Core Web Vitals, bundling, caching",
    color: "bg-green-500 text-white",
  },
  security: {
    name: "Security",
    slug: "security",
    description:
      "Web application security: authentication, OWASP, best practices",
    color: "bg-red-500 text-white",
  },
};

/**
 * Navigation links
 */
export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/posts", label: "Articles" },
  { href: "/categories", label: "Catégories" },
  { href: "/formations", label: "Formations" },
];

/**
 * Social media links
 */
export const SOCIAL_LINKS = {
  twitter: process.env.NEXT_PUBLIC_TWITTER_HANDLE || "#",
  github: process.env.NEXT_PUBLIC_GITHUB_URL || "#",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "#",
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "#",
};
