import type { Metadata } from "next";
import { SeoJsonLd } from "@/components/agent-guide/SeoJsonLd";
import { claudeCodeGuideEn } from "@/data/agent-guides/en/claude-code";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://fullstack-eladjak.co.il";
const CANONICAL_EN = `${SITE_URL}/en/claude-code`;
const CANONICAL_HE = `${SITE_URL}/claude-code`;

export const metadata: Metadata = {
  title: {
    absolute: "Claude Code, The Complete Guide | Elad Yaakobovitch",
  },
  description:
    "A practical guide to Claude Code by Anthropic: installation, first steps, CLAUDE.md, MCP, skills, subagents, and permissions.",
  alternates: {
    canonical: CANONICAL_EN,
    languages: {
      "he-IL": CANONICAL_HE,
      "en-US": CANONICAL_EN,
      "x-default": CANONICAL_EN,
    },
  },
  keywords: [
    "Claude Code",
    "Claude Code guide",
    "Claude Code tutorial",
    "Anthropic CLI",
    "MCP servers",
    "Model Context Protocol",
    "AI pair programming",
    "Claude Code skills",
    "sub-agents",
    "Elad Yaakobovitch",
  ],
  openGraph: {
    title: "Claude Code, The Complete Guide",
    description:
      "Learn to install Claude Code, connect tools, use skills and subagents, and review permissions.",
    url: CANONICAL_EN,
    type: "article",
    locale: "en_US",
    siteName: "Elad Yaakobovitch, Portfolio",
    images: [
      {
        url: `${SITE_URL}/images/guides/guide-claude-code-hero.jpg`,
        width: 1200,
        height: 630,
        alt: "Claude Code, Complete Guide",
      },
    ],
    authors: ["Elad Yaakobovitch"],
  },
  twitter: {
    title: "Claude Code, The Complete Guide",
    description:
      "A practical guide to Claude Code, from installation to skills, MCP, and safe workflows.",
    card: "summary_large_image",
    images: [`${SITE_URL}/images/guides/guide-claude-code-hero.jpg`],
    creator: "@eladjak",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function ClaudeCodeLayoutEn({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* JSON-LD in initial server-rendered HTML (see geo-aeo-protocol.md #1). */}
      <SeoJsonLd guide={claudeCodeGuideEn} locale="en" />
      {children}
    </>
  );
}
