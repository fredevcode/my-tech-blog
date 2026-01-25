import { getAllPosts } from "@/lib/posts";
import { PostsFilter } from "@/components/blog/PostsFilter";

/**
 * All posts page with search and filters
 * Inspired by codelynx.dev design
 */
export default async function PostsPage() {
  const allPosts = await getAllPosts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">All articles</h1>
      </div>

      <PostsFilter posts={allPosts} />
    </div>
  );
}
