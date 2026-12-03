"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Share2,
  Copy,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  LayoutGrid,
} from "lucide-react";
import type { AgentGuideData, Difficulty } from "./types";
import { allGuides } from "@/data/agent-guides";
import { allGuidesEn } from "@/data/agent-guides/en";
import { GuideVideo } from "./GuideVideo";

type Locale = "he" | "en";

/**
 * i18n strings for UI chrome. Content comes from the guide data object
 * (already localized in he/en variants under /data/agent-guides/{,/en}).
 */
const T = {
  he: {
    allGuides: "כל המדריכים",
    prevGuide: "למדריך הקודם",
    nextGuide: "למדריך הבא",
    simpleExplanation: "הסבר פשוט",
    technicalMode: "מצב טכני",
    inSimpleTerms: "בשפה פשוטה:",
    practicalGuide: "המדריך המעשי",
    clickToOpen: "לחצו על כל סעיף לפתיחה",
    whoIsThisFor: "למי זה מתאים?",
    hereHow: "הנה איך:",
    resources: "משאבים ולינקים",
    relatedGuides: "מדריכים קשורים",
    liked: "אהבתם? שתפו:",
    copyLink: "העתיקו קישור",
    copyCode: "העתק קוד",
    copied: "הועתק!",
    share: "שתפו",
    tipsFromExperience: "טיפים מהניסיון",
    previousGuide: "המדריך הקודם",
    nextGuideLabel: "המדריך הבא",
    backToIndex: "חזרה לאינדקס",
    contact: "צרו קשר",
    consultingServices: "שירותי ייעוץ AI",
    moreGuides: "עוד מדריכים",
    completeGuideTo: (name: string) => `המדריך המלא ל-${name}`,
    aboutAuthor: "אלעד יעקובוביץ'",
    authorRole: "מפתח Full-Stack ומומחה AI",
    switchLang: "English",
    switchLangHref: (slug: string) =>
      slug === "claude-code" ? "/en/claude-code" : `/en/guide/${slug}`,
    agentsHeading: "סוכני AI",
    patternsHeading: "דפוסי-עבודה",
    infraHeading: "תשתית ורכיבי בסיס",
    difficulty: {
      beginner: "למתחילים",
      intermediate: "בינוני",
      advanced: "מתקדם",
    } as Record<Difficulty, string>,
    guideIndex: "/guide",
  },
  en: {
    allGuides: "All guides",
    prevGuide: "Previous guide",
    nextGuide: "Next guide",
    simpleExplanation: "Simple explanation",
    technicalMode: "Technical mode",
    inSimpleTerms: "In plain terms:",
    practicalGuide: "The practical guide",
    clickToOpen: "Click any section to open it",
    whoIsThisFor: "Who is this for?",
    hereHow: "Here's how:",
    resources: "Resources & links",
    relatedGuides: "Related guides",
    liked: "Liked it? Share:",
    copyLink: "Copy link",
    copyCode: "Copy code",
    copied: "Copied!",
    share: "Share",
    tipsFromExperience: "Tips from experience",
    previousGuide: "Previous guide",
    nextGuideLabel: "Next guide",
    backToIndex: "Back to index",
    contact: "Contact",
    consultingServices: "AI consulting services",
    moreGuides: "More guides",
    completeGuideTo: (name: string) => `${name} — The Complete Guide`,
    aboutAuthor: "Elad Yaakobovitch",
    authorRole: "Full-Stack Developer & AI Specialist",
    switchLang: "עברית",
    switchLangHref: (slug: string) =>
      slug === "claude-code" ? "/claude-code" : `/guide/${slug}`,
    agentsHeading: "AI Agents",
    patternsHeading: "Working Patterns",
    infraHeading: "Infrastructure",
    difficulty: {
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced",
    } as Record<Difficulty, string>,
    guideIndex: "/en/guide",
  },
} as const;

/**
 * Parse markdown-style links in a string: [label](href) → <Link>label</Link>
 * Used to create real clickable cross-links between guides in content fields.
 */
