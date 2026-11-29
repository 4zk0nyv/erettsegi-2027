/* Források: 2024-es emelt szintű követelmény – 4.4 Számítások a képlettel és a kémiai egyenlettel
   (helyi forrás (2.0: nem mellékelt), 3660–3694. sor);
   VIII_Sztöchiometria_Titrimetria_SE_Beni Szabolcs.pdf; VIII_Sztöchiometria_Titrimetria_SE_Pálla Tamas_pdf.pdf;
   VII_Szamolas_Keverékek_ELTE_Bánóczi Zoltán.pdf; VII_Sztöciometria (keverékek) 2_ELTE_Szalai István_pdf.pdf;
   IX_Sztöchiometria_Átalakulások, képletmeghatározás_SE_Beni Szabolcs.pdf; IX_Képletmeghatározás_SE_Béni Szabolcs_pdf.pdf;
   helyi forrás (2.0: nem mellékelt). */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["egyenletekkel"] = {
  intro: "Ez a témakör köti össze az egész kémiai számítást. A rendezett reakcióegyenlet azt mondja meg, melyik anyagból mennyi alakul át – minden többi adat (tömeg, gáztérfogat, oldatkoncentráció, hozam) csak ehhez az arányhoz csatlakozik. Ha a mol (<a href=\"#/tananyag/anyagmennyiseg\">anyagmennyiség</a>), a gáztörvények és az oldatok alapjaid rendben vannak, itt már csak a mólarányokra kell figyelned.",
  meta: {
    level: "emelt",
    estimatedMinutes: 210,
    objectives: [
      "Felírod és rendezel reakcióegyenleteket atom- és töltésmérleg alapján.",
      "Használod a mólarányokat tömeg, gáztérfogat és oldatkoncentráció között.",
      "Előrejelzed a korlátozó reagenset, és kiszámolod a felesleget.",
      "Kiszámolod az elméleti, tényleges és relatív hozamot.",
      "Elvégzed és értelmezed a titrálást, beleértve az indikátorválasztást.",
      "Kiszámolod elegyek és ionegyenletek alapján történő reakciókat."
    ],
    prerequisites: [
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A mólarányok alkalmazása az n = m/M összefüggésen alapul." },
      { id: "gazok", title: "Gázok", why: "Gázképződéssel járó reakcióknál a Vₘ és az pV = nRT kell a térfogathoz." },
      { id: "oldatok", title: "Oldatok, koncentráció", why: "Az oldatban lejátszódó reakcióknál a c = n/V és a hígítás alapjai szükségesek." }
    ],
    overview: [
      "1. lecke: reakcióegyenlet felírása, rendezése, tömegmegmaradás, ionegyenlet.",
      "2. lecke: mólarányok és az anyagmennyiség–tömeg–térfogat–koncentráció híd.",
      "3. lecke: korlátozó reagens, felesleg, szennyezettség.",
      "4. lecke: hozamfogalmak és a termelési százalék.",
      "5. lecke: titrálás, mérőoldat, ekvivalenciapont, indikátor, titrálási görbe.",
      "6. lecke: elegyek, ionegyenletes számítások, visszatitrálás."
    ],
    route: [
      "1. Ismételd át a molt, a moláris tömeget és a gáztérfogatot.",
      "2. Tanuld meg az egyenletrendezést és a mólarány értelmezését.",
      "3. Gyakorold a korlátozó reagens meghatározását és a hozamot.",
      "4. Tanuld meg a titrálás menetét és az indikátorválasztást.",
      "5. Végül oldd meg az elegyes és visszatitrálásos összetett feladatokat."
    ],
    sources: [
      { label: "2024-es emelt követelmény – 4.4 Számítások a képlettel és a kémiai egyenlettel", path: "helyi forrás (2.0: nem mellékelt)", covers: "4.4, 3660–3694. sor: sztöchiometria, hozam, szennyezettség, elegyek." },
      { label: "VIII_Sztöchiometria_Titrimetria_SE_Beni Szabolcs.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kidolgozott sztöchiometriai és titrálási példák." },
      { label: "VIII_Sztöchiometria_Titrimetria_SE_Pálla Tamas_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Érettségi típusú titrálási feladatok." },
      { label: "VII_Szamolas_Keverékek_ELTE_Bánóczi Zoltán.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elegyek reakcióinak számítása." },
      { label: "VII_Sztöciometria (keverékek) 2_ELTE_Szalai István_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Érettségi feladatok keverékekre." },
      { label: "IX_Sztöchiometria_Átalakulások, képletmeghatározás_SE_Beni Szabolcs.pdf", path: "", covers: "Átalakulások, képletmeghatározás reakcióegyenlet alapján." },
      { label: "altalanos_kemia.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakcióegyenlet jelentései, tömegmegmaradás." }
    ]
  },
  sections: [
    {
      id: "egyenletekkel-l1",
      title: "A reakcióegyenlet felírása és rendezése",
      minutes: 26,
      objectives: [
        "Felírod egy kémiai reakciót jelölésekkel (↑, ↓, ⇌).",
        "Rendezed az egyenletet atom- és töltésmérleggel.",
        "Elmondod, mit jelent a sztöchiometriai egyenlet."
      ],
      prerequisites: ["Vegyjelek és vegyértékek", "Ionok töltése"],
      html: `
        <p>A <b>kémiai egyenlet</b> a reakcióban részt vevő anyagok átalakulását írja le vegyjelekkel és egyenlőségi jellel (vagy nyíllal). Bal oldalon a <b>kiinduló anyagok</b> (reagensek), jobb oldalon a <b>termékek</b> állnak. A nyíl iránya a reakció irányát mutatja; megfordíthatatlan reakciónál →, egyensúlynál ⇌ jelet használunk.</p>
        <p>Kiegészítő jelölések: <b>↑</b> fejlődő gáz, <b>↓</b> kivált csapadék, (s), (l), (g), (aq) a halmazállapot.</p>
        <h4>A tömegmegmaradás törvénye</h4>
        <p>A reakció során az atomok nem tűnnek el és nem keletkeznek: az egyes elemek atomjainak száma a bal és a jobb oldalon <b>megegyezik</b>. Ezért kell az egyenletet <b>sztöchiometriai együtthatókkal</b> rendezni. Az együtthatók a legkisebb egész számok, amelyekkel a mérleg teljesül.</p>
        <div class="formula-block">Σ atomok (bal) = Σ atomok (jobb) &nbsp;&nbsp; Σ töltések (bal) = Σ töltések (jobb) &nbsp;&nbsp; m(reagensek) = m(termékek)</div>
        <p>Ionos egyenletnél emellett a <b>töltésmérleg</b> is teljesül: a bal és jobb oldal töltéseinek összege megegyezik. <span class="badge badge-brand">EMELT</span> Redoxireakcióknál az elektronok számát is ki kell egyenlíteni (lásd a redoxi témakört).</p>
        <h4>Kidolgozott példa – egyenlet rendezése mérleggel</h4>
        <p>Rendezd az egyenletet: CaCO₃ + HCl → CaCl₂ + H₂O + CO₂↑</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> a vegyjelek adottak; nincs mértékegység-átváltás, az „egységek” itt az atomok darabszámai.</div>
          <div><b>2. Összefüggés:</b> a tömegmegmaradás miatt minden elem atomjainak száma megegyezik a két oldalon.</div>
          <div><b>3. Átrendezés:</b> először a fém- és nemfém-atomokat, utoljára a hidrogént és az oxigént egyenlítjük ki; az együtthatók legyenek a legkisebb egészek.</div>
          <div><b>4. Behelyettesítés (mérleg):</b> Ca: 1 = 1 ✓; C: 1 = 1 ✓; O: 3 = 1 + 2 ✓; H: HCl-ben 1, jobboldalt 2 → HCl elé 2; ekkor Cl: 2 = 2 ✓. Végeredmény: CaCO₃ + <b>2</b>HCl → CaCl₂ + H₂O + CO₂↑.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> az atomok száma mindkét oldalon „darab”; a mérleg minden elemre teljesül.</div>
          <div><b>6. Kerekítés:</b> az együtthatók egész számok: 1 : 2 : 1 : 1 : 1.</div>
          <div><b>7. Értelmezés:</b> egy mól CaCO₃-hoz két mól HCl kell, és egy mól CO₂ keletkezik – ez a mólarány lesz a számítás alapja.</div>
        </div>
        <h4>Kidolgozott példa – ionegyenlet és töltésmérleg</h4>
        <p>Hogyan írjuk fel ionos alakban a NaCl és AgNO₃ oldatának reakcióját?</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> NaCl(aq) + AgNO₃(aq) → AgCl↓ + NaNO₃(aq); az erős elektrolitokat ionjaikra bontjuk.</div>
          <div><b>2. Összefüggés:</b> a molekuláris egyenletből a közös ionokat (Na⁺, NO₃⁻) kiejtjük, mert nem vesznek részt a reakcióban.</div>
          <div><b>3. Átrendezés:</b> NaCl → Na⁺ + Cl⁻; AgNO₃ → Ag⁺ + NO₃⁻; a termékeknél AgCl szilárd marad, NaNO₃ → Na⁺ + NO₃⁻.</div>
          <div><b>4. Behelyettesítés:</b> Na⁺ + Cl⁻ + Ag⁺ + NO₃⁻ → AgCl↓ + Na⁺ + NO₃⁻, amiből Ag⁺ + Cl⁻ → AgCl↓.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> atommérleg: 1 Ag, 1 Cl mindkét oldal; töltésmérleg: (+1) + (−1) = 0 és 0 ✓.</div>
          <div><b>6. Kerekítés:</b> az együtthatók 1 : 1 : 1.</div>
          <div><b>7. Értelmezés:</b> a csapadék az ezüst-klorid; a nátrium- és nitrátionok „néző ionok”, koncentrációjuk a reakció során nem változik.</div>
        </div>
        <p><b>Az egyenlet három jelentése:</b> (1) minőségi: mely anyagok reagálnak és mi keletkezik; (2) mennyiségi: mólarányok (pl. 2 mol HCl / 1 mol CaCO₃); (3) tömegi: a mólarányokból és a moláris tömegből tömegarányok származnak. <span class="badge badge-brand">EMELT</span> Ionos alakban a töltésmérleg a negyedik ellenőrzési pont.</p>
        <div class="callout"><b>Gyakori hiba:</b> az együtthatót az indexbe írni (pl. 2H₂O helyett H₂O₂). Az <i>index</i> a molekulán belüli atomok számát, az <i>együttható</i> a molekulák számát jelenti: 2H₂O = két vízmolekula = 4 H-atom + 2 O-atom.</div>
      `,
      commonMistakes: [
        { mistake: "Az indexet változtatja a rendezés során.", why: "Az index a vegyület képletéhez tartozik, csak az együttható változhat." },
        { mistake: "A töltésmérleget nem ellenőrzi ionegyenletnél.", why: "Az atomok mellett a töltések összege is megegyezik a két oldalon." },
        { mistake: "Nem a legkisebb egész együtthatókat használja.", why: "A sztöchiometriai egyenletben az együtthatókat egyszerűsíteni kell (pl. 4:2:4 helyett 2:1:2)." },
        { mistake: "A felírásnál elfelejti a gáz- vagy csapadékjelet.", why: "A ↑ és ↓ jelek a megfigyelhető jelenséget írják le, és gyakran a feladat is kéri őket." }
      ],
      summary: [
        "A reakcióegyenlet bal oldalán a reagensek, jobbon a termékek állnak.",
        "A tömegmegmaradás miatt minden elem atomjainak száma megegyezik.",
        "Az együtthatók a legkisebb egész számok, amelyekkel a mérleg teljesül.",
        "Ionos egyenletnél a töltésmérleg is kötelező.",
        "↑ = gázfejlődés, ↓ = csapadék, ⇌ = egyensúly."
      ],
      selfCheck: [
        "Mi a különbség az index és az együttható között?",
        "Miért kell az egyenletet rendezni a számítás előtt?",
        "Hogyan ellenőrzöd egy ionegyenlet helyességét?",
        "Mit jelent a CaCO₃ + 2HCl reakcióban a 2-es együttható?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.4 Sztöchiometria", path: "helyi forrás (2.0: nem mellékelt)", covers: "A kémiai egyenlet jelentései, használata sztöchiometriai számításokban (3677–3686. sor)." },
        { label: "altalanos_kemia.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakcióegyenletek felírása, tömegmegmaradás." },
        { label: "IX_Sztöchiometria_Átalakulások, képletmeghatározás_SE_Beni Szabolcs.pdf", path: "", covers: "Egyenlet alkalmazása átalakulások számításában." }
      ]
    },
    {
      id: "egyenletekkel-l2",
      title: "Mólarányok: tömeg, térfogat és koncentráció kapcsolása",
      minutes: 30,
      objectives: [
        "Kiolvasod a mólarányt a rendezett egyenletből.",
        "Átváltod a tömegt anyagmennyiségre, majd a keresett mennyiségre.",
        "Gázfejlődésnél és oldatoknál használod a megfelelő átváltást."
      ],
      prerequisites: ["Reakcióegyenlet rendezése", "Moláris tömeg", "Moláris térfogat", "Molkoncentráció"],
      html: `
        <p>A <b>mólarány</b> a rendezett egyenlet együtthatóiból számolt arány. Ha az egyenlet aA + bB → cC + dD, akkor n(A) : n(B) : n(C) : n(D) = a : b : c : d. A számítás mindig az <b>anyagmennyiségen</b> keresztül megy:</p>
        <div class="formula-block">m → n = m/M → mólarány → n(keresett) → m = n·M &nbsp; vagy &nbsp; V = n·Vₘ &nbsp; vagy &nbsp; V<sub>oldat</sub> = n/c</div>
        <p>A térfogatok aránya gázokra szintén a mólarány (Avogadro törvénye), de csak azonos hőmérsékleten és nyomáson. Oldatoknál a koncentráció és térfogat kapcsolatát a c = n/V egyenlet adja.</p>
        <h4>A számítás öt lépése</h4>
        <div class="step-list">
          <div>1. Rendezd az egyenletet, és írd fel a mólarányt.</div>
          <div>2. Váltsd az ismert mennyiséget anyagmennyiségbe (m/M, V/Vₘ vagy c·V).</div>
          <div>3. Szorozd be a mólaránnyal a keresett anyag n-jét.</div>
          <div>4. Váltsd vissza a kért mennyiségbe (m, V gáz vagy V oldat).</div>
          <div>5. Ellenőrizd a mértékegységet és a nagyságrendet.</div>
        </div>
        <h4>Kidolgozott példa – tömegből gáztérfogat és oldatmennyiség</h4>
        <p>10,0 g CaCO₃-hoz 2,00 mol/dm³ sósavat adunk. Mennyi CO₂ keletkezik 25 °C-on, és mennyi sósavoldat fogy? (CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑; M(CaCO₃) = 100,1 g/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> m(CaCO₃) = 10,0 g; M = 100,1 g/mol; c(HCl) = 2,00 mol/dm³; Vₘ = 24,5 dm³/mol; mólarány CaCO₃ : HCl : CO₂ = 1 : 2 : 1.</div>
          <div><b>2. Összefüggés:</b> n = m/M; n(CO₂) = n(CaCO₃)·(1/1); n(HCl) = n(CaCO₃)·(2/1); V(CO₂) = n·Vₘ; V(HCl-oldat) = n/c.</div>
          <div><b>3. Átrendezés:</b> a fenti képleteket egymás után alkalmazzuk; a mólarány az együtthatók hányadosa.</div>
          <div><b>4. Behelyettesítés:</b> n(CaCO₃) = 10,0/100,1 = 0,0999 mol; n(CO₂) = 0,0999 mol; V(CO₂) = 0,0999·24,5 = 2,45 dm³; n(HCl) = 0,1998 mol; V(HCl) = 0,1998/2,00 = 0,0999 dm³ = 99,9 cm³.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> g/(g/mol) = mol; mol·dm³/mol = dm³; mol/(mol/dm³) = dm³.</div>
          <div><b>6. Kerekítés:</b> 2,45 dm³ CO₂ és 99,9 cm³ sósav.</div>
          <div><b>7. Értelmezés:</b> a CO₂ térfogata a CaCO₃ anyagmennyiségéből jön, a sósavé viszont kétszer ennyi anyagmennyiséget jelent – ezért kb. 100 cm³ töményebb sav kell.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a mólarányt közvetlenül tömegaránynak tekinti. A 1 : 2 arány <i>mólokra</i> vonatkozik; tömegarány csak a moláris tömeggel való szorzás után adódik. <span class="badge badge-brand">EMELT</span> Hasonló módon a térfogatarány is csak gázokra egyenlő a mólaránnyal, oldatokra nem.</div>
        <p>Kapcsolódás: a gáztérfogat átváltását a <a href="#/tananyag/gazok">gázok</a>, az oldatét az <a href="#/tananyag/oldatok">oldatok</a> témakörben találod részletesen.</p>
      `,
      commonMistakes: [
        { mistake: "A mólarányt tömegarányként használja.", why: "Az együtthatók anyagmennyiségekre vonatkoznak; a tömeghez n·M kell." },
        { mistake: "Nem rendezi az egyenletet a számítás előtt.", why: "A hibás együtthatók hibás mólarányt, tehát hibás eredményt adnak." },
        { mistake: "Gáztérfogatot 22,41 dm³/mol-lel számol 25 °C-on.", why: "25 °C-hoz 24,5 dm³/mol tartozik; a hőmérsékletet mindig ellenőrizd." },
        { mistake: "Az oldat térfogatát az anyagmennyiség szorzataként keresi.", why: "V = n/c, nem n·c." }
      ],
      summary: [
        "A mólarány az együtthatók aránya: n(A):n(B) = a:b.",
        "Minden számítás az anyagmennyiségen (n) megy keresztül.",
        "Tömeg: n = m/M; gáz: V = n·Vₘ; oldat: V = n/c.",
        "Gázoknál a térfogatarány = mólarány (azonos T, p).",
        "A végeredményt mértékegységgel és nagyságrend-del ellenőrizd."
      ],
      selfCheck: [
        "Hogyan olvasod ki a mólarányt az egyenletből?",
        "Mekkora V(CO₂) 0,100 mol CaCO₃-ból 25 °C-on?",
        "Miért nem használható a mólarány közvetlenül tömegre?",
        "Hogyan számolod a szükséges oldat térfogatát n és c ismeretében?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.4 Sztöchiometria", path: "helyi forrás (2.0: nem mellékelt)", covers: "Mólarányok, sztöchiometriai számítások (3680–3686. sor)." },
        { label: "VIII_Sztöchiometria_Titrimetria_SE_Beni Szabolcs.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kidolgozott mólarányos feladatok." },
        { label: "VI_Szamolas_Gazok_ELTE_Varga Imre.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gázképződéssel járó reakciók térfogatszámítása." }
      ]
    },
    {
      id: "egyenletekkel-l3",
      title: "Korlátozó reagens, felesleg és szennyezettség",
      minutes: 28,
      objectives: [
        "Meghatározod, melyik reagens fogy el először.",
        "Kiszámolod a másik reagens feleslegét.",
        "Beépíted a szennyezettséget a számításba."
      ],
      prerequisites: ["Mólarányok", "Tömegszázalék"],
      html: `
        <p>A reakció addig tart, amíg a <b>korlátozó reagens</b> (a „hiányanyag”) el nem fogy. A másik reagensből <b>felesleg</b> marad. A termék mennyiségét mindig a korlátozó reagens határozza meg.</p>
        <div class="step-list">
          <div>1. Számold ki minden reagens anyagmennyiségét (n = m/M, n = c·V vagy n = V/Vₘ).</div>
          <div>2. Oszd el őket a saját együtthatójukkal: n/a, n/b, … Ezek „reakcióegységek” számai.</div>
          <div>3. A legkisebb értékű reagens a korlátozó.</div>
          <div>4. A terméket a korlátozó reagensből számold: n(termék) = (n(korlátozó)/ν(korlátozó))·ν(termék).</div>
          <div>5. A felesleg = kiinduló n − elfogyasztott n; tömegben m = n·M.</div>
        </div>
        <div class="formula-block">n(B)/ν(B) → korlátozó reagens &nbsp;&nbsp; n(felesleg) = n(kiinduló) − ν(B)·(n/ν)<sub>min</sub> &nbsp;&nbsp; m(tiszta) = w·m(minta)</div>
        <p>A <b>szennyezettséget</b> úgy kezeljük, hogy a minta tömegét a tisztaság tényezőjével szorozzuk: m(tiszta anyag) = w·m(minta). A szennyező anyag nem vesz részt a reakcióban (hacsak a feladat mást nem mond).</p>
        <h4>Kidolgozott példa – korlátozó reagens és felesleg</h4>
        <p>5,40 g Al és 14,2 g Cl₂ reagál. Mennyi AlCl₃ keletkezik, és mennyi aluminium marad feleslegben? (2Al + 3Cl₂ → 2AlCl₃; M(Al) = 27,0; M(Cl₂) = 70,9; M(AlCl₃) = 133,3 g/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> m(Al) = 5,40 g; M(Al) = 27,0 g/mol; m(Cl₂) = 14,2 g; M(Cl₂) = 70,9 g/mol; együtthatók: 2 : 3 : 2.</div>
          <div><b>2. Összefüggés:</b> n = m/M; a korlátozó reagenst az n/ν hányadosok összehasonlításával találjuk meg; n(termék) = (n/ν)min · ν(termék).</div>
          <div><b>3. Átrendezés:</b> n(Al) = 5,40/27,0; n(Cl₂) = 14,2/70,9; n/ν(Al) = n(Al)/2; n/ν(Cl₂) = n(Cl₂)/3; felesleg = n(Al) − 2·(n/ν)min.</div>
          <div><b>4. Behelyettesítés:</b> n(Al) = 0,200 mol; n(Cl₂) = 0,200 mol; n/ν: Al → 0,100; Cl₂ → 0,0667. A Cl₂ a korlátozó. n(AlCl₃) = 0,0667·2 = 0,200 mol → m = 0,200·133,3 = 26,7 g. Elfogyasztott Al: 0,0667·2 = 0,133 mol = 3,60 g; felesleg: 5,40 − 3,60 = 1,80 g.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> g/(g/mol) = mol; mol/(egyttható) = „reakcióegység”; mol·g/mol = g.</div>
          <div><b>6. Kerekítés:</b> 26,7 g AlCl₃ és 1,80 g Al felesleg.</div>
          <div><b>7. Értelmezés:</b> bár a két anyag anyagmennyisége azonos (0,200 mol), a reakció három Cl₂-t igényel két Al-hoz, ezért a klór fogy el előbb.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> összehasonlítani a tömegeket vagy az anyagmennyiségeket együtthatók nélkül. Mindig az n/ν értékeket nézd! <span class="badge badge-brand">EMELT</span> A szennyezett minta tömegét először a tisztasági tényezővel kell korrigálni, különben a termék mennyiségét túlbecsüli.</div>
      `,
      commonMistakes: [
        { mistake: "A nagyobb tömegű reagenst tartja feleslegben lévőnek.", why: "A döntés az n/ν arányokon múlik, nem a tömegeken." },
        { mistake: "A terméket a feleslegben lévő reagensből számolja.", why: "A terméket mindig a korlátozó reagens határozza meg." },
        { mistake: "A felesleget nem változtatja át tömegre a kérdés szerint.", why: "A felesleget a feladat gyakran grammban kéri: m = n·M." },
        { mistake: "A szennyezettséget utólag vonja le a termékből.", why: "A szennyező nem reagál, ezért a kiinduló anyag tömegét kell korrigálni." }
      ],
      summary: [
        "A korlátozó reagens fogy el először; ez határozza meg a hozamot.",
        "A döntés: n/ν értékek összehasonlítása.",
        "A felesleg = kiinduló n − elfogyasztott n.",
        "Szennyezett mintánál m(tiszta) = w·m(minta).",
        "A terméket mindig a korlátozó reagensből számold."
      ],
      selfCheck: [
        "Hogyan találod meg a korlátozó reagenst?",
        "Miért nem elég az anyagmennyiségeket összehasonlítani?",
        "Hogyan számolod a felesleget grammban?",
        "Mit jelent a 95,0%-os tisztaság a számításban?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.4 Sztöchiometria", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szennyezettség és sztöchiometriai számítások (3677–3686. sor)." },
        { label: "VII_Szamolas_Keverékek_ELTE_Bánóczi Zoltán.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Keverékek és felesleg számítása." },
        { label: "IX_Képletmeghatározás_SE_Béni Szabolcs_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szennyezettséget tartalmazó érettségi feladatok." }
      ]
    },
    {
      id: "egyenletekkel-l4",
      title: "Hozam: elméleti, tényleges és relatív",
      minutes: 24,
      objectives: [
        "Megkülönbözteted a három hozamfogalmat.",
        "Kiszámolod a termelési százalékot.",
        "Figyelembe veszed a szennyezettséget és a veszteséget."
      ],
      prerequisites: ["Mólarányok", "Korlátozó reagens", "Százalékszámítás"],
      html: `
        <p>Az <b>elméleti hozam</b> az a maximális termékmennyiség, ami a korlátozó reagensből tökéletes körülmények között keletkezne. A <b>tényleges hozam</b> a laborban vagy az iparban tényleg megkapott mennyiség. A <b>relatív hozam</b> (termelési százalék) a kettő aránya:</p>
        <div class="formula-block">η = m(tényleges) / m(elméleti) · 100% &nbsp; &nbsp; η = n(tényleges) / n(elméleti) · 100%</div>
        <p>A tényleges hozam mindig kisebb az elméletinél, mert a reakció nem teljes, van anyagveszteség (szűrés, átöntés, párolgás), és a kiinduló anyag lehet szennyezett. A hivatalos követelmény a „termelési százalék” kifejezést használja.</p>
        <h4>Kidolgozott példa – termelési százalék</h4>
        <p>10,0 g CaCO₃ hevítéséből 5,04 g CaO-hoz jutunk. Mennyi a termelési százalék? (CaCO₃ → CaO + CO₂↑; M(CaCO₃) = 100,1; M(CaO) = 56,1 g/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> m(CaCO₃) = 10,0 g; M(CaCO₃) = 100,1 g/mol; M(CaO) = 56,1 g/mol; m(tényleges CaO) = 5,04 g.</div>
          <div><b>2. Összefüggés:</b> n(CaCO₃) = m/M; a mólarány 1:1, tehát n(CaO)elméleti = n(CaCO₃); m(elméleti) = n·M; η = m(tényleges)/m(elméleti)·100%.</div>
          <div><b>3. Átrendezés:</b> m(elméleti) = [m(CaCO₃)/M(CaCO₃)]·M(CaO), majd az arány képlete.</div>
          <div><b>4. Behelyettesítés:</b> n = 10,0/100,1 = 0,0999 mol; m(elméleti) = 0,0999·56,1 = 5,60 g; η = 5,04/5,60·100% = 90,0%.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> g/(g/mol) = mol; mol·g/mol = g; g/g·100% = %.</div>
          <div><b>6. Kerekítés:</b> 90,0%.</div>
          <div><b>7. Értelmezés:</b> a termék 10%-a „elveszett”; ez a gyakorlatban a nem teljes átalakulásnak és a kezelési veszteségeknek tudható be.</div>
        </div>
        <p>Ha a kiinduló anyag szennyezett <b>és</b> a hozam sem 100%, a két tényezőt egymás után kell alkalmazni: először a tisztasággal korrigált tömegből számoljuk az elméleti hozamot, majd azt szorozzuk a relatív hozammal.</p>
        <div class="callout"><b>Gyakori hiba:</b> a tényleges hozamot osztja el az elméletivel fordítva, vagy a százalékot nem szorozza 100-zal. <span class="badge badge-brand">EMELT</span> A hozam nem növeli a terméket a elméleti fölé: ha a számítás η &gt; 100%-ot ad, biztosan hibás az elméleti hozam vagy a mérés.</div>
      `,
      commonMistakes: [
        { mistake: "A tényleges hozamot tartja elméleti hozamnak.", why: "Az elméleti a maximális, számított érték; a tényleges a mért, mindig kisebb." },
        { mistake: "A hozamot a kiinduló anyag tömegére vonatkoztatja.", why: "A termelési százalék a tényleges és az elméleti termék aránya." },
        { mistake: "A szennyezettséget és a hozamot összeadja.", why: "A két korrekció egymást szorozza, nem adja." },
        { mistake: "100% feletti hozamot ad meg.", why: "A veszteségek miatt a relatív hozam legfeljebb 100% lehet." }
      ],
      summary: [
        "Elméleti hozam: a korlátozó reagensből számolt maximum.",
        "Tényleges hozam: a ténylegesen megkapott termék.",
        "η = m(tényleges)/m(elméleti)·100%.",
        "A veszteségek és a szennyezettség miatt η < 100%.",
        "Szennyezettség és hozam együtt: egymás után korrigálj."
      ],
      selfCheck: [
        "Mi a különbség az elméleti és a tényleges hozam között?",
        "Hogyan számolod a termelési százalékot?",
        "Miért nem lehet 100% feletti a hozam?",
        "Hogyan befolyásolja a szennyezettség az elméleti hozamot?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.4 Sztöchiometria", path: "helyi forrás (2.0: nem mellékelt)", covers: "Termelési százalék, szennyezettség (3677–3686. sor)." },
        { label: "VIII_Sztöchiometria_Titrimetria_SE_Beni Szabolcs.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hozamszámítások kidolgozva." },
        { label: "IX_Képletmeghatározás_SE_Béni Szabolcs_pdf (1).pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Érettségi feladatok hozammal és szennyezettséggel." }
      ]
    },
    {
      id: "egyenletekkel-l5",
      title: "Titrálás: mérőoldat, ekvivalenciapont és indikátor",
      minutes: 32,
      objectives: [
        "Leírod a titrálás menetét és a mérőoldat fogalmát.",
        "Kiszámolod egy ismeretlen oldat koncentrációját a fogyott mérőoldatból.",
        "Indikátort választasz a titrálási görbe alapján."
      ],
      prerequisites: ["Molkoncentráció", "Neutralizáció", "Sav–bázis kémhatás"],
      html: `
        <p>A <b>titrálás</b> olyan analitikai módszer, amelyben egy ismert koncentrációjú oldatot (a <b>mérőoldatot</b>) burettéből fokozatosan adunk a vizsgált oldathoz addig, amíg a reakció éppen teljessé válik. Ezt a pontot <b>ekvivalenciapontnak</b> (vagy ekvivalenciának) nevezzük.</p>
        <p>A mérőoldatnak ismert, pontos koncentrációjúnak és stabilnak kell lennie (pl. 0,100 mol/dm³ NaOH vagy HCl). Az ekvivalenciapontot <b>indikátorral</b> (színváltozás), pH-mérővel (titrálási görbe) vagy vezetőképesség mérésével jelezzük.</p>
        <div class="formula-block">n(mérőoldat) = c·V &nbsp;&nbsp;&nbsp; n(vizsgált) = n(mérőoldat) · (ν vizsgált / ν mérőoldat) &nbsp;&nbsp;&nbsp; c(vizsgált) = n(vizsgált)/V(vizsgált)</div>
        <h4>A titrálás lépései</h4>
        <div class="step-list">
          <div>1. Pipettával mérjük ki a vizsgált oldat ismert térfogatát (pl. 25,00 cm³).</div>
          <div>2. Hozzáadunk néhány csepp megfelelő indikátort.</div>
          <div>3. A burettébe töltött mérőoldatot lassan adagoljuk, közben folyamatosan keverjük.</div>
          <div>4. A színváltozás első tartós megjelenésénél leolvassuk a fogyott térfogatot.</div>
          <div>5. A mérőoldat anyagmennyiségéből és a mólarányból kiszámoljuk a keresett koncentrációt.</div>
        </div>
        <h4>Kidolgozott példa – sósav koncentrációjának meghatározása</h4>
        <p>25,00 cm³ ismeretlen koncentrációjú HCl-oldatot 0,100 mol/dm³ NaOH-oldattal titrálunk. Az ekvivalenciaponthoz 23,80 cm³ mérőoldat fogyott. Mennyi c(HCl)? (HCl + NaOH → NaCl + H₂O)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> V(HCl) = 25,00 cm³ = 0,02500 dm³; c(NaOH) = 0,100 mol/dm³; V(NaOH) = 23,80 cm³ = 0,02380 dm³; mólarány HCl : NaOH = 1 : 1.</div>
          <div><b>2. Összefüggés:</b> n(NaOH) = c·V; az ekvivalenciapontban n(HCl) = n(NaOH); c(HCl) = n(HCl)/V(HCl).</div>
          <div><b>3. Átrendezés:</b> c(HCl) = c(NaOH)·V(NaOH)/V(HCl).</div>
          <div><b>4. Behelyettesítés:</b> n(NaOH) = 0,100·0,02380 = 0,002380 mol; n(HCl) = 0,002380 mol; c(HCl) = 0,002380/0,02500 = 0,0952 mol/dm³.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> mol/dm³·dm³ = mol; mol/dm³ a keresett egység.</div>
          <div><b>6. Kerekítés:</b> 0,0952 mol/dm³.</div>
          <div><b>7. Értelmezés:</b> a kapott koncentráció kissé kisebb a mérőoldaténál, ami összhangban van azzal, hogy kevesebb NaOH kellett, mint a HCl térfogata.</div>
        </div>
        <h4>Titrálási görbe és indikátor <span class="badge badge-brand">EMELT</span></h4>
        <p>Ha a pH-t a hozzáadott mérőoldat térfogatának függvényében ábrázoljuk, <b>titrálási görbét</b> kapunk. Az ekvivalenciapontnál a görbe meredeken ugrik; egy erős sav – erős bázis titrálásnál ez az ugrás a pH ≈ 7 körül van, ezért mind a metilnarancs, mind a fenolftalein megfelel. <b>Gyenge sav erős bázissal</b> történő titrálásakor az ekvivalenciapont lúgos (pH ≈ 8–9), ezért <b>fenolftaleint</b> (átmeneti tartomány: pH 8,2–10,0) kell választani; a metilnarancs (3,1–4,4) korán színét változtatná.</p>
        <p>A görbe <b>fél-ekvivalenciapontján</b> (a szükséges mérőoldat felénél) pH = p(Ka), azaz a gyenge sav disszociációs állandójának negatív logaritma – ez egy gyakori emelt szintű adatértelmezési kérdés.</p>
        <div class="callout"><b>Gyakori hiba:</b> a burettéből leolvasott térfogatot cm³-ben hagyja a c = n/V számításban. 23,80 cm³ = 0,02380 dm³. <span class="badge badge-brand">EMELT</span> A színváltozás nem mindig pontosan az ekvivalenciapont: az indikátor átmeneti tartománya okozta különbség a titrálási hiba.</div>
      `,
      commonMistakes: [
        { mistake: "A mérőoldat térfogatát a vizsgált oldat térfogataként használja.", why: "A nevező mindig a vizsgált oldat pipettával kimért térfogata." },
        { mistake: "Nem veszi figyelembe a mólarányt nem 1:1 esetben.", why: "Pl. H₂SO₄ + 2NaOH esetén n(NaOH) = 2·n(H₂SO₄)." },
        { mistake: "Gyenge sav titrálásához metilnarancsot választ.", why: "Az ekvivalenciapont lúgos, ezért fenolftalein kell." },
        { mistake: "A cm³-t nem váltja dm³-re.", why: "23,80 cm³ = 0,02380 dm³; a mol/dm³ egység miatt ez kötelező." }
      ],
      summary: [
        "A mérőoldat ismert koncentrációjú oldat.",
        "Az ekvivalenciapontban a reagensek anyagmennyisége mólarányban van.",
        "n(mérőoldat) = c·V; c(vizsgált) = n(vizsgált)/V(vizsgált).",
        "Az indikátort a görbe ekvivalenciapont körüli ugrása alapján választjuk.",
        "Gyenge sav + erős bázis: fenolftalein; fél-ekvivalenciapont: pH = pKa."
      ],
      selfCheck: [
        "Mi a mérőoldat és mi az ekvivalenciapont?",
        "Hogyan számolod c(HCl)-t 25,00 cm³ mintából és 23,80 cm³ 0,100 M NaOH-ból?",
        "Miért nem jó metilnarancs ecetsav titrálásához?",
        "Mit jelent a pH a fél-ekvivalenciapontban?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.4 Sztöchiometria", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldatok összetételére és koncentrációjára épülő titrálási számítások." },
        { label: "VIII_Sztöchiometria_Titrimetria_SE_Beni Szabolcs.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kidolgozott titrálási számítások." },
        { label: "VIII_Sztöchiometria_Titrimetria_SE_Pálla Tamas_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Érettségi típusú titrálási adatok." }
      ]
    },
    {
      id: "egyenletekkel-l6",
      title: "Elegyek, ionegyenletek és visszatitrálás",
      minutes: 32,
      objectives: [
        "Kétkomponensű elegy esetén két egyenletet állítasz fel.",
        "Ionegyenlet alapján számolod a csapadék vagy a reagáló ion mennyiségét.",
        "Visszatitrálással határozod meg a reagáló anyag mennyiségét."
      ],
      prerequisites: ["Mólarányok", "Korlátozó reagens", "Titrálás", "Ionegyenlet"],
      html: `
        <p>Az <b>elegy</b> több anyag keveréke. Ha mindkét komponens reagál a hozzáadott reagenszel, akkor két ismeretlen anyagmennyiséghez <b>két egyenletet</b> kell felírni: egyet az anyagmennyiségekre (vagy a gáz mennyiségére), egyet a tömegre.</p>
        <div class="formula-block">n(A) + n(B) = n(mért termék) &nbsp;&nbsp; M(A)·n(A) + M(B)·n(B) = m(elegy)</div>
        <h4>Kidolgozott példa – Mg és Zn keveréke</h4>
        <p>1,00 g Mg–Zn keveréket felesleges sósavval kezelünk; 0,448 dm³ H₂ keletkezik 25 °C-on. Mennyi a Mg tömegszázaléka? (M(Mg) = 24,3; M(Zn) = 65,4 g/mol; Vₘ = 24,5 dm³/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> m(elegy) = 1,00 g; V(H₂) = 0,448 dm³; Vₘ = 24,5 dm³/mol; M(Mg) = 24,3; M(Zn) = 65,4 g/mol. Reakciók: Mg + 2HCl → MgCl₂ + H₂; Zn + 2HCl → ZnCl₂ + H₂.</div>
          <div><b>2. Összefüggés:</b> mindkét fém 1 molja 1 mol H₂-t ad, tehát n(Mg) + n(Zn) = n(H₂); a tömegmérleg: 24,3·n(Mg) + 65,4·n(Zn) = 1,00 g.</div>
          <div><b>3. Átrendezés:</b> n(H₂) = V/Vₘ = 0,448/24,5; legyen x = n(Mg), y = n(Zn); ekkor x + y = n(H₂), és x = n(H₂) − y; ezt behelyettesítjük a tömegmérlegbe.</div>
          <div><b>4. Behelyettesítés:</b> n(H₂) = 0,01829 mol; 24,3·(0,01829 − y) + 65,4y = 1,00 → 0,444 + 41,1y = 1,00 → y = 0,01352 mol (Zn); x = 0,00477 mol (Mg). m(Mg) = 0,00477·24,3 = 0,116 g.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> dm³/(dm³/mol) = mol; mol·g/mol = g; g/g·100% = %.</div>
          <div><b>6. Kerekítés:</b> m(Mg) = 0,116 g, tehát 11,6 tömeg% Mg (és 88,4% Zn).</div>
          <div><b>7. Értelmezés:</b> ellenőrzés: m(Zn) = 0,01352·65,4 = 0,884 g; 0,116 + 0,884 = 1,00 g ✓.</div>
        </div>
        <h4>Ionegyenlet alapján történő számítás</h4>
        <p><b>Kidolgozott példa:</b> 50,0 cm³ 0,100 mol/dm³ Na₂SO₄-oldathoz felesleges BaCl₂-oldatot adunk. Mennyi BaSO₄ csapadék keletkezik? (M(BaSO₄) = 233,4 g/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> V = 50,0 cm³ = 0,0500 dm³; c(Na₂SO₄) = 0,100 mol/dm³; M(BaSO₄) = 233,4 g/mol. Ionegyenlet: Ba²⁺ + SO₄²⁻ → BaSO₄↓.</div>
          <div><b>2. Összefüggés:</b> n(SO₄²⁻) = n(Na₂SO₄) = c·V; az ionegyenlet mólaránya 1:1, tehát n(BaSO₄) = n(SO₄²⁻).</div>
          <div><b>3. Átrendezés:</b> m(BaSO₄) = c·V·M(BaSO₄).</div>
          <div><b>4. Behelyettesítés:</b> n(SO₄²⁻) = 0,100·0,0500 = 0,00500 mol; m(BaSO₄) = 0,00500·233,4 = 1,167 g.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> mol/dm³·dm³ = mol; mol·g/mol = g.</div>
          <div><b>6. Kerekítés:</b> 1,17 g BaSO₄.</div>
          <div><b>7. Értelmezés:</b> a Ba²⁺ feleslegben van, ezért minden szulfátion kicsapódik; a nátrium- és kloridionok néző ionok maradnak.</div>
        </div>
        <h4>Visszatitrálás <span class="badge badge-brand">EMELT</span></h4>
        <p>A <b>visszatitrálás</b> lényege, hogy a vizsgált anyaghoz ismert mennyiségű reagenst adunk <i>feleslegben</i>, majd a megmaradt felesleget mérőoldattal titráljuk. A reagáló mennyiség = hozzáadott − visszamért.</p>
        <p><b>Kidolgozott példa:</b> 1,50 g MgO és MgCO₃ keverékét 100 cm³ 0,500 mol/dm³ HCl-lel kezeljük; a felesleges savat 25,0 cm³ 0,100 mol/dm³ NaOH-val semlegesítjük. Mennyi CO₂ keletkezett 25 °C-on? (M(MgO) = 40,3; M(MgCO₃) = 84,3 g/mol)</p>
        <div class="step-list">
          <div><b>1. Adatok, átváltás:</b> m(elegy) = 1,50 g; V(HCl) = 0,100 dm³; c(HCl) = 0,500 mol/dm³; V(NaOH) = 0,0250 dm³; c(NaOH) = 0,100 mol/dm³; Vₘ = 24,5 dm³/mol. Reakciók: MgO + 2HCl → MgCl₂ + H₂O; MgCO₃ + 2HCl → MgCl₂ + H₂O + CO₂↑; HCl + NaOH → NaCl + H₂O.</div>
          <div><b>2. Összefüggés:</b> n(HCl)kezdeti = c·V; n(HCl)felesleg = n(NaOH) = c·V; n(HCl)reagált = kezdeti − felesleg. Mindkét Mg-vegyület 2 mol HCl-t fogyaszt 1 molra, tehát n(MgO) + n(MgCO₃) = n(HCl)reagált/2. A tömegmérleg: 40,3x + 84,3y = 1,50, ahol x = n(MgO), y = n(MgCO₃).</div>
          <div><b>3. Átrendezés:</b> x = n(HCl)reagált/2 − y; behelyettesítve: 40,3·(n/2 − y) + 84,3y = 1,50, amiből y = [1,50 − 40,3·(n/2)]/44,0. A CO₂ térfogata V = y·Vₘ.</div>
          <div><b>4. Behelyettesítés:</b> n(HCl)kezdeti = 0,500·0,100 = 0,0500 mol; n(NaOH) = 0,100·0,0250 = 0,00250 mol; n(HCl)reagált = 0,0475 mol; x + y = 0,02375 mol. 40,3·(0,02375 − y) + 84,3y = 1,50 → 0,957 + 44,0y = 1,50 → y = 0,01234 mol. V(CO₂) = 0,01234·24,5 = 0,302 dm³.</div>
          <div><b>5. Mértékegység-ellenőrzés:</b> mol/dm³·dm³ = mol; g/mol·mol = g; mol·dm³/mol = dm³.</div>
          <div><b>6. Kerekítés:</b> 0,302 dm³, azaz 302 cm³ CO₂.</div>
          <div><b>7. Értelmezés:</b> a sav feleslegét visszamértük, így a ténylegesen elfogyasztott sav mennyisége adta a két komponens összes anyagmennyiségét; a tömegmérleg pedig szétválasztotta őket.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> az elegynél csak egy egyenletet ír fel két ismeretlenre. <span class="badge badge-brand">EMELT</span> Visszatitrálásnál a „hozzáadott mennyiség” és a „visszamért mennyiség” különbségét kell használni – nem az összegét.</div>
        <p>Ez a lecke kapcsolja össze a három számítási témakört: a <a href="#/tananyag/gazok">gázok</a> térfogatát, az <a href="#/tananyag/oldatok">oldatok</a> koncentrációját és a reakcióegyenlet mólarányait.</p>
      `,
      commonMistakes: [
        { mistake: "Egyenletrendszer helyett csak egy egyenletet ír fel.", why: "Két ismeretlenhez két független egyenlet kell (anyagmennyiség + tömeg)." },
        { mistake: "A néző ionokat is bevonja a számításba.", why: "Csak a ténylegesen reagáló ionok számítanak (pl. Ba²⁺ + SO₄²⁻)." },
        { mistake: "Visszatitrálásnál a hozzáadott és visszamért savat összeadja.", why: "A reagált mennyiség = hozzáadott − visszamért." },
        { mistake: "A CO₂ térfogatát 22,41 dm³/mol-lel számolja 25 °C-on.", why: "25 °C-hoz 24,5 dm³/mol tartozik." }
      ],
      summary: [
        "Elegyeknél két ismeretlenhez két egyenlet kell.",
        "Ionegyenletben csak a reagáló ionok számítanak.",
        "Visszatitrálás: reagált = hozzáadott − visszamért.",
        "A gáztérfogatot a megfelelő Vₘ-mel váltsd anyagmennyiségre.",
        "A tömeg- és anyagmérleggel mindig ellenőrizz."
      ],
      selfCheck: [
        "Miért kell két egyenlet egy kétkomponensű elegyre?",
        "Mennyi BaSO₄ keletkezik 0,00500 mol SO₄²⁻-ból?",
        "Hogyan számolod a visszatitrálásban a reagált savat?",
        "Melyik Vₘ-et használod 25 °C-on?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 4.4 Sztöchiometria", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elegyek összetételének meghatározása reakcióegyenlet alapján (3687–3690. sor)." },
        { label: "VII_Szamolas_Keverékek_ELTE_Bánóczi Zoltán.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elegyek számítása két egyenlettel." },
        { label: "VII_Sztöciometria (keverékek) 2_ELTE_Szalai István_pdf.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Érettségi elegyes feladatok." },
        { label: "VIII_Sztöchiometria_Titrimetria_SE_Beni Szabolcs.pdf", path: "helyi forrás (2.0: nem mellékelt)", covers: "Visszatitrálásos példák." }
      ]
    }
  ],
  examTips: [
    "Minden számítást a rendezett reakcióegyenlettel kezdj – a mólarány innen jön.",
    "Az anyagmennyiség a közös nevező: m/M, V/Vₘ és c·V mind n-t ad.",
    "A korlátozó reagenst az n/ν értékekkel keresd, ne a tömegekkel.",
    "A termelési százalék a tényleges és az elméleti termék aránya, mindig ≤ 100%.",
    "Titrálásnál a burettéből leolvasott térfogatot cm³-ből dm³-re váltsd.",
    "Az indikátort a görbe ekvivalenciapont körüli pH-ugrásához válaszd: gyenge savnál fenolftalein.",
    "Elegyeknél két egyenlet, visszatitrálásnál hozzáadott mínusz visszamért mennyiség.",
    "A végén ellenőrizd a mérleget: atomok, töltések, tömeg és anyagmennyiség egyaránt stimmeljen."
  ],
  keyTerms: [
    { term: "reakcióegyenlet", def: "A reakció leírása vegyjelekkel; bal oldal a reagensek, jobb oldal a termékek." },
    { term: "sztöchiometriai együttható", def: "A legkisebb egész szám, amely az adott anyag molekuláinak számát jelöli az egyenletben." },
    { term: "tömegmegmaradás", def: "A reakcióban az egyes elemek atomjainak száma és a teljes tömeg változatlan." },
    { term: "mólarány", def: "A reakcióban részt vevő anyagok anyagmennyiségének aránya az együtthatókból." },
    { term: "korlátozó reagens", def: "Az a reagens, amely először fogy el, és ezért meghatározza a termék mennyiségét." },
    { term: "felesleg", def: "A korlátozó reagens mellett megmaradó, nem reagált anyagmennyiség." },
    { term: "szennyezettség", def: "A mintában lévő nem reagáló anyag aránya; a tiszta anyag tömege w·m(minta)." },
    { term: "elméleti és tényleges hozam", def: "Az elméleti a korlátozó reagensből számolt maximum, a tényleges a reakcióban ténylegesen megkapott termékmennyiség." },
    { term: "termelési százalék (η)", def: "A tényleges és az elméleti hozam aránya százalékban." },
    { term: "mérőoldat", def: "Ismert, pontos koncentrációjú oldat, amelyet titráláshoz használunk." },
    { term: "ekvivalenciapont", def: "A titrálás azon pontja, ahol a reagensek pontosan mólarányban vannak jelen." },
    { term: "indikátor", def: "Olyan anyag, amely a pH változására színét változtatja, és jelzi az ekvivalenciapontot." },
    { term: "titrálási görbe", def: "A pH és a hozzáadott mérőoldat térfogatának összefüggését ábrázoló görbe." },
    { term: "visszatitrálás", def: "Olyan módszer, ahol a feleslegben hozzáadott reagens maradékát titráljuk vissza." },
    { term: "ionegyenlet", def: "Csak a ténylegesen reagáló ionokat tartalmazó egyenlet; atom- és töltésmérleg teljesül." }
  ],
  flashcards: [
    { id: "eg-01", q: "Mit jelent a reakcióegyenlet?", a: "A reagensek és termékek anyagmennyiség-arányait (mólarányait) adja meg." },
    { id: "eg-02", q: "Hogyan rendez az egyenletet?", a: "A legkisebb egész együtthatókkal úgy, hogy minden elem atomjainak száma ( és ionoknál a töltés) megegyezzen." },
    { id: "eg-03", q: "Mi a különbség az index és az együttható között?", a: "Az index egy molekulán belüli atomok száma, az együttható a molekulák darabszáma." },
    { id: "eg-04", q: "Hogyan jutsz tömegből anyagmennyiségbe?", a: "n = m/M, ahol M a moláris tömeg g/mol-ban." },
    { id: "eg-05", q: "Mi a mólarány a 2H₂ + O₂ → 2H₂O reakcióban?", a: "n(H₂) : n(O₂) : n(H₂O) = 2 : 1 : 2." },
    { id: "eg-06", q: "Hogyan találod meg a korlátozó reagenst?", a: "Az n/ν hányadosokat hasonlítod össze; a legkisebb értékű reagens fogy el először." },
    { id: "eg-07", q: "Mi a felesleg képlete?", a: "n(felesleg) = n(kiinduló) − n(elfogyasztott)." },
    { id: "eg-08", q: "Hogyan számolsz szennyezett mintából?", a: "m(tiszta) = w·m(minta), és ebből számolod n-t." },
    { id: "eg-09", q: "Mi a termelési százalék?", a: "η = m(tényleges)/m(elméleti)·100%." },
    { id: "eg-10", q: "Mi a mérőoldat?", a: "Ismert koncentrációjú oldat, amelyet a titráláshoz használunk." },
    { id: "eg-11", q: "Mi történik az ekvivalenciapontban?", a: "A reagensek anyagmennyisége pontosan a mólarányban van; nincs felesleg." },
    { id: "eg-12", q: "Mennyi HCl koncentrációja, ha 25,00 cm³ mintához 23,80 cm³ 0,100 M NaOH kell?", a: "0,0952 mol/dm³." },
    { id: "eg-13", q: "Milyen indikátor kell ecetsav NaOH-val történő titrálásához?", a: "Fenolftalein, mert az ekvivalenciapont lúgos (pH ≈ 8–9)." },
    { id: "eg-14", q: "Mit jelent a pH a fél-ekvivalenciapontban?", a: "A gyenge sav pKa értékét." },
    { id: "eg-15", q: "Hogyan számolod a visszatitrálást?", a: "n(reagált) = n(hozzáadott) − n(visszamért)." },
    { id: "eg-16", q: "Miért kell két egyenlet egy elegyre?", a: "Mert két ismeretlen anyagmennyiség van; kell az anyag- és a tömegmérleg." },
    { id: "eg-17", q: "Mi az ionegyenlet célja?", a: "Csak a reagáló ionokat mutatja; ellenőrizhető vele az atom- és töltésmérleg." },
    { id: "eg-18", q: "Mekkora térfogatú 0,0100 mol CO₂ 25 °C-on?", a: "0,0100 · 24,5 = 0,245 dm³." }
  ],
  experiments: [
    {
      id: "eg-exp1",
      title: "Gázfejlődés mérése: melyik fém van feleslegben?",
      goal: "A keletkező hidrogén térfogatából a reagált fém anyagmennyiségének meghatározása, adatok értelmezése.",
      tools: "Erlenmeyer-lombik, gázgyűjtő vagy fecskendő, hőmérő, mérleg, Mg, Zn, 1,00 M HCl, védőszemüveg.",
      steps: [
        "Mérjünk be 0,100 g Mg-ot, illetve 0,100 g Zn-t külön lombikokba.",
        "Adjunk mindegyikhez feleslegben 1,00 M sósavat, és gyűjtsük össze a hidrogént.",
        "25 °C-on olvassuk le a gáz térfogatát, és jegyezzük fel az adatokat.",
        "Számoljuk ki n(H₂)-t V/24,5 dm³/mol alapján, és hasonlítsuk össze n(fém)-mel.",
        "Interpretáljuk, miért nem azonos a két gáztérfogat, ha a fémek tömege azonos."
      ],
      observation: "A magnézium több hidrogént ad ugyanakkora tömegből, mert kisebb a moláris tömege (24,3 vs 65,4 g/mol).",
      explanation: "Mg + 2HCl → MgCl₂ + H₂ és Zn + 2HCl → ZnCl₂ + H₂. Mindkét fém 1 molja 1 mol H₂-t ad, de 0,100 g Mg = 0,00412 mol, 0,100 g Zn = 0,00153 mol.",
      equation: "Mg + 2HCl → MgCl₂ + H₂↑; n(H₂) = V(H₂)/24,5 dm³/mol",
      variables: "Független: a fém fajtája; függő: a keletkező H₂ térfogata.",
      control: "A fém tömege (0,100 g), a hőmérséklet (25 °C) és a savfelesleg.",
      level: "labor",
      reqLink: "4.4 Sztöchiometria – mólarányok, gázelegyek alapján történő számítás",
      safety: "A sósav maró hatású, a hidrogén gyúlékony: védőszemüveg, kesztyű, nyílt láng tilalma, tanári felügyelet.",
      video: { search: "fém sósav hidrogén térfogat mérése Mg Zn kísérlet" }
    },
    {
      id: "eg-exp2",
      title: "Sósav titrálása NaOH-mérőoldattal – titrálási görbe",
      goal: "Az ekvivalenciapont meghatározása és a mérőoldat alkalmazása koncentráció meghatározására.",
      tools: "Buretta, pipetta (25,00 cm³), Erlenmeyer-lombik, 0,100 M NaOH mérőoldat, ismeretlen HCl-oldat, fenolftalein, pH-mérő (opcionális).",
      steps: [
        "Pipettázzunk 25,00 cm³ ismeretlen HCl-oldatot az Erlenmeyer-lombikba, és adjunk hozzá 2 csepp fenolftaleint.",
        "Töltsük a burettát 0,100 mol/dm³ NaOH-oldattal, és jegyezzük fel a kezdeti leolvasást.",
        "Adagoljuk a mérőoldatot, miközben folyamatosan keverjük; az első tartós rózsaszín elszíneződésnél álljunk meg.",
        "Jegyezzük fel a fogyott térfogatot, és számoljuk ki c(HCl)-t.",
        "Ha pH-mérőnk van, rögzítsük a pH-t több pontban, és szerkesszük meg a titrálási görbét."
      ],
      observation: "A fenolftalein az ekvivalenciapont közelében hirtelen rózsaszínre vált; a görbe itt meredeken ugrik.",
      explanation: "HCl + NaOH → NaCl + H₂O. Az ekvivalenciapontban n(HCl) = n(NaOH), így c(HCl) = c(NaOH)·V(NaOH)/V(HCl).",
      equation: "n(NaOH) = c·V; c(HCl) = 0,100·V(NaOH)/0,02500",
      variables: "Független: a hozzáadott NaOH térfogata; függő: az oldat pH-ja / színe.",
      control: "A vizsgált HCl térfogata (25,00 cm³) és a mérőoldat koncentrációja (0,100 mol/dm³).",
      level: "labor",
      reqLink: "4.4 Sztöchiometria – titrálás, mérőoldat, ekvivalenciapont",
      safety: "A NaOH és a HCl is maró: védőszemüveg és kesztyű kötelező, tanár felügyelete mellett dolgozzunk.",
      video: { search: "sósav titrálása NaOH fenolftalein buretta kísérlet" }
    },
    {
      id: "eg-exp3",
      title: "Csapadék tömegéből összetétel – szódabikarbóna és ecet",
      goal: "A tömegmérleg alkalmazása gázfejlődéses reakció adatainak értelmezésére.",
      tools: "Mérleg, főzőpohár, szódabikarbóna (NaHCO₃), ecetsav, léggömb vagy fedő, védőszemüveg.",
      steps: [
        "Mérjünk be 2,00 g szódabikarbónát egy főzőpohárba, és mérjük meg a teljes rendszer tömegét.",
        "Öntsünk hozzá feleslegben ecetsavat, és azonnal fedjük le úgy, hogy a CO₂ részben távozzon.",
        "A reakció után mérjük meg újra a rendszer tömegét.",
        "A tömegcsökkenésből számoljuk n(CO₂)-t, majd hasonlítsuk össze az elméleti értékkel (M(CO₂) = 44,0 g/mol).",
        "Számoljuk ki a termelési százalékot a mért és elméleti CO₂-tömeg alapján."
      ],
      observation: "Pezsgés, a tömeg csökken; a mért CO₂ tömege kissé kisebb az elméletinél, mert egy része oldva marad.",
      explanation: "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑. A tömegcsökkenés a távozó CO₂ tömege: n = m/M. Az eltérés a gyakorlati hozam csökkenését mutatja.",
      equation: "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑; η = m(tényleges)/m(elméleti)·100%",
      variables: "Független: a szódabikarbóna tömege; függő: a távozó CO₂ tömege.",
      control: "A hozzáadott ecetsav feleslege és a környezeti hőmérséklet.",
      level: "otthon",
      reqLink: "4.4 Sztöchiometria – termelési százalék, szennyezettség",
      safety: "Védőszemüveg; az ecetsavat ne öntsük bőrre vagy szembe. A mérést stabil, vízszintes felületen végezzük.",
      video: { search: "szódabikarbóna ecet tömegcsökkenés CO2 kísérlet hozam" }
    }
  ],
  practice: [
    {
      id: "eg-p1", type: "mcq",
      q: "Melyik a helyesen rendezett egyenlet a vas és az oxigén reakciójára?",
      options: ["Fe + O₂ → Fe₂O₃", "4Fe + 3O₂ → 2Fe₂O₃", "2Fe + 3O₂ → Fe₂O₃", "4Fe + O₂ → 2Fe₂O₃"],
      correct: 1,
      explain: "4Fe + 3O₂ → 2Fe₂O₃: 4 vasatom és 6 oxigénatom mindkét oldalon.",
      retry: "Számold meg az atomokat: 2Fe₂O₃-ban 4 Fe és 6 O van."
    },
    {
      id: "eg-p2", type: "numeric",
      q: "Hány gramm H₂ kell 4,00 g O₂ teljes elfogyasztásához? (2H₂ + O₂ → 2H₂O; M(O₂) = 32,0; M(H₂) = 2,02 g/mol)",
      answer: 0.505, unit: "g", tolerance: 0.006,
      steps: [
        "1. Adatok, átváltás: m(O₂) = 4,00 g; M(O₂) = 32,0 g/mol; M(H₂) = 2,02 g/mol; mólarány H₂ : O₂ = 2 : 1.",
        "2. Összefüggés: n(O₂) = m/M; n(H₂) = 2·n(O₂); m(H₂) = n(H₂)·M(H₂).",
        "3. Átrendezés: m(H₂) = 2·[m(O₂)/M(O₂)]·M(H₂).",
        "4. Behelyettesítés: n(O₂) = 4,00/32,0 = 0,125 mol; n(H₂) = 0,250 mol; m(H₂) = 0,250·2,02 = 0,505 g.",
        "5. Mértékegység-ellenőrzés: g/(g/mol) = mol; mol·g/mol = g.",
        "6. Kerekítés: 0,505 g.",
        "7. Értelmezés: a hidrogén moláris tömege sokkal kisebb, ezért ugyanakkora anyagmennyiséghez kevesebb gramm kell."
      ],
      explain: "0,125 mol O₂-hoz 0,250 mol H₂ = 0,505 g kell.",
      retry: "A mólarány 2:1, de a tömegarány nem az; a moláris tömegeket is használd."
    },
    {
      id: "eg-p3", type: "numeric",
      q: "Mekkora térfogatú CO₂ keletkezik 5,00 g CaCO₃ hevítéséből 25 °C-on? (CaCO₃ → CaO + CO₂↑; M(CaCO₃) = 100,1 g/mol)",
      answer: 1.22, unit: "dm³", tolerance: 0.02,
      steps: [
        "1. Adatok, átváltás: m(CaCO₃) = 5,00 g; M = 100,1 g/mol; 25 °C-on Vₘ = 24,5 dm³/mol; mólarány 1:1:1.",
        "2. Összefüggés: n = m/M; n(CO₂) = n(CaCO₃); V(CO₂) = n·Vₘ.",
        "3. Átrendezés: V = [m/M]·Vₘ.",
        "4. Behelyettesítés: n = 5,00/100,1 = 0,04995 mol; V = 0,04995·24,5 = 1,224 dm³.",
        "5. Mértékegység-ellenőrzés: g/(g/mol) = mol; mol·dm³/mol = dm³.",
        "6. Kerekítés: 1,22 dm³.",
        "7. Értelmezés: fél mólnál kevesebb CaCO₃-ból valamivel több, mint 1 dm³ gáz lesz."
      ],
      explain: "n = 5,00/100,1 ≈ 0,0500 mol; V = 0,0500·24,5 ≈ 1,22 dm³.",
      retry: "25 °C-on 24,5 dm³/mol a moláris térfogat, ne 22,41."
    },
    {
      id: "eg-p4", type: "numeric",
      q: "5,40 g Al és 14,2 g Cl₂ reagál (2Al + 3Cl₂ → 2AlCl₃). Mennyi AlCl₃ keletkezik? (M(Al) = 27,0; M(Cl₂) = 70,9; M(AlCl₃) = 133,3 g/mol)",
      answer: 26.7, unit: "g", tolerance: 0.3,
      steps: [
        "1. Adatok, átváltás: m(Al) = 5,40 g; m(Cl₂) = 14,2 g; M(Al) = 27,0; M(Cl₂) = 70,9; M(AlCl₃) = 133,3 g/mol.",
        "2. Összefüggés: n = m/M; az n/ν értékek összehasonlítása adja a korlátozó reagenst; n(AlCl₃) = (n/ν)min · 2.",
        "3. Átrendezés: n(Al)/2 = 5,40/27,0/2; n(Cl₂)/3 = 14,2/70,9/3; m(AlCl₃) = n(AlCl₃)·M(AlCl₃).",
        "4. Behelyettesítés: n(Al) = 0,200 mol → n/ν = 0,100; n(Cl₂) = 0,200 mol → n/ν = 0,0667. A Cl₂ korlátozó; n(AlCl₃) = 0,0667·2 = 0,200 mol; m = 0,200·133,3 = 26,7 g.",
        "5. Mértékegység-ellenőrzés: g/(g/mol) = mol; mol·g/mol = g.",
        "6. Kerekítés: 26,7 g.",
        "7. Értelmezés: a klór fogy el először, mert három molekulája kell két alumíniumhoz."
      ],
      explain: "n/ν(Al) = 0,100, n/ν(Cl₂) = 0,0667 → Cl₂ a korlátozó; m(AlCl₃) = 26,7 g.",
      retry: "Ne azonosítsd az anyagmennyiségeket mólarányoknak: ossz el őket az együtthatókkal."
    },
    {
      id: "eg-p5", type: "numeric",
      q: "10,0 g CaCO₃-ból elméletileg 5,60 g CaO keletkezne, de a kísérletben csak 5,04 g-ot kaptunk. Mennyi a termelési százalék?",
      answer: 90.0, unit: "%", tolerance: 0.5,
      steps: [
        "1. Adatok, átváltás: m(elméleti) = 5,60 g; m(tényleges) = 5,04 g.",
        "2. Összefüggés: η = m(tényleges)/m(elméleti)·100%, mert a termelési százalék a két terméktömeg aránya.",
        "3. Átrendezés: nem kell átrendezni.",
        "4. Behelyettesítés: η = 5,04/5,60·100% = 90,0%.",
        "5. Mértékegység-ellenőrzés: g/g·100% = %.",
        "6. Kerekítés: 90,0%.",
        "7. Értelmezés: a termék 10%-a elveszett a nem teljes átalakulás vagy a kezelési veszteségek miatt."
      ],
      explain: "η = 5,04/5,60·100% = 90,0%.",
      retry: "A tényleges tömeget oszd az elméletivel, ne fordítva."
    },
    {
      id: "eg-p6", type: "numeric",
      q: "25,00 cm³ HCl-oldatot 0,100 mol/dm³ NaOH-oldattal titrálunk; 23,80 cm³ fogy el. Mennyi c(HCl)? (HCl + NaOH → NaCl + H₂O)",
      answer: 0.0952, unit: "mol/dm³", tolerance: 0.0005,
      steps: [
        "1. Adatok, átváltás: V(HCl) = 25,00 cm³ = 0,02500 dm³; c(NaOH) = 0,100 mol/dm³; V(NaOH) = 23,80 cm³ = 0,02380 dm³.",
        "2. Összefüggés: n(NaOH) = c·V; 1:1 arány miatt n(HCl) = n(NaOH); c(HCl) = n(HCl)/V(HCl).",
        "3. Átrendezés: c(HCl) = c(NaOH)·V(NaOH)/V(HCl).",
        "4. Behelyettesítés: n(NaOH) = 0,100·0,02380 = 0,002380 mol; c(HCl) = 0,002380/0,02500 = 0,0952 mol/dm³.",
        "5. Mértékegység-ellenőrzés: mol/dm³·dm³ = mol; mol/dm³ a keresett egység.",
        "6. Kerekítés: 0,0952 mol/dm³.",
        "7. Értelmezés: a kisebb fogyott térfogat arra utal, hogy a HCl kissé hígabb, mint a mérőoldat."
      ],
      explain: "c(HCl) = 0,100·0,02380/0,02500 = 0,0952 mol/dm³.",
      retry: "A 23,80 cm³-t váltsd 0,02380 dm³-re, és a vizsgált oldat térfogatával ossz."
    },
    {
      id: "eg-p7", type: "numeric",
      q: "50,0 cm³ 0,100 mol/dm³ Na₂SO₄-oldathoz felesleges BaCl₂-t adunk. Mennyi BaSO₄ csapadék keletkezik? (Ba²⁺ + SO₄²⁻ → BaSO₄↓; M(BaSO₄) = 233,4 g/mol)",
      answer: 1.17, unit: "g", tolerance: 0.02,
      steps: [
        "1. Adatok, átváltás: V = 50,0 cm³ = 0,0500 dm³; c(Na₂SO₄) = 0,100 mol/dm³; M(BaSO₄) = 233,4 g/mol.",
        "2. Összefüggés: n(SO₄²⁻) = n(Na₂SO₄) = c·V; az ionegyenlet 1:1 aránya miatt n(BaSO₄) = n(SO₄²⁻).",
        "3. Átrendezés: m(BaSO₄) = c·V·M(BaSO₄).",
        "4. Behelyettesítés: n = 0,100·0,0500 = 0,00500 mol; m = 0,00500·233,4 = 1,167 g.",
        "5. Mértékegység-ellenőrzés: mol/dm³·dm³ = mol; mol·g/mol = g.",
        "6. Kerekítés: 1,17 g.",
        "7. Értelmezés: a báriumion feleslegben van, tehát minden szulfátion kicsapódik."
      ],
      explain: "0,00500 mol SO₄²⁻ → 0,00500 mol BaSO₄ → 1,17 g.",
      retry: "Az ionegyenlet 1:1 arányú; a nátrium és a klorid néző ion."
    },
    {
      id: "eg-p8", type: "numeric",
      q: "8,00 g, 90,0 tömeg% tisztaságú MgO-ból mennyi MgCl₂ keletkezik felesleges HCl-lel? (MgO + 2HCl → MgCl₂ + H₂O; M(MgO) = 40,3; M(MgCl₂) = 95,2 g/mol)",
      answer: 17.0, unit: "g", tolerance: 0.2,
      steps: [
        "1. Adatok, átváltás: m(minta) = 8,00 g; w = 90,0% = 0,900; M(MgO) = 40,3 g/mol; M(MgCl₂) = 95,2 g/mol.",
        "2. Összefüggés: m(MgO) = w·m(minta); n = m/M; a mólarány 1:1, tehát n(MgCl₂) = n(MgO); m(MgCl₂) = n·M(MgCl₂).",
        "3. Átrendezés: m(MgCl₂) = w·m(minta)·M(MgCl₂)/M(MgO).",
        "4. Behelyettesítés: m(MgO) = 0,900·8,00 = 7,20 g; n = 7,20/40,3 = 0,1787 mol; m(MgCl₂) = 0,1787·95,2 = 17,01 g.",
        "5. Mértékegység-ellenőrzés: g·(g/mol)/(g/mol) = mol·g/mol = g.",
        "6. Kerekítés: 17,0 g.",
        "7. Értelmezés: a szennyező anyag nem reagál, ezért csak a tiszta MgO tömege számít."
      ],
      explain: "7,20 g MgO = 0,1787 mol, tehát 0,1787 mol MgCl₂ = 17,0 g.",
      retry: "Először szorozd be a 8,00 g-ot 0,900-zal."
    },
    {
      id: "eg-p9", type: "text",
      qHtml: "<table class=\"mini-table\"><tr><th>V(NaOH) (cm³)</th><th>pH</th></tr><tr><td>0,00</td><td>2,90</td></tr><tr><td>12,50</td><td>4,76</td></tr><tr><td>24,90</td><td>6,70</td></tr><tr><td>25,00</td><td>8,70</td></tr><tr><td>25,10</td><td>10,70</td></tr><tr><td>30,00</td><td>12,00</td></tr></table>",
      q: "Egy 0,100 mol/dm³ ecetsavoldatot 0,100 mol/dm³ NaOH-oldattal titrálnak. A táblázat a mért adatokat mutatja. Hol van az ekvivalenciapont, milyen indikátor megfelelő, és mit jelent a 12,50 cm³-hez tartozó pH?",
      answer: "Az ekvivalenciapont 25,00 cm³-nél van, ahol a pH hirtelen ugrik (24,90 cm³: 6,70; 25,10 cm³: 10,70). Az ekvivalenciapont pH-ja 8,70, tehát lúgos; ezért fenolftaleint (pH 8,2–10,0) kell használni, metilnarancs nem megfelelő. A 12,50 cm³ a fél-ekvivalenciapont: itt pH = pKa = 4,76, tehát az ecetsav disszociációs állandója Ka = 10^-4,76.",
      keywords: ["25,00 cm³", "8,70", "fenolftalein", "fél-ekvivalencia", "4,76", "pKa"],
      accept: ["Ekvivalencia 25 cm³, indikátor fenolftalein, 12,5 cm³-nél pH = pKa", "pKa = 4,76"],
      explain: "A meredek pH-ugrás és a lúgos ekvivalenciapont indokolja a fenolftaleint; a fél-ekvivalenciaponton pH = pKa.",
      retry: "Keresd a legnagyobb pH-változást két szomszédos pont között, és nézd meg, melyik indikátor tartománya esik bele."
    },
    {
      id: "eg-p10", type: "text",
      qHtml: "<table class=\"mini-table\"><tr><th>Idő (s)</th><th>V(H₂) (cm³)</th></tr><tr><td>0</td><td>0,00</td></tr><tr><td>10</td><td>18,0</td></tr><tr><td>20</td><td>30,0</td></tr><tr><td>30</td><td>39,0</td></tr><tr><td>40</td><td>44,0</td></tr><tr><td>50</td><td>46,0</td></tr><tr><td>60</td><td>46,0</td></tr></table>",
      q: "Magnéziumot reagáltattunk felesleges sósavval 25 °C-on, és a hidrogén térfogatát mértük (lásd táblázat). Mennyi Mg reagált el? Magyarázd meg a görbe alakját! (Vₘ = 24,5 dm³/mol; M(Mg) = 24,3 g/mol)",
      answer: "A végső térfogat 46,0 cm³ = 0,0460 dm³, tehát n(H₂) = 0,0460/24,5 = 0,00188 mol. A Mg + 2HCl → MgCl₂ + H₂ egyenlet szerint n(Mg) = n(H₂) = 0,00188 mol, így m(Mg) = 0,00188·24,3 = 0,0456 g. A térfogat először gyorsan nő, majd egyre lassabban, végül 50 s után állandósul: a reagens fogyásával a reakciósebesség csökken, majd a Mg teljesen elfogy.",
      keywords: ["46,0 cm³", "0,0460 dm³", "0,00188 mol", "0,0456 g", "lelassul", "elfogy"],
      accept: ["n(H₂) = 0,00188 mol; m(Mg) ≈ 0,0456 g; a görbe a reakció befejeződését mutatja"],
      explain: "A plató elérése után nem keletkezik több gáz; a térfogatból anyagmennyiség, majd tömeg számítható.",
      retry: "A végső (állandó) térfogatot váltsd dm³-re, és oszd el 24,5-tel."
    },
    {
      id: "eg-p11", type: "numeric",
      q: "1,00 g Mg–Zn keverékből 0,448 dm³ H₂ keletkezik 25 °C-on felesleges savval. Mennyi a Mg tömegszázaléka? (M(Mg) = 24,3; M(Zn) = 65,4 g/mol; Vₘ = 24,5 dm³/mol)",
      answer: 11.6, unit: "%", tolerance: 0.3,
      steps: [
        "1. Adatok, átváltás: m(elegy) = 1,00 g; V(H₂) = 0,448 dm³; Vₘ = 24,5 dm³/mol; M(Mg) = 24,3; M(Zn) = 65,4 g/mol.",
        "2. Összefüggés: n(H₂) = V/Vₘ; mert mindkét fém 1 molja 1 mol H₂-t ad: x + y = n(H₂), ahol x = n(Mg), y = n(Zn); tömegmérleg: 24,3x + 65,4y = 1,00.",
        "3. Átrendezés: x = n(H₂) − y; behelyettesítve 24,3·[n(H₂) − y] + 65,4y = 1,00, amiből y = [1,00 − 24,3·n(H₂)]/41,1.",
        "4. Behelyettesítés: n(H₂) = 0,448/24,5 = 0,01829 mol; 24,3·0,01829 = 0,444 g; y = (1,00 − 0,444)/41,1 = 0,01352 mol; x = 0,01829 − 0,01352 = 0,00477 mol; m(Mg) = 0,00477·24,3 = 0,116 g.",
        "5. Mértékegység-ellenőrzés: dm³/(dm³/mol) = mol; mol·g/mol = g; g/g·100% = %.",
        "6. Kerekítés: m(Mg) = 0,116 g → 11,6%.",
        "7. Értelmezés: ellenőrzés m(Zn) = 0,01352·65,4 = 0,884 g; 0,116 + 0,884 = 1,00 g ✓."
      ],
      explain: "Két egyenlet: x + y = 0,01829 és 24,3x + 65,4y = 1,00; innen m(Mg) = 0,116 g = 11,6%.",
      retry: "Két ismeretlenhez két egyenlet kell: az anyagmennyiség és a tömeg mérlege."
    },
    {
      id: "eg-p12", type: "numeric",
      q: "1,50 g MgO–MgCO₃ keveréket 100 cm³ 0,500 mol/dm³ HCl-lel kezelünk; a felesleges savat 25,0 cm³ 0,100 mol/dm³ NaOH-val semlegesítjük. Mennyi CO₂ keletkezett 25 °C-on? (M(MgO) = 40,3; M(MgCO₃) = 84,3 g/mol; Vₘ = 24,5 dm³/mol)",
      answer: 0.302, unit: "dm³", tolerance: 0.005,
      steps: [
        "1. Adatok, átváltás: m(elegy) = 1,50 g; n(HCl)kezdeti = 0,500·0,100 = 0,0500 mol; n(NaOH) = 0,100·0,0250 = 0,00250 mol; Vₘ = 24,5 dm³/mol.",
        "2. Összefüggés: HCl + NaOH → NaCl + H₂O, tehát n(HCl)felesleg = n(NaOH); n(HCl)reagált = 0,0500 − 0,00250 = 0,0475 mol. MgO és MgCO₃ is 2 HCl-t fogyaszt, ezért n(MgO) + n(MgCO₃) = 0,0475/2 = 0,02375 mol; a tömegmérleg 40,3x + 84,3y = 1,50.",
        "3. Átrendezés: x = 0,02375 − y; 40,3·(0,02375 − y) + 84,3y = 1,50 → 0,957 + 44,0y = 1,50 → y = 0,543/44,0.",
        "4. Behelyettesítés: y = 0,01234 mol MgCO₃; mivel 1 mol MgCO₃ 1 mol CO₂-t ad, n(CO₂) = 0,01234 mol; V(CO₂) = 0,01234·24,5 = 0,302 dm³.",
        "5. Mértékegység-ellenőrzés: mol/dm³·dm³ = mol; mol·24,5 dm³/mol = dm³.",
        "6. Kerekítés: 0,302 dm³ (302 cm³).",
        "7. Értelmezés: a visszatitrálásból meghatároztuk a ténylegesen elfogyasztott savat; a savfelesleg figyelmen kívül hagyása túlbecsülte volna a CO₂ mennyiségét."
      ],
      explain: "n(HCl)reagált = 0,0475 mol → x + y = 0,02375; a tömegmérlegből y = 0,01234 mol → V(CO₂) = 0,302 dm³.",
      retry: "A hozzáadott savból vond ki a visszatitrált mennyiséget, és a különbséget oszd el 2-vel."
    },
    {
      id: "eg-p13", type: "text",
      q: "Miért kell rendezni a reakcióegyenletet a sztöchiometriai számítás előtt? Mutass példát a következményre!",
      answer: "A rendezetlen egyenlet együtthatói nem megfelelőek, ezért a belőle számolt mólarány is hamis. Például a Fe + O₂ → Fe₂O₃ egyenletből azt olvasnánk ki, hogy 1 mol Fe 1 mol Fe₂O₃-ot ad, de a helyes egyenlet 4Fe + 3O₂ → 2Fe₂O₃, tehát 4 mol Fe ad 2 mol Fe₂O₃-at, vagyis 2 mol Fe / 1 mol termék. A rendezés az atommérleg és a tömegmegmaradás miatt kötelező.",
      keywords: ["mólarány", "atommérleg", "tömegmegmaradás", "4Fe", "2Fe2O3"],
      accept: ["Mert a mólarány az együtthatókból jön; hibás együttható hibás eredmény", "Példa: 4Fe + 3O₂ → 2Fe₂O₃"],
      explain: "A számítás alapja a helyes mólarány, amit csak a rendezett egyenlet ad meg.",
      retry: "Gondolj arra, honnan származik a számításban használt arány."
    },
    {
      id: "eg-p14", type: "numeric",
      q: "100 cm³ 0,200 mol/dm³ CaCl₂-oldathoz felesleges Na₂CO₃-oldatot adunk. Mennyi CaCO₃ csapadék keletkezik? (Ca²⁺ + CO₃²⁻ → CaCO₃↓; M(CaCO₃) = 100,1 g/mol)",
      answer: 2.00, unit: "g", tolerance: 0.03,
      steps: [
        "1. Adatok, átváltás: V = 100 cm³ = 0,100 dm³; c(CaCl₂) = 0,200 mol/dm³; M(CaCO₃) = 100,1 g/mol.",
        "2. Összefüggés: n(Ca²⁺) = n(CaCl₂) = c·V; az ionegyenlet 1:1 aránya miatt n(CaCO₃) = n(Ca²⁺); m = n·M.",
        "3. Átrendezés: m(CaCO₃) = c·V·M(CaCO₃).",
        "4. Behelyettesítés: n = 0,200·0,100 = 0,0200 mol; m = 0,0200·100,1 = 2,002 g.",
        "5. Mértékegység-ellenőrzés: mol/dm³·dm³ = mol; mol·g/mol = g.",
        "6. Kerekítés: 2,00 g.",
        "7. Értelmezés: a karbonát feleslegben van, így minden kalciumion kiválik; a klorid és a nátrium néző ion marad."
      ],
      explain: "n(Ca²⁺) = 0,0200 mol → 0,0200 mol CaCO₃ → 2,00 g.",
      retry: "Az ionegyenlet 1:1; a CaCl₂ egy molja egy mol Ca²⁺-t ad."
    }
  ],
  pretest: [
    {
      id: "eg-d1", type: "mcq",
      q: "Mit jelent a 2H₂ + O₂ → 2H₂O egyenletben a 2-es együttható a H₂ előtt?",
      options: ["Két hidrogénatomot", "Két hidrogénmolekulát (2 mol H₂-t)", "Kétféle hidrogént", "A hidrogén képletét"],
      correct: 1,
      explain: "Az együttható a részecskék (vagy molok) számát jelöli: 2 mol H₂.",
      retry: "Az index az atomok száma a molekulában, az együttható a molekulák száma."
    },
    {
      id: "eg-d2", type: "numeric",
      q: "Hány mol CO₂ keletkezik 0,250 mol CaCO₃ bomlásából? (CaCO₃ → CaO + CO₂)",
      answer: 0.250, unit: "mol", tolerance: 0.002,
      steps: [
        "1. Adatok, átváltás: n(CaCO₃) = 0,250 mol; mólarány CaCO₃ : CO₂ = 1 : 1.",
        "2. Összefüggés: n(CO₂) = n(CaCO₃)·(1/1).",
        "3. Átrendezés: nem kell.",
        "4. Behelyettesítés: n(CO₂) = 0,250 mol.",
        "5. Mértékegység-ellenőrzés: mol marad.",
        "6. Kerekítés: 0,250 mol.",
        "7. Értelmezés: azonos mólarány mellett a két anyag mennyisége megegyezik."
      ],
      explain: "1:1 arány miatt 0,250 mol CO₂ keletkezik.",
      retry: "Olvad ki az együtthatókból a mólarányt."
    },
    {
      id: "eg-d3", type: "text",
      q: "Hogyan döntöd el, melyik reagens van feleslegben?",
      answer: "Az anyagmennyiséget elosztom az együtthatójával (n/ν); a legkisebb értékű reagens a korlátozó, a többi feleslegben van.",
      keywords: ["n/ν", "korlátozó", "legkisebb", "felesleg"],
      explain: "Az összehasonlítás csak az együtthatókkal való osztás után érvényes.",
      retry: "Nem elég a tömegeket vagy az n értékeket összehasonlítani."
    },
    {
      id: "eg-d4", type: "mcq",
      q: "Mekkora a termelési százalék, ha 4,50 g terméket kaptál 5,00 g elméleti hozamból?",
      options: ["11,1%", "90,0%", "111%", "50,0%"],
      correct: 1,
      explain: "η = 4,50/5,00·100% = 90,0%.",
      retry: "A tényleges tömeget oszd az elméletivel, és szorozd 100-zal."
    },
    {
      id: "eg-d5", type: "text",
      q: "Mi a különbség a titrálás és a visszatitrálás között?",
      answer: "Titráláskor a vizsgált anyagot mérőoldattal közvetlenül titráljuk az ekvivalenciapontig. Visszatitráláskor a vizsgált anyaghoz ismert mennyiségű reagenst adunk feleslegben, majd a megmaradt felesleget titráljuk vissza; a reagált mennyiség = hozzáadott − visszamért.",
      keywords: ["közvetlen", "felesleg", "visszamért", "különbség"],
      explain: "A visszatitrálást akkor használjuk, ha a közvetlen titrálás nehézkes.",
      retry: "Gondolj arra, mit mérünk: a fogyó reagenst vagy a megmaradt felesleget."
    }
  ],
  recall: [
    { id: "eg-r1", lessonId: "egyenletekkel-l1", q: "Mit kell ellenőrizni egy reakcióegyenlet rendezésekor?", a: "Minden elem atomjainak száma és ionos alakban a töltések összege megegyezik a két oldalon.", accept: ["atommérleg és töltésmérleg", "tömegmegmaradás"] },
    { id: "eg-r2", lessonId: "egyenletekkel-l1", q: "Mit jelent a ↑ és a ↓ jel?", a: "A ↑ fejlődő gázt, a ↓ kivált csapadékot jelöl.", accept: ["↑ gáz, ↓ csapadék", "gázfejlődés / csapadékképződés"] },
    { id: "eg-r3", lessonId: "egyenletekkel-l2", q: "Hogyan kapsz mólarányt?", a: "A rendezett egyenlet együtthatóiból: n(A):n(B) = a:b.", accept: ["együtthatók aránya", "a:b"] },
    { id: "eg-r4", lessonId: "egyenletekkel-l2", q: "Mi a három alapátváltás anyagmennyiségbe?", a: "n = m/M, n = V/Vₘ (gázra) és n = c·V (oldatra).", accept: ["m/M, V/Vm, c*V", "n=m/M; n=V/24,5; n=cV"] },
    { id: "eg-r5", lessonId: "egyenletekkel-l3", q: "Hogyan találod a korlátozó reagenst?", a: "Az n/ν hányadosok közül a legkisebbet adó reagens korlátozó.", accept: ["n/ν legkisebb", "anyagmennyiség/együttható"] },
    { id: "eg-r6", lessonId: "egyenletekkel-l4", q: "Mi a termelési százalék képlete?", a: "η = m(tényleges)/m(elméleti)·100%.", accept: ["η = tényleges/elméleti * 100%", "hozam = mért/számolt"] },
    { id: "eg-r7", lessonId: "egyenletekkel-l5", q: "Mi az ekvivalenciapont?", a: "A titrálás azon pontja, ahol a reagensek anyagmennyisége pontosan a mólarányban van.", accept: ["ekvivalencia", "nincs felesleg"] },
    { id: "eg-r8", lessonId: "egyenletekkel-l6", q: "Hogyan számolod a visszatitrálás során a reagált mennyiséget?", a: "n(reagált) = n(hozzáadott) − n(visszamért).", accept: ["hozzáadott mínusz visszamért", "n(HCl)h = n(NaOH)"] }
  ]
};
