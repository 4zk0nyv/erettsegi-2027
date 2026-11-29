/* Források: helyi forrás (2.0: nem mellékelt) (2.6 A széncsoport);
   helyi forrás (2.0: nem mellékelt); emelt_erettsegi_alapegyenletek.pdf;
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0-ban nem mellékelt);
   helyi forrás (2.0: nem mellékelt) */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["szen-csoport"] = {
  intro: "<p>A szén két arca: a gyémánt a keménység és a szigetelés mintája, a grafit a vezetésé. Ugyanaz az elem, mégis teljesen eltérő anyagok — a különbség tisztán szerkezeti. A szén-oxidok, a karbonátok és a szilícium révén ez a témakör köti össze a kristálytant, a sav-bázis kémiát és a klímát.</p>",
  meta: {
    level: "emelt",
    estimatedMinutes: 160,
    objectives: [
      "A szén allotrópjainak szerkezetéből levezetni a keménységet, a vezetőképességet és a felhasználást.",
      "Összehasonlítani a CO és a CO₂ tulajdonságait, keletkezését és élettani hatását.",
      "A karbonátok és hidrogén-karbonátok reakcióit savval és hővel felírni, tömegeket számolni.",
      "Elmagyarázni a karbonát-egyensúlyt, a vízkeménységet és a cseppkőképződést.",
      "A szilícium, a SiO₂, az üveg és a félvezetők szerkezetét tulajdonságaikhoz kapcsolni."
    ],
    prerequisites: [
      { id: "atomszerkezet", title: "Atomszerkezet", why: "A vegyértékelektronok és a párosítatlan elektronok." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A hibridizáció, a rácstípusok, a delokalizált elektronok." },
      { id: "molekulak", title: "Molekulák, összetett ionok", why: "A VSEPR-téralkat és a polaritás." },
      { id: "ph", title: "Kémhatás, pH", why: "A szénsav kétlépéses disszociációja és a hidrolízis." },
      { id: "egyensuly", title: "Kémiai egyensúly", why: "A karbonát-egyensúly és a CO₂-oldódás." }
    ],
    overview: [
      "Szén-allotrópok: gyémánt, grafit, fullerén, grafén.",
      "CO és CO₂: szerkezet, élettani hatás, kimutatás.",
      "Szénsav, karbonátok, hidrogén-karbonátok, mészkő, szódabikarbóna.",
      "Karbonát-egyensúly, kemény víz, cseppkő és vízkő.",
      "CO₂-körforgás és üvegházhatás.",
      "Szilícium, SiO₂, üveg, szilikátok, félvezetők."
    ],
    route: [
      "1. A szén allotrópjai – szerkezet és tulajdonság",
      "2. Szén-monoxid és szén-dioxid",
      "3. Szénsav, karbonátok, hidrogén-karbonátok",
      "4. Karbonát-egyensúly, kemény víz, CO₂-körforgás",
      "5. Szilícium, SiO₂, üveg és félvezetők"
    ],
    sources: [
      { label: "Hivatalos követelmény, 2.6", path: "helyi forrás (2.0: nem mellékelt)", covers: "Teljes témakör: 2.6.1 Szén, 2.6.2 A szén vegyületei, 2.6.3–2.6.4 Szilícium." },
      { label: "Hivatalos követelmény (PDF), 2.6", path: "helyi forrás (2.0: nem mellékelt)", covers: "Középszintű és emelt követelmények elkülönítése." },
      { label: "Szervetlen kémia 11", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szén-oxidok, karbonátok, szilícium-dioxid." },
      { label: "Emelt érettségi alapegyenletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Karbonátok és redoxi alapegyenletek." },
      { label: "Széncsoport – Köteles István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szén allotrópjai, CO/CO₂, karbonátok, szilícium." },
      { label: "Szóbeli tételek, nemfémek 37–48", path: "", covers: "Szén- és szilíciumtémájú szóbeli tételek." },
      { label: "Kísérletek emelt érettségihez", path: "helyi forrás (2.0: nem mellékelt)", covers: "CO₂ és karbonát kísérletei." }
    ]
  },
  sections: [
    {
      id: "szen-csoport-l1",
      title: "A szén allotrópjai: szerkezet és tulajdonság",
      minutes: 27,
      objectives: [
        "A gyémánt és a grafit szerkezetéből magyarázni a keménységet és a vezetőképességet.",
        "Leírni a fullerén és a grafén szerkezetét.",
        "Felírni a szén legfontosabb redoxireakcióit."
      ],
      prerequisites: ["atomszerkezet – vegyértékelektronok", "kemiai-kotesek – atom- és molekuláris rács"],
      html: `
        <p>A szén atomja <b>[He] 2s² 2p²</b>, négy vegyértékelektronnal. Gerjesztett állapotban négy párosítatlan elektronja lesz, ezért <b>négyes vegyértékű</b>: képes láncokat, gyűrűket és térhálót alkotni. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény szerint a szén <b>allotróp módosulatait</b> és a grafit, illetve gyémánt <b>halmazszerkezetét</b> kell érteni — ez a témakör leggyakoribb indoklási feladata.</p>
        <h4>Gyémánt</h4>
        <p>Minden szénatom <b>sp³-hibridizált</b>, tetraéderesen négy másik szénatomhoz kötődik kovalens kötéssel. Az egész kristály egyetlen hatalmas <b>atomrács</b>. Nincsenek szabad elektronok, ezért <b>nem vezet</b> elektromos áramot; a rendkívül erős, irányított kötések miatt a <b>legkeményebb</b> ismert ásvány. Színtelen, átlátszó, kiváló hővezető. Felhasználása: vágó- és csiszolószerszámok, ékszer.</p>
        <h4>Grafit</h4>
        <p>Minden szénatom <b>sp²-hibridizált</b>: három szomszédjával síkban, hatszögletű hálózatot alkot. A negyedik elektron <b>delokalizált</b>, a rétegek fölött és alatt mozog. A rétegeket csak gyenge diszperziós kölcsönhatás tartja össze, ezért a grafit <b>puha, csúszós</b> (kenőanyag, ceruza) és <b>a rétegek síkjában vezet</b> (elektród, szénkefe). Fekete, fémes fényű, vízben oldhatatlan.</p>
        <div class="callout"><b>Szerkezet → tulajdonság:</b> gyémánt = térhálós kovalens kötések → kemény, szigetelő. Grafit = erős kötések a rétegen belül, gyenge kötések közöttük + delokalizált elektronok → puha, vezető. Ugyanaz a kémiai elem, mégis két külön anyag.</div>
        <h4>Emelt többlet: fullerén és grafén <span class="badge badge-brand">EMELT</span></h4>
        <p>A <b>fullerén</b> (pl. C₆₀) zárt, labdaszerű molekula: 12 ötszög és 20 hatszög alkotja (cickafark-labda). Molekuláris rácsot alkot, ezért a grafitnál sokkal jobban oldódik szerves oldószerekben (pl. toluol). Alkáli fémekkel dópelve <b>szupravezető</b> tulajdonságot mutathat — a hivatalos követelmény a fullerén molekula- és halmazszerkezetét kéri. A <b>grafén</b> a grafit egyetlen atomvastagságú rétege: kivételes mechanikai szilárdságú, kiváló hő- és elektromos vezető; a belőle tekert <b>szénnanocsövek</b> szintén az alkalmazott kémia fontos anyagai.</p>
        <h4>A szén reakciói – redoxi szerepek</h4>
        <div class="formula-block">
          C + O₂ → CO₂ &nbsp; (tökéletes égés)<br>
          2 C + O₂ → 2 CO &nbsp; (nem tökéletes égés)<br>
          C + CO₂ ⇌ 2 CO &nbsp; (Boudouard-egyensúly, magas hőmérsékleten)<br>
          C + H₂O(g) → CO + H₂ &nbsp; (vízgáz)<br>
          2 Fe₂O₃ + 3 C → 4 Fe + 3 CO₂↑<br>
          Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂ &nbsp; (kohó fő reakciója)
        </div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény külön kéri a szén vas(III)-oxiddal és más fém-oxidokkal való reakciójának egyenletét. A szén itt <b>redukálószer</b>: a fém oxidációs száma +3-ról 0-ra csökken, a szén 0-ról +2-re vagy +4-re nő. A kohóban a tényleges redukálószer nagyrészt a CO, amely a szénből keletkezik.</p>
        <h4>Kidolgozott példa – szén oxidációja</h4>
        <p>12 g szén mennyi CO₂-t ad teljes égéskor, és hány dm³-et ér ez 25 °C-on?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(C) = 12 g; M(C) = 12 g/mol; M(CO₂) = 44 g/mol; V<sub>m</sub> = 24,5 dm³/mol.</div>
          <div><b>Összefüggés:</b> C + O₂ → CO₂ (1 : 1 arány).</div>
          <div><b>Behelyettesítés:</b> n(C) = 12/12 = 1,00 mol, tehát n(CO₂) = 1,00 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol · g/mol = g; mol · dm³/mol = dm³.</div>
          <div><b>Számítás:</b> m(CO₂) = 1,00 · 44 = 44 g; V(CO₂) = 1,00 · 24,5 = 24,5 dm³.</div>
          <div><b>Értelmezés:</b> a szén égésekor a környezetbe kerülő CO₂ tömege több mint háromszöröse a szén tömegének, mert az oxigén is beépül.</div>
        </div>
        <p>Kapcsolódás: <a href="#/tananyag/kemiai-kotesek">kristályrácsok</a> és a CO₂-körforgás (4. lecke).</p>
      `,
      commonMistakes: [
        { mistake: "A gyémántot azért tartják jó vezetőnek, mert minden elektronja kötésben van.", why: "Pontosan ezért NEM vezet: nincs szabad, mozgó elektron. A grafit delokalizált elektronjai vezetnek." },
        { mistake: "A grafitrétegeket erős kovalens kötésnek tartják.", why: "A rétegeket gyenge diszperziós kölcsönhatás köti össze — innen a puhaság." },
        { mistake: "A C + CO₂ → 2 CO reakciót exotermnek írják le.", why: "Endoterm, magas hőmérsékletet igényel (Boudouard-egyensúly)." }
      ],
      summary: [
        "A gyémánt sp³ atomrács: kemény, szigetelő, átlátszó.",
        "A grafit sp² réteges szerkezet: puha, vezető, delokalizált elektronokkal.",
        "A fullerén (C₆₀) molekuláris rácsú; a grafén egy atomréteg grafit.",
        "A szén égésekor CO₂ vagy CO keletkezik; fém-oxidokkal redukálószer.",
        "12 g szén teljes égésekor 44 g, 25 °C-on 24,5 dm³ CO₂ keletkezik."
      ],
      selfCheck: [
        "Miért kemény a gyémánt?",
        "Miért vezet áramot a grafit, de nem a gyémánt?",
        "Mekkora a C₆₀ molekula és milyen rácsot alkot?",
        "Melyik reakcióban redukálószer a szén?"
      ],
      sources: [
        { label: "Követelmény 2.6.1", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szén allotrópjai, halmazszerkezet, reakciók fém-oxidokkal." },
        { label: "Széncsoport – Köteles István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gyémánt, grafit, fullerén." }
      ]
    },
    {
      id: "szen-csoport-l2",
      title: "Szén-monoxid és szén-dioxid",
      minutes: 27,
      objectives: [
        "Összehasonlítani a CO és CO₂ szerkezetét, polaritását és oldhatóságát.",
        "Leírni a keletkezésüket és élettani hatásukat.",
        "Elmagyarázni a CO₂ kimutatását és a szárazjeget."
      ],
      prerequisites: ["szen-csoport-l1 – szén égése", "molekulak – VSEPR és polaritás"],
      html: `
        <h4>Szén-monoxid (CO)</h4>
        <p>A CO molekulában a szén és az oxigén <b>hármas kötéssel</b> kapcsolódik, egy-egy nemkötő elektronpárral. A két atom elektronegativitása eltér, ezért a molekulának van egy <b>kis dipélusa</b> — de sokkal kisebb, mint a vízé vagy a SO₂-é. Emiatt a CO <b>rosszul oldódik vízben</b>, és nincs hidrogénkötés sem. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény kifejezetten kéri a vízoldékonyság anyagszerkezeti magyarázatát.</p>
        <div class="formula-block">
          2 C + O₂ → 2 CO &nbsp; (nem tökéletes égés)<br>
          2 CO + O₂ → 2 CO₂ &nbsp; (kék lánggal ég)<br>
          Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂ &nbsp; (redukálószer a kohóban)<br>
          HCOOH → CO + H₂O &nbsp; (laborban, tömény H₂SO₄ hatására — bemutató)
        </div>
        <p>A CO <b>színtelen, szagtalan, mérgező gáz</b>, sűrűsége közel a levegőé (M = 28 g/mol). Élettani hatása: a hemoglobinhoz kb. 200-ször erősebben kötődik, mint az oxigén, így kiszorítja azt — <b>karboxihemoglobin</b> keletkezik, és a vér nem tud oxigént szállítani. A mérgezés jele lehet a fejfájás, szédülés, hányinger; <b>teendő: azonnal friss levegő, ablakok nyitása, GSM-hívás, oxigénellátás, orvosi ellátás</b>. A szag hiánya miatt a CO-t nem lehet emberi érzékszervekkel kimutatni — ezért kell CO-riasztó. A CO komplexképző is: fém-karbonilok keletkezhetnek belőle.</p>
        <div class="callout"><b>Gyakori hiba:</b> a CO-t „éghetetlennek” tartják, mert mérgező. A CO ég, kék lánggal CO₂-vé alakul — épp ezért veszélyes a rosszul szellőző helyiségben égő gázkészülék.</div>
        <h4>Szén-dioxid (CO₂)</h4>
        <p>A CO₂ molekulája <b>lineáris</b> (O=C=O, 180°), ezért a két kötés dipélusa kioltja egymást: a molekula <b>apoláris</b>. M = 44 g/mol, tehát <b>nehezebb a levegőnél</b>; színtelen, szagtalan, nem éghető, és nem is támogatja az égést (tűzoltó készülék). Vízben mérsékelten oldódik, mert reakcióba lép: <span class="formula">CO₂ + H₂O ⇌ H₂CO₃</span>.</p>
        <p><span class="badge badge-brand">EMELT</span> A CO₂ <b>szilárd halmazállapota a szárazjég</b>, amely kb. −78 °C-on közvetlenül szublimál (nem olvad normál nyomáson). A hivatalos követelmény kéri a forráspont és a kondenzálhatóság anyagszerkezeti magyarázatát: a lineáris, apoláris molekulák között csak gyenge diszperziós kölcsönhatás van, ezért alacsony a szublimációs hőmérséklet. Ugyanakkor a CO₂ <b>IR-aktív</b>: bár apoláris, az aszimmetrikus nyúlás és a hajlás megváltoztatja a dipélusát, ezért elnyeli a infravörös sugarakat — ez az üvegházhatás molekuláris oka (4. lecke).</p>
        <div class="formula-block">
          CaCO₃ + 2 HCl → CaCl₂ + CO₂↑ + H₂O &nbsp; (laboratóriumi előállítás)<br>
          CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O &nbsp; (kimutatás meszes vízzel)<br>
          CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂ &nbsp; (felesleges CO₂-re oldódik)<br>
          CO₂ + 2 NaOH → Na₂CO₃ + H₂O
        </div>
        <p><b>Élettani hatás:</b> belélegezve 3–5% CO₂ fokozza a légzést, 10% felett eszméletlenséget okozhat. A szokásos levegő CO₂-tartalma kb. 0,04% (400 ppm körül). A szódavízben oldott CO₂ szénéssav képzésén keresztül savanyú ízt ad.</p>
        <h4>Kidolgozott példa – CO₂ térfogata mészkőből</h4>
        <p>25 g mészkőből (tiszta CaCO₃-nak tekintve) mennyi CO₂ keletkezik sósavval 25 °C-on?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(CaCO₃) = 25 g; M(CaCO₃) = 100 g/mol; V<sub>m</sub> = 24,5 dm³/mol.</div>
          <div><b>Összefüggés:</b> CaCO₃ + 2 HCl → CaCl₂ + CO₂ + H₂O (1 : 1 arány a CO₂-re).</div>
          <div><b>Behelyettesítés:</b> n(CaCO₃) = 25/100 = 0,250 mol; n(CO₂) = 0,250 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> g/(g/mol) = mol; mol · dm³/mol = dm³.</div>
          <div><b>Számítás, kerekítés:</b> V = 0,250 · 24,5 = 6,125 dm³ ≈ <b>6,1 dm³</b>.</div>
          <div><b>Értelmezés:</b> a felszabaduló gáz a meszes vizet előbb zavarosítja, majd feleslegben újra tisztára oldja.</div>
        </div>
        <p>Kapcsolódás: <a href="#/tananyag/oxigencsoport">SO₂ összehasonlítása</a> és a körforgás (4. lecke).</p>
      `,
      commonMistakes: [
        { mistake: "A CO₂-t polárisnak tartják, mert két poláris kötése van.", why: "A lineáris szerkezet miatt a két kötési dipélus kioltja egymást; a molekula apoláris." },
        { mistake: "A CO-t éghetetlennek hiszik.", why: "A CO ég: 2 CO + O₂ → 2 CO₂, kék lánggal." },
        { mistake: "A meszes víz zavarosodását a CO₂ után is változatlannak írják.", why: "Felesleges CO₂ hatására a CaCO₃ Ca(HCO₃)₂-vé oldódik, az oldat újra tiszta lesz." }
      ],
      summary: [
        "A CO hármas kötésű, kis dipélusú, rosszul oldódó, mérgező gáz; ég és redukál.",
        "A CO a hemoglobinhoz kb. 200-ször erősebben kötődik, mint az O₂.",
        "A CO₂ lineáris, apoláris, levegőnél nehezebb, nem éghető; szilárd formája a szárazjég.",
        "CO₂ kimutatása: meszes víz → fehér CaCO₃ csapadék; feleslegben feloldódik.",
        "25 g CaCO₃ + HCl → 0,25 mol, 25 °C-on 6,1 dm³ CO₂."
      ],
      selfCheck: [
        "Miért oldódik rosszul a CO a vízben?",
        "Miért apoláris a CO₂?",
        "Mi történik CO-mérgezéskor a hemoglobinnal?",
        "Miért zavarosodik meg a meszes víz CO₂-re?"
      ],
      sources: [
        { label: "Követelmény 2.6.2.1–2.6.2.2", path: "helyi forrás (2.0: nem mellékelt)", covers: "CO és CO₂ szerkezete, tulajdonságai, élettani hatás, kimutatás." },
        { label: "Kísérletek emelt érettségihez", path: "helyi forrás (2.0: nem mellékelt)", covers: "CO₂ előállítása és kimutatása." }
      ]
    },
    {
      id: "szen-csoport-l3",
      title: "Szénsav, karbonátok és hidrogén-karbonátok",
      minutes: 27,
      objectives: [
        "A szénsav kétlépéses disszociációját és bomlékonyságát leírni.",
        "A karbonátok és hidrogén-karbonátok reakcióját savval és hővel felírni.",
        "Kiszámolni a karbonátból felszabaduló CO₂ tömegét és térfogatát."
      ],
      prerequisites: ["szen-csoport-l2 – CO₂ vízben oldódása", "ph – gyenge savak, hidrolízis"],
      html: `
        <p>A <b>szénsav</b> (H₂CO₃) a CO₂ vízben oldódásakor keletkezik, de rendkívül <b>bomlékony</b>: legnagyobb része azonnal visszaalakul CO₂-vé és vízzé. Ezért a szénsavas italok nyomás alatt tartják a CO₂-t, és ezért pezsegnek fel nyitáskor. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény kéri a <b>kétlépéses disszociációt</b>:</p>
        <div class="formula-block">
          CO₂ + H₂O ⇌ H₂CO₃<br>
          H₂CO₃ + H₂O ⇌ H₃O⁺ + HCO₃⁻<br>
          HCO₃⁻ + H₂O ⇌ H₃O⁺ + CO₃²⁻
        </div>
        <h4>Karbonátok</h4>
        <p>A <b>karbonátok</b> a CO₃²⁻-iont, a <b>hidrogén-karbonátok</b> a HCO₃⁻-iont tartalmazzák. A karbonátion <b>sík trigonális</b>, delokalizált kötésekkel (hasonlóan a NO₃⁻-hez). Fontosabb képviselők:</p>
        <table class="mini-table">
          <tr><th>Vegyület</th><th>Képlet</th><th>Köznévi név</th><th>Tulajdonság / felhasználás</th></tr>
          <tr><td>nátrium-karbonát</td><td>Na₂CO₃</td><td>szóda, sziksó</td><td>fehér, vízben oldódik; mosószer, üveggyártás</td></tr>
          <tr><td>nátrium-hidrogén-karbonát</td><td>NaHCO₃</td><td>szódabikarbóna</td><td>fehér por, mérsékelten oldódik; sütőpor, gyomorsavcsökkentő</td></tr>
          <tr><td>kalcium-karbonát</td><td>CaCO₃</td><td>mészkő, márvány</td><td>fehér, vízben oldhatatlan; építőanyag, cement</td></tr>
          <tr><td>magnézium-karbonát</td><td>MgCO₃</td><td>magneszit</td><td>fehér, oldhatatlan</td></tr>
          <tr><td>dolomit</td><td>CaMg(CO₃)₂</td><td>dolomitkő</td><td>fehér/szürke, építőanyag</td></tr>
        </table>
        <h4>Reakciók savval és hővel</h4>
        <p>Minden karbonát és hidrogén-karbonát <b>savval CO₂-t fejleszt</b> — ez a karbonátion kimutatása. A hivatalos követelmény a szóda savreakcióit külön kiemeli:</p>
        <div class="formula-block">
          CO₃²⁻ + 2 H⁺ → CO₂↑ + H₂O &nbsp; (két lépésben: HCO₃⁻-en keresztül)<br>
          HCO₃⁻ + H⁺ → CO₂↑ + H₂O<br>
          Na₂CO₃ + 2 HCl → 2 NaCl + CO₂↑ + H₂O<br>
          NaHCO₃ + HCl → NaCl + CO₂↑ + H₂O<br>
          CaCO₃ → CaO + CO₂↑ &nbsp; (mészégetés, kb. 900 °C)<br>
          CaO + H₂O → Ca(OH)₂ &nbsp; (oltott mész, exoterm)<br>
          2 NaHCO₃ → Na₂CO₃ + CO₂↑ + H₂O &nbsp; (sütőpor)<br>
          MgCO₃ → MgO + CO₂↑
        </div>
        <div class="callout"><b>Emelt szinten túl:</b> a szódabikarbóna oldata <b>gyengén lúgos</b>, mert a HCO₃⁻ hidrolizál: <span class="formula">HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻</span>. Ugyanakkor a HCO₃⁻ savként is viselkedhet (amfiproticitás) — a hivatalos követelmény a lúgos hidrolízist és a termikus bomlást kéri.</div>
        <p>A <b>mészégetés</b> és az <b>oltás</b> az építőipar alapja: az égetett mész (CaO) vízzel oltott meszet (Ca(OH)₂) ad, ami levegőn a CO₂-vel újra CaCO₃-á alakul (kötés, carbonatáció).</p>
        <h4>Kidolgozott példa – szódabikarbóna tömegéből CO₂</h4>
        <p>16,8 g NaHCO₃-ot hevítünk. Mennyi CO₂ keletkezik, és mekkora térfogatot foglal el 25 °C-on?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(NaHCO₃) = 16,8 g; M(NaHCO₃) = 84 g/mol; M(CO₂) = 44 g/mol; V<sub>m</sub> = 24,5 dm³/mol.</div>
          <div><b>Összefüggés:</b> 2 NaHCO₃ → Na₂CO₃ + CO₂ + H₂O, tehát 2 mol só ad 1 mol CO₂-t.</div>
          <div><b>Rendezés:</b> n(NaHCO₃) = 16,8/84 = 0,200 mol.</div>
          <div><b>Behelyettesítés:</b> n(CO₂) = 0,200/2 = 0,100 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol · g/mol = g; mol · dm³/mol = dm³.</div>
          <div><b>Számítás:</b> m(CO₂) = 0,100 · 44 = 4,4 g; V(CO₂) = 0,100 · 24,5 = 2,45 dm³.</div>
          <div><b>Értelmezés:</b> a sütőpor épp ezzel a gázzal lazítja meg a tésztát; a keletkezett Na₂CO₃ lúgosabb, ezért a sütőport gyakran savanyú sóval (pl. NaH₂PO₄) keverik.</div>
        </div>
        <p>Kapcsolódás: <a href="#/tananyag/ph">hidrolízis</a> és az egyensúly (4. lecke).</p>
      `,
      commonMistakes: [
        { mistake: "A H₂CO₃-at erős savnak tartják.", why: "Gyenge sav, két lépésben disszociál, és ráadásul bomlékony." },
        { mistake: "A szódabikarbóna és a szóda képletét felcserélik.", why: "Szóda = Na₂CO₃; szódabikarbóna = NaHCO₃. Utóbbi egy mol hidrogént is tartalmaz." },
        { mistake: "A karbonát + sav reakciót 1:1 arányban írják le.", why: "A CO₃²⁻ két proton felvételével lesz CO₂: CO₃²⁻ + 2 H⁺ → CO₂ + H₂O." }
      ],
      summary: [
        "A H₂CO₃ gyenge, bomlékony sav; két lépésben disszociál.",
        "A karbonátok és hidrogén-karbonátok savval CO₂-t fejlesztenek.",
        "A szóda Na₂CO₃, a szódabikarbóna NaHCO₃; mindkettő fehér, oldódó só.",
        "A mészkő hevítéssel CaO-t ad, amely vízzel oltott meszet képez.",
        "16,8 g NaHCO₃ bomlásából 0,1 mol, 4,4 g, 25 °C-on 2,45 dm³ CO₂ keletkezik."
      ],
      selfCheck: [
        "Miért pezseg a szénsavas víz?",
        "Hány lépésben disszociál a H₂CO₃?",
        "Mi a különbség a szóda és a szódabikarbóna képlete között?",
        "Mi keletkezik a mészkő hevítésekor?"
      ],
      sources: [
        { label: "Követelmény 2.6.2.3", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szénsav, karbonátok, hidrogén-karbonátok, mészégetés, szódabikarbóna." },
        { label: "Széncsoport – Köteles István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Karbonátok reakciói." }
      ]
    },
    {
      id: "szen-csoport-l4",
      title: "Karbonát-egyensúly, kemény víz, CO₂-körforgás",
      minutes: 26,
      objectives: [
        "A karbonát-egyensúly alapján magyarázni a cseppkő és a vízkő képződését.",
        "Megkülönböztetni az állandó és a változó vízkeménységet.",
        "Leírni a CO₂-körforgást és az üvegházhatást."
      ],
      prerequisites: ["szen-csoport-l3 – karbonátok", "egyensuly – Le Chatelier-elv", "oxigencsoport – savas eső"],
      html: `
        <h4>A karbonát-egyensúly <span class="badge badge-brand">EMELT</span></h4>
        <p>A vízben oldott CO₂, a szénsav, a hidrogén-karbonát és a karbonátion <b>dinamikus egyensúlyban</b> van:</p>
        <div class="formula-block">CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ ⇌ 2 H⁺ + CO₃²⁻</div>
        <p>A mészkő oldódása és kiválása ugyanezen az egyensúlyon múlik:</p>
        <div class="formula-block">CaCO₃(szilárd) + CO₂ + H₂O ⇌ Ca(HCO₃)₂(oldatban)</div>
        <div class="step-list">
          <div><b>1.</b> Sok oldott CO₂ esetén az egyensúly jobbra tolódik: a mészkő <b>oldódik</b> Ca(HCO₃)₂ képzésével. Ez hozza létre a karsztbarlangokat.</div>
          <div><b>2.</b> Ha a CO₂ <b>távozik</b> (pl. csepegő vízben, melegítéskor), az egyensúly balra tolódik: CaCO₃ <b>válik ki</b>.</div>
          <div><b>3.</b> Barlangban ez adja a <b>cseppkövet</b> (sztalaktit, sztalagmit): a cseppből elszabaduló CO₂ után CaCO₃ marad, évente néhány tizedmillimétert növekedve.</div>
          <div><b>4.</b> A háztartásban ugyanez a <b>vízkő</b>: a kemény víz melegítésekor a Ca(HCO₃)₂ bomlik le, és CaCO₃ rakódik le a vízforralóra, bojlerre.</div>
        </div>
        <div class="formula-block">
          Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O &nbsp; (melegítéskor)
        </div>
        <h4>Vízkeménység</h4>
        <p>A <b>kemény víz</b> sok Ca²⁺ és Mg²⁺ iont tartalmaz. A hivatalos követelmény két fajtáját különbözteti meg:</p>
        <ul>
          <li><b>Változó (karbonátos) keménység:</b> Ca(HCO₃)₂, Mg(HCO₃)₂ okozza. <b>Forralással megszüntethető</b>, mert a hidrogén-karbonát bomlik le.</li>
          <li><b>Állandó (nem karbonátos) keménység:</b> CaSO₄, MgSO₄, CaCl₂, MgCl₂ okozza. Forralással <b>nem</b> távolítható el.</li>
        </ul>
        <p>Lágyítási módszerek: forralás (csak változó keménységnél), <b>csapadékképzés</b> szódával — <span class="formula">Ca²⁺ + CO₃²⁻ → CaCO₃↓</span> —, valamint <b>ioncsere</b> (zeolit vagy műgyanta: Ca²⁺-t Na⁺-ra cserél). <span class="badge badge-brand">EMELT</span> A hivatalos követelmény a lágyítási eljárások egyenleteit is kéri.</p>
        <h4>CO₂-körforgás és üvegházhatás</h4>
        <p>A szén-dioxid a <b>szénkörforgás</b> része: a növények fotoszintézise CO₂-t köt meg (<span class="formula">6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂</span>), az állatok légzése, a bomlás és az égés CO₂-t ad vissza. A tengerek hatalmas CO₂-tárolók: az oldott CO₂ egy része karbonát formájában mészhéjú élőlényekbe, üledékes kőzetekbe kerül. A fosszilis tüzelőanyagok égetése azonban <b>többlet CO₂-t</b> juttat a légkörbe, amin a természetes körforgás nem képes gyorsan egyensúlyozni.</p>
        <p><b>Üvegházhatás:</b> a légkör üvegházgázai (H₂O gőz, CO₂, CH₄, N₂O) beengedik a rövid hullámú napsugárzást, de <b>elnyelik a Föld által kibocsátott infravörös sugarakat</b>, és visszasugározzák egy részüket. <span class="badge badge-brand">EMELT</span> A CO₂ molekulája apoláris, mégis IR-aktív, mert rezgései közül a hajlás és az aszimmetrikus nyúlás pillanatnyi dipélust hoz létre — ezt a hivatalos követelmény „értse az üvegházhatást” címszó alatt kéri. A megnövekedett CO₂-koncentráció fokozza a hatást (globális felmelegedés).</p>
        <div class="callout"><b>Kapcsolódó jelenség:</b> az óceánok savanyodása. A több oldott CO₂ több H₂CO₃-ot, illetve H⁺-ot hoz létre, ami csökkenti a karbonátion koncentrációját — a mészhéjú élőlények (korallok, kagylók) nehezebben építenek CaCO₃-vázat.</div>
        <h4>Kidolgozott példa – vízkő tömeg</h4>
        <p>1,00 mol Ca(HCO₃)₂ bomlásakor mennyi CaCO₃ (M = 100 g/mol) válik ki, és mennyi CO₂ szabadul fel?</p>
        <div class="step-list">
          <div><b>Adatok:</b> n(Ca(HCO₃)₂) = 1,00 mol; M(CaCO₃) = 100 g/mol; M(CO₂) = 44 g/mol.</div>
          <div><b>Összefüggés:</b> Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O (1 : 1 : 1).</div>
          <div><b>Behelyettesítés:</b> n(CaCO₃) = 1,00 mol; n(CO₂) = 1,00 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol · g/mol = g.</div>
          <div><b>Számítás:</b> m(CaCO₃) = 100 g; m(CO₂) = 44 g.</div>
          <div><b>Értelmezés:</b> a kivált 100 g CaCO₃ a vízkő; a felszabaduló gáz visszakerülhet a levegőbe, vagy újra oldódhat a vízben.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A cseppkövet a víz elpárolgásának tulajdonítják.", why: "A fő ok a CO₂ eltávozása, ami az egyensúlyt a CaCO₃ kiválása felé tolja." },
        { mistake: "A változó keménységet forralással nem lehet megszüntetni.", why: "De igen: a Ca(HCO₃)₂ hőre CaCO₃-ra, CO₂-re és vízre bomlik le." },
        { mistake: "A CO₂ apolaritása miatt nem tudja elnyelni az infravöröst.", why: "A rezgő molekula pillanatnyi dipélusa IR-aktívvá teszi — ezért üvegházgáz." }
      ],
      summary: [
        "CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ ⇌ CO₃²⁻: a karbonát-egyensúly alapja.",
        "Sok CO₂ → mészkő oldódik (karszt); kevés CO₂ → CaCO₃ válik ki (cseppkő, vízkő).",
        "Változó keménység: hidrogén-karbonátok, forralással megszüntethető.",
        "Állandó keménység: szulfátok, kloridok; csapadékképzéssel vagy ioncserével lágyítható.",
        "A CO₂ IR-aktív rezgései révén üvegházgáz; a tengerek savanyodása is hozzá kapcsolódik."
      ],
      selfCheck: [
        "Miért oldódik a mészkő a CO₂-ben gazdag vízben?",
        "Hogyan keletkezik a cseppkő?",
        "Melyik vízkeménység szűntethető meg forralással?",
        "Miért üvegházgáz a CO₂, ha apoláris?"
      ],
      sources: [
        { label: "Követelmény 2.6.2.2–2.6.2.3", path: "helyi forrás (2.0: nem mellékelt)", covers: "Cseppkő, vízkő, vízkeménység, üvegházhatás." },
        { label: "Szóbeli tételek, nemfémek 37–48", path: "", covers: "Karsztjelenségek és környezeti kérdések." }
      ]
    },
    {
      id: "szen-csoport-l5",
      title: "Szilícium, SiO₂, üveg és félvezetők",
      minutes: 25,
      objectives: [
        "A szilícium és a SiO₂ rácstípusát a tulajdonságokhoz kapcsolni.",
        "Az üveg összetételét és amorf jellegét leírni.",
        "A félvezetői tulajdonságot és a szilikonokat emelt szinten értelmezni."
      ],
      prerequisites: ["szen-csoport-l1 – gyémántrács", "kemiai-kotesek – atomrács"],
      html: `
        <p>A szilícium a 14. csoport második eleme, <b>[Ne] 3s² 3p²</b> konfigurációval, négy vegyértékelektronnal. A földkéregben az oxigén után a <b>leggyakoribb elem</b> (kb. 28 tömeg%), de elemi állapotban <b>nem fordul elő</b> — mindig SiO₂-ben vagy szilikátokban (agyagásványok, feldspátok, zeolitok) található.</p>
        <h4>A szilícium</h4>
        <p>A szilícium <b>gyémánthoz hasonló atomrácsot</b> alkot: minden atom négyes koordinációban van. Szürke, rideg, fémfényű félfém. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény külön kiemeli a <b>félvezető sajátságot</b>: a tiszta Si vezetőképessége a fémek és a szigetelők között van, és szennyezők (dópantok, pl. P vagy B) adagolásával szabályozható — erre alapul a dióda, a tranzisztor és a napelem.</p>
        <div class="formula-block">
          SiO₂ + 2 C → Si + 2 CO↑ &nbsp; (ipari redukció, villamos kemence)<br>
          Si + 2 NaOH + H₂O → Na₂SiO₃ + 2 H₂↑ &nbsp; (lúggal reagál)
        </div>
        <p>A szilícium reakciókészsége közepes: szobahőmérsékleten szilárd, de lúgoldatban és HF-ben oldódik. Ötvözőanyagként (pl. acélba, alumíniumba) növeli a szilárdságot.</p>
        <h4>Szilícium-dioxid (SiO₂) – a kvarc</h4>
        <p>A SiO₂ <b>atomrácsos</b> vegyület: minden Si atom négy O-hoz, minden O két Si-hez kötődik, térhálós szerkezetben. <b>Nincsenek önálló SiO₂ molekulák</b> — a képlet csak az arányt fejezi ki. Ez a szerkezet magyarázza a magas olvadáspontot (kb. 1700 °C), a keménységet, a vízben való oldhatatlanságot és a kiváló hőállóságot. Élesen elkülönül a CO₂-től: az molekuláris rácsú, gáz halmazállapotú. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény kéri a kvarc rácstípusát, az UV-áteresztőképességet és a kis hőtágulást.</p>
        <p>A tiszta <b>kvarcüveg</b> átereszti az UV sugarakat (a közönséges üveg nem, mert vas-szennyezői elnyelik), és rendkívül kis a hőtágulása — ezért használják laboratóriumi lángcsövekhez, órákhoz, optikai eszközökhöz. A SiO₂ reakciói:</p>
        <div class="formula-block">
          SiO₂ + Na₂CO₃ → Na₂SiO₃ + CO₂↑ &nbsp; (ömlesztés szódával: vízüveg)<br>
          SiO₂ + 4 HF → SiF₄↑ + 2 H₂O &nbsp; (üvegmaratás — a HF rendkívül veszélyes, bemutató!)
        </div>
        <h4>Az üveg és a szilikátok</h4>
        <p>A közönséges <b>nátron–mész üveg</b> összetétele közelítőleg Na₂SiO₃ · CaSiO₃ · 4 SiO₂. Előállítása: homok, szóda és mész hevítése. Az üveg <b>amorf</b> (nincs hosszú távú rendezettség), ezért <b>nincs éles olvadáspontja</b>, hanem fokozatosan lágyul — ez teszi lehetővé a formázást, fúvást. A boroszilikát üveg (pl. Pyrex) hőállóbb. A vízüveg (Na₂SiO₃ oldata) ragasztó- és tűzálló bevonat.</p>
        <p><span class="badge badge-brand">EMELT</span> A <b>szilikonok</b> szerves–szervetlen polimerek, vázuk <b>−Si(R)₂−O−</b> sziloxánkötésekből áll. A Si−O kötés erős, a szerves oldalláncok (R) víztaszítóak: emiatt a szilikonolajok, -zsírok és -gumik hőállóak, hidrofóbok, rugalmasak — ezért használják őket kenőanyagként, tömítőanyagként, orvosi implantátumokként.</p>
        <div class="callout"><b>Gyakori hiba:</b> a SiO₂-t „molekuláris gáznak” írják le, mert a CO₂ is hasonló képletű. A SiO₂ <b>atomrácsos szilárd anyag</b>; a különbség a kötések irányítottságából és a Si nagyobb méretéből ered.</div>
        <h4>Kidolgozott példa – üveg összetétele</h4>
        <p>Egy üvegminta tömege 100 g, és 25 tömeg%-ban SiO₂-t, 10%-ban Na₂O-t, 10%-ban CaO-t tartalmaz (a fennmaradó rész egyéb adalék). Mennyi a SiO₂ anyagmennyisége?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(minta) = 100 g; w(SiO₂) = 0,25; M(SiO₂) = 28 + 2·16 = 60 g/mol.</div>
          <div><b>Összefüggés:</b> m(SiO₂) = w · m(minta); n = m/M.</div>
          <div><b>Behelyettesítés:</b> m(SiO₂) = 0,25 · 100 g = 25 g.</div>
          <div><b>Mértékegység-ellenőrzés:</b> g/(g/mol) = mol.</div>
          <div><b>Számítás, kerekítés:</b> n(SiO₂) = 25/60 = 0,417 mol ≈ <b>0,42 mol</b>.</div>
          <div><b>Értelmezés:</b> az üvegben a SiO₂ nincs molekulák formájában; az anyagmennyiség itt a képletre (SiO₂-egységre) vonatkozik.</div>
        </div>
        <p>Kapcsolódás: <a href="#/tananyag/kemiai-kotesek">rácstípusok</a>, <a href="#/tananyag/muanyagok">polimerek</a>.</p>
      `,
      commonMistakes: [
        { mistake: "A SiO₂-t gáznak írják le a CO₂ analógiájára.", why: "A SiO₂ atomrácsos szilárd; a CO₂ molekuláris gáz. A képletek hasonlósága megtévesztő." },
        { mistake: "Az üveget kristályos anyagnak tartják, ezért éles olvadáspontot adnak meg.", why: "Az üveg amorf, fokozatosan lágyul." },
        { mistake: "A szilíciumot fémek közé sorolják.", why: "Félfém: fémfényű, rideg, félvezető — tulajdonságai átmenetet képeznek." }
      ],
      summary: [
        "A szilícium elemi formában nem fordul elő; gyémánthoz hasonló atomrácsa van.",
        "Félvezető tulajdonsága dópantokkal szabályozható (dióda, tranzisztor, napelem).",
        "A SiO₂ (kvarc) atomrácsos, magas olvadáspontú, UV-áteresztő.",
        "Az üveg amorf, fokozatosan lágyul; összetétele Na₂SiO₃, CaSiO₃, SiO₂.",
        "A szilikonok Si−O−Si vázú, hőálló, víztaszító polimerek."
      ],
      selfCheck: [
        "Miért magas a SiO₂ olvadáspontja?",
        "Mi a különbség a CO₂ és a SiO₂ szerkezete között?",
        "Miért nincs az üvegnek éles olvadáspontja?",
        "Mi a szilikonok vázkötése?"
      ],
      sources: [
        { label: "Követelmény 2.6.3–2.6.4", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szilícium, SiO₂, üveg, szilikonok, félvezető." },
        { label: "Széncsoport – Köteles István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szilícium és szilíciumvegyületek." }
      ]
    }
  ],
  examTips: [
    "Szerkezetkérdésnél mindenképpen írd le a hibridizációt is: gyémánt sp³, grafit sp², CO₂ sp, karbonátion sp².",
    "A CO és CO₂ összehasonlításánál a polaritás mellett a méretet és az élettani hatást is említsd.",
    "A karbonát + sav reakcióban két proton kell: CO₃²⁻ + 2 H⁺ → CO₂ + H₂O; a hidrogén-karbonátnál csak egy.",
    "Vízkeménységnél mindig kérdezd meg: hidrogén-karbonát (forralható) vagy szulfát/klorid (nem forralható)?",
    "Cseppkő és vízkő: mindkettő a CO₂ távozásából eredő CaCO₃-kiválás — ezt egy mondatban lehet leírni.",
    "A SiO₂ atomrács, a CO₂ molekuláris rács: ha olvadáspontot kérnek, először a rácstípust nevezd meg.",
    "Számításoknál a CO₂ moláris tömege 44 g/mol; 25 °C-on 1 mol gáz 24,5 dm³."
  ],
  keyTerms: [
    { term: "allotrópia", def: "Ugyanazon elem több szerkezetű módosulata: gyémánt, grafit, fullerén, grafén." },
    { term: "atomrács", def: "Kovalens kötésekkel összekapcsolt térháló (gyémánt, SiO₂); kemény, magas olvadáspontú." },
    { term: "delokalizált elektron", def: "Több atomhoz tartozó elektron; a grafit rétegeiben és a CO₃²⁻-ionban is megjelenik." },
    { term: "fullerén", def: "Zárt, gömbölyű szénmolekula (C₆₀: 12 ötszög, 20 hatszög), molekuláris rácsot alkot." },
    { term: "grafén", def: "A grafit egy atomvastagságú rétege; kiváló vezető és rendkívül szilárd." },
    { term: "redukálószer", def: "Elektront leadó anyag; a szén és a CO a kohóban a vas(III)-oxidot redukálja." },
    { term: "szén-monoxid", def: "CO, színtelen, szagtalan, mérgező, kis dipélusú gáz; a hemoglobinhoz erősen kötődik." },
    { term: "szárazjég", def: "A CO₂ szilárd halmazállapota; normál nyomáson kb. −78 °C-on szublimál." },
    { term: "szénsav", def: "H₂CO₃, gyenge és bomlékony sav; két lépésben disszociál." },
    { term: "karbonát", def: "CO₃²⁻-iont tartalmazó só; savval CO₂-t fejleszt." },
    { term: "hidrogén-karbonát", def: "HCO₃⁻-iont tartalmazó só, pl. szódabikarbóna; hőre karbonáttá bomlik." },
    { term: "karbonát-egyensúly", def: "CO₂/H₂CO₃/HCO₃⁻/CO₃²⁻ kölcsönös átalakulása vizes oldatban." },
    { term: "vízkeménység", def: "A víz Ca²⁺- és Mg²⁺-iontartalma; változó (hidrogén-karbonátos) és állandó lehet." },
    { term: "üvegházhatás", def: "Az IR-aktív gázok (CO₂, CH₄, H₂O gőz) visszatartják a Föld hőveszteségét." },
    { term: "félvezető", def: "Köztes vezetőképességű anyag (Si), amelynek vezetése dópantokkal szabályozható." }
  ],
  flashcards: [
    { id: "sz-01", q: "Milyen hibridizáció van a gyémántban?", a: "sp³; minden szén négy másikhoz kötődik atomrácsban." },
    { id: "sz-02", q: "Miért vezet áramot a grafit?", a: "A sp² rétegekben delokalizált elektronok mozognak." },
    { id: "sz-03", q: "Mekkora a C₆₀ fullerén?", a: "60 szénatom, 12 ötszög és 20 hatszög, labda alakú molekula." },
    { id: "sz-04", q: "Mi a grafén?", a: "A grafit egyetlen atomrétege, kiváló vezető és nagyon erős." },
    { id: "sz-05", q: "Mikor keletkezik CO és mikor CO₂?", a: "Tökéletlen, illetve tökéletes égéskor." },
    { id: "sz-06", q: "Miért mérgező a CO?", a: "A hemoglobinhoz kb. 200-ször erősebben kötődik, mint az O₂." },
    { id: "sz-07", q: "Mi a teendő CO-mérgezés gyanúja esetén?", a: "Friss levegő, ablaknyitás, segítséghívás, oxigén, orvosi ellátás." },
    { id: "sz-08", q: "Milyen alakú és polaritású a CO₂?", a: "Lineáris, apoláris (a kötési dipélusok kioltják egymást)." },
    { id: "sz-09", q: "Mi a szárazjég?", a: "Szilárd CO₂, amely kb. −78 °C-on szublimál." },
    { id: "sz-10", q: "Hogyan mutatjuk ki a CO₂-t?", a: "Meszes vízzel: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O." },
    { id: "sz-11", q: "Miért tiszta újra a meszes víz túl sok CO₂-től?", a: "A CaCO₃ Ca(HCO₃)₂-vé oldódik." },
    { id: "sz-12", q: "Mi a szóda és a szódabikarbóna képlete?", a: "Na₂CO₃, illetve NaHCO₃." },
    { id: "sz-13", q: "Mi történik NaHCO₃ hevítésekor?", a: "2 NaHCO₃ → Na₂CO₃ + CO₂ + H₂O." },
    { id: "sz-14", q: "Hogyan keletkezik a cseppkő?", a: "A CO₂ eltávozásakor a Ca(HCO₃)₂-ból CaCO₃ válik ki." },
    { id: "sz-15", q: "Melyik vízkeménység forralható el?", a: "A változó (hidrogén-karbonátos) keménység." },
    { id: "sz-16", q: "Miért üvegházgáz a CO₂?", a: "Hajlási és aszimmetrikus nyúlási rezgései IR-aktívak." },
    { id: "sz-17", q: "Milyen rácstípusa van a SiO₂-nek?", a: "Atomrács; nincsenek önálló SiO₂ molekulák." },
    { id: "sz-18", q: "Miért lágyul fokozatosan az üveg?", a: "Amorf halmazszerkezete miatt nincs éles olvadáspontja." }
  ],
  experiments: [
    {
      id: "sz-exp1",
      title: "CO₂ előállítása mészkőből és kimutatása meszes vízzel",
      goal: "A karbonát és sav reakciójának, valamint a CO₂ kimutatásának megfigyelése.",
      tools: "Kémcső, mészkődarabok (vagy CaCO₃ por), híg sósav, meszes víz, gázvezető cső, védőszemüveg.",
      steps: [
        "Egy kémcsőbe mészkövet teszünk, és híg sósavat öntünk rá.",
        "A fejlődő gázt gázvezető csövön keresztül egy másik kémcsőben lévő tiszta meszes vízbe vezetjük.",
        "Figyeljük a meszes víz zavarosodását (CaCO₃ csapadék).",
        "A gázvezetést tovább folytatva figyeljük, hogy a csapadék újra feloldódik."
      ],
      observation: "Pezsgés, majd a meszes víz tejfehérre válik; hosszabb gázbevezetés után újra tiszta lesz.",
      explanation: "A CaCO₃ savval CO₂-t ad; a CO₂ a Ca(OH)₂-vel oldhatatlan CaCO₃-ot képez, amely felesleges CO₂ hatására oldódó Ca(HCO₃)₂-vé alakul.",
      equation: "CaCO₃ + 2 HCl → CaCl₂ + CO₂↑ + H₂O; CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O; CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂",
      variables: "Független: a bevezetett CO₂ mennyisége; függő: a csapadék megjelenése és eltűnése.",
      control: "Meszes víz CO₂ nélkül tiszta marad.",
      level: "labor",
      reqLink: "2.6.2.2 Szén-dioxid – kimutatás meszes vízzel, laboratóriumi előállítás",
      safety: "A híg sósav is maró: védőszemüveg kötelező, a gázt ne szívjuk be közvetlenül. Tanári felügyelet mellett dolgozzunk.",
      video: { search: "szén-dioxid előállítás mészkő sósav meszes víz kísérlet" }
    },
    {
      id: "sz-exp2",
      title: "Szódabikarbóna és szóda reakciója ecettel – gáztérfogat mérése",
      goal: "A hidrogén-karbonát és a karbonát savval való reakciójának összehasonlítása, a keletkező CO₂ mérése.",
      tools: "Két kis műanyag palack, két ballon, szódabikarbóna (NaHCO₃), szóda (Na₂CO₃), ecet (vagy citromsavoldat), mérleg, mérőkanál, védőszemüveg.",
      steps: [
        "A két palackba egyenlő tömegű (pl. 2,0–2,0 g) szódabikarbónát, illetve szódát teszünk.",
        "A ballonokba azonos térfogatú ecetet töltünk, és a palackok szájára húzzuk őket.",
        "Egyszerre felemeljük a ballonokat, hogy az ecet a porhoz jusson.",
        "Összehasonlítjuk a ballonok felfúvódását, és megmérjük a palackok tömegveszteségét."
      ],
      observation: "A szódabikarbóna gyorsan és erősen pezseg, a ballon gyorsan felfúvódik. A szóda is fejleszt CO₂-t, de a reakció két lépésben megy végbe, és azonos tömegre számolva több CO₂ szabadul fel.",
      explanation: "NaHCO₃ + CH₃COOH → CH₃COONa + CO₂ + H₂O, illetve Na₂CO₃ + 2 CH₃COOH → 2 CH₃COONa + CO₂ + H₂O. A hidrogén-karbonátnak csak egy proton kell, a karbonátnak kettő — ezért különbözik a reakció lefolyása.",
      equation: "HCO₃⁻ + H⁺ → CO₂↑ + H₂O; CO₃²⁻ + 2 H⁺ → CO₂↑ + H₂O",
      variables: "Független: a só fajtája; függő: a keletkező gáz térfogata és a tömegveszteség.",
      control: "Azonos tömegű só, azonos térfogatú és koncentrációjú ecet, azonos hőmérséklet.",
      level: "otthon",
      reqLink: "2.6.2.3 Szénsav sói – karbonátok és hidrogén-karbonátok reakciója savval",
      safety: "Csak háztartási szódabikarbóna, szóda és ecet használható. A keletkező CO₂ miatt ne zárt, kemény edényben dolgozzunk — a ballon nyomáskiegyenlítést biztosít. Védőszemüveg ajánlott.",
      video: { search: "szódabikarbóna ecet ballon kísérlet szén-dioxid" }
    },
    {
      id: "sz-exp3",
      title: "Kvarc ömlesztése szódával – vízüveg keletkezése",
      goal: "A SiO₂ és a szóda magas hőmérsékletű reakciójának, valamint az üveg amorf jellegének bemutatása.",
      tools: "Elszívófülke vagy jól szellőztetett tér, magas hőmérsékletű kemence (kb. 1000 °C), tűzálló tégely, finomra őrölt kvarchomok, Na₂CO₃, védőfelszerelés, hőálló szerszámok.",
      steps: [
        "A tanár a kvarchomokot és a szódát tűzálló tégelyben összekeveri.",
        "A keveréket kb. 1000 °C-ra hevíti, amíg megolvad és CO₂ távozik.",
        "Az olvadékot lehűti: üveges, amorf anyag keletkezik.",
        "Egy részét vízben oldja: a vízüveg (Na₂SiO₃ oldata) viszkózus folyadékot ad."
      ],
      observation: "Az olvadék lehűlés után áttetsző, törést felületén üveges fényű; a vízben oldott rész szappanszerű, viszkózus oldat.",
      explanation: "A szóda szétbontja a SiO₂ térhálóját: SiO₂ + Na₂CO₃ → Na₂SiO₃ + CO₂. A gyors hűlés megakadályozza a kristályosodást, ezért amorf üveg keletkezik.",
      equation: "SiO₂ + Na₂CO₃ → Na₂SiO₃ + CO₂↑",
      variables: "Független: a keverék aránya és a hőmérséklet; függő: az olvadék viszkozitása és a vízüveg oldhatósága.",
      control: "Tiszta kvarc önmagában szóda nélkül nem olvad ilyen alacsony hőmérsékleten.",
      level: "bemutato",
      reqLink: "2.6.4.1 Szilícium-dioxid – ömlesztés szódával, vízüvegképződés",
      safety: "Az olvadt anyag és a kemence több száz fokos, a szóda pora irritáló. A bemutatót kizárólag tanár végezheti hőálló védőfelszerelésben, elszívás mellett. Otthon SEMMILYEN körülmények között nem végezhető! A HF-es üvegmaratás szintén csak bemutatóban megengedett.",
      video: { search: "kvarc szóda ömlesztés vízüveg kísérlet bemutató" }
    }
  ],
  practice: [
    {
      id: "sz-p1", type: "mcq",
      q: "Miért kemény a gyémánt?",
      options: ["Erős ionkötések miatt", "Térhálós kovalens atomrács miatt", "Hidrogénkötések miatt", "Fémes kötés miatt"],
      correct: 1,
      explain: "A gyémántban minden szén négy kovalens kötéssel kapcsolódik atomrácsban; ezért rendkívül kemény.",
      retry: "Gondolj a sp³ hibridizációra."
    },
    {
      id: "sz-p2", type: "mcq",
      q: "Melyik molekula apoláris?",
      options: ["H₂O", "SO₂", "CO₂", "NH₃"],
      correct: 2,
      explain: "A CO₂ lineáris, ezért a két kötési dipélus kioltja egymást; a többi molekula hajlott/piramises, így poláris.",
      retry: "Rajzold fel a molekulák alakját!"
    },
    {
      id: "sz-p3", type: "numeric",
      q: "Hány dm³ CO₂ keletkezik 20 g CaCO₃ sósavas oldásakor 25 °C-on? (M(CaCO₃) = 100 g/mol; Vm = 24,5 dm³/mol.)",
      answer: 4.9, unit: "dm³", tolerance: 0.1,
      steps: [
        "Adatok: m(CaCO₃) = 20 g; M(CaCO₃) = 100 g/mol; Vm = 24,5 dm³/mol.",
        "Összefüggés: CaCO₃ + 2 HCl → CaCl₂ + CO₂ + H₂O (1 : 1).",
        "Rendezés: n(CaCO₃) = 20/100 = 0,20 mol.",
        "Behelyettesítés: n(CO₂) = 0,20 mol.",
        "Mértékegység-ellenőrzés: mol · dm³/mol = dm³.",
        "Számítás: V = 0,20 · 24,5 = 4,9 dm³.",
        "Értelmezés: a gáz a meszes vizet zavarosítja."
      ],
      explain: "Egy mol CaCO₃ egy mol CO₂-t ad.",
      retry: "Először a CaCO₃ anyagmennyiségét számold ki."
    },
    {
      id: "sz-p4", type: "mcq",
      q: "Mi történik, ha túl sok CO₂-t vezetünk meszes vízbe?",
      options: ["A csapadék megmarad", "A csapadék feloldódik", "A víz lúgosabb lesz", "CaO keletkezik"],
      correct: 1,
      explain: "A CaCO₃ felesleges CO₂ hatására oldódó Ca(HCO₃)₂-vé alakul.",
      retry: "A hidrogén-karbonátok oldhatók."
    },
    {
      id: "sz-p5", type: "text",
      q: "Egy kísérletben két kémcsőben meszes vizet vizsgálunk. Az egyikbe kevés CO₂-t, a másikba hosszabb ideig sok CO₂-t vezetünk. Az első zavaros marad, a másik előbb zavarosodik, majd újra tiszta lesz. Magyarázd meg a megfigyeléseket egyenletekkel!",
      answer: "Kevés CO₂ esetén a CO₂ a meszes vízzel reagál: CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O, ezért fehér csapadék (zavarosodás) keletkezik. Több CO₂ esetén a keletkezett CaCO₃ tovább reagál: CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂. A kalcium-hidrogén-karbonát vízben oldódik, ezért a csapadék eltűnik és az oldat újra tiszta lesz. Ugyanez a folyamat játszódik le a karsztbarlangokban és a kemény víz melegítésekor fordítva.",
      keywords: ["CO₂", "Ca(OH)₂", "CaCO₃", "Ca(HCO₃)₂", "oldódik", "zavaros"],
      accept: ["CO2 + Ca(OH)2 → CaCO3 + H2O", "CaCO3 + CO2 + H2O → Ca(HCO3)2"],
      explain: "A karbonát és hidrogén-karbonát egymásba alakulása az egyensúly része.",
      retry: "Írd fel előbb a csapadékképződést, majd a feloldódást!"
    },
    {
      id: "sz-p6", type: "numeric",
      q: "16,8 g NaHCO₃ (M = 84 g/mol) teljes hőbomlásából mennyi CO₂ (M = 44 g/mol) keletkezik grammban?",
      answer: 4.4, unit: "g", tolerance: 0.05,
      steps: [
        "Adatok: m(NaHCO₃) = 16,8 g; M(NaHCO₃) = 84 g/mol; M(CO₂) = 44 g/mol.",
        "Összefüggés: 2 NaHCO₃ → Na₂CO₃ + CO₂ + H₂O (2 : 1).",
        "Rendezés: n(NaHCO₃) = 16,8/84 = 0,20 mol.",
        "Behelyettesítés: n(CO₂) = 0,20/2 = 0,10 mol.",
        "Mértékegység-ellenőrzés: mol · g/mol = g.",
        "Számítás: m(CO₂) = 0,10 · 44 = 4,4 g.",
        "Értelmezés: ez a gáz lazítja meg a süteményt."
      ],
      explain: "Két mol szódabikarbóna egy mol CO₂-t ad.",
      retry: "A 2:1 mólarányt használd!"
    },
    {
      id: "sz-p7", type: "mcq",
      q: "Melyik vízkeménység távolítható el forralással?",
      options: ["Állandó keménység", "Változó (karbonátos) keménység", "Mindkettő", "Egyik sem"],
      correct: 1,
      explain: "A hidrogén-karbonátok hőre CaCO₃-ot adnak, míg a szulfátok és kloridok nem bomlanak le.",
      retry: "Melyik só tartalmaz HCO₃⁻-ot?"
    },
    {
      id: "sz-p8", type: "mcq",
      q: "Mi a különbség a SiO₂ és a CO₂ között?",
      options: ["A SiO₂ molekuláris gáz, a CO₂ atomrács", "A SiO₂ atomrácsos szilárd, a CO₂ molekuláris gáz", "Mindkettő molekuláris gáz", "Mindkettő ionrács"],
      correct: 1,
      explain: "A SiO₂ térhálós atomrács (magas olvadáspont), a CO₂ diszkrét lineáris molekulákból álló gáz.",
      retry: "Mi történne a kötéshosszakkal és a koordinációval?"
    },
    {
      id: "sz-p9", type: "numeric",
      q: "Egy 50 g-os üvegminta 30 tömeg% SiO₂-t tartalmaz. Hány mol SiO₂-egység van benne? (M(SiO₂) = 60 g/mol.)",
      answer: 0.25, unit: "mol", tolerance: 0.01,
      steps: [
        "Adatok: m(minta) = 50 g; w(SiO₂) = 0,30; M(SiO₂) = 60 g/mol.",
        "Összefüggés: m = w · m(minta); n = m/M.",
        "Behelyettesítés: m(SiO₂) = 0,30 · 50 g = 15 g.",
        "Mértékegység-ellenőrzés: g/(g/mol) = mol.",
        "Számítás: n = 15/60 = 0,25 mol.",
        "Értelmezés: a SiO₂ atomrácsban az anyagmennyiség a képletre vonatkozik."
      ],
      explain: "A tömegszázalék és a moláris tömeg alapján számoljunk.",
      retry: "Először a SiO₂ tömegét keresd meg."
    },
    {
      id: "sz-p10", type: "text",
      q: "Magyarázd meg, hogyan kapcsolódik össze a CO₂-körforgás, a karbonát-egyensúly és a vízkeménység! Miért keletkezik vízkő a vízforralóban?",
      answer: "A levegő és a víz CO₂-t tartalmaz, amely a vízben H₂CO₃-ot, majd HCO₃⁻-ot képez. A CO₂-ben gazdag víz a mészkőt oldja: CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂, ezért a karsztvíz Ca²⁺- és HCO₃⁻-ionokat tartalmaz — ez a változó vízkeménység. Amikor ezt a vizet felmelegítjük, a CO₂ oldhatósága csökken és eltávozik, az egyensúly balra tolódik: Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O. A kivált kalcium-karbonát a vízforraló falára rakódik le vízkőként. Ugyanez az egyensúly hozza létre a cseppkövet, és köt meg CO₂-t a körforgás során a kőzetekben.",
      keywords: ["CO₂", "Ca(HCO₃)₂", "CaCO₃", "egyensúly", "vízkő", "keménység"],
      accept: ["CO2 távozása → CaCO3 kiválás", "a hidrogén-karbonát bomlása okozza"],
      explain: "A három jelenség ugyanannak a karbonát-egyensúlynak a különböző megnyilvánulása.",
      retry: "A CO₂ oldódásából kiindulva haladj a hideg víztől a forró vízig."
    },
    {
      id: "sz-p11", type: "text",
      q: "Egy városi vízmű kemény vizet használ. A víz Ca(HCO₃)₂-t és CaSO₄-ot is tartalmaz. Milyen lágyítási módszereket alkalmazna, és milyen egyenletek írhatók fel? Magyarázd meg, miért nem elég a forralás!",
      answer: "A Ca(HCO₃)₂ okozta változó keménység forralással megszüntethető: Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O. A CaSO₄ okozta állandó keménység azonban forralással nem változik, mert a szulfát nem bomlik le. Ezért a vízhez szódát (Na₂CO₃) adnak, ami a Ca²⁺-ionokat oldhatatlan CaCO₃-ként kicsapja: Ca²⁺ + CO₃²⁻ → CaCO₃↓, illetve CaSO₄ + Na₂CO₃ → CaCO₃↓ + Na₂SO₄. Alternatívaként ioncserélő gyantával vagy zeolittal a Ca²⁺-t Na⁺-ra cserélik. A keletkezett csapadékot szűréssel eltávolítják.",
      keywords: ["Ca(HCO₃)₂", "CaSO₄", "forralás", "Na₂CO₃", "ioncsere", "CaCO₃"],
      accept: ["a szulfátos keménység nem forralható el", "szódával kicsapják a kalciumot"],
      explain: "A két keménységtípus eltérő kezelést igényel.",
      retry: "Melyik só bomb le hő hatására, és melyik nem?"
    },
    {
      id: "sz-p12", type: "text",
      q: "Összetett feladat: Egy erőmű szénet éget el, a füstgáz CO₂-t tartalmaz. (1) Írd fel a szén teljes és nem teljes égését! (2) A CO₂ egy része a légkörbe jut: magyarázd meg az üvegházhatás molekuláris okát! (3) A CO₂ másik része az óceánba oldódik: milyen egyenletek írhatók fel, és milyen hatása van a tengeri élőlényekre? (4) Hogyan kapcsolódik mindez a mészkő oldódásához és a cseppkőhöz?",
      answer: "(1) C + O₂ → CO₂ (tökéletes), 2 C + O₂ → 2 CO (tökéletlen). (2) A CO₂ lineáris, apoláris molekula, de hajlási és aszimmetrikus nyúlási rezgései pillanatnyi dipélust hoznak létre, ezért elnyelik a Föld által kibocsátott infravörös sugárzást, és visszasugározzák — ez az üvegházhatás. (3) CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ ⇌ 2 H⁺ + CO₃²⁻. A megnövekedett H⁺-koncentráció (óceánsavanyodás) csökkenti a CO₃²⁻-ion koncentrációját, így a korallok, kagylók nehezebben építik fel CaCO₃-vázukat. (4) A CO₂-ben gazdag víz a mészkőt oldja: CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂ (karszt); ha a CO₂ eltávozik, a folyamat megfordul, és CaCO₃ válik ki — ez a cseppkő és a vízkő. Tehát ugyanaz a karbonát-egyensúly kapcsolja össze az égést, a klímát, az óceánt és a kőzeteket.",
      keywords: ["CO₂", "égés", "infravörös", "H₂CO₃", "savanyodás", "Ca(HCO₃)₂", "cseppkő"],
      accept: ["CO₂ IR-aktív rezgései", "óceánsavanyodás", "CaCO3 + CO2 + H2O → Ca(HCO3)2"],
      explain: "A feladat öt leckét fog össze: allotrópok, oxidok, karbonátok, egyensúly, környezet.",
      retry: "Lépésről lépésre: égés → sugárzás → oldódás → egyensúly → kőzet."
    }
  ],
  pretest: [
    {
      id: "sz-pre1", type: "mcq",
      q: "Melyik szénmódosulat vezet elektromos áramot?",
      options: ["Gyémánt", "Grafit", "Fullerén tiszta formában", "Szárazjég"],
      correct: 1,
      explain: "A grafit delokalizált elektronjai a rétegek síkjában vezetnek.",
      retry: "Melyiknek vannak szabad elektronjai?"
    },
    {
      id: "sz-pre2", type: "mcq",
      q: "Mi a szódabikarbóna képlete?",
      options: ["Na₂CO₃", "NaHCO₃", "CaCO₃", "Ca(HCO₃)₂"],
      correct: 1,
      explain: "A szódabikarbóna nátrium-hidrogén-karbonát: NaHCO₃.",
      retry: "A „hidrogén” szó a HCO₃⁻-ionra utal."
    },
    {
      id: "sz-pre3", type: "mcq",
      q: "Milyen halmazállapotú a szárazjég normál nyomáson?",
      options: ["Folyékony", "Gáz", "Szilárd", "Plazma"],
      correct: 2,
      explain: "A szárazjég szilárd CO₂, amely közvetlenül szublimál.",
      retry: "A neve is szilárd anyagra utal."
    },
    {
      id: "sz-pre4", type: "numeric",
      q: "Hány mol CO₂ keletkezik 1 mol CaCO₃ hevítésekor?",
      answer: 1, unit: "mol", tolerance: 0,
      steps: ["CaCO₃ → CaO + CO₂.", "A mólarány 1:1, tehát 1 mol CO₂ keletkezik."],
      explain: "Egy mol karbonát egy mol CO₂-t ad.",
      retry: "Használd a bomlás egyenletét."
    },
    {
      id: "sz-pre5", type: "text",
      q: "Mi a különbség a változó és az állandó vízkeménység között?",
      answer: "A változó keménységet Ca(HCO₃)₂ és Mg(HCO₃)₂ okozza, és forralással megszüntethető, mert a hidrogén-karbonát bomlik. Az állandó keménységet CaSO₄, MgSO₄ és kloridok okozzák; ezek forralással nem távolíthatók el, csak csapadékképzéssel vagy ioncserével.",
      keywords: ["hidrogén-karbonát", "szulfát", "forralás", "ioncsere"],
      accept: ["a karbonátos keménység forralható", "a szulfátos nem"]
    }
  ],
  recall: [
    { id: "sz-r1", lessonId: "szen-csoport-l1", q: "Miért nem vezet a gyémánt?", a: "Minden elektronja kovalens kötésben van, nincs szabad elektron.", accept: ["nincs szabad elektron", "atomrács", "sp3"] },
    { id: "sz-r2", lessonId: "szen-csoport-l1", q: "Mi a fullerén molekulája?", a: "C₆₀, 12 ötszögből és 20 hatszögből álló labda.", accept: ["C60", "cickafark labda", "fullerén"] },
    { id: "sz-r3", lessonId: "szen-csoport-l2", q: "Miért mérgező a CO?", a: "A hemoglobinhoz kb. 200-ször erősebben kötődik, mint az O₂.", accept: ["karboxihemoglobin", "hemoglobin", "O2 kiszorítása"] },
    { id: "sz-r4", lessonId: "szen-csoport-l2", q: "Hogyan mutatjuk ki a CO₂-t?", a: "Meszes vízzel: fehér CaCO₃ csapadék keletkezik.", accept: ["Ca(OH)2", "meszes víz", "CaCO3"] },
    { id: "sz-r5", lessonId: "szen-csoport-l3", q: "Mi a szóda képlete?", a: "Na₂CO₃.", accept: ["Na2CO3", "nátrium-karbonát"] },
    { id: "sz-r6", lessonId: "szen-csoport-l3", q: "Írd fel a szódabikarbóna hőbomlását!", a: "2 NaHCO₃ → Na₂CO₃ + CO₂ + H₂O.", accept: ["2NaHCO3 → Na2CO3 + CO2 + H2O"] },
    { id: "sz-r7", lessonId: "szen-csoport-l4", q: "Mit okoz a CO₂ eltávozása a kemény vízből?", a: "CaCO₃ válik ki (vízkő, cseppkő).", accept: ["CaCO3", "vízkő", "cseppkő", "kiválás"] },
    { id: "sz-r8", lessonId: "szen-csoport-l5", q: "Milyen rácstípusa van a SiO₂-nek?", a: "Atomrács (térhálós kovalens).", accept: ["atomrács", "kovalens térháló", "kvarc"] }
  ]
};
