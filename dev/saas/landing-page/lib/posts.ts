import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { Post, PostFrontmatter, PostFrontmatterSchema } from "@/types/post";

const postsDirectory = path.join(process.cwd(), "content/posts");

/**
 * Get all post slugs from the content directory
 * Each post is in a folder named YYYY-MM-DD-slug/
 */
export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const folders = fs.readdirSync(postsDirectory);
  return folders.filter((folder) => {
    const folderPath = path.join(postsDirectory, folder);
    return fs.statSync(folderPath).isDirectory();
  });
}

/**
 * Get post data by slug
 * @param slug - The post folder name (e.g., "2024-01-15-nextjs-tutorial")
 */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const fullPath = path.join(postsDirectory, slug, "index.mdx");

    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    // Validate frontmatter with Zod
    const frontmatter = PostFrontmatterSchema.parse(data);

    // Calculate reading time
    const stats = readingTime(content);

    return {
      slug,
      frontmatter,
      content,
      readingTime: stats.text,
      wordCount: stats.words,
    };
  } catch (error) {
    console.error(`Error loading post ${slug}:`, error);
    return null;
  }
}

/**
 * Get all posts sorted by date (newest first)
 * @param includeUnpublished - Whether to include unpublished posts
 */
export async function getAllPosts(
  includeUnpublished = false
): Promise<Post[]> {
  const slugs = getAllPostSlugs();
  const posts = await Promise.all(
    slugs.map((slug) => getPostBySlug(slug))
  );

  return posts
    .filter((post): post is Post => post !== null)
    .filter((post) => includeUnpublished || post.frontmatter.published)
    .sort((a, b) => {
      // Sort by date, newest first
      return (
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
      );
    });
}

/**
 * Get posts by category
 */
export async function getPostsByCategory(category: string): Promise<Post[]> {
  const allPosts = await getAllPosts();
  return allPosts.filter(
    (post) => post.frontmatter.category === category
  );
}

/**
 * Get related posts (same category, excluding current post)
 */
export async function getRelatedPosts(
  currentSlug: string,
  category: string,
  limit = 3
): Promise<Post[]> {
  const categoryPosts = await getPostsByCategory(category);
  return categoryPosts
    .filter((post) => post.slug !== currentSlug)
    .slice(0, limit);
}

/**
 * Get all unique categories with post counts
 */
export async function getCategories(): Promise<
  Array<{ category: string; count: number }>
> {
  const allPosts = await getAllPosts();
  const categoryMap = new Map<string, number>();

  allPosts.forEach((post) => {
    const category = post.frontmatter.category;
    categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
  });

  return Array.from(categoryMap.entries()).map(([category, count]) => ({
    category,
    count,
  }));
}
