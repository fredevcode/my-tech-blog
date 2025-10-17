import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getPostsByCategory } from "@/lib/posts";
import { CATEGORIES } from "@/lib/constants";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { cn, getCategoryColor } from "@/lib/utils";

interface PageProps {
  params: Promise<{ category: string }>;
}

/**
 * Generate static params for all categories
 */
export async function generateStaticParams() {
  return Object.keys(CATEGORIES).map((category) => ({
    category,
  }));
}

/**
 * Generate metadata for category pages
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const categoryInfo = CATEGORIES[category];

  if (!categoryInfo) {
    return {
      title: "Catégorie non trouvée",
    };
  }

  return {
    title: `${categoryInfo.name} - Articles`,
    description: categoryInfo.description,
  };
}

/**
 * Category page
 * Shows all posts in a specific category
 */
export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const categoryInfo = CATEGORIES[category];

  if (!categoryInfo) {
    notFound();
  }

  const posts = await getPostsByCategory(category);

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
      {/* Category Header */}
      <div className="mb-12">
        <div className="mb-4">
          <span
            className={cn(
              "inline-block rounded-full px-3 py-1 text-xs font-medium",
              getCategoryColor(category)
            )}
          >
            {categoryInfo.name}
          </span>
        </div>
        <h1 className="mb-4 text-4xl font-bold">{categoryInfo.name}</h1>
        <p className="text-lg text-muted-foreground">
          {categoryInfo.description}
        </p>
      </div>

      {/* Post Count */}
      <div className="mb-6 text-sm text-muted-foreground">
        {posts.length} article{posts.length !== 1 ? "s" : ""}
      </div>

      {/* Posts Grid */}
      {posts.length === 0 ? (
        <div className="rounded-lg border border-dashed p-12 text-center">
          <p className="text-muted-foreground">
            Aucun article dans cette catégorie pour le moment.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
