import { compileMDX } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { TocHeading } from "@/types/post";
import { MDXComponents } from "@/components/mdx/MDXComponents";

/**
 * Configuration for rehype-pretty-code
 * Uses Shiki for syntax highlighting with VS Code Dark+ theme
 */
const rehypePrettyCodeOptions = {
  theme: "github-dark",
  keepBackground: false,
  onVisitLine(node: any) {
    // Prevent lines from collapsing in `display: grid` mode
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }
  },
  onVisitHighlightedLine(node: any) {
    node.properties.className = ["line--highlighted"];
  },
  onVisitHighlightedWord(node: any) {
    node.properties.className = ["word--highlighted"];
  },
};

/**
 * Compile MDX content to React components
 * @param source - MDX source string
 * @returns Compiled MDX with frontmatter
 */
export async function compileMDXContent(source: string) {
  return await compileMDX({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
          [rehypePrettyCode, rehypePrettyCodeOptions],
        ],
      },
    },
    components: MDXComponents,
  });
}

/**
 * Extract table of contents from MDX content
 * Parses H2 and H3 headings for TOC generation
 */
export function extractToc(content: string): TocHeading[] {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const headings: TocHeading[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const slug = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    headings.push({ level, text, slug });
  }

  return headings;
}

/**
 * Get previous and next posts for navigation
 */
export function getAdjacentPosts(
  allPosts: any[],
  currentSlug: string
): { prev: any | null; next: any | null } {
  const currentIndex = allPosts.findIndex((post) => post.slug === currentSlug);

  return {
    prev: currentIndex > 0 ? allPosts[currentIndex - 1] : null,
    next: currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null,
  };
}
