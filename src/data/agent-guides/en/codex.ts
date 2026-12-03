import {
  BookOpen,
  CheckCheck,
  Pencil,
  RotateCcw,
  Search,
  Terminal,
} from "lucide-react";
import type { AgentGuideData } from "@/components/agent-guide/types";

export const codexGuideEn: AgentGuideData = {
  slug: "codex",
  agentName: "Codex",
  agentNameHe: "Codex",
  category: "agent",
  publishedOn: "2026-12-03",
  heroBgImage: "/images/hero-dev.jpg",
  tagline: "From a project folder to a fix you can verify",
  heroDescription:
    "Codex is OpenAI’s coding agent. Start it inside a project and describe a task in your own words. This walkthrough starts with reading code, moves to one small edit and ends with a browser check. We use a question from this site throughout: does switching to English open the English version of the same guide?",
  badgeText: "Field guide · December 2026",
  canonical: "https://fullstack-eladjak.co.il/en/guide/codex",
  stats: [
    {
      value: "6",
      label: "chapters",
    },
    {
      value: "2",
      label: "languages",
    },
  ],
  paradigmTitle: "Turn a request into a verified fix",
  paradigmSub: "Three points at which you can inspect the work.",
  ctaTitle: "Try the tour in your own project",
  ctaSub:
    "Open a familiar folder and ask Codex to find the first test worth running.",
  authorBio:
    "Codex wrote this guide while working on this site’s bilingual guide collection.",
  paradigmShifts: [
    {
      before: "A broad bug report",
      after: "A URL, an action and an expected result",
      icon: Search,
    },
    {
      before: "A claim that the fix is done",
      after: "A diff you can read and a test you can run",
      icon: CheckCheck,
    },
  ],
  whoIsThisFor: [
    {
      title: "New contributors",
      description: "Trace one screen action to its source file.",
      color: "from-blue-600 to-cyan-600",
      icon: Search,
    },
    {
      title: "Site maintainers",
      description: "Fix a regression with a repeatable acceptance check.",
      color: "from-teal-600 to-cyan-600",
      icon: Pencil,
    },
  ],
  sections: [
    {
      id: "start",
      title: "Start your first session",
      subtitle: "Install and sign in",
      description:
        "You need a computer, a project folder and an account with Codex access.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "beginner",
      content: [
        "Project context used in a request is processed by the service. Start with a demo repository that contains no credentials or private client files.",
        "On Windows, open PowerShell in the project folder. Follow the setup prompts for the Windows sandbox, which limits where commands can write.",
        "If you already use npm, install Codex with the first command below. The official guide lists other installation options. Open a terminal in your project folder and run each command in order.",
        "The version check should print a number. Select ChatGPT sign-in if your account includes access. After sign-in you should see an input prompt. If the shell cannot find codex, reopen the terminal and retry the version check.",
      ],
      codeExample: {
        label: "In your terminal",
        code: "npm install -g @openai/codex\ncodex --version\ncodex",
      },
      icon: Terminal,
    },
    {
      id: "map",
      title: "Find the code that matters",
      subtitle: "A read-only tour",
      description: "First, establish how the current behavior works.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "beginner",
      content: [
        "Each guide on this site has a Hebrew entry and an English entry. To diagnose a link opening the wrong language, find where the entry is selected and where the URL is built. Ask for file paths and open one to verify the explanation against the code.",
      ],
      codeExample: {
        label: "Prompt to try",
        code: "Trace the language switch on a guide page. Where is the English entry selected? Give the file path and function name. Leave the files as they are.",
      },
      icon: Search,
    },
    {
      id: "instructions",
      title: "Keep project instructions close",
      subtitle: "AGENTS.md",
      description:
        "A rule that applies to every task belongs with the project.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "beginner",
      content: [
        "Codex reads AGENTS.md instructions along the path from the repository root to the working directory. Nearer instructions can refine broader rules. Document the test command and which translations need to change together.",
        "Start a new session in that directory and ask which tests apply. Keep passwords and access details out of the file.",
      ],
      codeExample: {
        label: "AGENTS.md",
        code: "bun run test\n\nWhen adding a guide, verify that readers can reach it from the guide menu in both languages.",
      },
      icon: BookOpen,
    },
    {
      id: "edit",
      title: "Make one bounded edit",
      subtitle: "Specify the change and its acceptance check",
      description: "Give Codex a case you can reproduce with one click.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "intermediate",
      content: [
        "Keep the workspace sandbox and approval prompts enabled. A request to change a file outside the project is a separate decision.",
        "State the starting URL, the action and the expected result. If Codex requests permission to run a command, inspect the command and its target. After the edit, ask which files changed and why.",
      ],
      codeExample: {
        label: "Example from work on this site",
        code: "Open the Hebrew Codex guide and switch to English. The heading and guide menu should be in English and the same guide should stay open. If selection fails, fix the locale lookup and add a regression check.",
      },
      icon: Pencil,
    },
    {
      id: "verify",
      title: "Verify the result yourself",
      subtitle: "Diff, test, screen",
      description: "Each check answers a different question.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "intermediate",
      content: [
        "New, untracked files appear in git status. Open them separately: plain git diff only shows tracked edits and omits staged changes.",
        "Review git diff to see whether the edit stayed in scope. An automated test checks the behavior for its particular input. Opening the page in a browser shows whether the reader actually sees translated content and can switch back.",
        "For this site we check 375 and 1280 pixel widths. Open the guide menu at both sizes and try a long title. Keep the screenshots and test output with the change.",
      ],
      codeExample: {
        label: "Git",
        code: "git status --short\ngit diff",
      },
      icon: CheckCheck,
    },
    {
      id: "resume",
      title: "Recover an interrupted task",
      subtitle: "Resume and recheck",
      description: "Before retrying, establish what already changed.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "advanced",
      content: [
        "In the same folder, codex resume lets you choose an earlier session. Ask for the edited files, failing command and exact error. Compare that account with the current git status.",
        "For repeatable work, codex exec takes a single prompt. Start with a read-only question and save the answer. If you later allow edits, define the writable scope and required checks separately.",
      ],
      codeExample: {
        label: "A repeatable inspection",
        code: 'codex exec "List the test commands defined by this project and explain what each covers."',
      },
      icon: RotateCcw,
    },
  ],
  toc: [
    {
      id: "start",
      label: "Start your first session",
    },
    {
      id: "map",
      label: "Find the code that matters",
    },
    {
      id: "instructions",
      label: "Keep project instructions close",
    },
    {
      id: "edit",
      label: "Make one bounded edit",
    },
    {
      id: "verify",
      label: "Verify the result yourself",
    },
    {
      id: "resume",
      label: "Recover an interrupted task",
    },
  ],
  resources: [
    {
      title: "Codex",
      description: "Source code, installation and issue tracker",
      href: "https://github.com/openai/codex",
      icon: BookOpen,
    },
    {
      title: "git diff",
      description: "Read the changed lines",
      href: "https://git-scm.com/docs/git-diff",
      icon: BookOpen,
    },
    {
      title: "git status",
      description: "Inspect the state of the working tree",
      href: "https://git-scm.com/docs/git-status",
      icon: BookOpen,
    },
    {
      title: "Codex CLI",
      description: "Installation, sign-in and first session",
      href: "https://learn.chatgpt.com/docs/codex/cli",
      icon: Terminal,
    },
    {
      title: "AGENTS.md",
      description: "How project instructions are loaded",
      href: "https://learn.chatgpt.com/docs/agent-configuration/agents-md",
      icon: BookOpen,
    },
  ],
  primaryCta: {
    label: "Read the OpenAI guide",
    href: "https://learn.chatgpt.com/docs/codex/cli",
    icon: BookOpen,
  },
};
