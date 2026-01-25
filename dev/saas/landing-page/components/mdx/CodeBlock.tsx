"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
  children: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
}

/**
 * Enhanced code block component with copy functionality
 * Usage in MDX:
 * <CodeBlock language="typescript" filename="app.ts">
 *   const greeting = "Hello World";
 * </CodeBlock>
 */
export function CodeBlock({
  children,
  language = "text",
  filename,
  showLineNumbers = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative my-6">
      {/* Header with filename and copy button */}
      {(filename || language) && (
        <div className="flex items-center justify-between rounded-t-lg border border-b-0 border-border bg-muted px-4 py-2">
          <div className="flex items-center gap-2">
            {filename && (
              <span className="text-sm font-medium text-foreground">
                {filename}
              </span>
            )}
            {!filename && language && (
              <span className="text-sm text-muted-foreground">{language}</span>
            )}
          </div>
          <button
            onClick={copyToClipboard}
            className="rounded-md p-2 hover:bg-accent"
            aria-label="Copy code"
          >
            {copied ? (
              <Check size={16} className="text-green-500" />
            ) : (
              <Copy size={16} className="text-muted-foreground" />
            )}
          </button>
        </div>
      )}

      {/* Code content */}
      <div className="overflow-x-auto rounded-b-lg border border-border bg-zinc-950">
        <pre className="p-4">
          <code className={`language-${language} text-sm text-white`}>
            {children}
          </code>
        </pre>
      </div>

      {/* Copy button when no header */}
      {!filename && !language && (
        <button
          onClick={copyToClipboard}
          className="absolute right-2 top-2 rounded-md bg-zinc-800 p-2 opacity-0 transition-opacity group-hover:opacity-100"
          aria-label="Copy code"
        >
          {copied ? (
            <Check size={16} className="text-green-500" />
          ) : (
            <Copy size={16} className="text-zinc-400" />
          )}
        </button>
      )}
    </div>
  );
}
