import Link from "next/link";
import { getCategories } from "@/lib/posts";
import { CATEGORIES } from "@/lib/constants";
import { ArrowRight } from "lucide-react";
import { cn, getCategoryColor } from "@/lib/utils";

/**
 * Categories overview page
 * Lists all categories with post counts
 */
export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold">Catégories</h1>
        <p className="text-lg text-muted-foreground">
          Explorez nos articles par thématique
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Object.values(CATEGORIES).map((category) => {
          const postCount =
            categories.find((c) => c.category === category.slug)?.count || 0;

          return (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group overflow-hidden rounded-lg border bg-card p-6 transition-all hover:shadow-lg"
            >
              <div className="mb-4">
                <span
                  className={cn(
                    "inline-block rounded-full px-3 py-1 text-xs font-medium",
                    getCategoryColor(category.slug)
                  )}
                >
                  {category.name}
                </span>
              </div>

              <h2 className="mb-2 text-xl font-semibold group-hover:text-primary">
                {category.name}
              </h2>

              <p className="mb-4 text-sm text-muted-foreground">
                {category.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {postCount} article{postCount !== 1 ? "s" : ""}
                </span>
                <ArrowRight
                  size={16}
                  className="text-muted-foreground transition-transform group-hover:translate-x-1"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
