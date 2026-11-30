/* Érettségi 2027 – többtárgyas, offline-first tanulótárs
   Statikus alkalmazás. Nincs build, nincs szerver, nincs hálózat. */
(function () {
  "use strict";

  var ROOT_KEY = "erettsegi2027.v1";
  var LEGACY_KEY = "kemia2027.v1";
  var DAY = 24 * 60 * 60 * 1000;
  var EXAM_MINUTES = 240;
  var EXAM_POINTS = 100;
  var INTERVALS = [0, 1, 2, 4, 8, 16];
  var SUBJECTS = Array.isArray(window.ERETTSEGI_SUBJECTS) ? window.ERETTSEGI_SUBJECTS : [];
  var ALL_DATA = window.ERETTSEGI_DATA || {};
  var VIZSGA = window.ERETTSEGI_MAGYAR_VIZSGA || null;
  var SORREND = window.ERETTSEGI_MAGYAR_SORREND || null;
  /* Hivatalos vizsgaidőpontok: egyetlen adatforrás, tantárgyazonosítónként. */
  var VIZSGAIDOPONTOK = window.ERETTSEGI_VIZSGAIDOPONTOK || {};
  var EXAM_SCHEDULE = VIZSGAIDOPONTOK.subjects || {};
  var EXAM_SOURCE = VIZSGAIDOPONTOK.meta || {};
  /* Történelem középszint: az időrendi térkép és a vizsgaelemzés az adatfájlban van. */
  function tortAdat() { var d = ALL_DATA[state.subject] || {}; return d.sorrend || null; }
  function tortRow(topicId) {
    var t = tortAdat();
    if (!t) return null;
    var all = t.temak.concat(t.kompetenciak);
    for (var i = 0; i < all.length; i++) if (all[i].id === topicId) return all[i];
    return null;
  }
  var SUBJECT_BY_ID = {};
  SUBJECTS.forEach(function (s) { SUBJECT_BY_ID[s.id] = s; });

  /* ---------- Központi haladás (Supabase) ----------
     A tananyag és a böngészés továbbra is bejelentkezés nélkül működik.
     A Sync csak akkor küld adatot, ha a felhasználó be van jelentkezve. */
  var Sync = window.ErettsegiSync || null;
  var LOCAL_IMPORT_KEY = "erettsegi2027.localimport.v1";
  var pendingImport = null;      /* bejelentkezéskor készült, még nem importált helyi másolat */
  var authBusy = false;
  var authMessage = "";
  var syncReady = false;         /* false: a központi betöltés még nem történt meg */
  var localDataLocked = false;   /* kijelentkezés után a helyi fájl jogosult adatát nem írjuk felül */

  /* ---------- Navigáció ----------
     EGYETLEN deklaratív forrás minden tantárgyhoz, minden nézethez (sidebar +
     mobil fiók ugyanaz a lista). A sorrend: Vezérlőpult, Tananyag, Szóbeli,
     tantárgyspecifikus pontok, Ismétlés tanulókártyákkal, Gyakorlás, Vizsgák,
     Lefedettség, Követelmények, Terv, Haladás, Források. */
  var NAV_BEFORE = [
    { key: "dashboard", label: "Vezérlőpult", ico: "chart" },
    { key: "tananyag", label: "Tananyag", ico: "book" },
    { key: "szobeli", label: "Szóbeli", ico: "spark", path: "szobeli", needsOral: true }
  ];
  /* Csak az aktív tantárgynak megfelelő pontok, a „Szóbeli” és az „Ismétlés” között. */
  var NAV_EXTRA_ITEMS = [
    { key: "modulok", label: "Modulok", ico: "book", subjects: ["angol-kozep"] },
    { key: "utvonal", label: "Prioritási útvonal", ico: "target", subjects: ["matematika-kozep"] },
    { key: "naplo", label: "Hibapló", ico: "wand", subjects: ["matematika-kozep"] },
    { key: "essze", label: "Esszégyakorlás", ico: "wand", subjects: ["tortenelem-kozep"] },
    { key: "magyarvizsga", label: "Vizsga és prioritások", ico: "target", path: "magyar-vizsga",
      subjects: ["magyar-kozep", "tortenelem-kozep"] },
    { key: "tanulokartyak", label: "Tanulókártyák", ico: "cards", subjects: ["bio-emelt"] }
  ];
  var NAV_AFTER = [
    { key: "ismetles", label: "Ismétlés tanulókártyákkal", ico: "cards", badge: true },
    { key: "gyakorlas", label: "Gyakorlás", ico: "target" },
    { key: "vizsgak", label: "Vizsgák", ico: "exam" },
    { key: "lefedettseg", label: "Lefedettség", ico: "list", needsCoverage: true },
    { key: "kovetelmenyek", label: "Követelmények", ico: "list" },
    { key: "terv", label: "Terv", ico: "calendar" },
    { key: "haladas", label: "Haladás", ico: "chart" },
    { key: "forrasok", label: "Források", ico: "folder" }
  ];

  function navItemAvailable(item, subjectId) {
    if (item.needsOral && !(subject() && subject().oral)) return false;
    if (item.needsCoverage && !Array.isArray((ALL_DATA[subjectId] || {}).coverage)) return false;
    if (item.key === "tanulokartyak" && !window.ERETTSEGI_BIO_TANULOKARTYAK) return false;
    if (item.subjects && item.subjects.indexOf(subjectId) < 0) return false;
    return true;
  }
  function navItems() {
    var sid = state.subject;
    var items = NAV_BEFORE.concat(NAV_EXTRA_ITEMS, NAV_AFTER);
    return items.filter(function (it) { return navItemAvailable(it, sid); });
  }
  function navKeys(subjectId) {
    var sid = subjectId || state.subject;
    var items = NAV_BEFORE.concat(NAV_EXTRA_ITEMS, NAV_AFTER);
    return items.filter(function (it) { return navItemAvailable(it, sid); }).map(function (it) { return it.key; });
  }
  function renderNav() {
    var root = $("#mainNav");
    if (!root) return;
    root.innerHTML = navItems().map(function (it) {
      var path = it.path || it.key;
      return '<a href="#/' + path + '" data-nav="' + it.key + '"><span class="nav-ico" data-ico="' + it.ico +
        '"></span>' + esc(it.label) + (it.badge ? ' <span class="nav-badge" id="dueBadge" hidden></span>' : "") + "</a>";
    }).join("");
    fillIcons(root);
    applyNav(location.hash.replace(/^#/, "") || "/");
  }
  function applyNav(path) {
    var onSubjectPicker = !hasSelection || !path || path === "/";
    var allowed = onSubjectPicker ? [] : navKeys(state.subject);
    $$("[data-nav]").forEach(function (a) {
      a.hidden = allowed.indexOf(a.getAttribute("data-nav")) < 0;
    });
  }
  function toggleMenu(force) {
    var open = typeof force === "boolean" ? force : !document.body.classList.contains("menu-open");
    document.body.classList.toggle("menu-open", open);
    var btn = $(".menu-btn");
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  /* ---------- Állapot ---------- */
  function defaultState(subjectId) {
    return {
      version: 2,
      subject: subjectId || "",
      activeTrack: "",
      theme: "auto",
      dailyNew: 15,
      weeklyHours: 6,
      reqDone: {},
      sectionsDone: {},
      cards: {},
      attempts: {},
      pretests: {},
      recallDone: {},
      /* Emelt biológia – külön tanulókártya-pakli haladása (saját kulcs, nem érinti a cards mezőt). */
      studyCards: {},
      lastPracticed: {},
      reviewPoints: {},
      examAttempts: [],
      planDone: {},
      activity: {},
      activeExam: null,
      lastTopic: null,
      /* Matematika középszint – diagnosztika, zárTK, hibapló */
      diagnostic: null,
      pathDone: {},
      pathGate: 0,
      errorLog: [],
      lastVisit: todayISO()
    };
  }

  function mergeState(target, src) {
    if (!src || typeof src !== "object") return target;
    Object.keys(target).forEach(function (k) {
      if (k === "subject" || src[k] === undefined) return;
      if (Array.isArray(target[k])) {
        if (Array.isArray(src[k])) target[k] = src[k];
      } else if (target[k] && typeof target[k] === "object") {
        if (src[k] && typeof src[k] === "object" && !Array.isArray(src[k])) target[k] = src[k];
      } else {
        target[k] = src[k];
      }
    });
    return target;
  }

  function normalizeState(s) {
    /* A vizsga dátuma nem felhasználói beállítás: kizárólag a hivatalos
       vizsgaidőpontokat tartalmazó adatfájlból származhat (lásd lent). */
    delete s.examDate;
    s.weeklyHours = Math.min(40, Math.max(1, Number(s.weeklyHours) || 6));
    s.dailyNew = Math.min(60, Math.max(0, Number(s.dailyNew) || 15));
    if (["auto", "light", "dark"].indexOf(s.theme) < 0) s.theme = "auto";
    /* Új haladási mezők – régi mentés importálásakor is legyenek jelen. */
    ["pretests", "recallDone", "studyCards", "lastPracticed", "reviewPoints", "pathDone"].forEach(function (k) {
      if (!s[k] || typeof s[k] !== "object" || Array.isArray(s[k])) s[k] = {};
    });
    if (!Array.isArray(s.errorLog)) s.errorLog = [];
    s.pathGate = Math.max(0, Number(s.pathGate) || 0);
    return s;
  }

  /* A történelem gerintré változtatott azonosítóinak kompatibilitási rétege.
     A régi kulcsokat nem töröljük: csak hozzáadjuk az újakat, így a korábban
     mentett haladás (beleértve a könyvjelzőket és a tervet) is megmarad. */
  function migrateMappedState(s, subjectId) {
    var d = ALL_DATA[subjectId || ""] || {};
    var a = d.aliases;
    if (!a || !s) return s;
    var tMap = a.topics || {}, secMap = a.sections || {}, cardMap = a.cards || {},
        pracMap = a.practice || {}, reqMap = a.req || {};
    function copyKey(bag, from, to) {
      if (!bag || bag[from] === undefined || bag[to] !== undefined) return;
      bag[to] = bag[from];
    }
    Object.keys(reqMap).forEach(function (k) { copyKey(s.reqDone, k, reqMap[k]); });
    Object.keys(cardMap).forEach(function (k) {
      copyKey(s.cards, k, cardMap[k]);
      copyKey(s.attempts, k, cardMap[k]);
    });
    Object.keys(pracMap).forEach(function (k) { copyKey(s.attempts, k, pracMap[k]); });
    Object.keys(tMap).forEach(function (oldId) {
      (tMap[oldId] || []).forEach(function (newId) {
        ["pretests", "recallDone", "lastPracticed", "reviewPoints"].forEach(function (bag) {
          copyKey(s[bag], oldId, newId);
        });
        var secs = s.sectionsDone && s.sectionsDone[oldId];
        if (Array.isArray(secs) && s.sectionsDone && !s.sectionsDone[newId]) {
          s.sectionsDone[newId] = secs.map(function (sid) {
            if (secMap[sid]) return secMap[sid];
            var mm = /md-(\d+)-(\d+)/.exec(sid);
            return mm ? ('t-ch-' + mm[1] + '-' + mm[2] + '-md') : sid;
          });
        }
        Object.keys(s.planDone || {}).forEach(function (k) {
          if (k.indexOf(oldId) >= 0) copyKey(s.planDone, k, k.split(oldId).join(newId));
        });
      });
    });
    return s;
  }

  function defaultRoot() {
    return { version: 2, activeSubject: "", theme: "auto", subjects: {} };
  }

  function loadRoot() {
    var root = defaultRoot();
    try {
      var raw = localStorage.getItem(ROOT_KEY);
      if (raw) {
        var r = JSON.parse(raw);
        if (r && typeof r === "object") {
          if (r.activeSubject) root.activeSubject = r.activeSubject;
          if (r.theme) root.theme = r.theme;
          if (r.subjects && typeof r.subjects === "object") root.subjects = r.subjects;
        }
      }
    } catch (e) { /* privát mód */ }

    /* A régi, kémia-only app haladásának átköltöltetése. */
    try {
      var legacy = localStorage.getItem(LEGACY_KEY);
      if (legacy && !root.subjects["kemia-emelt"]) root.subjects["kemia-emelt"] = JSON.parse(legacy);
    } catch (e2) { /* ignore */ }
    if (!SUBJECT_BY_ID[root.activeSubject]) root.activeSubject = "";
    return root;
  }

  var rootState = loadRoot();
  var hasSelection = !!rootState.activeSubject;
  var state = normalizeState(mergeState(defaultState(rootState.activeSubject || (SUBJECTS[0] && SUBJECTS[0].id)), rootState.subjects[rootState.activeSubject]));
  migrateMappedState(state, state.subject);
  state.theme = rootState.theme || state.theme;
  var suppressSave = false;

  function subject() { return SUBJECT_BY_ID[state.subject] || SUBJECTS[0] || { display: "Érettségi 2027", levelLabel: "", examMinutes: 240, examPoints: 100 }; }
  function isEmelt() { return subject().level === "emelt"; }
  function appTitle(page) { return page ? page + " – " + subject().display : subject().display + " – Érettségi 2027"; }

  function save() {
    if (suppressSave) return;
    try {
      rootState.theme = state.theme;
      /* Tantárgyválasztás nélkül nem rögzítünk aktív tantárgyat: a puszta
         belépés vagy frissítés nem változtatja meg a választatlan állapotot. */
      if (hasSelection) {
        rootState.activeSubject = state.subject;
        var snap = {};
        Object.keys(state).forEach(function (k) { if (k !== "subject") snap[k] = state[k]; });
        rootState.subjects[state.subject] = snap;
      } else {
        rootState.activeSubject = "";
      }
      if (!localDataLocked) localStorage.setItem(ROOT_KEY, JSON.stringify(rootState));
    } catch (e) { /* privát mód */ }

    /* Ugyanaz a save() horog, mint a helyi mentésnél: bejelentkezve minden
       fontos tanulási művelet után ütemezzük a központi mentést is. */
    if (Sync && syncReady && hasSelection && Sync.getSession()) {
      try {
        var snap = {};
        Object.keys(state).forEach(function (k) { snap[k] = deepClone(state[k]); });
        snap.lastStudiedAt = new Date().toISOString();
        Sync.queueProgress(state.subject, snap, Sync.getBase(state.subject));
      } catch (e) { /* a szinkron hiba nem akadályozza a helyi mentést */ }
    }
  }

  function deepClone(v) {
    if (v === null || typeof v !== "object") return v;
    try { return JSON.parse(JSON.stringify(v)); } catch (e) { return v; }
  }

  /* Egy-egy tanulási esemény külön, append-only rekordként is rögzítődik,
     hogy az eredmények időbeli alakulása ne vesszen el a pillanatkép miatt. */
  function syncEvent(kind, itemId, topicId, payload) {
    if (!Sync || !Sync.getSession()) return;
    try {
      Sync.queueEvent({
        kind: kind,
        subjectId: state.subject,
        topicId: topicId || "",
        itemId: itemId || "",
        payload: payload || {},
        occurredAt: new Date().toISOString()
      });
    } catch (e) { /* offline: a várólista localStorage-ban marad */ }
  }

  function selectSubject(id) {
    if (!SUBJECT_BY_ID[id]) return false;
    save();
    var next = normalizeState(mergeState(defaultState(id), rootState.subjects[id]));
    migrateMappedState(next, id);
    next.subject = id;
    next.theme = state.theme;
    state = next;
    hasSelection = true;
    /* Azonnali frissítés: nem várjuk meg a következő renderRoute()-t. */
    updateActiveSubjectChip();
    EXAM_MINUTES = subject().examMinutes || 240;
    EXAM_POINTS = subject().examPoints || 100;
    refreshSubjectData();
    renderNav();
    planCache = null;
    save();
    /* Tantárgyváltáskor a szóbeli mód-/témacsatorna szűrő nem maradhat más
       tantárgyhoz kötve (pl. ?mode=kidolgozott a magyar tételekből). */
    var oralHash = location.hash || "";
    if (oralHash.indexOf("/szobeli") === 0) {
      if (oralHash !== "#/szobeli") location.hash = "#/szobeli";
      else renderRoute();
    }
    return true;
  }

  /* ---------- Segédeszközök ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function todayISO() { var d = new Date(); return iso(d); }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parseISO(s) {
    var p = String(s || "").split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function startOfWeek(d) {
    var x = startOfDay(d);
    var wd = (x.getDay() + 6) % 7;
    return addDays(x, -wd);
  }
  function daysBetween(a, b) { return Math.round((startOfDay(b) - startOfDay(a)) / DAY); }
  function daysUntil(dateStr) { return daysBetween(new Date(), parseISO(dateStr)); }

  /* ---------- Hivatalos vizsgaidőpontok, visszaszámláló ----------
     A dátumok kizárólag az app/data/exam-schedule.js fájlból jönnek.
     Hiányzó vagy nem ellenőrizhető időpont esetén nem becslünk. */
  function examInfo(id) { return EXAM_SCHEDULE[id || state.subject] || null; }
  function examStart(id) {
    var e = examInfo(id);
    if (!e || !e.start) return null;
    var ms = Date.parse(e.start);
    return isNaN(ms) ? null : ms;
  }
  function examDateString(id) { var e = examInfo(id); return e && e.date ? e.date : ""; }
  function examWhenText(id) {
    var start = examStart(id);
    if (start === null) return "Nincs ellenőrzött vizsgaidőpont";
    try {
      return new Intl.DateTimeFormat("hu-HU", {
        timeZone: EXAM_SOURCE.timeZone || "Europe/Budapest",
        year: "numeric", month: "long", day: "numeric",
        hour: "2-digit", minute: "2-digit", hour12: false
      }).format(new Date(start)) + " (Europe/Budapest)";
    } catch (e) {
      var info = examInfo(id);
      return (info ? info.date + ". " + info.time : "") + " (Europe/Budapest)";
    }
  }
  function examCountdown(id, now) {
    var start = examStart(id);
    if (start === null) return { status: "unknown" };
    var t = typeof now === "number" ? now : Date.now();
    var diff = start - t;
    if (diff <= 0) {
      var s = SUBJECT_BY_ID[id || state.subject] || {};
      var minutes = Number(s.examMinutes) || 240;
      return { status: (t >= start + minutes * 60000) ? "done" : "started" };
    }
    return {
      status: "running", totalMs: diff,
      days: Math.floor(diff / DAY),
      hours: Math.floor(diff / 3600000) % 24,
      minutes: Math.floor(diff / 60000) % 60,
      seconds: Math.floor(diff / 1000) % 60
    };
  }
  function examCountdownText(id, now) {
    var c = examCountdown(id, now);
    if (c.status === "unknown") return "Nem ellenőrzött vizsgaidőpont";
    if (c.status === "started") return "A vizsga elkezdődött";
    if (c.status === "done") return "A vizsga lezajlott";
    return c.days + " nap " + pad(c.hours) + ":" + pad(c.minutes) + ":" + pad(c.seconds);
  }
  function examDaysLeft(id) {
    var c = examCountdown(id);
    return c.status === "running" ? c.days : 0;
  }
  function fmtDate(d, opts) {
    try { return d.toLocaleDateString("hu-HU", opts || { year: "numeric", month: "long", day: "numeric" }); }
    catch (e) { return iso(d); }
  }
  function fmtShort(d) { return fmtDate(d, { month: "short", day: "numeric" }); }
  function fmtRange(a, b) { return fmtShort(a) + " – " + fmtShort(b); }
  function fmtMinutes(m) {
    m = Math.round(Number(m) || 0);
    if (m < 60) return m + " perc";
    var h = Math.floor(m / 60), r = m % 60;
    return h + " óra" + (r ? " " + r + " perc" : "");
  }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function pct(part, whole) { return whole > 0 ? Math.round((part / whole) * 100) : 0; }
  function sum(arr) { return arr.reduce(function (a, b) { return a + b; }, 0); }
  function avg(arr) { return arr.length ? sum(arr) / arr.length : 0; }

  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  }
  function stripTags(s) { return String(s == null ? "" : s).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(); }
  function readingMinutes(text) {
    var words = stripTags(text).split(/\s+/).filter(function (w) { return /[A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű0-9]/.test(w); }).length;
    return Math.max(1, Math.round(words / 180));
  }
  function fold(s) {
    s = String(s == null ? "" : s);
    try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) { /* régi böngésző */ }
    return s.toLowerCase();
  }

  /* Kémiai jelölés elfogadó normalizálása: H₂O = H2O = H 2 O; SO₄²⁻ = SO4^2- = SO42−. */
  var SUBMAP = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
  var SUPMAP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "-", "⁼": "=" };
  function chemNorm(s) {
    s = String(s == null ? "" : s);
    try { s = s.normalize("NFKC"); } catch (e) { /* régi böngésző */ }
    s = s.replace(/[₀-₉]/g, function (c) { return SUBMAP[c] || c; });
    s = s.replace(/[⁰-⁹⁺⁻⁼]/g, function (c) { return SUPMAP[c] || c; });
    s = s.replace(/[→⇢⟶↔⇌⇄⇆]/g, "->").replace(/[·∙×‧]/g, "*");
    s = s.replace(/[\u00a0\u2009\u202f\u2060]/g, " ");
    s = s.replace(/\s+/g, " ").trim();
    return fold(s);
  }
  function chemLoose(s) {
    return chemNorm(s).replace(/[^a-z0-9+\-*/.]/g, "");
  }
  function sameChemAnswer(user, expected) {
    if (!String(expected || "").trim()) return false;
    var a = chemNorm(user), b = chemNorm(expected);
    if (a === b) return true;
    return chemLoose(user) === chemLoose(expected) && chemLoose(user).length > 0;
  }
  /* Számok elfogadása: 6,022·10²³ / 6.022e23 / 6 022 000 ... / −3,5 / 35,5% */
  function parseNumLoose(raw) {
    var s = String(raw == null ? "" : raw);
    try { s = s.normalize("NFKC"); } catch (e) { /* ignore */ }
    s = s.replace(/[₀-₉]/g, function (c) { return SUBMAP[c] || c; });
    s = s.replace(/[⁰-⁹⁺⁻⁼]/g, function (c) { return SUPMAP[c] || c; });
    s = s.replace(/[\u2212\u2013\u2014]/g, "-").replace(/[\u00a0\u2009\u202f\u2060]/g, " ");
    s = s.replace(/^\s*([+\-]?)\s*/, "$1");
    var m = s.match(/^([+\-]?)\s*(\d+(?:[ .]\d{3})*(?:[.,]\d+)?|\d*[.,]\d+)\s*(?:[*x×]\s*10\s*\^?\s*([+\-]?\d+)|[eE]\s*([+\-]?\d+))?/);
    if (!m) return NaN;
    var mant = m[2].replace(/\s/g, "");
    mant = mant.indexOf(",") >= 0 && mant.indexOf(".") >= 0
      ? (mant.lastIndexOf(",") > mant.lastIndexOf(".") ? mant.replace(/\./g, "").replace(",", ".") : mant.replace(/,/g, ""))
      : mant.replace(",", ".");
    var exp = m[3] || m[4] || "0";
    var v = Number(mant) * Math.pow(10, Number(exp));
    return m[1] === "-" ? -v : v;
  }
  function excerpt(text, q, len) {
    text = stripTags(text);
    len = len || 170;
    if (!q) return text.length > len ? text.slice(0, len) + "…" : text;
    var nt = fold(text), nq = fold(q);
    var i = nt.indexOf(nq);
    if (i < 0) return text.length > len ? text.slice(0, len) + "…" : text;
    var start = Math.max(0, i - 55);
    var out = text.slice(start, start + len);
    return (start > 0 ? "…" : "") + out + (start + len < text.length ? "…" : "");
  }
  function fileUrl(path) {
    if (!path) return "#";
    var value = String(path);
    if (/^(?:https?:)?\/\//i.test(value) || /^data:/i.test(value)) return value;
    /* Minden belső erőforrás az app könyvtárán belül van; GitHub Pages
       projektútvonalról is működik, nem függ helyi fájlútvonalaktól. */
    return "./" + value.replace(/^\.\//, "").split("/").map(encodeURIComponent).join("/");
  }
  function examGradeBands() {
    var max = EXAM_POINTS || 100;
    var cut = function (f) { return Math.round(max * f); };
    return [
      ["0–" + (cut(0.4) - 1), "elégtelen", "badge-red"],
      [cut(0.4) + "–" + (cut(0.6) - 1), "elégséges", "badge-amber"],
      [cut(0.6) + "–" + (cut(0.8) - 1), "közepes", "badge-outline"],
      [cut(0.8) + "–" + (cut(0.9) - 1), "jó", "badge-brand"],
      [cut(0.9) + "–" + max, "jeles", "badge-green"]
    ];
  }

  function youtubeUrl(q, playlist) {
    var value = String(q || "");
    if (playlist && /^[A-Za-z0-9_-]{11}$/.test(value)) {
      return "https://www.youtube.com/watch?v=" + encodeURIComponent(value) + "&list=" + encodeURIComponent(playlist);
    }
    if (/^[A-Za-z0-9_-]{11}$/.test(value)) return "https://www.youtube.com/watch?v=" + encodeURIComponent(value);
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(value || subject().name + " érettségi");
  }
  function parseQuery(str) {
    var out = {};
    String(str || "").split("&").forEach(function (pair) {
      if (!pair) return;
      var i = pair.indexOf("=");
      var k = i < 0 ? pair : pair.slice(0, i);
      var v = i < 0 ? "" : pair.slice(i + 1);
      try { out[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, " ")); }
      catch (e) { out[k] = v; }
    });
    return out;
  }
  function queryString(obj) {
    var parts = [];
    Object.keys(obj || {}).forEach(function (k) {
      if (obj[k] === "" || obj[k] == null) return;
      parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(obj[k]));
    });
    return parts.length ? "?" + parts.join("&") : "";
  }

  /* ---------- Adatok ---------- */
  var ALL_TOPICS = [], ALL_AREAS = [], TOPICS = [], AREAS = [], TRACKS = [], CONTENT = {}, SOURCES = [], EXAMS = [], ORAL = { enabled: false, topics: [] };
  var AREA_BY_ID = {}, TOPIC_BY_ID = {}, CARDS = [], PRACTICE = [], CARD_BY_ID = {};
  var ALL_EXPERIMENTS = Array.isArray(window.ERETTSEGI_EXPERIMENTS) ? window.ERETTSEGI_EXPERIMENTS.slice() : [];
  var EXPERIMENTS = [];
  var PLAYLISTS = Array.isArray(window.ERETTSEGI_PLAYLISTS) ? window.ERETTSEGI_PLAYLISTS.slice() : [];

  function refreshSubjectData() {
    var d = ALL_DATA[state.subject] || ALL_DATA["kemia-emelt"] || {};
    ALL_TOPICS = Array.isArray(d.topics) ? d.topics.slice() : [];
    ALL_AREAS = Array.isArray(d.areas) ? d.areas.slice() : [];
    CONTENT = Object.assign({}, d.content || {});
    /* A kidolgozottságot a ténylegesen betöltött tananyag alapján állapítjuk meg,
       nem a curriculum.js címkéje alapján. */
    ALL_TOPICS.forEach(function (t) {
      var c = CONTENT[t.id];
      t.hasContent = !!(c && c.sections && c.sections.length);
      if (t.hasContent && c.meta && c.meta.estimatedMinutes && !t.minutes) t.minutes = c.meta.estimatedMinutes;
    });
    SOURCES = Array.isArray(d.sources) ? d.sources.slice() : [];
    EXAMS = Array.isArray(d.exams) ? d.exams.slice() : [];
    ORAL = d.oral || { enabled: false, topics: [] };

    AREA_BY_ID = {};
    ALL_AREAS.forEach(function (a) { AREA_BY_ID[a.id] = a; });
    TOPIC_BY_ID = {};
    ALL_TOPICS.forEach(function (t) { TOPIC_BY_ID[t.id] = t; });

    /* Történelem: a régi témakör-URL-k és haladási kulcsok is megnyithatók.
       Az átírási térkép az adatfájlban van; az azonosítók nem tűnnek el. */
    var legacy = d.aliases && d.aliases.topics;
    if (legacy) {
      Object.keys(legacy).forEach(function (oldId) {
        var arr = legacy[oldId] || [];
        var target = arr.length ? TOPIC_BY_ID[arr[0]] : null;
        if (target && !TOPIC_BY_ID[oldId]) TOPIC_BY_ID[oldId] = target;
        if (target && !CONTENT[oldId]) CONTENT[oldId] = CONTENT[target.id];
      });
    }

    /* Magyar nyelv és irodalom: a két tanulási terület külön is választható. */
    TRACKS = [];
    (subject().tracks || []).forEach(function (id) { if (AREA_BY_ID[id]) TRACKS.push(AREA_BY_ID[id]); });
    if (state.activeTrack && !TRACKS.some(function (t) { return t.id === state.activeTrack; })) state.activeTrack = "";

    var only = state.activeTrack;
    TOPICS = ALL_TOPICS.filter(function (t) { return !only || t.area === only; });
    AREAS = ALL_AREAS.filter(function (a) { return !only || a.id === only; });

    EXAMS.sort(function (a, b) {
      if (a.year !== b.year) return b.year - a.year;
      return (a.session === "tavasz" ? 1 : 0) - (b.session === "tavasz" ? 1 : 0);
    });
    CARDS = allCards();
    PRACTICE = allPractice();
    CARD_BY_ID = {};
    CARDS.forEach(function (c) { CARD_BY_ID[c.id] = c; });
    EXPERIMENTS = state.subject === "kemia-emelt" ? ALL_EXPERIMENTS : [];
  }

  EXAM_MINUTES = subject().examMinutes || 240;
  EXAM_POINTS = subject().examPoints || 100;
  refreshSubjectData();

  /* Tanulási terület váltása (jelenleg a magyar nyelv és irodalom két ága). */
  function trackById(id) {
    for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].id === id) return TRACKS[i];
    return null;
  }
  function trackTitle(id) { var t = trackById(id); return t ? (t.short || t.title) : "Mindkettő"; }
  function trackCount(id) { return ALL_TOPICS.filter(function (t) { return t.area === id; }).length; }

  /* Kémia területszűrők – a vezérlőpultról és a tananyagból is elérhetők. */
  function areaChipBar(activeArea) {
    if (!AREAS.length) return "";
    var html = '<div class="chips area-chips">' +
      '<a class="chip ' + (!activeArea ? "active" : "") + '" href="#/tananyag">Összes</a>' +
      AREAS.map(function (a) {
        return '<a class="chip ' + (activeArea === a.id ? "active" : "") + '" href="#/tananyag?area=' + encodeURIComponent(a.id) + '">' +
          esc(a.icon || "•") + " " + esc(a.title) + "</a>";
      }).join("");
    if (EXPERIMENTS.length) {
      html += '<a class="chip chip-experiments" href="#/kiserletek">🧪 Kísérletek <span class="chip-count">' + EXPERIMENTS.length + "</span></a>";
    }
    return html + "</div>";
  }

  function trackButtons() {
    if (!TRACKS.length) return "";
    var active = state.activeTrack || "";
    return '<div class="chips track-chips" role="group" aria-label="Tanulási terület szűrő">' +
      '<button type="button" class="chip ' + (!active ? "active" : "") + '" data-track="" aria-pressed="' + (!active) + '">' +
      "📚 Mindkettő / Összes</button>" +
      TRACKS.map(function (t) {
        var on = active === t.id;
        return '<button type="button" class="chip ' + (on ? "active" : "") + '" data-track="' + esc(t.id) +
          '" aria-pressed="' + on + '">' + esc(t.icon || "•") + " " + esc(t.short || t.title) +
          ' <span class="chip-count">' + trackCount(t.id) + "</span></button>";
      }).join("") + "</div>";
  }

  function trackBar() {
    if (!TRACKS.length) return "";
    return '<div class="track-bar"><span class="tiny muted">Tanulási terület:</span>' + trackButtons() + "</div>";
  }

  function setActiveTrack(id) {
    id = id || "";
    if (id && !trackById(id)) id = "";
    if (state.activeTrack === id) return;
    state.activeTrack = id;
    planCache = null;
    save();
    refreshSubjectData();
    toast(id ? trackTitle(id) + " kiválasztva – most csak ezt tanulod." : "Mindkét terület kiválasztva.");
    var hash = location.hash || "";
    if (hash.indexOf("#/tananyag") === 0) {
      // Egyetlen állapotforrás: az URL nem tartalmazhat külön területparamétert.
      var cleanHash = hash.split("?")[0];
      try { history.replaceState(null, "", location.pathname + location.search + cleanHash); } catch (e) { location.hash = cleanHash; }
      renderRoute();
    } else if (hash === "#/dashboard") {
      renderRoute();
    } else {
      location.hash = "#/dashboard";
    }
  }

  function areaOf(topic) { return AREA_BY_ID[topic.area] || { title: topic.area, color: "#0f766e", icon: "⚛" }; }
  function contentFor(id) {
    var c = CONTENT[id];
    if (!c) return null;
    return {
      intro: c.intro || "",
      meta: c.meta || {},
      blocks: c.blocks || null,
      mateking: c.mateking || [],
      sections: c.sections || [],
      examTips: c.examTips || [],
      keyTerms: c.keyTerms || [],
      flashcards: c.flashcards || [],
      experiments: c.experiments || [],
      practice: c.practice || [],
      pretest: c.pretest || [],
      recall: c.recall || []
    };
  }
  function contentTopics() { return TOPICS.filter(function (t) { return !!contentFor(t.id); }); }
  function allCards() {
    var out = [];
    TOPICS.forEach(function (t) {
      var c = contentFor(t.id);
      if (!c) return;
      c.flashcards.forEach(function (card) {
        out.push({ id: card.id, q: card.q, a: card.a, topicId: t.id, topicTitle: t.title });
      });
    });
    return out;
  }
  function allPractice() {
    var out = [];
    TOPICS.forEach(function (t) {
      var c = contentFor(t.id);
      if (!c) return;
      c.practice.forEach(function (p) {
        out.push(Object.assign({}, p, { topicId: t.id, topicTitle: t.title }));
      });
    });
    return out;
  }
  function examTitle(e) {
    return e.year + ". " + (e.session === "tavasz" ? "tavaszi" : "őszi") + " " + subject().levelLabel.toLowerCase();
  }
  function sourceTopicLabel(src) {
    if (!src.topic) return "Általános";
    var t = TOPIC_BY_ID[src.topic];
    if (t) return t.title;
    var a = AREA_BY_ID[src.topic];
    if (a) return a.title;
    var map = { kiserletek: "Kísérletek", szervetlen: "Szervetlen kémia", "szerves-alapok": "Szerves kémia" };
    return map[src.topic] || src.topic;
  }

  /* ---------- Követelmények ---------- */
  function reqItems(topic) {
    return (topic.req || []).map(function (text, i) {
      var emelt = text.charAt(0) === "!";
      return { index: i, text: emelt ? text.slice(1) : text, emelt: emelt };
    });
  }
  function reqKey(topicId, i) { return topicId + "#" + i; }
  function isReqDone(topicId, i) { return !!(state.reqDone[reqKey(topicId, i)]); }
  function reqDoneCount(topic) {
    return reqItems(topic).filter(function (r) { return isReqDone(topic.id, r.index); }).length;
  }
  function reqCoverage(topicId) {
    var t = TOPIC_BY_ID[topicId];
    if (!t) return 0;
    var items = reqItems(t);
    return items.length ? pct(reqDoneCount(t), items.length) : 0;
  }

  /* ---------- Osztályzat, tanulási állapot ---------- */
  function gradeFor(points) {
    var max = EXAM_POINTS || 100;
    var p = clamp((Number(points) || 0) / max * 100, 0, 100);
    if (p < 40) return { name: "elégtelen", cls: "badge-red" };
    if (p < 60) return { name: "elégséges", cls: "badge-amber" };
    if (p < 80) return { name: "közepes", cls: "badge-outline" };
    if (p < 90) return { name: "jó", cls: "badge-brand" };
    return { name: "jeles", cls: "badge-green" };
  }
  function masteryLabel(v) {
    if (v >= 75) return { name: "Biztos", cls: "badge-green" };
    if (v >= 50) return { name: "Gyakorlott", cls: "badge-brand" };
    if (v >= 25) return { name: "Haladó", cls: "badge-amber" };
    return { name: "Kezdő", cls: "badge-outline" };
  }
  function sectionDoneCount(topicId) {
    var arr = state.sectionsDone[topicId];
    return Array.isArray(arr) ? arr.length : 0;
  }
  function sectionIsDone(topicId, sectionId) {
    var arr = state.sectionsDone[topicId];
    return Array.isArray(arr) && arr.indexOf(sectionId) >= 0;
  }
  function practiceStats(topicId) {
    var right = 0, wrong = 0;
    PRACTICE.forEach(function (p) {
      if (topicId && p.topicId !== topicId) return;
      var a = state.attempts[p.id];
      if (!a) return;
      right += Number(a.right) || 0;
      wrong += Number(a.wrong) || 0;
    });
    return { right: right, wrong: wrong, total: right + wrong, acc: right + wrong ? pct(right, right + wrong) : 0 };
  }
  function cardRetention(topicId) {
    var list = CARDS.filter(function (c) { return !topicId || c.topicId === topicId; });
    if (!list.length) return 0;
    var vals = list.map(function (c) {
      var s = state.cards[c.id];
      if (!s || !s.seen) return 0;
      return Math.min(1, (Number(s.box) || 0) / 3);
    });
    return Math.round(avg(vals) * 100);
  }
  function topicMastery(topic) {
    var c = contentFor(topic.id);
    if (c) {
      var theory = c.sections.length ? pct(sectionDoneCount(topic.id), c.sections.length) : 0;
      var cards = cardRetention(topic.id);
      var pr = practiceStats(topic.id);
      return Math.round(theory * 0.45 + cards * 0.25 + pr.acc * 0.30);
    }
    return reqCoverage(topic.id);
  }
  function overallMastery() {
    if (!TOPICS.length) return 0;
    var totalW = sum(TOPICS.map(function (t) { return t.weight || 1; }));
    var v = sum(TOPICS.map(function (t) { return topicMastery(t) * (t.weight || 1); }));
    return Math.round(v / totalW);
  }
  function areaMastery(areaId) {
    var list = TOPICS.filter(function (t) { return t.area === areaId; });
    if (!list.length) return 0;
    var tw = sum(list.map(function (t) { return t.weight || 1; }));
    return Math.round(sum(list.map(function (t) { return topicMastery(t) * (t.weight || 1); })) / tw);
  }
  function cardDue(cardId) {
    var s = state.cards[cardId];
    if (!s || !s.seen) return false;
    return !s.due || s.due <= todayISO();
  }
  function dueCount(topicId) {
    return CARDS.filter(function (c) {
      if (topicId && c.topicId !== topicId) return false;
      return cardDue(c.id);
    }).length;
  }
  function newCardCount(topicId) {
    return CARDS.filter(function (c) {
      if (topicId && c.topicId !== topicId) return false;
      var s = state.cards[c.id];
      return !s || !s.seen;
    }).length;
  }
  function bumpActivity(n) {
    var d = todayISO();
    state.activity[d] = (Number(state.activity[d]) || 0) + (n || 1);
  }
  function streak() {
    var n = 0;
    var d = new Date();
    if (!state.activity[todayISO()]) d = addDays(d, -1);
    for (var i = 0; i < 400; i++) {
      if (state.activity[iso(d)]) { n++; d = addDays(d, -1); } else break;
    }
    return n;
  }

  /* ---------- Terv ---------- */
  var planCache = null;
  function buildPlan() {
    var examDate = examDateString();
    var key = examDate + "|" + state.weeklyHours;
    if (planCache && planCache.key === key) return planCache;

    var exam = examDate ? parseISO(examDate) : null;
    if (!exam || isNaN(exam.getTime())) {
      /* Nincs hivatalos időpont – nem tételezünk fel dátumot. */
      planCache = { key: key, exam: null, weeks: [], totalWeeks: 0,
        learnWeeks: 0, reviewWeeks: 0, current: 0 };
      return planCache;
    }
    var first = startOfWeek(new Date());
    var examWeek = startOfWeek(exam);
    var totalWeeks = clamp(Math.round(daysBetween(first, examWeek) / 7) + 1, 1, 120);
    var reviewWeeks = clamp(Math.floor(totalWeeks / 6), 1, 3);
    if (totalWeeks <= 3) reviewWeeks = 0;
    var learnWeeks = Math.max(1, totalWeeks - reviewWeeks);
    var perWeek = Math.ceil(TOPICS.length / learnWeeks);
    var weeks = [];
    var ti = 0;

    for (var w = 0; w < totalWeeks; w++) {
      var start = addDays(first, w * 7);
      var items = [];
      if (w < learnWeeks) {
        for (var k = 0; k < perWeek && ti < TOPICS.length; k++, ti++) {
          var t = TOPICS[ti];
          items.push({
            key: "w" + w + "-t-" + t.id, type: "tanulás", title: t.title,
            topicId: t.id, minutes: t.minutes || 60, link: "#/tananyag/" + t.id
          });
          items.push({
            key: "w" + w + "-p-" + t.id, type: "gyakorlás", title: t.title + " – feladatok",
            topicId: t.id, minutes: 25, link: "#/gyakorlas?topic=" + encodeURIComponent(t.id) + "&start=1"
          });
        }
        if (w > 0) items.push({
          key: "w" + w + "-rev", type: "ismétlés", title: "Előző heti kártyák és hibák",
          minutes: 30, link: "#/ismetles"
        });
        if (w >= 3 && w % 2 === 1 && EXAMS.length) {
          var ex = EXAMS[(w * 5) % EXAMS.length];
          items.push({
            key: "w" + w + "-exam", type: "vizsga", title: examTitle(ex) + " – időzített",
            minutes: EXAM_MINUTES, link: "#/vizsga/" + ex.id
          });
        }
      } else {
        items.push({
          key: "w" + w + "-weak", type: "ismétlés", title: "Gyenge témák célzott átismétlése",
          minutes: 90, link: "#/haladas"
        });
        items.push({
          key: "w" + w + "-cards", type: "ismétlés", title: "Összes kártya átfutása",
          minutes: 45, link: "#/ismetles"
        });
        if (EXAMS.length) {
          var ex2 = EXAMS[(w * 3) % EXAMS.length];
          items.push({
            key: "w" + w + "-exam2", type: "vizsga", title: examTitle(ex2) + " – teljes feladatsor",
            minutes: EXAM_MINUTES, link: "#/vizsga/" + ex2.id
          });
          var ex3 = EXAMS[(w * 3 + 7) % EXAMS.length];
          items.push({
            key: "w" + w + "-exam3", type: "vizsga", title: examTitle(ex3) + " – megoldással",
            minutes: 120, link: "#/vizsga/" + ex3.id
          });
        }
      }
      weeks.push({ index: w, start: start, end: addDays(start, 6), items: items });
    }

    var cur = clamp(Math.floor(daysBetween(first, startOfDay(new Date())) / 7), 0, totalWeeks - 1);
    planCache = {
      key: key, exam: exam, first: first, weeks: weeks, totalWeeks: totalWeeks,
      learnWeeks: learnWeeks, reviewWeeks: reviewWeeks, current: cur
    };
    return planCache;
  }
  function planItemDone(key) { return !!state.planDone[key]; }
  function planWeekDone(week) {
    return week.items.filter(function (i) { return planItemDone(i.key); }).length;
  }
  function planMinuteTotal() {
    return sum(buildPlan().weeks.map(function (w) { return sum(w.items.map(function (i) { return i.minutes || 0; })); }));
  }

  /* ---------- Ikonok ---------- */
  var ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    cards: '<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
    exam: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h6M9 16h6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    folder: '<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v6H4V6h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flame: '<path d="M12 3s5 5 5 9a5 5 0 0 1-10 0c0-2 1-4 2-5 0 0 0 3 2 3s1-4 1-7z"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2 6"/><path d="M20 4v7h-7"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    upload: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M5 3h14"/>',
    print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 17h12v4H6z"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 15h10l1-15"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    spark: '<path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    wand: '<path d="m4 20 10-10"/><path d="m14 4 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/><path d="m19 11 .7 1.3L21 13l-1.3.7L19 15l-.7-1.3L17 13l1.3-.7z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
  };
  function icon(name, size) {
    var p = ICONS[name] || ICONS.info;
    var s = size || 18;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
  }
  function fillIcons(root) {
    $$("[data-ico]", root || document).forEach(function (el) {
      el.innerHTML = icon(el.getAttribute("data-ico"), Number(el.getAttribute("data-size")) || 18);
    });
  }

  /* ---------- Közös HTML-darabok ---------- */
  function progress(v, cls) {
    v = clamp(Math.round(v), 0, 100);
    return '<div class="progress ' + (cls || "") + '" role="progressbar" aria-valuenow="' + v + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + v + '%"></span></div>';
  }
  function ring(v, size) {
    v = clamp(Math.round(v), 0, 100);
    size = size || 92;
    var r = (size - 12) / 2;
    var c = 2 * Math.PI * r;
    var off = c * (1 - v / 100);
    var mid = size / 2;
    return '<span class="ring" style="width:' + size + "px;height:" + size + 'px">' +
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + " " + size + '">' +
      '<circle cx="' + mid + '" cy="' + mid + '" r="' + r + '" fill="none" stroke="var(--bg-2)" stroke-width="9"/>' +
      '<circle cx="' + mid + '" cy="' + mid + '" r="' + r + '" fill="none" stroke="var(--brand-2)" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
      '</svg><span class="ring-label">' + v + "%</span></span>";
  }
  function statCard(label, value, sub) {
    return '<div class="card stat"><div class="stat-label">' + esc(label) + '</div><div class="stat-value">' + value + "</div>" +
      (sub ? '<div class="stat-sub">' + sub + "</div>" : "") + "</div>";
  }
  function pageHead(eyebrow, title, sub) {
    return '<div class="page-head">' + (eyebrow ? '<div class="eyebrow">' + eyebrow + "</div>" : "") +
      '<h1 class="page-title">' + title + "</h1>" + (sub ? '<p class="page-sub">' + sub + "</p>" : "") + "</div>";
  }
  function emptyState(ico, title, text, action) {
    return '<div class="card empty"><div class="empty-ico">' + ico + "</div><h3>" + esc(title) + "</h3><p>" + text + "</p>" + (action || "") + "</div>";
  }
  function badge(text, cls) { return '<span class="badge ' + (cls || "") + '">' + text + "</span>"; }
  function areaStyle(topic) { return 'style="--area-color:' + esc(areaOf(topic).color || "#0f766e") + '"'; }

  /* ---------- Téma, toast, chrome ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2400);
  }
  function resolvedDark() {
    if (state.theme === "dark") return true;
    if (state.theme === "light") return false;
    try { return window.matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) { return false; }
  }
  function applyTheme() {
    var dark = resolvedDark();
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    $$("[data-theme-icon]").forEach(function (el) { el.textContent = dark ? "☀" : "☾"; });
    $$("[data-theme-label]").forEach(function (el) { el.textContent = dark ? "Világos" : "Sötét"; });
  }
  function toggleTheme() {
    state.theme = resolvedDark() ? "light" : "dark";
    save();
    applyTheme();
  }
  function updateCountdown() {
    var mini = $("#countdownMini");
    if (!mini) return;
    if (!hasSelection) {
      mini.innerHTML = "<strong>—</strong>Válassz tantárgyat a visszaszámláláshoz";
      return;
    }
    var c = examCountdown(state.subject);
    if (c.status === "unknown") {
      mini.innerHTML = "<strong>—</strong>Nincs ellenőrzött vizsgaidőpont";
      return;
    }
    if (c.status !== "running") {
      mini.innerHTML = "<strong>" + examCountdownText(state.subject) + "</strong>" +
        esc(examWhenText(state.subject));
      return;
    }
    mini.innerHTML = "<strong>" + examCountdownText(state.subject) + "</strong>" +
      "a " + esc(subject().name.toLowerCase()) + " írásbeli vizsgáig · " + esc(examWhenText(state.subject));
  }
  /* A felső sáv tantárgyjelzője kizárólag az aktuális alkalmazásállapotból
     olvas: választás nélkül vagy érvénytelen azonosítónál rejtve marad,
     így nem jeleníthet meg régi vagy hibás tantárgynevet. */
  function updateActiveSubjectChip() {
    var chip = $("#activeSubjectChip");
    if (!chip) return;
    var current = hasSelection ? SUBJECT_BY_ID[state.subject] : null;
    if (!current) {
      if (!chip.hidden) chip.hidden = true;
      chip.textContent = "";
      chip.removeAttribute("title");
      chip.removeAttribute("aria-label");
      return;
    }
    var label = current.display || current.name || "";
    if (chip.hidden) chip.hidden = false;
    if (chip.textContent !== label) chip.textContent = label;
    var accessible = "Aktív tantárgy: " + label;
    chip.title = accessible;
    chip.setAttribute("aria-label", accessible);
  }

  function updateChrome() {
    updateActiveSubjectChip();
    updateCountdown();
    var due = dueCount();
    var b = $("#dueBadge");
    if (b) {
      if (due > 0) { b.hidden = false; b.textContent = due > 99 ? "99+" : String(due); }
      else { b.hidden = true; }
    }
    var ts = $("#trackSelect");
    if (ts) {
      ts.hidden = !TRACKS.length;
      if (TRACKS.length) {
        var opts = '<option value="">Mindkettő</option>' + TRACKS.map(function (t) {
          return '<option value="' + esc(t.id) + '">' + esc(t.icon || "•") + " " + esc(t.short || t.title) + "</option>";
        }).join("");
        if (ts.innerHTML !== opts) ts.innerHTML = opts;
        ts.value = state.activeTrack || "";
      }
    }
  }

  /* ---------- Router ---------- */
  var routeCleanup = null;
  var lastPath = null;
  function setCleanup(fn) { routeCleanup = fn; }
  function runCleanup() {
    if (routeCleanup) {
      try { routeCleanup(); } catch (e) { /* ignore */ }
      routeCleanup = null;
    }
  }
  function navKeyFor(path) {
    if (path === "/" || path === "") return "home";
    if (path === "/dashboard") return "dashboard";
    if (path.indexOf("/szobeli") === 0) return "szobeli";
    if (path.indexOf("/modulok") === 0) return "modulok";
    if (path.indexOf("/utvonal") === 0) return "utvonal";
    if (path.indexOf("/lefedettseg") === 0) return "lefedettseg";
    if (path.indexOf("/naplo") === 0) return "naplo";
    if (path.indexOf("/extras") === 0 || path.indexOf("/diagnozis") === 0) return "utvonal";
    if (path.indexOf("/tananyag") === 0 || path.indexOf("/kiserletek") === 0 ||
        path.indexOf("/eloteszt") === 0 || path.indexOf("/visszahivo") === 0) return "tananyag";
    if (path.indexOf("/essze") === 0) return "essze";
    if (path.indexOf("/kovetelmenyek") === 0) return "kovetelmenyek";
    if (path.indexOf("/ismetles") === 0) return "ismetles";
    if (path.indexOf("/tanulokartyak") === 0) return "tanulokartyak";
    if (path.indexOf("/gyakorlas") === 0) return "gyakorlas";
    if (path.indexOf("/magyar-vizsga") === 0 || path.indexOf("/tort-vizsga") === 0) return "magyarvizsga";
    if (path.indexOf("/vizsga") === 0) return "vizsgak";
    if (path.indexOf("/terv") === 0) return "terv";
    if (path.indexOf("/haladas") === 0) return "haladas";
    if (path.indexOf("/forrasok") === 0) return "forrasok";
    return "";
  }
  function setActiveNav(key) {
    $$("[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === key);
      if (a.getAttribute("data-nav") === key) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }
  function renderRoute() {
    var hash = location.hash.replace(/^#/, "") || "/";
    var qi = hash.indexOf("?");
    var path = qi >= 0 ? hash.slice(0, qi) : hash;
    var query = parseQuery(qi >= 0 ? hash.slice(qi + 1) : "");
    var seg = path.split("/").filter(Boolean);
    var samePath = path === lastPath;

    /* Közvetlen belső oldalra lépés választott tantárgy nélkül: nincs
       hová rendelni az oldalt, ezért a tantárgyválasztóra térünk vissza. */
    if (path !== "/" && !hasSelection) {
      lastPath = "/";
      location.hash = "#/";
      return;
    }
    lastPath = path;

    runCleanup();
    applyNav(path);
    setActiveNav(navKeyFor(path));
    $("#view").setAttribute("tabindex", "-1");

    try {
      if (!seg.length) {
        viewHome();
        document.title = "Tantárgyak – Érettségi 2027";
      }
      else if (seg[0] === "dashboard") {
        if (!hasSelection) { location.hash = "#/"; return; }
        viewDashboard(query); document.title = appTitle("Vezérlőpult");
      }
      else if (seg[0] === "szobeli") {
        if (!hasSelection) { location.hash = "#/"; return; }
        viewOral(query); document.title = appTitle("Szóbeli tételek");
      }
      else if (seg[0] === "modulok") { viewModules(query); document.title = appTitle("Modulok és tanulási utvonalak"); }
      else if (seg[0] === "utvonal") { $("#view").innerHTML = viewPath(query); document.title = appTitle("Prioritási útvonal"); }
      else if (seg[0] === "lefedettseg") { $("#view").innerHTML = viewCoverage(query); document.title = appTitle("Lefedettségi mátrix"); }
      else if (seg[0] === "naplo") { $("#view").innerHTML = viewErrorLog(query); document.title = appTitle("Hibapló"); }
      else if (seg[0] === "extras") { $("#view").innerHTML = viewExtras(); document.title = appTitle("Középszinten túlmutató"); }
      else if (seg[0] === "diagnozis") { $("#view").innerHTML = viewDiagnostic(query); document.title = appTitle("Diagnosztika és terv"); }
      else if (seg[0] === "tananyag" && seg[1]) { viewTopic(decodeURIComponent(seg[1]), query); }
      else if (seg[0] === "tananyag") { viewTananyag(query); document.title = appTitle("Tananyag"); }
      else if (seg[0] === "eloteszt") { viewPretest(query); document.title = appTitle("Diagnosztikus előteszt"); }
      else if (seg[0] === "visszahivo") { viewRecall(query); document.title = appTitle("Visszahívás"); }
      else if (seg[0] === "kiserletek") { viewExperiments(query); document.title = appTitle("Kísérletek"); }
      else if (seg[0] === "essze") { viewEssay(query); document.title = appTitle("Esszégyakorlás"); }
      else if (seg[0] === "kovetelmenyek") { viewRequirements(query); document.title = appTitle("Követelmények"); }
      else if (seg[0] === "ismetles") { viewFlashcards(query); document.title = appTitle("Ismétlés"); }
      else if (seg[0] === "tanulokartyak") { viewStudyCards(query); document.title = appTitle("Tanulókártyák"); }
      else if (seg[0] === "gyakorlas") { viewPractice(query); document.title = appTitle("Gyakorlás"); }
      else if (seg[0] === "vizsgak") { viewExams(query); document.title = appTitle("Vizsgák"); }
      else if (seg[0] === "magyar-vizsga" || seg[0] === "tort-vizsga") {
        var vizsgaHtml = (state.subject === "tortenelem-kozep" && tortAdat())
          ? viewTortVizsga(query) : viewMagyarVizsga(query);
        $("#view").innerHTML = vizsgaHtml;
        document.title = appTitle("Vizsga és prioritások");
      }
      else if (seg[0] === "vizsga" && seg[1]) { viewExamRunner(decodeURIComponent(seg[1]), query); }
      else if (seg[0] === "terv") { viewPlan(query); document.title = appTitle("Terv"); }
      else if (seg[0] === "haladas") { viewProgress(query); document.title = appTitle("Haladás"); }
      else if (seg[0] === "forrasok") { viewSources(query); document.title = appTitle("Források"); }
      else if (seg[0] === "kereses") { viewSearch(query); document.title = appTitle("Keresés"); }
      else { viewNotFound(path); document.title = "Nem található – Érettségi 2027"; }
    } catch (err) {
      $("#view").innerHTML = emptyState("⚠", "Hiba történt", "Az oldal betöltése közben hiba lépett fel: <code>" + esc(err.message) + "</code>", '<a class="btn btn-ghost" href="#/dashboard">Vissza a vezérlőpultra</a>');
      if (window.console && console.error) console.error(err);
    }

    if (!samePath) {
      try { window.scrollTo(0, 0); } catch (e) { /* ignore */ }
    }
    updateChrome();
    applyTheme();
  }

  /* ---------- Nézetek: főoldal és tantárgyválasztás ---------- */
  function subjectStats(id) {
    var s = mergeState(defaultState(id), rootState.subjects[id]);
    var req = Object.keys(s.reqDone || {}).length;
    var cards = Object.keys(s.cards || {}).length;
    var attempts = Object.keys(s.attempts || {}).length;
    var exams = (s.examAttempts || []).length;
    var topics = ((ALL_DATA[id] || {}).topics || []).length;
    return { req: req, cards: cards, attempts: attempts, exams: exams, topics: topics };
  }

  function subjectCard(s) {
    var st = subjectStats(s.id);
    var active = s.id === state.subject && hasSelection;
    return '<article class="subject-card" style="--subject-color:' + esc(s.color || "#0f766e") + ';--subject-accent:' + esc(s.accent || s.color || "#14b8a6") + '">' +
      '<div class="subject-card-top"><span class="subject-icon">' + esc(s.icon) + "</span>" +
      '<span class="subject-level">' + esc(s.levelLabel) + "</span></div>" +
      '<h2>' + esc(s.name) + "</h2>" +
      '<p class="subject-tagline">' + esc(s.tagline) + "</p>" +
      '<div class="subject-meta"><span>' + st.topics + " témakör</span><span>" + st.req + " követelmény</span><span>" + st.cards + " kártya</span></div>" +
      '<div class="subject-actions">' +
      '<button type="button" class="btn btn-primary btn-block" data-select-subject="' + esc(s.id) + '">' +
      (active ? "Belépés a vezérlőpultba" : "Tanulás megkezdése") + ' ' + icon("arrow", 16) + "</button>" +
      '<a class="btn btn-ghost btn-block" href="' + esc(s.requirementUrl) + '" target="_blank" rel="noopener noreferrer">Hivatalos követelmény ' + icon("external", 14) + "</a>" +
      "</div></article>";
  }

  function viewHome() {
    var view = $("#view");
    var cards = SUBJECTS.map(subjectCard).join("");
    var html = '<section class="hero home-hero">' +
      '<div><div class="eyebrow">' + icon("spark", 14) + " 2027-es érettségi felkészítés</div>" +
      '<h1 class="hero-title">Válaszd ki, <em>mit tanulsz</em> ma.</h1>' +
      '<p class="hero-meta">Hét tantárgy, kilenc szintlátó modul. Minden anyag a 2024-es hivatalos követelményekre épül, offline is elérhető, és a haladás tantárgyanként külön tárolódik.</p>' +
      '<div class="hero-actions"><a class="btn btn-primary btn-lg" href="#/dashboard">' + icon("chart", 17) + " Vezérlőpult</a>" +
      '<a class="btn btn-ghost btn-lg" href="#/forrasok">' + icon("folder", 17) + " Források</a></div></div>" +
      '<div class="hero-visual"><div class="hero-days">' + SUBJECTS.length + "<small>tantárgy</small></div>" +
      '<div class="hero-date">' + SUBJECTS.map(function (s) { return esc(s.display); }).join(" · ") + '</div></div></section>';

    html += '<div class="subject-grid mt-2">' + cards + "</div>";

    html += '<div class="card card-pad mt-3"><div class="spread"><div><h2 class="mt-0" style="font-size:18px">Ellenőrzött források</h2>' +
      '<p class="small muted" style="margin:0">A tananyagot és a feladatokat a hivatalos követelményekből, a KIR nyilvános feladataiból és iskolai/iskolakönyvtári anyagokból állítottuk össze.</p></div>' +
      badge("Offline-first", "badge-green") + "</div>" +
      '<div class="chips mt-2">' +
      '<a class="chip" href="https://www.oktatas.hu/pub_bin/dload/kozoktatas/erettsegi/vizsgakovetelmenyek2024/" target="_blank" rel="noopener noreferrer">2024-es követelmények</a>' +
      '<a class="chip" href="https://kir.oktatas.hu/erettsegi.utmutato.index" target="_blank" rel="noopener noreferrer">KIR érettségi</a>' +
      '<a class="chip" href="https://www.nkp.hu/okostankonyvek?is_sni=false&amp;other=true&amp;serie_a=true&amp;serie_b=true" target="_blank" rel="noopener noreferrer">NKP tankönyvek</a>' +
      '<a class="chip" href="https://azkonyveles.sharepoint.com/:f:/s/iroda/IgAVttPHLc1iS4sPlyjbgxH0Aeo7YtjyZxiGTyvGCpuEX8Q?e=nMHQlD" target="_blank" rel="noopener noreferrer">SharePoint mappák</a>' +
      "</div></div>";

    view.innerHTML = html;
  }

  /* ---------- Nézetek: szóbeli tételek ---------- */
  function oralBodyHtml(body) {
    var lines = String(body || "").split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean);
    var out = [], list = [];
    function flushList() {
      if (list.length) { out.push("<ul>" + list.join("") + "</ul>"); list = []; }
    }
    lines.forEach(function (line) {
      if (/^[-•]\s*/.test(line)) list.push("<li>" + esc(line.replace(/^[-•]\s*/, "")) + "</li>");
      else { flushList(); out.push("<p>" + esc(line) + "</p>"); }
    });
    flushList();
    return out.join("");
  }

  function oralImagesHtml(images) {
    if (!Array.isArray(images) || !images.length) return "";
    var figures = images.map(function (im) {
      var raw = String((im && (im.path || im.src)) || "");
      if (!raw) return "";
      var src = /^data:image\/(?:png|jpe?g|gif|webp);base64,/i.test(raw) ? raw : fileUrl(raw);
      var caption = String((im && im.caption) || "");
      return '<figure class="oral-image"><a href="' + esc(src) + '" target="_blank" rel="noopener noreferrer">' +
        '<img src="' + esc(src) + '" alt="' + esc(caption || "Tétel ábrája") + '" loading="lazy"></a>' +
        (caption ? '<figcaption class="tiny muted">' + esc(caption) + "</figcaption>" : "") + "</figure>";
    }).filter(Boolean);
    return figures.length ? '<div class="oral-images">' + figures.join("") + "</div>" : "";
  }

  function actualOralHtml(query) {
    var d = state.subject === "bio-emelt" ? window.ERETTSEGI_BIO_ORAL : null;
    if (!d || !Array.isArray(d.topics)) return "";

    var q = String((query && query.q) || "").trim();
    var qLower = q.toLocaleLowerCase("hu");
    var date = String((query && query.date) || "");
    var type = String((query && query.type) || "");
    var topic = String((query && query.topic) || "");
    var dates = Array.isArray(d.dates) ? d.dates : [];
    var entries = [];

    d.topics.forEach(function (t) {
      (Array.isArray(t.occurrences) ? t.occurrences : []).forEach(function (o) {
        entries.push({ topic: t, occ: o });
      });
    });

    var filtered = entries.filter(function (e) {
      if (date && e.occ.date !== date) return false;
      if (type && e.occ.type !== type) return false;
      if (topic && String(e.topic.number) !== topic) return false;
      if (!qLower) return true;
      var captions = (Array.isArray(e.occ.images) ? e.occ.images : [])
        .map(function (im) { return (im && im.caption) || ""; }).join(" ");
      return [e.topic.title, e.occ.date, e.occ.seq, e.occ.type, e.occ.body, captions]
        .join(" ").toLocaleLowerCase("hu").indexOf(qLower) >= 0;
    });

    function oralHref(extra) {
      var next = { q: q, date: date, type: type, topic: topic };
      Object.keys(extra || {}).forEach(function (k) { next[k] = extra[k]; });
      return "#/szobeli" + queryString(next);
    }

    var dateChips = ['<a class="chip ' + (!date ? "active" : "") + '" href="' + esc(oralHref({ date: "" })) + '">Minden dátum</a>']
      .concat(dates.map(function (x) {
        return '<a class="chip ' + (date === x ? "active" : "") + '" href="' + esc(oralHref({ date: x })) + '">' + esc(x) + "</a>";
      })).join("");
    var typeChips = ["A", "B"].map(function (x) {
      return '<a class="chip ' + (type === x ? "active" : "") + '" href="' + esc(oralHref({ type: type === x ? "" : x })) + '">' + x + " tétel</a>";
    }).join("");
    var topicOptions = ['<option value="">Összes témakör (' + d.topics.length + ")</option>"]
      .concat(d.topics.slice().sort(function (a, b) { return a.number - b.number; }).map(function (t) {
        return '<option value="' + esc(t.number) + '"' + (topic === String(t.number) ? " selected" : "") + ">" +
          esc(t.number + ". " + t.title) + "</option>";
      })).join("");

    var html = '<section class="oral-actual mt-3">' +
      '<div class="card card-pad">' +
      '<div class="spread"><div><h2 class="mt-0" style="font-size:18px">Diákok által összegyűjtött valós tételek</h2>' +
      '<p class="small muted" style="margin:0">' + esc(d.note || "") + "</p></div>" +
      badge(d.occurrenceCount + " előfordulás", "badge-green") + "</div>" +
      '<div class="oral-actual-stats mt-2">' +
      statCard("Témakör", d.topics.length + "<small> db</small>", "a diákgyűjteményben") +
      statCard("Vizsgadátum", dates.length + "<small> db</small>", "2026-os vizsgák") +
      statCard("Találat", filtered.length + "<small> db</small>", "a jelenlegi szűrőre") +
      "</div>" +
      '<div class="oral-filter mt-2"><div class="chips">' + dateChips + '</div><div class="chips">' + typeChips + "</div>" +
      '<div class="oral-filter-row"><select id="oralTopicFilter" class="track-select" aria-label="Témakör szűrése">' + topicOptions + "</select>" +
      '<form class="search" id="oralSearch" role="search"><span class="search-ico">' + icon("search", 17) +
      '</span><input type="search" name="q" placeholder="Kérdés keresése" aria-label="Kérdés keresése" value="' + esc(q) + '"></form></div></div>' +
      "</div>";

    html += '<div class="oral-list mt-2">';
    if (!filtered.length) {
      html += emptyState("🔎", "Nincs találat", "Másik dátumot, témakört vagy keresőszót próbálj.",
        '<a class="btn btn-ghost" href="#/szobeli">Összes tétel</a>');
    } else {
      filtered.forEach(function (e, i) {
        var o = e.occ;
        html += '<details class="oral-card">' +
          '<summary><span class="oral-num">' + (i + 1) + "</span><span><b>" + esc(e.topic.number + ". " + e.topic.title) + "</b>" +
          '<span class="oral-meta tiny muted" style="display:block;margin-top:2px">' + esc(o.date) + " · " + esc(o.seq) + " · " + esc(o.type) + " tétel</span></span>" +
          icon("chevron", 17) + "</summary>" +
          '<div class="oral-body">' + oralBodyHtml(o.body) + oralImagesHtml(o.images) +
          '<p class="tiny muted"><b>Forrás:</b> diákok gyűjteménye – ' + esc(o.date) + "</p></div></details>";
      });
    }
    html += "</div></section>";
    return html;
  }

  /* Kémia szóbeli: két csoport (kidolgozott / diákok által összegyűjtött),
     A/B/C típusjelöléssel. A C csoport a meglévő kísérletadatokat CSAK olvassa. */
  function oralTypeBadge(type) {
    var map = { A: ["badge-brand", "A"], B: ["badge-amber", "B"], C: ["badge-purple", "C"] };
    var v = map[type];
    return v ? '<span class="badge ' + v[0] + '" title="' + (type === "A" ? "kifejtős feladat" : type === "B" ? "kísérleti feladat" : "problémamegoldó feladat / korábbi C-tétel gyűjtemény") + '">' + v[1] + "</span>" : "";
  }

  function viewChemOral(query) {
    var view = $("#view");
    var L = window.ERETTSEGI_LVLUP || {};
    var coll = L.aCollection || {};
    var groups = Array.isArray(coll.groups) ? coll.groups : [];
    var aCount = groups.reduce(function (a, g) { return a + ((g.items || []).length); }, 0);
    var developed = (ORAL.topics || []).filter(function (o) { return o.group === "kidolgozott" || !o.group; });
    var expCount = EXPERIMENTS.length;
    var type = ["A", "B", "C"].indexOf(String(query.type || "")) >= 0 ? query.type : "";
    var q = String(query.q || "").trim();
    var qLower = q.toLocaleLowerCase("hu");
    function match(text) { return !qLower || String(text || "").toLocaleLowerCase("hu").indexOf(qLower) >= 0; }
    function oralHref(extra) {
      var next = { type: type, q: q };
      Object.keys(extra || {}).forEach(function (k) { next[k] = extra[k]; });
      return "#/szobeli" + queryString(next);
    }

    var html = pageHead("Szóbeli", "Kémia szóbeli tételei",
      "A tételek két csoportban: a tananyaghoz kapcsolt kidolgozott témakörök és a korábbi vizsgákon előfordult, diákok által összegyűjtött A-tételek. Minden tétel A/B/C típusjelölést kap.");

    html += '<div class="stat-grid">' +
      statCard("Kidolgozott tételek", developed.length + "<small> db</small>", "témakör + tananyagkapcsolat") +
      statCard("Gyűjtött A-tételek", aCount + "<small> db</small>", "lvlUP gyűjtemény") +
      statCard("C tételek", expCount + "<small> db</small>", "meglévő kísérletleírás") +
      statCard("Szóbeli idő", "20 perc", "a 2024-es vizsgaleírás szerint") + "</div>";

    html += '<div class="chips mt-2">' +
      ['<a class="chip ' + (!type ? "active" : "") + '" href="' + esc(oralHref({ type: "" })) + '">Mind</a>'].concat(["A", "B", "C"].map(function (x) {
        return '<a class="chip ' + (type === x ? "active" : "") + '" href="' + esc(oralHref({ type: type === x ? "" : x })) + '">' + x + " tétel</a>";
      })).join("") + "</div>";
    html += '<form class="search mt-2" role="search" style="width:min(380px,100%)"><span class="search-ico">' + icon("search", 16) +
      '</span><input type="search" name="q" value="' + esc(q) + '" placeholder="Keresés a tételek között" aria-label="Keresés a tételek között"></form>';

    /* A/B/C jelölés forrása: 2024 követelmény, C) Vizsgaleírás, 4242–4244. sor. */
    html += '<div class="card card-pad mt-2 oral-guide"><h3 class="mt-0" style="font-size:16px">A, B és C feladat</h3>' +
      '<div class="type-legend">' +
      '<span class="type-legend-item">' + oralTypeBadge("A") + ' <b>A</b> – téma vagy témakör átfogó ismertetése</span>' +
      '<span class="type-legend-item">' + oralTypeBadge("B") + ' <b>B</b> – kísérlet végrehajtása és értelmezése</span>' +
      '<span class="type-legend-item">' + oralTypeBadge("C") + ' <b>C</b> – problémamegoldó feladat; az alkalmazás korábbi C-tétel kísérletgyűjteménye itt jelenik meg</span>' +
      "</div>" +
      '<p class="tiny muted" style="margin:8px 0 0">Forrás: 2024-es követelmény, C) Vizsgaleírás (hivatalos PDF a Források oldalon). ' +
      "A 2024-es leírás szerint a kísérleti feladat a B), a problémamegoldás a C) feladat; a projekt kísérletgyűjteménye a korábbi C-tétel gyakorlóanyag, ezért szerepel C jelöléssel. A kísérletek adatait és videóit ez a nézet nem módosítja.</p></div>";

    /* 1) Kidolgozott tételek */
    var developedHtml = "";
    developed.forEach(function (o) {
      if (type && o.type !== type) return;
      if (!match([o.title, o.summary, (o.points || []).join(" ")].join(" "))) return;
      var href = o.topic ? "#/tananyag/" + encodeURIComponent(o.topic) : "#/tananyag";
      developedHtml += '<details class="oral-card"><summary><span class="oral-num">' + oralTypeBadge(o.type) + "</span><span><b>" + esc(o.title) + "</b>" +
        (o.summary ? '<span class="tiny muted" style="display:block;margin-top:2px">' + esc(o.summary) + "</span>" : "") + "</span>" + icon("chevron", 17) + "</summary>" +
        '<div class="oral-body">' + (o.points && o.points.length ? '<h4>Szempontok</h4><ul class="prose">' + o.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" : "") +
        (o.source ? '<p class="tiny muted"><b>Forrás:</b> ' + esc(o.source) + "</p>" : "") +
        '<div class="row"><a class="btn btn-soft btn-sm" href="' + href + '">Kapcsolódó tananyag</a>' +
        '<a class="btn btn-ghost btn-sm" href="#/ismetles?start=1">Kártyázás</a></div></div></details>';
    });
    html += '<h2 class="mt-3" id="kidolgozott">1. Kidolgozott tételek</h2>' +
      (developedHtml ? '<div class="oral-list mt-1">' + developedHtml + "</div>" : '<p class="small muted">A jelenlegi szűrésre nincs kidolgozott tétel.</p>');

    /* 2) Diákok által összegyűjtött tételek – lvlUP A-gyűjtemény */
    if (!type || type === "A") {
      html += '<h2 class="mt-3" id="diakok">2. Diákok által összegyűjtött tételek</h2>' +
        '<div class="card card-pad"><div class="spread"><div><h3 class="mt-0" style="font-size:17px">' + esc(coll.title || "A-tétel gyűjtemény") + "</h3>" +
        '<p class="small muted" style="margin:0">Forrás: <b>' + esc(L.authors || "") + '</b> – <a href="' + esc(coll.pdfUrl || L.sourcePage || "#") + '" target="_blank" rel="noopener">eredeti PDF megnyitása</a> · ' + esc(L.sourcePage || "") + "</p></div>" +
        badge("A típus", "badge-brand") + "</div>" +
        '<p class="small mt-2">' + esc(coll.note || "") + "</p>" +
        '<p class="tiny muted">A tételek címei a gyűjteményből származnak; a kidolgozás nem került átvételre. A megfelelő tananyagleckék a „Kidolgozott tételek” és a Tananyag menüben érhetők el.</p></div>';
      groups.forEach(function (g) {
        var items = (g.items || []).filter(function (it) { return match(g.title + " " + it.n + " " + it.title); });
        if (!items.length) return;
        html += '<h4 class="mt-3">' + esc(g.title) + ' <span class="tiny muted">' + items.length + " tétel</span></h4>" +
          '<div class="oral-collected">' + items.map(function (it) {
            return '<div class="oral-collected-item">' + oralTypeBadge("A") + '<span class="mono tiny">' + String(it.n).padStart(3, "0") + "</span><span>" + esc(it.title) + "</span></div>";
          }).join("") + "</div>";
      });
    }

    /* 3) C tételek – meglévő kísérletek, csak olvasható megjelenítés. */
    if (!type || type === "C") {
      var exps = EXPERIMENTS.filter(function (e) { return match([e.title, e.reason, e.concepts].join(" ")); });
      html += '<h2 class="mt-3" id="c-tetelek">3. C tételek – kísérletek</h2>' +
        '<div class="card card-pad"><div class="spread"><div><h3 class="mt-0" style="font-size:17px">Kísérletgyűjtemény</h3>' +
        '<p class="small muted" style="margin:0">' + exps.length + " kísérlet a meglévő adatok alapján. A leírások, videók és hivatkozások változatlanok.</p></div>" +
        '<a class="btn btn-primary btn-sm" href="#/kiserletek">Kísérletek megnyitása ' + icon("arrow", 14) + "</a></div>" +
        (exps.length ? '<div class="oral-collected mt-2">' + exps.map(function (e) {
          return '<div class="oral-collected-item">' + oralTypeBadge("C") + '<span class="mono tiny">' + String(e.number).padStart(2, "0") + "</span><span>" + esc(e.title) + "</span></div>";
        }).join("") + "</div>" : '<p class="small muted mt-2">A keresésre nincs kísérlet.</p>') + "</div>";
    }

    /* Tanulási segédanyagok – külön a tétellistától. */
    var aids = (L.resources || []).filter(function (r) {
      return match([r.title, r.summary, (r.topics || []).join(" ")].join(" "));
    });
    if (aids.length) {
      html += '<h2 class="mt-3" id="segedanyagok">Tanulási segédanyagok <span class="tiny muted">(nem tételek)</span></h2>' +
        '<div class="grid grid-2 mt-1">' + aids.map(function (r) {
          var links = (r.topics || []).slice(0, 4).map(function (id) {
            var t = TOPIC_BY_ID[id];
            return t ? '<a class="chip" href="#/tananyag/' + encodeURIComponent(id) + '">' + esc(t.title) + "</a>" : "";
          }).filter(Boolean).join("");
          return '<div class="card card-pad"><div class="spread"><h3 class="mt-0" style="font-size:16px">' + esc(r.title) + "</h3>" + badge("Segédanyag", "badge-outline") + "</div>" +
            '<p class="small muted">' + esc(r.summary) + "</p>" +
            '<p class="tiny muted">Forrás: <a href="' + esc(r.url) + '" target="_blank" rel="noopener">lvlUP – eredeti PDF</a> · ' + esc(L.authors || "") + "</p>" +
            '<div class="chips">' + links + "</div></div>";
        }).join("") + "</div>";
    }

    html += '<div class="todo-note mt-3"><b>Forrás és felhasználás:</b> a gyűjtött A-tételek címei és a segédanyagok leírása a <a href="' + esc(L.sourcePage || "https://lvlmeup.hu/letoltesek/") + '" target="_blank" rel="noopener">lvlUP letölthető anyagai</a> alapján készült saját összefoglaló. A teljes PDF-ket a szolgáltató ÁSZF-e miatt nem tartalmazza az alkalmazás; az eredeti dokumentumok az „eredeti PDF megnyitása” linkeken érhetők el.</div>';
    view.innerHTML = html;
    var sf = $("form[role=search]", view);
    if (sf) sf.addEventListener("submit", function (e) {
      e.preventDefault();
      location.hash = "#/szobeli" + queryString({ type: type, q: (this.q && this.q.value || "").trim() });
    });
  }

  function viewOral(query) {
    var view = $("#view");
    if (state.subject === "kemia-emelt") { viewChemOral(query); document.title = appTitle("Szóbeli tételek"); return; }
    var s = subject();
    /* A magyar kidolgozott tételek globális adat CSAK a magyar tantárgynál használható. */
    var isHungarian = state.subject === "magyar-kozep";
    var KID = isHungarian ? (window.ERETTSEGI_KIDOLGOZOTT || null) : null;
    var requestedMode = (query.mode === "kidolgozott" || query.mode === "vazlat") ? query.mode : "";
    var mode = (isHungarian && KID) ? (requestedMode || "kidolgozott") : "vazlat";
    var allOral = Array.isArray(ORAL.topics) ? ORAL.topics : [];
    var kidPool = [].concat(Array.isArray(KID && KID.irodalom) ? KID.irodalom : [],
                            Array.isArray(KID && KID.nyelvtan) ? KID.nyelvtan : []);
    /* Régi/átvett ?mode=kidolgozott nem választhat ki másik tantárgy adatait. */
    var pool = (isHungarian && mode === "kidolgozott" && kidPool.length) ? kidPool : allOral;
    /* Magyar: a nyelvtani és az irodalmi tételsor külön is szűrhető. */
    var topics = pool.filter(function (o) {
      if (!TRACKS.length || !state.activeTrack) return true;
      return !o.area || o.area === state.activeTrack;
    });
    var actual = state.subject === "bio-emelt" ? window.ERETTSEGI_BIO_ORAL : null;

    var oralIntro;
    if (KID && mode === "kidolgozott") {
      oralIntro = "A megadott helyi forrásdokumentumok teljes tételkidolgozásai: 20 irodalmi és 18 nyelvtani tétel. Ezek nem hivatalos tételszövegek; a vizsgán a 2024-es követelmény és a kiadott feladat az irányadó. A Tételvázlatok gomb alatt a rövid, vizsgára hangolt feleletvázlatok találhatók.";
    } else if (isHungarian) {
      oralIntro = "Rövid tételvázlatok: 20 irodalmi tétel a hivatalos 10/1/2/1/1/2/2/1 arányban és 6 nyelvtani tétel. A teljes, forrásból származó kidolgozások a Kidolgozott tételek gomb alatt érhetők el.";
    } else if (state.subject === "tortenelem-kozep") {
      oralIntro = "25 kidolgozott tétel, szó szerint importálva a megadott DOCX-ből. A hivatalos követelmény 20–22 tételt ír elő, és évente legalább 20%-os módosítást: ez a gyűjtemény nem a hivatalos 2027-es tételsor.";
    } else if (state.subject === "bio-emelt") {
      oralIntro = "A hivatalos 2024-es tételkeret mellett itt találod a diákok által összegyűjtött, vizsgadátumhoz kötött tényleges biológia tételeket is.";
    } else if (TRACKS.length) {
      oralIntro = "A tételsor ágai a felső sávban vagy a vezérlőpulton külön is kiválaszthatók.";
    } else {
      oralIntro = "A tételek bővíthető keretként szolgálnak: a konkrét tételszövegek megérkezése után itt egészülnek ki.";
    }
    var html = pageHead("Szóbeli", s.name + " szóbeli tételei",
      s.oral ? oralIntro : "A matematikának nincs szóbeli vizsgája, ezért itt nincsenek tételek.");

    if (!s.oral) {
      html += emptyState("∑", "Nincs szóbeli vizsga", "A matematika érettséginek csak írásbeli része van.", '<a class="btn btn-ghost" href="#/dashboard">Vezérlőpult</a>');
      view.innerHTML = html;
      return;
    }

    html += '<div class="stat-grid">' +
      statCard("Tételcsoport", topics.length + "<small> db</small>", s.levelLabel) +
      statCard("Szóbeli idő", (s.kirId === null ? "15 perc" : s.level === "emelt" ? "20 perc" : "15 perc") + "", "a hivatalos vizsgaleírás szerint") +
      statCard(actual ? "Gyűjtött tétel" : "Állapot", actual ? actual.occurrenceCount + "<small> db</small>" : "Bővíthető", actual ? "2026-os vizsgákról" : "új tételek hozzáadhatók") +
      statCard("Forrás", icon("folder", 18), (isHungarian && mode === "kidolgozott") ? "helyi kidolgozások" : actual ? "2024 + diákgyűjtemény" : "2024 követelmények") + "</div>";

    if (isHungarian && KID) {
      html += '<div class="chips mode-chips mt-2">' +
        '<a class="chip ' + (mode === "kidolgozott" ? "active" : "") + '" href="#/szobeli?mode=kidolgozott">📖 Kidolgozott tételek</a>' +
        '<a class="chip ' + (mode === "vazlat" ? "active" : "") + '" href="#/szobeli?mode=vazlat">🗂️ Tételvázlatok</a>' +
        "</div>";
    }

    html += trackBar();

    if (ORAL.intro) {
      html += '<div class="card card-pad mt-2 oral-guide"><h3 class="mt-0" style="font-size:16px">Hogyan használd?</h3>' + ORAL.intro + "</div>";
    }

    if (!topics.length) {
      html += emptyState("🗂️", "Még nincsenek tételek", "A hivatalos követelmények alapján a tételkeret hamarosan itt lesz.", '<a class="btn btn-ghost" href="#/tananyag">Tananyag</a>');
    } else {
      function topicCard(t, i) {
        var pts = Array.isArray(t.points) ? t.points : [];
        var lessonHref = t.topicGroup || t.topic
          ? "#/tananyag/" + encodeURIComponent(t.topicGroup || t.topic) : "#/tananyag";
        /* Csak az irodalmi kidolgozásoknál: a fejléc a törzsben, a PDF mintája szerint. */
        var cls = (mode === "kidolgozott" && t.area === "h-irodalom") ? "oral-card pdf-card" : "oral-card";
        return '<details class="' + cls + '">' +
          '<summary><span class="oral-num">' + (i + 1) + "</span><span><b>" + esc(t.title) + "</b>" +
          (t.summary ? '<span class="tiny muted" style="display:block;margin-top:2px">' + esc(t.summary) + "</span>" : "") + "</span>" +
          icon("chevron", 17) + "</summary>" +
          '<div class="oral-body">' +
          (pts.length ? '<h4>Szempontok</h4><ul class="prose">' + pts.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" : "") +
          (t.html ? '<div class="oral-prose">' + t.html + "</div>" : "") +
          (t.source ? '<p class="tiny muted"><b>Forrás:</b> ' + esc(t.source) + "</p>" : "") +
          '<div class="row"><a class="btn btn-soft btn-sm" href="' + lessonHref + '">Kapcsolódó tananyag</a>' +
          '<a class="btn btn-ghost btn-sm" href="#/ismetles?start=1">Kártyázás</a></div>' +
          "</div></details>";
      }
      html += '<h3 class="mt-3">' + (isHungarian
        ? (mode === "kidolgozott" ? "Kidolgozott tételek" : "Tételvázlatok")
        : (s.name + " szóbeli tételei")) + '</h3>';
      var numById = {};
      topics.forEach(function (t, i) { numById[t.id] = i; });
      function cardOf(t) { return topicCard(t, numById[t.id]); }
      function groupTitle(gid) {
        var tp = ALL_TOPICS.filter(function (x) { return x.id === gid; })[0];
        return tp ? tp.title : gid;
      }
      /* Témakörönként: több tétel -> lista, egy tétel -> közvetlenül a cím alatt. */
      function renderGroups(items) {
        var byGroup = {}, loose = [];
        items.forEach(function (o) {
          var g = o.topicGroup || o.topic || "";
          if (g) { (byGroup[g] = byGroup[g] || []).push(o); } else loose.push(o);
        });
        var order = ALL_TOPICS.map(function (x) { return x.id; }).filter(function (id) { return !!byGroup[id]; });
        Object.keys(byGroup).forEach(function (g) { if (order.indexOf(g) < 0) order.push(g); });
        order.forEach(function (gid) {
          var group = byGroup[gid];
          html += '<h5 class="mt-3">' + esc(groupTitle(gid)) + ' <span class="tiny muted">' + group.length + " tétel</span></h5>";
          if (group.length === 1) html += cardOf(group[0]);
          else html += '<div class="oral-list mt-1">' + group.map(cardOf).join("") + "</div>";
        });
        if (loose.length) html += '<div class="oral-list mt-2">' + loose.map(cardOf).join("") + "</div>";
      }
      if (state.subject === "tortenelem-kozep" && ORAL.groups && ORAL.groups.length) {
        ORAL.groups.forEach(function (g) {
          var group = topics.filter(function (x) { return x.group === g.id; });
          if (!group.length) return;
          html += '<h4 class="mt-3">' + esc(g.title) +
            ' <span class="tiny muted">' + group.length + " tétel</span></h4>";
          html += '<div class="oral-list mt-1">' + group.map(cardOf).join("") + "</div>";
        });
      } else if (TRACKS.length && !state.activeTrack) {
        TRACKS.forEach(function (tr) {
          var group = topics.filter(function (x) { return x.area === tr.id; });
          if (!group.length) return;
          html += '<h4 class="mt-3">' + esc(tr.icon || "•") + " " + esc(tr.title) +
            ' <span class="tiny muted">' + group.length + " tétel</span></h4>";
          renderGroups(group);
        });
      } else {
        renderGroups(topics);
      }
    }

    if (ORAL.extras) {
      html += '<div class="card card-pad mt-3 oral-guide">' + ORAL.extras + "</div>";
    }

    html += actualOralHtml(query);
    var oralNote;
    if (state.subject === "angol-kozep") {
      oralNote = '<div class="todo-note mt-3"><b>Forrás:</b> a szóbeli anyag a <code>app/data/subjects/angol-kozep.js</code> <code>oral.topics</code> tömbjében van, a hivatalos B) témakörök és a C) Szóbeli vizsga leírása alapján. A mintafeleletek szerzői átdolgozások, nem hivatalos tételszövegek.</div>';
    } else if (isHungarian) {
      oralNote = '<div class="todo-note mt-3"><b>Forrás:</b> a rövid tételvázlatok a <code>magyar-kozep.js</code> és <code>magyar-irodalom.js</code> <code>oral.topics</code> tömbjében, a teljes kidolgozások a <code>magyar-kidolgozott.js</code> <code>irodalom</code> és <code>nyelvtan</code> tömbjeiben vannak. Minden tétel a megfelelő témakör (B) 1.x / B) 2.x) alatt érhető el.</div>';
    } else if (state.subject === "tortenelem-kozep") {
      var imp = (ORAL.importInfo || {});
      oralNote = '<div class="todo-note mt-3"><b>Forrás:</b> a 25 tétel szö szerint származik a <code>tortenelem-szobeli-tetelek-1-25-kidolgozott.docx</code> fájlból (t-oral-1 … t-oral-25). Ellenőrzés: ' + esc(imp.count || 25) + ' tétel, ' + esc(imp.charCount || '?') + ' karakter, SHA-256 ' + esc((imp.sha256 || '').slice(0, 16)) + '… A gyűjtemény nem hivatalos 2027-es tételsor; a követelmény 20–22 tételt és évente legalább 20% módosítást ír elő.</div>';
    } else {
      oralNote = '<div class="todo-note mt-3"><b>Forrás:</b> a tételek a tantárgy saját <code>app/data/subjects/*.js</code> fájljának <code>oral.topics</code> tömbjében vannak.</div>';
    }
    html += oralNote;
    view.innerHTML = html;

    /* Angol szóbeli: időmérés és opcionális hangfelvétel.
       A böngészőkörnyezet korlátai miatt mindig van szöveges alternatíva. */
    if (state.subject === "angol-kozep") {
      var activeTimers = [], activeStreams = [], activeRecs = [];
      setCleanup(function () {
        activeTimers.forEach(function (x) { clearInterval(x); });
        activeStreams.forEach(function (s) { if (s && s.getTracks) s.getTracks().forEach(function (t) { t.stop(); }); });
        activeRecs.forEach(function (r) { if (r && r.state === "recording") { try { r.stop(); } catch (e) {} } });
      });
      $$("[data-oral-timer]", view).forEach(function (box) {
        var out = $(".timer-readout", box), iv = null, left = 60;
        function show() { if (out) out.textContent = "00:" + String(Math.max(0, left)).padStart(2, "0"); }
        show();
        var start = $("[data-timer-start]", box), stop = $("[data-timer-stop]", box);
        if (start) start.addEventListener("click", function () {
          if (iv) return;
          left = 60; show();
          iv = setInterval(function () {
            left--; show();
            if (left <= 0) { clearInterval(iv); iv = null; toast("Az idő lejárt – nézd át a rubrikát."); }
          }, 1000);
          activeTimers.push(iv);
        });
        if (stop) stop.addEventListener("click", function () {
          if (iv) { clearInterval(iv); iv = null; }
        });
      });
      $$("[data-oral-record]", view).forEach(function (box) {
        var button = $("[data-rec-start]", box), stop = $("[data-rec-stop]", box),
            audio = $("[data-rec-play]", box), note = $(".rec-note", box);
        if (!button || !stop || !audio) return;
        var rec = null, chunks = [];
        if (!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) {
          button.disabled = true; stop.disabled = true;
          if (note) note.textContent = "Ez a böngésző nem támogatja a felvételt. Gyakorolj hangos olvasással és időméréssel, vagy egy tanulótárssal.";
          return;
        }
        button.addEventListener("click", function () {
          navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
            activeStreams.push(stream); chunks = [];
            try { rec = new MediaRecorder(stream); } catch (e) {
              if (note) note.textContent = "A felvétel nem indítható. Használd az időmérőt és a szöveges rubrikát.";
              return;
            }
            activeRecs.push(rec);
            rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
            rec.onstop = function () {
              if (!chunks.length) return;
              var url = URL.createObjectURL(new Blob(chunks, { type: chunks[0].type || "audio/webm" }));
              audio.src = url; audio.hidden = false;
              if (note) note.textContent = "Felvétel kész – hallgasd vissza, és értékeld a hét szempont szerint.";
            };
            rec.start(); button.disabled = true; stop.disabled = false;
          }).catch(function () {
            if (note) note.textContent = "A mikrofon nem érhető el. A gyakorlás hangos olvasással és időméréssel is működik.";
          });
        });
        stop.addEventListener("click", function () {
          if (rec && rec.state === "recording") rec.stop();
          button.disabled = false; stop.disabled = true;
        });
      });
    }

    var os = $("#oralTopicFilter");
    if (os) os.addEventListener("change", function () {
      var cur = parseQuery((location.hash.split("?")[1] || ""));
      cur.topic = this.value;
      location.hash = "#/szobeli" + queryString(cur);
    });
  }

  /* ---------- Nézetek: vezérlőpult ---------- */
  function viewDashboard() {
    var view = $("#view");
    var plan = buildPlan();
    var cw = plan.weeks[plan.current] || plan.weeks[plan.weeks.length - 1];
    var openItems = cw ? cw.items.filter(function (i) { return !planItemDone(i.key); }) : [];
    var todayItems = openItems.slice(0, 4);
    var due = dueCount();
    var newc = newCardCount();
    var ps = practiceStats();
    var om = overallMastery();
    var rs = reqStats();
    var d = examDaysLeft();
    var c = examCountdown(state.subject);
    var lastTopic = state.lastTopic ? TOPIC_BY_ID[state.lastTopic] : null;
    if (!lastTopic) lastTopic = contentTopics()[0] || TOPICS[0];
    var weak = TOPICS.slice().sort(function (a, b) { return topicMastery(a) - topicMastery(b); }).slice(0, 4);
    var best = bestExamAttempt();

    var html = "";
    html += '<section class="hero">' +
      '<div>' +
      '<div class="eyebrow">' + icon("spark", 14) + " " + esc(subject().levelLabel) +
        (state.activeTrack ? " · " + esc(trackTitle(state.activeTrack)) : "") + " · 2024-es követelmények</div>" +
      '<h1 class="hero-title">' + esc(subject().name) + ' <em>' + esc(subject().levelLabel.toLowerCase()) + '</em>, rendszerben.</h1>' +
      '<p class="hero-meta">A teljes követelményrendszer egy helyen: vezetett tananyag, aktív felidézés, feladatok' +
      (isEmelt() ? ", kísérletek" : "") + (EXAMS.length ? " és " + EXAMS.length + " hivatalos feladatsor" : "") + ". Nincs keresgélés – minden a következő lépésre visz.</p>" +
      '<div class="hero-actions">' +
      '<a class="btn btn-primary btn-lg" href="#/tananyag">' + icon("book", 17) + " Tanulás folytatása</a>" +
      '<a class="btn btn-ghost btn-lg" href="#/ismetles?start=1">' + icon("cards", 17) + " Ismétlés" + (due ? " (" + due + ")" : "") + "</a>" +
      '<a class="btn btn-ghost btn-lg" href="#/gyakorlas?start=1">' + icon("target", 17) + " Feladatok</a>" +
      "</div></div>" +
      '<div class="hero-visual">' +
      '<div class="hero-days">' + (c.status === "running" ? d : "—") + "<small>nap</small></div>" +
      '<div class="hero-date">' + esc(examWhenText(state.subject)) + "</div>" +
      '<div class="small muted">' + esc(examCountdownText(state.subject)) + "</div>" +
      '<div class="row" style="justify-content:flex-end">' + badge(plan.totalWeeks + " hét a tervben", "badge-brand") + "</div>" +
      "</div></section>";

    html += '<div class="subject-strip mt-2"><span><span class="tiny muted">Aktív tantárgy:</span> <b>' +
      esc(subject().display) + "</b></span>" +
      '<div class="row"><a class="small" href="#/">Tantárgy váltása</a>' +
      (subject().oral ? '<a class="small" href="#/szobeli">Szóbeli tételek</a>' : "") + "</div></div>";

    /* Magyarnál a „Tanulási terület” (irodalom/nyelvtan) az egyetlen
       témaválasztó; a külön „Tématerületek” blokk átfedne vele. */
    if (state.subject !== "magyar-kozep") {
      html += '<div class="card card-pad mt-2 area-card">' +
        '<div class="spread"><div><h2 class="mt-0" style="font-size:18px;margin-bottom:2px">Tématerületek</h2>' +
        '<p class="small muted" style="margin:0">Egy kattintással a kiválasztott terület tananyagához ugrasz.</p></div>' +
        badge(TOPICS.length + " témakör", "badge-outline") + "</div>" +
        '<div class="mt-2">' + areaChipBar("") + "</div></div>";
    }

    if (TRACKS.length) {
      html += '<div class="card card-pad mt-2 track-card">' +
        '<div class="spread"><div><h2 class="mt-0" style="font-size:18px;margin-bottom:2px">Tanulási terület</h2>' +
        '<p class="small muted" style="margin:0">Válaszd ki, éppen melyiket tanulod. A választás szűri a tananyagot, a kártyákat, a feladatokat és a haladást is.</p></div>' +
        badge(state.activeTrack ? trackTitle(state.activeTrack) : "Mindkettő", "badge-brand") + "</div>" +
        '<div class="mt-2">' + trackButtons() + "</div>" +
        '<p class="tiny muted" style="margin:10px 0 0">Bármikor visszaválthatsz a felső sáv legördülő menüjéből is. A beállítás tantárgyanként külön megmarad.</p>' +
        "</div>";
    }

    html += '<div class="stat-grid mt-2">' +
      statCard("Összesített haladás", om + "<small>%</small>", rs.checked + " / " + rs.total + " követelménypont") +
      statCard("Esedékes kártyák", due + "<small> db</small>", newc + " új kártya vár") +
      statCard("Feladatpontosság", ps.acc + "<small>%</small>", ps.total ? ps.right + " jó · " + ps.wrong + " hibás válasz" : "Még nincs feladatmegoldás") +
      statCard("Napi sorozat", streak() + "<small> nap</small>", "Ma " + (state.activity[todayISO()] || 0) + " tanulási esemény") +
      "</div>";

    html += '<div class="grid grid-2 mt-2">';

    /* Bal oszlop */
    html += '<div class="stack">';
    html += '<div class="card card-pad">' +
      '<div class="spread"><div><h2 class="mt-0" style="font-size:18px;margin-bottom:2px">Mai terv</h2><div class="tiny muted">' +
      (cw ? fmtRange(cw.start, cw.end) + " · " + (plan.current + 1) + ". hét" : "Nincs aktív hét") + "</div></div>" +
      (cw ? badge(planWeekDone(cw) + "/" + cw.items.length, "badge-brand") : "") + "</div>";

    if (due > 0) {
      html += '<div class="week-item mt-2" style="padding:9px 11px;background:var(--amber-soft);border-radius:9px">' +
        icon("cards", 16) + '<span><a href="#/ismetles?start=1"><b>' + due + " kártya esedékes</b></a> – kezdd ezzel, 5 perc.</span></div>";
    }
    if (todayItems.length) {
      html += '<div class="week-items mt-2">' + todayItems.map(function (i) {
        return '<div class="week-item"><input type="checkbox" data-plan-key="' + esc(i.key) + '" aria-label="' + esc(i.title) + ' kész">' +
          '<span class="type">' + esc(i.type) + '</span><a href="' + esc(i.link) + '">' + esc(i.title) + "</a>" +
          '<span class="tiny muted" style="margin-left:auto;white-space:nowrap">' + fmtMinutes(i.minutes) + "</span></div>";
      }).join("") + "</div>";
    } else {
      html += '<div class="todo-note mt-2">Erre a hétre minden tervpont kész. Válassz egy gyors ismétlést, vagy nézz meg egy kísérletet.</div>';
    }
    html += '<div class="row mt-2"><a class="btn btn-soft btn-sm" href="#/terv">Teljes terv</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/vizsgak">Következő vizsga</a>' +
      '<span class="tiny muted" style="margin-left:auto">Heti keret: ' + state.weeklyHours + " óra</span></div>";
    html += "</div>";

    html += '<div class="card card-pad">' +
      '<div class="spread"><h2 class="mt-0" style="font-size:18px">Folytasd itt</h2>' +
      badge(lastTopic.hasContent ? "Teljes tananyag" : "Vázlat", lastTopic.hasContent ? "badge-brand" : "badge-outline") + "</div>" +
      '<div class="topic-top mt-1"><span class="area-dot" style="--area-color:' + esc(areaOf(lastTopic).color) + '"></span><span class="small muted">' + esc(areaOf(lastTopic).title) + "</span></div>" +
      '<h3 style="margin:6px 0 4px;font-size:20px">' + esc(lastTopic.title) + "</h3>" +
      '<p class="small muted" style="margin:0 0 12px">' + esc(lastTopic.summary) + "</p>" +
      '<div class="row">' + progress(topicMastery(lastTopic)) + '<span class="tiny mono">' + topicMastery(lastTopic) + "%</span></div>" +
      '<div class="row mt-2"><a class="btn btn-primary btn-sm" href="#/tananyag/' + lastTopic.id + '">Tovább a témához</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/gyakorlas?topic=' + lastTopic.id + '&start=1">Feladatok</a></div>' +
      "</div>";

    html += '<div class="card card-pad">' +
      '<div class="spread"><h2 class="mt-0" style="font-size:18px">Területek</h2><a class="small" href="#/haladas">Részletek</a></div>' +
      '<div class="stack mt-1">' + AREAS.map(function (a) {
        var m = areaMastery(a.id);
        var list = TOPICS.filter(function (t) { return t.area === a.id; });
        return '<div><div class="spread" style="margin-bottom:4px"><span class="small"><span class="area-dot" style="display:inline-block;--area-color:' + esc(a.color) + ';margin-right:6px"></span>' + esc(a.title) + '</span><span class="tiny mono muted">' + m + "%</span></div>" + progress(m) + '<div class="tiny muted" style="margin-top:3px">' + list.length + " témakör</div></div>";
      }).join("") + "</div></div>";
    html += "</div>";

    /* Jobb oszlop */
    html += '<div class="stack">';
    html += '<div class="card card-pad">' +
      '<div class="spread"><h2 class="mt-0" style="font-size:18px">Aktív felidézés</h2>' + badge(due + " esedékes", due ? "badge-amber" : "badge-green") + "</div>" +
      '<p class="small muted" style="margin:0 0 10px">A kártyák a felező ismétlés elvén jönnek vissza. Napi ' + state.dailyNew + " új kártya az alapértelmezés.</p>" +
      '<div class="kpi-row"><div class="kpi"><strong>' + due + "</strong>esedékes</div><div class=\"kpi\"><strong>" + newc + "</strong>új</div><div class=\"kpi\"><strong>" + cardRetention() + "%</strong>rögzülés</div></div>" +
      '<a class="btn btn-primary btn-block mt-2" href="#/ismetles?start=1">' + icon("play", 16) + " Kártyák indítása</a>" +
      '<a class="btn btn-ghost btn-block mt-1" href="#/gyakorlas?start=1">Vegyes feladatgyakorlás</a>' +
      "</div>";

    html += '<div class="card card-pad">' +
      '<div class="spread"><h2 class="mt-0" style="font-size:18px">Leggyengébb témák</h2><a class="small" href="#/haladas">Mind</a></div>' +
      '<div class="stack mt-1">' + weak.map(function (t) {
        var m = topicMastery(t);
        return '<a href="#/tananyag/' + t.id + '" style="color:inherit;text-decoration:none"><div class="spread" style="margin-bottom:4px"><span class="small">' + esc(t.title) + '</span><span class="tiny mono muted">' + m + "%</span></div>" + progress(m, m < 30 ? "red" : "amber") + "</a>";
      }).join("") + "</div>" +
      '<p class="tiny muted" style="margin:12px 0 0">A sorrend a tananyag, a kártyák és a feladatok együttes állapotából számol.</p>' +
      "</div>";

    html += '<div class="card card-pad">' +
      '<div class="spread"><h2 class="mt-0" style="font-size:18px">Vizsgaarchívum</h2>' + badge(EXAMS.length + " feladatsor", "badge-purple") + "</div>" +
      '<p class="small muted" style="margin:0 0 10px">' + (EXAMS.length
        ? "Hivatalos " + esc(subject().levelLabel.toLowerCase()) + " feladatlapok és megoldások, helyben. Az időzített gyakorlás " + EXAM_MINUTES + " perccel indul."
        : "Helyi feladatsor még nincs; a hivatalos feladatok a Források oldalon elérhető KIR hivatkozáson keresztül érhetők el.") + "</p>" +
      '<div class="kpi-row"><div class="kpi"><strong>' + (best ? best.pct + "%" : "–") + "</strong>legjobb eredmény</div><div class=\"kpi\"><strong>" + state.examAttempts.length + "</strong>rögzített próba</div></div>" +
      '<a class="btn btn-ghost btn-block mt-2" href="#/vizsgak">' + icon("exam", 16) + " Vizsgák megnyitása</a>" +
      "</div>";
    html += "</div>";

    html += "</div>";

    html += '<div class="card card-pad mt-2">' +
      '<div class="spread"><div><h2 class="mt-0" style="font-size:18px">Követelmény-lefedettség</h2><div class="tiny muted">A 2024-es ' + esc(subject().levelLabel.toLowerCase()) + ' követelményrendszer pontjai, témakörönként pipálva.</div></div>' +
      '<a class="btn btn-soft btn-sm" href="#/kovetelmenyek">Követelmények</a></div>' +
      '<div class="row mt-2" style="gap:22px"><div class="kpi"><strong>' + rs.checked + " / " + rs.total + "</strong>teljesített pont</div>" +
      (rs.emelt ? '<div class="kpi"><strong>' + rs.emeltDone + " / " + rs.emelt + "</strong>emelt többlet</div>" : "") +
      '<div class="kpi"><strong>' + rs.pct + "%</strong>lefedettség</div>" +
      '<div class="kpi"><strong>' + contentTopics().length + " / " + TOPICS.length + "</strong>tananyaggal ellátva</div></div>" +
      '<div class="mt-2">' + progress(rs.pct) + "</div></div>";

    /* Valós szinkronizálási adatok: bejelentkezési állapot, utolsó sikeres
       szinkron, várólista és ütközés – csak rögzített értékeket mutatunk. */
    html += syncPanelHtml();

    view.innerHTML = html;
    renderAuthChrome();
  }

  /* ---------- Nézetek: tananyag ---------- */
  function sorrendEntry(topicId) {
    if (!SORREND) return null;
    var all = SORREND.irodalom.concat(SORREND.nyelvtan);
    for (var i = 0; i < all.length; i++) if (all[i].id === topicId) return all[i];
    return null;
  }
  function vizsgaStatChip(topicId) {
    var s = SORREND && SORREND.statisztika && SORREND.statisztika[topicId];
    if (!s) return "";
    var range = s.pontTartomany && s.pontTartomany.length ? (s.pontTartomany[0] + "–" + s.pontTartomany[1]) : "0–0";
    return '<div class="tiny muted mt-1" style="line-height:1.5">Gyakoriság: <b>' + s.erintettVizsgakSzama + '/6 vizsga</b> · ' +
      s.erintettFeladatokSzama + " kapcsolódó feladat · <b>" + s.atlagEgyVizsga + " pont/vizsga</b> (tartomány: " + range + " pont)<br>" +
      "2024–2026, 6 ellenőrzött vizsga · kis minta, nem előrejelzés</div>";
  }
  function topicCard(t, idx, entry) {
    var m = topicMastery(t);
    var emelt = reqItems(t).filter(function (r) { return r.emelt; }).length;
    var step = typeof idx === "number" ? '<span class="tiny muted">' + (idx + 1) + ". lépés</span>" : "";
    // A kártya maga is link – ezért az előfeltételek csak szöveg (nem ágyazunk <a>-t <a>-ba).
    var prereqs = entry && entry.elofeltetelek && entry.elofeltetelek.length
      ? '<div class="tiny muted mt-1">Előfeltétel: ' + entry.elofeltetelek.map(function (id) {
          var p = TOPIC_BY_ID[id];
          return esc(p ? p.title : id);
        }).join(" · ") + "</div>"
      : '<div class="tiny muted mt-1">Belépő téma – nincs előfeltétel</div>';
    return '<a class="topic-card" href="#/tananyag/' + t.id + '" ' + areaStyle(t) + ">" +
      '<div class="topic-top"><span class="area-dot"></span><span class="tiny muted">' + esc(areaOf(t).short) + "</span>" +
      step + (t.hasContent ? badge("Tananyag", "badge-brand") : badge("Vázlat", "badge-outline")) +
      (emelt && isEmelt() ? badge("+" + emelt + " emelt", "badge-amber") : "") + "</div>" +
      "<h3>" + esc(t.title) + "</h3>" +
      "<p>" + esc(t.summary) + "</p>" +
      prereqs + vizsgaStatChip(t.id) +
      (state.subject === 'tortenelem-kozep' && tortRow(t.id) && tortRow(t.id).elofordulas !== undefined
        ? '<div class="tiny muted mt-1" style="line-height:1.5">Prioritás: ' + tortCsillag(tortRow(t.id).csillag) +
          ' · <b>' + tortRow(t.id).elofordulas + ' vizsga</b> · ' + tortRow(t.id).osszPontok + ' összpont (6 vizsga alapján, nem előrejelzés)</div>'
        : '') +
      '<div class="topic-foot">' + progress(m) + '<span class="pct">' + m + "%</span></div>" +
      "</a>";
  }

  function viewTananyag(query) {
    var view = $("#view");
    var magyar = state.subject === "magyar-kozep" && !!SORREND;
    // A magyar oldalon az egyetlen szűrő a Tanulási terület (state.activeTrack).
    // A korábbi ?area= URL-paraméter eltérő állapotot okozhatott – eltávolítjuk.
    var areaFilter = magyar ? "" : (query.area || "");
    if (magyar && query.area) {
      try { history.replaceState(null, "", location.pathname + location.search + "#/tananyag"); } catch (e) { /* ignore */ }
    }
    var list = TOPICS.filter(function (t) { return !areaFilter || t.area === areaFilter; });
    var totalMin = sum(list.map(function (t) { return t.minutes || 0; }));

    var html = pageHead("Tananyag", "A teljes " + subject().levelLabel.toLowerCase() + " anyag, témakörönként",
      list.length + " témakör a 2024-es követelményrendszer gerincét követi. A teljes tananyaggal ellátott témáknál elmélet, kulcsfogalmak, kártyák és feladatok is vannak; a többinél a követelmény, a vezető kérdések és a források indulásra készen állnak.");

    html += trackBar();

    if (!magyar) html += areaChipBar(areaFilter);

    /* Történelem: tematikus (7 tématömb) és kronologikus (28 fejezet) útvonal. */
    if (state.subject === "tortenelem-kozep" && !areaFilter) {
      html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">Vizsga és prioritások – 6 ellenőrzött vizsga</h3>' +
        '<p class="small muted" style="margin:0">Időrendi térkép, 96 feladat, 24 esszé és háromszintű gyakorlás. A csillag csak kiegészítő jelölés; a tanulási sorrend időrendi.</p></div>' +
        '<a class="btn btn-soft btn-sm" href="#/tort-vizsga">Megnyitás →</a></div></div>';
      var chapters = TOPICS.filter(function (t) { return t.chapter; });
      html += '<div class="card card-pad mt-2"><div class="spread"><h3 class="mt-0">Kronologikus útvonal – a gerinc 28 fejezete</h3>' +
        badge(chapters.length + " fejezet", "badge-brand") + "</div>" +
        '<p class="small muted">Fent a hét tématömb szerinti navigáció, itt az időrendi haladás. A kompetencia-műhely külön gyakorlóegység, nem gerincfejezet.</p>' +
        '<div class="chips">' + chapters.map(function (t) {
          return '<a class="chip" href="#/tananyag/' + t.id + '">' + esc(t.chapter) + " · " + esc(t.title.replace(/^\d+\.\d+\.\s*/, "")) + "</a>";
        }).join("") + "</div></div>";
    }

    html += '<div class="card card-pad mt-2"><div class="spread"><div class="row" style="gap:26px">' +
      '<div class="kpi"><strong>' + list.length + "</strong>témakör</div>" +
      '<div class="kpi"><strong>' + contentTopics().length + "</strong>teljes tananyag</div>" +
      '<div class="kpi"><strong>' + fmtMinutes(totalMin) + "</strong>tervezett tanulás</div>" +
      '<div class="kpi"><strong>' + overallMastery() + "%</strong>összesített haladás</div>" +
      "</div>" + progress(overallMastery()) + "</div></div>";

    if (!list.length) {
      html += emptyState("🔎", "Nincs ilyen terület", "Válassz másik szűrőt.", '<a class="btn btn-ghost" href="#/tananyag">Összes téma</a>');
    } else if (magyar) {
      html += '<div class="todo-note"><b>' + esc(SORREND.nev) + '.</b> ' + esc(SORREND.modszer) +
        ' A kártyákon a 2024–2026-os vizsgagyakoriság és pontsúly csak kiegészítő információ; a gyakorisági rangsor külön oldalon (Vizsga és prioritások) érhető el.</div>';
      function trackSection(areaId, title, intro) {
        var entries = (areaId === "h-irodalom" ? SORREND.irodalom : SORREND.nyelvtan).filter(function (e) {
          return !!TOPIC_BY_ID[e.id];
        });
        if (!entries.length) return "";
        var area = AREA_BY_ID[areaId] || { color: "#0f766e" };
        return '<div class="area-head mt-3"><h2><span class="area-dot" style="display:inline-block;--area-color:' + esc(area.color) + ';margin-right:8px"></span>' +
          esc(title) + "</h2><span>" + entries.length + " témakör · " + areaMastery(areaId) + "%</span></div>" +
          '<p class="small muted">' + esc(intro) + "</p>" +
          '<div class="topic-grid">' + entries.map(function (e, i) { return topicCard(TOPIC_BY_ID[e.id], i, e); }).join("") + "</div>";
      }
      if (!state.activeTrack || state.activeTrack === "h-irodalom") {
        html += trackSection("h-irodalom", "Irodalom – tanulási útvonal", "Alapfogalmak → korszakok → elemzés → szerzők és alkalmazás.");
      }
      if (!state.activeTrack || state.activeTrack === "h-nyelv") {
        html += trackSection("h-nyelv", "Nyelvtan – tanulási útvonal", "Kommunikáció → nyelvhasználat és rendszer → szöveg → retorika, stílus, digitális kommunikáció.");
      }
    } else {
      AREAS.forEach(function (a) {
        var group = list.filter(function (t) { return t.area === a.id; });
        if (!group.length) return;
        html += '<div class="area-head"><h2><span class="area-dot" style="display:inline-block;--area-color:' + esc(a.color) + ';margin-right:8px"></span>' + esc(a.title) + "</h2><span>" + group.length + " témakör · " + areaMastery(a.id) + "%</span></div>";
        html += '<div class="topic-grid">' + group.map(function (t) { return topicCard(t); }).join("") + "</div>";
      });
    }

    html += '<div class="todo-note mt-3"><b>Hogyan haladj?</b> Egy témánál először olvasd el az elméletet, pipáld ki a részeket, majd azonnal menj a kártyákra és a feladatokra. A követelmény-pipa akkor kerüljön ki, ha fejből is el tudod mondani – nem elég, hogy láttad.</div>';

    view.innerHTML = html;
  }

  /* ---------- Nézetek: kémiai kísérletek ---------- */
  function expText(value) {
    return String(value || "").split("\n").map(function (line) { return esc(line); }).join("<br>");
  }
  function youtubeUrl(videoId, playlistId) {
    return "https://www.youtube.com/watch?v=" + encodeURIComponent(videoId) +
      (playlistId ? "&list=" + encodeURIComponent(playlistId) : "");
  }
  function experimentPlaylists() {
    if (!PLAYLISTS.length) return "";
    return '<div class="playlist-grid mt-2">' + PLAYLISTS.map(function (p) {
      return '<a class="playlist-card" target="_blank" rel="noopener noreferrer" href="' + esc(p.url) + '">' +
        '<span class="playlist-ico">▶</span><span><b>' + esc(p.title) + "</b><small>" +
        p.count + " videó a YouTube-on</small></span></a>";
    }).join("") + "</div>";
  }
  function viewExperiments(query) {
    var view = $("#view");
    var filter = ["elvegzendo", "nem-elvegzendo"].indexOf(query.filter || "") >= 0 ? query.filter : "";
    var q = String(query.q || "").trim().toLocaleLowerCase("hu");
    var performedCount = EXPERIMENTS.filter(function (e) { return e.performed; }).length;
    var videoCount = EXPERIMENTS.filter(function (e) { return e.videoId; }).length;

    var html = EXPERIMENTS.length
      ? pageHead("Kísérletek", "A 69 emelt szintű kémiai kísérlet",
          "A Fazekas Mihály Gimnázium összeállítása a szóbeli 10 pontos kísérletrészéhez. A leírások a tapasztalatot, a magyarázatot és a kapcsolódó fogalmakat tartalmazzák.")
      : pageHead("Kísérletek", "Kísérletek", "Ez a nézet a kémia emelt szintű anyagához tartozik.");

    if (!EXPERIMENTS.length) {
      html += emptyState("🧪", "Nincs kísérletadat ehhez a tárgyhoz", "A kísérletek a kémia emelt szintű anyagához tartoznak.",
        '<a class="btn btn-ghost" href="#/dashboard">Vissza a vezérlőpultra</a>');
      view.innerHTML = html;
      return;
    }

    html += '<div class="stat-grid">' +
      statCard("Kísérletek", EXPERIMENTS.length + "<small> db</small>", "a hivatalos listáról") +
      statCard("Elvégzendő", performedCount + "<small> db</small>", "a vizsgán bemutatható") +
      statCard("Nem elvégzendő", (EXPERIMENTS.length - performedCount) + "<small> db</small>", "biztonsági vagy egyéb ok miatt") +
      statCard("Videók", videoCount + "<small> db</small>", "hivatkozás YouTube-ra") +
      "</div>";

    html += experimentPlaylists();

    html += '<div class="card card-pad mt-2"><div class="spread"><div class="chips">' +
      '<a class="chip ' + (!filter ? "active" : "") + '" href="#/kiserletek">Összes (' + EXPERIMENTS.length + ")</a>" +
      '<a class="chip ' + (filter === "elvegzendo" ? "active" : "") + '" href="#/kiserletek?filter=elvegzendo">Elvégzendő (' + performedCount + ")</a>" +
      '<a class="chip ' + (filter === "nem-elvegzendo" ? "active" : "") + '" href="#/kiserletek?filter=nem-elvegzendo">Nem elvégzendő (' + (EXPERIMENTS.length - performedCount) + ")</a>" +
      '</div><form class="search" id="experimentSearch" role="search" style="width:min(300px,100%)">' +
      '<span class="search-ico">' + icon("search", 17) + '</span><input type="search" name="q" placeholder="Kísérlet keresése" aria-label="Kísérlet keresése" value="' + esc(query.q || "") + '">' +
      "</form></div></div>";

    var list = EXPERIMENTS.filter(function (e) {
      if (filter === "elvegzendo" && !e.performed) return false;
      if (filter === "nem-elvegzendo" && e.performed) return false;
      if (!q) return true;
      var hay = [e.title, e.observation, e.explanation, e.concepts, e.reason].join(" ").toLocaleLowerCase("hu");
      return hay.indexOf(q) >= 0;
    });

    html += '<div class="exp-list mt-2">';
    if (!list.length) {
      html += emptyState("🔎", "Nincs találat", "Másik szót vagy szűrőt próbálj.", '<a class="btn btn-ghost" href="#/kiserletek">Összes kísérlet</a>');
    } else {
      list.forEach(function (e) {
        var status = e.performed ? badge("Elvégzendő", "badge-green") : badge("Nem elvégzendő", "badge-red");
        html += '<details class="exp-item">' +
          '<summary><span class="exp-num">' + e.number + "</span><span class=\"exp-title\">" + esc(e.title) + "</span>" + status + "</summary>" +
          '<div class="exp-body">';
        if (e.reason && !e.performed) html += '<p class="exp-reason"><b>Miért nem elvégzendő:</b> ' + esc(e.reason) + "</p>";
        html += '<section><h4>Tapasztalatok, eljárás</h4><p>' + (e.observation ? expText(e.observation) : '<span class="muted">A leírás ebben a kísérletben ábrán szerepel – lásd a PDF-et.</span>') + "</p></section>";
        html += '<section><h4>Magyarázat</h4><p>' + (e.explanation ? expText(e.explanation) : '<span class="muted">Lásd a forrás PDF-ben.</span>') + "</p></section>";
        if (e.concepts) html += '<section><h4>Fogalmak</h4><p class="exp-concepts">' + expText(e.concepts) + "</p></section>";

        html += '<div class="exp-video">';
        if (e.videoId) {
          html += '<a class="btn btn-sm btn-soft" target="_blank" rel="noopener noreferrer" href="' +
            esc(youtubeUrl(e.videoId, e.videoPlaylist)) + '">▶ Videó megtekintése' +
            (e.videoNote ? " <small>(" + esc(e.videoNote) + ")</small>" : "") + "</a>";
        } else {
          html += '<span class="small muted">Ehhez a kísérlethez nincs külön videó a csatornán.</span> ' +
            '<a class="small" target="_blank" rel="noopener noreferrer" href="' + esc(PLAYLISTS[0] ? PLAYLISTS[0].url : "https://www.youtube.com/@kiserletezzvmg-vel5502/playlists") + '">Teljes kísérletsorozat a YouTube-on</a>';
        }
        if (e.extras && e.extras.length) {
          html += '<div class="exp-extras">' + e.extras.map(function (x) {
            return '<a class="small" target="_blank" rel="noopener noreferrer" href="' + esc(youtubeUrl(x.id, x.playlist)) + '">▶ ' + esc(x.title) + "</a>";
          }).join("") + "</div>";
        }
        html += "</div>";

        html += '<div class="exp-links small muted">📄 Eredeti leírás: ' + e.page + ". oldal (a hivatalos kísérletgyűjtemény a Források oldalon).</div>" +
          "</div></details>";
      });
    }
    html += "</div>";
    view.innerHTML = html;
  }

  /* ---------- Nézetek: követelmények ---------- */
  function reqStats() {
    var total = 0, checked = 0, emelt = 0, emeltDone = 0;
    TOPICS.forEach(function (t) {
      reqItems(t).forEach(function (r) {
        total++;
        if (r.emelt) emelt++;
        if (isReqDone(t.id, r.index)) {
          checked++;
          if (r.emelt) emeltDone++;
        }
      });
    });
    return { total: total, checked: checked, emelt: emelt, emeltDone: emeltDone, pct: pct(checked, total) };
  }
  function areaReqStats(areaId) {
    var total = 0, checked = 0, emelt = 0, emeltDone = 0;
    TOPICS.filter(function (t) { return t.area === areaId; }).forEach(function (t) {
      reqItems(t).forEach(function (r) {
        total++;
        if (r.emelt) emelt++;
        if (isReqDone(t.id, r.index)) {
          checked++;
          if (r.emelt) emeltDone++;
        }
      });
    });
    return { total: total, checked: checked, emelt: emelt, emeltDone: emeltDone, pct: pct(checked, total) };
  }

  function requirementsHtml(topic, emeltOnly, limit) {
    var items = reqItems(topic).filter(function (r) { return !emeltOnly || r.emelt; });
    if (limit) items = items.slice(0, limit);
    if (!items.length) return '<p class="small muted" style="margin:0">Ebben a nézetben nincs megjeleníthető pont.</p>';
    return '<div class="check-list">' + items.map(function (r) {
      var done = isReqDone(topic.id, r.index);
      var id = "req-" + topic.id + "-" + r.index;
      return '<div class="check-item ' + (done ? "done" : "") + '">' +
        '<input type="checkbox" id="' + id + '" data-req-topic="' + topic.id + '" data-req-index="' + r.index + '"' + (done ? " checked" : "") + ">" +
        '<label for="' + id + '">' + esc(r.text) + (r.emelt ? '<span class="emelt-flag">EMELT</span>' : "") + "</label></div>";
    }).join("") + "</div>";
  }

  function viewRequirements(query) {
    var view = $("#view");
    var emeltOnly = query.emelt === "1";
    var rs = reqStats();
    var emeltPct = pct(rs.emeltDone, rs.emelt);

    var html = pageHead("Követelmények", "A 2024-es " + subject().levelLabel.toLowerCase() + " követelményrendszer",
      "Ez a lista a hivatalos követelmények témakörönkénti bontása." + (isEmelt()
        ? " Az <b>EMELT</b> jelölés az emelt szinten többletet jelentő pontokat mutatja – ezeket különösen érdemes kipipálni."
        : " Csak a középszintű elvárások szerepelnek."));

    html += trackBar();

    html += '<div class="stat-grid">' +
      statCard("Teljesített pont", rs.checked + " / " + rs.total, rs.pct + "% lefedettség") +
      (rs.emelt ? statCard("Emelt többlet", rs.emeltDone + " / " + rs.emelt, emeltPct + "% kész") : statCard("Területek", String(AREAS.length), "a követelmények szerint")) +
      statCard("Témakörök", String(TOPICS.length), AREAS.length + " terület") +
      statCard("Teljes tananyag", contentTopics().length + " téma", "a többi vázlat") +
      "</div>";

    html += '<div class="chips mt-2">' +
      '<a class="chip ' + (!emeltOnly ? "active" : "") + '" href="#/kovetelmenyek">Minden pont</a>' +
      (isEmelt() ? '<a class="chip ' + (emeltOnly ? "active" : "") + '" href="#/kovetelmenyek?emelt=1">Csak emelt többlet</a>' : "") +
      '<a class="chip" href="#/haladas">Haladás nézet</a></div>';

    AREAS.forEach(function (a) {
      var ars = areaReqStats(a.id);
      var topics = TOPICS.filter(function (t) { return t.area === a.id; });
      html += '<div class="card req-group mt-2" data-req-area="' + a.id + '">' +
        '<div class="spread"><h3><span class="area-dot" style="display:inline-block;--area-color:' + esc(a.color) + ';margin-right:7px"></span>' + esc(a.title) + "</h3>" +
        '<span class="small muted" data-req-area-label="' + a.id + '">' + ars.checked + " / " + ars.total + " · " + ars.pct + "%</span></div>" +
        '<div class="area-progress">' + progress(ars.pct) + '<span class="tiny mono muted" data-req-area-pct="' + a.id + '">' + ars.pct + "%</span></div>" +
        topics.map(function (t) {
          var items = reqItems(t).filter(function (r) { return !emeltOnly || r.emelt; });
          if (!items.length) return "";
          var done = items.filter(function (r) { return isReqDone(t.id, r.index); }).length;
          return '<details style="border-top:1px solid var(--line);padding:7px 0">' +
            '<summary style="cursor:pointer;display:flex;align-items:center;gap:9px;flex-wrap:wrap;list-style:none">' +
            '<span style="font-weight:600;font-size:14px">' + esc(t.title) + "</span>" +
            (t.hasContent ? badge("Tananyag", "badge-brand") : badge("Vázlat", "badge-outline")) +
            '<span class="tiny muted" style="margin-left:auto" data-req-topic-label="' + t.id + '">' + done + " / " + items.length + "</span>" +
            '<span style="color:var(--faint)">' + icon("chevron", 15) + "</span></summary>" +
            '<div class="mt-1">' + requirementsHtml(t, emeltOnly) + "</div>" +
            '<div class="row" style="margin-top:6px"><a class="small" href="#/tananyag/' + t.id + '">Téma megnyitása</a>' +
            (t.hasContent ? "" : '<span class="tiny muted">· a tananyag még vázlat</span>') + "</div>" +
            "</details>";
        }).join("") +
        "</div>";
    });

    html += '<div class="row mt-3"><a class="btn btn-ghost" href="#/terv">' + icon("calendar", 16) + " Betervezés a naptárba</a>" +
      '<a class="btn btn-ghost" href="#/tananyag">' + icon("book", 16) + " Tananyag</a></div>";

    view.innerHTML = html;
  }

  /* ---------- Nézetek: forrásmodulok és tanulási utvonalak ---------- */
  function modStatusBadge(status) {
    if (status === "teljesen integrálva") return badge("Teljesen integrálva", "badge-green");
    if (status === "részlegesen integrálva") return badge("Részlegesen integrálva", "badge-amber");
    if (status === "ellenőrzés után nem használható") return badge("Ellenőrzés után nem használható", "badge-red");
    return badge("Kimaradt", "badge-red");
  }
  function modLocationLinks(loc) {
    var text = String(loc || "");
    var ids = [], re = /e-[a-z0-9-]+/g, m;
    while ((m = re.exec(text)) !== null) { if (ids.indexOf(m[0]) < 0) ids.push(m[0]); }
    var topics = ids.filter(function (x) { return !!TOPIC_BY_ID[x]; });
    var lessons = ids.filter(function (x) { return !TOPIC_BY_ID[x] && /-s\d+$/.test(x); });
    var out = "";
    if (topics.length) out += '<span class="tiny muted">' + esc(text) + "</span>" +
      '<div class="chips mt-1">' + topics.slice(0, 2).map(function (x) {
        return '<a class="chip" href="#/tananyag/' + encodeURIComponent(x) + '">' + esc(TOPIC_BY_ID[x].title) + " →</a>" +
          '<a class="chip" href="#/gyakorlas?topic=' + encodeURIComponent(x) + '&start=1">Feladatok →</a>';
      }).join("") +
      lessons.slice(0, 1).map(function (x) {
        var owner = topics[0] || "e-nyelvtan-rendszer";
        return '<a class="chip" href="#/tananyag/' + encodeURIComponent(owner) + '?lesson=' + encodeURIComponent(x) + '">Lecke: ' + esc(x) + " →</a>";
      }).join("") + "</div>";
    else out = '<span class="tiny muted">' + esc(text) + "</span>";
    return out;
  }
  function viewModules(query) {
    var view = $("#view");
    if (state.subject !== "angol-kozep") {
      view.innerHTML = pageHead("Modulok", "Forrásmodulok", "Ez a nézet az angol középszintű (B1) tananyaghoz tartozik.") +
        emptyState("📚", "Nincs modul-leltár", "Válasszd ki az angol nyelvet a tantárgyválasztóban.", '<a class="btn btn-ghost" href="#/">Tantárgyak</a>');
      return;
    }
    var d = ALL_DATA[state.subject] || {};
    var mods = Array.isArray(d.modules) ? d.modules : [];
    var routes = Array.isArray(d.routes) ? d.routes : [];
    var viewMode = query.view === "utvonalak" ? "utvonalak" : "modulok";
    var html = pageHead("Modulok", "Négy forrásmodul és tanulási utvonalak",
      "Minden modul eredeti fejezetei, sorrendje és kapcsolatai követhetők. A hivatalos követelmény lefedettségét külön audit rögzíti.");
    html += '<div class="chips mode-chips">' +
      '<a class="chip ' + (viewMode === "modulok" ? "active" : "") + '" href="#/modulok?view=modulok">📖 Forrásmodulok</a>' +
      '<a class="chip ' + (viewMode === "utvonalak" ? "active" : "") + '" href="#/modulok?view=utvonalak">🧭 Tanulási utvonalak</a></div>';

    if (viewMode === "utvonalak") {
      html += '<div class="grid grid-2 mt-2">' + routes.map(function (r) {
        return '<article class="card card-pad"><h3 class="mt-0">' + esc(r.title) + "</h3>" +
          '<p class="small muted">' + esc(r.desc) + "</p>" +
          '<a class="btn btn-soft btn-sm" href="' + esc(r.href) + '">Indítás →</a></article>';
      }).join("") + "</div>";
      html += '<div class="card card-pad mt-3"><h3 class="mt-0">Hogyan kapcsolódnak a nézetek?</h3><p class="small">' +
        "Ugyanazok a leckék és feladatok több útvonalon is elérhetők; a tartalom nem másolódik. " +
        "Egy-egy témakör mintaszövegéből a kapcsolódó nyelvtant és készséget is megnyithatod, " +
        "a leckék forráscímkéje pedig megmutatja az eredeti modulfejezetet.</p></div>";
      view.innerHTML = html;
      return;
    }

    html += '<div class="stat-grid">' + mods.map(function (m) {
      var full = m.chapters.filter(function (c) { return c.status === "teljesen integrálva"; }).length;
      return statCard(m.no + ". modul", full + "<small> / " + m.chapters.length + "</small>", "teljesen integrált fejezet");
    }).join("") + "</div>";
    mods.forEach(function (m) {
      html += '<details class="oral-card mt-2"' + (m.no === 1 ? " open" : "") + "><summary>" +
        '<span class="oral-num">' + m.no + "</span><span><b>" + esc(m.title) + "</b>" +
        '<span class="tiny muted" style="display:block;margin-top:2px">' + esc(m.chapters.length) + " fejezet · forrás: " +
        esc(m.sourceFile.split("\\").pop().split("/").pop()) + "</span></span>" + icon("chevron", 17) + "</summary>" +
        '<div class="oral-body"><div class="oral-prose"><p class="tiny muted">Eredeti DOCX: ' + esc(m.sourceFile) + "</p>" +
        '<ul class="prose compact">' + m.chapters.map(function (c) {
          return "<li><b>" + esc(c.chapterNo + " " + c.chapterTitle) + "</b> — " + modStatusBadge(c.status) +
            "<br><span class='tiny muted'>Követelmény: " + esc(c.requirementLink) + " · Feldolgozás: " + esc(c.processing) + "</span>" +
            "<br>" + modLocationLinks(c.appLocation) +
            (c.note ? "<br><span class='tiny muted'>" + esc(c.note) + "</span>" : "") + "</li>";
        }).join("") + "</ul></div></div></details>";
    });
    html += '<div class="todo-note mt-3"><b>Forráskezelés:</b> a teljes fejezetleltár az <code>helyi forrás (2.0: nem mellékelt)</code> és <code>.md</code> fájlokban van. A leirat és a jogvédett feladatsorok nem kerültek át teljes egészükben.</div>';
    view.innerHTML = html;
  }

  /* ---------- Nézetek: témakör ---------- */
  function topicSources(topicId, includeExperiments) {
    var t = TOPIC_BY_ID[topicId];
    var areaId = t ? t.area : "";
    return SOURCES.filter(function (s) {
      if (s.topic === topicId || s.topic === areaId) return true;
      if (includeExperiments && (s.topic === "kiserletek" || s.group === "Kísérletek")) return true;
      return false;
    });
  }

  function expLevelBadge(level, safety) {
    var text = "Labor / bemutató";
    var cls = "badge-amber";
    if (level === "otthon") { text = "Otthon végezhető"; cls = "badge-green"; }
    else if (level === "bemutato" || (safety && /otthon|nem végezhet/i.test(safety) && level !== "labor")) {
      text = "Bemutató – otthon NEM végezhető"; cls = "badge-red";
    } else if (level === "labor") { text = "Iskolai labor – tanárral"; cls = "badge-amber"; }
    return badge(text, cls);
  }
  function experimentCard(e) {
    var level = e.level || (e.performed === false ? "bemutato" : "labor");
    return '<article class="card exp-card">' +
      '<div class="exp-head"><div class="spread"><div><h3>' + esc(e.title) + '</h3><div class="tiny muted">' + esc(e.goal || e.reason || "") + "</div></div>" +
      expLevelBadge(level, e.safety) + "</div></div>" +
      '<div class="exp-body">' +
      '<div class="exp-grid">' +
      '<div class="exp-block"><h4>Eszközök, anyagok</h4><p>' + esc(e.tools || "Lásd a forrás PDF-et") + "</p></div>" +
      '<div class="exp-block"><h4>Eljárás / menete</h4><div class="step-list">' +
        ((e.steps && e.steps.length) ? e.steps.map(function (s) { return "<div>" + esc(s) + "</div>"; }).join("") : "<div>" + esc(e.observation || "Lásd a forrás PDF-et") + "</div>") + "</div></div>" +
      '<div class="exp-block"><h4>Megfigyelés</h4><div class="exp-obs">' + esc(e.observation || "") + "</div></div>" +
      '<div class="exp-block"><h4>Magyarázat</h4><p>' + esc(e.explanation || "") + "</p></div>" +
      "</div>" +
      ((e.variables || e.control) ? '<div class="exp-vars"><div><b>Változók:</b> ' + esc(e.variables || "nincs megadva") + "</div>" +
        '<div><b>Kontroll:</b> ' + esc(e.control || "nincs megadva") + "</div></div>" : "") +
      (e.equation ? '<div class="formula-block mt-2">' + esc(e.equation) + "</div>" : "") +
      (e.safety ? '<div class="safety"><b>Munkavédelem:</b> ' + esc(e.safety) + "</div>" : "") +
      (e.reqLink ? '<p class="tiny muted"><b>Követelmény:</b> ' + esc(e.reqLink) + "</p>" : "") +
      (e.video ? '<a class="video-link" href="' + esc(e.video.url || youtubeUrl(e.video.search || e.title)) + '" target="_blank" rel="noopener noreferrer">' + icon("play", 16) + " Videó keresése: " + esc(e.video.search || e.title) + "</a>" : "") +
      "</div></article>";
  }

  function practiceRow(p) {
    var a = state.attempts[p.id];
    var typeName = p.type === "numeric" ? "Számítás" : p.type === "text" ? "Kifejtős" : "Feleletválasztós";
    var status = !a ? badge("Még nem", "badge-outline") :
      (a.wrong === 0 ? badge("Jó", "badge-green") : badge(a.right + " jó / " + a.wrong + " hibás", "badge-amber"));
    var extra = (p.pont ? badge(p.pont + " pont", "badge-outline") : "") + (p.szint ? badge(p.szint, "badge-outline") : "");
    return '<div class="check-item" style="align-items:center"><div style="flex:1"><div class="row" style="gap:7px">' + badge(typeName, "badge-outline") + status + extra + "</div>" +
      '<div class="small" style="margin-top:3px">' + esc(p.q) + "</div>" +
      (p.source ? '<div class="tiny muted" style="margin-top:3px">' + esc(p.source) + "</div>" : "") + "</div></div>";
  }

  /* ---------- Történelem középszint – vizsga és prioritások ---------- */
  function tortCsillag(n) {
    return '<span class="tort-stars" aria-label="' + n + ' csillag">' +
      '★'.repeat(n) + '<span class="muted">' + '★'.repeat(3 - n) + '</span></span>';
  }
  function viewTortVizsga(query) {
    var t = tortAdat();
    if (!t) return emptyState("ℹ", "Nincs történelem vizsgaadat", "A vizsgaadat-csomag nem töltődött be.", '<a class="btn btn-ghost" href="#/dashboard">Vezérlőpult</a>');
    var tabs = [
      { id: 'attekintes', label: 'Áttekintés és pontok' },
      { id: 'terkep', label: 'Időrendi témakör-térkép' },
      { id: 'feladatok', label: 'Feladatinventár (96)' },
      { id: 'esszek', label: 'Vizsgaesszék (24)' },
      { id: 'utvonal', label: 'Tanulási útvonal' },
      { id: 'korlatok', label: 'Módszer és korlátok' }
    ];
    var tab = query.tab || 'attekintes';
    if (!tabs.some(function (x) { return x.id === tab; })) tab = 'attekintes';
    var html = pageHead('Történelem · középszint', 'Vizsga, prioritás és időrendi térkép',
      'A 2024–2026-os hat ellenőrzött vizsgaidőszak alapján. A sorrend időrendi; a csillag és a pont csak kiegészítő jelölés, nem előrejelzés.');
    html += '<div class="tabs">' + tabs.map(function (x) {
      return '<a class="tab ' + (tab === x.id ? 'active' : '') + '" href="#/tort-vizsga?tab=' + x.id + '">' + esc(x.label) + '</a>';
    }).join('') + '</div>';

    if (tab === 'attekintes') {
      var star3 = t.temak.filter(function (r) { return r.csillag === 3; }).length;
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Pontok és feladatszerkezet</h3>' +
        '<div class="row" style="gap:18px;flex-wrap:wrap">' +
        statCard('I. rész', '50 pont', '12 rövid feladat') +
        statCard('II. rész', '50 pont', '17 + 17 + 33 + 33; kettőt kell választani') +
        statCard('Összesen', '100 pont', '180 perc') +
        statCard('Vizsgák', '6', '2024–2026 tavasz/ősz') + '</div>' +
        '<p class="small muted mt-2">A rövid esszé 100–130 szó, a hosszú 210–260 szó. A rövid egyetemes, a hosszú magyar történelemre vonatkozik, és az egyik 1849-ig, a másik 1849 után.</p></div>';
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Hivatalos értékelési szempontok</h3>' +
        '<table class="table"><thead><tr><th>Szempont</th><th>Rövid</th><th>Hosszú</th><th>Pontozási elv</th></tr></thead><tbody>' +
        t.rubrika.kategoriak.map(function (r) {
          return '<tr><td><b>' + esc(r.szempont) + '</b></td><td>' + esc(r.rovid) + '</td><td>' + esc(r.hosszu) + '</td><td class="small">' + esc(r.leiras) + '</td></tr>';
        }).join('') + '</tbody></table>' +
        '<p class="tiny muted">Forrás: ' + esc(t.rubrika.forras) + ' · ' + esc(t.rubrika.osszpontok.reszosszeg) + '.</p></div>';
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Prioritási szabály és minta</h3>' +
        '<div class="callout">' + esc(t.csillagSzabaly) + '</div>' +
        '<p class="small">★★★ témakör: <b>' + star3 + ' / ' + t.temak.length + '</b>. A három csillag a hat vizsgán való sűrű megjelenést és/vagy esszéfeladatot jelent, nem garantált tételt.</p>' +
        '<div class="chips mt-2">' + t.vizsgak.map(function (v) {
          return '<a class="chip" href="' + esc(mvHref(v.url_feladatlap)) + '" target="_blank" rel="noopener">' + esc(v.ev + ' ' + v.idoszak) + ' · feladatlap</a>';
        }).join('') + '</div></div>';
    }

    if (tab === 'terkep') {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">28 gerincfejezet időrendben</h3>' +
        '<p class="small muted">A sorrend az ókortól a jelenkorig tart; a csillag, az előfordulás és a pontszám nem változtatja meg a tanulási sorrendet. Az 5 kompetencia-műhely külön gyakorlóegység.</p>' +
        '<table class="table"><thead><tr><th>#</th><th>Fejezet</th><th>Prioritás</th><th>Előfordulás</th><th>Rövid</th><th>Esszé</th><th>Összpont</th><th>Feladattípusok</th></tr></thead><tbody>' +
        t.temak.map(function (r) {
          return '<tr><td>' + r.sorszam + '</td><td><a href="' + esc(r.link) + '">' + esc(r.cim) + '</a></td>' +
            '<td>' + tortCsillag(r.csillag) + '</td><td><b>' + r.elofordulas + '</b></td>' +
            '<td>' + r.rovidFeladatok + ' (' + r.rovidPontok + ' pont)</td>' +
            '<td>' + r.esszeFeladatok + ' (' + r.esszePontok + ' pont)</td>' +
            '<td>' + r.osszPontok + '</td><td class="small">' + esc(r.tipusok.join(', ') || '—') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Kompetencia-műhelyek</h3><ul class="prose compact">' +
        t.kompetenciak.map(function (r) { return '<li><a href="' + esc(r.link) + '">' + esc(r.cim) + '</a> – ' + esc(r.megjegyzes) + '</li>'; }).join('') + '</ul></div>';
    }

    if (tab === 'feladatok') {
      var ev = Number(query.ev || 2026);
      var resz = query.resz || '';
      var rows = t.feladatok.filter(function (x) { return (!query.ev || x.ev === ev) && (!resz || x.resz === resz); });
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Feladatinventár – ' + ev + '</h3>' +
        '<div class="row">' + [2024, 2025, 2026].map(function (y) {
          return '<a class="btn btn-sm ' + (y === ev ? 'btn-primary' : 'btn-ghost') + '" href="#/tort-vizsga?tab=feladatok&ev=' + y + (resz ? '&resz=' + resz : '') + '">' + y + '</a>';
        }).join('') + '</div>' +
        '<div class="row mt-2">' + ['', 'I', 'II'].map(function (r) {
          return '<a class="btn btn-sm ' + (r === resz ? 'btn-primary' : 'btn-ghost') + '" href="#/tort-vizsga?tab=feladatok&ev=' + ev + (r ? '&resz=' + r : '') + '">' + (r || 'Mindegyik') + '</a>';
        }).join('') + '</div>' +
        '<p class="small muted mt-2">' + rows.length + ' feladat. A pontok a feladatlap összesítő táblázatából származnak; a témakör tanári hozzárendelés.</p>' +
        '<table class="table"><thead><tr><th>Vizsga</th><th>#</th><th>Rész</th><th>Pont</th><th>Téma</th><th>Típus</th><th>Oldal</th><th>Forrás</th></tr></thead><tbody>' +
        rows.map(function (x) {
          var topic = TOPIC_BY_ID[x.primary_topic];
          return '<tr><td>' + x.ev + ' ' + esc(x.idoszak) + '</td><td>' + x.feladatszam + '</td><td>' + x.resz + '</td><td><b>' + x.pont + '</b></td>' +
            '<td>' + esc(x.tema) + (topic ? '<br><small><a href="#/tananyag/' + esc(topic.id) + '">' + esc(topic.title) + ' →</a></small>' : '') + '</td>' +
            '<td class="small">' + esc(x.feladattipus) + '</td><td>' + (x.oldal_feladatlap || '—') + '</td><td>' + mvLink(x.url_feladatlap, 'PDF') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }

    if (tab === 'esszek') {
      var eType = query.tipus || '';
      var esszek = t.vizsgaEsszek.filter(function (x) { return !eType || x.tipus === eType; });
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">24 valós vizsgaesszé – tanári mintamegoldással</h3>' +
        '<div class="chips">' + ['', 'rövid', 'hosszú'].map(function (x) {
          return '<a class="chip ' + (x === eType ? 'active' : '') + '" href="#/tort-vizsga?tab=esszek' + (x ? '&tipus=' + encodeURIComponent(x) : '') + '">' + (x || 'Mindegyik') + '</a>';
        }).join('') + '</div>' +
        '<p class="small muted mt-2">A mintamegoldások saját tanári minták, nem hivatalos megoldások; mindegyik a hivatalos szókeretek között van. Az értékelés az OH útmutatója szerint történik.</p>';
      esszek.forEach(function (e) {
        html += '<details class="exp-item mt-1"><summary><span class="exp-num">' + e.feladatszam + '</span>' +
          '<span class="exp-title">' + e.ev + ' ' + esc(eidoszakHun(e.idoszak)) + ' · ' + esc(e.cim) + '</span>' +
          badge(e.tipus + ' · ' + e.pont + ' pont', 'badge-outline') + '</summary><div class="exp-body">' +
          '<p class="small"><b>Típus:</b> ' + esc(e.hatokor) + ' történelem, ' + esc(e.korszak) + ' · <b>Terjedelem:</b> ' + esc(e.terjedelem) + ' · <b>Szavak:</b> ' + e.szavak + '</p>' +
          '<p class="small">' + esc(e.tema) + '</p>' +
          '<h4>Saját tanári mintamegoldás</h4><div class="prose">' + esc(e.minta) + '</div>' +
          '<p class="tiny muted">' + esc(e.minState) + '</p>' +
          '<p class="tiny muted">Forrás: Oktatási Hivatal, ' + e.ev + ' ' + esc(eidoszakHun(e.idoszak)) +
          ' középszintű írásbeli vizsga, ' + e.feladatszam + '. feladat, ' + e.forras.feladat + '. ' +
          mvLink(e.forras.feladatlap, 'feladatlap') + ' · ' + mvLink(e.forras.utmutato, 'útmutató') + '</p>' +
          '</div></details>';
      });
      html += '</div>';
    }

    if (tab === 'utvonal') {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Időrendi tanulási útvonal – egy témakör egyszerre</h3>' +
        '<p class="small muted">A „Következő témakör” gomb csak a tanulási sorrendet vezérli; minden témakört el kell végezni, és nem kell engedélyt kérni a folytatáshoz.</p>' +
        '<table class="table"><thead><tr><th>#</th><th>Téma</th><th>Előfeltétel</th><th>Cél</th><th>Lépések</th><th>Ismétlés</th></tr></thead><tbody>' +
        t.tanulasiUtvonal.map(function (u) {
          var tp = TOPIC_BY_ID[u.topic];
          return '<tr><td>' + u.sorszam + '</td><td>' + (tp ? '<a href="#/tananyag/' + esc(u.topic) + '">' + esc(tp.title) + '</a>' : esc(u.topic)) + '</td>' +
            '<td class="small">' + esc((u.elofeltetel || []).map(function (id) { var p = TOPIC_BY_ID[id]; return p ? p.title : id; }).join(', ') || '—') + '</td>' +
            '<td class="small">' + esc(u.cel) + '</td><td class="small">' + esc((u.lepesek || []).join(' → ')) + '</td>' +
            '<td class="small">' + esc(u.ismetles) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }

    if (tab === 'korlatok') {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Módszer, számítás és korlátok</h3>' +
        '<p class="small">' + esc(t.szamolas.nevezo) + ' vizsga; I. rész ' + esc(t.szamolas.rovidPontok) +
        ' pont; II. rész ' + esc(t.szamolas.esszePontok) + '. ' + esc(t.szamolas.forras) + '</p>' +
        '<ul class="prose compact">' + t.korlatok.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Adatfájlok</h3><ul class="prose compact">' +
        '<li><code>helyi forrás (2.0: nem mellékelt)</code> – 96 feladat, forráslinkkel.</li>' +
        '<li><code>helyi forrás (2.0: nem mellékelt)/csv/json</code> – 108 pontos lefedettségi mátrix.</li>' +
        '<li><code>helyi forrás (2.0: nem mellékelt)</code> – a 25 tétel szó szerinti importja.</li></ul></div>';
    }
    return html;
  }
  function eidoszakHun(s) { return s === 'tavasz' ? 'tavasz' : s === 'ősz' ? 'ősz' : s; }

  /* Magyar középszint – ellenőrzett vizsgaadatok, prioritások, A–E tananyag.
     Az itt megjelenő adatok a magyar-vizsga.js generált adatcsomagból jönnek;
     a nyelvtani leckéket és a szóbeli tételeket nem érintik. */
  function mvHref(url) {
    if (!url) return "";
    return /^https?:\/\//i.test(url) ? url : fileUrl(url);
  }
  function mvLink(url, label) {
    if (!url) return "—";
    var ext = /^https?:\/\//i.test(url);
    return '<a href="' + esc(mvHref(url)) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(label || "Forrás") + "</a>";
  }
  function mvPoints(list) {
    if (!Array.isArray(list)) return "—";
    return list.map(function (x) { return esc(x.ev + " " + x.idoszak + ": " + x.pont); }).join(" · ");
  }
  function viewMagyarVizsga(query) {
    if (!VIZSGA) {
      return emptyState("ℹ", "Nincs magyar vizsgaadat", "A vizsgaadat-csomag nem töltődött be.", '<a class="btn btn-ghost" href="#/dashboard">Vezérlőpult</a>');
    }
    if (state.subject !== "magyar-kozep") {
      return emptyState("🎯", "Magyar nyelv és irodalom – középszint", "Ez az oldal a magyar középszintű vizsgára vonatkozik. Válassz tantárgyként Magyar nyelv és irodalmat.", '<a class="btn btn-primary" href="#/">Tantárgyak</a>');
    }
    var tabs = [
      { id: "attekintes", label: "Áttekintés és pontok" },
      { id: "rangsor", label: "Prioritási rangsor" },
      { id: "vizsgak", label: "Feladatinventár" },
      { id: "tananyag", label: "Tanulási útvonal és A–D" },
      { id: "forrasok", label: "9 PDF feldolgozása" },
      { id: "gyakorlas", label: "E) Nehezedő gyakorlás" }
    ];
    var tab = query.tab || "attekintes";
    if (!tabs.some(function (x) { return x.id === tab; })) tab = "attekintes";
    var html = pageHead("Magyar nyelv és irodalom · középszint", "Vizsga, prioritások és feltérképezett gyakorlás",
      "A 2024-es hivatalos követelmény és hat ellenőrzött vizsga (2024–2026 tavasz/ősz) alapján. A rangsor nem előrejelzés.");
    html += '<div class="tabs">' + tabs.map(function (x) {
      return '<a class="tab ' + (tab === x.id ? "active" : "") + '" href="#/magyar-vizsga?tab=' + x.id + '">' + esc(x.label) + "</a>";
    }).join("") + "</div>";

    if (tab === "attekintes") {
      var p = VIZSGA.ponteloszlas;
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Pontok és levonások – középszint</h3>' +
        '<div class="prose small">' + esc(p.ido) + " · összesen " + p.ossz + " pont. " + esc(p.nem_bontando) + "</div>" +
        '<table class="table" style="margin-top:10px"><thead><tr><th>Rész</th><th>Pont</th><th>Részpontozás</th><th>Forrás</th></tr></thead><tbody>' +
        p.sorok.map(function (r) {
          return "<tr><td>" + esc(r.nev) + "</td><td><b>" + (r.tipus === "levonas" ? "–" : "") + r.pont + "</b> " + (r.tipus === "levonas" ? "levonás" : "pont") + "</td><td>" + esc(r.reszpontozas) + "</td><td>" + esc(r.forras) + "</td></tr>";
        }).join("") + "</tbody></table>" +
        '<p class="tiny muted">A feladatlap pontjai és a levonások külön adatok: a 100 pont a részek összege, amiből a hibákért legfeljebb 8 + 2 pontot vonnak le.</p></div>';
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">' + esc(p.emelt_kulonbség.cim) + '</h3><div class="callout">' + esc(p.emelt_kulonbség.szoveg) + "</div>" +
        '<ul class="prose compact">' + p.emelt_kulonbség.emelt_sorok.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
        '<p class="tiny muted">Forrás: ' + esc(p.emelt_kulonbség.forras) + "</p></div>";
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Módszer és mintanagyság</h3><div class="prose">' + esc(VIZSGA.modszer) + "</div>" +
        '<p class="small">Minta: <b>n = ' + VIZSGA.vizsgak.length + " vizsgaalkalom</b> (12 PDF).</p>" +
        '<table class="table"><thead><tr><th>Év</th><th>Időszak</th><th>Azonosító</th><th>Dátum</th><th>Feladatlap</th><th>Útmutató</th><th>Státusz</th></tr></thead><tbody>' +
        VIZSGA.vizsgak.map(function (v) {
          return "<tr><td>" + v.ev + "</td><td>" + esc(v.idoszak) + "</td><td>" + esc(v.id) + "</td><td>" + esc(v.datum) + "</td><td>" + mvLink(v.url_fl, "PDF") + "</td><td>" + mvLink(v.url_ut, "PDF") + "</td><td>" + esc(v.statusz) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">A rangsor korlátja</h3><div class="prose">' +
        '<p>Hat vizsga kis minta: a korábbi előfordulás nem garantálja a következő vizsga tartalmát. Nem közölünk százalékot, biztos pontot, várható értéket vagy előrejelzést.</p>' +
        '<p>Ugyanaz a pont több készségnél is szerepelhet (egy feladat több készséget mér); a II/A és a II/B feladat egymás alternatívája.</p></div>' +
        '<ul class="prose compact">' + VIZSGA.anomaliak.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul></div>";
    }

    if (tab === "rangsor") {
      var gen = VIZSGA.rangsor.filter(function (r) { return r.kategoria === "általános készség"; });
      var konk = VIZSGA.rangsor.filter(function (r) { return r.kategoria !== "általános készség"; });
      function rankTable(rows, limit) {
        var shown = rows.slice().sort(function (a, b) {
          return b.vizsgak_szama - a.vizsgak_szama || (b.pont_per_vizsga || []).length - (a.pont_per_vizsga || []).length || (a.neu || "").localeCompare(b.neu || "", "hu");
        }).slice(0, limit || rows.length);
        return '<table class="table"><thead><tr><th>#</th><th>Téma / készség</th><th>Vizsgák</th><th>Feladatok</th><th>Pontok vizsgánként</th><th>Rész</th><th>Korlát</th></tr></thead><tbody>' +
          shown.map(function (r) {
            return "<tr><td>" + (r.rang || "—") + "</td><td>" + esc(r.neu) + "</td><td><b>" + r.vizsgak_szama + "/6</b></td><td>" + r.feladatok_szama + "</td><td>" + mvPoints(r.pont_per_vizsga) + "</td><td>" + esc((r.reszek || []).join(", ")) + "</td><td class=\"small\">" + esc(r.limitacio) + "</td></tr>";
          }).join("") + "</tbody></table>";
      }
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Ismétlődő alapkészségek (szerzőktől függetlenül)</h3>' +
        '<p class="small muted">Először előfordulás, majd pontok szerint. A külön készségterületek: szövegértés, fogalomfelismerés, műértelmezés, nyelvhelyesség.</p>' + rankTable(gen) + "</div>";
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Konkrét szerzők, művek, korszakok</h3>' +
        '<p class="small muted">Ez a lista nem azonos a tananyag fontossági sorrendjével; a hivatalos követelmény itt is irányadó. Első 30 sor a megjelenített 76-ból.</p>' + rankTable(konk, 30) + "</div>";
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Források ellenőrzése</h3><p class="small">' +
        'Minden sorhoz tartozik év, időszak, feladatszám, pont, részpontozás, követelménypont és forrásoldal: lásd a Feladatinventár fülön és az <code>helyi forrás (2.0: nem mellékelt)</code> fájlt.</p></div>';
    }

    if (tab === "vizsgak") {
      var ev = Number(query.ev || 2026);
      var resz = query.resz || "";
      var rows = VIZSGA.feladatok.filter(function (x) {
        return (!query.ev || x.ev === ev) && (!resz || x.resz === resz);
      });
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Feladatinventár – ' + ev + '</h3>' +
        '<div class="row">' + [2024, 2025, 2026].map(function (y) {
          return '<a class="btn btn-sm ' + (y === ev ? "btn-primary" : "btn-ghost") + '" href="#/magyar-vizsga?tab=vizsgak&ev=' + y + (resz ? "&resz=" + encodeURIComponent(resz) : "") + '">' + y + "</a>";
        }).join("") + "</div>" +
        '<div class="row mt-2">' + ["", "I/A", "I/B", "II/A", "II/B"].map(function (r) {
          return '<a class="btn btn-sm ' + (r === resz ? "btn-primary" : "btn-ghost") + '" href="#/magyar-vizsga?tab=vizsgak&ev=' + ev + (r ? "&resz=" + encodeURIComponent(r) : "") + '">' + (r || "Mindegyik") + "</a>";
        }).join("") + "</div>" +
        '<p class="small muted" style="margin-top:10px">' + rows.length + " részfeladat. A hosszú bázisszövegeket nem másoljuk; rövid összefoglaló és eredeti forráslink szerepel.</p>" +
        '<table class="table"><thead><tr><th>Vizsga</th><th>Rész</th><th>Feladat</th><th>Pont</th><th>Típus és téma</th><th>Részpontozás</th><th>Követelmény</th><th>Forrás</th></tr></thead><tbody>' +
        rows.map(function (x) {
          return "<tr><td>" + x.ev + " " + esc(x.vizsgaidoszak) + "</td><td>" + esc(x.resz) + "</td><td>" + esc(x.feladatszam) + "</td><td>" + x.eredeti_pont + "</td><td>" + esc(x.feladattipus) + " – " + esc(x.primary_skill_tema) + "</td><td>" + esc(x.javito_pontosszegzes) + "</td><td>" + esc((x.erintett_kovetelmenypont || []).join(", ")) + "</td><td>" + esc(x.forras_oldal && x.forras_oldal.feladatlap_pdf ? "fl " + x.forras_oldal.feladatlap_pdf + ". o.; út " + x.forras_oldal.utmutato_pdf + ". o." : "—") + "<br>" + mvLink(x.url_utmutato || x.url_feladatlap, "útmutató") + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    }

    if (tab === "tananyag") {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Vezetett tanulási útvonal – a rangsor első témájával kezdve</h3>' +
        '<p class="small muted">A rangsorból bármelyik témát választhatod: a vezetett sorrend nem zár el más anyagot. Minden témánál: lecke → aktív felidézés → gyakorlás → hibaelemzés → ismétlés.</p>' +
        '<table class="table"><thead><tr><th>Téma</th><th>Idő</th><th>Előfeltétel</th><th>Cél</th><th>Lépések</th><th>Önellenőrzés</th><th>Ismétlés</th></tr></thead><tbody>' +
        VIZSGA.tanulasiUtvonal.map(function (u, i) {
          var topic = TOPIC_BY_ID[u.topic];
          return "<tr><td><b>" + (i + 1) + ".</b> " + (topic ? '<a href="#/tananyag/' + esc(u.topic) + '">' + esc(topic.title) + "</a>" : esc(u.topic)) + "</td><td>" + esc(u.ido) + "</td><td>" + esc((u.elofeltetel || []).join(", ") || "—") + "</td><td>" + esc(u.cel) + "</td><td>" + esc((u.lepesek || []).join(" → ")) + "</td><td>" + esc((u.onellenorzo || []).join(" ")) + "</td><td>" + esc(u.ismetles) + "</td></tr>";
        }).join("") + "</tbody></table></div>";

      html += '<div class="card card-pad mt-2"><h3 class="mt-0">A) Gyakori vizsgakérdések és alapfogalmak</h3>' +
        '<p class="small muted">A fogalom eredete jelölve: követelmény / vizsgaminta / mindkettő. A mintából származó fogalom nem „biztos pont”.</p>' +
        '<table class="table"><thead><tr><th>Fogalom</th><th>Meghatározás</th><th>Példa</th><th>Eredet</th><th>Forrás</th></tr></thead><tbody>' +
        VIZSGA.fogalmak.map(function (f) {
          var cls = f.eredet === "követelmény" ? "badge-green" : (f.eredet === "vizsgaminta" ? "badge-amber" : "badge-brand");
          return "<tr><td><b>" + esc(f.fogalom) + "</b></td><td>" + esc(f.def) + "</td><td>" + esc(f.peld) + "</td><td>" + badge(esc(f.eredet), cls) + "</td><td class=\"small\">" + esc(f.forras) + "</td></tr>";
        }).join("") + "</tbody></table>" +
        '<h4 class="mt-2">Memoriterajánló – jogszerű szövegforrással</h4><table class="table"><thead><tr><th>Szerző</th><th>Cím</th><th>Miért fontos</th><th>Követelménykapcsolat</th><th>Szöveg</th><th>Státusz</th></tr></thead><tbody>' +
        VIZSGA.memoriterek.map(function (m) {
          return "<tr><td>" + esc(m.szerzo) + "</td><td>" + esc(m.cim) + "</td><td>" + esc(m.miert) + "</td><td>" + esc(m.kapcsolat) + "</td><td>" + mvLink(m.url, "Teljes szöveg") + "</td><td class=\"small\">" + esc(m.statusz) + "</td></tr>";
        }).join("") + "</tbody></table>" +
        '<p class="tiny muted">Csak rövid, indokolt részletet idézzünk pontos forrással; a teljes verset a fenti jogszerű forrásban olvasd el.</p></div>';

      html += '<div class="card card-pad mt-2"><h3 class="mt-0">B) Szöveggyűjtemény-kalauz</h3><div class="callout">' + esc(VIZSGA.szoveuggyj.allitas) + "</div>" +
        '<p class="small">Forrás: ' + esc(VIZSGA.szoveuggyj.forras) + "</p>" +
        '<table class="table"><thead><tr><th>Kötet</th><th>Évfolyam</th><th>Kiadás</th><th>Katalógus</th><th>Teljes kötet</th><th>Státusz</th></tr></thead><tbody>' +
        VIZSGA.szoveuggyj.konyvek.map(function (k) {
          return "<tr><td>" + esc(k.cim) + "</td><td>" + esc(k.evfolyam) + "</td><td>" + esc(k.kiadas) + "</td><td>" + mvLink(k.url, "Katalógus") + "</td><td>" + mvLink(k.teljes, "PDF") + "</td><td class=\"small\">" + esc(k.statusz) + "</td></tr>";
        }).join("") + "</tbody></table>" +
        '<p class="small">' + esc(VIZSGA.szoveuggyj.nem_ellenorzott) + "</p>" +
        '<h4 class="mt-2">Gyakorlati keresés</h4><ol class="prose compact">' + VIZSGA.szoveuggyj.kereses.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol></div>";

      var check = VIZSGA.ellenorzoListak;
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">C) Elemzési ellenőrzőlisták</h3>';
      [["Vers", check.vers], ["Próza / novella", check.proza], ["Dráma", check.drama]].forEach(function (pair) {
        html += '<h4 class="mt-2">' + esc(pair[0]) + "</h4><table class=\"table\"><thead><tr><th>Mit figyelj?</th><th>Szövegbeli bizonyíték</th><th>Mit jelenthet?</th><th>Kapcsolás az értelmezéshez</th></tr></thead><tbody>" +
          pair[1].map(function (s) {
            return "<tr><td>" + esc(s.mit) + "</td><td>" + esc(s.bizonyitek) + "</td><td>" + esc(s.jelentes) + "</td><td>" + esc(s.kapcsolas) + "</td></tr>";
          }).join("") + "</tbody></table>";
      });
      html += '<p class="tiny muted">A puszta életrajzi adatolás és a cselekmény-összefoglalás önmagában nem elemzés.</p></div>';

      html += '<div class="card card-pad mt-2"><h3 class="mt-0">D) Pontvesztési hibák és javításuk</h3>' +
        '<table class="table"><thead><tr><th>Hiba</th><th>Javítási módszer</th><th>Hivatalos értékelési szempont</th><th>Forrás</th></tr></thead><tbody>' +
        VIZSGA.hibak.map(function (h) {
          return "<tr><td>" + esc(h.hiba) + "</td><td>" + esc(h.javitas) + "</td><td>" + esc(h.szempont) + "</td><td class=\"small\">" + esc(h.forras) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    }

    if (tab === "forrasok") {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">A forrásmappa mind a 9 PDF-je – feldolgozási mátrix</h3>' +
        '<p class="small">' + esc(VIZSGA.forrasJelolesMinta) + "</p>" +
        '<table class="table"><thead><tr><th>Fájl</th><th>Oldalszám</th><th>Releváns oldalak</th><th>Feldolgozott témák</th><th>Felhasználás</th><th>Jelölés helye az appban</th><th>Státusz</th><th>OCR / vizuális</th></tr></thead><tbody>' +
        VIZSGA.forrasPdfk.map(function (f) {
          return "<tr><td>" + esc(f.fajl) + "</td><td>" + f.oldalak + "</td><td class=\"small\">" + esc(f.relevans_oldalak || "—") + "</td><td>" + esc((f.temak || []).join(", ")) + "</td><td>" + esc(f.Felhasznalas) + "</td><td>" + esc(f.hely) + "</td><td>" + esc(f.statusz) + "</td><td>" + esc(f.ocr) + " / " + esc(f.vizualis) + "</td></tr>";
        }).join("") + "</tbody></table>" +
        '<p class="small muted">Szövegkinyerés: PyMuPDF, oldalankénti UTF-8; ékezethiba és U+FFFD helyettesítő karakter nem fordult elő. A könyv nem helyettesíti a hivatalos követelményt: eltérés esetén a 2024-es követelmény az irányadó (lásd az auditot).</p></div>';
    }

    if (tab === "gyakorlas") {
      var levels = ["könnyű", "közepes", "nehéz"];
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">E) Nehezedő gyakorlás – 16 új, adaptált feladat</h3>' +
        '<p class="small muted">A feladatok a meglévő témák Feladatok fülén is megjelennek, egyedi <code>vizsga-</code> azonosítóval. Minden feladat eredeti pontértéke és eredete fel van tüntetve. A 20 pontos irodalmi feladatlap külön típus, nem reflektáló szöveg.</p>';
      levels.forEach(function (level) {
        var items = VIZSGA.gyakorlas.filter(function (g) { return g.szint === level; });
        html += '<h4 class="mt-2">' + esc(level) + " (" + items.length + " feladat)</h4>";
        items.forEach(function (g) {
          var topic = TOPIC_BY_ID[g.topic];
          html += '<div class="callout" style="margin:0 0 8px"><div class="row" style="gap:6px">' + badge(g.area === "h-nyelv" ? "Nyelvtan" : "Irodalom", g.area === "h-nyelv" ? "badge-amber" : "badge-brand") +
            badge(g.pont + " pont", "badge-outline") + badge("adaptált", "badge-outline") + "</div>" +
            '<p style="margin:6px 0 0"><b>' + esc(g.q) + "</b></p>" +
            '<p class="small" style="margin:6px 0 0"><b>Mintamegoldás:</b> ' + esc(g.answer) + "</p>" +
            '<p class="small" style="margin:6px 0 0"><b>Pontozás:</b> ' + esc(g.reszpontozas) + "</p>" +
            '<p class="tiny muted" style="margin:6px 0 0">' + esc(g.explain) + "</p>" +
            '<p class="tiny muted" style="margin:6px 0 0">Eredet: ' + g.eredet.ev + " " + esc(g.eredet.idoszak) + " · " + esc(g.eredet.feladat) + " · " + mvLink(g.eredet.url, "eredeti feladat") + " · " + esc(g.eredet.oldal) + " · " + esc(g.eredet.statusz) + "</p>" +
            '<p class="tiny muted" style="margin:6px 0 0">' + esc(g.forras) + (topic ? ' · <a href="#/tananyag/' + esc(g.topic) + '?tab=feladatok">Gyakorlás a témában →</a>' : "") + "</p></div>";
        });
      });
      html += '<p class="small muted">Az alkalmazás nem helyettesíti a tanári visszajelzést, és nem ígér konkrét eredményt; a mintamegoldások és rubrikák az önálló ellenőrzést segítik.</p></div>';
    }
    return html;
  }

  function viewTopic(id, query) {
    var view = $("#view");
    var t = TOPIC_BY_ID[id];
    if (!t) {
      view.innerHTML = emptyState("🧭", "Nincs ilyen témakör", "A keresett téma nem szerepel a követelmények között.", '<a class="btn btn-ghost" href="#/tananyag">Vissza a tananyaghoz</a>');
      document.title = "Nem található – Érettségi 2027";
      return;
    }
    state.lastTopic = id;
    save();

    var c = contentFor(id);
    var area = areaOf(t);
    var tab = query.tab || "tananyag";
    var tabs = [
      { id: "tananyag", label: "Tananyag" },
      { id: "attekintes", label: "Áttekintés" },
      { id: "eloteszt", label: "Előteszt", count: c ? c.pretest.length : 0 },
      { id: "visszahivo", label: "Visszahívás", count: c ? c.recall.length : 0 },
      { id: "fogalmak", label: "Kulcsfogalmak", count: c ? c.keyTerms.length : 0 },
      { id: "kartyak", label: "Kártyák", count: c ? c.flashcards.length : 0 },
      { id: "kiserletek", label: "Kísérletek", count: c ? c.experiments.length : 0 },
      { id: "feladatok", label: "Feladatok", count: c ? c.practice.length : 0 },
      { id: "kovetelmeny", label: "Követelmény" },
      { id: "forrasok", label: "Források" }
    ];
    var valid = tabs.some(function (x) { return x.id === tab; });
    if (!valid) tab = "tananyag";

    var reqs = reqItems(t);
    var reqDone = reqDoneCount(t);
    var mastery = topicMastery(t);
    var srcs = topicSources(id);

    var html = '<div class="topic-hero">' +
      '<div class="eyebrow"><a href="#/tananyag">Tananyag</a> · ' + esc(area.title) + "</div>" +
      '<div class="spread" style="align-items:flex-start"><div style="min-width:0"><h1>' + esc(t.title) + "</h1>" +
      '<p class="summary">' + esc(t.summary) + "</p></div>" + ring(mastery, 84) + "</div>" +
      '<div class="topic-stats">' +
      '<div class="topic-stat"><strong>' + t.weight + "</strong>súly</div>" +
      '<div class="topic-stat"><strong>' + fmtMinutes(t.minutes) + "</strong>tervezett idő</div>" +
      '<div class="topic-stat"><strong>' + reqDone + " / " + reqs.length + "</strong>követelmény kész</div>" +
      '<div class="topic-stat"><strong>' + srcs.length + "</strong>forrás</div>" +
      '<div class="topic-stat"><strong data-mastery>' + mastery + "%</strong>elsajátítás</div>" +
      "</div>" +
      '<div class="row mt-2">' + (t.hasContent ? '<a class="btn btn-primary btn-sm" href="#/ismetles?topic=' + id + "&start=1\">" + icon("cards", 15) + " Kártyák</a>" : "") +
      '<a class="btn btn-ghost btn-sm" href="#/gyakorlas?topic=' + id + (t.hasContent ? "&start=1" : "") + '">' + icon("target", 15) + " Feladatok</a>" +
      '<a class="btn btn-ghost btn-sm" href="#/kovetelmenyek">Követelmény</a>' +
      ((state.subject === "magyar-kozep" && VIZSGA) ? '<button type="button" class="btn btn-ghost btn-sm" data-action="vizsga-next" data-topic="' + esc(id) + '">Következő témakör</button>' : "") +
      ((state.subject === "tortenelem-kozep" && tortAdat()) ? '<button type="button" class="btn btn-ghost btn-sm" data-action="tort-next" data-topic="' + esc(id) + '">Következő témakör</button>' : "") +
      (t.hasContent ? '<span class="badge badge-brand">Teljes tananyag</span>' : '<span class="badge badge-outline">Vázlat – követelmény + források</span>') +
      "</div></div>";

    html += '<div class="tabs">' + tabs.map(function (x) {
      var href = "#/tananyag/" + id + (x.id === "tananyag" ? "" : "?tab=" + x.id);
      return '<a class="tab ' + (tab === x.id ? "active" : "") + '" href="' + href + '">' + esc(x.label) +
        (x.count ? ' <span class="tiny muted">' + x.count + "</span>" : "") + "</a>";
    }).join("") + "</div>";

    if (tab === "tananyag") html += topicTheoryHtml(t, c);
    else if (tab === "attekintes") html += topicOverviewHtml(t, c);
    else if (tab === "eloteszt") html += topicPretestHtml(t, c);
    else if (tab === "visszahivo") html += topicRecallHtml(t, c);
    else if (tab === "fogalmak") html += topicTermsHtml(t, c);
    else if (tab === "kartyak") html += topicCardsHtml(t, c);
    else if (tab === "kiserletek") html += topicExperimentsHtml(t, c);
    else if (tab === "feladatok") html += topicPracticeHtml(t, c);
    else if (tab === "kovetelmeny") html += topicRequirementsHtml(t);
    else if (tab === "forrasok") html += topicSourcesHtml(t, srcs);

    if (state.subject === "tortenelem-kozep") html += tortTopicHtml(t);

    view.innerHTML = html;
    if (query.lesson) {
      var target = $$("[data-section-card]", view).filter(function (el) {
        return el.getAttribute("data-section-card") === query.lesson;
      })[0];
      if (target) {
        try { target.scrollIntoView({ block: "start" }); } catch (e) {}
        target.classList.add("lesson-target");
      }
    }
    document.title = appTitle(t.title);
  }

  /* Áttekintő, előteszt és visszahívás – új tanulást segítő nézetek. */
  function sourceLinksHtml(list) {
    if (!list || !list.length) return "";
    return '<ul class="source-links">' + list.map(function (s) {
      var path = s.path || "";
      var href = /^https?:/i.test(path) ? path : fileUrl(path);
      return '<li>' + (path ? '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label || path) + "</a>" : esc(s.label || "")) +
        (s.covers ? ' <span class="tiny muted">– ' + esc(s.covers) + "</span>" : "") + "</li>";
    }).join("") + "</ul>";
  }
  function bulletListHtml(items, cls) {
    if (!items || !items.length) return "";
    return '<ul class="' + (cls || "prose") + '">' + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  function prereqLinksHtml(list) {
    if (!list || !list.length) return '<p class="small muted">Nincs külön előfeltétel – a követelmény alapjairól indul.</p>';
    return '<div class="link-grid">' + list.map(function (p) {
      return '<a class="link-card" href="#/tananyag/' + encodeURIComponent(p.id || "") + '"><b>' + esc(p.title || p.id) + "</b>" +
        (p.why ? '<span class="tiny muted">' + esc(p.why) + "</span>" : "") + "</a>";
    }).join("") + "</div>";
  }

  function tortTopicHtml(t) {
    var tdata = tortAdat();
    if (!tdata || state.subject !== 'tortenelem-kozep') return '';
    var row = tortRow(t.id);
    if (!row || row.elofordulas === undefined) return '';
    var supp = tdata.tamogatas[t.id] || {};
    var facts = tdata.tanyek[t.id] || {};
    var html = '';
    html += '<div class="card card-pad mt-2"><div class="spread"><h3 class="mt-0" style="font-size:18px">Vizsgastatisztika – 2024–2026, 6 vizsga</h3>' +
      tortCsillag(row.csillag) + '</div>' +
      '<div class="row" style="gap:18px;flex-wrap:wrap;margin-top:8px">' +
      '<div class="kpi"><strong>' + row.elofordulas + '</strong>vizsga</div>' +
      '<div class="kpi"><strong>' + row.rovidFeladatok + '</strong>rövid feladat (' + row.rovidPontok + ' pont)</div>' +
      '<div class="kpi"><strong>' + row.esszeFeladatok + '</strong>esszé (' + row.esszePontok + ' pont)</div>' +
      '<div class="kpi"><strong>' + row.osszPontok + '</strong>összpont</div></div>' +
      (row.feladatok && row.feladatok.length
        ? '<table class="table mt-2"><thead><tr><th>Vizsga</th><th>Feladat</th><th>Pont</th><th>Típus</th><th>Forrás</th></tr></thead><tbody>' +
          row.feladatok.map(function (r) {
            return '<tr><td>' + r.ev + ' ' + esc(eidoszakHun(r.idoszak)) + '</td><td>' + r.szam + '. ' + esc(r.tema) + '</td>' +
              '<td>' + r.pont + '</td><td class="small">' + esc(r.tipus) + '</td><td>' + (r.oldal ? r.oldal + '. o. · ' : '') + mvLink(r.url, 'PDF') + '</td></tr>';
          }).join('') + '</tbody></table>'
        : '<p class="small muted mt-2">A témakör a hat vizsgán nem szerepelt önálló feladatként. Ez nem jelentéktelenséget jelent, csak a minta hiányát.</p>') +
      '<p class="tiny muted">' + esc(tdata.szamolas.nevezo) + ' vizsga a nevező; a csillag nem előrejelzés. ' + esc(tdata.csillagSzabaly) + '</p>' +
      '<a class="btn btn-ghost btn-sm mt-2" href="#/tort-vizsga?tab=terkep">Teljes térkép és prioritások →</a></div>';
    html += '<div class="card card-pad mt-2"><h3 class="mt-0" style="font-size:18px">Ténycsomag – fogalmak, személyek, dátumok, topográfia</h3>' +
      '<h4>Fogalmak</h4><ul class="prose compact">' + (facts.fogalmak || []).map(function (x) {
        return '<li><b>' + esc(x.term || '') + '</b>: ' + esc(x.def || '') + '</li>';
      }).join('') + '</ul>' +
      '<h4>Személyek</h4><p>' + esc((facts.szemelyek || []).join(' · ') || '—') + '</p>' +
      '<h4>Fontos évszámok</h4><p>' + esc((facts.evszamok || []).join(' · ') || '—') + '</p>' +
      '<h4>Topográfia</h4><p>' + esc((facts.topografia || []).join(' · ') || '—') + '</p>' +
      '<p class="tiny muted">Forrás: ' + esc(facts.forras || '') + '</p></div>';
    if (supp.atlasz) {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0" style="font-size:18px">Atlasz-útmutatás</h3>' +
        '<p class="small">' + esc(supp.atlasz) + '</p>' +
        '<p class="tiny muted">' + esc(supp.atlaszForras) + '</p>' +
        '<div class="callout">A térképet a vizsgán használhatod; a térkép címét és oldalát a saját kiadású atlaszodban keresd meg.</div></div>';
    }
    if (supp.esszeStrateia) {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0" style="font-size:18px">Esszéstratégia és tipikus hibák</h3>' +
        '<p class="small">' + esc(supp.esszeStrateia) + '</p>' +
        '<h4 class="mt-2">Tipikus hibák</h4><ul class="prose compact">' + (supp.tipikusHibak || []).map(function (x) {
          return '<li>' + esc(x) + '</li>';
        }).join('') + '</ul>' +
        '<p class="tiny muted">' + esc(supp.rubrikaKapcsolat) + ' · ' + esc(tdata.rubrika.forras) + '</p></div>';
    }
    if (supp.gyakorlat && supp.gyakorlat.length) {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0" style="font-size:18px">Háromszintű gyakorlás</h3>';
      supp.gyakorlat.forEach(function (g) {
        html += '<details class="exp-item mt-1"><summary><span class="exp-num">' + esc(g.szint) + '</span>' +
          '<span class="exp-title">' + g.pont + ' pont</span></summary><div class="exp-body">' +
          '<p class="small">' + esc(g.utmutatas) + '</p><ol class="prose compact">' +
          (g.reszpontok || []).map(function (p) {
            return '<li><b>' + esc(p.q) + '</b> – ' + esc(p.a) + ' (' + p.pont + ' pont)</li>';
          }).join('') + '</ol>' +
          (g.feladatok || []).map(function (f) {
            return '<p class="small"><a href="' + esc(mvHref(f.url)) + '" target="_blank" rel="noopener">' +
              esc(f.ev + ' ' + eidoszakHun(f.idoszak) + ' · ' + f.szam + '. feladat · ' + f.cim + ' (' + f.pont + ' pont, ' + esc(f.tipus) + ')') + '</a></p>';
          }).join('') +
          '<p class="tiny muted">Forrás: ' + esc(g.forras) + '</p></div></details>';
      });
      html += '</div>';
    }
    if (supp.szobeli && supp.szobeli.length) {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0" style="font-size:18px">Kapcsolódó szóbeli tételek</h3><ul class="prose compact">' +
        supp.szobeli.map(function (s) {
          return '<li><a href="#/szobeli">' + esc(s.szam + '. ' + s.cim) + '</a></li>';
        }).join('') + '</ul></div>';
    }
    return html;
  }

  function topicStatsHtml(t) {
    if (!SORREND || !SORREND.statisztika || !SORREND.statisztika[t.id]) return "";
    var s = SORREND.statisztika[t.id];
    var entry = sorrendEntry(t.id);
    var prereq = entry && entry.elofeltetelek && entry.elofeltetelek.length
      ? entry.elofeltetelek.map(function (id) { var p = TOPIC_BY_ID[id]; return p ? esc(p.title) : esc(id); }).join(" · ")
      : "Belépő téma";
    var html = '<div class="card card-pad mt-2"><h3 class="mt-0">Vizsgastatisztika – 2024–2026, 6 ellenőrzött vizsga</h3>' +
      '<p class="small muted">Tanulási sorrend: ' + esc(entry ? entry.indoklas : "—") + " Előfeltétel: " + prereq + ".</p>" +
      '<div class="row" style="gap:18px;flex-wrap:wrap">' +
      '<div class="kpi"><strong>' + s.erintettVizsgakSzama + "/6</strong>vizsga</div>" +
      '<div class="kpi"><strong>' + s.erintettFeladatokSzama + "</strong>kapcsolódó feladat / részfeladat</div>" +
      '<div class="kpi"><strong>' + s.atlagEgyVizsga + "</strong>pont/vizsga (nevező: mind a 6 vizsga)</div>" +
      '<div class="kpi"><strong>' + s.atlagAThemeval + "</strong>átlag a témát tartalmazó vizsgákon</div>" +
      '<div class="kpi"><strong>' + s.pontTartomany[0] + "–" + s.pontTartomany[1] + "</strong>ponttartomány vizsgánként</div>" +
      "</div>";
    if (s.tobb_tema && s.tobb_tema.length) {
      html += '<p class="tiny muted">További érintett témák: ' + s.tobb_tema.map(function (id) { var p = TOPIC_BY_ID[id]; return p ? esc(p.title) : esc(id); }).join(" · ") + "</p>";
    }
    html += '<h4 class="mt-2">Ellenőrzött részletek</h4><table class="table"><thead><tr><th>Év / időszak</th><th>Rész / feladat</th><th>Pont</th><th>Részpontozás</th><th>Követelmény / készség</th><th>Forrás</th></tr></thead><tbody>' +
      s.reszletek.map(function (r) {
        return "<tr><td>" + r.ev + " " + esc(r.idoszak) + "</td><td>" + esc(r.resz) + " / " + esc(r.feladatszam) + "</td><td>" + r.pont + "</td><td>" + esc(r.reszpontozas) + "</td><td>" + esc((r.kovetelmeny || []).join(", ")) + " · " + esc((r.keszseg || []).join(", ")) + "</td><td>" + mvLink(r.url, "útmutató") + "</td></tr>";
      }).join("") + "</tbody></table>" +
      '<p class="tiny muted">' + esc(SORREND.szamolas.korlat) + " " + esc(SORREND.szamolas.alternativa) + " " + esc(SORREND.szamolas.levonasok) + " " + esc(SORREND.szamolas.forras) + "</p></div>";
    var skills = [];
    Object.keys(SORREND.keszsegStatisztika).forEach(function (code) {
      var sk = SORREND.keszsegStatisztika[code];
      if (sk.reszletek.some(function (r) { return s.reszletek.some(function (x) { return x.ev === r.ev && x.feladatszam === r.feladatszam && x.resz === r.resz; }); })) {
        skills.push(code + " – " + sk.nev + ": " + sk.erintettVizsgakSzama + "/6 vizsga, " + sk.atlagEgyVizsga + " pont/vizsga");
      }
    });
    if (skills.length) {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Kapcsolódó készségterületek</h3><ul class="prose compact">' +
        skills.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
        '<p class="tiny muted">A szövegértés külön készségterület; nem soroljuk automatikusan az irodalomhoz vagy a nyelvtanhoz.</p></div>';
    }
    return html;
  }

  function topicOverviewHtml(t, c) {
    var m = (c && c.meta) || {};
    var pre = state.pretests[t.id];
    var html = '<section class="card card-pad"><div class="eyebrow">Témakör áttekintő</div>' +
      '<h2 class="mt-0" style="font-size:21px">' + esc(t.title) + "</h2>" +
      '<div class="chips mt-1"><span class="chip">' + (isEmelt() ? "Emelt szint" : "Középszint") + "</span>" +
      '<span class="chip">≈ ' + fmtMinutes(m.estimatedMinutes || t.minutes) + "</span>" +
      '<span class="chip">' + (c ? c.sections.length : 0) + " lecke</span>" +
      '<span class="chip">' + (c ? c.practice.length : 0) + " feladat</span></div>" +
      '<p class="small muted mt-2">' + esc(t.summary || "") + "</p></section>";
    html += topicStatsHtml(t);
    html += '<div class="grid grid-2 mt-2"><div class="card card-pad"><h3 class="mt-0">Tanulási célok</h3>' +
      bulletListHtml(m.objectives, "prose compact") +
      '<h4 class="mt-2">Mit kell már tudni?</h4>' + prereqLinksHtml(m.prerequisites) + "</div>" +
      '<div class="card card-pad"><h3 class="mt-0">Ajánlott útvonal</h3>' +
      (m.route && m.route.length ? '<ol class="prose compact">' + m.route.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ol>" : '<p class="small muted">A leckék sorrendben épülnek egymásra.</p>') +
      '<h4 class="mt-2">A témakör röviden</h4>' + bulletListHtml(m.overview, "prose compact") + "</div></div>";
    if (pre) {
      html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">Diagnosztikus előteszt</h3>' +
        '<p class="small muted" style="margin:0">' + fmtDate(parseISO(pre.date)) + " · " + pre.score + " / " + pre.total + " helyes</p></div>" +
        progress(pct(pre.score, pre.total)) + "</div></div>";
    }
    html += '<div class="card card-pad mt-2"><h3 class="mt-0">Források, amelyekre ez a feldolgozás épül</h3>' +
      sourceLinksHtml(m.sources) +
      (subject().requirementUrl ? '<p class="tiny muted">Hivatalos követelmény: <a href="' + esc(subject().requirementUrl) + '" target="_blank" rel="noopener noreferrer">2024-es részletes követelmény</a> · ' + esc(areaOf(t).title) + ".</p>" : "") +
      '<div class="row mt-2"><a class="btn btn-primary btn-sm" href="#/eloteszt?topic=' + t.id + '">Előteszt indítása</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/tananyag/' + t.id + '">Tananyag</a></div></div>';
    return html;
  }

  function topicPretestHtml(t, c) {
    var items = c ? c.pretest : [];
    var pre = state.pretests[t.id];
    var html = '<div class="card card-pad"><div class="spread"><div><h2 class="mt-0" style="font-size:20px">Diagnosztikus előteszt</h2>' +
      '<p class="small muted" style="margin:0">' + items.length + " pont. Nem osztályoz – csak megmutatja, hol érdemes elkezdeni.</p></div>" +
      badge(pre ? pre.score + " / " + pre.total : "Még nem írtad meg", pre ? "badge-brand" : "badge-outline") + "</div>";
    if (!items.length) {
      html += '<div class="todo-note mt-2">Ehhez a témához még nincs külön előteszt. A szokásos feladatokkal is elkezdhetsz.</div>';
    } else {
      html += '<div class="row mt-2"><a class="btn btn-primary" href="#/eloteszt?topic=' + t.id + '&start=1">' + icon("play", 16) + " Teszt indítása</a></div>" +
        '<h3 class="mt-3">A kérdések témái</h3><div class="stack mt-1">' + items.map(function (p, i) {
          return '<div class="tiny" style="padding:5px 0;border-bottom:1px solid var(--line)">' + (i + 1) + ". " + esc(p.q) + "</div>";
        }).join("") + "</div>";
    }
    html += '<div class="row mt-2"><a class="btn btn-ghost btn-sm" href="#/tananyag/' + t.id + '?tab=attekintes">Áttekintés</a></div></div>';
    return html;
  }

  function topicRecallHtml(t, c) {
    var items = c ? c.recall : [];
    var html = '<div class="card card-pad"><div class="spread"><div><h2 class="mt-0" style="font-size:20px">Visszahívó gyakorlás</h2>' +
      '<p class="small muted" style="margin:0">Lecke utáni rövid kérdések – fejből. A kémiai jelölés több formáját is elfogadjuk.</p></div>' +
      badge(items.length + " kérdés", "badge-brand") + "</div>";
    if (!items.length) {
      html += '<div class="todo-note mt-2">Ehhez a témához még nincs visszahívó kérdéssor. Használd a kártyákat.</div>';
    } else {
      var byLesson = {};
      items.forEach(function (r) { var k = r.lessonId || "egyéb"; (byLesson[k] = byLesson[k] || []).push(r); });
      html += '<div class="stack mt-2">' + Object.keys(byLesson).map(function (lid) {
        var sec = (c.sections || []).filter(function (s) { return s.id === lid; })[0];
        return '<div class="card card-soft"><div class="spread"><b>' + esc(sec ? sec.title : lid) + "</b>" +
          '<a class="btn btn-soft btn-sm" href="#/visszahivo?topic=' + t.id + '&lesson=' + encodeURIComponent(lid) + '&start=1">Indítás (' + byLesson[lid].length + ")</a></div>" +
          '<div class="mt-1">' + byLesson[lid].map(function (r) {
            return '<details style="padding:4px 0;border-bottom:1px solid var(--line)"><summary class="small">' + esc(r.q) + "</summary>" +
              '<p class="small muted" style="margin:5px 0 0">' + esc(r.a) + "</p></details>";
          }).join("") + "</div></div>";
      }).join("") + "</div>";
    }
    return html + "</div>";
  }

  function sourceMetaHtml(m) {
    if (!m) return "";
    return '<div class="source-tag"><b>' + esc(m.moduleNo + ". modul") + "</b> · " +
      esc(m.chapterId || "") + " " + esc(m.chapterTitle || "") +
      (m.processing ? ' · <span class="tiny muted">' + esc(m.processing) + "</span>" : "") +
      (m.reqIds && m.reqIds.length ? ' · <span class="tiny muted">Követelmény: ' + esc(m.reqIds.join(", ")) + "</span>" : "") +
      ' · <a href="#/modulok?view=modulok">Forráshely</a></div>';
  }
  function lessonLinksHtml(links) {
    if (!Array.isArray(links) || !links.length) return "";
    return '<div class="chips mt-1">' + links.slice(0, 5).map(function (l) {
      var href = "#/tananyag/" + encodeURIComponent(l.id || "");
      if (l.type === "lesson") href = "#/modulok?view=modulok";
      if (l.type === "task") href = "#/gyakorlas?start=1";
      return '<a class="chip" href="' + esc(href) + '">' + esc(l.label || l.id) + " →</a>";
    }).join("") + "</div>";
  }
  /* Mateking – csak egyenként megnyitott, cím szerint ellenőrzött oldalak. */
  function matekingHtml(list) {
    if (!list || !list.length) return "";
    return '<section class="card card-pad mt-2 mateking-box"><div class="eyebrow">Kapcsolódó Mateking-lecke</div>' +
      list.map(function (m) {
        var verified = m.status === "ellenőrzött";
        return '<a class="mateking-link" href="' + esc(m.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="mk-title">' + esc(m.title) + "</span>" +
          '<span class="mk-meta">' + (verified ? "Ellenőrizve: " + esc(m.verified || "") : esc(m.title)) +
          (m.loginRequired ? " · belépés szükséges" : "") + "</span>" +
          '<span class="mk-badge ' + (verified ? "ok" : "warn") + '">' + (verified ? "Témához rendelt oldal" : "Általános kurzusoldal") + "</span>" +
          "</a>";
      }).join("") +
      '<p class="tiny muted">Külső link, új böngészőlapon nyílik; a Mateking munkamenetét a böngésző őrzi. Az alkalmazás nem tárol felhasználói adatokat.</p></section>';
  }

  /* Matematika középszint: egységes A–F blokkok. */
  function calcBlockHtml(model, title, d) {
    if (!d) return "";
    return '<div class="calc-card"><div class="calc-title">' + esc(title) + '</div>' +
      '<div class="calc-path"><b>Menü:</b> ' + esc(d.menu || "–") + "</div>" +
      '<ol class="calc-steps">' + (d.steps || []).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" +
      '<div class="calc-display"><b>Várható kijelző:</b> <code>' + esc(d.display || "–") + "</code></div>" +
      (d.note ? '<p class="tiny muted">' + esc(d.note) + "</p>" : "") + "</div>";
  }
  function afBlocksHtml(t, c) {
    var b = c && c.blocks;
    if (!b) return "";
    var html = '<div class="af-wrap">';
    if (b.A && b.A.items && b.A.items.length) {
      html += '<section class="card card-pad af-block af-a"><div class="eyebrow">A) Tipikus hibák és csapdák</div>' +
        '<h3 class="mt-0">' + esc(b.A.title || "Tipikus hibák") + "</h3><div class=\"stack\">" +
        b.A.items.map(function (x) {
          return '<div class="err-card"><div class="err-head">' + esc(x.mistake) + '</div>' +
            '<div class="err-why"><b>Miért:</b> ' + esc(x.why) + '</div>' +
            '<div class="err-fix"><b>Javítás:</b> ' + esc(x.fix) + "</div></div>";
        }).join("") + "</div></section>";
    }
    if (b.B) {
      html += '<section class="card card-pad af-block af-b"><div class="eyebrow">B) Képletek és forráshelyek</div>' +
        '<h3 class="mt-0">' + esc(b.B.title || "Képletek") + "</h3>" +
        '<div class="formula-grid">' + (b.B.formulas || []).map(function (f) {
          return '<div class="formula-card"><b>' + esc(f.name) + '</b><div class="formula-main">' + esc(f.formula) + "</div>" +
            (f.note ? '<div class="tiny muted">' + esc(f.note) + "</div>" : "") + "</div>";
        }).join("") + "</div>" +
        '<h4 class="mt-2">Függvénytáblázat – pontos hely</h4><div class="ft-table"><div class="ft-row ft-head"><span>Fejezet</span><span>Nyomtatott oldal</span><span>PDF oldal</span><span>Mit tartalmaz</span></div>' +
        (b.B.functionTable || []).map(function (f) {
          return '<div class="ft-row"><span>' + esc(f.chapter) + '</span><span>' + esc(f.printedPage) + '</span><span>' + esc(f.pdfPage) + '</span><span>' + esc(f.what) + "</span></div>";
        }).join("") + "</div>" +
        '<p class="tiny muted">A matematika részben a nyomtatott oldalszám megegyezik a PDF oldalszámával (6–76. oldal).</p></section>';
    }
    if (b.C && b.C.diagrams && b.C.diagrams.length) {
      html += '<section class="card card-pad af-block af-c"><div class="eyebrow">C) Ábrák</div>' +
        '<h3 class="mt-0">' + esc(b.C.title || "Ábrák") + "</h3><div class=\"diagram-grid\">" +
        b.C.diagrams.map(function (g) {
          return '<figure class="diagram"><div class="diagram-svg">' + g.svg + '</div><figcaption><b>' + esc(g.title) + "</b> – " + esc(g.caption) + "</figcaption></figure>";
        }).join("") + "</div></section>";
    }
    if (b.D) {
      html += '<section class="card card-pad af-block af-d"><div class="eyebrow">D) Számológép – két külön modell</div>' +
        '<h3 class="mt-0">' + esc(b.D.title || "Számológép") + "</h3>" +
        '<div class="calc-grid">' + calcBlockHtml("cex", "Casio FX-991CE X", b.D.ceX) + calcBlockHtml("cw", "Casio FX-991CW", b.D.cw) + "</div></section>";
    }
    if (b.E && b.E.tasks && b.E.tasks.length) {
      html += '<section class="card card-pad af-block af-e"><div class="eyebrow">E) Érettségi feladatok – nehézségi sorrendben</div>' +
        '<h3 class="mt-0">' + esc(b.E.title || "Vizsgafeladatok") + "</h3><div class=\"stack\">" +
        b.E.tasks.map(function (q, i) {
          return '<details class="exam-task"><summary><span class="badge badge-outline">' + (i + 1) + ".</span> " +
            esc(q.year + ". " + q.session + " · " + q.paper + " " + q.number) +
            ' <span class="badge badge-brand">' + q.points + " pont</span> " +
            badge(q.year >= 2024 ? "Hivatalos vizsgafeladat" : "Saját gyakorlófeladat", q.year >= 2024 ? "badge-green" : "badge-outline") + "</summary>" +
            '<div class="exam-task-body"><p><b>Feladat:</b> ' + esc(q.statement) + "</p>" +
            '<p><b>Megoldás:</b> ' + esc(q.solution) + "</p>" +
            '<p><b>Hivatalos pontozás:</b> ' + esc(q.scoring) + "</p>" +
            '<p><b>Tipikus hiba:</b> ' + esc(q.errors) + "</p>" +
            (q.difficulty ? '<p class="tiny muted"><b>Tanulási cél / nehézség:</b> ' + esc(q.difficulty) + "</p>" : "") +
            '<p class="tiny muted">Forrás: ' + esc(q.source || q.sourceUrl || "") + "</p>" +
            '<div class="row">' +
            (q.sourceUrl ? '<a class="btn btn-ghost btn-sm" href="' + esc(q.sourceUrl) + '" target="_blank" rel="noopener noreferrer">Eredeti feladatlap ↗</a>' : "") +
            (q.solutionUrl ? '<a class="btn btn-ghost btn-sm" href="' + esc(q.solutionUrl) + '" target="_blank" rel="noopener noreferrer">Javítási útmutató ↗</a>' : "") +
            '<a class="btn btn-soft btn-sm" href="#/gyakorlas?topic=' + encodeURIComponent(t.id) + '&start=1">Gyakorlás</a>' +
            '<a class="btn btn-ghost btn-sm" href="#/naplo?topic=' + encodeURIComponent(t.id) + '&task=' + encodeURIComponent(q.year + " " + q.session + " " + q.number) + '">Hiba rögzítése</a></div>' +
            "</div></details>";
        }).join("") + "</div></section>";
    }
    if (b.F) {
      html += '<section class="card card-pad af-block af-f"><div class="eyebrow">F) Vizsgastratégia és elsajátítás</div>' +
        '<h3 class="mt-0">' + esc(b.F.title || "Vizsgastratégia") + "</h3>" +
        '<h4>Vizsgastratégia</h4><ul class="prose compact">' + (b.F.strategy || []).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
        '<h4 class="mt-2">Elsajátítási ellenőrzőlista</h4><ul class="check-list">' + (b.F.checklist || []).map(function (s) { return '<li class="check-item"><span class="check-dot"></span>' + esc(s) + "</li>"; }).join("") + "</ul>" +
        '<h4 class="mt-2">Lépésről lépésre segítség</h4>' + (b.F.hints || []).map(function (h) { return '<details class="hint"><summary>' + esc(h) + "</summary></details>"; }).join("") +
        (b.F.retry ? '<div class="retry-note mt-2"><b>Ha nem ment:</b> ' + esc(b.F.retry) + "</div>" : "") + "</section>";
    }
    return html + "</div>";
  }

  /* A téma lezárása – csak akkor léphetünk tovább, ha a kapu nyitva van. */
  function pathOrder() {
    if (SORREND && state.subject === "magyar-kozep") {
      var order = SORREND.irodalom.concat(SORREND.nyelvtan).map(function (e) { return e.id; });
      return TOPICS.slice().sort(function (a, b) {
        var ia = order.indexOf(a.id), ib = order.indexOf(b.id);
        if (ia < 0) ia = 999;
        if (ib < 0) ib = 999;
        return ia - ib;
      });
    }
    return TOPICS.slice().sort(function (a, b) {
      var pa = Number(a.priority) || 3, pb = Number(b.priority) || 3;
      if (pa !== pb) return pa - pb;
      return (b.officialShare || b.weight || 0) - (a.officialShare || a.weight || 0);
    });
  }
  function pathIndexFor(topicId) {
    var order = pathOrder();
    for (var i = 0; i < order.length; i++) if (order[i].id === topicId) return i;
    return -1;
  }
  function gateHtml(t) {
    var idx = pathIndexFor(t.id);
    var allowed = idx >= 0 && idx <= Number(state.pathGate || 0);
    if (!allowed) {
      return '<div class="card card-pad mt-2 gate-locked"><div><h3 class="mt-0">🔒 Zárt téma</h3>' +
        '<p class="small muted" style="margin:0">Először az útvonal előző témáját kell lezárnod. <a href="#/utvonal">Megnyitom az útvonalat →</a></p></div></div>';
    }
    var done = !!state.pathDone[t.id];
    return '<div class="card card-pad mt-2 gate-open"><div class="spread"><div><h3 class="mt-0">' +
      (done ? "✅ Ez a téma lezárva" : "A téma lezárása") + "</h3>" +
      '<p class="small muted" style="margin:0">A továbblépéshez olvasd el az A–F blokkokat, nézd át a feladatokat, és zárd le a témát.</p></div>' +
      (done ? '<a class="btn btn-primary" href="#/utvonal">Mehetünk a következő témakörre ' + icon("arrow", 16) + "</a>" :
        '<button type="button" class="btn btn-primary" data-action="path-next" data-topic="' + esc(t.id) + '">Téma lezárása</button>') +
      "</div></div>";
  }

  function topicTheoryHtml(t, c) {
    var html = "";
    if (!c) {
      html += '<div class="card card-pad"><div class="todo-note"><b>Ez a témakör még vázlat.</b> A hivatalos követelmény, a vezető kérdések és a helyi források már elérhetők. A teljes tananyag – magyarázat, kártyák, kísérletek, feladatok – fokozatosan készül el. Addig a lenti forrásokból és a követelménylistából indulj.</div>' +
        '<h3 class="mt-2">Vezető kérdések</h3><ol class="prose" style="padding-left:22px">' + (t.questions || []).map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ol>" +
        '<div class="row mt-1"><a class="btn btn-primary btn-sm" href="#/tananyag/' + t.id + '?tab=kovetelmeny">Követelmények kipipálása</a>' +
        '<a class="btn btn-ghost btn-sm" href="#/tananyag/' + t.id + '?tab=forrasok">Források</a></div></div>';
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Követelmény-előnézet</h3>' + requirementsHtml(t, false, 6) + "</div>";
      return html;
    }

    if (c.meta && (c.meta.objectives || c.meta.prerequisites)) {
      html += '<div class="card card-pad overview-strip"><div class="overview-cols"><div><div class="eyebrow">Tanulási célok</div>' +
        bulletListHtml(c.meta.objectives, "prose compact") + "</div>" +
        '<div><div class="eyebrow">Mit kell már tudni?</div>' + prereqLinksHtml(c.meta.prerequisites) + "</div></div>" +
        '<div class="row mt-2"><a class="small" href="#/tananyag/' + t.id + '?tab=attekintes">Teljes áttekintő és ajánlott útvonal →</a>' +
        '<a class="small" href="#/eloteszt?topic=' + t.id + '">Előteszt →</a></div></div>';
    }
    if (c.intro) {
      html += '<div class="card card-pad mt-2"><div class="eyebrow">Miért fontos?</div><div class="prose">' + c.intro + "</div></div>";
    }

    html += '<div class="stack mt-2">' + c.sections.map(function (s, i) {
      var done = sectionIsDone(t.id, s.id);
      var sid = "sec-" + t.id + "-" + s.id;
      var read = readingMinutes((c.intro || "") + " " + (s.html || ""));
      var recallCount = (c.recall || []).filter(function (r) { return r.lessonId === s.id; }).length;
      return '<article class="section-card ' + (done ? "done" : "") + '" data-section-card="' + esc(s.id) + '">' +
        '<div class="section-head"><div><h3>' + (i + 1) + ". " + esc(s.title) + '</h3><div class="section-meta">≈ ' + fmtMinutes(read) + " olvasás · " + fmtMinutes(s.minutes) + " tanulási idő</div>" +
        sourceMetaHtml(s.sourceMeta) + "</div>" +
        '<label class="read-toggle"><input type="checkbox" id="' + sid + '" data-sec-topic="' + t.id + '" data-sec-id="' + esc(s.id) + '"' + (done ? " checked" : "") + ">Elolvastam</label></div>" +
        ((s.objectives || s.prerequisites) ? '<div class="lesson-head mt-2">' +
          (s.objectives ? '<div><b>Ebben a leckében megtanulod:</b>' + bulletListHtml(s.objectives, "prose compact") + "</div>" : "") +
          (s.prerequisites ? '<div><b>Ehhez kell:</b>' + bulletListHtml(s.prerequisites, "prose compact") + "</div>" : "") +
          "</div>" : "") +
        '<div class="prose mt-2">' + s.html + "</div>" +
        (s.commonMistakes && s.commonMistakes.length ? '<div class="lesson-block"><h4>Gyakori tévedések</h4>' +
          s.commonMistakes.map(function (x) { return '<div class="callout" style="margin:0 0 6px"><b>' + esc(x.mistake) + "</b> – " + esc(x.why) + "</div>"; }).join("") + "</div>" : "") +
        (s.summary && s.summary.length ? '<div class="lesson-block"><h4>Rövid összefoglaló</h4>' + bulletListHtml(s.summary, "prose compact") + "</div>" : "") +
        (s.selfCheck && s.selfCheck.length ? '<div class="lesson-block"><h4>Önellenőrző kérdések</h4>' +
          '<ol class="prose compact">' + s.selfCheck.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ol></div>" : "") +
        '<div class="lesson-foot">' +
          (recallCount ? '<a class="btn btn-soft btn-sm" href="#/visszahivo?topic=' + t.id + '&lesson=' + encodeURIComponent(s.id) + '&start=1">' + icon("refresh", 14) + " Visszahívás (" + recallCount + ")</a>" : "") +
          '<a class="btn btn-ghost btn-sm" href="#/gyakorlas?topic=' + t.id + '&start=1">Feladatok</a>' +
          lessonLinksHtml(s.links) + sourceLinksHtml(s.sources) + "</div></article>";
    }).join("") + "</div>";

    html += matekingHtml(c.mateking);

    if (c.examTips.length) {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">' + icon("spark", 17) + ' Vizsgatippek</h3><div class="stack">' +
        c.examTips.map(function (tip) { return '<div class="callout" style="margin:0">' + esc(tip) + "</div>"; }).join("") + "</div></div>";
    }

    html += afBlocksHtml(t, c);
    html += gateHtml(t);

    var theoryPct = pct(sectionDoneCount(t.id), c.sections.length);
    html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">Következő lépés</h3><p class="small muted" style="margin:0">Az olvasás önmagában nem elég. Zárd le a témát kártyákkal és feladatokkal.</p></div>' +
      '<div class="row">' + progress(theoryPct) + '<span class="tiny mono">' + theoryPct + "%</span></div></div>" +
      '<div class="row mt-2"><a class="btn btn-primary" href="#/visszahivo?topic=' + t.id + '&start=1">' + icon("refresh", 16) + " Visszahívás</a>" +
      '<a class="btn btn-ghost" href="#/ismetles?topic=' + t.id + '&start=1">' + icon("cards", 16) + " Kártyák</a>" +
      '<a class="btn btn-ghost" href="#/tananyag/' + t.id + '?tab=feladatok">Feladatok</a>' +
      '<a class="btn btn-ghost" href="#/tananyag/' + t.id + '?tab=kiserletek">Kísérletek</a></div></div>';
    return html;
  }

  function topicTermsHtml(t, c) {
    if (!c || !c.keyTerms.length) {
      return emptyState("📖", "Még nincsenek kulcsfogalmak", "Ehhez a témához a tananyag még vázlat. A követelménylista és a források addig is segítenek.", '<a class="btn btn-ghost" href="#/tananyag/' + t.id + '?tab=kovetelmeny">Követelmények</a>');
    }
    return '<div class="spread"><h2 class="mt-0" style="font-size:20px">Kulcsfogalmak</h2><span class="small muted">' + c.keyTerms.length + " fogalom · kattints a kártyákért</span></div>" +
      '<div class="term-grid mt-2">' + c.keyTerms.map(function (k) {
        var tag = k.active === true ? '<span class="badge badge-green tiny">aktív</span> '
                : k.active === false ? '<span class="badge badge-outline tiny">passzív</span> ' : "";
        return '<dl class="term-card"><dt>' + tag + esc(k.term) + "</dt><dd>" + esc(k.def) +
          (k.example ? '<div class="tiny muted" style="margin-top:4px"><i>' + esc(k.example) + "</i></div>" : "") +
          (k.hu ? '<div class="tiny muted">' + esc(k.hu) + "</div>" : "") + "</dd></dl>";
      }).join("") + "</div>" +
      '<div class="row mt-3"><a class="btn btn-primary btn-sm" href="#/ismetles?topic=' + t.id + '&start=1">' + icon("cards", 15) + " Gyakorlás kártyákkal</a></div>";
  }

  function topicCardsHtml(t, c) {
    if (!c || !c.flashcards.length) {
      return emptyState("🃏", "Még nincsenek kártyák", "A témához tartozó kártyák a tananyaggal együtt készülnek.", '<a class="btn btn-ghost" href="#/tananyag/' + t.id + '?tab=forrasok">Források</a>');
    }
    var due = dueCount(t.id), fresh = newCardCount(t.id), ret = cardRetention(t.id);
    return '<div class="card card-pad"><div class="spread"><div><h2 class="mt-0" style="font-size:20px">Kártyák</h2><p class="small muted" style="margin:0">Aktív felidézés a témakör összes fogalmával.</p></div>' + badge(due + " esedékes", due ? "badge-amber" : "badge-green") + "</div>" +
      '<div class="kpi-row mt-2"><div class="kpi"><strong>' + c.flashcards.length + "</strong>összes</div><div class=\"kpi\"><strong>" + fresh + "</strong>új</div><div class=\"kpi\"><strong>" + ret + "%</strong>rögzülés</div></div>" +
      '<div class="row mt-2"><a class="btn btn-primary" href="#/ismetles?topic=' + t.id + '&start=1">' + icon("play", 16) + " Indítás</a>" +
      '<a class="btn btn-ghost" href="#/ismetles?topic=' + t.id + '&mode=cram&start=1">Összes átfutása</a></div></div>' +
      '<div class="card card-pad mt-2"><h3 class="mt-0">Kérdések</h3><div class="stack">' + c.flashcards.map(function (card) {
        var s = state.cards[card.id];
        return '<details style="border-bottom:1px solid var(--line);padding:7px 0"><summary style="cursor:pointer;font-size:14px">' + esc(card.q) +
          (s && s.seen ? ' <span class="badge badge-brand" style="margin-left:5px">' + s.box + ". doboz</span>" : "") + "</summary>" +
          '<p class="small muted" style="margin:7px 0 0">' + esc(card.a) + "</p></details>";
      }).join("") + "</div></div>";
  }

  function topicExperimentsHtml(t, c) {
    if (!c || !c.experiments.length) {
      return emptyState("🧪", "Még nincs kísérlet", "A témakörhöz tartozó kísérletek a tananyaggal együtt készülnek.", '<a class="btn btn-ghost" href="#/tananyag/' + t.id + '?tab=forrasok">Kísérletforrások</a>');
    }
    return '<div class="spread"><h2 class="mt-0" style="font-size:20px">Kísérletek</h2><span class="small muted">Bemutatás, magyarázat, biztonság</span></div>' +
      '<div class="stack mt-2">' + c.experiments.map(experimentCard).join("") + "</div>" +
      '<div class="todo-note mt-2">A videólink YouTube-keresést nyit, mert az alkalmazás offline és nem használ külső API-t. Így mindig találsz magyar nyelvű bemutatót.</div>';
  }

  function topicPracticeHtml(t, c) {
    if (!c || !c.practice.length) {
      return emptyState("🎯", "Még nincsenek feladatok", "A témakör feladatai a tananyaggal együtt készülnek.", '<a class="btn btn-ghost" href="#/tananyag/' + t.id + '?tab=forrasok">Források</a>');
    }
    var ps = practiceStats(t.id);
    return '<div class="card card-pad"><div class="spread"><div><h2 class="mt-0" style="font-size:20px">Feladatok</h2><p class="small muted" style="margin:0">Feleletválasztós, számítási és kifejtős feladatok, azonnali magyarázattal.</p></div>' + badge(ps.acc + "% pontosság", ps.total ? "badge-brand" : "badge-outline") + "</div>" +
      '<div class="kpi-row mt-2"><div class="kpi"><strong>' + c.practice.length + "</strong>feladat</div><div class=\"kpi\"><strong>" + ps.right + "</strong>jó válasz</div><div class=\"kpi\"><strong>" + ps.wrong + "</strong>hiba</div></div>" +
      '<a class="btn btn-primary mt-2" href="#/gyakorlas?topic=' + t.id + '&start=1">' + icon("play", 16) + " Indítás – " + c.practice.length + " feladat</a></div>" +
      '<div class="card card-pad mt-2"><h3 class="mt-0">Feladatlista</h3><div class="check-list">' + c.practice.map(practiceRow).join("") + "</div></div>";
  }

  function topicRequirementsHtml(t) {
    var rs = reqItems(t);
    return '<div class="card card-pad"><div class="spread"><div><h2 class="mt-0" style="font-size:20px">Követelmények</h2><p class="small muted" style="margin:0">Pipáld ki, amit fejből is el tudsz mondani. Az <b>EMELT</b> pontok többletet jelentenek.</p></div>' +
      badge(reqDoneCount(t) + " / " + rs.length, "badge-brand") + "</div>" +
      '<div class="mt-2">' + requirementsHtml(t, false) + "</div>" +
      '<div class="row mt-2"><a class="btn btn-ghost btn-sm" href="#/kovetelmenyek">Összes követelmény</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/tananyag/' + t.id + '?tab=tananyag">Vissza a tananyaghoz</a></div></div>';
  }

  function topicSourcesHtml(t, srcs) {
    var html = '<div class="card card-pad"><div class="spread"><div><h2 class="mt-0" style="font-size:20px">Források</h2><p class="small muted" style="margin:0">A feldolgozás alapjául szolgáló források; a hivatalos dokumentumok az OH/KIR oldalain érhetők el.</p></div>' + badge(srcs.length + " forrás", "badge-brand") + "</div>";
    if (!srcs.length) {
      html += '<div class="todo-note mt-2">Ehhez a témához nincs külön fájl. Használd az összes forrás között keresőt, vagy a hivatalos követelményt.</div>';
    } else {
      html += '<div class="mt-2">' + srcs.map(sourceItem).join("") + "</div>";
    }
    html += '<div class="row mt-2"><a class="btn btn-ghost btn-sm" href="#/forrasok">Összes forrás</a></div></div>';

    /* lvlUP segédanyagok – csak kémiánál, nem tételek, nem helyi fájlok. */
    var aids = ((window.ERETTSEGI_LVLUP || {}).resources || []).filter(function (r) {
      return (r.topics || []).indexOf(t.id) >= 0;
    });
    if (aids.length) {
      html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0" style="font-size:18px">Tanulási segédanyagok</h3>' +
        '<p class="small muted" style="margin:0">Kulcstanárgyi összefoglalók – nem szóbeli tételek. A leírás saját összefoglaló, az eredeti PDF az interneten érhető el.</p></div>' +
        badge(aids.length + " anyag", "badge-outline") + "</div>" +
        '<div class="stack mt-2">' + aids.map(function (r) {
          return '<div class="source-item"><div class="source-ico">PDF</div><div class="source-body">' +
            '<div class="source-title">' + esc(r.title) + '</div><div class="source-meta">lvlUP · ' + esc((window.ERETTSEGI_LVLUP || {}).authors || "") + "</div>" +
            '<div class="small muted">' + esc(r.summary) + "</div></div>" +
            '<a class="btn btn-ghost btn-sm" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">Eredeti PDF ' + icon("external", 14) + "</a></div>";
        }).join("") + "</div>" +
        '<div class="row mt-2"><a class="small" href="#/szobeli">Összes segédanyag a szóbeli oldalon →</a></div></div>';
    }
    return html;
  }

  /* ---------- Matematika középszint: útvonal, lefedettség, hibapló ---------- */
  var PRIORITY_LABEL = { 1: "Kiemelt", 2: "Fontos", 3: "Alap" };
  function mathMeta() {
    var d = ALL_DATA[state.subject] || {};
    return d.meta || {};
  }
  function mathCoverage() {
    var d = ALL_DATA[state.subject] || {};
    return Array.isArray(d.coverage) ? d.coverage : [];
  }
  function mathExtras() {
    var d = ALL_DATA[state.subject] || {};
    return Array.isArray(d.extras) ? d.extras : [];
  }
  function officialRatioHtml(m) {
    if (!m || !m.officialRatios || !m.officialRatios.length) return "";
    return '<div class="ratio-list">' + m.officialRatios.map(function (r) {
      var a = AREA_BY_ID[r.area] || {};
      return '<div class="ratio-row"><div class="ratio-label"><span class="dot" style="background:' + esc(a.color || "#2563eb") + '"></span>' +
        esc(r.title) + "</div>" + progress(r.percent) + '<span class="tiny mono">' + r.percent + "%</span></div>";
    }).join("") + "</div>";
  }
  function areaOfficialPercent(areaId) {
    var rs = mathMeta().officialRatios || [];
    for (var i = 0; i < rs.length; i++) if (rs[i].area === areaId) return rs[i].percent;
    return 0;
  }
  function observedLabel(t) {
    var o = t.observed || {};
    return (o.examsWithTopicCount || 0) + "/" + (o.examsAnalyzed || 0) + " vizsga · " +
      (o.taskCount || 0) + " részfeladat · " + (o.points || 0) + " pont összesen · " +
      (o.avgPointsPerExam || 0) + " pont/vizsga";
  }
  function pathRow(t, idx) {
    var locked = idx > Number(state.pathGate || 0);
    var done = !!state.pathDone[t.id];
    var cls = "path-row" + (locked ? " locked" : "") + (done ? " done" : "") + (idx === Number(state.pathGate || 0) ? " current" : "");
    return '<a class="' + cls + '" href="' + (locked ? "#/utvonal" : "#/tananyag/" + encodeURIComponent(t.id)) + '">' +
      '<span class="path-num">' + (locked ? "🔒" : String(idx + 1).padStart(2, "0")) + "</span>" +
      '<span class="path-main"><b>' + esc(t.title) + "</b>" +
      '<span class="tiny muted">' + esc(areaOf(t).title) + " · terület hivatalos aránya " + areaOfficialPercent(t.area) + "% · " + esc(PRIORITY_LABEL[t.priority] || "Alap") + "</span>" +
      '<span class="tiny muted">Előfordulás: ' + (t.observed && t.observed.examsWithTopicCount || 0) + "/" + (t.observed && t.observed.examsAnalyzed || 0) + " vizsga</span>" +
      '<span class="tiny muted">Részfeladatok: ' + (t.observed && t.observed.taskCount || 0) + " · Pontösszeg: " + (t.observed && t.observed.points || 0) + "</span>" +
      '<span class="tiny muted">Pontátlag vizsgánként: ' + (t.observed && t.observed.avgPointsPerExam || 0) + "</span></span>" +
      '<span class="path-right">' + badge(locked ? "Zárt" : done ? "Lezárva" : "Nyitva", locked ? "badge-outline" : done ? "badge-green" : "badge-brand") +
      progress(topicMastery(t), "mini") + "</span></a>";
  }
  function viewPath(query) {
    var m = mathMeta();
    var list = pathOrder();
    var area = query.area || "", pri = query.priority || "", q = (query.q || "").toLowerCase();
    var filtered = list.filter(function (t) {
      if (area && t.area !== area) return false;
      if (pri && String(t.priority) !== String(pri)) return false;
      if (q && (t.title + " " + t.summary + " " + (t.reqIds || []).join(" ")).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var html = pageHead("Prioritási útvonal", "Matematika – középszint", "Először a hivatalos arányok, aztán a helyi mintán mért gyakoriság – a kettőt nem keverjük össze.");
    html += '<div class="grid grid-2"><div class="card card-pad"><h3 class="mt-0">Hivatalos területi arányok</h3>' +
      officialRatioHtml(m) + '<p class="tiny muted">' + esc(m.officialRatioNote || "") + "</p></div>" +
      '<div class="card card-pad"><h3 class="mt-0">Vizsga felépítése</h3>' +
      '<div class="kpi-row"><div class="kpi"><strong>' + (m.examStructure ? m.examStructure.totalMinutes : 180) + "</strong>perc</div>" +
      '<div class="kpi"><strong>' + (m.examStructure ? m.examStructure.totalPoints : 100) + "</strong>pont</div></div>" +
      '<ul class="prose compact">' + ((m.examStructure && m.examStructure.parts) || []).map(function (p) {
        return "<li><b>" + esc(p.id) + "</b> – " + p.points + " pont, " + esc(p.note) + "</li>";
      }).join("") + "</ul>" +
      '<p class="tiny muted">' + esc((m.examStructure && m.examStructure.note) || "") + "</p>" +
      '<div class="row mt-2"><a class="btn btn-soft btn-sm" href="#/diagnozis">Diagnosztika és terv</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/lefedettseg">Lefedettség</a></div></div></div>';

    var sample = TOPICS.length ? (TOPICS[0].observed || {}) : {};
    html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">Vizsgastatisztika – külön, nem hivatalos adat</h3>' +
      '<p class="small muted" style="margin:0">' + esc(m.observedBasis || "") + "</p></div>" +
      badge((sample.examsAnalyzed || 0) + " ellenőrzött vizsga", "badge-amber") + "</div>" +
      '<div class="kpi-row mt-2"><div class="kpi"><strong>' + (sample.examsAnalyzed || 0) + "</strong>elemzett vizsga (2024–2026)</div>" +
      '<div class="kpi"><strong>' + esc((sample.examsLabels || []).join(", ")) + "</strong>időszak</div></div>" +
      '<div class="stat-legend"><div><b>Előforduló vizsgák / elemzett vizsgák</b> – hány vizsgában van jelen a téma.</div>' +
      '<div><b>Részfeladatok száma</b> – a dolgozatokban szereplő, témához rendelt részfeladatok.</div>' +
      '<div><b>Pontösszeg</b> – a részfeladatok hivatalos pontjainak összege.</div>' +
      '<div><b>Pontátlag vizsgánként</b> – pontösszeg ÷ ' + (sample.examsAnalyzed || 0) + ' (minden vizsga beleszámít).</div>' +
      '<div><b>Feltételes átlag vizsgánként</b> – pontösszeg ÷ azoknak a vizsgáknak a száma, amelyekben a téma szerepel.</div>' +
      '<div><b>Átlagpont feladatonként</b> – pontösszeg ÷ részfeladatok száma.</div></div>' +
      '<p class="tiny muted">' + esc(m.statsMethod || "") + "</p>" +
      '<p class="tiny muted">Tájékoztató minta, <b>nem hivatalos előrejelzés</b>. A hivatalos területi arányok (20/25/15/25/15) feljebb külön blokkban láthatók. ' +
      'A 2013–2023-as vizsgák a Vizsgák menüben elérhetők, de nem szerepelnek ebben a statisztikában. ' +
      'A Mateking pontszámai szintén nem hivatalosak; csak a nyilvános oldalt linkeljük, a videókhoz bejelentkezés kell.</p></div>';

    html += '<form class="filter-bar mt-2" id="pathSearch"><input type="search" name="q" value="' + esc(query.q || "") + '" placeholder="Keresés téma, követelmény alapján…">' +
      '<select name="area"><option value="">Mindegyik terület</option>' + AREAS.map(function (a) {
        return '<option value="' + esc(a.id) + '"' + (area === a.id ? " selected" : "") + ">" + esc(a.title) + "</option>";
      }).join("") + "</select>" +
      '<select name="priority"><option value="">Minden prioritás</option>' + [1, 2, 3].map(function (p) {
        return '<option value="' + p + '"' + (String(pri) === String(p) ? " selected" : "") + ">" + PRIORITY_LABEL[p] + "</option>";
      }).join("") + "</select><button class=\"btn btn-primary btn-sm\" type=\"submit\">Szűrés</button></form>";

    html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">Zárt tanulási útvonal</h3>' +
      '<p class="small muted" style="margin:0">Egyszerre csak egy téma aktív. A témaoldal alján zárd le, majd lépj tovább.</p></div>' +
      badge((Number(state.pathGate || 0)) + " / " + TOPICS.length + " lépés", "badge-brand") + "</div>" +
      '<div class="path-list mt-2">' + (filtered.length ? filtered.map(function (t) { return pathRow(t, pathIndexFor(t.id)); }).join("") :
        '<div class="todo-note">Nincs a szűrésnek megfelelő téma.</div>') + "</div></div>";

    html += '<div class="card card-pad mt-2"><h3 class="mt-0">Középszinten túlmutató tartalmak</h3>' +
      '<p class="small muted">Ezek nem részei a középszintű követelménynek, nem számítanak bele a lefedettségbe és nem kellenek a haladáshoz.</p>' +
      '<div class="row"><a class="btn btn-ghost btn-sm" href="#/extras">Témák megtekintése (' + mathExtras().length + ")</a></div></div>";
    return html;
  }

  function viewCoverage(query) {
    var rows = Array.isArray((ALL_DATA[state.subject] || {}).coverage) ? (ALL_DATA[state.subject] || {}).coverage : mathCoverage();
    if (!rows.length) {
      $("#view").innerHTML = emptyState("📋", "Lefedettség", "Ez a tantárgy nem tartalmaz követelményenkénti lefedettségi mátrixot.", '<a class="btn btn-ghost" href="#/tananyag">Tananyag</a>');
      return;
    }
    var status = query.status || "", q = (query.q || "").toLowerCase();
    var filtered = rows.filter(function (r) {
      if (status && r.status !== status) return false;
      if (q && (r.reqId + " " + r.topicTitle + " " + r.lesson + " " + r.source).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var counts = {};
    rows.forEach(function (r) { counts[r.status] = (counts[r.status] || 0) + 1; });
    var html = pageHead("Lefedettségi mátrix", "Hivatalos követelmény → tananyag", "Minden sor egy hivatalos követelménypont. A státusz azt mondja meg, van-e hozzá magyarázat, példa, gyakorlat és forrás.");
    html += '<div class="kpi-row">' + Object.keys(counts).map(function (k) {
      return '<div class="kpi"><strong>' + counts[k] + "</strong>" + esc(k) + "</div>";
    }).join("") + "</div>";
    if (state.subject === "bio-kozep") {
      html += '<div class="callout mt-2"><p>A mátrix a <b>bio_2024_e.pdf középszintű oszlopán</b> alapul (a dokumentum emelt oszlopa nem kötelező). A „teljes” státusz: van tananyag, hivatalos középszintű vizsgán alapuló gyakorlófeladat és forrás. A „részleges” sorhoz tartozik tananyag és önellenőrzés, de nem találtunk hozzá hivatalos vizsgafeladatot. A „középszinten túlmutató” sorok emelt szintűek, és <b>nem</b> részei a kötelező tananyagnak. A rendszer nem ígér konkrét eredményt; a gyakorlás és a hibakövetés támogatja a felkészülést.</p></div>';
    } else {
      html += '<div class="callout mt-2"><p>A mátrix a <b>matematika_2024_e.txt</b> B) pontjain alapul. A „teljes” státusz azt jelenti, hogy a témakör A–F blokkjai megvannak, és legalább 3 hitelesített vizsgafeladat tartozik hozzá. A „középszinten túlmutató” sorok emelt szintűek, és <b>nem</b> részei a középszintű lefedettségnek.</p></div>';
    }
    html += '<form class="filter-bar mt-2" id="coverageSearch"><input type="search" name="q" value="' + esc(query.q || "") + '" placeholder="Keresés követelményazonosítóra vagy témára…">' +
      '<select name="status"><option value="">Minden státusz</option>' + ["teljes", "részleges", "hiányzik", "középszinten túlmutató"].map(function (s) {
        return '<option value="' + esc(s) + '"' + (status === s ? " selected" : "") + ">" + esc(s) + "</option>";
      }).join("") + "</select><button class=\"btn btn-primary btn-sm\" type=\"submit\">Szűrés</button></form>";
    html += '<div class="table-wrap mt-2"><table class="matrix"><thead><tr><th>Köv. pont</th><th>Térület</th><th>Témakör / lecke</th><th>Magyarázat</th><th>Példa / feladat</th><th>Forrás</th><th>Státusz</th></tr></thead><tbody>' +
      filtered.map(function (r) {
        return "<tr><td class=\"mono\">" + esc(r.reqId) + '</td><td>' + esc(r.area) + '</td><td><a href="#/tananyag/' + encodeURIComponent(r.topicId) + '">' + esc(r.topicTitle) + "</a><br><span class=\"tiny muted\">" + esc(r.lesson) + '</span></td><td>' + esc(r.explanation) + '</td><td>' + esc(r.example) + '<br><span class="tiny muted">' + esc(r.practice) + '</span></td><td class="tiny">' + esc(r.source) + '</td><td>' + badge(r.status, r.status === "teljes" ? "badge-green" : r.status === "középszinten túlmutató" ? "badge-amber" : "badge-outline") + "</td></tr>";
      }).join("") + "</tbody></table></div>";
    if (state.subject === "bio-kozep") {
      html += '<div class="row mt-2"><a class="btn btn-ghost btn-sm" href="#/tananyag">Tananyag</a>' +
        '<a class="btn btn-ghost btn-sm" href="#/gyakorlas">Gyakorlás</a>' +
        '<a class="btn btn-ghost btn-sm" href="#/forrasok">Források</a></div>';
    } else {
      html += '<div class="row mt-2"><a class="btn btn-ghost btn-sm" href="#/extras">Emelt szintű pontok külön listája</a>' +
        '<a class="btn btn-ghost btn-sm" href="#/forrasok">Források</a></div>';
    }
    return html;
  }

  function viewExtras() {
    var xs = mathExtras();
    var html = pageHead("Középszinten túlmutató", "Nem kötelező középszinten", "Ezek az emelt szintű követelmények. Nem számítanak bele a középszintű lefedettségbe, és nem részei a kötelező útvonalnak.");
    html += '<div class="callout"><p>A hivatalos követelmény két oszlopa (középszint / emelt szint) alapján különítettük el őket. A Mateking egyes nyilvános oldalai ezeket középszintként tüntetik fel – ez az alkalmazás a hivatalos dokumentumot követi.</p></div>';
    html += '<div class="grid grid-2 mt-2">' + xs.map(function (x) {
      return '<div class="card card-pad"><div class="spread"><h3 class="mt-0">' + esc(x.title) + "</h3>" +
        badge("Emelt", "badge-amber") + "</div><p class=\"small muted\">" + esc(x.note) + "</p>" +
        '<p class="tiny mono">Követelmény: ' + esc(x.reqIds.join(", ")) + "</p></div>";
    }).join("") + "</div>";
    html += '<div class="row mt-2"><a class="btn btn-ghost btn-sm" href="#/lefedettseg">Vissza a lefedettséghez</a></div>';
    return html;
  }

  function viewDiagnostic(query) {
    var m = mathMeta();
    var d = state.diagnostic || {};
    var html = pageHead("Diagnosztika és személyes terv", "A tanulási terv bemenetei", "Az idő, a heti óraszám és a diagnosztikus eredmény alapján heti blokkokat, ismétlést és próbavizsgákat állít össze az alkalmazás.");
    html += '<div class="grid grid-2"><div class="card card-pad"><h3 class="mt-0">Bemenetek</h3>' +
      '<p class="small muted">Vizsga időpontja (hivatalos adat): <b>' + esc(examWhenText(state.subject)) + "</b></p>" +
      '<form id="diagForm" class="field-stack">' +
      '<label>Heti óraszám<input type="number" name="weeklyHours" min="1" max="40" value="' + (state.weeklyHours || 6) + '"></label>' +
      '<label>Napi új kártyák<input type="number" name="dailyNew" min="0" max="60" value="' + (state.dailyNew || 15) + '"></label>' +
      '<label>Diagnosztikus eredmény (0–100%)<input type="number" name="score" min="0" max="100" value="' + (d.score === undefined ? "" : d.score) + '"></label>' +
      '<label>Gyenge terület<select name="weakArea"><option value="">Nem jelöltem</option>' + AREAS.map(function (a) {
        return '<option value="' + esc(a.id) + '"' + (d.weakArea === a.id ? " selected" : "") + ">" + esc(a.title) + "</option>";
      }).join("") + "</select></label>" +
      '<button class="btn btn-primary" type="submit">Terv mentése</button></form></div>' +
      '<div class="card card-pad"><h3 class="mt-0">A terv felépítése</h3><ul class="prose compact">' +
      '<li><b>Előteszt</b> minden témában – ez adja a kiinduló szintet.</li>' +
      '<li><b>Heti blokkok</b> a rendelkezésre álló idő és a hivatalos arányok szerint.</li>' +
      '<li><b>Ismétlés</b> 1, 2, 4, 8, 16 napos ütemezéssel (spaced repetition).</li>' +
      '<li><b>Vegyes feladatsorok</b> és <b>teljes próbavizsga</b> a vizsga előtti hetekben.</li>' +
      '<li><b>Aktív felidézés</b> kártyákkal és visszahívó kérdésekkel, hibaplóval.</li></ul>' +
      '<p class="tiny muted">A meglévő Terv oldal továbbra is működik; itt csak a diagnosztikus bemeneteket rögzítjük.</p>' +
      '<div class="row mt-2"><a class="btn btn-soft btn-sm" href="#/terv">Részletes terv</a><a class="btn btn-ghost btn-sm" href="#/utvonal">Útvonal</a></div></div></div>';
    if (d.date) {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Mentett diagnosztika</h3><p class="small">' +
        esc(fmtDate(parseISO(d.date))) + " · eredmény: " + esc(d.score) + "% · gyenge terület: " + esc(d.weakArea ? (AREA_BY_ID[d.weakArea] || {}).title || d.weakArea : "nincs") + "</p></div>";
    }
    return html;
  }

  function viewErrorLog(query) {
    var log = Array.isArray(state.errorLog) ? state.errorLog.slice().reverse() : [];
    var tid = query.topic || "", task = query.task || "";
    var html = pageHead("Hibapló", "Rögzített tévedések és újrapróbálás", "A hibát rögzítetted, a javítást pedig külön jelzed. Az ismétlést a naplóban is nyomon követheted.");
    html += '<div class="grid grid-2"><div class="card card-pad"><h3 class="mt-0">Új hiba rögzítése</h3>' +
      '<form id="errorForm" class="field-stack">' +
      '<label>Témakör<select name="topic">' + '<option value="">Válassz…</option>' + TOPICS.map(function (t) {
        return '<option value="' + esc(t.id) + '"' + (tid === t.id ? " selected" : "") + ">" + esc(t.title) + "</option>";
      }).join("") + "</select></label>" +
      '<label>Feladat / rész<input type="text" name="task" value="' + esc(task) + '" placeholder="pl. 2024 október II/15 a)"></label>' +
      '<label>Mi történt?<textarea name="what" rows="3" placeholder="A konkrét tévedés vagy félreértés"></textarea></label>' +
      '<label>Javítás / tanulság<textarea name="fix" rows="2" placeholder="Hogyan csináld legközelebb másképp"></textarea></label>' +
      '<button class="btn btn-primary" type="submit">Rögzítés</button></form></div>' +
      '<div class="card card-pad"><h3 class="mt-0">Ismétlési ritmus</h3><p class="small">A hibát 1, 2, 4, 8 és 16 nap múlva érdemes újra megoldani. A naplóban a „Újrapróbáltam” gomb növeli a megnyitások számát.</p>' +
      '<div class="callout"><p><b>Tipp:</b> a témakör A) blokkjában találsz hasonló csapdákat. Onnan másold a javítási lépést.</p></div></div></div>';
    html += '<div class="card card-pad mt-2"><div class="spread"><h3 class="mt-0">Bejegyzések (' + log.length + ")</h3>" +
      (log.length ? '<a class="btn btn-ghost btn-sm" data-action="error-clear">Törlés</a>' : "") + "</div>";
    if (!log.length) html += '<div class="todo-note mt-2">Még nincs rögzített hiba. A vizsgafeladatoknál a „Hiba rögzítése” gombbal indíthatsz.</div>';
    else html += '<div class="stack mt-2">' + log.map(function (r, i) {
      var t = TOPIC_BY_ID[r.topicId];
      return '<div class="log-item' + (r.fixed ? " fixed" : "") + '"><div class="spread"><div><b>' + esc(t ? t.title : r.topicId || "Általános") + "</b> " +
        '<span class="tiny muted">' + esc(r.task || "") + " · " + esc(fmtDate(parseISO(r.date))) + "</span>" +
        '<p class="small" style="margin:4px 0 0">' + esc(r.what) + "</p>" +
        (r.fix ? '<p class="tiny muted" style="margin:4px 0 0"><b>Javítás:</b> ' + esc(r.fix) + "</p>" : "") + "</div>" +
        '<div class="row">' + (r.fixed ? badge("Rendezve", "badge-green") : badge("Nyitott", "badge-amber")) +
        '<button class="btn btn-soft btn-sm" data-action="error-retry" data-id="' + esc(r.id) + '">Újrapróbáltam (' + (r.retries || 0) + ")</button>" +
        '<button class="btn btn-ghost btn-sm" data-action="error-toggle" data-id="' + esc(r.id) + '">' + (r.fixed ? "Újranyit" : "Rendezve") + "</button></div></div></div>";
    }).join("") + "</div>";
    return html + "</div>";
  }

  /* ---------- Nézetek: kártyák ---------- */
  var flashSession = null;
  var flashKeyHandler = null;

  function buildFlashQueue(topicId, mode) {
    var pool = CARDS.filter(function (c) { return !topicId || c.topicId === topicId; });
    if (mode === "cram") return pool.map(function (c) { return c.id; });
    var due = pool.filter(function (c) { return cardDue(c.id); }).sort(function (a, b) {
      var sa = state.cards[a.id] || {}, sb = state.cards[b.id] || {};
      return String(sa.due || "").localeCompare(String(sb.due || ""));
    }).map(function (c) { return c.id; });
    var fresh = pool.filter(function (c) { var s = state.cards[c.id]; return !s || !s.seen; }).slice(0, state.dailyNew).map(function (c) { return c.id; });
    return due.concat(fresh);
  }

  function viewFlashcards(query) {
    var view = $("#view");
    var topicId = query.topic && TOPIC_BY_ID[query.topic] ? query.topic : "";
    var mode = query.mode === "cram" ? "cram" : "normal";
    var topic = topicId ? TOPIC_BY_ID[topicId] : null;
    var pool = CARDS.filter(function (c) { return !topicId || c.topicId === topicId; });
    var due = dueCount(topicId), fresh = newCardCount(topicId), ret = cardRetention(topicId);

    if (query.start === "1") {
      var q = buildFlashQueue(topicId, mode);
      if (q.length) {
        startFlash(q, topicId, mode);
        return;
      }
      toast("Nincs esedékes kártya – előbb tanulj új témát.");
    }

    var html = pageHead("Ismétlés", topic ? topic.title + " – kártyák" : "Aktív felidézés",
      "A kártyák a felező ismétlés elvén működnek: amit nehezen tudsz, hamarabb jön vissza. Napi új kártyakeret: " + state.dailyNew + " db.");

    html += trackBar();

    html += '<div class="stat-grid">' +
      statCard("Esedékes", due + "<small> db</small>", "ma ismétlendő") +
      statCard("Új kártya", fresh + "<small> db</small>", "még nem látott") +
      statCard("Összes kártya", pool.length + "<small> db</small>", topic ? "ebben a témában" : "az egész anyagban") +
      statCard("Rögzülés", ret + "<small>%</small>", "dobozok átlaga") +
      "</div>";

    html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">Miből ismételjek?</h3><p class="small muted" style="margin:0">Válassz témát, vagy indíts vegyes ismétlést.</p></div>' +
      (topic ? '<a class="btn btn-ghost btn-sm" href="#/ismetles">Minden téma</a>' : "") + "</div>" +
      '<div class="chips mt-2"><a class="chip ' + (!topicId ? "active" : "") + '" href="#/ismetles">Összes téma</a>' +
      contentTopics().map(function (t) {
        return '<a class="chip ' + (topicId === t.id ? "active" : "") + '" href="#/ismetles?topic=' + t.id + '">' + esc(t.title) + "</a>";
      }).join("") + "</div>" +
      '<div class="row mt-2"><a class="btn btn-primary btn-lg" href="#/ismetles?' + (topicId ? "topic=" + topicId + "&" : "") + "start=1\">" + icon("play", 17) + " Indítás" + (due + fresh ? " (" + Math.min(due + fresh, due + state.dailyNew) + " kártya)" : "") + "</a>" +
      '<a class="btn btn-ghost" href="#/ismetles?' + (topicId ? "topic=" + topicId + "&" : "") + 'mode=cram&start=1">Összes átfutása</a>' +
      '<label class="small muted" style="display:flex;align-items:center;gap:7px;margin-left:auto">Napi új kártya <input id="dailyNewInput" type="number" min="0" max="60" value="' + state.dailyNew + '" style="width:64px;padding:5px 7px;border:1px solid var(--line);border-radius:7px;background:var(--card)"></label></div>' +
      "</div>";

    if (fresh === 0 && due === 0) {
      html += '<div class="card card-pad mt-2" style="border-color:var(--green)"><div class="spread"><div><h3 class="mt-0">Minden naprakész 🎉</h3><p class="small muted" style="margin:0">Nincs esedékes kártya. Jöhet egy vegyes feladatgyakorlás, vagy egy új témakör.</p></div>' +
        '<a class="btn btn-primary" href="#/gyakorlas?start=1">Feladatok</a></div></div>';
    }

    html += '<div class="card card-pad mt-2"><h3 class="mt-0">Témák szerint</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Témakör</th><th class="num">Esedékes</th><th class="num">Új</th><th class="num">Összes</th><th>Rögzülés</th><th></th></tr></thead><tbody>' +
      contentTopics().map(function (t) {
        var td = dueCount(t.id), tn = newCardCount(t.id), tt = CARDS.filter(function (c) { return c.topicId === t.id; }).length;
        return "<tr><td>" + esc(t.title) + '</td><td class="num">' + td + '</td><td class="num">' + tn + '</td><td class="num">' + tt + "</td>" +
          '<td class="bar-cell">' + progress(cardRetention(t.id)) + '</td><td><a class="btn btn-ghost btn-sm" href="#/ismetles?topic=' + t.id + '&start=1">Indítás</a></td></tr>';
      }).join("") + "</tbody></table></div></div>";

    view.innerHTML = html;

    var dni = $("#dailyNewInput");
    if (dni) {
      dni.addEventListener("change", function () {
        state.dailyNew = clamp(Number(dni.value) || 0, 0, 60);
        dni.value = state.dailyNew;
        save();
        toast("Napi új kártyakeret: " + state.dailyNew);
      });
    }
  }

  function startFlash(queue, topicId, mode) {
    flashSession = { queue: queue, idx: 0, revealed: false, results: { again: 0, hard: 0, good: 0, easy: 0 }, topicId: topicId, mode: mode };
    if (flashKeyHandler) document.removeEventListener("keydown", flashKeyHandler);
    flashKeyHandler = function (e) {
      if (!flashSession) return;
      var tag = (e.target && e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.code === "Space" || e.key === " ") {
        if (!flashSession.revealed) { e.preventDefault(); revealFlash(); }
      } else if (flashSession.revealed && ["1", "2", "3", "4"].indexOf(e.key) >= 0) {
        e.preventDefault();
        rateFlash(["again", "hard", "good", "easy"][Number(e.key) - 1]);
      }
    };
    document.addEventListener("keydown", flashKeyHandler);
    setCleanup(function () {
      if (flashKeyHandler) document.removeEventListener("keydown", flashKeyHandler);
      flashKeyHandler = null;
      flashSession = null;
    });
    renderFlashSession();
  }

  function renderFlashSession() {
    var s = flashSession;
    if (!s) return;
    var view = $("#view");
    var card = CARD_BY_ID[s.queue[s.idx]];
    if (!card) { renderFlashDone(); return; }
    var topic = TOPIC_BY_ID[card.topicId];
    var total = s.queue.length;
    var p = pct(s.idx, total);

    var html = '<div class="flash-wrap">' +
      '<div class="flash-progress"><span>' + (s.idx + 1) + " / " + total + "</span>" + progress(p) + "<span>" + esc(topic ? topic.title : "") + "</span></div>" +
      '<div class="flash-card">' +
      '<div class="flash-topic">' + esc(topic ? areaOf(topic).title : "") + " · " + (s.mode === "cram" ? "átfutás" : "ismétlés") + "</div>" +
      '<div class="flash-q">' + esc(card.q) + "</div>" +
      (s.revealed ? '<div class="flash-a">' + esc(card.a) + "</div>" : "") +
      "</div>";

    if (!s.revealed) {
      html += '<div class="flash-controls"><button class="btn btn-primary btn-lg" type="button" data-reveal>' + icon("wand", 17) + " Megmutatás</button></div>" +
        '<p class="tiny muted" style="text-align:center;margin-top:9px">Szóköz: megmutatás · 1–4: értékelés</p>';
    } else {
      html += '<p class="tiny muted" style="text-align:center;margin:14px 0 0">Mennyire ment?</p>' +
        '<div class="flash-controls">' +
        '<button class="btn rate-btn rate-again" type="button" data-rate="again">1 · Újra</button>' +
        '<button class="btn rate-btn rate-hard" type="button" data-rate="hard">2 · Nehéz</button>' +
        '<button class="btn rate-btn rate-good" type="button" data-rate="good">3 · Jó</button>' +
        '<button class="btn rate-btn rate-easy" type="button" data-rate="easy">4 · Könnyű</button>' +
        "</div>" +
        '<p class="tiny muted" style="text-align:center;margin-top:9px">Újra: ma még visszajön · Nehéz: 1 nap · Jó: ' + INTERVALS[Math.min(5, ((state.cards[card.id] || {}).box || 0) + 1)] + " nap · Könnyű: " + INTERVALS[Math.min(5, ((state.cards[card.id] || {}).box || 0) + 2)] + " nap</p>";
    }
    html += '<div class="row" style="justify-content:center;margin-top:20px"><a class="btn btn-ghost btn-sm" href="#/ismetles">Kilépés</a></div>';
    html += "</div>";

    view.innerHTML = html;
    var rb = $("[data-reveal]", view);
    if (rb) rb.addEventListener("click", revealFlash);
    $$("[data-rate]", view).forEach(function (b) {
      b.addEventListener("click", function () { rateFlash(b.getAttribute("data-rate")); });
    });
  }

  function revealFlash() {
    if (!flashSession) return;
    flashSession.revealed = true;
    renderFlashSession();
  }

  function rateFlash(rating) {
    var s = flashSession;
    if (!s) return;
    var card = CARD_BY_ID[s.queue[s.idx]];
    if (!card) return;
    var cs = state.cards[card.id] || { box: 0, seen: 0, good: 0, bad: 0 };
    cs.seen = (Number(cs.seen) || 0) + 1;
    if (rating === "again") {
      cs.box = 0;
      cs.due = todayISO();
      cs.bad = (Number(cs.bad) || 0) + 1;
    } else if (rating === "hard") {
      cs.box = Math.max(0, Number(cs.box) || 0);
      cs.due = iso(addDays(new Date(), 1));
    } else {
      cs.box = Math.min(5, (Number(cs.box) || 0) + (rating === "easy" ? 2 : 1));
      cs.due = iso(addDays(new Date(), INTERVALS[cs.box]));
      cs.good = (Number(cs.good) || 0) + 1;
    }
    cs.last = todayISO();
    state.cards[card.id] = cs;
    syncEvent("flashcard", card.id, card.topicId, {
      rating: rating, box: cs.box, due: cs.due, seen: cs.seen,
      good: cs.good, bad: cs.bad, last: cs.last
    });
    s.results[rating]++;
    bumpActivity(1);
    save();
    s.idx++;
    s.revealed = false;
    if (s.idx >= s.queue.length) renderFlashDone();
    else renderFlashSession();
    updateChrome();
  }

  function renderFlashDone() {
    var s = flashSession;
    if (!s) return;
    var view = $("#view");
    var n = s.queue.length;
    var good = s.results.good + s.results.easy;
    var acc = pct(good, n);
    var topic = s.topicId ? TOPIC_BY_ID[s.topicId] : null;
    var html = '<div class="flash-wrap"><div class="card card-pad" style="text-align:center;padding:34px">' +
      '<div style="font-size:34px;margin-bottom:6px">🎉</div>' +
      '<h1 style="margin:0 0 6px;font-size:28px;letter-spacing:-.03em">Végére értél</h1>' +
      '<p class="muted" style="margin:0 0 18px">' + n + " kártya · " + good + " jó vagy könnyű · " + acc + "% sikerarány</p>" +
      '<div class="row" style="justify-content:center">' +
      '<div class="kpi"><strong>' + s.results.good + "</strong>jó</div>" +
      '<div class="kpi"><strong>' + s.results.easy + "</strong>könnyű</div>" +
      '<div class="kpi"><strong>' + s.results.hard + "</strong>nehéz</div>" +
      '<div class="kpi"><strong>' + s.results.again + "</strong>újra</div>" +
      "</div>" +
      '<div class="row mt-3" style="justify-content:center">' +
      '<a class="btn btn-primary" href="#/ismetles?' + (s.topicId ? "topic=" + s.topicId + "&" : "") + 'start=1">Új kör</a>' +
      (s.topicId ? '<a class="btn btn-ghost" href="#/gyakorlas?topic=' + s.topicId + '&start=1">Feladatok</a>' : '<a class="btn btn-ghost" href="#/gyakorlas?start=1">Vegyes feladatok</a>') +
      '<a class="btn btn-ghost" href="#/ismetles">Vissza</a></div>' +
      (topic ? '<p class="tiny muted mt-2">Téma: ' + esc(topic.title) + " · rögzülés: " + cardRetention(topic.id) + "%</p>" : "") +
      "</div></div>";
    view.innerHTML = html;
    updateChrome();
  }

  /* ---------- Emelt biológia – külön tanulókártyák ----------
     Forrás: biologia_szokartyak.xlsx. Saját globális adat és saját haladási
     kulcs (state.studyCards); a meglévő cards/attempts adatokat nem érinti. */
  var studySession = null;
  var studyKeyHandler = null;

  function studyCardData() {
    if (state.subject !== "bio-emelt") return null;
    return window.ERETTSEGI_BIO_TANULOKARTYAK || null;
  }
  function studyCategory(data, cid) {
    for (var i = 0; i < (data.categories || []).length; i++) {
      if (data.categories[i].id === cid) return data.categories[i];
    }
    return null;
  }
  function studyShuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function viewStudyCards(query) {
    var data = studyCardData();
    var view = $("#view");
    if (!data) {
      view.innerHTML = pageHead("Tanulókártyák", "Nem elérhető", "Ez a pakli kizárólag az emelt biológia tananyagához tartozik.") +
        '<div class="callout mt-2"><p>Válts az <b>Emelt biológia</b> tantárgyra a Tanulókártyák használatához.</p></div>';
      return;
    }
    var catId = query.cat && studyCategory(data, query.cat) ? query.cat : "";
    var shuffle = query.shuffle === "1";
    var pool = (data.cards || []).filter(function (c) { return !catId || c.category === catId; });
    if (query.start === "1") {
      if (!pool.length) { toast("Ebben a témakörben nincs kártya."); return; }
      startStudy(pool, catId, shuffle);
      return;
    }

    var known = (data.cards || []).filter(function (c) { return (state.studyCards[c.id] || {}).known; }).length;
    var total = (data.cards || []).length;
    var cat = catId ? studyCategory(data, catId) : null;
    var qs = (catId ? "cat=" + encodeURIComponent(catId) + "&" : "");
    var html = pageHead("Tanulókártyák", "Emelt biológia – " + data.sourceLabel.replace("Forrás: ", ""),
      "Témakörönként és vegyesen is gyakorolható. A válasz csak a megmutatás után jelenik meg.");
    html += '<div class="callout"><p><b>' + esc(data.sourceLabel) + '</b> · ' + total + " kártya, " +
      data.categories.length + " témakör. A sorszámok az eredeti fájlból származnak; a hézagokat nem pótoltuk.</p></div>";
    html += '<div class="stat-grid">' +
      statCard("Összes kártya", total + "<small> db</small>", cat ? "ebben a témakörben" : "az egész pakliban") +
      statCard("Témakörök", data.categories.length + "<small> db</small>", "a munkafüzet szerint") +
      statCard("Tudom", known + "<small> db</small>", "megjelölt kártya") +
      statCard("Még gyakorlom", (total - known) + "<small> db</small>", "nem jelöltél Tudom-ot") +
      "</div>";
    html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">Gyakorlás indítása</h3>' +
      '<p class="small muted" style="margin:0">' + (cat ? esc(cat.title) : "Minden témakör") + " · " + pool.length + ' kártya</p></div>' +
      (catId ? '<a class="btn btn-ghost btn-sm" href="#/tanulokartyak">Összes témakör</a>' : "") + "</div>" +
      '<div class="row mt-2"><a class="btn btn-primary btn-lg" href="#/tanulokartyak?' + qs + 'start=1">' + icon("play", 17) +
      " Gyakorlás (" + pool.length + " kártya)</a>" +
      '<a class="btn btn-ghost" href="#/tanulokartyak?' + qs + 'shuffle=1&start=1">Pakli megkeverése és gyakorlás</a></div></div>';

    html += '<div class="card card-pad mt-2"><h3 class="mt-0">Témakörök szerint</h3>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Témakör</th><th class="num">Kártyák</th>' +
      '<th class="num">Tudom</th><th>Haladás</th><th></th></tr></thead><tbody>' +
      data.categories.map(function (c) {
        var cs = (data.cards || []).filter(function (x) { return x.category === c.id; });
        var kn = cs.filter(function (x) { return (state.studyCards[x.id] || {}).known; }).length;
        return "<tr><td>" + esc(c.title) + '</td><td class="num">' + cs.length + '</td><td class="num">' + kn + "</td>" +
          '<td class="bar-cell">' + progress(pct(kn, cs.length)) + '</td><td><a class="btn btn-ghost btn-sm" href="#/tanulokartyak?cat=' +
          encodeURIComponent(c.id) + '&start=1">Gyakorlás</a></td></tr>';
      }).join("") + "</tbody></table></div></div>";

    html += '<div class="card card-pad mt-2"><h3 class="mt-0">Kártyák listája</h3>' +
      '<p class="small muted">A kérdés az előlap, a válasz a hátlap. A listában mindkettő olvasható.</p>' +
      data.categories.map(function (c) {
        var cs = (data.cards || []).filter(function (x) { return x.category === c.id; });
        return '<details class="exp-item"><summary><b>' + esc(c.title) + "</b> · " + cs.length + " kártya</summary>" +
          '<ol class="study-list">' + cs.map(function (x) {
            return "<li><strong>" + esc(x.q) + '</strong><div class="study-list-a">' + esc(x.a) + "</div></li>";
          }).join("") + "</ol></details>";
      }).join("") + "</div>";
    view.innerHTML = html;
  }

  function startStudy(pool, catId, shuffle) {
    var ids = pool.map(function (c) { return c.id; });
    if (shuffle) ids = studyShuffle(ids);
    studySession = { queue: ids, idx: 0, revealed: false, category: catId, shuffle: shuffle,
      results: { known: 0, again: 0 } };
    if (studyKeyHandler) document.removeEventListener("keydown", studyKeyHandler);
    studyKeyHandler = function (e) {
      if (!studySession) return;
      var tag = (e.target && e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (!studySession.revealed && (e.code === "Space" || e.key === " ")) {
        e.preventDefault(); studyReveal();
      } else if (studySession.revealed && e.key === "1") {
        e.preventDefault(); studyRate("again");
      } else if (studySession.revealed && e.key === "2") {
        e.preventDefault(); studyRate("known");
      }
    };
    document.addEventListener("keydown", studyKeyHandler);
    setCleanup(function () {
      if (studyKeyHandler) document.removeEventListener("keydown", studyKeyHandler);
      studyKeyHandler = null;
      studySession = null;
    });
    renderStudyCard();
  }

  function studyCardById(id) {
    var data = studyCardData();
    if (!data) return null;
    for (var i = 0; i < (data.cards || []).length; i++) if (data.cards[i].id === id) return data.cards[i];
    return null;
  }

  function renderStudyCard() {
    var s = studySession;
    if (!s) return;
    var view = $("#view");
    var card = studyCardById(s.queue[s.idx]);
    if (!card) { renderStudyDone(); return; }
    var cat = studyCategory(studyCardData() || { categories: [] }, card.category);
    var total = s.queue.length;
    var html = '<div class="flash-wrap study-card">' +
      '<div class="flash-progress"><span>Kártya ' + (s.idx + 1) + " / " + total + "</span>" +
      progress(pct(s.idx, total)) + "<span>Hátra: " + (total - s.idx - 1) + "</span></div>" +
      '<div class="flash-card">' +
      '<div class="flash-topic">' + esc(cat ? cat.title : "Tanulókártya") + " · sorszám " + esc(card.no) + "</div>" +
      '<div class="flash-q study-q">' + esc(card.q) + "</div>" +
      (s.revealed ? '<div class="flash-a study-a">' + esc(card.a) + "</div>" : "") +
      "</div>";
    if (!s.revealed) {
      html += '<div class="flash-controls"><button class="btn btn-primary btn-lg" type="button" data-study-reveal>' +
        icon("wand", 17) + " Válasz megjelenítése</button></div>" +
        '<p class="tiny muted" style="text-align:center;margin-top:9px">Szóköz: válasz megjelenítése</p>';
    } else {
      html += '<p class="tiny muted" style="text-align:center;margin:14px 0 0">Mit jelölsz?</p>' +
        '<div class="flash-controls">' +
        '<button class="btn rate-btn rate-again" type="button" data-study-rate="again">1 · Újra gyakorlom</button>' +
        '<button class="btn rate-btn rate-easy" type="button" data-study-rate="known">2 · Tudom</button></div>' +
        '<p class="tiny muted" style="text-align:center;margin-top:9px">Az „Újra gyakorlom” a kártyát a pakli végére teszi; a „Tudom” rögzíti a haladást.</p>';
    }
    html += '<div class="row" style="justify-content:center;margin-top:20px"><a class="btn btn-ghost btn-sm" href="#/tanulokartyak">Kilépés</a></div>' +
      '<p class="tiny muted" style="text-align:center;margin-top:12px">' + esc((studyCardData() || {}).sourceLabel || "Forrás: biologia_szokartyak.xlsx") + "</p></div>";
    view.innerHTML = html;
    var rb = $("[data-study-reveal]", view);
    if (rb) rb.addEventListener("click", studyReveal);
    $$("[data-study-rate]", view).forEach(function (b) {
      b.addEventListener("click", function () { studyRate(b.getAttribute("data-study-rate")); });
    });
  }

  function studyReveal() {
    if (!studySession) return;
    studySession.revealed = true;
    renderStudyCard();
  }

  function studyRate(rating) {
    var s = studySession;
    if (!s) return;
    var id = s.queue[s.idx];
    var st = state.studyCards[id] || { seen: 0, known: false, again: 0, knownTimes: 0 };
    st.seen = (Number(st.seen) || 0) + 1;
    st.last = todayISO();
    if (rating === "again") {
      st.known = false;
      st.again = (Number(st.again) || 0) + 1;
      s.queue.push(id);
      s.results.again++;
    } else {
      st.known = true;
      st.knownTimes = (Number(st.knownTimes) || 0) + 1;
      s.results.known++;
    }
    state.studyCards[id] = st;
    syncEvent("studycard", id, s.topicId || "", {
      rating: rating, seen: st.seen, known: !!st.known,
      again: st.again, knownTimes: st.knownTimes, last: st.last
    });
    bumpActivity(1);
    save();
    s.idx++;
    s.revealed = false;
    if (s.idx >= s.queue.length) renderStudyDone();
    else renderStudyCard();
    updateChrome();
  }

  function renderStudyDone() {
    var s = studySession;
    if (!s) return;
    var data = studyCardData() || {};
    var qs = s.category ? "cat=" + encodeURIComponent(s.category) + "&" : "";
    var html = '<div class="flash-wrap"><div class="card card-pad" style="text-align:center;padding:34px">' +
      '<div style="font-size:34px;margin-bottom:6px">🎉</div>' +
      "<h1 style=\"margin:0 0 6px;font-size:28px;letter-spacing:-.03em\">Végére értél</h1>" +
      '<p class="muted" style="margin:0 0 18px">' + s.results.known + " kártya tudom · " + s.results.again + " újra gyakorlom</p>" +
      '<div class="row" style="justify-content:center">' +
      '<div class="kpi"><strong>' + s.results.known + "</strong>tudom</div>" +
      '<div class="kpi"><strong>' + s.results.again + "</strong>újra</div></div>" +
      '<div class="row mt-3" style="justify-content:center">' +
      '<a class="btn btn-primary" href="#/tanulokartyak?' + qs + 'start=1">Új kör</a>' +
      '<a class="btn btn-ghost" href="#/tanulokartyak">Vissza a listához</a></div>' +
      '<p class="tiny muted mt-2">' + esc(data.sourceLabel || "Forrás: biologia_szokartyak.xlsx") + "</p>" +
      "</div></div>";
    $("#view").innerHTML = html;
    updateChrome();
  }

  /* ---------- Nézetek: feladatgyakorlás ---------- */
  var quiz = null;
  var quizKeyHandler = null;

  function quizTypeName(type) {
    if (type === "numeric") return "Számítás";
    if (type === "text") return "Kifejtős";
    if (type === "listening") return "Hallás – hanganyaggal";
    return "Feleletválasztós";
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function viewPretest(query) {
    var view = $("#view");
    var topicId = query.topic && TOPIC_BY_ID[query.topic] ? query.topic : "";
    var t = TOPIC_BY_ID[topicId];
    if (!t) {
      view.innerHTML = emptyState("🧭", "Nincs ilyen témakör", "Válassz témakört az előteszthez.", '<a class="btn btn-ghost" href="#/tananyag">Tananyag</a>');
      return;
    }
    var c = contentFor(topicId);
    var items = c ? c.pretest.slice() : [];
    if (!items.length && c) items = c.practice.slice(0, 6);
    if (!items.length) {
      view.innerHTML = emptyState("📝", "Nincs előteszt ebben a témában", "A követelmények és a feladatok így is elérhetők.", '<a class="btn btn-ghost" href="#/tananyag/' + topicId + '">Téma megnyitása</a>');
      return;
    }
    if (query.start === "1") {
      startQuiz(items, topicId, "", "pretest");
      return;
    }
    var pre = state.pretests[topicId];
    var html = pageHead("Diagnosztika", "Előteszt – " + esc(t.title),
      "Rövid, nem osztályozott felmérés. A válaszok után minden hibánál magyarázatot és célzott ismétlési javaslatot kapsz.");
    html += '<div class="card card-pad"><div class="spread"><div><h2 class="mt-0" style="font-size:20px">' + items.length + " kérdés</h2>" +
      '<p class="small muted" style="margin:0">' + (pre ? "Legutóbbi eredmény: " + pre.score + " / " + pre.total + " (" + fmtDate(parseISO(pre.date)) + ")" : "Még nem írtad meg ezt az előtesztet.") + "</p></div>" +
      badge(isEmelt() ? "Emelt szint" : "Középszint", "badge-brand") + "</div>" +
      '<div class="row mt-2"><a class="btn btn-primary" href="#/eloteszt?topic=' + topicId + '&start=1">' + icon("play", 16) + " Előteszt indítása</a>" +
      '<a class="btn btn-ghost" href="#/tananyag/' + topicId + '?tab=attekintes">Áttekintés</a>' +
      '<a class="btn btn-ghost" href="#/tananyag/' + topicId + '">Tananyag</a></div></div>';
    html += '<div class="card card-pad mt-2"><h3 class="mt-0">Amit a teszt mér</h3>' +
      bulletListHtml((c && c.meta && c.meta.objectives) || ["kulcsfogalmak", "összefüggések", "számítási rutin"], "prose compact") +
      '<p class="tiny muted">Ha valamelyik pontra bizonytalan vagy, a lecke utáni visszahívással és a feladatokkal zárd le.</p></div>';
    view.innerHTML = html;
  }

  function viewRecall(query) {
    var view = $("#view");
    var topicId = query.topic && TOPIC_BY_ID[query.topic] ? query.topic : "";
    var t = TOPIC_BY_ID[topicId];
    if (!t) {
      view.innerHTML = emptyState("🧭", "Nincs ilyen témakör", "Válassz témakört a visszahíváshoz.", '<a class="btn btn-ghost" href="#/tananyag">Tananyag</a>');
      return;
    }
    var c = contentFor(topicId);
    var all = c ? c.recall.slice() : [];
    var lesson = query.lesson || "";
    var items = lesson ? all.filter(function (r) { return r.lessonId === lesson; }) : all;
    if (!items.length) {
      view.innerHTML = emptyState("🔁", "Nincs visszahívó kérdés", "Ehhez a leckéhez még nincs rövid kérdéssor; használd a kártyákat.", '<a class="btn btn-ghost" href="#/tananyag/' + topicId + '?tab=visszahivo">Összes visszahívás</a>');
      return;
    }
    if (query.start === "1") {
      var quizItems = items.map(function (r) {
        return {
          id: r.id, type: "text", q: r.q, topicId: topicId,
          answer: r.a || "", accept: r.accept || [], keywords: r.keywords || [],
          explain: r.explain || "A leckében szereplő megfogalmazás alapján ellenőrizd a válaszod.",
          retry: r.retry || "Nézd át újra a kapcsolódó leckét, és saját szavaiddal válaszolj."
        };
      });
      startQuiz(quizItems, topicId, "text", "recall");
      return;
    }
    var html = pageHead("Visszahívás", "Lecke utáni gyakorlás – " + esc(t.title),
      "Rövid kérdések fejből. A mintamegoldás megjelenítése után magad értékeled a válaszod.");
    html += '<div class="card card-pad"><div class="spread"><div><h2 class="mt-0" style="font-size:20px">' + items.length + " kérdés</h2>" +
      '<p class="small muted" style="margin:0">' + (lesson ? esc(lesson) : "Az egész témakör visszahívó kérdései") + "</p></div>" +
      badge("Aktív felidézés", "badge-brand") + "</div>" +
      '<div class="row mt-2"><a class="btn btn-primary" href="#/visszahivo?topic=' + topicId + (lesson ? '&lesson=' + encodeURIComponent(lesson) : "") + '&start=1">' + icon("play", 16) + " Indítás</a>" +
      '<a class="btn btn-ghost" href="#/tananyag/' + topicId + '?tab=visszahivo">Kérdések listája</a></div></div>';
    view.innerHTML = html;
  }

  function viewPractice(query) {
    var view = $("#view");
    if (query.start === "1") {
      var topicId = query.topic && TOPIC_BY_ID[query.topic] ? query.topic : "";
      var mode = ["mcq", "numeric", "text"].indexOf(query.mode) >= 0 ? query.mode : "";
      var count = Number(query.count) || 10;
      var pool = PRACTICE.filter(function (p) {
        return (!topicId || p.topicId === topicId) && (!mode || p.type === mode);
      });
      if (!pool.length) {
        toast("Ebben a szűrésben nincs feladat.");
      } else {
        startQuiz(shuffle(pool).slice(0, count > 0 ? count : pool.length), topicId, mode);
        return;
      }
    }

    var ps = practiceStats();
    var sample = contentTopics().slice(0, 3).map(function (t) { return t.title; }).join(", ");
    var html = pageHead("Gyakorlás", "Feladatok, azonnali magyarázattal",
      "A feladatok a(z) " + esc(subject().name) + " tantárgy tananyagához tartoznak" + (sample ? " (például: " + esc(sample) + ")" : "") + ". Minden válasz után levezetést vagy indoklást kapsz – a hiba itt tanulás, nem bukás.");

    html += trackBar();

    html += '<div class="stat-grid">' +
      statCard("Elérhető feladat", PRACTICE.length + "<small> db</small>", contentTopics().length + " témából") +
      statCard("Megoldott", (ps.right + ps.wrong) + "<small> válasz</small>", ps.acc + "% pontosság") +
      statCard("Helyes", ps.right + "<small> db</small>", "összes próbálkozásból") +
      statCard("Hibás", ps.wrong + "<small> db</small>", "ismételd meg őket") +
      "</div>";

    html += '<div class="card card-pad mt-2"><div class="spread"><div><h2 class="mt-0" style="font-size:20px">Indíts gyakorlást</h2><p class="small muted" style="margin:0">Válassz témát, feladattípust és mennyiséget.</p></div>' +
      badge("Vegyes mód", "badge-brand") + "</div>" +
      '<div class="chips mt-2"><a class="chip active" href="#/gyakorlas?start=1">Vegyes – minden téma</a>' +
      contentTopics().map(function (t) {
        return '<a class="chip" href="#/gyakorlas?topic=' + t.id + '&start=1">' + esc(t.title) + "</a>";
      }).join("") + "</div>" +
      '<div class="row mt-2">' +
      '<a class="btn btn-primary btn-lg" href="#/gyakorlas?start=1">' + icon("play", 17) + " 10 vegyes feladat</a>" +
      '<a class="btn btn-ghost" href="#/gyakorlas?mode=numeric&start=1">Csak számítás</a>' +
      '<a class="btn btn-ghost" href="#/gyakorlas?mode=text&start=1">Csak kifejtős</a>' +
      '<a class="btn btn-ghost" href="#/gyakorlas?count=0&start=1">Összes feladat</a>' +
      "</div></div>";

    html += '<div class="card card-pad mt-2"><h3 class="mt-0">Témák szerint</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Témakör</th><th class="num">Feladat</th><th class="num">Jó</th><th class="num">Hibás</th><th>Pontosság</th><th></th></tr></thead><tbody>' +
      contentTopics().map(function (t) {
        var c = contentFor(t.id);
        var s = practiceStats(t.id);
        return "<tr><td>" + esc(t.title) + '</td><td class="num">' + c.practice.length + '</td><td class="num">' + s.right + '</td><td class="num">' + s.wrong + '</td>' +
          '<td class="bar-cell">' + progress(s.acc) + '</td><td><a class="btn btn-ghost btn-sm" href="#/gyakorlas?topic=' + t.id + '&start=1">Indítás</a></td></tr>';
      }).join("") + "</tbody></table></div></div>";

    html += '<div class="todo-note mt-2"><b>Tipp:</b> a számítási feladatoknál mindig írd fel az adatokat, a képletet és a mértékegységet. A kifejtős válasz után hasonlítsd össze a kulcsszavakat a mintamegoldással – a vizsgán a lényeg megfogalmazásáért is pont jár.</div>';

    view.innerHTML = html;
  }

  function startQuiz(items, topicId, mode, kind) {
    quiz = {
      items: items, idx: 0, answers: [], revealed: false, selected: null,
      correct: null, userRaw: "", recorded: false, selfGrade: null,
      topicId: topicId || "", mode: mode || "", kind: kind || "practice",
      label: topicId && TOPIC_BY_ID[topicId] ? TOPIC_BY_ID[topicId].title : "Vegyes feladatok"
    };
    if (quizKeyHandler) document.removeEventListener("keydown", quizKeyHandler);
    quizKeyHandler = function (e) {
      if (!quiz) return;
      var tag = (e.target && e.target.tagName || "").toLowerCase();
      if (tag === "textarea" || tag === "select") return;
      var item = quiz.items[quiz.idx];
      if (!item) return;
      if ((item.type === "mcq" || item.type === "listening") && !quiz.revealed && ["1", "2", "3", "4"].indexOf(e.key) >= 0) {
        e.preventDefault();
        answerMcq(Number(e.key) - 1);
      } else if (e.key === "Enter") {
        if (item.type === "numeric" && !quiz.revealed && tag === "input") {
          e.preventDefault();
          answerNumeric();
        } else if (quiz.recorded) {
          e.preventDefault();
          quizNext();
        }
      }
    };
    document.addEventListener("keydown", quizKeyHandler);
    setCleanup(function () {
      if (quizKeyHandler) document.removeEventListener("keydown", quizKeyHandler);
      quizKeyHandler = null;
      quiz = null;
    });
    renderQuiz();
  }

  function renderQuiz() {
    if (!quiz) return;
    var view = $("#view");
    if (quiz.idx >= quiz.items.length) { renderQuizResults(); return; }
    var item = quiz.items[quiz.idx];
    var topic = TOPIC_BY_ID[item.topicId];
    var progressVal = pct(quiz.idx, quiz.items.length);

    var html = '<div class="quiz-wrap">' +
      '<div class="quiz-head"><span>' + (quiz.idx + 1) + " / " + quiz.items.length + "</span>" + progress(progressVal) + "<span>" + esc(topic ? topic.title : "") + "</span></div>" +
      '<div class="quiz-card">' +
      '<div class="row" style="gap:7px;margin-bottom:10px">' + badge(quizTypeName(item.type), "badge-outline") +
      (topic ? badge(topic.title, "badge-brand") : "") + "</div>" +
      '<h2 class="quiz-q">' + esc(item.q) + "</h2>" +
      (item.qHtml ? '<div class="quiz-data">' + item.qHtml + "</div>" : "") +
      (quiz.kind === "pretest" ? '<p class="tiny muted">Diagnosztikus kérdés – nem számít a jegyzékbe.</p>' : "");

    /* Hallás: a hivatalos hanganyag hivatkozása. A leirat CSAK a válasz
       rögzítése után jelenik meg, így a hallásértés gyakorlása megmarad. */
    if (item.type === "listening") {
      html += '<div class="audio-box">' +
        '<a class="btn btn-soft btn-sm" href="' + esc(item.audioUrl || "") + '" target="_blank" rel="noopener noreferrer">' +
        icon("target", 15) + " " + esc(item.audioLabel || "Hivatalos hanganyag") + " ↗</a>" +
        '<p class="small muted" style="margin:8px 0 0">Hallgasd meg kétszer (másodszor megszakításokkal). ' +
        'A kérdéseket a lejátszás előtt olvasd el. A leiratot csak a válaszadás után mutatjuk meg — ' +
        'ha nincs internet, ez a feladat nem használható hallásgyakorlatként.</p>' +
        (quiz.revealed && item.transcript
          ? '<details class="transcript mt-2"><summary>Leirat megtekintése (a válasz után)</summary><p class="small">' + esc(item.transcript) + "</p></details>"
          : "") +
        "</div>";
    }

    if (item.type === "mcq" || item.type === "listening") {
      html += '<div class="quiz-options">' + item.options.map(function (opt, i) {
        var cls = "";
        if (quiz.revealed) {
          if (i === item.correct) cls = "correct";
          else if (i === quiz.selected) cls = "wrong";
        }
        return '<button type="button" class="quiz-option ' + cls + '" data-opt="' + i + '"' + (quiz.revealed ? " disabled" : "") + ">" +
          '<span class="opt-letter">' + String.fromCharCode(65 + i) + "</span><span>" + esc(opt) + "</span></button>";
      }).join("") + "</div>";
      if (!quiz.revealed) html += '<p class="tiny muted" style="margin:12px 0 0">Válassz – vagy nyomd meg az 1–4 billentyűt.</p>';
    } else if (item.type === "numeric") {
      html += '<div class="quiz-input-row"><input id="quizNumeric" type="text" inputmode="decimal" placeholder="Pl. 35,5" value="' + esc(quiz.userRaw || "") + '"' + (quiz.revealed ? " disabled" : "") + ">" +
        '<span class="unit">' + esc(item.unit || "érték") + "</span>" +
        (!quiz.revealed ? '<button type="button" class="btn btn-primary" data-check>' + icon("check", 16) + " Ellenőrzés</button>" : "") + "</div>" +
        (!quiz.revealed ? '<p class="tiny muted" style="margin:12px 0 0">Tizedesvessző vagy pont, szóköz, szorzásjeles hatvány (pl. 6,022·10²³) és Unicode index is elfogadható. Az egységet nem kell beírni.</p>' : "");
    } else {
      html += '<textarea class="quiz-textarea" id="quizText" placeholder="Írd le a válaszod…"' + (quiz.revealed ? " disabled" : "") + ">" + esc(quiz.userRaw || "") + "</textarea>";
      if (!quiz.revealed) {
        html += '<div class="row mt-2"><button type="button" class="btn btn-primary" data-reveal-text>' + icon("wand", 16) + " Megmutatás és önértékelés</button>" +
          '<span class="tiny muted">A kifejtős választ te értékeled a minta alapján.</span></div>';
      }
    }

    if (quiz.revealed) html += quizFeedbackHtml(item);
    html += "</div>";
    if (quiz.recorded) {
      html += '<div class="row mt-2" style="justify-content:flex-end"><button type="button" class="btn btn-primary" data-next>' +
        (quiz.idx + 1 >= quiz.items.length ? "Eredmény" : "Következő") + " " + icon("arrow", 16) + "</button></div>";
    }
    html += '<div class="row" style="justify-content:space-between;margin-top:16px"><a class="btn btn-ghost btn-sm" href="#/gyakorlas">Kilépés</a>' +
      '<span class="tiny muted">Helyes eddig: ' + quiz.answers.filter(function (a) { return a.right; }).length + " / " + quiz.answers.length + "</span></div>";
    html += "</div>";

    view.innerHTML = html;

    $$("[data-opt]", view).forEach(function (b) {
      b.addEventListener("click", function () { answerMcq(Number(b.getAttribute("data-opt"))); });
    });
    var chk = $("[data-check]", view);
    if (chk) chk.addEventListener("click", answerNumeric);
    var rev = $("[data-reveal-text]", view);
    if (rev) rev.addEventListener("click", revealText);
    $$("[data-self]", view).forEach(function (b) {
      b.addEventListener("click", function () { selfGradeText(b.getAttribute("data-self") === "1"); });
    });
    var nxt = $("[data-next]", view);
    if (nxt) nxt.addEventListener("click", quizNext);
    var inp = $("#quizNumeric");
    if (inp && !quiz.revealed) {
      inp.focus();
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); answerNumeric(); } });
    }
    var ta = $("#quizText");
    if (ta) ta.addEventListener("input", function () { if (quiz) quiz.userRaw = ta.value; });
  }

  function retryHtml(item) {
    var text = item.retry || "Ismételd át a kapcsolódó leckét, majd próbáld újra ugyanezt a feladatot.";
    var href = "#/tananyag/" + encodeURIComponent(item.topicId || (quiz && quiz.topicId) || "");
    return '<div class="retry-note"><b>Következő lépés:</b> ' + esc(text) +
      ((item.topicId || (quiz && quiz.topicId)) ? ' <a href="' + href + '">Lecke megnyitása →</a>' : "") + "</div>";
  }
  function autoTextMatch(item) {
    var accepts = item.accept || [];
    if (!accepts.length) return null;
    for (var i = 0; i < accepts.length; i++) {
      if (sameChemAnswer(quiz.userRaw, accepts[i])) return true;
    }
    return false;
  }
  function quizFeedbackHtml(item) {
    var meta = "";
    if (item.pont || item.source || item.eredet) {
      meta = '<div class="tiny muted" style="margin-top:8px">' +
        (item.pont ? "Eredeti pontérték: <b>" + esc(item.pont) + "</b>. " : "") +
        (item.eredet ? "Eredet: " + esc(item.eredet.ev + " " + item.eredet.idoszak + " · " + item.eredet.feladat) + ". " : "") +
        (item.source ? esc(item.source) : "") + "</div>";
    }
    if (item.type === "text") {
      var answer = String(item.answer || "");
      var auto = autoTextMatch(item);
      var hits = (item.keywords || []).filter(function (k) {
        return chemLoose(quiz.userRaw).indexOf(chemLoose(k)) >= 0 || chemNorm(quiz.userRaw).indexOf(chemNorm(k)) >= 0;
      });
      var html = '<div class="model-answer"><h4>Mintamegoldás – a gondolatmenettel</h4><div>' + esc(answer) + "</div>" +
        (item.keywords && item.keywords.length ? '<div class="row mt-2">' + item.keywords.map(function (k) {
          var ok = hits.indexOf(k) >= 0;
          return '<span class="badge ' + (ok ? "badge-green" : "badge-outline") + '">' + (ok ? "✓ " : "○ ") + esc(k) + "</span>";
        }).join("") + "</div>" : "") +
        ((item.keywords && item.keywords.length) ? '<p class="tiny muted" style="margin:8px 0 0">Talált kulcsszavak: ' + hits.length + " / " + item.keywords.length + "</p>" : "") + "</div>";
      if (auto === true && quiz.recorded) {
        html = '<div class="feedback ok"><b>Helyes – a kémiai jelölés elfogadott formáját használtad.</b></div>' + html + retryHtml(item);
      } else if (!quiz.recorded) {
        html = '<div class="feedback ' + (auto === false ? "bad" : "neutral") + '">' +
          (auto === false ? "<b>Még nem egyezik a mintamegoldással.</b> " : "") +
          "Hasonlítsd össze a válaszod a minta szerkezetével, majd értékeld magad.</div>" + html +
          '<div class="row mt-2"><button type="button" class="btn btn-soft" data-self="1">' + icon("check", 16) + " Sikerült</button>" +
          '<button type="button" class="btn btn-danger" data-self="0">Nem sikerült</button>' +
          '<span class="tiny muted">Légy szigorú: a lényeg hiányzik?</span></div>';
      } else {
        html = '<div class="feedback ' + (quiz.selfGrade ? "ok" : "bad") + '">' + (quiz.selfGrade ? "<b>Rögzítve: sikerült.</b> " : "<b>Rögzítve: nem sikerült.</b> ") + "Nézd át újra a mintamegoldás szerkezetét.</div>" + html + retryHtml(item);
      }
      return html + meta;
    }
    if (item.type === "numeric") {
      var ok = !!quiz.correct;
      var alt = (item.accept || []).map(function (x) { return String(x); }).join("; ");
      return '<div class="feedback ' + (ok ? "ok" : "bad") + '"><b>' + (ok ? "Helyes!" : "Nem talált.") + "</b> A helyes érték: <b>" + esc(item.answer) + " " + esc(item.unit || "") + "</b>." +
        (alt ? '<div class="tiny">Elfogadott alakok: ' + esc(alt) + "</div>" : "") +
        (item.explain ? '<p class="small" style="margin:8px 0 0">' + esc(item.explain) + "</p>" : "") +
        (item.steps ? '<div class="step-list mt-2">' + item.steps.map(function (s) { return "<div>" + esc(s) + "</div>"; }).join("") + "</div>" : "") +
        "</div>" + retryHtml(item) + meta;
    }
    return '<div class="feedback ' + (quiz.correct ? "ok" : "bad") + '"><b>' + (quiz.correct ? "Helyes!" : "Nem talált.") + "</b> " + esc(item.explain || "") + "</div>" + retryHtml(item) + meta;
  }

  function recordAnswer(item, right, user) {
    if (quiz.recorded) return;
    var a = state.attempts[item.id] || { right: 0, wrong: 0 };
    if (right) a.right = (Number(a.right) || 0) + 1;
    else a.wrong = (Number(a.wrong) || 0) + 1;
    a.last = todayISO();
    state.attempts[item.id] = a;
    syncEvent(right ? "practice-correct" : "practice-wrong", item.id, item.topicId, {
      right: !!right, userAnswer: user, correctCount: a.right, wrongCount: a.wrong, last: a.last
    });
    quiz.answers.push({ id: item.id, topicId: item.topicId, right: !!right, user: user });
    quiz.recorded = true;
    var tid = quiz.topicId || item.topicId;
    if (tid) {
      state.lastPracticed[tid] = todayISO();
      var rp = Array.isArray(state.reviewPoints[tid]) ? state.reviewPoints[tid] : [];
      rp = rp.filter(function (x) { return x.itemId !== item.id; });
      if (!right) {
        rp.push({ itemId: item.id, q: item.q, why: item.retry || item.explain || "Át kell ismételni a kapcsolódó leckét.", due: todayISO() });
        state.reviewPoints[tid] = rp.slice(-40);
      } else {
        state.reviewPoints[tid] = rp;
      }
    }
    bumpActivity(1);
    save();
  }

  function answerMcq(i) {
    if (!quiz || quiz.revealed) return;
    var item = quiz.items[quiz.idx];
    if (!item || (item.type !== "mcq" && item.type !== "listening")) return;
    quiz.revealed = true;
    quiz.selected = i;
    quiz.correct = i === item.correct;
    recordAnswer(item, quiz.correct, i);
    renderQuiz();
  }

  function answerNumeric() {
    if (!quiz || quiz.revealed) return;
    var item = quiz.items[quiz.idx];
    if (!item || item.type !== "numeric") return;
    var inp = $("#quizNumeric");
    var raw = inp ? inp.value : quiz.userRaw;
    if (String(raw).trim() === "") { toast("Írj be egy számot."); if (inp) inp.focus(); return; }
    quiz.userRaw = raw;
    var v = parseNumLoose(raw);
    if (isNaN(v)) { toast("Nem értelmezhető szám. Pl. 4,51 vagy 6,022·10²³ alakban írd."); if (inp) inp.focus(); return; }
    var tol = Number(item.tolerance) || 0;
    quiz.correct = Math.abs(v - Number(item.answer)) <= tol + 1e-9;
    if (!quiz.correct && Array.isArray(item.accept)) {
      for (var i = 0; i < item.accept.length; i++) {
        var av = parseNumLoose(item.accept[i]);
        if (!isNaN(av) && Math.abs(v - av) <= tol + 1e-9) { quiz.correct = true; break; }
      }
    }
    quiz.revealed = true;
    recordAnswer(item, quiz.correct, raw);
    renderQuiz();
  }

  function revealText() {
    if (!quiz || quiz.revealed) return;
    var ta = $("#quizText");
    quiz.userRaw = ta ? ta.value : quiz.userRaw;
    var item = quiz.items[quiz.idx];
    var auto = item ? autoTextMatch(item) : null;
    if (auto === true) {
      /* A kémiai jelölés ésszerű alternatíváit automatikusan elfogadjuk. */
      quiz.correct = true;
      quiz.selfGrade = true;
      recordAnswer(item, true, quiz.userRaw);
    }
    quiz.revealed = true;
    renderQuiz();
  }

  function selfGradeText(ok) {
    if (!quiz || quiz.recorded) return;
    var item = quiz.items[quiz.idx];
    quiz.selfGrade = !!ok;
    recordAnswer(item, ok, quiz.userRaw);
    renderQuiz();
  }

  function quizNext() {
    if (!quiz) return;
    quiz.idx++;
    quiz.revealed = false;
    quiz.selected = null;
    quiz.correct = null;
    quiz.userRaw = "";
    quiz.recorded = false;
    quiz.selfGrade = null;
    renderQuiz();
  }

  function renderQuizResults() {
    var view = $("#view");
    if (!quiz) return;
    var total = quiz.items.length;
    var right = quiz.answers.filter(function (a) { return a.right; }).length;
    var pctVal = pct(right, total);
    var byTopic = {};
    quiz.answers.forEach(function (a) {
      if (!byTopic[a.topicId]) byTopic[a.topicId] = { right: 0, total: 0 };
      byTopic[a.topicId].total++;
      if (a.right) byTopic[a.topicId].right++;
    });
    var wrongItems = quiz.answers.filter(function (a) { return !a.right; }).map(function (a) {
      return quiz.items.filter(function (i) { return i.id === a.id; })[0];
    }).filter(Boolean);

    if (quiz.kind === "pretest" && quiz.topicId) {
      state.pretests[quiz.topicId] = { date: todayISO(), score: right, total: total };
      syncEvent("pretest", quiz.topicId, quiz.topicId, { score: right, total: total, date: todayISO() });
      save();
    } else if (quiz.kind === "recall" && quiz.topicId) {
      state.recallDone[quiz.topicId] = { date: todayISO(), score: right, total: total };
      syncEvent("recall", quiz.topicId, quiz.topicId, { score: right, total: total, date: todayISO() });
      save();
    }
    var kindLabel = quiz.kind === "pretest" ? "Diagnosztikus előteszt kész" : quiz.kind === "recall" ? "Visszahívás kész" : "Gyakorlás kész";
    var nextStep = pctVal >= 75
      ? '<a class="btn btn-primary" href="#/tananyag/' + quiz.topicId + '?tab=feladatok">Emelt szintű feladatok</a>'
      : '<a class="btn btn-primary" href="#/tananyag/' + quiz.topicId + '">A tananyag átismétlése</a>';

    var html = '<div class="quiz-wrap"><div class="card card-pad" style="text-align:center;padding:34px">' +
      '<div class="eyebrow">' + kindLabel + '</div>' +
      '<h1 style="margin:0 0 6px;font-size:32px;letter-spacing:-.03em">' + right + " / " + total + " helyes</h1>" +
      '<p class="muted" style="margin:0 0 12px">' + pctVal + "% pontosság · " + esc(quiz.label) + "</p>" +
      '<div style="max-width:340px;margin:0 auto">' + progress(pctVal) + "</div>" +
      '<div class="row mt-3" style="justify-content:center">' +
      '<div class="kpi"><strong>' + right + "</strong>helyes</div>" +
      '<div class="kpi"><strong>' + (total - right) + "</strong>hibás</div>" +
      '<div class="kpi"><strong>' + quiz.items.length + "</strong>feladat</div></div>" +
      '<div class="row mt-3" style="justify-content:center">' +
      (wrongItems.length && quiz.kind !== "pretest" ? '<button type="button" class="btn btn-primary" data-retry-wrong>Csak a hibásakat (' + wrongItems.length + ")</button>" : "") +
      (quiz.topicId ? nextStep : "") +
      '<a class="btn btn-ghost" href="#/ismetles?start=1">Kártyák</a>' +
      '<a class="btn btn-ghost" href="#/tananyag">Vissza a tananyaghoz</a></div></div>';

    html += '<div class="card card-pad mt-2"><h3 class="mt-0">Témák szerint</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Témakör</th><th class="num">Jó</th><th class="num">Összes</th><th>Pontosság</th></tr></thead><tbody>' +
      Object.keys(byTopic).map(function (id) {
        var b = byTopic[id];
        var t = TOPIC_BY_ID[id];
        return "<tr><td>" + esc(t ? t.title : id) + '</td><td class="num">' + b.right + '</td><td class="num">' + b.total + "</td><td class=\"bar-cell\">" + progress(pct(b.right, b.total)) + "</td></tr>";
      }).join("") + "</tbody></table></div></div>";

    if (wrongItems.length) {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Amit érdemes átnézni</h3><div class="stack">' + wrongItems.map(function (item) {
        var ans = item.type === "mcq" ? item.options[item.correct] : item.type === "numeric" ? item.answer + " " + (item.unit || "") : item.answer;
        return '<div class="model-answer"><h4>' + esc(quizTypeName(item.type)) + "</h4><div style=\"font-weight:600\">" + esc(item.q) + "</div>" +
          '<div class="small mt-1"><b>Helyes:</b> ' + esc(ans) + "</div>" +
          (item.explain ? '<div class="small muted mt-1">' + esc(item.explain) + "</div>" : "") +
          (item.steps ? '<div class="step-list mt-1">' + item.steps.map(function (s) { return "<div>" + esc(s) + "</div>"; }).join("") + "</div>" : "") +
          '<a class="small" href="#/tananyag/' + item.topicId + '">Téma megnyitása</a></div>';
      }).join("") + "</div></div>";
    }

    html += "</div>";
    view.innerHTML = html;
    var rw = $("[data-retry-wrong]", view);
    if (rw) rw.addEventListener("click", function () {
      startQuiz(shuffle(wrongItems), quiz.topicId, "", quiz.kind === "recall" ? "recall" : "");
    });
  }

  /* ---------- Nézetek: vizsgák ---------- */
  function bestExamAttempt() {
    if (!state.examAttempts.length) return null;
    return state.examAttempts.reduce(function (best, a) {
      var p = a.pct != null ? a.pct : a.points;
      return !best || p > (best.pct != null ? best.pct : best.points) ? a : best;
    }, null);
  }
  function attemptsForExam(examId) {
    return state.examAttempts.filter(function (a) { return a.examId === examId; });
  }
  function bestForExam(examId) {
    var list = attemptsForExam(examId);
    if (!list.length) return null;
    return list.reduce(function (best, a) {
      var p = a.pct != null ? a.pct : a.points;
      return !best || p > (best.pct != null ? best.pct : best.points) ? a : best;
    }, null);
  }

  function examSizeLabel(e, key) {
    if (e[key + "Mb"]) return e[key + "Mb"] + " MB";
    return /^https?:\/\//i.test(String(e[key] || "")) ? "online PDF" : "?";
  }
  function examCard(e) {
    var best = bestForExam(e.id);
    var n = attemptsForExam(e.id).length;
    return '<div class="card exam-card">' +
      '<div class="spread"><h3>' + esc(examTitle(e)) + "</h3>" + badge(String(e.year), "badge-outline") + "</div>" +
      '<div class="exam-meta">Feladatlap ' + examSizeLabel(e, "paper") + " · Megoldás " + examSizeLabel(e, "solution") + "</div>" +
      '<div class="row" style="gap:6px">' + (best ? badge("Legjobb: " + Math.round(best.pct != null ? best.pct : best.points) + "%", "badge-green") : badge("Még nem próbáltad", "badge-outline")) +
      (n > 1 ? badge(n + " próba", "badge-brand") : "") + "</div>" +
      '<div class="exam-actions">' +
      '<a class="btn btn-primary btn-sm" href="#/vizsga/' + e.id + '">' + icon("clock", 14) + " Időzítés</a>" +
      '<a class="btn btn-ghost btn-sm" href="' + fileUrl(e.paper) + '" target="_blank" rel="noopener noreferrer">Feladatlap</a>' +
      '<a class="btn btn-ghost btn-sm" href="' + fileUrl(e.solution) + '" target="_blank" rel="noopener noreferrer">Megoldás</a>' +
      "</div></div>";
  }

  function viewExams(query) {
    var view = $("#view");
    var range = query.range || "all";
    var list = EXAMS.filter(function (e) {
      if (range === "recent") return e.year >= 2024;
      if (range === "mid") return e.year >= 2020 && e.year <= 2023;
      if (range === "old") return e.year < 2020;
      return true;
    });
    var best = bestExamAttempt();
    var hasOnline = EXAMS.some(function (e) { return /^https?:\/\//i.test(String(e.paper || "")); });

    var html = pageHead("Vizsgák", EXAMS.length ? "Hivatalos " + subject().levelLabel.toLowerCase() + " feladatsorok" : "Hivatalos feladatok",
      EXAMS.length
        ? "Hivatalos feladatlapok és javítási-értékelési útmutatók. A PDF kattintásra nyílik meg" + (hasOnline ? " új lapon az Oktatási Hivatal oldaláról" : "") + ", vagy indíts " + EXAM_MINUTES + " perces, " + EXAM_POINTS + " pontos időzített gyakorlást."
        : "Ehhez a tantárgyhoz még nincsenek feladatsorok. A hivatalos érettségi feladatokat a Források oldalon található KIR hivatkozáson éred el.");

    html += '<div class="stat-grid">' +
      statCard("Feladatsor", EXAMS.length + "<small> db</small>", EXAMS.length ? (EXAMS.length * 2) + " PDF" + (hasOnline ? " · helyben és online" : " · helyben") : "lásd a KIR hivatkozást") +
      statCard("Legjobb eredmény", (best ? Math.round(best.pct != null ? best.pct : best.points) + "<small>%</small>" : "–"), best ? esc(examTitle(EXAMS.filter(function (e) { return e.id === best.examId; })[0] || { year: "", session: "tavasz" })) : "még nincs rögzített próba") +
      statCard("Próbák", state.examAttempts.length + "<small> db</small>", "mentett eredmény") +
      statCard("Időkeret", EXAM_MINUTES + "<small> perc</small>", EXAM_POINTS + " pont · írásbeli") +
      "</div>";

    html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">Év szerint</h3><p class="small muted" style="margin:0">Vizsgaidőszakonként, 2013-tól napjainkig.</p></div>' +
      '<div class="chips"><a class="chip ' + (range === "all" ? "active" : "") + '" href="#/vizsgak">Összes</a>' +
      '<a class="chip ' + (range === "recent" ? "active" : "") + '" href="#/vizsgak?range=recent">2024–2026</a>' +
      '<a class="chip ' + (range === "mid" ? "active" : "") + '" href="#/vizsgak?range=mid">2020–2023</a>' +
      '<a class="chip ' + (range === "old" ? "active" : "") + '" href="#/vizsgak?range=old">2013–2019</a></div></div></div>';

    if (!list.length) {
      html += emptyState("📄", "Nincs feladatsor", EXAMS.length ? "Ebben az évszűrésben nincs találat." : "A hivatalos feladatok a KIR oldalon érhetők el.",
        EXAMS.length ? '<a class="btn btn-ghost" href="#/vizsgak">Összes</a>' : '<a class="btn btn-ghost" href="#/forrasok">Források</a>');
    } else {
      html += '<div class="exam-list mt-2">' + list.map(examCard).join("") + "</div>";
    }

    if (state.examAttempts.length) {
      html += '<div class="card card-pad mt-3"><div class="spread"><h3 class="mt-0">Korábbi próbák</h3><a class="small" href="#/haladas">Haladás</a></div><div class="exam-history">' +
        state.examAttempts.slice().reverse().slice(0, 10).map(function (a) {
          var e = EXAMS.filter(function (x) { return x.id === a.examId; })[0];
          var g = gradeFor(a.points);
          return '<div class="exam-history-row"><span class="tiny muted" style="min-width:88px">' + esc(a.date) + "</span>" +
            '<span style="flex:1">' + esc(e ? examTitle(e) : a.examId) + "</span>" +
            '<span class="mono">' + a.points + " pont</span>" + badge(g.name, g.cls) +
            (a.minutes ? '<span class="tiny muted">' + a.minutes + " perc</span>" : "") + "</div>";
        }).join("") + "</div></div>";
    }

    html += '<div class="todo-note mt-3"><b>Hogyan használd?</b> Először időzítés nélkül, megoldással együtt dolgozz át egy feladatsort. Később ülj le ' + EXAM_MINUTES + ' percre, tiszta lappal, és csak a végén nézd meg a megoldást. A pontszámot a hivatalos útmutató szerint oszd be.</div>';

    view.innerHTML = html;
  }

  function examHistoryHtml(examId) {
    var list = attemptsForExam(examId).slice().reverse();
    if (!list.length) return '<p class="small muted" style="margin:0">Ehhez a feladatsorhoz még nincs mentett eredmény.</p>';
    return list.map(function (a) {
      var g = gradeFor(a.points);
      return '<div class="exam-history-row"><span class="tiny muted" style="min-width:86px">' + esc(a.date) + "</span>" +
        '<span class="mono" style="min-width:58px">' + a.points + " pont</span>" + badge(g.name, g.cls) +
        (a.minutes ? '<span class="tiny muted">' + a.minutes + " perc</span>" : "") +
        (a.note ? '<span class="tiny muted" style="flex:1;text-align:right">' + esc(a.note) + "</span>" : "") + "</div>";
    }).join("");
  }

  function formatTimer(sec) {
    sec = Math.max(0, Math.floor(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h > 0 ? h + ":" : "") + pad(m) + ":" + pad(s);
  }

  function viewExamRunner(id) {
    var view = $("#view");
    var exam = EXAMS.filter(function (e) { return e.id === id; })[0];
    if (!exam) {
      view.innerHTML = emptyState("📄", "Nincs ilyen vizsga", "A keresett feladatsor nem található az archívumban.", '<a class="btn btn-ghost" href="#/vizsgak">Vissza a vizsgákhoz</a>');
      document.title = "Nem található – Érettségi 2027";
      return;
    }
    document.title = appTitle(examTitle(exam));
    var best = bestForExam(id);
    var saved = state.activeExam && state.activeExam.id === id ? state.activeExam : null;
    var run = {
      remaining: saved ? Math.max(0, Number(saved.remaining) || 0) : EXAM_MINUTES * 60,
      running: false,
      started: saved ? !!saved.started : false
    };
    if (saved && saved.running) {
      run.started = true;
      run.running = false;
      toast("Az előző időzítés szünetel – folytasd, amikor készen állsz.");
    }

    var html = '<div class="page-head"><div class="eyebrow"><a href="#/vizsgak">Vizsgák</a> · időzített gyakorlás</div>' +
      '<h1 class="page-title">' + esc(examTitle(exam)) + "</h1>" +
      '<p class="page-sub">' + EXAM_MINUTES + ' perc · ' + EXAM_POINTS + ' pont · írásbeli. A pontszámot a megoldás alapján te osztod be; az alkalmazás csak a terjedelmet és az időt méri.</p>' +
      '<div class="row mt-1">' + badge("Feladatlap " + examSizeLabel(exam, "paper"), "badge-outline") + badge("Megoldás " + examSizeLabel(exam, "solution"), "badge-outline") +
      (best ? badge("Legjobb: " + Math.round(best.pct != null ? best.pct : best.points) + "%", "badge-green") : "") + "</div></div>";

    html += '<div class="grid grid-2">' +
      '<div class="stack">' +
      '<div class="card card-pad" style="text-align:center">' +
      '<div class="tiny muted" style="letter-spacing:.08em;text-transform:uppercase">Hátralévő idő</div>' +
      '<div class="timer" id="examTimer">' + formatTimer(run.remaining) + "</div>" +
      '<div class="row mt-2" style="justify-content:center">' +
      '<button type="button" class="btn btn-primary" id="examToggle">' + icon("play", 16) + ' <span>Indítás</span></button>' +
      '<button type="button" class="btn btn-ghost" id="examReset">' + icon("refresh", 16) + " Visszaállítás</button>" +
      "</div>" +
      '<p class="tiny muted" style="margin:12px 0 0">A timer a böngészőben fut, és elnavigáláskor megáll. Ha visszatérsz, onnan folytathatod.</p>' +
      "</div>" +
      '<div class="card card-pad"><h3 class="mt-0">Feladatsor</h3>' +
      '<p class="small muted">Nyisd meg a feladatlapot, és dolgozz külön lapon. A megoldást csak ellenőrzéshez használd.</p>' +
      '<div class="row"><a class="btn btn-primary" href="' + fileUrl(exam.paper) + '" target="_blank" rel="noopener noreferrer">' + icon("external", 16) + " Feladatlap megnyitása</a>" +
      '<a class="btn btn-ghost" href="' + fileUrl(exam.solution) + '" target="_blank" rel="noopener noreferrer">Megoldás</a></div>' +
      '<div class="hr"></div><h4 class="mt-0">Értékelési sávok</h4>' +
      '<div class="row" style="gap:8px">' + examGradeBands().map(function (x) {
        return badge(x[0] + " " + x[1], x[2]);
      }).join("") + "</div>" +
      '<p class="tiny muted mt-2">A sávok a hivatalos ' + EXAM_POINTS + ' pontos írásbeli százalékos osztályzatai. A végső érdemjegyet az írásbeli és a szóbeli együtt adja.</p>' +
      "</div>" +
      "</div>" +
      '<div class="stack">' +
      '<div class="card card-pad"><h3 class="mt-0">Eredmény rögzítése</h3>' +
      '<form id="examScoreForm" class="exam-score-form">' +
      '<label>Pontszám (0–' + EXAM_POINTS + ')<input id="examPoints" type="number" min="0" max="' + EXAM_POINTS + '" step="1" required placeholder="0"></label>' +
      '<label>Megjegyzés (opcionális)<input id="examNote" type="text" maxlength="80" placeholder="Pl. számítások siettek"></label>' +
      '<button type="submit" class="btn btn-primary">Mentés</button></form>' +
      '<div id="examResult" class="mt-2"></div></div>' +
      '<div class="card card-pad"><h3 class="mt-0">Korábbi próbák</h3><div class="exam-history" id="examHistory">' + examHistoryHtml(id) + "</div></div>" +
      '<div class="card card-pad"><h3 class="mt-0">Vizsgastratégia</h3><ul class="small" style="padding-left:18px;margin:0;color:var(--muted)">' +
      "<li>Először fuss át az egészen, és jelöld meg, mely feladatok biztosak.</li>" +
      "<li>A számításoknál írd fel az adatokat, a képletet és a mértékegységet.</li>" +
      "<li>A kifejtős válaszoknál kulcsszavakra pontoznak – fogalmazz pontosabban, ne hosszabban.</li>" +
      "<li>Hagyj 10–15 percet az ellenőrzésre és az át nem nézett feladatokra.</li></ul></div>" +
      "</div></div>";

    view.innerHTML = html;

    var timerEl = $("#examTimer");
    var toggleBtn = $("#examToggle");
    var lastSave = Date.now();
    var lastTick = Date.now();

    function persist() {
      state.activeExam = { id: id, remaining: run.remaining, running: run.running, started: run.started, updatedAt: Date.now() };
      save();
    }
    function paint() {
      if (!timerEl) return;
      timerEl.textContent = formatTimer(run.remaining);
      timerEl.classList.toggle("low", run.remaining <= 15 * 60);
      if (toggleBtn) {
        toggleBtn.innerHTML = run.running ? icon("clock", 16) + " <span>Szünet</span>" : icon("play", 16) + " <span>" + (run.started ? "Folytatás" : "Indítás") + "</span>";
        toggleBtn.classList.toggle("btn-primary", !run.running);
        toggleBtn.classList.toggle("btn-ghost", run.running);
      }
    }
    function tick() {
      var now = Date.now();
      if (run.running) {
        run.remaining = Math.max(0, run.remaining - (now - lastTick) / 1000);
        if (run.remaining <= 0) {
          run.running = false;
          persist();
          toast("Lejárt az idő. Ha szeretnéd, állítsd vissza a timert.");
        }
      }
      lastTick = now;
      paint();
      if (now - lastSave > 5000) { persist(); lastSave = now; }
    }
    paint();
    var interval = setInterval(tick, 250);

    if (toggleBtn) toggleBtn.addEventListener("click", function () {
      if (run.remaining <= 0) {
        run.remaining = EXAM_MINUTES * 60;
        toast("Timer visszaállítva " + EXAM_MINUTES + " percre.");
      }
      run.running = !run.running;
      run.started = true;
      lastTick = Date.now();
      persist();
      paint();
    });
    var resetBtn = $("#examReset");
    if (resetBtn) resetBtn.addEventListener("click", function () {
      if (!window.confirm("Biztosan visszaállítod a timert " + EXAM_MINUTES + " percre?")) return;
      run.remaining = EXAM_MINUTES * 60;
      run.running = false;
      run.started = false;
      lastTick = Date.now();
      persist();
      paint();
      toast("Timer visszaállítva.");
    });

    var form = $("#examScoreForm");
    if (form) form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var pts = Number($("#examPoints").value);
      if (isNaN(pts) || pts < 0 || pts > EXAM_POINTS) { toast("Adj meg 0 és " + EXAM_POINTS + " közötti pontszámot."); return; }
      var g = gradeFor(pts);
      var percent = pct(pts, EXAM_POINTS);
      var attempt = {
        examId: id, date: todayISO(), points: pts, pct: percent, grade: g.name,
        minutes: Math.max(0, Math.round((EXAM_MINUTES * 60 - run.remaining) / 60)),
        note: $("#examNote").value.trim()
      };
      state.examAttempts.push(attempt);
      syncEvent("exam", id, "", {
        date: attempt.date, points: attempt.points, pct: attempt.pct,
        grade: attempt.grade, minutes: attempt.minutes, note: attempt.note
      });
      if (state.activeExam && state.activeExam.id === id) state.activeExam = null;
      save();
      bumpActivity(1);
      var res = $("#examResult");
      if (res) res.innerHTML = '<div class="feedback ok"><b>' + pts + " pont – " + g.name + ".</b> Az eredmény mentve. " +
        (percent >= 90 ? "Kiváló, ez már jeles sáv." : percent >= 60 ? "Szép munka; a következő céld a 80% feletti sáv." : "Nézd át a hibákat, és ismételd meg a kapcsolódó témákat.") + "</div>";
      var hist = $("#examHistory");
      if (hist) hist.innerHTML = examHistoryHtml(id);
      try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e2) { /* ignore */ }
      toast("Vizsgaeredmény mentve: " + pts + " pont");
      form.reset();
    });

    setCleanup(function () {
      clearInterval(interval);
      run.running = false;
      persist();
    });
  }

  /* ---------- Nézetek: terv ---------- */
  function planItemHtml(i) {
    var done = planItemDone(i.key);
    return '<div class="week-item ' + (done ? "done" : "") + '">' +
      '<input type="checkbox" data-plan-key="' + esc(i.key) + '" aria-label="' + esc(i.title) + ' kész"' + (done ? " checked" : "") + ">" +
      '<span class="type">' + esc(i.type) + '</span><a href="' + esc(i.link) + '">' + esc(i.title) + "</a>" +
      '<span class="tiny muted" style="margin-left:auto;white-space:nowrap">' + fmtMinutes(i.minutes) + "</span></div>";
  }
  function planWeekBody(w) {
    var done = planWeekDone(w);
    var p = pct(done, w.items.length);
    return '<div class="week-head"><div><h3>' + (w.index + 1) + ". hét</h3>" +
      '<div class="week-date">' + fmtRange(w.start, w.end) + " · " + fmtMinutes(sum(w.items.map(function (i) { return i.minutes || 0; }))) + "</div></div>" +
      '<div class="row" style="gap:6px"><span class="badge" data-plan-done>' + done + " / " + w.items.length + "</span></div></div>" +
      '<div class="mt-1" data-plan-bar>' + progress(p) + "</div>" +
      '<div class="week-items">' + w.items.map(planItemHtml).join("") + "</div>";
  }

  function viewPlan() {
    var view = $("#view");
    var plan = buildPlan();
    var days = examDaysLeft();
    var totalItems = sum(plan.weeks.map(function (w) { return w.items.length; }));
    var doneItems = sum(plan.weeks.map(planWeekDone));
    var curWeek = plan.weeks[plan.current];
    var curDone = curWeek ? planWeekDone(curWeek) : 0;

    var html = pageHead("Terv", "A felkészülés ütemterve",
      "A terv a hátralévő heteket osztja be a " + TOPICS.length + " témakör között, a vizsga dátumához igazítva. Az utolsó hetekben ismétlés és teljes feladatsorok következnek. A pipák kézzel állíthatók.");

    html += '<div class="stat-grid">' +
      statCard("Hátralévő idő", days + "<small> nap</small>", esc(examCountdownText(state.subject))) +
      statCard("Összes hét", plan.totalWeeks + "<small> hét</small>", plan.learnWeeks + " tanuló + " + plan.reviewWeeks + " ismétlő") +
      statCard("Terv teljesítése", pct(doneItems, totalItems) + "<small>%</small>", doneItems + " / " + totalItems + " pont") +
      statCard("Ezen a héten", curDone + " / " + (curWeek ? curWeek.items.length : 0), "heti keret: " + state.weeklyHours + " óra") +
      "</div>";

    if (examCountdown(state.subject).status !== "running") {
      html += '<div class="todo-note mt-2"><b>' + esc(examCountdownText(state.subject)) + '.</b> A hivatalos időpont: ' +
        esc(examWhenText(state.subject)) + '.</div>';
    }

    html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">Beállítások</h3><p class="small muted" style="margin:0">A terv azonnal újraszámolódik. A kipipált elemek megmaradnak.</p></div>' +
      badge(plan.totalWeeks + " hét", "badge-brand") + "</div>" +
      '<p class="small muted mt-2">A vizsga időpontja hivatalos adat, nem szerkeszthető: <b>' +
      esc(examWhenText(state.subject)) + "</b>. Forrás: " +
      (EXAM_SOURCE.url ? '<a href="' + esc(EXAM_SOURCE.url) + '" target="_blank" rel="noopener noreferrer">' + esc(EXAM_SOURCE.source || "hivatalos vizsgarend") + "</a>" : esc(EXAM_SOURCE.source || "hivatalos vizsgarend")) + ".</p>" +
      '<form id="planSettings" class="row mt-2" style="align-items:flex-end;gap:12px">' +
      '<label class="small muted" style="display:flex;flex-direction:column;gap:4px">Heti tanulás (óra)<input id="planHours" type="number" min="1" max="40" value="' + state.weeklyHours + '" style="width:100px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card)"></label>' +
      '<label class="small muted" style="display:flex;flex-direction:column;gap:4px">Napi új kártya<input id="planNewCards" type="number" min="0" max="60" value="' + state.dailyNew + '" style="width:110px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card)"></label>' +
      '<button class="btn btn-primary" type="submit">Mentés</button>' +
      '<span class="tiny muted" style="margin-left:auto">Tervezett összterhelés: ' + fmtMinutes(planMinuteTotal()) + "</span></form></div>";

    html += '<div class="todo-note mt-2"><b>Hogyan olvasd?</b> A jelenlegi hét ki van nyitva, a többi összecsukva. A tanulás mellett minden témához tartozik feladatgyakorlás is.' + (EXAMS.length ? " A " + EXAM_MINUTES + " perces vizsgák a tanulási szakasz második felétől jelennek meg – először csak ismerkedésre, később élesben." : "") + '</div>';

    plan.weeks.forEach(function (w) {
      var isCurrent = w.index === plan.current;
      var isPast = w.end < startOfDay(new Date());
      var cls = "week-card mt-2" + (isCurrent ? " current" : "") + (isPast ? " past" : "");
      if (isCurrent) {
        html += '<div class="' + cls + '">' + planWeekBody(w) + "</div>";
      } else {
        html += '<details class="' + cls + '"><summary class="week-head" style="cursor:pointer;list-style:none">' +
          "<div><h3>" + (w.index + 1) + ". hét</h3><div class=\"week-date\">" + fmtRange(w.start, w.end) + " · " + fmtMinutes(sum(w.items.map(function (i) { return i.minutes || 0; }))) + "</div></div>" +
          '<div class="row" style="gap:6px"><span class="badge">' + planWeekDone(w) + " / " + w.items.length + "</span><span style=\"color:var(--faint)\">" + icon("chevron", 15) + "</span></div></summary>" +
          '<div class="mt-1" data-plan-bar>' + progress(pct(planWeekDone(w), w.items.length)) + "</div>" +
          '<div class="week-items">' + w.items.map(planItemHtml).join("") + "</div></details>";
      }
    });

    view.innerHTML = html;

    var form = $("#planSettings");
    if (form) form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      state.weeklyHours = clamp(Number($("#planHours").value) || 6, 1, 40);
      state.dailyNew = clamp(Number($("#planNewCards").value) || 0, 0, 60);
      planCache = null;
      save();
      renderRoute();
      toast("Terv frissítve.");
    });
  }

  /* ---------- Nézetek: haladás ---------- */
  function heatmapHtml() {
    var end = startOfWeek(new Date());
    var start = addDays(end, -77);
    var cells = [];
    for (var i = 0; i < 84; i++) {
      var d = addDays(start, i);
      var key = iso(d);
      var count = Number(state.activity[key]) || 0;
      var col = count === 0 ? "var(--bg-2)" : "color-mix(in srgb, var(--brand) " + Math.min(100, 22 + count * 10) + "%, var(--bg-2))";
      cells.push('<span title="' + key + ": " + count + ' esemény" style="width:13px;height:13px;border-radius:3px;background:' + col + ';display:inline-block"></span>');
    }
    return '<div style="display:grid;grid-template-rows:repeat(7,13px);grid-auto-flow:column;gap:3px;overflow-x:auto;padding-bottom:4px">' + cells.join("") + "</div>" +
      '<div class="legend mt-2"><span><i style="background:var(--bg-2)"></i>0</span><span><i style="background:color-mix(in srgb,var(--brand) 30%,var(--bg-2))"></i>1–2</span><span><i style="background:color-mix(in srgb,var(--brand) 55%,var(--bg-2))"></i>3–5</span><span><i style="background:var(--brand)"></i>6+</span><span class="tiny">elmúlt 12 hét</span></div>';
  }

  function viewProgress(query) {
    var view = $("#view");
    var sort = query.sort === "order" ? "order" : "weak";
    var om = overallMastery();
    var rs = reqStats();
    var ps = practiceStats();
    var topics = TOPICS.slice().sort(function (a, b) {
      return sort === "order" ? a.order - b.order : topicMastery(a) - topicMastery(b);
    });
    var weak = TOPICS.slice().sort(function (a, b) { return topicMastery(a) - topicMastery(b); }).slice(0, 4);
    var attempts = state.examAttempts.slice().reverse();

    var html = pageHead("Haladás", "Hol tartasz, és mi jön következőnek?",
      "Az elsajátítás a tananyagrészek, a kártyák rögzülése és a feladatpontosság együtteséből számol. A vázlat témáknál a követelmény-lefedettség számít.");

    html += '<div class="card card-pad"><div class="row" style="gap:26px;align-items:center">' + ring(om, 118) +
      '<div style="flex:1;min-width:220px"><h2 class="mt-0" style="margin-bottom:4px">Összesített elsajátítás</h2>' +
      '<p class="small muted" style="margin:0 0 8px">Súlyozott átlag a ' + TOPICS.length + ' témakör eredményéből. A 75% feletti szint már biztosnak számít.</p>' +
      progress(om) + '<div class="row mt-1" style="gap:18px"><span class="tiny muted">Követelmény: <b>' + rs.pct + "%</b></span>" +
      '<span class="tiny muted">Kártyarögzülés: <b>' + cardRetention() + "%</b></span>" +
      '<span class="tiny muted">Feladatok: <b>' + ps.acc + "%</b> (" + ps.total + " válasz)</span>" +
      '<span class="tiny muted">Sorozat: <b>' + streak() + " nap</b></span></div></div></div></div>";

    html += '<div class="grid grid-2 mt-2"><div class="card card-pad"><h3 class="mt-0">Területek</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Terület</th><th class="num">Téma</th><th class="num">Elsajátítás</th><th>Követelmény</th></tr></thead><tbody>' +
      AREAS.map(function (a) {
        var list = TOPICS.filter(function (t) { return t.area === a.id; });
        var ars = areaReqStats(a.id);
        return "<tr><td>" + esc(a.title) + '</td><td class="num">' + list.length + '</td><td class="num">' + areaMastery(a.id) + "%</td><td class=\"bar-cell\">" + progress(ars.pct) + "</td></tr>";
      }).join("") + "</tbody></table></div></div>" +
      '<div class="card card-pad"><h3 class="mt-0">Tanulási aktivitás</h3><p class="small muted" style="margin:0 0 8px">Minden elolvasott rész, kártyaértékelés és feladat egy esemény.</p>' +
      heatmapHtml() + "</div></div>";

    html += '<div class="card card-pad mt-2"><div class="spread"><h3 class="mt-0">Témakörök</h3><div class="chips">' +
      '<a class="chip ' + (sort === "weak" ? "active" : "") + '" href="#/haladas">Gyenge elöl</a>' +
      '<a class="chip ' + (sort === "order" ? "active" : "") + '" href="#/haladas?sort=order">Tananyag sorrend</a></div></div>' +
      '<div class="table-wrap mt-2"><table class="data-table"><thead><tr><th>Témakör</th><th>Terület</th><th class="num">Elmélet</th><th class="num">Kártya</th><th class="num">Feladat</th><th>Elsajátítás</th><th>Állapot</th></tr></thead><tbody>' +
      topics.map(function (t) {
        var c = contentFor(t.id);
        var m = topicMastery(t);
        var lab = masteryLabel(m);
        return "<tr><td><a href=\"#/tananyag/" + t.id + '" style="color:var(--text);font-weight:600">' + esc(t.title) + "</a></td>" +
          "<td class=\"tiny muted\">" + esc(areaOf(t).short) + "</td>" +
          '<td class="num">' + (c ? pct(sectionDoneCount(t.id), c.sections.length) + "%" : "–") + "</td>" +
          '<td class="num">' + (c ? cardRetention(t.id) + "%" : "–") + "</td>" +
          '<td class="num">' + (c ? practiceStats(t.id).acc + "%" : "–") + "</td>" +
          '<td class="bar-cell">' + progress(m) + '</td><td><span class="badge ' + lab.cls + '">' + lab.name + "</span></td></tr>";
      }).join("") + "</tbody></table></div></div>";

    /* Témakörönkénti haladás: állapot, utolsó gyakorlás, hibás/ismétlendő pontok, következő lépés. */
    html += '<div class="card card-pad mt-2"><div class="spread"><h3 class="mt-0">Haladás témakörönként</h3>' +
      '<span class="tiny muted">A hibás válaszok automatikusan ismétlendő pontként kerülnek ide.</span></div>' +
      '<div class="table-wrap mt-2"><table class="data-table"><thead><tr><th>Témakör</th><th>Elsajátítás</th><th>Utolsó gyakorlás</th><th>Előteszt</th><th class="num">Ismétlendő</th><th>Következő ajánlott lépés</th></tr></thead><tbody>' +
      topics.map(function (t) {
        var c = contentFor(t.id);
        var m = topicMastery(t);
        var lab = masteryLabel(m);
        var lp = state.lastPracticed[t.id];
        var pre = state.pretests[t.id];
        var rp = Array.isArray(state.reviewPoints[t.id]) ? state.reviewPoints[t.id] : [];
        var next, href;
        if (!c) { next = "Források és követelmény áttekintése"; href = "#/tananyag/" + t.id + "?tab=forrasok"; }
        else if (!pre) { next = "Diagnosztikus előteszt"; href = "#/eloteszt?topic=" + t.id; }
        else if (m < 50) { next = "Leckék átismétlése"; href = "#/tananyag/" + t.id; }
        else if (rp.length) { next = "Hibás pontok átnézése"; href = "#/gyakorlas?topic=" + t.id + "&start=1"; }
        else if (practiceStats(t.id).acc < 75) { next = "Feladatok gyakorlása"; href = "#/gyakorlas?topic=" + t.id + "&start=1"; }
        else { next = "Összetett feladatok / vizsgapróba"; href = "#/vizsgak"; }
        return "<tr><td><a href=\"#/tananyag/" + t.id + '" style="color:var(--text);font-weight:600">' + esc(t.title) + "</a></td>" +
          '<td><span class="badge ' + lab.cls + '">' + lab.name + " " + m + "%</span></td>" +
          '<td class="tiny">' + (lp ? esc(lp) : "–") + "</td>" +
          '<td class="tiny">' + (pre ? pre.score + " / " + pre.total : "–") + "</td>" +
          '<td class="num">' + rp.length + "</td>" +
          '<td class="tiny"><a href="' + href + '">' + esc(next) + " →</a>" +
          (rp.length ? '<div class="muted" style="margin-top:3px">' + esc(rp[rp.length - 1].q.slice(0, 70)) + (rp[rp.length - 1].q.length > 70 ? "…" : "") + "</div>" : "") + "</td></tr>";
      }).join("") + "</tbody></table></div></div>";

    html += '<div class="grid grid-2 mt-2"><div class="card card-pad"><div class="spread"><h3 class="mt-0">Következő fókusz</h3><a class="small" href="#/terv">Terv</a></div><div class="stack mt-1">' +
      weak.map(function (t) {
        var m = topicMastery(t);
        return '<div><div class="spread" style="margin-bottom:4px"><span class="small">' + esc(t.title) + '</span><span class="tiny mono muted">' + m + "%</span></div>" + progress(m, m < 30 ? "red" : "amber") +
          '<div class="row" style="margin-top:5px"><a class="tiny" href="#/tananyag/' + t.id + '">Tanulás</a>' +
          (contentFor(t.id) ? '<a class="tiny" href="#/gyakorlas?topic=' + t.id + '&start=1">Feladatok</a>' : "") + "</div></div>";
      }).join("") + "</div></div>" +
      '<div class="card card-pad"><div class="spread"><h3 class="mt-0">Vizsgaeredmények</h3><a class="small" href="#/vizsgak">Archívum</a></div>' +
      (attempts.length ? '<div class="exam-history mt-1">' + attempts.slice(0, 8).map(function (a) {
        var e = EXAMS.filter(function (x) { return x.id === a.examId; })[0];
        var g = gradeFor(a.points);
        return '<div class="exam-history-row"><span class="tiny muted" style="min-width:84px">' + esc(a.date) + "</span>" +
          '<span style="flex:1" class="small">' + esc(e ? examTitle(e) : a.examId) + "</span>" +
          '<span class="mono tiny">' + a.points + "</span>" + badge(g.name, g.cls) + "</div>";
      }).join("") + "</div>" : '<p class="small muted mt-1">Még nincs rögzített vizsgapróba. Kezdd egy ' + EXAM_MINUTES + ' perces feladatsorral.</p><a class="btn btn-primary btn-sm" href="#/vizsgak">Vizsgák</a>') +
      "</div></div>";

    var storageNote = (Sync && signedInStatus(Sync.getStatus()))
      ? "A haladás a bejelentkezett fiókhoz tartozó központi adattárban van; a böngészőben csak egy helyi másolat él. Az alábbi importálás a helyi adatokat a fiókba vonja össze (jóváhagyás után)."
      : "A haladás ebben a böngészőben, a gép helyi tárolójában van. Bejelentkezés után átvihető a fiókba; az exportált fájl is visszatölthető.";
    html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">Adatkezelés</h3><p class="small muted" style="margin:0">' + esc(storageNote) + "</p></div>" +
      '<div class="row"><button type="button" class="btn btn-ghost btn-sm" id="exportBtn">' + icon("download", 15) + " Exportálás</button>" +
      '<label class="btn btn-ghost btn-sm" style="margin:0">' + icon("upload", 15) + ' Importálás<input id="importFile" type="file" accept="application/json,.json" hidden></label>' +
      '<button type="button" class="btn btn-danger btn-sm" id="resetBtn">' + icon("trash", 15) + " Törlés</button></div></div>" +
      '<div class="row mt-2"><span class="tiny muted">Tárolt elemek: ' + Object.keys(state.cards).length + " kártya · " + Object.keys(state.attempts).length + " feladat · " +
      state.examAttempts.length + " vizsga · " + Object.keys(state.reqDone).length + " követelmény · " + Object.keys(state.pretests).length + " előteszt · " +
      Object.keys(state.reviewPoints).length + " témakör ismétlendő pontjaival</span></div>";
    html += syncPanelHtml();

    view.innerHTML = html;
    renderAuthChrome();

    var exp = $("#exportBtn");
    if (exp) exp.addEventListener("click", function () {
      try {
        var blob = new Blob([JSON.stringify({
          app: "erettsegi2027", version: 2, exportedAt: new Date().toISOString(), root: rootState
        }, null, 2)], { type: "application/json" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "erettsegi-2027-haladas-" + todayISO() + ".json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000);
        toast("A teljes haladás exportálva (minden tantárgy).");
      } catch (e) { toast("Az exportálás nem sikerült."); }
    });

    var imp = $("#importFile");
    if (imp) imp.addEventListener("change", function () {
      var f = imp.files && imp.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var obj = JSON.parse(reader.result);
          if (!obj || typeof obj !== "object") throw new Error("bad");
          var legacySingle = !obj.root && obj.examDate && typeof obj.cards === "object";
          if (!obj.root && !legacySingle) throw new Error("bad");
          if (!window.confirm(legacySingle
            ? "Felülírod a jelenlegi tantárgy haladását az importált fájllal?"
            : "Felülírod az összes tantárgy haladását az importált fájllal?")) return;
          if (legacySingle) {
            rootState.subjects[state.subject] = obj;
          } else {
            rootState = defaultRoot();
            if (obj.root.activeSubject && SUBJECT_BY_ID[obj.root.activeSubject]) rootState.activeSubject = obj.root.activeSubject;
            if (obj.root.theme) rootState.theme = obj.root.theme;
            if (obj.root.subjects && typeof obj.root.subjects === "object") rootState.subjects = obj.root.subjects;
          }
          /* Régi történelemhaladás importálásakor is létrehozzuk az új
             gerincazonosítójú kulcsokat, a régi kulcsok megőrzése mellett. */
          Object.keys(rootState.subjects || {}).forEach(function (sid) {
            migrateMappedState(rootState.subjects[sid], sid);
          });
          suppressSave = true;
          localStorage.setItem(ROOT_KEY, JSON.stringify(rootState));
          location.reload();
        } catch (e) { toast("Érvénytelen mentésfájl."); }
      };
      reader.readAsText(f);
    });

    var rst = $("#resetBtn");
    if (rst) rst.addEventListener("click", function () {
      if (!window.confirm("Biztosan törlöd a jelenlegi tantárgy haladását? Ez nem visszavonható.")) return;
      delete rootState.subjects[state.subject];
      if (state.subject === "kemia-emelt") {
        try { localStorage.removeItem(LEGACY_KEY); } catch (e) { /* ignore */ }
      }
      var keepTheme = state.theme;
      state = defaultState(state.subject);
      state.theme = keepTheme;
      planCache = null;
      refreshSubjectData();
      save();
      renderRoute();
      toast("A tantárgy haladása törölve.");
    });
  }

  /* ---------- Nézetek: források ---------- */
  function sourceItem(s) {
    var searchable = fold(s.title + " " + s.group + " " + sourceTopicLabel(s) + " " + (s.path || ""));
    return '<div class="source-item" data-src="' + esc(searchable) + '">' +
      '<div class="source-ico">PDF</div>' +
      '<div class="source-body"><div class="source-title">' + esc(s.title) + "</div>" +
      '<div class="source-meta">' + esc(s.group) + " · " + esc(sourceTopicLabel(s)) +
      (s.path ? (s.mb ? " · " + s.mb + " MB" : "") : " · tartalma beépítve az alkalmazásba") + "</div></div>" +
      (s.path ? '<a class="btn btn-ghost btn-sm" href="' + esc(fileUrl(s.path)) + '" target="_blank" rel="noopener noreferrer">Megnyitás</a>' : "") + "</div>";
  }

  function viewSources(query) {
    var view = $("#view");
    var group = query.group || "";
    var groupCounts = {};
    SOURCES.forEach(function (s) { groupCounts[s.group] = (groupCounts[s.group] || 0) + 1; });
    var groupKeys = Object.keys(groupCounts).sort(function (a, b) { return groupCounts[b] - groupCounts[a]; });
    var list = SOURCES.filter(function (s) { return !group || s.group === group; });
    var totalMb = Math.round(sum(SOURCES.map(function (s) { return Number(s.mb) || 0; })) * 10) / 10;

    var html = pageHead("Források", "Források és hivatkozások",
      "A tananyag a hivatalos követelmények és nyilvános vizsgafeladatok feldolgozása. A jogvédett tankönyvek és feladatsorok teljes szövege nincs mellékelve; a hivatalos dokumentumok az OH/KIR oldalain érhetők el.");

    html += '<div class="stat-grid">' +
      statCard("PDF forrás", SOURCES.length + "<small> db</small>", totalMb + " MB összesen") +
      statCard("Csoport", groupKeys.length + "<small> db</small>", "tankönyv, jegyzet, feladat") +
      statCard("Teljes tananyag", contentTopics().length + " téma", "kártyákkal és feladatokkal") +
      statCard("Vizsga-PDF", (EXAMS.length * 2) + "<small> db</small>", "feladatlap + megoldás") +
      "</div>";

    html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">Szűrés</h3><p class="small muted" style="margin:0">Válassz csoportot, vagy keress a fájlnevekben.</p></div>' +
      '<div class="search" style="width:min(340px,100%)"><span class="search-ico">' + icon("search", 17) + '</span><input id="sourceFilter" type="search" placeholder="Fájlnév, téma…" aria-label="Forráskeresés"></div></div>' +
      '<div class="chips mt-2"><a class="chip ' + (!group ? "active" : "") + '" href="#/forrasok">Összes (' + SOURCES.length + ")</a>" +
      groupKeys.map(function (g) {
        return '<a class="chip ' + (group === g ? "active" : "") + '" href="#/forrasok?group=' + encodeURIComponent(g) + '">' + esc(g) + " (" + groupCounts[g] + ")</a>";
      }).join("") + "</div></div>";

    var shownGroups = group ? [group] : groupKeys;
    shownGroups.forEach(function (g) {
      var srcs = list.filter(function (s) { return s.group === g; });
      if (!srcs.length) return;
      html += '<div class="card card-pad mt-2" data-source-group="' + esc(g) + '"><div class="spread"><h3 class="mt-0">' + esc(g) + "</h3><span class=\"small muted\">" + srcs.length + " fájl</span></div>" +
        '<div class="mt-1">' + srcs.map(sourceItem).join("") + "</div></div>";
    });

    html += '<div class="grid grid-2 mt-2"><div class="card card-pad"><h3 class="mt-0">Hivatalos oldalak</h3><div class="stack">' +
      (subject().requirementUrl ? '<a class="btn btn-ghost" style="justify-content:flex-start" href="' + esc(subject().requirementUrl) + '" target="_blank" rel="noopener noreferrer">' + icon("folder", 16) + " 2024-es " + esc(subject().name.toLowerCase()) + " követelmény (hivatalos PDF)</a>" : "") +
      (subject().links || []).map(function (l) {
        return '<a class="btn btn-ghost" style="justify-content:flex-start" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + icon("external", 16) + " " + esc(l.title) + "</a>";
      }).join("") +
      "</div></div>" +
      '<div class="card card-pad"><h3 class="mt-0">Jó tudni</h3><ul class="small" style="margin:0;padding-left:18px;color:var(--muted)">' +
      "<li>A jogvédett tankönyvek és feladatsorok nem kerültek be a 2.0-s példányba; a hivatalos PDF-ek az OH/KIR oldalain nyithatók meg.</li>" +
      "<li>A vizsgafeladatok szövegkinyerése helyenként hibás ékezeteket ad, ezért a feladatokat PDF-ben érdemes olvasni.</li>" +
      "<li>A kísérleteknél a videólink YouTube-keresést nyit, így mindig friss magyar nyelvű bemutatót találsz.</li>" +
      "<li>A haladásod a böngésző helyi tárolójában marad; a Haladás oldalon exportálhatod.</li></ul></div></div>";

    if (state.subject === "kemia-emelt") {
      var aids = ((window.ERETTSEGI_LVLUP || {}).resources || []);
      if (aids.length) {
        html += '<div class="card card-pad mt-2"><div class="spread"><div><h3 class="mt-0">lvlUP segédanyagok (kémia)</h3>' +
          '<p class="small muted" style="margin:0">Saját összefoglaló leírások linkkel az eredeti, ingyenesen letölthető PDF-hez. A dokumentumokat a felhasználási feltételek miatt nem tartalmazza a projekt.</p></div>' +
          '<a class="btn btn-ghost btn-sm" href="#/szobeli">Szóbeli oldal ' + icon("arrow", 14) + "</a></div>" +
          '<div class="stack mt-2">' + aids.map(function (r) {
            return '<div class="source-item"><div class="source-ico">PDF</div><div class="source-body"><div class="source-title">' + esc(r.title) + "</div>" +
              '<div class="source-meta">lvlUP · ' + esc((window.ERETTSEGI_LVLUP || {}).authors || "") + "</div>" +
              '<div class="small muted">' + esc(r.summary) + "</div></div>" +
              '<a class="btn btn-ghost btn-sm" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">Eredeti PDF ' + icon("external", 14) + "</a></div>";
          }).join("") + "</div></div>";
      }
    }

    view.innerHTML = html;

    var sf = $("#sourceFilter");
    if (sf) sf.addEventListener("input", function () {
      var q = fold(sf.value.trim());
      $$("[data-source-group]").forEach(function (card) {
        var any = false;
        $$(".source-item", card).forEach(function (item) {
          var hit = !q || (item.getAttribute("data-src") || "").indexOf(q) >= 0;
          item.style.display = hit ? "" : "none";
          if (hit) any = true;
        });
        card.style.display = any ? "" : "none";
      });
    });
  }

  /* ---------- Nézetek: keresés ---------- */
  function searchAll(q) {
    var nq = fold(q);
    var out = [];
    if (!nq) return out;

    function add(type, title, text, href, score) {
      out.push({ type: type, title: title, text: stripTags(text || ""), href: href, score: score });
    }

    TOPICS.forEach(function (t) {
      var score = 0;
      if (fold(t.title).indexOf(nq) >= 0) score += 30;
      if (fold(t.summary).indexOf(nq) >= 0) score += 6;
      var reqs = (t.req || []).filter(function (r) { return fold(r).indexOf(nq) >= 0; });
      score += reqs.length * 3;
      var qs = (t.questions || []).filter(function (x) { return fold(x).indexOf(nq) >= 0; });
      score += qs.length * 3;
      if (score) add("Téma", t.title, t.summary + " " + reqs.join(" ") + " " + qs.join(" "), "#/tananyag/" + t.id, score);
    });

    /* Történelem: keresés személyre, évszámra és helyszínre is. */
    if (state.subject === "tortenelem-kozep") {
      TOPICS.forEach(function (t) {
        var x = CONTENT[t.id] || {};
        (x.people || []).forEach(function (p) {
          if (fold(p).indexOf(nq) >= 0) add("Személy", p + " – " + t.title, t.summary, "#/tananyag/" + t.id, 24);
        });
        (x.years || []).forEach(function (y) {
          if (fold(y).indexOf(nq) >= 0) add("Évszám", y + " – " + t.title, t.summary, "#/tananyag/" + t.id, 22);
        });
        (x.places || []).forEach(function (pl) {
          if (fold(pl).indexOf(nq) >= 0) add("Helyszín", pl + " – " + t.title, t.summary, "#/tananyag/" + t.id, 20);
        });
      });
    }

    contentTopics().forEach(function (t) {
      var c = contentFor(t.id);
      c.keyTerms.forEach(function (k) {
        var score = 0;
        if (fold(k.term).indexOf(nq) >= 0) score += 18;
        if (fold(k.def).indexOf(nq) >= 0) score += 4;
        if (score) add("Fogalom", k.term + " – " + t.title, k.def, "#/tananyag/" + t.id + "?tab=fogalmak", score);
      });
      c.flashcards.forEach(function (card) {
        var score = 0;
        if (fold(card.q).indexOf(nq) >= 0) score += 16;
        if (fold(card.a).indexOf(nq) >= 0) score += 3;
        if (score) add("Kártya", card.q, card.a + " · " + t.title, "#/tananyag/" + t.id + "?tab=kartyak", score);
      });
      c.practice.forEach(function (p) {
        var score = 0;
        if (fold(p.q).indexOf(nq) >= 0) score += 14;
        if (fold(p.explain || "").indexOf(nq) >= 0) score += 3;
        if (score) add("Feladat", p.q, (p.explain || "") + " · " + t.title, "#/gyakorlas?topic=" + t.id + "&start=1", score);
      });
    });

    SOURCES.forEach(function (s) {
      var score = 0;
      if (fold(s.title).indexOf(nq) >= 0) score += 12;
      if (fold(s.group).indexOf(nq) >= 0) score += 3;
      if (fold(sourceTopicLabel(s)).indexOf(nq) >= 0) score += 3;
      if (score) add("Forrás", s.title, s.group + " · " + sourceTopicLabel(s) + " · " + s.mb + " MB", s.path ? fileUrl(s.path) : "#/forrasok", score);
    });

    EXAMS.forEach(function (e) {
      var title = examTitle(e);
      if (fold(title).indexOf(nq) >= 0 || String(e.year).indexOf(nq) >= 0) {
        add("Vizsga", title, "Hivatalos feladatlap és megoldás · " + EXAM_MINUTES + " perc · " + EXAM_POINTS + " pont", "#/vizsga/" + e.id, 10);
      }
    });

    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, 80);
  }

  /* Esszégyakorlás – csak a történelem tantárgyhoz. Minden témakör a gerinc
     kidolgozott fejezetéhez és egy ellenőrző feladathoz van rendelve. */
  function viewEssay(query) {
    var view = $("#view");
    var data = (ALL_DATA[state.subject] || {}).essay || null;
    if (!data || !data.topics || !data.topics.length) {
      view.innerHTML = emptyState("✍", "Esszégyakorlás", "Ez a menüpont a történelem középszintű írásbeli felkészülését szolgálja. Válassz másik tantárgyat, vagy nyisd meg a Történelmet.", '<a class="btn btn-ghost" href="#/">Tantárgyak</a>');
      return;
    }
    var eraFilter = query.korszak || "";
    var statusFilter = query.allaptot || "";
    var topics = data.topics.filter(function (t) {
      return (!eraFilter || t.era === eraFilter) && (!statusFilter || t.status === statusFilter);
    });
    var eras = [];
    data.topics.forEach(function (t) { if (eras.indexOf(t.era) < 0) eras.push(t.era); });
    var full = data.topics.filter(function (t) { return t.status === "teljes"; }).length;

    var html = pageHead("Esszégyakorlás", "Témakörök és ellenőrzés",
      "Egy rövid (100–130 szó, egyetemes) és egy hosszú (210–260 szó, magyar) esszé. Minden témánál megnyithatod a kidolgozott gerincfejezetet, és rögtön ellenőrizheted a mintamegoldással.");
    html += '<div class="card card-pad"><div class="row" style="gap:26px">' +
      '<div class="kpi"><strong>' + data.topics.length + "</strong>esszétéma</div>" +
      '<div class="kpi"><strong>' + full + "</strong>kidolgozott háttér</div>" +
      '<div class="kpi"><strong>' + (data.topics.length - full) + "</strong>részleges háttér</div></div>" +
      '<p class="small muted mt-2">' + esc(data.intro) + "</p>" +
      '<div class="chips mt-2"><a class="chip ' + (!eraFilter ? "active" : "") + '" href="#/essze">Minden korszak</a>' +
      eras.map(function (e) {
        return '<a class="chip ' + (eraFilter === e ? "active" : "") + '" href="#/essze?korszak=' + encodeURIComponent(e) + '">' + esc(e) + "</a>";
      }).join("") + "</div>" +
      '<div class="chips mt-1"><a class="chip ' + (!statusFilter ? "active" : "") + '" href="#/essze' + (eraFilter ? "?korszak=" + encodeURIComponent(eraFilter) : "") + '">Minden állapot</a>' +
      '<a class="chip ' + (statusFilter === "teljes" ? "active" : "") + '" href="#/essze?allaptot=teljes' + (eraFilter ? "&korszak=" + encodeURIComponent(eraFilter) : "") + '">Teljes háttér</a>' +
      '<a class="chip ' + (statusFilter === "részleges" ? "active" : "") + '" href="#/essze?allaptot=r%C3%A9szleges' + (eraFilter ? "&korszak=" + encodeURIComponent(eraFilter) : "") + '">Részleges háttér</a></div></div>';

    html += '<div class="card card-pad mt-2"><h3 class="mt-0">Értékelési szempontok</h3><p class="small">' + esc(data.rubric) + '</p><p class="tiny muted">' + esc(data.source) + "</p></div>";

    var currentEra = "";
    topics.forEach(function (t) {
      if (t.era !== currentEra) {
        currentEra = t.era;
        html += '<h2 class="mt-3">' + esc(currentEra) + "</h2>";
      }
      var ok = t.status === "teljes";
      html += '<div class="card card-pad mt-1"><div class="spread"><div><h3 class="mt-0" style="font-size:18px">' + esc(t.title) + "</h3>" +
        '<p class="small muted" style="margin:0">' + esc(t.focus) + "</p></div>" +
        badge(ok ? "kidolgozott" : "részleges", ok ? "badge-green" : "badge-amber") + "</div>" +
        (t.note ? '<p class="tiny muted">' + esc(t.note) + "</p>" : "") +
        '<div class="row mt-2"><a class="btn btn-ghost btn-sm" href="#/tananyag/' + encodeURIComponent(t.chapterId) + '">Tananyag (' + esc(t.chapter) + ') →</a>' +
        '<a class="btn btn-primary btn-sm" href="#/gyakorlas?topic=' + encodeURIComponent(t.chapterId) + '&start=1">Ellenőrzés indítása →</a>' +
        '<span class="tiny muted">Feladat: ' + esc(t.taskId) + "</span></div></div>";
    });
    if (!topics.length) html += emptyState("🔎", "Nincs találat", "Válassz másik szűrőt.", '<a class="btn btn-ghost" href="#/essze">Összes téma</a>');

    var tort = tortAdat();
    if (tort && state.subject === 'tortenelem-kozep') {
      html += '<div class="card card-pad mt-3"><div class="spread"><h3 class="mt-0">24 valós vizsgaesszé (2024–2026)</h3>' +
        '<a class="btn btn-soft btn-sm" href="#/tort-vizsga?tab=esszek">Részletes nézet →</a></div>' +
        '<p class="small muted">Minden feladathoz tartozik év, időszak, sorszám, pont, típus, forrás és egy saját tanári mintamegoldás a hivatalos szóhatárok között.</p>' +
        '<table class="table"><thead><tr><th>Vizsga</th><th>#</th><th>Feladat</th><th>Típus</th><th>Pont</th><th>Szavak</th><th>Minta és forrás</th></tr></thead><tbody>' +
        tort.vizsgaEsszek.map(function (e) {
          return '<tr><td>' + e.ev + ' ' + esc(eidoszakHun(e.idoszak)) + '</td><td>' + e.feladatszam + '</td>' +
            '<td>' + esc(e.cim) + '</td><td>' + esc(e.tipus) + '</td><td>' + e.pont + '</td><td>' + e.szavak + '</td>' +
            '<td><details><summary>Megnyitás</summary><div class="prose small mt-1">' + esc(e.minta) + '</div>' +
            '<p class="tiny muted">' + esc(e.minState) + ' · ' + e.ev + ' ' + esc(eidoszakHun(e.idoszak)) +
            ' · ' + e.forras.feladat + ' · ' + mvLink(e.forras.feladatlap, 'feladatlap') + ' · ' + mvLink(e.forras.utmutato, 'útmutató') + '</p></details></td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    view.innerHTML = html;
  }

  function viewSearch(query) {
    var view = $("#view");
    var q = (query.q || "").trim();
    var results = q ? searchAll(q) : [];

    var html = pageHead("Keresés", q ? "Találatok: „" + esc(q) + "”" : "Keress a teljes anyagban",
      "Témák, fogalmak, kártyák, feladatok, források és vizsgák egyetlen listában. Az ékezetek nélküli keresés is működik.");

    html += '<form id="pageSearchForm" class="row" style="gap:8px">' +
      '<input id="pageSearchInput" type="search" value="' + esc(q) + '" placeholder="Pl. ' + esc((TOPICS[0] && TOPICS[0].title || "téma")) + ', ' + esc((TOPICS[1] && TOPICS[1].title || "fogalom")) + '…" autocomplete="off" aria-label="Keresés" style="flex:1;min-width:220px;padding:11px 13px;border:1px solid var(--line);border-radius:10px;background:var(--card)">' +
      '<button class="btn btn-primary" type="submit">' + icon("search", 16) + " Keresés</button></form>";

    if (!q) {
      html += '<div class="card card-pad mt-2"><h3 class="mt-0">Gyakori keresések</h3><div class="chips">' +
        TOPICS.slice(0, 12).map(function (t) { return t.title; }).map(function (s) {
          return '<a class="chip" href="#/kereses?q=' + encodeURIComponent(s) + '">' + esc(s) + "</a>";
        }).join("") + "</div>" +
        '<p class="small muted mt-2" style="margin-bottom:0">Tipp: a fejléc keresőjében a <span class="kbd">/</span> billentyűvel bárhonnan ugorhatsz ide.</p></div>';
    } else if (!results.length) {
      html += emptyState("🔎", "Nincs találat", "Próbáld rövidebb kulcsszóval, ékezet nélkül, vagy nézd meg a témakörök listáját.", '<a class="btn btn-ghost" href="#/tananyag">Tananyag</a>');
    } else {
      html += '<div class="card card-pad mt-2"><div class="spread"><h3 class="mt-0">' + results.length + " találat</h3><span class=\"tiny muted\">Relevancia szerint</span></div>" +
        results.map(function (r) {
          return '<div class="search-hit"><div class="hit-type">' + esc(r.type) + "</div><div style=\"min-width:0\">" +
            '<h3><a href="' + esc(r.href) + '">' + esc(r.title) + "</a></h3>" +
            "<p>" + esc(excerpt(r.text, q, 190)) + "</p></div></div>";
        }).join("") + "</div>";
    }

    view.innerHTML = html;

    var form = $("#pageSearchForm");
    if (form) form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = $("#pageSearchInput").value.trim();
      if (!v) { toast("Írj be keresőszót."); return; }
      var h = "#/kereses?q=" + encodeURIComponent(v);
      if (location.hash === h) renderRoute();
      else location.hash = h;
    });
  }

  function viewNotFound(path) {
    $("#view").innerHTML = emptyState("🧭", "Az oldal nem található", "A keresett cím nem létezik: <code>" + esc(path) + "</code>.", '<a class="btn btn-primary" href="#/dashboard">Vissza a vezérlőpultra</a>');
  }

  /* ---------- Globális események ---------- */
  function updatePlanBadge(el) {
    var card = el.closest(".week-card");
    if (!card) return;
    var all = $$("[data-plan-key]", card);
    var done = all.filter(function (x) { return x.checked; }).length;
    var b = card.querySelector("[data-plan-done]") || card.querySelector("summary .badge");
    if (b) b.textContent = done + " / " + all.length;
    var bar = card.querySelector("[data-plan-bar] .progress > span");
    if (bar) bar.style.width = pct(done, all.length) + "%";
  }

  function refreshReqIndicators() {
    $$("[data-req-area]").forEach(function (card) {
      var id = card.getAttribute("data-req-area");
      var ars = areaReqStats(id);
      var lab = card.querySelector('[data-req-area-label="' + id + '"]');
      if (lab) lab.textContent = ars.checked + " / " + ars.total + " · " + ars.pct + "%";
      var p = card.querySelector('[data-req-area-pct="' + id + '"]');
      if (p) p.textContent = ars.pct + "%";
      var bar = card.querySelector(".area-progress .progress > span");
      if (bar) bar.style.width = ars.pct + "%";
    });
    $$("[data-req-topic-label]").forEach(function (el) {
      var tid = el.getAttribute("data-req-topic-label");
      var t = TOPIC_BY_ID[tid];
      if (!t) return;
      var items = reqItems(t);
      el.textContent = reqDoneCount(t) + " / " + items.length;
    });
  }

  /* ==================== Fiók és szinkronizálás ==================== */

  function signedInStatus(st) {
    return !!st && !!st.configured && ["signed-in", "syncing", "pending", "offline", "error"].indexOf(st.state) >= 0;
  }
  function fmtWhen(isoStr) {
    if (!isoStr) return "–";
    var d = new Date(isoStr);
    if (isNaN(d.getTime())) return String(isoStr);
    return pad(d.getHours()) + ":" + pad(d.getMinutes()) + " · " + iso(d);
  }
  function syncStateLabel(st) {
    if (!st || !st.configured) return "Szinkronizálás nincs beállítva";
    if (st.state === "signed-out") return "Nincs bejelentkezve – a tananyag nyilvános";
    if (st.state === "syncing") return "Szinkronizálás folyamatban…";
    if (st.state === "pending") return "Várólistán: " + st.pending + " módosítás";
    if (st.state === "offline") return "Offline – " + st.pending + " módosítás vár";
    if (st.state === "error") return "Szinkronhiba – " + st.pending + " módosítás vár";
    return "Szinkronizálva" + (st.lastSyncAt ? " · " + fmtWhen(st.lastSyncAt) : "");
  }
  function lastStudyLabel() {
    var dates = [];
    if (state.lastVisit) dates.push(String(state.lastVisit));
    Object.keys(state.activity || {}).forEach(function (d) { dates.push(d); });
    Object.keys(state.lastPracticed || {}).forEach(function (k) {
      if (state.lastPracticed[k]) dates.push(String(state.lastPracticed[k]));
    });
    dates.sort();
    return dates.length ? dates[dates.length - 1] : "–";
  }
  function progressCounts(s) {
    s = s || {};
    return {
      cards: Object.keys(s.cards || {}).length,
      attempts: Object.keys(s.attempts || {}).length,
      req: Object.keys(s.reqDone || {}).length,
      exams: ((s.examAttempts || []).length),
      study: Object.keys(s.studyCards || {}).length
    };
  }
  function countLine(c) {
    return c.cards + " kártya · " + c.attempts + " feladat · " + c.req + " követelmény · " +
      c.exams + " vizsga · " + c.study + " tanulókártya";
  }
  function readStoredJSON(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function readLocalRoot() {
    var r = readStoredJSON(ROOT_KEY);
    return (r && typeof r === "object" && r.subjects) ? r : deepClone(rootState);
  }
  function syncControlsHtml() {
    var st = Sync ? Sync.getStatus() : null;
    var metaInfo = Sync ? Sync.getMeta() : {};
    if (!Sync || !st.configured) {
      return '<p class="tiny muted mt-2">A központi szinkronizálás beállítása a BEALLITAS.mdben leírt lépéseket igényli. Addig a helyi mentés működik.</p>';
    }
    if (signedInStatus(st)) {
      return '<div class="row mt-2" style="flex-wrap:wrap;gap:8px">' +
        '<button type="button" class="btn btn-soft btn-sm" data-auth-action="sync-now">Most szinkronizálok</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-auth-action="open-import">Helyi adatok átvitele</button>' +
        (metaInfo && metaInfo.importedAt ? '<button type="button" class="btn btn-ghost btn-sm" data-auth-action="remove-local-copy">Helyi importmásolat eltávolítása</button>' : "") +
        '<button type="button" class="btn btn-ghost btn-sm" data-auth-action="sign-out">Kijelentkezés</button></div>';
    }
    return '<div class="row mt-2"><button type="button" class="btn btn-primary btn-sm" data-auth-action="open-auth">Bejelentkezés a haladás szinkronizálásához</button></div>';
  }
  function syncPanelHtml() {
    var st = Sync ? Sync.getStatus() : null;
    var signed = signedInStatus(st);
    var h = '<div class="card card-pad mt-2" id="syncPanel">' +
      '<div class="spread"><div><h2 class="mt-0" style="font-size:18px">Fiók és szinkronizálás</h2>' +
      '<p class="small muted" style="margin:0">A tananyag bejelentkezés nélkül is elérhető; a fiók csak a saját haladásod központi mentésére szolgál.</p></div>' +
      badge(signed ? "Bejelentkezve" : "Nincs bejelentkezve", signed ? "badge-green" : "badge-outline") + "</div>" +
      '<div class="sync-grid mt-2">' +
      '<div><span class="tiny muted">Állapot</span><div class="small" id="syncStateLine">' + esc(syncStateLabel(st)) + "</div></div>" +
      '<div><span class="tiny muted">Utolsó sikeres szinkron</span><div class="small" id="syncLastLine">' +
        esc(st && st.lastSyncAt ? fmtWhen(st.lastSyncAt) : "–") + "</div></div>" +
      '<div><span class="tiny muted">Utolsó tanulás</span><div class="small">' + esc(lastStudyLabel()) + "</div></div>" +
      '<div><span class="tiny muted">Várólistán</span><div class="small" id="syncQueueLine">' +
        (st ? st.pending : 0) + " módosítás</div></div>" +
      "</div>" +
      '<div class="todo-note mt-2" id="syncConflictLine" hidden></div>' +
      '<div class="todo-note mt-2" id="syncErrorLine" hidden></div>' +
      syncControlsHtml() + "</div>";
    return h;
  }

  function renderAuthChrome() {
    if (!Sync) return;
    var st = Sync.getStatus();
    var btn = $("#authBtn");
    if (btn) {
      btn.textContent = !st.configured ? "Szinkron: nincs beállítva"
        : signedInStatus(st) ? "Fiók: " + (st.email || "bejelentkezve") : "Bejelentkezés";
      btn.setAttribute("aria-label", btn.textContent);
    }
    var chip = $("#syncStatus");
    if (chip) {
      chip.textContent = syncStateLabel(st);
      chip.className = "sync-chip sync-" + st.state;
    }
    var el = $("#syncStateLine"); if (el) el.textContent = syncStateLabel(st);
    el = $("#syncLastLine"); if (el) el.textContent = st.lastSyncAt ? fmtWhen(st.lastSyncAt) : "–";
    el = $("#syncQueueLine"); if (el) el.textContent = st.pending + " módosítás";
    el = $("#syncConflictLine");
    if (el) {
      el.hidden = !st.conflict;
      if (st.conflict) el.textContent = "⚠ " + (st.conflict.message || "Ütközés a két eszköz között.");
    }
    el = $("#syncErrorLine");
    if (el) {
      el.hidden = !st.lastError;
      if (st.lastError) el.textContent = "⚠ " + st.lastError + " A módosítások a várólistán maradnak.";
    }
  }

  function closeAuthDialog() { var m = $("#authModal"); if (m) m.hidden = true; }
  function showAuthBody(html) {
    var m = $("#authModal"), body = $("#authModalBody");
    if (!m || !body) return;
    body.innerHTML = html;
    m.hidden = false;
  }
  function openAuthDialog() {
    var st = Sync ? Sync.getStatus() : null;
    if (!Sync || !st.configured) {
      showAuthBody('<h2 class="mt-0" style="font-size:20px">Szinkronizálás nincs beállítva</h2>' +
        '<p class="small">A tananyag és a helyi haladás mentése továbbra is működik. A több eszközös szinkronizáláshoz a projekt gazdájának el kell végeznie a <b>BEALLITAS.md</b> lépéseit (Supabase projekt, SQL migráció, egyetlen fiók, publishable kulcs).</p>' +
        '<div class="row mt-2"><button type="button" class="btn btn-ghost" data-auth-action="close-auth">Bezárás</button></div>');
      return;
    }
    if (signedInStatus(st)) {
      showAuthBody('<h2 class="mt-0" style="font-size:20px">Bejelentkezve</h2>' +
        '<p class="small">Fiók: <b>' + esc(st.email || "–") + "</b></p>" +
        '<p class="small muted">' + esc(syncStateLabel(st)) + "</p>" +
        '<div class="row mt-2" style="flex-wrap:wrap;gap:8px">' +
        '<button type="button" class="btn btn-soft btn-sm" data-auth-action="sync-now">Most szinkronizálok</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-auth-action="open-import">Helyi adatok átvitele</button>' +
        '<button type="button" class="btn btn-danger btn-sm" data-auth-action="sign-out">Kijelentkezés</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-auth-action="close-auth">Bezárás</button></div>');
      return;
    }
    showAuthBody('<h2 class="mt-0" style="font-size:20px">Bejelentkezés</h2>' +
      '<p class="small muted">Egyetlen fiók tartozik az alkalmazáshoz. Az e-mail-címet és a jelszót a fiókot létrehozó adminisztrátortól kapod meg; az alkalmazásban <b>nincs nyilvános regisztráció</b>, és a jelszavadat nem tároljuk.</p>' +
      (authMessage ? '<div class="todo-note mt-2">' + esc(authMessage) + "</div>" : "") +
      '<form id="authForm" class="stack mt-2">' +
      '<label class="small">E-mail-cím<input id="authEmail" type="email" required autocomplete="username" class="field-input"></label>' +
      '<label class="small">Jelszó<input id="authPass" type="password" required autocomplete="current-password" class="field-input"></label>' +
      '<div class="row mt-1"><button type="submit" class="btn btn-primary"' + (authBusy ? " disabled" : "") + ">" +
      (authBusy ? "Bejelentkezés…" : "Bejelentkezés") + "</button>" +
      '<button type="button" class="btn btn-ghost" data-auth-action="close-auth">Mégse</button></div></form>');
    var f = $("#authEmail"); if (f) f.focus();
  }

  function applyRemoteRoot(rows) {
    var next = defaultRoot();
    next.theme = rootState.theme;
    next.activeSubject = rootState.activeSubject;
    (rows || []).forEach(function (row) {
      if (!row || !row.subject_id || !SUBJECT_BY_ID[row.subject_id]) return;
      var raw = row.data && typeof row.data === "object" ? row.data : {};
      var snap = mergeState(defaultState(row.subject_id), deepClone(raw));
      migrateMappedState(snap, row.subject_id);
      delete snap.subject;
      next.subjects[row.subject_id] = snap;
    });
    rootState = next;
  }
  function resetStateFromRoot() {
    var sid = rootState.activeSubject && SUBJECT_BY_ID[rootState.activeSubject]
      ? rootState.activeSubject : (SUBJECTS[0] && SUBJECTS[0].id);
    hasSelection = !!rootState.activeSubject && !!SUBJECT_BY_ID[rootState.activeSubject];
    state = normalizeState(mergeState(defaultState(sid), hasSelection ? rootState.subjects[sid] : null));
    migrateMappedState(state, sid);
    state.theme = rootState.theme || state.theme;
    planCache = null;
    refreshSubjectData();
    updateActiveSubjectChip();
  }

  async function doSignIn(email, password) {
    if (!Sync || authBusy) return;
    authBusy = true;
    authMessage = "";
    openAuthDialog();
    try {
      var localBefore = readLocalRoot();
      await Sync.signIn(email, password);
      localDataLocked = false;
      var remote = await Sync.loadAll();
      applyRemoteRoot(remote.rows);
      pendingImport = localBefore;
      try { localStorage.setItem(LOCAL_IMPORT_KEY, JSON.stringify(localBefore)); } catch (e) {}
      try { localStorage.setItem(ROOT_KEY, JSON.stringify(rootState)); } catch (e) {}
      resetStateFromRoot();
      syncReady = true;
      authBusy = false;
      closeAuthDialog();
      renderNav();
      renderRoute();
      renderAuthChrome();
      openImportDialog();
      toast("Bejelentkezve – a központi haladás betöltve.");
    } catch (err) {
      authBusy = false;
      authMessage = err && err.message ? err.message : "A bejelentkezés nem sikerült.";
      openAuthDialog();
    }
  }

  async function doSignOut() {
    if (!Sync) return;
    if (Sync.getQueue().length) {
      var warn = "Vannak még nem szinkronizált módosítások. Biztosan kijelentkezel? A módosítások a helyi másolatban maradnak.";
      if (navigator.onLine === false) {
        if (!window.confirm("Offline állapotban nem küldhetők el a módosítások. " + warn)) return;
      } else {
        var res = await Sync.flush();
        if (!res.ok && !window.confirm(warn)) return;
      }
    }
    var backup = readLocalRoot();
    try { localStorage.setItem(LOCAL_IMPORT_KEY, JSON.stringify(backup)); } catch (e) {}
    await Sync.signOut();
    /* A memóriában nem maradhat az előző felhasználó adata; a helyi fájlt
       nem írjuk felül, amíg újra be nem jelentkezik valaki. */
    pendingImport = null;
    localDataLocked = true;
    syncReady = false;
    rootState = defaultRoot();
    hasSelection = false;
    state = normalizeState(defaultState(SUBJECTS[0] && SUBJECTS[0].id));
    planCache = null;
    refreshSubjectData();
    renderNav();
    closeAuthDialog();
    location.hash = "#/";
    renderRoute();
    renderAuthChrome();
    toast("Kijelentkezve – a központi adatok törölve a memóriából.");
  }

  function openImportDialog() {
    var local = pendingImport || readStoredJSON(LOCAL_IMPORT_KEY);
    if (!local || !local.subjects || !Object.keys(local.subjects).length) {
      toast("Nincs importálható helyi haladás ebben a böngészőben.");
      return;
    }
    var rowsHtml = Object.keys(local.subjects).map(function (sid) {
      var s = SUBJECT_BY_ID[sid];
      return "<tr><td class='small'>" + esc(s ? s.name : sid) + "</td><td class='tiny'>" +
        esc(countLine(progressCounts(local.subjects[sid]))) + "</td><td class='tiny'>" +
        esc(countLine(progressCounts(rootState.subjects[sid]))) + "</td></tr>";
    }).join("");
    showAuthBody('<h2 class="mt-0" style="font-size:20px">Helyi haladás átvitele a fiókba</h2>' +
      '<p class="small muted">A bejelentkezés után a központi állapot töltődött be. Az alábbi adatok jelenleg csak ebben a böngészőben vannak. Az import <b>összevon</b>: azonos azonosítónál a most aktív eszköz (ez a böngésző) értéke marad, a csak a másik eszközön lévő elemek hozzáadódnak; az esemény-előzmények külön rekordként kerülnek tárolásra.</p>' +
      '<div class="table-wrap mt-2"><table class="data-table"><thead><tr><th>Tantárgy</th><th>Helyi adat</th><th>Központi adat</th></tr></thead><tbody>' +
      rowsHtml + "</tbody></table></div>" +
      '<p class="tiny muted mt-2">A helyi másolatot az alkalmazás nem törli automatikusan; csak a sikeres import után, külön megerősítéssel távolíthatod el.</p>' +
      '<div class="row mt-2"><button type="button" class="btn btn-primary" data-auth-action="import-local">Importálás a fiókba</button>' +
      '<button type="button" class="btn btn-ghost" data-auth-action="close-auth">Most nem</button></div>');
  }

  async function performLocalImport() {
    var local = pendingImport || readStoredJSON(LOCAL_IMPORT_KEY);
    if (!local || !Sync || !Sync.getSession()) return;
    var changed = false;
    Object.keys(local.subjects || {}).forEach(function (sid) {
      if (!SUBJECT_BY_ID[sid]) return;
      var merged = Sync.mergeSnapshots(local.subjects[sid], rootState.subjects[sid] || {});
      delete merged.subject;
      rootState.subjects[sid] = merged;
      changed = true;
    });
    if (!changed) { toast("Nincs átvihető helyi adat."); return; }
    suppressSave = true;
    try { localStorage.setItem(ROOT_KEY, JSON.stringify(rootState)); } catch (e) {}
    suppressSave = false;
    resetStateFromRoot();
    syncReady = true;
    Object.keys(rootState.subjects).forEach(function (sid) {
      var snap = deepClone(rootState.subjects[sid]);
      snap.lastStudiedAt = new Date().toISOString();
      Sync.queueProgress(sid, snap, Sync.getBase(sid));
    });
    pendingImport = null;
    closeAuthDialog();
    renderRoute();
    renderAuthChrome();
    var res = await Sync.flush();
    if (res.ok) {
      Sync.setImportedAt(new Date().toISOString());
      toast("Helyi haladás importálva és szinkronizálva.");
    } else {
      toast("Az import a várólistán maradt; kapcsolat helyreállásakor automatikusan folytatódik.");
    }
    renderRoute();
    renderAuthChrome();
  }

  function removeLocalImportCopy() {
    var metaInfo = Sync && Sync.getMeta();
    if (!metaInfo || !metaInfo.importedAt) {
      toast("Előbb importáld és szinkronizáld a helyi adatokat.");
      return;
    }
    if (!window.confirm("Biztosan törlöd a helyi importmásolatot? A haladás a fiókban marad.")) return;
    try { localStorage.removeItem(LOCAL_IMPORT_KEY); } catch (e) {}
    pendingImport = null;
    toast("A helyi importmásolat törölve.");
    renderRoute();
  }

  async function doSyncNow() {
    if (!Sync) return;
    var res = await Sync.flush();
    toast(res.ok ? "Szinkronizálás kész." : ("Szinkronizálás: " + (res.error || "várólistán")));
    renderAuthChrome();
  }

  function bindSyncEvents() {
    document.addEventListener("click", function (e) {
      var el = e.target && e.target.closest ? e.target.closest("[data-auth-action]") : null;
      if (!el) return;
      var a = el.getAttribute("data-auth-action");
      if (a === "open-auth") openAuthDialog();
      else if (a === "close-auth") closeAuthDialog();
      else if (a === "open-import") openImportDialog();
      else if (a === "import-local") performLocalImport();
      else if (a === "remove-local-copy") removeLocalImportCopy();
      else if (a === "sync-now") doSyncNow();
      else if (a === "sign-out") doSignOut();
    });
    document.addEventListener("submit", function (e) {
      if (!e.target || e.target.id !== "authForm") return;
      e.preventDefault();
      doSignIn(($("#authEmail") || {}).value, ($("#authPass") || {}).value);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var m = $("#authModal");
      if (m && !m.hidden) closeAuthDialog();
    });
    var modal = $("#authModal");
    if (modal) modal.addEventListener("click", function (e) { if (e.target === modal) closeAuthDialog(); });
  }

  function bindGlobalEvents() {
    document.addEventListener("change", function (e) {
      var el = e.target;
      if (!el || !el.getAttribute) return;

      if (el.hasAttribute("data-req-topic")) {
        var tid = el.getAttribute("data-req-topic");
        var idx = Number(el.getAttribute("data-req-index"));
        var key = reqKey(tid, idx);
        if (el.checked) state.reqDone[key] = true;
        else delete state.reqDone[key];
        var item = el.closest(".check-item");
        if (item) item.classList.toggle("done", el.checked);
        bumpActivity(1);
        save();
        refreshReqIndicators();
        return;
      }

      if (el.hasAttribute("data-sec-topic")) {
        var stid = el.getAttribute("data-sec-topic");
        var sid = el.getAttribute("data-sec-id");
        var arr = state.sectionsDone[stid];
        if (!Array.isArray(arr)) arr = [];
        if (el.checked) {
          if (arr.indexOf(sid) < 0) arr.push(sid);
        } else {
          arr = arr.filter(function (x) { return x !== sid; });
        }
        state.sectionsDone[stid] = arr;
        var card = el.closest(".section-card");
        if (card) card.classList.toggle("done", el.checked);
        var t = TOPIC_BY_ID[stid];
        if (t) {
          var m = topicMastery(t);
          $$("[data-mastery]").forEach(function (x) { x.textContent = m + "%"; });
          if (el.checked) {
            var hasRecall = (contentFor(t.id).recall || []).some(function (r) { return r.lessonId === sid; });
            toast(hasRecall ? "Lecke kész – most jön a rövid visszahívás." : "Lecke megjelölve olvasottként.");
          }
        }
        bumpActivity(1);
        save();
        return;
      }

      if (el.hasAttribute("data-plan-key")) {
        var pk = el.getAttribute("data-plan-key");
        if (el.checked) state.planDone[pk] = true;
        else delete state.planDone[pk];
        var wi = el.closest(".week-item");
        if (wi) wi.classList.toggle("done", el.checked);
        updatePlanBadge(el);
        bumpActivity(1);
        save();
      }
    });

    document.addEventListener("click", function (e) {
      var sel = e.target.closest ? e.target.closest("[data-select-subject]") : null;
      if (sel) {
        e.preventDefault();
        var id = sel.getAttribute("data-select-subject");
        if (selectSubject(id)) {
          toast(subject().name + " · " + subject().levelLabel + " kiválasztva.");
          if (location.hash === "#/dashboard") renderRoute();
          else location.hash = "#/dashboard";
        }
        return;
      }
      var track = e.target.closest ? e.target.closest("[data-track]") : null;
      if (track) {
        e.preventDefault();
        setActiveTrack(track.getAttribute("data-track"));
        return;
      }
      if (e.target.closest && e.target.closest("#mainNav a")) toggleMenu(false);
      var btn = e.target.closest ? e.target.closest("[data-action]") : null;
      if (btn) {
        var act = btn.getAttribute("data-action");
        if (act === "toggle-theme") { e.preventDefault(); toggleTheme(); return; }
        if (act === "toggle-menu") { e.preventDefault(); toggleMenu(); return; }
        if (act === "vizsga-next" && VIZSGA && state.subject === "magyar-kozep") {
          e.preventDefault();
          var cur = btn.getAttribute("data-topic");
          var utvonal = (SORREND && state.subject === "magyar-kozep")
            ? SORREND.irodalom.concat(SORREND.nyelvtan).map(function (e) { return { topic: e.id }; })
            : ((VIZSGA && VIZSGA.tanulasiUtvonal) || []);
          var ix = -1;
          for (var vi = 0; vi < utvonal.length; vi++) if (utvonal[vi].topic === cur) { ix = vi; break; }
          var target = utvonal[(ix + 1) % utvonal.length] || utvonal[0];
          if (!target) return;
          var nextTopic = TOPIC_BY_ID[target.topic];
          var label = nextTopic ? nextTopic.title : target.topic;
          if (window.confirm("Készen állsz a következő témakörre: " + label + "?\n\nElőtte érdemes befejezni a jelenlegi leckét, az aktív felidézést és a gyakorlást. A többi téma bármikor kiválasztható a tananyagból.")) {
            location.hash = "#/tananyag/" + encodeURIComponent(target.topic);
            renderRoute();
          }
          return;
        }
        if (act === "tort-next" && state.subject === "tortenelem-kozep" && tortAdat()) {
          e.preventDefault();
          var curT = btn.getAttribute("data-topic");
          var sor = tortAdat().tanulasiUtvonal.map(function (u) { return u.topic; });
          var ixT = sor.indexOf(curT);
          var nextT = sor[ixT + 1] || sor[0];
          if (nextT) { location.hash = "#/tananyag/" + encodeURIComponent(nextT); renderRoute(); }
          return;
        }
        if (act === "path-next") {
          e.preventDefault();
          var tid = btn.getAttribute("data-topic");
          if (tid) {
            state.pathDone[tid] = true;
            var ix = pathIndexFor(tid);
            if (ix >= 0 && ix >= Number(state.pathGate || 0)) state.pathGate = Math.min(TOPICS.length - 1, ix + 1);
            bumpActivity(1);
            save();
            toast("Téma lezárva · " + (ix + 1) + ". lépés kész");
            location.hash = "#/utvonal";
            renderRoute();
          }
          return;
        }
        if (act === "error-retry" || act === "error-toggle" || act === "error-clear") {
          e.preventDefault();
          var id = btn.getAttribute("data-id");
          if (act === "error-clear") {
            if (window.confirm("Törlöd az összes hibabejegyzést?")) state.errorLog = [];
          } else if (id) {
            for (var i = 0; i < state.errorLog.length; i++) {
              if (String(state.errorLog[i].id) === String(id)) {
                if (act === "error-retry") state.errorLog[i].retries = (Number(state.errorLog[i].retries) || 0) + 1;
                else state.errorLog[i].fixed = !state.errorLog[i].fixed;
                break;
              }
            }
          }
          save();
          renderRoute();
          return;
        }
      }
    });

    var ts = $("#trackSelect");
    if (ts) ts.addEventListener("change", function () { setActiveTrack(this.value); });

    document.addEventListener("submit", function (e) {
      if (e.target && e.target.id === "pathSearch") {
        e.preventDefault();
        var f = new FormData(e.target);
        var q = String(f.get("q") || "").trim();
        location.hash = "#/utvonal" + queryString({ area: String(f.get("area") || ""), priority: String(f.get("priority") || ""), q: q });
        if (location.hash === "#/utvonal" + queryString({ area: String(f.get("area") || ""), priority: String(f.get("priority") || ""), q: q })) renderRoute();
        return;
      }
      if (e.target && e.target.id === "coverageSearch") {
        e.preventDefault();
        var cf = new FormData(e.target);
        var h = "#/lefedettseg" + queryString({ q: String(cf.get("q") || "").trim(), status: String(cf.get("status") || "") });
        if (location.hash === h) renderRoute(); else location.hash = h;
        return;
      }
      if (e.target && e.target.id === "diagForm") {
        e.preventDefault();
        var df = new FormData(e.target);
        state.weeklyHours = Math.min(40, Math.max(1, Number(df.get("weeklyHours")) || 6));
        state.dailyNew = Math.min(60, Math.max(0, Number(df.get("dailyNew")) || 15));
        state.diagnostic = {
          date: todayISO(), score: Math.min(100, Math.max(0, Number(df.get("score")) || 0)),
          weakArea: String(df.get("weakArea") || "")
        };
        planCache = null;
        save();
        toast("Diagnosztika mentve – a terv frissítve.");
        renderRoute();
        return;
      }
      if (e.target && e.target.id === "errorForm") {
        e.preventDefault();
        var ef = new FormData(e.target);
        var what = String(ef.get("what") || "").trim();
        if (!what) { toast("Írd le, mi volt a hiba."); return; }
        state.errorLog.push({
          id: "e" + Date.now() + Math.floor(Math.random() * 1000),
          date: todayISO(), topicId: String(ef.get("topic") || ""),
          task: String(ef.get("task") || "").trim(), what: what,
          fix: String(ef.get("fix") || "").trim(), fixed: false, retries: 0
        });
        save();
        toast("Hiba rögzítve.");
        renderRoute();
        return;
      }
      if (e.target && e.target.id === "experimentSearch") {
        e.preventDefault();
        var input = e.target.querySelector('input[name="q"]');
        var q = input ? (input.value || "").trim() : "";
        var cur = parseQuery((location.hash.split("?")[1] || ""));
        var h = "#/kiserletek" + queryString({ filter: cur.filter || "", q: q });
        if (location.hash === h) renderRoute();
        else location.hash = h;
        return;
      }
      if (e.target && e.target.id === "oralSearch") {
        e.preventDefault();
        var oi = e.target.querySelector('input[name="q"]');
        var oq = oi ? (oi.value || "").trim() : "";
        var oc = parseQuery((location.hash.split("?")[1] || ""));
        var oh = "#/szobeli" + queryString({ q: oq, date: oc.date || "", type: oc.type || "", topic: oc.topic || "" });
        if (location.hash === oh) renderRoute();
        else location.hash = oh;
      }
    });

    var sf = $("#searchForm");
    if (sf) sf.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = ($("#globalSearch").value || "").trim();
      if (!q) { $("#globalSearch").focus(); return; }
      var h = "#/kereses?q=" + encodeURIComponent(q);
      if (location.hash === h) renderRoute();
      else location.hash = h;
    });

    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName || "").toLowerCase();
      var typing = tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable);
      if (e.target && e.target.matches && e.target.matches("[data-track]") && (e.key === "Enter" || e.key === " " || e.code === "Space")) {
        e.preventDefault();
        setActiveTrack(e.target.getAttribute("data-track"));
        return;
      }
      if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        var gs = $("#globalSearch");
        if (gs) { gs.focus(); gs.select(); }
      } else if (e.key === "Escape" && typing) {
        e.target.blur();
      } else if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
        toggleMenu(false);
      }
    });

    window.addEventListener("hashchange", renderRoute);
    window.addEventListener("beforeunload", save);
    bindSyncEvents();
  }

  function init() {
    applyTheme();
    renderNav();
    fillIcons();
    if (!location.hash) {
      try { history.replaceState(null, "", "#/"); } catch (e) { location.hash = "#/"; }
    }
    bindGlobalEvents();

    if (Sync) {
      Sync.onStatusChange(renderAuthChrome);
      /* Ütközésnél a szinkronréteg nem írja felül csendben a másik eszköz
         adatait: az összevont állapotot itt fogadjuk be és jelenítjük meg. */
      window.ErettsegiSyncOnConflict = function (conflicts) {
        conflicts.forEach(function (c) {
          if (rootState.subjects[c.subjectId]) rootState.subjects[c.subjectId] = deepClone(c.merged);
          if (state.subject === c.subjectId) {
            var keepTheme = state.theme;
            state = normalizeState(mergeState(defaultState(c.subjectId), deepClone(c.merged)));
            state.theme = keepTheme;
            planCache = null;
            refreshSubjectData();
            renderRoute();
          }
        });
        authMessage = "Ütközés: a két eszköz változásai összevonva (azonos kulcsnál a helyi érték maradt).";
        toast(authMessage);
        renderAuthChrome();
      };

      if (Sync.getSession()) {
        /* Meglévő munkamenet: előbb a központi állapot, és csak utána engedélyezzük a küldést. */
        Sync.loadAll().then(function (remote) {
          applyRemoteRoot(remote.rows);
          suppressSave = true;
          try { localStorage.setItem(ROOT_KEY, JSON.stringify(rootState)); } catch (e) {}
          suppressSave = false;
          resetStateFromRoot();
          syncReady = true;
          renderNav();
          renderRoute();
          renderAuthChrome();
        }).catch(function (err) {
          /* Ismeretlen verzióalappal nem küldünk: így nem írhatjuk felül csendben
             a másik eszköz változását. Frissítéssel újra megpróbáljuk a betöltést. */
          syncReady = false;
          toast("A központi haladás betöltése nem sikerült: " + (err && err.message ? err.message : "ismeretlen hiba") + ". A küldés szünetel; frissítsd az oldalt.");
          renderAuthChrome();
        });
      } else {
        syncReady = true;
      }
    }

    renderRoute();
    /* A visszaszámláló másodpercenként frissül, és nem írja át az oldalt. */
    setInterval(updateCountdown, 1000);
    state.lastVisit = todayISO();
    save();
    updateActiveSubjectChip();
    renderAuthChrome();
  }

  init();
})();
