import { NextResponse } from "next/server";
import { getAllPosts } from "@/lib/posts";

/**
 * API route to get last and popular articles for Explorer dropdown
 */
export async function GET() {
  try {
    const allPosts = await getAllPosts();

    // Get last 5 articles
    const lastArticles = allPosts.slice(0, 5).map((post) => ({
      slug: post.slug,
      title: post.frontmatter.title,
    }));

    // Get popular articles (for now, just use the most recent ones)
    // In the future, you could add view count tracking
    const popularArticles = allPosts.slice(0, 5).map((post) => ({
      slug: post.slug,
      title: post.frontmatter.title,
    }));

    return NextResponse.json({
      lastArticles,
      popularArticles,
    });
  } catch (error) {
    console.error("Error fetching articles:", error);
    return NextResponse.json(
      { error: "Failed to fetch articles" },
      { status: 500 }
    );
  }
}
