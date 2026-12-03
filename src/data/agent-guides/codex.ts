import {
  BookOpen,
  CheckCheck,
  Pencil,
  RotateCcw,
  Search,
  Terminal,
} from "lucide-react";
import type { AgentGuideData } from "@/components/agent-guide/types";

export const codexGuide: AgentGuideData = {
  slug: "codex",
  agentName: "Codex",
  agentNameHe: "Codex",
  category: "agent",
  publishedOn: "2026-12-03",
  heroBgImage: "/images/hero-dev.jpg",
  tagline: "מתיקיית הפרויקט עד לתיקון שאפשר לבדוק",
  heroDescription:
    "Codex הוא כלי הפיתוח של OpenAI. פותחים אותו בתיקיית הפרויקט ונותנים לו משימה בשפה רגילה. נתחיל בבקשה לקרוא קוד, נתקן תקלה אחת ונבדוק בדפדפן מה השתנה. הדוגמה לאורך המדריך לקוחה מהעבודה על האתר הזה: איך מוודאים שמדריך בעברית נפתח באנגלית אחרי החלפת שפה?",
  badgeText: "מדריך מעשי · דצמבר 2026",
  canonical: "https://fullstack-eladjak.co.il/guide/codex",
  stats: [
    {
      value: "6",
      label: "פרקים",
    },
    {
      value: "2",
      label: "שפות",
    },
  ],
  paradigmTitle: "איך בקשה הופכת לתיקון",
  paradigmSub: "שלוש נקודות שבהן אפשר לבדוק את העבודה.",
  ctaTitle: "נסו את הסיור על פרויקט שלכם",
  ctaSub: "פתחו תיקייה מוכרת ובקשו מקודקס למצוא את הבדיקה הראשונה שכדאי להריץ.",
  authorBio:
    "Codex כתב את המדריך מתוך העבודה על מדריכי האתר, שבה כל גרסה נבדקת בעברית ובאנגלית.",
  paradigmShifts: [
    {
      before: "תיאור כללי של התקלה",
      after: "כתובת, לחיצה ותוצאה צפויה",
      icon: Search,
    },
    {
      before: "הודעה שהתיקון הסתיים",
      after: "שינוי שאפשר לקרוא ובדיקה שאפשר להריץ",
      icon: CheckCheck,
    },
  ],
  whoIsThisFor: [
    {
      title: "למי שפותח פרויקט בפעם הראשונה",
      description: "מצאו את הקובץ שמטפל בפעולה אחת במסך.",
      color: "from-blue-600 to-cyan-600",
      icon: Search,
    },
    {
      title: "למי שמתחזק אתר קיים",
      description: "תקנו תקלה עם תנאי סיום ברור ובדיקה חוזרת.",
      color: "from-teal-600 to-cyan-600",
      icon: Pencil,
    },
  ],
  sections: [
    {
      id: "start",
      title: "פותחים שיחה ראשונה",
      subtitle: "התקנה וכניסה לחשבון",
      description: "צריך מחשב, תיקיית פרויקט וגישה לחשבון שתומך ב־Codex.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "beginner",
      content: [
        "המידע מהפרויקט שנכלל בבקשה מעובד בשירות של OpenAI. לתרגול ראשון בחרו תיקיית דוגמה בלי סיסמאות או קבצים פרטיים של לקוחות.",
        "ב־Windows פתחו את PowerShell בתיקיית הפרויקט. עקבו אחרי ההנחיות להגדרת סביבת העבודה המבודדת, שקובעת באילו מקומות הפקודות יכולות לשנות קבצים.",
        "אם npm כבר מותקן במחשב, אפשר להתקין בעזרתו את Codex. אפשרויות התקנה נוספות מופיעות בתיעוד הרשמי בסוף המדריך. פתחו חלון פקודות בתוך תיקיית הפרויקט והריצו את הפקודות לפי הסדר.",
        "בדיקת הגרסה אמורה להציג מספר. בחרו בכניסה עם ChatGPT אם החשבון שלכם כולל גישה. אחרי הכניסה תופיע שורה להזנת בקשה. אם המחשב לא מזהה את הפקודה, פתחו חלון פקודות חדש ובדקו שוב.",
      ],
      codeExample: {
        label: "בחלון הפקודות",
        code: "npm install -g @openai/codex\ncodex --version\ncodex",
      },
      icon: Terminal,
    },
    {
      id: "map",
      title: "מוצאים את הקוד הנכון",
      subtitle: "סיור בקריאה בלבד",
      description: "קודם מבררים איך ההתנהגות הקיימת עובדת.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "beginner",
      content: [
        "באתר הזה לכל מדריך יש רשומה בעברית ורשומה באנגלית. כדי לאבחן קישור שפותח את השפה הלא נכונה, צריך לדעת מי בוחר את הרשומה ומי בונה את הכתובת. בקשו תשובה עם נתיבי קבצים, ופתחו אחד מהם כדי לוודא שההסבר תואם לקוד.",
      ],
      codeExample: {
        label: "בקשה שאפשר להדביק",
        code: "עקוב אחרי החלפת שפה מעמוד מדריך. איפה נבחר המדריך באנגלית? הצג את נתיב הקובץ ואת שם הפונקציה. השאר את הקבצים כפי שהם.",
      },
      icon: Search,
    },
    {
      id: "instructions",
      title: "שומרים את כללי הפרויקט",
      subtitle: "AGENTS.md",
      description: "הוראה שחוזרת בכל משימה שייכת לתיקייה שבה עובדים.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "beginner",
      content: [
        "Codex קורא קובצי AGENTS.md לאורך הנתיב מהשורש של המאגר לתיקיית העבודה. הוראות קרובות יותר לתיקייה יכולות לדייק את ההוראות הכלליות. כתבו בקובץ איך מריצים את הבדיקות ואילו תרגומים צריכים להתעדכן יחד.",
        "כדי לבדוק שההוראה נקלטה, התחילו שיחה חדשה מתוך התיקייה ושאלו אילו בדיקות צריך להריץ. שמרו סיסמאות ופרטי גישה מחוץ לקובץ.",
      ],
      codeExample: {
        label: "AGENTS.md",
        code: "bun run test\n\nכשמוסיפים מדריך, בדקו שפותחים אותו מתפריט המדריכים בשתי השפות.",
      },
      icon: BookOpen,
    },
    {
      id: "edit",
      title: "מגדירים תיקון קטן",
      subtitle: "מה צריך להשתנות ומתי סיימנו",
      description: "תנו לקודקס מקרה שאפשר לשחזר בעזרת לחיצה אחת.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "intermediate",
      content: [
        "השאירו את ההגבלה לתיקיית העבודה ואת בקשות האישור פעילות. בקשה לשנות קובץ מחוץ לפרויקט מצריכה החלטה נפרדת.",
        "רשמו את כתובת ההתחלה, הפעולה והתוצאה הצפויה. אם מתבקשת הרשאה להריץ פקודה, קראו מה היא עושה ולאיזה נתיב היא ניגשת. אחרי העריכה בקשו לראות אילו קבצים השתנו ולמה.",
      ],
      codeExample: {
        label: "דוגמה מהעבודה על האתר",
        code: "פתח את מדריך Codex בעברית ועבור לאנגלית. הכותרת והתפריט צריכים לעבור לאנגלית והמדריך צריך להישאר פתוח. אם הבחירה שגויה, תקן את בחירת השפה והוסף בדיקה שתתפוס את התקלה.",
      },
      icon: Pencil,
    },
    {
      id: "verify",
      title: "בודקים את התוצאה בעצמנו",
      subtitle: "שינוי בקוד, בדיקה ומסך",
      description: "כל אחת משלוש הבדיקות עונה על שאלה אחרת.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "intermediate",
      content: [
        "קבצים חדשים שטרם נוספו למעקב מופיעים בפלט של git status. פתחו אותם בנפרד. הפקודה git diff מציגה שינויים בקבצים שבמעקב שעדיין לא הוכנו לשמירה.",
        "git diff מראה אם התיקון נגע רק בחלק שהתכוונתם לשנות. בדיקה אוטומטית מראה אם ההתנהגות שביקשתם מתקיימת בדוגמה שנבדקה. פתיחה בדפדפן מגלה אם הקורא באמת רואה את התרגום ויכול לחזור לעברית.",
        "באתר הזה אנחנו בודקים ברוחב 375 וברוחב 1280 פיקסלים. פתחו את תפריט המדריכים בשני הגדלים ובדקו גם כותרת ארוכה. שמרו את צילום המסך ואת תוצאת הבדיקה עם השינוי.",
      ],
      codeExample: {
        label: "Git",
        code: "git status --short\ngit diff",
      },
      icon: CheckCheck,
    },
    {
      id: "resume",
      title: "חוזרים למשימה שנתקעה",
      subtitle: "המשך שיחה ובדיקה חוזרת",
      description: "לפני ניסיון נוסף, בררו מה כבר הספיק להשתנות.",
      color: "from-cyan-600 to-blue-600",
      difficulty: "advanced",
      content: [
        "מתוך אותה תיקייה, codex resume מאפשר לבחור שיחה קודמת. בקשו סיכום של הקבצים שנערכו, הפקודה שנכשלה וההודעה שקיבלתם. התאימו את הסיכום למה שמופיע כעת ב־git status.",
        "למשימה שחוזרת על עצמה אפשר להשתמש ב־codex exec עם בקשה אחת. התחילו בשאלת קריאה ושמרו את התשובה. אם תרצו לאפשר עריכה בהמשך, הגדירו בנפרד את תחום הכתיבה ואת הבדיקות הנדרשות.",
      ],
      codeExample: {
        label: "בדיקה שאפשר להריץ שוב",
        code: 'codex exec "List the test commands defined by this project and explain what each covers."',
      },
      icon: RotateCcw,
    },
  ],
  toc: [
    {
      id: "start",
      label: "פותחים שיחה ראשונה",
    },
    {
      id: "map",
      label: "מוצאים את הקוד הנכון",
    },
    {
      id: "instructions",
      label: "שומרים את כללי הפרויקט",
    },
    {
      id: "edit",
      label: "מגדירים תיקון קטן",
    },
    {
      id: "verify",
      label: "בודקים את התוצאה בעצמנו",
    },
    {
      id: "resume",
      label: "חוזרים למשימה שנתקעה",
    },
  ],
  resources: [
    {
      title: "Codex",
      description: "קוד המקור, הוראות ההתקנה ודיווחי תקלות",
      href: "https://github.com/openai/codex",
      icon: BookOpen,
    },
    {
      title: "git diff",
      description: "איך לקרוא את השורות שהשתנו",
      href: "https://git-scm.com/docs/git-diff",
      icon: BookOpen,
    },
    {
      title: "git status",
      description: "איך לבדוק מה כבר השתנה בתיקייה",
      href: "https://git-scm.com/docs/git-status",
      icon: BookOpen,
    },
    {
      title: "Codex CLI",
      description: "התקנה, כניסה ותחילת עבודה",
      href: "https://learn.chatgpt.com/docs/codex/cli",
      icon: Terminal,
    },
    {
      title: "AGENTS.md",
      description: "איך נקראות הוראות הפרויקט",
      href: "https://learn.chatgpt.com/docs/agent-configuration/agents-md",
      icon: BookOpen,
    },
  ],
  primaryCta: {
    label: "לתיעוד של OpenAI",
    href: "https://learn.chatgpt.com/docs/codex/cli",
    icon: BookOpen,
  },
};
