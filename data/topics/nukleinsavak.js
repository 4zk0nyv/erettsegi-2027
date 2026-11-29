/* Források: helyi forrás (2.0: nem mellékelt) (3.8 Nukleinsavak, 3400–3429. sor);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt) */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["nukleinsavak"] = {
  intro: "<p>A DNS egyetlen molekulában tárolja egy élőlény teljes építési tervét. A titok a bázispárosodás egyszerű szabályában rejlik: az adenin mindig timinhez (vagy RNS-ben uracilhoz), a guanin mindig citozinhoz kapcsolódik. Ez a szabály teszi lehetővé a pontos másolást, az információ átírását és azt is, hogy egyetlen bázis cseréje egész fehérjék sorsát megváltoztassa. Emelt szinten a bázisarány-számítások, a komplementer szekvenciák és a molekuláris biológiai kapcsolódások a meghatározók.</p>",
  meta: {
    level: "emelt",
    estimatedMinutes: 95,
    objectives: [
      "Leírni a nukleotid felépítését és a polinukleotidlánc kialakulását.",
      "Megkülönböztetni a purin- és pirimidinbázisokat, valamint a DNS és az RNS alkotóelemeit.",
      "Magyarázni a kettős spirált, az antiparalélis irányítottságot és a komplementer bázispárosodást.",
      "Összekapcsolni a bázisszekvenciát a fehérje aminosav-sorrendjével.",
      "Ismertetni a replikáció, a mutáció és a PCR alapjait."
    ],
    prerequisites: [
      { id: "szerves-alapok", title: "A szerves vegyületek alapjai", why: "A heterociklusos bázisok és a foszfátészterek megértéséhez kell az alapvegyületek ismerete." },
      { id: "feherjek", title: "Fehérjék", why: "A aminosav-szekvencia és a kodonok kapcsolódik a génkifejeződéshez." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A bázisarány- és másolatszám-számítások anyagmennyiségi alapokra épülnek." }
    ],
    overview: [
      "Nukleotid = nitrogéntartalmú bázis + pentóz + foszfácsoport.",
      "Purin (A, G) és pirimidin (C, T, U) bázisok; DNS: dezoxiribóz, RNS: ribóz.",
      "DNS: két antiparalélis lánc, komplementer bázispárok, kettős hélix.",
      "RNS-típusok és az információ útja: DNS → mRNS → fehérje.",
      "Replikáció, mutációk és PCR – emelt szintű kiegészítések."
    ],
    route: [
      "1. A nukleotid felépítése és a polinukleotidlánc",
      "2. A DNS kettős spirálja és a komplementaritás",
      "3. RNS-típusok, transzkripció és transzláció",
      "4. Replikáció, mutáció és PCR"
    ],
    sources: [
      { label: "Hivatalos követelmény – 3.8 Nukleinsavak", path: "helyi forrás (2.0: nem mellékelt)", covers: "A teljes 3.8 fejezet: hidrolízis termékei, nukleotid, DNS/RNS, bázispárok, komplementaritás, Watson és Crick, mutációk (3400–3429. sor)." },
      { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Heterociklusos bázisok, nukleozidok, nukleotidok, foszfodiészter kötés." },
      { label: "Nukleinsavak – ELTE, Bánóczi Zoltán", path: "helyi forrás (2.0: nem mellékelt)", covers: "DNS- és RNS-szerkezet, bázispárosodás, biológiai jelentőség." },
      { label: "Kísérletek emelt érettségire", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nukleinsavak kimutatása, DNS-kivonás kísérleti háttere." }
    ]
  },
  sections: [
    {
      id: "nukleinsavak-l1",
      title: "A nukleotid – bázis, cukor, foszfát",
      minutes: 24,
      objectives: [
        "Felsorolni a nukleotid három alkotórészét és azok kapcsolódási módját.",
        "Megkülönböztetni az adenint, guanint, citozint, timint és uracilt.",
        "Leírni a polinukleotidlánc kialakulását és az 5′→3′ irányt.",
        "Kiszámolni a láncban lévő foszfodiészter kötések számát."
      ],
      prerequisites: ["#/tananyag/szerves-alapok – funkciós csoportok", "szenhidratok-l1 – ribóz és dezoxiribóz"],
      html: `
        <p>A nukleinsavak hidrolízisekor háromféle alkotórész keletkezik: <b>nitrogéntartalmú bázisok, pentóz (öt szénatomos cukor) és foszforsav</b>. Ezekből épül fel a <b>nukleotid</b>, a nukleinsavak monomeregyége.</p>
        <div class="formula-block">nukleotid = nitrogénbázis + pentóz + foszfátcsoport</div>
        <div class="step-list">
          <div>1. A bázis és a cukor <b>N-glikozidos kötéssel</b> kapcsolódik: a bázis nitrogénje az 1′ szénatomhoz köt. A bázis + cukor együtt a <b>nukleozid</b>.</div>
          <div>2. A foszfátcsoport <b>észterkötéssel</b> a cukor 5′ hidroxiljához kapcsolódik. Így jön létre a nukleotid (pl. adenozin-monofoszfát, AMP).</div>
          <div>3. Több nukleotid úgy kapcsolódik, hogy az egyik cukor 3′-OH-ja és a következő nukleotid 5′-foszfátja <b>3′–5′ foszfodiészter kötést</b> létesít. Közben víz távozik (kondenzáció).</div>
          <div>4. A láncnak iránya van: a szabad foszfátvéget <b>5′-végnek</b>, a szabad hidroxilvéget <b>3′-végnek</b> nevezzük. A szekvenciát mindig 5′ → 3′ irányban írjuk.</div>
        </div>
        <h4>A bázisok két családja</h4>
        <ul>
          <li><b>Purinbázisok</b> (két összekapcsolt gyűrű: pirimidin + imidazol): <b>adenin (A)</b> és <b>guanin (G)</b>. Mind a DNS-ben, mind az RNS-ben előfordulnak.</li>
          <li><b>Pirimidinbázisok</b> (egy hat tagú gyűrű): <b>citozin (C)</b> mindkét nukleinsavban, <b>timin (T)</b> csak a DNS-ben, <b>uracil (U)</b> csak az RNS-ben.</li>
        </ul>
        <p>A cukor meghatározza a nukleinsav típusát: a DNS-ben <b>2-dezoxi-D-ribóz</b> (a 2′ szénen H van OH helyett), az RNS-ben <b>D-ribóz</b> van. Ez a kis különbség is növeli a DNS kémiai stabilitását. A bázisok hidrofób, síkos gyűrűi egymásra épülnek a kettős spirálban – erről a következő leckében lesz szó.</p>
        <div class="callout"><b>Gyakori hiba:</b> a nukleozidot nukleotidnak nevezik. A nukleozidban <i>nincs foszfát</i>; a foszfát hozzáadásával lesz belőle nukleotid (AMP, GMP, CMP, TMP, UMP).</div>
        <h4>Kidolgozott példa – kötések és víz száma</h4>
        <div class="step-list">
          <div><b>Adatok:</b> egy polinukleotidlánc 100 nukleotidból áll; minden szomszédos párhoz egy foszfodiészter kötés tartozik.</div>
          <div><b>Összefüggés:</b> n nukleotidból (n − 1) kötés keletkezik, és (n − 1) víz távozik.</div>
          <div><b>Behelyettesítés:</b> 100 − 1 = 99 kötés, 99 mol víz 1 mol láncra.</div>
          <div><b>Mértékegység-ellenőrzés:</b> darabszám − darabszám = darabszám; 1 mol lánchoz 99 mol víz tartozik, azaz 99 · 18,0 g = 1782 g.</div>
          <div><b>Értelmezés:</b> a lánc hossza és a kötések száma mindig eggyel különbözik – ez ugyanaz a szabály, mint a peptideknél. A hidrolízis visszaadja a 100 nukleotidos alapegységet.</div>
        </div>
        <p><b>Hidrolízis termékei:</b> teljes hidrolízissel a nukleinsavból bázisok, pentóz és foszforsav keletkezik. A hivatalos követelmény 3.8-ban kifejezetten megkívánja ezek ismeretét. <span class="badge badge-brand">EMELT</span> <b>Frederick Sanger</b> a DNS-szekvenálás (ún. dideoxi- vagy „Sanger-módszer”) kidolgozásával tette lehetővé a bázissorrend meghatározását; ezért kapta második Nobel-díját 1980-ban.</p>
      `,
      commonMistakes: [
        { mistake: "A nukleozidot nukleotidnak nevezik.", why: "A nukleozid bázisból és cukorból áll; a nukleotid a foszfátot is tartalmazza." },
        { mistake: "A timint és az uracilt felcserélik.", why: "A timin (T) a DNS, az uracil (U) az RNS pirimidinbázisa; a felcserélés hibás komplementer szekvenciát ad." },
        { mistake: "A foszfátot a bázishoz kötik.", why: "A foszfát a cukor 5′-hidroxiljához kapcsolódik észterkötéssel." },
        { mistake: "A láncban n kötést számolnak n nukleotidra.", why: "Lineáris láncban (n − 1) foszfodiészter kötés van, akárcsak a peptideknél." }
      ],
      summary: [
        "A nukleotid három részből áll: bázis + pentóz + foszfát.",
        "A purinok (A, G) kétgyűrűsek, a pirimidinek (C, T, U) egygyűrűsek.",
        "A nukleotidokat 3′–5′ foszfodiészter kötések kötik össze; a lánc iránya 5′→3′.",
        "A DNS cukra dezoxiribóz, az RNS-é ribóz; T csak DNS-ben, U csak RNS-ben van."
      ],
      selfCheck: [
        "Mi a különbség a nukleozid és a nukleotid között?",
        "Melyik bázisok a purinok, és melyek a pirimidinek?",
        "Hány foszfodiészter kötés van 250 nukleotidból álló láncban?",
        "Hova kapcsolódik a foszfátcsoport a nukleotidban?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.8 Építőelemek, konstitúció", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hidrolízis termékei, nukleotid szerkezete, polinukleotidlánc, Sanger munkássága (3401–3410. sor)." },
        { label: "Nukleinsavak – ELTE, Bánóczi Zoltán", path: "helyi forrás (2.0: nem mellékelt)", covers: "A nukleotid felépítése és a bázisok csoportosítása." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nukleozidok, nukleotidok, foszfodiészter kötés." }
      ]
    },
    {
      id: "nukleinsavak-l2",
      title: "A DNS kettős spirálja és a komplementaritás",
      minutes: 28,
      objectives: [
        "Leírni a DNS kettősspirál-szerkezetét és az antiparalélis láncokat.",
        "Alkalmazni a komplementer bázispárosodás szabályát.",
        "Számolni a bázisok arányát és a hidrogénkötések számát.",
        "Ismertetni Watson és Crick munkásságát."
      ],
      prerequisites: ["nukleinsavak-l1 – nukleotidok", "#/tananyag/kemiai-kotesek – hidrogénkötés"],
      html: `
        <p>A DNS két polinukleotidláncból áll, amelyek <b>egymással szemben, antiparalélisan</b> futnak: az egyik 5′→3′, a másik 3′→5′ irányban. A cukor–foszfát váz a spirál külsején, a hidrofób bázisok a belsejében helyezkednek el. A két láncot a bázisok közötti <b>hidrogénkötések</b> tartják össze, és az egész szerkezet jobbra csavarodó <b>kettős hélixet</b> (double helix) alkot.</p>
        <div class="formula-block">A = T &nbsp; (2 hidrogénkötés) &nbsp;&nbsp;&nbsp; G ≡ C &nbsp; (3 hidrogénkötés)</div>
        <p>Ez a <b>komplementer bázispárosodás</b> szabálya. Következménye <b>Chargaff szabálya</b>: kétszálú DNS-ben az adenin mennyisége megegyezik a timinével, a guaniné a citozinéval, tehát a purinbázisok összesen ugyanannyian vannak, mint a pirimidinek (A + G = T + C). A G–C párok három hidrogénkötéssel erősebbek, ezért a magasabb G+C-tartalmú DNS <b>stabilabb</b>, és magasabb az olvadási hőmérséklete.</p>
        <h4>Komplementer szekvencia írása <span class="badge badge-brand">EMELT</span></h4>
        <div class="step-list">
          <div>1. Írd le az adott láncot 5′→3′ irányban.</div>
          <div>2. Helyettesíts: A→T, T→A, G→C, C→G.</div>
          <div>3. A kapott szekvencia a másik lánc <i>3′→5′</i> irányú sorrendje. Ha 5′→3′-ben akarod írni, fordítsd meg.</div>
          <div>Példa: 5′-ATG CCA TTT-3′ → komplementer lánc 3′-TAC GGT AAA-5′, azaz 5′-AAA TGG CAT-3′.</div>
        </div>
        <p><b>Watson és Crick</b> 1953-ban javasolták a kettős hélix modelljét, felhasználva <b>Rosalind Franklin</b> röntgendiffrakciós felvételeit és Chargaff bázisarány-méréseit. Modelljükért 1962-ben Nobel-díjat kaptak (Franklin korábban elhunyt, így nem részesülhetett).</p>
        <h4>Kidolgozott példa – bázisarány és hidrogénkötések</h4>
        <div class="step-list">
          <div><b>Adatok:</b> egy DNS-molekula 1000 bázispárból (2000 bázisból) áll, és bázisainak 20%-a adenin.</div>
          <div><b>Összefüggés:</b> A = T, G = C; A + T + G + C = 2000; H-kötések = 2·A + 3·G.</div>
          <div><b>Behelyettesítés:</b> A = 0,20 · 2000 = 400; T = 400; a maradék 1200 bázis fele G, fele C, tehát G = 600, C = 600.</div>
          <div><b>Mértékegység-ellenőrzés:</b> 400 + 400 + 600 + 600 = 2000 bázis; minden szám darabszám (vagy mol).</div>
          <div><b>Számítás:</b> H-kötések = 2 · 400 + 3 · 600 = 800 + 1800 = 2600. Ellenőrzés: 1000 bázispárra jutó átlag 2,6 kötés, ami észszerű (2 és 3 között).</div>
          <div><b>Értelmezés:</b> a molekula 40%-ban G–C párokat tartalmaz, tehát közepesen stabil; a két lánc pontosan illeszkedik, így az egyik lánc alapján a másik egyértelműen rekonstruálható.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a százalékot a bázispárokra, nem az összes bázisra vonatkoztatják. Ha „20% A” szerepel, akkor az az összes bázis 20%-a; így T is 20%, és G+C együtt 60%.</div>
      `,
      commonMistakes: [
        { mistake: "A két DNS-szálat azonos irányúnak írják le.", why: "A szálak antiparalélisak: az egyik 5′→3′, a másik 3′→5′." },
        { mistake: "A komplementer láncot A→U helyettesítéssel írják.", why: "A DNS-ben az adenin timinhez kapcsolódik; az uracil csak RNS-ben van." },
        { mistake: "A G–C párhoz 2 hidrogénkötést rendelnek.", why: "A G≡C három, az A=T két hidrogénkötést tartalmaz." },
        { mistake: "A magas A+T-tartalmú DNS-t stabilabbnak hiszik.", why: "A G+C tartalom növeli a stabilitást, mert ott három hidrogénkötés van." }
      ],
      summary: [
        "A DNS két antiparalélis láncból álló jobbos kettős hélix.",
        "Komplementaritás: A=T (2 H-kötés), G≡C (3 H-kötés).",
        "Chargaff szabálya: A = T, G = C, tehát purinok = pirimidinek.",
        "A bázisarányból kiszámolható a hidrogénkötések száma: 2A + 3G."
      ],
      selfCheck: [
        "Mi a komplementere az 5′-ATG CCA-3′ szakasznak?",
        "Hány hidrogénkötés van 100 bázispárban, ha 30% az adenin?",
        "Miért stabilabb a magas G+C-tartalmú DNS?",
        "Mit jelent az antiparalélis irányítottság?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.8 DNS, RNS", path: "helyi forrás (2.0: nem mellékelt)", covers: "DNS/RNS különbségei, bázisok neve, hidrogénkötések, ellentétes irányítottság, komplementer fogalma, Watson és Crick (3414–3425. sor)." },
        { label: "Nukleinsavak – ELTE, Bánóczi Zoltán", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kettős spirál modellje és bázispárosodás." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "DNS-szerkezet és Chargaff-szabály." }
      ]
    },
    {
      id: "nukleinsavak-l3",
      title: "RNS-típusok, transzkripció és transzláció",
      minutes: 28,
      objectives: [
        "Összehasonlítani a DNS-t és az RNS-t alkotóelemek és funkció szerint.",
        "Megkülönböztetni az mRNS, a tRNS és az rRNS szerepét.",
        "Leírni a transzkripció és a transzláció alapjait.",
        "Kiszámolni a kodonokból a fehérje aminosavainak számát."
      ],
      prerequisites: ["nukleinsavak-l2 – komplementaritás", "feherjek-l4 – génkapcsolat"],
      html: `
        <p>Az <b>RNS</b> általában egyszálú, kisebb molekula, cukra ribóz, és timin helyett <b>uracilt</b> tartalmaz. Három fő típusa van:</p>
        <div class="step-list">
          <div>1. <b>mRNS (hírvivő RNS):</b> a DNS egyik szakaszának másolata; a fehérje aminosav-sorrendját kódoló <b>kodonok</b> sorozatát hordozza a riboszómához.</div>
          <div>2. <b>tRNS (transzfer RNS):</b> klóverlevél alakú, kb. 70–90 nukleotidból áll. Egyik végén egy adott aminosavat köt meg, a közepén pedig az <b>antikodont</b>, amely komplementer az mRNS kodonjával. Így „fordítja le” a nukleotidnyelvet aminosavnyelvre.</div>
          <div>3. <b>rRNS (riboszomális RNS):</b> a riboszóma szerkezeti és katalitikus része; egyes rRNS-molekulák <b>ribozimként</b> katalizálják a peptidkötés képződését.</div>
        </div>
        <h4>Az információ útja</h4>
        <div class="formula-block">DNS → transzkripció → mRNS → transzláció → polipeptid → térszerkezet → funkció</div>
        <p><b>Transzkripció:</b> a DNS egyik száláról (a <i>templát</i> vagy minta szálról) RNS-polimeráz enzim mRNS-t szintetizál 5′→3′ irányban. A párosodás szabálya: DNS A → RNS U, DNS T → A, G → C, C → G. <span class="badge badge-brand">EMELT</span> A másik DNS-szál a <i>kódoló</i> szál, amelynek szekvenciája (T helyett U-val) megegyezik az mRNS-ével.</p>
        <p><b>Transzláció:</b> a riboszóban az mRNS-t hármas csoportokban, <b>kodonokban</b> olvassák. 4 bázisból 4³ = <b>64 kodon</b> állítható elő, ami 20 aminosavat és a stop jeleket kódol – ezért a genetikai kód <b>degenerált</b> (több kodon is jelenthet ugyanazt az aminosavat). A <b>start kodon</b> általában AUG (metionin), a <b>stop kodonok</b>: UAA, UAG, UGA. Minden kodonhoz a megfelelő antikodonú tRNS hozza az aminosavat, és a riboszóma peptidkötést képez.</p>
        <div class="callout"><b>Gyakori hiba:</b> a transzkripció során A→T helyettesítést használnak. Az RNS-ben nincs timin, ezért a DNS adeninjével szemben <b>uracil</b> kerül be: A→U.</div>
        <h4>Kidolgozott példa – szekvenciatól a fehérjéig</h4>
        <div class="step-list">
          <div><b>Adatok:</b> a DNS templát szála: 3′-ATG CCA TTT-5′.</div>
          <div><b>Összefüggés:</b> transzkripció: A→U, T→A, G→C, C→G; az mRNS 5′→3′ irányban írandó.</div>
          <div><b>Behelyettesítés:</b> 5′-UAC GGU AAA-3′ az mRNS szekvenciája.</div>
          <div><b>Ellenőrzés:</b> UAC nem stop kodon, GGU nem stop, AAA nem stop – mindhárom kodon kódol.</div>
          <div><b>Értelmezés:</b> az aminosav-sorrend: <b>Tyr–Gly–Lys</b> (UAC = tirozin, GGU = glicin, AAA = lizin). A tripeptidben 2 peptidkötés keletkezik, és 2 víz távozik – lásd <a href=\"#/tananyag/feherjek\">fehérjék</a>.</div>
        </div>
        <p>Egy másik gyakori számítás: ha a kódoló DNS-szakasz 915 nukleotidot tartalmaz egy stop kodonnal, akkor 915 / 3 = 305 kodonból 304 aminosav lesz, és a polipeptidben 303 peptidkötés található.</p>
        <p><i>Megjegyzés a követelményhez:</i> a hivatalos 3.8 fejezet részletesen a nukleinsavak szerkezetét és a komplementaritást kéri; a transzkripció és a transzláció részletei – a mutációkhoz és a fehérjékhez hasonlóan – a biológia tananyagából származó, vizsgán hasznos kiegészítés.</p>
      `,
      commonMistakes: [
        { mistake: "A transzkripcióban A→T-t írnak.", why: "Az RNS uracilt tartalmaz timin helyett: A→U." },
        { mistake: "Az mRNS szekvenciáját a kódoló szál komplementereként írják.", why: "A templát szál komplementere az mRNS; a kódoló szál szekvenciája (T→U-val) egyezik meg vele." },
        { mistake: "A 64 kodont 64 aminosavnak hiszik.", why: "20 aminosav van, ezért a kód degenerált; három kodon pedig stop jelet jelöl." },
        { mistake: "A tRNS-t fehérjének tartják.", why: "A tRNS RNS-molekula, amely aminosavat szállít és antikodont hordoz." }
      ],
      summary: [
        "RNS: ribóz + U (T helyett), általában egyszálú; mRNS, tRNS, rRNS típusokkal.",
        "Transzkripció: DNS templátszálról mRNS készül, A→U párosodással.",
        "Transzláció: 3 nukleotid = 1 kodon; 64 kodon → 20 aminosav + stop jelek.",
        "A kódoló szakasz nukleotidjainak száma / 3 = kodonok száma; stop kodon nem kódol."
      ],
      selfCheck: [
        "Mi az mRNS, a tRNS és az rRNS szerepe?",
        "Mi az RNS párja a timinnek?",
        "Mi keletkezik a 3′-ATG CCA-5′ DNS-szakasz transzkripciójakor?",
        "Hány kodon van, és hány aminosavat kódolnak?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.8 DNS, RNS", path: "helyi forrás (2.0: nem mellékelt)", covers: "DNS és RNS különbségei, biokémiai jelentőség (3414–3425. sor)." },
        { label: "Nukleinsavak – ELTE, Bánóczi Zoltán", path: "helyi forrás (2.0: nem mellékelt)", covers: "RNS-típusok és az információáramlás." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nukleinsavak biológiai szerepe." }
      ]
    },
    {
      id: "nukleinsavak-l4",
      title: "Replikáció, mutáció és PCR",
      minutes: 24,
      objectives: [
        "Leírni a DNS félkonzervatív replikációját.",
        "Megkülönböztetni a mutáció fajtáit és a mutagén hatásokat.",
        "Ismertetni a PCR ciklusait és a másolatok számát.",
        "Összekapcsolni a mutációt a fehérje szerkezetével."
      ],
      prerequisites: ["nukleinsavak-l2 – komplementaritás", "nukleinsavak-l3 – kodonok"],
      html: `
        <h4>Replikáció</h4>
        <p>Osztódás előtt a DNS teljesen lemásolódik. A két lánc szétválik, és a <b>DNS-polimeráz</b> mindegyik lánchoz komplementer új láncot épít. Mivel az új molekulák egy-egy régi és egy-egy új szálból állnak, a folyamat <b>félkonzervatív</b>. A szintézis mindig 5′→3′ irányban történik, ezért az egyik lánc folyamatosan, a másik rövid szakaszokban (Okazaki-töredékekben) épül.</p>
        <h4>Mutáció <span class="badge badge-brand">EMELT</span></h4>
        <p>A <b>mutáció</b> a nukleotid-szekvencia tartós megváltozása. A hivatalos követelmény 3.8 „Egyéb” pontja kifejezetten kéri a mutációk és mutagén hatások mindennapi értelmezését.</p>
        <div class="step-list">
          <div>1. <b>Báziscsere (szubsztitúció):</b> egy bázis helyett másik kerül be. Ha a kodon által kódolt aminosav megváltozik, az a fehérje szerkezetét is befolyásolhatja (pl. sarlósejtes vérszegénység: GAG → GUG, glutaminsav → valin).</div>
          <div>2. <b>Deláció</b> (bázis kiesése) és <b>inzerció</b> (bázis beszúrása): a leolvasási keret eltolódását (<b>frameshift</b>) okozhatják, ami az egész utána lévő szekvenciát megváltoztatja.</div>
          <div>3. <b>Mutagének:</b> UV-sugárzás, röntgensugár, bizonyos vegyi anyagok (pl. dohányfüst, benzol, néhány festék), illetve vírusok. A sejt javítómechanizmusai (DNS-javítás) sok hibát kijavítanak.</div>
          <div>4. Nem minden mutáció káros: sok <b>semleges</b> (a genetikai kód degenerációja miatt ugyanazt az aminosavat eredményezi), ritkán pedig előnyös változást hoz.</div>
        </div>
        <h4>PCR – polimeráz láncreakció <span class="badge badge-brand">EMELT</span></h4>
        <p>A PCR egy adott DNS-szakasz <b>in vitro</b>, enzimes sokszorosítása. Három lépése ciklusonként megismétlődik:</p>
        <div class="step-list">
          <div>1. <b>Denaturáció</b> (kb. 95 °C): a két szál szétválik.</div>
          <div>2. <b>Illeszkedés / annealing</b> (kb. 50–65 °C): a kiválasztott szakaszt határoló <b>primerek</b> a komplementer szakaszokhoz kötnek.</div>
          <div>3. <b>Nyújtás</b> (kb. 72 °C): a hőstabil <b>Taq-polimeráz</b> a primerektől kiindulva felépíti az új szálakat.</div>
          <div>4. Minden ciklusban a másolatok száma <b>megduplázódik</b>: n ciklus után elméletileg 2<sup>n</sup> másolat. 30 ciklus ≈ 10⁹ másolat.</div>
        </div>
        <p>Felhasználás: genetikai diagnosztika, kórokozók kimutatása, törvényszéki azonosítás, ősi DNS vizsgálata. <i>Megjegyzés:</i> a PCR és a részletes transzkripció/transzláció nincs kifejezetten felsorolva a 3.8 követelményben, de a biológia és a gyakorlati alkalmazások miatt hasznos, emelt szintű kiegészítés.</p>
        <div class="callout"><b>Gyakori hiba:</b> a PCR-t úgy hiszik, mint az élő sejtben történő folyamatot. A PCR <b>csőben (in vitro)</b> történik, és hőstabil polimerázt használ, ezért kell a ciklikus hőmérsékletváltás.</div>
        <h4>Kidolgozott példa – PCR-másolatok száma</h4>
        <div class="step-list">
          <div><b>Adatok:</b> 1 db kétszálú DNS-molekula, 25 PCR-ciklus.</div>
          <div><b>Összefüggés:</b> minden ciklusban a másolatok száma megduplázódik: N = N₀ · 2ⁿ.</div>
          <div><b>Behelyettesítés:</b> N = 1 · 2²⁵ = 33 554 432.</div>
          <div><b>Mértékegység-ellenőrzés:</b> darabszám · (darabszám/ciklus)<sup>ciklus</sup> → darabszám.</div>
          <div><b>Kerekítés és értelmezés:</b> kb. 3,36·10⁷ másolat. A valóságban a hatékonyság nem tökéletes (a primer- és enzimhiány miatt), ezért a tényleges szám kissé kisebb; a vizsgán az elméleti 2ⁿ értéket kell használni.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A replikációt konzervatívnak mondják.", why: "Félkonzervatív: minden új molekula egy régi és egy új szálból áll." },
        { mistake: "Minden mutációt károsnak hiszik.", why: "Sok semleges, mert a genetikai kód degenerált; egyesek előnyösek is lehetnek." },
        { mistake: "A PCR-ben minden ciklusban lineárisan egy új másolat keletkezik.", why: "A másolatok száma exponenciálisan nő: 2ⁿ." },
        { mistake: "A PCR-t a sejtmagban történő folyamatnak tekintik.", why: "A PCR in vitro, hőciklusokkal és hőstabil Taq-polimerázzal működik." }
      ],
      summary: [
        "A DNS replikációja félkonzervatív és 5′→3′ irányú.",
        "Mutáció: báziscsere, deláció vagy inzerció; hatásuk lehet káros, semleges vagy előnyös.",
        "A PCR három lépése: denaturáció, primerilleszkedés, nyújtás hőstabil polimerázzal.",
        "n PCR-ciklus elméletileg 2ⁿ másolatot eredményez."
      ],
      selfCheck: [
        "Mit jelent a félkonzervatív replikáció?",
        "Mi a frameshift mutáció?",
        "Milyen hőmérsékleten történik a PCR denaturációja és a nyújtás?",
        "Hány másolat keletkezik 20 ciklus után?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.8 Egyéb", path: "helyi forrás (2.0: nem mellékelt)", covers: "Mutációk és mutagén hatások értelmezése a mindennapi életben (3426–3429. sor)." },
        { label: "Nukleinsavak – ELTE, Bánóczi Zoltán", path: "helyi forrás (2.0: nem mellékelt)", covers: "DNS-szintézis és genetikai információ." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nukleinsavak biológiai szerepe, mutagének." }
      ]
    }
  ],
  examTips: [
    "A komplementer szekvenciát mindig az ellenkező láncra írd: A↔T, G↔C; RNS-ben A↔U.",
    "Az 5′→3′ irány elhanyagolása a leggyakoribb hiba – a választ mindig ebben az irányban add meg.",
    "Bázisaránynál a százalékot a teljes bázisszámra vonatkoztasd; kétszálú DNS-ben A=T és G=C.",
    "A hidrogénkötések száma: 2·(A párok száma) + 3·(G párok száma), azaz 2A + 3G.",
    "A DNS-ben T van, az RNS-ben U – ez az egyik leggyakoribb feleletválasztós csapda.",
    "A kodon három nukleotid; 64 kodonból 3 stop, a többi 20 aminosavat kódol.",
    "A fehérjében a stop kodon nem számít aminosavnak: (nukleotid/3) − 1 aminosav, és még egy kötéssel kevesebb."
  ],
  keyTerms: [
    { term: "nukleotid", def: "A nukleinsavak monomeregyége: nitrogénbázis, pentóz és foszfátcsoport." },
    { term: "nukleozid", def: "Bázis és cukor N-glikozidos kötéssel összekapcsolt egysége, foszfát nélkül." },
    { term: "purinbázis", def: "Két összekapcsolt gyűrűs nitrogénbázis: adenin (A) vagy guanin (G)." },
    { term: "pirimidinbázis", def: "Egy hat tagú gyűrűs bázis: citozin (C), timin (T) vagy uracil (U)." },
    { term: "foszfodiészter kötés", def: "A nukleotidokat összekapcsoló kötés az egyik cukor 3′-OH-ja és a másik 5′-foszfátja között." },
    { term: "komplementaritás", def: "A bázispárosodás szabálya: A=T (vagy A=U), G≡C, ami lehetővé teszi a pontos másolást." },
    { term: "kettős hélix", def: "A DNS két antiparalélis láncának jobbra csavarodó, hidrogénkötésekkel összetartott szerkezete." },
    { term: "antiparalélis", def: "A két DNS-szál ellentétes irányban fut: egyik 5′→3′, másik 3′→5′." },
    { term: "mRNS", def: "Hírvivő RNS, amely a DNS kódját a riboszómához szállítja." },
    { term: "tRNS", def: "Transzfer RNS: antikodonjával felismeri a kodont és a megfelelő aminosavat szállítja." },
    { term: "rRNS", def: "Riboszomális RNS: a riboszóma része, egy része ribozimként katalizál." },
    { term: "kodon", def: "Három egymást követő nukleotid az mRNS-ben; egy aminosavat vagy stop jelet kódol." },
    { term: "replikáció", def: "A DNS félkonzervatív, 5′→3′ irányú másolódása osztódás előtt." },
    { term: "mutáció", def: "A nukleotid-szekvencia tartós megváltozása csere, deláció vagy inzerció révén." },
    { term: "PCR", def: "Polimeráz láncreakció: adott DNS-szakasz exponenciális sokszorosítása háromlépéses hőciklusokkal." }
  ],
  flashcards: [
    { id: "nk-01", q: "Mi alkot egy nukleotidot?", a: "Nitrogénbázis, pentóz és foszfátcsoport." },
    { id: "nk-02", q: "Mi a különbség a nukleozid és a nukleotid között?", a: "A nukleozidnak nincs foszfátcsoportja." },
    { id: "nk-03", q: "Melyek a purinbázisok?", a: "Adenin (A) és guanin (G)." },
    { id: "nk-04", q: "Melyek a pirimidinbázisok?", a: "Citozin (C), timin (T), uracil (U)." },
    { id: "nk-05", q: "Melyik bázis csak az RNS-ben van?", a: "Az uracil (U)." },
    { id: "nk-06", q: "Hány hidrogénkötés van az A–T és a G–C párban?", a: "A–T: 2; G–C: 3." },
    { id: "nk-07", q: "Mit mond ki Chargaff szabálya?", a: "Kétszálú DNS-ben A = T és G = C, tehát purinok = pirimidinek." },
    { id: "nk-08", q: "Hogyan írjuk az 5′-ATG CCA-3′ komplementerét?", a: "3′-TAC GGT-5′, azaz 5′-TGG CAT-3′." },
    { id: "nk-09", q: "Mi a különbség a DNS és az RNS cukra között?", a: "DNS: 2-dezoxiribóz; RNS: ribóz." },
    { id: "nk-10", q: "Mi a transzkripció?", a: "DNS templátszálról mRNS szintézise; A→U, T→A, G↔C." },
    { id: "nk-11", q: "Mi a kodon?", a: "Három nukleotid az mRNS-ben; egy aminosavat vagy stop jelet kódol." },
    { id: "nk-12", q: "Mennyi kodon és stop kodon van?", a: "64 kodon, ebből 3 stop (UAA, UAG, UGA)." },
    { id: "nk-13", q: "Mi az antikodon?", a: "A tRNS három nukleotidja, amely komplementer az mRNS kodonjával." },
    { id: "nk-14", q: "Mi a félkonzervatív replikáció?", a: "Minden új DNS egy régi és egy új szálból áll." },
    { id: "nk-15", q: "Mi a frameshift mutáció?", a: "Bázis kiesése vagy beszúrása, amely eltolja a leolvasási keretet." },
    { id: "nk-16", q: "Mik a PCR lépései?", a: "Denaturáció (~95 °C), primerilleszkedés (50–65 °C), nyújtás (~72 °C)." },
    { id: "nk-17", q: "Hány másolat keletkezik 20 PCR-ciklus után?", a: "2²⁰ = 1 048 576." },
    { id: "nk-18", q: "Hány hidrogénkötés van 1000 bázispárban 20% A mellett?", a: "A=T=400, G=C=600 → 2·400 + 3·600 = 2600." }
  ],
  experiments: [
    {
      id: "nk-exp1",
      title: "Bázispárosodás modellezése papírlapokkal",
      goal: "A komplementaritás szabályának és a bázisarányok szemléltetése modell építésével.",
      tools: "Színes papírcsatok vagy kártyák (A, T, G, C felirattal), ceruza, vonalzó, papír a szekvencia leírásához.",
      steps: [
        "Készítsünk egy 10 bázisból álló szekvenciát az A, T, G, C kártyákból.",
        "A komplementaritás szabálya szerint rakjuk ki mellette a másik szálat (A↔T, G↔C).",
        "Kössük össze a párokat két, illetve három ceruzavonallal a hidrogénkötések számának megfelelően.",
        "Számoljuk össze a bázisokat és a hidrogénkötéseket; ellenőrizzük A=T és G=C teljesülését."
      ],
      observation: "Minden A mellett T, minden G mellett C található; a G–C párok között három, az A–T párok között két vonal húzható. A két lánc szekvenciája különbözik, de egymásból egyértelműen meghatározható.",
      explanation: "A modell a komplementer bázispárosodást és a hidrogénkötések számát szemlélteti. A kettős spirál stabilitását a G+C tartalom növeli.",
      equation: "A = T (2 H-kötés), G = C (3 H-kötés)",
      variables: "Független: a választott bázissorrend; függő: a komplementer szekvencia és a kötések száma; kontroll: a Chargaff-összefüggés.",
      control: "Ellenőrzés: A+T+G+C = 10 és A=T, G=C.",
      level: "otthon",
      reqLink: "3.8 DNS, RNS – komplementer bázispárosodás, hidrogénkötések",
      safety: "Nincs különleges veszély; a ceruzát és az ollót (ha használjuk) gyerekeknek felügyelet mellett adjuk.",
      video: { search: "DNS bázispárosodás modell kísérlet papír" }
    },
    {
      id: "nk-exp2",
      title: "DNS kivonása háztartási anyagokkal",
      goal: "A DNS megjelenítése kivonással: a sejtfal és a sejtmembrán felbontása, a DNS kicsapódása alkohollal.",
      tools: "Érett eper vagy banán, mosogatószer vagy szappanoldat, só, desztillált víz, hideg izopropil-alkohol (vagy 96%-os etanol), kémcső, kávészűrő, fogpiszkáló, védőszemüveg.",
      steps: [
        "Összenyomjuk a gyümölcsöt kevés sós vízzel, majd hozzáadunk egy csepp mosogatószert, és lassan összekeverjük (habzás nélkül).",
        "Szűrjük át a keveréket kávészűrőn a sejttörmelék eltávolítására.",
        "A szűrletbe óvatosan rétegezzük a hideg alkoholt.",
        "Figyeljük a határfelületen megjelenő fehér, nyálkás, zselés DNS-szálakat, amelyeket fogpiszkálóval ki lehet emelni."
      ],
      observation: "A két folyadék határán fehéres, áttetsző, nyúlós anyag jelenik meg, amely forgatható, szálakat képez.",
      explanation: "A szappan felbontja a sejtmembrán lipidjeit, a só segít a fehérjék eltávolításában. A DNS vízben oldódik, de alkoholban nem, ezért kicsapódik és láthatóvá válik.",
      equation: "DNS (vizes oldatban) + etanol → DNS (kicsapódott, szilárd)",
      variables: "Független: az alkohol hozzáadása; függő: a kicsapódott DNS mennyisége; kontroll: alkohol nélküli szűrlet.",
      control: "A szűrlet alkohol hozzáadása nélkül (nem képződik látható csapadék).",
      level: "labor",
      reqLink: "3.8 Építőelemek – a nukleinsavak hidrolízisének termékei, nukleinsavak szerkezete",
      safety: "Az alkohol tűzveszélyes, és lenyelve mérgező: nyílt láng közelében nem használható, bőrre és szembe ne kerüljön. Védőszemüveg szükséges; az anyagot nem szabad elfogyasztani.",
      video: { search: "DNS kivonás eperből szappan alkohol kísérlet" }
    },
    {
      id: "nk-exp3",
      title: "PCR bemutatója – DNS sokszorosítása csőben",
      goal: "A polimeráz láncreakció három lépésének és az exponenciális sokszorosításnak a bemutatása.",
      tools: "PCR-készlet (DNS-minta, primerek, dNTP-k, hőstabil Taq-polimeráz, puffer), termocikler vagy három hőfürdő, mikrokémcsövek, védőszemüveg.",
      steps: [
        "A reakcióelegyet (DNS, primerek, dNTP, polimeráz, puffer) mikrokémcsőbe adagoljuk.",
        "95 °C-on 1 percig denaturáljuk a kétszálú DNS-t.",
        "50–65 °C-on hagyjuk a primereket illeszkedni, majd 72 °C-on a polimerázzal meghosszabbítjuk a szálakat.",
        "A ciklust 25–30-ször megismételjük, majd géllektroforézissel vagy fluoreszcens festéssel ellenőrizzük a terméket."
      ],
      observation: "A ciklusok számának növekedésével a cél DNS-szakasz mennyisége exponenciálisan nő; a gél egyetlen, éles sávot mutat a kívánt hossznál.",
      explanation: "Minden ciklusban a templát száma megduplázódik, mert az újonnan keletkezett szálak is templátként szolgálnak. A hőstabil polimeráz nem denaturálódik a 95 °C-os lépésben.",
      equation: "N = N₀ · 2ⁿ (n ciklus után)",
      variables: "Független: a ciklusok száma; függő: a termék mennyisége; kontroll: polimeráz nélküli negatív minta.",
      control: "Negatív kontroll: minden komponens, de DNS-minta nélkül – nem szabad terméket adni.",
      level: "labor",
      reqLink: "3.8 Egyéb – mutációk, géntechnológiai alkalmazások (kiegészítés)",
      safety: "A mintákat és a reagenseket bioszintű anyagokként kezeljük; védőszemüveg és kesztyű kötelező. A forró blokk égést okozhat. Otthoni kivitelezésre nem alkalmas.",
      video: { search: "PCR kísérlet bemutató polimeráz láncreakció" }
    }
  ],
  practice: [
    {
      id: "nk-p1", type: "mcq",
      q: "Melyik bázis tartozik a purinok közé?",
      options: ["Citozin", "Timin", "Adenin", "Uracil"],
      correct: 2,
      explain: "A purinok az adenin és a guanin; a citozin, timin és uracil pirimidinek.",
      retry: "A purinnak két összekapcsolt gyűrűje van."
    },
    {
      id: "nk-p2", type: "numeric",
      q: "Egy 1000 bázispárból álló DNS bázisainak 20%-a adenin. Hány hidrogénkötés található a molekulában?",
      answer: 2600, unit: "db", tolerance: 5,
      steps: [
        "Adatok: 1000 bázispár = 2000 bázis; A = 20%.",
        "Összefüggés: A = T, G = C; H-kötések = 2A + 3G.",
        "Behelyettesítés: A = 0,20 · 2000 = 400; T = 400; G = C = (2000 − 800)/2 = 600.",
        "Darabszám, nincs mértékegységváltás.",
        "Számítás: 2·400 + 3·600 = 800 + 1800 = 2600; ellenőrzés: 2600/1000 = 2,6 kötés/pár, észszerű."
      ],
      explain: "A bázisarány a teljes bázisszámra vonatkozik; a G+C párok három hidrogénkötést adnak.",
      retry: "Először számold ki A-t és T-t, a maradék fele G, fele C."
    },
    {
      id: "nk-p3", type: "text",
      q: "Írd le a DNS 5′-ATG CCA TTT-3′ szakaszának komplementer szálát, majd a róla átírt mRNS szekvenciáját, ha ez a szál a templát!",
      answer: "A komplementer DNS-szál: 3′-TAC GGT AAA-5′, azaz 5′-AAA TGG CAT-3′. Mivel az adott 5′-ATG CCA TTT-3′ szál a templát, az mRNS komplementer vele, 5′→3′ irányban: 5′-AAA UGG CAU-3′. A párosodás: DNS A → RNS U, DNS T → A, G → C, C → G; az RNS-ben timin helyett uracil van.",
      keywords: ["TAC GGT AAA", "AAA UGG CAU", "uracil", "komplementer", "5′", "3′"],
      accept: ["5′-AAAUGGCAU-3′", "AAA UGG CAU"],
      explain: "A templátszálról készült mRNS komplementer, és mindig 5′→3′ irányban írandó.",
      retry: "Helyettesíts: A→U, T→A, G→C, C→G, és figyeld az irányt!"
    },
    {
      id: "nk-p4", type: "mcq",
      q: "Miben különbözik az RNS a DNS-től?",
      options: ["Az RNS-nek nincs foszfátja", "Az RNS ribózt és uracilt tartalmaz, és általában egyszálú", "Az RNS-ben nincs guanin", "A DNS egyszálú, az RNS kétszálú"],
      correct: 1,
      explain: "A DNS dezoxiribózt és timint hordoz, két antiparalélis lánccal; az RNS ribózt és uracilt, általában egy szálat.",
      retry: "Melyik cukor és melyik pirimidinbázis van csak az RNS-ben?"
    },
    {
      id: "nk-p5", type: "numeric",
      q: "Egy kódoló DNS-szakasz 918 nukleotidból áll, és egy stop kodont tartalmaz. Hány aminosav van a keletkező fehérjében?",
      answer: 305, unit: "db", tolerance: 0.5,
      steps: [
        "Adatok: 918 nukleotid; 3 nukleotid/kodon; 1 stop kodon.",
        "Összefüggés: aminosavak = nukleotidok/3 − stop kodonok száma.",
        "Behelyettesítés: 918 / 3 = 306 kodon; 306 − 1 = 305 aminosav.",
        "Darabszám.",
        "Értelmezés: a polipeptidben 304 peptidkötés van, szintézisekor 304 víz távozik."
      ],
      explain: "A stop kodon nem kódol aminosavat.",
      retry: "Először oszd 3-mal, majd vond le egyet."
    },
    {
      id: "nk-p6", type: "text",
      q: "Egy DNS-kivonási kísérletben a gyümölcspépet szappanos, sós oldattal kezelik, majd hideg alkoholt rétegeznek a szűrletre. Magyarázd meg a megfigyelést és a lépések szerepét!",
      qHtml: "<table><tr><th>Lépés</th><th>Megfigyelés</th></tr><tr><td>Szappan hozzáadása</td><td>A pépe hígul, habzás minimalizálva</td></tr><tr><td>Szűrés</td><td>Tiszta, enyhén sárgás szűrlet</td></tr><tr><td>Hideg alkohol hozzáadása</td><td>Fehér, nyúlós csapadék a határfelületen</td></tr></table>",
      answer: "A szappan (detergens) felbontja a sejtmembránok foszfolipidjeit, így a sejttartalom, köztük a DNS kiszabadul. A só segít a fehérjék és más szennyezők leválasztásában, és megakadályozza, hogy a DNS túlságosan hidratált maradjon. A szűrés eltávolítja a sejtfal- és sejttörmeléket. A DNS vízben oldódik, de hideg alkoholban oldhatatlan: ezért a két folyadék határán kicsapódik, és fehér, nyúlós, zselés anyagként látható. Minél hidegebb az alkohol, annál kevésbé oldódik a DNS, annál több csapadék képződik.",
      keywords: ["szappan", "membrán", "só", "szűrés", "alkohol", "oldhatatlan", "kicsapódik"],
      accept: ["a DNS alkoholban nem oldódik", "detergens bontja a membránt"],
      explain: "A kísérlet a DNS oldhatósági tulajdonságain és a sejtfal felbontásán alapul.",
      retry: "Miért nem oldódik a DNS alkoholban, míg vízben igen?"
    },
    {
      id: "nk-p7", type: "mcq",
      q: "Melyik mutáció okozhat leolvasási keret eltolódását?",
      options: ["Egy bázis cseréje", "Egy bázis kiesése", "Egy aminosav cseréje a fehérjében", "Egy hidrogénkötés felbomlása"],
      correct: 1,
      explain: "A bázis kiesése (deláció) vagy beszúrása (inzerció) eltolja a hármas csoportosítást, tehát az egész utána következő szekvenciát.",
      retry: "Melyik változás változtatja meg a nukleotidok számát?"
    },
    {
      id: "nk-p8", type: "numeric",
      q: "Egy DNS-molekulát 20 PCR-ciklusnak vetnek alá. Hány másolat keletkezik elméletileg?",
      answer: 1048576, unit: "db", tolerance: 1000,
      steps: [
        "Adatok: N₀ = 1; n = 20 ciklus.",
        "Összefüggés: N = N₀ · 2ⁿ.",
        "Behelyettesítés: N = 2²⁰ = 1 048 576.",
        "Darabszám.",
        "Értelmezés: kb. 10⁶ másolat; a gyakorlatban a hatékonyság nem 100%, ezért kissé kevesebb."
      ],
      explain: "Minden ciklusban megduplázódik a templátok száma.",
      retry: "2²⁰ = 2¹⁰ · 2¹⁰ = 1024 · 1024."
    },
    {
      id: "nk-p9", type: "text",
      q: "Összetett feladat: egy DNS-molekula 600 bázispárból áll, és bázisainak 25%-a guanin. a) Mennyi az adenin és a timin száma? b) Hány hidrogénkötés van? c) Ha egy 45 nukleotidot tartalmazó kódoló szakaszáról (1 stop kodonnal) fehérje készül, hány peptidkötés lesz benne?",
      answer: "a) 600 bázispár = 1200 bázis; G = 0,25 · 1200 = 300, tehát C = 300. A maradék 600 bázis fele A, fele T: A = T = 300. b) H-kötések = 2A + 3G = 2·300 + 3·300 = 600 + 900 = 1500. c) 45 / 3 = 15 kodon; egy stop kodonnal 14 aminosav, tehát 14 − 1 = 13 peptidkötés. Ellenőrzés: A+T+G+C = 300+300+300+300 = 1200 bázis, rendben.",
      keywords: ["300", "1500", "15 kodon", "14 aminosav", "13 peptidkötés"],
      accept: ["1500 hidrogénkötés", "13 peptidkötés"],
      explain: "A feladat összekapcsolja a Chargaff-szabályt, a hidrogénkötések számítását és a gén → fehérje kódolást.",
      retry: "Lépésenként: összes bázis → G és C → A és T → H-kötések → kodonok → aminosavak → kötések."
    }
  ],
  pretest: [
    {
      id: "nk-d1", type: "mcq",
      q: "Mi nem tartozik a nukleotid alkotórészei közé?",
      options: ["Nitrogénbázis", "Pentóz", "Foszfát", "Aminosav"],
      correct: 3,
      explain: "A nukleotid bázisból, cukorból és foszfátból áll; az aminosav a fehérjék építőköve.",
      retry: "Melyik nem szerepel a bázis–cukor–foszfát felsorolásban?"
    },
    {
      id: "nk-d2", type: "mcq",
      q: "Melyik bázis párosodik a guaninnel a DNS-ben?",
      options: ["Adenin", "Timin", "Citozin", "Uracil"],
      correct: 2,
      explain: "A guanin mindig citozinhoz kapcsolódik, három hidrogénkötéssel.",
      retry: "A G≡C párt három vonallal szokás jelölni."
    },
    {
      id: "nk-d3", type: "mcq",
      q: "Melyik cukor van a DNS-ben?",
      options: ["Ribóz", "2-dezoxiribóz", "Glükóz", "Fruktóz"],
      correct: 1,
      explain: "A DNS a 2′-hidroxilcsoportjától megfosztott dezoxiribózt tartalmaz.",
      retry: "A nevében benne van: deoxi..."
    },
    {
      id: "nk-d4", type: "numeric",
      q: "Hány foszfodiészter kötés van 50 nukleotidot tartalmazó lineáris láncban?",
      answer: 49, unit: "db", tolerance: 0.1,
      steps: ["n nukleotidból n−1 kötés keletkezik.", "50 − 1 = 49."],
      explain: "Ugyanaz a szabály, mint a peptideknél.",
      retry: "Egy láncban mindig eggyel kevesebb kötés, mint egység."
    },
    {
      id: "nk-d5", type: "mcq",
      q: "Hány nukleotid alkot egy kodont?",
      options: ["1", "2", "3", "4"],
      correct: 2,
      explain: "Három nukleotid = egy kodon, ami egy aminosavat vagy stop jelet kódol.",
      retry: "4³ = 64 kodon, tehát 3 nukleotid kell hozzá."
    }
  ],
  recall: [
    { id: "nk-r1", lessonId: "nukleinsavak-l1", q: "Mi a nukleotid három alkotórésze?", a: "Bázis, pentóz (cukor), foszfát", accept: ["bázis cukor foszfát", "bázis, cukor, foszfát", "nukleobázis pentóz foszforsav"] },
    { id: "nk-r2", lessonId: "nukleinsavak-l1", q: "Melyik kötés kapcsolja a nukleotidokat?", a: "3′–5′ foszfodiészter kötés", accept: ["foszfodiészter", "3-5 foszfodiészter", "foszfátészter"] },
    { id: "nk-r3", lessonId: "nukleinsavak-l2", q: "Milyen irányúak a DNS láncai egymáshoz?", a: "Antiparalélis (5′→3′ és 3′→5′)", accept: ["antiparalélis", "ellentétes irányú", "5'->3' és 3'->5'"] },
    { id: "nk-r4", lessonId: "nukleinsavak-l2", q: "Hány hidrogénkötés van a G–C párban?", a: "3", accept: ["3", "három"] },
    { id: "nk-r5", lessonId: "nukleinsavak-l3", q: "Mi az RNS-ben a timin helyett?", a: "Uracil", accept: ["uracil", "U"] },
    { id: "nk-r6", lessonId: "nukleinsavak-l3", q: "Hány stop kodon van?", a: "3 (UAA, UAG, UGA)", accept: ["3", "három", "UAA UAG UGA"] },
    { id: "nk-r7", lessonId: "nukleinsavak-l4", q: "Mit jelent a félkonzervatív replikáció?", a: "Egy régi és egy új szálból álló új DNS", accept: ["egy régi egy új", "semi-konzervatív", "félkonzervatív"] },
    { id: "nk-r8", lessonId: "nukleinsavak-l4", q: "Hány másolat keletkezik n PCR-ciklus után?", a: "2ⁿ", accept: ["2^n", "2ⁿ", "2 az n-edik"] }
  ]
};
