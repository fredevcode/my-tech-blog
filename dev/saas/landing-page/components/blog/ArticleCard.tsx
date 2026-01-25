import Link from "next/link";
import { Post } from "@/types/post";
import { formatDate } from "@/lib/utils";

interface ArticleCardProps {
  post: Post;
}

/**
 * Simple article card inspired by codelynx.dev
 * Clean, minimal design with title, description, date and category
 */
export function ArticleCard({ post }: ArticleCardProps) {
  const { slug, frontmatter } = post;

  return (
    <article className="group">
      <Link href={`/posts/${slug}`} className="block">
        {/* Title */}
        <h2 className="mb-3 text-2xl font-semibold leading-tight transition-colors group-hover:text-primary">
          {frontmatter.title}
        </h2>

        {/* Description */}
        <p className="mb-4 text-base text-muted-foreground">
          {frontmatter.description}
        </p>

        {/* Metadata */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <time dateTime={frontmatter.date}>{formatDate(frontmatter.date)}</time>
          <span>•</span>
          <span className="lowercase">{frontmatter.category}</span>
        </div>
      </Link>
    </article>
  );
}
