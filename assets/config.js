/* Érettségi 2027 – nyilvános frontend-konfiguráció
 *
 * IDE CSAK NYILVÁNOSAN KITETT KULCS KERÜLHET:
 *   - a Supabase "publishable" kulcs (sb_publishable_...), vagy
 *   - a legacy "anon" kulcs (eyJ...), ha a projekt még nem ad ki publishable kulcsot.
 *
 * A Supabase dokumentációja szerint ezek a kulcsok kitehetők a böngészőbe,
 * DE CSAK helyesen beállított Row Level Security (RLS) mellett.
 *
 * TILOS ide tenni: service_role kulcsot, secret kulcsot, jelszót, tokent,
 * személyes adatot vagy bármilyen adminisztrátori hitelesítő adatot.
 * A .env fájlokat a .gitignore kizárja; a repo csak ezt a mintát tartalmazza.
 *
 * Üres értékek mellett az alkalmazás teljes mértékben működik tananyagböngészésre
 * és helyi (localStorage) haladásmentésre – a szinkron UI ekkor azt jelzi,
 * hogy a szinkronizálás nincs beállítva.
 */
window.ERETTSEGI_CONFIG = {
  /* A Supabase projekt URL-e – végén NINCS slash. */
  supabaseUrl: "https://mpgyvpwhpwwdkxhhqqjt.supabase.co",

  /* Publishable (nyilvános, RLS mögött biztonságos) kulcs. */
  supabaseKey: "sb_publishable_EDHFSFp48hCeiNSzVZmFlg_3vyUIDSu",

  /* A migráció és az RLS ellenőrizve: true. */
  enabled: true
};
