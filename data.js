/*
 * Daily intelligence data — bilingual (en / he).
 * Display strings are {en, he}. Proper nouns (player/club names, ages,
 * positions, reliability codes, URLs) stay as plain strings (shown as-is).
 * Freshness discipline: executiveSummary ranks 1-5 are verified last-24/48h
 * items only (cross-checked against source article numbering/dates).
 * Ranks 6-10 are explicitly labeled "Context" with an approximate date —
 * still relevant, but NOT last-24h news, and never blended with it silently.
 * Regenerate this single file each morning to refresh the whole site.
 */
window.DASHBOARD_DATA = {
  meta: {
    dateISO: "2026-07-01",
    dateLabel: { en: "Wednesday, 1 July 2026", he: "יום רביעי, 1 ביולי 2026" },
    generatedAt: "2026-07-01T12:35:00+03:00",
    window: { en: "Last 24–48h (verified) + dated context", he: "24–48 השעות האחרונות (מאומת) + רקע מתוארך" },
    phase: {
      en: "Deep offseason. Genuinely new last-24/48h items are ranked 1-5 below and were cross-checked against source publication order. Items 6-10 are dated background (mid-to-late June) kept for continuity — explicitly labeled 'Context', not breaking news.",
      he: "חלון קיץ עמוק. פריטים חדשים באמת מ-24–48 השעות האחרונות מדורגים 1-5 למטה ואומתו מול סדר פרסום המקורות. פריטים 6-10 הם רקע מתוארך (אמצע-סוף יוני) שנשמר לצורך רצף — מסומן במפורש כ'רקע', לא כחדשות פורצות."
    }
  },

  executiveSummary: [
    { rank: 1, reliability: "A",
      category: { en: "Transfer — last 24-48h", he: "העברה — 24-48 שעות אחרונות" },
      title: { en: "Fenerbahçe completes a stunning 6-player roster overhaul: signs Shane Larkin (ex-Anadolu Efes), Shavon Shields (ex-Olimpia Milano), Braxton Key (ex-Valencia), Marcus Bingham Jr. (ex-UNICS), Trent Forrest (ex-Baskonia) and Ignas Sargiūnas (ex-Rytas) — while parting ways with Bango, Boston, Bacot and Zagars.",
                he: "פנרבחצ'ה משלימה שיפוץ סגל מטלטל של 6 שחקנים: חותמת עם שיין לארקין (לשעבר אנאדולו אפס), שייבון שילדס (לשעבר אולימפיה מילאנו), ברקסטון קי (לשעבר ולנסיה), מרקוס בינגהאם ג'וניור (לשעבר יוניקס), טרנט פורסט (לשעבר בסקוניה) ואיגנס סרגיונאס (לשעבר ריטאס) — תוך פרידה מבנגו, בוסטון, בייקוט וזגארס." } },
    { rank: 2, reliability: "A",
      category: { en: "Transfer — last 24-48h", he: "העברה — 24-48 שעות אחרונות" },
      title: { en: "Shane Larkin forces his Anadolu Efes exit by forgoing his June salary plus a ~$400K buyout (total sacrifice exceeding $2M), ending an 8-year cornerstone run in Istanbul to join Fenerbahçe.",
                he: "שיין לארקין כופה את עזיבתו מאנאדולו אפס תוך ויתור על משכורת יוני ועוד קנס פרישה של כ-400 אלף דולר (ויתור כולל של למעלה מ-2 מיליון דולר), ומסיים כהונה של 8 שנים כעוגן אצל אפס באיסטנבול כדי להצטרף לפנרבחצ'ה." } },
    { rank: 3, reliability: "A",
      category: { en: "Transfer — last 24-48h", he: "העברה — 24-48 שעות אחרונות" },
      title: { en: "Žalgiris Kaunas signs Carsen Edwards to a 1+1 deal, replacing the departing Sylvain Francisco (now at ASVEL); Edwards was the 2024-25 EuroLeague's top scorer (20.4 ppg).",
                he: "ז'לגיריס קאונס חותמת עם קארסן אדוארדס בחוזה 1+1, במקום סילבן פרנסיסקו העוזב (כעת באסוול); אדוארדס היה מלך הקליעה של היורוליג בעונת 2024-25 (20.4 נק' לערב)." } },
    { rank: 4, reliability: "B",
      category: { en: "NBA–EL movement — last 24-48h", he: "תנועת NBA–יורוליג — 24-48 שעות אחרונות" },
      title: { en: "Maxi Kleber (LA Lakers) is exploring a EuroLeague move as an unrestricted NBA free agent, per Basketnews sources — increasingly unlikely to return to the NBA next season.",
                he: "מקסי קלבר (לוס אנג'לס לייקרס) בוחן מעבר ליורוליג כחופשי לא-מוגבל ב-NBA, לפי מקורות Basketnews — סיכוי הולך וקטן שישוב ל-NBA בעונה הבאה." } },
    { rank: 5, reliability: "B",
      category: { en: "NBA–EL movement — last 24-48h", he: "תנועת NBA–יורוליג — 24-48 שעות אחרונות" },
      title: { en: "Isaac Bonga (Partizan) is drawing growing EuroLeague interest while also weighing a $875K opt-out to join the Detroit Pistons around July 20, right after NBA Summer League.",
                he: "יצחק בונגה (פרטיזן) מושך עניין גובר ביורוליג, ובמקביל שוקל מימוש סעיף יציאה של 875 אלף דולר כדי להצטרף לדטרויט פיסטונס בסביבות 20 ביולי, מיד אחרי ליגת הקיץ של ה-NBA." } },
    { rank: 6, reliability: "A",
      category: { en: "Context — confirmed ~June 26-27", he: "רקע — אושר ~26-27 ביוני" },
      title: { en: "[Context, not last-24h] EuroLeague confirmed its 20-team field for 2026-27; Hapoel Jerusalem was NOT admitted, Hapoel Tel Aviv retains its spot; season tips off September 24, pending ECA ratification July 7.",
                he: "[רקע, לא מ-24 השעות האחרונות] יורוליג אישרה הרכב 20 קבוצות ל-2026-27; הפועל ירושלים לא התקבלה, הפועל תל אביב שומרת על מקומה; העונה נפתחת ב-24 בספטמבר, בכפוף לאשרור ECA ב-7 ביולי." } },
    { rank: 7, reliability: "A",
      category: { en: "Context — confirmed ~June 25", he: "רקע — אושר ~25 ביוני" },
      title: { en: "[Context, not last-24h] Codi Miller-McIntyre's official 3-year deal (2+1) with Olympiacos (~€2M+/yr) was confirmed in late June.",
                he: "[רקע, לא מ-24 השעות האחרונות] החוזה הרשמי של קודי מילר-מקינטייר ל-3 שנים (2+1) עם אולימפיאקוס (כ-2 מיליון אירו+ לעונה) אושר בסוף יוני." } },
    { rank: 8, reliability: "A",
      category: { en: "Context — confirmed mid-June", he: "רקע — אושר באמצע יוני" },
      title: { en: "[Context, not last-24h] Sasa Obradović was officially unveiled as Hapoel Jerusalem head coach (through 2028-29) for its 2026-27 EuroCup campaign.",
                he: "[רקע, לא מ-24 השעות האחרונות] סאשא אובראדוביץ' הוצג רשמית כמאמן הראשי של הפועל ירושלים (עד 2028-29) לקראת עונת היורוקאפ 2026-27." } },
    { rank: 9, reliability: "A",
      category: { en: "Context — confirmed June 30", he: "רקע — אושר ב-30 ביוני" },
      title: { en: "[Context, ~48h+] Mike James officially exited AS Monaco after 5 years, entering unrestricted free agency amid a brewing legal dispute over unpaid wages.",
                he: "[רקע, 48+ שעות] מייק ג'יימס עזב רשמית את מונאקו אחרי 5 שנים, ונכנס לחופשי מלא על רקע מחלוקת משפטית מתפתחת סביב שכר שלא שולם." } },
    { rank: 10, reliability: "A",
      category: { en: "Context — concluded by ~June 28", he: "רקע — הסתיים עד ~28 ביוני" },
      title: { en: "[Context, not last-24h] Domestic titles already decided: Valencia Basket won the 2026 ACB title; Žalgiris Kaunas swept to its 26th LKL title.",
                he: "[רקע, לא מ-24 השעות האחרונות] תארים מקומיים כבר הוכרעו: ולנסיה בסקט זכתה בתואר ה-ACB 2026; ז'לגיריס קאונס גרפה לתואר ה-LKL ה-26 שלה." } }
  ],

  transfers: [
    { player: "Shane Larkin", current: "Anadolu Efes", destination: "Fenerbahçe Beko", reliability: "A", highlight: "el",
      status: { en: "Official — last 48h", he: "רשמי — 48 שעות אחרונות" },
      notes: { en: "Forwent June salary + ~$400K buyout (total sacrifice $2M+) to force the exit", he: "ויתר על משכורת יוני + קנס של כ-400 אלף דולר (ויתור כולל 2 מיליון+) כדי לכפות את היציאה" } },
    { player: "Shavon Shields", current: "Olimpia Milano", destination: "Fenerbahçe Beko", reliability: "A", highlight: "el",
      status: { en: "Official — last 48h", he: "רשמי — 48 שעות אחרונות" }, notes: { en: "Part of Fenerbahçe's 6-player overhaul", he: "חלק משיפוץ הסגל בן 6 השחקנים בפנרבחצ'ה" } },
    { player: "Braxton Key", current: "Valencia Basket", destination: "Fenerbahçe Beko", reliability: "A", highlight: "el",
      status: { en: "Official — last 48h", he: "רשמי — 48 שעות אחרונות" }, notes: { en: "Just won the Spanish/ACB title with Valencia", he: "זכה זה עתה בתואר הספרדי/ACB עם ולנסיה" } },
    { player: "Marcus Bingham Jr.", current: "UNICS", destination: "Fenerbahçe Beko", reliability: "A", highlight: "el",
      status: { en: "Official — last 48h", he: "רשמי — 48 שעות אחרונות" }, notes: { en: "", he: "" } },
    { player: "Trent Forrest", current: "Baskonia", destination: "Fenerbahçe Beko", reliability: "A", highlight: "el",
      status: { en: "Official — last 48h", he: "רשמי — 48 שעות אחרונות" }, notes: { en: "", he: "" } },
    { player: "Ignas Sargiūnas", current: "Rytas", destination: "Fenerbahçe Beko", reliability: "A", highlight: "el",
      status: { en: "Official — last 48h", he: "רשמי — 48 שעות אחרונות" }, notes: { en: "", he: "" } },
    { player: "Carsen Edwards", current: "Virtus Bologna", destination: "Žalgiris Kaunas (1+1)", reliability: "A", highlight: "el",
      status: { en: "Official — last 48h", he: "רשמי — 48 שעות אחרונות" }, notes: { en: "Replaces Sylvain Francisco; was 2024-25 EuroLeague's top scorer (20.4 ppg)", he: "מחליף את סילבן פרנסיסקו; היה מלך הקליעה של היורוליג 2024-25 (20.4 נק')" } },
    { player: "Maxi Kleber", current: "LA Lakers (NBA)", reliability: "B", highlight: "nba",
      destination: { en: "EuroLeague market (exploring)", he: "שוק היורוליג (בוחן)" },
      status: { en: "Strong Rumor — last 48h", he: "שמועה חזקה — 48 שעות אחרונות" },
      notes: { en: "Unrestricted NBA free agent; increasingly unlikely to stay in the NBA", he: "חופשי לא-מוגבל ב-NBA; סיכוי הולך וקטן שיישאר ב-NBA" } },
    { player: "Isaac Bonga", current: "Partizan", reliability: "B", highlight: "nba",
      destination: { en: "Detroit Pistons (NBA) or EuroLeague", he: "דטרויט פיסטונס (NBA) או יורוליג" },
      status: { en: "Advanced Negotiations — last 48h", he: "מו״מ מתקדם — 48 שעות אחרונות" },
      notes: { en: "$875K opt-out decision expected ~July 20, after NBA Summer League", he: "החלטת מימוש סעיף יציאה (875 אלף דולר) צפויה ~20 ביולי, אחרי ליגת הקיץ" } },
    { player: "Codi Miller-McIntyre", current: "Crvena Zvezda", destination: "Olympiacos (3yr, 2+1)", reliability: "A", highlight: "el",
      status: { en: "Official — context, ~June 25", he: "רשמי — רקע, ~25 ביוני" }, notes: { en: "~€2M+/yr", he: "כ-2 מיליון אירו+ לעונה" } },
    { player: "Jonas Valančiūnas", current: "Denver Nuggets (NBA)", destination: "Žalgiris Kaunas", reliability: "B", highlight: "nba",
      status: { en: "Advanced Negotiations — context", he: "מו״מ מתקדם — רקע" }, notes: { en: "Denver decision deadline July 8", he: "דדליין החלטת דנבר 8 ביולי" } },
    { player: "Mike James", current: "AS Monaco", reliability: "A", highlight: "el",
      destination: { en: "Free agent (open market)", he: "חופשי (שוק פתוח)" },
      status: { en: "Official departure — context, June 30", he: "עזיבה רשמית — רקע, 30 ביוני" },
      notes: { en: "Unpaid-wages dispute with Monaco brewing", he: "מחלוקת שכר שלא שולם עם מונאקו מתפתחת" } }
  ],

  euroleague: {
    champion: { en: "2025-26 season (concluded): Olympiacos def. Real Madrid 92-85 (Athens, 24 May). Final Four MVP: Evan Fournier.",
                he: "עונת 2025-26 (הסתיימה): אולימפיאקוס ניצחה את ריאל מדריד 92-85 (אתונה, 24 במאי). MVP הפיינל פור: אוון פורנייה." },
    keyNews: [
      { en: "[Last 48h] Fenerbahçe's 6-player overhaul (Larkin, Shields, Key, Bingham Jr., Forrest, Sargiūnas) is the biggest single roster move of the offseason so far — a clear third-title push for 2026-27.",
        he: "[48 שעות אחרונות] שיפוץ הסגל של 6 השחקנים בפנרבחצ'ה (לארקין, שילדס, קי, בינגהאם ג'וניור, פורסט, סרגיונאס) הוא מהלך הסגל הגדול ביותר בחלון הקיץ עד כה — דחיפה ברורה לתואר שלישי ב-2026-27." },
      { en: "[Context, ~June 26-27] Board confirmed the 20-team field for 2026-27 (season starts Sept 24); Hapoel Jerusalem rejected, Hapoel Tel Aviv retained.",
        he: "[רקע, ~26-27 ביוני] הדירקטוריון אישר הרכב 20 קבוצות ל-2026-27 (העונה נפתחת 24 בספטמבר); הפועל ירושלים נדחתה, הפועל תל אביב נשארה." },
      { en: "[Context, ~late May] JL Bourg-en-Bresse renounced its earned EuroLeague spot for financial/venue reasons, opting for a long-term EuroCup deal instead.",
        he: "[רקע, ~סוף מאי] JL בורג-אן-בראס ויתרה על מקומה המובטח ביורוליג מסיבות כספיות/מתחם, ובחרה בהסכם ארוך טווח ליורוקאפ במקום." }
    ],
    standings: [
      { pos: 1, team: "Olympiacos", note: { en: "2025-26 Champion", he: "אלופת 2025-26" } },
      { pos: 2, team: "Real Madrid", note: { en: "2025-26 Runner-up", he: "סגנית 2025-26" } },
      { pos: 3, team: "Valencia Basket", note: { en: "2025-26 Semifinalist; now 2026 ACB champion", he: "חצי גמר 2025-26; כעת אלופת ACB 2026" } },
      { pos: 4, team: "Fenerbahçe Beko", note: { en: "2025-26 Semifinalist; now overhauling its roster for 2026-27", he: "חצי גמר 2025-26; כעת משפצת את הסגל לקראת 2026-27" } }
    ],
    mvp: { en: "Evan Fournier (Olympiacos) — 2025-26 Final Four MVP.",
           he: "אוון פורנייה (אולימפיאקוס) — MVP הפיינל פור 2025-26." }
  },

  domestic: [
    { league: "Turkey (BSL)", reliability: "A",
      status: { en: "Offseason — major transfer activity (last 48h)", he: "חוץ-עונה — פעילות העברות משמעותית (48 שעות אחרונות)" },
      note: { en: "Anadolu Efes loses cornerstone Shane Larkin to rival Fenerbahçe in a stunning move.", he: "אנאדולו אפס מאבדת את העוגן שיין לארקין ליריבתה פנרבחצ'ה במהלך מפתיע." } },
    { league: "Lithuania (LKL)", reliability: "A",
      status: { en: "Season concluded; active in transfer market", he: "העונה הסתיימה; פעילה בשוק ההעברות" },
      note: { en: "Žalgiris won its 26th LKL title and immediately reloaded, signing Carsen Edwards.", he: "ז'לגיריס זכתה בתואר ה-LKL ה-26 שלה ומיד נטענה מחדש בהחתמת קארסן אדוארדס." } },
    { league: "Spain (ACB)", reliability: "A",
      status: { en: "Season concluded", he: "העונה הסתיימה" },
      note: { en: "Valencia Basket champion (2nd title, first in 9 yrs); Real Madrid upset in QF by La Laguna Tenerife.", he: "ולנסיה בסקט אלופה (תואר שני, ראשון מזה 9 שנים); ריאל מדריד הופתעה ברבע הגמר מול לה לגונה טנריפה." } },
    { league: "Israel (Winner)", reliability: { en: "C — unverified", he: "C — לא מאומת" },
      status: { en: "2025-26 champion not confirmed", he: "אלופת 2025-26 לא אושרה" },
      note: { en: "Playoff references include Hapoel Jerusalem and Maccabi Tel Aviv; a definitive champion could not be verified.", he: "האזכורים מהפלייאוף כוללים את הפועל ירושלים ומכבי תל אביב; אלופה סופית לא ניתנה לאימות." } },
    { league: "Italy (LBA)", reliability: { en: "C — unverified", he: "C — לא מאומת" },
      status: { en: "Season status not confirmed", he: "סטטוס העונה לא אושר" },
      note: { en: "Not verified this window.", he: "לא אומת בחלון הזה." } },
    { league: "Greece (GBL)", reliability: { en: "C — unverified", he: "C — לא מאומת" },
      status: { en: "Season status not confirmed", he: "סטטוס העונה לא אושר" },
      note: { en: "Panathinaikos made its first signing of the Željko Obradović era (Moustapha Fall, ~June 25) — league final not verified.", he: "פנאתינאיקוס ביצעה את החתימה הראשונה בעידן זליקו אובראדוביץ' (מוסטפא פאל, ~25 ביוני) — גמר הליגה לא אומת." } },
    { league: "Germany (BBL)", reliability: { en: "C — unverified", he: "C — לא מאומת" },
      status: { en: "Season status not confirmed", he: "סטטוס העונה לא אושר" },
      note: { en: "Not verified this window.", he: "לא אומת בחלון הזה." } },
    { league: "France (LNB)", reliability: "B",
      status: { en: "Offseason — transfer activity", he: "חוץ-עונה — פעילות העברות" },
      note: { en: "ASVEL lands Sylvain Francisco (ex-Barcelona/Žalgiris situation).", he: "אסוול חותמת עם סילבן פרנסיסקו." } },
    { league: "ABA / VTB", reliability: "B",
      status: { en: "Offseason — transfer activity", he: "חוץ-עונה — פעילות העברות" },
      note: { en: "Partizan's Isaac Bonga drawing EuroLeague interest amid a possible NBA return.", he: "יצחק בונגה מפרטיזן מושך עניין ביורוליג על רקע אפשרות לשוב ל-NBA." } }
  ],

  israel: {
    winnerLeague: { en: "Playoff references include Hapoel Jerusalem and Maccabi Tel Aviv into May 2026; a confirmed 2025-26 champion was NOT verifiable — still the top open item for Israeli basketball.",
                    he: "האזכורים מהפלייאוף כוללים את הפועל ירושלים ומכבי תל אביב עד מאי 2026; אלופת 2025-26 מאושרת לא ניתנה לאימות — עדיין הפריט הפתוח המרכזי בכדורסל הישראלי." },
    hapoelJerusalem: [
      { en: "[Context, ~June 26-27] EuroLeague bid rejected: the club was not included in the confirmed 20-team field for 2026-27.",
        he: "[רקע, ~26-27 ביוני] בקשת היורוליג נדחתה: המועדון לא נכלל בהרכב 20 הקבוצות המאושר ל-2026-27." },
      { en: "[Context, mid-June] Sasa Obradović officially unveiled as head coach on a long-term deal through 2028-29, replacing Yonatan Alon — for the club's 2026-27 EuroCup campaign.",
        he: "[רקע, אמצע יוני] סאשא אובראדוביץ' הוצג רשמית כמאמן הראשי בחוזה ארוך טווח עד 2028-29, במקום יונתן אלון — לקראת עונת היורוקאפ 2026-27." }
    ],
    maccabi: [
      { en: "Maccabi Tel Aviv retains its EuroLeague spot in the confirmed 2026-27, 20-team field.", he: "מכבי תל אביב שומרת על מקומה ביורוליג בהרכב המאושר של 20 הקבוצות ל-2026-27." },
      { en: "Will Rayman extended 3 yrs (through 2028-29) — continuity move under HC Oded Kattash.", he: "וויל ריימן הוארך ל-3 שנים (עד 2028-29) — מהלך המשכיות תחת המאמן עודד קטש." }
    ],
    other: [
      { en: "Hapoel Tel Aviv retains its EuroLeague spot in the confirmed 2026-27 field.", he: "הפועל תל אביב שומרת על מקומה ביורוליג בהרכב המאושר ל-2026-27." }
    ]
  },

  prospects: [
    { player: "Hannes Steinbach", age: "~19", club: "Germany", pos: "F/C (~6'11\")",
      form: { en: "Most consistently projected EU first-rounder; rebounding + physicality", he: "השם האירופי הכי עקבי לסיבוב ראשון; ריבאונד + פיזיות" },
      rec: { en: "Monitor — likely NBA-bound; EL fallback if he stays", he: "מעקב — צפוי ל-NBA; חלופת יורוליג אם יישאר" } },
    { player: "Sergio De Larrea", age: "~19", club: "Valencia (ESP)", pos: "G",
      form: { en: "High-IQ PnR guard; club just won the 2026 ACB title", he: "גארד פיק-אנד-רול חכם; המועדון זכה זה עתה בתואר ה-ACB 2026" },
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
    { club: "Fenerbahçe", reliability: "A",
      movement: { en: "Roster strategy (last 48h)", he: "אסטרטגיית סגל (48 שעות אחרונות)" },
      detail: { en: "Six-player overhaul signals an all-in push for a third EuroLeague title in 2026-27.", he: "שיפוץ סגל בן שישה שחקנים מאותת על דחיפה כוללת לתואר יורוליג שלישי ב-2026-27." } },
    { club: "Hapoel Jerusalem", reliability: "A",
      movement: { en: "HC confirmed (context)", he: "מאמן אושר (רקע)" },
      detail: { en: "Sasa Obradović officially unveiled, long-term deal through 2028-29, replacing Yonatan Alon.", he: "סאשא אובראדוביץ' הוצג רשמית, חוזה ארוך טווח עד 2028-29, במקום יונתן אלון." } },
    { club: "Panathinaikos", reliability: "A",
      movement: { en: "First signing under new coach (context, ~June 25)", he: "החתימה הראשונה תחת המאמן החדש (רקע, ~25 ביוני)" },
      detail: { en: "Željko Obradović's first move was landing Moustapha Fall (ex-Olympiacos) on a 2+1 deal.", he: "המהלך הראשון של זליקו אובראדוביץ' היה החתמת מוסטפא פאל (לשעבר אולימפיאקוס) בחוזה 2+1." } },
    { club: "EuroLeague (governance)", reliability: "A",
      movement: { en: "Structure (context)", he: "מבנה (רקע)" },
      detail: { en: "20-team field confirmed for 2026-27, pending ECA General Assembly ratification July 7; season starts September 24.", he: "הרכב 20 קבוצות אושר ל-2026-27, בכפוף לאשרור באסיפת ECA ב-7 ביולי; העונה נפתחת ב-24 בספטמבר." } }
  ],

  analytics: [
    { en: "Fenerbahçe's spend pattern (6 incoming, 4 outgoing, headlined by a $2M+ Larkin buyout) is the clearest 'all-in' signal of the offseason — a title-or-bust roster reset rather than incremental tinkering.",
      he: "דפוס ההוצאה של פנרבחצ'ה (6 נכנסים, 4 יוצאים, בראשות קנס לארקין של 2 מיליון+ דולר) הוא איתות ה'הכל על הקלף' הברור ביותר של חלון הקיץ — איפוס סגל של תואר-או-כלום, לא כיוונון הדרגתי." },
    { en: "NBA-to-EuroLeague flow is picking up at the margins (Kleber, Bonga's dual-market flirtation) even as the marquee name (Valančiūnas) remains unresolved — a sign the pipeline is broader than one headline transfer.",
      he: "זרימת NBA-ליורוליג מתגברת בשוליים (קלבר, החיזור הכפול של בונגה) גם כשהשם המוביל (ולאנצ'יונאס) עדיין לא נפתר — סימן שהצינור רחב יותר מהעברה כותרת אחת." },
    { en: "Biggest statistical trend: large playmaking wings (Avdalas archetype) and rim-running 7-footers (Suigo, Steinbach) dominate the prospect board — market repricing size + creation.",
      he: "המגמה הסטטיסטית הגדולה: וינגים מבשלים גדולים (טיפוס אבדאלאס) וענקי 2.10+ רצי-סל (סואיגו, שטיינבך) שולטים בלוח הטאלנטים — השוק מתמחר מחדש מידות + יצירה." },
    { en: "Note: live Best-Offense / Best-Defense / Pace leaderboards require a fresh pull from EuroLeague official stats / Hack-a-Stat / Data4Basket — available on request rather than presenting stale numbers.",
      he: "הערה: לוחות מובילים בהתקפה/הגנה/קצב דורשים משיכה עדכנית מ-EuroLeague Stats / Hack-a-Stat / Data4Basket — זמין לבקשה במקום הצגת נתונים ישנים." }
  ],

  mustWatch: [
    { matchup: { en: "No club fixtures today — deep offseason across EuroLeague and domestic leagues", he: "אין משחקי מועדונים היום — חלון קיץ עמוק ביורוליג ובליגות המקומיות" },
      competition: { en: "—", he: "—" },
      why: { en: "The only live competitive basketball this week is the national-team FIBA window (see below)", he: "הכדורסל התחרותי החי היחיד השבוע הוא חלון הנבחרות של פיב״א (ראו למטה)" } },
    { matchup: { en: "Lithuania vs Great Britain", he: "ליטא נגד בריטניה הגדולה" },
      competition: { en: "FIBA national-team window, 1 July", he: "חלון נבחרות פיב״א, 1 ביולי" },
      why: { en: "Same-day fixture in the ongoing FIBA qualifying window", he: "משחק מאותו יום בחלון ההעפלה השוטף של פיב״א" } },
    { matchup: { en: "Spain vs Denmark", he: "ספרד נגד דנמרק" },
      competition: { en: "FIBA national-team window, 1 July", he: "חלון נבחרות פיב״א, 1 ביולי" },
      why: { en: "Same-day fixture; Spain fields several ACB-champion Valencia players", he: "משחק מאותו יום; ספרד מעמידה מספר שחקנים מוולנסיה, אלופת ה-ACB" } }
  ],

  strategic: {
    opportunities: [
      { en: "Mike James on the open market: EuroLeague's all-time leading scorer and a former MVP is unattached with no signed destination — a rare, high-impact free agent available immediately, legal dispute notwithstanding.",
        he: "מייק ג'יימס בשוק הפתוח: מוביל הקלעים ההיסטורי של היורוליג ולשעבר MVP הוא ללא מועדון וללא יעד חתום — חופשי נדיר בעל השפעה גבוהה, זמין מיידית, על אף המחלוקת המשפטית." },
      { en: "Maxi Kleber and Isaac Bonga both represent low-cost, immediate-impact NBA-to-Europe adds for clubs willing to move fast while their markets are still open.",
        he: "מקסי קלבר ויצחק בונגה מייצגים שניהם תוספות NBA-לאירופה בעלות השפעה מיידית ועלות נמוכה, עבור מועדונים שמוכנים לפעול מהר בזמן שהשוק שלהם עדיין פתוח." },
      { en: "Anadolu Efes now has an open backcourt void after Larkin's exit — a motivated buyer could negotiate favorable terms with a club forced into an unplanned rebuild.",
        he: "לאנאדולו אפס יש כעת חלל פתוח בגארדים אחרי עזיבת לארקין — קונה מוטיבציה יכול לנהל מו״מ בתנאים נוחים מול מועדון שנאלץ לבנייה מחדש לא מתוכננת." }
    ],
    trends: [
      { en: "Fenerbahçe's willingness to eat a $2M+ buyout for one player signals EuroLeague title-contention spending is escalating even in a 'flat' offseason narrative.",
        he: "הנכונות של פנרבחצ'ה לספוג קנס של 2 מיליון+ דולר עבור שחקן אחד מאותתת שההוצאה על מועמדות לתואר ביורוליג מסלימה גם בנרטיב חלון קיץ 'שטוח'." },
      { en: "EuroLeague admission is now a financial/venue-sustainability decision as much as a sporting one — both JL Bourg's voluntary exit and Hapoel Jerusalem's rejection point the same direction.",
        he: "הקבלה ליורוליג היא כיום החלטה של קיימות כספית/מתחם באותה מידה שהיא החלטה ספורטיבית — גם היציאה מרצון של JL בורג וגם דחיית הפועל ירושלים מצביעות לאותו כיוון." },
      { en: "Positional size + creation premium — wings who run offense and mobile 7-footers are the most contested prospect profiles.",
        he: "פרמיה על מידות + יצירה — וינגים שמנהלים התקפה וענקי 2.10+ ניידים הם פרופילי הטאלנט הכי מבוקשים." }
    ],
    risks: [
      { en: "Two NBA veterans (Kleber, Bonga) exploring EuroLeague simultaneously could compress roster-spot availability for domestic-market free agents at the same salary tier.",
        he: "שני ותיקי NBA (קלבר, בונגה) שבוחנים יורוליג בו-זמנית עלולים לצמצם זמינות מקומות בסגל עבור חופשיים מהשוק המקומי באותה רמת שכר." },
      { en: "Mike James vs. Monaco legal dispute over unpaid wages could set a precedent affecting how clubs structure star-player contracts league-wide.",
        he: "המחלוקת המשפטית בין מייק ג'יימס למונאקו סביב שכר שלא שולם עלולה ליצור תקדים שישפיע על אופן מבנה חוזי כוכבים ברחבי הליגה." },
      { en: "EuroLeague wildcard ambiguity means the final 2026-27 competitive picture is not fully locked until the July 7 ratification.",
        he: "אי-הבהירות סביב כרטיסי הפראי ביורוליג אומרת שהתמונה התחרותית הסופית של 2026-27 לא נעולה לגמרי עד לאשרור ב-7 ביולי." }
    ]
  },

  openItems: [
    { en: "2025-26 Israeli Winner League champion (Jerusalem vs Maccabi) — still unverified.", he: "אלופת ליגת ווינר הישראלית 2025-26 (ירושלים מול מכבי) — עדיין לא מאומת." },
    { en: "Jonas Valančiūnas final signing with Žalgiris — pending Denver's July 8 decision.", he: "החתימה הסופית של ולאנצ'יונאס עם ז'לגיריס — ממתינה להחלטת דנבר ב-8 ביולי." },
    { en: "Isaac Bonga's opt-out decision (Pistons vs EuroLeague) — expected around July 20.", he: "החלטת מימוש סעיף היציאה של בונגה (פיסטונס מול יורוליג) — צפויה בסביבות 20 ביולי." },
    { en: "Maxi Kleber's specific EuroLeague destination — not yet reported.", he: "היעד הספציפי של מקסי קלבר ביורוליג — טרם דווח." },
    { en: "Mike James's next destination and the outcome of the Monaco unpaid-wages dispute — unresolved.", he: "היעד הבא של מייק ג'יימס ותוצאת מחלוקת השכר עם מונאקו — לא נפתר." },
    { en: "Domestic season/final results for Israel, Italy (LBA), Greece (GBL), Turkey (BSL), Germany (BBL) — not verified.", he: "תוצאות עונה/גמר מקומיות בישראל, איטליה, יוון, טורקיה וגרמניה — לא אומתו." }
  ],

  sources: [
    { title: "Fenerbahce reaches Larkin agreement, closes in on Shields, and more (Eurohoops)", url: "https://www.eurohoops.net/en/euroleague/1984433/shane-larkin-reaches-deal-with-fenerbahce-shavon-shields-braxton-key-marcus-bingham-trento-forrest-ignas-sargiunas-euroleague/" },
    { title: "Shane Larkin leaves Efes ahead of move to new team (Basketnews)", url: "https://basketnews.com/news-250886-efes-bids-farewell-to-their-legendary-guard.html" },
    { title: "Fenerbahçe drops a bombshell! Deal with Shane Larkin is done (Fanatik)", url: "https://www.fanatik.com.tr/en/fenerbahce-drops-a-bombshell-deal-with-shane-larkin-is-done-2628514" },
    { title: "Fenerbahce officially parts with Bango, Boston, Bacot and Zagars (Eurohoops)", url: "https://www.eurohoops.net/en/euroleague/1984661/fenerbahce-officially-parts-with-bango-boston-bacot-and-zagars/" },
    { title: "Zalgiris officially sign former All-EuroLeague First Team member — Carsen Edwards (Basketnews)", url: "https://basketnews.com/news-250803-zalgiris-officially-sign-carsen-edwards.html" },
    { title: "Zalgiris Kaunas Reloads: Carsen Edwards Set to Replace Sylvain Francisco (Sportando)", url: "https://sportando.basketball/en/zalgiris-kaunas-reloads-carsen-edwards-set-to-replace-sylvain-francisco/" },
    { title: "Lakers veteran exploring EuroLeague move — Maxi Kleber (Basketnews)", url: "https://basketnews.com/news-250799-lakers-veteran-exploring-euroleague-move.html" },
    { title: "Isaac Bonga eyes key NBA date amid growing EuroLeague interest (Basketnews)", url: "https://basketnews.com/news-250800-isaac-bonga-eyes-key-nba-date-amid-growing-euroleague-interest.html" },
    { title: "EuroLeague confirms all 20 teams for 2026-27 Season (Basketnews)", url: "https://basketnews.com/news-250621-euroleague-confirms-all-20-teams-for-2026-27-season.html" },
    { title: "Codi Miller-McIntyre has a three-year deal with Olympiacos (Eurohoops)", url: "https://www.eurohoops.net/en/euroleague/1972523/codi-miller-mcintyre-has-a-three-year-deal-with-olympiacos/" },
    { title: "Sasa Obradovic officially named head coach for Hapoel Jerusalem (Eurohoops)", url: "https://www.eurohoops.net/en/eurocup/1980794/sasa-obradovic-new-head-coach-hapoel-jerusalem-eurocup/" },
    { title: "Mike James officially enters free agency after five years with Monaco (Eurohoops)", url: "https://www.eurohoops.net/en/euroleague/1986096/mike-james-leaves-monaco-euroleague/" },
    { title: "Moustapha Fall signs with Panathinaikos for 2+1 years (Eurohoops)", url: "https://www.eurohoops.net/en/euroleague/1984273/big-transfer-in-athens-moustapha-fall-signs-for-panathinaikos/" },
    { title: "2026 ACB Playoffs (Wikipedia)", url: "https://en.wikipedia.org/wiki/2026_ACB_Playoffs" },
    { title: "Zalgiris win Lithuanian League title with record-breaking LKL Finals dominance (Basketnews)", url: "https://basketnews.com/news-249597-zalgiris-win-lithuanian-league-title-with-record-breaking-lkl-finals-dominance.html" },
    { title: "JL Bourg Renounce EuroLeague Spot, Commit Long-Term to EuroCup Partnership (Sportando)", url: "https://sportando.basketball/en/jl-bourg-renounce-euroleague-spot-commit-long-term-to-eurocup-partnership/" }
  ]
};
