import Link from "next/link";
import { Post } from "@/types/post";
import { formatDate } from "@/lib/utils";

interface ArticleCardProps {
  post: Post;
}

/**
 * Simple article card inspired by codelynx.dev
 * Clean, minimal design with title, description, date, reading time and category
 */
export function ArticleCard({ post }: ArticleCardProps) {
  const { slug, frontmatter, readingTime } = post;

  return (
    <article className="group">
      <Link href={`/posts/${slug}`} className="block">
        {/* Title */}
        <h2 className="mb-2 text-xl font-semibold leading-tight transition-colors group-hover:text-primary">
          {frontmatter.title}
        </h2>

        {/* Description */}
        <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
          {frontmatter.description}
        </p>

        {/* Metadata */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <time dateTime={frontmatter.date}>{formatDate(frontmatter.date)}</time>
          <span>•</span>
          <span className="lowercase">{frontmatter.category}</span>
          <span>•</span>
          <span>{readingTime}</span>
        </div>
      </Link>
    </article>
  );
}
