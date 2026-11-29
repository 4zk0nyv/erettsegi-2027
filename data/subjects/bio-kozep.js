window.ERETTSEGI_DATA = window.ERETTSEGI_DATA || {};

/* Biológia – középszintű adatcsomag a 2024-es részletes érettségi követelmény alapján.
   Csak középszintű követelmények; emelt szintű többlet nélkül. */
window.ERETTSEGI_DATA["bio-kozep"] = {
  areas: [
    { id: "bio-altalanos", title: "Bevezetés és módszertan", short: "Alapok", color: "#65a30d", icon: "🔬" },
    { id: "bio-sejt", title: "Egyed alatti szerveződés", short: "Sejt", color: "#0d9488", icon: "🧫" },
    { id: "bio-egyed", title: "Az egyed szerveződése", short: "Egyed", color: "#4d7c0f", icon: "🌿" },
    { id: "bio-ember", title: "Az emberi szervezet", short: "Ember", color: "#dc2626", icon: "🫀" },
    { id: "bio-okologia", title: "Egyed feletti szerveződés", short: "Ökológia", color: "#0284c7", icon: "🌍" },
    { id: "bio-oroklodes", title: "Öröklődés és evolúció", short: "Genetika", color: "#9333ea", icon: "🧬" },
  ],
  topics: [
    {
      id: "bio-bevezetes-modszerek", area: "bio-altalanos", title: "A biológia tudománya és vizsgálati módszerek", weight: 5, minutes: 22,
      summary: "A tudományos megismerés alapjai, a szerveződési szintek és az egyszerű kísérletek értelmezése középszinten.",
      req: [
        "a biológia céljai, a hétköznapi és a tudományos megismerés különbsége",
        "szerveződési szintek: sejt alatti, sejtszintű, szövet, szerv, szervrendszer, egyed, populáció, társulás, biom, bioszféra",
        "megfigyelés, kutatási kérdés, hipotézis, kísérlet, kontrollkísérlet",
        "kísérleti és kontrollcsoport, függő és független változók felismerése",
        "mérések pontossága: tárgyszerűség, érvényesség, megbízhatóság",
        "dichotómikus kulcs, szűrés, diagnosztikai vizsgálat, fénymikroszkóp, méretskála, fajlagos felület, adszorpció"
      ],
      questions: [
        "Milyen lépésekből áll a tudományos vizsgálat?",
        "Hogyan sorolsz be egy struktúrát a szerveződési szintek közé?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-fizikai-kemiai", area: "bio-altalanos", title: "Fizikai és kémiai alapismeretek", weight: 5, minutes: 22,
      summary: "Oldatok, diffúzió, ozmózis és enzimek a középszintű követelmények szerint.",
      req: [
        "oldat, oldószer, oldott anyag, koncentráció, diffúzió",
        "ozmózis, féligáteresztő hártya, plazmolízis, élettani sóoldat",
        "a diffúzió és az ozmózis összehasonlítása mindennapi példákon",
        "ozmózis orvosi alkalmazásai: injekció, infúzió, ödéma kezelése, dialízis",
        "katalizátor, egyszerű és összetett enzim, kémhatás (pH), koncentráció",
        "az enzimek optimális feltételei; tejcukorbetegség, fenilketonúria, vitaminok, fémionok"
      ],
      questions: [
        "Mi a különbség a diffúzió és az ozmózis között?",
        "Milyen körülmények között működnek legjobban az enzimek?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-alkotoelemek", area: "bio-sejt", title: "Szervetlen és szerves alkotóelemek", weight: 8, minutes: 35,
      summary: "Biogén elemek, víz, lipidek, szénhidrátok, fehérjék és nukleinsavak középszinten.",
      req: [
        "biogén elem, ion, pH; a szén alapú élet",
        "molekula, víz, oxigén, szén-dioxid, poláris jelleg, hidrolízis",
        "apoláris jelleg, zsír, foszfatidok, epesav, emulzió, szteroidok",
        "mono- és diszacharidok, poliszacharidok",
        "aminosav, peptidkötés, fehérjeszerkezet, esszenciális aminosavak",
        "nukleotid, bázisok (A, T, G, C, U), ATP, RNS, DNS"
      ],
      questions: [
        "Miért fontos a víz az élő szervezetben?",
        "Melyek a fehérjék alapegységei?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-anyagcsere", area: "bio-sejt", title: "Az anyagcsere folyamatai", weight: 8, minutes: 35,
      summary: "Felépítő és lebontó folyamatok, fotoszintézis, biológiai oxidáció és erjedés középszinten.",
      req: [
        "anyagcsere, lebontó és felépítő folyamat, fototróf, kemotróf, autotróf, heterotróf",
        "hidrolízis és kondenzáció a makromolekulák átalakulásában; energiaveszteség az átépítéskor",
        "fotoszintézis, fényszakasz, sötét szakasz, redukció; a nettó egyenlet",
        "a fotoszintézis jelentősége a földi életben; vízinövénnyel végzett vizsgálat",
        "biológiai oxidáció, erjedés, aerob és anaerob folyamat, meszes víz",
        "a biológiai oxidáció és az alkoholos, illetve tejsavas erjedés összehasonlítása"
      ],
      questions: [
        "Mi a fotoszintézis lényege?",
        "Hogyan különbözik az erjedés a biológiai oxidációtól?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-sejtalkotok", area: "bio-sejt", title: "Az eukarióta sejt felépítése és működése", weight: 8, minutes: 35,
      summary: "Sejtalkotók, hártyatranszport, mozgás, osztódás és sejtközi jelátvitel középszinten.",
      req: [
        "az állati és növényi sejt felismerése ábrán és mikroszkópos képen",
        "sejthártya, sejtplazma, sejtmag, mitokondrium, riboszóma, ostor, csilló; sejtfal, zöld színtest, zárvány",
        "membrán, aktív és passzív transzport, endocitózis, exocitózis",
        "álláb, csilló, ostor és példáik az emberi szervezetben",
        "sejtciklus, mitózis, meiózis, testi sejt, ivarsejt, kromoszóma, genetikai sokféleség",
        "irányítás, szabályozás, vezérlés, „kell” és „van” érték, hibajel, jeladó, jel, receptor"
      ],
      questions: [
        "Mely sejtalkotók vannak meg a növényi sejtben, de nincsenek az állatiban?",
        "Mi a különbség a mitózis és a meiózis szerepében?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-nem-sejtes-prokariotak", area: "bio-egyed", title: "Nem sejtes rendszerek és prokarióták", weight: 5, minutes: 22,
      summary: "Vírusok és baktériumok felépítése, jelentősége és a védekezés alapjai.",
      req: [
        "vírus, sejtparazita, fertőzés, megbetegedés, járvány",
        "gyakori vírusos betegségek, tüneteik és megelőzésük",
        "a vírusok felépítése, mérettartománya és a megfertőződés módjai",
        "a vírusok génanyaga: DNS vagy RNS; a burok szerepe",
        "prokarióta, baktérium, méret és felépítés",
        "antibiotikum, rezisztencia, fertőtlenítés, sterilizálás, mikrobiom, toxin"
      ],
      questions: [
        "Miért nem élnek a vírusok önállóan?",
        "Miért fontos a megfelelő antibiotikum-használat?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-eukariotak-tobbsejtu", area: "bio-egyed", title: "Eukarióta és többsejtű szerveződés", weight: 6, minutes: 26,
      summary: "Egysejtű eukarióták és a többsejtű szerveződés alapjai középszinten.",
      req: [
        "prokarióta és eukarióta sejt összehasonlítása",
        "óriás amőba, papucsállatka, zöld szemesostoros: emésztés, mozgás, víztartalom-szabályozás",
        "növény, állat, gomba; telepes és szövetes szerveződés",
        "sejttársulás, sejtfonal, teleptest, álszövet",
        "gombák ökológiai szerepe: lebontók, paraziták, szimbionták; zuzmók"
      ],
      questions: [
        "Miben különbözik a prokarióta és az eukarióta sejt?",
        "Milyen szerveződési formái vannak a többsejtű élőlényeknek?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-szovetek-szervek", area: "bio-egyed", title: "Szövetek, szervek, szervrendszerek", weight: 7, minutes: 30,
      summary: "Növényi és állati szövetek, szervek és szaporodási formák középszinten.",
      req: [
        "szövet, szerv, szervrendszer; gyökér, szár, levél, virág, mag, termés",
        "osztódó szövet, állandósult szövetek, bőrszövet",
        "állati hámszövet, izomszövet, kötő- és támasztószövet",
        "petesejt, hímivarsejt, zigóta; hímnős és váltivarú szervezetek",
        "ivari és ivartalan szaporodás",
        "öröklött és tanult magatartásforma"
      ],
      questions: [
        "Milyen fő szerveket különböztetünk meg egy virágos növénynél?",
        "Melyek az állatok alapvető szövettípusai?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-homeosztázis", area: "bio-ember", title: "Homeosztázis és rendszerszemlélet", weight: 5, minutes: 22,
      summary: "A belső környezet állandósága, a visszacsatolás és az egészségügyi alapismeretek.",
      req: [
        "homeosztázis, irányítás, szabályozás, vezérlés",
        "„kell” érték, „van” érték, hibajel, visszacsatolás",
        "kiválasztás, külső és belső elválasztás; mikrobiom szerepe",
        "egészség fogalma, szűrővizsgálatok, önvizsgálat, házi- és szakorvosi ellátás",
        "sugárterhelés, hőszabályozás, cukorbetegség",
        "elsősegély: áramütés, eszméletlenség, mentőhívás, újraélesztés"
      ],
      questions: [
        "Mit jelent a homeosztázis?",
        "Miért fontosak a szűrővizsgálatok?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-kultakaro-mozgas", area: "bio-ember", title: "Kültakaró és mozgás", weight: 6, minutes: 26,
      summary: "A bőr és a mozgásszervrendszer alapjai, az anatómiai tájékozódás és az izomműködés.",
      req: [
        "felhám, irha, bőralja, faggyúmirigy, verejtékmirigy",
        "bőrvédelem, napozás, haj- és bőrápolás",
        "anatómiai síkok, tengelyek és irányjelzések",
        "izomfej, izomhas, izompólya, ín, vázizom; hajlítás és feszítés",
        "izomtónus, szomatikus idegrendszer, testtartás, súlypont"
      ],
      questions: [
        "Milyen rétegei vannak a bőrnek?",
        "Hogyan hoz létre mozgást az izom?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-taplalkozas", area: "bio-ember", title: "Táplálkozás és emésztés", weight: 7, minutes: 30,
      summary: "A tápanyagok, az emésztőrendszer és a felszívódás középszinten.",
      req: [
        "táplálék, tápanyag, glikémiás index, rágás, nyelés",
        "szájüreg, nyelv, fogak, fogképlet, garat, nyelőcső",
        "gyomor, vékonybél, vastagbél, máj, epehólyag, hasnyálmirigy",
        "bélbolyhok, felszívás, tápanyagmonomerek útja",
        "hipotalamusz, éhség, jólakottság, szomjúság",
        "minőségi és mennyiségi éhezés, alapanyagcsere"
      ],
      questions: [
        "Mely szervek vesznek részt az emésztésben?",
        "Miért fontosak a bélbolyhok?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-legzes-keringes-kivalasztas", area: "bio-ember", title: "Légzés, keringés és kiválasztás", weight: 9, minutes: 40,
      summary: "A gázcsere, a vérkeringés és a vizeletképződés alapjai középszinten.",
      req: [
        "orrüreg, garat, gége, légcső, főhörgők, hörgők, léghólyagok",
        "légcsere, gázcsere, sejtlégzés; hangképzés",
        "a légzés szabályozása; asztma, rekedtség, torokgyulladás",
        "vér, vörösvérsejtek, fehérvérsejtek, vérlemezkék, hemoglobin",
        "szövetközti folyadék, nyirok; szív, erek, pitvar, kamra, billentyűk",
        "vesetok, vese, vesekéreg, vesevelő, vesemedence; nefron, szűrletképzés, visszaszívás",
        "vizelet összetétele és mennyisége; vizeletvizsgálat, vesekő, művesekezelés"
      ],
      questions: [
        "Hol történik a gázcsere?",
        "Melyek a vizeletképzés fő lépései?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-szabalyozas-immun", area: "bio-ember", title: "Ideg- és hormonrendszer, immunitás", weight: 10, minutes: 45,
      summary: "Az idegrendszer, a hormonrendszer és az immunrendszer együttműködése középszinten.",
      req: [
        "idegrendszer és hormonrendszer",
        "idegsejt, sejttest, dendrit, axon, axonvégfácska",
        "központi és környéki idegrendszer, ideg, dúc, pálya, mag",
        "szürke és fehérállomány; agytörzs, köztiagy, agykéreg",
        "érzékelés, észlelés, receptortípusok; látás, hallás, kémiai érzékszervek",
        "testmozgató és vegetatív idegrendszer, hipotalamusz",
        "belső elválasztású mirigyek, hormonok, cukorbetegség",
        "fizikai-kémiai védelem, mikrobiom, természetes és adaptív immunválasz",
        "láz, allergia, fertőzés, járvány, közösségi védettség",
        "stressz, drogok, emlékezés"
      ],
      questions: [
        "Milyen feladata van az idegsejtnek?",
        "Mi a különbség a természetes és az adaptív immunválasz között?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-szaporodas", area: "bio-ember", title: "Szaporodás és egyedfejlődés", weight: 5, minutes: 22,
      summary: "Az ivarszervek, a megtermékenyítés és az emberi fejlődés középszinten.",
      req: [
        "nem, elsődleges és másodlagos nemi jellegek, férfi és női nemi szervek",
        "petesejt, hímivarsejt, petefészek, here, petevezeték, méh",
        "megtermékenyítés, zigóta, barázdálódás, szedercsíra, hólyagcsíra, beágyazódás",
        "embrió, magzat, magzatburkok, méhlepény, magzatvíz, várandósság, szülés",
        "posztembrionális fejlődés, növekedés, nemi érés, öregedés",
        "nőgyógyászati és terhességi szűrővizsgálatok, családtervezés, terhesgondozás, szoptatás"
      ],
      questions: [
        "Mi történik a megtermékenyítéskor?",
        "Mi a méhlepény feladata?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-populacio-eletkozseg", area: "bio-okologia", title: "Populáció és életközösségek", weight: 7, minutes: 30,
      summary: "Populációs jellemzők, környezeti tényezők és fajok közötti kapcsolatok középszinten.",
      req: [
        "populáció, egyedszám, korfák, koreloszlás",
        "környezeti tényezők, tűrőképesség, biológiai jelek",
        "populációk kölcsönhatásai: verseny, ragadozás, parazitizmus, kölcsönös előny",
        "életközösség, ökológiai tényezők, alkalmazkodás",
        "hazai élőhelytípusok, gyomnövények, ökológiai mutatók, őshonos és tájidegen fajok"
      ],
      questions: [
        "Mit jelent a populáció?",
        "Milyen kölcsönhatások vannak a fajok között?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-okoszisztema-kornyezet", area: "bio-okologia", title: "Ökoszisztéma, környezet és fenntarthatóság", weight: 8, minutes: 35,
      summary: "Anyagforgalom, energiaáramlás, biodiverzitás és környezetvédelem középszinten.",
      req: [
        "ökoszisztéma, termelők, fogyasztók, lebontók; tápláléklánc",
        "anyagforgalom és energiaáramlás az ökoszisztémában",
        "környezettudatosság, civilizációs ártalmak",
        "természetvédelem, hazánk nemzeti parkjai, biodiverzitást veszélyeztető tényezők",
        "levegőszennyezés, savas esők; vizeket veszélyeztető tényezők, öntisztulás",
        "megújuló és nem megújuló energiaforrások; talaj, humusz, talajerózió, hulladék",
        "fenntarthatóság, ökológiai lábnyom"
      ],
      questions: [
        "Mi a különbség az anyagforgalom és az energiaáramlás között?",
        "Mit jelent a fenntarthatóság?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-genetika", area: "bio-oroklodes", title: "Molekuláris és mendeli genetika", weight: 9, minutes: 40,
      summary: "A géninformáció, a mutációk és a mendeli öröklődés alapjai középszinten.",
      req: [
        "DNS, RNS, nukleotid, bázisok, gén; komplementaritás",
        "a géninformáció megkettőződése, átírása és lefordítása",
        "mutáció, mutagén hatások, spontán mutáció, karcinogén hatás",
        "haploid és diploid sejtek, homozigóta és heterozigóta, genotípus és fenotípus",
        "domináns és recesszív öröklődés; Mendel első és második törvénye",
        "mennyiségi öröklődés és a környezet szerepe"
      ],
      questions: [
        "Hol tárolódik a genetikai információ?",
        "Mi a különbség a genotípus és a fenotípus között?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-evolucio", area: "bio-oroklodes", title: "Evolúció, biotechnológia és bioetika", weight: 7, minutes: 30,
      summary: "Az evolúció alapjai, bizonyítékai, valamint a biotechnológia és a bioetika kérdései.",
      req: [
        "Darwin evolúciós elmélete, rátermettség, alkalmazkodás, természetes kiválogatódás",
        "evolúciós bizonyítékok: őslénytan, összehasonlító anatómia, embriológia, biogeográfia",
        "a fajképződés alapjai",
        "biotechnológia alapjai: klón, géntechnológia, GMO",
        "bioetikai kérdések: emberi méltóság, élet tisztelete, fogyatékosság, orvosi etika",
        "a bioszféra evolúciója, nagyrasszok, fizikai és kémiai evolúció"
      ],
      questions: [
        "Milyen bizonyítékok vannak az evolúcióra?",
        "Milyen etikai kérdéseket vet fel a géntechnológia?"
      ], hasContent: true, experiments: []
    }
  ],
  content: {
    "bio-bevezetes-modszerek": {
      intro: "A biológia az élő világot vizsgálja. Középszinten azt kell tudnod, hogyan épül fel egy vizsgálat, és hogyan sorolhatók be a megfigyelt dolgok.",
      sections: [
        { id: "bio-koz-01-a", title: "A tudományos vizsgálat lépései", minutes: 11, html: "<p>A biológia az élő világ felépítését, működését és fejlődését vizsgálja. A hétköznapi megismerés gyakran esetleges, pontatlan: azt mondjuk, „a trágya miatt nőtt”. A tudományos megismerés ezzel szemben tervszerű, ellenőrizhető, és ok-okozati összefüggéseket keres. A kutatás első lépése a kutatási kérdés: hogyan hat a trágya a növény magasságára?</p><p>A kérdésből hipotézis lesz: „a trágya növeli a magasságot”. Ebből előrejelzés következik: a kezelt növények magasabbak lesznek. A kísérletben a független változót mi változtatjuk (a trágya mennyiségét), a függőt mérjük (a magasságot centiméterben). A rögzített változókat – fény, víz, hőmérséklet, fajta – minden csoportban azonosan tartjuk.</p><p>A kísérleti csoport megkapja a kezelést, a kontrollcsoport nem. Így dönthető el, hogy a különbséget valóban a trágya okozta-e. A méréseket megismételjük, az adatokat táblázatba és grafikonba rendezzük: az x tengelyen a független, az y tengelyen a függő változó áll. A következtetés megerősítheti vagy cáfolhatja a feltételezést; egyetlen mérés még nem bizonyít.</p><div class=\"callout\">Gyakori hiba: a kontrollcsoport nem „üres”, hanem a vizsgált tényező nélkül tartott, minden más szempontból azonos csoport.</div>" },
        { id: "bio-koz-01-b", title: "Szerveződési szintek és vizsgálati módszerek", minutes: 11, html: "<p>Az élő világ hierarchikusan épül fel. A sejt alatti szinten ionok, molekulák és sejtalkotók vannak, ezt követi a sejt, a szövet, a szerv, a szervrendszer és az egyed. Felettük a populáció (egy faj egyedei egy adott területen), a társulás (több populáció együtt), a biom (például szavanna vagy erdő) és a bioszféra (a Föld egésze) áll. A magasabb szint magába foglalja az alacsonyabbat, de működése több, mint az alkotók egyszerű összege: ezt hívjuk emergenciának.</p><p>A megfigyeléseket leírással rögzítjük. Az élőlényeket dichotómikus kulccsal azonosíthatjuk: minden lépésben két egymást kizáró lehetőség közül választunk, például „a levele tűszerű” vagy „a levele lapos”. A fénymikroszkóp nagyítása az okulár és az objektív nagyításának szorzata; felbontóképessége körülbelül 0,2 mikrométer. A látottakat méretarányban rajzoljuk le.</p><p>A mérések minőségét három szemponttal bíráljuk: a tárgyszerűség azt jelenti, hogy más vizsgáló is ugyanazt az eredményt kapja, az érvényesség azt, hogy valóban a kérdéses mennyiséget mérjük, a megbízhatóság pedig azt, hogy ismétléskor hasonló értéket ad. A szűrés tünetmentes embereknél keresi a betegséget, a diagnosztikai vizsgálat panasz esetén pontosítja az okot.</p><p>A méretskála a méretek nagyságrendjét érzékelteti. A finomra őrölt anyagok fajlagos felülete nagy, ezért sok részecskét képes megkötni: ezt az adszorpciót használja ki az orvosi szén is.</p>" },
      ],
      examTips: ["Először mindig írd le a kérdést és a hipotézist.", "A változókat rövid, egyértelmű mondatban nevezd meg."],
      keyTerms: [
        { term: "hipotézis", def: "A kutatási kérdésre adott, kísérlettel ellenőrizhető feltételezés." },
        { term: "kontrollcsoport", def: "A vizsgált beavatkozás nélkül tartott összehasonlító csoport." },
        { term: "szerveződési szint", def: "Az élő rendszerek egyik szintje, például sejt, szövet, szerv vagy populáció." },
      ],
      flashcards: [
        { id: "bio-koz-k1", q: "Mi a hipotézis?", a: "Ellenőrizhető feltételezés a kutatási kérdésre." },
        { id: "bio-koz-k2", q: "Mi a különbség a függő és a független változó között?", a: "A függetlent mi változtatjuk, a függőt mérjük." },
        { id: "bio-koz-k3", q: "Mire használunk dichotómikus kulcsot?", a: "Élőlények két lehetőség szerinti azonosítására." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p1", type: "text", q: "Mit vizsgálunk, ha azt mérjük, hogyan hat a trágya a növény magasságára?", answer: "A trágya hatását a növekedésre.", explain: "A trágya a független, a magasság a függő változó.", source: "2024 követelmény – 1.1" },
        { id: "bio-koz-p2", type: "text", q: "Sorold be a szívet a szerveződési szintek közé!", answer: "Szerv.", explain: "A szerv több szövetből épül fel, és egy meghatározott feladatot lát el.", source: "2024 követelmény – 1.1" },
      ]
    },
    "bio-fizikai-kemiai": {
      intro: "Az oldatok, az ozmózis és az enzimek mindennapi életben is megjelennek. Ezeket a jelenségeket középszinten egyszerű példákon keresztül kell értelmezni.",
      sections: [
        { id: "bio-koz-02-a", title: "Oldatok, diffúzió, ozmózis", minutes: 11, html: "<p>Az oldat két részből áll: az oldószerből és az oldott anyagból. A koncentráció megmutatja, hogy adott mennyiségű oldatban mennyi anyag van; például 0,9%-os sóoldatban 100 ml oldatra 0,9 g nátrium-klorid jut. A diffúzió során a részecskék véletlen mozgásuk miatt a magasabb koncentrációtól az alacsonyabb felé mozognak, amíg az eloszlás ki nem egyenlítődik. Ezt látjuk, amikor a parfüm illata átjárja a szobát, vagy amikor a cukor keverés nélkül is édesíti a teát.</p><p>Az ozmózis a víz átjutása féligáteresztő hártyán keresztül. A hártya a vizet beengedi, az oldott részecskék nagy részét visszatartja, ezért a víz a hígabb oldatból a töményebb felé mozog. Növényi sejtben töményebb külső oldat esetén a sejt vizet veszít, a plazma elválik a sejtfaltól: ez a plazmolízis. Ha a sejtet visszatesszük tiszta vízbe, újra megduzzad, de a merev sejtfal megakadályozza a szétrepedést.</p><p>Az emberi vérsejteknek nincs ilyen védő sejtfaluk. Ezért injekcióhoz és infúzióhoz élettani sóoldatot használunk, amelynek ozmotikus nyomása közelít a véréhez. Túl híg oldatban a vérsejtek vizet vesznek fel és szétrepednek (hemolízis), túl töményben összezsugorodnak. Ugyanez az elv magyarázza az ödéma kezelését és a dialízist is: a felesleges anyagok hártyán át, koncentrációkülönbség miatt távoznak a vérből.</p><div class=\"callout\">Diffúzió = oldott részecske mozog; ozmózis = víz mozog hártyán át.</div>" },
        { id: "bio-koz-02-b", title: "Enzimek és optimális körülmények", minutes: 11, html: "<p>A katalizátor felgyorsítja a kémiai reakciót anélkül, hogy önmaga elfogyna; a biológiai katalizátorokat enzimeknek nevezzük. Az enzimek többsége fehérje. Az egyszerű enzim csak fehérjerészből áll, az összetett enzim fehérjéből és nem fehérje részből, például fémionból vagy vitaminszármazékból. A szubsztrát az enzim aktív helyéhez kötődik – ezt a gyenge megkötődést nevezzük adszorpciónak –, majd a termék leválik, az enzim pedig újra használható marad.</p><p>Minden enzimnek van optimális hőmérséklete és kémhatása. Az emberi enzimek többsége 36–37 °C-on dolgozik legjobban; a száj amiláza közel semleges pH-n, a gyomor pepszine viszont erősen savas környezetben, kb. pH 2-nél működik. Ha a hőmérséklet vagy a pH túlságosan eltér az optimálistól, az enzim térszerkezete megváltozik, aktivitása lecsökken, súlyos esetben véglegesen károsodik.</p><p>Az enzimhiány betegséget okozhat. Tejcukorbetegségben a laktáz enzim hiányzik, ezért a laktóz nem bomlik le, és a bélben puffadást, hasmenést okoz. Fenilketonúrában a fenilalanin lebontásának enzime hibás; a felhalmozódó aminosav idegrendszeri károsodást okozhat, ezért a betegséget újszülöttkorban szűrik, és különleges étrenddel kezelik. Vitaminok és fémionok nélkül szintén sok enzim nem működik: a C-vitamin a kollagén felépítésében, a vas a hemoglobin oxigénmegkötésében nélkülözhetetlen.</p>" },
      ],
      examTips: ["Az ozmózisnál mindig említsd a hártyát.", "Az enzimeknél a hőmérsékletet és a pH-t is említsd."],
      keyTerms: [
        { term: "diffúzió", def: "Részecskék mozgása a magasabb koncentrációtól az alacsonyabb felé." },
        { term: "ozmózis", def: "Víz mozgása féligáteresztő hártyán keresztül." },
        { term: "enzim", def: "A biológiai reakciókat gyorsító fehérje." },
      ],
      flashcards: [
        { id: "bio-koz-k4", q: "Mi az oldószer?", a: "Az a komponens, amely az oldott anyagot körülveszi, jellemzően víz." },
        { id: "bio-koz-k5", q: "Mi történik plazmolíziskor?", a: "A növényi sejt elveszíti a vizet, és a plazma elválik a sejtfaltól." },
        { id: "bio-koz-k6", q: "Mikor működik legjobban egy enzim?", a: "Az optimális hőmérsékleten és pH-n." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p3", type: "text", q: "Miért kell élettani sóoldatot használni injekcióhoz?", answer: "Mert az ozmotikus nyomása közelít a véréthez, így nem károsítja a vérsejteket.", explain: "Túl híg oldat hemolízist okozna.", source: "2024 követelmény – 1.2" },
        { id: "bio-koz-p4", type: "text", q: "Mi a katalizátor szerepe?", answer: "Felgyorsítja a reakciót anélkül, hogy önmaga elfogyna.", explain: "Az enzimek biológiai katalizátorok.", source: "2024 követelmény – 1.2" },
      ]
    },
    "bio-alkotoelemek": {
      intro: "Az élő szervezetek anyagai biogén elemekből épülnek. A víz, a zsírok, a cukrok, a fehérjék és a nukleinsavak alapvető szerepet játszanak.",
      sections: [
        { id: "bio-koz-03-a", title: "Biogén elemek, ionok és a víz", minutes: 18, html: "<p>A biogén elemek az élő szervezetek építőkövei. A hat legfontosabb képviselőjük a szén, a hidrogén, az oxigén, a nitrogén, a foszfor és a kén (C, H, O, N, P, S). A szén négy kötést képes létesíteni más szénatomokkal és más elemekkel is, ezért alkalmas hosszú láncok és gyűrűk felépítésére. Emiatt mondjuk, hogy az élet szénalapú. Az ionok, például a Na⁺, K⁺, Ca²⁺ és Cl⁻, oldatban szabályozzák a sejtek vízháztartását, ingerlékenységét és kémhatását.</p><p>A víz az egyik legfontosabb szervetlen anyag. Molekulája poláris: egyik vége kissé negatív, a másik kissé pozitív töltésű, ezért más poláris anyagokat jól old. A vízmolekulák közötti gyenge vonzás, a hidrogénkötés miatt a víz magas forráspontú, jó hőtároló, és nagy a felületi feszültsége is. Ez utóbbi teszi lehetővé a hajszálcsövességet a növények vékony szállítócsöveiben. A víz részt vesz a hidrolízisben, amikor a nagy molekulákat víz hozzáadásával bontjuk alapegységeikre.</p><p>Az oxigént a sejtlégzés használja, a szén-dioxidot a fotoszintézis köti meg. A pH a kémhatás mértéke: 7 alatt savas, 7 felett lúgos a közeg. A sejtekben pufferanyagok tartják a pH-t közel a semlegeshez, mert az enzimek csak szűk tartományban működnek. A gyomor savas közege ezzel szemben az emésztést és a kórokozók elpusztítását szolgálja.</p>" },
        { id: "bio-koz-03-b", title: "Szerves alkotóelemek", minutes: 17, html: "<p>A lipidek apolárisak, ezért nem oldódnak vízben. A neutrális zsírok hosszú távú energiaraktározók: grammonként több energiát tárolnak, mint a szénhidrátok, és víz nélkül raktározódnak. A foszfatidok egyik vége poláris, a másik apoláris, ezért vízben rétegeket, hártyákat alkotnak: ez a sejthártya alapja. Az epesavak emulgálják a zsírok apró cseppjeit, megnövelik fajlagos felületüket, így a lipáz enzim hatékonyabban dolgozhat. A szteroidok, például a koleszterin és a nemi hormonok, szintén lipidek.</p><p>A szénhidrátokat alapegységük szerint csoportosítjuk. A glükóz, a fruktóz és a galaktóz egycukrúak; kettőből áll a szacharóz (glükóz + fruktóz), a laktóz (glükóz + galaktóz) és a maltóz (két glükóz). A poliszacharidok sok cukoregységből állnak: a keményítő a növények, a glikogén az állatok raktározó szénhidrátja, a cellulóz pedig a növényi sejtfal támasztó anyaga. Az ember azért nem emészti meg a cellulózt, mert nincs hozzá enzime; rostként mégis fontos a bélmozgáshoz.</p><p>A fehérjék aminosavakból épülnek fel, amelyeket peptidkötés kapcsol össze. Az emberi szervezet sok aminosavat maga előállít, de kilencet táplálékból kell felvennie: ezek az esszenciális aminosavak. A fehérjék térszerkezete érzékeny a hőre és a pH-ra. A nukleinsavak, a DNS és az RNS nukleotidokból állnak. Egy nukleotid foszfátból, cukorból és bázisból áll; a bázisok: adenin, guanin, citozin, timin, illetve az RNS-ben uracil. Az ATP három foszfátcsoportot hordozó nukleotid, a sejt energiahordozója.</p>" },
      ],
      examTips: ["A poláris és apoláris tulajdonság magyarázza az oldhatóságot.", "A makromolekulák alapegységeit külön-külön tanuld meg."],
      keyTerms: [
        { term: "biogén elem", def: "Az élő szervezeteket felépítő elem." },
        { term: "poliszacharid", def: "Sok monoszacharidból álló szénhidrát, például keményítő vagy cellulóz." },
        { term: "nukleotid", def: "A DNS és az RNS alapegysége." },
      ],
      flashcards: [
        { id: "bio-koz-k7", q: "Mik a leggyakoribb biogén elemek?", a: "C, H, O, N, P, S." },
        { id: "bio-koz-k8", q: "Mi a különbség a mono- és a poliszacharid között?", a: "A monoszacharid egy, a poliszacharid sok cukoregységből áll." },
        { id: "bio-koz-k9", q: "Miből épül a fehérje?", a: "Aminosavakból, peptidkötéssel összekapcsolva." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p5", type: "text", q: "Miért nem oldódik a zsír a vízben?", answer: "Mert a zsír apoláris, a víz pedig poláris.", explain: "A különböző polaritású anyagok nem elegyednek.", source: "2024 követelmény – 2.1" },
        { id: "bio-koz-p6", type: "text", q: "Mely bázisok fordulnak elő a DNS-ben?", answer: "Adenin, guanin, citozin, timin.", explain: "Az RNS-ben timin helyett uracil található.", source: "2024 követelmény – 2.1" },
      ]
    },
    "bio-anyagcsere": {
      intro: "A sejtek folyamatosan anyagot és energiát cserélnek a környezettel. A fotoszintézis felépít, a sejtlégzés lebont.",
      sections: [
        { id: "bio-koz-04-a", title: "Anyagcsere és táplálkozási típusok", minutes: 18, html: "<p>Az anyagcsere a sejtben és az egész szervezetben zajló anyag- és energiaátalakítások összessége. Az élőlények nyílt rendszerek: anyagot és energiát vesznek fel, átalakítják, majd felesleget adnak le. Az energia gyorsan felhasználható formája az ATP: amikor ADP-re és foszfátra bomlik, energia szabadul fel a mozgáshoz, a szállításhoz és a felépítéshez; a lebontások során az ATP újra keletkezik.</p><p>Az anyagcsere két iránya a felépítés (asszimiláció) és a lebontás (disszimiláció). A felépítő folyamatok kis molekulákból nagyokat hoznak létre kondenzációval: glükózból keményítő, aminosavakból fehérje, nukleotidokból nukleinsav lesz. A lebontás hidrolízissel indul: a keményítő glükózra, a fehérje aminosavakra, a zsír glicerinre és zsírsavakra bomlik. A két folyamat egymásra utal, és minden átépítés veszteséggel jár: a felszabaduló energia egy része hővé alakul.</p><p>Az élőlényeket szénforrás szerint autotrófokra és heterotrófokra osztjuk. Az autotrófok szerves anyagaikat szervetlen szén-dioxidból építik: ilyenek a zöld növények, az algák és egyes baktériumok. A heterotrófok – állatok, gombák, sok baktérium – kész szerves anyagokkal táplálkoznak. Energiaforrás szerint fototrófokat (fény) és kemotrófokat (kémiai energia) különböztetünk meg. A növény tehát fototróf autotróf, az ember kemotróf heterotróf, a nitrifikáló baktérium pedig kemotróf autotróf.</p><figure class=\"theory-figure\"><img src=\"assets/img/2.2_Azanyagcserefolyamatai_p07_1.jpg\" alt=\"A fotoszintézis és az anyagcsere kapcsolata\" /><figcaption>A Nap energiája kerül be a szerves anyagokba. Forrás: bioszfera.hu – Az anyagcsere folyamatai.</figcaption></figure>" },
        { id: "bio-koz-04-b", title: "Fotoszintézis és lebontó folyamatok", minutes: 17, html: "<p>A fotoszintézis során a növény fényenergiát alakít át kémiai energiává. Egyszerűsített egyenlete: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂. A zöld színtest pigmentjei, elsősorban a klorofill, elnyelik a fényt. A fényszakaszban a víz fény hatására bomlik le: oxigén kerül a levegőbe, a belőle származó hidrogén és az elnyelt energia ATP-ben és egy redukált szállítómolekulában raktározódik. A sötétszakaszban közvetlen fény nem kell, de az előző szakasz termékeit használja: a szén-dioxid megkötődik, redukálódik, és glükóz keletkezik.</p><p>A fotoszintézis hatalmas jelentőségű: ez hozza létre a táplálékláncok szerves anyagát, és innen származik a légkör oxigénje is. Nélküle a heterotróf élőlények sem élhetnének. Vízinövénnyel végzett kísérletben a fényben megjelenő oxigénbuborékok számlálásával mutatható ki a folyamat; sötétben a buborékok elmaradnak. A növény a megkötött szén-dioxidból nemcsak glükózt, hanem minden más szerves vegyületének szénvázát is felépíti.</p><p>A lebontás két fő útja a biológiai oxidáció és az erjedés. Oxigén jelenlétében a sejtplazmában a glükóz piroszőlősavra bomlik (glikolízis), majd a mitokondriumban a szénváz szén-dioxiddá alakul, a hidrogén oxigénnel egyesül vízzé, és sok ATP keletkezik. Oxigén hiányában erjedés indul: az élesztő alkoholt és szén-dioxidot, a tejsavbaktérium és a fáradt izom tejsavat termel. Az erjedés csak kevés energiát ad, glükózonként mindössze két ATP-t. A keletkező szén-dioxidot meszes vízzel mutathatjuk ki: az oldat zavarosodik.</p><figure class=\"theory-figure\"><img src=\"assets/img/2.2_Azanyagcserefolyamatai_p13_1.jpg\" alt=\"A glikolízis és a citrátkör áttekintése\" /><figcaption>A glükóz lebontásának fő lépései. Forrás: bioszfera.hu – Az anyagcsere folyamatai.</figcaption></figure>" },
      ],
      examTips: ["A nettó egyenletből értsd meg, mi kerül be és mi kerül ki.", "Az erjedésnél mindig említsd, hogy kevesebb energia szabadul fel."],
      keyTerms: [
        { term: "fotoszintézis", def: "Fényenergia felhasználásával zajló felépítő folyamat." },
        { term: "biológiai oxidáció", def: "Oxigén jelenlétében zajló lebontás, amely sok energiát szabadít fel." },
        { term: "erjedés", def: "Oxigén nélküli lebontás, amely kevesebb energiát ad." },
      ],
      flashcards: [
        { id: "bio-koz-k10", q: "Mi a fotoszintézis végterméke?", a: "Glükóz és oxigén." },
        { id: "bio-koz-k11", q: "Mi kell a biológiai oxidációhoz?", a: "Oxigén és szerves tápanyag, például glükóz." },
        { id: "bio-koz-k12", q: "Hogyan mutatható ki a keletkező szén-dioxid?", a: "Meszes vízzel, amely zavarosodik." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p7", type: "text", q: "Miért növekszik egy növény kevesebb, ha kevesebb fényt kap?", answer: "Mert a fotoszintézis sebessége csökken, így kevesebb szerves anyag képződik.", explain: "A fény a fotoszintézis egyik feltétele.", source: "2024 követelmény – 2.2" },
        { id: "bio-koz-p8", type: "text", q: "Miben különbözik az alkoholos és a tejsavas erjedés?", answer: "Az alkoholos erjedés etanolt és szén-dioxidot, a tejsavas tejsavat hoz létre.", explain: "Mindkettő anaerob, de más végterméke van.", source: "2024 követelmény – 2.2" },
      ]
    },
    "bio-sejtalkotok": {
      intro: "A sejt az élőlények legkisebb élő egysége. Középszinten a sejtalkotók felismerése és alapvető működésük a cél.",
      sections: [
        { id: "bio-koz-05-a", title: "Az eukarióta sejt felépítése", minutes: 18, html: "<p>Az eukarióta sejtben a genetikai anyagot valódi sejtmag veszi körül, és számos membrános szervecske található. Közös részei a sejthártya, a sejtplazma, a sejtmag, a mitokondrium, a riboszóma, az endoplazmatikus hálózat és a Golgi-készülék. A sejtmagban a kromatin, osztódáskor a kromoszómák figyelhetők meg; a nukleolusban riboszóma-alegységek készülnek.</p><p>A mitokondrium a sejtlégzés helye, itt keletkezik az ATP nagy része. A riboszóma fehérjéket állít elő: a szabad riboszómák a sejtplazmában, a hozzákapcsolódók a durva endoplazmatikus hálózaton dolgoznak. A Golgi-készülék rendezi, módosítja és csomagolja a fehérjéket és lipideket. A sejthártya foszfatidokból és fehérjékből áll, és szelektíven áteresztő.</p><p>A növényi sejtet merev cellulóz sejtfal, zöld színtest és nagy központi űröcske jellemzi; a zöld színtestben fotoszintézis zajlik, az űröcske vizet és tápanyagot raktároz, és feszítő nyomást ad. Az állati sejtnek nincs sejtfala és klorofillja, viszont izomsejtben, idegsejtben és mirigysejtben különleges felépítésű szervek vannak. Mikroszkópban először a sejtfalat és a zöld színtestet keresd.</p><div class=\"callout\">Gyakori hiba: a zárvány nem sejtfal; a sejtfal növényben van, a zárvány a sejtplazmában lévő raktár.</div>" },
        { id: "bio-koz-05-b", title: "Hártyatranszport, mozgás és osztódás", minutes: 17, html: "<p>A sejthártya feladata az anyagcsere és a kapcsolattartás. A passzív transzport energiát nem igényel: a diffúzió a koncentrációkülönbség miatt, az ozmózis a víz hártyán át történő mozgása, a facilitált transzport pedig hordozófehérjét használ. Az aktív transzport ATP-t használ, és a gradiens ellenében szállít, például a nátrium–kálium pumpa. Nagyobb részecskét a sejt endocitózissal vesz fel, exocitózissal pedig kibocsát.</p><p>A sejtmozgás több formája ismert. Az óriás amőba és a fehérvérsejt álábakat képez, a papucsállatka és a hörgők csillós hámsejtjei csillókat használnak, a hímivarsejt és sok algasejt ostorral halad. Ezek a szerkezetek a sejtváz és a motorfehérjék együttműködésével működnek.</p><p>A sejtciklus felépítő szakasza az interfázis, amikor a sejt növekszik és DNS-ét megkettőzi. A mitózis során a kromoszómák rendezetten két utódsejtbe kerülnek; így a testi sejtek génállománya változatlan marad. A meiózis két osztódással négy haploid ivarsejtet hoz létre, és átrendeződéssel genetikai sokféleséget ad. A működést irányítás, szabályozás és vezérlés hangolja össze: a receptor érzékeli a jelet, a „kell” és „van” érték különbsége hibajelt ad.</p><div class=\"callout\">Az aktív transzportot könnyű felismerni: ATP kell hozzá, és gyakran ellenirányú a koncentrációhoz.</div>" },
      ],
      examTips: ["Ábrán először a sejtfalat és a zöld színtestet keresd.", "A transzporttípusoknál az energiaigényt vizsgáld."],
      keyTerms: [
        { term: "sejthártya", def: "A sejt határát képező, szelektíven áteresztő réteg." },
        { term: "mitózis", def: "Számtartó sejtosztódás, amely két azonos testi sejtet eredményez." },
        { term: "meiózis", def: "Számfelező osztódás, amely ivarsejteket hoz létre." },
      ],
      flashcards: [
        { id: "bio-koz-k13", q: "Melyik sejtalkotó csak növényben van?", a: "A sejtfal és a zöld színtest." },
        { id: "bio-koz-k14", q: "Mi az aktív transzport?", a: "Energiát igénylő szállítás a koncentrációgradiens ellenében." },
        { id: "bio-koz-k15", q: "Milyen sejteket hoz létre a meiózis?", a: "Haploid ivarsejteket." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p9", type: "text", q: "Mi történik endocitóziskor?", answer: "A sejthártya körbezárja a felvett anyagot, és hólyagocskát képez.", explain: "Így a sejt nagyobb részecskéket is fel tud venni.", source: "2024 követelmény – 2.3" },
        { id: "bio-koz-p10", type: "text", q: "Mi a riboszóma feladata?", answer: "Fehérjék előállítása.", explain: "A riboszómán zajlik a transzláció.", source: "2024 követelmény – 2.3" },
      ]
    },
    "bio-nem-sejtes-prokariotak": {
      intro: "A vírusok nem sejtes kórokozók, a baktériumok pedig egyszerű, prokarióta sejtek. Felépítésükből következik, hogyan fertőznek és hogyan védekezünk ellenük.",
      sections: [
        { id: "bio-koz-06-a", title: "Vírusok", minutes: 11, html: "<p>A vírus nem sejt, és gazdasejt nélkül nem szaporodik. Mérete nanoszálométeres, ezért csak elektronmikroszkóppal látható. Felépítése egyszerű: a fehérjeburok, a kapszid veszi körül a génanyagot, amely DNS vagy RNS lehet. Egyes vírusokat még lipidos burok is borít. A burok segíti a gazdasejt felismerését, de önálló anyagcseréje és fehérjegyártó rendszere nincs.</p><p>Fertőzéskor a vírus a gazdasejt felszínéhez kötődik, bejut, majd a sejt enzimeit és riboszómáit használja a saját génjeinek másolására és fehérjéinek előállítására. Az új vírusrészecskék összeszerelődnek, és a sejtet szétrepesztve vagy kibújva távoznak. Gyakori vírusos betegség az influenza, a kanyaró, a veszettség, a COVID-19 és a HPV-fertőzés. Terjedésük cseppfertőzéssel, vérrel, szexuális úton vagy rovarcsípéssel történhet.</p><div class=\"callout\">Antibiotikum vírusra nem hat; a vírusos betegségeket elsősorban megelőzéssel és oltással lehet kezelni.</div>" },
        { id: "bio-koz-06-b", title: "Baktériumok és a mikrobiom", minutes: 11, html: "<p>A baktériumok prokarióta élőlények: sejtmagjuk nincs, génanyaguk a sejtplazmában lévő gyűrűs DNS-en, a nukleoidon van. Méretük néhány mikrométer. Sejtfaluk, sejthártyájuk, riboszómáik vannak, és gyakran tokot, ostort vagy plazmidot is hordoznak. A plazmidok kis DNS-gyűrűk, amelyek például antibiotikum-rezisztenciát hordozhatnak. Kettéhasadással szaporodnak, így kedvező körülmények között nagyon gyorsan nő az egyedszám.</p><p>Sok baktérium hasznos. A bél mikrobiomja segíti az emésztést, K-vitamint és néhány B-vitamint állít elő, és verseng a kórokozókkal. A tejsavbaktériumok erjesztéssel joghurtot, sajtot és savanyúságot készítenek. A talajban élő baktériumok lebontják az elhalt szerves anyagot, és részt vesznek a nitrogénkörforgalomban.</p><p>Kórokozó fajok toxinokat termelhetnek, vagy gyulladást okozhatnak; ilyen például a tuberkulózis, a kolera és a szifilisz. Az antibiotikumok a baktérium sejtfalát, riboszómáját vagy DNS-másolását gátolják. Ha a kezelés nem megfelelő, a rezisztens törzsek túlélik és elterjednek: ez természetes kiválogatódás. A fertőtlenítés, a sterilizálás, a kézhigiéné és az oltás csökkenti a fertőzések számát.</p><div class=\"callout\">A rezisztencia nem a gyógyszernek „tanul be”, hanem a már rezisztens egyedek kiválogatódása.</div>" },
      ],
      examTips: ["A vírus és a baktérium kezelését ne keverd össze.", "A rezisztenciát a kiválogatódással magyarázd."],
      keyTerms: [
        { term: "vírus", def: "Csak gazdasejtben szaporodó, nem sejtes kórokozó." },
        { term: "kapszid", def: "A vírus génanyagát körülvevő fehérjeburok." },
        { term: "rezisztencia", def: "A kórokozó ellenállóképessége egy gyógyszerrel szemben." },
      ],
      flashcards: [
        { id: "bio-koz-k16", q: "Miért kell gazdasejt a vírusnak?", a: "Mert nincs saját anyagcseréje és fehérjegyártó rendszere." },
        { id: "bio-koz-k17", q: "Milyen génanyaga lehet a vírusnak?", a: "DNS vagy RNS." },
        { id: "bio-koz-k18", q: "Mikor alakul ki antibiotikum-rezisztencia?", a: "Ha a rezisztens baktériumok túlélik a kezelést és tovább szaporodnak." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p11", type: "text", q: "Miért nem hat az antibiotikum a vírusra?", answer: "Mert a vírusnak nincs saját sejtje és anyagcseréje, amit a gyógyszer gátolhatna.", explain: "A vírus a gazdasejt gépezetét használja.", source: "2024 követelmény – 3.1" },
        { id: "bio-koz-p12", type: "text", q: "Milyen baktériumok élnek az emberi bélben?", answer: "Hasznos mikrobiom-tagok, amelyek segítik az emésztést.", explain: "Ugyanakkor kórokozók is előfordulhatnak.", source: "2024 követelmény – 3.2" },
      ]
    },
    "bio-eukariotak-tobbsejtu": {
      intro: "Az eukarióta sejt valódi sejtmaggal rendelkezik. A többsejtű élőlények sejtjei specializálódnak, de együttműködnek.",
      sections: [
        { id: "bio-koz-07-a", title: "Egysejtű eukarióták", minutes: 13, html: "<p>A prokarióta sejttel szemben az eukarióta sejtben valódi sejtmag és membrános szervek vannak. Az egysejtű eukarióták minden életműködést egyetlen sejtben végeznek: táplálkoznak, mozognak, lélegeznek, kiválasztanak és szaporodnak. Vízháztartásukat gyakran összehúzódó űröcske szabályozza, amely a felesleges vizet kipumpálja.</p><p>Az óriás amőba álábakat képez. Ezekkel vándorol, és a táplálékot körülveszi: a zsákmányt emésztő űröcskében bontja le. A papucsállatka testét sűrű csillók borítják, amelyek összehangolt csapásaival úszik, és a táplálékot a szája felé tereli. A zöld szemesostoros egy ostorral mozog, szemfoltja a fény irányát érzékeli.</p><p>A zöld szemesostoros klorofillja miatt fényben fotoszintézissel épít szerves anyagot, sötétben viszont kész szerves anyagokkal is táplálkozik. Ez a kevert táplálkozás jól mutatja, hogy a növények és állatok közötti határ a mikroszkopikus világban nem mindig éles. Ezek az egysejtűek gyakran osztódással szaporodnak, kedvezőtlen körülmények között pedig ellenálló cisztát képezhetnek. Ilyenkor anyagcseréje lelassul, így túléli a száradást vagy a hideget.</p><div class=\"callout\">Az összehúzódó űröcske nem emészt, hanem a vízháztartást tartja egyensúlyban.</div>" },
        { id: "bio-koz-07-b", title: "Többsejtű szerveződés és gombák", minutes: 13, html: "<p>A többsejtűség több lépcsőben alakul ki. A sejttársulásban az egyedek csak lazán kapcsolódnak, a sejtfonalban már sorba rendeződnek, a teleptesten pedig együtt dolgoznak. A telepes szerveződésben nincs valódi szöveti specializáció, az álszövetben a sejtek hasonlóak, de szorosan illeszkednek, míg a valódi szövetben a különböző sejttípusok közös feladatot látnak el.</p><p>A specializáció előnye a munkamegosztás: egyik sejt véd, másik táplálékot szív fel, harmadik szállít vagy információt továbbít. A növények szerves anyagaikat maguk építik fel, az állatok más élőlényeket fogyasztanak, a gombák pedig kívülről emésztik meg a szerves anyagot, majd felszívják.</p><p>A gombák sejtfala kitinből van, raktározó szénhidrátjuk a glikogén, ezért nem sorolhatók a növények közé. Gyakran hifákból álló micéliumot alkotnak. Ökológiai szerepük sokféle: a legtöbb lebontó, mások paraziták, például a rozsda- és üszkös gombák, megint mások szimbionták. A zuzmó gomba és alga együttélése, a mikorrhiza pedig gomba és növényi gyökér kölcsönösen előnyös kapcsolata.</p><div class=\"callout\">A gomba nem növény: nincs klorofillja, kitin sejtfala és glikogén raktára van.</div>" },
      ],
      examTips: ["A sejttípusokat a sejtmag alapján különböztetd meg.", "A gombákat ne sorold a növények közé."],
      keyTerms: [
        { term: "eukarióta", def: "Valódi sejtmaggal és membrános szervekkel rendelkező sejt." },
        { term: "telepes szerveződés", def: "Olyan többsejtű test, ahol nincs valódi szöveti differenciálódás." },
        { term: "szimbiózis", def: "Két faj kölcsönösen előnyös kapcsolata." },
      ],
      flashcards: [
        { id: "bio-koz-k19", q: "Mi a fő különbség a prokarióta és az eukarióta sejt között?", a: "Az eukariótának van valódi sejtmagja." },
        { id: "bio-koz-k20", q: "Hogyan mozog a papucsállatka?", a: "Csillókkal." },
        { id: "bio-koz-k21", q: "Mi a zuzmó?", a: "Gomba és alga együttélése." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p13", type: "text", q: "Miért sorolják a gombát külön csoportba?", answer: "Mert nincs klorofillja, és anyagcseréje eltér a növényekétől.", explain: "A gombák gyakran lebontókként vagy parazitákként élnek.", source: "2024 követelmény – 3.3" },
        { id: "bio-koz-p14", type: "text", q: "Mit jelent a szövetes szerveződés?", answer: "A sejtekspecializálódását és szövetek kialakulását.", explain: "A különböző szövetek különböző feladatokat látnak el.", source: "2024 követelmény – 3.3" },
      ]
    },
    "bio-szovetek-szervek": {
      intro: "A szövetek hasonló sejtekből állnak, amelyek közös feladatot látnak el. A szervek több szövetből épülnek fel.",
      sections: [
        { id: "bio-koz-08-a", title: "Növényi szövetek és szervek", minutes: 15, html: "<p>A szövet hasonló feladatot ellátó sejtek csoportja, a szerv több szövetből álló, önálló feladatú test rész, a szervrendszer pedig több szerv együttműködése. A növények osztódó szöveteiben, a merisztémákban a sejtek folyamatosan osztódnak; innen származnak az állandósult szövetek. A csúcsmerisztéma a hosszabbodást, az oldalmerisztéma a vastagodást biztosítja.</p><p>Az állandósult szövetek közé tartozik a bőrszövet, az asszimiláló szövet, a szállítószövet, a raktározó és a mechanikai szövet. A xilém vizet és ásványi anyagokat szállít felfelé, a floém a levelekben készült szerves anyagokat viszi szét. A gázcserenyílások, a sztómák két zárósejt között nyílnak, és szabályozzák a párolgást.</p><p>A virágos növény fő szervei a gyökér, a szár, a levél, a virág, a mag és a termés. A gyökér rögzít és felveszi a vizet, a szár szállít és tart, a levél fotoszintézist és gázcserét végez. A virág a szaporodás szerve: a porzók hímivarsejtet, a termők petesejtet hordoznak. A megtermékenyítés után mag és termés fejlődik ki.</p><div class=\"callout\">A xilém és a floém együtt szállítószövetet alkot; a kettő iránya és anyaga különbözik.</div>" },
        { id: "bio-koz-08-b", title: "Állati szövetek és szaporodási formák", minutes: 15, html: "<p>Az állatok alapvető szövettípusai a hám-, az izom-, valamint a kötő- és támasztószövet. A hámréteg fedi a test felszínét és az üregek falát; lehet fedő, mirigy- vagy csillós hám. A mirigyek váladékot termelnek, például nyálat, izzadságot vagy hormont. Az izomszövet összehúzódással mozgat, a sima, a váz- és a szívizom felépítése és szabályozása eltér.</p><p>A kötőszövet összekapcsol, támaszt és véd. Ide tartozik a zsír-, a porc- és a csontszövet, valamint a vér is. A csontok ásványi anyagokból és kollagénből állnak, ezért erősek és mégis rugalmasak. Több szövetből szervek, a szervekből szervrendszerek épülnek, például az emésztő-, a légző- és a keringési rendszer.</p><p>A szaporodás lehet ivartalan vagy ivari. Ivartalan szaporodáskor egyetlen egyed utódai genetikailag szinte azonosak, például bimbózáskor vagy töredezéssel. Az ivari szaporodáshoz hím- és női ivarsejtek kellenek; egyesülésükből zigóta keletkezik, amely új génkombinációt hordoz. A hímnős állatokban egy egyednek hím és női ivarszervei is vannak, máshol a nemek külön egyedekre oszlanak.</p><div class=\"callout\">A magatartás lehet öröklött, például a szívási reflex, vagy tanult, például a hanghoz szoktatás.</div>" },
      ],
      examTips: ["A növény és az állat szövettípusait külön tanuld meg.", "A szerv mindig több szövetből áll."],
      keyTerms: [
        { term: "szövet", def: "Hasonló feladatot ellátó sejtek csoportja." },
        { term: "szerv", def: "Több szövetből álló, önálló feladatú test rész." },
        { term: "zigóta", def: "A petesejt és a hímivarsejt egyesüléséből létrejött sejt." },
      ],
      flashcards: [
        { id: "bio-koz-k22", q: "Melyek a növény fő szervei?", a: "Gyökér, szár, levél, virág, mag, termés." },
        { id: "bio-koz-k23", q: "Melyek az állat alapvető szövettípusai?", a: "Hám-, izom-, kötő- és támasztószövet." },
        { id: "bio-koz-k24", q: "Mi a hímnős szervezet?", a: "Olyan élőlény, amelynek egyedei hím és női ivarszervekkel is rendelkeznek." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p15", type: "text", q: "Mi a levél feladata?", answer: "A fotoszintézis és a gázcsere.", explain: "A levélben található a legtöbb klorofill és gázcserenyílás.", source: "2024 követelmény – 3.4" },
        { id: "bio-koz-p16", type: "text", q: "Mi történik ivari szaporodáskor?", answer: "Két ivarsejt egyesül, és zigóta keletkezik.", explain: "Ezzel új genetikai kombináció jön létre.", source: "2024 követelmény – 3.4" },
      ]
    },
    "bio-homeosztázis": {
      intro: "A szervezet belső környezete viszonylag állandó. Ezt nevezzük homeosztázisnak.",
      sections: [
        { id: "bio-koz-09-a", title: "Szabályozás, vezérlés, visszacsatolás", minutes: 11, html: "<p>A szervezet működését irányítás, szabályozás és vezérlés hangolja össze. A szabályozás a tényleges, „van” értéket hasonlítja a kívánatos, „kell” értékhez, és a különbségből hibajelt ad. A vezérlés ezzel szemben előre meghatározott program szerint működik, mint amikor a nyelés izommozgásai automatikusan követik egymást. A receptor érzékeli a változást, az ideg- vagy hormonrendszer továbbítja, az effektor pedig válaszol.</p><p>A homeosztázist leggyakrabban negatív visszacsatolás tartja fenn: a válasz csökkenti az eltérést. Ha a test hőmérséklete emelkedik, az izzadás és az értágulat hőt vezet el; ha lehűl, az izomremegés és a bőr ereinek összehúzódása hőt tart vissza. Hasonlóan működik a vércukor, a vérnyomás és a vízháztartás szabályozása is.</p><p>A pozitív visszacsatolás ritkább: a változást erősíti, amíg egy véges folyamat le nem zárul. Ilyen a szülés során az oxytocin hatása vagy a vér alvadásának kaszkádja. A szabályozás gyakran együttműködik: az idegrendszer gyorsan jelez, a hormonrendszer lassabban, de tartósabban hat.</p><div class=\"callout\">Negatív visszacsatolásnál a válasz visszafordítja az eltérést, pozitívnál felerősíti.</div>" },
        { id: "bio-koz-09-b", title: "Belső egyensúly, egészség és elsősegély", minutes: 11, html: "<p>A belső környezetet a vér, a szövetközti folyadék és a nyirok alkotja. Ezekben az anyagokban a sejtek számára szükséges tápanyagok, ionok, hormonok és hulladékok oldódnak. A vér pH-ja, ozmotikus nyomása, hőmérséklete és glükózszintje csak szűk határok között maradhat. A tüdő, a vese, a máj, a bél és a bőr egyaránt hozzájárul ehhez az egyensúlyhoz.</p><p>Az idegrendszer és a hormonrendszer mellett a kiválasztás és a mikrobiom is fontos. A bél hasznos baktériumai versengenek a kórokozókkal, és bizonyos vitaminokat állítanak elő. A külső elválasztás, például az izzadás, elsősorban hőszabályozást végez, a belső elválasztás hormonokat juttat a vérbe. Az egészség nemcsak a betegség hiánya, hanem jó testi, lelki és szociális állapot is.</p><p>A szűrővizsgálat tünetmentes embereknél keresi a betegséget, így a kezelés korán megkezdhető. Ilyen a vérnyomás-, a cukor- és a nőgyógyászati szűrés. A sugárterhelés, a tartós hideg vagy meleg, a stressz és a cukorbetegség mind próbára teszik a szabályozást. Eszméletlen embernél biztosítani kell a légutakat, hívni a mentőket, és szükség esetén újraélesztést kezdeni. Áramütéskor először az áramforrást kell megszakítani.</p><div class=\"callout\">Az elsősegély sorrendje: saját biztonság, életfunkciók ellenőrzése, segítséghívás, intézkedés.</div>" },
      ],
      examTips: ["A hőszabályozás és a vércukor a legjobb példa a negatív visszacsatolásra.", "Az elsősegély lépéseit tudd sorrendben."],
      keyTerms: [
        { term: "homeosztázis", def: "A belső környezet viszonylagos állandósága." },
        { term: "visszacsatolás", def: "A szabályozás olyan formája, amelyben a kimenet visszahat a folyamatra." },
        { term: "szűrővizsgálat", def: "Tünetmentes állapotban végzett vizsgálat egy betegség korai felismerésére." },
      ],
      flashcards: [
        { id: "bio-koz-k25", q: "Mit jelent a „kell” érték?", a: "A szabályozás által fenntartott optimális értéket." },
        { id: "bio-koz-k26", q: "Mi a negatív visszacsatolás?", a: "Az eltérést csökkentő szabályozás." },
        { id: "bio-koz-k27", q: "Mi a mikrobiom szerepe?", a: "Segíti az emésztést és védi a szervezetet a kórokozóktól." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p17", type: "text", q: "Mi történik, ha a vércukorszint magas?", answer: "Az inzulin hatására a sejtek több glükózt vesznek fel, és a máj glikogént raktároz.", explain: "Ez negatív visszacsatolással visszaállítja a normál értéket.", source: "2024 követelmény – 4.1" },
        { id: "bio-koz-p18", type: "text", q: "Mit kell tenni eszméletlen emberrel?", answer: "Biztosítani a légutakat, hívni a mentőket, és szükség esetén újraélesztést kezdeni.", explain: "Az elsősegély célja az életfunkciók fenntartása.", source: "2024 követelmény – 4.1" },
      ]
    },
    "bio-kultakaro-mozgas": {
      intro: "A bőr véd, az izomrendszer mozgat. A testtartás és a mozgás egészségünket is befolyásolja.",
      sections: [
        { id: "bio-koz-10-a", title: "A bőr felépítése és védelme", minutes: 13, html: "<p>A bőr a legnagyobb szerv, és három fő rétegből áll. A felhám, az epidermisz külső, elszarusodó hámréteg, amely folyamatosan megújul; alsó részében pigmentsejtek vannak. Az irha kollagénrostokból, erekből, idegekből, szőrtüszőkből és mirigyekből áll. A bőralja zsír- és kötőszövetből áll, amely hőszigetelést és párnázást ad.</p><p>A faggyúmirigy zsírt termel, amely a szőrszálakkal együtt véd a kiszáradástól és gátolja a kórokozók telepedését. A verejtékmirigy vizet és sókat választ ki; elpárologtatásával hőt von el a testtől. A bőr emellett érzi a nyomást, a fájdalmat és a hőmérsékletet, és a napfény hatására D-vitamint képes előállítani.</p><p>A melanin elnyeli az ultraibolya sugárzás egy részét, de a túlzott napozás égést és hosszú távon bőrrákot okozhat. A bőr véd a mechanikai sérülések, a vegyi anyagok és a kórokozók ellen is. A rendszeres tisztítás, hidratálás és fényvédelem segíti a felhám megújulását; a sebek fertőtlenítése megakadályozza a gyulladást.</p><div class=\"callout\">Égéskor a bőr vér- és folyadékvesztesége nő, ezért a hűtés és a folyadékpótlás fontos.</div>" },
        { id: "bio-koz-10-b", title: "A mozgásszervrendszer és a testtartás", minutes: 13, html: "<p>A vázizmok inakkal csatlakoznak a csontokhoz. Az izomfej, az izomhas és az ín együtt teszi lehetővé, hogy az összehúzódó izom a csontot mozgatja. A hajlítók és feszítők egymás ellen dolgoznak: amikor az egyik összehúzódik, a másik ellazul. Az izomrostokban az aktin és a miozin egymás mellett elcsúszik, amihez ATP és kalciumionok kellenek.</p><p>A mozgást a szomatikus idegrendszer irányítja, de sok mozdulat reflexként indul. A testtartást az izomtónus, a nyugalmi enyhe feszülés tartja fenn. Ha a súlypont a támaszfelületen belül van, az egyed stabil; ha kívül esik, elveszíti az egyensúlyt. A rendszeres mozgás erősíti az izmokat és a csontokat, a mozgáshiány pedig gyengeséget és rossz tartást okozhat.</p><p>Az anatómiai síkok és irányok segítenek leírni a test részeinek helyzetét. A szagittális sík jobbra és balra, a frontális elöl és hátul, a transzverzális felső és alsó részre osztja a testet. A mediális és laterális, a proximális és disztális, valamint a ventrális és dorsális jelzések pontosítják a leírást. Sérüléskor az izomhúzódás és az ízületi ficam különbözik egymástól.</p><div class=\"callout\">A mozgáshoz nem egy izom, hanem egy izompár együttműködése kell.</div>" },
      ],
      examTips: ["A bőr három rétegét sorrendben tanuld meg.", "A hajlítás és feszítés mindig izompárral történik."],
      keyTerms: [
        { term: "felhám", def: "A bőr legkülső rétege, amely véd a kórokozók ellen." },
        { term: "ín", def: "Az izmot a csonthoz rögzítő kötőszöveti képződmény." },
        { term: "izomtónus", def: "Az izom nyugalmi, alacsony szintű feszülése." },
      ],
      flashcards: [
        { id: "bio-koz-k28", q: "Melyek a bőr rétegei?", a: "Felhám, irha, bőralja." },
        { id: "bio-koz-k29", q: "Mi az ín?", a: "Az izmot a csonthoz kötő szövet." },
        { id: "bio-koz-k30", q: "Mi a szomatikus idegrendszer feladata?", a: "A vázizmok akaratlagos mozgatása." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p19", type: "text", q: "Miért izzadunk melegben?", answer: "Mert a verejték elpárolgása hőt von el a testtől.", explain: "Ez a hőszabályozás egyik módja.", source: "2024 követelmény – 4.2" },
        { id: "bio-koz-p20", type: "text", q: "Mi a súlypont?", answer: "Az a pont, ahol a test teljes tömege összpontosítottnak tekinthető.", explain: "A stabil testtartás a súlypont és a támaszfelület kapcsolatától függ.", source: "2024 követelmény – 4.3" },
      ]
    },
    "bio-taplalkozas": {
      intro: "A táplálkozás során a szervezet energiát és építőanyagot vesz fel. Az emésztés a táplálékot felszívható részekre bontja.",
      sections: [
        { id: "bio-koz-11-a", title: "Tápanyagok és az emésztés útja", minutes: 15, html: "<p>A táplálék energiát és építőanyagot ad. Fő tápanyagok a szénhidrátok, a zsírok és a fehérjék, de vitaminokra, ásványi anyagokra és vízre is szükség van. A rostok ugyan nem szívódnak fel, mégis segítik a bélmozgást. A glikémiás index azt mutatja, hogy egy étel milyen gyorsan emeli a vércukorszintet. Nyugalomban az alapanyagcsere fedezi a legkisebb energiaigényt.</p><p>Az emésztés a szájüregben kezdődik: a fogak aprítják a táplálékot, a nyál nedvesíti, a nyál amiláza pedig a keményítőt bontja. A felnőtt fogképlet 32 fog. A nyelés után a nyelőcső perisztaltikus mozgással továbbítja a falatot. A gyomorban a sósav és a pepszin fehérjéket bont, és a táplálék tejszerű masszává, chymévé keveredik.</p><p>A vékonybélben fejeződik be az emésztés. A hasnyálmirigy enzimeket és lúgos váladékot ad, a máj epét termel, az epehólyag pedig raktározza. Az epe nem emészt enzimmel, hanem emulgálja a zsírokat, megnöveli a felszínüket, így a lipáz dolgozhat. A vastagbélben víz és ásványi anyagok szívódnak vissza, és a mikrobiom is részt vesz a lebontásban.</p><div class=\"callout\">Az epe és a lipáz együtt kell a zsírok emésztéséhez: előbb emulgálás, majd lebontás.</div>" },
        { id: "bio-koz-11-b", title: "Felszívás, éhség és étrend", minutes: 15, html: "<p>A vékonybél felszívó felületét redők, bélbolyhok és mikrobolyhok növelik. A bélbolyhokban hajszálerek és nyirokér található. A glükóz, az aminosavak, a víz és az ásványi anyagok a vérbe kerülnek, először a májba jutnak. A zsírok lebontott részei a bélsejtekben újra zsírt építenek, és nagyrészt a nyirok útján, később a vérbe kerülnek.</p><p>Az éhséget és a jólakottságot a hipotalamusz szabályozza. A vércukorszint, az inzulin, a zsírsejtek jelei és a gyomor tágulása egyaránt hatnak rá. A szomjúságot a vér ozmotikus nyomásának emelkedése váltja ki. Az étrend legyen változatos: elegendő energiát, fehérjét, rostot, vitamint és ásványi anyagot kell tartalmaznia.</p><p>A mennyiségi éhezésben kevés az energia és a fehérje, a minőségi éhezésben bizonyos vitaminok vagy nyomelemek hiányoznak. Ilyen például a C-vitamin hiánya, amely skorbutot, vagy a D-vitamin hiánya, amely angolkórt okozhat. A tartós túlevés elhízáshoz, cukorbetegséghez és szív-ér rendszeri betegségekhez vezethet. A megfelelő folyadékbevitel és a rendszeres étkezés szintén része az egészséges táplálkozásnak.</p><div class=\"callout\">A zsírok útja különleges: a nyirokon át kerülnek a vérbe, nem közvetlenül a májba.</div>" },
      ],
      examTips: ["A szervek sorrendjét a táplálék útja szerint tanuld meg.", "A bélbolyhok feladata a minél nagyobb felszívó felület."],
      keyTerms: [
        { term: "tápanyag", def: "A táplálék energiát vagy építőanyagot biztosító komponense." },
        { term: "bélbolyh", def: "A vékonybél felszívó felületét növelő képződmény." },
        { term: "alapanyagcsere", def: "A nyugalmi állapotban mért legkisebb energiaigény." },
      ],
      flashcards: [
        { id: "bio-koz-k31", q: "Hol kezdődik az emésztés?", a: "A szájüregben." },
        { id: "bio-koz-k32", q: "Mi a máj szerepe az emésztésben?", a: "Epét termel, amely segíti a zsírok emésztését." },
        { id: "bio-koz-k33", q: "Miért fontos a rostos táplálkozás?", a: "Mert segíti a bélmozgást és megelőzi a székrekedést." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p21", type: "text", q: "Mi történik a glükózzal a felszívás után?", answer: "A vérbe kerül, és a sejtek energiát nyernek belőle.", explain: "A felesleget a máj glikogén formájában raktározza.", source: "2024 követelmény – 4.4" },
        { id: "bio-koz-p22", type: "text", q: "Mi a minőségi éhezés?", answer: "Olyan hiány, amelyben bizonyos tápanyagok, például vitaminok hiányoznak.", explain: "Nem feltétlenül jár kevesebb energiabevitellel.", source: "2024 követelmény – 4.4" },
      ]
    },
    "bio-legzes-keringes-kivalasztas": {
      intro: "A légzés oxigént juttat a sejtekhez, a keringés elszállítja az anyagokat, a kiválasztás pedig eltávolítja a hulladékot.",
      sections: [
        { id: "bio-koz-12-a", title: "Légzés és gázcsere", minutes: 20, html: "<p>A légcsere a levegő be- és kilégzése, a gázcsere a tüdő és a vér közötti oxigén–szén-dioxid átadás, a sejtlégzés pedig a tápanyagok lebontása. A levegő az orrüregben melegszik, nedvesedik és megszűrődik, majd a garaton, a gégén, a légcsőn és a hörgőkön át jut a tüdőbe.</p><p>A gégeben a hangszalagok rezgése hozza létre a hangot. A légcsőt és a hörgőket porcgyűrűk tartják nyitva, csillós hámjuk a port és a nyálkát kifelé tereli. A hörgők végén alveolusok vannak: faluk egy sejtréteg, körülöttük hajszálerek hálózata. Itt történik a gázcsere.</p><p>Belégzéskor a rekeszizom leereszkedik, a bordák emelkednek, a mellüreg nyomása csökken, így levegő áramlik be. Kilégzéskor az izmok ellazulnak. Az oxigén a levegőből a vérbe, a szén-dioxid a vérből a levegőbe diffundál. A hemoglobin oxigént köt, és a szövetekig szállítja, ahol a sejtlégzésben hasznosul.</p><p>A légzést az agytörzs a vér pH-ja és szén-dioxid-szintje alapján szabályozza. Asztmában a hörgők szűkülnek, rekedtségkor a hangszalagok duzzadnak; a dohány károsítja a csillós hámot.</p><div class=\"callout\">A gázcsere hártyája rendkívül vékony, ezért rövid az oxigén útja a levegőből a vérbe.</div>" },
        { id: "bio-koz-12-b", title: "Vér, keringés és kiválasztás", minutes: 20, html: "<p>A vér plazmából és vérsejtekből áll. A vörösvérsejtek hemoglobinnal oxigént szállítanak, a fehérvérsejtek a védelemben vesznek részt, a vérlemezkék az alvadásban. A szövetek közötti folyadék a vérből szivárog ki, egy része nyirokká válik, majd visszatér a vérbe. A vér így szállítja a tápanyagokat, a hormonokat és a hulladékot.</p><p>A szív négy üregből áll: két pitvarból és két kamrából. A jobb fél a szén-dioxidos vért a tüdőbe pumpálja, a bal fél az oxigénes vért a testbe. A billentyűk megakadályozzák a visszaáramlást. Az artériák a szívből elviszik, a vénák visszahozzák a vért, a kapillárisokban pedig gáz- és anyagcsere történik.</p><p>A vese tokja alatt a vesekéreg és a vesevelő különül el, a vizelet a vesemedencébe gyűlik. Működési egysége a nefron: a vesatestecske és a hozzá csatlakozó csatornák. Először szűrlet képződik, majd a hasznos anyagok, így a glükóz, a víz és az ionok nagy része visszaszívódik. Végül a felesleges anyagok és a hulladék vizeletként távoznak.</p><p>A vizelet vizet, karbamidot és sókat tartalmaz. A vizeletvizsgálat cukrot, fehérjét vagy vért mutathat ki. Vesekő esetén a vizelet útja elzáródhat, súlyos veseelégtelenségben művesekezelés szükséges.</p><div class=\"callout\">A szűrés minden kis molekulát kinyom, a visszaszívás viszont visszaveszi a szükségeseket.</div>" },
      ],
      examTips: ["A gázcsere a léghólyagokban történik.", "A vizeletképzés: szűrés, visszaszívás, elválasztás."],
      keyTerms: [
        { term: "légcsere", def: "A levegő be- és kilégzése." },
        { term: "gázcsere", def: "Az oxigén és a szén-dioxid átjutása a levegő és a vér között." },
        { term: "nefron", def: "A vese működési egysége, ahol a vizelet képződik." },
      ],
      flashcards: [
        { id: "bio-koz-k34", q: "Hol történik a gázcsere?", a: "A tüdő léghólyagjaiban." },
        { id: "bio-koz-k35", q: "Mi a hemoglobin feladata?", a: "Oxigén megkötése és szállítása a vörösvérsejtekben." },
        { id: "bio-koz-k36", q: "Mi képződik a vesetestecskében?", a: "A szűrlet." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p23", type: "text", q: "Miért kell a vérnek átáramolnia a tüdőn?", answer: "Mert ott adja le a szén-dioxidot és veszi fel az oxigént.", explain: "A gázcsere koncentrációkülönbség miatt történik.", source: "2024 követelmény – 4.5" },
        { id: "bio-koz-p24", type: "text", q: "Mi utal a vizeletvizsgálatban cukor jelenlétére?", answer: "Glükózürítés, ami cukorbetegséget jelezhet.", explain: "Normál esetben a glükóz teljesen visszaszívódik.", source: "2024 követelmény – 4.7" },
      ]
    },
    "bio-szabalyozas-immun": {
      intro: "Az idegrendszer gyorsan, a hormonrendszer lassabban szabályoz. Az immunrendszer a kórokozók ellen védi a szervezetet.",
      sections: [
        { id: "bio-koz-13-a", title: "Az idegrendszer és az érzékelés", minutes: 23, html: "<p>Az idegsejt sejttestből, dendritekből és axonból áll. A dendritek felveszik, az axon továbbítja az ingert; az axonvégfácskánál a szinapszisban jelátvivő anyag adja át a jelet. A központi idegrendszer az agy és a gerincvelő, a környéki idegrendszer az idegekből és dúcokból áll.</p><p>Az agy szürkeállományában a sejttestek, a fehérállományban a pályák vannak. Az agytörzs az életfunkciókat, a hipotalamusz az éhséget, a szomjúságot és a hőmérsékletet szabályozza. Az agykéreg végzi az észlelést, a gondolkodást és az akaratlagos mozgatást. A gerincvelő egyszerű reflexeket is elvégez, ezért a válasz gyors.</p><p>A receptorok mechanikai, hő-, fájdalom-, kémiai és fényjeleket vesznek fel. A szem retináján pálcikák és csapok képet alkotnak, a lencse élesít. A fülben a csigója a hangot, az egyensúlyszerv a test helyzetét érzékeli. A testmozgató idegrendszer az izmokat, a vegetatív a belső szerveket irányítja; stresszben a szimpatikus, nyugalomban a paraszimpatikus rész dominál.</p><p>Az emlékezés több agyterület együttműködése. A stressz, az alváshiány és a drogok megváltoztatják a jelátvitelt és a döntéseket.</p><div class=\"callout\">A reflex gyors, mert útja receptor – gerincvelő – izom, nem jut el az agykéregig.</div>" },
        { id: "bio-koz-13-b", title: "Hormonok és immunitás", minutes: 22, html: "<p>A belső elválasztású mirigyek hormonokat termelnek, amelyek a vér útján jutnak el a célsejtekhez. Ott speciális receptorokhoz kötődnek, és megváltoztatják a sejt működését. A hormonhatás lassabb, de tartósabb, mint az idegi jel. Fontos mirigyek az agyalapi mirigy, a pajzsmirigy, a mellékvese, a hasnyálmirigy és az ivarmirigyek.</p><p>Az inzulin és a glukagon a vércukorszintet hangolják: előbbi csökkenti, utóbbi emeli. Inzulinhiány vagy inzulinrezisztencia cukorbetegséget okoz. A pajzsmirigyhormon az anyagcserét és a fejlődést szabályozza, az adrenalinszint stresszben nő. A hipotalamusz és az agyalapi mirigy több mirigy munkáját hangolja össze.</p><p>Az immunrendszer több rétegből áll. A bőr és a nyálkahártyák fizikai és kémiai gátat jelentenek, a mikrobiom pedig verseng a kórokozókkal. Ha egy kórokozó bejut, a természetes immunválasz gyors: a fehérvérsejtek bekebelezik, gyulladás és láz alakulhat ki. Az adaptív válasz lassú, de célzott: a B-lymphociták ellenanyagokat, a T-lymphociták sejtes választ adnak, és emléket őriznek.</p><p>Az oltás mesterséges aktív védettséget ad, a kész ellenanyag passzívat. Allergiában ártalmatlan anyag vált ki választ; ha sokan védettek, a kórokozó terjedése lelassul.</p><div class=\"callout\">Az adaptív immunválasz „emlékszik”, ezért második találkozáskor gyorsabb.</div>" },
      ],
      examTips: ["A kémiai szinapszisban a jelátvivő anyag kulcsszó.", "A védettség lehet természetes vagy mesterséges."],
      keyTerms: [
        { term: "idegsejt", def: "Az idegrendszer alapegysége, amely ingereket vesz fel és továbbít." },
        { term: "hormon", def: "A vér útján ható szabályozó anyag." },
        { term: "immunitás", def: "A szervezet képessége a kórokozók elleni védelemre." },
      ],
      flashcards: [
        { id: "bio-koz-k37", q: "Melyek az idegsejt részei?", a: "Sejttest, dendritek, axon és axonvégfácska." },
        { id: "bio-koz-k38", q: "Mi a szinapszis?", a: "Két idegsejt közötti jelátadó kapcsolat." },
        { id: "bio-koz-k39", q: "Mi az oltás lényege?", a: "Mesterséges aktív védettség létrehozása antigen hatására." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p25", type: "text", q: "Miért gyorsabb az idegi szabályozás, mint a hormonális?", answer: "Mert az idegi jel villámgyorsan terjed az axonokon, míg a hormonokat a vér szállítja.", explain: "A hormonhatás ezért lassabb, de tartósabb.", source: "2024 követelmény – 4.8" },
        { id: "bio-koz-p26", type: "text", q: "Mi történik inzulinhiányban?", answer: "A sejtek kevesebb glükózt vesznek fel, és a vércukorszint magas marad.", explain: "Ez cukorbetegséget okozhat.", source: "2024 követelmény – 4.8" },
      ]
    },
    "bio-szaporodas": {
      intro: "Az ember szaporodása ivaros. A megtermékenyítéstől a születésig több fejlődési szakasz zajlik le.",
      sections: [
        { id: "bio-koz-14-a", title: "Ivarszervek és ivarsejtek", minutes: 11, html: "<p>Az emberi nemet a kromoszómák és a nemi hormonok határozzák meg. Az elsődleges nemi jellegek az ivarszervek, a másodlagosak a pubertásban megjelenő sajátosságok, például a testszőrzet, a mellfejlődés és a hang mélyülése. A férfi herejében hímivarsejtek, a nő petefészkében petesejtek képződnek meiózissal, így mindkettő haploid.</p><p>A férfi ivarszervek közé tartozik a here, a mellékhere, az ondóvezető, a pénisz és a járulékos mirigyek. A here rendezői testeiben érnek a spermiumok, a mellékherében tárolódnak. A tesztoszteron a here méretét, a spermaképződést és a másodlagos nemi jellegeket befolyásolja.</p><p>A női ivarszervek a petefészek, a petevezeték, a méh, a méhnyak és a hüvely. A petefészek tüszőiben a petesejt érik, és ovulációkor szabadul ki. Az ösztrogén és a progeszteron szabályozza a ciklust és a méh nyálkahártyáját. A megtermékenyítés rendszerint a petevezetékben történik, ahol a hímivarsejt és a petesejt egyesüléséből zigóta jön létre.</p><div class=\"callout\">Az ivarsejtek haploidok, a zigóta diploid: a két génállomány egyesül, így a fajra jellemző kromoszómaszám visszaáll.</div>" },
        { id: "bio-koz-14-b", title: "A megtermékenyítéstől a születésig", minutes: 11, html: "<p>A zigóta barázdálódással több sejtre osztódik, és szedercsírává, majd hólyagcsírává alakul. A hólyagcsíra beágyazódik a méh felkészült nyálkahártyájába. A következő szakaszban az embrió fejlődik ki a szervek alapjaival; nyolc hét után magzatnak nevezzük. A magzatot magzatburkok és magzatvíz védik.</p><p>A méhlepény az anya és a magzat közötti anyagcsere-szerv. Rajta át jut oxigén, tápanyag, víz és ásványi anyag a magzathoz, és visszafelé szén-dioxid, karbamid és más hulladék. A két vérkeringés nem keveredik közvetlenül, de a gázok és a tápanyagok átjutnak. A méhlepény hormonokat is termel, amelyek fenntartják a terhességet.</p><p>A szüléskor a méh izmai összehúzódnak, a méhnyak tágul, és a magzat a hüvelyen át távozik. A szülést követően a méhlepény is leválik. A posztembrionális fejlődés a csecsemőkorban növekedéssel, tanulással, fogváltással és nemi érésig tartó változásokkal jár. Az öregedés során a szervek tartalékai csökkennek.</p><div class=\"callout\">A terhesgondozás, az ultrahang és a szűrővizsgálatok segítenek a fejlődés ellenőrzésében és a kockázatok korai felismerésében.</div>" },
      ],
      examTips: ["A magzat és az anya vére nem keveredik közvetlenül.", "A fejlődés szakaszait időrendben tanuld meg."],
      keyTerms: [
        { term: "megtermékenyítés", def: "A petesejt és a hímivarsejt egyesülése." },
        { term: "méhlepény", def: "Az anya és a magzat közötti anyagcsere-szerv." },
        { term: "posztembrionális fejlődés", def: "A születés utáni fejlődési szakasz." },
      ],
      flashcards: [
        { id: "bio-koz-k40", q: "Hol történik a megtermékenyítés?", a: "A petevezetékben." },
        { id: "bio-koz-k41", q: "Mi a hólyagcsíra?", a: "A zigóta korai fejlődési állapota, amely beágyazódik." },
        { id: "bio-koz-k42", q: "Mi a méhlepény feladata?", a: "Anyag- és gázcsere a magzat és az anya között." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p27", type: "text", q: "Miért fontos a terhesgondozás?", answer: "Mert lehetővé teszi a magzat és az anya egészségi állapotának ellenőrzését.", explain: "A korai felismeréssel sok rendellenesség kezelhető.", source: "2024 követelmény – 4.9" },
        { id: "bio-koz-p28", type: "text", q: "Mi a különbség a biológiai és a klinikai halál között?", answer: "A biológiai halál a sejtek visszafordíthatatlan pusztulása, a klinikai az agyműködés megszűnését jelenti.", explain: "A klinikai halál bizonyos ideig még visszafordítható lehet.", source: "2024 követelmény – 4.9" },
      ]
    },
    "bio-populacio-eletkozseg": {
      intro: "A populáció egy faj egyedeinek csoportja egy adott területen. Az életközösséget több populáció alkotja.",
      sections: [
        { id: "bio-koz-15-a", title: "A populáció jellemzői", minutes: 15, html: "<p>A populáció egy faj egyedeinek összessége egy adott területen, amely egymással szaporodni képes. Jellemző az egyedszám, a sűrűség, a térbeli eloszlás, a nemi arány és a koreloszlás. A korfákból megállapítható, hogy a populáció növekszik, stabil vagy csökken: a sok fiatal egyed növekedést, a sok idős egyed hanyatlást jelez.</p><p>Az egyedszámot a születések és halálozások, valamint a bevándorlás és kivándorlás változtatják. A környezeti tényezők közül a hőmérséklet, a víz, a fény, a táplálék és a versenytársak korlátozzák a növekedést. Minden fajnak van optimális tartománya és tűrőképessége; ennél kívül már nem él meg, vagy nem szaporodik.</p><p>Az élőhely minőségét biológiai jelekkel is mutathatjuk. A békák érzékenyek a víz szennyezésére, a zuzmók a levegőre, bizonyos gyomnövények pedig a talaj tápanyagtartalmára. A fenológiai jelek, például a virágzás ideje vagy a madarak vonulása, évszakos változásokat mutatnak. Az alkalmazkodás eredményeként a faj képes kihasználni az adott élőhely erőforrásait.</p><div class=\"callout\">A korfá nem az egyedek korát, hanem a populáció jövőbeli irányát mutatja.</div>" },
        { id: "bio-koz-15-b", title: "Életközösségek és kölcsönhatások", minutes: 15, html: "<p>A társulás, azaz az életközösség több populációból áll, amelyek egy adott élőhelyen együtt élnek. Minden fajnak megvan a maga ökológiai fülkéje: az erőforrásai, tevékenysége és kapcsolatai összessége. Hazánk jellemző élőhelyei az erdők, a rétek, a mocsarak, a szikesek és a hegyi tájak, és mindegyik sajátos alkalmazkodásokat kíván.</p><p>A kölcsönhatások többfélék. A verseny akkor alakul ki, ha két egyed vagy faj ugyanazt a korlátozott erőforrást használja. A ragadozás során az egyik faj zsákmányul ejti a másikat; a zsákmányt rejtő szín vagy figyelmeztető mintázat védi. A parazitizmusban a parazita a gazdán vagy a gazdában él, és annak kárára táplálkozik, de rendszerint nem öli meg.</p><p>A kölcsönös előny, a mutualizmus mindkét fajnak hasznot hoz: ilyen a virágok beporzása, a gombák és fák együttélése, vagy a zuzmó. Előfordul olyan kapcsolat is, amely csak az egyik fajnak kedvez, a másiknak nem árt. Az ökológiai mutatófajok jelenléte konkrét környezeti feltételeket jelez. Az őshonos fajokat a tájidegenek, például az invazív növények és állatok kiszoríthatják, ami csökkenti a biodiverzitást.</p><div class=\"callout\">A kölcsönhatások jeleit mindig mindkét faj szempontjából érdemes megvizsgálni.</div>" },
      ],
      examTips: ["A korfák alapján gyorsan megmondhatod a populáció trendjét.", "A kölcsönhatásoknál mindig jelöld, kinek van előnye."],
      keyTerms: [
        { term: "populáció", def: "Egy faj egyedeinek összessége egy adott területen." },
        { term: "tűrőképesség", def: "A környezeti tényezők azon tartománya, amelyben egy faj még életben marad." },
        { term: "verseny", def: "Két faj vagy egyed közötti küzdelem ugyanazért az erőforrásért." },
      ],
      flashcards: [
        { id: "bio-koz-k43", q: "Mit mutat a koreloszlás?", a: "A populáció korcsoportjainak arányát." },
        { id: "bio-koz-k44", q: "Mi a ragadozás?", a: "Az egyik faj a másikat zsákmányul ejti." },
        { id: "bio-koz-k45", q: "Mi az ökológiai mutató?", a: "Olyan faj, amely jelenléte bizonyos környezeti feltételeket jelez." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p29", type: "text", q: "Milyen korfák mellett csökkenhet egy populáció?", answer: "Ha kevés a fiatal és sok az idős egyed.", explain: "Ilyenkor a pótlás nem éri el a természetes elhalálozást.", source: "2024 követelmény – 5.1" },
        { id: "bio-koz-p30", type: "text", q: "Mi a parazitizmus?", answer: "Az egyik élőlény a másikon él, és annak kárára táplálkozik.", explain: "A parazita általában nem öli meg gazdáját közvetlenül.", source: "2024 követelmény – 5.2" },
      ]
    },
    "bio-okoszisztema-kornyezet": {
      intro: "Az ökoszisztéma az élőlények és életük környezete. Az anyag kering benne, az energia pedig egy irányban halad.",
      sections: [
        { id: "bio-koz-16-a", title: "Az ökoszisztéma és az anyagforgalom", minutes: 18, html: "<p>Az ökoszisztéma nem szerveződési szint, hanem modell: az élőlények és élettelen környezetük kapcsolatrendszere. Egy erdő, egy tó vagy egy akvárium egyaránt vizsgálható így. Összetevői az élettelen anyagok, a termelők, a fogyasztók és a lebontók; nyílt rendszerként energiát kap és anyagot cserél.</p><figure class=\"theory-figure\"><img src=\"assets/img/5.4_Okoszisztema_p02_1.jpg\" alt=\"Az ökoszisztéma összetevői\" /><figcaption>Az ökoszisztéma összetevői és kapcsolatai. Forrás: bioszfera.hu – Ökoszisztéma.</figcaption></figure><p>A termelők szervetlen anyagokból, többnyire fotoszintézissel építenek szerves anyagot. A fogyasztók más élőlényeket esznek, a lebontók pedig az elhalt szerves anyagot ásványi anyagokká bontják. Így a szén, a nitrogén és más elemek visszakerülnek a talajba, a vízbe és a levegőbe.</p><p>A tápláléklánc egyszerű fogyasztási sor, a táplálékhálózat több ilyen lánc összekapcsolódása. A hálózat stabilabb, mert egy faj kiesését más kapcsolatok kompenzálhatják. A fotoszintézis szén-dioxidot köt meg és oxigént ad, a légzés és a lebontás oxigént használ és szén-dioxidt ad vissza.</p><p>Az energia nem kering: a Napból érkezik, a termelőkhöz kötődik, majd szintről szintre haladva egy része hővé alakul. Ezért a csúcsragadozókig már csak kevés energia jut, és a biomassza is csökken.</p><div class=\"callout\">Anyag: körforgás. Energia: egyirányú áramlás hőveszteséggel.</div>" },
        { id: "bio-koz-16-b", title: "Környezeti ártalmak és fenntarthatóság", minutes: 17, html: "<p>A levegőszennyezés forrása a közlekedés, az ipar és a fűtés. A kén- és nitrogén-oxidok savas esőt okoznak, a szén-dioxid pedig fokozza az üveghatást. A por és a füst légúti betegségeket válthat ki.</p><figure class=\"theory-figure\"><img src=\"assets/img/5.4_Okoszisztema_p06_1.jpg\" alt=\"Táplálékláncok és környezeti hatások\" /><figcaption>Táplálékláncok és környezeti hatások az ökoszisztémában. Forrás: bioszfera.hu – Ökoszisztéma.</figcaption></figure><p>A vizeket szennyvíz, műtrágya, olaj és műanyag veszélyezteti. A túl sok tápanyag eutrofizálódást okoz: az algák elszaporodnak, lebontásuk pedig kivonja az oxigént. A természetes öntisztulás csak kisebb terhelést bír el. A talaj humusza tárolja a vizet és a tápanyagokat; növénytakaró nélkül az erózió elhordja a termékeny réteget.</p><p>A peszticidek hasznos élőlényeket is pusztíthatnak, és a táplálékláncban felhalmozódhatnak. A biodiverzitást az élőhelyvesztés, a szennyezés, a túlhasználat és a tájidegen fajok csökkentik. Nemzeti parkjaink, például a Hortobágy, a Fertő–Hanság és a Duna–Ipoly, fontos élőhelyeket őriznek.</p><p>A megújuló energia, például a nap- és szélenergia nem merül ki, szemben a szénnel és az olajjal. A hulladékot szelektív gyűjtéssel és újrahasznosítással lehet csökkenteni. A fenntarthatóság a jövő generációi lehetőségeinek megőrzése; ezt az ökológiai lábnyom nagysága is mutatja.</p><div class=\"callout\">A környezet védelme egyszerre jelent levegő-, víz-, talaj- és élőhelyvédelmet.</div>" },
      ],
      examTips: ["A tápláléklánc mindig a termelővel kezdődik.", "A savas esőt a kén- és nitrogén-oxidok okozzák."],
      keyTerms: [
        { term: "ökoszisztéma", def: "Az élőlények és a környezetük együttese." },
        { term: "tápláléklánc", def: "A fogyasztási kapcsolatok sorozata a termelőtől a legfelső fogyasztóig." },
        { term: "fenntarthatóság", def: "Olyan gazdálkodás, amely nem károsítja a jövő generációk erőforrásait." },
      ],
      flashcards: [
        { id: "bio-koz-k46", q: "Mi a termelő szerepe?", a: "Szerves anyagot épít fel szervetlen anyagokból." },
        { id: "bio-koz-k47", q: "Miért csökken az energia a táplálékláncban?", a: "Mert minden átalakuláskor hőveszteség történik." },
        { id: "bio-koz-k48", q: "Mit jelent az ökológiai lábnyom?", a: "Az ember által igénybe vett erőforrások mértékét." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p31", type: "text", q: "Mi történik a lebontók nélkül?", answer: "A szerves anyag felhalmozódna, és az anyagforgalom lelassulna.", explain: "A lebontók visszajuttatják az ásványi anyagokat a talajba.", source: "2024 követelmény – 5.4" },
        { id: "bio-koz-p32", type: "text", q: "Mi okozza a talajeróziót?", answer: "A szél és a víz elhordja a termékeny felső réteget, különösen ha nincs növénytakaró.", explain: "Ez csökkenti a talaj termékenységét.", source: "2024 követelmény – 5.5" },
      ]
    },
    "bio-genetika": {
      intro: "A genetikai információ a DNS-ben tárolódik. A gének fehérjékben jelennek meg, és szabályozzák a tulajdonságokat.",
      sections: [
        { id: "bio-koz-17-a", title: "A DNS és a géninformáció", minutes: 20, html: "<p>A nukleotid foszfátból, cukorból és nitrogénbázisból áll. A DNS két antiparallel szálból álló csavar, amelyen az adenin timinnel, a guanin citozinnal párosodik. A komplementaritás lehetővé teszi, hogy a génanyag másoláskor mindkét szál mintaként szolgáljon. A bázisok sorrendje hordozza a genetikai információt.</p><p>A gén a DNS egy olyan szakasza, amely egy adott fehérje vagy RNS felépítésére vonatkozó utasítást tartalmaz. A géninformáció először RNS-re másolódik át a sejtmagban; ez az átírás. Az RNS a riboszómához megy, ahol a transzláció során aminosavakból fehérje épül. A gén így határozza meg a tulajdonságot, például egy enzim felépítését.</p><p>A mutáció a génanyag tartós megváltozása. Lehet pontmutáció, betoldás vagy törlődés; hatása lehet semleges, káros vagy ritkán előnyös. Mutációt okozhat az UV-sugárzás, a radioaktív sugárzás, bizonyos vegyi anyagok, de spontán is keletkezhet. A testi sejtek mutációja nem öröklődik, az ivarsejteké viszont átkerülhet az utódokba.</p><p>A haploid sejtek egy, a diploid sejtek két kromoszómakészlettel rendelkeznek. Az ember testi sejtjei diploidok, az ivarsejtek haploidok. A DNS tehát stabilan őrzi, ugyanakkor kis változásokkal új változatokat is létrehoz.</p><div class=\"callout\">A bázispárok mindig A–T és G–C; a másolás és az átírás is ezt az elvet használja.</div>" },
        { id: "bio-koz-17-b", title: "Mendel törvényei és a tulajdonságok", minutes: 20, html: "<p>Az allél a gén egyik változata. A homozigóta egyed két azonos, a heterozigóta két különböző allélt hordoz. A genotípus a génállomány, a fenotípus a megfigyelhető tulajdonság. Ha a domináns allél jelen van, a recesszív tulajdonság nem jelenik meg, csak akkor, ha mindkét allél recesszív.</p><p>Mendel első törvénye szerint két tiszta vonal keresztezéséből az első utódnemzedék egységesen a domináns tulajdonságot mutatja. A második törvény, a szétválás törvénye szerint a heterozigóta utódok ivarsejtjeiben az allélok különválnak. Egy Aa × Aa keresztezésben a genotípusok aránya 1 AA : 2 Aa : 1 aa, a fenotípusoké 3 domináns : 1 recesszív.</p><p>Mendel borsónövényeket vizsgált: a virágszín, a magalak és a magasság jól követhető volt. Több génpár együttes vizsgálatakor a független öröklődés is megfigyelhető, ha a gének külön kromoszómákon vannak.</p><p>Sok tulajdonság nem egyetlen génhez kötődik. A mennyiségi öröklődésben több gén együtt hat, például az emberi magasságra vagy a bőrszínre. A környezet, így a táplálkozás, a fény és a hőmérséklet szintén befolyásolja a fenotípust. A rekombináció és a mutáció új génkombinációkat hoz létre, amelyek a populáció sokféleségét növelik.</p><div class=\"callout\">A fenotípus nem mindig árulja el a genotípust: egy AA és egy Aa egyed hasonló lehet.</div>" },
      ],
      examTips: ["A bázispárokat mindig komplementer módon írd le.", "A genotípus és fenotípus fogalmát ne keverd össze."],
      keyTerms: [
        { term: "gén", def: "A DNS azon szakasza, amely egy adott öröklődő tulajdonság információját hordozza." },
        { term: "mutáció", def: "A genetikai anyag tartós megváltozása." },
        { term: "fenotípus", def: "A megfigyelhető tulajdonságok összessége." },
      ],
      flashcards: [
        { id: "bio-koz-k49", q: "Mely bázisok párosodnak a DNS-ben?", a: "A-T és G-C." },
        { id: "bio-koz-k50", q: "Mi a gén?", a: "A DNS egy szakasza, amely egy fehérje információját hordozza." },
        { id: "bio-koz-k51", q: "Mi a heterozigóta?", a: "Két különböző allélt hordozó egyed." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p33", type: "text", q: "Milyen allélpárok lehetségesek egy Aa egyed utódaiban, ha önmagával kereszteződik?", answer: "AA, Aa és aa.", explain: "A leggyakoribb arány 1 AA : 2 Aa : 1 aa.", source: "2024 követelmény – 6.2" },
        { id: "bio-koz-p34", type: "text", q: "Mi a mutagén hatás?", answer: "Olyan környezeti hatás, amely növeli a mutációk gyakoriságát.", explain: "Például az UV-sugárzás vagy bizonyos vegyi anyagok.", source: "2024 követelmény – 6.1" },
      ]
    },
    "bio-evolucio": {
      intro: "Az evolúció az élő világ változása az időben. A természetes kiválogatódás révén a környezethez jobban illő egyedek maradnak életben.",
      sections: [
        { id: "bio-koz-18-a", title: "Darwin és a természetes kiválogatódás", minutes: 15, html: "<p>Az evolúció az élő világ történeti változása: a fajok öröklődő jellegei nemzedékről nemzedékre módosulnak. Darwin szerint több egyed születik, mint amennyi életben maradhat, mert az erőforrások végesek. Az egyedek nem egyformák, és ez befolyásolja a túlélésüket.</p><figure class=\"theory-figure\"><img src=\"assets/img/6.3_Evolucio_p03_1.jpg\" alt=\"Az evolúció és a fajok sokfélesége\" /><figcaption>Az evolúció és a fajok változatossága. Forrás: bioszfera.hu – Evolúció.</figcaption></figure><p>A létért való küzdelemben a környezethez jobban illő, rátermettebb egyedek több utódot hagynak, így előnyös tulajdonságaik gyakoribbá válnak. Ez a természetes kiválogatódás. A változás nem egyetlen egyeden, hanem a populáción belüli arányokon történik.</p><p>A változatosságot a mutáció és a rekombináció hozza létre. A szelekció nem tudatos: a környezet válogat. Példa a galápagosi pintyek eltérő csőre és a nyírfaaraszoló sötét alakjának elterjedése az ipari szennyezés után. Az alkalmazkodás néhány évtized alatt is mérhető.</p><p>Ha egy populáció tartósan elkülönül, és más környezetben más tulajdonságok előnyösek, új faj alakulhat ki. Ez a fajképződés.</p><div class=\"callout\">A rátermettség a túlélés és az utódnemzés sikerét jelenti, nem pusztán a testi erőt.</div>" },
        { id: "bio-koz-18-b", title: "Bizonyítékok, biotechnológia és bioetika", minutes: 15, html: "<p>Az evolúció bizonyítékai több forrásból származnak. A kövületek és lenyomatok a régebbi élővilágot mutatják, az átmeneti alakok a fajok egymásba való átmenetét. Az összehasonlító anatómia hasonló felépítésű szerveket, az embriológia hasonló korai fejlődést, a biogeográfia az izolált területek endemikus fajait vizsgálja.</p><p>A DNS- és fehérjehasonlóság szintén rokonságot jelez: minél nagyobb a hasonlóság, annál közelebbi a közös ős. A bioszféra fejlődése a kémiai evolúcióval kezdődött, majd az első sejtek, a fotoszintézis és a többsejtűség következett. Az emberi nagyrasszok is alkalmazkodás eredményei, de mind az emberi fajba tartoznak.</p><p>A biotechnológia élőlények anyagait és génjeit használja. Géntechnológiával állítanak elő inzulint, ellenálló növényeket és tápértékükben dúsított fajtákat. A klónozás genetikailag azonos utódokat eredményez, a génterápia hibás gének pótlását kísérli meg.</p><p>A bioetika a célokat, a módszereket és a következményeket vizsgálja. Fontos az emberi méltóság, az élet tisztelete, a beteg beleegyezése, a fogyatékossággal élők jogai és a környezeti kockázat.</p><div class=\"callout\">A géntechnológia eredményeit mindig társadalmi és erkölcsi szempontokkal együtt kell mérlegelni.</div>" },
      ],
      examTips: ["Az evolúció nem egyedre, hanem populációra vonatkozik.", "A hasonlóság nem mindig jelent közös eredetet."],
      keyTerms: [
        { term: "evolúció", def: "Az élő világ fokozatos változása az időben." },
        { term: "természetes kiválogatódás", def: "A környezethez jobban alkalmazkodó egyedek nagyobb utódszáma." },
        { term: "bioetika", def: "Az élettel és az orvosi, biotechnológiai beavatkozásokkal kapcsolatos erkölcsi kérdések." },
      ],
      flashcards: [
        { id: "bio-koz-k52", q: "Mi a rátermettség?", a: "Az egyed képessége túlélni és utódot létrehozni." },
        { id: "bio-koz-k53", q: "Milyen bizonyítékok vannak az evolúcióra?", a: "Kövületek, összehasonlító anatómia, embriológia, biogeográfia." },
        { id: "bio-koz-k54", q: "Mit jelent a GMO?", a: "Genetikailag módosított organizmust." },
      ],
      experiments: [],
      practice: [
        { id: "bio-koz-p35", type: "text", q: "Miért terjedhet el egy előnyös tulajdonság?", answer: "Mert az azt hordozó egyedek több utódot hagynak.", explain: "Ez a természetes kiválogatódás lényege.", source: "2024 követelmény – 6.3" },
        { id: "bio-koz-p36", type: "text", q: "Miért kell bioetikai szempontokat mérlegelni?", answer: "Mert a biotechnológiai beavatkozások társadalmi és erkölcsi következményekkel járnak.", explain: "Például a génterápia vagy a klónozás nem minden szempontból egyértelmű.", source: "2024 követelmény – 6.3" },
      ]
    }
  },
  sources: [
    { id: "src-bio-k-pdf", title: "Biológia részletes érettségi vizsgakövetelmények (2024)", path: "helyi forrás (2.0: nem mellékelt)", group: "Követelmény", topic: "", mb: 1.1 },
    { id: "src-bio-k-txt", title: "Biológia követelmények szöveges változata (2024)", path: "helyi forrás (2.0: nem mellékelt)", group: "Követelmény", topic: "", mb: 0.18 },
    { id: "src-bio-k-bovitsek", title: "Bovitsek – Biologia (2026. január)", path: "helyi forrás (2.0: nem mellékelt)", group: "Tankönyv", topic: "Biológia", mb: 0.07 },
    { id: "src-bio-k-web-bioszfera-index", title: "Bioszféra – biológia tananyagok (letöltött weboldal)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "", mb: 2.84 },
    { id: "src-bio-k-web-bioszfera-01", title: "1.1 A biológia tudománya – jegyzet (bioszfera.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "bio-bevezetes-modszerek", mb: 4.78 },
    { id: "src-bio-k-web-bioszfera-02", title: "2.2 Az anyagcsere folyamatai – jegyzet (bioszfera.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "bio-anyagcsere", mb: 8.21 },
    { id: "src-bio-k-web-bioszfera-54", title: "5.4 Ökoszisztéma – jegyzet (bioszfera.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "bio-okoszisztema-kornyezet", mb: 14.11 },
    { id: "src-bio-k-web-bioszfera-63evo", title: "6.3 Evolúció – jegyzet (bioszfera.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "bio-evolucio", mb: 10.86 },
    { id: "src-bio-k-web-e30-index", title: "Érettségi harmincévesen – biológia jegyzetek (letöltött weboldal)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – erettsegi30", topic: "", mb: 0.19 },
    { id: "src-bio-k-web-e30-popgen", title: "Populációgenetika (erettsegi30.wordpress.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – erettsegi30", topic: "bio-evolucio", mb: 1.68 },
    { id: "src-bio-k-web-e30-evo", title: "A bioszféra evolúciója (erettsegi30.wordpress.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – erettsegi30", topic: "bio-evolucio", mb: 1.28 },
    { id: "src-bio-k-web-e30-felletes", title: "Felépítés és lebontás (erettsegi30.wordpress.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – erettsegi30", topic: "bio-anyagcsere", mb: 3.09 },
    { id: "src-bio-k-web-kepek", title: "Letöltött webes ábrák jegyzéke (forrás, oldal, képfájl)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – ábrák", topic: "", mb: 0.02 },
  ],
  exams: [
    { id: "bio-kozep-2013-tavasz", year: 2013, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2013tavasz_kozep/k_bio_13maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2013tavasz_kozep/k_bio_13maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2013-osz", year: 2013, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2013osz_kozep/k_bio_13okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2013osz_kozep/k_bio_13okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2014-tavasz", year: 2014, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2014tavasz_kozep/k_bio_14maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2014tavasz_kozep/k_bio_14maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2014-osz", year: 2014, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2014osz_kozep/k_bio_14okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2014osz_kozep/k_bio_14okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2015-tavasz", year: 2015, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2015tavasz_kozep/k_bio_15maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2015tavasz_kozep/k_bio_15maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2015-osz", year: 2015, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2015osz_kozep/k_bio_15okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2015osz_kozep/k_bio_15okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2016-tavasz", year: 2016, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2016tavasz_kozep/k_bio_16maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2016tavasz_kozep/k_bio_16maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2016-osz", year: 2016, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2016osz_kozep/k_bio_16okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2016osz_kozep/k_bio_16okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2017-tavasz", year: 2017, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2017tavasz_kozep/k_bio_17maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2017tavasz_kozep/k_bio_17maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2017-osz", year: 2017, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2017osz_kozep/k_bio_17okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2017osz_kozep/k_bio_17okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2018-tavasz", year: 2018, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2018tavasz_kozep/k_bio_18maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2018tavasz_kozep/k_bio_18maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2018-osz", year: 2018, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2018osz_kozep/k_bio_18okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2018osz_kozep/k_bio_18okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2019-tavasz", year: 2019, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2019tavasz_kozep/k_bio_19maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2019tavasz_kozep/k_bio_19maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2019-osz", year: 2019, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2019osz_kozep/k_bio_19okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2019osz_kozep/k_bio_19okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2020-tavasz", year: 2020, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2020tavasz_kozep/k_bio_20maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2020tavasz_kozep/k_bio_20maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2020-osz", year: 2020, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2020osz_kozep/k_bio_20okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2020osz_kozep/k_bio_20okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2021-tavasz", year: 2021, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2021tavasz_kozep/k_bio_21maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2021tavasz_kozep/k_bio_21maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2021-osz", year: 2021, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2021osz_kozep/k_bio_21okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2021osz_kozep/k_bio_21okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2022-tavasz", year: 2022, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2022tavasz_kozep/k_bio_22maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2022tavasz_kozep/k_bio_22maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2022-osz", year: 2022, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2022osz_kozep/k_bio_22okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2022osz_kozep/k_bio_22okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2023-tavasz", year: 2023, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2023tavasz_kozep/k_bio_23maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2023tavasz_kozep/k_bio_23maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2023-osz", year: 2023, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2023osz_kozep/k_bio_23okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2023osz_kozep/k_bio_23okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2024-tavasz", year: 2024, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2024tavasz_kozep/k_bio_24maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2024tavasz_kozep/k_bio_24maj_ut.pdf", paperMb: 1.92, solutionMb: 0.53, sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2024-osz", year: 2024, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2024osz_kozep/k_bio_24okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2024osz_kozep/k_bio_24okt_ut.pdf", paperMb: 1.75, solutionMb: 0.19, sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2025-tavasz", year: 2025, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2025tavasz_kozep/k_bio_25maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2025tavasz_kozep/k_bio_25maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2025-osz", year: 2025, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2025osz_kozep/k_bio_25okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2025osz_kozep/k_bio_25okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2026-tavasz", year: 2026, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2026tavasz_kozep/k_bio_26maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2026tavasz_kozep/k_bio_26maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-kozep-2026-osz", year: 2026, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2026osz_kozep/k_bio_26okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2026osz_kozep/k_bio_26okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
  ],
  oral: {
    enabled: true,
    topics: [
      { title: "Bevezetés a biológiába és vizsgálati módszerek", summary: "Az 1. főtémakör középszintű követelményei.", points: ["Tudományos megismerés és szerveződési szintek", "Kísérlet, változók, kontroll", "Mérés és egyszerű vizsgálati módszerek"], source: "2024 követelmény – szóbeli témakör" },
      { title: "Egyed alatti szerveződési szint", summary: "A 2. főtémakör középszintű követelményei.", points: ["Biogén elemek és szerves alkotóelemek", "Anyagcsere és fotoszintézis", "Sejtalkotók és sejtosztódás"], source: "2024 követelmény – szóbeli témakör" },
      { title: "Az egyed szerveződési szintje", summary: "A 3. főtémakör középszintű követelményei.", points: ["Vírusok, prionok, baktériumok", "Egysejtű és többsejtű eukarióták", "Szövetek, szervek, szervrendszerek"], source: "2024 követelmény – szóbeli témakör" },
      { title: "Az emberi szervezet", summary: "A 4. főtémakör középszintű követelményei.", points: ["Homeosztázis, bőr, mozgás", "Táplálkozás, légzés, keringés, kiválasztás", "Idegrendszer, hormonok, immunitás, szaporodás"], source: "2024 követelmény – szóbeli témakör" },
      { title: "Egyed feletti szerveződési szintek", summary: "Az 5. főtémakör középszintű követelményei.", points: ["Populáció és életközösség", "Ökoszisztéma és anyagforgalom", "Környezetvédelem, fenntarthatóság"], source: "2024 követelmény – szóbeli témakör" },
      { title: "Öröklődés, változékonyság, evolúció", summary: "A 6. főtémakör középszintű követelményei.", points: ["DNS, gén, mutáció", "Mendeli öröklődés", "Evolúció, biotechnológia, bioetika"], source: "2024 követelmény – szóbeli témakör" },
    ]
  }
};
