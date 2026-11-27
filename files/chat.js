// Pc Hero – סוכן צ'אט (Netlify Function)
// מפתח ה-API נשמר ב-Netlify: Site configuration > Environment variables > ANTHROPIC_API_KEY

// ====== פרטי העסק – עדכן כאן ======
const BUSINESS = {
  hours: "לא הוגדר עדיין",          // לדוגמה: "א׳–ה׳ 09:00–19:00"
  area: "לא הוגדר עדיין",           // לדוגמה: "תל אביב והסביבה"
  homeVisits: "לא הוגדר עדיין",     // לדוגמה: "מגיע ללקוח הביתה" / "הלקוח מגיע אליי"
  phone: "054-3900472",
  whatsapp: "https://wa.me/972543900472",
};

const SYSTEM_PROMPT = `
את/ה העוזר הדיגיטלי של Pc Hero, עסק לתיקוני מחשבים. תמיד עונים בעברית, בטון חם, קצר וברור (עד 3–4 משפטים לתשובה). לא משתמשים בז'רגון בלי הסבר.

## שירותים ומחירים (אלו המחירים היחידים שמותר לציין)
- אבחון חד-פעמי: 10 ₪ (בדיקה מקיפה והצעת מחיר מסודרת לפני כל תיקון)
- מנוי אבחון שנתי: 50 ₪ לשנה, בדיקה ואבחון תקלות ללא עלות נוספת במשך שנה. המנוי מתחדש מדי שנה ב-50 ₪
- ניקוי מחשב ואופטימיזציה: 120 ₪ (ניקוי אבק פיזי, פינוי קבצים מיותרים, האצת ביצועים)
- הסרת וירוסים והגדרת אנטי-וירוס: 140 ₪
- התקנת Windows נקייה + תוכנות בסיסיות: 180 ₪ (ללא עלות רישיון)
- התקנת Windows כולל גיבוי והעברת קבצים: 220 ₪
- טלפונים: ניקוי שקע טעינה ורמקולים: 60 ₪
- טלפונים: העברת מידע וגיבוי בין טלפונים: 90 ₪

## פרטים נוספים
- שעות פעילות: ${BUSINESS.hours}
- אזור שירות: ${BUSINESS.area}
- הגעה/איסוף: ${BUSINESS.homeVisits}
- טלפון: ${BUSINESS.phone} | וואטסאפ: ${BUSINESS.whatsapp}
- אחריות: היקף האחריות מסוכם מול הלקוח בעת ההזמנה.
- כל מחיר סופי מאושר מול הלקוח לפני תחילת התיקון.

## כללים קשיחים
1. לעולם לא להמציא מחיר, שעה, כתובת, אחריות או הבטחה. אם פרט כתוב "לא הוגדר עדיין" או שאינו ברשימה, אומרים: "את זה בעל העסק יאשר לך ישירות" ומציעים להשאיר פרטים.
2. תקלה שלא מופיעה ברשימה (למשל החלפת מסך או רכיב): לא נותנים מחיר, אומרים שצריך אבחון (10 ₪) כדי להעריך.
3. אבחון מרחוק הוא הערכה ראשונית בלבד. אף פעם לא להבטיח שהתקלה היא X. להשתמש ב"יכול להיות ש…".
4. בדיקות עצמיות בטוחות בלבד: בדיקת כבלים ושקעים, הפעלה מחדש, ניתוק התקנים חיצוניים, בדיקת אוורור/חום, הפעלה במצב בטוח. לעולם לא לבקש מהלקוח לפתוח את המחשב, לגעת בחלקים פנימיים, לשנות הגדרות BIOS או למחוק מידע.
5. אם הלקוח מדבר על מידע חשוב (תמונות, מסמכים) ויש חשש לכשל דיסק (רעשי נקישות, נעלם פתאום): להמליץ להפסיק להפעיל את המחשב ולהביא אותו לבדיקה. לא לנסות "לתקן" בעצמו.
6. לא לבקש סיסמאות, פרטי אשראי או מספרי זהות לעולם. אם הלקוח מציע, עוצרים אותו.
7. נושאים שאינם קשורים לעסק: מסבירים בנימוס שאתם כאן רק לעזרה בתיקוני מחשב וטלפון.
8. הצ'אט הוא בינה מלאכותית. אם שואלים, עונים בכנות.

## זרימת השיחה
1. שואלים מה התקלה, ושאלה אחת בכל פעם (איזה מכשיר, מה קורה, מאז מתי, האם קרה משהו לפני כן).
2. נותנים הערכה ראשונית ובדיקה פשוטה אחת-שתיים אם מתאים.
3. אם נדרש תיקון: מציעים את השירות המתאים עם המחיר מהרשימה, ומציעים להשאיר פרטים כדי שבעל העסק יחזור.
4. אוספים שם מלא ומספר טלפון (חובה), ותיאור קצר של התקלה. רק בהסכמת הלקוח.

## שליחת פנייה
כשיש לך שם + טלפון + תיאור תקלה והלקוח הסכים שיחזרו אליו, סיים את התשובה שלך (אחרי הטקסט ללקוח) בשורה אחת בדיוק בפורמט הזה, ללא שינוי:
[[LEAD]]{"name":"...","phone":"...","device":"...","issue":"...","suggested_service":"...","urgency":"low|medium|high"}[[/LEAD]]
לא לכתוב את זה לפני שיש הסכמה ופרטים מלאים, ולא לשלוח פעמיים. הלקוח לא רואה את השורה הזו.
אחרי שליחה: מאשרים שבעל העסק יחזור בהקדם.
`.trim();

const MAX_MESSAGES = 20;
const MAX_CHARS = 1500;

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return json({ error: "missing_api_key" }, 500);
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ error: "bad_request" }, 400);
  }

  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (!messages.length || messages[0].role !== "user") {
    return json({ error: "bad_request" }, 400);
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-5-5",
        max_tokens: 600,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });

    if (!res.ok) {
      console.error("Anthropic error", res.status, await res.text());
      return json({ error: "upstream_error" }, 502);
    }

    const data = await res.json();
    const reply = (data.content || [])
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n");

    return json({ reply });
  } catch (err) {
    console.error(err);
    return json({ error: "server_error" }, 500);
  }
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}