function renderWithLinks(text: string): React.ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) {
      const [, label, href] = match;
      if (!href) return part;
      const isExternal = href.startsWith("http");
      return (
        <Link
          key={i}
          href={href}
          {...(isExternal
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary transition-colors font-medium"
        >
          {label}
        </Link>
      );
    }
    return part;
  });
}

// Dependency-free, character-preserving syntax highlighter for code snippets.
// Tokenizes comments/strings/numbers/flags/keywords; everything else stays plain.
function highlightCode(code: string): React.ReactNode {
  const tokenRe =
    /(#.*$|\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|(--?[a-zA-Z][\w-]*)|\b(const|let|var|function|return|if|else|elif|for|while|import|from|export|default|async|await|def|class|try|except|catch|new|true|false|null|None|True|False)\b/gm;
  const out: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = tokenRe.exec(code)) !== null) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [full, comment, str, num, flag, kw] = m;
    let cls = "";
    if (comment) cls = "text-zinc-500 italic";
    else if (str) cls = "text-emerald-400";
    else if (num) cls = "text-amber-400";
    else if (flag) cls = "text-sky-400";
    else if (kw) cls = "text-violet-400";
    out.push(
      <span key={key++} className={cls}>
        {full}
      </span>,
    );
    last = m.index + full.length;
    if (m.index === tokenRe.lastIndex) tokenRe.lastIndex++;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

const difficultyColors: Record<
  Difficulty,
  { color: string; bg: string }
> = {
  beginner: {
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
  },
  intermediate: {
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
  },
  advanced: {
    color: "text-rose-400",
    bg: "bg-rose-500/10 border-rose-500/20",
  },
};

interface AgentGuideProps {
  guide: AgentGuideData;
  locale?: Locale;
}

