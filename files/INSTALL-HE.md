# העלאת Pc Hero עם הצ'אט ל-Netlify

index.html כבר כולל את הצ'אט, הטופס הנסתר לפניות, ועדכון למדיניות הפרטיות.

## 1. מה מעלים
את **התיקייה כולה** (גרירה של התיקייה ל-Netlify, לא zip של index.html לבדו):
```
index.html
chat-widget.js
netlify.toml
netlify/functions/chat.js
```
אחרי ההעלאה בדקו ב-Netlify תחת **Functions** שמופיעה הפונקציה `chat`. אם לא, צריך להעלות דרך GitHub.

## 2. מפתח API
Netlify > Site configuration > Environment variables > הוספת `ANTHROPIC_API_KEY` (מ-console.anthropic.com). אחרי ההוספה: Deploy מחדש. מומלץ להגדיר שם גם תקרת הוצאה חודשית.

## 3. קבלת פניות
Netlify > Forms > Form notifications > Add notification > Email > pchero2006@gmail.com.
(הטופס `lead` מופיע ב-Forms רק אחרי ההעלאה הראשונה.)

## 4. פרטי העסק
בראש `netlify/functions/chat.js`: שעות פעילות, אזור שירות, הגעה/איסוף.
