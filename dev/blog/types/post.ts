import { z } from "zod";

/**
 * Zod schema for validating MDX frontmatter
 * Ensures all required fields are present and properly typed
 */
export const PostFrontmatterSchema = z.object({
  title: z.string(),
  date: z.string(), // Format: YYYY-MM-DD
  description: z.string(),
  category: z.enum([
    "nextjs",
    "react",
    "typescript",
    "javascript",
    "tools",
    "ai",
    "performance",
    "security",
  ]),
  coverImage: z.string().optional(),
  author: z.string().default("Blog Technique"),
  published: z.boolean().default(true),
  tags: z.array(z.string()).optional(),
});

export type PostFrontmatter = z.infer<typeof PostFrontmatterSchema>;

/**
 * Complete post type with metadata
 */
export interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  content: string;
  readingTime: string;
  wordCount: number;
}

/**
 * Category metadata
 */
export interface CategoryInfo {
  name: string;
  slug: string;
  description: string;
  color: string; // Tailwind color class
}

/**
 * Table of contents heading
 */
export interface TocHeading {
  level: number;
  text: string;
  slug: string;
}
