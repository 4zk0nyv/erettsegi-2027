/* Érettségi 2027 – tantárgyjegyzék.
   Minden tantárgy külön adatcsomaggal dolgozik, így később bővíthető. */
(function () {
  "use strict";

  var NKP = "https://www.nkp.hu/okostankonyvek?is_sni=false&other=true&serie_a=true&serie_b=true";
  var SHARE = "https://azkonyveles.sharepoint.com/:f:/s/iroda/";

  window.ERETTSEGI_SUBJECTS = [
    {
      id: "kemia-emelt",
      name: "Kémia",
      display: "Kémia (emelt szinten)",
      level: "emelt",
      levelLabel: "Emelt szint",
      icon: "⚗️",
      color: "#0f766e",
      accent: "#14b8a6",
      kirId: 43,
      examMinutes: 240,
      examPoints: 100,
      oral: true,
      requirementPdf: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/kemia_2024_e.pdf",
      requirementUrl: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/kemia_2024_e.pdf",
      folderUrl: SHARE + "IgC6921OkNt2TYhG7vOTumOlAa_pX9tyaAyX67CstrXQo7U?e=bxoPQW",
      tagline: "Szerkezet, reakciók, számítások és kísérletek emelt szinten.",
      description: "A 2024-es követelmények teljes feldolgozása: 30 kidolgozott témakör rövid leckékre bontva, diagnosztikus előtesztekkel, visszahívó gyakorlással, kártyákkal, kísérletekkel, feladatokkal és 28 hivatalos feladatsorral.",
      links: [
        { title: "KIR – kémia", url: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=43" },
        { title: "NKP tankönyvek", url: NKP },
        { title: "SharePoint – kémia", url: SHARE + "IgC6921OkNt2TYhG7vOTumOlAa_pX9tyaAyX67CstrXQo7U?e=bxoPQW" }
      ]
    },
    {
      id: "bio-emelt",
      name: "Biológia",
      display: "Biológia (emelt szint)",
      level: "emelt",
      levelLabel: "Emelt szint",
      icon: "🧬",
      color: "#16a34a",
      accent: "#22c55e",
      kirId: 9,
      examMinutes: 240,
      examPoints: 100,
      oral: true,
      requirementPdf: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/bio_2024_e.pdf",
      requirementUrl: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/bio_2024_e.pdf",
      folderUrl: SHARE + "IgDGqYA_7ZOeTabgKmNqWtE2ARmZufMMRpb9J5OIZuYlGkc?e=pcB4Hy",
      tagline: "Sejttől az ökoszisztémáig – emelt szintű összefüggések.",
      description: "A hivatalos 2024 követelmények emelt szintű többlete, szóbeli tételekhez előkészített témakörökkel.",
      links: [
        { title: "KIR – biológia", url: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
        { title: " bioszfera.com", url: "https://bioszfera.com/" },
        { title: "NKP tankönyvek", url: NKP },
        { title: "SharePoint – biológia", url: SHARE + "IgDGqYA_7ZOeTabgKmNqWtE2ARmZufMMRpb9J5OIZuYlGkc?e=pcB4Hy" }
      ]
    },
    {
      id: "bio-kozep",
      name: "Biológia",
      display: "Biológia (közép szint)",
      level: "kozep",
      levelLabel: "Középszint",
      icon: "🌱",
      color: "#65a30d",
      accent: "#84cc16",
      kirId: 9,
      examMinutes: 150,
      examPoints: 100,
      oral: true,
      requirementPdf: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/bio_2024_e.pdf",
      requirementUrl: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/bio_2024_e.pdf",
      folderUrl: SHARE + "IgDGqYA_7ZOeTabgKmNqWtE2ARmZufMMRpb9J5OIZuYlGkc?e=pcB4Hy",
      tagline: "A kötelező biológiai alapok, középszinten.",
      description: "Ugyanaz a hivatalos követelményrendszer, kizárólag a középszintű elvárásokkal és középszintű feladatokkal.",
      links: [
        { title: "KIR – biológia", url: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
        { title: "bioszfera.com", url: "https://bioszfera.com/" },
        { title: "NKP tankönyvek", url: NKP }
      ]
    },
    {
      id: "matematika-kozep",
      name: "Matematika",
      display: "Matematika (közép szint)",
      level: "kozep",
      levelLabel: "Középszint",
      icon: "∑",
      color: "#2563eb",
      accent: "#3b82f6",
      kirId: 59,
      examMinutes: 180,
      examPoints: 100,
      oral: false,
      requirementPdf: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/matematika_2024_e.pdf",
      requirementUrl: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/matematika_2024_e.pdf",
      folderUrl: SHARE + "IgArvxnCOA7SRJZDzb3M1-B8AeDsXtbhe4aRsE8MkiOo2ng?e=m7p435",
      tagline: "Függvények, geometria, valószínűség – középszinten.",
      description: "A hivatalos követelmények öt témaköre, számítási és kifejtős feladatokkal. Szóbeli nincs.",
      links: [
        { title: "KIR – matematika", url: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=59" },
        { title: "NKP tankönyvek", url: NKP },
        { title: "SharePoint – matematika", url: SHARE + "IgArvxnCOA7SRJZDzb3M1-B8AeDsXtbhe4aRsE8MkiOo2ng?e=m7p435" }
      ]
    },
    {
      id: "magyar-kozep",
      name: "Magyar nyelv és irodalom",
      display: "Magyar nyelv és irodalom (közép szint)",
      level: "kozep",
      levelLabel: "Középszint",
      icon: "📚",
      color: "#db2777",
      accent: "#ec4899",
      kirId: 58,
      examMinutes: 240,
      examPoints: 100,
      oral: true,
      tracks: ["h-irodalom", "h-nyelv"],
      requirementPdf: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/magy_nyelv_es_irod_2024_e.pdf",
      requirementUrl: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/magy_nyelv_es_irod_2024_e.pdf",
      folderUrl: SHARE + "IgBnRcl6MXLSTI4ScDUfe2bhAce5e_68YtYaMsPHZWN175Q?e=JUqZSD",
      tagline: "Nyelvtan, irodalom, szövegalkotás és szóbeli tételek.",
      description: "A nyelvtan és irodalom hivatalos témakörei, bővíthető szóbeli tételekkel.",
      links: [
        { title: "KIR – magyar", url: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=58" },
        { title: "NKP tankönyvek", url: NKP },
        { title: "SharePoint – magyar", url: SHARE + "IgBnRcl6MXLSTI4ScDUfe2bhAce5e_68YtYaMsPHZWN175Q?e=JUqZSD" }
      ]
    },
    {
      id: "tortenelem-kozep",
      name: "Történelem",
      display: "Történelem (közép szint)",
      level: "kozep",
      levelLabel: "Középszint",
      icon: "🏛️",
      color: "#b45309",
      accent: "#f59e0b",
      kirId: 92,
      examMinutes: 180,
      examPoints: 100,
      oral: true,
      requirementPdf: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/tortenelem_2024_e.pdf",
      requirementUrl: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/tortenelem_2024_e.pdf",
      folderUrl: SHARE + "IgCUczlJH1X9QathNbZELbUgAbF_SY_j5oW1IFddGfx0leg?e=o0W9Lh",
      tagline: "Kronológia, forráselemzés, esszé és bővíthető szóbeli tételek.",
      description: "Kizárólag középszintű történelmi követelmények és feladatok, a megadott Word-tételjegyzékhez igazodó szóbeli kerettel.",
      links: [
        { title: "KIR – történelem", url: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=92" },
        { title: "Fazekas történelem", url: "https://tortenelem.fazekas.hu" },
        { title: "Újkor – feladatgyűjtemény", url: "https://ujkor.hu/content/erettsegi-feladatok-es-megoldasok-gyujtemenye-tortenelembol-2005-2016" },
        { title: "KatPed – feladatbank", url: "https://www.katped.hu/szakmai_anyag/erettsegi-feladatbank-tortenelembol-2017-2023-kozepszint" },
        { title: "NKP tankönyvek", url: NKP },
        { title: "SharePoint – történelem", url: SHARE + "IgCUczlJH1X9QathNbZELbUgAbF_SY_j5oW1IFddGfx0leg?e=o0W9Lh" }
      ]
    },
    {
      id: "angol-kozep",
      name: "Angol nyelv",
      display: "Angol nyelv (közép szint)",
      level: "kozep",
      levelLabel: "Középszint · B1",
      icon: "🌍",
      color: "#7c3aed",
      accent: "#8b5cf6",
      kirId: 4,
      examMinutes: 180,
      examPoints: 117,
      oral: true,
      requirementPdf: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/elo_id_nyelv_2024_e.pdf",
      requirementUrl: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/elo_id_nyelv_2024_e.pdf",
      folderUrl: SHARE + "IgAZB_FYptigSK4CkPyH5hUMAdgIFYT0P-eMyZI7UI15xvk?e=4F59Sl",
      tagline: "Olvasás, hallás, nyelvhelyesség, írás és beszéd B1 szinten.",
      description: "A 2024-es hivatalos középszintű (B1) követelmény alapján: 10 témakör, 5 készség, kidolgozott szóbeli témák és saját gyakorlófeladatok. A KIR angol tantárgyazonosítója 4 (ellenőrizve 2026-11-28); a targy=9 biológia, annak feladatait nem használjuk.",
      links: [
        { title: "2024-es követelmény (PDF)", url: "https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/elo_id_nyelv_2024_e.pdf" },
        { title: "KIR – angol nyelv (targy=4)", url: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=4" },
        { title: "NKP tankönyvek", url: NKP },
        { title: "SharePoint – angol", url: SHARE + "IgAZB_FYptigSK4CkPyH5hUMAdgIFYT0P-eMyZI7UI15xvk?e=4F59Sl" }
      ]
    }
  ];

  /* A meglévő, teljes kémia adatcsomag átadása az új rendszernek. */
  window.ERETTSEGI_DATA = window.ERETTSEGI_DATA || {};
  window.ERETTSEGI_DATA["kemia-emelt"] = {
    areas: window.KEMIA_AREAS || [],
    topics: window.KEMIA_TOPICS || [],
    content: window.KEMIA_CONTENT || {},
    sources: (window.KEMIA_SOURCES || []).slice(),
    exams: (window.KEMIA_EXAMS || []).slice(),
    oral: {
      enabled: true,
      groups: [
        { id: "kidolgozott", title: "Kidolgozott tételek" },
        { id: "diakok", title: "Diákok által összegyűjtött tételek" }
      ],
      topics: [
        { id: "kemia-oral-1", group: "kidolgozott", type: "A", title: "Atomszerkezet és periódusos rendszer", summary: "Az atom felépítése, izotópok, elektronszerkezet és a periódusos rendszer trendjei.", points: ["Atom alkotórészei, rendszám, tömegszám", "Izotópok és relatív atomtömeg", "Elektronszerkezet és periódusos hely", "Atom- és ionsugár, ionizációs energia"], source: "2024 követelmény (C) Vizsgaleírás: A) feladat – téma átfogó ismertetése)", topic: "atomszerkezet" },
        { id: "kemia-oral-2", group: "kidolgozott", type: "A", title: "Kémiai kötések és kristályrácsok", summary: "Ionos, kovalens és fémes kötés; másodrendű kötések; rácstípusok és tulajdonságok.", points: ["Kötéstípusok", "Elektronegativitás, polaritás", "Hidrogénkötés", "Rácstípus és tulajdonságok"], source: "2024 követelmény (C) Vizsgaleírás: A) feladat)", topic: "kemiai-kotesek" },
        { id: "kemia-oral-3", group: "kidolgozott", type: "A", title: "Anyagi halmazok, oldatok", summary: "Halmazállapotok, elegyek, oldatok és koncentráció.", points: ["Halmazállapot-változások", "Oldatok és koncentráció", "Kolloidok", "Gázelegyek"], source: "2024 követelmény (C) Vizsgaleírás: A) feladat)", topic: "anyagi-halmazok" },
        { id: "kemia-oral-4", group: "kidolgozott", type: "A", title: "Kémiai reakciók, egyenletek", summary: "Reakciók felírása, rendezése, redoxi és sav-bázis folyamatok.", points: ["Kémiai egyenlet", "Redoxireakciók", "Sav-bázis reakciók", "Reakciókinetika és egyensúly"], source: "2024 követelmény (C) Vizsgaleírás: A) feladat)", topic: "kemiai-valtozasok" },
        { id: "kemia-oral-5", group: "kidolgozott", type: "A", title: "Szervetlen kémia", summary: "Nemfémek, fémek, félfémek és vegyületeik tulajdonságai.", points: ["Halogének", "Oxigén és kén", "Nitrogén és foszfor", "Fémek és ötvözetek"], source: "2024 követelmény (C) Vizsgaleírás: A) feladat)", topic: "femek" },
        { id: "kemia-oral-6", group: "kidolgozott", type: "A", title: "Szerves kémia", summary: "Szénhidrogének, funkciós csoportok, polimerek és biomolekulák.", points: ["Alkánok, alkének, alkinek", "Alkoholok, aldehidek, ketonok", "Karbonsavak és észterek", "Zsírok, szénhidrátok, fehérjék"], source: "2024 követelmény (C) Vizsgaleírás: A) feladat)", topic: "szerves-alapok" },
        { id: "kemia-oral-7", group: "kidolgozott", type: "A", title: "Kémiai számítások", summary: "Anyagmennyiség, tömeg- és térfogatkapcsolatok, oldatok, gázok, energiamérleg.", points: ["Anyagmennyiség, mol", "Tömegszázalék és koncentráció", "Gáztörvények", "Termokémiai számítások"], source: "2024 követelmény (C) Vizsgaleírás: A) feladat)", topic: "anyagmennyiseg" },
        { id: "kemia-oral-8", group: "kidolgozott", type: "B", title: "Kísérletek és laborbiztonság", summary: "Minőségi kimutatások, mennyiségi meghatározások, balesetvédelem.", points: ["Kimutatási reakciók", "Titrálás", "Lángfestés", "Biztonságos munkavégzés"], source: "2024 követelmény (C) Vizsgaleírás: B) feladat – kísérleti feladat)", topic: "kemiai-valtozasok" }
      ]
    }
  };
})();
