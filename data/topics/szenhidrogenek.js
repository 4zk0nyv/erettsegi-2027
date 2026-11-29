/* Források: helyi forrás (2.0: nem mellékelt) (3.2), helyi forrás (2.0: nem mellékelt),
   25_Szenhidrogenek_SZTE_Kiss Tivadar.pdf, 22_Reakciótípusok_BME_Hornyánszky Gabor.pdf,
   23_Reakcio típusok szerves redoxi reakciok_SZTE_Lorinczi Balint.pdf,
   Szerves 59-69.pdf, 56.fejezet-Szenhidrtok.pdf.
   Izoméria és nevezéktan alapjai: #/tananyag/szerves-alapok; kötések: #/tananyag/kemiai-kotesek */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["szenhidrogenek"] = {
  intro: "A szénhidrogének a szerves kémia ábécéje: csak szenet és hidrogént tartalmaznak, mégis a telített alkánoktól a kőolajig, a gázoktól a műanyagokig minden fontos alapanyag itt kezdődik. A vizsga kedvenc kérdései innen jönnek: izomerszámlálás, brómos víz, Markovnyikov-szabály, benzol szubsztitúció. Az alapfogalmakat (izoméria, funkciós csoport, reakciótípus) a <a href=\"#/tananyag/szerves-alapok\">szerves vegyületek alapjai</a> című témában tesszük meg – ha azok nem világosak, először ott érdemes kezdeni.",
  meta: {
    level: "emelt",
    estimatedMinutes: 125,
    objectives: [
      "Megkülönböztetni az alkánok, alkének, alkinek és aromások szerkezetét és reakcióit.",
      "Számolni a telített és telítetlen szénhidrogének izomerjeit, beleértve a geometriai izomereket.",
      "Alkalmazni a Markovnyikov-szabályt addíciós reakciókra.",
      "Magyarázni a benzol szerkezetét és a szubsztitúció preferenciáját.",
      "Értelmezni a kőolaj finomítását, a krakkolást és a mechanizmusok alapjait."
    ],
    prerequisites: [
      { id: "szerves-alapok", title: "A szerves vegyületek alapjai", why: "Az izoméria fajtái, a funkciós csoportok és a reakciótípusok nélkül a szénhidrogének reakciói nem érthetők." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A σ-/π-kötés, a delokalizáció és a másodrendű erők magyarázzák a forráspontot és a reakciókészséget." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "Az égési egyenletek és a gáztérfogat-számítások alapja." }
    ],
    overview: [
      "A homológ sorok (CₙH₂ₙ₊₂, CₙH₂ₙ, CₙH₂ₙ₋₂) megadják a vegyületcsoportok összegképletét.",
      "A telítettség növekedésével nő a reakciókészség: az alkán szubsztituál, az alkén és alkin addícionál.",
      "A gyökös mechanizmus fénnyel indul, az ionos addíciót a karbocation stabilitása irányítja.",
      "A benzol delokalizált elektronjai miatt szubsztituál, nem addícionál.",
      "A kőolaj és a földgáz a gyakorlatban keverékek, amelyeket frakcionált desztillációval és krakkolással hasznosítunk."
    ],
    route: [
      "1. Alkánok és cikloalkánok: szerkezet, izoméria, tulajdonságok",
      "2. Alkánok reakciói: égés, gyökös halogénezés, krakkolás, kőolaj",
      "3. Alkének: addíció, Markovnyikov-szabály, polimerizáció",
      "4. Diének és természetes poliének",
      "5. Alkinok: az etin (acetilén)",
      "6. Aromás szénhidrogének: benzol, toluol, sztirol, naftalin"
    ],
    sources: [
      { label: "Hivatalos követelmény – 3.2 Szénhidrogének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Minden lecke és a hozzá tartozó gondolkodási műveletek." },
      { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Képletek, mechanizmusok, reakcióegyenletek." },
      { label: "Kiss Tivadar: Szénhidrogének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Csoportosítás, homológ sorok, égés, Markovnyikov-szabály, kőolaj frakciók." },
      { label: "Hornyánszky Gábor: Reakciótípusok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gyökös szubsztitúció, elektrofil addíció, aromás szubsztitúció." },
      { label: "Lőrinczi Bálint: Szerves redoxi reakciók", path: "helyi forrás (2.0: nem mellékelt)", covers: "Égés, kormozó láng, szintézisgáz, acetilén savi sajátossága." },
      { label: "56.fejezet – Szénhidrogének (LenartChem)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szóbeli összefoglalás és példák." },
      { label: "Szóbeli tételek – Szerves 59–69", path: "helyi forrás (2.0: nem mellékelt)", covers: "Definíciók és tételhez tartozó magyarázatok." }
    ]
  },
  sections: [
    {
      id: "szenhidrogenek-l1",
      title: "Alkánok és cikloalkánok: szerkezet, izoméria, tulajdonságok",
      minutes: 18,
      objectives: [
        "Felírni az alkánok és cikloalkánok általános összegképletét.",
        "Elnevezni az egyszerűbb elágazó és gyűrűs alkánokat.",
        "Számolni a C₅H₁₂ és C₆H₁₄ konstitúciós izomerjeit.",
        "Indokolni a forráspont változását a homológ sorban."
      ],
      prerequisites: ["#/tananyag/szerves-alapok", "#/tananyag/kemiai-kotesek"],
      html: `
        <p>Az <b>alkánok</b> (paraffinok) telített, nyílt láncú szénhidrogének: minden szénatomjuk sp³ hibridizációjú, tetraéderesen rendeződik, csak σ-kötéseik vannak. Általános összegképletük <b>C<sub>n</sub>H<sub>2n+2</sub></b>. A <b>cikloalkánok</b> (cikloparaffinok) telített gyűrűs vegyületek, összegképletük <b>C<sub>n</sub>H<sub>2n</sub></b> (egy gyűrű esetén). A gyűrű zárása két hidrogén „elvesztését” jelenti a nyílt lánchoz képest.</p>
        <p>Az első nyolc normális láncú alkán: <b>metán, etán, propán, bután, pentán, hexán, heptán, oktán</b>. <span class="badge badge-brand">EMELT</span> Emelt szinten az első húsz neve is kellhet: nonán, dekán, undecán, dodekán, tridekán, tetradekán, pentadekán, hexadekán, heptadekán, oktadekán, nonadekán, eikozán. A belőlük levezetett alkilcsoportok: metil-, etil-, propil-, izopropil-, butil-.</p>
        <h4>A szénatom rendűsége</h4>
        <p>A rendűséget a közvetlenül kapcsolódó <b>szénatomok száma</b> adja meg: primer (1), szekunder (2), tercier (3), kvaterner (4). Ez nem ugyanaz, mint a hidrogének száma! A 2-metilpropán központi széne tercier, habár csak egy hidrogént hordoz.</p>
        <h4>Kidolgozott példa – izomerszámlálás</h4>
        <div class="step-list">
          <div>1. <b>Adatok:</b> C₅H₁₂, tehát telített nyílt láncú alkán kell (CₙH₂ₙ₊₂, n = 5). Az izomeriáról és a nevezéktanról lásd a <a href="#/tananyag/szerves-alapok">szerves alapok</a> témát.</div>
          <div>2. <b>Vázak:</b> 5 szén atomszám esetén három váz lehetséges: egyenes lánc (pentán), 4 szénes lánc + 1 metil (2-metilbután; a 3-metilbután ugyanaz), 3 szénes lánc + 2 metil (2,2-dimetilpropán).</div>
          <div>3. <b>Ellenőrzés:</b> mindhárom összegképlete C₅H₁₂; a 2-metilbután 2-es és 3-as széne nem ekvivalens, ezért a metilcsoport csak a C2-re kerülhet új vegyületként (a C3-as számozás ugyanazt jelenti).</div>
          <div>4. <b>Eredmény:</b> <b>3 izomer</b>. Ugyanígy C₆H₁₄-nek <b>5</b> izomerje van: hexán, 2-metilpentán, 3-metilpentán, 2,2-dimetilbután, 2,3-dimetilbután.</div>
        </div>
        <p>A cikloalkánoknál a gyűrű mérete és az oldalláncok helye ad izomériát: a C₅H₁₀ lehet ciklopentán, metilciklobután, etilciklopropán vagy 1,1-/1,2-dimetilciklopropán.</p>
        <h4>Fizikai tulajdonságok – szerkezetből következtetve</h4>
        <p>A molekulák <b>apolárisak</b> (a C−H kötés gyakorlatilag apoláris), ezért molekularácsban csak <b>diszperziós kölcsönhatás</b> hat. A homológ sorban a moláris tömeggel és az elektronok számával nő a forráspont: metán −162 °C, etán −89 °C, bután −0,5 °C, hexán 69 °C. Az <b>elágazás csökkenti a forráspontot</b>, mert kisebb a molekula érintkezési felülete: a pentán 36 °C, a 2-metilbután 28 °C, a 2,2-dimetilpropán 9,5 °C. A cikloalkánok <b>magasabb</b> forráspontúak a megfelelő alkánoknál (ciklohexán 81 °C vs. hexán 69 °C), mert a merev gyűrű nagyobb érintkezési felületet biztosít. Vízben nem oldódnak; a kis szénatomszámúak (C₁–C₄) gázok, a C₅–C₁₆ folyékonyak, a nagyobbak szilárdak.</p>
        <div class="callout"><b>Gyakori hiba:</b> azt hinni, hogy a „normális” és az „izopropil” csoport külön vegyületet jelent a számozásban. A 2-metilpropán és az izobután ugyanaz. A tetraéderes szerkezet miatt a szénlánc nem egyenes vonal, hanem „cikcakk” – ezt a <a href="#/tananyag/szerves-alapok">konformáció</a> témában tárgyaljuk.</div>
      `,
      commonMistakes: [{ mistake: "A rendűséget a hidrogének számából következtetik.", why: "A rendűség a szomszédos szénatomok számától függ, nem a H-k számától." }, { mistake: "A C₆H₁₄ izomerei közül kihagynak egyet (általában a 2,3-dimetilbutánt).", why: "A szisztematikus vázépítés minden 6, 5+1, 4+2 és 3+3 kombinációt figyelembe vesz." }],
      summary: ["Az alkánok CₙH₂ₙ₊₂, a cikloalkánok CₙH₂ₙ összegképletű telített vegyületek.", "A szén tetraéderes, ezért a lánc cikcakkos; a C−H kötések gyakorlatilag apolárisak.", "A forráspont a homológ sorban nő, az elágazással csökken; a cikloalkánoké magasabb.", "A C₅H₁₂-nek 3, a C₆H₁₄-nek 5 konstitúciós izomerje van."],
      selfCheck: ["Mi a cikloalkánok általános összegképlete?", "Miért forr alacsonyabban a 2-metilbután, mint a pentán?", "Melyik szénatom tercier a 2-metilpropánban?"],
      sources: [{ label: "Hivatalos követelmény – 3.2.1", path: "helyi forrás (2.0: nem mellékelt)", covers: "Alkánok, cikloalkánok, nevezéktan, izoméria, tulajdonságok." }, { label: "Kiss Tivadar – Szénhidrogének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Homológ sorok és fizikai tulajdonságok." }, { label: "56.fejezet – Szénhidrogének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Példák izomerszámlálásra." }]
    },
    {
      id: "szenhidrogenek-l2",
      title: "Alkánok reakciói: égés, gyökös halogénezés, krakkolás, kőolaj",
      minutes: 20,
      objectives: [
        "Felírni az alkánok tökéletes égésének egyenletét általános képlettel.",
        "Leírni a metán klórozásának gyökös láncmechanizmusát.",
        "Magyarázni a krakkolás és a kőolajfinomítás lényegét."
      ],
      prerequisites: ["szenhidrogenek-l1", "#/tananyag/szerves-alapok"],
      html: `
        <h4>Égés</h4>
        <p>Az alkánok éghetőek; a gáz halmazállapotúak levegővel <b>robbanóelegyet</b> alkotnak (a metán–levegő elegy a sújtólég bányákban). Teljes égéskor CO₂ és H₂O keletkezik:</p>
        <div class="formula-block">C<sub>n</sub>H<sub>2n+2</sub> + (3n + 1)/2 O₂ → n CO₂ + (n + 1) H₂O</div>
        <p>Példa butánra: C₄H₁₀ + 6,5 O₂ → 4 CO₂ + 5 H₂O (vagy 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O). Az oxigén mennyiségét a <a href="#/tananyag/egyenletekkel">sztöchiometria szabályai</a> szerint számoljuk; a telítetleneknél a kisebb H:C arány miatt a láng <b>kormozó</b> (lásd a 23. és 25. számú egyetemi anyagot).</p>
        <h4>Gyökös szubsztitúció – a metán klórozása</h4>
        <p>Az alkánok reakciókészsége kicsi: a szilárd C−H és C−C kötések miatt nem addícionálnak. <b>Fény vagy hő</b> hatására azonban halogénnel szubsztituálnak. A mechanizmus gyökös láncreakció:</p>
        <div class="step-list">
          <div>1. <b>Iniciáció:</b> Cl₂ → 2 Cl· (fény hatására homolízis).</div>
          <div>2. <b>Láncterjesztés:</b> Cl· + CH₄ → HCl + ·CH₃; majd ·CH₃ + Cl₂ → CH₃Cl + Cl·.</div>
          <div>3. <b>Lánczárás:</b> két gyök egyesül (pl. Cl· + Cl· → Cl₂, ·CH₃ + ·CH₃ → C₂H₆).</div>
          <div>4. <b>Következmény:</b> a reakció nem áll meg a monoklórozottnál: CH₃Cl → CH₂Cl₂ → CHCl₃ (kloroform) → CCl₄ (szén-tetraklorid) is keletkezhet. Ezért a gyökös reakciók nehezebben irányíthatók.</div>
        </div>
        <div class="formula-block">CH₄ + Cl₂ → CH₃Cl + HCl (fény)</div>
        <p><span class="badge badge-brand">EMELT</span> Ha több szénatomon is kialakulhat gyök, a <b>legnagyobb rendű szénatomon</b> lévő gyök a legstabilabb, ezért ott történik a halogénezés. Így az izopentán (2-metilbután) klórozásakor a 2-klór-2-metilbután lesz a főtermék.</p>
        <h4>Hőbontás – krakkolás</h4>
        <p>A hosszú láncú szénhidrogének hevítéssel (katalizátorral) rövidebb láncúakra esnek szét: C₁₆H₃₄ → C₈H₁₈ + C₈H₁₆. A folyamat <b>alkánokat és alkéneket</b> eredményez, így növeli a benzinhozamot, és nyersanyagot ad a vegyiparhoz. Metánból nagyon magas hőmérsékleten <b>etin és korom</b> is előállítható: 2 CH₄ → C₂H₂ + 3 H₂, illetve CH₄ → C + 2 H₂. A korom (technikai szén) pigment és töltőanyag.</p>
        <h4>Kőolaj és földgáz</h4>
        <p>A <b>földgáz</b> főleg metánt tartalmaz, energiahordozó és vegyipari nyersanyag. Magas hőmérsékleten vízgőzzel <b>szintézisgázt</b> ad: CH₄ + H₂O → CO + 3 H₂; ebből metanol és más vegyületek állíthatók elő. A <b>kőolaj</b> szénhidrogének és heteroatomos vegyületek keveréke. <b>Frakcionált desztillációval</b> forráspont szerint választják el: gáz, benzin, kerozin, dízelolaj, pakura. A benzin minőségét az <b>oktánszám</b> jellemzi; a korábbi ólmozott adalékokat ólommentes benzinre váltották környezeti okokból. <span class="badge badge-brand">EMELT</span> A benzinreformálás (aromatizáció) során a nyílt láncú alkánokból gyűrűs, aromás vegyületek keletkeznek, ami növeli az oktánszámot.</p>
        <div class="callout"><b>Gyakori hiba:</b> a krakkolást égésnek vagy egyszerű olvadásnak hinni. A krakkolás <b>kémiai bomlás</b> katalizátorral és hővel, a desztilláció viszont <b>fizikai</b> elválasztás. A metán klórozásánál a fény elhagyása is gyakori hiba: fény nélkül a reakció gyakorlatilag nem indul meg.</div>
      `,
      commonMistakes: [{ mistake: "A krakkolást fizikai elválasztásnak hinni.", why: "A krakkolás kémiai bomlás; a desztilláció a fizikai elválasztás." }, { mistake: "A metán klórozását fény nélkül írják fel.", why: "A Cl₂ homolízisét fény (vagy hő) indítja el; enélkül a reakció nem indul meg." }],
      summary: ["A teljes égés terméke CO₂ és H₂O: CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → n CO₂ + (n+1) H₂O.", "A metán klórozása gyökös láncreakció: iniciáció, terjesztés, zárás; többszörös halogénezés is lehet.", "A krakkolás hosszú láncú alkánokból rövidebb alkánokat és alkéneket ad.", "A kőolajat frakcionált desztillációval bontják gázra, benzinre, kerozinra, dízelre és pakurára."],
      selfCheck: ["Mennyi O₂ kell 1 mol metán égéséhez?", "Mi a láncreakció három szakasza?", "Mi a szintézisgáz két komponense?"],
      sources: [{ label: "Hivatalos követelmény – 3.2.1 Kémiai reakciók, előfordulás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Égés, halogénezés, krakkolás, kőolaj frakciók, oktánszám." }, { label: "Lőrinczi Bálint – Szerves redoxi reakciók", path: "helyi forrás (2.0: nem mellékelt)", covers: "Égés, robbanékonyság, szintézisgáz." }, { label: "Hornyánszky Gábor – Gyökös szubsztitúció", path: "helyi forrás (2.0: nem mellékelt)", covers: "Metán klórozásának láncmechanizmusa." }]
    },
    {
      id: "szenhidrogenek-l3",
      title: "Alkének: addíció, Markovnyikov-szabály, polimerizáció",
      minutes: 20,
      objectives: [
        "Magyarázni az alkének fokozott reakciókészségét a π-kötéssel.",
        "Számolni a butén izomerjeit cisz–transz beszámításával.",
        "Alkalmazni a Markovnyikov-szabályt és felírni a polimerizációt."
      ],
      prerequisites: ["szenhidrogenek-l1", "#/tananyag/szerves-alapok"],
      html: `
        <p>Az <b>alkének</b> (olefinek) legalább egy C=C kettős kötést tartalmazó telítetlen szénhidrogének, általános összegképletük (egy kettős kötés esetén) <b>C<sub>n</sub>H<sub>2n</sub></b>. A kettős kötés egy σ- és egy <b>π-kötésből</b> áll; a π-kötés gyengébb és könnyen polarizálható, ezért az addíció kedvező: a gyenge π-kötés helyett két erős σ-kötés keletkezik. Az eténben minden atom síkban van, a kötésszög 120° (sp²). A kettős kötés önmagában apoláris, de a szubsztituensek kis dipólust okozhatnak.</p>
        <p>A nevezéktanban a kettős kötés <b>helyét</b> is meg kell adni: but-1-én, but-2-én, pent-2-én. A <b>vinilcsoport</b> (CH₂=CH−) a legalapvetőbb alkilidén-csoport.</p>
        <h4>Kidolgozott példa – a C₄H₈ alkénizomerek</h4>
        <div class="step-list">
          <div>1. Adatok: C₄H₈ = CₙH₂ₙ, tehát egy kettős kötéses, nyílt láncú alkén vagy cikloalkán lehet; most csak az alkéneket számoljuk.</div>
          <div>2. Váz és kettős kötés helye: but-1-én (CH₂=CH−CH₂−CH₃) és but-2-én (CH₃−CH=CH−CH₃).</div>
          <div>3. Geometriai izoméria: a but-1-én egyik kettős kötéses C-jén két azonos H van, ezért <b>nincs</b> cisz–transz alakja. A but-2-én mindkét C-jén két különböző csoport van, tehát <b>cisz-</b> és <b>transz-but-2-én</b> is létezik.</div>
          <div>4. Elágazó váz: 2-metilpropén (izobutén, CH₂=C(CH₃)₂), itt szintén nincs geometriai izoméria.</div>
          <div>5. Összesen: 1 + 2 + 1 = <b>4 alkénizomer</b>. Ellenőrzés: mindegyik C₄H₈, és minden szén négy kötéssel rendelkezik.</div>
        </div>
        <h4>Jellemző reakciók</h4>
        <table class="mini-table">
          <tr><th>Reakció</th><th>Egyenlet (eténnel)</th><th>Megfigyelés / jelentőség</th></tr>
          <tr><td>Brómaddíció</td><td>CH₂=CH₂ + Br₂ → CH₂Br−CH₂Br</td><td>Brómos víz elszíntelenítése (1,2-dibrómetán)</td></tr>
          <tr><td>Hidrogénezés</td><td>CH₂=CH₂ + H₂ → CH₃−CH₃ (Ni, Pt)</td><td>Telítés, margarin gyártása</td></tr>
          <tr><td>Hidrogén-halogenid addíció</td><td>CH₂=CH₂ + HBr → CH₃−CH₂Br</td><td>Brómetán keletkezik</td></tr>
          <tr><td>Vízaddíció</td><td>CH₂=CH₂ + H₂O → CH₃−CH₂OH (H⁺)</td><td>Etanol előállítása</td></tr>
          <tr><td>Polimerizáció</td><td>n CH₂=CH₂ → (–CH₂–CH₂–)ₙ</td><td>Polietilén (PE)</td></tr>
          <tr><td>Égés</td><td>C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O</td><td>Kormozó, világító láng</td></tr>
        </table>
        <h4>Markovnyikov-szabály – kidolgozott példa</h4>
        <div class="step-list">
          <div>1. <b>Feladat:</b> propén + HBr reakciójának főterméke.</div>
          <div>2. <b>Adatok:</b> CH₂=CH−CH₃; a HBr ionosan hasad H⁺-re és Br⁻-re. A π-elektronok megtámadják a H⁺-t.</div>
          <div>3. <b>Szabály:</b> a hidrogén ahhoz a kettős kötéses szénatomhoz kapcsolódik, amelyiken <b>több hidrogén</b> van (a terminális CH₂-n); így a jobban szubsztituált, stabilabb <b>másodrendű karbocation</b> keletkezik: CH₃−C⁺H−CH₃.</div>
          <div>4. <b>Befejezés:</b> a Br⁻ a karbocationre támad → <b>CH₃−CHBr−CH₃ (2-brómpropán)</b>, nem 1-brómpropán.</div>
          <div>5. <b>Ellenőrzés:</b> C₃H₆ + HBr = C₃H₇Br; a főtermék a stabilabb köztitermékből keletkezik.</div>
        </div>
        <p>A polimerizáció gyökös mechanizmusú láncreakció: iniciátor gyököt képez a monomer kettős kötésén, majd a lánc növekszik, végül a lánczárás következik. Ugyanígy készül a <b>polipropilén</b> (n CH₂=CH−CH₃ → (–CH₂−CH(CH₃)–)ₙ) is.</p>
        <p><b>Előállítás:</b> iparilag kőolaj krakkolásából; laborban etanol dehidratációjával: CH₃CH₂OH → CH₂=CH₂ + H₂O (tömény H₂SO₄, 170 °C) – ez <b>elimináció</b>.</p>
        <div class="callout"><b>Gyakori hiba:</b> a Markovnyikov-szabályt fordítva alkalmazni: a hidrogén a <b>hidrogénben gazdagabb</b> szénre megy, a halogén a szegényebbre. A brómos víz elszíntelenítése nem redoxireakció, hanem addíció – a bróm színe azért tűnik el, mert Br₂ molekulából kovalensen kötött bróm lesz.</div>
      `,
      commonMistakes: [{ mistake: "A Markovnyikov-szabályt fordítva alkalmazzák.", why: "A hidrogén a hidrogénben gazdagabb szénre kerül, mert így stabilabb karbation keletkezik." }, { mistake: "A but-2-én cisz- és transz-alakját egy izomernek számolják.", why: "A kettős kötés körül nincs forgás, ezért két külön térizomer van." }],
      summary: ["Az alkének CₙH₂ₙ összegképletűek; a kettős kötés σ- és π-kötésből áll.", "A C₄H₈-nak 4 alkénizomerje van a geometriai izomerek beszámításával.", "Br₂, H₂, HX és H₂O addícióban, valamint polimerizációban vesznek részt.", "A polimerizáció gyökös láncreakció; az etanol dehidratációja elimináció."],
      selfCheck: ["Miért reagálnak gyorsabban az alkének, mint az alkánok?", "Mi lesz a propén + HBr főterméke?", "Hány alkénizomerje van a C₄H₈-nak?"],
      sources: [{ label: "Hivatalos követelmény – 3.2.2 Alkének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Addíció, polimerizáció, Markovnyikov-szabály, cisz–transz." }, { label: "Kiss Tivadar – Szénhidrogének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Markovnyikov-szabály, addíciók, polimerizáció." }, { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Alkének reakcióegyenletei." }]
    },
    {
      id: "szenhidrogenek-l4",
      title: "Diének és természetes poliének",
      minutes: 12,
      objectives: [
        "Definiálni a konjugált kettős kötés fogalmát.",
        "Leírni a buta-1,3-dién 1,2- és 1,4-addícióját.",
        "Magyarázni a vulkanizálás és a karotinoidok színének szerkezeti okát."
      ],
      prerequisites: ["szenhidrogenek-l3", "#/tananyag/kemiai-kotesek"],
      html: `
        <p>A <b>diének</b> két kettős kötést tartalmazó telítetlen szénhidrogének, általános összegképletük (két kettős kötés esetén) <b>C<sub>n</sub>H<sub>2n−2</sub></b>. Két fajtájuk különbözik lényegesen:</p>
        <ul>
          <li><b>Izolált</b> kettős kötések: kettőnél több σ-kötés választja el őket (pl. penta-1,4-dién) – egymástól függetlenül reagálnak.</li>
          <li><b>Konjugált</b> kettős kötések: egyetlen σ-kötés választja el őket (pl. buta-1,3-dién, CH₂=CH−CH=CH₂). A négy π-elektron <b>delokalizált</b> a négy szénatom felett, ezért a molekula stabilabb, mint az izolált izomer.</li>
        </ul>
        <p>A buta-1,3-dién síkos (sp²), a középső C−C kötés rövidebb a szokásosnál a részleges π-jelleg miatt. Az <b>izoprén</b> (2-metilbuta-1,3-dién, CH₂=C(CH₃)−CH=CH₂) a természetes kaucsuk építőköve.</p>
        <h4>Addíció és polimerizáció</h4>
        <p>A konjugált rendszerben a brómaddíció kétféleképpen történhet (a számozás a buta-1,3-diénre vonatkozik):</p>
        <div class="step-list">
          <div>1. <b>Adatok:</b> buta-1,3-dién (CH₂=CH−CH=CH₂) és 1 mol Br₂; a két kettős kötést egy σ-kötés választja el, ezért a π-elektronok delokalizáltak.</div>
          <div>2. <b>[1,2]-addíció:</b> a Br₂ az egyik eredeti kettős kötésre kapcsolódik → CH₂Br−CHBr−CH=CH₂ (3,4-dibrómbut-1-én).</div>
          <div>3. <b>[1,4]-addíció:</b> a Br⁺ a C1-re, a Br⁻ a C4-re kerül, és a kettős kötés a C2–C3 közé tolódik → CH₂Br−CH=CH−CH₂Br (1,4-dibrómbut-2-én).</div>
          <div>4. <b>Ellenőrzés:</b> mindkét termék összegképlete C₄H₆Br₂; a különbség kizárólag a brómok és a megmaradt kettős kötés helye. A hőmérséklet növelésével általában a [1,4]-termék aránya nő.</div>
        </div>
        <div class="formula-block">CH₂=CH−CH=CH₂ + Br₂ → CH₂Br−CHBr−CH=CH₂  ([1,2]-addíció, 3,4-dibrómbut-1-én)</div>
        <div class="formula-block">CH₂=CH−CH=CH₂ + Br₂ → CH₂Br−CH=CH−CH₂Br  ([1,4]-addíció, 1,4-dibrómbut-2-én)</div>
        <p>Az izoprénnél a [3,4]-addíció is lehetséges. A <b>[1,4]-polimerizáció</b> során a monomerek két vége kapcsolódik össze, és a láncban kettős kötés marad: n CH₂=CH−CH=CH₂ → (–CH₂−CH=CH−CH₂–)ₙ (polibutadién, műgumi). Ugyanígy polimerizál az izoprén is.</p>
        <h4>Természetes poliének</h4>
        <p>A <b>kaucsuk</b> főleg cisz-polizoprén: a láncok tekervényesek, ezért rugalmas. <b>Vulkanizáláskor</b> kénhidakat alakítanak ki a szomszédos láncok között: a molekulák térhálósodnak, így a gumi kevésbé nyújtható, de szilárdabb és hőállóbb lesz. Nagy kéntartalom mellett kemény <b>ebonit</b> keletkezik. A <b>karotinoidok</b> (pl. β-karotin) hosszú konjugált lánca miatt abszorbeálnak a látható fény tartományában, ezért narancssárga/sárga színűek – ez a konjugáció növekedésével a energiagap csökkenésére vezethető vissza.</p>
        <div class="callout"><b>Gyakori hiba:</b> a konjugált és izolált diént azonos reakcióképességűnek tartani. A konjugált rendszerben az elektronok delokalizáltak, ezért [1,4]-termékek is keletkeznek, és a molekula stabilabb. A polimerizáció típusát (1,2 vagy 1,4) mindig a kiinduló monomer kettős kötéseinek számából és helyzetéből kell levezetni.</div>
      `,
      commonMistakes: [{ mistake: "A konjugált és izolált diént azonosnak tartják.", why: "A konjugált rendszerben a π-elektronok delokalizáltak, ezért [1,4]-termékek is keletkeznek." }, { mistake: "A vulkanizálást egyszerű keverésnek hinni.", why: "A kénhidak kovalens kötéseket hoznak létre a polimerek között (térhálósodás)." }],
      summary: ["A diének CₙH₂ₙ₋₂ összegképletűek; a konjugált kettős kötéseket egy σ-kötés választja el.", "A buta-1,3-dién [1,2]- és [1,4]-addícióra egyaránt képes.", "A [1,4]-polimerizációval polibutadién (műgumi) keletkezik.", "A kaucsuk vulkanizálással térhálósodik; a karotinoidok színét a hosszú konjugáció okozza."],
      selfCheck: ["Mi a konjugáció feltétele?", "Milyen addíciós termékeket ad a buta-1,3-dién brómmal?", "Miért színesek a karotinoidok?"],
      sources: [{ label: "Hivatalos követelmény – 3.2.3 Diének, természetes poliének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Konjugáció, [1,2]/[1,4]-addíció, kaucsuk, vulkanizálás, karotinoidok." }, { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Diének és polimerek példái." }]
    },
    {
      id: "szenhidrogenek-l5",
      title: "Alkinok: az etin (acetilén)",
      minutes: 16,
      objectives: [
        "Leírni az etin lineáris szerkezetét és kötéseit.",
        "Felírni az etin égését, addícióit és előállítását.",
        "Magyarázni az etin gyenge savi jellegét."
      ],
      prerequisites: ["szenhidrogenek-l3", "#/tananyag/szerves-alapok"],
      html: `
        <p>Az <b>alkinok</b> legalább egy C≡C hármas kötést tartalmazó telítetlen szénhidrogének; egy hármas kötés esetén összegképletük <b>C<sub>n</sub>H<sub>2n−2</sub></b>. Legkisebb képviselőjük az <b>etin</b> (acetilén, C₂H₂). A hármas kötés egy σ- és <b>két π-kötésből</b> áll; a szénatomok sp hibridizációja miatt a molekula <b>lineáris</b>, a kötésszög 180°. Az etin apoláris, kis molekula, rosszul oldódik vízben, de <b>acetonban jól</b> (ezt a kísérletben is megfigyelhetjük).</p>
        <h4>Égés és kormozás</h4>
        <div class="formula-block">2 C₂H₂ + 5 O₂ → 4 CO₂ + 2 H₂O</div>
        <p>Az etin C:H aránya nagy (24:2), ezért égése <b>erősen kormozó</b> és világító: az izzó koromszemcsék adják a fényt. Régen karbidlámpákban használták. Levegővel robbanóelegyet alkot.</p>
        <h4>Addíciós reakciók – lépésről lépésre</h4>
        <div class="step-list">
          <div>1. <b>Hidrogénaddíció:</b> HC≡CH + H₂ → CH₂=CH₂ (etén), majd további H₂-vel CH₃−CH₃ (etán). Katalizátor (Ni, Pt) szükséges; a reakció lépésenként telítődik.</div>
          <div>2. <b>HCl-addíció:</b> HC≡CH + HCl → CH₂=CHCl (<b>vinil-klorid</b>, katalizátorral). További HCl-lel CH₃−CHCl₂ (1,1-diklóretán) keletkezik, a Markovnyikov-szabály szerint.</div>
          <div>3. <b>Brómaddíció:</b> HC≡CH + Br₂ → CHBr=CHBr (1,2-dibrómetén), majd újabb Br₂-vel CHBr₂−CHBr₂ (1,1,2,2-tetrabrómetán). A brómos víz elszíntelenedik.</div>
          <div>4. <b>Vízaddíció:</b> HC≡CH + H₂O → CH₃−CHO (etanal), H₂SO₄/HgSO₄ katalízissel; a keletkező enol átrendeződik (tautomerizáció).</div>
        </div>
        <p><span class="badge badge-brand">EMELT</span> <b>Gyenge savi sajátosság:</b> a hármas kötéshez kapcsolódó hidrogén (≡C−H) kis mértékben lehasadhat, mert a keletkező acetilid-iont a kötés sajátosságai stabilizálják. HC≡CH + 2 Na → NaC≡CNa + H₂ (natrium-acetilid). Ezüst- vagy réz-ionokkal képzett acetilidek <b>robbanékonyak</b> – velük iskolában csak tanári bemutatóban találkozhatsz.</p>
        <h4>Előállítás</h4>
        <div class="formula-block">CaC₂ + 2 H₂O → C₂H₂↑ + Ca(OH)₂</div>
        <p>Laborban kalcium-karbidból vízzel; iparilag metán magas hőmérsékletű bontásával: 2 CH₄ → C₂H₂ + 3 H₂. Az etin fontos szintézisalapanyag: belőle készül a vinil-klorid (→ PVC), az acetaldehid és számos szerves oldószer.</p>
        <div class="callout"><b>Gyakori hiba:</b> az etint „mérges gáznak” tartani pusztán a szaga miatt – a tiszta acetilén szagtalan, a karbidból készültnek a szennyezések (pl. foszfinek) adják a kellemetlen szagot. A másik gyakori hiba a hármas kötés két π-kötésének elfelejtése: ezért képes két equivalens H₂-t vagy Br₂-t felvenni.</div>
      `,
      commonMistakes: [{ mistake: "A hármas kötést egy π-kötésnek tartják, ezért csak egy ekvivalens reagenzt számolnak.", why: "A C≡C két π-kötést tartalmaz, így két molekula H₂-t vagy Br₂-t képes felvenni." }, { mistake: "A tiszta acetilén szagát kellemetlennek írják.", why: "A tiszta etin szagtalan; a karbidos készítmény szagát szennyezések okozzák." }],
      summary: ["Az etin (C₂H₂) sp hibridizációval, lineáris, 180°-os kötésszöggel rendelkezik.", "Erősen kormozó lánggal ég, levegővel robbanóelegyet alkot.", "Két π-kötése miatt két lépésben addícionál H₂-t, HCl-t vagy Br₂-t.", "Laborban CaC₂ + 2 H₂O → C₂H₂ + Ca(OH)₂; gyenge savi jellegű."],
      selfCheck: ["Mekkora a kötésszög az etinben?", "Milyen terméket ad az etin + HCl?", "Hogyan állítható elő etin laborban?"],
      sources: [{ label: "Hivatalos követelmény – 3.2.4 Alkinok, etin", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szerkezet, tulajdonságok, addíció, előállítás, savi sajátosság." }, { label: "Lőrinczi Bálint – Szerves redoxi reakciók", path: "helyi forrás (2.0: nem mellékelt)", covers: "Acetilén égése, savi sajátossága, acetilidek." }, { label: "Kiss Tivadar – Szénhidrogének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Etin-addíciók egyenletei." }]
    },
    {
      id: "szenhidrogenek-l6",
      title: "Aromás szénhidrogének: benzol, toluol, sztirol, naftalin",
      minutes: 18,
      objectives: [
        "Magyarázni a benzol delokalizált elektronrendszerét és aromás jellegét.",
        "Indokolni, miért szubsztituál és nem addícionál a benzol.",
        "Felismerni az orto-, meta-, para-helyzetet és a fontosabb származékokat."
      ],
      prerequisites: ["szenhidrogenek-l3", "#/tananyag/kemiai-kotesek", "#/tananyag/szerves-alapok"],
      html: `
        <p>Az <b>aromás vegyületek</b> gyűrűs, delokalizált elektronrendszerű telítetlen vegyületek. Legfontosabb képviselőjük a <b>benzol</b> (C₆H₆): hat szénatomos, síkos gyűrű, minden szén sp² hibridizációjú, a kötésszög 120°. A <b>hat π-elektron delokalizált</b> a gyűrű felett; ezért a kötéshosszok <b>mind azonosak</b> (kb. 139 pm), és a C−C kötési energia sem jellemezhető egyszeres–kétszeres váltakozással. A delokalizáció feltétele a folyamatos, megszakítás nélküli gyűrű: <b>Hückel-szabály</b>: 4n + 2 π-elektron (benzolra n = 1, tehát 6 elektron).</p>
        <h4>Aromás jellem következményei</h4>
        <div class="step-list">
          <div>1. A benzol <b>nem addícionál</b> úgy, mint az alkének: az addíció megszüntetné a delokalizációt, ami energiaveszteséggel járna.</div>
          <div>2. Ehelyett <b>elektrofil szubsztitúciót</b> szenved: a H helyét más csoport veszi át, és a delokalizált rendszer megmarad.</div>
          <div>3. Magas széntartalma (92,3%) miatt <b>kormozó lánggal</b> ég. Vízben nem oldódik, apoláris oldószer; színtelen, jellegzetes szagú folyadék, <b>rákkeltő</b> hatású.</div>
        </div>
        <div class="formula-block">C₆H₆ + Br₂ → C₆H₅Br + HBr (FeBr₃ katalizátor)</div>
        <div class="formula-block">C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (tömény H₂SO₄, 50–60 °C)</div>
        <p><span class="badge badge-brand">EMELT</span> Az elektrofil aromás szubsztitúció (S<sub>E</sub>Ar) <b>kétlépéses</b>: az elektrofil (pl. NO₂⁺) megtámadja a gyűrűt, és nagy energiájú, de rövid élettartamú köztitermék (szigma-komplex) keletkezik; majd egy H⁺ lelép, és visszaáll az aromás rendszer. A benzol iparilag <b>benzinreformálással</b> (aromatizációval) állítható elő.</p>
        <h4>Származékok és nevezéktan</h4>
        <table class="mini-table">
          <tr><th>Vegyület</th><th>Képlet</th><th>Jelentőség</th></tr>
          <tr><td>toluol (metilbenzol)</td><td>C₆H₅−CH₃</td><td>oldószer, benzol helyettesítője, TNT alapanyaga</td></tr>
          <tr><td>sztirol (vinilbenzol)</td><td>C₆H₅−CH=CH₂</td><td>polisztirol (PS) monomerje</td></tr>
          <tr><td>naftalin</td><td>C₁₀H₈</td><td>10 delokalizált π-elektron, szublimál, molyriasztó</td></tr>
        </table>
        <p>A benzolból származó csoportok: <b>fenil</b> (C₆H₅−) és <b>benzil</b> (C₆H₅CH₂−). Két szubsztituens esetén a helyzetet <b>orto-</b> (1,2), <b>meta-</b> (1,3) vagy <b>para-</b> (1,4) előtaggal jelöljük, pl. a p-klórtoluol.</p>
        <p><span class="badge badge-brand">EMELT</span> <b>Orientáció:</b> ha a gyűrűn már van szubsztituens, az befolyásolja a belépő csoport helyét. A metilcsoport (toluol) <b>orto-/para-irányító</b>, az erősen elektronvonzó nitrocsoport (nitrobenzol) <b>meta-irányító</b>. <i>A projektben rendelkezésre álló forrás az orientációs szabályokat nem tárgyalja részletesen; a hivatalos követelmény 3.2.5 az orto-, meta-, para-helyzet nevezéktanát kéri, az irányító hatás emelt többlet.</i></p>
        <div class="callout"><b>Gyakori hiba:</b> a benzolt „ciklohexatriénként” kezelni és addíciós reakciókat írni neki. A delokalizáció miatt a benzol kémiailag sokkal stabilabb. A naftalin nem „két benzol”: 10 π-elektronja van, és a kötéshosszai sem egyformák.</div>
      `,
      commonMistakes: [{ mistake: "A benzolt ciklohexatriénként kezelik és addíciós reakciókat írnak fel.", why: "A hat delokalizált π-elektron miatt a benzol szubsztitúcióval reagál." }, { mistake: "A naftalint két önálló benzolgyűrűnek tekintik.", why: "A naftalinnak 10 delokalizált π-elektronja van, és a kötéshosszai nem mind azonosak." }],
      summary: ["A benzol síkos, 6 delokalizált π-elektronos gyűrű (Hückel: 4n+2), azonos C−C kötéshosszakkal.", "Elektrofil szubsztitúcióval reagál: halogénezés FeX₃-tal, nitrálás kevert savval.", "A fenil- és benzilcsoport, valamint az orto-/meta-/para-helyzet jelölése fontos.", "A toluol oldószer és TNT-alapanyag, a sztirol a PS monomere, a naftalin 10 π-elektronnal aromás."],
      selfCheck: ["Miért nem addícionál a benzol?", "Melyik katalizátor kell a benzol klórozásához?", "Mit jelent a para-helyzet?"],
      sources: [{ label: "Hivatalos követelmény – 3.2.5 Aromás szénhidrogének", path: "helyi forrás (2.0: nem mellékelt)", covers: "Benzol szerkezete, szubsztitúció, toluol, sztirol, naftalin, nevezéktan." }, { label: "Kiss Tivadar – Aromás rendszer", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hückel-szabály, delokalizáció, szubsztitúció." }, { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aromás vegyületek és származékaik." }]
    }
  ],
  examTips: [
    "Izomerszámláláskor először a vázat, utána a funkciós csoport/kettős kötés helyét, végül a cisz–transz lehetőséget nézd meg.",
    "A C₄H₈-nak 4 alkénizomerje van, mert a but-2-én két geometriai alakra hasad – ez a leggyakoribb vizsgacsapda.",
    "A Markovnyikov-szabály mögött a stabilabb karbocation áll: a H oda megy, ahol több H van.",
    "A brómos víz elszíntelenítése addíció, nem redoxi; a reakció egyben a telítetlenség kimutatása.",
    "A benzol addíció helyett szubsztitúcióval reagál, mert a delokalizált elektronrendszer így marad meg.",
    "Metán + Cl₂ csak fényhatásra, gyökös láncreakcióban megy; a gyök stabilitása dönt a főtermékről.",
    "Az égési egyenletek rendezésénél használd a CₙH₂ₙ₊₂ + (3n+1)/2 O₂ összefüggést, és ellenőrizd az O-atomok számát."
  ],
  keyTerms: [
    { term: "homológ sor", def: "Azonos funkciós csoportú, egymástól CH₂-csoporttal különböző vegyületek sorozata, közös általános összegképlettel." },
    { term: "alkán", def: "Telített, nyílt láncú szénhidrogén, összegképlete CₙH₂ₙ₊₂, csak σ-kötéseket tartalmaz." },
    { term: "cikloalkán", def: "Telített gyűrűs szénhidrogén, egy gyűrű esetén CₙH₂ₙ összegképlettel." },
    { term: "rendűség", def: "A szénatom osztályozása a hozzá közvetlenül kapcsolódó szénatomok száma szerint (primer, szekunder, tercier, kvaterner)." },
    { term: "krakkolás", def: "Hosszú láncú szénhidrogének hő és katalizátor hatására rövidebb alkánokká és alkénekké bomlása." },
    { term: "alkén", def: "Legalább egy C=C kettős kötést tartalmazó telítetlen szénhidrogén; egy kettős kötés esetén CₙH₂ₙ." },
    { term: "addíció", def: "Olyan reakció, amelyben két reagens egyesül és a többszörös kötés telítődik, társtermék nélkül." },
    { term: "Markovnyikov-szabály", def: "Hidrogén-halogenid addíciójakor a hidrogén ahhoz a kettős kötéses szénatomhoz kapcsolódik, amelyen több hidrogén van; a stabilabb karbocation keletkezik." },
    { term: "polimerizáció", def: "Kis monomerek melléktermék nélküli egyesülése óriásmolekulává; PE, PP, PVC, PS alapja." },
    { term: "konjugált kettős kötés", def: "Két kettős kötés, amelyeket egyetlen σ-kötés választ el; a π-elektronok delokalizálódnak." },
    { term: "alkin", def: "Hármas kötést tartalmazó telítetlen szénhidrogén; egy hármas kötés esetén CₙH₂ₙ₋₂." },
    { term: "acetilid", def: "Az etin hidrogénjének fémmel való helyettesítéséből keletkező ionvegyület, gyakran robbanékony." },
    { term: "aromás vegyület", def: "Síkos gyűrűs vegyület folyamatos delokalizált π-rendszerrel, amely a Hückel-feltételnek (4n+2 elektron) eleget tesz." },
    { term: "SEAr", def: "Elektrofil aromás szubsztitúció: kétlépéses mechanizmus szigma-komplex köztitermékkel." },
    { term: "frakcionált desztilláció", def: "A kőolaj forráspont szerinti elválasztása gázra, benzinre, kerozinra, dízelolajra és pakurára." }
  ],
  flashcards: [
    { id: "sh-01", q: "Mi az alkánok általános összegképlete?", a: "CₙH₂ₙ₊₂; a cikloalkánoké CₙH₂ₙ." },
    { id: "sh-02", q: "Hány izomerje van a C₅H₁₂-nek és a C₆H₁₄-nek?", a: "C₅H₁₂: 3 (pentán, 2-metilbután, 2,2-dimetilpropán); C₆H₁₄: 5." },
    { id: "sh-03", q: "Mi a szénatom rendűsége?", a: "A hozzá közvetlenül kapcsolódó szénatomok száma: primer, szekunder, tercier vagy kvaterner." },
    { id: "sh-04", q: "Miért nő a forráspont az alkánok homológ sorában?", a: "A molekula méretével és elektronjainak számával erősödik a diszperziós kölcsönhatás." },
    { id: "sh-05", q: "Miért alacsonyabb az elágazó alkán forráspontja?", a: "Az elágazás csökkenti a molekula felszínét és az érintkezési felületet, így gyengébb a diszperziós erő." },
    { id: "sh-06", q: "Írd fel a bután tökéletes égését!", a: "C₄H₁₀ + 6,5 O₂ → 4 CO₂ + 5 H₂O (vagy 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O)." },
    { id: "sh-07", q: "Milyen mechanizmusú a metán klórozása?", a: "Gyökös láncreakció: fényhatásra Cl₂ → 2 Cl·, majd láncterjesztés és lánczárás." },
    { id: "sh-08", q: "Mi történik krakkoláskor?", a: "A hosszú láncú szénhidrogén rövidebb alkánokká és alkénekké bomlik le hő/katalizátor hatására." },
    { id: "sh-09", q: "Hány alkénizomerje van a C₄H₈-nak?", a: "Négy: but-1-én, cisz-but-2-én, transz-but-2-én, 2-metilpropén." },
    { id: "sh-10", q: "Mi a Markovnyikov-szabály?", a: "A hidrogén a hidrogénben gazdagabb kettős kötéses szénre kerül, mert így stabilabb karbocation keletkezik." },
    { id: "sh-11", q: "Mivel mutatható ki a telítetlenség?", a: "Brómos vízzel: az alkén/addíció elszínteleníti, az alkán nem." },
    { id: "sh-12", q: "Mi a vinilcsoport képlete?", a: "CH₂=CH−; belőle származik a vinil-klorid (CH₂=CHCl) és a PVC." },
    { id: "sh-13", q: "Mi a konjugált kettős kötés?", a: "Két kettős kötés egyetlen σ-kötéssel elválasztva, delokalizált π-elektronokkal (pl. buta-1,3-dién)." },
    { id: "sh-14", q: "Miért kormozva ég az etin?", a: "Nagy a széntartalma (C:H aránya 12:1), ezért a telítetlen molekulából korom szabadul fel." },
    { id: "sh-15", q: "Hogyan állítunk elő etint laborban?", a: "CaC₂ + 2 H₂O → C₂H₂ + Ca(OH)₂ (kalcium-karbidból vízzel)." },
    { id: "sh-16", q: "Miért szubsztituál a benzol?", a: "Mert a hat delokalizált π-elektron aromás rendszert alkot; az addíció ezt megszüntetné, ezért energiába kerülne." },
    { id: "sh-17", q: "Mennyi π-elektronja van a naftalinnak?", a: "10 delokalizált π-elektron; emiatt aromás, bár kötéshosszai nem mind azonosak." },
    { id: "sh-18", q: "Mit jelent az orto-, meta-, para- előtag?", a: "A benzolgyűrűn lévő két szubsztituens 1,2-, 1,3-, illetve 1,4-helyzetét." }
  ],
  experiments: [
    {
      id: "sh-exp1",
      title: "Brómos víz elszíntelenítése – alkán és alkén összehasonlítása",
      goal: "A telítetlen vegyületek fokozott reakciókészségének kimutatása addíciós reakcióval.",
      tools: "Brómos víz (tanár által készített, alacsony koncentrációjú oldat), hexán, ciklohexén (vagy etin), kémcsövek, kémcsőtartó, védőkesztyű, védőszemüveg, elszívó.",
      steps: [
        "A tanár két kémcsőbe egy-egy cm³ brómos vizet adagol.",
        "Az egyikhez néhány csepp hexánt, a másikhoz ciklohexént (vagy etinbevezetéssel acetilént) ad.",
        "Óvatosan rázza össze, és figyeld a színt perceken belül.",
        "Használj vakpróbát: brómos víz + desztillált víz.",
        "Jegyezd fel, melyik kémcső színtelenedik el, és melyik marad sárgás-barna."
      ],
      observation: "A hexánnal a bróm színe megmarad (két fázis alakul ki, a szerves fázis akár sárgább is lehet). A ciklohexén/etin hatására a brómos víz gyorsan elszíntelenedik.",
      explanation: "A telítetlen vegyület π-kötése addíciós reakcióban részesül: a Br₂ molekula a kettős/hármas kötéshez kapcsolódik, így az ionos/bróm-színt hordozó molekula eltűnik. A telített hexánnak nincs π-kötése, fény nélkül nem reagál.",
      equation: "CH₂=CH₂ + Br₂ → CH₂Br−CH₂Br (ciklohexén: C₆H₁₀ + Br₂ → C₆H₁₀Br₂)",
      variables: "Függő: a bróm színének eltűnése; független: a szénhidrogén telítettsége.",
      control: "Brómos víz desztillált vízzel (vakpróba), valamint brómos víz hexánnal (negatív kontroll).",
      level: "bemutato",
      reqLink: "3.2.2 Alkének – Kémiai reakciók: brómos víz elszíntelenítése; 3.2.4 Alkinok",
      safety: "A bróm maró és mérgező, gőzei irritálják a légutakat: a kísérletet otthon semmiképpen ne végezd, csak tanári bemutatóban, elszívó alatt, védőfelszereléssel! A ciklohexén és a hexán gyúlékony; nyílt láng használata tilos.",
      video: { search: "brómos víz elszíntelenítés alkén kísérlet bemutató" }
    },
    {
      id: "sh-exp2",
      title: "Kormozó égés: telített és telítetlen szénhidrogének",
      goal: "A szén/hidrogén arány és a koromképződés kapcsolatának megfigyelése.",
      tools: "Kis darab gyertya (paraffin, telített alkán-keverék), kis mennyiségű etin (tanár által fejlesztve CaC₂-ből), porceláncsésze vagy üveglap, gyújtó, védőszemüveg, elszívó.",
      steps: [
        "Meggyújtjuk a gyertyát, és egy porceláncsészét rövid ideig a láng fölé tartunk.",
        "Megfigyeljük, mennyi korom rakódik le a csésze aljára.",
        "A tanár kis etinlángot éget, és ugyanolyan távolságból szintén csészét tart fölé.",
        "Összehasonlítjuk a két csésze korommennyiségét és a láng fényességét.",
        "A kísérlet után a lángot eloltjuk, és a csészéket hagyjuk hűlni."
      ],
      observation: "A gyertya lángja alig koromot ad; az etin lángja erősen világít, és a porceláncsészén sok korom jelenik meg.",
      explanation: "Az etin C:H aránya sokkal nagyobb, mint a telített paraffiné: a teljes égéshez nem jut elég oxigén a láng belsejében, így szén (korom) szabadul fel. Az izzó koromszemcsék teszik a lángot világítóvá.",
      equation: "2 C₂H₂ + 5 O₂ → 4 CO₂ + 2 H₂O (teljes égés); C₂H₂ → 2 C + H₂ (kormozás)",
      variables: "Függő: a lerakódott korom mennyisége; független: a szénhidrogén C:H aránya.",
      control: "Ugyanakkora lángmagasság és azonos távolság a csészétől; a gyertya mint telített referencia.",
      level: "labor",
      reqLink: "3.2.1 Alkánok – égés, robbanékonyság; 3.2.4 Etin – kormozó égés",
      safety: "Az etin levegővel robbanóelegyet alkot: csak tanár felügyeletével, kis mennyiségben, elszívó alatt. A kalcium-karbidot és az égő lángot ne hagyd felügyelet nélkül; a porceláncsésze forró lesz.",
      video: { search: "etin égése kormozó láng karbidlámpa kísérlet" }
    },
    {
      id: "sh-exp3",
      title: "Kőolaj frakcionált desztillációja – tanári bemutató",
      goal: "A kőolaj összetett keverék voltának és a forráspont szerinti elválasztásnak a szemléltetése.",
      tools: "Kőolaj- vagy nyersolaj-minta, kis lombik, hőmérő, hűtő, gyűjtőedények, fűtőköpeny (nyílt láng helyett), elszívó.",
      steps: [
        "A tanár egy kis mennyiségű nyersolajat lombikba helyez, és fokozatosan melegíti.",
        "A hőmérőt úgy helyezi, hogy a gőz hőmérsékletét mérje a lepárlófejnél.",
        "Az alacsonyabb (40–100 °C), majd a közepes (150–250 °C) tartományban gyűjti a kondenzátumot.",
        "Összehasonlítja a frakciók színét, illatát és viszkozitását.",
        "A magasabb forráspontú pakura a lombikban marad."
      ],
      observation: "Először könnyű, halvány, illékony frakció (benzin) jön át, majd sötétebb, viszkózusabb kerozin/dízel; a lombikban vastag pakura marad.",
      explanation: "A kőolaj különböző forráspontú szénhidrogének keveréke. A szakaszos lepárlás során a molekulák számától és térszerkezetétől függő másodrendű erők (diszperzió) határozzák meg, melyik frakció mikor forr.",
      equation: "— (fizikai elválasztás, kémiai reakció nélkül)",
      variables: "Függő: a kijövő frakció összetétele; független: a hőmérséklet tartománya.",
      control: "Azonos nyomás, fokozatos és egyenletes melegítés.",
      level: "bemutato",
      reqLink: "3.2.1 Előfordulás – földgáz, kőolaj, a kőolajfeldolgozás fontosabb frakciói",
      safety: "A kőolaj gőzei gyúlékonyak és egészségre károsak: otthon nem végezhető, csak tanári bemutatóban, elszívóban, nyílt láng nélkül, védőfelszereléssel.",
      video: { search: "kőolaj frakcionált desztilláció tanári bemutató" }
    }
  ],
  practice: [
    {
      id: "sh-p1", type: "mcq",
      q: "Melyik az alkének (egy kettős kötés esetén) általános összegképlete?",
      options: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙH₂ₙ₋₆"],
      correct: 1,
      explain: "Az alkének CₙH₂ₙ, az alkánok CₙH₂ₙ₊₂, az alkinok CₙH₂ₙ₋₂ összegképletűek.",
      retry: "A kettős kötés két hidrogén „hiányát” jelenti a telített fórmához képest."
    },
    {
      id: "sh-p2", type: "numeric",
      q: "Hány alkénizomerje van a C₄H₈-nak (cisz–transz alakokat is számítva, gyűrűs vegyületek nélkül)?",
      answer: 4, unit: "db", tolerance: 0,
      steps: [
        "Adatok: C₄H₈ = CₙH₂ₙ → egy kettős kötéses, nyílt láncú alkén.",
        "Vázak: négy szénes lánc, illetve elágazó (2-metilpropén) váz.",
        "Négy szénes láncon a kettős kötés lehet C1-en (but-1-én) vagy C2-n (but-2-én).",
        "But-1-én: a C1-en két azonos H van → nincs geometriai izomer (1).",
        "But-2-én: mindkét kettős kötéses C-n két különböző csoport van → cisz- és transz-alak (2, 3).",
        "Elágazó váz: 2-metilpropén, itt nincs cisz–transz (4).",
        "Ellenőrzés: 1 + 2 + 1 = 4 izomer, mind C₄H₈."
      ],
      explain: "A leggyakoribb hiba, hogy a but-2-én két alakját egynek számoljuk, vagy a 2-metilpropént elfelejtjük.",
      retry: "Nézd meg külön a but-1-én, but-2-én és 2-metilpropén vázakat, és vizsgáld a kettős kötés végén lévő csoportokat."
    },
    {
      id: "sh-p3", type: "numeric",
      q: "Hány mol oxigén szükséges 2,5 mol bután (C₄H₁₀) tökéletes égéséhez?",
      answer: 16.25, unit: "mol", tolerance: 0.01,
      steps: [
        "Adatok: n(C₄H₁₀) = 2,5 mol; kérdés: n(O₂).",
        "Összefüggés: C₄H₁₀ + 6,5 O₂ → 4 CO₂ + 5 H₂O (vagy 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O).",
        "Mólarány: 1 mol butánhoz 6,5 mol O₂ kell.",
        "Behelyettesítés: n(O₂) = 2,5 mol · 6,5 = 16,25 mol.",
        "Mértékegység-ellenőrzés: mol · (mol/mol) = mol.",
        "Kerekítés, értelmezés: 16,25 mol ≈ 16,3 mol oxigén; ez kb. 398 dm³ gáz 25 °C-on (24,5 dm³/mol)."
      ],
      explain: "Az egyenlet rendezése után a mólarány közvetlenül adja az eredményt; az anyagmennyiség fogalmát a kapcsolódó témában tárgyaljuk.",
      retry: "Először rendezd az égési egyenletet: 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O, és használd a 13:2 arányt."
    },
    {
      id: "sh-p4", type: "text",
      qHtml: "<p>Két kémcsőben azonos mennyiségű brómos vizet helyezünk el, majd különböző szénhidrogéneket adunk hozzá (tanári bemutató). Az eredmények:</p><table class='mini-table'><tr><th>Kémcső</th><th>Hozzáadott anyag</th><th>Szín 1 perc után</th><th>Égés megfigyelése</th></tr><tr><td>I.</td><td>hexán (C₆H₁₄)</td><td>sárgás-barna marad</td><td>szinte korommentes láng</td></tr><tr><td>II.</td><td>hexén (C₆H₁₂)</td><td>elszíntelenedik</td><td>kormozó láng</td></tr><tr><td>III.</td><td>benzol (C₆H₆)</td><td>változatlan (FeBr₃ nélkül)</td><td>erősen kormozó láng</td></tr></table>",
      q: "Értelmezd a megfigyeléseket: melyik reakció játszódott le, és miért másképp viselkedik a benzol?",
      answer: "I.: A hexán telített, csak σ-kötései vannak, így fény/katalizátor nélkül nem reagál a brómmal; a szín megmarad. Égése korommentes, mert viszonylag sok hidrogént tartalmaz. II.: A hexén kettős kötése addíciós reakcióban vesz részt a brómmal (C₆H₁₂ + Br₂ → C₆H₁₂Br₂), ezért a szín eltűnik; a nagyobb C:H arány miatt kormozva ég. III.: A benzol gyűrűje delokalizált π-elektronokat tartalmaz; addíció helyett elektrofil szubsztitúcióra hajlamos, amely csak katalizátor (FeBr₃) jelenlétében megy végbe. Kormozó égése a magas (92,3%) széntartalom következménye.",
      keywords: ["telített", "addíció", "delokalizált", "szubsztitúció", "kormozó", "FeBr₃"],
      accept: ["I. alkán – nincs reakció; II. alkén – brómaddíció; III. benzol – aromás szubsztitúció katalizátorral"],
      explain: "A kísérlet egyben a telítettség kimutatása és az aromás jelleg bizonyítéka.",
      retry: "A bróm színének eltűnése addíciót jelent; a benzol ezt csak katalizátorral és szubsztitúcióként teszi meg."
    },
    {
      id: "sh-p5", type: "text",
      q: "Magyarázd lépésről lépésre, miért 2-brómpropán lesz a propén + HBr reakció főterméke! (Markovnyikov-szabály)",
      answer: "1. A HBr ionosan hasad: H⁺ + Br⁻. 2. A propén (CH₂=CH−CH₃) π-elektronjai megtámadják a H⁺-t. 3. Ha a H⁺ a terminális CH₂-re kerül (ahol két H van), akkor a középső szénen másodrendű karbocation, CH₃−C⁺H−CH₃ keletkezik. Ha a középső szénre kerülne, primer karbation keletkezne, ami sokkal kevésbé stabil. 4. A stabilabb másodrendű karbationhoz a Br⁻ gyorsan támad: CH₃−CHBr−CH₃. 5. Ezért a főtermék a 2-brómpropán, és nem az 1-brómpropán.",
      keywords: ["Markovnyikov", "karbocation", "másodrendű", "stabil", "2-brómpropán", "hidrogén"],
      explain: "A szabály mögötti ok a karbocation stabilitása: a több alkilcsoport által stabilizált ion alacsonyabb energiájú köztitermék.",
      retry: "Nézd meg, melyik szénre kerülve kapcsolódik kevesebb szén a pozitív töltésű atomhoz – az a kevésbé stabil."
    },
    {
      id: "sh-p6", type: "mcq",
      q: "Miért reagál a benzol inkább szubsztitúcióval, mint addícióval?",
      options: [
        "Mert nincsenek π-elektronjai.",
        "Mert az addíció megszüntetné a delokalizált aromás rendszert.",
        "Mert telített vegyület.",
        "Mert vízben jól oldódik."
      ],
      correct: 1,
      explain: "A benzol hat delokalizált π-elektronja stabil aromás rendszert alkot. A szubsztitúció során ez megmarad, az addíció viszont megszüntetné – ezért energetikailag kedvezőtlenebb.",
      retry: "Gondolj arra, mi történne a hat delokalizált elektronnal addíció közben."
    },
    {
      id: "sh-p7", type: "text",
      q: "Összetett szintézisfeladat: metánból kiindulva állíts elő PVC-t! Írd fel a lépéseket és a reakciótípusokat.",
      answer: "1. lépés – hőbontás: 2 CH₄ → C₂H₂ + 3 H₂ (nagy hőmérséklet; gyökös/thermikus bomlás). 2. lépés – HCl-addíció: HC≡CH + HCl → CH₂=CHCl (vinil-klorid; katalizátor, ionos/elektrofil addíció). 3. lépés – polimerizáció: n CH₂=CHCl → (–CH₂–CHCl–)ₙ (poli(vinil-klorid), gyökös láncpolimerizáció). Alternatív út: etén + Cl₂ → 1,2-diklóretán, majd HCl-lelépés (elimináció) → vinil-klorid. A PVC a halogéntartalmú szerves vegyületek témájában is szerepel (#/tananyag/halogen-tartalmu).",
      keywords: ["metán", "etin", "vinil-klorid", "PVC", "addíció", "polimerizáció", "3 lépés"],
      accept: ["2 CH4 → C2H2 + 3 H2; C2H2 + HCl → CH2=CHCl; n CH2=CHCl → PVC", "A vinil-klorid előállítható 1,2-diklóretánból eliminációval is"],
      explain: "A feladat összekapcsolja a krakkolást, az alkin-addíciót és a polimerizációt; a reakciótípusok megnevezése kötelező.",
      retry: "A metánból először etin lesz, abból HCl-addícióval vinil-klorid, abból polimerizációval PVC."
    },
    {
      id: "sh-p8", type: "text",
      q: "Magyarázd meg a kőolaj feldolgozásának elvi alapját, és mondd meg, mi a különbség a desztilláció és a krakkolás között!",
      answer: "A kőolaj különböző forráspontú szénhidrogének keveréke. Frakcionált desztillációval forráspont szerint választják el a gázt, a benzint, a kerozint, a dízelolajat és a pakurát – ez fizikai folyamat, új anyag nem keletkezik. A krakkolás ezzel szemben kémiai folyamat: hő és katalizátor hatására a hosszú láncú molekulák rövidebb alkánokká és alkénekké bomlanak, így növelve a benzin- és nyersanyag-hozamot. A reformálás (aromatizáció) szintén kémiai átalakulás, amely növeli az oktánszámot.",
      keywords: ["frakcionált desztilláció", "fizikai", "krakkolás", "kémiai", "alkán", "alkén", "oktánszám"],
      explain: "A vizsga gyakran kéri a fizikai és kémiai elválasztási/átalakítási módszerek megkülönböztetését.",
      retry: "A desztillációban a molekulák változatlanok maradnak, a krakkolásban szétbomlanak."
    },
    {
      id: "sh-p9", type: "mcq",
      q: "Melyik vegyületnek van cisz–transz izomere?",
      options: ["but-1-én", "2-metilpropén", "but-2-én", "propén"],
      correct: 2,
      explain: "A but-2-én mindkét kettős kötéses szénatomjához két különböző csoport (H és CH₃) kapcsolódik, ezért van cisz- és transz-alakja. A többinél az egyik kettős kötéses szén két azonos H-t hordoz.",
      retry: "A feltétel: mindkét kettős kötéses C-n két különböző ligandum legyen."
    },
    {
      id: "sh-p10", type: "text",
      q: "Hasonlítsd össze a benzol és a ciklohexán szerkezetét és reakciókészségét!",
      answer: "A ciklohexán (C₆H₁₂) telített, sp³ szénatomokból álló, nem sík gyűrű (szék/kád konformáció), csak σ-kötései vannak; reakciói a gyökös szubsztitúció és az égés. A benzol (C₆H₆) síkos, sp² szénatomokból álló gyűrű, minden C−C kötése azonos hosszú, hat delokalizált π-elektronja van. Ezért nem addícionál, hanem elektrofil szubsztitúcióval reagál (nitrálás, halogénezés katalizátorral), és kormozva ég a magas széntartalma miatt.",
      keywords: ["C₆H₁₂", "C₆H₆", "sp³", "sp²", "delokalizált", "szubsztitúció", "sík"],
      explain: "Ugyanannyi szénatom, de teljesen más elektronfelépítés és téralkat – ez a klasszikus emelt összehasonlítás.",
      retry: "A benzolban 6 π-elektron delokalizálódik, a ciklohexánban minden elektron kötésben van."
    },
    {
      id: "sh-p11", type: "text",
      q: "Egy 0,50 mol etin telítéséhez mennyi hidrogén szükséges a teljes etánig? Számítsd ki, és indokold a mólarányt!",
      answer: "A hármas kötés két π-kötést tartalmaz, ezért két lépésben telítődik: HC≡CH + H₂ → CH₂=CH₂, majd CH₂=CH₂ + H₂ → CH₃−CH₃. Összesen C₂H₂ + 2 H₂ → C₂H₆, tehát a mólarány 1:2. n(H₂) = 2 · 0,50 mol = 1,00 mol, ami 25 °C-on 24,5 dm³ hidrogénnek felel meg.",
      keywords: ["1:2", "1,00 mol", "két π-kötés", "24,5 dm³"],
      accept: ["1 mol", "1,0 mol H₂", "24,5 dm³"],
      explain: "A két π-kötés miatt két molekula hidrogén kapcsolódik; a gáztérfogatot a 24,5 dm³/mol aránnyal számoljuk.",
      retry: "Egy hármas kötés két kettős kötésnek felel meg addíció szempontjából."
    }
  ],
  pretest: [
    {
      id: "sh-d1", type: "mcq",
      q: "Melyik vegyület telített?",
      options: ["etén", "etin", "bután", "benzol"],
      correct: 2,
      explain: "A butánnak csak egyszeres C−C kötései vannak; a benzol gyűrűje telítetlen (aromás).",
      retry: "Keress többszörös kötést vagy delokalizált rendszert."
    },
    {
      id: "sh-d2", type: "mcq",
      q: "Melyik reakció gyökös szubsztitúció?",
      options: [
        "etén + Br₂ → 1,2-dibrómetán",
        "metán + Cl₂ → klórmetán + HCl (fény)",
        "benzol + HNO₃ → nitrobenzol + H₂O",
        "n vinil-klorid → PVC"
      ],
      correct: 1,
      explain: "A metán klórozása fény hatására gyökös láncreakció, és egyben szubsztitúció. A brómaddíció és a nitrálás ionos/elektrofil, a PVC-képződés gyökös polimerizáció, tehát nem szubsztitúció.",
      retry: "A fény és a homolitikus Cl−Cl hasadás a gyökös mechanizmus jele."
    },
    {
      id: "sh-d3", type: "mcq",
      q: "Mi lesz a propén + HBr főterméke?",
      options: ["1-brómpropán", "2-brómpropán", "1,2-dibrómpropán", "propán"],
      correct: 1,
      explain: "Markovnyikov-szabály szerint a hidrogén a terminális szénre, a bróm a középsőre kerül: 2-brómpropán.",
      retry: "A H oda megy, ahol több H van; a stabilabb másodrendű karbocation határoz."
    },
    {
      id: "sh-d4", type: "text",
      q: "Mi a különbség a krakkolás és a frakcionált desztilláció között?",
      answer: "A frakcionált desztilláció fizikai elválasztás forráspont alapján, új anyag nem keletkezik. A krakkolás kémiai bomlás: hő és katalizátor hatására hosszú láncú szénhidrogénekből rövidebb alkánok és alkének keletkeznek.",
      keywords: ["fizikai", "kémiai", "forráspont", "bomlás", "alkén"]
    },
    {
      id: "sh-d5", type: "text",
      q: "Miért szubsztituál a benzol, és miért nem addícionál?",
      answer: "A benzolban hat delokalizált π-elektron stabil aromás rendszert alkot. A szubsztitúció során ez a rendszer megmarad, míg az addíció megszüntetné, ami energiaveszteséget jelentene.",
      keywords: ["delokalizált", "aromás", "szubsztitúció", "addíció", "stabil"]
    }
  ],
  recall: [
    { id: "sh-r1", lessonId: "szenhidrogenek-l1", q: "Mi az alkánok és a cikloalkánok általános összegképlete?", a: "Alkán: CₙH₂ₙ₊₂; cikloalkán: CₙH₂ₙ", accept: ["CnH2n+2", "CₙH₂ₙ₊₂", "CnH2n", "CₙH₂ₙ"] },
    { id: "sh-r2", lessonId: "szenhidrogenek-l1", q: "Hány izomerje van a C₆H₁₄-nek?", a: "5", accept: ["5", "öt"] },
    { id: "sh-r3", lessonId: "szenhidrogenek-l2", q: "Melyik két termék keletkezhet krakkoláskor?", a: "Rövidebb láncú alkán és alkén (pl. C₁₆H₃₄ → C₈H₁₈ + C₈H₁₆)", accept: ["alkán és alkén", "C8H18 + C8H16"] },
    { id: "sh-r4", lessonId: "szenhidrogenek-l2", q: "Mennyi oxigén kell 1 mol metán égéséhez?", a: "2 mol O₂: CH₄ + 2 O₂ → CO₂ + 2 H₂O", accept: ["2 mol", "2"] },
    { id: "sh-r5", lessonId: "szenhidrogenek-l3", q: "Mi a Markovnyikov-szabály röviden?", a: "A hidrogén a hidrogénben gazdagabb szénre kerül; a stabilabb karbocation keletkezik.", accept: ["hidrogénben gazdagabb", "karbocation", "2-brómpropán"] },
    { id: "sh-r6", lessonId: "szenhidrogenek-l4", q: "Mi a konjugált kettős kötés?", a: "Két kettős kötés, amelyeket egyetlen σ-kötés választ el; delokalizált π-elektronokkal.", accept: ["egy σ-kötés", "delokalizáció", "buta-1,3-dién"] },
    { id: "sh-r7", lessonId: "szenhidrogenek-l5", q: "Mekkora a kötésszög az etinben, és hogyan állítható elő laborban?", a: "180° (lineáris); CaC₂ + 2 H₂O → C₂H₂ + Ca(OH)₂", accept: ["180°", "180 fok", "CaC2", "kalcium-karbid"] },
    { id: "sh-r8", lessonId: "szenhidrogenek-l6", q: "Hány delokalizált π-elektronja van a benzolnak és a naftalinnak?", a: "Benzol: 6; naftalin: 10.", accept: ["6 és 10", "benzol 6, naftalin 10"] }
  ]
};
