/* Források:
   - helyi forrás (2.0: nem mellékelt) (1.5 Kémiai átalakulások, 470–788. sor)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
*/
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["kemiai-valtozasok"] = {
  intro: "A kémiai átalakulások témaköre köti össze az egész kémiát: a szerkezetből következik a reakció, a reakcióból az egyenlet, az egyenletből a számítás, a számításból pedig a hozam. Emelt szinten négy dolgot kell biztosan tudni: az ionegyenletet, a redoxi egyenletrendezést töltésmérleggel, az energiadiagramot és a Le Chatelier-elvet. Itt mind a négy kidolgozva szerepel.",
  meta: {
    level: "emelt",
    estimatedMinutes: 170,
    objectives: [
      "A kémiai reakció feltételeinek és az aktiválási energiának értelmezése energiadiagramon; a képletek fajtáinak megkülönböztetése.",
      "Sztöchiometriai és ionegyenletek írása, a tömeg- és töltésmegmaradás ellenőrzése.",
      "Reakciótípusok felismerése és vizes oldatban lejátszódó reakciók (közömbösítés, csapadék, gázfejlődés, komplexképződés) leírása.",
      "Redoxi folyamatok értelmezése oxidációs számokkal, ionos egyenletek rendezése töltésmérleg alapján.",
      "A reakcióhő, a reakciósebesség, a katalizátor és a dinamikus egyensúly összefüggéseinek alkalmazása."
    ],
    prerequisites: [
      { id: "atomszerkezet", title: "Atomszerkezet", why: "Az ionok töltése és az oxidációs számok az atomok elektron szerkezetéből következnek." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A kötések bontása és keletkezése áll a reakciók energiaviszonyai mögött." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A sztöchiometriai számítások és a koncentrációk mind anyagmennyiségben történnek." },
      { id: "molekulak", title: "Molekulák, összetett ionok", why: "Az összetett ionok és komplexek képleteire itt épülnek az ionegyenletek." }
    ],
    overview: [
      "A leckék sorrendje: reakció és aktiválási energia → egyenletek → reakciótípusok → redoxi → energia és sebesség → egyensúly.",
      "A kémiai egyenlet a tömeg- és töltésmegmaradás kifejezése; az ionegyenlet csak a ténylegesen részt vevő részecskéket mutatja.",
      "A redoxi az elektronátadás: az oxidációs szám változása mondja meg, ki az oxidáló- és ki a redukálószer.",
      "Az energiadiagramon ugyanaz a görbe három dolgot mutat: ΔH, aktiválási energia és a katalizátor hatása.",
      "A termokémia és az elektrokémia részletes számításai külön témakörök; itt a kapcsolódási pontokat adjuk meg."
    ],
    route: [
      "1. A kémiai reakció és a képletek (kemiai-valtozasok-l1)",
      "2. Kémiai egyenlet és ionegyenlet (kemiai-valtozasok-l2)",
      "3. Reakciótípusok, vizes oldatban lejátszódó reakciók (kemiai-valtozasok-l3)",
      "4. Redoxi és ionos egyenletrendezés (kemiai-valtozasok-l4)",
      "5. Reakcióhő, reakciósebesség és katalizátor (kemiai-valtozasok-l5)",
      "6. Dinamikus egyensúly és Le Chatelier-elv (kemiai-valtozasok-l6)"
    ],
    sources: [
      { label: "2024-es emelt követelmény – 1.5", path: "helyi forrás (2.0: nem mellékelt)", covers: "A kémiai átalakulások teljes követelménye: reakció, egyenlet, termokémia, kinetika, egyensúly, reakciótípusok, elektrokémia." },
      { label: "Kémiai átalakulás – Papp Soma", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakciófeltételek, aktiválási energia, egyenletek és ionegyenletek." },
      { label: "Termokémia – Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Exoterm/endoterm folyamatok, reakcióhő, képződéshő, Hess-tétel." },
      { label: "Reakciókinetika – Csicsak Dóra", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakciósebesség, koncentráció- és hőmérsékletfüggés, katalízis." },
      { label: "Egyensúly – Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Dinamikus egyensúly, tömeghatás törvénye, Le Chatelier-elv." },
      { label: "Kémiai reakciók típusa – Palla Tamás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakciótípusok, sav–bázis és redoxi reakciók." },
      { label: "Emelt érettségi alapegyenletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fontos reakcióegyenletek és ionegyenletek gyűjteménye." }
    ]
  },
  sections: [
    {
      id: "kemiai-valtozasok-l1",
      title: "A kémiai reakció, az ütközés és a képletek fajtái",
      minutes: 25,
      objectives: [
        "Megfogalmazni a kémiai reakció lényegét és a hatásos ütközés feltételeit.",
        "Jelölni az aktiválási energiát az energiadiagramon.",
        "Megkülönböztetni a tapasztalati és molekulaképletet, valamint a szerkezeti képletek fajtáit."
      ],
      prerequisites: ["Kémiai kötések: kötések bontása és keletkezése", "Anyagmennyiség: anyagmennyiség, moláris tömeg"],
      html: `
        <p><b>Kémiai reakció</b>: olyan folyamat, amelyben a kiindulási anyagok (reagensek) atomjai átrendeződnek, és <b>új anyagok</b> (termékek) keletkeznek. Az atomok fajtája és száma nem változik — ez a <b>tömegmegmaradás törvénye</b> —, és az összes töltés is megmarad.</p>
        <div class="step-list">
          <div>1. <b>Ütközés:</b> a részecskéknek találkozniuk kell. A reakciósebesség ezért függ a koncentrációtól és a hőmérséklettől (5. lecke).</div>
          <div>2. <b>Megfelelő irány:</b> az ütközés olyan oldalon történjen, ahol a kötés átrendeződhet.</div>
          <div>3. <b>Elég energia:</b> a részecskéknek rendelkezniük kell legalább az <b>aktiválási energiával</b>. Csak a <b>hatásos ütközés</b> vezet reakcióhoz.</div>
        </div>
        <p>Az <b>aktiválási energia</b> (E<sub>a</sub>) a kiindulási anyagok energiaszintje és a reakcióút legmagasabb pontja (az átmeneti állapot) közötti különbség. Az energiadiagramon a „domb” magassága: a kiindulási szintről a csúcsig mért szakasz. Minél kisebb az E<sub>a</sub>, annál több részecske képes reagálni adott hőmérsékleten, tehát annál gyorsabb a reakció.</p>
        <div class="formula-block">kiindulási energia → [Ea] → átmeneti állapot → [ΔH] → termékek energiája<br>hatásos ütközés = ütközés + megfelelő irány + E ≥ Ea</div>
        <h4>Képletek – melyik mit mond meg?</h4>
        <table class="mini-table">
          <tr><th>Képlettípus</th><th>Mit ad meg?</th><th>Példa</th></tr>
          <tr><td>tapasztalati (empirikus) összegképlet</td><td>a legkisebb egész atomszámarány</td><td>CH₂O, NaCl</td></tr>
          <tr><td>molekulaképlet</td><td>a molekulában lévő atomok tényleges száma</td><td>C₆H₁₂O₆, H₂O</td></tr>
          <tr><td>elektronképlet (Lewis)</td><td>kötő és nemkötő elektronpárok</td><td>H:O:H két nemkötő párral</td></tr>
          <tr><td>konstitúciós képlet</td><td>az atomok kapcsolódási sorrendje</td><td>H–O–H, CH₃–CH₂–OH</td></tr>
          <tr><td>térszerkezeti képlet</td><td>az atomok térbeli elrendezése</td><td>éket, piramist ábrázoló rajz</td></tr>
        </table>
        <p>A tapasztalati képlet és a molekulaképlet kapcsolata: a molekulaképlet a tapasztalati képlet egész számú többszöröse. Ha a tapasztalati képlet CH₂O (M ≈ 30 g/mol), a mért moláris tömeg pedig 180 g/mol, akkor a szorzó 6, a molekulaképlet C₆H₁₂O₆. (Részletes számítás: <a href=\"#/tananyag/anyagmennyiseg\">anyagmennyiség</a>.)</p>
        <div class="callout"><b>Gyakori hiba:</b> az aktiválási energiát a reakcióhővel keverni. Az E<sub>a</sub> a <i>domb magassága</i>, a ΔH a <i>kiindulási és a termékszint különbsége</i>. A katalizátor az E<sub>a</sub>-t csökkenti, a ΔH-t <b>nem</b> változtatja (5. lecke). Az is gyakori, hogy az NaCl-t „molekulaképletnek” nevezik — az NaCl <i>tapasztalati képlet</i>, mert ionrácsban nincs külön NaCl-molekula.</div>
      `,
      commonMistakes: [
        { mistake: "A reakció lezajlásához elégnek tartják az ütközést önmagában.", why: "A hatásos ütközéshez megfelelő irány és legalább az aktiválási energiával egyenlő energia is kell." },
        { mistake: "Az aktiválási energiát a reakcióhővel azonosítják.", why: "Az Ea a kiindulási szinttől a csúcsig, a ΔH a kiindulási szinttől a termékszintig mért különbség." },
        { mistake: "Minden képletet molekulaképletnek neveznek.", why: "Az ionvegyületeknél és térhálós anyagoknál csak tapasztalati képlet van; külön molekula nincs." }
      ],
      summary: [
        "A kémiai reakcióban új anyagok keletkeznek, de az atomok fajtája, száma és az össztöltés megmarad.",
        "A hatásos ütközés feltételei: ütközés, megfelelő irány, elég energia (E ≥ Ea).",
        "Az aktiválási energia a kiindulási energia és az átmeneti állapot energiája közötti különbség.",
        "A tapasztalati képlet arányt, a molekulaképlet tényleges számot, a szerkezeti képlet kapcsolódást mutat."
      ],
      selfCheck: [
        "Mik a hatásos ütközés feltételei?",
        "Hol mérjük az energiadiagramon az aktiválási energiát?",
        "Mi a különbség a tapasztalati és a molekulaképlet között?",
        "Miért nincs molekulaképlete az NaCl-nak?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.5 Kémiai reakció, Képlet", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakciófeltételek, aktiválási energia, összegképlet- és szerkezeti képlettípusok." },
        { label: "Kémiai átalakulás – Papp Soma", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ütközéselmélet és energiadiagram." },
        { label: "Anyagmennyiség (saját tananyag)", path: "app/data/topics/anyagmennyiseg.js", covers: "Tapasztalati és molekulaképlet meghatározása." }
      ]
    },
    {
      id: "kemiai-valtozasok-l2",
      title: "A kémiai egyenlet és az ionegyenlet",
      minutes: 28,
      objectives: [
        "Felírni és rendezni egy egyszerű sztöchiometriai egyenletet tömeg- és töltésmegmaradás alapján.",
        "Értelmezni az egyenlet minőségi és mennyiségi jelentését.",
        "Írni vizes oldatban lejátszódó reakciók ionegyenletét, kihagyva a nézőionokat."
      ],
      prerequisites: ["kemiai-valtozasok-l1: tömeg- és töltésmegmaradás", "Molekulák, összetett ionok: összetett ionok képlete", "Anyagmennyiség: mólarány"],
      html: `
        <p>A <b>sztöchiometriai egyenlet</b> a reakciót jelekkel és együtthatókkal írja le: bal oldalon a reagensek, jobbon a termékek. Az együtthatók a legkisebb egész <b>mólarányt</b> adják meg. Az egyenlet két dolgot mond:</p>
        <div class="step-list">
          <div>1. <b>Minőségi jelentés:</b> mely anyagokból milyen termékek keletkeznek.</div>
          <div>2. <b>Mennyiségi jelentés:</b> hány molekula, illetve hány <i>mól</i> ven részt a reakcióban. A 2 H₂ + O₂ → 2 H₂O azt jelenti: 2 molekula (vagy 2 mol) hidrogén reagál 1 molekula (1 mol) oxigénnel, és 2 molekula (2 mol) víz keletkezik.</div>
          <div>3. <b>Rendezés:</b> először az elemeket egyenlítjük ki (a szabad elemet érdemes utoljára hagyni), majd ellenőrizzük az összes atom számát és a töltést. A szorzószámokat <b> nem</b> módosíthatjuk a képleteken belül! (H₂O₂ → H₂O helyett 2 H₂O₂ → 2 H₂O + O₂.)</div>
          <div>4. <b>Állapotjelölések:</b> (sz) szilárd, (f) folyadék, (g) gáz, (aq) vizes oldat; a ↓ csapadékot, a ↑ gázfejlődést jelöli.</div>
        </div>
        <h4>Kidolgozott példa – sztöchiometriai számítás</h4>
        <div class="step-list">
          <div>Adatok: 4,0 g H₂; M(H₂) = 2,02 g/mol; reakció: 2 H₂ + O₂ → 2 H₂O; M(H₂O) = 18,02 g/mol.</div>
          <div>Összefüggés: n(H₂) = m/M; a rendezett egyenletből n(H₂O) : n(H₂) = 2 : 2 = 1 : 1; m(H₂O) = n · M.</div>
          <div>Behelyettesítés: n(H₂) = 4,0 / 2,02 ≈ 1,98 mol; n(H₂O) = 1,98 mol; m(H₂O) = 1,98 · 18,02 ≈ 35,7 g.</div>
          <div>Mértékegység-ellenőrzés: g/(g/mol) = mol; mol · (g/mol) = g.</div>
          <div>Kerekítés: kb. <b>36 g</b> víz (2 értékes jegy, ahogy a kiinduló adat).</div>
          <div>Értelmezés: a kapott víz tömege nagyobb, mint a hidrogéné, mert az oxigén is beépül — a tömegmegmaradás így teljesül (a felhasznált O₂ tömege kb. 31,7 g).</div>
        </div>
        <h4>Az ionegyenlet</h4>
        <p>Vizes oldatban az erős elektrolitok (erős savak, lúgok, oldható sók) <b>teljesen disszociálnak</b> ionokra. Az <b>ionegyenlet</b> csak azokat a részecskéket tünteti fel, amelyek <b>ténylegesen részt vesznek</b> a reakcióban; a többi ion <b>nézőion</b>, amelyet elhagyunk.</p>
        <div class="step-list">
          <div>1. Írd fel a teljes egyenletet (aq) jelöléssel.</div>
          <div>2. Bontsd az erős elektrolitokat ionokra: AgNO₃(aq) → Ag⁺ + NO₃⁻; NaCl(aq) → Na⁺ + Cl⁻.</div>
          <div>3. Hagyd ki a mindkét oldalon változatlanul megjelenő ionokat (itt NO₃⁻ és Na⁺).</div>
          <div>4. Ellenőrizd az atomok és a <b>töltés</b> megmaradását!</div>
        </div>
        <div class="formula-block">AgNO₃(aq) + NaCl(aq) → AgCl(sz)↓ + NaNO₃(aq)<br><b>Ag⁺(aq) + Cl⁻(aq) → AgCl(sz)↓</b><br>HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(f)<br><b>H⁺(aq) + OH⁻(aq) → H₂O(f)</b></div>
        <p>Az ionegyenlet <b>általánosabb</b> a molekuláris egyenletnél: az Ag⁺ + Cl⁻ → AgCl↓ bármely oldható ezüst- és kloridion-forrásra igaz. Emelt szinten a gyenge savakat, a csapadékokat, a gázokat és a víz molekuláját <b>nem</b> bontjuk ionokra (pl. CH₃COOH, CaCO₃, CO₂, H₂O egyben marad).</p>
        <div class="callout"><b>Gyakori hiba:</b> a nézőionokat benne hagyni, vagy épp olyan anyagot bontani ionokra, amely nem elektrolit. A H₂O, a CO₂, a csapadék és a gyenge sav mindegyik <b>molekuláris alakban</b> szerepel. A másik gyakori hiba: az ionegyenlet töltését nem ellenőrizni — a bal és jobb oldal össztöltése <b>egyezniük kell</b>.</div>
      `,
      commonMistakes: [
        { mistake: "Az együtthatók módosításával a képleteket is megváltoztatják (pl. H₂O → H₂O₂).", why: "A képlet a vegyület azonossága; csak az együtthatókat szabad változtatni." },
        { mistake: "Minden vizes oldatban lévő anyagot ionokra bontanak.", why: "Csak az erős elektrolitok disszociálnak teljesen; a víz, a gyenge savak, a csapadékok és a gázok molekuláris alakban maradnak." },
        { mistake: "Az ionegyenletben nem ellenőrzik a töltésmérleget.", why: "A töltésmegmaradás ugyanúgy kötelező, mint az atomok megmaradása: Pl. Zn + Cu²⁺ → Zn²⁺ + Cu esetén mindkét oldal +2." }
      ],
      summary: [
        "A sztöchiometriai egyenlet minőségi és mennyiségi (mólarány) információt hordoz.",
        "A rendezésnél az atomok és a töltés számát egyaránt ellenőrizzük.",
        "Az ionegyenletből a nézőionokat kihagyjuk; így általánosabb képet kapunk.",
        "A víz, a gázok, a csapadékok és a gyenge elektrolitok nem bonthatók ionokra az ionegyenletben."
      ],
      selfCheck: [
        "Mit jelent a 2 H₂ + O₂ → 2 H₂O mennyiségi szempontból?",
        "Mi a nézőion az AgNO₃ + NaCl reakcióban?",
        "Mi az ionegyenlete a HCl + NaOH reakciónak?",
        "Miért nem bontjuk ionokra a CO₂-t az ionegyenletben?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.5 Kémiai egyenlet", path: "helyi forrás (2.0: nem mellékelt)", covers: "Sztöchiometriai egyenlet, tömeg- és töltésmegmaradás, ionegyenlet." },
        { label: "Kémiai átalakulás – Papp Soma", path: "helyi forrás (2.0: nem mellékelt)", covers: "Egyenletírás és ionegyenletek." },
        { label: "Emelt érettségi alapegyenletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gyakori ionegyenletek." }
      ]
    },
    {
      id: "kemiai-valtozasok-l3",
      title: "Reakciótípusok és vizes oldatban lejátszódó reakciók",
      minutes: 27,
      objectives: [
        "Besorolni a tanult reakciókat egyesülés, bomlás, disszociáció, cserebomlás és helyettesítés szerint.",
        "Felismerni a közömbösítést, a csapadékképzést, a gázfejlődést és a komplexképződést.",
        "Írni ezek ionegyenletét megadott példákon."
      ],
      prerequisites: ["kemiai-valtozasok-l2: ionegyenlet", "Molekulák, összetett ionok: komplex ionok", "Anyagi halmazok: oldatok, oldhatóság"],
      html: `
        <h4>Általános reakciótípusok</h4>
        <table class="mini-table">
          <tr><th>Típus</th><th>Séma</th><th>Példa</th></tr>
          <tr><td>egyesülés</td><td>A + B → AB</td><td>2 H₂ + O₂ → 2 H₂O</td></tr>
          <tr><td>bomlás</td><td>AB → A + B</td><td>2 H₂O₂ → 2 H₂O + O₂</td></tr>
          <tr><td>disszociáció <span class="badge badge-brand">EMELT</span></td><td>AB → A⁺ + B⁻</td><td>NaCl(aq) → Na⁺(aq) + Cl⁻(aq)</td></tr>
          <tr><td>helyettesítés</td><td>A + BC → AC + B</td><td>Zn + CuSO₄ → ZnSO₄ + Cu</td></tr>
          <tr><td>cserebomlás</td><td>AB + CD → AD + CB</td><td>AgNO₃ + NaCl → AgCl + NaNO₃</td></tr>
        </table>
        <p>A <b>disszociáció</b> nem új anyag keletkezését jelenti, hanem az ionok szétválását oldás vagy olvasztás hatására; ezért emelt szinten külön típusként kezeljük. A helyettesítések többsége egyben <b>redoxireakció</b> is (4. lecke), a cserebomlások viszont jellemzően nem azok.</p>
        <h4>Sav–bázis reakciók</h4>
        <p>Brønsted szerint a <b>sav protonot ad le</b>, a <b>bázis protonot vesz fel</b>. A víz <b>amfotér</b>: tud savként és bázisként is viselkedni (autoprotolízis: 2 H₂O ⇌ H₃O⁺ + OH⁻). <span class="badge badge-brand">EMELT</span> Arrhenius szerint a sav H⁺-ionokat, a bázis OH⁻-ionokat szolgáltat vizes oldatban; a két megközelítés nem rivalizál, a Brønsted-féle általánosabb.</p>
        <div class="step-list">
          <div>1. <b>Közömbösítés</b> (emelt szóhasználatban <b>semlegesítés</b>): sav + bázis → só + víz. Ionegyenlete: <b>H⁺ + OH⁻ → H₂O</b>.</div>
          <div>2. <b>Fém-oxid + sav:</b> CuO + 2 HCl → CuCl₂ + H₂O; ionegyenlet: CuO + 2 H⁺ → Cu²⁺ + H₂O.</div>
          <div>3. <b>Nemfém-oxid + lúg:</b> CO₂ + 2 NaOH → Na₂CO₃ + H₂O; ionegyenlet: CO₂ + 2 OH⁻ → CO₃²⁻ + H₂O.</div>
          <div>4. <b>Sók hidrolízise</b> <span class="badge badge-brand">EMELT</span>: a gyenge sav vagy bázis ionja vizcel reagál — pl. CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻, ezért a nátrium-acetát oldata lúgos.</div>
        </div>
        <h4>Vizes oldatban lejátszódó egyéb reakciók</h4>
        <div class="step-list">
          <div>1. <b>Csapadékképzés:</b> két oldható só oldatából oldhatatlan termék keletkezik. BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2 NaCl; ionegyenlet: <b>Ba²⁺ + SO₄²⁻ → BaSO₄↓</b>.</div>
          <div>2. <b>Gázfejlődés:</b> karbonát + sav → CO₂. Na₂CO₃ + 2 HCl → 2 NaCl + H₂O + CO₂↑; ionegyenlet: <b>CO₃²⁻ + 2 H⁺ → CO₂↑ + H₂O</b>.</div>
          <div>3. <b>Komplexképződés</b> <span class="badge badge-brand">EMELT</span>: a központi ionhoz ligandumok kapcsolódnak. Cu²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺; a ligandumcsere a <a href=\"#/tananyag/molekulak\">molekulák, összetett ionok</a> témakörben tanult ([Cu(H₂O)₄]²⁺ + 4 NH₃ ⇌ [Cu(NH₃)₄]²⁺ + 4 H₂O).</div>
        </div>
        <p>Az oldhatósági szabályok és az ionegyenletek kapcsolata: ha a termék <b>oldhatatlan</b> (csapadék), <b>gáz</b> vagy <b>gyenge elektrolit</b> (pl. víz), akkor a reakció lezajlik — ezek „kihagyják” a rendszerből az ionokat, és az egyensúly a termékek felé tolódik. Ezt az egyensúlyi szemléletet a 6. leckében hasznosítjuk újra.</p>
        <div class="callout"><b>Gyakori hiba:</b> a CO₂ + NaOH reakciót „közömbösítésnek” nevezni, holott nemfém-oxid és lúg reagál — az eredmény mégis só és víz, ionegyenlete viszont CO₂ + 2 OH⁻ → CO₃²⁻ + H₂O. A másik hiba: a csapadék ionokra bontása az ionegyenletben: a BaSO₄ <b>szilárd</b>, tehát egyben marad.</div>
      `,
      commonMistakes: [
        { mistake: "A disszociációt kémiai reakciónak tartják, amelyben új anyag keletkezik.", why: "A disszociációban az ionok válnak szét; az anyag kémiai azonossága nem változik meg." },
        { mistake: "A közömbösítést minden sav–bázis jellegű reakcióra H⁺ + OH⁻ → H₂O ionegyenlettel írják.", why: "A fém-oxid + sav és a nemfém-oxid + lúg reakció ionegyenlete ettől eltérő." },
        { mistake: "A csapadékot ionokra bontják az ionegyenletben.", why: "A csapadék szilárd fázis: képlete egyben marad, jele ↓." }
      ],
      summary: [
        "A fő típusok: egyesülés, bomlás, disszociáció, cserebomlás, helyettesítés.",
        "A sav protonadó, a bázis protonfelvevő; a víz amfotér.",
        "A közömbösítés ionegyenlete H⁺ + OH⁻ → H₂O; a fém- és nemfém-oxidok reakciója eltérő.",
        "A csapadék, a gázfejlődés és a komplexképződés ionegyenlete a reakció hajtóerejét mutatja."
      ],
      selfCheck: [
        "Mi az ionegyenlete a BaCl₂ + Na₂SO₄ reakciónak?",
        "Miért amfotér a víz?",
        "Melyik reakciótípus a Zn + CuSO₄ → ZnSO₄ + Cu?",
        "Mi történik a karbonátionnal sav hozzáadásakor?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.5.4 Reakciótípusok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Sav–bázis reakciók, közömbösítés, csapadék, gázfejlődés, komplexképződés, egyesülés, bomlás, disszociáció." },
        { label: "Kémiai reakciók típusa – Palla Tamás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakciótípusok és példáik." },
        { label: "Emelt érettségi alapegyenletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ionegyenletek gyűjteménye." }
      ]
    },
    {
      id: "kemiai-valtozasok-l4",
      title: "Redoxireakciók – oxidációs szám és ionos egyenletrendezés",
      minutes: 35,
      objectives: [
        "Meghatározni az oxidációs számot molekulában és összetett ionban.",
        "Azonosítani az oxidációt, a redukciót, az oxidáló- és a redukálószert.",
        "Rendezni redoxi egyenletet ionos alakban a töltésmérleg ellenőrzésével."
      ],
      prerequisites: ["kemiai-valtozasok-l2: ionegyenlet, töltésmegmaradás", "Atomszerkezet: ionok töltése", "Molekulák, összetett ionok: összetett ionok"],
      html: `
        <p>Az <b>oxidáció</b> elektron<b>leadás</b>, a <b>redukció</b> elektron<b>felvétel</b>. A kettő mindig együtt zajlik: a leadott elektronokat valaki felveszi. Az <b>oxidálószer</b> elektronokat <i>vesz fel</i>, tehát <b>maga redukálódik</b>; a <b>redukálószer</b> elektronokat <i>ad le</i>, tehát <b>maga oxidálódik</b>.</p>
        <div class="formula-block">oxidáció: elektronleadás → oxidációs szám NŐ<br>redukció: elektronfelvétel → oxidációs szám CSÖKKEN</div>
        <h4><span class="badge badge-brand">EMELT</span> Az oxidációs szám szabályai</h4>
        <div class="step-list">
          <div>1. Szabad elemben (O₂, Fe, Cl₂) az oxidációs szám <b>0</b>.</div>
          <div>2. Egyszeres ionban az oxidációs szám <b>egyenlő az ion töltésével</b> (Na⁺: +1, Cl⁻: −1).</div>
          <div>3. A hidrogén többségben <b>+1</b> (fémes hidridekben, pl. NaH: −1).</div>
          <div>4. Az oxigén többségben <b>−2</b>; peroxidokban (H₂O₂) <b>−1</b>; az OF₂-ben +2.</div>
          <div>5. A halogének jellemzően −1, de oxigénnel vagy egymással alkotott vegyületben pozitívak is lehetnek.</div>
          <div>6. Semleges molekulában az oxidációs számok <b>összege 0</b>, ionban <b>az ion töltése</b>.</div>
        </div>
        <h4>Kidolgozott példa – oxidációs szám meghatározása</h4>
        <div class="step-list">
          <div>Adatok: SO₄²⁻. Oxigén: −2, négy O atom; az ion töltése −2.</div>
          <div>Összefüggés: x(S) + 4·(−2) = −2.</div>
          <div>Behelyettesítés: x − 8 = −2 → x = <b>+6</b>.</div>
          <div>Mértékegység-ellenőrzés: oxidációs szám előjeles egész szám.</div>
          <div>Kerekítés: +6.</div>
          <div>Értelmezés: a kén +6-os állapotban van; a SO₂-ben (x + 2·(−2) = 0) viszont +4 — ezért lehet a SO₂-t oxidálni SO₃/Szulfáttá.</div>
        </div>
        <h4>Egyenletrendezés ionos alakban – kidolgozott példa</h4>
        <p>Rendezzük: MnO₄⁻ + Fe²⁺ + H⁺ → Mn²⁺ + Fe³⁺ + H₂O (savas közeg).</p>
        <div class="step-list">
          <div>1. <b>Oxidációs számok:</b> Mn: +7 → +2 (5 elektron <i>felvétel</i> → redukció, MnO₄⁻ az oxidálószer); Fe: +2 → +3 (1 elektron <i>leadás</i> → oxidáció, Fe²⁺ a redukálószer).</div>
          <div>2. <b>Elektronok számának egyeztetése:</b> 5 leadott elektron kell egy felvett elektronhoz → 5 Fe²⁺ és 1 MnO₄⁻.</div>
          <div>3. <b>Félezések:</b> MnO₄⁻ + 5 e⁻ + 8 H⁺ → Mn²⁺ + 4 H₂O; 5 Fe²⁺ → 5 Fe³⁺ + 5 e⁻.</div>
          <div>4. <b>Összeadás:</b> az elektronok kiesnek: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O.</div>
          <div>5. <b>Atomellenőrzés:</b> Mn 1–1; Fe 5–5; O 4–4; H 8–8.</div>
          <div>6. <b>Töltésmérleg:</b> bal oldal −1 + 5·(+2) + 8·(+1) = +17; jobb oldal +2 + 5·(+3) = +17. <b>Egyezik.</b></div>
        </div>
        <div class="formula-block">MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O<br>Zn + Cu²⁺ → Zn²⁺ + Cu &nbsp; (bal: +2, jobb: +2)</div>
        <p>A <a href=\"#/tananyag/elektrokemia\">elektrokémia</a> témakörben ugyanezek az elektronfolyamatok jelennek meg az elektródokon: a galvánelemben az oxidáció az <b>anódon</b>, a redukció a <b>katódon</b> történik, az elektronok pedig vezetéken áramlanak.</p>
        <div class="callout"><b>Gyakori hiba:</b> az oxidálószert „az oxidálódó anyagnak” tartani. Az oxidálószer <b>maga redukálódik</b>, és a másik anyagot oxidálja. A másik hiba: az ionos egyenletben a hidrogént és az oxigént nem rendezni — savas közegben H⁺-ionokkal és H₂O-val kell kiegyenlíteni, és a végén a <b>töltést</b> is ellenőrizni kell.</div>
      `,
      commonMistakes: [
        { mistake: "Az oxidálószert azonosítják azzal az anyaggal, amely oxidálódik.", why: "Az oxidálószer elektronokat vesz fel és maga redukálódik; a redukálószer adja az elektronokat és oxidálódik." },
        { mistake: "A peroxidokban az oxigénnek −2-t adnak.", why: "A H₂O₂-ben az oxigén oxidációs száma −1; ezért tud a hidrogén-peroxid oxidáló és redukáló szer is lenni." },
        { mistake: "A redoxi egyenletrendezésnél csak az atomokat ellenőrzik, a töltést nem.", why: "Ionos egyenletben a töltésmérleg ugyanolyan fontos: a MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ reakciónál mindkét oldal +17." }
      ],
      summary: [
        "Az oxidáció elektronleadás (oxidációs szám nő), a redukció elektronfelvétel (oxidációs szám csökken).",
        "Az oxidálószer redukálódik, a redukálószer oxidálódik.",
        "Az oxidációs számok összege semleges molekulában 0, ionban az ion töltése.",
        "Ionos redoxi egyenletnél az elektronokat egyeztetjük, majd az atomokat és a töltést is ellenőrizzük."
      ],
      selfCheck: [
        "Mi a kén oxidációs száma a SO₄²⁻-ben?",
        "Miért oxidálószer a MnO₄⁻ a vas(II)ionnal szemben?",
        "Hány Fe²⁺ ion kell egy MnO₄⁻-hez?",
        "Mi a különbség az oxidálószer és a redukálószer szerepe között?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.5.4.2 Elektronátmenettel járó reakciók", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oxidáció, redukció, oxidáló- és redukálószer, oxidációs szám, ionos egyenletrendezés." },
        { label: "Kémiai átalakulás – Papp Soma", path: "helyi forrás (2.0: nem mellékelt)", covers: "Redoxireakciók és oxidációs számok." },
        { label: "Emelt érettségi alapegyenletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Redoxi egyenletek." }
      ]
    },
    {
      id: "kemiai-valtozasok-l5",
      title: "Reakcióhő, reakciósebesség és katalizátor",
      minutes: 30,
      objectives: [
        "Előjelesen megkülönböztetni az exoterm és endoterm folyamatokat energiadiagramon.",
        "Kiszámítani a reakcióhőt képződéshő-adatokból, és felismerni a Hess-tétel alkalmazását.",
        "Felsorolni a reakciósebességet befolyásoló tényezőket, és értelmezni a katalizátor szerepét."
      ],
      prerequisites: ["kemiai-valtozasok-l1: aktiválási energia", "Kémiai kötések: kötési energia", "Anyagmennyiség: mol, koncentráció"],
      html: `
        <h4>Exoterm és endoterm folyamatok</h4>
        <p>A reakcióhő jele <b>Δ<sub>r</sub>H</b>, mértékegysége <b>kJ/mol</b>. Előjele a rendszer energiaváltozását mutatja:</p>
        <div class="formula-block">exoterm: ΔrH &lt; 0 &nbsp; (energia szabadul fel, a termékek alacsonyabb energiájúak)<br>endoterm: ΔrH &gt; 0 &nbsp; (energiát kell befektetni, a termékek magasabb energiájúak)<br>ΔrH = Σ ν · ΔfH(termékek) − Σ ν · ΔfH(reagensek)</div>
        <p>A <b>képződéshő</b> (Δ<sub>f</sub>H) egy mól vegyület keletkezésének reakcióhője a legstabilabb elemformákból, standard körülmények között. A szabad elemek képződéshője <b>nulla</b> (pl. O₂(g), Fe(sz)). <span class="badge badge-brand">EMELT</span> A <b>Hess-tétel</b> szerint a reakcióhő csak a kiindulási és a végeredmény állapottól függ, az útvonaltól nem — ez az energiamegmaradás következménye, és lehetővé teszi a közvetlenül nem mérhető reakcióhők kiszámítását.</p>
        <h4>Kidolgozott példa – metán égése</h4>
        <div class="step-list">
          <div>Adatok: CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(f). ΔfH: CH₄ = −74,8; CO₂ = −393,5; H₂O(f) = −285,8; O₂ = 0 kJ/mol.</div>
          <div>Összefüggés: ΔrH = ΣΔfH(termékek) − ΣΔfH(reagensek).</div>
          <div>Behelyettesítés: [−393,5 + 2·(−285,8)] − [−74,8 + 2·0] = [−393,5 − 571,6] + 74,8.</div>
          <div>Mértékegység-ellenőrzés: minden tag kJ/mol, a szorzók mólszámok.</div>
          <div>Eredmény: −965,1 + 74,8 = <b>−890,3 kJ/mol</b>.</div>
          <div>Értelmezés: erősen exoterm; 1 mol metán elégetésekor kb. 890 kJ hő szabadul fel (a víz folyékony formájára vonatkoztatva).</div>
        </div>
        <h4>Reakciósebesség és tényezői</h4>
        <p>A reakciósebesség az anyagmennyiség- (vagy koncentráció-) változás időegységre eső értéke: v = Δc/Δt, mértékegysége mol/(dm³·s). A sebességet a következők befolyásolják:</p>
        <div class="step-list">
          <div>1. <b>Koncentráció:</b> több részecske több ütközést jelent → gyorsabb reakció (homogén rendszerben). <span class="badge badge-brand">EMELT</span> A pontos kapcsolatot a <b>sebességi egyenlet</b> adja: pl. v = k·[A]² esetén [A] kétszerese <b>négyszeres</b> sebességet eredményez.</div>
          <div>2. <b>Hőmérséklet:</b> növeli a hőmozgást és főleg a <b>hatásos ütközések arányát</b> (több részecske éri el az Ea-t) → gyorsabb reakció. Tapasztalati szabály: 10 °C emelésre sok reakció sebessége kb. megkétszereződik.</div>
          <div>3. <b>Felületnövelés:</b> heterogén reakcióknál (pl. porított szilárd anyag) több az érintkezési felület → gyorsabb.</div>
          <div>4. <b>Nyomás:</b> gázreakcióknál a nyomás növelése a koncentráció növelését jelenti.</div>
          <div>5. <b>Katalizátor:</b> olyan anyag, amely <b>csökkenti az aktiválási energiát</b>, ezáltal gyorsítja a reakciót, de <b>önmagát nem fogyasztja el</b>, és <b>nem változtatja meg sem a reakcióhőt, sem az egyensúlyi hozamot</b>. Az energiadiagramon a „domb” alacsonyabb, de a kiindulási és termékszint változatlan.</div>
        </div>
        <div class="formula-block">katalizátor nélkül: Ea(nagy) &nbsp;→&nbsp; katalizátorral: Ea(kisebb)<br>ΔrH változatlan; egyensúlyi összetétel változatlan</div>
        <p>A katalizátor mindkét irányú reakciót egyformán gyorsítja, ezért az egyensúlyt <b>csak gyorsabban éri el</b>, de nem tolódik el (6. lecke). Ipari példa: a vas katalizátor az ammóniaszintézisben, a platina a kénsavgyártásban, az enzimek pedig a biológiai folyamatok katalizátorai.</p>
        <div class="callout"><b>Gyakori hiba:</b> azt írni, hogy a katalizátor „növeli a hozamot”. Nem: csak a <b>sebességet</b> növeli. Az is hiba, ha a hőmérséklet hatását úgy magyarázzuk, hogy „nő az ütközések száma”: a fő ok az, hogy <b>nő a hatásos ütközések aránya</b>. A képződéshős számításnál a leggyakoribb hiba a megfeledkezés a megfelelő <i>előjelről</i> vagy a sztöchiometriai együtthatóról.</div>
      `,
      commonMistakes: [
        { mistake: "A katalizátorról azt állítják, hogy megnöveli a termék mennyiségét.", why: "A katalizátor csak az aktiválási energiát csökkenti: a reakció gyorsabban éri el az egyensúlyt, de az egyensúlyi összetétel változatlan." },
        { mistake: "A hőmérséklet hatását csak az ütközések számával magyarázzák.", why: "A döntő hatás az, hogy magasabb hőmérsékleten több részecske rendelkezik az aktiválási energiánál." },
        { mistake: "A reakcióhőt képződéshőkből a reagensek és termékek összegével, előjelek nélkül számolják.", why: "A képződéshők előjelesek, és a reakció együtthatóival kell szorozni őket." }
      ],
      summary: [
        "Az exoterm reakció ΔrH < 0, az endoterm ΔrH > 0; a termékszint, illetve a kiindulási szint alapján az energiadiagramról is leolvasható.",
        "A reakcióhő képződéshőkből: termékek összege mínusz reagensek összege; a Hess-tétel az energiamegmaradáson alapul.",
        "A sebességet növeli a koncentráció, a hőmérséklet, a felület, a nyomás és a katalizátor.",
        "A katalizátor csökkenti az Ea-t, de nem változtatja a ΔH-t és az egyensúlyi hozamot."
      ],
      selfCheck: [
        "Mekkora a reakcióhője egy exoterm reakciónak: pozitív vagy negatív?",
        "Mit mond ki a Hess-tétel?",
        "Hányszorosára nő a sebesség, ha v = k·[A]² mellett [A]-t megháromszorozzuk?",
        "Miért nem változtatja meg a katalizátor az egyensúlyi hozamot?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.5.1 Termokémia, 1.5.2 Reakciókinetika", path: "helyi forrás (2.0: nem mellékelt)", covers: "Endo/exoterm, ΔrH, képződéshő, Hess-tétel, reakciósebesség, katalízis." },
        { label: "Termokémia – Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakcióhő, képződéshő, energiadiagram." },
        { label: "Reakciókinetika – Csicsak Dóra", path: "helyi forrás (2.0: nem mellékelt)", covers: "Sebességi egyenlet, koncentráció- és hőmérsékletfüggés, katalizátor." }
      ]
    },
    {
      id: "kemiai-valtozasok-l6",
      title: "Dinamikus egyensúly és a Le Chatelier-elv",
      minutes: 27,
      objectives: [
        "Leírni a dinamikus egyensúly kialakulását megfordítható reakcióban.",
        "Felírni a tömeghatás törvényét és az egyensúlyi állandót (emelt).",
        "Előre jelezni az egyensúly eltolódását koncentráció, nyomás és hőmérséklet változásakor."
      ],
      prerequisites: ["kemiai-valtozasok-l5: exoterm/endoterm, katalizátor", "kemiai-valtozasok-l2: sztöchiometriai egyenlet", "Anyagi halmazok: gázok, parciális nyomás"],
      html: `
        <p>A <b>megfordítható reakcióban</b> az oda- és visszairányú folyamat egyszerre zajlik: N₂ + 3 H₂ ⇌ 2 NH₃. <b>Dinamikus egyensúly</b> akkor alakul ki, amikor a két irány <b>sebessége megegyezik</b>. Ilyenkor a koncentrációk <b>állandóak</b>, de a reakciók nem állnak le — ezért nevezzük dinamikusnak.</p>
        <div class="step-list">
          <div>1. A kiinduláskor csak reagensek vannak: az odairányú sebesség nagy, a visszairányú nulla.</div>
          <div>2. Ahogy termékek keletkeznek, az odairányú sebesség csökken (fogyanak a reagensek), a visszairányú nő.</div>
          <div>3. A két sebesség találkozásakor a rendszer egyensúlyba kerül: a makroszkopikus összetétel nem változik többé.</div>
          <div>4. Az egyensúly <b>koncentrációkban</b> kifejezhető; a kiindulási és az egyensúlyi koncentrációk közötti különbség adja a reagált mennyiséget.</div>
        </div>
        <h4><span class="badge badge-brand">EMELT</span> A tömeghatás törvénye és K<sub>c</sub></h4>
        <div class="formula-block">aA + bB ⇌ cC + dD esetén<br>K<sub>c</sub> = [C]<sup>c</sup> · [D]<sup>d</sup> / ([A]<sup>a</sup> · [B]<sup>b</sup>)<br>N₂ + 3 H₂ ⇌ 2 NH₃: &nbsp; K<sub>c</sub> = [NH₃]² / ([N₂] · [H₂]³)</div>
        <p>Az egyensúlyi állandó értéke <b>csak a hőmérséklettől</b> függ (adott reakcióra). A tiszta szilárd és folyadék anyagok koncentrációja nem szerepel benne. A K<sub>c</sub> nagysága megmutatja, hogy az egyensúly melyik oldalra van tolódva: nagy K<sub>c</sub> esetén a termékek, kicsi K<sub>c</sub> esetén a reagensek dominálnak.</p>
        <h4>A legkisebb kényszer elve (Le Chatelier)</h4>
        <p>Ha a rendszer állapotjelzőiben változást okozunk, az egyensúly <b>olyan irányba tolódik el, amely a változást ellensúlyozza</b>. A habi mintapélda: N₂ + 3 H₂ ⇌ 2 NH₃, ΔrH = −92 kJ/mol (exoterm odairányban).</p>
        <table class="mini-table">
          <tr><th>Beavatkozás</th><th>A rendszer válasza</th><th>Eltolódás a NH₃ felé?</th></tr>
          <tr><td>N₂ vagy H₂ hozzáadása</td><td>a felesleget próbálja elhasználni</td><td>igen, jobbra</td></tr>
          <tr><td>NH₃ eltávolítása</td><td>pótolni próbálja</td><td>igen, jobbra</td></tr>
          <tr><td>Nyomás növelése (térfogat csökkentése)</td><td>a kisebb gázmólszámú oldal felé (4 mol → 2 mol)</td><td>igen, jobbra</td></tr>
          <tr><td>Hőmérséklet csökkentése</td><td>a hőtermelő (exoterm) irányba</td><td>igen, jobbra</td></tr>
          <tr><td>Katalizátor hozzáadása</td><td>csak gyorsít, nem tol</td><td>nem, változatlan</td></tr>
          <tr><td>Inert gáz hozzáadása állandó térfogaton</td><td>a reagáló anyagok parciális nyomása nem változik</td><td>nem, változatlan</td></tr>
        </table>
        <p><b>Ipari következmény:</b> a Haber–Bosch-eljárásban a magas nyomás és az alacsony hőmérséklet egyaránt növelné az ammónia hozamát. A túl alacsony hőmérséklet azonban <b>lelassítja</b> a reakciót, ezért a gyakorlatban <b>közepes hőmérsékletet</b> (kb. 450 °C), <b>magas nyomást</b> és <b>vas katalizátort</b> használnak — a hozam és a sebesség kompromisszuma.</p>
        <div class="callout"><b>Kapcsolatok:</b> a <a href=\"#/tananyag/termokemia\">termokémia</a> adja a ΔrH előjelét, amely kell a hőmérsékleti eltolódáshoz; az <a href=\"#/tananyag/elektrokemia\">elektrokémia</a> pedig a redoxireakciók irányát becsüli a standardpotenciálokból — ez a két terület ugyanazt az energiaszemléletet használja. <b>Gyakori hiba:</b> azt mondani, hogy a katalizátor „az ammónia felé tolja az egyensúlyt”. Nem: csak rövidebb idő alatt érjük el ugyanazt az egyensúlyi összetételt.</div>
      `,
      commonMistakes: [
        { mistake: "A dinamikus egyensúlyt úgy értelmezik, hogy a reakciók leállnak.", why: "Az oda- és visszairányú reakciók továbbra is zajlanak, csak a sebességük egyenlő, ezért a koncentrációk állandóak." },
        { mistake: "A nyomás növelésekor minden reakció a termékek felé tolódik.", why: "Csak akkor, ha a termékek oldalán kevesebb a gázmólszám; ha nincs különbség vagy nincs gáz, nincs eltolódás." },
        { mistake: "A katalizátort az egyensúlyt befolyásoló tényezőnek tartják.", why: "A katalizátor mindkét irányt egyformán gyorsítja, tehát nem változtatja meg az egyensúlyi összetételt." }
      ],
      summary: [
        "A dinamikus egyensúlyban az oda- és visszairányú sebességek egyenlők, a koncentrációk állandóak.",
        "A tömeghatás törvénye szerint Kc az egyensúlyi koncentrációkból számolt állandó, csak a hőmérséklettől függ.",
        "Le Chatelier: a rendszer a beavatkozást ellensúlyozó irányba tolódik (c, p, T).",
        "A katalizátor nem tolja el az egyensúlyt; az iparban a hozam és a sebesség kompromisszumát kell megválasztani."
      ],
      selfCheck: [
        "Mi a jellemzője a dinamikus egyensúlynak?",
        "Hogyan írjuk fel a Kc-t a N₂ + 3 H₂ ⇌ 2 NH₃ reakcióra?",
        "Melyik irányba tolódik az egyensúly a hőmérséklet csökkentésére exoterm odairány esetén?",
        "Miért nem változtat a katalizátor az egyensúlyi hozamon?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.5.3 Egyensúly", path: "helyi forrás (2.0: nem mellékelt)", covers: "Megfordítható reakció, dinamikus egyensúly, tömeghatás törvénye, Kc, Le Chatelier-elv." },
        { label: "Egyensúly – Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Egyensúlyi állandó és a legkisebb kényszer elve." },
        { label: "Termokémia – Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "A reakcióhő előjele és a hőmérsékleti eltolódás kapcsolata." }
      ]
    }
  ],
  examTips: [
    "Minden egyenletnél két dolgot ellenőrizz: az atomok számát és a töltést — utóbbi különösen ionegyenletnél kritikus.",
    "Ionegyenletben a víz, a gyenge sav, a csapadék és a gáz molekuláris alakban marad; csak az erős elektrolitokat bontsd ionokra.",
    "Redoxinál először az oxidációs számokat írd fel, csak utána kezdj el együtthatókat keresni; a töltésmérleg a legjobb ellenőrzés.",
    "Az energiadiagramon három külön távolságot kérdezhetnek: Ea, ΔH és a katalizátorral csökkentett Ea — ne keverd össze őket.",
    "A katalizátor mindig csak a sebességet befolyásolja; ha a kérdés hozamról vagy egyensúlyról szól, a válasz: nem változtat.",
    "Le Chateliernél mindig mondd meg a mechanizmust is: mit próbál a rendszer ellensúlyozni (pl. 4 mol gázból 2 mol felé).",
    "A számításoknál használd a rendezett egyenlet mólarányát, és a végeredményt vesd össze a józan ésszel."
  ],
  keyTerms: [
    { term: "kémiai reakció", def: "Folyamat, amelyben a kiindulási anyagokból új anyagok keletkeznek az atomok átrendeződésével." },
    { term: "hatásos ütközés", def: "Olyan ütközés, amely megfelelő irányban és legalább az aktiválási energiával történik." },
    { term: "aktiválási energia", def: "A kiindulási energia és az átmeneti állapot energiája közötti különbség; az energiadiagram dombja." },
    { term: "sztöchiometriai egyenlet", def: "A reakciót legkisebb egész mólarányokkal leíró egyenlet, amely tömeg- és töltésmegmaradást fejez ki." },
    { term: "ionegyenlet", def: "A vizes oldatban ténylegesen részt vevő ionokat és molekulákat tartalmazó egyenlet." },
    { term: "nézőion", def: "Olyan ion, amely a reakció során változatlan marad, ezért az ionegyenletből kihagyható." },
    { term: "redoxireakció", def: "Elektronátadással járó reakció, amelyben oxidáció és redukció együtt történik." },
    { term: "oxidációs szám", def: "Az atom látszólagos töltése, amelyet az ionok és kovalens kötések elektroneloszlásából számolunk." },
    { term: "oxidálószer", def: "Elektronokat felvevő, ezért maga redukálódó anyag." },
    { term: "redukálószer", def: "Elektronokat leadó, ezért maga oxidálódó anyag." },
    { term: "reakcióhő (ΔrH)", def: "Egy mól reakcióhoz tartozó energiaváltozás kJ/mol-ban; exotermnél negatív, endotermnél pozitív." },
    { term: "katalizátor", def: "Az aktiválási energiát csökkentő, önmagát el nem fogyasztó anyag; nem változtatja meg az egyensúlyt." },
    { term: "dinamikus egyensúly", def: "Állapot, amelyben az oda- és visszairányú reakciók sebessége egyenlő, ezért a koncentrációk állandóak." },
    { term: "Le Chatelier-elv", def: "A legkisebb kényszer elve: a megzavart egyensúly a beavatkozást ellensúlyozó irányba tolódik." },
    { term: "egyensúlyi állandó (Kc)", def: "Az egyensúlyi koncentrációkból számolt, csak a hőmérséklettől függő állandó." }
  ],
  flashcards: [
    { id: "kv-01", q: "Mik a hatásos ütközés feltételei?", a: "Ütközés, megfelelő irány, és legalább az aktiválási energiával egyenlő energia." },
    { id: "kv-02", q: "Mit mér az aktiválási energia az energiadiagramon?", a: "A kiindulási energiaszint és a csúcs (átmeneti állapot) közötti különbséget." },
    { id: "kv-03", q: "Mi a különbség a tapasztalati és a molekulaképlet között?", a: "A tapasztalati a legkisebb egész arányt, a molekulaképlet a tényleges atomszámot adja." },
    { id: "kv-04", q: "Mit fejez ki a 2 H₂ + O₂ → 2 H₂O egyenlet?", a: "2 mol H₂ és 1 mol O₂ reakciójából 2 mol víz keletkezik; atomok és töltés megmaradnak." },
    { id: "kv-05", q: "Mi az ionegyenlete a HCl + NaOH reakciónak?", a: "H⁺(aq) + OH⁻(aq) → H₂O." },
    { id: "kv-06", q: "Melyek a nézőionok az AgNO₃ + NaCl reakcióban?", a: "A NO₃⁻ és a Na⁺; az ionegyenlet: Ag⁺ + Cl⁻ → AgCl↓." },
    { id: "kv-07", q: "Mi a különbség a disszociáció és a bomlás között?", a: "A disszociáció ionok szétválása (új anyag nélkül), a bomlás kémiai reakció, amelyben új anyagok keletkeznek." },
    { id: "kv-08", q: "Mi a közömbösítés ionegyenlete?", a: "H⁺ + OH⁻ → H₂O." },
    { id: "kv-09", q: "Melyik a három, vizes oldatban gyakori hajtóerő?", a: "Csapadék, gázfejlődés, gyenge elektrolit (pl. víz) keletkezése; emelten a komplexképződés is." },
    { id: "kv-10", q: "Mi történik oxidációkor az oxidációs számmal?", a: "Nő, mert az atom elektront ad le." },
    { id: "kv-11", q: "Mi a kén oxidációs száma a SO₄²⁻-ben?", a: "+6, mert x + 4·(−2) = −2." },
    { id: "kv-12", q: "Ki az oxidálószer a Zn + Cu²⁺ → Zn²⁺ + Cu reakcióban?", a: "A Cu²⁺, mert elektronokat vesz fel és maga redukálódik; a Zn a redukálószer." },
    { id: "kv-13", q: "Hány Fe²⁺ kell egy MnO₄⁻-hez savas közegben?", a: "Öt; az egyenlet: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O." },
    { id: "kv-14", q: "Mi az exoterm reakció reakcióhőjének előjele?", a: "Negatív: ΔrH < 0." },
    { id: "kv-15", q: "Mit mond ki a Hess-tétel?", a: "A reakcióhő csak a kiindulási és végeredmény állapottól függ, nem az útvonaltól." },
    { id: "kv-16", q: "Mit változtat a katalizátor az energiadiagramon?", a: "Csökkenti az aktiválási energiát; a ΔH változatlan." },
    { id: "kv-17", q: "Mi a dinamikus egyensúly?", a: "Az oda- és visszairányú reakciók sebessége megegyezik, ezért a koncentrációk állandóak." },
    { id: "kv-18", q: "Melyik irányba tolódik a N₂ + 3 H₂ ⇌ 2 NH₃ egyensúly nyomásnöveléskor?", a: "A termékek felé, mert ott kevesebb (2 helyett 4) gázmól van." }
  ],
  experiments: [
    {
      id: "kv-exp1",
      title: "Katalizátor hatása a hidrogén-peroxid bomlására",
      goal: "A katalizátor sebességnövelő szerepének és a változatlan végállapotnak a megfigyelése.",
      tools: "3%-os hidrogén-peroxid-oldat (gyógyszertári), élesztőpor vagy kis mennyiségű MnO₂ (laborban), két főzőpohár, kanál, hőmérő, védőszemüveg, papírtörlő.",
      steps: [
        "Öntsünk azonos mennyiségű 3%-os H₂O₂-oldatot két főzőpohárba.",
        "Az egyikhez adjunk egy csipet élesztőt (vagy laborban kevés MnO₂-t), a másikat hagyjuk kontrollnak.",
        "Figyeljük meg a gázfejlődés (O₂) megjelenését és intenzitását.",
        "Helyezzük mindkét pohárba a hőmérőt, és jegyezzük fel a hőmérséklet változását.",
        "A reakció lezajlása után ellenőrizzük, hogy a katalizátor mennyisége érezhetően csökkent-e."
      ],
      observation: "A katalizátorral ellátott pohárban azonnal erős pezsgés és hőmérséklet-emelkedés indul meg; a másikban a bomlás nagyon lassú. A végállapot (az összes H₂O₂ bomlása) mindkettőben ugyanaz, csak az időtartam különbözik.",
      explanation: "2 H₂O₂ → 2 H₂O + O₂↑. A katalizátor (az élesztő kataláz enzime vagy a MnO₂) csökkenti az aktiválási energiát, ezért több részecske tud reagálni egységnyi idő alatt. A reakció exoterm, de a katalizátor nem változtatja meg a reakcióhőt és a végső gázmennyiséget.",
      equation: "2 H₂O₂ → 2 H₂O + O₂↑ (katalizátor: kataláz vagy MnO₂)",
      variables: "Független: katalizátor jelenléte; függő: a gázfejlődés sebessége és a hőmérséklet.",
      control: "Ugyanakkora H₂O₂-mennyiség és koncentráció, azonos hőmérséklet, azonos edények.",
      level: "otthon",
      reqLink: "1.5.2.2 Katalízis – a katalizátor hatása, energiaviszonyok katalizátorral",
      safety: "Csak 3%-os (gyógyszertári) H₂O₂-t használjunk; tömény H₂O₂ maró és otthon nem használható. Védőszemüveg, és a poharat ne zárjuk le, mert a keletkező oxigén nyomást okozna. A MnO₂ csak laborban.",
      video: { search: "hidrogén-peroxid bomlás élesztő katalizátor kísérlet" }
    },
    {
      id: "kv-exp2",
      title: "Cink és réz(II)-szulfát – redoxireakció ionegyenlete",
      goal: "A redoxireakció, az oxidációs számok változásának és a fémek reakciókészségének megfigyelése.",
      tools: "CuSO₄-oldat (kb. 0,1 M), cinkforgács vagy cinklemez, kémcső, csipesz, mérleg, védőszemüveg, kesztyű, szűrő.",
      steps: [
        "Mérjünk be kb. 0,5 g cinket, és tegyük kémcsőbe.",
        "Öntsünk hozzá 5 cm³ CuSO₄-oldatot, és figyeljük a változást.",
        "Figyeljük meg a cink felületén megjelenő vöröses rézbevonatot és az oldat színének halványodását.",
        "A reakció után szűrjük le a fémet, szárítsuk és mérjük meg újra.",
        "Írjuk fel az ionegyenletet, és jelöljük az oxidációs számokat."
      ],
      observation: "A cink felületére vöröses réz rakódik le, a kék oldat színe fokozatosan halványodik. A cink tömege csökken, a kivált réz tömege mérhető.",
      explanation: "A cink elektront ad le (Zn⁰ → Zn²⁺ + 2e⁻, oxidáció, redukálószer), a réz(II)ion elektronokat vesz fel (Cu²⁺ + 2e⁻ → Cu⁰, redukció, oxidálószer). A bruttó ionegyenlet: Zn + Cu²⁺ → Zn²⁺ + Cu; mindkét oldal töltése +2.",
      equation: "Zn(sz) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(sz)",
      variables: "Független: a reagáló fém fajtája (kontrollként réz CuSO₄-oldatban); függő: a kivált réz mennyisége és az oldat színe.",
      control: "Ugyanakkora CuSO₄-mennyiség és -koncentráció, azonos hőmérséklet.",
      level: "labor",
      reqLink: "1.5.4.2 Elektronátmenettel járó reakciók – oxidáció, redukció, oxidáló- és redukálószer",
      safety: "A réz(II)-szulfát mérgező, a cinkpor tűzveszélyes: védőszemüveggel, kesztyűvel, fülkében dolgozzunk; a hulladékot ne öntsük a lefolyóbe. Otthon nem végezhető.",
      video: { search: "cink rézszulfát redoxi reakció kísérlet ionegyenlet" }
    },
    {
      id: "kv-exp3",
      title: "NO₂/N₂O₄ egyensúly eltolódása hőmérséklettel",
      goal: "A Le Chatelier-elv szemléltetése hőmérsékleti beavatkozással.",
      tools: "Zárt üvegampullák NO₂/N₂O₄ gázeleggyel, két főzőpohár (jéghideg és meleg víz), fogó, védőpajzs, fülke.",
      steps: [
        "A tanár két, azonos töltetű lezárt ampullát kivesz a tartójából.",
        "Az egyiket jéghideg vízbe, a másikot meleg (kb. 50–60 °C) vízbe helyezi.",
        "Néhány perc után összehasonlítja a két ampulla színét.",
        "Az ampullákat visszateszik szobahőmérsékletű vízbe, és újra megfigyelik a színt.",
        "A megfigyelést a 2 NO₂ ⇌ N₂O₄ + hő egyenlettel értelmezik."
      ],
      observation: "A hideg ampulla világosabb (színtelenebb), a meleg ampula sötétebb barnásvörös. Szobahőmérsékleten a színek újra azonosak.",
      explanation: "A N₂O₄ színtelen, a NO₂ barna. A dimerizáció exoterm: 2 NO₂ ⇌ N₂O₄ + hő. Hűtéskor a rendszer hőt termelő irányba tolódik (jobbra, több N₂O₄), ezért halványul a szín. Melegítéskor az endoterm irány (balra, több NO₂) dominál, ezért sötétedik. A változás reverzibilis.",
      equation: "2 NO₂(g) ⇌ N₂O₄(g), ΔrH < 0 a dimerizációra",
      variables: "Független: hőmérséklet; függő: az ampulla színe (a NO₂/N₂O₄ arány).",
      control: "Ugyanakkora töltet és térfogat; azonos megfigyelési idő.",
      level: "bemutato",
      reqLink: "1.5.3.2 Egyensúly – a legkisebb kényszer elve, hőmérsékleti eltolódás",
      safety: "A NO₂ erősen mérgező, korrozív gáz: otthon semmiképpen ne végezhető! Csak tanár által, sértetlenül lezárt ampullákkal, fülkében, védőpajzs mögött, megfelelő szellőztetés mellett mutatható be. Sérült ampulla esetén azonnal evakuálni kell.",
      video: { search: "NO2 N2O4 egyensúly hőmérséklet bemutató kísérlet" }
    }
  ],
  practice: [
    {
      id: "kv-p1", type: "mcq",
      q: "Mi kell a hatásos ütközéshez?",
      options: ["csak ütközés", "ütközés és megfelelő irány", "ütközés, megfelelő irány és elég energia", "csak magas hőmérséklet"], correct: 2,
      explain: "A hatásos ütközés feltételei: a részecskék ütközzenek, megfelelő irányban, és energiájuk érje el az aktiválási energiát."
    },
    {
      id: "kv-p2", type: "mcq",
      q: "Melyik képlettípus mutatja a legtöbb információt egy molekuláról?",
      options: ["tapasztalati képlet", "molekulaképlet", "térszerkezeti képlet", "összegképlet"], correct: 2,
      explain: "A térszerkezeti képlet a kapcsolódási sorrendet és az atomok térbeli elrendezését is megmutatja."
    },
    {
      id: "kv-p3", type: "mcq",
      q: "Melyik ionegyenlet helyes a Na₂CO₃ + 2 HCl reakcióra?",
      options: ["Na⁺ + CO₃²⁻ → Na₂CO₃", "CO₃²⁻ + 2 H⁺ → CO₂↑ + H₂O", "CO₃²⁻ + H⁺ → HCO₃⁻", "Na₂CO₃ + 2 H⁺ → 2 Na⁺ + H₂CO₃"], correct: 1,
      explain: "A nátriumion nézőion; a karbonát savval CO₂-t és vizet ad: CO₃²⁻ + 2 H⁺ → CO₂↑ + H₂O."
    },
    {
      id: "kv-p4", type: "numeric",
      q: "Hány gramm víz keletkezik 4,0 g hidrogén elégetésekor? (2 H₂ + O₂ → 2 H₂O; M(H₂)=2,02, M(H₂O)=18,02 g/mol)",
      answer: 35.7, unit: "g", tolerance: 0.5,
      steps: [
        "Adatok: m(H₂) = 4,0 g; M(H₂) = 2,02 g/mol; egyenlet 2 H₂ + O₂ → 2 H₂O.",
        "Összefüggés: n = m/M; mólarány n(H₂O):n(H₂) = 2:2 = 1:1; m = n·M.",
        "Behelyettesítés: n(H₂) = 4,0/2,02 = 1,98 mol; n(H₂O) = 1,98 mol; m(H₂O) = 1,98·18,02.",
        "Mértékegység-ellenőrzés: g/(g/mol) = mol; mol·(g/mol) = g.",
        "Kerekítés: 35,7 g ≈ 36 g (2 értékes jegy).",
        "Értelmezés: a víz tömege azért nagyobb, mert az oxigén beépül; ebből n(O₂) ≈ 0,99 mol."
      ]
    },
    {
      id: "kv-p5", type: "numeric",
      q: "Mi a kén oxidációs száma a SO₃²⁻ (szulfit) ionban?",
      answer: 4, unit: "egység", tolerance: 0,
      steps: [
        "Adatok: SO₃²⁻, három O atom, mindegyik −2; az ion töltése −2.",
        "Összefüggés: x(S) + 3·(−2) = −2.",
        "Behelyettesítés: x − 6 = −2.",
        "Mértékegység-ellenőrzés: oxidációs szám előjeles egész szám.",
        "Kerekítés: x = +4.",
        "Értelmezés: a szulfit oxidálható szulfáttá, ahol a kén +6."
      ]
    },
    {
      id: "kv-p6", type: "numeric",
      q: "Mekkora a reakcióhője a CH₄ + 2 O₂ → CO₂ + 2 H₂O(f) reakciónak? ΔfH: CH₄ −74,8; CO₂ −393,5; H₂O(f) −285,8; O₂ 0 kJ/mol.",
      answer: -890.3, unit: "kJ/mol", tolerance: 2,
      steps: [
        "Adatok: ΔfH(CH₄) = −74,8; ΔfH(CO₂) = −393,5; ΔfH(H₂O) = −285,8; ΔfH(O₂) = 0 kJ/mol.",
        "Összefüggés: ΔrH = ΣΔfH(termékek) − ΣΔfH(reagensek).",
        "Behelyettesítés: [−393,5 + 2·(−285,8)] − [−74,8 + 2·0] = −965,1 + 74,8.",
        "Mértékegység-ellenőrzés: kJ/mol; az együtthatók mólszámok.",
        "Kerekítés: −890,3 kJ/mol.",
        "Értelmezés: negatív → erősen exoterm égés."
      ]
    },
    {
      id: "kv-p7", type: "numeric",
      q: "Egy reakció sebességi egyenlete v = k·[A]². Hányszorosára nő a sebesség, ha [A]-t megháromszorozzuk?",
      answer: 9, unit: "ször", tolerance: 0,
      steps: [
        "Adatok: v = k·[A]²; az új koncentráció 3[A].",
        "Összefüggés: v₂/v₁ = (3[A])²/[A]² = 3².",
        "Behelyettesítés: v₂/v₁ = 9.",
        "Mértékegység-ellenőrzés: dimenzió nélküli arány.",
        "Kerekítés: 9.",
        "Értelmezés: másodrendű függés esetén a koncentráció n-szerese a sebesség n²-szeresét adja."
      ]
    },
    {
      id: "kv-p8", type: "text",
      q: "Rendezd ionos alakban a permanganát és a vas(II)ion reakcióját savas közegben, és ellenőrizd a töltésmérleget!",
      answer: "Mn: +7 → +2 (5 elektron felvétel), Fe: +2 → +3 (1 elektron leadás). Ezért 5 Fe²⁺ kell egy MnO₄⁻-hez. A félezések: MnO₄⁻ + 5e⁻ + 8H⁺ → Mn²⁺ + 4H₂O; 5Fe²⁺ → 5Fe³⁺ + 5e⁻. Összeadva: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O. Töltés balon: −1 + 10 + 8 = +17; jobbon: +2 + 15 = +17. Az oxidálószer MnO₄⁻, a redukálószer Fe²⁺.",
      keywords: ["MnO4", "5Fe2+", "8H+", "+17", "oxidálószer"],
      explain: "Az elektronok számát és a töltést is kötelező ellenőrizni."
    },
    {
      id: "kv-p9", type: "text",
      q: "Egy kísérletben két pohárba azonos mennyiségű 3%-os H₂O₂-oldatot öntenek. Az egyikhez élesztőt adnak: azonnal erős gázfejlődés indul meg, a hőmérséklet emelkedik; a másikban szinte semmi nem történik. Magyarázd meg, és mondd meg, változik-e a végső oxigénmennyiség!",
      answer: "A hidrogén-peroxid bomlása: 2 H₂O₂ → 2 H₂O + O₂↑. Az élesztőben lévő kataláz enzim katalizátor: csökkenti az aktiválási energiát, ezért sokkal több részecske képes reagálni egységnyi idő alatt, így a gázfejlődés gyorsabb. A bomlás exoterm, ezért emelkedik a hőmérséklet — de ezt a katalizátor nem változtatja meg, csak a sebességet. A végső oxigénmennyiség ugyanakkora mindkét pohárban, csak a másodiknál sokkal később éri el ezt az állapotot, mert a katalizátor nem befolyásolja a reakcióhőt és a végállapotot.",
      keywords: ["katalizátor", "aktiválási energia", "sebesség", "végállapot", "exoterm"],
      explain: "Ez a feladat az 5. és 6. leckét köti össze: a katalizátor gyorsít, de az egyensúlyt/végállapotot nem tolja el."
    },
    {
      id: "kv-p10", type: "text",
      q: "Egy lezárt ampullában NO₂/N₂O₄ egyensúly van. Jéghideg vízbe téve az ampulla világosabb lesz, meleg vízbe téve sötétebb. Magyarázd meg a Le Chatelier-elvvel!",
      answer: "A 2 NO₂ ⇌ N₂O₄ reakcióban a NO₂ barna, a N₂O₄ színtelen, és a dimerizáció exoterm (2 NO₂ ⇌ N₂O₄ + hő). Hűtéskor a rendszer a hőtermelő irányba, a N₂O₄ felé tolódik, ezért kevesebb a barna NO₂, és az ampulla világosabb lesz. Melegítéskor a hőfelvevő (endoterm) irány dominál, több NO₂ keletkezik, ezért sötétebb a szín. A folyamat reverzibilis: szobahőmérsékleten az eredeti szín visszatér.",
      keywords: ["exoterm", "hűtés", "N2O4", "NO2", "reverzibilis", "Le Chatelier"],
      explain: "A hőmérsékleti eltolódás irányát a reakcióhő előjele határozza meg."
    },
    {
      id: "kv-p11", type: "text",
      q: "Egy kémcsőben 25 cm³ 0,100 M CuSO₄-oldathoz cinkforgácsot adnak. Írd fel az ionegyenletet, nevezd meg az oxidáló- és redukálószert, számítsd ki a kivált réz tömegét (M(Cu) = 63,5 g/mol), és magyarázd meg, miért változik az oldat színe!",
      answer: "Ionegyenlet: Zn + Cu²⁺ → Zn²⁺ + Cu. A Zn oxidálódik (0 → +2), tehát redukálószer; a Cu²⁺ redukálódik (+2 → 0), tehát oxidálószer. n(Cu²⁺) = c·V = 0,100 mol/dm³ · 0,025 dm³ = 0,00250 mol. A mólarány 1:1, ezért n(Cu) = 0,00250 mol, m(Cu) = 0,00250 · 63,5 = 0,159 g. Az oldat kék színe a Cu²⁺-ionoké; ahogy ezek eltűnnek és színtelen Zn²⁺-ionok keletkeznek, az oldat fokozatosan elszíntelenedik. A reakció exoterm, és a cink fogyásával párhuzamosan réz válik ki rajta.",
      keywords: ["Zn + Cu2+", "oxidaloszer", "0,159", "kék", "Zn2+"],
      explain: "Ez a feladat a 2., 4. és 5. leckét köti össze: ionegyenlet, redoxi és számítás együtt."
    },
    {
      id: "kv-p12", type: "text",
      q: "A N₂ + 3 H₂ ⇌ 2 NH₃ reakcióban (ΔrH = −92 kJ/mol) négy beavatkozást vizsgálunk: (a) N₂ hozzáadása, (b) nyomás növelése, (c) hőmérséklet emelése, (d) vas katalizátor hozzáadása. Mi történik az ammónia egyensúlyi mennyiségével?",
      answer: "(a) N₂ hozzáadásakor a rendszer a felesleget próbálja elhasználni: az egyensúly jobbra, az NH₃ felé tolódik. (b) Nyomásnöveléskor a kevesebb gázmólszámú oldal felé tolódik: balon 4 mol, jobbon 2 mol gáz van, tehát jobbra tolódik. (c) A hőmérséklet emelése a hőfelvevő (endoterm) irányt segíti; mivel az odairány exoterm, az egyensúly balra tolódik, kevesebb NH₃ lesz — ezért kell iparilag kompromisszumos hőmérsékletet használni. (d) A katalizátor nem tolja el az egyensúlyt, csak gyorsabban éri el ugyanazt az összetételt. Az egyensúlyi állandó értéke (c) kivételével nem változik, mert Kc csak a hőmérséklettől függ.",
      keywords: ["jobbra", "balra", "4 mol", "2 mol", "katalizátor", "hőmérséklet"],
      explain: "A Le Chatelier-elv minden beavatkozásnál azt kérdezi: mit próbál a rendszer ellensúlyozni?"
    }
  ],
  pretest: [
    {
      id: "kv-pre1", type: "mcq",
      q: "Mi történik redoxireakcióban az oxidálószerrel?",
      options: ["oxidálódik", "redukálódik", "nem változik", "elektronokat ad le"], correct: 1,
      explain: "Az oxidálószer elektronokat vesz fel, tehát maga redukálódik."
    },
    {
      id: "kv-pre2", type: "mcq",
      q: "Melyik egyenlet az ionegyenlete a HCl + NaOH → NaCl + H₂O reakciónak?",
      options: ["H⁺ + Cl⁻ → HCl", "Na⁺ + OH⁻ → NaOH", "H⁺ + OH⁻ → H₂O", "HCl + NaOH → NaCl + H₂O"], correct: 2,
      explain: "A Na⁺ és Cl⁻ nézőionok; a tényleges reakció: H⁺ + OH⁻ → H₂O."
    },
    {
      id: "kv-pre3", type: "mcq",
      q: "Mit változtat a katalizátor?",
      options: ["a reakcióhőt", "az aktiválási energiát", "az egyensúlyi hozamot", "a termékek energiáját"], correct: 1,
      explain: "A katalizátor az aktiválási energiát csökkenti; a reakcióhő és az egyensúly változatlan."
    },
    {
      id: "kv-pre4", type: "mcq",
      q: "Melyik reakció exoterm?",
      options: ["jég olvadása", "víz párolgása", "metán égése", "ammónia előállítása hő felvételével"], correct: 2,
      explain: "Az égés hőt szabadít fel: ΔrH < 0. Az olvadás és a párolgás endoterm."
    },
    {
      id: "kv-pre5", type: "numeric",
      q: "Mi a vas oxidációs száma a Fe₂O₃-ban?",
      answer: 3, unit: "egység", tolerance: 0,
      steps: ["Adatok: Fe₂O₃, az oxigén oxidációs száma −2.", "Összefüggés: semleges vegyületben az oxidációs számok összege 0.", "Behelyettesítés: 2x + 3·(−2) = 0.", "Mértékegység-ellenőrzés: oxidációs szám előjeles egész szám.", "Kerekítés: 2x = 6, tehát x = +3."]
    }
  ],
  recall: [
    { id: "kv-r1", lessonId: "kemiai-valtozasok-l1", q: "Mi az aktiválási energia?", a: "A kiindulási energia és az átmeneti állapot energiája közötti különbség.", accept: ["Ea", "a domb magassága"] },
    { id: "kv-r2", lessonId: "kemiai-valtozasok-l2", q: "Mi az ionegyenlete a csapadékképzésnek Ag⁺ és Cl⁻ között?", a: "Ag⁺ + Cl⁻ → AgCl↓.", accept: ["Ag+ + Cl- = AgCl", "AgCl csapadék"] },
    { id: "kv-r3", lessonId: "kemiai-valtozasok-l3", q: "Melyik típus a Na₂CO₃ + 2 HCl reakció?", a: "Gázfejlődési reakció (és cserebomlás): CO₃²⁻ + 2 H⁺ → CO₂↑ + H₂O.", accept: ["gázfejlődés", "sav + karbonát"] },
    { id: "kv-r4", lessonId: "kemiai-valtozasok-l4", q: "Mi a mangán oxidációs száma a MnO₄⁻-ben?", a: "+7.", accept: ["7", "hétszeres pozitív"] },
    { id: "kv-r5", lessonId: "kemiai-valtozasok-l4", q: "Ki a redukálószer a Zn + Cu²⁺ reakcióban?", a: "A cink, mert elektront ad le és oxidálódik.", accept: ["Zn", "cink"] },
    { id: "kv-r6", lessonId: "kemiai-valtozasok-l5", q: "Mit mond ki a Hess-tétel?", a: "A reakcióhő útvonaltól független, csak a kezdeti és végeredmény állapottól függ.", accept: ["energiamegmaradás", "független az útvonaltól"] },
    { id: "kv-r7", lessonId: "kemiai-valtozasok-l5", q: "Milyen hatása van a katalizátornak az egyensúlyra?", a: "Nincs: csak gyorsítja a reakciót, nem tolja el az egyensúlyt.", accept: ["nem változtat", "csak sebesség"] },
    { id: "kv-r8", lessonId: "kemiai-valtozasok-l6", q: "Melyik irányba tolódik az egyensúly hőmérsékletnöveléskor, ha az odairány exoterm?", a: "A visszairányba (endoterm irányba), tehát kevesebb termék keletkezik.", accept: ["balra", "endoterm irányba"] }
  ]
};
