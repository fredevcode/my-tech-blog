"use client";

import { Linkedin, Link as LinkIcon } from "lucide-react";
import { useState } from "react";

interface ShareButtonsProps {
  title: string;
  url: string;
}

/**
 * X (Twitter) Icon Component
 */
function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/**
 * Social share buttons component
 * Features:
 * - X (Twitter) share
 * - LinkedIn share
 * - Copy link to clipboard
 */
export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      title
    )}&url=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      url
    )}`,
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <span className="text-sm font-medium">Partager cet article :</span>

      <a
        href={shareLinks.twitter}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-lg border p-2 transition-colors hover:bg-accent"
        aria-label="Partager sur X (Twitter)"
      >
        <XIcon size={18} />
      </a>

      <a
        href={shareLinks.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-lg border p-2 transition-colors hover:bg-accent"
        aria-label="Partager sur LinkedIn"
      >
        <Linkedin size={18} />
      </a>

      <button
        onClick={copyToClipboard}
        className="inline-flex items-center justify-center rounded-lg border p-2 transition-colors hover:bg-accent"
        aria-label={copied ? "Lien copié !" : "Copier le lien"}
      >
        <LinkIcon size={18} />
      </button>
    </div>
  );
}
