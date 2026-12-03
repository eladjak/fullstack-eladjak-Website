import {
  Bot,
  BookOpen,
  ShieldCheck,
  Puzzle,
  Rocket,
  Sparkles,
  Terminal,
  Users,
  Zap,
  Star,
} from "lucide-react";
import type { AgentGuideData } from "@/components/agent-guide/types";

export const claudeCodeGuideEn: AgentGuideData = {
  slug: "claude-code",
  agentName: "Claude Code",
  agentNameHe: "Claude Code",
  category: "agent",
  logoImage: "/images/guide-logos/claude-code-logo.png",
  tagline: "A coding agent that works with you in your project",
  heroDescription:
    "A practical guide to installation, your first task, connected tools, and reviewing permissions.",
  badgeText: "Practical guide",
  canonical: "https://fullstack-eladjak.co.il/en/claude-code",
  heroBgImage: "/images/guides/guide-claude-code-hero.jpg",
  stats: [
    { label: "Interface", value: "CLI" },
    { label: "Editor", value: "IDE" },
    { label: "Extensions", value: "MCP" },
    { label: "Instructions", value: "Skills" },
  ],
  paradigmTitle: "How does it work?",
  paradigmSub:
    "You set the goal and review the result; Claude helps carry out the work.",
  paradigmShifts: [
    {
      before: "Explain a codebase",
      after: "Ask Claude to inspect and summarize it",
      icon: BookOpen,
    },
    {
      before: "Change a feature",
      after: "Request a focused change and review the diff",
      icon: Sparkles,
    },
  ],
  whoIsThisFor: [
    {
      title: "Developers",
      description:
        "Explore code, implement changes, and run checks with an assistant.",
      icon: Terminal,
      color: "from-violet-500 to-purple-500",
    },
    {
      title: "Learners",
      description: "Ask questions and learn by making small changes.",
      icon: BookOpen,
      color: "from-emerald-500 to-teal-500",
    },
  ],
  toc: [
    { id: "what-is", label: "What is Claude Code?" },
    { id: "install", label: "Install and sign in" },
    { id: "first-steps", label: "First steps" },
    { id: "claude-md", label: "Project instructions: CLAUDE.md" },
    { id: "mcp-servers", label: "Connect tools with MCP" },
    { id: "skills-hooks", label: "Skills and hooks" },
    { id: "agents", label: "Working with subagents" },
    { id: "workflows", label: "A practical workflow" },
    { id: "advanced", label: "Advanced tools and safety" },
    { id: "hol-guard", label: "HOL Guard" },
  ],
  sections: [
    {
      id: "what-is",
      icon: Bot,
      title: "What is Claude Code?",
      subtitle: "A coding assistant that can work in your project",
      description:
        "Claude Code is Anthropic’s coding agent, which works with project files and tools. Use it in a terminal, editor, Desktop app, or on the web.",
      color: "from-violet-600 to-purple-500",
      difficulty: "beginner",
      content: [
        "Claude can search a repository, propose edits and run shell commands when permissions allow. Results still need human review.",
        "Available interfaces and capabilities depend on your account and setup. See [the overview](https://code.claude.com/docs/en/overview).",
        "Ask it to explain code, suggest a change, edit files, and run checks. Review the result: an agent can make mistakes.",
      ],
      tips: ["Start with a small task and inspect what Claude changes."],
    },
    {
      id: "install",
      icon: Zap,
      title: "Install and sign in",
      subtitle: "Choose the interface that fits your workflow",
      description:
        "On Mac or Linux, install the CLI with the official native installer. On Windows, use the PowerShell command in the documentation; you can also install an editor extension or use the Code tab in the Claude Desktop app.",
      color: "from-violet-600 to-purple-500",
      difficulty: "beginner",
      content: [
        "For Windows PowerShell, Anthropic documents: irm https://claude.ai/install.ps1 | iex. For Homebrew: brew install --cask claude-code.",
        "Open a new terminal and run claude --version to confirm installation. The native installer updates automatically; Homebrew requires a manual upgrade.",
        "You need an account and eligible plan or access through a supported provider. Costs and limits vary by plan and usage; check the current terms first.",
      ],
      tips: [
        "If the command is not found, open a new terminal and consult the installation troubleshooting guide.",
      ],
      codeExample: {
        label: "Mac / Linux",
        code: "curl -fsSL https://claude.ai/install.sh | bash\ncd your-project\nclaude",
      },
    },
    {
      id: "first-steps",
      icon: Rocket,
      title: "First steps",
      subtitle: "From an initial question to a reviewed change",
      description:
        "Open a terminal in a project you know, run claude, and sign in. First ask: “Explain the project structure and suggest a small change without editing files yet.”",
      color: "from-violet-600 to-purple-500",
      difficulty: "beginner",
      content: [
        "Give a concrete goal, relevant files and how to verify success. Example: “Fix the contact form validation and run the relevant tests; explain any failures.”",
        "Read the proposed changes and command output. Ask Claude to explain unexpected edits, and use your version-control diff before committing.",
        "Then request a focused change and an appropriate check. Review the diff and test output before saving or publishing. /help lists available commands.",
      ],
      tips: [
        "Use /clear when starting an unrelated task to give it a fresh context.",
      ],
    },
    {
      id: "claude-md",
      icon: BookOpen,
      title: "Project instructions: CLAUDE.md",
      subtitle: "Give Claude useful, concise project context",
      description:
        "A CLAUDE.md file at the project root holds recurring instructions, such as test commands, structure, and working rules. You can also add personal instructions in ~/.claude/CLAUDE.md.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "Include commands that actually work in this repository, important conventions and boundaries; keep the file short enough to follow.",
        "Project instructions may be shared with collaborators. Review /init output for accuracy and remove private data before committing.",
        "Use /init to draft a starting file, then review and shorten it. Do not put passwords or sensitive information in a project file.",
      ],
      tips: [
        "When you correct the same mistake repeatedly, consider adding one precise instruction.",
      ],
      codeExample: {
        label: "Project instructions",
        code: "# Project notes\n- Run tests: pnpm test\n- Source code is in src/; do not edit generated/\n- Ask before adding a dependency",
      },
    },
    {
      id: "mcp-servers",
      icon: Puzzle,
      title: "Connect tools with MCP",
      subtitle: "Connect only the services you need",
      description:
        "MCP connects Claude to external services and tools, such as GitHub or browser testing tools. Capabilities depend on the installation, permissions, and service.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "Project-scoped servers can be shared in .mcp.json at the project root; user and local scopes have different storage and visibility. Do not commit credentials.",
        "For setup and examples see [MCP documentation](https://code.claude.com/docs/en/mcp). Prefer least-privilege credentials and remove unused connections.",
        "Start with one trusted connection. Review what data it can access and what actions it can take. Use /mcp to check connections and see the documentation for configuration scopes.",
      ],
      tips: ["Check /mcp after setup to confirm the server is connected."],
    },
    {
      id: "skills-hooks",
      icon: Sparkles,
      title: "Skills and hooks",
      subtitle: "Reuse instructions and automate selected actions",
      description:
        "A skill packages instructions for a repeatable task, typically in a SKILL.md file inside a skill directory. Hooks run commands in response to events such as tool use.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "Project skills live under .claude/skills/<name>/SKILL.md; personal skills can live under ~/.claude/skills/. A skill can also be invoked by its name as a slash command.",
        "Hooks execute automatically when configured. Test a new hook on a disposable project and check its command and permissions first. See [skills](https://code.claude.com/docs/en/skills) and [hooks](https://code.claude.com/docs/en/hooks).",
        "Review third-party plugin instructions and hooks before installing them: they may execute local code. Explore my open collection and choose only what you need.",
      ],
      tips: [
        "Start with one skill you understand and add hooks only when you need automation.",
      ],
      codeExample: {
        label: "Skill: .claude/skills/release-notes/SKILL.md",
        code: "---\nname: release-notes\ndescription: Write release notes when asked for a changelog.\n---\nReview the changes and group them into Added, Fixed, and Changed.",
      },
    },
    {
      id: "agents",
      icon: Users,
      title: "Working with subagents",
      subtitle: "Delegate a focused task and review its result",
      description:
        "A subagent takes a focused task in a separate context and returns its result to the main conversation. For example, use one to investigate or review code.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "Ask for a narrowly scoped review, for example: “Use a subagent to inspect the authentication changes and report concerns with file references.”",
        "Use /agents to inspect or configure available agents. Do not assume a custom agent or third-party slash command is installed by default.",
        "Parallel work can consume more usage. Review agent findings and changes; delegation does not guarantee quality or full autonomy.",
      ],
      tips: [
        "Ask a reviewer to report file references and avoid editing files.",
      ],
      codeExample: {
        label: "Example request",
        code: "Use a subagent to review my changes. Report potential bugs with file references; do not edit files.",
      },
    },
    {
      id: "workflows",
      icon: Rocket,
      title: "A practical workflow",
      subtitle: "Plan, implement, check, and review",
      description:
        "Define the goal and acceptance checks, ask for a plan for complex changes, then work in small steps. Request checks suited to the risk and inspect the result.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "For a bug: describe the observed and expected behavior, reproduce it, identify the cause, make a small fix, and run a relevant regression check.",
        "For a feature: agree on the outcome, ask for a plan, implement in steps, and review both the visible behavior and the diff.",
        "Before publishing, review the interface, tests, and permissions yourself. Keep secrets out of code and grant only the access needed.",
      ],
      tips: [
        "Record the commands you used to verify the result so another person can repeat them.",
      ],
    },
    {
      id: "advanced",
      icon: Terminal,
      title: "Advanced tools and safety",
      subtitle: "Manage context and understand permissions",
      description:
        "Plan Mode helps explore an approach before execution; /compact summarizes context in a long session. Git worktrees can separate work on branches, but still require coordination and merge review.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "Use /doctor to diagnose setup issues and /mcp to inspect connections. Use /help for commands available in your installation.",
        "A worktree gives a separate working directory and branch, but shared resources and later merges can still conflict.",
        "Permission modes and settings vary: check the active mode and approval prompts. Sandboxing reduces access but does not replace review. Avoid blanket permission bypasses and inspect commands before approving them.",
      ],
      tips: [
        "Check /permissions and your active permission mode before granting access.",
      ],
    },
    {
      id: "hol-guard",
      title: "Try an extra permission check with HOL Guard",
      subtitle: "An experiment in a practice project",
      description:
        "HOL Guard can pause a Claude Code action before it runs and request review. Try it in a practice folder with dummy files.",
      color: "from-teal-600 to-cyan-600",
      difficulty: "intermediate",
      content: [
        "In an isolated test of version 3.61.0, all ten requests we had marked as risky were intercepted. Two were blocked and eight held for review or approval. Four of ten routine requests were also held for review.",
        "In a separate Claude Code session, a normal file could be read and a dummy secrets file triggered an approval request. Try both with sample files and judge whether the explanation gives you enough information to decide.",
        "The test covered twenty simulated requests. A security advisory affected a bundled dependency and its impact on the tool remains unresolved. Keep the project’s existing permission controls in place.",
      ],
      icon: ShieldCheck,
    },
  ],
  resources: [
    {
      title: "HOL Guard",
      description: "Getting started with the tested version",
      href: "https://github.com/hashgraph-online/hol-guard/blob/v3.61.0/docs/guard/get-started.md",
      icon: ShieldCheck,
    },
    {
      title: "Installation troubleshooting",
      description: "Official Anthropic troubleshooting guide.",
      href: "https://code.claude.com/docs/en/troubleshooting",
      icon: BookOpen,
    },
    {
      title: "Permissions",
      description: "Official Anthropic documentation.",
      href: "https://code.claude.com/docs/en/permissions",
      icon: BookOpen,
    },
    {
      title: "Hooks",
      description: "Official Anthropic documentation.",
      href: "https://code.claude.com/docs/en/hooks",
      icon: BookOpen,
    },
    {
      title: "Memory and CLAUDE.md",
      description: "Official Anthropic documentation.",
      href: "https://code.claude.com/docs/en/memory",
      icon: BookOpen,
    },
    {
      title: "⭐ My Claude Code skills collection (free!)",
      description:
        "A collection of reusable skills and plugins. Review instructions before installing.",
      href: "https://github.com/eladjak/claude-skills",
      icon: Rocket,
    },
    {
      title: "🇮🇱 Israeli Skills Library — Israel-focused skills",
      description: "A collection of Israel-focused skills.",
      href: "https://agentskills.co.il",
      icon: Star,
    },
    {
      title: "Claude Code guide in Hebrew — Tom Hagiladi",
      description: "A Hebrew-language community guide to Claude Code.",
      href: "https://claude.tomhagiladi.com/",
      icon: BookOpen,
    },
    {
      title: "Claude Code Docs (Anthropic)",
      description:
        "Anthropic’s official installation and feature documentation.",
      href: "https://code.claude.com/docs/en/overview",
      icon: BookOpen,
    },
    {
      title: "oh-my-claudecode (OMC)",
      description: "Community orchestration plugin for Claude Code.",
      href: "https://github.com/Yeachan-Heo/oh-my-claudecode",
      icon: Users,
    },
  ],
  ctaTitle: "Ready to start?",
  ctaSub: "Install Claude Code and choose the tools that fit your work.",
  primaryCta: {
    label: "Official documentation",
    href: "https://code.claude.com/docs/en/overview",
    icon: Rocket,
  },
  secondaryCta: {
    label: "Skills collection",
    href: "https://github.com/eladjak/claude-skills",
    icon: Sparkles,
  },
  authorBio: "A guide by Elad, based on practical use of Claude Code.",
};
