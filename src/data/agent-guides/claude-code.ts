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

export const claudeCodeGuide: AgentGuideData = {
  slug: "claude-code",
  agentName: "Claude Code",
  agentNameHe: "Claude Code",
  category: "agent",
  logoImage: "/images/guide-logos/claude-code-logo.png",
  tagline: "סוכן פיתוח שעובד איתכם בפרויקט",
  heroDescription:
    "מדריך מעשי להתקנה, עבודה ראשונה וחיבור כלים, עם דגש על בדיקה והרשאות.",
  badgeText: "מדריך מעשי",
  canonical: "https://fullstack-eladjak.co.il/claude-code",
  heroBgImage: "/images/guides/guide-claude-code-hero.jpg",
  stats: [
    { label: "ממשק", value: "CLI" },
    { label: "עורך", value: "IDE" },
    { label: "חיבורים", value: "MCP" },
    { label: "מיומנויות", value: "Skills" },
  ],
  paradigmTitle: "איך עובדים יחד?",
  paradigmSub: "אתם מגדירים מטרה ובודקים את התוצאה; Claude מסייע בביצוע.",
  paradigmShifts: [
    {
      before: "להכיר פרויקט",
      after: "לבקש מ-Claude לבדוק ולסכם את הקוד",
      icon: BookOpen,
    },
    {
      before: "לשנות יכולת",
      after: "לבקש שינוי ממוקד ולבדוק את ההבדלים",
      icon: Sparkles,
    },
  ],
  whoIsThisFor: [
    {
      title: "מפתחים",
      description: "חקר קוד, ביצוע שינויים והרצת בדיקות בעזרת סוכן.",
      icon: Terminal,
      color: "from-violet-500 to-purple-500",
    },
    {
      title: "לומדים",
      description: "לשאול שאלות וללמוד תוך ביצוע שינויים קטנים.",
      icon: BookOpen,
      color: "from-emerald-500 to-teal-500",
    },
  ],
  toc: [
    { id: "what-is", label: "מה זה Claude Code?" },
    { id: "install", label: "התקנה וכניסה" },
    { id: "first-steps", label: "צעדים ראשונים" },
    { id: "claude-md", label: "הוראות לפרויקט: CLAUDE.md" },
    { id: "mcp-servers", label: "חיבור כלים באמצעות MCP" },
    { id: "skills-hooks", label: "Skills ו-Hooks" },
    { id: "agents", label: "עבודה עם תת־סוכנים" },
    { id: "workflows", label: "תהליך עבודה מומלץ" },
    { id: "advanced", label: "כלים מתקדמים ובטיחות" },
    { id: "hol-guard", label: "HOL Guard" },
  ],
  sections: [
    {
      id: "what-is",
      icon: Bot,
      title: "מה זה Claude Code?",
      subtitle: "עוזר פיתוח שיכול לעבוד בתוך הפרויקט",
      description:
        "Claude Code הוא סוכן פיתוח של Anthropic שעובד עם קבצים וכלים בפרויקט. אפשר להשתמש בו בטרמינל, בעורך, באפליקציית Desktop או ברשת.",
      color: "from-violet-600 to-purple-500",
      difficulty: "beginner",
      content: [
        "Claude יכול לחפש במאגר, להציע עריכות ולהריץ פקודות בהתאם להרשאות. האחריות לבדיקת התוצאה נשארת אצלכם.",
        "הממשקים והיכולות הזמינים תלויים בחשבון ובהגדרות. ראו את [התיעוד הרשמי](https://code.claude.com/docs/en/overview).",
        "בקשו ממנו להסביר קוד, להציע שינוי, לערוך קבצים ולהריץ בדיקות. בדקו את התוצאה: גם סוכן יכול לטעות.",
      ],
      tips: ["התחילו במשימה קטנה ובדקו מה Claude שינה."],
    },
    {
      id: "install",
      icon: Zap,
      title: "התקנה וכניסה",
      subtitle: "בחרו את הממשק שמתאים לכם",
      description:
        "במחשב Mac או Linux אפשר להתקין את כלי שורת הפקודה באמצעות המתקין הרשמי. ב-Windows השתמשו בפקודת PowerShell שבתיעוד; אפשר גם להתקין תוסף לעורך או להשתמש בלשונית Code באפליקציית Claude.",
      color: "from-violet-600 to-purple-500",
      difficulty: "beginner",
      content: [
        "ב-Windows PowerShell התיעוד מציע: irm https://claude.ai/install.ps1 | iex. ב-Homebrew אפשר להתקין עם brew install --cask claude-code.",
        "פתחו טרמינל חדש והריצו claude --version כדי לוודא שההתקנה הצליחה. המתקין הרשמי מתעדכן אוטומטית; ב-Homebrew יש לעדכן ידנית.",
        "צריך חשבון ותוכנית מתאימה או גישה דרך ספק נתמך; עלות ומגבלות משתנות לפי התוכנית והשימוש. בדקו את התנאים לפני שמתחילים.",
      ],
      tips: [
        "אם הפקודה לא מזוהה, פתחו טרמינל חדש והיעזרו במדריך לפתרון תקלות התקנה.",
      ],
      codeExample: {
        label: "Mac / Linux",
        code: "curl -fsSL https://claude.ai/install.sh | bash\ncd your-project\nclaude",
      },
    },
    {
      id: "first-steps",
      icon: Rocket,
      title: "צעדים ראשונים",
      subtitle: "משאלה ראשונה לשינוי שבדקתם",
      description:
        "פתחו טרמינל בתיקיית פרויקט שאתם מכירים, הריצו claude והתחברו. בקשו תחילה: ״הסבר את מבנה הפרויקט והצע שינוי קטן, בלי לערוך עדיין קבצים״.",
      color: "from-violet-600 to-purple-500",
      difficulty: "beginner",
      content: [
        "תנו מטרה ברורה, קבצים רלוונטיים ודרך לבדוק הצלחה. למשל: ״תקן את בדיקת טופס יצירת הקשר, הרץ את הבדיקות המתאימות והסבר כשלים״.",
        "קראו את השינויים ואת פלט הפקודות. בקשו הסבר לשינויים מפתיעים ובדקו את ה-diff לפני commit.",
        "אחר כך בקשו שינוי ממוקד ובדיקה מתאימה. עיינו בשינויים ובפלט הבדיקות לפני שמירתם או פרסומם. /help מציג פקודות זמינות.",
      ],
      tips: [
        "למשימה חדשה שאינה קשורה לקודמת, השתמשו ב-/clear כדי להתחיל בהקשר נקי.",
      ],
    },
    {
      id: "claude-md",
      icon: BookOpen,
      title: "הוראות לפרויקט: CLAUDE.md",
      subtitle: "הנחיות קצרות ומועילות לפרויקט",
      description:
        "קובץ CLAUDE.md בשורש הפרויקט שומר הנחיות חוזרות כמו פקודות בדיקה, מבנה וכללי עבודה. אפשר להוסיף גם הנחיות אישיות ב-~/.claude/CLAUDE.md.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "כתבו פקודות שבאמת עובדות בפרויקט, מוסכמות חשובות וגבולות עבודה. קובץ קצר וממוקד קל יותר ליישום.",
        "הוראות הפרויקט עשויות להיות משותפות לצוות. בדקו את תוצאת /init והסירו מידע פרטי לפני commit.",
        "השתמשו ב-/init לטיוטה ראשונית, עברו עליה וקצרו אותה. אל תשמרו סיסמאות או פרטים רגישים בקובץ הפרויקט.",
      ],
      tips: ["אם אתם מתקנים את אותה טעות שוב ושוב, שקלו להוסיף הוראה ממוקדת."],
      codeExample: {
        label: "הוראות לפרויקט",
        code: "# Project notes\n- Run tests: pnpm test\n- Source code is in src/; do not edit generated/\n- Ask before adding a dependency",
      },
    },
    {
      id: "mcp-servers",
      icon: Puzzle,
      title: "חיבור כלים באמצעות MCP",
      subtitle: "חברו רק את השירותים שאתם צריכים",
      description:
        "MCP מחבר את Claude לשירותים וכלים חיצוניים, למשל GitHub או כלי בדיקות דפדפן. החיבורים תלויים בהתקנה, בהרשאות ובשירות עצמו.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "שרתים בהיקף פרויקט יכולים להישמר בקובץ .mcp.json בשורש הפרויקט. להיקפים אישיים ומקומיים יש אחסון ונראות שונים. אל תעלו פרטי הזדהות למאגר.",
        "ראו את [מדריך MCP](https://code.claude.com/docs/en/mcp) להגדרה ולדוגמאות. העניקו הרשאות מצומצמות והסירו חיבורים שאינם נחוצים.",
        "התחילו בחיבור אחד ממקור מוכר, בדקו אילו נתונים הוא מקבל ואילו פעולות הוא יכול לבצע. השתמשו ב-/mcp לבדיקת החיבורים; ראו את התיעוד להגדרת תחומי ההתקנה השונים.",
      ],
      tips: ["לאחר ההגדרה, בדקו באמצעות /mcp שהשרת מחובר."],
    },
    {
      id: "skills-hooks",
      icon: Sparkles,
      title: "Skills ו-Hooks",
      subtitle: "הוראות חוזרות ופעולות אוטומטיות",
      description:
        "Skill הוא אוסף הוראות למשימה חוזרת, לרוב בקובץ SKILL.md בתוך תיקיית skill. Hooks מפעילים פקודות בתגובה לאירועים כמו שימוש בכלים.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "מיומנויות לפרויקט נשמרות תחת .claude/skills/<name>/SKILL.md; מיומנויות אישיות יכולות להישמר תחת ~/.claude/skills/. אפשר להפעיל מיומנות גם באמצעות שמה כפקודת סלאש.",
        "Hooks מפעילים פקודות אוטומטית לאחר הגדרתם. בדקו פקודה חדשה והרשאותיה בפרויקט ניסיוני. ראו [Skills](https://code.claude.com/docs/en/skills) ו-[Hooks](https://code.claude.com/docs/en/hooks).",
        "בדקו קוד והוראות של תוספים ו-hooks לפני התקנתם: הם עשויים להריץ קוד מקומי. אפשר לעיין באוסף הפתוח שלי ולבחור רק מה שנחוץ.",
      ],
      tips: [
        "התחילו במיומנות אחת שאתם מבינים והוסיפו hooks רק כשיש צורך באוטומציה.",
      ],
      codeExample: {
        label: "Skill: .claude/skills/release-notes/SKILL.md",
        code: "---\nname: release-notes\ndescription: Write release notes when asked for a changelog.\n---\nReview the changes and group them into Added, Fixed, and Changed.",
      },
    },
    {
      id: "agents",
      icon: Users,
      title: "עבודה עם תת־סוכנים",
      subtitle: "העבירו משימה ממוקדת ובדקו את התוצאה",
      description:
        "תת־סוכן מקבל משימה ממוקדת והקשר נפרד, ומחזיר תוצאה לשיחה הראשית. אפשר להשתמש בו למשל לחיפוש או לבדיקת קוד.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "לדוגמה, בקשו: ״השתמש בתת־סוכן כדי לבדוק את שינויי ההתחברות ולהחזיר ממצאים עם הפניות לקבצים״.",
        "הפקודה /agents מאפשרת לעיין בסוכנים ולהגדירם. אל תניחו שסוכן מותאם או פקודה של תוסף מותקנים כברירת מחדל.",
        "עבודה מקבילה עשויה לצרוך יותר שימוש. בדקו את ממצאי הסוכנים ואת השינויים; חלוקת עבודה אינה מבטיחה איכות או עצמאות מלאה.",
      ],
      tips: ["בקשו מסוקר לדווח עם הפניות לקבצים בלי לערוך אותם."],
      codeExample: {
        label: "בקשה לדוגמה",
        code: "השתמש בתת־סוכן לסקירת השינויים שלי. דווח על באגים אפשריים עם הפניות לקבצים, בלי לערוך אותם.",
      },
    },
    {
      id: "workflows",
      icon: Rocket,
      title: "תהליך עבודה מומלץ",
      subtitle: "מתכננים, מבצעים, בודקים וסוקרים",
      description:
        "הגדירו מטרה ותנאי הצלחה, בקשו תוכנית לשינוי מורכב, ואז בצעו צעד קטן בכל פעם. בקשו בדיקות שמתאימות לסיכון ועיינו בתוצאה.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "לתיקון תקלה: תארו מה קורה ומה אמור לקרות, שחזרו את הבעיה, מצאו את הגורם, בצעו תיקון קטן והריצו בדיקה מתאימה.",
        "לפיתוח יכולת: הגדירו תוצאה רצויה, בקשו תוכנית, התקדמו בשלבים ובדקו את ההתנהגות ואת שינויי הקוד.",
        "לפני פרסום, בדקו בעצמכם את הממשק, הבדיקות וההרשאות. שמרו סודות מחוץ לקוד ואל תתנו לסוכן גישה רחבה יותר מהנחוץ.",
      ],
      tips: ["רשמו את פקודות הבדיקה כדי שאדם נוסף יוכל לחזור עליהן."],
    },
    {
      id: "advanced",
      icon: Terminal,
      title: "כלים מתקדמים ובטיחות",
      subtitle: "ניהול הקשר והבנת הרשאות",
      description:
        "Plan Mode מתאים לבחינת כיוון לפני ביצוע; /compact מסכם הקשר בשיחה ארוכה. Git worktrees יכולים להפריד עבודה בענפים שונים, אך עדיין דורשים תיאום ובדיקת מיזוג.",
      color: "from-violet-600 to-purple-500",
      difficulty: "intermediate",
      content: [
        "השתמשו ב-/doctor לאבחון התקנה וב-/mcp לבדיקת חיבורים. /help מציג פקודות הזמינות אצלכם.",
        "Worktree נותן תיקיית עבודה וענף נפרדים, אבל משאבים משותפים והמיזוג בהמשך עדיין עלולים להתנגש.",
        "מצבי הרשאות והגדרות משתנים: בדקו את המצב הפעיל ואת בקשות האישור. Sandbox מצמצם גישה אך אינו מבטל את הצורך בביקורת. הימנעו מעקיפת הרשאות גורפת, ובדקו פקודות לפני אישורן.",
      ],
      tips: ["לפני מתן גישה, בדקו את /permissions ואת מצב ההרשאות הפעיל."],
    },
    {
      id: "hol-guard",
      title: "HOL Guard: בודקים שכבת הגנה נוספת",
      subtitle: "ניסוי בתיקיית תרגול",
      description:
        "HOL Guard יכול לעצור פעולה של Claude Code לפני הביצוע ולבקש בדיקה. כדאי לנסות אותו בתיקיית תרגול עם קבצים מדומים.",
      color: "from-teal-600 to-cyan-600",
      difficulty: "intermediate",
      content: [
        "בבדיקה מבודדת של גרסה 3.61.0, כל עשר הבקשות שסימנו כמסוכנות נעצרו. שתיים נחסמו ושמונה המתינו לבדיקה או לאישור. גם ארבע מתוך עשר בקשות שגרה נעצרו לבדיקה.",
        "בניסוי דרך Claude Code, קריאה של קובץ רגיל הצליחה. קריאה של קובץ סודות מדומה דרשה אישור. נסו את שתי הפעולות עם קובצי דוגמה ובדקו אם ההסבר שמופיע מאפשר לכם להחליט מה לאשר.",
        "הבדיקה כיסתה עשרים בקשות מדומות. התגלתה התראת אבטחה ברכיב נלווה, והשפעתה על הכלי טרם התבררה. השאירו את ההרשאות הרגילות של הפרויקט פעילות.",
      ],
      icon: ShieldCheck,
    },
  ],
  resources: [
    {
      title: "HOL Guard",
      description: "מדריך ההתחלה לגרסה שנבדקה",
      href: "https://github.com/hashgraph-online/hol-guard/blob/v3.61.0/docs/guard/get-started.md",
      icon: ShieldCheck,
    },
    {
      title: "פתרון תקלות התקנה",
      description: "המדריך הרשמי של Anthropic לפתרון תקלות.",
      href: "https://code.claude.com/docs/en/troubleshooting",
      icon: BookOpen,
    },
    {
      title: "הרשאות",
      description: "התיעוד הרשמי של Anthropic.",
      href: "https://code.claude.com/docs/en/permissions",
      icon: BookOpen,
    },
    {
      title: "Hooks",
      description: "התיעוד הרשמי של Anthropic.",
      href: "https://code.claude.com/docs/en/hooks",
      icon: BookOpen,
    },
    {
      title: "זיכרון ו-CLAUDE.md",
      description: "התיעוד הרשמי של Anthropic.",
      href: "https://code.claude.com/docs/en/memory",
      icon: BookOpen,
    },
    {
      title: "⭐ אוסף הסקילים שלי ל-Claude Code (חינם!)",
      description:
        "אוסף מיומנויות ותוספים לשימוש חוזר. קראו את ההוראות לפני ההתקנה.",
      href: "https://github.com/eladjak/claude-skills",
      icon: Rocket,
    },
    {
      title: "🇮🇱 Israeli Skills Library, סקילים ישראליים",
      description: "אוסף מיומנויות בנושאים ישראליים.",
      href: "https://agentskills.co.il",
      icon: Star,
    },
    {
      title: "מדריך Claude Code בעברית, Tom Hagiladi",
      description: "מדריך קהילתי בעברית ל-Claude Code.",
      href: "https://claude.tomhagiladi.com/",
      icon: BookOpen,
    },
    {
      title: "Claude Code Docs (Anthropic)",
      description: "התיעוד הרשמי של Anthropic להתקנה ולתכונות.",
      href: "https://code.claude.com/docs/en/overview",
      icon: BookOpen,
    },
    {
      title: "oh-my-claudecode (OMC)",
      description: "תוסף קהילתי לתיאום עבודה ב-Claude Code.",
      href: "https://github.com/Yeachan-Heo/oh-my-claudecode",
      icon: Users,
    },
  ],
  ctaTitle: "מוכנים להתחיל?",
  ctaSub: "התקינו את Claude Code ובחרו כלים שמתאימים לכם.",
  primaryCta: {
    label: "התיעוד הרשמי",
    href: "https://code.claude.com/docs/en/overview",
    icon: Rocket,
  },
  secondaryCta: {
    label: "אוסף ה-Skills",
    href: "https://github.com/eladjak/claude-skills",
    icon: Sparkles,
  },
  authorBio: "מדריך מאת אלעד, המבוסס על שימוש מעשי ב-Claude Code.",
};
