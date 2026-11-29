/* Források: helyi forrás (2.0: nem mellékelt) (3.6 Szénhidrátok, 3139–3360. sor);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt) */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["szenhidratok"] = {
  intro: "<p>A szénhidrátok a Föld legelterjedtebb szerves vegyületei: a fotoszintézis termékei, a sejtek elsődleges energiaforrásai, és egyben a papír, a pamut, a cukor és a bioetanol alapanyagai. A témakörben azt vizsgáljuk, hogyan függ a molekula alakja a glikozidos kötés irányától, és miért képes a keményítő kéket fogadni a jódoldattól, a cellulóz pedig egyáltalán nem oldódik vízben. Emelt szinten a gyűrűs formák, az anomerek, a mutarotáció és a feltételes redukáló hatás kerülnek előtérbe.</p>",
  meta: {
    level: "emelt",
    estimatedMinutes: 120,
    objectives: [
      "Felismerni a monoszacharidokat összegképlet és konstitúció alapján, megkülönböztetni az aldózokat és a ketózokat.",
      "Magyarázni a nyílt láncú és gyűrűs forma egymásba alakulását, az anomereket és a mutarotációt.",
      "Felírni a diszacharidok és poliszacharidok hidrolízisegyenletét, eldönteni a redukáló hatást.",
      "Összekapcsolni a glikozidos kötés típusát a poliszacharid térszerkezetével és oldhatóságával.",
      "Értelmezni a Fehling-, az ezüsttükör- és a jódpróbát, beleértve azok reakcióegyenletét."
    ],
    prerequisites: [
      { id: "szerves-alapok", title: "A szerves vegyületek alapjai", why: "A funkciós csoportok (OH, CHO, CO) és az izoméria ismerete nélkül nem értelmezhető a polihidroxi-oxovegyület fogalma." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A hidrogénkötés magyarázza a monoszacharidok oldhatóságát és a cellulóz láncainak összetapadását." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A hidrolízis és a kimutatási reakciók sztöchiometriai számításaihoz kell az n = m / M összefüggés." }
    ],
    overview: [
      "Monoszacharidok: polihidroxi-aldehidek és -ketonok, CnH2nOn összegképlettel.",
      "Gyűrűs formák: glikozidos hidroxilcsoport, α- és β-anomerek, mutarotáció oldatban.",
      "Diszacharidok: maltóz, cellobióz, laktóz és szacharóz – a redukáló hatás a szabad anomerikus OH-tól függ.",
      "Poliszacharidok: keményítő (amilóz, amilopektin), cellulóz és glikogén; hidrolízis és jódpróba.",
      "Kimutatások és alkalmazások: Fehling, ezüsttükör, jód, édesítőszerek, bioetanol, papíripar."
    ],
    route: [
      "1. Monoszacharidok – szerkezet, izoméria, gyűrűs formák",
      "2. Diszacharidok – glikozidos kötés és hidrolízis",
      "3. Poliszacharidok – keményítő, cellulóz, glikogén",
      "4. Kimutatások, édesítőszerek és jelentőség"
    ],
    sources: [
      { label: "Hivatalos követelmény – 3.6 Szénhidrátok", path: "helyi forrás (2.0: nem mellékelt)", covers: "A teljes 3.6 fejezet: monoszacharidok, diszacharidok, poliszacharidok, kimutatások, emelt többlet (3139–3360. sor)." },
      { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Konstitúciós képletek, gyűrűs formák, hidrolízisegyenletek, reakciómechanizmusok." },
      { label: "Szénhidrátok – SZTE, Palkó Márta", path: "helyi forrás (2.0: nem mellékelt)", covers: "Egyetemi előadás: monoszacharidok osztályozása, anomerek, poliszacharidok." },
      { label: "56. fejezet – Szénhidrátok (LenartChem)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szóbeli tételhez kapcsolódó összefoglalás és kimutatási reakciók." },
      { label: "Kísérletek emelt érettségire", path: "helyi forrás (2.0: nem mellékelt)", covers: "Jódpróba, Fehling- és ezüsttükör-próba leírása, kísérleti megfigyelések." }
    ]
  },
  sections: [
    {
      id: "szenhidratok-l1",
      title: "Monoszacharidok – polihidroxi-oxovegyületek",
      minutes: 32,
      objectives: [
        "Felismerni a glükózt, a fruktóz, a ribózt és a glicerin-aldehidet összegképletük és konstitúciójuk alapján.",
        "Megkülönböztetni a nyílt láncú és a gyűrűs konstitúciót, azonosítani a glikozidos hidroxilcsoportot.",
        "Meghatározni a királis szénatomok számát és értelmezni a D/L-konfigurációt.",
        "Magyarázni az α- és β-anomereket és a mutarotációt."
      ],
      prerequisites: ["#/tananyag/szerves-alapok – funkciós csoportok és izoméria", "#/tananyag/kemiai-kotesek – hidrogénkötés"],
      html: `
        <p>A <b>monoszacharidok</b> olyan <b>polihidroxi-oxovegyületek</b>, amelyekben minden szénatomhoz (a karbonil-szén kivételével) egy hidroxilcsoport kapcsolódik. Általános összegképletük: <b>C<sub>n</sub>H<sub>2n</sub>O<sub>n</sub></b>, ahol 3 &lt; n &lt; 7. A karbonilcsoport helye szerint két csoportot különböztetünk meg: az <b>aldózok</b> aldehidcsoportot (–CHO, a lánc végén), a <b>ketózok</b> ketocsoportot (–CO–, általában a 2. szénatomon) tartalmaznak.</p>
        <div class="formula-block">C<sub>n</sub>H<sub>2n</sub>O<sub>n</sub> &nbsp;(3 &lt; n &lt; 7) &nbsp; példák: C₃H₆O₃, C₅H₁₀O₅, C₆H₁₂O₆</div>
        <h4>A tanult monoszacharidok</h4>
        <div class="step-list">
          <div>1. <b>Glicerin-aldehid</b> (C₃H₆O₃): HO–CH₂–CH(OH)–CHO. A legkisebb aldóz; a szénhidrátok lebontásának és szintézisének köztes terméke. Egy királis szénatomja van, tehát enantiomerpárt alkot.</div>
          <div>2. <b>1,3-dihidroxi-aceton</b> (C₃H₆O₃): HO–CH₂–CO–CH₂OH. A legkisebb ketóz, szintén köztes anyag a glikolízisben. Szimmetrikus, ezért nem királis.</div>
          <div>3. <b>Ribóz</b> (C₅H₁₀O₅) és <b>2-dezoxiribóz</b> (C₅H₁₀O₄): az RNS, illetve a DNS cukoralkotója (lásd <a href="#/tananyag/nukleinsavak">nukleinsavak</a>).</div>
          <div>4. <b>Glükóz</b> (szőlőcukor, C₆H₁₂O₆): aldohexóz; <b>fruktóz</b> (gyümölcscukor, C₆H₁₂O₆): ketohexóz. Ugyanaz az összegképletük, tehát egymás funkcióscsoport-izomerei.</div>
        </div>
        <h4>Királis szénatomok és a D/L-konfiguráció</h4>
        <p>Egy szénatom akkor <b>királis</b>, ha négy különböző csoport kapcsolódik hozzá. Nyílt láncú glükózban a C2, C3, C4 és C5 is ilyen, tehát <b>4 királis centrum</b> van. Ebből 2⁴ = 16 aldohexóz-izomer következik, ebből 8 D- és 8 L-sorozatú. A <b>D/L-konfigurációt</b> a legutolsó királis szénatom (a karboniltól legtávolabbi, C5) OH-csoportja határozza meg: Fischer-féle vetületben jobbra lévő OH = D, balra lévő = L. <span class="badge badge-brand">EMELT</span> A D- és L-jelölés <i>nem</i> azonos a (+)/(−) optikai forgatással: a D-glükóz jobbra forgat, de létezik D-(−)-fruktóz is.</p>
        <div class="callout"><b>Gyakori hiba:</b> a királis szénatomok számát a gyűrűs formában is 4-nek mondják. A gyűrűzárás során a karbonil-szén (C1) is királissá válik, így a glükopiranóznak már <b>5</b> királis centruma van.</div>
        <h4>Nyílt lánc és gyűrű – a gyűrűvé záródás</h4>
        <p>Vizes oldatban a monoszacharidok nem nyílt láncként, hanem többségében gyűrűs formában vannak jelen. A záródás <b>intramolekuláris addíció</b>: egy távolabbi OH-csoport oxigénje támadja a karbonil-szént, és <b>hemiacétált</b> (aldóz) vagy <b>hemiketált</b> (ketóz) képez.</p>
        <div class="step-list">
          <div>1. Glükóz: a C5 hidroxilcsoportja a C1 aldehidcsoportra záródik → hatszögletű <b>glükopiranóz</b> (6 tagú gyűrű, 5 C + 1 O).</div>
          <div>2. Fruktóz: a C5 (vagy C6) hidroxil a C2 ketonra záródik → ötszögletű <b>fruktofuranóz</b> (5 tagú gyűrű, 4 C + 1 O).</div>
          <div>3. Az újonnan keletkezett OH-csoport a C1-en (ill. C2-n) a <b>glikozidos hidroxilcsoport</b>. Ennek lecserélése –OR-csoportra adja a glikozidokat.</div>
          <div>4. <b>α-anomer</b>: a glikozidos OH a CH₂OH-csoporttal <i>ellenkező</i> oldalon (transz) áll. <b>β-anomer</b>: ugyanazon az oldalon (cisz).</div>
          <div>5. <span class="badge badge-brand">EMELT</span> A β-D-glükopiranóz <b>⁴C₁ székkonformációban</b> stabilabb, mert valamennyi hidroxilcsoportja ekvatoriális helyzetben van, így kevesebb a térbeli taszítás. Emiatt a β-anomer aránya az egyensúlyban nagyobb.</div>
        </div>
        <p><b>Mutarotáció:</b> tiszta α-D-glükóz oldatának optikai forgatása kb. +112°, a β-anomeré kb. +19°. Ha bármelyiket feloldjuk, az érték fokozatosan kb. +53°-ra változik, mert a két anomer a nyílt láncú forma közvetítésével egymásba alakul. Ezt a jelenséget nevezzük <b>mutarotációnak</b>. A folyamat addig tart, amíg a három forma aránya be nem áll.</p>
        <div class="formula-block">α-D-glükopiranóz ⇌ nyílt láncú D-glükóz ⇌ β-D-glükopiranóz</div>
        <h4>Tulajdonságok és szerkezeti magyarázat</h4>
        <ul>
          <li>Színtelen, kristályos, édes ízű szilárd anyagok; a glükóz kb. 146 °C-on bomlás közben olvad, a fruktóz kb. 103 °C-on.</li>
          <li><b>Vízoldhatóságukat</b> a sok –OH csoport okozza: ezek hidrogénkötéseket létesítenek a vízzel. <a href="#/tananyag/kemiai-kotesek">Kémiai kötések</a>.</li>
          <li>Hevítéskor először <b>karamellizálódnak</b> (dehidratáció, komplex színezékek), majd <b>elszenesednek</b>.</li>
          <li><span class="badge badge-brand">EMELT</span> A ketózok lúgos közegben <b>átizomerizálódnak</b> aldózokká (fruktóz → glükóz/mannóz), ezért a fruktóz is pozitív Fehling- és ezüsttükör-próbát ad. <span class="badge badge-brand">EMELT</span> Az alkoholos OH-csoportok <b>észteresíthetők</b> (pl. glükóz-pentacetát képződése ecetsavanhidriddel).</li>
        </ul>
        <h4>Kidolgozott példa – anyagmennyiség és atomok száma</h4>
        <div class="step-list">
          <div><b>Adatok:</b> 9,0 g glükóz, M(C₆H₁₂O₆) = 6·12,01 + 12·1,01 + 6·16,00 = 180,2 g/mol. Kérdés: hány szénatomot tartalmaz?</div>
          <div><b>Összefüggés:</b> n = m / M, majd n(C) = 6 · n(glükóz), végül N(C) = n(C) · Nᴀ.</div>
          <div><b>Behelyettesítés:</b> n = 9,0 g / 180,2 g/mol = 0,0499 mol ≈ 0,0500 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> g / (g/mol) = mol; a 6 darabszám, így n(C) is mol; az Avogadro-állandó értéke 6,022·10²³ mol⁻¹, tehát N darabszám lesz.</div>
          <div><b>Kerekítés és értelmezés:</b> n(C) = 6 · 0,0500 = 0,300 mol; N(C) = 0,300 · 6,022·10²³ ≈ 1,81·10²³ szénatom. A 9,0 g tehát kb. 1,8·10²³ szénatomot tartalmaz – a nagyságrend észszerű, mert 1 mol glükóz 180 g.</div>
        </div>
        <div class="callout"><b>Ellenőrzés:</b> a CnH2nOn képletből a tömegszázalék is gyorsan kiszámolható: glükózban w(C) = 72,06 / 180,2 = 40,0%, w(O) = 96,00 / 180,2 = 53,3%. Ez megegyezik a <a href="#/tananyag/anyagmennyiseg">képletmeghatározás</a> alapján kapott CH₂O tapasztalati képlettel.</div>
      `,
      commonMistakes: [
        { mistake: "A D/L-jelölést a (+)/(−) forgatással azonosítják.", why: "A D/L a legutolsó királis szénatom OH-helyzetét jelenti Fischer-vetületben, a forgatás iránya pedig kísérletileg mért, egymástól független tulajdonság." },
        { mistake: "A fruktózról azt mondják, hogy ketóz lévén nem redukál.", why: "Lúgos oldatban a fruktóz aldózokká izomerizálódik, ezért a Fehling- és ezüsttükör-próba pozitív." },
        { mistake: "A királis szénatomok számát gyűrűs formában is 4-re adják meg.", why: "A gyűrűzáráskor az anomerikus szén (C1) is királissá válik, így a glükopiranózban 5 királis centrum van." },
        { mistake: "A glikozidos hidroxilcsoportot bármelyik OH-csoporttal összekeverik.", why: "Kizárólag a karbonilból származó, újonnan keletkezett anomerikus OH a glikozidos hidroxil; ennek reakciója adja a glikozidokat." }
      ],
      summary: [
        "A monoszacharidok polihidroxi-aldehidek vagy -ketonok: CnH2nOn (3 < n < 7).",
        "Oldatban a nyílt lánc és a gyűrűs forma egyensúlyban van; a glükóz piránóz, a fruktóz furanóz gyűrűt alkot.",
        "A D/L-konfigurációt az utolsó királis szén határozza meg; nyílt glükózban 4, gyűrűsben 5 királis centrum van.",
        "Az α- és β-anomerek a glikozidos OH térbeli helyzetében különböznek; egymásba való átalakulásuk a mutarotáció."
      ],
      selfCheck: [
        "Miért oldódik a glükóz jobban vízben, mint egy hasonló molekulatömegű szénhidrogén?",
        "Hány királis szénatomja van a nyílt láncú, és hány a gyűrűs D-glükóznak?",
        "Melyik atom OH-csoportja lesz a glikozidos hidroxil a glükopiranózban?",
        "Mi történik a fruktózzal lúgos Fehling-oldatban, és miért?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.6.1 Monoszacharidok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Összegképlet, funkciós csoportok, nyílt láncú és gyűrűs konstitúció, D/L-konfiguráció, karamellizáció, ketózok átizomerizálása (3143–3261. sor)." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fischer- és Haworth-féle ábrázolás, székkonformáció, anomerek." },
        { label: "Szénhidrátok – SZTE, Palkó Márta", path: "helyi forrás (2.0: nem mellékelt)", covers: "A monoszacharidok csoportosítása és térszerkezete." }
      ]
    },
    {
      id: "szenhidratok-l2",
      title: "Diszacharidok – két cukor egy glikozidos kötéssel",
      minutes: 28,
      objectives: [
        "Leírni a diszacharidok származtatását és felírni a hidrolízis egyenletét.",
        "Megkülönböztetni a maltóz, cellobióz, laktóz és szacharóz kötéstípusát.",
        "Eldönteni a redukáló hatás feltételét: a szabad anomerikus hidroxilcsoport jelenlétét.",
        "Kiszámolni a hidrolízis termékeinek anyagmennyiségét és tömegét."
      ],
      prerequisites: ["szenhidratok-l1 – gyűrűs forma és glikozidos hidroxil", "#/tananyag/szerves-alapok – kondenzáció"],
      html: `
        <p>A <b>diszacharidok</b> két monoszacharidból vízkilépéssel keletkeznek. Összegképletük <b>C₁₂H₂₂O₁₁</b>, mert a két C₆H₁₂O₆ egységből egy H₂O távozik. A két gyűrűt <b>glikozidos kötés</b> kapcsolja össze, amely az egyik cukor anomerikus OH-csoportjából és a másik egy alkoholos OH-csoportjából alakul ki.</p>
        <div class="formula-block">2 C₆H₁₂O₆ → C₁₂H₂₂O₁₁ + H₂O &nbsp;&nbsp; (kondenzáció)</div>
        <h4>Az öt fontos diszacharid</h4>
        <div class="step-list">
          <div>1. <b>Maltóz</b> (malátacukor): α-D-glükopiranóz-(1→4)-D-glükopiranóz. Kötése <b>α-1,4-glikozidos</b>. A második glükóz C1-es OH-ja szabad marad, ezért <b>redukáló</b>. Szabadon a csírázó gabonában, kötötten a keményítőben fordul elő.</div>
          <div>2. <b>Cellobióz</b>: β-D-glükopiranóz-(1→4)-D-glükopiranóz. Kötése <b>β-1,4-glikozidos</b>, szintén redukáló. A cellulóz ismétlődő egysége; kötött állapotban fordul elő.</div>
          <div>3. <b>Szacharóz</b> (répa- és nádcukor): α-D-glükopiranóz-(1↔2)-β-D-fruktofuranóz. A kötés <b>mindkét anomerikus hidroxilcsoportot</b> leköti, ezért <b>nem redukáló</b>. Ez a hivatalos követelmény emelt szintjén külön kiemelt magyarázat.</div>
          <div>4. <b>Laktóz</b> (tejcukor): β-D-galaktopiranóz-(1→4)-D-glükóz, redukáló. A laktáz enzim hiánya esetén nem bomlik le a vékonybélben – ez a laktóz-intolerancia. <i>Megjegyzés:</i> a hivatalos követelmény 3.6.2 pontja a maltózt, a cellobiózt és a szacharózt sorolja fel; a laktóz a gyakorlati jelentősége miatt szerepel itt.</div>
        </div>
        <h4>Hidrolízis – a kötés felbontása</h4>
        <p>A glikozidos kötés savas közegben vagy enzim hatására víz hozzáadásával szakad meg. A reakció a kondenzáció fordítottja.</p>
        <div class="formula-block">C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆</div>
        <ul>
          <li>Maltóz + H₂O → 2 glükóz (α-glükozidáz, pl. szőlőcukor-előállítás).</li>
          <li>Cellobióz + H₂O → 2 glükóz (celluláz).</li>
          <li>Szacharóz + H₂O → glükóz + fruktóz (<b>invertcukor</b>). A név onnan ered, hogy a kiinduló szacharóz jobbra, a keletkező elegyl balra forgatja a polarizált fényt.</li>
          <li>Laktóz + H₂O → galaktóz + glükóz (laktáz).</li>
        </ul>
        <h4>Miért redukál az egyik és nem a másik?</h4>
        <p>A Fehling- és az ezüsttükör-próba az aldehidcsoportot (vagy a vele egyensúlyban lévő nyílt láncú formát) mutatja ki. Ha a diszacharidban a második cukoregység <b>anomerikus OH-ja szabad</b>, az képes nyílt láncú aldehides formába átalakulni → <b>redukáló</b>. A szacharóznál mindkét anomerikus OH lekötött, ezért nincs szabad karbonilja: <b>nem redukál</b>.</p>
        <div class="callout"><b>Gyakori hiba:</b> „minden diszacharid redukál”. A maltóz, cellobióz és laktóz igen, a szacharóz nem. A döntés mindig a kötés irányából olvasható le: (1→4)-kötésnél a második egység C1-e szabad, (1↔2)-kötésnél nem.</div>
        <h4>Kidolgozott példa – szacharóz hidrolízise</h4>
        <div class="step-list">
          <div><b>Adatok:</b> 34,2 g szacharóz; M(C₁₂H₂₂O₁₁) = 342 g/mol; M(glükóz) = M(fruktóz) = 180 g/mol.</div>
          <div><b>Összefüggés:</b> n = m / M; a hidrolízis mólaránya 1 : 1 : 1 : 1.</div>
          <div><b>Behelyettesítés:</b> n(szacharóz) = 34,2 g / 342 g/mol = 0,100 mol. Ebből 0,100 mol glükóz és 0,100 mol fruktóz keletkezik, és 0,100 mol víz fogy.</div>
          <div><b>Mértékegység-ellenőrzés:</b> m = n · M = 0,100 mol · 180 g/mol = 18,0 g (mindkét cukorra).</div>
          <div><b>Ellenőrzés:</b> a tömegegység: 34,2 g + 1,8 g (víz) = 36,0 g = 18,0 g + 18,0 g. A tömegmegmaradás teljesül.</div>
          <div><b>Értelmezés:</b> 34,2 g répacukorból 36,0 g invertcukor keletkezik, mert a hidrolízisvizet a termékek beépítik. Ezért lehet a mézben (invertcukor) több tömeg cukor, mint a felhasznált szacharóz volt.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A szacharózt is redukálónak tartják, mert „cukor”.", why: "A szacharózban mindkét anomerikus OH részt vesz a glikozidos kötésben, így nem keletkezhet nyílt láncú aldehides forma." },
        { mistake: "A hidrolízisnél elfelejtik a vizet a bal oldalon.", why: "A glikozidos kötés felbontása hidrolízis: víz nélkül a két monoszacharid összegképlete nem állítható helyre." },
        { mistake: "A (1→4) és (1↔2) kötéseket azonosnak írják le.", why: "Az (1→4) csak az első cukor anomerikus OH-ját köti meg, a második C1-e szabad marad; az (1↔2) mindkettőt leköti." },
        { mistake: "A laktózt a hivatalos követelmény részének hiszik.", why: "A követelmény 3.6.2-ben maltóz, cellobióz és szacharóz szerepel; a laktóz gyakorlati kiegészítés, de szerkezete ugyanazzal a szabállyal dönthető el." }
      ],
      summary: [
        "A diszacharidok két monoszacharid kondenzációs termékei: C₁₂H₂₂O₁₁.",
        "A maltóz α-1,4-, a cellobióz β-1,4-, a szacharóz α(1↔2)β-kötéssel épül fel.",
        "A redukáló hatás feltétele a szabad anomerikus hidroxilcsoport: a szacharóz ezért nem redukál.",
        "Hidrolíziskor 1 mol diszacharid + 1 mol víz → 2 mol monoszacharid."
      ],
      selfCheck: [
        "Melyik diszacharid nem ad pozitív Fehling-próbát, és miért?",
        "Hogyan írható le a maltóz és a cellobióz kötése? Miben különböznek?",
        "Mennyi vizet fogyaszt 0,25 mol szacharóz teljes hidrolízise?",
        "Mi az invertcukor, és miért keletkezik a mézben?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.6.2 Diszacharidok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Származtatás, összegképlet, konstitúció, konfiguráció, hidrolízis, redukáló sajátság feltétele (3262–3314. sor)." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Diszacharidok konstitúciós képletei és hidrolízisük." },
        { label: "56. fejezet – Szénhidrátok (LenartChem)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szóbeli összefoglalás a diszacharidokról." }
      ]
    },
    {
      id: "szenhidratok-l3",
      title: "Poliszacharidok – keményítő, cellulóz, glikogén",
      minutes: 30,
      objectives: [
        "Felírni a poliszacharidok általános képletét és a hidrolízis egyenletét.",
        "Összehasonlítani az amilóz, az amilopektin, a cellulóz és a glikogén kötéstípusát.",
        "Magyarázni az oldhatóságot és emészthetőséget a lánckonformáció és a hidrogénkötések alapján.",
        "Értelmezni a jódpróba szerkezeti okát."
      ],
      prerequisites: ["szenhidratok-l2 – glikozidos kötés", "#/tananyag/kemiai-kotesek – hidrogénkötés"],
      html: `
        <p>A <b>poliszacharidok</b> több száz vagy több ezer monoszacharid-egységből álló természetes polimerek. Általános képletük: <b>(C₆H₁₀O₅)<sub>n</sub></b>, mert minden egyes glükóz-egységből egy víz távozik a láncba épüléskor. A poliszacharidok <b>nem redukálók</b>: bár a lánc egyik vége elméletileg szabad anomerikus OH-t tartalmaz, ez egyetlen láncvégre jut az egész hatalmas molekulában, így hatása elhanyagolható.</p>
        <div class="formula-block">(C₆H₁₀O₅)<sub>n</sub> + n H₂O → n C₆H₁₂O₆ &nbsp; (teljes savas vagy enzimes hidrolízis)</div>
        <h4>A három fontos poliszacharid</h4>
        <div class="step-list">
          <div>1. <b>Keményítő</b> – a növények tartalék tápanyaga. Két frakcióból áll: az <b>amilóz</b> lineáris α-1,4-kötésű lánc, amely csavar alakban (hélixben) tekeredik; az <b>amilopektin</b> α-1,4-lánc α-1,6-elágazásokkal. Az egységek száma kb. 10²–10³ nagyságrendű. Vízben hidegen nem oldódik, meleg vízben megduzzad (zselatinizáció). Felhasználás: élelmiszeripar, textilipar, ragasztógyártás.</div>
          <div>2. <b>Cellulóz</b> – a növényi sejtfal <b>vázpoliszacharidja</b>, a Föld legnagyobb tömegű szerves vegyülete. Egységei <b>β-1,4-kötéssel</b> kapcsolódnak, ezért a lánc egyenes, kiterjedt. A szomszédos láncok között <b>sok hidrogénkötés</b> alakul ki, ezért vízben és legtöbb oldószerben oldhatatlan. Az emberi emésztőenzimek (α-glükozidázok) a β-kötést nem bontják, ezért rostként szolgál, de energiát nem ad. Felhasználás: papír-, textil- (pamut), viszkózgyártás.</div>
          <div>3. <b>Glikogén</b> – „állati keményítő”, a májban és az izmokban tárolt energiaforrás. Szerkezete az amilopektinéhez hasonló (α-1,4 + gyakori α-1,6-elágazás), de sokkal erősebben elágazó, így gyorsan mozgósítható a glükóz.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a keményítőt és a cellulózt „ugyanolyan glükózláncnak” tartják. Az összegképlet részben azonos, de a kötés iránya (α vs. β) teljesen más térszerkezetet és biológiai viselkedést eredményez. Ez a leggyakoribb emelt szintű összehasonlító kérdés.</div>
        <h4>A jódpróba magyarázata <span class="badge badge-brand">EMELT</span></h4>
        <p>Az amilóz hélixes láncának belsejébe a jódionok (I₃⁻, I₅⁻) beférnek, és <b>komplexet</b> képeznek a cukorlánccal. Ez a komplex <b>kék színű</b>. Az amilopektin rövidebb, elágazó szakaszai miatt a szín inkább ibolyás-vöröses. A cellulóz β-1,4-lánca nem hélix, hanem kiterjedt, szorosan illeszkedő lapokban van – a jód nem tud bekapcsolódni, ezért <b>nem színeződik</b>. A kék komplex hevítéskor eltűnik (a hélix széttekeredik), hűtéskor visszatér.</p>
        <h4>Kidolgozott példa – polimer moláris tömege</h4>
        <div class="step-list">
          <div><b>Adatok:</b> egy cellulózláncban n = 1000 glükóz-egység; M(C₆H₁₀O₅) = 162 g/mol.</div>
          <div><b>Összefüggés:</b> M(polimer) = n · M(láncegység); a teljes hidrolízishez n mol víz kell.</div>
          <div><b>Behelyettesítés:</b> M = 1000 · 162 g/mol = 162 000 g/mol. A hidrolízis: 162 000 g polimer + 1000 · 18 g víz = 180 000 g glükóz.</div>
          <div><b>Mértékegység-ellenőrzés:</b> (darabszám) · (g/mol) = g/mol; víznél mol · g/mol = g.</div>
          <div><b>Kerekítés és értelmezés:</b> 1000 egységből 1000 mol glükóz lesz, azaz 180 kg. A lánc moláris tömege nagy, de a polimerekre jellemző módon <i>átlagos</i> érték, mert a mintában különböző hosszúságú láncok vannak.</div>
        </div>
        <p><b>Enzimes és savas hidrolízis:</b> a keményítőt a nyál és a hasnyálmirigy α-amiláza rövid láncokra, majd maltózra bontja; a cellulózt csak bizonyos mikroorganizmusok celluláza tudja hasznosítani (pl. kérődzőkben). Ipari cukorgyártásban a keményítőt savval vagy enzimmel hidrolizálják glükózzá, amelyből élesztővel <a href="#/tananyag/oxigen-tartalmu">etanol</a> készül.</p>
      `,
      commonMistakes: [
        { mistake: "A cellulózt az ember táplálékának tekintik, mert „glükózból van”.", why: "A β-1,4-kötést az emberi emésztőrendszer nem tudja bontani; a cellulóz rostként van jelen, nem energiaforrás." },
        { mistake: "A jódpróbát úgy magyarázzák, hogy „a jód reagál a glükózzal”.", why: "A szín a jódionok és az amilóz hélixe közötti komplexképzésből ered; a monomerekre nem jellemző." },
        { mistake: "A poliszacharid képletét (C₆H₁₂O₆)<sub>n</sub>-nek írják.", why: "Minden láncba épülő egységből elvész egy H₂O, ezért a helyes (C₆H₁₀O₅)<sub>n</sub>." },
        { mistake: "A keményítő egészét redukálónak mondják a láncvég miatt.", why: "Egy láncvég több ezer egységhez képest elhanyagolható, ezért a poliszacharidokat nem redukálónak tekintjük." }
      ],
      summary: [
        "A poliszacharidok általános képlete (C₆H₁₀O₅)n; teljes hidrolízisüknél n mol víz kell.",
        "A keményítő α-kötésű: amilóz (α-1,4, hélix) + amilopektin (α-1,4 és α-1,6).",
        "A cellulóz β-1,4-kötésű, kiterjedt láncokkal; vízben oldhatatlan, emészthetetlen.",
        "A jód a keményítő hélixébe épül be kék komplexet képezve; a cellulóznál ez nem történik meg."
      ],
      selfCheck: [
        "Miért különbözik a keményítő és a cellulóz oldhatósága?",
        "Mit jelent az α-1,6-elágazás az amilopektinben?",
        "Hány mol glükóz keletkezik 1 mol (C₆H₁₀O₅)₁₀₀₀ hidrolízisekor?",
        "Miért nem színeződik kékre a cellulóz jódoldattal?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.6.3 Poliszacharidok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Származtatás, nem redukáló hatás, enzimes/savas hidrolízis, cellulóz, keményítő, jódpróba (3315–3356. sor)." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Poliszacharidok lánckonformációja és hidrolízise." },
        { label: "Szénhidrátok – SZTE, Palkó Márta", path: "helyi forrás (2.0: nem mellékelt)", covers: "Keményítő- és cellulózszerkezet, jódkomplex." }
      ]
    },
    {
      id: "szenhidratok-l4",
      title: "Kimutatások, édesítőszerek és jelentőség",
      minutes: 25,
      objectives: [
        "Értelmezni a Fehling-, az ezüsttükör- és a jódpróbát, felírni az általános reakcióegyenletet.",
        "Magyarázni a ketózok pozitív redukáló próbáját.",
        "Csoportosítani a legismertebb édesítőszereket, és összehasonlítani őket a szacharózzal.",
        "Felsorolni a szénhidrátok biológiai és ipari szerepét."
      ],
      prerequisites: ["szenhidratok-l1 – aldózok, ketózok", "szenhidratok-l2 – redukáló hatás", "szenhidratok-l3 – jódpróba"],
      html: `
        <h4>Aldózok kimutatása – Fehling-próba</h4>
        <p>A Fehling-oldat alkális réz(II)-tartrát-oldat. Melegítéskor az aldehidcsoport a Cu²⁺-t <b>oxidálja</b>, miközben maga karbonsavvá (lúgos közegben karboxiláttá) oxidálódik. Megfigyelés: a kék oldatból <b>tégla vörös Cu₂O-csapadék</b> válik ki.</p>
        <div class="formula-block">R–CHO + 2 Cu(OH)₂ → R–COOH + Cu₂O↓ + 2 H₂O &nbsp; (alkalikus közeg, melegítés)</div>
        <p><span class="badge badge-brand">EMELT</span> Az egyenletet általánosan is fel kell írni, azaz R helyére nem kell konkrét cukrot tenni. A valódi lúgos oldatban a termék R–COO⁻, a réz pedig komplexben van, de az összesített egyenlet fenti alakja elfogadott.</p>
        <h4>Ezüsttükör-próba (Tollens-reagens)</h4>
        <p>A frissen készített ammóniás ezüst-nitrát-oldat ([Ag(NH₃)₂]OH) az aldehidet oxidálja, az ezüstion pedig <b>fémezüstté</b> redukálódik, és a kémcső falán tükrös réteget képez.</p>
        <div class="formula-block">R–CHO + 2 [Ag(NH₃)₂]⁺ + 3 OH⁻ → R–COO⁻ + 2 Ag↓ + 4 NH₃ + 2 H₂O</div>
        <div class="callout"><b>Gyakori hiba:</b> a fruktózról azt mondják, hogy ketóz lévén negatív a próba. A hivatalos követelmény emelt szinten kifejezetten megkívánja a <b>ketózok átizomerizálódásának</b> ismeretét: lúgos oldatban a fruktóz glükózzá és mannózzá alakul, ezért mindkét próba pozitív. Ugyanígy a maltóz, laktóz és cellobióz is redukál, a szacharóz és a poliszacharidok nem.</div>
        <h4>Jódpróba – összefoglalás</h4>
        <p>Jódoldat (I₂/KI) hozzáadására a keményítő <b>kékre</b>, a szacharóz, a glükóz és a cellulóz <b>nem</b> színeződik. A próba tehát nem általános szénhidrátkimutatás, hanem <b>specifikus a keményítő amilóz-frakciójára</b>. Részletes magyarázat: <a href="#/tananyag/szenhidratok?tab=tananyag">Poliszacharidok</a> lecke.</p>
        <h4>Édesítőszerek <span class="badge badge-brand">EMELT</span></h4>
        <div class="step-list">
          <div>1. <b>Cukoralkoholok (poliolok)</b>: szorbit (C₆H₁₄O₆, szorbóz redukciójából), xylit, mannit. Nincs aldehidcsoportjuk, ezért nem redukálnak; fogászati szempontból előnyösek, mert a száj baktériumai nem idéznek belőlük savat.</div>
          <div>2. <b>Intenzív édesítőszerek</b>: aszpartám (egy dipeptid-származék – lásd <a href="#/tananyag/feherjek">fehérjék</a>), szukralóz (klórozott szacharóz), szteviol-glikozidok (növényi eredetű), szacharin. Kis mennyiségben is sokszorosan édesebbek a szacharóznál.</div>
          <div>3. <b>Figyelem:</b> az aszpartám fenilalanint tartalmaz; fenilketonuria (PKU) betegségben a felvételét kerülni kell. A hivatalos követelmény az édesítőszereket emelt szinten sorolja a „tanultak alkalmazása” körébe.</div>
        </div>
        <h4>Biológiai és ipari jelentőség</h4>
        <ul>
          <li>A <b>glükóz a sejtek elsődleges energiaforrása</b>: oxigénes lebontásából ATP keletkezik. Az egészséges vércukorszint kb. 1 g/dm³ (4–5 mmol/dm³); a szabályozás inzulinnal és glukagonnal történik.</li>
          <li>A glükóz kötött formában a legelterjedtebb szénvegyület: cellulózban, keményítőben, glikogénben.</li>
          <li>Ipar: cukorgyártás (szacharóz), keményítőhidrolízis → glükóz → bioetanol, papír- és textilipar, ragasztók, édesítőszerek.</li>
          <li>A fotoszintézis összesített egyenlete: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ (energia bevitellel).</li>
        </ul>
        <h4>Kidolgozott példa – Fehling-próba sztöchiometriája</h4>
        <div class="step-list">
          <div><b>Adatok:</b> 0,0100 mol glükóz reagál felesleg Fehling-oldattal; M(Cu₂O) = 2·63,5 + 16,0 = 143,0 g/mol.</div>
          <div><b>Összefüggés:</b> 1 mol R–CHO → 1 mol Cu₂O (lásd az általános egyenletet).</div>
          <div><b>Behelyettesítés:</b> n(Cu₂O) = 0,0100 mol; m(Cu₂O) = n · M = 0,0100 mol · 143,0 g/mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol · g/mol = g.</div>
          <div><b>Eredmény és értelmezés:</b> m = 1,43 g vörös csapadék. Ha a kísérletben ennél kevesebb csapadékot kapunk, akkor a glükóz nem reagált teljesen vagy a Cu(II)-oldat volt kevés.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A jódpróbát általános szénhidrátkimutatásnak tartják.", why: "A jód csak a keményítő hélixébe épül be; a glükóz, a szacharóz és a cellulóz negatív." },
        { mistake: "A Fehling-egyenletben a rezet Cu₂O helyett CuO-ként írják.", why: "Az aldehid a Cu²⁺-t Cu⁺-re redukálja, és a vörös csapadék réz(I)-oxid, Cu₂O." },
        { mistake: "A cukoralkoholokat redukálónak mondják.", why: "A poliolokban nincs karbonilcsoport, ezért nem adnak pozitív Fehling- vagy ezüsttükör-próbát." },
        { mistake: "A vércukorszintet 1 mol/dm³-nek hiszik.", why: "Az érték kb. 1 g/dm³, azaz 1/180 ≈ 0,0055 mol/dm³; a mértékegység itt döntő." }
      ],
      summary: [
        "A Fehling- és az ezüsttükör-próba az aldehidcsoportot mutatja ki; az egyenlet általános alakban is felírható.",
        "A fruktóz lúgos közegben aldózokká izomerizálódik, ezért szintén redukál.",
        "A jódpróba specifikus a keményítőre: a jódionok az amilóz hélixébe épülnek be.",
        "Az édesítőszerek lehetnek poliolok vagy intenzív édesítők; az aszpartám fenilalanint tartalmaz."
      ],
      selfCheck: [
        "Írd fel a Fehling-próba általános egyenletét!",
        "Miért pozitív a fruktóz ezüsttükör-próbája?",
        "Melyik szénhidrátra jellemző a kék jódpróba, és miért?",
        "Miért nem redukál a szorbit?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.6.1–3.6.4", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fehling- és ezüsttükör-próba egyenlete, karamellizáció, édesítőszerek, mindennapi jelenségek (3180–3199, 3357–3360. sor)." },
        { label: "Kísérletek emelt érettségire", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kimutatási reakciók kivitelezése és megfigyelései." },
        { label: "56. fejezet – Szénhidrátok (LenartChem)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szóbeli tétel: biológiai és ipari jelentőség." }
      ]
    }
  ],
  examTips: [
    "A döntő kérdés mindig: van-e szabad anomerikus hidroxilcsoport? Ha igen, redukál; ha nem, nem.",
    "Az α/β anomer meghatározásánál a CH₂OH-csoporthoz viszonyíts: ellenkező oldal = α, azonos oldal = β.",
    "D-glükóz esetén a nyílt láncnak 4, a gyűrűs formának 5 királis szénatomja van – ez gyakori emelt kérdés.",
    "A hidrolízisegyenletben mindig szerepeltesd a vizet a bal oldalon, és ellenőrizd a tömegmegmaradást.",
    "A jódpróbát ne keverd össze a redukáló próbákkal: a jód a keményítő hélixét, nem az aldehidcsoportot mutatja.",
    "A fruktóz ketóz, mégis redukál – indoklás: lúgos átizomerizáció. Ezt emelt szinten szó szerint kérhetik.",
    "Összetett feladatnál a polimer láncegység tömege C₆H₁₀O₅ = 162 g/mol, nem 180 g/mol."
  ],
  keyTerms: [
    { term: "monoszacharid", def: "Polihidroxi-aldehid vagy -keton, összegképlete CnH2nOn (3 < n < 7); tovább nem bontható egyszerűbb cukorra." },
    { term: "aldóz / ketóz", def: "Aldehid-, illetve ketocsoportot tartalmazó monoszacharid (pl. glükóz, illetve fruktóz)." },
    { term: "D/L-konfiguráció", def: "A legutolsó királis szénatom OH-csoportjának helyzete Fischer-vetületben; jobbra D, balra L." },
    { term: "anomer", def: "A gyűrűzáráskor keletkező két izomer egyike (α vagy β), amely a glikozidos hidroxil térbeli helyzetében különbözik." },
    { term: "glikozidos hidroxilcsoport", def: "A karbonilcsoport gyűrűzárásakor keletkező új OH-csoport, amely glikozidos kötést tud létesíteni." },
    { term: "mutarotáció", def: "Az α- és β-anomer egymásba alakulása a nyílt láncú forma közvetítésével, amit az optikai forgatás változása kísér." },
    { term: "glikozidos kötés", def: "Két cukoregységet összekapcsoló éter típusú kötés, amely az anomerikus hidroxilból keletkezik vízkilépéssel." },
    { term: "redukáló cukor", def: "Olyan cukor, amelynek van szabad anomerikus hidroxilcsoportja, így képes aldehid formát képezni és Cu(II)-t vagy Ag(I)-et redukálni." },
    { term: "diszacharid", def: "Két monoszacharidból vízkilépéssel keletkező vegyület, összegképlete C12H22O11." },
    { term: "poliszacharid", def: "Sok monoszacharid-egységből álló természetes polimer, általános képlete (C6H10O5)n." },
    { term: "amilóz / amilopektin", def: "A keményítő két frakciója: α-1,4-kötésű hélix, illetve α-1,4- és α-1,6-kötéseket tartalmazó elágazó lánc." },
    { term: "Fehling-próba", def: "Alkális réz(II)-oldattal végzett kimutatás: az aldehid vörös Cu2O-csapadékot képez." },
    { term: "ezüsttükör-próba", def: "Ammóniás ezüst-oldattal végzett kimutatás: az aldehid fémezüst réteget képez a kémcső falán." },
    { term: "invertcukor", def: "A szacharóz hidrolízisekor keletkező glükóz–fruktóz elegyl, amely balra forgatja a polarizált fényt." },
    { term: "cukoralkohol (poliol)", def: "Cukor karbonilcsoportjának redukciójából keletkező polihidroxi vegyület, pl. szorbit; nem redukál." }
  ],
  flashcards: [
    { id: "szc-01", q: "Mi a monoszacharidok általános összegképlete?", a: "CnH2nOn, ahol 3 < n < 7." },
    { id: "szc-02", q: "Mi a különbség az aldóz és a ketóz között?", a: "Az aldóz aldehidcsoportot (–CHO), a ketóz ketocsoportot (–CO–) tartalmaz." },
    { id: "szc-03", q: "Hány királis szénatomja van a nyílt láncú D-glükóznak?", a: "4 (a C2, C3, C4 és C5); a gyűrűs formában 5." },
    { id: "szc-04", q: "Mit jelent a D-konfiguráció?", a: "A legutolsó királis szén OH-csoportja jobbra van Fischer-vetületben." },
    { id: "szc-05", q: "Melyik cukorból lesz glükopiranóz, melyikből fruktofuranóz?", a: "A glükózból glükopiranóz (hatszögű), a fruktózból fruktofuranóz (ötszögű) gyűrű." },
    { id: "szc-06", q: "Mi a glikozidos hidroxilcsoport?", a: "A karbonil gyűrűzárásakor keletkező anomerikus OH-csoport." },
    { id: "szc-07", q: "Hogyan különbözik az α- és a β-anomer?", a: "Az α-ban a glikozidos OH a CH₂OH-val ellentétes oldalon van, a β-ban azonos oldalon." },
    { id: "szc-08", q: "Mi a mutarotáció?", a: "Az anomerek nyílt láncon keresztüli egymásba alakulása, amit az optikai forgatás változása jelez." },
    { id: "szc-09", q: "Mi a diszacharidok összegképlete?", a: "C12H22O11." },
    { id: "szc-10", q: "Melyik diszacharid nem redukál, és miért?", a: "A szacharóz, mert mindkét anomerikus OH-ja lekötött a glikozidos kötésben." },
    { id: "szc-11", q: "Hogyan épül fel a maltóz?", a: "α-D-glükopiranóz-(1→4)-D-glükopiranóz; redukáló." },
    { id: "szc-12", q: "Mi keletkezik szacharóz hidrolízisekor?", a: "Egy mol glükóz és egy mol fruktóz (invertcukor)." },
    { id: "szc-13", q: "Mi a poliszacharidok általános képlete?", a: "(C6H10O5)n." },
    { id: "szc-14", q: "Milyen kötéssel kapcsolódnak a glükózok a cellulózban?", a: "β-1,4-glikozidos kötéssel." },
    { id: "szc-15", q: "Miért oldhatatlan a cellulóz?", a: "A kiterjedt β-1,4-láncok között erős hidrogénkötések alakulnak ki." },
    { id: "szc-16", q: "Mi történik keményítőhöz jódoldatot adva?", a: "Kék színű komplex keletkezik az amilóz hélixében." },
    { id: "szc-17", q: "Mi a megfigyelés a Fehling-próbánál?", a: "Téglavörös Cu2O-csapadék." },
    { id: "szc-18", q: "Miért ad a fruktóz pozitív ezüsttükör-próbát?", a: "Lúgos közegben aldózokká izomerizálódik." },
    { id: "szc-19", q: "Mi az aszpartám különlegessége?", a: "Dipeptid-származék édesítőszer, fenilalanint tartalmaz (PKU-figyelmeztetés)." },
    { id: "szc-20", q: "Mennyi a vércukorszint kb.?", a: "1 g/dm³, azaz kb. 5 mmol/dm³." }
  ],
  experiments: [
    {
      id: "szc-exp1",
      title: "Jódpróba – keményítő kimutatása",
      goal: "A keményítő és más szénhidrátok megkülönböztetése jódoldattal; a hélixkomplex szerepének megfigyelése.",
      tools: "Keményítőpor (vagy burgonya szelete), konyhacukor, glükózpor, jódoldat (I₂/KI), kémcsövek vagy kis üvegek, vizes oldatok, melegítő eszköz.",
      steps: [
        "Készítsünk híg vizes oldatot keményítőből, szacharózból és glükózból.",
        "Adjunk néhány csepp jódoldatot mindegyikhez, és figyeljük a színt.",
        "A kékre színeződött keményítőoldatot óvatosan melegítsük, majd hűtsük vissza.",
        "Ismételjük a próbát burgonyaszeleten és rizsen."
      ],
      observation: "A keményítőoldat (és a burgonya, a rizs) azonnal sötétkék lesz; a cukor- és a glükózoldat a jód sárgás-barna színét mutatja csak. Melegítéskor a kék eltűnik, hűtéskor visszatér.",
      explanation: "A jódionok (I₃⁻, I₅⁻) az amilóz csavar alakú láncába épülnek be, és kék komplexet képeznek. A monopoliszacharidok ilyen üreget nem tartalmaznak. Hevítéskor a hélix kibomlik, ezért a szín eltűnik.",
      equation: "keményítő (amilóz) + I₃⁻ → [amilóz·I₃]-komplex (kék)",
      variables: "Független: a vizsgált szénhidrát típusa; függő: a szín reakciója; kontroll: desztillált víz jódoldattal.",
      control: "Desztillált vízhez adott jódoldat (sárga-barna marad), valamint cukor-, ill. glükózoldat.",
      level: "otthon",
      reqLink: "3.6.3 Poliszacharidok – a keményítő kimutatása jóddal",
      safety: "A jódoldat bőrre és ruhára fest, és irritáló – használjunk védőkesztyűt, ne nyeljük le. A melegítést felnőtt felügyeletével végezzük.",
      video: { search: "jódpróba keményítő kimutatása kísérlet" }
    },
    {
      id: "szc-exp2",
      title: "Fehling-próba – redukáló cukrok kimutatása",
      goal: "Annak eldöntése, hogy egy cukor redukáló-e, és a réz(I)-oxid csapadék azonosítása.",
      tools: "Fehling-oldat A (CuSO₄) és B (alkális nátrium-kálium-tartrát), glükóz-, fruktóz- és szacharóz-oldat, kémcsövek, vízfürdő, védőszemüveg.",
      steps: [
        "A Fehling-oldat A és B komponenseket közvetlenül használat előtt 1:1 arányban összekeverjük.",
        "Egy-egy kémcsőbe 2 cm³ cukoroldatot és 2 cm³ Fehling-oldatot adunk.",
        "A kémcsöveket vízfürdőben néhány percig melegítjük, de nem forraljuk szárazra.",
        "Összehasonlítjuk a három minta színét és csapadékát."
      ],
      observation: "A glükóz és a fruktóz esetén a kék oldat elszíntelenedik, és téglavörös csapadék jelenik meg. A szacharóznál a kék szín megmarad, csapadék nem képződik.",
      explanation: "Az aldehidcsoport (ill. a fruktózból lúgosan keletkező aldóz) a Cu²⁺-t Cu⁺-re redukálja, és Cu₂O válik ki. A szacharózban nincs szabad anomerikus OH, ezért nem redukál.",
      equation: "R–CHO + 2 Cu(OH)₂ → R–COOH + Cu₂O↓ + 2 H₂O",
      variables: "Független: a cukor fajtája; függő: csapadék képződése és mennyisége; kontroll: desztillált víz.",
      control: "Desztillált víz + Fehling-oldat (kék marad) és ismert glükózoldat (pozitív kontrol).",
      level: "labor",
      reqLink: "3.6.1 Monoszacharidok – Fehling-próba; 3.6.2 Diszacharidok – redukáló hatás",
      safety: "Az erősen lúgos Fehling-oldat maró hatású: védőszemüveg és kesztyű kötelező. A rézionok környezeti terhelést jelentenek, a hulladékot gyűjtsük külön.",
      video: { search: "Fehling próba glükóz fruktóz szacharóz kísérlet" }
    },
    {
      id: "szc-exp3",
      title: "Karamellizáció – cukor hevítése",
      goal: "A monoszacharidok hő hatására történő dehidratációjának és elszenesedésének megfigyelése.",
      tools: "Konyhacukor (szacharóz), glükóz, két kis fémkanál vagy tégely, tűzálló lap, védőszemüveg.",
      steps: [
        "Egy-egy kanálban kevés szacharózt, illetve glükózt helyezünk el.",
        "Lassan melegítjük őket, és figyeljük a szín változását (fehér → sárga → barna).",
        "Tovább hevítve megfigyeljük a füstképződést és a fekete szén maradékát.",
        "Összehasonlítjuk a két minta viselkedését."
      ],
      observation: "A cukor megolvad, sárgásbarna karamell masszává válik, majd elszenesedik: fekete, szivacsos szén marad és füst keletkezik.",
      explanation: "A cukor hevítéskor vizet veszít (dehidratáció), komplex színezőanyagok képződnek, végül fekete szén (C) marad vissza. A szacharóz először glükózra és fruktózra bomlik le.",
      equation: "C₆H₁₂O₆ → 6 C + 6 H₂O (összesítve, elszenesedés)",
      variables: "Független: a cukor fajtája és a hőmérséklet; függő: a szín és a maradék; kontroll: cukor szobahőmérsékleten.",
      control: "Egy kanál cukor hevítés nélkül (nem változik).",
      level: "otthon",
      reqLink: "3.6.1 Monoszacharidok – karamellizálódás és elszenesítés",
      safety: "Az olvadt cukor nagyon forró (éget): csak felnőtt felügyeletével, védőszemüveggel, éghető anyagoktól távol. A keletkező füstöt ne lélegezzük be; a próbát szellős helyen végezzük.",
      video: { search: "karamellizáció cukor hevítése kísérlet" }
    }
  ],
  practice: [
    {
      id: "szc-p1", type: "mcq",
      q: "Melyik állítás igaz a glükózra?",
      options: ["Ketóz, ezért nem redukál", "Aldóz, és oldatban α- és β-anomer formájában is jelen van", "Poliszacharid, amely jódoldattal kéket ad", "Nincs királis szénatomja"],
      correct: 1,
      explain: "A glükóz aldohexóz: nyílt láncban 4 királis centruma van, oldatban pedig a két anomer és a nyílt lánc egyensúlyban van.",
      retry: "Nézd meg: a karbonil a lánc végén (CHO) vagy középen (CO) található?"
    },
    {
      id: "szc-p2", type: "mcq",
      q: "Miért nem redukál a szacharóz?",
      options: ["Nincs benne hidroxilcsoport", "Mindkét anomerikus hidroxilcsoportja lekötött", "Tömény oldatban nem oldódik", "A fruktóz rész mindig ketóz marad"],
      correct: 1,
      explain: "Az α(1↔2)β-kötés mindkét anomerikus OH-t leköti, így nem keletkezhet szabad aldehides forma.",
      retry: "A döntés kulcsa: szabad anomerikus OH van-e a második egységen?"
    },
    {
      id: "szc-p3", type: "numeric",
      q: "Hány mol glükóz keletkezik 68,4 g szacharóz teljes hidrolízisekor? (M(szacharóz) = 342 g/mol)",
      answer: 0.200, unit: "mol", tolerance: 0.002,
      steps: [
        "Adatok: m = 68,4 g; M = 342 g/mol; a reakció: C₁₂H₂₂O₁₁ + H₂O → glükóz + fruktóz.",
        "Összefüggés: n = m / M, majd mólarány 1:1 a glükózra.",
        "Behelyettesítés: n(szacharóz) = 68,4 g / 342 g/mol = 0,200 mol.",
        "Mértékegység: g / (g/mol) = mol.",
        "Kerekítés és értelmezés: 0,200 mol glükóz keletkezik (és 0,200 mol fruktóz)."
      ],
      explain: "Egy mol szacharóz egy mol glükózt és egy mol fruktózt ad.",
      retry: "Először az anyagmennyiséget számold ki, csak utána alkalmazd a mólarányt."
    },
    {
      id: "szc-p4", type: "numeric",
      q: "Mekkora a moláris tömege egy (C₆H₁₀O₅)ₙ polimernek, ha n = 250? (M(láncegység) = 162 g/mol)",
      answer: 40500, unit: "g/mol", tolerance: 100,
      steps: [
        "Adatok: n = 250; M(C₆H₁₀O₅) = 162 g/mol.",
        "Összefüggés: M(polimer) = n · M(láncegység).",
        "Behelyettesítés: M = 250 · 162 g/mol = 40 500 g/mol.",
        "Mértékegység: darabszám · g/mol = g/mol.",
        "Értelmezés: a polimer moláris tömege átlagos érték a különböző lánchosszúságok miatt."
      ],
      explain: "A láncegység tömege 162 g/mol, nem 180 g/mol, mert minden egységből egy víz távozott.",
      retry: "6·12 + 10·1 + 5·16 = 162 – ezt szorozd 250-zel."
    },
    {
      id: "szc-p5", type: "text",
      q: "Egy kémcsőben keményítőoldathoz jódoldatot adnak, majd a kék oldatot melegítik, végül visszahűtik. Írd le a megfigyelést és magyarázd meg!",
      answer: "Jód hozzáadásakor azonnal sötétkék szín jelenik meg, mert a jódionok (I₃⁻) az amilóz hélixébe épülnek be és komplexet képeznek. Melegítéskor a kék szín eltűnik: a hélix széttekeredik, a komplex felbomlik. Visszahűtve a hélix újra kialakul, és a kék szín visszatér. A folyamat fizikai, nem kémiai átalakulás.",
      keywords: ["kék", "amilóz", "hélix", "komplex", "melegítés", "hűtés"],
      accept: ["jód a hélixbe épül be", "I₃⁻ komplex", "hő hatására széttekeredik"],
      explain: "A jódpróba a keményítő amilóz-frakciójának hélixszerkezetét mutatja ki, nem az aldehidcsoportot.",
      retry: "Gondolj a hélixre: mi történik a térszerkezettel melegítéskor?"
    },
    {
      id: "szc-p6", type: "text",
      q: "Három ismeretlen mintáról (A: glükóz, B: szacharóz, C: keményítő) azt állítják, hogy mindegyik ad pozitív Fehling-próbát. Melyik állítás hamis, és hogyan különböztetnéd meg a három mintát?",
      answer: "A B (szacharóz) és a C (keményítő) esetében hamis az állítás. A szacharóznak mindkét anomerikus OH-ja lekötött, a poliszacharidnak pedig csak egy láncvége szabad (elhanyagolható), ezért nem redukálnak. Először jódpróbával azonosítjuk a C mintát (kék szín), majd a két maradék mintát Fehling-próbával: az A (glükóz) vörös Cu₂O-csapadékot ad, a B (szacharóz) nem. Szacharóz hidrolízise után a B is pozitív lesz.",
      keywords: ["szacharóz", "keményítő", "anomerikus", "jódpróba", "Cu₂O"],
      accept: ["keményítő és szacharóz nem redukál", "hidrolízis után szacharóz redukál"],
      explain: "A kimutatások kombinálása: a jód a keményítőt, a Fehling a szabad aldehides formát jelzi.",
      retry: "Melyiknek nincs szabad anomerikus hidroxilcsoportja?"
    },
    {
      id: "szc-p7", type: "mcq",
      q: "Melyik poliszacharidban található β-1,4-glikozidos kötés?",
      options: ["Keményítő", "Glikogén", "Cellulóz", "Amilopektin"],
      correct: 2,
      explain: "A cellulóz glükóz-egységei β-1,4-kötéssel kapcsolódnak; a másik három α-kötésű.",
      retry: "A cellulóz lánca kiterjedt, hidrogénkötésekkel ragad össze – ez melyik kötésirányra utal?"
    },
    {
      id: "szc-p8", type: "numeric",
      q: "0,0100 mol glükóz felesleges Fehling-oldattal reagálva hány gramm Cu₂O-t képez? (M(Cu₂O) = 143,0 g/mol)",
      answer: 1.43, unit: "g", tolerance: 0.02,
      steps: [
        "Adatok: n(glükóz) = 0,0100 mol; M(Cu₂O) = 143,0 g/mol.",
        "Összefüggés: R–CHO + 2 Cu(OH)₂ → R–COOH + Cu₂O + 2 H₂O, tehát 1:1 mólarány.",
        "Behelyettesítés: n(Cu₂O) = 0,0100 mol; m = n · M = 0,0100 · 143,0 g.",
        "Mértékegység: mol · g/mol = g.",
        "Eredmény: 1,43 g vörös csapadék."
      ],
      explain: "Egy mol aldehid egy mol réz(I)-oxidot képez, mert két Cu²⁺ egy Cu₂O-egységet ad.",
      retry: "Figyeld: 2 Cu(OH)₂ → 1 Cu₂O, tehát a glükóz és a csapadék aránya 1:1."
    },
    {
      id: "szc-p9", type: "text",
      q: "Egy 1000 egységből álló keményítőmolekulát teljesen hidrolizálunk. Számítsd ki a keletkező glükóz tömegét és a fogyott víz mennyiségét! (M(láncegység) = 162 g/mol)",
      answer: "Egy mol polimer 1000 mol láncegységet tartalmaz. A hidrolízis: (C₆H₁₀O₅)₁₀₀₀ + 1000 H₂O → 1000 C₆H₁₂O₆. 1 mol polimer tömege 1000·162 = 162 000 g, a fogyott víz 1000·18 = 18 000 g (18,0 kg), a keletkező glükóz 1000·180 = 180 000 g (180 kg). Ellenőrzés: 162 + 18 = 180 kg, a tömegmegmaradás teljesül.",
      keywords: ["1000 mol", "162", "180", "18", "víz", "tömegmegmaradás"],
      accept: ["180 kg glükóz", "18 kg víz"],
      explain: "A láncegység tömege 162 g/mol, a hidrolízis minden egységhez egy vizet ad hozzá.",
      retry: "Minden (C₆H₁₀O₅)-egységhez egy H₂O kell a C₆H₁₂O₆-hoz."
    },
    {
      id: "szc-p10", type: "text",
      q: "Összetett feladat: 34,2 g szacharózt teljesen hidrolizálunk, majd a keletkező glükózt élesztővel etanolná és szén-dioxiddá erjesztjük. Mennyi CO₂ keletkezik 25 °C-on, 101 kPa-on? (M(szacharóz) = 342 g/mol, Vₘ = 24,5 dm³/mol)",
      answer: "A hidrolízis: 34,2 g / 342 g/mol = 0,100 mol szacharóz → 0,100 mol glükóz + 0,100 mol fruktóz. Az erjedés: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂, tehát 1 mol glükóz 2 mol CO₂-t ad: n(CO₂) = 0,200 mol. Térfogat: V = n · Vₘ = 0,200 mol · 24,5 dm³/mol = 4,90 dm³. (Ha a fruktózt is megerjesztjük, összesen 0,400 mol, azaz 9,80 dm³ CO₂ keletkezik.)",
      keywords: ["0,100 mol", "2 CO₂", "0,200 mol", "4,90 dm³", "24,5", "hidrolízis"],
      accept: ["4,9 dm³", "9,8 dm³ ha mindkét cukor erjed"],
      explain: "A feladat összekapcsolja a diszacharid-hidrolízist, az anyagmennyiséget és a gázok moláris térfogatát.",
      retry: "Lépésről lépésre: szacharóz → glükóz (1:1) → CO₂ (1:2) → V = n·24,5."
    }
  ],
  pretest: [
    {
      id: "szc-d1", type: "mcq",
      q: "Melyik vegyület monoszacharid?",
      options: ["Szacharóz", "Glükóz", "Keményítő", "Cellulóz"],
      correct: 1,
      explain: "A glükóz C₆H₁₂O₆ nem bontható tovább egyszerűbb cukorra; a többi di- vagy poliszacharid.",
      retry: "Melyik összegképlet felel meg a CnH2nOn összegképletnek?"
    },
    {
      id: "szc-d2", type: "mcq",
      q: "Mit jelent a glükóz D-konfigurációja?",
      options: ["Jobbra forgatja a fényt", "A legutolsó királis szén OH-ja jobbra van", "A glikozidos OH az α-helyzetben van", "Hat szénatomja van"],
      correct: 1,
      explain: "A D/L-jelölés Fischer-vetületben az utolsó királis szénatom OH-helyzetére utal.",
      retry: "Ne a forgatásra gondolj, hanem a Fischer-féle képletre."
    },
    {
      id: "szc-d3", type: "numeric",
      q: "Hány mol víz szükséges 1 mol szacharóz hidrolíziséhez?",
      answer: 1, unit: "mol", tolerance: 0.01,
      steps: ["A hidrolízis egyenlete: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆.", "Egy mol szacharózhoz egy mol víz kell."],
      explain: "Egy glikozidos kötés felbontása egy vízmolekulát fogyaszt.",
      retry: "Hány glikozidos kötést kell felbontani?"
    },
    {
      id: "szc-d4", type: "mcq",
      q: "Melyik próbával mutatható ki a keményítő?",
      options: ["Fehling-próba", "Ezüsttükör-próba", "Jódpróba", "Biuret-próba"],
      correct: 2,
      explain: "A jódionok az amilóz hélixébe épülnek be, és kék komplexet képeznek.",
      retry: "Melyik próba nem az aldehidcsoporton alapul?"
    },
    {
      id: "szc-d5", type: "mcq",
      q: "Miért nem emészthető a cellulóz az emberben?",
      options: ["Nincs benne glükóz", "A β-1,4-kötést bontó enzim hiányzik", "Oldhatatlan, ezért a gyomor nem éri el", "Mérgező"],
      correct: 1,
      explain: "Az emberi enzimek az α-glikozidos kötéseket bontják; a β-1,4-kötéshez celluláz kellene.",
      retry: "Miben különbözik a cellulóz a keményítőtől kötéstípusban?"
    }
  ],
  recall: [
    { id: "szc-r1", lessonId: "szenhidratok-l1", q: "Mi a monoszacharidok összegképlete?", a: "CnH2nOn (3 < n < 7)", accept: ["CnH2nOn", "C_n H_2n O_n", "CₙH₂ₙOₙ"] },
    { id: "szc-r2", lessonId: "szenhidratok-l1", q: "Hány királis szénatom van nyílt láncú glükózban?", a: "4", accept: ["4", "négy"] },
    { id: "szc-r3", lessonId: "szenhidratok-l1", q: "Mi történik a fruktózzal lúgos oldatban?", a: "Aldózokká izomerizálódik (glükóz, mannóz)", accept: ["átizomerizálódik", "glükózzá alakul", "Lobry–de Bruyn"] },
    { id: "szc-r4", lessonId: "szenhidratok-l2", q: "Melyik diszacharid nem redukál?", a: "Szacharóz", accept: ["szacharóz", "répacukor", "nádcukor"] },
    { id: "szc-r5", lessonId: "szenhidratok-l2", q: "Mi keletkezik szacharóz hidrolízisekor?", a: "Glükóz és fruktóz", accept: ["glükóz + fruktóz", "invertcukor", "C6H12O6 + C6H12O6"] },
    { id: "szc-r6", lessonId: "szenhidratok-l3", q: "Mi a poliszacharidok általános képlete?", a: "(C6H10O5)n", accept: ["(C6H10O5)n", "(C₆H₁₀O₅)ₙ", "(C 6 H 10 O 5) n"] },
    { id: "szc-r7", lessonId: "szenhidratok-l3", q: "Milyen kötésű a cellulóz?", a: "β-1,4-glikozidos", accept: ["β-1,4", "béta-1,4", "β(1→4)"] },
    { id: "szc-r8", lessonId: "szenhidratok-l4", q: "Milyen színű csapadékot ad a glükóz Fehling-oldattal?", a: "Téglavörös Cu2O", accept: ["vörös", "téglavörös", "Cu2O", "Cu₂O", "réz(I)-oxid"] }
  ]
};
