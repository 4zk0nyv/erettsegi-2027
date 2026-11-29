/* Források: hivatalos követelmény (2.7 Fémek, 1828–2127. sor); szervetlen_kemia_11.pdf;
   19_Fémek_és_vegyületeik_I_ELTE_Szalai István.pdf; 20_Fémek_és_vegyületeik_II_ELTE_Szalai István.pdf;
   13_Elektrokémia_ELTE_Varga Imre.pdf; 3_Kémiai kötések_BME_Rapi Zsolt.pdf;
   Fémek 49-58.pdf; kiserletek_emelt_erettsegi.pdf. */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["femek"] = {
  intro: `<p>A fémek a vizsga egyik legsűrűbb szervetlen témaköre: nem elég „tudni”, hogy a vas rozsdásodik vagy az alumínium könnyű — <b>a szerkezetből, a standardpotenciálokból és a reakciókörülményekből kell levezetned a viselkedést</b>. A hivatalos követelmény (2.7) kifejezetten megkívánja a megadott adatok alapján történő értelmezést: miért vezet a fém, miért keményebb az ötvözet, miért oldódik a cink lúgban, miért véd a horganyzás, és mennyi fém nyerhető egy adott ércből.</p>
<p>A galvánelem és az elektrolízis <a href="#/tananyag/elektrokemia">elektrokémiai</a> alapjait itt csak annyira idézzük fel, amennyire a fémkinyeréshez és a korrózióhoz szükséges; a részletes Nernst-számításokat az elevenítsd fel ott. A <span class="badge badge-brand">EMELT</span> jelölésű részek (amfoter jelleg, passziválódás, elemi cella alapján számolt sűrűség, fémkinyerési hozam és Faraday-számítás) különösen gyakran jelennek meg a felső szintű feladatokban.</p>`,
  meta: {
    level: "emelt",
    estimatedMinutes: 150,
    objectives: [
      "A fémes kötés és a fémrács alapján indokolni a színt, a vezetőképességet, a sűrűséget és a képlékenységet, ötvözetek adatait értelmezni.",
      "A standardpotenciálok sorrendjéből eldönteni, hogy egy fém reagál-e vízzel, savval vagy egy másik fém sóoldatával.",
      "Áttekinteni a fémelőállítás három fő útját (kémiai redukció, elektrolízis, kohászat), és gazdaságossági szempontokat mérlegelni.",
      "Elmagyarázni az alumínium, a vas, a réz és a nemesfémek reakcióit, az amfoter viselkedést és a passziválódást.",
      "Elemezni a rozsdaképződést, a helyi elemet és a korrózióvédelmi módszereket, egy egyszerű galvánelem működését.",
      "Biztonságosan elvégezni fémkinyerési, hozamos és galvánelemes számításokat lépésről lépésre."
    ],
    prerequisites: [
      { id: "atomszerkezet", title: "Atomszerkezet", why: "A vegyértékelektronok, az ionok töltése és a periódusos rendszer trendjei nélkül nem érthető a fémes kötés és a reakciókészségi sor." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A fémrács, a koordinációs szám és az elemi cella fogalmai itt hasznosulnak újra." },
      { id: "kemiai-valtozasok", title: "Kémiai átalakulások", why: "A redoxi egyenletek rendezése és az oxidáció/redukció fogalma minden reakcióhoz kell." },
      { id: "egyenletekkel", title: "Számítások egyenletekkel", why: "A mólarányok, a hozam és a korlátozó reagens a fémkinyerési feladatok alapja." },
      { id: "elektrokemia", title: "Elektrokémia", why: "A standardpotenciál, a galvánelem és a Faraday-törvények részletes tárgyalása ide tartozik; ide hivatkozunk vissza." }
    ],
    overview: [
      "1–2. lecke: szerkezet és tulajdonságok, majd a reakciókészségi sor gyakorlati használata.",
      "3. lecke: hogyan nyerünk fémet ércből – szenes, hidrogénes, termites redukció és olvadékelektrolízis.",
      "4. lecke: az egyes fémek (Al, Fe, Cu, Ag, Au, Zn) sajátos viselkedése, az amfoter jelleg és a passziválódás.",
      "5. lecke: korrózió, helyi elem, védelem és a Daniell-féle galvánelem.",
      "6. lecke: összefoglaló számítások – hozam, Faraday-törvény, cellafeszültség."
    ],
    route: [
      "1. Olvasd el a fémes kötést és nézd át a rácsok adatait (femek-l1).",
      "2. Tanuld meg a standardpotenciál-sort, és próbálj meg reakciókat jövendölni (femek-l2).",
      "3. Kövesd végig a fémelőállítási utakat (femek-l3).",
      "4. Ütköztesd az egyes fémek tulajdonságait egy táblázatban (femek-l4).",
      "5. Értsd meg a korróziót és a védelmet a galvánelem mintájára (femek-l5).",
      "6. Oldd meg a számításokat, majd térj vissza a hibás kártyákhoz (femek-l6)."
    ],
    sources: [
      { label: "Hivatalos követelmény – 2.7 Fémek (1828–2127. sor)", path: "helyi forrás (2.0: nem mellékelt)", covers: "A teljes témakör követelményei: tulajdonságok, ötvözetek, előállítás, korrózió, s-mező, Al, vascsoport, rézcsoport, cink, higany, KMnO₄." },
      { label: "Hivatalos követelmény (PDF)", path: "helyi forrás (2.0: nem mellékelt)", covers: "A 2.7 fejezet hivatalos szövege." },
      { label: "Szervetlen kémia 11. évfolyam", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fémek általános tulajdonságai, reakciói, kohászat, korrózió." },
      { label: "Fémek és vegyületeik I. – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fémes kötés, reakciókészségi sor, s-mező és alumínium." },
      { label: "Fémek és vegyületeik II. – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "d-mező fémei, vas, réz, cink, korrózió, ötvözetek." },
      { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Standardpotenciálok, galvánelem, elektrolízis és Faraday-számítások alapjai." },
      { label: "Kémiai kötések – BME, Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fémrács, elemi cella, koordinációs szám – a sűrűségszámítás háttere." },
      { label: "Fémek szóbeli tételek 49–58", path: "", covers: "Szóbeli kérdések a fémek tulajdonságairól és reakcióiról." },
      { label: "Emelt érettségi kísérletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vas rézgálicban, korróziós kísérletek, termit bemutató." }
    ]
  },
  sections: [
    {
      id: "femek-l1",
      title: "Fémes kötés, fémrács és fizikai tulajdonságok – ötvözetek",
      minutes: 25,
      objectives: [
        "Leírni a fémes kötés lényegét és a fémrács felépítését.",
        "Adatok alapján összekapcsolni a szerkezetet a színnel, a vezetőképességgel, a sűrűséggel és a képlékenységgel.",
        "Megkülönböztetni a beékelődéses és a helyettesítéses ötvözetet, indokolni a tulajdonságváltozást.",
        "Kiszámolni egy fém sűrűségét az elemi cella adataiból (emelt)."
      ],
      prerequisites: ["Kémiai kötések – fémrács, elemi cella", "Atomszerkezet – vegyértékelektronok"],
      html: `
        <p>A <b>fémes kötés</b> a fémekben jelen lévő, delokalizált (nem egy adott atomhoz kötött) vegyértékelektronok és a pozitív fémion-törzsek közötti vonzás. Mivel az elektronok nem egy irányba kötöttek, a kötés <b>nem irányított</b>. Ezt az egyszerű modellt „elektronfelhőben úszó ionoknak” is szokták nevezni.</p>
        <table class="mini-table">
          <tr><th>Tulajdonság</th><th>Jellemző adat</th><th>Szerkezeti magyarázat</th></tr>
          <tr><td>Fémes fény, szín</td><td>Ezüstfehér: Al, Fe, Ag; vöröses: Cu; sárga: Au</td><td>A delokalizált elektronok széles hullámhossztartományban elnyelik, majd visszasugározzák a fényt. A réz és az arany esetén a d-alhéjról a vezetési sávba történő átmenetek miatt bizonyos hullámhosszok hiányoznak a visszaverődő fényből.</td></tr>
          <tr><td>Elektromos vezetés</td><td>Ag &gt; Cu &gt; Au &gt; Al (kb. rendszer)</td><td>A szabad elektronok az elektrónok irányított mozgása révén áramot szállítanak. Ötvözetben az idegen atomok szórják az elektronokat → a vezetőképesség csökken.</td></tr>
          <tr><td>Hővezetés</td><td>Cu, Al: kiváló</td><td>Az elektronok mellett a rács rezgései (fononok) is energiát szállítanak.</td></tr>
          <tr><td>Képlékenység, nyújthatóság</td><td>Ag, Cu, Al jól megmunkálható</td><td>A nem irányított kötés miatt az atomsíkok elcsúszhatnak úgy, hogy a kötés közben folyamatosan újra kialakul.</td></tr>
          <tr><td>Sűrűség</td><td>Könnyűfémek (&lt; 5 g/cm³): Mg 1,74; Al 2,70; Ti 4,5. Nehézfémek (&gt; 5 g/cm³): Fe 7,87; Cu 8,96; Pb 11,3; Au 19,3</td><td>A sűrűséget az atomtömeg és az atomicus térfogat (rács szerkezete) együtt határozza meg; nem azonos az atomtömeggel.</td></tr>
        </table>
        <h4>A fémrács néhány gyakori típusa</h4>
        <div class="formula-block">
          fcc (kockalapcentrált): 4 atom/cella, koordinációs szám 12 – Al, Cu, Ag, Au<br>
          bcc (köbtörzscentrált): 2 atom/cella, koordinációs szám 8 – α-Fe, Cr, W<br>
          hcp (hexagonális tömör): 6 atom/cella, koordinációs szám 12 – Mg, Zn, Ti
        </div>
        <p><span class="badge badge-brand">EMELT</span> <b>Kidolgozott példa – sűrűség az elemi cellából.</b> Az alumínium fcc cella éle a = 0,405 nm. Mennyi a sűrűsége?</p>
        <div class="step-list">
          <div><b>Adatok:</b> a = 0,405 nm = 4,05 · 10⁻⁸ cm; Z = 4 atom/cella; M(Al) = 27 g/mol; N<sub>A</sub> = 6,02 · 10²³ mol⁻¹.</div>
          <div><b>Összefüggés:</b> ρ = m(cella) / V(cella), ahol m(cella) = Z · M / N<sub>A</sub> és V(cella) = a³.</div>
          <div><b>Rendezés – behelyettesítés:</b> V = (4,05 · 10⁻⁸ cm)³ ≈ 6,64 · 10⁻²³ cm³; m = 4 · 27 / (6,02 · 10²³) ≈ 1,79 · 10⁻²² g.</div>
          <div><b>Mértékegység:</b> g / cm³.</div>
          <div><b>Kerekítés – értelmezés:</b> ρ = 1,79 · 10⁻²² / 6,64 · 10⁻²³ ≈ <b>2,70 g/cm³</b>. Ez egybevág a táblázati értékkel, tehát a modell és a mérés összhangban van.</div>
        </div>
        <h4>Ötvözetek</h4>
        <p>Az <b>ötvözet</b> két vagy több elem – rendszerint fém – homogén keveréke, amelyet olvasztással vagy szinterezéssel állítanak elő.</p>
        <div class="step-list">
          <div><b>1. Beékelődéses ötvözet:</b> a kisebb atomok a fémrács hézagaiba kerülnek. Példa: a szén beékelődése a vas rácsába → acél, illetve öntöttvas.</div>
          <div><b>2. Helyettesítéses ötvözet:</b> hasonló méretű atomok váltják fel egymást a rácsban. Példa: sárgaréz (Cu–Zn), bronz (Cu–Sn), rozsdamentes acél (Fe–Cr–Ni).</div>
          <div><b>3. Tulajdonságváltozás:</b> az idegen atomok akadályozzák az atomsíkok csúszását → <b>keménység nő</b>; gyakran <b>olvadáspont csökken</b> (pl. ón–ólom forrasz); a vezetőképesség csökken; Cr hozzáadásakor sűrű Cr₂O₃ film alakul ki → <b>korrózióállóság nő</b>.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> „Minden fém ezüstszínű.” Nem: a réz vöröses, az arany sárga, a bizmut kissé rózsás. A színt a delokalizált elektronok energiaszintjei és a hullámhosszfüggő elnyelés határozzák meg.</div>
        <div class="callout"><b>Kapcsolódás:</b> a rácsok és az elemi cella részletesebb tárgyalása a <a href="#/tananyag/kemiai-kotesek">Kémiai kötések</a> témakörben található.</div>
      `,
      commonMistakes: [
        { mistake: "A fémes kötést irányított kovalens kötésnek tartják.", why: "A delokalizált elektronok nem egy-egy atompárhoz tartoznak, ezért a kötés nem irányított. Emiatt képlékenyek a fémek." },
        { mistake: "A sűrűséget csak a rendszám vagy az atomtömeg alapján ítélik meg.", why: "A sűrűség = tömeg/térfogat; az atomtömeg mellett a rács szerkezete és az atomok közötti tér is számít (Al 2,70, Au 19,3 g/cm³)." },
        { mistake: "Azt mondják, az ötvözet mindig magasabb olvadáspontú, mint az összetevői.", why: "Gyakran éppen alacsonyabb (pl. forrasz, ötvözetek eutektikuma). A keménység viszont általában nő." },
        { mistake: "A réz és az arany színét a felületi festékből magyarázzák.", why: "Ez anyagszerkezeti jelenség: a d-elektronok és a delokalizált elektronok energiakülönbségei bizonyos színeket kiszűrnek a visszaverődő fényből." }
      ],
      summary: [
        "A fémes kötés delokalizált elektronok és pozitív iontörzsek vonzása, nem irányított.",
        "A szabad elektronok magyarázzák az elektromos és hővezetést, a fémes fényt; a síkcsúszás a képlékenységet.",
        "Könnyűfémek: < 5 g/cm³ (Al, Mg, Ti); nehézfémek: > 5 g/cm³ (Fe, Cu, Pb, Au).",
        "fcc: 4 atom/cella, KoSZ 12; bcc: 2 atom/cella, KoSZ 8; hcp: KoSZ 12.",
        "Az ötvözet keménysége nő, vezetőképessége csökken, olvadáspontja gyakran lecsökken; Cr adagolásával korrózióálló lesz."
      ],
      selfCheck: [
        "Miért nem irányított a fémes kötés, és ebből hogyan következik a képlékenység?",
        "Melyik adat alapján döntöd el, hogy könnyű- vagy nehézfémről van szó?",
        "Hány atom van egy fcc és egy bcc elemi cellában? Mekkora a koordinációs szám?",
        "Miért vezet rosszabbul a sárgaréz, mint a tiszta réz?",
        "Magyarázd meg egy mondattal, miért keményebb az acél a tiszta vasnál!"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.7 Tulajdonságok, Ötvözetek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szín, hő- és elektromos vezetőképesség, sűrűség, ötvözetek típusainak értelmezése megadott információk alapján." },
        { label: "Kémiai kötések – BME, Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fémrács, elemi cella, koordinációs szám." },
        { label: "Fémek I. – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fémes kötés és fizikai tulajdonságok." }
      ]
    },
    {
      id: "femek-l2",
      title: "Reakciókészségi sor – fémek reakciói vízzel, savakkal és sóoldatokkal",
      minutes: 25,
      objectives: [
        "Értelmezni a standardpotenciálok sorát, és előre jelezni egy fém reakcióképességét.",
        "Felírni a vízzel, nem oxidáló és oxidáló savakkal, illetve sóoldatokkal lejátszódó reakciókat.",
        "Felismerni a kivételeket (lúgfémek vízzel, Al oxidrétege, oxidáló savak, passziválódás).",
        "Áttekinteni az s-mező fémeinek sajátos viselkedését és lángfestésüket."
      ],
      prerequisites: ["Redoxireakciók, oxidációs szám", "femek-l1 – fémes kötés", "Elektrokémia – standardpotenciál alapok"],
      html: `
        <p>A <b>standardpotenciál</b> (E°) egy adott redoxipár standard körülmények között (25 °C, 1 mol/dm³, 100 kPa) mért redukciós potenciálja, voltban. Minél <b>negatívabb</b> egy fém E° értéke, annál könnyebben ad le elektront, tehát annál <b>erősebb redukálószer</b>. A fémeket E° szerint rendezve kapjuk az <b>elektokémiai (reakciókészségi) sort</b>.</p>
        <div class="formula-block">
          K −2,93 | Ca −2,87 | Na −2,71 | Mg −2,37 | Al −1,66 | Zn −0,76 | Fe −0,44 | Sn −0,14 | Pb −0,13 | <b>H 0,00</b> | Cu +0,34 | Ag +0,80 | Au +1,50 &nbsp; (V)
        </div>
        <p>Ha egy cellában a negatívabb E° értékű pár oxidálódik, a pozitívabb redukálódik: <span class="formula">E°<sub>cell</sub> = E°<sub>katód</sub> − E°<sub>anód</sub></span>. Ha az eredmény pozitív, a reakció önként lejátszódik. A koncentrációktól függő eseteket a Nernst-egyenlet írja le — ezt a <a href="#/tananyag/elektrokemia">Elektrokémia</a> témakörben tárgyaljuk részletesen, itt csak standard értékeket használunk.</p>
        <h4>1. Reakció vízzel</h4>
        <div class="step-list">
          <div><b>Lúgfémek (K, Na):</b> hideg vízzel hevesen. 2Na + 2H₂O → 2NaOH + H₂↑</div>
          <div><b>Alkáliföldfémek (Ca, Sr, Ba):</b> hideg vízzel lassabban. Ca + 2H₂O → Ca(OH)₂ + H₂↑</div>
          <div><b>Magnézium:</b> hideg vízben szinte nem, forró vízben/gőzben reagál. Mg + 2H₂O(g) → Mg(OH)₂ + H₂↑</div>
          <div><b>Alumínium:</b> oxidréteg védi; a réteg eltávolítása után reagál, de a friss felület azonnal passziválódik.</div>
          <div><b>Vas:</b> csak izzó vasgőzzel: 3Fe + 4H₂O(g) → Fe₃O₄ + 4H₂↑</div>
          <div><b>Cu, Ag, Au:</b> vízzel egyáltalán nem reagálnak (E° > 0).</div>
        </div>
        <h4>2. Reakció savakkal</h4>
        <p><b>Nem oxidáló savak</b> (híg HCl, híg H₂SO₄): csak a H-nél negatívabb potenciálú fémek oldódnak, hidrogén fejlődik.</p>
        <div class="formula-block">Zn + 2HCl → ZnCl₂ + H₂↑ &nbsp;&nbsp; és &nbsp;&nbsp; Zn + 2H⁺ → Zn²⁺ + H₂↑<br>Fe + H₂SO₄(híg) → FeSO₄ + H₂↑ &nbsp;|&nbsp; Cu + HCl(híg) → <b>nincs reakció</b></div>
        <p><b>Oxidáló savak</b> (tömény HNO₃, tömény H₂SO₄) az anionjuk miatt képesek oxidálni a nemesebb fémeket is, de hidrogén helyett SO₂, NO, illetve NO₂ keletkezik. <span class="badge badge-brand">EMELT</span></p>
        <div class="formula-block">
          Cu + 2H₂SO₄(tömény) → CuSO₄ + SO₂↑ + 2H₂O<br>
          3Cu + 8HNO₃(híg) → 3Cu(NO₃)₂ + 2NO↑ + 4H₂O<br>
          Cu + 4HNO₃(tömény) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O
        </div>
        <div class="callout"><b>Biztonság:</b> a tömény savakkal és a felszabaduló NOₓ, SO₂ gázokkal végzett kísérletek <b>csak tanári bemutatóban, elszívó alatt</b> végezhetők; otthon tilos.</div>
        <h4>3. Reakció sóoldatokkal</h4>
        <p>A reakciókészségi sorban <b>előbb álló (negatívabb E°-jű) fém kiszorítja a később állót a sóoldatból</b>.</p>
        <div class="formula-block">
          Fe + CuSO₄ → FeSO₄ + Cu &nbsp;&nbsp;(E° = +0,34 − (−0,44) = +0,78 V)<br>
          Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag &nbsp;&nbsp;(E° = +0,80 − (+0,34) = +0,46 V)<br>
          Cu + FeSO₄ → nincs reakció &nbsp;&nbsp;(E° = −0,44 − (+0,34) = −0,78 V)
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a K, Na, Ca nem „kiszorítja” a rezet a rézgálic-oldatból — előbb a <b>vízzel</b> reagálnak. Az alumínium pedig oxidrétege miatt látszólag nem reagál, bár a potenciálja erre alkalmas lenne.</div>
        <h4>4. Az s-mező fémei <span class="badge badge-brand">EMELT</span></h4>
        <p>Az alkáli- (ns¹) és alkáliföldfémek (ns²) elektronegativitása kicsi, ionjaik színtelenek. Vegyületeikben csak +1, illetve +2 oxidációs számúak. Levegőn gyorsan oxidálódnak, ezért nátriumot és káliumot petróleum alatt, kalciumot szárazon, légmentesen tárolunk.</p>
        <div class="step-list">
          <div><b>Lángfestés:</b> Na – élénksárga, K – lila, Ca – téglavörös, Sr – karmazsinvörös, Ba – zöld. A színt a gerjesztett elektron visszatérésekor kibocsátott foton energiája adja.</div>
          <div><b>Oxigén:</b> 4Li + O₂ → 2Li₂O; 2Na + O₂ → Na₂O₂ (peroxid); K + O₂ → KO₂ (szuperoxid) — a nehezebb fémek nagyobb ionjai a nagyobb aniont is stabilizálják.</div>
          <div><b>Klór:</b> 2Na + Cl₂ → 2NaCl (a klór belégzése mérgező, csak bemutató).</div>
          <div><b>Élettan:</b> K⁺, Na⁺, Mg²⁺, Ca²⁺ nélkülözhetetlen ionok; a Ba²⁺ és Sr²⁺ viszont mérgező.</div>
        </div>
        <p><b>Kidolgozott döntési példa.</b> Reagál-e a vas rézgálic-oldattal?</p>
        <div class="step-list">
          <div><b>Adatok:</b> E°(Cu²⁺/Cu) = +0,34 V; E°(Fe²⁺/Fe) = −0,44 V.</div>
          <div><b>Összefüggés:</b> a negatívabb E°-jű fém az anód: E°<sub>cell</sub> = E°<sub>katód</sub> − E°<sub>anód</sub>.</div>
          <div><b>Behelyettesítés:</b> E°<sub>cell</sub> = 0,34 − (−0,44) = +0,78 V.</div>
          <div><b>Értelmezés:</b> pozitív → a vas oxidálódik, a Cu²⁺ redukálódik: Fe + Cu²⁺ → Fe²⁺ + Cu. A kék oldat színe halványodik, vöröses réz válik ki, a vas tömegben csökken, a kivált réz tömege nagyobb lesz.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A pozitívabb E° értéket tekintik erősebb redukálószernek.", why: "A negatívabb E° jelent erősebb redukálószert (könnyebb elektronleadás). A pozitívabb E° erősebb oxidálószert jelent." },
        { mistake: "Azt írják, a réz oldódik híg sósavban.", why: "A réz E°-ja +0,34 V, tehát nem képes redukálni a H⁺-ot. Csak oxidáló savak oldják." },
        { mistake: "A standardpotenciál-különbséget reakciósebességként értelmezik.", why: "Az E° a termodinamikai hajtóerőt mutatja, nem a sebességet; a lassú reakciót aktiválási energia vagy passziváló film okozhatja." },
        { mistake: "Az s-mező fémeket vízben tárolják.", why: "Na és K hevesen reagál a vízzel, ezért petróleum/paraffin alatt tárolandók." }
      ],
      summary: [
        "Minél negatívabb E°, annál aktívabb a fém: előbb oxidálódik, és kiszorítja a nemesebbet sóoldatból.",
        "Híg nem oxidáló savval csak a H-nél negatívabb E°-jű fémek fejlesztenek H₂-t.",
        "Oxidáló savak a rezet is oldják, de SO₂, NO vagy NO₂ keletkezik H₂ helyett.",
        "K, Na, Ca előbb vízzel reagálnak; az Al oxidrétege miatt látszólag inert.",
        "Az s-mező fémei ns¹/ns² vegyértékkel, lángfestéssel és erős redukáló hatással jellemezhetők."
      ],
      selfCheck: [
        "Melyik fém képes kiszorítani az ezüstöt ezüst-nitrát-oldatból, és miért?",
        "Miért nem fejlődik hidrogén, ha rezet teszünk tömény salétromsavba?",
        "Számold ki E°<sub>cell</sub> értékét a Zn–Cu és a Zn–Fe párosra!",
        "Milyen különbség van a Na és a Mg vízzel való reakciója között?",
        "Melyik lángfestési szín tartozik a káliumhoz és melyik a báriumhoz?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.7.1, 2.7.2, reakciókészségi sor", path: "helyi forrás (2.0: nem mellékelt)", covers: "s-mező, Al, vas, réz, cink reakciói vízzel, savakkal; standardpotenciál." },
        { label: "Fémek I. – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elektronegativitás, standardpotenciálok, lángfestés." },
        { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "E°<sub>cell</sub> számítása és az elektródok szerepe." }
      ]
    },
    {
      id: "femek-l3",
      title: "Fémek előállítása – kémiai redukció, elektrolízis, kohászat",
      minutes: 25,
      objectives: [
        "Hozzárendelni az előállítási módszert a fém reakciókészségéhez.",
        "Felírni a szenes, hidrogénes és termites redukció, valamint az olvadékelektrolízis egyenleteit.",
        "Áttekinteni a vas- és alumíniumgyártás fő lépéseit.",
        "Faraday-törvénnyel és hozammal számolni (emelt)."
      ],
      prerequisites: ["femek-l2 – reakciókészségi sor", "Redoxi egyenletek rendezése", "Elektrokémia – elektrolízis alapjai"],
      html: `
        <p>Az előállítás módját a fém <b>reakciókészsége</b> határozza meg: minél nehezebb egy fémiont redukálni, annál erősebb eszköz kell hozzá. A hivatalos követelmény szerint érteni kell az alkalmazott módszer, az anyagi minőség, a tisztaság és a gazdaságosság kapcsolatát.</p>
        <div class="step-list">
          <div><b>1. Nagyon aktív fémek (K – Al):</b> vizes oldatban a víz redukálódna helyettük, ezért <b>olvadékelektrolízissel</b> állítják elő őket. Pl. 2NaCl(olv) → 2Na + Cl₂↑; MgCl₂(olv) → Mg + Cl₂↑.</div>
          <div><b>2. Közepesen aktív fémek (Zn – Pb, Fe):</b> <b>kémiai redukcióval</b>, leggyakrabban szén-monoxiddal (szenes redukció), hidrogénnel vagy egy aktívabb fémmel (termit).</div>
          <div><b>3. Nemesfémek (Cu, Ag, Au):</b> előfordulhatnak elemi állapotban; szulfidérceiket pörköléssel és redukcióval, illetve különleges eljárásokkal (amalgám, ciánozás) dolgozzák fel.</div>
        </div>
        <h4>Vas- és acélgyártás</h4>
        <div class="formula-block">
          CaCO₃ → CaO + CO₂↑ &nbsp;(mészkő égetése)<br>
          CaO + SiO₂ → CaSiO₃ &nbsp;(salak képződése – a kovasav eltávolítása)<br>
          Fe₂O₃ + 3CO → 2Fe + 3CO₂ &nbsp;(a fő redukciós lépés)<br>
          C + CO₂ ⇌ 2CO &nbsp;(a redukáló gáz keletkezése a kokszból)
        </div>
        <p>A nyersvas szénben gazdag (kb. 4–5%), törékeny; az acél széntartalma kisebb (általában &lt; 2,14%). Az <b>öntöttvas</b> és az <b>acél</b> tehát nem külön elem, hanem különböző széntartalmú <a href="#/tananyag/femek">vasötvözet</a>. A finomítás során a S, P és a felesleges C eltávolítása történik.</p>
        <h4>Termit (Al + vas(III)-oxid)</h4>
        <div class="formula-block">Fe₂O₃ + 2Al → 2Fe + Al₂O₃ &nbsp;&nbsp; ΔH &lt; 0 (nagyon exoterm)</div>
        <p>Az alumínium vonzza az oxigént, így a vasat kiszorítja az oxidjából. A reakció hőmérséklete eléri az olvadt vas hőmérsékletét, ezért hegesztésre is használják.</p>
        <div class="callout"><b>Bemutató – otthon nem végezhető!</b> Alumíniumpor és Fe₂O₃ keveréke, Mg-csíkkal gyújtva több ezer °C-on olvadt vasat ad. Csak tanár által, homokágyban, védőpajzs mögött, megfelelő tűzvédelemmel.</div>
        <h4>Alumíniumgyártás</h4>
        <div class="step-list">
          <div><b>1. Bayer-eljárás:</b> a bauxitot (Al₂O₃·xH₂O + Fe₂O₃ + SiO₂) tömény NaOH-oldattal feltárják; a vas-oxid vörös iszapként visszamarad, alumínium-hidroxid oldódik: Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄].</div>
          <div><b>2. Kalcinálás:</b> 2Al(OH)₃ → Al₂O₃ + 3H₂O. A tiszta Al₂O₃ a <b>timföld</b>.</div>
          <div><b>3. Olvadékelektrolízis:</b> kriolit (Na₃AlF₆) olvadékában kb. 950 °C-on. Katód: Al³⁺ + 3e⁻ → Al. Anód (szén): 2O²⁻ + C → CO₂ + 4e⁻. Összesen: 2Al₂O₃ + 3C → 4Al + 3CO₂↑.</div>
          <div><b>4. Gazdaságosság:</b> rendkívül energiaigényes, de nagy tisztaságú alumíniumot ad; ezért az újrahasznosítás (szekunder Al) energiaigénye töredéke az elsődleges gyártásnak.</div>
        </div>
        <p><span class="badge badge-brand">EMELT</span> <b>Faraday-számítás – alumínium.</b> 100 kA áramot 1,00 órán át vezetünk az olvadékon. Mennyi alumínium válik ki? (F = 96 485 C/mol; M(Al) = 27 g/mol; z = 3.)</p>
        <div class="step-list">
          <div><b>Adatok:</b> I = 100 000 A; t = 3600 s; z = 3; F = 96 485 C/mol; M = 27 g/mol.</div>
          <div><b>Összefüggés:</b> Q = I · t; n(e⁻) = Q / F; n(Al) = n(e⁻) / z; m = n · M.</div>
          <div><b>Behelyettesítés:</b> Q = 100 000 · 3600 = 3,60 · 10⁸ C; n(e⁻) = 3,60 · 10⁸ / 96 485 ≈ 3731 mol; n(Al) ≈ 1244 mol.</div>
          <div><b>Mértékegység:</b> C → mol → g.</div>
          <div><b>Kerekítés – értelmezés:</b> m ≈ 1244 · 27 ≈ 33 600 g = <b>33,6 kg alumínium</b> óránként.</div>
        </div>
        <p><b>Kémiai redukció – vas.</b> 100 kg Fe₂O₃-ból 92%-os hozammal mennyi vasat kapunk? (M(Fe₂O₃) = 160 g/mol; M(Fe) = 56 g/mol.)</p>
        <div class="step-list">
          <div><b>Adatok és összefüggés:</b> Fe₂O₃ + 3CO → 2Fe + 3CO₂, tehát 1 mol ércből 2 mol vas.</div>
          <div><b>Rendezés:</b> n(Fe₂O₃) = 100 000 g / 160 g/mol = 625 mol; n(Fe) = 1250 mol.</div>
          <div><b>Behelyettesítés – mértékegység:</b> m<sub>elméleti</sub> = 1250 · 56 = 70 000 g = 70,0 kg.</div>
          <div><b>Kerekítés – értelmezés:</b> m<sub>tényleges</sub> = 70,0 · 0,92 = <b>64,4 kg vas</b>. A különbség a salakban, illetve a nem teljes redukcióban veszik el.</div>
        </div>
        <div class="callout"><b>Kapcsolódás:</b> az elektrolízis anód–katód szabályai és a Nernst-egyenlet részletesen a <a href="#/tananyag/elektrokemia">Elektrokémia</a> oldalon találhatók.</div>
      `,
      commonMistakes: [
        { mistake: "Az alkálifémeket vizes oldat elektrolízisével akarják előállítani.", why: "A víz redukálódna a fémion helyett; ezért kell olvadékelektrolízis." },
        { mistake: "A termit reakciójában a vasat tekintik redukálószernek.", why: "Az alumínium a redukálószer (negatívabb E°), a Fe₂O₃ az oxidálószer." },
        { mistake: "A Faraday-számításnál elfelejtik az z = 3-at az alumíniumnál.", why: "Egy mol Al³⁺ redukciójához 3 mol elektron kell: m = M·I·t/(z·F)." },
        { mistake: "A hozamot a kiinduló anyag tömegére alkalmazzák.", why: "A hozam mindig az elméletileg számolt terméktömegre vonatkozik." }
      ],
      summary: [
        "K – Al: olvadékelektrolízis; Zn – Pb: kémiai redukció; nemesfémek: elemi előfordulás vagy külön eljárás.",
        "A vasat CO-val redukálják: Fe₂O₃ + 3CO → 2Fe + 3CO₂; a CaO a SiO₂-t salakká köti.",
        "Al: bauxit → timföld → olvadékelektrolízis kriolitban; a szénanód CO₂-vé fogy.",
        "Termit: Fe₂O₃ + 2Al → 2Fe + Al₂O₃, rendkívül exoterm, csak bemutató.",
        "Számítás: Q = I·t; n(e⁻) = Q/F; m = M·n(e⁻)/z, majd hozammal korrigálunk."
      ],
      selfCheck: [
        "Miért nem állítható elő nátrium NaCl-oldat elektrolízisével?",
        "Melyik lépésben keletkezik salak a vasgyártásban, és milyen egyenlettel?",
        "Mi a timföld képlete, és melyik olvadékban elektrolizálják?",
        "Mennyi elektron kell 1 mol alumínium előállításához?",
        "Miért előnyös az alumínium újrahasznosítása az elsődleges gyártáshoz képest?"
      ],
      sources: [
        { label: "Hivatalos követelmény – Előfordulás, előállítás, felhasználás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elektrokémiai, kémiai, hidrogénes redukció, termikus bontás; módszer–tisztaság–gazdaságosság kapcsolata." },
        { label: "Szervetlen kémia 11", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kohászat, alumíniumgyártás, redukciós eljárások." },
        { label: "Fémek II. – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vas- és alumíniumipar lépései." },
        { label: "Emelt kísérletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Termit és más fémkinyerési bemutatók biztonsági leírása." }
      ]
    },
    {
      id: "femek-l4",
      title: "Alumínium, vas, réz, nemesfémek – amfoter jelleg és passziválódás",
      minutes: 25,
      objectives: [
        "Összehasonlítani az Al, Fe, Cu, Ag, Au és Zn tulajdonságait és reakcióit.",
        "Felírni az amfoter fémek és oxidok reakcióit savval és lúggal.",
        "Elmagyarázni a passziválódást és a hidratált/vízmentes ionok színének okát.",
        "Bonyolultabb reakciókészségi kérdéseket döntési lépésekkel megválaszolni."
      ],
      prerequisites: ["femek-l2 – reakciók savakkal és sóoldatokkal", "Komplex ionok alapjai", "femek-l3 – Al gyártás"],
      html: `
        <h4>Alumínium – a könnyűfém</h4>
        <p>Színe ezüstfehér, sűrűsége 2,70 g/cm³, fcc rácsú, kiváló hő- és elektromos vezető. Levegőn azonnal vékony, de rendkívül sűrű Al₂O₃ réteg alakul ki rajta: ez a <b>természetes passziválódás</b>. Emiatt nem reagál vízzel, és híg savakkal is csak a réteg eltávolítása után.</p>
        <div class="formula-block">
          2Al + 6HCl → 2AlCl₃ + 3H₂↑ &nbsp;(oxidréteg nélkül)<br>
          Fe₂O₃ + 2Al → 2Fe + Al₂O₃ &nbsp;(termit)<br>
          2Al + 3Cl₂ → 2AlCl₃ &nbsp;(csak bemutató!)<br>
          Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O &nbsp;(bázikus viselkedés)<br>
          Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄] &nbsp;(savas viselkedés)
        </div>
        <p><span class="badge badge-brand">EMELT</span> Az <b>amfoter jelleg</b> azt jelenti, hogy az anyag savval és lúggal egyaránt reagál. Az alumínium hidroxidja és oxidja is amfoter: savfeleslegben <span class="formula">[Al(H₂O)₆]³⁺</span> (akvakomplex), lúgfeleslegben <span class="formula">[Al(OH)₄]⁻</span> (hidroxokomplex) keletkezik.</p>
        <div class="formula-block">Al₂(SO₄)₃ + 6NaOH → 2Al(OH)₃↓ + 3Na₂SO₄<br>Al(OH)₃ + NaOH → Na[Al(OH)₄]<br>Összesen: 2Al + 2NaOH + 6H₂O → 2Na[Al(OH)₄] + 3H₂↑</div>
        <div class="callout"><b>Gyakori hiba:</b> az Al(OH)₃-at csak bázisnak tartják. Valójában lúgban <b>oldódik</b>, míg pl. a Mg(OH)₂ nem. Ez a különbség alkalmas az Al³⁺ és Mg²⁺ megkülönböztetésére.</div>
        <h4>Vas – a legfontosabb ipari fém</h4>
        <div class="step-list">
          <div><b>Rács és mágnesesség:</b> az α-Fe bcc, ferromágneses (kb. 770 °C alatt); felett paramágneses.</div>
          <div><b>Két oxidációs szám:</b> Fe²⁺ halványzöld, Fe³⁺ sárgásbarna hidratált ion. Fe + 2Fe³⁺ → 3Fe²⁺ (a vas redukálja a vas(III)-iont).</div>
          <div><b>Savak:</b> Fe + 2HCl → FeCl₂ + H₂↑; tömény, oxidáló savakkal viszont <b>passziválódik</b> (sűrű oxidfilm), ezért vas tartályban szállítható tömény salétromsav.</div>
          <div><b>Levegőn:</b> 3Fe + 2O₂ → Fe₃O₄ (izzítva), nedves levegőn rozsda keletkezik (lásd femek-l5).</div>
          <div><b>Élettan:</b> a hemoglobin és a citokrómok vasat tartalmaznak.</div>
        </div>
        <h4>Réz és a nemesfémek</h4>
        <div class="formula-block">
          Cu + 2H₂SO₄(tömény) → CuSO₄ + SO₂↑ + 2H₂O<br>
          Cu + 4HNO₃(tömény) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O<br>
          Cu²⁺ + 2OH⁻ → Cu(OH)₂↓ (kék csapadék)<br>
          Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻ (mélykék oldat)<br>
          Ag⁺ + Cl⁻ → AgCl↓ (fehér, fényben sötétedik)<br>
          Ag⁺ + 2NH₃ → [Ag(NH₃)₂]⁺ (ezüsttükör-próba alapja)
        </div>
        <p>A hidratált Cu²⁺ <b>kék</b>, a vízmentes CuSO₄ <b>fehér</b> — ezért használják víz kimutatására. A réz nem reagál híg HCl-lel és híg H₂SO₄-gyel, de oxidáló savakkal igen. Az <b>ezüst</b> és az <b>arany</b> a reakciókészségi sor végén állnak: elemi állapotban is előfordulnak; az aranyat csak <b>királyvíz</b> (tömény HCl + HNO₃) oldja.</p>
        <div class="callout"><b>Bemutató – otthon nem végezhető!</b> A réz tömény kénsavval vagy salétromsavval való reakciója mérgező SO₂, illetve NO₂ gázt fejleszt; kizárólag elszívó alatt, tanári felügyelettel.</div>
        <h4>Cink – a másik amfoter fém <span class="badge badge-brand">EMELT</span></h4>
        <div class="formula-block">Zn + 2HCl → ZnCl₂ + H₂↑<br>Zn + 2NaOH + 2H₂O → Na₂[Zn(OH)₄] + H₂↑<br>ZnO + 2NaOH + H₂O → Na₂[Zn(OH)₄]<br>Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O</div>
        <p>A cink szulfidérceiből pörköléssel, majd redukcióval vagy elektrolízissel nyerhető; galvanizálásra és áldozati anódnak használják. A ZnO melegen sárga színű (rácshibák miatt), lehűtve fehér.</p>
        <p><b>Kidolgozott azonosítási példa.</b> Két fehér por: Al₂O₃ és MgO. Hogyan különbözteted meg?</p>
        <div class="step-list">
          <div><b>Adatok:</b> Al₂O₃ amfoter, MgO bázikus.</div>
          <div><b>Összefüggés:</b> a lúgoldat csak az amfoter oxidot oldja.</div>
          <div><b>Végzés:</b> mindkét mintához adjunk tömény NaOH-oldatot, melegítsük.</div>
          <div><b>Értelmezés:</b> az Al₂O₃ feloldódik (Na[Al(OH)₄] keletkezik), a MgO változatlan marad → azonosítás megtörtént.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A rézről azt állítják, hogy oldódik híg sósavban.", why: "A réz nemesebb a hidrogénnél (E° = +0,34 V), ezért csak oxidáló savakkal reagál." },
        { mistake: "Az Al₂O₃-at mindig bázikus oxidnak tartják.", why: "Amfoter: savakkal és lúgokkal is reagál. Lúgban [Al(OH)₄]⁻ keletkezik." },
        { mistake: "A vízmentes CuSO₄-ot kéknek írják le.", why: "A vízmentes CuSO₄ fehér; a kék színt a hidratált Cu²⁺ adja." },
        { mistake: "A passziválódást a fém teljes feloldódásának gondolják.", why: "Éppen ellenkezőleg: egy vékony, sűrű oxidfilm védi a fémet a további korróziótól." }
      ],
      summary: [
        "Az Al könnyű, fcc, vezető; oxidrétege védi, de lúgban feloldódik (amfoter).",
        "A vas két oxidációs száma Fe²⁺ (zöld) és Fe³⁺ (barna); tömény HNO₃-ban passziválódik.",
        "A réz nem oldódik nem oxidáló savakban; Cu²⁺ kék, vízmentes CuSO₄ fehér.",
        "Ag⁺ + Cl⁻ → AgCl↓; [Ag(NH₃)₂]⁺; az aranyat királyvíz oldja.",
        "A cink és oxidjai szintén amfoterek: Zn, ZnO, Zn(OH)₂ mind reagálnak NaOH-lal."
      ],
      selfCheck: [
        "Miért nem oldja a híg sósav a rezet, de a tömény salétromsav igen?",
        "Írd fel az Al(OH)₃ lúggal való reakcióját!",
        "Milyen színű a hidratált és a vízmentes CuSO₄, és miért?",
        "Mi a passziválódás, és hogyan védi az alumíniumot?",
        "Melyik complex ion keletkezik Cu(OH)₂ és ammóniaoldat találkozásakor?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 2.7.2.1 Alumínium, 2.7.3 Vascsoport, rézcsoport, cink", path: "helyi forrás (2.0: nem mellékelt)", covers: "Amfoter jelleg, akva- és hidroxokomplex, passziválódás, ionok színe." },
        { label: "Fémek I. – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Alumínium amfoter jellege és reakciói." },
        { label: "Fémek II. – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vas, réz, nemesfémek, cink tulajdonságai." },
        { label: "Fémek szóbeli tételek 49–58", path: "", covers: "Szóbeli magyarázatok az egyes fémek reakcióiról." }
      ]
    },
    {
      id: "femek-l5",
      title: "Korrózió, korrózióvédelem és a galvánelem alapjai",
      minutes: 25,
      objectives: [
        "Elektrokémiai lépésekre bontani a vas rozsdásodását.",
        "Elmagyarázni a helyi elem képződését és az aktív/passzív védelem különbségét.",
        "Összehasonlítani a horganyzott és az ónozott (fehér bádog) lemez viselkedését.",
        "Kiszámolni egy egyszerű Daniell-elem feszültségét és az átmenő töltéshez tartozó tömegváltozást."
      ],
      prerequisites: ["femek-l2 – standardpotenciálok", "femek-l4 – passziválódás", "Elektrokémia – galvánelem alapfogalmai"],
      html: `
        <p>A <b>korrózió</b> a fémek környezetükkel lejátszódó kémiai vagy elektrokémiai kölcsönhatása, amely a fém használhatóságát rontja. A vas rozsdásodása <b>elektrokémiai</b> folyamat: a felszínen különböző területek különböző potenciálúak, tehát <b>helyi galvánelemek</b> jönnek létre.</p>
        <div class="step-list">
          <div><b>1. Anódos terület:</b> Fe → Fe²⁺ + 2e⁻ (a fém oxidálódik, fogy).</div>
          <div><b>2. Katódos terület:</b> O₂ + 2H₂O + 4e⁻ → 4OH⁻ (savas környezetben 2H⁺ + 2e⁻ → H₂ is lehet).</div>
          <div><b>3. Termékek:</b> Fe²⁺ + 2OH⁻ → Fe(OH)₂↓, majd levegőn 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃.</div>
          <div><b>4. Végtermék:</b> Fe(OH)₃ fokozatos vízvesztéssel → <b>Fe₂O₃·xH₂O</b>, a rozsda. Porózus, nem tapad szorosan → <b>nem véd</b>, a korrózió továbbterjed.</div>
        </div>
        <p>A folyamatot gyorsítja a víz, az oxigén, az elektrolit (só, savas eső), a felületi szennyeződés és a mechanikai feszültség. A rozsda térfogata nagyobb, mint a kiinduló vasé, ezért leszakad és új felületet tár ki.</p>
        <h4>Korrózióvédelem</h4>
        <table class="mini-table">
          <tr><th>Módszer</th><th>Típus</th><th>Lénye megadott információ alapján</th></tr>
          <tr><td>Festés, zsírozás, lakkozás</td><td>Passzív bevonat</td><td>Elzárja a vizet és az oxigént; ha megsérül, a vas ott korrodál.</td></tr>
          <tr><td>Horganyzás (Zn bevonat)</td><td><b>Aktív</b> – áldozati anód</td><td>Zn negatívabb E° (−0,76 V), mint a Fe (−0,44 V): ha a bevonat sérül, a cink oxidálódik először, és katódosan védi a vasat.</td></tr>
          <tr><td>Ónozás (fehér bádog)</td><td>Passzív bevonat</td><td>Az ón E°-ja (−0,14 V) pozitívabb a vasénál: ha sérül, a vas lesz az anód, és <b>gyorsabban</b> korrodál, mint bevonat nélkül.</td></tr>
          <tr><td>Eloxálás (anodizálás)</td><td>Aktív film létrehozása</td><td>Alumíniumot anódként kezelnek; a vezérelt oxidációval vastag, tömör Al₂O₃ réteget hoznak létre, amely festhető is.</td></tr>
          <tr><td>Katódos fémvédelem</td><td>Aktív</td><td>Áldozati anód (Zn, Mg) csatlakoztatása vagy külső egyenáram: a védendő vasat katóddá teszik, így nem oxidálódik.</td></tr>
          <tr><td>Rozsdamentes acél</td><td>Passzív ötvözet</td><td>Cr tartalom (kb. 10,5% felett) sűrű, öngyógyuló Cr₂O₃ filmet képez; Ni javítja a tulajdonságokat.</td></tr>
        </table>
        <div class="callout"><b>Gyakori hiba:</b> „Az ónozás ugyanúgy véd, mint a horganyzás.” Nem: az ón csak addig véd, amíg ép a bevonat. Sérülés esetén a vas–ón helyi elemben a vas az anód. Ezt a hivatalos követelmény kifejezetten megkívánja (aktív és passzív védelem, horganyzott és fehér bádog).</div>
        <h4>A galvánelem mintája – Daniell-elem</h4>
        <div class="step-list">
          <div><b>1. Felépítés:</b> Zn|ZnSO₄(old) ‖ CuSO₄(old)|Cu, két félcella sóhíddal összekötve.</div>
          <div><b>2. Anód (−):</b> Zn → Zn²⁺ + 2e⁻ (oxidáció; a cink elektront ad a külső áramkörnek).</div>
          <div><b>3. Katód (+):</b> Cu²⁺ + 2e⁻ → Cu (redukció; réz rakódik le).</div>
          <div><b>4. Sóhíd:</b> anion az anód felé, kation a katód felé vándorol → töltésmérleg.</div>
          <div><b>5. Feszültség:</b> E°<sub>cell</sub> = E°<sub>katód</sub> − E°<sub>anód</sub> = (+0,34 V) − (−0,76 V) = <b>1,10 V</b>.</div>
        </div>
        <p><span class="badge badge-brand">EMELT</span> <b>Kidolgozott példa – tömegváltozás.</b> A fenti elemben 2,0 A áramot 10,0 percig vezetünk. Mennyi cink fogy? (F = 96 485 C/mol; M(Zn) = 65,4 g/mol; z = 2.)</p>
        <div class="step-list">
          <div><b>Adatok:</b> I = 2,0 A; t = 600 s; z = 2; F = 96 485 C/mol; M = 65,4 g/mol.</div>
          <div><b>Összefüggés:</b> Q = I·t; n(e⁻) = Q/F; n(Zn) = n(e⁻)/2; m = n·M.</div>
          <div><b>Behelyettesítés:</b> Q = 1200 C; n(e⁻) = 1200/96 485 ≈ 0,01244 mol; n(Zn) ≈ 0,00622 mol.</div>
          <div><b>Mértékegység:</b> A·s = C; C/(C/mol) = mol; mol·(g/mol) = g.</div>
          <div><b>Kerekítés – értelmezés:</b> m ≈ <b>0,407 g cink</b> fogy el, miközben ugyanannyi elektronnal kb. 0,395 g réz rakódik le (M(Cu) = 63,5 g/mol).</div>
        </div>
        <div class="callout"><b>Még egyszer:</b> galvánelemben az anód a <b>negatív</b> pólus, elektrolízisben viszont az anód a <b>pozitív</b> pólus. Mindkettőben az anódoxidáció, a katód redukció helyszíne. A koncentrációfüggő feszültségeket (Nernst) itt nem számoljuk; lásd <a href="#/tananyag/elektrokemia">Elektrokémia</a>.</div>
      `,
      commonMistakes: [
        { mistake: "A rozsdát vízmentes Fe₂O₃-nak írják le.", why: "A rozsda hidratált vas(III)-oxid: Fe₂O₃·xH₂O, porózus szerkezetű." },
        { mistake: "Az ónozott lemezt áldozati anódos védelemnek tartják.", why: "Az ón nemesebb a vasnál; sérülés esetén a vas korrodál gyorsabban. A horganyzás az áldozati anódos módszer." },
        { mistake: "A galvánelemben az anódot tekintik pozitív pólusnak.", why: "Galvánelemben az anód negatív (elektronforrás); elektrolízisben pozitív a külső forrás miatt." },
        { mistake: "A sóhidat az elektronok útjának gondolják.", why: "Az elektronok a külső vezetékben mennek; a sóhídban ionok vándorolnak a töltésmérleg miatt." }
      ],
      summary: [
        "A rozsdásodás helyi elem: anód Fe → Fe²⁺, katód O₂ + 2H₂O + 4e⁻ → 4OH⁻.",
        "A rozsda hidratált Fe₂O₃·xH₂O, porózus, ezért nem véd a további korróziótól.",
        "Horganyzás = áldozati anód (aktív védelem); ónozás = csak bevonat (passzív védelem).",
        "Eloxálás: Al anodizálása; rozsdamentes acél: Cr₂O₃ passzív film.",
        "Daniell-elem: E° = 0,34 − (−0,76) = 1,10 V; Q = I·t; m = M·Q/(z·F)."
      ],
      selfCheck: [
        "Miért korrodál gyorsabban a sérült ónozott lemez, mint a sérült horganyzott?",
        "Írd fel a rozsdaképződés két félreakcióját!",
        "Mi a sóhíd szerepe a Daniell-elemben?",
        "Mekkora a Daniell-elem standard feszültsége, és melyik elektród a negatív?",
        "Miért nem védi a vasat a festék, ha már megsérült?"
      ],
      sources: [
        { label: "Hivatalos követelmény – Korrózió (2.7)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Rozsdaképződés, bevonatok, eloxálás, katódos fémvédelem, helyi elem, aktív és passzív védelem." },
        { label: "Fémek II. – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Korrózió és korrózióvédelem." },
        { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Galvánelem és Faraday-számítás." },
        { label: "Emelt kísérletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Korróziós kísérletek értelmezése." }
      ]
    },
    {
      id: "femek-l6",
      title: "Összefoglaló számítások – hozam, Faraday-törvény, cellafeszültség",
      minutes: 20,
      objectives: [
        "Sztöchiometriai egyenlettel és hozammal fémkinyerést számolni.",
        "Faraday-törvénnyel elektrolízisben kivált fémet számolni.",
        "Galvánelem feszültségét és tömegváltozását adatokból meghatározni.",
        "A mértékegységeket és a kerekítést tudatosan ellenőrizni."
      ],
      prerequisites: ["femek-l3 – fémelőállítás", "femek-l5 – galvánelem", "Számítások egyenletekkel"],
      html: `
        <div class="formula-block">
          n = m / M &nbsp;|&nbsp; hozam = m<sub>tényleges</sub> / m<sub>elméleti</sub><br>
          Q = I · t &nbsp;|&nbsp; n(e⁻) = Q / F &nbsp;|&nbsp; m = M · n(e⁻) / z &nbsp;(F = 96 485 C/mol)<br>
          E°<sub>cell</sub> = E°<sub>katód</sub> − E°<sub>anód</sub>
        </div>
        <div class="step-list">
          <div><b>1. Adatok:</b> mit ad meg a feladat, és milyen mértékegységben?</div>
          <div><b>2. Összefüggés:</b> rendezd be a reakcióegyenletet, írd fel a mólarányt.</div>
          <div><b>3. Rendezés:</b> tömeg → anyagmennyiség → mólarány → keresett anyagmennyiség.</div>
          <div><b>4. Behelyettesítés és mértékegység-ellenőrzés:</b> g/(g/mol) = mol; A·s = C; C/(C/mol) = mol.</div>
          <div><b>5. Kerekítés és értelmezés:</b> a megadott adatok pontosságához igazodj; a válasz legyen észszerű (nem lehet több fém, mint érc).</div>
        </div>
        <h4>1. példa – fémkinyerés hozammal</h4>
        <p>51,0 kg timföldből (Al₂O₃) 90%-os hozammal mennyi alumíniumot nyerünk? M(Al₂O₃) = 102 g/mol, M(Al) = 27 g/mol.</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(Al₂O₃) = 51 000 g; hozam = 0,90; Al₂O₃ → 2Al.</div>
          <div><b>Összefüggés – rendezés:</b> n(Al₂O₃) = 51 000 / 102 = 500 mol; n(Al) = 1000 mol.</div>
          <div><b>Behelyettesítés:</b> m<sub>elméleti</sub> = 1000 · 27 = 27 000 g = 27,0 kg.</div>
          <div><b>Mértékegység – kerekítés:</b> kg; két értékes jegy.</div>
          <div><b>Értelmezés:</b> m<sub>tényleges</sub> = 27,0 · 0,90 = <b>24,3 kg alumínium</b>.</div>
        </div>
        <h4>2. példa – elektrolízis, réz leválasztása</h4>
        <p>CuSO₄-oldatból 1,0 A áramot 30 percig vezetünk. Mennyi réz válik ki a katódon? M(Cu) = 63,5 g/mol; z = 2.</p>
        <div class="step-list">
          <div><b>Adatok:</b> I = 1,0 A; t = 1800 s; z = 2; F = 96 485 C/mol; M = 63,5 g/mol.</div>
          <div><b>Összefüggés:</b> Cu²⁺ + 2e⁻ → Cu, így m = M·I·t/(z·F).</div>
          <div><b>Behelyettesítés:</b> Q = 1800 C; n(e⁻) = 1800/96 485 ≈ 0,01866 mol; n(Cu) ≈ 0,00933 mol.</div>
          <div><b>Mértékegység:</b> mol · g/mol = g.</div>
          <div><b>Kerekítés – értelmezés:</b> m ≈ <b>0,593 g réz</b>. A katód tömege ennyivel nő, az anódé (ha réz) ennyivel csökken.</div>
        </div>
        <h4>3. példa – galvánelem adatai</h4>
        <p>Adott: E°(Zn²⁺/Zn) = −0,76 V; E°(Cu²⁺/Cu) = +0,34 V. Mennyi a cellafeszültség, és melyik elektród fogy?</p>
        <div class="step-list">
          <div><b>Adatok:</b> két standardpotenciál.</div>
          <div><b>Összefüggés:</b> a negatívabb pár oxidálódik (anód), E°<sub>cell</sub> = E°<sub>katód</sub> − E°<sub>anód</sub>.</div>
          <div><b>Behelyettesítés:</b> E°<sub>cell</sub> = 0,34 − (−0,76) = 1,10 V.</div>
          <div><b>Mértékegység:</b> V.</div>
          <div><b>Értelmezés:</b> a cinkanód fogy; a rézkatód tömegben nő. A pozitív feszültség önkénti működést jelez.</div>
        </div>
        <div class="callout"><b><span class="badge badge-brand">EMELT</span> Többlet összekapcsolás:</b> ha a koncentráció nem 1 mol/dm³, vagy gáz nyomása nem 100 kPa, a Nernst-egyenletet kell használnod: <a href="#/tananyag/elektrokemia">Elektrokémia</a>. Ha két reagens van, először a korlátozó reagenst határozd meg: <a href="#/tananyag/egyenletekkel">Számítások egyenletekkel</a>.</div>
      `,
      commonMistakes: [
        { mistake: "A Faraday-képletben z helyett az ion töltését vagy a vegyértéket nézik meg a periódusos rendszerben anélkül, hogy a félreakciót írnák.", why: "Mindig a konkrét félreakcióból következik z: Cu²⁺ + 2e⁻ → Cu, Al³⁺ + 3e⁻ → Al." },
        { mistake: "A hozamot 100%-nál nagyobbra szorozzák, vagy az érc tömegére vetítik.", why: "A hozam az elméleti terméktömegre vonatkozik, és legfeljebb 1 (100%)." },
        { mistake: "A standardpotenciálokat megszorozzák a reakció együtthatóival.", why: "Az E° intenzív mennyiség, nem szorozható; csak a Gibbs-energia (ΔG° = −nFE°) arányos az elektronok számával." },
        { mistake: "A cellafeszültséget úgy számolják, hogy a kisebbet vonják ki a nagyobbból „így biztosan pozitív”.", why: "A képlet E°<sub>katód</sub> − E°<sub>anód</sub>; ez önkénti reakció esetén pozitív, de a félreakciók azonosítása a lényeg." }
      ],
      summary: [
        "Minden számítás elején írd fel a rendezett reakcióegyenletet és a mólarányt.",
        "Fémkinyerés: n = m/M → mólarány → m<sub>elméleti</sub> → hozam.",
        "Elektrolízis: Q = I·t; n(e⁻) = Q/F; m = M·n(e⁻)/z.",
        "Galvánelem: E°<sub>cell</sub> = E°<sub>katód</sub> − E°<sub>anód</sub>; az anód fogy.",
        "A mértékegység-ellenőrzés és a kerekítés a vizsgán is számít."
      ],
      selfCheck: [
        "Mennyi elektron kell 1 mol Cu²⁺ és 1 mol Al³⁺ redukciójához?",
        "Hogyan számolod a hozamot, ha 70 kg elméleti vasból 64,4 kg készült?",
        "Mi a Q mértékegysége, és hogyan kapod belőle az anyagmennyiséget?",
        "Miért nem szorozható az E° az együtthatókkal?",
        "Melyik félreakció zajlik a Daniell-elem katódján?"
      ],
      sources: [
        { label: "Hivatalos követelmény – Fémkinyerés számításai, elektrolízis", path: "helyi forrás (2.0: nem mellékelt)", covers: "Az emelt szintű fémkinyerési és előállítási számítások követelménye." },
        { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Faraday-törvények és cellaszámítás." },
        { label: "Fémek II. – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gyakorló számítások fémkinyerésre." }
      ]
    }
  ],
  examTips: [
    "A reakciókészségi sort mindig a redukciós potenciálok szerint használd: negatív E° = erős redukálószer. A H (0,00 V) a vízoldatbeli savak határvonala.",
    "Reakcióegyenlet írása előtt döntsd el: nem oxidáló sav, oxidáló sav, víz vagy sóoldat? Ugyanaz a fém más terméket adhat.",
    "A korróziós kérdéseknél mindig jelöld ki az anódot és a katódot; a sérült bevonat kérdésénél a két fém E° értékét hasonlítsd össze.",
    "Az amfoter kérdéseknél írd fel mindkét reakciót: savval és NaOH-lal is. Az Al(OH)₃ és ZnO lúgban oldódik, a Mg(OH)₂ nem.",
    "Faraday-számításnál a z mindig a konkrét félreakcióból jön; ellenőrizd A·s = C és C/(C/mol) = mol láncot.",
    "A hozamot a termék elméleti tömegére vedd; a kiindulási anyag tisztaságát külön szorzóként kezeld.",
    "Ha a feladat adatot közöl (pl. sűrűség, potenciál), azt használd — ne a könyvben emlékezett értéket. A projektben rendelkezésre álló forrás nem egyértelműsíti az eltérő táblázati értékeket; a hivatalos követelmény (2.7) az adatok alapján történő értelmezést kéri.",
    "A veszélyes bemutatók (termit, Al + Cl₂, tömény savak) szövegét szóbelin is használhatod, de otthon soha ne végezd el őket."
  ],
  keyTerms: [
    { term: "fémes kötés", def: "Pozitív fémion-törzsek és delokalizált vegyértékelektronok közötti, nem irányított vonzás." },
    { term: "fémrács", def: "Fémekre jellemző kristályrács: iontörzsek szabályos rendje az elektronfelhőben (fcc, bcc, hcp)." },
    { term: "ötvözet", def: "Két vagy több elem homogén keveréke, amely fémként viselkedik; beékelődéses vagy helyettesítéses lehet." },
    { term: "standardpotenciál (E°)", def: "Egy redoxipár standard körülmények között mért redukciós potenciálja voltban; negatív értékű fém erősebb redukálószer." },
    { term: "reakciókészségi sor", def: "A fémek E° szerinti rendezése; a negatívabb helyzetű fém kiszorítja a pozitívabbat sóoldatból." },
    { term: "passziválódás", def: "Vékony, sűrű oxidfilm kialakulása a fémen, amely megakadályozza a további korróziót (pl. Al, Fe tömény HNO₃-ban)." },
    { term: "amfoter jelleg", def: "Savakkal és lúgokkal egyaránt történő reakció; jellemző az Al, Al₂O₃, Al(OH)₃, Zn, ZnO vegyületeire." },
    { term: "termit", def: "Alumínium és vas(III)-oxid keverékének rendkívül exoterm reakciója: Fe₂O₃ + 2Al → 2Fe + Al₂O₃." },
    { term: "kohászat", def: "Ércekből fémet előállító ipari folyamatok összessége (pörkölés, redukció, olvasztás, finomítás)." },
    { term: "korrózió", def: "Fém és környezete kémiai/elektrokémiai kölcsönhatása, amely a fém minőségét rontja." },
    { term: "helyi elem", def: "A fémfelület különböző potenciálú területeiből létrejövő mikrogalvánelem, amely a korróziót okozza." },
    { term: "katódos fémvédelem", def: "A védendő fém katóddá tétele áldozati anóddal vagy külső árammal, így nem oxidálódik." },
    { term: "horganyzás", def: "Cinkbevonat kialakítása vasfelületen; sérülés esetén a cink áldozati anódként véd." },
    { term: "galvánelem", def: "Önként lejátszódó redoxireakció energiáját villamos energiává alakító eszköz (pl. Daniell-elem)." },
    { term: "Faraday-törvény", def: "Az elektrolízisben kivált anyag tömege arányos az átmenő töltéssel: m = M·I·t/(z·F)." }
  ],
  flashcards: [
    { id: "fe-01", q: "Mi a fémes kötés lényege?", a: "Pozitív fémion-törzsek vonzzák a delokalizált vegyértékelektronokat; a kötés nem irányított." },
    { id: "fe-02", q: "Melyik fémrácsban van 4 atom/cella és 12-es koordinációs szám?", a: "Az fcc (kockalapcentrált) rácsban, pl. Al, Cu, Ag, Au." },
    { id: "fe-03", q: "Mi a különbség a könnyű- és nehézfémek sűrűsége között?", a: "Könnyűfémek < 5 g/cm³ (Al, Mg, Ti), nehézfémek > 5 g/cm³ (Fe, Cu, Pb, Au)." },
    { id: "fe-04", q: "Miért nő az ötvözet keménysége?", a: "Az idegen atomok gátolják az atomsíkok elcsúszását; a vezetőképesség ezért csökken." },
    { id: "fe-05", q: "Mit jelent a negatív standardpotenciál?", a: "A fém könnyen ad le elektront, erős redukálószer, és kiszorítja a pozitívabb E°-jű fémet sóoldatból." },
    { id: "fe-06", q: "Melyik fém reagál hideg vízzel: Na, Mg vagy Cu?", a: "A Na hevesen; a Mg csak forró vízzel/gőzzel; a Cu egyáltalán nem." },
    { id: "fe-07", q: "Miért nem oldódik a réz híg sósavban?", a: "Mert E°(Cu²⁺/Cu) = +0,34 V > 0, tehát nem képes redukálni a H⁺-iont." },
    { id: "fe-08", q: "Mi keletkezik réz és tömény kénsav reakciójakor H₂ helyett?", a: "SO₂ gáz: Cu + 2H₂SO₄ → CuSO₄ + SO₂↑ + 2H₂O." },
    { id: "fe-09", q: "Melyik fém válik ki, ha vasat teszünk rézgálic-oldatba?", a: "Réz: Fe + CuSO₄ → FeSO₄ + Cu." },
    { id: "fe-10", q: "Hogyan állítunk elő alumíniumot bauxitból?", a: "Bayer-eljárással timföldet (Al₂O₃) kapunk, majd kriolit olvadékában elektrolizáljuk: Al³⁺ + 3e⁻ → Al." },
    { id: "fe-11", q: "Mi a termit egyenlete?", a: "Fe₂O₃ + 2Al → 2Fe + Al₂O₃; rendkívül exoterm, csak tanári bemutató." },
    { id: "fe-12", q: "Mi az amfoter jelleg?", a: "Savakkal és lúgokkal való reakció: pl. Al₂O₃ + 6HCl, illetve Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄]." },
    { id: "fe-13", q: "Milyen színű a hidratált Cu²⁺ és a vízmentes CuSO₄?", a: "A hidratált Cu²⁺ kék, a vízmentes CuSO₄ fehér." },
    { id: "fe-14", q: "Mi a passziválódás?", a: "Sűrű oxidfilm keletkezése a fémen (Al, Fe), amely megakadályozza a további reakciót." },
    { id: "fe-15", q: "Miért véd jobban a horganyzás az ónozásnál?", a: "A Zn negatívabb E°-jű, mint a Fe, így áldozati anódként véd; az Sn pozitívabb, így sérüléskor a vas korrodál." },
    { id: "fe-16", q: "Mekkora a Daniell-elem standard feszültsége?", a: "1,10 V = 0,34 V − (−0,76 V)." },
    { id: "fe-17", q: "Mi történik a galvánelem anódján?", a: "Oxidáció: Zn → Zn²⁺ + 2e⁻; az anód negatív pólus és fogy." },
    { id: "fe-18", q: "Mi a Faraday-képlet?", a: "m = M·I·t/(z·F), ahol F ≈ 96 485 C/mol és z az átvitt elektronok száma." },
    { id: "fe-19", q: "Honnan származik a rozsda színe?", a: "Hidratált vas(III)-oxidból: Fe₂O₃·xH₂O, amely porózus, ezért nem véd." },
    { id: "fe-20", q: "Melyik sav oldja az aranyat?", a: "A királyvíz (tömény HCl és HNO₃ keveréke); önmagában egyik sav sem." }
  ],
  experiments: [
    {
      id: "fe-exp1",
      title: "Vas rézgálic-oldatban – fémek kiszorítása egymás sóoldatából",
      goal: "Annak igazolása, hogy a vas (negatívabb E°) kiszorítja a rezet a CuSO₄-oldatból, és a változás redoxireakció.",
      tools: "Tisztított vasdiag vagy vas szög, 0,5 M CuSO₄-oldat, kémcső, víz, csiszolópapír, védőszemüveg, kesztyű.",
      steps: [
        "A vasfelületet csiszolópapírral tisztítsuk meg az oxidrétegtől és zsírtól.",
        "Tegyük a vasat kémcsőbe, és öntsünk rá rézgálic-oldatot.",
        "Figyeljük meg a felület színét és az oldat színének változását 5–10 percig.",
        "Hasonlítsuk össze egy rézlemez FeSO₄-oldatban való viselkedésével (kontroll)."
      ],
      observation: "A vas felületén vöröses rézbevonat jelenik meg; a kék oldat fokozatosan halványodik, kissé zöldes árnyalatot kap (Fe²⁺). A kontrollban nem történik változás.",
      explanation: "A vas oxidálódik (Fe → Fe²⁺ + 2e⁻), a réz(II)-ion redukálódik (Cu²⁺ + 2e⁻ → Cu). E°<sub>cell</sub> = 0,34 − (−0,44) = 0,78 V > 0, tehát a folyamat önkénti.",
      equation: "Fe + CuSO₄ → FeSO₄ + Cu",
      variables: "Független: a fém és a sóoldat típusa; függő: a kivált réz mennyisége, oldatszín-változás.",
      control: "Réz FeSO₄-oldatban – nem történik reakció, mert E°<sub>cell</sub> negatív lenne.",
      level: "labor",
      reqLink: "2.7 Fémek – reakciók sóoldatokkal, reakciókészségi sor, egyszerű kísérletek értelmezése",
      safety: "A rézgálic mérgező, bőrre és szemre ártalmas: kesztyű, védőszemüveg, az oldatot ne öntsük le a mosogatóba. A kísérlet tanár felügyeletével végzendő.",
      video: { search: "vas rézgálic oldatban kísérlet Fe CuSO4" }
    },
    {
      id: "fe-exp2",
      title: "Vas korróziója különböző körülmények között",
      goal: "A víz, az oxigén és az elektrolit szerepének kimutatása a rozsdaképződésben.",
      tools: "Négy azonos vas szög, négy üveg, desztillált víz, konyhasó, növényi olaj, szárítószer (pl. kalcium-klorid), címkék.",
      steps: [
        "Első üveg: száraz vas szög szárítószer felett, dugóval lezárva.",
        "Második: vas szög felforralt, lehűtött vízben, olajréteggel lezárva (oxigén nélkül).",
        "Harmadik: vas szogel desztillált vízben, szabad levegőn.",
        "Negyedik: vas szogel sós vízben, szabad levegőn. Mindegyiket naponta figyeljük meg egy hétig."
      ],
      observation: "A száraz és az oxigénmentes mintán nincs rozsda. A desztillált vízben lévőn megjelenik a rozsda, a sós vízben lévőn gyorsabban és nagyobb mennyiségben.",
      explanation: "A korrócióhoz víz és oxigén egyaránt kell; az oldott só elektrolitként növeli a vezetőképességet, így gyorsítja a helyi elem működését.",
      equation: "Fe → Fe²⁺ + 2e⁻; O₂ + 2H₂O + 4e⁻ → 4OH⁻; Fe₂O₃·xH₂O (rozsda)",
      variables: "Független: víz, oxigén, só jelenléte; függő: a rozsda mennyisége.",
      control: "Az első két minta (száraz, illetve oxigénmentes környezet).",
      level: "otthon",
      reqLink: "2.7 Fémek – korrózió, rozsdaképződés folyamata, egyszerű kísérletek elemzése",
      safety: "Otthon is csak felnőtt felügyeletével: a vas szög éles lehet, a kalcium-klorid szemizgató. A mintákat ne érintsük száraz kézzel, és ne engedjük a kisgyerekek közelébe.",
      video: { search: "vas korrózió kísérlet sós víz rozsda" }
    },
    {
      id: "fe-exp3",
      title: "Termitreakció – alumínium redukálja a vas(III)-oxidot",
      goal: "A rendkívül exoterm fém–fémoxid reakció és a magas hőmérsékletű fémkinyerés bemutatása.",
      tools: "Finom alumíniumpor és Fe₂O₃ por 1:3 tömegarányban, Mg-csík gyújtózsinór, homokágy, tűzálló tál, védőpajzs, védőszemüveg, tűzoltó készülék.",
      steps: [
        "A tanár a porokat száraz állapotban, homokágyban, tűzálló tálba helyezi.",
        "A Mg-csíkot gyújtja meg hosszú gyújtóval, majd visszalép a védőpajzs mögé.",
        "A reakció lefolyása után várja meg a teljes lehűlést.",
        "A kihűlt termékből mutassa meg a vasat és az alumínium-oxidot."
      ],
      observation: "Erős fény és hő fejlődik; a keverék izzik, olvadt vas cseppek jelennek meg; a termék vas és Al₂O₃ keveréke.",
      explanation: "Az alumínium erősebb redukálószer (E° = −1,66 V), mint a vas, ezért elvonja az oxigént a Fe₂O₃-tól. A reakcióhő elég nagy ahhoz, hogy a vas megolvadjon.",
      equation: "Fe₂O₃ + 2Al → 2Fe + Al₂O₃",
      variables: "Független: a redukálószer (Al vs. C); függő: a hőmérséklet és a termék tisztasága.",
      control: "A szenes redukció (Fe₂O₃ + 3CO → 2Fe + 3CO₂) alacsonyabb hőmérsékleten, szennyezettebb vassal.",
      level: "bemutato",
      reqLink: "2.7 Fémek – kémiai redukcióval (termit), előállítás és gazdaságosság",
      safety: "BEMUTATÓ – OTTHON SEMMIKÉPPEN NEM VÉGEZHETŐ! A porkeverék és a Mg-csík tűzveszélyes, a reakció több ezer °C-on olvadt vasat ad. Csak tanár, védőpajzs, homokágy, tűzvédelem és megfelelő szellőzés mellett; a porokat ne lélegezzük be.",
      video: { search: "termit reakció bemutató alumínium vas oxid biztonság" }
    }
  ],
  practice: [
    {
      id: "fe-p1", type: "mcq",
      q: "Melyik fém képes kiszorítani a rezet rézgálic-oldatból?",
      options: ["ezüst", "arany", "cink", "higany"],
      correct: 2,
      explain: "A cink E° = −0,76 V, negatívebb, mint a rézé (+0,34 V), tehát oxidálódik és Cu-t választ ki: Zn + CuSO₄ → ZnSO₄ + Cu.",
      retry: "Nézd meg a reakciókészségi sort: csak a réznél negatívabb potenciálú fém reagál."
    },
    {
      id: "fe-p2", type: "mcq",
      q: "Miért nem reagál a réz híg sósavval?",
      options: ["Mert sűrű oxidréteg borítja.", "Mert pozitív a standardpotenciálja, így nem redukálja a H⁺-ot.", "Mert a sósav oxidáló sav.", "Mert a réz nem vezető."],
      correct: 1,
      explain: "E°(Cu²⁺/Cu) = +0,34 V > 0, ezért a Cu nem ad át elektront a H⁺-nak. Oxidáló sav viszont képes oldani.",
      retry: "Hasonlítsd össze a réz E° értékét a hidrogén 0,00 V értékével."
    },
    {
      id: "fe-p3", type: "mcq",
      q: "Melyik állítás igaz a horganyzott vasra sérülés esetén?",
      options: ["A vas az anód, ezért gyorsabban korrodál.", "A cink az anód, és katódosan védi a vasat.", "A cink és a vas egyaránt passziválódik.", "Nincs különbség a festett vaséhoz képest."],
      correct: 1,
      explain: "A cink negatívabb E°-jű (−0,76 V), mint a vas (−0,44 V), ezért áldozati anódként előbb oxidálódik, és a vasat katódként védi.",
      retry: "Az áldozati anód mindig a negatívabb standardpotenciálú fém."
    },
    {
      id: "fe-p4", type: "mcq",
      q: "Melyik reakció írja le az alumínium amfoter jellegét?",
      options: ["Al + 6HCl → AlCl₃ + 3H₂", "Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄]", "Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O", "2Al + 3Cl₂ → 2AlCl₃"],
      correct: 1,
      explain: "Az amfoter jelleg azt jelenti, hogy savval ÉS lúggal is reagál. A lúgos reakcióban hidroxokomplex, Na[Al(OH)₄] keletkezik.",
      retry: "Keresd a NaOH-t vagy KOH-t tartalmazó egyenletet."
    },
    {
      id: "fe-p5", type: "numeric",
      q: "100 kg Fe₂O₃-ból 92%-os hozammal mennyi vasat nyerünk? M(Fe₂O₃)=160 g/mol, M(Fe)=56 g/mol.",
      answer: 64.4, unit: "kg", tolerance: 0.3,
      steps: [
        "Adatok: m(Fe₂O₃) = 100 kg = 100 000 g; hozam = 0,92; M(Fe₂O₃) = 160 g/mol; M(Fe) = 56 g/mol.",
        "Összefüggés (rendezett egyenlet): Fe₂O₃ + 3CO → 2Fe + 3CO₂, tehát 1 mol ércből 2 mol vas lesz.",
        "Rendezés: n(Fe₂O₃) = 100 000 / 160 = 625 mol; n(Fe) = 2 · 625 = 1250 mol.",
        "Behelyettesítés: m(Fe)elméleti = 1250 mol · 56 g/mol = 70 000 g.",
        "Mértékegység: g → kg, tehát 70,0 kg.",
        "Kerekítés: két értékes jegy; hozammal: 70,0 · 0,92 = 64,4 kg.",
        "Értelmezés: a veszteség salakban és nem teljes redukcióban jelenik meg; a válasz kisebb, mint az elméleti 70 kg."
      ],
      explain: "625 mol Fe₂O₃ → 1250 mol Fe → 70,0 kg; 92%-os hozammal 64,4 kg.",
      retry: "Először számold ki az elméleti vasat, és csak azután szorozd a hozammal."
    },
    {
      id: "fe-p6", type: "numeric",
      q: "Egy Daniell-elemben 1,0 A áram folyik 30,0 percig. Mennyi cinket fogyaszt az anód? F = 96 485 C/mol, M(Zn) = 65,4 g/mol.",
      answer: 0.610, unit: "g", tolerance: 0.02,
      steps: [
        "Adatok: I = 1,0 A; t = 30,0 perc = 1800 s; F = 96 485 C/mol; M(Zn) = 65,4 g/mol; z = 2.",
        "Összefüggés: Zn → Zn²⁺ + 2e⁻, így Q = I·t; n(e⁻) = Q/F; n(Zn) = n(e⁻)/2; m = n·M.",
        "Rendezés: először a töltés, majd az elektron mól, végül a cink mól számítandó.",
        "Behelyettesítés: Q = 1,0 · 1800 = 1800 C; n(e⁻) = 1800/96 485 ≈ 0,01866 mol; n(Zn) ≈ 0,00933 mol.",
        "Mértékegység: A·s = C; C/(C/mol) = mol; mol · g/mol = g.",
        "Kerekítés: 0,00933 · 65,4 ≈ 0,610 g.",
        "Értelmezés: a cinkanód tömege 0,610 g-gal csökken, miközben a rézkatódra kb. 0,593 g réz rakódik le."
      ],
      explain: "Q = 1800 C; n(e⁻) = 0,01866 mol; n(Zn) = 0,00933 mol; m ≈ 0,610 g.",
      retry: "Ne felejtsd el, hogy egy mol cinkhez 2 mol elektron kell (z = 2)."
    },
    {
      id: "fe-p7", type: "numeric",
      q: "Mekkora a Zn|Zn²⁺||Cu²⁺|Cu elem standard feszültsége, ha E°(Zn²⁺/Zn) = −0,76 V és E°(Cu²⁺/Cu) = +0,34 V?",
      answer: 1.10, unit: "V", tolerance: 0.01,
      steps: [
        "Adatok: E°(Zn²⁺/Zn) = −0,76 V; E°(Cu²⁺/Cu) = +0,34 V.",
        "Összefüggés: E°cell = E°katód − E°anód; a negatívabb pár az anód.",
        "Rendezés: anód = Zn (−0,76 V), katód = Cu (+0,34 V).",
        "Behelyettesítés: E°cell = 0,34 − (−0,76) = 1,10 V.",
        "Mértékegység: V.",
        "Kerekítés: két tizedesjegy a megadott adatok pontossága miatt.",
        "Értelmezés: pozitív feszültség → önként működő elem; a cink fogy, a réz nő."
      ],
      explain: "A cellafeszültség 1,10 V; a negatívabb potenciálú cink az anód.",
      retry: "Vond ki az anód potenciálját a katódéból, ne fordítva."
    },
    {
      id: "fe-p8", type: "numeric",
      q: "Hány gramm alumínium válik ki 100 kA árammal 1,00 óra alatt? F = 96 485 C/mol, M(Al) = 27 g/mol.",
      answer: 33.6, unit: "kg", tolerance: 0.5,
      steps: [
        "Adatok: I = 100 000 A; t = 3600 s; z = 3 (Al³⁺ + 3e⁻ → Al); F = 96 485 C/mol; M = 27 g/mol.",
        "Összefüggés: m = M·I·t/(z·F).",
        "Rendezés: Q → n(e⁻) → n(Al) → m(Al).",
        "Behelyettesítés: Q = 3,60 · 10⁸ C; n(e⁻) ≈ 3731 mol; n(Al) ≈ 1244 mol.",
        "Mértékegység: mol · g/mol = g, majd kg.",
        "Kerekítés: 1244 · 27 ≈ 33 600 g ≈ 33,6 kg.",
        "Értelmezés: ez az ipari elektrolízis elméleti termése; a valóságot az áramhatékonyság csökkenti."
      ],
      explain: "A számítás: Q = 3,6·10⁸ C → 3731 mol e⁻ → 1244 mol Al → 33,6 kg.",
      retry: "Az alumíniumnál z = 3, mert három elektron kell egy Al³⁺ ion redukciójához."
    },
    {
      id: "fe-p9", type: "text",
      q: "Egy tanuló csiszolt vas szöget rézgálic-oldatba tesz. Írd le a megfigyeléseket, a két félreakciót, és döntsd el, melyik anyag oxidálódik! Mi történne rézlemezzel FeSO₄-oldatban?",
      answer: "A vas felületén vöröses réz rakódik le, a kék CuSO₄-oldat színe halványodik, zöldes árnyalatot kap a keletkező Fe²⁺ miatt. Félreakciók: Fe → Fe²⁺ + 2e⁻ (oxidáció), Cu²⁺ + 2e⁻ → Cu (redukció). Összesen: Fe + CuSO₄ → FeSO₄ + Cu. A vas oxidálódik (redukálószer), a Cu²⁺ redukálódik (oxidálószer), mert E°cell = 0,34 − (−0,44) = +0,78 V. Rézlemez FeSO₄-oldatban nem változik: E° = −0,44 − 0,34 = −0,78 V, tehát a folyamat nem önkénti.",
      keywords: ["vöröses réz", "kék halványodik", "Fe → Fe²⁺", "Cu²⁺ + 2e⁻", "oxidálódik", "nincs reakció"],
      accept: ["Fe + CuSO4 → FeSO4 + Cu", "vas kiszorítja a rezet", "E°cell pozitív"],
      explain: "A reakciókészségi sor alapján a negatívabb E°-jű fém oxidálódik. A megfigyelés és a feszültségjel is ezt támasztja alá.",
      retry: "Hasonlítsd össze Fe (−0,44 V) és Cu (+0,34 V) standardpotenciálját, és írd fel a két félreakciót."
    },
    {
      id: "fe-p10", type: "text",
      q: "Egy színesfémműhelyben ónozott és horganyzott vaslemezeket is tárolnak. Mindkettőn megkarcolják a bevonatot, majd a lemezeket nedves, sós levegőn tartják. Magyarázd meg, miért korrodál eltérően a két lemez! Nevezd meg a védelmi típusokat is!",
      answer: "A horganyzott lemezen a cink E° = −0,76 V, negatívebb a vas −0,44 V értékénél. A karcolásnál helyi elem jön létre, amelyben a cink az anód: Zn → Zn²⁺ + 2e⁻, és feláldozza magát, miközben a vas katód marad és nem korrodál. Ez aktív (katódos, áldozati anódos) védelem. Az ónozott lemezen az ón E° = −0,14 V pozitívabb a vasénál: sérüléskor a vas lesz az anód (Fe → Fe²⁺ + 2e⁻), így a korrózió a karcolás körül gyorsabban indul meg, mint bevonat nélkül. Az ónozás ezért passzív bevonatvédelem: csak addig véd, amíg a bevonat ép. A sós nedvesség elektrolitként gyorsítja mindkét folyamatot.",
      keywords: ["cink negatívabb", "áldozati anód", "katódos védelem", "ón pozitívabb", "vas az anód", "passzív bevonat", "elektrolit"],
      accept: ["horganyzás aktív védelem", "fehér bádog passzív védelem", "sérüléskor a vas korrodál"],
      explain: "A döntést mindig a két fém E° értékének összehasonlítása adja: a negatívabb lesz az anód.",
      retry: "Nézd meg a Zn (−0,76 V), Fe (−0,44 V) és Sn (−0,14 V) értékeit, és jelöld ki a sérülési ponton az anódot."
    },
    {
      id: "fe-p11", type: "numeric",
      q: "Egy 5,00 g-os Cu–Zn ötvözetet felesleges híg sósavval kezelünk. A keletkező hidrogén térfogata 25 °C-on 0,896 dm³ (Vm = 24,5 dm³/mol). Hány százalék réztartalmú az ötvözet? M(Zn) = 65,4 g/mol.",
      answer: 52.2, unit: "%", tolerance: 0.5,
      steps: [
        "Adatok: m(ötvözet) = 5,00 g; V(H₂) = 0,896 dm³; Vm = 24,5 dm³/mol; M(Zn) = 65,4 g/mol.",
        "Összefüggés: csak a Zn reagál (E° < 0): Zn + 2HCl → ZnCl₂ + H₂, tehát n(Zn) = n(H₂).",
        "Rendezés: V(H₂) → n(H₂) → n(Zn) → m(Zn) → m(Cu) → százalék.",
        "Behelyettesítés: n(H₂) = 0,896/24,5 ≈ 0,03657 mol; m(Zn) = 0,03657 · 65,4 ≈ 2,39 g.",
        "Mértékegység: dm³/(dm³/mol) = mol; mol · g/mol = g.",
        "Kerekítés: m(Cu) = 5,00 − 2,39 = 2,61 g; 2,61/5,00 · 100 ≈ 52,2%.",
        "Értelmezés: a réz nem oldódik híg sósavban (E° = +0,34 V), ezért a maradék tiszta réz; az eredmény összhangban van a reakciókészségi sorral."
      ],
      explain: "0,896 dm³ H₂ ≈ 0,0366 mol, ez 2,39 g Zn; a maradék 2,61 g Cu, azaz 52,2%.",
      retry: "Csak a cink fejleszt hidrogént; a réz a kiindulási tömegben marad."
    },
    {
      id: "fe-p12", type: "text",
      q: "Összetett feladat: egy acél tartályt tengervízben használnak. (a) Írd le a korrózió anódos és katódos félreakcióját! (b) Miért gyorsabb a korrózió sós vízben, mint édesvízben? (c) A tartályt kétféleképpen védik: horganyzással és külső árammal. Melyik esetben beszélünk áldozati anódról, és melyik pólusra kell kötni a tartályt? (d) Egy 2,0 A áram 10 perc alatt hány gramm cinket fogyasztana áldozati anódként? (F = 96 485 C/mol; M(Zn) = 65,4 g/mol)",
      qHtml: "<table class='mini-table'><tr><th>Adat</th><th>Érték</th></tr><tr><td>közeg</td><td>tengervíz (NaCl-oldat, O₂)</td></tr><tr><td>E°(Zn²⁺/Zn)</td><td>−0,76 V</td></tr><tr><td>E°(Fe²⁺/Fe)</td><td>−0,44 V</td></tr><tr><td>áram, idő</td><td>2,0 A; 10 perc</td></tr></table>",
      answer: "(a) Anód: Fe → Fe²⁺ + 2e⁻; katód: O₂ + 2H₂O + 4e⁻ → 4OH⁻. Fe²⁺ + 2OH⁻ → Fe(OH)₂, amely levegőn Fe(OH)₃-né, majd hidratált Fe₂O₃·xH₂O-vá (rozdává) alakul. (b) A feloldott só elektrolittá teszi a vizet: nő a vezetőképesség, a helyi elem ionárama könnyebben záródik, ezért gyorsabb az anyagveszteség; a klorid a passzív filmeket is károsíthatja. (c) A horganyzásnál a cink az áldozati anód (negatívabb E°), a vas katód. Külső árammal a tartályt a negatív pólusra (katódra) kell kötni, a segédanódot a pozitívra. (d) Q = 2,0 · 600 = 1200 C; n(e⁻) = 1200/96 485 ≈ 0,01244 mol; n(Zn) = 0,00622 mol; m(Zn) ≈ 0,407 g.",
      keywords: ["Fe → Fe²⁺", "O₂ + 2H₂O + 4e⁻", "elektrolit", "cink áldozati anód", "negatív pólus", "0,407 g"],
      accept: ["katódos védelem", "Q = I·t", "m = M Q/(zF)"],
      explain: "A feladat összekapcsolja a korrózió elektrokémiáját, a vezetőképességet, a védelem típusait és a Faraday-számítást.",
      retry: "Lépésről lépésre: félreakciók → elektrolit szerepe → anód/katód kijelölése → Q = I·t → m = M·Q/(2F)."
    }
  ],
  pretest: [
    {
      id: "fe-d1", type: "mcq",
      q: "Melyik tulajdonság magyarázható közvetlenül a delokalizált elektronokkal?",
      options: ["A fémek képlékenysége", "A fémek elektromos vezetőképessége", "A fémek kristályos szerkezete", "A vas ferromágnesessége"],
      correct: 1,
      explain: "A szabad elektronok irányított mozgása adja az elektromos vezetést. A képlékenységet a nem irányított kötés, a mágnesességet az elektronspin okozza.",
      retry: "Gondolj arra, mi mozdul el egy fémben a külső feszültség hatására."
    },
    {
      id: "fe-d2", type: "mcq",
      q: "Melyik fém reagál hideg vízzel?",
      options: ["Cu", "Au", "Na", "Fe"],
      correct: 2,
      explain: "A nátrium nagyon negatív E°-jű, hideg vízzel hevesen reagál: 2Na + 2H₂O → 2NaOH + H₂↑.",
      retry: "A reakciókészségi sor elején keresd a nagyon aktív fémet."
    },
    {
      id: "fe-d3", type: "mcq",
      q: "Mi történik, ha vasat teszünk CuSO₄-oldatba?",
      options: ["Nem történik semmi", "Réz válik ki, vas oldódik", "Hidrogén fejlődik", "Vas(III)-szulfát keletkezik"],
      correct: 1,
      explain: "A vas negatívabb E°-jű, ezért oxidálódik: Fe + CuSO₄ → FeSO₄ + Cu.",
      retry: "Hasonlítsd össze Fe (−0,44 V) és Cu (+0,34 V) standardpotenciáljait."
    },
    {
      id: "fe-d4", type: "mcq",
      q: "Melyik korrózióvédelem az áldozati anódos?",
      options: ["Festés", "Horganyzás", "Eloxálás", "Zsírozás"],
      correct: 1,
      explain: "A horganyzásnál a cink negatívabb E°-jű, mint a vas, ezért előbb oxidálódik, és a vasat katódként védi.",
      retry: "Melyik bevonatfémtől várható, hogy sérüléskor ő maga fogy el?"
    },
    {
      id: "fe-d5", type: "mcq",
      q: "Mennyi elektron kell 1 mol Al³⁺ ion redukciójához?",
      options: ["1 mol", "2 mol", "3 mol", "6 mol"],
      correct: 2,
      explain: "Al³⁺ + 3e⁻ → Al, tehát 3 mol elektron; ezért z = 3 a Faraday-képletben.",
      retry: "Nézd meg az ion töltését és a félreakciót."
    }
  ],
  recall: [
    { id: "fe-r1", lessonId: "femek-l1", q: "Melyik két fémrácsban 12 a koordinációs szám?", a: "Az fcc és a hcp rácsban.", accept: ["fcc és hcp", "kockalapcentrált és hexagonális tömör", "12 koordinációs szám: fcc, hcp"] },
    { id: "fe-r2", lessonId: "femek-l1", q: "Mi történik az ötvözetek olvadáspontjával a tiszta fémhez képest?", a: "Gyakran lecsökken (pl. forrasz).", accept: ["csökken", "alacsonyabb", "lehet alacsonyabb"] },
    { id: "fe-r3", lessonId: "femek-l2", q: "Mekkora E°<sub>cell</sub> a Fe–Cu rendszerben?", a: "+0,78 V (0,34 − (−0,44)).", accept: ["0,78 V", "+0,78", "0,78"] },
    { id: "fe-r4", lessonId: "femek-l2", q: "Mi keletkezik réz és tömény kénsav reakciójakor?", a: "CuSO₄, SO₂ és víz.", accept: ["CuSO4 + SO2 + 2H2O", "kézszulfát, kén-dioxid", "SO₂ gáz"] },
    { id: "fe-r5", lessonId: "femek-l3", q: "Mi a timföld képlete?", a: "Al₂O₃.", accept: ["Al2O3", "Al₂O₃", "alumínium-oxid"] },
    { id: "fe-r6", lessonId: "femek-l4", q: "Melyik ion komplex keletkezik alumínium lúgban oldódásakor?", a: "[Al(OH)₄]⁻, nátriumsóval Na[Al(OH)₄].", accept: ["[Al(OH)4]-", "Na[Al(OH)4]", "hidroxoaluminát", "tetrahidroxo-aluminát"] },
    { id: "fe-r7", lessonId: "femek-l5", q: "Mi a rozsda képlete?", a: "Hidratált vas(III)-oxid: Fe₂O₃·xH₂O.", accept: ["Fe2O3·xH2O", "Fe₂O₃·xH₂O", "hidratált vas(III)-oxid"] },
    { id: "fe-r8", lessonId: "femek-l6", q: "Mi a Faraday-állandó értéke?", a: "Körülbelül 96 485 C/mol.", accept: ["96485 C/mol", "96 500 C/mol", "96500"] }
  ]
};
