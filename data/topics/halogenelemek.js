/* Források:
   - helyi forrás (2.0: nem mellékelt) (2.3 Halogénelemek és vegyületeik, 850–1016. sor)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   Közös alapok: #/tananyag/atomszerkezet (elektronszerkezet), #/tananyag/kemiai-kotesek (kötések, rácstípus),
   #/tananyag/anyagmennyiseg és #/tananyag/gazok (számítások). */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["halogenelemek"] = {
  intro: "A halogének a legreakcióképesebb nemfémek: az oktettjükből mindössze egy elektron hiányzik, ezért erős oxidálószerek. Emelt szinten nem elég a színek és halmazállapotok betanulása: a szerkezetből kell levezetni a forráspont- és oxidálóerő-trendet, a különböző reakciókat (víz, lúg, fém, hidrogén), a hidrogén-halogenidek saverejét, az oxosavakat és a halogénionok kimutatását. A klór ipari és környezeti szerepe, a fertőtlenítés és a veszélyek ugyanolyan fontosak, mint az egyenletek.",

  meta: {
    level: "emelt",
    estimatedMinutes: 165,
    objectives: [
      "Értsd a halogének vegyértékelektron-szerkezetét és vezetd le belőle a tulajdonságok trendjét.",
      "Írd fel és értelmezd a halogének reakcióit hidrogénnel, fémekkel, vízzel, lúgokkal és más halogenidekkel.",
      "Hasonlítsd össze a hidrogén-halogenideket, ismerd a sósavat és a halogenideket, és mutasd ki a halogénionokat.",
      "Értelmezd a hipó és az oxosavak oxidáló hatását, a klóros fertőtlenítést és Semmelweis jelentőségét.",
      "Számítsd ki klóros reakciók anyagmennyiségét és térfogatát többlépéses feladatokban.",
      "Értékeld a klór ipari és környezeti szerepét: freonok, dioxinok, biztonsági kockázatok."
    ],
    prerequisites: [
      { id: "atomszerkezet", title: "Atomszerkezet", why: "A vegyértékelektronok, a párosítatlan elektronok és az ionizációs energia fogalma ide kell." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A kovalens kötés polaritása, a hidrogénkötés és a molekularács a forráspont-trendek alapja." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A tömeg, anyagmennyiség és koncentráció átváltásai a klóros számításokhoz kellenek." },
      { id: "gazok", title: "Gázok", why: "A moláris térfogat (24,5 dm³/mol, 25 °C) kell a klór- és hidrogén-térfogatokhoz." }
    ],
    overview: [
      "A 17. csoport elemei (F, Cl, Br, I) ns²np⁵ szerkezetűek, egy elektron hiányzik az oktetthez.",
      "X₂ molekuláik apolárisak, molekularácsosak; a diszperziós erő növekedése miatt nő a forráspont lefelé.",
      "Oxidáló erejük csökken: F₂ > Cl₂ > Br₂ > I₂; ezt a standardpotenciálok és a halogenidek kiszorítása mutatja.",
      "Reakciók: H₂-vel HX, fémekkel halogenid, vízzel és lúggal-diszproporció, más halogenidekkel kiszorítás.",
      "A hidrogén-halogenidek közül a HF gyenge sav és üveget mar, a HCl, HBr, HI erős savak.",
      "Oxosavak: HOCl, HClO₃, HClO₄; a hipó (NaClO) és a klórvíz fertőtlenít, de veszélyes is."
    ],
    route: [
      "1. Szerkezet és trendek – szín, halmazállapot, oxidáló erő",
      "2. Reakciók H₂-vel, fémekkel, vízzel, lúgokkal – kiszorítás",
      "3. Hidrogén-halogenidek, sósav, sók, halogénionok kimutatása",
      "4. Oxosavak, hipó, klórvíz és fertőtlenítés",
      "5. Klór az iparban és a környezetben – összetett számítások"
    ],
    sources: [
      { label: "Hivatalos követelmény – 2.3 Halogénelemek és vegyületeik", path: "helyi forrás (2.0: nem mellékelt)", covers: "2.3.1 és 2.3.2 teljes fejezete, 850–1016. sor" },
      { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Halogének, sósav, kősó, ezüst-halogenidek, oxosavak" },
      { label: "Halogénelemek és vegyületeik – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Trendek, reakciók, hidrogén-halogenidek, környezeti hatások" },
      { label: "Jegyzetlap – halogének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gyors áttekintés, egyenletek és adatok" },
      { label: "Emelt érettségi kísérletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Klórfejlesztés, halogénion-kimutatás, kiszorítási kísérletek" }
    ]
  },

  sections: [
    {
      id: "halogenelemek-l1",
      title: "A halogének szerkezete, tulajdonságai és trendjei",
      minutes: 20,
      objectives: [
        "Add meg a halogének vegyértékelektron-szerkezetét és a X₂ molekulák kötését.",
        "Magyázd meg a szín és a halmazállapot változását a csoportban a diszperziós erővel.",
        "Indokold az oxidáló erő F₂ > Cl₂ > Br₂ > I₂ sorrendjét."
      ],
      prerequisites: ["atomszerkezet: vegyértékelektron, párosítatlan elektron", "kémiai kötések: molekularács, diszperziós erő"],
      html: `
        <p>A halogének a periódusos rendszer <b>17. csoportjában</b> (VII/A) vannak: fluor (F), klór (Cl), bróm (Br), jód (I), valamint a radioaktív asztát (At) és a mesterséges tennessz (Ts). A vizsgán az első négy elem számít. Az elektronhéj-alapokat lásd: <a href="#/tananyag/atomszerkezet">Atomszerkezet</a>.</p>

        <h4>Elektronszerkezet</h4>
        <div class="formula-block">
          F: &nbsp;[He] 2s² 2p⁵<br>
          Cl: [Ne] 3s² 3p⁵<br>
          Br: [Ar] 3d¹⁰ 4s² 4p⁵<br>
          I: &nbsp;[Kr] 4d¹⁰ 5s² 5p⁵
        </div>
        <p>Mindegyiknek <b>7 vegyértékelektronja</b> van (ns²np⁵), tehát <b>egy párosítatlan elektronja</b> van, és pontosan egy elektron hiányzik a teljes oktetthez. Emiatt:</p>
        <ul>
          <li>két atom egy-egy elektronját megosztva <b>X₂ molekulát</b> alkot (F₂, Cl₂, Br₂, I₂) – a kötés apoláris kovalens, mert azonos atomokról van szó;</li>
          <li>egy elektron felvételével <b>X⁻ halogenidiont</b> képeznek (F⁻, Cl⁻, Br⁻, I⁻), elérve a nemesgázszerkezetet;</li>
          <li>ezért <b>erős oxidálószerek</b>: más anyagból elektront vesznek el.</li>
        </ul>
        <p>A kötések és a rácstípusok alapjai: <a href="#/tananyag/kemiai-kotesek">Kémiai kötések</a>.</p>

        <h4>Szín, halmazállapot, forráspont</h4>
        <table class="mini-table">
          <tr><th>Elem</th><th>Molekula</th><th>Szín, halmazállapot (25 °C)</th><th>Olvadáspont (°C)</th><th>Forráspont (°C)</th></tr>
          <tr><td>fluor</td><td>F₂</td><td>halványsárga gáz</td><td>−220</td><td>−188</td></tr>
          <tr><td>klór</td><td>Cl₂</td><td>sárgászöld gáz</td><td>−101</td><td>−34</td></tr>
          <tr><td>bróm</td><td>Br₂</td><td>vörösesbarna folyadék (gőze barna)</td><td>−7,2</td><td>58,8</td></tr>
          <tr><td>jód</td><td>I₂</td><td>sötét ibolyásfekete szilárd anyag, fémes fényű; gőze ibolya</td><td>113,7</td><td>184,3</td></tr>
        </table>
        <div class="step-list">
          <div>1. Az X₂ molekulák <b>apolárisak</b>, ezért a halmazban csak <b>diszperziós erők</b> hatnak.</div>
          <div>2. Lefelé haladva egyre több elektron és nagyobb elektronfelhő → <b>nő a polarizálhatóság</b> → erősebb a diszperziós vonzás.</div>
          <div>3. Ezért <b>nő az olvadás- és forráspont</b>: F₂ és Cl₂ gáz, Br₂ folyadék, I₂ szilárd.</div>
          <div>4. A szín egyre <b>mélyebb</b>: a jód ibolyája a legintenzívebb. Emelt szinten úgy indokoljuk, hogy a nagyobb atomoknál kisebb az elektronok gerjesztési energiája, ezért a molekula a látható fény hosszabb hullámhosszú részét nyeli el.</div>
        </div>
        <p>A halogének szaga erős, irritáló és <b>mérgező</b>; a bróm és a klór gőze a légutakat károsítja. Oldhatóságuk: vízben korlátozott (klórvíz, brómvíz), apoláris oldószerekben (pl. hexán, kloroform, korábban CCl₄) sokkal jobb – ezt használjuk ki a kimutatásnál. A jód vízben szinte nem oldódik, de <b>KI-oldatban jodidionokkal I₃⁻-iont alkotva</b> jól oldódik: ez a <b>Lugol-oldat</b>; a jódalkohol (jodtinktúra) szintén orvosi felhasználású.</p>

        <h4>Oxidáló erő és standardpotenciál <span class="badge badge-brand">EMELT</span></h4>
        <div class="formula-block">X₂ + 2e⁻ → 2X⁻ &nbsp;&nbsp;E° (V): F₂/F⁻ = +2,87 &gt; Cl₂/Cl⁻ = +1,36 &gt; Br₂/Br⁻ = +1,07 &gt; I₂/I⁻ = +0,54</div>
        <p>Minél nagyobb a standardpotenciál, annál erősebben vonja el az elektronokat a molekula, tehát annál erősebb oxidálószer. A fluor ezért még a vizet is oxidálja, a jód viszont már csak erős redukálószerekkel reagál. Ez magyarázza a kiszorítási reakciókat is: a fluor minden más halogenidet kiszorít, a klór a bromidot és a jodidot, a bróm a jodidot, a jód viszont egyiket sem.</p>
        <div class="callout"><b>Érdekes kivétel – magyarázata:</b> a F–F kötés (kb. 158 kJ/mol) gyengébb a Cl–Clénél (kb. 243 kJ/mol), mégis a fluor a legreakcióképesebb. Az ok az, hogy a Fluor rendkívül nagy elektronegativitása és a kis F⁻ ion óriási hidratációs energiája miatt a reakció összenergiája rendkívül kedvező. A kötési energia önmagában tehát nem elég a reakciókészség megítéléséhez.</div>
        <div class="callout"><b>Gyakori hiba:</b> a brómot „gáznak”, a jódot „barna folyadéknak” nevezik. A bróm a legkevesebb folyékony elem egyike (szobahőmérsékleten folyadék), a jód szilárd, de könnyen <b>szublimál</b> ibolya színű gőzzé.</div>
      `,
      commonMistakes: [
        { mistake: "A halogént mint elemet X⁻ ionnak vagy X₂ molekulának írják fel felváltva, megkülönböztetés nélkül.", why: "Az elem szobahőmérsékleten X₂ molekulaként fordul elő; az X⁻ a redukált ion (halogenid), amely sókban található." },
        { mistake: "A forráspontot a molekulatömeg növekedésével magyarázzák, de nem említik a diszperziós erőt.", why: "A molekulatömeg önmagában nem ok: a polarizálhatóság növekedése erősíti a diszperziós kölcsönhatást, ez emeli a forráspontot." },
        { mistake: "A fluor gyenge F–F kötése miatt azt gondolják, hogy a fluor kevésbé oxidáló, mint a klór.", why: "A hidratációs energia és az elektronegativitás miatt a fluor a legerősebb oxidálószer (E° = +2,87 V)." }
      ],
      summary: [
        "A halogének 7 vegyértékelektronja van (ns²np⁵), ezért egy elektron felvételére törekszenek.",
        "X₂ molekuláik apolárisak, molekularácsosak; lefelé nő a diszperziós erő és a forráspont.",
        "Színük egyre mélyebb: F₂ halványsárga, Cl₂ sárgászöld, Br₂ vörösesbarna, I₂ ibolyásfekete.",
        "Oxidáló erő: F₂ > Cl₂ > Br₂ > I₂; ezt a standardpotenciálok igazolják."
      ],
      selfCheck: [
        "Hány párosítatlan elektronja van a klóratomnak?",
        "Miért folyékony a bróm, de szilárd a jód szobahőmérsékleten?",
        "Melyik halogén a legerősebb oxidálószer, és miért?",
        "Mi a Lugol-oldat, és hogyan oldja a jódot?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.3.1 Anyagszerkezet, Tulajdonságok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Halogének szerkezete, színe, halmazállapota, oxidáló hatása, trendek (852–889. sor)" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Halogének tulajdonságai és összehasonlítása" },
        { label: "Halogénelemek – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Trendek, standardpotenciálok, szín és oldhatóság" }
      ]
    },

    {
      id: "halogenelemek-l2",
      title: "Reakciók hidrogénnel, fémekkel, vízzel, lúgokkal",
      minutes: 22,
      objectives: [
        "Írd fel a halogének reakcióit hidrogénnel és fémekkel.",
        "Értsd meg a klór vízzel és lúggal lejátszódó diszproporciós reakcióit.",
        "Döntsd el standardpotenciálok alapján, melyik halogenidot képes kiszorítani egy halogén."
      ],
      prerequisites: ["halogenelemek-l1: oxidálóerő-trend", "kémiai átalakulások: redoxi, oxidációs szám", "hidrogen-l3: H₂ + halogén reakciók"],
      html: `
        <p>A halogének közös redoxi jellegük miatt szinte minden reakcióban <b>0-ról −1-re</b> változik az oxidációs számuk (redukálódnak), miközben a másik reagens oxidálódik. Kivétel a vízzel és lúggal való reakció, ahol <b>diszproporció</b> történik: ugyanaz az elem egyszerre oxidálódik és redukálódik.</p>

        <h4>1. Reakció hidrogénnel</h4>
        <div class="formula-block">
          H₂ + F₂ → 2HF &nbsp;(sötétben, alacsony hőmérsékleten robbanásszerű)<br>
          H₂ + Cl₂ → 2HCl &nbsp;(fény hatására gyökös láncreakció)<br>
          H₂ + Br₂ → 2HBr &nbsp;(melegítésre)<br>
          H₂ + I₂ ⇌ 2HI &nbsp;(melegítésre, reverzibilis)
        </div>
        <p>A reakcióképesség itt is F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂. A klór–hidrogén reakció <b>fényérzékeny</b>: napfényben robbanhat, sötétben lassú. Ezért a klórt és a hidrogént sötét, hűvös helyen, külön kell tárolni.</p>

        <h4>2. Reakció fémekkel</h4>
        <div class="formula-block">
          2Na + Cl₂ → 2NaCl &nbsp;(élénk sárga láng, fehér füst)<br>
          2Fe + 3Cl₂ → 2FeCl₃ &nbsp;(a vas <b>+3</b>-as állapotba kerül!)<br>
          Cu + Cl₂ → CuCl₂<br>
          2Al + 3Cl₂ → 2AlCl₃
        </div>
        <div class="callout"><b>Vizsgacsapda:</b> a vas klórozásakor <b>FeCl₃</b> keletkezik, nem FeCl₂, mert a klór elég erős oxidálószer ahhoz, hogy a vasat a +3 oxidációs számig oxidálja. Ezzel szemben a híg sósav FeCl₂-t ad: Fe + 2HCl → FeCl₂ + H₂. A fluor sok fémet <b>passzivál</b> egy vékony fluoridréteggel, ezért nikkel- és teflonedényekben tárolják.</div>

        <h4>3. Reakció vízzel – diszproporció</h4>
        <div class="formula-block">
          2F₂ + 2H₂O → 4HF + O₂↑ &nbsp;(a fluor <b>oxidálja a vizet</b>)<br>
          Cl₂ + H₂O ⇌ HCl + HOCl &nbsp;(klórvíz; Cl: 0 → −1 és +1)<br>
          Br₂ + H₂O ⇌ HBr + HOBr &nbsp;(kisebb mértékben)<br>
          I₂ + H₂O ⇌ HI + HOI &nbsp;(elnagyítható)
        </div>
        <p>A klórvíz sárgászöld, savanyú kémhatású oldat. A <b>hipoklórossav (HOCl)</b> erős oxidálószer, ezért <b>fakító és fertőtlenítő</b> hatású. Fény hatására bomlik:</p>
        <div class="formula-block">2HOCl → 2HCl + O₂↑ &nbsp;(vagy összesen: 2Cl₂ + 2H₂O → 4HCl + O₂↑)</div>
        <p>A bróm és a jód vízzel való reakciója egyre kevésbé jelentős, mert oxidáló erejük kisebb.</p>

        <h4>4. Reakció lúgokkal</h4>
        <div class="formula-block">
          Hideg, híg lúg: &nbsp;Cl₂ + 2NaOH → NaCl + NaClO + H₂O<br>
          Forró, tömény lúg: &nbsp;3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O
        </div>
        <p>Szintén diszproporció: a klór egyszerre lesz −1 (klorid) és +1 (hipoklorit), illetve +5 (klorát). A hideg, híg lúgban keletkező <b>nátrium-hipoklorit (NaClO)</b> a háztartási „hipo” hatóanyaga – erről a 4. leckében részletesen.</p>

        <h4>5. Kiszorítási reakciók <span class="badge badge-brand">EMELT</span></h4>
        <div class="formula-block">
          Cl₂ + 2KBr → 2KCl + Br₂<br>
          Br₂ + 2KI → 2KBr + I₂<br>
          Cl₂ + 2KI → 2KCl + I₂<br>
          I₂ + KCl → nem reagál
        </div>
        <p>A döntés a standardpotenciálok alapján: az erősebb oxidálószer (nagyobb E°) kiszorítja a gyengébbet a halogenidjéből. A kísérletben a felszabaduló bróm barna, a jód ibolya színe, illetve szerves oldószerben vagy keményítővel mutatható ki. Ugyanezt a képességet használja ki a klóros fertőtlenítés is.</p>

        <h4>6. Klór laboratóriumi előállítása</h4>
        <div class="formula-block">
          MnO₂ + 4HCl(tömény) → MnCl₂ + Cl₂↑ + 2H₂O &nbsp;(melegítés)<br>
          2KMnO₄ + 16HCl(tömény) → 2KCl + 2MnCl₂ + 5Cl₂↑ + 8H₂O
        </div>
        <p>A hivatalos követelmény emelt szinten kifejezetten kéri a <b>sósav és a kálium-permanganát</b> reakciójának egyenletét. Mindkét eljárásban a tömény sósav szolgáltatja a kloridionokat, amelyeket az oxidálószer (MnO₂, illetve KMnO₄) klórgázzá oxidál. A klór iparilag sósavoldat elektrolízisével keletkezik (lásd 5. lecke). <b>A klórfejlesztés veszélyes, kizárólag bemutatóban végezhető.</b></p>
      `,
      commonMistakes: [
        { mistake: "A vas + klór reakcióban FeCl₂-t írnak.", why: "A klór erős oxidálószer: 2Fe + 3Cl₂ → 2FeCl₃. A híg sósav ezzel szemben FeCl₂-t ad." },
        { mistake: "A Cl₂ + H₂O reakciót egyszerű savképzésnek tartják, és csak HCl-t írnak.", why: "Diszproporció történik: Cl₂ + H₂O ⇌ HCl + HOCl; a klór egyszerre −1 és +1 oxidációs számú." },
        { mistake: "Azt gondolják, hogy a jód is kiszorítja a brómot a bromidból, mert „mindegyik halogén hasonló”.", why: "A kiszorítás csak erősebb oxidálószertől megy végbe: I₂ E°-ja kisebb, mint Br₂-é, tehát I₂ nem oxidálja a Br⁻-t." }
      ],
      summary: [
        "H₂-vel HX keletkezik: F₂ robban, Cl₂ fényre reagál, I₂-vel az egyensúly reverzibilis.",
        "A klór fémeket magas oxidációs számra oxidál: 2Fe + 3Cl₂ → 2FeCl₃.",
        "Vízzel és lúggal diszproporció: Cl₂ + H₂O ⇌ HCl + HOCl; Cl₂ + 2NaOH → NaCl + NaClO + H₂O.",
        "Erősebb halogén kiszorítja a gyengébbet halogenidjéből (E° alapján).",
        "Klór laborban: MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O vagy KMnO₄ + HCl – csak bemutatóban."
      ],
      selfCheck: [
        "Miért keletkezik FeCl₃ és nem FeCl₂ a vas klórozásakor?",
        "Mi a klórvíz két komponense, és melyik a fertőtlenítő?",
        "Mi történik a klórral forró, tömény NaOH-oldatban?",
        "Kiszorítja-e a bróm a kloridot? Magyarázd!"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.3.1 Tulajdonságok, Előállítás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakciók vízzel, lúggal, fémekkel, H₂-vel; KMnO₄ + HCl (860–906. sor)" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Klór reakciói, laboratóriumi előállítása" },
        { label: "Halogénelemek – ELTE", path: "helyi forrás (2.0: nem mellékelt)", covers: "Diszproporció, kiszorítás, standardpotenciálok" },
        { label: "Emelt érettségi kísérletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Klórfejlesztés és kiszorítási kísérletek" }
      ]
    },

    {
      id: "halogenelemek-l3",
      title: "Hidrogén-halogenidek, sósav, sók és a halogénionok kimutatása",
      minutes: 22,
      objectives: [
        "Hasonlítsd össze a HF, HCl, HBr, HI molekulákat forráspont és saverősség szerint.",
        "Írd fel a sósav előállítását és reakcióit, valamint a NaCl rácstípusát.",
        "Mutasd ki a klorid-, bromid- és jodidionokat ezüst-nitráttal és extrakcióval."
      ],
      prerequisites: ["halogenelemek-l2: H₂ + X₂ reakciók", "kémiai kötések: hidrogénkötés", "oldatok: molkoncentráció"],
      html: `
        <p>A hidrogén-halogenidek (HF, HCl, HBr, HI) poláris kovalens molekulák: a hidrogén részleges pozitív, a halogén részleges negatív töltésű. Vízben oldódva <b>savak</b>, mert protonot adnak át a víznek: HCl + H₂O → H₃O⁺ + Cl⁻. A hidrogén és a halogén kötésének alapjai a <a href="#/tananyag/kemiai-kotesek">Kémiai kötések</a> témakörben vannak.</p>

        <h4>Forráspont és saverősség <span class="badge badge-brand">EMELT</span></h4>
        <table class="mini-table">
          <tr><th>Vegyület</th><th>Forráspont (°C)</th><th>Saverősség</th><th>Magyarázat</th></tr>
          <tr><td>HF</td><td>+19,5</td><td>gyenge sav</td><td>Erős hidrogénkötések (magas forráspont), erős H–F kötés (nehezen disszociál)</td></tr>
          <tr><td>HCl</td><td>−85</td><td>erős sav</td><td>Nincs hidrogénkötés; teljes disszociáció</td></tr>
          <tr><td>HBr</td><td>−67</td><td>erős sav</td><td>Gyengébb H–Br kötés → még erősebb sav</td></tr>
          <tr><td>HI</td><td>−35</td><td>legerősebb</td><td>Legyengébb H–I kötés → könnyebben ad le protonot</td></tr>
        </table>
        <div class="step-list">
          <div>1. A <b>HF</b> kivétel: molekulái között hidrogénkötés alakul ki, ezért forráspontja rendkívül magas a többi hidrogén-halogenidhez képest.</div>
          <div>2. HCl-től HI-ig nő a moláris tömeg és a polarizálhatóság, ezért nő a diszperziós erő és a forráspont.</div>
          <div>3. A saverősség is nő lefelé: a H–X kötés egyre gyengébb (567 → 431 → 366 → 299 kJ/mol), így a proton könnyebben leválik.</div>
          <div>4. A HF emellett <b>üveget mar</b>: SiO₂ + 4HF → SiF₄↑ + 2H₂O, ezért műanyag (polietilén, PTFE) edényben tárolják.</div>
        </div>

        <h4>A sósav (HCl-oldat)</h4>
        <p>A hidrogén-klorid színtelen, szúrós szagú gáz, amely a levegő nedvességében <b>füstöl</b> (kis savas cseppeket képez). Vízben rendkívül jól oldódik; az oldat a <b>sósav</b>, erős sav.</p>
        <div class="formula-block">
          Labor: &nbsp;NaCl + H₂SO₄(tömény) → NaHSO₄ + HCl↑ &nbsp;(250 °C alatt)<br>
          Ipar: &nbsp;H₂ + Cl₂ → 2HCl, majd vízben abszorpció<br>
          Fém + sósav: &nbsp;Zn + 2HCl → ZnCl₂ + H₂↑ &nbsp;(csak a H-nél reakcióképesebb fémek)<br>
         oxid + sav: &nbsp;CuO + 2HCl → CuCl₂ + H₂O
        </div>
        <p>Tömény sósavban a HCl tömegszázaléka kb. 37%, koncentrációja kb. 12 mol/dm³. A gázként és az oldatként való megjelenését nem szabad összekeverni: a „HCl(g)” hidrogén-klorid gáz, a „HCl(aq)” a sósav.</p>

        <h4>Szervetlen kloridok és a kősó</h4>
        <p>Az <b>ionos halogenidek</b> (NaCl, KCl, CaCl₂, AgCl) ionrácsban kristályosodnak. A <b>kősó (NaCl)</b> ionrácsában minden Na⁺-t hat Cl⁻ vesz körül és fordítva (koordinációs szám 6). Emiatt magas az olvadáspontja (801 °C), szilárd állapotban nem vezet, olvadékban és oldatban viszont igen. Vízben kb. 36 g oldódik 100 g vízben 25 °C-on, és az oldhatósága kevéssé függ a hőmérséklett – ezért nem lehet egyszerű hűtéssel jól kikristályosítani (lásd: <a href="#/tananyag/oldatok">Oldatok, koncentráció</a>). A kősót élelmiszerként, tartósítószerként, téli útszórószerként és a klór–alkáli ipar alapanyagaként használják.</p>

        <h4>Halogénionok kimutatása</h4>
        <div class="step-list">
          <div>1. Az oldatot <b>híg salétromsavval</b> savanyítjuk (a karbonát, szulfit stb. zavaró ionok eltávolítására), majd <b>AgNO₃-oldatot</b> adunk hozzá.</div>
          <div>2. <b>Cl⁻:</b> fehér, tejszerű AgCl-csapadék: Ag⁺ + Cl⁻ → AgCl↓. Híg ammóniában <b>feloldódik</b> ([Ag(NH₃)₂]⁺ komplexként).</div>
          <div>3. <b>Br⁻:</b> krémszínű AgBr, ammóniában csak részben oldódik.</div>
          <div>4. <b>I⁻:</b> sárga AgI, ammóniában <b>nem</b> oldódik.</div>
          <div>5. Alternatív módszer: klórvízzel és apoláris oldószerrel (pl. hexán) kivonjuk a szabad halogént – a bróm <b>narancsbarna</b>, a jód <b>ibolya</b> színű réteget ad; a jód keményítővel <b>kék</b> komplexet képez.</div>
        </div>
        <div class="formula-block">Ag⁺ + X⁻ → AgX↓ &nbsp;(X = Cl, Br, I) &nbsp;&nbsp; 2AgBr → 2Ag + Br₂ &nbsp;(fény hatására)</div>
        <p>Az ezüst-halogenidek <b>fényérzékenyek</b>, ezért a fényképezés alapanyagai; sötétben kell tárolni őket. (Az AgF kivétel: jól oldódik vízben.)</p>

        <h4>Kidolgozott példa – klórfejlesztésből gáztérfogat</h4>
        <p>8,70 g mangán-dioxid felesleges tömény sósavval reagál. Mekkora térfogatú klór keletkezik 25 °C-on, és mennyi HCl fogy el? (M(MnO₂) = 86,94 g/mol; M(HCl) = 36,46 g/mol; V<sub>m</sub> = 24,5 dm³/mol.)</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(MnO₂) = 8,70 g; HCl feleslegben; V<sub>m</sub> = 24,5 dm³/mol.</div>
          <div><b>Összefüggések:</b> MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O; n = m/M; V = n · V<sub>m</sub>; n(HCl) = 4 · n(MnO₂).</div>
          <div><b>Rendezés:</b> először n(MnO₂), majd a mólarányokból n(Cl₂) és n(HCl), végül V(Cl₂) és m(HCl).</div>
          <div><b>Behelyettesítés:</b> n(MnO₂) = 8,70 / 86,94 = 0,100 mol; n(Cl₂) = 0,100 mol; n(HCl) = 0,400 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> g/(g/mol) = mol; mol · dm³/mol = dm³; mol · g/mol = g. ✔</div>
          <div><b>Számolás:</b> V(Cl₂) = 0,100 · 24,5 = <b>2,45 dm³</b>; m(HCl) = 0,400 · 36,46 = <b>14,6 g</b>.</div>
          <div><b>Értelmezés:</b> kb. 2,5 liter mérgező klórgáz keletkezik, ezért a kísérletet csak elszívószekrényben, bemutató keretében szabad elvégezni.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A HF saverősségét a hidrogénkötés miatt „nagyobbnak” tartják, mint a HCl-ét.", why: "A hidrogénkötés a forráspontot emeli; a saverősséget a H–X kötés erőssége szabja. A HF gyenge sav, a HCl erős." },
        { mistake: "A HCl-gázt és a sósavat azonosítják, és azt írják, hogy a sósav gőze fehér füstöt alkot.", why: "A HCl(g) színtelen gáz, de a levegő nedvességében sósavcseppeket képez, ezért látható füst. A sósav maga az oldat." },
        { mistake: "Ezüst-nitráttal savanyítás nélkül mutatják ki a kloridot, és minden fehér csapadékot AgCl-nek tartanak.", why: "Karbonát-, szulfit- stb. ionok is csapadékot adhatnak; ezért először híg HNO₃-mal savanyítunk, és AgCl esetén ellenőrizzük az ammóniás oldhatóságot." }
      ],
      summary: [
        "A HF hidrogénkötés miatt magas forráspontú, de gyenge sav; üveget mar, műanyag edény kell hozzá.",
        "HCl, HBr, HI erős savak; lefelé nő a saverősség, mert gyengül a H–X kötés.",
        "A sósav HCl(g) vizes oldata; NaCl + H₂SO₄ → NaHSO₄ + HCl↑ laborban.",
        "A kősó ionrácsos, magas olvadáspontú, vízben jól oldódik.",
        "Cl⁻ fehér, Br⁻ krémszínű, I⁻ sárga AgX-csapadékot ad; ammóniában egyre kevésbé oldódik."
      ],
      selfCheck: [
        "Miért forr magasabban a HF, mint a HCl?",
        "Melyik a legerősebb sav: HF, HCl, HBr vagy HI?",
        "Miért nem tárolható HF üvegben?",
        "Hogyan különböztetjük meg a klorid- és a jodidiont?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.3.2.1 Hidrogén-halogenidek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szerkezet, forráspontviszonyok, saverősség, HF üvegre hatása (928–967. sor)" },
        { label: "Hivatalos követelmény – 2.3.2.2–2.3.2.3 Kősó, ezüst-halogenidek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kősó rácsa, ezüst-halogenidek színe és fényérzékenysége (968–1001. sor)" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Sósav, halogenidek, kimutatások" },
        { label: "Jegyzetlap – halogének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hidrogén-halogenidek adatai és egyenletei" }
      ]
    },

    {
      id: "halogenelemek-l4",
      title: "Oxosavak, hipó, klórvíz és fertőtlenítés",
      minutes: 20,
      objectives: [
        "Add meg a klór oxosavainak képletét és oxidációs számát.",
        "Magyázd meg a nátrium-hipoklorit előállítását, kémhatását és oxidáló hatását.",
        "Értelmezd a klóros fertőtlenítést és Semmelweis Ignác munkásságának kémiai vonatkozását."
      ],
      prerequisites: ["halogenelemek-l2: klór + víz és klór + lúg", "kémhatás, pH: sav–bázis egyensúly", "hidrogen-l4: hidrogénkötés (a víz oldó szerepe)"],
      html: `
        <p>A klór több <b>oxosavat</b> is alkot, amelyekben a klór oxidációs száma pozitív, mert az oxigén és a fluor elektronvonzóbb nála. Ezek saverőssége és oxidáló hatása nem párhuzamos – ezt a vizsgán gyakran kérdezik.</p>

        <h4>A klór oxosavai</h4>
        <table class="mini-table">
          <tr><th>Név</th><th>Képlet</th><th>Cl oxidációs száma</th><th>Tulajdonság</th></tr>
          <tr><td>hipoklórossav</td><td>HOCl (HClO)</td><td>+1</td><td>gyenge, de <b>erősen oxidáló</b>, instabil, fertőtlenít</td></tr>
          <tr><td>klórossav</td><td>HClO₂</td><td>+3</td><td>közepesen erős sav, oxidáló</td></tr>
          <tr><td>klórsav</td><td>HClO₃</td><td>+5</td><td>erős sav, erős oxidálószer; sója a klorát (KClO₃)</td></tr>
          <tr><td>perklórsav</td><td>HClO₄</td><td>+7</td><td>a <b>legerősebb sav</b>, híg oldatban gyakorlatilag nem oxidál; töményen, forrón viszont erős oxidálószer</td></tr>
        </table>
        <div class="callout"><b>Emelt szintű összefüggés:</b> híg vizes oldatban a legkisebb oxidációs számú <b>HOCl</b> a legerősebb oxidálószer, míg a legnagyobb oxidációs számú HClO₄ a leggyengébb – ez fordított, mint a saverősség sorrendje. A magyarázat az, hogy a kis, +1-es klór könnyebben vált vissza stabil −1-es kloridionná, ezért könnyen ad át oxigént más anyagnak. A <span class="badge badge-brand">EMELT</span> jelölés itt különösen indokolt.</div>

        <h4>A hipó (NaOCl-oldat)</h4>
        <div class="formula-block">Cl₂ + 2NaOH → NaCl + NaClO + H₂O &nbsp;(hideg, híg lúg)</div>
        <p>A nátrium-hipoklorit oldata <b>lúgos kémhatású</b> (pH kb. 11), mert a hipoklorition hidrolizál:</p>
        <div class="formula-block">ClO⁻ + H₂O ⇌ HOCl + OH⁻</div>
        <p>Az oldat hatóanyaga a szabad HOCl, amely erős oxidálószer: elbontja a színezékeket (tehát <b>fakít</b>), és elpusztítja a baktériumokat. Fény, meleg és nehézfém-ionok hatására a hipoklorit bomlik:</p>
        <div class="formula-block">3ClO⁻ → ClO₃⁻ + 2Cl⁻</div>
        <div class="callout"><b>Veszély – otthoni kísérlet TILOS:</b> a hipót <b>savval</b> keverve mérgező klórgáz szabadul fel: <b>ClO⁻ + Cl⁻ + 2H⁺ → Cl₂↑ + H₂O</b>. Ammóniával vagy ammóniatartalmú tisztítószerekkel keverve <b>klóraminok</b> (NH₂Cl, NHCl₂, NCl₃) keletkeznek, amelyek szintén mérgezőek. Ezért a háztartási tisztítószereket <b>soha nem szabad egymással keverni</b> – különösen a hipót sósavval, ecettel vagy ammóniás szerrel.</div>

        <h4>Klórvíz és fertőtlenítés</h4>
        <p>A klórvíz a klór vizes oldata: <b>Cl₂ + H₂O ⇌ HCl + HOCl</b>. Sárgászöld színű, savanyú, és a HOCl miatt <b>fakító</b> hatású. Ha kék litmuszpapírt belemártunk, először <b>vörösre</b> válik (sav), majd <b>kifehéredik</b> (oxidációs fakítás). Ez a fakítás <b>visszafordíthatatlan</b>, ellentétben például a kén-dioxidéval.</p>
        <div class="step-list">
          <div>1. A HOCl kis, semleges molekula, ezért bejut a baktérium sejtjébe.</div>
          <div>2. A sejtben oxidálja az enzimeket és a sejtfal komponenseit, így a mikroba elpusztul.</div>
          <div>3. A klórt ezért használják ivóvíz-, uszoda- és szennyvízfertőtlenítésre, valamint orvosi eszközök sterilizálására.</div>
          <div>4. Ammóniát is tartalmazó vízben a klór <b>klóraminokat</b> képez, amelyek szintén fertőtlenítenek, de lassabban és kevésbé kellemes illatúak.</div>
        </div>
        <p><b>Semmelweis Ignác</b> (1818–1865) 1847-ben vezette be a kézmosást klórmész-(hipoklorit-)oldattal a szülészeti osztályon, miután felismerte, hogy a „gyermekágyi lázat” a vizsgáló orvosok keze terjeszti. A kloridok és hipokloritok oxidáló hatása pusztította el a kórokozókat; intézkedése drámaian csökkentette a halálozást. A hivatalos követelmény emelt szinten kifejezetten kéri a munkásság kémiai vonatkozásainak és jelentőségének ismeretét.</p>
        <div class="callout"><b>Élettani hatás:</b> a klór a légutak erős irritánsa, belélegezve köhögést, fulladást okoz; háztartási balesetek gyakran a hipó és egy sav véletlen összeöntéséből származnak. A klórt tartalmazó palackokat szellőztetett helyen, gyermekektől elzárva tároljuk.</div>
      `,
      commonMistakes: [
        { mistake: "Azt állítják, hogy a HClO₄ a legerősebb oxidálószer is, mert a legerősebb sav.", why: "Híg oldatban a HOCl a legerősebb oxidálószer; a perklórsav saverőssége nagy, de oxidáló hatása híg oldatban csekély." },
        { mistake: "A hipót semleges oldatnak tartják, mert NaClO só.", why: "A ClO⁻ gyenge sav konjugált bázisa, hidrolizál: ClO⁻ + H₂O ⇌ HOCl + OH⁻, ezért lúgos." },
        { mistake: "A klóros fakítást reversibilisnek hiszik, mint a SO₂-vel való fakítást.", why: "A HOCl oxidálja a színezéket, tehát a fakítás maradandó; a SO₂ redukcióval, átmenetileg fakít." }
      ],
      summary: [
        "Oxosavak: HOCl (+1), HClO₂ (+3), HClO₃ (+5), HClO₄ (+7); saverősségük nő, oxidáló hatásuk híg oldatban csökken.",
        "A hipót hideg lúg és klór reakciójával állítják elő: Cl₂ + 2NaOH → NaCl + NaClO + H₂O.",
        "A NaClO lúgos, oxidáló, fakító és fertőtlenítő; savval klórgázt, ammóniával klóraminokat ad.",
        "A klórvíz HCl-t és HOCl-t tartalmaz; a HOCl oxidálja a baktériumokat.",
        "Semmelweis klórmészes kézmosása a kémiai fertőtlenítés történelmi példája."
      ],
      selfCheck: [
        "Mi a hipoklórossav képlete és a klór oxidációs száma benne?",
        "Miért lúgos a NaClO-oldat?",
        "Mi történik, ha a hipót sósavval keverjük?",
        "Miért fontos Semmelweis Ignác kézmosása a kémia szempontjából?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.3.2.4 Hypo (NaOCl-oldat)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Összetétel, kémhatás, oxidáló hatás, háztartási veszélyek (1002–1013. sor)" },
        { label: "Hivatalos követelmény – 2.3.1 Élettani hatás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Klór mérgező hatása, fertőtlenítés, Semmelweis (875–878, 907–915. sor)" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oxosavak, hipó, klórvíz, fertőtlenítés" },
        { label: "Halogénelemek – ELTE", path: "helyi forrás (2.0: nem mellékelt)", covers: "Klór élettani hatása, háztartási kockázatok" }
      ]
    },

    {
      id: "halogenelemek-l5",
      title: "A klór iparban és a környezetben – összetett számítások",
      minutes: 24,
      objectives: [
        "Értsd meg a klór–alkáli elektrolízist és a keletkező anyagok felhasználását.",
        "Magyázd meg a freonok és a dioxinok környezeti hatását.",
        "Oldj meg többlépéses sztöchiometriai feladatot a klór ipari folyamataira."
      ],
      prerequisites: ["halogenelemek-l4: hipó, NaClO", "elektrokémia: elektrolízis alapjai", "anyagmennyiség és gázok: m → n → V"],
      html: `
        <h4>Klór–alkáli elektrolízis</h4>
        <div class="formula-block">2NaCl(aq) + 2H₂O → 2NaOH(aq) + H₂↑ + Cl₂↑ &nbsp;(diafragma- vagy membráncellában)</div>
        <p>A tömény konyhasóoldat elektrolízisekor a katódon víz redukálódik (H₂ és OH⁻ keletkezik → NaOH), az anódon kloridion oxidálódik (Cl₂). A diaphragm vagy membrán <b>megakadályozza, hogy a klór és a hidroxidion összekeveredjen</b> – ellenkező esetben hipó keletkezne a kívánt termékek helyett. A három fő termék:</p>
        <ul>
          <li><b>klór:</b> PVC (polivinil-klorid), oldószerek, fehérítőszerek, fertőtlenítők, HCl gyártás;</li>
          <li><b>nátrium-hidroxid:</b> szappan-, papír-, textilipar;</li>
          <li><b>hidrogén:</b> üzemanyag, ammóniaszintézis, hidrogénezés (lásd: <a href="#/tananyag/hidrogen">Hidrogén</a>).</li>
        </ul>
        <p>Az ipari klór legnagyobb felhasználója a <b>PVC-gyártás</b>: a vinil-klorid (CH₂=CHCl) polimerizációjával (–CH₂–CHCl–)ₙ keletkezik. A műanyag tartós, tűzállóbb sok más polimernél, de égetésekor <b>sósav</b> és mérgező szerves klórvegyületek keletkezhetnek, ezért az újrahasznosítása és az ellenőrzött égetése fontos.</p>

        <h4>Freonok és az ózonréteg <span class="badge badge-brand">EMELT</span></h4>
        <p>A <b>freonok</b> (CFC-k, pl. CFCl₃ és CF₂Cl₂) klórt, fluort és szenet tartalmazó, nem gyúlékony, kis toxicitású gázok voltak, amelyeket hűtőközegként, spray-k hajtóanyagaként és habosítóanyagként használtak. A probléma az, hogy a troposzférában rendkívül stabilak, ezért feljutnak a sztratoszférébe, ahol UV-fény hatására klórradikálisokat adnak le:</p>
        <div class="formula-block">
          CFCl₃ + UV → CFCl₂· + Cl·<br>
          Cl· + O₃ → ClO· + O₂<br>
          ClO· + O → Cl· + O₂<br>
          <b>Összesen: O₃ + O → 2O₂</b> &nbsp;(a Cl· katalizátorként újrahasznosul)
        </div>
        <p>Egyetlen klórradikális tehát <b>százezernél több ózonmolekulát</b> képes elbontani. Ezért tiltják a CFC-ket az 1987-es <b>Montreali Egyezmény</b> óta. Az utódok (HCFC, HFC) nem vagy kevésbé károsítják az ózont, de az HFC-k erős üvegházhatású gázok, ezért ma már ezeket is kivonják.</p>

        <h4>Dioxinok és más szerves klórvegyületek</h4>
        <p>A <b>dioxinok</b> (PCDD) és furánok (PCDF) két benzolgyűrűből álló, klórral szubsztituált vegyületek. Nem céltermékek: <b>vezérlik</b> a klórtartalmú anyagok (pl. PVC) tökéletlen égetésekor, régi hulladékégetőkben, valamint a faipari fehérítés során, ha klórt használnak. Rendkívül <b>mérgezőek, tartósak, zsíroldékonyak</b>, ezért a táplálékláncban felhalmozódnak. Megelőzés: magas hőmérsékletű (kb. 850 °C feletti), hosszú tartózkodási idejű, oxygénben gazdag égetés, füstgáztisztítás, és klórmentes fehérítés (pl. H₂O₂, ClO₂). Ugyanebbe a körbe tartoznak a régi szerves klór peszticidek (pl. DDT) és a PCB-k.</p>

        <h4>Kidolgozott összetett példa – konyhasóból hipó</h4>
        <p>Egy klór–alkáli üzembe 58,4 g NaCl-t viszünk be elektrolízisre. A keletkező klórt és nátrium-hidroxidot ezután hideg lúgban reagáltatjuk NaClO előállítására. Számold ki a keletkező Cl₂, H₂ és NaOH mennyiségét, majd a NaClO tömegét! (M(NaCl) = 58,4 g/mol; M(NaOH) = 40,0 g/mol; M(NaClO) = 74,4 g/mol; V<sub>m</sub> = 24,5 dm³/mol; 25 °C, 101 kPa.)</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(NaCl) = 58,4 g; M(NaCl) = 58,4 g/mol; V<sub>m</sub> = 24,5 dm³/mol.</div>
          <div><b>Összefüggések:</b> 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂, tehát n(NaOH) = n(NaCl), n(Cl₂) = n(H₂) = n(NaCl)/2. Majd Cl₂ + 2NaOH → NaCl + NaClO + H₂O.</div>
          <div><b>Rendezés:</b> NaCl → elektrolízis → Cl₂ + NaOH → hipó reakció → NaClO.</div>
          <div><b>Behelyettesítés:</b> n(NaCl) = 58,4/58,4 = 1,00 mol; n(Cl₂) = n(H₂) = 0,500 mol; n(NaOH) = 1,00 mol.</div>
          <div><b>Gáztérfogat és mértékegység:</b> V(Cl₂) = 0,500 · 24,5 = 12,25 dm³; V(H₂) = 12,25 dm³; m(NaOH) = 1,00 · 40,0 = 40,0 g.</div>
          <div><b>Második lépés:</b> a 0,500 mol Cl₂ pontosan 1,00 mol NaOH-t igényel, tehát mindkettő teljesen elfogy: n(NaClO) = 0,500 mol.</div>
          <div><b>Kerekítés:</b> m(NaClO) = 0,500 · 74,4 = <b>37,2 g</b>.</div>
          <div><b>Értelmezés:</b> a két ipari lépés mólarányai pontosan illeszkednek; ha a klórt és a lúgot nem választanák el a cellában, már az elektrolízis során hipó keletkezne.</div>
        </div>
        <div class="callout"><b>Összekapcsolás:</b> ugyanez a klór kerülhet PVC-be, klórvízbe vagy hipóba; a felhasználás módja mindig a megfelelő reakcióegyenlettel és oxidáló hatással magyarázható. A számításnál pedig a két egyenletet <b>külön-külön</b> kell rendezni, és a közös anyagmennyiséget átvezetni.</div>
      `,
      commonMistakes: [
        { mistake: "A klór–alkáli elektrolízisnél a katódon klórt várnak, az anódon hidrogént.", why: "Fordítva: az anódon (+) a Cl⁻ oxidálódik Cl₂-vé, a katódon (−) a víz redukálódik H₂-vé és OH⁻-t ad." },
        { mistake: "A freonokat azért tartják veszélyesnek, mert mérgezőségük nagy.", why: "A fő probléma a légkörben való stabilitás és a klórradikálisok ózonbontó katalitikus ciklusa, nem az akut mérgezés." },
        { mistake: "A két lépéses számításban a 0,500 mol Cl₂ és az 1,00 mol NaOH közül csak az egyiket használják, és nem ellenőrzik a felesleget.", why: "A Cl₂ + 2NaOH egyenlet 1:2 arányt kíván; itt pontosan teljesül, de más adatoknál a korlátozó reagens mindig ellenőrizendő." }
      ],
      summary: [
        "Klór–alkáli: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂; a membrán megakadályozza a termékek keveredését.",
        "A klór legnagyobb ipari felhasználója a PVC; emellett fertőtlenítők, oldószerek, hipó készül belőle.",
        "A freonok klórradikálisokat szabadítanak fel, amelyek katalitikusan bontják az ózont.",
        "A dioxinok mérgező, tartós szerves klórvegyületek; keletkezésüket magas hőmérsékletű égetéssel előzzük meg.",
        "58,4 g NaCl → 0,500 mol Cl₂ (12,25 dm³), 0,500 mol H₂, 1,00 mol NaOH → 37,2 g NaClO."
      ],
      selfCheck: [
        "Melyik termék keletkezik a klór–alkáli katódon, és melyik az anódon?",
        "Miért kell membrán a klór–alkáli cellába?",
        "Hogyan bontja a klórradikális az ózont?",
        "Mennyi NaClO keletkezik 0,500 mol Cl₂ és 1,00 mol NaOH reakciójából?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.3.1 Előfordulás, előállítás, felhasználás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ipari előállítás elektrolízissel, felhasználás értelmezése (890–906. sor)" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Klór–alkáli elektrolízis, PVC, környezeti hatások" },
        { label: "Halogénelemek – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Freonok, dioxinok, környezeti és ipari szerep" },
        { label: "Jegyzetlap – halogének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Összefoglaló egyenletek és adatok" }
      ]
    }
  ],

  examTips: [
    "A halogéneknél minden „miért?” kérdésnél a 7 vegyértékelektronból és az egy hiányzó elektronból indulj ki.",
    "A forráspont-sorrendet a diszperziós erővel/polarizálhatósággal indokold; a HF kivételét a hidrogénkötéssel.",
    "A színek és halmazállapotok betanulása: F₂ sárga gáz, Cl₂ sárgászöld gáz, Br₂ barna folyadék, I₂ ibolyásfekete szilárd.",
    "Diszproporciónál mindig ellenőrizd az oxidációs számokat: Cl₂-ben 0, HCl-ben −1, HOCl-ben +1.",
    "A kiszorítási reakciókat az E° értékek alapján döntsd el: a nagyobb E° oxidálja a kisebb E°-jú párt.",
    "A HCl(g) és a sósav (HCl(aq)) nem ugyanaz; a füstölés a levegő nedvességéből eredő savas aeroszol.",
    "A halogénion-kimutatásnál mindig említsd a híg HNO₃-mal való savanyítást és az ammóniás oldhatóság különbségét.",
    "A hipót tilos savval vagy ammóniás tisztítóval keverni (Cl₂, illetve klóramin keletkezik); a klórfejlesztés, a fluor és a bróm kísérletei pedig csak bemutatók – otthon soha."
  ],

  keyTerms: [
    { term: "halogén", def: "A 17. csoport eleme (F, Cl, Br, I), amelynek 7 vegyértékelektronja van és egy elektron felvételére törekszik." },
    { term: "halogenidion", def: "A halogén −1 oxidációs számú ionja (F⁻, Cl⁻, Br⁻, I⁻), amely nemesgázszerkezetű." },
    { term: "oxidáló erő", def: "Egy anyag elektronfelvételi képessége; a halogéneknél F₂ > Cl₂ > Br₂ > I₂, amit a standardpotenciál mér." },
    { term: "diszproporció", def: "Olyan redoxireakció, amelyben ugyanaz az elem egyszerre oxidálódik és redukálódik (pl. Cl₂ + H₂O → HCl + HOCl)." },
    { term: "klórvíz és hipoklórossav (HOCl)", def: "A klór vizes oldata HCl-t és HOCl-t tartalmaz; a HOCl gyenge, de erősen oxidáló, instabil sav, amely fakít és fertőtlenít." },
    { term: "hipó (NaClO)", def: "Nátrium-hipoklorit-oldat; lúgos kémhatású, oxidáló, fakító, de savval mérgező klórt ad." },
    { term: "perklórsav (HClO₄)", def: "A legerősebb ismert sav; híg oldatban gyakorlatilag nem oxidál. Sója, a KClO₃ (klorát) szintén erős oxidálószer." },
    { term: "hidrogén-halogenid", def: "HX képletű poláris molekula (HF, HCl, HBr, HI); vízben savat ad." },
    { term: "sósav", def: "A hidrogén-klorid vizes oldata; erős sav, amely a hidrogénnél reakcióképesebb fémekkel H₂-t fejleszt." },
    { term: "kősó (NaCl)", def: "Ionrácsos ásvány, koordinációs száma 6; magas olvadáspontú, vízben jól oldódik." },
    { term: "ezüst-halogenid", def: "AgCl (fehér), AgBr (krémszínű), AgI (sárga) vízben oldhatatlan, fényérzékeny só; a halogénionok kimutatására szolgál." },
    { term: "Lugol-oldat", def: "KI-oldatban feloldott jód (I₃⁻-ionok), barna oldat; a jód kimutatására és orvosi fertőtlenítésre használják." },
    { term: "freon (CFC) és dioxin", def: "A freon a sztratoszférában ózonbontó klórradikálisokat szabadít fel; a dioxin mérgező, tartós, zsíroldékony szerves klórvegyület, amely klórtartalmú hulladék égetésekor keletkezik." },
    { term: "klór–alkáli elektrolízis", def: "NaCl-oldat elektrolízise: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂." }
  ],

  flashcards: [
    { id: "ha-01", q: "Melyik csoportban vannak a halogének, és hány vegyértékelektronjuk van?", a: "17. csoport (VII/A); 7 vegyértékelektron (ns²np⁵)." },
    { id: "ha-02", q: "Miért alkotnak X₂ molekulát a halogének?", a: "Egy párosítatlan elektronjuk van, amit egy másik atoméval megosztanak; így mindkettő eléri a nemesgázszerkezetet." },
    { id: "ha-03", q: "Sorold fel a négy halogén színét és halmazállapotát 25 °C-on!", a: "F₂ halványsárga gáz, Cl₂ sárgászöld gáz, Br₂ vörösesbarna folyadék, I₂ ibolyásfekete szilárd anyag." },
    { id: "ha-04", q: "Miért nő a forráspont F₂-től I₂-ig?", a: "A nagyobb elektronfelhő jobban polarizálható, ezért erősebb a diszperziós kölcsönhatás." },
    { id: "ha-05", q: "Mi a halogének oxidálóerő-sorrendje?", a: "F₂ > Cl₂ > Br₂ > I₂; E°: +2,87, +1,36, +1,07, +0,54 V." },
    { id: "ha-06", q: "Kiszorítja-e a jód a bromidot? Magyarázd!", a: "Nem. A jód gyengébb oxidálószer (E° = +0,54 V) mint a bróm (+1,07 V), tehát nem oxidálja a Br⁻-t." },
    { id: "ha-07", q: "Mi történik a vas és a klór reakciójában?", a: "2Fe + 3Cl₂ → 2FeCl₃: a klór a vasat +3 oxidációs számra oxidálja." },
    { id: "ha-08", q: "Írd fel a klór és a víz reakcióját!", a: "Cl₂ + H₂O ⇌ HCl + HOCl – diszproporció (Cl: 0 → −1 és +1)." },
    { id: "ha-09", q: "Mi keletkezik a klórból hideg, híg NaOH-oldatban?", a: "NaCl + NaClO + H₂O (hipó); forró, tömény lúgban viszont NaClO₃ keletkezik." },
    { id: "ha-10", q: "Mi a kálium-permanganát és a tömény sósav reakciója?", a: "2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂↑ + 8H₂O." },
    { id: "ha-11", q: "Miért magas a HF forráspontja, és miért gyenge sav?", a: "Hidrogénkötések emelik a forráspontot; az erős H–F kötés miatt nehezen ad le protonot." },
    { id: "ha-12", q: "Miért marja a HF az üveget?", a: "SiO₂ + 4HF → SiF₄↑ + 2H₂O; ezért műanyag edényben tárolják." },
    { id: "ha-13", q: "Melyik sav a legerősebb és melyik a leggyengébb: HF, HCl, HBr, HI?", a: "A HI a legerősebb, a HF a leggyengébb; lefelé gyengül a H–X kötés." },
    { id: "ha-14", q: "Hogyan mutatod ki a klorid-, bromid- és jodidiont?", a: "Híg HNO₃-mal savanyítasz, majd AgNO₃-ot adsz: AgCl fehér (ammóniában oldódik), AgBr krémszínű, AgI sárga (nem oldódik)." },
    { id: "ha-15", q: "Milyen rácstípusú a kősó, és mennyi a koordinációs száma?", a: "Ionrács; minden iont 6 ellentétes töltésű ion vesz körül." },
    { id: "ha-16", q: "Mi a legmagasabb oxidációs számú klóroxosav, és milyen a saverőssége?", a: "A HClO₄ (perklórsav), a legerősebb sav; híg oldatban alig oxidál." },
    { id: "ha-17", q: "Mi történik, ha hipót sósavval keversz?", a: "Mérgező klórgáz szabadul fel: ClO⁻ + Cl⁻ + 2H⁺ → Cl₂↑ + H₂O. Tilos!" },
    { id: "ha-18", q: "Milyen kémiai hatása van Semmelweis klórmész oldatának?", a: "A hipoklorit oxidáló hatása elpusztítja a baktériumokat, ezért csökkentette a gyermekágyi láz halálozását." },
    { id: "ha-19", q: "Mi a klór–alkáli elektrolízis összesen egyenlete?", a: "2NaCl + 2H₂O → 2NaOH + H₂↑ + Cl₂↑." },
    { id: "ha-20", q: "Hogyan bontja a freon az ózont?", a: "Cl· + O₃ → ClO· + O₂, majd ClO· + O → Cl· + O₂; összesen O₃ + O → 2O₂, a Cl· katalizátor." }
  ],

  experiments: [
    {
      id: "ha-exp1",
      title: "Klórfejlesztés tömény sósavból és a klórvíz hatása",
      goal: "Klór előállítása kis mennyiségben, majd a klórvíz savasságának és fakító hatásának megfigyelése.",
      tools: "Gázfejlesztő palack, KMnO₄ vagy MnO₂, tömény sósav, elszívószekrény, klórvíz, kék litmuszpapír, színes textilminta, védőszemüveg, kesztyű, gázmaszk vagy védőálarc a bemutatót végzőnek.",
      steps: [
        "Az elszívószekrényben kis mennyiségű KMnO₄-ot vagy MnO₂-t beteszünk a gázfejlesztőbe.",
        "Óvatosan tömény sósavat adunk hozzá: 2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂↑ + 8H₂O.",
        "A keletkező klórt egy kis mennyiségű vízben elnyeljük, így klórt kapunk.",
        "A klórvízbe kék litmuszpapírt, majd színes textilmintát teszünk, és figyeljük a változást."
      ],
      observation: "Sárgászöld, szúrós szagú gáz keletkezik. A kék litmusz előbb vörösre válik (sav), majd kifehéredik (HOCl oxidáló fakítása); a színes ruha fakul.",
      explanation: "A permanganát vagy a mangán-dioxid oxidálja a kloridionokat klórgázzá. A vízben Cl₂ + H₂O ⇌ HCl + HOCl egyensúly alakul ki: a HCl adja a savas kémhatást, a HOCl oxidálja a festékeket.",
      equation: "2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂↑ + 8H₂O; Cl₂ + H₂O ⇌ HCl + HOCl",
      variables: "Független: a klórvíz jelenléte; függő: a litmusz színe és a minta fakulása.",
      control: "Kontroll: ugyanaz a litmuszpapír és textilminta desztillált vízben – ott nem történik színváltozás.",
      level: "bemutato",
      reqLink: "2.3.1 Halogénelemek – laboratóriumi előállítás, klór reakciója vízzel, oxidáló hatás; 2.3.2.4 Hypo",
      safety: "BEMUTATÓ – OTTHON NEM VÉGEZHETŐ! A klór erősen mérgező, a tömény sósav maró hatású. Kizárólag elszívószekrényben, tanár vagy képzett laboráns felügyeletével, védőfelszereléssel. A gázt nem szabad belélegezni, a kísérletet zárt térben tilos végezni. Otthoni kivitelezése életveszélyes és tilos.",
      video: { search: "klórfejlesztés KMnO4 tömény sósav klórvíz fakító hatás bemutató" }
    },
    {
      id: "ha-exp2",
      title: "Halogénionok megkülönböztetése ezüst-nitráttal",
      goal: "A klorid-, bromid- és jodidionok azonosítása csapadékszín és ammóniás oldhatóság alapján.",
      tools: "Három kémcső, NaCl-, KBr- és KI-oldat, híg salétromsav, AgNO₃-oldat, híg ammóniaoldat, kémcseppentő, védőszemüveg, kesztyű.",
      steps: [
        "A három kémcsövet jelöljük meg, és egyenként néhány csepp NaCl-, KBr-, illetve KI-oldatot teszünk beléjük.",
        "Minden kémcsőbe adunk 1–2 csepp híg HNO₃-at a zavaró ionok eltávolítására.",
        "Hozzáadunk néhány csepp AgNO₃-oldatot, és feljegyezzük a csapadék színét.",
        "A csapadékot híg ammóniával kezeljük, és újra megfigyeljük, oldódik-e."
      ],
      observation: "NaCl: fehér csapadék (AgCl), amely híg ammóniában feloldódik. KBr: krémszínű AgBr, részben oldódik. KI: sárga AgI, ammóniában nem oldódik.",
      explanation: "Az Ag⁺ iontal az X⁻ ionok különböző oldhatóságú ezüst-halogenideket alkotnak. A klorid csapadéka a legoldhatóbb, a jodidé a legkevésbé; az ammónia komplexet képez az Ag⁺-tal, ezért a könnyebben oldódó AgCl eltűnik. A mintákat előzetesen savanyítani kell, hogy a karbonát vagy szulfit ne okozzon hamis csapadékot.",
      equation: "Ag⁺ + Cl⁻ → AgCl↓; Ag⁺ + Br⁻ → AgBr↓; Ag⁺ + I⁻ → AgI↓",
      variables: "Független: a halogenidion fajtája; függő: a csapadék színe és ammóniás oldhatósága.",
      control: "Kontroll: desztillált víz AgNO₃-tal – nem képződik csapadék.",
      level: "labor",
      reqLink: "2.3.2.3 Ezüst-halogenidek (AgCl, AgBr, AgI) – tulajdonságok, felhasználás",
      safety: "Tanár felügyeletével, kis mennyiségben. Az AgNO₃ fest és maró hatású, a salétromsav és az ammónia is maró/irritáló: védőszemüveg és kesztyű kötelező. A fény hatására az ezüst-halogenidek sötétednek, ezért a csöveket tartsuk távol a közvetlen napfénytől.",
      video: { search: "halogénionok kimutatása ezüst nitrát AgCl AgBr AgI ammónia kísérlet" }
    },
    {
      id: "ha-exp3",
      title: "Halogének kiszorítása és oldószeres extrakció",
      goal: "A klór és a bróm erősebb oxidáló hatásának bizonyítása halogenidek kiszorításával és a felszabaduló halogén azonosítása szerves fázisban.",
      tools: "Klórvíz, brómvíz, KBr- és KI-oldat, hexán (vagy más, laborban engedélyezett apoláris oldószer), kémcsövek, pipetták, védőszemüveg, kesztyű, elszívószekrény.",
      steps: [
        "Egy kémcsőbe KBr-oldatot, egy másikba KI-oldatot teszünk.",
        "A KBr-oldathoz klórvizet adunk: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂.",
        "A KI-oldathoz brómvizet adunk: Br₂ + 2I⁻ → 2Br⁻ + I₂.",
        "Mindegyikhez kevés hexánt adunk, felrázzuk (szellőztetett kémcsővel!), és figyeljük a felső, szerves fázis színét."
      ],
      observation: "A klórvíz hatására a KBr-oldat barna lesz, a hexános fázis narancsbarna (Br₂). A brómvíz hatására a KI-oldat barnul, a hexános fázis ibolya színű (I₂).",
      explanation: "A nagyobb standardpotenciálú halogén (Cl₂, illetve Br₂) oxidálja a kisebb E°-jú halogenidiont. A felszabaduló Br₂ és I₂ apoláris, ezért a poláris vízfázisból a hexánba vonul át, ahol jellegzetes színe van.",
      equation: "Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂; Br₂ + 2I⁻ → 2Br⁻ + I₂",
      variables: "Független: a hozzáadott halogén és a halogenid fajtája; függő: a vizes és a szerves fázis színe.",
      control: "Kontroll: klórvíz KCl-oldathoz adva nem okoz színváltozást; brómvíz KBr-oldathoz adva szintén nem.",
      level: "bemutato",
      reqLink: "2.3.1 Halogénelemek – kölcsönhatásuk más halogenidekkel, standardpotenciálok, várható tapasztalatok (883–889. sor)",
      safety: "BEMUTATÓ – OTTHON NEM VÉGEZHETŐ! A klórvíz és a brómvíz mérgező, a bróm maró hatású, a hexán tűzveszélyes és belégzése káros. Csak elszívószekrényben, nyílt lángtól távol, tanár felügyeletével, védőszemüveggel és kesztyűvel. Otthoni kivitelezése tilos.",
      video: { search: "halogének kiszorítása klórvíz KBr KI hexán extrakció kísérlet" }
    }
  ],

  practice: [
    {
      id: "ha-p1", type: "mcq",
      q: "Hány vegyértékelektronja van a bróm atomnak?",
      options: ["5", "6", "7", "8"],
      correct: 2,
      explain: "A bróm a 17. csoportban van: [Ar] 3d¹⁰ 4s² 4p⁵, tehát 4s² + 4p⁵ = 7 vegyértékelektron.",
      retry: "A főcsoport száma (17 → VII/A) megadja a vegyértékelektronok számát."
    },
    {
      id: "ha-p2", type: "mcq",
      q: "Melyik halogén folyékony szobahőmérsékleten?",
      options: ["Fluor", "Klór", "Bróm", "Jód"],
      correct: 2,
      explain: "A bróm forráspontja 58,8 °C, olvadáspontja −7,2 °C, így 25 °C-on folyadék; a fluor és a klór gáz, a jód szilárd.",
      retry: "Nézd a forráspont-trendet: a bróm a gáz és a szilárd halogén között van."
    },
    {
      id: "ha-p3", type: "mcq",
      q: "Melyik sorrend helyes a halogének oxidáló erejére?",
      options: ["I₂ > Br₂ > Cl₂ > F₂", "F₂ > Cl₂ > Br₂ > I₂", "Cl₂ > F₂ > Br₂ > I₂", "Br₂ > Cl₂ > I₂ > F₂"],
      correct: 1,
      explain: "A standardpotenciálok: F₂ +2,87 V, Cl₂ +1,36 V, Br₂ +1,07 V, I₂ +0,54 V, tehát a fluor a legerősebb oxidálószer.",
      retry: "A csoportban fentről lefelé csökken az elektronvonzási képesség."
    },
    {
      id: "ha-p4", type: "mcq",
      q: "Mi keletkezik, ha klórt hideg, híg NaOH-oldatba vezetünk?",
      options: ["Csak NaCl", "NaCl és NaClO", "NaCl és NaClO₃", "HCl és HOCl"],
      correct: 1,
      explain: "Cl₂ + 2NaOH → NaCl + NaClO + H₂O. Forró, tömény lúgban ezzel szemben NaClO₃ keletkezne.",
      retry: "A hideg lúgban +1-es oxidációs számú hipoklorit, a forróban +5-ös klorát keletkezik."
    },
    {
      id: "ha-p5", type: "numeric",
      q: "8,70 g MnO₂ felesleges tömény sósavval reagál. Mekkora térfogatú klór keletkezik 25 °C-on? (M(MnO₂) = 86,94 g/mol; Vm = 24,5 dm³/mol)",
      answer: 2.45,
      unit: "dm³",
      tolerance: 0.03,
      steps: [
        "Adatok: m(MnO₂) = 8,70 g; M = 86,94 g/mol; HCl feleslegben; Vm = 24,5 dm³/mol.",
        "Összefüggés: MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O, tehát n(Cl₂) = n(MnO₂).",
        "Behelyettesítés: n(MnO₂) = 8,70 / 86,94 = 0,100 mol; n(Cl₂) = 0,100 mol.",
        "Mértékegység: g/(g/mol) = mol; mol·dm³/mol = dm³.",
        "V(Cl₂) = 0,100 · 24,5 = 2,45 dm³.",
        "Értelmezés: kb. 2,5 dm³ mérgező gáz – csak bemutatóban szabad előállítani."
      ],
      explain: "A MnO₂ a korlátozó reagens, a sósav feleslegben van; a mólarány 1:1 a klórra.",
      retry: "Először n(MnO₂), majd szorozz 24,5-tel."
    },
    {
      id: "ha-p6", type: "numeric",
      q: "Összetett feladat: 58,4 g NaCl elektrolízisével nyert klórt és NaOH-t hideg lúgban reagáltatjuk. Hány gramm NaClO keletkezik? (M(NaCl) = 58,4 g/mol; M(NaClO) = 74,4 g/mol)",
      answer: 37.2,
      unit: "g",
      tolerance: 0.3,
      steps: [
        "Adatok: m(NaCl) = 58,4 g; M(NaCl) = 58,4 g/mol; M(NaClO) = 74,4 g/mol.",
        "Összefüggések: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂; Cl₂ + 2NaOH → NaCl + NaClO + H₂O.",
        "Rendezés: n(NaCl) → n(Cl₂) és n(NaOH) → n(NaClO).",
        "Behelyettesítés: n(NaCl) = 1,00 mol; n(Cl₂) = 0,500 mol; n(NaOH) = 1,00 mol.",
        "Ellenőrzés: 0,500 mol Cl₂-hez pontosan 1,00 mol NaOH kell, mindkettő elfogy.",
        "Mértékegység: mol · g/mol = g.",
        "m(NaClO) = 0,500 · 74,4 = 37,2 g.",
        "Értelmezés: két rendezett egyenletet kell egymásra építeni; a klór és a lúg aránya 1:2."
      ],
      explain: "A klór–alkáli és a hipóképző reakció mólarányai pontosan illeszkednek; nincs felesleg.",
      retry: "Lépésenként: 1 mol NaCl → 0,5 mol Cl₂ és 1 mol NaOH → 0,5 mol NaClO."
    },
    {
      id: "ha-p7", type: "text",
      q: "Kísérletértelmezés: két kémcsőben KBr-, illetve KI-oldat van. Az elsőbe klórvizet, a másodikba brómvizet öntünk, majd mindkettőhöz kevés hexánt adunk. Az egyik fázis narancsbarna, a másik ibolya lesz. Magyarázd meg a tapasztalatokat egyenletekkel!",
      answer: "A KBr-oldathoz adott klórvízben a Cl₂ erősebb oxidálószer (E° = +1,36 V), mint a Br₂ (+1,07 V), ezért kiszorítja a brómot: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. A felszabaduló bróm apoláris, ezért a hexánfázisba vonul, ahol narancsbarna színt ad. A KI-oldatban a Br₂ (+1,07 V) erősebb, mint az I₂ (+0,54 V), tehát Br₂ + 2I⁻ → 2Br⁻ + I₂; a jód a hexánban ibolya színű. A szín a kiszorított szabad halogén jelenlétét igazolja.",
      keywords: ["Cl₂ + 2Br⁻", "Br₂ + 2I⁻", "standardpotenciál", "hexán", "narancsbarna", "ibolya"],
      accept: ["A klór kiszorítja a brómot, a bróm a jódot.", "A szerves fázis színe a szabad halogént mutatja."],
      explain: "A kiszorítást mindig a standardpotenciálok alapján döntjük el; az extrakció a halogének apoláris voltán alapul.",
      retry: "Melyik félnek nagyobb az E° értéke? A nagyobb oxidálja a kisebbet."
    },
    {
      id: "ha-p8", type: "text",
      q: "Miért nem tárolható a hidrogén-fluorid üvegedényben, és milyen anyagból készült edényt használnál?",
      answer: "A HF reagál az üveg fő alkotójával, a szilícium-dioxiddal: SiO₂ + 4HF → SiF₄↑ + 2H₂O (vagy több HF-tel H₂SiF₆ keletkezik). Ezért az üveget megtámadja, átlátszatlanná teszi és kilyukaszthatja. A HF-ot műanyagból, például polietilénből vagy PTFE-ből készült edényben tároljuk.",
      keywords: ["SiO₂ + 4HF", "SiF₄", "üveg", "műanyag", "PTFE"],
      accept: ["A HF oldja az üveget, ezért műanyag edény kell.", "SiO₂ + 4HF → SiF₄ + 2H₂O."],
      explain: "A fluor rendkívül erős elektronvonzó, ezért a Si–O kötést is képes megtámadni; ez a HF egyedi tulajdonsága a többi hidrogén-halogenid között.",
      retry: "Gondolj arra, mi az üveg kémiai összetétele, és melyik halogenid támadja meg."
    },
    {
      id: "ha-p9", type: "text",
      q: "Magyázd meg, hogyan hat a klórvíz a baktériumokra, és miért jelentős Semmelweis Ignác klórmészes kézmosása!",
      answer: "A klórvízben a Cl₂ + H₂O ⇌ HCl + HOCl egyensúlyban keletkező hipoklórossav erős oxidálószer. Kis, semleges molekulaként bejut a baktérium sejtjébe, ahol oxidálja az enzimeket és a sejtfalat, így elpusztítja a kórokozót. Semmelweis 1847-ben klórmész-(hipoklorit-)oldattal mosatott kezet a szülőorvosokkal, ezzel megszakította a gyermekágyi láz terjedését és drámaian csökkentette a halálozást. Ez a kémiai fertőtlenítés egyik legkorábbi tudatos orvosi alkalmazása.",
      keywords: ["HOCl", "oxidálószer", "baktérium", "klórmész", "kézmosás", "Semmelweis"],
      accept: ["A HOCl oxidálja a mikrobákat.", "Semmelweis hipokloritos kézmosása csökkentette a halálozást."],
      explain: "A hivatalos követelmény emelt szinten kifejezetten megkívánja Semmelweis kémiai vonatkozásainak ismeretét.",
      retry: "A klórvíz hatóanyaga nem a HCl, hanem a HOCl – innen indulj el."
    },
    {
      id: "ha-p10", type: "text",
      q: "Miért vonják ki a freonokat, és hogyan károsítják az ózonréteget?",
      answer: "A freonok (CFC-k, pl. CFCl₃) a troposzférában stabilak, ezért feljutnak a sztratoszférébe, ahol UV-sugárzás hatására klórradikálist (Cl·) szabadítanak fel. A Cl· + O₃ → ClO· + O₂, majd ClO· + O → Cl· + O₂ lépésekben az ózont oxigénné alakítja, miközben maga regenerálódik, tehát katalizátorként százezernél több ózonmolekulát képes elbontani. Emiatt az 1987-es Montreali Egyezmény tiltja őket; az ózonréteg vékonyodása megnöveli a bőrrák és a DNS-károsodás kockázatát.",
      keywords: ["CFC", "UV", "Cl·", "katalizátor", "Montreali Egyezmény", "ózon"],
      accept: ["A freon klórradikálist ad le, ami katalitikusan bontja az ózont.", "O₃ + O → 2O₂."],
      explain: "A lényeg a katalitikus ciklus: egy radikális sokszor hasznosul, ezért már kis mennyiség is jelentős kárt okoz.",
      retry: "Írd fel a két lépést, és nézd meg, mi regenerálódik a ciklusban."
    },
    {
      id: "ha-p11", type: "mcq",
      q: "Melyik ezüst-halogenid oldódik fel híg ammóniában?",
      options: ["AgI", "AgBr", "AgCl", "egyik sem"],
      correct: 2,
      explain: "Az AgCl a legkönnyebben oldódó ezüst-halogenid; az ammónia [Ag(NH₃)₂]⁺ komplexet képez, így a fehér csapadék eltűnik. Az AgBr részben, az AgI egyáltalán nem oldódik.",
      retry: "A klorid a legkisebb és legjobban oldódó halogenid; a jodid a legrosszabbul oldódó."
    },
    {
      id: "ha-p12", type: "text",
      qHtml: "<table class='mini-table'><tr><th>Lépés</th><th>Adat / kérdés</th></tr><tr><td>Elektrolízis</td><td>58,4 g NaCl (M = 58,4 g/mol)</td></tr><tr><td>Termékek</td><td>Cl₂, H₂, NaOH</td></tr><tr><td>Felhasználás</td><td>Mennyi NaClO (M = 74,4 g/mol)?</td></tr></table>",
      q: "Összetett feladat: Egy klór–alkáli üzem napi termelését vizsgáljuk az adatok alapján. Írd fel az elektrolízis és a hipóképzés egyenletét, számold ki a NaClO tömegét, majd magyarázd meg, miért kell a klórt és a nátrium-hidroxidot külön gyűjteni, és milyen környezeti kockázata van a klórtartalmú szerves hulladéknak!",
      answer: "Elektrolízis: 2NaCl + 2H₂O → 2NaOH + H₂↑ + Cl₂↑. n(NaCl) = 58,4/58,4 = 1,00 mol, tehát n(Cl₂) = 0,500 mol, n(H₂) = 0,500 mol, n(NaOH) = 1,00 mol. Hipó: Cl₂ + 2NaOH → NaCl + NaClO + H₂O; a 0,500 mol Cl₂ és 1,00 mol NaOH pontosan reagál, így n(NaClO) = 0,500 mol, m = 0,500 · 74,4 = 37,2 g. A klórt és a lúgot azért kell külön gyűjteni, mert összekeveredésükkor azonnal NaClO (hipó) keletkezne a kívánt tiszta termékek helyett. A klórtartalmú szerves hulladék (pl. PVC) nem megfelelő égetésekor mérgező, tartós dioxinok és furánok keletkezhetnek, ezért magas hőmérsékletű, ellenőrzött égetés és füstgáztisztítás szükséges.",
      keywords: ["2NaCl + 2H₂O", "Cl₂ + 2NaOH", "37,2 g", "hipó keletkezne", "dioxin"],
      accept: ["37,2 g NaClO keletkezik.", "A termékeket azért választják el, hogy ne keveredjenek és hipót képezzenek.", "A dioxin mérgező, tartós."],
      explain: "A feladat összekapcsolja az elektrolízist, a diszproporciót, a sztöchiometriát és a környezeti hatásokat – ez jellemző emelt szintű összetett feladat.",
      retry: "Két egyenlet, két mólarány: 1 mol NaCl → 0,5 mol Cl₂ → 0,5 mol NaClO."
    }
  ],

  pretest: [
    {
      id: "ha-pre1", type: "mcq",
      q: "Melyik halogén a legerősebb oxidálószer?",
      options: ["F₂", "Cl₂", "Br₂", "I₂"],
      correct: 0,
      explain: "A fluor standardpotenciálja a legnagyobb (+2,87 V), ezért a legnagyobb az elektronfelvételi képessége.",
      retry: "A csoport tetején álló elem a legreakcióképesebb."
    },
    {
      id: "ha-pre2", type: "mcq",
      q: "Mi keletkezik a klór és a hidrogén reakciójában?",
      options: ["H₂O", "HCl", "HClO", "Cl₂O"],
      correct: 1,
      explain: "H₂ + Cl₂ → 2HCl; fény hatására a reakció láncreakcióként, akár robbanásszerűen megy végbe.",
      retry: "Egy hidrogén és egy klóratom párosul – mi a képlet?"
    },
    {
      id: "ha-pre3", type: "mcq",
      q: "Melyik ion ad sárga csapadékot ezüst-nitráttal?",
      options: ["Cl⁻", "Br⁻", "I⁻", "F⁻"],
      correct: 2,
      explain: "Az AgI sárga; az AgCl fehér, az AgBr krémszínű. Az AgF jól oldódik, ezért nem ad csapadékot.",
      retry: "Minél nehezebb a halogén, annál sárgább az ezüstös csapadék."
    },
    {
      id: "ha-pre4", type: "numeric",
      q: "0,200 mol klór hány mol nátrium-hipokloritot ad hideg NaOH-oldattal? (Cl₂ + 2NaOH → NaCl + NaClO + H₂O)",
      answer: 0.2,
      unit: "mol",
      tolerance: 0.001,
      steps: ["A Cl₂ és a NaClO mólaránya 1:1.", "n(NaClO) = n(Cl₂) = 0,200 mol."],
      explain: "A kétszeres együttható a NaOH-ra vonatkozik, a termékre 1:1 az arány.",
      retry: "Nézd meg a Cl₂ és a NaClO együtthatóját: mindkettő 1."
    },
    {
      id: "ha-pre5", type: "text",
      q: "Miért nem szabad a háztartási hipót sósavval keverni?",
      answer: "Mert mérgező klórgáz szabadul fel: ClO⁻ + Cl⁻ + 2H⁺ → Cl₂↑ + H₂O.",
      keywords: ["klórgáz", "mérgező", "ClO⁻", "sav"],
      accept: ["Klór keletkezik.", "Veszélyes gáz fejlődik."],
      explain: "A hipoklorit sav jelenlétében kloriddal reagálva elemi klórt ad.",
      retry: "A hipo hipokloritot tartalmaz; mit ad savval a klorid mellett?"
    }
  ],

  recall: [
    { id: "ha-r1", lessonId: "halogenelemek-l1", q: "Hány vegyértékelektronja van a halogéneknek?", a: "7", accept: ["7", "hét", "ns²np⁵"] },
    { id: "ha-r2", lessonId: "halogenelemek-l1", q: "Mi a bróm halmazállapota szobahőmérsékleten?", a: "Folyadék", accept: ["folyékony", "folyadék", "barna folyadék"] },
    { id: "ha-r3", lessonId: "halogenelemek-l1", q: "Mi a halogének oxidálóerő-sorrendje?", a: "F₂ > Cl₂ > Br₂ > I₂", accept: ["F2 > Cl2 > Br2 > I2", "F₂ Cl₂ Br₂ I₂", "fluor > klór > bróm > jód"] },
    { id: "ha-r4", lessonId: "halogenelemek-l2", q: "Mi keletkezik a klórvízben a klór és a víz reakciójában?", a: "HCl és HOCl", accept: ["HCl + HOCl", "sósav és hipoklórossav", "HCl és HClO"] },
    { id: "ha-r6", lessonId: "halogenelemek-l3", q: "Miért nem lehet HF-ot üvegben tárolni?", a: "Mert reagál a SiO₂-vel: SiO₂ + 4HF → SiF₄ + 2H₂O", accept: ["megmarja az üveget", "SiO2 + 4HF → SiF4 + 2H2O"] },
    { id: "ha-r7", lessonId: "halogenelemek-l3", q: "Milyen színű az AgCl, az AgBr és az AgI?", a: "Fehér, krémszínű, sárga", accept: ["fehér, sárgás, sárga", "white, cream, yellow", "AgCl fehér, AgBr krém, AgI sárga"] },
    { id: "ha-r9", lessonId: "halogenelemek-l4", q: "Mi a klóros fertőtlenítés hatóanyaga?", a: "HOCl (hipoklórossav)", accept: ["HOCl", "HClO", "hipoklórossav"] },
    { id: "ha-r10", lessonId: "halogenelemek-l5", q: "Írd fel a klór–alkáli elektrolízis egyenletét!", a: "2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂", accept: ["2NaCl + 2H2O → 2NaOH + H2 + Cl2", "2NaCl(aq) + 2H₂O → 2NaOH + H₂↑ + Cl₂↑"] }
  ]
};
