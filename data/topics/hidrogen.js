/* Források:
   - helyi forrás (2.0: nem mellékelt) (2.1 Hidrogén, 791–831. sor)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   A közös alapok (elektronhéjak, kötések, mól, gáztörvények) más témakörökben vannak; ide csak hivatkozás kerül. */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["hidrogen"] = {
  intro: "A hidrogén a legkisebb és leggyakoribb atom az univerzumban, mégis a vizsgán nem a „könnyű gáz” jelző a lényeg, hanem a szerkezetből következő viselkedés: miért száll fel, miért gyors a diffúziója, miért durran a levegővel keverve, és miért kell különösen óvatosan bánni vele. Emelt szinten a fém + sav és a vízbontás sztöchiometriája, a durranógáz és az üzemanyagcella értelmezése, valamint a hidrogénkötés és a víz rendkívüli tulajdonságainak összekapcsolása a cél.",

  meta: {
    level: "emelt",
    estimatedMinutes: 150,
    objectives: [
      "Értsd a hidrogénatom elektronszerkezetét, az izotópokat és a H₂ molekula felépítését.",
      "Magyázd meg a hidrogén fizikai tulajdonságait és a nagy diffúziósebességet a szerkezetből.",
      "Ismerd a laboratóriumi, a vízelektrolízes és az ipari előállítást, és számítsd ki a keletkező gáz mennyiségét.",
      "Értelmezd a hidrogén reakcióit oxigénnel, halogénekkel, nitrogénnel, fémekkel és fém-oxidokkal.",
      "Kapcsold össze a hidrogénkötést a víz és a nehézvíz tulajdonságainak magyarázatával.",
      "Értékeld a hidrogént mint energiahordozót, és ismerd az üzemanyagcella alapelvét."
    ],
    prerequisites: [
      { id: "atomszerkezet", title: "Atomszerkezet", why: "Az 1s¹ elektronszerkezet, az izotópok és a vegyértékelektronok fogalma itt épül be." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A kovalens kötés polaritása, a molekularács és a hidrogénkötés alapjai ide kellenek." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A tömeg–anyagmennyiség–részecskeszám átváltás a számítási példák alapja." },
      { id: "gazok", title: "Gázok", why: "A moláris térfogat (24,5 dm³/mol, 25 °C) és a gáztörvények kellenek a gáztérfogatokhoz." }
    ],
    overview: [
      "A hidrogén atomja 1s¹, a molekulája apoláris, molekularácsban kis diszperziós erők tartják össze.",
      "Három izotóp: protium (¹H), deutérium (²H, D) és trícium (³H, T); a nehézvíz tulajdonságai eltérnek a vízétől.",
      "Előállítás: Zn + híg HCl a laborban, víz elektrolízise 2:1 arányban, iparilag főleg gőzreformálás.",
      "Reakciói: O₂-vel durranógáz, halogénekkel HX, N₂-vel ammónia, fémekkel hidridek, fém-oxidokkal redukció.",
      "A hidrogénkötés magyarázza a víz magas forráspontját, felületi feszültségét és a jég kisebb sűrűségét.",
      "Emelt többlet: üzemanyagcella, energiahordozó szerep, diffúziós és sztöchiometriai számítások."
    ],
    route: [
      "1. Hidrogén atomja, izotópjai, H₂ molekula – szerkezet és fizikai kép",
      "2. Előállítás laborban, vízbontással és iparilag – számításokkal",
      "3. Reakciók és redoxi szerep – durranógáztól az üzemanyagcelláig",
      "4. Hidrogénkötés, víz és nehézvíz – összefoglaló számítások"
    ],
    sources: [
      { label: "Hivatalos követelmény – 2.1 Hidrogén", path: "helyi forrás (2.0: nem mellékelt)", covers: "A teljes témakör követelménypontjai, 791–831. sor" },
      { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Előállítás, reakciók, izotópok, víz tulajdonságai" },
      { label: "Hidrogén, nemesgázok – BME, Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Izotópok, vízbontás, reakciók, energiahordozó" },
      { label: "Jegyzetlap – hidrogén", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gyors áttekintés és képletek" },
      { label: "Emelt érettségi kísérletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hidrogénfejlesztés, vízbontás, durranógáz, diffúzió" }
    ]
  },

  sections: [
    {
      id: "hidrogen-l1",
      title: "A hidrogén atomja, izotópjai és a H₂ molekula",
      minutes: 18,
      objectives: [
        "Add meg a hidrogénatom elektronszerkezetét és vezetd le a H₂ molekula kötését.",
        "Különböztesd meg a hidrogén három izotópját és a nehézvizet.",
        "Magyázd meg a hidrogén színét, sűrűségét, oldhatóságát és olvadás–forráspontját szerkezettel."
      ],
      prerequisites: ["atomszerkezet: elektronhéj, alhéj, izotóp", "kémiai kötések: kovalens kötés, molekularács"],
      html: `
        <p>A hidrogén rendszáma 1: a semleges atommagban egy proton van, a héjon pedig egy elektron, azaz az elektronszerkezet <b>1s¹</b>. A héj–alhéj szabályokat és a pályák fogalmát a <a href="#/tananyag/atomszerkezet">Atomszerkezet</a> témakörben rögzítettük, itt csak a következményt használjuk: a hidrogénnek <b>egyetlen vegyértékelektronja</b> van, ezért egy elektron felvételével nemesgázszerkezetet (1s²) ér el, illetve elektronmegosztással egy kovalens kötést alakít ki.</p>

        <h4>A három izotóp</h4>
        <p>Az izotópok azonos rendszámú, de különböző tömegszámú atomok: a protonok száma mindegyiknél 1, csak a neutronok száma változik. (Az izotóp fogalmát lásd: <a href="#/tananyag/atomszerkezet">Atomszerkezet</a>.)</p>
        <table class="mini-table">
          <tr><th>Izotóp</th><th>Jel</th><th>Proton</th><th>Neutron</th><th>Gyakoriság / tulajdonság</th></tr>
          <tr><td>hidrogén (protium)</td><td>¹H vagy H</td><td>1</td><td>0</td><td>kb. 99,98%, stabil</td></tr>
          <tr><td>deutérium</td><td>²H vagy D</td><td>1</td><td>1</td><td>kb. 0,02%, stabil</td></tr>
          <tr><td>trícium</td><td>³H vagy T</td><td>1</td><td>2</td><td>radioaktív, β⁻-bomlással ³He-vé válik, felezési ideje kb. 12,3 év</td></tr>
        </table>
        <div class="formula-block">³H → ³He + e⁻ + ν̄ &nbsp;&nbsp;(β⁻-bomlás, T½ ≈ 12,3 év)</div>
        <p>A kémiai viselkedést az elektronszerkezet szabja meg, ezért a három izotóp reakciói szinte azonosak; a fizikai tulajdonságok viszont eltérnek a tömeg miatt. A <b>nehézvíz</b> (D₂O) moláris tömege 20,03 g/mol (a közönséges vízé 18,02 g/mol), sűrűsége 25 °C-on kb. 1,105 g/cm³, olvadáspontja 3,82 °C, forráspontja 101,4 °C. A tríciumot nyomjelzésre és a fúziós kutatásokban használják; a nehézvizet többek között atomreaktorokban lassítóanyagként alkalmazzák.</p>

        <h4>A H₂ molekula és a halmazszerkezet</h4>
        <p>Két hidrogénatom egy-egy elektronját megosztja: <b>H–H</b>, apoláris kovalens kötéssel. A két atom elektronegativitása azonos, ezért nincs dipólus. A különálló, nem poláris molekulákat a szilárd és folyékony halmazban csak gyenge <b>diszperziós erők</b> tartják össze, tehát a hidrogén <b>molekularácsú</b> anyag. (A rácstípusok áttekintése: <a href="#/tananyag/kemiai-kotesek">Kémiai kötések</a>.)</p>
        <div class="step-list">
          <div>1. Kis molekula, kevés elektron → gyenge polarizálhatóság → gyenge diszperziós kölcsönhatás.</div>
          <div>2. Ezért nagyon alacsony az olvadáspont (−259,2 °C) és a forráspont (−252,9 °C).</div>
          <div>3. A kis molekulatömeg (M = 2,016 g/mol) miatt a gáz sűrűsége 25 °C-on 2,016 / 24,5 ≈ <b>0,082 g/dm³</b>, tehát kb. 14–15-ször könnyebb a levegőnél.</div>
          <div>4. A kis molekulaméret miatt a <b>diffúziósebesség</b> nagy: Graham-törvénye szerint v ∝ 1/√M, így a hidrogén kb. √(29/2) ≈ <b>3,8-ször gyorsabban</b> diffundál, mint a levegő.</div>
        </div>
        <p>A hidrogén <b>színtelen, szag- és íztelen gáz</b>, vízben rendkívül kevéssé oldódik (apoláris molekula, „hasonló a hasonlóban oldódik”), viszont számos fémbe és fém-oxidba bejut. A nagy diffúzióképesség miatt a vékony falú csöveken, gumitömítéseken is kiszivárog, ezért a tartályokat erre alkalmas anyagból kell készíteni.</p>
        <div class="callout"><b>Gyakori hiba:</b> a hidrogénatomot (H) és a hidrogéngázt (H₂) összekeverik. A szobahőmérsékleten megfigyelt gáz <b>H₂ molekulákból</b> áll; az atomi H rendkívül reakcióképes, csak gerjesztett állapotban vagy égési közegben fordul elő tartósan. Az izotópokat sem szabad „külön elemeknek” tekinteni: ugyanahhoz az elemhez, a hidrogénhez tartoznak.</div>
        <div class="callout"><b>Szerkezet → tulajdonság:</b> apoláris kovalens kötés → apoláris molekula → csak diszperziós erő → alacsony forráspont → gáz halmazállapot → kis sűrűség és gyors diffúzió. Ezt a láncot érdemes egyben megtanulni.</div>
      `,
      commonMistakes: [
        { mistake: "A tríciumot stabil izotópnak tartják, vagy azt hiszik, hogy a deutériumnak más a rendszáma.", why: "A rendszám mindhárom izotópnál 1; a trícium radioaktív (β⁻), a deutérium stabil. Csak a neutronok száma változik." },
        { mistake: "A H₂ molekulát polárisnak nevezik, mert a hidrogén „különleges” elem.", why: "A két H atom elektronegativitása megegyezik, ezért a kötés és a molekula apoláris. A hidrogénkötés nem a H₂ molekulák között, hanem H–O/H–N/H–F molekulák között alakul ki." },
        { mistake: "A hidrogén alacsony forráspontját a kis atomsugárral magyarázzák önmagában.", why: "A valódi ok a kis, apoláris molekula gyenge diszperziós kölcsönhatása; a méret csak annyiban számít, hogy kevés az elektron és kicsi a polarizálhatóság." }
      ],
      summary: [
        "A hidrogén atomja 1s¹; három izotópja: ¹H, ²H (D), ³H (T).",
        "A H₂ apoláris kovalens kötésű, molekularácsos, ezért nagyon alacsony forráspontú és könnyű gáz.",
        "A kis molekulatömeg nagy diffúziósebességet és kis sűrűséget eredményez.",
        "A nehézvíz (D₂O) nagyobb tömegű és sűrűbb, olvadás- és forráspontja is eltér a vízétől."
      ],
      selfCheck: [
        "Hány protonja és neutronja van a ³H atomnak?",
        "Miért apoláris a H₂ molekula?",
        "Milyen kölcsönhatás tartja össze a szilárd hidrogént?",
        "Mennyi kb. a hidrogén sűrűsége 25 °C-on, és hányszor könnyebb a levegőnél?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.1 Hidrogén, Anyagszerkezet", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hidrogénatom elektronszerkezete, molekulaszerkezet, rácstípus, izotópok (792–798. sor)" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Izotópok, nehézvíz, fizikai tulajdonságok" },
        { label: "Hidrogén, nemesgázok – BME", path: "helyi forrás (2.0: nem mellékelt)", covers: "Izotópok és a H₂ tulajdonságai" }
      ]
    },

    {
      id: "hidrogen-l2",
      title: "Előállítás: fém + sav, vízbontás, ipari eljárások",
      minutes: 22,
      objectives: [
        "Írd fel és értelmezd a cink + sósav, valamint a vízelektrolízis reakcióját.",
        "Számítsd ki a keletkező hidrogén anyagmennyiségét és térfogatát megadott körülmények között.",
        "Ismerd az ipari hidrogénelőállítás fő útjait és a hozzájuk kapcsolódó környezeti szempontokat."
      ],
      prerequisites: ["hidrogen-l1: H₂ tulajdonságai", "anyagmennyiség: n = m/M", "gázok: Vm = 24,5 dm³/mol 25 °C-on", "kémiai átalakulások: reakcióegyenlet"],
      html: `
        <p>A hidrogént a laborban kis mennyiségben, iparilag hatalmas mennyiségben állítják elő. A közös elv: olyan anyagból kell kivonni, amelyben a hidrogén <b>+1 oxidációs számú</b> (víz, sav), és ezt <b>redukálni</b> kell H₂-re (oxidációs szám 0). A reducens lehet egy fém, az elektromos áram vagy egy szénhidrogén.</p>

        <h4>1. Laboratóriumi előállítás: cink + híg sósav</h4>
        <div class="formula-block">Zn + 2HCl → ZnCl₂ + H₂↑</div>
        <div class="step-list">
          <div>1. A cink a hidrogénnél reakcióképesebb fém, ezért kiváltja a savból a hidrogént (ionos alakban: Zn + 2H⁺ → Zn²⁺ + H₂↑).</div>
          <div>2. <b>Híg</b> sósavat vagy híg kénsavat használunk. Tömény salétromsav nem használható, mert oxidáló hatása miatt nem H₂, hanem nitrogén-oxidok keletkeznek.</div>
          <div>3. A réz, ezüst, arany nem ad hidrogént híg sósavval, mert a hidrogénnél kevésbé reakcióképesek.</div>
          <div>4. A gázt víz fölött gyűjtjük, mert a hidrogén vízben szinte nem oldódik; a berendezésnek szivárgásmentesnek kell lennie.</div>
          <div>5. <span class="badge badge-brand">EMELT</span> A gáz <b>tisztaságát mindig ellenőrizzük</b> meggyújtás előtt: ha levegővel keveredik, durranógáz keletkezik. A kis, halk pukkanás a tiszta gáz jele, az éles durranás veszélyes keveréket jelez.</div>
        </div>

        <h4>2. Víz elektrolízise</h4>
        <div class="formula-block">2H₂O → 2H₂↑ + O₂↑ &nbsp;&nbsp;(egyenáram, elektródok: katód −, anód +)</div>
        <p>A tiszta víz rossz vezető, ezért kevés KOH-t vagy H₂SO₄-ot adunk hozzá. A <b>katódon</b> hidrogén, az <b>anódon</b> oxigén fejlődik. A keletkező gázok térfogataránya <b>2 : 1</b> (H₂ : O₂), ami közvetlenül a reakcióegyenlet együtthatóiból következik (Avogadro törvénye alapján azonos körülmények között a térfogat aránya = az anyagmennyiség aránya). A két gázt nem szabad összekeverni!</p>
        <p><b>Kidolgozott példa – fém + sav:</b> 6,50 g cink reagál feleslegben lévő híg sósavval. Mekkora térfogatú hidrogén keletkezik 25 °C-on és 101 kPa-on?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(Zn) = 6,50 g; M(Zn) = 65,38 g/mol; HCl feleslegben; V<sub>m</sub> = 24,5 dm³/mol (25 °C, 101 kPa).</div>
          <div><b>Összefüggés:</b> n(Zn) = m/M, majd a rendezett egyenletből n(H₂) = n(Zn), végül V(H₂) = n(H₂) · V<sub>m</sub>.</div>
          <div><b>Behelyettesítés:</b> n(Zn) = 6,50 g / 65,38 g/mol = 0,0994 mol; n(H₂) = 0,0994 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> g / (g/mol) = mol; mol · (dm³/mol) = dm³. ✔</div>
          <div><b>Számolás:</b> V(H₂) = 0,0994 mol · 24,5 dm³/mol = 2,4353… dm³ ≈ <b>2,44 dm³</b>.</div>
          <div><b>Értelmezés:</b> kb. 2,4 liter gáz, azaz két nagyobb üveg víz térfogata; a cink lett a korlátozó reagens, a sav feleslegben maradt.</div>
        </div>

        <h4>3. Ipari előállítás</h4>
        <ul>
          <li><b>Gőzreformálás:</b> CH₄ + H₂O → CO + 3H₂ (Ni-katalizátor, magas hőmérséklet), majd a vízgáz-átalakítás: CO + H₂O → CO₂ + H₂. Ez a legelterjedtebb út; a CO₂ keletkezése miatt nem „zöld”.</li>
          <li><b>Vízelektrolízis:</b> ha a villamos energiát megújuló forrásból állítják elő, „zöld hidrogén” keletkezik; jelenleg ez drágább, de növekszik a részesedése.</li>
          <li><b>Melléktermékként</b> a klór–alkáli elektrolízis (2NaCl + 2H₂O → 2NaOH + H₂↑ + Cl₂↑) is ad hidrogént – lásd a <a href="#/tananyag/halogenelemek">Halogénelemek</a> témakört.</li>
        </ul>
        <div class="callout"><b>Gyakori hiba:</b> a vízbontásnál a 2 : 1 arányt gyakran fordítva írják, vagy a katódon és anódon keletkező gázt felcserélik. A katód a negatív elektród: ide vonzódnak a H⁺-ionok, itt keletkezik a <b>H₂</b>; az anódon <b>O₂</b> fejlődik. A H₂ térfogata kétszer akkora.</div>
        <p>A számítások részletes módszere: <a href="#/tananyag/anyagmennyiseg">anyagmennyiség</a>, <a href="#/tananyag/gazok">gázok</a> és <a href="#/tananyag/egyenletekkel">számítások egyenletekkel</a>.</p>
      `,
      commonMistakes: [
        { mistake: "Tömény salétromsavval próbálnak hidrogént fejleszteni cinkből.", why: "A salétromsav oxidálószer, ezért H₂ helyett nitrogén-oxidok keletkeznek; híg HCl vagy híg H₂SO₄ kell." },
        { mistake: "A vízbontásnál az oxigén és a hidrogén térfogatát 1 : 2 helyett 2 : 1-nek írják, vagy felcserélik az elektródokat.", why: "A 2H₂O → 2H₂ + O₂ egyenletből H₂:O₂ = 2:1; a H₂ a katódon (negatív), az O₂ az anódon (pozitív) jelenik meg." },
        { mistake: "A gáztérfogat számításánál elfelejtik megadni a hőmérsékletet, és mindenhol 22,4 dm³/mol-t használnak.", why: "A 22,4 dm³/mol 0 °C-ra (normálállapot) vonatkozik. A feladat 25 °C-ot ad meg, ezért 24,5 dm³/mol-t kell használni." }
      ],
      summary: [
        "Laborban: Zn + 2HCl → ZnCl₂ + H₂↑; a gázt víz fölött gyűjtjük és meggyújtás előtt ellenőrizzük.",
        "Vízbontás: 2H₂O → 2H₂ + O₂, a térfogatarány 2 : 1, H₂ a katódon, O₂ az anódon.",
        "Ipari fő út: CH₄ + H₂O → CO + 3H₂, majd CO + H₂O → CO₂ + H₂.",
        "Számítási rutin: m → n = m/M → mólarány → V = n · Vm."
      ],
      selfCheck: [
        "Miért nem használható tömény salétromsav hidrogénfejlesztésre?",
        "Melyik elektródon keletkezik oxigén a vízbontás során, és mi a gázok térfogataránya?",
        "Hány mol hidrogén keletkezik 0,200 mol cinkből?",
        "Milyen körülmények között nevezhető a hidrogén „zöldnek”?"
      ],
      sources: [
        { label: "Hivatalos követelmény – Előfordulás, előállítás, felhasználás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Cink + sósav, ipari előállítás értelmezése (818–826. sor)" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Laboratóriumi és ipari hidrogénelőállítás" },
        { label: "Jegyzetlap – hidrogén", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakcióegyenletek és gyors áttekintés" },
        { label: "Emelt érettségi kísérletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vízbontás és hidrogénfejlesztés kísérlete" }
      ]
    },

    {
      id: "hidrogen-l3",
      title: "A hidrogén reakciói: durranógáz, halogének, ammónia, fémek",
      minutes: 22,
      objectives: [
        "Írd fel és értelmezd a hidrogén reakcióit O₂-vel, halogénekkel, N₂-vel és fémekkel.",
        "Magyázd meg a durranógáz veszélyét és gyakorlati jelentőségét.",
        "Ismerd az üzemanyagcella alapelvét és a hidrogén energiahordozó szerepét."
      ],
      prerequisites: ["hidrogen-l2: hidrogén előállítása", "kémiai átalakulások: oxidáció, redukció", "egyensúly: Le Chatelier-elv"],
      html: `
        <p>A hidrogén kétféle redoxi szerepet játszhat. Ha <b>+1-ről 0-ra</b> reducedik (pl. fém + sav, fém-oxid + H₂), akkor <b>redukálószer</b>. Ha <b>0-ról +1-re</b> oxidálódik (pl. égés oxigénben, reakció halogénnel), akkor szintén redukálószer – hiszen elektronot ad át. Ritkább esetben, aktív fémekkel (NaH, CaH₂) a hidrogén <b>−1</b> oxidációs számú <b>hidridion</b> formájában lép fel, és ilyenkor oxidálószerként viselkedik. Ezt a három oxidációs számot (−1, 0, +1) érdemes fejben tartani.</p>

        <h4>1. Reakció oxigénnel – durranógáz</h4>
        <div class="formula-block">2H₂ + O₂ → 2H₂O &nbsp;&nbsp;ΔH ≈ −572 kJ (2 mol H₂-re)</div>
        <p>A reakció csak gyújtásra (szikra, láng, katalizátor) indul meg, de akkor rendkívül gyorsan, hőfejlődéssel és hanghatással zajlik. A <b>2 : 1 térfogatarányú</b> H₂–O₂ keveréket <b>durranógáznak</b> nevezzük. Levegővel is robbanó keverék keletkezik, ha a hidrogén térfogataránya kb. 4–75% között van. Ezért kell a hidrogént tartalmazó edényt nyitott láng közelében csak a tisztasági próba után meggyújtani. Gyakorlati jelentősége: oxihidrogén-lánggal (kb. 2800 °C) hegesztenek és vágják a fémeket, de ugyanez a tulajdonság balesetveszélyt jelent.</p>

        <h4>2. Reakció halogénekkel</h4>
        <div class="formula-block">
          H₂ + F₂ → 2HF &nbsp;(sötétben, alacsony hőmérsékleten is robbanásszerű)<br>
          H₂ + Cl₂ → 2HCl &nbsp;(fény hatására láncreakció, robbanhat)<br>
          H₂ + Br₂ → 2HBr &nbsp;(melegítésre)<br>
          H₂ + I₂ ⇌ 2HI &nbsp;(melegítésre, reverzibilis)
        </div>
        <p>A reakcióképesség sorrendje: <b>F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂</b>. Emelt szinten ezt az oxidáló erővel (standardpotenciállal) és a H–X kötés erősségével indokoljuk; a halogének részletes tárgyalása a <a href="#/tananyag/halogenelemek">Halogénelemek</a> témakörben van. A keletkező hidrogén-halogenidek vízben oldva savak: HF gyenge, HCl, HBr és HI erős sav.</p>

        <h4>3. Reakció nitrogénnel – ammóniaszintézis</h4>
        <div class="formula-block">N₂ + 3H₂ ⇌ 2NH₃ &nbsp;&nbsp;ΔH &lt; 0</div>
        <p>A <b>Haber–Bosch-eljárás</b> vas katalizátorral, 400–500 °C-on és 150–250 bar nyomáson működik. A magas nyomás a kisebb térfogatú oldal felé, tehát az ammónia felé tolja az egyensúlyt; az alacsony hőmérséklet is kedvezne, de ott túl lassú a reakció, ezért kompromisszumot kötnek. A katalizátor csak a sebességet növeli, az egyensúlyi hozamot nem változtatja meg (lásd: <a href="#/tananyag/egyensuly">Kémiai egyensúly</a>). Az ammónia a műtrágyák alapanyaga, így a hidrogén közvetve a növénytermesztéshez is kapcsolódik.</p>

        <h4>4. Reakció fémekkel és fém-oxidokkal</h4>
        <div class="formula-block">
          CuO + H₂ → Cu + H₂O &nbsp;(melegítés: fekete → vörös, vízcseppek)<br>
          2Na + H₂ → 2NaH &nbsp;(ionos hidrid, H oxidációs száma −1)<br>
          NaH + H₂O → NaOH + H₂↑
        </div>
        <p>A hidrogén <b>redukálja a nehezebb fémek oxidjait</b>: a fém-oxidból oxigént von el, víz keletkezik. Ipari vasgyártásra nem használják (a CO olcsóbb), de laborban ez a klasszikus redukciós kísérlet. Az aktív fémek (Na, Ca) viszont <b>hidridet</b> képeznek, amely vízzel újra hidrogént fejleszt – ezeket a hidrideket száraz körülmények között kell tárolni.</p>

        <h4>5. Energiahordozó és üzemanyagcella <span class="badge badge-brand">EMELT</span></h4>
        <p>A hidrogén <b>energiahordozó</b>, nem elsődleges energiaforrás: előállításához magának is energiát kell befektetni. Előnye, hogy égésterméke csak víz, így helyben nem keletkezik CO₂, SO₂ vagy korom. Hátránya a kis sűrűség (tárolás: 350–700 bar nyomás vagy folyékony H₂ −253 °C-on), a robbanásveszély és a jelenlegi magas ár.</p>
        <p>Az <b>üzemanyagcella</b> a hidrogén és az oxigén reakcióját <b>elektrokémiailag</b>, nem égéssel hasznosítja, ezért hatékonysága nagyobb (kb. 60–80%) és nincs NOₓ-képződés. PEM-cellában:</p>
        <div class="formula-block">
          anód: &nbsp;&nbsp;2H₂ → 4H⁺ + 4e⁻<br>
          katód: &nbsp;O₂ + 4H⁺ + 4e⁻ → 2H₂O<br>
          összesen: &nbsp;2H₂ + O₂ → 2H₂O + villamos energia
        </div>
        <div class="callout"><b>Környezeti csapda:</b> a „csak vizet kibocsátó” autó nem feltétlenül környezetbarát – a hidrogén szénhidrogénből előállítva CO₂-vel jár. A teljes életciklust kell vizsgálni; a hivatalos követelmény az információk értelmezését kéri, nem a szlogenek elfogadását.</div>
      `,
      commonMistakes: [
        { mistake: "A durranógázt úgy írják le, mint 1 : 1 arányú H₂–O₂ keveréket.", why: "A helyes arány 2 : 1 (H₂:O₂) a 2H₂ + O₂ → 2H₂O egyenletből; levegőben a hidrogén 4–75 térfogat% között robbanó." },
        { mistake: "A CuO + H₂ reakcióban a hidrogént oxidálószernek nevezik.", why: "A hidrogén itt 0-ról +1-re megy át (vízben), tehát redukálószer; a CuO redukálódik Cu-vá." },
        { mistake: "Az üzemanyagcellát hagyományos égésnek tekintik, és azt állítják, hogy a hidrogén elsődleges energiaforrás.", why: "A cella elektrokémiai úton, hő nélkül termel áramot; a hidrogén energiahordozó, előállítása energiát igényel." }
      ],
      summary: [
        "2H₂ + O₂ → 2H₂O: a 2:1 arányú keverék a durranógáz, gyújtásra robban.",
        "Halogénekkel a reakcióképesség F₂ > Cl₂ > Br₂ > I₂ sorrendben csökken.",
        "N₂ + 3H₂ ⇌ 2NH₃: nagy nyomás, vas katalizátor, hőmérsékleti kompromisszum.",
        "CuO + H₂ → Cu + H₂O: a hidrogén redukálószer; NaH-ban viszont −1 az oxidációs száma.",
        "Az üzemanyagcella elektrokémiailag alakítja át a hidrogén energiáját villamos energiává."
      ],
      selfCheck: [
        "Mekkora a durranógáz H₂:O₂ térfogataránya, és miért veszélyes?",
        "Melyik halogénnel reagál a hidrogén a leghevesebben?",
        "Mi a hidrogén oxidációs száma a NaH-ban?",
        "Miért nem tolja el a katalizátor az ammóniaegyensúlyt?"
      ],
      sources: [
        { label: "Hivatalos követelmény – Tulajdonságok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakciók nemfémekkel, fém-oxidokkal, durranógáz, fémekkel, diffúzió (804–816. sor)" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hidrogén reakciói, ammóniaszintézis, hidridek" },
        { label: "Hidrogén, nemesgázok – BME", path: "helyi forrás (2.0: nem mellékelt)", covers: "Durranógáz, energiahordozó, üzemanyagcella" },
        { label: "Emelt érettségi kísérletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Durranógáz és hidrogénes redukció kísérletei" }
      ]
    },

    {
      id: "hidrogen-l4",
      title: "Hidrogénkötés, a víz tulajdonságai és összetett számítások",
      minutes: 20,
      objectives: [
        "Magyázd meg a hidrogénkötés kialakulását és hatását a víz tulajdonságaira.",
        "Hasonlítsd össze a víz, a nehézvíz és a H₂S tulajdonságait szerkezet alapján.",
        "Oldj meg többlépéses sztöchiometriai feladatot vízbontásra és üzemanyagcellára."
      ],
      prerequisites: ["hidrogen-l1: izotópok, H₂", "hidrogen-l2: vízbontás, számítások", "kémiai kötések: hidrogénkötés (lásd #/tananyag/kemiai-kotesek)"],
      html: `
        <p>A hidrogénkötés részletes definíciója és erősségi sorrendje a <a href="#/tananyag/kemiai-kotesek">Kémiai kötések</a> témakörben található; itt azt használjuk fel, hogyan magyarázza a <b>víz rendkívüli tulajdonságait</b>.</p>

        <h4>Miért alakul ki hidrogénkötés a vízben?</h4>
        <div class="step-list">
          <div>1. A vízmolekula hajlított (kötésszög kb. 104,5°), a két O–H kötés erősen poláris, mert az oxigén elektronegativitása nagy (3,4).</div>
          <div>2. A hidrogének részleges pozitív (δ+), az oxigén két nemkötő elektronpárja részleges negatív (δ−) töltést hordoz.</div>
          <div>3. Egy vízmolekula ezért <b>két hidrogént adhat</b> és <b>két nemkötő párjával kétet fogadhat</b>: molekulánként legfeljebb négy hidrogénkötés alakul ki.</div>
          <div>4. Ezek a kötések térhálót alkotnak, amelyet energiába kerül szétbontani.</div>
        </div>
        <table class="mini-table">
          <tr><th>Tulajdonság</th><th>Víz (H₂O)</th><th>Összehasonlítás</th><th>Magyarázat</th></tr>
          <tr><td>forráspont</td><td>100 °C</td><td>H₂S: −60,7 °C</td><td>A H₂S-ben nincs hidrogénkötés, csak gyenge dipólus–dipólus és diszperziós erő</td></tr>
          <tr><td>párolgáshő</td><td>40,7 kJ/mol (100 °C-on)</td><td>sokkal nagyobb a rokon vegyületeknél</td><td>Számos hidrogénkötést kell bontani</td></tr>
          <tr><td>felületi feszültség</td><td>nagy</td><td>a legnagyobb a legtöbb folyadék között</td><td>A felszíni molekulákat belső erők húzzák</td></tr>
          <tr><td>jég sűrűsége</td><td>kb. 0,92 g/cm³</td><td>kisebb, mint a folyékony vízé (1,00 g/cm³)</td><td>A hidrogénkötések nyitott, hexagonális rácsot alkotnak, több üres térrel</td></tr>
          <tr><td>oldóképesség</td><td>kiváló poláris oldószer</td><td>ionokat hidratál</td><td>A dipólus ion–dipól kölcsönhatással szétválasztja az ionokat</td></tr>
        </table>
        <p>A jég alacsonyabb sűrűsége miatt <b>úszik a vízen</b> – ez életbevágó a téli tavak élete szempontjából, mert a jégréteg szigetel. Ugyanez a nyitott szerkezet magyarázza, hogy a víz <b>4 °C-on a legsűrűbb</b>.</p>
        <p><span class="badge badge-brand">EMELT</span> A <b>nehézvízben</b> (D₂O) a D–O kötés kissé erősebb, a molekula nagyobb tömegű, ezért a hidrogénkötések is erősebbek: a D₂O olvadáspontja 3,82 °C, forráspontja 101,4 °C, sűrűsége 1,105 g/cm³ (25 °C). Ez az <b>izotóphatás</b> a reakciósebességekben is megjelenik.</p>

        <h4>Kidolgozott összetett példa – vízbontás és üzemanyagcella</h4>
        <p>18,0 g vizet teljesen elektrolizálunk. A keletkező hidrogént egy üzemanyagcellában oxigénnel reagáltatjuk. Mennyi H₂ és O₂ keletkezik 25 °C-on, és hány mol víz jön létre újra a cellában?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(H₂O) = 18,0 g; M(H₂O) = 18,02 g/mol; V<sub>m</sub> = 24,5 dm³/mol (25 °C, 101 kPa).</div>
          <div><b>Összefüggések:</b> n = m/M; 2H₂O → 2H₂ + O₂; 2H₂ + O₂ → 2H₂O; V = n · V<sub>m</sub>.</div>
          <div><b>Rendezés:</b> a vízbontásban n(H₂) = n(H₂O), n(O₂) = n(H₂O)/2. A cellában a keletkező H₂ teljes egésze visszaalakul vízzé, tehát n(víz) = n(H₂).</div>
          <div><b>Behelyettesítés:</b> n(H₂O) = 18,0 / 18,02 = 0,999 mol ≈ 1,00 mol → n(H₂) = 1,00 mol, n(O₂) = 0,500 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> g/(g/mol) = mol; mol · dm³/mol = dm³. ✔</div>
          <div><b>Térfogatok:</b> V(H₂) = 1,00 · 24,5 = <b>24,5 dm³</b>; V(O₂) = 0,500 · 24,5 = <b>12,3 dm³</b>.</div>
          <div><b>Kerekítés és értelmezés:</b> három értékes jegyre kerekítve; a cellában újra 1,00 mol (18,0 g) víz keletkezik. A két gáz térfogataránya 2:1, ahogyan a durranógáz keverékéhez is kell.</div>
        </div>
        <div class="callout"><b>Vizsgacsapda:</b> a vízbontás és az égés egyenlete <i>ugyanazt</i> az anyagmennyiség-arányt adja, csak ellenkező irányban. Ha a feladat „feleslegben lévő oxigénről” beszél, akkor nem a teljes H₂ reagálhat – mindig nézd meg, melyik a korlátozó reagens.</div>
      `,
      commonMistakes: [
        { mistake: "A hidrogénkötést a H₂ molekulák közötti kölcsönhatásnak tartják.", why: "Hidrogénkötés akkor jön létre, ha H erősen elektronegatív atomhoz (N, O, F) kapcsolódik; a H₂-ben nincs ilyen atom." },
        { mistake: "A jég sűrűségét azzal magyarázzák, hogy „a hideg anyagok összehúzódnak”.", why: "A víz kivétel: a hidrogénkötések nyitott rácsa miatt a jég térfogata nagyobb, sűrűsége kisebb, ezért úszik." },
        { mistake: "A vízbontás 1,00 mol vizéből 2,00 mol hidrogént számolnak.", why: "A 2H₂O → 2H₂ + O₂ egyenletben a víz és a hidrogén együtthatója egyaránt 2, tehát az arány 1:1; a 2 csak az oxigénre vonatkozó fele." }
      ],
      summary: [
        "A vízben molekulánként legfeljebb 4 hidrogénkötés alakul ki, mert 2 H donor és 2 nemkötő pár acceptor van.",
        "A hidrogénkötés magyarázza a magas forráspontot, párolgáshőt, felületi feszültséget és a jég kisebb sűrűségét.",
        "A nehézvíz (D₂O) sűrűbb, magasabb az olvadás- és forráspontja (izotóphatás).",
        "1,00 mol vízbontásból 1,00 mol H₂ (24,5 dm³) és 0,500 mol O₂ (12,3 dm³) keletkezik 25 °C-on."
      ],
      selfCheck: [
        "Hány hidrogénkötést adhat le és fogadhat el egy vízmolekula?",
        "Miért magasabb a víz forráspontja a H₂S-énél?",
        "Miért úszik a jég a vízen?",
        "Mennyi H₂ keletkezik 1,00 mol víz elektrolízisekor?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.1 Hidrogén, Tulajdonságok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hidrogénkötés és a víz tulajdonságai, sztöchiometria (805–811. sor)" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Víz és nehézvíz tulajdonságai, hidrogénkötés" },
        { label: "Jegyzetlap – hidrogén", path: "helyi forrás (2.0: nem mellékelt)", covers: "Összefoglaló számítások" }
      ]
    }
  ],

  examTips: [
    "Szerkezetkérdésnél mindig a láncot mondd végig: 1s¹ → H–H apoláris kötés → molekularács → gyenge diszperzió → alacsony forráspont → kis sűrűség, gyors diffúzió.",
    "A gáztérfogat számításánál először írd oda a hőmérsékletet: 25 °C → 24,5 dm³/mol, 0 °C → 22,4 dm³/mol.",
    "A vízbontásnál a H₂:O₂ térfogatarány 2:1; a H₂ a katódon (negatív), az O₂ az anódon (pozitív) fejlődik.",
    "Minden hidrogénes égés vagy fém+sav kísérletnél említsd a durranógáz-veszélyt és a tisztasági próbát.",
    "A durranógáz aránya 2:1 (H₂:O₂), de levegőben 4–75 térfogat% H₂ között robbanó a keverék.",
    "A hidrogén oxidációs száma háromféle lehet: −1 (hidridek), 0 (H₂), +1 (víz, savak, hidrogén-halogenidek).",
    "A hidrogénkötéshez nem elég a H atom: a másik félnek N, O vagy F nemkötő elektronpárja kell (lásd még: Kémiai kötések).",
    "Az „energiahordozó” és az „energiaforrás” nem ugyanaz – a hidrogént elő kell állítani, ezért a teljes életciklus számít."
  ],

  keyTerms: [
    { term: "protium (¹H)", def: "A hidrogén leggyakoribb izotópja, 1 protonnal és 0 neutronnal, stabil." },
    { term: "deutérium (²H, D)", def: "A hidrogén stabil izotópja 1 protonnal és 1 neutronnal; D₂O a nehézvíz." },
    { term: "trícium (³H, T)", def: "A hidrogén radioaktív izotópja 2 neutronnal; β⁻-bomlással hélium-3vá válik, felezési ideje kb. 12,3 év." },
    { term: "nehézvíz (D₂O)", def: "Deutériumból és oxigénből álló víz; M = 20,03 g/mol, sűrűsége kb. 1,105 g/cm³, magasabb olvadás- és forráspontú, mint a H₂O." },
    { term: "durranógáz", def: "2:1 térfogatarányú hidrogén–oxigén keverék, amely gyújtásra robbanásszerűen vízzé egyesül." },
    { term: "vízelektrolízis", def: "A víz egyenárammal történő bontása: 2H₂O → 2H₂ + O₂; katódon H₂, anódon O₂ fejlődik, térfogatarány 2:1." },
    { term: "hidridion (H⁻)", def: "A hidrogén −1 oxidációs számú formája, amely aktív fémekkel ionos hidrideket (pl. NaH) alkot." },
    { term: "Graham-törvénye", def: "A gázok diffúziósebessége fordítva arányos a moláris tömeg gyökével: v ∝ 1/√M." },
    { term: "hidrogénkötés", def: "Erős másodrendű kölcsönhatás N–H, O–H vagy F–H kötés és egy másik molekula nemkötő elektronpárja között." },
    { term: "izotóphatás", def: "Az izotópok tömegkülönbségéből fakadó eltérés a fizikai tulajdonságokban és a reakciósebességben." },
    { term: "üzemanyagcella", def: "Olyan berendezés, amely a hidrogén és az oxigén redoxireakciójából közvetlenül villamos energiát állít elő." },
    { term: "energiahordozó", def: "Olyan anyag, amely máshol termelt energiát tárol és ad át; a hidrogén ilyen, nem elsődleges energiaforrás." },
    { term: "gőzreformálás", def: "CH₄ + H₂O → CO + 3H₂ reakció Ni-katalizátorral; az ipari hidrogén fő forrása, CO₂-kibocsátással jár." },
    { term: "tisztasági próba", def: "A hidrogén meggyújtás előtti ellenőrzése: halk pukkanás = tiszta gáz, éles durranás = levegővel kevert, robbanó gáz." }
  ],

  flashcards: [
    { id: "hi-01", q: "Mi a hidrogénatom elektronszerkezete, és hány vegyértékelektronja van?", a: "1s¹; egy vegyértékelektronja van." },
    { id: "hi-02", q: "Sorold fel a hidrogén három izotópját a neutronok számával!", a: "¹H: 0 neutron; ²H (D): 1 neutron; ³H (T): 2 neutron." },
    { id: "hi-03", q: "Mi a trícium bomlása és felezési ideje?", a: "β⁻-bomlással ³He-vé válik; felezési ideje kb. 12,3 év." },
    { id: "hi-04", q: "Miért molekularácsos a szilárd hidrogén?", a: "Különálló, apoláris H₂ molekulákból áll, amelyeket csak gyenge diszperziós erők tartanak össze." },
    { id: "hi-05", q: "Mennyi a hidrogén forráspontja, és mit jelent ez a halmazállapotra?", a: "Kb. −252,9 °C; ezért szobahőmérsékleten gáz." },
    { id: "hi-06", q: "Hányszor könnyebb a hidrogén a levegőnél?", a: "Kb. 14–15-ször; M(H₂) = 2,016 g/mol, a levegő átlagos moláris tömege kb. 29 g/mol." },
    { id: "hi-07", q: "Mi a laboratóriumi hidrogénfejlesztés egyenlete?", a: "Zn + 2HCl → ZnCl₂ + H₂↑ (híg sósavval)." },
    { id: "hi-08", q: "Miért nem használható tömény salétromsav hidrogénfejlesztésre?", a: "Oxidáló hatása miatt H₂ helyett nitrogén-oxidok keletkeznek." },
    { id: "hi-09", q: "Mi a vízelektrolízis egyenlete és a gázok aránya?", a: "2H₂O → 2H₂ + O₂; H₂:O₂ = 2:1; H₂ a katódon, O₂ az anódon." },
    { id: "hi-10", q: "Mi a durranógáz, és miért veszélyes?", a: "2:1 arányú H₂–O₂ keverék, amely gyújtásra robban; ezért kell a hidrogént tisztasági próbának alávetni." },
    { id: "hi-11", q: "Hogyan reagál a hidrogén a klórral és a fluorral?", a: "H₂ + Cl₂ → 2HCl (fényre), H₂ + F₂ → 2HF (sötétben is robbanásszerűen)." },
    { id: "hi-12", q: "Mi a Haber–Bosch-folyamat egyenlete és két feltétele?", a: "N₂ + 3H₂ ⇌ 2NH₃; magas nyomás (150–250 bar) és vas katalizátor, 400–500 °C." },
    { id: "hi-13", q: "Mi történik a CuO + H₂ reakcióban?", a: "CuO + H₂ → Cu + H₂O; a hidrogén redukálószer, fekete oxidból vörös réz lesz." },
    { id: "hi-14", q: "Mi a hidrogén oxidációs száma a NaH-ban?", a: "−1; az ionos hidridekben hidridion (H⁻) van." },
    { id: "hi-15", q: "Miért magas a víz forráspontja a H₂S-énél?", a: "A vízmolekulák között hidrogénkötések alakulnak ki, a H₂S-ben csak gyengébb kölcsönhatások vannak." },
    { id: "hi-16", q: "Miért úszik a jég a vízen?", a: "A hidrogénkötések nyitott hexagonális rácsot alkotnak, ezért a jég sűrűsége (kb. 0,92 g/cm³) kisebb a vízénél." },
    { id: "hi-17", q: "Mik a nehézvíz adatai a közönséges vízhez képest?", a: "M = 20,03 g/mol, ρ ≈ 1,105 g/cm³, olvadáspont 3,82 °C, forráspont 101,4 °C." },
    { id: "hi-18", q: "Mi az üzemanyagcella előnye az égéssel szemben?", a: "Elektrokémiai úton, nagyobb hatékonysággal (kb. 60–80%) termel áramot, kevesebb a hő- és NOₓ-veszteség." },
    { id: "hi-19", q: "Mi a Graham-törvény?", a: "A diffúziósebesség fordítva arányos a moláris tömeg gyökével: v ∝ 1/√M; a H₂ kb. 3,8-ször gyorsabb a levegőnél." },
    { id: "hi-20", q: "Miért nem elsődleges energiaforrás a hidrogén?", a: "Előállítása energiát igényel; energiahordozó, és csak akkor „zöld”, ha a forrás megújuló." }
  ],

  experiments: [
    {
      id: "hi-exp1",
      title: "Hidrogénfejlesztés cinkből és sósavból – tisztasági próba",
      goal: "Hidrogén előállítása és annak igazolása, hogy a levegővel kevert gáz robbanó, a tiszta gáz viszont nyugodtan ég.",
      tools: "Kémcső vagy gázfejlesztő palack cinkkel, híg sósav, dugólyukú cső, vízfürdő a gyűjtéshez, öngyújtó, védőszemüveg, védőkesztyű.",
      steps: [
        "A cinket kémcsőbe tesszük, és híg sósavat adunk hozzá: Zn + 2HCl → ZnCl₂ + H₂↑.",
        "A keletkező gázt rövid ideig vesztegetjük, hogy a levegőt kiszorítsuk a berendezésből.",
        "Egy kis gázt kémcsőbe gyűjtünk, távol tartjuk a lángtól, majd a szájánál meggyújtjuk: halk pukkanás = tiszta hidrogén.",
        "Ha éles durranást hallunk, a gyűjtést addig folytatjuk, amíg a próba halk nem lesz; csak utána gyújtjuk meg a kiáramló gázt."
      ],
      observation: "A cink felületén buborékok jelennek meg, a cink fogy. A tiszta hidrogén lángja halvány kékes, szinte láthatatlan; levegővel keverve éles durranás hallatszik.",
      explanation: "A cink a hidrogénnél reakcióképesebb, ezért redukálja a H⁺-ionokat: Zn + 2H⁺ → Zn²⁺ + H₂. A hidrogén–levegő keverék gyújtásra gyors láncreakcióval ég, ezért durran; a tiszta hidrogén csak a lángnál, fokozatosan ég.",
      equation: "Zn + 2HCl → ZnCl₂ + H₂↑; 2H₂ + O₂ → 2H₂O",
      variables: "Független: a gáz összetétele (levegővel kevert vs. tiszta H₂); függő: a meggyújtás hangja és lángja.",
      control: "Kontroll: azonos mennyiségű hidrogén meggyújtása a levegőt még ki nem szorított, illetve a kiszorított rendszerben.",
      level: "labor",
      reqLink: "2.1 Hidrogén – Előfordulás, előállítás, felhasználás; durranógáz-reakció végrehajtása",
      safety: "Csak tanár felügyeletével, kis mennyiségben, jól szellőztetett laborban. A sósav maró hatású, a hidrogén robbanó keveréket alkot levegővel: nyílt láng csak a tisztasági próba után! A kémcső száját soha ne fordítsuk magunk vagy mások felé.",
      video: { search: "hidrogén előállítás cink sósav durranógáz tisztasági próba kísérlet" }
    },
    {
      id: "hi-exp2",
      title: "Mázatlan agyaghenger – a hidrogén gyors diffúziója",
      goal: "A hidrogén nagy diffúziósebességének bizonyítása Graham-törvényével.",
      tools: "Mázatlan porózus agyaghenger, dugóval és vékony üvegcsővel, vízzel telt edény, hidrogénforrás (kis mennyiségben) vagy hélium, védőszemüveg.",
      steps: [
        "Az agyaghengert hidrogénnel töltjük ki, majd a csövet vízbe merítjük és a dugót rögzítjük.",
        "Figyeljük a csőben lévő víz szintjét néhány percig.",
        "A kísérletet megismételjük levegővel, majd (opcionálisan) szén-dioxiddal töltött hengerrel.",
        "Összehasonlítjuk a vízoszlop mozgásának irányát és mértékét."
      ],
      observation: "Hidrogén esetén a víz felszáll a csőben: a H₂ gyorsabban távozik a pórusokon, mint ahogy a levegő bejut, ezért a belső nyomás csökken. CO₂ esetén a víz leszáll, illetve buborékok távoznak, mert a levegő gyorsabban jut be, mint a nehezebb CO₂ ki.",
      explanation: "A diffúziósebesség fordítva arányos a moláris tömeg gyökével (v ∝ 1/√M). M(H₂) = 2,016 g/mol, a levegőé kb. 29 g/mol, ezért a hidrogén kb. √(29/2) ≈ 3,8-ször gyorsabban mozog.",
      equation: "v(H₂)/v(levegő) = √(M(levegő)/M(H₂)) ≈ √(29/2,016) ≈ 3,8",
      variables: "Független: a hengerben lévő gáz fajtája; függő: a vízszint változása a csőben.",
      control: "Kontroll: levegővel töltött henger, ahol a belső és külső gáz azonos, ezért nincs nyomáskülönbség.",
      level: "labor",
      reqLink: "2.1 Hidrogén – Tulajdonságok: hidrogéngáz nagy diffúziósebessége, mázatlan agyaghengeres kísérlet (813–815. sor)",
      safety: "Kis mennyiségű hidrogén, nyílt láng nélkül, tanár felügyeletével. A porózus edény törékeny; a vizet óvatosan öntsük, ne áztassuk el az elektromos eszközöket.",
      video: { search: "hidrogén diffúzió mázatlan agyaghenger kísérlet" }
    },
    {
      id: "hi-exp3",
      title: "Víz elektrolízise – térfogatarány mérése",
      goal: "A vízbontás során keletkező hidrogén és oxigén térfogatarányának (2:1) mérése és az elektródok azonosítása.",
      tools: "Hofmann-féle vízbontó készülék vagy két kémcsővel szerelt elektrolízis-celló, egyenáramú forrás (alacsony feszültség), platin vagy grafit elektródok, KOH-oldat (vezetőképesség növelésére), védőszemüveg.",
      steps: [
        "A készüléket KOH-oldattal töltjük fel úgy, hogy mindkét gyűjtőcső tele legyen.",
        "Egyenáramot kapcsolunk; azonosítjuk a katódot (−) és az anódot (+).",
        "A gyűjtött gázok térfogatát néhány perc után leolvassuk és rögzítjük.",
        "A kisebb térfogatú gázt (O₂) izzó parázzsal, a nagyobbat (H₂) rövid lánggal azonosítjuk, külön kémcsőben."
      ],
      observation: "A katódon kb. kétszer akkora térfogatú gáz gyűlik össze, mint az anódon. A hidrogén halk pukkanással ég, az oxigén fenntartja az izzó parázs égését.",
      explanation: "A 2H₂O → 2H₂ + O₂ egyenlet szerint 2 mol hidrogénre 1 mol oxigén jut; azonos körülmények között ez 2:1 térfogatarányt jelent. A katódon a H⁺-ionok redukálódnak, az anódon az O²⁻-ionok oxidálódnak.",
      equation: "2H₂O → 2H₂↑ + O₂↑",
      variables: "Független: az alkalmazott feszültség és idő; függő: a két gáz térfogata és aránya.",
      control: "Kontroll: a két gyűjtőcső azonos keresztmetszete és nyomása, valamint azonos hőmérséklet.",
      level: "bemutato",
      reqLink: "2.1 Hidrogén – Előállítás: víz elektrolízise, durranógáz",
      safety: "BEMUTATÓ – OTTHON NEM VÉGEZHETŐ! Csak tanár által összeszerelt készülékkel, alacsony feszültséggel. A KOH erősen maró, a H₂ és O₂ keveréke robbanó: a gázokat külön kémcsőben vizsgáljuk, és soha ne keverjük össze őket. Otthoni kivitelezése tilos.",
      video: { search: "vízbontás elektrolízis 2:1 térfogatarány kísérlet" }
    }
  ],

  practice: [
    {
      id: "hi-p1", type: "mcq",
      q: "Hány neutronja van a trícium (³H) atommagjának?",
      options: ["0", "1", "2", "3"],
      correct: 2,
      explain: "A trícium tömegszáma 3, rendszáma 1, tehát N = A − Z = 3 − 1 = 2 neutron.",
      retry: "Használd az N = A − Z összefüggést, és fontos: a hidrogén rendszáma minden izotópnál 1."
    },
    {
      id: "hi-p2", type: "mcq",
      q: "Melyik reakció alkalmas hidrogén laboratóriumi előállítására?",
      options: ["Cu + 2HCl → CuCl₂ + H₂", "Zn + 2HCl → ZnCl₂ + H₂", "C + H₂O → CO + H₂ szobahőmérsékleten", "2H₂O + Na → 2NaOH + H₂"],
      correct: 1,
      explain: "A cink a hidrogénnél reakcióképesebb, ezért híg sósavból hidrogént vált ki. A réz nem reagál híg HCl-lel, a szén–víz reakció magas hőmérsékletet igényel, a nátrium pedig vízzel reagál (nem a labori módszer).",
      retry: "A fémnek a reakcióképességi sorban a hidrogén előtt kell állnia, és híg, nem oxidáló sav kell."
    },
    {
      id: "hi-p3", type: "mcq",
      q: "Mi a hidrogén és az oxigén térfogataránya a víz elektrolízisekor?",
      options: ["1 : 1", "1 : 2", "2 : 1", "3 : 1"],
      correct: 2,
      explain: "A 2H₂O → 2H₂ + O₂ egyenletből n(H₂):n(O₂) = 2:1, és azonos körülmények között a térfogatarány is 2:1.",
      retry: "Nézd a reakcióegyenlet bal és jobb oldali együtthatóit: 2 molekula vízből 2 molekula H₂ és 1 molekula O₂ lesz."
    },
    {
      id: "hi-p4", type: "mcq",
      q: "Melyik molekula között NEM alakulhat ki hidrogénkötés?",
      options: ["H₂O és H₂O", "NH₃ és H₂O", "HF és HF", "H₂ és H₂"],
      correct: 3,
      explain: "Hidrogénkötéshez a hidrogénnek N-hez, O-hoz vagy F-hez kell kapcsolódnia, és a másik molekulának nemkötő elektronpárja kell. A H₂ apoláris, egyik feltétel sem teljesül.",
      retry: "Keresd az N–H, O–H vagy F–H kötést és a nemkötő elektronpárt!"
    },
    {
      id: "hi-p5", type: "numeric",
      q: "13,1 g cink felesleges híg sósavval reagál. Mekkora térfogatú hidrogén keletkezik 25 °C-on, 101 kPa-on? (M(Zn) = 65,4 g/mol; Vm = 24,5 dm³/mol)",
      answer: 4.91,
      unit: "dm³",
      tolerance: 0.05,
      steps: [
        "Adatok: m(Zn) = 13,1 g, M(Zn) = 65,4 g/mol, HCl feleslegben, Vm = 24,5 dm³/mol.",
        "Összefüggés: Zn + 2HCl → ZnCl₂ + H₂, tehát n(H₂) = n(Zn); V = n · Vm.",
        "Rendezés és behelyettesítés: n(Zn) = 13,1 / 65,4 = 0,200 mol; n(H₂) = 0,200 mol.",
        "Mértékegység: g/(g/mol) = mol; mol · dm³/mol = dm³.",
        "V(H₂) = 0,200 · 24,5 = 4,90 dm³; kerekítve 4,91 dm³ (a pontos M-tel 4,91).",
        "Értelmezés: a cink a korlátozó reagens, a sav feleslegben marad."
      ],
      explain: "A mólarány 1:1, tehát a cink anyagmennyisége közvetlenül adja a hidrogénét; a térfogathoz a 25 °C-ra vonatkozó 24,5 dm³/mol-t használjuk.",
      retry: "Először számold ki n(Zn)-et, majd szorozz 24,5-tel – ne 22,4-gyel!"
    },
    {
      id: "hi-p6", type: "numeric",
      q: "9,00 g vizet teljesen elektrolizálunk 25 °C-on. Mekkora térfogatú oxigén keletkezik? (M(H₂O) = 18,0 g/mol; Vm = 24,5 dm³/mol)",
      answer: 6.13,
      unit: "dm³",
      tolerance: 0.05,
      steps: [
        "Adatok: m(H₂O) = 9,00 g, M(H₂O) = 18,0 g/mol, Vm = 24,5 dm³/mol.",
        "Összefüggés: 2H₂O → 2H₂ + O₂, tehát n(O₂) = n(H₂O)/2.",
        "Behelyettesítés: n(H₂O) = 9,00 / 18,0 = 0,500 mol; n(O₂) = 0,250 mol.",
        "Mértékegység-ellenőrzés: mol · dm³/mol = dm³.",
        "V(O₂) = 0,250 · 24,5 = 6,125 dm³ ≈ 6,13 dm³.",
        "Értelmezés: a hidrogén térfogata ekétszerese, 12,3 dm³ lenne."
      ],
      explain: "A víz és az oxigén mólaránya 2:1, ezért a víz anyagmennyiségét felezni kell, mielőtt a moláris térfogattal szorzunk.",
      retry: "Figyelj rá, hogy az oxigén együtthatója 1, a vízé 2 – az oxigén fele annyi mol, mint a víz."
    },
    {
      id: "hi-p7", type: "numeric",
      q: "Mekkora a hidrogéngáz sűrűsége 25 °C-on, 101 kPa-on? (M(H₂) = 2,02 g/mol; Vm = 24,5 dm³/mol)",
      answer: 0.0824,
      unit: "g/dm³",
      tolerance: 0.001,
      steps: [
        "Adatok: M(H₂) = 2,02 g/mol, Vm = 24,5 dm³/mol.",
        "Összefüggés: ρ = m/V = M/Vm, mert 1 mol gáz tömege M, térfogata Vm.",
        "Behelyettesítés: ρ = 2,02 g/mol / 24,5 dm³/mol.",
        "Mértékegység: (g/mol)/(dm³/mol) = g/dm³.",
        "Számolás: 2,02/24,5 = 0,08245 g/dm³ ≈ 0,0824 g/dm³.",
        "Értelmezés: a levegő sűrűsége kb. 1,18 g/dm³, tehát a hidrogén kb. 14–15-ször könnyebb."
      ],
      explain: "A gáz sűrűségét a moláris tömeg és a moláris térfogat hányadosa adja; ez magyarázza a hidrogén felszállását.",
      retry: "Használd a ρ = M/Vm összefüggést, és 25 °C-hoz 24,5 dm³/mol-t végy alapul."
    },
    {
      id: "hi-p8", type: "text",
      q: "Kísérletértelmezés: egy kémcsőben cink és híg sósav reagál. A diák a gázt rögtön meggyújtja, és éles durranást hall. Magyarázd meg a tapasztalatot és írd le, hogyan kell helyesen eljárni!",
      answer: "A keletkező hidrogén még összekeveredett a kémcsőben lévő levegővel, tehát durranógáz keletkezett: 2H₂ + O₂ → 2H₂O. Gyújtásra a reakció gyorsan, hő- és hangfejlődéssel zajlik. A gázt először néhány percig vesztegetni kell, hogy a levegőt kiszorítsa, majd kis adagban tisztasági próbát kell végezni: halk pukkanás esetén tiszta a hidrogén, és csak ekkor szabad a kiáramló gázt meggyújtani.",
      keywords: ["levegővel keveredett", "durranógáz", "2H₂ + O₂", "kiszorítás", "tisztasági próba"],
      accept: ["A kémcsőben levegő maradt, ezért robbanó keverék keletkezett.", "Előbb el kell engedni a gázt, és csak utána meggyújtani."],
      explain: "A hidrogén levegőben 4–75 térfogat% között robbanó keveréket ad; a durranás ennek jele, nem a reakció hiányának.",
      retry: "Gondolj arra, mi volt a kémcsőben a reakció megkezdése előtt, és mit jelent a halk pukkanás."
    },
    {
      id: "hi-p9", type: "text",
      q: "Magyarázd meg szerkezet alapján, miért magasabb a víz (100 °C) és a nehézvíz (101,4 °C) forráspontja a H₂S (−60,7 °C) forráspontjánál!",
      answer: "A vízben és a nehézvízben az O–H, illetve O–D kötések erősen polárisak, ezért a molekulák között hidrogénkötések alakulnak ki; ezek bontása sok energiát igényel. A H₂S-ben a kén elektronegativitása jóval kisebb, és nincs megfelelő nemkötő elektronpár-kölcsönhatás, ezért csak gyenge dipólus–dipólus és diszperziós erők hatnak. A nehézvízben a nagyobb tömeg és az erősebb izotópos kötés miatt a hidrogénkötések is erősebbek, ezért a forráspont még kissé magasabb.",
      keywords: ["hidrogénkötés", "O–H", "poláris", "H₂S gyenge kölcsönhatás", "izotóphatás"],
      accept: ["A víz molekulái hidrogénkötést alkotnak, a H₂S nem.", "Az oxigén elektronegatívabb, mint a kén."],
      explain: "A különbség oka nem a molekulatömeg (a H₂S nehezebb!), hanem a másodrendű kölcsönhatások erőssége.",
      retry: "Ne a molekulatömegből indulj ki: a H₂S nehezebb mégis alacsonyabb a forráspontja. A kölcsönhatás típusa a döntő."
    },
    {
      id: "hi-p10", type: "text",
      qHtml: "<table class='mini-table'><tr><th>Adat</th><th>Érték</th></tr><tr><td>Víz tömege a vízbontáshoz</td><td>18,0 g</td></tr><tr><td>Hőmérséklet, nyomás</td><td>25 °C, 101 kPa (Vm = 24,5 dm³/mol)</td></tr><tr><td>M(H₂O)</td><td>18,0 g/mol</td></tr></table>",
      q: "Összetett feladat: Egy laborban 18,0 g vizet elektrolizálunk, majd a keletkező hidrogént üzemanyagcellában hasznosítjuk. Számold ki a keletkező H₂ és O₂ térfogatát, írd fel a cella összesített egyenletét, és magyarázd meg, miért nem nevezhető a hidrogén önmagában elsődleges energiaforrásnak!",
      answer: "n(H₂O) = 18,0/18,0 = 1,00 mol. A 2H₂O → 2H₂ + O₂ egyenletből n(H₂) = 1,00 mol, n(O₂) = 0,500 mol, tehát V(H₂) = 1,00 · 24,5 = 24,5 dm³ és V(O₂) = 0,500 · 24,5 = 12,3 dm³. A cella összesen 2H₂ + O₂ → 2H₂O + villamos energia reakcióját valósítja meg (anód: 2H₂ → 4H⁺ + 4e⁻; katód: O₂ + 4H⁺ + 4e⁻ → 2H₂O). A hidrogén energiahordozó: előállításához (vízbontáshoz vagy gőzreformáláshoz) magának is energiát kell befektetni, ezért csak akkor környezetbarát, ha ezt az energiát megújuló forrásból nyerjük.",
      keywords: ["24,5 dm³", "12,3 dm³", "2H₂ + O₂ → 2H₂O", "energiahordozó", "előállítás energiába kerül"],
      accept: ["A H₂ térfogata 24,5 dm³, az O₂-é 12,3 dm³.", "A hidrogént elő kell állítani, tehát nem primer energiaforrás."],
      explain: "A feladat három réteget kapcsol össze: sztöchiometria (n), gáztérfogat (Vm) és az energiahordozó fogalma. Az anód–katód egyenletek összeadásakor a protonok és elektronok kiesnek.",
      retry: "Lépésről lépésre: m → n(H₂O) → n(H₂), n(O₂) → V = n·24,5 → cellaegyenlet → fogalmi következtetés."
    }
  ],

  pretest: [
    {
      id: "hi-pre1", type: "mcq",
      q: "Melyik izotóp radioaktív a hidrogén közül?",
      options: ["¹H", "²H", "³H", "egyik sem"],
      correct: 2,
      explain: "A trícium (³H) radioaktív, β⁻-bomlással ³He-vé válik; a protium és a deutérium stabil.",
      retry: "A 2 neutronnal rendelkező izotóp instabil."
    },
    {
      id: "hi-pre2", type: "mcq",
      q: "Milyen halmazállapotú és színű a hidrogén szobahőmérsékleten?",
      options: ["kékes folyadék", "színtelen gáz", "ezüstös fém", "fehér szilárd anyag"],
      correct: 1,
      explain: "A H₂ színtelen, szag- és íztelen gáz; molekularácsa miatt nagyon alacsony a forráspontja (−252,9 °C).",
      retry: "Gondolj a nagyon alacsony forráspontra!"
    },
    {
      id: "hi-pre3", type: "numeric",
      q: "Hány mol hidrogén keletkezik 0,300 mol cinkből a Zn + 2HCl → ZnCl₂ + H₂ reakcióban?",
      answer: 0.3,
      unit: "mol",
      tolerance: 0.001,
      steps: ["A rendezett egyenletben Zn:H₂ = 1:1.", "n(H₂) = n(Zn) = 0,300 mol."],
      explain: "A mólarány 1:1, ezért nem kell arányosítani.",
      retry: "Nézd meg az együtthatókat: mindkettő 1."
    },
    {
      id: "hi-pre4", type: "mcq",
      q: "Mi jellemző a hidrogénre a levegőhöz képest?",
      options: ["nehezebb, lassan diffundál", "könnyebb, gyorsan diffundál", "ugyanakkora a sűrűsége", "oldódik vízben, ezért nem lehet gyűjteni"],
      correct: 1,
      explain: "M(H₂) = 2,016 g/mol, a levegőé kb. 29 g/mol, ezért a hidrogén kb. 14–15-ször könnyebb és kb. 3,8-ször gyorsabban diffundál.",
      retry: "Használd a ρ = M/Vm és a v ∝ 1/√M összefüggéseket."
    },
    {
      id: "hi-pre5", type: "text",
      q: "Miért kell a hidrogént meggyújtás előtt „kipróbálni”?",
      answer: "Mert a levegővel kevert hidrogén durranógáz, amely gyújtásra robban. A kis próba halk pukkanása jelzi, hogy a gáz tiszta; az éles durranás veszélyes keveréket jelez.",
      keywords: ["durranógáz", "levegő", "robban", "tisztasági próba"],
      accept: ["A hidrogén-levegő keverék robbanó.", "A próba a gáz tisztaságát ellenőrzi."],
      explain: "A robbanás elkerülése miatt a levegőt ki kell szorítani a berendezésből.",
      retry: "Melyik gázzal keveredhet össze a hidrogén a kémcsőben?"
    }
  ],

  recall: [
    { id: "hi-r1", lessonId: "hidrogen-l1", q: "Mennyi neutronja van a deutériumnak?", a: "1", accept: ["1", "egy", "egy neutron"] },
    { id: "hi-r2", lessonId: "hidrogen-l1", q: "Mi a hidrogén molekulája és milyen a kötése?", a: "H₂, apoláris kovalens kötés", accept: ["H2", "H₂", "apoláris kovalens", "H–H"] },
    { id: "hi-r3", lessonId: "hidrogen-l2", q: "Írd fel a cink és a híg sósav reakcióját!", a: "Zn + 2HCl → ZnCl₂ + H₂", accept: ["Zn + 2HCl = ZnCl2 + H2", "Zn + 2HCl → ZnCl₂ + H₂↑"] },
    { id: "hi-r4", lessonId: "hidrogen-l2", q: "Mi a vízbontás gázainak térfogataránya?", a: "H₂:O₂ = 2:1", accept: ["2:1", "2 : 1", "kettő az egyhez"] },
    { id: "hi-r5", lessonId: "hidrogen-l3", q: "Mi a durranógáz?", a: "2:1 arányú H₂–O₂ keverék, amely gyújtásra robban", accept: ["H₂ + O₂ keverék", "hidrogén-oxigén keverék", "2:1 H2 O2"] },
    { id: "hi-r6", lessonId: "hidrogen-l3", q: "Mi a hidrogén oxidációs száma a NaH-ban?", a: "−1", accept: ["-1", "−1", "minusz egy"] },
    { id: "hi-r7", lessonId: "hidrogen-l4", q: "Hány hidrogénkötést alkothat egy vízmolekula legfeljebb?", a: "4", accept: ["4", "négy", "négy kötést"] },
    { id: "hi-r8", lessonId: "hidrogen-l4", q: "Mi a nehézvíz képlete és moláris tömege?", a: "D₂O, 20,03 g/mol", accept: ["D2O", "D₂O", "20 g/mol", "20,0 g/mol"] }
  ]
};
