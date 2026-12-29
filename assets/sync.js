/* Érettségi 2027 – központi haladás-szinkron (Supabase Auth + PostgREST)
 *
 * Tiszta statikus JS: nincs SDK, nincs build, nincs CDN-függőség.
 * A frontendbe CSAK a config.js-ben lévő publishable/anon kulcs kerül.
 * A jelszót ez a modul nem tárolja; csak a Supabase által visszaadott
 * hozzáférési/frissítési tokent tartja a böngésző localStorage-ában.
 */
(function () {
  "use strict";

  var CFG = window.ERETTSEGI_CONFIG || {};
  var AUTH_KEY = "erettsegi2027.auth.v1";
  var QUEUE_KEY = "erettsegi2027.syncqueue.v1";
  var META_KEY = "erettsegi2027.syncmeta.v1";
  var BASES_KEY = "erettsegi2027.syncbases.v1";

  var session = null;
  var listeners = [];
  var flushTimer = null;
  var retryTimer = null;
  var inFlight = false;
  var retryDelay = 1500;
  var meta = readJSON(META_KEY, { lastSyncAt: null, conflict: null, importedAt: null }) || {};

  var status = {
    configured: isConfigured(),
    state: isConfigured() ? "signed-out" : "unconfigured",
    email: "",
    userId: "",
    lastSyncAt: meta.lastSyncAt || null,
    pending: 0,
    conflict: meta.conflict || null,
    lastError: "",
    online: navigator.onLine !== false
  };

  /* ---------- alap segédek ---------- */

  function isConfigured() {
    return !!(CFG.enabled && CFG.supabaseUrl && CFG.supabaseKey);
  }
  function readJSON(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }
  function removeKey(key) { try { window.localStorage.removeItem(key); } catch (e) {} }
  function clone(v) {
    if (v === null || typeof v !== "object") return v;
    return JSON.parse(JSON.stringify(v));
  }
  function isObj(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }
  function baseUrl() { return String(CFG.supabaseUrl).replace(/\/+$/, ""); }
  function uid() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0, v = c === "x" ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
  function getStatus() { return clone(status); }
  function onStatusChange(fn) {
    if (typeof fn !== "function") return function () {};
    listeners.push(fn);
    return function () {
      var i = listeners.indexOf(fn);
      if (i >= 0) listeners.splice(i, 1);
    };
  }
  function notify() {
    var snap = getStatus();
    listeners.forEach(function (fn) { try { fn(snap); } catch (e) {} });
  }
  function refreshMeta() {
    meta = readJSON(META_KEY, {}) || {};
    status.lastSyncAt = meta.lastSyncAt || null;
    status.conflict = meta.conflict || null;
  }
  function getBases() { return readJSON(BASES_KEY, {}) || {}; }
  function getBase(subjectId) { return getBases()[subjectId] || null; }
  function setBase(subjectId, row) {
    if (!subjectId || !row) return;
    var b = getBases();
    b[subjectId] = { updated_at: row.updated_at || null, version: Number(row.version) || 1 };
    writeJSON(BASES_KEY, b);
  }
  function setStatus(patch) {
    Object.keys(patch || {}).forEach(function (k) { status[k] = patch[k]; });
    status.configured = isConfigured();
    status.pending = getQueue().length;
    notify();
  }

  /* ---------- HTTP ---------- */

  function headers(authenticated, extra) {
    var h = { "apikey": CFG.supabaseKey, "Content-Type": "application/json" };
    if (authenticated !== false && session && session.access_token) {
      h["Authorization"] = "Bearer " + session.access_token;
    }
    Object.keys(extra || {}).forEach(function (k) { h[k] = extra[k]; });
    return h;
  }

  async function ensureToken() {
    if (!session) throw new Error("Nincs bejelentkezve.");
    var expires = Number(session.expires_at) || 0;
    if (expires && Date.now() < expires - 60000) return;
    var data = await request("/auth/v1/token?grant_type=refresh_token", {
      method: "POST", auth: false,
      body: { refresh_token: session.refresh_token }
    });
    if (!data || !data.access_token) throw new Error("A munkamenet lejárt; jelentkezz be újra.");
    session.access_token = data.access_token;
    session.refresh_token = data.refresh_token || session.refresh_token;
    session.expires_at = Date.now() + (Number(data.expires_in) || 3600) * 1000;
    writeJSON(AUTH_KEY, session);
  }

  async function request(path, opts) {
    opts = opts || {};
    if (opts.auth !== false) await ensureToken();
    var res;
    try {
      res = await fetch(baseUrl() + path, {
        method: opts.method || "GET",
        headers: headers(opts.auth, opts.headers),
        body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
        cache: "no-store"
      });
    } catch (e) {
      var net = new Error("Nincs kapcsolat a szinkronizálási szolgáltatóval.");
      net.network = true;
      throw net;
    }
    var text = "";
    try { text = await res.text(); } catch (e2) { text = ""; }
    var data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e3) { data = null; }
    if (!res.ok) {
      var msg = (data && (data.msg || data.message || data.error_description || data.error)) || ("HTTP " + res.status);
      var err = new Error(String(msg));
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  /* ---------- munkamenet ---------- */

  function restoreSession() {
    var s = readJSON(AUTH_KEY, null);
    if (s && s.access_token && s.user && s.user.id) {
      session = s;
      setStatus({ state: "signed-in", email: s.user.email || "", userId: s.user.id, lastError: "" });
    } else {
      session = null;
    }
    refreshMeta();
    return session;
  }

  async function signIn(email, password) {
    if (!isConfigured()) throw new Error("A szinkronizálás nincs beállítva (lásd BEALLITAS.md).");
    var data = await request("/auth/v1/token?grant_type=password", {
      method: "POST", auth: false,
      body: { email: String(email || "").trim(), password: String(password || "") }
    });
    if (!data || !data.access_token || !data.user) throw new Error("A bejelentkezés nem sikerült.");
    session = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Date.now() + (Number(data.expires_in) || 3600) * 1000,
      user: { id: data.user.id, email: data.user.email || email }
    };
    writeJSON(AUTH_KEY, session);
    refreshMeta();
    setStatus({ state: "signed-in", email: session.user.email, userId: session.user.id, lastError: "" });
    return getSession();
  }

  async function signOut() {
    if (session) {
      try { await request("/auth/v1/logout", { method: "POST" }); }
      catch (e) { /* offline: a helyi munkamenet akkor is megszűnik */ }
    }
    clearLocalUserData();
  }

  function getSession() { return session ? clone(session) : null; }

  /* A kijelentkezés után nem maradhat az előző felhasználó adata a memóriában. */
  function clearLocalUserData() {
    clearTimeout(flushTimer);
    clearTimeout(retryTimer);
    flushTimer = retryTimer = null;
    inFlight = false;
    session = null;
    removeKey(AUTH_KEY);
    removeKey(QUEUE_KEY);
    removeKey(META_KEY);
    removeKey(BASES_KEY);
    meta = {};
    setStatus({ state: isConfigured() ? "signed-out" : "unconfigured", email: "", userId: "",
      lastSyncAt: null, pending: 0, conflict: null, lastError: "" });
  }

  /* ---------- várólista ---------- */

  function getQueue() {
    var q = readJSON(QUEUE_KEY, []);
    return Array.isArray(q) ? q : [];
  }
  function saveQueue(q) { writeJSON(QUEUE_KEY, q); setStatus({ pending: q.length }); }

  function queueProgress(subjectId, snapshot, base) {
    if (!session || !subjectId) return;
    var q = getQueue();
    var entry = null;
    for (var i = 0; i < q.length; i++) {
      if (q[i].type === "progress" && q[i].subjectId === subjectId) { entry = q[i]; break; }
    }
    if (!entry) {
      entry = { id: uid(), type: "progress", subjectId: subjectId,
        baseUpdatedAt: (base && base.updated_at) || null,
        baseVersion: (base && Number(base.version)) || 0,
        createdAt: new Date().toISOString() };
      q.push(entry);
    } else if (base && base.updated_at && entry.baseUpdatedAt !== base.updated_at) {
      entry.baseUpdatedAt = base.updated_at;
      entry.baseVersion = Number(base.version) || 0;
    }
    entry.snapshot = clone(snapshot);
    saveQueue(q);
    scheduleFlush();
  }

  function queueEvent(event) {
    if (!session || !event) return;
    var e = clone(event);
    if (!e.id) e.id = uid();
    if (!e.occurredAt) e.occurredAt = new Date().toISOString();
    var q = getQueue();
    for (var i = 0; i < q.length; i++) if (q[i].type === "event" && q[i].event && q[i].event.id === e.id) return;
    q.push({ id: uid(), type: "event", event: e, createdAt: new Date().toISOString() });
    saveQueue(q);
    scheduleFlush();
  }

  function removeEntries(entries) {
    var ids = {};
    entries.forEach(function (e) { ids[e.id] = true; });
    saveQueue(getQueue().filter(function (e) { return !ids[e.id]; }));
  }
  function replaceEntry(entry) {
    var q = getQueue();
    for (var i = 0; i < q.length; i++) if (q[i].id === entry.id) { q[i] = entry; break; }
    saveQueue(q);
  }

  /* ---------- összevonás ütközés esetén ---------- */

  function mergeArrays(remoteFirst, localSecond) {
    var out = (Array.isArray(remoteFirst) ? remoteFirst : []).map(clone);
    var index = {};
    function keyOf(x) {
      if (!x || typeof x !== "object") return "v:" + String(x);
      if (x.id != null) return "id:" + x.id;
      if (x.itemId != null) return "item:" + x.itemId;
      if (x.date != null) return "date:" + x.date;
      if (x.q != null) return "q:" + String(x.q).slice(0, 80);
      return "j:" + JSON.stringify(x);
    }
    out.forEach(function (x, i) { index[keyOf(x)] = i; });
    (Array.isArray(localSecond) ? localSecond : []).forEach(function (x) {
      var k = keyOf(x), at = index[k];
      if (at === undefined) { index[k] = out.length; out.push(clone(x)); }
      else out[at] = clone(x); // az aktív eszköz (helyi) értéke marad
    });
    return out;
  }

  function recordScore(r) {
    var seen = Number(r.seen) || 0, good = Number(r.good) || 0, right = Number(r.right) || 0,
        bad = Number(r.bad) || 0, wrong = Number(r.wrong) || 0;
    var t = Date.parse(String(r.last || r.due || "")) || 0;
    return seen * 100 + (good + right) * 50 - (bad + wrong) * 10 + Math.floor(t / 86400000);
  }
  function mergeRecordMap(local, remote) {
    var out = {};
    Object.keys(remote).forEach(function (k) { out[k] = clone(remote[k]); });
    Object.keys(local).forEach(function (k) {
      var l = local[k], r = out[k];
      if (!isObj(l) || !isObj(r)) { out[k] = clone(l); return; }
      out[k] = recordScore(l) >= recordScore(r) ? clone(l) : clone(r);
    });
    return out;
  }
  function mergeGeneric(local, remote) {
    var out = {};
    Object.keys(remote).forEach(function (k) { out[k] = clone(remote[k]); });
    Object.keys(local).forEach(function (k) {
      var l = local[k], r = out[k];
      if (isObj(l) && isObj(r)) out[k] = mergeGeneric(l, r);
      else out[k] = clone(l);
    });
    return out;
  }
  function mergeSnapshots(local, remote) {
    var L = isObj(local) ? local : {}, R = isObj(remote) ? remote : {};
    var out = {};
    Object.keys(R).forEach(function (k) { out[k] = clone(R[k]); });
    Object.keys(L).forEach(function (k) {
      var l = L[k], r = out[k];
      if (k === "subject") { out[k] = l; return; }
      if (k === "activity" && isObj(l) && isObj(r)) {
        out[k] = mergeGeneric(l, r);
        Object.keys(l).forEach(function (d) {
          out[k][d] = (Number(r[d]) || 0) + (Number(l[d]) || 0);
        });
      } else if ((k === "cards" || k === "attempts" || k === "studyCards") && isObj(l) && isObj(r)) {
        out[k] = mergeRecordMap(l, r);
      } else if (isObj(l) && isObj(r)) {
        out[k] = mergeGeneric(l, r);
      } else if (Array.isArray(l) && Array.isArray(r)) {
        out[k] = mergeArrays(r, l);
      } else {
        out[k] = clone(l); // skaláris értékeknél az aktív eszköz nyer
      }
    });
    return out;
  }

  /* ---------- központi olvasás/írás ---------- */

  async function fetchOne(subjectId) {
    var uidVal = session.user.id;
    var rows = await request("/rest/v1/progress?user_id=eq." + encodeURIComponent(uidVal) +
      "&subject_id=eq." + encodeURIComponent(subjectId) + "&select=*&limit=1", { method: "GET" });
    return rows && rows.length ? rows[0] : null;
  }

  async function loadAll() {
    if (!session) throw new Error("Nincs bejelentkezve.");
    var uidVal = session.user.id;
    var rows = await request("/rest/v1/progress?user_id=eq." + encodeURIComponent(uidVal) + "&select=*", { method: "GET" });
    var events = await request("/rest/v1/progress_events?user_id=eq." + encodeURIComponent(uidVal) +
      "&select=*&order=occurred_at.desc&limit=500", { method: "GET" });
    if (Array.isArray(rows)) rows.forEach(function (r) { setBase(r.subject_id, r); });
    return { rows: Array.isArray(rows) ? rows : [], events: Array.isArray(events) ? events : [] };
  }

  async function pushProgress(entry) {
    var uidVal = session.user.id;
    var sid = entry.subjectId;
    var body = {
      user_id: uidVal,
      subject_id: sid,
      data: clone(entry.snapshot),
      version: (Number(entry.baseVersion) || 0) + 1,
      last_studied_at: (entry.snapshot && entry.snapshot.lastStudiedAt) || null
    };
    var preferInsert = { "Prefer": "resolution=merge-duplicates,return=representation" };
    var preferPatch = { "Prefer": "return=representation" };

    if (!entry.baseUpdatedAt) {
      try {
        var inserted = await request("/rest/v1/progress", { method: "POST", headers: preferInsert, body: body });
        if (inserted && inserted.length) setBase(sid, inserted[0]);
        return { conflict: false };
      } catch (err) {
        if (err.status !== 409) throw err;
        var existing = await fetchOne(sid);
        if (!existing) throw err;
        entry.baseUpdatedAt = existing.updated_at;
        entry.baseVersion = Number(existing.version) || 0;
        replaceEntry(entry);
      }
    }

    function patchWith(baseTime, payload) {
      var filter = "?user_id=eq." + encodeURIComponent(uidVal) + "&subject_id=eq." + encodeURIComponent(sid) +
        "&updated_at=eq." + encodeURIComponent(baseTime);
      return request("/rest/v1/progress" + filter, { method: "PATCH", headers: preferPatch, body: payload });
    }

    var out = await patchWith(entry.baseUpdatedAt, body);
    if (out && out.length) { setBase(sid, out[0]); return { conflict: false }; }

    /* Ütközés: a másik eszköz időközben írt. Nem írjuk felül csendben. */
    var remote = await fetchOne(sid);
    if (!remote) {
      entry.baseUpdatedAt = null;
      entry.baseVersion = 0;
      replaceEntry(entry);
      return pushProgress(entry);
    }
    var merged = mergeSnapshots(entry.snapshot, remote.data || {});
    var mergedBody = {
      user_id: uidVal, subject_id: sid, data: merged,
      version: (Number(remote.version) || 0) + 1,
      last_studied_at: merged.lastStudiedAt || null
    };
    var patched = await patchWith(remote.updated_at, mergedBody);
    if (patched && patched.length) setBase(sid, patched[0]);
    else setBase(sid, { updated_at: remote.updated_at, version: remote.version });
    entry.snapshot = merged;
    entry.baseUpdatedAt = remote.updated_at;
    entry.baseVersion = Number(remote.version) || 0;
    replaceEntry(entry);
    return {
      conflict: true,
      merged: merged,
      subjectId: sid,
      remoteUpdatedAt: remote.updated_at,
      localUpdatedAt: null
    };
  }

  function scheduleRetry() {
    clearTimeout(retryTimer);
    if (!session || status.online === false) return;
    retryTimer = setTimeout(function () {
      retryDelay = Math.min(30000, retryDelay * 2);
      flush();
    }, retryDelay);
  }

  function scheduleFlush() {
    if (!session || !isConfigured()) return;
    clearTimeout(flushTimer);
    flushTimer = setTimeout(function () { flush(); }, 1200);
  }

  async function flush() {
    if (!session || !isConfigured()) { setStatus({ state: isConfigured() ? "signed-out" : "unconfigured" }); return { ok: false, reason: "no-session" }; }
    if (status.online === false) { setStatus({ state: "offline" }); return { ok: false, reason: "offline" }; }
    if (inFlight) return { ok: false, reason: "in-flight" };
    inFlight = true;
    clearTimeout(retryTimer);
    setStatus({ state: "syncing", lastError: "" });
    var result = { ok: true, conflicts: [], synced: 0 };
    try {
      var q = getQueue();

      /* Események először: UUID kulcs miatt az újraküldés nem duplikál. */
      var events = q.filter(function (e) { return e.type === "event"; });
      if (events.length) {
        /* A progress_events oszlopai snake_case · a PostgREST elutasítja
           az ismeretlen (camelCase) kulcsokat, ezért itt képezzük le őket. */
        var payload = events.map(function (e) {
          var ev = clone(e.event) || {};
          return {
            id: ev.id || uid(),
            user_id: session.user.id,
            subject_id: ev.subjectId || "",
            topic_id: ev.topicId || null,
            item_id: ev.itemId || null,
            kind: ev.kind,
            payload: isObj(ev.payload) ? ev.payload : {},
            occurred_at: ev.occurredAt || new Date().toISOString()
          };
        });
        await request("/rest/v1/progress_events", {
          method: "POST",
          headers: { "Prefer": "resolution=merge-duplicates,return=minimal" },
          body: payload
        });
        removeEntries(events);
        result.synced += events.length;
      }

      /* Tantárgyanként egy pillanatkép (a várólista már deduplikál). */
      var progresses = getQueue().filter(function (e) { return e.type === "progress"; });
      for (var i = 0; i < progresses.length; i++) {
        var entry = progresses[i];
        var r = await pushProgress(entry);
        removeEntries([entry]);
        result.synced++;
        if (r.conflict) {
          result.conflicts.push(r);
          meta.conflict = {
            subjectId: r.subjectId,
            at: new Date().toISOString(),
            message: "Két eszköz egyszerre módosított egy tantárgyat. A csak a másik eszközön lévő kulcsok bekerültek; azonos kulcsnál az itteni (aktív) érték maradt."
          };
        }
      }

      retryDelay = 1500;
      meta.lastSyncAt = new Date().toISOString();
      if (!result.conflicts.length) meta.conflict = null;
      writeJSON(META_KEY, meta);
      refreshMeta();
      var left = getQueue().length;
      setStatus({ state: left ? "pending" : "signed-in", pending: left, lastSyncAt: meta.lastSyncAt,
        conflict: meta.conflict, lastError: "" });
      if (result.conflicts.length && typeof window.ErettsegiSyncOnConflict === "function") {
        window.ErettsegiSyncOnConflict(result.conflicts);
      }
    } catch (err) {
      result.ok = false;
      result.error = err && err.message ? err.message : String(err);
      setStatus({ state: err && err.network ? "offline" : "error", lastError: result.error });
      scheduleRetry();
    } finally {
      inFlight = false;
    }
    return result;
  }

  /* ---------- események ---------- */

  if (typeof window.addEventListener === "function") {
    window.addEventListener("online", function () {
      setStatus({ state: session ? "signed-in" : (isConfigured() ? "signed-out" : "unconfigured"), online: true });
      if (session) flush();
    });
    window.addEventListener("offline", function () {
      clearTimeout(retryTimer);
      setStatus({ online: false, state: "offline" });
    });
    window.addEventListener("beforeunload", function () {
      if (session && getQueue().length && navigator.sendBeacon && isConfigured()) {
        /* A várólista localStorage-ban marad; a következő indításkor újraküldjük. */
      }
    });
  }

  restoreSession();

  window.ErettsegiSync = {
    isConfigured: isConfigured,
    getStatus: getStatus,
    onStatusChange: onStatusChange,
    getSession: getSession,
    signIn: signIn,
    signOut: signOut,
    loadAll: loadAll,
    queueProgress: queueProgress,
    queueEvent: queueEvent,
    flush: flush,
    scheduleFlush: scheduleFlush,
    getQueue: getQueue,
    getBases: getBases,
    getBase: getBase,
    mergeSnapshots: mergeSnapshots,
    clearLocalUserData: clearLocalUserData,
    getMeta: function () { return clone(meta); },
    setImportedAt: function (value) { meta.importedAt = value || null; writeJSON(META_KEY, meta); }
  };
})();
