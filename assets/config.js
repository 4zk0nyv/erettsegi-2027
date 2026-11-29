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
  /* Pl. https://abcdefghijklmno.supabase.co – végén NINCS slash. */
  supabaseUrl: "",

  /* Pl. sb_publishable_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx */
  supabaseKey: "",

  /* true csak akkor, ha a fenti két mező kitöltött és az SQL migráció lefutott. */
  enabled: false
};
