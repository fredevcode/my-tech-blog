import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { getAllPostSlugs, getPostBySlug, getAllPosts, getRelatedPosts } from "@/lib/posts";
import { compileMDXContent, extractToc, getAdjacentPosts } from "@/lib/mdx";
import { formatDate, getCategoryColor } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { ArticleCard } from "@/components/blog/ArticleCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate static params for all posts
 * Enables static generation at build time
 */
export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

/**
 * Generate metadata for SEO
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article non trouvé",
    };
  }

  const { frontmatter } = post;

  return {
    title: frontmatter.title,
    description: frontmatter.description,
    authors: [{ name: frontmatter.author }],
    openGraph: {
      title: frontmatter.title,
      description: frontmatter.description,
      type: "article",
      publishedTime: frontmatter.date,
      authors: [frontmatter.author],
      images: frontmatter.coverImage ? [{ url: frontmatter.coverImage }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: frontmatter.title,
      description: frontmatter.description,
      images: frontmatter.coverImage ? [frontmatter.coverImage] : [],
    },
  };
}

/**
 * Article detail page
 * Features:
 * - Cover image
 * - Article metadata (date, reading time, category)
 * - Table of contents (desktop sidebar)
 * - Compiled MDX content
 * - Share buttons
 * - Previous/Next navigation
 * - Related articles
 */
export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { frontmatter, content, readingTime } = post;

  // Compile MDX content
  const { content: MDXContent } = await compileMDXContent(content);

  // Extract table of contents
  const toc = extractToc(content);

  // Get adjacent posts for navigation
  const allPosts = await getAllPosts();
  const { prev, next } = getAdjacentPosts(allPosts, slug);

  // Get related posts
  const relatedPosts = await getRelatedPosts(slug, frontmatter.category, 3);

  return (
    <article className="container mx-auto max-w-7xl px-4 py-12">
      {/* Back button */}
      <Link
        href="/posts"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft size={16} />
        Retour aux articles
      </Link>

      {/* Cover Image */}
      {frontmatter.coverImage && (
        <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-lg">
          <Image
            src={frontmatter.coverImage}
            alt={frontmatter.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_250px]">
        {/* Main Content */}
        <div className="min-w-0">
          {/* Article Header */}
          <header className="mb-8">
            <div className="mb-4">
              <span
                className={cn(
                  "inline-block rounded-full px-3 py-1 text-xs font-medium",
                  getCategoryColor(frontmatter.category)
                )}
              >
                {frontmatter.category}
              </span>
            </div>

            <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">
              {frontmatter.title}
            </h1>

            <p className="mb-4 text-xl text-muted-foreground">
              {frontmatter.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                <time dateTime={frontmatter.date}>
                  {formatDate(frontmatter.date)}
                </time>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={16} />
                <span>{readingTime}</span>
              </div>
              <span>Par {frontmatter.author}</span>
            </div>
          </header>

          {/* MDX Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            {MDXContent}
          </div>

          {/* Share Buttons */}
          <div className="mt-12 border-t pt-8">
            <ShareButtons
              title={frontmatter.title}
              url={`${SITE_CONFIG.url}/posts/${slug}`}
            />
          </div>

          {/* Post Navigation */}
          {(prev || next) && (
            <nav className="mt-12 grid grid-cols-1 gap-4 border-t pt-8 sm:grid-cols-2">
              {prev && (
                <Link
                  href={`/posts/${prev.slug}`}
                  className="group rounded-lg border p-4 transition-colors hover:border-primary"
                >
                  <div className="mb-1 flex items-center gap-1 text-sm text-muted-foreground">
                    <ChevronLeft size={16} />
                    Article précédent
                  </div>
                  <div className="font-medium group-hover:text-primary">
                    {prev.frontmatter.title}
                  </div>
                </Link>
              )}
              {next && (
                <Link
                  href={`/posts/${next.slug}`}
                  className="group rounded-lg border p-4 transition-colors hover:border-primary sm:text-right"
                >
                  <div className="mb-1 flex items-center justify-end gap-1 text-sm text-muted-foreground">
                    Article suivant
                    <ChevronRight size={16} />
                  </div>
                  <div className="font-medium group-hover:text-primary">
                    {next.frontmatter.title}
                  </div>
                </Link>
              )}
            </nav>
          )}

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-12 border-t pt-8">
              <h2 className="mb-6 text-2xl font-bold">Articles similaires</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((relatedPost) => (
                  <ArticleCard key={relatedPost.slug} post={relatedPost} />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar - Table of Contents */}
        {toc.length > 0 && (
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents headings={toc} />
            </div>
          </aside>
        )}
      </div>
    </article>
  );
}
