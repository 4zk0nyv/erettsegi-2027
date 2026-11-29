/* Források:
   - helyi forrás (2.0: nem mellékelt) (1.3 Molekulák, összetett ionok, 210–279. sor)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt) (σ/π-kötés, delokalizáció)
   - helyi forrás (2.0: nem mellékelt)
*/
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["molekulak"] = {
  intro: "Egy képletből még nem látszik, hogyan néz ki a molekula. A vizsgán viszont pontosan ezt kérik: hol vannak a nemkötő elektronpárok, melyik kötés σ és melyik π, mekkora a kötésszög, és a dipólusok összege nullát ad-e. Ha ezt a négy lépést rutinszerűen végigcsinálod, a téralkat-, polaritás- és komplexion-feladatok mind ugyanarra a gondolatmenetre épülnek.",
  meta: {
    level: "emelt",
    estimatedMinutes: 150,
    objectives: [
      "Kötő és nemkötő elektronpárok azonosítása Lewis-szerkezetben, kovalens vegyérték és többszörös kötés meghatározása.",
      "A σ- és π-kötés szimmetriájának, kialakulási feltételének, valamint a kötéshossz és kötési energia összefüggésének értelmezése.",
      "VSEPR-rel téralkat és kötésszög meghatározása, illetve molekula polaritásának indoklása.",
      "Összetett ionok (NH₄⁺, H₃O⁺, oxoionok) szerkezetének és delokalizált elektronrendszerének magyarázata.",
      "Komplex ionok töltésének, központi ionjának és ligandumainak meghatározása megadott példákon."
    ],
    prerequisites: [
      { id: "atomszerkezet", title: "Atomszerkezet", why: "A vegyértékelektronok száma és az elektronegativitás nélkül nem rajzolható Lewis-szerkezet." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "Az ionos, kovalens és fémes kötés, a másodrendű erők és a rácstípusok alapjai itt már adottak." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A kötési energiák és reakcióhők kJ/mol-ban értelmezendők." }
    ],
    overview: [
      "A leckék sorrendje: elektronpárok → σ/π-kötések → téralkat és polaritás → összetett ionok → komplex ionok.",
      "A közös alapot a kémiai kötések témakör adja; itt nem ismételjük a rácstípusokat, csak a molekuláris szemléletet mélyítjük.",
      "A nemkötő elektronpár három helyen is kulcs: meghatározza a téralkatot, donorpárként köt komplex ionban, és rezonanciában delokalizálódhat.",
      "Emelt többlet: a π-kötés szimmetriája és feltétele, a kötéshossz–kötési energia összefüggés, a kötésszög, a komplex ionok és a delokalizáció részletes értelmezése.",
      "A végén egyetlen döntési fa áll össze: képlet → Lewis → domének → téralkat → polaritás → delokalizáció."
    ],
    route: [
      "1. Kötő és nemkötő elektronpárok (molekulak-l1)",
      "2. σ- és π-kötések, kötéshossz, kötési energia, delokalizáció (molekulak-l2)",
      "3. VSEPR: téralkat, kötésszög, polaritás (molekulak-l3)",
      "4. Összetett ionok és delokalizált elektronok (molekulak-l4)",
      "5. Komplex ionok és ligandumok (molekulak-l5)"
    ],
    sources: [
      { label: "2024-es emelt követelmény – 1.3", path: "helyi forrás (2.0: nem mellékelt)", covers: "A teljes témakör követelményei és a középszint/emelt szint elkülönítése." },
      { label: "Molekulák, összetett ionok – Csicsak Dóra", path: "helyi forrás (2.0: nem mellékelt)", covers: "Lewis-szerkezet, VSEPR, összetett és komplex ionok." },
      { label: "Jegyzetlap – molekulák, összetett ionok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Téralkatok, kötésszögek, delokalizáció és példák." },
      { label: "Kémiai kötések – Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "σ- és π-kötés, kötési energia, a benzol és a grafit elektronrendszere." },
      { label: "Általános kémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kötéspolaritás, elektronképletek és összetett ionok összefoglalása." }
    ]
  },
  sections: [
    {
      id: "molekulak-l1",
      title: "Kötő és nemkötő elektronpárok – Lewis-szerkezet",
      minutes: 25,
      objectives: [
        "Megszámolni a vegyértékelektronokat semleges molekulában és ionban.",
        "Felrajzolni egy kis molekula elektronképletét kötő és nemkötő párokkal.",
        "Meghatározni a kovalens vegyértéket és az egyszeres/többszörös kötések számát.",
        "Felismerni a datív kötés szerepét az NH₄⁺ és H₃O⁺ kialakulásában."
      ],
      prerequisites: ["Atomszerkezet: vegyértékelektronok, nemesgázneműség", "Kémiai kötések: kovalens kötés, kötéspolaritás"],
      html: `
        <p>Az <b>eletronképlet</b> (Lewis-szerkezet) a molekula vegyértékelektronjainak elhelyezkedését mutatja. Két fajta párt különböztetünk meg: a <b>kötő elektronpárt</b> két atom közösen használja, a <b>nemkötő elektronpárt</b> (egyedülálló párt) egyetlen atom birtokol. A nemkötő pár nem „felesleges”: meghatározza a téralkatot (3. lecke), képes egy másik ionhoz kapcsolódni (datív kötés), és részt vehet a delokalizációban (4. lecke).</p>
        <div class="step-list">
          <div>1. Összeszámoljuk a vegyértékelektronokat: H 1, C 4, N 5, O 6, halogének 7 elektronnal járulnak hozzá. Ion esetén a negatív töltés számával <b>hozzáadunk</b>, a pozitív töltés számával <b>elveszünk</b> elektronokat.</div>
          <div>2. Felrajzoljuk az atomvázat: a legkevesebb vegyértékű elem (gyakran C) legyen központon, a hidrogén mindig végatom.</div>
          <div>3. Minden végatom és központi atom közé teszünk egy kötő párt.</div>
          <div>4. A megmaradt elektronokat nemkötő párokként a végatomokra, majd a központi atomra helyezzük, oktettet (H-nél duettet) véve célul.</div>
          <div>5. Ha a központi atomnak így kevés az elektronja, egy kötő párt kettős (vagy hármas) kötéssé alakítunk — ekkor születik a többszörös kötés.</div>
          <div>6. Ellenőrzzük: a felhasznált elektronok száma megegyezik-e az 1. lépésben kapott számmal.</div>
        </div>
        <div class="formula-block">Kovalens vegyérték = az atom által létrehozott kötések száma<br> Egyszeres kötés = 1 közös pár &nbsp;|&nbsp; Kettős = 2 &nbsp;|&nbsp; Hármas = 3</div>
        <h4>Kidolgozott példa – a víz (H₂O)</h4>
        <div class="step-list">
          <div>Adatok: 2 H atom, 1 O atom. Vegyértékelektronok: 2·1 + 6 = <b>8</b>, tehát 4 elektronpár.</div>
          <div>Összefüggés: az O a központi atom; két O–H kötéshez 2 pár kell.</div>
          <div>Behelyettesítés: 4 pár − 2 kötő pár = 2 nemkötő pár az oxigénen.</div>
          <div>Ellenőrzés: az O körül 2 kötő + 2 nemkötő pár = 8 elektron → oktett; minden H-nél 2 elektron → duett.</div>
          <div>Értelmezés: a két nemkötő pár miatt a molekula nem lineáris, hanem szögletes lesz (3. lecke), és ezért poláris.</div>
        </div>
        <table class="mini-table">
          <tr><th>Molekula</th><th>Vegyértékelektron</th><th>Kötő pár a központi atomon</th><th>Nemkötő pár rajta</th><th>Kovalens vegyérték</th></tr>
          <tr><td>CH₄</td><td>4 + 4·1 = 8</td><td>4 (egyszeres)</td><td>0</td><td>C: 4</td></tr>
          <tr><td>NH₃</td><td>5 + 3·1 = 8</td><td>3 (egyszeres)</td><td>1</td><td>N: 3</td></tr>
          <tr><td>H₂O</td><td>6 + 2·1 = 8</td><td>2 (egyszeres)</td><td>2</td><td>O: 2</td></tr>
          <tr><td>CO₂</td><td>4 + 2·6 = 16</td><td>2 kettős kötés (= 4 pár)</td><td>0</td><td>C: 4</td></tr>
          <tr><td>N₂</td><td>2·5 = 10</td><td>1 hármas kötés (= 3 pár)</td><td>1–1 atomonként</td><td>N: 3</td></tr>
        </table>
        <h4>Datív kötés – amikor csak az egyik atom adja a párt</h4>
        <p>Az ammónia nitrogenjén egy nemkötő elektronpár van. Ha H⁺ ion közelít, a N ezt a párt <i>átengedi</i> a protonnak: NH₃ + H⁺ → NH₄⁺. A keletkezett negyedik N–H kötés <b>datív kötés</b>, de a kialakulás után a négy kötés <b>teljesen egyenértékű</b>. Hasonlóan keletkezik a H₃O⁺: H₂O + H⁺ → H₃O⁺. <span class="badge badge-brand">EMELT</span> A donor atom (N, O) nemkötő párja ugyanez a pár, amely egy fémionhoz is koordinálhat ligandumként — ezt az 5. leckében hasznosítjuk.</p>
        <div class="callout"><b>Gyakori hiba:</b> „A kettős kötés két külön kötés, tehát kétszer akkora távolság.” Nem: a többszörös kötés <b>rövidebb és erősebb</b> az egyszeresnél (2. lecke). Az sem mindegy, hova tesszük a nemkötő párt: a CO₂-ben a C-en nincs, a CO-ban viszont van egy, és ez döntően megváltoztatja a tulajdonságokat. A kötéspolaritás megítéléséhez az elektronegativitás-különbséget használd (lásd <a href=\"#/tananyag/kemiai-kotesek\">kémiai kötések</a>), de a <i>molekula</i> polaritását csak a téralkattal együtt döntsd el.</div>
      `,
      commonMistakes: [
        { mistake: "A nemkötő elektronpárokat nem rajzolják fel, csak a kötéseket.", why: "Ekkor a H₂O-t tévesen lineárisnak, az NH₃-ot síknak tartják; pedig a nemkötő párok nélkül nem lehet téralkatot meghatározni." },
        { mistake: "Ionoknál elfelejtik hozzáadni, illetve kivonni a töltésnek megfelelő elektronokat.", why: "A CO₃²⁻-ben 4 + 3·6 + 2 = 24 vegyértékelektron van; a +2 el nem könyvelése 2 elektronnal kevesebb szerkezetet ad." },
        { mistake: "A datív kötést gyengébbnek vagy más jellegűnek tartják a többi kötésnél.", why: "A kötés létrejöttének módja más, de a kialakult kötés megegyezik a többivel: az NH₄⁺ mind a négy N–H kötése azonos." }
      ],
      summary: [
        "A Lewis-szerkezet a vegyértékelektronok kötő és nemkötő párokra történő elosztása.",
        "Az oktett (H-nél duett) ellenőrzése után születik meg a helyes kötésszám és kovalens vegyérték.",
        "A többszörös kötés több közös elektronpár, nem hosszabb kötés.",
        "A nemkötő pár képes protonhoz vagy fémionhoz kapcsolódni: ez a datív, illetve koordinációs kötés."
      ],
      selfCheck: [
        "Hány nemkötő elektronpár van az oxigénen a H₂O-ban?",
        "Hány vegyértékelektronja van a NO₃⁻ ionnak?",
        "Miért egyenértékű a négy N–H kötés az ammoniumionban?",
        "Melyik lépésben döntünk úgy, hogy egyszeres helyett kettős kötést rajzolunk?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.3 A kovalens kötés", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kötő és nemkötő elektronpár, egyszeres/többszörös kötés, kovalens vegyérték, datív kötés." },
        { label: "Molekulák, összetett ionok – Csicsak Dóra", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elektronképletek és példák." },
        { label: "Jegyzetlap – molekulák, összetett ionok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Lewis-szerkezetek ábrázolása." }
      ]
    },
    {
      id: "molekulak-l2",
      title: "σ- és π-kötések, kötéshossz, kötési energia és delokalizáció",
      minutes: 30,
      objectives: [
        "Felismerni a σ- és π-kötést átfedési mód és szimmetria alapján.",
        "Megindokolni a π-kötés kialakulásának feltételét (párhuzamos p-pályák).",
        "Összehasonlítani a kötéshosszt és a kötési energiát egyszeres, kettős és hármas kötésnél.",
        "Értelmezni a benzol és a grafit delokalizált elektronrendszerét."
      ],
      prerequisites: ["molekulak-l1: kötő elektronpár, többszörös kötés", "Atomszerkezet: atompályák (s, p)"],
      html: `
        <p><span class="badge badge-brand">EMELT</span> Az egyszeres kötés nem „egyféle kötés”, hanem pontosan egy <b>σ-kötés</b>. A kettős kötés egy σ- és egy <b>π-kötésből</b>, a hármas kötés egy σ- és két π-kötésből áll. A különbség nem erősségben, hanem a <b>szimmetriában</b> van.</p>
        <h4>A két átfedési mód</h4>
        <div class="step-list">
          <div>1. <b>σ-kötés:</b> a pályák a kötéstengely mentén, „szemben” fednek át (s–s, s–p, p–p vagy hibrid–hibrid átfedés). Az elektronfelhő a tengely körül <b>hengeresen szimmetrikus</b>; a két atom e körül szabadon elfordulhat.</div>
          <div>2. <b>π-kötés:</b> két <b>párhuzamos</b> p-pálya oldalirányban fed át. Az elektronfelhő a kötéstengelyt tartalmazó sík felett és alatt helyezkedik el; erre a síkra nézve <b>nincs szimmetria</b> (csomósík). Forgatás közben az átfedés megszűnik, ezért a kettős kötés körül nincs szabad forgás — innen ered a cisz–transz izoméria.</div>
          <div>3. <b>Feltétel:</b> π-kötés csak akkor jön létre, ha mindkét atomnak van megfelelő, párhuzamosan álló p-pályája. Ezért nem lehet π-kötése a hidrogénnek (csak 1s pályája van).</div>
          <div>4. <b>Következmény:</b> minél több kötési pár van két atom között, annál <b>rövidebb</b> és annál <b>nagyobb kötési energiájú</b> a kötés.</div>
        </div>
        <div class="formula-block">egyszeres: 1 σ &nbsp;|&nbsp; kettős: 1 σ + 1 π &nbsp;|&nbsp; hármas: 1 σ + 2 π<br>C–C ≈ 154 pm &gt; C=C ≈ 134 pm &gt; C≡C ≈ 120 pm<br>E(C–C) ≈ 348 &lt; E(C=C) ≈ 614 &lt; E(C≡C) ≈ 839 kJ/mol</div>
        <p>A <b>kötéshossz</b> a két atom magjának távolsága; a <b>kötési energia</b> az az energia, amelynek befektetésével a kötés szétbontható (kJ/mol). A két mennyiség fordítottan aránylik: a rövidebb kötés erősebb. A táblázatban szereplő értékek átlagos kötési energiák, környezettől függően kissé eltérhetnek.</p>
        <h4>Kidolgozott példa – reakcióhő kötési energiákból</h4>
        <div class="step-list">
          <div>Adatok: H₂ + Cl₂ → 2 HCl; E(H–H) ≈ 436, E(Cl–Cl) ≈ 243, E(H–Cl) ≈ 431 kJ/mol.</div>
          <div>Összefüggés: ΔH ≈ ΣE(bontott kötések) − ΣE(keletkező kötések).</div>
          <div>Behelyettesítés: ΔH ≈ (436 + 243) − 2·431 = 679 − 862 = <b>−183 kJ/mol</b>.</div>
          <div>Mértékegység-ellenőrzés: (kJ/mol) − (kJ/mol) = kJ/mol; a két mól HCl miatt a képletben 2-vel szoroztunk.</div>
          <div>Értelmezés: negatív előjel → <b>exoterm</b> reakció; a keletkező H–Cl kötések több energiát szabadítanak fel, mint amennyit a kiindulási kötések bontása igényelt.</div>
        </div>
        <h4>Delokalizáció: amikor a π-elektronok nem két atomhoz tartoznak</h4>
        <p>A <b>benzol</b> (C₆H₆) molekulájában minden szénatom sp² hibridizált, és mindegyiknek van egy p-pályája, amely egy-egy elektronnal van elfoglalva. A hat p-pálya a gyűrű egésze felett és alatt <b>általánosított (delokalizált) π-rendszert</b> alkot. Ezért a hat C–C kötéshossz megegyezik (kb. 139 pm), és nem különülnek el „egyszeres” és „kétszeres” kötések. A delokalizáció extra stabilitást (aromás jelleget) ad, ezért a benzol szubsztitúcióval reagál, nem addícióval.</p>
        <p>A <b>grafit</b> rétegeiben szintén sp² szénatomok vannak; a delokalizált π-elektronok a réteg síkjában szabadon mozognak, ezért a grafit <b>vezet</b>. A rétegek között csak gyenge diszperziós erő hat, ezért puha, kenő anyag. A grafitról és a gyémántról szóló rácsszintű összehasonlítás az <a href=\"#/tananyag/kemiai-kotesek\">kémiai kötések</a> témakörben található.</p>
        <div class="callout"><b>Gyakori hiba:</b> a benzolt úgy rajzolják, mintha három rövid és három hosszú C–C kötése lenne. A kétszeres kötések csak <b>rezonanciás leírási mód</b>; a valóságban mindegyik kötés azonos. Ugyanez igaz a 4. leckében tárgyalt NO₃⁻ és CO₃²⁻ ionokra. A másik gyakori tévedés: a σ-kötést „gyengébbnek” tartani a π-nél — minden kettős kötésben a σ a erősebb komponens.</div>
      `,
      commonMistakes: [
        { mistake: "A π-kötést a kötéstengely mentén átfedő pályákként képzelik el.", why: "Az a σ-kötés. A π-kötés párhuzamos p-pályák oldalirányú átfedése, és a tengelyt tartalmazó síkra csomósíkos." },
        { mistake: "A kettős kötést kétszer olyan hosszúnak gondolják, mint az egyszerest.", why: "A több kötési pár közelebb húzza az atomokat: a C=C rövidebb, mint a C–C, és nagyobb a kötési energiája." },
        { mistake: "A benzol két formáját (alternáló kettős kötések) különálló molekuláknak tekintik.", why: "A két leírás egyetlen delokalizált elektronrendszer rezonanciás ábrázolása; a kötéshosszok mérése is ezt igazolja." }
      ],
      summary: [
        "A σ-kötés hengeres szimmetriájú, a kötéstengely mentén jön létre; a π-kötés párhuzamos p-pályák oldalirányú átfedése.",
        "Egyszeres = 1 σ, kettős = 1 σ + 1 π, hármas = 1 σ + 2 π.",
        "A kötéshossz csökken, a kötési energia nő a kötésszám növekedésével.",
        "A benzol és a grafit delokalizált π-elektronjai azonos kötéshosszakat, illetve vezetést eredményeznek."
      ],
      selfCheck: [
        "Milyen szimmetriája van a σ-kötésnek és a π-kötésnek?",
        "Miért nem alakíthat ki π-kötést a hidrogénatom?",
        "Melyik rövidebb: a C–C, a C=C vagy a C≡C kötés?",
        "Miért egyforma a benzol hat C–C kötése?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.3 A kovalens kötés (emelt)", path: "helyi forrás (2.0: nem mellékelt)", covers: "σ- és π-kötés szimmetriája, π-kötés feltétele, kötéstávolság és kötési energia." },
        { label: "Kémiai kötések – Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kötési energia, benzol és grafit delokalizált elektronrendszere." },
        { label: "Általános kémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kötéshossz- és kötésienergia-adatok." }
      ]
    },
    {
      id: "molekulak-l3",
      title: "VSEPR: téralkat, kötésszög és a molekula polaritása",
      minutes: 30,
      objectives: [
        "Elektronpár-taszítási elmélettel meghatározni egyszerű molekulák téralkatát.",
        "A ligandumok és a nemkötő párok számából kötésszöget becsülni.",
        "A kötéspolaritás és a téralkat együtteséből eldönteni a molekula polaritását."
      ],
      prerequisites: ["molekulak-l1: Lewis-szerkezet, nemkötő párok", "Kémiai kötések: dipólus, elektronegativitás"],
      html: `
        <p>Az <b>elektronpár-taszítási elmélet</b> (VSEPR) szerint a központi atom körüli elektronpárok minél távolabb kerülnek egymástól, mert az azonos töltésű elektronfelhők taszítják egymást. A molekula alakját a <b>központi atom</b> körüli <b>ligandumok</b> (kötést létesítő atomok) és a <b>nemkötő elektronpárok</b> együtt határozzák meg.</p>
        <div class="callout"><b>A taszítás erőssége:</b> nemkötő–nemkötő &gt; nemkötő–kötő &gt; kötő–kötő. A nemkötő pár „közelebb van” a központi atomhoz, ezért jobban nyomja össze a kötésszögeket. <span class="badge badge-brand">EMELT</span> A kötésszög a két szomszédos kötés által bezárt szög, fokban (°).</div>
        <div class="step-list">
          <div>1. Rajzold fel a Lewis-szerkezetet (1. lecke), és számold meg a kötő <i>doméneket</i>: <b>egy kettős vagy hármas kötés is csak egy doménnak számít</b>, mert a ligandumok száma számít.</div>
          <div>2. Számold meg a központi atom nemkötő elektronpárjait.</div>
          <div>3. AX<sub>m</sub>E<sub>n</sub> jelöléssel írd le: m = ligandumok száma, n = nemkötő párok száma.</div>
          <div>4. A domének száma (m + n) adja az alapelrendezést: 2 → lineáris, 3 → trigonális sík, 4 → tetraéderes.</div>
          <div>5. A nemkötő párok „elfoglalnak” egy-egy helyet, és összenyomják a kötésszöget.</div>
          <div>6. A polaritáshoz add össze a kötési dipólusokat <i>vektorokként</i>: ha az eredő nem nulla, a molekula poláris.</div>
        </div>
        <table class="mini-table">
          <tr><th>Molekula</th><th>Típus</th><th>Téralkat</th><th>Kötésszög</th><th>Polaritás</th></tr>
          <tr><td>CO₂</td><td>AX₂</td><td>lineáris</td><td>180°</td><td>apoláris (dipólusok kioltják)</td></tr>
          <tr><td>SO₃</td><td>AX₃</td><td>trigonális sík</td><td>120°</td><td>apoláris</td></tr>
          <tr><td>CH₂O</td><td>AX₃</td><td>trigonális sík</td><td>kb. 120°</td><td>poláris</td></tr>
          <tr><td>CH₄, CCl₄</td><td>AX₄</td><td>tetraéderes</td><td>109,5°</td><td>apoláris</td></tr>
          <tr><td>NH₃, H₃O⁺</td><td>AX₃E</td><td>trigonális piramis</td><td>≈ 107° (NH₃)</td><td>poláris</td></tr>
          <tr><td>H₂O</td><td>AX₂E₂</td><td>szögletes (hajlott)</td><td>104,5°</td><td>poláris</td></tr>
          <tr><td>SO₂, O₃</td><td>AX₂E</td><td>szögletes</td><td>≈ 119° (SO₂)</td><td>poláris</td></tr>
        </table>
        <h4>Kidolgozott példa – miért poláris az SO₂, de apoláris a CO₂?</h4>
        <div class="step-list">
          <div>Adatok: CO₂: C 4 + 2·6 = 16 vegyértékelektron; SO₂: S 6 + 2·6 = 18.</div>
          <div>CO₂: két dupla kötés → <b>2 domén</b>, a C-en nincs nemkötő pár → AX₂, lineáris, 180°.</div>
          <div>A két C=O kötés erősen poláris (EN: O 3,44, C 2,55), de a dipólusok <b>egyenlő nagyságúak és ellentétes irányúak</b> → eredő dipólus = 0 → apoláris molekula.</div>
          <div>SO₂: két S=O kötés → 2 domén, de a S-en <b>egy nemkötő pár</b> marad → AX₂E, szögletes, kb. 119°.</div>
          <div>A két S=O dipólus most nem mutat ellenkező irányba, az eredő nem zérus → a molekula <b>poláris</b>. A nemkötő pár nyomása a kötésszöget 120° alá csökkenti.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a kötéspolaritásból egyenesen molekuláris polaritásra következtetni. A CCl₄-ben mind a négy C–Cl kötés poláris, mégis apoláris a molekula, mert a tetraéderes téralkatban a négy dipólus kioltja egymást. A CHCl₃ ezzel szemben poláris. A másik hiba: a kettős kötést két doménnak számolni — ekkor a CO₂-t tévesen síknak tartanád.</div>
      `,
      commonMistakes: [
        { mistake: "A kettős kötést két ligandumnak, illetve két elektronpár-doménnak számolják.", why: "A VSEPR-ben a kötések iránya számít: a CO₂ két doménnal lineáris, nem sík." },
        { mistake: "A nemkötő párt figyelmen kívül hagyják a téralkat meghatározásánál.", why: "Az NH₃ és a H₂O alakját éppen a nemkötő párok teszik piramissá, illetve szögletessé, és ezek nyomják össze a szöget." },
        { mistake: "Poláris kötésekből automatikusan poláris molekulára következtetnek.", why: "A dipólusok vektorok: a CO₂-ben és a CCl₄-ben a rendezett téralkat miatt az eredő dipólus nulla." }
      ],
      summary: [
        "A VSEPR szerint a központi atom körüli elektronpárok távolodni próbálnak; a nemkötő párok erősebben taszítanak.",
        "A ligandumok és nemkötő párok száma AXmEn jelöléssel adódik: 2 domén lineáris, 3 sík, 4 tetraéderes elrendezés.",
        "A nemkötő párok kisebb kötésszöget eredményeznek (109,5° → 107° → 104,5°).",
        "A molekula polaritását a kötési dipólusok vektorösszege és a téralkat együtt dönti el."
      ],
      selfCheck: [
        "Milyen téralkatú a SO₂, és mekkora kb. a kötésszöge?",
        "Miért apoláris a CCl₄, annak ellenére, hogy a C–Cl kötések polárisak?",
        "Hány domén van a CO₂ központi atomján?",
        "Melyik erősebben taszít: a nemkötő–kötő vagy a kötő–kötő pár?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.3 A molekulák térszerkezete", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elektronpár-taszítási elmélet, központi atom, ligandum, kötésszög, molekuláris polaritás." },
        { label: "Molekulák, összetett ionok – Csicsak Dóra", path: "helyi forrás (2.0: nem mellékelt)", covers: "Téralkatok és kötésszögek táblázata." },
        { label: "Jegyzetlap – molekulák, összetett ionok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Konkrét molekulák (H₂O, NH₃, CO₂, SO₂, SO₃, CH₂O) értelmezése." }
      ]
    },
    {
      id: "molekulak-l4",
      title: "Összetett ionok: NH₄⁺, H₃O⁺ és az oxosavak ionjai",
      minutes: 25,
      objectives: [
        "Megkülönböztetni az összetett iont a komplex iontól.",
        "Levezetni az oxosavakból származó ionok összegképletét és töltését.",
        "Delokalizált elektronokkal magyarázni a NO₃⁻, CO₃²⁻ és SO₄²⁻ kötéseit és téralkatát."
      ],
      prerequisites: ["molekulak-l1: datív kötés, Lewis-szerkezet", "molekulak-l3: VSEPR és téralkat", "molekulak-l2: delokalizáció"],
      html: `
        <p><b>Összetett ion</b>: több atomból álló, kovalensen összekapcsolt ion, amely egészként viselkedik (pl. NH₄⁺, NO₃⁻, SO₄²⁻). <span class="badge badge-brand">EMELT</span> A <b>komplex ion</b> ezen belül egy sajátos eset: központi <i>fémion</i> és körülötte ligandumok (5. lecke). A két fogalmat ne keverd: minden komplex ion összetett ion, de nem minden összetett ion komplex.</p>
        <h4>Két ion, ahol a nemkötő pár „hasznosul”</h4>
        <div class="step-list">
          <div>1. <b>NH₄⁺:</b> NH₃ + H⁺ → NH₄⁺. A N nemkötő párja datív kötést létesít a protonnal. Négy kötő pár, nincs nemkötő pár → AX₄, <b>tetraéderes</b>, 109,5°.</div>
          <div>2. <b>H₃O⁺:</b> H₂O + H⁺ → H₃O⁺ (oxóniumion). Három kötő pár és egy nemkötő pár az O-n → AX₃E, <b>trigonális piramis</b>, poláris.</div>
          <div>3. A víz <b>autoprotolízise</b> során is oxóniumion keletkezik: 2 H₂O ⇌ H₃O⁺ + OH⁻ — ezt a <a href=\"#/tananyag/kemiai-valtozasok\">kémiai átalakulások</a> témakörben újra használod.</div>
        </div>
        <h4>Oxoionok levezetése az oxosavakból</h4>
        <p>Az oxosavból a hidrogénionok leadásával származtatott ion <b>töltése = −(leadott H⁺-ionok száma)</b>.</p>
        <table class="mini-table">
          <tr><th>Oxosav</th><th>Leadott H⁺</th><th>Származó ion</th><th>Téralkat</th></tr>
          <tr><td>H₂CO₃ (szénsav)</td><td>2</td><td>CO₃²⁻ (karbonát)</td><td>trigonális sík, 120°</td></tr>
          <tr><td>H₂CO₃</td><td>1</td><td>HCO₃⁻ (hidrogén-karbonát)</td><td>sík a C körül</td></tr>
          <tr><td>HNO₃ (salétromsav)</td><td>1</td><td>NO₃⁻ (nitrát)</td><td>trigonális sík, 120°</td></tr>
          <tr><td>H₂SO₄ (kénsav)</td><td>2</td><td>SO₄²⁻ (szulfát)</td><td>tetraéderes, 109,5°</td></tr>
          <tr><td>H₃PO₄ (foszforsav)</td><td>3</td><td>PO₄³⁻ (foszfát)</td><td>tetraéderes, 109,5°</td></tr>
        </table>
        <h4>Delokalizált elektronok – kidolgozott példa: a karbonát</h4>
        <div class="step-list">
          <div>Adatok: CO₃²⁻. Vegyértékelektronok: C 4 + 3·6 + 2 (a 2− töltés) = <b>24</b>, azaz 12 pár.</div>
          <div>Összefüggés: a C a központi atom; három C–O kötéshez 3 pár (6 elektron) kell.</div>
          <div>Rendezés: a maradék 18 elektron (9 pár) a három oxigénre kerül nemkötő párként; így minden O oktettje megvan, de a C csak 6 electront birtokol.</div>
          <div>Megoldás: egy nemkötő párt kötő párrá alakítunk → egy C=O kettős kötés. A központi C körül <b>3 domén, 0 nemkötő pár</b> → AX₃, trigonális sík, 120°.</div>
          <div><b>De:</b> a kettős kötés helye <b>felcserélhető</b> a három O között. A három leírás (rezonanciaszerkezet) egymásba átalakul; a valóságban a pi-elektronok a három C–O kötésen <b>delokalizáltak</b>.</div>
          <div>Értelmezés: mindhárom C–O kötés <b>azonos hosszú</b>; a kötésrend átlagosan 4/3 ≈ 1,33. Ugyanígy értelmezhető a NO₃⁻. A SO₄²⁻ és PO₄³⁻ tetraéderes ionban szintén azonos kötéshosszakat mérünk: a két „kétszeres” és két „egyszeres” S–O kötés helye rezonanciában felcserélődik (kötésrend átlagosan 1,5 a szulfátnál).</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a rezonanciaszerkezeteket három különböző ionnak tartani, és azt írni, hogy „a karbonátban egy rövid és két hosszú kötés van”. A mérések szerint <b>minden kötés azonos</b>. A másik hiba: a NO₃⁻-et piramisnak rajzolni, mert a nitrogénnek „van egy nemkötő párja az NH₃-ban” — itt nincs: a N mind a 4 vegyértékelektronja kötésben vesz részt, ezért sík a molekula. A projektben rendelkezésre álló forrás a szulfát kötési modelljének részleteit nem egyértelműsíti; a hivatalos követelmény szerint a delokalizált elektronokkal történő értelmezés a kért szint.</div>
      `,
      commonMistakes: [
        { mistake: "A rezonanciás képleteket különálló ionoknak, illetve különböző kötéshosszakat jelölőknek tartják.", why: "A rezonancia egyetlen ion több leírása; a delokalizáció miatt a kötéshosszok azonosak." },
        { mistake: "A hidrogén-karbonátot (HCO₃⁻) tévesen tetraéderesnek rajzolják.", why: "A C körül három domén van (egy OH, két O), ezért a carbonátváz trigonális sík." },
        { mistake: "Összetett ion alatt minden iont értenek, még a Na⁺-t is.", why: "Az összetett ion legalább két kovalensen kapcsolódó atom; az egyatomú Na⁺, Cl⁻ nem összetett ion." }
      ],
      summary: [
        "Az összetett ion több atom kovalens kapcsolatából áll; a komplex ion ennek fémionos esete.",
        "Az oxoion töltése a megfelelő oxosavból leadott H⁺-ionok számából adódik.",
        "Az NH₄⁺ tetraéderes, a H₃O⁺ piramisos; mindkettő datív kötéssel keletkezik.",
        "A NO₃⁻, CO₃²⁻, SO₄²⁻, PO₄³⁻ ionokban a π-elektronok delokalizáltak, ezért a kötéshosszaik azonosak."
      ],
      selfCheck: [
        "Hogyan vezethető le a PO₄³⁻ összegképlete a foszforsavból?",
        "Milyen téralkatú a nitrátion, és mekkora a kötésszöge?",
        "Miért azonos a három C–O kötés hossza a karbonátban?",
        "Melyik ion keletkezik NH₃ + H⁺ reakcióban?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.3 Összetett ionok", path: "helyi forrás (2.0: nem mellékelt)", covers: "NH₄⁺, H₃O⁺, karbonát, hidrogén-karbonát, nitrát, foszfát, szulfát; delokalizált elektronok." },
        { label: "Molekulák, összetett ionok – Csicsak Dóra", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oxoionok szerkezete és rezonanciája." },
        { label: "Jegyzetlap – molekulák, összetett ionok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Delokalizáció és összetett ionok." }
      ]
    },
    {
      id: "molekulak-l5",
      title: "Komplex ionok: központi ion, ligandumok, töltés",
      minutes: 20,
      objectives: [
        "Azonosítani a komplex ion központi ionját, ligandumait és koordinációs számát.",
        "Kiszámítani a komplex ion töltését és a központi fém oxidációs számát.",
        "Leírni a réz(II) akva- és amminkomplexének egymásba való átalakulását."
      ],
      prerequisites: ["molekulak-l4: összetett ion fogalma", "molekulak-l1: nemkötő elektronpár, datív kötés", "Kémiai kötések: ionos kötés, ionok"],
      html: `
        <p><span class="badge badge-brand">EMELT</span> A <b>komplex ion</b> közepén egy <b>központi ion</b> (jellemzően fémkation) áll, körülötte <b>ligandumok</b> helyezkednek el. A ligandum olyan ion vagy molekula, amely rendelkezik a központi ionhoz átadható <b>nemkötő elektronpárral</b> — ez a koordinációs (datív) kötés. A ligandumok száma a <b>koordinációs szám</b>.</p>
        <div class="formula-block">A komplex töltése = központi ion töltése + Σ(ligandumok töltése)</div>
        <div class="step-list">
          <div>1. Azonosítsd a központi iont: általában a zárójelben <i>elöl</i> álló fémjel.</div>
          <div>2. Azonosítsd a ligandumokat: a zárójelben a fém utáni részek (H₂O, NH₃, OH⁻, CN⁻, Cl⁻…).</div>
          <div>3. Jelöld a ligandumok töltését: a H₂O és az NH₃ <b>semleges</b>, az OH⁻ és CN⁻ <b>egyszeresen negatív</b>.</div>
          <div>4. Add össze a töltéseket, és ellenőrizd a zárójel után felső indexben megadott töltéssel.</div>
          <div>5. Ha kérdés a fém oxidációs száma, a komplex töltéséből vond ki a ligandumok össztöltését.</div>
        </div>
        <h4>A két kötelező példa – réz(II) komplexei</h4>
        <p>Vizes oldatban a Cu²⁺ nem „meztelen” ion, hanem vízmolekulák veszik körül: <b>[Cu(H₂O)₄]²⁺</b> (világoskék). Amennyiben ammóniaoldatot adunk hozzá, a vízmolekulákat ammóniaképek váltják fel: <b>[Cu(NH₃)₄]²⁺</b> (mélykék).</p>
        <div class="formula-block">[Cu(H₂O)₄]²⁺ + 4 NH₃ ⇌ [Cu(NH₃)₄]²⁺ + 4 H₂O<br> Cu²⁺ + 4·0 = +2 &nbsp;|&nbsp; Cu²⁺ + 4·0 = +2</div>
        <p>Az ammónia nitrogenjének nemkötő elektronpárja erősebben kötődik a réz(II)ionhoz, mint a víz oxigénjéé, ezért megy végbe a <b>ligandumcsere</b>. A színek különbsége a környezet megváltozását jelzi, ezért ez a reakció jól használható komplexképződés kimutatására. A folyamat egyensúlyi jellegű, és a <a href=\"#/tananyag/kemiai-valtozasok\">kémiai átalakulások</a> egyensúlyi fejezetében Le Chatelier-elvvel is értelmezhető.</p>
        <h4>Kidolgozott példa – töltés és oxidációs szám</h4>
        <div class="step-list">
          <div>Adatok: [Fe(CN)₆]⁴⁻. A CN⁻ ligandum töltése −1, hat ligandum van.</div>
          <div>Összefüggés: −4 = x(Fe) + 6·(−1), ahol x a vas oxidációs száma.</div>
          <div>Behelyettesítés: −4 = x − 6 → x = <b>+2</b>.</div>
          <div>Ellenőrzés: +2 + (−6) = −4, egyezik a zárójel utáni töltéssel.</div>
          <div>Értelmezés: a központi ion Fe²⁺, a koordinációs szám 6. További példák: [Ag(NH₃)₂]⁺ → Ag⁺; [Al(OH)₄]⁻ → +3 + 4·(−1) = −1, tehát Al³⁺.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a zárójel utáni felső indexet a központi ion töltésének hinni. A [Cu(NH₃)₄]²⁺ esetében mindkettő +2, de például a [Al(OH)₄]⁻-ben a zárójel utáni −1 <b>nem</b> az alumínium töltése (az +3), hanem az egész ioné. A másik hiba: a semleges ligandumokat (H₂O, NH₃) „nulla ligandumnak” tartani — valójában koordinációs számuk van, és nemkötő párjukkal kapcsolódnak. Az ammóniát laborban csak fülkében, védőszemüveggel kezeld.</div>
      `,
      commonMistakes: [
        { mistake: "A komplex töltését azonosítják a központi ion töltésével.", why: "A ligandumok töltése is beleszámít: [Al(OH)₄]⁻ esetén az ion töltése −1, az Al oxidációs száma viszont +3." },
        { mistake: "A semleges H₂O és NH₃ ligandumokat nem számítják bele a koordinációs számba.", why: "A koordinációs szám a központi ionhoz közvetlenül kapcsolódó ligandumok száma, függetlenül a ligandum töltésétől." },
        { mistake: "A komplex iont egyszerű keveréknek vagy sóképletnek olvassák.", why: "A zárójel egyetlen összetett iont jelöl, amely egészként mozog oldatban és egészként vesz részt a reakciókban." }
      ],
      summary: [
        "A komplex ion központi ionból és nemkötő elektronpárral kapcsolódó ligandumokból áll.",
        "A komplex töltése a központi ion és a ligandumok töltésének összege.",
        "A [Cu(H₂O)₄]²⁺ világoskék, a [Cu(NH₃)₄]²⁺ mélykék; köztük ligandumcsere zajlik.",
        "A központi fém oxidációs száma a komplex töltéséből és a ligandumok töltéséből számítható."
      ],
      selfCheck: [
        "Mennyi a [Cu(NH₃)₄]²⁺ koordinációs száma?",
        "Mi a vas oxidációs száma a [Fe(CN)₆]⁴⁻ ionban?",
        "Milyen színű a réz(II) akva-, illetve amminkomplexe?",
        "Miért képes az NH₃ ligandumként viselkedni?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.3 Összetett ionok (emelt)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Komplex ion, központi ion, ligandum, töltésszámítás, [Cu(H₂O)₄]²⁺ és [Cu(NH₃)₄]²⁺." },
        { label: "Molekulák, összetett ionok – Csicsak Dóra", path: "helyi forrás (2.0: nem mellékelt)", covers: "Réz(II) komplexek és ligandumcsere." },
        { label: "Általános kémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Komplex ionok felépítése és töltése." }
      ]
    }
  ],
  examTips: [
    "Minden téralkat-feladatnál először rajzold meg a Lewis-szerkezetet: a nemkötő párok száma nélkül nincs helyes VSEPR-eredmény.",
    "Egy kettős vagy hármas kötés a VSEPR-ben egy domén: a CO₂ lineáris, nem sík.",
    "A polaritást mindig két lépésben döntsd el: van-e poláris kötés, és kioltják-e egymást a dipólusok a téralkat miatt.",
    "A σ/π-kérdéseknél a szimmetriára hivatkozz: a σ hengeres, a π oldalirányú átfedés, ezért nincs forgás kettős kötés körül.",
    "A delokalizáció jele az azonos kötéshossz: ha a feladat azt mondja, minden kötés egyforma, akkor rezonanciát kell írnod.",
    "Komplex ionnál különítsd el a három számot: a ligandumok száma (koordinációs szám), a ligandumok össztöltése és a komplex töltése.",
    "A kötési energiás számításnál vigyázz az előjelre: bontott energiák összege mínusz keletkező energiák összege."
  ],
  keyTerms: [
    { term: "kötő elektronpár", def: "Két atom által közösen használt elektronpár; a kovalens kötés alapja." },
    { term: "nemkötő elektronpár", def: "Egyetlen atomhoz tartozó elektronpár; befolyásolja a téralkatot és donorpárként szolgálhat." },
    { term: "kovalens vegyérték", def: "Az atom által létrehozott kovalens kötések száma." },
    { term: "σ-kötés", def: "A kötéstengely mentén történő átfedéssel létrejövő, a tengely körül hengeresen szimmetrikus kötés." },
    { term: "π-kötés", def: "Párhuzamos p-pályák oldalirányú átfedéséből származó kötés; a tengelyt tartalmazó síkra nézve nem szimmetrikus." },
    { term: "kötési energia", def: "Egy mól kötés szétbontásához szükséges energia, kJ/mol-ban; a rövidebb kötés erősebb." },
    { term: "delokalizáció", def: "Az elektronok nem két atomhoz, hanem több atom összességéhez tartoznak (pl. benzol, NO₃⁻)." },
    { term: "VSEPR", def: "Elektronpár-taszítási elmélet: a központi atom körüli elektronpárok távolodnak egymástól." },
    { term: "ligandum", def: "A központi atomhoz kötődő atom vagy atomcsoport; a molekula alakját és a komplexet egyaránt meghatározza." },
    { term: "kötésszög", def: "Két szomszédos kötés által bezárt szög fokban; értékét a nemkötő párok csökkentik." },
    { term: "molekula polaritása", def: "A kötési dipólusok vektorösszege; nullától eltérő esetben a molekula poláris." },
    { term: "összetett ion", def: "Több, kovalensen összekapcsolt atomból álló ion, amely egészként viselkedik." },
    { term: "komplex ion", def: "Központi fémionból és hozzá koordinálódó ligandumokból álló összetett ion." },
    { term: "koordinációs szám", def: "A komplex központi ionjához közvetlenül kapcsolódó ligandumok száma." }
  ],
  flashcards: [
    { id: "mo-01", q: "Hány nemkötő elektronpár van az oxigénen a vízben?", a: "Kettő; a másik két pár kötő pár a két O–H kötésben." },
    { id: "mo-02", q: "Mi a kovalens vegyértéke a nitrogénnek az NH₃-ban?", a: "3, mert három egyszeres N–H kötést hoz létre; egy nemkötő párja marad." },
    { id: "mo-03", q: "Hogyan keletkezik az NH₄⁺ ion?", a: "NH₃ + H⁺ → NH₄⁺; a N nemkötő párja datív kötést létesít a protonnal." },
    { id: "mo-04", q: "Milyen téralkatú az NH₄⁺?", a: "Tetraéderes, 109,5°; a központi N-en nincs nemkötő pár (AX₄)." },
    { id: "mo-05", q: "Mi a különbség a σ- és a π-kötés szimmetriája között?", a: "A σ hengeresen szimmetrikus a kötéstengely körül; a π-kötés elektronfelhője a tengelyt tartalmazó sík felett és alatt van." },
    { id: "mo-06", q: "Milyen kötéseket tartalmaz a C≡C hármas kötés?", a: "Egy σ- és két π-kötést." },
    { id: "mo-07", q: "Mi a feltétele a π-kötés létrejöttének?", a: "Két párhuzamos p-pálya oldalirányú átfedése; ezért a hidrogén nem tud π-kötést létesíteni." },
    { id: "mo-08", q: "Melyik rövidebb: a C–C vagy a C=C?", a: "A C=C (kb. 134 pm, szemben a C–C kb. 154 pm-ével), és nagyobb a kötési energiája." },
    { id: "mo-09", q: "Miért azonos a benzol hat C–C kötése?", a: "A hat π-elektron delokalizált a gyűrű felett és alatt, ezért nincs külön egyszeres és kettős kötés." },
    { id: "mo-10", q: "Milyen téralkatú a CO₂ és a H₂O?", a: "A CO₂ lineáris (180°), a H₂O szögletes (104,5°), mert az O-n két nemkötő pár van." },
    { id: "mo-11", q: "Miért apoláris a CO₂?", a: "A két poláris C=O kötés dipólusa a lineáris geometria miatt ellentétes irányú, így kioltják egymást." },
    { id: "mo-12", q: "Mekkora a kötésszög a tetraéderes CH₄-ban?", a: "109,5°." },
    { id: "mo-13", q: "Mi az AX₂E jelölés jelentése?", a: "Két ligandum és egy nemkötő elektronpár a központi atomon; téralkat: szögletes (pl. SO₂)." },
    { id: "mo-14", q: "Hány vegyértékelektron van a NO₃⁻ ionban?", a: "24: 4 (N) + 3·6 (O) + 1 (a negatív töltés)." },
    { id: "mo-15", q: "Milyen téralkatú a szulfátion?", a: "Tetraéderes, mind a négy S–O kötés azonos hosszú a delokalizáció miatt." },
    { id: "mo-16", q: "Mi a komplex ion töltésének képlete?", a: "központi ion töltése + a ligandumok töltésének összege." },
    { id: "mo-17", q: "Mi a vas oxidációs száma a [Fe(CN)₆]⁴⁻-ben?", a: "+2, mert x + 6·(−1) = −4." },
    { id: "mo-18", q: "Melyik rézkomplex mélykék?", a: "A [Cu(NH₃)₄]²⁺ (amminkomplex); a [Cu(H₂O)₄]²⁺ világoskék." }
  ],
  experiments: [
    {
      id: "mo-exp1",
      title: "Vízsugár eltérítése – molekuláris polaritás szemléltetése",
      goal: "A poláris molekulák elektromos térben mutatott viselkedésének megfigyelése apoláris folyadékkal összehasonlítva.",
      tools: "Csaptelep, vékony vízsugár, műanyag fésű vagy gyapjúval dörzsölt műanyag pálca, növényi olaj vagy benzinhelyettesítő (pl. folyékony paraffin) egy másik edényben, szivattyú vagy csepegtető.",
      steps: [
        "Nyissunk vékony, egyenletes vízsugarat a csaptelepen.",
        "Dörzsöljük meg a műanyag fésűt gyapjúszövettel, és tartsuk a vízsugár közelébe, de ne érjünk hozzá.",
        "Figyeljük meg, hogy a sugár eltérül-e a fésű felé.",
        "Ismételjük meg a kísérletet vékony, egyenletes olaj- (vagy paraffin-) sugárral.",
        "Hasonlítsuk össze a két megfigyelést."
      ],
      observation: "A vízsugár észrevehetően eltérül a feltöltött fésű felé; az apoláris folyadék sugara nem, vagy csak alig.",
      explanation: "A vízmolekuláknak maradandó dipólusa van, ezért az elektromos térben rendeződnek, és a tér felé húzódnak. Az apoláris molekuláknak nincs eredő dipólusa, ezért nem mutatnak ilyen eltérülést. A kísérlet a molekula polaritását igazolja, nem a kötéspolaritást önmagában.",
      equation: "H₂O: μ ≠ 0; apoláris folyadék: μ = 0",
      variables: "Független: a folyadék fajtája (poláris/apoláris); függő: a sugár eltérülése.",
      control: "Ugyanakkora távolság, ugyanakkora sugárvastagság, ugyanaz a feltöltött fésű.",
      level: "otthon",
      reqLink: "1.3 A molekulák térszerkezete – a molekula polaritása",
      safety: "Csak statikus elektromosságot használjunk; hálózati feszültségű eszközt ne érjünk a vízhez. A padlót töröljük fel, hogy ne legyen csúszós.",
      video: { search: "vízsugár eltérülése fésű molekuláris polaritás kísérlet" }
    },
    {
      id: "mo-exp2",
      title: "Réz(II)-amminkomplex kialakulása – ligandumcsere",
      goal: "A komplexion-képződés és a ligandumcsere megfigyelése színváltozás alapján.",
      tools: "CuSO₄-oldat (kb. 0,1 M), híg (kb. 1–2 M) ammóniaoldat, kémcsövek, cseppentő, védőszemüveg, védőkesztyű, fülke.",
      steps: [
        "Öntsünk kb. 2 cm³ CuSO₄-oldatot egy kémcsőbe, és jegyezzük fel a színét.",
        "Adjunk hozzá cseppenként híg ammóniaoldatot, és minden csepp után óvatosan rázzuk össze.",
        "Figyeljük a szín változását és egy esetleges kezdeti csapadék megjelenését.",
        "Adjunk ammóniát feleslegben, amíg a csapadék feloldódik és tiszta, mélykék oldat keletkezik.",
        "Hasonlítsuk össze a kiindulási és a végeredmény színét."
      ],
      observation: "A világoskék oldathoz adva az ammóniának először kék csapadék (Cu(OH)₂) jelenhet meg, amely felesleges ammóniában feloldódik; az oldat mélykékre változik.",
      explanation: "A világoskék színt a [Cu(H₂O)₄]²⁺ okozza. Az ammónia ligandumként felveszi a víz helyét: [Cu(H₂O)₄]²⁺ + 4 NH₃ ⇌ [Cu(NH₃)₄]²⁺ + 4 H₂O. A mélykék szín az amminkomplex kialakulását jelzi. A keletkező Cu(OH)₂ szintén komplexképződéssel oldódik vissza.",
      equation: "[Cu(H₂O)₄]²⁺ + 4 NH₃ ⇌ [Cu(NH₃)₄]²⁺ + 4 H₂O",
      variables: "Független: a hozzáadott ammónia mennyisége; függő: az oldat színe és a csapadék megjelenése.",
      control: "Ugyanaz a CuSO₄-oldatmennyiség és hőmérséklet; kontrollként egy másik kémcsőben csak vízzel hígítunk.",
      level: "labor",
      reqLink: "1.3 Összetett ionok – komplex ion, réz(II) akva- és amminkomplexe",
      safety: "Az ammóniaoldat maró és illékony: kizárólag fülkében, védőszemüveggel és kesztyűvel dolgozzunk; a gőzét ne lélegezzük be. A réz(II)-sók mérgezőek, a hulladékot gyűjtsük külön. Otthon nem végezhető.",
      video: { search: "réz ammónia komplex kísérlet [Cu(NH3)4]2+ színváltozás" }
    }
  ],
  practice: [
    {
      id: "mo-p1", type: "mcq",
      q: "Melyik molekula apoláris a poláris kötései ellenére?",
      options: ["H₂O", "NH₃", "CO₂", "SO₂"], correct: 2,
      explain: "A CO₂ lineáris, így a két poláris C=O kötés dipólusa kioltja egymást. A H₂O, NH₃ és SO₂ nemkötő párok miatt hajlott/piramidos, ezért poláris.",
      retry: "Rajzold fel a Lewis-szerkezetet, és számold meg a központi atom nemkötő párjait."
    },
    {
      id: "mo-p2", type: "mcq",
      q: "Hány σ- és π-kötés található egy C≡C hármas kötésben?",
      options: ["3 σ", "1 σ + 2 π", "2 σ + 1 π", "3 π"], correct: 1,
      explain: "A három kötési párból egy a tengely mentén (σ), kettő oldalirányú p-átfedéssel (π) jön létre.",
      retry: "A σ-kötés minden kötésben pontosan egy van; a többi kötési pár π-kötés."
    },
    {
      id: "mo-p3", type: "mcq",
      q: "Milyen téralkatú a SO₂ molekula?",
      options: ["lineáris", "trigonális sík", "szögletes", "tetraéderes"], correct: 2,
      explain: "A S-en két kötő domén és egy nemkötő pár van (AX₂E), ezért szögletes, kötésszege kb. 119°.",
      retry: "Számold meg a S vegyértékelektronjait: 6 + 2·6 = 18, vagyis 9 pár; kettő kell a kötésekhez."
    },
    {
      id: "mo-p4", type: "mcq",
      q: "Melyik állítás igaz a delokalizációra?",
      options: ["A benzolban három rövid és három hosszú C–C kötés van.", "A NO₃⁻-ben a három N–O kötés azonos hosszú.", "A π-elektronok egy atomhoz tartoznak.", "A delokalizáció növeli a kötéshosszt."], correct: 1,
      explain: "A rezonancia miatt a NO₃⁻ mindhárom kötése azonos; ugyanez igaz a benzolra és a karbonátra is.",
      retry: "Ha a feladat azonos kötéshosszról beszél, akkor delokalizációt kell feltételezned."
    },
    {
      id: "mo-p5", type: "numeric",
      q: "Hány vegyértékelektron van a NO₃⁻ ionban?",
      answer: 24, unit: "elektron", tolerance: 0,
      steps: [
        "Adatok: N (5. főcsoport) = 5 vegyértékelektron; O (6. főcsoport) = 6; a töltés −1.",
        "Összefüggés: összes vegyértékelektron = központi atom + ligandumok + a negatív töltés nagysága.",
        "Behelyettesítés: 5 + 3·6 + 1 = 5 + 18 + 1.",
        "Mértékegység-ellenőrzés: darabszám, tehát elektronban adjuk meg.",
        "Kerekítés: egész szám, 24 elektron = 12 elektronpár.",
        "Értelmezés: 3 kötő párból és 9 nemkötő párból áll a rezonanciás leírás."
      ],
      explain: "A negatív töltést mindig hozzá kell adni, a pozitívat ki kell vonni."
    },
    {
      id: "mo-p6", type: "numeric",
      q: "Hány vegyértékelektron marad a központi atomon a CO₂-ben a két kettős kötés után? (Add meg a kötő párokban lévő elektronok számát a központi C körül!)",
      answer: 8, unit: "elektron", tolerance: 0,
      steps: [
        "Adatok: C 4 + 2·6 = 16 vegyértékelektron összesen.",
        "Összefüggés: két kettős kötés = 4 kötő pár = 8 elektron a C körül.",
        "Behelyettesítés: 4 pár · 2 = 8 elektron.",
        "Mértékegység-ellenőrzés: elektronban kérdezzük.",
        "Kerekítés: pontos egész szám.",
        "Értelmezés: a C oktettje megvan, ezért nincs szüksége nemkötő párra."
      ]
    },
    {
      id: "mo-p7", type: "numeric",
      q: "Mekkora a reakcióhője a H₂ + Cl₂ → 2 HCl reakciónak? E(H–H)=436, E(Cl–Cl)=243, E(H–Cl)=431 kJ/mol.",
      answer: -183, unit: "kJ/mol", tolerance: 3,
      steps: [
        "Adatok: bontott kötések H–H és Cl–Cl; keletkező kötések: 2 db H–Cl.",
        "Összefüggés: ΔH ≈ ΣE(bontott) − ΣE(keletkező).",
        "Behelyettesítés: (436 + 243) − 2·431 = 679 − 862.",
        "Mértékegység-ellenőrzés: minden tag kJ/mol, tehát a különbség is kJ/mol.",
        "Kerekítés: −183 kJ/mol (a kötési energiák átlagos értékei miatt közelítő adat).",
        "Értelmezés: negatív előjel → exoterm reakció."
      ]
    },
    {
      id: "mo-p8", type: "numeric",
      q: "Mi a vas oxidációs száma a [Fe(CN)₆]⁴⁻ komplex ionban?",
      answer: 2, unit: "egység", tolerance: 0,
      steps: [
        "Adatok: a komplex töltése −4; hat CN⁻ ligandum, egyenként −1 töltéssel.",
        "Összefüggés: −4 = x(Fe) + 6·(−1).",
        "Behelyettesítés: −4 = x − 6.",
        "Mértékegység-ellenőrzés: oxidációs szám előjeles egész szám.",
        "Kerekítés: x = +2.",
        "Értelmezés: a központi ion Fe²⁺, koordinációs száma 6."
      ]
    },
    {
      id: "mo-p9", type: "text",
      q: "Egy diák megfésüli a haját, majd a fésűt egy vékony vízsugár közelébe tartja: a sugár eltérül. Ugyanígy kezel egy vékony növényolaj-sugarat: az nem térül el. Magyarázd meg a különbséget!",
      answer: "A vízmolekula poláris: az O–H kötések polárisak és a molekula szögletes (104,5°), ezért eredő dipólusa van. A feltöltött fésű elektromos tereben a dipólusok rendeződnek, így a vízsugár a fésű felé húzódik. A növényolaj apoláris molekulákból áll, nincs eredő dipólusa, ezért nem térül el. A kísérlet a molekula polaritását mutatja, amely a kötéspolaritás és a téralkat együtteséből következik.",
      keywords: ["dipólus", "szögletes", "apoláris", "elektromos tér", "téralkat"],
      explain: "A kötéspolaritás önmagában nem elég: a CO₂ poláris kötései ellenére apoláris, mert lineáris.",
      retry: "Írd le a víz AX₂E₂ típusát és a dipólusok vektorösszegét."
    },
    {
      id: "mo-p10", type: "text",
      q: "Magyarázd meg, miért azonos a három N–O kötés hossza a nitrátionban, és milyen a téralkata!",
      answer: "A NO₃⁻ 24 vegyértékelektronnal rendelkezik. A N körül három kötő domén van, nemkötő pár nincs, ezért AX₃ típusú: trigonális sík, 120°-os kötésszög. Egy kettős kötés helye a három O között felcserélhető, tehát három rezonanciaszerkezet írható le. A π-elektronok a három kötésen delokalizáltak, ezért a mért kötéshosszok azonosak (kötésrend 4/3).",
      keywords: ["rezonancia", "delokalizált", "trigonális sík", "120", "azonos kötéshossz"],
      explain: "A rezonanciaszerkezetek nem külön molekulák, hanem egyetlen ion leírásai."
    },
    {
      id: "mo-p11", type: "text",
      q: "Hasonlítsd össze a CO₂, SO₂, CO₃²⁻ és [Cu(NH₃)₄]²⁺ részecskéket! Mindegyiknél add meg a kötő/nemkötő párok helyzetét, a σ/π-kötések számát, a téralkatot, a polaritást vagy delokalizációt, illetve a központi iont és a ligandumokat!",
      answer: "CO₂: két kettős kötés (2 σ + 2 π), a C-en nincs nemkötő pár, AX₂ → lineáris, 180°, apoláris. SO₂: két S=O kötés (2 σ + 2 π), a S-en egy nemkötő pár, AX₂E → szögletes, kb. 119°, poláris. CO₃²⁻: három C–O kötés, a π-elektronok delokalizáltak, AX₃ → trigonális sík, 120°, mindhárom kötés azonos hosszú. [Cu(NH₃)₄]²⁺: központi ion Cu²⁺, négy semleges NH₃ ligandum, koordinációs szám 4, a ligandumok N-atomjának nemkötő párja koordinál; a komplex töltése +2, mélykék. A közös gondolat: a nemkötő pár és a téralkat mindegyik esetben meghatározza a tulajdonságot.",
      keywords: ["lineáris", "szögletes", "delokalizáció", "trigonális sík", "Cu2+", "NH3", "koordinációs szám"],
      explain: "Ez a feladat az 1., 2., 3. és 5. leckét köti össze: a Lewis-szerkezetből a kötéseken át a téralkathoz és a komplexhez jutunk.",
      retry: "Menj végig a soron: Lewis → domének → AXmEn → téralkat → polaritás/delokalizáció."
    },
    {
      id: "mo-p12", type: "text",
      q: "Miért egyenértékű a négy N–H kötés az NH₄⁺ ionban, ha az egyik datív kötéssel jött létre?",
      answer: "A datív kötés csak a létrejött módjára utal: a nitrogén nemkötő elektronpárját a H⁺ ion fogadja be. A kialakulás után a négy kötés között nincs különbség, mindegyik ugyanolyan kovalens kötés. Ezt az is igazolja, hogy az ion tetraéderes, mind a négy kötésszög 109,5°, és a kötéshosszok azonosak.",
      keywords: ["datív", "egyenértékű", "tetraéderes", "109,5"],
      explain: "A származási mód nem befolyásolja a kész kötés tulajdonságait."
    }
  ],
  pretest: [
    {
      id: "mo-pre1", type: "mcq",
      q: "Mennyi nemkötő elektronpár van a nitrogénen az NH₃ molekulában?",
      options: ["0", "1", "2", "3"], correct: 1,
      explain: "A N 5 vegyértékelektronjából három kötő párt használ el, egy pár marad."
    },
    {
      id: "mo-pre2", type: "mcq",
      q: "Melyik kötés a legerősebb?",
      options: ["C–C", "C=C", "C≡C", "mindegyik egyforma"], correct: 2,
      explain: "A hármas kötés a legrövidebb és legnagyobb kötési energiájú."
    },
    {
      id: "mo-pre3", type: "mcq",
      q: "Milyen téralkatú a CH₄?",
      options: ["lineáris", "sík", "tetraéderes", "piramis"], correct: 2,
      explain: "Négy kötő domén, nincs nemkötő pár: AX₄, tetraéderes, 109,5°."
    },
    {
      id: "mo-pre4", type: "mcq",
      q: "Mi a komplex ion központja jellemzően?",
      options: ["nemfém atom", "fémion", "hidrogénion", "halogénion"], correct: 1,
      explain: "A komplex központi ionja jellemzően fémkation, körülötte ligandumokkal."
    },
    {
      id: "mo-pre5", type: "numeric",
      q: "Mekkora a kötésszög a lineáris CO₂ molekulában (fokban)?",
      answer: 180, unit: "°", tolerance: 0,
      steps: ["Adatok: CO₂, két kettős kötés a C körül.", "A VSEPR szerint két kötő domén, nemkötő pár nélkül: AX₂.", "Mértékegység-ellenőrzés: a kötésszöget fokban (°) adjuk meg.", "Kerekítés: pontos érték, 180°.", "Értelmezés: a lineáris téralkat miatt a molekula apoláris."]
    }
  ],
  recall: [
    { id: "mo-r1", lessonId: "molekulak-l1", q: "Mit nevezünk nemkötő elektronpárnak?", a: "Egy atomhoz tartozó, kötésben nem részt vevő elektronpár.", accept: ["lone pair", "egyedülálló elektronpár", "szabad elektronpár"] },
    { id: "mo-r2", lessonId: "molekulak-l1", q: "Hogyan keletkezik a H₃O⁺ ion?", a: "H₂O + H⁺ → H₃O⁺, a víz oxigénjének nemkötő párjával (datív kötés).", accept: ["H2O + H+ = H3O+", "H₂O + H⁺ = H₃O⁺", "protonfelvétellel"] },
    { id: "mo-r3", lessonId: "molekulak-l2", q: "Mennyi π-kötés van a hármas kötésben?", a: "Kettő (az egyik kötés σ, a másik kettő π).", accept: ["2", "kettő"] },
    { id: "mo-r4", lessonId: "molekulak-l2", q: "Mi van a benzol delokalizációja mögött?", a: "A hat szén p-pályája generalizált π-rendszert alkot, ezért minden C–C kötés azonos.", accept: ["6 pi elektron", "aromás elektronrendszer", "rezonancia"] },
    { id: "mo-r5", lessonId: "molekulak-l3", q: "Milyen téralkatú az NH₃ és mekkora kb. a kötésszege?", a: "Trigonális piramis, kb. 107°.", accept: ["piramis", "107 fok", "AX3E"] },
    { id: "mo-r6", lessonId: "molekulak-l3", q: "Miért apoláris a CCl₄?", a: "A tetraéderes téralkatban a négy poláris C–Cl kötés dipólusa kioltja egymást.", accept: ["dipólusok kioltják", "eredő dipólus nulla", "szimmetrikus tetraéder"] },
    { id: "mo-r7", lessonId: "molekulak-l4", q: "Hogyan vezethető le a CO₃²⁻ ion a szénsavból?", a: "A H₂CO₃ két H⁺-iont ad le: H₂CO₃ − 2H⁺ = CO₃²⁻.", accept: ["H2CO3 - 2H+ = CO3 2-", "két proton leadásával"] },
    { id: "mo-r8", lessonId: "molekulak-l5", q: "Mi a [Cu(NH₃)₄]²⁺ koordinációs száma és töltése?", a: "Koordinációs száma 4, töltése +2.", accept: ["4 és +2", "négy ligandum, kétszeres pozitív"] }
  ]
};
