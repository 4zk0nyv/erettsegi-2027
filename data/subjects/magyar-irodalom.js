/* Érettségi 2027 – MAGYAR IRODALOM (középszint) bővítő modul.
   A magyar-kozep.js után töltődik be; kizárólag a h-irodalom ágat bővíti.
   A h-nyelv témák, leckék, feladatok, szóbeli tételek és haladási kulcsok
   változatlanok. A meglévő irodalmi témakör- és leckeazonosítók megmaradnak
   (s1, f1–f3, p1–p2), így a korábban mentett haladás érvényes marad. */
(function () {
  "use strict";
  var D = window.ERETTSEGI_DATA && window.ERETTSEGI_DATA["magyar-kozep"];
  if (!D) return;
  var AREA = "h-irodalom";
  var REQ = "helyi forrás (2.0: nem mellékelt)";
  var KOV = "2024 követelmény – B) 2.1";
  var SHARE = "https://azkonyveles.sharepoint.com/:f:/s/iroda/IgBnRcl6MXLSTI4ScDUfe2bhAce5e_68YtYaMsPHZWN175Q?e=JUqZSD";

  function S(id, title, minutes, html, extra) {
    return Object.assign({ id: id, title: title, minutes: minutes, html: html }, extra || {});
  }
  function K(term, def) { return { term: term, def: def }; }
  function F(id, q, a) { return { id: id, q: q, a: a }; }
  function P(id, type, q, a, b, c) {
    if (type === "mcq") {
      return { id: id, type: type, q: q, options: a, answer: b, explain: c, source: arguments.length > 6 ? (arguments[6] || KOV) : KOV };
    }
    return { id: id, type: type, q: q, answer: a, explain: b, source: c || KOV };
  }
  function R(id, lessonId, q, a, keywords) {
    return { id: id, lessonId: lessonId, q: q, a: a, keywords: keywords || [] };
  }
  function SR(path, label, covers) { return { path: path, label: label, covers: covers }; }
  function byId(id) {
    for (var i = 0; i < D.topics.length; i++) if (D.topics[i].id === id) return D.topics[i];
    return null;
  }

  /* ---------- 1. Életművek a magyar irodalomból – kötelező szerzők ---------- */
  var t = byId("h-kotelezo-szerzok");
  t.weight = 12; t.minutes = 48;
  t.summary = "A tíz kötelező szerző életműve: műismeret, korszak és életműbeli hely, motívumok, összehasonlítás és műrészlet-értelmezés.";
  ["Ady Endre szerelmi és magyarságköltészete.", "Arany János balladái és Toldi-ciklusa.",
   "József Attila pályaszakaszai és kései versei.", "A Nyugat köre: Babits Mihály és Kosztolányi Dezső.",
   "A próza három arca: Jókai, Mikszáth, Herczeg.", "Két mű összehasonlítása azonos szempontok szerint."
  ].forEach(function (x) { if (t.req.indexOf(x) < 0) t.req.push(x); });
  D.content["h-kotelezo-szerzok"] = {
    intro: "A középszintű követelmény tíz szerzőt nevez ki név szerint. A vizsga nem puszta névfelismerést kér: a műveket az életműben és a korszakban kell elhelyezni, szövegrészleteket kell értelmezni, és két alkotót azonos szempontok szerint összehasonlítani.",
    meta: {
      objectives: ["Pontosan felsorolod a tíz kötelező szerzőt.", "Egy-egy művet be tudsz mutatni témája, műfaja, kompozíciója és motívumai szerint.", "Összehasonlítod két szerző kifejezésmódját."],
      prerequisites: [{ id: "h-irod-kronologia", title: "Korszakok áttekintése", why: "a stíluskorszakok azonosításához" }, { id: "h-irod-elemzes", title: "Műelemzés alapjai", why: "a szövegközeli érveléshez" }],
      route: ["Áttekintő", "A költők életművei", "A prózaírók", "Összehasonlítás és gyakorlás"],
      overview: ["A lista: Ady, Arany, Babits, Herczeg, Jókai, József Attila, Kosztolányi, Mikszáth, Petőfi, Vörösmarty.", "A vizsga szövegismeretet és értelmezést vár, nem életrajzi adathalmazt."],
      sources: [SR(REQ, "2024-es vizsgakövetelmény, B) 2.1.", "kötelező szerzők és szintek"), SR(SHARE, "Irodalmi forrásmappa (SharePoint)", "helyi tételjavaslatok, tankönyvek")]
    },
    sections: [
      S("s1", "A kötelező lista és a vizsga szempontjai", 8, `<p>A hivatalos követelmény <strong>tíz szerzőt</strong> sorol fel: Ady Endre, Arany János, Babits Mihály, Herczeg Ferenc, Jókai Mór, József Attila, Kosztolányi Dezső, Mikszáth Kálmán, Petőfi Sándor, Vörösmarty Mihály. A felsorolás nem választható: ezek életművéből érkezhet bármely írásbeli vagy szóbeli feladat.</p><p>Középszinten a főbb művek <em>szövegismereten alapuló értelmezése</em> a cél: a mű témája, műfaja, kifejezésmódja, jellemző motívumai, valamint az életműben és a korszakban elfoglalt helye. Emellett műrészletet kell értelmezni, memoritert szöveghűen előadni, és két mű között kapcsolatot találni.</p><p>A gyakorlatban ez azt jelenti, hogy egy szerzőnél nem elég a „fontos költő” megállapítás. A válasznak tartalmaznia kell egy konkrét műcímet, egy rövid szövegrészletet és egy olyan állítást, amelyet a részlet alátámaszt.</p>`, {
        objectives: ["Felisorolod a tíz nevet.", "Tudod, mit jelent szövegismereten alapuló értelmezés."],
        commonMistakes: [{ mistake: "A kötelező lista és a választható szerzők keverése", why: "Katona, Madách, Radnóti vagy Móricz önálló témakörök, nem a tíz kötelező közé tartoznak." }, { mistake: "Csak életrajzi adatok felsorolása", why: "Az életrajz önmagában nem műelemzés." }],
        summary: ["Tíz kötelező szerző, név szerint.", "Szöveg + műismeret + életműbeli elhelyezés + összehasonlítás."],
        selfCheck: ["Hány kötelező szerző van?", "Mit kell alátámasztanod egy értelmező állításhoz?"],
        sources: [SR(REQ, "2024 követelmény – B) 2.1.", " szerzőlista")]
      }),
      S("s2", "Ady Endre: az új versek", 7, `<p>Ady Endre (1877–1918) a modern magyar líra megteremtője. Az <em>Új versek</em> (1906) kötete és a Nyugat folyóirat körül kibontakozó újítás szakított a népnemzeti iskola Petőfi–Arany-centrikus eszményével. A kötet ciklusai (Léda asszony zsoltárai, A magyar Ugaron, A daloló Párizs) nem véletlen sorrend: a költő tudatosan szerkesztette meg a versek egymásra utalásait.</p><p>Az újítás három irányban mutatható ki. <strong>Szimbolikája</strong> nem dísz, hanem erkölcsi és társadalmi ítélet hordozója: a héja, az őszi avar, az éjszaka, a csonka hold visszatérő motívumok. <strong>Ritmusa</strong> az időmértékes és az ütemhangsúlyos elv szabad keverése, refrénekkel és ismétlésekkel. <strong>Hangneme</strong> a diszharmónia: öröm és fájdalom, hódolat és gyűlölet, élet és halál egymásra csúsznak.</p><p>A <em>Héja-nász az avaron</em> példája jól mutatja ezt: a ragadozó madarak „dúló csókos ütközete” nem idill, hanem gyötrelmes mozgás; a vers szakaszain átgyorsuló igék (kel, megy, száll, űzve száll) az elmúlás felé vezetnek, és a zárlat az „őszi avaron” ér véget. A páros rímű sorokat rímtelen, „elárvult” sorok követik – a forma maga is a diszharmóniát jelenti.</p><p>A magyarságverseiben (például <em>A magyar Ugaron</em>) Ady nem dicsér, hanem kérdésre késztet: a háborús és társadalmi tapasztalat miatt sokan „nemzetietlennek” nevezték. Ez a fogadtatás is része az életműnek.</p>`, {
        objectives: ["Azonosítod az Új versek újításait.", "Egy Ady-vers motívumait és formáját együtt értelmezed."],
        prerequisites: [{ id: "h-irod-iranyzatok", title: "Szimbolizmus és modernség", why: "a korszak jegyeinek megértéséhez" }],
        commonMistakes: [{ mistake: "A szimbólum szó szerinti olvasása", why: "a héja vagy az avar nem állat- és növényleírás, hanem jelentéshordozó kép" }, { mistake: "Csak a Léda-kapcsolat említése", why: "az életrajz nem helyettesíti a vers elemzését" }],
        summary: ["1906: Új versek, Nyugat.", "Szimbólum, szimultán ritmus, diszharmonikus hangnem.", "Héja-nász az avaron: mozgás → megállás, rím → rímtelenség."],
        selfCheck: ["Melyik három irányban újított Ady?", "Mit jelent a rímtelen sor a Héja-nászban?"],
        sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 1. tétel (Ady)", "helyi tételjavaslat")],
        recallIds: ["r-kotelezo-1"]
      }),
      S("s3", "Arany János: balladák és Toldi", 7, `<p>Arany János (1817–1882) a magyar ballada megújítója. A ballada a romantikában vált kedveltté: lírai, epikai és drámai elemeket egyesít, cselekménye sűrített, és rendszerint erkölcsi konfliktusból indul ki. Aranynál a konfliktus gyakran az egyén lelkiismerete és a közösség törvénye között feszül.</p><p>Az <em>Ágnes asszony</em> (1853) lélektani ballada. A cselekmény <em>in medias res</em> kezdődik: a lepedő mosása már a gyilkosság után történik. A „Oh! irgalom atyja, ne hagyj el” refrén versszakról versszakra fokozza a tragikus hangot. A véres lepedő, a fény és az évszakok múlása a három fő motívum: a lepedő a bűnt, a fény a tisztánlátást, az évszakok a büntetés végtelen idejét jelzik. A bíróság végül nem büntet, hanem hazaengedi az asszonyt – a büntetést a lelkiismeret munkája végzi.</p><p>A <em>Toldi</em> (1847) és folytatásai a népi hős és a nemzeti öntudat kérdését viszik színre; Arany klasszikus formai fegyelme itt találkozik a népi szóhasználattal. Az <em>Őszikék</em> ciklusa (a „kapcsos könyv”) viszont már a kései, ironikus–elégikus hangot mutatja: Arany a népiességből a szimbolizmus előkészítőjévé vált.</p><p>Összehasonlításkor Petőfi közvetlenebb, Ady szimbolikusabb hangjával szemben Arany sajátossága a <strong>távolságtartás</strong>: az irónia és a balladai homály nem mond ki mindent, hanem néhány szóval sejtet.</p>`, {
        objectives: ["Felismersz egy lélektani balladát.", "Értelmezed a motívumokat és a refrén szerepét."],
        commonMistakes: [{ mistake: "A balladai homály feloldása egyetlen értelmezéssel", why: "a sűrített utalások több olvasatot is elvisznek" }, { mistake: "Arany és Petőfi népiességének azonosítása", why: "Arany formája klasszikusabb, hangnemében ironikusabb" }],
        summary: ["Ballada = líra + epika + dráma, sűrített cselekmény.", "Ágnes asszony: véres lepedő, fény, évszakok, refrén.", "Arany: irónia, balladai homály, formai fegyelem."],
        selfCheck: ["Miért in medias res a kezdés?", "Mit jelent a véres lepedő?"],
        sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 2. tétel (Arany)", "helyi tételjavaslat")]
      }),
      S("s4", "Petőfi Sándor: költészetfelfogás és ars poeticák", 8, `<p>Petőfi Sándor (1823–1849) költészete a közvetlenség és a népiesség eszménye. Ars poeticáiban – így a <em>A XIX. század költői</em> (1847) című versben – a költő szerepét a nép vezetésében látja: a lángoszlop és a Kánaán bibliai képe a költői hivatás erkölcsi súlyát hordozza. A vers nem hangulatos önvallomás, hanem program: „Előre hát mind, aki költő, a néppel tűzön-vízen át!”</p><p>A vers két részre tagolódik. Az elsőben a költők külön életét és a hamis prófétákat utasítja el; a másodikban a jövő képét rajzolja meg, ahol „a jognak asztalánál” mindenki egyaránt helyet kap. A zárlat a költői küzdés és a halál megnyugtató képe: „virágkötéllel, selyempárnán” ereszkedik le a föld mélyibe. A bibliai utalások és a népi hangsúly itt nem választhatók külön.</p><p>Petőfi másik arca a magánéleti líra: a <em>Fa leszek, ha…</em> egyszerű, ismétlődő szerkezetben fejezi ki az egyesülés vágyát, a <em>A bánat? Egy nagy óceán</em> pedig egyetlen hasonlatban sűríti az érzelmi világot. A különbség Adyhoz képest nem a téma, hanem a beszédmód: Petőfi nem távolságtartó szimbólumokat, hanem közvetlen megszólítást használ.</p><p>A költészetfelfogás alakulása tehát nem dátumok sorából, hanem a megszólalás módjából olvasható ki: a népi dal, a forradalmi programvers és a személyes vallomás egyaránt ugyanahhoz az eszményhez kapcsolódik.</p>`, {
        objectives: ["Értelmezed egy ars poetica programját.", "Összehasonlítod Petőfi és Ady költői megszólalását."],
        commonMistakes: [{ mistake: "A XIX. század költői pusztán hazafias versnek olvasása", why: "a vers a költő társadalmi szerepéről és a jogrendről is szól" }, { mistake: "A bibliai képek figyelmen kívül hagyása", why: "a lángoszlop és Kánaán a hivatás erkölcsi kerete" }],
        summary: ["1847: A XIX. század költői – programvers.", "Nép + költői hivatás + bibliai motivika.", "Közvetlen megszólítás vs. Ady szimbolikus távolság."],
        selfCheck: ["Mit jelent a lángoszlop?", "Hogyan végződik a vers?"],
        sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 9. tétel (Petőfi)", "helyi tételjavaslat")]
      }),
      S("s5", "Vörösmarty Mihály: Szózat és a romantikus patosz", 7, `<p>Vörösmarty Mihály (1800–1855) a magyar romantika nagy alakja. A <em>Szózat</em> (1836) nemcsak nemzeti költemény, hanem egy sajátos beszédhelyzet is: a költő a „nagy világ” előtt szólal meg, és a hazához való hűséget kér számon. A visszatérő sor – „Hazádnak rendületlenül légy híve, oh magyar” – keretet ad a versnek; a zárlat megismétli a nyitány szavait, ezért a mű <strong>keretes szerkezetű</strong>.</p><p>A vers három idősíkot sűrít magába. A <em>múlt</em> az Árpád-kori hősök és a szabadságharc véres zászlója; a <em>jelen</em> a „megfogyva bár, de törve nem” állapot; a <em>jövő</em> pedig a „még jöni kell, még jöni fog” jobb kor ígérete vagy a „nagyszerű halál”. Ez a hármas tagolás azonos a tételcímben szereplő múlt–jelen–jövő kérdéssel.</p><p>A poétikai eszközök a patoszt szolgálják: az ismétlés, a felkiáltás, a megszólítás, a párhuzamos mondatszerkezetek és a lebegő, jelzős körmondatok. Ugyanakkor a vers nem egyértelműen diadalmas: a „vagy jőni fog… a nagyszerű halál” sor a bizonytalanságot is megmutatja. Ezért a helyes értelmezés nem egyszerű nemzeti dicséret, hanem <em>az örökkévalóság és a pusztulás között feszülő kérdés</em>.</p><p>A <em>Gondolatok a könyvtárban</em> és az <em>Előszó</em> más hangot mutat: a gondolkodó, kételkedő Vörösmartyét. A két arc közötti különbség az életmű belső gazdagságát mutatja.</p>`, {
        objectives: ["Felismersz egy keretes szerkezetet.", "Értelmezed a múlt–jelen–jövő tagolást."],
        commonMistakes: [{ mistake: "A Szózat kizárólag ünnepélyes olvasata", why: "a vers a halál és a bizonytalanság motívumát is tartalmazza" }, { mistake: "A romantikus patosz és a klasszikus forma keverése", why: "a Szózat angol–skót balladaformára emlékeztet, nem ódai szabályokra" }],
        summary: ["1836: Szózat, keretes szerkezet.", "Múlt–jelen–jövő; ismétlés, megszólítás, patosz.", "A patosz mellett a pusztulás kérdése is jelen van."],
        selfCheck: ["Melyik három idősík jelenik meg?", "Miért keretes a vers?"],
        sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 10. tétel (Vörösmarty)", "helyi tételjavaslat")]
      }),
      S("s6", "József Attila: pályaszakaszok", 9, `<p>József Attila (1905–1937) életműve több, jól elkülöníthető szakaszra tagolódik. A korai versek a szegénység és a magány élményét közvetlen hangsúllyal szólaltatják meg (<em>A bánat</em>). A klasszicizáló korszakban a szabad versre jellemző rendezettség, antik formák és a tudatos kompozíció jelenik meg (<em>Mama</em>, 1937). A kései versekben a vers maga válik a gondolkodás eszközévé: a nyelv, a tudat és a világ összefüggéseit vizsgálja (<em>Tudod, hogy nincs bocsánat</em>, <em>Óda</em>).</p><p>A <em>Mama</em> példája alkalmas rövid elemzésre. A vers nemcsak anya–gyermek képet ad: a megszólítás és a visszatérő „mama” szó egyszerre gyermeki és felnőtt hangnemet hordoz. A költői én egyszerre keres biztonságot és ismeri el, hogy a biztonság már nem elérhető. A forma szabad, mégis erősen tagolt; az ismétlések adják a vers zenei keretét.</p><p>Az életmű nem választható le a korszakról: a két világháború közötti magyar irodalom, a Nyugat hatása, a szürrealizmus és a klasszikus hagyomány együtt alakította a költészetét. Ugyanakkor a versek elsődlegesen szövegek: a pszichológiai életrajz nem magyarázat, csak háttér.</p><p>Összehasonlítás: József Attila kései versei és Ady kései istenes versei egyaránt a bizonyosság elvesztéséről szólnak, de míg Ady biblikus hangvételű, József Attila a nyelv és a tudat felől közelít.</p>`, {
        objectives: ["Elkülöníted a pályaszakaszokat.", "Egy rövid részletben azonosítod a hangnem kettősségét."],
        commonMistakes: [{ mistake: "A Mama egyszerű bölcsődalnak olvasása", why: "a vers a felnőtt és a gyermeki nézőpontot egyszerre tartalmazza" }, { mistake: "Az életmű pszichoanalitikus magyarázata önmagában", why: "a vizsga szövegből bizonyítható állításokat kér" }],
        summary: ["Korai – klasszicizáló – kései szakasz.", "Mama: kettős hangnem, ismétlés, szabad forma.", "Nyelv és tudat mint téma."],
        selfCheck: ["Melyik korszakba tartozik a Mama?", "Mit jelent a kettős megszólalás?"],
        sources: [SR("helyi forrás (2.0: nem mellékelt)", "2024 követelmény PDF", "B) 2.1.")]
      }),
      S("s7", "Babits Mihály: a Jónás könyve", 8, `<p>Babits Mihály (1883–1941) a Nyugat főszerkesztője, fordító és költő. Pályája három szakaszra tagolódik: a szimbolista–szecessziós indulás, a háborúellenes versek korszaka és a kései, vallási hangvételű szakasz. A <em>Jónás könyve</em> (1939) ez utóbbihoz tartozik.</p><p>A vers az <strong>objektív líra</strong> példája: Babits nem saját nevén, hanem egy bibliai próféta történetén keresztül beszél önmagáról. A távolságtartás lehetővé teszi, hogy a költő kritikusan szemlélje saját hivatását. A bibliai történetet azonban átírja: Jónás nemcsak engedetlen, hanem később csalódott és számonkérő is; a tök példája Isten irgalmát magyarázza, nem a próféta igazát.</p><p>A mű formája és tartalma összekapcsolódik: a hosszú, hullámzó sorok a menekvés és a visszatérés mozgását követik, a bibliai nyelvű fordulatok pedig a prófétai hangot idézik. A lényeg nem a történet újra mesélése, hanem az a kérdés: <em>van-e joga a költőnek hallgatni, amikor szólnia kellene?</em></p><p>Babits fordítóként is fontos: Dante, Goethe és mások magyarításával a világirodalmat közvetítette. Ez az életmű másik fele, amely a 6. témakörhöz kapcsolódik.</p>`, {
        objectives: ["Magyarázod az objektív líra fogalmát.", "Összeveted a bibliai eredeti és Babits átírását."],
        commonMistakes: [{ mistake: "A Jónás könyvét bibliai szövegnek tekinteni", why: "Babits tudatosan eltér az eredettől" }, { mistake: "A költői én és Jónás teljes azonosítása", why: "az objektív líra éppen a távolságtartásról szól" }],
        summary: ["1939: Jónás könyve, objektív líra.", "Bibliai alap + átírás; a hallgatás kérdése.", "Babits fordítóként is közvetít."],
        selfCheck: ["Mi az objektív líra?", "Miben tér el a történet a Bibliától?"],
        sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 3. tétel (Babits)", "helyi tételjavaslat")]
      }),
      S("s8", "Kosztolányi Dezső: forma és érzékenység", 7, `<p>Kosztolányi Dezső (1885–1936) a Nyugat másik nagy alakja. Költészetében a formai pontosság és az érzéki részletek figyelme párosul; prózájában (<em>Édes Anna</em>) a lélektani ábrázolás és a társadalmi kérdés metszéspontján dolgozik. Míg Ady a nagy szimbólumokban, Kosztolányi a kis, pontosan megfigyelt részletekben gondolkodik.</p><p>A versei gyakran indulnak ki egy hétköznapi tárgyból vagy helyzetból, és a nyelv zeneiségével emelik át a mindennapit. A rím, a ritmus és a szóválasztás nem dísz: a hangulatot és a világról való viszonyt hordozza. Ezért elemzéskor nem elég a témát megnevezni – meg kell nézni, <em>hogyan</em> szól a vers.</p><p>Az <em>Édes Anna</em> című regényben a szolgáló és a gazdag család kapcsolata nemcsak társadalmi konfliktus, hanem a meg nem értés és a hallgatás drámája is. A regény zárlata több olvasatot enged: a cselekmény tényei bizonyíthatók, a motívumok értelmezése vita tárgya lehet.</p><p>Összehasonlítás: Babits és Kosztolányi egyaránt formaművészek, de Babits filozofikusabb, Kosztolányi érzéki és ironikusabb. Ugyanez a különbség mutatkozik Mikszáth anekdotikus és Herczeg konzervatív prózájában is.</p>`, {
        objectives: ["Felismersz egy szövegközeli, részletfigyelő elemzésmódot.", "Összehasonlítod Babits és Kosztolányi hangját."],
        commonMistakes: [{ mistake: "Kosztolányi „csak szépírónak” tartása", why: "a részletek mögött erkölcsi és társadalmi kérdések állnak" }, { mistake: "Egyetlen értelmezés kényszerítése a regény zárlatára", why: "több szöveggel alátámasztható olvasat lehetséges" }],
        summary: ["Nyugat, formaművészet, pontos megfigyelés.", "Édes Anna: hallgatás és társadalmi konfliktus.", "Babits filozofikus, Kosztolányi érzéki hangja."],
        selfCheck: ["Mit jelent a részletfigyelés?", "Melyik regénye a legismertebb?"],
        sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 7. tétel (Kosztolányi)", "helyi tételjavaslat")]
      }),
      S("s9", "Jókai Mór: romantikus regény", 7, `<p>Jókai Mór (1825–1904) a magyar romantikus regény mestere. Műveire jellemző a mozgalmas cselekmény, a nagyszabású jellemek, a történelmi és egzotikus színhelyek, valamint a gazdag képi nyelv. Az <em>Arany ember</em> (1872) Komáromba és a Senki szigetére visz: a főhős, Tímár Mihály meggazdagodik, de a boldogságot nem a vagyonban, hanem Noéminél találja meg.</p><p>A regény központi kérdése erkölcsi: a gazdagság és a boldogság kizárja-e egymást? A kérdés nem egyetlen mondattal dőlt el; a cselekmény, a jellemek és a színhelyek együtt építik fel a választ. A Senki szigete nemcsak földrajzi hely, hanem ellenpont: egy másfajta élet lehetősége.</p><p>Jókai népszerűsége és utóélete is része a követelménynek: a folytatásos regény, a sajtó és a könyvpiac együtt alakította a 19. századi olvasást. Ez a szempont a határterületek témakörhöz kapcsolódik.</p>`, {
        objectives: ["Azonosítod a romantikus regény jegyeit.", "Értelmezed a színhely szimbolikus szerepét."],
        commonMistakes: [{ mistake: "A cselekmény puszta összefoglalása", why: "a téma és a motívumok értelmezése a cél" }, { mistake: "Jókai és Mikszáth hangjának keverése", why: "Jókai patetikusabb, Mikszáth anekdotikusabb" }],
        summary: ["Romantikus regény: mozgalmasság, nagy jellemek.", "Arany ember: vagyon és boldogság ellentéte.", "A Senki szigete ellenpont."],
        selfCheck: ["Mi a regény központi erkölcsi kérdése?", "Mit jelent a sziget?"],
        sources: [SR(REQ, "2024 követelmény – B) 2.1.", "Jókai Mór")]
      }),
      S("s10", "Mikszáth Kálmán és Herczeg Ferenc: a próza két arca", 8, `<p>Mikszáth Kálmán (1847–1910) prózáját az anekdota, a népi közeliség és az ironikus távolságtartás jellemzi. A <em>Jó palócok</em> novelláiban a parasztság ábrázolása nem néprajzi leírás, hanem egy sajátos értékvilág és nyelvhasználat megjelenítése. Az elbeszélő gyakran úgy beszél, mintha maga is a történet résztvevője lenne; ez a beszédhelyzet adja a humorot.</p><p>Herczeg Ferenc (1863–1945) ezzel szemben a konzervatív, történelmi elbeszélés és a fegyelmezett forma képviselője. Prózájában a nemzeti múlt, a hierarchia és a hűség kérdései jelennek meg. A különbség nemcsak téma, hanem hangnem kérdése: Mikszáthnál az anekdota oldja a komolyságot, Herczgnél a komolyság maga a mondanivaló.</p><p>A két szerző összehasonlítása mintát ad bármely két prózaíróhoz: válassz azonos szempontokat (téma, elbeszélői pozíció, nyelv, hangnem, motívum), és minden állításhoz kapcsolj egy műrészletet.</p>`, {
        objectives: ["Jellemzed a mikszáthi anekdotát.", "Összehasonlítod Mikszáth és Herczeg hangnemét."],
        commonMistakes: [{ mistake: "A parasztábrázolás néprajzként olvasása", why: "az irodalmi kérdés a nyelvi ábrázolás és az értékvilág" }, { mistake: "Herczeg és Jókai történelmi témájának összekeverése", why: "Herczeg hangneme konzervatívabb és fegyelmezettebb" }],
        summary: ["Mikszáth: anekdota, irónia, népi közeliség.", "Herczeg: konzervatív történelmi próza.", "Összehasonlítás: azonos szempontok + részlet."],
        selfCheck: ["Mi a Jó palócok műfaja?", "Miben különbözik a két prózaíró hangja?"],
        sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 8. és 4. tétel", "helyi tételjavaslat")]
      }),
      S("s11", "Összehasonlítás és vizsgagyakorlás", 8, `<p>A kötelező szerzők leggyakoribb vizsgafeladata az összehasonlítás. A jó válasz nem két külön életrajz, hanem <strong>egy közös kérdés körül szervezett elemzés</strong>. Például: hogyan szólal meg a haza Vörösmartynál, Petőfinél és Adynál? Vörösmarty ünnepélyes megszólítással és keretes felépítéssel, Petőfi közvetlen programversben, Ady szimbolikus, kritikus képekben.</p><p>A felépítés: (1) a kérdés és a szempontok megjelölése; (2) egy-egy műrészlet rövid idézése; (3) a különbségek és hasonlóságok szövegből való bizonyítása; (4) saját értékelés. A negyedik lépésben megengedett, sőt kívánatos a személyes álláspont, de azt nem szabad tényként feltüntetni.</p><p>A „tény – értelmezés – vélemény” elkülönítése a vizsga egyik legfontosabb készsége. A tény: „a vers zárlata megismétli a nyitányt”. Az értelmezés: „ez keretes szerkezetet hoz létre”. A vélemény: „szerintem ez a keret a remény és a kétség együttesét hangsúlyozza”. Csak az első kettő bizonyítható a szövegből.</p>`, {
        objectives: ["Felépítesz egy összehasonlító választ.", "Elkülöníted a tényt, az értelmezést és a véleményt."],
        commonMistakes: [{ mistake: "Két külön szóbeli felelet összefűzése", why: "a közös kérdés hiányzik" }, { mistake: "Idézet nélküli állítások", why: "a szövegből kell bizonyítani" }],
        summary: ["Közös kérdés → szempontok → részletek → értékelés.", "Tény / értelmezés / vélemény."],
        selfCheck: ["Melyik négy lépése van egy jó összehasonlításnak?", "Mi a különbség az értelmezés és a vélemény között?"],
        sources: [SR(REQ, "2024 követelmény – B) 2.2., Értelmezési szintek", "témák, motívumok, műfajok")]
      })
    ],
    examTips: ["Minden szerzőnél ismerj egy konkrét műcímet és egy rövid részletet.", "A kötelező listát pontosan, név szerint tanuld.", "Összehasonlításkor azonos szempontokat használj."],
    keyTerms: [K("életmű", "Egy szerző összes irodalmi alkotása és pályája."), K("motívum", "Visszatérő kép, tárgy vagy helyzet, amely jelentést hordoz."), K("objektív líra", "Olyan költészet, amely nem közvetlenül a költő nevén szólal meg."), K("balladai homály", "Sűrített, csak utalásokkal jelzett jelentés.")],
    flashcards: [
      F("f1", "Melyik kötelező költő írt a 19. században?", "Petőfi Sándor és Vörösmarty Mihály."),
      F("f2", "Melyik kötelező szerzők prózát írtak?", "Jókai Mór, Mikszáth Kálmán, Herczeg Ferenc."),
      F("f3", "Hány kötelező szerző van a listán?", "Tíz."),
      F("f4", "Mi az objektív líra?", "A költő távolságtartó, más nevében vagy harmadik személyben szólal meg."),
      F("f5", "Mi a balladai homály?", "A jelentés sűrítése, utalásokkal való sejtetés."),
      F("f6", "Melyik Ady-kötet hozta az áttörést 1906-ban?", "Az Új versek."),
      F("f7", "Mi József Attila klasszicizáló korszakának fontos verse?", "A Mama."),
      F("f8", "Mi Babits objektív lírájának példája?", "A Jónás könyve.")
    ],
    practice: [
      P("p1", "text", "Sorolj fel három kötelező szerzőt!", "Például Ady Endre, Arany János, József Attila", "Ezek a nevek szerepelnek a középszintű követelményben.", "2024 követelmény – B) 2.1"),
      P("p2", "mcq", "Melyik szerző nincs a középszintű kötelező listán?", ["Babits Mihály", "Kosztolányi Dezső", "Mikszáth Kálmán", "Radnóti Miklós"], 3, "Radnóti Miklós a 19–20. századi választható szerzők (3. témakör) közé tartozik.", "2024 követelmény – B) 2.1/2.3"),
      P("p3", "mcq", "Melyik mű Ady Endre költészetének áttörését jelenti?", ["Versek (1899)", "Még egyszer", "Új versek (1906)", "Vér és arany (1907)"], 2, "Az Új versek 1906-ban jelent meg, és a Nyugat körében újított.", "2024 követelmény – B) 2.1; Magyar-irodalom-tetelek.docx"),
      P("p4", "text", "Hasonlítsd össze Vörösmarty Szózatát és Petőfi A XIX. század költői című versét két szempont szerint!", "Szempont lehet a megszólalás módja (ünnepélyes megszólítás vs. közvetlen program), a hangnem (patosz vs. harcos optimizmus), a jövő képe (jobb kor eljövetele vs. Kánaán).", "A részletes értékelés szempontok: azonos szempontok, egy-egy részlet, szövegből bizonyított különbség, saját értékelés.", "2024 követelmény – B) 2.2"),
      P("p5", "text", "Mit jelent a balladai homály az Ágnes asszonyban?", "A cselekmény sűrített, in medias res kezdődik; a véres lepedő, a fény és az évszakok néhány szóval utalnak a bűnre és a büntetésre.", "Nem szabad egyetlen szóval megmagyarázni: a ballada több olvasatot enged.", "Magyar-irodalom-tetelek.docx – 2. tétel"),
      P("p6", "mcq", "Melyik fogalom jellemzi Babits Jónás könyvét?", ["Népiesség", "Objektív líra", "Szabadverses realizmus", "Abszurd dráma"], 1, "A költő bibliai alak nevében, távolságtartóan szólal meg.", "2024 követelmény – B) 2.1; Magyar-irodalom-tetelek.docx – 3. tétel"),
      P("p7", "text", "Milyen kétféle beszédmódot találsz József Attila Mamájában?", "A gyermeki biztonságkeresés és a felnőtt, tudatos hangsúly egyszerre jelenik meg; az ismétlődő megszólítás köti össze őket.", "A válasz elfogadható, ha a kettősséget a szöveg formai elemeivel is alátámasztja.", "2024 követelmény – B) 2.1")
    ],
    pretest: [
      P("q1", "mcq", "Melyik szerző tartozik a kötelező tízhez?", ["Móricz Zsigmond", "Arany János", "Radnóti Miklós", "Weöres Sándor"], 1, "Arany János szerepel a kötelező listán.", KOV),
      P("q2", "mcq", "Melyik kötet Ady Endréé?", ["Új versek", "A Reményhez", "Toldi", "Szózat"], 0, "Az Új versek 1906-ban jelent meg.", KOV),
      P("q3", "text", "Mit jelent az életműbeli elhelyezés?", "A műnek az adott szerző pályáján belüli szakaszához és a korszakhoz való kapcsolását.", "Önmagában a műcím nem elég.", KOV),
      P("q4", "mcq", "Ki írta az Édes Annát?", ["Babits Mihály", "Kosztolányi Dezső", "Mikszáth Kálmán", "Herczeg Ferenc"], 1, "Kosztolányi Dezső regénye.", KOV)
    ],
    recall: [
      R("r-kotelezo-1", "s2", "Melyik Ady-versben jelenik meg a héja-motívum?", "A Héja-nász az avaronban.", ["Héja", "avar"]),
      R("r-kotelezo-2", "s3", "Melyik Arany-ballada központi motívuma a véres lepedő?", "Az Ágnes asszony.", ["lepedő", "Ágnes"]),
      R("r-kotelezo-3", "s5", "Milyen szerkezetű a Szózat?", "Keretes: a zárlat megismétli a nyitány sorait.", ["keretes", "nyitány"]),
      R("r-kotelezo-4", "s6", "Melyik József Attila-vers nevében szólal meg a költő közvetlenül anyjához?", "A Mama.", ["Mama"]),
      R("r-kotelezo-5", "s7", "Mi Babits Jónás könyvének műfaji sajátossága?", "Objektív líra: bibliai alak nevében szólal meg.", ["objektív", "Jónás"])
    ]
  };

  /* ---------- 2. Régi magyar irodalom a 18. század végéig ---------- */
  t = byId("h-regi-magyar");
  t.weight = 7; t.minutes = 28;
  t.summary = "A középkortól a 18. század végéig: vallásos és világi irodalom, humanizmus,-barokk, kuruc líra és a választható szerzők.";
  ["Janus Pannonius, Balassi Bálint, Zrínyi Miklós, Mikes Kelemen, Csokonai Vitéz Mihály.", "A reformáció vallásos és világi irodalma, a barokk, a kuruc kor lírája.", "Egy-két mű világlátásának és kifejezésmódjának bemutatása."].forEach(function (x) { if (t.req.indexOf(x) < 0) t.req.push(x); });
  D.content["h-regi-magyar"] = {
    intro: "A régi magyar irodalom választható témakör. A követelmény öt szerzőt és négy korszak-/műfajkört nevez meg; a vizsga egy-két mű lényegre törő értelmezését, műrészleteket és memoritereket kér. A szövegeket nem mai nyelvérzékkel, hanem műfajuk és koruk felől kell olvasni.",
    meta: { objectives: ["Azonosítod a fő korszakokat.", "Értelmezed egy régi szöveg műfaját és célját.", "Elhelyezed a választható szerzőket."], prerequisites: [{ id: "h-irod-kronologia", title: "Kronológia", why: "a korszakok sorrendje" }], route: ["Középkor", "Reformáció", "Humanizmus és barokk", "18. század"], overview: ["Vallásos és világi vonulat egyaránt jelen van.", "A nyelvemlékek és a memoriterek külön figyelmet érdemelnek."], sources: [SR(REQ, "2024 követelmény – B) 2.2.", "régi magyar irodalom")] },
    sections: [
      S("s1", "Középkor: nyelvemlékek, legenda, krónika", 7, `<p>A középkori magyar irodalom szóbeliség és írásbeliség határán áll. A <em>Halotti beszéd és könyörgés</em> (12. század vége) leginkább tanító, figyelmeztető szöveg: a beszélő az emberi mulandóságról és az isteni irgalomról szól. Az <em>Ómagyar Mária-siralom</em> (1300 körül) ezzel szemben személyes fájdalmat, anyai gyászt jelenít meg lírai formában. Ugyanahhoz a korszakhoz tartoznak, mégis más a beszédhelyzetük.</p><p>A <strong>legenda</strong> erkölcsi példát ad (például Szent Margit élete), a <strong>krónika</strong> pedig a múlt eseményeit beszéli el, gyakran mondai elemekkel keverve. Egyik sem regény a mai értelemben: a műfaj célja határozza meg a szerkezetet.</p><p>A régi szövegeknél három lépés segít: (1) a műfaj és a cél azonosítása; (2) az archaikus szavak és mondattan felismerése; (3) annak megállapítása, mi a mai olvasó számára is érvényes jelentés. A „világ világa, virágnak virága” megszólítás például nem díszítés: a Mária-siralom értékhierarchiát fejez ki.</p>`, {
        objectives: ["Megkülönbözteted a legendát és a krónikát.", "Értelmezed a két fő nyelvemléket."],
        commonMistakes: [{ mistake: "Régi szavak mai jelentéssel olvasása", why: "a szóhasználat és a mondatszerkezet is eltér" }, { mistake: "A legenda meseként kezelése", why: "a legenda erkölcsi és vallási céllal íródott" }],
        summary: ["Halotti beszéd: tanítás; Mária-siralom: lírai gyász.", "Legenda = példa; krónika = történet.", "Műfaj + kor + cél együtt."],
        selfCheck: ["Mi a különbség a két nyelvemlék hangneme között?", "Mit jelent a krónika mondai eleme?"], sources: [SR(REQ, "2024 követelmény – B) 2.2.")]
      }),
      S("s2", "A reformáció és az anyanyelvű kultúra", 7, `<p>A 16. századi reformáció az anyanyelvű kultúra születését hozta el. Károli Gáspár Biblia-fordítása (1590) nemcsak vallási esemény: a magyar nyelv irodalmi használatát is megalapozta. A Biblia hatása a későbbi irodalomban is mérhető – Ady, Babits vagy József Attila képei gyakran biblikusak.</p><p>A reformáció <strong>világi</strong> irodalma sem választható le a vallásostól: az iskolai színjátékok, az énekek és a vitairatok mind a nyelv és a meggyőzés eszközei. Ugyanakkor megjelenik a világi témájú költészet, a népszerű nyomtatványok és a históriás énekek közegében.</p><p>A vizsgán a lényeg: a művet a művelődési változás részeként tudod bemutatni. Nem elég a dátum – meg kell mutatnod, hogyan változott meg az írás és az olvasás köre, és hogyan kapcsolódik ez egy konkrét szöveghez.</p>`, {
        objectives: ["Összekapcsolod a reformációt az anyanyelvűséggel.", "Tudod, miért fontos a Biblia hatása."],
        commonMistakes: [{ mistake: "A reformáció csak vallási eseményként való kezelése", why: "a nyelv és az irodalom átalakulása is része a témának" }],
        summary: ["1590: Károli-Biblia.", "Anyanyelv, iskola, nyomtatás, meggyőzés.", "Biblikus motívumok a későbbi irodalomban."],
        selfCheck: ["Mit változtatott a reformáció a magyar irodalmon?", "Melyik későbbi költőnél találsz biblikus képeket?"], sources: [SR(REQ, "2024 követelmény – B) 2.2.")]
      }),
      S("s3", "Janus Pannonius: humanista költészet", 6, `<p>Janus Pannonius (1434–1472) a magyar humanizmus kiemelkedő alakja. Latin nyelvű verse – például a <em>Pannónia dicsérete</em> – az antik műfajokat és a személyes költői hivatást kapcsolja össze. A vers megjelenítette, hogy a magyar föld is „ontja a szép dalokat”: a költő hazája műveltségében hisz.</p><p>A humanizmus nem pusztán stílus: az antik szerzők tanulmányozása, a személyes méltóság és a műveltség eszménye határozza meg. Ugyanakkor Janus latinul írt – ezért külön kérdés, hogyan lesz a humanista költészet magyar nyelvűvé Balassinál.</p><p>Egy rövid részlet elemzésekor nézd meg a megszólítást, az antik utalásokat és a hangsúlyt: a dicséret nem udvarias frázis, hanem a magyar műveltség programja.</p>`, {
        objectives: ["Azonosítod a humanista vonásokat.", "Értelmezed a Pannónia dicséretét."],
        commonMistakes: [{ mistake: "A latin nyelvűség figyelmen kívül hagyása", why: "a nyelvválasztás maga is korszaki sajátosság" }],
        summary: ["15. század, humanizmus, latin nyelv.", "Antik műfajok + költői hivatás + hazatudat."],
        selfCheck: ["Mi jellemzi a humanizmust?", "Mit dicsér Janus verse?"], sources: [SR(REQ, "2024 követelmény – B) 2.2.")]
      }),
      S("s4", "Balassi Bálint: reneszánsz és végvári líra", 8, `<p>Balassi Bálint (1554–1594) költészetében a reneszánsz embereszmény, a katonaélet és a vallásos érzékenység találkozik. Az <em>Egy katonaének</em> a végvári életformát mutatja be: a „szebb dolog az végeknél” kezdetű költői kérdés magában hordja a választ. A vers három pillérre épül: a természeti szépség, a vitézi erény és a dicsőség vágya.</p><p>A vers formája a <strong>Balassi-strófa</strong>: három sor, soronként 19 szótag, aab ccb ddb rímképlettel. A rím tagolása nem véletlen – a négy sor alapján a költő kétféle hangnemet váltogat: a természet leírását és a harci dicséretet.</p><p>A <em>Adj már csendességet…</em> ezzel szemben bűnbánó, vallásos vers: a megtérés és az irgalom kérdése áll középpontban. Az <em>Egy katonaének</em> és ez a vers együtt mutatja Balassi két arcát: a külvilág felé forduló vitézt és a belső megtisztulást kereső embert.</p><p>A szerelem költészete (például a <em>Tartózkodó kérelem</em>) a lovagi hagyomány és a reneszánsz egyéni érzés keveréke.</p>`, {
        objectives: ["Felismersz egy Balassi-strófát.", "Összekapcsolod a formát és a hangsúlyt."],
        commonMistakes: [{ mistake: "A végvári vers pusztán harci dicséretként olvasása", why: "a természeti képek és az értékrend is része a mondanivalónak" }, { mistake: "A vallásos és a szerelmi vers szembeállítása", why: "ugyanannak a költői személyiségnek két arcáról van szó" }],
        summary: ["Balassi-strófa: 3×19 szótag, aab ccb ddb.", "Egy katonaének: természet + erény + dicsőség.", "Adj már csendességet: bűnbánat."],
        selfCheck: ["Hány szótagú a Balassi-strófa sora?", "Mi a vers három pillére?"], sources: [SR(SHARE, "memoriterek.docx – Balassi-részletek", "szöveghű memoriter")]
      }),
      S("s5", "Zrínyi Miklós és a barokk", 7, `<p>Zrínyi Miklós (1620–1664) <em>Szigetvetés</em> című eposza a szigetvári küzdelmet dolgozza fel. A mű a barokk irodalom magyar csúcsa: a valóságot a hit és a hősi eszmény szférájába emeli. A barokk jellemzői – a mozgalmasság, a hatalmas méretek, a festőiség, a díszesség – itt a nemzeti történelem szolgálatában állnak.</p><p>Az eposz klasszikus kellékei (invokáció, propozíció, in medias res, csodás elem, állandó jelzők) megjelennek, de a mű sajátossága a <em>hasznosság</em> gondolata: a költészet a haza szolgálatában áll. Zrínyi <em>Akadémia</em> című munkája is című munkája is ezt a programot fogalmazza meg.</p><p>A barokkot a 17. század ellenreformációja és a harmadik irány is meghatározza: a vallásos meggyőzés mellett a világi hatalom és a nemzeti sors kérdése is előtérbe kerül.</p>`, {
        objectives: ["Felsorolod a barokk jegyeit.", "Értelmezed a Zrínyi-féle eposzfelfogást."],
        commonMistakes: [{ mistake: "A barokkot pusztán díszes stílusnak tartani", why: "a világlátás és a meggyőzési szándék a meghatározó" }],
        summary: ["Szigetvetés: hősi eposz, barokk.", "Eposzi kellékek + a haza szolgálata.", "17. század: ellenreformáció és nemzeti sors."],
        selfCheck: ["Mik a barokk fő stílusjegyei?", "Mi a Zrínyi-féle eposz célja?"], sources: [SR(REQ, "2024 követelmény – B) 2.2.")]
      }),
      S("s6", "Mikes Kelemen, kuruc líra, Csokonai", 8, `<p>Mikes Kelemen (1690–1761) <em>Törökországi levelei</em> a száműzetés és az otthonvágy irodalma. A levélformát nemcsak műfaji keretként használja: az író sajátos, egyszerű, mégis reflektív hangneme teszi a művet irodalmi értékűvé. A „bujdosás” élménye később is visszatérő motívum.</p><p>A 17–18. század népszerű világi költészete, a <strong>kuruc kor lírája</strong> a szabadságharcok élményét és a bujdosás hangulatát őrzi. Ezek a szövegek gyakran népi formában, énekelhetően szólnak – a műfaj itt is a célhoz igazodik.</p><p>Csokonai Vitéz Mihály (1773–1805) a felvilágosodás és a romantika határán áll. A <em>Tartózkodó kérelem</em> és <em>A Reményhez</em> című versei a személyes érzéseket közvetlen, gyakran ironikus formában szólaltatják meg. Ez az ironikus távolságtartás különbözteti meg az Adyéhoz hasonló későbbi szimbolikus megjelenítéstől.</p>`, {
        objectives: ["Jellemzed a Mikes-féle levélformát.", "Összekapcsolod a kuruc lírát a korszakkal."],
        commonMistakes: [{ mistake: "A Törökországi leveleket naplónak tekinteni", why: "irodalmi levélciklus, tudatosan szerkesztett" }, { mistake: "Csokonai és a romantikus patosz keverése", why: "Csokonainál az ironikus játékosság dominál" }],
        summary: ["Mikes: száműzetés, levélforma, otthonvágy.", "Kuruc líra: bujdosás, népi forma.", "Csokonai: közvetlenség, irónia."],
        selfCheck: ["Miért irodalom a Törökországi levelek?", "Mit jelent a kuruc kor lírája?"], sources: [SR(REQ, "2024 követelmény – B) 2.2.")]
      })
    ],
    examTips: ["A régi szöveget műfaja és kora szerint olvasd.", "A memoritereket szöveghűen tanuld – a szóbelin is számítanak."],
    keyTerms: [K("históriás ének", "Történelmi eseményt elbeszélő, énekelt költészet."), K("invokáció", "A múzsa segítségül hívása az eposz elején."), K("Balassi-strófa", "Háromsoros, 19 szótagos sorokból álló versszak.")],
    flashcards: [F("f1", "Melyik két fő nyelvemlék ismert a középkorból?", "A Halotti beszéd és az Ómagyar Mária-siralom."), F("f2", "Ki írta a Szigetvetést?", "Zrínyi Miklós."), F("f3", "Melyik mű Mikes Kelemené?", "A Törökországi levelek."), F("f4", "Mi a Balassi-strófa rímképlete?", "aab ccb ddb.")],
    practice: [
      P("p1", "text", "Milyen műfajú a Halotti beszéd, és mi a célja?", "Tanító, figyelmeztető szöveg: az emberi mulandóságról és az isteni irgalomról szól.", "A műfaj és a beszédhelyzet együtt adja a választ.", "2024 követelmény – B) 2.2"),
      P("p2", "mcq", "Melyik szerző nem szerepel a régi magyar irodalom választható listáján?", ["Janus Pannonius", "Balassi Bálint", "Csokonai Vitéz Mihály", "Berzsenyi Dániel"], 3, "Berzsenyi a 19–20. századi portrék közé tartozik.", "2024 követelmény – B) 2.2/2.3"),
      P("p3", "mcq", "Mi a Szigetvetés műfaja?", ["Legenda", "Eposz", "Szonett", "Vígjáték"], 1, "Zrínyi eposza a barokk magyar csúcsa.", "2024 követelmény – B) 2.2"),
      P("p4", "text", "Hasonlítsd össze az Egy katonaének és az Adj már csendességet hangnemét!", "Az első a vitézi erényt és a dicsőséget dicséri természeti képekkel; a másik bűnbánó, vallásos, a belső megtisztulásra irányul.", "Két külön mű, de ugyanannak a költőnek a két arca.", "memoriterek.docx")
    ],
    pretest: [
      P("q1", "mcq", "Melyik korszakhoz tartozik a Mária-siralom?", ["Reneszánsz", "Középkor", "Barokk", "Romantika"], 1, "1300 körül keletkezett.", KOV),
      P("q2", "mcq", "Ki fordította le a Bibliát 1590-ben?", ["Károli Gáspár", "Janus Pannonius", "Mikes Kelemen", "Csokonai"], 0, "Károli Gáspár Biblia-fordítása 1590-ben jelent meg.", KOV),
      P("q3", "text", "Mit jelent a kuruc kor lírája?", "A 17–18. századi népszerű világi költészet, a szabadságharcok és a bujdosás élményével.", "A műfaj és a történelmi háttér együtt magyarázza.", KOV)
    ],
    recall: [
      R("r-regi-1", "s1", "Melyik a két legkorábbi magyar nyelvemlék?", "A Halotti beszéd és az Ómagyar Mária-siralom.", ["Halotti", "Mária"]),
      R("r-regi-2", "s4", "Hány szótagú a Balassi-strófa egy sora?", "Tizenkilenc.", ["19", "tizenkilenc"]),
      R("r-regi-3", "s5", "Ki írta a Szigetvetést?", "Zrínyi Miklós.", ["Zrínyi"]),
      R("r-regi-4", "s6", "Mi Mikes Kelemen fő műve?", "A Törökországi levelek.", ["Törökországi"])
    ]
  };

  /* ---------- 3. Portrék, metszetek, látásmódok (19–20. század) ---------- */
  t = byId("h-portrae");
  t.weight = 8; t.minutes = 32;
  t.summary = "Választható szerzők a 19–20. századból: Berzsenyitől Szabó Magdáig. Életmű, pályaszakaszok, műrészletek és összehasonlítás.";
  ["Berzsenyi Dániel, Kölcsey Ferenc, Gárdonyi Géza, Krúdy Gyula, Márai Sándor.", "Móricz Zsigmond, Radnóti Miklós, Örkény István, Pilinszky János, Szabó Magda.", "A lista egy hasonló jelentőségű szerzővel bővíthető."].forEach(function (x) { if (t.req.indexOf(x) < 0) t.req.push(x); });
  D.content["h-portrae"] = {
    intro: "Ez a témakör választható szerzőket tartalmaz: a felsoroltak közül nem kell mindenkit ismerni, de a kiválasztott szerzőnél életműszintű felkészültség várható. A vizsga a műveket a pálya és a korszak összefüggésében kér értelmezni.",
    meta: { objectives: ["Portrét készítesz egy választható szerzőről.", "Egy műrészletből azonosítod a korszakot és a hangnemet.", "Összehasonlítod a pályaszakaszokat."], prerequisites: [{ id: "h-irod-elemzes", title: "Műelemzés", why: "a szövegközeli érveléshez" }], route: ["Klasszicizmus", "Próza", "Nyugat és kortársak", "Összehasonlítás"], overview: ["A lista bővíthető egy hasonló jelentőségű szerzővel.", "A regionális szerzők a 4. témakörben szerepelnek."], sources: [SR(REQ, "2024 követelmény – B) 2.3.", "választható szerzők")] },
    sections: [
      S("s1", "A portré mint elemzési keret; Berzsenyi és Kölcsey", 7, `<p>Az irodalmi portré nem életrajz: a fordulópontokat úgy mutatja be, hogy közben a művek nyelvét is értelmezi. A jó portré három réteget kapcsol össze: életút, életmű és korszak.</p><p><strong>Berzsenyi Dániel</strong> (1776–1836) a klasszicizmus és a romantika határán áll. <em>A magyarokhoz</em> című versében a haza sorsa és az antik erényszemlélet kapcsolódik össze: „Romlásnak indult hajdan erős magyar!” – a megszólítás nem dicséret, hanem figyelmeztetés. <em>A közelítő tél</em> ezzel szemben természeti képet ad, de a leírás mögött az emberi élet mulandósága húzódik meg.</p><p><strong>Kölcsey Ferenc</strong> (1790–1838) <em>Himnusz</em>a (1823) nem egyszerű nemzeti ima: a vers a bűn és a büntetés, a múlt és a jövő közötti feszültséget mutatja, és a „Szánd meg Isten a magyart” sorral zárul. <em>Zrínyi második éneke</em> ugyanennek a költői énnek a másik arcát mutatja: a sorsra hagyott haza felelősségét.</p><p>Berzsenyi és Kölcsey együtt a „Berzsenyi és Kazinczy”, illetve „Berzsenyi és Kölcsey” kapcsolódásokat is felidézik a követelményben – ezek nem mellékes adatok, hanem értelmezési szempontok.</p>`, {
        objectives: ["Felépítesz egy portrét.", "Értelmezed a Himnusz kettős hangnemét."],
        commonMistakes: [{ mistake: "Az életrajz önmagában", why: "mindig kapcsold a művekhez" }, { mistake: "A Himnusz egyértelmű diadalversként olvasása", why: "a vers a bűnbánat és a könyörgés hangnemét viseli" }],
        summary: ["Portré = életút + mű + korszak.", "Berzsenyi: klasszikus forma, erkölcsi komolyság.", "Kölcsey: Himnusz – könyörgés és történelem."],
        selfCheck: ["Mi nem azonos az irodalmi portréval?", "Mit jelent a Himnusz zárlata?"], sources: [SR(REQ, "2024 követelmény – B) 2.3.")]
      }),
      S("s2", "Gárdonyi, Krúdy, Márai – a próza három hangja", 7, `<p><strong>Gárdonyi Géza</strong> (1863–1922) prózájában a népi és a történelmi látásmód keveredik. Az <em>Egy falum</em> és az <em>A láthatatlan ember</em> egyaránt a kisember és a nagy történelem találkozását mutatja.</p><p><strong>Krúdy Gyula</strong> (1878–1933) a magyar próza egyik legkülönlegesebb hangja: a hangsúly nem a cselekményen, hanem a hangulaton, a városi élet és a múlt atmoszféráján van. Mondatai hosszúak, festőiek, gyakran líraiak – ezért prózája a líra és az epika határán áll.</p><p><strong>Márai Sándor</strong> (1900–1989) emigráns íróként a veszteség, az emlékezet és az erkölcsi tisztánlátás prózáját írta. <em>A gyertyák lángja már leégett…</em> című művében a személyes emlék és a történelmi áttekintés kapcsolódik össze.</p><p>A három szerző összehasonlítása jól mutatja, hogy a próza nem csak „történet”: lehet népi, hangulati vagy emlékezeti jellegű.</p>`, {
        objectives: ["Megkülönbözteted a három prózahangot.", "Értelmezed a hangulati prózát."],
        commonMistakes: [{ mistake: "Krúdy cselekmény nélküli prózájának hiányosságként való értékelése", why: "a hangulat és a nyelv itt hordozza a jelentést" }],
        summary: ["Gárdonyi: népi + történelmi.", "Krúdy: hangulat, lírai próza.", "Márai: emlékezet, erkölcsi kérdések."],
        selfCheck: ["Mi jellemzi Krúdy mondatait?", "Miben különbözik Márai és Gárdonyi?"], sources: [SR(REQ, "2024 követelmény – B) 2.3.")]
      }),
      S("s3", "Móricz Zsigmond", 7, `<p>Móricz Zsigmond (1879–1942) a magyar realizmus egyik legfontosabb prózaírója. Műveiben a vidéki élet, a szegénység, a család és a hatalom kérdései jelennek meg. <em>Az örvényben</em> vagy a <em>Levelek a zárdából</em> című írások nemcsak társadalmi helyzetet ábrázolnak, hanem azt is megmutatják, hogyan lesz az egyéni élményből nyelvi szerkezet.</p><p>Móricz elbeszélésmódjára jellemző a népi nyelv és az irodalmi nyelv keverése, a gyors párbeszédek és a konkrét részletek. A „lélekábrázolás” nála nem pszichológiai elemzés, hanem a beszéd és a cselekedetek révén történik.</p><p>A Nyughatatlan életmű része a lapalapítás és a szerkesztőségi munka is: 1929-ben Babittal együtt vette át a Nyugat vezetését, majd 1933-ban kivált. Ez a tény nem életrajzi kuriozitás, hanem a korszak irodalmi nyilvánosságának része.</p>`, {
        objectives: ["Azonosítod a magyar realizmus jegyeit Móricznál.", "Értelmezed a beszéd alapú jellemábrázolást."],
        commonMistakes: [{ mistake: "A realizmust fényképszerű ábrázolásként érteni", why: "a lényeg a társadalmi összefüggések és a jellemek feltárása" }],
        summary: ["Realizmus: társadalom + jellem + nyelv.", "Párbeszéd és részlet helyett pszichologizálás.", "Nyugat-szerkesztői szerep."],
        selfCheck: ["Mi jellemzi Móricz jellemábrázolását?", "Mi volt a szerepe a Nyugatnál?"], sources: [SR(REQ, "2024 követelmény – B) 2.3.")]
      }),
      S("s4", "Radnóti, Juhász, Tóth Árpád, Szabó Lőrinc", 8, `<p><strong>Radnóti Miklós</strong> (1909–1944) költészetét a zsidóüldözés és a háború élménye hatja át. A <em>Bori notesz</em> utolsó versei (például a <em>Nem tudhatom…</em>) a személyes sorsot és a haza sorsát egyetlen képben kapcsolják össze. A vers nem „hazafias költemény” a szó hagyományos értelmében: a megszólaló a kivetetettségből beszél.</p><p><strong>Juhász Gyula</strong> (1883–1937) lírája a magány, a szerelem és a szülőföld hangjait ötvözi; <strong>Tóth Árpád</strong> (1885–1928) a formai pontosság és a képi gazdagság költője; <strong>Szabó Lőrinc</strong> (1900–1957) pedig a látvány és a gondolat szimultán jelenlétéről ismert (<em>Te meg a világ</em>).</p><p>Ez a négy költő jól alkalmas összehasonlításra: mindegyik a 20. század első felében alkotott, mégis más a beszédhelyzetük. Radnóti a történelmi katasztrófa felől, Juhász a személyes magányból, Tóth a formából, Szabó Lőrinc a megfigyelésből indul.</p>`, {
        objectives: ["Azonosítod a háborús líra sajátosságait.", "Összehasonlítod négy költő beszédhelyzetét."],
        commonMistakes: [{ mistake: "Radnóti verseinek pusztán életrajzi olvasata", why: "a versek szövege és formája önálló értelmezést kínál" }],
        summary: ["Radnóti: Bori notesz, kivetetettség és haza.", "Juhász: magány; Tóth: forma; Szabó Lőrinc: látvány."],
        selfCheck: ["Melyik Radnóti-kötet a legkésőbbi?", "Mi különbözteti meg a négy költőt?"], sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 12. tétel (Radnóti)", "helyi tételjavaslat")]
      }),
      S("s5", "Örkény István és Karinthy Frigyes: humor és abszurd", 8, `<p><strong>Örkény István</strong> (1912–1979) <em>Tóték</em> című kisregénye az abszurd és a groteszk magyar klasszikusa. A főhős, Tót úgy próbál megfelelni a hatalomnak, hogy közben teljesen eltávolodik önmagától. A mű nyelvi eszközei – a groteszk párbeszéd, az ismétlés, a váratlan fordulat – a nevetés és a borzadály egyszerre való kiváltását szolgálják.</p><p>A <em>Egypercesek</em> műfaja külön figyelmet érdemel: a rövid szövegek a csattanó és a nyelvi játék segítségével sűrítenek élethelyzetet. Ez a műfaj a határterületek témakörhöz is kapcsolódik.</p><p><strong>Karinthy Frigyes</strong> (1887–1938) a magyar humor másik nagy alakja. <em>Földi léghajók</em> című kötetében a képzelet és a nyelvi lelemény dominál; humora nemcsak szórakoztat, hanem a nyelv korlátait is kifigurázza.</p><p>A két szerző összehasonlítása: mindkettő a nevetés eszközével dolgozik, de Örkény a hatalom és az erkölcs abszurditását, Karinthy a nyelv és a gondolkodás játékát mutatja.</p>`, {
        objectives: ["Felismersz egy groteszk helyzetet.", "Értelmezed a csattanó szerepét."],
        commonMistakes: [{ mistake: "A Tótékot mint egyszerű vígjátékot olvasni", why: "a humor mögött erkölcsi és történelmi kérdés áll" }],
        summary: ["Örkény: Tóték, egypercesek, groteszk.", "Karinthy: nyelvi játék, képzelet.", "Nevetés + értelmezés."],
        selfCheck: ["Mi a groteszk lényege?", "Melyik Örkény-mű a legismertebb?"], sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 13. tétel (Örkény)", "helyi tételjavaslat")]
      }),
      S("s6", "Pilinszky, Nagy László, Weöres, Szabó Magda", 8, `<p><strong>Pilinszky János</strong> (1921–1983) versei a csend, a szemlélődés és a transzcendencia lírája. Rövid, tömör szövegeiben egy-egy látvány (egy kéz, egy arc, egy tárgy) válik a teljes emberi helyzet jelévé.</p><p><strong>Nagy László</strong> (1925–1978) ezzel szemben a népi és a mitikus képek gazdagságát viszi színre; költészete mozgalmas, zenei, színekben gondolkodó.</p><p><strong>Weöres Sándor</strong> (1913–1989) a nyelvi játék és a műfaji keveredés mestere. <em>A teljesség felé</em> vagy a <em>Pszyche</em> című művei a líra, a filozófia és a játék határán mozognak.</p><p><strong>Szabó Magda</strong> (1917–2007) prózájában a női személyiség, az emlékezet és az erkölcsi döntések állnak középpontban. Az <em>Ajtó</em> című regény a gondoskodás és a méltóság, a segítség és a megaláztatás közötti határt vizsgálja; filmadaptációja a 8. témakörbe vezet.</p><p>A négy szerző közös pontja, hogy mindegyik sajátos nyelvet hozott létre – ezért portréjukat nem a témák, hanem a <em>beszédmód</em> alapján érdemes összehasonlítani.</p>`, {
        objectives: ["Jellemzed a csend líráját.", "Összekapcsolod Szabó Magda regényét az adaptációval."],
        commonMistakes: [{ mistake: "Pilinszky csendjét ürességnek olvasni", why: "a csend itt jelentéshordozó, nem hiány" }],
        summary: ["Pilinszky: tömör, szemlélődő.", "Nagy László: mozgalmas, mitikus.", "Weöres: játék; Szabó Magda: emlékezet és erkölcs."],
        selfCheck: ["Mi jellemzi Pilinszky verseit?", "Mi Szabó Magda legismertebb regénye?"], sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 20. tétel (Szabó Magda)", "helyi tételjavaslat")]
      })
    ],
    examTips: ["A választható listából érdemes 3–4 szerzőt alaposan ismerni.", "A portréban minden állításhoz kapcsolj műrészletet."],
    keyTerms: [K("irodalmi portré", "Életút, életmű és korszak összekapcsoló bemutatása."), K("groteszk", "A nevetés és a borzadály egyszerre ható ábrázolásmód."), K("hangulati próza", "Olyan elbeszélés, ahol a hangulat hordozza a jelentést.")],
    flashcards: [F("f1", "Ki írta a Bori noteszt?", "Radnóti Miklós."), F("f2", "Mi Örkény legismertebb kisregénye?", "A Tóték."), F("f3", "Melyik mű Szabó Magdáé?", "Az ajtó."), F("f4", "Mi jellemzi Krúdy prózáját?", "A hangulat és a lírai nyelv.")],
    practice: [
      P("p1", "text", "Mit jelent az irodalmi portré?", "Az életút, az életmű és a korszak összekapcsoló, művekkel alátámasztott bemutatása.", "Nem azonos az életrajzzal.", "2024 követelmény – B) 2.3"),
      P("p2", "mcq", "Melyik szerző tartozik a 3. témakörhöz?", ["Ady Endre", "Radnóti Miklós", "Zrínyi Miklós", "Szophoklész"], 1, "Radnóti a 19–20. századi választható szerzők között szerepel.", "2024 követelmény – B) 2.3"),
      P("p3", "text", "Hasonlítsd össze Örkény és Karinthy humorát!", "Örkény a hatalom abszurditását és a szerepviselkedést, Karinthy a nyelv játékát és a képzeletet mutatja.", "A szempontok: téma, eszköz, hatás.", "Magyar-irodalom-tetelek.docx – 13. tétel"),
      P("p4", "mcq", "Melyik műfajban írt Örkény rövid szövegeket?", ["Egyperces", "Szonett", "Legenda", "Epigramma"], 0, "Az egypercesek rövid, csattanóra épülő szövegek.", "2024 követelmény – B) 2.8")
    ],
    pretest: [
      P("q1", "mcq", "Ki írta a Himnuszt?", ["Berzsenyi Dániel", "Kölcsey Ferenc", "Vörösmarty Mihály", "Petőfi Sándor"], 1, "Kölcsey Ferenc 1823-ban.", KOV),
      P("q2", "mcq", "Melyik mű Móriczé?", ["Tóték", "Az ajtó", "Az örvényben", "Bori notesz"], 2, "Móricz Zsigmond műve.", KOV),
      P("q3", "text", "Mit jelent a groteszk?", "A nevetés és a borzadály egyszerre történő kiváltása.", "Örkény Tótékja példa erre.", KOV)
    ],
    recall: [
      R("r-portrae-1", "s1", "Ki írta A magyarokhoz című verset?", "Berzsenyi Dániel.", ["Berzsenyi"]),
      R("r-portrae-2", "s4", "Melyik Radnóti-kötet utolsó versei a Bori noteszben vannak?", "A Bori notesz.", ["Bori"]),
      R("r-portrae-3", "s5", "Mi az egyperces?", "Rövid, csattanóra épülő prózai műfaj.", ["egyperces", "csattanó"]),
      R("r-portrae-4", "s6", "Mi Szabó Magda legismertebb regénye?", "Az ajtó.", ["ajtó"])
    ]
  };

  /* ---------- 4. Metszetek a határon túli magyar irodalomból ---------- */
  t = byId("h-hatarontul");
  t.weight = 6; t.minutes = 24;
  t.summary = "Délvidéki, erdélyi, felvidéki és kárpátaljai szerzők: Áprily, Dsida, Gion, Kányádi, Kovács, Reményik, Sütő, Tamási, Wass.";
  D.content["h-hatarontul"] = {
    intro: "A témakör a 20. századi magyar irodalom regionális metszeteit fogja át. A követelmény kilenc szerzőt sorol fel, és egy hasonló jelentőségűvel való bővítést enged. A vizsga nemcsak műismeretet kér, hanem a táj, a régió és az identitás kapcsolatának értelmezését is.",
    meta: { objectives: ["Azonosítod a négy régiót és a hozzájuk kötődő szerzőket.", "Értelmezed a kisebbségi lét és a nyelv kapcsolatát.", "Nem olvasod minden művet kizárólag politikai szövegként."], prerequisites: [{ id: "h-irod-kronologia", title: "Korszakok", why: "a trianoni keret megértéséhez" }], route: ["Erdély", "Délvidék", "Felvidék és Kárpátalja", "Összehasonlítás"], overview: ["A régió pontos megnevezése a tájékozottság része.", "A személyes hang és a műfaj ugyanolyan fontos, mint a történelem."], sources: [SR(REQ, "2024 követelmény – B) 2.4.", "határon túli irodalom")] },
    sections: [
      S("s1", "A fogalom és a régiók", 6, `<p>A határon túli magyar irodalom fogalma az anyaországon kívül, magyar nyelven alkotó szerzőket jelöl. A hivatalos témakör négy régiót nevez meg: <strong>délvidéki, erdélyi, felvidéki és kárpátaljai</strong>. Ezek nem felcserélhetők: Tamási Áron és Sütő András erdélyi, Gion Nándor délvidéki, Kányádi Sándor erdélyi, Kovács Vilmos kárpátaljai.</p><p>A nyelv itt egyszerre eszköz és téma. A művek gyakran a tájhoz való kötődésről, a családról, a kisebbségi helyzetről és az identitás több rétegéről szólnak. Ugyanakkor egy erdélyi tájleírás lehet szerelmes vers vagy gyerekkori emlék is – nem szabad minden sort kizárólag politikaiként olvasni.</p>`, {
        objectives: ["Pontosan megnevezed a négy régiót.", "Felismered a motivikus sokszínűséget."],
        commonMistakes: [{ mistake: "A régiók összekeverése", why: "a pontos tájékozottság része a követelménynek" }, { mistake: "Minden mű kizárólag politikai olvasata", why: "a műfaj és a személyes hang is meghatározó" }],
        summary: ["Négy régió, kilenc szerző + egy bővíthető.", "Nyelv és identitás, de személyes hang is."],
        selfCheck: ["Melyik régióhoz tartozik Gion Nándor?", "Miért nem elég a politika mint szempont?"], sources: [SR(REQ, "2024 követelmény – B) 2.4.")]
      }),
      S("s2", "Erdélyi költészet: Áprily, Dsida, Reményik", 7, `<p><strong>Áprily Lajos</strong> (1887–1969) lírája a természet és a szülőföld pontos, képi megjelenítése. Tájversei nemcsak leírások: a hegy, az erdő, a patak a biztonság és a tartozás jelei.</p><p><strong>Dsida Jenő</strong> (1907–1943) költészetét a hit és a kisebbségi lét feszültsége hatja át. <em>Angyalok csendesülnek</em> című versében a vallásos kép és a történelmi szorongatottság egyetlen képi rendszerré áll össze.</p><p><strong>Reményik Sándor</strong> (1890–1941) versei a „templomok nélkül” vagy „katedrális nélkül” érzett hitről, a szétszakítottságról szólnak. A költői én nem panaszkodik: tárgyszerűen, gyakran szimbolikusan fogalmaz.</p><p>A három költő összehasonlítása: Áprily a táj, Dsida a hit, Reményik a hiány felől közelít – de mindhárom a nyelvben keresi a megmaradást.</p>`, {
        objectives: ["Megkülönbözteted a három erdélyi költő hangját.", "Értelmezed a táj motívumát."],
        commonMistakes: [{ mistake: "A hit és a politika szétválasztása Dsidánál", why: "a kettő ugyanabban a képrendszerben jelenik meg" }],
        summary: ["Áprily: táj; Dsida: hit; Reményik: hiány.", "A nyelv mint megmaradás."],
        selfCheck: ["Melyik költő írta az Angyalok csendesülneket?", "Mit jelent a táj Áprilynál?"], sources: [SR(REQ, "2024 követelmény – B) 2.4.")]
      }),
      S("s3", "Tamási Áron és Sütő András", 8, `<p><strong>Tamási Áron</strong> (1897–1986) <em>Ábel a rengetegben</em> című regénye a székely ember és a természet, a falu és a külvilág találkozását meséli el. A mű mesebeli és valóságos elemeket kever: az erdő nemcsak helyszín, hanem a beavatás és a felnőtté válás tere. Tamási nyelve népi, mégis tudatosan szerkesztett.</p><p><strong>Sütő András</strong> (1927–2006) drámaíró és prózaíró. <em>Egy lúd születik</em> című műve és színpadi alkotásai a kisebbségi lét erkölcsi kérdéseit fogalmazzák meg. A dráma formája itt nem véletlen: a párbeszéd a közösség és az egyén konfliktusát teszi láthatóvá.</p><p>A két szerzőnél a közös pont a székely közösség és a nyelv megőrzése, de Tamási inkább a mese és a természet, Sütő a színpad és a történelmi konfliktus felől közelít.</p>`, {
        objectives: ["Értelmezed a beavatás motívumát.", "Összekapcsolod Sütő drámáját a műfajjal."],
        commonMistakes: [{ mistake: "Az Ábel meseinek népmeseként való olvasása", why: "a regény tudatosan szerkesztett irodalmi mű" }],
        summary: ["Tamási: Ábel, erdő, beavatás.", "Sütő: dráma, közösségi konfliktus."],
        selfCheck: ["Mi a regény fő motívuma?", "Miért dráma Sütő műfaja?"], sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 14. tétel (Tamási)", "helyi tételjavaslat")]
      }),
      S("s4", "Délvidék, Felvidék, Kárpátalja", 7, `<p><strong>Gion Nándor</strong> (1930–2002) a délvidéki (vajdasági) magyar próza képviselője. Műveiben a kisember, a falu és a történelem egymásba fonódik; gyakran gyerekszemmel mutatja be a felnőtt világ konfliktusait.</p><p><strong>Kovács Vilmos</strong> (1935–1977) kárpátaljai költő, akinek versei a szülőföld és a nyelv megőrzéséről szólnak. <strong>Kányádi Sándor</strong> (1929–2018) erdélyi költőként a gyermeki látásmódot és a népi ritmust vitte a modern magyar lírába; <strong>Wass Albert</strong> (1918–2009) szintén erdélyi, prózájában a táj és a család története kap hangsúlyt.</p><p>A régiók és szerzők pontos párosítása a vizsga része. Egy rövid összehasonlításban azonos szempontokat használj: melyik régió, milyen műfaj, milyen beszédhelyzet, milyen fő motívum.</p>`, {
        objectives: ["Párosítod a szerzőket a régiókkal.", "Összehasonlítod a beszédmódokat."],
        commonMistakes: [{ mistake: "Kányádi és Kovács Vilmos régiójának keverése", why: "Kányádi erdélyi, Kovács kárpátaljai" }],
        summary: ["Gion: délvidék; Kovács: Kárpátalja; Kányádi, Wass: Erdély.", "Azonos szempontok az összehasonlításhoz."],
        selfCheck: ["Ki kárpátaljai költő?", "Mi jellemzi Gion prózáját?"], sources: [SR(REQ, "2024 követelmény – B) 2.4.")]
      })
    ],
    examTips: ["A régió pontos megnevezése kötelező.", "Ne csak a trianoni kérdést keresd a versekben."],
    keyTerms: [K("regionalitás", "Egy térség sajátos kulturális jellemzője."), K("identitás", "Az egyén és a közösség önfelfogása."), K("beavatás", "A felnőtté válás mesebeli vagy irodalmi megjelenítése.")],
    flashcards: [F("f1", "Melyik régióhoz tartozik Tamási Áron?", "Erdély."), F("f2", "Ki írta az Ábel a rengetegben című művet?", "Tamási Áron."), F("f3", "Melyik költő kárpátaljai?", "Kovács Vilmos.")],
    practice: [
      P("p1", "mcq", "Melyik szerző délvidéki?", ["Kányádi Sándor", "Gion Nándor", "Sütő András", "Áprily Lajos"], 1, "Gion Nándor a vajdasági magyar próza képviselője.", "2024 követelmény – B) 2.4"),
      P("p2", "text", "Miért nem elég a határon túli irodalmat kizárólag politikaiként olvasni?", "Mert a műfaj, a személyes hang, a táj és a motívumok ugyanolyan jelentéshordozók; a vers lehet szerelmes vagy gyerekkori emléket idéző is.", "A válasz elfogadható, ha egy konkrét műre is hivatkozik.", "2024 követelmény – B) 2.4"),
      P("p3", "mcq", "Ki írta az Angyalok csendesülnek című verset?", ["Dsida Jenő", "Reményik Sándor", "Áprily Lajos", "Wass Albert"], 0, "Dsida Jenő verse.", "2024 követelmény – B) 2.4")
    ],
    pretest: [P("q1", "mcq", "Hány régiót nevez meg a követelmény?", ["Kettő", "Három", "Négy", "Öt"], 2, "Délvidék, Erdély, Felvidék, Kárpátalja.", KOV), P("q2", "text", "Mit jelent a nyelv mint téma?", "A nyelv megőrzése és használata maga is a mű tárgya lesz.", "Nemcsak eszköz.", KOV)],
    recall: [R("r-hatar-1", "s1", "Melyik négy régió szerepel a követelményben?", "Délvidék, Erdély, Felvidék, Kárpátalja.", ["délvidék", "erdély", "felvidék", "kárpátalja"]), R("r-hatar-2", "s3", "Ki írta az Ábel a rengetegben-t?", "Tamási Áron.", ["Tamási"])]
  };

  /* ---------- 5. Kortárs magyar irodalom ---------- */
  t = byId("h-kortars");
  t.weight = 5; t.minutes = 20;
  t.summary = "A vizsga előtti utolsó harminc év irodalma: korszakhatár, műfaji keveredés, emlékezet és irodalmi nyilvánosság.";
  D.content["h-kortars"] = {
    intro: "A követelmény szerint kortárs műalkotás a mindenkori vizsga előtti utolsó harminc évben keletkezett irodalmi alkotás. Ez nem írói csoport, hanem időhatár: a kortárs irodalom nagyon különböző stílusokat és műfajokat foglal magába.",
    meta: { objectives: ["Tudod, mit jelent a harminc éves korszakhatár.", "Szövegközelien elemzel egy kortárs részletet.", "Tájékozódsz az irodalmi nyilvánosságban."], prerequisites: [{ id: "h-irod-elemzes", title: "Műelemzés", why: "a közeli olvasáshoz" }], route: ["Fogalom", "Emlékezeti próza", "Nyelvi játék", "Nyilvánosság"], overview: ["Legalább egy szerző néhány művét kell értelmezni.", "A művek fogadtatása és kritikája is számít."], sources: [SR(REQ, "2024 követelmény – B) 2.5.", "kortárs irodalom")] },
    sections: [
      S("s1", "A kortárs fogalma és korszakhatárai", 6, `<p>A kortárs irodalom a jelenkor tapasztalatait fogalmazza meg, de a követelmény nem stílust, hanem <strong>időt</strong> mond: a vizsga előtti utolsó harminc év. Ez azt jelenti, hogy egy 1990-es években megjelent mű ma már kortársnak számít, míg egy 1970-es nem feltétlenül.</p><p>Középszinten legalább egy szerző néhány lírai, drámai vagy epikai művét kell értelmezni. A műrészlet nem „könnyebb” feladat: itt különösen fontos a szövegközeli olvasás, mert nincs készen kapott értelmezési sablon.</p><p>A kortárs művekre gyakori a műfaji keveredés: esszéregény, prózavers, dokumentum és fikció határán álló alkotás. A feladat ezért nem az, hogy „besorolod” a művet, hanem hogy azonosítod a műfaji jegyeket és a hatást.</p>`, {
        objectives: ["Pontosan meghatározod a kortárs határát.", "Tudod, mit vár a vizsga."],
        commonMistakes: [{ mistake: "A kortársat könnyebb anyagnak tartani", why: "a szövegközeli elemzés itt is kötelező" }, { mistake: "Egyetlen műfaji címke használata", why: "a keveredés maga a jellemző" }],
        summary: ["Utolsó 30 év = kortárs.", "Legalább egy szerző néhány műve.", "Műfaji keveredés, közeli olvasás."],
        selfCheck: ["Mit jelent a 30 éves határ?", "Mi a műfaji keveredés?"], sources: [SR(REQ, "2024 követelmény – B) 2.5.")]
      }),
      S("s2", "Emlékezet és trauma: Kertész Imre", 7, `<p>Kertész Imre (1929–2016) <em>Sorstalanság</em> című regénye (1975) a holokauszt tapasztalatát egy fiú szemszögéből mutatja be. A regény sajátossága a <strong>nyelvi tárgyszerűség</strong>: az elbeszélő nem magyaráz, nem ítél, hanem rögzít. Ez a hangnem nem közöny, hanem a feldolgozhatatlan élmény ábrázolásának eszköze.</p><p>A mű és a korszak kapcsolódása több rétegű: a második világháború, a zsidóüldözés és a későbbi emlékezetpolitika egyaránt jelen van. A regény fogadtatása is része a témának: a megjelenés után évtizedekkel vált nemzetközi jelentőségűvé.</p><p>A szövegrészlet elemzésekor nézd meg az elbeszélői pozíciót: ki beszél, milyen távolságból, és milyen szavakat használ a tragikus eseményekre. A kortárs irodalom gyakran épp ezen a távolságtartáson keresztül teszi élménnyé a történelmet.</p>`, {
        objectives: ["Értelmezed a tárgyszerű elbeszélést.", "Összekapcsolod a művet a korszakkal."],
        commonMistakes: [{ mistake: "A tárgyszerűséget érzelmi hiánynak tekinteni", why: "a hangnem maga hordozza a tragikumot" }],
        summary: ["Sorstalanság: fiúi szemszög, tárgyszerű nyelv.", "Emlékezet és fogadtatás."],
        selfCheck: ["Mi jellemzi az elbeszélő hangját?", "Miért fontos a mű fogadtatása?"], sources: [SR(REQ, "2024 követelmény – B) 2.5.")]
      }),
      S("s3", "Nyelvi játék és identitás: Esterházy, Tóth Krisztina", 8, `<p><strong>Esterházy Péter</strong> (1950–2016) prózája a nyelvet teszi meg a fő témává. <em>A szív segédigéi</em> vagy a <em>Harmonia cælestis</em> nem hagyományos cselekményű regények: a mondatok, az ismétlések és a nyelvi utalások építik fel a jelentést. A történelem és a család itt a nyelvben jelenik meg.</p><p><strong>Tóth Krisztina</strong> (1968–) <em>Vonalkód</em> című kisregénye egy fiatal lány életét és halálát mutatja be rövid, tárgyilagos mondatokban. A cím maga is jelzi a témát: az egyedi emberi élet és a személytelen kód ellentéte. A szöveg nem mondja ki közvetlenül az értékelést – a beszédhelyzet és a részletek hordozzák.</p><p>A két szerző közös pontja a nyelvtudatosság, de Esterházy játékosabb, Tóth Krisztina csendesebb és pontosabb. Mindkettőnél elkerülhetetlen a szövegközeli olvasás.</p>`, {
        objectives: ["Felismersz egy nyelvközpontú prózát.", "Értelmezed a cím és a szöveg kapcsolatát."],
        commonMistakes: [{ mistake: "A cselekmény hiányának hiányosságként való értelmezése", why: "a nyelv és a szerkezet itt a mondanivaló" }],
        summary: ["Esterházy: nyelvi játék, család és történelem.", "Tóth Krisztina: Vonalkód, tárgyszerű mondatok.", "Közös: nyelvtudatosság."],
        selfCheck: ["Mit jelent a Vonalkód címe?", "Mi jellemzi Esterházy prózáját?"], sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 15. tétel (Tóth Krisztina)", "helyi tételjavaslat")]
      }),
      S("s4", "Irodalmi nyilvánosság, kritika, adaptáció", 6, `<p>A kortárs irodalom nemcsak könyv: antológiák, irodalmi folyóiratok, könyvheti események, online irodalmi programok és kritikák alakítják a befogadást. A követelmény kifejezetten megemlíti ezeket, ezért a vizsgán is megjelenhetnek.</p><p>A kritika nem „vélemény a műről” a szó mindennapi értelmében: egy adott szempontrendszer szerint értékel, és maga is szöveg. Egy mű fogadtatásának bemutatásához elég egy-két példa, de azt pontosan kell megnevezni.</p><p>Az adaptáció (film, színház, rádió, digitális közlés) szintén a kortárs irodalom része: nem másolat, hanem új értelmezés. Erről a 8. témakörben tanulsz részletesebben.</p>`, {
        objectives: ["Felsorolod az irodalmi nyilvánosság színtereit.", "Értelmezed a kritika szerepét."],
        commonMistakes: [{ mistake: "A kritika és az olvasói vélemény azonosítása", why: "a kritika szempontrendszerrel dolgozik" }],
        summary: ["Antológia, folyóirat, könyvhét, online program.", "Kritika = szempontos értékelés.", "Adaptáció = új értelmezés."],
        selfCheck: ["Milyen színterei vannak az irodalmi nyilvánosságnak?", "Mi a kritika?"], sources: [SR(REQ, "2024 követelmény – B) 2.5.")]
      })
    ],
    examTips: ["A kortárs művet ne a cím vagy a szerző ismertsége alapján ítéld.", "Minden értelmező állításhoz kapcsolj szövegrészletet."],
    keyTerms: [K("kortársság", "A vizsga előtti utolsó harminc év irodalma."), K("műfaji keveredés", "Több műfaj jegyeinek egy szövegben való megjelenése."), K("szövegközeli olvasás", "A szavakra, szórendre és szerkezetre figyelő értelmezés.")],
    flashcards: [F("f1", "Mit jelent a kortárs a követelményben?", "A vizsga előtti utolsó 30 évben keletkezett mű."), F("f2", "Ki írta a Sorstalanságot?", "Kertész Imre."), F("f3", "Mi Tóth Krisztina kisregénye?", "A Vonalkód.")],
    practice: [
      P("p1", "mcq", "Melyik mű kortárs a 2027-es vizsga szerint?", ["Petőfi: Nemzeti dal", "Kertész: Sorstalanság", "Arany: Toldi", "Zrínyi: Szigetvetés"], 1, "A Sorstalanság 1975-ben jelent meg.", "2024 követelmény – B) 2.5"),
      P("p2", "text", "Mit jelent a műfaji keveredés?", "Több műfaj jegyeinek egyazon szövegben való megjelenése, például esszé és regény vagy próza és vers keveredése.", "A lényeg a jegyek azonosítása, nem a besorolás.", "2024 követelmény – B) 2.5"),
      P("p3", "text", "Hogyan kapcsolódik a Vonalkód címe a mű témájához?", "A vonalkód személytelen kód: az egyedi emberi élettel áll szemben, és a modern azonosítás kérdését veti fel.", "Több értelmezés is elfogadható, ha a szöveg alátámasztja.", "Magyar-irodalom-tetelek.docx – 15. tétel")
    ],
    pretest: [P("q1", "mcq", "Melyik korszakhatár igaz a kortársra?", ["10 év", "30 év", "50 év", "100 év"], 1, "A vizsga előtti utolsó harminc év.", KOV), P("q2", "text", "Mi az adaptáció?", "Egy irodalmi mű átültetése más médiumba új értelmezéssel.", "Nem pusztán másolás.", KOV)],
    recall: [R("r-kortars-1", "s1", "Hány évet ölel fel a kortárs korszak?", "Harmincat.", ["30", "harminc"]), R("r-kortars-2", "s2", "Ki írta a Sorstalanságot?", "Kertész Imre.", ["Kertész"])]
  };

  /* ---------- 6. Világirodalom ---------- */
  t = byId("h-vilagirodalom");
  t.weight = 6; t.minutes = 24;
  t.summary = "Az európai irodalom alapjai: antikvitás és Biblia, majd romantika, realizmus, századfordulós modernség és 20. század.";
  D.content["h-vilagirodalom"] = {
    intro: "A világirodalom témakörben a középszintű követelmény az európai irodalom alapvető hagyományait emeli ki: az antikvitást és a Bibliát. További választható korszakok a romantika, a realizmus, a századfordulós modernség és a 20. század.",
    meta: { objectives: ["Azonosítod az antikvitás és a Biblia hatását.", "Egy korszakot egy-két művel bemutatsz.", "Összehasonlítod a műveket azonos szempontok szerint."], prerequisites: [{ id: "h-irod-mufajok", title: "Műnemek és műfajok", why: "az eposz és a tragédia megértéséhez" }], route: ["Antikvitás", "Biblia", "Romantika és realizmus", "Modernség"], overview: ["Az antikvitás és a Biblia kötelező alap.", "A további korszakok választhatók."], sources: [SR(REQ, "2024 követelmény – B) 2.6.", "világirodalom")] },
    sections: [
      S("s1", "Az európai irodalom alapjai: antikvitás", 7, `<p>A görög-római irodalom az európai kultúra egyik alappillére. A görögöknél alakultak ki azok az alapműfajok, amelyeket ma is használunk: eposz, tragédia, komédia, himnusz, óda, epigramma, elégia. Ugyancsak görög eredetűek az esztétikai alapfogalmak (tragikus, komikus, szép) és a tudományos szókincs jelentős része.</p><p>Az eposz egy nép mítoszait és sorsát meséli el; hőse a kor emberideálját testesíti meg. Az <em>Iliász</em> a háború és a vitézi erény, az <em>Odüsszeia</em> a hazatérés és a leleményesség eposza. A két mű szerkezeti és stilisztikai párhuzamai (invokáció, propozíció, in medias res, állandó jelzők, isteni beavatkozás) a homéroszi kérdéshez vezetnek: valószínű, hogy nem ugyanaz a személy írta mindkettőt.</p><p>A tragédia a sors és az erkölcsi törvény összeütközését mutatja be; Szophoklész <em>Antigoné</em>ja ebben a hagyományban áll. Az antik örökség nem múzeumi tárgy: Zrínyi, Berzsenyi, Babits és Radnóti egyaránt visszanyúlnak hozzá.</p>`, {
        objectives: ["Felsorolod az antik alapműfajokat.", "Értelmezed az eposz kellékeit."],
        commonMistakes: [{ mistake: "A világirodalom csak nyugat-európai műveknek tartása", why: "a korszakok és hatások sokszínűek" }],
        summary: ["Görög alapműfajok és fogalmak.", "Iliász: háború; Odüsszeia: lelemény.", "Antik örökség a magyar irodalomban."],
        selfCheck: ["Melyik két nagy eposz van?", "Mit jelent az in medias res?"], sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 16. tétel (Homérosz)", "helyi tételjavaslat")]
      }),
      S("s2", "A Biblia mint irodalmi forrás", 7, `<p>A Biblia („könyvek” görögül) gyűjteményes mű, két nagy része az Ó- és az Újszövetség. Az Ószövetség a zsidó irodalom gyűjteménye: vallásos szövegek, történetek, erkölcsi értekezések, közmondások, zsoltárok. Az Újszövetség négy evangéliumból, az Apostolok cselekedeteiből, a levelekből és a Jelenésekből áll.</p><p>A Biblia hatása az európai és a magyar irodalomra óriási. A teremtés, a bűnbeesés, a vízözön, a pásztor és a tékozló fiú, a passió motívumai évszázadokon át visszatérnek. Ady istenes versei, Babits Jónás könyve vagy Madách Ádám-alakja mind ebből a forrásból táplálkoznak.</p><p>A műfajok is innen erednek: a zsoltár, a példabeszéd, a prófécia, az evangélium és az apokalipszis mind olyan forma, amelyet az irodalom később átvett és átírt.</p>`, {
        objectives: ["Áttekinted a Biblia felépítését.", "Tudsz biblikus motívumokat azonosítani."],
        commonMistakes: [{ mistake: "A Biblia csak vallási szövegként való kezelése", why: "irodalmi hatása és műfajai önálló témák" }],
        summary: ["Ó- és Újszövetség; evangéliumok, levelek, Jelenések.", "Motívumok: teremtés, bűn, vízözön, passió.", "Műfajok: zsoltár, példabeszéd, prófécia."],
        selfCheck: ["Melyik négy evangélium van?", "Milyen biblikus motívumot ismersz?"], sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 17. tétel (Biblia)", "helyi tételjavaslat")]
      }),
      S("s3", "Romantika és realizmus a világirodalomban", 7, `<p>A <strong>romantika</strong> a 19. század első felében a személyiség középpontba állítását hozta el: a szabályok elutasítása, a középkor és a népköltészet felé fordulás, a monumentális képek és a pátosz jellemzi. A drámai költemény és a verses regény új műfajok. Goethe <em>Faust</em>ja és Byron alakjai a romantikus hős típusát képviselik.</p><p>A <strong>realizmus</strong> a valószerű ábrázolásra törekszik: a társadalmi környezet, a jellem és a cselekmény összefüggései fontosak. Tolsztoj <em>Iván Iljics halála</em> című elbeszélése egy hivatalnok halálán keresztül vizsgálja az élet értelmét: a karrier helyett a szeretet és a „jobbnak lenni” gondolata jelenik meg.</p><p>A két korszak összehasonlítása: míg a romantika a kivételes hőst és a nagy érzelmeket mutatja, a realizmus a hétköznapi ember és a társadalmi összefüggések felé fordul.</p>`, {
        objectives: ["Megkülönbözteted a romantikát és a realizmust.", "Bemutatsz egy-egy kiemelkedő művet."],
        commonMistakes: [{ mistake: "A romantika és a magyar romantika teljes azonosítása", why: "a magyar változatnak sajátos nemzeti és népi vonásai vannak" }],
        summary: ["Romantika: személyiség, pátosz, új műfajok.", "Realizmus: társadalom, jellem, valószerűség.", "Faust / Iván Iljics."],
        selfCheck: ["Mi a romantikus hős?", "Miről szól Iván Iljics halála?"], sources: [SR(REQ, "2024 követelmény – B) 2.6.")]
      }),
      S("s4", "Századforduló és 20. század", 8, `<p>A századfordulós modernség több irányzatot foglal magába. A <strong>szimbolizmus</strong> szerint a látható világ mögötti lényeg csak megsejtethető – Ady és Babits is innen merítettek. Az <strong>avantgárd</strong> mozgalmak (expresszionizmus, dadaizmus, szürrealizmus, futurizmus, kubizmus, konstruktivizmus) az 1910–20-as években a gyökeres újítást hirdették.</p><p>A 20. század irodalma a háborúk, a diktatúrák és az identitásválság irodalma. Joyce <em>Ulysses</em>e az Odüsszeia 24 énekének szerkezetét egyetlen napra sűríti; ez az intertextualitás klasszikus példája. A posztmodernre az értékrelativizmus és a szövegek közötti utalások jellemzők.</p><p>A magyar irodalom és a világirodalom kapcsolata kölcsönös: a fordítások és a recepció révén a hatás mindkét irányban érvényesül. Egy összehasonlításban ezért nem elég a „hatás” szó – meg kell mutatni, melyik szöveg melyik eleme utal a másikra.</p>`, {
        objectives: ["Azonosítod a modern irányzatokat.", "Értelmezed az intertextualitást."],
        commonMistakes: [{ mistake: "Az avantgárd és a posztmodern azonosítása", why: "különböző korszakok és célok" }],
        summary: ["Szimbolizmus → avantgárd → posztmodern.", "Ulysses: Odüsszeia-szerkezet egy nap alatt.", "Fordítás és recepció."],
        selfCheck: ["Mik az avantgárd fő irányzatai?", "Mit jelent az intertextualitás?"], sources: [SR(REQ, "2024 követelmény – B) 2.6., B) 2.2.")]
      })
    ],
    examTips: ["Az antikvitás és a Biblia a kötelező alap – ezt ismerd pontosan.", "Egy korszakot egy-két művel, részlettel mutass be."],
    keyTerms: [K("eposz", "Nagylélegzetű elbeszélő költemény, nemzeti hőst idéző."), K("intertextualitás", "Szövegek közötti utalás, vendégszöveg."), K("recepcio", "A mű fogadtatása egy másik kultúrában.")],
    flashcards: [F("f1", "Melyik két alap vonul be a kötelező világirodalomba?", "Az antikvitás és a Biblia."), F("f2", "Mi a homéroszi kérdés?", "A két eposz szerzőségének vitája."), F("f3", "Ki írta az Ulyssest?", "James Joyce.")],
    practice: [
      P("p1", "mcq", "Melyik mű az Odüsszeia folytatásának modern átirata?", ["Faust", "Ulysses", "Iván Iljics halála", "Antigoné"], 1, "James Joyce Ulysses-e az Odüsszeiára utal.", "2024 követelmény – B) 2.6"),
      P("p2", "text", "Hasonlítsd össze az Iliász és az Odüsszeia emberideálját!", "Az Iliász a harci erényt és a vitézséget, az Odüsszeia a leleményességet, a kíváncsiságot és a hazatérést helyezi előtérbe.", "A részletek és a műfaji kellékek egyaránt számítanak.", "Magyar-irodalom-tetelek.docx – 16. tétel"),
      P("p3", "mcq", "Melyik irányzat hirdette a gyökeres újítást az 1910–20-as években?", ["Realizmus", "Avantgárd", "Klasszicizmus", "Barokk"], 1, "Az avantgárd mozgalmak virágkora erre az időre esik.", "1. táblázat – stílusirányzatok")
    ],
    pretest: [P("q1", "mcq", "Melyik a Biblia első nagy része?", ["Újszövetség", "Ószövetség", "Korán", "Talmud"], 1, "Az Ószövetség.", KOV), P("q2", "text", "Mi az eposz?", "Nagy terjedelmű elbeszélő költemény, amely egy nép mítoszait vagy sorsát meséli el.", "Középszinten a felismerés is elég.", KOV)],
    recall: [R("r-vilag-1", "s1", "Melyik két homéroszi eposz van?", "Az Iliász és az Odüsszeia.", ["Iliász", "Odüsszeia"]), R("r-vilag-2", "s2", "Hány evangélium van?", "Négy.", ["4", "négy"])]
  };

  /* ---------- 7. Színház és dráma ---------- */
  t = byId("h-szinhaz-drama");
  t.weight = 6; t.minutes = 24;
  t.summary = "Dráma és színház: Szophoklész, Shakespeare, Molière, valamint magyar drámák; a drámarészlet értelmezése és a színpadi interpretáció.";
  D.content["h-szinhaz-drama"] = {
    intro: "A dráma szövege és a színházi előadás egymásra utal: a szövegben a szereplők beszélnek, az előadás pedig értelmezi a szöveget. A követelmény a világlátás és a kifejezésmód bemutatását, drámarészletek értelmezését és a mű korabeli színházi környezetét kéri.",
    meta: { objectives: ["Elemzel egy drámarészletet.", "Azonosítod a konfliktust és a beszédhelyzetet.", "Összehasonlítod a szöveget és az előadást."], prerequisites: [{ id: "h-irod-elemzes", title: "Műelemzés", why: "a szöveg elemzésének alapjai" }], route: ["Alapok", "Antik tragédia", "Reneszánsz és klasszicizmus", "Magyar dráma és színpad"], overview: ["A művek listája több korszakot átfog.", "A színpadi megjelenítés az interpretáció eszköze."], sources: [SR(REQ, "2024 követelmény – B) 2.7.", "színház és dráma")] },
    sections: [
      S("s1", "A dráma alapjai", 6, `<p>A dráma cselekménye nincs elbeszélői keretben: a szereplői megnyilatkozásokból, párbeszédekből és monológokból áll össze. A cselekményt a <strong>konfliktus</strong> hajtja: ez lehet két akarat, erkölcsi dilemma vagy az ember és a sors közötti ellentét.</p><p>A hagyományos szerkezet: expozíció (a helyzet bemutatása), bonyodalom, tetőpont, katasztrófa és megoldás. A tragédia és a komédia más kimenetet és hangnemet kíván. Drámarészlet elemzésekor először a beszélőt és a címzettet kell azonosítani: ki, kinek, milyen érzelmi helyzetben és milyen céllal szól.</p><p>A színházi előadás a szöveget értelmezi. A rendezés, a tér, a jelmez, a zene, a szünet és a színészi játék mind hozzáad a jelentéshez; ugyanaz a monológ más hatású dühösen vagy fáradtan elmondva.</p>`, {
        objectives: ["Azonosítod a konfliktust.", "Értelmezed a beszédhelyzetet."],
        commonMistakes: [{ mistake: "A drámát prózaként olvasni", why: "a beszélő és a címzett azonosítása nélkül nincs értelmezés" }],
        summary: ["Nincs elbeszélő; párbeszéd és monológ.", "Konfliktus hajtja a cselekményt.", "Az előadás értelmez."],
        selfCheck: ["Melyek a dráma szerkezeti elemei?", "Miért kell a beszélőt azonosítani?"], sources: [SR(REQ, "2024 követelmény – B) 2.7.")]
      }),
      S("s2", "Szophoklész: Antigoné", 7, `<p>Az <em>Antigoné</em> (Kr. e. 5. század) a thébai mondakörhöz tartozik. A központi konfliktus Kreón és Antigoné között feszül: a király megtiltja Polüneikész eltemetését, a lány pedig az isteni törvényt követve mégis megteszi. Antigoné meghal, de erkölcsileg győz; Kreón összeomlik, miután fia és felesége öngyilkos lesz.</p><p>A tragédia sajátossága, hogy a két igazság nem oldható fel egyszerűen: a polgári rend és a családi–vallási kötelesség egyaránt érvényt követel. A dráma ezért nem „jó és gonosz” harca, hanem két erkölcsi rendszer ütközése.</p><p>A görög tragédia színpada: a színészek maszkot viselnek, a kórus kommentálja az eseményeket, a cselekmény egyetlen helyszínen, rövid idő alatt zajlik. Ezek a formai kötöttségek nem akadályozzák, hanem fokozzák a dráma feszültségét.</p>`, {
        objectives: ["Értelmezed a két erkölcsi rendszer konfliktusát.", "Tudod, mit jelent a kórus szerepe."],
        commonMistakes: [{ mistake: "Antigonét egyszerű lázadóként értelmezni", why: "az isteni törvény képviselője" }],
        summary: ["Kreón vs. Antigoné: állami vs. isteni törvény.", "Antigoné hal, de erkölcsileg győz.", "Kórus, maszk, egységes tér és idő."],
        selfCheck: ["Mi a konfliktus?", "Miért tragédia a mű?"], sources: [SR(REQ, "2024 követelmény – B) 2.7."), SR("", "3. táblázat, kötelezők.pdf – Antigoné (helyi összefoglaló)", "cselekmény és konfliktus")]
      }),
      S("s3", "Shakespeare: Romeo és Júlia", 7, `<p>Az angol reneszánsz színház (16–17. század fordulója) nem az antik, hanem a középkori előzményekből táplálkozik: mirákulum-, misztérium- és moralitásjátékokból. A Globe színház színpada hármas tagolású, díszlet nincs, a jelmez viszont gazdag; a társulatokat csak férfiak alkották.</p><p>A <em>Romeo és Júlia</em> (1594–96 körül) a két veronai család ellenségeskedéséből indul. A mű a reneszánsz dráma jegyeit viseli: szabad tér- és időkezelés, gyors jelenetek, a tragédia és a komédia keveredése, szójátékok, humor és pátosz egymás mellett. Júlia a bál után az érzések szabadságát választó, öntudatos feleség lesz; Rómeó hasonló átalakuláson megy keresztül.</p><p>A szerkezet: expozíció, bonyodalom (találkozás, házasság), tetőpont (Tybalt megölése, száműzetés), késleltetés (Lőrinc barát levele, Júlia tetszhalála), megoldás (a két fiatal halála, a családok megbékélése). A véletlenek nagy szerepe a dráma sajátossága.</p><p>A mű értelmezése: a szerelem egyszeri és megismételhetetlen élmény, és a felnőtté válás drámája. A halál nem büntetés, hanem a felnőtt világ feltételei között kiteljesedett szerelem velejárója.</p>`, {
        objectives: ["Felismersz egy reneszánsz drámát.", "Értelmezed a szerkezetet és a jellemfejlődést."],
        commonMistakes: [{ mistake: "A mű romantikus szerelmi történetként való olvasása", why: "a reneszánsz jellemfelfogás és a társadalmi konfliktus a meghatározó" }],
        summary: ["Globe, középkori előzmények, vegyes hangnem.", "Romeo és Júlia: szerelem + felnőtté válás.", "Véletlenek és késleltetett megoldás."],
        selfCheck: ["Mi jellemzi a Globe színpadát?", "Mi a mű tetőpontja?"], sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 19. tétel (Shakespeare)", "helyi tételjavaslat")]
      }),
      S("s4", "Molière és a komédia", 6, `<p>Molière (1622–1673) a francia klasszicizmus legnagyobb vígjátékírója. A komédia célja a nevetés, de a nevetés mögött erkölcsi és társadalmi kritika húzódik: a képmutatás, a kapzsiság, a tudálékosság vagy a szerepviselkedés kifigurázása.</p><p>A klasszicista dráma formai kötöttségei (hármas egység: tér, idő, cselekmény) itt is jelen vannak, de Molière a népi színjátszás elemeit is beemeli: a gyors párbeszéd, a félreértés, a szerepcsere és a végső felismerés a műfaj eszközei.</p><p>Összehasonlítás: míg a tragédia a sorssal és az erkölcsi törvénnyel szembenálló hőst mutat, a komédia a hétköznapi ember hibáit neveti ki – de a nevetés nem feltétlenül oldja fel a problémát.</p>`, {
        objectives: ["Azonosítod a komédia eszközeit.", "Összehasonlítod a tragédia és a komédia célját."],
        commonMistakes: [{ mistake: "A vígjátékot könnyebb műfajnak tartani", why: "a társadalmi kritika itt is érvényesül" }],
        summary: ["Molière: nevetés + erkölcsi kritika.", "Klasszicista forma + népi elemek.", "Komédia vs. tragédia."],
        selfCheck: ["Mit jelent a hármas egység?", "Mi a komédia célja?"], sources: [SR(REQ, "2024 követelmény – B) 2.7.")]
      }),
      S("s5", "Magyar dráma és színpadi interpretáció", 8, `<p>A drámalista magyar része Katona József <em>Bánk bán</em>ját, Madách Imre <em>Az ember tragédiája</em>ját, a 19. századi drámát (Ibsen, Csehov), Örkény egy drámáját és egy 20. századi magyar drámát tartalmaz. A középszintű szóbeli tételsor a dráma témakörből egy magyar és egy világirodalmi tételt ír elő.</p><p><strong>Katona: Bánk bán</strong> (1815) a nemzeti és az idegen érdekeket állítja szembe. Gertrudis és Bánk konfliktusa mögött Tiborc panasza és a főurak elégedetlensége húzódik meg; a dráma a magánélet és a közélet erkölcsi összeütközését mutatja.</p><p><strong>Madách: Az ember tragédiája</strong> (1859–61) műfaja nem klasszikus tragédia, hanem drámai költemény avagy emberiség-dráma. A 15 szín keretet ad a történelmi képek sorának; a párizsi szín („álom az álomban”) mértani középen áll. Ádám és Lucifer vitája az emberiség jövőjéről, a kudarcok ellenére történő előrehaladásról szól.</p><p>A <strong>színpadi előadás</strong> az interpretáció eszköze: ugyanaz a szöveg más jelentést kaphat más rendezésben. Összehasonlításkor nézd meg a térhasználatot, a színészi játékot, a zene és a szünetek szerepét.</p>`, {
        objectives: ["Bemutatsz egy magyar drámát.", "Összehasonlítod a szöveget és az előadást."],
        commonMistakes: [{ mistake: "A Bánk bán és Az ember tragédiája műfajának azonosítása", why: "előbbi tragédia, utóbbi drámai költemény" }],
        summary: ["Bánk bán: nemzeti és magánérdek.", "Az ember tragédiája: emberiség-dráma, 15 szín.", "Az előadás értelmez."],
        selfCheck: ["Mi a Bánk bán konfliktusa?", "Milyen műfajú Az ember tragédiája?"], sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 18. tétel (Madách)", "helyi tételjavaslat")]
      })
    ],
    examTips: ["Drámarészletnél először a beszélőt és a címzettet keresd.", "Az emelt szintű többletet (epikus/abszurd dráma) ne keverd a középszintű alapokhoz."],
    keyTerms: [K("expozíció", "A dráma bevezető része, a helyzet bemutatása."), K("katarzis", "A tragédia által kiváltott megtisztulás."), K("drámai költemény", "Gondolati dráma, ahol a párbeszéd a világértelmezés eszköze.")],
    flashcards: [F("f1", "Mi a dráma központi eleme?", "A konfliktus."), F("f2", "Melyik három külföldi drámaíró szerepel?", "Szophoklész, Shakespeare, Molière."), F("f3", "Mi Madách fő műve?", "Az ember tragédiája.")],
    practice: [
      P("p1", "mcq", "Melyik a középszintű drámalista része?", ["Szophoklész egy műve", "Katona: Bánk bán", "Mindkettő", "Egyik sem"], 2, "A hivatalos szerzőlista mindkettőt felsorolja; a leveli részletek pontosítását az audit rögzíti.", "2024 követelmény – B) 2.7"),
      P("p2", "text", "Mi a különbség a tragédia és a komédia kimenete között?", "A tragédia katasztrófával, a komédia a konfliktus feloldásával, megbékéléssel zárul.", "A hangnem is különbözik.", "2024 követelmény – B) 2.7"),
      P("p3", "text", "Hasonlítsd össze Antigoné és Júlia döntését!", "Antigoné az isteni törvényt választja az állami paranccsal szemben; Júlia a személyes szerelem érvényesítését a családi akarattal szemben. Mindkettő a közösségi renddel kerül szembe.", "A szempontok: konfliktus, döntés, következmény.", "Magyar-irodalom-tetelek.docx – 16/19. tétel")
    ],
    pretest: [P("q1", "mcq", "Ki írta az Antigonét?", ["Szophoklész", "Shakespeare", "Molière", "Katona"], 0, "Szophoklész.", KOV), P("q2", "text", "Mi a dráma?", "Párbeszédekre épülő, előadásra szánt irodalmi műfaj.", "Nincs elbeszélő.", KOV)],
    recall: [R("r-drama-1", "s2", "Kik között van a konfliktus az Antigonéban?", "Kreón és Antigoné között.", ["Kreón", "Antigoné"]), R("r-drama-2", "s3", "Melyik színházhoz kötődik Shakespeare?", "A Globe-hoz.", ["Globe"]), R("r-drama-3", "s5", "Hány színből áll Az ember tragédiája?", "Tizenötből.", ["15", "tizenöt"])]
  };

  /* ---------- 8. Az irodalom határterületei / regionális irodalom ---------- */
  t = byId("h-hatarteruletek");
  t.weight = 5; t.minutes = 20;
  t.summary = "Népköltészet, adaptáció, gyermek- és szórakoztató irodalom, műfaji határok és regionális irodalmi hagyományok.";
  D.content["h-hatarteruletek"] = {
    intro: "A témakör egy jelenség, szerző, műfaj vagy műalkotás elemző bemutatását kéri a felsorolt lehetőségek közül. A középszintű lista tartalmazza a népköltészetet, az adaptációt, a gyermek- és ifjúsági irodalmat, a szórakoztató irodalmat és a tipikus műfajokat, valamint a regionális irodalom alternatíváját.",
    meta: { objectives: ["Bemutatsz egy határterületi jelenséget.", "Összehasonlítod a művet és az adaptációt.", "Tudod, miért nem azonos a műfaj és a minőség kérdése."], prerequisites: [{ id: "h-irod-mufajok", title: "Műnemek és műfajok", why: "a műfaji jegyek azonosításához" }], route: ["Népköltészet és mítosz", "Adaptáció", "Szórakoztató irodalom", "Regionális alternatíva"], overview: ["Egy jelenséget kell elemzően bemutatni.", "A határterületen a műfaji keveredés a jellemző."], sources: [SR(REQ, "2024 követelmény – B) 2.8.", "határterületek")] },
    sections: [
      S("s1", "Népköltészet, mítosz, mese, kultusz", 6, `<p>A népköltészet a szóbeliségben gyökerezik: népdal, ballada, mese, monda, közmondás. A műfajokat a szóbeli előadás, az ismétlés, a rím és a közösségi használat alakította. A romantika óta a műköltészet tudatosan merít belőle – ezért néha nehéz a határ.</p><p>A mítosz és a mese nem „hamis történet”: világértelmezési modellek. A mítosz egy közösség alapvető kérdéseire válaszol (világ eredete, hős, halál), a mese a beavatás és a megpróbáltatások során át vezet a megoldáshoz. A kultusz a szertartás és a szöveg kapcsolódása.</p><p>Vizsgaszempont: a műfaj célja és nyelvi eszközei. Egy népdal elemzésekor nem elég a témát megnevezni – meg kell nézni az ismétlést, a párhuzamot és a szóbeliségre utaló jegyeket.</p>`, {
        objectives: ["Megkülönbözteted a mítoszt és a mesét.", "Értelmezed a szóbeliség jegyeit."],
        commonMistakes: [{ mistake: "A népköltészet és a műköltészet éles szétválasztása", why: "a határ gyakran elmosódik" }],
        summary: ["Szóbeliség, ismétlés, közösségi használat.", "Mítosz és mese: világértelmezés.", "A cél és az eszközök a szempontok."],
        selfCheck: ["Mi a mítosz?", "Mi jellemzi a népdalt?"], sources: [SR(REQ, "2024 követelmény – B) 2.8.")]
      }),
      S("s2", "Adaptáció: irodalom filmen, színpadon, rádióban", 8, `<p>Az adaptáció egy írott mű színpadra, filmre vagy más médiumba való átültetése. Nem másolat: minden adaptáció értelmezés. A követelmény kifejezetten felsorolja az irodalom filmen, rajzfilmen, rádióban, televízióban és digitális közlésben való megjelenését.</p><p>Az adaptáció típusai a hűség fokozatai szerint: <strong>transzpozíció</strong> (a cselekményt pontosan követi), <strong>szabad adaptáció</strong> (hű a szándékhoz, de szerkezetet változtat), <strong>egyéni interpretáció</strong> (tudatosan eltér, de a felhasznált elemek alkotják a fő vonulatot) és <strong>kölcsönzés</strong> (csak ötletforrásként használja az eredetit).</p><p>Szabó Magda <em>Az ajtó</em> című regényéből Szabó István készített filmet 2012-ben. A könyvben a bűntudat és a megbocsátás kérdése nyitott marad; a film a temetői jelenetben feloldást mutat. Ez a különbség nem „hiba”, hanem egy másik értelmezés: a film a megbékélés felé, a regény a megoldatlan erkölcsi teher felé visz.</p><p>Összehasonlítási szempontok: cselekmény, szereplők, hangsúly, képi világ, időkezelés, hangnem. Egy mondatban is lehet érvényesen összehasonlítani, ha a szempont pontos.</p>`, {
        objectives: ["Megkülönbözteted az adaptáció típusait.", "Értelmezed a könyv és a film különbségét."],
        commonMistakes: [{ mistake: "A film hűségét abszolút mércének tekinteni", why: "minden adaptáció értelmezés" }],
        summary: ["Transzpozíció, szabad adaptáció, interpretáció, kölcsönzés.", "Az ajtó: bűntudat vs. megbocsátás.", "Összehasonlítás: cselekmény, hangsúly, képi világ."],
        selfCheck: ["Mi a transzpozíció?", "Miben tér el a film a regénytől?"], sources: [SR(SHARE, "Magyar-irodalom-tetelek.docx – 20. tétel (Az ajtó)", "helyi tételjavaslat")]
      }),
      S("s3", "Gyermek- és ifjúsági irodalom; szórakoztató irodalom", 7, `<p>A gyermek- és ifjúsági irodalom nem „könnyebb irodalom”: sajátos nyelvi és műfaji szabályai vannak. A gyermek szemszöge, a képzelet, a játék és a tanítás szándéka együtt jelenik meg. Az ifjúsági irodalomban a felnőtté válás, az identitás és a társadalmi kérdések kerülnek előtérbe.</p><p>A szórakoztató irodalom hatáskeltő eszközei: az értékvilág, a kalandosság, a csattanó és a szójáték. A tipikus műfajok közé tartozik az útirajz, a detektívregény, a kalandregény, a képregény, a tudományos fantasztikus irodalom, a humoros irodalom, a dalszöveg, a sanzon, a vicc, a reklámvers és az sms-vers.</p><p>A minőség kérdése nem azonos a népszerűséggel: egy mű lehet népszerű és igényes, vagy népszerű és sablonos. A vizsgán nem rangsorolni kell, hanem a hatáskeltő eszközöket és az értékvilágot bemutatni.</p>`, {
        objectives: ["Azonosítod a szórakoztató irodalom eszközeit.", "Tudod, miért nem azonos a népszerűség és a minőség."],
        commonMistakes: [{ mistake: "A szórakoztató irodalom kizárása az irodalomból", why: "a követelmény kifejezetten tárgyalja" }],
        summary: ["Gyermeki szemszög, játék, tanítás.", "Csattanó, kaland, szójáték, értékvilág.", "Népszerűség ≠ minőség."],
        selfCheck: ["Melyek a hatáskeltő eszközök?", "Mi az sms-vers?"], sources: [SR(REQ, "2024 követelmény – B) 2.8.")]
      }),
      S("s4", "Regionális irodalom alternatíva", 7, `<p>A témakör alternatívája egy adott régió, tájegység vagy település irodalmi hagyományainak bemutatása: nemzetiségi és etnikai kisebbségek irodalma, alkotások a kisebbségekről, folklór, a tájhoz kötődő szerzők és társadalmi problémák irodalmi megjelenítése.</p><p>A regionális alternatíva nem azonos a 4. témakörrel: ott a 20. századi határon túli magyar irodalom metszetei szerepelnek név szerint, itt az adott régió irodalmi hagyománya általában. A kettő mégis kapcsolódik: például egy erdélyi település irodalmi emlékezete Tamási és Sütő művein keresztül is bemutatható.</p><p>Egy jó bemutatás: (1) a régió pontos megnevezése; (2) két-három szerző és mű; (3) a táj és a nyelv kapcsolata; (4) egy konkrét szövegrészlet értelmezése.</p>`, {
        objectives: ["Bemutatsz egy regionális irodalmi hagyományt.", "Elkülöníted a 4. és a 8. témakört."],
        commonMistakes: [{ mistake: "A regionális alternatíva és a határon túli témakör keverése", why: "eltérő a megközelítés és a követelmény" }],
        summary: ["Régió + szerzők + művek + szöveg.", "Kapcsolódás a 4. témakörhöz, de nem azonos."],
        selfCheck: ["Mit jelent a regionális alternatíva?", "Melyik négy lépés segít a bemutatásban?"], sources: [SR(REQ, "2024 követelmény – B) 2.8.")]
      })
    ],
    examTips: ["Egy jelenséget érdemes alaposan ismerni, nem mindet felszínesen.", "Az adaptáció mindig értelmezés."],
    keyTerms: [K("adaptáció", "Egy mű átültetése más médiumba."), K("transzpozíció", "A cselekményt hűen követő adaptáció."), K("csattanó", "A szórakoztató szöveg váratlan fordulata.")],
    flashcards: [F("f1", "Mi az adaptáció?", "Egy mű átültetése más médiumba, új értelmezéssel."), F("f2", "Melyik Szabó Magda regényét filmesítették meg?", "Az ajtót."), F("f3", "Mi a transzpozíció?", "A cselekményt pontosan követő adaptáció.")],
    practice: [
      P("p1", "mcq", "Melyik adaptációs típus követi pontosan a cselekményt?", ["Kölcsönzés", "Transzpozíció", "Egyéni interpretáció", "Szabad adaptáció"], 1, "A transzpozíció hű a cselekményfelépítéshez.", "Magyar-irodalom-tetelek.docx – 20. tétel"),
      P("p2", "text", "Miért nem másolat az adaptáció?", "Mert a rendező, a színész, a képi világ és az időkezelés mind hozzáad egy új értelmezést; a film és a regény zárlata is eltérhet.", "Egy konkrét példa említése növeli a válasz értékét.", "2024 követelmény – B) 2.8"),
      P("p3", "mcq", "Melyik műfaj tartozik a szórakoztató irodalomhoz?", ["Detektívregény", "Óda", "Eposz", "Legenda"], 0, "A detektívregény a felsorolt tipikus műfajok egyike.", "2024 követelmény – B) 2.8")
    ],
    pretest: [P("q1", "mcq", "Ki rendezte Az ajtó filmjét?", ["Szabó István", "Szabó Magda", "Márai Sándor", "Örkény István"], 0, "Szabó István 2012-ben.", KOV), P("q2", "text", "Mit jelent a regionális alternatíva?", "Egy régió, tájegység vagy település irodalmi hagyományának bemutatása.", "A 8. témakör alternatívája.", KOV)],
    recall: [R("r-hatar-1", "s2", "Melyik évben készült Az ajtó filmje?", "2012-ben.", ["2012"]), R("r-hatar-2", "s3", "Mi a csattanó?", "A váratlan fordulat, a hatáskeltés eszköze.", ["csattanó"])]
  };

  /* ---------- Műhelytémák: rendszerezés és készségek ---------- */
  function addTopic(id, title, weight, minutes, summary, req, content) {
    D.topics.push({ id: id, area: AREA, title: title, weight: weight, minutes: minutes, summary: summary, req: req, questions: req.slice(0, 2), hasContent: true });
    D.content[id] = content;
  }

  addTopic("h-irod-kronologia", "Irodalomtörténeti áttekintő és stílusirányzatok", 6, 24,
    "Kronologikus keret: ókortól a kortárs irodalomig, stíluskorszakok és a mű–korszak kapcsolat.",
    ["A magyar irodalom fő korszakainak néhány jellemzője.", "A kifejezésmód és a világlátás változása a középkortól napjainkig.", "A stílusirányzatok felismerése egy műrészleten."], {
    intro: "A kronológia nem dátumtanulás: egyik legfontosabb szerepe, hogy a művet a maga korszakában értelmezd. A stílusirányzatok és a világlátás változása együtt magyarázza, miért szól másként egy barokk, egy romantikus vagy egy posztmodern szöveg.",
    meta: { objectives: ["Azonosítod a fő stíluskorszakokat.", "Egy műrészlet alapján meghatározod a korszakot.", "Összekapcsolod a korszakot és a művet."], prerequisites: [], route: ["Antikvitás és középkor", "Reneszánsz és barokk", "Felvilágosodás és romantika", "Modernség"], overview: ["A korszakok nem élesen elkülönülnek.", "A stílusjegyek a világlátást tükrözik."], sources: [SR(REQ, "2024 követelmény – B) 2.2., Értelmezési szintek", "korszakok, stílustörténet")] },
    sections: [
      S("s1", "Antikvitás, középkor, reneszánsz, barokk", 7, `<p>Az <strong>antikvitás</strong> (Kr. e. 2. évezredtől 476-ig) rendet, harmóniát és arányosságot értékel. A görög műfajok (eposz, tragédia, komédia, himnusz, óda) és fogalmak (tragikus, komikus, szép) ma is élnek.</p><p>A <strong>középkor</strong> (476–1452) irodalmát a vallás, a tanítás és a szóbeliség határozza meg; a román és gótikus művészet mellett a legenda és a krónika a fő műfajok. A <strong>reneszánsz</strong> (14–16. század) az antik szépséget és az egyént állítja középpontba: humanizmus, reformáció, perspektíva, anatómia.</p><p>A <strong>barokk</strong> (17. század) az ellenreformáció művészete: hatalmas méretek, díszesség, festőiség, mozgalmasság – a valóság isteni szférába emelése. Zrínyi eposza és a kuruc kor lírája is erre a korszakra vezethető vissza.</p>`, {
        objectives: ["Felsorolod a négy korszakot fő jegyeikkel.", "Értelmezed a stílus és a világlátás kapcsolatát."],
        commonMistakes: [{ mistake: "A korszakok szigorú elkülönítése", why: "az átmenetek gyakoriak" }],
        summary: ["Antikvitás: rend és arány.", "Középkor: vallás és szóbeliség.", "Reneszánsz: egyén és antik minta.", "Barokk: mozgalmasság és hit."],
        selfCheck: ["Mi jellemzi a barokkot?", "Miért fontos a reneszánsz az anyanyelvre?"], sources: [SR(REQ, "2024 követelmény – B) 2.2.")]
      }),
      S("s2", "Felvilágosodás, romantika, realizmus", 7, `<p>A <strong>felvilágosodás</strong> (18. század) eszmeáramlat: racionalizmus és empirizmus. Stílusirányzatai a klasszicizmus (normatív szabályok, hármas egység, választékos stílus), a szentalimentalizmus (érzékenység, magány, szerelmi csalódás) és a rokokó.</p><p>A <strong>romantika</strong> (19. század első fele) a személyiség szabadságát hirdeti: elutasítja a szabályokat, a népköltészet és a középkor felé fordul. Jellemzői a festőiség, zeneiség, monumentális képek, pátosz, kevert műfajok (drámai költemény, verses regény).</p><p>A <strong>klasszikus modernség</strong> második felében a realizmus, a naturalizmus, az impresszionizmus, a szimbolizmus és a szecesszió egymás mellett él. A realizmus a valószerűségre, a szimbolizmus a mögöttes lényeg megsejtetésére törekszik.</p>`, {
        objectives: ["Megkülönbözteted a klasszicizmust és a romantikát.", "Azonosítod a szimbolizmust."],
        commonMistakes: [{ mistake: "A felvilágosodás és a klasszicizmus azonosítása", why: "az egyik eszmeáramlat, a másik stílusirányzat" }],
        summary: ["Felvilágosodás: ész és tapasztalat.", "Romantika: szabadság, pátosz, népiesség.", "Szimbolizmus: sejtetés."],
        selfCheck: ["Mi a hármas egység?", "Mit jelent a pátosz?"], sources: [SR(REQ, "2024 követelmény – B) 2.2.")]
      }),
      S("s3", "Avantgárd, későmodern, posztmodern", 6, `<p>Az <strong>avantgárd</strong> mozgalmak (expresszionizmus, dadaizmus, szürrealizmus, futurizmus, kubizmus, konstruktivizmus) az 1910–20-as években virágoztak: a gyökeres újítás, a hagyomány elutasítása a cél.</p><p>A <strong>későmodern</strong> (1920-as évek végétől az 1960-as évekig) a modern kor problémáit mélyíti el: a háború, a diktatúra, az elidegenedés tapasztalata. A <strong>posztmodern</strong> fő sajátja az értékrelativizmus, az intertextualitás és a műfaji határok feloldása.</p><p>A magyar irodalomban Adynál, Babitsnál és József Attilánál a modernség különböző arcai jelennek meg; a kortárs irodalom pedig a posztmodern eszközeit használja.</p>`, {
        objectives: ["Felsorolod az avantgárd irányzatokat.", "Magyarázod a posztmodern fő sajátját."],
        commonMistakes: [{ mistake: "A modern és a posztmodern keverése", why: "eltérő időszak és cél" }],
        summary: ["Avantgárd: gyökeres újítás.", "Későmodern: háború és elidegenedés.", "Posztmodern: relativizmus, intertextualitás."],
        selfCheck: ["Melyek az avantgárd irányzatai?", "Mi a posztmodern fő sajátja?"], sources: [SR(REQ, "2024 követelmény – B) 2.2., B) 2.6.")]
      }),
      S("s4", "A mű és a korszak kapcsolata – gyakorlás", 6, `<p>Egy korszak meghatározása önmagában nem elemzés. A jó válasz a mű konkrét elemeiből indül: milyen a versforma (szabadvers vagy kötött), milyen a képrendszer (népi, szimbolikus, groteszk), milyen a beszédhelyzet (ünnepélyes, bizalmas, ironikus), és ezek hogyan kapcsolódnak a korszak eszméihez.</p><p>Példa: Ady szimultán ritmusa és erős szimbólumai a századforduló modernségét jelzik; Vörösmarty pátosza és angol–skót balladaformája a romantikát; Weöres nyelvi játéka a későmodernt és a posztmodern felé mutat.</p><p>A feladat gyakran így szól: „Mutasd be a korszak jellemzőit egy mű elemzésén keresztül!” Ilyenkor a korszakleírás és a műrészlet értelmezése felváltva, egymásra épülve szerepeljen.</p>`, {
        objectives: ["Értelmezed a mű és a korszak kapcsolatát.", "Elkészítesz egy rövid korszaki elemzést."],
        commonMistakes: [{ mistake: "Általános korszakleírás részlet nélkül", why: "a vizsga szövegből bizonyított kapcsolatot kér" }],
        summary: ["Forma + képrendszer + hangnem → korszak.", "Mindig kapcsold egy konkrét részlethez."],
        selfCheck: ["Hogyan bizonyítod egy mű korszakát?", "Mi a különbség a korszak és a stílusirányzat között?"], sources: [SR(REQ, "2024 követelmény – B) 2.2.")]
      })
    ],
    examTips: ["A korszakot mindig egy konkrét formai vagy képi jeggyel bizonyítsd."],
    keyTerms: [K("stíluskorszak", "A kifejezésmód és a világlátás egy korszakára jellemző együttese."), K("pátosz", "Emelkedett, érzelmileg feszített hangnem."), K("irónia", "A szó szerinti jelentés és a szándékolt jelentés szembeállítása.")],
    flashcards: [F("f1", "Mikor virágoztak az avantgárd mozgalmak?", "Az 1910–20-as években."), F("f2", "Mi a posztmodern fő sajátja?", "Az értékrelativizmus."), F("f3", "Mi jellemzi a barokkot?", "Mozgalmasság, díszesség, festőiség.")],
    practice: [
      P("p1", "mcq", "Melyik korszakhoz tartozik a romantika?", ["19. század első fele", "17. század", "20. század vége", "Középkor"], 0, "A romantika a 19. század első felének irányzata.", "1. táblázat – stílusirányzatok"),
      P("p2", "text", "Hogyan kapcsolódik Ady költészete a századforduló modernségéhez?", "Szimbolikus képei, szimultán ritmusa és erkölcsi bíráló hangja a szimbolizmus és a modernség jegyeit viselik.", "A válasz elfogadható, ha egy konkrét versre hivatkozik.", "2024 követelmény – B) 2.2."),
      P("p3", "mcq", "Melyik irányzat nem avantgárd?", ["Dadaizmus", "Szürrealizmus", "Impresszionizmus", "Kubizmus"], 2, "Az impresszionizmus a klasszikus modernség része.", "1. táblázat")
    ],
    pretest: [P("q1", "mcq", "Melyik korszak követi a középkort?", ["Barokk", "Reneszánsz", "Posztmodern", "Realizmus"], 1, "A reneszánsz a 14–16. század.", KOV)],
    recall: [R("r-kron-1", "s1", "Mik a barokk fő stílusjegyei?", "Mozgalmasság, díszesség, festőiség, hatalmas méretek.", ["mozgalmasság", "dísz"]), R("r-kron-2", "s3", "Mi az avantgárd célja?", "A gyökeres újítás, a hagyomány elutasítása.", ["újítás"])]
  });

  addTopic("h-irod-mufajok", "Műnemek, műfajok és verstan", 6, 24,
    "Líra, epika, dráma; alapvető versformák, rímképletek, ritmustípusok és műfaji felismerés.",
    ["Műnemek és műfajok felismerése.", "Alapvető versformák felismerése.", "Poétikai fogalmak alkalmazása művek bemutatásában."], {
    intro: "A műnemek és műfajok rendszere nem osztályozási gyakorlat önmagában: a vizsga azt kéri, hogy a műfajt és a versformát felismerve mélyebb értelmezést adj. A verstan a követelmény szerint felismerés szintjén szerepel.",
    meta: { objectives: ["Felismersz egy műnemet és műfajt.", "Azonosítod a fő versformákat.", "A formát a jelentéssel kapcsolod össze."], prerequisites: [{ id: "h-irod-elemzes", title: "Műelemzés", why: "a forma értelmezéséhez" }], route: ["Műnemek", "Lírai műfajok", "Epika és dráma", "Verstan"], overview: ["A líra, epika, dráma hármasa.", "A forma jelentéshordozó."], sources: [SR(REQ, "2024 követelmény – B) 2.2., Műfajok, poétika", "poétikai fogalmak")] },
    sections: [
      S("s1", "A három műnem", 6, `<p>A <strong>líra</strong> a megnyilatkozás, az érzelem és a gondolat közvetlen formája; a beszélő „én” van a középpontban. A <strong>epika</strong> lényege az elbeszélés: egy elbeszélő mond el egy történetet. A <strong>dráma</strong> a cselekvés műneme: szereplői megnyilatkozásokból áll, előadásra szánt.</p><p>A műnemek és műfajok nem azonosak egymással: egy ballada például mindhárom műnem jegyeit hordozza (sűrített cselekmény, lírai monológ, drámai párbeszéd). Ezért a besorolásnál a <em>domináns</em> jegyet kell megnevezni.</p><p>A műfajok változnak: az eposzból regény, a himnuszból óda, a tragédiából emberiség-dráma lesz. Ezt a változást a 2.2. értelmezési szint is megkívánja.</p>`, {
        objectives: ["Megkülönbözteted a három műnemet.", "Felismersz egy kevert műfajt."],
        commonMistakes: [{ mistake: "Egy műhöz egyetlen műfaji címke ragasztása", why: "a határterületeken a keveredés jellemző" }],
        summary: ["Líra = én, epika = történet, dráma = cselekvés.", "Ballada: három műnem keveredése.", "Műfajok történetileg változnak."],
        selfCheck: ["Mi a líra központja?", "Miért kevert műfaj a ballada?"], sources: [SR(REQ, "2024 követelmény – B) 2.2.")]
      }),
      S("s2", "Lírai műfajok", 6, `<p>A legfontosabb lírai műfajok: a <strong>dal</strong> (rövid, ismétlődő, dalstrófás), a <strong>himmusz</strong> (rímes ima, eredetileg ének), az <strong>óda</strong> (ünnepélyes, emelkedett hangú dal gyakran kérdésekkel és felkiáltásokkal – ilyen a Szózat), az <strong>epigramma</strong> (rövid, csattanós, gyakran disztichonban), az <strong>elégia</strong> (búgó, reflexív vers), a <strong>szatíra</strong> (kifigurázó), az <strong>ars poetica</strong> (a költészet programja), valamint a <strong>ballada</strong>.</p><p>A műfaj felismerésében a cél, a hangnem, a szerkezet és a forma egyaránt számít. Egy himnuszt nem lehet pusztán a témája („haza”) alapján azonosítani: a megszólítás és az ünnepélyes ritmus is része a műfajnak.</p>`, {
        objectives: ["Felismersz hat-nyolc lírai műfajt.", "A műfajt a hangnemmel is alátámasztod."],
        commonMistakes: [{ mistake: "Az óda és a himnusz azonosítása", why: "a himnusz ima, az óda ünnepi ének" }],
        summary: ["Dal, himnusz, óda, epigramma, elégia, szatíra, ars poetica, ballada.", "Cél + hangnem + szerkezet + forma."],
        selfCheck: ["Mi az ars poetica?", "Mi jellemzi az epigrammát?"], sources: [SR(REQ, "2024 követelmény – B) 2.2.")]
      }),
      S("s3", "Epikai és drámai műfajok", 6, `<p>Az epika műfajai: mítosz, monda, mese, legenda, népmese, elbeszélés, novella, kisregény, regény, eposz, verses elbeszélés. A ritmikai forma szerint megkülönböztetünk verses epikát (eposz, elbeszélő költemény) és prózaepikát (regény, novella).</p><p>A dráma műfajai: tragédia, komédia, dráma, tragikomédia, emberiség-dráma, abszurd dráma. A görög tragédia és komédia mellett a középkori misztérium- és moralitásjáték, a reneszánsz angol dráma és a klasszicista francia színjáték is megjelenik.</p><p>A műfaji változás vizsgálatakor azt kérdezd: mi marad meg és mi változik? Az antik tragédia és a Shakespeare-féle tragédia egyaránt konfliktusról szól, de a hős és a szerkezet más.</p>`, {
        objectives: ["Felsorolod a fő epikai és drámai műfajokat.", "Összehasonlítod két korszak tragédiáját."],
        commonMistakes: [{ mistake: "A novella és a kisregény terjedelmi megkülönböztetésének túlhangsúlyozása", why: "a szerkezet és a jellemábrázolás is számít" }],
        summary: ["Epika: mítosztól a regényig.", "Dráma: tragédia, komédia, drámai költemény.", "Azonosság és változás."],
        selfCheck: ["Mi a különbség az eposz és a regény között?", "Milyen drámai műfajok vannak?"], sources: [SR(REQ, "2024 követelmény – B) 2.2.")]
      }),
      S("s4", "Verstan: ritmus, rím, strófa", 7, `<p>A vers ritmusa a szótagra épül. Az <strong>ütemhangsúlyos</strong> verselésben a hangsúlyos és hangsúlytalan szótagok váltakoznak (alapegysége az ütem); az <strong>időmértékes</strong> verselésben a hosszú és rövid szótagoké (alapegysége a versláb: jambus u–, trocheus –u, anapesztus uu–, daktilus –uu, spondeus – –). Ha mindkét elv jelen van, <strong>szimultán</strong> verselésről beszélünk; ha alig érzékelhető szabályosság, <strong>szabadversről</strong>.</p><p>A legfontosabb formák: a <strong>hexameter</strong> (6 láb, az eposzé), a <strong>disztichon</strong> (hexameter + pentameter, az epigramma és az elégia formája), a <strong>blankvers</strong> (jambusi 10–11 szótagos sorok, Shakespeare és Madách drámáira jellemző), a <strong>szonett</strong> (14 sor, kötött rímképlet), a <strong>tercina</strong> (háromsoros strófa, Dante), a <strong>francia ballada</strong> és az <strong>angol–skót balladaforma</strong>.</p><p>A <strong>Balassi-strófa</strong> háromsoros, soronként 19 szótagú, rímképlete aab ccb ddb. A rímképleteket nem kell betanulni vakon, de a páros, kereszt és ölelő rímet, valamint a refrént fel kell ismerni.</p><p>A forma nem öncél: a rímtelen sor(ok) Adynál a diszharmóniát, a refrén Aranynál a fokozást szolgálja.</p>`, {
        objectives: ["Megkülönbözteted a négy ritmustípust.", "Felismersz egy-két alapvető versformát."],
        commonMistakes: [{ mistake: "Minden „mint”-szót hasonlatnak tartani", why: "a hasonlatnak két tagja van, és összehasonlítást fejez ki" }],
        summary: ["Ütemhangsúlyos, időmértékes, szimultán, szabadvers.", "Hexameter, disztichon, blankvers, szonett, tercina.", "Balassi-strófa: 3×19 szótag."],
        selfCheck: ["Mi a versláb?", "Mi a disztichon?"], sources: [SR(REQ, "2024 követelmény – B) 2.2., verstani ismeretek")]
      })
    ],
    examTips: ["A versformát mindig a jelentéssel kapcsold össze.", "Felismerni elég – nem kell teljes verstani elemzés."],
    keyTerms: [K("rímképlet", "A sorvégi rímek betűvel jelölt mintája."), K("refrén", "Visszatérő sor vagy szókapcsolat."), K("disztichon", "Hexameterből és pentameterből álló verspár.")],
    flashcards: [F("f1", "Mi a Balassi-strófa?", "Három 19 szótagos sor, aab ccb ddb rímekkel."), F("f2", "Mi a blankvers?", "Jambikus 10–11 szótagos sorok váltakozása."), F("f3", "Mi a szimultán verselés?", "Ütemhangsúlyos és időmértékes elv együttes jelenléte.")],
    practice: [
      P("p1", "mcq", "Melyik versforma két soros disztichonból áll?", ["Epigramma", "Szonett", "Ballada", "Eposz"], 0, "Az epigramma és az elégia formája a disztichon.", "1. táblázat – verstan"),
      P("p2", "text", "Miért nevezünk Ady verselését szimultánnak?", "Mert az időmértékes és az ütemhangsúlyos ritmuselv is jelen van a verseiben.", "A válasz elfogadható, ha példát is említ.", "2024 követelmény – B) 2.2."),
      P("p3", "mcq", "Melyik műnem lényege az elbeszélés?", ["Líra", "Epika", "Dráma", "Himnusz"], 1, "Az epika alapja a történet elmondása.", "Műnemek és műfajok.pdf")
    ],
    pretest: [P("q1", "mcq", "Hány soros a szonett?", ["10", "12", "14", "16"], 2, "A szonett 14 soros.", KOV)],
    recall: [R("r-mufaj-1", "s1", "Mi a három műnem?", "Líra, epika, dráma.", ["líra", "epika", "dráma"]), R("r-mufaj-2", "s4", "Mi a balassi strófa rímképlete?", "aab ccb ddb.", ["aab", "ccb", "ddb"])]
  });

  addTopic("h-irod-memoriterek", "Memoriterek – szöveghű előadás és értelmezés", 5, 20,
    "A kötelező memoriterek áttekintése korszakok szerint; szöveghűség, kifejező előadás és rövid értelmezés.",
    ["Memoriterek szöveghű és kifejező előadása.", "A memoriter megjelenítése az írásbeli irodalmi feladatlapon.", "A memoriter értelmezése a mű és a korszak kapcsolatában."], {
    intro: "A memoriter nem pusztán betanult szöveg: a vizsga szöveghű és kifejező előadást vár, az írásbeli irodalmi feladatlapon pedig a kötelező memoriterek felismerését és kiegészítését is mérheti. A szöveg forrása a helyi memoriterek összeállítása és az OH tankönyvek.",
    meta: { objectives: ["Felolvasod egy memoriter szövegét szöveghűen.", "Értelmezed a részletet a mű keretei között.", "Tudod, melyik korszakhoz tartozik."], prerequisites: [{ id: "h-irod-mufajok", title: "Verstan", why: "a ritmus és a forma felismeréséhez" }], route: [" ókor és középkor", "Régi magyar", "19–20. század", "Előadásmód"], overview: ["A szöveghűség és a kifejező előadás egyaránt számít.", "A memoriterek a műismeret részei."], sources: [SR(REQ, "2024 követelmény – A) 3., B) 2.1–2.7.", "memoriterek"), SR("", "memoriterek.docx és Írásbeli memoriterek.pdf", "helyi forrás, nincs másolva az alkalmazásba")] },
    sections: [
      S("s1", "Mit jelent a memoriter?", 5, `<p>A memoriter szöveghű, kifejező előadása a szóbeli szövegalkotás része. A követelmény a kompetenciák között is megemlíti: a beszéd zenei eszközei – artikuláció, beszédtempó, hangerő, hangsúly, hanglejtés, szünet – kifejező és pontos használata várható.</p><p>A szöveghűség nem azt jelenti, hogy „szépen” kell mondani: a szavak sorrendje, a kötőszavak, a régies alakok is számítanak. A kifejező előadás viszont nem jelent tetszőleges átírást – a hangsúly és a szünet a vers szerkezetét követi.</p><p>Az írásbeli irodalmi feladatlap 20 pontos része mérheti a kötelező memoriterek felismerését, kiegészítését és értelmezését.</p>`, {
        objectives: ["Tudod, mit mér a memoriter.", "Elkülöníted a szöveghűséget az előadásmódtól."],
        commonMistakes: [{ mistake: "A memoriter „szépítése”, modernizálása", why: "a szöveghűség kötelező" }],
        summary: ["Szöveghű + kifejező.", "Zenei eszközök: hangsúly, szünet, tempó.", "Írásbelin is megjelenhet."],
        selfCheck: ["Mit jelent a szöveghűség?", "Melyek a beszéd zenei eszközei?"], sources: [SR(REQ, "2024 követelmény – A) 3.")]
      }),
      S("s2", "Ókori és középkori memoriterek", 6, `<p>Az ókori memoriterek közül a kötelező anyag része Anakreón és Catullus néhány verse, valamint Homérosz <em>Odüsszeia</em>-részlete („Férfiúról szólj nékem, Múzsa…”). Ez utóbbi az invokáció és a propozíció klasszikus példája: a költő a múzsát hívja segítségül, majd a téma rövid megjelölése következik.</p><p>A középkori magyar memoriterek: a <em>Halotti beszéd és könyörgés</em> nyitó sora („átjátuk feleim szümtükhel…”) és az <em>Ómagyar Mária-siralom</em> első versszakai („Volék sirolm tudotlon…”). Ezeket nem mai nyelven, hanem a magyar nyelv történeti emlékeiként is értelmezni kell.</p><p>Az ókori verseknél a disztichon formája is felismerhető: egy hexameter után pentameter következik.</p>`, {
        objectives: ["Felismersz egy invokációt.", "Tudod, melyik a két középkori magyar memoriter."],
        commonMistakes: [{ mistake: "A Halotti beszéd mai nyelvként való olvasása", why: "archaikus nyelvű szöveg" }],
        summary: ["Homérosz: invokáció + propozíció.", "Anakreón, Catullus: disztichon.", "Halotti beszéd, Mária-siralom."],
        selfCheck: ["Mi az invokáció?", "Melyik középkori memoritert ismered?"], sources: [SR("", "memoriterek.docx – ókori és középkori részletek", "helyi forrás")]
      }),
      S("s3", "Régi magyar és 19. századi memoriterek", 7, `<p>A kötelező részletek sora: Janus Pannonius <em>Pannónia dicsérete</em>, Balassi <em>Egy katonaének</em> és <em>Adj már csendességet…</em>, Csokonai <em>Tartózkodó kérelem</em> és <em>A Reményhez</em>, Berzsenyi <em>A közelítő tél</em> és <em>A magyarokhoz</em>, Kölcsey <em>Himnusz</em> és <em>Zrínyi második éneke</em>, Vörösmarty <em>Szózat</em>, <em>Gondolatok a könyvtárban</em> és <em>Előszó</em>, Petőfi ars poeticája és szerelmi versei.</p><p>A memoriterek többsége kötött formájú: Balassi-strófa, himnikus versszakok, angol–skót balladaforma. A forma ismerete segít a szöveghű előadásban.</p><p>Egy rövid értelmezés minden memoriternél elvárható: melyik műből való, milyen a beszédhelyzet, melyek a fő motívumok. A puszta felmondás nem elég.</p>`, {
        objectives: ["Párosítod a memoritert a szerzővel.", "Értelmezed a részlet beszédhelyzetét."],
        commonMistakes: [{ mistake: "Csak az első sort ismerni", why: "a részlet értelmezése is része a feladatnak" }],
        summary: ["Janus, Balassi, Csokonai, Berzsenyi, Kölcsey, Vörösmarty, Petőfi.", "Kötött formák, beszédhelyzet, motívumok."],
        selfCheck: ["Melyik memoriter Balassié?", "Mi a Szózat beszédhelyzete?"], sources: [SR("", "2. táblázat, memoriterek.pdf; Írásbeli memoriterek.pdf", "helyi források")]
      }),
      S("s4", "20. századi memoriterek és előadásmód", 6, `<p>A 20. századi memoriterek közül a helyi összeállítás Ady <em>Kocsi-út az éjszakában</em> és más versei, Babits <em>Jónás imája</em>, József Attila és Radnóti részletei szerepelnek. Ezeknél különösen fontos a modern ritmus és a kép felismerése.</p><p>Az előadás gyakorlása: (1) olvasd át a szöveget értelemmel; (2) jelöld a sortöréseket és a hangsúlyokat; (3) tartsd be a szüneteket; (4) mondd úgy, hogy a hallgató értse a gondolatmenetet. A mechanikus betanulás nem elég – a vizsga az értelmezést is kérte.</p><p>A mintafeleletbe röviden belefér egy-két sor idézés, de csak akkor, ha azt értelmezed is.</p>`, {
        objectives: ["Előadod egy memoriter részletét.", "Röviden értelmezed a részletet."],
        commonMistakes: [{ mistake: "A vers „szavalása” drámai túlzásokkal", why: "a kifejező előadás nem azonos a színpadias túljátszással" }],
        summary: ["Ady, Babits, József Attila, Radnóti.", "Értelem → hangsúly → szünet → értelmezés."],
        selfCheck: ["Hogyan készülsz egy memoriter előadására?", "Miért nem elég a betanulás?"], sources: [SR("", "memoriterek.docx – 20. századi részletek", "helyi forrás")]
      })
    ],
    examTips: ["Mindegyik memoriterhez ismerd a szerzőt, a művet és egy mondatnyi értelmezést."],
    keyTerms: [K("memoriter", "Szöveghűen előadandó, kötelező irodalmi részlet."), K("artikuláció", "A beszédhangok tiszta, érthető képzése."), K("szöveghűség", "A szöveg szavainak és sorrendjének pontos megőrzése.")],
    flashcards: [F("f1", "Melyik műből származik a „Férfiúról szólj nékem, Múzsa…”?", "Homérosz: Odüsszeia."), F("f2", "Mi az invokáció?", "A múzsa segítségül hívása."), F("f3", "Melyik Balassi-vers kezdődik úgy, hogy „Vitézek, mi lehet…”?", "Az Egy katonaének.")],
    practice: [
      P("p1", "mcq", "Melyik szerzőé a Himnusz?", ["Berzsenyi Dániel", "Kölcsey Ferenc", "Vörösmarty Mihály", "Petőfi Sándor"], 1, "Kölcsey Ferenc 1823-ban.", "memoriterek.docx"),
      P("p2", "text", "Mit jelent a szöveghű és kifejező előadás?", "A szavak, a sorrend és a régies alakok pontos megőrzését, ugyanakkor a hangsúly, a szünet és a tempó tudatos, a vers szerkezetét követő használatát.", "A két követelményt együtt kell teljesíteni.", "2024 követelmény – A) 3."),
      P("p3", "mcq", "Melyik versben van invokáció?", ["Odüsszeia", "Himnusz", "Szózat", "Toldi"], 0, "A „Férfiúról szólj nékem, Múzsa…” invokáció.", "memoriterek.docx")
    ],
    pretest: [P("q1", "mcq", "Mit mér az irodalmi feladatlap a memoritereknél?", ["Csak a felmondást", "Felismerést, kiegészítést és értelmezést", "A szavalást", "A rímképletet"], 1, "A 20 pontos irodalmi feladatlap része.", KOV)],
    recall: [R("r-mem-1", "s2", "Mi a Homérosz-invokáció kezdete?", "„Férfiúról szólj nékem, Múzsa…”", ["Férfiúról", "Múzsa"]), R("r-mem-2", "s3", "Ki írta a Szózatot?", "Vörösmarty Mihály.", ["Vörösmarty"])]
  });

  addTopic("h-irod-elemzes", "Műelemzés, összehasonlítás és értelmező esszé", 7, 28,
    "A műelemzés lépései lírában, prózában és drámában; összehasonlítás, tételvázlat és érettségi szövegalkotás.",
    ["Műelemzési eljárások alkalmazása műfajnak megfelelően.", "Két mű összehasonlítása azonos szempontok szerint.", "Értelmező esszé / műértelmező szöveg felépítése."], {
    intro: "A középszintű írásbeli II. feladatlapján két lehetőség között választ a vizsgázó: egy adott mű vagy műrészlet problémaközpontú értelmezése, vagy témakifejtő dolgozat/esszé. A megoldás 500–800 szó, 40 pont; ebből 30 a tartalom, 10 a nyelvi minőség. A szóbelin 15 perc alatt egy irodalmi és egy nyelvi tételről kell felelni.",
    meta: { objectives: ["Elemzel egy lírai, prózai vagy drámai részletet.", "Összehasonlítod két művet.", "Felépítesz egy 500–800 szavas értelmező szöveget."], prerequisites: [{ id: "h-irod-mufajok", title: "Műfajok és verstan", why: "a forma értelmezéséhez" }], route: ["Lépések", "Líra", "Próza és dráma", "Esszé és szóbeli"], overview: ["Tény, értelmezés, vélemény – három külön réteg.", "A feladat kiemelt szempontját mindig követni kell."], sources: [SR(REQ, "2024 követelmény – C) vizsga leírása; A) kompetenciák", "írásbeli és szóbeli értékelés")] },
    sections: [
      S("s1", "A műelemzés lépései", 7, `<p>A közeli olvasás lépései: (1) a kiemelt szempont és a feladat megértése; (2) a műnem, műfaj, forma azonosítása; (3) a témák, motívumok, toposzok gyűjtése; (4) a beszédhelyzet meghatározása (ki beszél, kinek, miért); (5) a szerkezet és a kompozíció feltérképezése; (6) a nyelvi-poétikai eszközök és hatásuk; (7) értelmezés és értékelés.</p><p>A <strong>tény – értelmezés – vélemény</strong> elkülönítése döntő. „A vers utolsó sora megismétli az elsőt” tény; „ez keretes szerkezetet hoz létre” értelmezés; „ez a választás szerintem a kétséget erősíti” vélemény. A vizsga az első kettőt kéri szöveggel alátámasztani, a harmadik megengedett, de nem helyettesítheti az elemzést.</p><p>A kiemelt szempontot nem szabad figyelmen kívül hagyni: ha a feladat „a motívumok szerepét” kérd, akkor nem elég a történetet összefoglalni.</p>`, {
        objectives: ["Követed a műelemzés lépéseit.", "Elkülöníted a három réteget."],
        commonMistakes: [{ mistake: "A kiemelt szempont figyelmen kívül hagyása", why: "a feladat nem teljesül" }, { mistake: "Tartalmi összefoglaló értelmezés helyett", why: "a cselekmény leírása önmagában nem elemzés" }],
        summary: ["Hét lépés: szempont → forma → motívum → helyzet → szerkezet → eszköz → értelmezés.", "Tény / értelmezés / vélemény."],
        selfCheck: ["Melyek a műelemzés lépései?", "Mi a különbség a tény és az értelmezés között?"], sources: [SR(REQ, "2024 követelmény – C) Írásbeli vizsga, II. feladatlap")]
      }),
      S("s2", "Lírai mű elemzése", 7, `<p>Egy vers elemzésekor a forma és a tartalom nem választható külön. Vizsgáld a ritmust (ütemhangsúlyos, időmértékes, szimultán, szabad), a rímképletet és a strófaszerkezetet, majd nézd meg, hogyan szolgálják ezek a mondanivalót.</p><p>A képek (hasonlat, metafora, megszemélyesítés, szinesztézia, allegória, szimbólum) és az alakzatok (ismétlés, párhuzam, halmozás, retorikai kérdés, irónia) nem felsorolandó „szép dolgok”: mindegyiknek szerepe van a jelentésépítésben.</p><p>Példa: Ady <em>Héja-nász az avaron</em> című versében a rímtelen sorok nem véletlenül „árvák” – a hiány a diszharmóniát jelenti. A mozgást jelentő igék fokozása az elmúlás irányába viszi a verset. Ezt nevezzük szövegből bizonyított értelmezésnek.</p>`, {
        objectives: ["Értelmezed a forma és a tartalom kapcsolatát.", "Egy képet a maga szerepében magyarázol."],
        commonMistakes: [{ mistake: "Stilisztikai eszközök puszta felsorolása", why: "a hatás és a jelentés a kérdés" }],
        summary: ["Ritmus, rím, strófa → mondanivaló.", "Képek és alakzatok: szerep, nem felsorolás."],
        selfCheck: ["Mit jelent a rímtelen sor Adynál?", "Hogyan magyarázol egy metaforát?"], sources: [SR(REQ, "2024 követelmény – B) 2.2., A) kompetenciák")]
      }),
      S("s3", "Prózai és drámai részlet elemzése", 7, `<p>A prózarészletnél az elbeszélői pozíció a kiindulópont: ki mondja a szöveget, milyen távolságból, megbízható-e? Ezután jön a beszédhelyzet, a cselekmény és a jellemek ábrázolása, a motívumok és a nyelvi stílus (mondathossz, szórend, szóhasználat, hangnem).</p><p>A drámarészletnél először a beszélőt és a címzettet kell azonosítani. A párbeszéd nem „cselekmény nélküli szöveg”: a szereplők egymásra hatnak, és a mondanivaló a köztük lévő erőviszonyokból derül ki. A színpadi utasítások (didaskalia) is jelentéshordozók.</p><p>A műrészlet nem feltétlenül kívánja a teljes mű ismeretét – a feladat kifejezetten megengedi, hogy csak a megadott részletet értelmezd. Ilyenkor a szövegre kell szorítkozni.</p>`, {
        objectives: ["Azonosítod az elbeszélői pozíciót.", "Elemzel egy párbeszédet."],
        commonMistakes: [{ mistake: "A dráma prózaként való olvasása", why: "a beszélő és a címzett nélkül nincs értelmezés" }],
        summary: ["Próza: elbeszélő, távolság, hangnem.", "Dráma: beszélő, címzett, erőviszony.", "Részlet önmagában is elemezhető."],
        selfCheck: ["Mi a didaskalia?", "Mit keresel egy prózarészletben először?"], sources: [SR(REQ, "2024 követelmény – C) Műértelmező szövegalkotás")]
      }),
      S("s4", "Összehasonlítás, tételvázlat, érettségi esszé", 8, `<p>Az összehasonlítás alapja a közös kérdés és az azonos szempontrendszer. Egy jó tételvázlat: bevezetés (kérdés, tézis), kifejtés (2–3 szempont, mindegyikhez műrészlet), lezárás (következtetés, saját álláspont). A szóbeli felelet 15 percébe ez a vázlat belefér.</p><p>A műértelmező dolgozat elvárt terjedelme 500–800 szó. A tartalom 30 pontját a bázisszöveg értése, a tudáskeret, a szempontoknak való megfelelés, a problémaérzékenység, a gondolatgazdagság, a releváns példák és a véleménynyilvánítás adják; a nyelvi minőség 10 pont a szövegszerkezetet és a nyelvi igényességet méri.</p><p>A javítási útmutató minden jó megoldást elfogad, nem csak egyetlen kulcsszavas választ. A vizsgázó személyes értékítélete nem befolyásolhatja a pontozást – de a véleményt érvekkel kell alátámasztani.</p><p>A szóbeli értékelésben az irodalom felelet 25 pont, a nyelv 15 pont, a két felelet nyelvi minősége együtt 10 pont. A szempontok: tájékozottság, tárgyi tudás, szövegismeret, feladatmegoldás, gondolatgazdagság, önálló vélemény, kifejtettség, illetve rendszerezés, logika, tagolás, szókincs, előadásmód.</p>`, {
        objectives: ["Készítesz egy tételvázlatot.", "Ismered az írásbeli és szóbeli pontozást."],
        commonMistakes: [{ mistake: "Egyetlen „helyes” értelmezés keresése", why: "több szöveggel alátámasztható olvasat is elfogadható" }, { mistake: "A saját vélemény tényként való feltüntetése", why: "az értékelés és a tény nem azonos" }],
        summary: ["Vázlat: bevezetés – 2–3 szempont – lezárás.", "Írásbeli: 500–800 szó, 40 pont (30+10).", "Szóbeli: irodalom 25, nyelv 15, nyelvi minőség 10."],
        selfCheck: ["Mennyi a műértelmező dolgozat terjedelme?", "Melyek a szóbeli tartalmi szempontok?"], sources: [SR(REQ, "2024 követelmény – C) Vizsga leírása")]
      })
    ],
    examTips: ["A kiemelt szempontot minden bekezdésben tartsd szem előtt.", "A részletes megoldási szempontokat a javítási útmutatók tartalmazzák – eddigi vizsgáinkat a Vizsgák oldalon találod."],
    keyTerms: [K("tételvázlat", "A felelet vagy dolgozat logikai terve."), K("problémaközpontú elemzés", "A mű egy meghatározott kérdés körüli értelmezése."), K("bázisszöveg", "A feladathoz megadott, elemzendő szöveg.")],
    flashcards: [F("f1", "Mennyi a műértelmező dolgozat terjedelme?", "500–800 szó."), F("f2", "Mennyi pont az irodalom felelet a szóbelin?", "25 pont."), F("f3", "Mi a három réteg a műelemzésben?", "Tény, értelmezés, vélemény.")],
    practice: [
      P("p1", "mcq", "Mennyi pontot ér a műértelmező szöveg tartalma középszinten?", ["20", "25", "30", "40"], 2, "Tartalom 30, nyelvi minőség 10 pont.", "2024 követelmény – C)"),
      P("p2", "text", "Mi a különbség a tény és az értelmezés között? Példázz!", "A tény a szövegben közvetlenül megtalálható adat (például a zárlat megismétli a nyitányt); az értelmezés a jelentés megfogalmazása (keretes szerkezet, ami a visszatérést hangsúlyozza).", "A példa bármelyik tanult műből származhat.", "2024 követelmény – C)"),
      P("p3", "mcq", "Melyik nem része a szóbeli tartalmi értékelésnek?", ["Önálló vélemény", "Szövegismeret", "Íráskép", "Kifejtettség"], 2, "Az íráskép az írásbeli értékelés része.", "2024 követelmény – C)")
    ],
    pretest: [P("q1", "mcq", "Mennyi ideig tart a középszintű szóbeli vizsga?", ["10 perc", "15 perc", "20 perc", "25 perc"], 1, "15 perc.", KOV)],
    recall: [R("r-elem-1", "s1", "Melyik három réteget különíted el?", "Tény, értelmezés, vélemény.", ["tény", "értelmezés", "vélemény"]), R("r-elem-2", "s4", "Mennyi az irodalom felelet pontértéke a szóbelin?", "25 pont.", ["25"])]
  });

  /* ---------- Források kiegészítése ---------- */
  D.sources = (D.sources || []).slice();
  [
    { id: "src-irod-kov-txt", title: "Magyar nyelv és irodalom részletes vizsgakövetelmény (2024) – szöveges kivonat", path: REQ, group: "Követelmény", topic: "h-irodalom", mb: 0.071 },
    { id: "src-irod-kov-pdf", title: "Magyar nyelv és irodalom részletes vizsgakövetelmény (2024) – hivatalos PDF", path: "helyi forrás (2.0: nem mellékelt)", group: "Követelmény", topic: "h-irodalom", mb: 0.87 },
    { id: "src-irod-tetelek", title: "Magyar-irodalom-tetelek.docx – 20 helyi tételjavaslat", path: "", group: "Helyi irodalmi forrás", topic: "h-irodalom", mb: 0, note: "A forrás a megadott irodalmi könyvtárban van; az alkalmazás nem másolja." },
    { id: "src-irod-memor", title: "memoriterek.docx és Írásbeli memoriterek.pdf", path: "", group: "Helyi irodalmi forrás", topic: "h-irod-memoriterek", mb: 0, note: "Szöveghű részletek; a tananyag rövid, jogszerűen felhasználható töredékeket idéz." },
    { id: "src-irod-tablazatok", title: "1–4. táblázat (verstan, memoriterek, kötelezők, műfajok) és A TÖRZSANYAG ÁTTEKINTŐ TÁBLÁZATA", path: "", group: "Helyi irodalmi forrás", topic: "h-irod-mufajok", mb: 0, note: "Kereskedelmi összefoglalók; tényellenőrzésre a hivatalos követelmény és az OH tankönyvek." },
    { id: "src-irod-oh", title: "OH-MIR09TA–12TA és OH-MIR912GY tankönyvek", path: "", group: "Tankönyv", topic: "h-irodalom", mb: 0, note: "A megadott irodalmi könyvtárban, illetve a SharePoint-mappában; teljes szövegüket nem másoltuk át." },
    { id: "src-irod-160", title: "160 tétel magyar nyelv és irodalomból.pdf – NEM HASZNÁLHATÓ FORRÁS", path: "", group: "Ellenőrzés", topic: "h-irodalom", mb: 0, note: "126 oldalas fényképezett könyv; pypdf-vel minden mintavett oldalon 0 karakter. OCR-motor nem érhető el; a képek vizuálisan túlhalványok. Tartalmat nem vettünk belőle." },
    { id: "src-irod-share", title: "SharePoint – magyar irodalmi forrásmappa", path: SHARE, group: "Forrásmappa", topic: "h-irodalom", mb: 0 }
  ].forEach(function (s) { if (!D.sources.some(function (x) { return x.id === s.id; })) D.sources.push(s); });

  /* A korábbi két rövid irodalmi tétel (h-oral-7, h-oral-8) adatai megmaradnak
     a legacyTopics tömbben; a helyüket a 20 kidolgozott irodalmi tétel veszi át.
     A hat nyelvtani tétel szövege változatlan, csak az area metaadat kerül hozzá. */
  var legacyOral = (D.oral.topics || []).filter(function (o) { return o.id === "h-oral-7" || o.id === "h-oral-8"; });
  if (legacyOral.length) D.oral.legacyTopics = legacyOral;
  D.oral.topics = (D.oral.topics || []).filter(function (o) { return o.id !== "h-oral-7" && o.id !== "h-oral-8"; });
  D.oral.topics.forEach(function (o) { if (!o.area) o.area = "h-nyelv"; });

  /* ---------- 20 irodalmi szóbeli tétel a hivatalos arányban ---------- */
  function O(id, num, title, summary, points, req, topic, d, source) {
    var h = '<h4>Feleletvázlat (időrendben vagy érvelési rendben)</h4><ol>' +
      d.vazlat.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>" +
      '<h4>Kulcsfogalmak és művek</h4><ul>' + d.fogalmak.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      '<h4>Konkrét műrészlet elemzése</h4>' + d.reszlet +
      '<h4>Szerző–mű–korszak kapcsolat</h4><p>' + d.kapcsolat + "</p>" +
      '<h4>Lehetséges összehasonlítás</h4><p>' + d.osszehasonlitas + "</p>" +
      '<h4>Tanári visszakérdezések – mintaválasz-szempontok</h4><ol>' +
      d.kerdesek.map(function (x) { return "<li><b>" + x[0] + "</b><br><span class=\"tiny muted\">Mintaválasz: " + x[1] + "</span></li>"; }).join("") + "</ol>" +
      '<h4>Mintafelelet (tanuló által elmondható)</h4><p class="oral-prose">' + d.minta + "</p>" +
      '<h4>Önellenőrző rubrika</h4><ul>' + d.rubrika.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
    D.oral.topics.push({
      id: id, area: AREA, title: num + ". " + title, summary: summary, points: points,
      req: req, topic: topic, topicGroup: topic, html: h, source: source || "2024 követelmény – " + req
    });
  }

  O("h-oral-irod-1", 1, "Ady Endre költészete – az új versek és a szerelem",
    "A modern magyar líra megteremtője: Új versek (1906), Léda- és Csinszka-versek, szimbolikus képek.",
    ["Az Új versek korszaka és ciklusai", "Héja-nász az avaron – motívum és forma", "Léda- és Csinszka-versek különbsége", "Ady és a Nyugat"], "B) 2.1", "h-kotelezo-szerzok", {
    vazlat: ["A kötelező lista részeként Ady Endre (1877–1918) a modern magyar líra megteremtője.", "1906: az Új versek kötete és a Nyugat köre szakít a népnemzeti eszménnyel.", "A szerelem két korszaka: a szenvedélyes Léda-versek, majd a harmóniát kereső Csinszka-versek.", "Egy részlet elemzése: Héja-nász az avaron.", "Összehasonlítás Vörösmartyval vagy Petőfivel."],
    fogalmak: ["Szimbólum – a héja, az avar, a csonka hold: nem leírás, hanem jelentéshordozó kép.", "Diszharmónia – öröm és fájdalom, hódolat és gyűlölet egymás mellett.", "Szimultán verselés – ütemhangsúlyos és időmértékes ritmus keveredése."],
    reszlet: "<p>A <em>Héja-nász az avaron</em> nyitó képe: „Héja-nász az avaron, /egymás húsába tépő…” A ragadozó madarak násza nem idill, hanem „dúló csókos ütközet”. A motívum a szerelem gyötrelmes mozgását jelenti. A strófák páros rímű sorait rímtelen sorok követik – a forma a diszharmóniát mutatja. Az igék fokozása (kel, megy, száll, űzve száll) az „őszi avaron” való megálláshoz, az elmúláshoz vezet.</p>",
    kapcsolat: "Ady a Nyugat első nemzedékének vezéregyénisége; az Új versek ciklusai (Léda asszony zsoltárai, A magyar Ugaron, A daloló Párizs) tudatosan szerkesztett kötetet alkotnak. A szimbolizmus társadalmi és erkölcsi ítélettel párosul.",
    osszehasonlitas: "Vörösmarty ünnepélyes patosza és Petőfi közvetlen programverse után Ady szimbolikus, kritikus nyelve új szakasz: ugyanaz a nemzeti téma más beszédmódban jelenik meg.",
    kerdesek: [["Miért nem idill a héjanász?", "Mert a ragadozó madarak egymás húsába tépnek: a kép a szenvedély gyötrelmét, nem a harmóniát mutatja."], ["Mit jelent a rímtelen sor?", "A hiány, a diszharmónia érzékeltetése a kötött formában."], ["Melyik korszaka van a Csinszka-verseknek?", "A kései, 1915 utáni időszak; a hangnem itt harmóniát keres."], ["Hogyan kapcsolódik a korszakhoz?", "A századforduló modernsége, a Nyugat és a szimbolizmus hatása."]],
    minta: "Ady Endre a modern magyar líra megteremtője. Az 1906-as Új versek kötetével és a Nyugat körével szakított a korábbi népnemzeti eszménnyel. Szerelmi költészetében két korszak különíthető el: a Léda-versek szenvedélyes, gyötrelmes hangja és a kései Csinszka-versek harmónia utáni vágya. A Héja-nász az avaron című versben a ragadozó madarak képe és a rímtelen sorok egyaránt a diszharmóniát szolgálják. Ez a költői megoldás Ady egész életművére jellemző: a szimbólum nála nem dísz, hanem erkölcsi ítélet.",
    rubrika: ["Tárgyi pontosság: 1906, Nyugat, két szerelmi korszak.", "Műismeret: legalább két műcím pontosan.", "Értelmezés: a héja-motívum és a rímtelenség jelentése.", "Fogalomhasználat: szimbólum, diszharmónia.", "Felépítés: korszak → mű → részlet → összehasonlítás.", "Előadás: 2–3 perc, érthető hangsúlyok."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 1. tétel (helyi tételjavaslat)");

  O("h-oral-irod-2", 2, "Arany János balladaköltészete",
    "A lélektani ballada megteremtője: sűrített cselekmény, erkölcsi konfliktus, balladai homály.",
    ["A ballada műfaja", "Ágnes asszony – bűn és bűnhődés", "Motívumok és refrén", "Arany és Petőfi / Ady"], "B) 2.1", "h-kotelezo-szerzok", {
    vazlat: ["Arany János (1817–1882) a magyar ballada megújítója.", "A ballada műfaja: líra, epika és dráma elemei, sűrített cselekmény, erkölcsi konfliktus.", "Ágnes asszony (1853): in medias res kezdés, véres lepedő, refrén.", "A büntetés nem a bíróságtól, hanem a lelkiismerettől jön.", "Összehasonlítás: Arany távolságtartó iróniája Petőfi közvetlenségével."],
    fogalmak: ["Lélektani ballada – a bűn lelki következményeit mutatja.", "In medias res – a cselekmény közepébe vágó kezdés.", "Balladai homály – a jelentés sűrítése, utalásokkal való sejtetés."],
    reszlet: "<p>Az <em>Ágnes asszony</em> már az elején a patakban mossa a lepedőt: a gyilkosság megtörtént, a cselekmény in medias res indul. A „Oh! irgalom atyja, ne hagyj el” refrén minden versszakban visszatér, és fokozza a tragikus hangot. A véres lepedő a bűn jele; a fény a tisztánlátásé; az évszakok múlása a büntetés végtelen idejét mutatja. A bíróság végül hazaengedi az asszonyt – a büntetést a lelkiismeret gyötrése jelenti.</p>",
    kapcsolat: "Arany a nagykőrösi balladák sorában alkotta meg a művet (1853). A népiességből kiindulva a szimbolizmus előkészítőjévé vált; a ballada műfaját megreformálta.",
    osszehasonlitas: "Petőfinél a népi hang közvetlen és optimista, Adynál szimbolikus és lázadó; Arany balladáiban a hangnem ironikus, távolságtartó, és a mondanivaló sűrített utalásokban rejlik.",
    kerdesek: [["Miért in medias res a kezdés?", "Mert a múlt nem fontos: a lelkiismeret pillanatnyi állapota a téma."], ["Mit jelent a véres lepedő?", "A bűn kitörölhetetlen nyoma; a mosás a megtisztulás hiábavaló kísérlete."], ["Mi a refrén szerepe?", "Fokozza a drámaiságot és a tragikus hangulatot."], ["Miben különbözik Arany Petőfitől?", "Arany formája klasszikusabb, hangneme ironikusabb, nem közvetlen."]],
    minta: "Arany János balladai munkássága a magyar irodalom egyik csúcspontja. A ballada olyan műfaj, amely lyrikus, epikus és drámai elemeket egyesít. Az Ágnes asszony 1853-ból származó lélektani ballada: a cselekmény a gyilkosság után, a lepedő mosásával kezdődik. A fő motívumok – a véres lepedő, a fény és az évszakok – a bűnt és a lelki büntetést jelenítik meg. A visszatérő refrén fokozza a feszültséget. A mű mondanivalója szerint a legnagyobb büntetés nem a bíróság ítélete, hanem a lelkiismeret gyötrése.",
    rubrika: ["Tárgyi: 1853, nagykőrösi balladák, műfaj.", "Műismeret: Ágnes asszony, motívumok.", "Értelmezés: bűn–bűnhődés, refrén szerepe.", "Fogalmak: lélektani ballada, in medias res, balladai homály.", "Felépítés: műfaj → mű → részlet → összehasonlítás.", "Előadás: tagolt, nem túl gyors."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 2. tétel (helyi tételjavaslat)");

  O("h-oral-irod-3", 3, "Babits Mihály: Jónás könyve",
    "Az objektív líra és a bibliai átírás: a költő hivatásának kérdése a kései Babitsnál.",
    ["Babits korszakai", "Objektív líra", "Jónás könyve – eltérések a Bibliától", "Babits mint fordító"], "B) 2.1", "h-kotelezo-szerzok", {
    vazlat: ["Babits Mihály (1883–1941) a Nyugat főszerkesztője, költő és fordító.", "Három korszak: szimbolista indulás, háborúellenes versek, kései vallási hangnem.", "1939: Jónás könyve – objektív líra, bibliai alapú átírás.", "A történet eltérései: a próféta nemcsak engedetlen, hanem csalódott is.", "A kérdés: van-e jog a költőnek hallgatni?"],
    fogalmak: ["Objektív líra – a költő nem saját nevén szólal meg.", "Bibliai átírás – az eredeti történet tudatos módosítása.", "Hivatástudat – a költő erkölcsi felelőssége."],
    reszlet: "<p>A cethal gyomrában Jónás megbánja tettét, de amikor Ninive mégis megmenekül, számon kéri Istent. Isten a egy nap alatt kikelő és elszáradó tök példájával magyarázza a történést: az irgalom nagyobb a próféta igazságérzeténél. A vers nem a bibliai jelenet újra mesélése, hanem a költői hivatás vizsgálata. A hosszú, hullámzó sorok a menekvés és a visszatérés mozgását követik.</p>",
    kapcsolat: "A mű a kései, vallási hangvételű korszakhoz tartozik, amelyet a háború és a betegség élménye is meghatároz. Babits fordítóként Dante és Goethe magyarításával a világirodalmat közvetítette.",
    osszehasonlitas: "Ady istenes verseihez hasonlóan itt is a hit kérdése áll középpontban, de míg Ady közvetlenül, szenvedélyesen szól, Babits távolságtartó, bibliai alak mögé rejtett hangot használ.",
    kerdesek: [["Mi az objektív líra?", "A költő más alak nevében vagy harmadik személyben szól, hogy kritikusan szemlélje önmagát."], ["Miben tér el a történet a Bibliától?", "Jónás itt nemcsak engedetlen, hanem a megmenekülés után is számonkérő."], ["Mit jelent a tök példája?", "Isten irgalma és a próféta korlátolt látása közötti különbséget."], ["Miért fontos Babits fordítói munkája?", "Mert a Nyugat körében a világirodalom közvetítője volt."]],
    minta: "Babits Mihály Jónás könyve 1939-ből származó költemény, amely az objektív líra példája. A költő nem saját nevén, hanem egy bibliai próféta történetén keresztül vizsgálja a saját hivatását. A bibliai alaptörténetet átírja: Jónás a város megmenekülése után számon kéri Istent, aki a tök hasonlatával mutatja meg az irgalom elsőbbségét. A vers így nem egyszerűen vallási témájú mű, hanem a költői szólás és hallgatás erkölcsi kérdése.",
    rubrika: ["Tárgyi: 1939, Nyugat, objektív líra.", "Műismeret: Jónás könyve, bibliai történet.", "Értelmezés: a hallgatás és az irgalom kérdése.", "Fogalmak: objektív líra, bibliai átírás.", "Felépítés: korszak → műfaj → részlet → összehasonlítás.", "Előadás: nyugodt, tagolt."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 3. tétel (helyi tételjavaslat)");

  O("h-oral-irod-4", 4, "Herczeg Ferenc prózája – egy szabadon választott mű",
    "A konzervatív történelmi elbeszélés és a fegyelmezett forma a kötelező szerző életművében.",
    ["Herczeg a kötelező listán", "Konzervatív világlátás és történelmi téma", "Egy mű bemutatása", "Összehasonlítás Mikszáthtal"], "B) 2.1", "h-kotelezo-szerzok", {
    vazlat: ["Herczeg Ferenc (1863–1945) szerepel a tíz kötelező szerző között.", "Prózáját a konzervatív értékrend, a történelmi téma és a fegyelmezett forma jellemzi.", "Egy mű elemzése: téma, elbeszélői pozíció, hangnem, motívumok.", "A nemzeti múlt és a hűség kérdése.", "Összehasonlítás: Mikszáth anekdotikus hangja vs. Herczeg komolysága."],
    fogalmak: ["Konzervatív világlátás – a hagyomány és a rend értékének hangsúlyozása.", "Történelmi elbeszélés – a múlt eseményeinek irodalmi feldolgozása.", "Elbeszélői távolság – a mesélő és a történet viszonya."],
    reszlet: "<p>Egy Herczeg-elbeszélésben a történelmi háttér nem díszlet: a szereplők döntéseit a nemzethez, a családhoz és a hűséghez való viszonyuk határozza meg. Az elbeszélői hang ünnepélyes, fegyelmezett, nem enged teret az anekdotikus oldásnak. Ez a komolyság maga is értékállítás: a múltat nem mesének, hanem erkölcsi példának tekinti.</p>",
    kapcsolat: "Herczeg a 19. század végének és a 20. század elejének irodalmi életében a konzervatív irányzat képviselője; munkássága a kötelező életművek része.",
    osszehasonlitas: "Mikszáthnál az anekdota, a népi közeliség és az irónia oldja a témát; Herczgnél ugyanaz a történelmi érdeklődés komoly, emelkedett hangnemben jelenik meg.",
    kerdesek: [["Mi jellemzi Herczeg hangnemét?", "Ünnepélyes, fegyelmezett, konzervatív."], ["Miért nem elég a történelmi téma említése?", "Mert a vizsga a kifejezésmódot és az értelmezést kérd."], ["Miben különbözik Mikszáthtól?", "Mikszáth anekdotikus és ironikus, Herczeg komoly."], ["Hogyan kapcsolódik a korszakhoz?", "A 19–20. század fordulójának konzervatív irodalmi irányzatához."]],
    minta: "Herczeg Ferenc a középszintű kötelező szerzők közé tartozik. Prózájának középpontjában a történelmi múlt és a hűség erkölcsi kérdése áll. Egy elbeszélésében az elbeszélői hang ünnepélyes és fegyelmezett: a múltat nem meseként, hanem példaként mutatja be. Ez különbözteti meg Mikszáth anekdotikus, ironikus prózájától. A mű értelmezésekor ezért nem elég a cselekményt ismerni: a hangnem és a nyelvi eszközök is hordozzák a mondanivalót.",
    rubrika: ["Tárgyi: kötelező szerző, korszak.", "Műismeret: egy konkrét műcím és részlet.", "Értelmezés: történelem és erkölcs kapcsolata.", "Fogalmak: konzervatív világlátás, elbeszélői távolság.", "Felépítés: szerző → mű → részlet → összehasonlítás.", "Előadás: világos, nem túl hosszú."]
  });

  O("h-oral-irod-5", 5, "Jókai Mór regényei – az Arany ember",
    "A romantikus regény és az erkölcsi kérdés: vagyon és boldogság a 19. század prózájában.",
    ["Jókai a romantikus regény mestere", "Arany ember – cselekmény és motívumok", "A Senki szigete mint ellenpont", "Jókai és kora"], "B) 2.1", "h-kotelezo-szerzok", {
    vazlat: ["Jókai Mór (1825–1904) a magyar romantikus regény legismertebb alakja.", "Az Arany ember 1872-ben jelent meg; főhőse Tímár Mihály.", "A regény kérdése: a gazdagság és a boldogság kizárja-e egymást?", "A Senki szigete a mindennapi élet ellenpontja.", "Jókai népszerűsége és a folytatásos regény közege."],
    fogalmak: ["Romantikus regény – mozgalmas cselekmény, rendkívüli jellemek, erős képek.", "Ellenpont – a fő témát megvilágító szembeállítás.", "Folytatásos regény – a sajtóban részletekben megjelenő regényforma."],
    reszlet: "<p>A regényben Tímár Mihály dúsgazdag lesz, de bűnvád gyötri; feleségénél, Tímeánál nem talál boldogságot. A Senki szigetén Noémnál viszont megtalálja azt az életformát, amelyet a vagyon nem tudott megadni. A sziget ezért nemcsak egzotikus színhely: a gazdagság és a boldogság ellentétének irodalmi megjelenítése. Jókai képi nyelve a romantika festőiségét idézi.</p>",
    kapcsolat: "Jókai a 19. századi magyar polgári fejlődés és a nemzeti romantika irodalma; népszerűsége a könyvpiac és a sajtó változásaihoz kapcsolódik.",
    osszehasonlitas: "Mikszáth prózájához képest Jókai patetikusabb, képekben gazdagabb; Herczeggel szemben kevésbé fegyelmezett, de mozgalmasabb.",
    kerdesek: [["Mi a regény központi kérdése?", "A vagyon és a boldogság egymással való összeegyeztethetetlensége."], ["Mit jelent a Senki szigete?", "Egy másfajta, egyszerűbb élet lehetőségét."], ["Mi jellemzi Jókai stílusát?", "Képi gazdagság, pátosz, mozgalmasság."], ["Hogyan kapcsolódik kora irodalmi életéhez?", "A folytatásos regény és a könyvpiac népszerűségén keresztül."]],
    minta: "Jókai Mór Arany ember című regénye 1872-ben jelent meg. A mű a romantikus regény jegyeit viseli: mozgalmas cselekmény, rendkívüli hős és erős képi nyelv. Tímár Mihály meggazdagodik, mégis bűntudat gyötri; a boldogságot csak a Senki szigetén, Noéminél találja meg. A sziget ezért jelképes ellenpont: azt mutatja, hogy a gazdagság és a boldogság nem feltétlenül jár együtt. Jókai a kötelező szerzők közé tartozik, és a 19. századi magyar próza egyik legnépszerűbb alakja.",
    rubrika: ["Tárgyi: 1872, kötelező szerző, romantika.", "Műismeret: Arany ember, Tímár, Noémi.", "Értelmezés: sziget mint ellenpont.", "Fogalmak: romantikus regény, ellenpont.", "Felépítés: szerző → mű → részlet → értékelés.", "Előadás: folyamatos, 2–3 perc."]
  });

  O("h-oral-irod-6", 6, "József Attila pályaszakaszai és kései versei",
    "A korai, a klasszicizáló és a kései korszak; a Mama és a tudati líra.",
    ["Három pályaszakasz", "Mama – kettős hangnem", "A kései versek kérdései", "Összehasonlítás Adyval"], "B) 2.1", "h-kotelezo-szerzok", {
    vazlat: ["József Attila (1905–1937) életműve három szakaszra tagolódik.", "Korai versek: szegénység, magány, közvetlen hang.", "Klasszicizáló korszak: antik formák, tudatos kompozíció – Mama.", "Kései versek: a nyelv, a tudat és a világ kérdése.", "Összehasonlítás Ady kései istenes verseivel."],
    fogalmak: ["Klasszicizálás – rendezett formák, antik minták alkalmazása.", "Szabad vers – kötött rím és ritmus nélküli versforma.", "Kettős hangnem – gyermeki és felnőtt megszólalás egymás mellett."],
    reszlet: "<p>A <em>Mama</em> (1937) megszólítása egyszerre gyermeki és felnőtt: a költői én biztonságot keres, de azt is tudja, hogy a biztonság már nem elérhető. Az ismétlődő szavak és a szabad, mégis erősen tagolt forma adják a vers zenei keretét. A vers nem egyszerű családi kép – a lelki kiszolgáltatottság és a költői öntudat egymásra rétegződik.</p>",
    kapcsolat: "A két világháború közötti irodalom, a Nyugat hatása, a szürrealizmus és a klasszikus hagyomány együtt alakította a költészetét.",
    osszehasonlitas: "Ady kései istenes verseivel rokon a bizonyosság elvesztése, de míg Ady biblikus hangvételű, József Attila a nyelv és a tudat felől közelít.",
    kerdesek: [["Melyik korszakba tartozik a Mama?", "A klasszicizáló korszakba."], ["Mi a vers kettős hangneme?", "Gyermeki biztonságkeresés és felnőtt tudatosság."], ["Mi jellemzi a kései verseket?", "A nyelv és a gondolkodás önvizsgálata."], ["Miért nem elég a pszichológiai életrajz?", "A vizsga szövegből bizonyítható elemzést kér."]],
    minta: "József Attila életműve három jól elkülöníthető szakaszra oszlik. A korai versek a szegénység és a magány hangjai, a klasszicizáló korszakban a rendezett forma és az antik minták jelennek meg, a kései versek pedig a nyelv és a tudat kérdéseit vizsgálják. A Mama című versben a megszólítás egyszerre gyermeki és felnőtt: a biztonság vágyát és annak elvesztését egyaránt kifejezi. A szabad vers formája mégis erősen tagolt, az ismétlések adják a zenei keretet.",
    rubrika: ["Tárgyi: három korszak, 1937.", "Műismeret: Mama + egy kései vers.", "Értelmezés: kettős hangnem.", "Fogalmak: klasszicizálás, szabad vers.", "Felépítés: korszak → mű → részlet.", "Előadás: nyugodt, értelmező."]
  });

  O("h-oral-irod-7", 7, "Kosztolányi Dezső: forma és érzékenység",
    "A Nyugat formaművésze: pontos megfigyelés, nyelvi zene, Édes Anna.",
    ["Kosztolányi a Nyugat körében", "Formaművészet és részletfigyelés", "Édes Anna – lélek és társadalom", "Összehasonlítás Babittal"], "B) 2.1", "h-kotelezo-szerzok", {
    vazlat: ["Kosztolányi Dezső (1885–1936) a kötelező szerzők közé tartozik.", "A Nyugat körében a formai pontosság és az érzéki részletek jellemzik.", "Versei egy hétköznapi tárgyból indulnak ki és a nyelv zeneiségével emelnek.", "Édes Anna: a szolgáló és a család kapcsolata, a hallgatás drámája.", "Babits filozofikus hangja vs. Kosztolányi érzéki iróniája."],
    fogalmak: ["Részletfigyelés – a kis, pontos megfigyelés jelentéshordozóvá válása.", "Nyelvi zene – rím, ritmus és szóhasználat hatása.", "Lélektani ábrázolás – a jellem belső mozgásának megjelenítése."],
    reszlet: "<p>Az <em>Édes Anna</em> zárlata több olvasatot enged: a cselekmény tényei bizonyíthatók, de a motívumok értelmezése vita tárgya lehet. A regény nemcsak társadalmi konfliktust mutat (szolgáló és úrnő), hanem a meg nem értés és a hallgatás erkölcsi kérdését is. Kosztolányi nyelve itt is pontos: egy-egy tárgy, egy-egy mondat hangneme hordozza a jellemet.</p>",
    kapcsolat: "Babits Mihállyal együtt a Nyugat köre reformnemzedékének tagja; fordítóként és publicistaként is jelen van az irodalmi életben.",
    osszehasonlitas: "Mindketten formaművészek, de Babits filozofikusabb és távolságtartóbb, Kosztolányi érzéki, ironikus és a mindennapi részletek felé fordul.",
    kerdesek: [["Mi jellemzi Kosztolányi versei?", "A pontos megfigyelés és a nyelvi zene."], ["Mi Édes Anna témája?", "A szolgáló és a gazdag család kapcsolata, a hallgatás drámája."], ["Miért több olvasat lehetséges?", "A motívumok nem egyetlen értelmezést engednek."], ["Hogyan különbözik Babitsétól?", "Érzéki és ironikus, nem filozofikus."]],
    minta: "Kosztolányi Dezső a Nyugat körének formaművésze. Költészetében a pontos megfigyelés és a nyelvi zene párosul: egy hétköznapi tárgy is jelentést kaphat. Édes Anna című regénye a szolgáló és a gazdag család kapcsolatán keresztül a meg nem értés és a hallgatás erkölcsi kérdését vizsgálja. A mű zárlata több értelmezést enged, ami nem hiba, hanem a regény gazdagságának jele. Babitshoz hasonlóan formaművész, de hangja érzéki és ironikus.",
    rubrika: ["Tárgyi: Nyugat, 1885–1936.", "Műismeret: Édes Anna + egy vers.", "Értelmezés: részlet és hangnem.", "Fogalmak: nyelvi zene, lélektani ábrázolás.", "Felépítés: szerző → forma → mű → összehasonlítás.", "Előadás: tagolt."]
  });

  O("h-oral-irod-8", 8, "Mikszáth Kálmán parasztábrázolása a Jó palócokban",
    "Anekdota, népi közeliség és ironikus elbeszélői pozíció a kötelező prózaírónál.",
    ["Mikszáth a kötelező listán", "Jó palócok – novellák és elbeszélő", "Parasztság és értékvilág", "Összehasonlítás Jókaival"], "B) 2.1", "h-kotelezo-szerzok", {
    vazlat: ["Mikszáth Kálmán (1847–1910) a kötelező szerzők közé tartozik.", "A Jó palócok ciklus novelláiban a parasztság ábrázolása központi.", "Az elbeszélő gyakran a történet résztvevőjeként szól – ez adja az anekdota hangját.", "A humor és az irónia nem szórakoztatás csak: értékvilágot közvetít.", "Összehasonlítás: Jókai patosza vs. Mikszáth anekdotikus közvetlensége."],
    fogalmak: ["Anekdota – rövid, csattanós, gyakran szóbeli eredetű történet.", "Elbeszélői pozíció – a mesélő és a történet viszonya.", "Ironikus távolságtartás – a látszólag egyszerű hang mögötti értékelés."],
    reszlet: "<p>A Jó palócok novelláiban a parasztság nem néprajzi tárgy: saját nyelvvel, értékvilággal és humorral rendelkező közösség. Az elbeszélő úgy beszél, mintha maga is ott lenne a palócok között; ez a beszédhelyzet teszi a novellákat élővé. A nevetés azonban nem leereszkedés: a parasztok gyakran okosabbak az úri szereplőknél, és a történet fordulata őket igazolja.</p>",
    kapcsolat: "Mikszáth a 19. század végének magyar prózájában a népiesség és a realizmus találkozását képviseli; munkássága a kötelező életművek része.",
    osszehasonlitas: "Jókai romantikus, patetikus, nagy képekben gondolkodik; Mikszáth kis történetekben, párbeszédekben és ironikus fordulatokban.",
    kerdesek: [["Mi a Jó palócok műfaja?", "Novellaciklus, anekdotikus elbeszélések."], ["Mi az elbeszélő sajátossága?", "A történet résztvevőjeként, népi közeliséggel szól."], ["Miért nem néprajz a mű?", "Mert az irodalmi kérdés a nyelvi ábrázolás és az értékvilág."], ["Miben különbözik Jókaitól?", "Anekdotikus, ironikus, nem patetikus."]],
    minta: "Mikszáth Kálmán Jó palócok című novellaciklusa a parasztság irodalmi ábrázolásának klasszikusa. A szerző nem néprajzi leírást ad, hanem egy sajátos értékvilágot és nyelvhasználatot mutat be. Az elbeszélő gyakran a történet résztvevőjeként szólal meg, ami az anekdota hangját adja. A humor és az irónia mögött komoly értékelés húzódik meg: a palócok gyakran okosabbak náluknál. Jókai patetikus romantikájával szemben Mikszáth kis történetekben gondolkodik.",
    rubrika: ["Tárgyi: kötelező szerző, 1847–1910.", "Műismeret: Jó palócok, elbeszélői pozíció.", "Értelmezés: parasztábrázolás és értékvilág.", "Fogalmak: anekdota, irónia.", "Felépítés: szerző → műfaj → részlet → összehasonlítás.", "Előadás: élénk, de nem túlzó."]
  });

  O("h-oral-irod-9", 9, "Petőfi Sándor költészetfelfogása ars poeticái tükrében",
    "A XIX. század költői – a költői hivatás programja és a magánéleti líra.",
    ["Petőfi a kötelező listán", "A XIX. század költői – programvers", "Lángoszlop és Kánaán: bibliai motivika", "Petőfi és Ady különbsége"], "B) 2.1", "h-kotelezo-szerzok", {
    vazlat: ["Petőfi Sándor (1823–1849) a kötelező szerzők közé tartozik.", "Ars poeticája a A XIX. század költői (1847): a költő a nép vezetője.", "A vers két része: a hamis próféták elutasítása, majd a jövő képe.", "Bibliai motívumok: lángoszlop, Kánaán, a halál megnyugtató képe.", "A magánéleti líra (Fa leszek, ha…) más, de rokon hang."],
    fogalmak: ["Ars poetica – a költészetről szóló programvers.", "Motívum – visszatérő kép (lángoszlop, Kánaán).", "Népiesség – a nép nyelvének és értékeinek irodalmi megjelenése."],
    reszlet: "<p>A <em>XIX. század költői</em> (1847) nem önvallomás, hanem program. A „lángoszlop” a költőket jelöli, akik a népet a Kánaán felé vezetik. A vers második részében a jövő képe bontakozik ki: „a jognak asztalánál” mindenki egyaránt helyet kap. A zárlat a költői küzdés utáni megnyugvást mutatja: „virágkötéllel, selyempárnán” ereszkedik le a föld mélyibe.</p>",
    kapcsolat: "Petőfi a magyar romantika és népiesség központi alakja; kapcsolata Arannyal (barátság, levelezés) az életmű része.",
    osszehasonlitas: "Ady szimbolikus, távolságtartó nyelvével szemben Petőfi közvetlen megszólítást használ – a választott téma (a költő szerepe) mégis rokon.",
    kerdesek: [["Mi az ars poetica?", "A költészet programját megfogalmazó vers."], ["Mit jelent a lángoszlop?", "A költői hivatás vezető szerepét."], ["Mi a vers két fő része?", "A hamis próféták elutasítása, majd a jövő képe."], ["Miben különbözik Adytól?", "Petőfi közvetlenebb, Ady szimbolikusabb."]],
    minta: "Petőfi Sándor A XIX. század költői című verse 1847-ben született ars poetica. A költő szerepét a nép vezetésében látja: a lángoszlop képe a bibliai hivatást idézi. A vers első részében elutasítja a magánérdekekre korlátozódó és a hamis prófétákat, a másodikban a jövő társadalmát rajzolja meg, ahol mindenki egyenlő. A zárlat a küzdés utáni megnyugvást mutatja. Petőfi költészetfelfogása a népiesség és a romantikus hivatástudat találkozása.",
    rubrika: ["Tárgyi: 1847, ars poetica.", "Műismeret: cím, bibliai motívumok.", "Értelmezés: kétrészes szerkezet, zárlat.", "Fogalmak: ars poetica, motívum.", "Felépítés: téma → vers → részlet → összehasonlítás.", "Előadás: lendületes, de tagolt."]
  });

  O("h-oral-irod-10", 10, "A múlt–jelen–jövő ábrázolása Vörösmarty Szózatában",
    "Keretes szerkezet, három idősík, romantikus patosz és a bizonytalanság motívuma.",
    ["Vörösmarty a kötelező listán", "Szózat (1836) – három idősík", "Keretes szerkezet és ismétlés", "A patosz és a kétség együttese"], "B) 2.1", "h-kotelezo-szerzok", {
    vazlat: ["Vörösmarty Mihály (1800–1855) a magyar romantika egyik legnagyobb alakja.", "A Szózat 1836-ban született; megszólítása a „Hazádnak rendületlenül…”", "A múlt: Árpád és a szabadságharc; a jelen: „megfogyva bár, de törve nem”; a jövő: jobb kor vagy nagyszerű halál.", "A zárlat megismétli a nyitányt – keretes szerkezet.", "A vers nem csak diadalmas: a pusztulás kérdése is megjelenik."],
    fogalmak: ["Keretes szerkezet – a zárlat visszatér a nyitányhoz.", "Pátosz – emelkedett, szenvedélyes hangnem.", "Idősík – a múlt, jelen és jövő rétege a versben."],
    reszlet: "<p>A Szózat nyitó sora – „Hazádnak rendületlenül / Légy híve, oh magyar” – a zárlatban visszatér, ezért keretes a szerkezet. A vers három idősíkot sűrít: a múlt hőseit (Árpád, Hunyadi), a jelen megfogyatkozott de nem tört nemzetét, és a jövő két lehetőségét („még jöni kell, még jöni fog” illetve „a nagyszerű halál”). A pátoszt az ismétlés, a megszólítás és a felkiáltás adja; a „vagy jőni fog…” sor azonban bizonytalanságot is hordoz.</p>",
    kapcsolat: "A mű a reformkori magyar irodalomhoz tartozik; a költő más arcát mutatja a Gondolatok a könyvtárban és az Előszó.",
    osszehasonlitas: "Petőfi programverse közvetlenebb, Ady nemzeti képei kritikusabbak; Vörösmarty ünnepélyes megszólítással, de a kétség motívumával is dolgozik.",
    kerdesek: [["Mi a vers szerkezete?", "Keretes: a zárlat ismétli a nyitányt."], ["Melyik három idősík van?", "Múlt, jelen, jövő."], ["Mi a költői hatás eszköze?", "Ismétlés, megszólítás, felkiáltás, pátosz."], ["Miért nem egyértelműen diadalmas?", "Mert a nagyszerű halál lehetősége is megjelenik."]],
    minta: "Vörösmarty Mihály Szózata 1836-ban keletkezett. A vers keretes szerkezetű: az utolsó versszak megismétli a nyitány sorait. A költemény három idősíkot mutat be. A múltat Árpád és Hunyadi alakjai idézik, a jelen a „megfogyva bár, de törve nem” állapot, a jövő pedig két lehetőség: a jobb kor eljövetele vagy a nagyszerű halál. A romantikus pátoszt az ismétlések és a megszólítások fokozzák, de a vers a bizonytalanságot is kifejezi.",
    rubrika: ["Tárgyi: 1836, Vörösmarty, romantika.", "Műismeret: Szózat, két további mű.", "Értelmezés: három idősík, kettős hangnem.", "Fogalmak: keretes szerkezet, pátosz.", "Felépítés: szerző → mű → részlet → összehasonlítás.", "Előadás: ünnepélyes, de nem mesterséges."]
  });

  O("h-oral-irod-11", 11, "Reneszánsz vonások Balassi költészetében",
    "Egy katonaének, Balassi-strófa, vitézi eszmény és vallásos megtérés a régi magyar irodalomban.",
    ["A régi magyar irodalom választható témaköre", "Egy katonaének – három pillér", "Balassi-strófa és rímképlet", "Adj már csendességet – a másik arc"], "B) 2.2", "h-regi-magyar", {
    vazlat: ["A 2. témakör választható szerzői között Balassi Bálint (1554–1594) szerepel.", "Az Egy katonaének a végvári életformát dicséri: természet, vitézség, dicsőség.", "A Balassi-strófa: három 19 szótagos sor, aab ccb ddb rímképlet.", "Az Adj már csendességet… bűnbánó, vallásos vers.", "Összehasonlítás: Janus latin humanizmusa vs. Balassi magyar nyelvű személyessége."],
    fogalmak: ["Balassi-strófa – 3×19 szótagos, tagolt rímű versszak.", "Végvári életforma – a határvidék katonai és erkölcsi közege.", "Reneszánsz embereszmény – az egyén méltósága és a világi dicsőség."],
    reszlet: "<p>Az <em>Egy katonaének</em> első sora – „Vitézek, mi lehet ez széles föld felett / szebb dolog az végeknél?” – költői kérdés, amely magában hordja a választ. Az első versszakok a természet szépségét mutatják („kikeletkor az sok szép madár szól”), az ötödik a vitézi erényt emeli a legmagasabb eszmény rangjára: „Emberségről példát, vitézségről formát / mindeneknek ők adnak.” A strófa rímképlete (aab ccb ddb) két hangnemet váltogat.</p>",
    kapcsolat: "Balassi a 16. századi magyar irodalom képviselője: a humanista műveltség és a végvári élmény magyar nyelvű költészetté alakul nála.",
    osszehasonlitas: "Janus Pannonius latinul írt humanista verseket; Balassi magyar nyelven, személyes élménnyel és népi formákkal alkot – ez a különbség a reneszánsz két magyar arcát mutatja.",
    kerdesek: [["Mi a Balassi-strófa?", "Három 19 szótagos sor, aab ccb ddb rímekkel."], ["Mi a vers három pillére?", "Természeti szépség, vitézi erény, dicsőség."], ["Mi a másik Balassi-vers hangneme?", "A bűnbánat és az irgalom kérése."], ["Miért reneszánsz a költészet?", "Az egyéni érzés és a világi dicsőség megjelenése miatt."]],
    minta: "Balassi Bálint a régi magyar irodalom választható szerzője. Egy katonaének című verse a végvári életformát mutatja be három pilléren: a természet szépségén, a vitézi erényen és a dicsőségen. A vers Balassi-strófákban íródott: mindhárom sor 19 szótagú, a rímképlet aab ccb ddb. A költő másik arca az Adj már csendességet… című bűnbánó vers. Ez a kettősség a reneszánsz ember teljességét mutatja: a világi dicsőség és a belső megtisztulás egyaránt fontos.",
    rubrika: ["Tárgyi: 1554–1594, régi magyar irodalom.", "Műismeret: két műcím, strófaszerkezet.", "Értelmezés: három pillér, kettős hangnem.", "Fogalmak: Balassi-strófa, végvári életforma.", "Felépítés: korszak → mű → részlet → összehasonlítás.", "Előadás: szöveghű idézettel."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 11. tétel (helyi tételjavaslat)");

  O("h-oral-irod-12", 12, "Radnóti Miklós: Bori notesz",
    "A háborús líra és a személyes sors: tárgyszerű képek, kivetetettség és hazafogalom.",
    ["Radnóti a 3. témakör választható szerzője", "Bori notesz – a késői versek", "Nem tudhatom… – haza és kivetetettség", "Összehasonlítás Juhász Gyulával"], "B) 2.3", "h-portrae", {
    vazlat: ["Radnóti Miklós (1909–1944) a 19–20. századi választható szerzők közé tartozik.", "A Bori notesz a munkatáborban írt utolsó versek gyűjteménye.", "A versek tárgyszerűek: mindennapi tárgyak, természeti képek, pontos megfigyelések.", "Nem tudhatom…: a haza nemcsak táj, hanem a kivetetett ember emléke.", "Összehasonlítás: Juhász magánya vs. Radnóti történelmi kivetetettsége."],
    fogalmak: ["Bori notesz – Radnóti utolsó ciklusa.", "Kivetetettség – a közösségből való kirekesztés élménye.", "Tárgyszerűség – a személytelen, pontos megfogalmazás."],
    reszlet: "<p>A <em>Nem tudhatom…</em> zárlatában a költő a hazát egyetlen, megfogható képben idézi: „e gyönyörű országot” nem lehet elvenni tőle, mert a táj és az emlékei a személyes tudatban élnek. A vers nem hagyományos hazafias költemény: a megszólaló épp a kirekesztettség felől beszél. A képek („kisvárosi ablakok”, „dohányos kisváros”) hétköznapiak, mégis a teljes életet sűrik magukba.</p>",
    kapcsolat: "Radnóti a Nyugat utáni nemzedék költője; munkássága a két világháború közötti magyar irodalom és a zsidóüldözés történelmének metszéspontján áll.",
    osszehasonlitas: "Juhász Gyula versei a személyes magányt és a szülőföldet idézik; Radnóti esetében ugyanez a magány történelmi katasztrófává tágul.",
    kerdesek: [["Mi a Bori notesz?", "Radnóti utolsó versciklusa a munkatáborból."], ["Mi jellemzi a versek nyelvét?", "Tárgyszerűség, pontos képek, nem retorikus pátosz."], ["Mi a haza a versben?", "Egyben az emlékek és a táj, amit nem lehet elvenni."], ["Miért nem egyszerű hazafias vers?", "A kivetetettség élményéből szól."]],
    minta: "Radnóti Miklós a 20. század egyik legfontosabb magyar költője, a választható szerzők közé tartozik. Bori notesz című ciklusa a munkatáborban született utolsó verseket tartalmazza. Ezek a versek tárgyszerűek: apró képek és mindennapi részletek hordozzák a tragikus élményt. A Nem tudhatom… című versben a haza nem ünnepélyes fogalom, hanem a költő személyes emléke és tája, amelyet a kivetetettség ellenére is megőriz. Ez a szemlélet különbözteti meg a korábbi hazafias költészettől.",
    rubrika: ["Tárgyi: 1909–1944, Bori notesz.", "Műismeret: Nem tudhatom… + egy másik vers.", "Értelmezés: tárgyszerűség és hazafogalom.", "Fogalmak: kivetetettség, ciklus.", "Felépítés: szerző → korszak → vers → összehasonlítás.", "Előadás: csendes, pontos."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 12. tétel (helyi tételjavaslat)");

  O("h-oral-irod-13", 13, "Örkény István: Tóték",
    "Groteszk és abszurd a magyar prózában: hatalom, szerepviselkedés, egypercesek.",
    ["Örkény a választható szerzők között", "Tóték – konfliktus és jellem", "A groteszk eszközei", "Egypercesek és adaptáció"], "B) 2.3", "h-portrae", {
    vazlat: ["Örkény István (1912–1979) a 19–20. századi választható szerzők közé tartozik.", "A Tóték kisregény a hatalom és az alárendeltség abszurd helyzete.", "Tót úgy akar megfelelni, hogy közben elidegenedik önmagától.", "A groteszk eszközei: túlzás, ismétlés, váratlan fordulat, szó szerint vett képek.", "Az egypercesek rövid, csattanós műfaja a határterületekhez kapcsolódik."],
    fogalmak: ["Groteszk – nevetés és borzadály egyszerre.", "Abszurd – a logikátlan helyzetek uralma a szereplők felett.", "Egyperces – rövid, csattanóra épülő prózai műfaj."],
    reszlet: "<p>A Tóték központi jelenetei azt mutatják, ahogy a főhős mindenáron alkalmazkodni akar az őt kihasználó katonatiszthez. A szerepviselkedés odáig vezet, hogy Tót elveszíti a kapcsolatot saját érzéseivel. A groteszk hatást az ismétlődő mondatok, a túlzott udvariasság és a váratlan fordulatok érik el: a nevetés közben a borzadály is jelen van.</p>",
    kapcsolat: "Örkény a 20. századi magyar próza és dráma meghatározó alakja; munkássága a diktatúra tapasztalatához kapcsolódik.",
    osszehasonlitas: "Karinthy humora a nyelv játékára, Örkényé a hatalom és az erkölcs abszurditására irányul. Mindkettő a nevetés eszközével dolgozik, de más célra.",
    kerdesek: [["Mi a groteszk?", "A nevetés és a borzadály egyszerre való kiváltása."], ["Mi Tót fő konfliktusa?", "A megfelelés vágya és az önmagától való eltávolodás."], ["Mi az egyperces?", "Rövid, csattanóra épülő szöveg."], ["Miért nem egyszerű vígjáték?", "A humor mögött erkölcsi és történelmi kérdés áll."]],
    minta: "Örkény István Tóték című kisregénye a groteszk magyar irodalmi klasszikusa. A főhős mindenáron meg akar felelni a hatalomnak, és ebben eltávolodik önmagától. A mű nyelvi eszközei – az ismétlés, a túlzás és a váratlan fordulat – egyszerre váltanak ki nevetést és borzadályt. Örkény másik jellemző műfaja az egyperces, a rövid csattanós szöveg. A szerző humora nem szórakoztatás önmagában: a diktatúra emberi következményeit mutatja be.",
    rubrika: ["Tárgyi: 1912–1979, választható szerző.", "Műismeret: Tóték, egypercesek.", "Értelmezés: groteszk hatás, hatalom.", "Fogalmak: groteszk, abszurd, egyperces.", "Felépítés: szerző → mű → részlet → összehasonlítás.", "Előadás: élénk, de nem karikatúra."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 13. tétel (helyi tételjavaslat)");

  O("h-oral-irod-14", 14, "Egy szabadon választott szerző: Tamási Áron – Ábel a rengetegben",
    "Erdélyi próza, mese és valóság, beavatás és felnőtté válás.",
    ["A 4. témakör és a szabad választás", "Tamási Áron életműve", "Ábel a rengetegben – motívumok", "Összehasonlítás Sütő Andrással"], "B) 2.4", "h-hatarontul", {
    vazlat: ["A határon túli irodalom témaköre négy régiót és kilenc szerzőt sorol fel.", "Tamási Áron (1897–1986) erdélyi író, a székely próza képviselője.", "Az Ábel a rengetegben a gyerekkor és a beavatás regénye.", "Az erdő nemcsak helyszín: a felnőtté válás és a megpróbáltatás tere.", "Összehasonlítás: Sütő András drámája a közösségi konfliktus felől közelít."],
    fogalmak: ["Beavatás – a felnőtté válás irodalmi megjelenítése.", "Székely közösség – a mű társadalmi közege.", "Mese és valóság keveredése – a regény sajátos elbeszélésmódja."],
    reszlet: "<p>Az <em>Ábel a rengetegben</em> első része a gyermek Csaba és a nagyszülők világát idézi, majd a „rengeteg” – az erdő – megjelenése fordulópont. A természeti tér nem háttér: a félelem, a bátorság és a megismerés színtere. Tamási nyelve népi közeliségű, de a mesebeli elemeket tudatosan szerkeszti regénybe. A mű így nem népmese, hanem irodalmi beavatástörténet.</p>",
    kapcsolat: "Tamási az erdélyi magyar próza egyik legjelentősebb alakja; munkássága a 20. századi magyar irodalom szerves része.",
    osszehasonlitas: "Sütő András drámaíróként a közösség és az egyén erkölcsi konfliktusát mutatja be; Tamási prózájában a természet és a gyermeki látásmód dominál.",
    kerdesek: [["Melyik régióhoz tartozik Tamási?", "Erdélyhez."], ["Mi a regény fő motívuma?", "Az erdő, a rengeteg mint a beavatás tere."], ["Miért nem népmese?", "Mert tudatosan szerkesztett irodalmi mű."], ["Miben különbözik Sütőtől?", "Tamási próza és mese, Sütő dráma és konfliktus."]],
    minta: "Tamási Áron az erdélyi magyar irodalom kiemelkedő alakja, a határon túli témakör választható szerzője. Ábel a rengetegben című regénye a gyermeki látásmódot és a felnőtté válás útját mutatja be. A rengeteg, az erdő nem pusztán színhely: a megpróbáltatás és a beavatás tere. Tamási népi nyelvet használ, de mesebeli elemeit tudatosan szerkeszti regényként. Sütő András drámáival szemben itt nem a közösségi konfliktus, hanem a természet és a gyermeki képzelet áll középpontban.",
    rubrika: ["Tárgyi: 1897–1986, Erdély.", "Műismeret: Ábel a rengetegben.", "Értelmezés: erdő mint beavatás, mese és valóság.", "Fogalmak: beavatás, regionális irodalom.", "Felépítés: régió → szerző → mű → részlet.", "Előadás: világos, nem túl hosszú."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 14. tétel (helyi tételjavaslat)");

  O("h-oral-irod-15", 15, "Kortárs magyar mű: Tóth Krisztina – Vonalkód",
    "A vizsga előtti utolsó harminc év irodalma: tárgyszerű mondatok, identitás és szövegközeli olvasás.",
    ["A kortárs korszakhatár (30 év)", "Tóth Krisztina életműve", "Vonalkód – cím, szerkezet, hangnem", "Kortárs irodalmi nyilvánosság"], "B) 2.5", "h-kortars", {
    vazlat: ["A kortárs irodalom a vizsga előtti utolsó 30 év alkotásait jelenti.", "Tóth Krisztina (1968–) a kortárs magyar irodalom egyik legfontosabb alkotója.", "A Vonalkód egy fiatal lány életét és halálát mutatja be rövid mondatokban.", "A cím: a személytelen kód és az egyedi élet ellentéte.", "A mű fogadtatása, kritikák, irodalmi programok."],
    fogalmak: ["Kortársság – időbeli, nem stílusbeli kategória.", "Szövegközeli olvasás – a szavak és a szerkezet vizsgálata.", "Intertextualitás – szövegek közötti utalás."],
    reszlet: "<p>A <em>Vonalkód</em> rövid, tárgyszerű mondatai nem adnak kész értékelést. Az olvasónak kell összeállítania a képet a részletekből: a kisvárosi környezet, a családi kapcsolatok, a fiatal lány belső világa. A címben szereplő vonalkód a modern azonosítás jele – az egyedi emberi élet és a személytelen kód feszültsége végigvonul a szövegen. A befejezés értelmezése több olvasatot enged.</p>",
    kapcsolat: "A mű 2009-ben jelent meg, így a 2027-es vizsga számára egyértelműen kortárs. A kortárs irodalom jellemzője a műfaji keveredés és a szövegközeli megjelenítés.",
    osszehasonlitas: "Esterházy Péter játékos nyelvközpontú prózájával szemben Tóth Krisztina csendes, pontos, visszafogott hangot használ – mindkettő a nyelvet teszi meg a fő témává.",
    kerdesek: [["Mit jelent a kortárs?", "A vizsga előtti utolsó 30 évben keletkezett mű."], ["Mi a Vonalkód témája?", "Egy fiatal lány élete és halála egy kisvárosi környezetben."], ["Mit jelent a cím?", "Az egyedi élet és a személytelen azonosítás ellentéte."], ["Miért kell szövegközelien olvasni?", "Mert nincs készen kapott értelmezési sablon."]],
    minta: "Tóth Krisztina Vonalkód című kisregénye 2009-ben jelent meg, így a kortárs magyar irodalom része. A mű egy fiatal lány életét és halálát mutatja be rövid, tárgyszerű mondatokban. A cím a vonalkódra utal: a személytelen kód és az egyedi emberi élet ellentéte végigvonul a szövegen. A könyv nem kínál kész értelmezést, ezért szövegközeli olvasást kíván. A kortárs irodalom egésze hasonló: a műfaji határok elmosódnak, és a nyelv maga válik témává.",
    rubrika: ["Tárgyi: 30 éves határ, 2009.", "Műismeret: Vonalkód, Tóth Krisztina.", "Értelmezés: cím és hangnem kapcsolata.", "Fogalmak: kortársság, szövegközeli olvasás.", "Felépítés: korszak → szerző → mű → értékelés.", "Előadás: tagolt, csendes."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 15. tétel (helyi tételjavaslat)");

  O("h-oral-irod-16", 16, "Homérosz eposzai – az Odüsszeia",
    "Az európai irodalom alapja: eposzi kellékek, hőstípus, motívumok és utóélet.",
    ["Antikvitás és eposz", "Iliász és Odüsszeia különbsége", "Eposzi kellékek", "Az Odüsszeia utóélete"], "B) 2.6", "h-vilagirodalom", {
    vazlat: ["A világirodalom kötelező alapja az antikvitás és a Biblia.", "A két homéroszi eposz: Iliász (háború) és Odüsszeia (hazatérés).", "A homéroszi kérdés: a szerzőség vitája.", "Eposzi kellékek: invokáció, propozíció, in medias res, csodás elem, állandó jelzők.", "Az Odüsszeia motívumainak továbbélése: Aeneis, Isteni színjáték, Joyce Ulysses."],
    fogalmak: ["Eposz – egy nép sorsát elmesélő nagylélegzetű elbeszélő költemény.", "Invokáció – a múzsa segítségül hívása.", "In medias res – a cselekmény közepén kezdés."],
    reszlet: "<p>Az <em>Odüsszeia</em> kezdete – „Férfiúról szólj nékem, Múzsa, ki sokfele bolygott…” – egyszerre invokáció és propozíció. A költő a múzsát hívja segítségül, majd röviden megjelöli a témát. A 24 énekre tagolódó mű nem lineáris: az 5–8. énekben a hős a phaiákoknál meséli el korábbi kalandjait. Az in medias res kezdés azért volt természetes, mert a hallgatóság ismerte a trójai mondakört.</p>",
    kapcsolat: "Az eposz a görög irodalom alapműve; hatása a római Aeneisen, Dante Isteni színjátékán és Joyce Ulyssesén keresztül a mai irodalomig ér.",
    osszehasonlitas: "Az Iliász a vitézi erényt és a háborút, az Odüsszeia a leleményt, a kíváncsiságot és a hazatérést helyezi előtérbe – két külön emberideál.",
    kerdesek: [["Mi a homéroszi kérdés?", "A két eposz nem feltétlenül ugyanattól a szerzőtől származik."], ["Mi az invokáció?", "A múzsa segítségül hívása."], ["Miben különbözik a két eposz?", "Iliász: háború; Odüsszeia: hazatérés és lelemény."], ["Mi az utóélet példája?", "Joyce Ulyssese vagy Dante műve."]],
    minta: "Homérosz eposzai az európai irodalom alapjai. Az Iliász a trójai háború és a vitézi erény, az Odüsszeia a hazatérés és a leleményesség eposza. A két mű közötti hasonlóságok ellenére valószínű, hogy nem ugyanaz a szerző írta őket – ez a homéroszi kérdés. Az Odüsszeia klasszikus eposzi kellékekkel indul: a múzsa segítségül hívásával és a téma rövid megjelölésével. A mű hatása sok későbbi alkotásban kimutatható, Joyce Ulyssesétől Dante Isteni színjátékáig.",
    rubrika: ["Tárgyi: antikvitás, két eposz.", "Műismeret: Odüsszeia szerkezete, kellékek.", "Értelmezés: emberideál, utóélet.", "Fogalmak: eposz, invokáció, in medias res.", "Felépítés: korszak → mű → részlet → összehasonlítás.", "Előadás: világos, nem túl részletes."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 16. tétel (helyi tételjavaslat)");

  O("h-oral-irod-17", 17, "A Biblia az irodalomban",
    "Szerkezet, műfajok és motívumok: az Ó- és Újszövetség hatása a magyar irodalomra.",
    ["A Biblia felépítése", "Ószövetségi történetek és műfajok", "Újszövetség: evangéliumok, levelek, Jelenések", "Biblikus motívumok a magyar irodalomban"], "B) 2.6", "h-vilagirodalom", {
    vazlat: ["A Biblia gyűjteményes mű; neve görögül „könyveket” jelent.", "Két fő része az Ó- és az Újszövetség.", "Az Ószövetség: Tóra, történetek, zsoltárok, példabeszédek, próféciák.", "Az Újszövetség: négy evangélium, Apostolok cselekedetei, levelek, János jelenései.", "A hatás kimutatása: Ady, Babits, József Attila, Madách."],
    fogalmak: ["Evangélium – „örömhír”, Jézus életét elmesélő mű.", "Zsoltár – Istent dicsérő ének.", "Apokalipszis – a világ végéről szóló látomás."],
    reszlet: "<p>A teremtéstörténet két változata is szerepel a Bibliában: az első a hat napos teremtés, a második Ádám és Éva története a tiltott gyümölccsel. A különbség nem hiba, hanem két különböző teológiai hangsúly. Ugyanígy a négy evangélium közül az első három hasonlít egymásra, Jánosé eltér. Ezek a szerkezeti sajátosságok teszik a Bibliát irodalmi szöveggé is.</p>",
    kapcsolat: "A Biblia az európai kultúra és a magyar irodalom egyik alapforrása; motívumai és műfajai évszázadokon át visszatérnek.",
    osszehasonlitas: "Babits Jónás könyve és Ady istenes versei egyaránt biblikusak, de míg Babits távolságtartó átírást ad, Ady közvetlen, szenvedélyes hangnemben szól.",
    kerdesek: [["Mit jelent a Biblia szó?", "Könyveket (görög eredetű)."], ["Melyek az Újszövetség fő részei?", "Evangéliumok, Apostolok cselekedetei, levelek, Jelenések."], ["Mi a két teremtéstörténet különbsége?", "A hat napos és az Ádám–Éva-történet eltérő hangsúlya."], ["Milyen magyar művekre hatott?", "Ady, Babits, Madách, József Attila műveire."]],
    minta: "A Biblia az európai és a magyar irodalom egyik legfontosabb forrása. Neve görögül könyveket jelent, és két nagy részből áll: az Ó- és az Újszövetségből. Az Ószövetségben történetek, zsoltárok, példabeszédek és próféciák találhatók, az Újszövetségben négy evangélium, az Apostolok cselekedetei, levelek és János jelenései. A biblikus motívumok – teremtés, bűnbeesés, vízözön, passió – sok magyar műben visszatérnek, például Ady istenes verseiben vagy Babits Jónás könyvében.",
    rubrika: ["Tárgyi: Ó- és Újszövetség, négy evangélium.", "Műismeret: két teremtéstörténet, fő műfajok.", "Értelmezés: hatás a magyar irodalomra.", "Fogalmak: evangélium, zsoltár, apokalipszis.", "Felépítés: szerkezet → műfaj → motívum → hatás.", "Előadás: áttekinthető."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 17. tétel (helyi tételjavaslat)");

  O("h-oral-irod-18", 18, "Magyar dráma: Katona Bánk bán / Madách Az ember tragédiája",
    "A hazai dráma két nagy műve: nemzeti tragédia és emberiség-dráma.",
    ["A színház és dráma témakör magyar része", "Bánk bán – nemzeti és magánkonfliktus", "Az ember tragédiája – 15 szín, drámai költemény", "Színpadi interpretáció"], "B) 2.7", "h-szinhaz-drama", {
    vazlat: ["A színház és dráma témakör magyar és világirodalmi műveket is tartalmaz.", "Katona József Bánk bánja (1815) a nemzeti és az idegen érdeket állítja szembe.", "Gertrudis, Bánk, Melinda és Tiborc panasza - a magán és a közélet összefonódása.", "Madách Az ember tragédiája (1859–61) drámai költemény, 15 színből áll.", "A párizsi szín középen; az előadás mint értelmezés."],
    fogalmak: ["Tragédia – katasztrófába torkolló, emelkedett hangnemű dráma.", "Drámai költemény – gondolati dráma, emberiség-dráma.", "Keretszín – a mű eleje és vége, amely a történelmi képeket fogja közre."],
    reszlet: "<p>A Bánk bánban Tiborc panasza fordulópont: a paraszt szóvá teszi a főurak és a királyné visszaéléseit, és ezzel Bánk személyes sérelme nemzeti üggyé tágul. A dráma nem egyszerűen „gyilkosság története”: a magánélet erkölcsi dilemma és a közösség sorsa együtt jelenik meg.</p><p>Az ember tragédiájában a párizsi szín („álom az álomban”) a 11 történelmi kép mértani közepén áll; Ádám és Lucifer vitája az emberiség jövőjéről a mű fő kérdése.</p>",
    kapcsolat: "A két mű a 19. századi magyar dráma csúcsa; mindkettő kapcsolódik a kor történelmi tapasztalataihoz (vesztett szabadságharc, kapitalizmus).",
    osszehasonlitas: "A Bánk bán klasszikus tragédia, konkrét történelmi konfliktussal; Az ember tragédiája műfaját tekintve emberiség-dráma, ahol a filozófikus párbeszéd dominál a cselekmény felett.",
    kerdesek: [["Mi Bánk konfliktusa?", "A személyes sérelem és a nemzeti érdek összeérése."], ["Mi a Bánk bán műfaja?", "Tragédia."], ["Mi Az ember tragédiája műfaja?", "Drámai költemény / emberiség-dráma."], ["Miért fontos az előadás?", "Mert a rendezés és a játék új értelmezést ad a szövegnek."]],
    minta: "A magyar dráma két legnagyobb klasszikusa Katona József Bánk bán és Madách Imre Az ember tragédiája. A Bánk bán 1815-ből származó tragédia: a főhős feleségének megaláztatása és a nemzeti érdekek védelme együtt vezet a királyné megöléséhez. Tiborc panasza teszi nemzeti üggyé a személyes konfliktust. Madách műve ezzel szemben drámai költemény: 15 színből áll, és az emberiség egészének kérdéseit vizsgálja. Mindkét műnél fontos, hogyan értelmezi őket a színpadi előadás.",
    rubrika: ["Tárgyi: 1815, 1859–61, két műfaj.", "Műismeret: Bánk, Gertrudis, Tiborc; Ádám, Lucifer.", "Értelmezés: konfliktus és világértelmezés.", "Fogalmak: tragédia, drámai költemény, keretszín.", "Felépítés: témakör → mű → részlet → összehasonlítás.", "Előadás: drámai, de nem túljátszott."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 18. tétel (helyi tételjavaslat; a hivatalos drámalista szintbesorolását az audit rögzíti)");

  O("h-oral-irod-19", 19, "Szophoklész: Antigoné (vagy Shakespeare egy drámája)",
    "A világirodalom drámája: erkölcsi konfliktus, tragédia és színházi kor.",
    ["A világirodalmi dráma szerepe a tételsorban", "Antigoné – két igazság ütközése", "Kreón és Antigoné jelleme", "Összehasonlítás Shakespeare-rel"], "B) 2.7", "h-szinhaz-drama", {
    vazlat: ["A dráma témakörben a tételsor egy magyar és egy világirodalmi tételt ír elő.", "Szophoklész Antigonéja a Kr. e. 5. századból a thébai mondakörhöz tartozik.", "A konfliktus: Kreón állami parancsa vs. Antigoné isteni törvénye.", "A tragédia kimenete: Antigoné hal, Kreón összeomlik.", "Shakespeare Romeo és Júliája: szerelem és családi ellenségeskedés."],
    fogalmak: ["Tragédia – sors és erkölcsi törvény összeütközése.", "Kórus – az eseményeket kommentáló szereplőcsoport.", "Katarzis – a tragédia által kiváltott megtisztulás."],
    reszlet: "<p>Antigoné azzal indoklja döntését, hogy nem az emberi törvény, hanem az isteni rend parancsolja a temetést. Kreón ezt lázadásnak tekinti: a város rendje megkívánja a büntetést. A dráma erőssége, hogy mindkét álláspont érthető – ezért nem egyszerű „jó és gonosz” harca. A kórus végig kommentálja az eseményeket, és a nézők értelmezését segíti.</p>",
    kapcsolat: "A görög tragédia a Kr. e. 5. század athéni színházában született; formai kötöttségei (egységes tér és idő, maszkok, kórus) a mű feszültségét szolgálják.",
    osszehasonlitas: "Shakespeare drámája szabadabb tér- és időkezelésű, hangneme vegyes (humor, irónia, pátosz), míg a görög tragédia egységesebb, emelkedett hangvételű.",
    kerdesek: [["Mi a fő konfliktus?", "Kreón állami parancsa és Antigoné isteni törvénye."], ["Ki győz erkölcsileg?", "Antigoné, annak ellenére, hogy meghal."], ["Mi a kórus szerepe?", "Kommentálja az eseményeket és irányítja az értelmezést."], ["Miben különbözik Shakespeare-től?", "Szabadabb formában, vegyes hangnemben."]],
    minta: "Szophoklész Antigoné című tragédiája a görög irodalom egyik alapműve. A dráma központi konfliktusa Kreón és Antigoné között feszül: a király megtiltja Polüneikész eltemetését, a lány azonban az isteni törvényt követi. Antigoné meghal, de erkölcsileg győz, Kreón pedig összeomlik. A mű nem egyszerűen jó és gonosz harca: két erkölcsi rendszer ütközik egymással. A görög tragédia formai kötöttségei – a kórus, az egységes tér és idő – a drámai feszültséget szolgálják.",
    rubrika: ["Tárgyi: Kr. e. 5. század, Szophoklész.", "Műismeret: Antigoné, Kreón, Polüneikész.", "Értelmezés: két erkölcsi rendszer.", "Fogalmak: tragédia, kórus, katarzis.", "Felépítés: témakör → mű → részlet → összehasonlítás.", "Előadás: emelkedett, de áttekinthető."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 19. tétel (helyi tételjavaslat)");

  O("h-oral-irod-20", 20, "Az irodalom határterületei – Az ajtó filmadaptációja",
    "Egy jelenség elemző bemutatása: adaptáció és értelmezés a regény és a film között.",
    ["A határterületek témaköre", "Az adaptáció típusai", "Az ajtó – regény és film", "Eltérések és értelmezések"], "B) 2.8", "h-hatarteruletek", {
    vazlat: ["A 8. témakör egy jelenség, szerző, műfaj vagy műalkotás elemző bemutatását kéri.", "Az adaptáció egy írott mű más médiumba való átültetése – mindig értelmezés.", "Szabó Magda Az ajtó című regénye 1987-ben jelent meg; Szabó István 2012-ben filmet készített belőle.", "A két mű eltérő zárlata: a regényben nincs feloldozás, a filmben van.", "A különbség nem hiba, hanem két értelmezés."],
    fogalmak: ["Adaptáció – médiumváltás új értelmezéssel.", "Transzpozíció – a cselekményt hűen követő adaptáció.", "Egyéni interpretáció – tudatos eltérés az eredetitől."],
    reszlet: "<p>A regényben Magda nem kap feloldozást Emerenctől: a bűntudat élete végéig vele marad. A film temetői jelenete ezzel szemben a megbocsátást mutatja. Ez a különbség jól mutatja, hogy az adaptáció nem másolat: a film más kérdést tesz középpontba. A színvilág, a flashback-ek és a színészi játék mind hozzáadnak a jelentéshez.</p>",
    kapcsolat: "A mű a kortárs magyar próza és az irodalmi adaptáció metszéspontján áll; a határterületek témakörének egyik leggyakoribb vizsgatémája.",
    osszehasonlitas: "Egy transzpozícióval szemben Az ajtó filmje inkább szabad adaptáció: hű a történet intenciójához, de a zárlatot és a hangsúlyokat megváltoztatja.",
    kerdesek: [["Mi az adaptáció?", "Egy mű átültetése más médiumba, új értelmezéssel."], ["Miben tér el a film a regénytől?", "A film megbocsátást mutat, a regény nem ad feloldozást."], ["Melyik adaptációs típus?", "Inkább szabad adaptáció / egyéni interpretáció."], ["Miért nem másolat?", "Mert a rendezés és a képi világ új jelentést hoz létre."]],
    minta: "Az irodalom határterületei közül az adaptáció témáját választom. Az adaptáció egy írott mű filmre, színpadra vagy más médiumba való átültetése, de minden adaptáció egyben értelmezés is. Szabó Magda Az ajtó című regénye 1987-ben jelent meg, Szabó István 2012-ben filmesítette meg. A két mű legfontosabb különbsége a zárlat: a regényben az írónő nem kap feloldozást, és bűntudattal kell élnie, a filmben viszont a temetőben megbocsátás történik. Ez nem hiba, hanem egy másik értelmezés, amely a megbékélés felé viszi a történetet.",
    rubrika: ["Tárgyi: 1987, 2012, két szerző.", "Műismeret: Az ajtó regény és film zárlata.", "Értelmezés: eltérő hangsúly, új értelmezés.", "Fogalmak: adaptáció, transzpozíció.", "Felépítés: témakör → fogalom → mű → összehasonlítás.", "Előadás: világos, 2–3 perc."]
  }, "2024 követelmény + Magyar-irodalom-tetelek.docx – 20. tétel (helyi tételjavaslat)");

  /* A modul betöltését jelző flag – az ellenőrző szkriptek és a README számára. */
  D.irodalomModule = {
    version: 1,
    loaded: true,
    mainTopics: 8,
    workshopTopics: 4,
    literatureOralTopics: 20,
    grammarTopicsUntouched: 8,
    grammarOralTopicsUntouched: 6,
    note: "Kizárólag a h-irodalom ágat bővíti; a h-nyelv adatok és haladási kulcsok változatlanok."
  };
})();
