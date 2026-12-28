# runs/ — יומן ריצות GEO

קובץ CSV אחד לכל סשן הרצה, בשם `YYYY-MM-DD.csv`. יוצרים אותו עם:

```
node docs/global-expansion/baseline/tools/score_geo.js --blank YYYY-MM-DD
```

- העמודות (בסדר הזה): `date,question_id,market,category,system,model,search_on,run,mention,cited_url,accuracy,hallucination,competitors,next_step_ok,relevant,accurate,stage,notes`.
- `question_id` חייב להופיע ב-`../questions.json`; `system` — אחד ממזהי `systems` שם.
- שורה בלי `mention` נחשבת "לא נבדקה" ומתעלמים ממנה.
- **לא עורכים קובץ של סשן קודם** ולא מוחקים ריצות רעות. תיקון טעות רישום — שורת הערה ב-`notes` ושורה מתוקנת בקובץ חדש.
- קובץ ששמו מתחיל ב-`_` אינו נכלל בחישוב (טיוטות).
- פרטים: `../PROTOCOL.md`. חישוב: `node docs/global-expansion/baseline/tools/score_geo.js`.

כרגע אין כאן ריצות: **T0 עדיין לא הורץ** (מתבצע לפני פרסום Phase 1, על ידי הבעלים בסיוע; הכלי רק מכין ומחשב).
