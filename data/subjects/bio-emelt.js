window.ERETTSEGI_DATA = window.ERETTSEGI_DATA || {};

/* Biológia – emelt szintű adatcsomag a 2024-es részletes érettségi követelmény alapján.
   A "!"-lel kezdődő követelménypontok emelt szintű többletet jelölnek. */
window.ERETTSEGI_DATA["bio-emelt"] = {
  areas: [
    { id: "bio-altalanos", title: "Bevezetés és módszertan", short: "Alapok", color: "#22c55e", icon: "🔬" },
    { id: "bio-sejt", title: "Egyed alatti szerveződés", short: "Sejt", color: "#14b8a6", icon: "🧫" },
    { id: "bio-egyed", title: "Az egyed szerveződése", short: "Egyed", color: "#84cc16", icon: "🌿" },
    { id: "bio-ember", title: "Az emberi szervezet", short: "Ember", color: "#ef4444", icon: "🫀" },
    { id: "bio-okologia", title: "Egyed feletti szerveződés", short: "Ökológia", color: "#0ea5e9", icon: "🌍" },
    { id: "bio-oroklodes", title: "Öröklődés és evolúció", short: "Genetika", color: "#a855f7", icon: "🧬" },
  ],
  topics: [
    {
      id: "bio-bevezetes-modszerek", area: "bio-altalanos", title: "A biológia tudománya és vizsgálati módszerek", weight: 5, minutes: 25,
      summary: "A tudományos megismerés lépései, a szerveződési szintek és a kísérlettervezés alapjai. Emelt szinten az életkritériumok, az emergencia és a modern vizsgálati módszerek is megjelennek.",
      req: [
        "a biológia céljai, a hétköznapi és a tudományos megismerés különbsége",
        "szerveződési szintek: sejt alatti, sejtszintű, szövet, szerv, szervrendszer, egyed, populáció, társulás, biom, bioszféra",
        "megfigyelés, kutatási kérdés, hipotézis, előrejelzés, kísérlet, tesztelés, kontrollkísérlet",
        "kísérleti és kontrollcsoport, a kísérleti beavatkozás, a függő, független és rögzített változók azonosítása",
        "a mérések pontossága: tárgyszerűség, érvényesség, megbízhatóság; gyakoriság és valószínűség",
        "dichotómikus kulcs, szűrés, diagnosztikai vizsgálat, fénymikroszkóp, méretskála, fajlagos felület, adszorpció",
        "!életkritériumok és evolúció kritériumainak összehasonlítása; rendszerszemlélet és emergencia",
        "!kromatográfia, centrifugálás, elektromágneses spektrum, gélelektroforézis, elektronmikroszkóp, SI alap- és származtatott mennyiségek, modellvizsgálat"
      ],
      questions: [
        "Miért nem vezethető le a magasabb szerveződési szint működése pusztán az alacsonyabb szintű részekből?",
        "Hogyan ismerhető fel egy kísérleti leírásban a függő és a független változó?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-fizikai-kemiai", area: "bio-altalanos", title: "Fizikai és kémiai alapismeretek", weight: 5, minutes: 25,
      summary: "Oldatok, diffúzió, ozmózis és enzimek. Emelt szinten a kolloidok, az ozmotikus nyomás és az enzimek energiaigényes folyamathoz kapcsolódó szerepe is fontos.",
      req: [
        "oldat, oldószer, oldott anyag, koncentráció, diffúzió",
        "ozmózis, féligáteresztő hártya, plazmolízis, élettani sóoldat",
        "katalizátor, egyszerű és összetett enzim, kémhatás (pH), koncentráció",
        "az enzimek optimális feltételei és előfordulása; tejcukorbetegség, fenilketonúria, vitaminok, fémionok",
        "a diffúzió és az ozmózis összehasonlítása, valamint orvosi alkalmazásaik: injekció, infúzió, ödéma, dialízis",
        "!dinamikus egyensúly, ozmózisnyomás, turgornyomás, hemolízis, kötött víz, gél, szol, kolloid",
        "!szubsztrát, aktív centrum, enzimek fajlagossága, reakciósebesség, enzimgátlás, aktiválási energia",
        "!ATP-bontó enzimek, miozin, Na-K pumpa; ATP-szintézis és egyenlőtlen ioneloszlás a mitokondriumban"
      ],
      questions: [
        "Mi a különbség a diffúzió és az ozmózis között?",
        "Miért változik meg az enzim működése a pH vagy a hőmérséklet változásakor?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-alkotoelemek", area: "bio-sejt", title: "Szervetlen és szerves alkotóelemek", weight: 8, minutes: 40,
      summary: "A biogén elemek, a víz, a lipidek, szénhidrátok, fehérjék és nukleinsavak. Emelt szinten a molekuláris szerkezet és a tulajdonságok közötti összefüggés kerül előtérbe.",
      req: [
        "biogén elem, ion, pH; a szén alapú élet",
        "molekula, víz, oxigén, szén-dioxid, poláris jelleg, hidrolízis",
        "apoláris jelleg, zsír, foszfatidok, epesav, emulzió, szteroidok",
        "mono- és diszacharidok, poliszacharidok",
        "aminosav, peptidkötés, fehérjeszerkezet, esszenciális aminosavak",
        "nukleotid, bázisok (A, T, G, C, U), ATP, RNS, DNS",
        "!párolgáshő, hőkapacitás, felületi feszültség, dipólus; karotinoidok és konjugált kettőskötések",
        "!α- és β-glükóz, kondenzáció; fehérjék szerkezeti szintjei, aminosav-oldalláncok",
        "!purinváz, pirimidinváz, észterkötés, NAD+, NADP+"
      ],
      questions: [
        "Miért különleges a víz oldószerként?",
        "Hogyan kapcsolódik a fehérje térszerkezete a működéséhez?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-anyagcsere", area: "bio-sejt", title: "Az anyagcsere folyamatai", weight: 8, minutes: 40,
      summary: "Felépítő és lebontó folyamatok, fotoszintézis, biológiai oxidáció és erjedés. Emelt szinten a fotoszintézis két szakasza és a sejtlégzés részfolyamatai részletesen is megjelennek.",
      req: [
        "anyagcsere, lebontó és felépítő folyamat, fototróf, kemotróf, autotróf, heterotróf",
        "hidrolízis és kondenzáció a makromolekulák átalakulásában; energiaveszteség az átépítéskor",
        "fotoszintézis, fényszakasz, sötét szakasz, redukció; a nettó egyenlet",
        "a fotoszintézis jelentősége a földi életben; vízinövénnyel végzett kísérlet",
        "biológiai oxidáció, erjedés, aerob és anaerob folyamat, meszes víz",
        "a biológiai oxidáció és az alkoholos, illetve tejsavas erjedés összehasonlítása",
        "!karotinoidok és klorofillok szerkezet-szerep összefüggése; a bruttó egyenlet",
        "!a fény- és sötétszakasz fő történései: vízbontás, H+, e-, ATP, szén-dioxid-redukció",
        "!glikolízis, acetil-KoA, citrátkör, hidrogén-szállítómolekulák, terminális oxidáció, citokrómok",
        "!nitrogénanyagcsere: ammónia és karbamid képződése, kísérletek és esettanulmányok értelmezése"
      ],
      questions: [
        "Miben különbözik a fotoszintézis fény- és sötétszakasza?",
        "Miért termel több ATP-t a biológiai oxidáció, mint az erjedés?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-sejtalkotok", area: "bio-sejt", title: "Az eukarióta sejt felépítése és működése", weight: 8, minutes: 40,
      summary: "Sejtalkotók, hártyatranszport, sejtváz, sejtosztódás és jelátvitel. Emelt szinten a transzportmechanizmusok és a sejtciklus részletei is számítanak.",
      req: [
        "az állati és növényi sejt felismerése ábrán és mikroszkópos képen",
        "sejthártya, sejtplazma, sejtmag, mitokondrium, riboszóma, ostor, csilló; sejtfal, zöld színtest, zárvány",
        "membrán, aktív és passzív transzport, endocitózis, exocitózis",
        "álláb, csilló, ostor és ezek példái az emberi szervezetben",
        "sejtciklus, mitózis, meiózis, testi sejt, ivarsejt, kromoszóma, genetikai sokféleség",
        "irányítás, szabályozás, vezérlés, „kell” és „van” érték, hibajel, jeladó, jel, receptor",
        "!sejtnedvvel telt üreg, sejtközpont, endoplazmatikus hálózat, Golgi készülék, membránhólyagocska, lizoszóma",
        "!könnyített diffúzió, csatorna- és szállítófehérjék, pumpafehérjék, csatolt anyagtranszport",
        "!sejtváz, G1-S-G2-M szakaszok, DNS-megkettőződés, a mitózis és a meiózis összehasonlítása",
        "!sejtfelszíni és sejten belüli receptorok, cAMP, Ca2+, kinázok, G-fehérje, foszforiláció, jelerősítés"
      ],
      questions: [
        "Hogyan különbözik az aktív és a passzív transzport?",
        "Miért fontos a sejtciklus S szakasza a genetikai információ megőrzésében?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-nem-sejtes-prokariotak", area: "bio-egyed", title: "Nem sejtes rendszerek és prokarióták", weight: 5, minutes: 25,
      summary: "Vírusok, prionok és baktériumok. Emelt szinten a vírusciklusok, az endoszimbiózis és a baktériumok génátadási folyamatai is előkerülnek.",
      req: [
        "vírus, sejtparazita, fertőzés, megbetegedés, járvány; gyakori vírusos betegségek és megelőzésük",
        "a vírusok felépítése, mérettartománya és az élő–élettelen határ",
        "prion, szivacsos agyvelőgyulladás, kóros konformációváltozás; összehasonlítás a vírussal",
        "prokarióta, baktérium, méret, felépítés; kemoheterotróf, fotoautotróf és kemoautotróf anyagcseréjük",
        "antibiotikum, rezisztencia; a felelőtlen antibiotikum-használat következménye",
        "baktériumok ökológiai típusai, kórokozók, mikrobiom, toxin, fertőtlenítés és sterilizálás",
        "!litikus és lizogén ciklus, retrovírus; a vírusfertőzés folyamatának értelmezése ábra alapján",
        "!endoszimbiózis, plazmid, rekombináció, transzformáció, konjugáció",
        "!nitrifikáló, denitrifikáló, tejsav- és nitrogénkötő baktériumok anyagátalakításai"
      ],
      questions: [
        "Miért nem kezelhető egy vírusos betegség antibiotikummal?",
        "Milyen érvek támogatják az endoszimbióta elméletet?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-eukariotak-tobbsejtu", area: "bio-egyed", title: "Eukarióta és többsejtű szerveződés", weight: 6, minutes: 30,
      summary: "Egysejtű eukarióták, a gombák, növények és állatok elkülönülése, valamint a nem szövetes szerveződés típusai. Emelt szinten az egyedfejlődési ciklusok is megjelennek.",
      req: [
        "prokarióta és eukarióta sejt összehasonlítása",
        "óriás amőba, papucsállatka, zöld szemesostoros: emésztés, mozgás, víztartalom-szabályozás",
        "növény, állat, gomba; telepes és szövetes szerveződés",
        "sejttársulás, sejtfonal, teleptest, álszövet",
        "gombák ökológiai szerepe: lebontók, paraziták, szimbionták; zuzmók és gyilkos galóca",
        "!hifa, micélium, spóra; kétszakaszos egyedfejlődés, haploid és diploid szakasz",
        "!mohák és páfrányok fejlődési ciklusa; szivacsok álszövetes testfelépítése"
      ],
      questions: [
        "Miben különbözik a prokarióta és az eukarióta sejt?",
        "Miért tekinthető a zuzmó szimbiózisnak?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-szovetek-szervek", area: "bio-egyed", title: "Szövetek, szervek, szervrendszerek", weight: 7, minutes: 35,
      summary: "Növényi és állati szövetek, szervek és szaporodási formák. Emelt szinten a növényi anyagszállítás és a növekedésszabályozás részletei is szerepelnek.",
      req: [
        "szövet, szerv, szervrendszer; gyökér, szár, levél, virág, mag, termés",
        "osztódó szövet, állandósult szövetek, bőrszövet",
        "állati hámszövet, izomszövet, kötő- és támasztószövet",
        "petesejt, hímivarsejt, zigóta; hímnős és váltivarú szervezetek, ivari és ivartalan szaporodás",
        "öröklött és tanult magatartásforma",
        "!kettős megtermékenyítés, mikrospóra, makrospóra; egyivarú és kétivarú virág",
        "!vízszállító cső és sejt, rostacső és rostasejt, gyökérnyomás, ozmotikus nyomás, gázcserenyílás",
        "!szervmódosulások, rövidnappalos és hosszúnappalos növény, auxin"
      ],
      questions: [
        "Milyen szövetekből épül fel egy növény?",
        "Hogyan jut el a víz a gyökértől a levelekig?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-homeosztázis", area: "bio-ember", title: "Homeosztázis és rendszerszemlélet", weight: 5, minutes: 25,
      summary: "A belső környezet állandósága, a visszacsatolás és az egészségügyi alapismeretek. Emelt szinten a hierarchikus rendszermodell és a visszacsatolások értelmezése hangsúlyos.",
      req: [
        "homeosztázis, irányítás, szabályozás, vezérlés",
        "„kell” érték, „van” érték, hibajel, visszacsatolás",
        "kiválasztás, külső és belső elválasztás; mikrobiom szerepe",
        "egészség fogalma, szűrővizsgálatok, önvizsgálat, házi- és szakorvosi ellátás, fekvőbeteg ellátás",
        "sugárterhelés forrásai és hatásai; hőszabályozás és cukorbetegség a homeosztázis példája",
        "elsősegély: áramütés, eszméletlenség, mentőhívás, alapfokú újraélesztés",
        "!élettani állapottól függő „kell” értékek; rendszerszemléletű megközelítés: alrendszerek, bementek, kimenetek, kontrollmechanizmusok",
        "!pozitív és negatív visszacsatolás értelmezése adatok, grafikonok és ábrák alapján; pszichoneuroimmunológia"
      ],
      questions: [
        "Mit jelent a negatív visszacsatolás a hőszabályozásban?",
        "Miért változhat egy élettani „kell” érték?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-kultakaro-mozgas", area: "bio-ember", title: "Kültakaró és mozgás", weight: 6, minutes: 30,
      summary: "A bőr rétegei és a mozgásszervrendszer. Emelt szinten a szarkomer, az emelő-elv és a testtartás mechanikai összefüggései is fontosak.",
      req: [
        "felhám, irha, bőralja, faggyúmirigy, verejtékmirigy",
        "bőrvédelem, napozás, haj- és bőrápolás",
        "anatómiai síkok, tengelyek és irányjelzések",
        "izomfej, izomhas, izompólya, ín, vázizom; hajlítás és feszítés",
        "izomtónus, szomatikus idegrendszer; testtartás és súlypont",
        "!emelő-elv, erő, erőkar, forgatónyomaték, szarkomer",
        "!gerincferdülés, törések és mozgásszervi sérülések; a testmozgás egészségre gyakorolt hatása"
      ],
      questions: [
        "Milyen feladatai vannak a bőrnek?",
        "Hogyan hoz létre mozgást egy vázizom a csontokon?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-taplalkozas", area: "bio-ember", title: "Táplálkozás és emésztés", weight: 7, minutes: 35,
      summary: "A tápanyagok, az emésztőrendszer szervei és a felszívódás. Emelt szinten a máj érrendszere és a tápanyagmonomerek sejtekig vezető útja is megjelenik.",
      req: [
        "táplálék, tápanyag, glikémiás index, rágás, nyelés",
        "szájüreg, nyelv, fogak, fogképlet, garat, nyelőcső",
        "gyomor, vékonybél, vastagbél, máj, epehólyag, hasnyálmirigy; emésztőenzimek",
        "bélbolyhok, felszívás, tápanyagmonomerek útja",
        "hipotalamusz, éhség, jólakottság, szomjúság",
        "minőségi és mennyiségi éhezés, alapanyagcsere, vitaminok és ásványi anyagok",
        "!májkapuvéna, májartéria, epevezeték, májvéna; a felszívott anyagok májon történő áthaladása",
        "!a tápanyagmonomerek eljutása a sejtekig, kapcsolat a sejtanyagcserével"
      ],
      questions: [
        "Miért fontos a bélbolyhok nagy felülete?",
        "Hogyan szabályozza a hipotalamusz az éhséget és a jólakottságot?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-legzes-keringes-kivalasztas", area: "bio-ember", title: "Légzés, keringés és kiválasztás", weight: 9, minutes: 45,
      summary: "A gázcsere, a vérkeringés és a vizeletképződés együttese a belső környezet fenntartásában. Emelt szinten a parciális nyomás, a szívciklus és a nefron működése részletesebb.",
      req: [
        "orrüreg, garat, gége, légcső, főhörgők, hörgők, léghólyagok",
        "légcsere, gázcsere, sejtlégzés; hangképzés és a hang jellemzői",
        "a légzés szabályozása: belégzési inger, gerincvelő, nyúltvelő, híd, agykéreg, mechanoreceptorok",
        "légzési betegségek és környezeti hatások: asztma, rekedtség, torokgyulladás",
        "vér, vörösvérsejtek, fehérvérsejtek, vérlemezkék, plazma, hemoglobin, hem",
        "szövetközti folyadék, nyirok, nyirokáramlás; szív és erek, pitvar, kamra, vitorlás és zsebes billentyűk",
        "vesetok, vese, vesekéreg, vesevelő, vesemedence; nefron, vesetestecske, szűrletképzés, visszaszívás",
        "vizelet összetétele és mennyisége; vizeletvizsgálat, vesekő, művesekezelés",
        "!ideális gáz állapotegyenlete, térfogat, nyomás, parciális nyomás, szaturáció; légmell, keszonbetegség",
        "!szívciklus, vérnyomásváltozás, szinuszcsomó, pitvar-kamrai csomó; vérkép, hematokrit, alvadási idő, protrombin idő; ADH és aldoszteron"
      ],
      questions: [
        "Hol történik a gázcsere, és milyen tényezők befolyásolják?",
        "Milyen lépései vannak a vizeletképzésnek a nefronban?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-szabalyozas-immun", area: "bio-ember", title: "Ideg- és hormonrendszer, immunitás", weight: 10, minutes: 50,
      summary: "Az idegrendszer, a hormonrendszer és az immunrendszer együttműködése. Emelt szinten a jelátvitel, az érzékszervek mechanizmusa és az immunválasz részletei kerülnek előtérbe.",
      req: [
        "idegrendszer és hormonrendszer; idegsejt, sejttest, dendrit, axon, axonvégfácska",
        "központi és környéki idegrendszer, ideg, dúc, pálya, mag; szürke és fehérállomány",
        "érzékelés, észlelés, receptortípusok; látás, hallás, kémiai érzékszervek",
        "testmozgató és vegetatív idegrendszer, hipotalamusz, szimpatikus és paraszimpatikus rész",
        "belső elválasztású mirigyek, hormonális szabályozás; cukorbetegség, gigantizmus, akromegália",
        "fizikai-kémiai védelem, mikrobiom, természetes és adaptív immunválasz, kettős felismerés",
        "láz, allergia, fertőzés, járvány, közösségi védettség",
        "!szinapszis: serkentő és gátló, elektromos és kémiai, preszinaptikus és posztzinaptikus elemek; drog, tolerancia, addikció",
        "!gliasejtek, szklerózis multiplex, agytörzs, köztiagy, limbikus rendszer, rodopszin, retinal, csapok és pálcikák",
        "!AB0- és Rh-vércsoportrendszer, anyai Rh-érzékenyítés, alap szaporodási ráta (R0); stressz, Alzheimer- és Parkinson-kór"
      ],
      questions: [
        "Hogyan továbbítják az idegsejtek az információt?",
        "Mi a különbség a természetes és az adaptív immunválasz között?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-szaporodas", area: "bio-ember", title: "Szaporodás és egyedfejlődés", weight: 5, minutes: 25,
      summary: "Az ivarszervek, a megtermékenyítés és az emberi egyedfejlődés. Emelt szinten a nem meghatározottság és az egyedfejlődés élettani összefüggései is szerepelnek.",
      req: [
        "nem, elsődleges és másodlagos nemi jellegek, férfi és női nemi szervek",
        "petefészek, petesejt, petevezeték, méh; here, hímivarsejt, mellékhere, ondóvezető",
        "kemotaxis, kapacitáció, meiózis az ivarsejtek képzésében",
        "megtermékenyítés, zigóta, barázdálódás, szedercsíra, hólyagcsíra, beágyazódás",
        "embrió, magzat, magzatburkok, méhlepény, magzatvíz, várandósság, szülés",
        "posztembrionális fejlődés, növekedés, nemi érés, öregedés",
        "!kromoszomális, ivarmirigy általi és fenotípusos nem; egy- és kétpetéjű ikrek genetikai összehasonlítása",
        "!magzati és anyai vérkeringés kapcsolata immunológiai szempontból; szövettani metszetek értelmezése",
        "!nőgyógyászati és terhességi szűrővizsgálatok, családtervezés, meddőség, terhesgondozás, szoptatás"
      ],
      questions: [
        "Milyen feltételei vannak a fogamzásnak?",
        "Mi a méhlepény szerepe a magzat fejlődésében?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-populacio-eletkozseg", area: "bio-okologia", title: "Populáció és életközösségek", weight: 7, minutes: 35,
      summary: "Populációs jellemzők, környezeti tényezők és fajok közötti kapcsolatok. Emelt szinten a stratégiák, a niche és a szukcesszió is megjelennek.",
      req: [
        "populáció, egyedszám, korfák, koreloszlás",
        "környezeti tényezők, tűrőképesség; a környezet változásainak biológiai jelzései",
        "populációk kölcsönhatásai: verseny, ragadozás, parazitizmus, mutualizmus, kommenszalizmus",
        "életközösség, ökológiai tényezők és alkalmazkodás",
        "hazai élőhelytípusok, gyomnövények, ökológiai mutatók, őshonos és tájidegen fajok",
        "!r- és K-stratégista, minimum-elv, Gauze-elv, niche",
        "!territórium, rangsor, önzetlen és agresszív magatartás, társas kapcsolatok",
        "!szintezettség, ökológiai stabilitás, mintázat, aszpektus, szukcesszió, degradáció"
      ],
      questions: [
        "Hogyan befolyásolják a környezeti tényezők egy populáció egyedszámát?",
        "Milyen típusai vannak a fajok közötti kölcsönhatásoknak?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-okoszisztema-kornyezet", area: "bio-okologia", title: "Ökoszisztéma, környezet és fenntarthatóság", weight: 8, minutes: 40,
      summary: "Anyagforgalom, energiaáramlás, biodiverzitás és környezetvédelem. Emelt szinten a biológiai produkció, a körforgások és a fenntarthatósági mutatók is szerepelnek.",
      req: [
        "ökoszisztéma, termelők, fogyasztók, lebontók; tápláléklánc és táplálékháló",
        "anyagforgalom és energiaáramlás az ökoszisztémában",
        "környezettudatosság, civilizációs ártalmak, természetes és természeti erőforrások",
        "természetvédelem, hazánk nemzeti parkjai, biodiverzitást veszélyeztető tényezők",
        "levegőszennyezés, savas esők; vizeket veszélyeztető tényezők és öntisztulás",
        "talajképződés, humusz, talajerózió; hulladék és hulladékkezelés",
        "fenntarthatóság, ökológiai lábnyom, gazdasági, társadalmi és környezeti tényezők",
        "!biológiai produkció, biomassza; peszticidek, nitrogénkörforgás, N2, NO2-, NO3-, NH3",
        "!genetikai, faj- és ökológiai diverzitás; Gaia-elmélet",
        "!kémiai szennyezők és hatásaik: HNO2, HNO3, H2CO3, H2SO3, H2SO4; megújuló és nem megújuló energiaforrások"
      ],
      questions: [
        "Miért csökken az energia mennyisége a táplálékláncban?",
        "Mit jelez az ökológiai lábnyom?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-genetika", area: "bio-oroklodes", title: "Molekuláris és mendeli genetika", weight: 9, minutes: 45,
      summary: "A géninformáció tárolása, kifejeződése és öröklődése. Emelt szinten a replikáció, a transzkripció, a transzláció és a Mendel-szabályoktól való eltérések is részletesen szerepelnek.",
      req: [
        "DNS, RNS, nukleotid, bázisok, gén; komplementaritás",
        "a géninformáció megkettőződése, átírása és lefordítása",
        "mutáció, mutagén hatások, spontán mutáció, karcinogén hatás",
        "haploid és diploid sejtek, homozigóta és heterozigóta, genotípus és fenotípus",
        "domináns és recesszív öröklődés; Mendel első és második törvénye",
        "mennyiségi öröklődés, többgénes hatás és a környezet szerepe",
        "!replikáció, transzkripció, transzláció, minta- és komplementer szál, purin- és pirimidinváz, észterkötés",
        "!gén-, kromoszóma- és genommutációk; sarlósejtes vérszegénység, albinizmus, fenilketonúria",
        "!aktív régió, őssejt, differenciált sejt, daganatsejt, génhálózat, penetrancia, expresszivitás",
        "!eltérések a Mendel-szabályoktól, genetikai modellkísérletek értelmezése"
      ],
      questions: [
        "Hogyan jut el a DNS információja a fehérjéig?",
        "Miért nem minden esetben teljesülnek a Mendel-szabályok?"
      ], hasContent: true, experiments: []
    },
    {
      id: "bio-evolucio", area: "bio-oroklodes", title: "Evolúció, biotechnológia és bioetika", weight: 7, minutes: 35,
      summary: "Az evolúció bizonyítékai és mechanizmusai, a biotechnológia lehetőségei és etikai kérdései. Emelt szinten a populációgenetikai folyamatok és a bioinformatika is megjelennek.",
      req: [
        "Darwin evolúciós elmélete, rátermettség, alkalmazkodás, természetes kiválogatódás",
        "evolúciós bizonyítékok: őslénytan, összehasonlító anatómia, embriológia, biogeográfia",
        "a fajképződés alapjai; az evolúció és az életkritériumok kapcsolata",
        "biotechnológia alapjai: klón, klónozás, géntechnológia, GMO, génmódosítás",
        "bioetikai kérdések: emberi méltóság, élet tisztelete, fogyatékosság, orvosi etika",
        "a bioszféra evolúciója, nagyrasszok, fizikai és kémiai evolúció",
        "!evolúció jellemzői, horizontális génátadás, genetikai sodrás, génáramlás",
        "!evolúciós fa, homológia, analógia, konvergens és divergens evolúció",
        "!beltenyésztés, nem véletlenszerű párválasztás, fajképződés mechanizmusai",
        "!háziasítás, humán genom projekt, DNS-bázissorrend-elemzés, bioinformatika"
      ],
      questions: [
        "Milyen bizonyítékok támasztják alá az evolúciót?",
        "Milyen etikai kérdéseket vet fel a génmódosítás?"
      ], hasContent: true, experiments: []
    }
  ],
  content: {
    "bio-bevezetes-modszerek": {
      intro: "Emelt szinten nem elég a kutatás lépéseit ismerni: a kísérlet változóit, a mért adatok megbízhatóságát és a rendszerek egymásba ágyazottságát is értelmezni kell.",
      sections: [
        { id: "bio-em-01-a", title: "Megismerés, szerveződés és kísérlet", minutes: 25, html: "<p>A biológia az élő rendszereket a sejt alatti szinttől a bioszféráig vizsgálja. A szerveződési szintek egymásba ágyazódnak: a molekulákból sejtek, a sejtekből szövetek, szervek, szervrendszerek, egyedek, populációk, társulások, biomok és végül a bioszféra épül fel. A magasabb szint működése magába foglalja az alacsonyabbét, de nem vezethető le kizárólag abból; ezt az új tulajdonságot emergenciának nevezzük. Például egy hangyaboly viselkedése nem írható le egyetlen hangya szabályaiból.</p><h4>A tudományos megismerés lépései</h4><p>A hétköznapi tapasztalat és a tudományos megismerés között az a különbség, hogy utóbbi ellenőrizhető. A megfigyelésből kutatási kérdés, majd hipotézis lesz; a hipotézisből előrejelzést vezetünk le, amit kísérlettel vagy megfigyeléssel tesztelünk. A kísérleti csoport kapja a beavatkozást, a kontrollcsoport nem. Csak így dönthető el, hogy a mért változás valóban a vizsgált tényezőnek tulajdonítható-e.</p><p>A változók azonosítása kulcsfontosságú. A független változót mi változtatjuk meg, a függőt mérjük, a rögzítetteket pedig állandóan tartjuk. A mérések tárgyszerűsége, érvényessége és megbízhatósága határozza meg, hogy a következtetés elfogadható-e. A gyakoriság és valószínűség segít eldönteni, hogy egy eredmény nem véletlen-e.</p><h4>Eszközök és életkritériumok</h4><ul><li>A fénymikroszkóp sejteket, az elektronmikroszkóp még kisebb szerkezeteket mutat.</li><li>A kromatográfia és centrifugálás keverékeket választ szét, a gélelektroforézis molekulákat méret szerint rendez.</li><li>A modellvizsgálatok leegyszerűsítik a valóságot, de éppen ezért segítenek ok-okozati kapcsolatok feltárásában.</li></ul><p>Az életkritériumok – anyagcsere, növekedés, szaporodás, öröklődés, alkalmazkodás – és az evolúció kritériumai részben átfednek. A rendszerszemlélet és az SI-mennyiségek használata teszi lehetővé, hogy a biológiai jelenségeket más természettudományos adatokkal összehasonlítsuk.</p>" },
      ],
      examTips: ["A változókat mindig a kísérleti kérdéshez kötve nevezd meg.", "Emelt szinten az emergenciát és a rendszerszemléletet is indokolni kell."],
      keyTerms: [
        { term: "emergencia", def: "A magasabb szerveződési szint olyan tulajdonsága, amely az alacsonyabb szintű részekből önmagukban nem vezethető le." },
        { term: "független változó", def: "A kísérletben szándékosan megváltoztatott tényező." },
        { term: "kontrollkísérlet", def: "A kísérleti beavatkozás nélkül elvégzett összehasonlító vizsgálat." },
      ],
      flashcards: [
        { id: "bio-em-k1", q: "Mit jelent az emergencia?", a: "A magasabb szint új működése, amely nem vezethető le kizárólag az alacsonyabb szintű részekből." },
        { id: "bio-em-k2", q: "Melyek a kísérlet fő változótípusai?", a: "Függő, független és rögzített változók." },
        { id: "bio-em-k3", q: "Mire használják a gélelektroforézist?", a: "Molekulák, például DNS- vagy fehérjedarabok méret szerinti elválasztására." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p1", type: "text", q: "Egy növényen azt vizsgáljuk, hogyan hat a fény mennyisége a növekedésre. Mi a függő változó?", answer: "A növény növekedése", explain: "A növekedést mérjük, tehát ez a függő változó; a fény mennyisége a független változó.", source: "2024 követelmény – 1.1" },
        { id: "bio-em-p2", type: "text", q: "Miért nem elég egy kísérletben csak a kísérleti csoportot vizsgálni?", answer: "Mert kontroll nélkül nem dönthető el, hogy a változást a beavatkozás okozta-e.", explain: "A kontrollcsoport biztosítja az összehasonlítás alapját.", source: "2024 követelmény – 1.1" },
      ]
    },
    "bio-fizikai-kemiai": {
      intro: "Emelt szinten az ozmózis mögött álló nyomásviszonyok és az enzimek mechanizmusa is fontos. A képletek helyett a folyamatok értelmezése a cél.",
      sections: [
        { id: "bio-em-02-a", title: "Oldatok, ozmózis és enzimek", minutes: 25, html: "<p>Az oldat homogén keverék: az oldott anyag részecskéi az oldószerben eloszlanak. A koncentráció azt fejezi ki, mennyi oldott anyag van egy adott térfogatban vagy tömegben. A diffúzió a részecskék véletlen mozgása miatti átáramlás a magasabb koncentrációtól az alacsonyabb felé; dinamikus egyensúlyban a két irányú áramlás sebessége megegyezik, ezért a koncentrációk nem változnak.</p><h4>Ozmózis és nyomásviszonyok</h4><p>Az ozmózis a víz átlépése féligáteresztő hártyán át a magasabb oldottanyag-koncentráció felé. Az ozmózisnyomást a hártya két oldalán lévő koncentrációkülönbség hozza létre. Növényi sejtben a víz beáramlása turgornyomást okoz, ami feszíti a sejtfalat és mereven tartja a szövetet. Hipertóniás oldatban a sejt vizet veszít, plazmaja elválik a sejtfaltól: ez a plazmolízis. Állati sejtben nincs sejtfal, ezért erős vízfelvételkor a sejt szétrepedhet, ez a hemolízis.</p><p>Ezek az összefüggések az orvosi gyakorlatban is megjelennek. Az izotóniás infúzió nem változtatja meg a vérsejtek térfogatát, míg a hipotóniás oldat hemolízist, a hipertóniás plazmolízist okozhat. A plazmafehérjék csökkenése esetén az ozmotikus nyomás esik, és szöveti folyadék gyűlhet fel, ez az ödéma. A dialízis ugyanezt az elvet használja: a hártya a kis molekulákat átengedi, a nagyokat visszatartja.</p><h4>Enzimek és kolloidok</h4><p>Az enzimek olyan fehérjék, amelyek az aktiválási energiát csökkentik, így gyorsítják a reakciókat anélkül, hogy az egyensúlyt megváltoztatnák. Az aktív centrum fajlagosan köti meg a szubsztrátot. A működést befolyásolja a hőmérséklet, a pH és a koncentráció; szélsőséges körülmények között a térszerkezet felbomolhat. Egyes enzimeket gátlók csökkentenek, másokat aktivátorok serkentenek. Az ATP-bontó enzimek energiát szabadítanak fel például a miozin mozgásához vagy a Na-K pumpa iontranszportjához.</p><p>A kolloid rendszerekben a részecskek nagy fajlagos határfelülete adszorpciót tesz lehetővé. A gél és a szol egymásba átfordulhat; ez magyarázza például a kötött víz szerepét a sejtplazma szerkezetében.</p>" },
      ],
      examTips: ["Plazmolízisnél mindig említsd a hártya szelektív áteresztését.", "Enzimkérdésnél három tényezőt ellenőrizz: pH, hőmérséklet, koncentráció."],
      keyTerms: [
        { term: "ozmózisnyomás", def: "Az a nyomás, amely a víz ozmotikus mozgását hajtja a koncentrációk kiegyenlítése felé." },
        { term: "aktív centrum", def: "Az enzim azon része, amely a szubsztrátot megköti és a reakciót katalizálja." },
        { term: "kolloid", def: "Kolloid méretű részecskéket tartalmazó rendszer, nagy fajlagos határfelülettel és adszorpciós képességgel." },
      ],
      flashcards: [
        { id: "bio-em-k4", q: "Mi történik egy növényi sejttel hipertóniás oldatban?", a: "Plazmolízis: a sejt vízt veszít, a plazma elválik a sejtfaltól." },
        { id: "bio-em-k5", q: "Mit jelent az enzimek fajlagossága?", a: "Azt, hogy egy enzim csak bizonyos szubsztrátra hat." },
        { id: "bio-em-k6", q: "Hogyan kapcsolódik az ATP a Na-K pumpához?", a: "Az ATP bomlása energiát biztosít az ionok koncentrációgradiens elleni szállításához." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p3", type: "text", q: "Miért okoz ödémát a vér plazmafehérjéinek csökkenése?", answer: "Mert csökken a plazma ozmotikus nyomása, így több folyadék marad a szövetekben.", explain: "A plazmafehérjék tartják vissza a vizet az érpályában.", source: "2024 követelmény – 1.2" },
        { id: "bio-em-p4", type: "text", q: "Mi az aktiválási energia szerepe az enzimes reakcióban?", answer: "Az enzim csökkenti az aktiválási energiát, így a reakció gyorsabban megy végbe.", explain: "Az enzim nem változtatja meg a reakció egyensúlyát, csak a sebességét.", source: "2024 követelmény – 1.2" },
      ]
    },
    "bio-alkotoelemek": {
      intro: "A molekuláris szerkezet meghatározza a biológiai tulajdonságot. Emelt szinten a víz, a lipidek, a fehérjék és a nukleinsavak részletesebb felépítése is megjelenik.",
      sections: [
        { id: "bio-em-03-a", title: "Biogén elemektől a makromolekulákig", minutes: 40, html: "<p>Az élő szervezetek leggyakoribb alkotóelemei a C, H, O, N, P és S. A szén négy kovalens kötés létesítésére képes, ezért hosszú láncokat és gyűrűket alkot; ez a szén alapú élet molekuláris alapja. Az ionok és a pH befolyásolják a fehérjék töltését és oldhatóságát, így közvetve az egész anyagcserét.</p><h4>A víz különleges tulajdonságai</h4><p>A víz molekulája poláris: az oxigén felén negatív, a hidrogének felén pozitív töltésrész alakul ki. Ezért a víz kiváló oldószer az ionos és poláris anyagok számára, és hidrogénkötéseket képes létesíteni. Nagy hőkapacitása miatt lassan melegszik és hűl, nagy párolgáshője miatt a párologtatás sok energiát von ki; mindkettő stabilizálja a szervezet hőmérsékletét. A felületi feszültség és a kötött víz rétegei lehetővé teszik, hogy a sejtekben fehérjék, membránok és más makromolekulák rendezetten kapcsolódjanak.</p><h4>Lipidek és szénhidrátok</h4><p>A zsírok glicerinből és három zsírsavból álló észterek, apolárisak, ezért nem oldódnak vízben. A foszfatidokban az egyik zsírsavat foszfáttartalmú csoport váltja fel, így egyik végük poláris, másik apoláris; ez teszi őket alkalmassá a biológiai hártyákra. Az epesavak emulgálják a zsírokat, megnövelve az emésztőenzimek hatásfelületét. A szteroidok gyűrűs vázuk miatt eltérő, de fontos szabályozó szerepet töltenek be.</p><p>A monoszacharidok, például a glükóz, egyszerű cukrok; az α- és β-glükóz egymás térizomerjei. Két monomér kondenzációval diszacharidot, több poliszacharidot eredményez. A keményítő, glikogén és cellulóz ugyanabból az monomerből épül, mégis eltérő kötéseik miatt más a funkciójuk.</p><h4>Fehérjék és nukleinsavak</h4><p>Az aminosavak peptidkötéssel kapcsolódnak. A fehérje elsődleges szerkezetét az aminosav-sorrend, a magasabb szinteket az oldalláncok kölcsönhatásai határozzák meg. Esszenciális aminosavakat a szervezet nem tud előállítani, ezért az étellel kell bevenni. A nukleotid bázisból, cukorból és foszfátból áll. A DNS bázisai A, T, G, C, az RNS-é A, U, G, C; a bázisok purin- vagy pirimidinvázúak. Az ATP, a NAD+ és a NADP+ is nukleotid-származék, és energiaátadásban vagy redoxzfolyamatokban vesz részt.</p>" },
      ],
      examTips: ["A szerkezetből vezettesd le a tulajdonságot, ne csak felsorold.", "A DNS és az RNS különbségét bázisaik és cukraik alapján add meg."],
      keyTerms: [
        { term: "biogén elem", def: "Az élő szervezetek felépítésében részt vevő elem, például C, H, O, N, P, S." },
        { term: "peptidkötés", def: "Két aminosav közötti kovalens kötés, amely víz kilépésével jön létre." },
        { term: "nukleotid", def: "A nukleinsavak alapegysége: bázis, pentóz és foszfátcsoport." },
      ],
      flashcards: [
        { id: "bio-em-k7", q: "Miért jó oldószer a víz?", a: "Poláris molekula, ezért sok ionos és poláris anyagot képes oldani." },
        { id: "bio-em-k8", q: "Mi a különbség a zsír és a foszfatid felépítésében?", a: "A foszfatidban a harmadik zsírsav helyett foszfáttartalmú csoport található." },
        { id: "bio-em-k9", q: "Milyen bázisok vannak a DNS-ben?", a: "Adenin, guanin, citozin, timin." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p5", type: "text", q: "Miért oldhatatlanok a zsírok a vízben?", answer: "Mert apoláris molekulák, míg a víz poláris oldószer.", explain: "A poláris és apoláris anyagok nem keverednek; emulgálással diszpergálhatók.", source: "2024 követelmény – 2.1" },
        { id: "bio-em-p6", type: "text", q: "Mit jelent a fehérjék denaturálódása?", answer: "A térszerkezet felbomlása a másodlagos és magasabb szintű kötések megszakadásával.", explain: "A peptidkötések általában nem szakadnak meg, csak a térszerkezet változik meg.", source: "2024 követelmény – 2.1" },
      ]
    },
    "bio-anyagcsere": {
      intro: "Az anyagcsere felépítő és lebontó folyamatai energiát és anyagot cserélnek a környezettel. Emelt szinten a fotoszintézis és a sejtlégzés részlépéseit is értelmezni kell.",
      sections: [
        { id: "bio-em-04-a", title: "Fotoszintézis és sejtlégzés", minutes: 40, html: "<p>Az anyagcsere felépítő és lebontó folyamatok összessége. A felépítő, anabolikus folyamatok energiát igényelnek, a lebontó, katabolikus folyamatok energiát szabadítanak fel. Az autotróf szervezetek szervetlen szénforrásból, a heterotrófok szerves anyagokból építkeznek; a fototrófok fényt, a kemotrófok kémiai energiát használnak. A makromolekulák átépítése hidrolízissel és kondenzációval történik, miközben az anyag egy része energiaveszteséggel jár.</p><h4>A fotoszintézis két szakasza</h4><div class=\"formula-block\">6 CO₂ + 6 H₂O + fény → C₆H₁₂O₆ + 6 O₂</div><p>A bruttó egyenlet a teljes oxigéntermelést mutatja, a nettó egyenlet a sejtlégzéssel csökkentett értéket. A fényszakaszban a klorofillok és karotinoidok elnyelik a fényt. A klorofill közvetlenül vesz részt a fényenergia átalakításában, a karotinoidok kiegészítő pigmentek és védenek a túl erős fény ellen. A víz fényes hasadásakor oxigén, H+, elektronok és ATP keletkezik; az elektronok a szállítóláncon át jutnak tovább. A sötétszakaszban a szén-dioxidot a rubilózóz-vel kapcsolja meg az enzim, majd redukcióval glükóz előanyagai jönnek létre. A vízinövénnyel végzett kísérletben a fejlődő oxigénbuborékok igazolják a fotoszintézist.</p><h4>A biológiai oxidáció</h4><p>A glikolízis a citoplazmában glüközből piroszőlősavat hoz létre, kis mennyiségű ATP-t és hidrogén-szállítómolekulát eredményezve. Oxigén jelenlétében a piroszőlősav acetil-KoA-vá alakul, amely a mitokondriumban a citrátkörbe kerül. Itt szén-dioxid és számos hidrogén-szállítómolekula keletkezik. A terminális oxidációban a hidrogén elektronjai citokrómokon át jutnak az oxigénhez, miközben sok ATP szintézisét hajtják. Anaerob körülmények között az alkoholos vagy tejsavas erjedés csak a piroszőlősavat redukálja, ezért kevesebb energia szabadul fel. A keletkező szén-dioxid meszes vizet zavarosít.</p><h4>Nitrogénanyagcsere</h4><p>A fehérjék lebontásakor ammónia keletkezik, amely mérgező; a máj karbamiddá alakítja, és a vese választja ki. A kísérletek és esettanulmányok értelmezésekor az ammónia-, karbamid- és kreatininszint együttes változását kell figyelembe venni.</p>" },
      ],
      examTips: ["A nettó és bruttó fotoszintézis-egyenletet ne keverd össze.", "A sejtlégzésnél mindig add meg a folyamat helyét: citoplazma, mitokondrium."],
      keyTerms: [
        { term: "fényszakasz", def: "A fotoszintézis fényenergiát hasznosító szakasza, ahol víz bomlik le és ATP, valamint H+, e- keletkezik." },
        { term: "terminális oxidáció", def: "A hidrogén molekuláris oxigénnel történő egyesülése, amelynek eredménye víz és ATP." },
        { term: "erjedés", def: "Anaerob lebontó folyamat, amelyben a piroszőlősavat alkohol vagy tejsav képződésére alakítja a sejt." },
      ],
      flashcards: [
        { id: "bio-em-k10", q: "Hol zajlik a fotoszintézis fényszakasza?", a: "A kloroplaszt tiltakoidmembránján." },
        { id: "bio-em-k11", q: "Mi képződik a glikolízisben?", a: "Piroszőlősav, kis mennyiségű ATP és hidrogén-szállítómolekula." },
        { id: "bio-em-k12", q: "Miért kevesebb ATP jön létre erjedéskor?", a: "Mert a glüköz nem oxidálódik teljesen szén-dioxiddá és vízzé." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p7", type: "text", q: "Mivel igazolható az alkoholos erjedés során keletkező szén-dioxid?", answer: "Meszes vízzel, amely zavarosodik.", explain: "A szén-dioxid kalcium-karbonátot képez a meszes vízben.", source: "2024 követelmény – 2.2" },
        { id: "bio-em-p8", type: "text", q: "Mi a citrátkör fő szerepe?", answer: "Az acetil-KoA szénvázának szén-dioxiddá alakítása és hidrogén-szállítómolekulák előállítása.", explain: "A keletkező hidrogének a terminális oxidációban hasznosulnak.", source: "2024 követelmény – 2.2" },
      ]
    },
    "bio-sejtalkotok": {
      intro: "A sejt működése az alkotók együttműködésén múlik. Emelt szinten a transzport mechanizmusait, a sejtciklust és a jelátvitelt is részletesen kell ismerni.",
      sections: [
        { id: "bio-em-05-a", title: "Sejtszerkezet, transzport és osztódás", minutes: 40, html: "<p>Az eukarióta sejtet valódi sejtmag és membrános organellumok jellemzik. Az állati sejtet a sejthártya határolja, a növényit a sejtfal is merevíti; utóbbi zöld színtesteket és nagy üreget tartalmaz. A sejtplazma a reakciók közege, a riboszóma fehérjét szintetizál, a mitokondrium ATP-t állít elő, az endoplazmatikus hálózat és a Golgi-készülék anyagokat módosít és szállít, a lizoszóma pedig lebont.</p><h4>Anyagtranszport a hártyán</h4><p>A biológiai hártya szelektíven áteresztő. A passzív transzport nem igényel energiát: a kis nem poláris molekulák diffúzióval, az ionok csatornákon, a glükózhoz hasonló molekulák szállítófehérjével, könnyített diffúzióval jutnak át. Az aktív transzport gradiens ellen megy, ezért ATP-t használ; ilyen a Na-K pumpa. A csatolt transzport egyik anyag gradiensét hasznosítja egy másik szállítására, például a bélhám glükózfelvételénél. A nagy részeckék endocitózissal kerülnek be, és exocitózissal hagynak el a sejtet; mindkettő hártyahólyagocskát igényel.</p><h4>Sejtváz és mozgás</h4><p>A sejtváz mikrofilamentumokból, köztes rostokból és mikrotubulusokból áll. Biztosítja az alakot, a sejten belüli szállítást és az osztódáshoz szükséges mozgásokat. Az álláb, a csilló és az ostor különböző módon, de a sejtváz és motorfehérjék közreműködésével működik; az emberben csillók találhatók például a légutak hámján, ostor pedig a hímivarsejten.</p><h4>Sejtciklus és osztódás</h4><p>A sejtciklus G1, S, G2 és M szakaszra tagolódik. A DNS az S szakaszban másolódik meg, így a G2-ben minden kromoszóma két kromatidot tartalmaz. A mitózis során a kromatidok szétválnak, és két, egymással genetikailag azonos testi sejt jön létre. A meiózis két osztódással jár, és haploid, egymástól különböző ivarsejteket eredményez; a genetikai sokféleséget az átkereszteződés és a kromoszómák véletlen eloszlása is növeli.</p><p>A szabályozás és jelátvitel során a „kell” és „van” érték eltérése hibajelet okoz. A sejtfelszíni receptorok például cAMP-en, a sejten belüli receptorok Ca²⁺-ionokon és kinázokon keresztül adják át és erősítik a jelet, gyakran foszforilációval.</p>" },
      ],
      examTips: ["A transzporttípusnál mindig vizsgáld az irányt és az energiaigényt.", "A sejtosztódás szakaszait ábra alapján is gyakorold."],
      keyTerms: [
        { term: "könnyített diffúzió", def: "Passzív transzport csatorna- vagy szállítófehérje közreműködésével." },
        { term: "sejtváz", def: "Proteinrostok rendszere, amely biztosítja a sejt alakját és a belső mozgásokat." },
        { term: "sejtciklus", def: "A sejt életciklusa a felkészüléstől az osztódásig, G1-S-G2-M szakaszokkal." },
      ],
      flashcards: [
        { id: "bio-em-k13", q: "Mi a különbség a diffúzió és a pumpa között?", a: "A diffúzió passzív, a pumpa aktív transzport, amely energiát igényel." },
        { id: "bio-em-k14", q: "Mikor megkettőződik a DNS?", a: "A sejtciklus S szakaszában." },
        { id: "bio-em-k15", q: "Miben különbözik a mitózis a meiózistól?", a: "A mitózis azonos kromoszómaszámú testi sejteket, a meiózis haploid ivarsejteket hoz létre." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p9", type: "text", q: "Hogyan jut be a glükóz a vékonybél hámsejtjébe?", answer: "Csatolt transzporttal, nátrium-ionszállításhoz kapcsolódva.", explain: "A Na-K pumpa által fenntartott gradiens hajtja a glükóz felvételét.", source: "2024 követelmény – 2.3" },
        { id: "bio-em-p10", type: "text", q: "Mi a lizoszóma szerepe?", answer: "A sejtbe került vagy felesleges anyagok lebontása.", explain: "Az intracelluláris emésztés helye, ahol hidrolitikus enzimek működnek.", source: "2024 követelmény – 2.3" },
      ]
    },
    "bio-nem-sejtes-prokariotak": {
      intro: "A vírusok és prionok nem sejtesek, a baktériumok viszont prokarióta sejtek. Emelt szinten a genetikai anyag átadása és az anyagcsere-sokféleség fontos.",
      sections: [
        { id: "bio-em-06-a", title: "Vírusok, prionok, baktériumok", minutes: 25, html: "<p>A vírus nem sejtes parazita: génanyaga DNS vagy RNS, amelyet fehérjetok, a kapszid vesz körül. Önálló anyagcseréje nincs, ezért csak gazdasejtben szaporodik, mégis örökít és alkalmazkodik, ami miatt az élő és élettelen határán áll. A litikus ciklusban a gazda mechanizmusait használja saját részeinek előállítására, majd a sejt felrobban, és új vírusok szabadulnak ki. A lizogén ciklusban a vírus DNS-e beépül a gazda génanyagába, és ott lappang; később aktiválódhat. A retrovírusok RNS génanyagukat DNS-sé írják át, majd beépülnek.</p><p>A prion fehérje, de nincs nukleinsava. Kóros konformációja más, normális fehérjéket is át tud alakítani, így halmozódik fel az idegrendszerben; ilyen a szivacsos agyvelőgyulladás. A vírustól abban különbözik, hogy nem tartalmaz genetikai anyagot, mégis fertőző.</p><h4>Baktériumok</h4><p>A baktériumok prokarióta sejtek: nincs valódi sejtmagjuk és membrános organellumuk, DNS-ük a sejtplazmában és plazmidokban található. Méretük kicsi, szaporodásuk gyors, ezért populációik pillanatok alatt alkalmazkodnak. Anyagcseréjük rendkívül változatos: a kemoheterotrófok szerves anyagot igényelnek, a fotoautotrófok fénnyel, a kemoautotrófok kémiai energiával építkeznek. A nitrifikáló baktériumok ammóniából nitritet, majd nitrátot hoznak létre, a denitrifikálók nitrátból molekuláris nitrogént, a nitrogénkötők pedig levegőbeli nitrogént kötnek meg. A tejsavbaktériumok tejsavas erjedést végeznek.</p><p>A génátadás módjai a transzformáció, a konjugáció és a plazmidátadás, amelyeket rekombináció követ. Ezért terjedhet gyorsan az antibiotikum-rezisztencia: az antibiotikum nem mutációt okoz, hanem kiválogatja az amúgy is rezisztens változatokat. A mikrobiom emésztésben és védelemben betöltött szerepe fontos, a kórokozók toxinjai és a fertőtlenítés pedig külön kérdés.</p>" },
      ],
      examTips: ["A rezisztenciát a szelekcióval magyarázd, nem az antibiotikum „okozta” mutációval.", "A vírus és a baktérium kezelésének különbségét a felépítésből vezettesd le."],
      keyTerms: [
        { term: "lizogén ciklus", def: "A vírus génanyagának a gazdasejt génanyagába történő beépülése." },
        { term: "plazmid", def: "Kis, kör alakú DNS-molekula a baktériumban, amely gyakran rezisztenciagéneket hordoz." },
        { term: "endoszimbiózis", def: "Az az elmélet, amely szerint egyes organellumok egykor önálló baktériumok voltak." },
      ],
      flashcards: [
        { id: "bio-em-k16", q: "Miért állnak a vírusok az élő és élettelen határán?", a: "Nincs saját anyagcseréjük és sejtszerkezetük, de örökítenek és alkalmazkodnak." },
        { id: "bio-em-k17", q: "Mi a prion?", a: "Kóros konformációváltozású fehérje, amely fertőzőképes." },
        { id: "bio-em-k18", q: "Milyen génátadási módjai vannak a baktériumoknak?", a: "Transzformáció, konjugáció, rekombináció, plazmidátadás." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p11", type: "text", q: "Miért terjed az antibiotikum-rezisztencia?", answer: "Mert az antibiotikum szelektálja az amúgy is ritka rezisztens változatokat.", explain: "A mutáció véletlen, az antibiotikum csak előnyben részesíti a rezisztens egyedeket.", source: "2024 követelmény – 3.1-3.2" },
        { id: "bio-em-p12", type: "text", q: "Milyen szerepük van a nitrifikáló baktériumoknak?", answer: "Ammóniát nitritté, majd nitráttá alakítanak, energiát nyernek belőle.", explain: "Ezzel a növények számára felvehető nitrogénformát hoznak létre.", source: "2024 követelmény – 3.2" },
      ]
    },
    "bio-eukariotak-tobbsejtu": {
      intro: "Az eukarióta sejt bonyolultabb felépítésű, mint a prokarióta. Emelt szinten a többsejtűség kialakulása és a fejlődési ciklusok is megjelennek.",
      sections: [
        { id: "bio-em-07-a", title: "Egysejtű eukarióták és többsejtű szerveződés", minutes: 30, html: "<p>A prokarióta sejtnél bonyolultabb felépítésű, belsőleg tagolt eukarióta sejtben valódi sejtmag, mitokondrium és más organellumok találhatók. Az egysejtű eukarióták ezt a felépítést önálló egyedként hasznosítják. Az óriás amőba állába nyújtja ki a sejtplazmáját, amellyel mozog és táplálékot vesz fel; emésztő űröcskéiben hidrolitikus enzimek dolgoznak. A papucsállatka csillókkal úszik, táplálékát sejtszáján át veszi fel, édesvízi környezetben pedig lüktető űröcskével pumpálja ki a beáramló vizet. A zöld szemesostoros kloroplasztissal fotoszintetizál, szemfoltjával a fény irányát érzékeli, ostorral mozog.</p><h4>Többsejtűség és szerveződés</h4><p>A többsejtűség többször, egymástól függetlenül alakult ki. A sejttársulás csak ideiglenes együttműködés, a sejtfonal már tartós kapcsolat, a teleptestben a sejtek együttműködnek, de még nem alkotnak valódi szöveteket. Az álszövetben a sejtek hasonlítanak a szövetekre, de nem minden sejtük specializálódott; ilyen a szivacsok testfelépítése. A valódi szövetekben a differenciálódott sejtek közös feladatot látnak el.</p><h4>Gombák és növényi ciklusok</h4><p>A gombák hifákból álló micéliummal rendelkeznek, spórákkal szaporodnak. Lebontókként anyagforgalmat hajtanak végre, parazitákként gazdát károsítanak, szimbiontákként pedig előnyt adnak. A zuzmó gomba és alga vagy cianobaktérium szimbiózisa: a gomba vizet és ásványi anyagot ad, az alga fotoszintézissel szerves anyagot. A gyilkos galóca fogyasztása életveszélyes, feltételezett gyógyhatása nem igazolt.</p><p>A mohák és páfrányok kétszakaszos egyedfejlődése van. A haploid gametofiton ivarsejteket hoz létre, amelyek zigótát eredményeznek; ebből diploid sporofiton fejlődik, amely meiózissal spórákat képez. A két nemzedék váltakozása biztosítja a genetikai változékonyságot és a terjedést.</p>" },
      ],
      examTips: ["A sejttípusokat mindig a sejtalkotók alapján jellemezd.", "A kétszakaszos fejlődésnél a haploid és diploid szakaszokat különítsd el."],
      keyTerms: [
        { term: "telepes szerveződés", def: "Olyan többsejtű szerveződés, ahol a sejtek nem differenciálódnak valódi szövetekké." },
        { term: "kétszakaszos egyedfejlődés", def: "Haploid és diploid nemzedék váltakozása, amely a mohákra és páfrányokra jellemző." },
        { term: "szimbiózis", def: "Két faj kölcsönösen előnyös együttélése." },
      ],
      flashcards: [
        { id: "bio-em-k19", q: "Mi a különbség a prokarióta és az eukarióta sejt között?", a: "Az eukariótának valódi sejtmagja és membrános organellumai vannak." },
        { id: "bio-em-k20", q: "Mi a zuzmó?", a: "Gomba és alga (vagy cianobaktérium) szimbiózisa." },
        { id: "bio-em-k21", q: "Mit jelent a haploid szakasz?", a: "Egy kromoszómakészlettel rendelkező sejtállapotot." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p13", type: "text", q: "Hogyan szabályozza a papucsállatka a víztartalmát?", answer: "Lüktető űröcskével pumpálja ki a felesleges vizet.", explain: "Édesvízi környezetben a víz folyamatosan beáramlik ozmózissal.", source: "2024 követelmény – 3.2-3.3" },
        { id: "bio-em-p14", type: "text", q: "Miért jó indikátor a zuzmó?", answer: "Mert nincs védő cuticule, és közvetlenül veszi fel a levegő szennyező anyagait.", explain: "Érzékenysége miatt a levegőminőség jelzőjeként használják.", source: "2024 követelmény – 3.3" },
      ]
    },
    "bio-szovetek-szervek": {
      intro: "A szövetek sejtek specializálódásával jönnek létre. Emelt szinten a növényi szállítószövetek és a növekedésszabályozás mechanizmusa is fontos.",
      sections: [
        { id: "bio-em-08-a", title: "Növényi és állati szövetek", minutes: 35, html: "<p>A növény teste osztódó és állandósult szövetekből épül fel. Az osztódó szövetek, például a csúcsmerisztémák folyamatosan hoznak létre új sejteket, amelyek később differenciálódnak. A bőrszövet véd, az alapszövet tárol és fotoszintetizál, a szállítószövet anyagokat továbbít. A rostacső elhalt, üreges sejtekből áll, és a vizet és ásványi ionokat szállítja felfelé; a vízszállító cső ugyanezt a feladatot látja el más szerkezettel. A rostasejt élő sejt, amely a szerves tápanyagokat szállítja, míg a rostacső melletti társsejtek a szállítást szabályozzák.</p><h4>Víz- és tápanyagszállítás</h4><p>A gyökérszőrök megnövelik a felvételi felületet. A gyökérnyomás és a levél elpárologtatása által létrehozott transzpirációs húzás együtt mozgatja a vizet a rostacsőben; ozmotikus nyomás hajtja a vizet a sejtek között. A levélen a gázcserenyílások, a sztómák két zárósejttel szabályozzák a szén-dioxid felvételét, az oxigén és vízgőz leadását. Nyitásukat a vízellátás, a fény és a növényi hormonok befolyásolják.</p><h4>Szaporodás és növekedés</h4><p>A virág a növény szaporodási szerve. A hímnős virágban porzó és termő is van, a váltivarú növényeken külön hím és női egyedek találhatók. A mikrospóra porzsákokban, a makrospóra a magkezdeményben fejlődik. A kettős megtermékenyítés során az egyik hímivarsejt a petesejttel egyesül, a másik a központi sejttel; így diploid zigóta és triploid endospermium keletkezik. A mag és a termés a terjedést szolgálja.</p><p>Az állatok hámszövete véd és felszív, az izomszövet mozgat, a kötő- és támasztószövet összeköt. A növekedést auxin szabályozza: serkenti a sejtnyúlást, és egyenlőtlen eloszlása irányítja a fény- és gravitációs növekedést. A rövidnappalos növények rövid, a hosszúnappalosak hosszú megvilágításnál virágoznak. A gyökérgumó és a kaktusz tüskéje szervmódosulás, az adott környezethez való alkalmazkodás.</p>" },
      ],
      examTips: ["A növényi szöveteknél mindig add meg a sejt élő vagy elhalt voltát.", "A növekedésszabályozásnál az auxin szerepét is említsd."],
      keyTerms: [
        { term: "osztódó szövet", def: "Olyan növényi szövet, amelyben a sejtek folyamatosan osztódnak." },
        { term: "rostacső", def: "Elhalt, üreges sejtekből álló szövet, amely vizet és ásványi sókat szállít." },
        { term: "auxin", def: "Növényi növekedésszabályozó anyag, amely többek között a sejtnyúlást befolyásolja." },
      ],
      flashcards: [
        { id: "bio-em-k22", q: "Melyik szövet szállítja a vizet a növényben?", a: "A rostacső (xylem)." },
        { id: "bio-em-k23", q: "Mi a különbség a rostacső és a rostasejt között?", a: "A rostacső elhalt sejtekből áll, a rostasejt élő." },
        { id: "bio-em-k24", q: "Mi a gázcserenyílás szerepe?", a: "A CO2 felvétele és az O2, illetve vízgőz leadása." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p15", type: "text", q: "Mit eredményez a kettős megtermékenyítés?", answer: "Egy diploid zigótát és egy triploid tápláló szövetet (endospermiumot).", explain: "Az egyik hímivarsejt a petesejttel, a másik a központi sejttel egyesül.", source: "2024 követelmény – 3.4" },
        { id: "bio-em-p16", type: "text", q: "Hogyan befolyásolja az auxin a növény növekedését?", answer: "Serkeni a sejtnyúlást, és részt vesz a fény- és gravitációirányú növekedésben.", explain: "Az auxin egyenlőtlen eloszlása eltérő növekedési sebességet okoz.", source: "2024 követelmény – 3.4" },
      ]
    },
    "bio-homeosztázis": {
      intro: "A homeosztázis a belső környezet viszonylagos állandósága. Emelt szinten a visszacsatolások és a hierarchikus rendszermodell értelmezése a cél.",
      sections: [
        { id: "bio-em-09-a", title: "Szabályozás és visszacsatolás", minutes: 25, html: "<p>A homeosztázis a belső környezet viszonylagos állandósága, nem merev változhatatlanság. A szabályozás során a rendszer a „kell” értéket hasonlítja össze a tényleges „van” értékkel. A különbség hibajelet hoz létre, amely visszacsatolást indít. A negatív visszacsatolás csökkenti az eltérést: ha a testhőmérséklet emelkedik, a hipotalamusz izzadást és értágulatot okoz, ha csökken, akkor érszűkületet és izomremegést. A pozitív visszacsatolás ezzel szemben felerősíti a folyamatot, például a véralvadásban vagy a szülés méhösszehúzódásaiban.</p><h4>Rendszerszemlélet</h4><p>Az emberi szervezet egymásba ágyazott alrendszerekből áll: sejtekből, szövetekből, szervekből és szervrendszerekből. Bementei a táplálék, az oxigén, a víz és az információ; kimenetei a szén-dioxid, a vizelet, a széklet, a hő és a mozgás. Az anyagellátó alrendszerbe az emésztés, a keringés és a kiválasztás, az információs alrendszerbe az ideg- és hormonrendszer, a védekezésbe az immunrendszer tartozik. Ezek nem külön működnek: a stressz hatására például hormonok, idegi jelek és immunfolyamatok együtt változnak, amit pszichoneuroimmunológiának nevezünk.</p><p>A „kell” érték élettani állapottól függően változhat. Lázban a hipotalamusz magasabb szintre állítja a hőmérsékletet, terhességben és tartós edzésben mások az igények. Az egészség ezért nemcsak a betegség hiánya, hanem fizikai, szellemi és társadalmi jólét.</p><p>A mindennapi életben a szűrővizsgálatok, az önvizsgálat és az orvosi ellátás segítenek a homeosztázis fenntartásában. Áramütés, eszméletlenség vagy vérzés esetén az elsősegély, a mentőhívás és az alapfokú újraélesztés életmentő. A sugárterhelés forrásainak ismerete és a kockázatok mérséklése szintén része a megelőzésnek.</p>" },
      ],
      examTips: ["A hőszabályozásnál és a vércukorszintnél is megjelenik a negatív visszacsatolás.", "A pozitív visszacsatolást például a véralvadásnál vagy a szülésnél említsd."],
      keyTerms: [
        { term: "homeosztázis", def: "A belső környezet viszonylagos állandósága a külső változások ellenére." },
        { term: "negatív visszacsatolás", def: "Olyan szabályozás, amely a kialakult eltérést csökkenti." },
        { term: "rendszerszemlélet", def: "A szervezet egymásba ágyazott alrendszerekként történő értelmezése." },
      ],
      flashcards: [
        { id: "bio-em-k25", q: "Mi a „kell” érték?", a: "A szabályozás által fenntartani kívánt optimális érték." },
        { id: "bio-em-k26", q: "Milyen példa van pozitív visszacsatolásra?", a: "A véralvadás vagy a méh összehúzódása a szülés alatt." },
        { id: "bio-em-k27", q: "Mi a mikrobiom szerepe?", a: "Hozzájárul az emésztéshez, az immunrendszer fejlődéséhez és a kórokozók elleni védelemhez." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p17", type: "text", q: "Mi történik, ha a test hőmérséklete a „kell” érték alá esik?", answer: "A hipotalamusz válaszol: vérerek szűkülnek, izomremegés indul meg.", explain: "Ez negatív visszacsatolás, amely visszaállítja az optimális hőmérsékletet.", source: "2024 követelmény – 4.1" },
        { id: "bio-em-p18", type: "text", q: "Miért változhat meg egy élettani „kell” érték?", answer: "Mert élettani állapottól függ, például terhesség, láz vagy edzés közben.", explain: "A homeosztázis nem statikus, hanem az aktuális igényekhez igazodik.", source: "2024 követelmény – 4.1" },
      ]
    },
    "bio-kultakaro-mozgas": {
      intro: "A bőr és a mozgásszervrendszer a külvilággal való kapcsolatot és a helyváltoztatást szolgálja. Emelt szinten a mechanikai összefüggések is megjelennek.",
      sections: [
        { id: "bio-em-10-a", title: "Bőr és izomműködés", minutes: 30, html: "<p>A bőr a külvilág és a belső környezet határán áll. Felháma több rétegből álló hám, amely folyamatosan megújul és véd a mechanikai hatások, a kórokozók és a kiszáradás ellen. Az irha kötőszövetből, erekből, idegvégződésekből, szőrtüszőkből és mirigyekből épül; itt találhatók a faggyúmirigyek és a verejtékmirigyek. A bőralja zsírszövetet tartalmaz, amely hőszigetelést és energiatárolást biztosít. A faggyú a bőr és a haj felszínét ápolja, a verejték párolgása hűt, és sókat, illetve karbamidot is kiválaszt.</p><p>A napozás hatására a bőr pigmenttermelése fokozódik, de a túlzott UV-sugárzás DNS-károsodást és bőrrákot okozhat. A megfelelő haj- és bőrápolás ezért nemcsak esztétikai, hanem egészségügyi kérdés.</p><h4>A mozgásszervrendszer</h4><p>A csontok és izmok együttmozgatják a testet. Az anatómiai síkok és tengelyek segítségével pontosan leírhatók a mozgások és a sérülések irányai. A vázizom izomfejjel, izomhasban és izompólyával kapcsolódik; inakkal tapad a csontokhoz. A hajlítás és feszítés egymással szemben működő izompárok eredménye: míg az egyik rövidül, a másik ellazul.</p><p>Az izomrostban a szarkomer a legkisebb összehúzódó egység. Aktin és miozin rostjai egymásra csúsznak, amihez ATP és Ca²⁺-ionok szükségesek. Az izomtónus folyamatos alacsony feszülése tartja fenn a testtartást; a szomatikus idegrendszer irányítja. A súlypont helyzete és a támaszfelület nagysága meghatározza az egyensúlyt.</p><div class=\"formula-block\">forgatónyomaték = erő × erőkar</div><p>Az emelő-elv szerint a hosszabb erőkar kisebb erővel is képes kiegyensúlyozni a terhet. A könyökízületnél a bicepsz rövid erőkarral hat, ezért nagyobb erőre van szükség. A hosszú ideig tartó aszimmetrikus terhelés, a gyenge izomtónus és a rossz tartás gerincferdülést okozhat. A törések, zúzódások és ínsérülések kezelése mellett a rendszeres, megfelelő testmozgás erősíti a csontokat és az izmokat, javítja az anyagcserét és a pszichés állapotot.</p>" },
      ],
      examTips: ["A bőr rétegeit és mirigyeit ábrán is gyakorold.", "Az emelő-elvnél mindig jelöld a támaszpontot és az erőkarokat."],
      keyTerms: [
        { term: "szarkomer", def: "Az izomrost legkisebb összehúzódó egysége, aktin és miozin rostokból." },
        { term: "izomtónus", def: "Az izom folyamatos, alacsony szintű feszülése, amely a testtartást fenntartja." },
        { term: "erőkar", def: "A támaszpont és az erő hatásvonala közötti merőleges távolság." },
      ],
      flashcards: [
        { id: "bio-em-k28", q: "Melyek a bőr rétegei?", a: "Felhám, irha, bőralja." },
        { id: "bio-em-k29", q: "Mi a szarkomer?", a: "Az izom összehúzódásának legkisebb szerkezeti egysége." },
        { id: "bio-em-k30", q: "Mit jelent az izomtónus?", a: "A folyamatos alacsony szintű izomfeszülés, ami a testtartást biztosítja." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p19", type: "text", q: "Miért alakul ki könnyen gerincferdülés?", answer: "Mert a hosszú ideig tartó aszimmetrikus terhelés és az izomtónus egyenlőtlensége elmozdítja a gerincet.", explain: "A póz, a súlypont és az izomerő aránya együtt határozza meg a terhelést.", source: "2024 követelmény – 4.2-4.3" },
        { id: "bio-em-p20", type: "text", q: "Hogyan működik egy emelő a könyökízületnél?", answer: "A könyök a támaszpont, a bicepsz által kifejtett erő rövid erőkarral, a teher hosszabb erőkarral hat.", explain: "Az erő és erőkar szorzata (forgatónyomaték) határozza az egyensúlyt.", source: "2024 követelmény – 4.3" },
      ]
    },
    "bio-taplalkozas": {
      intro: "A táplálkozás az anyag- és energiafelvételt jelenti. Emelt szinten a máj szerepe és a tápanyagok sejtekig vezető útja is megjelenik.",
      sections: [
        { id: "bio-em-11-a", title: "Emésztés, felszívás és szabályozás", minutes: 35, html: "<p>A táplálkozás az anyag- és energiafelvétel, amely a sejtek anyagcseréjét látja el. A tápanyagok közé szénhidrátok, lipidek, fehérjék, vitaminok, ásványi anyagok és víz tartoznak. A glikémiás index azt mutatja, milyen gyorsan és milyen mértékben emeli egy étel a vércukorszintet; alacsony érték esetén a glükóz lassabban szívódik fel.</p><h4>Az emésztés útjai</h4><p>A mechanikai emésztés a szájüregben kezdődik: a rágás megnöveli a felületet, a nyelv és a fogak keverik a táplálékot. A nyál amiláza már itt megkezdi a keményítő bontását. A garat és a nyelőcső perisztaltikával továbbítja a falatot. A gyomor savas környezete denaturálja a fehérjéket, a pepszin pedig peptidekre bontja őket.</p><p>A vékonybélben a hasnyálmirigy amilázt, lipázt és proteázokat, a bélfal pedig további enzimeket ad le. A máj epét termel, amelyet az epehólyag tárol és az epevezetéken át juttat a bélbe. Az epe nem enzim, hanem emulgálja a zsírokat, így növeli a lipáz hatásfelületét. A bélbolyhok és a rajtuk lévő mikrobolyhok hatalmas felszívet hoznak létre, ezért a felszívás hatékony.</p><h4>A felszívott anyagok sorsa</h4><p>A glükóz, az aminosavak, a víz és a legtöbb ásványi anyag a májkapuvénán át először a májba jutnak, ahol a máj raktároz, átalakít és méregtelenít. A zsírok nagy része a nyirokrendszerbe kerül, majd a véráramba jut. A vastagbél vizet és ionokat szív vissza, és a mikrobiom segítségével erjeszti a maradékot.</p><p>A hipotalamusz éhség-, jólakottság- és szomjúságérzetet szabályoz, többek között a vér glükóz- és inzulinszintjére, valamint a gyomor tágulására reagálva. Az alapanyagcsere a nyugalmi energiaigény, amelyet a pajzsmirigy hormonjai, az izomtömeg és a hőmérséklet befolyásolnak. A mennyiségi éhezésben kevés az energia, a minőségiben bizonyos tápanyagok hiányoznak; mindkettő rontja a fejlődést és az immunvédelmet.</p>" },
      ],
      examTips: ["A zsírok útja eltér a glükózétól: először a nyirokba, majd a vérbe kerülnek.", "Az éhség és jólakottság szabályozásában a hipotalamuszt említsd."],
      keyTerms: [
        { term: "glikémiás index", def: "Azt mutatja, milyen gyorsan emeli egy étel a vércukorszintet." },
        { term: "bélbolyh", def: "A vékonybél nyálkahártyájának ujjszerű kitüremkedése, amely megnöveli a felszívó felületet." },
        { term: "májkapuvéna", def: "Az az ér, amely a tápcsatornából felszívott anyagokat a májba szállítja." },
      ],
      flashcards: [
        { id: "bio-em-k31", q: "Mi a máj szerepe a zsíremésztésben?", a: "Epét termel, amely emulgálja a zsírokat, így növeli az enzimek hatásfelületét." },
        { id: "bio-em-k32", q: "Hová jut a felszívott glükóz először?", a: "A májkapuvénán át a májba." },
        { id: "bio-em-k33", q: "Mi az alapanyagcsere?", a: "A nyugalomban, éhgyomorra mért minimális energiaigény." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p21", type: "text", q: "Miért fontos a rágás az emésztésben?", answer: "Mert megnöveli a táplálék felületét, így az emésztőenzimek hatékonyabban dolgoznak.", explain: "A mechanikai emésztés előkészíti a kémiai emésztést.", source: "2024 követelmény – 4.4" },
        { id: "bio-em-p22", type: "text", q: "Mi a különbség a minőségi és mennyiségi éhezés között?", answer: "A mennyiségi éhezésben kevés az energia, a minőségiben hiányoznak bizonyos tápanyagok.", explain: "Például a fehérje- vagy vitaminhiány minőségi éhezés.", source: "2024 követelmény – 4.4" },
      ]
    },
    "bio-legzes-keringes-kivalasztas": {
      intro: "A légzés, a keringés és a kiválasztás együtt biztosítja a gáz- és folyadékhomeosztázist. Emelt szinten a fizikai és élettani részletek is megjelennek.",
      sections: [
        { id: "bio-em-12-a", title: "Gázcsere, vérkeringés és vizeletképzés", minutes: 45, html: "<p>A levegő az orrüregben melegszik és tisztul, majd a garaton, a gégen és a légcsőn át jut a hörgőkbe és a léghólyagokba. A hang a gége hangszalagjainak rezgéséből származik; magasságát a rezgésszám, erősségét az amplitúdó, színét a felharmonikusok aránya határozza meg.</p><h4>Gázcsere és szabályozás</h4><p>A gázcsere a léghólyagok kapillárisainál, parciális nyomásgradiens mentén történik: az oxigén a vérbe, a szén-dioxid a levegőbe kerül. A parciális nyomás a gázkeverék egy komponensének nyomásrésze; a légköri nyomás csökkenésével magas hegységben ez is kisebb, ezért csökken a vér oxigénfelvétele. A hemoglobin hemje köti meg az oxigént, a szaturáció a kötött oxigén arányát jelzi. Nyomásváltozás után keszonbetegség, tüdősérülésnél légmell alakulhat ki.</p><p>A belégzési ingert főleg a szén-dioxid és a pH változása váltja ki. A nyúltvelő és a híd automatikus szabályozást ad, az agykéreg akarati befolyást, a mechanoreceptorok pedig a túlfeszülést jelzik. Asztmában a hörgők szűkülnek, a dohány a csillókat károsítja.</p><h4>Vér és keringés</h4><p>A vér plazmából és sejtes elemekből áll; hematokrit, vérkép, alvadási idő és protrombin idő mutatja az állapotát. A szövetközti folyadékból nyirok lesz, amely a nyirokáramlással tér vissza a vérbe. A szív pitvarai fogadják, kamrái kinyomják a vért; a billentyűk akadályozzák a visszaáramlást. A szívciklus összehúzódásból és ellazulásból áll, az ingerület a szinuszcsomóban keletkezik, és a pitvar-kamrai csomón át terjed. A vérnyomást a szív teljesítménye és az érellenállás határozza meg.</p><h4>Vizeletképzés</h4><p>A nefron vesetestecskéjében szűrlet képződik, majd a vesecsatornában visszaszívás és elválasztás történik. Az ADH a víz, az aldoszteron a nátrium visszaszívását fokozza. A vizelet összetételének vizsgálata, a vesekő és a művesekezelés a kiválasztás rendszerébe tartoznak.</p>" },
      ],
      examTips: ["A parciális nyomás mindig a gázkeverék adott komponensére vonatkozik.", "A vizeletképzésnél a szűrés, visszaszívás és elválasztás sorrendjét tartsd."],
      keyTerms: [
        { term: "parciális nyomás", def: "A gázkeverék egyik komponensének a teljes nyomásból való részesedése." },
        { term: "szívciklus", def: "A szív összehúzódásának és ellazulásának ismétlődő sorozata." },
        { term: "nefron", def: "A vese legkisebb működési egysége, a vesetestecskéből és a vesecsatornából áll." },
      ],
      flashcards: [
        { id: "bio-em-k34", q: "Mi határozza meg a gázcsere irányát?", a: "A parciális nyomás különbsége a levegő és a vér között." },
        { id: "bio-em-k35", q: "Hol keletkezik a szív ingerülete?", a: "A szinuszcsomóban." },
        { id: "bio-em-k36", q: "Mit szabályoz az ADH?", a: "A vesecsatornák vízvisszaszívását, így a vizelet mennyiségét." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p23", type: "text", q: "Miért csökken a vér oxigénfelvétele magas hegységben?", answer: "Mert a légköri nyomás és ezzel az oxigén parciális nyomása is kisebb.", explain: "A kisebb nyomásgradiens miatt kevesebb oxigén jut be a vérbe.", source: "2024 követelmény – 4.5" },
        { id: "bio-em-p24", type: "text", q: "Mi történik a vesetestecskében?", answer: "A vérplazma egy része leszűrődik a Bowman-tokba.", explain: "A szűrletben víz, ionok, glükóz és karbamid van, de nincs vérsejt és nagy fehérje.", source: "2024 követelmény – 4.7" },
      ]
    },
    "bio-szabalyozas-immun": {
      intro: "Az ideg-, hormon- és immunrendszer közös célja a belső egyensúly fenntartása. Emelt szinten a szinapszis, az érzékszervi jelátvitel és az immunválasz részletei is fontosak.",
      sections: [
        { id: "bio-em-13-a", title: "Jelátvitel, hormonok és immunválasz", minutes: 50, html: "<p>Az idegrendszer gyors jeleket, a hormonrendszer lassabb, de tartósabb szabályozást ad. Az idegsejt sejttestéből dendritek indulnak a jelek fogadására, az axon pedig távoli sejtekhez vezeti az ingerületet. A szürkeállomány sejttesteket, a fehérállomány myelinhüvelyes pályákat tartalmaz.</p><h4>Szinapszis és érzékszervek</h4><p>A kémiai szinapszis preszinaptikus végfácskából, szinaptikus résből és posztzinaptikus membránból áll. A jelátvivő anyag csak egy irányba terjed, és a receptorokhoz kötve serkentő vagy gátló választ okoz. Az elektromos szinapszis közvetlenül kapcsolja a sejteket. Drogok hatására az átvitel megszakadhat; a tolerancia és az addikció a receptorok átalakulásán alapul. Gliasejtek támasztják és védik az idegsejteket; szklerózis multiplexben a myelin károsodik.</p><p>A receptorok megfelelő ingerre specializálódtak. A pálcikák rodopszinja fény hatására bomlik le, és retinal-változás indít jelet; a csapok a színlátást szolgálják. A hallócsonkok mechanikai rezgést közvetítenek a belső fül felé, ahol a folyadék hulláma serkenti a receptorsejteket. A szaglás és az ízlelés kémiai érzékszervek.</p><h4>Hormonok és immunitás</h4><p>A belső elválasztású mirigyek hormonjai a vér útján jutnak a célsejtek receptoraihoz. Az inzulin és a glukagon a vércukorszintet, a pajzsmirigy hormonjai az anyagcserét szabályozzák. Az 1-es típusú cukorbetegségben inzulinhiány, a 2-esben inzulinrezisztencia áll fenn; a gigantizmus és az akromegália növekedésihormon-túltermelés.</p><p>A védelem fizikai és kémiai gátakkal, a mikrobiommal és az immunrendszerrel működik. A természetes válasz nem specifikus, az adaptív specifikusan felismeri az antigéneket és memóriát hoz létre. A kettős felismerés során a sejt a saját és az idegen jeleket egyaránt értékeli. A láz, az allergia és a fertőzés az immunválasz különböző formái; a közösségi védettség az alap szaporodási rátától, R₀-tól függ. Az AB0- és Rh-vércsoportok a vérátömlesztésnél és az anyai Rh-érzékenyítésnél döntők. A stressz, az Alzheimer- és a Parkinson-kór szintén az ideg- és immunfolyamatok kapcsolódását mutatják.</p>" },
      ],
      examTips: ["A kémiai szinapszisnál mindig említsd a preszinaptikus és posztzinaptikus elemet.", "Az immunválasznál különítsd el a természetes és az adaptív mechanizmust."],
      keyTerms: [
        { term: "szinapszis", def: "Az idegsejtek közötti kapcsolat, ahol az információ átadódik." },
        { term: "hormon", def: "A belső elválasztású mirigyek által termelt jelzőmolekula, amely a vér útján jut el a célsejthez." },
        { term: "adaptív immunválasz", def: "Specifikus, tanulóképes védelem, amely memóriasejteket is létrehoz." },
      ],
      flashcards: [
        { id: "bio-em-k37", q: "Mi a különbség a kémiai és az elektromos szinapszis között?", a: "A kémiai jelátvivő anyagot használ, és szinaptikusan egyirányú, az elektromos közvetlenül kapcsolja a sejteket." },
        { id: "bio-em-k38", q: "Mi a rodopszin szerepe?", a: "A pálcikák fényérzékeny pigmentje, amely fény hatására megváltozik." },
        { id: "bio-em-k39", q: "Mi az Rh-érzékenyítés?", a: "Az Rh-negatív anya szervezetének immunválasza Rh-pozitív magzat ellen." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p25", type: "text", q: "Miért egyirányú a kémiai szinapszis átadása?", answer: "Mert a jelátvivő anyagot csak a preszinaptikus fél engedi ki, és a receptorok a posztzinaptikus oldalon vannak.", explain: "Ez biztosítja az idegrendszer irányított információáramlását.", source: "2024 követelmény – 4.8" },
        { id: "bio-em-p26", type: "text", q: "Hogyan különbözik az 1-es és 2-es típusú cukorbetegség?", answer: "Az 1-es típusban nincs inzulintermelés, a 2-esben a sejtek érzéketlenek az inzulinra.", explain: "Előbbi autoimmun, utóbbi életmóddal és genetikai hajlammal is összefügg.", source: "2024 követelmény – 4.8" },
      ]
    },
    "bio-szaporodas": {
      intro: "A szaporodás és az egyedfejlődés során a géninformáció megvalósulása és a környezeti hatások egyaránt szerepet játszanak. Emelt szinten a nem meghatározottság és a szűrési módszerek is megjelennek.",
      sections: [
        { id: "bio-em-14-a", title: "Ivarsejtek, megtermékenyítés, fejlődés", minutes: 25, html: "<p>Az emberi szaporodás során a petesejt és a hímivarsejt meiózissal keletkeznek, így haploidok. A női nemi szervek közé a petefészek, a petevezeték, a méh és a hüvely tartozik; a férfiaké a here, a mellékhere és az ondóvezető. Az elsődleges nemi jellegek a nemi szervek, a másodlagosak például a szőrzet, a hang és a testarányok, amelyeket a hormonok alakítanak ki.</p><h4>Megtermékenyítés és korai fejlődés</h4><p>A hímivarsejtek kemotaxis révén jutnak a petesejt közelébe, és csak kapacitáció után képesek a fúzióra. A megtermékenyítéskor a két haploid mag egyesül, és diploid zigóta keletkezik. A zigóta barázdálódással szedercsírává, majd hólyagcsírává alakul; ez utóbbi ágyazódik be a méh nyálkahártyájába. A méhlepényben anyai és magzati erek közel kerülnek egymáshoz, de a vér nem keveredik közvetlenül; a gázok, tápanyagok és hulladékok diffúzióval vagy aktív transzporttal cserélődnek. Ez immunológiai szempontból is fontos, mert a magzat genetikailag idegen az anya szervezetére.</p><h4>Fejlődés és nem meghatározottság</h4><p>A magzatburkok és a magzatvíz védik a fejlődő egyedet. A szülés után a posztembrionális fejlődésben a növekedés, a fogváltás, a mozgások, a beszéd és a nemi érés egymásra épül. Az egy- és kétpetéjű ikrek genetikai azonossága eltér: az egy petéből születettek azonos génállományúak, a két petéből születettek nem.</p><p>A nem meghatározottság több szinten értelmezhető: kromoszomális, ivarmirigy általi és fenotípusos nem. Eltérés esetén ezek nem feltétlenül esnek egybe. A nőgyógyászati és terhességi szűrővizsgálatok, a családtervezés, a meddőség kezelése, a terhesgondozás és a szoptatás mind a reproduktív egészség részei.</p>" },
      ],
      examTips: ["A magzati és anyai keringés kapcsolatánál említsd a immunológiai jelentőséget is.", "Az ikrek genetikai eredetét mindig a petesejtek számából vezettesd le."],
      keyTerms: [
        { term: "kemotaxis", def: "A hímivarsejt irányított mozgása a petesejt által kibocsátott kémiai jelek felé." },
        { term: "beágyazódás", def: "A hólyagcsíra megkapaszkodása a méh nyálkahártyájában." },
        { term: "méhlepény", def: "Az anya és a magzat közötti anyagcsere-szerv, amely nem engedi közvetlenül keveredni a vért." },
      ],
      flashcards: [
        { id: "bio-em-k40", q: "Mi a kapacitáció?", a: "A hímivarsejt megtermékenyítésre alkalmassá válása a női nemi szervben." },
        { id: "bio-em-k41", q: "Mikor történik a beágyazódás?", a: "A hólyagcsíra állapotában, a méh nyálkahártyáján." },
        { id: "bio-em-k42", q: "Miben különböznek az egy- és kétpetéjű ikrek?", a: "Az egy petéből születettek genetikailag azonosak, a két petéből születettek nem." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p27", type: "text", q: "Miért nem keveredik közvetlenül az anyai és a magzati vér?", answer: "Mert a méhlepényben hártya választja el őket, és diffúzióval, aktív transzporttal történik az anyagcsere.", explain: "Ez védi a magzatot, például az Rh-inkompatibilitás esetén mégis kialakulhat immunválasz.", source: "2024 követelmény – 4.9" },
        { id: "bio-em-p28", type: "text", q: "Mit vizsgálnak a terhességi szűrővizsgálatok?", answer: "A magzat fejlődését, genetikai rendellenességek kockázatát és az anya egészségi állapotát.", explain: "Például ultrahanggal és biokémiai tesztekkel.", source: "2024 követelmény – 4.9" },
      ]
    },
    "bio-populacio-eletkozseg": {
      intro: "A populáció egy faj egyedeinek összessége egy adott területen. Emelt szinten az életstratégiák, a niche és a közösségi változások értelmezése is szerepel.",
      sections: [
        { id: "bio-em-15-a", title: "Populáció és kölcsönhatások", minutes: 35, html: "<p>A populáció egy faj egyedeinek összessége egy adott térben és időben. Jellemzői az egyedszám, a sűrűség, a kor- és nemi arány, valamint a térbeli eloszlás. A korfák három fő típusa a növekedő, a stabil és a csökkenő populáció: a sok fiatal egyed növekedést, a kiegyenlített arány stabilitást, a sok idős egyed csökkenést jelez.</p><h4>Környezeti tényezők és stratégiák</h4><p>A környezeti tényezők közé tartoznak az abiotikus hatások, például a hőmérséklet, a víz, a fény és a talaj, valamint a biotikus kapcsolatok. A tűrőképesség határozza meg, melyik tartományban képes egy faj élni; a legmagasabb vagy legalacsonyabb értéknél a populáció növekedése korlátozódik. A minimum-elv szerint a leghiányosabb tényező korlátoz leginkább. Az r-stratégisták sok utódot hoznak létre, gyorsan fejlődnek, és instabil környezetben előnyösek; a K-stratégisták kevesebb, gondozott utódot nevelnek, és stabil környezetben versenyképesek.</p><h4>Fajok közötti kapcsolatok</h4><p>A verseny mindkét fajnak hátrányos, ha ugyanazt a korlátozó erőforrást használják. A Gauze-elv szerint két faj nem marad tartósan ugyanabban a niche-ben; vagy az egyik kiszorul, vagy a szerepük elkülönül. A niche nem azonos az élőhellyel: magába foglalja a táplálkozást, az aktivitási időt és a szerepet. A ragadozás és a parazitizmus egyik fajnak előnyös, másiknak hátrányos, de a parazita általában nem öli meg gazdáját. A mutualizmus kölcsönös előny, a kommenszalizmus az egyiknek előny, a másiknak közömbös.</p><p>Az életközösség fajösszetétele időben változik. A szukcesszió irányított átalakulás, például egy erdőirtás után gyomok, majd cserjék, végül erdő alakul ki. A degradáció ezzel ellentétes folyamat. A stabilitást a fajok száma, a táplálékháló bonyolultsága és a regeneráció határozza meg; az aszpektus az évszakos, a szintezettség a térbeli tagolódást jelenti. A hazai élőhelyek, a gyomnövények és az ökológiai mutatók, például a zuzmók, segítenek a környezet változásainak felismerésében, akárcsak a tájidegen fajok terjedése.</p>" },
      ],
      examTips: ["A korfák alapján következtethetsz a populáció jövőjére.", "A niche nem azonos az élőhellyel: a faj szerepét is jelenti."],
      keyTerms: [
        { term: "koreloszlás", def: "A populáció egyedeinek megoszlása korcsoportok szerint." },
        { term: "niche", def: "A faj életmódja, erőforrás-használata és szerepe az ökoszisztémában." },
        { term: "szukcesszió", def: "Az életközösség fajösszetételének irányított, időbeli változása." },
      ],
      flashcards: [
        { id: "bio-em-k43", q: "Mit mutat egy koreloszlás?", a: "A populáció korcsoportjainak arányát és várható trendjét." },
        { id: "bio-em-k44", q: "Mit mond ki a minimum-elv?", a: "Azt, hogy a leghiányosabb környezeti tényező korlátozza leginkább a populációt." },
        { id: "bio-em-k45", q: "Mi az ökológiai stabilitás?", a: "A közösség képessége a zavarás utáni visszaállásra." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p29", type: "text", q: "Milyen korfák mellett növekszik egy populáció?", answer: "Ha sok a fiatal egyed és kevés az idős.", explain: "A fiatal korosztály nagy aránya növekedési trendet jelez.", source: "2024 követelmény – 5.1" },
        { id: "bio-em-p30", type: "text", q: "Miért nem élhetnek két különböző faj tartósan ugyanabban a niche-ben?", answer: "Mert a verseny során az egyik kiszorítja a másikat vagy szerepet vált.", explain: "Ez a Gauze-elv (kompetitív kizárás) lényege.", source: "2024 követelmény – 5.1" },
      ]
    },
    "bio-okoszisztema-kornyezet": {
      intro: "Az ökoszisztéma anyagot keringtet és energiát vezet át. Emelt szinten a produkció, a körforgások és a fenntarthatósági mutatók is megjelennek.",
      sections: [
        { id: "bio-em-16-a", title: "Anyagforgalom, energiaáramlás, környezetvédelem", minutes: 40, html: "<p>Az ökoszisztéma az életközösség és az élettelen környezet együttese. A termelők szervetlen anyagokból szerves anyagot építenek, a fogyasztók más szervezeteket használnak fel, a lebontók pedig a maradványokat ásványi anyagokká alakítják. Az anyag így kering, az energia viszont egyirányúan áramlik a napfénytől a termelőkön át a fogyasztókig, és minden átalakuláskor hővé alakul. Ezért kevesebb biomassza jut a ragadozókhoz, mint a növényekhez.</p><h4>Produkció és körforgások</h4><p>A biológiai produkció az időegység alatt létrehozott biomassza mennyisége. A bruttó produkció a teljes szervesanyag-termelés, a nettó a saját légzés után maradó rész. A szénkörforgásban a fotoszintézis köti meg a szén-dioxidot, a légzés és a lebontás visszaadja. A nitrogénkörforgás lépései a nitrogénkötés, az ammóniásodás, a nitrifikáció és a denitrifikáció; a növények elsősorban nitrát- és ammóniumionokat vesznek fel. A peszticidek és a túlzott műtrágyázás felborítják ezeket az egyensúlyokat.</p><h4>Veszélyek és fenntarthatóság</h4><p>A biodiverzitás genetikai, faj- és ökológiai szinten is értelmezhető. A genetikai sokféleség a populáció alkalmazkodóképességét, a fajdiverzitás a közösség stabilitását, az ökológiai diverzitás az élőhelyek változatosságát jelenti. A természetes erőforrások megújulókra és nem megújulókra oszlanak; a fenntarthatóság a gazdasági, társadalmi és környezeti célok összeegyeztetését jelenti. Az ökológiai lábnyom azt mutatja, mekkora terület szükséges egy ember erőforrás-fogyasztásához és hulladékának elnyeléséhez.</p><p>A levegőszennyezés forrásai között szerepelnek a kén- és nitrogén-oxidok, amelyek H₂SO₃, H₂SO₄, HNO₂, HNO₃ és H₂CO₃ formájában savas esőt okoznak. A vizeket a tápanyagok, a peszticidek és az ipari szennyezők terhelik, öntisztulásuk korlátos. A talaj humusza a lebontás eredménye; a talajerózió ezt a termékeny réteget veszíti el. A hulladékkezelés, a nemzeti parkok, a Gaia-elmélet és a megújuló energiaforrások mind a hosszú távú fennmaradás kérdései.</p>" },
      ],
      examTips: ["Az energiaveszteséget mindig a táplálkozási szintek számával indokolod.", "A savas eső mögött a kén- és nitrogén-oxidok állnak."],
      keyTerms: [
        { term: "biológiai produkció", def: "Az ökoszisztéma által adott idő alatt létrehozott biomassza mennyisége." },
        { term: "biodiverzitás", def: "Az élővilág sokfélesége genetikai, faj- és ökológiai szinten." },
        { term: "ökológiai lábnyom", def: "Egy ember vagy közösség által elfogyasztott erőforrások és keletkeztetett hulladék mértéke." },
      ],
      flashcards: [
        { id: "bio-em-k46", q: "Miért csökken az energia a táplálékláncban?", a: "Mert minden átalakuláskor energia vész el hő formájában." },
        { id: "bio-em-k47", q: "Mit jelent a denitrifikáció?", a: "Nitrátból molekuláris nitrogén képződését anaerob baktériumok által." },
        { id: "bio-em-k48", q: "Melyek a biodiverzitás szintjei?", a: "Genetikai, faj- és ökológiai diverzitás." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p31", type: "text", q: "Miért kevesebb biomassza jut a ragadozóknak, mint a növényeknek?", answer: "Mert a táplálkozási szintek között energiaveszteség történik.", explain: "A felvett energia egy része anyagcserére, hőtermelésre és hulladékra fordítódik.", source: "2024 követelmény – 5.4" },
        { id: "bio-em-p32", type: "text", q: "Hogyan járul hozzá a talajerózió a környezeti problémákhoz?", answer: "Elveszik a termékeny humuszréteg, és a lemosott anyag szennyezi a vizeket.", explain: "A növénytakaró eltávolítása felgyorsítja a folyamatot.", source: "2024 követelmény – 5.5" },
      ]
    },
    "bio-genetika": {
      intro: "A gén információja DNS-ben tárolódik, és fehérjén keresztül valósul meg. Emelt szinten a molekuláris folyamatok és az öröklődési minták részletei is megjelennek.",
      sections: [
        { id: "bio-em-17-a", title: "Génműködés és öröklődés", minutes: 45, html: "<p>A gén a DNS egy szakasza, amely egy RNS vagy fehérje információját hordozza. A DNS két szála antiparallelisan, komplementeren kapcsolódik: A-T és G-C párokkal. A nukleotidokat észterkötés köti össze, a bázisok purin- vagy pirimidinvázúak.</p><h4>A géninformáció áramlása</h4><p>A replikációban a szálak szétválnak, és mindegyik új komplementer szál mintája lesz. A transzkripció során mRNS készül a génről, amely a magból a citoplazmába kerül. A transzláció a riboszómán zajlik: a mRNS kodonjai alapján a tRNS aminosavakat szállít, és peptidkötések jönnek létre. A genetikai kód degenerált, így több kodon is jelölhet ugyanazt az aminosavat.</p><h4>Mutációk és génműködés</h4><p>A mutáció a génanyag tartós változása. Lehet génmutáció, kromoszómaszerkezeti változás vagy genommutáció. Spontán is keletkezhet, de UV-sugárzás, vegyi anyagok és vírusok is mutagének; hatásuk rákkeltő lehet. A sarlósejtes vérszegénységet egy báziscsere okozza, az albinizmus és a fenilketonúria enzimhiánnyal jár.</p><p>Az őssejtek még több irányba differenciálódhatnak, a differenciált sejtek csak bizonyos géneket expresszálnak. A daganatsejtek növekedési génhálózatai hibásak. A penetrancia azt mutatja, hogy egy allél megjelenik-e a fenotípusban, az expresszivitás a hatás erősségét jelzi.</p><h4>Öröklődési minták</h4><p>A diploid egyed két allélt hordoz egy génre: a homozigóta azonosakat, a heterozigóta különbözőket. A domináns allél egy példányban is megjelenik, a recesszív csak kettőben. Mendel első törvénye a hibridek egységességéről, a második az allélpárok szétválásáról, a harmadik a különböző génpárok független hasadásáról szól. A keresztezések arányai valószínűségek, amelyeket modellkísérletekben összehasonlítanak a mért adatokkal.</p><p>A szabályoktól való eltérések: nem teljes dominancia, kodominancia, többgénes mennyiségi öröklődés, környezeti hatás, kapcsoltság és nemi kromoszómához kötött öröklődés. Ezeknél a fenotípus és a genotípus kapcsolata nem egyértelmű.</p>" },
      ],
      examTips: ["A genotípust mindig allélpárokkal írd le.", "A transzkripció és transzláció helyét és termékét különítsd el."],
      keyTerms: [
        { term: "replikáció", def: "A DNS megkettőződése a sejtciklus S szakaszában." },
        { term: "mutáció", def: "A genetikai anyag tartós, örökíthető megváltozása." },
        { term: "heterozigóta", def: "Olyan egyed, amely egy adott génre két különböző allélt hordoz." },
      ],
      flashcards: [
        { id: "bio-em-k49", q: "Mi a transzkripció terméke?", a: "RNS-molekula, jellemzően hírvivő RNS." },
        { id: "bio-em-k50", q: "Hol történik a transzláció?", a: "A riboszómán, a citoplazmában." },
        { id: "bio-em-k51", q: "Mi a penetrancia?", a: "Az a valószínűség, hogy egy génallél a fenotípusban egyáltalán megjelenik." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p33", type: "text", q: "Egy heterozigóta Aa egyed önmagával kereszteződik. Milyen genotípusarány várható?", answer: "1 AA : 2 Aa : 1 aa", explain: "A Mendel-féle hasadási arány a két allél véletlen kombinációjából adódik.", source: "2024 követelmény – 6.1-6.2" },
        { id: "bio-em-p34", type: "text", q: "Mi történik, ha egy mutáció a haemoglobin béta-láncát érinti?", answer: "Sarlósejtes vérszegénység alakulhat ki.", explain: "Egyetlen aminosavcsere megváltoztatja a fehérje térszerkezetét és a vörösvérsejt alakját.", source: "2024 követelmény – 6.1" },
      ]
    },
    "bio-evolucio": {
      intro: "Az evolúció a populációk genetikai összetételének változása az időben. Emelt szinten a mechanizmusok, a bizonyítékok és a biotechnológiai, etikai kérdések is szerepelnek.",
      sections: [
        { id: "bio-em-18-a", title: "Darwin és a szelekció típusai", minutes: 6, html: "<p>Darwin elmélete szerint a fajok nem változhatatlanok: a populációk génjei és fenotípusai az időben fokozatosan módosulnak. A galápagosi pintek csőralakjai és a földrészek hasonló, de eltérő élőlényei arra utaltak, hogy a fajok közös ősökből származnak. A következtetés lépései: a túlszaporodás miatti létért folytatott küzdelem, az örökölhető változékonyság, és az, hogy a környezethez jobban illő egyedek több utódot hagynak. Ezt nevezzük természetes kiválogatódásnak. A rátermettség nem pusztán erőt vagy hosszú életet jelent, hanem azt, hogy egy genotípus milyen sikeresen adja át génjeit a következő generációnak.</p><h4>A szelekció típusai</h4><ul><li>Stabilizáló szelekció: a középső fenotípus előnyös, a szélsőségek hátrányosak; ilyen a születési tömeg optimális tartománya.</li><li>Irányító szelekció: a megváltozott környezetben az egyik véglet kerül előnybe, például a koromos erdőkben a sötét színű pillangók.</li><li>Szakadékosztó szelekció: a két szélsőség előnyös, a köztes fenotípus hátrányos, ami divergens evolúcióhoz vezethet.</li><li>Szexuális szelekció: a párválasztás vagy a rivalizálás jutalmaz bizonyos vonásokat, például a páva díszes faroktollait.</li><li>Mesterséges szelekció: az ember célzatosan tenyészt, így alakultak ki a háziállat-fajták és a kultivárok.</li></ul><p>A szelekció nem az egyes egyedeket javítja, hanem a populáció génfrekvenciáit változtatja. A mutáció véletlenül hoz létre új allélokat, a szelekció pedig nem véletlenszerűen rendezi őket. A használat és a nem használat nem magyarázza az alkalmazkodást: a zsiráf hosszú nyaka azért terjedt el, mert a hosszabb nyakú egyedek több utódot nemzettek. A környezeti nyomás nem irányítja a mutációt, csak eldönti, melyik változat marad fenn; az evolúció ezért nem tervszerű, hanem utólag magyarázható folyamat.</p><div class=\"callout\">Az evolúció kritériumai: örökölhető változékonyság, eltérő utódszám és időbeli változás. Ezek populációszinten teljesülnek, nem egyeden belül.</div>" },
        { id: "bio-em-18-b", title: "Bizonyítékok, filogenezis és evolúciós fa", minutes: 6, html: "<p>Az evolúciót több, egymástól független bizonyítékcsoport támasztja alá. Az őslénytan a rétegekben egymásra következő formákat és átmeneti alakokat mutat, például a halról a szárazföldi gerinces felé vezető lépéseket. Az összehasonlító anatómia a homológ szerveket vizsgálja: az ember karja, a denevér szárnya és a bálna úszója más feladatot lát el, mégis ugyanabból az ősstruktúrából ered. Az embriológia hasonló korai fejlődési szakaszokat tár fel, a biogeográfia pedig azt magyarázza, hogyan jöttek létre endemikus fajok a szigeteken. A molekuláris biológia DNS- és fehérjeszekvenciákat hasonlít össze.</p><h4>Homológia, analógia, evolúciós fa</h4><p>A homológia közös eredetet jelent, ezért az evolúciós fa rokonsági kapcsolatokat ábrázol. Az analógia csak hasonló funkciót és felületi hasonlóságot jelent: a madár és a rovar szárnya egyaránt repülésre szolgál, de nem közös őstől származik. A konvergens evolúcióban távoli rokon fajok hasonló környezeti nyomás miatt válnak hasonlóvá, míg a divergens evolúcióban egy közös ős utódai különböző irányba fejlődnek. A fa ágai nem lépcsőfokok, hanem elágazások: minden ma élő faj egyformán hosszú fejlődési úton van.</p><figure class=\"theory-figure\"><img src=\"assets/img/6.3_Evolucio_p03_1.jpg\" alt=\"Evolúciós fa és homológ szervek\"><img src=\"assets/img/6.3_Evolucio_p15_1.jpg\" alt=\"Szelekció, mutáció és genetikai sodrás\"><figcaption>Forrás: bioszfera/Kepek/6.3_Evolucio_p03_1.jpg és 6.3_Evolucio_p15_1.jpg – a közös eredet, a fajképződés és a populációgenetikai változások ábrái.</figcaption></figure><p>A hasonlóság értelmezésénél mindig meg kell kérdezni, hogy az felépítésből vagy funkcióból ered-e. A homológ gének, például a Hox-gének, ugyanúgy támasztják a közös eredetet, mint a homológ szervek. A molekuláris óra a mutációk feltételezett állandó arányával becsüli az elszakadás idejét, de eredményét más bizonyítékokkal kell összevetni. A fosszíliák radiometrikus kormeghatározása és a rétegződés törvényei időrendbe rendezik az átmeneti formákat, a biogeográfia és a molekuláris adatok pedig együtt erősítik a közös eredet elméletét.</p>" },
        { id: "bio-em-18-c", title: "Populációgenetika és fajképződés", minutes: 6, html: "<p>A populációgenetika az evolúciót génfrekvenciák változásaként írja le. A génkészlet az adott populáció alléljainak összessége. Ha nincs szelekció, mutáció, génáramlás, genetikai sodrás és nem véletlenszerű párválasztás, a frekvenciák elméletileg változatlanok; ezt Hardy-Weinberg-egyensúlynak nevezzük.</p><h4>A génfrekvenciák mérése</h4><div class=\"formula-block\">p² + 2pq + q² = 1</div><p>A génfrekvencia egy adott allél aránya a populáció génkészletében. A homozigóta egyed két, a heterozigóta egy allélt ad hozzá az adott allél számához, míg a teljes génkészlet a kétszeres egyedszám. Az allél- és genotípusfrekvenciák összehasonlításával kimutatható a szelekció vagy a beltenyésztés hatása. A fenti összefüggés csak eszményi feltételek mellett teljesül; a valós populációkban az eltéréseket éppen az öt evolúciós tényező okozza.</p><h4>A változás forrásai</h4><ul><li>A mutáció új allélt hoz létre.</li><li>A génáramlás ivarsejtek vagy egyedek vándorlásával alléleket visz át populációk között, és homogenizálja őket.</li><li>A genetikai sodrás véletlen, kis populációban erősebb; egy katasztrófa után a túlélők génkészlete nem képviseli feltétlenül az eredetit.</li><li>A beltenyésztés és a nem véletlenszerű párválasztás genotípusarányokat változtat, és növeli a káros recesszív allélok megjelenését.</li><li>A szelekció a környezethez illő allélokat részesíti előnyben.</li></ul><p>Az alkalmazkodás populációszintű: az egyedek génjei nem változnak meg úgy, hogy azt utódaikra átadnák.</p><h4>Fajképződés és izoláció</h4><p>A fajképződés feltétele a génáramlás megszűnése. A földrajzi izolációt hegy, folyó, tengerszoros vagy éghajlatváltozás okozhatja. Az elkülönült populációkban eltérő mutációk, sodrás és szelekció hatnak, ezért génkészletük eltávolodik. A szaporodási izoláció ezután megakadályozza a kereszteződést: lehet időbeli, viselkedési, mechanikai, gametikus vagy hibridsterilitás formájában. A szimpatrikus fajképződés földrajzi elkülönülés nélkül, eltérő táplálékforrás vagy párválasztás miatt jön létre. A háziasítás és a mesterséges szelekció azt mutatja, hogyan lehet gyorsan megváltoztatni egy populáció génkészletét.</p>" },
        { id: "bio-em-18-d", title: "A bioszféra kémiai evolúciója és az ember", minutes: 6, html: "<p>A bioszféra evolúciója az egyszerű kémiai rendszerektől az önállóan szaporodó sejtekig, majd a soksejtű szervezetekig vezetett. A prebiotikus, illetve kémiai evolúció során a Föld korai légkörében metán, ammónia, vízgőz és hidrogén volt jelen, szabad oxigén gyakorlatilag nem. Az ultraviolet sugárzás, a villámok és a vulkáni hő energiát adtak ahhoz, hogy aminosavak, nukleobázisok és más egyszerű szerves molekulák keletkezzenek. Ezek koncentrációja növekedhetett vízszint-ingadozások vagy ásványi felületek adszorpciója révén.</p><h4>Miller kísérlete és az abiogenezis</h4><p>Miller és Urey laboratóriumban modellezték a feltételezett őslégkört és a villámokat, majd a keletkezett anyagok között aminosavakat találtak. A kísérlet nem hozott létre életet, de megmutatta, hogy az élet építőkövei természetes úton is keletkezhetnek. Az abiogenezis az élet nem élő anyagból történő keletkezését jelenti. Ma több elmélet is van erre, például az RNS-világ, ahol az RNS egyszerre hordozott információt és katalizált reakciókat. A membránok kialakulása tette lehetővé a belső környezet elkülönülését, a replikáció és az anyagcsere pedig az öröklődést és az energiaharcot.</p><figure class=\"theory-figure\"><img src=\"assets/img/6.4_A_bioszfera_evolucioja_p02_1.jpg\" alt=\"Miller kísérlete és az emberi evolúció ábrája\"><figcaption>Forrás: bioszfera/Kepek/6.4_A_bioszfera_evolucioja_p02_1.jpg – a kémiai evolúció kísérleti modellje és az emberi fejlődés áttekintése.</figcaption></figure><h4>Az ember evolúciója és a rasszok</h4><p>Az emberszabásúak és az emberi vonal közös őse Afrikában élt. A két lábon járás, a kéz felszabadulása, a szerszámkészítés, a tűz használata, a beszéd és a társas együttműködés egymást erősítették. A Homo sapiens mintegy 300 ezer éve jelent meg, majd kivándorolt Afrikából; a populációk génáramlása folyamatos volt. A történetileg használt nagyrassz-fogalom bőrszín, haj- és arcvonások alapján osztályozott, de az emberi genetikai változatosság folyamatos, és nincsenek éles biológiai határok. A földrajzi távolság, az éghajlat és a szelekció, például a bőr pigmentációja az UV-sugárzás függvényében, magyarázza a különbségeket. A rassz ezért elsősorban történelmi és társadalmi kategória, nem önálló biológiai faj vagy alfaj.</p>" },
        { id: "bio-em-18-e", title: "Biotechnológia és bioinformatika", minutes: 6, html: "<p>A biotechnológia az élő rendszerek, sejtek és molekulák orvosi, ipari és mezőgazdasági hasznosítása. A hagyományos tenyésztésnél gyorsabb és célzottabb a géntechnológia, amellyel gének adhatók át egyik szervezetből a másikba.</p><h4>Klónozás és PCR</h4><p>A klónozás genetikailag azonos egyedek vagy sejtek előállítása. A szomatikus sejtmag-átültetés során egy differenciált testi sejt magját enukleált petesejtbe teszik, amelyet aktiválnak, majd hólyagcsíraként beágyaznak; így született Dolly, a klónolt juh. A növényekben a szövettenyésztés és a dugványozás is klónt eredményez. A PCR, a polimeráz láncreakció egy adott DNS-szakaszt sokszorosít. A ciklus három lépése: denaturáció, amikor a két szál szétválik; illesztés, amikor a primerék kötődnek; és nyújtás, amikor a hőálló DNS-polimeráz építi az új szálat. A módszert DNS-ujjlenyomat-vizsgálatra, kórokozók kimutatására és apasági vizsgálatra használják.</p><figure class=\"theory-figure\"><img src=\"assets/img/6.3_Biotechnologia_p05_1.jpg\" alt=\"Klónozás folyamata\"><img src=\"assets/img/6.3_Biotechnologia_p10_1.jpg\" alt=\"A PCR ciklusai\"><figcaption>Forrás: bioszfera/Kepek/6.3_Biotechnologia_p05_1.jpg és 6.3_Biotechnologia_p10_1.jpg – klónozás és polimeráz láncreakció, a biotechnológia két alapeljárása.</figcaption></figure><h4>Rekombináns DNS és genomika</h4><p>A restrikciós endonukleázok meghatározott sorrendeknél vágják a DNS-t, a DNS-ligáz pedig összekapcsolja a darabokat. A plazmid kis, kör alakú vektor, amelybe a kívánt gén, a transzgén kerül; ezt baktériumba transzformálják, majd kiválogatják a hordozó sejteket. Így állítanak elő például humán inzulint vagy növényvédelmi tulajdonságú GMO-kat. A génáramlás és a horizontális génátadás azonban ökológiai kockázatot is jelent.</p><figure class=\"theory-figure\"><img src=\"assets/img/6.3_Biotechnologia_p19_1.jpg\" alt=\"Plazmid, restrikciós vágás és transzgén\"><figcaption>Forrás: bioszfera/Kepek/6.3_Biotechnologia_p19_1.jpg – géntechnológiai vektor, restrikciós vágás és transzgén elhelyezkedése.</figcaption></figure><p>A humán genom projekt célja az emberi DNS teljes bázissorrendjének meghatározása volt. A DNS-szekvenálás és a bioinformatika ma lehetővé teszi gének, fehérjék és mutációk összehasonlítását, az evolúciós kapcsolatok és a betegségek genetikai hátterének feltárását. Ezért vált a számítógépes adatelemzés a személyre szabott orvoslás és a molekuláris rendszertan alapvető eszközévé.</p>" },
        { id: "bio-em-18-f", title: "Bioetika és társadalmi felelősség", minutes: 5, html: "<p>A biotechnológia és az orvosi genetika olyan lehetőségeket ad, amelyek régi erkölcsi kérdéseket új formában vetnek fel. A bioetika a biológiai ismeretek és orvosi beavatkozások erkölcsi megítélésével foglalkozik. Kiindulópontja az emberi méltóság és az élet tisztelete: az embert nem lehet pusztán eszközként kezelni akkor sem, ha genetikai anyaga vagy embriója laboratóriumban vizsgálható.</p><h4>Orvosi és géntechnológiai kérdések</h4><ul><li>A preimplantációs genetikai diagnosztika és a magzati szűrés segíthet súlyos öröklött betegségek felismerésében, de felveti a szelektív abortusz és a tökéletes gyermek elvárásának kérdését.</li><li>A génterápia a hibás gén pótlását vagy kikapcsolását célozza; a testi sejtek kezelése elfogadhatóbb, mint a csíravonal-módosítás, mert utóbbi az utódokra is átterjed.</li><li>A terápiás klónozás és az őssejtkutatás ígéretes lehet a gyógyításban, de az embrió státusza miatt vitatott.</li><li>A génmódosított organizmusoknál a génáramlás, a nem kívánt ökológiai hatások és a gazdasági függőség is mérlegelendő.</li></ul><p>A fogyatékossággal élő emberek értéke nem csökkenthető genetikai vagy fenotípusos különbségek alapján. Az orvosi etika alapelvei a jótékonyság, a nem ártás, az autonómia és az igazságosság. A tájékozott beleegyezés, a magánélet védelme és a genetikai adatok biztonsága különösen fontos a DNS-vizsgálatoknál: egy géninformáció nemcsak az egyedre, hanem rokonaira is vonatkozhat.</p><p>A döntések nemcsak orvosiak: társadalmi, jogi és gazdasági környezetben születnek. Aki génmódosított növényt termeszt, annak figyelembe kell vennie a környezeti hatásvizsgálatot; aki betegséget szűr, annak a pszichés terhelést és a megkülönböztetés kockázatát. A bioetikai vita ezért nem a technológia feltétlen elutasítását vagy elfogadását jelenti, hanem a határok és a felelősség tudatos keresését. A géninformációk diagnosztikus használata és a kutatási minták tárolása ezért szigorú jogi és etikai szabályozás alá tartozik.</p>" },
      ],
      examTips: ["Az evolúciót populációszinten értelmezd, nem egyedszinten.", "A homológia és az analógia különbségét mindig a közös eredettel magyarázd."],
      keyTerms: [
        { term: "rátermettség", def: "Egy egyed vagy genotípus utódtermelési sikere a környezetben." },
        { term: "genetikai sodrás", def: "A génfrekvenciák véletlenszerű változása, különösen kis populációban." },
        { term: "homológia", def: "Közös eredetből származó, hasonló felépítésű, de eltérő funkcijú szervek vagy gének." },
      ],
      flashcards: [
        { id: "bio-em-k52", q: "Mi a természetes kiválogatódás?", a: "A környezethez jobban illő genotípusok nagyobb utódszáma." },
        { id: "bio-em-k53", q: "Mi a különbség a homológia és az analógia között?", a: "A homológia közös eredeten, az analógia hasonló funkción alapul." },
        { id: "bio-em-k54", q: "Mit vizsgál a bioinformatika?", a: "Biológiai adatok, például DNS- és fehérjeszekvenciák számítógépes elemzését." },
      ],
      experiments: [],
      practice: [
        { id: "bio-em-p35", type: "text", q: "Miért nem „használat közben” fejlődött ki a zsiráf hosszú nyaka?", answer: "Mert a hosszabb nyakú egyedek túlélési és szaporodási előnyt élveztek, így az alléljuk gyakoribbá vált.", explain: "Ez a természetes kiválogatódás, nem a használat-szerv törvénye.", source: "2024 követelmény – 6.3" },
        { id: "bio-em-p36", type: "text", q: "Milyen kockázatot jelent a génmódosított organizmusok elterjedése?", answer: "A génáramlás, az ökológiai hatások és az etikai kérdések tisztázatlansága.", explain: "Ezért fontos a környezeti és társadalmi hatásvizsgálat.", source: "2024 követelmény – 6.3" },
      ]
    }
  },
  sources: [
    { id: "src-bio-e-pdf", title: "Biológia részletes érettségi vizsgakövetelmények (2024, emelt szint)", path: "helyi forrás (2.0: nem mellékelt)", group: "Követelmény", topic: "", mb: 1.1 },
    { id: "src-bio-e-txt", title: "Biológia követelmények szöveges változata (2024)", path: "helyi forrás (2.0: nem mellékelt)", group: "Követelmény", topic: "", mb: 0.18 },
    { id: "src-bio-bovitsek", title: "Bovitsek – Biologia (2026. január)", path: "helyi forrás (2.0: nem mellékelt)", group: "Tankönyv", topic: "Biológia", mb: 0.07 },
    { id: "src-bio-em-oral-xlsx", title: "Emelt érettségi szóbeli tételek (diákok gyűjteménye, 2026)", path: "helyi forrás (2.0: nem mellékelt)", group: "Szóbeli tételek", topic: "szobeli", mb: 0.58 },
    { id: "src-bio-em-oral-docx", title: "Szóbeli tételek témakörök szerint (diákok gyűjteménye, 2026)", path: "helyi forrás (2.0: nem mellékelt)", group: "Szóbeli tételek", topic: "szobeli", mb: 0.42 },
    { id: "src-bio-em-oral-csv", title: "Emelt érettségi szóbeli tételek – CSV-export", path: "helyi forrás (2.0: nem mellékelt)", group: "Szóbeli tételek", topic: "szobeli", mb: 0.12 },
    { id: "src-bio-em-web-bioszfera-index", title: "Bioszféra – emelt biológia tananyagok (letöltött weboldal)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "", mb: 2.84 },
    { id: "src-bio-em-web-bioszfera-01", title: "1.1 A biológia tudománya – jegyzet (bioszfera.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "bio-bevezetes-modszerek", mb: 4.78 },
    { id: "src-bio-em-web-bioszfera-02", title: "2.2 Az anyagcsere folyamatai – jegyzet (bioszfera.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "bio-anyagcsere", mb: 8.21 },
    { id: "src-bio-em-web-bioszfera-54", title: "5.4 Ökoszisztéma – jegyzet (bioszfera.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "bio-okoszisztema-kornyezet", mb: 14.11 },
    { id: "src-bio-em-web-bioszfera-63evo", title: "6.3 Evolúció – jegyzet (bioszfera.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "bio-evolucio", mb: 10.86 },
    { id: "src-bio-em-web-bioszfera-63bio", title: "6.3 Biotechnológia – jegyzet (bioszfera.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "bio-evolucio", mb: 4.94 },
    { id: "src-bio-em-web-bioszfera-64", title: "6.4 A bioszféra evolúciója – jegyzet (bioszfera.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – bioszfera", topic: "bio-evolucio", mb: 4.9 },
    { id: "src-bio-em-web-e30-index", title: "Érettségi harmincévesen – biológia jegyzetek (letöltött weboldal)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – erettsegi30", topic: "", mb: 0.19 },
    { id: "src-bio-em-web-e30-popgen", title: "Populációgenetika (erettsegi30.wordpress.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – erettsegi30", topic: "bio-evolucio", mb: 1.68 },
    { id: "src-bio-em-web-e30-evo", title: "A bioszféra evolúciója (erettsegi30.wordpress.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – erettsegi30", topic: "bio-evolucio", mb: 1.28 },
    { id: "src-bio-em-web-e30-felletes", title: "Felépítés és lebontás (erettsegi30.wordpress.com)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – erettsegi30", topic: "bio-anyagcsere", mb: 3.09 },
    { id: "src-bio-em-web-kepek", title: "Letöltött webes ábrák jegyzéke (forrás, oldal, képfájl)", path: "helyi forrás (2.0: nem mellékelt)", group: "Web – ábrák", topic: "", mb: 0.02 },
  ],
  exams: [
    { id: "bio-emelt-2013-tavasz", year: 2013, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2013tavasz_emelt/e_bio_13maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2013tavasz_emelt/e_bio_13maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2013-osz", year: 2013, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2013osz_emelt/e_bio_13okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2013osz_emelt/e_bio_13okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2014-tavasz", year: 2014, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2014tavasz_emelt/e_bio_14maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2014tavasz_emelt/e_bio_14maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2014-osz", year: 2014, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2014osz_emelt/e_bio_14okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2014osz_emelt/e_bio_14okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2015-tavasz", year: 2015, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2015tavasz_emelt/e_bio_15maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2015tavasz_emelt/e_bio_15maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2015-osz", year: 2015, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2015osz_emelt/e_bio_15okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2015osz_emelt/e_bio_15okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2016-tavasz", year: 2016, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2016tavasz_emelt/e_bio_16maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2016tavasz_emelt/e_bio_16maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2016-osz", year: 2016, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2016osz_emelt/e_bio_16okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2016osz_emelt/e_bio_16okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2017-tavasz", year: 2017, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2017tavasz_emelt/e_bio_17maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2017tavasz_emelt/e_bio_17maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2017-osz", year: 2017, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2017osz_emelt/e_bio_17okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2017osz_emelt/e_bio_17okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2018-tavasz", year: 2018, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2018tavasz_emelt/e_bio_18maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2018tavasz_emelt/e_bio_18maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2018-osz", year: 2018, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2018osz_emelt/e_bio_18okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2018osz_emelt/e_bio_18okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2019-tavasz", year: 2019, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2019tavasz_emelt/e_bio_19maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2019tavasz_emelt/e_bio_19maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2019-osz", year: 2019, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2019osz_emelt/e_bio_19okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2019osz_emelt/e_bio_19okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2020-tavasz", year: 2020, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2020tavasz_emelt/e_bio_20maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2020tavasz_emelt/e_bio_20maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2020-osz", year: 2020, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2020osz_emelt/e_bio_20okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2020osz_emelt/e_bio_20okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2021-tavasz", year: 2021, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2021tavasz_emelt/e_bio_21maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2021tavasz_emelt/e_bio_21maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2021-osz", year: 2021, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2021osz_emelt/e_bio_21okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2021osz_emelt/e_bio_21okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2022-tavasz", year: 2022, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2022tavasz_emelt/e_bio_22maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2022tavasz_emelt/e_bio_22maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2022-osz", year: 2022, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2022osz_emelt/e_bio_22okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2022osz_emelt/e_bio_22okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2023-tavasz", year: 2023, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2023tavasz_emelt/e_bio_23maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2023tavasz_emelt/e_bio_23maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2023-osz", year: 2023, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2023osz_emelt/e_bio_23okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2023osz_emelt/e_bio_23okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2024-tavasz", year: 2024, session: "tavasz", paper: "helyi forrás (2.0: nem mellékelt)", solution: "helyi forrás (2.0: nem mellékelt)", paperMb: 0.79, solutionMb: 0.33, sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2024-osz", year: 2024, session: "osz", paper: "helyi forrás (2.0: nem mellékelt)", solution: "helyi forrás (2.0: nem mellékelt)", paperMb: 1.79, solutionMb: 0.19, sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2025-tavasz", year: 2025, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2025tavasz_emelt/e_bio_25maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2025tavasz_emelt/e_bio_25maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2025-osz", year: 2025, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2025osz_emelt/e_bio_25okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2025osz_emelt/e_bio_25okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2026-tavasz", year: 2026, session: "tavasz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2026tavasz_emelt/e_bio_26maj_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2026tavasz_emelt/e_bio_26maj_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
    { id: "bio-emelt-2026-osz", year: 2026, session: "osz", paper: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2026osz_emelt/e_bio_26okt_fl.pdf", solution: "https://www.oktatas.hu/bin/content/dload/erettsegi/feladatok_2026osz_emelt/e_bio_26okt_ut.pdf", sourceUrl: "https://kir.oktatas.hu/erettsegi.utmutato.index?targy=9" },
  ],
  oral: {
    enabled: true,
    topics: [
      { title: "Bevezetés a biológiába és vizsgálati módszerek", summary: "Az 1. főtémakör emelt szintű követelményei.", points: ["Szerveződési szintek, emergencia, rendszerszemlélet", "Életkritériumok és evolúció kritériumai", "Kísérlettervezés, változók, modern vizsgálati módszerek"], source: "2024 követelmény – szóbeli témakör" },
      { title: "Egyed alatti szerveződési szint", summary: "A 2. főtémakör emelt szintű követelményei.", points: ["Szerves alkotóelemek és víz", "Anyagcsere: fotoszintézis és sejtlégzés", "Sejtalkotók, transzport, sejtosztódás, jelátvitel"], source: "2024 követelmény – szóbeli témakör" },
      { title: "Az egyed szerveződési szintje", summary: "A 3. főtémakör emelt szintű követelményei.", points: ["Vírusok, prionok, prokarióták", "Eukarióta és többsejtű szerveződés", "Szövetek, szervek, szervrendszerek"], source: "2024 követelmény – szóbeli témakör" },
      { title: "Az emberi szervezet", summary: "A 4. főtémakör emelt szintű követelményei.", points: ["Homeosztázis és rendszerszemlélet", "Táplálkozás, légzés, keringés, kiválasztás", "Ideg- és hormonrendszer, immunitás, szaporodás"], source: "2024 követelmény – szóbeli témakör" },
      { title: "Egyed feletti szerveződési szintek", summary: "Az 5. főtémakör emelt szintű követelményei.", points: ["Populáció és életközösségek", "Ökoszisztéma: anyagforgalom és energiaáramlás", "Környezetvédelem és fenntarthatóság"], source: "2024 követelmény – szóbeli témakör" },
      { title: "Öröklődés, változékonyság, evolúció", summary: "A 6. főtémakör emelt szintű követelményei.", points: ["Molekuláris és mendeli genetika", "Mutációk, génműködés, eltérések a Mendel-szabályoktól", "Evolúció, biotechnológia, bioetika, bioinformatika"], source: "2024 követelmény – szóbeli témakör" },
    ]
  }
};
