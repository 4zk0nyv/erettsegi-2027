/* Források: helyi forrás (2.0: nem mellékelt) (4.8 Elektrokémia, 3751–3783. sor);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt). */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["elektrokemia"] = {
  intro: "<p>Az elektronátvitel nemcsak a reakciók egy fajtája, hanem energiaforrás is: ha a redoxireakció két külön térben zajlik, az elektronok áramlássá válnak – ez a galvánelem. Ha pedig árammal kényszerítünk nem önszántából lejátszódó reakciót, elektrolízis történik. Emelt szinten mindkét esetben számolni kell: a cellafeszültséget standardpotenciálokból és a Nernst-egyenlettel, a kivált anyag tömegét pedig a Faraday-törvénnyel.</p>",
  meta: {
    level: "emelt",
    estimatedMinutes: 165,
    objectives: [
      "Meghatározni az oxidációs számot, és azonosítani az oxidáló- és redukálószert.",
      "Kiszámítani az elektromotoros erőt standardpotenciálokból: EMF = ε_katód − ε_anód.",
      "Felépíteni és jelölni a Daniell-elemet, valamint magyarázni a sóhíd szerepét.",
      "Alkalmazni a Nernst-egyenletet nem standard koncentrációkra és koncentrációs elemekre.",
      "Megkülönböztetni a galvánelemet az elektrolízistől, és azonosítani az anódon/katódon lejátszódó folyamatokat.",
      "Alkalmazni a Faraday-törvényeket: Q = I·t, n = Q/(z·F), F = 96485 C/mol."
    ],
    prerequisites: [
      { id: "kemiai-valtozasok", title: "Kémiai átalakulások", why: "A redoxireakciók, az oxidáció és a redukció fogalma, valamint az ionos egyenletrendezés itt folytatódik." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A Faraday-törvénynél a töltésből anyagmennyiség, majd tömeg számolódik: m = n·M." },
      { id: "oldatok", title: "Oldatok, koncentráció", why: "A Nernst-egyenletben az ionok koncentrációja szerepel; az elektrolitok disszociációja is ide tartozik." },
      { id: "termokemia", title: "Termokémia", why: "A spontán redoxireakció és a szabad energia kapcsolata segít értelmezni, miért termel az elem áramot." }
    ],
    overview: [
      "Az oxidáció elektronleadás (oxidációs szám nő), a redukció elektronfelvétel (oxidációs szám csökken).",
      "A standardpotenciál (E° vagy ε°) a félcellák redukciós hajlamát méri; az elektrokémiai sor a potenciálok növekvő sorrendje.",
      "Galvánelemben az anód az oxidáció (negatív), a katód a redukció (pozitív) helye; EMF = ε_katód − ε_anód.",
      "A Nernst-egyenlet figyelembe veszi a koncentrációk hatását: E = E° − (R·T)/(z·F)·ln Q.",
      "Elektrolízisben a katódon redukció, az anódon oxidáció megy végbe; a kivált anyag mennyiségét a Faraday-törvény adja.",
      "A hivatalos követelmény F = 96500 C/mol-t ír; a pontosabb érték F = 96485 C/mol – a feladat által megadottat használjuk."
    ],
    route: [
      "1. Oxidáció, redukció, oxidációs szám (elektrokemia-l1).",
      "2. Standardpotenciál és elektrokémiai sor (elektrokemia-l2).",
      "3. Galvánelem, Daniell-elem, cellajelölés (elektrokemia-l3).",
      "4. Nernst-egyenlet és koncentrációs elem (elektrokemia-l4).",
      "5. Elektrolízis és Faraday-törvények (elektrokemia-l5).",
      "6. Ipari elektrokémiai eljárások (elektrokemia-l6)."
    ],
    sources: [
      { label: "Hivatalos követelmény – 4.8 Elektrokémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elektrolízis, standardpotenciál, EMF, Faraday-törvények, redoxi iránya." },
      { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Galvánelemek, elektródok, electrolyzis, ipari példák." },
      { label: "Elektrokémiai számítások – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "EMF-, Nernst- és Faraday-számítások." },
      { label: "Redoxi egyenletrendezés – SE, Beni Szabolcs", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ionos redoxi egyenletek és töltésmérleg." },
      { label: "Elektrokémiai feladatok – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vizsgaszerű elektrokémiai számítások." }
    ]
  },
  sections: [
    {
      id: "elektrokemia-l1",
      title: "Oxidáció, redukció és oxidációs szám",
      minutes: 22,
      objectives: [
        "Azonosítani az oxidációt és a redukciót elektronátvitel és oxidációs szám alapján.",
        "Meghatározni az oxidációs számot összetett ionokban.",
        "Rendezni egy redoxi egyenletet ionos alakban az elektronmérleg segítségével."
      ],
      prerequisites: ["Kémiai átalakulások – redoxireakciók", "Molekulák, összetett ionok – iontöltések"],
      html: `
        <p>A <b>redoxireakció</b> lényege az elektronátvitel. Az <b>oxidáció</b> elektron <i>leadása</i>, a <b>redukció</b> elektron <i>felvétele</i>. A két folyamat mindig együtt történik: az <b>oxidálószer</b> redukálódik (elektront vesz), a <b>redukálószer</b> oxidálódik (elektront ad).</p>
        <div class="formula-block">Zn → Zn²⁺ + 2e⁻ &nbsp;&nbsp;(oxidáció)<br>Cu²⁺ + 2e⁻ → Cu &nbsp;&nbsp;(redukció)<br>Összesen: Zn + Cu²⁺ → Zn²⁺ + Cu</div>
        <p>Az <b>oxidációs szám</b> (jelölése pl. I, II, +II, −I) az a látszólagos töltés, amelyet az atom akkor kapna, ha minden kötését ionosnak tekintenénk. Meghatározásának szabályai:</p>
        <div class="step-list">
          <div>1. Egy elem oxidációs száma önmagában 0 (pl. Zn⁰, O₂-ben O⁰).</div>
          <div>2. Egyatomú ion oxidációs száma megegyezik a töltéssel (Na⁺: +I, Cl⁻: −I, Cu²⁺: +II).</div>
          <div>3. A hidrogén általában +I (fémekkel −I), az oxigén általában −II (peroxidban −I).</div>
          <div>4. A fluór mindig −I. A halogének általában −I, ha oxigénnel vagy fluórral kötöttek, akkor pozitívak.</div>
          <div>5. Egy molekulában az oxidációs számok összege 0, egy ionban a töltéssel egyenlő. Pl. SO₄²⁻: S + 4·(−II) = −II → S = +VI.</div>
          <div>6. Oxidáció: az oxidációs szám <i>nő</i>; redukció: <i>csökken</i>. A változás nagysága megadja a felvett/leadott elektronok számát.</div>
        </div>
        <h4>Kidolgozott példa – redoxi egyenlet ionos alakban</h4>
        <p>A MnO₄⁻ és Fe²⁺ reakciója savas oldatban: Fe²⁺ + MnO₄⁻ → Fe³⁺ + Mn²⁺.</p>
        <div class="step-list">
          <div><b>Adatok:</b> MnO₄⁻-ben Mn oxidációs száma +VII; Mn²⁺-ban +II; Fe²⁺ → Fe³⁺; savas közeg (H⁺, H₂O).</div>
          <div><b>Összefüggés:</b> a félreakciókban az elektronok és a töltések számát egyenlővé kell tenni.</div>
          <div><b>Átrendezés:</b> redukció: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (töltés balon −1 + 8 − 5 = +2, jobbon +2 ✔); oxidáció: Fe²⁺ → Fe³⁺ + e⁻.</div>
          <div><b>Behelyettesítés:</b> az oxidációs félreakciót 5-ör szorozzuk, majd összeadjuk: 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O.</div>
          <div><b>Mértékegység-ellenőrzés:</b> a töltésmérleg: bal 5·(+2) − 1 + 8 = +17; jobb 5·(+3) + 2 = +17 ✔; az atomok száma is egyezik. ✔</div>
          <div><b>Kerekítés:</b> nem kerekítünk; az együtthatók egész számok.</div>
          <div><b>Értelmezés:</b> a permanganát erős oxidálószer (Mn +VII → +II, 5 elektron felvétele), a vas(II) redukálószer. Ez a reakció a permanganátos titrálás alapja.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a félreakcióban az elektronokat a rossz oldalra írják. A redukciónál az elektron a <i>bal</i> oldalon (felvétel), az oxidációnál a <i>jobbon</i> (leadás) szerepel. Ellenőrizd mindig a töltésmérleget!</div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény emelt szintjén a redoxi egyenleteket ionos alakban, töltésmérleggel kell rendezni, és a feladatban megadott vagy kikövetkeztethető elektródfolyamatokat sztöchiometriai számításokban kell alkalmazni.</p>
        <div class="callout"><b>Kapcsolódás:</b> az ionos egyenletrendezés részletesebben a <a href="#/tananyag/kemiai-valtozasok">Kémiai átalakulások</a> leckében található; a továbbiakban ezeket a félreakciókat elektródfolyamatokként használjuk.</div>
      `,
      commonMistakes: [
        { mistake: "Az oxidálószert és a redukálószert felcserélik.", why: "Az oxidálószer maga redukálódik (elektront vesz), a redukálószer oxidálódik (elektront ad)." },
        { mistake: "A peroxidokban az oxigén oxidációs számát −II-nek veszik.", why: "H₂O₂-ben és peroxidokban az oxigén oxidációs száma −I, mert az O−O kötésben nincs elektroneltolódás." },
        { mistake: "A félreakciók összeadásakor nem egyenlítik ki az elektronokat.", why: "Az elektronoknak meg kell egyezniük: a leadott és felvett elektronok száma megegyezik, különben a töltésmérleg nem stimmel." }
      ],
      summary: [
        "Oxidáció = elektronleadás, oxidációs szám nő; redukció = elektronfelvétel, oxidációs szám csökken.",
        "Az oxidálószer redukálódik, a redukálószer oxidálódik.",
        "Az oxidációs számok összege molekulában 0, ionban a töltés.",
        "A félreakciókban az elektron- és töltésmérleget egyaránt ellenőrizzük.",
        "MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O."
      ],
      selfCheck: [
        "Mi történik a vas oxidációs számával a Fe²⁺ → Fe³⁺ átalakulásban?",
        "Melyik a redukálószer a Zn + Cu²⁺ → Zn²⁺ + Cu reakcióban?",
        "Mekkora a kén oxidációs száma a SO₄²⁻ ionban?",
        "Hogyan ellenőrizzük a félreakció helyességét?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.8 Elektrokémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Redoxi folyamatok iránya, elektródfolyamatok." },
        { label: "Redoxi egyenletrendezés – SE, Beni Szabolcs", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ionos redoxi egyenletek." },
        { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oxidációs számok és félreakciók." }
      ]
    },
    {
      id: "elektrokemia-l2",
      title: "Standardpotenciál és az elektrokémiai sor",
      minutes: 26,
      objectives: [
        "Értelmezni a standardpotenciál (E°, ε°) fogalmát és a hivatkozási elektródot.",
        "Kiszámítani az elektromotoros erőt két félcella potenciáljából.",
        "Az elektrokémiai sor alapján megbecsülni egy redoxireakció irányát."
      ],
      prerequisites: ["elektrokemia-l1 – oxidáció és redukció", "Termokémia – ΔH és spontaneitás"],
      html: `
        <p>A redoxireakciók „erejét” a <b>standardpotenciál</b> méri. Jele a nemzetközi irodalomban E°, a magyar követelményben gyakran ε° (epszilon), mértékegysége <b>V (volt)</b>. A potenciált egy félcella <i>redukciós</i> hajlamaként definiáljuk, a standard hidrogénelektródhoz (SHE) viszonyítva, amelynek ε° = 0,00 V.</p>
        <div class="formula-block">EMF = ε<sub>katód</sub> − ε<sub>anód</sub> = E°<sub>cella</sub> = E°(redukció) − E°(oxidáció)</div>
        <div class="step-list">
          <div>1. <b>Standard körülmények:</b> 25 °C, 1 mol/dm³ ionkoncentráció, gázoknál 101 kPa, tiszta szilárd/folyékony fázis.</div>
          <div>2. Minél <b>nagyobb</b> a (redukciós) standardpotenciál, annál erősebb oxidálószer a részecske: annál szívesebben vesz fel elektront. Pl. F₂/F⁻: +2,87 V; Cu²⁺/Cu: +0,34 V; Zn²⁺/Zn: −0,76 V.</div>
          <div>3. Minél <b>kisebb</b> (negatívabb) a potenciál, annál erősebb redukálószer az adott fém: Zn, Mg, Na könnyen oxidálódnak.</div>
          <div>4. Az <b>elektrokémiai sor</b> a potenciálok növekvő sorrendje: K, Na, Mg, Zn, Fe, Ni, H, Cu, Ag, Au. A bal oldali fémek képesek redukálni a jobb oldali fémek ionjait.</div>
          <div>5. Ha EMF &gt; 0, a reakció <b>spontán</b> (a szokásos irányban lejátszódik). Ha EMF &lt; 0, a reakció fordított irányban spontán. Az EMF és a szabad energia kapcsolata: ΔG° = −z·F·E°.</div>
          <div>6. A félcella potenciálját <b>nem szorozzuk</b> az együtthatóval: a 2Cu²⁺ + 4e⁻ → 2Cu potenciálja is +0,34 V marad, mert intenzív mennyiség.</div>
        </div>
        <h4>Kidolgozott példa – Daniell-elem feszültsége</h4>
        <div class="step-list">
          <div><b>Adatok:</b> ε°(Zn²⁺/Zn) = −0,76 V; ε°(Cu²⁺/Cu) = +0,34 V.</div>
          <div><b>Összefüggés:</b> EMF = ε<sub>katód</sub> − ε<sub>anód</sub>, ahol a katód a nagyobb potenciálú félcella.</div>
          <div><b>Átrendezés:</b> katód = Cu²⁺/Cu (+0,34 V), anód = Zn²⁺/Zn (−0,76 V).</div>
          <div><b>Behelyettesítés:</b> EMF = 0,34 − (−0,76) = 0,34 + 0,76.</div>
          <div><b>Mértékegység-ellenőrzés:</b> V − V = V. ✔</div>
          <div><b>Kerekítés:</b> EMF = 1,10 V.</div>
          <div><b>Értelmezés:</b> a cink oxidálódik (anód), a réz kiválik (katód); a reakció Zn + Cu²⁺ → Zn²⁺ + Cu spontán, és legfeljebb 1,10 V feszültséget ad.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> az ε° értékeket az együtthatókkal szorozzák, vagy mindig az első félcellát vonják ki a másikból. A potenciál intenzív mennyiség: nem szorzunk, és a katód (nagyobb ε°) mindig a kivonandó tag.</div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény az elektrokémiai ismereteket „redoxi folyamatok irányának becslésére” is használja: ha ismerjük a standardpotenciálokat, eldönthetjük, hogy egy fém oldani fog-e egy adott sóoldatot. Pl. a vas (ε° = −0,44 V) kiváltja a rezet a CuSO₄-oldatból (ε° = +0,34 V), de nem váltja ki a cinket.</p>
        <div class="callout"><b>Kapcsolódás:</b> a spontaneitás és a ΔG közötti kapcsolat a <a href="#/tananyag/termokemia">Termokémia</a> témakörébe vezet vissza; a fémek reakciókészségi sorával való összehasonlítás az <a href="#/tananyag/femek">Fémek</a> leckében található.</div>
      `,
      commonMistakes: [
        { mistake: "A félcella potenciálját megszorozzák az együtthatóval.", why: "A potenciál intenzív mennyiség, független a félreakció együtthatóitól." },
        { mistake: "A negatívabb potenciálú félcellát választják katódnak.", why: "A katód a nagyobb (pozitívabb) redukciós potenciálú elektród, ahol a redukció történik." },
        { mistake: "A standardpotenciált minden koncentrációra érvényesnek tartják.", why: "A standardpotenciál 1 mol/dm³-re vonatkozik; ettől eltérő koncentrációnál a Nernst-egyenletet kell használni." }
      ],
      summary: [
        "A standardpotenciál a félcella redukciós hajlama, referenciája a hidrogénelektród (0,00 V).",
        "Nagy ε° = erős oxidálószer; kis (negatív) ε° = erős redukálószer.",
        "EMF = ε_katód − ε_anód; pozitív EMF esetén spontán a reakció.",
        "ΔG° = −z·F·E°.",
        "A potenciálokat nem szorozzuk az együtthatókkal."
      ],
      selfCheck: [
        "Mi a standard hidrogénelektród potenciálja?",
        "Hogyan számoljuk az EMF-et két ε°-értékből?",
        "Melyik félcella lesz a katód a Zn/Cu elemnél?",
        "Miért nem szorozzuk az ε°-t az együtthatóval?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.8 Elektrokémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "EMF = εkatód − εanód; standardpotenciálokból való számítás." },
        { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elektrokémiai sor, standardpotenciálok." },
        { label: "Elektrokémiai számítások – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "EMF-számítási példák." }
      ]
    },
    {
      id: "elektrokemia-l3",
      title: "Galvánelem, Daniell-elem és cellajelölés",
      minutes: 24,
      objectives: [
        "Felépíteni a Daniell-elemet és megnevezni az elektródokat.",
        "Értelmezni a sóhíd szerepét és az elektron-/ionáramlás irányát.",
        "Felírni egy galvánelem cellajelölését."
      ],
      prerequisites: ["elektrokemia-l2 – standardpotenciál", "Oldatok – elektrolitok, ionok"],
      html: `
        <p>A <b>galvánelem</b> olyan berendezés, amelyben egy spontán redoxireakció két félcellára bontva <b>elektromos áramot</b> hoz létre. A klasszikus példa a <b>Daniell-elem</b>: egy cinkrúd cink-szulfát-oldatban, egy rézrúd réz-szulfát-oldatban, a két oldatot sóhíd köti össze.</p>
        <div class="step-list">
          <div>1. <b>Anód (−):</b> a cinkrúd. Zn(s) → Zn²⁺(aq) + 2e⁻ – oxidáció, a cink oldódik, tömege csökken. Az elektronok a külső vezetéken a réz felé áramlanak.</div>
          <div>2. <b>Katód (+):</b> a rézrúd. Cu²⁺(aq) + 2e⁻ → Cu(s) – redukció, réz rakódik le, a kék oldat halványodik, a rúd tömege nő.</div>
          <div>3. <b>A sóhíd</b> (pl. KCl-oldattal átitatott szűrőpapír vagy agar) ionokat vezet: K⁺ a katódhoz, Cl⁻ az anódhoz vándorol. Így megakadályozza a töltések felhalmozódását, és lezárja az áramkört anélkül, hogy a két oldatot összekeverné.</div>
          <div>4. <b>Összreakció:</b> Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). A feszültség standard körülmények között 1,10 V.</div>
          <div>5. <b>Cellajelölés:</b> bal oldalon az anód, jobbon a katód; egy függőleges vonal a fázishatárt, kettős vonal a sóhidat jelöli: Zn(s) | Zn²⁺(aq, 1 M) || Cu²⁺(aq, 1 M) | Cu(s).</div>
        </div>
        <div class="formula-block">Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s) &nbsp;&nbsp; E° = 1,10 V</div>
        <h4>Kidolgozott példa – ezüst–réz elem</h4>
        <div class="step-list">
          <div><b>Adatok:</b> ε°(Ag⁺/Ag) = +0,80 V; ε°(Cu²⁺/Cu) = +0,34 V; Cu(s) | Cu²⁺(aq) || Ag⁺(aq) | Ag(s).</div>
          <div><b>Összefüggés:</b> az anód a kisebb, a katód a nagyobb potenciálú félcella; EMF = ε<sub>katód</sub> − ε<sub>anód</sub>.</div>
          <div><b>Átrendezés:</b> anód: Cu → Cu²⁺ + 2e⁻; katód: 2Ag⁺ + 2e⁻ → 2Ag (az ezüstfélreakciót 2-vel szorozzuk az elektronmérleg miatt).</div>
          <div><b>Behelyettesítés:</b> EMF = 0,80 − 0,34 = 0,46 V; összreakció: Cu + 2Ag⁺ → Cu²⁺ + 2Ag.</div>
          <div><b>Mértékegység-ellenőrzés:</b> V − V = V; a potenciált nem szoroztuk a 2-vel. ✔</div>
          <div><b>Kerekítés:</b> E° = 0,46 V.</div>
          <div><b>Értelmezés:</b> a réz oxidálódik, az ezüst kiválik; a cellajelölés bal oldalán a réz (anód), jobbon az ezüst (katód) áll.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a cellajelölésben a katódot írják balra, vagy az anódot jelölik „+”-ként. <b>Galvánelemben</b> az anód negatív (elektronforrás), a katód pozitív. <b>Elektrolízisben</b> viszont a katód negatív (a tápegységhez csatlakozik), az anód pozitív – a két esetet nem szabad összekeverni.</div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény a Daniell-elemet és az elektródokat kulcsfogalomként kezeli. Emellett a gyakorlatban számos galvánelem létezik: a lúgos mangáncella, a lítium-ion akkumulátor és az üzemanyagcella (pl. H₂/O₂), amelyeknél az elektródfolyamatok hasonló elven alapulnak.</p>
      `,
      commonMistakes: [
        { mistake: "A sóhíd szerepét úgy értelmezik, hogy „összekeveri az oldatokat”.", why: "A sóhíd ionokat vezet anélkül, hogy a két oldatot jelentősen összekeverné; célja a töltésmérleg fenntartása." },
        { mistake: "Galvánelemben a katódot negatívnak tartják.", why: "Galvánelemben az anód negatív (elektronokat bocsát ki), a katód pozitív. Elektrolízisben fordított a csatlakozás." },
        { mistake: "Az ezüst félreakció megszorzásakor a potenciált is megszorozzák.", why: "A potenciál intenzív mennyiség; az elektronmérleg miatt csak az együtthatókat szorozzuk." }
      ],
      summary: [
        "A galvánelem spontán redoxireakció energiáját alakítja áramká.",
        "Daniell-elem: Zn-anód (−), Cu-katód (+), EMF = 1,10 V.",
        "A sóhíd ionokat vezet és fenntartja a töltésmérleget.",
        "A cellajelölésben balra az anód, jobbra a katód kerül: Zn | Zn²⁺ || Cu²⁺ | Cu.",
        "Az összreakció: Zn + Cu²⁺ → Zn²⁺ + Cu."
      ],
      selfCheck: [
        "Melyik elektródon megy végbe oxidáció a Daniell-elemben?",
        "Miért kell a sóhíd?",
        "Hogyan írjuk a Daniell-elem cellajelölését?",
        "Mekkora a Cu/Ag elem standard feszültsége?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.8 Elektrokémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Galvánelem, Daniell-elem, elektródok." },
        { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Daniell-elem felépítése és működése." },
        { label: "Elektrokémiai számítások – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Cellajelölés és EMF." }
      ]
    },
    {
      id: "elektrokemia-l4",
      title: "Nernst-egyenlet és koncentrációs elem",
      minutes: 28,
      objectives: [
        "Használni a Nernst-egyenletet nem standard koncentrációk esetén.",
        "Kiszámítani egy galvánelem feszültségét adott ionkoncentrációknál.",
        "Felismerni és számolni a koncentrációs elemet."
      ],
      prerequisites: ["elektrokemia-l3 – Daniell-elem", "Egyensuly – reakcióhányados Q", "Gázok – R = 8,314 J/(mol·K)"],
      html: `
        <p>A standardpotenciál csak 1 mol/dm³ koncentrációra igaz. Ha az ionok koncentrációja eltér, a feszültséget a <b>Nernst-egyenlet</b> adja:</p>
        <div class="formula-block">E = E° − (R·T)/(z·F) · ln Q &nbsp;&nbsp; R = 8,314 J/(mol·K), F = 96485 C/mol<br>25 °C-on: E = E° − (0,0592 V / z) · lg Q</div>
        <p>A <b>Q reakcióhányados</b> ugyanúgy írható fel, mint az egyensúlyi állandó, de a <i>pillanatnyi</i> koncentrációkkal: a termékek koncentrációi a számlálóban, a reagenseké a nevezőben, az együtthatók kitevőként. Egyensúlyban Q = K és E = 0.</p>
        <div class="step-list">
          <div>1. A 0,0592 V állandó így adódik: (2,303·R·T)/F = (2,303·8,314·298)/96485 ≈ 0,0592 V (25 °C).</div>
          <div>2. A <b>z</b> a teljes cellareakcióban átadott elektronok száma (pl. Zn + Cu²⁺ → Zn²⁺ + Cu esetén z = 2).</div>
          <div>3. Ha Q &lt; 1, akkor lg Q &lt; 0, így E &gt; E°: a feszültség a standardnál nagyobb. Ha Q &gt; 1, E &lt; E°.</div>
          <div>4. <b>Koncentrációs elem:</b> ugyanaz az elektródpa két különböző koncentrációval (pl. Cu | Cu²⁺(0,0100 M) || Cu²⁺(1,00 M) | Cu). Ilyenkor E° = 0, és a feszültség csak a koncentrációarányból származik: E = (0,0592/z)·lg(c<sub>koncentrált</sub>/c<sub>híg</sub>). A koncentráltabb oldal a katód.</div>
          <div>5. A hőmérsékletet kelvinben kell behelyettesíteni (T/K = t/°C + 273,15).</div>
        </div>
        <h4>Kidolgozott példa 1 – Daniell-elem nem standard koncentrációval</h4>
        <div class="step-list">
          <div><b>Adatok:</b> Zn(s) | Zn²⁺(0,100 M) || Cu²⁺(1,00 M) | Cu(s); E° = 1,10 V; z = 2; T = 298 K; R = 8,314; F = 96485.</div>
          <div><b>Összefüggés:</b> E = E° − (0,0592/z)·lg Q; Q = [Zn²⁺]/[Cu²⁺].</div>
          <div><b>Átrendezés:</b> Q = 0,100/1,00 = 0,100.</div>
          <div><b>Behelyettesítés:</b> E = 1,10 − (0,0592/2)·lg(0,100) = 1,10 − 0,0296·(−1) = 1,10 + 0,0296.</div>
          <div><b>Mértékegység-ellenőrzés:</b> (J/(mol·K)·K)/(C/mol) = J/C = V; a lg argumentuma koncentrációarány (dimenzionálatlan). ✔</div>
          <div><b>Kerekítés:</b> E ≈ 1,13 V.</div>
          <div><b>Értelmezés:</b> a kisebb Zn²⁺-koncentráció miatt a reakció „arrébb” van az egyensúlytól, ezért a feszültség kicsit nagyobb a standardnál.</div>
        </div>
        <h4>Kidolgozott példa 2 – koncentrációs elem</h4>
        <div class="step-list">
          <div><b>Adatok:</b> Cu(s) | Cu²⁺(0,0100 M) || Cu²⁺(1,00 M) | Cu(s); z = 2; E° = 0 V.</div>
          <div><b>Összefüggés:</b> E = (0,0592/2)·lg(c<sub>katód</sub>/c<sub>anód</sub>).</div>
          <div><b>Átrendezés:</b> a koncentráltabb oldal a katód (ott történik redukció).</div>
          <div><b>Behelyettesítés:</b> E = 0,0296·lg(1,00/0,0100) = 0,0296·lg 100 = 0,0296·2.</div>
          <div><b>Mértékegység-ellenőrzés:</b> V · dimenzionálatlan = V. ✔</div>
          <div><b>Kerekítés:</b> E = 0,0592 V ≈ 59,2 mV.</div>
          <div><b>Értelmezés:</b> a koncentrációk kiegyenlítésére irányuló folyamat hajtja az áramot; ilyen elemet használnak például pH-mérők referenciaelemeinél és érzékelőkben.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a Q-t a cellajelölés sorrendjéből „visszafelé” írják fel. Q-t mindig az <b>összreakcióra</b> kell felírni (termékek/reagensek), függetlenül attól, melyik félcella van balra. A Zn/Cu elemnél Q = [Zn²⁺]/[Cu²⁺].</div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény emelt szintjén a Nernst-egyenlet és a koncentrációs elem kifejezetten szerepel. <b>Emelt szinten túl:</b> a φ = φ° + (RT/zF)ln c egy elektród potencialjának koncentrációfüggése, amelyből az üvegelektródos pH-mérés elve is megérthető.</p>
      `,
      commonMistakes: [
        { mistake: "A Nernst-egyenletben a koncentrációkat nem az együttható hatalmára emelik.", why: "A Q reakcióhányados felírása ugyanaz, mint a K-é: a kitevők a sztöchiometriai együtthatók." },
        { mistake: "A hőmérsékletet °C-ban helyettesítik be az R·T tagba.", why: "Az R = 8,314 J/(mol·K)hez kelvinben kell mérni a hőmérsékletet (298 K 25 °C-on)." },
        { mistake: "Koncentrációs elemnél a híg oldalt tekintik katódnak.", why: "A koncentráltabb oldal a katód: ott a redukció csökkenti az ionkoncentrációt, így a két oldal kiegyenlítődik." }
      ],
      summary: [
        "Nernst: E = E° − (RT/zF)·ln Q; 25 °C-on E = E° − (0,0592/z)·lg Q.",
        "Q a pillanatnyi koncentrációkból számolt reakcióhányados.",
        "Egyensúlyban Q = K és E = 0.",
        "Q < 1 esetén a feszültség nagyobb a standardnál.",
        "Koncentrációs elemnél E° = 0, a feszültséget a koncentrációarány adja."
      ],
      selfCheck: [
        "Hogyan számoljuk a 0,0592 V állandót?",
        "Mi a Q a Zn + Cu²⁺ → Zn²⁺ + Cu reakcióra?",
        "Melyik oldal a katód a koncentrációs elemben?",
        "Mi történik a feszültséggel az egyensúly közelében?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.8 Elektrokémia (emelt)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nernst-egyenlet, koncentrációs elem." },
        { label: "Elektrokémiai számítások – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nernst-számítások." },
        { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nem standard körülmények, koncentrációs elem." }
      ]
    },
    {
      id: "elektrokemia-l5",
      title: "Elektrolízis és a Faraday-törvények",
      minutes: 30,
      objectives: [
        "Megkülönböztetni az elektrolízist a galvánelemtől, és megnevezni az elektródafolyamatokat.",
        "Alkalmazni a Q = I·t és n = Q/(z·F) összefüggéseket.",
        "Kiszámítani az elektrolízissel kivált anyag tömegét vagy térfogatát."
      ],
      prerequisites: ["elektrokemia-l1 – félreakciók", "Anyagmennyiség – n = m/M, V = n·Vₘ", "elektrokemia-l3 – anód és katód"],
      html: `
        <p>Az <b>elektrolízis</b> nem spontán redoxireakció, amelyet külső áramforrással kényszerítünk végbe. A galvánelemmel ellentétben itt a <b>katód negatív</b> (a tápegység negatív sarkához csatlakozik), az <b>anód pozitív</b>.</p>
        <div class="formula-block">Katód (−): redukció &nbsp;&nbsp; Anód (+): oxidáció<br>Q = I · t &nbsp;&nbsp; n(e⁻) = Q/F &nbsp;&nbsp; n(anyag) = Q/(z·F) &nbsp;&nbsp; m = n·M</div>
        <div class="step-list">
          <div>1. <b>Faraday I. törvénye:</b> a kivált anyag tömege arányos az átmenő töltéssel: m = k·I·Δt, ahol k = M/(z·F) az elektrokémiai ekvivalens.</div>
          <div>2. <b>Faraday II. törvénye:</b> azonos töltés hatására a kivált anyagok anyagmennyisége fordítva arányos az elektronok számával (z-vel): n = Q/(z·F).</div>
          <div>3. <b>F = 96485 C/mol</b> (egy mól elektron töltése). A hivatalos követelmény 96500 C/mol-t ír; a különbség 0,015%, a feladatban megadott értéket használjuk.</div>
          <div>4. Az időt <b>másodpercre</b>, az áramot <b>amperre</b> kell átváltani: Q = I(A)·t(s), 1 A·s = 1 C.</div>
          <div>5. A <b>z</b> az egy anyagdarabra (pl. 1 mol Cu-ra) jutó elektronok száma: Cu²⁺ + 2e⁻ → Cu → z = 2; Ag⁺ + e⁻ → Ag → z = 1; Al³⁺ + 3e⁻ → Al → z = 3.</div>
          <div>6. Vizes oldatokban a víz és a só ionjai is szerepelnek: pl. NaCl-oldatban a katódon H₂ fejlődik (2H₂O + 2e⁻ → H₂ + 2OH⁻), az anódon tömény oldatban Cl₂ (2Cl⁻ → Cl₂ + 2e⁻), híg oldatban inkább O₂ keletkezik.</div>
        </div>
        <h4>Kidolgozott példa – réz kiváltatása</h4>
        <div class="step-list">
          <div><b>Adatok:</b> I = 2,00 A; t = 15,0 perc = 900 s; Cu²⁺ + 2e⁻ → Cu; M(Cu) = 63,5 g/mol; F = 96485 C/mol.</div>
          <div><b>Összefüggések:</b> Q = I·t; n(e⁻) = Q/F; n(Cu) = n(e⁻)/2; m = n·M.</div>
          <div><b>Átrendezés:</b> m = (I·t·M)/(z·F).</div>
          <div><b>Behelyettesítés:</b> Q = 2,00·900 = 1800 C; n(e⁻) = 1800/96485 = 0,0187 mol; n(Cu) = 0,0187/2 = 0,00933 mol; m = 0,00933·63,5 = 0,592 g.</div>
          <div><b>Mértékegység-ellenőrzés:</b> A·s = C; C/(C/mol) = mol; mol·g/mol = g. ✔</div>
          <div><b>Kerekítés:</b> m ≈ 0,592 g (3 értékes jegy).</div>
          <div><b>Értelmezés:</b> a katódon 0,592 g réz válik ki; az áramkörben 1800 C töltés haladt át.</div>
        </div>
        <h4>Kidolgozott példa – hidrogén fejlődése víz elektrolízisekor</h4>
        <div class="step-list">
          <div><b>Adatok:</b> I = 1,00 A; t = 30,0 perc = 1800 s; 2H₂O + 2e⁻ → H₂ + 2OH⁻ (z = 2); Vₘ = 24,5 dm³/mol (25 °C).</div>
          <div><b>Összefüggések:</b> Q = I·t; n(H₂) = Q/(2F); V = n·Vₘ.</div>
          <div><b>Átrendezés:</b> V = (I·t·Vₘ)/(2F).</div>
          <div><b>Behelyettesítés:</b> Q = 1,00·1800 = 1800 C; n(H₂) = 1800/(2·96485) = 0,00933 mol; V = 0,00933·24,5 = 0,229 dm³.</div>
          <div><b>Mértékegység-ellenőrzés:</b> C/(C/mol) = mol; mol·dm³/mol = dm³. ✔</div>
          <div><b>Kerekítés:</b> V ≈ 0,229 dm³ = 229 cm³.</div>
          <div><b>Értelmezés:</b> a katódon hidrogén, az anódon oxigén fejlődik; a H₂ és O₂ térfogataránya 2:1.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a percet nem váltják másodpercre, vagy a z-t (az elektronok számát) elhanyagolják. A Q = I·t-ben t csak másodperc lehet, és pl. Cu²⁺-nál a kivált réz anyagmennyisége <i>fele</i> az elektronokénak.</div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény emelt szintjén a Faraday-törvényt (m = k·I·Δt, F = Q/n<sub>e</sub>) kifejezetten alkalmazni kell a sztöchiometriai számításokban, megadott vagy kikövetkeztethető elektródfolyamatokra.</p>
        <div class="callout"><b>Kapcsolódás:</b> a moláris tömeg az <a href="#/tananyag/anyagmennyiseg">anyagmennyiség</a> leckében, a gázok moláris térfogata és a parciális nyomás a <a href="#/tananyag/gazok">Gázok</a> témakörben, a vizes oldatok ionjainak viselkedése az <a href="#/tananyag/oldatok">Oldatok</a> leckében található.</div>
      `,
      commonMistakes: [
        { mistake: "Az időt percben hagyják a Q = I·t számításban.", why: "Az amper · másodperc = coulomb, ezért az időt mindig másodpercre kell átváltani (15 perc = 900 s)." },
        { mistake: "A z értékét figyelmen kívül hagyják.", why: "A kivált anyag anyagmennyisége n = Q/(z·F); Cu²⁺-nál z = 2, Al³⁺-nál z = 3." },
        { mistake: "Elektrolízisben a katódot pozitívnak tartják.", why: "Elektrolízisben a katód a negatív sarok (redukció), az anód a pozitív (oxidáció) – ez fordított a galvánelemhez képest." }
      ],
      summary: [
        "Elektrolízis: nem spontán folyamat, külső áram hajtja; katód negatív, anód pozitív.",
        "Q = I·t (A·s = C); az időt másodpercben mérjük.",
        "n(e⁻) = Q/F; F = 96485 C/mol (követelmény: 96500 C/mol).",
        "n(anyag) = Q/(z·F); m = n·M.",
        "Vizes NaCl-oldatban: katódon H₂ + OH⁻, anódon Cl₂ (tömény) vagy O₂ (híg)."
      ],
      selfCheck: [
        "Mi a különbség a galvánelem és az elektrolízis között?",
        "Mekkora töltés halad át 2 A árammal 10 perc alatt?",
        "Miért kell a z-vel osztani?",
        "Melyik anyag válik ki a CuSO₄-oldat katódján?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.8 Elektrokémia (emelt)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Faraday-törvények: m = k·I·Δt, F = Q/ne = 96500 C/mol." },
        { label: "Elektrokémiai számítások – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Faraday-számítások." },
        { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elektrolízis és elektródfolyamatok." }
      ]
    },
    {
      id: "elektrokemia-l6",
      title: "Ipari elektrokémiai eljárások és korrózió",
      minutes: 22,
      objectives: [
        "Bemutatni a klóralkáli eljárás, az alumíniumgyártás és a rézfinomítás elektródfolyamatait.",
        "Ipari méretű Faraday-számítást végezni.",
        "Magyarázni a korrózió elektrokémiai jellegét és a védelmi módszereket."
      ],
      prerequisites: ["elektrokemia-l5 – elektrolízis és Faraday", "Fémek – korrózió", "Halogénelemek – klór"],
      html: `
        <p>Az elektrokémia nemcsak laboratóriumi érdekesség: a fémek nagy részét elektrolízissel állítják elő vagy finomítják, és számos vegyipari alapanyag (klór, NaOH, hidrogén) is elektrolízissel készül.</p>
        <div class="formula-block">2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂<br>m = (I·t·M)/(z·F) &nbsp;&nbsp; F = 96485 C/mol</div>
        <div class="step-list">
          <div>1. <b>Klóralkáli eljárás:</b> tömény NaCl-oldat elektrolízise. Anód (+): 2Cl⁻ → Cl₂ + 2e⁻. Katód (−): 2H₂O + 2e⁻ → H₂ + 2OH⁻. Összesen: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂. A Na⁺ nem redukálódik vizes oldatban, mert a víz könnyebben vesz fel elektront.</div>
          <div>2. <b>Alumíniumgyártás (Hall–Héroult):</b> az Al₂O₃-at olvadt kriolitban (Na₃AlF₆) oldják, így vezetővé válik az olvadék. Katód: Al³⁺ + 3e⁻ → Al; anód (szén): 2O²⁻ + C → CO₂ + 4e⁻. A szénanód fogy, ezért cserélni kell. z = 3.</div>
          <div>3. <b>Rézfinomítás:</b> a nyers réz az anód (+), a tiszta réz a katód (−), az elektrolit CuSO₄ + H₂SO₄. Anód: Cu → Cu²⁺ + 2e⁻; katód: Cu²⁺ + 2e⁻ → Cu. A nemesfémek (Ag, Au) az anódiszapadékba kerülnek.</div>
          <div>4. <b>Galvanizálás, anodizálás:</b> tárgyakat elektrolitikusan vonnak be (pl. cink, nikkel, króm), illetve alumíniumon oxidréteget hoznak létre.</div>
          <div>5. <b>Korrózió:</b> a vas rozsdásodása is elektrokémiai folyamat: a nedves levegőn lokális galvánelemek keletkeznek. Anód: Fe → Fe²⁺ + 2e⁻; katód: O₂ + 2H₂O + 4e⁻ → 4OH⁻. Védelem: festés, galvanizálás, áldozóanód (cink) vagy külső árammal történő katódos védelem.</div>
        </div>
        <h4>Kidolgozott példa – ipari alumíniumgyártás</h4>
        <div class="step-list">
          <div><b>Adatok:</b> I = 100 kA = 1,00·10⁵ A; t = 24,0 óra = 86400 s; Al³⁺ + 3e⁻ → Al (z = 3); M(Al) = 27,0 g/mol; F = 96485 C/mol.</div>
          <div><b>Összefüggések:</b> Q = I·t; n(Al) = Q/(3F); m = n·M.</div>
          <div><b>Átrendezés:</b> m = (I·t·M)/(3F).</div>
          <div><b>Behelyettesítés:</b> Q = 1,00·10⁵ · 86400 = 8,64·10⁹ C; n(e⁻) = 8,64·10⁹/96485 ≈ 89547 mol; n(Al) = 89547/3 ≈ 29849 mol; m = 29849·27,0 = 805926 g.</div>
          <div><b>Mértékegység-ellenőrzés:</b> A·s = C; C/(C/mol) = mol; mol·g/mol = g; 1000 g = 1 kg. ✔</div>
          <div><b>Kerekítés:</b> m ≈ 806 kg alumínium naponta.</div>
          <div><b>Értelmezés:</b> a hatalmas áram ellenére a z = 3 és a kis moláris tömeg miatt „csak” néhány száz kilogramm alumínium keletkezik; a folyamat ezért rendkívül energiaigényes.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a klóralkáli eljárásnál a nátrium kiválását várják a katódon. Vizes oldatban a víz redukálódik könnyebben (ε° = −0,83 V) mint a Na⁺ (−2,71 V), ezért H₂ és OH⁻ keletkezik, NaOH-oldat marad vissza. Fémnátriumot csak <i>olvadt</i> NaCl-ból lehet előállítani (Downs-cellában).</div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény az ipari eljárások mellett a redoxi irányának becslését is megkívánja. A gyakorlatban a elektródfolyamatok sorrendjét a standardpotenciálok és a <b>túlfeszültség</b> (overpotential) együtt határozzák meg – ez utóbbi magyarázza, hogy pl. vizes NaCl-oldatban miért nem mindig a termodinamikailag várható termék keletkezik.</p>
      `,
      commonMistakes: [
        { mistake: "A klóralkáli eljárásnál nátriumfém kiválását írják a katódra.", why: "Vizes oldatban a víz redukálódik: 2H₂O + 2e⁻ → H₂ + 2OH⁻; NaOH keletkezik." },
        { mistake: "Az alumíniumgyártásnál z = 2-vel számolnak.", why: "Al³⁺ + 3e⁻ → Al, tehát z = 3." },
        { mistake: "A korróziót pusztán kémiai reakciónak tekintik.", why: "A vas rozsdásodása lokális galvánelemekben zajlik: vas oxidálódik, oxigén redukálódik." }
      ],
      summary: [
        "Klóralkáli: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂.",
        "Alumínium: olvadt kriolitban Al³⁺ + 3e⁻ → Al, z = 3.",
        "Rézfinomítás: nyers réz az anód, tiszta réz a katód.",
        "A korrózió elektrokémiai folyamat; védelem: bevonat, áldozóanód, katódos védelem.",
        "Ipari számításnál a Q = I·t, n = Q/(zF), m = n·M láncot használjuk."
      ],
      selfCheck: [
        "Mi keletkezik a klóralkáli eljárás katódján?",
        "Miért használnak kriolitot az alumíniumgyártásban?",
        "Mekkora z-vel számolunk az alumíniumnál?",
        "Hogyan védi a cinkbevonat a vasat a korróziótól?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.8 Elektrokémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ipari eljárások, elektrolízis, Faraday-törvények." },
        { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ipari elektrolízis és korrózió." },
        { label: "Fémek és vegyületeik – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Korrózió és védelem." }
      ]
    }
  ],
  examTips: [
    "Az oxidálószer redukálódik, a redukálószer oxidálódik – a félreakcióban az elektronok helye könnyen ellenőrizhető.",
    "A standardpotenciált (ε°, E°) nem szorozzuk az együtthatóval; csak az elektronmérleg miatti együtthatókat szorozzuk.",
    "EMF = ε_katód − ε_anód; ha negatív, a reakció a felírt irányban nem spontán.",
    "A galvánelemben az anód negatív, az elektrolízisben az anód pozitív – két külön szabály, ne keverd össze.",
    "A Nernst-egyenletben T-t kelvinben mérd; 25 °C-on a 0,0592 V/z együttható használható.",
    "A Q-t mindig az összreakcióra írd fel: termékek/reagensek, együtthatók kitevőként.",
    "A Faraday-számításnál az időt másodpercre, az áramot amperre váltod; 1 A·s = 1 C.",
    "A hivatalos követelmény 96500 C/mol-t ír, a pontosabb érték 96485 C/mol – ha a feladat ad értéket, azt használd."
  ],
  keyTerms: [
    { term: "oxidáció", def: "Elektronleadás; az oxidációs szám nő." },
    { term: "redukció", def: "Elektronfelvétel; az oxidációs szám csökken." },
    { term: "oxidációs szám", def: "Az a látszólagos töltés, amelyet az atom ionos kötések feltételezésével kapna." },
    { term: "standardpotenciál (E°, ε°)", def: "A félcella redukciós hajlama a hidrogénelektródhoz képest, V-ban." },
    { term: "elektrokémiai sor", def: "A félcellák standardpotenciáljának növekvő sorrendje." },
    { term: "elektromotoros erő (EMF)", def: "A galvánelem feszültsége: EMF = ε_katód − ε_anód." },
    { term: "galvánelem", def: "Spontán redoxireakció energiáját elektromos árammá alakító berendezés." },
    { term: "anód", def: "Az oxidáció helye; galvánelemben negatív, elektrolízisben pozitív elektród." },
    { term: "katód", def: "A redukció helye; galvánelemben pozitív, elektrolízisben negatív elektród." },
    { term: "Daniell-elem", def: "Zn|Zn²⁺||Cu²⁺|Cu galvánelem, standard feszültsége 1,10 V." },
    { term: "sóhíd", def: "Ionokat vezető összeköttetés a két félcella között, amely fenntartja a töltésmérleget." },
    { term: "Nernst-egyenlet", def: "E = E° − (RT/zF)·ln Q; a koncentráció hatása a cellafeszültségre." },
    { term: "koncentrációs elem", def: "Azonos elektródokból de eltérő koncentrációjú félcellákból álló galvánelem." },
    { term: "elektrolízis", def: "Külső árammal hajtott, nem spontán redoxireakció." },
    { term: "Faraday-állandó (F)", def: "Egy mól elektron töltése: 96485 C/mol (a követelményben 96500 C/mol)." }
  ],
  flashcards: [
    { id: "ek-01", q: "Mi az oxidáció és a redukció?", a: "Oxidáció = elektronleadás (oxidációs szám nő); redukció = elektronfelvétel (oxidációs szám csökken)." },
    { id: "ek-02", q: "Mekkora a kén oxidációs száma a SO₄²⁻-ben?", a: "+VI, mert S + 4·(−II) = −II." },
    { id: "ek-03", q: "Mi az oxidálószer?", a: "Az a részecske, amely maga redukálódik (elektront vesz fel)." },
    { id: "ek-04", q: "Mi a standardpotenciál jele és mértékegysége?", a: "E° vagy ε°, volt (V); referencia a hidrogénelektród 0,00 V." },
    { id: "ek-05", q: "Hogyan számoljuk az EMF-et?", a: "EMF = ε_katód − ε_anód." },
    { id: "ek-06", q: "Mekkora a Daniell-elem standard feszültsége?", a: "0,34 − (−0,76) = 1,10 V." },
    { id: "ek-07", q: "Melyik elektród az anód a Daniell-elemben?", a: "A cinkrúd; ott Zn → Zn²⁺ + 2e⁻ oxidáció történik." },
    { id: "ek-08", q: "Mi a sóhíd szerepe?", a: "Ionokat vezet, fenntartja a töltésmérleget és lezárja az áramkört." },
    { id: "ek-09", q: "Hogyan írjuk a Daniell-elem cellajelölését?", a: "Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)." },
    { id: "ek-10", q: "Mi a Nernst-egyenlet 25 °C-on?", a: "E = E° − (0,0592 V/z)·lg Q." },
    { id: "ek-11", q: "Mi a Q a Zn + Cu²⁺ → Zn²⁺ + Cu reakcióra?", a: "Q = [Zn²⁺]/[Cu²⁺]." },
    { id: "ek-12", q: "Mi történik egyensúlyban a cellafeszültséggel?", a: "E = 0, mert Q = K." },
    { id: "ek-13", q: "Mi a Faraday-állandó értéke?", a: "F = 96485 C/mol (a követelmény 96500 C/mol-t ír)." },
    { id: "ek-14", q: "Hogyan számoljuk a kivált anyag tömegét?", a: "Q = I·t; n = Q/(z·F); m = n·M." },
    { id: "ek-15", q: "Mi történik a katódon CuSO₄-oldat elektrolízisekor?", a: "Cu²⁺ + 2e⁻ → Cu, réz rakódik le." },
    { id: "ek-16", q: "Mi keletkezik tömény NaCl-oldat elektrolízisekor?", a: "Anódon Cl₂, katódon H₂, az oldatban NaOH." }
  ],
  experiments: [
    {
      id: "ek-exp1",
      title: "Házi galvánelem rézből és cinkből",
      goal: "Egy egyszerű galvánelem összeállítása és feszültségének mérése.",
      tools: "Rézérme vagy rézlemez, cinkszög/cinklemez, citrom vagy sós vizes áztatott szivacs, kis LED vagy multiméter, két vezeték, csiszolópapír.",
      steps: [
        "Tisztítsuk meg a réz- és a cinkdarabot csiszolópapírral az oxidrétegtől.",
        "Szúrjuk mindkettőt a citromba (vagy helyezzük sós vizes szivacsra), egymástól távol.",
        "Kössük a multimétert a két fémre, és mérjük meg a feszültséget.",
        "Cseréljük fel a mérővezetékeket, és figyeljük meg a feszültség előjelének változását.",
        "Több elemet sorosan kapcsolva próbáljunk meg egy kis LED-et felizzatni."
      ],
      observation: "A multiméter kb. 0,8–1,1 V feszültséget mutat; a cink az anód (negatív), a réz a katód (pozitív).",
      explanation: "A cink oxidálódik (Zn → Zn²⁺ + 2e⁻), a rézfelületen a sav H⁺-ionjai redukálódnak (2H⁺ + 2e⁻ → H₂). Az elektronok a külső áramkörben a cinkről a rézre áramlanak.",
      equation: "Zn + 2H⁺ → Zn²⁺ + H₂",
      variables: "Független: a fémek anyaga; függő: a mért feszültség; kontrollált: az elektrolit és a hőmérséklet.",
      control: "Ugyanaz a két fém sós vízben: a feszültség hasonló, de a áramkészség más.",
      level: "otthon",
      reqLink: "4.8 Elektrokémia – galvánelem, elektródok",
      safety: "A kísérlet biztonságos, de a citromlevet és a sós vizet ne öntsük az elektromos mérőre; a vezetékeket ne érintsük össze hosszabb ideig. A féméleket óvatosan kezeljük.",
      video: { search: "citrom galvánelem réz cink feszültség mérés" }
    },
    {
      id: "ek-exp2",
      title: "Daniell-elem összeállítása és feszültségmérése",
      goal: "A klasszikus galvánelem működésének és a sóhíd szerepének vizsgálata.",
      tools: "Két főzőpohár, 1,0 M ZnSO₄ és 1,0 M CuSO₄ oldat, cink- és rézelektród, KCl-oldattal átitatott szűrőpapír (sóhíd), multiméter, vezetékek, védőszemüveg.",
      steps: [
        "Az egyik pohárba ZnSO₄-oldatot és cinklemezt, a másikba CuSO₄-oldatot és rézlemezt teszünk.",
        "A két oldatot a KCl-oldattal átitatott sóhíddal kötjük össze.",
        "A multimétert a két fémre kötjük, és feljegyezzük a feszültséget (kb. 1,10 V).",
        "A sóhíd kivételével megfigyeljük, ahogy a feszültség gyorsan leesik.",
        "Néhány perc működés után mérlegeljük a elektródokat: a cink könnyebb, a réz nehezebb lett."
      ],
      observation: "A multiméter kb. 1,1 V-ot mutat; a kék CuSO₄-oldat halványodik, a cink oldódik, a réz tömegnövekedést mutat.",
      explanation: "Anód: Zn → Zn²⁺ + 2e⁻; katód: Cu²⁺ + 2e⁻ → Cu. A sóhíd nélkül a töltések felhalmozódnának, és az áram megszűnne. Az összreakció Zn + Cu²⁺ → Zn²⁺ + Cu, E° = 1,10 V.",
      equation: "Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)",
      variables: "Független: a sóhíd jelenléte/hiánya; függő: a feszültség; kontrollált: az oldatok koncentrációja és hőmérséklete.",
      control: "Sóhíd nélküli felépítés a töltésmérleg szerepének igazolására.",
      level: "labor",
      reqLink: "4.8 Elektrokémia – Daniell-elem, EMF",
      safety: "Védőszemüveg kötelező; a CuSO₄ és ZnSO₄ oldatok mérgezőek, ne kerüljenek bőrre vagy szembe, és ne öntsük őket a lefolyóba. Csak tanár felügyeletével.",
      video: { search: "Daniell elem kísérlet sóhíd feszültség" }
    },
    {
      id: "ek-exp3",
      title: "Réz elektrolitikus kiváltatása – Faraday-törvény ellenőrzése",
      goal: "A kivált réz tömegéből a Faraday-törvény igazolása.",
      tools: "CuSO₄-oldat, két rézelektród vagy réz- és grafitelektród, dc tápegység (6–12 V), ampermérő, Stopper, analitikai mérleg, védőszemüveg",
      steps: [
        "Mérjük meg a katódnak szánt elektród tömegét.",
        "Merítsük mindkét elektródot CuSO₄-oldatba, és kössük a negatív sarokra a katódot.",
        "Kapcsoljuk be az áramot, jegyezzük az áramerősséget, és mérjünk 10,0 percet.",
        "Kapcsoljuk ki az áramot, óvatosan öblítsük le és szárítsuk meg a katódot, majd mérjük újra.",
        "A tömegnövekedésből és a Q = I·t-ből számoljuk F = Q·M/(z·m) értéket."
      ],
      observation: "A katód tömegnövekedést mutat, a rajta lévő réz rózsaszínű; a számolt F közelít a 96485 C/mol értékhez.",
      explanation: "Katód: Cu²⁺ + 2e⁻ → Cu. A kivált réz mennyisége arányos az átmenő töltéssel: m = I·t·M/(2F). Az eltéréseket a mellékreakciók és a mérési pontatlanság okozzák.",
      equation: "Cu²⁺ + 2e⁻ → Cu; Q = I·t; F = Q·M/(2·m)",
      variables: "Független: az áram erőssége; függő: a kivált réz tömege; kontrollált: az elektrolit koncentrációja, az idő, az elektródok felülete.",
      control: "Áram nélküli mérés: a katód tömege nem változik.",
      level: "labor",
      reqLink: "4.8 Elektrokémia – Faraday-törvények, elektrolízis",
      safety: "Bemutatóváltás: csak alacsony feszültségű dc forrás, védőszemüveg és kesztyű; a CuSO₄ mérgező. A mérleget óvjuk a nedvességtől. Otthoni kivitelezése nem ajánlott.",
      video: { search: "Faraday törvény kísérlet réz kiváltatás mérés" }
    }
  ],
  practice: [
    {
      id: "ek-p1", type: "mcq",
      q: "Melyik állítás igaz a Daniell-elemre?",
      options: ["A katód negatív, és oxidáció történik rajta", "Az anód negatív, és oxidáció történik rajta", "A cinkrúd a katód", "A sóhíd az elektronokat vezeti"],
      correct: 1,
      explain: "Galvánelemben az anód (cink) negatív, ahol a Zn → Zn²⁺ + 2e⁻ oxidáció megy végbe. A sóhíd ionokat, nem elektronokat vezet.",
      retry: "Hol történik a cink oldódása, és milyen előjelű elektród?"
    },
    {
      id: "ek-p2", type: "numeric",
      q: "Mekkora a Zn|Zn²⁺(1 M)||Ag⁺(1 M)|Ag elem standard feszültsége? ε°(Zn²⁺/Zn) = −0,76 V, ε°(Ag⁺/Ag) = +0,80 V.",
      answer: 1.56, unit: "V", tolerance: 0.02,
      steps: [
        "1. Adatok: ε°(Zn²⁺/Zn) = −0,76 V; ε°(Ag⁺/Ag) = +0,80 V.",
        "2. Összefüggés: EMF = ε_katód − ε_anód; katód a nagyobb potenciálú félcella.",
        "3. Átrendezés: ε_katód = +0,80 V (Ag), ε_anód = −0,76 V (Zn).",
        "4. Behelyettesítés: EMF = 0,80 − (−0,76) = 0,80 + 0,76.",
        "5. Mértékegység-ellenőrzés: V − V = V. ✔",
        "6. Kerekítés: EMF = 1,56 V.",
        "7. Értelmezés: a cink oxidálódik, az ezüst kiválik; az összreakció Zn + 2Ag⁺ → Zn²⁺ + 2Ag spontán."
      ],
      explain: "A potenciálokat nem szorozzuk a 2-vel; a katód mindig a pozitívabb érték.",
      retry: "Melyik félcella nagyobb potenciálú, és melyiket kell kivonni?"
    },
    {
      id: "ek-p3", type: "numeric",
      q: "Egy vas–réz galvánelemben ε°(Fe²⁺/Fe) = −0,44 V és ε°(Cu²⁺/Cu) = +0,34 V. Mekkora az EMF?",
      answer: 0.78, unit: "V", tolerance: 0.02,
      steps: [
        "1. Adatok: ε°(Fe²⁺/Fe) = −0,44 V; ε°(Cu²⁺/Cu) = +0,34 V.",
        "2. Összefüggés: EMF = ε_katód − ε_anód.",
        "3. Átrendezés: katód = Cu (+0,34 V), anód = Fe (−0,44 V).",
        "4. Behelyettesítés: EMF = 0,34 − (−0,44) = 0,78.",
        "5. Mértékegység-ellenőrzés: V − V = V. ✔",
        "6. Kerekítés: EMF = 0,78 V.",
        "7. Értelmezés: a vas kiváltja a rezet a CuSO₄-oldatból: Fe + Cu²⁺ → Fe²⁺ + Cu."
      ],
      explain: "A negatívabb potenciálú fém a redukálószer, tehát a vas oxidálódik.",
      retry: "Melyik fém erősebb redukálószer?"
    },
    {
      id: "ek-p4", type: "numeric",
      q: "Zn(s)|Zn²⁺(0,100 M)||Cu²⁺(1,00 M)|Cu(s) elem E° = 1,10 V. Mekkora a feszültség 25 °C-on? (0,0592 V/z; z = 2)",
      answer: 1.13, unit: "V", tolerance: 0.01,
      steps: [
        "1. Adatok: E° = 1,10 V; [Zn²⁺] = 0,100 mol/dm³; [Cu²⁺] = 1,00 mol/dm³; z = 2.",
        "2. Összefüggés: E = E° − (0,0592/z)·lg Q; Q = [Zn²⁺]/[Cu²⁺].",
        "3. Átrendezés: Q = 0,100/1,00 = 0,100; lg Q = −1.",
        "4. Behelyettesítés: E = 1,10 − (0,0592/2)·(−1) = 1,10 + 0,0296.",
        "5. Mértékegység-ellenőrzés: V · dimenzionálatlan = V. ✔",
        "6. Kerekítés: E = 1,13 V.",
        "7. Értelmezés: a feszültség kicsit nagyobb a standardnál, mert a termék (Zn²⁺) koncentrációja kicsi."
      ],
      explain: "Ha Q < 1, a Nernst-tag negatív, így az E nagyobb E°-nél.",
      retry: "Hogyan írod fel a Q-t a Zn + Cu²⁺ → Zn²⁺ + Cu reakcióra?"
    },
    {
      id: "ek-p5", type: "numeric",
      q: "Mekkora a Cu(s)|Cu²⁺(0,0100 M)||Cu²⁺(1,00 M)|Cu(s) koncentrációs elem feszültsége 25 °C-on? z = 2.",
      answer: 0.0592, unit: "V", tolerance: 0.001,
      steps: [
        "1. Adatok: [Cu²⁺]híg = 0,0100 mol/dm³; [Cu²⁺]konc = 1,00 mol/dm³; z = 2; E° = 0 V.",
        "2. Összefüggés: E = (0,0592/z)·lg(c_konc/c_híg).",
        "3. Átrendezés: a koncentráltabb oldal a katód, arány = 1,00/0,0100 = 100.",
        "4. Behelyettesítés: E = (0,0592/2)·lg 100 = 0,0296·2.",
        "5. Mértékegység-ellenőrzés: V · dimenzionálatlan = V. ✔",
        "6. Kerekítés: E = 0,0592 V.",
        "7. Értelmezés: a feszültség a koncentrációk kiegyenlítődéséből származik; ilyen kis feszültség mérése érzékeny műszert kíván."
      ],
      explain: "Koncentrációs elemnél E° = 0, tehát csak a koncentrációarány számít.",
      retry: "Melyik oldal a katód, és mekkora az arány?"
    },
    {
      id: "ek-p6", type: "numeric",
      q: "CuSO₄-oldatot 2,00 A árammal 15,0 percig elektrolizálunk. Mennyi réz válik ki? M(Cu) = 63,5 g/mol, F = 96485 C/mol.",
      answer: 0.592, unit: "g", tolerance: 0.005,
      steps: [
        "1. Adatok: I = 2,00 A; t = 15,0 perc = 900 s; z = 2; M(Cu) = 63,5 g/mol; F = 96485 C/mol.",
        "2. Összefüggések: Q = I·t; n(Cu) = Q/(2F); m = n·M.",
        "3. Átrendezés: m = I·t·M/(2F).",
        "4. Behelyettesítés: Q = 2,00·900 = 1800 C; n(e⁻) = 1800/96485 = 0,0187 mol; n(Cu) = 0,00933 mol; m = 0,00933·63,5.",
        "5. Mértékegység-ellenőrzés: A·s = C; C/(C/mol) = mol; mol·g/mol = g. ✔",
        "6. Kerekítés: m ≈ 0,592 g.",
        "7. Értelmezés: a katódon 0,592 g réz rakódik le; a tömeg arányos a töltéssel (Faraday I.)."
      ],
      explain: "A 15 percet 900 másodpercre kell váltani, és a kétszeres töltés kell 1 mol Cu-hoz.",
      retry: "Elvégezted a perc → másodperc átváltást, és osztottál z-vel?"
    },
    {
      id: "ek-p7", type: "numeric",
      q: "Víz elektrolízisekor 1,00 A árammal 30,0 percig hidrogén fejlődik. Mekkora térfogatú H₂ keletkezik 25 °C-on? Vₘ = 24,5 dm³/mol, F = 96485 C/mol.",
      answer: 0.229, unit: "dm³", tolerance: 0.003,
      steps: [
        "1. Adatok: I = 1,00 A; t = 30,0 perc = 1800 s; 2e⁻ → 1 H₂ (z = 2); Vₘ = 24,5 dm³/mol.",
        "2. Összefüggések: Q = I·t; n(H₂) = Q/(2F); V = n·Vₘ.",
        "3. Átrendezés: V = I·t·Vₘ/(2F).",
        "4. Behelyettesítés: Q = 1,00·1800 = 1800 C; n(H₂) = 1800/(2·96485) = 0,00933 mol; V = 0,00933·24,5.",
        "5. Mértékegység-ellenőrzés: C/(C/mol) = mol; mol·dm³/mol = dm³. ✔",
        "6. Kerekítés: V ≈ 0,229 dm³ = 229 cm³.",
        "7. Értelmezés: a H₂ és O₂ térfogataránya 2:1; a katódon hidrogén, az anódon oxigén fejlődik."
      ],
      explain: "Két elektron kell egy H₂-molekulához, ezért z = 2.",
      retry: "Hány elektron kell egy H₂-höz?"
    },
    {
      id: "ek-p8", type: "numeric",
      q: "Egy alumíniumgyárban 100 kA árammal 24,0 óra alatt mennyi alumíniumot állítanak elő? M(Al) = 27,0 g/mol, F = 96485 C/mol. Válasz kg-ban.",
      answer: 806, unit: "kg", tolerance: 3,
      steps: [
        "1. Adatok: I = 100 kA = 1,00·10⁵ A; t = 24,0 h = 86400 s; z = 3; M = 27,0 g/mol.",
        "2. Összefüggések: Q = I·t; n(Al) = Q/(3F); m = n·M.",
        "3. Átrendezés: m = I·t·M/(3F).",
        "4. Behelyettesítés: Q = 1,00·10⁵·86400 = 8,64·10⁹ C; n(e⁻) = 8,64·10⁹/96485 ≈ 89547 mol; n(Al) = 89547/3 ≈ 29849 mol; m = 29849·27,0 = 805926 g.",
        "5. Mértékegység-ellenőrzés: A·s = C; C/(C/mol) = mol; mol·g/mol = g; g/1000 = kg. ✔",
        "6. Kerekítés: m ≈ 806 kg.",
        "7. Értelmezés: a hatalmas áram ellenére szerény tömegű alumínium keletkezik, mert z = 3 és az M kicsi."
      ],
      explain: "Figyelj a kA → A, az óra → másodperc és a g → kg átváltásra, valamint a z = 3-ra.",
      retry: "24 óra hány másodperc, és hány elektron kell egy Al-atomhoz?"
    },
    {
      id: "ek-p9", type: "numeric",
      q: "Mennyi elektron anyagmennyisége halad át az elektrolitban, ha Q = 4824 C töltés vezettetik át? F = 96485 C/mol.",
      answer: 0.0500, unit: "mol", tolerance: 0.0005,
      steps: [
        "1. Adatok: Q = 4824 C; F = 96485 C/mol.",
        "2. Összefüggés: n(e⁻) = Q/F.",
        "3. Átrendezés: nem szükséges, közvetlenül számolunk.",
        "4. Behelyettesítés: n(e⁻) = 4824/96485 = 0,0500.",
        "5. Mértékegység-ellenőrzés: C/(C/mol) = mol. ✔",
        "6. Kerekítés: n(e⁻) = 0,0500 mol.",
        "7. Értelmezés: ez az elektronmennyiség pl. 0,0250 mol Cu kiválását eredményezi (z = 2)."
      ],
      explain: "A Faraday-állandó egy mól elektron töltése, ezért a töltést F-fel kell osztani.",
      retry: "4824 / 96485 ≈ ?"
    },
    {
      id: "ek-p10", type: "text",
      q: "A megadott standardpotenciál-táblázat alapján számítsd ki a Zn/Ag és a Ni/Ag elem EMF-ét, és döntsd el, melyik fém képes kiváltani a rezet a CuSO₄-oldatból!",
      qHtml: `<table border="1" cellpadding="6" cellspacing="0"><thead><tr><th>Félcella</th><th>ε° (V)</th></tr></thead><tbody><tr><td>Zn²⁺/Zn</td><td>−0,76</td></tr><tr><td>Fe²⁺/Fe</td><td>−0,44</td></tr><tr><td>Ni²⁺/Ni</td><td>−0,25</td></tr><tr><td>2H⁺/H₂</td><td>0,00</td></tr><tr><td>Cu²⁺/Cu</td><td>+0,34</td></tr><tr><td>Ag⁺/Ag</td><td>+0,80</td></tr></tbody></table><p>A potenciálok redukciós értékek, 25 °C-on, standard körülményekre.</p>`,
      answer: "Zn/Ag: EMF = 0,80 − (−0,76) = 1,56 V. Ni/Ag: EMF = 0,80 − (−0,25) = 1,05 V. A Cu²⁺-nál negatívabb potenciálú fémek (Zn: −0,76 V; Fe: −0,44 V; Ni: −0,25 V) kiváltják a rezet a CuSO₄-oldatból, mert EMF > 0. A réz önmagával nem reagál, az ezüst (+0,80 V) és a hidrogén (0,00 V) sem redukálja a Cu²⁺-t.",
      keywords: ["1,56", "1,05", "Zn", "Fe", "Ni", "negatívabb"],
      accept: ["cink, vas, nikkel", "Zn Fe Ni"],
      explain: "A negatívabb standardpotenciálú fém erősebb redukálószer, ezért képes elektront adni a Cu²⁺-nak.",
      retry: "Melyik potenciálok kisebbek +0,34 V-nál?"
    },
    {
      id: "ek-p11", type: "text",
      q: "Az ábra egy vizes NaCl-oldat elektrolízisét mutatja. Nevezd meg az anódon és a katódon lejátszódó folyamatot, és magyarázd meg, miért nem válik ki nátrium!",
      qHtml: `<table border="1" cellpadding="6" cellspacing="0"><thead><tr><th>Elektród</th><th>Csatlakozás</th><th>Jelen lévő részecskék</th><th>Megfigyelés</th></tr></thead><tbody><tr><td>Anód (+)</td><td>tápegység pozitív sarka</td><td>Cl⁻, H₂O</td><td>sárgászöld gáz, szúrós szag</td></tr><tr><td>Katód (−)</td><td>tápegység negatív sarka</td><td>Na⁺, H₂O</td><td>színtelen gáz, a környező oldat lúgos</td></tr></tbody></table><p>ε°(Na⁺/Na) = −2,71 V; ε°(H₂O/H₂, OH⁻) ≈ −0,83 V; ε°(Cl₂/Cl⁻) = +1,36 V.</p>`,
      answer: "Anód (+, oxidáció): 2Cl⁻ → Cl₂ + 2e⁻, klórgáz fejlődik. Katód (−, redukció): 2H₂O + 2e⁻ → H₂ + 2OH⁻, hidrogén fejlődik és NaOH keletkezik. Nátrium azért nem válik ki, mert a víz redukciója (−0,83 V) sokkal könnyebben megy végbe, mint a Na⁺-é (−2,71 V); a nátrium rendkívül negatív potenciálja miatt csak olvadt sóból állítható elő. Összreakció: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂.",
      keywords: ["Cl₂", "H₂", "OH", "Na⁺ nem", "−2,71"],
      accept: ["klór az anódon", "hidrogén a katódon"],
      explain: "A vizes oldatban a versengő elektródfolyamatok közül a kedvezőbb potenciálú valósul meg; a Na⁺ helyett a víz redukálódik.",
      retry: "Melyik részecske adja könnyebben át az elektronját, és melyik veszi fel?"
    },
    {
      id: "ek-p12", type: "text",
      q: "Egy tanuló Daniell-elemet épített. A cinklemez tömege 0,13 g-mal csökkent, a kék oldat halványodott, a multiméter 1,08 V-ot mutatott. Magyarázd meg a megfigyeléseket, és számítsd ki, mennyi réz rakódott le! M(Zn) = 65,4 g/mol, M(Cu) = 63,5 g/mol.",
      answer: "A cink oxidálódik az anódon: Zn → Zn²⁺ + 2e⁻, ezért a lemez tömege csökken. A Cu²⁺ redukálódik a katódon: Cu²⁺ + 2e⁻ → Cu, ezért a kék szín halványodik és réz rakódik le. A mért 1,08 V közel van az elméleti 1,10 V-hoz; a kis eltérést a nem standard koncentrációk, a belső ellenállás és a mérési pontatlanság okozza. n(Zn) = 0,13/65,4 = 0,00199 mol. Mivel mindkét félreakció 2 elektronos, n(Cu) = n(Zn) = 0,00199 mol, tehát m(Cu) = 0,00199·63,5 ≈ 0,126 g ≈ 0,13 g réz rakódott le.",
      keywords: ["cink oxidálódik", "réz redukálódik", "0,00199", "0,126", "1,10"],
      accept: ["kb. 0,13 g réz", "0,126 g"],
      explain: "A két félreakció elektronmérlege 1:1 anyagmennyiség-arányt ad a Zn és a Cu között; a feszültség a standardérték közelében van.",
      retry: "Hány mol cink oldódott, és hány mol réz válik ki ugyanannyi elektronnal?"
    },
    {
      id: "ek-p13", type: "numeric",
      q: "1,00 dm³ 0,100 M CuSO₄-oldatot 1,00 A árammal elektrolizálunk. Mennyi idő alatt válik ki a réz 50,0%-a? F = 96485 C/mol. Válasz másodpercben.",
      answer: 9648.5, unit: "s", tolerance: 20,
      steps: [
        "1. Adatok: V = 1,00 dm³; c(CuSO₄) = 0,100 mol/dm³; I = 1,00 A; 50,0% kiválás; z = 2; F = 96485 C/mol.",
        "2. Összefüggések: n(Cu)₀ = c·V; n(Cu)kivált = 0,500·n(Cu)₀; n(e⁻) = z·n(Cu); Q = n(e⁻)·F; t = Q/I.",
        "3. Átrendezés: t = [z·0,500·c·V·F]/I.",
        "4. Behelyettesítés: n(Cu)₀ = 0,100·1,00 = 0,100 mol; n(Cu)kivált = 0,0500 mol; n(e⁻) = 2·0,0500 = 0,100 mol; Q = 0,100·96485 = 9648,5 C; t = 9648,5/1,00.",
        "5. Mértékegység-ellenőrzés: mol·(C/mol) = C; C/A = C/(C/s) = s. ✔",
        "6. Kerekítés: t = 9648,5 s ≈ 9650 s (kb. 2,68 óra).",
        "7. Értelmezés: a feladat az oldatkoncentráció, a sztöchiometria és a Faraday-törvényt köti össze; a számítás feltételezi, hogy a réz kiválása 100%-os hatékonyságú."
      ],
      explain: "Először az anyagmennyiséget kell meghatározni a koncentrációból, majd az elektronok számából a töltést, végül az időt.",
      retry: "Mennyi réz van eredetileg, és hány elektron kell a kiválásához?"
    }
  ],
  pretest: [
    {
      id: "ek-pre1", type: "mcq",
      q: "Mi történik a katódon egy galvánelemben?",
      options: ["Oxidáció", "Redukció", "Semmilyen folyamat", "Elektronleadás"],
      correct: 1,
      explain: "A katódon mindig redukció történik (galvánelemben ez a pozitív elektród). Az oxidáció az anódon megy végbe.",
      retry: "A redukció elektronfelvétel vagy -leadás?"
    },
    {
      id: "ek-pre2", type: "numeric",
      q: "Mekkora a Daniell-elem EMF-je, ha ε°(Cu²⁺/Cu) = +0,34 V és ε°(Zn²⁺/Zn) = −0,76 V?",
      answer: 1.10, unit: "V", tolerance: 0.02,
      steps: [
        "1. Adatok: ε°(Cu²⁺/Cu) = +0,34 V; ε°(Zn²⁺/Zn) = −0,76 V.",
        "2. Összefüggés: EMF = ε_katód − ε_anód.",
        "3. Átrendezés: katód = Cu (+0,34 V), anód = Zn (−0,76 V).",
        "4. Behelyettesítés: EMF = 0,34 − (−0,76) = 1,10.",
        "5. Mértékegység-ellenőrzés: V − V = V. ✔",
        "6. Kerekítés: 1,10 V.",
        "7. Értelmezés: a reakció spontán, a cink oldódik, a réz kiválik."
      ],
      explain: "A pozitívabb potenciálú félcella a katód.",
      retry: "Melyik értéket kell kivonni a másikból?"
    },
    {
      id: "ek-pre3", type: "mcq",
      q: "Mekkora töltés halad át 2 A árammal 10 perc alatt?",
      options: ["20 C", "120 C", "1200 C", "2000 C"],
      correct: 2,
      explain: "Q = I·t = 2 A · 600 s = 1200 C. Az időt percben nem szabad behelyettesíteni.",
      retry: "10 perc hány másodperc?"
    },
    {
      id: "ek-pre4", type: "text",
      q: "Mi a különbség a galvánelem és az elektrolízis között?",
      answer: "A galvánelemben egy spontán redoxireakció elektromos áramot hoz létre (az anód negatív, a katód pozitív). Az elektrolízisben külső áramforrás kényszerít végbe egy nem spontán reakciót (a katód negatív, az anód pozitív).",
      keywords: ["spontán", "külső áram", "anód", "katód", "előjel"],
      explain: "A két folyamat egymás fordítottja az energiatranszformáció szempontjából.",
      retry: "Melyik esetben termelődik, és melyikben fogy áram?"
    },
    {
      id: "ek-pre5", type: "numeric",
      q: "Mennyi elektron anyagmennyiségét jelent a 96485 C töltés?",
      answer: 1.00, unit: "mol", tolerance: 0.01,
      steps: [
        "1. Adatok: Q = 96485 C; F = 96485 C/mol.",
        "2. Összefüggés: n(e⁻) = Q/F.",
        "3. Átrendezés: közvetlenül számolunk.",
        "4. Behelyettesítés: n(e⁻) = 96485/96485 = 1,00.",
        "5. Mértékegység-ellenőrzés: C/(C/mol) = mol. ✔",
        "6. Kerekítés: 1,00 mol.",
        "7. Értelmezés: a Faraday-állandó pontosan egy mól elektron töltése."
      ],
      explain: "A Faraday-állandó definíciója szerint 1 mol elektron töltése.",
      retry: "96485 osztva 96485-tel = ?"
    }
  ],
  recall: [
    { id: "ek-r1", lessonId: "elektrokemia-l1", q: "Mi az oxidáció?", a: "Elektronleadás, az oxidációs szám nő", accept: ["elektron leadás", "oxidation", "nő"] },
    { id: "ek-r2", lessonId: "elektrokemia-l1", q: "Mi a Mn oxidációs száma a MnO₄⁻-ben?", a: "+VII", accept: ["+7", "VII", "plusz hét"] },
    { id: "ek-r3", lessonId: "elektrokemia-l2", q: "Hogyan számoljuk az EMF-et?", a: "EMF = ε_katód − ε_anód", accept: ["katód mínusz anód", "Ekatód-Eanód"] },
    { id: "ek-r4", lessonId: "elektrokemia-l3", q: "Mi a Daniell-elem cellajelölése?", a: "Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)", accept: ["Zn|Zn2+||Cu2+|Cu"] },
    { id: "ek-r5", lessonId: "elektrokemia-l3", q: "Mekkora a Daniell-elem standard feszültsége?", a: "1,10 V", accept: ["1,1", "1.10 V"] },
    { id: "ek-r6", lessonId: "elektrokemia-l4", q: "Mi a Nernst-egyenlet 25 °C-on?", a: "E = E° − (0,0592 V/z)·lg Q", accept: ["0,0592/z", "E=E°-0,0592/z lgQ"] },
    { id: "ek-r7", lessonId: "elektrokemia-l5", q: "Mekkora a Faraday-állandó?", a: "F = 96485 C/mol", accept: ["96500 C/mol", "96485", "96500"] },
    { id: "ek-r8", lessonId: "elektrokemia-l6", q: "Mi keletkezik a klóralkáli eljárásban?", a: "NaOH, H₂ és Cl₂", accept: ["klór hidrogén nátronlúg", "Cl2 H2 NaOH"] }
  ]
};
