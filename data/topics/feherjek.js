/* Források: helyi forrás (2.0: nem mellékelt) (3.7 Fehérjék, 3361–3399. sor);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt) */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["feherjek"] = {
  intro: "<p>A fehérjék a sejtek építőanyagai, katalizátorai, szállítói és védelmi rendszerei. Mindegyikük ugyanazzal a nyelvvel íródik: 20 aminosav betűiből épül fel egy aminosav-szekvencia, amely aztán hidrogénkötések, ionos kölcsönhatások és diszulfidhidak révén egyedi térszerkezetet ölt. Ebben a témában az aminosavak alapjaitól a gén és a fehérje kapcsolatáig haladunk. (Az aminocsoport általános kémiája az <a href=\"#/tananyag/nitrogen-tartalmu\">aminkat tárgyaló témában</a> található; az aminosavak felépítését itt tárgyaljuk.) <span class=\"badge badge-brand\">EMELT</span> A vizsga kedvenc kérdése: miért veszíti el a fehérje a funkcióját, ha a térszerkezete megbomlik, miközben az aminosav-szekvencia változatlan marad?</p>",
  meta: {
    level: "emelt",
    estimatedMinutes: 110,
    objectives: [
      "Leírni az α-aminosavak felépítését, az ikeriont és az esszenciális aminosavak fogalmát.",
      "Felírni a peptidkötés kialakulását és számolni a peptidek szekvenciáit és vízveszteségét.",
      "Megkülönböztetni a primer, szekunder, tercier és kvaterner szerkezetet a stabilizáló kölcsönhatások alapján.",
      "Magyarázni a denaturációt és a koaguláció két típusát.",
      "Értelmezni a biuret-, xantoprotein- és ninhidrin-próbát, valamint a gén–fehérje kapcsolatot."
    ],
    prerequisites: [
      { id: "szerves-alapok", title: "A szerves vegyületek alapjai", why: "A karboxil- és aminocsoport, a kondenzáció és a királis szénatom fogalma itt újra előjön." },
      { id: "nitrogen-tartalmu", title: "Nitrogéntartalmú szerves vegyületek", why: "Az aminok bázisos viselkedése magyarázza az aminosavak ikerionját." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A peptidek tömegéből és a hidrolízis vízigényéből számított feladatokhoz kell." }
    ],
    overview: [
      "Aminosavak: α-aminosavak, ikerion, esszenciális aminosavak, L-konfiguráció.",
      "Peptidkötés és primer szerkezet; peptidek számlálása, Emil Fischer és Frederick Sanger.",
      "Szekunder (α-hélix, β-redő), tercier és kvaterner szerkezet; diszulfidhidak.",
      "Denaturáció és koaguláció; reverzibilis és irreverzibilis változások.",
      "Kimutatások, enzimek, fehérjefunkciók és a gén → RNS → fehérje út."
    ],
    route: [
      "1. Aminosavak – ikerion és esszenciális aminosavak",
      "2. Peptidkötés és primer szerkezet",
      "3. Térszerkezet és denaturáció",
      "4. Kimutatások, enzimek és a génkapcsolat"
    ],
    sources: [
      { label: "Hivatalos követelmény – 3.7 Fehérjék", path: "helyi forrás (2.0: nem mellékelt)", covers: "A teljes 3.7 fejezet: aminosavak, peptidkötés, struktúraszintsek, denaturáció, kimutatások, jelentőség (3361–3399. sor)." },
      { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aminosavak, peptidek, fehérjeszerkezet és reakciók." },
      { label: "Fehérjék – ELTE, Bánóczi Zoltán", path: "helyi forrás (2.0: nem mellékelt)", covers: "Egyetemi előadás: aminosavak, peptidkötés, térszerkezet, denaturáció." },
      { label: "Kísérletek emelt érettségire", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fehérjék kimutatása, koaguláció, biuret- és xantoprotein-próba." }
    ]
  },
  sections: [
    {
      id: "feherjek-l1",
      title: "Aminosavak – két funkciós csoport egy molekulában",
      minutes: 26,
      objectives: [
        "Felismerni az α-aminosavak általános szerkezetét.",
        "Leírni az ikerion keletkezését és viselkedését savval, illetve lúggal szemben.",
        "Felsorolni az esszenciális aminosavakat, és magyarázni a fogalmat.",
        "Eldönteni, mely aminosavak királisak."
      ],
      prerequisites: ["#/tananyag/nitrogen-tartalmu – aminok bázisossága", "#/tananyag/szerves-alapok – királis szénatom"],
      html: `
        <p>A természetes fehérjéket felépítő aminosavak többsége <b>α-aminosav</b>: az aminocsoport és a karboxilcsoport is az <b>α-szénatomhoz</b> (a karboxil melletti szénhez) kapcsolódik. Általános képletük:</p>
        <div class="formula-block">H₂N–CH(R)–COOH &nbsp;&nbsp; ahol R = oldallánc (pl. H, CH₃, CH₂OH, CH₂SH)</div>
        <p>Az <b>R oldallánc</b> határozza meg az aminosav nevét, méretét, töltését és hidrofilitását. A 20 fehérjealkotó aminosav közül a <b>glicin</b> oldallánca H (ezért nem királis), az <b>alanin</b> CH₃, a <b>fenilalanin</b> benzilcsoport, a <b>cisztein</b> –CH₂SH csoportot hordoz. A fehérjékben szereplő aminosavak szinte kivétel nélkül az <b>L-konfigurációjúak</b>; a D-aminosavak bizonyos baktériumok sejtfalában fordulnak elő.</p>
        <h4>Bifunkciós jelleg és ikerion</h4>
        <p>Az aminosav két funkciós csoportot tartalmaz: a <b>–NH₂ bázisos</b>, a <b>–COOH savas</b>. Ezért a tiszta aminosav szilárd állapotban és vizes oldatban sem a H₂N–CH(R)–COOH alakban van, hanem <b>ikerionként</b> (zwitterionként): a karboxilcsoport leadja, az aminocsoport felveszi a protont.</p>
        <div class="formula-block">H₂N–CH(R)–COOH ⇌ ⁺H₃N–CH(R)–COO⁻ &nbsp; (ikerion)</div>
        <div class="step-list">
          <div>1. Sav hozzáadásakor a karboxilát rész protonálódik: ⁺H₃N–CH(R)–COO⁻ + H⁺ → ⁺H₃N–CH(R)–COOH (nettó +1 töltés).</div>
          <div>2. Lúg hozzáadásakor az ammóniumcsoport lead egy protont: ⁺H₃N–CH(R)–COO⁻ + OH⁻ → H₂N–CH(R)–COO⁻ + H₂O (nettó −1 töltés).</div>
          <div>3. Az a pH, amelynél az aminosav nettó töltése zérus, az <b>izoelektromos pont</b> (pI). Glicinre kb. 6,0; savas oldalláncú aminosavakra 3 körül, bázisosakra 9–11 körül.</div>
        </div>
        <p>Ez a viselkedés magyarázza, hogy az aminosavak <b>amfoter</b> vegyületek: savval és lúggal egyaránt reagálnak. Az aminok bázisosságának általános tárgyalása az <a href=\"#/tananyag/nitrogen-tartalmu\">nitrogéntartalmú szerves vegyületek</a> témában található; itt a hangsúly a két csoport egymásra hatásán van.</p>
        <h4>Esszenciális aminosavak</h4>
        <p>Az <b>esszenciális aminosavakat</b> az emberi szervezet nem képes előállítani, ezért táplálékkal kell bevinni. Kilenc ilyen van: <b>hisztidin, izoleucin, leucin, lizin, metionin, fenilalanin, treonin, triptofán, valin</b>. A belőlük hiányzó étrend fehérjehiányhoz vezet, még ha a fehérje mennyisége egyébként elég is.</p>
        <div class=\"callout\"><b>Gyakori hiba:</b> a glicint királisnak mondják, mert „minden aminosav az”. A glicin R-csoportja H, tehát a α-szénhez két azonos hidrogén kapcsolódik: <b>nem királis</b>. A többi 19 fehérjealkotó aminosavnak van királis centruma.</div>
        <h4>Kidolgozott példa – ikerion töltései és anyagmennyiség</h4>
        <div class=\"step-list\">
          <div><b>Adatok:</b> 1,50 g glicin; M(C₂H₅NO₂) = 75,1 g/mol; az ikerion ⁺H₃N–CH₂–COO⁻.</div>
          <div><b>Összefüggés:</b> n = m / M; minden ikerionban egy +1 és egy −1 töltés van.</div>
          <div><b>Behelyettesítés:</b> n = 1,50 g / 75,1 g/mol = 0,0200 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> g / (g/mol) = mol; a töltések száma anyagmennyiségben is kifejezhető: 0,0200 mol pozitív és 0,0200 mol negatív töltés.</div>
          <div><b>Eredmény és értelmezés:</b> a minta nettó töltése zérus (0,0200 − 0,0200 = 0 mol töltés), de ionos jellege miatt jól oldódik vízben, és vezetőképessége mérhető. Ha erős savat adunk hozzá, a negatív töltések száma lecsökken; ha lúgot, a pozitívoké.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "Az aminosavat semleges H₂N–CH(R)–COOH alakban írják le vizes oldatra.", why: "A belső protonátadás miatt ikerion van jelen: ⁺H₃N–CH(R)–COO⁻, amely kifelé semleges, de belül két töltést hordoz." },
        { mistake: "A glicint királisnak tartják.", why: "A R = H miatt két azonos csoport kapcsolódik az α-szénhez; a többi 19 aminosav királis." },
        { mistake: "Az esszenciális aminosavakat „fontosabbnak” hiszik a többieknél.", why: "Esszenciális azt jelenti, hogy a szervezet nem szintetizálja őket; a nem esszenciálisak ugyanannyira nélkülözhetetlenek, csak előállíthatók." },
        { mistake: "A D- és L-aminosavakat a forgatási irány szerint nevezik el.", why: "A D/L a glicerinaldehidhez viszonyított konfiguráció; a fehérjék L-aminosavakból épülnek." }
      ],
      summary: [
        "Az α-aminosavak képlete H₂N–CH(R)–COOH; a R-csoport határozza meg az aminosavat.",
        "Aminocsoportjuk és karboxilcsoportjuk miatt amfoterek: ikerion formájában vannak jelen.",
        "Savval kationná, lúggal anionná válnak; az izoelektromos ponton nettó töltésük zérus.",
        "Kilenc esszenciális aminosav van; a glicin kivételével mind királisak."
      ],
      selfCheck: [
        "Miért oldódik jobban a glicin vízben, mint egy hasonló molekulatömegű karbonsav?",
        "Hogyan néz ki a glicin ikerionja?",
        "Mi történik az alanin ikerionjával, ha sósavat adunk hozzá?",
        "Melyik aminosav nem királis, és miért?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.7 Szerkezet", path: "helyi forrás (2.0: nem mellékelt)", covers: "α-aminosavak, peptidkötés, primer struktúra (3362–3368. sor)." },
        { label: "Fehérjék – ELTE, Bánóczi Zoltán", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aminosavak felépítése, ikerion, esszenciális aminosavak." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aminosavak sav-bázis tulajdonságai." }
      ]
    },
    {
      id: "feherjek-l2",
      title: "Peptidkötés és primer szerkezet",
      minutes: 30,
      objectives: [
        "Leírni a peptidkötés kialakulását kondenzációval.",
        "Számolni a peptidkötések és a kilépő vízmolekulák számát.",
        "Kiszámolni egy peptid moláris tömegét az aminosavak tömege alapján.",
        "Ismertetni Emil Fischer és Frederick Sanger munkásságát."
      ],
      prerequisites: ["feherjek-l1 – aminosavak", "#/tananyag/szerves-alapok – kondenzáció"],
      html: `
        <p>Ha két aminosav karboxilcsoportja és aminocsoportja vízkilépéssel összekapcsolódik, <b>peptidkötés</b> (amidkötés, –CO–NH–) keletkezik. A termék <b>dipeptid</b>. A reakció a karboxilcsoport és az aminocsoport kondenzációja:</p>
        <div class="formula-block">H₂N–CHR¹–COOH + H₂N–CHR²–COOH → H₂N–CHR¹–CO–NH–CHR²–COOH + H₂O</div>
        <p>A kötésben lévő C–N kötés <b>részben kettős kötés jellegű</b>, mert a nitrogén nemkötő elektronpárja delokalizálódik a karbonil felé <a href=\"#/tananyag/molekulak\">delokalizált elektronok</a>. Ezért a peptidkötés <b>síkos, merev</b> – ez a térszerkezet kialakulásának egyik alapja. A peptidlánc két vége különbözik: a szabad –NH₂ az <b>N-terminális</b>, a szabad –COOH a <b>C-terminális</b>; a szekvenciát mindig N → C irányban írjuk.</p>
        <h4>Számolási szabályok</h4>
        <div class=\"formula-block\">n aminosavból (n − 1) peptidkötés + (n − 1) H₂O &nbsp;→&nbsp; polipeptid</div>
        <div class=\"step-list\">
          <div>1. Egy dipeptidben 1 peptidkötés keletkezik, 1 víz távozik.</div>
          <div>2. Egy tripeptidben 2 kötés, 2 víz.</div>
          <div>3. Egy n tagú láncban (n − 1) kötés és (n − 1) víz.</div>
          <div>4. A polipeptid moláris tömege: M(peptid) = ΣM(aminosavak) − (n − 1) · 18 g/mol.</div>
          <div>5. A <b>primer szerkezet</b> az aminosavak pontos sorrendje (szekvenciája). Ugyanazokból az aminosavakból más sorrend más fehérjét jelent.</div>
        </div>
        <h4>Peptidek számlálása <span class=\"badge badge-brand\">EMELT</span></h4>
        <ul>
          <li>Két <i>különböző</i> aminosavból (pl. glicin és alanin) <b>2 dipeptid</b> épülhet: Gly–Ala és Ala–Gly.</li>
          <li>Három különböző aminosavból, ha mindegyiket egyszer használjuk: 3! = <b>6 tripeptid</b>.</li>
          <li>Általánosan: n különböző aminosav egyszeri felhasználásával n! különböző peptid keletkezik.</li>
          <li>Ha ismétlődés is megengedett, k hosszú peptid n fajta aminosavból: n<sup>k</sup> lehetőség (pl. 2 fajtából 3 hosszú: 2³ = 8).</li>
        </ul>
        <p><b>Emil Fischer</b> a 19. század végén tisztázta az aminosavak konfigurációját, kidolgozta a peptidszintézis módszerét, és bevezette a szekvencia fogalmát. <b>Frederick Sanger</b> 1951-ben meghatározta az inzulin két láncának aminosav-sorrendját – ez volt az első fehérjeszekvenálás. Később a DNS-szekvenálás módszerét is kidolgozta, és két Nobel-díjat kapott (1958, 1980). A hivatalos követelmény emelt szinten kifejezetten kéri munkásságuk ismeretét.</p>
        <div class=\"callout\"><b>Gyakori hiba:</b> a peptid moláris tömegét úgy számolják, hogy csak összeadják az aminosavak tömegét. Minden kötésnél egy H₂O (18 g/mol) távozik, ezt mindenképpen le kell vonni.</div>
        <h4>Kidolgozott példa – tripeptid tömege</h4>
        <div class=\"step-list\">
          <div><b>Adatok:</b> a Gly–Ala–Val tripeptid; M(glicin) = 75,1, M(alanin) = 89,1, M(valin) = 117,2 g/mol; n(peptid) = 0,0100 mol.</div>
          <div><b>Összefüggés:</b> M(peptid) = ΣM(aminosavak) − 2 · 18,0; m = n · M.</div>
          <div><b>Behelyettesítés:</b> ΣM = 75,1 + 89,1 + 117,2 = 281,4 g/mol; M(peptid) = 281,4 − 36,0 = 245,4 g/mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> minden tag g/mol; m = 0,0100 mol · 245,4 g/mol = 2,454 g.</div>
          <div><b>Kerekítés és értelmezés:</b> 2,45 g tripeptid keletkezik. Ellenőrzés hidrolízissel: 2,454 g peptid + 0,360 g víz = 2,814 g = a három aminosav tömege, tehát a tömegmegmaradás teljesül.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A peptidkötést éterkötésnek (–CO–O–) írják.", why: "A peptidkötés amidkötés: –CO–NH–, azaz a karboxil OH-ját az –NH– rész helyettesíti." },
        { mistake: "Egy n tagú peptidnél n vízmolekulát számolnak.", why: "A láncban (n − 1) kötés van, ezért (n − 1) víz távozik." },
        { mistake: "A Gly–Ala és az Ala–Gly ugyanazt a dipeptidet jelenti.", why: "A sorrend számít: az N-terminális aminosav más, így két különböző molekuláról van szó." },
        { mistake: "A peptidkötést teljesen egyszeres kötésnek képzelik.", why: "A nitrogén elektronpárja delokalizálódik, ezért a kötés síkos és merev – ez magyarázza a szekunder szerkezetet." }
      ],
      summary: [
        "A peptidkötés –CO–NH– csoport, amely kondenzációval keletkezik.",
        "n aminosavból (n − 1) kötés és (n − 1) víz keletkezik.",
        "A primer szerkezet az aminosavak sorrendje N-terminálistól C-terminálisig.",
        "Fischer a konfigurációkat és a szintézist, Sanger a szekvenálást dolgozta ki."
      ],
      selfCheck: [
        "Hány peptidkötés van egy 5 aminosavból álló peptidben?",
        "Miért merev a peptidkötés?",
        "Hány különböző tripeptid állítható elő három különböző aminosavból?",
        "Mit jelent az N-terminális?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.7 Szerkezet", path: "helyi forrás (2.0: nem mellékelt)", covers: "Dipeptid származtatása, polipeptidlánc jelölése, Fischer és Sanger munkássága (3362–3381. sor)." },
        { label: "Fehérjék – ELTE, Bánóczi Zoltán", path: "helyi forrás (2.0: nem mellékelt)", covers: "Peptidkötés, szekvencia, peptidek számlálása." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Peptidkötés kémiája és a szekvenálás alapjai." }
      ]
    },
    {
      id: "feherjek-l3",
      title: "A fehérjék térszerkezete és a denaturáció",
      minutes: 32,
      objectives: [
        "Megkülönböztetni a primer, szekunder, tercier és kvaterner szerkezetet.",
        "Magyarázni az α-hélix és a β-redő kialakulását hidrogénkötésekkel.",
        "Felsorolni a harmadlagos szerkezetet stabilizáló kölcsönhatásokat.",
        "Magyarázni a denaturációt és a koaguláció két formáját."
      ],
      prerequisites: ["feherjek-l2 – peptidkötés", "#/tananyag/kemiai-kotesek – hidrogénkötés és másodrendű kötések"],
      html: `
        <p>A fehérje <b>biologiai fungciója csak a megfelelő térszerkezettel jár együtt</b>. A szerkezetet négy szinten szokás leírni.</p>
        <div class=\"step-list\">
          <div>1. <b>Primer struktúra:</b> az aminosavak sorrendje, kovalens peptidkötésekkel rögzítve. Ez határozza meg az összes magasabb szintet.</div>
          <div>2. <b>Szekunder struktúra:</b> a polipeptid gerincéből (C=O és N–H csoportokból) kialakuló <b>hidrogénkötések</b> eredménye. Két fő típusa az <b>α-hélix</b> (pl. keratin; hidrogénkötések a láncon belül, kb. 3,6 aminosav/menet) és a <b>β-redő</b> (pl. fibroin; egymás mellett futó láncok közötti hidrogénkötések). <span class=\"badge badge-brand\">EMELT</span> A β-konformációban a láncok teljesen kinyújtottak, ezért a selyem fényes, rugalmatlan, de szakítószilárd.</div>
          <div>3. <b>Tercier struktúra:</b> a teljes lánc térbeli összecsavarodása, amelyet az <b>oldalláncok</b> kölcsönhatásai tartanak össze: hidrogénkötések, ionos kölcsönhatások, diszperziós (hidrofób) kölcsönhatások és a <b>diszulfidhíd</b> (–S–S–). Ez utóbbi <b>kovalens kötés</b>, két cisztein egységből keletkezik oxidációval – ezért erősebb, mint a többi. A fibrilláris fehérjék (keratin, kollagén, fibroin) hosszúkásak, vízben oldhatatlanok; a globuláris fehérjék (enzimek, hemoglobin, albumin) tömörek, gyakran vízoldhatók.</div>
          <div>4. <b>Kvaterner struktúra:</b> több polipeptid alegység összekapcsolódása. Például a <b>hemoglobin</b> négy alegységből áll (2 α + 2 β), és összesen négy vasat tartalmazó hemcsoportja van.</div>
        </div>
        <div class=\"callout\"><b>Gyakori hiba:</b> a peptidkötést és a diszulfidhidat összekeverik. A peptidkötés a lánc <i>gerincét</i> építi (–CO–NH–), a diszulfidhíd két <i>oldalláncot</i> köt össze (–S–S–), és kovalens, tehát sokkal erősebb, mint egy hidrogénkötés.</div>
        <h4>Denaturáció</h4>
        <p>A <b>denaturáció</b> a fehérje magasabb rendű szerkezetének (szekunder, tercier, kvaterner) felbomlása, miközben a <b>primer struktúra, azaz az aminosav-sorrend változatlan marad</b>. Okai: melegítés, pH-változás, nehézfém-ionok (Hg²⁺, Pb²⁺, Ag⁺), alkohol, erős sóoldat, UV-sugárzás, mechanikai hatás (habverés). A hatás: az aktív中心 vagy a kötőhely alakja megszűnik, ezért a fehérje <b>elveszíti biológiai funkcióját</b>, gyakran oldhatatlanná válik.</p>
        <div class=\"step-list\">
          <div><b>Reverzibilis koaguláció:</b> a térszerkezet csak annyira változik meg, hogy a fehérje kicsapódik, de megfelelő körülmények között visszaoldódik és funkciója visszatér (pl. bizonyos sók hatására, „salting out”).</div>
          <div><b>Irreverzibilis koaguláció:</b> a szerkezet tartósan károsodik; a tojásfehérje főzésekor a fehérje megszilárdul, és már nem oldódik vissza.</div>
          <div>A hivatalos követelmény mindkét típus különbségét kiemeli: nem minden kicsapódás végleges, de a legtöbb mindennapi példa (főzés, sav, nehézfém) irreverzibilis.</div>
        </div>
        <h4>Kidolgozott példa – hemoglobin peptidkötései</h4>
        <div class=\"step-list\">
          <div><b>Adatok:</b> a hemoglobin 2 db α-láncból (141 aminosav/lánc) és 2 db β-láncból (146 aminosav/lánc) áll.</div>
          <div><b>Összefüggés:</b> egy láncon belül (n − 1) peptidkötés van; a láncok között nincs peptidkötés.</div>
          <div><b>Behelyettesítés:</b> α-láncok: 2 · (141 − 1) = 280 kötés; β-láncok: 2 · (146 − 1) = 290 kötés.</div>
          <div><b>Ellenőrzés:</b> összesen 574 aminosav, 4 lánc → 574 − 4 = 570 peptidkötés.</div>
          <div><b>Értelmezés:</b> a teljes hidrolízishez 570 mol víz kellene 1 mol hemoglobinhoz; a négy alegységet nem peptidkötés, hanem elsősorban nem kovalens kölcsönhatások tartják együtt.</div>
        </div>
        <p><b>Sarlósejtes vérszegénység (emelt kapcsolódás):</b> a β-lánc 6. aminosava glutaminsav helyett valin. Egyetlen aminosavcsere megváltoztatja a fehérje felszínének töltését, ami a hemoglobin molekulák összetapadását és a vörösvérsejtek alakváltozását okozza. Ez mutatja, hogy a primer szerkezet kis változása is drámai funkcionális következménnyel járhat.</p>
      `,
      commonMistakes: [
        { mistake: "A denaturáció során a peptidkötések szakadnak meg.", why: "A primer szerkezet változatlan; a magasabb szintű kölcsönhatások (gyakran hidrogénkötések) bomlanak le." },
        { mistake: "A diszulfidhidat gyenge másodrendű kötésnek hiszik.", why: "A –S–S– kovalens kötés, tehát az egyik legerősebb stabilizáló erő a fehérjében." },
        { mistake: "Minden kicsapódást irreverzibilisnek mondanak.", why: "A hivatalos követelmény megkülönbözteti a reverzibilis és irreverzibilis koagulációt." },
        { mistake: "A hemoglobin négy láncát peptidkötésnek kötik össze.", why: "Az alegységeket nem kovalens kölcsönhatások kapcsolják; peptidkötés csak a láncokon belül van." }
      ],
      summary: [
        "Négy struktúraszint: primer (szekvencia), szekunder (α-hélix, β-redő), tercier, kvaterner.",
        "A szekunder szerkezetet a gerinc hidrogénkötései, a tercieret az oldalláncok kölcsönhatásai tartják.",
        "A diszulfidhíd kovalens kötés két cisztein között.",
        "Denaturációkor a térszerkezet bomlik le, a primer struktúra megmarad; a koaguláció lehet reverzibilis vagy irreverzibilis."
      ],
      selfCheck: [
        "Milyen kötések tartják össze az α-hélixet?",
        "Mi a különbség a fibrilláris és a globuláris fehérjék között?",
        "Mi történik a fehérjével főzéskor? Változik-e az aminosav-sorrend?",
        "Hány peptidkötés van a hemoglobinban?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.7 Szerkezet, koaguláció", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szekunder, tercier, kvaterner struktúra, β-redő, α-hélix, reverzibilis/irreverzibilis koaguláció (3362–3389. sor)." },
        { label: "Fehérjék – ELTE, Bánóczi Zoltán", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fehérjék térszerkezete, kölcsönhatások, denaturáció." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Struktúraszintsek és denaturáció." }
      ]
    },
    {
      id: "feherjek-l4",
      title: "Kimutatások, enzimek és a génkapcsolat",
      minutes: 28,
      objectives: [
        "Értelmezni a biuret-, a xantoprotein- és a ninhidrin-próbát.",
        "Felsorolni a fehérjék fő biológiai funkcióit.",
        "Magyarázni az enzimek katalitikus sajátosságait.",
        "Összekapcsolni a DNS szakaszát az aminosav-szekvenciával."
      ],
      prerequisites: ["feherjek-l2 – primer szerkezet", "feherjek-l3 – denaturáció", "#/tananyag/nukleinsavak"],
      html: `
        <h4>Kimutatási reakciók</h4>
        <div class=\"step-list\">
          <div>1. <b>Biuret-próba:</b> lúgos környezetben réz(II)-ionokhoz legalább két peptidkötés koordinálódik, és <b>ibolya (rózsás ibolya)</b> komplex keletkezik. A reakció nevének oka: a biuret (H₂N–CO–NH–CO–NH₂) maga is ibolyára színeződik. A szabad aminosavak negatívok, a tripeptidektől pozitív a próba.</div>
          <div>2. <b>Xantoprotein-reakció:</b> <b>tömény salétromsav</b> az aromás aminosavak (fenilalanin, tirozin, triptofán) gyűrűjét nitrálja, és <b>sárga</b> színezéket képez. Lúgosítva a szín <b>narancssárgára</b> mélyül. Ezért sárgul a bőr salétromsavtól, és ezért mutat a tojásfehérje, a gyapjú, a selyem is pozitív reakciót.</div>
          <div>3. <b>Ninhidrin-próba:</b> a szabad aminosavakkal (és a fehérjék N-terminálisával) reagálva <b>kékes-ibolya</b> színű terméket ad (Ruhemann-ibolya); <b>prolinnál sárga</b> a szín. A hivatalos követelmény 3.7 pontja a biuretet és a xantoproteint sorolja fel; a ninhidrin a gyakorlatban és a legtöbb tankönyvben szerepel, ezért itt ismertetjük.</div>
        </div>
        <div class=\"callout\"><b>Gyakori hiba:</b> a biuret-próbát aminosavak kimutatására használják. A biuret legalább <b>két peptidkötést</b> kíván, tehát dipeptidre még negatív, tripeptidtől pozitív.</div>
        <h4>A fehérjék funkciói</h4>
        <ul>
          <li><b>Szerkezeti anyagok:</b> keratin (haj, köröm, bőr), kollagén (inak, bőr), fibroin (selyem).</li>
          <li><b>Enzimek:</b> biológiai katalizátorok; szinte mindegyik fehérje. Specifikusak az alzatra, aktív központjuk van, optimális hőmérséklettel és pH-val működnek, és maguk is denaturálódnak.</li>
          <li><b>Hormonok:</b> pl. az inzulin (51 aminosav, két lánc, 3 diszulfidhíd).</li>
          <li><b>Immunanyagok:</b> az antitestek (immunglobulinok) felismerik és megkötik az antigéneket.</li>
          <li><b>Transzportmolekulák:</b> hemoglobin (O₂), albumin (zsírsavak, gyógyszerek).</li>
          <li><b>Mozgásért felelős fonalak:</b> aktin és miozin az izomban.</li>
          <li><b>Végső energiatartalék:</b> a szervezet szénhidrát- és zsírkészleteinek kimerülése után bontja le a fehérjéket.</li>
        </ul>
        <h4>A gén és a fehérje kapcsolata <span class=\"badge badge-brand\">EMELT</span></h4>
        <p>A fehérje aminosav-sorrendjét a DNS-ben tárolt információ határozza meg. Az út: <b>DNS → transzkripció → mRNS → transzláció → polipeptid → térszerkezet → funkció</b>. A Lawrence-típusú kódban mindhárom nukleotid (egy <b>kodon</b>) egy aminosavat jelöl; 64 kodon kódol 20 aminosavat plusz a stop jeleket, ezért a kód <b>degenerált</b>. Ha a DNS szekvenciája megváltozik (<b>mutáció</b>), a leolvasott aminosav-sorrend is megváltozhat, ami a térszerkezetet és a funkciót is befolyásolja (lásd a sarlósejtes vérszegénységet az előző leckében). Részletek: <a href=\"#/tananyag/nukleinsavak\">nukleinsavak</a>.</p>
        <h4>Kidolgozott példa – egy génből egy fehérje</h4>
        <div class=\"step-list\">
          <div><b>Adatok:</b> egy kódoló DNS-szakasz 915 nukleotidot tartalmaz egyetlen stop kodonnal (a stop nem kódol aminosavat).</div>
          <div><b>Összefüggés:</b> 3 nukleotid = 1 kodon = 1 aminosav; peptidkötések száma = aminosavak száma − 1.</div>
          <div><b>Behelyettesítés:</b> kodonok száma = 915 / 3 = 305; aminosavak száma = 305 − 1 = 304; peptidkötések = 304 − 1 = 303.</div>
          <div><b>Mértékegység-ellenőrzés:</b> nukleotid / (nukleotid/kodon) = kodon; kodon → aminosav → kötés, mind darabszám.</div>
          <div><b>Értelmezés:</b> a keletkező polipeptid 304 aminosavból áll, szintézisekor 303 víz távozik. Ha a génben egy bázis kiesne, a leolvasási keret eltolódna (frameshift), és az egész utána következő szekvencia megváltozna.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A biuret-próbával aminosavakat akarnak kimutatni.", why: "A biuret legalább két peptidkötést igényel: szabad aminosavra negatív." },
        { mistake: "A xantoprotein-próbát híg salétromsavval végzik.", why: "Az aromás gyűrű nitrálásához tömény HNO₃ szükséges, ezért ez a próba bemutató jellegű." },
        { mistake: "Egy kodonhoz több aminosavat rendelnek.", why: "Egy kodon (3 nukleotid) pontosan egy aminosavat vagy stop jelet kódol; a 64 kodon és 20 aminosav közötti különbséget a degeneráció okozza." },
        { mistake: "Az enzimeket mindig fehérjének mondják kivétel nélkül.", why: "A legtöbb enzim fehérje, de néhány RNS-molekula is katalizál (ribozim) – emelt szinten ez is előfordulhat." }
      ],
      summary: [
        "Biuret: ibolya komplex legalább 2 peptidkötésre; xantoprotein: sárga/narancssárga aromás aminosavakra; ninhidrin: kék-ibolya szabad aminosavakra.",
        "A fehérjék funkciói: struktúra, katalízis, hormonok, immunvédelem, transzport, mozgás, energiatartalék.",
        "Az enzimek specifikus, fehérje alapú biológiai katalizátorok, amelyek denaturálódnak.",
        "3 nukleotid = 1 kodon = 1 aminosav; a gén szekvenciája határozza meg a fehérje primer struktúráját."
      ],
      selfCheck: [
        "Melyik próba mutatja ki legalább két peptidkötést?",
        "Miért sárgul a bőr tömény salétromsavtól?",
        "Mennyi aminosav van egy 915 nukleotidot tartalmazó, egy stop kodont magában foglaló kódoló szakasz termékében?",
        "Miért elég egyetlen bázis cseréje a sarlósejtes vérszegénységhez?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.7 Kimutatás, jelentőség", path: "helyi forrás (2.0: nem mellékelt)", covers: "Biuretpróba, xantoprotein-reakció, enzimek, hormonok, immunanyagok, transzport, mozgás, energiatartalék (3382–3399. sor)." },
        { label: "Kísérletek emelt érettségire", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fehérjekimutatás kísérleti leírása." },
        { label: "Fehérjék – ELTE, Bánóczi Zoltán", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kimutatási reakciók és biológiai funkciók." }
      ]
    }
  ],
  examTips: [
    "Az ikerion mindig ⁺H₃N–CH(R)–COO⁻: egy pozitív és egy negatív töltés, kifelé semleges.",
    "Peptidkötések és vízmolekulák száma mindig n − 1 egy lineáris láncon; a tömegnél ezt vond le.",
    "A Gly–Ala és az Ala–Gly két különböző dipeptid – a sorrend számít.",
    "A diszulfidhíd kovalens; a szekunder szerkezetet viszont hidrogénkötések tartják össze.",
    "Denaturáció: térszerkezet igen, aminosav-szekvencia nem változik. Ezt a mondatot szó szerint lehet kérni.",
    "A biuret legalább két peptidkötést igényel; szabad aminosavval negatív.",
    "A xantoproteinhez tömény salétromsav kell – ezért bemutató, nem otthoni kísérlet.",
    "A génből fehérjét számolva: 3 nukleotid → 1 aminosav, stop kodon nem kódol, kötések = aminosavak − 1."
  ],
  keyTerms: [
    { term: "α-aminosav", def: "Aminocsoportot és karboxilcsoportot egyaránt tartalmazó vegyület, ahol mindkettő az α-szénatomhoz kapcsolódik: H₂N–CH(R)–COOH." },
    { term: "ikerion (zwitterion)", def: "Az aminosav belső protonátadással keletkezett alakja: ⁺H₃N–CH(R)–COO⁻, két töltéssel, de nettó zérus töltéssel." },
    { term: "izoelektromos pont (pI)", def: "Az a pH, amelyen az aminosav vagy fehérje nettó töltése zérus." },
    { term: "esszenciális aminosav", def: "Olyan aminosav, amelyet az emberi szervezet nem képes előállítani, ezért táplálékkal kell bevinni." },
    { term: "peptidkötés", def: "A karboxil- és aminocsoport kondenzációjával keletkező –CO–NH– amidkötés." },
    { term: "primer struktúra", def: "A polipeptid aminosav-sorrendje az N-terminálistól a C-terminálisig." },
    { term: "szekunder struktúra", def: "A lánc gerincének hidrogénkötéseiből eredő α-hélix vagy β-redő szerkezet." },
    { term: "tercier struktúra", def: "A polipeptid teljes térbeli alakja, amelyet az oldalláncok kölcsönhatásai stabilizálnak." },
    { term: "kvaterner struktúra", def: "Több polipeptid alegység összekapcsolódásából álló fehérjeszerkezet (pl. hemoglobin)." },
    { term: "diszulfidhíd", def: "Két cisztein oldalláncából keletkező kovalens –S–S– kötés." },
    { term: "denaturáció", def: "A fehérje magasabb rendű szerkezetének felbomlása változatlan primer struktúra mellett, funkcióvesztéssel." },
    { term: "koaguláció", def: "A fehérje kicsapódása; lehet reverzibilis vagy irreverzibilis." },
    { term: "biuret-próba", def: "Lúgos réz(II)-oldattal végzett kimutatás: legalább két peptidkötés esetén ibolya színű komplex keletkezik." },
    { term: "xantoprotein-reakció", def: "Tömény salétromsavval végzett kimutatás: az aromás aminosavak sárgára, lúgosítva narancssárgára színeződnek." },
    { term: "enzim", def: "Biológiai katalizátor, legtöbbször fehérje; specifikus, aktív központja van, és denaturálódik." }
  ],
  flashcards: [
    { id: "fh-01", q: "Mi az aminosavak általános képlete?", a: "H₂N–CH(R)–COOH." },
    { id: "fh-02", q: "Mi az ikerion?", a: "⁺H₃N–CH(R)–COO⁻; az aminosav belső protonátadással keletkezett, nettó semleges alakja." },
    { id: "fh-03", q: "Mi történik az aminosavval sav hozzáadásakor?", a: "A karboxilát protonálódik, nettó +1 töltésű kation keletkezik." },
    { id: "fh-04", q: "Hány esszenciális aminosav van?", a: "9: hisztidin, izoleucin, leucin, lizin, metionin, fenilalanin, treonin, triptofán, valin." },
    { id: "fh-05", q: "Melyik aminosav nem királis?", a: "A glicin, mert R = H, így két azonos csoport kapcsolódik az α-szénhez." },
    { id: "fh-06", q: "Mi a peptidkötés?", a: "A –CO–NH– amidkötés, amely kondenzációval keletkezik." },
    { id: "fh-07", q: "Hány peptidkötés van egy n tagú peptidben?", a: "n − 1; ugyanennyi víz távozik." },
    { id: "fh-08", q: "Hány dipeptid keletkezik két különböző aminosavból?", a: "2: Gly–Ala és Ala–Gly." },
    { id: "fh-09", q: "Mit jelent a primer struktúra?", a: "Az aminosavak sorrendje N-terminálistól C-terminálisig." },
    { id: "fh-10", q: "Milyen kötések tartják össze az α-hélixet?", a: "Hidrogénkötések a polipeptid gerincének C=O és N–H csoportjai között." },
    { id: "fh-11", q: "Melyik fehérjére jellemző a β-redő?", a: "A fibroinra (selyem); az α-hélix a keratinra jellemző." },
    { id: "fh-12", q: "Mi a diszulfidhíd?", a: "Két cisztein közötti kovalens –S–S– kötés." },
    { id: "fh-13", q: "Hány alegysége van a hemoglobinnak?", a: "4 (2 α + 2 β), kvaterner szerkezet." },
    { id: "fh-14", q: "Mi a denaturáció?", a: "A térszerkezet felbomlása változatlan aminosav-sorrend mellett, funkcióvesztéssel." },
    { id: "fh-15", q: "Mi a különbség a reverzibilis és irreverzibilis koaguláció között?", a: "A reverzibilis visszaoldódhat és funkciója visszatérhet, az irreverzibilis nem (pl. főtt tojásfehérje)." },
    { id: "fh-16", q: "Melyik próba igényel legalább két peptidkötést?", a: "A biuret-próba; ibolya színt ad." },
    { id: "fh-17", q: "Mi a xantoprotein-reakció?", a: "Tömény salétromsav sárgára nitrálja az aromás aminosavakat; lúgra narancssárga." },
    { id: "fh-18", q: "Hány nukleotid kódol egy aminosavat?", a: "3 (egy kodon); 915 nukleotid egy stop kodonnal 304 aminosavat jelöl." }
  ],
  experiments: [
    {
      id: "fh-exp1",
      title: "Tojásfehérje denaturációja – hő és sav hatása",
      goal: "A fehérje irreverzibilis koagulációjának megfigyelése melegítéssel és sav hozzáadásával.",
      tools: "Tojásfehérje, két kémcső vagy kis üveg, vízfürdő (vagy meleg víz), ecet, kanál, védőszemüveg.",
      steps: [
        "Egy kémcsőbe tiszta tojásfehérjét teszünk, és lassan melegítjük vízfürdőben.",
        "A másik kémcsőben tojásfehérjét hígítunk kevés vízzel, és néhány csepp ecetet adunk hozzá.",
        "Figyeljük az átlátszó oldat megtejésedését, megszilárdulását.",
        "Próbáljuk meg a kicsapódott fehérjét újra vízben oldani."
      ],
      observation: "A melegített, illetve a savval kezelt fehérje átlátszatlan, fehér, megszilárdult masszává válik, és nem oldódik vissza vízben.",
      explanation: "A hő és a sav hatására a fehérje magasabb rendű szerkezete felbomlik (denaturáció), a molekulák összekapcsolódnak és kicsapódnak (irreverzibilis koaguláció). Az aminosav-sorrend változatlan marad.",
      equation: "fehérje (oldható, rendezett) → denaturált fehérje (kicsapódott)",
      variables: "Független: a hatás típusa (hő, sav); függő: az oldhatóság és az alak; kontroll: kezeletlen tojásfehérje.",
      control: "Kezeletlen, hűtőben tartott tojásfehérje (áttetszó marad).",
      level: "otthon",
      reqLink: "3.7 Kimutatás, reakciók – reverzibilis és irreverzibilis koaguláció",
      safety: "A forró víz égést okozhat: felnőtt felügyelete ajánlott. A nyers tojás szalmonellát hordozhat: kísérlet után alapos kézmosás, az anyagot ne fogyasszuk el.",
      video: { search: "tojásfehérje denaturáció kísérlet hő ecet" }
    },
    {
      id: "fh-exp2",
      title: "Biuret-próba – fehérje kimutatása",
      goal: "A peptidkötések kimutatása réz(II)-ionokkal, pozitív és negatív kontrollal.",
      tools: "Tojásfehérje-oldat (vagy zselatinoldat), glükózoldat, desztillált víz, 10%-os NaOH-oldat, 1%-os CuSO₄-oldat, kémcsövek, védőszemüveg, kesztyű.",
      steps: [
        "Három kémcsőbe egyenként 2 cm³ tojásfehérje-oldatot, glükózoldatot és vizet adunk.",
        "Mindegyikhez 2 cm³ NaOH-oldatot, majd óvatosan, cseppenként 3–4 csepp CuSO₄-oldatot adunk, és összerázzuk.",
        "Figyeljük a színt: a fehérjét tartalmazó minta ibolyásra színeződik.",
        "Ismételjük a próbát egy korábban enyhén melegített (részben denaturált, de még oldható) fehérjemintával."
      ],
      observation: "A tojásfehérjét tartalmazó kémcső ibolya/rózsásibolya színt mutat; a glükóz- és a vízminta kék marad (a réz-ionok színe), csapadék nélkül.",
      explanation: "A réz(II)-ionok lúgos közegben legalább két peptidkötés nitrogenjeihez koordinálódnak, és ibolya színű komplex képződik. A szabad glükóznak nincs peptidkötése, ezért negatív.",
      equation: "fehérje (≥2 –CO–NH–) + Cu²⁺ + OH⁻ → ibolya komplex",
      variables: "Független: a minta összetétele; függő: a szín; kontroll: desztillált víz és glükózoldat.",
      control: "Desztillált víz + NaOH + CuSO₄ (kék marad) és ismert fehérjeoldat (pozitív kontrol).",
      level: "labor",
      reqLink: "3.7 Kimutatás, reakciók – biuretpróba",
      safety: "A NaOH erősen maró: védőszemüveg és kesztyű kötelező, a kémcsövet ne tartsuk az arcunk közelében. A réztartalmú hulladékot külön gyűjtsük.",
      video: { search: "biuret próba fehérje kimutatása kísérlet" }
    },
    {
      id: "fh-exp3",
      title: "Xantoprotein-reakció – aromás aminosavak kimutatása",
      goal: "A fehérjék aromás oldalláncainak nitrálásával járó színreakció megfigyelése.",
      tools: "Gyapjúszál vagy selyemszál (keratin, fibroin), tojásfehérje, tömény salétromsav (HNO₃), híg NaOH-oldat, kémcső, üvegbot, védőszemüveg, kesztyű, védőköpeny, elszívó.",
      steps: [
        "Egy kémcsőbe gyapjúszálat vagy szárított tojásfehérjét teszünk.",
        "Óvatosan néhány csepp tömény salétromsavat adunk hozzá (elszívó alatt!).",
        "Figyeljük a sárga szín kialakulását, majd óvatosan híg lúggal semlegesítjük a felesleget.",
        "Megfigyeljük, hogy a szín narancssárgára mélyül."
      ],
      observation: "Az anyag sárgára színeződik, majd lúg hozzáadásakor narancssárga árnyalatot vesz fel.",
      explanation: "A tömény salétromsav nitrálja a fenilalanin, tirozin és triptofán aromás gyűrűjét; a keletkező nitrovegyületek sárgák, lúgos környezetben pedig narancssárga színűek.",
      equation: "Ar–H + HNO₃ → Ar–NO₂ + H₂O (aromás aminosav oldalláncon)",
      variables: "Független: a minta fehérjetartalma; függő: a sárga, majd narancssárga szín; kontroll: szintetikus, nem fehérje anyag (pl. polietilén) ugyanazzal a kezeléssel.",
      control: "Polietilén darabka tömény salétromsavval – nem színeződik sárgára.",
      level: "bemutato",
      reqLink: "3.7 Kimutatás, reakciók – xantoprotein-reakció",
      safety: "Tömény salétromsav erősen maró és oxidáló, gőzei károsak: kizárólag tanár által, elszívó alatt, védőfelszereléssel végezhető. OTHON SZIGORÚAN TILTOTT a kivitelezése; a bőrre kerülő sav azonnal sárga égési nyomot hagy.",
      video: { search: "xantoprotein reakció bemutató salétromsav" }
    }
  ],
  practice: [
    {
      id: "fh-p1", type: "mcq",
      q: "Milyen az aminosavak alakja szilárd állapotban és vizes oldatban?",
      options: ["H₂N–CH(R)–COOH", "⁺H₃N–CH(R)–COO⁻", "⁺H₃N–CH(R)–COOH", "H₂N–CH(R)–COO⁻"],
      correct: 1,
      explain: "Belső protonátadással ikerion keletkezik: két töltés, de nettó zérus.",
      retry: "A karboxil sav, az aminocsoport bázis – egymásnak adják át a protont."
    },
    {
      id: "fh-p2", type: "numeric",
      q: "Hány különböző tripeptid keletkezhet három különböző aminosavból, ha mindegyiket egyszer használjuk?",
      answer: 6, unit: "db", tolerance: 0.01,
      steps: [
        "Adatok: 3 különböző aminosav, mindegyik egyszer.",
        "Összefüggés: n különböző elem permutációja n!.",
        "Behelyettesítés: 3! = 3 · 2 · 1 = 6.",
        "Mértékegység: darabszám.",
        "Értelmezés: a különböző sorrendek különböző molekulák (pl. Gly–Ala–Val vs. Val–Ala–Gly)."
      ],
      explain: "A sorrend számít; három elem felcserélésével 6 szekvencia érhető el.",
      retry: "Hányféle sorrendben írhatod le a három aminosavat?"
    },
    {
      id: "fh-p3", type: "numeric",
      q: "Mekkora a Gly–Ala–Val tripeptid moláris tömege? (M(glicin) = 75,1; M(alanin) = 89,1; M(valin) = 117,2 g/mol)",
      answer: 245.4, unit: "g/mol", tolerance: 0.3,
      steps: [
        "Adatok: ΣM(aminosavak) = 75,1 + 89,1 + 117,2 = 281,4 g/mol.",
        "Összefüggés: M(peptid) = ΣM − (n−1)·18, ahol n = 3.",
        "Behelyettesítés: M = 281,4 − 2 · 18,0 = 245,4 g/mol.",
        "Mértékegység: g/mol.",
        "Ellenőrzés: 245,4 + 36,0 = 281,4 g/mol, a hidrolízis visszaadja az aminosavakat."
      ],
      explain: "Két peptidkötés keletkezik, így két víz távozik.",
      retry: "Hány víz távozik három aminosav összekapcsolásakor?"
    },
    {
      id: "fh-p4", type: "text",
      q: "Egy vizsgálaton négy kémcsőben biuret-próbát végeznek. Az eredmények: A: ibolya, B: kék marad, C: ibolya, D: kék marad. A minták: tojásfehérje-oldat, glükózoldat, zselatinoldat, desztillált víz. Melyik melyik? Magyarázd meg!",
      qHtml: "<table><tr><th>Kémcső</th><th>Eredmény</th></tr><tr><td>A</td><td>ibolya</td></tr><tr><td>B</td><td>kék</td></tr><tr><td>C</td><td>ibolya</td></tr><tr><td>D</td><td>kék</td></tr></table>",
      answer: "A és C: tojásfehérje, illetve zselatin (mindkettő fehérje, sok peptidkötéssel); B és D: glükózoldat, illetve desztillált víz (nincs peptidkötésük). A biuret-próba lúgos Cu²⁺-oldaton alapul, amely legalább két peptidkötéshez koordinálódva ibolya komplexet képez. A glükóznak és a víznek nincs –CO–NH– kötése, ezért a réz-ionok kék színe megmarad. A két pozitív, illetve két negatív minta egymással nem különböztethető meg ezzel a próbával.",
      keywords: ["ibolya", "peptidkötés", "tojásfehérje", "zselatin", "glükóz", "víz", "két"],
      accept: ["A és C fehérjék", "B és D nem fehérjék"],
      explain: "A biuret-próba a peptidkötésekről, nem a fehérje konkrét fajtájáról ad információt.",
      retry: "Melyik minták tartalmaznak legalább két peptidkötést?"
    },
    {
      id: "fh-p5", type: "mcq",
      q: "Mi történik a fehérjével főzéskor?",
      options: ["A peptidkötések hidrolizálnak", "A primer struktúra megváltozik", "A térszerkezet felbomlik, de az aminosav-sorrend megmarad", "A fehérje glükózzá alakul"],
      correct: 2,
      explain: "A hő denaturációt okoz: a magasabb rendű szerkezet károsodik, a szekvencia változatlan.",
      retry: "Melyik struktúraszint a legstabilabb, kovalens kötésekkel rögzített?"
    },
    {
      id: "fh-p6", type: "numeric",
      q: "Hány peptidkötés van a hemoglobinban, ha 2 α-lánca 141–141, 2 β-lánca 146–146 aminosavból áll?",
      answer: 570, unit: "db", tolerance: 1,
      steps: [
        "Adatok: 2 × 141 és 2 × 146 aminosav, 4 külön lánc.",
        "Összefüggés: egy láncon belül (n − 1) peptidkötés.",
        "Behelyettesítés: 2·140 + 2·145 = 280 + 290 = 570.",
        "Ellenőrzés: összesen 574 aminosav − 4 lánc = 570.",
        "Értelmezés: a láncok között nincs peptidkötés, csak nem kovalens kölcsönhatás."
      ],
      explain: "Minden láncnál eggyel kevesebb kötés van, mint aminosav.",
      retry: "Számold külön az α- és a β-láncokat!"
    },
    {
      id: "fh-p7", type: "text",
      q: "Hogyan különböztethető meg két ismeretlen fehérjeminta biuret- és xantoprotein-próbával? Miért nem adnak egyforma eredményt?",
      answer: "A biuret-próba mindkét mintánál ibolya színt ad, mert mindkettő tartalmaz peptidkötéseket – ez a próba nem specifikus a fehérje fajtájára. A xantoprotein-reakció csak akkor ad sárga, majd lúgosítva narancssárga színt, ha a fehérjében van aromás oldalláncú aminosav (fenilalanin, tirozin, triptofán). Ha az egyik minta ilyen aminosavban szegény, a xantoprotein gyengén pozitív vagy negatív lehet. A két próba tehát különböző szerkezeti elemet mutat: a peptidgerincet, illetve az aromás oldalláncokat.",
      keywords: ["biuret", "peptidkötés", "xantoprotein", "aromás", "tirozin", "triptofán"],
      accept: ["a xantoprotein csak aromás aminosavakra pozitív"],
      explain: "A kimutatások szelektivitása a felismert szerkezeti elemtől függ.",
      retry: "Melyik próba keresi a peptidkötést, és melyik az aromás gyűrűt?"
    },
    {
      id: "fh-p8", type: "numeric",
      q: "Egy kódoló DNS-szakasz 915 nukleotidból áll, és egy stop kodont tartalmaz. Hány aminosav lesz a keletkező polipeptidben?",
      answer: 304, unit: "db", tolerance: 0.5,
      steps: [
        "Adatok: 915 nukleotid; 3 nukleotid = 1 kodon; 1 stop kodon nem kódol aminosavat.",
        "Összefüggés: aminosavak száma = (nukleotidok / 3) − stop kodonok száma.",
        "Behelyettesítés: 915 / 3 = 305 kodon; 305 − 1 = 304 aminosav.",
        "Darabszám, nincs mértékegységváltás.",
        "Értelmezés: a polipeptidben 303 peptidkötés van."
      ],
      explain: "A stop kodon nem fordítódik le aminosavvá, ezért le kell vonni.",
      retry: "Először oszd 3-mal, majd vond le a stop kodont."
    },
    {
      id: "fh-p9", type: "numeric",
      q: "0,0100 mol tripeptid teljes hidrolíziséhez hány gramm víz szükséges? (M(H₂O) = 18,0 g/mol)",
      answer: 0.360, unit: "g", tolerance: 0.005,
      steps: [
        "Adatok: n(tripeptid) = 0,0100 mol; 3 aminosavból 2 peptidkötés.",
        "Összefüggés: minden peptidkötéshez 1 mol víz kell a hidrolízishez.",
        "Behelyettesítés: n(H₂O) = 2 · 0,0100 = 0,0200 mol.",
        "Mértékegység: mol · g/mol = g.",
        "Eredmény: m(H₂O) = 0,0200 · 18,0 = 0,360 g."
      ],
      explain: "A hidrolízis a kondenzáció fordítottja: annyi vizet fogyaszt, ahány kötés volt.",
      retry: "Hány peptidkötés van egy tripeptidben?"
    },
    {
      id: "fh-p10", type: "text",
      q: "Összetett feladat: egy 4 aminosavból álló polipeptidet (Gly–Ala–Val–Leu) teljesen hidrolizálunk, majd a keletkező aminosavakat ninhidrinnel kimutatjuk. Számold ki a hidrolízishez szükséges víz tömegét 0,0250 mol peptidre, és magyarázd meg, miért pozitív a ninhidrin-próba a kiinduló anyagra is!",
      answer: "A tetrapeptidben 4 − 1 = 3 peptidkötés van, így 1 mol peptid hidrolíziséhez 3 mol víz kell: n(H₂O) = 3 · 0,0250 = 0,0750 mol, m(H₂O) = 0,0750 mol · 18,0 g/mol = 1,35 g. A ninhidrin a szabad aminosavak –NH₂ csoportjával reagál kékes-ibolya terméket képezve; a tetrapeptidnek van szabad N-terminális aminocsoportja, ezért a kiinduló peptid is adhat gyenge pozitív reakciót, a hidrolízis után viszont mind a 4 aminosav szabad aminocsoportja reagál, és a szín intenzitása megnő.",
      keywords: ["3 peptidkötés", "0,0750 mol", "1,35 g", "N-terminális", "ninhidrin"],
      accept: ["1,35 g víz", "szabad aminocsoport", "N-terminális"],
      explain: "A feladat összekapcsolja a peptidek számolását, a hidrolízist és a kimutatási reakciót.",
      retry: "A kötések száma = aminosavak száma − 1; a víz tömege = n · 18 g/mol."
    }
  ],
  pretest: [
    {
      id: "fh-d1", type: "mcq",
      q: "Mi az aminosavak ikerionja?",
      options: ["H₂N–CH(R)–COOH", "⁺H₃N–CH(R)–COO⁻", "⁺H₃N–CH(R)–COOH", "H₂N–CH(R)–COO⁻"],
      correct: 1,
      explain: "A karboxil átadja, az aminocsoport felveszi a protont.",
      retry: "Melyik csoport sav, és melyik bázis?"
    },
    {
      id: "fh-d2", type: "mcq",
      q: "Hány peptidkötés van egy tripeptidben?",
      options: ["1", "2", "3", "4"],
      correct: 1,
      explain: "Három aminosav között két kötés keletkezik.",
      retry: "n aminosavból n−1 kötés van."
    },
    {
      id: "fh-d3", type: "mcq",
      q: "Melyik kölcsönhatás kovalens a fehérjékben?",
      options: ["Hidrogénkötés", "Ionos kölcsönhatás", "Diszulfidhíd", "Diszperziós kölcsönhatás"],
      correct: 2,
      explain: "A –S–S– híd két cisztein közötti kovalens kötés.",
      retry: "Melyik jár elektronpár megosztásával?"
    },
    {
      id: "fh-d4", type: "mcq",
      q: "Mit mutat ki a biuret-próba?",
      options: ["Szabad aminosavakat", "Legalább két peptidkötést", "Aromás gyűrűket", "Diszulfidhidakat"],
      correct: 1,
      explain: "Lúgos Cu²⁺ legalább két –CO–NH– csoporthoz koordinálódik, ibolya színnel.",
      retry: "A dipeptid még negatív, a tripeptid már pozitív."
    },
    {
      id: "fh-d5", type: "numeric",
      q: "Hány aminosav van egy 450 nukleotid hosszú kódoló szakaszból származó fehérjében, ha a szakasz egy stop kodont tartalmaz?",
      answer: 149, unit: "db", tolerance: 0.5,
      steps: ["450 / 3 = 150 kodon.", "Egy stop kodon nem kódol aminosavat: 150 − 1 = 149."],
      explain: "Három nukleotid egy kodont ad; a stop nem számít.",
      retry: "Oszd 3-mal, és vond le a stop kodont."
    }
  ],
  recall: [
    { id: "fh-r1", lessonId: "feherjek-l1", q: "Mit jelent az ikerion?", a: "Aminosav belső protonátadással keletkezett ⁺H₃N–CH(R)–COO⁻ alakja", accept: ["zwitterion", "+H3N-CH(R)-COO-", "ikerion"] },
    { id: "fh-r2", lessonId: "feherjek-l1", q: "Melyik aminosav nem királis?", a: "Glicin", accept: ["glicin", "Gly", "R = H"] },
    { id: "fh-r3", lessonId: "feherjek-l2", q: "Mi a peptidkötés képlete?", a: "–CO–NH–", accept: ["CO-NH", "–CO–NH–", "amidkötés"] },
    { id: "fh-r4", lessonId: "feherjek-l2", q: "Hány víz távozik 5 aminosav polipeptiddé kapcsolásakor?", a: "4", accept: ["4", "négy", "n−1"] },
    { id: "fh-r5", lessonId: "feherjek-l3", q: "Melyik struktúraszintet tartják össze hidrogénkötések a gerincben?", a: "Szekunder struktúra (α-hélix, β-redő)", accept: ["szekunder", "másodlagos", "alpha-helix", "β-redő"] },
    { id: "fh-r6", lessonId: "feherjek-l3", q: "Mi történik a primer struktúrával denaturációkor?", a: "Változatlan marad", accept: ["nem változik", "megmarad", "változatlan"] },
    { id: "fh-r7", lessonId: "feherjek-l4", q: "Milyen színt ad a biuret-próba?", a: "Ibolya", accept: ["ibolya", "lila", "rózsás ibolya"] },
    { id: "fh-r8", lessonId: "feherjek-l4", q: "Hány nukleotid kódol egy aminosavat?", a: "3 (egy kodon)", accept: ["3", "három", "egy kodon"] }
  ]
};
