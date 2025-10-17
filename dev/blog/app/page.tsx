import { getAllPosts } from "@/lib/posts";
import { ArticleCard } from "@/components/blog/ArticleCard";
import Link from "next/link";

/**
 * Home page
 * Features:
 * - Clean hero section
 * - Last Articles section
 * - Popular Articles section
 * - Centered content inspired by codelynx.dev
 * - Full English content
 */
export default async function HomePage() {
  const allPosts = await getAllPosts();
  const latestPosts = allPosts.slice(0, 6);
  const popularPosts = allPosts.slice(0, 6); // TODO: Implement view tracking

  return (
    <div className="mx-auto max-w-7xl px-4">
      {/* Hero Section */}
      <section className="py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Made Simple
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Exploring the Frontiers of Science and Technology - From Biology and
            AI to Quantum Physics and Beyond.
          </p>
        </div>
      </section>

      {/* Last Articles */}
      <section className="mb-20">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight">Last articles</h2>
        </div>

        {latestPosts.length === 0 ? (
          <div className="rounded-lg border border-dashed p-12 text-center">
            <p className="text-muted-foreground">No published articles yet.</p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>

      {/* Popular Articles */}
      <section className="pb-20">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight">
            Popular articles
          </h2>
        </div>

        {popularPosts.length === 0 ? (
          <div className="rounded-lg border border-dashed p-12 text-center">
            <p className="text-muted-foreground">No popular articles yet.</p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {popularPosts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
