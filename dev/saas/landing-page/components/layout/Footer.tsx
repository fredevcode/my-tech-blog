import { getAllPosts } from "@/lib/posts";

/**
 * Footer component with statusline aesthetic
 * Displays blog statistics and information in a terminal-like status bar
 */
export async function Footer() {
  const currentYear = new Date().getFullYear();
  const allPosts = await getAllPosts();

  // Calculate statistics
  const totalPosts = allPosts.length;
  const categories = [...new Set(allPosts.map(p => p.frontmatter.category))];
  const totalCategories = categories.length;

  // Get latest post date
  const latestPost = allPosts[0];
  const latestDate = latestPost ? new Date(latestPost.frontmatter.date) : new Date();
  const daysSinceUpdate = Math.floor((Date.now() - latestDate.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        {/* Status Line */}
        <div className="flex flex-wrap items-center gap-2 px-4 py-3 font-mono text-xs text-muted-foreground">
          <span className="text-foreground">main•</span>
          <span>•{totalPosts}</span>
          <span>~{totalCategories}</span>
          <span>•</span>
          <span>~/blog</span>
          <span>•</span>
          <span className="text-foreground">Made Simple</span>
          <span>•</span>
          <span>
            <span className="opacity-60">Posts:</span> {totalPosts}
          </span>
          <span>
            <span className="opacity-60">Cat:</span> {totalCategories}
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-1.5 w-16 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full bg-primary"
                style={{ width: `${Math.min((totalPosts / 50) * 100, 100)}%` }}
              />
            </span>
            <span>{Math.round((totalPosts / 50) * 100)}%</span>
            <span className="opacity-60">({daysSinceUpdate}d)</span>
          </span>
          <span>•</span>
          <span className="opacity-60">© {currentYear}</span>
        </div>
      </div>
    </footer>
  );
}
