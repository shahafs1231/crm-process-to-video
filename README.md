# crm-process-to-video

> Skill ל-Claude Code שהופך תהליך CRM מתואר ב-HTML לסרטון הסברה בעברית, מקצה לקצה.

A Claude Code skill that converts a stepped CRM-process HTML simulation into a polished, Hebrew-narrated MP4 explainer video — fully automated.

---

## 🎬 מה זה עושה

נותנים לו קובץ HTML שמתאר תהליך עסקי (סגירת עסקה, אונבורדינג, פתרון תקלה, וכו') — והוא בונה סרטון של ~90–120 שניות:

- 📐 **רכיבים מותאמים אישית** — כל סצינה היא קוד React מותאם לתוכן ה-HTML (לא טמפלייט קבוע)
- 🎙️ **קריינות עברית טבעית** — Google Cloud TTS עם קולות Chirp3-HD החדשים (LLM-based)
- ✨ **אנימציות חכמות** — spring physics, הופעות מדורגות, סמן מונפש, כותרות נעלמות
- 📊 **רזולוציה גבוהה** — 1920×1080 @ 30fps, יוצא MP4 מוכן להפצה

---

## ⚡ Quick start

```
"בנה לי סרטון מהקובץ הזה: C:/path/to/scenario.html"
```

Claude יקרא את ה-HTML, יציע פירוק לסצינות + תסריטי קריינות (לאישורך), יכתוב את הקוד, ייצר את האודיו, וירנדר את ה-MP4.

תוצאה: `out/<your-project>.mp4`

---

## 📋 דרישות התקנה

לפני שתפעיל בפעם הראשונה, יש להריץ פעם אחת את ההתקנה. הוראות מלאות ב-[INSTALL.md](./INSTALL.md).

בקצרה:
1. **Node.js 18+** מותקן
2. **Google Cloud project** עם billing מופעל
3. **API key** עם הרשאה ל-`Cloud Text-to-Speech API`
4. הרצה חד-פעמית: `npm install` בתיקיית ה-skill
5. הגדרת `GOOGLE_TTS_API_KEY` בקובץ `.env`

---

## 🗂️ מבנה הפרויקט

```
crm-process-to-video/
├── README.md              ← אתה כאן
├── INSTALL.md             ← הוראות התקנה מפורטות
├── SKILL.md               ← הוראות ל-Claude (לא לקרוא ידנית)
├── .env.example           ← תבנית להגדרות
├── setup.ps1              ← אוטומציה להתקנה ראשונית
├── generate-audio.ps1     ← יצירת אודיו עברי (Cloud TTS)
├── render.ps1             ← רינדור MP4
├── src/
│   ├── components/        ← רכיבים משותפים (AgentCard, DataField, ...)
│   ├── tts/               ← ספק TTS (Google Cloud)
│   ├── projects/          ← כל סרטון = תיקייה כאן
│   └── theme.ts           ← ערכת עיצוב
└── examples/
    └── crm-complex/       ← דוגמת reference מלאה
```

---

## 🎯 דוגמאות שימוש

```text
"build a video from agentic-crm-onboarding.html"
"תבנה סרטון מהתהליך הזה: process-flow.html"
"create explainer video for our support flow simulation"
```

Claude יזהה אוטומטית את ה-skill הזה ויפעיל אותו.

---

## 🔧 התאמות אישיות

| מה | איך |
|---|---|
| שינוי קול קריינות | ערוך `GOOGLE_TTS_VOICE` ב-`.env` (ראה רשימת קולות) |
| יחס תצוגה אחר | ערוך `WIDTH` / `HEIGHT` ב-`src/Root.tsx` |
| מהירות דיבור | בקש מ-Claude ל"להוסיף `speakingRate: 0.95` ל-`googleTTS.ts`" |
| מוסיקת רקע | ערוך `hasMusicTrack: true` ב-Composition + הוסף `public/music/background.mp3` |

---

## 🤝 קרדיטים

נבנה כ-Claude Code skill. מבוסס על Remotion, Google Cloud TTS, ו-React.

- **Remotion** — מנוע הרינדור (https://remotion.dev)
- **Google Cloud TTS** — Chirp3-HD voices (https://cloud.google.com/text-to-speech)
- **Claude Code** — סביבת ההפעלה (https://claude.com/claude-code)
