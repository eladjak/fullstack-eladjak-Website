import type { Metadata } from "next";
const title = "המוח העסקי | עוזר אישי ועסקי בוואטסאפ ובטלפון";
const description =
  "המוח העסקי: הקמה וליווי בעברית לעוזר בוואטסאפ, מיון מסמכים ומעקב פניות, עם מענה קולי ושיחות תזכורת בפיילוט. מסלולים אישיים ועסקיים.";
export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://fullstack-eladjak.co.il/products/business-brain/",
  },
  openGraph: {
    title,
    description,
    url: "https://fullstack-eladjak.co.il/products/business-brain/",
    images: ["/images/brain-call.webp"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
