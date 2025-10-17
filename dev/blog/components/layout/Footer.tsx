import Link from "next/link";

/**
 * Footer component inspired by codelynx.dev
 * Full English content
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Research */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Research
            </h3>
          </div>

          {/* Popular Articles */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Popular Articles
            </h3>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Categories
            </h3>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t pt-8">
          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-2">
              <span className="font-semibold">Made Simple</span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/terms"
                className="transition-colors hover:text-primary"
              >
                Terms & Conditions
              </Link>
              <span>•</span>
              <Link
                href="/privacy"
                className="transition-colors hover:text-primary"
              >
                Privacy Policy
              </Link>
            </div>
            <p className="mt-2">
              Copyright © {currentYear} Made Simple. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
