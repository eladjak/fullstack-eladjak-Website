import Image from "next/image";
import Link from "next/link";
import { START_HREF, WA_START_LINK } from "./config";
import s from "./voice.module.css";

const plans = [
  {
    name: "אישי",
    monthly: 390,
    setup: "1,490",
    detail:
      "אדם אחד ופרויקט אחד. הודעות קוליות בוואטסאפ, סיכום החלטות ומיון יומי של עד 100 קבצים בחודש לשלוש תיקיות.",
    voice: "30 דקות תזכורת בטלפון ו־15 דקות ליווי בחודש",
  },
  {
    name: "עסקי",
    monthly: 990,
    setup: "3,900",
    detail:
      "עד שלושה אנשים ושלושה תהליכים מוסכמים. למשל, קליטת פנייה, תזכורת לחזור ללקוח וסיכום הפניות שנשארו פתוחות.",
    voice: "120 דקות שיחה נכנסות ויוצאות יחד ו־45 דקות ליווי בחודש",
  },
];
const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "המוח העסקי",
  areaServed: "IL",
  description: "הקמת עוזר אישי או עסקי בוואטסאפ עם פיילוט טלפוני בעברית",
  offers: plans.map((p) => ({
    "@type": "Offer",
    name: p.name + " לחודש",
    price: p.monthly,
    priceCurrency: "ILS",
    description: "בנוסף להקמה חד פעמית בסך " + p.setup + " ₪. " + p.voice,
  })),
};
export default function Brain() {
  return (
    <article dir="rtl" className={s.root}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <header>
        <div>
          <strong>המוח העסקי　/　עוזר אישי ועסקי</strong>
          <h1>
            ״תזכיר לי מחר״
            <br />
            <em>בשיחת טלפון.</em>
          </h1>
          <p>
            שולחים הודעה קולית בוואטסאפ ובוחרים שעה. בפיילוט, העוזר מתקשר אליכם
            בעברית. אם פספסתם את השיחה, אפשר לקבל הודעה במקום.
          </p>
          <nav>
            <Link href="/products/business-brain/demo/">
              נסו שיחת תזכורת לדוגמה ←
            </Link>
            <a href="#plans">מסלולים ומחירים</a>
          </nav>
          <small>הדגמה כתובה בלי חיוג או הרשמה. השירות בתשלום.</small>
        </div>
        <Image
          src="/images/brain-call.webp"
          alt=""
          width={1536}
          height={1024}
          priority
          sizes="(max-width:760px) 100vw, 55vw"
        />
      </header>
      <section>
        <strong>הקו שלכם　/　פיילוט בהסכמה</strong>
        <h2>מי עונה כשאתם בפגישה?</h2>
        <div className={s.grid}>
          <div>
            <h3>כשלקוח מתקשר</h3>
            <p>
              העוזר מציג את עצמו כעוזר אוטומטי, שואל במה אפשר לעזור ומכין לכם
              סיכום עם בקשה לחזור ללקוח. אתם קובעים מראש על מה מותר לו לענות
              ומתי להעביר אליכם.
            </p>
          </div>
          <div>
            <h3>כשהעוזר מתקשר</h3>
            <p>
              קובעים למי מותר לחייג ובאילו שעות. מתחילים במספר שלכם ובודקים גם
              ביטול, דחייה וחוסר מענה. חיוג יוצא יופעל רק אחרי בדיקה ואישור
              שלכם.
            </p>
          </div>
        </div>
        <small>
          מתחילים בעברית. שפה נוספת ומספר ישראלי כפופים לזמינות ולשיחת ניסיון.
          התזכורות אינן מיועדות למצבי חירום.
        </small>
      </section>
      <section>
        <strong>מה קורה בין השיחות</strong>
        <h2>אפשר להמשיך מאיפה שעצרתם.</h2>
        {[
          [
            "״איפה החשבון של החודש?״",
            "בכל בוקר העוזר בודק את המיילים שבחרתם ב־Gmail ומעתיק קבצים ל־Drive לפי ספק וחודש. מסמך לא ברור מחכה לבדיקה. המקור נשאר במייל.",
          ],
          [
            "״מה החלטנו לגבי הספק?״",
            "שולחים הודעה קולית. העוזר חוזר לסיכום שאישרתם בפרויקט, מזכיר מה סוכם ומציע מה כדאי לשאול לפני שסוגרים. אפשר לתקן או למחוק את הסיכום.",
          ],
          [
            "״למי עוד לא חזרנו?״",
            "בסוף היום מקבלים רשימת פניות פתוחות עם שם האחראי והצעד הבא. אתם בוחרים אם לשלוח את טיוטת התשובה.",
          ],
        ].map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <section id="plans">
        <strong>הקמה אישית עם אלעד　/　מחירים מוצעים לפיילוט</strong>
        <h2>כמה זה עולה?</h2>
        <div className={s.grid}>
          {plans.map((p) => (
            <div key={p.name}>
              <h3>{p.name}</h3>
              <b>
                <bdi>{p.monthly} ₪</bdi> לחודש
              </b>
              <br />
              הקמה חד־פעמית <bdi>{p.setup} ₪</bdi>
              <p>{p.detail}</p>
              <p>{p.voice}.</p>
            </div>
          ))}
        </div>
        <small>
          כולל מע״מ. לפני שמגיעים למכסה מתאמים המשך. אין חיוב אוטומטי על חריגה.
          ביקור בעסק וחיבורים לחשבונית ירוקה, לקארדקום או ל־Priority דורשים
          בדיקת התאמה ותמחור נפרד.
        </small>
      </section>
      {/* Customer stories stay hidden until written publication consent covers the exact text. */}
      <section>
        <h2>מתחילים במשימה אחת שחוזרת כל שבוע.</h2>
        <p>
          ספרו לאלעד איך אתם עושים אותה היום ומה התקציב שלכם. לפני התשלום מסכמים
          בכתב מה נחבר, למי תהיה גישה ואיך בודקים שהכול עובד. אין צורך למסור
          סיסמה.
        </p>
        <nav>
          <a href={START_HREF}>לשאלון התאמה קצר ←</a>
          <a href={WA_START_LINK}>לדבר עם אלעד בוואטסאפ</a>
        </nav>
      </section>
    </article>
  );
}
