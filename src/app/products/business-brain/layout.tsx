import type { Metadata } from "next";
const title = "המוח העסקי | עוזר אישי ועסקי בוואטסאפ ובטלפון";
const description =
  "הקמה וליווי בעברית למיון מסמכים, זיכרון לפרויקט ומעקב אחר פניות. מענה קולי ושיחות תזכורת בפיילוט.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/images/brain-call.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
