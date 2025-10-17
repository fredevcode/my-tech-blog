import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function for merging Tailwind CSS classes
 * Combines clsx and tailwind-merge for optimal class handling
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format date to readable string
 * @param date - Date string in YYYY-MM-DD format
 * @returns Formatted date string (e.g., "15 janvier 2024")
 */
export function formatDate(date: string): string {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return new Date(date).toLocaleDateString("fr-FR", options);
}

/**
 * Get category color for badges
 */
export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    nextjs: "bg-black dark:bg-white text-white dark:text-black",
    react: "bg-blue-500 text-white",
    typescript: "bg-blue-600 text-white",
    javascript: "bg-yellow-400 text-black",
    tools: "bg-purple-500 text-white",
    ai: "bg-pink-500 text-white",
    performance: "bg-green-500 text-white",
    security: "bg-red-500 text-white",
  };
  return colors[category] || "bg-gray-500 text-white";
}

/**
 * Debounce function for search inputs
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
