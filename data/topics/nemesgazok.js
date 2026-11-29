/* Források:
   - helyi forrás (2.0: nem mellékelt) (2.2 Nemesgázok, 833–849. sor)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   Az elektronhéj-, ionizációsenergia- és rácstípus-alapok a #/tananyag/atomszerkezet és #/tananyag/kemiai-kotesek témakörökben vannak. */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["nemesgazok"] = {
  intro: "A nemesgázok a periódusos rendszer legjobban „kiszámítható” csoportja: teljes vegyértékhéjuk miatt alig reagálnak, és ebből egyenesen következnek a felhasználásaik is. A vizsgán nem hosszú reakciólista kell, hanem három dolog: a teljes elektronszerkezetből fakadó inert jelleg, a csoporton belüli trendek (méret, ionizációs energia, forráspont), és annak indoklása, hogy az adott gázt miért éppen arra használják.",

  meta: {
    level: "emelt",
    estimatedMinutes: 75,
    objectives: [
      "Helyezd el a nemesgázokat a periódusos rendszerben, és add meg elektronszerkezetüket.",
      "Magyázd meg a kis reakciókészséget a teljes vegyértékhéjjal.",
      "Értelmezd az atomméret, az ionizációs energia és a forráspont trendjét a csoportban.",
      "Kapcsold a hélium szuperfolyékony állapotát és az argon védőgáz-szerepét a szerkezethez.",
      "Sorold fel a gyakorlati felhasználásokat, és indokold őket a tulajdonságokkal."
    ],
    prerequisites: [
      { id: "atomszerkezet", title: "Atomszerkezet", why: "A vegyértékelektronok, az ionizációs energia és az atomméret trendje itt van részletesen." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A molekularács és a diszperziós kölcsönhatás magyarázza az alacsony forráspontokat." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A levegőben lévő argon tömegének kiszámításához kell a mol és a moláris tömeg." },
      { id: "gazok", title: "Gázok", why: "A térfogatszázalék és a moláris térfogat (24,5 dm³/mol, 25 °C) kapcsolódik ide." }
    ],
    overview: [
      "A 18. csoport (He, Ne, Ar, Kr, Xe, Rn) elemeinek vegyértékhéja teljes: ns²np⁶, illetve He-nél 1s².",
      "A teljes héj miatt nincs érvényes tendenciájuk elektron felvételére vagy leadására – ez az inert jelleg oka.",
      "Egyatomú gázok, molekularácsban csak diszperziós erők hatnak, ezért alacsony a forráspontjuk.",
      "Lefelé haladva nő az atomméret és a polarizálhatóság, csökken az ionizációs energia, nő a forráspont.",
      "A hélium 2,17 K alatt szuperfolyékony; az argont védőgázként használják hegesztéskor.",
      "Felhasználás: világítás, lézerek, hűtés, védőgáz, ballonok, merülőgáz-keverékek."
    ],
    route: [
      "1. Hely a periódusos rendszerben, elektronszerkezet, inert jelleg",
      "2. Trendek: atomméret, ionizációs energia, forráspont és számítás",
      "3. Felhasználás: világítás, lézer, hűtés, védőgáz, biztonság"
    ],
    sources: [
      { label: "Hivatalos követelmény – 2.2 Nemesgázok", path: "helyi forrás (2.0: nem mellékelt)", covers: "A teljes 2.2 fejezet, 833–849. sor" },
      { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nemesgázok szerkezete, tulajdonságai, felhasználása" },
      { label: "Hidrogén, nemesgázok – BME, Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elektronszerkezet, trendek, alkalmazások, hélium" },
      { label: "Jegyzetlap – nemesgázok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Tömör áttekintés és adatok" },
      { label: "Emelt érettségi kísérletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gázkisüléses kísérletek, lángfestéshez kapcsolódó megfigyelések" }
    ]
  },

  sections: [
    {
      id: "nemesgazok-l1",
      title: "A nemesgázok helye, elektronszerkezete és az inert jelleg",
      minutes: 16,
      objectives: [
        "Add meg a nemesgázok csoportját és elektronszerkezetét.",
        "Magyázd meg, miért kis a reakciókészségük a teljes vegyértékhéj miatt.",
        "Értelmezd az egyatomú gázok rácstípusát és alacsony forráspontját."
      ],
      prerequisites: ["atomszerkezet: vegyértékelektron, nemesgázszerkezet", "kémiai kötések: molekularács, diszperziós erő"],
      html: `
        <p>A nemesgázok a periódusos rendszer <b>18. csoportjában</b> (régi jelöléssel VIII/A, illetve 0. csoport) találhatók, a p-mező jobb szélén: He, Ne, Ar, Kr, Xe, Rn (és a mesterséges Og). A hélium kivételes: elektronszerkezete az s-mezőbe tartozik (1s²), de a tulajdonságai miatt ide, a 18. csoport tetejére sorolják. A periódusos rendszer és a mezők áttekintése: <a href="#/tananyag/atomszerkezet">Atomszerkezet</a>.</p>

        <h4>Elektronszerkezet – a teljes héj</h4>
        <div class="formula-block">
          He: 1s²<br>
          Ne: [He] 2s² 2p⁶<br>
          Ar: [Ne] 3s² 3p⁶<br>
          Kr: [Ar] 3d¹⁰ 4s² 4p⁶<br>
          Xe: [Kr] 4d¹⁰ 5s² 5p⁶<br>
          Rn: [Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶
        </div>
        <p>Közös sajátosság: a legkülső héj <b>teljes</b> (általános alakja <b>ns² np⁶</b>, héliumnál 1s²). Nyolc vegyértékelektron (oktett) esetén az atom energetikailag rendkívül stabil: nem „érdeke” elektront felvenni (nem tudna hova tenni), és elektron leadására is csak nagyon nagy energia árán lenne képes. Ezért nincs érvényes tendenciájuk sem ionképzésre, sem kötéslétesítésre – ez a <b>kis reakciókészség (inert jelleg)</b> szerkezeti oka. Ugyanerre a stabil konfigurációra törekszenek a más elemek atomjai is, amikor ionokat vagy kovalens kötéseket alkotnak: ez a <b>nemesgázszerkezet</b> (lásd: <a href="#/tananyag/atomszerkezet">Atomszerkezet</a>).</p>

        <h4>Halmazszerkezet és fizikai kép</h4>
        <div class="step-list">
          <div>1. A nemesgázok <b>egyatomú</b> gázok: nincs kétatomú molekulájuk, mert nincs miért kötniük egymáshoz.</div>
          <div>2. A rácspontokon egyedi atomok vannak, közöttük csak <b>diszperziós kölcsönhatás</b> hat (a rácstípusokról lásd: <a href="#/tananyag/kemiai-kotesek">Kémiai kötések</a>).</div>
          <div>3. Mivel ez a lehető leggyengébb másodrendű erő, az olvadás- és forráspontjuk rendkívül alacsony.</div>
          <div>4. Mind színtelen, szag- és íztelen, nem mérgező gázok (kivétel bizonyos hatások: lásd később a radont és a fullasztó hatást).</div>
        </div>
        <table class="mini-table">
          <tr><th>Gáz</th><th>Forráspont (°C, 101 kPa)</th><th>Megjegyzés</th></tr>
          <tr><td>He</td><td>−268,9</td><td>Nem szilárdul meg normál nyomáson; nyomás kell hozzá</td></tr>
          <tr><td>Ne</td><td>−246,1</td><td>Vörösesnarancs fény gázkisülésben</td></tr>
          <tr><td>Ar</td><td>−185,8</td><td>A levegő kb. 0,93 térfogat%-a</td></tr>
          <tr><td>Kr</td><td>−153,2</td><td>Erősen fénylő kisülési lámpák</td></tr>
          <tr><td>Xe</td><td>−108,1</td><td>Nagy intenzitású ívlámpák</td></tr>
        </table>
        <div class="callout"><b>Emelt szinten túl:</b> az „inert” nem abszolút. A xenon és a kripton képes reagálni a legnagyobb elektronvonzású fluorkal: XeF₂, XeF₄, KrF₂, illetve oxigénnel XeO₃ keletkezhet. Ezekben a nemesgáz oxidációs száma pozitív, mert a fluor csak elveszteni tudja az elektronját a kötésben. Ez a kivétel nem cáfolja a szabályt: minél lefelé haladunk a csoportban, annál kisebb az ionizációs energia, annál könnyebben „csalható ki” egy elektron. <span class="badge badge-brand">EMELT</span></div>
        <div class="callout"><b>Gyakori hiba:</b> a nemesgázokat gyakran „néma gáznak” vagy „nemesfémeknek” keverik a szóhasználatban. A helyes kémiai állítás: <b>kis reakciókészségű egyatomú gázok</b>, amelyek teljes vegyértékhéjjal rendelkeznek. Az „inert” jelző relatív, nem azt jelenti, hogy semmilyen körülmény között nem reagálnak.</div>
      `,
      commonMistakes: [
        { mistake: "A héliumot a 2. csoportba sorolják, mert két vegyértékelektronja van.", why: "Bár 1s² szerkezete van, tulajdonságai (teljes héj, inert jelleg, egyatomú gáz) alapján a 18. csoportba tartozik." },
        { mistake: "A nemesgázokat kétatomú molekuláknak írják (He₂, Ne₂).", why: "Teljes vegyértékhéjuk miatt nem alkotnak kovalens kötést; gázhalmazállapotban egyatomúak." },
        { mistake: "Azt állítják, hogy a nemesgázok semmilyen vegyületet nem alkotnak.", why: "A xenon és a kripton fluorkal és oxigénnel alkot vegyületet (pl. XeF₂, XeO₃); az inert jelleg csak relatív." }
      ],
      summary: [
        "A nemesgázok a 18. csoportban vannak; vegyértékhéjuk teljes: ns²np⁶, He-nél 1s².",
        "A teljes héj miatt nincs elektronfelvételi vagy -leadási tendenciájuk, ezért kis a reakciókészségük.",
        "Egyatomú gázok, molekularácsban gyenge diszperziós erőkkel, ezért alacsony a forráspontjuk.",
        "A xenon és a kripton kivételt mutat: XeF₂, XeF₄, KrF₂ is létezik."
      ],
      selfCheck: [
        "Mi a neon elektronszerkezete rövidített alakban?",
        "Miért nincs He₂ molekula?",
        "Milyen rácstípusú a szilárd argon, és milyen erők hatnak benne?",
        "Melyik nemesgáz alkot fluortartalmú vegyületet?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.2 Nemesgázok, Anyagszerkezet", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vegyérték-elektronszerkezet, rácstípus (834–838. sor)" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elektronszerkezet és inert jelleg" },
        { label: "Hidrogén, nemesgázok – BME", path: "helyi forrás (2.0: nem mellékelt)", covers: "Teljes héj, oktett, kivételek" }
      ]
    },

    {
      id: "nemesgazok-l2",
      title: "Trendek: atomméret, ionizációs energia, forráspont – és a hélium különlegessége",
      minutes: 22,
      objectives: [
        "Írd le az atomméret és az ionizációs energia trendjét a 18. csoportban, és indokold szerkezettel.",
        "Magyázd meg a forráspont növekedését a polarizálhatósággal.",
        "Számítsd ki egy gázkeverékben lévő nemesgáz tömegét térfogatszázalékból."
      ],
      prerequisites: ["nemesgazok-l1: elektronszerkezet, rácstípus", "atomszerkezet: ionizációs energia, atomméret trendje", "gázok: térfogatszázalék, Vm = 24,5 dm³/mol"],
      html: `
        <p>A trendek részletes magyarázata (magtöltés, árnyékolás, héjak száma) az <a href="#/tananyag/atomszerkezet">Atomszerkezet</a> témakörben van; itt csak alkalmazzuk őket a 18. csoportra.</p>

        <h4>1. Atomméret</h4>
        <p>A csoportban <b>fentről lefelé az atomméret nő</b>: minden lépésnél egy új elektronhéj épül ki, és a belső héjak árnyékolják a mag vonzását. A magtöltés ugyan nő, de a héjak számának növekedése dominál. Így a sorrend: He &lt; Ne &lt; Ar &lt; Kr &lt; Xe &lt; Rn.</p>

        <h4>2. Első ionizációs energia</h4>
        <p>Az ionizációs energia az az energia, amely egy elektron eltávolításához kell (lásd: <a href="#/tananyag/atomszerkezet">Atomszerkezet</a>). A nemesgázoké <b>a legnagyobb a periódusukban</b>, mert a teljes héj rendkívül stabil. A csoportban viszont <b>fentről lefelé csökken</b>, mert a nagyobb atomi méret és az erősebb árnyékolás miatt a legkülső elektron gyengébben kötődik.</p>
        <table class="mini-table">
          <tr><th>Gáz</th><th>I₁ (kJ/mol, kb.)</th><th>Forráspont (°C)</th></tr>
          <tr><td>He</td><td>2372</td><td>−268,9</td></tr>
          <tr><td>Ne</td><td>2081</td><td>−246,1</td></tr>
          <tr><td>Ar</td><td>1521</td><td>−185,8</td></tr>
          <tr><td>Kr</td><td>1351</td><td>−153,2</td></tr>
          <tr><td>Xe</td><td>1170</td><td>−108,1</td></tr>
        </table>
        <p>A két trend összekapcsolódik: aki könnyebben veszíti el az elektronját (kisebb I₁), annak a vegyületalkotási hajlama is nagyobb – ezért tud xeont fluorral oxidálni, míg a héliumot nem.</p>

        <h4>3. Forráspont és polarizálhatóság</h4>
        <div class="step-list">
          <div>1. A nemesgázokban csak diszperziós erők hatnak.</div>
          <div>2. Ezek erőssége az elektronfelhő <b>polarizálhatóságával</b> nő: minél nagyobb az atom, annál könnyebben torzul az elektronfelhő.</div>
          <div>3. Lefelé haladva ezért <b>nő a forráspont</b>, annak ellenére, hogy a gáz egyre nehezebb.</div>
          <div>4. A hélium sajátossága: kritikus hőmérséklete kb. 5,2 K (−267,9 °C), ezért <b>normál nyomáson nem szilárdítható meg</b>; kb. 2,5 MPa nyomás kell hozzá.</div>
        </div>

        <h4>A hélium szuperfolyékony állapota <span class="badge badge-brand">EMELT</span></h4>
        <p>Ha a folyékony héliumot <b>2,17 K (kb. −271 °C)</b> alá hűtjük, átmenetet mutat: <b>szuperfolyékony</b> állapotba kerül (ezt a hőmérsékletet <b>lambda-pontnak</b> nevezik). Ilyenkor viszkozitása gyakorlatilag <b>nulla</b>, ezért:</p>
        <ul>
          <li>képes <b>felfelé folyni</b> az edény falán, és „kiszivárogni” a nyitott tartályból;</li>
          <li>rendkívül nagy a <b>hővezetőképessége</b>, ezért nem keletkeznek benne buborékok – a forrás nyugodt;</li>
          <li>filmet alkot a felületeken, és minden repedésen átjut, ezért a szuperfolyékony hélium tárolása speciális szigetelést igényel.</li>
        </ul>
        <p>Jelentősége: a alacsony hőmérsékletű fizika (szupravezetés, kvantumfolyadékok) alapjelensége, és a hélium hűtőközegként való használatánál (pl. MRI-mágnesek) is figyelembe kell venni. A projektben rendelkezésre álló forrás a lambda-pont pontos értékét nem mindenhol egyformán adja meg; a hivatalos követelmény a szuperfolyékony állapot <i>tényének és értelmezésének</i> ismeretét kéri.</p>

        <h4>Kidolgozott példa – argon a levegőben</h4>
        <p>A levegőt 25 °C-on és 101 kPa-on 100 dm³ térfogatban vizsgáljuk. Az argon térfogataránya 0,93%. Mennyi argon van ebben a levegőben anyagmennyiségben és tömegben? (M(Ar) = 39,95 g/mol; V<sub>m</sub> = 24,5 dm³/mol.)</p>
        <div class="step-list">
          <div><b>Adatok:</b> V(levegő) = 100 dm³; φ(Ar) = 0,93% = 0,0093; V<sub>m</sub> = 24,5 dm³/mol; M(Ar) = 39,95 g/mol.</div>
          <div><b>Összefüggések:</b> V(Ar) = φ(Ar) · V(levegő); n = V/V<sub>m</sub>; m = n · M.</div>
          <div><b>Rendezés:</b> először a parciális térfogat, utána az anyagmennyiség, végül a tömeg.</div>
          <div><b>Behelyettesítés:</b> V(Ar) = 0,0093 · 100 dm³ = 0,93 dm³; n(Ar) = 0,93 / 24,5 = 0,0380 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> dm³/(dm³/mol) = mol; mol · g/mol = g. ✔</div>
          <div><b>Tömeg és kerekítés:</b> m(Ar) = 0,0380 · 39,95 = 1,518 g ≈ <b>1,52 g</b>.</div>
          <div><b>Értelmezés:</b> minden 100 dm³ levegőben kb. 1,5 g argon van – ezért nyerik belőle iparilag folyékony levegő frakcionált desztillációjával.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a térfogatszázalékot közvetlenül anyagmennyiség-százaléknak tekintik. Gázoknál azonos hőmérséklet és nyomás mellett a térfogatarány = az anyagmennyiség-arány (Avogadro törvénye), de a számításhoz előbb V<sub>m</sub>-vel kell molra váltani.</div>
      `,
      commonMistakes: [
        { mistake: "A nemesgázok ionizációs energiáját „alacsonynak” tartják, mert nem reagálnak.", why: "A kis reakciókészség épp a NAGY ionizációs energiából fakad: nehéz belőlük elektront kivenni." },
        { mistake: "A forráspontot a moláris tömeggel magyarázzák, és azt várják, hogy a nehezebb hélium forrna legmagasabban.", why: "A diszperziós erőt a polarizálhatóság (elektronfelhő mérete) szabja meg, nem közvetlenül a tömeg; épp fordítva: a nagyobb Xe forráspontja magasabb." },
        { mistake: "A héliumot normál nyomáson szilárdítják meg a szuperfolyékonyság vizsgálatához.", why: "A hélium normál nyomáson nem szilárdul meg; a szuperfolyékony állapot is folyékony fázis, 2,17 K alatt, nyomás alatt tartva." }
      ],
      summary: [
        "A csoportban lefelé az atomméret nő, az ionizációs energia csökken.",
        "A forráspont nő, mert a nagyobb elektronfelhő erősebb diszperziós kölcsönhatást ad.",
        "A hélium 2,17 K alatt szuperfolyékony: viszkozitása gyakorlatilag 0, kiváló hővezető.",
        "100 dm³ levegő 0,93 térfogat%-a argon = 0,93 dm³ = 0,0380 mol ≈ 1,52 g."
      ],
      selfCheck: [
        "Miért nő az atomméret a nemesgázok csoportjában lefelé?",
        "Melyik nemesgáznak a legnagyobb az első ionizációs energiája?",
        "Miért magasabb a xenon forráspontja a neonénál?",
        "Mi történik a folyékony héliummal 2,17 K alatt?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.2 Tulajdonságok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakciókészség magyarázata, trendek értelmezése (839–849. sor)" },
        { label: "Hidrogén, nemesgázok – BME, Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Atomméret, ionizációs energia, szuperfolyékony hélium" },
        { label: "Jegyzetlap – nemesgázok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Adatok és trendek gyors áttekintése" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Folyékony levegő frakcionált desztillációja" }
      ]
    },

    {
      id: "nemesgazok-l3",
      title: "Felhasználás: világítás, lézer, hűtés, védőgáz",
      minutes: 18,
      objectives: [
        "Párosítsd a nemesgázokat a felhasználási területeikkel, és indokold a választást.",
        "Magyázd meg az argon védőgáz-szerepét a hegesztés során.",
        "Ismerd a radon mint radioaktív nemesgáz kockázatát."
      ],
      prerequisites: ["nemesgazok-l1: inert jelleg", "nemesgazok-l2: trendek, hélium", "kémiai átalakulások: oxidáció levegőn"],
      html: `
        <p>A nemesgázok felhasználása szinte mindig két tulajdonságra épül: <b>(1)</b> nem reagálnak a környezetükkel, <b>(2)</b> gázkisülésben jellegzetes színű fényt adnak, illetve rendkívül alacsony hőmérsékleten is folyékonyak maradnak. A követelmény az információk értelmezését kéri, ezért minden alkalmazásnál a <b>miértet</b> is mondjuk.</p>

        <h4>1. Világítás és gázkisülés</h4>
        <p>A gázkisülési csőben az elektronok ütköznek a gáz atomjaival, gerjesztik őket; a visszatéréskor kibocsátott fény <a href="#/tananyag/atomszerkezet">színképe</a> elemre jellemző.</p>
        <table class="mini-table">
          <tr><th>Gáz</th><th>Felhasználás</th><th>Indoklás</th></tr>
          <tr><td>Ne</td><td>neonreklám, jelzőfények, He–Ne lézer (632,8 nm, vörös)</td><td>Jellegzetes vörösesnarancs kisülési szín, stabil gerjesztés</td></tr>
          <tr><td>Ar</td><td>izzólámpák töltőgáza, fénycsövek (higannyal együtt)</td><td>Inert, nem oxidálja az izzószálat; jó a hővezetése kis nyomáson</td></tr>
          <tr><td>Kr</td><td>nagy intenzitású fotóvillanók, KrF-excimer lézer (248 nm)</td><td>Sűrű gáz, erős kisülés, rövid hullámhosszú lézerfény</td></tr>
          <tr><td>Xe</td><td>ívlámpák (autók, vetítők), röntgencsövek, űrhajók ionhajtása</td><td>Nagy sűrűség, erős fény, inert közeg</td></tr>
        </table>
        <p>A <b>lézer</b> működése a gerjesztett atomok rendezett fénykibocsátásán alapul; a hélium–neon lézerben a hélium adja át az energiát a neon atomjainak, ezért kell a két gáz keveréke.</p>

        <h4>2. Argon védőgáz a hegesztésben <span class="badge badge-brand">EMELT</span></h4>
        <div class="step-list">
          <div>1. Magas hőmérsékleten a felolvadt fém gyorsan reagál a levegő oxigénjével és nitrogénjével: oxidok, nitridek keletkeznek, a varrat törékeny lesz.</div>
          <div>2. A hegesztési tartományt <b>argongázzal</b> árnyékoljuk, amely kiszorítja a levegőt.</div>
          <div>3. Az argon <b>teljes vegyértékhéja miatt még izzási hőmérsékleten sem reagál</b> a fémmel, ezért tiszta varrat keletkezik.</div>
          <div>4. A CO₂ szintén használható védőgázként, de részben bomlik, és oxidáló hatása miatt csak bizonyos fémeknél alkalmas; a legtöbb nemesfém és ötvözet (pl. alumínium, titán, rozsdamentes acél) esetén az argon a biztos választás.</div>
        </div>
        <p>Ugyanez az elv az izzólámpában, a élelmiszer-csomagolásban („védőgázos csomagolás”), az ablakok két rétege között és a laborok inert atmoszférájában is megjelenik.</p>

        <h4>3. Hűtés, ballonok, merülés</h4>
        <ul>
          <li><b>Hélium:</b> folyékony hélium (forráspontja −268,9 °C) kb. 4,2 K-en hűti az MRI és részecskegyorsítók szupravezető mágneseit; gázként nem gyúlékony, ezért rakéta- és ballongáz (a hidrogén helyettesítésére), továbbá hélium–oxigén keverék (heliox) mélytengeri merüléshez, hogy elkerüljék a nitrogénnarkózist.</li>
          <li><b>Neon:</b> folyékony neon kb. 27 K-en hűt, de drága és ritka, ezért csak speciális célokra használják.</li>
          <li><b>Nitrogén</b> (nem nemesgáz!) szintén gyakori védő- és hűtőgáz – ezt ne keverjük össze a nemesgázokkal.</li>
        </ul>
        <div class="callout"><b>Biztonság:</b> a hélium és az argon <b>fullasztó hatású</b>, mert kiszorítja az oxigént, noha maguk nem mérgezők. A gáztartályokat nem szabad belélegezni, zárt térben a szivárgás veszélyes. A <b>radon (Rn)</b> ezzel szemben radioaktív (α-bomlás), és a talajból, építőanyagokból a házakba szivároghat – ez a második leggyakoribb tüdőrák-okozó tényező a dohányzás után, ezért a radonmérés és a szellőztetés fontos.</div>
        <p>A gázok keverékének és sűrűségének számításai: <a href="#/tananyag/gazok">Gázok</a>. Az ionizációs energia és a gerjesztés: <a href="#/tananyag/atomszerkezet">Atomszerkezet</a>.</p>
      `,
      commonMistakes: [
        { mistake: "Az argont azért használják hegesztéskor, mert „jól vezeti a hőt”.", why: "A fő ok az inert jelleg: a teljes vegyértékhéj miatt nem oxidálja a forró fémet, így a varrat tiszta marad." },
        { mistake: "A héliumot éghetőnek tartják, és ezért használják ballonokban.", why: "A hélium nem gyúlékony (ellentétben a hidrogénnel); azért biztonságos, mert inert és könnyebb a levegőnél." },
        { mistake: "A radont ártalmatlannak tartják, mert nemesgáz.", why: "A radon radioaktív (α-sugárzó), belégzéssel veszélyes; az inert kémiai jelleg nem zárja ki a radioaktivitást." }
      ],
      summary: [
        "A gázkisülés színe elemre jellemző: Ne vörösesnarancs, Xe erős fehér fény, Kr rövid hullámhosszú lézer.",
        "Az argon azért védőgáz, mert még magas hőmérsékleten sem reagál a fémfelülettel.",
        "A folyékony hélium a leghidegebb hűtőközeg; gázként nem ég, ezért ballonokhoz és merüléshez jó.",
        "A radon radioaktív nemesgáz; a nemesgázok általában fullasztó hatásúak, ezért a belégzésüket kerülni kell."
      ],
      selfCheck: [
        "Miért használnak argont a hegesztés védőgázaként?",
        "Melyik nemesgázt használnak vörös He–Ne lézerben?",
        "Miért nem szabad héliumgázt belélegezni a tartályból?",
        "Miért veszélyes a radon a házakban?"
      ],
      sources: [
        { label: "Hivatalos követelmény – Egyéb gondolkodási művelet", path: "helyi forrás (2.0: nem mellékelt)", covers: "Előfordulás, ipari előállítás, felhasználás értelmezése (844–849. sor)" },
        { label: "Szervetlen kémia 11.", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nemesgázok alkalmazásai, folyékony levegő" },
        { label: "Hidrogén, nemesgázok – BME, Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Világítás, lézer, hűtés, védőgáz" },
        { label: "Jegyzetlap – nemesgázok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Felhasználási területek" }
      ]
    }
  ],

  examTips: [
    "A „miért inert?” kérdésre mindig a teljes vegyértékhéjjal válaszolj: ns²np⁶ (He: 1s²) → nincs elektronfelvételi vagy -leadási tendencia.",
    "A trendeket párosítsd: lefelé atomméret ↑, ionizációs energia ↓, polarizálhatóság ↑, forráspont ↑.",
    "A magas ionizációs energia nem ellentmondás a kis reakciókészséggel – pontosan az oka.",
    "A forráspontot a diszperziós erővel indokold, ne a molekulatömeggel önmagában.",
    "A hélium két különlegességét külön tanuld: normál nyomáson nem szilárdul meg, és 2,17 K alatt szuperfolyékony.",
    "Az argon hegesztési szerepénél a magas hőmérsékletet és a levegő kiszorítását is említsd.",
    "A xenon/kripton vegyületei (XeF₂, KrF₂) emelt szintű kivételek – az „inert” relatív.",
    "A nemesgázok fullasztó hatásúak, a radon pedig radioaktív: ez két külön biztonsági szempont."
  ],

  keyTerms: [
    { term: "nemesgáz", def: "A 18. csoport egyatomú, színtelen gáza teljes vegyértékhéjjal és kis reakciókészséggel." },
    { term: "teljes vegyértékhéj", def: "Az ns²np⁶ (héliumnál 1s²) stabil elektronelrendezés, amelyet más atomok is elérni törekszenek." },
    { term: "inert jelleg", def: "Kis kémiai reakciókészség; oka a teljes héj és a nagy ionizációs energia." },
    { term: "oktett", def: "Nyolc vegyértékelektron a legkülső héjon; a nemesgázszerkezet alapja." },
    { term: "diszperziós kölcsönhatás", def: "A leggyengébb másodrendű erő, amely pillanatnyi dipólusokból keletkezik; a nemesgázokban ez tartja össze a halmazt." },
    { term: "polarizálhatóság", def: "Az elektronfelhő torzíthatósága; növekedésével erősebb a diszperziós erő és magasabb a forráspont." },
    { term: "ionizációs energia", def: "Egy elektron eltávolításához szükséges energia (kJ/mol); a nemesgázoké a legnagyobb a periódusban." },
    { term: "kritikus hőmérséklet", def: "Az a hőmérséklet, amely felett a gáz nyomással sem cseppfolyósítható; a héliumé kb. 5,2 K." },
    { term: "szuperfolyékony állapot", def: "A folyékony hélium 2,17 K alatti állapota gyakorlatilag zéró viszkozitással és rendkívül nagy hővezetőképességgel." },
    { term: "lambda-pont", def: "A hélium szuperfolyékony átmenetének hőmérséklete, kb. 2,17 K." },
    { term: "védőgáz", def: "Inert gáz, amely kiszorítja a levegőt és megakadályozza a felület oxidációját (pl. argon a hegesztésnél)." },
    { term: "gázkisülés", def: "Elektromos áram hatására a gáz atomjainak gerjesztése, majd jellemző színű fény kibocsátása." },
    { term: "excimer lézer", def: "Gerjesztett dimerből (pl. KrF) működő lézer, amely rövid hullámhosszú, erős fényt ad." },
    { term: "radon", def: "Radioaktív nemesgáz (α-bomlás), amely a talajból a épületekbe szivároghat és belégzéssel árt." }
  ],

  flashcards: [
    { id: "ng-01", q: "Melyik csoportban vannak a nemesgázok?", a: "A 18. csoportban (régi jelöléssel VIII/A vagy 0. csoport)." },
    { id: "ng-02", q: "Mi a neon rövidített elektronszerkezete?", a: "[He] 2s² 2p⁶, azaz 8 vegyértékelektron." },
    { id: "ng-03", q: "Miért inert a hélium?", a: "Az 1s² teljes héj miatt nincs elektronfelvételi vagy -leadási tendenciája, és nagy az ionizációs energiája." },
    { id: "ng-04", q: "Milyen rácstípusú a szilárd argon?", a: "Molekularács (pontosabban atomos molekularács): egyatomú részecskék, csak diszperziós erőkkel." },
    { id: "ng-05", q: "Hogyan változik az atomméret a nemesgázok csoportjában lefelé?", a: "Nő, mert új elektronhéj épül ki és nő az árnyékolás." },
    { id: "ng-06", q: "Hogyan változik az ionizációs energia lefelé?", a: "Csökken, mert a távolabbi elektronokat gyengébben vonzza a mag." },
    { id: "ng-07", q: "Miért nő a forráspont He-től Xe-ig?", a: "A nagyobb elektronfelhő jobban polarizálható, ezért erősebb a diszperziós kölcsönhatás." },
    { id: "ng-08", q: "Mi a hélium lambda-pontja?", a: "Kb. 2,17 K; alatta a folyékony hélium szuperfolyékony." },
    { id: "ng-09", q: "Milyen a szuperfolyékony hélium viszkozitása?", a: "Gyakorlatilag zéró: falakon felfelé folyik, és kiszivárog a nyitott edényből." },
    { id: "ng-10", q: "Miért nem szilárdítható meg a hélium normál nyomáson?", a: "Mert a kritikus hőmérséklete kb. 5,2 K; nyomás növelése (kb. 2,5 MPa) kell a megszilárdításhoz." },
    { id: "ng-11", q: "Melyik nemesgáz ad vörösesnarancs fényt kisülésben?", a: "A neon; ezért használják neonreklámokban." },
    { id: "ng-12", q: "Miért jó az argon hegesztő védőgáznak?", a: "Kiszorítja a levegőt, és még magas hőmérsékleten sem reagál a fémfelülettel." },
    { id: "ng-13", q: "Melyik nemesgáz hűti az MRI-mágneseket?", a: "A folyékony hélium (kb. 4,2 K-en)." },
    { id: "ng-14", q: "Milyen lézerben használnak héliumot és neont?", a: "He–Ne lézerben; a hélium gerjeszti a neont, amely 632,8 nm-es vörös fényt ad." },
    { id: "ng-15", q: "Melyik nemesgáz radioaktív?", a: "A radon (Rn), amely α-bomlással bomlik le és belégzéssel veszélyes." },
    { id: "ng-16", q: "Alkotnak-e a nemesgázok vegyületeket?", a: "Igen, emelt szinten: XeF₂, XeF₄, KrF₂, XeO₃ – főleg a nehézebb, kisebb ionizációs energiájú gázok." },
    { id: "ng-17", q: "Hány térfogat% argon van a levegőben?", a: "Kb. 0,93 térfogat%." }
  ],

  experiments: [
    {
      id: "ng-exp1",
      title: "Nemesgázok kisülési színképe – gázkisülési csövek",
      goal: "A nemesgázok gerjesztéséből származó, elemre jellemző fény színük megfigyelése és azonosítása.",
      tools: "He, Ne, Ar, Kr, Xe gázzal töltött kisülési csövek vagy „színképcsövek”, nagyfeszültségű tápegység, optikai rács/CD, sötét szoba, védőszemüveg.",
      steps: [
        "A csöveket egyenként bekötjük a nagyfeszültségű forrásra a tanár utasítása szerint.",
        "Sötét helyiségben megfigyeljük az egyes gázok kisülésének színét.",
        "Optikai rács segítségével szétválasztjuk a fényt, és leírjuk a legintenzívebb vonalak színét.",
        "A megfigyelt színeket összehasonlítjuk a periódusos rendszer adataival."
      ],
      observation: "A neon élénk vörösesnarancs, a hélium sárgás, az argon ibolyás-kékes, a xenon kékesfehér, a kripton fehér/zöldes fényt ad; a ráccsal éles vonalak láthatók.",
      explanation: "A gáz atomjait az elektronütközések gerjesztik; a visszatéréskor kibocsátott foton energiája az energiaszintek különbségéből származik. Mivel a szerkezet elemre jellemző, a színkép is az (lásd: Atomszerkezet).",
      equation: "ΔE = h · ν = h · c / λ",
      variables: "Független: a csőben lévő nemesgáz fajtája; függő: a kisülés színe és a színképvonalak helye.",
      control: "Kontroll: azonos áramerősség és nyomás, azonos megfigyelési távolság; a csöveket nem cseréljük fel.",
      level: "bemutato",
      reqLink: "2.2 Nemesgázok – előfordulás, felhasználás, mindennapi jelenségek értelmezése",
      safety: "BEMUTATÓ – OTTHON NEM VÉGEZHETŐ! Nagyfeszültségű berendezés, csak tanár kezelheti. A csövek melegedhetnek és összetörhetnek; védőszemüveg kötelező, a csöveket nem szabad kézzel érinteni üzem közben. Otthoni kivitelezése tilos.",
      video: { search: "nemesgázok kisülési csövek színe Neon Argon Xenon kísérlet" }
    },
    {
      id: "ng-exp2",
      title: "Héliummal és levegővel töltött ballon – sűrűség és felhajtóerő",
      goal: "A hélium kis sűrűségének és inert voltának szemléltetése a levegővel töltött ballonhoz képest.",
      tools: "Két azonos, vékony falú partyballon (egyik héliummal, másik levegővel töltve), cérna, mérleg (opcionális), tégely vagy szék.",
      steps: [
        "A két ballont azonos méretre fújjuk fel, és azonos hosszú cérnával kötjük meg.",
        "Engedjük el őket egyszerre, és figyeljük, melyik emelkedik, melyik esik le.",
        "Mérleg segítségével hasonlítsuk össze a tömegüket (opcionális).",
        "A kísérlet után a ballonokat összegyűjtjük és a héliumot szabályosan engedjük ki."
      ],
      observation: "A héliummal töltött ballon felfelé emelkedik, a levegővel töltött leesik; a héliumballon könnyebb, mert M(He) = 4,00 g/mol, szemben a levegő kb. 29 g/moljával.",
      explanation: "A felhajtóerő a kiszorított levegő súlyával egyenlő (Arkhimész-törvény). Mivel a ballonban lévő hélium sokkal könnyebb, a felhajtóerő nagyobb a ballon összsúlyánál, ezért emelkedik. A hélium emellett nem gyúlékony, ezért biztonságosabb a hidrogénnél.",
      equation: "ρ = M/Vm; M(He) = 4,00 g/mol, M(levegő) ≈ 29 g/mol",
      variables: "Független: a ballonban lévő gáz (He vagy levegő); függő: a ballon mozgása és tömege.",
      control: "Kontroll: a levegővel töltött, egyforma ballon és azonos környezeti hőmérséklet.",
      level: "otthon",
      reqLink: "2.2 Nemesgázok – felhasználás: hélium ballonokban, hűtésben",
      safety: "Otthon is csak kis, kereskedelmi forgalomban kapható héliumpalackból töltsünk ballont felnőtt felügyeletével. A héliumot TILOS belélegezni (fulladásveszély, hangkárosodás), a ballont nem szabad szabadon engedni, és a palackot nem szabad gyermekek kezébe adni. A ballon darabjait összegyűjtjük (környezetvédelem).",
      video: { search: "hélium ballon levegő ballon sűrűség kísérlet gyerekeknek" }
    },
    {
      id: "ng-exp3",
      title: "Argon védőgáz hatása – hegesztési bemutató",
      goal: "Annak szemléltetése, hogy az argon kiszorítja a levegőt és megvéd a forró fémet az oxidációtól.",
      tools: "Kis hegesztőkészülék (TIG/ MIG), argonpalack nyomáscsökkentővel, két fémlemez (pl. alumínium és acél), védőszemüveg, hegesztőkesztyű, szellőztetés.",
      steps: [
        "Az egyik lemezt argon védőgáz alatt, a másikat védőgáz nélkül hegesztjük rövid ideig (csak bemutató keretében).",
        "A varratokat lehűlés után összehasonlítjuk színük és felületük alapján.",
        "Figyeljük, hogy a védőgáz nélküli varraton oxidréteg, illetve koromosodás keletkezik-e.",
        "Magyarázzuk a különbséget a teljes vegyértékhéj alapján."
      ],
      observation: "Argon alatt fényes, tiszta a varrat; védőgáz nélkül sötét, oxidos, egyenetlen felület jön létre, különösen alumíniumnál.",
      explanation: "A forró fém reagál a levegő O₂-vel és N₂-vel. Az argon nem reagál, mert teljes a vegyértékhéja, ezért inert burkot képez a hegesztési medence fölött.",
      equation: "2Mg + O₂ → 2MgO (védőgáz nélkül); Ar: nem reagál",
      variables: "Független: a védőgáz jelenléte; függő: a varrat felületi megjelenése és oxidáltsága.",
      control: "Kontroll: azonos fém, azonos áram és hegesztési idő, csak a védőgáz hiányzik.",
      level: "bemutato",
      reqLink: "2.2 Nemesgázok – argon védőgáz, felhasználás értelmezése",
      safety: "BEMUTATÓ – OTTHON NEM VÉGEZHETŐ! Csak képzett hegesztő/tanár, szellőztetett műhely, védőszemüveg, kesztyű, tűzveszélyes anyagok eltávolítása. A sűrített argonpalackot rögzíteni kell; a gáz fullasztó hatású, zárt térben tilos használni. Otthoni kivitelezése tilos.",
      video: { search: "argon védőgáz hegesztés TIG bemutató kísérlet" }
    }
  ],

  practice: [
    {
      id: "ng-p1", type: "mcq",
      q: "Melyik a helyes elektronszerkezet a neon atomjára?",
      options: ["[He] 2s² 2p⁴", "[He] 2s² 2p⁶", "[Ne] 3s² 3p⁶", "1s² 2s² 2p⁵"],
      correct: 1,
      explain: "A neon rendszáma 10: 1s² 2s² 2p⁶, rövidítve [He] 2s² 2p⁶ – teljes a második héj.",
      retry: "Összesen 10 elektron: 2 az 1s-en, 2 a 2s-en, 6 a 2p-n."
    },
    {
      id: "ng-p2", type: "mcq",
      q: "Mi a nemesgázok kis reakciókészségének fő oka?",
      options: ["Nagy az atomméretük", "Teljes a vegyértékhéjuk", "Kicsi az ionizációs energiájuk", "Kétatomú molekulákat alkotnak"],
      correct: 1,
      explain: "A teljes ns²np⁶ héj energetikailag stabil: nincs tendencia elektron felvételére vagy leadására. Az ionizációs energia épp nagy, és a gázok egyatomúak.",
      retry: "Gondolj a vegyértékelektronok számára: 8 (He: 2) – ez teljes héjat jelent."
    },
    {
      id: "ng-p3", type: "mcq",
      q: "Melyik állítás igaz a nemesgázok csoportjára?",
      options: ["Lefelé csökken az atomméret", "Lefelé nő az ionizációs energia", "Lefelé csökken az ionizációs energia és nő a forráspont", "A hélium forráspontja a legmagasabb"],
      correct: 2,
      explain: "Lefelé új héjépül, ezért nő a méret és a polarizálhatóság (magasabb forráspont), miközben az ionizációs energia csökken.",
      retry: "A héjak száma nő, a legkülső elektron egyre távolabb van – mi történik a vonzással?"
    },
    {
      id: "ng-p4", type: "mcq",
      q: "Miért használnak argont a hegesztés során?",
      options: ["Mert égést támaszt alá", "Mert kiszorítja a levegőt és nem reagál a forró fémfelülettel", "Mert olcsóbb, mint a levegő", "Mert vezeti az áramot"],
      correct: 1,
      explain: "Az argon inert: még magas hőmérsékleten sem oxidálja a fémet, így a varrat tiszta marad.",
      retry: "A teljes vegyértékhéj miatt nem lép kölcsönhatásba a fémfelülettel."
    },
    {
      id: "ng-p5", type: "numeric",
      q: "Egy 250 dm³-es levegőmintában az argon térfogataránya 0,93%. Mekkora tömegű argont tartalmaz? (Vm = 24,5 dm³/mol; M(Ar) = 39,95 g/mol)",
      answer: 3.79,
      unit: "g",
      tolerance: 0.05,
      steps: [
        "Adatok: V(levegő) = 250 dm³; φ(Ar) = 0,0093; Vm = 24,5 dm³/mol; M(Ar) = 39,95 g/mol.",
        "Összefüggés: V(Ar) = φ · V(levegő); n = V/Vm; m = n·M.",
        "Behelyettesítés: V(Ar) = 0,0093 · 250 = 2,325 dm³; n(Ar) = 2,325/24,5 = 0,0949 mol.",
        "Mértékegység: dm³/(dm³/mol) = mol; mol·g/mol = g.",
        "m(Ar) = 0,0949 · 39,95 = 3,791 g ≈ 3,79 g.",
        "Értelmezés: ez a mennyiség iparilag folyékony levegő frakcionálásával nyerhető ki."
      ],
      explain: "A térfogatszázalékot először térfogatra, majd Vm-vel anyagmennyisége, végül M-mel tömegre váltjuk.",
      retry: "Ne felejtsd el a 0,93%-ot 0,0093-ként behelyettesíteni!"
    },
    {
      id: "ng-p6", type: "numeric",
      q: "Mekkora térfogatú 0,250 mol héliumgáz 25 °C-on, 101 kPa-on? (Vm = 24,5 dm³/mol)",
      answer: 6.13,
      unit: "dm³",
      tolerance: 0.02,
      steps: [
        "Adatok: n(He) = 0,250 mol; Vm = 24,5 dm³/mol.",
        "Összefüggés: V = n · Vm.",
        "Behelyettesítés: V = 0,250 mol · 24,5 dm³/mol.",
        "Mértékegység: mol · dm³/mol = dm³.",
        "V = 6,125 dm³ ≈ 6,13 dm³.",
        "Értelmezés: kb. 6 liter gáz, tehát egy kisebb ballon töltésére elég."
      ],
      explain: "A gáz térfogatát egy mólra vonatkozó térfogattal szorozzuk; a hélium viselkedése ideális gázként jól közelíthető.",
      retry: "V = n · 24,5 – a hőmérséklet 25 °C, ezért nem 22,4."
    },
    {
      id: "ng-p7", type: "text",
      q: "Magyarázd meg, miért folyik felfelé a folyékony hélium az edény falán 2,17 K alatt!",
      answer: "2,17 K (lambda-pont) alatt a folyékony hélium szuperfolyékony állapotba kerül. Ilyenkor a viszkozitása gyakorlatilag zéró, ezért a folyadék súrlódás nélkül áramlik, és a felületi filmként az edény falán felfelé, majd a szélen lefelé folyik. A rendkívül nagy hővezetőképesség miatt a hő egyenletesen terjed, ezért nem keletkeznek buborékok sem.",
      keywords: ["szuperfolyékony", "lambda-pont", "viszkozitás", "zéró", "falfelület"],
      accept: ["A hélium 2,17 K alatt viszkozitása nulla, ezért kúszik felfelé a falon.", "Szuperfolyékony, filmként folyik."],
      explain: "A jelenség kvantummechanikai eredetű; vizsgálatra a folyékony hélium sajátos állapotát kell ismerni.",
      retry: "Keresd a szuperfolyékonyság fogalmát és a lambda-pontot."
    },
    {
      id: "ng-p8", type: "text",
      q: "Kísérletértelmezés: két kisülési csőben egyik esetben neon, másik esetben argon van. Az egyik élénk vörösesnarancs fényt ad, a másik halvány ibolyáskéket. Melyik cső melyik gázt tartalmazza, és miért más a szín?",
      answer: "A vörösesnarancs fény a neoné, az ibolyáskék az argoné. A kisülés során az elektronok gerjesztik a gáz atomjait; a gerjesztett elektronok alapállapotba visszatérve pontosan az energiaszintek különbségének megfelelő energiájú fotont bocsátanak ki. Mivel a két atom energiaszintjei különböznek, a kibocsátott fény hullámhossza – és így a látható szín – is eltér. Ezért használnak neont a vörös reklámfeliratokban.",
      keywords: ["neon vörös", "argon ibolyás", "gerjesztés", "energiaszint", "foton"],
      accept: ["A neon ad vöröset, az argon kéket.", "A szín az atom energiaszintjeitől függ."],
      explain: "A gázkisüléses fény nem folytonos színkép, hanem az adott elemre jellemző vonalakból áll.",
      retry: "Kapcsold össze a gerjesztést és a visszatéréskor kibocsátott foton energiáját (ΔE = h·ν)."
    },
    {
      id: "ng-p9", type: "text",
      qHtml: "<table class='mini-table'><tr><th>Tulajdonság</th><th>Ismeretlen gáz</th></tr><tr><th>Színkép</th><td>vörösesnarancs kisülés</td></tr><tr><th>Forráspont</th><td>−246,1 °C</td></tr><tr><th>I₁</th><td>2081 kJ/mol</td></tr><tr><th>Moláris tömeg</th><td>20,18 g/mol</td></tr></table>",
      q: "Összetett feladat: Egy ismeretlen, színtelen, egyatomú gáz adatait lásd a táblázatban. Azonosítsd a gázt, írd fel az elektronszerkezetét, magyarázd meg a nagy ionizációs energiát, és döntsd el, alkalmas-e védőgáznak magas hőmérsékletű fémfeldolgozásra!",
      answer: "A gáz a neon (Ne): M = 20,18 g/mol, forráspontja −246,1 °C, vörösesnarancs kisülési színe van. Elektronszerkezete 1s² 2s² 2p⁶, rövidítve [He] 2s² 2p⁶. A második elektronhéj teljes (oktett), ezért nagy az ionizációs energiája és kicsi a reakciókészsége. Mivel inert, elvileg alkalmas védőgáznak, de a gyakorlatban az argon olcsóbb és könnyebben hozzáférhető (a levegő 0,93%-a), ezért azt használják hegesztéshez; a neont főleg világításra és lézerekre tartják fenn.",
      keywords: ["neon", "[He] 2s² 2p⁶", "teljes héj", "nagy ionizációs energia", "argon olcsóbb"],
      accept: ["Neon, 1s²2s²2p⁶, inert.", "A gáz a Ne; védőgáz lehet, de argon gazdaságosabb."],
      explain: "Az azonosításhoz a moláris tömeget, a forráspontot és a kisülési színt együtt kell használni; az indoklás a teljes héjra épül.",
      retry: "Keresd meg a 20 g/mol körüli nemesgázt a periódusos rendszerben, és nézd meg a kisülési színét."
    }
  ],

  pretest: [
    {
      id: "ng-pre1", type: "mcq",
      q: "Hány vegyértékelektronja van a neon atomnak?",
      options: ["2", "6", "8", "10"],
      correct: 2,
      explain: "A neon [He] 2s² 2p⁶ szerkezetű, tehát a legkülső héjon 2 + 6 = 8 elektron van.",
      retry: "A teljes oktett jellemző a nemesgázokra (kivéve a héliumot)."
    },
    {
      id: "ng-pre2", type: "mcq",
      q: "Melyik nemesgáz van jelen a levegőben kb. 0,93 térfogat%-ban?",
      options: ["Hélium", "Neon", "Argon", "Xenon"],
      correct: 2,
      explain: "A levegő kb. 0,93 térfogat% argont tartalmaz; innen nyerik folyékony levegő frakcionálásával.",
      retry: "A levegő 78% N₂, 21% O₂, kb. 0,93% argon."
    },
    {
      id: "ng-pre3", type: "mcq",
      q: "Mi történik a folyékony héliummal 2,17 K alatt?",
      options: ["Megszilárdul", "Szuperfolyékony lesz", "Elpárolog", "Robban"],
      correct: 1,
      explain: "A lambda-pont (2,17 K) alatt a folyékony hélium szuperfolyékony: viszkozitása gyakorlatilag zéró.",
      retry: "Ez a kvantumfolyadékok híres állapota, nem a megszilárdulás."
    },
    {
      id: "ng-pre4", type: "text",
      q: "Egy mondatban magyarázd meg, miért nem reagálnak a nemesgázok!",
      answer: "Mert a legkülső elektronhéjuk teljes (ns²np⁶, illetve He-nél 1s²), ezért nincs tendenciájuk elektront leadani vagy felvenni.",
      keywords: ["teljes", "vegyértékhéj", "nincs tendencia"],
      accept: ["Teljes a vegyértékhéjuk.", "Oktettjük van, ezért stabilak."],
      explain: "A teljes héj a stabilitás oka; az ionizációs energia ezért nagy.",
      retry: "Hány elektron van a legkülső héjon? Mi következik ebből?"
    }
  ],

  recall: [
    { id: "ng-r1", lessonId: "nemesgazok-l1", q: "Melyik csoportban vannak a nemesgázok?", a: "18. csoport", accept: ["18", "XVIII.", "VIII/A", "0. csoport", "nemesgázok csoportja"] },
    { id: "ng-r2", lessonId: "nemesgazok-l1", q: "Mi a hélium elektronszerkezete?", a: "1s²", accept: ["1s2", "1s²", "két elektron az 1s-en"] },
    { id: "ng-r3", lessonId: "nemesgazok-l1", q: "Milyen erők hatnak a szilárd argonban a részecskék között?", a: "Diszperziós kölcsönhatás", accept: ["diszperziós", "másodrendű gyenge erők", "van der Waals"] },
    { id: "ng-r4", lessonId: "nemesgazok-l2", q: "Hogyan változik lefelé az ionizációs energia a nemesgázoknál?", a: "Csökken", accept: ["csökken", "kisebb", "lefelé csökken"] },
    { id: "ng-r5", lessonId: "nemesgazok-l2", q: "Mi a lambda-pont értéke?", a: "Kb. 2,17 K", accept: ["2,17 K", "2,18 K", "kb. 2,2 K"] },
    { id: "ng-r6", lessonId: "nemesgazok-l3", q: "Miért használnak argont hegesztésnél?", a: "Inert védőgáz, nem reagál a forró fémfelülettel", accept: ["védőgáz", "inert", "kiszorítja a levegőt"] },
    { id: "ng-r7", lessonId: "nemesgazok-l3", q: "Melyik nemesgáz radioaktív?", a: "Radon (Rn)", accept: ["Rn", "radon"] }
  ]
};
