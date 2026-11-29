/* Források: helyi forrás (2.0: nem mellékelt) (4.6 Kémiai egyensúly, 3711–3720. sor);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt). */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["egyensuly"] = {
  intro: "<p>A legtöbb kémiai reakció nem megy végig teljesen: a termékek is visszaalakulhatnak reagensekké. Ha a két irány sebessége megegyezik, a rendszer <b>dinamikus egyensúlyba</b> kerül – a koncentrációk állandósulnak, de a részecskék folyamatosan reagálnak. Emelt szinten ezt az állapotot számszerűen is le kell írni: az egyensúlyi állandóval, az ICE-táblázattal és a Le Chatelier-elvvel, gyakran ipari reaktorokra alkalmazva.</p>",
  meta: {
    level: "emelt",
    estimatedMinutes: 155,
    objectives: [
      "Felismerni a reverzibilis reakciót és a dinamikus egyensúlyt a sebességek és koncentrációk alapján.",
      "Helyesen felírni és értelmezni a Kc és Kp egyensúlyi állandót, beleértve az együtthatók hatalmát.",
      "A Le Chatelier-elvvel megjósolni a koncentráció, nyomás és hőmérséklet változásának irányát.",
      "ICE-táblázattal kiszámítani az egyensúlyi koncentrációkat, az átalakulási százalékot és az egyensúlyi állandót.",
      "Magyarázni a katalizátor szerepét: gyorsítja a beállást, de nem tolja el az egyensúlyt.",
      "Elemezni a Haber–Bosch- és a kénsavgyártás (kontakteljárás) kompromisszumait."
    ],
    prerequisites: [
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A koncentrációk és az anyagmennyiségek közötti átváltás (n = c·V) az ICE-táblázat alapja." },
      { id: "oldatok", title: "Oldatok, koncentráció", why: "A Kc számításához mol/dm³-ben megadott egyensúlyi koncentrációk kellenek." },
      { id: "gazok", title: "Gázok", why: "A Kp parciális nyomásokból számítható; a nyomás és a térfogat kapcsolata a nyomáshatás megértéséhez kell." },
      { id: "termokemia", title: "Termokémia", why: "A hőmérséklet hatása csak a reakció ΔH előjelének ismeretében jósolható meg." }
    ],
    overview: [
      "A dinamikus egyensúlyban az előre és visszafelé menő reakció sebessége egyenlő, a koncentrációk időben állandók.",
      "A Kc a koncentrációk, a Kp a parciális nyomások aránya az egyenlet együtthatóinak hatalmával.",
      "A K értéke hőmérsékletfüggő, de nem függ a kiindulási koncentrációktól vagy a katalizátortól.",
      "A Le Chatelier-elv: a rendszer a rá ható kényszer hatását csökkentő irányba tolódik el.",
      "Az ICE-táblázat (Initial–Change–Equilibrium) a kiindulási, változási és egyensúlyi koncentrációkat rendezi.",
      "Az átalakulási százalék (α) a reagált mennyiség és a kiindulási mennyiség aránya."
    ],
    route: [
      "1. Reverzibilis reakció és dinamikus egyensúly (egyensuly-l1).",
      "2. Az egyensúlyi állandó: Kc és Kp (egyensuly-l2).",
      "3. Le Chatelier-elv – koncentráció, nyomás, hőmérséklet (egyensuly-l3).",
      "4. ICE-táblázat és egyensúlyi számítások (egyensuly-l4).",
      "5. Katalizátor és ipari alkalmazások (egyensuly-l5)."
    ],
    sources: [
      { label: "Hivatalos követelmény – 4.6 Kémiai egyensúly", path: "helyi forrás (2.0: nem mellékelt)", covers: "Egyensúlyi koncentráció, kiindulási koncentráció, egyensúlyi állandó, átalakulási százalék." },
      { label: "Egyensély – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Dinamikus egyensúly, Le Chatelier-elv, Kc és Kp." },
      { label: "Reakciókinetika – SE, Csicsák Dóra", path: "helyi forrás (2.0: nem mellékelt)", covers: "A katalizátor szerepe a sebességben és az egyensúlyban." },
      { label: "Egyensúlyi számítás – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kc-számítás, ICE-táblázat, átalakulási százalék." },
      { label: "Egyensúlyi folyamatok számítása – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vizsgaszerű egyensúlyi feladatok." }
    ]
  },
  sections: [
    {
      id: "egyensuly-l1",
      title: "Reverzibilis reakció és dinamikus egyensúly",
      minutes: 20,
      objectives: [
        "Megkülönböztetni a reversibilis és az irreverzibilis reakciót.",
        "Értelmezni a dinamikus egyensúlyt sebességek és koncentrációk segítségével.",
        "Felismerni, hogy az egyensúly nem jelent egyenlő koncentrációkat."
      ],
      prerequisites: ["Kémiai átalakulások – reakciósebesség", "Termokémia – exoterm/endoterm reakció"],
      html: `
        <p>A legtöbb reakció elméletileg <b>reverzibilis</b>: a termékek is képesek visszaalakulni. A két irányt a ⇌ jellel jelöljük: N₂O₄(g) ⇌ 2 NO₂(g). Ha csak az egyik irány érvényesül (pl. egy gáz eltávozik a rendszerből), a reakció gyakorlatilag <b>irreverzibilis</b>, jele →.</p>
        <div class="formula-block">v<sub>előre</sub> = v<sub>vissza</sub> &nbsp;→&nbsp; dinamikus egyensúly<br>K<sub>c</sub> = [NO₂]²/[N₂O₄] (N₂O₄ ⇌ 2NO₂ esetén)</div>
        <div class="step-list">
          <div>1. A kiinduláskor csak reagensek vannak: az <i>előre</i> menő reakció sebessége (v<sub>előre</sub>) nagy, a visszafelé menőé (v<sub>vissza</sub>) zérus.</div>
          <div>2. Ahogy termékek keletkeznek, v<sub>előre</sub> csökken (kevesebb reagens), v<sub>vissza</sub> nő (több termék).</div>
          <div>3. Amikor <b>v<sub>előre</sub> = v<sub>vissza</sub></b>, <b>dinamikus egyensúly</b> áll be: a koncentrációk állandósulnak, de a két irány továbbra is zajlik. Ezt nevezik kémiai egyensúlynak.</div>
          <div>4. Az egyensúlyi koncentrációk <b>nem feltétlenül egyenlők</b>; az egyenlőség a <i>sebességekre</i> igaz. Ha a termékek sokkal stabilabbak, az egyensúly „jobbra” van (c(termék) ≫ c(reagens)).</div>
          <div>5. Ugyanahhoz az egyensúlyhoz a másik oldalról indulva is eljuthatunk: ez az egyensúly dinamikus voltának bizonyítéka. A reakciósebesség fogalmát a <a href="#/tananyag/kemiai-valtozasok">Kémiai átalakulások</a> leckében vezettük be.</div>
        </div>
        <h4>Kidolgozott példa – koncentráció-idő görbe értelmezése</h4>
        <p>Egy 1,00 dm³-es edényben N₂O₄(g) ⇌ 2 NO₂(g) egyensúlyi rendszerben c(N₂O₄) = 0,0250 mol/dm³ és c(NO₂) = 0,200 mol/dm³.</p>
        <div class="step-list">
          <div><b>Adatok:</b> c(N₂O₄) = 0,0250 mol/dm³; c(NO₂) = 0,200 mol/dm³; V = 1,00 dm³.</div>
          <div><b>Összefüggés:</b> az egyensúlyi arány: Kc = c(NO₂)²/c(N₂O₄).</div>
          <div><b>Átrendezés:</b> a koncentrációkat közvetlenül behelyettesítjük.</div>
          <div><b>Behelyettesítés:</b> Kc = 0,200² / 0,0250 = 0,0400 / 0,0250.</div>
          <div><b>Mértékegység-ellenőrzés:</b> (mol/dm³)²/(mol/dm³) = mol/dm³. ✔</div>
          <div><b>Kerekítés:</b> Kc = 1,60 mol/dm³.</div>
          <div><b>Értelmezés:</b> bár a NO₂ koncentrációja nyolcször nagyobb, a rendszer mégis egyensúlyban van: a sebességek egyenlők. A Kc értéke adott hőmérsékleten állandó.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> az egyensúlyt „leállt reakciónak” tekintik. Valójában a mikroszkopikus átalakulás folyamatos; csak a makroszkopikusan mérhető koncentrációk nem változnak. Ezt izotópjelöléssel (pl. ¹⁵N) igazolhatjuk: a jel az egyik anyagról a másikra vándorol, noha a koncentrációk állandók.</div>
        <p><span class="badge badge-brand">EMELT</span> A követelmény emelt szinten a <b>kiindulási koncentráció és az átalakulási százalék</b> kapcsolatát is megkívánja; ezt a <a href="#/tananyag/gazok">gázok</a> és az <a href="#/tananyag/anyagmennyiseg">anyagmennyiség</a> leckékkel együtt az egyensuly-l4 leckében dolgozzuk fel.</p>
      `,
      commonMistakes: [
        { mistake: "Azt mondják, egyensúlyban a reagensek és termékek koncentrációja megegyezik.", why: "A sebességek egyenlők (v_előre = v_vissza), a koncentrációk nem feltétlenül; azok az egyensúlyi állandóval vannak kapcsolatban." },
        { mistake: "Az egyensúlyt a reakció „végének” tartják.", why: "Dinamikus egyensúlyról van szó: mindkét irány folyamatosan zajlik, csak nettó változás nincs." },
        { mistake: "Az irreverzibilis jelölést (→) használják olyan reakcióra, amelyik vissza is fordulhat.", why: "A ⇌ a reverzibilis reakció jele; a → csak akkor indokolt, ha a termék eltávozik vagy a visszafelé menő reakció elhanyagolható." }
      ],
      summary: [
        "A reverzibilis reakció jele ⇌; a termékek is visszaalakulhatnak.",
        "Dinamikus egyensúly: v_előre = v_vissza, a koncentrációk állandók.",
        "Az egyensúlyi koncentrációk általában nem egyenlők.",
        "Ugyanahhoz az egyensúlyhoz mindkét oldalról eljuthatunk.",
        "A hőmérséklet megváltoztatja az egyensúlyi állandót, a katalizátor nem."
      ],
      selfCheck: [
        "Mi történik a két irány sebességével az egyensúly beállása közben?",
        "Miért nem egyenlőek az egyensúlyi koncentrációk?",
        "Hogyan bizonyítható, hogy az egyensúly dinamikus?",
        "Milyen jelölést használunk a reverzibilis reakcióra?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.6 Kémiai egyensúly", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reverzibilis reakció, egyensúlyi és kiindulási koncentráció." },
        { label: "Egyensély – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Dinamikus egyensúly fogalma." }
      ]
    },
    {
      id: "egyensuly-l2",
      title: "Az egyensúlyi állandó: Kc és Kp",
      minutes: 26,
      objectives: [
        "Felírni a Kc és Kp kifejezést egy adott egyenletre.",
        "Kiszámítani az egyensúlyi állandót megadott koncentrációkból vagy parciális nyomásokból.",
        "Értelmezni a K nagyságát és a fordított reakció állandóját."
      ],
      prerequisites: ["egyensuly-l1 – dinamikus egyensúly", "Gázok – parciális nyomás"],
      html: `
        <p>Az <b>egyensúlyi állandó</b> a reagensek és termékek egyensúlyi arányát jellemzi adott hőmérsékleten. Általános alakja a <b>tömeghatás törvénye</b>:</p>
        <div class="formula-block">a A + b B ⇌ c C + d D<br>K<sub>c</sub> = [C]<sup>c</sup>·[D]<sup>d</sup> / ([A]<sup>a</sup>·[B]<sup>b</sup>) &nbsp;&nbsp; K<sub>p</sub> = p(C)<sup>c</sup>·p(D)<sup>d</sup> / (p(A)<sup>a</sup>·p(B)<sup>b</sup>)</div>
        <div class="step-list">
          <div>1. A <b>termékek</b> koncentrációi a számlálóba, a <b>reagensek</b> a nevezőbe kerülnek.</div>
          <div>2. Minden koncentrációt az egyenletben lévő <b>együttható hatalmára</b> emelünk.</div>
          <div>3. A Kc-ben a koncentrációk [ ] mol/dm³-ben, a Kp-ben a <b>parciális nyomások</b> (p) kPa-ban vagy bar-ban szerepelnek.</div>
          <div>4. <b>Csak gázok és oldott anyagok</b> szerepelnek: a tiszta szilárd anyagok és folyadékok (pl. C(s), H₂O(l)) koncentrációja állandó, ezért 1-nek vesszük őket.</div>
          <div>5. A K értéke <b>csak a hőmérséklettől függ</b>: nem változik a kiindulási koncentrációk, a nyomás, a térfogat vagy a katalizátor hatására.</div>
          <div>6. Ha K ≫ 1, az egyensúly a termékek felé van; ha K ≪ 1, a reagensek dominálnak. A fordított reakció állandója 1/K.</div>
        </div>
        <h4>Kidolgozott példa – Kc számítása</h4>
        <div class="step-list">
          <div><b>Adatok:</b> N₂O₄(g) ⇌ 2 NO₂(g); [N₂O₄] = 0,0250 mol/dm³; [NO₂] = 0,200 mol/dm³.</div>
          <div><b>Összefüggés:</b> Kc = [NO₂]²/[N₂O₄].</div>
          <div><b>Átrendezés:</b> nincs szükség; a kifejezés közvetlenül értékelhető.</div>
          <div><b>Behelyettesítés:</b> Kc = (0,200)²/0,0250 = 0,0400/0,0250.</div>
          <div><b>Mértékegység-ellenőrzés:</b> (mol/dm³)²/(mol/dm³) = mol/dm³. ✔ (A Kc mértékegysége az együtthatóktól függ; sok tankönyv dimenzionálatlanként kezeli.)</div>
          <div><b>Kerekítés:</b> Kc = 1,60 mol/dm³.</div>
          <div><b>Értelmezés:</b> a Kc > 1 miatt a termék, a NO₂ van túlsúlyban; a barna színű gáz dominál a színtelen N₂O₄-tal szemben.</div>
        </div>
        <h4>Kidolgozott példa – Kp számítása parciális nyomásokból</h4>
        <div class="step-list">
          <div><b>Adatok:</b> 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g); p(SO₂) = 20,0 kPa; p(O₂) = 10,0 kPa; p(SO₃) = 50,0 kPa.</div>
          <div><b>Összefüggés:</b> Kp = p(SO₃)²/[p(SO₂)²·p(O₂)].</div>
          <div><b>Átrendezés:</b> a nyomásokat négyzetre emeljük az együtthatóknak megfelelően.</div>
          <div><b>Behelyettesítés:</b> Kp = 50,0²/(20,0²·10,0) = 2500/4000.</div>
          <div><b>Mértékegység-ellenőrzés:</b> kPa²/(kPa²·kPa) = kPa⁻¹. ✔</div>
          <div><b>Kerekítés:</b> Kp = 0,625 kPa⁻¹.</div>
          <div><b>Értelmezés:</b> a kénsavgyártás kontaktlépésében a Kp adott hőmérsékleten állandó; a nyomás növelése nem változtatja meg, de a reakció egyensúlyi összetételét igen (l. Le Chatelier-elv).</div>
        </div>
        <p><span class="badge badge-brand">EMELT</span> <b>Emelt szinten túl:</b> a Kp és Kc kapcsolata Kp = Kc·(R·T)<sup>Δn</sup>, ahol Δn = (gáztermékek együtthatóinak összege) − (gázreagenseké). A képlet akkor használható közvetlenül R = 8,314 J/(mol·K) értékkel, ha a koncentrációt mol/m³-ben, a nyomást Pa-ban mérjük; más egységekhez az R-t extrával kell átváltani. Például a N₂ + 3H₂ ⇌ 2NH₃ reakciónál Δn = 2 − 4 = −2, ezért a nyomás növelése a termékek felé tolja az egyensúlyt.</p>
        <div class="callout"><b>Gyakori hiba:</b> a szilárd anyagot beírják a Kc-be. Például a CaCO₃(s) ⇌ CaO(s) + CO₂(g) reakcióra Kc = [CO₂], nem [CaO]·[CO₂]/[CaCO₃], mert a két szilárd anyag „koncentrációja” az adott hőmérsékleten állandó.</div>
      `,
      commonMistakes: [
        { mistake: "Akoncentrációkat nem emelik az együttható hatalmára.", why: "A tömeghatás törvénye szerint minden együttható kitevőként szerepel: 2 NO₂ esetén [NO₂]²." },
        { mistake: "A szilárd reagenseket vagy a folyékony oldószert is beírják a Kc-be.", why: "A tiszta szilárd és folyadékfázis aktivitása 1, ezért nem jelenik meg a kifejezésben." },
        { mistake: "Azt gondolják, hogy a nyomás növelése megnöveli a Kp-t.", why: "A K csak hőmérsékletfüggő; a nyomás változtatása az összetételt tolja el úgy, hogy a K változatlan maradjon." }
      ],
      summary: [
        "Kc = [termékek]^együtthatók / [reagensek]^együtthatók; Kp ugyanez parciális nyomásokkal.",
        "Tiszta szilárd anyagok és folyadékok nem szerepelnek a kifejezésben.",
        "A K adott hőmérsékleten állandó, független a kiindulási mennyiségektől és a katalizátortól.",
        "K ≫ 1: termékek felé eltolódott egyensúly; fordított reakcióra K' = 1/K.",
        "Kp = Kc·(RT)^Δn, ha az egységek konzisztensek."
      ],
      selfCheck: [
        "Hogyan írjuk fel a Kc-t a 2 SO₂ + O₂ ⇌ 2 SO₃ reakcióra?",
        "Miért nem szerepel a CaCO₃(s) a CaCO₃ ⇌ CaO + CO₂ egyensúlyi állandójában?",
        "Mit jelent, ha K = 1,0·10⁻⁶?",
        "Milyen körülmény változtatja meg a K értékét?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.6 Kémiai egyensúly", path: "helyi forrás (2.0: nem mellékelt)", covers: "Egyensúlyi állandó felírása és számítása egyensúlyi koncentrációkból." },
        { label: "Egyensély – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kc és Kp definíciója, tömeghatás törvénye." },
        { label: "Egyensúlyi számítás – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kc és Kp számítási példái." }
      ]
    },
    {
      id: "egyensuly-l3",
      title: "Le Chatelier-elv – koncentráció, nyomás, hőmérséklet",
      minutes: 28,
      objectives: [
        "Alkalmazni a Le Chatelier-elvet koncentrációváltozásra.",
        "Megjósolni a nyomás és a térfogat hatását a gázelegyek egyensúlyára.",
        "A reakció ΔH előjele alapján eldönteni a hőmérséklet hatását."
      ],
      prerequisites: ["egyensuly-l2 – egyensúlyi állandó", "Termokémia – reakcióhő előjele", "Gázok – nyomás és térfogat"],
      html: `
        <p>A <b>Le Chatelier-elv</b> (kényszerhatás-elv): ha egy egyensúlyi rendszert kényszerítünk (koncentráció, nyomás, hőmérséklet megváltoztatásával), a rendszer olyan irányban tolódik el, amely a kényszer hatását <b>csökkenti</b>.</p>
        <div class="formula-block">Δn<sub>g</sub> = Σν(gáztermékek) − Σν(gázreagensek)<br>ln(K₂/K₁) = −(ΔH/R)·(1/T₂ − 1/T₁) &nbsp;&nbsp; R = 8,314 J/(mol·K)</div>
        <div class="step-list">
          <div><b>1. Koncentráció:</b> ha reagenst adunk hozzá, az egyensúly a termékek felé tolódik (a felesleget „elfogyasztja”); ha terméket adunk hozzá, a reagensek felé. A termék folyamatos eltávolítása (pl. NH₃ cseppfolyósítása) a hozamot növeli.</div>
          <div><b>2. Nyomás/térfogat (csak gázokra):</b> a nyomás növelése (térfogat csökkentése) a <b>kevesebb gázmólféle</b> oldalra tolja az egyensúlyt. Ha Δn<sub>g</sub> = 0, nincs eltolódás. A nyomás növelése nem változtatja meg a Kp-t, csak az összetételt.</div>
          <div><b>3. Hőmérséklet:</b> a hőmérséklet emelése az <b>endoterm</b> irányba tol (hőt „fogyaszt”), a csökkentés az exoterm irányba. Ez az egyetlen olyan tényező, amely <b>magát a K értékét is megváltoztatja</b>.</div>
          <div><b>4. Katalizátor:</b> nem tolja el az egyensúlyt, mert mindkét irányt egyformán gyorsítja; csak a beállási időt rövidíti.</div>
          <div><b>5. Közömbös gáz:</b> ha a térfogat állandó, a parciális nyomások nem változnak, nincs eltolódás. Ha a nyomás állandó, a térfogat nő, és a több gázmólféle oldal felé tolódik.</div>
        </div>
        <h4>Kidolgozott példa – Haber–Bosch egyensúlya</h4>
        <p>N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g), ΔH = −92,2 kJ/mol (exoterm), Δn<sub>g</sub> = 2 − 4 = −2.</p>
        <div class="step-list">
          <div><b>Adatok:</b> ΔH = −92,2 kJ/mol; 4 mol gázreagens → 2 mol gáztermék; a nyomás és a hőmérséklet változtatható.</div>
          <div><b>Összefüggés:</b> Le Chatelier-elv: a rendszer a kényszer hatását csökkentő irányba tolódik.</div>
          <div><b>Átrendezés:</b> külön vizsgáljuk a nyomás és a hőmérséklet hatását.</div>
          <div><b>Behelyettesítés (nyomás):</b> p növelése → a kevesebb gázmólféle oldal, tehát jobbra (NH₃ felé). p csökkentése → balra.</div>
          <div><b>Behelyettesítés (hőmérséklet):</b> T növelése → endoterm irány, tehát balra (NH₃ bomlékonnyá válik); T csökkentése → jobbra, de lassabb reakció.</div>
          <div><b>Mértékegység-ellenőrzés:</b> a ΔH kJ/mol-ban, a hőmérséklet K-ben értelmezendő. ✔</div>
          <div><b>Értelmezés:</b> a legnagyobb hozamot alacsony hőmérséklet és magas nyomás adná; a gyakorlatban 400–500 °C-on és 150–250 bar-on dolgoznak kompromisszumként, mert alacsony T-n a reakció túl lassú, magas p pedig költséges.</div>
        </div>
        <p><span class="badge badge-brand">EMELT</span> <b>Emelt szinten túl – van’t Hoff-egyenlet:</b> ln(K₂/K₁) = −(ΔH/R)·(1/T₂ − 1/T₁), R = 8,314 J/(mol·K). Egy exoterm reakciónál (ΔH &lt; 0) a hőmérséklet emelésére K csökken. Példa a fenti ammónia-reakcióra: T₁ = 298 K, T₂ = 673 K, ΔH = −92,2 kJ/mol → 1/T₂ − 1/T₁ = −0,00187 K⁻¹; −ΔH/R = 11090 K; ln(K₂/K₁) ≈ −20,7, tehát a K több mint kilenc nagyságrenddel csökken. A projektben rendelkezésre álló forrás nem egyértelműsíti a konkrét K-értékeket; a követelmény a tendencia értelmezését kéri.</p>
        <div class="callout"><b>Gyakori hiba:</b> „a nyomás növelése mindig a termékek felé tolja az egyensúlyt”. Csak akkor igaz, ha a termékoldalon kevesebb gázmól van. A H₂ + I₂ ⇌ 2HI reakciónál Δn = 0, így a nyomásnak nincs hatása az összetételre.</div>
        <div class="callout"><b>Kapcsolódás:</b> a hőmérséklet hatásának magyarázata a <a href="#/tananyag/termokemia">Termokémia</a> leckében tanult ΔH-előjelen alapul; a parciális nyomás fogalma a <a href="#/tananyag/gazok">Gázok</a> témakörből származik.</div>
      `,
      commonMistakes: [
        { mistake: "A nyomás hatását minden reakcióra ugyanúgy alkalmazzák.", why: "Csak akkor tolódik el az egyensúly, ha a gázmólok száma a két oldalon különbözik (Δn ≠ 0)." },
        { mistake: "A hőmérséklet emelését mindig a termékek felé való eltolódásnak tartják.", why: "A hőt úgy kezeljük, mint reagenst: emeléskor az endoterm irány (hőt fogyasztó) erősödik; exoterm reakciónál ez visszafelé van." },
        { mistake: "A katalizátortól nagyobb hozamot várnak.", why: "A katalizátor nem változtatja meg az egyensúlyi összetételt, csak gyorsítja annak beállását." }
      ],
      summary: [
        "Le Chatelier-elv: a rendszer a kényszer hatását csökkentő irányba tolódik.",
        "Reagens hozzáadása → termékek felé; termék eltávolítása → szintén termékek felé.",
        "Nyomásnövekedés → kevesebb gázmólféle oldalra; Δn = 0 esetén nincs hatás.",
        "Hőmérséklet-emelkedés → endoterm irány; ez változtatja meg a K értékét.",
        "A katalizátor nem tolja el az egyensúlyt."
      ],
      selfCheck: [
        "Mit mond ki a Le Chatelier-elv?",
        "Melyik irányba tolódik a N₂ + 3H₂ ⇌ 2NH₃ egyensúly a nyomás növekedésére?",
        "Mi történik egy exoterm reakció egyensúlyával hűtéskor?",
        "Miért nincs hatása a katalizátornak az egyensúlyi hozamra?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.6 Kémiai egyensúly", path: "helyi forrás (2.0: nem mellékelt)", covers: "Le Chatelier-elv: koncentráció, nyomás, hőmérséklet." },
        { label: "Egyensély – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kényszerhatások és ipari példák." },
        { label: "Termokémia – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "A hőmérsékleti hatás ΔH-alapú magyarázata." }
      ]
    },
    {
      id: "egyensuly-l4",
      title: "ICE-táblázat és egyensúlyi számítások",
      minutes: 30,
      objectives: [
        "Kitölteni az ICE-táblázatot kiindulási koncentrációkból.",
        "Kiszámítani az egyensúlyi koncentrációkat és a Kc-t.",
        "Kiszámítani az átalakulási százalékot (α)."
      ],
      prerequisites: ["egyensuly-l2 – Kc felírása", "Oldatok – c = n/V", "Anyagmennyiség – mólarányok"],
      html: `
        <p>Az <b>ICE-táblázat</b> (Initial – Change – Equilibrium, azaz kiindulási – változás – egyensúlyi) a számítások rendszerezésére szolgál. A „változás” sorba az egyenlet együtthatóiból származó <b>x</b>-ek kerülnek: reagenseknél −, termékeknél +.</p>
        <div class="formula-block">c<sub>egy</sub> = c<sub>ki</sub> + változás &nbsp;&nbsp; α = (reagált / kiindulási)·100%</div>
        <div class="step-list">
          <div>1. <b>I (Initial):</b> beírjuk a kiindulási koncentrációkat mol/dm³-ben. Ha a feladat anyagmennyiséget és térfogatot ad, először c = n/V-vel koncentrációt számolunk.</div>
          <div>2. <b>C (Change):</b> legyen x az egyik reagensre jutó koncentrációváltozás; a többit az együtthatókkal arányosítjuk (pl. N₂ + 3H₂ → 2NH₃: −x, −3x, +2x).</div>
          <div>3. <b>E (Equilibrium):</b> az I és C sorok összege: c<sub>egy</sub> = c<sub>ki</sub> + változás.</div>
          <div>4. Behelyettesítjük a Kc kifejezésébe, és megoldjuk x-re. Ha négyzetgyökös vagy másodfokú egyenlet adódik, azt oldjuk meg.</div>
          <div>5. Az <b>átalakulási százalék</b>: α = (reagált mennyiség / kiindulási mennyiség)·100%. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény emelt szintjén kifejezetten szerepel a kiindulási koncentráció, egyensúlyi koncentráció és átalakulási százalék kapcsolata.</div>
        </div>
        <h4>Kidolgozott példa 1 – ICE-táblázat</h4>
        <p>Egy 1,00 dm³-es edényben 0,100 mol N₂-t és 0,300 mol H₂-t helyezünk el. Egyensúlyban 0,0800 mol NH₃ van. Számoljuk a Kc-t és az N₂ átalakulási százalékát!</p>
        <div class="step-list">
          <div><b>Adatok:</b> V = 1,00 dm³ → c₀(N₂) = 0,100; c₀(H₂) = 0,300; c₀(NH₃) = 0; c<sub>egy</sub>(NH₃) = 0,0800 mol/dm³.</div>
          <div><b>Összefüggés:</b> N₂ + 3H₂ ⇌ 2NH₃; Kc = [NH₃]²/([N₂]·[H₂]³).</div>
          <div><b>Átrendezés (ICE):</b> 2x = 0,0800 → x = 0,0400; [N₂] = 0,100 − x; [H₂] = 0,300 − 3x.</div>
          <div><b>Behelyettesítés:</b> x = 0,0400; [N₂] = 0,0600; [H₂] = 0,300 − 0,120 = 0,180; [NH₃] = 0,0800. Kc = 0,0800²/(0,0600·0,180³) = 0,006400/(0,0600·0,005832) = 0,006400/0,0003499.</div>
          <div><b>Mértékegység-ellenőrzés:</b> (mol/dm³)²/[(mol/dm³)·(mol/dm³)³] = dm⁶/mol². ✔</div>
          <div><b>Kerekítés:</b> Kc ≈ 18,3 dm⁶/mol². α(N₂) = 0,0400/0,100·100% = 40,0%.</div>
          <div><b>Értelmezés:</b> a nitrogén 40%-a alakult át ammóniává; a Kc ≈ 18,3 azt mutatja, hogy a termékek felé eltolódott, de nem teljes az átalakulás.</div>
        </div>
        <h4>Kidolgozott példa 2 – másodfokú egyenlet</h4>
        <p>H₂(g) + I₂(g) ⇌ 2HI(g), Kc = 50,0. Kiindulási koncentrációk: [H₂]₀ = [I₂]₀ = 0,100 mol/dm³, [HI]₀ = 0. Mekkora a HI egyensúlyi koncentrációja?</p>
        <div class="step-list">
          <div><b>Adatok:</b> Kc = 50,0; c₀(H₂) = c₀(I₂) = 0,100; c₀(HI) = 0 mol/dm³.</div>
          <div><b>Összefüggés:</b> Kc = [HI]²/([H₂]·[I₂]).</div>
          <div><b>Átrendezés (ICE):</b> [H₂] = [I₂] = 0,100 − x; [HI] = 2x; tehát 50,0 = (2x)²/(0,100 − x)².</div>
          <div><b>Behelyettesítés:</b> négyzetgyököt véve: √50 = 7,071 = 2x/(0,100 − x); 2x = 0,7071 − 7,071x; 9,071x = 0,7071; x = 0,0779.</div>
          <div><b>Mértékegység-ellenőrzés:</b> minden koncentráció mol/dm³; a Kc itt dimenzionálatlan (Δn = 0). ✔</div>
          <div><b>Kerekítés:</b> [HI] = 2x = 0,156 mol/dm³; [H₂] = [I₂] = 0,0221 mol/dm³.</div>
          <div><b>Értelmezés:</b> ellenőrzés: 0,156²/0,0221² ≈ 50,0 ✔. A reakció a termékek felé tolódott, de nem teljes: a hidrogén mintegy 78%-a reagált.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a változás sorba ugyanakkora x-et írnak minden anyagnál. Az x-et mindig az együtthatókkal kell szorozni: 3H₂ fogyásakor −3x, 2NH₃ keletkezésekor +2x.</div>
        <div class="callout"><b>Kapcsolódás:</b> ha a feladat térfogatot és anyagmennyiséget ad meg, először az <a href="#/tananyag/oldatok">oldatok</a> c = n/V összefüggését használd; gázoknál a térfogatot az <a href="#/tananyag/gazok">ideális gáz törvényével</a> is meghatározhatod.</div>
      `,
      commonMistakes: [
        { mistake: "A változás sorban minden anyagnál ugyanakkora x szerepel.", why: "A változásokat az együtthatók arányában kell megadni: a H₂ háromszor, az NH₃ kétszer változik az N₂-hez képest." },
        { mistake: "A Kc-be a kiindulási koncentrációkat helyettesítik be.", why: "A Kc definíciója az egyensúlyi koncentrációkat használja; a kiindulási értékek csak az ICE-táblázathoz kellenek." },
        { mistake: "Az átalakulási százaléknál a termék mennyiségét osztják a reagensével.", why: "α = (reagált reagens / kiindulási reagens)·100%; a megfelelő együtthatókkal való átváltásra figyelni kell." }
      ],
      summary: [
        "Az ICE-táblázat sorként rendezi a kiindulási, változási és egyensúlyi koncentrációkat.",
        "A változásokat az együtthatókkal arányos x-ekkel írjuk: −x, −3x, +2x.",
        "Az egyensúlyi koncentrációkat a Kc kifejezésbe helyettesítjük, majd x-re oldjuk.",
        "α = (reagált / kiindulási)·100% az átalakulási százalék.",
        "Az eredményt mindig ellenőrizzük visszahelyettesítéssel a Kc-be."
      ],
      selfCheck: [
        "Mit jelent az I, C és E betű az ICE-táblázatban?",
        "Miért kell a változásokat együtthatókkal szorozni?",
        "Hogyan számoljuk az átalakulási százalékot?",
        "Hogyan ellenőrizzük a kapott egyensúlyi koncentrációkat?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.6 Kémiai egyensúly (emelt)", path: "helyi forrás (2.0: nem mellékelt)", covers: "ICE-táblázat, egyensúlyi koncentrációk, átalakulási százalék." },
        { label: "Egyensúlyi számítás – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kidolgozott ICE-példák." },
        { label: "Egyensúlyi folyamatok számítása – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vizsgaszerű Kc- és α-feladatok." }
      ]
    },
    {
      id: "egyensuly-l5",
      title: "Katalizátor és ipari egyensúlyi rendszerek",
      minutes: 24,
      objectives: [
        "Magyarázni, miért nem változtatja meg a katalizátor az egyensúlyi hozamot.",
        "Elemezni a Haber–Bosch-eljárás hőmérsékleti és nyomási kompromisszumát.",
        "Elemezni a kénsavgyártás kontaktlépésének körülményeit."
      ],
      prerequisites: ["egyensuly-l3 – Le Chatelier-elv", "Termokémia – aktiválási energia és katalizátor", "Oxigéncsoport – kénsavgyártás"],
      html: `
        <p>Az iparban az a cél, hogy <b>gyorsan</b> és <b>kedvező hozammal</b> állítsunk elő terméket. E kettő gyakran ellentmond egymásnak: a Le Chatelier-elv által kedvezett alacsony hőmérsékleten a reakció lassú, magas hőmérsékleten viszont a hozam csökken. A katalizátor oldja meg a sebesség problémáját anélkül, hogy a hozamot rontaná.</p>
        <div class="formula-block">Δn<sub>g</sub>(NH₃) = 2 − 4 = −2 &nbsp;&nbsp; Δn<sub>g</sub>(SO₃) = 2 − 3 = −1<br>v<sub>katalizátorral</sub> &gt; v<sub>katalizátor nélkül</sub>, de K változatlan</div>
        <div class="step-list">
          <div>1. <b>Katalizátor:</b> alacsonyabb aktiválási energiájú útvonalat nyit. Ugyanúgy gyorsítja az előre és a visszafelé menő reakciót, így az egyensúly <i>gyorsabban</i> áll be, de az egyensúlyi összetétel változatlan marad.</div>
          <div>2. <b>Haber–Bosch:</b> N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92,2 kJ/mol. Előnyös: alacsony T (exoterm), magas p (4 mol → 2 mol gáz), NH₃ eltávolítása. Valós körülmények: kb. 400–500 °C, 150–250 bar, vasalapú katalizátor promoterekkel (K₂O, Al₂O₃). A magas nyomás költséges és biztonsági kockázatot jelent.</div>
          <div>3. <b>Kontakteljárás (kénsavgyártás):</b> 2SO₂ + O₂ ⇌ 2SO₃, ΔH ≈ −198 kJ/mol, Δn<sub>g</sub> = −1. Előnyös: alacsony T, magas p, O₂-felesleg. Gyakorlatban 400–500 °C, kb. 1–2 bar (a nyomásnövelés nem elég gazdaságos), V₂O₅ katalizátor, többlépcsős konverzió és közbenső SO₃-eltávolítás.</div>
          <div>4. <b>Közös stratégiák:</b> feleslegben adott olcsó reagens, a termék folyamatos eltávolítása, katalizátor, hővisszanyerés (az exoterm hőt más lépésekhez hasznosítják).</div>
        </div>
        <h4>Kidolgozott példa – hozam és sebesség kompromisszuma</h4>
        <div class="step-list">
          <div><b>Adatok:</b> N₂ + 3H₂ ⇌ 2NH₃; ΔH = −92,2 kJ/mol; a megadott táblázat szerint K(298 K) = 6,0·10⁵, K(673 K) = 5,4·10⁻⁴.</div>
          <div><b>Összefüggés:</b> exoterm reakciónál a hőmérséklet emelésére a K csökken (van’t Hoff); a sebesség viszont nő (Arrhenius).</div>
          <div><b>Átrendezés:</b> összehasonlítjuk a két szempontot.</div>
          <div><b>Behelyettesítés:</b> 298 K-en K ≈ 6,0·10⁵ (nagy hozam), de a reakció rendkívül lassú; 673 K-en K ≈ 5,4·10⁻⁴ (kis hozam), viszont gyors a reakció.</div>
          <div><b>Mértékegység-ellenőrzés:</b> a K dimenzionálatlan arány; a hőmérséklet K-ben. ✔</div>
          <div><b>Kerekítés:</b> a K közel 10⁹-szeresére csökken 298 K-ről 673 K-re.</div>
          <div><b>Értelmezés:</b> a katalizátorral együtt választott 400–500 °C kompromisszum: elfogadható sebesség mellett a nyomás növelésével és az NH₃ kivonásával kompenzálják a K csökkenését.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> azt hinni, hogy „a katalizátor növeli a hozamot”. Egy adott idő alatt valóban több termék keletkezik, de az <i>egyensúlyi</i> hozam változatlan. A vizsgán ez a két fogalom szétválasztása gyakori kérdés.</div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény az ipari példákat (Haber–Bosch, kénsavgyártás) a kémiai egyensúly témakörben kifejezetten felsorolja. A kapcsolódó szervetlen kémiát a <a href="#/tananyag/nitrogen-csoport">nitrogéncsoport</a> és az <a href="#/tananyag/oxigencsoport">oxigéncsoport</a> leckék tárgyalják részletesen.</p>
      `,
      commonMistakes: [
        { mistake: "A katalizátort a hozam növelésére használják az egyensúlyban.", why: "A katalizátor csak a beállási időt rövidíti; az egyensúlyi koncentrációkat nem változtatja." },
        { mistake: "A Haber–Bosch-eljárásnál a magas hőmérsékletet a hozam növelésére választják.", why: "Az ammóniaképződés exoterm, így a magas T a hozamot csökkenti; a sebesség miatt alkalmazzák." },
        { mistake: "A kontakteljárásban nagy nyomást használnak a hozam miatt.", why: "Bár a magas nyomás kedvezne, a gazdaságosság miatt közelebbi nyomáson dolgoznak, és O₂-felesleggel, többlépcsős konverzióval növelik a hozamot." }
      ],
      summary: [
        "A katalizátor gyorsítja az egyensúly beállását, de nem változtatja meg az összetételt.",
        "Haber–Bosch: alacsony T és magas p kedvez, de kompromisszumot kell kötni.",
        "Kontakteljárás: 2SO₂ + O₂ ⇌ 2SO₃ exoterm, V₂O₅ katalizátor, O₂-felesleg.",
        "A termék eltávolítása mindkét eljárásban növeli a hozamot.",
        "Az exoterm reakció hőjét iparilag vissza szokták nyerni."
      ],
      selfCheck: [
        "Miért nem változtatja meg a katalizátor az egyensúlyt?",
        "Milyen hőmérséklet és nyomás kedvez a NH₃-képződésnek?",
        "Miért nem használnak rendkívül magas nyomást a kénsavgyártásban?",
        "Hogyan növelik a hozamot a termék eltávolításával?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.6 Kémiai egyensúly", path: "helyi forrás (2.0: nem mellékelt)", covers: "Katalizátor szerepe, ipari példák: Haber–Bosch, kénsavgyártás." },
        { label: "Egyensély – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ipari egyensúlyi rendszerek." },
        { label: "Reakciókinetika – SE, Csicsák Dora", path: "helyi forrás (2.0: nem mellékelt)", covers: "Katalizátor és hőmérséklet hatása a sebességre." }
      ]
    }
  ],
  examTips: [
    "A Kc-t mindig az egyensúlyi koncentrációkból számold; a kiindulási értékek csak az ICE-táblázatba kerülnek.",
    "Az együtthatók kitevők: 2HI esetén [HI]² szerepel, és a változás sor is +2x.",
    "Tiszta szilárd anyagok és a folyékony oldószer nem kerülnek a K kifejezésébe.",
    "A nyomás csak akkor tolja el az egyensúlyt, ha Δn(gáz) ≠ 0; a Kp maga nem változik.",
    "A hőmérséklet az egyetlen tényező, amely a K értékét megváltoztatja: exotermre csökkenti, endotermre növeli.",
    "A katalizátor nem változtat K-t és hozamot – ezt a vizsga gyakran kifejezetten kérdezi.",
    "Az átalakulási százaléknál a reagált mennyiséget a kiindulásihoz hasonlítsd, és figyelj az együtthatókra.",
    "Gázoknál a térfogat és a nyomás változásakor gondolj a parciális nyomásokra, ne csak az össznyomásra."
  ],
  keyTerms: [
    { term: "reverzibilis reakció", def: "Olyan reakció, amelyben a termékek is visszaalakulhatnak reagensekké; jele ⇌." },
    { term: "dinamikus egyensúly", def: "Olyan állapot, amelyben az előre és visszafelé menő reakció sebessége egyenlő, a koncentrációk állandók." },
    { term: "egyensúlyi koncentráció", def: "A reakció egyensúlyi állapotában mérhető, időben állandó koncentráció." },
    { term: "kiindulási koncentráció", def: "A reakció megkezdése előtt jelen lévő anyag koncentrációja." },
    { term: "egyensúlyi állandó (Kc)", def: "Az egyensúlyi koncentrációkból számolt arány, ahol a kitevők a sztöchiometriai együtthatók." },
    { term: "Kp", def: "Az egyensúlyi állandó parciális nyomásokkal kifejezett formája gázreakciókra." },
    { term: "parciális nyomás", def: "A gázelegy egyik komponensének a teljes nyomáshoz való hozzájárulása." },
    { term: "Le Chatelier-elv", def: "A kényszer hatására az egyensúly olyan irányba tolódik, amely a hatást csökkenti." },
    { term: "ICE-táblázat", def: "Kiindulási (I), változási (C) és egyensúlyi (E) koncentrációkat rendező táblázat." },
    { term: "átalakulási százalék (α)", def: "A reagált és a kiindulási anyagmennyiség hányadosa százalékban." },
    { term: "katalizátor", def: "A reakció sebességét az aktiválási energia csökkentésével növelő anyag, amely nem változtatja meg az egyensúlyt." },
    { term: "kényszerhatás", def: "Koncentráció, nyomás vagy hőmérséklet megváltoztatása, amelyre az egyensúly reagál." },
    { term: "Haber–Bosch-eljárás", def: "Ammónia ipari előállítása N₂ + 3H₂ ⇌ 2NH₃ reakcióval, magas nyomáson, vas katalizátorral." },
    { term: "kontakteljárás", def: "Kénsavgyártási eljárás, amelyben SO₂ + O₂ ⇌ SO₃ egyensúlyát V₂O₅ katalizálja." }
  ],
  flashcards: [
    { id: "ege-01", q: "Mi jellemzi a dinamikus egyensúlyt?", a: "v_előre = v_vissza, a koncentrációk állandók, de a reakciók folynak." },
    { id: "ege-02", q: "Melyik reakció jele a reverzibilitás?", a: "A ⇌ (kétirányú nyíl)." },
    { id: "ege-03", q: "Hogyan írjuk fel a Kc-t az aA + bB ⇌ cC + dD reakcióra?", a: "Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)." },
    { id: "ege-04", q: "Mely anyagok nem szerepelnek a Kc-ben?", a: "A tiszta szilárd anyagok és a folyékony oldószer (aktivitásuk 1)." },
    { id: "ege-05", q: "Mit jelent, ha K ≫ 1?", a: "Az egyensúly a termékek felé tolódott, a hozam nagy." },
    { id: "ege-06", q: "Melyik tényező változtatja meg a K értékét?", a: "Csak a hőmérséklet." },
    { id: "ege-07", q: "Mit mond ki a Le Chatelier-elv?", a: "A rendszer a rá ható kényszer hatását csökkentő irányba tolódik el." },
    { id: "ege-08", q: "Melyik irányba tolódik az egyensúly a nyomás növekedésére?", a: "A kevesebb gázmólféle oldalra; ha Δn = 0, nem tolódik." },
    { id: "ege-09", q: "Hogyan hat a hőmérséklet emelése egy exoterm reakcióra?", a: "A reagensek felé tolja az egyensúlyt, és csökkenti a K-t." },
    { id: "ege-10", q: "Mit változtat meg a katalizátor?", a: "Csak a sebességet: gyorsítja az egyensúly beállását, de nem változtat összetételt." },
    { id: "ege-11", q: "Mit jelent az ICE-táblázatban a C sor?", a: "A koncentrációk változása az együtthatókkal arányos x-ekkel." },
    { id: "ege-12", q: "Hogyan számoljuk az átalakulási százalékot?", a: "α = (reagált mennyiség / kiindulási mennyiség)·100%." },
    { id: "ege-13", q: "Mi a Haber–Bosch-reakció?", a: "N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92,2 kJ/mol." },
    { id: "ege-14", q: "Mekkora a Δn a 2SO₂ + O₂ ⇌ 2SO₃ reakcióban?", a: "2 − 3 = −1." },
    { id: "ege-15", q: "Miért használnak V₂O₅-öt a kénsavgyártásban?", a: "Katalizátorként gyorsítja a SO₂ → SO₃ átalakulást anélkül, hogy a hozamot változtatná." },
    { id: "ege-16", q: "Hogyan növelhető a NH₃ hozama a reaktoron kívül?", a: "Az ammónia folyamatos eltávolításával (cseppfolyósítással)." }
  ],
  experiments: [
    {
      id: "ege-exp1",
      title: "N₂O₄ ⇌ 2NO₂ egyensúly hőmérsékleti eltolódása",
      goal: "A Le Chatelier-elv szemléltetése hőmérsékletváltoztatással, a NO₂ barna színének megfigyelésével.",
      tools: "Két lezárt üvegcső vagy ampulla N₂O₄/NO₂ gázeleggyel (tanár által előkészítve), két főzőpohár, jégkocka, meleg víz (60–70 °C), védőszemüveg, kesztyű.",
      steps: [
        "Az egyik lezárt csövet jégkockás vízbe, a másikat meleg vízbe helyezzük.",
        "Néhány perc után összehasonlítjuk a két cső színét egy harmadik, szobahőmérsékletű mintával.",
        "Megfigyeljük, hogy a melegített cső sötétebb barna, a hűtött halványabb vagy színtelen.",
        "Le Chatelier-elvvel értelmezzük: a disszociáció endoterm, így a melegítés a NO₂ felé tolja az egyensúlyt."
      ],
      observation: "Melegítésre a barna szín erősödik (több NO₂), hűtésre halványodik (több színtelen N₂O₄).",
      explanation: "N₂O₄(g) ⇌ 2NO₂(g), ΔH > 0 (a disszociáció endoterm). A hő hozzáadása a hőt fogyasztó irányba, tehát jobbra tolja az egyensúlyt; hűtésre balra tolódik. A K értéke melegítéssel nő.",
      equation: "N₂O₄(g) ⇌ 2NO₂(g); Kc = [NO₂]²/[N₂O₄]",
      variables: "Független: a hőmérséklet; függő: a szín intenzitása (a NO₂ koncentrációja); kontrollált: a csövek térfogata, a gáz mennyisége.",
      control: "Egy harmadik, szobahőmérsékleten tartott lezárt cső a kiindulási szín összehasonlítására.",
      level: "bemutato",
      reqLink: "4.6 Kémiai egyensúly – Le Chatelier-elv, hőmérséklet",
      safety: "Bemutató – otthon nem végezhető! A NO₂ mérgező gáz, a csöveket csak tanár felügyeletével, lezárva, elszívó alatt szabad használni. Otthoni kivitelezése tilos.",
      video: { search: "NO2 N2O4 egyensúly hőmérséklet kísérlet" }
    },
    {
      id: "ege-exp2",
      title: "Vas(III)-tiocianát egyensúly koncentrációváltoztatással",
      goal: "A koncentráció hatásának szemléltetése egy színes komplexegyensúlyon.",
      tools: "Híg FeCl₃-oldat, híg KSCN-oldat, desztillált víz, kémcsövek, cseppentő, védőszemüveg.",
      steps: [
        "Kémcsőbe kevés híg FeCl₃ és KSCN oldatot keverünk; véresvörös szín jelenik meg.",
        "Az oldatot két részre osztjuk: az egyikhez FeCl₃-oldatot, a másikhoz KSCN-oldatot adunk cseppenként.",
        "Egy harmadik mintához desztillált vizet adunk (hígítás).",
        "Megfigyeljük a színintenzitás változását, és Le Chatelier-elvvel magyarázzuk."
      ],
      observation: "Mind Fe³⁺, mind SCN⁻ hozzáadásakor erősödik a véresvörös szín; hígításkor halványodik.",
      explanation: "Fe³⁺ + SCN⁻ ⇌ [FeSCN]²⁺. Bármelyik reagens hozzáadása a termék felé tolja az egyensúlyt. Hígításkor a három anyag koncentrációja is csökken, de a Qc = [FeSCN]²⁺/([Fe³⁺][SCN⁻]) megnő, mert a nevező kétszeres hatványon csökken, így az egyensúly balra tolódik.",
      equation: "Fe³⁺(aq) + SCN⁻(aq) ⇌ [FeSCN]²⁺(aq)",
      variables: "Független: a hozzáadott Fe³⁺/SCN⁻ mennyisége; függő: a színintenzitás; kontrollált: a kiindulási oldatok térfogata és koncentrációja.",
      control: "A harmadik kémcső, amelyhez csak vizet adunk.",
      level: "labor",
      reqLink: "4.6 Kémiai egyensúly – koncentrációhatás",
      safety: "Védőszemüveg kötelező; a vas(III)-klorid és a tiocianát oldat csak tanár felügyeletével használható, bőrre ne kerüljön.",
      video: { search: "vas tiocianát egyensúly koncentráció kísérlet" }
    }
  ],
  practice: [
    {
      id: "ege-p1", type: "mcq",
      q: "Hogyan írjuk fel a Kc-t a 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) reakcióra?",
      options: [
        "Kc = [SO₂]²·[O₂]/[SO₃]²",
        "Kc = [SO₃]²/([SO₂]²·[O₂])",
        "Kc = [SO₃]/([SO₂]·[O₂])",
        "Kc = [SO₂]·[O₂]/[SO₃]"
      ],
      correct: 1,
      explain: "A termékek a számlálóba, a reagensek a nevezőbe kerülnek, mindegyik az együttható hatalmával: [SO₃]² és [SO₂]²·[O₂].",
      retry: "Melyik oldalon van a SO₃, és mekkora a kitevő?"
    },
    {
      id: "ege-p2", type: "numeric",
      q: "N₂O₄(g) ⇌ 2NO₂(g) egyensúlyban [N₂O₄] = 0,0500 mol/dm³ és [NO₂] = 0,200 mol/dm³. Mekkora a Kc (mol/dm³)?",
      answer: 0.800, unit: "mol/dm³", tolerance: 0.01,
      steps: [
        "1. Adatok: [N₂O₄] = 0,0500 mol/dm³; [NO₂] = 0,200 mol/dm³.",
        "2. Összefüggés: Kc = [NO₂]²/[N₂O₄].",
        "3. Átrendezés: nincs szükség átrendezésre, a kifejezés kiszámolható.",
        "4. Behelyettesítés: Kc = 0,200²/0,0500 = 0,0400/0,0500.",
        "5. Mértékegység-ellenőrzés: (mol/dm³)²/(mol/dm³) = mol/dm³. ✔",
        "6. Kerekítés: Kc = 0,800 mol/dm³.",
        "7. Értelmezés: Kc < 1, tehát a N₂O₄ van kissé túlsúlyban ezen a hőmérsékleten."
      ],
      explain: "A [NO₂]-t négyzetre kell emelni a 2-es együttható miatt.",
      retry: "Elfelejtetted négyzetre emelni a NO₂ koncentrációját?"
    },
    {
      id: "ege-p3", type: "numeric",
      q: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g). Egy 1,00 dm³-edényben c₀(N₂) = 0,100 és c₀(H₂) = 0,300 mol/dm³. Egyensúlyban c(NH₃) = 0,0800 mol/dm³. Mekkora a Kc (dm⁶/mol²)?",
      answer: 18.3, unit: "dm⁶/mol²", tolerance: 0.4,
      steps: [
        "1. Adatok: c₀(N₂) = 0,100; c₀(H₂) = 0,300; c₀(NH₃) = 0; cegy(NH₃) = 0,0800 mol/dm³.",
        "2. Összefüggés: Kc = [NH₃]²/([N₂]·[H₂]³).",
        "3. Átrendezés (ICE): 2x = 0,0800 → x = 0,0400; [N₂] = 0,100 − x; [H₂] = 0,300 − 3x.",
        "4. Behelyettesítés: x = 0,0400; [N₂] = 0,0600; [H₂] = 0,180; Kc = 0,0800²/(0,0600·0,180³) = 0,006400/0,0003499.",
        "5. Mértékegység-ellenőrzés: (mol/dm³)²/[(mol/dm³)·(mol/dm³)³] = dm⁶/mol². ✔",
        "6. Kerekítés: Kc ≈ 18,3 dm⁶/mol².",
        "7. Értelmezés: a termékek felé tolódott egyensúly; α(N₂) = 0,0400/0,100 = 40,0%."
      ],
      explain: "A H₂ fogyása háromszorosa az N₂-é, ezért 0,300 − 3·0,0400 = 0,180 mol/dm³.",
      retry: "Figyeld a H₂ együtthatóját: 3x, nem x."
    },
    {
      id: "ege-p4", type: "numeric",
      q: "H₂(g) + I₂(g) ⇌ 2HI(g), Kc = 50,0. Kiinduláskor [H₂] = [I₂] = 0,100 mol/dm³, [HI] = 0. Mekkora a HI egyensúlyi koncentrációja?",
      answer: 0.156, unit: "mol/dm³", tolerance: 0.003,
      steps: [
        "1. Adatok: Kc = 50,0; c₀(H₂) = c₀(I₂) = 0,100; c₀(HI) = 0 mol/dm³.",
        "2. Összefüggés: Kc = [HI]²/([H₂]·[I₂]).",
        "3. Átrendezés (ICE): [H₂] = [I₂] = 0,100 − x; [HI] = 2x; 50,0 = (2x)²/(0,100 − x)².",
        "4. Behelyettesítés: √50 = 7,071 = 2x/(0,100 − x) → 2x = 0,7071 − 7,071x → 9,071x = 0,7071 → x = 0,0779.",
        "5. Mértékegység-ellenőrzés: minden koncentráció mol/dm³-ben, Δn = 0, a Kc dimenzionálatlan. ✔",
        "6. Kerekítés: [HI] = 2x = 0,156 mol/dm³.",
        "7. Értelmezés: ellenőrzés: 0,156²/0,0221² ≈ 50 ✔; a hidrogén kb. 78%-a alakult át."
      ],
      explain: "Mivel a kitevők azonosak, négyzetgyököt vonhatunk; így lineáris egyenletet kapunk.",
      retry: "Próbáld meg a (2x)/(0,100−x) hányadosból négyzetgyököt vonni!"
    },
    {
      id: "ege-p5", type: "numeric",
      q: "2SO₂(g) + O₂(g) ⇌ 2SO₃(g) egyensúlyban p(SO₂) = 20,0 kPa, p(O₂) = 10,0 kPa, p(SO₃) = 50,0 kPa. Mekkora a Kp (kPa⁻¹)?",
      answer: 0.625, unit: "kPa⁻¹", tolerance: 0.01,
      steps: [
        "1. Adatok: p(SO₂) = 20,0 kPa; p(O₂) = 10,0 kPa; p(SO₃) = 50,0 kPa.",
        "2. Összefüggés: Kp = p(SO₃)²/[p(SO₂)²·p(O₂)].",
        "3. Átrendezés: a nyomásokat az együtthatóknak megfelelően emeljük hatványra.",
        "4. Behelyettesítés: Kp = 50,0²/(20,0²·10,0) = 2500/4000.",
        "5. Mértékegység-ellenőrzés: kPa²/(kPa²·kPa) = kPa⁻¹. ✔",
        "6. Kerekítés: Kp = 0,625 kPa⁻¹.",
        "7. Értelmezés: a Kp adott hőmérsékleten állandó; a nyomás növelése nem változtatja meg, csak az összetételt."
      ],
      explain: "Ügyelj arra, hogy a SO₂ nyomását is négyzetre kell emelni.",
      retry: "Melyik nyomásokat kell négyzetre emelni?"
    },
    {
      id: "ege-p6", type: "numeric",
      q: "Egy 10,0 dm³-es edénybe 4,90 dm³ N₂-t és 14,7 dm³ H₂-t teszünk 25 °C-on (Vₘ = 24,5 dm³/mol). Az egyensúlyban a nitrogén 50,0%-a alakult át ammóniává a N₂ + 3H₂ ⇌ 2NH₃ reakcióban. Mekkora a Kc (dm⁶/mol²)?",
      answer: 1480, unit: "dm⁶/mol²", tolerance: 30,
      steps: [
        "1. Adatok: V(edény) = 10,0 dm³; V(N₂) = 4,90 dm³; V(H₂) = 14,7 dm³; Vₘ = 24,5 dm³/mol; α(N₂) = 50,0%.",
        "2. Összefüggések: n = V/Vₘ; c₀ = n/V(edény); Kc = [NH₃]²/([N₂]·[H₂]³).",
        "3. Átrendezés: n(N₂) = 4,90/24,5 = 0,200 mol; n(H₂) = 14,7/24,5 = 0,600 mol; c₀(N₂) = 0,0200; c₀(H₂) = 0,0600 mol/dm³. α = 50% → x = 0,5·0,0200 = 0,0100; [N₂] = 0,0100; [H₂] = 0,0600 − 3·0,0100 = 0,0300; [NH₃] = 2x = 0,0200.",
        "4. Behelyettesítés: Kc = 0,0200²/(0,0100·0,0300³) = 0,000400/(0,0100·0,0000270) = 0,000400/0,000000270.",
        "5. Mértékegység-ellenőrzés: dm³/(dm³/mol) = mol; mol/dm³ koncentrációk; Kc egysége dm⁶/mol². ✔",
        "6. Kerekítés: Kc ≈ 1,48·10³ dm⁶/mol² = 1480 dm⁶/mol².",
        "7. Értelmezés: a feladat a gáztörvény, az anyagmennyiség, az átalakulási százalék és az egyensúlyi állandó ismeretét kapcsolja össze."
      ],
      explain: "Először térfogatból számolj anyagmennyiséget, majd az edény térfogatával koncentrációt; az ICE után következik a Kc.",
      retry: "A 24,5 dm³/mol és a 10,0 dm³ különböző szerepű – melyiket használod az n-hez?"
    },
    {
      id: "ege-p7", type: "numeric",
      q: "Egy reakcióban a kiindulási koncentráció 0,200 mol/dm³, az egyensúlyi 0,160 mol/dm³. Mekkora az átalakulási százalék?",
      answer: 20.0, unit: "%", tolerance: 0.5,
      steps: [
        "1. Adatok: c₀ = 0,200 mol/dm³; cegy = 0,160 mol/dm³.",
        "2. Összefüggés: α = (reagált mennyiség / kiindulási mennyiség)·100%.",
        "3. Átrendezés: reagált = c₀ − cegy.",
        "4. Behelyettesítés: reagált = 0,200 − 0,160 = 0,0400 mol/dm³; α = 0,0400/0,200·100%.",
        "5. Mértékegység-ellenőrzés: (mol/dm³)/(mol/dm³) = dimenzionálatlan, százalékban kifejezve. ✔",
        "6. Kerekítés: α = 20,0%.",
        "7. Értelmezés: a kiindulási anyag ötöde reagált, egyensúlyban a reagensek vannak túlsúlyban."
      ],
      explain: "A reagált mennyiség a kiindulási és egyensúlyi koncentráció különbsége.",
      retry: "Mekkora a koncentrációcsökkenés?"
    },
    {
      id: "ege-p8", type: "text",
      q: "A táblázat az N₂ + 3H₂ ⇌ 2NH₃ reakció egyensúlyi állandóját mutatja különböző hőmérsékleteken (a táblázat adatai). Exoterm vagy endoterm a reakció? Melyik hőmérsékleten lenne legnagyobb a hozam, és miért nem ott dolgoznak az iparban?",
      qHtml: `<table border="1" cellpadding="6" cellspacing="0"><thead><tr><th>T (K)</th><th>Egyensúlyi állandó (K)</th><th>Megjegyzés</th></tr></thead><tbody><tr><td>298</td><td>6,0·10⁵</td><td>szobahőmérséklet</td></tr><tr><td>673</td><td>5,4·10⁻⁴</td><td>kb. 400 °C</td></tr><tr><td>773</td><td>6,4·10⁻⁵</td><td>kb. 500 °C</td></tr></tbody></table><p>A hőmérséklet növekedésével a K több nagyságrenddel csökken.</p>`,
      answer: "A reakció exoterm, mert a hőmérséklet emelésére a K csökken (Le Chatelier: a hőt termelő irány háttérbe szorul; van't Hoff: ΔH < 0). A legnagyobb hozam 298 K-en lenne, ahol K a legnagyobb. Az iparban mégis 400–500 °C-on dolgoznak, mert alacsony hőmérsékleten a reakció sebessége rendkívül kicsi (nagy az aktiválási energia); a katalizátor és a magas nyomás, valamint az NH₃ folyamatos eltávolítása kompenzálja a kisebb K-t.",
      keywords: ["exoterm", "298", "csökken", "sebesség", "katalizátor"],
      accept: ["exoterm reakció", "alacsony hőmérsékleten nagyobb a hozam"],
      explain: "A K hőmérsékletfüggése elárulja a reakció hőjellegét; az iparban a hozam és a sebesség kompromisszumot köt.",
      retry: "Ha melegítésre kevesebb termék lesz, akkor a termék keletkezése hőt ad le vagy vesz fel?"
    },
    {
      id: "ege-p9", type: "text",
      q: "Az alábbi táblázat egy N₂ + 3H₂ ⇌ 2NH₃ egyensúlyra mutat koncentrációkat. Melyik irányba tolódik az egyensúly a N₂ hozzáadása után, és hogyan változnak a koncentrációk az új egyensúlyban? Indokold a Qc és Kc összehasonlításával!",
      qHtml: `<table border="1" cellpadding="6" cellspacing="0"><thead><tr><th>Állapot</th><th>[N₂] (mol/dm³)</th><th>[H₂] (mol/dm³)</th><th>[NH₃] (mol/dm³)</th></tr></thead><tbody><tr><td>Egyensúly I.</td><td>0,100</td><td>0,300</td><td>0,0800</td></tr><tr><td>Közvetlenül N₂ hozzáadása után</td><td>0,150</td><td>0,300</td><td>0,0800</td></tr><tr><td>Új egyensúly</td><td>0,150 − x</td><td>0,300 − 3x</td><td>0,0800 + 2x</td></tr></tbody></table><p>Az egyensúly I. állandója Kc = 18,3 dm⁶/mol².</p>`,
      answer: "A hozzáadás pillanatában Qc = 0,0800²/(0,150·0,300³) = 0,006400/(0,150·0,0270) = 0,006400/0,00405 ≈ 1,58, ami kisebb, mint a Kc = 18,3. Ezért a reakció a termékek (jobb) felé tolódik: a H₂ koncentrációja csökken (0,300 − 3x), az NH₃-é nő (0,0800 + 2x), az N₂-é a hozzáadott értékből kissé csökken (0,150 − x), de még mindig nagyobb, mint az eredeti 0,100. Az új egyensúlyban ismét Qc = Kc = 18,3.",
      keywords: ["Qc", "1,58", "kisebb", "jobbra", "NH₃ nő"],
      accept: ["a termékek felé tolódik", "Q < K"],
      explain: "Ha Qc < Kc, a rendszer terméket képez; ha Qc > Kc, visszafelé reagál. A Kc maga nem változott meg.",
      retry: "Számold ki a Pillanatnyi Qc-t, és hasonlítsd a Kc = 18,3-hoz!"
    },
    {
      id: "ege-p10", type: "text",
      q: "Egy lezárt kémcsőben N₂O₄ ⇌ 2NO₂ egyensúly van. A csövet meleg vízbe teszik, mire a barna szín erősödik. Magyarázd meg a megfigyelést, és jósold meg, mi történik jégfürdőben!",
      answer: "A NO₂ barna, a N₂O₄ színtelen. A melegítésre a szín erősödik, tehát több NO₂ keletkezik: az egyensúly jobbra, a disszociáció irányába tolódott. Mivel a hő hozzáadása ezt az irányt kedvezősíti, a disszociáció endoterm (ΔH > 0), és a K melegítéssel nő. Jégfürdőben az egyensúly balra tolódik, a barna szín halványodik (a színtelen N₂O₄ dominál), a K csökken.",
      keywords: ["endoterm", "NO₂ barna", "melegítés jobbra", "jég balra"],
      accept: ["szín halványodik", "N₂O₄ felé tolódik"],
      explain: "A színintenzitás a NO₂ koncentrációját tükrözi; a Le Chatelier-elv alapján a hőt fogyasztó irány erősödik melegítéskor.",
      retry: "Melyik anyag barna, és melyik irány fogyaszt hőt?"
    },
    {
      id: "ege-p11", type: "mcq",
      q: "Mi történik a H₂(g) + I₂(g) ⇌ 2HI(g) egyensúllyal, ha megnöveljük a nyomást (a térfogat csökkentésével)?",
      options: ["A HI felé tolódik", "A H₂ és I₂ felé tolódik", "Nem tolódik el az egyensúly", "A Kp megnő"],
      correct: 2,
      explain: "A gázmólok száma mindkét oldalon 2 (Δn = 0), ezért a nyomás változása nem tolja el az egyensúlyt, és a Kp is változatlan marad.",
      retry: "Számold meg a gázmólokat a két oldalon!"
    },
    {
      id: "ege-p12", type: "text",
      q: "Miért nem növeli a katalizátor az egyensúlyi hozamot, mégis miért használnak katalizátort az iparban? Magyarázd az energiadiagram és a sebesség szemszögéből!",
      answer: "A katalizátor alacsonyabb energiájú reakcióútvonalat nyit, így csökkenti az aktiválási energiát mind az előre, mind a visszafelé menő reakcióra. Ezért mindkét irány sebessége megnő, az egyensúly gyorsabban áll be, de a reagensek és termékek energiaszintje (és így a ΔH, valamint a K) változatlan. Az iparban azért használnak katalizátort, mert adott idő alatt több terméket lehet előállítani, illetve alacsonyabb hőmérsékleten is elfogadható sebesség érhető el – ez energiát takarít meg és növeli a gazdaságosságot anélkül, hogy a hozamot rontaná.",
      keywords: ["aktiválási energia", "mindkét irány", "gyorsabban", "K változatlan"],
      accept: ["sebességet növeli", "nem változtat hozamot"],
      explain: "A katalizátor csak az átmeneti állapot energiáját változtatja meg, nem a reagensekét és a termékekét.",
      retry: "Nézd meg az energiadiagramot: melyik szint mozdul el?"
    }
  ],
  pretest: [
    {
      id: "ege-pre1", type: "mcq",
      q: "Mi igaz a dinamikus egyensúlyra?",
      options: ["A reakció leállt", "A koncentrációk egyenlőek", "A két irány sebessége egyenlő", "A katalizátor megnöveli a hozamot"],
      correct: 2,
      explain: "Dinamikus egyensúlyban v_előre = v_vissza, ezért a koncentrációk állandósulnak, de a reakció folyamatosan zajlik.",
      retry: "Melyik két dolog lehet egyenlő egyensúlyban?"
    },
    {
      id: "ege-pre2", type: "text",
      q: "Hogyan írjuk fel az egyensúlyi állandót a CO + 2H₂ ⇌ CH₃OH reakcióra?",
      answer: "Kc = [CH₃OH]/([CO]·[H₂]²). A termék a számlálóba kerül, a H₂ négyzetre emelendő a 2-es együttható miatt.",
      keywords: ["CH3OH", "CO", "H2²", "számláló"],
      explain: "A kitevők a sztöchiometriai együtthatók.",
      retry: "Melyik anyagot kell négyzetre emelni?"
    },
    {
      id: "ege-pre3", type: "mcq",
      q: "Mi történik egy exoterm reakció egyensúlyával a hőmérséklet emelésekor?",
      options: ["A termékek felé tolódik", "A reagensek felé tolódik", "Nem történik változás", "A K megnő"],
      correct: 1,
      explain: "A hőt úgy tekintjük, mint terméket: emeléskor a hőt fogyasztó (endoterm, visszafelé) irány erősödik, a K csökken.",
      retry: "Melyik irány „fogyasztja el” a hozzáadott hőt?"
    },
    {
      id: "ege-pre4", type: "numeric",
      q: "N₂O₄ ⇌ 2NO₂ egyensúlyban [N₂O₄] = 0,100 mol/dm³, [NO₂] = 0,200 mol/dm³. Mekkora a Kc?",
      answer: 0.400, unit: "mol/dm³", tolerance: 0.01,
      steps: [
        "1. Adatok: [N₂O₄] = 0,100 mol/dm³; [NO₂] = 0,200 mol/dm³.",
        "2. Összefüggés: Kc = [NO₂]²/[N₂O₄].",
        "3. Átrendezés: nincs szükség átrendezésre.",
        "4. Behelyettesítés: Kc = 0,200²/0,100 = 0,0400/0,100.",
        "5. Mértékegység-ellenőrzés: (mol/dm³)²/(mol/dm³) = mol/dm³. ✔",
        "6. Kerekítés: 0,400 mol/dm³.",
        "7. Értelmezés: Kc < 1, a reagens van túlsúlyban."
      ],
      explain: "A [NO₂] négyzetre emelendő.",
      retry: "0,200² = 0,0400 – oszd el 0,100-zal."
    },
    {
      id: "ege-pre5", type: "mcq",
      q: "Melyik tényező NEM változtatja meg az egyensúlyi állandó értékét?",
      options: ["A hőmérséklet", "A katalizátor", "Mindkettő", "Egyik sem"],
      correct: 1,
      explain: "A K csak a hőmérséklettől függ; a katalizátor csupán a beállási időt rövidíti.",
      retry: "Melyik tényező emeli meg a reakció sebességét az energiagát csökkentésével?"
    }
  ],
  recall: [
    { id: "ege-r1", lessonId: "egyensuly-l1", q: "Mikor áll be dinamikus egyensúly?", a: "Amikor v_előre = v_vissza", accept: ["sebességek egyenlők", "v1=v2"] },
    { id: "ege-r2", lessonId: "egyensuly-l2", q: "Hogyan írjuk fel a Kc-t?", a: "[termékek]^együtthatók / [reagensek]^együtthatók", accept: ["termékek/reagensek", "Kc=[C]c[D]d/[A]a[B]b"] },
    { id: "ege-r3", lessonId: "egyensuly-l2", q: "Mely anyagok hiányoznak a Kc-ból?", a: "A tiszta szilárd anyagok és a folyadékok", accept: ["szilárd", "folyadék", "tiszta anyagok"] },
    { id: "ege-r4", lessonId: "egyensuly-l3", q: "Melyik irányba tolódik az egyensúly nyomásnövekedéskor?", a: "A kevesebb gázmólféle oldalra", accept: ["kevesebb mol", "kisebb térfogat oldalra"] },
    { id: "ege-r5", lessonId: "egyensuly-l3", q: "Mi történik exoterm reakció K-jával hűtéskor?", a: "A K megnő", accept: ["nő", "nagyobb"] },
    { id: "ege-r6", lessonId: "egyensuly-l4", q: "Mit jelent az α átalakulási százalék?", a: "A reagált és kiindulási mennyiség aránya százalékban", accept: ["reagált/kiindulási", "átalakult százalék"] },
    { id: "ege-r7", lessonId: "egyensuly-l4", q: "Milyen változás kerül az ICE-táblázat C sorába a 2NH₃-ra?", a: "+2x", accept: ["2x", "plusz 2x"] },
    { id: "ege-r8", lessonId: "egyensuly-l5", q: "Miért nem változtatja meg a katalizátor az egyensúlyt?", a: "Mert mindkét irányt egyformán gyorsítja", accept: ["mindkét irány", "csak sebesség", "Ea csökken"] }
  ]
};
