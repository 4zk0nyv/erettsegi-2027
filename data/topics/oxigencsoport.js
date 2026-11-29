/* Források: helyi forrás (2.0: nem mellékelt) (2.4 Oxigéncsoport);
   helyi forrás (2.0: nem mellékelt); emelt_erettsegi_alapegyenletek.pdf;
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0-ban nem mellékelt);
   helyi forrás (2.0: nem mellékelt) */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["oxigencsoport"] = {
  intro: "<p>Az oxigéncsoport az égés, a légzés, a rozsdásodás és a kénsavgyártás témaköre. Emelt szinten nem elég a reakcióegyenleteket tudni: a szerkezetből kell levezetni a tulajdonságot, a redoxi számokból az oxidáló vagy redukáló szerepet, a termodinamikából és a kémiából pedig az ipari körülményeket. Az itt megszerzett redoxi- és egyenletszemléletet a <a href=\"#/tananyag/nitrogen-csoport\">nitrogéncsoportban</a> és a <a href=\"#/tananyag/szen-csoport\">széncsoportban</a> is használod.</p>",
  meta: {
    level: "emelt",
    estimatedMinutes: 170,
    objectives: [
      "Az oxigén, az ózon és a hidrogén-peroxid szerkezetéből levezetni a tulajdonságaikat és reakcióikat.",
      "Redoxi számokkal eldönteni, hogy egy vegyület oxidáló, redukáló vagy mindkettő.",
      "Elmagyarázni a kén allotrópjainak szerkezeti okát és a H₂S, SO₂, SO₃, H₂SO₄ reakcióit.",
      "Számításokat végezni gáztérfogatra, hozamra és csapadék tömegére helyes mértékegységekkel.",
      "Környezeti folyamatokat (savas eső, ózonréteg) kémiai egyenletekkel leírni."
    ],
    prerequisites: [
      { id: "atomszerkezet", title: "Atomszerkezet", why: "A vegyértékelektronok és az oxidációs szám értelmezése." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A kovalens kötés, a rácstípusok és a hidrogénkötés." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A tömeg–anyagmennyiség–részecskeszám átváltás." },
      { id: "egyenletekkel", title: "Számítások egyenletekkel", why: "A sztöchiometria, a korlátos reagens és a hozam." },
      { id: "egyensuly", title: "Kémiai egyensúly", why: "A kontakteljárás és a SO₂ oxidációjának egyensúlyi kérdései." }
    ],
    overview: [
      "Az O₂ és O₃ allotrópia, az égés és az oxidok rácstípusa.",
      "A H₂O2 különleges redoxi helyzete: oxidációs száma −1.",
      "A kén molekulaszerkezete, allotróp módosulatai és a H₂S.",
      "A SO₂ redukáló hatása, a SO₃ és a kontakteljárás lépései.",
      "A kénsav két arca: híg sav vs. tömény oxidálószer és vízelvonó.",
      "Szulfátok, szulfitok kimutatása és környezeti hatások."
    ],
    route: [
      "1. Oxigén és ózon – szerkezet, égés, előállítás",
      "2. Hidrogén-peroxid – oxidáló, redukáló, diszproporció",
      "3. Kén és kén-hidrogén – allotrópia és szulfidok",
      "4. Kén-oxidok, kénessav és a kontakteljárás",
      "5. Kénsav, szulfátok, kimutatás és környezet"
    ],
    sources: [
      { label: "Hivatalos követelmény, 2.4", path: "helyi forrás (2.0: nem mellékelt)", covers: "Teljes témakör: 2.4.1 Oxigén, 2.4.2 Oxigénvegyületek, 2.4.3 Kén, 2.4.4 A kén vegyületei." },
      { label: "Hivatalos követelmény (PDF), 2.4", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vizsgaszint-ellenőrzés: középszintű kulcsfogalmak és emelt többlet." },
      { label: "Szervetlen kémia 11", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oxigénvegyületek, kénvegyületek, kénsavgyártás." },
      { label: "Emelt érettségi alapegyenletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Redoxi egyenletek és alapreakciók." },
      { label: "Oxigéncsoport – Palla Tamás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oxigén, ózon, H₂O₂, kén és vegyületei." },
      { label: "Jegyzetlap – oxigencsoport", path: "helyi forrás (2.0: nem mellékelt)", covers: "Összefoglaló táblázatok, reakcióegyenletek." },
      { label: "Szóbeli tételek, nemfémek 25–36", path: "", covers: "Oxigén és kén témájú szóbeli tételek." },
      { label: "Szóbeli tételek, nemfémek 37–48", path: "", covers: "Kénvegyületek, kénsav, környezeti kérdések." },
      { label: "Kísérletek emelt érettségihez", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kísérleti megfigyelések és értelmezések." }
    ]
  },
  sections: [
    {
      id: "oxigencsoport-l1",
      title: "Oxigén és ózon: szerkezet, égés, előállítás",
      minutes: 28,
      objectives: [
        "Az oxigénmolekula szerkezetéből magyarázni a fizikai és kémiai tulajdonságokat.",
        "Felírni az égés és az oxidképződés reakcióit, és felismerni a rácstípust.",
        "Megkülönböztetni az O₂-t és az O₃-at, és leírni az ózonréteg szerepét."
      ],
      prerequisites: ["atomszerkezet – vegyértékelektronok", "kémiai kötések – kovalens kötés és rácstípusok"],
      html: `
        <p>Az oxigén a 16. csoport (VI. főcsoport) első eleme. Atomban <b>[He] 2s² 2p⁴</b>, tehát hat vegyértékelektronja van, amiből kettő párosítatlan. A két párosítatlan elektron miatt két kovalens kötést létesít: az <b>O₂</b> molekulában kettős kötés található (<span class="formula">O=O</span>). A molekula apoláris, ezért <b>molekuláris rácsot</b> alkot; emiatt alacsony az olvadáspontja (kb. −219 °C) és a forráspontja (kb. −183 °C).</p>
        <div class="callout"><b>Emelt szinten túl:</b> a legegyszerűbb Lewis-kép (O=O) nem magyarázza meg, hogy az oxigén <i>paramágneses</i>, azaz mágneses térbe vonzódik. A molekulapálya-elmélet szerint a két legmagasabb energiájú pályán egy-egy páratlan elektron van. Ezt a hivatalos követelmény nem kéri számon, de a szerkezet–tulajdonság kapcsolat szép példája.</div>
        <h4>Tulajdonságok és az égés</h4>
        <p>Az oxigén színtelen, szagtalan gáz, sűrűsége kissé nagyobb a levegőénél (M = 32 g/mol a levegő kb. 29 g/moljával szemben). Vízben csak keveset oldódik, mert apoláris molekulái nem képesek hidrogénkötést létesíteni a vízzel — ez mégis elég ahhoz, hogy a vízi élőlények lélegezzenek.</p>
        <p>Az égés <b>exoterm redoxireakció</b>, amelyben az oxigén az <b>oxidálószer</b>: oxidációs száma 0-ról −2-re csökken. <span class="badge badge-brand">EMELT</span> Az oxidációs szám segítségével rögtön ellenőrizhető, melyik reagens oxidálódik:</p>
        <div class="formula-block">
          2 Mg + O₂ → 2 MgO &nbsp;&nbsp; (Mg: 0 → +2)<br>
          C + O₂ → CO₂ &nbsp;&nbsp; (C: 0 → +4)<br>
          2 H₂ + O₂ → 2 H₂O &nbsp;&nbsp; (H: 0 → +1)<br>
          4 Fe + 3 O₂ → 2 Fe₂O₃ &nbsp;&nbsp; (Fe: 0 → +3)<br>
          S + O₂ → SO₂ &nbsp;&nbsp; (S: 0 → +4)<br>
          CH₄ + 2 O₂ → CO₂ + 2 H₂O
        </div>
        <p><b>Oxidnak</b> nevezzük az oxigén és egy másik elem kétélemű vegyületét. Többségében az oxigén oxidációs száma −2; a peroxidokban (pl. H₂O₂, lásd a következő leckét) −1, az OF₂-ben +2. Rácstípus szerint csoportosíthatók: <b>ionos</b> oxidok (MgO, CaO, Na₂O — ionrács, magas olvadáspont), <b>atomrácsos</b> oxid (SiO₂ — rendkívül kemény, magas olvadáspontú) és <b>molekuláris</b> oxidok (CO₂, SO₂, P₄O₁₀, H₂O — alacsony olvadáspont). A rácstípus tehát közvetlenül meghatározza az olvadáspontot és a vezetőképességet.</p>
        <div class="step-list">
          <div><b>1.</b> Az O atom 6 vegyértékelektronja közül 2 párosítatlan → kötések száma.</div>
          <div><b>2.</b> A kettős kötés erős, ezért az O₂ szobahőmérsékleten stabil, mégis reakciókészes.</div>
          <div><b>3.</b> Apoláris molekula → molekuláris rács → alacsony forráspont.</div>
          <div><b>4.</b> Oxidálószer: az O oxidációs száma 0 → −2, a másik elemé nő.</div>
        </div>
        <h4>Előállítás</h4>
        <ul>
          <li><b>Laborban:</b> kálium-klorát termikus bontása MnO₂ katalizátorral: <span class="formula">2 KClO₃ → 2 KCl + 3 O₂↑</span>; vagy kálium-permanganát hevítése: <span class="formula">2 KMnO₄ → K₂MnO₄ + MnO₂ + O₂↑</span>. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény külön kiemeli a <b>termikus bontással</b> történő előállítást.</li>
          <li><b>Iparban:</b> a levegő cseppfolyósítása és frakcionált desztillációja: a nitrogén (−196 °C) előbb forr el, mint az oxigén (−183 °C).</li>
          <li><b>A természetben:</b> fotoszintézis: <span class="formula">6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂</span>.</li>
        </ul>
        <h4>Kidolgozott példa – oxigén térfogata klorátból</h4>
        <p>Mennyi oxigén keletkezik 24,5 g KClO₃ teljes bomlásakor 25 °C-on, 101 kPa nyomáson?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(KClO₃) = 24,5 g; M(KClO₃) = 39,1 + 35,5 + 3·16 = 122,6 g/mol; V<sub>m</sub> = 24,5 dm³/mol.</div>
          <div><b>Összefüggés:</b> n = m/M; a rendezett egyenlet szerint 2 mol KClO₃ → 3 mol O₂.</div>
          <div><b>Behelyettesítés:</b> n(KClO₃) = 24,5 / 122,6 = 0,200 mol; n(O₂) = 0,200 · 3/2 = 0,300 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> g ÷ (g/mol) = mol; mol · (dm³/mol) = dm³.</div>
          <div><b>Számítás és kerekítés:</b> V(O₂) = 0,300 · 24,5 = 7,35 dm³ ≈ <b>7,4 dm³</b>.</div>
          <div><b>Értelmezés:</b> a gáztérfogat azonos körülmények között közvetlenül mérhető; a katalizátor csak a sebességet növeli, a hozamot nem.</div>
        </div>
        <h4>Ózon, az oxigén másik allotrópja</h4>
        <p>Az <b>allotrópia</b> azt jelenti, hogy ugyanaz az elem több különböző szerkezetű módosulatban fordul elő. Az ózon molekulája, O₃, <b>V-alakú</b> (kötésszög kb. 117°), két azonos kötéshosszal; a kötések delokalizáltak. Erősen poláris, halványkék színű, szúrós szagú, mérgező gáz, és sokkal erősebb oxidálószer, mint az O₂: <span class="formula">O₃ + 2 KI + H₂O → I₂ + 2 KOH + O₂</span>.</p>
        <p>Keletkezése: <span class="formula">3 O₂ ⇌ 2 O₃</span> (UV-sugárzás, villámok hatására), illetve <span class="formula">O₂ + O → O₃</span>. A <b>sztratoszférában</b> (kb. 15–35 km) az ózon elnyeli az UV-B sugarakat: <span class="formula">O₃ + UV → O₂ + O</span>, majd <span class="formula">O + O₂ → O₃</span> — ez a dinamikus egyensúly védi a földi életet. <span class="badge badge-brand">EMELT</span> A freonokból felszabaduló Cl radikális katalitikusan bontja az ózont: <span class="formula">Cl + O₃ → ClO + O₂</span>, <span class="formula">ClO + O → Cl + O₂</span> — egy Cl atom több ezer O₃ molekulát képes megsemmisíteni. A <b>troposzférában</b> viszont az ózon káros: a NO₂ fotolízise és a szmogreakciók hozzák létre.</p>
        <div class="callout"><b>Gyakori hiba:</b> „Az ózonrétegben az ózon hasznos, a talajközelben pedig árt” — ez igaz, de a különbség <i>nem</i> a molekulában, hanem a <i>helyben és koncentrációban</i> van. Ugyanaz az O₃ molekula.</div>
        <p>A csoport további elemei: Se és Te. Müller Ferenc 1782-ben felfedezte a <b>tellúrt</b> — ezt a hivatalos követelmény (2.4) név szerint is megemlíti.</p>
        <p>Forrás: <a href="#/tananyag/kemiai-kotesek">kémiai kötések</a>, <a href="#/tananyag/gazok">gázok</a>.</p>
      `,
      commonMistakes: [
        { mistake: "Az O₂-t ionrácsnak tartják, mert „oxigén ionokat tartalmaz”.", why: "Az O₂ molekuláris rácsú, apoláris molekulákból áll; csak az oxidok lehetnek ionrácsosak." },
        { mistake: "Az égést mindig O₂ + fém reakciónak írják le.", why: "Az égés exoterm oxidáció, amelyben az oxigén oxidálószer; a partnerek lehetnek fémek, nemfémek és szerves vegyületek is." },
        { mistake: "Azt állítják, hogy a katalizátor növeli az oxigén hozamát.", why: "A MnO₂ csak csökkenti az aktiválási energiát; a keletkező O₂ mennyiségét a kiinduló anyag és az egyenlet aránya szabja meg." }
      ],
      summary: [
        "Az oxigén atomjának 6 vegyértékelektronja van; az O₂ kettős kötésű, apoláris molekula.",
        "Az égésben az oxigén oxidálószer: oxidációs száma 0 → −2.",
        "Az oxidok rácstípusa meghatározza az olvadáspontot és a vezetőképességet.",
        "Az O₃ V-alakú, erős oxidálószer; előnyös a sztratoszférában, káros a talajközelben.",
        "O₂ laborban termikus bontással, iparban levegő frakcionálásával állítható elő."
      ],
      selfCheck: [
        "Miért oldódik az O₂ rosszul a vízben?",
        "Melyik oxidációs számváltozás jellemzi az oxigént az égés során?",
        "Milyen rácstípusa van a MgO-nak és a CO₂-nek?",
        "Miért bomlik le az ózon a freonok hatására?"
      ],
      sources: [
        { label: "Követelmény 2.4.1", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oxigén szerkezete, tulajdonságai, előállítása, ózonréteg, Müller Ferenc." },
        { label: "Oxigéncsoport – Palla Tamás", path: "helyi forrás (2.0: nem mellékelt)", covers: "O₂ és O₃ szerkezete, égési reakciók." }
      ]
    },
    {
      id: "oxigencsoport-l2",
      title: "Hidrogén-peroxid: oxidáló, redukáló és diszproporció",
      minutes: 26,
      objectives: [
        "A H₂O₂ szerkezetéből és az oxigén −1-es oxidációs számából levezetni a kettős redoxi hatást.",
        "Felírni és értelmezni a diszproporció egyenletét.",
        "Kiszámolni a bomlás során keletkező gáz térfogatát."
      ],
      prerequisites: ["oxigencsoport-l1 – oxidációs szám és égés", "anyagmennyiség, gáztörvények"],
      html: `
        <p>A <b>dihidrogén-peroxid</b> (H₂O₂) molekulája nem sík: a két H−O kötés egy nyitott könyv két lapjánál hasonló szöget zár be. Erősen poláris, és az O−H csoportok miatt <b>hidrogénkötéseket</b> létesít a vízzel, ezért a vízzel korlátlanul elegyedik. Halvány kék, viszkózus folyadék; a háztartásban 3%-os oldatban fertőtlenítőszer.</p>
        <div class="callout"><b>A lényeg:</b> a peroxidokban az oxigén oxidációs száma <b>−1</b>, ami a −2 (oxid, víz) és a 0 (O₂) között van. Ezért a H₂O₂ <i>egyaránt lehet oxidálószer és redukálószer</i> — a másik reagens erősségétől függően.</div>
        <h4>1. Oxidáló hatás (O: −1 → −2)</h4>
        <div class="formula-block">
          H₂O₂ + 2 H⁺ + 2 e⁻ → 2 H₂O<br>
          H₂O₂ + 2 KI + H₂SO₄ → I₂↓ + K₂SO₄ + 2 H₂O<br>
          PbS + 4 H₂O₂ → PbSO₄ + 4 H₂O
        </div>
        <p>Az első reakcióban felszabaduló jód keményítővel <b>kék</b> színt ad — ez a hidrogén-peroxid kimutatása. A fekete ólom(II)-szulfid fehér ólom-szulfáttá alakul: a kép festésénél hasznos.</p>
        <h4>2. Redukáló hatás (O: −1 → 0)</h4>
        <div class="formula-block">
          H₂O₂ → O₂↑ + 2 H⁺ + 2 e⁻<br>
          2 KMnO₄ + 5 H₂O₂ + 3 H₂SO₄ → K₂SO₄ + 2 MnSO₄ + 8 H₂O + 5 O₂↑<br>
          Cl₂ + H₂O₂ → 2 HCl + O₂↑
        </div>
        <p>A lila kálium-permanganát oldat színtelenedik, miközben oxigén szabadul fel: a H₂O₂ itt a <b>redukálószer</b>. <span class="badge badge-brand">EMELT</span> Ugyanaz az anyag tehát a reakciópartner redoxi erősségétől függően változtat szerepet — ezt a hivatalos követelmény „redoxi sajátságok” címszó alatt kéri.</p>
        <h4>3. Diszproporció – önmaga oxidálódik és redukálódik</h4>
        <div class="formula-block">2 H₂O₂ → 2 H₂O + O₂↑ &nbsp;&nbsp; (O: −1 → −2 és −1 → 0)</div>
        <p>A reakció lassú, de <b>MnO₂, hő, fény és nehézfém-ionok katalizálják</b>. Ezért a tömény oldatot barna üvegben, hűvös helyen, stabilizátorral tárolják. <span class="badge badge-brand">EMELT</span> A jelenség neve <b>diszproporció</b> (önoxidáció–önredukció); ellentéte a szimpropció, amikor két különböző oxidációs számú atom egy köztes számba kerül.</p>
        <div class="step-list">
          <div><b>1.</b> Határozd meg a központi atom oxidációs számát (itt O: −1).</div>
          <div><b>2.</b> Hasonlítsd a lehetséges termékekhez (H₂O: −2, O₂: 0).</div>
          <div><b>3.</b> Ha mindkét irány elképzelhető, diszproporcióról van szó.</div>
          <div><b>4.</b> Az elektronmérleggel rendezd az egyenletet: 2 molekula H₂O₂ adja 1 molekula O₂-t.</div>
        </div>
        <h4>Kidolgozott példa – gáztérfogat</h4>
        <p>17,0 g hidrogén-peroxid teljesen elbomlik. Mennyi oxigén keletkezik 25 °C-on és 101 kPa-on?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(H₂O₂) = 17,0 g; M(H₂O₂) = 2·1 + 2·16 = 34,0 g/mol; V<sub>m</sub> = 24,5 dm³/mol.</div>
          <div><b>Összefüggés:</b> rendezett egyenlet: 2 H₂O₂ → 2 H₂O + O₂, tehát n(O₂) = n(H₂O₂)/2.</div>
          <div><b>Rendezés és behelyettesítés:</b> n(H₂O₂) = 17,0 g / 34,0 g/mol = 0,500 mol; n(O₂) = 0,500/2 = 0,250 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> g/(g/mol) = mol; mol · dm³/mol = dm³.</div>
          <div><b>Számítás, kerekítés:</b> V = 0,250 · 24,5 = 6,125 dm³ ≈ <b>6,1 dm³</b>.</div>
          <div><b>Értelmezés:</b> a keletkező gáz térfogata a katalizátortól független; a katalizátor csak azt befolyásolja, milyen gyorsan éri el a rendszer ezt az értéket.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a 2 : 2 : 1 arányt 2 : 1 : 2-nek írják, vagy a 0,250 mol O₂ helyett 0,500 molt használnak. Mindig a <i>rendezett</i> egyenletből olvasd ki a mólarányt.</div>
        <p>Felhasználás: sebfertőtlenítés, hajszőkítés, textil- és papírfehérítés, ivóvíz kezelése. A tömény (30%-nál erősebb) oldat <b>maró és robbanásveszélyes</b> — otthon tilos vele dolgozni.</p>
        <p>Kapcsolódás: <a href="#/tananyag/kemiai-valtozasok">redoxireakciók</a>, <a href="#/tananyag/egyenletekkel">sztöchiometria</a>.</p>
      `,
      commonMistakes: [
        { mistake: "A H₂O₂-ben az oxigén oxidációs számát −2-nek írják.", why: "A peroxidtulajdonság miatt −1; ez a kettős redoxi hatás oka." },
        { mistake: "A diszproporciót úgy értelmezik, hogy két külön anyag reagál egymással.", why: "Egyetlen vegyületben lévő azonos atom oxidálódik és redukálódik egyszerre." },
        { mistake: "A MnO₂-t reagensnek tekintik, és hozzáadják a gáz mennyiségéhez.", why: "A MnO₂ katalizátor, nem fogy el, nem jelenik meg a mólarányban." }
      ],
      summary: [
        "A H₂O₂ poláris, hidrogénkötéseket képez, ezért korlátlanul oldódik vízben.",
        "Az oxigén oxidációs száma −1, ezért a vegyület oxidáló és redukáló is.",
        "Oxidáló hatására I₂ szabadul fel; redukáló hatására KMnO₄ színtelenedik.",
        "Diszproporció: 2 H₂O₂ → 2 H₂O + O₂, katalizálva MnO₂-vel.",
        "17 g H₂O₂ bomlásából 0,25 mol, azaz 25 °C-on 6,1 dm³ O₂ keletkezik."
      ],
      selfCheck: [
        "Miért lehet a H₂O₂ egyszerre oxidáló és redukáló?",
        "Melyik termékben lesz az oxigén oxidációs száma −2, és melyikben 0?",
        "Hány mol O₂ keletkezik 1 mol H₂O₂ bomlásakor?",
        "Miért kell a H₂O₂ oldatot barna üvegben tárolni?"
      ],
      sources: [
        { label: "Követelmény 2.4.2.1", path: "helyi forrás (2.0: nem mellékelt)", covers: "Dihidrogén-peroxid szerkezete, redoxi sajátságai, bomlása, felhasználása." },
        { label: "Szervetlen kémia 11", path: "helyi forrás (2.0: nem mellékelt)", covers: "Peroxidok, redoxi egyenletek." }
      ]
    },
    {
      id: "oxigencsoport-l3",
      title: "Kén és kén-hidrogén: allotrópia, szulfidok",
      minutes: 25,
      objectives: [
        "Felismerni a kén allotróp módosulatait és a melegítés szerkezeti változásait.",
        "Leírni a H₂S szerkezetét, mérgező hatását és reakcióit.",
        "Kimutatni a szulfidokat és felírni a csapadékképződés egyenleteit."
      ],
      prerequisites: ["oxigencsoport-l1 – oxidációs szám", "kémiai kötések – molekuláris rács"],
      html: `
        <p>A kén atomja <b>[Ne] 3s² 3p⁴</b>, szintén hat vegyértékelektronnal. Két párosítatlan elektronja révén két kovalens kötést létesít, de a kén képes <b>több kötést</b> is kialakítani (pl. SO₂-ben, SO₃-ban, H₂SO₄-ben), mert a 3d pályák is rendelkezésre állnak. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény kifejezetten kéri a kénnél előforduló <b>allotrópiát</b>.</p>
        <h4>A kén módosulatai</h4>
        <div class="step-list">
          <div><b>1.</b> Szobahőmérsékleten a stabil forma az <b>α-kén</b> (rombos): S<sub>8</sub> gyűrűk molekuláris rácsban, sárga, szagtalan, vízben oldhatatlan.</div>
          <div><b>2.</b> 95,5 °C felett a <b>β-kén</b> (monoklin) stabil — más a kristályszerkezet, de szintén S<sub>8</sub> gyűrűkből áll.</div>
          <div><b>3.</b> Olvadáskor (kb. 119 °C) a gyűrűk szétnyílnak; 160 °C felett hosszú láncokká törnek össze, ezért az olvadék <b>viszkozitása megnő</b> (kb. 190 °C-ig).</div>
          <div><b>4.</b> Hirtelen lehűtve <b>amorf (plasztikus) kén</b> keletkezik, amely lassan visszakristályosodik.</div>
        </div>
        <p>A szerkezet és a tulajdonság itt is összekapcsolódik: a diszkrét S<sub>8</sub> gyűrűk miatt molekuláris rács, alacsony olvadáspont, szerves oldószerekben (pl. toluol; a mérgező CS₂ <b>csak bemutatóban</b>) való oldhatóság. A kén reakciói:</p>
        <div class="formula-block">
          S + O₂ → SO₂<br>
          S + Zn → ZnS &nbsp;&nbsp; S + Fe → FeS<br>
          H₂ + S → H₂S
        </div>
        <p>Előfordulása: vulkáni területeken elemi kénként,-valamint piritben (FeS₂), galenában (PbS), cinkblendében (ZnS). Felhasználása: kénsavgyártás, gumivulkanizálás, növényvédő szerek, kenőanyagok.</p>
        <h4>Dihidrogén-szulfid (H₂S), más néven kén-hidrogén</h4>
        <p>A H₂S molekulája <b>V-alakú</b> (kb. 92°-os kötésszöggel), poláris, de a H−S kötés kevésbé poláris mint az O−H, ezért <b>nincs erős hidrogénkötés</b> — emiatt sokkal kevésbé oldódik vízben, mint a H₂O. Színtelen, rothadt tojás szagú, levegőnél nehezebb (M = 34 g/mol) gáz. <b>Rendkívül mérgező</b>: a sejtlégzés enzimeit bénítja, magas koncentrációban gyorsan eszméletvesztést okoz. Szag alapján <i>nem</i> szabad megítélni a veszélyt, mert a szaglást hamar kikapcsolja.</p>
        <div class="formula-block">
          H₂S ⇌ H⁺ + HS⁻ &nbsp; (gyenge sav)<br>
          2 H₂S + 3 O₂ → 2 SO₂ + 2 H₂O &nbsp; (tökéletes égés)<br>
          2 H₂S + O₂ → 2 S + 2 H₂O &nbsp; (nem tökéletes égés)<br>
          H₂S + SO₂ → 3 S↓ + 2 H₂O &nbsp; (Claus-eljárás)<br>
          Pb²⁺ + H₂S → PbS↓ + 2 H⁺ &nbsp; (fekete)<br>
          2 Ag⁺ + H₂S → Ag₂S↓ + 2 H⁺ &nbsp; (fekete)<br>
          Fe²⁺ + H₂S → FeS↓ + 2 H⁺ &nbsp; (fekete)
        </div>
        <p><span class="badge badge-brand">EMELT</span> A felszabaduló H⁺ miatt a szulfidcsapadék <b>savban oldódik</b> — ezt a hivatalos követelmény a Fe²⁺-, Pb²⁺- és Ag⁺-ionokkal való reakciók részeként kéri. A nehézfém-szulfidok színe és oldhatósága az analitikus csoportosítás alapja.</p>
        <h4>Kidolgozott példa – kén keletkezése</h4>
        <p>10,2 g H₂S és 6,4 g SO₂ reagál. Mennyi kén keletkezik?</p>
        <div class="step-list">
          <div><b>Adatok:</b> M(H₂S) = 34 g/mol; M(SO₂) = 64 g/mol; M(S) = 32 g/mol.</div>
          <div><b>Összefüggés:</b> H₂S + SO₂ → 3 S + 2 H₂O, tehát 1 : 1 : 3 az arány.</div>
          <div><b>Rendezés:</b> n(H₂S) = 10,2/34 = 0,300 mol; n(SO₂) = 6,4/64 = 0,100 mol.</div>
          <div><b>Behelyettesítés:</b> a SO₂ a korlátos reagens (0,100 mol SO₂-höz 0,100 mol H₂S kell, 0,300 mol áll rendelkezésre).</div>
          <div><b>Mértékegység:</b> n(S) = 3 · 0,100 mol = 0,300 mol; m(S) = 0,300 mol · 32 g/mol = 9,6 g.</div>
          <div><b>Értelmezés:</b> a feleslegben maradt 0,200 mol H₂S nem alakul át; a kapott kén sárga csapadék.</div>
        </div>
        <div class="callout"><b>Munkavédelem:</b> a H₂S és a SO₂ egyaránt mérgező gáz — csak elszívófülkében, tanári bemutatóban szabad velük dolgozni. Otthoni kísérlethez nem alkalmasak.</div>
        <p>Kapcsolódás: <a href="#/tananyag/egyenletekkel">korlátos reagens</a>.</p>
      `,
      commonMistakes: [
        { mistake: "A kén olvadék viszkozitásának növekedését a hőmérséklet csökkenésével magyarázzák.", why: "A viszkozitás a hosszú S-láncok kialakulása miatt nő a melegítés során, nem a hűlés miatt." },
        { mistake: "A H₂S-t erős savnak tartják, mert kénes szagú.", why: "A H₂S gyenge sav; a szag nem utal a saverősségre." },
        { mistake: "A H₂S + SO₂ reakcióban a H₂S-t tekintik korlátos reagensnek a nagyobb tömeg miatt.", why: "A mólszám dönt: 0,100 mol SO₂ és 0,300 mol H₂S esetén a SO₂ fogy el előbb." }
      ],
      summary: [
        "A kén stabil módosulata S₈ gyűrűkből álló molekuláris rács (α-, β-kén).",
        "Melegítéskor a gyűrűk láncokká törnek, az olvadék viszkózusabb lesz.",
        "A H₂S V-alakú, poláris, gyenge sav, rendkívül mérgező gáz.",
        "A H₂S redukáló hatású: SO₂-vel elemi ként ad (Claus-eljárás).",
        "Pb²⁺, Ag⁺, Fe²⁺ ionokkal fekete szulfidcsapadékot képez."
      ],
      selfCheck: [
        "Miért nő a kén olvadékának viszkozitása 160 °C felett?",
        "Miért oldódik a H₂S rosszabbul vízben, mint a H₂O?",
        "Melyik reakcióval lehet H₂S-ből elemi ként előállítani?",
        "Milyen színű a PbS csapadék?"
      ],
      sources: [
        { label: "Követelmény 2.4.3 és 2.4.4.1", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kén allotropiája, H₂S szerkezete, reakciói, mérgező hatása, szulfidok." },
        { label: "Szóbeli tételek, nemfémek 37–48", path: "", covers: "Kén és kén-hidrogén témájú tételek." }
      ]
    },
    {
      id: "oxigencsoport-l4",
      title: "Kén-dioxid, kén-trioxid, kénessav és a kontakteljárás",
      minutes: 28,
      objectives: [
        "A SO₂ és SO₃ szerkezetéből magyarázni a forráspontot és az oldhatóságot.",
        "Felismerni a SO₂ oxidáló és redukáló hatását.",
        "Leírni a kénsavgyártás lépéseit és az egyensúlyi körülményeket."
      ],
      prerequisites: ["oxigencsoport-l3 – H₂S és redoxi alapok", "egyensuly – Le Chatelier-elv", "kemiai-valtozasok – katalizátor"],
      html: `
        <p>A <b>kén-dioxid (SO₂)</b> molekulája V-alakú (kötésszög kb. 119°), mert a kénen két nemkötő elektronpár van. Erősen poláris, ezért vízben jól oldódik (kb. 40 térfogatnyi gáz egy térfogat vízben), és a <a href="#/tananyag/kemiai-kotesek">dipólus-dipólus kölcsönhatás</a> miatt forráspontja kb. −10 °C — szemben a közel azonos moláris tömegű, de apoláris CO₂ −78 °C-os szublimációs hőmérsékletével. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény kifejezetten kéri a forráspont és az oldhatóság anyagszerkezeti magyarázatát.</p>
        <h4>A SO₂ kettős redoxi szerepe</h4>
        <p>A kén oxidációs száma a SO₂-ben <b>+4</b>, ami a −2 és a +6 között van — ezért a SO₂ is lehet oxidálószer és redukálószer, de <b>túlnyomórészt redukáló</b>:</p>
        <div class="formula-block">
          SO₂ + 2 H₂S → 3 S↓ + 2 H₂O &nbsp; (SO₂ oxidálószer)<br>
          SO₂ + Cl₂ + 2 H₂O → H₂SO₄ + 2 HCl &nbsp; (SO₂ redukálószer)<br>
          5 SO₂ + 2 KMnO₄ + 2 H₂O → K₂SO₄ + 2 MnSO₄ + 2 H₂SO₄ &nbsp; (színtelenítés)<br>
          SO₂ + H₂O ⇌ H₂SO₃ &nbsp; (kénessav)<br>
          2 SO₂ + O₂ ⇌ 2 SO₃ &nbsp; (katalizátorral)
        </div>
        <p><span class="badge badge-brand">EMELT</span> A SO₂ további oxidációja <b>exoterm, reverzibilis és térfogatcsökkenéssel járó</b> reakció: az egyensúlyt a hivatalos követelmény szerint értelmezni kell. A <a href="#/tananyag/egyensuly">Le Chatelier-elv</a> alapján alacsony hőmérséklet és magas nyomás növelné a SO₃ hozamát, de a reakció sebessége miatt 400–450 °C-on, 1–2 bar nyomáson dolgoznak; a katalizátor <b>csak gyorsít</b>, az egyensályi hozamot nem változtatja meg.</p>
        <h4>Kénessav és szulfitok</h4>
        <p>A <b>kénessav</b> (H₂SO₃) csak vizes oldatban létezik, gyenge, kétértékű sav: két lépésben disszociál. Sói a <b>szulfitok</b> (SO₃²⁻) és a hidrogén-szulfitok (HSO₃⁻). Szervetlen savval érintkezve SO₂-t fejlesztenek:</p>
        <div class="formula-block">Na₂SO₃ + 2 HCl → 2 NaCl + SO₂↑ + H₂O</div>
        <p>Ez a reakció a szulfitok <b>kimutatása</b>: a szúrós szagú gáz (megfigyelése csak elszívófülkében!) és a belőle keletkező H₂SO₃ redukáló hatása alapján. A szulfitokat konzerválásra (szárított gyümölcs, bor) is használják.</p>
        <h4>Kén-trioxid (SO₃)</h4>
        <p>A SO₃ molekulája <b>sík trigonális</b> (120°-os kötésszögek), apoláris. Erősen vízelvonó, vízzel hevesen reagál: <span class="formula">SO₃ + H₂O → H₂SO₄</span>. Ipari körülmények között <b>nem közvetlenül vízben oldják</b>, mert a keletkező kénsav aeroszol nehezen kondenzálható; ehelyett 98%-os kénsavban abszorbálják: <span class="formula">SO₃ + H₂SO₄ → H₂S₂O₇</span> (óleum, piroszulfát), majd vízzel hígítják.</p>
        <h4>A kontakteljárás lépései</h4>
        <div class="step-list">
          <div><b>1.</b> SO₂ előállítása: <span class="formula">S + O₂ → SO₂</span> vagy <span class="formula">4 FeS₂ + 11 O₂ → 2 Fe₂O₃ + 8 SO₂↑</span>.</div>
          <div><b>2.</b> A gáz tisztítása (por, arzénvegyületek eltávolítása), mert a katalizátort mérgeznék.</div>
          <div><b>3.</b> Kontaktlépés: <span class="formula">2 SO₂ + O₂ ⇌ 2 SO₃</span>, V₂O₅ katalizátor, 400–450 °C.</div>
          <div><b>4.</b> Abszorpció 98%-os H₂SO₄-ban (óleumképzés), majd hígítás.</div>
        </div>
        <h4>Kidolgozott példa – piritből számított SO₂</h4>
        <p>100 kg tiszta pirit (FeS₂) teljes elégetéséből mennyi SO₂ keletkezik?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(FeS₂) = 100 kg = 100 000 g; M(FeS₂) = 55,8 + 2·32,1 = 120 g/mol; M(SO₂) = 64 g/mol.</div>
          <div><b>Összefüggés:</b> 4 FeS₂ + 11 O₂ → 2 Fe₂O₃ + 8 SO₂, tehát 1 mol FeS₂ → 2 mol SO₂.</div>
          <div><b>Behelyettesítés:</b> n(FeS₂) = 100 000/120 = 833,3 mol; n(SO₂) = 2 · 833,3 = 1666,7 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol · (g/mol) = g, amit kg-ra váltunk.</div>
          <div><b>Számítás:</b> m(SO₂) = 1666,7 mol · 64 g/mol = 106 667 g ≈ <b>106,7 kg</b>.</div>
          <div><b>Értelmezés:</b> a kén teljesen SO₂-vé alakul, de a további SO₃ lépésben a hozam az egyensúlytól függ, ezért a tényleges kénsavmennyiség kisebb lehet.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a SO₃-at „közvetlenül vízzel hígítják az iparban”. A laborban igen, de az iparban a keletkező aeroszol miatt óleumon keresztül oldják fel.</div>
        <p>Környezet: a SO₂ a <b>savas eső</b> egyik fő oka: <span class="formula">SO₂ + H₂O → H₂SO₃</span>, majd <span class="formula">2 H₂SO₃ + O₂ → 2 H₂SO₄</span>. A savas eső korróziót okoz: <span class="formula">CaCO₃ + H₂SO₄ → CaSO₄ + CO₂ + H₂O</span>.</p>
        <p>Kapcsolódás: az égés (1. lecke) és a <a href="#/tananyag/egyensuly">kémiai egyensúly</a>.</p>
      `,
      commonMistakes: [
        { mistake: "A SO₂-t apolárisnak tartják, mert a CO₂ is az.", why: "A SO₂ V-alakú, két nemkötő párral, ezért poláris — emiatt sokkal jobban oldódik és magasabb a forráspontja." },
        { mistake: "A kontakteljárásban a katalizátortól várják a hozam növekedését.", why: "A V₂O₅ a sebességet növeli; az egyensúlyi hozamot hőmérséklet és nyomás befolyásolja." },
        { mistake: "A szulfit kimutatásakor a BaSO₄-hez hasonló, savban oldhatatlan csapadékot várnak.", why: "A BaSO₃ fehér csapadék, de HCl-ben oldódik és SO₂-t fejleszt — ez a különbség a szulfát kimutatásával szemben." }
      ],
      summary: [
        "A SO₂ V-alakú, poláris, vízben jól oldódó, mérgező gáz.",
        "A kén +4-es oxidációs száma miatt a SO₂ oxidáló és redukáló is, de főleg redukáló.",
        "A SO₃ sík trigonális, apoláris, vízzel hevesen reagál.",
        "A kontakteljárás: SO₂ → SO₃ (V₂O₅, 400–450 °C) → óleum → kénsav.",
        "A szulfitok savval SO₂-t fejlesztenek; ez kimutatásra alkalmas."
      ],
      selfCheck: [
        "Miért magasabb a SO₂ forráspontja a CO₂-énél?",
        "Melyik reakcióban oxidálószer a SO₂?",
        "Miért nem oldják a SO₃-at közvetlenül vízben az iparban?",
        "Milyen körülmények között történik a kontaktlépés?"
      ],
      sources: [
        { label: "Követelmény 2.4.4.2–2.4.4.5", path: "helyi forrás (2.0: nem mellékelt)", covers: "SO₂, SO₃, kénessav, szulfitok, kénsavgyártás, savas eső." },
        { label: "Szervetlen kémia 11", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kén-oxidok és a kontakteljárás." }
      ]
    },
    {
      id: "oxigencsoport-l5",
      title: "Kénsav, szulfátok és kimutatások – biztonsággal",
      minutes: 25,
      objectives: [
        "Megkülönböztetni a híg és a tömény kénsav kémiai viselkedését.",
        "Elmagyarázni a helyes hígítási sorrendet és a balesetvédelmi előírásokat.",
        "Kimutatni a szulfát- és szulfitionokat, és felismerni a fontosabb szulfátokat."
      ],
      prerequisites: ["oxigencsoport-l4 – SO₃ és kontakteljárás", "ph – saverősség", "kemiai-valtozasok – redoxi"],
      html: `
        <p>A <b>kénsav</b> (H₂SO₄) molekulája tetraéderes kénatom körül négy oxigénnel: két −OH csoport és két =O csoport. Erősen poláris, sok hidrogénkötést létesít — innen a viszkózus, sűrű (kb. 1,84 g/cm³), magas forráspontú (kb. 337 °C) folyadék és a <b>higroszkóposság</b>. A hivatalos követelmény szerint érteni kell a forráspont anyagszerkezeti magyarázatát.</p>
        <h4>Híg kénsav – erős sav</h4>
        <p>Vizes oldatban két lépésben disszociál; az első lépés gyakorlatileg teljes:</p>
        <div class="formula-block">
          H₂SO₄ + H₂O → H₃O⁺ + HSO₄⁻<br>
          HSO₄⁻ + H₂O ⇌ H₃O⁺ + SO₄²⁻<br>
          Zn + H₂SO₄ → ZnSO₄ + H₂↑<br>
          CuO + H₂SO₄ → CuSO₄ + H₂O<br>
          2 NaOH + H₂SO₄ → Na₂SO₄ + 2 H₂O
        </div>
        <p>A híg sav csak a hidrogénnél reakcióképesebb fémeket oldja — a <b>rezet nem</b>.</p>
        <h4>Tömény kénsav – <span class="badge badge-brand">EMELT</span> oxidálószer és vízelvonó</h4>
        <div class="formula-block">
          Cu + 2 H₂SO₄(tömény) → CuSO₄ + SO₂↑ + 2 H₂O<br>
          C + 2 H₂SO₄(tömény) → CO₂↑ + 2 SO₂↑ + 2 H₂O<br>
          CuSO₄·5 H₂O + H₂SO₄(tömény) → CuSO₄ + H₂SO₄·5 H₂O
        </div>
        <p>A tömény sav képes oxidálni a rezet is (S: +6 → +4). Hideg tömény sav <b>passziválja</b> a vasat és az alumíniumot: védő oxidréteg keletkezik. Erős vízelvonó hatása miatt a kristályvizű sókat dehidratálja (a kék CuSO₄·5H₂O fehér CuSO₄-é válik), és szerves anyagokat <b>elszenesít</b> (cukor, papír, fa) — ezek a kísérletek <b>bemutatóban sem végezhetők otthon</b>.</p>
        <div class="callout"><b>Hígítás – életbevágó szabály:</b> <b>A savat öntsük a vízbe, lassan, folyamatos keverés mellett!</b> A tömény kénsav vízzel való elegyedése erősen exoterm. Ha fordítva öntjük, a kevés víz azonnal felforr, és a sav szétfröccsen. Jégfürdő, védőszemüveg, védőkesztyű, köpeny kötelező; baleset esetén a bőrt bő vízzel kell leöblíteni és orvosi ellátást kell kérni.</div>
        <h4>Szulfátok és kimutatásuk</h4>
        <p>A <b>szulfátion</b> (SO₄²⁻) tetraéderes, a kötések delokalizáltak. Kimutatása: <b>BaCl₂-oldattal fehér BaSO₄ csapadék</b> keletkezik, amely <b>híg sósavban nem oldódik</b>:</p>
        <div class="formula-block">
          SO₄²⁻ + Ba²⁺ → BaSO₄↓<br>
          SO₃²⁻ + Ba²⁺ → BaSO₃↓ &nbsp; (de: BaSO₃ + 2 HCl → BaCl₂ + SO₂↑ + H₂O)
        </div>
        <p>Ez a két reakció együtt teszi lehetővé a <b>szulfát és szulfit megkülönböztetését</b>. Fontos szulfátok: <b>CuSO₄·5H₂O</b> (rézgálic, kék), <b>CaSO₄·2H₂O</b> (gipsz, fehér), <b>MgSO₄·7H₂O</b> (keserűsó, fehér), <b>Na₂SO₄·10H₂O</b>. A hidrogén-szulfátok (pl. NaHSO4) a sav részleges neutralizálásából származnak.</p>
        <h4>Kidolgozott példa – csapadék tömege</h4>
        <p>14,2 g nátrium-szulfát oldatához feleslegben BaCl₂-t adunk. Mennyi BaSO₄ csapadék keletkezik?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(Na₂SO₄) = 14,2 g; M(Na₂SO₄) = 142 g/mol; M(BaSO₄) = 137 + 32 + 64 = 233 g/mol.</div>
          <div><b>Összefüggés:</b> Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2 NaCl, 1 : 1 arány.</div>
          <div><b>Behelyettesítés:</b> n(Na₂SO₄) = 14,2/142 = 0,100 mol, tehát n(BaSO₄) = 0,100 mol.</div>
          <div><b>Mértékegység:</b> mol · g/mol = g.</div>
          <div><b>Számítás:</b> m(BaSO₄) = 0,100 · 233 = <b>23,3 g</b>.</div>
          <div><b>Értelmezés:</b> a BaCl₂ feleslegben van, így minden szulfátion csapadékot ad; a csapadék sósavban nem oldódik.</div>
        </div>
        <p>Felhasználás: akkumulátorok, műtrágyagyártás (szuperfoszfát), mosószerek, gyógyszeripar, laboratóriumi szárítószer. Környezeti hatása a savas esőn keresztül jelentkezik (lásd a 4. leckét), valamint a szulfátok vízben való felhalmozódásaként.</p>
        <h4>Kapcsolódás: természetes vizek minősége <span class="badge badge-brand">EMELT</span></h4>
        <p>A kén- és oxigénvegyületek nem csak a laborban számítanak: a <b>természetes vizek</b> összetételét is meghatározzák. Az oldott O₂ életfontosságú, a <b>H₂S</b> és más mérgező szennyezők viszont veszélyesek; a savas eső (H₂SO₄, HNO₃) és a műtrágyák kimosódása (<b>eutrofizáció</b>) megváltoztatja a vizek kémhatását és oxigénháztartását. A <b>karsztjelenségek</b>, a cseppkőképződés és a <b>vízkeménység</b> (változó: Ca(HCO₃)₂ – forralással megszüntethető; állandó: CaSO₄, CaCl₂ – csak csapadékképzéssel vagy ioncserével lágyítható) a karbonát-egyensúly részei. Ezeket a <a href="#/tananyag/szen-csoport">széncsoport</a> karbonát-egyensúlyról szóló leckéjében, illetve a <a href="#/tananyag/nitrogen-csoport">nitrogéncsoport</a> körforgásról és eutrofizációról szóló leckéjében tárgyaljuk részletesen. A szulfátok kimutatása (Ba²⁺ + SO₄²⁻ → BaSO₄↓) és a vízkeménység meghatározása így egyetlen összefüggő vizsgálati feladattá kapcsolódik össze.</p>
      `,
      commonMistakes: [
        { mistake: "A kénsavat mindig úgy hígítják, hogy a vizet öntik a savhoz.", why: "Fordítva kell: a savat a vízbe. A keletkező hő így nagyobb víztömegben nyelődik el." },
        { mistake: "A tömény kénsavat csak erős savnak tartják, és a rezet nem oldják benne.", why: "A tömény H₂SO₄ oxidálószer, ezért a rezet is megtámadja SO₂ fejlődése közben." },
        { mistake: "A BaSO₃-at és a BaSO₄-et egyaránt savban oldhatatlannak írják le.", why: "A BaSO₃ híg HCl-ben oldódik SO₂ fejlődése közben, a BaSO₄ nem — ez a megkülönböztetés alapja." }
      ],
      summary: [
        "A híg H₂SO₄ erős sav: fémekkel H₂-t, oxidokkal és bázisokkal sót+vizet ad.",
        "A tömény H₂SO₄ oxidálószer (Cu → CuSO₄ + SO₂) és vízelvonó (elszenesítés).",
        "A kénsavat mindig a vízbe kell önteni, lassan, keverve, védőfelszerelésben.",
        "A szulfátot BaCl₂-vel, sósavban oldhatatlan fehér BaSO₄ csapadékkal mutatjuk ki.",
        "A szulfit BaSO₃ csapadéka sósavban oldódik, és SO₂ szabadul fel."
      ],
      selfCheck: [
        "Miért exoterm a kénsav hígítása?",
        "Milyen gáz keletkezik, ha tömény kénsav reagál a rézzel?",
        "Hogyan különböztetjük meg a szulfátot a szulfittól?",
        "Mennyi BaSO₄ keletkezik 0,1 mol Na₂SO₄-ból?"
      ],
      sources: [
        { label: "Követelmény 2.4.4.5 és 2.4.4.6", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kénsav tulajdonságai, hígítás, balesetvédelem, szulfátok." },
        { label: "Kísérletek emelt érettségihez", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szulfátkimutatás és kénsav kísérletei." }
      ]
    }
  ],
  examTips: [
    "Mindig a rendezett reakcióegyenletből olvasd ki a mólarányt; a H₂O₂ bomlásánál 2 mol vegyület ad 1 mol O₂-t.",
    "Redoxi feladatnál először írd fel az oxidációs számokat: a H₂O₂ (−1), a SO₂ (+4) és a H₂S (−2) ezért képesek többféle szerepre.",
    "A kontakteljárásnál a katalizátort soha ne hozd szóba a hozam növeléseként — csak a sebességet befolyásolja.",
    "A hígítási kérdésekre mindig azt válaszold: sav a vízbe, nem víz a savba, keveréssel és hűtéssel.",
    "Figyelj a mértékegységekre: 25 °C-on a moláris térfogat 24,5 dm³/mol, 0 °C-on (101,3 kPa) 22,4 dm³/mol.",
    "A SO₂ és a CO₂ összehasonlításánál a polaritás a kulcs: dipólus-dipólus kölcsönhatás → magasabb forráspont, jobb oldhatóság.",
    "Kimutatásoknál mindig add meg a megfigyelést is: fehér csapadék, sósavban oldódik/nem oldódik, szag, színváltozás."
  ],
  keyTerms: [
    { term: "allotrópia", def: "Ugyanazon elem több, különböző szerkezetű módosulata (pl. O₂/O₃, rombos/monoklin kén)." },
    { term: "oxid", def: "Az oxigén és egy másik elem kétélemű vegyülete; az oxigén oxidációs száma többnyire −2." },
    { term: "peroxid", def: "O−O kötést tartalmazó vegyület, amelyben az oxigén oxidációs száma −1 (pl. H₂O₂)." },
    { term: "diszproporció", def: "Redoxireakció, amelyben ugyanaz az atom egyszerre oxidálódik és redukálódik." },
    { term: "oxidálószer", def: "A reakcióban elektront felvevő, oxidációs számát csökkentő anyag." },
    { term: "redukálószer", def: "A reakcióban elektront leadó, oxidációs számát növelő anyag." },
    { term: "higroszkóposság", def: "A levegő nedvességének megkötése; a tömény kénsav és a P₂O₅ jellemzője." },
    { term: "kontakteljárás", def: "A kénsav ipari gyártása: SO₂ katalitikus oxidációja V₂O₅-tel SO₃-á, majd óleumon keresztüli abszorpció." },
    { term: "óleum", def: "Kénsavban oldott kén-trioxid (H₂S₂O₇), a SO₃ ipari abszorpciójának közbenső terméke." },
    { term: "passziváció", def: "Védő oxidréteg kialakulása a fémen, pl. hideg tömény H₂SO₄ hatására vason és alumíniumon." },
    { term: "szulfit", def: "A kénessav sója, SO₃²⁻-iont tartalmaz; redukáló hatású, savval SO₂-t fejleszt." },
    { term: "szulfát", def: "A kénsav sója, SO₄²⁻-iont tartalmaz; Ba²⁺-ionnal sósavban oldhatatlan fehér csapadékot ad." },
    { term: "savas eső", def: "SO₂ és NOₓ levegőben történő oxidációjából keletkező H₂SO₄, illetve HNO₃ csapadék formájában." },
    { term: "moláris térfogat", def: "Egy mól ideális gáz térfogata: 24,5 dm³ 25 °C-on, 22,4 dm³ 0 °C-on (101,3 kPa)." }
  ],
  flashcards: [
    { id: "ox-01", q: "Mi az oxigénatom elektronkonfigurációja?", a: "[He] 2s² 2p⁴, hat vegyértékelektronnal." },
    { id: "ox-02", q: "Milyen kötés van az O₂ molekulában?", a: "Kettős kovalens kötés; a molekula apoláris, molekuláris rácsot alkot." },
    { id: "ox-03", q: "Mi az oxidálószer az égésben?", a: "Az oxigén: oxidációs száma 0-ról −2-re csökken." },
    { id: "ox-04", q: "Hogyan állítható elő O₂ laborban?", a: "2 KClO₃ → 2 KCl + 3 O₂ (MnO₂ katalizátorral), vagy KMnO₄ hevítésével." },
    { id: "ox-05", q: "Milyen alakú az O₃ molekula?", a: "V-alakú, delokalizált kötésekkel, erős oxidálószer." },
    { id: "ox-06", q: "Mi történik az ózonrétegben UV fény hatására?", a: "O₃ → O₂ + O, majd O + O₂ → O₃; ez tartja fenn az egyensúlyt." },
    { id: "ox-07", q: "Miért kettős redoxi hatású a H₂O₂?", a: "Az oxigén oxidációs száma −1, ami a −2 és a 0 között van." },
    { id: "ox-08", q: "Írd fel a H₂O₂ diszproporcióját!", a: "2 H₂O₂ → 2 H₂O + O₂↑ (MnO₂ katalizálja)." },
    { id: "ox-09", q: "Mennyi O₂ keletkezik 0,5 mol H₂O₂ bomlásakor?", a: "0,25 mol, ami 25 °C-on 6,1 dm³." },
    { id: "ox-10", q: "Mi a kén stabil molekulája szobahőmérsékleten?", a: "Az S₈ gyűrű (rombos, majd monoklin módosulat)." },
    { id: "ox-11", q: "Miért nő a kén olvadék viszkozitása melegítéskor?", a: "Az S₈ gyűrűk szétnyílnak és hosszú láncokat alkotnak." },
    { id: "ox-12", q: "Milyen alakú és hatású a H₂S?", a: "V-alakú, poláris, gyenge sav, rendkívül mérgező; redukálószer." },
    { id: "ox-13", q: "Hogyan keletkezik kén H₂S-ből és SO₂-ből?", a: "H₂S + SO₂ → 3 S↓ + 2 H₂O (Claus-eljárás)." },
    { id: "ox-14", q: "Milyen alakú a SO₂ és a SO₃?", a: "SO₂: V-alakú, poláris; SO₃: sík trigonális, apoláris." },
    { id: "ox-15", q: "Mik a kontakteljárás körülményei?", a: "2 SO₂ + O₂ ⇌ 2 SO₃, V₂O₅, 400–450 °C, 1–2 bar." },
    { id: "ox-16", q: "Miért nem öntjük a vizet a tömény kénsavhoz?", a: "A kevés víz felforr, és a maró sav szétfröccsen; mindig a savat öntjük a vízbe." },
    { id: "ox-17", q: "Hogyan mutatjuk ki a szulfátiont?", a: "BaCl₂-oldattal; fehér BaSO₄ csapadék, amely híg HCl-ben nem oldódik." },
    { id: "ox-18", q: "Miben különbözik a szulfit kimutatása?", a: "A BaSO₃ fehér csapadék HCl-ben oldódik, és szúrós szagú SO₂ szabadul fel." }
  ],
  experiments: [
    {
      id: "ox-exp1",
      title: "Hidrogén-peroxid bomlása – oxigénfejlődés katalizálva",
      goal: "A katalizátor szerepének és a diszproporció egyenletének megfigyelése biztonságos, háztartási körülmények között.",
      tools: "3%-os H₂O₂ oldat (gyógyszertári), élesztő (kataláz) vagy kis mennyiségű MnO₂, kémcső vagy műanyag palack, ballon, mérőhenger, védőszemüveg.",
      steps: [
        "Öntsünk 20 cm³ 3%-os hidrogén-peroxid oldatot egy kémcsőbe.",
        "Adjunk hozzá egy csipet élesztőt, és figyeljük meg azonnali buborékképződést.",
        "Egy másik kémcsőben hagyjuk a H₂O₂-t katalizátor nélkül: sokkal lassabb a bomlás.",
        "A keletkező gázt ballonnal gyűjthetjük, és parázsló gyufa segítségével ellenőrizhetjük, hogy égést támaszt alá."
      ],
      observation: "A katalizátorral azonnal erős pezsgés indul meg; a keletkező gáz a parázsló gyufát újra lángra lobbantja.",
      explanation: "A H₂O₂ diszproporciót szenved: az oxigén egy része −2-re (víz), másik része 0-ra (O₂) kerül. A kataláz vagy a MnO₂ csak a reakció sebességét növeli, a végső gázmennyiséget nem.",
      equation: "2 H₂O₂ → 2 H₂O + O₂↑",
      variables: "Független: katalizátor jelenléte; függő: a buborékok száma / gáztérfogat időegység alatt.",
      control: "Katalizátor nélküli H₂O₂ oldat, azonos térfogatban és hőmérsékleten.",
      level: "otthon",
      reqLink: "2.4.2.1 Dihidrogén-peroxid (H₂O₂) – bomlása, redoxi sajátságai",
      safety: "Csak 3%-os oldatot használjunk. Védőszemüveg ajánlott; a tömény H₂O₂ maró és robbanásveszélyes, otthon tilos használni. A parázsló gyufát felnőtt felügyelete mellett használjuk.",
      video: { search: "hidrogén-peroxid bomlás élesztő oxigén kísérlet" }
    },
    {
      id: "ox-exp2",
      title: "Kén-hidrogén és kén-dioxid reakciója – elemi kén keletkezése",
      goal: "A H₂S redukáló hatásának és a SO₂ oxidáló hatásának bemutatása, valamint a mérgező gázok biztonságos kezelése.",
      tools: "Elszívófülke, H₂S- és SO₂-gázforrás (tanár által előkészített), két gázmosó üveg, ólom-acetátos papír, védőfelszerelés.",
      steps: [
        "A tanár az elszívófülkében lassan H₂S-gázt vezet egy kémcsőbe.",
        "Egy másik kémcsőbe SO₂-gázt vezetünk, és óvatosan összekeverjük a két gázt.",
        "Figyeljük a sárga kéncsapadék megjelenését.",
        "Az ólom-acetátos papírt a gáz közelébe tartva feketedést figyelünk meg (PbS)."
      ],
      observation: "Sárga, porózus kén válik ki a kémcső falán; az ólom-acetátos papír feketére színeződik.",
      explanation: "A H₂S (−2-es S) redukálja a SO₂-t (+4-es S), mindkettő 0 értékű elemi kénné alakul. A H₂S nehézfém-ionokkal színes, nehezen oldható szulfidokat ad.",
      equation: "H₂S + SO₂ → 3 S↓ + 2 H₂O; Pb²⁺ + H₂S → PbS↓ + 2 H⁺",
      variables: "Független: a két gáz aránya; függő: a kéncsapadék mennyisége.",
      control: "Egy-egy gáz önmagában nem ad sárga csapadékot.",
      level: "bemutato",
      reqLink: "2.4.4.1 Dihidrogén-szulfid és 2.4.4.2 Kén-dioxid",
      safety: "A H₂S és a SO₂ egyaránt erősen mérgező, belégzésük életveszélyes. A kísérletet kizárólag tanár végezheti elszívófülkében. Otthon SEMMILYEN körülmények között nem végezhető! A papírt és a maradék anyagokat zárt edényben kell elhelyezni.",
      video: { search: "kénhidrogén kén-dioxid kísérlet kén keletkezik bemutató" }
    },
    {
      id: "ox-exp3",
      title: "Tömény kénsav hígítása és vízelvonó hatása",
      goal: "A hígítás exoterm jellegének és a tömény kénsav vízelvonó, elszenesítő hatásának bemutatása, a helyes biztonsági sorrend megtanulása.",
      tools: "Tömény kénsav, desztillált víz, hőálló főzőpohár, üvegbot, jégfürdő, hőmérő, cukor (szacharóz), CuSO₄·5H₂O, teljes védőfelszerelés, elszívófülke.",
      steps: [
        "A tanár jégfürdőbe állított főzőpohárba előbb vizet tölt, majd lassan, üvegbottal keverve hozzáönti a tömény kénsavat.",
        "A hőmérővel megfigyeljük a hőmérséklet gyors emelkedését.",
        "Egy másik edényben egy kevés réz(II)-szulfát-pentahidrátra tömény kénsavat cseppentünk: a kék szín eltűnik.",
        "Egy harmadik edényben cukorhoz adunk tömény kénsavat: fekete, szivacsos szénoszlop keletkezik."
      ],
      observation: "A hígítás közben az oldat erősen felmelegszik; a kék kristályok fehérekké válnak; a cukor elszenesedik. A fordított hígítási sorrendet szemléltető kísérletet csak videófelvételről nézzük.",
      explanation: "A kénsav hidratálódása exoterm; a tömény sav megköti a kristályvizet és a szerves vegyületekből kivonja a hidrogént és az oxigént vízként, visszahagyva a szenet.",
      equation: "H₂SO₄ + n H₂O → H₂SO₄·n H₂O + hő; CuSO₄·5 H₂O → CuSO₄ + 5 H₂O",
      variables: "Független: az elegyítés sorrendje; függő: a hőmérséklet-emelkedés és a fröccsenés veszélye.",
      control: "A helyes sorrend (sav a vízbe) és a hibás sorrend összehasonlítása csak videóval.",
      level: "bemutato",
      reqLink: "2.4.4.5 Kénsav (H₂SO₄) – hígítás, vízelvonó hatás, balesetvédelem",
      safety: "A tömény kénsav maró, bőrre és szemre kerülve súlyos égést okoz. A kísérletet kizárólag tanár végezheti védőszemüvegben, kesztyűben, köpenyben, elszívófülkében. Otthon SEMMILYEN formában nem végezhető! A fordított sorrendű hígítást tilos kipróbálni, még kis mennyiségben is.",
      video: { search: "tömény kénsav hígítás savat a vízbe kísérlet bemutató" }
    }
  ],
  practice: [
    {
      id: "ox-p1", type: "mcq",
      q: "Melyik állítás igaz az O₂ molekulájára?",
      options: ["Ionrácsot alkot", "Poláris molekula", "Kettős kovalens kötése van", "Hidrogénkötéseket létesít vízzel"],
      correct: 2,
      explain: "Az O₂-ben kettős kovalens kötés van, a molekula apoláris és molekuláris rácsot alkot; hidrogénkötéshez O−H csoport kellene.",
      retry: "Gondolj a hat vegyértékelektronra és a két párosítatlan elektronra."
    },
    {
      id: "ox-p2", type: "mcq",
      q: "Hol hasznos és hol káros az ózon?",
      options: ["Mindenütt káros", "A sztratoszférában hasznos, a talajközelben káros", "A talajközelben hasznos, a sztratoszférában káros", "Csak laborban hasznos"],
      correct: 1,
      explain: "A sztratoszférai ózon elnyeli az UV sugarakat; a troposzférában mérgező szmogalkotó.",
      retry: "Különítsd el a magasságot a molekula kémiai voltától."
    },
    {
      id: "ox-p3", type: "mcq",
      q: "Mi a hidrogén-peroxidban az oxigén oxidációs száma?",
      options: ["−2", "−1", "0", "+1"],
      correct: 1,
      explain: "A peroxidokban az O−O kötés miatt −1; ez teszi lehetővé a kettős redoxi hatást.",
      retry: "A H +1, és a molekula semleges: 2·(+1) + 2·x = 0."
    },
    {
      id: "ox-p4", type: "numeric",
      q: "Mennyi oxigén keletkezik 34,0 g H₂O₂ bomlásakor 25 °C-on, 101 kPa nyomáson? (Válasz dm³-ben.)",
      answer: 12.25, unit: "dm³", tolerance: 0.2,
      steps: [
        "Adatok: m(H₂O₂) = 34,0 g; M(H₂O₂) = 34,0 g/mol; Vm = 24,5 dm³/mol.",
        "Összefüggés: rendezett egyenlet 2 H₂O₂ → 2 H₂O + O₂, tehát n(O₂) = n(H₂O₂)/2.",
        "Rendezés: n(H₂O₂) = 34,0 g / 34,0 g/mol = 1,00 mol.",
        "Behelyettesítés: n(O₂) = 1,00/2 = 0,500 mol.",
        "Mértékegység-ellenőrzés: mol · dm³/mol = dm³.",
        "Számítás: V = 0,500 · 24,5 = 12,25 dm³.",
        "Kerekítés és értelmezés: ≈ 12,3 dm³ oxigén; a katalizátor nem befolyásolja ezt az értéket."
      ],
      explain: "A mólarány 2:1, ezért fél mólnyi oxigén keletkezik.",
      retry: "Ellenőrizd, hogy a 2 H₂O₂ → O₂ arányt használtad-e."
    },
    {
      id: "ox-p5", type: "mcq",
      q: "Mi történik a kén olvadékával 160 °C felett?",
      options: ["Vízzé válik", "Viszkozitása megnő", "Kristályosodik", "Elpárolog"],
      correct: 1,
      explain: "Az S₈ gyűrűk felnyílnak és hosszú láncokat alkotnak, ezért az olvadék viszkózusabb lesz.",
      retry: "A szerkezeti változás a gyűrűből lánccá alakulás."
    },
    {
      id: "ox-p6", type: "text",
      q: "Egy tanuló két kémcsőben H₂O₂-oldatot vizsgál. Az egyikhez KI-oldatot és kénsavat ad: a oldat keményítővel kék lesz. A másikhoz lila KMnO₄-oldatot ad savas közegben: a szín eltűnik, és buborékok jelennek meg. Értelmezd a megfigyeléseket, és nevezd meg a H₂O₂ szerepét!",
      answer: "Az első kémcsőben a H₂O₂ oxidálószer: a hidrogén-peroxidban az oxigén −1-ről −2-re kerül, miközben a jodidionból (+ jodid −1 → jód 0) I₂ szabadul fel, amely keményítővel kék komplexet ad. A második kémcsőben a H₂O₂ redukálószer: az oxigén −1-ről 0-ra (O₂) kerül, a permanganát Mn(+7)-je pedig Mn(+2)-vé redukálódik, ezért tűnik el a lila szín, és ezért keletkeznek oxigénbuborékok. A két kísérlet együtt bizonyítja a H₂O₂ kettős redoxi hatását.",
      keywords: ["oxidálószer", "redukálószer", "jód", "keményítő", "permanganát", "oxigén"],
      accept: ["H₂O₂ először oxidál, majd redukál", "oxidációs szám −1 → −2 és −1 → 0"],
      explain: "A szerepet mindig a másik reagens oxidációs számának változásából és a saját oxigénjének sorsából kell eldönteni.",
      retry: "Írd fel mindkét esetben az oxidációs számokat!"
    },
    {
      id: "ox-p7", type: "numeric",
      q: "Hány gramm kén keletkezik 0,20 mol H₂S és 0,15 mol SO₂ reakciójából? (M(S) = 32 g/mol.)",
      answer: 19.2, unit: "g", tolerance: 0.05,
      steps: [
        "Adatok: n(H₂S) = 0,20 mol; n(SO₂) = 0,15 mol; M(S) = 32 g/mol.",
        "Összefüggés: H₂S + SO₂ → 3 S + 2 H₂O, tehát 1 : 1 : 3.",
        "Rendezés: a H₂S kisebb mólszámú, ezért ez a korlátos reagens.",
        "Behelyettesítés: n(S) = 3 · 0,20 mol = 0,60 mol.",
        "Mértékegység-ellenőrzés: mol · g/mol = g.",
        "Számítás: m(S) = 0,60 · 32 = 19,2 g.",
        "Értelmezés: a pontos számítás 19,2 g (a feleslegben lévő SO₂ nem reagál)."
      ],
      explain: "A H₂S a korlátos reagens, így 0,60 mol, azaz 19,2 g kén keletkezik.",
      retry: "A korlátos reagens a H₂S; a mólarány 1 : 1 : 3 alapján 0,60 mol kén keletkezik."
    },
    {
      id: "ox-p8", type: "mcq",
      q: "Milyen katalizátort használnak a kontakteljárásban?",
      options: ["MnO₂", "V₂O₅", "Fe", "Pt"],
      correct: 1,
      explain: "A SO₂ → SO₃ oxidációt V₂O₅ katalizálja; a vas a Haber–Bosch, a Pt az Ostwald-eljárás katalizátora.",
      retry: "A kénsavgyártás katalizátorát keresd."
    },
    {
      id: "ox-p9", type: "text",
      q: "Miért kell a tömény kénsavat a vízbe önteni, és miért fordítva tilos? Magyarázd meg a hőmérsékleti és biztonsági szempontokat is!",
      answer: "A tömény kénsav vízzel való elegyedése erősen exoterm, mert a H₂SO₄ molekulái hidratálódnak. Ha a savat öntjük a nagy víztömegbe, a felszabaduló hő elnyelődik, az oldat hőmérséklete mérsékelten emelkedik, különösen ha kevergetjük és jégfürdőt használunk. Ha fordítva, kevés vizet öntünk a sűrű, nehéz savhoz, a víz a felszínen gyorsan felforr, a gőz és a maró sav szétfröccsen, súlyos égést okozhat. Ezért a helyes sorrend: sav a vízbe, lassan, keverve, védőszemüveggel és kesztyűben.",
      keywords: ["exoterm", "hidratáció", "savat a vízbe", "felforr", "fröccsen", "védőszemüveg"],
      accept: ["A hő elnyelése miatt kell a nagyobb víztömeg", "A fordított sorrend savfröccsenést okoz"],
      explain: "A biztonsági szabály oka a hőmérsékleti viselkedés és a sav sűrűsége.",
      retry: "Gondolj arra, melyik anyag kerül a másik felszínére, és hol szabadul fel a hő."
    },
    {
      id: "ox-p10", type: "numeric",
      q: "7,1 g nátrium-szulfát (Na₂SO₄, M = 142 g/mol) oldatából felesleges BaCl₂-vel mennyi BaSO₄ (M = 233 g/mol) csapadék keletkezik?",
      answer: 11.65, unit: "g", tolerance: 0.1,
      steps: [
        "Adatok: m(Na₂SO₄) = 7,1 g; M(Na₂SO₄) = 142 g/mol; M(BaSO₄) = 233 g/mol.",
        "Összefüggés: Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2 NaCl (1 : 1 arány).",
        "Rendezés és behelyettesítés: n(Na₂SO₄) = 7,1/142 = 0,050 mol.",
        "Mólarány alapján: n(BaSO₄) = 0,050 mol.",
        "Mértékegység-ellenőrzés: mol · g/mol = g.",
        "Számítás: m(BaSO₄) = 0,050 · 233 = 11,65 g.",
        "Értelmezés: a fehér csapadék híg sósavban nem oldódik, ez igazolja a szulfátot."
      ],
      explain: "A szulfátion és a báriumion 1:1 arányban kapcsolódik.",
      retry: "Először a nátrium-szulfát anyagmennyiségét számold ki."
    },
    {
      id: "ox-p11", type: "text",
      q: "Két kémcsőben egy-egy fehér port oldunk fel. Az egyik Na₂SO₄, a másik Na₂SO₃. Leírunk egy kísérletsorozatot a megkülönböztetésre: először BaCl₂-oldatot, majd híg sósavat adunk mindkettőhöz. Mit figyelünk meg, és milyen egyenletek írhatók fel?",
      answer: "Mindkét oldatban fehér csapadék keletkezik a BaCl₂ hatására: Ba²⁺ + SO₄²⁻ → BaSO₄↓ és Ba²⁺ + SO₃²⁻ → BaSO₃↓. Híg sósav hozzáadásakor a BaSO₄ változatlan marad (oldhatatlan), míg a BaSO₃ feloldódik: BaSO₃ + 2 HCl → BaCl₂ + SO₂↑ + H₂O. A szulfit mintájában szúrós szagú gáz fejlődik, amely a H₂SO₃ keletkezését és redukáló hatását mutatja. Így egyértelműen megkülönböztethető a két ion.",
      keywords: ["BaSO₄", "BaSO₃", "fehér csapadék", "sósav", "oldódik", "SO₂"],
      accept: ["A szulfit csapadéka HCl-ben feloldódik", "A szulfát csapadéka HCl-ben nem oldódik"],
      explain: "A megkülönböztetés alapja a bárium-szulfit savérzékenysége.",
      retry: "Nézd meg, melyik savanyú só anionja képes SO₂-t felszabadítani."
    },
    {
      id: "ox-p12", type: "text",
      q: "Összetett feladat: Egy erőmű kénben gazdag szenet éget el. (1) Írd fel a szénben lévő kén égésének egyenletét! (2) Magyarázd meg, hogyan vezet ez a folyamat a mészkő korróziójához! (3) A kénsavgyártás során a kén-dioxidot miért nem közvetlenül vízben, hanem 98%-os kénsavban abszorbálják? (4) Milyen intézkedések csökkenthetik a kibocsátást?",
      answer: "(1) S + O₂ → SO₂. (2) A SO₂ a levegőben vízzel H₂SO₃-á, majd oxidációval H₂SO₄-dé alakul: SO₂ + H₂O → H₂SO₃, 2 H₂SO₃ + O₂ → 2 H₂SO₄. A savas eső a mészkövet oldja: CaCO₃ + H₂SO₄ → CaSO₄ + CO₂ + H₂O, ami az épületek, szobrok pusztulását okozza. (3) A SO₃ vízzel rendkívül hevesen reagál, és finom kénsavaeroszolt hoz létre, amely nehezen kondenzálható; ezért 98%-os savban oldják óleumként (H₂S₂O₇), majd hígítják. (4) A füstgáz kéntelenítése mészkővel vagy mészszaporítással: CaCO₃ + SO₂ → CaSO₃ + CO₂, majd CaSO₃ oxidációja CaSO₄-dé; valamint alacsony kéntartalmú tüzelőanyag használata és katalitikus redukció.",
      keywords: ["SO₂", "H₂SO₄", "savas eső", "CaCO₃", "óleum", "aeroszol", "füstgázkéntelenítés"],
      accept: ["A savas eső H₂SO₄-ot tartalmaz", "A SO₃-at óleumként abszorbálják", "Mészkővel való füstgáztisztítás"],
      explain: "A feladat összekapcsolja az égést, a redoxit, az ipari technológiát és a környezetvédelmet.",
      retry: "Lépésről lépésre: égés → levegőkémia → épületkár → ipari abszorpció → megoldás."
    }
  ],
  pretest: [
    {
      id: "ox-pre1", type: "mcq",
      q: "Melyik vegyületben van az oxigén −1-es oxidációs számmal?",
      options: ["H₂O", "CO₂", "H₂O₂", "SO₃"],
      correct: 2,
      explain: "A peroxidokban (H₂O₂) az O−O kötés miatt −1 az oxidációs szám; a többi felsoroltban −2.",
      retry: "Keresd az O−O kötést!"
    },
    {
      id: "ox-pre2", type: "mcq",
      q: "Mi a kén szobahőmérsékleti stabil molekulája?",
      options: ["S", "S₈", "S₂", "SO₂"],
      correct: 1,
      explain: "A kén rombos, majd monoklin módosulata S₈ gyűrűkből épül fel.",
      retry: "Nyolcatomos gyűrűre gondolj."
    },
    {
      id: "ox-pre3", type: "mcq",
      q: "Hogyan kell hígítani a tömény kénsavat?",
      options: ["A vizet a savhoz kell önteni", "A savat a vízbe kell önteni", "Egyszerre kell önteni", "Csak meleg vízben szabad"],
      correct: 1,
      explain: "A savat kell lassan a vízbe önteni keverés közben, mert az elegyedés exoterm.",
      retry: "A nagyobb víztömeg nyeli el a hőt."
    },
    {
      id: "ox-pre4", type: "numeric",
      q: "Hány mol O₂ keletkezik 1 mol KClO₃ bomlásakor? (2 KClO₃ → 2 KCl + 3 O₂)",
      answer: 1.5, unit: "mol", tolerance: 0.01,
      steps: ["A rendezett egyenlet szerint 2 mol KClO₃ ad 3 mol O₂.", "1 mol KClO₃ tehát 3/2 = 1,5 mol O₂-t ad."],
      explain: "A mólarány 2:3.",
      retry: "Használd az egyenlet együtthatóit."
    },
    {
      id: "ox-pre5", type: "text",
      q: "Mi a különbség a szulfát és a szulfit ion összetételében?",
      answer: "A szulfátion SO₄²⁻, a kénsav sója; a szulfition SO₃²⁻, a kénessav sója. Előbbi négy, utóbbi három oxigént tartalmaz, és a szulfit redukáló hatású, savval SO₂-t fejleszt.",
      keywords: ["SO₄²⁻", "SO₃²⁻", "kénsav", "kénessav"],
      accept: ["SO4 2- és SO3 2-", "egy oxigén a különbség"],
      explain: "A két ion kimutatása is különbözik a bárium-sók sósavban való oldhatósága alapján."
    }
  ],
  recall: [
    { id: "ox-r1", lessonId: "oxigencsoport-l1", q: "Mi az O₂ molekulájában a kötés típusa?", a: "Kettős kovalens kötés.", accept: ["O=O", "kovalens kettős kötés", "double bond"] },
    { id: "ox-r2", lessonId: "oxigencsoport-l1", q: "Melyik reakcióval keletkezik oxigén laborban kálium-klorátból?", a: "2 KClO₃ → 2 KCl + 3 O₂↑ (MnO₂ katalizátorral).", accept: ["2KClO3 → 2KCl + 3O2", "kálium-klorát bomlása"] },
    { id: "ox-r3", lessonId: "oxigencsoport-l1", q: "Mi az ózon képlete és alakja?", a: "O₃, V-alakú.", accept: ["O3", "O₃", "hajlott"] },
    { id: "ox-r4", lessonId: "oxigencsoport-l2", q: "Írd fel a H₂O₂ diszproporcióját!", a: "2 H₂O₂ → 2 H₂O + O₂↑.", accept: ["2H2O2 → 2H2O + O2", "hidrogén-peroxid bomlása"] },
    { id: "ox-r5", lessonId: "oxigencsoport-l3", q: "Mekkora az S₈ gyűrű és mi történik 160 °C felett?", a: "Nyolcatomos gyűrű; láncokká törik szét, az olvadék viszkózusabb lesz.", accept: ["S8 gyűrű", "hosszú láncok", "viszkozitás nő"] },
    { id: "ox-r6", lessonId: "oxigencsoport-l4", q: "Melyik a kontakteljárás katalizátora?", a: "V₂O₅.", accept: ["V2O5", "vanádium(V)-oxid"] },
    { id: "ox-r7", lessonId: "oxigencsoport-l5", q: "Melyik iont mutatjuk ki BaCl₂-vel, és melyik csapadék oldódik sósavban?", a: "A szulfátot (BaSO₄, nem oldódik); a szulfit BaSO₃ csapadéka ellenben oldódik.", accept: ["SO4 2-", "BaSO4", "BaSO3 oldódik"] }
  ]
};
