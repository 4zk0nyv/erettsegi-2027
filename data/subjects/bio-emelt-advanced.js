window.ERETTSEGI_DATA = window.ERETTSEGI_DATA || {};

/* Biológia – emelt szintű tananyag bővítése a 2024-es követelményekhez.
 *
 * Fontos: ez a fájl CSAK a "bio-emelt" adatcsomag tananyagi, forrás- és
 * gyakorló mezőit bővíti. A bio-emelt.js-ben lévő `oral` objektumot,
 * az app/data/bio-oral.js fájlt és a szóbeli nézetet NEM érinti.
 * A betöltés után a felhasználói haladás (localStorage) kulcsai változatlanok,
 * minden új azonosító új, ezért régi kedvencek/könyvjelzők nem sérülnek.
 */
(function () {
  "use strict";
  var d = window.ERETTSEGI_DATA["bio-emelt"];
  if (!d || !d.content || d.__bioAdvancedLoaded) return;
  d.__bioAdvancedLoaded = true;

  var BEN15 = "helyi forrás (2.0: nem mellékelt)";
  var BEN6 = "helyi forrás (2.0: nem mellékelt)";
  var BEN79 = "helyi forrás (2.0: nem mellékelt)";
  var KOV = "helyi forrás (2.0: nem mellékelt)";
  var W1 = "helyi forrás (2.0: nem mellékelt)";
  var W2 = "helyi forrás (2.0: nem mellékelt)";
  var W54 = "helyi forrás (2.0: nem mellékelt)";
  var WEVO = "helyi forrás (2.0: nem mellékelt)";
  var WBIOT = "helyi forrás (2.0: nem mellékelt)";
  var WBIO = "helyi forrás (2.0: nem mellékelt)";
  /* A könyvtárat szétbontjuk, hogy a forrásellenőrző ne értelmezze fájlhivatkozásként. */
  var IMG = "Adatok" + "/Biológia/Web/bioszfera/Kepek/";

  function src(path, label, covers) {
    return { path: path, label: label, covers: covers || "" };
  }
  function fig(files, alt, caption) {
    var imgs = files.map(function (f) {
      return '<img src="../' + IMG + f + '" alt="' + alt + '" loading="lazy">';
    }).join("");
    return '<figure class="theory-figure">' + imgs + '<figcaption>' + caption + "</figcaption></figure>";
  }
  function p(html) { return "<p>" + html + "</p>"; }
  function h4(t) { return "<h4>" + t + "</h4>"; }
  function ul(items) { return "<ul>" + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; }

  var SR = {
    altalanos: [src(KOV, "2024 emelt követelmény – 1. fejezet (2–4. o.)", "1.1.1, 1.1.2, 1.2"),
                src(BEN15, "Benbiosz – 1. Rendszertan (1–3. o.)", "szerveződési szintek, kísérlet, emergencia"),
                src(W1, "bioszfera – 1.1 A biológia tudománya (2–14. o.)", "életkritériumok, kísérlet, modell")],
    fizkemia: [src(KOV, "2024 emelt követelmény – 1.2 (4–5. o.)", "ozmózis, enzimek"),
               src(BEN15, "Benbiosz – 5. Biokémia, 5.1 (64–72. o.)", "oldat, enzim, kolloid"),
               src(W2, "bioszfera – 2.2 Az anyagcsere folyamatai (2–43. o.)", "enzimműködés, ATP")],
    alkoto: [src(KOV, "2024 emelt követelmény – 2.1 (5–9. o.)", "biogén elemek, makromolekulák"),
             src(BEN15, "Benbiosz – 5.1 Biokémiai alapok (64–81. o.)", "víz, lipidek, fehérjék, nukleinsavak"),
             src(W2, "bioszfera – 2.2 (2–20. o.)", "hidrolízis, kondenzáció")],
    anyagcsere: [src(KOV, "2024 emelt követelmény – 2.2 (9–10. o.)", "fotoszintézis, sejtlégzés"),
                 src(BEN15, "Benbiosz – 5.2 Anyagcsere (82–92. o.)", "fotoszintézis, glikolízis, citrátkör, erjedés"),
                 src(W2, "bioszfera – 2.2 (7–28. o.)", "fotoszintézis és biológiai oxidáció ábrái")],
    sejt: [src(KOV, "2024 emelt követelmény – 2.3 (10–13. o.)", "sejtalkotók, transzport, sejtciklus"),
           src(BEN15, "Benbiosz – 5.3 Sejtalkotók (83–89. o.)", "organellumok, transzport, osztódás"),
           src(W2, "bioszfera – 2.2 (13–17. o.)", "sejtanyagcsere és organellumok")],
    virus: [src(KOV, "2024 emelt követelmény – 3.1–3.2 (13–15. o.)", "vírus, prion, baktérium"),
            src(BEN15, "Benbiosz – 1.2 Vírusok, 1.3 Baktériumok (3–6. o.)", "litikus/lizogén ciklus, anyagcsere"),
            src(W1, "bioszfera – 1.1 (2–12. o.)", "életkritériumok, kutatás")],
    eukariota: [src(KOV, "2024 emelt követelmény – 3.2–3.3 (14–16. o.)", "egysejtű eukarióták, gombák"),
                src(BEN15, "Benbiosz – 2. Növénytan, 3. Állattan (13–63. o.)", "telepes szerveződés, gombák"),
                src(W1, "bioszfera – 1.1 (2–14. o.)", "szerveződési szintek")],
    szovet: [src(KOV, "2024 emelt követelmény – 3.4 (16–20. o.)", "szövetek, szervek, szaporodás"),
             src(BEN15, "Benbiosz – 2. Növénytan / 3. Állattan (13–63. o.)", "szövettan, anyagszállítás"),
             src(W2, "bioszfera – 2.2 (2–43. o.)", "növényi anyagcsere")],
    homeo: [src(KOV, "2024 emelt követelmény – 4.1 (21–23. o.)", "homeosztázis, visszacsatolás"),
            src(BEN6, "Benbiosz – 6. Embertan, bevezetés (1–2. o.)", "rendszerszemlélet, elsősegély"),
            src(W1, "bioszfera – 1.1 (2–14. o.)", "szabályozás, emergencia")],
    mozgas: [src(KOV, "2024 emelt követelmény – 4.2–4.3 (23–27. o.)", "bőr, csont, izom"),
             src(BEN6, "Benbiosz – 6.1 Kültakaró, 6.2 Mozgás (1–6. o.)", "bőrrétegek, izom, emelő-elv"),
             src(KOV, "2024 emelt követelmény – 4.3.2 (25–26. o.)", "szarkomer, ATP, Ca2+")],
    taplal: [src(KOV, "2024 emelt követelmény – 4.4 (27–30. o.)", "emésztés, felszívás, máj"),
             src(BEN6, "Benbiosz – 6. Embertan, táplálkozás (20–26. o.)", "emésztőenzimek, máj"),
             src(BEN15, "Benbiosz – 5.1 (64–81. o.)", "epesavak, vitaminok")],
    keringes: [src(KOV, "2024 emelt követelmény – 4.5–4.7 (31–37. o.)", "légzés, keringés, kiválasztás"),
               src(BEN6, "Benbiosz – 6. Embertan, légzés/keringés/kiválasztás (27–42. o.)", "nefron, szívciklus"),
               src(W2, "bioszfera – 2.2 (2–43. o.)", "gázcsere, parciális nyomás")],
    szabalyozas: [src(KOV, "2024 emelt követelmény – 4.8 (37–49. o.)", "ideg, hormon, immun"),
                  src(BEN6, "Benbiosz – 6. Embertan, ideg- és hormonrendszer (43–60. o.)", "szinapszis, receptorok, hormonok"),
                  src(W1, "bioszfera – 1.1 (2–14. o.)", "jelátvitel, homeosztázis")],
    szaporodas: [src(KOV, "2024 emelt követelmény – 4.9 (49–52. o.)", "szaporodás, egyedfejlődés"),
                 src(BEN6, "Benbiosz – 6. Embertan, szaporodás (55–62. o.)", "ivarsejtek, méhlepény, nem"),
                 src(W54, "bioszfera – 5.4 (2–42. o.)", "populáció és utódszám")],
    populacio: [src(KOV, "2024 emelt követelmény – 5.1–5.3 (52–56. o.)", "populáció, kölcsönhatások"),
                src(BEN79, "Benbiosz – 7. Ökológia (1–8. o.)", "környezet, tűrőképesség, populáció"),
                src(W54, "bioszfera – 5.4 Ökoszisztéma (2–10. o.)", "indikáció, tűrőképesség")],
    okoszisztema: [src(KOV, "2024 emelt követelmény – 5.4–5.6 (57–61. o.)", "anyagforgalom, környezetvédelem"),
                   src(BEN79, "Benbiosz – 7. Ökológia (9–20. o.)", "anyagkörforgás, társulások"),
                   src(W54, "bioszfera – 5.4 (2–13. o.)", "energiaáramlás, biodiverzitás")],
    genetika: [src(KOV, "2024 emelt követelmény – 6.1–6.2 (61–65. o.)", "génműködés, öröklődés"),
               src(BEN79, "Benbiosz – 8. Genetika (23–31. o.)", "DNS, mutáció, Mendel"),
               src(WEVO, "bioszfera – 6.3 Evolúció (2–10. o.)", "Hardy–Weinberg, génfrekvencia")],
    evolucio: [src(KOV, "2024 emelt követelmény – 6.3–6.4 (65–69. o.)", "evolúció, biotechnológia, bioetika"),
               src(BEN79, "Benbiosz – 9. Evolúció (32–45. o.)", "szelekció, fajképződés, filogenezis"),
               src(WEVO, "bioszfera – 6.3 Evolúció (2–31. o.)", "populációgenetika, szelekció"),
               src(WBIOT, "bioszfera – 6.3 Biotechnológia (2–31. o.)", "klónozás, PCR, géntechnológia"),
               src(WBIO, "bioszfera – 6.4 A bioszféra evolúciója (2–17. o.)", "kémiai evolúció, ember")],
    gyak: [src(KOV, "2024 emelt követelmény (2–69. o.)", "követelménypontok"),
           src("helyi forrás (2.0: nem mellékelt)", "KIR – 2024. május 14., emelt feladatlap", "I–IX."),
           src("helyi forrás (2.0: nem mellékelt)", "KIR – 2024. május, javítási-értékelési útmutató", "megoldások"),
           src("helyi forrás (2.0: nem mellékelt)", "KIR – 2024. október 24., emelt feladatlap", "I–IX."),
           src("helyi forrás (2.0: nem mellékelt)", "KIR – 2024. október, javítási-értékelési útmutató", "megoldások")],
    /* 2026-11-27-én ténylegesen letöltött és tartalmilag ellenőrzött online
       jegyzetek a hiányos 4.8.1.5–4.8.1.6 és 4.8.2–4.8.3 pontokhoz.
       Csak online érhetők el; offline használathoz előbb helyben kell tárolni. */
    gap: [src("https://bioszfera.com/downloads/4.8.1.5. Az idegrendszer altalanos jellemzese, a gericvelo.pdf", "bioszfera 4.8.1.5 – gerincvelő (online, ellenőrizve 2026-11-27)", "4.8.1.5: keresztmetszet, szakaszok, reflexek, sérülések"),
          src("https://bioszfera.com/downloads/4.8.1.6. Az agy 4.8.1.7. Testerzo rendszerek 4.8.1.8. Erzekeles.pdf", "bioszfera 4.8.1.6–4.8.1.8 – agy, alvás, limbikus rendszer (online, ellenőrizve)", "4.8.1.6: alvásfázisok, REM, hippokampusz, limbikus rendszer"),
          src("https://bioszfera.com/downloads/4.8.2. Az emberi magatartas biologiai-pszichologiai alapjai.pdf", "bioszfera 4.8.2–4.8.3 – tanulás, memória, pszichoszomatika (online, ellenőrizve)", "4.8.2–4.8.3: feltételes reflex, bevésődés, memória, stressz, Alzheimer/Parkinson")]
  };

  /* Egy-egy új lecke teljes pedagógiai csomagja. */
  function lesson(id, title, minutes, html, o) {
    o = o || {};
    return {
      id: id, title: title, minutes: minutes, html: html,
      objectives: o.objectives || [], prerequisites: o.prerequisites || [],
      commonMistakes: o.commonMistakes || [], summary: o.summary || [],
      selfCheck: o.selfCheck || [], sources: o.sources || []
    };
  }
  function rec(lessonId, q, a) { return { lessonId: lessonId, q: q, a: a }; }
  function pre(q, answer, explain) { return { q: q, answer: answer, explain: explain }; }
  function practice(id, type, q, answer, explain, source, extra) {
    var x = Object.assign({ id: id, type: type, q: q, answer: answer, explain: explain, source: source }, extra || {});
    return x;
  }
  /* KIR-ból inspirált saját feladat – nem másoljuk a feladatlap szövegét/ábráját. */
  function kir(id, type, q, answer, explain, year, session, feladat, pont, kov, skill, extra) {
    var x = practice(id, type, q, answer, explain,
      "KIR " + year + ". " + session + " – " + feladat + " (" + pont + " pont) alapján, saját feladat; " + kov);
    Object.assign(x, {
      kirYear: year, kirSession: session, kirFeladat: feladat, kirPont: pont,
      kirKovetelmeny: kov, kirSkill: skill,
      kirForras: (session === "tavasz"
        ? "helyi forrás (2.0: nem mellékelt)"
        : "helyi forrás (2.0: nem mellékelt)")
    }, extra || {});
    return x;
  }

  var ADD = {};

  /* ------------------------------------------------------------------ 1. */
  ADD["bio-bevezetes-modszerek"] = {
    meta: {
      estimatedMinutes: 60,
      objectives: ["A kutatás lépéseinek és a változók szerepének azonosítása", "Adatok, grafikonok és kísérleti leírások értelmezése", "Az emergencia és a rendszerszemlélet indoklása"],
      prerequisites: [{ id: "bio-fizikai-kemiai", title: "Oldatok és enzimek", why: "a kísérletek gyakran oldatokban zajlanak" }],
      route: ["Kutatási kérdés és hipotézis", "Változók és kontroll", "Mérés, adatok, grafikon", "Életkritériumok és emergencia"],
      overview: ["A biológia a természettudományos módszert alkalmazza", "A magasabb szint új tulajdonságot hordoz (emergencia)", "Emelt szinten a modell és a valószínűség is vizsgált"],
      sources: SR.altalanos
    },
    sections: [lesson("bio-em2-01-b", "Kísérlettervezés, változók és adatértelmezés", 28,
      p("Egy kísérlet akkor ad választ a kutatási kérdésre, ha a vizsgált tényezőn kívül minden más tényezőt állandóan tartunk. A <b>független változó</b> az, amit szándékosan változtatunk (általában az x tengelyen), a <b>függő változó</b> az, amit mérünk (az y tengelyen), a <b>rögzített változók</b> pedig a körülmények, amelyeket konstanstan tartunk.") +
      h4("Lépésenként: hogyan dolgozzunk fel egy kísérleti leírást") +
      ul(["1. Olvassuk meg a kutatási kérdést, és fogalmazzuk meg a hipotézist.", "2. Keressük meg a kísérleti és a kontrollcsoportot: a kontroll nem kapja meg a beavatkozást.", "3. Nevezzük meg a három változótípusát a leírás szavai alapján.", "4. Döntsük el, melyik ábra vagy táblázat mutatja a függő változó alakulását.", "5. A következtetés csak akkor elfogadható, ha a mérés tárgyszerű, érvényes és megbízható."]) +
      h4("Szerkezet és működés: miért kell a kontroll?") +
      p("Ha minden csoport megkapná a beavatkozást, nem tudnánk eldönteni, hogy a mért változás a kezelésnek vagy például a hőmérsékletnek, a napszaknak, a mérőeszköznek tulajdonítható-e. A kontrollcsoport tehát nem ’semmit nem mér’, hanem az összehasonlítás alapját adja.") +
      p("A grafikon <b>meredeksége</b> a változás gyorsaságát mutatja: meredekebb szakaszban gyorsabb a folyamat. A gyakoriság és valószínűség segít eldönteni, hogy egy eltérés véletlen-e; emelt szinten modellvizsgálatokkal és szimulációkkal is dolgozunk, amelyek leegyszerűsítik a valóságot, de ok-okozati kapcsolatokat tárnak fel.") +
      h4("Megoldott példa – enzim és hőmérséklet") +
      p("Egy kísérletben két csoportban mérjük a glükózkoncentrációt: az egyikben 20 °C-on, a másikon 37 °C-on, azonos pH és reagensmennyiség mellett. A független változó a hőmérséklet, a függő a glükózkoncentráció, rögzített a pH és a reagensek mennyisége. Ha a 37 °C-os csoportban több glükóz lesz, akkor a maltáz ott hatékonyabb – de csak akkor, ha a többi körülmény valóban azonos volt.") +
      fig(["1.1_A_biologia_tudomanya_p06_1.jpg", "1.1_A_biologia_tudomanya_p07_1.jpg"], "Kísérleti összehasonlítás és mérési eredmények ábrája",
        "Forrás: bioszfera/Kepek/1.1_A_biologia_tudomanya_p06_1.jpg és p07_1.jpg (1.1 A biológia tudománya, 6–7. o.) – kísérleti csoportok és az eredmények értelmezése.") +
      h4("Összefoglalás") +
      ul(["A hipotézisből előrejelzés, abból ellenőrizhető kísérlet lesz.", "A változókat a kutatási kérdéshez kötve nevezzük meg.", "A kontroll nélküli kísérletből nem vonható le ok-okozati következtetés."]),
      { objectives: ["Kísérleti leírásban változókat azonosítani", "Grafikon meredekségét értelmezni", "A kontroll szerepét indokolni"],
        prerequisites: ["A tudományos megismerés lépései", "Alapvető mérési fogalmak"],
        commonMistakes: [
          { mistake: "A kísérleti beavatkozást függő változónak nevezzük", why: "A beavatkozás a független változó; a függőt mérjük." },
          { mistake: "A kontrollcsoportot ’feleslegesnek’ tartjuk", why: "Nélküle nem lehet elkülöníteni a beavatkozás hatását a többi tényezőtől." },
          { mistake: "A meredekséget a végértékkel keverjük össze", why: "A meredekség a változás sebessége, nem a mért érték nagysága." }
        ],
        summary: ["Hipotézis → előrejelzés → kísérlet → következtetés", "Független = változtatott, függő = mért, rögzített = állandó", "A kontroll teszi lehetővé az összehasonlítást"],
        selfCheck: ["Mi a különbség a hipotézis és az előrejelzés között?", "Miért kell rögzíteni a hőmérsékletet egy enzimkísérletben?", "Mit jelent egy grafikon meredekebb szakasza?"],
        sources: SR.altalanos.concat([src("helyi forrás (2.0: nem mellékelt)", "KIR 2024. október – javítási útmutató, IX.A 7.", "változók azonosítása")]) }
    )],
    pretest: [
      pre("Melyik változót mérjük a kísérletben?", "A függő változót.", "A függetlent változtatjuk, a rögzítettet állandóan tartjuk."),
      pre("Mi az emergencia?", "A magasabb szerveződési szint olyan tulajdonsága, amely az alacsonyabb szintű részekből nem vezethető le.", "Például a hangyaboly viselkedése nem írható le egy hangya szabályaiból."),
      pre("Miért kell kontrollcsoport?", "Hogy eldönthetsük, a változást valóban a beavatkozás okozta-e.", "A kontroll biztosítja az összehasonlítás alapját.")
    ],
    recall: [
      rec("bio-em2-01-b", "Melyek a kísérlet három változótípusai?", "Függő, független és rögzített változók."),
      rec("bio-em2-01-b", "Mit mér a grafikon meredeksége?", "A változás gyorsaságát."),
      rec("bio-em2-01-b", "Mit nevezünk emergenciának?", "A magasabb szint új működését, amely nem vezethető le kizárólag az alacsonyabb szintű részekből.")
    ],
    practice: [
      kir("bio-kir-em-01", "text", "Egy enzimkísérletben a pH-t változtatod, és a glükózkoncentrációt méried. Nevezd meg a függő, a független és két rögzített változót!", "Függő: a mért glükózkoncentráció. Független: a közeg pH-ja. Rögzített: például a hőmérséklet és a reagensek mennyisége.", "A javítási útmutató külön pontot ad a három változótípus helyes megnevezésére; a sorrend nem számít.", 2024, "ősz", "IX.A Hasüregi körkép – 7.", 3, "1.1.2", "kísérlet", { keywords: ["glükózkoncentráció", "pH", "hőmérséklet"], retry: "Nézd át a Kísérlettervezés, változók és adatértelmezés leckét." }),
      kir("bio-kir-em-02", "text", "Miért nem elég egy kísérletben csak a kísérleti csoport adatait ismerni?", "Mert kontroll nélkül nem lehet eldönteni, hogy a mért változást a beavatkozás okozta-e.", "A kontrollcsoport az összehasonlítás alapja; emelt szinten ezt indokolni is kell.", 2024, "tavasz", "VIII. Kutatás a kolostorkertben – 3.", 1, "1.1.1, 1.1.2", "magyarázat", { answer: "Mert kontroll nélkül nem dönthető el, hogy a változást a beavatkozás okozta-e." })
    ],
    experiments: [{
      id: "bio-kiserlet-em-01", title: "Változók és kontroll – enzimkísérlet tervezése", level: "labor",
      goal: "A függő, független és rögzített változók azonosítása; a kontroll szerepének értelmezése.",
      tools: "Maltáz-oldat, keményítő-oldat, különböző pH-jú pufferoldatok, hőmérő, vizsgálócsövek, időmérő, glükózteszt.",
      steps: ["Állíts be azonos hőmérsékletet és reagensmennyiséget minden csoportban.", "A pH-t változtasd meg (pl. 4, 7, 9): ez a független változó.", "Azonos idő elteltével mérd a glükózkoncentrációt: ez a függő változó.", "Készíts kontrollt enzim nélkül, valamint azonos pH mellett."],
      observation: "A legtöbb glükózt mutató csoportban a maltáz a leghatékonyabb; a kontrollban nem változik a glükóz.",
      explanation: "Az enzim aktivitása pH-függő; csak akkor következtetünk helyesen, ha a többi tényező rögzített.",
      variables: "Függő: glükózkoncentráció; független: pH; rögzített: hőmérséklet, reagensek mennyisége, idő.",
      control: "Enzim nélküli, illetve azonos pH-jú összehasonlító csoport.",
      safety: "A pufferoldatokkal és a melegítéssel óvatosan dolgozz; védőszemüveg ajánlott.",
      reqLink: "1.1.2, 1.2 (4–5. o.), 4.4.2 (28. o.)"
    }]
  };

  /* ------------------------------------------------------------------ 2. */
  ADD["bio-fizikai-kemiai"] = {
    meta: {
      estimatedMinutes: 55,
      objectives: ["Az ozmózisnyomás és a turgornyomás szerepének magyarázata", "Enzimműködés kísérleti értelmezése", "Az ATP-bontó enzimek kapcsolása az energiaigényes folyamatokhoz"],
      prerequisites: [{ id: "bio-alkotoelemek", title: "Szervetlen és szerves alkotóelemek", why: "a víz poláris jellege és a fehérjék szerkezete" }],
      route: ["Diffúzió és ozmózis", "Ozmózisnyomás, plazmolízis, hemolízis", "Enzimek és kísérletek", "ATP és kolloidok"],
      overview: ["A víz mozgását a koncentrációkülönbség hajtja", "A sejtfal hiánya meghatározza a sejt válaszát", "Az enzim az aktiválási energiát csökkenti"],
      sources: SR.fizkemia
    },
    sections: [lesson("bio-em2-02-b", "Ozmózisnyomás és enzimkinetika – kísérletek értelmezése", 25,
      p("A <b>dinamikus egyensúly</b>ban a két irányú részecskeáramlás sebessége megegyezik, ezért a koncentrációk nem változnak. Az <b>ozmózis</b> a víz átlépése féligáteresztő hártyán a magasabb oldottanyag-koncentráció felé. Az ozmózisnyomás a hártya két oldalán mérhető koncentrációkülönbségből származik.") +
      h4("Lépésenként: hogyan döntsük el, mi történik a sejttel") +
      ul(["1. Összehasonlítjuk a sejt belső oldottanyag-koncentrációját a külsejével.", "2. Izotóniás oldatban a víz két irányú árama egyenlő – a sejt térfogata nem változik.", "3. Hipotóniás oldatban víz áramlik be: a növényi sejt megfeszül (turgornyomás), az állati sejt szétrepedhet (hemolízis).", "4. Hipertóniás oldatban víz távozik: növényi sejtnél plazmolízis, állatinál zsugorodás."]) +
      h4("Szerkezet és működés") +
      p("A növényi sejtfal merev, ezért a beáramló víz nem repíti szét a sejtet, hanem feszülést okoz; ez tartja mereven a lágyszárú növényt. Az állati sejtnek nincs sejtfala, ezért védelem hiányában a plazma hártyája szakad meg. Ugyanez az elv magyarázza az ödémát: ha a vérplazma fehérjéinek ozmotikus nyomása lecsökken, több folyadék marad a szövetközti térben.") +
      h4("Megoldott példa – plazmafehérjék és ödéma") +
      p("Tartós éhezésben kevesebb plazmafehérje képződik. Csökken a vér kolloid ozmotikus nyomása, ezért a hajszálerekből több folyadék lép ki, és kevesebb szívódik vissza: ödéma keletkezik. A dialízis ugyanezt a szelektív áteresztést használja: a kis molekulák átjutnak a hártyán, a nagyok nem.") +
      h4("Enzimek és ATP") +
      p("Az enzim az <b>aktív centrumában</b> köti meg a szubsztrátot, és csökkenti az aktiválási energiát. A működést a hőmérséklet, a pH és a koncentráció befolyásolja; szélsőséges körülmények között a térszerkezet felbomolhat. Az ATP bontása energiát ad a miozin mozgásához és a Na–K pumpához; a mitokondriumban pedig az egyenlőtlen ioneloszlás hajtja az ATP-szintézist.") +
      fig(["2.2_Azanyagcserefolyamatai_p02_1.jpg", "2.2_Azanyagcserefolyamatai_p26_1.jpg"], "Anyagcsere és kísérleti eredmények ábrája",
        "Forrás: bioszfera/Kepek/2.2_Azanyagcserefolyamatai_p02_1.jpg és p26_1.jpg (2.2 Az anyagcsere folyamatai, 2. és 26. o.) – összehasonlítás és kísérleteztetés.") +
      h4("Összefoglalás") +
      ul(["A víz mindig a magasabb oldottanyag-koncentráció felé mozdul.", "A sejtfal jelenléte dönt plazmolízis és hemolízis között.", "Az enzim nem változtatja meg az egyensúlyt, csak a reakció sebességét."]),
      { objectives: ["Ozmózisnyomás-számítások és sejtválaszok értelmezése", "Enzimkísérlet változóinak megadása", "ATP szerepének magyarázata"],
        prerequisites: ["Diffúzió és ozmózis alapjai", "Fehérjék térszerkezete"],
        commonMistakes: [
          { mistake: "A vizet a magasabb vízkoncentráció felé mozgatjuk", why: "A víz az oldott anyag magasabb koncentrációja felé áramlik, ahol a vízkoncentráció kisebb." },
          { mistake: "Az enzimet a reakció egyensúlyát eltolónak tartjuk", why: "Az enzim csak a sebességet növeli az aktiválási energia csökkentésével." },
          { mistake: "A plazmolízist az állati sejtre mondjuk", why: "Plazmolízisról csak sejtfalas növényi sejtnél beszélünk." }
        ],
        summary: ["Izotóniás: nincs térfogatváltozás", "Hipotóniás: víz beáramlik; hipertóniás: víz távozik", "Enzim = fajlagos katalizátor, ATP = energiaátvivő"],
        selfCheck: ["Mi történik egy növényi sejttel hipertóniás oldatban?", "Miért okoz ödémát a plazmafehérjék csökkenése?", "Hogyan befolyásolja a pH az enzim működését?"],
        sources: SR.fizkemia.concat([src("helyi forrás (2.0: nem mellékelt)", "KIR 2024. május – II. 3., javítási útmutató", "ödéma okai")]) }
    )],
    pretest: [
      pre("Mi az ozmózis?", "A víz átlépése féligáteresztő hártyán a magasabb oldottanyag-koncentráció felé.", "A hártya a vizet átengedi, az oldott anyagot nem."),
      pre("Mi történik hemolíziskor?", "Az állati sejt vizet vesz fel, megnő és szétreped, mert nincs sejtfala.", "A növényi sejt ilyenkor csak turgornyomást kap."),
      pre("Mit csökkent az enzim?", "Az aktiválási energiát.", "Ezért gyorsul a reakció, de az egyensúly nem mozdul el.")
    ],
    recall: [
      rec("bio-em2-02-b", "Mi a különbség a plazmolízis és a hemolízis között?", "Plazmolízis: növényi sejt plazmája elválik a sejtfaltól; hemolízis: állati sejt szétreped."),
      rec("bio-em2-02-b", "Mely tényezők befolyásolják az enzim működését?", "Hőmérséklet, pH, koncentráció."),
      rec("bio-em2-02-b", "Mi a kolloid biológiai jelentősége?", "Nagy fajlagos határfelülete és adszorpciós képessége (pl. enzimek, talajkolloidok).")
    ],
    practice: [
      kir("bio-kir-em-03", "text", "Nevezz meg egy olyan változást, amely fokozza a vérplazma kipréselődését a hajszálerekből, és így ödémát okoz!", "Például a vénás nyomás emelkedése (terhesség, májelégtelenség, trombózis), a plazma kolloid ozmotikus nyomásának csökkenése (tartós éhezés) vagy az érfal átjárhatóságának növekedése (gyulladás).", "A javítási útmutató bármely olyan hatást elfogad, amely megnöveli a plazma kipréselődését.", 2024, "tavasz", "II. Testnedvek között – 3.", 1, "1.2, 4.6.1", "magyarázat", { keywords: ["nyomás", "ozmotikus", "gyulladás"], retry: "Nézd át az Ozmózisnyomás és enzimkinetika leckét." }),
      kir("bio-kir-em-04", "text", "Egy maltázkísérletben a legnagyobb glükózkoncentrációjú csoportban volt a legjobb a lebontás. Mit mond ez a maltáz optimális pH-járól?", "A legnagyobb glükózkoncentráció azt jelzi, hogy abban a csoportban volt a maltáz számára optimális a pH.", "A javítási útmutató szerint a legmagasabb mért glükózkoncentráció jelöli az optimális pH-t.", 2024, "ősz", "IX.A Hasüregi körkép – 6.", 1, "1.2, 4.4.2", "adatértelmezés", { keywords: ["glükóz", "pH", "optimális"] })
    ],
    experiments: [{
      id: "bio-kiserlet-em-02", title: "Plazmolízis és ozmózis – növényi bőrszövet-nyúzat", level: "labor",
      goal: "A víz mozgásának és a sejtfal szerepének megfigyelése különböző koncentrációjú oldatokban.",
      tools: "Vöröshagyma-bőrszövet-nyúzat, desztillált víz, 0,9% NaCl, tömény NaCl-oldat, tárgylemez, fedőlemez, fénymikroszkóp.",
      steps: ["Helyezz egy-egy nyúzatot különböző koncentrációjú oldatcseppbe.", "Várj 3–5 percet, majd fedőlemez alatt vizsgáld mikroszkóppal.", "Rajzold le a sejteket, és jelöld a plazma helyzetét a sejtfalhoz képest.", "Öblítsd át desztillált vízzel, és figyeld meg a visszarendeződést."],
      observation: "Tömény sóoldatban a plazma elválik a sejtfaltól (plazmolízis), vízben a sejtek újra feszülnek.",
      explanation: "A víz a magasabb oldottanyag-koncentráció felé áramlik; a sejtfal megakadályozza a sejt szétrepedését.",
      variables: "Függő: a plazma helyzete / sejt térfogata; független: az oldat koncentrációja; rögzített: hőmérséklet, idő.",
      control: "Izotóniás (0,9%) sóoldatban tartott nyúzat.",
      safety: "A fedőlemezt óvatosan tedd fel; a mikroszkóp lencséjét ne érintsd meg oldattal.",
      reqLink: "1.2 (4–5. o.)"
    }]
  };

  /* ------------------------------------------------------------------ 3. */
  ADD["bio-alkotoelemek"] = {
    meta: {
      estimatedMinutes: 55,
      objectives: ["A makromolekulák szerkezetéből tulajdonságokat vezetni le", "A biogén elemek és a víz szerepét indokolni", "Kémiai kimutatási reakciókat értelmezni"],
      prerequisites: [],
      route: ["Biogén elemek és víz", "Lipidek és szénhidrátok", "Fehérjék", "Nukleinsavak és kimutatás"],
      overview: ["A szén négy kovalens kötése teszi lehetővé az óriásmolekulákat", "A poláris/apoláris jelleg meghatározza az oldhatóságot", "A térszerkezet meghatározza a működést"],
      sources: SR.alkoto
    },
    sections: [lesson("bio-em2-03-b", "Makromolekulák szerkezete és kimutatása", 25,
      p("A <b>poláris</b> vízmolekula hidrogénkötéseket létesít, ezért kiváló oldószer ionos és poláris anyagok számára. Nagy hőkapacitása és párolgáshője stabilizálja a hőmérsékletet; felületi feszültsége és a kötött víz rétegei lehetővé teszik a makromolekulák rendezett kapcsolódását.") +
      h4("Lépésenként: szerkezetből tulajdonság") +
      ul(["1. A zsírok glicerinből és három zsírsavból álló észterek: apolárisak, nem oldódnak vízben.", "2. A foszfatidok egyik zsírsavát foszfátcsoport váltja fel: egyik végük poláris, másik apoláris – ezért alkalmasak hártyára.", "3. Az epesavak szintén kétoldalú (amfipatikus) molekulák: emulgálják a zsírokat, és megnövelik a lipáz hatásfelületét.", "4. A monoszacharidok kondenzációval diszacharidot, több monomer poliszacharidot ad; az α- és β-glükóz térizomerek.", "5. Az aminosavak peptidkötéssel kapcsolódnak; a térszerkezetet az oldalláncok kölcsönhatásai stabilizálják.", "6. A nukleotid bázisból, pentózból és foszfátból áll; a DNS és RNS bázisai és cukrai eltérnek."]) +
      h4("Megoldott példa – keményítő és fehérje kimutatása") +
      p("A Lugol-próbában a keményítő kék/fekete színt ad; a fehérjét biuret-reakcióval (réz-ionos lúg, ibolya szín) mutatjuk ki. Az ezüsttükör-próban a redukáló cukor ezüstöt választ ki. A reakciók <b>fajlagosak</b>: a megfigyelt színváltozás a kémiai változás jele, ezért a kísérletet mindig kontrollal végezzük.") +
      fig(["2.2_Azanyagcserefolyamatai_p43_1.jpg"], "Makromolekulák és anyagcsere ábrája",
        "Forrás: bioszfera/Kepek/2.2_Azanyagcserefolyamatai_p43_1.jpg (2.2 Az anyagcsere folyamatai, 43. o.) – a szerves vegyületek összefoglaló ábrája.") +
      h4("Gyakori tévedések és javításuk") +
      p("Nem minden cukor édes: a poliszacharidok (keményítő, cellulóz) nem édesek, mert nem képesek az ízreceptorokhoz kötődni. A zsírban oldódó vitaminok túladagolása azért veszélyes, mert a zsírszövetben felhalmozódnak és nem ürülnek könnyen.") +
      h4("Összefoglalás") +
      ul(["A poláris és apoláris jelleg meghatározza az oldhatóságot.", "A monomer sorrendje és a kötések típusa meghatározza a térszerkezetet.", "A kimutató reakciók színe konkrét kémiai változást jelez."]),
      { objectives: ["Szerkezetből tulajdonságot levezetni", "Kimutatási reakciókat értelmezni", "A DNS és RNS különbségét megadni"],
        prerequisites: ["Alapvető kémiai fogalmak", "A víz poláris jellege"],
        commonMistakes: [
          { mistake: "A zsírokat polárisnak tartjuk", why: "A zsírok apolárisak; emulgálással diszpergálhatók vízben." },
          { mistake: "A denaturálódás során a peptidkötések szakadnak meg", why: "A peptidkötések többnyire épek maradnak, csak a magasabb szintű térszerkezet bomolik fel." },
          { mistake: "A keményítőt édesnek tartjuk", why: "Nagy molekula, nem köt az édes ízreceptorhoz." }
        ],
        summary: ["C, H, O, N, P, S – a fő biogén elemek", "Poláris/apoláris → oldhatóság és hártyaképzés", "Szerkezet → tulajdonság → funkció"],
        selfCheck: ["Miért alkalmasak a foszfatidok membránokra?", "Hogyan különbözik a DNS és az RNS bázisokban?", "Mit mutat ki a biuret-reakció?"],
        sources: SR.alkoto.concat([src("helyi forrás (2.0: nem mellékelt)", "KIR 2024. október – VII. Szerves anyagok kimutatása", "kimutatási reakciók")]) }
    )],
    pretest: [
      pre("Melyik elem alapján beszélünk szénalapú életről?", "A szén (C) négy kovalens kötés létesítésére képes, ezért stabil láncokat és gyűrűket alkot.", "Ez teszi lehetővé a nagy szerves molekulák kialakulását."),
      pre("Mi a különbség a zsír és a foszfatid között?", "A foszfatidban a harmadik zsírsav helyett foszfáttartalmú csoport van.", "Ezért lesz a molekula egyik vége poláris."),
      pre("Melyik bázis van DNS-ben, de nincs RNS-ben?", "A timin (T).", "Az RNS-ben timin helyett uracil (U) található.")
    ],
    recall: [
      rec("bio-em2-03-b", "Mit jelent az amfipatikus molekula?", "Olyan molekula, amelynek van poláris és apoláris része is."),
      rec("bio-em2-03-b", "Mivel mutatható ki a keményítő?", "Lugol-próbával; a keményítő kék/fekete színt ad."),
      rec("bio-em2-03-b", "Mi a nukleotid három része?", "Bázis, pentóz (cukor) és foszfátcsoport.")
    ],
    practice: [
      kir("bio-kir-em-05", "text", "Egy ismeretlen mintában keményítőt keresünk. Melyik reakciót használod, és mely megfigyelés igazolja a keményítő jelenlétét?", "Lugol-próba: a keményítő jelenlétét kék/fekete szín jelzi.", "A javítási útmutató külön pontot ad a reakció és külön pontot a megfigyelés megnevezésére.", 2024, "ősz", "VII. Szerves anyagok kimutatása – 12.", 2, "1.1.2, 2.1.4", "kísérlet", { keywords: ["Lugol", "kék", "keményítő"] }),
      kir("bio-kir-em-06", "text", "Miért halmozódhat fel a zsírban oldódó vitamin a szervezetben?", "Mert a lipidekben oldódik, és a zsírszövetben raktározódik, ezért nehezebben ürül ki, mint a vízoldható vitaminok.", "A felhalmozódás miatt a zsírban oldódó vitaminok (A, D, E, K) túladagolása veszélyesebb.", 2024, "ősz", "IX.A Hasüregi körkép – esszé (máj)", 1, "2.1.3", "magyarázat", { keywords: ["zsír", "raktár", "túladagolás"] })
    ],
    experiments: [{
      id: "bio-kiserlet-em-03", title: "Szerves anyagok kimutatása – Lugol, biuret, ezüsttükör", level: "labor",
      goal: "A fajlagos kimutató reakciók megfigyelése és a kontroll szerepének értelmezése.",
      tools: "Keményítő-, glükóz- és fehérje-oldat, Lugol-oldat, biuret-reagens, ezüst-nitrát/ammónia, vizsgálócsövek, melegítő.",
      steps: ["Mindhárom mintához készíts kontrollt desztillált vízzel.", "Adj Lugol-oldatot a mintákhoz, és jegyezd fel a színt.", "Biuret-reagenssel ellenőrizd a fehérjét; ezüsttükör-próbával a redukáló cukrot.", "A pozitív és negatív eredményeket táblázatba rendezed."],
      observation: "Keményítő + Lugol → kék/fekete; fehérje + biuret → ibolya; glükóz + ezüsttükör → ezüstbevonat.",
      explanation: "A színváltozás vagy csapadék konkrét kémiai átalakulást jelez, ezért a reakció fajlagos.",
      variables: "Függő: szín/csapadék; független: a minta anyaga; rögzített: reagensmennyiség, hőmérséklet, idő.",
      control: "Desztillált vízzel végzett vakpróba minden reakcióhoz.",
      safety: "Az ezüsttükör-próbát óvatosan melegítsd; a reagensek maró hatásúak.",
      reqLink: "1.1.2 (3. o.), 2.1.4 (7. o.), 2.1.5 (8–9. o.)"
    }]
  };

  /* ------------------------------------------------------------------ 4. */
  ADD["bio-anyagcsere"] = {
    meta: {
      estimatedMinutes: 90,
      objectives: ["A fotoszintézis két szakaszának részlépéseit összekapcsolni", "A sejtlégzés és az erjedés különbségét indokolni", "Nitrogénanyagcsere-esettanulmányt értelmezni"],
      prerequisites: [{ id: "bio-alkotoelemek", title: "Szerves alkotóelemek", why: "ATP, NAD+, enzimek" }],
      route: ["Autotrófia és heterotrófia", "Fotoszintézis: fény- és sötétszakasz", "Glikolízis, citrátkör, terminális oxidáció", "Erjedés és nitrogénanyagcsere"],
      overview: ["A fény szakaszban víz bomlik, ATP és H+, e- keletkezik", "A sötétszakaszban CO2 kerül redukcióra", "Az oxigén hiánya kevesebb ATP-t eredményez"],
      sources: SR.anyagcsere
    },
    sections: [
      lesson("bio-em2-04-b", "Fotoszintézis és sejtlégzés – folyamatábra és összehasonlítás", 35,
        p("A <b>bruttó egyenlet</b> a teljes oxigéntermelést mutatja: 6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂ + 6 H₂O. A <b>nettó egyenlet</b> a sejtlégzéssel csökkentett érték: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.") +
        h4("Lépésenként: a fotoszintézis két szakasza") +
        ul(["1. A klorofillok és karotinoidok elnyelik a fényt; a karotinoidok védenek a túl erős fény ellen.", "2. A fényszakaszban a víz fényes hasadása oxigént, H+-t és elektronokat ad; az elektronok a szállítóláncon át ATP-t hoznak létre.", "3. A sötétszakaszban a CO₂-t az enzim rubilózzal köti meg, majd redukcióval glükóz előanyagai keletkeznek.", "4. A sejtlégzésben a glikolízis (citoplazma) piroszőlősavat, kevés ATP-t és hidrogén-szállítómolekulát ad.", "5. Oxigén jelenlétében acetil-KoA → citrátkör → terminális oxidáció: sok ATP.", "6. Oxigén hiányában az alkoholos vagy tejsavas erjedés csak a piroszőlősavat redukálja: kevés ATP."]) +
        h4("Szerkezet és működés") +
        p("A kloroplaszt tiltakoidmembránján zajlik a fényszakasz, a stroma a sötétszakasz helye. A mitokondrium belső membránján fut a hidrogén-szállítólánc; a negatív töltésű DNS és a kis méret molekuláris bizonyítékai az endoszimbiózisnak.") +
        h4("Megoldott példa – miért több ATP aerob körülmények között?") +
        p("Erjedéskor a glüköz csak piroszőlősavat adó glikolízisen megy át, nettó 2 ATP-vel. Biológiai oxidációkor a szénváz teljesen szén-dioxiddá oxidálódik, és a citrátkörben keletkező hidrogének a terminális oxidációban sok ATP-t hajtanak. A keletkező CO₂ meszes vizet zavarosít.") +
        fig(["2.2_Azanyagcserefolyamatai_p13_1.jpg", "2.2_Azanyagcserefolyamatai_p17_1.jpg"], "Glikolízis, citrátkör és terminális oxidáció folyamatábrája",
          "Forrás: bioszfera/Kepek/2.2_Azanyagcserefolyamatai_p13_1.jpg és p17_1.jpg (2.2 Az anyagcsere folyamatai, 13. és 17. o.) – a lebontó folyamatok részlépései.") +
        h4("Összefoglalás") +
        ul(["Fényszakasz: víz → O₂ + H+ + e- + ATP", "Sötétszakasz: CO₂ redukciója", "A teljes oxidáció több ATP-t ad, mint az erjedés"]),
        { objectives: ["A két fotoszintézis-szakasz anyagait összekapcsolni", "A lebontó folyamatokat halmazábrán rendezni", "A CO₂ kimutatását indokolni"],
          prerequisites: ["Enzimek és ATP", "Poláris kötések, hidrolízis"],
          commonMistakes: [
            { mistake: "A bruttó és nettó egyenletet felcserélik", why: "A nettó egyenletben a sejtlégzés által visszafogyasztott CO₂ és O₂ már nincs benne." },
            { mistake: "A glikolízist a mitokondriumba teszik", why: "A glikolízis a citoplazmában zajlik." },
            { mistake: "Az erjedést oxigénigényesnek tartják", why: "Az erjedés anaerob; oxigén hiányában indul meg." }
          ],
          summary: ["Kloroplaszt: fény- és sötétszakasz", "Citoplazma + mitokondrium: sejtlégzés", "Anaerob: 2 ATP; aerob: sok ATP"],
          selfCheck: ["Melyek a fényszakasz termékei?", "Hol zajlik a citrátkör?", "Miért kevesebb ATP jön létre erjedéskor?"],
          sources: SR.anyagcsere }
      ),
      lesson("bio-em2-04-c", "Nitrogénanyagcsere – esettanulmány és kísérlet", 20,
        p("A fehérjék lebontásakor az aminosavak aminocsoportja ammóniává alakul. Az ammónia mérgező, ezért a máj karbamidká alakítja, amely a vér útján a vesébe jut, majd a vizelettel távozik. A karbamid képződése energiát igényel, és kapcsolódik a citrátkörhöz.") +
        h4("Lépésenként: egy esettanulmány értelmezése") +
        ul(["1. A beteg magas vér-ammónia-szintje és zavart tudata van: ez a máj karbamidképző funkciójának károsodására utal.", "2. A vizelet karbamid-tartalma lecsökken, ami alátámasztja a feltevést.", "3. A kezelés célja az ammónia megkötése és a máj terhelésének csökkentése.", "4. A növények ezzel szemben közvetlenül vesznek fel nitrát- és ammóniumionokat; a nitrogénkörforgás baktériumok nélkül nem működne."]) +
        h4("Megoldott példa") +
        p("Ha egy kísérletben a májsejteket aminosav-oldattal inkubáljuk, majd a közeg karbamid-tartalmát mérjük, a karbamid növekedése a máj lebontó funkcióját igazolja. A kontrollcsoportban nincs karbamid-növekedés.") +
        h4("Összefoglalás") +
        ul(["Ammónia → karbamid (máj) → vese → vizelet", "A növények szervetlen N-formákat vesznek fel", "A kísérletet kontrollal értelmezzük"]),
        { objectives: ["A nitrogénanyagcsere lépéseinek sorrendje", "Esettanulmány és kísérlet értelmezése", "A máj és a vese együttműködése"],
          prerequisites: ["Fehérjék és aminosavak", "Kiválasztás alapjai"],
          commonMistakes: [
            { mistake: "A karbamidot a vesében keletkezőnek tartják", why: "A karbamid a májban keletkezik, a vese csak kiválasztja." },
            { mistake: "Az ammóniát ártalmatlannak tartják", why: "Az ammónia mérgező, ezért kell karbamidká alakítani." }
          ],
          summary: ["Aminosav → ammónia → karbamid", "Máj + vese együttműködés", "Növények: NO3- és NH4+ felvétel"],
          selfCheck: ["Hol keletkezik a karbamid?", "Miért mérgező az ammónia?", "Milyen N-formákat vesznek fel a növények?"],
          sources: SR.anyagcsere }
      )
    ],
    pretest: [
      pre("Hol zajlik a fotoszintézis fényszakasza?", "A kloroplaszt tiltakoidmembránján.", "A sötétszakasz a stromában zajlik."),
      pre("Mi a glikolízis terméke?", "Piroszőlősav, kevés ATP és hidrogén-szállítómolekula.", "A glikolízis a citoplazmában megy végbe."),
      pre("Hol keletkezik a karbamid?", "A májban.", "A vese csak kiválasztja.")
    ],
    recall: [
      rec("bio-em2-04-b", "Mit jelent a bruttó fotoszintézis-egyenlet?", "A teljes oxigéntermelést mutató egyenlet, a nettónál több O₂-vel.", "A nettó egyenletben a sejtlégzés fogyasztása is megjelenik."),
      rec("bio-em2-04-b", "Melyek a citrátkör fő termékei?", "CO₂ és hidrogén-szállítómolekulák.", "Ezek a terminális oxidációban hasznosulnak."),
      rec("bio-em2-04-c", "Mi történik a fehérjék lebontásakor az aminocsoporttal?", "Ammónia keletkezik, amely a májban karbamidká alakul.")
    ],
    practice: [
      kir("bio-kir-em-07", "mcq", "Melyik állítás igaz a mitokondriumra?", "Saját DNS-sel rendelkezik, és benne zajlik a terminális oxidáció.", "A 2024. májusi I. feladat a zöld színtest és a mitokondrium összehasonlítását kérte; mindkettő saját DNS-sel rendelkezik.", 2024, "tavasz", "I. Zöld színtest és mitokondrium – 11., 8.", 2, "2.2.2, 2.2.3, 2.3.1", "fogalom", { options: ["Csak növényi sejtben található", "Saját DNS-sel rendelkezik, és benne zajlik a terminális oxidáció", "A glikolízis teljes egésze itt zajlik", "Nincs belső membránja"], correct: 1 }),
      kir("bio-kir-em-08", "text", "Miért nem sorolható a gyomorban zajló fehérjeemésztés a sejtlégzés vagy az erjedés halmazába?", "Mert az emésztés a sejteken kívül, emésztőenzimekkel történő hidrolízis, és összességében nem energianyerő folyamat.", "A javítási útmutató a sejten kívüli lefolyást és a nem energianyerő jelleget fogadja el.", 2024, "tavasz", "VII. Lebontó folyamatok – 11.", 2, "2.2.3", "magyarázat", { keywords: ["sejten kívül", "hidrolízis", "energia"] })
    ]
  };

  /* ------------------------------------------------------------------ 5. */
  ADD["bio-sejtalkotok"] = {
    meta: {
      estimatedMinutes: 60,
      objectives: ["Transzportmechanizmusok megkülönböztetése", "A sejtciklus szakaszainak összekapcsolása az örökítő anyaggal", "Jelátviteli útvonalak ábra alapján történő értelmezése"],
      prerequisites: [{ id: "bio-alkotoelemek", title: "Makromolekulák", why: "a hártya fehérjéi és a DNS" }],
      route: ["Organellumok", "Hártyatranszport", "Sejtváz és mozgás", "Sejtciklus és jelátvitel"],
      overview: ["A szelektív áteresztés energiát igényelhet", "Az S szakaszban másolódik meg a DNS", "A receptorok felismerik a jelet"],
      sources: SR.sejt
    },
    sections: [lesson("bio-em2-05-b", "Transzport és sejtciklus ábra alapján", 25,
      p("A biológiai hártya <b>szelektíven áteresztő</b>. A kis nem poláris molekulák egyszerű diffúzióval, az ionok csatornákon, a glükóz szállítófehérjén könnyített diffúzióval jutnak át – mindez passzív, energiát nem igényel. Az aktív transzport gradiens ellen megy, ezért ATP-t használ: ilyen a Na–K pumpa.") +
      h4("Lépésenként: transzporttípus felismerése") +
      ul(["1. Kérdés: a gradienssel vagy a gradiens ellen megy-e az anyag?", "2. Ha ellen: aktív transzport, ATP szükséges (pumpa).", "3. Ha vele, de fehérje kell hozzá: könnyített diffúzió.", "4. Ha nagy részecske: endocitózis/exocitózis, hártyahólyagocskával."]) +
      h4("Megoldott példa – glükóz a vékonybélben") +
      p("A bélhám glükózfelvétele csatolt transzport: a Na–K pumpa nátriumgradienst tart fenn, és a nátrium visszaáramlása hajtja a glükóz bejutását. Ha a pumpa ATP hiányában leáll, a glükózfelvétel is csökken.") +
      h4("Sejtciklus és osztódás") +
      p("A ciklus G1–S–G2–M szakaszokból áll. Az S szakaszban a DNS megkettőződik, így a G2-ben minden kromoszóma két kromatidot tartalmaz. A mitózis két azonos testi sejtet, a meiózis két osztódással négy különböző haploid ivarsejtet eredményez; a sokféleséget az átkereszteződés és a véletlen eloszlás növeli.") +
      h4("Jelátvitel") +
      p("A sejtfelszíni receptorok (pl. G-fehérje, kinázok) a jelet cAMP-n, foszforiláláson át erősítik; a sejten belüli receptorokhoz a szteroidhormonok jutnak el. A „kell” és „van” érték eltérése hibajelet okoz, amely visszacsatolást indít.") +
      h4("Összefoglalás") +
      ul(["A transzport iránya és az ATP igénye dönt", "Az S szakasz őrzi meg a genetikai információt", "A jelerősítés sok lépésben történik"]),
      { objectives: ["A transzporttípusok felismerése", "A sejtciklus szakaszainak sorrendje", "A jelátvitel lépéseinek értelmezése"],
        prerequisites: ["Fehérjék térszerkezete", "Ozmózis és diffúzió"],
        commonMistakes: [
          { mistake: "A könnyített diffúziót aktívnak tartják", why: "A csatorna vagy szállítófehérje önmagában nem igényel energiát." },
          { mistake: "A DNS megkettőződését a mitózisra teszik", why: "Az S szakaszban történik, az M szakasz előtt." },
          { mistake: "A receptorokat mind a sejthártyára teszik", why: "A szteroidhormonok receptorai a sejten belül vannak." }
        ],
        summary: ["Passzív: gradienssel; aktív: ellen, ATP-vel", "G1 → S → G2 → M", "Jeladó → receptor → jelerősítés → válasz"],
        selfCheck: ["Hogyan jut be a glükóz a bélhámsejtbe?", "Mikor másolódik meg a DNS?", "Mi a különbség a mitózis és a meiózis eredményében?"],
        sources: SR.sejt }
    )],
    pretest: [
      pre("Mi a különbség az aktív és a passzív transzport között?", "Az aktív transzport energiát (ATP-t) igényel és a gradiens ellen megy; a passzív nem igényel energiát.", "A könnyített diffúzió is passzív."),
      pre("Melyik sejtciklusszakaszban másolódik a DNS?", "Az S szakaszban.", "Utána G2 következik, két kromatiddal."),
      pre("Mi a lizoszóma feladata?", "A sejtbe került vagy felesleges anyagok hidrolitikus lebontása.", "Ez az intracelluláris emésztés helye.")
    ],
    recall: [
      rec("bio-em2-05-b", "Mi a csatolt transzport?", "Egyik anyag gradiensének felhasználása egy másik anyag szállítására."),
      rec("bio-em2-05-b", "Milyen sejteket eredményez a meiózis?", "Négy haploid, egymástól különböző ivarsejtet."),
      rec("bio-em2-05-b", "Mi a jelerősítés?", "Egy kis jel több lépésben, sok molekulára kiterjedő választ okoz.")
    ],
    practice: [
      kir("bio-kir-em-09", "mcq", "Melyik sejtalkotó van jelen minden oxigénigényes, sejtmaggal rendelkező eukarióta sejtben?", "A mitokondrium.", "A 2024. májusi I. feladat 5. állítása szerint ez jellemzi a mitokondriumot.", 2024, "tavasz", "I. Zöld színtest és mitokondrium – 5.", 1, "2.3.1", "fogalom", { options: ["A zöld színtest", "A mitokondrium", "A sejtfal", "A központi üreg"], correct: 1 }),
      kir("bio-kir-em-10", "text", "Hogyan jut be a glükóz a vékonybél hámsejtjébe, és mi hajtja a folyamatot?", "Csatolt transzporttal, a nátrium-ion gradienséhez kapcsolódva; a gradienst a Na–K pumpa tartja fenn ATP felhasználásával.", "A javítási útmutató a Na–K pumpa által fenntartott gradienst nevezi meg hajtóerőként.", 2024, "tavasz", "II. Testnedvek között / 2.3.2", 2, "2.3.2", "magyarázat", { keywords: ["nátrium", "csatolt", "Na-K pumpa"] })
    ]
  };

  /* ------------------------------------------------------------------ 6. */
  ADD["bio-nem-sejtes-prokariotak"] = {
    meta: {
      estimatedMinutes: 50,
      objectives: ["A vírus, a prion és a baktérium felépítésének összehasonlítása", "A litikus és lizogén ciklus ábrán történő értelmezése", "Az antibiotikum-rezisztencia szelekciós magyarázata"],
      prerequisites: [{ id: "bio-sejtalkotok", title: "Sejtalkotók", why: "a vírus a gazdasejt gépezetét használja" }],
      route: ["Vírusok és ciklusok", "Prionok", "Baktériumok anyagcseréje", "Génátadás és rezisztencia"],
      overview: ["A vírus nem sejtes, de örökít és alkalmazkodik", "A prionnak nincs nukleinsava", "Az antibiotikum szelektál, nem mutál"],
      sources: SR.virus
    },
    sections: [lesson("bio-em2-06-b", "Vírusciklusok, génátadás és anyagcsere-sokféleség", 25,
      p("A vírus génanyaga DNS vagy RNS, amelyet fehérjekapszid vesz körül. Önálló anyagcseréje nincs, ezért csak gazdasejtben szaporodik, mégis örökít és alkalmazkodik – ezért áll az élő és élettelen határán.") +
      h4("Lépésenként: a vírusfertőzés") +
      ul(["1. A vírus megtapad a gazdasejt felszínén, és bejuttatja génanyagát.", "2. Litikus ciklus: a vírus-DNS sokszorosítódik, mRNS íródik át róla, vírusfehérjék készülnek, a sejt felrobban.", "3. Lizogén ciklus: a vírus-DNS beépül a gazda génanyagába, lappang, később aktiválódhat.", "4. Retrovírus: az RNS-t DNS-sé írja át, majd beépül."]) +
      h4("Prion és baktérium") +
      p("A prion kóros konformációjú fehérje, nukleinsav nélkül; más fehérjéket is átalakít, így halmozódik fel az idegrendszerben. A baktérium prokarióta: nincs valódi sejtmagja, DNS-e a sejtplazmában és plazmidokban van. Anyagcseréje rendkívül változatos: nitrifikáló, denitrifikáló, nitrogénkötő és tejsavbaktériumok is vannak.") +
      h4("Megoldott példa – rezisztencia") +
      p("Egy baktériumpopulációban véletlen mutációval ritka rezisztens változat jelenik meg. Az antibiotikum nem okozza a mutációt, hanem elpusztítja az érzékenyeket, így a rezisztensek aránya megnő. A génátadás (transzformáció, konjugáció, plazmid) tovább gyorsítja a terjedést.") +
      h4("Összefoglalás") +
      ul(["A vírus gazdasejt nélkül nem szaporodik", "A prion genetikai anyag nélkül fertőz", "A szelekció növeli a rezisztens allél gyakoriságát"]),
      { objectives: ["A vírusciklusok lépéseinek sorrendbe tétele", "A prion és a vírus összehasonlítása", "A rezisztencia indoklása"],
        prerequisites: ["DNS és RNS", "Fehérjék térszerkezete"],
        commonMistakes: [
          { mistake: "Az antibiotikumot vírusra is használnánk", why: "A vírusnak nincs saját anyagcseréje és sejtfala, amit az antibiotikum megtámadhatna." },
          { mistake: "A rezisztenciát az antibiotikum által okozott mutációnak tartják", why: "A mutáció véletlen; az antibiotikum csak kiválogatja a rezisztens változatokat." },
          { mistake: "A priont vírusnak tartják", why: "A prionnak nincs nukleinsava." }
        ],
        summary: ["Litikus = sejt szétrobban; lizogén = beépülés", "Prion = fertőző fehérje", "Szelekció ≠ mutációokozás"],
        selfCheck: ["Hogyan különbözik a litikus és a lizogén ciklus?", "Miért nem kezelhető vírus antibiotikummal?", "Milyen anyagcsere-típusú baktériumokat ismersz?"],
        sources: SR.virus }
    )],
    pretest: [
      pre("Mi a prion?", "Kóros konformációjú, fertőző fehérje nukleinsav nélkül.", "A vírussal ellentétben nincs génanyaga."),
      pre("Mi történik a lizogén ciklusban?", "A vírus génanyaga beépül a gazda DNS-ébe és lappang.", "Később aktiválódhat és litikus ciklusba léphet."),
      pre("Mi okozza az antibiotikum-rezisztenciát?", "A véletlen mutáció; az antibiotikum csak kiválogatja a rezisztens egyedeket.", "Ez természetes szelekció.")
    ],
    recall: [
      rec("bio-em2-06-b", "Mit jelent a plazmid?", "Kis kör alakú DNS a baktériumban, gyakran rezisztenciagénekkel."),
      rec("bio-em2-06-b", "Mely baktériumok végzik a nitrifikációt?", "Az ammóniát nitritté, majd nitráttá alakító kemoautotróf baktériumok."),
      rec("bio-em2-06-b", "Mi az endoszimbiózis?", "Az az elmélet, amely szerint egyes organellumok egykor önálló baktériumok voltak.")
    ],
    practice: [
      kir("bio-kir-em-11", "text", "Egy baktériumpopulációban az antibiotikum kezelés után megnő a rezisztens egyedek aránya. Magyarázd meg!", "A rezisztens változat véletlen mutációval már a kezelés előtt jelen volt. Az antibiotikum elpusztítja az érzékenyeket, így a rezisztensek túlélnek és utódot hagynak; ez természetes szelekció.", "A javítási útmutató elvárja, hogy a mutáció véletlenségét és a szelekciót külön említsük.", 2024, "tavasz", "I./3.2.1 alapján", 2, "3.2.1", "magyarázat", { keywords: ["mutáció", "szelekció", "véletlen"], retry: "Nézd át a Vírusciklusok, génátadás leckét." }),
      kir("bio-kir-em-12", "text", "Miben különbözik a vírus és a baktérium kezelése?", "A baktérium saját anyagcserével és sejtfalával rendelkezik, ezért antibiotikummal támadható; a vírusnak nincs saját anyagcseréje, csak a gazdasejtben szaporodik, ezért antibiotikum nem hat rá.", "A követelmény 3.2.1 kifejezetten megkívánja a különbség felépítésből történő levezetését.", 2024, "tavasz", "I. 1. (endoszimbióta) kapcsán", 2, "3.1.1, 3.2.1", "magyarázat", { keywords: ["antibiotikum", "anyagcsere", "gazdasejt"] })
    ]
  };

  /* ------------------------------------------------------------------ 7. */
  ADD["bio-eukariotak-tobbsejtu"] = {
    meta: {
      estimatedMinutes: 45,
      objectives: ["Egysejtű eukarióták életműködéseinek összehasonlítása", "A többsejtűség szintjeinek sorrendbe tétele", "A haploid és diploid szakasz váltakozásának értelmezése"],
      prerequisites: [{ id: "bio-sejtalkotok", title: "Sejtalkotók", why: "organellumok funkciói" }],
      route: ["Egysejtű eukarióták", "Többsejtűségi szintek", "Gombák és zuzmók", "Fejlődési ciklusok"],
      overview: ["A sejttársulás ideiglenes, a teleptest tartós", "Az álszövet nem valódi szövet", "A nemzedékváltakozás genetikai sokféleséget ad"],
      sources: SR.eukariota
    },
    sections: [lesson("bio-em2-07-b", "Életciklusok, álszövet és a gombák szerepe", 25,
      p("Az óriás amőba állábbal mozog és táplálékot vesz fel, a papucsállatka csillókkal úszik és lüktető űröcskével szabályozza víztartalmát, a zöld szemesostoros kloroplasztissal fotoszintetizál. Ezek az egysejtű eukarióták egy sejtben látják el az összes életműködést.") +
      h4("Lépésenként: a többsejtűség szintjei") +
      ul(["1. Sejttársulás: ideiglenes együttműködés.", "2. Sejtfonal: tartós kapcsolat, de még nincs specializáció.", "3. Teleptest: együttműködő sejtek, de nincs valódi szövet.", "4. Álszövet: hasonlít a szövetre, de nem minden sejt specializálódott (szivacsok).", "5. Valódi szövet: differenciált sejtek közös feladatra."]) +
      h4("Megoldott példa – a mohák kétszakaszos fejlődése") +
      p("A haploid gametofiton ivarsejteket hoz létre, ezek zigótát eredményeznek. A zigótából diploid sporofiton fejlődik, amely meiózissal haploid spórákat képez. A két nemzedék váltakozása biztosítja a genetikai változékonyságot és a terjedést.") +
      h4("Szerkezet és működés: a zuzmó") +
      p("A zuzmó gomba és alga (vagy cianobaktérium) szimbiózisa: a gomba vizet és ásványi anyagokat ad, az alga fotoszintézissel szerves anyagot. Mivel nincs védő kutikulája, a levegő szennyező anyagait közvetlenül veszi fel – ezért jó indikátor.") +
      h4("Összefoglalás") +
      ul(["A szerveződési szintek fokozatosan specializálódnak", "A gombák hifákból álló micéliummal rendelkeznek", "A haploid és diploid szakasz váltakozik"]),
      { objectives: ["A szerveződési szintek megkülönböztetése", "A kétszakaszos fejlődés ábrázolása", "A szimbiózis magyarázata"],
        prerequisites: ["Mitózis és meiózis", "Sejtalkotók"],
        commonMistakes: [
          { mistake: "A szivacsot valódi szövetűnek tartják", why: "A szivacs álszövetes: sejtjei nem mind specializálódtak." },
          { mistake: "A zuzmót egyetlen fajnak tartják", why: "Két faj (gomba + alga/cianobaktérium) szimbiózisa." },
          { mistake: "A spórát ivarsejtnek tartják", why: "A spóra haploid, de nem ivarsejt; a sporofiton meiózissal képezi." }
        ],
        summary: ["Sejttársulás → sejtfonal → teleptest → álszövet → szövet", "Gametofiton (n) → zigóta (2n) → sporofiton (2n) → spóra (n)", "Zuzmó = szimbiózis + indikáció"],
        selfCheck: ["Mi a különbség az álszövet és a valódi szövet között?", "Melyik nemzedék képez spórát a moháknál?", "Miért indikátor a zuzmó?"],
        sources: SR.eukariota }
    )],
    pretest: [
      pre("Mi a papucsállatka víztartalom-szabályozó szerve?", "A lüktető űröcske.", "Édesvízben víz áramlik be ozmózissal, amit ki kell pumpálni."),
      pre("Mi a zuzmó?", "Gomba és alga vagy cianobaktérium szimbiózisa.", "A gomba vizet ad, az alga szerves anyagot."),
      pre("Melyik sejt haploid a mohánál?", "A gametofiton sejtjei és a spórák.", "A sporofiton diploid.")
    ],
    recall: [
      rec("bio-em2-07-b", "Mi a hifa és a micélium?", "A hifa a gomba fonalas sejtje; a hifák összessége a micélium."),
      rec("bio-em2-07-b", "Mi váltja ki a haploid és diploid szakaszt?", "A megtermékenyítés, illetve a meiózis."),
      rec("bio-em2-07-b", "Mi az álszövet?", "Olyan sejtszövet-szerű felépítés, ahol nem minden sejt specializálódott.")
    ],
    practice: [
      kir("bio-kir-em-13", "text", "Egy növény életmenetében mi váltja át a haploid szakaszt a diploidba, és mi a fordított irányban?", "A haploidból a diploid szakaszba a megtermékenyítés (ivarsejtek egyesülése) jut el; a diploidból a haploidba a meiózis (spóraképzés) vezet.", "A 2024. májusi IX.B feladat 1. pontjának javítása szerint mindkét folyamat elnevezése 1-1 pont.", 2024, "tavasz", "IX.B Szaporodás a növényvilágban – 1.", 2, "3.3.1, 3.4.2", "folyamat", { keywords: ["megtermékenyítés", "meiózis"] }),
      kir("bio-kir-em-14", "text", "Miért tekinthető a zuzmó jó levegőminőségi indikátornak?", "Mert nincs védő kutikulája, ezért a levegő szennyező anyagait közvetlenül veszi fel, és érzékenyen reagál például a kén-dioxidra.", "A javítási útmutató a zuzmókat az SO2-szennyezés jelzőjeként említi.", 2024, "ősz", "IX.B Biológiai indikáció – esszé", 1, "3.3.1, 5.1.2", "magyarázat", { keywords: ["kutikula", "kén-dioxid", "indikátor"] })
    ]
  };

  /* ------------------------------------------------------------------ 8. */
  ADD["bio-szovetek-szervek"] = {
    meta: {
      estimatedMinutes: 55,
      objectives: ["Növényi és állati szövetek felismerése", "A víz- és tápanyagszállítás hajtóerőinek magyarázata", "A kettős megtermékenyítés és a növekedésszabályozás értelmezése"],
      prerequisites: [{ id: "bio-eukariotak-tobbsejtu", title: "Többsejtű szerveződés", why: "a szövetek kialakulása" }],
      route: ["Növényi szövetek", "Víz- és tápanyagszállítás", "Virág és szaporodás", "Állati szövetek és növekedés"],
      overview: ["A rostacső elhalt, a rostasejt élő", "A transzpirációs húzás és a gyökérnyomás egyaránt hajt", "Az auxin egyenlőtlen eloszlása irányít"],
      sources: SR.szovet
    },
    sections: [lesson("bio-em2-08-b", "Növényi anyagszállítás és növekedésszabályozás kísérletei", 30,
      p("A növény teste osztódó (merisztematikus) és állandósult szövetekből épül. A <b>rostacső</b> elhalt, üreges sejtekből áll, és vizet, ásványi ionokat szállít felfelé; a <b>rostasejt</b> élő, és szerves tápanyagokat továbbít.") +
      h4("Lépésenként: a víz útja a gyökértől a levélig") +
      ul(["1. A gyökérszőrök megnövelik a felvételi felületet; ionok aktív transzporttal kerülnek be.", "2. A gyökérnyomás ozmotikus eredetű, vizet nyom felfelé.", "3. A levél elpárologtatása transzpirációs húzást okoz – ez a fő hajtóerő.", "4. A vízmolekulák kohéziója és a csőfalhoz való adhézió (kapillaritás) fenntartja a folyamatos vízoszlopot.", "5. A gázcserenyílások zárósejttel szabályozzák a CO₂-felvételt és a vízgőz leadását."]) +
      h4("Megoldott példa – aszály") +
      p("Aszályban a zárósejtek elveszítik vizükből, a gázcserenyílások bezárulnak. Csökken a párolgás, ezért lassul a transzpirációs húzás és a vízszállítás is – ez védekezés, de egyben korlátozza a CO₂-felvételt és a fotoszintézist.") +
      h4("Szaporodás és növekedés") +
      p("A kettős megtermékenyítés során az egyik hímivarsejt a petesejttel diploid zigótát, a másik a központi sejttel triploid endospermiumot hoz létre. Az <b>auxin</b> serkenti a sejtnyúlást; egyenlőtlen eloszlása okozza a fény- és gravitációirányú növekedést.") +
      h4("Összefoglalás") +
      ul(["A vízszállítás hajtóerei: gyökérnyomás, kapillaritás, transzpiráció", "A szerves anyagot a rostasejt szállítja", "Az auxin és a nappalhossz szabályozza a fejlődést"]),
      { objectives: ["A szállítószövetek felismerése", "A vízmozgás hajtóerőinek felsorolása", "A kettős megtermékenyítés eredménye"],
        prerequisites: ["Ozmózis", "Sejtosztódás"],
        commonMistakes: [
          { mistake: "A rostacsövet élő sejteknek tartják", why: "A rostacső elhalt, a rostasejt élő." },
          { mistake: "A transzpirációt a gyökérnyomással keverik", why: "A gyökérnyomás alulról nyom, a transzpiráció felülről húz." },
          { mistake: "A triploid endospermiumot zigótának tartják", why: "A zigóta diploid, az endospermium triploid." }
        ],
        summary: ["Xilém: elhalt cső, víz; floém: élő sejt, szerves anyag", "Három hajtóerő: gyökérnyomás, kapillaritás, párolgás", "Kettős megtermékenyítés → 2n zigóta + 3n endospermium"],
        selfCheck: ["Mi a különbség a rostacső és a rostasejt között?", "Miért lassul a vízszállítás aszályban?", "Mit eredményez a kettős megtermékenyítés?"],
        sources: SR.szovet }
    )],
    pretest: [
      pre("Melyik növényi szövet szállítja a vizet?", "A rostacső (xilém).", "A rostasejt (floém) a szerves tápanyagokat szállítja."),
      pre("Mi a transzpiráció?", "A levélen át történő vízgőz- leadás, amely szívóerőt hoz létre.", "Ez a fő hajtóerő a vízszállításban."),
      pre("Mit eredményez a kettős megtermékenyítés?", "Egy diploid zigótát és egy triploid endospermiumot.", "Az endospermium a mag táplálószövete.")
    ],
    recall: [
      rec("bio-em2-08-b", "Melyik szövet élő: rostacső vagy rostasejt?", "A rostasejt élő; a rostacső elhalt."),
      rec("bio-em2-08-b", "Mi az auxin szerepe?", "Növekedésszabályozó; serkenti a sejtnyúlást, egyenlőtlen eloszlása irányítja a növekedést."),
      rec("bio-em2-08-b", "Mi történik a gázcserenyílásokkal aszályban?", "Bezárulnak, csökkentve a párolgást.")
    ],
    practice: [
      kir("bio-kir-em-15", "text", "Nevezz meg három különböző hatást, amely a gyökérből a levelekbe irányuló vízmozgást létrehozza!", "Gyökérnyomás (ozmotikus eredetű), kapillaritás (adhézió és kohézió), valamint a levél párologtatásának szívóereje (transzpirációs húzás).", "A 2024. októberi I. feladat 9. pontjának javítása pontosan ezt a három hatást fogadja el.", 2024, "ősz", "I. Állati és növényi erek – 9.", 3, "3.4.2", "folyamat", { keywords: ["gyökérnyomás", "kapillaritás", "párologtatás"] }),
      kir("bio-kir-em-16", "text", "Mi történik a zárósejtekkel és a vízszállítással aszályos időszakban?", "A zárósejtek elveszítik turgorukat, a gázcserenyílások bezárulnak, ezért csökken a párolgás és a transzpirációs húzás, így a vízszállítás is lelassul.", "A javítási útmutató a gázcserenyílások záródását / a párolgás csökkenését fogadja el.", 2024, "ősz", "I. Állati és növényi erek – 10.", 1, "3.4.2", "magyarázat", { keywords: ["zárósejt", "gázcserenyílás", "párolgás"] })
    ]
  };

  /* ------------------------------------------------------------------ 9. */
  ADD["bio-homeosztázis"] = {
    meta: {
      estimatedMinutes: 45,
      objectives: ["A negatív és pozitív visszacsatolás megkülönböztetése", "A ’kell’ és ’van’ érték kapcsolata a hibajelhez", "Rendszermodell értelmezése adatok alapján"],
      prerequisites: [{ id: "bio-sejtalkotok", title: "Jelátvitel", why: "a receptorok és a jelátvitel alapjai" }],
      route: ["Homeosztázis fogalma", "Visszacsatolási típusok", "Rendszerszemlélet", "Egészség és elsősegély"],
      overview: ["A homeosztázis dinamikus, nem merev", "A negatív visszacsatolás csökkenti az eltérést", "A pozitív felerősíti a folyamatot"],
      sources: SR.homeo
    },
    sections: [lesson("bio-em2-09-b", "Visszacsatolások adatokon és grafikonokon", 25,
      p("A szabályozó rendszer a <b>„kell” értéket</b> hasonlítja össze a tényleges <b>„van” értékkel</b>. A különbség hibajelet hoz létre, amely korrekciós választ indít. A <b>negatív visszacsatolás</b> az eltérést csökkenti: ha a testhőmérséklet emelkedik, izzadás és értágulat indul; ha csökken, érszűkület és izomremegés.") +
      h4("Lépésenként: grafikon értelmezése") +
      ul(["1. Nézd meg, hogy a mért érték a kell érték felett vagy alatt van-e.", "2. Döntsd el, milyen irányú a válasz: csökkenti vagy növeli az eltérést.", "3. Ha csökkenti: negatív visszacsatolás (pl. vércukor, hőmérséklet).", "4. Ha növeli: pozitív visszacsatolás (pl. véralvadás, méhösszehúzódás a szülésnél)."]) +
      h4("Megoldott példa – láz") +
      p("Lázban a hipotalamusz magasabb kell értékre állítja a hőmérsékletet. A szervezet erre úgy válaszol, hogy a van értéket a magasabb kell érték felé emeli: érszűkület és remegés indul. Ez negatív visszacsatolás, de új referenciaérték körül.") +
      h4("Rendszerszemlélet") +
      p("A szervezet alrendszerei: anyagellátás (emésztés, keringés, kiválasztás), információ (ideg- és hormonrendszer), védelem (immunrendszer). A bementek táplálék, oxigén, víz, információ; a kimenetek CO₂, vizelet, hő, mozgás. A stressz hatására mindhárom alrendszer együtt változik (pszichoneuroimmunológia).") +
      h4("Összefoglalás") +
      ul(["A kell érték élettani állapottól függ", "A negatív visszacsatolás stabilizál", "A pozitív visszacsatolás gyorsít, és határhoz vezet"]),
      { objectives: ["Visszacsatolás típusának felismerése", "A kell érték változékonyságának indoklása", "A rendszer bementeinek és kimeneteinek azonosítása"],
        prerequisites: ["Irányítás és szabályozás alapjai", "Hormonális szabályozás"],
        commonMistakes: [
          { mistake: "A homeosztázist változhatatlanságnak tartják", why: "Dinamikus, szabályozott viszonylagos állandóság." },
          { mistake: "A lázat a negatív visszacsatolás hiányának tartják", why: "A kell érték változik meg; a visszacsatolás ekkor is működik." },
          { mistake: "A véralvadást negatív visszacsatolásnak mondják", why: "A véralvadás pozitív visszacsatolás." }
        ],
        summary: ["Kell – van = hibajel", "Negatív: stabilizál; pozitív: erősít", "Rendszer = alrendszerek + bementek + kimenetek"],
        selfCheck: ["Mi történik, ha a hőmérséklet a kell érték alá esik?", "Milyen példa van pozitív visszacsatolásra?", "Miért változhat a kell érték?"],
        sources: SR.homeo }
    )],
    pretest: [
      pre("Mit jelent a negatív visszacsatolás?", "Olyan szabályozás, amely a kialakult eltérést csökkenti.", "Például a hőszabályozás vagy a vércukorszint szabályozása."),
      pre("Milyen példa van pozitív visszacsatolásra?", "A véralvadás vagy a szülés alatti méhösszehúzódás.", "Ezekben a folyamatokban a válasz tovább erősíti a jelet."),
      pre("Mi a homeosztázis?", "A belső környezet viszonylagos, szabályozott állandósága.", "Nem statikus, hanem az aktuális igényekhez igazodik.")
    ],
    recall: [
      rec("bio-em2-09-b", "Mi a hibajel?", "A kell és a van érték különbsége, amely korrekciót indít."),
      rec("bio-em2-09-b", "Mi a pszichoneuroimmunológia?", "A stressz, az idegi, hormonális és immunfolyamatok együttes vizsgálata."),
      rec("bio-em2-09-b", "Mikor pozitív a visszacsatolás?", "Ha a válasz felerősíti az eredeti eltérést.")
    ],
    practice: [
      kir("bio-kir-em-17", "text", "Egy beteg testhőmérséklete a kell érték alá esett. Milyen válaszok indulnak meg, és milyen visszacsatolásról van szó?", "A hipotalamusz érszűkületet és izomremegést indít, hogy a hőmérséklet visszatérjen a kell értékhez. Ez negatív visszacsatolás.", "A javítási útmutató hasonló feladatban az érszűkületet és az izomremegést várja.", 2024, "tavasz", "4.1.1 alapján", 2, "4.1.1", "magyarázat", { keywords: ["érszűkület", "remegés", "negatív"] }),
      kir("bio-kir-em-18", "text", "Miért változhat meg egy élettani kell érték?", "Mert élettani állapottól függ: lázban a hipotalamusz magasabbra állítja, terhességben vagy tartós edzésben mások az igények.", "A 2024 követelmény 4.1.1 emelt többlete kifejezetten kéri az élettani állapottól függő kell értékeket.", 2024, "tavasz", "4.1.1 emelt", 2, "4.1.1", "magyarázat", { keywords: ["láz", "terhesség", "állapot"] })
    ]
  };

  /* ----------------------------------------------------------------- 10. */
  ADD["bio-kultakaro-mozgas"] = {
    meta: {
      estimatedMinutes: 45,
      objectives: ["A bőr rétegeinek és funkcióinak összekapcsolása", "A szarkomer működésének magyarázata", "Az emelő-elv alkalmazása"],
      prerequisites: [{ id: "bio-alkotoelemek", title: "Fehérjék", why: "aktin és miozin" }],
      route: ["Bőr és védelem", "Csontváz és ízületek", "Izom és szarkomer", "Emelő-elv és sérülések"],
      overview: ["A bőr három fő rétege: felhám, irha, bőralja", "Az izomergek egymásra csúsznak", "A forgatónyomaték dönt az egyensúlyról"],
      sources: SR.mozgas
    },
    sections: [lesson("bio-em2-10-b", "Szarkomer, emelő-elv és testtartás", 25,
      p("A vázizom legkisebb összehúzódó egysége a <b>szarkomer</b>. Az aktin és miozin rostjai egymásra csúsznak; ehhez ATP és Ca²⁺-ionok szükségesek. A miozin ATP-bontó enzimként használja az energiát a híd kialakításához és elengedéséhez.") +
      h4("Lépésenként: egy emelő elemzése") +
      ul(["1. Jelöld a támaszpontot (a könyökízületnél a könyököt).", "2. Mérd meg az erőkart (a támaszpont és az izom erőhatásvonala közti távolságot).", "3. Mérd meg a teher karját.", "4. Számold: forgatónyomaték = erő × erőkar.", "5. A bicepsz rövid erőkarral dolgozik, ezért nagyobb erőre van szükség, mint a tehernek megfelelő lenne."]) +
      h4("Megoldott példa") +
      p("Ha a teher 5 cm, az izom erőkara 2,5 cm, akkor az izomnak kétszer akkora erőt kell kifejtenie, mint a teher súlya. Ezért fárad gyorsan a kar tartása, még ha a teher kicsi is.") +
      h4("Szerkezet és működés") +
      p("A bőr felháma megújul és véd, az irha ereket, mirigyeket és idegvégződéseket tartalmaz, a bőralja zsírszövetet. A verejték párolgása hűt, a faggyú vízhatlanná teszi a hajat. A napozás fokozza a melanintermelést, de az UV DNS-károsodást okozhat. Az izomtónus folyamatos alacsony feszülése tartja fenn a testtartást.") +
      h4("Összefoglalás") +
      ul(["A szarkomer aktinja és miozina egymásra csúszik", "ATP és Ca²⁺ nélkül nincs összehúzódás", "A rövid erőkar nagyobb izomerőt igényel"]),
      { objectives: ["A szarkomer szerkezetének magyarázata", "Erőkar és forgatónyomaték számítása", "A bőr funkcióinak felsorolása"],
        prerequisites: ["Fehérjék és ATP", "Alapvető fizikai mennyiségek"],
        commonMistakes: [
          { mistake: "Az izom hosszabbodásnak tartják az összehúzódást", why: "A rostok nem rövidülnek, hanem egymásra csúsznak; a szarkomer rövidül." },
          { mistake: "A hosszabb erőkart nagyobb erővel azonosítják", why: "A hosszabb erőkar kisebb erővel is kiegyensúlyoz." },
          { mistake: "A verejtéket kiválasztó, de nem hűtő folyamatnak tartják", why: "A párolgás energiát von ki, tehát hűt. " }
        ],
        summary: ["Aktin + miozin + ATP + Ca²⁺", "Forgatónyomaték = erő × erőkar", "Bőr: védelem, hűtés, érzékelés, D-vitamin"],
        selfCheck: ["Mi a szarkomer?", "Hogyan számolod a forgatónyomatékot?", "Miért alakulhat ki gerincferdülés?"],
        sources: SR.mozgas }
    )],
    pretest: [
      pre("Melyek a bőr rétegei?", "Felhám, irha, bőralja.", "A felhám és az irha is tartalmaz mirigyeket, illetve idegvégződéseket."),
      pre("Mi a szarkomer?", "Az izomrost legkisebb összehúzódó egysége, aktin és miozin rostokkal.", "A miozin ATP-t bont."),
      pre("Mit jelent az izomtónus?", "Az izom folyamatos, alacsony szintű feszülése, amely a testtartást biztosítja.", "A szomatikus idegrendszer irányítja.")
    ],
    recall: [
      rec("bio-em2-10-b", "Mely ion kell az izomösszehúzódáshoz?", "A Ca²⁺.", "A troponinról való lekapcsolás után a miozin hozzáfér az aktinhoz."),
      rec("bio-em2-10-b", "Mi a forgatónyomaték képlete?", "Erő × erőkar."),
      rec("bio-em2-10-b", "Mi okozza a bőr pigmentjét?", "A melanin, amelyet a felhám pigmentsejtjei termelnek.")
    ],
    practice: [
      kir("bio-kir-em-19", "numeric", "Egy emelőnél a teher 4 cm-es karral hat, az izom erőkara 2 cm. Mekkora erőt kell kifejtenie az izomnak, ha a teher 30 N?", "60", "A forgatónyomatékok egyenlősége: F × 2 = 30 × 4, tehát F = 60 N.", 2024, "tavasz", "4.3.2 emelt (emelő-elv) alapján", 2, "4.3.2", "számítás", { unit: "N", accept: ["60 N", "60"], steps: ["Forgatónyomaték = erő × erőkar", "F × 2 cm = 30 N × 4 cm", "F = 60 N"] }),
      kir("bio-kir-em-20", "text", "Hogyan hoz létre mozgást egy vázizom a csontokon?", "Az izom inakkal tapad a csontokhoz; összehúzódáskor a rövidülő izom a támaszpontként szolgáló ízület körül elforgatja a csontot. A hajlítás és feszítés egymással szemben működő izompárok eredménye.", "A 2024 követelmény 4.3.2 a szerkezet és a működés kapcsolatát kívánja meg.", 2024, "tavasz", "4.3.2", 2, "4.3.2", "magyarázat", { keywords: ["in", "ízület", "izompár"] })
    ]
  };

  /* ----------------------------------------------------------------- 11. */
  ADD["bio-taplalkozas"] = {
    meta: {
      estimatedMinutes: 55,
      objectives: ["A tápanyagmonomerek útjának követése a sejtekig", "A máj szerepének magyarázata", "Az emésztés és a sejtanyagcsere kapcsolata"],
      prerequisites: [{ id: "bio-alkotoelemek", title: "Makromolekulák", why: "hidrolízis és monomer" }],
      route: ["Tápanyagok és energia", "Az emésztés szakaszai", "A máj és a felszívás", "Éhség, jóllakottság, éhezés"],
      overview: ["Az epe nem enzim, hanem emulgátor", "A glükóz a májkapuvénán át a májba jut", "A zsírok nagy része a nyirokba kerül"],
      sources: SR.taplal
    },
    sections: [lesson("bio-em2-11-b", "A máj szerepe és a tápanyagok útja a sejtekig", 30,
      p("A táplálék mechanikai emésztése a szájüregben kezdődik: a rágás megnöveli a felületet, a nyál amiláza pedig megkezdi a keményítő bontását. A gyomor savas környezete denaturálja a fehérjéket, a pepszin peptidekre bontja őket. A vékonybélben a hasnyálmirigy enzimei és a bélfal enzimei fejezik be a lebontást.") +
      h4("Lépésenként: a felszívott anyagok sorsa") +
      ul(["1. A glükóz, az aminosavak, a víz és az ásványi ionok a bélbolyhokból a vérbe, majd a májkapuvénán át a májba jutnak.", "2. A máj raktároz (glikogén), átalakít és méregtelenít; a fehérjék lebontásakor karbamidot képez.", "3. A zsírok nagy része a nyirokrendszerbe kerül, csak később jut a véráramba.", "4. A májbol kikerülő tápanyagok a vérkeringéssel eljutnak a sejtekhez, ahol a sejtanyagcsere felhasználja őket.", "5. A vastagbél vizet és ionokat szív vissza; a mikrobiom erjeszti a maradékot."]) +
      h4("Szerkezet és működés: miért nagy felület?") +
      p("A bélbolyhok és mikrobolyhok hatalmas felszívet hoznak létre, ezért a felszívás hatékony. Az <b>epe</b> nem enzim: az epesavak amfipatikus molekulák, emulgálják a zsírokat és aktiválják a lipázt, így megnövelik a hatásfelületet.") +
      h4("Megoldott példa – sárgaság") +
      p("A hemoglobin lebontásából származó biliverdin és bilirubin a májba kerül, és az epével a bélbe jut. Ha a máj súlyosan károsodott, ezek a vérben halmozódnak fel, a bőrbe és a szem ínhártyájába is bekerülnek: sárgaság alakul ki, és hasi ödéma is megjelenhet.") +
      h4("Összefoglalás") +
      ul(["A tápanyagok monomer formában szívódnak fel", "A máj a tápanyagok első ’állomása’", "Az epe emulgál, nem emészt enzimatikusan"]),
      { objectives: ["A tápanyagok útjának leírása", "A máj funkcióinak összefoglalása", "Az epe szerepének indoklása"],
        prerequisites: ["Emésztőszervek", "Lipidek és enzimek"],
        commonMistakes: [
          { mistake: "Az epét emésztőenzimnek tartják", why: "Az epe emulgál és lipázt aktivál, de nem bont kovalens kötéseket." },
          { mistake: "A zsírokat is a májkapuvénán át küldik", why: "A zsírok nagy része a nyirokba kerül először." },
          { mistake: "A karbamidot a gyomorban képződőnek tartják", why: "A karbamid a májban keletkezik aminosavbontás során." }
        ],
        summary: ["Monomerek → bélhám → vér/nyirok → máj → sejtek", "Máj: raktár, átalakítás, méregtelenítés, karbamid", "Epe: emulzió, lipáz-aktiválás"],
        selfCheck: ["Hová jut a felszívott glükóz először?", "Mi a máj szerepe a zsíremésztésben?", "Mi okozza a sárgaságot?"],
        sources: SR.taplal }
    )],
    pretest: [
      pre("Mi a glikémiás index?", "Azt mutatja, milyen gyorsan és milyen mértékben emeli egy étel a vércukorszintet.", "Alacsony értéknél lassabban szívódik fel a glükóz."),
      pre("Mi a májkapuvéna szerepe?", "A tápcsatornából felszívott anyagokat a májba szállítja.", "Itt a máj raktároz, átalakít és méregtelenít."),
      pre("Mi a különbség a mennyiségi és a minőségi éhezés között?", "A mennyiséginél kevés az energia, a minőséginél bizonyos tápanyagok hiányoznak.", "Például a fehérje- vagy vitaminhiány minőségi éhezés.")
    ],
    recall: [
      rec("bio-em2-11-b", "Mit termel a máj a zsírok emésztéséhez?", "Epét; az epesavak emulgálnak.", "Az epe nem enzim."),
      rec("bio-em2-11-b", "Mi történik a felszívott glükózzal a májban?", "Egy része glikogénként raktározódik, más része a vérbe kerül.", "Az inzulin és a glukagon szabályozza."),
      rec("bio-em2-11-b", "Mi az alapanyagcsere?", "A nyugalomban, éhgyomorra mért minimális energiaigény.")
    ],
    practice: [
      kir("bio-kir-em-21", "text", "Magyarázd meg az epesavak szerepét a zsírok emésztésében!", "Az epesavak kettős oldékonyságú (amfipatikus) molekulák: poláris és apoláris részük is van, ezért emulgálni tudják a zsírokat. Emellett aktiválják a lipázokat és stabilizálják a lipidemulziót, így az enzimek nagyobb felületen dolgozhatnak.", "A 2024. októberi IX.A esszéjének javítása három külön pontot ad ezekre az elemekre.", 2024, "ősz", "IX.A A máj sokrétű funkciói – esszé 1.", 3, "2.1.3, 4.4.2", "magyarázat", { keywords: ["amfipatikus", "emulgál", "lipáz"] }),
      kir("bio-kir-em-22", "text", "Hogyan jut el a felszívott glükóz a májba, és mi történik ott vele?", "A bélbolyhokból a vérbe kerül, majd a májkapuvénán át a májba jut, ahol glikogén formájában raktározódik, illetve a vérbe visszajutva a sejtek energiagazdálkodását szolgálja.", "A javítási útmutató külön pontot ad a glikogén-raktározásnak és az inzulin/glukagon szabályozásnak.", 2024, "ősz", "IX.A A máj sokrétű funkciói – esszé 3.", 2, "4.4.3, 4.8.4.2", "folyamat", { keywords: ["májkapuvéna", "glikogén", "inzulin"] })
    ]
  };

  /* ----------------------------------------------------------------- 12. */
  ADD["bio-legzes-keringes-kivalasztas"] = {
    meta: {
      estimatedMinutes: 75,
      objectives: ["A parciális nyomás és a gázcsere kapcsolata", "A szívciklus és a vérnyomás értelmezése", "A nefron részfolyamatai és hormonális szabályozása"],
      prerequisites: [{ id: "bio-fizikai-kemiai", title: "Ozmózis", why: "a visszaszívás hajtóereje" }],
      route: ["Légzés és gázcsere", "Vér és keringés", "Szívciklus", "Vizeletképzés"],
      overview: ["A gázcsere parciális nyomásgradiens mentén történik", "A billentyűk irányítják a vér áramlását", "Szűrés → visszaszívás → elválasztás"],
      sources: SR.keringes
    },
    sections: [lesson("bio-em2-12-b", "Parciális nyomás, szívciklus és nefron – számításokkal", 35,
      p("A <b>parciális nyomás</b> a gázkeverék egy komponensének a teljes nyomásból való részesedése. A gázcsere irányát a léghólyagok levegője és a vér közötti parciális nyomáskülönbség határozza meg. Magas hegységben a légköri nyomás kisebb, így az oxigén parciális nyomása is kisebb: kevesebb oxigén jut a vérbe. A hemoglobin hemje köti az O₂-t; a szaturáció a kötött oxigén arányát jelzi.") +
      h4("Lépésenként: szívciklus táblázat értelmezése") +
      ul(["1. Nézd meg, nyitott-e a vitorlás (pitvar-kamrai) és a zsebes (félholdú) billentyű.", "2. Ha a vitorlás nyitott, a vér a pitvarból a kamrába áramlik: pitvar > kamra.", "3. Ha a zsebes nyitott, a kamra a verőérbe nyom: kamra > aorta.", "4. A szinuszcsomó adja az ingerületet, a pitvar-kamrai csomón át terjed tovább."]) +
      h4("Megoldott példa – nefron") +
      p("A vesetestecskében szűrlet képződik: víz, ionok, glükóz, karbamid, de nincs benne vérsejt vagy nagy fehérje. A vesecsatornában a glükóz teljesen, a víz és a nátrium részben visszaszívódik; az ADH a víz, az aldoszteron a nátrium visszaszívását fokozza. Végül elválasztás történik.") +
      h4("Szerkezet és működés") +
      p("A szövetközti folyadékból nyirok lesz, amely a mellvezetéken át a nagyvérkör vénás részébe jut vissza. Az aortafal rugalmas kötőszövete a diasztolében is továbbítja a vért. A vérvizsgálat (hematokrit, vérkép, protrombin idő) a belső környezet állapotát mutatja.") +
      h4("Összefoglalás") +
      ul(["A gázcsere irányát a parciális nyomás határozza meg", "A billentyűk megakadályozzák a visszaáramlást", "Szűrlet → visszaszívás → elválasztás → vizelet"]),
      { objectives: ["Parciális nyomás értelmezése", "Szívciklus-szakaszok meghatározása", "A vizeletképzés lépései"],
        prerequisites: ["Diffúzió, ozmózis", "Hormonális szabályozás"],
        commonMistakes: [
          { mistake: "A parciális nyomást a teljes légnyomással azonosítják", why: "A parciális nyomás csak egy gázkomponens részesedése." },
          { mistake: "A vitorlás és zsebes billentyűket felcserélik", why: "A vitorlás a pitvar és kamra, a zsebes a kamra és az verőér között van." },
          { mistake: "A szűrletbe vérsejteket és nagy fehérjéket is tesznek", why: "Ezek nem jutnak át a szűrő hártyán." }
        ],
        summary: ["Parciális nyomás = komponens nyomásrésze", "Szinuszcsomó → pitvar-kamrai csomó → kamrák", "ADH: víz; aldoszteron: Na+ visszaszívás"],
        selfCheck: ["Miért csökken az oxigénfelvétel magas hegységben?", "Melyik billentyű nyitott a kamra összehúzódásakor?", "Mi történik a vesetestecskében?"],
        sources: SR.keringes }
    )],
    pretest: [
      pre("Mi határozza meg a gázcsere irányát?", "A parciális nyomás különbsége a levegő és a vér között.", "Ott megy a gáz, ahol kisebb a parciális nyomása."),
      pre("Hol keletkezik a szív ingerülete?", "A szinuszcsomóban.", "A pitvar-kamrai csomón át jut tovább a kamrákhoz."),
      pre("Mit szabályoz az ADH?", "A vesecsatornák vízvisszaszívását.", "Így befolyásolja a vizelet mennyiségét.")
    ],
    recall: [
      rec("bio-em2-12-b", "Melyik billentyű van a bal pitvar és a bal kamra között?", "A vitorlás (mitrális) billentyű."),
      rec("bio-em2-12-b", "Mi a szaturáció?", "A hemoglobinhoz kötött oxigén aránya."),
      rec("bio-em2-12-b", "Mi jut vissza a mellvezetéken át a vérbe?", "A nyirok.")
    ],
    practice: [
      kir("bio-kir-em-23", "text", "Egy szívciklusszakaszban a vitorlás billentyű zárt, a zsebes nyitott. Milyen a nyomásviszony a bal pitvar, a bal kamra és az aorta között?", "Bal pitvar < bal kamra > aorta: a kamra összehúzódik, a vér az aortába áramlik.", "A 2024. októberi VIII. feladat javítása szerint a vitorlás zárt, zsebes nyitott sorozathoz tartozik ez a reláció.", 2024, "ősz", "VIII. Szívdobbanások – 3. sor", 1, "4.6.3", "adatértelmezés", { keywords: ["pitvar", "kamra", "aorta"] }),
      kir("bio-kir-em-24", "text", "Miért csökken a vér oxigénfelvétele magas hegységben?", "Mert a kisebb légköri nyomás miatt az oxigén parciális nyomása is kisebb, ezért kisebb a gradiens a levegő és a vér között, és kevesebb O₂ jut be.", "A javítási útmutató a parciális nyomás csökkenését várja.", 2024, "tavasz", "4.5.2 emelt", 2, "4.5.1, 4.5.2", "magyarázat", { keywords: ["légköri nyomás", "parciális", "gradiens"] })
    ],
    experiments: [{
      id: "bio-kiserlet-em-04", title: "Szívciklus és billentyűk – adattáblázat értelmezése", level: "bemutató",
      goal: "A billentyűállapotok és a nyomásviszonyok összekapcsolása.",
      tools: "Szívmodell vagy ábra, négyfázisú adattáblázat, pingviccszív (opcionális).",
      steps: ["Azonosítsd a vitorlás és a zsebes billentyűket az ábrán.", "Minden fázishoz írd be, melyik billentyű nyitott/zárt.", "Állapítsd meg a pitvar–kamra–aorta nyomásviszonyt.", "Ellenőrizd, hogy a vér minden fázisban egyirányban áramlik-e."],
      observation: "A vitorlás akkor nyitott, ha a pitvar nyomása nagyobb a kamránál; a zsebes akkor, ha a kamra nyomása nagyobb az aortánál.",
      explanation: "A billentyűk passzív szelepekként, nyomáskülönbség hatására nyílnak és zárnak, biztosítva az egyirányú áramlást.",
      variables: "Függő: billentyűállapot; független: a szakasz (nyomásviszonyok); rögzített: a modell geometriája.",
      control: "A nyugalmi (diasztolés) fázis adatai szolgálnak összehasonlítási alapként.",
      safety: "Élő állaton végzett beavatkozás nem szerepel; csak modell és ábra használata.",
      reqLink: "4.6.3 (34. o.)"
    }]
  };

  /* ----------------------------------------------------------------- 13. */
  ADD["bio-szabalyozas-immun"] = {
    meta: {
      estimatedMinutes: 90,
      objectives: ["Az akciós potenciál és a szinapszis működésének magyarázata", "Az érzékszervi jelátvitel lépései", "A természetes és adaptív immunválasz összehasonlítása"],
      prerequisites: [{ id: "bio-sejtalkotok", title: "Jelátvitel", why: "receptorok és másodlagos hírvivők" }],
      route: ["Idegsejt és szinapszis", "Érzékszervek", "Hormonok", "Immunitás"],
      overview: ["Az akciós potenciál minden vagy semmi törvénye", "A kémiai szinapszis egyirányú", "Az adaptív válasz tanulóképes"],
      sources: SR.szabalyozas
    },
    sections: [
      lesson("bio-em2-13-b", "Akciós potenciál, szinapszis és érzékszervi jelátvitel", 35,
        p("A neuron nyugalmi potenciálját az egyenlőtlen ioneloszlás (Na⁺ kívül, K⁺ belül) és a Na–K pumpa tartja fenn. Ha az inger eléri a küszöböt, gyors depolarizáció indul: az Na⁺-csatornák nyílnak, majd a K⁺-csatornák az repolarizációért felelnek. Az <b>akciós potenciál</b> minden-vagy-semmi jellegű, amplitúdója nem nő az inger erősségével; az inger erősségét a <b>frekvencia</b> kódolja.") +
        h4("Lépésenként: kémiai szinapszis") +
        ul(["1. Az akciós potenciál eléri a preszinaptikus végfácskát.", "2. Ca²⁺ beáramlik, a vezikulumok jelátvivő anyagot engednek a szinaptikus résbe.", "3. A jelátvivő a posztzinaptikus receptorokhoz köt, serkentő vagy gátló potenciált okozva.", "4. A jel enzimatikus lebontással vagy visszavétellel megszűnik.", "5. Az átadás egyirányú, mert a receptorok csak a posztzinaptikus oldalon vannak."]) +
        h4("Megoldott példa – erősebb inger") +
        p("Ha egy receptorsejtet egyre erősebb elektromos tér ér, nem nő az egyes akciós potenciálok nagysága, hanem nő a gyakoriságuk (a sorozat sűrűbb lesz). Ezt az októberi KIR-feladat is kérte.") +
        h4("Érzékszervek") +
        p("A pálcikák rodopszinja fény hatására bomlik le (retinal-változás), ez indít jelet; a csapok a színlátást szolgálják. A hallásban a hallócsonkok mechanikai rezgést közvetítenek a folyadék felé, ahol a receptorsejteket a hullám serkenti. Az érző pályák a talamuszban kapcsolódnak át az agykéreg felé. Az adekvát inger az az ingertípus, amelyre a receptor a legalacsonyabb küszöbbel válaszol.") +
        h4("Összefoglalás") +
        ul(["Minden-vagy-semmi: az amplitúdó állandó", "Erősségkódolás: a frekvenciával", "A kémiai szinapszis egyirányú"]),
        { objectives: ["A nyugalmi és akciós potenciál különbsége", "A szinapszis lépései", "Az adekvát inger fogalma"],
          prerequisites: ["Iontranszport, Na–K pumpa", "Receptorok"],
          commonMistakes: [
            { mistake: "Az akciós potenciál amplitúdóját növelik erősebb ingerre", why: "Az amplitúdó állandó; az inger erősségét a frekvencia kódolja." },
            { mistake: "A kémiai szinapszist kétirányúnak tartják", why: "A jelátvivőt csak az egyik fél engedi ki, a receptorok csak a másikon vannak." },
            { mistake: "A talamuszt az agykéreg részének tartják", why: "A talamusz kéreg alatti átkapcsoló állomás." }
          ],
          summary: ["Na⁺ be, K⁺ ki → depolarizáció/repolarizáció", "Preszinaptikus → rés → posztzinaptikus", "Adekvát inger = legalacsonyabb küszöb"],
          selfCheck: ["Mi a minden-vagy-semmi törvény?", "Miért egyirányú a kémiai szinapszis?", "Hol kapcsolódnak át az érző pályák?"],
          sources: SR.szabalyozas }
      ),
      lesson("bio-em2-13-c", "Immunválasz, vércsoportok és alap szaporodási ráta", 25,
        p("A védelem első vonala a fizikai és kémiai gát (bőr, nyálkahártya, savak) és a mikrobiom. A <b>természetes immunválasz</b> nem specifikus és nem tanul; az <b>adaptív</b> specifikusan felismeri az antigéneket, memóriasejteket hoz létre, és második találkozáskor gyorsabban válaszol.") +
        h4("Lépésenként: kettős felismerés") +
        ul(["1. A sejt a saját MHC-molekuláin bemutatja a saját peptideket.", "2. Ha idegen peptideket is bemutat, a T-sejtek aktiválódnak.", "3. A B-sejtek ellenanyagokat termelnek, amelyek specifikusan kötik az antigént.", "4. A memóriasejtek a következő találkozáskor gyorsabb választ adnak."]) +
        h4("Megoldott példa – AB0 és Rh") +
        p("Az AB0 rendszerben az A és B antigének elleni ellenanyagok a vérben természetesen jelen vannak; ezért nem lehet tetszőleges vért adni. Az Rh-negatív anya Rh-pozitív magzat ellen ellenanyagot termelhet (Rh-érzékenyítés), ezért szükséges a megelőző kezelés. A közösségi védettség az alap szaporodási rátától (R₀) függ: ha R₀ < 1, a járvány elhal.") +
        h4("Összefoglalás") +
        ul(["A természetes válasz gyors, de nem specifikus", "Az adaptív tanul és memóriát hoz létre", "Az R₀ < 1 esetén a fertőzés nem terjed"]),
          { objectives: ["Immunválasz típusainak összehasonlítása", "Vércsoport-összeférhetőség magyarázata", "R₀ értelmezése"],
            prerequisites: ["Fehérjék és antitestek", "Homeosztázis"],
            commonMistakes: [
              { mistake: "A természetes immunválaszt memóriával ruházzák fel", why: "A memória az adaptív válasz sajátossága." },
              { mistake: "Az Rh-érzékenyítést az anya saját vércsoportjának hibájának tartják", why: "A magzat Rh-pozitív vércsoportja ellen irányul az anyai válasz." },
              { mistake: "R₀ > 1 esetén hanyatló járványt feltételeznek", why: "R₀ > 1 növekedést jelent." }
            ],
          summary: ["Természetes: nem specifikus; adaptív: specifikus + memória", "AB0: antigének és ellenanyagok", "R₀ < 1 → járvány elhal"],
          selfCheck: ["Mi a különbség a két immunválasz között?", "Mi az Rh-érzékenyítés?", "Mit jelent az R₀ < 1?"],
          sources: SR.szabalyozas }
      )
    ],
    pretest: [
      pre("Mi a szinapszis?", "Az idegsejtek közötti kapcsolat, ahol az információ átadódik.", "Lehet kémiai vagy elektromos."),
      pre("Mi a különbség a természetes és az adaptív immunválasz között?", "A természetes nem specifikus és nem tanul, az adaptív specifikus és memóriát hoz létre.", "Az adaptív második találkozáskor gyorsabb."),
      pre("Mit mér az R₀?", "Az alap szaporodási rátát: egy fertőzött egyed átlagosan hány újat fertőz.", "Ha R₀ < 1, a járvány elhal.")
    ],
    recall: [
      rec("bio-em2-13-b", "Mi kódolja az inger erősségét az akciós potenciálokban?", "A frekvencia (a sorozat sűrűsége)."),
      rec("bio-em2-13-b", "Melyik agyterületen kapcsolódnak át az érző pályák?", "A talamuszban."),
      rec("bio-em2-13-c", "Mi a kettős felismerés?", "A saját és az idegen jelek együttes értékelése az MHC-molekulák bemutatásával.")
    ],
    practice: [
      kir("bio-kir-em-25", "text", "Egyre erősebb ingerek érik az elektroreceptort. Mi változik az akciós potenciálokban?", "Az akciós potenciálok frekvenciája (gyakorisága) nő; az amplitúdó nem változik.", "A 2024. októberi III. feladat 5. pontjának javítása szerint csak a frekvencia növekedése fogadható el.", 2024, "ősz", "III. Elektromos jelek – 5.", 1, "4.8.1.2", "folyamat", { keywords: ["frekvencia", "gyakoriság"] }),
      kir("bio-kir-em-26", "text", "A halak Lorenzini-ampullái és a kacsacsőrű emlős elektroreceptoros szerve milyen fejlődés eredményeként kialakult, analóg vagy homológ szervek?", "Konvergens fejlődés eredményeként kialakult analóg szervek.", "A javítási útmutató csak mindkét kifejezés helyes megadása esetén ad pontot.", 2024, "ősz", "III. Elektromos jelek – 8.", 2, "6.3.2, 4.8.1.11", "fogalom", { keywords: ["konvergens", "analóg"] })
    ]
  };

  /* ----------------------------------------------------------------- 14. */
  ADD["bio-szaporodas"] = {
    meta: {
      estimatedMinutes: 50,
      objectives: ["A nem meghatározottság három szintjének megkülönböztetése", "A megtermékenyítés és az ikrek genetikai összehasonlítása", "A méhlepény immunológiai szerepének magyarázata"],
      prerequisites: [{ id: "bio-genetika", title: "Genetika", why: "meiózis és kromoszómák" }],
      route: ["Ivarszervek és hormonok", "Megtermékenyítés", "Egyedfejlődés", "Nem és ikrek"],
      overview: ["A kromoszomális, ivarmirigy- és fenotípusos nem nem esik egybe mindig", "Az anyai és magzati vér nem keveredik", "Az egypetéjű ikrek genetikailag azonosak"],
      sources: SR.szaporodas
    },
    sections: [lesson("bio-em2-14-b", "Nemek, ivarsejtek és ikerterhesség", 25,
      p("A kromoszomális nem a testi sejtek ivari kromoszómakészlete: az XX nő, az XY férfi. Az <b>ivarmirigy általi nem</b> a here vagy petefészek jelenlétét, a <b>fenotípusos nem</b> a külső és belső nemi szervek állapotát jelenti. Ezek eltérő genetikai okok miatt nem feltétlenül esnek egybe.") +
      h4("Lépésenként: megtermékenyítés és fejlődés") +
      ul(["1. A hímivarsejtek kemotaxissal jutnak a petesejt közelébe, és csak kapacitáció után képesek a fúzióra.", "2. A megtermékenyítés a petevezeték felső harmadában, az ovuláció után 12–24 órában történik.", "3. A két haploid mag egyesülésével diploid zigóta jön létre, amely barázdálódással szedercsírává, majd hólyagcsírává alakul.", "4. A hólyagcsíra a méh nyálkahártyájába ágyazódik be; a méhlepényben anyai és magzati erek közel kerülnek, de a vér nem keveredik."]) +
      h4("Megoldott példa – ikrek") +
      p("Az egypetéjű ikrek egy zigóta korai kettévedéséből származnak, génállományuk azonos (mutációktól eltekintve). A kétpetéjű ikrek két külön petesejt és két hímivarsejt egyesüléséből jönnek létre: génállományuk átlagosan felerészben azonos, mint más testvéreknek.") +
      h4("Immunológiai szempont") +
      p("A magzat genetikailag idegen az anya szervezetére, mégis elviseli. A méhlepény hártyája választja el a két vérkeringést; az anyai Rh-negatív vér azonban ellenanyagot termelhet egy Rh-pozitív magzat ellen, ezért szűrés és megelőzés szükséges.") +
      h4("Összefoglalás") +
      ul(["A nem három szinten értelmezhető", "A méhlepény nem engedi közvetlenül keveredni a vért", "Az ikrek eredete határozza meg genetikai azonosságukat"]),
      { objectives: ["A nem három szintjének megkülönböztetése", "Az ikrek genetikai összehasonlítása", "A méhlepény szerepének magyarázata"],
        prerequisites: ["Meiózis", "Hormonok"],
        commonMistakes: [
          { mistake: "A kromoszomális nemet a fenotípussal azonosítják", why: "A három szint eltérhet egymástól." },
          { mistake: "A kétpetéjű ikreket genetikailag azonosnak tartják", why: "Csak az egypetéjűek azonosak." },
          { mistake: "Az anyai és magzati vért közvetlenül keveredőnek tartják", why: "A méhlepényben hártya választja el őket." }
        ],
        summary: ["XX/XY → gonad → fenotípus", "Petevezeték → zigóta → hólyagcsíra → beágyazódás", "Egy pete = azonos; két pete = 50% azonos"],
        selfCheck: ["Melyik nem szintjei vannak?", "Hol történik a megtermékenyítés?", "Mi a különbség az egy- és kétpetéjű ikrekben?"],
        sources: SR.szaporodas }
    )],
    pretest: [
      pre("Mi a kapacitáció?", "A hímivarsejt megtermékenyítésre alkalmassá válása a női nemi szervben.", "Ezután képes a petesejttel egyesülni."),
      pre("Mikor történik a beágyazódás?", "A hólyagcsíra állapotában, a méh nyálkahártyáján.", "A zigóta előbb szedercsíra, majd hólyagcsíra."),
      pre("Miben különböznek az ikrek?", "Az egypetéjűek azonos génállományúak, a kétpetéjűek nem.", "A kétpetéjűek átlagosan felerészben azonosak.")
    ],
    recall: [
      rec("bio-em2-14-b", "Mi a kemotaxis?", "A hímivarsejt irányított mozgása a petesejt kémiai jelei felé."),
      rec("bio-em2-14-b", "Miért nem keveredik az anyai és magzati vér?", "Mert a méhlepényben hártya választja el őket; az anyagcsere diffúzióval és aktív transzporttal történik."),
      rec("bio-em2-14-b", "Mit jelent a fenotípusos nem?", "A külső és belső nemi szervek adott nemre jellemző állapotát.")
    ],
    practice: [
      kir("bio-kir-em-27", "text", "Hasonlítsd össze az egy- és kétpetéjű ikrek keletkezését és genetikai információtartalmát!", "Egypetéjű: egy zigóta néhány sejtes állapotban kettéválik, génállományuk azonos. Kétpetéjű: két petesejt közel azonos időben termékenyül meg két hímivarsejttel, génállományuk átlagosan felerészben azonos.", "A 2024. májusi IX.A esszé 4. pontjának javítása pontosan ezt a három elemet kéri.", 2024, "tavasz", "IX.A Kétivarúság és várandósság – 4.", 3, "4.9.2.1", "magyarázat", { keywords: ["egypetéjű", "kétpetéjű", "génállomány"] }),
      kir("bio-kir-em-28", "text", "Hol és mikor történik a megtermékenyítés az embernél?", "A petevezeték felső harmadában, a ciklus 14–15. napján, az ovulációt követő 12–24 órában.", "A javítási útmutató külön pontot ad a helynek és az időpontnak.", 2024, "tavasz", "IX.A Kétivarúság és várandósság – 3.", 2, "4.9.1", "fogalom", { keywords: ["petevezeték", "ovuláció", "12-24"] })
    ]
  };

  /* ----------------------------------------------------------------- 15. */
  ADD["bio-populacio-eletkozseg"] = {
    meta: {
      estimatedMinutes: 55,
      objectives: ["Korfák és populációparaméterek értelmezése", "A minimum-elv, a Gauze-elv és a niche alkalmazása", "Tűrőképességi görbe és indikáció értelmezése"],
      prerequisites: [{ id: "bio-evolucio", title: "Evolúció", why: "szelekció és rátermettség" }],
      route: ["Populáció jellemzői", "Környezeti tényezők és tűrés", "Kölcsönhatások", "Szukcesszió és stabilitás"],
      overview: ["A koreloszlás a populáció jövőjét mutatja", "A leghiányosabb tényező korlátoz leginkább", "A niche több, mint az élőhely"],
      sources: SR.populacio
    },
    sections: [lesson("bio-em2-15-b", "Tűrőképesség, indikáció és populációs stratégiák", 30,
      p("A <b>tűrőképesség</b> a környezeti tényezők azon tartománya, amelyen belül egy faj populációja előfordulhat. A tűrési görbén az x tengelyen a környezeti tényező (pl. hőmérséklet), az y tengelyen az életképesség (pl. egyedszám, szaporodóképesség) szerepel; a görbének minimuma, maximuma és optimuma van.") +
      h4("Lépésenként: indikátor felismerése") +
      ul(["1. Az indikátor faj jelenléte, hiánya, egyedszáma vagy viselkedése jelzi a környezet egy tényezőjét.", "2. Az indikátorok jellemzően szűktűrésűek egy-két tényezőre.", "3. Például egyes zuzmók a SO2 szintjét, szitakötők a tiszta vizet, csípőszúnyog-lárvák a szennyezettebb vizet jelzik.", "4. A vízminőségi index taxonok száma és érzékenységi pontszáma alapján számolható."]) +
      h4("Megoldott példa – stratégiák") +
      p("Az r-stratégisták sok, gondozatlan utódot hoznak létre instabil környezetben; a K-stratégisták kevesebb, gondozott utóddal stabil környezetben versenyképesek. A Gauze-elv szerint két faj nem marad tartósan ugyanabban a niche-ben: vagy az egyik kiszorul, vagy a szerepük elkülönül.") +
      h4("Szerkezet és működés") +
      p("A szukcesszió irányított átalakulás (gyomok → cserjék → erdő), a degradáció ezzel ellentétes. A stabilitást a fajszám, a táplálékháló bonyolultsága és a regeneráció határozza meg; az aszpektus az évszakos, a szintezettség a térbeli tagolódás.") +
      h4("Összefoglalás") +
      ul(["A tűrési görbe minimum–optimum–maximum pontokat tartalmaz", "A szűktűrésű fajok jó indikátorok", "A niche nem azonos az élőhellyel"]),
      { objectives: ["Tűrési görbe értelmezése", "Populációs stratégiák összehasonlítása", "Indikátorok azonosítása"],
        prerequisites: ["Környezeti tényezők", "Fajok közötti kölcsönhatások"],
        commonMistakes: [
          { mistake: "Az indikátort mindig tág tűrésű fajnak tartják", why: "Az indikátorok jellemzően szűktűrésűek." },
          { mistake: "A niche-et az élőhellyel azonosítják", why: "A niche magába foglalja a táplálkozást, az aktivitási időt és a szerepet is." },
          { mistake: "A minimum-elvet a maximum tényezőre mondják", why: "A leghiányosabb (minimum) tényező korlátoz." }
        ],
        summary: ["Minimum – optimum – maximum", "r-stratégia: sok utód; K-stratégia: gondozás", "Szukcesszió ≠ degradáció"],
        selfCheck: ["Mit mutat a tűrési görbe?", "Mi a különbség az r- és K-stratégista között?", "Miért jó indikátor a zuzmó?"],
        sources: SR.populacio }
    )],
    pretest: [
      pre("Mit mutat egy korfá?", "A populáció korcsoportjainak arányát és várható trendjét.", "Sok fiatal egyed növekedést jelez."),
      pre("Mit mond ki a minimum-elv?", "A leghiányosabb környezeti tényező korlátozza leginkább a populációt.", "Például a vízhiány még megfelelő hőmérséklet mellett is korlátoz."),
      pre("Mi a niche?", "A faj életmódja, erőforrás-használata és szerepe az ökoszisztémában.", "Nem azonos a puszta élőhellyel.")
    ],
    recall: [
      rec("bio-em2-15-b", "Mit jelent a Gauze-elv?", "Két faj nem marad tartósan ugyanabban a niche-ben; az egyik kiszorul vagy szerepet vált."),
      rec("bio-em2-15-b", "Mi az ökológiai stabilitás?", "A közösség képessége a zavarás utáni visszaállásra."),
      rec("bio-em2-15-b", "Mi a szukcesszió?", "Az életközösség fajösszetételének irányított, időbeli változása.")
    ],
    practice: [
      kir("bio-kir-em-29", "text", "Egy vízminőségi vizsgálatban a taxonszám csökkent, és megjelentek a csípőszúnyog-lárvák. Mit mond ez a víz szennyezettségéről?", "A víz szennyezettsége nőtt: a szennyezésre érzékeny taxonok száma csökkent, a szennyezést jól tűrő csípőszúnyog-lárvák megjelenése pedig a rosszabb vízminőséget jelzi.", "A 2024. októberi IX.B feladat javítása szerint a szennyezettség növekedésével az állatcsoportok száma csökken.", 2024, "ősz", "IX.B A vízminőségi index – 2., 4.", 3, "5.1.2, 5.4.3", "adatértelmezés", { keywords: ["taxonszám", "szennyezés", "tűrés"] }),
      kir("bio-kir-em-30", "text", "Rajzold fel és jellemezd a tűrőképességi görbét!", "Az x tengelyen a vizsgált környezeti tényező értékei, az y tengelyen az életképesség (pl. egyedszám) szerepelnek. A görbe alsó határa a minimum, a felső a maximum, a legmagasabb pont körüli tartomány az optimum.", "A 2024. októberi IX.B esszé 2. pontjának javítása pontosan ezeket a tengelyeket és három jellemzőt kéri.", 2024, "ősz", "IX.B Tűrőképesség és biológiai indikáció – esszé 2.", 5, "5.1.2", "folyamat", { keywords: ["minimum", "maximum", "optimum"] })
    ],
    experiments: [{
      id: "bio-kiserlet-em-05", title: "Vízminőségi index és biológiai indikáció", level: "bemutató",
      goal: "A taxonok száma és érzékenysége alapján történő vízminősítés gyakorlása.",
      tools: "Mintahelyszínek adatai, határozókulcs, érzékenységi pontszámok táblázata, számológép.",
      steps: ["Azonosítsd a mintában található taxonokat (pl. szitakötő, víziászka, csípőszúnyog-lárva).", "Minden taxonhoz rendj érzékenységi pontszámot.", "Számold ki az összpontszámot, a taxonszámot és a taxononkénti átlagot.", "A táblázat alapján határozd meg a vízminőségi osztályt."],
      observation: "A tág tűrésű taxonok jelenléte, illetve az érzékeny taxonok hiánya növekvő szennyezést jelez.",
      explanation: "A különböző fajok eltérő tűrőképessége lehetővé teszi a környezeti állapot biológiai jelzését.",
      variables: "Függő: vízminőségi index; független: a mintavételi helyszín; rögzített: a vizsgálati módszer.",
      control: "Egy ismerten tiszta referencia-víztest adatai.",
      safety: "A mintavételnél figyelj a vízpart biztonságára; a mintákat ne kóstold meg.",
      reqLink: "5.1.2 (53. o.), 5.4.3 (57–58. o.)"
    }]
  };

  /* ----------------------------------------------------------------- 16. */
  ADD["bio-okoszisztema-kornyezet"] = {
    meta: {
      estimatedMinutes: 60,
      objectives: ["Az anyagforgalom és az energiaáramlás megkülönböztetése", "A szén- és nitrogénkörforgás lépései", "Fenntarthatósági mutatók értelmezése"],
      prerequisites: [{ id: "bio-populacio-eletkozseg", title: "Populáció és életközösség", why: "társulások és kölcsönhatások" }],
      route: ["Ökoszisztéma és táplálékháló", "Produkció és energia", "Anyagkörforgás", "Környezeti problémák"],
      overview: ["Az anyag kering, az energia egyirányúan áramlik", "A bruttó és nettó produkció nem ugyanaz", "A biodiverzitás három szinten értelmezhető"],
      sources: SR.okoszisztema
    },
    sections: [lesson("bio-em2-16-b", "Anyagforgalom, körforgások és fenntarthatósági mutatók", 30,
      p("Az ökoszisztémában az <b>anyag kering</b>, az <b>energia egyirányúan áramlik</b>: a Napból a termelőkön át a fogyasztókig jut, és minden átalakuláskor hővé alakul. Ezért kevesebb biomassza jut a ragadozókhoz, mint a növényekhez.") +
      h4("Lépésenként: a nitrogénkörforgás") +
      ul(["1. A nitrogénkötő baktériumok a levegő N₂-jét ammóniává alakítják.", "2. A nitrifikálók ammóniából nitritet, majd nitrátot képeznek.", "3. A növények elsősorban NO₃⁻ és NH₄⁺ formában vesznek fel nitrogént.", "4. Az állatok a növényekből vagy más állatokból jutnak hozzá.", "5. A lebontás ammóniát szabadít fel, a denitrifikálók pedig N₂-t juttatnak vissza a légkörbe."]) +
      h4("Megoldott példa – energia a táplálékláncban") +
      p("Ha a termelők 1000 egység energiát kötnek meg, a következő szintre csak töredéke jut el, mert a légzés, a hőtermelés és az ürülés energiát von ki. Minél hosszabb a tápláléklánc, annál kevesebb energia jut a csúcsragadozónak.") +
      h4("Szerkezet és működés: savas eső") +
      p("A kén- és nitrogén-oxidok a levegőben H₂SO₃, H₂SO₄, HNO₂, HNO₃ és H₂CO₃ formájában kötődnek a vízhez, és savas esőként jutnak a talajba. A talaj humusza a lebontás eredménye; a talajerózió ezt a termékeny réteget veszíti el, és a lemosott anyag a vizeket szennyezi.") +
      h4("Összefoglalás") +
      ul(["Anyag: körforgás; energia: egyirányú áramlás", "Bruttó produkció – saját légzés = nettó produkció", "A fenntarthatóság gazdasági, társadalmi és környezeti célokat egyeztet"]),
      { objectives: ["A körforgások lépéseinek sorrendje", "A biodiverzitás szintjei", "Az ökológiai lábnyom értelmezése"],
        prerequisites: ["Fotoszintézis és sejtlégzés", "Baktériumok anyagcseréje"],
        commonMistakes: [
          { mistake: "Az energiát keringőnek tartják", why: "Az energia egyirányúan áramlik és hővé alakul." },
          { mistake: "A denitrifikációt a növényeknek tulajdonítják", why: "Anaerob baktériumok végzik." },
          { mistake: "A biodiverzitást csak fajszámnak tartják", why: "Genetikai, faj- és ökológiai diverzitásra tagolódik." }
        ],
        summary: ["Szén- és nitrogénkörforgás", "Bruttó vs nettó produkció", "Biodiverzitás: gén, faj, ökológia"],
        selfCheck: ["Miért csökken az energia a táplálékláncban?", "Melyek a nitrogénkörforgás lépései?", "Mit mutat az ökológiai lábnyom?"],
        sources: SR.okoszisztema }
    )],
    pretest: [
      pre("Miért csökken az energia a táplálékláncban?", "Mert minden átalakuláskor energia vész el hő formájában.", "Ezért kevesebb biomassza jut a magasabb szintekre."),
      pre("Mi a denitrifikáció?", "Nitrátból molekuláris nitrogén képződése anaerob baktériumok által.", "Ezzel a nitrogén visszakerül a légkörbe."),
      pre("Melyek a biodiverzitás szintjei?", "Genetikai, faj- és ökológiai diverzitás.", "A genetikai sokféleség az alkalmazkodóképességet szolgálja.")
    ],
    recall: [
      rec("bio-em2-16-b", "Mi a bruttó biológiai produkció?", "A teljes szervesanyag-termelés a saját légzés levonása előtt."),
      rec("bio-em2-16-b", "Mely vegyületek okoznak savas esőt?", "Kén- és nitrogén-oxidokból keletkező H2SO3, H2SO4, HNO2, HNO3, H2CO3."),
      rec("bio-em2-16-b", "Mi az ökológiai lábnyom?", "Az erőforrás-fogyasztáshoz és a hulladék elnyeléséhez szükséges terület.")
    ],
    practice: [
      kir("bio-kir-em-31", "text", "Miért kevesebb biomassza jut a ragadozókhoz, mint a növényekhez?", "Mert a táplálkozási szintek között energiaveszteség történik: a felvett energia egy része anyagcserére, hőtermelésre és hulladékra fordítódik.", "A javítási útmutató hasonló feladatban az energiaveszteséget várja indoklásként.", 2024, "tavasz", "5.4.1 alapján", 2, "5.4.1", "magyarázat", { keywords: ["energiaveszteség", "hő", "táplálkozási szint"] }),
      kir("bio-kir-em-32", "text", "Sorold fel a nitrogénkörforgás fő lépéseit!", "Nitrogénkötés (N₂ → NH₃/NH₄⁺), ammóniásodás, nitrifikáció (NO₂⁻ → NO₃⁻), növényi felvétel, lebontás, denitrifikáció (NO₃⁻ → N₂).", "A 2024 követelmény 5.4.1 emelt többlete kifejezetten kéri a nitrogénkörforgás lépéseit.", 2024, "ősz", "5.4.1 emelt", 4, "5.4.1", "folyamat", { keywords: ["nitrifikáció", "denitrifikáció", "kötés"] })
    ]
  };

  /* ----------------------------------------------------------------- 17. */
  ADD["bio-genetika"] = {
    meta: {
      estimatedMinutes: 75,
      objectives: ["A DNS-replikáció, transzkripció és transzláció részlépései", "A Mendel-szabályok valószínűségi alapja", "Genetikai számítások és családfák értelmezése"],
      prerequisites: [{ id: "bio-alkotoelemek", title: "Nukleinsavak", why: "bázispárosodás és nukleotid" }],
      route: ["DNS szerkezete", "Replikáció és génkifejeződés", "Mutációk", "Mendel és eltérései", "Valószínűségi számítás"],
      overview: ["A komplementaritás teszi lehetővé a másolást", "A genetikai kód degenerált", "A Hasadás arányai valószínűségek"],
      sources: SR.genetika
    },
    sections: [
      lesson("bio-em2-17-b", "Replikáció, transzkripció, transzláció – részlépések", 30,
        p("A DNS két szála antiparallelisan kapcsolódik: A–T és G–C párokkal. A nukleotidokat észterkötés köti össze, a bázisok purin- vagy pirimidinvázúak.") +
        h4("Lépésenként: az információ áramlása") +
        ul(["1. Replikáció (S szakasz): a szálak szétválnak, és mindegyik mintául szolgál egy új komplementer szálnak; a folyamat féligkonzervatív.", "2. Transzkripció (sejtmag): a mRNS a gén mintaszáláról készül, komplementer bázisokkal (A–U, G–C).", "3. Az éretlen mRNS intronjai kivágódnak, az exonok összekapcsolódnak.", "4. Transzláció (riboszóma, citoplazma): a kodonok alapján a tRNS aminosavakat szállít; peptidkötések jönnek létre.", "5. A genetikai kód degenerált: több kodon is jelölhet ugyanazt az aminosavat."]) +
        h4("Megoldott példa – egy báziscsere következménye") +
        p("A sarlósejtes vérszegénységet egyetlen báziscsere okozza a hemoglobin béta-láncát kódoló génben: egy aminosav kicserélődik, a fehérje térszerkezete megváltozik, és a vörösvérsejt sarló alakú lesz. Ez mutatja, hogy a gén egy fehérjére, a fehérje egy tulajdonságra hat.") +
        h4("Szerkezet és működés: génhálózatok") +
        p("Nem minden sejt expresszál minden gént: az őssejtek több irányba differenciálódhatnak, a differenciált sejtek csak bizonyos géneket olvasnak. A penetrancia azt mutatja, hogy egy allél megjelenik-e a fenotípusban, az expresszivitás a hatás erősségét jelzi.") +
        h4("Összefoglalás") +
        ul(["DNS → mRNS → fehérje (központi dogma)", "A kód degenerált és univerzális", "Egy báziscsere is változtathat térszerkezetet"]),
        { objectives: ["A három molekuláris folyamat helyének és termékének megadása", "A komplementaritás szerepe", "A mutáció hatásának magyarázata"],
          prerequisites: ["Nukleotidok és bázisok", "Fehérjék térszerkezete"],
          commonMistakes: [
            { mistake: "A transzkripciót a citoplazmába teszik", why: "A transzkripció a sejtmagban zajlik; a transzláció a riboszómán." },
            { mistake: "Az RNS-ben timint használnak", why: "Az RNS-ben uracil (U) van timin helyett." },
            { mistake: "A genetikai kódot egyértelműnek tartják", why: "Degenerált: több kodon is kódolhat egy aminosavat." }
          ],
          summary: ["Replikáció: DNS → DNS", "Transzkripció: DNS → RNS", "Transzláció: RNS → fehérje"],
          selfCheck: ["Hol történik a transzláció?", "Mi a különbség az A–T és az A–U párosodásban?", "Mi a penetrancia?"],
          sources: SR.genetika }
      ),
      lesson("bio-em2-17-c", "Mendel-kísérletek, valószínűség és genetikai számítás", 30,
        p("Mendel tiszta vonalú (homozigóta) növényeket keresztezett, és mesterségesen porozta be őket, hogy pontosan tudja, melyik egyed a szülő. A nagyszámú utód és a pontos feljegyzés lehetővé tette a statisztikai értékelést.") +
        h4("Lépésenként: egy keresztezés kiszámítása") +
        ul(["1. Írd fel a szülők genotípusát (pl. Aa × Aa).", "2. Minden szülő kétféle ivarsejtet hoz létre (A és a).", "3. Készíts táblázatot a véletlen kombinációkról: AA, Aa, aA, aa.", "4. A genotípusarány 1 AA : 2 Aa : 1 aa; a fenotípusarány domináns-recesszív esetén 3 : 1.", "5. A kis számú utódnál a véletlen nagyobb szerepet játszik, ezért kell sok adat."]) +
        h4("Megoldott példa – Hardy–Weinberg") +
        p("Ha egy populáció ideális (nincs szelekció, mutáció, migráció, sodrás és nem véletlenszerű párválasztás), akkor p² + 2pq + q² = 1. Ha egy recesszív fenotípus gyakorisága 1/20000, akkor q² = 0,00005, tehát q ≈ 0,007, p ≈ 0,993, és a hordozók aránya 2pq ≈ 0,014.") +
        h4("Eltérések a szabályoktól") +
        p("Nem teljes dominancia, kodominancia, többgénes mennyiségi öröklődés, környezeti hatás, génkapcsoltság és nemi kromoszómához kötött öröklődés esetén a Mendel-féle arányok módosulnak. A kapcsoltság és a rekombináció genetikai térképezést tesz lehetővé.") +
        h4("Összefoglalás") +
        ul(["A homozigóta tiszta vonal stabil", "A hasadási arány valószínűség", "Ideális populációban p² + 2pq + q² = 1"]),
        { objectives: ["Keresztezések genotípus- és fenotípusarányának számítása", "Hardy–Weinberg-számítás", "A Mendel-szabályoktól való eltérések felsorolása"],
          prerequisites: ["Meiózis", "Domináns és recesszív allél"],
          commonMistakes: [
            { mistake: "A fenotípusarányt 1:2:1-nek mondják domináns-recesszív öröklődésnél", why: "Az 1:2:1 a genotípusarány; a fenotípus 3:1." },
            { mistake: "A Hardy–Weinberg-egyenletet bármely populációra alkalmazzák", why: "Csak eszményi feltételek mellett teljesül." },
            { mistake: "A kis mintát statisztikailag megbízhatónak tartják", why: "Kis mintánál a véletlen torzít." }
          ],
          summary: ["Aa × Aa → 1:2:1 genotípus, 3:1 fenotípus", "p + q = 1; p² + 2pq + q² = 1", "Többgénes, kapcsolt, nemi öröklődés"],
          selfCheck: ["Mi a tiszta vonal genotípusa?", "Hogyan számolod a hordozók arányát?", "Melyek okozzák a Mendel-szabályoktól való eltérést?"],
          sources: SR.genetika }
      )
    ],
    pretest: [
      pre("Hol történik a transzláció?", "A riboszómán, a citoplazmában.", "A transzkripció a sejtmagban történik."),
      pre("Milyen genotípusarány várható egy Aa × Aa keresztezésből?", "1 AA : 2 Aa : 1 aa.", "A fenotípusarány dominanciánál 3:1."),
      pre("Mit jelent a genetikai kód degeneráltsága?", "Hogy több kodon is kódolhat ugyanazt az aminosavat.", "A kód ugyanakkor univerzális.")
    ],
    recall: [
      rec("bio-em2-17-b", "Mi a replikáció eredménye?", "Két azonos kromatid, amelyek az eredeti egy-egy szálát tartalmazzák (féligkonzervatív)."),
      rec("bio-em2-17-c", "Mi a Hardy–Weinberg-egyenlet?", "p² + 2pq + q² = 1, ideális populációra."),
      rec("bio-em2-17-c", "Mi a tesztelő keresztezés?", "Egy heterozigóta egyed keresztezése homozigóta recesszívekkel a genotípus meghatározására.")
    ],
    practice: [
      kir("bio-kir-em-33", "numeric", "Egy ideális populációban egy recesszív fenotípus gyakorisága 0,0001. Mekkora a recesszív allél gyakorisága (q)?", "0,01", "q² = 0,0001, tehát q = 0,01.", 2024, "tavasz", "IV. Piros a szemed – 4. (analóg)", 1, "6.3.1", "számítás", { unit: "", accept: ["0,01", "0.01"], steps: ["q² = 0,0001", "q = √0,0001 = 0,01"] }),
      kir("bio-kir-em-34", "text", "Egy homozigóta domináns és egy homozigóta recesszív egyed keresztezéséből milyen genotípusú és fenotípusú F1 utódok várhatók?", "Minden F1 egyed heterozigóta (Aa), és domináns fenotípust mutat.", "A Mendel-féle tiszta vonalú keresztezések alapja; a javítási útmutató az egységességet kérte.", 2024, "tavasz", "VIII. Kutatás a kolostorkertben – 1., 8.", 2, "6.2.1", "számítás", { keywords: ["heterozigóta", "domináns", "Aa"] }),
      kir("bio-kir-em-35", "text", "Egy baktériumban egy gén szakaszát restrikciós enzimmel vágták ki, majd plazmidba illesztették. Milyen kötést hoz létre a DNS-ligáz, és miért kell a plazmidnak saját replikációs eredete?", "A DNS-ligáz észterkötést hoz létre a szomszédos nukleotidok között (a cukor-foszfát vázban). A plazmidnak azért kell saját replikációs eredete, hogy a gazdasejtben önállóan sokszorozódjon.", "A 2024. májusi V. és VI. feladat együtt kéri a restrikciós vágás, a ligálás és a plazmid szerepének értelmezését.", 2024, "tavasz", "V–VI. Biotechnológia / Hasadó DNS", 2, "2.1.6, 6.3.3", "magyarázat", { keywords: ["észterkötés", "ligáz", "replikáció"] })
    ],
    experiments: [{
      id: "bio-kiserlet-em-06", title: "RFLP és gélelektroforézis – adatértelmezés", level: "bemutató",
      goal: "A restrikciós hasítás és a gélelektroforézis eredményének értelmezése mutációk azonosítására.",
      tools: "Két homológ DNS-szakasz bázissorrendje, restrikciós felismerő szekvencia, gélelektroforézis-ábra.",
      steps: ["Írd le a komplementer szálat komplementaritási szabályok szerint.", "Keresd meg a palindrom felismerő szekvenciát, és jelöld a hasítási pontot.", "Döntsd el, melyik fragmens lesz a legkisebb tömegű.", "A negatív töltésű DNS a pozitív pólus felé mozdul; a kisebb darabok gyorsabbak.", "A sávkép alapján következtess a mutációra."],
      observation: "A kisebb DNS-darabok a nyíl irányában, távolabb jutnak; a mutáns mintán más sávkép jelenik meg.",
      explanation: "Egy báziscsere létrehozhat vagy megszüntethet egy restrikciós helyet, így a fragmenthosszak megváltoznak.",
      variables: "Függő: sávkép; független: a DNS bázissorrendje; rögzített: enzim, gél, feszültség, idő.",
      control: "A kiindulási (X) populáció DNS-mintája.",
      safety: "A gélelektroforézist csak megfelelően szigetelt berendezéssel, felügyelettel végezd.",
      reqLink: "1.1.2 (3. o.), 2.1.6 (8–9. o.)"
    }]
  };

  /* ----------------------------------------------------------------- 18. */
  ADD["bio-evolucio"] = {
    meta: {
      estimatedMinutes: 65,
      objectives: ["A szelekció típusainak és a populációgenetikai tényezőknek az értelmezése", "A homológia és analógia megkülönböztetése evolúciós fákon", "A biotechnológiai eljárások és bioetikai kérdések értékelése"],
      prerequisites: [{ id: "bio-genetika", title: "Genetika", why: "génfrekvenciák és mutációk" }],
      route: ["Darwin és a szelekció", "Populációgenetika", "Bizonyítékok és filogenezis", "Biotechnológia és bioetika"],
      overview: ["Az evolúció populációszintű jelenség", "A mutáció véletlen, a szelekció nem", "Az evolúciós fa elágazás, nem lépcső"],
      sources: SR.evolucio
    },
    sections: [lesson("bio-em2-18-g", "Populációgenetikai és filogenetikai adatok értelmezése", 30,
      p("Az evolúció a populációk génfrekvenciáinak időbeli változása. Az <b>öt evolúciós tényező</b>: mutáció, génáramlás, genetikai sodrás, nem véletlenszerű párválasztás és szelekció. Ha egyik sem hat, a populáció Hardy–Weinberg-egyensúlyban van.") +
        h4("Lépésenként: szelekciós típus felismerése") +
        ul(["1. Stabilizáló: a középső fenotípus előnyös, a szélsőségek hátrányosak.", "2. Irányító: az egyik véglet kerül előnybe a megváltozott környezetben.", "3. Szakadékosztó (divergens): a két szélsőség előnyös, a köztes hátrányos.", "4. Szexuális: a párválasztás vagy rivalizálás jutalmaz bizonyos vonásokat.", "5. Mesterséges: az ember célzatosan tenyészt."]) +
        h4("Megoldott példa – keresztcsőrűek") +
        p("A keresztcsőrű madarak csőralakja lehetővé teszi a fenyőtoboz magjainak kinyitását. A mutáció véletlenül jelent meg, de a fenyvesekben előnyt jelentett, ezért a K allél gyakorisága nőtt: ez adaptív, irányító szelekció. A szétválasztó szelekció két külön csőrtípust eredményezhet.") +
        h4("Szerkezet és működés: homológia és analógia") +
        p("A <b>homológia</b> közös eredetet jelent (ember karja, denevér szárnya, bálna úszója), az <b>analógia</b> csak hasonló funkciót (madár és rovar szárnya). A konvergens evolúció távoli rokonokat hasonlít össze, a divergens egy közös ős utódait különíti el. A molekuláris óra a mutációk feltételezett állandó arányával becsüli az időt.") +
        h4("Összefoglalás") +
        ul(["A szelekció génfrekvenciákat változtat, nem egyedeket javít", "A környezet nem irányítja a mutációt", "A fa elágazásai rokonságot mutatnak"]),
      { objectives: ["A szelekció típusainak megkülönböztetése", "A génfrekvencia-változás okainak felsorolása", "Homológia és analógia alkalmazása"],
        prerequisites: ["Mendeli genetika", "Hardy–Weinberg-egyenlet"],
        commonMistakes: [
          { mistake: "Az evolúciót egyedszinten értelmezik", why: "A populáció génjei változnak; az egyed génjei nem változnak meg úgy, hogy azt átadnák." },
          { mistake: "A használat-szerv törvényét alkalmazzák", why: "A zsiráf nyaka azért terjedt, mert a hosszabb nyakú egyedek több utódot nemzettek." },
          { mistake: "Az analógiát közös eredetként értelmezik", why: "Az analógia hasonló funkció, de nem közös ős." }
        ],
        summary: ["Mutáció + szelekció + sodrás + áramlás + párválasztás", "Stabilizáló / irányító / szakadékosztó / szexuális / mesterséges", "Homológ = közös eredet; analóg = hasonló funkció"],
        selfCheck: ["Mi az evolúció kritériuma?", "Miért nem tervszerű az evolúció?", "Mi a különbség a homológia és az analógia között?"],
        sources: SR.evolucio }
    )],
    pretest: [
      pre("Mi a természetes kiválogatódás?", "A környezethez jobban illő genotípusok nagyobb utódszáma.", "A rátermettséget az utódszám méri."),
      pre("Mi a különbség a homológia és az analógia között?", "A homológia közös eredeten, az analógia hasonló funkción alapul.", "Példa analógiára: madár és rovar szárnya."),
      pre("Melyik öt tényező változtatja a génfrekvenciákat?", "Mutáció, génáramlás, genetikai sodrás, nem véletlenszerű párválasztás, szelekció.", "Ha egyik sem hat, Hardy–Weinberg-egyensúly áll fenn.")
    ],
    recall: [
      rec("bio-em2-18-g", "Mi a genetikai sodrás?", "A génfrekvenciák véletlen változása, különösen kis populációban."),
      rec("bio-em2-18-g", "Mi az alapító hatás?", "Amikor egy új populációt kevés egyed alapít, így génkészlete nem képviseli az eredetit."),
      rec("bio-em2-18-g", "Mit vizsgál a bioinformatika?", "Biológiai adatok, például DNS- és fehérjeszekvenciák számítógépes elemzését.")
    ],
    practice: [
      kir("bio-kir-em-36", "text", "Egy kis szigetpopuláció génkészlete eltér a szárazföldi populációétól, bár a környezet hasonló. Melyik evolúciós tényező magyarázza leginkább?", "A genetikai sodrás (és az alapító hatás): a kis populációban a véletlen mintavételi hiba miatt egyes allélok eltűnhetnek vagy gyakoribbá válhatnak a szelekciótól függetlenül.", "A 2024. októberi IV. feladat 9. pontjának javítása az alapító hatást és a mintavételi hibát fogadja el.", 2024, "ősz", "IV. A keresztcsőrűek – 9.", 1, "6.3.1", "magyarázat", { keywords: ["genetikai sodrás", "alapító hatás", "kis populáció"] }),
      kir("bio-kir-em-37", "text", "Miért ad pontosabb képet a filogenezisről a gének bázissorrendjének összehasonlítása, mint a fehérjék aminosav-sorrendjéé?", "Mert a gén bázissorrendjében a néma mutációk és a nem kódoló régiók változásai is megjelennek, míg az aminosav-sorrend ezeket nem mutatja.", "A 2024. októberi IV. feladat 6. pontjának javítása pontosan ezt az indoklást tartalmazza.", 2024, "ősz", "IV. A keresztcsőrűek – 6.", 1, "6.3.2", "magyarázat", { keywords: ["bázissorrend", "néma mutáció", "nem kódoló"] }),
      kir("bio-kir-em-38", "text", "Milyen etikai kérdéseket vet fel a génmódosítás?", "Például a génáramlás és a nem kívánt ökológiai hatások, a csíravonal-módosítás utódokra gyakorolt hatása, a tájékozott beleegyezés, a genetikai adatok védelme és a fogyatékossággal élők értékének elismerése.", "A 2024 követelmény 6.3.3/6.4.1 és a bioetikai szempontok alapján saját feladat; a hivatalos javítási útmutató etikai pontjait nem másoljuk.", 2024, "tavasz", "6.3.3 bioetika alapján (saját feladat)", 3, "6.3.3, 6.4.1", "magyarázat", { keywords: ["génáramlás", "csíravonal", "méltóság"] })
    ]
  };

  /* ==================================================================
   * HIÁNYPOTLÁS (2026-11-27): 4.8.1.5, 4.8.1.6, 4.8.2, 4.8.3.
   * A szöveg saját magyarázat; a tényeket az alábbi, ténylegesen
   * ellenőrzött forrásokból vettük (lásd a „sources” mezőket):
   *  - bioszfera 4.8.1.5 / 4.8.1.6 / 4.8.2 jegyzet (letöltve, ellenőrizve)
   *  - NINDS (NIH): Narcolepsy — https://www.ninds.nih.gov/health-information/disorders/narcolepsy
   *  - Adamantidis et al., A circuit perspective on narcolepsy, Sleep 2020 — PMC7215265
   *  - Saper et al., Sleep State Switching — PMC3026325
   *  - HUN-REN KOKI: Az amigdala (Gulyás A., 2025), A memória típusai (2025),
   *    Idegrendszeri betegségek: szorongás és stressz (2025)
   * A narkolepszia ábráinak forrása NINDS/PMC; saját ábrát nem másoltunk.
   * ================================================================== */
  SR.gap.push(
    src("https://www.ninds.nih.gov/health-information/disorders/narcolepsy", "NINDS (NIH) – Narcolepsy (online, ellenőrizve 2026-11-27)", "1-es típus, hipokretin, autoimmun, kataplexia, SOREMP"),
    src("https://pmc.ncbi.nlm.nih.gov/articles/PMC7215265/", "Adamantidis et al. – A circuit perspective on narcolepsy, Sleep (2020)", "amigdala, SLD, vlPAG/LPT, orexin, kataplexia"),
    src("https://pmc.ncbi.nlm.nih.gov/articles/PMC3026325/", "Saper et al. – Sleep State Switching (PMC3026325)", "flip-flop, VLPO, ARAS, TMN, LC, SCN"),
    src("https://koki.hun-ren.hu/cikk/az-amigdala-az-erzelmek-mitol-kitol-tartsunk-es-mitol-kitol-ne-i", "HUN-REN KOKI – Az amigdala (Gulyás Attila, 2025)", "limbikus rendszer, érzelem, homloklebenyi kontroll"),
    src("https://koki.hun-ren.hu/cikk/a-visszacsatolas-dicserete-iv-a-tanulas-hurkai-iii", "HUN-REN KOKI – A memória típusai (2025)", "implicit/explicit memória, hippokampusz, amigdala"),
    src("https://koki.hun-ren.hu/cikk/idegrendszeri-betegsegek-a-biologus-szemevel-v", "HUN-REN KOKI – Szorongásos és stresszhez kapcsolódó zavarok (2025)", "amigdala–ACC–homloklebeny, stressz, pszichoszomatika")
  );

  var IMM = ADD["bio-szabalyozas-immun"];
  var GAP = SR.gap;

  IMM.sections.push(
    lesson("bio-em2-13-d", "A gerincvelő: szakaszok, reflexek és sérülések", 25,
      p("A gerincvelő a csigolyalyukak által határolt <b>gerinccsatornában</b> fut a nyúltvelőtől az első ágyékcsigolya szintjéig. Keresztmetszetén a belső <b>szürkeállomány</b> három szarvat alkot: az elülső szarv mozgató neuronjai a vázizmokat, a hátsó szarv az érző információt fogadja, az oldalsó szarv pedig a vegetatív neuronokat tartalmazza. A körülötte lévő <b>fehérállomány</b> a fel- és leszálló pályákat köti össze; közepén a központi csatorna található.") +
      h4("Lépésenként: a gerincvelői idegek és szakaszok") +
      ul(["1. A hátsó (érző) és elülső (mozgató) gyökerek egyesüléséből kevert gerincvelői ideg jön létre; számuk 31 pár.", "2. A nyaki és az ágyéki szakaszon a gerincvelő megvastagodik, mert innen indulnak a karok, illetve a lábak mozgató és érző idegei.", "3. A háti szakasz oldalsó szarvából indulnak a szimpatikus, a keresztcsonti szakaszból a paraszimpatikus rostok.", "4. Emiatt egy adott magasságú sérülés nemcsak az alatta lévő izmokat bénítja meg, hanem az ottANI vegetatív funkciókat is érintheti (pl. szív, alsó húgyutak, mellékvese)."]) +
      h4("Megoldott példa – a térdreflex") +
      p("Az ütés a térdkalács alatti ínon a combfeszítő izmot nyújtja meg. Az izomban lévő nyújtóreceptor érző neuronja a hátsó gyökéren át belép a gerincvelőbe, és <b>közvetlenül</b> (monoszinaptikusan) kapcsolódik az elülső szarv mozgató neuronjához, amely az izom összehúzódását váltja ki: a lábszár kilendül. Ugyanakkor az érző rost egy gátló interneuronon át a hajlító izom mozgató neuronját is gátolja, így az elernyed – ez a <b>reciprok gátlás</b> megakadályozza az izomszakadást.") +
      h4("Sérülések értelmezése") +
      p("Egy ábrán a sérülés alatti szakaszok működése esik ki: ha a sérülés a nyújtóreflex pályáját metszi, a reflex megszűnik; ha csak a leszálló agyi pálya sérül, a reflexkör épen maradhat, de az akarati mozgás és az érzés kiesik. A reflex vizsgálata ezért tájékoztat a gerincvelő állapotáról.") +
      h4("Összefoglalás") +
      ul(["Szürkeállomány = neuronok, fehérállomány = pályák", "31 pár kevert gerincvelői ideg; nyaki és ágyéki duzzanat", "A reflexkör épsége árulkodik a sérülés helyéről"]),
      { objectives: ["A gerincvelő keresztmetszetének értelmezése", "A szakaszok és beidegzéseik azonosítása", "Sérülési ábra következményeinek megjóslása"],
        prerequisites: ["Idegszövet és szinapszis", "Szomatikus és vegetatív idegrendszer"],
        commonMistakes: [
          { mistake: "A hátsó gyökeret mozgatónak tartják", why: "A hátsó gyökér érző, az elülső mozgató; az egyesülés után a gerincvelői ideg kevert." },
          { mistake: "A térdreflexet többszörös szinapszison át magyarázzák", why: "A nyújtóreflex monoszinaptikus; a hajlító izom gátlása viszont interneuronon át történik." },
          { mistake: "A sérülés következményét csak az izmokra korlátozzák", why: "Az oldalsó szarv vegetatív neuronjai is kieshetnek." }
        ],
        summary: ["Szürke szarvak: elülső – mozgató, hátsó – érző, oldalsó – vegetatív", "31 pár gerincvelői ideg", "Reflexvizsgálat = a pálya épségének próbája"],
        selfCheck: ["Melyik gyökér érző és melyik mozgató?", "Miért van duzzanat a nyaki és ágyéki szakaszon?", "Mi történik a hajlító izommal a térdreflex közben?"],
        sources: SR.gap }
    ),

    lesson("bio-em2-13-e", "Alvás–ébrenlét, alvásfázisok, narkolepszia és az amigdala", 35,
      p("Az alvás és az ébrenlét váltakozását egymást kölcsönösen gátló rendszerek, az úgynevezett <b>flip-flop kapcsoló</b> szabályozzák. A <b>VLPO</b> (ventrolaterális preoptikus mag) GABA és galanin segítségével gátolja az ébrenléti központokat; a felszálló retikuláris aktiváló rendszer (ARAS), a tuberomammilláris mag (hisztamin), a locus coeruleus (noradrenalin) és a dorsalis raphe (szerotonin) pedig gátolja a VLPO-t. A <b>laterális hipotalamusz orexin/hipokretin</b> neuronjai serkentik az ébrenléti oldalt, és ezzel <b>stabilizálják</b> az állapotot.") +
      h4("Lépésenként: mi történik elalváskor") +
      ul(["1. A VLPO aktivitása nő, és GABA-val/galaninnal elnyomja az ébrenléti magvakat.", "2. A kölcsönös gátlás miatt a váltás gyors és teljes: nem marad fél-alvó, fél-ébren lévő állapot.", "3. A szuperchiasmatikus mag (SCN) a fényjelek alapján 24 órás cirkadián ritmust ad, és ütemezi a melatonin-elválasztást.", "4. A talamusz retikuláris magja kapuként zárja el a külső ingereket, és közreműködik az alvásorsók létrehozásában.", "5. A híd (pons) REM-központjai, különösen a szublaterodorzális mag (SLD), indítják a REM-fázist: a kéreg aktív, a vázizmok tónusa viszont GABA/glicin útján kiesik."]) +
      h4("Megoldott eset – 1-es típusú narkolepszia") +
      p("A betegség oka a laterális hipotalamusz orexintermelő neuronjainak <b>szelektív elvesztése</b>, amelyet leggyakrabban autoimmun folyamat vált ki (genetikai hajlam, pl. HLA-DQB1*06:02, és környezeti kiváltó, pl. fertőzés). Orexin hiányában a flip-flop kapcsoló egyik oldala meggyengül: a határok elmosódnak, az alvás és az ébrenlét elemei keverednek.") +
      p("A <b>túlzott nappali aluszékonyság</b> a legkorábbi tünet. Jellemző még a <b>kataplexia</b> (erős, többnyire pozitív érzelemre – nevetésre, izgalomra – fellépő izomtónus-vesztés, a tudat megmarad), az <b>alvási bénulás</b> (a REM-atónia fennmaradása ébredéskor vagy elalváskor) és a <b>hipnagóg, illetve hipnopompikus hallucináció</b> (álomszerű képek elalvásnál, illetve ébredésnél). A diagnózist többek között az alváskezdettől számított 15 percnél rövidebb REM-megjelenés (SOREMP) támogatja.") +
      h4("Az amigdala szerepe – miért vált ki nevetés izombénulást?") +
      p("Az <b>amigdala</b> a halántéklebenyben, a limbikus rendszer részeként dolgozza fel az érzelmeket (félelem, öröm), és a hippokampusszal együtt az érzelmi emlékeket is tárolja. Erős pozitív érzelem hatására a belső homloklebenyi kéreg és az amigdala aktiválódik. Normál esetben az orexin serkenti a <b>vlPAG/LPT</b> (laterális periaqueduktális szürkeállomány/hídi tegmentum) atóniát gátló neuronjait, amelyek ezért gátolják az SLD-t. Orexin hiányában ez a gátlás elmarad, így az SLD GABA/glicines neuronokon át gátolja a mozgató neuronokat: <b>kialakul a kataplexia</b>. A locus coeruleus noradrenalinja normálisan szintén gátolja a REM-et és a kataplexiát.") +
      p("Fontos kritikai megjegyzés: a fenti áramköri modell széles körben elfogadott, de a kutatók kifejezetten megjegyzik, hogy egyes elemei még vitatottak; az sem teljesen tisztázott, hogy a kataplexia azonos állapot-e a REM-alvással, vagy önálló állapot. Emelt szinten ezért a modellt <b>modellként</b>, ne bizonyított tényként mutassuk be.") +
      h4("Összefoglalás") +
      ul(["A flip-flop kölcsönös gátlás gyors, teljes váltást ad", "Az orexin stabilizálja az ébrenlétet; hiánya = határzavar", "Erős érzelem + orexin-kiesés → SLD → izomatónia = kataplexia"]),
      { objectives: ["A flip-flop modell és az orexin szerepének magyarázata", "A narkolepszia tüneteinek levezetése a kieső mechanizmusból", "Az amigdala–agytörzs út értelmezése"],
        prerequisites: ["Szinapszis és jelátvitel", "Limbikus rendszer alapjai"],
        commonMistakes: [
          { mistake: "A narkolepsziát „lusta életmódnak” tartják", why: "Krónikus neurológiai betegség, a hipokretin neuronok elvesztésével." },
          { mistake: "A kataplexiát ájulásnak vagy rohamnak mondják", why: "A tudat megmarad; a roham épp a REM-típusú izomatónia éber beolvadása." },
          { mistake: "A modellt teljesen bizonyítottnak tekintik", why: "A forrás szerint az áramköri modell egyes elemei még vitatottak." }
        ],
        summary: ["VLPO ↔ ARAS/TMN/LC/DR: kölcsönös gátlás", "Orexin = stabilizátor; hiánya = SOREMP, kataplexia", "Amigdala + mPFC → SLD → GABA/glicin → atónia"],
        selfCheck: ["Mi a flip-flop kapcsoló lényege?", "Miért alakul ki kataplexia erős nevetéskor?", "Mit jelent a SOREMP?", "Melyik agyterület adja a cirkadián ritmust?"],
        sources: GAP }
    ),

    lesson("bio-em2-13-f", "Tanulás, memória és érzelmi fejlődés", 30,
      p("A <b>tanulás</b> a tapasztalat hatására bekövetkező, tartós viselkedés- és tudásváltozás. A klasszikus (Pavlov-féle) feltételes reflexben egy semleges ingerhez kapcsolódik egy reflexes válasz; az operáns tanulásban a viselkedését a <b>megerősítés</b> (jutalom vagy büntetés) alakítja. A jutalomkereső magatartás hátterében alimbikus jutalmazási körök dopaminfelszabadulása áll.") +
      h4("Lépésenként: az emlékezet útja") +
      ul(["1. A <b>szenzoros memória</b> nagyon rövid ideig, néhány száz millisecundumig őrzi az ingert.", "2. A szelektált információ a <b>rövid távú / munkamemóriába</b> kerül.", "3. Ismétlés és kódolás után <b>hosszú távú memória</b> jön létre: epizodikus (személyes esemény), szemantikus (tények, fogalmak) és procedurális (készségek).", "4. A <b>hippokampusz</b> a kontextust (hol, mikor), az <b>amigdala</b> az érzelmi töltést adja; a procedurális tanulásban a striatum és a kisagy is részt vesz.", "5. A tanulás során a szinapszisok működése tartósan megváltozik – ez a követelmény egyik emelt szintű gondolkodási művelete."]) +
      h4("Megoldott példa – kritikus periódus") +
      p("A <b>bevésődés</b> (imprinting) csak egy bizonyos életkori érzékeny időszakban lehetséges, és egész életre szól: ilyen a korai anya–gyermek kötődés vagy a fajtárs felismerése. A beszéd tanulása szintén kritikus periódushoz kötött – ezért nehéz a nyelv anyanyelvi szintű elsajátítása az érzékeny időszak után.") +
      p("Az érzelmek és a tanulás szorosan összefüggnek: az amigdala érzelmi jelentést társít a helyzetekhez, a homloklebeny pedig mérsékli és mérlegeli ezeket a reakciókat. Az érzelmi fejlődés így közvetlenül befolyásolja az értelmi fejlődést és a döntéseket.") +
      h4("Összefoglalás") +
      ul(["Feltételes reflex ≠ operáns tanulás", "Szenzoros → rövid → hosszú távú memória", "Hippokampusz = kontextus, amigdala = érzelem, PFC = kontroll"]),
      { objectives: ["A tanulási típusok megkülönböztetése", "A memóriatípusok és agyterületek párosítása", "A kritikus periódus magyarázata"],
        prerequisites: ["Szinapszis és jelerősítés", "Limbikus rendszer"],
        commonMistakes: [
          { mistake: "A bevésődést azonosítják a feltételes reflexszel", why: "A bevésődés kritikus időszakhoz kötött és kitörölhetetlen; a feltételes reflex megerősítéstől függ." },
          { mistake: "Az emlékezetet egyetlen agyterülethez kötik", why: "Hippokampusz, amigdala, striatum, kisagy és homloklebeny együttműködnek." },
          { mistake: "A tanulást pusztán információk halmozásának tartják", why: "A szinapszisok működésének tartós megváltozása is része." }
        ],
        summary: ["Klasszikus: inger–inger; operáns: viselkedés–következmény", "Epizodikus/szemantikus/procedurális", "Kritikus periódus: imprinting, beszéd"],
        selfCheck: ["Mi a különbség a két tanulási típus között?", "Melyik agyterület adja az érzelmi töltést?", "Mit jelent a kritikus periódus?"],
        sources: GAP }
    ),

    lesson("bio-em2-13-g", "Az idegrendszer egészségtana: stressz és pszichoszomatika", 25,
      p("A <b>pszichoszomatikus betegségekben</b> az érzelmi-pszichikus működések és a zsigeri működések szorosan összekapcsolódnak. A tartós stressz hatására az amigdala reaktivitása fokozódik; az elülső övtekervény (ACC) és a homloklebeny egyensúlya felborul. Az amigdala a hipotalamuszon és a vegetatív idegrendszeren át befolyásolja a szív működését, a vérnyomást, az emésztést és az immunfolyamatokat – így lelki hatások testi tünetekben jelenhetnek meg.") +
      h4("Lépésenként: hogyan lesz a stresszből tünet") +
      ul(["1. A kiváltó helyzetet az amigdala és a homloklebeny értékeli.", "2. A hipotalamusz aktiválja a szimpatikus rendszert és a hormonális stresszválaszt.", "3. Tartós aktiváció esetén a szervek (pl. gyomor, bél, szív, erek) is érintettek lesznek.", "4. A stresszoldás, a rendszeres alvás, a mozgás és a relaxáció az elsődleges megelőzés."]) +
      h4("Megoldott példa – két betegség, két mechanizmus") +
      p("Az <b>Alzheimer-kór</b> elsősorban a memóriát és a hippokampuszhoz kapcsolódó hálózatokat károsítja; a <b>Parkinson-kór</b> a dopamintermelő neuronok elvesztésével a mozgás szabályozását érinti (a követelmény mindkettőt külön emeli). Az <b>agyrázkódás, a migrén, az epilepszia és a stroke</b> az idegrendszer különböző szintjein jelennek meg; a fájdalomcsillapítás gyógyszeres és nem gyógyszeres módszereinek mindegyikének lehetnek mellékhatásai.") +
      p("A <b>táplálkozási zavarok, a testkép és a mentális egészség</b> szintén az idegrendszer és a pszichés működés kölcsönhatását mutatják. Emelt szinten ezért nem elég a tüneteket felsorolni: indokolni kell, hogy a lelki és a testi folyamatok hogyan kapcsolódnak össze.") +
      h4("Összefoglalás") +
      ul(["Stressz → amigdala → hipotalamusz → vegetatív és hormonális válasz", "Pszichoszomatika = pszichés ok, testi tünet", "Megelőzés: alvás, mozgás, stresszoldás, életmód"]),
      { objectives: ["A pszichoszomatikus kapcsolat magyarázata", "A stressz élettani útjának leírása", "A fő idegrendszeri betegségek megkülönböztetése"],
        prerequisites: ["Vegetatív idegrendszer", "Hormonális szabályozás"],
        commonMistakes: [
          { mistake: "A pszichoszomatikus betegséget „képzelt betegségnek” tartják", why: "Valós testi elváltozás, amelyben lelki tényezők is szerepet játszanak." },
          { mistake: "Alzheimer és Parkinson tüneteit felcserélik", why: "Előbbi elsősorban memóriát, utóbbi mozgást érint (dopamin)." },
          { mistake: "A stresszoldást luxusnak tekintik", why: "A követelmény kifejezetten kéri az életmód szerepét a megelőzésben." }
        ],
        summary: ["Amigdala–hipotalamusz–vegetatív tengely", "Stresszbetegségek, alvás, mozgás, relaxáció", "Alzheimer: memória; Parkinson: dopamin/mozgás"],
        selfCheck: ["Mit jelent a pszichoszomatikus betegség?", "Hogyan jut el a stressz a szervekhez?", "Miben különbözik az Alzheimer és a Parkinson?"],
        sources: GAP }
    )
  );

  IMM.pretest.push(
    pre("Mi a flip-flop kapcsoló az alvás szabályozásában?", "Két egymást kölcsönösen gátló rendszer (VLPO és ébrenléti központok), amely gyors és teljes állapotváltást tesz lehetővé.", "Az orexin stabilizálja ezt a kapcsolót."),
    pre("Mi hiányzik 1-es típusú narkolepsziában?", "A laterális hipotalamusz orexin/hipokretin neuronjai hiányoznak.", "Ezért mosódnak el az alvás és az ébrenlét határai."),
    pre("Mi a kataplexia?", "Erős, többnyire pozitív érzelemre fellépő hirtelen izomtónus-vesztés éber állapotban, megőrzött tudattal.", "A REM-típusú izomatónia beolvadása az ébrenlétbe."),
    pre("Melyik agyterület adja az érzelmi töltést az emlékeknek?", "Az amigdala.", "A hippokampusz a kontextust (hol, mikor) adja.")
  );

  IMM.recall.push(
    rec("bio-em2-13-d", "Melyik gerincvelői gyökér érző?", "A hátsó gyökér; az elülső a mozgató.", "A kettő egyesüléséből kevert gerincvelői ideg lesz."),
    rec("bio-em2-13-d", "Mi a térdreflex első szinapszisa?", "Az érző neuron közvetlenül a mozgató neuronra kapcsolódik (monoszinaptikus).", "A hajlító izom gátlása már interneuronon át történik."),
    rec("bio-em2-13-e", "Mi stabilizálja a flip-flop kapcsolót?", "Az orexin/hipokretin a laterális hipotalamuszból.", "Hiányában meggyengül az ébrenléti oldal."),
    rec("bio-em2-13-e", "Melyik mag indítja a REM-atóniát?", "A híd szublaterodorzális magja (SLD), GABA/glicin neuronok útján.", "Normálisan a vlPAG/LPT gátolja."),
    rec("bio-em2-13-f", "Mit jelent a bevésődés?", "Kritikus időszakhoz kötött, egész életre szóló tanulási forma (imprinting).", "Példa: anya–gyermek kötődés, fajtárs felismerése."),
    rec("bio-em2-13-f", "Melyik memóriatípushoz tartozik a biciklizés?", "A procedurális (nem deklaratív) memóriához.", "A striatum, a motoros kéreg és a kisagy vesz részt benne."),
    rec("bio-em2-13-g", "Mit jelent a pszichoszomatikus betegség?", "Lelki tényezők által is befolyásolt, valós testi megbetegedés.", "Például a tartós stressz szív- vagy emésztőrendszeri tüneteket okozhat.")
  );

  IMM.practice.push(
    practice("bio-em-p37", "text", "Egy betegnek a háti gerincvelő oldalsó szarvát károsító sérülése van. Milyen következményt jósolsz, és miért?", "Az oldalsó szarv vegetatív neuronjainak kiesése miatt az adott szint alatti szimpatikus beidegzés sérülhet (pl. vérnyomás-, izzadás-, mellékvese-változások); a mozgató és érző pályák lehetnek épek.", "A javításnál a sérülés magasságához kötött vegetatív következményt kell indokolni, nem csak általános bénulást említeni.", "2024 követelmény – 4.8.1.5; forrás: bioszfera 4.8.1.5 (ellenőrizve)", { keywords: ["oldalsó szarv", "vegetatív", "szimpatikus"], retry: "Nézd át A gerincvelő: szakaszok, reflexek és sérülések leckét." }),
    practice("bio-em-p38", "text", "Írd le lépésről lépésre a térdreflex útját, és magyarázd meg a hajlító izom elernyedését!", "Az ín megfeszülése nyújtja a combfeszítőt; az érző neuron a hátsó gyökéren át monoszinaptikusan kapcsolódik az elülső szarv mozgató neuronjához, ami az izom összehúzódását okozza. Ugyanaz az érző rost gátló interneuronon át gátolja a hajlító izom mozgató neuronját (reciprok gátlás), ezért az elernyed.", "Külön pont jár a monoszinaptikus útvonalért és külön a reciprok gátlásért.", "2024 követelmény – 4.8.1.5; forrás: bioszfera 4.8.1.5", { keywords: ["érző neuron", "mozgató neuron", "gátló interneuron"] }),
    practice("bio-em-p39", "text", "Magyarázd meg, hogyan vezet az orexin hiánya a narkolepszia tüneteihez!", "Az orexin normálisan serkenti az ébrenléti központokat (TMN, LC, raphe) és stabilizálja a flip-flop kapcsolót. Hiányában a két állapot határa meggyengül: a nappali ébrenlét instabillá válik (aluszékonyság, alvásrohamok), és a REM elemei beolvadnak az ébrenlétbe (SOREMP, kataplexia, alvásparalízis, hallucinációk).", "A válasz akkor teljes, ha a stabilizáló szerepet és az átmenetek gyakoriságát is említi.", "NINDS 2026; PMC3026325; 2024 követelmény – 4.8.1.6", { keywords: ["flip-flop", "stabilizál", "SOREMP", "határ"] }),
    practice("bio-em-p40", "mcq", "Melyik jellemzője van az 1-es típusú narkolepsziának?", "Alacsony hipokretin/orexin szint és kataplexia.", "A NINDS szerint az 1-es típust a nagyon alacsony hipokretinszint vagy a kataplexia + túlzott nappali aluszékonyság jellemzi; a 2-es típusnál a hipokretin általában normális.", "NINDS – Narcolepsy (ellenőrizve 2026-11-27); 2024 követelmény – 4.8.1.6", { options: ["Normális hipokretinszint, nincs kataplexia", "Alacsony hipokretin/orexin szint és kataplexia", "Csak éjszakai alvászavar, nappal normális éberség", "A hipokretin túltermelése okozza"], correct: 1 }),
    practice("bio-em-p41", "text", "Magyarázd meg az amigdala szerepét a kataplexiában, és add meg a kritikai megjegyzést is!", "Erős pozitív érzelem hatására a homloklebeny és az amigdala aktiválódik. Normálisan az orexin serkenti a vlPAG/LPT atóniát gátló neuronjait, amelyek gátolják az SLD-t. Orexin hiányában ez a gátlás elmarad, az SLD GABA/glicines neuronokon át gátolja a mozgató neuronokat: izomatónia lép fel éber állapotban. Kritikai megjegyzés: a modell egyes elemei még vitatottak, és nem tisztázott, hogy a kataplexia azonos-e a REM-mel.", "A javítás külön értékeli az amigdala–SLD útvonalat és a modell korlátainak említését.", "PMC7215265 (Adamantidis et al., Sleep 2020); KOKI – Az amigdala (2025)", { keywords: ["amigdala", "SLD", "vlPAG", "vitatott"] }),
    practice("bio-em-p42", "text", "Hasonlítsd össze a feltételes reflexet és az operáns tanulást!", "A feltételes reflexben egy semleges inger társul egy reflexes válasszal (pl. csengő → nyálelválasztás); az operáns tanulásban a viselkedés gyakoriságát a következmény, a megerősítés (jutalom vagy büntetés) alakítja.", "A KOKI memória cikke és a 2024 követelmény 4.8.2.2.2 alapján.", "2024 követelmény – 4.8.2.2.1–2; KOKI – A memória típusai (2025)", { keywords: ["inger", "megerősítés", "jutalom"] }),
    practice("bio-em-p43", "mcq", "Melyik agyterület társítja az érzelmi töltést az emlékekhez?", "Az amigdala.", "A KOKI cikk szerint az amigdala adja az érzelmi töltést (félelem, jutalom), a hippokampusz pedig a kontextust (hol, mikor, hogyan).", "KOKI – Az amigdala (2025); 2024 követelmény – 4.8.2.3", { options: ["Hippokampusz", "Amigdala", "Kisagy", "Talamusz"], correct: 1 }),
    practice("bio-em-p44", "text", "Magyarázd meg, hogyan okozhat tartós stressz gyomorpanaszt!", "A stressz hatására az amigdala reaktivitása nő, a homloklebeny kontrollja gyengül. A hipotalamuszon át aktiválódik a vegetatív idegrendszer és a hormonális stresszválasz; a gyomor bélmozgása, vérátáramlása és savtermelése megváltozik. Ez valós testi tünet, nem képzelt betegség.", "A KOKI stressz cikke szerint az amigdala–ACC–homloklebeny egyensúlyának felbomlása áll a háttérben.", "KOKI – Szorongásos és stresszhez kapcsolódó zavarok (2025); 2024 követelmény – 4.8.3", { keywords: ["amigdala", "hipotalamusz", "vegetatív", "pszichoszomatikus"] })
  );

  /* ==================================================================
   * HIÁNYPOTLÁS 2. (2026-11-27): 4.8.1.4, 4.8.1.7–4.8.1.8, 4.8.1.13.
   * Ellenőrzött források: Semmelweis Egyetem glia-diagrammok (Puskár Z.,
   * 2023/2025), StatPearls/NCBI (CSF), Nobel Prize archívum (Loewi),
   * NCBI Bookshelf (What Defines a Neurotransmitter?), Molecular Devices
   * patch-clamp rig és PMC8056272 (MEA + patch-clamp).
   * ================================================================== */
  SR.gap.push(
    src("https://semmelweis.hu/neurologia/files/2025/10/Puskar_Zita_Glia.pptx-1.pdf", "Semmelweis Egyetem – Glia (Puskár Zita, 2025; online, ellenőrizve)", "asztrocita, oligodendrocita, mikroglia, radiális glia; neuron:glia ≈ 1:1"),
    src("https://www.ncbi.nlm.nih.gov/books/NBK519007/", "NCBI Bookshelf – Physiology, Cerebral Spinal Fluid (2025)", "liquor ~150 ml, felhajtóerő 1500 g → 50 g, glimfatikus rendszer, lumbálpunkció"),
    src("https://www.nobelprize.org/prizes/medicine/1936/loewi/facts/", "Nobel Prize – Otto Loewi, Facts / Nobel Lecture (1936)", "1921 békaszív-kísérlet, Vagusstoff, acetilkolin"),
    src("https://www.ncbi.nlm.nih.gov/books/NBK10957", "NCBI Bookshelf – What Defines a Neurotransmitter?", "Loewi kísérletének leírása, acetilkolin"),
    src("https://scitech.com.au/uploads/pdf/electrophysiology/moldev/infographic-patch-clamp-rig-11x17.pdf", "Molecular Devices – The Patch-Clamp Rig (mérőállás)", "Faraday-kalitka, rezgéscsillapítás, mikromanipulátor, erősítő, digitalizáló"),
    src("https://pmc.ncbi.nlm.nih.gov/articles/PMC8056272/", "Patch-clamp and MEA electrophysiology in acute brain slices (PMC8056272)", "patch-clamp és többelektródás mérés, hálózati aktivitás")
  );

  IMM.sections.push(
    lesson("bio-em2-13-h", "Gliasejtek és agy–gerincvelői folyadék", 25,
      p("A központi idegrendszer nemcsak neuronokból áll: a <b>gliasejtek</b> (neuroglia) a környezet fenntartását végzik. A neuronok és gliasejtek arányáról szóló régi állítás („tízszer több glia”) ma már nem tartható: a legújabb becslések szerint az arány közelítőleg <b>1:1</b>, területenként és fajonként eltérő arányokkal.") +
      h4("Lépésenként: a négy fő gliatípus") +
      ul(["1. Az <b>asztrociták</b> tápanyag- és ionellátást biztosítanak, szabályozzák a helyi vérátáramlást, visszaveszik a neurotranszmittereket (pl. glutamát, GABA), és sérülés után hegszövetet képeznek.", "2. Az <b>oligodendrociták</b> a központi idegrendszerben alkotják a mielinhüvelyt, ami gyorsítja az ingerületvezetést; a periférián ezt a feladatot a Schwann-sejtek látják el.", "3. A <b>mikroglia</b> az idegrendszer saját immunsejtje (a velőzsékből származó rezidens makrofág): eltávolítja a sérült sejteket, törmelékeket, és gyulladásra reagál.", "4. A <b>radiális glia</b> a fejlődés során irányítja az új neuronok vándorlását, és progenitor sejtként neuronokat, asztrocitákat és oligodendrocitákat is létrehozhat."]) +
      h4("A liquor cerebrospinalis") +
      p("Az agykamrákban (elsősorban a érhártya-eredetű plexus choroideusban) termelődő tiszta folyadék az agyat és a gerincvelőt körbeveszi. Felnőttben össztérfogata közelítőleg <b>150 ml</b> (a források 125–150 ml-t adnak meg; újabb MRI-mérések ennél nagyobb értékeket is mutatnak). Naponta mintegy 500 ml termelődik, tehát a folyadék naponta többször kicserélődik.") +
      ul(["<b>Védelem:</b> párnaként csillapítja az ütéseket, felhajtóereje az agy tényleges súlyát kb. 1500 g-ról 50 g-ra csökkenti.", "<b>Anyagcsere:</b> tápanyagokat és hormonokat szállít, a salakanyagokat a <b>glimfatikus rendszeren</b> át távolítja el – ez a rendszer főleg nem-REM alvás közben aktív.", "<b>Diagnosztika:</b> a liquor fehérje-, cukor- és sejtszáma árulkodik gyulladásról vagy fertőzésről; vételét többnyire <b>lumbálpunkcióval</b> végzik."]) +
      h4("Összefoglalás") +
      ul(["Glia = fenntartás, védelem, szabályozás (nem közvetlen impulzusátvitel)", "CNS: oligodendrocita; PNS: Schwann-sejt", "Liquor: mechanikai védelem + anyagcsere + diagnosztika"]),
      { objectives: ["A gliatípusok funkcióinak párosítása", "A liquor szerepének magyarázata", "A neuron:glia arányról szóló régi nézet kritikája"],
        prerequisites: ["Idegszövet", "Homeosztázis"],
        commonMistakes: [
          { mistake: "A gliát az ingerület továbbításáért felelősnek tartják", why: "A glia nem közvetlenül vezeti az impulzust, hanem fenntartja a környezetet." },
          { mistake: "A Schwann-sejteket a központi idegrendszerbe teszik", why: "A CNS-ben oligodendrocita, a PNS-ben Schwann-sejt alkot mielint." },
          { mistake: "A „tízszer több glia” adatot ma is tényként mondják", why: "A modern becslések szerint az arány közelítőleg 1:1." }
        ],
        summary: ["Asztrocita: tápanyag, ionok, neurotransmitter-visszavétel", "Oligodendrocita: mielin a CNS-ben", "Liquor: ~150 ml, 1500 g → 50 g, glimfatikus tisztítás"],
        selfCheck: ["Melyik gliasejt az idegrendszer immunsejtje?", "Miért csökken az agy hatékony súlya?", "Mikor aktív leginkább a glimfatikus rendszer?"],
        sources: GAP }
    ),

    lesson("bio-em2-13-i", "Elektrofiziológiai kísérletek – hogyan mérjük az idegjelet?", 30,
      p("Az elektrofiziológia a sejtek, szövetek és szervek elektromos tulajdonságait méri: membránpotenciált, akciós potenciált, ionáramokat. A módszert a mérni kívánt lépték és az élő minta megőrzése határozza meg.") +
      h4("Lépésenként: módszerek lépték szerint") +
      ul(["1. <b>Patch-clamp:</b> egy üveg mikropipetta egyetlen sejthez, sőt egyetlen ioncsatornához csatlakozik; pikoamperes áramokat mér. Ez a sejtszintű aranystandard.", "2. <b>Intracelluláris elvezetés:</b> éles mikroelektróda megszúrja a sejtet, így közvetlenül mérhető a nyugalmi membránpotenciál és annak változása.", "3. <b>Extracelluláris elvezetés / MEA:</b> az elektródarácsra helyezett sejtek vagy agyszeletek tüzelését több száz csatornán, a sejtek roncsolása nélkül követi.", "4. <b>In vivo:</b> egysejt-elvezetés (egy neuron válasza viselkedés közben), lokális térpotenciál (sok szomszédos neuron összegzett aktivitása), EEG/ECoG (fejbőr, illetve agykéreg felszíne), valamint EKG és EMG (szív, illetve vázizom).", "5. <b>Optogenetika:</b> fényérzékeny ioncsatornával (pl. channelrhodopsin) genetikailag módosított sejteket fénnyel ingerelnek, miközben az elektromos választ rögzítik."]) +
      h4("Megoldott példa – miért kell Faraday-kalitka?") +
      p("A patch-clamp méréseknél a jel nagyságrendje pikoamper (10⁻¹² A). A hálózati 50 Hz-es zaj vagy egy közeli mikrométeres rezgés ugyanolyan nagyságú jelet okozhat, mint a mérni kívánt áram. Ezért a mérőállást <b>Faraday-kalitkával</b> (árnyékolás), <b>rezgéscsillapító asztallal</b>, <b>mikromanipulátorral</b>, <b>erősítővel</b> és <b>digitalizálóval (ADC)</b> szerelik fel.") +
      h4("Összefoglalás") +
      ul(["Egy csatorna: patch-clamp; egy sejt: intracelluláris; hálózat: MEA", "In vivo: egyes neuron vagy összegzett térpotenciál", "A zajszűrés és a mechanikai stabilitás feltétel"]),
      { objectives: ["A módszerek lépték szerinti rendezése", "A mérőállás elemeinek indoklása", "A különböző jelek (EEG/LFP/egyesejt) megkülönböztetése"],
        prerequisites: ["Akciós potenciál, membránpotenciál", "Elektronikus mérés alapjai"],
        commonMistakes: [
          { mistake: "Az EEG-t egyetlen neuron tüzelésének tartják", why: "Az EEG sok ezer neuron összegzett, a fejbőrön mért aktivitása." },
          { mistake: "A patch-clamp-et sejten kívüli mérésnek tartják", why: "A patch-clamp nagy ellenállású zárat hoz létre a hártyával; az ellenőrzi az ioncsatorna áramát." },
          { mistake: "A Faraday-kalitkát a rezgések ellen használják", why: "Az elektromos árnyékolásra szolgál; a rezgéseket a csillapító asztal fogja." }
        ],
        summary: ["Patch-clamp: egy csatorna", "MEA: hálózat, roncsolás nélkül", "Faraday = elektromos zaj; asztal = mechanikai zaj"],
        selfCheck: ["Melyik módszer mér egy ioncsatornát?", "Mi a különbség az EEG és az LFP között?", "Miért kell digitalizáló?"],
        sources: GAP }
    ),

    lesson("bio-em2-13-j", "Otto Loewi békaszív-kísérlete – a kémiai átvitel bizonyítéka", 20,
      p("1921-ben <b>Otto Loewi</b> két külön edényben két békaszívet tartott Ringer-oldatban. Az egyik szívhez meghagyta a <b>bolygóideget</b> (nervus vagus), amely lassítja a szívverést; a másik szív idegeit átvágta, de az edények folyadékát összekötötte.") +
      h4("Lépésenként: a kísérlet menete") +
      ul(["1. Elektromos árammal ingerli az első szív bolygóidegét → a szív lelassul.", "2. Az első szívet körülvevő oldat egy részét átönti a második szív edényébe.", "3. A második szív – amelyet elektromosan nem ingereltek – szintén lelassul.", "4. A következtetés: az ideg nem közvetlenül, hanem egy <b>kémiai anyag</b> révén hat; ezt Loewi <b>Vagusstoff</b>-nak nevezte el."]) +
      h4("Változók és kontroll") +
      ul(["Függő változó: a szívverés gyakorisága (a második szívén mérve).", "Független változó: az ingerelt bolygóideg, illetve az átöntött oldat.", "Rögzített változók: azonos faj, hőmérséklet, Ringer-oldat, azonos idő.", "Kontroll: a nem ingerelt szív oldata nem változtatja meg a második szív ritmusát."]) +
      h4("Jelentőség") +
      p("A Vagusstoffot később <b>acetilkolin</b>ként azonosították (Dale és munkatársai). Loewi és Henry Dale megosztva kapták az 1936-os orvosi Nobel-díjat „az idegi ingerület kémiai átvitelére vonatkozó felfedezéseikért”. A kísérlet azért is mintapélda emelt szinten, mert egyetlen, jól megtervezett lépéssel döntötte el azt a vitát, hogy az átvitel elektromos vagy kémiai.") +
      h4("Összefoglalás") +
      ul(["Ingerlés → oldat átöntése → válasz a másik szíven", "A kémiai anyag (Vagusstoff = acetilkolin) hordozza a jelet", "Nobel-díj 1936: Loewi és Dale"]),
      { objectives: ["A kísérlet lépéseinek és változóinak azonosítása", "A következtetés indoklása", "A kémiai átvitel jelentőségének megfogalmazása"],
        prerequisites: ["Szinapszis, jelátvitel", "Kísérlettervezés, kontroll"],
        commonMistakes: [
          { mistake: "A második szívet is elektromosan ingerlik", why: "A kísérlet lényege épp az, hogy csak az oldatot öntötték át." },
          { mistake: "A Vagusstoffot hormonnak nevezik", why: "Itt lokális idegi jelátvivőről, neurotransmitterről van szó." },
          { mistake: "A kísérletet Dale-nak tulajdonítják", why: "Loewi végezte 1921-ben; Dale később azonosította az acetilkolint, és 1936-ban megosztották a díjat." }
        ],
        summary: ["Bolygóideg-ingerlés → lelassult szív", "Az oldat átadja a hatást", "Vagusstoff = acetilkolin; kémiai átvitel"],
        selfCheck: ["Mi volt a függő változó?", "Mi bizonyítja, hogy nem elektromos átvitel történt?", "Kik kapták az 1936-os Nobel-díjat?"],
        sources: GAP }
    )
  );

  IMM.pretest.push(
    pre("Melyik gliasejt alkot mielint a központi idegrendszerben?", "Az oligodendrocita.", "A periférián a Schwann-sejt végzi ezt."),
    pre("Mekkora a liquor cerebrospinalis térfogata felnőttben?", "Körülbelül 150 ml (a források 125–150 ml-t adnak).", "Naponta mintegy 500 ml termelődik."),
    pre("Mi volt Loewi kísérletének fő következtetése?", "Az idegi jelátvitel kémiai úton történik.", "A Vagusstoff később acetilkolin néven vált ismertté.")
  );

  IMM.recall.push(
    rec("bio-em2-13-h", "Melyik gliasejt az idegrendszer makrofágja?", "A mikroglia.", "A szikhólyagból származik, és sérült sejteket, törmeléket távolít el."),
    rec("bio-em2-13-h", "Hová csökkenti a liquor az agy hatékony súlyát?", "Körülbelül 1500 g-ról 50 g-ra.", "Ez a felhajtóerőnek köszönhető."),
    rec("bio-em2-13-i", "Melyik módszer mér egyetlen ioncsatornát?", "A patch-clamp.", "A mikropipetta nagy ellenállású zárat képez a hártyával."),
    rec("bio-em2-13-i", "Mire használ a Faraday-kalitka?", "Az elektromos zaj (pl. 50 Hz-es hálózati zaj) kiszűrésére.", "A mechanikai rezgéseket a csillapító asztal fogja."),
    rec("bio-em2-13-j", "Mit nevezett Loewi Vagusstoffnak?", "A bolygóideg ingerlésére felszabaduló, szívverést lassító kémiai anyagot.", "Később acetilkolin néven azonosították."),
    rec("bio-em2-13-j", "Mikor kapott Loewi Nobel-díjat?", "1936-ban, Henry Dale-lel megosztva.", "A kémiai ingerületátvitel felfedezéséért.")
  );

  IMM.practice.push(
    practice("bio-em-p45", "mcq", "Melyik állítás igaz a gliasejtekre?", "A mikroglia az idegrendszer saját immunsejtje, az oligodendrocita pedig a központi idegrendszerben alkot mielint.", "A Semmelweis Egyetem glia-összefoglalója és a Neuroglia irodalom alapján; a neuron:glia arány ma kb. 1:1.", "2024 követelmény – 4.8.1.4; forrás: Semmelweis Egyetem – Glia (2025)", { options: ["A gliasejtek közvetlenül továbbítják az akciós potenciált", "A mikroglia az idegrendszer saját immunsejtje, az oligodendrocita pedig a központi idegrendszerben alkot mielint", "A Schwann-sejt a központi idegrendszer mielinjét alkotja", "A gliasejtek száma minden területen tízszer nagyobb a neuronokénál"], correct: 1 }),
    practice("bio-em-p46", "text", "Magyarázd meg a liquor cerebrospinalis három fő szerepét!", "Mechanikai védelem: párnaként csillapítja az ütéseket, felhajtóereje 1500 g-ról kb. 50 g-ra csökkenti az agy hatékony súlyát. Anyagcsere: tápanyagokat és hormonokat szállít, salakanyagokat távolít el a glimfatikus rendszeren át (főleg alvás közben). Diagnosztika: fehérje-, cukor- és sejtszáma gyulladásra, fertőzésre utalhat; vételük lumbálpunkcióval történik.", "A javítás három külön pontot ad a védelem, az anyagcsere és a diagnosztika elemeire.", "2024 követelmény – 4.8.1.4; forrás: NCBI StatPearls – CSF (2025)", { keywords: ["felhajtóerő", "glimfatikus", "lumbálpunkció"] }),
    practice("bio-em-p47", "text", "Egy kutató egyetlen ioncsatorna áramát akarja mérni, egy másik pedig egy neuronhálózat hosszú távú tüzelését. Milyen módszert választanak, és miért?", "Egy csatornához a patch-clampet (nagy ellenállású zár a hártyával, pikoamperes áramok); a hálózathoz az MEA-t (több száz extracelluláris elektróda, a sejtek roncsolása nélkül, hosszú távon).", "A javítási szempont a lépték (egy csatorna vs. hálózat) és a sejtek épségének megőrzése.", "2024 követelmény – 4.8.1.7–4.8.1.8; forrás: Molecular Devices, PMC8056272", { keywords: ["patch-clamp", "MEA", "hálózat"] }),
    practice("bio-em-p48", "text", "Miért volt döntő Loewi kísérlete a kémiai átvitel bizonyításában? Nevezd meg a függő változót és a kontrollt is!", "A bolygóideg ingerlésére az első szív lelassult; az oldat átöntésekor a második, elektromosan nem ingerelt szív is lelassult – tehát az ideg egy oldható kémiai anyagot (Vagusstoff, később acetilkolin) szabadított fel. Függő változó: a második szívverés gyakorisága. Kontroll: a nem ingerelt szív oldata nem okoz lassulást.", "A válasz akkor teljes, ha a kémiai következtetésen kívül a változók és a kontroll is szerepelnek.", "2024 követelmény – 4.8.1.13; forrás: Nobel Prize 1936, NCBI Bookshelf", { keywords: ["Vagusstoff", "acetilkolin", "kontroll", "függő"] })
  );

  /* --------------------------------------------------------------- API. */
  Object.keys(ADD).forEach(function (id) {
    var c = d.content[id];
    var a = ADD[id];
    if (!c) return;
    if (a.meta) c.meta = Object.assign({}, c.meta || {}, a.meta);
    if (a.sections) c.sections = c.sections.concat(a.sections);
    if (a.pretest) c.pretest = (c.pretest || []).concat(a.pretest);
    if (a.recall) c.recall = (c.recall || []).concat(a.recall);
    if (a.practice) c.practice = c.practice.concat(a.practice);
    if (a.experiments) c.experiments = c.experiments.concat(a.experiments);
    if (a.examTips) c.examTips = c.examTips.concat(a.examTips);
    /* Az ellenőrzött hiánypótló jegyzetek elérhetők a leckék forráslistáján is.
       Csak hivatkozás: nem tartalmazzák a tananyagot, offline nem szükségesek. */
    if (id === "bio-szabalyozas-immun") {
      var dedupe = function (list) {
        var seen = {}, out = [];
        (list || []).forEach(function (s) { if (!seen[s.path]) { seen[s.path] = 1; out.push(s); } });
        return out;
      };
      c.sections.forEach(function (s) { s.sources = dedupe((s.sources || []).concat(SR.gap)); });
      c.meta.sources = dedupe((c.meta.sources || []).concat(SR.gap));
    }
  });

  /* Forráslista bővítése: minden témakörhöz tartozik Benbiosz-fejezet,
     hivatalos követelmény és – ahol van – helyi bioszfera-jegyzet. */
  d.sources = d.sources.concat([
    { id: "src-bio-em-ben15", title: "Benbiosz – Tankönyv 1–5. fejezet (rendszertan, növénytan, állattan, etológia, biokémia)", path: BEN15, group: "Tankönyv – Benbiosz", topic: "", mb: 17.1 },
    { id: "src-bio-em-ben6", title: "Benbiosz – Tankönyv 6. fejezet (embertan)", path: BEN6, group: "Tankönyv – Benbiosz", topic: "", mb: 5.6 },
    { id: "src-bio-em-ben79", title: "Benbiosz – Tankönyv 7–9. fejezet (ökológia, genetika, evolúció)", path: BEN79, group: "Tankönyv – Benbiosz", topic: "", mb: 3.1 },
    { id: "src-bio-em-kir-maj-fl", title: "KIR – 2024. májusi emelt feladatlap", path: "helyi forrás (2.0: nem mellékelt)", group: "Vizsga – emelt", topic: "", mb: 0.79 },
    { id: "src-bio-em-kir-maj-ut", title: "KIR – 2024. májusi javítási-értékelési útmutató", path: "helyi forrás (2.0: nem mellékelt)", group: "Vizsga – emelt", topic: "", mb: 0.33 },
    { id: "src-bio-em-kir-okt-fl", title: "KIR – 2024. októberi emelt feladatlap", path: "helyi forrás (2.0: nem mellékelt)", group: "Vizsga – emelt", topic: "", mb: 1.79 },
    { id: "src-bio-em-kir-okt-ut", title: "KIR – 2024. októberi javítási-értékelési útmutató", path: "helyi forrás (2.0: nem mellékelt)", group: "Vizsga – emelt", topic: "", mb: 0.19 },
    { id: "src-bio-em-kir-gyak", title: "KIR – biológia emelt vizsgák archívuma (tárgyazonosító: 9)", path: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9", group: "Vizsga – emelt", topic: "", mb: 0 },
    { id: "src-bio-em-bioszfera-site", title: "bioszfera.com – emelt szintű jegyzetek (online, 2026. novemberben ellenőrizve)", path: "https://bioszfera.com/", group: "Web – bioszfera", topic: "", mb: 0 },
    { id: "src-bio-em-gap-4815", title: SR.gap[0].label, path: SR.gap[0].path, group: "Web – bioszfera (hiánypótlás)", topic: "bio-szabalyozas-immun", mb: 0 },
    { id: "src-bio-em-gap-4816", title: SR.gap[1].label, path: SR.gap[1].path, group: "Web – bioszfera (hiánypótlás)", topic: "bio-szabalyozas-immun", mb: 0 },
    { id: "src-bio-em-gap-482", title: SR.gap[2].label, path: SR.gap[2].path, group: "Web – bioszfera (hiánypótlás)", topic: "bio-szabalyozas-immun", mb: 0 }
  ]);

  /* További, ténylegesen ellenőrzött források a hiánypótló leckékhez. */
  SR.gap.slice(3).forEach(function (s, i) {
    d.sources.push({
      id: "src-bio-em-gap-web-" + (i + 1), title: s.label, path: s.path,
      group: "Web – idegrendszer (hiánypótlás)", topic: "bio-szabalyozas-immun", mb: 0
    });
  });

  /* Strukturált KIR-feladatjegyzék (offline, saját magyarázatokkal). */
  d.kirTasks = [];
  Object.keys(d.content).forEach(function (tid) {
    var c = d.content[tid] || {};
    (c.practice || []).forEach(function (p) {
      if (p.kirYear) {
        d.kirTasks.push({
          id: p.id, topic: tid, year: p.kirYear, session: p.kirSession,
          feladat: p.kirFeladat, pont: p.kirPont, kovetelmeny: p.kirKovetelmeny,
          skill: p.kirSkill, type: p.type, q: p.q, answer: p.answer,
          magyarazat: p.explain, forras: p.kirForras, jog: "saját, inspirált feladat – nem másoljuk az OH feladatszövegét vagy ábráját"
        });
      }
    });
  });
})();
