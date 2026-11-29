/* Források: hivatalos követelmény (3.10 Energiagazdálkodás, 3481–3499. sor);
   33_Energia__BME_Pécs Miklós.pdf; 34_Környezetvédelem_ELTE_Szalai István.pdf;
   9_Termokémia_ BME_Hornyanszky Gabor.pdf; szervetlen_kemia_11.pdf;
   kiserletek_emelt_erettsegi.pdf. */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["energia"] = {
  intro: `<p>Az energiagazdálkodás a kémia és a mindennapi élet találkozása: a hivatalos követelmény (3.10) szerint nemcsak azt kell tudnod, mi a kőszén vagy a szélenergia, hanem azt is, hogy <b>egy leírás alapján melyik energiaforrásról van szó, milyen előnyei és hátrányai vannak, és hogyan számolj ki energiamérleget</b>.</p>
<p>A reakciók energiájának alapjait – a reakcióhőt, a Hess-tételt és a kalorimetriát – a <a href="#/tananyag/termokemia">Termokémia</a> témakörben tanultad; ide most csak annyit idézünk fel, amennyi az égéshő és a fűtőérték értelmezéséhez kell. A hidrogén és az üzemanyagcella kapcsolódik a <a href="#/tananyag/elektrokemia">galvánelemekhez</a>. A <span class="badge badge-brand">EMELT</span> részek (energiatárolás, üzemanyagcella, összetett energetikai számítások) külön figyelmet érdemelnek.</p>`,
  meta: {
    level: "emelt",
    estimatedMinutes: 110,
    objectives: [
      "Megkülönböztetni a fosszilis és megújuló energiaforrásokat, előnyeiket és hátrányaikat adatok alapján mérlegelni.",
      "Felírni a tökéletes és a tökéletlen égés reakcióit, magyarázni a korom és a CO keletkezését.",
      "Leírni a nap, szél, víz, geotermikus és biomassza energia használatát, leírás alapján azonosítani őket.",
      "Elmagyarázni az akkumulátorok, a hidrogén és az üzemanyagcella működését (emelt).",
      "Összekapcsolni az üvegházhatást, a savas esőt és a légszennyezést az energiaforrásokkal.",
      "Fűtőértéket, égéshőt, hőveszteséget és hatékonyságot lépésről lépésre számolni."
    ],
    prerequisites: [
      { id: "termokemia", title: "Termokémia", why: "A reakcióhő, a képződéshő, a Hess-tétel és a kalorimetria képletei nélkül nem értelmezhető az égéshő és a fűtőérték." },
      { id: "szen-csoport", title: "A széncsoport elemei", why: "A CO, CO₂, karbonátok és a szén-dioxid körforgása az égés és az üvegházhatás alapja." },
      { id: "oxigencsoport", title: "Az oxigéncsoport elemei", why: "A kén és vegyületei, különösen az SO₂ és SO₃ a savas eső fő okozói." },
      { id: "nitrogen-csoport", title: "A nitrogéncsoport elemei", why: "A NOₓ keletkezése és hatása a levegőszennyezés és a savas eső része." },
      { id: "elektrokemia", title: "Elektrokémia", why: "Az akkumulátor és az üzemanyagcella elektrokémiai elve erre épül." }
    ],
    overview: [
      "1. lecke: fosszilis tüzelőanyagok, tökéletes és tökéletlen égés, égéshő és fűtőérték.",
      "2. lecke: a megújuló energiaforrások összehasonlítása és leírás alapján történő azonosítása.",
      "3. lecke: energiatárolás, akkumulátorok, hidrogén és üzemanyagcella.",
      "4. lecke: üvegházhatás, savas eső, légszennyezés – okok, hatások, védekezés.",
      "5. lecke: energetikai számítások – fűtőérték, égéshő Hess-tétellel, hatékonyság, hőmérleg."
    ],
    route: [
      "1. Kezdd az égés kémiájával és a fosszilis tüzelőanyagokkal (energia-l1).",
      "2. Állíts össze összehasonlító táblázatot a megújuló forrásokról (energia-l2).",
      "3. Tanuld meg, hogyan tároljuk az energiát (energia-l3).",
      "4. Kösd a szennyező anyagokat a forrásokhoz (energia-l4).",
      "5. Oldd meg a számításokat, ellenőrizve a mértékegységeket (energia-l5)."
    ],
    sources: [
      { label: "Hivatalos követelmény – 3.10 Energiagazdálkodás (3481–3499. sor)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fosszilis és megújuló energiaforrások, tökéletes/tökéletlen égés, energiatárolás, tüzelőanyag-cella, környezeti hatások, energetikai számítások." },
      { label: "Hivatalos követelmény (PDF)", path: "helyi forrás (2.0: nem mellékelt)", covers: "A 3.10 fejezet hivatalos szövege." },
      { label: "Energia – BME, Pécs Miklós", path: "helyi forrás (2.0: nem mellékelt)", covers: "Energiaforrások, energiamérleg, energetikai számítások." },
      { label: "Környezetvédelem – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Üvegházhatás, savas eső, légszennyezés és környezeti hatások." },
      { label: "Termokémia – BME, Hornyanszky Gabor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakcióhő, égéshő, Hess-tétel, kalorimetria." },
      { label: "Szervetlen kémia 11", path: "helyi forrás (2.0: nem mellékelt)", covers: "Égés, szén- és kénvegyületek, környezeti kémia." },
      { label: "Emelt érettségi kísérletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Égési és kalorimetriai kísérletek leírása." }
    ]
  },
  sections: [
    {
      id: "energia-l1",
      title: "Fosszilis tüzelőanyagok és az égés kémiája",
      minutes: 22,
      objectives: [
        "Jellemezni a kőszenet, a kőolajat és a földgázt, előnyöket és hátrányokat mérlegelni.",
        "Megkülönböztetni a tökéletes és a tökéletlen égést, felírni a megfelelő egyenleteket.",
        "Kiszámolni a levegőigényt és az égéshőből a fűtőértéket.",
        "Elmagyarázni a CO és a korom keletkezését és élettani hatását."
      ],
      prerequisites: ["Termokémia – reakcióhő, égéshő", "A széncsoport elemei – CO, CO₂"],
      html: `
        <p>A <b>fosszilis tüzelőanyagok</b> (kőszén, kőolaj, földgáz) több millió év alatt, növényi és állati maradványokból keletkeztek. Míg a szerves anyag felhasználása évszázadok alatt újratermelődhet, ezek a készletek emberi időskálán <b>nem megújulók</b>.</p>
        <table class="mini-table">
          <tr><th>Tüzelőanyag</th><th>Fő összetétel</th><th>Előny</th><th>Hátrány</th></tr>
          <tr><td>Kőszén</td><td>C, illékony szerves anyagok, S, N vegyületek, ásványi hamu</td><td>Olcsó, széles körben elérhető, nagy energiasűrűség</td><td>SO₂, NOₓ, korom, hamu, CO₂; bányászati károk</td></tr>
          <tr><td>Kőolaj</td><td>Alkánok, cikloalkánok, aromások; S- és N-vegyületek</td><td>Könnyen szállítható, benzin/dízel előállítható belőle</td><td>Véges, CO₂, NOₓ, CO, olajszennyezés</td></tr>
          <tr><td>Földgáz</td><td>Főleg CH₄, kevesebb etán, CO₂, H₂S</td><td>Tiszta égés (kevesebb korom és S), könnyen szabályozható</td><td>Véges, CO₂; a metán szivárgása erős üvegházhatású</td></tr>
        </table>
        <h4>Tökéletes és tökéletlen égés</h4>
        <p><b>Tökéletes égés</b> esetén elegendő az oxigén: a szén CO₂-vé, a hidrogén H₂O-vá ég. A tüzelőanyagban lévő kén SO₂-vé, a nitrogén pedig NOₓ-é alakul.</p>
        <div class="formula-block">
          C + O₂ → CO₂<br>
          CH₄ + 2O₂ → CO₂ + 2H₂O<br>
          C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O
        </div>
        <p><b>Tökéletlen égéskor</b> kevés az oxigén vagy nem megfelelő a keveredés: szén-monoxid és/vagy elemi szén (korom, füst) keletkezik.</p>
        <div class="formula-block">
          2C + O₂ → 2CO &nbsp;(CO: színtelen, szagtalan, mérgező gáz)<br>
          2CH₄ + 3O₂ → 2CO + 4H₂O<br>
          CH₄ → C + 2H₂ &nbsp;(hő hatására, oxigén nélkül – pirolízis)<br>
          C + CO₂ ⇌ 2CO &nbsp;(a korom és a CO₂ közötti egyensúly)
        </div>
        <div class="callout"><b>Gyakori hiba:</b> „A tökéletlen égés mindig koromot ad.” Nem feltétlenül: elég lehet CO és víz is. A korom akkor jelenik meg, ha a szénhidrogén hőbomlása is jelentős (pl. gyertya lángja felett hideg felület). A CO azért veszélyes, mert a hemoglobinhoz sokkal erősebben kötődik, mint az oxigén.</div>
        <h4>Levegőigény</h4>
        <p>A levegő térfogatának kb. 21%-a oxigén. A <b>lambda (λ)</b> a tényleges és az elméleti levegőmennyiség aránya: λ = 1 pontosan elég, λ &gt; 1 többletlevegő, λ &lt; 1 tökéletlen égés.</p>
        <p><b>Kidolgozott példa.</b> Mennyi levegő kell 1 mol metán tökéletes elégetéséhez 25 °C-on? (Vm = 24,5 dm³/mol; O₂ a levegő 21%-a.)</p>
        <div class="step-list">
          <div><b>Adatok:</b> CH₄ + 2O₂ → CO₂ + 2H₂O; Vm = 24,5 dm³/mol; O₂-arány = 0,21.</div>
          <div><b>Összefüggés:</b> 1 mol CH₄-hez 2 mol O₂ kell; n(levegő) = n(O₂)/0,21; V = n·Vm.</div>
          <div><b>Behelyettesítés:</b> n(O₂) = 2 mol → n(levegő) = 2/0,21 ≈ 9,52 mol.</div>
          <div><b>Mértékegység:</b> mol · dm³/mol = dm³.</div>
          <div><b>Kerekítés – értelmezés:</b> V ≈ 9,52 · 24,5 ≈ <b>233 dm³ levegő</b>. A gyakorlatban ennél többet használnak (λ &gt; 1), hogy elkerüljék a CO-t.</div>
        </div>
        <h4>Égéshő és fűtőérték</h4>
        <p>Az <b>égéshő</b> (ΔH°<sub>égés</sub>) egy mol anyag teljes elégetésekor felszabaduló hő, jellemzően negatív előjellel (exoterm). A <b>fűtőérték</b> (H) egységnyi tömegű tüzelőanyag égéséből származó hő: <span class="formula">H = |ΔH| / M</span>, mértékegysége kJ/g vagy MJ/kg. A <a href="#/tananyag/termokemia">Termokémiában</a> tanult égéshő itt „fűtőértékké” alakítható át.</p>
        <p><b>Kidolgozott példa – etanol.</b> ΔH°<sub>égés</sub>(C₂H₅OH) = −1367 kJ/mol; M = 46 g/mol. Mennyi a fűtőérték?</p>
        <div class="step-list">
          <div><b>Adatok:</b> ΔH = −1367 kJ/mol; M = 46 g/mol.</div>
          <div><b>Összefüggés:</b> H = |ΔH|/M.</div>
          <div><b>Behelyettesítés:</b> H = 1367/46 ≈ 29,7 kJ/g.</div>
          <div><b>Mértékegység:</b> kJ/g = MJ/kg (mert 1 kJ/g = 1000 kJ/kg = 1 MJ/kg).</div>
          <div><b>Értelmezés:</b> 1 kg etanol elégetésekor kb. <b>29,7 MJ</b> hő szabadul fel. A fűtőérték pozitív szám, még ha az égéshő negatív is.</div>
        </div>
        <div class="callout"><b>A projektben rendelkezésre álló forrás nem egyértelműsíti</b> az egyes tüzelőanyagok táblázati fűtőértékeit (a felső és alsó fűtőérték a víz halmazállapotától függ). A hivatalos követelmény (3.10) az energetikai számítások elvét kéri; a feladatokban ezért minden szükséges adatot megadunk.</div>
      `,
      commonMistakes: [
        { mistake: "A fosszilis és a megújuló fogalmát összekeverik (pl. a bioszolgáló biomasszát fosszilisnek mondják).", why: "A fosszilis készlet évszázadok alatt nem pótolódik; a biomassza a rövid szénkörforgás része, ezért megújuló." },
        { mistake: "A CO₂-t tekintik a tökéletlen égés fő mérgező termékének.", why: "A CO₂ nem mérgező gáz (nagy koncentrációban fulladást okoz); a tökéletlen égés veszélyes terméke a CO." },
        { mistake: "Az égéshő negatív előjelét átviszik a fűtőértékre.", why: "A fűtőérték absolút érték, pozitív szám: H = |ΔH|/M." },
        { mistake: "A levegőt 100%-ban oxigénnek veszik a levegőigény-számításnál.", why: "A levegő kb. 21% O₂ és 79% N₂; a teljes levegőmennyiség = O₂/0,21." }
      ],
      summary: [
        "Kőszén, kőolaj, földgáz: nem megújuló, nagy energiasűrűség, de CO₂- és szennyezőanyag-kibocsátás.",
        "Tökéletes égés: CO₂ + H₂O (+ SO₂, NOₓ); tökéletlen: CO és/vagy korom.",
        "λ < 1 → kevés levegő → CO és korom; λ > 1 → többletlevegő.",
        "Égéshő: kJ/mol, negatív; fűtőérték: |ΔH|/M, kJ/g vagy MJ/kg, pozitív.",
        "1 mol CH₄-hez 2 mol O₂, azaz kb. 9,52 mol levegő kell."
      ],
      selfCheck: [
        "Mi a különbség a CO és a CO₂ élettani hatása között?",
        "Írd fel a metán tökéletes és a szén tökéletlen égésének egyenletét!",
        "Mit jelent, ha λ = 0,9?",
        "Hogyan számolod a fűtőértéket az égéshőből?",
        "Miért ég tisztábban a földgáz, mint a kőszén?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.10 Energiaforrások, égés", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kőszén, kőolaj, földgáz; előnyök és hátrányok; tökéletes és tökéletlen égés." },
        { label: "Energia – BME, Pécs Miklós", path: "helyi forrás (2.0: nem mellékelt)", covers: "Tüzelőanyagok, égési folyamatok, energiamérleg." },
        { label: "Termokémia – BME, Hornyanszky Gabor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Égéshő és reakcióhő fogalma." }
      ]
    },
    {
      id: "energia-l2",
      title: "Megújuló energiaforrások – nap, szél, víz, geotermikus, biomassza",
      minutes: 20,
      objectives: [
        "Felsorolni a fő megújuló energiaforrásokat és működési elvüket.",
        "Adott leírás alapján azonosítani az energiaforrást.",
        "Összehasonlítani az egyes források előnyeit és hátrányait.",
        "Egyszerű fedési számítást végezni megadott adatokkal."
      ],
      prerequisites: ["energia-l1 – fosszilis tüzelőanyagok", "Termokémia – energiaátalakulás"],
      html: `
        <p>A hivatalos követelmény kifejezetten megkívánja: <i>értelmezze leírás alapján az adott megújuló energiaforrás (pl. nap-, szél-, víz- és geotermikus energia, biomassza) alkalmazását, előnyeit és hátrányait</i>. Ezért nem csak a nevet kell tudni, hanem a <b>jellemző körülményt</b> is (pl. „folyamatos, föld alatti hő” → geotermikus).</p>
        <table class="mini-table">
          <tr><th>Forrás</th><th>Hogyan nyerjük?</th><th>Előny</th><th>Hátrány</th></tr>
          <tr><td><b>Napenergia</b></td><td>Fotovoltaikus cella (fény → villamos) vagy napkollektor (fény → hő)</td><td>Ingyenes, moduláris, nincs üzemanyag</td><td>Éjszaka, felhő, évszak; területigény; tárolás kell hozzá</td></tr>
          <tr><td><b>Szélenergia</b></td><td>Szélturbina → generátor → villamos energia</td><td>Ingyenes, kis helyigény a torony körül</td><td>Szélfüggő, zaj, tájhasználat, madarakra hatással lehet</td></tr>
          <tr><td><b>Vízenergia</b></td><td>Folyó, duzzasztott tározó vagy árapály → turbina</td><td>Gyorsan szabályozható, stabil, hosszú élettartam</td><td>Gát építése, ökológiai hatás, aszályérzékenység</td></tr>
          <tr><td><b>Geotermikus</b></td><td>Föld alatti hő → hőszivattyú vagy geotermikus erőmű</td><td>Folyamatos, időjárástól független, kis terület</td><td>Csak bizonyos területeken gazdaságos; ásványok, H₂S a vízben; egyes eljárásoknál földrengéskockázat</td></tr>
          <tr><td><b>Biomassza</b></td><td>Fa, növénymaradvány, biogáz, bioetanol elégetése/fermentálása</td><td>Tárolható, a rövid CO₂-körforgás része, hulladékhasznosítás</td><td>Föld- és vízigény, por, NOₓ; élelmiszer-verseny lehet</td></tr>
        </table>
        <div class="step-list">
          <div><b>1. Azonosítás:</b> keresd a leírásban a jellemző kifejezést: „napelem/tető” → nap; „turbina, szélsebesség” → szél; „tározó, folyó, gát” → víz; „fúrólyuk, föld alatti hő” → geotermikus; „fa, trágya, fermentáció” → biomassza.</div>
          <div><b>2. Előny megfogalmazása:</b> mindig a környezeti és gazdasági szempontra utalj (pl. „nincs CO₂-kibocsátás a működés során”).</div>
          <div><b>3. Hátrány megfogalmazása:</b> a „megújuló” nem jelent hatásmentességet (anyagigény, terület, időszakos rendelkezésre állás).</div>
        </div>
        <p><b>Kidolgozott példa.</b> Egy háztartás évi 3000 kWh villamos energiát használ. A rendelkezésre álló adat szerint 1 m² napelem évi 150 kWh-t termel. Hány m² tető kell a fogyasztás 80%-ának fedezésére?</p>
        <div class="step-list">
          <div><b>Adatok:</b> 3000 kWh/év; 150 kWh/(m²·év); fedés = 0,80.</div>
          <div><b>Összefüggés:</b> A = (éves fogyasztás · fedés) / specifikus hozam.</div>
          <div><b>Behelyettesítés:</b> 3000 · 0,80 = 2400 kWh; A = 2400/150 = 16 m².</div>
          <div><b>Mértékegység:</b> kWh / (kWh/m²) = m².</div>
          <div><b>Értelmezés:</b> kb. <b>16 m²</b> napelem kell; a maradék 20%-ot hálózatról vagy tárolóból kell fedezni. A 150 kWh/(m²·év) csak a példában megadott adat: a hivatalos követelmény nem rögzít számszerű hozamot.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> „A biomassza mindig klimasemleges.” A keletkező CO₂ a rövid körforgásból származik, de a termelés, szállítás, feldolgozás és a felhasznált földterület miatt a teljes életciklus mérlege nem feltétlenül nulla. Ezt a projekt forrásai nem részletezik; a hivatalos követelmény az előnyök és hátrányok leírását kéri.</div>
      `,
      commonMistakes: [
        { mistake: "A megújulót összekeverik a környezetsemlegessel.", why: "A megújulási idő rövid, de az anyag- és területigény, valamint az időszakos rendelkezésre állás hátrány." },
        { mistake: "A geotermikus energiát a napenergiából származó hőnek hiszik.", why: "A geotermikus hő a Föld belsejéből (radioaktív bomlás, maradványhő) származik, ezért folyamatos." },
        { mistake: "A szél- és napenergiát mindig közvetlenül villamos energiaként képzelik el.", why: "A napkollektor hőt ad, a szél turbinán keresztül mechanikai, majd villamos energiát." },
        { mistake: "A vízenergiát árapályra korlátozzák.", why: "Ide tartozik a folyóvíz, a duzzasztott tározó (vízierőmű) és az árapály is." }
      ],
      summary: [
        "Nap: fény → villamos (PV) vagy hő (kollektor); időjárásfüggő.",
        "Szél: turbina + generátor; ingyenes, de szélfüggő.",
        "Víz: folyó, tározó, árapály; jól szabályozható, de ökológiai hatása van.",
        "Geotermikus: föld alatti hő, folyamatos, helyfüggő.",
        "Biomassza: tárolható, rövid szénkörforgás, de földigényes."
      ],
      selfCheck: [
        "Melyik forrásra utal a „fúrólyukból tör fel a meleg víz” leírás?",
        "Mi a különbség a fotovoltaikus cella és a napkollektor között?",
        "Miért előnyös a vízierőmű a széllel szemben a szabályozhatóság szempontjából?",
        "Sorolj két hátrányt a biomassza mellé!",
        "Miért kell energiatárolás a nap- és szélenergia mellé?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.10 Megújuló energiaforrások", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nap-, szél-, víz- és geotermikus energia, biomassza leírás alapján." },
        { label: "Energia – BME, Pécs Miklós", path: "helyi forrás (2.0: nem mellékelt)", covers: "Megújuló energiaforrások jellemzése." },
        { label: "Környezetvédelem – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "A különböző energiaforrások környezeti hatásai." }
      ]
    },
    {
      id: "energia-l3",
      title: "Energiatárolás, akkumulátorok, hidrogén és üzemanyagcella",
      minutes: 22,
      objectives: [
        "Indokolni, miért szükséges az energiatárolás.",
        "Összehasonlítani az ólom-sav és a lítium-ion akkumulátor működését.",
        "Leírni a hidrogén mint energiahordozó előnyeit és tárolási nehézségeit.",
        "Felírni az üzemanyagcella félreakcióit és összesen reakcióját (emelt)."
      ],
      prerequisites: ["femek-l5 – galvánelem alapjai (opcionális)", "Elektrokémia – redoxi, elektrolízis", "energia-l2 – megújuló források"],
      html: `
        <p>A villamos energia <b>nehezen tárolható</b>, a termelés és a fogyasztás viszont nem mindig esik egybe. Ezért kell energiatárolás: a felesleget egy másik formába (kémiai, mechanikai, hőenergiába) alakítjuk át, és később vissza.</p>
        <div class="step-list">
          <div><b>Mechanikai:</b> víztározó (szivattyús-tározós erőmű), sűrített levegő, lendkerék.</div>
          <div><b>Elektrokémiai:</b> akkumulátorok (tölthető galvánelemek).</div>
          <div><b>Kémiai:</b> hidrogén, szintetikus üzemanyagok.</div>
          <div><b>Hőtárolás:</b> fázisváltó anyagok, olvadt sók, hőszigetelt tartályok.</div>
        </div>
        <h4>Akkumulátorok <span class="badge badge-brand">EMELT</span></h4>
        <p>Az <b>akkumulátor</b> olyan <b>visszafordítható galvánelem</b>, amelyben a kisülés önkénti redoxireakció (galvánelem), a töltés pedig energiabefektetéssel járó elektrolízis. Kapacitását amperórában (Ah), tárolt energiáját wattórában (Wh) adják meg: <span class="formula">E [Wh] = U [V] · Q [Ah]</span>.</p>
        <table class="mini-table">
          <tr><th>Típus</th><th>Félreakciók (kisülés)</th><th>Előny</th><th>Hátrány</th></tr>
          <tr><td>Ólom-sav</td><td>Pb + SO₄²⁻ → PbSO₄ + 2e⁻ (anód)<br>PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻ → PbSO₄ + 2H₂O (katód)</td><td>Olcsó, megbízható, nagy áram adható (indítóakkumulátor)</td><td>Nehéz, mérgező ólom, kénsav, kb. 2 V/cella</td></tr>
          <tr><td>Lítium-ion</td><td>Li⁺ beékelődik a grafit anódba, illetve a LiCoO₂ katódba (interkaláció)</td><td>Könnyű, nagy energiasűrűség, kb. 3,7 V/cella</td><td>Drága, tűzveszély (termikus futás), kobalt- és litiumellátás</td></tr>
        </table>
        <p>Ólom-sav összesen: <span class="formula">Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O</span>. A töltés ezt a reakciót fordítja meg.</p>
        <h4>Hidrogén mint energiahordozó</h4>
        <div class="step-list">
          <div><b>Előállítás:</b> földgázból gőzreformálással CH₄ + H₂O ⇌ CO + 3H₂ (szürke hidrogén), vagy megújuló villamos energiával víz elektrolízisével 2H₂O → 2H₂ + O₂ (zöld hidrogén). A reformálás CO-t tartalmazó gázt ad, ezért tisztítani kell.</div>
          <div><b>Előny:</b> égésekor csak víz keletkezik: 2H₂ + O₂ → 2H₂O; nagy fűtőértéke van (a megadott adattól függően kb. 120–143 MJ/kg).</div>
          <div><b>Hátrány:</b> rendkívül kis sűrűség (kb. 0,09 kg/m³ normál körülmények között), ezért nagynyomású (kb. 700 bar) tartály, cseppfolyósítás (−253 °C) vagy fémhidrid kell; a H₂/O₂ elegy robbanásveszélyes.</div>
        </div>
        <div class="callout"><b>Bemutató – otthon nem végezhető!</b> Hidrogén–oxigén üzemanyagcella vagy hidrogénégetés kísérlete csak tanári bemutatóban, kis gázmennyiséggel, szellőzéssel és védőpajzzal. A hidrogén színtelen, szagtalan, rendkívül gyúlékony.</div>
        <h4>Üzemanyagcella <span class="badge badge-brand">EMELT</span></h4>
        <p>Az üzemanyagcella <b>folyamatosan betáplált</b> üzemanyag és oxidálószer kémiai energiáját alakítja villamos energiává — <b>nem égéssel, hanem elektrokémiai úton</b>, láng nélkül. Egy PEM-cellában:</p>
        <div class="formula-block">
          Anód: 2H₂ → 4H⁺ + 4e⁻ &nbsp;(vagy H₂ → 2H⁺ + 2e⁻)<br>
          Katód: O₂ + 4H⁺ + 4e⁻ → 2H₂O<br>
          Összesen: 2H₂ + O₂ → 2H₂O &nbsp;|&nbsp; E° ≈ 1,23 V
        </div>
        <p><b>Előny:</b> nincs köztes hőátalakulás, ezért hatékonysága meghaladhatja a hőerőgépekét; halk, folyamatos üzem. <b>Hátrány:</b> drága katalizátor (Pt), tiszta hidrogén kell, hiányzó infrastruktúra.</p>
        <p><b>Kidolgozott példa.</b> Mennyi töltés és elméleti villamos munka tartozik 1 mol H₂hez 1,0 V cellafeszültség mellett? (F = 96 485 C/mol.)</p>
        <div class="step-list">
          <div><b>Adatok:</b> n(H₂) = 1 mol; H₂ → 2H⁺ + 2e⁻, tehát 2 mol elektron; U = 1,0 V; F = 96 485 C/mol.</div>
          <div><b>Összefüggés:</b> Q = n(e⁻)·F; W = Q·U.</div>
          <div><b>Behelyettesítés:</b> Q = 2 · 96 485 = 192 970 C; W = 192 970 · 1,0 = 192 970 J.</div>
          <div><b>Mértékegység:</b> C · V = J.</div>
          <div><b>Kerekítés – értelmezés:</b> W ≈ <b>193 kJ</b>. Az ideális 1,23 V feszültség mellett ~237 kJ lenne; a különbség hőként távozik (ΔH − ΔG = T·ΔS).</div>
        </div>
        <div class="callout"><b>Kapcsolódás:</b> a cellafeszültség és a Gibbs-energia kapcsolata (ΔG° = −nFE°) az <a href="#/tananyag/elektrokemia">Elektrokémia</a> témakörben található.</div>
      `,
      commonMistakes: [
        { mistake: "Az akkumulátort tekintik egyszeri használatú galvánelemnek.", why: "Az akkumulátor töltése elektrolízis, kisülése galvánelem — a folyamat megfordítható." },
        { mistake: "Azt mondják, az üzemanyagcella „elégeti” a hidrogént.", why: "Nincs láng és hőközbenső lépés: a redoxireakció közvetlenül ad villamos energiát." },
        { mistake: "A hidrogén fűtőértékét úgy értelmezik, mintha minden esetben azonos lenne.", why: "A felső és alsó fűtőérték attól függ, hogy a keletkező víz folyékony vagy gőz; a példákban mindig megadjuk az adatot." },
        { mistake: "A Pb és PbO₂ szerepét felcserélik az ólomakkumulátorban.", why: "Kisüléskor a Pb az anód (oxidálódik), a PbO₂ a katód (redukálódik)." }
      ],
      summary: [
        "A tárolás azért kell, mert a termelés és fogyasztás időben nem esik egybe.",
        "Akkumulátor = visszafordítható galvánelem; kisülés = galvánelem, töltés = elektrolízis.",
        "Ólom-sav: Pb/PbO₂/H₂SO₄, ~2 V; Li-ion: interkaláció, ~3,7 V.",
        "Hidrogén: tiszta égés, de kis sűrűség és robbanásveszély; zöld H₂ vízelektrolízisből.",
        "Üzemanyagcella: 2H₂ + O₂ → 2H₂O, E° ≈ 1,23 V; Q = 2F = 192 970 C/mol H₂."
      ],
      selfCheck: [
        "Mi a különbség a galvánelem és az akkumulátor között?",
        "Melyik elektród az anód az ólom-sav akkumulátorban kisüléskor?",
        "Miért nehéz a hidrogént tárolni?",
        "Írd fel az üzemanyagcella összesen reakcióját!",
        "Mekkora töltés származik 1 mol hidrogénből az üzemanyagcellában?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.10 (energiatárolás, tüzelőanyag-cella)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Energiatárolás, akkumulátorok, hidrogén, üzemanyagcella emelt szinten." },
        { label: "Energia – BME, Pécs Miklós", path: "helyi forrás (2.0: nem mellékelt)", covers: "Energiatárolási megoldások és tüzelőanyag-cellák." },
        { label: "Elektrokémia – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Galvánelem és elektrolízis, amire az akkumulátor épül." }
      ]
    },
    {
      id: "energia-l4",
      title: "Üvegházhatás, savas eső és légszennyezés",
      minutes: 20,
      objectives: [
        "Elmagyarázni a természetes és a fokozott üvegházhatás mechanizmusát.",
        "Megnevezni a fő üvegházhatású gázokat és forrásaikat.",
        "Felírni a savas eső kialakulásának reakcióit, és javaslatot tenni a védekezésre.",
        "Összekapcsolni a légszennyező anyagokat az energiaforrásokkal."
      ],
      prerequisites: ["energia-l1 – égés", "A széncsoport elemei – CO₂", "Az oxigéncsoport elemei – SO₂"],
      html: `
        <h4>Üvegházhatás</h4>
        <p>A Nap rövid hullámú sugárzása áthatol a légkörön, a Föld felszíne viszont <b>hosszú hullámú infravörös sugárzásként</b> adja vissza az energiát. Egyes gázok (H₂O, CO₂, CH₄, N₂O, fluorozott gázok) elnyelik és visszasugározzák ezt — ez a <b>természetes üvegházhatás</b>, amely nélkül a Föld átlaghőmérséklete fagyos lenne. A fosszilis tüzelőanyagok égetése, az erdőirtás, a mezőgazdaság és a cementgyártás <b>fokozzák</b> ezt a hatást.</p>
        <div class="step-list">
          <div><b>1. CO₂:</b> C + O₂ → CO₂; CaCO₃ → CaO + CO₂↑ (cement). A CO₂ a szénkörforgás része, de a fosszilis szén „újra bevezetésével” nő a légköri koncentráció.</div>
          <div><b>2. Metán:</b> a földgáz szivárgása, a rizsföldek, az állattartás; sokszorosan erősebb üvegházhatású, mint a CO₂ (a konkrét számot a projekt forrása nem rögzíti).</div>
          <div><b>3. Következmények:</b> globális felmelegedés, tengerszint-emelkedés, szélsőséges időjárás; a tengervízben oldódó CO₂ savassá teszi a vizet: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻.</div>
        </div>
        <h4>Savas eső</h4>
        <p>A természetes eső pH-ja kb. 5,6, mert a CO₂ gyenge szénsavat alkot. <b>Savas esőről</b> általában 5,6 alatti pH esetén beszélünk; fő okai a kén-dioxid és a nitrogén-oxidok.</p>
        <div class="formula-block">
          S + O₂ → SO₂ &nbsp;(vagy 2H₂S + 3O₂ → 2SO₂ + 2H₂O)<br>
          2SO₂ + O₂ → 2SO₃<br>
          SO₂ + H₂O → H₂SO₃ &nbsp;(szénessavanyú eső)<br>
          SO₃ + H₂O → H₂SO₄ &nbsp;(erős savas eső)<br>
          2NO₂ + H₂O → HNO₃ + HNO₂
        </div>
        <p><b>Hatások:</b> mészkő és márvány korróziója <span class="formula">CaCO₃ + H₂SO₄ → CaSO₄ + CO₂↑ + H₂O</span>; erdők, tavak károsodása; fémek gyorsabb korróziója. <b>Védekezés:</b> alacsony kéntartalmú tüzelőanyag, füstgáz-kéntelenítés (pl. CaO + SO₂ → CaSO₃), katalitikus NOₓ-csökkentés.</p>
        <h4>Légszennyezés</h4>
        <table class="mini-table">
          <tr><th>Szennyező</th><th>Forrás</th><th>Hatás</th></tr>
          <tr><td>CO</td><td>Tökéletlen égés, közlekedés</td><td>Mérgező, a hemoglobin oxigénfelvételét gátolja</td></tr>
          <tr><td>NOₓ</td><td>Magas hőmérsékletű égés, közlekedés</td><td>Savas eső, fotokémiai szmog, légúti hatás</td></tr>
          <tr><td>SO₂</td><td>Kéntartalmú szén és olaj égése</td><td>Savas eső, légúti hatás</td></tr>
          <tr><td>Korom, por (PM10, PM2,5)</td><td>Koromos égés, ipar, közlekedés</td><td>Légúti és szív-ér rendszeri hatás, lerakódás</td></tr>
          <tr><td>Troposzférikus ózon</td><td>NOₓ + illékony szerves vegyületek + napfény</td><td>Szmog, növénykárosítás — <b>nem azonos</b> a sztratoszférikus ózonréteggel</td></tr>
        </table>
        <p><span class="badge badge-brand">EMELT</span> <b>Kidolgozott példa.</b> 1 mol SO₂ a levegőben végül 1 mol H₂SO₄-vá alakul. Hány gramm H₂SO₄ keletkezik 64 g SO₂-ből? (M(SO₂) = 64 g/mol; M(H₂SO₄) = 98 g/mol.)</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(SO₂) = 64 g; M(SO₂) = 64 g/mol; M(H₂SO₄) = 98 g/mol; mólarány 1:1.</div>
          <div><b>Összefüggés:</b> SO₂ → SO₃ → H₂SO₄, tehát n(H₂SO₄) = n(SO₂).</div>
          <div><b>Behelyettesítés:</b> n(SO₂) = 64/64 = 1 mol; n(H₂SO₄) = 1 mol.</div>
          <div><b>Mértékegység:</b> mol · g/mol = g.</div>
          <div><b>Értelmezés:</b> m(H₂SO₄) = 1 · 98 = <b>98 g</b>. A savas eső tömegben több, mint a kibocsátott SO₂, mert oxigén és víz épül be.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> „A CO₂ okozza a savas esőt.” A CO₂ csak a természetes, gyenge savasságot adja (pH ≈ 5,6); a káros savas esőt az SO₂ és a NOₓ okozza.</div>
      `,
      commonMistakes: [
        { mistake: "A természetes üvegházhatást teljesen károsnak tartják.", why: "Nélküle a Föld átlaghőmérséklete jóval alacsonyabb lenne; a probléma a hatás fokozódása." },
        { mistake: "A savas eső okának a CO₂-t jelölik meg.", why: "A fő okok az SO₂ és a NOₓ, amelyek erős savakat képeznek a csapadékban." },
        { mistake: "A sztratoszférikus ózonréteget összekeverik a talajközeli ózonnal (szmog).", why: "A magasban lévő ózon véd a UV-sugárzás ellen; a talajközeli ózon mérgező szennyező." },
        { mistake: "A koromot CO₂-nek vagy CO-nak írják le.", why: "A korom elemi szén (C), a CO és CO₂ pedig gázok; mindhárom más hatású." }
      ],
      summary: [
        "Üvegházhatás: a Föld IR-sugárzását a H₂O, CO₂, CH₄, N₂O elnyeli és visszasugározza.",
        "A fosszilis égés növeli a CO₂-t; a metán sokszor erősebb hatású.",
        "Savas eső: SO₂ → H₂SO₃/H₂SO₄, NO₂ → HNO₃; pH < 5,6.",
        "Légszennyezés: CO, NOₓ, SO₂, korom, por, talajközeli ózon.",
        "Védekezés: kéntelenítés, NOₓ-csökkentés, tiszta technológiák, megújuló források."
      ],
      selfCheck: [
        "Miért nem azonos a savas eső és a természetes eső pH-ja?",
        "Írd fel az SO₂ és a víz, valamint az SO₃ és a víz reakcióját!",
        "Melyik gáz okozza a talajközeli szmogot, és hogyan keletkezik?",
        "Miért káros a korom a levegőminőségre?",
        "Hogyan védekezhetünk a savas eső ellen egy erőműben?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.10 környezeti hatások", path: "helyi forrás (2.0: nem mellékelt)", covers: "Üvegházhatás, savas eső, légszennyezés értelmezése mindennapi információk alapján." },
        { label: "Környezetvédelem – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Légszennyezés, üvegházhatás, savas eső." },
        { label: "Szervetlen kémia 11", path: "helyi forrás (2.0: nem mellékelt)", covers: "SO₂, NOₓ és CO₂ környezeti szerepe." }
      ]
    },
    {
      id: "energia-l5",
      title: "Energetikai számítások – fűtőérték, égéshő, hatékonyság",
      minutes: 23,
      objectives: [
        "Kalorimetriai adatokból fűtőértéket számolni hőveszteség figyelembevételével.",
        "Képződéshőkből égéshőt számolni Hess-tétellel.",
        "Kazán- és erőműhatékonyságot meghatározni.",
        "A mértékegységeket és a kerekítést ellenőrizni."
      ],
      prerequisites: ["Termokémia – kalorimetria, Hess-tétel", "energia-l1 – égéshő és fűtőérték"],
      html: `
        <div class="formula-block">
          Q = m · c · ΔT &nbsp;(c(víz) ≈ 4,18 J/(g·°C))<br>
          Q<sub>összes</sub> = (m · c + C<sub>kal</sub>) · ΔT<br>
          H = Q / m<sub>tüzelőanyag</sub> &nbsp;[kJ/g vagy MJ/kg]<br>
          η = Q<sub>hasznos</sub> / Q<sub>bevett</sub> · 100%<br>
          ΔH° = ΣΔH<sub>f</sub>°(termékek) − ΣΔH<sub>f</sub>°(reagensek)
        </div>
        <p>A <b>kalorimetria</b> alapja az energia megmaradása: a tüzelőanyag égéséből származó hő a vízbe és a kaloriméterbe kerül. A mért hő mindig kisebb a valóságosnál, ha nem számolunk hőveszteséggel — az η < 100% nem hiba, hanem fizikai valóság.</p>
        <h4>1. példa – fűtőérték mérésből</h4>
        <p>Egy 0,40 g-os tüzelőanyagminta elégetésekor 10,8 kJ hő jut a vízbe; a hőveszteség 10%. Mennyi a fűtőérték MJ/kg-ban?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m = 0,40 g = 4,0 · 10⁻⁴ kg; Q<sub>hasznos</sub> = 10,8 kJ; veszteség = 10%, tehát η = 0,90.</div>
          <div><b>Összefüggés:</b> Q<sub>bevett</sub> = Q<sub>hasznos</sub>/η; H = Q<sub>bevett</sub>/m.</div>
          <div><b>Rendezés:</b> először a teljes hő, majd a tömegre eső hő.</div>
          <div><b>Behelyettesítés:</b> Q<sub>bevett</sub> = 10,8/0,90 = 12,0 kJ; H = 12,0 kJ / 4,0 · 10⁻⁴ kg = 30 000 kJ/kg.</div>
          <div><b>Mértékegység:</b> kJ/kg → MJ/kg (1000 kJ = 1 MJ).</div>
          <div><b>Kerekítés – értelmezés:</b> H = <b>30 MJ/kg</b>. Ez azt jelenti, hogy 1 kg tüzelőanyag elégetésekor kb. 30 MJ hő állna rendelkezésre.</div>
        </div>
        <h4>2. példa – hasznos hő és hatékonyság</h4>
        <p>5,0 kg propán fűtőértéke 50,5 MJ/kg; a kazán hatékonysága 85%. Mennyi hasznos hőt kapunk?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m = 5,0 kg; H = 50,5 MJ/kg; η = 0,85.</div>
          <div><b>Összefüggés:</b> Q<sub>bevett</sub> = m·H; Q<sub>hasznos</sub> = η·Q<sub>bevett</sub>.</div>
          <div><b>Behelyettesítés:</b> Q<sub>bevett</sub> = 5,0 · 50,5 = 252,5 MJ.</div>
          <div><b>Mértékegység:</b> kg · MJ/kg = MJ.</div>
          <div><b>Kerekítés:</b> Q<sub>hasznos</sub> = 252,5 · 0,85 ≈ 214,6 MJ.</div>
          <div><b>Értelmezés:</b> kb. 38 MJ hő távozik a füstgázzal és a környezetbe; a hatékonyság javításával ez csökkenthető.</div>
        </div>
        <h4>3. példa – égéshő Hess-tétellel <span class="badge badge-brand">EMELT</span></h4>
        <p>Számold ki a metán égéshőjét a megadott képződéshőkből: ΔH<sub>f</sub>°(CH₄) = −75 kJ/mol; ΔH<sub>f</sub>°(CO₂) = −394 kJ/mol; ΔH<sub>f</sub>°(H₂O, l) = −286 kJ/mol; ΔH<sub>f</sub>°(O₂) = 0.</p>
        <div class="step-list">
          <div><b>Adatok:</b> CH₄ + 2O₂ → CO₂ + 2H₂O(l), a fenti képződéshők.</div>
          <div><b>Összefüggés:</b> ΔH° = ΣΔH<sub>f</sub>°(termékek) − ΣΔH<sub>f</sub>°(reagensek).</div>
          <div><b>Rendezés:</b> termékek: 1 CO₂ + 2 H₂O; reagensek: 1 CH₄ + 2 O₂.</div>
          <div><b>Behelyettesítés:</b> termékek = −394 + 2·(−286) = −966 kJ/mol; reagensek = −75 + 0 = −75 kJ/mol.</div>
          <div><b>Mértékegység:</b> kJ/mol.</div>
          <div><b>Kerekítés – értelmezés:</b> ΔH° = −966 − (−75) = <b>−891 kJ/mol</b>. A negatív előjel exoterm; fűtőértéke 891/16 ≈ 55,7 MJ/kg.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a fűtőértéket g-ben és kg-ban kevered számolni. 1 kJ/g = 1000 kJ/kg = 1 MJ/kg — a váltásnál mindig írd ki a mértékegységet. Az égéshő negatív, a fűtőérték pozitív.</div>
        <div class="callout"><b>Kapcsolódás:</b> a reakcióhők és a kötési energiák részletes tárgyalása: <a href="#/tananyag/termokemia">Termokémia</a>.</div>
      `,
      commonMistakes: [
        { mistake: "A hőveszteséget hozzáadják a mért hőhöz szorzás helyett.", why: "Ha 10% a veszteség, akkor a hasznos hő a bevett 90%-a: Q<sub>bevett</sub> = Q<sub>hasznos</sub>/0,90." },
        { mistake: "A hatékonyságot 100-nál nagyobbra számolják.", why: "η = hasznos/bevett ≤ 1; a különbség a környezetbe távozó hő." },
        { mistake: "A Hess-tételnél elfelejtik a szorzókat (2 H₂O).", why: "A képződéshőket a reakcióegyenlet együtthatóival kell szorozni." },
        { mistake: "A hőmérséklet-különbséget Kelvinben és Celsius-fokban másképp kezelik.", why: "ΔT értéke a két skálán azonos, csak az abszolút érték különbözik." }
      ],
      summary: [
        "Q = m·c·ΔT; c(víz) ≈ 4,18 J/(g·°C); kaloriméter hőkapacitása C.",
        "Fűtőérték H = |ΔH|/M, illetve mérésből H = Q<sub>bevett</sub>/m.",
        "1 kJ/g = 1 MJ/kg; az égéshő negatív, a fűtőérték pozitív.",
        "η = Q<sub>hasznos</sub>/Q<sub>bevett</sub> ≤ 1; a veszteséget osztani kell.",
        "Hess: ΔH° = ΣΔH<sub>f</sub>°(termékek) − ΣΔH<sub>f</sub>°(reagensek)."
      ],
      selfCheck: [
        "Miért kisebb a mér kalorimetriás égéshő a táblázatinál?",
        "Hogyan alakítod át a 29,7 kJ/g fűtőértéket MJ/kg-ra?",
        "Mennyi a hasznos hő, ha 200 MJ bevett hőből 15% veszik el?",
        "Hogyan számolod a CH₄ égéshőjét képződéshőkből?",
        "Milyen mértékegységben adjuk meg a fűtőértéket?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.10 energetikai számítások", path: "helyi forrás (2.0: nem mellékelt)", covers: "Az energiagazdálkodáshoz kapcsolódó számítások elvárt szintje." },
        { label: "Termokémia – BME, Hornyanszky Gabor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kalorimetria, Hess-tétel, égéshő." },
        { label: "Energia – BME, Pécs Miklós", path: "helyi forrás (2.0: nem mellékelt)", covers: "Energiamérleg és hatékonysági számítások." }
      ]
    }
  ],
  examTips: [
    "A hivatalos követelmény (3.10) leírás alapján kér energiaforrást — a jellemző kifejezések (fúrólyuk, szélsebesség, tározó, tető, fermentáció) gyorsan azonosítanak.",
    "Égési egyenletnél mindig ellenőrizd az O₂ együtthatóját: CₙH₂ₘ + (n + m/4)O₂ → nCO₂ + (m/2)H₂O.",
    "A CO és a korom nem ugyanaz: a CO színtelen mérgező gáz, a korom elemi szén; mindkettő a tökéletlen égés jele.",
    "A fűtőérték pozitív, az égéshő negatív — a válasz előjelét mindig ellenőrizd a kérdéshez képest.",
    "A hatékonyságnál a veszteséget oszd: 10% veszteség esetén a hasznos hő a bevett hő 0,9-szerese, tehát Q<sub>bevett</sub> = Q<sub>hasznos</sub>/0,9.",
    "Hess-tételnél a képződéshőket az együtthatókkal szorozd, és a reagenseket vond ki a termékekből.",
    "A projektben rendelkezésre álló forrás nem egyértelműsíti az egyes tüzelőanyagok pontos fűtőértékét; a hivatalos követelmény szerint az adatok alapján végzett értelmezés a követendő — a feladat minden adatot megad.",
    "Üzemanyagcella: nem égés, hanem elektrokémia; az anódon H₂ → 2H⁺ + 2e⁻, a katódon O₂ + 4H⁺ + 4e⁻ → 2H₂O."
  ],
  keyTerms: [
    { term: "fosszilis tüzelőanyag", def: "Hosszú geológiai idő alatt keletkezett, emberi léptékben nem megújuló energiaforrás: kőszén, kőolaj, földgáz." },
    { term: "tökéletes égés", def: "Elegendő oxigén mellett CO₂-t és H₂O-t (kénből SO₂-t, nitrogénből NOₓ-et) eredményező égés." },
    { term: "tökéletlen égés", def: "Kevés oxigén vagy rossz keveredés esetén CO-t és/vagy elemi szenet (koromot) eredményező égés." },
    { term: "lévfeleslegi tényező (λ)", def: "A tényleges és az elméletileg szükséges levegőmennyiség aránya; λ < 1 tökéletlen égést jelez." },
    { term: "fűtőérték", def: "Egységnyi tömegű tüzelőanyag elégetéséből felszabaduló hő (kJ/g vagy MJ/kg), az égéshő abszolút értéke tömegekre vetítve." },
    { term: "égéshő", def: "Egy mol anyag teljes elégetésének reakcióhője; exoterm, ezért negatív előjelű, mértékegysége kJ/mol." },
    { term: "megújuló energiaforrás", def: "Emberi időskálán folyamatosan újratermelődő forrás: nap, szél, víz, geotermikus hő, biomassza." },
    { term: "akkumulátor", def: "Visszafordítható galvánelem: kisüléskor galvánelemként, töltéskor elektrolízisként működik." },
    { term: "üzemanyagcella", def: "Folyamatosan betáplált üzemanyag kémiai energiáját közvetlenül villamos energiává alakító elektrokémiai eszköz." },
    { term: "hidrogén mint energiahordozó", def: "Égésekor csak vizet adó, nagy fűtőértékű, de kis sűrűségű és robbanásveszélyes energiahordozó." },
    { term: "üvegházhatás", def: "A légkörben lévő gázok a Föld infravörös sugárzását elnyelik és visszasugározzák, melegen tartva a felszínt." },
    { term: "savas eső", def: "SO₂ és NOₓ hatására kialakuló, 5,6 alatti pH-jú csapadék, amely H₂SO₄-at és HNO₃-at tartalmaz." },
    { term: "légszennyezés", def: "Idegen anyagok (CO, NOₓ, SO₂, korom, por, ózon) jelenléte a levegőben káros mennyiségben." },
    { term: "hatékonyság (η)", def: "A hasznosított és a bevett energia aránya, mindig legfeljebb 1 (100%)." },
    { term: "kalorimetria", def: "A hőmennyiség mérése a hőmérséklet-változásból: Q = m·c·ΔT." }
  ],
  flashcards: [
    { id: "en-01", q: "Melyek a fosszilis tüzelőanyagok?", a: "Kőszén, kőolaj, földgáz — nem megújulók." },
    { id: "en-02", q: "Mi keletkezik tökéletes égéskor?", a: "CO₂ és H₂O; a kénből SO₂, a nitrogénből NOₓ." },
    { id: "en-03", q: "Mi a CO és mi a korom?", a: "A CO színtelen, mérgező gáz (2C + O₂ → 2CO); a korom elemi szén." },
    { id: "en-04", q: "Mennyi O₂ kell 1 mol CH₄ elégetéséhez?", a: "2 mol; levegőben ez kb. 9,52 mol levegő (21% O₂)." },
    { id: "en-05", q: "Mi a fűtőérték képlete az égéshőből?", a: "H = |ΔH|/M, kJ/g vagy MJ/kg." },
    { id: "en-06", q: "Mennyi 1 kJ/g MJ/kg-ban?", a: "1 MJ/kg." },
    { id: "en-07", q: "Melyik megújuló forrás használ föld alatti hőt?", a: "A geotermikus energia." },
    { id: "en-08", q: "Mi a hátránya a nap- és szélenergiának?", a: "Időjárás- és napszakfüggő, ezért tárolásra van szükség." },
    { id: "en-09", q: "Mi biomassza?", a: "Fa, növénymaradvány, biogáz, bioetanol — rövid szénkörforgás, tárolható." },
    { id: "en-10", q: "Mi az akkumulátor?", a: "Visszafordítható galvánelem: kisüléskor galvánelem, töltéskor elektrolízis." },
    { id: "en-11", q: "Mekkora az ólom-sav cella feszültsége?", a: "Körülbelül 2 V." },
    { id: "en-12", q: "Miért tiszta energiahordozó a hidrogén?", a: "Égésekor csak víz keletkezik: 2H₂ + O₂ → 2H₂O." },
    { id: "en-13", q: "Mi a hidrogén tárolásának fő nehézsége?", a: "Nagyon kis sűrűsége van; 700 bar nyomás, cseppfolyósítás vagy fémhidrid kell." },
    { id: "en-14", q: "Mi az üzemanyagcella összesen reakciója?", a: "2H₂ + O₂ → 2H₂O; E° ≈ 1,23 V." },
    { id: "en-15", q: "Melyik gáz okozza elsősorban a savas esőt?", a: "Az SO₂ (H₂SO₃, H₂SO₄) és a NO₂ (HNO₃)." },
    { id: "en-16", q: "Mi a természetes eső pH-ja és miért?", a: "Kb. 5,6, mert a CO₂ gyenge szénsavat képez." },
    { id: "en-17", q: "Melyik rétegben véd az ózon a UV ellen?", a: "A sztratoszférában (ózonréteg); a talajközeli ózon szennyező." },
    { id: "en-18", q: "Mi a hatékonyság képlete?", a: "η = Q<sub>hasznos</sub>/Q<sub>bevett</sub> · 100%, legfeljebb 100%." },
    { id: "en-19", q: "Mi a kalorimetria alapképlete?", a: "Q = m·c·ΔT, ahol c(víz) ≈ 4,18 J/(g·°C)." },
    { id: "en-20", q: "Hogyan számolunk égéshőt Hess-tétellel?", a: "ΔH° = ΣΔH<sub>f</sub>°(termékek) − ΣΔH<sub>f</sub>°(reagensek)." }
  ],
  experiments: [
    {
      id: "en-exp1",
      title: "Korom keletkezése a gyertyaláng felett",
      goal: "A tökéletlen égés kimutatása korom lerakódásával és a levegőhozzáférés szerepének megfigyelése.",
      tools: "Gyertya, gyufa, hideg porceláncsésze vagy fémkanál, víz, szappan, fogó, égésbiztos alátét.",
      steps: [
        "Az alátéten meggyújtjuk a gyertyát, és hagyjuk rövid ideig égni.",
        "Fogóval hideg porceláncsészét tartunk a láng fölé, de nem érünk hozzá a lánghoz.",
        "Figyeljük a csésze alján megjelenő fekete réteget.",
        "Megváltoztatjuk a távolságot, majd a lerakódott koromot vízzel, illetve szappanos vízzel próbáljuk eltávolítani."
      ],
      observation: "A hideg felületen fekete, porózus korom jelenik meg. Közelebb tartva több korom rakódik le; a korom vízzel nehezen, szappannal könnyebben eltávolítható.",
      explanation: "A lángban a szénhidrogének hő hatására szénre és hidrogénre bomlanak le, ha a keveredési viszonyok nem elégenek az oxidációhoz. A korom elemi szén (C), miközben a nem teljesen oxidálódó szén CO-t is adhat. A CO keletkezését itt nem mérjük — az csak elméleti lehetőség, belégzése mérgező.",
      equation: "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O (tökéletes); 2C + O₂ → 2CO; C (korom) lerakódása",
      variables: "Független: a láng és a felület távolsága (levegőhozzáférés); függő: a lerakódott korom mennyisége.",
      control: "Ugyanaz a gyertya, ugyanakkora égési idő, távolabbi felület.",
      level: "otthon",
      reqLink: "3.10 Energiagazdálkodás – tökéletes és tökéletlen égés, korom és CO",
      safety: "Felnőtt felügyelete ajánlott: nyílt láng, égési sérülés és tűzveszély. Csak égésbiztos alátéten, szellőztetett helyiségben, gyúlékony anyagok közelében ne. A kísérlet során keletkező CO miatt ne tartsd a lángot hosszan zárt térben.",
      video: { search: "korom keletkezése gyertya láng felett kísérlet" }
    },
    {
      id: "en-exp2",
      title: "Égéshő mérése kaloriméterben",
      goal: "Egy kis mennyiségű tüzelőanyag égéshőjének becslése a víz hőmérséklet-emelkedéséből.",
      tools: "Kaloriméter (vagy szigetelt pohár), hőmérő, etanol, égetőkanál, mérleg, keverő, védőszemüveg, elszívó.",
      steps: [
        "Mérjük be a kaloriméterbe a vizet, jegyezzük fel tömegét és kezdeti hőmérsékletét.",
        "Mérjünk ki egy kis mennyiségű etanolt, és gyújtsuk meg az égetőkanalban.",
        "Azonnal helyezzük a kaloriméter alá, és folyamatosan keverve figyeljük a hőmérsékletet.",
        "A maximális hőmérsékletből számoljuk Q = (m·c + Ckal)·ΔT értéket, majd ΔH ≈ −Q/n értéket."
      ],
      observation: "A víz hőmérséklete megemelkedik, majd lassan csökkenni kezd; a számolt égéshő abszolút értéke kisebb a táblázati adatnál.",
      explanation: "Az égés exoterm, a hő egy része a vízbe és a kaloriméterbe kerül, más része a környezetbe veszik el. A hőveszteség és a nem teljes égés miatt a kísérleti érték alsó becslés.",
      equation: "Q = (m(víz)·c + Ckal)·ΔT; ΔH = −Q/n(tüzelőanyag)",
      variables: "Független: a tüzelőanyag típusa és tömege; függő: a hőmérséklet-emelkedés.",
      control: "Ugyanakkora vízmennyiség és kezdeti hőmérséklet minden mérésnél.",
      level: "labor",
      reqLink: "3.10 Energiagazdálkodás – energetikai számítások, égéshő",
      safety: "Nyílt láng és forró égetőkanál: védőszemüveg, elszívó, tűzoltó készülék, égésbiztos alátét. Az etanol göze gyúlékony — otthon nem végezhető, csak tanár felügyeletével.",
      video: { search: "égéshő mérése kaloriméterben etanol kísérlet" }
    },
    {
      id: "en-exp3",
      title: "Hidrogén–oxigén üzemanyagcella bemutatója",
      goal: "Annak szemléltetése, hogy a hidrogén és az oxigén elektrokémiai úton, láng nélkül ad villamos energiát.",
      tools: "PEM üzemanyagcella-modell, hidrogén- és oxigénpalack reduktorral, víz, multiméter, LED, védőpajzs, szellőztetett labor.",
      steps: [
        "A tanár ellenőrzi a gázcsatlakozásokat és a reduktorokat, majd kis áramlással indítja a cellát.",
        "A hidrogént az anódra, az oxigént a katódra vezeti.",
        "Multiméterrel méri a feszültséget, LED-del szemlélteti az áramot.",
        "A katódon megjelenő vízcseppet és a feszültség értékét jegyzi fel, majd a gázokat lezárja."
      ],
      observation: "A cella kb. 0,6–1,0 V feszültséget ad terhelés alatt; a LED világít, a katódon vízcseppek jelennek meg.",
      explanation: "Az anódon a hidrogén oxidálódik (H₂ → 2H⁺ + 2e⁻), a protonok a membránon átjutnak, a katódon az oxigén redukálódik (O₂ + 4H⁺ + 4e⁻ → 2H₂O). Az elektronok a külső áramkörben haladnak — ez villamos energia.",
      equation: "2H₂ + O₂ → 2H₂O; E° ≈ 1,23 V",
      variables: "Független: a gázellátás és a terhelés; függő: a mért feszültség és áram.",
      control: "Hidrogén nélkül (csak levegővel) a cella nem ad feszültséget.",
      level: "bemutato",
      reqLink: "3.10 Energiagazdálkodás – energiatárolás, tüzelőanyag-cella alkalmazása (emelt)",
      safety: "BEMUTATÓ – OTTHON SEMMIKÉPPEN NEM VÉGEZHETŐ! A hidrogén–oxigén elegy rendkívül robbanásveszélyes, a gázok nyomás alatt vannak. Csak tanár, védőpajzs, kis gázmennyiség, szellőzés és szivárgás-ellenőrzés mellett; nyílt láng a közelben tilos.",
      video: { search: "hidrogén üzemanyagcella bemutató PEM cella iskola" }
    }
  ],
  practice: [
    {
      id: "en-p1", type: "mcq",
      q: "Melyik a tökéletes égés terméke szénhidrogén esetén?",
      options: ["CO és H₂O", "CO₂ és H₂O", "korom és H₂", "SO₂ és H₂O"],
      correct: 1,
      explain: "Elegendő oxigén esetén a szén CO₂-vé, a hidrogén H₂O-vá ég. A CO és a korom a tökéletlen égés jele.",
      retry: "Gondolj a metán égésére: CH₄ + 2O₂ → ?"
    },
    {
      id: "en-p2", type: "mcq",
      q: "Melyik energiaforrás használja a Föld belsejéből származó hőt?",
      options: ["Napenergia", "Szélenergia", "Geotermikus energia", "Biomassza"],
      correct: 2,
      explain: "A geotermikus energia a föld alatti hőt hasznosítja, ezért független az időjárástól, de erősen helyfüggő.",
      retry: "Keresd a leírásban a „fúrólyuk” vagy „föld alatti hő” kifejezést."
    },
    {
      id: "en-p3", type: "mcq",
      q: "Melyik párosítás helyes?",
      options: ["CO₂ – savas eső fő oka", "SO₂ – üvegházhatás fő oka", "NO₂ – savas eső egyik oka", "H₂O – légszennyező"],
      correct: 2,
      explain: "A NO₂ vízzel HNO₃-at és HNO₂-t ad → savas eső. A CO₂ a természetes eső gyenge savasságát adja; az SO₂ szintén savas esőt okoz, nem elsősorban üvegházhatást.",
      retry: "Melyik gázból lesz salétromsav a csapadékban?"
    },
    {
      id: "en-p4", type: "mcq",
      q: "Miben különbözik az üzemanyagcella a hagyományos égéstől?",
      options: ["Lánggal ég, de CO₂ nélkül", "Közvetlenül villamos energiát ad elektrokémiai úton", "Csak szilárd tüzelőanyagot használ", "Hőerőgépen keresztül működik"],
      correct: 1,
      explain: "Az üzemanyagcella redoxireakcióval, láng és hőátalakulás nélkül állít elő villamos energiát; ezért hatékonysága meghaladhatja a hőerőgépekét.",
      retry: "Gondolj a hidrogén cella félreakcióira: H₂ → 2H⁺ + 2e⁻."
    },
    {
      id: "en-p5", type: "numeric",
      q: "Egy 0,40 g-os tüzelőanyagminta elégetésekor 10,8 kJ hő jut a vízbe. A hőveszteség 10%. Mennyi a fűtőérték MJ/kg-ban?",
      answer: 30, unit: "MJ/kg", tolerance: 0.3,
      steps: [
        "Adatok: m = 0,40 g = 4,0·10⁻⁴ kg; Qhasznos = 10,8 kJ; veszteség = 10% → η = 0,90.",
        "Összefüggés: Qbevett = Qhasznos/η; H = Qbevett/m.",
        "Rendezés: először a teljes hő, majd a kg-ra eső hő.",
        "Behelyettesítés: Qbevett = 10,8/0,90 = 12,0 kJ; H = 12,0/4,0·10⁻⁴ = 30 000 kJ/kg.",
        "Mértékegység: kJ/kg → MJ/kg (1000 kJ = 1 MJ).",
        "Kerekítés: 30 000 kJ/kg = 30 MJ/kg.",
        "Értelmezés: 1 kg tüzelőanyag teljes elégetésekor kb. 30 MJ hő áll rendelkezésre."
      ],
      explain: "A veszteséget osztani kell: 10,8/0,9 = 12,0 kJ; 12,0 kJ / 0,00040 kg = 30 MJ/kg.",
      retry: "A 10,8 kJ a hasznos hő. A bevett hőhöz oszd el 0,90-zal, és kg-ra átváltva számolj."
    },
    {
      id: "en-p6", type: "numeric",
      q: "5,0 kg propán fűtőértéke 50,5 MJ/kg; a kazán hatékonysága 85%. Mennyi hasznos hőt kapunk?",
      answer: 214.6, unit: "MJ", tolerance: 0.6,
      steps: [
        "Adatok: m = 5,0 kg; H = 50,5 MJ/kg; η = 0,85.",
        "Összefüggés: Qbevett = m·H; Qhasznos = η·Qbevett.",
        "Rendezés: tömegből és fűtőértékből a bevett hő, abból a hasznos hő.",
        "Behelyettesítés: Qbevett = 5,0 · 50,5 = 252,5 MJ; Qhasznos = 252,5 · 0,85 = 214,625 MJ.",
        "Mértékegység: kg · MJ/kg = MJ.",
        "Kerekítés: 214,6 MJ (a megadott adatok két értékes jegye miatt).",
        "Értelmezés: kb. 38 MJ hő a környezetbe távozik; ez nem hiba, hanem a hatékonyság korlátja."
      ],
      explain: "252,5 MJ bevett hő 85%-a ≈ 214,6 MJ hasznos hő.",
      retry: "Először szorozd össze a tömeget a fűtőértékkel, csak utána alkalmazd a hatékonyságot."
    },
    {
      id: "en-p7", type: "numeric",
      q: "Mennyi a metán égéshője kJ/mol-ban, ha ΔHf°(CH₄)=−75, ΔHf°(CO₂)=−394, ΔHf°(H₂O,l)=−286, ΔHf°(O₂)=0 kJ/mol?",
      answer: -891, unit: "kJ/mol", tolerance: 2,
      steps: [
        "Adatok: CH₄ + 2O₂ → CO₂ + 2H₂O(l); a megadott képződéshők kJ/mol-ban.",
        "Összefüggés: ΔH° = ΣΔHf°(termékek) − ΣΔHf°(reagensek).",
        "Rendezés: termékek (1 CO₂ + 2 H₂O); reagensek (1 CH₄ + 2 O₂).",
        "Behelyettesítés: termékek = −394 + 2·(−286) = −966; reagensek = −75 + 2·0 = −75.",
        "Mértékegység: kJ/mol.",
        "Kerekítés: ΔH° = −966 − (−75) = −891 kJ/mol.",
        "Értelmezés: a negatív érték exoterm égést jelez; fűtőértéke 891/16 ≈ 55,7 MJ/kg."
      ],
      explain: "A Hess-tétellel számolt égéshő −891 kJ/mol, összhangban a metán magas fűtőértékével.",
      retry: "Ne felejtsd el a 2 H₂O együtthatót, és a reagensek összegét vond ki a termékek összegéből."
    },
    {
      id: "en-p8", type: "numeric",
      q: "Egy háztartás évi 3000 kWh-t fogyaszt. A megadott adat szerint 1 m² napelem évi 150 kWh-t termel. Hány m² kell a fogyasztás 80%-ának?",
      answer: 16, unit: "m²", tolerance: 0.5,
      steps: [
        "Adatok: 3000 kWh/év; 150 kWh/(m²·év); fedés = 0,80.",
        "Összefüggés: A = (fogyasztás · fedés)/specifikus hozam.",
        "Rendezés: először a fedezendő energia, majd a terület.",
        "Behelyettesítés: 3000 · 0,80 = 2400 kWh; A = 2400/150 = 16 m².",
        "Mértékegység: kWh/(kWh/m²) = m².",
        "Kerekítés: 16 m² (a megadott adatok pontossága szerint).",
        "Értelmezés: a fennmaradó 600 kWh-t hálózatról vagy tárolóból kell biztosítani; a 150 kWh/(m²·év) a feladat adata."
      ],
      explain: "2400 kWh / 150 kWh/m² = 16 m² napelem.",
      retry: "Először számold ki a 3000 kWh 80%-át, majd oszd el az 1 m²-re jutó éves termeléssel."
    },
    {
      id: "en-p9", type: "numeric",
      q: "Hány kg CO₂ keletkezik 1,00 kg tiszta szén tökéletes égésekor? M(C)=12 g/mol, M(CO₂)=44 g/mol.",
      answer: 3.67, unit: "kg", tolerance: 0.05,
      steps: [
        "Adatok: m(C) = 1,00 kg = 1000 g; M(C) = 12 g/mol; M(CO₂) = 44 g/mol.",
        "Összefüggés: C + O₂ → CO₂, tehát n(CO₂) = n(C).",
        "Rendezés: tömeg → mól → mól → tömeg.",
        "Behelyettesítés: n(C) = 1000/12 ≈ 83,33 mol; m(CO₂) = 83,33 · 44 ≈ 3666,7 g.",
        "Mértékegység: g → kg.",
        "Kerekítés: 3,67 kg.",
        "Értelmezés: a CO₂ tömege nagyobb, mert az égés során oxigén épül be a szénbe — ezért számít az égés CO₂-mérlege."
      ],
      explain: "44/12 ≈ 3,67, tehát 1 kg szénből 3,67 kg CO₂ lesz.",
      retry: "A szén és a CO₂ mólaránya 1:1; a moláris tömegek aránya 44/12."
    },
    {
      id: "en-p10", type: "text",
      q: "Egy tanuló gyertyát éget, és hideg porcelántálkát tart a láng fölé. A tálka alján fekete réteg jelenik meg. Magyarázd meg a jelenséget, írd fel a megfelelő egyenleteket, és mondd meg, milyen más anyag keletkezhet még, és miért veszélyes!",
      answer: "A hideg felület lehűti a lángot, és a szénhidrogén hőbomlása révén elemi szén (korom) válik ki, ami a tálkára lerakódik. Teljes égés esetén a viasz CO₂-t és vizet adna (pl. C₂₅H₅₂ + 38O₂ → 25CO₂ + 26H₂O). Kevés oxigén vagy lehűlés mellett részleges oxidáció történik: 2C + O₂ → 2CO, illetve C + CO₂ ⇌ 2CO. A szén-monoxid (CO) színtelen, szagtalan, mérgező gáz: a hemoglobinhoz sokkal erősebben köt, mint az oxigén, ezért zárt térben életveszélyes. Emiatt kell a kísérletet szellőztetett térben, rövid ideig végezni.",
      keywords: ["korom", "elemi szén", "tökéletlen égés", "2C + O₂ → 2CO", "CO mérgező", "hemoglobin"],
      accept: ["szén-monoxid", "CO", "lehűlés", "részleges oxidáció"],
      explain: "A kísérlet a tökéletlen égés jeleit mutatja: korom (C) és potenciálisan CO. A CO élettani hatása a legfontosabb biztonsági szempont.",
      retry: "Gondolj arra, mi történik a szénhidrogénnel, ha nem jut elég oxigén: korom (C) és CO."
    },
    {
      id: "en-p11", type: "text",
      q: "Egy leírás szerint egy erőműben mély fúrásokból meleg vizet hoznak a felszínre, amely turbinát hajt, majd a lehűlt vizet visszanyomják a rétegbe. Melyik energiaforrásról van szó? Sorolj két előnyt és két hátrányt!",
      answer: "Geotermikus energiáról van szó. Előnyei: a föld alatti hő folyamatos, nem függ az időjárástól és a napszaktól; kis területet igényel, és a villamos energia mellett közvetlen hőszolgáltatásra is alkalmas. Hátrányai: csak olyan területen gazdaságos, ahol a hő elég közel van a felszínhez; a meleg víz gyakran ásványokat és H₂S-t tartalmaz, ami korróziót és környezeti kockázatot okozhat; egyes (főleg mesterségesen gerjesztett) eljárásoknál földrengésszerű hatások is előfordulhatnak.",
      keywords: ["geotermikus", "folyamatos", "időjárástól független", "helyfüggő", "ásványok", "H₂S"],
      accept: ["földhő", "geotermikus erőmű", "kis területigény", "korrózió"],
      explain: "A jellemző kifejezések (mély fúrás, meleg víz, visszanyomás) egyértelműen a geotermikus energiát jelzik. A hátrányok a hivatalos követelményben szereplő „előnyök és hátrányok” pont alá tartoznak.",
      retry: "Keresd a jellemző kifejezést: nem szél, nem nap, hanem a föld alatti hő."
    },
    {
      id: "en-p12", type: "text",
      q: "Összetett feladat: egy erőmű óránként 1000 kg szenet éget el (C + O₂ → CO₂). A szén 2,0 tömeg%- ként tartalmaz, amely SO₂-vé ég. A fűtőérték 30 MJ/kg, a hatékonyság 85%. (a) Mennyi CO₂ keletkezik óránként? (b) Mennyi SO₂? (c) Mennyi hasznos energia nyerhető? (d) Milyen környezeti hatások várhatók, és milyen megújuló alternatívát javasolsz?",
      qHtml: "<table class='mini-table'><tr><th>Adat</th><th>Érték</th></tr><tr><td>szén</td><td>1000 kg/óra</td></tr><tr><td>kéntartalom</td><td>2,0 tömeg%</td></tr><tr><td>fűtőérték</td><td>30 MJ/kg</td></tr><tr><td>hatékonyság</td><td>85%</td></tr><tr><td>M(C), M(CO₂), M(S), M(SO₂)</td><td>12, 44, 32, 64 g/mol</td></tr></table>",
      answer: "(a) n(C) = 1 000 000/12 ≈ 83 333 mol; n(CO₂) = 83 333 mol; m(CO₂) ≈ 83 333 · 44 = 3 666 667 g ≈ 3667 kg/óra (kb. 3,67 t). (b) m(S) = 1000 kg · 0,020 = 20 kg = 20 000 g; n(S) = 20 000/32 = 625 mol; S + O₂ → SO₂, tehát m(SO₂) = 625 · 64 = 40 000 g = 40 kg/óra. (c) Qbevett = 1000 · 30 = 30 000 MJ/óra; Qhasznos = 0,85 · 30 000 = 25 500 MJ/óra. (d) A CO₂ fokozza az üvegházhatást; az SO₂ a levegőben H₂SO₃, majd H₂SO₄ formájában savas esőt okoz, és károsítja a mészkőt, növényeket, vizes élővilágot; a korom és a por légszennyezést okozhat. Védekezés: kéntelenítés (pl. CaO + SO₂ → CaSO₃), NOₓ-csökkentés, illetve megújuló források (szél-, nap- vagy geotermikus energia, biomassza) alkalmazása a szén helyettesítésére.",
      keywords: ["3667 kg CO₂", "40 kg SO₂", "25 500 MJ", "üvegházhatás", "savas eső", "kéntelenítés", "megújuló"],
      accept: ["3,67 t CO₂", "25,5 GJ", "CaO + SO₂", "szélenergia", "napenergia"],
      explain: "A feladat összekapcsolja a sztöchiometriát, a hozam/hatékonyság számítását és a környezeti hatások értelmezését — ez a 3.10 emelt szintű összetett feladattípusa.",
      retry: "Lépésenként: (a) szén mól → CO₂ mól → tömeg; (b) kéntömeg → S mól → SO₂ tömeg; (c) tömeg · fűtőérték · hatékonyság; (d) CO₂ → üvegház, SO₂ → savas eső."
    }
  ],
  pretest: [
    {
      id: "en-d1", type: "mcq",
      q: "Mi keletkezik a szén tökéletlen égésekor?",
      options: ["Csak CO₂", "CO és/vagy korom", "H₂ és O₂", "CH₄"],
      correct: 1,
      explain: "Kevés oxigén esetén 2C + O₂ → 2CO, illetve elemi szén (korom) is kiválhat.",
      retry: "A tökéletlen égés jele a CO és a korom."
    },
    {
      id: "en-d2", type: "mcq",
      q: "Melyik megújuló energiaforrás a legkevésbé időjárásfüggő?",
      options: ["Nap", "Szél", "Geotermikus", "Folyóvíz (aszályos időszakban)"],
      correct: 2,
      explain: "A geotermikus hő a Föld belsejéből származik, ezért évszaktól és időjárástól függetlenül rendelkezésre áll.",
      retry: "Melyik forrás nem függ a napsütéstől, széltől vagy csapadéktól?"
    },
    {
      id: "en-d3", type: "mcq",
      q: "Mi a fűtőérték mértékegysége a feladatokban?",
      options: ["kJ/mol", "MJ/kg", "Pa", "mol/dm³"],
      correct: 1,
      explain: "A fűtőértéket tömegre vetítjük: kJ/g vagy MJ/kg. Az égéshő mértékegysége ezzel szemben kJ/mol.",
      retry: "Melyik mennyiség tartalmaz „/kg”-t?"
    },
    {
      id: "en-d4", type: "mcq",
      q: "Melyik gáz okozza elsősorban a savas esőt?",
      options: ["CO₂", "H₂", "SO₂", "O₂"],
      correct: 2,
      explain: "Az SO₂ vízzel H₂SO₃-at ad, majd SO₃-on keresztül H₂SO₄ keletkezik; a CO₂ csak a természetes, gyenge savasságot okozza.",
      retry: "Keresd a kéntartalmú égési terméket."
    },
    {
      id: "en-d5", type: "mcq",
      q: "Mi jellemzi az üzemanyagcellát?",
      options: ["Lánggal ég", "Hőerőgépként működik", "Közvetlenül villamos energiát állít elő redoxival", "Csak szilárd szént használ"],
      correct: 2,
      explain: "Az üzemanyagcella elektrokémiai úton, láng nélkül alakítja a kémiai energiát villamos energiává.",
      retry: "Hasonlítsd össze a galvánelemmel: hol keletkeznek az elektronok?"
    }
  ],
  recall: [
    { id: "en-r1", lessonId: "energia-l1", q: "Mi a különbség a CO₂ és a CO között?", a: "A CO₂ teljes égés terméke, nem mérgező; a CO tökéletlen égés terméke, mérgező.", accept: ["CO mérgező, CO2 nem", "CO2 teljes égés, CO hiányos égés"] },
    { id: "en-r2", lessonId: "energia-l1", q: "Hány mol O₂ kell 1 mol metán elégetéséhez?", a: "2 mol O₂.", accept: ["2 mol", "2"] },
    { id: "en-r3", lessonId: "energia-l2", q: "Melyik megújuló forrás használ föld alatti hőt?", a: "A geotermikus energia.", accept: ["geotermikus", "földhő"] },
    { id: "en-r4", lessonId: "energia-l3", q: "Mi az akkumulátor?", a: "Visszafordítható galvánelem: kisüléskor galvánelem, töltéskor elektrolízis.", accept: ["tölthető galvánelem", "visszafordítható galvánelem"] },
    { id: "en-r5", lessonId: "energia-l3", q: "Mi az üzemanyagcella összesen reakciója?", a: "2H₂ + O₂ → 2H₂O.", accept: ["2H2 + O2 → 2H2O", "H2 + 1/2 O2 → H2O", "hidrogén + oxigén → víz"] },
    { id: "en-r6", lessonId: "energia-l4", q: "Mi okozza a savas esőt?", a: "Az SO₂ és a NOₓ (H₂SO₄, illetve HNO₃ keletkezik).", accept: ["SO2 és NOx", "kén-dioxid és nitrogén-oxidok"] },
    { id: "en-r7", lessonId: "energia-l5", q: "Mi a fűtőérték és az égéshő kapcsolata?", a: "H = |ΔH|/M; a fűtőérték pozitív, az égéshő negatív.", accept: ["abszolút érték / moláris tömeg", "H = ΔH/M abszolút értékben"] },
    { id: "en-r8", lessonId: "energia-l5", q: "Mi a hatékonyság képlete?", a: "η = Qhasznos/Qbevett · 100% (legfeljebb 100%).", accept: ["η = hasznos/bevett", "Qhasznos/Qbevett"] }
  ]
};
