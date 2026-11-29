/* Források: helyi forrás (2.0: nem mellékelt) (2.5 Nitrogéncsoport);
   helyi forrás (2.0: nem mellékelt); emelt_erettsegi_alapegyenletek.pdf;
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0-ban nem mellékelt);
   helyi forrás (2.0: nem mellékelt) */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["nitrogen-csoport"] = {
  intro: "<p>A levegő közel 78%-a nitrogén, mégis műtrágyát kell belőle gyártani: a N₂ hármas kötése rendkívül stabil. A témakör azt mutatja meg, hogyan lehet ezt a látszólag inert gázt hasznos vegyületekké alakítani, és milyen árat fizetünk érte a környezetben. Emelt szinten a redoxi számok, az egyensúly és a körforgás együtt jelennek meg a feladatokban.</p>",
  meta: {
    level: "emelt",
    estimatedMinutes: 175,
    objectives: [
      "A N₂ molekulaszerkezetéből levezetni a reakciókészséget és az inert jelleget.",
      "Az NH₃ szerkezetét, bázisos voltát és a Haber–Bosch-eljárás körülményeit értelmezni.",
      "A salétromsav híg és tömény oldatának oxidáló hatását redoxi számokkal magyarázni.",
      "A nitrogén-oxidok környezeti szerepét és a nitrogénkörforgást leírni.",
      "A foszfor allotrópjait és vegyületeit szerkezet–tulajdonság kapcsolatban értelmezni."
    ],
    prerequisites: [
      { id: "atomszerkezet", title: "Atomszerkezet", why: "Elektronkonfiguráció, nemkötő elektronpárok." },
      { id: "molekulak", title: "Molekulák, összetett ionok", why: "VSEPR-téralkat, polaritás, delokalizáció." },
      { id: "kemiai-valtozasok", title: "Kémiai átalakulások", why: "Redoxi, katalizátor, reakciósebesség." },
      { id: "egyensuly", title: "Kémiai egyensúly", why: "A Haber–Bosch és az NO₂ dimerizáció." },
      { id: "egyenletekkel", title: "Számítások egyenletekkel", why: "Hozam, korlátos reagens, gáztérfogat." }
    ],
    overview: [
      "N₂: hármas kötés, inert jelleg, előfordulás és előállítás.",
      "NH₃: piramises szerkezet, bázis, komplexképzés, ammóniumsók.",
      "Haber–Bosch: egyensúly és gazdaságosság kompromisszuma.",
      "NO, NO₂, HNO₂, HNO₃: oxidációs számok és környezeti hatások.",
      "P allotrópjai, P₄O₁₀, H₃PO₄ és a foszfátok.",
      "Nitrogénkörforgás, eutrofizáció, műtrágyák hatása."
    ],
    route: [
      "1. A nitrogén molekulája és reakciói",
      "2. Ammónia és ammóniumsók – Haber–Bosch",
      "3. Nitrogén-oxidok és környezeti hatásuk",
      "4. Salétromsav és nitrátok",
      "5. Foszfor és foszforvegyületek",
      "6. Nitrogénkörforgás és eutrofizáció"
    ],
    sources: [
      { label: "Hivatalos követelmény, 2.5", path: "helyi forrás (2.0: nem mellékelt)", covers: "Teljes témakör: 2.5.1 Nitrogén, 2.5.2 Nitrogénvegyületek, 2.5.3–2.5.4 Foszfor." },
      { label: "Hivatalos követelmény (PDF), 2.5", path: "helyi forrás (2.0: nem mellékelt)", covers: "Középszint és emelt szint elkülönítése." },
      { label: "Szervetlen kémia 11", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nitrogénvegyületek, salétromsav, foszforvegyületek." },
      { label: "Emelt érettségi alapegyenletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Redoxi és ipari alapegyenletek." },
      { label: "Nitrogéncsoport – Köteles István", path: "helyi forrás (2.0: nem mellékelt)", covers: "N₂, NH₃, NOₓ, HNO₃, P és vegyületei." },
      { label: "Szóbeli tételek, nemfémek 37–48", path: "", covers: "Nitrogén- és foszfortémájú szóbeli tételek." },
      { label: "Kísérletek emelt érettségihez", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ammónia, NO₂ és foszfor kísérletei." }
    ]
  },
  sections: [
    {
      id: "nitrogen-csoport-l1",
      title: "A nitrogén molekulája: inert jelleg, előállítás, reakciók",
      minutes: 24,
      objectives: [
        "A N₂ hármas kötéséből magyarázni a kis reakciókészséget.",
        "Felsorolni az előállítás és a legfontosabb reakciók egyenleteit.",
        "Összehasonlítani a nitrogént a csoport többi elemével."
      ],
      prerequisites: ["atomszerkezet – vegyértékelektronok", "kémiai kötések – hármas kötés"],
      html: `
        <p>A nitrogén atom elektronkonfigurációja <b>[He] 2s² 2p³</b>: öt vegyértékelektron, amelyből három párosítatlan. A két atom ezért <b>hármas kovalens kötést</b> létesít: <span class="formula">N≡N</span>. A molekula apoláris, molekuláris rácsban kristályosodik, forráspontja kb. −196 °C. A hármas kötés kötési energiája rendkívül nagy (kb. 945 kJ/mol), ezért a N₂ szobahőmérsékleten <b>inert</b>: a legtöbb reakcióhoz magas aktiválási energia szükséges. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény szerint érteni kell a reakciókészség <i>molekulaszerkezeti okát</i> — ez a kulcsmondat.</p>
        <div class="callout"><b>Gyakori hiba:</b> „A nitrogén azért nem reagál, mert nemesgáz.” Nem: a nemesgázok egyatomosak és teljes héjúak; a nitrogén reakcióképes <i>lenne</i>, de a N≡N kötés felbontása túl nagy energiába kerül. Magas hőmérsékleten, katalizátorral vagy villamos kisülésben mégis reagál.</div>
        <h4>Előfordulás és előállítás</h4>
        <p>A levegő térfogatának kb. 78%-a N₂. Előállítása iparban a <b>levegő frakcionálásával</b> történik: a folyékony levegőből a nitrogén (−196 °C) az oxigén (−183 °C) előtt távozik. Laborban az ammónium-nitrit bomlását használjuk (in situ keletkezik):</p>
        <div class="formula-block">
          NH₄Cl + NaNO₂ → NaCl + NH₄NO₂<br>
          NH₄NO₂ → N₂↑ + 2 H₂O
        </div>
        <h4>A nitrogén legfontosabb reakciói</h4>
        <div class="formula-block">
          N₂ + 3 H₂ ⇌ 2 NH₃ &nbsp; (Fe katalizátor, 400–500 °C, 150–250 bar)<br>
          N₂ + O₂ → 2 NO &nbsp; (kb. 2000 °C felett, villám, motorkamra)<br>
          N₂ + 3 Mg → Mg₃N₂ &nbsp; (égő magnézium levegőben)<br>
          N₂ + 3 Li → Li₃N &nbsp; (szobahőmérsékleten is)<br>
          Mg₃N₂ + 6 H₂O → 3 Mg(OH)₂ + 2 NH₃↑
        </div>
        <p><span class="badge badge-brand">EMELT</span> A magnézium-nitrid hidrolízise is ammóniát ad — ez mutatja, hogy a nitrogén „megkötése” (fixáció) után a vegyületei már sokkal reakcióképesebbek. Az N₂ oxidációja NO-vá csak nagy energiájú körülmények között megy végbe, ezért a villámok és a belső égésű motorok a fő forrásai.</p>
        <h4>Kidolgozott példa – levegő összetételéből számított nitrogén</h4>
        <p>100 dm³ levegőben (25 °C, 101 kPa) hány mol és hány gramm nitrogén van, ha térfogataránya 78%?</p>
        <div class="step-list">
          <div><b>Adatok:</b> V(levegő) = 100 dm³; térfogatarány(N₂) = 0,78; V<sub>m</sub> = 24,5 dm³/mol; M(N₂) = 28 g/mol.</div>
          <div><b>Összefüggés:</b> ideális gázelegyben a térfogatarány = anyagmennyiség-arány (Avogadro-törvény).</div>
          <div><b>Behelyettesítés:</b> V(N₂) = 100 dm³ · 0,78 = 78 dm³; n(N₂) = 78/24,5 = 3,184 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> dm³/(dm³/mol) = mol; mol · g/mol = g.</div>
          <div><b>Számítás, kerekítés:</b> m(N₂) = 3,184 · 28 = 89,1 g ≈ <b>89 g</b>.</div>
          <div><b>Értelmezés:</b> a levegő nitrogénje hatalmas tartalék, de a hármas kötés miatt közvetlenül nem hasznosítható.</div>
        </div>
        <h4>A csoport trendje</h4>
        <p>A 15. csoportban (N, P, As, Sb, Bi) lefelé a molekuláris szerkezet fokozatosan atomrácsba megy át, a fémesség nő, az allotrópia egyre jellemzőbb. A nitrogén gáz, a foszfor szilárd — ezt a különbséget a molekulaméret és a kölcsönhatások erőssége magyarázza (lásd az 5. leckét).</p>
        <p>Kapcsolódás: <a href="#/tananyag/egyensuly">egyensúly</a>, <a href="#/tananyag/kemiai-valtozasok">aktiválási energia</a>.</p>
      `,
      commonMistakes: [
        { mistake: "A N₂ inert voltát a nemesgázokéhoz hasonló elektronhéjjal magyarázzák.", why: "A N₂ molekuláris rácsú, hármas kötésű molekula; a kis reakciókészség a nagy kötési energiából ered." },
        { mistake: "A levegő 78%-át tömegszázaléknak veszik.", why: "A megadott 78% térfogat-/anyagmennyiség-százalék; a tömegszázalék kb. 75,5%." },
        { mistake: "A N₂ + O₂ → 2 NO reakciót szobahőmérsékleten írják le.", why: "Csak magas hőmérsékleten (villám, motor) megy végbe, mert a hármas kötést előbb fel kell törni." }
      ],
      summary: [
        "A N₂-ben hármas kovalens kötés van, emiatt rendkívül stabil és inert szobahőmérsékleten.",
        "A levegő 78%-a N₂; iparban frakcionálással, laborban NH₄NO₂ bomlásával állítható elő.",
        "H₂-vel NH₃-á, O₂-vel NO-vá, Mg-vel Mg₃N₂-vé alakul.",
        "A Mg₃N₂ hidrolízise ammóniát ad.",
        "A csoportban lefelé nő a fémesség és az allotrópia."
      ],
      selfCheck: [
        "Miért inert a N₂ szobahőmérsékleten?",
        "Milyen kötés található a N₂ molekulában?",
        "Melyik reakcióval keletkezik NO a levegőben?",
        "Mi keletkezik a Mg₃N₂ vízzel való reakciójában?"
      ],
      sources: [
        { label: "Követelmény 2.5.1", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nitrogén szerkezete, reakciókészség, előállítás." },
        { label: "Nitrogéncsoport – Köteles István", path: "helyi forrás (2.0: nem mellékelt)", covers: "A N₂ szerkezete és reakciói." }
      ]
    },
    {
      id: "nitrogen-csoport-l2",
      title: "Ammónia és ammóniumsók – a Haber–Bosch-eljárás",
      minutes: 30,
      objectives: [
        "Az NH₃ téralkatából és polaritásából magyarázni a fizikai tulajdonságokat.",
        "Elmagyarázni az ammónia bázisos és komplexképző sajátságát.",
        "A Haber–Bosch-eljárás körülményeit és a hozamszámítást értelmezni."
      ],
      prerequisites: ["nitrogen-csoport-l1 – N₂ reakciói", "molekulak – VSEPR", "ph – sav-bázis", "egyensuly – Le Chatelier-elv"],
      html: `
        <p>Az <b>ammónia</b> (NH₃) molekulája <b>háromszögletes piramis</b> (a kötésszög kb. 107°), mert a nitrogénen egy <b>nemkötő elektronpár</b> van. A VSEPR modell szerint a négy elektronpár tetraéderes elrendezésbe kerül, de a nemkötő pár jobban taszít, ezért a kötésszög kisebb az ideális 109,5°-nál. A molekula erősen poláris. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény kéri a szerkezet, a polaritás és a rácstípus értését: az NH₃ szilárd halmazállapotban <b>molekuláris rácsot</b> alkot, hidrogénkötésekkel.</p>
        <p>A hidrogénkötések ugyanakkor gyengébbek, mint a vízben (N kevésbé elektronegatív, mint O), ezért az NH₃ forráspontja −33 °C — alacsonyabb, mint a vízé, de magasabb, mint a PH₃-é. Ezért <b>könnyen cseppfolyósítható</b> (kb. 8–10 bar nyomáson szobahőmérsékleten), és hűtőközegként használják. Színtelen, szúrós szagú gáz; egy térfogat vízben több száz térfogatnyi ammónia oldódik, mert hidrogénkötéseket képez és reagál a vízzel. Erre alapul a <b>szökőkút-kísérlet</b>.</p>
        <h4>Bázisos hatás</h4>
        <div class="formula-block">
          NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ &nbsp; (gyenge bázis)<br>
          NH₃ + HCl → NH₄Cl &nbsp; (fehér füst)<br>
          NH₃ + HNO₃ → NH₄NO₃
        </div>
        <p>Az <b>ammóniumion</b> (NH₄⁺) tetraéderes: a nitrogén nemkötő elektronpárja egy H⁺-hoz kötődik, ezért mind a négy kötés azonos. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény szerint érteni kell az ammóniumsók rácstípusát: ezek <b>ionrácsosak</b>, vízben jól oldódnak. Melegítéssel lúgoldatból visszanyerhető az ammónia: <span class="formula">NH₄⁺ + OH⁻ → NH₃↑ + H₂O</span> — ez az ammóniumion kimutatása (nedves pH-papír kékül).</p>
        <p><span class="badge badge-brand">EMELT</span> Az ammónia <b>komplexképző</b> is: a nemkötő elektronpárját fémionoknak adományozza. <span class="formula">[Cu(H₂O)₄]²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺ + 4 H₂O</span> — a halványkék oldat mélykékre változik. Ez a tulajdonság a hivatalos követelmény emelt részében szerepel.</p>
        <h4>Laboratóriumi és ipari előállítás</h4>
        <div class="formula-block">
          2 NH₄Cl + Ca(OH)₂ → CaCl₂ + 2 NH₃↑ + 2 H₂O<br>
          N₂ + 3 H₂ ⇌ 2 NH₃ &nbsp; ΔH &lt; 0
        </div>
        <div class="step-list">
          <div><b>1.</b> A Haber–Bosch-reakció <b>exoterm</b>, ezért alacsony hőmérséklet növelné a hozamot.</div>
          <div><b>2.</b> A bal oldalon 4 mól gáz, a jobbon 2 mól gáz van: a <b>nagy nyomás</b> a terméket részesíti előnyben.</div>
          <div><b>3.</b> A kompromisszum: 400–500 °C, 150–250 bar, <b>vas katalizátor</b> (promóterekkel). A katalizátor nem tolja el az egyensúlyt, csak gyorsítja a beállást.</div>
          <div><b>4.</b> A keletkező NH₃-at lehűtéssel cseppfolyósítják és kivonják; a nem reagált gázt visszaforgatják — így érnek el magas összhozamot.</div>
        </div>
        <h4>Műtrágyák</h4>
        <p>Az ammónia a műtrágyaipar alapanyaga: <b>ammónium-nitrát</b> (NH₄NO₃), <b>ammónium-szulfát</b> ((NH₄)₂SO₄), <b>ammónium-hidrogén-foszfát</b> (NH₄H₂PO₄), <b>karbamid</b> (CO(NH₂)₂). A salétromsavgyártás is az ammóniából indul. <span class="badge badge-brand">EMELT</span> A szalalkáli (NH₄HCO₃) régi nitrogénműtrágya, amely a hivatalos követelményben külön szerepel.</p>
        <h4>Kidolgozott példa – ammónia hozama</h4>
        <p>28 kg nitrogént és 6 kg hidrogént reagáltatunk. A reakció hozama 60%. Mennyi ammónia keletkezik?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(N₂) = 28 kg = 28 000 g; m(H₂) = 6 kg = 6000 g; M(N₂) = 28 g/mol; M(H₂) = 2 g/mol; M(NH₃) = 17 g/mol; hozam = 60%.</div>
          <div><b>Összefüggés:</b> N₂ + 3 H₂ → 2 NH₃, az arány 1 : 3 : 2.</div>
          <div><b>Rendezés:</b> n(N₂) = 28 000/28 = 1000 mol; n(H₂) = 6000/2 = 3000 mol — pontosan 1:3 arányban vannak, nincs felesleg.</div>
          <div><b>Behelyettesítés:</b> n(NH₃)<sub>elméleti</sub> = 2 · 1000 mol = 2000 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol · g/mol = g, majd kg-ra váltás.</div>
          <div><b>Elméleti tömeg:</b> m = 2000 · 17 = 34 000 g = 34 kg.</div>
          <div><b>Hozam és kerekítés:</b> m(tényleges) = 34 kg · 0,60 = <b>20,4 kg</b>.</div>
          <div><b>Értelmezés:</b> a 39,6 kg „hiány” nem reagált, illetve veszteség; az iparban ezért forgatják vissza a gázt.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a hozamot a kiinduló anyag tömegére alkalmazzák. A hozam mindig az <i>elméletileg számolt termékre</i> vonatkozik!</div>
        <p>Kapcsolódás: <a href="#/tananyag/ph">sav–bázis</a>, <a href="#/tananyag/egyensuly">egyensúly</a> és a körforgás (6. lecke).</p>
      `,
      commonMistakes: [
        { mistake: "Az NH₃-at sík molekulának rajzolják.", why: "A nemkötő elektronpár miatt háromszögletes piramis, kb. 107°-os kötésszöggel." },
        { mistake: "Az ammóniát erős bázisnak tartják.", why: "Gyenge bázis: csak részlegesen reagál vízzel NH₄⁺ + OH⁻ képzésére." },
        { mistake: "A Haber–Bosch-nál a magas hőmérsékletet a hozam növeléseként indokolják.", why: "A reakció exoterm, így a magas hőmérséklet csökkentené a hozamot; csak a sebesség miatt alkalmazzák." }
      ],
      summary: [
        "Az NH₃ piramises, poláris molekula hidrogénkötésekkel, ezért jól oldódik és cseppfolyósítható.",
        "Bázis: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻; savakkal ammóniumsókat ad.",
        "A N₂ + 3 H₂ ⇌ 2 NH₃ exoterm, térfogatcsökkenéssel járó reakció.",
        "A Haber–Bosch 400–500 °C-on, 150–250 bar-on, vas katalizátorral működik.",
        "28 kg N₂ + 6 kg H₂ → 60% hozammal 20,4 kg NH₃."
      ],
      selfCheck: [
        "Miért kisebb az NH₃ kötésszöge 109,5°-nál?",
        "Miért oldódik az ammónia ilyen jól vízben?",
        "Milyen katalizátort használnak a Haber–Bosch-eljárásban?",
        "Hogyan mutatjuk ki az ammóniumiont?"
      ],
      sources: [
        { label: "Követelmény 2.5.2.1", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ammónia szerkezete, tulajdonságai, ipari előállítása, ammóniumsók, szalalkáli." },
        { label: "Nitrogéncsoport – Köteles István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ammónia és Haber–Bosch." }
      ]
    },
    {
      id: "nitrogen-csoport-l3",
      title: "Nitrogén-oxidok és környezeti hatásuk",
      minutes: 26,
      objectives: [
        "Felírni a NO és NO₂ keletkezésének és átalakulásainak egyenleteit.",
        "Értelmezni a NO₂ dimerizációját és vízben oldódását.",
        "Leírni a savas eső, a szmog és az ózonkárosítás mechanizmusát."
      ],
      prerequisites: ["nitrogen-csoport-l1 – N₂ + O₂ reakció", "oxigencsoport – ózonréteg", "kemiai-valtozasok – fotokémia alapjai"],
      html: `
        <h4>Nitrogén-monoxid (NO)</h4>
        <p>A NO <b>színtelen, nehezen oldódó, mérgező gáz</b>. Molekulájában páratlan elektron van (radikális), ezért rendkívül reakciókészes: levegőn azonnal barna színű NO₂-vé oxidálódik. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény kéri a laboratóriumi előállítását híg salétromsavból:</p>
        <div class="formula-block">
          N₂ + O₂ → 2 NO &nbsp; (magas hőmérsékleten)<br>
          3 Cu + 8 HNO₃(híg) → 3 Cu(NO₃)₂ + 2 NO↑ + 4 H₂O<br>
          2 NO + O₂ → 2 NO₂
        </div>
        <h4>Nitrogén-dioxid (NO₂)</h4>
        <p>A NO₂ <b>vöröses-barna, szúrós szagú, mérgező gáz</b>, sűrűbb a levegőnél (M = 46 g/mol), vízben oldódik. Különlegessége a <b>dimerizáció</b>:</p>
        <div class="formula-block">
          2 NO₂ ⇌ N₂O₄ &nbsp; (exoterm; hűtéssel a színtelen N₂O₄ felé tolódik)<br>
          3 NO₂ + H₂O → 2 HNO₃ + NO<br>
          4 NO₂ + O₂ + 2 H₂O → 4 HNO₃ &nbsp; (ipari abszorpció)<br>
          Cu + 4 HNO₃(tömény) → Cu(NO₃)₂ + 2 NO₂↑ + 2 H₂O
        </div>
        <p>A hivatalos követelmény emelt szinten kifejezetten kéri a NO₂ vízzel való reakcióját és a salétromsavból történő laboratóriumi előállítását. A vízben való oldódás során a nitrogén +4-es oxidációs száma <b>diszproporciót</b> szenved: egy része +5-re (HNO₃), másik része +2-re (NO) kerül.</p>
        <div class="step-list">
          <div><b>1.</b> A NO₂ molekulában a N oxidációs száma +4.</div>
          <div><b>2.</b> A termékek: HNO₃ (+5) és NO (+2).</div>
          <div><b>3.</b> Mivel egy köztes számból két külön szám lesz, ez <b>diszproporció</b>.</div>
          <div><b>4.</b> Az elektronmérleg rendezése: 3 NO₂ + H₂O → 2 HNO₃ + NO.</div>
        </div>
        <h4>Salétromossav és nitritek</h4>
        <p>A <b>salétromossav</b> (HNO₂) instabil, gyorsan bomlik: <span class="formula">3 HNO₂ → HNO₃ + 2 NO + H₂O</span>. Sói a <b>nitritek</b> (NO₂⁻). A nátrium-nitrit (NaNO₂) mérgező, de kis mennyiségben élelmiszer-tartósítószer (E250): a vér hemoglobinját methemoglobinná alakítja, ami nem képes oxigént szállítani. Emiatt a nitritek élettani hatása a követelmény része.</p>
        <h4>Környezeti hatások <span class="badge badge-brand">EMELT</span></h4>
        <p><b>Savas eső:</b> a NOₓ levegőben HNO₃-á alakul: <span class="formula">4 NO₂ + O₂ + 2 H₂O → 4 HNO₃</span>. A HNO₃ és a H₂SO₄ együtt a csapadék pH-ját leviszi; korróziót, talajsavanyodást okoz.</p>
        <p><b>Fotokémiai szmog és talajközeli ózon:</b> a NO₂ UV fényre bomlik: <span class="formula">NO₂ + UV → NO + O</span>, majd <span class="formula">O + O₂ → O₃</span>. A talajközeli ózon mérgező, irritálja a légutakat, károsítja a növényeket. A NO viszont <b>katalitikusan bontja az ózont</b>: <span class="formula">NO + O₃ → NO₂ + O₂</span>, <span class="formula">NO₂ + O → NO + O₂</span> — nettó <span class="formula">O₃ + O → 2 O₂</span>. Ezért a NOₓ kettős szerepet játszik: részt vesz az ózon keletkezésében és a pusztításában is, a körülményektől függően. Ugyanez a katalitikus ciklus magyarázza a freonok hatását is (lásd az <a href="#/tananyag/oxigencsoport">oxigéncsoportot</a>).</p>
        <div class="callout"><b>Gyakori hiba:</b> a savas esőt csak a SO₂-nek tulajdonítják. A NOₓ legalább ennyire fontos: a HNO₃ is erős sav, és a két sav együtt van jelen a csapadékban.</div>
        <p>Kapcsolódás: <a href="#/tananyag/oxigencsoport">savas eső, ózonréteg</a>, <a href="#/tananyag/energia">légszennyezés</a>.</p>
      `,
      commonMistakes: [
        { mistake: "A NO-t barna színűnek írják le.", why: "A NO színtelen; a barna szín a belőle keletkező NO₂-é." },
        { mistake: "A NO₂ vízben oldódását egyszerű savképződésnek tekintik.", why: "Diszproporció történik: 3 NO₂ + H₂O → 2 HNO₃ + NO." },
        { mistake: "A NOₓ-at csak ózonkárosítónak tartják.", why: "Ugyanaz a NO₂ a talajközelben ózont hoz létre, máshol a NO katalizálja az ózon bomlását — a két hatás körülményfüggő." }
      ],
      summary: [
        "A NO színtelen, mérgező, páratlan elektronos radikális; levegőn NO₂-vé oxidálódik.",
        "A NO₂ barna, mérgező gáz; hűtéssel színtelen N₂O₄-dé dimerizálódik.",
        "NO₂ + víz → HNO₃ + NO: ez diszproporció.",
        "A NOₓ savas esőt, szmogot és talajközeli ózont okoz.",
        "A nitritek mérgezőek; a NaNO₂ élelmiszer-adalékanyagként is használatos."
      ],
      selfCheck: [
        "Miért barna a levegőn a NO?",
        "Milyen irányba tolja a hűtés a 2 NO₂ ⇌ N₂O₄ egyensúlyt?",
        "Miért diszproporció a NO₂ vízben oldódása?",
        "Hogyan járul hozzá a NOₓ a savas esőhöz?"
      ],
      sources: [
        { label: "Követelmény 2.5.2.2–2.5.2.3", path: "helyi forrás (2.0: nem mellékelt)", covers: "NO, NO₂, nitritek, környezetszennyező hatás." },
        { label: "Szóbeli tételek, nemfémek 37–48", path: "", covers: "Nitrogén-oxidok környezeti szerepe." }
      ]
    },
    {
      id: "nitrogen-csoport-l4",
      title: "Salétromsav és nitrátok – a híg és tömény sav két arca",
      minutes: 27,
      objectives: [
        "Összehasonlítani a híg és a tömény HNO₃ oxidáló hatását.",
        "Felírni a fém–salétromsav reakciókat oxidációs számokkal.",
        "Azonosítani a fontosabb nitrátokat és a nitrátion szerkezetét."
      ],
      prerequisites: ["nitrogen-csoport-l3 – NO, NO₂", "kemiai-valtozasok – redoxi", "oxigencsoport – passziváció"],
      html: `
        <p>A <b>salétromsav</b> (HNO₃) színtelen, szúrós szagú, vízzel korlátlanul elegyedő folyadék, <b>erős sav</b> és <b>erős oxidálószer</b>. Fény hatására bomlik, ezért a tömény oldat gyakran sárgás színű a feloldott NO₂ miatt: <span class="formula">4 HNO₃ → 4 NO₂ + O₂ + 2 H₂O</span>. A molekulában a nitrogén +5-ös oxidációs számú, a három oxigén közül kettő delokalizált kötéssel kapcsolódik.</p>
        <h4>Oxidáló hatás – két külön forgatókönyv <span class="badge badge-brand">EMELT</span></h4>
        <div class="step-list">
          <div><b>1. Híg oldatban</b> a redukció terméke többnyire <b>NO</b> (N: +5 → +2).</div>
          <div><b>2. Tömény oldatban</b> a redukció terméke többnyire <b>NO₂</b> (N: +5 → +4).</div>
          <div><b>3.</b> A HNO₃ ezért <i>minden</i> fémet képes oldani, még a rezet is, ami a híg kénsavnak nem megy.</div>
          <div><b>4.</b> Hideg tömény HNO₃ viszont <b>passziválja</b> a vasat, alumíniumot és krómot: védő oxidréteg keletkezik.</div>
        </div>
        <div class="formula-block">
          3 Cu + 8 HNO₃(híg) → 3 Cu(NO₃)₂ + 2 NO↑ + 4 H₂O<br>
          Cu + 4 HNO₃(tömény) → Cu(NO₃)₂ + 2 NO₂↑ + 2 H₂O<br>
          C + 4 HNO₃(tömény) → CO₂↑ + 4 NO₂↑ + 2 H₂O<br>
          S + 6 HNO₃(tömény) → H₂SO₄ + 6 NO₂↑ + 2 H₂O
        </div>
        <p><b>Királyvíz:</b> tömény HCl és HNO₃ 3:1 arányú elegye; a keletkező klór és nitrozil-klorid képes feloldani az aranyat és a platinát is. <span class="badge badge-brand">EMELT</span> A <b>nitráló elegy</b> (tömény HNO₃ + tömény H₂SO₄) a szerves kémiában nitrocsoportot visz be: <span class="formula">HNO₃ + 2 H₂SO₄ ⇌ NO₂⁺ + H₃O⁺ + 2 HSO₄⁻</span>.</p>
        <h4>Ipari előállítás – Ostwald-eljárás</h4>
        <div class="step-list">
          <div><b>1.</b> NH₃ katalitikus oxidációja: <span class="formula">4 NH₃ + 5 O₂ → 4 NO + 6 H₂O</span> (Pt–Rh, kb. 900 °C).</div>
          <div><b>2.</b> <span class="formula">2 NO + O₂ → 2 NO₂</span>.</div>
          <div><b>3.</b> <span class="formula">4 NO₂ + O₂ + 2 H₂O → 4 HNO₃</span> (abszorpció, levegő jelenlétében).</div>
        </div>
        <h4>Nitrátok</h4>
        <p>A <b>nitrátion</b> (NO₃⁻) <b>sík trigonális</b>, a három N−O kötés ekvivalens (delokalizáció). A hivatalos követelmény emelt szinten kéri a szerkezetét. Minden nitrát vízben oldódik. Fontos képviselők:</p>
        <ul>
          <li><b>NH₄NO₃</b> – ammónium-nitrát: ionrács, fehér, erősen oldódó; műtrágya és robbanóanyag (a dél-amerikai salétrommal szemben).</li>
          <li><b>NaNO₃</b> – chilei salétrom; <b>KNO₃</b> – kálium-nitrát; <b>AgNO₃</b> – ezüst-nitrát (lápisz, pokolkő), gyógyászati fertőtlenítő és ezüsttükrös reakció.</li>
        </ul>
        <div class="callout"><b>Gyakori hiba:</b> azt mondják, a salétromsav „csak sav, ezért nem oldja a rezet”. A híg HNO₃ is oxidálószer, mert a nitratek +5-ös nitrogénje elektronokat vesz fel — ezért réz esetén NO, tömény esetén NO₂ fejlődik, <i>nem</i> hidrogén.</div>
        <h4>Kidolgozott példa – réz és híg salétromsav</h4>
        <p>19,2 g rezet híg salétromsavban oldunk. Mennyi NO gáz keletkezik 25 °C-on?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(Cu) = 19,2 g; M(Cu) = 63,5 g/mol; V<sub>m</sub> = 24,5 dm³/mol.</div>
          <div><b>Összefüggés:</b> 3 Cu + 8 HNO₃ → 3 Cu(NO₃)₂ + 2 NO + 4 H₂O (3 : 2 arány).</div>
          <div><b>Rendezés:</b> n(Cu) = 19,2/63,5 = 0,302 mol ≈ 0,300 mol.</div>
          <div><b>Behelyettesítés:</b> n(NO) = 0,300 · 2/3 = 0,200 mol.</div>
          <div><b>Mértékegység:</b> mol · dm³/mol = dm³.</div>
          <div><b>Számítás, kerekítés:</b> V(NO) = 0,200 · 24,5 = 4,9 dm³.</div>
          <div><b>Értelmezés:</b> a gáz színtelen, de levegővel érintkezve azonnal barnul (2 NO + O₂ → 2 NO₂).</div>
        </div>
        <p>Kapcsolódás: <a href="#/tananyag/elektrokemia">redoxi potenciálok</a> és a körforgás (6. lecke).</p>
      `,
      commonMistakes: [
        { mistake: "A híg HNO₃ reakciójában hidrogént írnak fel.", why: "A salétromsav oxidálószer: a H⁺ helyett a NO₃⁻-ion redukálódik NO-vá." },
        { mistake: "A tömény és híg sav termékét felcserélik.", why: "Híg sav → NO (+2), tömény sav → NO₂ (+4)." },
        { mistake: "A nitrátiont piramisnak rajzolják.", why: "A NO₃⁻ sík trigonális: a nitrogén körül három azonos kötés delokalizálódik." }
      ],
      summary: [
        "A HNO₃ erős sav és erős oxidálószer; fényre bomlik (NO₂ okozta sárga szín).",
        "Híg sav + Cu → NO; tömény sav + Cu → NO₂; hidrogén nem keletkezik.",
        "Hideg tömény HNO₃ passziválja a Fe-t, Al-t és Cr-t.",
        "Ipari előállítás: NH₃ → NO → NO₂ → HNO₃ (Ostwald).",
        "A NO₃⁻ sík trigonális, minden nitrát oldódik vízben."
      ],
      selfCheck: [
        "Miért nem fejlődik H₂ a réz és a híg salétromsav reakciójában?",
        "Melyik oxidációs számú terméket ad a tömény HNO₃?",
        "Mik a nitráló elegy alkotói?",
        "Milyen alakú a nitrátion?"
      ],
      sources: [
        { label: "Követelmény 2.5.2.4", path: "helyi forrás (2.0: nem mellékelt)", covers: "Salétromsav tulajdonságai, oxidáló hatás, ipari előállítás, nitrátok." },
        { label: "Emelt érettségi alapegyenletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Redoxi egyenletek: Cu + HNO₃." }
      ]
    },
    {
      id: "nitrogen-csoport-l5",
      title: "Foszfor és vegyületei: allotrópia, P₂O₅, foszforsav, foszfátok",
      minutes: 28,
      objectives: [
        "A fehér és vörös foszfor tulajdonságait szerkezetük alapján magyarázni.",
        "Felírni a P₄O₁₀ és a H₃PO₄ keletkezését és reakcióit.",
        "A foszfátok és hidrogén-foszfátok összetételét és felhasználását áttekinteni."
      ],
      prerequisites: ["nitrogen-csoport-l1 – csoporttrend", "molekulak – delokalizáció", "ph – többértékű savak"],
      html: `
        <p>A foszfor atomja <b>[Ne] 3s² 3p³</b>, öt vegyértékelektronnal — ugyanúgy, mint a nitrogén —, de a 3. periódusban már képes <b>több kötést</b> létesíteni. Emiatt a foszfor <b>allotróp módosulatokban</b> fordul elő, szemben a nitrogén gázzal.</p>
        <h4>Allotróp módosulatok <span class="badge badge-brand">EMELT</span></h4>
        <table class="mini-table">
          <tr><th>Módosulat</th><th>Szerkezet</th><th>Tulajdonságok</th></tr>
          <tr><td>fehér foszfor (P₄)</td><td>tetraéderes molekula, molekuláris rács</td><td>viaszos, fehér, mérgező, vízben oldhatatlan, levegőn magától meggyullad (kb. 40 °C)</td></tr>
          <tr><td>vörös foszfor</td><td>hálózatos, láncos szerkezet</td><td>vöröses por, nem mérgező, vízben oldhatatlan, csak kb. 240 °C-on gyullad meg</td></tr>
          <tr><td>fekete foszfor</td><td>réteges, grafitszerű</td><td>félvezető, legstabilabb módosulat</td></tr>
        </table>
        <p>A különbség oka: a P₄ molekulában a kötésszög 60°, ami erősen feszített — ezért a molekula reakcióképes és mérgező. A vörös foszforban a kötések rendezettebb hálózatot alkotnak, ezért stabilabb. A hivatalos követelmény szerint érteni kell a módosulatok <b>halmazállapot- és oldhatóságbeli különbségét halmazszerkezeti alapon</b>: mindkettő szilárd, de a fehér molekuláris, a vörös hálózatos rácsú.</p>
        <p><b>Irinyi János</b> 1844-ben feltalálta a <b>dörzsöléses gyufát</b>, amely a vörös foszfor biztonságos felhasználásán alapult — a hivatalos követelmény név szerint kéri a munkásságát.</p>
        <div class="formula-block">
          P₄ + 5 O₂ → P₄O₁₀ &nbsp; (tapasztalati képlete P₂O₅)<br>
          P₄O₁₀ + 6 H₂O → 4 H₃PO₄
        </div>
        <h4>Difoszfor-pentaoxid és foszforsav</h4>
        <p>A <b>P₄O₁₀</b> (rövidítve P₂O₅) fehér, szilárd, <b>rendkívül higroszkópos</b> por — a levegő nedvességét megköti, ezért szárítószer. Vízzel hevesen reagál foszforsavat ad. A <b>foszforsav</b> (H₃PO₄) színtelen, szagtalan, viszkózus folyadék, vízzel korlátlanul elegyedik. Sok hidrogénkötést létesít, ezért magas a forráspontja. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény kéri a <b>háromlépéses disszociációt</b> és a NaOH-val való reakciót különböző anyagmennyiség-arányokban:</p>
        <div class="formula-block">
          H₃PO₄ + H₂O ⇌ H₃O⁺ + H₂PO₄⁻<br>
          H₂PO₄⁻ + H₂O ⇌ H₃O⁺ + HPO₄²⁻<br>
          HPO₄²⁻ + H₂O ⇌ H₃O⁺ + PO₄³⁻<br>
          H₃PO₄ + NaOH → NaH₂PO₄ + H₂O &nbsp; (1:1)<br>
          H₃PO₄ + 2 NaOH → Na₂HPO₄ + 2 H₂O &nbsp; (1:2)<br>
          H₃PO₄ + 3 NaOH → Na₃PO₄ + 3 H₂O &nbsp; (1:3)
        </div>
        <p>A foszforsav <b>észtereket</b> is képez — ez emelt többlet, de biológiailag kiemelt jelentőségű: a DNS és az ATP foszfátészter-kötéseket tartalmaz.</p>
        <h4>Foszfátok</h4>
        <p>A <b>PO₄³⁻</b> ion tetraéderes. A foszforsav sói lehetnek <b>szabályos</b> (PO₄³⁻), <b>hidrogén-foszfátok</b> (HPO₄²⁻) és <b>dihidrogén-foszfátok</b> (H₂PO₄⁻). Fontosabbak: <b>Na₃PO₄</b> (trisó — vízlágyítás, mosószer), <b>Ca₃(PO₄)₂</b> (foszforit — műtrágya alapanyag), <b>Ca(H₂PO₄)₂</b> (szuperfoszfát, vízben oldódó műtrágya):</p>
        <div class="formula-block">Ca₃(PO₄)₂ + 2 H₂SO₄ → Ca(H₂PO₄)₂ + 2 CaSO₄</div>
        <div class="callout"><b>Gyakori hiba:</b> a P₂O₅-öt „a foszfor égéstermékeként, egyatomos molekulaként” írják le. A valódi molekula <b>P₄O₁₀</b>; a P₂O₅ csak tapasztalati képlet (a legkisebb egész számú arány).</div>
        <h4>Kidolgozott példa – foszforsav és NaOH</h4>
        <p>0,10 mol H₃PO₄-hoz 0,25 mol NaOH-ot adunk. Melyik só keletkezik, és mennyi?</p>
        <div class="step-list">
          <div><b>Adatok:</b> n(H₃PO₄) = 0,10 mol; n(NaOH) = 0,25 mol.</div>
          <div><b>Összefüggés:</b> az arány NaOH : H₃PO₄ = 0,25 : 0,10 = 2,5 : 1.</div>
          <div><b>Rendezés:</b> a 2:1 és 3:1 arány között vagyunk, ezért a teljes neutralizációhoz 0,30 mol NaOH kellene, de csak 0,25 mol van.</div>
          <div><b>Behelyettesítés:</b> először 0,20 mol NaOH-tal Na₂HPO₄ keletkezik 0,10 molban; a maradék 0,05 mol NaOH tovább alakít 0,05 mol Na₂HPO₄-et Na₃PO₄-dá.</div>
          <div><b>Eredmény:</b> 0,05 mol Na₂HPO₄ és 0,05 mol Na₃PO₄ keletkezik.</div>
          <div><b>Mértékegység-ellenőrzés:</b> az anyagmennyiségek molban konzisztensek; a nátriummérleg: 0,05·2 + 0,05·3 = 0,25 mol NaOH.</div>
          <div><b>Értelmezés:</b> háromértékű savnál a só összetétele a sav és a bázis arányától függ.</div>
        </div>
        <p>Kapcsolódás: <a href="#/tananyag/ph">sav-bázis</a> és az eutrofizáció (6. lecke).</p>
      `,
      commonMistakes: [
        { mistake: "A fehér foszfort tartják biztonságosabbnak, mert szilárd.", why: "A P₄ rendkívül mérgező és öngyulladó; a vörös foszfor a biztonságosabb." },
        { mistake: "A P₂O₅-öt molekuláris képletnek tekintik.", why: "A molekula P₄O₁₀; a P₂O₅ a tapasztalati képlet." },
        { mistake: "A H₃PO₄-at erős savnak írják le.", why: "Gyenge, háromértékű sav, három lépésben disszociál." }
      ],
      summary: [
        "A fehér foszfor P₄ tetraéderes molekulákból áll, mérgező és öngyulladó.",
        "A vörös foszfor hálózatos szerkezetű, stabilabb; Irinyi János gyufája használja.",
        "P₄ + 5 O₂ → P₄O₁₀; a P₂O₅ tapasztalati képlet, erős szárítószer.",
        "A H₃PO₄ gyenge, háromértékű sav; sói: hidrogén- és dihidrogén-foszfátok.",
        "A foszfátok műtrágyák, vízlágyítók, de eutrofizációt okoznak."
      ],
      selfCheck: [
        "Miért reakcióképesebb a fehér foszfor a vörösnél?",
        "Mi a P₂O₅ és a P₄O₁₀ kapcsolata?",
        "Hány lépésben disszociál a foszforsav?",
        "Melyik foszfátot használják vízlágyításra?"
      ],
      sources: [
        { label: "Követelmény 2.5.3–2.5.4", path: "helyi forrás (2.0: nem mellékelt)", covers: "Foszfor allotrópjai, P₂O₅, H₃PO₄, foszfátok, Irinyi János." },
        { label: "Nitrogéncsoport – Köteles István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Foszfor és vegyületei." }
      ]
    },
    {
      id: "nitrogen-csoport-l6",
      title: "Nitrogén- és foszforkörforgás, eutrofizáció",
      minutes: 22,
      objectives: [
        "Leírni a nitrogénkörforgás fő lépéseit és a mikrobiológiai átalakulásokat.",
        "Magyarázni az eutrofizáció okát és következményeit.",
        "Összekapcsolni a műtrágya-használatot a környezeti hatásokkal."
      ],
      prerequisites: ["nitrogen-csoport-l2 – műtrágyák", "nitrogen-csoport-l5 – foszfátok", "oxigencsoport – környezeti hatások"],
      html: `
        <p>A nitrogén <b>körforgása</b> azt jelenti, hogy az elem a levegő, a talaj, a víz és az élőlények között folyamatosan átalakul. <span class="badge badge-brand">EMELT</span> A hivatalos követelmény kifejezetten kéri a nitrogénkörforgást és az eutrofizációt. A fő lépések:</p>
        <div class="step-list">
          <div><b>1. N₂-fixáció:</b> a levegő N₂-je ammóniává alakul a Haber–Bosch-eljárásban, villámok hatására (NO → NO₃⁻), vagy a hüvelyesek gyökgümőben élő baktériumai révén.</div>
          <div><b>2. Nitrifikáció:</b> az NH₃/NH₄⁺ → NO₂⁻ (Nitrosomonas), majd NO₂⁻ → NO₃⁻ (Nitrobacter). A növények elsősorban nitrát formájában veszik fel a nitrogént.</div>
          <div><b>3. Asszimiláció:</b> a NO₃⁻-ból aminosavak, fehérjék, nukleinsavak keletkeznek; az állatok a táplálékláncon keresztül jutnak nitrogénhez.</div>
          <div><b>4. Ammonifikáció:</b> az elpusztult szervezetek fehérjéiből ammónia/ammónium-ion szabadul fel.</div>
          <div><b>5. Denitrifikáció:</b> anaerob baktériumok NO₃⁻-ból N₂-t hoznak létre, visszajuttatva a gázt a légkörbe.</div>
        </div>
        <div class="formula-block">
          N₂ → NH₃ → NH₄⁺ → NO₂⁻ → NO₃⁻ → fehérje → NH₄⁺ → N₂
        </div>
        <h4>Eutrofizáció</h4>
        <p>Az <b>eutrofizáció</b> a vizek <b>túltáplálása</b> nitrogén- és foszforvegyületekkel. A hatóanyagok forrása a műtrágya (NH₄NO₃, Ca(H₂PO₄)₂), a mosószerek (Na₃PO₄, trisó) és a szennyvíz. A következmények láncolata:</p>
        <div class="step-list">
          <div><b>1.</b> A többlet NO₃⁻ és PO₄³⁻ serkenti az algák és vízinövények burjánzását.</div>
          <div><b>2.</b> Az algák eltakarják a víz felszínét, csökken a fény és az oldott oxigén.</div>
          <div><b>3.</b> Az elpusztult biomasszát baktériumok bontják le, ez tovább fogyasztja az O₂-t.</div>
          <div><b>4.</b> Oxigénhiány lép fel: a halak és más vízi élőlények elpusztulnak, a víz „megfullad”.</div>
        </div>
        <div class="callout"><b>Emelt szinten túl:</b> a foszfor gyakran a <i>korlátos</i> tápanyag az édesvízi ökoszisztémákban, ezért a foszfátmentes mosószerek és a szennyvíztisztítás különösen fontos. A projektben rendelkezésre álló forrás nem egyértelműsíti ezt minden víztípusra; a hivatalos követelmény szerint a foszfátok környezeti hatását (eutrofizáció) kell ismerni.</div>
        <p>A nitrátok ivóvízben való megjelenése is egészségügyi kockázat: a NO₃⁻ NO₂⁻-vé redukálódhat, és a hemoglobin oxigénfelvételét gátolja (elsősorban csecsemőknél veszélyes). Ezért a talajvíz nitráttartalmát határértékkel szabályozzák.</p>
        <h4>Kapcsolódás más témakörökhöz</h4>
        <p>A körforgás összekapcsolódik az <a href="#/tananyag/oxigencsoport">oxigéncsoport</a> savas esőjével (HNO₃), a <a href="#/tananyag/szen-csoport">széncsoport</a> CO₂-körforgásával (fotoszintézis, bomlás) és az <a href="#/tananyag/energia">energiagazdálkodással</a> (tüzelési NOₓ). A műtrágya tehát egyszerre növeli a termést és terhel környezetet.</p>
        <h4>Kidolgozott példa – műtrágya nitrogéntartalma</h4>
        <p>Mennyi nitrogént tartalmaz 100 g ammónium-nitrát (NH₄NO₃), és hány gramm nitrogént vesz fel a talaj, ha a műtrágya 80%-ban hasznosul?</p>
        <div class="step-list">
          <div><b>Adatok:</b> m(NH₄NO₃) = 100 g; M(NH₄NO₃) = 2·14 + 4·1 + 3·16 = 80 g/mol; hasznosulás = 80%.</div>
          <div><b>Összefüggés:</b> egy mol NH₄NO₃ két mol nitrogénatomot tartalmaz (2 · 14 = 28 g N).</div>
          <div><b>Behelyettesítés:</b> n(NH₄NO₃) = 100/80 = 1,25 mol; n(N) = 2 · 1,25 = 2,50 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol · g/mol = g.</div>
          <div><b>Számítás:</b> m(N) = 2,50 · 14 = 35,0 g; hasznosult = 35,0 · 0,80 = <b>28,0 g</b>.</div>
          <div><b>Értelmezés:</b> a fel nem vett 7,0 g nitrogén kimosódhat a talajból, és hozzájárulhat az eutrofizációhoz.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A nitrogénkörforgást csak a N₂ → NH₃ → N₂ lépésekre redukálják.", why: "A nitrifikáció (NH₄⁺ → NO₂⁻ → NO₃⁻), az asszimiláció és a denitrifikáció is része a ciklusnak." },
        { mistake: "Az eutrofizációt a túl kevés tápanyagnak tulajdonítják.", why: "A túlzott N- és P-bevitel okozza; a túlkevés tápanyag épp az algák szaporodását gátolja." },
        { mistake: "A mosószerek trisóját ártalmatlan sógnak tartják.", why: "A Na₃PO₄ foszfátot juttat a vízbe, ami az eutrofizáció egyik fő okozója." }
      ],
      summary: [
        "A nitrogénkörforgás: fixáció → nitrifikáció → asszimiláció → ammonifikáció → denitrifikáció.",
        "A Haber–Bosch és a hüvelyesek gyökbaktériumai egyaránt képesek N₂-t megkötni.",
        "Az eutrofizáció a N és P túlzott beviteléből eredő oxigénhiányos állapot.",
        "A foszfátok és nitrátok műtrágyaként hasznosak, de vizeinket terhelik.",
        "100 g NH₄NO₃ 35 g nitrogént tartalmaz, amiből 80% hasznosul."
      ],
      selfCheck: [
        "Melyik baktérium alakítja NO₂⁻-t NO₃⁻-á?",
        "Mi a denitrifikáció eredménye?",
        "Miért pusztulnak el a halak eutrofizációkor?",
        "Mennyi nitrogént tartalmaz 1 mol NH₄NO₃?"
      ],
      sources: [
        { label: "Követelmény 2.5.2.1 és 2.5.4.3", path: "helyi forrás (2.0: nem mellékelt)", covers: "Műtrágyák környezetvédelmi szempontjai, foszfátok eutrofizációja." },
        { label: "Szóbeli tételek, nemfémek 37–48", path: "", covers: "Nitrogénkörforgás, környezeti hatások." }
      ]
    }
  ],
  examTips: [
    "Redoxi feladatnál mindig írd fel a N oxidációs számát: N₂ 0, NH₃ −3, NO +2, NO₂ +4, HNO₃ +5.",
    "A híg HNO₃ NO-t, a tömény NO₂-t ad — a töménység a leggyakoribb vizsgacsapda.",
    "A Haber–Bosch kérdéseknél különítsd el a hozamot a sebességtől: a katalizátor csak a sebességet növeli.",
    "A H₃PO₄ három lépésben disszociál; a keletkező sót a sav:bázis arány határozza meg.",
    "A P₂O₅ tapasztalati képlet, a valódi molekula P₄O₁₀ — ezt a különbséget szívesen kérdezik.",
    "Környezeti kérdéseknél mindig írd fel a konkrét egyenletet (savas eső, NO + O₃), ne csak a jelenséget nevezd.",
    "Számításnál 25 °C-on Vm = 24,5 dm³/mol; a hozamot mindig az elméleti termékre számold."
  ],
  keyTerms: [
    { term: "inert jelleg", def: "Kis reakciókészség; a N₂ esetében a rendkívül erős N≡N hármas kötés miatt." },
    { term: "nitrogénfixáció", def: "A levegő N₂-gázának kémiailag hasznosítható vegyületekké (NH₃, NO₃⁻) alakítása." },
    { term: "komplexképzés", def: "Az NH₃ nemkötő elektronpárjának fémionhoz kötődése, pl. [Cu(NH₃)₄]²⁺ keletkezése." },
    { term: "Haber–Bosch-eljárás", def: "Ammónia ipari szintézise N₂-ből és H₂-ből, vas katalizátorral, 400–500 °C-on, nagy nyomáson." },
    { term: "ammóniumsó", def: "NH₄⁺-iont tartalmazó ionrácsos vegyület; mind vízben oldódik, lúggal melegítve NH₃-t ad." },
    { term: "diszproporció", def: "Redoxireakció, amelyben egy köztes oxidációs számú atom egyszerre oxidálódik és redukálódik." },
    { term: "dimerizáció", def: "Két azonos molekula összekapcsolódása: 2 NO₂ ⇌ N₂O₄." },
    { term: "salétromsav", def: "HNO₃, erős sav és oxidálószer; híg oldatban NO-t, töményben NO₂-t ad fémekkel." },
    { term: "passziváció", def: "Védő oxidréteg kialakulása hideg tömény HNO₃ hatására Fe, Al és Cr felületén." },
    { term: "királyvíz", def: "Tömény HCl és HNO₃ 3:1 arányú keveréke, amely a nemesfémeket is oldja." },
    { term: "nitrátion", def: "NO₃⁻, sík trigonális ion delokalizált kötésekkel; minden sója vízben oldódik." },
    { term: "allotrópia", def: "Ugyanazon elem különböző szerkezetű módosulatai: fehér, vörös és fekete foszfor." },
    { term: "higroszkóposság", def: "Vízmegkötő képesség; a P₄O₁₀ és a tömény H₂SO₄ jellemzője." },
    { term: "eutrofizáció", def: "Vizek túltáplálása N- és P-vegyületekkel, ami algásodáshoz és oxigénhiányhoz vezet." },
    { term: "denitrifikáció", def: "Anaerob baktériumok NO₃⁻-ból N₂-gázt hoznak létre, lezárva a körforgást." }
  ],
  flashcards: [
    { id: "nz-01", q: "Miért inert a N₂ szobahőmérsékleten?", a: "A hármas N≡N kötés kötési energiája nagy, ezért a reakciók aktiválási energiája magas." },
    { id: "nz-02", q: "Hogyan állítható elő N₂ laborban?", a: "NH₄Cl + NaNO₂ → NH₄NO₂ → N₂ + 2 H₂O." },
    { id: "nz-03", q: "Milyen alakú az NH₃ molekula?", a: "Háromszögletes piramis, kb. 107°-os kötésszöggel, egy nemkötő elektronpárral." },
    { id: "nz-04", q: "Miért oldódik az ammónia jól vízben?", a: "Poláris, hidrogénkötéseket képez, és reagál: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻." },
    { id: "nz-05", q: "Mi a szökőkút-kísérlet oka?", a: "Az NH₃ gyorsan oldódik, ezért nyomáscsökkenés keletkezik, és a víz felszívódik." },
    { id: "nz-06", q: "Mik a Haber–Bosch körülményei?", a: "400–500 °C, 150–250 bar, Fe katalizátor; exoterm, térfogatcsökkenéssel jár." },
    { id: "nz-07", q: "Mennyi NH₃ keletkezik 20,4 kg esetén 60% hozammal?", a: "Elméletileg 34 kg, tehát a kiinduló anyag 28 kg N₂ + 6 kg H₂ volt." },
    { id: "nz-08", q: "Mi a NO színe és sorsa levegőben?", a: "Színtelen, mérgező; azonnal NO₂-vé oxidálódik (barna)." },
    { id: "nz-09", q: "Írd fel a NO₂ vízben oldódását!", a: "3 NO₂ + H₂O → 2 HNO₃ + NO (diszproporció)." },
    { id: "nz-10", q: "Mi történik a NO₂ hűtésekor?", a: "Színtelen N₂O₄-dé dimerizálódik: 2 NO₂ ⇌ N₂O₄." },
    { id: "nz-11", q: "Híg vagy tömény HNO₃ ad NO₂-t rézzel?", a: "A tömény: Cu + 4 HNO₃ → Cu(NO₃)₂ + 2 NO₂ + 2 H₂O." },
    { id: "nz-12", q: "Mi a királyvíz?", a: "Tömény HCl:HNO₃ = 3:1 elegye; aranyat is old." },
    { id: "nz-13", q: "Milyen alakú a nitrátion?", a: "Sík trigonális, három ekvivalens N−O kötéssel." },
    { id: "nz-14", q: "Melyik foszfor módosulat mérgező és öngyulladó?", a: "A fehér foszfor (P₄), tetraéderes molekulákkal." },
    { id: "nz-15", q: "Mi a P₄O₁₀ és a P₂O₅ viszonya?", a: "A P₄O₁₀ a molekulaképlet, a P₂O₅ a tapasztalati képlet." },
    { id: "nz-16", q: "Hány lépésben disszociál a H₃PO₄?", a: "Háromban: H₂PO₄⁻, HPO₄²⁻, PO₄³⁻." },
    { id: "nz-17", q: "Ki találta fel a dörzsöléses gyufát?", a: "Irinyi János, 1844-ben." },
    { id: "nz-18", q: "Mi az eutrofizáció?", a: "N- és P-vegyületek okozta túltáplálás, algásodás, majd oxigénhiány." }
  ],
  experiments: [
    {
      id: "nz-exp1",
      title: "Ammónia szökőkútja",
      goal: "Az ammónia rendkívüli vízoldhatóságának és bázisos hatásának szemléltetése.",
      tools: "Elszívófülke, száraz ammóniagázzal töltött kerek lombik, kétlyukú dugó, cseppentő, hosszú cső, fenolftaleinos víz, salétromsav a gáz semlegesítésére, védőfelszerelés.",
      steps: [
        "A tanár száraz ammóniagázzal megtöltött lombikot dugóval lezár, és egy csepp vizet juttat bele.",
        "Az ammónia gyorsan oldódik, ezért a lombikban nyomáscsökkenés keletkezik.",
        "A külső edényből a fenolftaleinos víz a nyomás hatására felszívódik, és szökőkútként tör be a lombikba.",
        "A fenolftalein rózsaszínre vált, mert az oldat bázisos (NH₄⁺ + OH⁻)."
      ],
      observation: "Színtelen víz helyett rózsaszínű szökőkút jelenik meg a lombikban.",
      explanation: "Az NH₃ több száz térfogatnyi gáz oldódik egy térfogat vízben; a nyomásesés szívja be a folyadékot. A bázisos oldat a fenolftaleint rózsaszínre színezi.",
      equation: "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻",
      variables: "Független: az oldódó ammónia mennyisége; függő: a szökőkút magassága és a színváltozás.",
      control: "Ugyanazzal a kísérlettel levegővel töltött lombikban nem keletkezik szökőkút.",
      level: "labor",
      reqLink: "2.5.2.1 Ammónia (NH₃) – szökőkút-kísérlet, sav-bázis sajátság",
      safety: "Az ammónia szúrós szagú, irritáló gáz: a kísérletet kizárólag elszívófülkében, tanár vezetésével végezzük. Védőszemüveg kötelező. Otthoni kivitelezése nem javasolt.",
      video: { search: "ammónia szökőkút kísérlet fenolftalein" }
    },
    {
      id: "nz-exp2",
      title: "Nitrogén-dioxid előállítása és vízben oldódása",
      goal: "A NO₂ barna színének, dimerizációjának és diszproporciójának bemutatása.",
      tools: "Elszívófülke, rézforgács, tömény salétromsav, kémcső, gázvezető cső, vízzel töltött kémcső, jégfürdő, védőfelszerelés.",
      steps: [
        "A tanár elszívófülkében rézforgácshoz tömény salétromsavat ad.",
        "A fejlődő barna gázt kémcsőbe gyűjti, és egy részét jégfürdőbe helyezi.",
        "A lehűtött kémcsőben a barna szín halványodik (N₂O₄ keletkezik).",
        "Egy másik kémcsőben a NO₂-t vízbe vezeti, és a szín eltűnését, valamint a folyadék savasságát figyeli meg."
      ],
      observation: "Barna gáz fejlődik; hűtéssel a szín világosodik; vízben a gáz eltűnik, az oldat savas lesz.",
      explanation: "A réz oxidálódik, a salétromsav NO₂-vé redukálódik. Hűtéssel az exoterm dimerizáció felé tolódik az egyensúly. Vízzel a NO₂ diszproporcionál: HNO₃ és NO keletkezik.",
      equation: "Cu + 4 HNO₃ → Cu(NO₃)₂ + 2 NO₂↑ + 2 H₂O; 2 NO₂ ⇌ N₂O₄; 3 NO₂ + H₂O → 2 HNO₃ + NO",
      variables: "Független: hőmérséklet, víz jelenléte; függő: a gáz színe, az oldat pH-ja.",
      control: "Szobahőmérsékleten a barna szín erősebb, mint jégfürdőben.",
      level: "bemutato",
      reqLink: "2.5.2.2 Nitrogén-dioxid – laboratóriumi előállítás, reakció vízzel",
      safety: "A NO₂ és a tömény salétromsav egyaránt erősen maró és mérgező. A kísérletet kizárólag tanár végezheti elszívófülkében, védőszemüvegben, kesztyűben. Otthon SEMMILYEN körülmények között nem végezhető!",
      video: { search: "nitrogén-dioxid kísérlet réz tömény salétromsav bemutató" }
    },
    {
      id: "nz-exp3",
      title: "Fehér foszfor égése – allotrópok összehasonlítása",
      goal: "A P₄ és a vörös foszfor gyúlékonyságbeli különbségének bemutatása a szerkezet alapján.",
      tools: "Elszívófülke, fehér foszfor (víz alatt tárolva), vörös foszfor, két kémcső, csipesz, homokfürdő, védőfelszerelés, tűzoltó készülék.",
      steps: [
        "A tanár egy apró darab fehér foszfort csipesszel kivesz a vízből, és levegőre teszi.",
        "Figyeli az öngyulladást és a fehér füstöt (P₄O₁₀).",
        "Egy másik kémcsőben vörös foszfort óvatosan melegít homokfürdőben, és megfigyeli, hogy csak magasabb hőmérsékleten gyullad meg.",
        "A keletkező P₄O₁₀-ot vízzel hozza érintkezésbe, és ellenőrzi a foszforsav képződését."
      ],
      observation: "A fehér foszfor levegőn hamar meggyullad, fehér füsttel ég; a vörös foszfor csak erősebb melegítésre gyullad be.",
      explanation: "A P₄ tetraéderes molekulájában a 60°-os kötésszög feszültséget okoz, ezért a molekula sokkal reakcióképesebb, mint a hálózatos vörös foszfor. A keletkező P₄O₁₀ vízzel H₃PO₄-ot ad.",
      equation: "P₄ + 5 O₂ → P₄O₁₀; P₄O₁₀ + 6 H₂O → 4 H₃PO₄",
      variables: "Független: az allotróp módosulat; függő: a gyulladási hőmérséklet és a reakció sebessége.",
      control: "A vörös foszfor ugyanazon körülmények között nem gyullad meg szobahőmérsékleten.",
      level: "bemutato",
      reqLink: "2.5.3 Foszfor – allotróp módosulatok gyúlékonysága, élettani hatás",
      safety: "A fehér foszfor rendkívül mérgező és öngyulladó, égése nehezen oltható. A kísérletet kizárólag tanár végezheti elszívófülkében, vizes tartály és tűzoltó készülék közelében. Otthon SEMMILYEN formában nem végezhető!",
      video: { search: "fehér foszfor égése vörös foszfor összehasonlítás bemutató" }
    }
  ],
  practice: [
    {
      id: "nz-p1", type: "mcq",
      q: "Mi magyarázza a N₂ kis reakciókészségét?",
      options: ["Teljes elektronhéj", "Erős hármas kötés", "Ionrács", "Nagy dipélus"],
      correct: 1,
      explain: "A N≡N hármas kötés kötési energiája kb. 945 kJ/mol; ezért kell magas aktiválási energia.",
      retry: "Nem a nemesgázszerkezet, hanem a molekuláris kötés erőssége a kulcs."
    },
    {
      id: "nz-p2", type: "mcq",
      q: "Milyen téralkatú az NH₃ molekula?",
      options: ["Sík trigonális", "Lineáris", "Háromszögletes piramis", "Tetraéderes"],
      correct: 2,
      explain: "Három kötő és egy nemkötő elektronpár miatt piramis, kb. 107°-os kötésszöggel.",
      retry: "Számold az elektronpárokat a nitrogén körül!"
    },
    {
      id: "nz-p3", type: "numeric",
      q: "28 kg N₂ és 6 kg H₂ reakciójában a hozam 75%. Mennyi NH₃ keletkezik kg-ban?",
      answer: 25.5, unit: "kg", tolerance: 0.2,
      steps: [
        "Adatok: m(N₂) = 28 kg; m(H₂) = 6 kg; M(N₂) = 28 g/mol; M(H₂) = 2 g/mol; M(NH₃) = 17 g/mol; hozam 75%.",
        "Összefüggés: N₂ + 3 H₂ → 2 NH₃ (1 : 3 : 2).",
        "Rendezés: n(N₂) = 1000 mol; n(H₂) = 3000 mol — pontosan 1:3, nincs felesleg.",
        "Behelyettesítés: n(NH₃)elméleti = 2000 mol.",
        "Mértékegység-ellenőrzés: mol · g/mol = g → kg.",
        "Elméleti tömeg: 2000 · 17 = 34 000 g = 34 kg.",
        "Hozam: 34 kg · 0,75 = 25,5 kg.",
        "Értelmezés: a hozam az elméleti termékre vonatkozik, nem a kiinduló anyagra."
      ],
      explain: "34 kg elméleti ammónia 75%-a 25,5 kg.",
      retry: "Először az elméleti ammóniamennyiséget számold ki, csak utána alkalmazd a hozamot."
    },
    {
      id: "nz-p4", type: "mcq",
      q: "Milyen gáz keletkezik réz és híg salétromsav reakciójában?",
      options: ["H₂", "NO", "NO₂", "N₂O"],
      correct: 1,
      explain: "Híg HNO₃ esetén a N(+5) NO-vá (+2) redukálódik; tömény esetben NO₂ keletkezne.",
      retry: "A híg és tömény sav különbségére gondolj."
    },
    {
      id: "nz-p5", type: "text",
      q: "Egy tanuló két kémcsőben rézet vizsgál: az egyikhez híg, a másikhoz tömény salétromsavat ad. Az egyikben színtelen gáz fejlődik, amely a levegőn megbarnul; a másikban azonnal barna gáz jelenik meg. Értelmezd a megfigyeléseket oxidációs számokkal!",
      answer: "A híg salétromsavban a nitratek +5-ös nitrogénje NO-vá (+2) redukálódik: 3 Cu + 8 HNO₃ → 3 Cu(NO₃)₂ + 2 NO + 4 H₂O. A NO színtelen, de levegőn azonnal oxidáció révén barna NO₂-vé (+4) alakul: 2 NO + O₂ → 2 NO₂. A tömény savban a redukció csak +4-ig megy: Cu + 4 HNO₃ → Cu(NO₃)₂ + 2 NO₂ + 2 H₂O, ezért azonnal barna a gáz. Mindkét esetben a réz oxidálódik 0-ról +2-re, és hidrogén nem keletkezik, mert a salétromsav oxidálószer.",
      keywords: ["híg", "NO", "tömény", "NO₂", "+5", "+2", "+4", "réz"],
      accept: ["3Cu + 8HNO3 → 3Cu(NO3)2 + 2NO + 4H2O", "Cu + 4HNO3 → Cu(NO3)2 + 2NO2 + 2H2O"],
      explain: "A redukció mértéke a sav töménységétől függ; a megfigyelt színek ezt tükrözik.",
      retry: "Írd fel a nitrogén oxidációs számát mindkét termékben!"
    },
    {
      id: "nz-p6", type: "numeric",
      q: "Hány dm³ NO₂ keletkezik 6,4 g réz tömény salétromsavban történő oldásakor 25 °C-on? (M(Cu) = 63,5 g/mol; Vm = 24,5 dm³/mol.)",
      answer: 4.94, unit: "dm³", tolerance: 0.1,
      steps: [
        "Adatok: m(Cu) = 6,4 g; M(Cu) = 63,5 g/mol; Vm = 24,5 dm³/mol.",
        "Összefüggés: Cu + 4 HNO₃ → Cu(NO₃)₂ + 2 NO₂ + 2 H₂O (1 : 2 arány).",
        "Rendezés: n(Cu) = 6,4/63,5 = 0,1008 mol ≈ 0,101 mol.",
        "Behelyettesítés: n(NO₂) = 2 · 0,1008 = 0,2016 mol.",
        "Mértékegység-ellenőrzés: mol · dm³/mol = dm³.",
        "Számítás: V = 0,2016 · 24,5 = 4,94 dm³.",
        "Értelmezés: a barna gáz mérgező, csak elszívófülkében keletkezhet."
      ],
      explain: "Egy mol réz két mol NO₂-t ad.",
      retry: "A rendezett egyenletben a Cu:NO₂ arány 1:2."
    },
    {
      id: "nz-p7", type: "mcq",
      q: "Mi történik a 2 NO₂ ⇌ N₂O₄ egyensúlyban hűtéskor?",
      options: ["Több barna NO₂ keletkezik", "Több színtelen N₂O₄ keletkezik", "Nem változik semmi", "NO keletkezik"],
      correct: 1,
      explain: "A dimerizáció exoterm, így hűtéssel a N₂O₄ felé tolódik az egyensúly; a szín halványodik.",
      retry: "A hűtés az exoterm irányt részesíti előnyben."
    },
    {
      id: "nz-p8", type: "text",
      q: "Magyarázd meg, hogyan járul hozzá a NOₓ a savas esőhöz és az ózonréteg károsodásához is! Írj mindkét esethez egy-egy egyenletet!",
      answer: "Savas eső: a NO levegőben NO₂-vé oxidálódik (2 NO + O₂ → 2 NO₂), majd vízzel és oxigénnel salétromsavat ad: 4 NO₂ + O₂ + 2 H₂O → 4 HNO₃. A HNO₃ erős sav, csapadékkal a talajra jut, ahol korróziót és talajsavanyodást okoz. Ózonkárosítás: a NO katalitikusan bontja az ózont: NO + O₃ → NO₂ + O₂, majd NO₂ + O → NO + O₂; nettó O₃ + O → 2 O₂. A NO tehát újra keletkezik, egyetlen molekula sok ózont képes elpusztítani. Ugyanakkor a troposzférában a NO₂ fotolízise (NO₂ + UV → NO + O, majd O + O₂ → O₃) épp ózont hoz létre — ez a kettős szerep a körülményektől függ.",
      keywords: ["HNO₃", "savas eső", "NO + O₃", "katalitikus", "UV", "troposzféra"],
      accept: ["4NO2 + O2 + 2H2O → 4HNO3", "NO + O3 → NO2 + O2"],
      explain: "A két környezeti hatás ugyanazon NOₓ-vegyületeken keresztül, de különböző mechanizmusokkal valósul meg.",
      retry: "Egyik egyenlet legyen savképződés, másik az ózonbontó ciklus."
    },
    {
      id: "nz-p9", type: "mcq",
      q: "Melyik állítás igaz a fehér foszforra?",
      options: ["Nem mérgező", "P₄ molekulákból áll, levegőn öngyullad", "Atomrácsos, kemény", "Vízben jól oldódik"],
      correct: 1,
      explain: "A fehér foszfor tetraéderes P₄ molekulákból álló molekuláris rácsú, mérgező, öngyulladó anyag.",
      retry: "A vörös foszfor hálózatos és biztonságosabb — a fehér nem."
    },
    {
      id: "nz-p10", type: "numeric",
      q: "0,10 mol H₃PO₄-hoz 0,30 mol NaOH-ot adunk. Mennyi gramm Na₃PO₄ (M = 164 g/mol) keletkezik?",
      answer: 16.4, unit: "g", tolerance: 0.1,
      steps: [
        "Adatok: n(H₃PO₄) = 0,10 mol; n(NaOH) = 0,30 mol; M(Na₃PO₄) = 164 g/mol.",
        "Összefüggés: H₃PO₄ + 3 NaOH → Na₃PO₄ + 3 H₂O (1 : 3 : 1).",
        "Rendezés: az arány pontosan 1:3, tehát teljes neutralizáció történik.",
        "Behelyettesítés: n(Na₃PO₄) = 0,10 mol.",
        "Mértékegység-ellenőrzés: mol · g/mol = g.",
        "Számítás: m = 0,10 · 164 = 16,4 g.",
        "Értelmezés: háromszoros bázisfelesleg esetén a szabályos só keletkezik."
      ],
      explain: "A sav:bázis arány 1:3, ezért Na₃PO₄ képződik.",
      retry: "Ellenőrizd a H₃PO₄ + 3 NaOH egyenletet!"
    },
    {
      id: "nz-p11", type: "text",
      q: "Egy mezőgazdasági területről a talajvízbe nagy mennyiségű NH₄NO₃ és Ca(H₂PO₄)₂ mosódik ki. Magyarázd meg, miért vezet ez a közeli tó oxigénhiányához, és milyen lépésekben!",
      answer: "A műtrágyák NO₃⁻- és PO₄³⁻-ionokat juttatnak a vízbe. Ezek növényi tápanyagok, ezért a tóban felgyorsul az algák és vízinövények növekedése (eutrofizáció). A sűrű növényzet elsőre több oxigént termel, de gyorsan elpusztul; az elhalt biomasszát a baktériumok lebontják, és ehhez oldott oxigént fogyasztanak. Emellett a felszínt elfedő algák csökkentik a vízbe jutó fényt és a levegővel való érintkezést. A víz oxigéntartalma lecsökken, és a halak, gerinctelenek megfulladnak. A foszfor gyakran korlátos tápanyag, ezért a trisós mosószerek kiváltása is csökkenti a terhelést.",
      keywords: ["NO₃⁻", "PO₄³⁻", "algásodás", "oxigén", "baktériumok", "eutrofizáció"],
      accept: ["túltáplálás → algásodás → oxigénhiány", "a foszfát korlátos tápanyag"],
      explain: "A körforgás és a műtrágya hatása összekapcsolódik a víz ökológiájával.",
      retry: "Gondolj a tápanyag → növekedés → bomlás → oxigénfogyasztás sorra."
    },
    {
      id: "nz-p12", type: "text",
      q: "Összetett feladat: Egy műtrágyagyár ammóniát állít elő levegőből és hidrogénből, majd egy részét salétromsavvá oxidálja. (1) Írd fel az ammóniaszintézis egyenletét és a körülményeket! (2) Miért nem lehet a reakciót alacsony hőmérsékleten, nagy hozammal iparilag gazdaságosan végezni? (3) Írd fel az NH₃ → NO → HNO₃ lépéseket! (4) Milyen környezeti hatásai lehetnek a műtrágya elvesztésének?",
      answer: "(1) N₂ + 3 H₂ ⇌ 2 NH₃, exoterm, 400–500 °C, 150–250 bar, Fe katalizátor. (2) Bár az alacsony hőmérséklet növelné az egyensúlyi hozamot, a reakció ott túl lassú lenne; a katalizátor sem segít az egyensúlyon, csak a sebességen, ezért kompromisszumot kell kötni, és a nem reagált gázt vissza kell forgatni. (3) 4 NH₃ + 5 O₂ → 4 NO + 6 H₂O (Pt–Rh, 900 °C); 2 NO + O₂ → 2 NO₂; 4 NO₂ + O₂ + 2 H₂O → 4 HNO₃. (4) A kimosódó NH₄⁺/NO₃⁻ és a foszfátműtrágya NO₃⁻- és PO₄³⁻-ionjai eutrofizációt okoznak: algásodás, oxigénhiány, halpusztulás; a NO₃⁻ az ivóvízben is káros lehet; a gyártás és a felhasználás NOₓ-kibocsátása savas esőt és talajközeli ózont eredményez.",
      keywords: ["Haber–Bosch", "kompromisszum", "Ostwald", "eutrofizáció", "NOₓ"],
      accept: ["N₂ + 3H₂ ⇌ 2NH₃", "4NH₃ + 5O₂ → 4NO + 6H₂O", "túlzott műtrágya → algásodás"],
      explain: "A feladat összekapcsolja az egyensúlyt, a redoxit, az ipart és a környezetet.",
      retry: "Lépésről lépésre: szintézis → gazdaságosság → oxidáció → környezet."
    }
  ],
  pretest: [
    {
      id: "nz-pre1", type: "mcq",
      q: "Hány vegyértékelektronja van a nitrogén atomnak?",
      options: ["3", "5", "6", "7"],
      correct: 1,
      explain: "[He] 2s² 2p³, tehát öt vegyértékelektron.",
      retry: "A 15. csoport száma a vegyértékelektronok száma."
    },
    {
      id: "nz-pre2", type: "mcq",
      q: "Mi keletkezik réz és tömény salétromsav reakciójában?",
      options: ["H₂", "NO", "NO₂", "NH₃"],
      correct: 2,
      explain: "A tömény HNO₃ NO₂-vé (+4) redukálódik.",
      retry: "A tömény sav magasabb oxidációs számú terméket ad."
    },
    {
      id: "nz-pre3", type: "mcq",
      q: "Melyik foszfor módosulat a biztonságosabb, gyufákban használt?",
      options: ["Fehér foszfor", "Vörös foszfor", "Fekete foszfor", "P₄O₁₀"],
      correct: 1,
      explain: "A vörös foszfor hálózatos szerkezetű, nem mérgező, csak magasabb hőmérsékleten gyullad meg.",
      retry: "Irinyi János gyufájára gondolj."
    },
    {
      id: "nz-pre4", type: "numeric",
      q: "Hány mol NH₃ keletkezik elméletileg 2 mol N₂-ből?",
      answer: 4, unit: "mol", tolerance: 0,
      steps: ["N₂ + 3 H₂ → 2 NH₃.", "2 mol N₂ · (2 mol NH₃ / 1 mol N₂) = 4 mol NH₃."],
      explain: "A mólarány N₂:NH₃ = 1:2.",
      retry: "Használd az egyenlet együtthatóit."
    },
    {
      id: "nz-pre5", type: "text",
      q: "Mi az eutrofizáció rövid definíciója?",
      answer: "A vizek túltáplálása nitrogén- és foszforvegyületekkel, ami fokozott algásodáshoz, majd oxigénhiányhoz és vízi élőlények pusztulásához vezet.",
      keywords: ["túltáplálás", "nitrogén", "foszfor", "algásodás", "oxigénhiány"],
      accept: ["tápanyagtöbblet okozta algásodás", "N és P vegyületei okozzák"]
    }
  ],
  recall: [
    { id: "nz-r1", lessonId: "nitrogen-csoport-l1", q: "Miért inert a N₂?", a: "Az erős N≡N hármas kötés miatt.", accept: ["hármas kötés", "945 kJ/mol", "N≡N"] },
    { id: "nz-r2", lessonId: "nitrogen-csoport-l1", q: "Melyik reakcióval keletkezik Mg₃N₂?", a: "N₂ + 3 Mg → Mg₃N₂.", accept: ["N2 + 3Mg → Mg3N2", "magnézium égése levegőben"] },
    { id: "nz-r3", lessonId: "nitrogen-csoport-l2", q: "Milyen alakú az NH₃?", a: "Háromszögletes piramis.", accept: ["piramis", "trigonális piramis", "NH3"] },
    { id: "nz-r4", lessonId: "nitrogen-csoport-l2", q: "Mi a Haber–Bosch katalizátora?", a: "Vas (Fe), promóterekkel.", accept: ["Fe", "vas"] },
    { id: "nz-r5", lessonId: "nitrogen-csoport-l3", q: "Írd fel a NO₂ vízzel való reakcióját!", a: "3 NO₂ + H₂O → 2 HNO₃ + NO.", accept: ["3NO2 + H2O → 2HNO3 + NO"] },
    { id: "nz-r6", lessonId: "nitrogen-csoport-l4", q: "Melyik sav terméke NO, és melyik NO₂ rézzel?", a: "A híg HNO₃ NO-t, a tömény NO₂-t ad.", accept: ["híg → NO", "tömény → NO2"] },
    { id: "nz-r7", lessonId: "nitrogen-csoport-l5", q: "Mi a P₄O₁₀ tapasztalati képlete?", a: "P₂O₅.", accept: ["P2O5", "P₂O₅"] },
    { id: "nz-r8", lessonId: "nitrogen-csoport-l6", q: "Mi a denitrifikáció?", a: "NO₃⁻ anaerob baktériumok által N₂-gázzá alakítása.", accept: ["NO3- → N2", "nitrogén visszajut a levegőbe"] }
  ]
};
