/* Források: 2024-es emelt szintű követelmény – 4.3 Oldatok, elegyek, keverékek (helyi forrás (2.0: nem mellékelt), 3567–3659. sor);
   V_Koncentrációszámítás_ELTE_Szalai István.pdf; V_Koncentrációszámítás_2_ELTE_Szalai István_pdf.pdf;
   VII_Szamolas_Keverékek_ELTE_Bánóczi Zoltán.pdf; VII_Sztöciometria (keverékek) 2_ELTE_Szalai István_pdf.pdf;
   helyi forrás (2.0: nem mellékelt). */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["oldatok"] = {
  intro: "Az oldatok számításai az emelt érettségi leggyakoribb feladattípusai. A trükk mindig ugyanaz: először el kell dönteni, milyen egységben van megadva az összetétel (tömeg%, mol/dm³, móltört, tömegkoncentráció), és csak utána szabad átváltani. A mol és a moláris tömeg fogalmát itt is az <a href=\"#/tananyag/anyagmennyiseg\">anyagmennyiség</a> leckéből használjuk.",
  meta: {
    level: "emelt",
    estimatedMinutes: 180,
    objectives: [
      "Megkülönbözteted az oldatot, az oldószert és az oldott anyagot, és értelmezed az oldhatóságot.",
      "Átváltod a tömegszázalék, térfogatszázalék, móltört, tömeg- és molkoncentráció értékeit.",
      "Elkészítesz oldatot szilárd anyagból, hígítással, keveréssel és töményítéssel.",
      "Értelmezed az oldhatósági görbéket, a kristályosítást és az oldáshő viszonyait.",
      "Magyarázod az elektrolitok vezetőképességét és oldatokkal kapcsolatos mérleget készítesz."
    ],
    prerequisites: [
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "Az n = m/M és a molkoncentráció fogalma nélkül egyetlen oldatszámítás sem megoldható." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A rácsenergia, hidratáció és ion–dipól kölcsönhatás itt magyarázza az oldódást." }
    ],
    overview: [
      "1. lecke: oldat, oldhatóság, telített oldat, oldhatósági görbék, kristályosítás.",
      "2. lecke: összetételi adatok és egységek – tömeg%, térfogat%, móltört, γ és c.",
      "3. lecke: oldatkészítés, hígítás, keverés, töményítés, kristályvizes só.",
      "4. lecke: oldáshő, rácsenergia, hidratáció, elektrolitok, vezetőképesség.",
      "5. lecke: tömeg- és anyagmérleg, többlépéses feladatok."
    ],
    route: [
      "1. Ismételd át az anyagmennyiséget és a moláris tömeget.",
      "2. Tanuld meg az öt koncentráció-fogalmat és átváltásaikat.",
      "3. Gyakorold a hígítást, keverést és az oldat készítését.",
      "4. Nézd át az oldhatósági görbéket és a kristályosítást.",
      "5. Végül oldd meg a tömeg- és anyagmérleges összetett feladatokat."
    ],
    sources: [
      { label: "2024-es emelt követelmény – 4.3 Oldatok, elegyek, keverékek", path: "helyi forrás (2.0: nem mellékelt)", covers: "4.3 Oldatok, 3567–3659. sor: összetétel, koncentráció, oldhatóság, oldatkészítés." },
      { label: "V_Koncentrációszámítás_ELTE_Szalai István.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kidolgozott koncentrációszámítások." },
      { label: "V_Koncentrációszámítás_2_ELTE_Szalai István_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Érettségi típusú oldatfeladatok." },
      { label: "VII_Szamolas_Keverékek_ELTE_Bánóczi Zoltán.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Keverékek, oldatok összetételének számítása." },
      { label: "altalanos_kemia.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldatok fogalma, oldódás energetikája, elektrolitok." }
    ]
  },
  sections: [
    {
      id: "oldatok-l1",
      title: "Oldat, oldhatóság, telítettség és kristályosítás",
      minutes: 28,
      objectives: [
        "Definiálod az oldatot, az oldószert és az oldott anyagot.",
        "Átváltod a kétféle oldhatósági adatot egymásba.",
        "Értelmezed az oldhatósági görbét és a kristályosítást."
      ],
      prerequisites: ["Tömegszázalék fogalma", "Kristályvíz (anyagmennyiség)"],
      html: `
        <p>Az <b>oldat</b> homogén (egy fázisú) keverék, amely legalább két anyagból áll. A nagyobb mennyiségű, a halmazállapotot meghatározó komponens az <b>oldószer</b>, a másik (vagy többi) komponens az <b>oldott anyag</b>. Vizes oldatnál az oldószer a víz, oldott anyag lehet só, cukor, sav, lúg vagy gáz (pl. CO₂).</p>
        <p>Az <b>oldhatóság</b> azt mondja meg, hogy adott hőmérsékleten mennyi oldott anyag tud eloldódni egy adott mennyiségű oldószerben. A hivatalos követelmény két megadási módot különböztet meg:</p>
        <div class="formula-block">S = m(oldott anyag) / m(oldószer) · 100 &nbsp; [g/100 g oldószer] &nbsp; vagy &nbsp; w = m(oldott anyag) / m(oldat) · 100%</div>
        <ul>
          <li><b>Híg oldat:</b> kevesebb oldott anyag van benne, mint amennyit az oldószer felvenne.</li>
          <li><b>Telített oldat:</b> az oldószer maximális mennyiségű oldott anyagot tartalmaz adott hőmérsékleten; a felesleg szilárd fázisként jelen lehet.</li>
          <li><b>Túltelített oldat:</b> több oldott anyagot tartalmaz, mint amennyit a hőmérséklet indokolna – instabil, kis kristállyal vagy rázással a felesleg kiválik.</li>
        </ul>
        <p>A legtöbb szilárd anyag oldhatósága <b>nő a hőmérséklettel</b> (pl. KNO₃), de vannak kivételek (pl. a Ca(OH)₂ oldhatósága csökken). Gázok oldhatósága általában <b>csökken</b> melegítéssel, és nő a nyomással (szénsavas üdítő).</p>
        <h4>Kidolgozott példa – oldhatóságból tömegszázalék</h4>
        <p>A NaCl oldhatósága 20 °C-on 36,0 g/100 g víz. Mennyi a telített oldat tömegszázaléka?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> m(NaCl) = 36,0 g; m(víz) = 100 g; tehát m(oldat) = 136 g.</div>
          <div><b>2. Összefüggés:</b> w = m(oldott anyag)/m(oldat) · 100%, mert a tömegszázalék az oldat egészére vonatkozik.</div>
          <div><b>3. Átrendezés:</b> előbb az oldat tömegét kell összeadni: m(oldat) = m(oldószer) + m(oldott anyag).</div>
          <div><b>4. Behelyettesítés:</b> w = 36,0 / 136 · 100% = 26,47%.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> g/g · 100% = %, tehát a hányados dimenzionálatlan.</div>
          <div><b>6. Kerekítés:</b> 26,5 tömeg%.</div>
          <div><b>7. Értelmezés:</b> 100 g telített sóoldatban kb. 26,5 g NaCl és 73,5 g víz van.</div>
        </div>
        <h4>Kidolgozott példa – tömegszázalékból oldhatóság</h4>
        <p>Egy telített oldat 26,5 tömeg% NaCl-ot tartalmaz. Mennyi ez g/100 g vízben?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> w = 26,5% = 0,265. Válasszunk 100 g oldatot: ekkor m(NaCl) = 26,5 g, m(víz) = 73,5 g.</div>
          <div><b>2. Összefüggés:</b> S = m(oldott anyag)/m(oldószer) · 100, mert az oldhatóságot az oldószerre vonatkoztatjuk.</div>
          <div><b>3. Átrendezés:</b> az oldószer tömegét az oldat tömegéből vonjuk ki: m(oldószer) = (1 − w)·m(oldat).</div>
          <div><b>4. Behelyettesítés:</b> S = 26,5 / 73,5 · 100 = 36,05 g/100 g víz.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> (g/g)·100 = g/100 g oldószer.</div>
          <div><b>6. Kerekítés:</b> 36,0 g/100 g víz.</div>
          <div><b>7. Értelmezés:</b> visszakaptuk a kiinduló adatot, tehát a kétféle megadás egymásba átváltó.</div>
        </div>
        <h4>Kristályosítás <span class="badge badge-brand">EMELT</span></h4>
        <p>Ha egy telített oldatot lehűtünk, az oldhatóság csökken, és a felesleg <b>kristályosodik</b>. Ha a kristály <b>kristályvizet</b> tartalmaz (pl. CuSO₄·5H₂O), akkor a kristályvíz is az oldószerből vonódik ki – ezt az anyagmérlegnél figyelembe kell venni.</p>
        <p><b>Kidolgozott példa:</b> 100 g vízben 60 °C-on 60,0 g CuSO₄ oldódik. A oldhatóság 20 °C-on 20,0 g/100 g víz. Mennyi CuSO₄·5H₂O kristály válik ki? (A kristályvíz tömege a hidrát 36,1%-a; az adatokat a feladat adja.)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> m(CuSO₄)₀ = 60,0 g; m(víz)₀ = 100 g; S(20 °C) = 20,0 g/100 g víz; w(kristályvíz) = 0,361, tehát w(CuSO₄) = 0,639 a kristályban.</div>
          <div><b>2. Összefüggés:</b> két mérleg: a CuSO₄-é és a vízé. Ha x a kivált kristály tömege, akkor a kristály 0,639x CuSO₄-ot és 0,361x vizet von ki az oldatból.</div>
          <div><b>3. Átrendezés:</b> oldott CuSO₄ 20 °C-on = 60,0 − 0,639x; a megmaradt víz = 100 − 0,361x. Telítettség: (60,0 − 0,639x)/(100 − 0,361x) = 20,0/100.</div>
          <div><b>4. Behelyettesítés:</b> 60,0 − 0,639x = 0,200·(100 − 0,361x) = 20,0 − 0,0722x; tehát 40,0 = 0,5668x, x = 70,6 g.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> minden tömeg g-ban, a hányados g/g, tehát a mérleg egységei konzisztensek.</div>
          <div><b>6. Kerekítés:</b> 70,6 g kristály.</div>
          <div><b>7. Értelmezés:</b> ellenőrzés: oldott CuSO₄ = 60,0 − 45,1 = 14,9 g, víz = 100 − 25,5 = 74,5 g, és 14,9/74,5·100 = 20,0 g/100 g víz ✓.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a kristályosodásnál csak a sót vonja ki az oldatból, a kristályvizet nem. Kristályvizes só esetén a víz tömege is csökken, ezért a telítettséget a <i>maradék</i> vízre kell vonatkoztatni.</div>
      `,
      commonMistakes: [
        { mistake: "A telítettséget a telített oldat tömegére vonatkoztatja oldhatóságként.", why: "Az S = g/100 g oldószer, a w = g/100 g oldat; a nevezők különböznek." },
        { mistake: "A túltelített oldatot stabilnak tartja.", why: "A túltelített oldat instabil: kis kristály vagy rázás hatására a felesleg kiválik." },
        { mistake: "Kristályosításkor figyelmen kívül hagyja a kristályvizet.", why: "A hidrát kristályvíze az oldószerből származik, ezért a maradék víz kevesebb, mint a kiinduló." },
        { mistake: "Azt állítja, minden szilárd anyag oldhatósága nő a hőmérséklettel.", why: "Többségében igaz, de van kivétel (pl. Ca(OH)₂); a gázok oldhatósága pedig csökken melegítéssel." }
      ],
      summary: [
        "Az oldat homogén keverék: oldószer + oldott anyag.",
        "Telített: maximum oldott anyag; túltelített: instabil, kiválásra hajlamos.",
        "S [g/100 g víz] és w [tömeg%] egymásba átválthatók.",
        "A legtöbb szilárd anyag oldhatósága nő, a gázoké csökken hőmérséklettel.",
        "Kristályvizes só kiválásakor a víz tömege is csökken."
      ],
      selfCheck: [
        "Mi a különbség az oldhatóság és a tömegszázalék nevezője között?",
        "Mi történik egy túltelített oldattal, ha belehelyezel egy kristályt?",
        "Miért válik ki só a telített oldatból hűtéskor?",
        "Mennyiben más a kristályosítás kristályvizes só esetén?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.3 Oldatok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldhatóság megadása, telített oldat, oldhatósági görbék (3573–3581., 3634–3636. sor)." },
        { label: "V_Koncentrációszámítás_ELTE_Szalai István.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldhatósági adatok átváltása." },
        { label: "altalanos_kemia.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Telítettség, kristályosodás, kristályvíz." }
      ]
    },
    {
      id: "oldatok-l2",
      title: "Tömegszázalék, térfogatszázalék, móltört és koncentrációk",
      minutes: 30,
      objectives: [
        "Felsorolod az öt leggyakoribb összetételi adatot és mértékegységüket.",
        "Átváltod a tömegszázalékot molkoncentrációba sűrűség segítségével.",
        "Kiszámolod az ionok koncentrációját egy elektrolitoldatban."
      ],
      prerequisites: ["Oldhatóság és tömegszázalék", "Moláris tömeg"],
      html: `
        <p>A hivatalos követelmény öt különböző mennyiséget kér. Ezeket érdemes egy táblázatban tartani:</p>
        <table class="mini-table">
          <tr><th>Mennyiség</th><th>Jel</th><th>Képlet</th><th>Egység</th></tr>
          <tr><td>tömegszázalék</td><td>w</td><td>m(B)/m · 100%</td><td>%</td></tr>
          <tr><td>térfogatszázalék</td><td>φ</td><td>V(B)/V · 100%</td><td>%</td></tr>
          <tr><td>anyagmennyiség-százalék</td><td>—</td><td>n(B)/n · 100%</td><td>%</td></tr>
          <tr><td>móltört (emelt)</td><td>x</td><td>n(B)/n</td><td>—</td></tr>
          <tr><td>molkoncentráció</td><td>c</td><td>n(B)/V<sub>oldat</sub></td><td>mol/dm³</td></tr>
          <tr><td>tömegkoncentráció (emelt)</td><td>γ</td><td>m(B)/V<sub>oldat</sub></td><td>g/dm³</td></tr>
        </table>
        <div class="formula-block">w = m(B)/m &nbsp; φ = V(B)/V &nbsp; x = n(B)/n &nbsp; γ = m(B)/V<sub>oldat</sub> &nbsp; c = n(B)/V<sub>oldat</sub></div>
        <p>Az emelt szinten megjelenő <b>tömegtört</b> (w), <b>térfogattört</b> (φ) és <b>anyagmennyiségtört</b> (x) ugyanazok az arányok, csak szorzó nélkül (0 és 1 között). A térfogatszázalékot a követelmény gázelegyekre, a tömegszázalékot folyadékelegyekre és porkeverékekre kéri alkalmazni.</p>
        <p><b>Kapcsolatok:</b> γ = c · M, illetve c = γ / M. A molkoncentráció és a tömegszázalék közötti átváltáshoz az oldat <b>sűrűségére</b> van szükség: 1 dm³ oldat tömege ρ · 1000 cm³.</p>
        <div class="callout"><b>Gyakori hiba:</b> a molkoncentráció nevezőjébe a hozzáöntött víz térfogatát teszi. A c = n/V<sub>oldat</sub> képletben mindig a <b>kész oldat</b> térfogata szerepel, nem az oldószeré.</div>
        <h4>Kidolgozott példa – tömegszázalékból molkoncentráció és móltört</h4>
        <p>Egy 10,0 tömeg% NaCl-oldat sűrűsége 1,07 g/cm³. Mennyi a tömegkoncentráció, a molkoncentráció és a NaCl móltörtje? (M(NaCl) = 58,44; M(H₂O) = 18,02 g/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> w = 0,100; ρ = 1,07 g/cm³; V<sub>oldat</sub> = 1,00 dm³ = 1000 cm³; M(NaCl) = 58,44 g/mol; M(H₂O) = 18,02 g/mol.</div>
          <div><b>2. Összefüggés:</b> m(oldat) = ρ·V; m(NaCl) = w·m(oldat); γ = m(B)/V<sub>oldat</sub>; c = γ/M; a móltörthöz n(B) = m(B)/M és x(B) = n(B)/n(összes).</div>
          <div><b>3. Átrendezés:</b> c = w·ρ·1000/M (ha ρ g/cm³-ben van), és x = [w/M(B)] / [w/M(B) + (1−w)/M(oldószer)].</div>
          <div><b>4. Behelyettesítés:</b> m(oldat) = 1,07·1000 = 1070 g; m(NaCl) = 0,100·1070 = 107 g; γ = 107/1,00 = 107 g/dm³; c = 107/58,44 = 1,83 mol/dm³. Móltört: 100 g oldatra n(NaCl) = 10,0/58,44 = 0,171 mol, n(H₂O) = 90,0/18,02 = 4,995 mol, x = 0,171/(0,171+4,995) = 0,0331.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> (g/cm³)·cm³ = g; g/dm³ ÷ (g/mol) = mol/dm³; a móltört dimenzionálatlan.</div>
          <div><b>6. Kerekítés:</b> γ = 107 g/dm³; c = 1,83 mol/dm³; x = 0,0331.</div>
          <div><b>7. Értelmezés:</b> az 1,83 mol/dm³ kb. 1,8-szeres mol/dm³, ami töményebb, mint a szokásos 1 M oldat; a rendkívül kis móltört azért van, mert vízmolekulából sokkal több van.</div>
        </div>
        <h4>Ionkoncentrációk <span class="badge badge-brand">EMELT</span></h4>
        <p>Erős elektrolit oldatban a disszociáció teljes, így az ionkoncentrációk a képletből adódnak. 0,100 mol/dm³ Na₂SO₄-oldatban:</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> c(Na₂SO₄) = 0,100 mol/dm³; a disszociáció: Na₂SO₄ → 2Na⁺ + SO₄²⁻; V = 1,00 dm³.</div>
          <div><b>2. Összefüggés:</b> az ionok anyagmennyiségét a képlet indexei adják; c(ion) = ν(ion)·c(vegyület).</div>
          <div><b>3. Átrendezés:</b> n(ion) = ν·n(vegyület), majd c(ion) = n(ion)/V.</div>
          <div><b>4. Behelyettesítés:</b> c(Na⁺) = 2·0,100 = 0,200 mol/dm³; c(SO₄²⁻) = 1·0,100 = 0,100 mol/dm³.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> dimenzionálatlan index · mol/dm³ = mol/dm³.</div>
          <div><b>6. Kerekítés:</b> 0,200, illetve 0,100 mol/dm³; összes ion 0,300 mol/dm³.</div>
          <div><b>7. Értelmezés:</b> a kationok és anionok töltése egyenlő: 0,200·(+1) + 0,100·(−2) = 0, tehát az oldat elektromosan semleges.</div>
        </div>
        <p><b>Térfogat-kontrakció:</b> két folyadék (pl. víz és etanol) elegyítésekor a végső térfogat kisebb lehet a térfogatok összegénél, mert a molekulák egymás hézagait töltik be. Emelt szinten ezt a térfogat-kontrakciót is figyelembe kell venni: a keverési képlet csak akkor pontos, ha a feladat a térfogat-additivitást kifejezetten engedélyezi.</p>
      `,
      commonMistakes: [
        { mistake: "A tömegszázalék és a tömegkoncentráció ugyanaznak tartja.", why: "A w az oldat tömegére, a γ az oldat térfogatára vonatkozik; átváltásukhoz sűrűség kell." },
        { mistake: "A móltörtet százalékban adja meg.", why: "A móltört 0 és 1 közötti törtszám; a 100%-os érték az anyagmennyiség-százalék." },
        { mistake: "A c-hez a hozzáadott víz térfogatát használja.", why: "A kész oldat térfogata a nevező; ezért kell a mérőedényt feltölteni." },
        { mistake: "A CaCl₂-oldatban c(Cl⁻) = c(CaCl₂)-t ír.", why: "Minden CaCl₂ két Cl⁻-iont ad, tehát c(Cl⁻) = 2·c(CaCl₂)." }
      ],
      summary: [
        "w = m(B)/m; φ = V(B)/V; x = n(B)/n; c = n(B)/V; γ = m(B)/V.",
        "γ = c·M, tehát c = γ/M.",
        "Tömegszázalékból molkoncentráció: válassz 1 dm³ oldatot, és használd a sűrűséget.",
        "Erős elektrolitnál az ionkoncentrációt a képlet indexei szorozzák.",
        "Folyadékok keveredésekor térfogat-kontrakció léphet fel."
      ],
      selfCheck: [
        "Melyik koncentráció mértékegysége mol/dm³?",
        "Hogyan jutsz tömegszázalékból molkoncentrációba?",
        "Mekkora c(Cl⁻) egy 0,200 M CaCl₂-oldatban?",
        "Mi a különbség a tömegtört és a tömegszázalék között?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.3 Oldatok összetétele", path: "helyi forrás (2.0: nem mellékelt)", covers: "w, φ, anyagmennyiség-százalék, móltört, tömegkoncentráció (3573–3633. sor)." },
        { label: "V_Koncentrációszámítás_ELTE_Szalai István.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Koncentrációátváltások, ionkoncentrációk." },
        { label: "VII_Szamolas_Keverékek_ELTE_Bánóczi Zoltán.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elegyek összetételének számítása." }
      ]
    },
    {
      id: "oldatok-l3",
      title: "Oldat készítése, hígítás, keverés és töményítés",
      minutes: 30,
      objectives: [
        "Kiszámolod egy adott térfogatú, adott koncentrációjú oldat készítéséhez szükséges anyagmennyiséget.",
        "Használod a c₁V₁ = c₂V₂ hígítási összefüggést.",
        "Kezeled a kristályvizes sóból történő oldatkészítést."
      ],
      prerequisites: ["Molkoncentráció", "Kristályvíz és moláris tömeg"],
      html: `
        <p>Az oldat készítésének három alapművelete: <b>mérés, oldás, feltöltés</b>. A szilárd anyagot kevés desztillált vízben oldjuk, majd a végső térfogatot mérőedényben (lombikban) a kívánt értékre egészítjük ki. Nem „a víz térfogatát” mérjük tehát, hanem „az oldat térfogatát”.</p>
        <div class="formula-block">c = n / V &nbsp;&nbsp;&nbsp; n = c · V &nbsp;&nbsp;&nbsp; m = n · M</div>
        <h4>Kidolgozott példa – oldat készítése vízmentes anyagból</h4>
        <p>Hogyan készítsünk 250 cm³ 0,200 mol/dm³ NaOH-oldatot? (M(NaOH) = 40,0 g/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> V = 250 cm³ = 0,250 dm³; c = 0,200 mol/dm³; M = 40,0 g/mol.</div>
          <div><b>2. Összefüggés:</b> n = c·V a kívánt anyagmennyiség, m = n·M a mérendő tömeg.</div>
          <div><b>3. Átrendezés:</b> m = c·V·M.</div>
          <div><b>4. Behelyettesítés:</b> n = 0,200·0,250 = 0,0500 mol; m = 0,0500·40,0 = 2,00 g.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> (mol/dm³)·dm³ = mol; mol·(g/mol) = g.</div>
          <div><b>6. Kerekítés:</b> 2,00 g NaOH.</div>
          <div><b>7. Értelmezés:</b> mérjünk be 2,00 g NaOH-t, oldjuk kevés vízben, majd töltsük fel 250 cm³-re. A feloldás hővel jár, ezért hűtés után kell feltölteni.</div>
        </div>
        <h4>Hígítás</h4>
        <p>Hígításkor csak oldószert adunk hozzá, ezért az oldott anyag <b>anyagmennyisége változatlan</b>:</p>
        <div class="formula-block">c₁ · V₁ = c₂ · V₂ &nbsp;&nbsp;&nbsp; (n₁ = n₂)</div>
        <p><b>Kidolgozott példa:</b> 25,0 cm³ 2,00 M HCl-oldatot 500 cm³-re hígítunk. Mennyi a hígított oldat koncentrációja?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> V₁ = 25,0 cm³ = 0,0250 dm³; c₁ = 2,00 mol/dm³; V₂ = 500 cm³ = 0,500 dm³.</div>
          <div><b>2. Összefüggés:</b> c₁V₁ = c₂V₂, mert hígításkor n(HCl) nem változik.</div>
          <div><b>3. Átrendezés:</b> c₂ = c₁V₁/V₂.</div>
          <div><b>4. Behelyettesítés:</b> c₂ = 2,00 · 0,0250 / 0,500 = 0,100 mol/dm³.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> (mol/dm³)·dm³/dm³ = mol/dm³.</div>
          <div><b>6. Kerekítés:</b> 0,100 mol/dm³.</div>
          <div><b>7. Értelmezés:</b> a térfogat húszszörösére nőtt, ezért a koncentráció huszadára csökkent.</div>
        </div>
        <h4>Keverés</h4>
        <div class="formula-block">c<sub>kevert</sub> = (c₁V₁ + c₂V₂) / (V₁ + V₂)</div>
        <p>A számláló az anyagmennyiségek összege (c·V = n), a nevező a teljes térfogat – feltéve, hogy a térfogat-kontrakció elhanyagolható.</p>
        <h4>Kristályvizes anyagból készített oldat <span class="badge badge-brand">EMELT</span></h4>
        <p><b>Kidolgozott példa:</b> Mennyi CuSO₄·5H₂O kell 100 cm³ 0,100 mol/dm³ CuSO₄-oldathoz? (M(CuSO₄·5H₂O) = 249,7 g/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> V = 100 cm³ = 0,100 dm³; c = 0,100 mol/dm³; M(hidrát) = 249,7 g/mol.</div>
          <div><b>2. Összefüggés:</b> n(CuSO₄) = c·V; egy mol hidrát egy mol CuSO₄-ot tartalmaz, tehát n(hidrát) = n(CuSO₄); m = n·M(hidrát).</div>
          <div><b>3. Átrendezés:</b> m(hidrát) = c·V·M(hidrát).</div>
          <div><b>4. Behelyettesítés:</b> n = 0,100·0,100 = 0,0100 mol; m = 0,0100·249,7 = 2,497 g.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> mol/dm³·dm³ = mol; mol·g/mol = g.</div>
          <div><b>6. Kerekítés:</b> 2,50 g kristály.</div>
          <div><b>7. Értelmezés:</b> a kristályvíz beleszámít a mért tömegbe, de nem növeli a CuSO₄ anyagmennyiségét; ezért kell a hidrát moláris tömegét használni.</div>
        </div>
        <h4>Töményítés</h4>
        <p>Oldószer elpárologtatásakor szintén n marad állandó, de a térfogat csökken: c nő. Tömegszázalékos adatnál a só tömege változatlan, az oldat tömege csökken:</p>
        <div class="formula-block">w₁ · m₁ = w₂ · m₂ &nbsp;&nbsp;&nbsp; m(elvonható víz) = m₁ − m₂</div>
        <div class="callout"><b>Vizsgacsapda:</b> a hígítási képlet térfogatokat használ, a töményítési mérleg tömegeket. Ha a feladat sűrűséget nem ad, a térfogatokat nem szabad összeadni különböző anyagoknál.</div>
      `,
      commonMistakes: [
        { mistake: "A 250 cm³ vizet önti a sóhoz, és azt mondja, 250 cm³ oldatot készített.", why: "A só oldódása után a végső térfogatot kell 250 cm³-re beállítani." },
        { mistake: "A hígításnál a koncentrációkat adja össze.", why: "Az anyagmennyiségek adódnak össze: c₁V₁ + c₂V₂." },
        { mistake: "Kristályvizes sóból a vízmentes só M-ével számolja a tömeget.", why: "A mérleg a hidrát egészét méri, ezért M(CuSO₄·5H₂O)-t kell használni." },
        { mistake: "A töményítésnél a víz elpárologtatásával a só tömegét is csökkenti.", why: "A só nem párolog el; tömege változatlan marad." }
      ],
      summary: [
        "Oldatkészítés: n = c·V, m = n·M, majd feltöltés a végső térfogatra.",
        "Hígítás: c₁V₁ = c₂V₂, mert n állandó.",
        "Keverés: c = (c₁V₁ + c₂V₂)/(V₁ + V₂).",
        "Töményítés: w₁m₁ = w₂m₂; a víz távozik, az oldott anyag marad.",
        "Kristályvizes sóból a hidrát moláris tömegét használd."
      ],
      selfCheck: [
        "Miért kell hűtés után feltölteni az oldatot?",
        "Hogyan számolod a hígított oldat koncentrációját?",
        "Mennyi CuSO₄·5H₂O kell 1 dm³ 0,100 M oldathoz?",
        "Mi marad változatlan töményítéskor?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.3 Oldatokkal kapcsolatos feladatok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldat készítése vízmentesből, hígítással, töményítéssel, keveréssel, kristályvizes anyagból (3641–3653. sor)." },
        { label: "V_Koncentrációszámítás_2_ELTE_Szalai István_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hígítási, keverési és oldatkészítési érettségi feladatok." },
        { label: "V_Koncentrációszámítás_ELTE_Szalai István.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kidolgozott hígítási és keverési példák." }
      ]
    },
    {
      id: "oldatok-l4",
      title: "Oldáshő, rácsenergia, hidratáció és elektrolitok",
      minutes: 26,
      objectives: [
        "Elmagyarázod az oldódás energiamérlegét rácsenergiával és hidratációval.",
        "Előre jelzed, hogy egy anyag oldódása exoterm vagy endoterm-e.",
        "Összekapcsolod az elektrolit jelleget a vezetőképességgel."
      ],
      prerequisites: ["Kristályrácsok, rácsenergia", "Ion–dipól kölcsönhatás", "Molkoncentráció"],
      html: `
        <p>Az oldódás két energiakölcsönhatás eredője. A szilárd rács <b>szétbontásához</b> energiát kell befektetni (ez a rácsenergia, pozitív előjellel), az ionok vagy molekulák <b>hidratálásakor</b> pedig energia szabadul fel (negatív előjellel):</p>
        <div class="formula-block">ΔH<sub>oldás</sub> = ΔH<sub>rácsbontás</sub> + ΔH<sub>hidratáció</sub></div>
        <ul>
          <li>Ha |ΔH<sub>hidratáció</sub>| &gt; ΔH<sub>rácsbontás</sub>, akkor ΔH<sub>oldás</sub> &lt; 0: az oldódás <b>exoterm</b>, az oldat melegszik (pl. NaOH, tömény H₂SO₄ hígítása).</li>
          <li>Ha |ΔH<sub>hidratáció</sub>| &lt; ΔH<sub>rácsbontás</sub>, akkor ΔH<sub>oldás</sub> &gt; 0: az oldódás <b>endoterm</b>, az oldat hűl (pl. NH₄NO₃, kissé a NaCl is).</li>
        </ul>
        <p>A hidratáció erősségét az ion töltése és kis mérete növeli: a kis, nagy töltésű ionokat a víz molekulái erősebben veszik körül (ion–dipól kölcsönhatás). Ugyanakkor ezeknél az ionoknál a rácsenergia is nagyobb – ezért kell a két tagot mindig együtt mérlegelni.</p>
        <h4>Kidolgozott példa – az oldáshő előjele</h4>
        <p>Egy ionos vegyület rácsbontási energiája +700 kJ/mol, az ionok hidratációs energiája −750 kJ/mol. Mennyi az oldáshő, és melegszik vagy hűl a víz?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> ΔH<sub>rácsbontás</sub> = +700 kJ/mol; ΔH<sub>hidratáció</sub> = −750 kJ/mol. Mindkettő egy mól anyagra vonatkozik.</div>
          <div><b>2. Összefüggés:</b> ΔH<sub>oldás</sub> = ΔH<sub>rácsbontás</sub> + ΔH<sub>hidratáció</sub>, mert a rács bontása energiát igényel, a hidratáció energiát ad vissza.</div>
          <div><b>3. Átrendezés:</b> nem kell átrendezni, a képlet a keresett mennyiséget adja.</div>
          <div><b>4. Behelyettesítés:</b> ΔH<sub>oldás</sub> = (+700) + (−750) = −50 kJ/mol.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> kJ/mol + kJ/mol = kJ/mol; az előjel negatív.</div>
          <div><b>6. Kerekítés:</b> −50 kJ/mol.</div>
          <div><b>7. Értelmezés:</b> a negatív előjel exoterm oldódást jelent: a hidratáció több energiát szabadít fel, mint amennyit a rács bontása felemészt, ezért a víz hőmérséklete nő.</div>
        </div>
        <h4>Elektrolitok és vezetőképesség</h4>
        <p>Az <b>elektrolit</b> olyan anyag, amely oldatban vagy olvadékban ionokra disszociál, és ezért vezeti az áramot. A <b>erős elektrolitok</b> (pl. NaCl, HCl, NaOH) teljesen, a <b>gyenge elektrolitok</b> (pl. CH₃COOH, NH₃·H₂O) csak részben disszociálnak.</p>
        <div class="formula-block">NaCl(s) → Na⁺(aq) + Cl⁻(aq) &nbsp;&nbsp;&nbsp; CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺</div>
        <p>A vezetőképességet a <b>szabadon mozgó ionok száma</b> és töltése határozza meg. Ugyanazon molkoncentráció mellett a több iont adó, illetve a nagyobb töltésű ionokat tartalmazó oldat jobban vezet. A gyenge elektrolit vezetőképessége hígításkor nő, mert a disszociációfok nő (Ostwald-törvény).</p>
        <p><span class="badge badge-brand">EMELT</span> A vezetőképesség mérése alkalmas egy reakció ekvivalenciapontjának meghatározására is: titrálás közben az ionok száma és fajtája változik, ezért a vezetőképesség görbéje törést mutat.</p>
        <div class="callout"><b>Gyakori hiba:</b> „a cukor oldata is vezet, mert oldódik”. A szacharóz molekulárisan oldódik, nem képez ionokat, ezért nem vezet. Az oldódás és az elektrolit jelleg nem ugyanaz.</div>
      `,
      commonMistakes: [
        { mistake: "Csak a hidratációs energiát tekinti az oldódás hőjének.", why: "A rács bontása energiát kíván; a kettő különbsége adja az oldáshőt." },
        { mistake: "A negatív oldáshőt endotermnek nevezi.", why: "A negatív ΔH exoterm: energia szabadul fel, az oldat melegszik." },
        { mistake: "A gyenge elektrolitot nem vezetőnek tartja.", why: "A gyenge elektrolit részben disszociál, tehát korlátozottan, de vezet." },
        { mistake: "A vezetőképességet csak a koncentrációval magyarázza.", why: "Számít az ionok száma, töltése és mobilitása is." }
      ],
      summary: [
        "ΔH_oldás = ΔH_rácsbontás + ΔH_hidratáció.",
        "Ha a hidratáció nagyobb: exoterm oldódás (pl. NaOH).",
        "Ha a rácsbontás nagyobb: endoterm oldódás (pl. NH₄NO₃).",
        "Erős elektrolit teljesen, gyenge részben disszociál.",
        "A vezetőképességhez szabadon mozgó ionok kellenek."
      ],
      selfCheck: [
        "Miért lehet endoterm egy só oldódása?",
        "Mit jelent a ΔH_oldás = −50 kJ/mol?",
        "Miért vezet jobban 0,1 M CaCl₂, mint 0,1 M NaCl?",
        "Miért nem vezet a cukoroldat?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.3 Oldatok, 4.5 Termokémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldáshő, rácsenergia, hidratációs energia, elektrolitok (3695–3699. sor)." },
        { label: "altalanos_kemia.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldódás energetikája, ion–dipól kölcsönhatás, elektrolitok." },
        { label: "szervetlen_kemia_11.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ionrács, rácsenergia, hidratációs energia, elektrolitok." }
      ]
    },
    {
      id: "oldatok-l5",
      title: "Tömeg- és anyagmérleg: többlépéses oldatfeladatok",
      minutes: 25,
      objectives: [
        "Felírod az oldott anyag és az oldószer mérlegét egy többlépéses feladatra.",
        "Kiszámolod a párologtatás utáni koncentrációt.",
        "Ellenőrzöd a kapott eredményt a mérleg segítségével."
      ],
      prerequisites: ["Tömegszázalék", "Hígítás és töményítés", "Keverés"],
      html: `
        <p>A komplex oldatfeladatoknál nem egy képlet kell, hanem két <b>mérleg</b>: az oldott anyagé és az oldószeré. <span class="badge badge-brand">EMELT</span> Több műveletnél a két mérleget egyszerre kell követni.</p>
        <div class="formula-block">w₁ · m₁ = w₂ · m₂ &nbsp;&nbsp; c₁ · V₁ = c₂ · V₂ &nbsp;&nbsp; m<sub>végső</sub> = m₁ + m₂ − m<sub>távozott</sub></div>
        <p>A számítási rutin:</p>
        <div class="step-list">
          <div>1. Jelöld ki, mi marad változatlan (általában az oldott anyag mennyisége).</div>
          <div>2. Írd fel a kiinduló állapot tömegét vagy anyagmennyiségét.</div>
          <div>3. Kövesd végig a műveleteket (hozzáadás, elvonás, reakció) sorrendben.</div>
          <div>4. A végeredményt a kérdésnek megfelelő mennyiségként fejezd ki.</div>
          <div>5. Ellenőrizd: a két mérleg összege adja-e a végső oldat tömegét.</div>
        </div>
        <h4>Kidolgozott példa – töményítés mérleggel</h4>
        <p>100 g 20,0 tömeg% NaCl-oldatból mennyi vizet kell elpárologtatni, hogy 25,0 tömeg%-os oldatot kapjunk?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> m₁(oldat) = 100 g; w₁ = 20,0% = 0,200; w₂ = 25,0% = 0,250.</div>
          <div><b>2. Összefüggés:</b> a NaCl tömege nem változik a párologtatáskor: w₁·m₁ = w₂·m₂.</div>
          <div><b>3. Átrendezés:</b> m₂ = w₁·m₁/w₂; a távozó víz tömege m₁ − m₂.</div>
          <div><b>4. Behelyettesítés:</b> m(NaCl) = 0,200·100 = 20,0 g; m₂ = 20,0/0,250 = 80,0 g; m(víz) = 100 − 80,0 = 20,0 g.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> w·g = g; g/g = dimenzionálatlan; a különbség g.</div>
          <div><b>6. Kerekítés:</b> 20,0 g vizet kell elpárologtatni.</div>
          <div><b>7. Értelmezés:</b> ellenőrzés: a végső oldatban 20,0 g NaCl és 60,0 g víz van, 20/80 = 25,0% ✓.</div>
        </div>
        <h4>Kidolgozott példa – hígítás és párologtatás együtt</h4>
        <p>200 g 10,0 tömeg% NaCl-oldathoz 50,0 g vizet adunk, majd 30,0 g vizet elpárologtatunk. Mennyi a végső oldat tömegszázaléka?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> m₁ = 200 g; w₁ = 10,0%; m(víz hozzáadva) = 50,0 g; m(víz elpárologtatva) = 30,0 g.</div>
          <div><b>2. Összefüggés:</b> m(NaCl) = w₁·m₁ változatlan marad; a végső oldat tömege = 200 + 50,0 − 30,0.</div>
          <div><b>3. Átrendezés:</b> w<sub>végső</sub> = m(NaCl)/m<sub>végső</sub> · 100%.</div>
          <div><b>4. Behelyettesítés:</b> m(NaCl) = 0,100·200 = 20,0 g; m<sub>végső</sub> = 220 g; w = 20,0/220 · 100% = 9,09%.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> g/g·100% = %; a hozzáadott és elvont víz tömege g-ban értelmezendő.</div>
          <div><b>6. Kerekítés:</b> 9,09 tömeg%.</div>
          <div><b>7. Értelmezés:</b> mivel összesen 20,0 g vizet adtunk hozzá, a koncentráció kissé a 10,0% alá csökkent; az eredmény észszerű.</div>
        </div>
        <p><b>Anyagmérleg reakcióval kombinálva:</b> ha az oldott anyag reagál, az anyagmennyiségét a reakcióegyenlet mólaránya változtatja meg. Ilyenkor először a reakciót rendezd, majd az új anyagmennyiséget helyettesítsd be a koncentráció képletébe – ezt a <a href="#/tananyag/egyenletekkel">számítások egyenletekkel</a> témakörben részletesen tárgyaljuk.</p>
        <div class="callout"><b>Gyakori hiba:</b> a végső térfogatot úgy számolja, mint a térfogatok egyszerű összegét két különböző oldatnál. Különböző sűrűségű oldatoknál a <b>tömegmérleg</b> a biztos: m<sub>végső</sub> = m₁ + m₂ (+ hozzáadott − eltávolított anyag).</div>
      `,
      commonMistakes: [
        { mistake: "A párologtatásnál az oldott anyag tömegét is csökkenti.", why: "Csak az oldószer távozik; az oldott anyag tömege változatlan." },
        { mistake: "Hígítás és párologtatás után a kiinduló koncentrációt használja.", why: "Minden művelet után újra kell számolni a teljes oldat tömegét." },
        { mistake: "A tömegmérleg helyett térfogatokat ad össze különböző oldatoknál.", why: "A térfogat nem additív térfogat-kontrakció esetén; a tömeg mindig additív." },
        { mistake: "Nem ellenőrzi a végeredményt a mérleggel.", why: "A gyors ellenőrzés (oldott anyag + oldószer = oldat) azonnal kiszűri a szorzási hibákat." }
      ],
      summary: [
        "Két mérleg: oldott anyag és oldószer (vagy teljes oldat).",
        "Párologtatáskor w₁m₁ = w₂m₂.",
        "Hígításkor az oldott anyag mennyisége változatlan.",
        "Több lépésnél lépésről lépésre kövesd a teljes tömeget.",
        "A mérleggel végzett ellenőrzés kötelező."
      ],
      selfCheck: [
        "Mi marad változatlan víz elpárologtatásakor?",
        "Hogyan számolod a végső tömegszázalékot két művelet után?",
        "Miért biztosabb a tömegmérleg, mint a térfogatok összeadása?",
        "Hogyan ellenőrzöd a kapott oldat összetételét?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.3 Oldatok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Tömeg- és anyagmérleg feladatok (4.3, emelt szint)." },
        { label: "V_Koncentrációszámítás_2_ELTE_Szalai István_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Többlépéses oldatfeladatok." },
        { label: "VII_Sztöciometria (keverékek) 2_ELTE_Szalai István_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Keverékek és oldatok mérlege." }
      ]
    }
  ],
  examTips: [
    "Minden oldatfeladatnál először írd fel: mi a nevező – oldat tömege, oldat térfogata vagy oldószer tömege.",
    "A cm³-t azonnal váltsd dm³-re: 250 cm³ = 0,250 dm³, különben 1000-szeres hibát kapsz.",
    "Tömegszázalékból molkoncentrációhoz válassz 1 dm³ oldatot, és használd a sűrűséget.",
    "A hígításnál az anyagmennyiség nem változik: c₁V₁ = c₂V₂; a keverésnél viszont összeadódnak.",
    "Kristályvizes sóból a hidrát moláris tömegét használd, nem a vízmentes sóét.",
    "Oldhatósági görbénél nézd meg, melyik hőmérséklethez tartozik az adat, és hogy a kristály visz-e ki vizet.",
    "A végén mindig ellenőrizd: oldott anyag + oldószer = oldat tömege."
  ],
  keyTerms: [
    { term: "oldat", def: "Homogén keverék, amely oldószerből és egy vagy több oldott anyagból áll." },
    { term: "oldhatóság", def: "Adott hőmérsékleten az oldószer 100 g-jában maximálisan oldódó anyag tömege (g/100 g oldószer)." },
    { term: "telített oldat", def: "Olyan oldat, amely a megadott hőmérsékleten a lehetséges maximális mennyiségű oldott anyagot tartalmazza." },
    { term: "túltelített oldat", def: "Instabil oldat, amely több oldott anyagot tartalmaz, mint a telített; kiválásra hajlamos." },
    { term: "tömegszázalék (w)", def: "Az oldott anyag tömege 100 g oldatban: w = m(B)/m·100%." },
    { term: "térfogatszázalék (φ)", def: "A komponens térfogata 100 térfogategység keverékben: φ = V(B)/V·100%." },
    { term: "móltört (x)", def: "Egy komponens anyagmennyiségének és a teljes anyagmennyiségnek az aránya, 0 és 1 között." },
    { term: "molkoncentráció (c)", def: "Az oldott anyag anyagmennyisége egységnyi oldattérfogatban: c = n/V, mértékegysége mol/dm³." },
    { term: "tömegkoncentráció (γ)", def: "Az oldott anyag tömege egységnyi oldattérfogatban: γ = m/V, mértékegysége g/dm³." },
    { term: "hígítás", def: "Oldószer hozzáadása; az oldott anyag anyagmennyisége változatlan: c₁V₁ = c₂V₂." },
    { term: "térfogat-kontrakció", def: "A folyadékelegy térfogatának csökkenése a térfogatok összegéhez képest." },
    { term: "oldáshő", def: "Az oldódáskor felszabaduló vagy elnyelt hő: ΔH_oldás = rácsbontás + hidratáció." },
    { term: "hidratációs energia", def: "Az ionok vagy molekulák vízmolekulákkal történő körülvételénél felszabaduló energia." },
    { term: "elektrolit", def: "Olyan anyag, amely oldatban vagy olvadékban ionokra disszociál, és ezért vezeti az áramot." },
    { term: "kristályosítás", def: "A felesleges oldott anyag kristály formájában történő kiválása hűtéskor vagy párologtatáskor." }
  ],
  flashcards: [
    { id: "od-01", q: "Mi az oldat?", a: "Homogén keverék: oldószer + egy vagy több oldott anyag." },
    { id: "od-02", q: "Hogyan adjuk meg az oldhatóságot?", a: "g/100 g oldószerként, illetve tömegszázalékban." },
    { id: "od-03", q: "Mi a telített oldat?", a: "Adott hőmérsékleten a maximális mennyiségű oldott anyagot tartalmazó oldat." },
    { id: "od-04", q: "Mi történik egy túltelített oldattal?", a: "Kiválik belőle a felesleges oldott anyag, általában kristályosodás formájában." },
    { id: "od-05", q: "Hogyan válts át 36,0 g/100 g víz oldhatóságot tömegszázalékra?", a: "36,0/(100+36,0)·100% = 26,5%." },
    { id: "od-06", q: "Mi a molkoncentráció képlete?", a: "c = n/V, ahol V a kész oldat térfogata dm³-ben; egysége mol/dm³." },
    { id: "od-07", q: "Mi a tömegkoncentráció képlete?", a: "γ = m(oldott anyag)/V(oldat), jellemzően g/dm³." },
    { id: "od-08", q: "Hogyan kapcsolódik γ és c?", a: "γ = c·M, tehát c = γ/M." },
    { id: "od-09", q: "Mi a móltört?", a: "x(B) = n(B)/n(összes), egy törtszám 0 és 1 között." },
    { id: "od-10", q: "Mi a hígítás alapösszefüggése?", a: "c₁V₁ = c₂V₂, mert az oldott anyag mennyisége nem változik." },
    { id: "od-11", q: "Hogyan számolod a kevert oldat koncentrációját?", a: "c = (c₁V₁ + c₂V₂)/(V₁ + V₂), ha a térfogat-kontrakció elhanyagolható." },
    { id: "od-12", q: "Mennyi CuSO₄·5H₂O kell 100 cm³ 0,100 M oldathoz?", a: "0,0100 mol · 249,7 g/mol = 2,50 g." },
    { id: "od-13", q: "Mi az oldáshő képlete?", a: "ΔH_oldás = ΔH_rácsbontás + ΔH_hidratáció." },
    { id: "od-14", q: "Mikor exoterm az oldódás?", a: "Ha a hidratációs energia abszolút értéke nagyobb a rácsbontási energiánál (pl. NaOH)." },
    { id: "od-15", q: "Miért vezet a NaCl-oldat?", a: "Mert szabadon mozgó Na⁺ és Cl⁻ ionokat tartalmaz; a szilárd NaCl nem vezet." },
    { id: "od-16", q: "Mi marad változatlan párologtatáskor?", a: "Az oldott anyag tömege; w₁m₁ = w₂m₂." },
    { id: "od-17", q: "Mi a térfogat-kontrakció?", a: "Két folyadék keverésekor a végső térfogat kisebb lehet a térfogatok összegénél." },
    { id: "od-18", q: "Mit jelent a 0,1 M oldat?", a: "1 dm³ oldatban 0,1 mol oldott anyag van." }
  ],
  experiments: [
    {
      id: "od-exp1",
      title: "Oldhatóság mérése és oldhatósági görbe szerkesztése",
      goal: "Különböző hőmérsékleteken meghatározni, mennyi só oldódik 100 g vízben, és a görbéből kristályosodást jósolni.",
      tools: "Főzőpohár, hőmérő, mérleg, KNO₃ (vagy biztonságosabb alternatívaként cukor), desztillált víz, vízfürdő, szűrő.",
      steps: [
        "100 g vizet mérünk egy főzőpohárba, és 20 °C-on kis adagokban sót adunk hozzá addig, amíg már nem oldódik.",
        "Feljegyezzük a feloldott só tömegét, majd a kísérletet megismételjük 40 °C-on és 60 °C-on.",
        "Az eredményeket oldhatósági görbén ábrázoljuk (x: hőmérséklet, y: g/100 g víz).",
        "Egy 60 °C-on telített oldatot lehűtünk 20 °C-ra, és megmérjük a kivált kristály tömegét.",
        "Összehasonlítjuk a mért tömeget a görbéből leolvasott különbséggel."
      ],
      observation: "A feloldódó só mennyisége nő a hőmérséklettel; lehűtéskor kristályok jelennek meg. A kivált tömeg közelítőleg megegyezik a két hőmérséklethez tartozó oldhatóság különbségével.",
      explanation: "A szilárd anyagok többségénél a melegítés növeli az oldhatóságot, mert a rács bontása energiát igényel. Lehűtéskor az oldat túltelítetté válik, és a felesleg kristályosodik.",
      equation: "m(kristály) = [S(60 °C) − S(20 °C)] · m(víz)/100",
      variables: "Független: a hőmérséklet; függő: az oldhatóság (g/100 g víz).",
      control: "A víz tömege (100 g) és a nyomás változatlan.",
      level: "labor",
      reqLink: "4.3 Oldatok – oldhatóság és hőmérsékletfüggés",
      safety: "A meleg víz és a forró oldat égési sérülést okozhat: használjunk hőálló kesztyűt és védőszemüveget. Az oldatokat ne fogyasszuk.",
      video: { search: "oldhatósági görbe kísérlet KNO3 kristályosítás" }
    },
    {
      id: "od-exp2",
      title: "Vezetőképesség összehasonlítása: elektrolitok és nem elektrolitok",
      goal: "Annak igazolása, hogy a vezetőképességhez szabad ionok szükségesek.",
      tools: "Alacsony feszültségű áramforrás, LED vagy kis izzó, elektródok, főzőpoharak, desztillált víz, NaCl, cukor, ecetsav, szappanoldat.",
      steps: [
        "Készítsünk külön poharakban desztillált vizet, NaCl-oldatot, cukoroldatot és ecetsav-oldatot.",
        "Minden oldatba merítsük az elektródokat, és figyeljük, világít-e a LED.",
        "Váltsunk a töményebb és a hígabb NaCl-oldat között, és hasonlítsuk a fényességet.",
        "Jegyezzük fel, melyik oldat vezet és melyik nem."
      ],
      observation: "A NaCl-oldat erősen világít, az ecetsav gyengén, a cukoroldat és a desztillált víz szinte egyáltalán nem.",
      explanation: "A NaCl erős elektrolit, teljesen disszociál; az ecetsav gyenge elektrolit, csak részben; a cukor nem elektrolit, molekulárisan oldódik.",
      equation: "NaCl → Na⁺(aq) + Cl⁻(aq); CH₃COOH ⇌ CH₃COO⁻ + H₃O⁺",
      variables: "Független: az oldott anyag fajtája és koncentrációja; függő: a vezetőképesség (LED fényessége).",
      control: "Azonos térfogat, azonos elektródtávolság, azonos feszültség.",
      level: "otthon",
      reqLink: "4.3 Oldatok – elektrolitok, vezetőképesség",
      safety: "Csak alacsony feszültségű (néhány voltos) áramforrást használjunk; az oldatokat ne igyuk meg, és kézzel ne érintsük az elektródokat.",
      video: { search: "vezetőképesség kísérlet só cukor ecetsav oldat LED" }
    },
    {
      id: "od-exp3",
      title: "Oldáshő mérése – melegszik vagy hűl a víz?",
      goal: "Az oldódás exoterm vagy endoterm jellegének kísérleti meghatározása.",
      tools: "Habarcs, főzőpohár vagy termosz, hőmérő, mérleg, NaOH (laborban) és NH₄NO₃ vagy konyhasó, desztillált víz.",
      steps: [
        "Mérjünk 50 g desztillált vizet egy pohárba, és jegyezzük fel a hőmérsékletét.",
        "Adjunk hozzá kis adagokban 2,00 g szilárd anyagot, és folyamatosan keverjük.",
        "Figyeljük a hőmérséklet változását, és jegyezzük fel a maximumot/minimumot.",
        "Ismételjük meg a kísérletet másik anyaggal, és hasonlítsuk az eredményeket."
      ],
      observation: "A NaOH oldásakor a hőmérséklet emelkedik, az NH₄NO₃-énál csökken, a NaCl-nél enyhén csökken.",
      explanation: "A NaOH hidratációs energiája meghaladja a rácsbontási energiát, ezért exoterm; az NH₄NO₃-nál fordított a helyzet, ezért endoterm az oldódás.",
      equation: "ΔH_oldás = ΔH_rácsbontás + ΔH_hidratáció",
      variables: "Független: az oldott anyag fajtája; függő: a hőmérséklet-változás.",
      control: "A víz tömege, az anyag tömege és a kezdeti hőmérséklet azonos.",
      level: "bemutato",
      reqLink: "4.3 Oldatok – oldáshő (emelt szint)",
      safety: "A NaOH maró hatású, oldódása erősen exoterm; a kísérletet kizárólag tanár felügyeletével, laborban szabad végezni, otthon TILOS. Védőszemüveg és kesztyű kötelező.",
      video: { search: "oldáshő kísérlet NaOH NH4NO3 hőmérséklet" }
    }
  ],
  practice: [
    {
      id: "od-p1", type: "mcq",
      q: "Mit jelent a 0,1 M oldat?",
      options: ["100 g oldatban 0,1 g anyag van", "1 dm³ oldatban 0,1 mol anyag van", "1 kg oldószerben 0,1 mol anyag van", "0,1 dm³ oldatban 1 mol anyag van"],
      correct: 1,
      explain: "A molkoncentráció c = n/V, tehát 0,1 mol/dm³ azt jelenti: 1 dm³ oldatban 0,1 mol oldott anyag.",
      retry: "A mol/dm³ egységben a nevező az oldat térfogata."
    },
    {
      id: "od-p2", type: "numeric",
      q: "20,0 g NaCl-ot oldunk 100 g vízben. Mennyi a oldat tömegszázaléka?",
      answer: 16.7, unit: "%", tolerance: 0.2,
      steps: [
        "1. Adatok, átváltás: m(NaCl) = 20,0 g; m(víz) = 100 g; m(oldat) = 120 g.",
        "2. Összefüggés: w = m(oldott anyag)/m(oldat)·100%, mert a tömegszázalék nevezője az oldat.",
        "3. Átrendezés: az oldat tömegét össze kell adni: m(oldat) = m(oldószer) + m(oldott anyag).",
        "4. Behelyettesítés: w = 20,0/120 · 100% = 16,67%.",
        "5. Mértékegység-ellenőrzés: g/g·100% = %.",
        "6. Kerekítés: 16,7%.",
        "7. Értelmezés: a tömegszázalék kisebb, mint a 20,0 g/100 g víz oldhatósági adat, mert más a nevező."
      ],
      explain: "w = 20,0/(100+20,0)·100% = 16,7%.",
      retry: "Ne a víz tömegével, hanem az oldat teljes tömegével ossz."
    },
    {
      id: "od-p3", type: "numeric",
      q: "Egy telített oldat 26,5 tömeg% NaCl-ot tartalmaz. Mennyi ez g/100 g vízben?",
      answer: 36.0, unit: "g/100 g víz", tolerance: 0.3,
      steps: [
        "1. Adatok, átváltás: w = 0,265; válasszunk 100 g oldatot: m(NaCl) = 26,5 g, m(víz) = 73,5 g.",
        "2. Összefüggés: S = m(oldott anyag)/m(oldószer)·100, mert az oldhatóságot 100 g oldószerre vonatkoztatjuk.",
        "3. Átrendezés: m(oldószer) = m(oldat) − m(oldott anyag).",
        "4. Behelyettesítés: S = 26,5/73,5·100 = 36,05 g/100 g víz.",
        "5. Mértékegység-ellenőrzés: (g/g)·100 = g/100 g oldószer.",
        "6. Kerekítés: 36,0 g/100 g víz.",
        "7. Értelmezés: ez a NaCl 20 °C körüli oldhatóságának felel meg."
      ],
      explain: "26,5 g só 73,5 g vízben: 26,5/73,5·100 ≈ 36,0 g/100 g víz.",
      retry: "A nevező a víz tömege, nem az oldaté: 100 − 26,5 = 73,5 g."
    },
    {
      id: "od-p4", type: "numeric",
      q: "Egy 10,0 tömeg% NaOH-oldat sűrűsége 1,11 g/cm³. Mennyi a molkoncentrációja? (M(NaOH) = 40,0 g/mol)",
      answer: 2.78, unit: "mol/dm³", tolerance: 0.03,
      steps: [
        "1. Adatok, átváltás: w = 0,100; ρ = 1,11 g/cm³; V = 1,00 dm³ = 1000 cm³; M = 40,0 g/mol.",
        "2. Összefüggés: m(oldat) = ρ·V; m(NaOH) = w·m(oldat); n = m/M; c = n/V.",
        "3. Átrendezés: c = w·ρ·1000/M, ha a sűrűség g/cm³-ben adott.",
        "4. Behelyettesítés: m(oldat) = 1,11·1000 = 1110 g; m(NaOH) = 111 g; n = 111/40,0 = 2,775 mol; c = 2,775/1,00 = 2,78 mol/dm³.",
        "5. Mértékegység-ellenőrzés: g/cm³·cm³ = g; g/(g/mol) = mol; mol/dm³ = mol/dm³.",
        "6. Kerekítés: 2,78 mol/dm³.",
        "7. Értelmezés: a 10 tömeg%-os oldat kb. 2,8-szeres mol/dm³; a sűrűség nélkül ezt nem lehetne kiszámolni."
      ],
      explain: "1110 g oldatból 111 g NaOH = 2,775 mol, tehát c ≈ 2,78 mol/dm³.",
      retry: "Válassz 1 dm³ oldatot, és annak tömegét szorozd be 0,100-zal."
    },
    {
      id: "od-p5", type: "numeric",
      q: "25,0 cm³ 2,00 mol/dm³ HCl-oldatot 500 cm³-re hígítunk. Mennyi a hígított oldat koncentrációja?",
      answer: 0.100, unit: "mol/dm³", tolerance: 0.001,
      steps: [
        "1. Adatok, átváltás: V₁ = 25,0 cm³ = 0,0250 dm³; c₁ = 2,00 mol/dm³; V₂ = 500 cm³ = 0,500 dm³.",
        "2. Összefüggés: c₁V₁ = c₂V₂, mert hígításkor n(HCl) változatlan.",
        "3. Átrendezés: c₂ = c₁V₁/V₂.",
        "4. Behelyettesítés: c₂ = 2,00·0,0250/0,500 = 0,100 mol/dm³.",
        "5. Mértékegység-ellenőrzés: mol/dm³·dm³/dm³ = mol/dm³.",
        "6. Kerekítés: 0,100 mol/dm³.",
        "7. Értelmezés: a húszszörös térfogat huszadára csökkenti a koncentrációt."
      ],
      explain: "c₂ = 2,00·0,0250/0,500 = 0,100 mol/dm³.",
      retry: "A térfogatokat előbb váltsd dm³-re, majd használd a c₁V₁ = c₂V₂-t."
    },
    {
      id: "od-p6", type: "numeric",
      q: "200 g 10,0 tömeg% és 300 g 20,0 tömeg% NaCl-oldatot összeöntünk. Mennyi a kevert oldat tömegszázaléka?",
      answer: 16.0, unit: "%", tolerance: 0.2,
      steps: [
        "1. Adatok, átváltás: m₁ = 200 g; w₁ = 0,100; m₂ = 300 g; w₂ = 0,200.",
        "2. Összefüggés: a só tömege adódik össze: m(B) = w₁m₁ + w₂m₂; w = m(B)/(m₁+m₂).",
        "3. Átrendezés: w = (w₁m₁ + w₂m₂)/(m₁ + m₂).",
        "4. Behelyettesítés: m(B) = 0,100·200 + 0,200·300 = 20,0 + 60,0 = 80,0 g; w = 80,0/500 = 0,160.",
        "5. Mértékegység-ellenőrzés: w·g = g; g/g = dimenzionálatlan.",
        "6. Kerekítés: 16,0%.",
        "7. Értelmezés: az eredmény a 10% és 20% közé esik, és közelebb van a 20%-hoz, mert abból több van."
      ],
      explain: "w = (20,0 + 60,0)/500 = 0,160 = 16,0%.",
      retry: "Ne a százalékokat átlagold: a só tömegeit add össze, majd oszd a teljes tömeggel."
    },
    {
      id: "od-p7", type: "numeric",
      q: "Mennyi CuSO₄·5H₂O-t mérjünk be 100 cm³ 0,100 mol/dm³ CuSO₄-oldat készítéséhez? (M(CuSO₄·5H₂O) = 249,7 g/mol)",
      answer: 2.50, unit: "g", tolerance: 0.02,
      steps: [
        "1. Adatok, átváltás: V = 100 cm³ = 0,100 dm³; c = 0,100 mol/dm³; M(hidrát) = 249,7 g/mol.",
        "2. Összefüggés: n = c·V; a hidrát és a CuSO₄ anyagmennyisége megegyezik; m = n·M(hidrát).",
        "3. Átrendezés: m = c·V·M(hidrát).",
        "4. Behelyettesítés: n = 0,100·0,100 = 0,0100 mol; m = 0,0100·249,7 = 2,497 g.",
        "5. Mértékegység-ellenőrzés: mol/dm³·dm³ = mol; mol·g/mol = g.",
        "6. Kerekítés: 2,50 g.",
        "7. Értelmezés: a kristályvíz a mérlegbe beleszámít, de nem változtatja a CuSO₄ anyagmennyiségét."
      ],
      explain: "n = 0,0100 mol; m = 0,0100·249,7 = 2,50 g kristály.",
      retry: "A hidrát moláris tömegét használd, ne a vízmentes CuSO₄-ét (159,6 g/mol)."
    },
    {
      id: "od-p8", type: "numeric",
      q: "Egy 10,0 tömeg% NaCl-oldat sűrűsége 1,07 g/cm³. Mennyi a tömegkoncentrációja?",
      answer: 107, unit: "g/dm³", tolerance: 1,
      steps: [
        "1. Adatok, átváltás: w = 0,100; ρ = 1,07 g/cm³; V = 1,00 dm³ = 1000 cm³.",
        "2. Összefüggés: m(oldat) = ρ·V; γ = m(oldott anyag)/V = w·ρ·V/V.",
        "3. Átrendezés: γ = w·ρ·1000, ha ρ g/cm³-ben van és γ-t g/dm³-ben kérjük.",
        "4. Behelyettesítés: m(oldat) = 1,07·1000 = 1070 g; m(NaCl) = 0,100·1070 = 107 g; γ = 107/1,00 = 107 g/dm³.",
        "5. Mértékegység-ellenőrzés: g/dm³ a kért egység; (g/cm³)·1000 cm³/dm³ = g/dm³.",
        "6. Kerekítés: 107 g/dm³.",
        "7. Értelmezés: a tömegkoncentráció a molkoncentrációnál M-szer nagyobb: 107/58,44 ≈ 1,83 mol/dm³."
      ],
      explain: "γ = 0,100·1,07·1000 = 107 g/dm³.",
      retry: "Szorozd a sűrűséget 1000-rel, hogy g/dm³-t kapj, majd vedd a 10%-át."
    },
    {
      id: "od-p9", type: "numeric",
      q: "Mekkora a NaCl móltörtje egy 10,0 tömeg%-os oldatban? (M(NaCl) = 58,44; M(H₂O) = 18,02 g/mol)",
      answer: 0.0331, unit: "-", tolerance: 0.0004,
      steps: [
        "1. Adatok, átváltás: 100 g oldatra m(NaCl) = 10,0 g; m(H₂O) = 90,0 g; M(NaCl) = 58,44 g/mol; M(H₂O) = 18,02 g/mol.",
        "2. Összefüggés: x(B) = n(B)/n(összes), ahol n = m/M az anyagmennyiség.",
        "3. Átrendezés: n(NaCl) = 10,0/58,44; n(H₂O) = 90,0/18,02; x = n(NaCl)/[n(NaCl)+n(H₂O)].",
        "4. Behelyettesítés: n(NaCl) = 0,1711 mol; n(H₂O) = 4,9956 mol; x = 0,1711/(0,1711+4,9956) = 0,0331.",
        "5. Mértékegység-ellenőrzés: mol/(mol+mol) = dimenzionálatlan törtszám.",
        "6. Kerekítés: 0,0331.",
        "7. Értelmezés: a rendkívül kis érték azért van, mert egy vízmolekula sokkal kisebb tömegű, tehát sokkal több van belőle."
      ],
      explain: "0,1711/(0,1711+4,9956) ≈ 0,0331.",
      retry: "Először válts grammokat anyagmennyiségre, és csak azután vedd az arányt."
    },
    {
      id: "od-p10", type: "numeric",
      q: "100 g 20,0 tömeg% NaCl-oldatból mennyi vizet kell elpárologtatni 25,0 tömeg%-os oldathoz?",
      answer: 20.0, unit: "g", tolerance: 0.2,
      steps: [
        "1. Adatok, átváltás: m₁ = 100 g; w₁ = 0,200; w₂ = 0,250.",
        "2. Összefüggés: w₁m₁ = w₂m₂, mert a NaCl tömege párologtatáskor változatlan.",
        "3. Átrendezés: m₂ = w₁m₁/w₂; m(víz) = m₁ − m₂.",
        "4. Behelyettesítés: m(NaCl) = 0,200·100 = 20,0 g; m₂ = 20,0/0,250 = 80,0 g; m(víz) = 100 − 80,0 = 20,0 g.",
        "5. Mértékegység-ellenőrzés: w·g = g; g − g = g.",
        "6. Kerekítés: 20,0 g.",
        "7. Értelmezés: ellenőrzés: 20,0 g NaCl a 80,0 g oldatból pont 25,0%."
      ],
      explain: "m₂ = 20,0/0,250 = 80,0 g, tehát 20,0 g vizet kell eltávolítani.",
      retry: "A só tömege marad 20,0 g; ebből számold ki az új oldat tömegét."
    },
    {
      id: "od-p11", type: "text",
      qHtml: "<table class=\"mini-table\"><tr><th>Hőmérséklet (°C)</th><th>Oldhatóság (g/100 g víz)</th></tr><tr><td>20</td><td>31,6</td></tr><tr><td>40</td><td>64,0</td></tr><tr><td>60</td><td>110</td></tr><tr><td>80</td><td>169</td></tr></table>",
      q: "A táblázat egy só oldhatóságát mutatja. 100 g vízben 60 °C-on telített oldatot készítünk, majd 20 °C-re hűtjük. Mennyi kristály válik ki? Mennyi vált volna ki, ha csak 40 °C-ra hűtöttük volna?",
      answer: "A kristály tömege a két hőmérséklethez tartozó oldhatóság különbsége, mert a kristály vízmentes. 60 → 20 °C: 110 − 31,6 = 78,4 g. 60 → 40 °C: 110 − 64,0 = 46,0 g. A hűtés során az oldat túltelítetté válik, és a felesleg kristályosodik.",
      keywords: ["110", "31,6", "78,4", "64,0", "46,0", "túltelített"],
      accept: ["78,4 g és 46,0 g", "78,4 g kristály; 40 °C-ra 46 g"],
      explain: "A görbéről leolvasott oldhatóságok különbsége adja a kivált só tömegét 100 g vízre.",
      retry: "Nézd meg a 60 °C-os és a célhőmérséklethez tartozó értéket, és vond ki őket."
    },
    {
      id: "od-p12", type: "text",
      q: "Magyarázd meg, miért melegszik a víz NaOH oldásakor, és miért hűl NH₄NO₃ oldásakor!",
      answer: "Az oldódás két energia eredője: a rács szétbontása energiát igényel (pozitív), az ionok hidratációja energiát szabadít fel (negatív). NaOH-nál a hidratációs energia abszolút értéke nagyobb, mint a rácsbontási energia, ezért ΔH_oldás < 0, azaz exoterm az oldódás és a víz melegszik. NH₄NO₃-nál a rácsbontás igényel több energiát, ezért ΔH_oldás > 0, endoterm az oldódás és a víz hűl.",
      keywords: ["rácsenergia", "hidratáció", "exoterm", "endoterm", "negatív", "pozitív"],
      accept: ["NaOH: hidratáció > rács, melegszik; NH4NO3: rács > hidratáció, hűl"],
      explain: "ΔH_oldás = ΔH_rácsbontás + ΔH_hidratáció; az előjel dönt.",
      retry: "Mindkét esetben mondd meg, melyik tag a nagyobb, és abból következtess az előjelre."
    },
    {
      id: "od-p13", type: "numeric",
      q: "250 cm³ 0,200 mol/dm³ és 250 cm³ 0,100 mol/dm³ HCl-oldatot összeöntünk, majd 2,00 g NaOH-t adunk hozzá. Mennyi marad a felesleges HCl koncentrációja? (M(NaOH) = 40,0 g/mol; HCl + NaOH → NaCl + H₂O; a térfogat-kontrakciót hagyd figyelmen kívül!)",
      answer: 0.0500, unit: "mol/dm³", tolerance: 0.0006,
      steps: [
        "1. Adatok, átváltás: V₁ = V₂ = 250 cm³ = 0,250 dm³; c₁ = 0,200; c₂ = 0,100 mol/dm³; m(NaOH) = 2,00 g; M(NaOH) = 40,0 g/mol; V(össz) = 0,500 dm³.",
        "2. Összefüggés: n(HCl) = c₁V₁ + c₂V₂ (keverés); n(NaOH) = m/M; a reakció mólaránya 1:1, tehát a felesleg n(HCl) − n(NaOH); c = n/V.",
        "3. Átrendezés: n(felesleg) = c₁V₁ + c₂V₂ − m(NaOH)/M(NaOH); c(felesleg) = n(felesleg)/V(össz).",
        "4. Behelyettesítés: n(HCl) = 0,200·0,250 + 0,100·0,250 = 0,0500 + 0,0250 = 0,0750 mol; n(NaOH) = 2,00/40,0 = 0,0500 mol; n(felesleg) = 0,0250 mol; c = 0,0250/0,500 = 0,0500 mol/dm³.",
        "5. Mértékegység-ellenőrzés: mol/dm³·dm³ = mol; g/(g/mol) = mol; mol/dm³ a végeredmény.",
        "6. Kerekítés: 0,0500 mol/dm³.",
        "7. Értelmezés: a HCl van feleslegben, ezért az oldat savas marad; a semlegesítéshez további 0,0250 mol NaOH (1,00 g) kellene."
      ],
      explain: "n(HCl) = 0,0750 mol, n(NaOH) = 0,0500 mol, felesleg 0,0250 mol, c = 0,0250/0,500 = 0,0500 mol/dm³.",
      retry: "Előbb a két HCl-oldat anyagmennyiségét add össze, majd vond ki belőle a NaOH anyagmennyiségét."
    }
  ],
  pretest: [
    {
      id: "od-d1", type: "mcq",
      q: "Mennyi az oldott anyag tömege 200 g 15,0 tömeg%-os oldatban?",
      options: ["15,0 g", "30,0 g", "3,00 g", "170 g"],
      correct: 1,
      explain: "w = m(B)/m(oldat), tehát m(B) = 0,150·200 g = 30,0 g.",
      retry: "A tömegszázalékot az oldat teljes tömegére kell alkalmazni."
    },
    {
      id: "od-d2", type: "numeric",
      q: "Hány mol NaOH kell 500 cm³ 0,200 mol/dm³ oldathoz?",
      answer: 0.100, unit: "mol", tolerance: 0.001,
      steps: [
        "1. Adatok, átváltás: V = 500 cm³ = 0,500 dm³; c = 0,200 mol/dm³.",
        "2. Összefüggés: n = c·V.",
        "3. Átrendezés: nem kell.",
        "4. Behelyettesítés: n = 0,200·0,500 = 0,100 mol.",
        "5. Mértékegység-ellenőrzés: mol/dm³·dm³ = mol.",
        "6. Kerekítés: 0,100 mol.",
        "7. Értelmezés: fél dm³ oldatban a molkoncentráció felének megfelelő anyagmennyiség van."
      ],
      explain: "n = c·V = 0,200·0,500 = 0,100 mol.",
      retry: "A cm³-t oszd el 1000-rel, mielőtt beszorozod a koncentrációval."
    },
    {
      id: "od-d3", type: "text",
      q: "Mi a különbség a telített és a túltelített oldat között?",
      answer: "A telített oldat adott hőmérsékleten a maximálisan oldódó mennyiségű anyagot tartalmazza, és stabil. A túltelített oldat ennél többet tartalmaz, instabil, és kis kristály vagy rázás hatására a felesleg kiválik.",
      keywords: ["maximális", "instabil", "kiválik", "több"],
      explain: "A túltelített állapot átmeneti, és könnyen visszatér a telítettbe.",
      retry: "Gondolj arra, mi történik, ha egy kristályt dobunk az oldatba."
    },
    {
      id: "od-d4", type: "text",
      q: "Miért nem vezet a cukoroldat, de vezet a sóoldat?",
      answer: "A cukor (szacharóz) molekulárisan oldódik, nem keletkeznek szabad ionok, ezért nincs töltéshordozó. A NaCl erős elektrolit, vízben Na⁺ és Cl⁻ ionokra disszociál, amelyek szabadon mozognak és vezetik az áramot.",
      keywords: ["molekuláris", "ion", "disszociáció", "töltéshordozó"],
      explain: "A vezetőképesség feltétele a szabadon mozgó töltéshordozó.",
      retry: "Nézd meg, keletkeznek-e ionok az oldódáskor."
    },
    {
      id: "od-d5", type: "mcq",
      q: "Mi történik a koncentrációval hígításkor?",
      options: ["Nő, mert nő a térfogat", "Csökken, mert az oldott anyag mennyisége változatlan marad", "Nem változik", "Mindig a felére csökken"],
      correct: 1,
      explain: "c = n/V; n állandó, V nő, tehát c csökken: c₁V₁ = c₂V₂.",
      retry: "Csak oldószert adunk hozzá, az oldott anyag mennyisége nem változik."
    }
  ],
  recall: [
    { id: "od-r1", lessonId: "oldatok-l1", q: "Hogyan válts át g/100 g oldószer oldhatóságot tömegszázalékra?", a: "w = S/(100+S)·100%, ahol S a 100 g oldószerben oldódó tömeget jelöli.", accept: ["w = S/(100+S)*100%", "36/(136)*100%"] },
    { id: "od-r2", lessonId: "oldatok-l1", q: "Mi jellemzi a túltelített oldatot?", a: "Több oldott anyagot tartalmaz, mint a telített; instabil, kiválásra hajlamos.", accept: ["instabil", "kristályosodik"] },
    { id: "od-r3", lessonId: "oldatok-l2", q: "Mi a molkoncentráció és mértékegysége?", a: "c = n/V, ahol V a kész oldat térfogata; mértékegysége mol/dm³.", accept: ["c = n/V", "mol/dm³"] },
    { id: "od-r4", lessonId: "oldatok-l2", q: "Hogyan kapcsolódik γ és c?", a: "γ = c·M, illetve c = γ/M.", accept: ["gamma = c M", "c = gamma/M"] },
    { id: "od-r5", lessonId: "oldatok-l3", q: "Mi a hígítás alapösszefüggése?", a: "c₁V₁ = c₂V₂, mert a hozzáadott oldószer nem változtatja meg az oldott anyag mennyiségét.", accept: ["c1V1=c2V2", "n állandó"] },
    { id: "od-r6", lessonId: "oldatok-l3", q: "Melyik moláris tömeget használod CuSO₄·5H₂O-ból készített oldatnál?", a: "A hidrátét, 249,7 g/mol-t, mert a kristályvíz is a mért tömeg része.", accept: ["249,7 g/mol", "a kristályos anyag M-e"] },
    { id: "od-r7", lessonId: "oldatok-l4", q: "Mi az oldáshő képlete?", a: "ΔH_oldás = ΔH_rácsbontás + ΔH_hidratáció.", accept: ["oldáshő = rácsbontás + hidratáció", "ΔH = U + ΔHhidr"] },
    { id: "od-r8", lessonId: "oldatok-l5", q: "Mi marad változatlan a víz elpárologtatásakor?", a: "Az oldott anyag tömege; ezért w₁m₁ = w₂m₂.", accept: ["az oldott anyag", "w1m1=w2m2"] }
  ]
};
