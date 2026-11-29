/* Források: 2024-es emelt szintű követelmény – 4.2 Gázok (helyi forrás (2.0: nem mellékelt), 3533–3566. sor);
   VI_Szamolas_Gazok_ELTE_Varga Imre.pdf; VI_Gázok_gáztörvények_2_ELTE_Szalai István_pdf.pdf;
   V_Koncentrációszámítás_ELTE_Szalai István.pdf; VII_Szamolas_Keverékek_ELTE_Bánóczi Zoltán.pdf;
   helyi forrás (2.0: nem mellékelt). */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["gazok"] = {
  intro: "A gázok az egyetlen olyan halmazállapot, amelynek térfogatát egyetlen képlettel, az pV = nRT egyenlettel leírhatjuk. Emiatt a gázok számításai a leggyorsabban megoldható feladatok – ha tudod, melyik állapotjelzőt melyik egységben kell behelyettesíteni. Itt az anyagmennyiség (<a href=\"#/tananyag/anyagmennyiseg\">anyagmennyiség</a>) fogalmát használjuk tovább: a gáztörvények lényegében az n és a V közötti hidat jelentik.",
  meta: {
    level: "emelt",
    estimatedMinutes: 150,
    objectives: [
      "Tudod, mi az ideális gáz modellje, és melyek az állapotjelzők SI-egységei.",
      "Alkalmazod Avogadro törvényét és a moláris térfogatot 25 °C-on és 0 °C-on.",
      "Használod az egyesített gáztörvényt és az ideális gáz állapotegyenletét.",
      "Kiszámolod a gáz sűrűségét, relatív sűrűségét és egy gázelegy átlagos moláris tömegét.",
      "Értelmezed a parciális nyomást, a diffúziót és a reális gázok eltérését."
    ],
    prerequisites: [
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "Az n = m/M és N = n·Nᴀ összefüggések nélkül a gáztörvények nem használhatók." },
      { id: "anyagi-halmazok", title: "Anyagi halmazok", why: "A halmazállapotok és az állapotjelzők fogalma itt kerül először részletesen." }
    ],
    overview: [
      "1. lecke: állapotjelzők, Avogadro törvénye, moláris térfogat (24,5 és 22,41 dm³/mol).",
      "2. lecke: az egyesített gáztörvény és az pV = nRT egyenlet.",
      "3. lecke: sűrűség, relatív sűrűség, moláris tömeg sűrűségből.",
      "4. lecke: gázelegyek – térfogatszázalék, átlagos M, Dalton és Graham törvénye.",
      "5. lecke: reális gázok, kompresszibilitási tényező, van der Waals-egyenlet."
    ],
    route: [
      "1. Először az anyagmennyiséget és a moláris tömeget ismételd át.",
      "2. Tanuld meg a két moláris térfogatot és a hőmérséklet–Kelvin-átváltást.",
      "3. Gyakorold a térfogat–nyomás–hőmérséklet arányokat.",
      "4. Menj át a sűrűségre, majd a gázelegyekre.",
      "5. Végül nézd át a reális eltéréseket és az adatértelmező feladatokat."
    ],
    sources: [
      { label: "2024-es emelt követelmény – 4.2 Gázok", path: "helyi forrás (2.0: nem mellékelt)", covers: "4.2 Gázok, 3533–3566. sor: Avogadro törvénye, Vₘ, ρ, d, pV = nRT." },
      { label: "VI_Szamolas_Gazok_ELTE_Varga Imre.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kidolgozott gáztörvény- és sűrűségszámítások." },
      { label: "VI_Gázok_gáztörvények_2_ELTE_Szalai István_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Érettségi típusú gáztörvényfeladatok." },
      { label: "altalanos_kemia.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ideális gáz modellje, állapotjelzők, gázelegyek." }
    ]
  },
  sections: [
    {
      id: "gazok-l1",
      title: "Állapotjelzők, Avogadro törvénye és a moláris térfogat",
      minutes: 28,
      objectives: [
        "Felsorolod a gáz állapotjelzőit és SI-egységeiket.",
        "Elmagyarázod Avogadro törvényét részecskeképpel.",
        "Használod a 24,5 dm³/mol és 22,41 dm³/mol értékeket."
      ],
      prerequisites: ["Anyagmennyiség, moláris tömeg", "Halmazállapotok"],
      html: `
        <p>A gáz halmazállapotát négy <b>állapotjelző</b> írja le: az anyagmennyiség (<b>n</b>, SI: mol), a térfogat (<b>V</b>, SI: m³, a gyakorlatban dm³), a nyomás (<b>p</b>, SI: Pa, a gyakorlatban kPa) és a hőmérséklet (<b>T</b>, SI: K). A hőmérsékletet a gáztörvényekben <b>mindenkelvinben</b> kell mérni: T = t + 273,15. Tehát 25 °C = 298,15 K, 0 °C = 273,15 K.</p>
        <div class="callout"><b>Gyakori hiba:</b> a Celsius-fokot közvetlenül behelyettesíteni az összefüggésekbe. Ha a feladat 25 °C-ot ad, először írd fel: T = 298,15 K. A 0 °C nem „nincs hőmérséklet”, hanem 273,15 K.</div>
        <h4>Az ideális gáz modellje</h4>
        <p>Az <b>ideális gáz</b> olyan modell, amelyben a részecskék saját térfogata elhanyagolható a rendszer térfogatához képest, egymásra nem hatnak kölcsönösen, és az ütközéseik tökéletesen rugalmasak. Ez a modell alacsony nyomáson és magas hőmérsékleten jó közelítés. A modellből vezethető le az összes gáztörvény.</p>
        <h4>Avogadro törvénye</h4>
        <p><b>Avogadro törvénye:</b> azonos hőmérsékleten és nyomáson az azonos térfogatú gázok azonos számú részecskét (azonos anyagmennyiségű anyagot) tartalmaznak. Ezért a térfogat arányos az anyagmennyiséggel:</p>
        <div class="formula-block">V / n = V<sub>m</sub> = állandó &nbsp;&nbsp;&nbsp; V = n · V<sub>m</sub> &nbsp;&nbsp;&nbsp; n = V / V<sub>m</sub></div>
        <p>Itt <b>V<sub>m</sub></b> a <b>moláris térfogat</b>: egy mól gáz térfogata adott körülmények között, mértékegysége dm³/mol. Standard légköri nyomáson (101,3 kPa):</p>
        <table class="mini-table">
          <tr><th>Hőmérséklet</th><th>T (K)</th><th>V<sub>m</sub> (dm³/mol)</th></tr>
          <tr><td>0 °C</td><td>273,15</td><td><b>22,41</b></td></tr>
          <tr><td>25 °C</td><td>298,15</td><td><b>24,5</b></td></tr>
        </table>
        <p>A két érték nem két külön törvény: az pV = nRT egyenletből számolhatók. 25 °C-on V<sub>m</sub> = R·T/p = 8,314 · 298,15 / 101,3 ≈ 24,5 dm³/mol.</p>
        <h4>Kidolgozott példa – térfogatból anyagmennyiség és tömeg</h4>
        <p>Mekkora anyagmennyiségű és tömegű CO₂ van 12,25 dm³-ben 25 °C-on, 101,3 kPa-on? (M(CO₂) = 44,0 g/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> V = 12,25 dm³; V<sub>m</sub> = 24,5 dm³/mol (25 °C, 101,3 kPa); M = 44,0 g/mol. Kérdés: n és m.</div>
          <div><b>2. Összefüggés:</b> V<sub>m</sub> = V/n, mert Avogadro törvénye szerint azonos T, p mellett a térfogat arányos a részecskeszámmal; a tömeghez az <a href="#/tananyag/anyagmennyiseg">anyagmennyiség</a> alapján m = n·M.</div>
          <div><b>3. Átrendezés:</b> n = V / V<sub>m</sub>, majd m = n · M.</div>
          <div><b>4. Behelyettesítés:</b> n = 12,25 dm³ / 24,5 dm³/mol = 0,500 mol; m = 0,500 mol · 44,0 g/mol = 22,0 g.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> dm³ / (dm³/mol) = mol; mol · (g/mol) = g. A megadott eredmények egysége rendben van.</div>
          <div><b>6. Kerekítés:</b> 0,500 mol és 22,0 g (három értékes jegy).</div>
          <div><b>7. Értelmezés:</b> a palackban fél mól CO₂ van, ami 22,0 g tömegű; ez kb. 12 liter gáz.</div>
        </div>
        <h4>Kidolgozott példa – térfogatarány a reakcióegyenletből</h4>
        <p>Hány dm³ oxigén kell 0,300 mol hidrogén elégetéséhez, és mennyi víz keletkezik 25 °C-on? (2H₂ + O₂ → 2H₂O)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> n(H₂) = 0,300 mol; V<sub>m</sub> = 24,5 dm³/mol; az egyenlet mólaránya H₂ : O₂ : H₂O = 2 : 1 : 2.</div>
          <div><b>2. Összefüggés:</b> a rendezett reakcióegyenlet mólarányai gázoknál egyben térfogatarányok is (Avogadro törvénye).</div>
          <div><b>3. Átrendezés:</b> n(O₂) = n(H₂) · (1/2); n(H₂O) = n(H₂) · (2/2); V(O₂) = n(O₂) · V<sub>m</sub>.</div>
          <div><b>4. Behelyettesítés:</b> n(O₂) = 0,300 · 0,5 = 0,150 mol; V(O₂) = 0,150 · 24,5 = 3,68 dm³; n(H₂O) = 0,300 mol.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> mol · (dm³/mol) = dm³; a víz anyagmennyisége mol marad.</div>
          <div><b>6. Kerekítés:</b> 3,68 dm³ O₂; 0,300 mol (5,40 g) víz.</div>
          <div><b>7. Értelmezés:</b> a hidrogénnél feleakkora térfogatú oxigén kell, mert két H₂-molekulára egy O₂-molekula jut.</div>
        </div>
        <div class="callout"><b>Azonosítás:</b> a moláris térfogat minden ideális gázra ugyanakkora, függetlenül a gáz fajtájától. Ami különbözik: az anyagmennyiséghez tartozó <i>tömeg</i> (M), ezért lesz a hidrogén könnyebb, a CO₂ nehezebb.</div>
        <p><span class="badge badge-brand">EMELT</span> A moláris térfogat a későbbiekben az anyagmérleg egyik leggyorsabb átváltója: a gáztérfogatot először anyagmennyiségére váltod, és csak utána nézed a reakció mólarányait.</p>
      `,
      commonMistakes: [
        { mistake: "A 24,5 dm³/mol értéket minden hőmérsékletre használja.", why: "A moláris térfogat csak adott T és p mellett állandó: 0 °C-on 22,41 dm³/mol, 25 °C-on 24,5 dm³/mol." },
        { mistake: "A hőmérsékletet °C-ban helyettesíti be.", why: "A gáztörvényekben a hőmérséklet abszolút, kelvinben értendő: T = t + 273,15." },
        { mistake: "Azt hiszi, különböző gázok moláris térfogata különböző.", why: "Avogadro törvénye miatt azonos T, p mellett minden ideális gázra ugyanakkora; csak a tömegük különbözik." },
        { mistake: "A gáztérfogatot cm³-ben hagyja a Vₘ-es számításban.", why: "A Vₘ dm³/mol, ezért a térfogatot dm³-ben kell megadni: 250 cm³ = 0,250 dm³." }
      ],
      summary: [
        "Az állapotjelzők: n (mol), V (dm³), p (kPa), T (K).",
        "Ideális gáz: pontszerű részecskék, nincs kölcsönhatás, rugalmas ütközések.",
        "Avogadro: azonos T, p mellett V arányos n-nel.",
        "Vₘ = 22,41 dm³/mol 0 °C-on; 24,5 dm³/mol 25 °C-on (101,3 kPa).",
        "V = n · Vₘ, n = V / Vₘ – a térfogatot mindig dm³-ben add meg."
      ],
      selfCheck: [
        "Miért arányos a gáz térfogata a részecskék számával?",
        "Mennyi 0 °C-on 1 mol gáz térfogata, és mennyi 25 °C-on?",
        "Hogyan váltható 27 °C kelvinre?",
        "Mekkora térfogatú 0,250 mol gáz 25 °C-on?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.2 Gázok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Avogadro törvénye, moláris térfogat (3533–3559. sor)." },
        { label: "VI_Szamolas_Gazok_ELTE_Varga Imre.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vₘ-es átváltások, térfogatarányok." }
      ]
    },
    {
      id: "gazok-l2",
      title: "Az egyesített gáztörvény és az ideális gáz állapotegyenlete",
      minutes: 30,
      objectives: [
        "Elvezeted a p₁V₁/T₁ = p₂V₂/T₂ összefüggést.",
        "Használod az pV = nRT egyenletet R = 8,314 kPa·dm³/(mol·K) értékkel.",
        "Előre jelzed a nyomás, térfogat és hőmérséklet változásának irányát."
      ],
      prerequisites: ["Állapotjelzők és moláris térfogat", "Kelvin-átváltás"],
      html: `
        <p>Ha egy gáz <i>mennyisége változatlan</i>, de a nyomás, térfogat és hőmérséklet változik, a két állapot között:</p>
        <div class="formula-block">p₁ · V₁ / T₁ = p₂ · V₂ / T₂ &nbsp;&nbsp;&nbsp; (n állandó)</div>
        <p>Ez az <b>egyesített gáztörvény</b>: a Boyle–Mariotte-törvény (p·V = állandó, ha T állandó), a Charles-törvény (V/T = állandó, ha p állandó) és a Gay-Lussac-törvény (p/T = állandó, ha V állandó) egységes alakja.</p>
        <h4>Az ideális gáz állapotegyenlete</h4>
        <p>Ha az anyagmennyiség is változhat, a két állapot összehasonlítása helyett az <b>állapotegyenletet</b> használjuk:</p>
        <div class="formula-block">p · V = n · R · T &nbsp;&nbsp;&nbsp; R = 8,314 J/(mol·K) = 8,314 kPa·dm³/(mol·K)</div>
        <p>Az azonosság 1 J = 1 kPa·dm³ miatt igaz, ezért használható a nyomás kPa-ban és a térfogat dm³-ben. A gázállandó jele <b>R</b>, értékét mindig a választott egységekhez igazítsd.</p>
        <div class="step-list">
          <div>1. Írd fel az ismert adatokat mértékegységgel együtt; T-t válts kelvinre.</div>
          <div>2. Döntsd el, n állandó-e. Ha igen: p₁V₁/T₁ = p₂V₂/T₂. Ha nem: pV = nRT.</div>
          <div>3. A keresett mennyiségre rendezd át az egyenletet (pl. p = nRT/V).</div>
          <div>4. Helyettesíts be, mértékegységekkel együtt.</div>
          <div>5. Ellenőrizd a mértékegységet és a nagyságrendet; irány-előrejelzéssel is ellenőrizhetsz.</div>
        </div>
        <h4>Kidolgozott példa – nyomás az állapotegyenletből</h4>
        <p>Mekkora nyomású 0,250 mol N₂, ha térfogata 5,00 dm³, hőmérséklete 300 K?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> n = 0,250 mol; V = 5,00 dm³; T = 300 K; R = 8,314 kPa·dm³/(mol·K). Kérdés: p.</div>
          <div><b>2. Összefüggés:</b> pV = nRT, mert az anyagmennyiség, a térfogat és a hőmérséklet is ismert, és a nyomást keressük.</div>
          <div><b>3. Átrendezés:</b> p = n · R · T / V.</div>
          <div><b>4. Behelyettesítés:</b> p = 0,250 · 8,314 · 300 / 5,00 = 623,55 / 5,00 = 124,7 kPa.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> mol · kPa·dm³/(mol·K) · K / dm³ = kPa. A kapott egység nyomás.</div>
          <div><b>6. Kerekítés:</b> 125 kPa, illetve 124,7 kPa négy értékes jegyen.</div>
          <div><b>7. Értelmezés:</b> kissé nagyobb, mint a légköri nyomás (101,3 kPa), ami észszerű, mert 0,25 mol gáz mindössze 5 dm³-ben van.</div>
        </div>
        <h4>Kidolgozott példa – két állapot összehasonlítása</h4>
        <p>4,00 dm³ gáz 20 °C-on és 100 kPa nyomáson 2,00 dm³-re zsugorodik, miközben 50 °C-ra melegszik. Mennyi az új nyomás?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> p₁ = 100 kPa; V₁ = 4,00 dm³; T₁ = 293,15 K; V₂ = 2,00 dm³; T₂ = 323,15 K; n változatlan.</div>
          <div><b>2. Összefüggés:</b> p₁V₁/T₁ = p₂V₂/T₂, mert ugyanannyi gázról van szó, csak két különböző állapotról.</div>
          <div><b>3. Átrendezés:</b> p₂ = p₁ · V₁ · T₂ / (T₁ · V₂).</div>
          <div><b>4. Behelyettesítés:</b> p₂ = 100 · 4,00 · 323,15 / (293,15 · 2,00) = 129260 / 586,3 = 220,5 kPa.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> kPa · dm³ · K / (K · dm³) = kPa.</div>
          <div><b>6. Kerekítés:</b> 220,5 kPa ≈ 2,21 · 10² kPa.</div>
          <div><b>7. Értelmezés:</b> a nyomás több mint kétszeresére nő: a térfogat felezése önmagában duplázná, a melegítés tovább növeli.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a térfogat és a hőmérséklet változását külön-külön szorozni, majd összeadni. A törvény <i>szorzatos</i>: p₂ = p₁ · (V₁/V₂) · (T₂/T₁). <span class="badge badge-brand">EMELT</span> Irány-előrejelzés: ha V csökken, p nő; ha T nő, p nő – a két hatás itt ugyanabba az irányba mutat.</div>
        <p><b>Kapcsolat a moláris térfogattal:</b> ha n = 1,00 mol és p = 101,3 kPa, akkor V = nRT/p = 1,00 · 8,314 · 298,15 / 101,3 = 24,5 dm³ – pontosan az 1. leckében tanult érték.</p>
      `,
      commonMistakes: [
        { mistake: "A kelvinbe váltást elfelejti a kétállapotos képletben.", why: "Mind T₁ és T₂ is abszolút hőmérséklet; 20 °C = 293,15 K, 50 °C = 323,15 K." },
        { mistake: "R = 8,314 mellett m³-ben adja meg a térfogatot.", why: "A kPa·dm³/(mol·K) egységű R-hez dm³ kell; 5,00 dm³ = 0,00500 m³, és ekkor R = 8,314 Pa·m³/(mol·K) kéne." },
        { mistake: "A p₁V₁/T₁ = p₂V₂/T₂ összefüggést akkor is használja, ha reakció változtatja meg n-t.", why: "Ez az összefüggés csak állandó anyagmennyiség mellett igaz; ilyenkor pV = nRT-t kell használni az új n-nel." },
        { mistake: "A hőmérséklet növekedésétől nyomáscsökkenést vár.", why: "Állandó térfogaton a gyorsabb részecske gyakorabb és erősebb ütközéseket okoz, tehát a nyomás nő." }
      ],
      summary: [
        "Állandó n mellett: p₁V₁/T₁ = p₂V₂/T₂.",
        "Általánosan: pV = nRT, ahol R = 8,314 kPa·dm³/(mol·K).",
        "A hőmérsékletet mindig kelvinben mérd: T = t + 273,15.",
        "A térfogat dm³, a nyomás kPa legyen az R megfelelő alakjához.",
        "Irányelőrejelzés: kisebb V → nagyobb p; nagyobb T → nagyobb p."
      ],
      selfCheck: [
        "Mikor használsz p₁V₁/T₁ = p₂V₂/T₂-t és mikor pV = nRT-t?",
        "Mi az R értéke kPa·dm³/(mol·K) egységben?",
        "Mi történik a nyomással, ha a térfogatot megfelezzük állandó hőmérsékleten?",
        "Hogyan számolod ki p-t az nRT/V összefüggésből?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.2 Gázok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ideális gázok állapotegyenlete: pV = nRT (3560–3566. sor)." },
        { label: "VI_Gázok_gáztörvények_2_ELTE_Szalai István_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kétállapotos gáztörvényfeladatok." }
      ]
    },
    {
      id: "gazok-l3",
      title: "A gázok sűrűsége és relatív sűrűsége",
      minutes: 24,
      objectives: [
        "Kapcsolod a sűrűséget a moláris tömeghez a moláris térfogaton keresztül.",
        "Kiszámolod egy gáz relatív sűrűségét egy másik gázhoz képest.",
        "Meghatározod egy gáz moláris tömegét a mért sűrűségből."
      ],
      prerequisites: ["Moláris térfogat", "Moláris tömeg (anyagmennyiség)"],
      html: `
        <p>A <b>sűrűség</b> jele ρ (rhó), mértékegysége g/cm³ folyadékoknál, g/dm³ gázoknál. Definíciója:</p>
        <div class="formula-block">ρ = m / V &nbsp;&nbsp;&nbsp; gázra: ρ = M / V<sub>m</sub> &nbsp;&nbsp;&nbsp; M = ρ · V<sub>m</sub></div>
        <p>A második alak azért hasznos, mert a moláris térfogat ismert: 25 °C-on minden ideális gázra ugyanaz, ezért a sűrűség közvetlenül mutatja a moláris tömeget. A hidrogén ezért könnyebb, a CO₂ ezért nehezebb a levegőnél.</p>
        <p>A <b>relatív sűrűség</b> két gáz sűrűségének aránya, jele d, mértékegysége nincs (dimenzionálatlan):</p>
        <div class="formula-block">d = ρ₁ / ρ₂ = M₁ / M₂ &nbsp;&nbsp;&nbsp; (azonos T és p mellett)</div>
        <p>Ha a referencia a levegő (átlagos moláris tömege kb. 29,0 g/mol), akkor d &gt; 1 esetén a gáz nehezebb a levegőnél és leülepszik, d &lt; 1 esetén felszáll.</p>
        <h4>Kidolgozott példa – sűrűség két hőmérsékleten</h4>
        <p>Mekkora a CO₂ sűrűsége 25 °C-on és 0 °C-on, 101,3 kPa nyomáson? (M = 44,0 g/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> M = 44,0 g/mol; V<sub>m</sub>(25 °C) = 24,5 dm³/mol; V<sub>m</sub>(0 °C) = 22,41 dm³/mol. Kérdés: ρ mindkét hőmérsékleten.</div>
          <div><b>2. Összefüggés:</b> ρ = M / V<sub>m</sub>, mert egy mól gáz tömege M, térfogata V<sub>m</sub>.</div>
          <div><b>3. Átrendezés:</b> nem kell átrendezni, a képlet már a sűrűséget adja.</div>
          <div><b>4. Behelyettesítés:</b> 25 °C-on ρ = 44,0 / 24,5 = 1,796 g/dm³; 0 °C-on ρ = 44,0 / 22,41 = 1,963 g/dm³.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> (g/mol) / (dm³/mol) = g/dm³.</div>
          <div><b>6. Kerekítés:</b> 1,80 g/dm³, illetve 1,96 g/dm³.</div>
          <div><b>7. Értelmezés:</b> hidegebben a gáz sűrűbb, mert ugyanakkora tömeg kisebb térfogatban van.</div>
        </div>
        <h4>Kidolgozott példa – moláris tömeg sűrűségből</h4>
        <p>Egy ismeretlen gáz sűrűsége 25 °C-on, 101,3 kPa-on 1,31 g/dm³. Mi a moláris tömege, és melyik gáz lehet?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> ρ = 1,31 g/dm³; V<sub>m</sub> = 24,5 dm³/mol (25 °C, 101,3 kPa).</div>
          <div><b>2. Összefüggés:</b> ρ = M / V<sub>m</sub>, mert a gáz sűrűségét az egy mólra jutó tömeg és térfogat határozza meg.</div>
          <div><b>3. Átrendezés:</b> M = ρ · V<sub>m</sub>.</div>
          <div><b>4. Behelyettesítés:</b> M = 1,31 g/dm³ · 24,5 dm³/mol = 32,095 g/mol.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> (g/dm³) · (dm³/mol) = g/mol.</div>
          <div><b>6. Kerekítés:</b> 32,1 g/mol.</div>
          <div><b>7. Értelmezés:</b> az M ≈ 32 g/mol oxigénre (O₂) utal; a CO₂ (44 g/mol) és a N₂ (28 g/mol) kizárható.</div>
        </div>
        <h4>Kidolgozott példa – relatív sűrűség</h4>
        <p>Hányszor nehezebb a SO₂ a levegőnél, és hányszor a CO₂ az oxigénnél? (M(SO₂) = 64,1; M(CO₂) = 44,0; M(O₂) = 32,0 g/mol; M(levegő) ≈ 29,0 g/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> minden moláris tömeg g/mol-ban van; azonos T és p mellett hasonlítunk össze.</div>
          <div><b>2. Összefüggés:</b> d = M₁ / M₂, mert ρ arányos M-mel, ha V<sub>m</sub> közös.</div>
          <div><b>3. Átrendezés:</b> nem kell átrendezni.</div>
          <div><b>4. Behelyettesítés:</b> d(SO₂/levegő) = 64,1 / 29,0 = 2,21; d(CO₂/O₂) = 44,0 / 32,0 = 1,375.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> (g/mol) / (g/mol) = 1, tehát d-nek nincs mértékegysége.</div>
          <div><b>6. Kerekítés:</b> 2,21-szer, illetve 1,38-szor.</div>
          <div><b>7. Értelmezés:</b> a SO₂ több mint kétszer nehezebb levegőnél, ezért a talaj közelében gyűlik össze.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a relatív sűrűséget „g/dm³”-ban adja meg. A d <i>arány</i>, tehát mértékegység nélküli szám. <span class="badge badge-brand">EMELT</span> Ha a két gáz nincs azonos hőmérsékleten és nyomáson, a d = M₁/M₂ összefüggés nem használható; ilyenkor előbb mindkét sűrűséget ki kell számolni.</div>
      `,
      commonMistakes: [
        { mistake: "A sűrűséget g/cm³-ben adja meg gázra.", why: "A gázok sűrűsége jellemzően g/dm³; 1,80 g/dm³ = 0,00180 g/cm³." },
        { mistake: "A relatív sűrűséget mértékegységgel írja.", why: "A d két azonos mértékegységű mennyiség hányadosa, tehát dimenzionálatlan." },
        { mistake: "A moláris tömeget ρ/Vₘ-ként számolja.", why: "A helyes összefüggés M = ρ · Vₘ; a ρ = M/Vₘ-ből szorzással jutunk el M-hez." },
        { mistake: "A hőmérséklet változását figyelmen kívül hagyja a sűrűségnél.", why: "A Vₘ hőmérséklettől függ, ezért a sűrűség is: melegítéskor ugyanaz a gáz ritkább lesz." }
      ],
      summary: [
        "ρ = m/V; gázra ρ = M/Vₘ, és M = ρ·Vₘ.",
        "d = ρ₁/ρ₂ = M₁/M₂ azonos T, p mellett, mértékegység nélkül.",
        "25 °C-on a CO₂ sűrűsége 1,80 g/dm³, 0 °C-on 1,96 g/dm³.",
        "A levegő átlagos moláris tömege kb. 29,0 g/mol.",
        "A d > 1 a levegőnél nehezebb gázt jelent."
      ],
      selfCheck: [
        "Hogyan számolod a gáz sűrűségét a moláris tömegből?",
        "Mi a relatív sűrűség mértékegysége?",
        "Mekkora egy gáz moláris tömege, ha ρ = 1,43 g/dm³ 25 °C-on?",
        "Miért sűrűbb a gáz alacsonyabb hőmérsékleten?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.2 Gázok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gázok sűrűsége, relatív sűrűsége: ρ = M/Vₘ és d = M₁/M₂." },
        { label: "VI_Szamolas_Gazok_ELTE_Varga Imre.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Sűrűség- és relatív sűrűségszámítások." }
      ]
    },
    {
      id: "gazok-l4",
      title: "Gázelegyek: térfogatszázalék, átlagos moláris tömeg, Dalton és Graham",
      minutes: 30,
      objectives: [
        "Átváltod a térfogatszázalékot móltörtté ideális gázelegyben.",
        "Kiszámolod egy gázelegy átlagos moláris tömegét és az parciális nyomásokat.",
        "Összehasonlítod két gáz diffúziós sebességét."
      ],
      prerequisites: ["Moláris térfogat", "Sűrűség és relatív sűrűség", "Tömegszázalék"],
      html: `
        <p>Egy gázelegy összetételét a hivatalos követelmény szerint leggyakrabban <b>térfogatszázalékban</b> adják meg. Ideális gázok esetén a térfogatarány megegyezik az anyagmennyiség-aránnyal, ezért a térfogatszázalék egyben mólszázalék is:</p>
        <div class="formula-block">φ<sub>B</sub> = V<sub>B</sub> / V · 100% &nbsp;&nbsp;&nbsp; x<sub>B</sub> = n<sub>B</sub> / n = φ<sub>B</sub> / 100% &nbsp;&nbsp;&nbsp; M(átlag) = Σ (x<sub>i</sub> · M<sub>i</sub>)</div>
        <p>Az <b>átlagos moláris tömeg</b> tehát a komponensek moláris tömegének móltörttel súlyozott átlaga. Ebből a gázelegy sűrűsége: ρ(elegy) = M(átlag) / V<sub>m</sub>.</p>
        <h4>Dalton törvénye – parciális nyomás</h4>
        <p><b>Dalton törvénye:</b> a gázelegy teljes nyomása a komponensek <b>parciális nyomásának</b> összege. A parciális nyomás az a nyomás, amelyet az adott gáz akkor fejtene ki, ha egyedül lenne a rendszerben.</p>
        <div class="formula-block">p(össz) = p₁ + p₂ + … &nbsp;&nbsp;&nbsp; p<sub>i</sub> = x<sub>i</sub> · p(össz)</div>
        <h4>Graham törvénye – diffúzió</h4>
        <p>A <b>diffúzió</b> a részecskék spontán keveredése a koncentrációkülönbség miatt. Graham törvénye szerint a terjedési sebesség fordítottan arányos a moláris tömeg négyzetgyökével:</p>
        <div class="formula-block">v₁ / v₂ = √(M₂ / M₁)</div>
        <p>A könnyebb gáz gyorsabban terjed, mert azonos hőmérsékleten azonos átlagos mozgási energiához nagyobb sebesség tartozik.</p>
        <h4>Kidolgozott példa – levegő átlagos moláris tömege és oxigénparciális nyomás</h4>
        <p>A száraz levegő térfogat szerint 78% N₂, 21% O₂ és 1% Ar. Mennyi az átlagos moláris tömege, és mekkora az O₂ parciális nyomása 101,3 kPa össznyomás mellett?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> φ(N₂) = 78% → x = 0,78; φ(O₂) = 21% → x = 0,21; φ(Ar) = 1% → x = 0,01. M(N₂) = 28,0; M(O₂) = 32,0; M(Ar) = 39,9 g/mol; p(össz) = 101,3 kPa.</div>
          <div><b>2. Összefüggés:</b> ideális gázelegyben a térfogatszázalék = mólszázalék, ezért M(átlag) = Σ xᵢMᵢ; Dalton szerint pᵢ = xᵢ·p(össz).</div>
          <div><b>3. Átrendezés:</b> a százalékot törtté alakítjuk: xᵢ = φᵢ/100%; a képletek már közvetlenül használhatók.</div>
          <div><b>4. Behelyettesítés:</b> M(átlag) = 0,78·28,0 + 0,21·32,0 + 0,01·39,9 = 21,84 + 6,72 + 0,399 = 28,959 g/mol; p(O₂) = 0,21 · 101,3 = 21,27 kPa.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> Σ(x·M) = g/mol; x·p = kPa; a móltörök összege 0,78 + 0,21 + 0,01 = 1,00 ✓.</div>
          <div><b>6. Kerekítés:</b> M(átlag) ≈ 29,0 g/mol; p(O₂) ≈ 21,3 kPa.</div>
          <div><b>7. Értelmezés:</b> a levegő kb. 29 g/mol-os „átlagos gázként” viselkedik; az oxigén ötödnél kissé kisebb részt nyomásából.</div>
        </div>
        <h4>Kidolgozott példa – Graham törvénye</h4>
        <p>Hányszor gyorsabban terjed az ammónia (NH₃), mint a hidrogén-klorid (HCl) ugyanabban a csőben?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> M(NH₃) = 17,0 g/mol; M(HCl) = 36,5 g/mol; azonos hőmérséklet.</div>
          <div><b>2. Összefüggés:</b> Graham törvénye: v(NH₃)/v(HCl) = √(M(HCl)/M(NH₃)), mert a kisebb moláris tömegű gáz gyorsabb.</div>
          <div><b>3. Átrendezés:</b> a képlet már a keresett arányt adja; a gyökként kisebb M kerül a számlálóba.</div>
          <div><b>4. Behelyettesítés:</b> v(NH₃)/v(HCl) = √(36,5 / 17,0) = √2,147 = 1,465.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> √(g/mol / (g/mol)) = √1 = 1, tehát az arány dimenzionálatlan.</div>
          <div><b>6. Kerekítés:</b> 1,47-szer.</div>
          <div><b>7. Értelmezés:</b> az NH₃ frontja korábban éri el a cső közepét; ezért képződik a fehér NH₄Cl-csapadék közelebb a HCl végéhez.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> az átlagos moláris tömeget <i>tömegszázalékkal</i> súlyozza. A súly a <b>móltört</b>. Ha a feladat tömegszázalékot ad, először anyagmennyiségekre kell átváltani (lásd <a href="#/tananyag/anyagmennyiseg">anyagmennyiség</a>). <span class="badge badge-brand">EMELT</span> A parciális nyomások összege mindig 100% és p(össz) kell legyen – ezzel ellenőrizd a számítást.</div>
      `,
      commonMistakes: [
        { mistake: "A térfogatszázalékot tömegszázaléknak értelmezi.", why: "Gázelegynél a 21% O₂ azt jelenti, hogy a térfogat 21%-a O₂; ideális gázra ez 21 mol%." },
        { mistake: "Az átlagos M-et tömegszázalékkal súlyozza.", why: "A súlyozás móltörttel történik: M(átlag) = Σ xᵢMᵢ." },
        { mistake: "A parciális nyomást xᵢ helyett (1 − xᵢ)-vel szorozza.", why: "pᵢ = xᵢ · p(össz); az (1 − xᵢ) a többi komponens együttes részesedése." },
        { mistake: "A könnyebb gáz lassabban terjednek tartja.", why: "Graham szerint v ~ 1/√M, tehát a kisebb moláris tömegű gáz gyorsabb." }
      ],
      summary: [
        "Ideális gázelegyben φ% = mol% és xᵢ = φᵢ/100.",
        "M(átlag) = Σ xᵢMᵢ; ρ(elegy) = M(átlag)/Vₘ.",
        "Dalton: p(össz) = Σpᵢ, ahol pᵢ = xᵢ·p(össz).",
        "Graham: v₁/v₂ = √(M₂/M₁), a könnyebb gáz gyorsabb.",
        "A móltörök és a parciális nyomások összege is 1, illetve p(össz)."
      ],
      selfCheck: [
        "Miért egyenlő a térfogatszázalék a mólszázalékkal ideális gázelegyben?",
        "Hogyan számolod a gázelegy átlagos moláris tömegét?",
        "Mekkora az O₂ parciális nyomása, ha x(O₂) = 0,21 és p = 100 kPa?",
        "Melyik terjed gyorsabban: a CO₂ vagy a CH₄? Miért?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.2 Gázok és 4.3 Gázelegyek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Parciális nyomás, Dalton, diffúzió, gázelegyek összetétele, átlagos M (3654–3659. sor)." },
        { label: "VII_Szamolas_Keverékek_ELTE_Bánóczi Zoltán.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Keverékek, gázelegyek összetételének számítása." },
        { label: "VI_Gázok_gáztörvények_2_ELTE_Szalai István_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gázelegyek érettségi típusú feladatai." }
      ]
    },
    {
      id: "gazok-l5",
      title: "A reális gázok eltérése az ideálistól",
      minutes: 20,
      objectives: [
        "Felsorolod, miért tér el a valóságos gáz az ideális modelltől.",
        "Kiszámolod a kompresszibilitási tényezőt mért adatokból.",
        "Elmondod, mikor engedélyezett az ideális közelítés."
      ],
      prerequisites: ["Ideális gáz modellje", "pV = nRT", "Sűrűség"],
      html: `
        <p>Az <b>ideális gáz</b> modell két feltétele a valóságban nem teljesül teljesen: a részecskéknek <b>van saját térfogata</b>, és közöttük <b>vonzerők</b> hatnak. Ezért a mért és a számolt állapotjelzők eltérnek, különösen <b>nagy nyomáson</b> és <b>alacsony hőmérsékleten</b>, amikor a részecskék közel vannak egymáshoz.</p>
        <p>Az eltérést a <b>kompresszibilitási tényezővel</b> mérjük:</p>
        <div class="formula-block">Z = p · V / (n · R · T) &nbsp;&nbsp;&nbsp; ideális gázra Z = 1</div>
        <ul>
          <li><b>Z &lt; 1:</b> a vonzás dominál, a gáz könnyebben összenyomható, mint az ideális modell jósolja (pl. CO₂ közepes nyomáson).</li>
          <li><b>Z &gt; 1:</b> a saját térfogat dominál, a gáz nehezebben nyomható össze (pl. H₂, He nagy nyomáson).</li>
        </ul>
        <p>A pontosabb leírás a <b>van der Waals-egyenlet</b> (<span class="badge badge-brand">EMELT</span>):</p>
        <div class="formula-block">(p + a · n² / V²) · (V − n · b) = n · R · T</div>
        <p>Az <b>a</b> tag a részecskék közötti vonzást, a <b>b</b> tag a részecskék saját térfogatát korrigálja. A korrekciók kis nyomáson és magas hőmérsékleten elhanyagolhatók, ezért ilyenkor az pV = nRT jól használható – ezért szoktuk a moláris térfogatot 101,3 kPa-on megadni.</p>
        <h4>Kidolgozott példa – a kompresszibilitási tényező meghatározása</h4>
        <p>1,00 mol CO₂ 25 °C-on (298,15 K), 10,0 dm³ térfogatban mérünk 240 kPa nyomást. Mennyi lenne az ideális nyomás, és mekkora Z?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> n = 1,00 mol; V = 10,0 dm³; T = 298,15 K; p(mért) = 240 kPa; R = 8,314 kPa·dm³/(mol·K).</div>
          <div><b>2. Összefüggés:</b> az ideális nyomás az pV = nRT-ből, a kompresszibilitási tényező pedig Z = p(mért)/p(ideális) (mert n, V, T közös).</div>
          <div><b>3. Átrendezés:</b> p(ideális) = nRT/V, majd Z = p(mért) · V / (nRT).</div>
          <div><b>4. Behelyettesítés:</b> p(ideális) = 1,00 · 8,314 · 298,15 / 10,0 = 247,9 kPa; Z = 240 / 247,9 = 0,968.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> (kPa·dm³)/(mol·kPa·dm³/(mol·K)·K) = 1, tehát Z dimenzionálatlan.</div>
          <div><b>6. Kerekítés:</b> p(ideális) ≈ 248 kPa; Z ≈ 0,97.</div>
          <div><b>7. Értelmezés:</b> Z &lt; 1, vagyis a CO₂ molekulái közötti vonzás csökkenti a falra ható nyomást; az ideális modell 3%-kal túlbecsülné a nyomást.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> azt hinni, az ideális gáz törvényei „hamisak”. Ezek <i>modellek</i>: megadott körülmények között kiváló közelítést adnak, és a vizsgán ezeket kell használni, hacsak a feladat nem ad eltérési adatot. A hivatalos követelmény a reális gázok eltérését fogalmi szinten kéri.</div>
      `,
      commonMistakes: [
        { mistake: "A reális gáznál mindig Z > 1-et feltételez.", why: "Közepes nyomáson a vonzás miatt jellemzően Z < 1; nagy nyomáson válhat Z > 1-re a saját térfogat miatt." },
        { mistake: "Az eltérést csak a molekulatömeggel magyarázza.", why: "A két ok a vonzó kölcsönhatás és a részecske saját térfogata; mindkettő a nyomástól és hőmérséklettől függ." },
        { mistake: "A van der Waals-egyenletben a b tagot a vonzásnak tulajdonítja.", why: "Az a tag korrigálja a nyomást (vonzás), a b tag a térfogatot (saját térfogat)." }
      ],
      summary: [
        "A reális gáz részecskéi nem pontszerűek, és vonzanak egymást.",
        "A eltérés nagy nyomáson és alacsony hőmérsékleten számít.",
        "Z = pV/(nRT); ideális gázra Z = 1.",
        "Z < 1: vonzás dominál; Z > 1: saját térfogat dominál.",
        "A van der Waals-egyenlet két korrekciós tagot vezet be (a és b)."
      ],
      selfCheck: [
        "Mi a két oka annak, hogy a valóságos gáz nem ideális?",
        "Mit jelent a Z = 0,97 érték?",
        "Mikor használható nyugodtan a pV = nRT?",
        "Mit korrigál a van der Waals-egyenlet a és b tagja?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.2 Gázok", path: "helyi forrás (2.0: nem mellékelt)", covers: "A reális gázok eltérése az ideálistól (4.2, emelt szint)." },
        { label: "altalanos_kemia.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ideális gáz modelljének korlátai, van der Waals-egyenlet." }
      ]
    }
  ],
  examTips: [
    "A hőmérsékletet minden gáztörvényben kelvinre váltod: T = t + 273,15; a moláris térfogatot pedig dm³-ben használod.",
    "Két jogosult moláris térfogat van: 0 °C → 22,41 dm³/mol, 25 °C → 24,5 dm³/mol. Mindig ellenőrizd a feladat hőmérsékletét.",
    "Az pV = nRT-nél R = 8,314 kPa·dm³/(mol·K); ha m³ és Pa szerepel, R = 8,314 J/(mol·K).",
    "A sűrűség és a relatív sűrűség különbözik: a ρ g/dm³, a d dimenzionálatlan arány.",
    "Gázelegynél a térfogatszázalék = mólszázalék; az átlagos M-et móltörttel súlyozd.",
    "Daltonnál a parciális nyomások összege, Grahamnál a gyökös arány a leggyorsabb ellenőrzés.",
    "Adatértelmezésnél először nézd meg, melyik mennyiség változik és melyik állandó – ez dönti el a képletet."
  ],
  keyTerms: [
    { term: "állapotjelző", def: "A gáz állapotát leíró mennyiség: n (mol), V (dm³), p (kPa), T (K)." },
    { term: "ideális gáz", def: "Modell, amelyben a részecskék térfogata és kölcsönhatása elhanyagolható; megfelel az pV = nRT egyenletnek." },
    { term: "Avogadro törvénye", def: "Azonos hőmérsékleten és nyomáson az azonos térfogatú gázok azonos számú részecskét tartalmaznak." },
    { term: "moláris térfogat (Vₘ)", def: "Egy mól gáz térfogata adott T, p mellett: 0 °C-on 22,41, 25 °C-on 24,5 dm³/mol." },
    { term: "egyesített gáztörvény", def: "Állandó anyagmennyiség mellett p₁V₁/T₁ = p₂V₂/T₂." },
    { term: "gázállandó (R)", def: "8,314 J/(mol·K), illetve 8,314 kPa·dm³/(mol·K) az ideális gáz egyenletében." },
    { term: "sűrűség (ρ)", def: "Tömeg és térfogat aránya; gázra ρ = M/Vₘ, mértékegysége g/dm³." },
    { term: "relatív sűrűség (d)", def: "Két gáz sűrűségének aránya azonos körülmények között: d = M₁/M₂, mértékegység nélkül." },
    { term: "térfogatszázalék (φ)", def: "A komponens térfogatának és a keverék térfogatának aránya százalékban." },
    { term: "parciális nyomás", def: "Az a nyomás, amelyet egy komponens akkor fejtene ki, ha egyedül lenne jelen a gázelegyben." },
    { term: "Dalton törvénye", def: "A gázelegy össznyomása a parciális nyomások összege: pᵢ = xᵢ·p(össz)." },
    { term: "Graham törvénye", def: "A diffúziós sebesség fordítottan arányos a moláris tömeg négyzetgyökével: v₁/v₂ = √(M₂/M₁)." },
    { term: "átlagos moláris tömeg", def: "Gázelegyre M(átlag) = Σ xᵢMᵢ, ahol xᵢ a móltört." },
    { term: "kompresszibilitási tényező (Z)", def: "Z = pV/(nRT); a reális gáz ideálistól való eltérésének mértéke." }
  ],
  flashcards: [
    { id: "gz-01", q: "Mennyi 1 mol gáz térfogata 25 °C-on, 101,3 kPa-on?", a: "24,5 dm³." },
    { id: "gz-02", q: "Mennyi 1 mol gáz térfogata 0 °C-on, 101,3 kPa-on?", a: "22,41 dm³." },
    { id: "gz-03", q: "Hogyan válts °C-ot kelvinre?", a: "T = t + 273,15; tehát 25 °C = 298,15 K." },
    { id: "gz-04", q: "Mit mond ki Avogadro törvénye?", a: "Azonos T, p mellett az azonos térfogatú gázok azonos számú részecskét tartalmaznak." },
    { id: "gz-05", q: "Mi az ideális gáz egyenlete?", a: "pV = nRT, ahol R = 8,314 kPa·dm³/(mol·K)." },
    { id: "gz-06", q: "Mikor használod a p₁V₁/T₁ = p₂V₂/T₂ összefüggést?", a: "Ha az anyagmennyiség változatlan, de p, V és T változik." },
    { id: "gz-07", q: "Hogyan számolod a gáz sűrűségét?", a: "ρ = M/Vₘ; 25 °C-on például ρ(CO₂) = 44,0/24,5 = 1,80 g/dm³." },
    { id: "gz-08", q: "Mi a relatív sűrűség képlete?", a: "d = M₁/M₂ azonos T, p mellett; mértékegység nélküli szám." },
    { id: "gz-09", q: "Mi a levegő átlagos moláris tömege?", a: "Körülbelül 29,0 g/mol (78% N₂, 21% O₂, 1% Ar alapján)." },
    { id: "gz-10", q: "Hogyan kapsz móltörtszet térfogatszázalékból?", a: "Ideális gázelegyben xᵢ = φᵢ/100%, mert a térfogatarány = anyagmennyiség-arány." },
    { id: "gz-11", q: "Hogyan számolod a gázelegy átlagos moláris tömegét?", a: "M(átlag) = Σ(xᵢ · Mᵢ), a móltörttel súlyozva." },
    { id: "gz-12", q: "Mi a parciális nyomás képlete?", a: "pᵢ = xᵢ · p(össz); a parciális nyomások összege p(össz)." },
    { id: "gz-13", q: "Melyik gáz terjed gyorsabban: a NH₃ vagy a HCl? Mennyivel?", a: "Az NH₃, √(36,5/17,0) ≈ 1,47-szer gyorsabban." },
    { id: "gz-14", q: "Mit mér a Z kompresszibilitási tényező?", a: "Z = pV/(nRT); ideális gázra 1, Z < 1 esetén a vonzás dominál." },
    { id: "gz-15", q: "Mi okozza a reális gázok eltérését?", a: "A részecskék saját térfogata és a köztük ható vonzás, főleg nagy nyomáson, alacsony T-n." },
    { id: "gz-16", q: "Hogyan számolod az anyagmennyiséget gáztérfogatból 25 °C-on?", a: "n = V/Vₘ = V/(24,5 dm³/mol)." }
  ],
  experiments: [
    {
      id: "gz-exp1",
      title: "Gáztérfogat mérése vízfelett – adatértelmezés",
      goal: "A keletkezett gáz térfogatának mérése és átváltása anyagmennyiségre; a mérési adatok értelmezése.",
      tools: "Erlenmeyer-lombik, dugóval csatlakoztatott mérőhenger vagy gázgyűjtő, vízfürdő, hőmérő, 0,100 g Mg, 2,00 M HCl, védőszemüveg.",
      steps: [
        "A lombikba mérjünk 0,100 g magnéziumot, és csatlakoztassuk a gázgyűjtőt.",
        "Öntsünk hozzá feleslegben 2,00 M sósavat, és azonnal zárjuk le a rendszert.",
        "Várjuk meg, amíg a gázfejlődés leáll, és a hőmérséklet visszaáll 25 °C-ra.",
        "Olvassuk le a hidrogén térfogatát; az adatokat egy táblázatba jegyezzük be.",
        "A mért V-ből Vₘ = 24,5 dm³/mol felhasználásával számoljuk n(H₂)-t, majd hasonlítsuk össze n(Mg)-vel."
      ],
      observation: "A felszálló buborékok összegyűlnek a mérőhengerben; a térfogat a reakció végén állandósul. 0,100 g Mg-ból elméletileg 0,00412 mol H₂, azaz kb. 101 cm³ gáz keletkezik 25 °C-on.",
      explanation: "Mg + 2HCl → MgCl₂ + H₂↑. A mólarány 1:1, ezért n(H₂) = n(Mg). A mért térfogat kisebb lehet a vízgőz, a oldott gáz és a szivárgás miatt; ezért kell a mérést többször megismételni.",
      equation: "Mg + 2HCl → MgCl₂ + H₂↑; n(H₂) = V(H₂)/24,5 dm³/mol",
      variables: "Független: a Mg tömege; függő: a keletkező H₂ térfogata.",
      control: "A hőmérséklet (25 °C) és a nyomás (101,3 kPa) változatlan tartása.",
      level: "labor",
      reqLink: "4.2 Gázok – Avogadro törvénye, moláris térfogat",
      safety: "A sósav maró hatású: védőszemüveg és kesztyű kötelező, tanár felügyelete mellett dolgozzunk. A hidrogén gyúlékony: nyílt láng használata tilos.",
      video: { search: "gáztérfogat mérése vízfelett magnézium sósav kísérlet" }
    },
    {
      id: "gz-exp2",
      title: "Boyle-törvény szemléltetése fecskendővel – adatok értelmezése",
      goal: "A nyomás és térfogat fordított arányosságának kimérése és a p·V szorzat ellenőrzése.",
      tools: "100 cm³-es fecskendő dugóval, nyomásmérő, súlyok vagy rugós mérleg, hőmérő.",
      steps: [
        "A fecskendőbe 50 cm³ levegőt szívunk, és feljegyezzük a kezdeti nyomást.",
        "A dugót fokozatosan nyomjuk, és minden lépésben leolvassuk a térfogatot és a nyomást.",
        "Az eredményeket táblázatba rendezzük, és kiszámoljuk az egyes sorok p·V szorzatát.",
        "Ábrázoljuk p-t 1/V függvényében, és ellenőrizzük, egyenes-e a pontok illeszkedése."
      ],
      observation: "A térfogat csökkenésével a nyomás nő; a p·V szorzat közelítőleg állandó (a mérési pontosságtól függően).",
      explanation: "Állandó hőmérsékleten és anyagmennyiség mellett p·V = nRT = állandó. A kisebb térfogatban a részecskék gyakrabban ütköznek a falakkal, ezért nő a nyomás.",
      equation: "p₁V₁ = p₂V₂ (T, n állandó)",
      variables: "Független: a térfogat; függő: a nyomás.",
      control: "A hőmérséklet és a gáz mennyisége állandó (a fecskendő légmentes).",
      level: "otthon",
      reqLink: "4.2 Gázok – egyesített gáztörvény",
      safety: "A dugót ne nyomjuk túl erősen, hogy a fecskendő ne törjön. A nyomásmérőt ne használjuk a megengedett tartományon túl.",
      video: { search: "Boyle törvény fecskendő kísérlet nyomás térfogat" }
    },
    {
      id: "gz-exp3",
      title: "Ammónia és hidrogén-klorid diffúziója – fehér csapadék",
      goal: "Graham törvényének szemléltetése: a könnyebb gáz gyorsabban terjed.",
      tools: "Kb. 50 cm hosszú üvegcső, két vattadugó, tömény ammóniaoldat és tömény sósav (a laborban), Petri-csaba, védőszemüveg, füstelszívó.",
      steps: [
        "A cső egyik végére ammóniával, másik végére sósavval átitatott vattadugót helyezünk.",
        "A cső mindkét végét egyidejűleg lezárjuk, és megmérjük az időt.",
        "Figyeljük, hol jelenik meg a fehér ammónium-klorid csapadék.",
        "A csapadék helyéből következtetünk a két gáz relatív terjedési sebességére."
      ],
      observation: "A fehér NH₄Cl-csapadék nem a cső közepén, hanem a HCl-oldattal átitatott dugóhoz közelebb jelenik meg.",
      explanation: "Az NH₃ (M = 17,0 g/mol) √(36,5/17,0) ≈ 1,47-szer gyorsabban terjed, mint a HCl (M = 36,5 g/mol), ezért előbb éri el a cső közepét, és a találkozási pont a HCl oldala felé tolódik.",
      equation: "NH₃(g) + HCl(g) → NH₄Cl(s); v(NH₃)/v(HCl) = √(M(HCl)/M(NH₃))",
      variables: "Független: a gáz moláris tömege; függő: a terjedési távolság (a csapadék helye).",
      control: "Azonos hőmérséklet, azonos csőhossz, egyidejű indítás.",
      level: "bemutato",
      reqLink: "4.2 Gázok – diffúzió, Graham törvénye (emelt szint)",
      safety: "A tömény ammónia és a tömény sósav maró hatású, gőzeik légúti izgatók. A kísérletet kizárólag füstelszívóban, tanár felügyeletével szabad elvégezni; otthon SEMMILYEN körülmények között ne végezd!",
      video: { search: "ammónia hidrogénklorid diffúzió cső NH4Cl kísérlet" }
    }
  ],
  practice: [
    {
      id: "gz-p1", type: "mcq",
      q: "Mekkora 1 mol ideális gáz térfogata 25 °C-on, 101,3 kPa-on?",
      options: ["22,41 dm³", "24,5 dm³", "22,4 dm³", "25,0 dm³"],
      correct: 1,
      explain: "25 °C-on (298,15 K) Vₘ = RT/p = 24,5 dm³/mol. A 22,41 dm³ a 0 °C-hoz tartozik.",
      retry: "Nézd meg a két moláris térfogatot: 0 °C → 22,41, 25 °C → 24,5 dm³/mol."
    },
    {
      id: "gz-p2", type: "numeric",
      q: "Mekkora térfogatú 0,400 mol O₂ 25 °C-on, 101,3 kPa-on?",
      answer: 9.80, unit: "dm³", tolerance: 0.05,
      steps: [
        "1. Adatok, átváltás: n = 0,400 mol; a hőmérséklet 25 °C, ezért Vₘ = 24,5 dm³/mol; a nyomás 101,3 kPa.",
        "2. Összefüggés: V = n·Vₘ, mert Avogadro törvénye szerint a térfogat arányos az anyagmennyiséggel adott T, p mellett.",
        "3. Átrendezés: nem kell átrendezni, a képlet a térfogatot adja.",
        "4. Behelyettesítés: V = 0,400 mol · 24,5 dm³/mol = 9,80 dm³.",
        "5. Mértékegység-ellenőrzés: mol · (dm³/mol) = dm³.",
        "6. Kerekítés: 9,80 dm³ (három értékes jegy).",
        "7. Értelmezés: kevesebb mint fél mól gáz, ezért kevesebb, mint 12,25 dm³ – az eredmény észszerű."
      ],
      explain: "V = n·Vₘ = 0,400 · 24,5 = 9,80 dm³.",
      retry: "Ellenőrizd, hogy a 25 °C-hoz tartozó Vₘ-et használtad-e, és hogy a térfogat dm³-ben van."
    },
    {
      id: "gz-p3", type: "numeric",
      q: "Hány dm³ 5,60 g CO₂ 0 °C-on, 101,3 kPa-on? (M(CO₂) = 44,0 g/mol)",
      answer: 2.85, unit: "dm³", tolerance: 0.03,
      steps: [
        "1. Adatok, átváltás: m = 5,60 g; M = 44,0 g/mol; 0 °C-hoz Vₘ = 22,41 dm³/mol.",
        "2. Összefüggés: előbb n = m/M az anyagmennyiség, majd V = n·Vₘ a gáztérfogat.",
        "3. Átrendezés: n = m/M és V = (m/M)·Vₘ.",
        "4. Behelyettesítés: n = 5,60/44,0 = 0,1273 mol; V = 0,1273 · 22,41 = 2,852 dm³.",
        "5. Mértékegység-ellenőrzés: g/(g/mol) = mol; mol·(dm³/mol) = dm³.",
        "6. Kerekítés: 2,85 dm³.",
        "7. Értelmezés: 0 °C-on kisebb a moláris térfogat, ezért ugyanekkora anyagmennyiség kevesebb helyet foglal, mint 25 °C-on (2,85 < 3,12)."
      ],
      explain: "n = 5,60/44,0 = 0,1273 mol; V = 0,1273 · 22,41 = 2,85 dm³.",
      retry: "Két lépésben dolgozz: előbb grammból mol, csak utána molból térfogat. 0 °C-on 22,41 dm³/mol kell."
    },
    {
      id: "gz-p4", type: "numeric",
      q: "Mekkora nyomású 0,500 mol gáz, ha térfogata 10,0 dm³, hőmérséklete 300 K?",
      answer: 124.7, unit: "kPa", tolerance: 0.7,
      steps: [
        "1. Adatok, átváltás: n = 0,500 mol; V = 10,0 dm³; T = 300 K (már kelvinben); R = 8,314 kPa·dm³/(mol·K).",
        "2. Összefüggés: pV = nRT, mert az anyagmennyiség ismert, ezért nem használható a kétállapotos arány.",
        "3. Átrendezés: p = n·R·T/V.",
        "4. Behelyettesítés: p = 0,500 · 8,314 · 300 / 10,0 = 1247,1/10,0 = 124,71 kPa.",
        "5. Mértékegység-ellenőrzés: mol·[kPa·dm³/(mol·K)]·K/dm³ = kPa.",
        "6. Kerekítés: 124,7 kPa ≈ 125 kPa.",
        "7. Értelmezés: kissé nagyobb a normál légköri nyomásnál (101,3 kPa), ami az 5 dm³/mol körüli sűrűség mellett várható."
      ],
      explain: "p = nRT/V = 0,500 · 8,314 · 300 / 10,0 = 124,7 kPa.",
      retry: "Használd az R = 8,314 kPa·dm³/(mol·K) alakot, és ne váltsd a térfogatot m³-re."
    },
    {
      id: "gz-p5", type: "numeric",
      q: "3,00 dm³ gáz 27 °C-on (300 K), 100 kPa nyomáson 1,50 dm³-re zsugorodik és 127 °C-ra (400 K) melegszik. Mennyi az új nyomás?",
      answer: 266.7, unit: "kPa", tolerance: 2,
      steps: [
        "1. Adatok, átváltás: p₁ = 100 kPa; V₁ = 3,00 dm³; T₁ = 300 K; V₂ = 1,50 dm³; T₂ = 400 K; n változatlan.",
        "2. Összefüggés: p₁V₁/T₁ = p₂V₂/T₂, mert ugyanannyi gáz két állapotát hasonlítjuk össze.",
        "3. Átrendezés: p₂ = p₁·V₁·T₂/(T₁·V₂).",
        "4. Behelyettesítés: p₂ = 100 · 3,00 · 400/(300 · 1,50) = 120000/450 = 266,7 kPa.",
        "5. Mértékegység-ellenőrzés: kPa·dm³·K/(K·dm³) = kPa.",
        "6. Kerekítés: 266,7 kPa ≈ 2,67·10² kPa.",
        "7. Értelmezés: a térfogat felezése duplázza, a hevítés 4/3-szörösére növeli a nyomást: 100·2·(4/3) = 267 kPa."
      ],
      explain: "p₂ = 100 · (3,00/1,50) · (400/300) = 266,7 kPa.",
      retry: "A két hatást szorozd, ne add össze: p₂ = p₁·(V₁/V₂)·(T₂/T₁)."
    },
    {
      id: "gz-p6", type: "numeric",
      q: "Mekkora a CO₂ sűrűsége 25 °C-on, 101,3 kPa-on? (M = 44,0 g/mol)",
      answer: 1.80, unit: "g/dm³", tolerance: 0.02,
      steps: [
        "1. Adatok, átváltás: M = 44,0 g/mol; 25 °C-on Vₘ = 24,5 dm³/mol.",
        "2. Összefüggés: ρ = M/Vₘ, mert egy mól gáz tömege M, térfogata Vₘ.",
        "3. Átrendezés: nem szükséges.",
        "4. Behelyettesítés: ρ = 44,0/24,5 = 1,7959 g/dm³.",
        "5. Mértékegység-ellenőrzés: (g/mol)/(dm³/mol) = g/dm³.",
        "6. Kerekítés: 1,80 g/dm³.",
        "7. Értelmezés: a levegő sűrűsége kb. 29,0/24,5 = 1,18 g/dm³, tehát a CO₂ nehezebb és leülepszik."
      ],
      explain: "ρ = M/Vₘ = 44,0/24,5 = 1,80 g/dm³.",
      retry: "A gáz sűrűségét mindig a megfelelő hőmérséklethez tartozó Vₘ-mel oszd."
    },
    {
      id: "gz-p7", type: "numeric",
      q: "Egy ismeretlen gáz sűrűsége 25 °C-on, 101,3 kPa-on 1,43 g/dm³. Mennyi a moláris tömege?",
      answer: 35.0, unit: "g/mol", tolerance: 0.3,
      steps: [
        "1. Adatok, átváltás: ρ = 1,43 g/dm³; Vₘ = 24,5 dm³/mol (25 °C, 101,3 kPa).",
        "2. Összefüggés: ρ = M/Vₘ, tehát a moláris tömeg a sűrűség és a moláris térfogat szorzata.",
        "3. Átrendezés: M = ρ·Vₘ.",
        "4. Behelyettesítés: M = 1,43 g/dm³ · 24,5 dm³/mol = 35,035 g/mol.",
        "5. Mértékegység-ellenőrzés: (g/dm³)·(dm³/mol) = g/mol.",
        "6. Kerekítés: 35,0 g/mol.",
        "7. Értelmezés: a kapott érték közel van a Cl₂ (70,9 g/mol) feléhez, de pontosan egyik gyakori gáznak sem felel meg – a mérés pontatlansága vagy gázelegy is lehet az ok."
      ],
      explain: "M = ρ·Vₘ = 1,43 · 24,5 = 35,0 g/mol.",
      retry: "Ne ossz, hanem szorozz: M = ρ·Vₘ. A mértékegységek is ezt mutatják."
    },
    {
      id: "gz-p8", type: "numeric",
      q: "A száraz levegő 78 térfogat% N₂-t, 21 térfogat% O₂-t és 1 térfogat% Ar-t tartalmaz. Mennyi az átlagos moláris tömege? (M(N₂) = 28,0; M(O₂) = 32,0; M(Ar) = 39,9 g/mol)",
      answer: 29.0, unit: "g/mol", tolerance: 0.15,
      steps: [
        "1. Adatok, átváltás: φ(N₂) = 78% → x = 0,78; φ(O₂) = 21% → x = 0,21; φ(Ar) = 1% → x = 0,01.",
        "2. Összefüggés: ideális gázelegyben a térfogatszázalék = mólszázalék, ezért M(átlag) = Σ xᵢMᵢ.",
        "3. Átrendezés: a százalékokat törre alakítjuk: xᵢ = φᵢ/100.",
        "4. Behelyettesítés: M(átlag) = 0,78·28,0 + 0,21·32,0 + 0,01·39,9 = 21,84 + 6,72 + 0,399 = 28,959 g/mol.",
        "5. Mértékegység-ellenőrzés: Σ(xᵢ·Mᵢ) = g/mol, mert a móltört dimenzionálatlan.",
        "6. Kerekítés: 29,0 g/mol.",
        "7. Értelmezés: az eredmény a három moláris tömeg közé esik, és közelebb van a N₂-éhez, mert az van legnagyobb arányban."
      ],
      explain: "M(átlag) = 0,78·28,0 + 0,21·32,0 + 0,01·39,9 ≈ 29,0 g/mol.",
      retry: "Móltörttel súlyozz, ne tömegszázalékkal; a móltörök összege legyen 1,00."
    },
    {
      id: "gz-p9", type: "numeric",
      q: "Mekkora az oxigén parciális nyomása a levegőben, ha x(O₂) = 0,21 és az össznyomás 101,3 kPa?",
      answer: 21.3, unit: "kPa", tolerance: 0.15,
      steps: [
        "1. Adatok, átváltás: x(O₂) = 0,21 (dimenzionálatlan); p(össz) = 101,3 kPa.",
        "2. Összefüggés: Dalton törvénye szerint pᵢ = xᵢ·p(össz).",
        "3. Átrendezés: nem szükséges, a képlet a parciális nyomást adja.",
        "4. Behelyettesítés: p(O₂) = 0,21 · 101,3 kPa = 21,273 kPa.",
        "5. Mértékegység-ellenőrzés: 1 · kPa = kPa.",
        "6. Kerekítés: 21,3 kPa.",
        "7. Értelmezés: a többi gáz parciális nyomása 101,3 − 21,3 = 80,0 kPa, tehát az ellenőrzés rendben van."
      ],
      explain: "p(O₂) = 0,21 · 101,3 = 21,3 kPa.",
      retry: "A móltörtszettel szorozd az össznyomást; a parciális nyomások összege adja vissza p(össz)-t."
    },
    {
      id: "gz-p10", type: "numeric",
      q: "Hányszor gyorsabban terjed az NH₃ (M = 17,0 g/mol), mint a HCl (M = 36,5 g/mol)?",
      answer: 1.47, unit: "szer", tolerance: 0.02,
      steps: [
        "1. Adatok, átváltás: M(NH₃) = 17,0 g/mol; M(HCl) = 36,5 g/mol; azonos hőmérséklet.",
        "2. Összefüggés: Graham törvénye v₁/v₂ = √(M₂/M₁), mert a sebesség fordítottan arányos a moláris tömeg négyzetgyökével.",
        "3. Átrendezés: a képlet már a keresett sebességarányt adja; a nehezebb gáz M-e kerül a számlálóba.",
        "4. Behelyettesítés: v(NH₃)/v(HCl) = √(36,5/17,0) = √2,147 = 1,465.",
        "5. Mértékegység-ellenőrzés: √[(g/mol)/(g/mol)] = 1, tehát az arány dimenzionálatlan.",
        "6. Kerekítés: 1,47-szer.",
        "7. Értelmezés: az ammónia gyorsabban jut el a cső közepéig, ezért a NH₄Cl-csapadék a HCl végéhez közelebb képződik."
      ],
      explain: "v(NH₃)/v(HCl) = √(36,5/17,0) ≈ 1,47.",
      retry: "Ne fordítsd meg a gyököt: a kisebb moláris tömegű gáz a gyorsabb, tehát az arány > 1."
    },
    {
      id: "gz-p11", type: "text",
      qHtml: "<table class=\"mini-table\"><tr><th>p (kPa)</th><th>V (dm³)</th></tr><tr><td>100</td><td>4,00</td></tr><tr><td>125</td><td>3,20</td></tr><tr><td>200</td><td>2,00</td></tr><tr><td>250</td><td>1,60</td></tr></table>",
      q: "Egy gáz nyomását és térfogatát mérték állandó hőmérsékleten. Az adatok a táblázatban láthatók. Milyen összefüggést igazolnak, és mekkora lesz a térfogat 400 kPa nyomáson?",
      answer: "Minden sorban p·V = 400 kPa·dm³ (100·4,00 = 125·3,20 = 200·2,00 = 250·1,60 = 400). Ez a Boyle–Mariotte-törvény: állandó hőmérsékleten és anyagmennyiség mellett a nyomás fordítottan arányos a térfogattal. 400 kPa-on V = (p·V)/p = 400/400 = 1,00 dm³.",
      keywords: ["pV", "400", "fordított arány", "1,00 dm³", "Boyle"],
      accept: ["p·V állandó, V = 1,00 dm³", "Boyle-törvény; 1 dm³"],
      explain: "A szorzat minden mérési pontban 400 kPa·dm³; a hiányzó térfogat ebből 1,00 dm³.",
      retry: "Szorozd össze az egyes sorok adatait, és keresd a közös értéket."
    },
    {
      id: "gz-p12", type: "text",
      qHtml: "<table class=\"mini-table\"><tr><th>t (°C)</th><th>V (dm³)</th></tr><tr><td>27</td><td>3,00</td></tr><tr><td>77</td><td>3,50</td></tr><tr><td>127</td><td>4,00</td></tr></table>",
      q: "Állandó nyomáson mérték egy gáz térfogatát a hőmérséklet függvényében (lásd táblázat). Milyen összefüggés igazolható, és milyen hőmérséklethez tartozna elméletileg a V = 0 térfogat?",
      answer: "Kelvinben T = 300, 350, 400 K, és V/T = 3,00/300 = 3,50/350 = 4,00/400 = 0,0100 dm³/K. Ez a Charles-törvény: állandó nyomáson a térfogat egyenesen arányos a abszolút hőmérséklettel. V = 0-nál T = 0 K, azaz −273,15 °C (az abszolút nullapont). Celsius-fokban a pontok nem egyenesre esnének, ezért kell kelvinre váltani.",
      keywords: ["300 K", "0,0100", "arányos", "0 K", "−273,15 °C", "Charles"],
      accept: ["V/T állandó; az abszolút nullapont −273 °C", "Charles-törvény, 0 K"],
      explain: "A hőmérsékletet kelvinben kell értelmezni; a V = 0 extrapoláció az abszolút nullapontot adja.",
      retry: "Először add hozzá 273,15-öt minden hőmérséklethez, majd számold ki V/T-t."
    },
    {
      id: "gz-p13", type: "numeric",
      q: "2,00 g, 95,0 tömeg% tisztaságú mészkő (CaCO₃) hevítéskor mennyi CO₂ keletkezik 25 °C-on, 101,3 kPa-on? (M(CaCO₃) = 100,1 g/mol; CaCO₃ → CaO + CO₂)",
      answer: 0.465, unit: "dm³", tolerance: 0.006,
      steps: [
        "1. Adatok, átváltás: m(minta) = 2,00 g; w = 95,0% = 0,950; M(CaCO₃) = 100,1 g/mol; Vₘ = 24,5 dm³/mol.",
        "2. Összefüggés: m(CaCO₃) = w·m(minta); n = m/M az anyagmennyiség; a rendezett egyenlet szerint n(CO₂) = n(CaCO₃); V = n·Vₘ.",
        "3. Átrendezés: V = [w·m(minta)/M]·Vₘ.",
        "4. Behelyettesítés: m(CaCO₃) = 0,950 · 2,00 = 1,90 g; n = 1,90/100,1 = 0,01898 mol; V = 0,01898 · 24,5 = 0,465 dm³.",
        "5. Mértékegység-ellenőrzés: g/(g/mol) = mol; mol·(dm³/mol) = dm³.",
        "6. Kerekítés: 0,465 dm³, azaz 465 cm³.",
        "7. Értelmezés: a szennyező anyag nem ad gázt, ezért a tiszta mészkő tömege alapján számoltunk; így kevesebb CO₂ keletkezik, mint 2,00 g tiszta CaCO₃-ból (0,490 dm³)."
      ],
      explain: "m(CaCO₃) = 0,950·2,00 = 1,90 g → n = 0,01898 mol → V = 0,01898·24,5 = 0,465 dm³.",
      retry: "Először szorozd be a mintát a tisztasági tényezővel, csak utána válts anyagmennyiségre."
    },
    {
      id: "gz-p14", type: "text",
      q: "Magyarázd meg, miért tér el a valóságos gáz az ideális modelltől, és mit jelent a Z = 0,97 érték!",
      answer: "Az ideális modell feltételezi, hogy a részecskék pontszerűek és nem hatnak egymásra. A valóságban van saját térfogatuk és vonzzák egymást, főleg nagy nyomáson és alacsony hőmérsékleten. A Z = pV/(nRT) kompresszibilitási tényező ideális gázra 1. A Z = 0,97 < 1 azt jelenti, hogy a mért nyomás kisebb az ideálisnál, tehát a vonzó kölcsönhatás dominál; a modell 3%-kal túlbecsülné a nyomást.",
      keywords: ["saját térfogat", "vonzás", "Z", "0,97", "kisebb nyomás"],
      accept: ["Z < 1: vonzás dominál; a gáz sűrűbb/könnyebben nyomható", "A modell túlbecsüli a nyomást"],
      explain: "A két korrekció (a és b) a van der Waals-egyenletben jelenik meg; Z < 1 esetén a vonzás az erősebb.",
      retry: "Gondolj a Z definíciójára: pV/(nRT). Ha kisebb, mint 1, a tényleges nyomás kisebb az ideálisnál."
    }
  ],
  pretest: [
    {
      id: "gz-d1", type: "mcq",
      q: "Melyik a hőmérséklet SI-mértékegysége a gáztörvényekben?",
      options: ["°C", "K", "kPa", "dm³"],
      correct: 1,
      explain: "A gáztörvényekben a hőmérsékletet kelvinben mérjük: T = t + 273,15.",
      retry: "A Celsius-fok nem abszolút skála; a gáz térfogata a kelvinben mért hőmérséklettel arányos."
    },
    {
      id: "gz-d2", type: "numeric",
      q: "Mekkora térfogatú 0,200 mol gáz 25 °C-on, 101,3 kPa-on?",
      answer: 4.90, unit: "dm³", tolerance: 0.05,
      steps: [
        "1. Adatok: n = 0,200 mol; 25 °C-hoz Vₘ = 24,5 dm³/mol.",
        "2. Összefüggés: V = n·Vₘ (Avogadro törvénye).",
        "3. Átrendezés: nem kell.",
        "4. Behelyettesítés: V = 0,200 · 24,5 = 4,90 dm³.",
        "5. Mértékegység: mol·dm³/mol = dm³.",
        "6. Kerekítés: 4,90 dm³.",
        "7. Értelmezés: a moláris térfogat ötöde, tehát az eredmény észszerű."
      ],
      explain: "V = 0,200 · 24,5 = 4,90 dm³.",
      retry: "A 25 °C-hoz tartozó moláris térfogat 24,5 dm³/mol."
    },
    {
      id: "gz-d3", type: "mcq",
      q: "Mi történik a gáz nyomásával, ha térfogatát állandó hőmérsékleten megfelezzük?",
      options: ["Feleződik", "Nem változik", "Megduplázódik", "Negyedére csökken"],
      correct: 2,
      explain: "Boyle törvénye szerint p·V = állandó, tehát a térfogat felezésekor a nyomás duplázódik.",
      retry: "Fordított arányosság: amelyik térfogat feleződik, a nyomás kétszeresére nő."
    },
    {
      id: "gz-d4", type: "text",
      q: "Mit jelent az, hogy egy gázelegyben az O₂ térfogatszázaléka 21%?",
      answer: "Azt, hogy a teljes gáztérfogat 21%-át az oxigén teszi ki. Ideális gázelegyben ez egyben 21 mol%-ot is jelent, tehát a móltört x(O₂) = 0,21; ebből a parciális nyomás p(O₂) = 0,21·p(össz).",
      keywords: ["térfogat 21%", "mol%", "móltört", "parciális"],
      explain: "A térfogatszázalék és a mólszázalék ideális gázra megegyezik.",
      retry: "Gondolj Avogadro törvényére: azonos T, p mellett a térfogatarány = részecskearány."
    },
    {
      id: "gz-d5", type: "text",
      q: "Mi a különbség az ideális és a reális gáz között?",
      answer: "Az ideális gáz modellben a részecskék pontszerűek és nem hatnak egymásra, így pontosan teljesül a pV = nRT. A reális gáznak van saját térfogata és vonzó kölcsönhatása, ezért nagy nyomáson és alacsony hőmérsékleten eltér az ideálistól; ezt a Z tényezővel vagy a van der Waals-egyenlettel írjuk le.",
      keywords: ["pontszerű", "kölcsönhatás", "pV = nRT", "eltérés"],
      explain: "A modell akkor jó, ha a részecskék távol vannak egymástól.",
      retry: "Két feltétel: nincs saját térfogat és nincs kölcsönhatás – a valóságban mindkettő van."
    }
  ],
  recall: [
    { id: "gz-r1", lessonId: "gazok-l1", q: "Mennyi a moláris térfogat 25 °C-on és 0 °C-on?", a: "24,5 dm³/mol, illetve 22,41 dm³/mol (101,3 kPa-on).", accept: ["24,5 és 22,41 dm³/mol", "24,5 dm3/mol; 22,41 dm3/mol"] },
    { id: "gz-r2", lessonId: "gazok-l1", q: "Hogyan számolod az anyagmennyiséget gáztérfogatból?", a: "n = V/Vₘ, ahol Vₘ a megadott hőmérséklethez tartozó moláris térfogat.", accept: ["n = V/24,5", "n = V/Vm"] },
    { id: "gz-r3", lessonId: "gazok-l2", q: "Mi az ideális gáz egyenlete és az R értéke?", a: "pV = nRT, ahol R = 8,314 J/(mol·K) = 8,314 kPa·dm³/(mol·K).", accept: ["pV=nRT; R=8,314", "pV = nRT, R = 8,314 J/molK"] },
    { id: "gz-r4", lessonId: "gazok-l2", q: "Mikor igaz a p₁V₁/T₁ = p₂V₂/T₂?", a: "Ha az anyagmennyiség állandó, csak p, V és T változik.", accept: ["állandó n mellett", "nincs anyagveszteség"] },
    { id: "gz-r5", lessonId: "gazok-l3", q: "Hogyan kapsz moláris tömeget a gáz sűrűségéből?", a: "M = ρ·Vₘ, ahol ρ g/dm³, Vₘ dm³/mol.", accept: ["M = rho * Vm", "M = ρ Vm"] },
    { id: "gz-r6", lessonId: "gazok-l4", q: "Mi a parciális nyomás képlete Dalton szerint?", a: "pᵢ = xᵢ·p(össz), és a parciális nyomások összege p(össz).", accept: ["pi = xi p", "p_i = x_i * p_ossz"] },
    { id: "gz-r7", lessonId: "gazok-l4", q: "Hogyan viszonyul egymáshoz két gáz diffúziós sebessége?", a: "v₁/v₂ = √(M₂/M₁), a könnyebb gáz gyorsabb.", accept: ["v1/v2 = sqrt(M2/M1)", "fordítottan arányos a gyök Moláris tömeggel"] },
    { id: "gz-r8", lessonId: "gazok-l5", q: "Mit mér a Z = pV/(nRT) tényező?", a: "A reális gáz ideálistól való eltérését; ideális gázra Z = 1, Z < 1 esetén a vonzás dominál.", accept: ["kompresszibilitási tényező", "Z=1 ideálisra"] }
  ]
};
