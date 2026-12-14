import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "מוח עסקי, הדגמה אינטראקטיבית",
  description:
    "הדגמה כתובה של תזכורת טלפונית ומשימות לצוות: מעקב תורמים, לוגיסטיקת כנסים, תיאום מתנדבים וסיכומי הנהלה, בממשק צ'אט. נתונים לדוגמה בלבד.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BusinessBrainDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