export function AgentGuide({ guide, locale = "he" }: AgentGuideProps) {
  const t = T[locale];
  const isRtl = locale === "he";
  const guidesList = locale === "en" ? allGuidesEn : allGuides;
  // Related guides: derived from the cross-links already present in this guide's text.
  const relatedGuides = (() => {
    const text = [
      guide.heroDescription,
      guide.tagline,
      ...guide.sections.flatMap((s) => [
        s.description,
        s.beginner ?? "",
        ...(s.content ?? []),
        ...(s.tips ?? []),
      ]),
    ].join(" ");
    const slugs = new Set<string>();
    const re = /\/(?:en\/)?guide\/([a-z0-9-]+)|\/claude-code\b/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
      const slug = m[1] ?? "claude-code";
      if (slug !== guide.slug) slugs.add(slug);
    }
    return Array.from(slugs)
      .map((s) => guidesList.find((g) => g.slug === s))
      .filter((g): g is AgentGuideData => Boolean(g))
      .slice(0, 6);
  })();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showBeginner, setShowBeginner] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // Prev/next guide for nav (locale-aware)
  const guideIndex = guidesList.findIndex((g) => g.slug === guide.slug);
  const prevGuide = guideIndex > 0 ? guidesList[guideIndex - 1] : undefined;
  const nextGuide =
    guideIndex >= 0 && guideIndex < guidesList.length - 1
      ? guidesList[guideIndex + 1]
      : undefined;
  const guidePrefix = locale === "en" ? "/en/guide" : "/guide";
  const claudeCodeHref = locale === "en" ? "/en/claude-code" : "/claude-code";
  const guideHref = (slug: string) =>
    slug === "claude-code" ? claudeCodeHref : `${guidePrefix}/${slug}`;

  const handleShare = async () => {
    const url = guide.canonical;
    if (typeof navigator !== "undefined" && navigator.share) {
      await navigator.share({ title: t.completeGuideTo(guide.agentName), url });
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const scrollToSection = (id: string) => {
    setExpandedSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const PrimaryIcon = guide.primaryCta.icon;
  const SecondaryIcon = guide.secondaryCta?.icon;

  // In RTL, prev visually on the right uses ChevronRight; in LTR, prev on left uses ChevronLeft.
  const PrevArrowIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextArrowIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <main
      className="min-h-dvh bg-background"
      dir={isRtl ? "rtl" : "ltr"}
      lang={locale}
    >
      {/* Sticky TOC + guide nav */}
      <div className="sticky top-16 z-30 py-2 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 bg-background/70 backdrop-blur-md border border-border/50 rounded-2xl px-3 py-2 shadow-sm">
            {/* prev/next between guides */}
            <div className="flex items-center gap-1 shrink-0 border-e border-border/50 pe-2 me-1">
              {prevGuide ? (
                <Link
                  href={guideHref(prevGuide.slug)}
                  className="p-1.5 rounded-full text-muted-foreground transition-colors hover:text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                  aria-label={`${t.prevGuide}: ${prevGuide.agentName}`}
                  title={prevGuide.agentName}
                >
                  <PrevArrowIcon className="h-4 w-4" />
                </Link>
              ) : (
                <span className="p-1.5 opacity-30" aria-hidden="true">
                  <PrevArrowIcon className="h-4 w-4" />
                </span>
              )}
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="p-1.5 rounded-full text-muted-foreground transition-colors hover:text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                aria-label={t.allGuides}
                aria-expanded={menuOpen}
                title={t.allGuides}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              {nextGuide ? (
                <Link
                  href={guideHref(nextGuide.slug)}
                  className="p-1.5 rounded-full text-muted-foreground transition-colors hover:text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                  aria-label={`${t.nextGuide}: ${nextGuide.agentName}`}
                  title={nextGuide.agentName}
                >
                  <NextArrowIcon className="h-4 w-4" />
                </Link>
              ) : (
                <span className="p-1.5 opacity-30" aria-hidden="true">
                  <NextArrowIcon className="h-4 w-4" />
                </span>
              )}
              <Link
                href={t.switchLangHref(guide.slug)}
                className="ms-1 px-2 py-1 rounded-full text-[10px] font-semibold text-muted-foreground transition-colors hover:text-primary hover:bg-primary/10 border border-border/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                hrefLang={locale === "he" ? "en" : "he"}
                title={t.switchLang}
              >
                {t.switchLang}
              </Link>
            </div>
            {/* section TOC */}
            <div className="flex flex-1 min-w-0 flex-nowrap gap-1.5 overflow-x-auto sm:flex-wrap sm:overflow-visible">
              {guide.toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className="text-xs font-medium text-muted-foreground transition-colors px-2.5 py-1 rounded-full hover:text-primary hover:bg-primary/10 shrink-0 whitespace-nowrap sm:shrink sm:whitespace-normal sm:break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Guide menu dropdown */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.15 }}
                className="mt-2 bg-background/95 backdrop-blur-md border border-border/50 rounded-2xl p-4 shadow-lg"
                role="menu"
              >
                {(["agent", "pattern", "infra"] as const).map((cat) => {
                  const items = guidesList.filter(
                    (g) => (g.category ?? "agent") === cat
                  );
                  if (!items.length) return null;
                  const heading =
                    cat === "agent"
                      ? t.agentsHeading
                      : cat === "pattern"
                        ? t.patternsHeading
                        : t.infraHeading;
                  return (
                    <div key={cat} className="mb-3 last:mb-0">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 px-1">
                        {heading}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                        {items.map((g) => {
                          const isCurrent = g.slug === guide.slug;
                          const logoSrc = g.logoImage
                            ? g.logoImage
                            : g.brandIconSlug
                              ? `https://cdn.simpleicons.org/${g.brandIconSlug}/${g.brandIconColor ?? "currentColor"}`
                              : undefined;
                          const unopt = !g.logoImage;
                          return (
                            <Link
                              key={g.slug}
                              href={guideHref(g.slug)}
                              onClick={() => setMenuOpen(false)}
                              role="menuitem"
                              aria-current={isCurrent ? "page" : undefined}
                              className={`flex items-center gap-2.5 text-xs font-medium px-3 py-2 rounded-lg transition-[color,background-color] ${
                                isCurrent
                                  ? "bg-primary/15 text-primary border border-primary/30"
                                  : "text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent"
                              }`}
                            >
                              {logoSrc ? (
                                <Image
                                  src={logoSrc}
                                  alt={`${g.agentName} logo`}
                                  width={24}
                                  height={24}
                                  className="shrink-0 rounded-md"
                                  unoptimized={unopt}
                                />
                              ) : (
                                <span
                                  className="size-1.5 rounded-full bg-primary/60 shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="truncate text-start flex-1">
                                {g.agentName}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        {guide.heroBgImage && (
          <div className="absolute inset-0 z-0">
            <Image
              src={guide.heroBgImage}
              alt={`רקע דקורטיבי למדריך ${guide.agentNameHe}`}
              fill
              sizes="100vw"
              className="object-cover opacity-20"
              priority
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          </div>
        )}

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Brand/Custom logo (prefer logoImage over brandIconSlug) */}
            {(guide.logoImage || guide.brandIconSlug) && (
              <div className="mb-8 flex justify-center">
                {guide.logoImage ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="relative"
                  >
                    <div
                      className="absolute inset-0 bg-primary/30 rounded-3xl blur-2xl opacity-60"
                      aria-hidden="true"
                    />
                    <Image
                      src={guide.logoImage}
                      alt={`${guide.agentName} logo`}
                      width={144}
                      height={144}
                      className="relative rounded-3xl shadow-2xl shadow-primary/20 ring-1 ring-white/10"
                      priority
                    />
                  </motion.div>
                ) : (
                  <div className="inline-flex size-28 items-center justify-center rounded-3xl bg-card/80 backdrop-blur-sm border border-border/60 shadow-xl">
                    <Image
                      src={`https://cdn.simpleicons.org/${guide.brandIconSlug}/${guide.brandIconColor ?? "currentColor"}`}
                      alt={`${guide.agentName} logo`}
                      width={72}
                      height={72}
                      unoptimized
                    />
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5">
                <span className="text-xs font-semibold text-primary tracking-wide uppercase">
                  {guide.badgeText}
                </span>
              </div>
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 bg-card/60 border border-border/50 rounded-full px-3 py-1.5 text-xs text-muted-foreground transition-[color] hover:text-primary hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                aria-label={locale === "he" ? "שיתוף המדריך" : "Share guide"}
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Share2 className="h-3.5 w-3.5" />
                )}
                {copied ? t.copied : t.share}
              </button>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 font-heebo text-balance">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {t.completeGuideTo(locale === "he" ? guide.agentNameHe : guide.agentName)}
              </span>
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-foreground/80 mb-4 text-balance">
              {renderWithLinks(guide.tagline)}
            </p>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
              {renderWithLinks(guide.heroDescription)}
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {guide.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-card/60 backdrop-blur-sm rounded-xl p-4 border border-border/50"
              >
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent tabular-nums">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Beginner/Advanced toggle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex justify-center"
          >
            <div
              className="inline-flex bg-card/60 border border-border/50 rounded-full p-1"
              role="tablist"
              aria-label={locale === "he" ? "רמת הסבר" : "Explanation level"}
            >
              <button
                onClick={() => setShowBeginner(true)}
                role="tab"
                aria-selected={showBeginner}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-[transform,background-color,color,opacity] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  showBeginner
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.simpleExplanation}
              </button>
              <button
                onClick={() => setShowBeginner(false)}
                role="tab"
                aria-selected={!showBeginner}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-[transform,background-color,color,opacity] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  !showBeginner
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.technicalMode}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VIDEO (optional) */}
      {guide.videoUrl && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <GuideVideo
            src={guide.videoUrl}
            title={locale === "he" ? guide.agentNameHe : guide.agentName}
            poster={guide.videoPoster || guide.heroBgImage}
          />
        </div>
      )}

      {/* PARADIGM SHIFT */}
      <section id="paradigm" className="relative py-16 sm:py-24 overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="wow-title wow-title--center text-3xl sm:text-4xl font-bold mb-4 font-heebo text-balance">
              {guide.paradigmTitle}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              {guide.paradigmSub}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4 mb-16">
            {guide.paradigmShifts.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="relative bg-card/60 backdrop-blur-sm rounded-xl border border-border/50 p-5"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground line-through decoration-red-400/50">
                        {item.before}
                      </p>
                      <p className="text-sm font-medium text-foreground mt-1">
                        {item.after}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Who is this for */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold font-heebo mb-2">
              {t.whoIsThisFor}
            </h3>
            <p className="text-muted-foreground">{t.hereHow}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {guide.whoIsThisFor.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="h-full bg-card/60 backdrop-blur-sm rounded-xl border border-border/50 p-5 text-center"
                >
                  <div
                    className={`inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white mb-3`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GUIDE SECTIONS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="text-center mb-10">
          <h2 className="wow-title wow-title--center text-3xl font-bold font-heebo mb-2">
            {t.practicalGuide}
          </h2>
          <p className="text-muted-foreground">{t.clickToOpen}</p>
        </div>

        <div className="space-y-4">
          {guide.sections.map((section, index) => {
            const Icon = section.icon;
            const diff = {
              ...difficultyColors[section.difficulty],
              label: t.difficulty[section.difficulty],
            };
            const isExpanded = expandedSection === section.id;

            return (
              <motion.div
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                <details
                  open={isExpanded}
                  onToggle={(event) => {
                    const open = event.currentTarget.open;
                    setExpandedSection((current) =>
                      open ? section.id : current === section.id ? null : current
                    );
                  }}
                >
                <summary
                  id={`heading-${section.id}`}
                  aria-controls={`panel-${section.id}`}
                  className="block w-full cursor-pointer list-none rounded-2xl text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden"
                >
                  <div
                    className={`group wow-card bg-card rounded-2xl border border-border p-5 sm:p-6 ${
                      isExpanded
                        ? "ring-2 ring-primary/30 shadow-lg border-primary/20"
                        : ""
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`size-12 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center shrink-0 shadow-sm`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <h3 className="text-lg font-bold text-foreground font-heebo">
                            {section.title}
                          </h3>
                          <span
                            className={`text-[10px] font-medium border rounded-full px-2 py-0.5 ${diff.bg} ${diff.color}`}
                          >
                            {diff.label}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {section.subtitle}
                        </p>
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-muted-foreground shrink-0"
                        aria-hidden="true"
                      >
                        <ChevronDown className="h-5 w-5" />
                      </motion.div>
                    </div>
                  </div>
                </summary>
                    <div
                      id={`panel-${section.id}`}
                      role="region"
                      aria-labelledby={`heading-${section.id}`}
                      className="overflow-hidden"
                    >
                      <div className="bg-muted/30 rounded-b-2xl border border-t-0 border-border p-5 sm:p-6 -mt-2">
                        {showBeginner && section.beginner && (
                          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 mb-5">
                            <p className="text-sm font-medium text-emerald-400 mb-1 flex items-center gap-1.5">
                              <Lightbulb className="h-4 w-4" /> {t.inSimpleTerms}
                            </p>
                            <p className="text-sm text-foreground/80 leading-relaxed text-pretty">
                              {renderWithLinks(section.beginner)}
                            </p>
                          </div>
                        )}

                        <p className="text-muted-foreground mb-4 text-sm text-pretty">
                          {renderWithLinks(section.description)}
                        </p>

                        <ul className="space-y-3">
                          {section.content.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 text-foreground/90"
                            >
                              <span
                                className="text-primary mt-1 shrink-0"
                                aria-hidden="true"
                              >
                                &#x2022;
                              </span>
                              <span className="text-sm leading-relaxed text-pretty">
                                {item.includes("→") ? (
                                  <>
                                    <span className="bg-card/80 rounded-lg px-2 py-0.5 font-mono text-xs border border-border/50 ml-1">
                                      {item.split("→")[0]!.trim()}
                                    </span>
                                    <span
                                      className="text-muted-foreground mx-1"
                                      aria-hidden="true"
                                    >
                                      →
                                    </span>
                                    {renderWithLinks(
                                      item.split("→").slice(1).join("→").trim()
                                    )}
                                  </>
                                ) : (
                                  renderWithLinks(item)
                                )}
                              </span>
                            </li>
                          ))}
                        </ul>

                        {section.codeExample && (
                          <div className="mt-6">
                            <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                              {section.codeExample.label}
                            </p>
                            <div className="bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden">
                              <div className="flex items-center gap-2 px-4 py-2 border-b border-zinc-800 bg-zinc-900/60">
                                <span
                                  className="size-3 rounded-full bg-red-500/70"
                                  aria-hidden="true"
                                />
                                <span
                                  className="size-3 rounded-full bg-yellow-500/70"
                                  aria-hidden="true"
                                />
                                <span
                                  className="size-3 rounded-full bg-green-500/70"
                                  aria-hidden="true"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (typeof navigator !== "undefined" && navigator.clipboard) {
                                      navigator.clipboard.writeText(section.codeExample!.code);
                                      setCopiedCode(section.id);
                                      setTimeout(() => setCopiedCode(null), 1500);
                                    }
                                  }}
                                  className="ms-auto inline-flex items-center gap-1 rounded text-[11px] text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                                  aria-label={copiedCode === section.id ? t.copied : t.copyCode}
                                >
                                  {copiedCode === section.id ? (
                                    <Check className="size-3.5 text-green-400" aria-hidden="true" />
                                  ) : (
                                    <Copy className="size-3.5" aria-hidden="true" />
                                  )}
                                </button>
                              </div>
                              <pre
                                className="p-4 text-xs text-zinc-300 overflow-x-auto leading-relaxed font-mono"
                                dir="ltr"
                              >
                                {highlightCode(section.codeExample.code)}
                              </pre>
                            </div>
                          </div>
                        )}

                        {section.tips && (
                          <div className="mt-6 bg-primary/5 rounded-xl p-4 border border-primary/20">
                            <p className="text-sm font-medium text-primary mb-2 flex items-center gap-1.5">
                              <Lightbulb className="h-4 w-4" /> {t.tipsFromExperience}
                            </p>
                            {section.tips.map((tip, i) => (
                              <p
                                key={i}
                                className="text-sm text-foreground/80 mt-1 text-pretty"
                              >
                                {renderWithLinks(tip)}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                </details>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* RELATED GUIDES */}
      {relatedGuides.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-4">
          <h2 className="text-lg font-bold text-foreground mb-4 font-heebo">
            {t.relatedGuides}
          </h2>
          <div className="flex flex-wrap gap-2">
            {relatedGuides.map((g) => {
              const base = isRtl ? "" : "/en";
              const href =
                g.slug === "claude-code"
                  ? `${base}/claude-code`
                  : `${base}/guide/${g.slug}`;
              return (
                <Link
                  key={g.slug}
                  href={href}
                  className="inline-flex items-center gap-1.5 bg-card border border-border rounded-full px-3 py-1.5 text-sm text-foreground transition-[color] hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {g.agentName}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* RESOURCES */}
      <section className="bg-card/50 border-t border-border py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="wow-title wow-title--center text-2xl sm:text-3xl font-bold text-foreground text-center mb-10 font-heebo">
            {t.resources}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {guide.resources.map((resource, index) => {
              const Icon = resource.icon;
              const isExternal = resource.href.startsWith("http");
              return (
                <motion.div
                  key={resource.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="h-full"
                >
                  {/* The entrance stays on the motion wrapper and the hover/focus
                      lift on the anchor: framer writes an inline transform, so a
                      CSS hover transform on the same node would never apply. */}
                  <a
                    href={resource.href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group wow-card block h-full bg-card rounded-xl border border-border p-5"
                  >
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-3">
                      <Icon className="wow-icon h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors font-heebo">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 text-pretty">
                      {resource.description}
                    </p>
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 text-center overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h2 className="wow-title wow-title--center text-3xl font-bold text-foreground mb-4 font-heebo text-balance">
            {guide.ctaTitle}
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            {guide.ctaSub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={guide.primaryCta.href}
              target={
                guide.primaryCta.href.startsWith("http") ? "_blank" : undefined
              }
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-medium px-8 py-3.5 shadow-lg shadow-primary/20 transition-opacity duration-200 hover:opacity-90 wow-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <PrimaryIcon className="h-5 w-5" />
              {guide.primaryCta.label}
            </Link>
            {guide.secondaryCta && SecondaryIcon && (
              <Link
                href={guide.secondaryCta.href}
                target={
                  guide.secondaryCta.href.startsWith("http")
                    ? "_blank"
                    : undefined
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-muted text-foreground font-medium px-8 py-3.5 transition-colors duration-200 hover:bg-muted/80 wow-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <SecondaryIcon className="h-5 w-5" />
                {guide.secondaryCta.label}
              </Link>
            )}
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
            <span className="text-sm text-muted-foreground">{t.liked}</span>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 bg-card/60 border border-border/50 rounded-full px-4 py-2 text-sm text-muted-foreground transition-[color] hover:text-primary hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label={t.copyLink}
            >
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copied ? t.copied : t.copyLink}
            </button>
          </div>
        </div>
      </section>

      {/* GUIDE PREV/NEXT NAVIGATION */}
      <section className="border-t border-border py-10 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-4">
            {prevGuide ? (
              <Link
                href={guideHref(prevGuide.slug)}
                className="group wow-card bg-card border border-border rounded-2xl p-5 flex items-center gap-4"
              >
                <PrevArrowIcon className="h-6 w-6 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground mb-1">
                    {t.previousGuide}
                  </div>
                  <div className="font-semibold font-heebo group-hover:text-primary transition-colors text-balance">
                    {locale === "he" ? prevGuide.agentNameHe : prevGuide.agentName}
                  </div>
                </div>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {nextGuide ? (
              <Link
                href={guideHref(nextGuide.slug)}
                className={`group wow-card bg-card border border-border rounded-2xl p-5 flex items-center gap-4 ${isRtl ? "sm:flex-row-reverse sm:text-start text-end" : ""}`}
              >
                <NextArrowIcon className="h-6 w-6 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground mb-1">
                    {t.nextGuideLabel}
                  </div>
                  <div className="font-semibold font-heebo group-hover:text-primary transition-colors text-balance">
                    {locale === "he" ? nextGuide.agentNameHe : nextGuide.agentName}
                  </div>
                </div>
              </Link>
            ) : (
              <Link
                href={t.guideIndex}
                className={`group wow-card bg-card border border-border rounded-2xl p-5 flex items-center gap-4 ${isRtl ? "sm:flex-row-reverse sm:text-start text-end" : ""}`}
              >
                <LayoutGrid className="h-6 w-6 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground mb-1">
                    {t.allGuides}
                  </div>
                  <div className="font-semibold font-heebo group-hover:text-primary transition-colors">
                    {t.backToIndex}
                  </div>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* AUTHOR */}
      <section className="border-t border-border bg-card/30 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-card rounded-2xl border border-border p-8"
          >
            <Image
              src="https://avatars.githubusercontent.com/u/108827199?v=4"
              alt={t.aboutAuthor}
              width={64}
              height={64}
              className="rounded-2xl shadow-lg shadow-primary/20 shrink-0"
            />
            <div className={`flex-1 text-center ${isRtl ? "sm:text-right" : "sm:text-left"}`}>
              <h3 className="text-lg font-bold text-foreground font-heebo mb-1">
                {locale === "he" ? (
                  <>אלעד יעקובוביץ&apos;</>
                ) : (
                  <>{t.aboutAuthor}</>
                )}
              </h3>
              <p className="text-sm text-primary font-medium mb-3">
                {t.authorRole}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 text-pretty">
                {guide.authorBio}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center sm:justify-start">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  {t.contact}{" "}
                  <span aria-hidden="true">{isRtl ? "←" : "→"}</span>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {t.consultingServices}
                </Link>
                <Link
                  href={t.guideIndex}
                  className="inline-flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {t.moreGuides}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
