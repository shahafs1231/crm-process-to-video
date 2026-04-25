# Installation Guide — crm-process-to-video

הוראות התקנה מלאות עבור משתמשים חדשים. ההתקנה היא חד-פעמית, ואחריה כל הסרטונים נבנים אוטומטית.

> ⏱️ **זמן התקנה משוער:** 10–15 דקות (מתוך זה ~5 דקות הגדרת Google Cloud)

---

## 📋 שלב 1 — דרישות מקדימות

### 1.1 Node.js
ודא שמותקן Node.js גרסה **18 ומעלה**:
```powershell
node --version
```

אם לא מותקן: הורד מ-https://nodejs.org/ (LTS מומלץ).

### 1.2 Claude Code
ודא ש-Claude Code מותקן ופועל. אם לא: https://claude.com/claude-code

---

## ☁️ שלב 2 — הגדרת Google Cloud TTS

### 2.1 צור / בחר פרויקט
1. היכנס ל-https://console.cloud.google.com/
2. למעלה משמאל לחץ על שם הפרויקט → **"New Project"** (או בחר פרויקט קיים)
3. שמור את ה-Project ID

### 2.2 הפעל Billing
> ⚠️ **חובה** — קולות Chirp3-HD דורשים billing פעיל. אבל יש Free Tier של $300 לחודשיים, ושימוש קל לא חורג ממנו.

1. תפריט שמאלי (☰) → **Billing**
2. אם אין billing account — צור אחד והוסף כרטיס אשראי

### 2.3 הפעל את Cloud Text-to-Speech API
1. תפריט שמאלי → **APIs & Services → Library**
2. חפש: `Cloud Text-to-Speech API`
3. לחץ עליו → כפתור כחול **"Enable"**

### 2.4 צור API Key
1. תפריט שמאלי → **APIs & Services → Credentials**
2. למעלה: **+ CREATE CREDENTIALS** → **API key**
3. ייפתח חלון עם המפתח (`AIzaSy...`) — **העתק אותו**

### 2.5 הגבל את המפתח (מומלץ אבל לא חובה)
1. בעמוד Credentials, לחץ על שם המפתח שיצרת
2. תחת **"API restrictions"** → **"Restrict key"**
3. בחר מהרשימה: **Cloud Text-to-Speech API** (רק זה)
4. **SAVE**

> 💡 אם אתה לא מצליח לראות את "Cloud Text-to-Speech API" ברשימה — זה כי לא הפעלת אותו בשלב 2.3.

---

## 📦 שלב 3 — התקנת ה-skill

### 3.1 העתק את התיקייה
העתק את כל תיקיית `crm-process-to-video/` אל:
```
C:\Users\<YourUsername>\.claude\skills\crm-process-to-video\
```

(אם התיקייה `.claude\skills\` לא קיימת — צור אותה)

### 3.2 הרץ את ההתקנה האוטומטית
פתח PowerShell בתיקיית ה-skill והרץ:
```powershell
.\setup.ps1
```

זה יעשה את הדברים הבאים:
- ✓ יבדוק שה-Node.js מותקן
- ✓ יריץ `npm install` (~2 דקות)
- ✓ ייצור קובץ `.env` מ-`.env.example`
- ✓ יבקש ממך להזין את ה-API key

### 3.3 או — התקנה ידנית
אם `setup.ps1` לא רץ אצלך:
```powershell
cd "C:\Users\<YourUsername>\.claude\skills\crm-process-to-video"
npm install
copy .env.example .env
notepad .env  # ערוך, הזן את GOOGLE_TTS_API_KEY
```

---

## ✅ שלב 4 — בדיקה שהכל עובד

פתח Claude Code וכתוב:

```
תפעיל את ה-skill crm-process-to-video עם הדוגמה ב-examples/crm-complex
```

או יותר טבעי:
```
תבנה לי סרטון מ-examples/crm-complex (זה התרחיש המוכן)
```

אם הכל מותקן נכון, תוך כ-5 דקות יווצר MP4 בתיקיית `out/`.

---

## ❓ שאלות נפוצות

### "Cloud TTS error (PERMISSION_DENIED): API has not been used"
לא הפעלת את ה-Cloud Text-to-Speech API בפרויקט שלך. חזור לשלב 2.3.

### "Cloud TTS error (PERMISSION_DENIED): Requests are blocked"
ה-API key שלך מוגבל ולא כולל את Cloud TTS. חזור לשלב 2.5 וודא ש-Cloud Text-to-Speech API ברשימת ה-Selected APIs. אופציה נוספת: שנה זמנית ל-"Don't restrict key".

### "node is not recognized"
Node.js לא מותקן או לא ב-PATH. הורד מחדש מ-https://nodejs.org/ והפעל מחדש את PowerShell.

### "Cannot find module 'react'"
לא הרצת `npm install`. עבור לתיקיית ה-skill והרץ.

### האודיו נשמע רובוטי
כנראה אתה משתמש ב-Wavenet במקום Chirp3-HD. ערוך את `.env` ושנה ל-`GOOGLE_TTS_VOICE=he-IL-Chirp3-HD-Charon`.

### עלות
- Cloud TTS Chirp3-HD: ~$16 ל-1M תווים. סרטון של 100 שניות = ~500 תווים = ~$0.008 (פחות מאגורה).
- אם נשארת ב-Free Tier — חינם.

---

## 🔄 עדכון ה-skill

אם הגיעה גרסה חדשה:
1. גבה את ה-`.env` שלך
2. החלף את כל התיקייה בגרסה החדשה
3. שחזר את ה-`.env`
4. הרץ `npm install` שוב (אם יש שינויים בתלויות)

תוכניות קיימות תחת `src/projects/` יישמרו ויעבדו.
