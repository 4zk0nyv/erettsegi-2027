/* A 2024-es emelt szintű érettségi követelményrendszer gerince.
   A "!"-lel kezdődő pontok emelt szinten többletet jelentenek. */
window.KEMIA_AREAS = [
  { id: "altalanos",  title: "Általános kémia",  short: "Általános",  color: "#0ea5a4", icon: "⚛" },
  { id: "szervetlen", title: "Szervetlen kémia", short: "Szervetlen", color: "#f59e0b", icon: "🧪" },
  { id: "szerves",    title: "Szerves kémia",    short: "Szerves",    color: "#8b5cf6", icon: "⬡" },
  { id: "szamitas",   title: "Kémiai számítások",short: "Számítások", color: "#ef4444", icon: "∑" }
];

window.KEMIA_TOPICS = [
  {
    id: "atomszerkezet", area: "altalanos", title: "Atomszerkezet", weight: 9, minutes: 120,
    summary: "Az atom felépítése, izotópok, relatív atomtömeg, elektronszerkezet és a periódusos rendszer összefüggései. Emelt szinten a legfontosabb: elektronszerkezetből levezetni a helyet, a párosítatlan elektronokat és az ionizációs energia trendjét.",
    req: [
      "atom alkotórészei, proton, neutron, elektron, rendszám, tömegszám",
      "izotóp fogalma, radioaktív izotópok és alkalmazásaik",
      "!a relatív atomtömeg és az izotópok arányának kapcsolata, számítása",
      "elektronhéj, alhéj, atompálya (s, p, d, f), Pauli-elv, Hund-szabály",
      "!az első négy periódus atomjainak elektronszerkezete, párosítatlan elektronok",
      "periódusos rendszer, periódus, főcsoport, mellékcsoport, s-p-d-f mező",
      "vegyértékelektronok, atomtörzs, nemesgázszerkezet",
      "atom- és ionsugár, ionizációs energia, elektronaffinitás, elektronegativitás",
      "!az atomok és ionjaik méretének összehasonlítása, izoelektronos ionok",
      "Hevesy György, a Curie házaspár és Berzelius munkássága"
    ],
    questions: [
      "Miért 35,5 a klór relatív atomtömege, ha nincs 35,5 tömegszámú izotópja?",
      "Hogyan következik a periódusos rendszerbeli helyből a vegyértékelektron-szerkezet?",
      "Miért nagyobb a Na első ionizációs energiája, mint a K-é, és miért kisebb, mint az Ar-é?"
    ],
    hasContent: true
  },
  {
    id: "kemiai-kotesek", area: "altalanos", title: "Kémiai kötések", weight: 8, minutes: 110,
    summary: "Első- és másodrendű kötések, kristályrácsok és a szerkezet–tulajdonság kapcsolat. A vizsgán leggyakrabban anyagok csoportosítása, olvadás- és forráspont magyarázata, valamint vezetőképesség értelmezése kell.",
    req: [
      "ionkötés, kovalens kötés, fémes kötés kialakulása",
      "ionvegyületek tapasztalati képletének megszerkesztése",
      "kötéspolaritás, elektronegativitás, dipólus",
      "diszperziós és dipólus–dipólus kölcsönhatás, hidrogénkötés",
      "!a másodrendű kötések erősségének összehasonlítása",
      "kristályrácsok: ion-, atom-, fém- és molekularács",
      "!elemi cella, koordinációs szám, rácsenergia",
      "olvadás- és forráspont, vezetőképesség, oldhatóság magyarázata szerkezettel",
      "gyémánt, grafit, SiO2 és a fémek tulajdonságai"
    ],
    questions: [
      "Miért vezet a grafit, de a gyémánt nem?",
      "Miért magasabb a víz forráspontja, mint a H2S-é?",
      "Hogyan dönthető el egy vegyület képletéből a rácstípusa?"
    ],
    hasContent: true
  },
  {
    id: "molekulak", area: "altalanos", title: "Molekulák, összetett ionok", weight: 6, minutes: 80,
    summary: "σ- és π-kötés, delokalizált elektronok, VSEPR-téralkat és polaritás, valamint komplex ionok. Az emelt feladatokban gyakran kell alakot, kötésszöget és polaritást indokolni.",
    req: [
      "kötő és nemkötő elektronpár, egyszeres és többszörös kötés",
      "!σ- és π-kötés szimmetriája, π-kötés feltétele, kötéshossz, kötési energia",
      "VSEPR: ligandumszám és nemkötő párok → téralkat, kötésszög",
      "molekula polaritása: téralkat és kötéspolaritás együtt",
      "összetett ionok szerkezete, delokalizált elektronok (NO3−, CO3^2−, SO4^2−)",
      "!komplex ionok: központi ion, ligandum, töltés; [Cu(H2O)4]2+ és [Cu(NH3)4]2+",
      "a benzol és a grafit delokalizált elektronrendszere"
    ],
    questions: [
      "Miért apoláris a CO2, de poláris a H2O?",
      "Milyen téralkatú a SO2, és mekkora a kötésszöge?",
      "Miért savas a szénsav, ha a CO2 apoláris?"
    ]
  },
  {
    id: "anyagi-halmazok", area: "altalanos", title: "Anyagi halmazok", weight: 6, minutes: 90,
    summary: "Halmazállapotok, állapotjelzők, kristályrácsok, elegyek és kolloidok. Emelt szinten a felületi feszültség, viszkozitás, ozmózis és a szol–gél átalakulás is előkerül.",
    req: [
      "anyagi rendszerek csoportosítása: elem, vegyület, keverék, fázis",
      "állapotjelzők és SI-mértékegységek, Avogadro törvénye",
      "halmazállapot-változások és energiaviszonyaik",
      "kristályos és amorf állapot, rácstípusok",
      "!felületi feszültség, viszkozitás, diffúzió",
      "elegyek: oldat, kolloid, szuszpenzió; köd, füst, hab, emulzió",
      "!kolloidok szerkezete, adszorpció, ozmózis, szol–gél átalakulás"
    ],
    questions: [
      "Miért kisebb a jég sűrűsége a vízénél?",
      "Miben különbözik a szol a géltől?",
      "Hogyan magyarázza a részecskeméret a kolloidok viselkedését?"
    ]
  },
  {
    id: "kemiai-valtozasok", area: "altalanos", title: "Kémiai átalakulások", weight: 7, minutes: 100,
    summary: "Reakciótípusok, redoxi folyamatok, a reakciók energiája, sebessége és egyensúlya. Ez a témakör köti össze az elméletet a számításokkal.",
    req: [
      "reakciótípusok: egyesülés, bomlás, cserebomlás, helyettesítés, neutralizáció, csapadékképzés",
      "redoxireakciók: oxidáció, redukció, oxidálószer, redukálószer",
      "!redoxi egyenletrendezés ionos alakban, töltésmérleg",
      "exoterm és endoterm reakció, aktiválási energia, katalizátor",
      "reakciósebesség és befolyásoló tényezői",
      "dinamikus egyensúly, Le Chatelier-elv",
      "!kapcsolat a termokémiával és az elektrokémiával"
    ],
    questions: [
      "Hogyan rendezünk redoxi egyenletet ionos alakban?",
      "Miért növeli a katalizátor a sebességet, de nem az egyensúlyi hozamot?",
      "Hogyan tolja el az egyensúlyt a nyomás változása?"
    ]
  },
  {
    id: "hidrogen", area: "szervetlen", title: "Hidrogén", weight: 4, minutes: 60,
    summary: "A hidrogén izotópjai, előállítása, reakciói és a hidrogénkötés jelentősége. Emelt szinten a fém–sav reakciók és a vízbontás számításai gyakoriak.",
    req: [
      "a hidrogén előfordulása, izotópjai (1H, 2H, 3H), tulajdonságai",
      "előállítás: víz elektrolízise, fém + sav, ipari eljárások",
      "reakciók oxigénnel, halogénekkel, nitrogénnel, fémekkel",
      "!hidrogén mint energiahordozó, üzemanyagcella",
      "a hidrogénkötés és a víz rendkívüli tulajdonságai",
      "reakcióegyenletek és sztöchiometriai számítások"
    ],
    questions: [
      "Miért más a nehézvíz sűrűsége, mint a közönséges vízé?",
      "Hogyan állítunk elő hidrogént laboratóriumban?",
      "Miért tekinthető a hidrogén tiszta energiahordozónak?"
    ]
  },
  {
    id: "nemesgazok", area: "szervetlen", title: "Nemesgázok", weight: 2, minutes: 35,
    summary: "A nemesgázok inert jellege, szerkezeti oka és felhasználása. Kevés pontot ér, de a periódusos rendszer trendjeihez kapcsolódik.",
    req: [
      "a nemesgázok helye a periódusos rendszerben, elektronszerkezetük",
      "az inert jelleg magyarázata",
      "atomméret és ionizációs energia trendje a csoportban",
      "felhasználás: világítás, hegesztés, lézer, hűtés",
      "!a hélium szuperfolyékony állapota, argon védőgáz"
    ],
    questions: [
      "Miért nem reakcióképesek a nemesgázok?",
      "Miért nő az ionizációs energia a nemesgázok felé haladva?"
    ]
  },
  {
    id: "halogenelemek", area: "szervetlen", title: "Halogénelemek és vegyületeik", weight: 5, minutes: 80,
    summary: "A halogének tulajdonságai, a klór és vegyületei, a hidrogén-halogenidek és oxosavak. A vízfertőtlenítés és a halogénkémia környezeti vonatkozásai is fontosak.",
    req: [
      "F2, Cl2, Br2, I2 tulajdonságai, színe, halmazállapota",
      "reakciók hidrogénnel, fémekkel, vízzel, lúgokkal",
      "hidrogén-halogenidek, sósav, sók, halogénionok kimutatása",
      "oxosavak: HOCl, HClO3, HClO4, oxidáló hatás",
      "!a klór ipari és környezeti szerepe, freonok, dioxinok",
      "klórvíz, fertőtlenítés, reakcióegyenletek"
    ],
    questions: [
      "Miért erősebb oxidálószer a F2, mint a Cl2?",
      "Mi történik, ha klórt lúgoldatba vezetünk?",
      "Hogyan különböztetjük meg a klorid-, bromid- és jodidiont?"
    ]
  },
  {
    id: "oxigencsoport", area: "szervetlen", title: "Az oxigéncsoport elemei", weight: 8, minutes: 110,
    summary: "Oxigén, ózon, hidrogén-peroxid, kén és vegyületei, kénsavgyártás. Az egyik legfontosabb szervetlen témakör, sok reakcióegyenlettel.",
    req: [
      "oxigén tulajdonságai, előállítása, égés, oxidok",
      "ózon szerkezete, keletkezése, ózonréteg",
      "hidrogén-peroxid: oxidáló és redukáló hatás, bomlása",
      "kén allotróp módosulatai, H2S, SO2, SO3",
      "kénsav: gyártás, tulajdonságok, hígítás, környezeti hatás",
      "szulfátok, szulfitok, kimutatás"
    ],
    questions: [
      "Miért veszélyes a kénsavat fordított sorrendben hígítani?",
      "Hogyan viselkedik a H2O2 oxidálószerként és redukálószerként?",
      "Mi a kénsavgyártás lényege?"
    ]
  },
  {
    id: "nitrogen-csoport", area: "szervetlen", title: "A nitrogéncsoport elemei", weight: 6, minutes: 90,
    summary: "Nitrogén, ammónia, salétromsav, műtrágyák, foszfor és vegyületei. A nitrogénkörforgás és a környezeti hatások is gyakoriak.",
    req: [
      "nitrogén: inert jelleg, előállítás, reakciók",
      "ammónia: szerkezet, bázis, Haber–Bosch-eljárás, műtrágyák",
      "salétromsav: oxidáló hatás, híg és tömény sav, nitrátok",
      "nitrogén-oxidok, savas eső, ózonkárosítás",
      "foszfor allotróp módosulatai, P2O5, H3PO4, foszfátok",
      "!nitrogénkörforgás, eutrofizáció"
    ],
    questions: [
      "Miért nem reagál a N2 szobahőmérsékleten, pedig a levegő 78%-a?",
      "Miért oxidálja a tömény salétromsav a rezet, a híg nem?",
      "Hogyan kapcsolódik a műtrágya az eutrofizációhoz?"
    ]
  },
  {
    id: "szen-csoport", area: "szervetlen", title: "A széncsoport elemei", weight: 5, minutes: 80,
    summary: "Szén allotrópok, szén-oxidok, karbonátok, szilícium és vegyületei. A szerkezet–tulajdonság kapcsolat és a légköri CO2 kiemelt.",
    req: [
      "szén allotróp módosulatai: gyémánt, grafit, fullerén, grafén",
      "CO és CO2 tulajdonságai, keletkezése, élettani hatás",
      "karbonátok, hidrogén-karbonátok, mészkő, szódabikarbóna",
      "szénsav, karbonátok reakciója savval, kemény víz",
      "szilícium, SiO2, üveg, szilikátok, félvezetők",
      "!szén-dioxid-körforgás, üvegházhatás, karbonát-egyensúlyok"
    ],
    questions: [
      "Miért nagyobb a gyémánt keménysége, mint a grafité?",
      "Miért savanyú a szénsavas ásványvíz?",
      "Hogyan keletkezik a cseppkő?"
    ]
  },
  {
    id: "femek", area: "szervetlen", title: "Fémek és vegyületeik", weight: 8, minutes: 120,
    summary: "Fémek fizikai tulajdonságai, reakciókészség, előállítás, korrózió és ötvözetek. Az emelt vizsga egyik legfontosabb szervetlen területe.",
    req: [
      "fémes kötés, fémrács, fizikai tulajdonságok",
      "reakciókészségi sor, reakciók vízzel, savakkal, sóoldatokkal",
      "fémek előállítása: redukció, elektrolízis, kohászat",
      "alumínium, vas, réz, nemesfémek tulajdonságai és reakciói",
      "korrózió, nemesacél, ötvözetek, galvánelem",
      "!amfoter fémek és oxidok, passziválódás, fémkinyerés számításai"
    ],
    questions: [
      "Miért nem oldja a híg sósav a rezet?",
      "Miért nem rozsdásodik a rozsdamentes acél?",
      "Hogyan nyerünk alumíniumot bauxitból?"
    ]
  },
  {
    id: "szerves-alapok", area: "szerves", title: "A szerves vegyületek alapjai", weight: 6, minutes: 80,
    summary: "A szerves kémia nyelvtana: a szén tetravalenciája, izoméria, funkciós csoportok, nevezéktan és reakciótípusok.",
    req: [
      "a szén tetravalenciája, láncok, gyűrűk, telítettség",
      "izoméria: lánc-, helyzet-, funkciós, geometriai, optikai",
      "funkciós csoportok és nevezéktan",
      "reakciótípusok: szubsztitúció, addíció, elimináció, kondenzáció, polimerizáció",
      "!térszerkezet, királis szénatom, enantiomerek",
      "fizikai tulajdonságok, oldhatóság"
    ],
    questions: [
      "Hány izomerje van a C4H10-nek és a C4H9Cl-nek?",
      "Mi a különbség az addíció és a szubsztitúció között?",
      "Mitől királis egy szénatom?"
    ]
  },
  {
    id: "szenhidrogenek", area: "szerves", title: "Szénhidrogének", weight: 9, minutes: 120,
    summary: "Alkánok, alkének, alkinek, aromások: szerkezet, izoméria, reakciók és előállítás. A szerves kémia gerince, kiemelt vizsgatéma.",
    req: [
      "alkánok: homológ sor, izoméria, szubsztitúció, égés, krakkolás",
      "alkének: addíció, polimerizáció, Markovnyikov-szabály, cisz–transz izoméria",
      "alkinek: addíció, acetilén, előállítás",
      "aromás vegyületek: a benzol szerkezete, szubsztitúció, orientáció",
      "természetes szénhidrogének: kőolaj, földgáz, finomítás",
      "!reakciómechanizmusok: gyökös és ionos mechanizmus"
    ],
    questions: [
      "Miért szubsztituál a benzol, miért nem addícionál?",
      "Hogyan keletkezik a PVC vinil-kloridból?",
      "Mi a különbség a cisz- és transz-butén között?"
    ]
  },
  {
    id: "halogen-tartalmu", area: "szerves", title: "Halogéntartalmú szerves vegyületek", weight: 4, minutes: 55,
    summary: "Halogénalkánok és -alkének, szubsztitúció, elimináció, felhasználás és környezeti hatás.",
    req: [
      "halogénalkánok nevezéktana, tulajdonságai",
      "szubsztitúció (OH−, CN−, NH3) és elimináció",
      "haloének, freonok, peszticidek, PVC",
      "!mechanizmusok: SN1, SN2, E1, E2",
      "környezeti hatás: ózonréteg, dioxinok"
    ],
    questions: [
      "Miért használtak Freont hűtőközegként, és miért vonták ki?",
      "Mikor történik szubsztitúció és mikor elimináció?"
    ]
  },
  {
    id: "oxigen-tartalmu", area: "szerves", title: "Oxigéntartalmú szerves vegyületek", weight: 10, minutes: 150,
    summary: "Alkoholok, éterek, aldehidek, ketonok, karbonsavak, észterek, zsírok és szappanok. A legnagyobb és legfontosabb szerves témakör.",
    req: [
      "alkoholok: szerkezet, oldhatóság, savasság, oxidáció, észterezés",
      "éterek, észterek, észterezés és hidrolízis",
      "aldehidek, ketonok: oxidáció, ezüsttükör- és Fehling-próba",
      "karbonsavak: savasság, sók, származékok",
      "zsírok, olajok, szappanosítás, emulzió",
      "!biokémiai vonatkozások: etanol, tejsav, zsírsavak"
    ],
    questions: [
      "Miért savasabb az ecetsav a víznél?",
      "Hogyan különböztetjük meg az aldehidet a ketontól?",
      "Mi a szappanosítás?"
    ]
  },
  {
    id: "nitrogen-tartalmu", area: "szerves", title: "Nitrogéntartalmú szerves vegyületek", weight: 5, minutes: 70,
    summary: "Aminok, aminosavak, peptidek, nitrovegyületek és heterociklusok. Az élettani és gyógyszerészeti kapcsolatok miatt fontos.",
    req: [
      "aminok: bázis, szerkezet, előállítás",
      "aminosavak: bifunkciós jelleg, ikerion, peptidek",
      "nitrovegyületek, redukció, anilin",
      "!heterociklusok: piridin, pirrol, biológiai jelentőség",
      "a fehérjék és a nukleinsavak építőkövei"
    ],
    questions: [
      "Miért bázisos a metil-amin?",
      "Hogyan viselkedik az aminosav savval és lúggal szemben?",
      "Mi a peptidkötés?"
    ]
  },
  {
    id: "szenhidratok", area: "szerves", title: "Szénhidrátok", weight: 6, minutes: 75,
    summary: "Monoszacharidok, diszacharidok, poliszacharidok: szerkezet, tulajdonságok, kimutatás és biológiai szerep.",
    req: [
      "monoszacharidok: glükóz, fruktóz, nyílt láncú és gyűrűs forma",
      "diszacharidok: szacharóz, laktóz, maltóz, hidrolízis",
      "poliszacharidok: keményítő, cellulóz, glikogén",
      "kimutatások: Fehling, ezüsttükör, jódpróba",
      "!mutarotáció, anomer formák, édesítőszerek",
      "biológiai és ipari jelentőség"
    ],
    questions: [
      "Miért redukál a glükóz, de a szacharóz nem?",
      "Miért nem emészthető a cellulóz, mégis fontos?",
      "Hogyan mutatjuk ki a keményítőt?"
    ]
  },
  {
    id: "feherjek", area: "szerves", title: "Fehérjék", weight: 5, minutes: 70,
    summary: "Aminosavak, peptidkötés, fehérjeszerkezet, denaturáció és kimutatások.",
    req: [
      "aminosavak felépítése, esszenciális aminosavak",
      "peptidkötés, primer szerkezet",
      "másodlagos, harmadlagos és negyedleges szerkezet",
      "denaturáció, hidrolízis",
      "kimutatások: biuret, xantoprotein, ninhidrin",
      "!a fehérjék funkciója, enzimek, gének"
    ],
    questions: [
      "Miért denaturálódik a fehérje melegítésre?",
      "Mi a különbség a peptidkötés és a diszulfidhíd között?",
      "Mivel mutatjuk ki a fehérjét?"
    ]
  },
  {
    id: "nukleinsavak", area: "szerves", title: "Nukleinsavak", weight: 3, minutes: 50,
    summary: "Nukleotidok, a DNS és az RNS szerkezete, bázispárosodás és a genetikai információ átadása.",
    req: [
      "a nukleotid felépítése: bázis, cukor, foszfát",
      "DNS kettős spirál, komplementer bázispárosodás",
      "RNS-típusok, transzkripció, transzláció",
      "!replikáció, mutáció, PCR",
      "purin és pirimidin bázisok"
    ],
    questions: [
      "Miért komplementer a DNS két szála?",
      "Miben különbözik a DNS és az RNS?",
      "Hogyan kódolja a DNS a fehérjét?"
    ]
  },
  {
    id: "muanyagok", area: "szerves", title: "Műanyagok", weight: 3, minutes: 50,
    summary: "Polimerizáció, a műanyagok tulajdonságai, felhasználás és újrahasznosítás.",
    req: [
      "láncpolimerizáció és polikondenzáció",
      "termoplasztok, duroplasztok, elasztomerek",
      "PE, PP, PVC, PS, PET, PA, bakelit",
      "!térhálósodás, kopolimerek, adalékok",
      "újrahasznosítás, mikroműanyag, környezeti hatás"
    ],
    questions: [
      "Mi a különbség a polietilén és a bakelit között?",
      "Miért nem olvad meg a duroplaszt?",
      "Melyik műanyagból készül a PET-palack?"
    ]
  },
  {
    id: "energia", area: "szerves", title: "Energiagazdálkodás", weight: 3, minutes: 55,
    summary: "Fosszilis és megújuló energiaforrások, égés, energiamérleg és környezeti hatások.",
    req: [
      "fosszilis tüzelőanyagok: szén, kőolaj, földgáz",
      "tökéletes és tökéletlen égés",
      "megújuló energia: nap, szél, víz, geotermikus, biomassza",
      "!energiatárolás, akkumulátorok, hidrogén, üzemanyagcella",
      "üvegházhatás, savas eső, légszennyezés",
      "energetikai számítások"
    ],
    questions: [
      "Miért keletkezik korom a tökéletlen égéskor?",
      "Melyik energiaforrás milyen környezeti hatással jár?",
      "Hogyan számoljuk ki egy tüzelőanyag fűtőértékét?"
    ]
  },
  {
    id: "anyagmennyiseg", area: "szamitas", title: "Anyagmennyiség, mol", weight: 9, minutes: 90,
    summary: "A mol fogalma, Avogadro-állandó, moláris tömeg, összetétel és képletmeghatározás. Minden számítás alapja.",
    req: [
      "anyagmennyiség, mol, Avogadro-állandó, moláris tömeg",
      "tömeg, térfogat és részecskeszám kapcsolata",
      "tömegszázalék, összetétel, tapasztalati és molekulaképlet",
      "!izotópok és az átlagos atomtömeg számítása",
      "keverékek összetételének számítása"
    ],
    questions: [
      "Hány molekula van 1 g vízben?",
      "Hogyan határozzuk meg egy vegyület tapasztalati képletét?",
      "Miért 18 g/mol a víz moláris tömege?"
    ],
    hasContent: true
  },
  {
    id: "gazok", area: "szamitas", title: "Gázok", weight: 6, minutes: 70,
    summary: "Ideális gázok, Avogadro törvénye, egyesített gáztörvény, moláris térfogat és parciális nyomás.",
    req: [
      "ideális gáz, állapotjelzők, gáztörvények",
      "Avogadro törvénye, moláris térfogat (24,5 dm³/mol 25 °C-on)",
      "egyesített gáztörvény, sűrűség, relatív sűrűség",
      "!parciális nyomás, Dalton törvénye, diffúzió",
      "gázelegyek összetétele, térfogatszázalék",
      "a reális gázok eltérése az ideálistól"
    ],
    questions: [
      "Miért 24,5 dm³ egy mól gáz 25 °C-on?",
      "Hogyan változik a nyomás, ha felére csökkentjük a térfogatot?",
      "Hogyan számoljuk egy gázelegy átlagos moláris tömegét?"
    ]
  },
  {
    id: "oldatok", area: "szamitas", title: "Oldatok, koncentráció", weight: 8, minutes: 90,
    summary: "Oldhatóság, tömegszázalék, molkoncentráció, hígítás, keverés és kristályosítás. A leggyakoribb számítási feladattípus.",
    req: [
      "oldat, oldószer, oldott anyag, oldhatóság, telített oldat",
      "tömegszázalék, térfogatszázalék, anyagmennyiség-százalék",
      "molkoncentráció (c = n/V), hígítás, keverés",
      "!oldhatósági görbék, kristályosítás, oldáshő",
      "elektrolitok, vezetőképesség",
      "tömeg- és anyagmérleg feladatok"
    ],
    questions: [
      "Mit jelent a 0,1 M oldat?",
      "Hogyan készítünk 250 cm³ 0,2 M NaOH-oldatot?",
      "Miért válik ki a só a telített oldatból hűtéskor?"
    ]
  },
  {
    id: "egyenletekkel", area: "szamitas", title: "Számítások egyenletekkel", weight: 10, minutes: 120,
    summary: "Sztöchiometria, reakcióegyenletek, korlátozó reagens, hozam és titrálás. Az emelt vizsga legfontosabb számítási területe.",
    req: [
      "reakcióegyenlet felírása és rendezése",
      "mólarány, sztöchiometriai számítások",
      "korlátozó reagens, felesleg, hozam",
      "!titrálás, mérőoldat, ekvivalenciapont",
      "elegyek reakcióinak számítása",
      "oldatkoncentráció és térfogat kapcsolása"
    ],
    questions: [
      "Hogyan döntjük el, melyik reagens van feleslegben?",
      "Miért kell a reakcióegyenletet rendezni a számítás előtt?",
      "Hogyan számoljuk a titrálás eredményét?"
    ]
  },
  {
    id: "termokemia", area: "szamitas", title: "Termokémia", weight: 7, minutes: 80,
    summary: "Reakcióhő, képződéshő, Hess-tétel, kötési energia és kalorimetria.",
    req: [
      "exoterm és endoterm reakció, reakcióhő, jel és mértékegység",
      "képződéshő, standard állapot",
      "Hess-tétel és alkalmazása",
      "!kötési energia, rácsenergia, Born–Haber-kör",
      "kalorimetria, fajhő, hőmennyiség",
      "energiadiagram, aktiválási energia"
    ],
    questions: [
      "Miért negatív az exoterm reakció reakcióhője?",
      "Hogyan számolunk Hess-tétellel?",
      "Miért nem egyenlő a kötési energiák összege a reakcióhővel?"
    ]
  },
  {
    id: "egyensuly", area: "szamitas", title: "Kémiai egyensúly", weight: 7, minutes: 85,
    summary: "Dinamikus egyensúly, egyensúlyi állandó, Le Chatelier-elv és egyensúlyi számítások.",
    req: [
      "reverzibilis reakció, dinamikus egyensúly",
      "az egyensúlyi állandó felírása, Kc, Kp",
      "Le Chatelier-elv: koncentráció, nyomás, hőmérséklet",
      "!ICE-táblázat, egyensúlyi koncentrációk számítása",
      "a katalizátor szerepe",
      "ipari példák: Haber–Bosch, kénsavgyártás"
    ],
    questions: [
      "Miért nem változtatja meg a katalizátor az egyensúlyt?",
      "Hogyan tolja el az egyensúlyt a hőmérséklet?",
      "Hogyan számoljuk az egyensúlyi koncentrációkat?"
    ]
  },
  {
    id: "ph", area: "szamitas", title: "Kémhatás, pH", weight: 7, minutes: 85,
    summary: "Sav–bázis elméletek, vízionszorzat, pH, erős és gyenge savak, titrálási görbék és pufferek.",
    req: [
      "savak és bázisok: Arrhenius, Brønsted–Lowry",
      "vízionszorzat, pH, pOH, erős savak és bázisok",
      "gyenge savak, disszociációs állandó, disszociációfok",
      "!pufferek, hidrolízis, indikátorok",
      "titrálási görbe, ekvivalenciapont",
      "sók kémhatása"
    ],
    questions: [
      "Miért 7 a semleges oldat pH-ja 25 °C-on?",
      "Hogyan számoljuk egy gyenge sav pH-ját?",
      "Miért változik hirtelen a pH az ekvivalenciapontnál?"
    ]
  },
  {
    id: "elektrokemia", area: "szamitas", title: "Elektrokémia", weight: 7, minutes: 90,
    summary: "Redoxi potenciálok, galvánelemek, elektrolízis és Faraday-törvények.",
    req: [
      "oxidáció, redukció, oxidációs szám",
      "standardpotenciál, elektrokémiai sor",
      "galvánelem, Daniell-elem, elektródok",
      "!Nernst-egyenlet, koncentrációs elem",
      "elektrolízis, anód és katód, ipari eljárások",
      "Faraday-törvények, töltés és anyagmennyiség"
    ],
    questions: [
      "Miért működik a Daniell-elem?",
      "Mi történik az elektrolízis során a katódon?",
      "Hogyan számoljuk az elektrolízissel kivált anyag tömegét?"
    ]
  }
];

/* Segédfüggvények */
window.KEMIA_BY_ID = {};
window.KEMIA_TOPICS.forEach(function (t, i) { t.order = i; window.KEMIA_BY_ID[t.id] = t; });
