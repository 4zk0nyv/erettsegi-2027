window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["kemiai-kotesek"] = {
  intro: "A kötések témakörében nem a definíciók magolása a lényeg, hanem a szerkezet és a tulajdonságok összekapcsolása. A vizsgán szinte mindig az a kérdés: „miért ilyen az olvadáspontja / vezetőképessége / oldhatósága?” Ehhez elég négy rácstípust és három másodrendű erőt biztosan ismerni.",
  meta: {
    level: "emelt",
    estimatedMinutes: 60,
    objectives: [
      "Értelmezd az ionos, a kovalens és a fémes kötés kialakulását, és kapcsold őket az anyag tulajdonságaihoz.",
      "Különböztesd meg a három másodrendű kölcsönhatást, és indokolod velük a forráspontot.",
      "Ismerd a négy kristályrács típust, és hasonlítsd össze őket vezetés, olvadáspont és oldhatóság alapján.",
      "A kötéspolaritásból és a molekula geometriájából eldöntöd, poláris-e a molekula.",
      "Négy lépéses érveléssel (rácstípus → erő → következmény → indoklás) válaszolsz „miért?” kérdésekre."
    ],
    prerequisites: [
      { id: "atomszerkezet", title: "Atomszerkezet", why: "A vegyértékelektronok, az elektronegativitás és a párosítatlan elektronok ismerete nélkül nem érthető a kötésmód." },
      { id: "anyagi-halmazok", title: "Anyagi halmazok", why: "A rácstípusok és a halmazállapotok összekapcsolásához szükséges alap." }
    ],
    overview: [
      "Az elsőrendű kötések (ionos, kovalens, fémes) elektronátadáson, -megosztáson, illetve delokalizáción alapulnak.",
      "A másodrendű erők (diszperziós, dipólus–dipólus, hidrogénkötés) a molekulák között hatnak, és a forráspontot szabják meg.",
      "A kristályrács típusa (ion-, atom-, fém- vagy molekularács) határozza meg az olvadáspontot, a keménységet és a vezetést.",
      "A kötés polaritása és a molekula polaritása nem ugyanaz: a geometria miatt a dipólusok kioltódhatnak.",
      "A vizsga kedvenc kérdései: grafit vs. gyémánt, víz vs. H₂S, NaCl vs. MgO, jód oldhatósága."
    ],
    route: [
      "1. Elsőrendű kötések – értsd meg az elektronátadást, -megosztást és a delokalizációt.",
      "2. Másodrendű kötések és a forráspont – tanuld meg az erősségi sorrendet.",
      "3. Kristályrácsok és a tulajdonságok – gyakorold a döntési fát.",
      "4. Szerkezet–tulajdonság érvelés – alkalmazd a négy lépéses módszert.",
      "5. Fejezd be előteszttel, visszahívással és a gyakorlófeladatokkal."
    ],
    sources: [
      { label: "Követelmény – 1.2 Kémiai kötések, 1.4 Anyagi halmazok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Első- és másodrendű kötések, kristályrácsok, olvadáspont és vezetőképesség." },
      { label: "Kémiai kötések – BME, Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kötéstípusok, polaritás, kötési energia." },
      { label: "Anyagi halmazok – SZTE, Kiss Tivadar", path: "helyi forrás (2.0: nem mellékelt)", covers: "Rácstípusok és a tulajdonságok kapcsolata." }
    ]
  },
  sections: [
    {
      id: "elso-rendu",
      title: "Elsőrendű kötések: ionos, kovalens, fémes",
      minutes: 16,
      objectives: [
        "Magyarázd meg az ionos, a kovalens és a fémes kötés kialakulását elektronátadás, -megosztás, illetve delokalizáció alapján.",
        "Az EN-különbségből becsüld a kovalens kötés polaritását.",
        "A töltések kiegyenlítésével írd fel egyszerű ionvegyületek képletét.",
        "Értelmezd a datív kötés fogalmát a NH₄⁺ példáján."
      ],
      prerequisites: [
        "Atomszerkezet: vegyértékelektronok és elektronegativitás (Atomszerkezet).",
        "A nemesgázszerkezet és az ionok fogalma."
      ],
      html: `
        <p>Elsőrendű kötés akkor jön létre, amikor atomok között elektronátadás vagy elektronmegosztás történik, és ezzel stabilabb, nemesgázszerkezetű (vagy ahhoz közeli) állapot alakul ki. Három fő típusa van.</p>
        <h4>Ionkötés</h4>
        <p>Fém- és nemfématom között jön létre: a fém atom leadja a vegyértékelektronját, a nemfém felveszi. Létrejönnek ellentétes töltésű <b>ionok</b>, amelyeket elektrosztatikus vonzás tart össze. Példa: Na⁺ + Cl⁻ → NaCl. Az ionvegyület képletét a töltések kiegyenlítésével írjuk fel: Al³⁺ és O²⁻ → Al₂O₃.</p>
        <p>Az ionkötés erős, de nem irányított: az ionok minden irányban vonzzák egymást. Ezért az ionrács merev és rideg: ha elmozdítjuk a rétegeket, az azonos töltésű ionok taszítani kezdik egymást, és a kristály elpattan.</p>
        <h4>Kovalens kötés</h4>
        <p>Két atom közösen használ elektronpárt. Akkor jön létre, ha mindkét atom hasonló elektronvonzó képességű, jellemzően nemfém–nemfém között. A kötés lehet egyszeres, kétszeres vagy hármas (pl. H–H, O=O, N≡N). A kötések száma a <b>kovalens vegyérték</b>.</p>
        <p>A kovalens kötés <b>poláris</b>, ha a két atom elektronegativitása eltér: a nagyobb EN-ű atom magához húzza az elektronpárt, részleges negatív (δ−), a másik részleges pozitív (δ+) töltést kap. Ha az EN-különbség kicsi (pl. C–H), a kötés gyakorlatilag apoláris. Az ionos és a kovalens kötés között nincs éles határ: minél nagyobb az EN-különbség, annál inkább ionos jellegű a kötés.</p>
        <table class="mini-table">
          <tr><th>EN-különbség</th><th>Kötés jellege</th><th>Példa</th></tr>
          <tr><td>&lt; 0,4</td><td>apoláris kovalens</td><td>H–H, C–H, Cl–Cl</td></tr>
          <tr><td>0,4–1,7</td><td>poláris kovalens</td><td>H–Cl, O–H, C–O</td></tr>
          <tr><td>&gt; 1,7</td><td>nagyrészt ionos</td><td>Na–Cl, Mg–O</td></tr>
        </table>
        <p><b>Datív kötés:</b> a közös elektronpárt csak az egyik atom adja (pl. NH₄⁺ kialakulása NH₃ + H⁺ → NH₄⁺). A kialakult kötés ettől még normális kovalens kötés.</p>
        <h4>Fémes kötés</h4>
        <p>A fémrácsban a kationok rendezett rácsot alkotnak, a vegyértékelektronok pedig delokalizált „elektronfelhőt” képeznek, amely az egész fémen belül mozoghat. Ez magyarázza a fémek jó vezetőképességét, alakíthatóságát, fémes fényét és változatos olvadáspontját.</p>
        <div class="callout"><b>Összefoglaló:</b> ionkötés = elektronátadás + elektrosztatikus vonzás; kovalens = elektronmegosztás; fémes = delokalizált elektronok. A három típus között átmenetek vannak (pl. grafit, félvezetők).</div>
      `,
      commonMistakes: [
        { mistake: "A kovalens kötést is „elektronátadásnak” tartod.", why: "A kovalens kötésben a két atom közösen használ egy elektronpárt; átadás csak az ionkötésnél történik." },
        { mistake: "Az EN-különbséget minden kötésnél 1,7-tel hasonlítod, függetlenül a két atomtól.", why: "Az 1,7-es határ csak tájékoztató; a kötések között folyamatos az átmenet, a számérték közelítés." },
        { mistake: "A datív kötést külön, gyengébb kötéstípusnak hiszed.", why: "A közös elektronpárt ugyan csak az egyik atom adja, de a kialakult kötés rendes kovalens kötés (pl. NH₄⁺-ben)."},
        { mistake: "A fémrácsban az elektronokat a kationokhoz kötötten képzeled el.", why: "A vegyértékelektronok delokalizáltak, az egész rácsban mozoghatnak – innen a vezetés és az alakíthatóság." }
      ],
      summary: [
        "Ionkötés: fém + nemfém, elektronátadás, ellentétes töltésű ionok elektrosztatikus vonzása.",
        "Kovalens kötés: közös elektronpár; apoláris, ha az EN-különbség kicsi, poláris, ha nagy.",
        "Fémes kötés: fémkationok és a közöttük delokalizált elektronfelhő.",
        "Az ionvegyület képlete a töltések kiegyenlítéséből jön (Al³⁺ + O²⁻ → Al₂O₃).",
        "A három típus között átmenetek vannak, nincs éles határ."
      ],
      selfCheck: [
        "Mi a különbség az ionos és a kovalens kötés között?",
        "Poláris-e a C–H kötés? Mekkora az EN-különbség?",
        "Hogyan jön létre a NH₄⁺ ionban a datív kötés?",
        "Miért vezet és miért alakítható a fém?"
      ],
      sources: [
        { label: "Követelmény – 1.2 Elsőrendű kémiai kötések", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ionkötés, kovalens kötés, fémes kötés kialakulása." },
        { label: "Kémiai kötések – BME, Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elsőrendű kötések, ionképletek, polaritás." },
        { label: "Kémiai kötések jegyzetlap", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kötéstípusok áttekintése és példák." }
      ]
    },
    {
      id: "masodrendu",
      title: "Másodrendű kötések és a forráspont",
      minutes: 14,
      objectives: [
        "Felismered a diszperziós, a dipólus–dipólus és a hidrogénkölcsönhatást, és erősségük szerint sorba rendezed őket.",
        "Megállapítod, hogy két molekula között kialakulhat-e hidrogénkötés.",
        "A másodrendű erőkből indokolod a forráspontot és a homológ sor trendjét.",
        "Értelmezd a víz szokatlan tulajdonságait a hidrogénkötések alapján."
      ],
      prerequisites: [
        "Elsőrendű kötések: kötéspolaritás és elektronegativitás (előző lecke).",
        "A molekula és a dipólus fogalma."
      ],
      html: `
        <p>A másodrendű (másodlagos) kötőerők molekulák között hatnak. Sokkal gyengébbek az elsőrendű kötéseknél, de nélkülük a molekuláris anyagok mind gázok lennének. Három típusuk van.</p>
        <h4>Diszperziós kölcsönhatás</h4>
        <p>Minden molekula között fellép, még az apolárisok között is. Az elektronfelhő pillanatnyi ingadozása miatt kialakuló pillanatnyi dipólusok indukálnak dipólust a szomszédos molekulában. Erőssége a molekula elektronjainak számával (méretével, polarizálhatóságával) nő. Ezért nő a forráspont a nemesgázoknál, a halogéneknél és az alkánoknál a szénatomszám növekedésével.</p>
        <h4>Dipólus–dipólus kölcsönhatás</h4>
        <p>Poláris molekulák állandó dipólusai között hat. Erősebb a diszperziónál, ha a molekulák mérete hasonló. Például a HCl forráspontja magasabb, mint a hasonló méretű, de apoláris F₂-é.</p>
        <h4>Hidrogénkötés</h4>
        <p>Különlegesen erős dipólus–dipólus kölcsönhatás, amely akkor jön létre, ha egy <b>H-atom erősen elektronegatív atomhoz (N, O, F)</b> kapcsolódik, és egy másik molekula ugyanilyen atomjának nemkötő elektronpárjához közel kerül. Erőssége 10–40 kJ/mol, jóval nagyobb a többi másodrendű erőnél, de kisebb a kovalens kötésnél.</p>
        <ul>
          <li><b>Víz:</b> két O–H kötés és két nemkötő elektronpár miatt molekulánként akár négy hidrogénkötés is kialakulhat. Ez magyarázza a szokatlanul magas forráspontot (100 °C), a nagy felületi feszültséget, a nagy párolgáshőt és azt, hogy a jég kisebb sűrűségű a víznél.</li>
          <li><b>HF, NH₃:</b> szintén hidrogénkötéses, ezért forráspontjuk kiugróan magas a rokon vegyületekhez képest.</li>
          <li><b>Alkoholok, karbonsavak:</b> hidrogénkötések miatt jobban oldódnak vízben, és magasabb a forráspontjuk.</li>
          <li><b>Biológiai jelentőség:</b> a DNS bázispárosodása, a fehérjék másodlagos szerkezete is hidrogénkötéseken alapul.</li>
        </ul>
        <table class="mini-table">
          <tr><th>Kötőerő</th><th>Jellege</th><th>Nagyságrend</th></tr>
          <tr><td>kovalens / ionos</td><td>elsőrendű</td><td>100–1000 kJ/mol</td></tr>
          <tr><td>hidrogénkötés</td><td>másodrendű</td><td>10–40 kJ/mol</td></tr>
          <tr><td>dipólus–dipólus</td><td>másodrendű</td><td>5–25 kJ/mol</td></tr>
          <tr><td>diszperziós</td><td>másodrendű</td><td>0,1–10 kJ/mol</td></tr>
        </table>
        <div class="callout"><b>Forráspont-összehasonlítás rutinja:</b> 1) Van-e hidrogénkötés? 2) Poláris-e a molekula? 3) Mekkora a molekula (elektronszám)? 4) Van-e elágazás (az elágazás csökkenti a felületet, ezért a forráspontot)? Ebben a sorrendben indokolj.</div>
      `,
      commonMistakes: [
        { mistake: "Minden H-atomot tartalmazó molekulánál hidrogénkötést feltételezel.", why: "A hidrogénkötés feltétele: a H N-, O- vagy F-atomhoz kapcsolódjon, és egy másik molekulán N/O/F nemkötő elektronpárja legyen (pl. CH₄-ben nincs)." },
        { mistake: "A hidrogénkötést elsőrendű kötésnek számod, mert erős.", why: "10–40 kJ/mol ugyan erős a másodrendűek között, de még mindig egy nagyságrenddel gyengébb a kovalens kötésnél (100–1000 kJ/mol)." },
        { mistake: "A diszperziós erőt csak apoláris molekuláknál említed.", why: "Diszperziós kölcsönhatás minden molekula között fellép; csak sokszor a többi erő elnyomja." },
        { mistake: "A nagyobb molekulát automatikusan alacsonyabb forráspontúnak tartod.", why: "A több elektron nagyobb polarizálhatóságot és erősebb diszperziót jelent, ezért a forráspont nő (pl. F₂ < Cl₂ < Br₂ < I₂)." }
      ],
      summary: [
        "A diszperziós kölcsönhatás minden molekulára jellemző, és a mérettel (elektronszámmal) nő.",
        "A dipólus–dipólus kölcsönhatás poláris molekulák között hat.",
        "Hidrogénkötés akkor van, ha H kapcsolódik N-hez, O-hoz vagy F-hez.",
        "Erősségi sor: hidrogénkötés > dipólus–dipólus > diszperziós, de mind gyengébb az elsőrendű kötéseknél.",
        "A víz magas forráspontja, felületi feszültsége és a jég kisebb sűrűsége a hidrogénkötések következménye."
      ],
      selfCheck: [
        "Milyen feltételek kellenek a hidrogénkötéshez?",
        "Miért nő a forráspont az alkánok sorában?",
        "Melyik erősebb: a HCl vagy az F₂ molekulák közötti kölcsönhatás? Miért?",
        "Magyarázd meg a jég kisebb sűrűségét!"
      ],
      sources: [
        { label: "Követelmény – 1.2 Másodrendű kémiai kötések", path: "helyi forrás (2.0: nem mellékelt)", covers: "Diszperziós, dipólus–dipólus, hidrogénkötés és erősségük." },
        { label: "Molekulák, összetett ionok – SE, Csicsak Dora", path: "helyi forrás (2.0: nem mellékelt)", covers: "Dipólusok, hidrogénkötés, molekuláris szerkezet." },
        { label: "Kémiai kötések – BME, Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Másodrendű erők és forráspont-összehasonlítás." }
      ]
    },
    {
      id: "racsok",
      title: "Kristályrácsok és a tulajdonságok",
      minutes: 18,
      objectives: [
        "A képlet és az összetétel alapján eldöntöd, melyik rácstípusba tartozik az anyag.",
        "A rácstípusból levezeted az olvadáspontot, a keménységet és a vezetőképességet.",
        "Értelmezed az ionrácsos anyagok oldódását ion–dipól kölcsönhatással.",
        "Összehasonlítod a grafitot és a gyémántot szerkezetük alapján."
      ],
      prerequisites: [
        "Elsőrendű kötések és másodrendű kölcsönhatások (előző leckék).",
        "Anyagi halmazok: kristályos és amorf halmazok (Anyagi halmazok)."
      ],
      html: `
        <p>A kristályrács típusa dönti el az anyag olvadáspontját, keménységét, vezetőképességét és oldhatóságát. Négy fő típus van.</p>
        <table class="mini-table">
          <tr><th>Rácstípus</th><th>Rácspontokon</th><th>Összetartó erő</th><th>Olvadáspont</th><th>Vezetés</th><th>Példa</th></tr>
          <tr><td>ionrács</td><td>ionok</td><td>ionos vonzás</td><td>magas</td><td>olvadékban, oldatban</td><td>NaCl, MgO</td></tr>
          <tr><td>atomrács</td><td>atomok</td><td>kovalens kötés</td><td>nagyon magas</td><td>nem (kivéve grafit)</td><td>gyémánt, SiO₂, SiC</td></tr>
          <tr><td>fémrács</td><td>kationok</td><td>fémes kötés</td><td>változó</td><td>igen</td><td>Fe, Cu, Al</td></tr>
          <tr><td>molekularács</td><td>molekulák</td><td>másodrendű erők</td><td>alacsony</td><td>nem</td><td>jég, CO₂, I₂, cukor</td></tr>
        </table>
        <h4>Döntési fa: melyik rácstípus?</h4>
        <div class="step-list">
          <div>1. Tiszta fém? → <b>fémrács</b>: atomtörzsek a rácspontokon, delokalizált elektronok közöttük.</div>
          <div>2. Fém (vagy NH₄⁺) és nemfém ionja? → <b>ionrács</b>: a képlet a töltések kiegyenlítését mutatja, nem külön molekulát.</div>
          <div>3. Térhálós kovalens háló (gyémánt, SiO₂, SiC, BN)? → <b>atomrács</b>, akkor is, ha a képlet egyszerűnek tűnik.</div>
          <div>4. Azonosítható, különálló molekulák (H₂O, CO₂, I₂, cukor)? → <b>molekularács</b>: a forráspontot a másodrendű erők szabják meg.</div>
        </div>
        <h4>Ionrácsos anyagok</h4>
        <p>Magas olvadáspontúak, kemények, ridegek. Szilárd állapotban nem vezetnek, mert az ionok rögzítettek; olvadékban vagy oldatban viszont igen, mert az ionok szabaddá válnak. Vízben (poláris oldószerben) általában jól oldódnak: a víz <b>ion–dipól kölcsönhatással</b> hidratálja az ionokat, és a felszabaduló hidratációs energia fedezi a rács bontásának energiáját. Ez az erő a molekulák közötti három klasszikus típuson felül jelenik meg, de az oldódás szempontjából kulcsfontosságú.</p>
        <p><b>Kidolgozott összehasonlítás – lépésről lépésre:</b></p>
        <div class="step-list">
          <div>1. NaCl és MgO: mindkettő ionrács. A Mg²⁺ és O²⁻ kétszeres töltésű, ezért vonzásuk erősebb, a rácsenergia nagyobb → a MgO olvadáspontja magasabb.</div>
          <div>2. CO₂ és SiO₂: a CO₂ különálló, apoláris molekulákból álló molekularács, ezért alacsony hőmérsékleten szublimál.</div>
          <div>3. A SiO₂-ben minden Si atom négy O-atomhoz kapcsolódik kovalensen, térhálót alkotva → atomrács, rendkívül magas olvadáspont. Ugyanaz az „XO₂” képlet, egészen más tulajdonságok!</div>
        </div>
        <h4>Atomrácsos anyagok</h4>
        <p>Az egész kristályt kovalens kötések hálózza be, ezért nagyon magas az olvadáspontjuk és kemények. A gyémántban minden szénatom négy másikhoz kapcsolódik tetraéderesen (sp³), ezért rendkívül kemény és szigetelő. A grafitban a szénatomok hexagonális rétegeket alkotnak (sp²), a rétegeken belül delokalizált elektronok vannak, ezért vezet, a rétegek között viszont csak gyenge diszperziós erő hat, ezért puha és kenődik. A SiO₂ (kvarc) hasonló atomrács, de Si–O kötésekkel.</p>
        <h4>Fémrácsos anyagok</h4>
        <p>A delokalizált elektronok miatt jól vezetnek, alakíthatók (nyújthatók, kalapálhatók), fémes fényük van. Olvadáspontjuk széles tartományban változik: a higany szobahőmérsékleten folyékony, a wolframé nagyon magas.</p>
        <h4>Molekularácsos anyagok</h4>
        <p>A molekulákat csak másodrendű erők tartják össze, ezért alacsony az olvadás- és forráspontjuk, puhák, szilárd állapotban nem vezetnek. Vízben a poláris molekulák oldódnak, az apolárisak inkább apoláris oldószerben („hasonló a hasonlóban oldódik”).</p>
        <div class="callout"><b>Grafit vs. gyémánt:</b> mindkettő szén allotróp módosulata, de a grafitban sp² hibridizáció és delokalizált elektronok vannak (vezet, puha), a gyémántban sp³ és minden elektron kötésben van (nem vezet, kemény). Ez a klasszikus emelt szintű összehasonlítás. <b>Gyakori hiba:</b> az NaCl-t vagy a SiO₂-t „molekulának” nevezni – ezekben nincs külön molekula, csak képleti egység. A grafitot pontosabban „réteges atomrácsnak” hívjuk, mint molekularácsnak.</div>
      `,
      commonMistakes: [
        { mistake: "Az NaCl-t és a SiO₂-t molekulának nevezed.", why: "Ezekben nincs különálló molekula, csak képleti egység: az NaCl ionrács, a SiO₂ térhálós atomrács." },
        { mistake: "A szilárd ionrácsot vezetőnek tartod, mert ionokból áll.", why: "A rácspontokon az ionok rögzítettek; csak olvadékban vagy oldatban válnak szabadon mozgó töltéshordozóvá." },
        { mistake: "A CO₂ és a SiO₂ azonos képlete miatt azonos tulajdonságokat vársz.", why: "A CO₂ külön, apoláris molekulákból álló molekularács (szublimál), a SiO₂ térhálós kovalens atomrács (nagyon magas olvadáspont)." },
        { mistake: "A grafitot molekularácsnak nevezed, mert puha.", why: "A grafit réteges atomrács: a rétegeken belül kovalens kötések, közöttük gyenge diszperziós erők hatnak." }
      ],
      summary: [
        "Négy rácstípus: ionrács, atomrács, fémrács, molekularács.",
        "Az ion- és atomrács kemény, magas olvadáspontú; a molekularács puha, alacsony olvadáspontú.",
        "A vezetés feltétele a szabadon mozgó töltéshordozó: fémben és grafitban elektronok, olvadt/oldott ionrácsban ionok.",
        "A poláris víz ion–dipól kölcsönhatással hidratálja az ionokat, ezért oldódnak a sók.",
        "A „hasonló a hasonlóban oldódik” elv: a poláris anyagok vízben, az apolárisak apoláris oldószerben oldódnak."
      ],
      selfCheck: [
        "Melyik rácstípusa van a cukornak, a gyémántnak és a réznek?",
        "Miért nem vezet a szilárd NaCl, de az oldata igen?",
        "Miért magasabb a MgO olvadáspontja a NaCl-énál?",
        "Miben különbözik a grafit a gyémánttól?"
      ],
      sources: [
        { label: "Követelmény – 1.4 Anyagi halmazok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kristályos állapot, rácstípusok, olvadáspont, ionrácsos kristályok." },
        { label: "Anyagi halmazok – SZTE, Kiss Tivadar", path: "helyi forrás (2.0: nem mellékelt)", covers: "Rácstípusok, kristályszerkezet, tulajdonságok." },
        { label: "Molekulák, összetett ionok – SE, Csicsak Dora", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kovalens hálók (SiO₂) és molekuláris kristályok." }
      ]
    },
    {
      id: "kotes-szamitas",
      title: "Szerkezet–tulajdonság érvelés és számítások",
      minutes: 12,
      objectives: [
        "A négy lépéses módszerrel (rácstípus → erő → következmény → indoklás) megválaszolod a „miért?” kérdéseket.",
        "Az EN-különbségből eldöntöd a kötés jellegét, és felismered, ha a molekula apoláris a geometria miatt.",
        "Kvalitatívan összehasonlítod a rácsenergiát töltés és ionméret alapján.",
        "Szakszerűen indokolod az oldódást és a vezetőképességet."
      ],
      prerequisites: [
        "Minden korábbi lecke ebből a témakörből (kötések, másodrendű erők, rácstípusok).",
        "Elektronegativitás és vegyértékelektronok (Atomszerkezet)."
      ],
      html: `
        <p>A kötések témakörében kevés a hagyományos számítás, annál több az érvelés. Az alábbi négy lépéses módszerrel szinte minden „miért?” kérdés megválaszolható.</p>
        <div class="step-list">
          <div><b>1. Rácstípus:</b> ionos, atomos, fémes vagy molekuláris?</div>
          <div><b>2. Összetartó erő:</b> milyen erő hat a részecskék között, és mekkora?</div>
          <div><b>3. Következmény:</b> olvadáspont, keménység, vezetés, oldhatóság.</div>
          <div><b>4. Indoklás:</b> a struktúrára hivatkozz, ne csak a tulajdonságot nevezd meg.</div>
        </div>
        <h4>Példa: Miért magasabb a MgO olvadáspontja a NaCl-énál?</h4>
        <p>Mindkettő ionrácsos. A MgO-ban a Mg²⁺ és O²⁻ ionok kétszeres töltésűek, a NaCl-ban Na⁺ és Cl⁻ egyszeresek. A nagyobb töltések erősebb elektrosztatikus vonzást, nagyobb rácsenergiát eredményeznek, ezért több energia kell a rács szétbontásához. (Az ionméret is számít: a kisebb ionok közelebb vannak egymáshoz, ami szintén növeli a vonzást.)</p>
        <h4>Példa: Miért oldódik a NaCl vízben, de a jód nem?</h4>
        <p>A víz poláris molekula, a Na⁺ és Cl⁻ ionokat hidratálja: a víz negatív oxigénje a Na⁺-hoz, a pozitív hidrogénjei a Cl⁻-hoz fordulnak. A hidratációs energia fedezi a rácsenergiát. A jód apoláris molekula, molekularácsos, a vízzel csak gyenge diszperziós kölcsönhatást tud kialakítani, ezért nem oldódik jelentős mértékben.</p>
        <h4>Példa: kötéspolaritás becslése</h4>
        <p>H–Cl esetén EN(H) = 2,2, EN(Cl) = 3,2, a különbség 1,0 → poláris kovalens kötés. A molekula dipólusos. C–H esetén 2,5 − 2,2 = 0,3 → gyakorlatilag apoláris. Na–Cl esetén 3,2 − 0,9 = 2,3 → nagyrészt ionos.</p>
        <div class="callout"><b>Ne feledd:</b> a kötés polaritása és a molekula polaritása nem ugyanaz! A CO₂-ben a C=O kötések polárisak, de a lineáris geometria miatt a dipólusok kioltják egymást, ezért a molekula apoláris.</div>
        <h4>Rácsenergia kvalitatívan</h4>
        <p>A rácsenergia annak az energiája, amely a gázhalmazállapotú ionokból való kristály kialakulásakor felszabadul (vagy a rács szétbontásához kell). Nagyobb, ha az ionok töltése nagyobb és a méretük kisebb. A Born–Haber-kör segítségével számolható, de emelt szinten leggyakrabban a trendszerű összehasonlítás kell.</p>
      `,
      commonMistakes: [
        { mistake: "Csak a tulajdonságot nevezed meg, de nem indokolod a szerkezettel.", why: "A „magas az olvadáspontja” önmagában nem elég: meg kell adni a rácstípust, az összetartó erőt és a következményt." },
        { mistake: "A kötés polaritását azonosítod a molekula polaritásával.", why: "A CO₂-ben a C=O kötések polárisak, de a lineáris geometria miatt a dipólusok kioltják egymást, így a molekula apoláris." },
        { mistake: "A rácsenergiát a kötési energiával kevered.", why: "A rácsenergia ionok közötti vonzásra vonatkozik, a kötési energia a kovalens kötésre." },
        { mistake: "A töltés növekedéséből automatikusan kisebb ionméretet vezetsz le.", why: "A rácsenergiánál a két tényező (töltés és méret) külön szerepel; a nagyobb töltésű ion nem feltétlenül kisebb." }
      ],
      summary: [
        "A négy lépés: rácstípus → összetartó erő → következmény → szerkezeti indoklás.",
        "A MgO olvadáspontja a NaCl-énél magasabb, mert a kétszeres töltések erősebb vonzást jelentenek.",
        "A NaCl vízben oldódik, mert a poláris víz hidratálja az ionokat; a jód apoláris, ezért nem.",
        "A kötéspolaritás EN-különbségből, a molekuláris polaritás a geometriából jön.",
        "A rácsenergia nő a töltéssel és csökken az ionmérettel."
      ],
      selfCheck: [
        "Mi a négy lépése a szerkezet–tulajdonság érvelésnek?",
        "Miért magasabb a MgO olvadáspontja a NaCl-énál?",
        "Poláris-e a CO₂ molekula? Indokold!",
        "Miért oldódik a NaCl, de nem a jód vízben?"
      ],
      sources: [
        { label: "Követelmény – 1.2 és 1.4", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szerkezet és tulajdonságok kapcsolata, ionrácsos anyagok, rácsenergia." },
        { label: "Kötési energiás feladatok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kötési és rácsenergiával kapcsolatos gyakorlófeladatok." },
        { label: "Kémiai kötések – BME, Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Polaritás, kötési energia, összehasonlító érvelés." }
      ]
    }
  ],
  examTips: [
    "Minden „miért ilyen a tulajdonsága?” kérdésnél négy dolgot mondj: részecske, kötőerő, erősség, következmény.",
    "A vezetőképességnél mindig mondd meg, van-e szabadon mozgó töltéshordozó. Az ionrács szilárd állapotban nem vezet, olvadékban/oldatban igen.",
    "A forráspontnál a hidrogénkötést keresd először; csak utána a dipólust és a diszperziót.",
    "A grafit–gyémánt és a víz–H₂S összehasonlítás szinte minden évben előkerül valamilyen formában.",
    "Ne keverd a rácsenergiát a kötési energiával: a rácsenergia az ionok közötti vonzásra, a kötési energia a kovalens kötésre vonatkozik."
  ],
  keyTerms: [
    { term: "ionkötés", def: "Ellentétes töltésű ionok között kialakuló elektrosztatikus vonzás, jellemzően fém és nemfém között." },
    { term: "kovalens kötés", def: "Két atom közösen használt elektronpárja; lehet apoláris vagy poláris." },
    { term: "fémes kötés", def: "Fémkationok és a közöttük delokalizált elektronok közötti kötés." },
    { term: "elektronegativitás", def: "Az atom elektronvonzó képessége kötésben; az EN-különbségből becsülhető a kötés polaritása." },
    { term: "dipólus", def: "Részlegesen pozitív és negatív pólussal rendelkező molekula vagy kötés." },
    { term: "diszperziós kölcsönhatás", def: "Pillanatnyi dipólusok által kiváltott gyenge vonzás minden molekula között; a molekula méretével nő." },
    { term: "hidrogénkötés", def: "H-atom és N, O vagy F nemkötő elektronpárja közötti erős másodrendű kölcsönhatás." },
    { term: "ionrács", def: "Ionokból felépülő kristályrács; magas olvadáspont, olvadékban/oldatban vezet." },
    { term: "atomrács", def: "Kovalens kötésekkel összekapcsolt atomok hálózata; nagyon magas olvadáspont, kemény." },
    { term: "fémrács", def: "Fémkationok rendezett rácsban, delokalizált elektronokkal; jó vezető, alakítható." },
    { term: "molekularács", def: "Molekulákból álló rács, amelyet másodrendű erők tartanak össze; alacsony olvadáspont." },
    { term: "rácsenergia", def: "A gázhalmazállapotú ionokból kristály képződésekor felszabaduló energia; a töltések növelésével és a méretek csökkenésével nő." }
  ],
  flashcards: [
    { id: "ko-01", q: "Mikor jön létre ionkötés?", a: "Fém- és nemfématom között, elektronátadással; ellentétes töltésű ionok elektrosztatikus vonzása tartja össze." },
    { id: "ko-02", q: "Mitől függ, hogy egy kovalens kötés poláris-e?", a: "A két atom elektronegativitás-különbségétől. 0,4 alatt apoláris, 0,4–1,7 között poláris, 1,7 felett nagyrészt ionos." },
    { id: "ko-03", q: "Mi a fémes kötés lényege?", a: "A fémkationok rácsában a vegyértékelektronok delokalizált elektronfelhőt alkotnak, amely az egész fémen belül mozoghat." },
    { id: "ko-04", q: "Melyik a három másodrendű kötőerő, erősségi sorrendben?", a: "Hidrogénkötés > dipólus–dipólus > diszperziós kölcsönhatás." },
    { id: "ko-05", q: "Milyen feltétele van a hidrogénkötésnek?", a: "H-atom kapcsolódik N, O vagy F atomhoz, és egy másik molekula N/O/F nemkötő elektronpárjához kerül közel." },
    { id: "ko-06", q: "Miért magas a víz forráspontja?", a: "Molekulánként több hidrogénkötés is kialakulhat, ami sok energia befektetését igényli a folyadék szétválasztásához." },
    { id: "ko-07", q: "Miért kisebb a jég sűrűsége a vízénél?", a: "A hidrogénkötések a jégben nyitott, hatszöges szerkezetet alakítanak ki, ami nagyobb térfogatot foglal el." },
    { id: "ko-08", q: "Sorolj fel négy rácstípust!", a: "Ionrács, atomrács, fémrács, molekularács." },
    { id: "ko-09", q: "Melyik rácstípus vezet szilárd állapotban is?", a: "A fémrács (és a grafit, amely réteges atomrács delokalizált elektronokkal). Az ionrács csak olvadékban/oldatban vezet." },
    { id: "ko-10", q: "Miért kemény a gyémánt, de puha a grafit?", a: "A gyémántban minden C atom négy kovalens kötéssel kapcsolódik (sp³, térháló). A grafitban rétegek vannak, a rétegek között csak gyenge diszperziós erő hat." },
    { id: "ko-11", q: "Miért vezet a grafit?", a: "A rétegeken belül delokalizált π-elektronok vannak, amelyek szabadon mozoghatnak." },
    { id: "ko-12", q: "Miért magasabb a MgO olvadáspontja a NaCl-énál?", a: "A Mg²⁺ és O²⁻ kétszeres töltésű ionok erősebb elektrosztatikus vonzást és nagyobb rácsenergiát adnak." },
    { id: "ko-13", q: "Miért oldódik a NaCl vízben?", a: "A poláris víz hidratálja az ionokat; a hidratációs energia fedezi a rácsenergiát." },
    { id: "ko-14", q: "Miért apoláris a CO₂, bár a C=O kötés poláris?", a: "A lineáris geometria miatt a két kötés dipólusa ellentétes irányú és kiegyenlíti egymást." },
    { id: "ko-15", q: "Miért nő a forráspont az alkánok homológ sorában?", a: "A molekulák méretével nő az elektronok száma és a polarizálhatóság, így erősödik a diszperziós kölcsönhatás." },
    { id: "ko-16", q: "Mi a rácsenergia?", a: "A gázhalmazállapotú ionokból történő kristályképződéskor felszabaduló energia; nagyobb töltés és kisebb ionméret esetén nagyobb." }
  ],
  experiments: [
    {
      id: "vezetokepesseg",
      title: "Vezetőképesség: ionrács, molekularács, fém és grafit",
      goal: "Annak bizonyítása, hogy a vezetőképességhez szabadon mozgó töltéshordozók kellenek.",
      tools: "Áramforrás, izzó vagy LED, vezetékek, grafitrúd (ceruzahegy), rézdrót, NaCl-kristály, NaCl-oldat, cukoroldat, desztillált víz, főzőpoharak.",
      steps: [
        "Építsünk áramkört az izzóval vagy LED-del és a vizsgálandó anyaggal.",
        "Először a rézdrótot, majd a grafitrudat kapcsoljuk be.",
        "Ezután a szilárd NaCl-kristályt, majd a NaCl-oldatot.",
        "Végül a cukoroldatot és a desztillált vizet is próbáljuk ki.",
        "Jegyezzük fel, mikor világít az izzó/LED."
      ],
      observation: "Réz és grafit: világít. Szilárd NaCl: nem világít. NaCl-oldat: világít. Cukoroldat és desztillált víz: nem (vagy nagyon halványan).",
      explanation: "A fémben és a grafitban delokalizált elektronok, a sóoldatban szabadon mozgó ionok szállítják a töltést. A szilárd ionrácsban az ionok rögzítettek, a cukor és a víz pedig nem ad elegendő szabad iont.",
      equation: "NaCl → Na⁺(aq) + Cl⁻(aq)",
      level: "otthon",
      variables: "Független: a vizsgált anyag (fém, grafit, szilárd só, sóoldat, cukoroldat, víz); függő: az izzó/LED világítása.",
      control: "Ugyanaz az áramkör és áramforrás minden anyagnál; a rézdrót szolgál pozitív kontrollként, a desztillált víz negatív kontrollként.",
      reqLink: "1.2 Kémiai kötések – fémes kötés; 1.4 Anyagi halmazok – ionrácsos kristályok",
      safety: "Legfeljebb néhány voltos áramforrást használjunk. Az elektródákat ne érintsük kézzel, az oldatokat ne igyuk meg. Háztartási anyagokkal, felnőtt felügyelete mellett biztonságosan elvégezhető.",
      video: { search: "vezetőképesség kísérlet NaCl oldat grafit izzó" }
    },
    {
      id: "olvadas",
      title: "Olvadáspont-összehasonlítás: ionrács, molekularács, fém",
      goal: "A rácstípus és az olvadáspont kapcsolatának megtapasztalása.",
      tools: "Vaslap vagy homokfürdő, hőmérő, óraüveg, NaCl, szacharóz (cukor), viasz, ón vagy ólomdarab, védőkesztyű.",
      steps: [
        "Helyezzünk kis mennyiséget az egyes anyagokból külön óraüvegre.",
        "Melegítsük óvatosan, és figyeljük, melyik mikor olvad meg.",
        "Jegyezzük fel a hozzávetőleges olvadási hőmérsékletet.",
        "Hasonlítsuk össze az eredményeket a rácstípusokkal."
      ],
      observation: "A viasz alacsony hőmérsékleten megolvad, a cukor magasabb hőmérsékleten olvad (és karamellizálódik), a NaCl csak nagyon magas hőmérsékleten olvad. Az ón/ólom alacsonyabb hőmérsékleten olvad, mint a NaCl.",
      explanation: "A molekularácsos anyagokat gyenge másodrendű erők tartják össze, ezért alacsony az olvadáspontjuk. Az ionrácsban erős ionos vonzás, a fémrácsban fémes kötés hat, ezért ezek olvadáspontja magasabb.",
      equation: "—",
      level: "labor",
      variables: "Független: a vizsgált anyag rácstípusa; függő: a megfigyelt olvadási hőmérséklet.",
      control: "Ugyanaz a fűtési módszer, hasonló mintamennyiség és ugyanaz a hőmérő minden anyagnál.",
      reqLink: "1.4 Anyagi halmazok – az olvadáspont és a rácstípus kapcsolata",
      safety: "Forró felület! Hőálló kesztyű és védőszemüveg kötelező. A cukor karamellizálódhat, gőzeit ne lélegezzük be. Az ólom mérgező, otthon NEM végezhető; csak tanár felügyeletével, iskolai laborban.",
      video: { search: "olvadáspont összehasonlítás NaCl cukor viasz kísérlet" }
    },
    {
      id: "kristaly",
      title: "Kristálynövesztés – ionrácsos és molekularácsos kristályok",
      goal: "A kristályos szerkezet és az oldhatóság kapcsolatának megfigyelése.",
      tools: "Telített NaCl-oldat, telített cukoroldat, Petri-csaba, tárgylemez, meleg víz, lassú párologtatás.",
      steps: [
        "Készítsünk telített oldatot meleg vízben, majd hagyjuk szobahőmérsékletre hűlni.",
        "Öntsünk egy keveset Petri-csészébe, és hagyjuk lassan párologni.",
        "Figyeljük meg a kialakuló kristályok alakját nagyítóval.",
        "Hasonlítsuk össze a NaCl és a cukor kristályait."
      ],
      observation: "A NaCl kockás (köbös) kristályokat képez, a cukor hosszúkás, tűszerű kristályokat.",
      explanation: "A kristály alakját a rács geometriája és az ionok/molekulák rendeződése határozza meg. A lassú párologtatás nagyobb, szabályosabb kristályokat ad.",
      equation: "—",
      level: "otthon",
      variables: "Független: az oldott anyag (NaCl vagy cukor); függő: a kristályok alakja és mérete.",
      control: "Ugyanaz a hőmérséklet, oldási idő és párologtatási sebesség a két mintánál.",
      reqLink: "1.4 Anyagi halmazok – kristályos állapot jellemzői",
      safety: "Az oldatokat ne fogyasszuk. A tárgylemezt és a Petri-csészét óvatosan kezeljük; a meleg vizet ne öntsük bőrre. Biztonságos, háztartási anyagokkal otthon is végezhető.",
      video: { search: "kristálynövesztés NaCl cukor kísérlet" }
    }
  ],
  practice: [
    {
      id: "ko-p1", type: "mcq",
      q: "Melyik anyag ionrácsos?",
      options: ["gyémánt", "NaCl", "CO₂", "réz"],
      correct: 1,
      explain: "A NaCl ionokból álló rács. A gyémánt atomrácsos, a CO₂ molekularácsos, a réz fémrácsos.",
      retry: "Nézd át a rácstípusok döntési fáját a harmadik leckében és a ko-08 kártyát."
    },
    {
      id: "ko-p2", type: "mcq",
      q: "Melyik molekula apoláris?",
      options: ["H₂O", "NH₃", "CO₂", "HCl"],
      correct: 2,
      explain: "A CO₂ lineáris, a két poláris C=O kötés dipólusa kioltja egymást. A H₂O és NH₃ nem lineáris, a HCl pedig kétatomos poláris molekula.",
      retry: "Nézd át a kötéspolaritás és a molekulapolaritás különbségét a negyedik leckében és a ko-14 kártyát."
    },
    {
      id: "ko-p3", type: "mcq",
      q: "Melyik anyag vezet szilárd állapotban?",
      options: ["NaCl", "cukor", "grafit", "jég"],
      correct: 2,
      explain: "A grafitban delokalizált elektronok vannak. A NaCl és a cukor szilárd állapotban nem vezet, a jég sem.",
      retry: "Ismételd a rácstípusok és a vezetőképesség táblázatát, valamint a ko-09 kártyát."
    },
    {
      id: "ko-p4", type: "mcq",
      q: "Melyik kötőerő a legerősebb?",
      options: ["diszperziós kölcsönhatás", "dipólus–dipólus", "hidrogénkötés", "kovalens kötés"],
      correct: 3,
      explain: "A kovalens kötés elsőrendű, 100–1000 kJ/mol nagyságrendű; a hidrogénkötés 10–40 kJ/mol.",
      retry: "Nézd át a kötőerők erősségi táblázatát a második leckében és a ko-04 kártyát."
    },
    {
      id: "ko-p5", type: "mcq",
      q: "Melyik anyag olvadáspontja a legmagasabb?",
      options: ["CO₂", "H₂O", "NaCl", "gyémánt"],
      correct: 3,
      explain: "A gyémánt atomrácsos, az egész kristályt kovalens kötések hálózzák be, ezért olvadáspontja rendkívül magas.",
      retry: "Hasonlítsd össze újra a négy rácstípus olvadáspontját a harmadik lecke táblázatában."
    },
    {
      id: "ko-p6", type: "mcq",
      q: "Miért oldódik a jód jobban hexánban, mint vízben?",
      options: ["A jód ionos.", "A jód apoláris, a hexán is apoláris.", "A víz hidrogénkötést alakít ki a jóddal.", "A hexán poláris."],
      correct: 1,
      explain: "A „hasonló a hasonlóban oldódik” elv szerint az apoláris jód az apoláris hexánban oldódik jobban.",
      retry: "Nézd át a molekularácsos anyagok oldódásáról szóló részt a harmadik leckében."
    },
    {
      id: "ko-p7", type: "numeric",
      q: "Hány kJ/mol nagyságrendű a hidrogénkötés erőssége? (A válaszhoz a jegyzetben szereplő tartomány alsó határát add meg.)",
      answer: 10, unit: "kJ/mol", tolerance: 0,
      steps: [
        "Adatok: a hidrogénkötés jellemző erősségi tartománya 10–40 kJ/mol (lásd a második lecke táblázatát).",
        "Összefüggés: a kért érték a megadott tartomány alsó határa.",
        "A hidrogénkötés erőssége jellemzően 10–40 kJ/mol.",
        "Behelyettesítés: a tartomány alsó határa 10 kJ/mol.",
        "Mértékegység: kJ/mol (energia anyagmennyiségre vonatkoztatva).",
        "Értelmezés: 10 kJ/mol jól elkülönül az elsőrendű kötések 100–1000 kJ/mol tartományától, de erősebb a diszperziós kölcsönhatásnál."
      ],
      explain: "A hidrogénkötés másodrendű kölcsönhatás: erősebb a dipólus–dipólusnál és a diszperziónál, de kb. tizede egy kovalens kötésnek.",
      retry: "Nézd át a kötőerők erősségi táblázatát a második leckében és a ko-04 kártyát."
    },
    {
      id: "ko-p8", type: "text",
      q: "Magyarázd meg, miért magasabb a H₂O forráspontja a H₂S-énél!",
      answer: "A vízben erős hidrogénkötések alakulnak ki, mert a H erősen elektronegatív O-hoz kapcsolódik. A H₂S-ben a kén elektronegativitása kisebb, és a molekula nagyobb, ezért nem tud hidrogénkötést kialakítani; csak gyengébb dipólus–dipólus és diszperziós erők hatnak. Ezért a víz forráspontja sokkal magasabb.",
      keywords: ["hidrogénkötés", "oxigén", "kén", "gyengébb"],
      explain: "A hidrogénkötés feltétele a H erősen elektronegatív atomhoz (N, O, F) való kötődése. A kén kevésbé elektronegatív, így a H₂S-ben csak gyengébb másodrendű erők hatnak.",
      retry: "Ismételd a hidrogénkötés feltételét a második leckében és a ko-05 és ko-06 kártyát."
    },
    {
      id: "ko-p9", type: "text",
      q: "Magyarázd meg, miért vezet a grafit, de a gyémánt nem!",
      answer: "A grafitban a szénatomok sp² hibridizációjú rétegeket alkotnak, és minden atomnak van egy delokalizált π-elektronja, amely a rétegen belül szabadon mozoghat. A gyémántban minden szénatom négy kovalens kötéssel kapcsolódik (sp³), minden elektron kötésben van, ezért nincs szabad töltéshordozó.",
      keywords: ["delokalizált", "sp2", "sp3", "nincs szabad elektron"],
      explain: "A vezetéshez szabadon mozgó töltéshordozó kell. A grafit sp² rétegeiben delokalizált π-elektronok vannak, a gyémánt sp³ hálójában minden elektron kötésben van.",
      retry: "Nézd át a grafit–gyémánt összehasonlítást a harmadik leckében és a ko-10, ko-11 kártyát."
    },
    {
      id: "ko-p10", type: "text",
      q: "Sorolj fel és indokolj két tulajdonságot, amelyben az ionrácsos és a molekularácsos anyagok különböznek!",
      answer: "Az ionrácsos anyagok olvadáspontja magasabb, mert erős ionos vonzás tartja össze az ionokat; a molekularácsos anyagokban csak gyenge másodrendű erők hatnak. Az ionrácsos anyagok olvadékban vagy oldatban vezetnek, mert szabad ionok keletkeznek; a molekularácsos anyagok nem vezetnek, mert nincsenek szabad töltéshordozók.",
      keywords: ["olvadáspont", "ionos vonzás", "másodrendű", "vezetés", "szabad ion"],
      explain: "Az ionrácsot erős ionos vonzás, a molekularácsot gyenge másodrendű erők tartják össze. A vezetéshez szabad töltéshordozó szükséges: olvadt/oldott ionrácsban ionok, molekularácsban nincsenek.",
      retry: "Nézd át a rácstípusok táblázatát a harmadik leckében és a ko-16 kártyát."
    }
  ],
  pretest: [
    {
      id: "ko-pre1", type: "mcq",
      q: "Melyik kötés jön létre elektronátadással?",
      options: ["kovalens", "ionos", "fémes", "hidrogénkötés"],
      correct: 1,
      explain: "Az ionkötésben a fém leadja, a nemfém felveszi az elektronokat; a kovalens megosztás, a fémes delokalizáció.",
      retry: "Nézd át az első lecke első bekezdését és a ko-01 kártyát."
    },
    {
      id: "ko-pre2", type: "numeric",
      q: "Mekkora az EN-különbség a H–Cl kötésben? (EN(H) = 2,2; EN(Cl) = 3,2)",
      answer: 1.0, unit: "", tolerance: 0.05,
      steps: [
        "Adatok: EN(H) = 2,2; EN(Cl) = 3,2.",
        "Összefüggés: ΔEN = |EN(Cl) − EN(H)|.",
        "Behelyettesítés: ΔEN = 3,2 − 2,2 = 1,0.",
        "Mértékegység: dimenziótlan (relatív skála).",
        "Értelmezés: az 1,0 a 0,4–1,7 tartományba esik, tehát a kötés poláris kovalens."
      ],
      explain: "Az EN-különbség nagysága alapján becsüljük a kötés jellegét: 0,4 alatt apoláris, 0,4–1,7 poláris, afölött nagyrészt ionos.",
      retry: "Nézd át az EN-különbséget bemutató táblázatot az első leckében."
    },
    {
      id: "ko-pre3", type: "mcq",
      q: "Melyik kölcsönhatás a legerősebb?",
      options: ["diszperziós", "dipólus–dipólus", "hidrogénkötés", "van der Waals"],
      correct: 2,
      explain: "A hidrogénkötés 10–40 kJ/mol, erősebb, mint a dipólus–dipólus (5–25) és a diszperziós (0,1–10 kJ/mol).",
      retry: "Tanuld meg a második lecke erősségi sorrendjét és a ko-04 kártyát."
    },
    {
      id: "ko-pre4", type: "mcq",
      q: "Melyik anyag vezet szilárd állapotban?",
      options: ["NaCl", "cukor", "grafit", "szilárd H₂O"],
      correct: 2,
      explain: "A grafitban delokalizált elektronok mozognak; a NaCl szilárdan rögzített ionokat tartalmaz.",
      retry: "Nézd át a rácstípusok vezetési táblázatát és a ko-09 kártyát."
    },
    {
      id: "ko-pre5", type: "text",
      q: "Egy mondatban: miért magas a víz forráspontja a H₂S-énél?",
      answer: "A vízmolekulák között erős hidrogénkötések alakulnak ki, amelyek szétbontásához sok energia kell; a H₂S-ben ilyen kölcsönhatás nincs.",
      keywords: ["hidrogénkötés", "víz", "H₂S", "energia"],
      explain: "A hidrogénkötés feltétele az O–H kötés; a kén elektronegativitása nem elég nagy hozzá.",
      retry: "Nézd át a hidrogénkötés feltételét a második leckében."
    }
  ],
  recall: [
    { id: "ko-r1", lessonId: "elso-rendu", q: "Mi jellemzi az ionkötést?", a: "Elektronátadás fém és nemfém között; ellentétes töltésű ionok elektrosztatikus vonzása.", accept: ["elektronátadás", "ionok vonzása", "fém + nemfém"] },
    { id: "ko-r2", lessonId: "elso-rendu", q: "Mi a datív kötés?", a: "Kovalens kötés, amelynél a közös elektronpárt csak az egyik atom adja (pl. NH₃ + H⁺ → NH₄⁺).", accept: ["egyik atom adja a párt", "NH4+", "NH₄⁺"] },
    { id: "ko-r3", lessonId: "elso-rendu", q: "Hogyan változik a kötés jellege az EN-különbséggel?", a: "0,4 alatt apoláris kovalens, 0,4–1,7 poláris kovalens, 1,7 felett nagyrészt ionos.", accept: ["0,4; 1,7", "kis ΔEN apoláris, nagy ΔEN ionos", "0.4 1.7"] },
    { id: "ko-r4", lessonId: "masodrendu", q: "Mikor alakul ki hidrogénkötés?", a: "Ha a H atom N-, O- vagy F-atomhoz kapcsolódik, és egy másik molekula N/O/F nemkötő elektronpárjához kerül közel.", accept: ["H és N/O/F", "H kapcsolódik N-hez, O-hoz vagy F-hez", "H–O, H–N, H–F"] },
    { id: "ko-r5", lessonId: "masodrendu", q: "Mi a három másodrendű kölcsönhatás erősségi sorrendben?", a: "Hidrogénkötés > dipólus–dipólus > diszperziós kölcsönhatás.", accept: ["hidrogén > dipólus > diszperzió", "H-kötés, dipólus, diszperzió"] },
    { id: "ko-r6", lessonId: "racsok", q: "Sorolj fel négy kristályrácstípust!", a: "Ionrács, atomrács, fémrács, molekularács.", accept: ["ionos, atomos, fémes, molekuláris", "ionrács atomrács fémrács molekularács"] },
    { id: "ko-r7", lessonId: "racsok", q: "Miért vezet a grafit, de nem a gyémánt?", a: "A grafit sp² rétegeiben delokalizált π-elektronok vannak; a gyémánt sp³ hálójában minden elektron kötésben van.", accept: ["delokalizált elektronok a grafitban", "sp2 vs sp3", "nincs szabad elektron a gyémántban"] },
    { id: "ko-r8", lessonId: "racsok", q: "Melyik rácstípus vezet olvadékban vagy oldatban?", a: "Az ionrács, mert az ionok szabaddá válnak.", accept: ["ionrács", "ionos", "sóoldat"] },
    { id: "ko-r9", lessonId: "kotes-szamitas", q: "Mi a négy lépés a szerkezet–tulajdonság érvelésben?", a: "Rácstípus → összetartó erő → következmény (tulajdonság) → indoklás a szerkezettel.", accept: ["rácstípus, erő, tulajdonság, indoklás", "négy lépéses módszer"] },
    { id: "ko-r10", lessonId: "kotes-szamitas", q: "Miért magasabb a MgO olvadáspontja a NaCl-énél?", a: "A Mg²⁺ és O²⁻ kétszeres töltésű, ezért erősebb a vonzás és nagyobb a rácsenergia.", accept: ["kétszeres töltés", "nagyobb rácsenergia", "Mg2+ O2-"] }
  ]
};
