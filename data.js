/*
 * Daily intelligence data — bilingual (en / he).
 * Display strings are {en, he}. Proper nouns (player/club names, ages,
 * positions, reliability codes, URLs) stay as plain strings (shown as-is).
 * Regenerate this single file each morning to refresh the whole site.
 */
window.DASHBOARD_DATA = {
  meta: {
    dateISO: "2026-06-03",
    dateLabel: { en: "Tuesday, 3 June 2026", he: "יום שלישי, 3 ביוני 2026" },
    generatedAt: "2026-06-03T14:30:00+03:00",
    window: { en: "Last 24–48h", he: "24–48 השעות האחרונות" },
    phase: {
      en: "Offseason / Free-Agency phase — EuroLeague, EuroCup & BCL concluded; domestic playoffs in progress.",
      he: "שלב חוץ-עונה / חלון העברות — יורוליג, יורוקאפ ו-BCL הסתיימו; פלייאוף הליגות המקומיות בעיצומו."
    }
  },

  executiveSummary: [
    { rank: 1, reliability: "A",
      category: { en: "Competition", he: "תחרות" },
      title: { en: "Olympiacos crowned 2026 EuroLeague champion, def. Real Madrid 92-85 in Athens (May 24). Evan Fournier Final Four MVP. 4th title, first since 2013.",
                he: "אולימפיאקוס אלופת יורוליג 2026 — ניצחה את ריאל מדריד 92-85 באתונה (24 במאי). אוון פורנייה MVP של הפיינל פור. תואר רביעי, ראשון מאז 2013." } },
    { rank: 2, reliability: "B",
      category: { en: "League / Strategy", he: "ליגה / אסטרטגיה" },
      title: { en: "Hapoel Jerusalem formally pushing for a 2-year EuroLeague license — shareholders reportedly discuss the 2026-27 lineup ~June 16.",
                he: "הפועל ירושלים דוחפת רשמית לרישיון יורוליג לשנתיים — לפי הדיווחים בעלי המניות ידונו בהרכב 2026-27 בסביבות 16 ביוני." } },
    { rank: 3, reliability: "B",
      category: { en: "Coaching", he: "אימון" },
      title: { en: "Sasa Obradović agrees a 3-year deal with a Hapoel club (reported as Jerusalem; one outlet cited Tel Aviv — see flag).",
                he: "סאשא אובראדוביץ' סגר חוזה ל-3 שנים עם מועדון הפועל (דווח כירושלים; גורם אחד ציין תל אביב — ראה הסתייגות)." } },
    { rank: 4, reliability: "B",
      category: { en: "NBA–EL movement", he: "תנועת NBA–יורוליג" },
      title: { en: "Jonas Valančiūnas (Denver) is the marquee NBA→Europe name — Panathinaikos, Žalgiris, Fenerbahçe monitoring; non-guaranteed 26-27 deal, Denver decision ~July 8.",
                he: "יונאס ולאנצ'יונאס (דנבר) הוא שם ה-NBA→אירופה הבולט — פנאתינאיקוס, ז'לגיריס ופנרבחצ'ה עוקבים; חוזה 26-27 לא מובטח, החלטת דנבר בסביבות 8 ביולי." } },
    { rank: 5, reliability: "B/C",
      category: { en: "Coaching / FO", he: "אימון / הנהלה" },
      title: { en: "Tony Parker expected to take the reins at ASVEL (~€1.2M/yr reported) as Pierric Poupet departs after 5 years.",
                he: "טוני פארקר צפוי לקחת את ההגה באסוול (כ-1.2 מיליון אירו לעונה לפי הדיווחים) עם עזיבת פייריק פופה אחרי 5 שנים." } },
    { rank: 6, reliability: "A",
      category: { en: "Competition", he: "תחרות" },
      title: { en: "Rytas Vilnius win the first-ever BCL title, 92-86 OT over AEK — Lithuania's first Champions League crown.",
                he: "ריטאס וילניוס זוכה בתואר ה-BCL הראשון בתולדותיה, 92-86 בהארכה על AEK — תואר ליגת האלופות הראשון לליטא." } },
    { rank: 7, reliability: "A",
      category: { en: "Competition", he: "תחרות" },
      title: { en: "Bourg-en-Bresse (Cosea JL Bourg) win the inaugural BKT EuroCup; Adam Mokoka Finals MVP.",
                he: "בור-אן-בראס (Cosea JL Bourg) זוכה ביורוקאפ הראשון; אדם מוקוקה MVP הגמר." } },
    { rank: 8, reliability: "B",
      category: { en: "Transfer", he: "העברה" },
      title: { en: "Codi Miller-McIntyre (Crvena Zvezda) → Olympiacos strongly reported — one of the most coveted FAs (league assist leader ~7.2 apg).",
                he: "קודי מילר-מקינטייר (הכוכב האדום) → אולימפיאקוס בדיווחים חזקים — אחד החופשיים המבוקשים (מוביל הליגה בבישולים ~7.2 לערב)." } },
    { rank: 9, reliability: "B",
      category: { en: "Transfer", he: "העברה" },
      title: { en: "Mike James (Monaco) heading to free agency amid reported club financial pressure and a hamstring issue.",
                he: "מייק ג'יימס (מונאקו) בדרך לחופשי על רקע לחץ כספי במועדון ובעיית שריר אחורית." } },
    { rank: 10, reliability: "A",
      category: { en: "Contract", he: "חוזה" },
      title: { en: "Maccabi Tel Aviv extend Will Rayman (3 yrs, through 2028-29) — early roster-continuity signal under Oded Kattash.",
                he: "מכבי תל אביב מאריכה עם וויל ריימן (3 שנים, עד 2028-29) — איתות מוקדם להמשכיות סגל תחת עודד קטש." } }
  ],

  transfers: [
    { player: "Jonas Valančiūnas", current: "Denver Nuggets (NBA)", destination: "Panathinaikos / Žalgiris / Fenerbahçe", reliability: "B", highlight: "nba",
      status: { en: "Strong Rumor", he: "שמועה חזקה" },
      notes: { en: "26-27 not guaranteed; Denver deadline ~July 8; cap-relief waiver 'logical'", he: "26-27 לא מובטח; דדליין דנבר ~8 ביולי; שחרור לצמצום שכר 'הגיוני'" } },
    { player: "Codi Miller-McIntyre", current: "Crvena Zvezda", destination: "Olympiacos", reliability: "B", highlight: "el",
      status: { en: "Advanced Negotiations", he: "מו״מ מתקדם" },
      notes: { en: "EL assist leader; heavy market traffic expected", he: "מוביל היורוליג בבישולים; צפוי ביקוש כבד" } },
    { player: "Mike James", current: "AS Monaco", reliability: "B", highlight: "el",
      destination: { en: "Open market (FA)", he: "שוק חופשי (FA)" },
      status: { en: "Strong Rumor", he: "שמועה חזקה" },
      notes: { en: "Renegotiated deal → FA; club finances + hamstring", he: "חוזה שנפתח מחדש → חופשי; מצב כספי במועדון + פציעת שריר" } },
    { player: "Armoni Brooks", current: "—", destination: "ASVEL (2 yrs)", reliability: "B", highlight: "",
      status: { en: "Official*", he: "רשמי*" },
      notes: { en: "Reported done", he: "דווח כסגור" } },
    { player: "Lucas Beaufort", current: "(FRA)", destination: "BAXI Manresa (3 yrs)", reliability: "A", highlight: "domestic",
      status: { en: "Official", he: "רשמי" },
      notes: { en: "24yo French guard", he: "גארד צרפתי בן 24" } },
    { player: "Ethan Burg", current: "Hapoel Jerusalem", destination: "Hapoel Jerusalem (ext. → 2028-29)", reliability: "A", highlight: "el",
      status: { en: "Official", he: "רשמי" },
      notes: { en: "Long-term retention of Israeli guard", he: "החתמה ארוכת טווח של גארד ישראלי" } },
    { player: "Will Rayman", current: "Maccabi Tel Aviv", destination: "Maccabi TA (ext. 3 yrs)", reliability: "A", highlight: "el",
      status: { en: "Official", he: "רשמי" },
      notes: { en: "Through 2028-29", he: "עד 2028-29" } }
  ],

  euroleague: {
    champion: { en: "Olympiacos — def. Real Madrid 92-85 (Athens, 24 May). Final Four MVP: Evan Fournier. 4th title, first since 2013.",
                he: "אולימפיאקוס — ניצחה את ריאל מדריד 92-85 (אתונה, 24 במאי). MVP הפיינל פור: אוון פורנייה. תואר רביעי, ראשון מאז 2013." },
    keyNews: [
      { en: "Coaching carousel remains the structural story: 6 in-season head-coach dismissals before year-end 2025.",
        he: "קרוסלת המאמנים נשארת הסיפור המבני: 6 פיטורי מאמנים ראשיים בתוך העונה עד סוף 2025." },
      { en: "Jasikevičius (Fenerbahçe) publicly criticized sideline instability ahead of the Final Four.",
        he: "יאסיקביצ'יוס (פנרבחצ'ה) מתח ביקורת פומבית על חוסר היציבות בקווים לפני הפיינל פור." },
      { en: "Governance: 20-team format; long-term wildcards (Crvena Zvezda, Partizan, Valencia, Virtus — 3yr; Dubai — 5yr to 2029-30). Possible franchise model from 2027-28.",
        he: "ממשל: פורמט 20 קבוצות; כרטיסים פראיים ארוכי-טווח (הכוכב האדום, פרטיזן, ולנסיה, וירטוס — 3 שנים; דובאי — 5 שנים עד 2029-30). ייתכן מודל זכייניות מ-2027-28." },
      { en: "Hapoel Jerusalem actively lobbying for entry (2-year license; shareholder discussion ~June 16).",
        he: "הפועל ירושלים פועלת באופן פעיל לכניסה (רישיון לשנתיים; דיון בעלי מניות ~16 ביוני)." }
    ],
    standings: [
      { pos: 1, team: "Olympiacos", note: { en: "Champion", he: "אלופה" } },
      { pos: 2, team: "Real Madrid", note: { en: "Runner-up", he: "סגנית" } },
      { pos: 3, team: "Valencia Basket", note: { en: "Semifinalist (lost to Real Madrid 90-105)", he: "חצי גמר (הפסידה לריאל מדריד 90-105)" } },
      { pos: 4, team: "Fenerbahçe Beko", note: { en: "Semifinalist — defending champ, eliminated by Olympiacos", he: "חצי גמר — אלופה מכהנת, הודחה ע״י אולימפיאקוס" } }
    ],
    mvp: { en: "Evan Fournier (Olympiacos) — Final Four MVP; closed out the title game alongside Alec Peters. (Exact PIR/box lines not re-verified this window.)",
           he: "אוון פורנייה (אולימפיאקוס) — MVP הפיינל פור; סגר את משחק הגמר לצד אלק פיטרס. (נתוני PIR/בוקס מדויקים לא אומתו מחדש בחלון הזה.)" }
  },

  domestic: [
    { league: "Spain (ACB)", reliability: "A",
      status: { en: "Playoffs ongoing", he: "פלייאוף בעיצומו" },
      note: { en: "Started June 2, quarterfinal stage; semis ~June 18-20; final by ~June 28. Real Madrid defending champ.", he: "החל ב-2 ביוני, שלב רבע הגמר; חצאי גמר ~18-20 ביוני; גמר עד ~28 ביוני. ריאל מדריד אלופה מכהנת." } },
    { league: "Lithuania (LKL)", reliability: "A/B",
      status: { en: "Finals (best-of-5) underway", he: "גמר (עד 3 ניצחונות) בעיצומו" },
      note: { en: "Žalgiris first finalist, defending champ. Opponent TBD at time of writing.", he: "ז'לגיריס פינליסטית ראשונה, אלופה מכהנת. היריבה טרם נקבעה בעת הכתיבה." } },
    { league: "Israel (Winner)", reliability: { en: "C — unverified", he: "C — לא מאומת" },
      status: { en: "Finals: Hapoel Jerusalem vs Maccabi Tel Aviv", he: "גמר: הפועל ירושלים מול מכבי תל אביב" },
      note: { en: "Series referenced through May; champion NOT confirmed in this window.", he: "הסדרה דווחה עד מאי; האלופה לא אומתה בחלון הזה." } },
    { league: "Italy (LBA)", reliability: { en: "C — unverified", he: "C — לא מאומת" },
      status: { en: "Playoffs in progress", he: "פלייאוף בעיצומו" },
      note: { en: "Final result not confirmed today.", he: "תוצאת הגמר לא אומתה היום." } },
    { league: "Greece (GBL)", reliability: { en: "C — unverified", he: "C — לא מאומת" },
      status: { en: "Playoffs in progress", he: "פלייאוף בעיצומו" },
      note: { en: "Olympiacos / Panathinaikos axis. Not confirmed today.", he: "ציר אולימפיאקוס / פנאתינאיקוס. לא אומת היום." } },
    { league: "Turkey (BSL)", reliability: { en: "C — unverified", he: "C — לא מאומת" },
      status: { en: "Playoffs in progress", he: "פלייאוף בעיצומו" },
      note: { en: "Not confirmed today.", he: "לא אומת היום." } },
    { league: "Germany (BBL)", reliability: { en: "C — unverified", he: "C — לא מאומת" },
      status: { en: "Playoffs in progress", he: "פלייאוף בעיצומו" },
      note: { en: "Not confirmed today.", he: "לא אומת היום." } },
    { league: "France (LNB)", reliability: "B",
      status: { en: "Playoffs in progress", he: "פלייאוף בעיצומו" },
      note: { en: "ASVEL coaching change dominates news.", he: "חילופי המאמן באסוול בראש החדשות." } },
    { league: "ABA / VTB", reliability: "—",
      status: { en: "Offseason / late-stage", he: "חוץ-עונה / שלב מאוחר" },
      note: { en: "No material 48h development confirmed.", he: "לא אומתה התפתחות מהותית ב-48 שעות." } }
  ],

  israel: {
    winnerLeague: { en: "Finals matchup: Hapoel Jerusalem vs Maccabi Tel Aviv. Series referenced into May 2026; a confirmed champion was NOT verifiable in this window — flagged as a priority open item. Maccabi TA is the listed prior title holder.",
                    he: "גמר: הפועל ירושלים מול מכבי תל אביב. הסדרה דווחה עד מאי 2026; אלופה מאושרת לא ניתנה לאימות בחלון הזה — מסומן כפריט פתוח בעדיפות. מכבי ת״א היא מחזיקת התואר הקודמת הרשומה." },
    hapoelJerusalem: [
      { en: "EuroLeague push (lead story): formally submitted for a 2-year EuroLeague license; shareholder discussion of the 2026-27 field reported ~June 16.",
        he: "דחיפה ליורוליג (הסיפור המוביל): הגישה רשמית בקשה לרישיון יורוליג לשנתיים; דיון בעלי המניות על הרכב 2026-27 דווח ~16 ביוני." },
      { en: "Coaching: agreed terms with Sasa Obradović (3-year deal) — EuroLeague pedigree (Red Star, Monaco; 2023 F4). One outlet attributed him to 'Hapoel Tel Aviv' — Jerusalem treated as the stronger read but flagged.",
        he: "אימון: סוכמו תנאים עם סאשא אובראדוביץ' (3 שנים) — עבר יורוליג (הכוכב האדום, מונאקו; פיינל פור 2023). גורם אחד ייחס אותו ל'הפועל תל אביב' — ירושלים נחשבת הקריאה החזקה יותר אך מסומנת להסתייגות." },
      { en: "Roster: Ethan Burg extended through 2028-29 (official) — long-term backcourt anchor / homegrown asset.",
        he: "סגל: איתן בורג הוארך עד 2028-29 (רשמי) — עוגן אחורי לטווח ארוך / נכס תוצרת בית." },
      { en: "Implication: coaching upgrade + youth retention + license bid = a club building a EuroLeague-readiness case. A 'yes' on June 16 likely triggers an aggressive secondary signing wave.",
        he: "משמעות: שדרוג אימון + שימור נוער + בקשת רישיון = מועדון שבונה מוכנות ליורוליג. 'כן' ב-16 ביוני צפוי להצית גל החתמות משני אגרסיבי." }
    ],
    maccabi: [
      { en: "Will Rayman extended 3 yrs (through 2028-29) — continuity move.", he: "וויל ריימן הוארך ל-3 שנים (עד 2028-29) — מהלך המשכיות." },
      { en: "HC Oded Kattash in place; core referenced includes Lonnie Walker IV, Gabriel Lundberg, Roman Sorkin, Zach Hankins.", he: "המאמן עודד קטש במקומו; הליבה כוללת את לוני ווקר, גבריאל לונדברג, רומן סורקין וזאק הנקינס." }
    ],
    other: [
      { en: "Hapoel Tel Aviv (2024-25 EuroCup winner → EuroLeague debutant) remains strategically relevant to the Jerusalem license calculus — Israel's EuroLeague slot math directly affects Jerusalem's path.",
        he: "הפועל תל אביב (זוכת יורוקאפ 2024-25 → בכורה ביורוליג) רלוונטית אסטרטגית לחישוב הרישיון של ירושלים — מתמטיקת המקומות של ישראל ביורוליג משפיעה ישירות על המסלול של ירושלים." }
    ]
  },

  prospects: [
    { player: "Hannes Steinbach", age: "~19", club: "Germany", pos: "F/C (~6'11\")",
      form: { en: "Most consistently projected EU first-rounder; rebounding + physicality", he: "השם האירופי הכי עקבי לסיבוב ראשון; ריבאונד + פיזיות" },
      rec: { en: "Monitor — likely NBA-bound; EL fallback if he stays", he: "מעקב — צפוי ל-NBA; חלופת יורוליג אם יישאר" } },
    { player: "Sergio De Larrea", age: "~19", club: "Valencia (ESP)", pos: "G",
      form: { en: "High-IQ PnR guard, late-1st projection", he: "גארד פיק-אנד-רול חכם, צפי סוף סיבוב ראשון" },
      rec: { en: "Track for retention / EL minutes", he: "לעקוב לשימור / דקות יורוליג" } },
    { player: "Izan Almansa", age: "~20", club: "ESP", pos: "F (6'9\")",
      form: { en: "Decorated FIBA youth MVP pedigree", he: "עבר מעוטר של MVP בנבחרות הנוער של פיב\"א" },
      rec: { en: "Premium long-term target", he: "יעד פרימיום לטווח ארוך" } },
    { player: "Neoklis Avdalas", age: "~19", club: "Greece", pos: "Wing (6'7\")",
      form: { en: "Large playmaking wing, switchable", he: "וינג מבשל גדל-מידות, יכול להחליף הגנתית" },
      rec: { en: "High-upside watch", he: "מעקב בעל פוטנציאל גבוה" } },
    { player: "Luigi Suigo", age: "19", club: "Italy", pos: "C (7'3\")",
      form: { en: "Declared for 2026 draft; rare size", he: "הכריז על דראפט 2026; מידות נדירות" },
      rec: { en: "Stash / upside play", he: "סטאש / הימור פוטנציאל" } },
    { player: "Alex Samodurov", age: "~19", club: "—", pos: "F",
      form: { en: "Declared for 2026 draft", he: "הכריז על דראפט 2026" },
      rec: { en: "Monitor draft outcome", he: "מעקב אחר תוצאת הדראפט" } },
    { player: "Kusturica", age: "16", club: "Serbia", pos: "—",
      form: { en: "U16 EuroBasket MVP (led Serbia to title)", he: "MVP יורובאסקט עד גיל 16 (הוביל את סרביה לתואר)" },
      rec: { en: "Long-horizon — flag for academy pipeline", he: "טווח ארוך — לסמן לצינור האקדמיה" } }
  ],

  coaching: [
    { club: "ASVEL (LNB/EL)", reliability: "B/C",
      movement: { en: "HC change", he: "חילופי מאמן" },
      detail: { en: "Pierric Poupet out after 5 yrs; Tony Parker expected to take over (~€1.2M/yr).", he: "פייריק פופה בחוץ אחרי 5 שנים; טוני פארקר צפוי להחליפו (~1.2 מ' אירו לעונה)." } },
    { club: "Hapoel Jerusalem", reliability: "B",
      movement: { en: "HC in", he: "מאמן נכנס" },
      detail: { en: "Sasa Obradović, 3 yrs (Jerusalem per stronger sources; Tel Aviv per one).", he: "סאשא אובראדוביץ', 3 שנים (ירושלים לפי מקורות חזקים יותר; תל אביב לפי אחד)." } },
    { club: "Fenerbahçe", reliability: "A",
      movement: { en: "Stability watch", he: "מעקב יציבות" },
      detail: { en: "Jasikevičius vocal on coaching-pressure culture post-F4.", he: "יאסיקביצ'יוס מדבר על תרבות הלחץ על מאמנים אחרי הפיינל פור." } },
    { club: "EuroLeague (governance)", reliability: "B",
      movement: { en: "Structure", he: "מבנה" },
      detail: { en: "20-team format; Dubai 5-yr wildcard; possible franchise model 2027-28; Hapoel Jerusalem 2-yr license bid (~June 16).", he: "פורמט 20 קבוצות; כרטיס פראי 5 שנים לדובאי; ייתכן מודל זכייניות 2027-28; בקשת רישיון לשנתיים של הפועל ירושלים (~16 ביוני)." } }
  ],

  analytics: [
    { en: "Title-team profile (Olympiacos): championship built on late-game half-court execution and veteran shot-making (Fournier/Peters) over pace — a 'playoff-offense' template.",
      he: "פרופיל קבוצת התואר (אולימפיאקוס): אליפות שנבנתה על ביצוע חצי-מגרש בסיומי משחק וקליעת ותיקים (פורנייה/פיטרס) על פני קצב — תבנית 'התקפת פלייאוף'." },
    { en: "Most efficient finishers (FA signal): Codi Miller-McIntyre (league assist leader ~7.2 apg) is the highest-leverage offensive engine on the open market.",
      he: "המסיימים היעילים (איתות שוק חופשי): קודי מילר-מקינטייר (מוביל הליגה בבישולים ~7.2) הוא מנוע ההתקפה בעל המינוף הגבוה ביותר בשוק." },
    { en: "Biggest statistical trend: large playmaking wings (Avdalas archetype) and rim-running 7-footers (Suigo, Steinbach) dominate the prospect board — market repricing size + creation.",
      he: "המגמה הסטטיסטית הגדולה: וינגים מבשלים גדולים (טיפוס אבדאלאס) וענקי 2.10+ רצי-סל (סואיגו, שטיינבך) שולטים בלוח הטאלנטים — השוק מתמחר מחדש מידות + יצירה." },
    { en: "Note: live Best-Offense / Best-Defense / Pace leaderboards require a fresh pull from EuroLeague official stats / Hack-a-Stat / Data4Basket — available on request rather than presenting stale numbers.",
      he: "הערה: לוחות מובילים בהתקפה/הגנה/קצב דורשים משיכה עדכנית מ-EuroLeague Stats / Hack-a-Stat / Data4Basket — זמין לבקשה במקום הצגת נתונים ישנים." }
  ],

  mustWatch: [
    { matchup: { en: "ACB Quarterfinal game(s)", he: "משחק(י) רבע גמר ACB" }, competition: { en: "Liga Endesa playoffs", he: "פלייאוף ליגה אנדסה" },
      why: { en: "Title defense + EL-seeding implications; opening-round momentum", he: "הגנה על התואר + השלכות דירוג יורוליג; מומנטום סיבוב פותח" } },
    { matchup: { en: "LKL Final — Žalgiris vs TBD", he: "גמר LKL — ז'לגיריס מול יריבה" }, competition: { en: "Lithuania", he: "ליטא" },
      why: { en: "Best-of-5 championship live", he: "אליפות עד 3 ניצחונות בשידור" } },
    { matchup: { en: "Maccabi Tel Aviv vs Hapoel Be'er Sheva", he: "מכבי תל אביב מול הפועל באר שבע" }, competition: { en: "Israel Super League", he: "ליגת העל הישראלית" },
      why: { en: "Maccabi rotation read post-extension news", he: "קריאת רוטציה של מכבי אחרי חדשות ההארכה" } },
    { matchup: { en: "Italy LBA / Greece GBL playoff fixture", he: "משחק פלייאוף איטליה/יוון" }, competition: { en: "Domestic", he: "מקומי" },
      why: { en: "Contender form check (confirm slate)", he: "בדיקת כושר מועמדות (לאמת לוח)" } },
    { matchup: { en: "BBL / BSL playoff fixture", he: "משחק פלייאוף גרמניה/טורקיה" }, competition: { en: "Domestic", he: "מקומי" },
      why: { en: "Late-round positioning", he: "מיצוב בשלב מתקדם" } }
  ],

  strategic: {
    opportunities: [
      { en: "Codi Miller-McIntyre window: a top-tier creator on the market with multiple suitors but no signed deal confirmed — move decisively in 7-10 days before the auction inflates.",
        he: "חלון קודי מילר-מקינטייר: יוצר משחק עילי בשוק עם מחזרים רבים אך ללא חוזה חתום מאושר — לפעול בנחישות תוך 7-10 ימים לפני שהמכרז מתנפח." },
      { en: "The Valančiūnas waiver play: Denver's ~July 8 deadline + cap pressure makes a buyout plausible. A patient EL center-needy club (or Hapoel Jerusalem, if licensed) could land elite size at a discount.",
        he: "מהלך השחרור של ולאנצ'יונאס: דדליין דנבר ~8 ביולי + לחץ שכר הופכים שחרור לסביר. מועדון יורוליג סבלני שזקוק לסנטר (או הפועל ירושלים, אם תקבל רישיון) יכול להשיג מידות עילית בהנחה." },
      { en: "Shallow 2026 draft = retention arbitrage: locking up your own U-21 core now (the Maccabi/Jerusalem extension model) is cheaper than buying it back in 12 months.",
        he: "דראפט 2026 דליל = ארביטראז' שימור: לנעול עכשיו את ליבת ה-U21 שלך (מודל ההארכות של מכבי/ירושלים) זול מלקנות אותה מחדש בעוד שנה." }
    ],
    trends: [
      { en: "Franchise-ization of the EuroLeague (possible 2027-28) — long-term wildcards (Dubai 5yr) signal a shift from sporting-merit to stable-equity membership.",
        he: "מעבר היורוליג למודל זכייניות (אפשרי 2027-28) — כרטיסים פראיים ארוכי-טווח (דובאי 5 שנים) מאותתים מעבר מזכאות ספורטיבית לחברות הון יציבה." },
      { en: "Coaching volatility as the norm — 6 in-season EL firings; stability is now a recruiting edge with coaches and players.",
        he: "תנודתיות מאמנים כנורמה — 6 פיטורים בתוך עונת היורוליג; יציבות היא כעת יתרון גיוס מול מאמנים ושחקנים." },
      { en: "Positional size + creation premium — wings who run offense and mobile 7-footers are the most contested prospect profiles.",
        he: "פרמיה על מידות + יצירה — וינגים שמנהלים התקפה וענקי 2.10+ ניידים הם פרופילי הטאלנט הכי מבוקשים." }
    ],
    risks: [
      { en: "June 16 licensing decision is binary for Hapoel Jerusalem. Roster/budget plans are partly contingent on EL admission — a 'no' forces a pivot to a EuroCup-tier build.",
        he: "החלטת הרישיון ב-16 ביוני בינארית עבור הפועל ירושלים. תכניות סגל/תקציב תלויות חלקית בקבלה ליורוליג — 'לא' מאלץ פנייה לבנייה ברמת יורוקאפ." },
      { en: "Source conflict on Obradović's destination (Jerusalem vs Tel Aviv) — do not finalize competitive-response decisions until confirmed.",
        he: "סתירת מקורות לגבי יעד אובראדוביץ' (ירושלים מול תל אביב) — לא לסגור החלטות תגובה תחרותית עד לאימות." },
      { en: "Monaco financial pressure (Mike James domino): a marquee budget tightening could push a wave of mid-tier FAs to market at once, inflating prices.",
        he: "לחץ כספי במונאקו (אפקט הדומינו של מייק ג'יימס): הידוק תקציב בולט עלול לדחוף גל של חופשיים בדרג הביניים לשוק בבת אחת ולנפח מחירים." }
    ]
  },

  openItems: [
    { en: "2026 Israeli Winner League champion (Jerusalem vs Maccabi) — unverified.", he: "אלופת ליגת ווינר 2026 (ירושלים מול מכבי) — לא מאומת." },
    { en: "Obradović → Jerusalem vs Tel Aviv — conflicting sources.", he: "אובראדוביץ' → ירושלים מול תל אביב — מקורות סותרים." },
    { en: "Confirmed status (official vs rumor) on Miller-McIntyre→Olympiacos and Brooks→ASVEL.", he: "סטטוס מאומת (רשמי מול שמועה) של מילר-מקינטייר→אולימפיאקוס ו-ברוקס→אסוול." },
    { en: "Domestic finals results (LBA, GBL, BSL, BBL) — not verified today.", he: "תוצאות גמרים מקומיים (איטליה, יוון, טורקיה, גרמניה) — לא אומתו היום." },
    { en: "EuroLeague final 1–10 regular standings + Final Four box scores — pull from official stats.", he: "טבלת יורוליג סופית 1–10 + נתוני בוקס פיינל פור — למשוך מהסטטיסטיקה הרשמית." }
  ],

  sources: [
    { title: "EuroLeague transfer market 2026 (Basketnews, 06/02)", url: "https://basketnews.com/news-248207-euroleague-transfer-market-2026-rosters-signings-rumors.html" },
    { title: "Olympiacos crowned 2026 EuroLeague champions (GreekReporter)", url: "https://greekreporter.com/2026/05/25/olympiacos-euroleague-champion-athens-final/" },
    { title: "2026 EuroLeague Final Four (Wikipedia)", url: "https://en.wikipedia.org/wiki/2026_EuroLeague_Final_Four" },
    { title: "Hapoel Jerusalem pushes for EuroLeague license, agrees Obradovic (Sportando)", url: "https://sportando.basketball/en/hapoel-jerusalem-pushes-for-euroleague-license-agrees-deal-with-sasa-obradovic/" },
    { title: "Hapoel Jerusalem pushes for EuroLeague wildcard, lands coach (Basketnews)", url: "https://basketnews.com/news-248775-hapoel-jerusalem-pushes-for-euroleague-wildcard-lands-experienced-coach.html" },
    { title: "Rytas Vilnius win first BCL title in OT (Champions League / FIBA)", url: "https://www.championsleague.basketball/en/news/final-four-final-press-release" },
    { title: "Adam Mokoka named 2026 EuroCup Finals MVP (EuroCup)", url: "https://www.euroleaguebasketball.net/en/eurocup/news/adam-mokoka-is-chosen-as-the-2026-eurocup-finals-mvp/" },
    { title: "2026 ACB Playoffs (Wikipedia)", url: "https://en.wikipedia.org/wiki/2026_ACB_Playoffs" },
    { title: "2025–26 LKL season (Wikipedia)", url: "https://en.wikipedia.org/wiki/2025%E2%80%9326_LKL_season" },
    { title: "Maccabi Rapyd Tel Aviv roster/news (Basketnews)", url: "https://basketnews.com/teams/636-maccabi-rapyd-tel-aviv.html" },
    { title: "Winner League Finals R2: Hapoel Jerusalem hold off Maccabi (Eurobasket)", url: "https://www.eurobasket.com/Israel/news/937736/Winner-League-Round-2-of-Finals-Hapoel-Jerusalem-hold-off-Maccabi-Tel-Aviv" },
    { title: "EuroLeague expands to 20 clubs; Valencia and Dubai (Eurohoops)", url: "https://www.eurohoops.net/en/euroleague/1831298/euroleague-expands-to-20-clubs-valencia-and-dubai-expected-to-join/" },
    { title: "EuroLeague franchise model possible 2027-28 (Eurohoops)", url: "https://www.eurohoops.net/en/euroleague/1964397/euroleague-held-a-meeting-with-non-shareholders-transformation-into-franchises-possible-in-the-2027-28-season/" },
    { title: "2026 NBA Draft: Top International Prospects (NBADraft.net)", url: "https://www.nbadraft.net/2026-nba-draft-top-international-prospects-early-look/" },
    { title: "Jasikevicius on EuroLeague coaching chaos (Basketnews)", url: "https://basketnews.com/news-247807-sarunas-jasikevicius-blames-society-for-coaching-chaos-in-euroleague.html" }
  ]
};
