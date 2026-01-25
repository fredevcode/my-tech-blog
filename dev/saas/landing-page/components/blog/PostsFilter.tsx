"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Post } from "@/types/post";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { cn } from "@/lib/utils";

interface PostsFilterProps {
  posts: Post[];
}

/**
 * Client component for filtering and searching posts
 * Inspired by codelynx.dev design
 */
export function PostsFilter({ posts }: PostsFilterProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("all");

  // Extract all unique tags from posts
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    posts.forEach((post) => {
      post.frontmatter.tags?.forEach((tag) => tagsSet.add(tag));
    });
    return Array.from(tagsSet).sort();
  }, [posts]);

  // Filter posts based on search and tag
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        searchQuery === "" ||
        post.frontmatter.title
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        post.frontmatter.description
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesTag =
        selectedTag === "all" ||
        post.frontmatter.tags?.includes(selectedTag);

      return matchesSearch && matchesTag;
    });
  }, [posts, searchQuery, selectedTag]);

  return (
    <>
      {/* Filters Row */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border bg-background px-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Tag Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTag("all")}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              selectedTag === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-muted hover:bg-muted/80"
            )}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium lowercase transition-colors",
                selectedTag === tag
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80"
              )}
            >
              {tag}
            </button>
          ))}
          {selectedTag !== "all" && (
            <button
              onClick={() => setSelectedTag("all")}
              className="rounded-full bg-muted px-4 py-2 text-sm font-medium transition-colors hover:bg-muted/80"
            >
              Show all
            </button>
          )}
        </div>
      </div>

      {/* Posts Grid */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-lg border border-dashed p-12 text-center">
          <p className="text-muted-foreground">No articles found.</p>
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </>
  );
}
