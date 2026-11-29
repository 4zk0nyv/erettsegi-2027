/* Források: helyi forrás (2.0: nem mellékelt) (4.7 Kémhatás, 3721–3750. sor);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt). */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["ph"] = {
  intro: "<p>A kémhatás mindennapi élmény: a citrom savanyú, a szappan lúgos, a vér enyhén lúgos. Emelt szinten ezt nem elég érezni – számszerűsíteni kell. A pH a hidrogénion-koncentráció logaritmikus mértéke, amely a vízionszorzatból, a sav disszociációs állandójából és a közömbösítés sztöchiometriájából számolható. A titrálási görbe és a puffer ezeket az összefüggéseket teszi láthatóvá.</p>",
  meta: {
    level: "emelt",
    estimatedMinutes: 160,
    objectives: [
      "Megkülönböztetni az Arrhenius- és a Brønsted–Lowry-féle sav–bázis értelmezést, és megnevezni a konjugált párokat.",
      "Használni a vízionszorzatot (Kw = 1,0·10⁻¹⁴ 25 °C-on), valamint a pH és pOH kapcsolatát erős savak és bázisok esetén.",
      "Kiszámítani gyenge sav/bázis pH-ját a Ka, Kb és a disszociációfok (α) felhasználásával.",
      "Előre jelezni a sók oldatának kémhatását hidrolízissel.",
      "Alkalmazni a Henderson–Hasselbalch-egyenletet puferekre, és értelmezni a pufferkapacitást.",
      "Értelmezni a titrálási görbét, kiválasztani a megfelelő indikátort, és elvégezni az ekvivalenciapont számítását."
    ],
    prerequisites: [
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A pH-számítások kiindulása a koncentráció és az anyagmennyiség: n = c·V." },
      { id: "oldatok", title: "Oldatok, koncentráció", why: "A c = n/V és a hígítási összefüggések minden sav–bázis feladat alapjai." },
      { id: "kemiai-valtozasok", title: "Kémiai átalakulások", why: "A közömbösítési reakció sztöchiometriája a titrálás számításának alapja." },
      { id: "egyensuly", title: "Kémiai egyensúly", why: "A gyenge savak disszociációja és a hidrolízis is kémiai egyensúly, az egyensúlyi állandó ugyanazzal a logikával kezelendő." }
    ],
    overview: [
      "Arrhenius szerint a sav H⁺-ot, a bázis OH⁻-ot ad le vizes oldatban; Brønsted–Lowry szerint a sav protont ad, a bázis protont fogad.",
      "25 °C-on Kw = [H⁺]·[OH⁻] = 1,0·10⁻¹⁴; pH = −lg[H⁺], pOH = −lg[OH⁻], pH + pOH = 14,0.",
      "Erős savnál [H⁺] = c(sav)·(ionok száma), erős bázisnál [OH⁻] = c(bázis)·(OH⁻-ionok száma).",
      "Gyenge savra Ka = [H⁺][A⁻]/[HA] és [H⁺] ≈ √(Ka·c); a disszociációfok α = c(disszociált)/c(bemérési).",
      "A sók kémhatását a hidrolízis határozza meg: erős sav gyenge bázissal → savas, gyenge sav erős bázissal → lúgos só.",
      "A puffer ellenáll a pH-változásnak: pH = pKa + lg([A⁻]/[HA])."
    ],
    route: [
      "1. Sav–bázis elméletek és konjugált párok (ph-l1).",
      "2. Vízionszorzat, pH, pOH, erős savak és bázisok (ph-l2).",
      "3. Gyenge savak, Ka, disszociációfok (ph-l3).",
      "4. Hidrolízis és a sók kémhatása (ph-l4).",
      "5. Pufferek – Henderson–Hasselbalch (ph-l5).",
      "6. Indikátorok és titrálási görbe (ph-l6)."
    ],
    sources: [
      { label: "Hivatalos követelmény – 4.7 Kémhatás", path: "helyi forrás (2.0: nem mellékelt)", covers: "pH, vízionszorzat, Ks, Kb, disszociációfok, titrálás, közömbösítés, oldatok keverése." },
      { label: "pH számítás – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kidolgozott pH-, Ka- és puffer-számítások." },
      { label: "pH számítási feladatok – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vizsgaszerű kémhatási feladatok." },
      { label: "Titrimetria – SE, Beni Szabolcs", path: "helyi forrás (2.0: nem mellékelt)", covers: "Titrálási számítások, ekvivalenciapont." },
      { label: "Titrimetria – SE, Pélla Tamás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Titrálási görbék és indikátorválasztás." }
    ]
  },
  sections: [
    {
      id: "ph-l1",
      title: "Sav–bázis elméletek: Arrhenius és Brønsted–Lowry",
      minutes: 20,
      objectives: [
        "Összehasonlítani az Arrhenius- és a Brønsted–Lowry-féle megközelítést.",
        "Megnevezni a konjugált sav–bázis párokat egy adott reakcióban.",
        "Felismerni az amfoter anyagokat, például a vizet."
      ],
      prerequisites: ["Kémiai átalakulások – reakciótípusok", "Oldatok – elektrolitok"],
      html: `
        <p>A kémhatás leírására két elméletet használunk. Az <b>Arrhenius-féle</b> (vizes oldatra szorítkozó) értelmezés szerint a <b>sav</b> olyan anyag, amely vizes oldatban H⁺-ionokat (hidroniumionokat, H₃O⁺) képez, a <b>bázis</b> pedig OH⁻-ionokat. Példa: HCl → H⁺ + Cl⁻, NaOH → Na⁺ + OH⁻.</p>
        <p>A <b>Brønsted–Lowry-féle</b> (általánosabb) értelmezés szerint a <b>sav protondónor</b>, a <b>bázis protonakceptor</b>. A sav egy proton leadásával a <b>konjugált bázisává</b>, a bázis egy proton felvételével a <b>konjugált savává</b> alakul.</p>
        <div class="formula-block">HA + H₂O ⇌ H₃O⁺ + A⁻<br>sav₁ + bázis₂ ⇌ sav₂ + bázis₁</div>
        <div class="step-list">
          <div>1. Az ecetsav vizes oldatban: CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺. Itt a CH₃COOH a sav, a H₂O a bázis; a CH₃COO⁻ a konjugált bázis, a H₃O⁺ a konjugált sav.</div>
          <div>2. Az ammónia vizes oldatban: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. Itt az NH₃ a bázis, a víz a sav; NH₄⁺ a konjugált sav, OH⁻ a konjugált bázis.</div>
          <div>3. A víz <b>amfoter</b>: képes proton leadására és felvételére is. Önionizációja: 2H₂O ⇌ H₃O⁺ + OH⁻.</div>
          <div>4. Erős sav/bázis: gyakorlatilag teljesen disszociál (HCl, HNO₃, H₂SO₄ első lépése; NaOH, KOH, Ba(OH)₂). Gyenge sav/bázis: csak részben (CH₃COOH, HF, H₂CO₃, NH₃).</div>
          <div>5. A két elmélet egymás kiegészítése: minden Arrhenius-sav Brønsted-sav is, de Brønsted-sav lehet nem vizes oldatban és olyan anyag is, amely nem tartalmaz OH⁻-ot (pl. NH₃).</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a konjugált párokat úgy keresik, hogy „egy elemben különbözzenek”. A konjugált pár <b>pontosan egy H⁺-ban</b> különbözik: NH₄⁺/NH₃ igen, de NH₃/NH₂OH nem.</div>
        <div class="callout"><b>Kapcsolódás:</b> a sav–bázis reakciók és a közömbösítés a <a href="#/tananyag/kemiai-valtozasok">Kémiai átalakulások</a> témakörébe, az anyagmennyiség-számítások az <a href="#/tananyag/anyagmennyiseg">Anyagmennyiség</a> leckébe vezetnek vissza.</div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény emelt szintjén a Ks és Kb (sav-, illetve bázisállandó) szerepel; ezek a Brønsted-elmélet egyensúlyi állandói. A velük való számolást a ph-l3 és ph-l4 leckékben tárgyaljuk.</p>
      `,
      commonMistakes: [
        { mistake: "A H⁺-iont szabadon lebegő protonnak képzelik a vizes oldatban.", why: "A proton vízzel azonnal H₃O⁺ (hidronium) iont képez; a [H⁺] jelölés erre a rövidítés." },
        { mistake: "Az NH₃-t Arrhenius-bázisnak tartják, mert OH⁻-ot tartalmaz.", why: "Az NH₃ nem tartalmaz OH-csoportot; bázisos voltát a vízzel való reakcióban (NH₃ + H₂O ⇌ NH₄⁺ + OH⁻) fejti ki – Brønsted szerint protonakceptor." },
        { mistake: "A konjugált párokba több proton különbséget írnak.", why: "A konjugált sav és bázis pontosan egy H⁺-ban tér el egymástól." }
      ],
      summary: [
        "Arrhenius: sav H⁺-ot, bázis OH⁻-ot ad vizes oldatban.",
        "Brønsted–Lowry: sav a protondónor, bázis a protonakceptor.",
        "A konjugált pár egy H⁺-ban különbözik.",
        "A víz amfoter: 2H₂O ⇌ H₃O⁺ + OH⁻.",
        "Az erős elektrolit teljesen, a gyenge részben disszociál."
      ],
      selfCheck: [
        "Mi a különbség a két sav–bázis elmélet között?",
        "Melyik a konjugált bázisa a H₂CO₃-nak?",
        "Miért amfoter a víz?",
        "Melyik erősebb sav: a HCl vagy az ecetsav? Miért?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.7 Kémhatás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Savak és bázisok: Arrhenius, Brønsted–Lowry." },
        { label: "pH számítás – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Sav–bázis fogalmak és disszociáció." }
      ]
    },
    {
      id: "ph-l2",
      title: "Vízionszorzat, pH, pOH – erős savak és bázisok",
      minutes: 30,
      objectives: [
        "Értelmezni a vízionszorzatot és a semleges pontot 25 °C-on.",
        "Kiszámítani a pH-t és a pOH-t erős savak/bázisok oldatára.",
        "Kiszámítani a pH-t erős sav- és lúgoldatok keverésekor."
      ],
      prerequisites: ["ph-l1 – sav–bázis elméletek", "Oldatok – molkoncentráció és keverés"],
      html: `
        <p>A víz gyengén disszociál: 2H₂O ⇌ H₃O⁺ + OH⁻. Az egyensúlyi állandót <b>vízionszorzatnak</b> nevezzük:</p>
        <div class="formula-block">K<sub>w</sub> = [H⁺]·[OH⁻] = 1,0·10⁻¹⁴ (25 °C-on)<br>pH = −lg[H⁺] &nbsp;&nbsp; pOH = −lg[OH⁻] &nbsp;&nbsp; pH + pOH = 14,0</div>
        <div class="step-list">
          <div>1. A pH a [H⁺] <b>negatív tizedes logaritmusa</b>. Eggyel kisebb pH = tízszer nagyobb [H⁺]. A pH jellemzően 0–14 közé esik, de erős oldatoknál kívül is lehet.</div>
          <div>2. Semleges oldatban [H⁺] = [OH⁻] = 1,0·10⁻⁷ mol/dm³, tehát pH = 7,00 (25 °C-on). Savas: pH &lt; 7; lúgos: pH &gt; 7.</div>
          <div>3. <b>Erős, egyértékű sav</b> teljesen disszociál: [H⁺] = c(sav). Erős kétértékű bázisnál [OH⁻] = 2·c(bázis), pl. 0,00500 M Ba(OH)₂ → [OH⁻] = 0,0100 M.</div>
          <div>4. Hígításnál és keverésnél az anyagmennyiségek összeadódnak: c<sub>kevert</sub> = (c₁V₁ + c₂V₂)/(V₁ + V₂). Ha sav és lúg keveredik, először a <b>közömbösítendő részt</b> kell kivonni a sztöchiometria alapján, és a felesleggel számolni.</div>
          <div>5. A közömbösítés nettó egyenlete: H⁺ + OH⁻ → H₂O, tehát 1 mol H⁺ pontosan 1 mol OH⁻-tal reagál.</div>
        </div>
        <h4>Kidolgozott példa 1 – erős sav pH-ja</h4>
        <div class="step-list">
          <div><b>Adatok:</b> c(HCl) = 0,00500 mol/dm³; HCl erős, egyértékű sav.</div>
          <div><b>Összefüggés:</b> [H⁺] = c(HCl); pH = −lg[H⁺].</div>
          <div><b>Átrendezés:</b> nincs átrendezés, közvetlenül számolunk.</div>
          <div><b>Behelyettesítés:</b> [H⁺] = 5,00·10⁻³ mol/dm³; pH = −lg(5,00·10⁻³) = −(lg 5,00 − 3) = −(0,699 − 3) = 2,301.</div>
          <div><b>Mértékegység-ellenőrzés:</b> a logaritmus argumentuma mol/dm³-ben értelmezett koncentráció; a pH dimenzionálatlan. ✔</div>
          <div><b>Kerekítés:</b> pH = 2,30.</div>
          <div><b>Értelmezés:</b> a oldat savas; a [H⁺] 10²·³ ≈ 200-szöröse a semleges oldaténak.</div>
        </div>
        <h4>Kidolgozott példa 2 – közömbösítés felesleggel</h4>
        <div class="step-list">
          <div><b>Adatok:</b> 100 cm³ 0,100 M HCl + 100 cm³ 0,0500 M NaOH.</div>
          <div><b>Összefüggések:</b> n(H⁺) = c·V; n(OH⁻) = c·V; felesleg / V<sub>összes</sub> = [H⁺]<sub>végső</sub>.</div>
          <div><b>Átrendezés:</b> V<sub>összes</sub> = 0,100 + 0,100 = 0,200 dm³; n(H⁺)<sub>felesleg</sub> = n(H⁺) − n(OH⁻).</div>
          <div><b>Behelyettesítés:</b> n(H⁺) = 0,100·0,100 = 0,0100 mol; n(OH⁻) = 0,0500·0,100 = 0,00500 mol; felesleg = 0,00500 mol; [H⁺] = 0,00500/0,200 = 0,0250 mol/dm³; pH = −lg 0,0250 = 1,602.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol/dm³ → dimenzionálatlan pH. ✔</div>
          <div><b>Kerekítés:</b> pH = 1,60.</div>
          <div><b>Értelmezés:</b> a sav van feleslegben, ezért a végső oldat savas; az erős sav és bázis reakciója után a pH-t a fennmaradó H⁺ határozza meg.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a térfogatot cm³-ben hagyják a c·V szorzatban. A molkoncentráció mol/dm³-ben van, ezért 100 cm³ = 0,100 dm³. Ugyancsak hiba a két oldat térfogatát nem összeadni a végső koncentrációnál.</div>
        <p><span class="badge badge-brand">EMELT</span> A Kw hőmérsékletfüggő: a víz ionizációja endoterm, ezért magasabb hőmérsékleten a Kw nagyobb, és a semleges pont pH-ja 7 alá csökken (pl. 100 °C körül kb. 6,1). A projektben rendelkezésre álló forrás nem egyértelműsíti a konkrét értéket; a hivatalos követelmény 25 °C-on értelmezendő Kw = 1,0·10⁻¹⁴-et használja. Emelt szinten a hivatalos követelmény az „egész számú pH” és az erős savak/bázisok [H⁺], illetve [OH⁻] kapcsolatát kéri.</p>
        <div class="callout"><b>Kapcsolódás:</b> a hígítás és keverés szabályai az <a href="#/tananyag/oldatok">Oldatok</a> leckében találhatók; a közömbösítés sztöchiometriája a <a href="#/tananyag/egyenletekkel">Számítások egyenletekkel</a> témakörhöz kapcsolódik.</div>
      `,
      commonMistakes: [
        { mistake: "A pH-t lineáris skálának tekintik (pH 4 kétszer olyan savas, mint pH 2).", why: "A pH logaritmikus: pH 2-ben a [H⁺] százszörös pH 4-hez képest." },
        { mistake: "Erős kétértékű bázisnál [OH⁻] = c(bázis).", why: "Ba(OH)₂ két OH⁻-ot ad: [OH⁻] = 2·c(Ba(OH)₂)." },
        { mistake: "Sav és lúg keverésekor a kisebb koncentrációjú oldat pH-jából indulnak ki.", why: "Először anyagmennyiségekkel kell számolni, a felesleget kell meghatározni, és a végső térfogatra vonatkoztatni." }
      ],
      summary: [
        "Kw = [H⁺]·[OH⁻] = 1,0·10⁻¹⁴ 25 °C-on.",
        "pH = −lg[H⁺]; pOH = −lg[OH⁻]; pH + pOH = 14,0.",
        "Semleges oldat 25 °C-on: [H⁺] = 1,0·10⁻⁷ M, pH = 7,00.",
        "Erős sav: [H⁺] = c·(H⁺-ionok száma); erős bázis: [OH⁻] hasonlóan.",
        "Keveréskor a felesleget a teljes térfogatra kell vonatkoztatni."
      ],
      selfCheck: [
        "Miért 7 a semleges oldat pH-ja 25 °C-on?",
        "Mekkora a pOH, ha a pH = 3,25?",
        "Mekkora [OH⁻]-ot ad 0,0100 M Ba(OH)₂?",
        "Mi a nettó egyenlete a közömbösítésnek?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.7 Kémhatás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vízionszorzat, pH, erős savak és bázisok, oldatok keverése." },
        { label: "pH számítás – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "pH- és keverési példák." }
      ]
    },
    {
      id: "ph-l3",
      title: "Gyenge savak, Ka és a disszociációfok",
      minutes: 28,
      objectives: [
        "Felírni a savállandó (Ka) és a bázisállandó (Kb) kifejezését.",
        "Kiszámítani gyenge sav/bázis pH-ját a közelítő képlettel.",
        "Kiszámítani és értelmezni a disszociációfokot (α)."
      ],
      prerequisites: ["ph-l2 – pH, erős savak", "Egyensuly – egyensúlyi állandó"],
      html: `
        <p>A gyenge savak vizes oldatban <b>részben</b> disszociálnak. A folyamat egyensúlyi állandója a <b>savállandó</b>, jele a hivatalos követelményben K<sub>s</sub> (nemzetközi jelöléssel K<sub>a</sub>):</p>
        <div class="formula-block">HA + H₂O ⇌ H₃O⁺ + A⁻<br>K<sub>a</sub> = [H⁺]·[A⁻]/[HA] &nbsp;&nbsp;&nbsp; K<sub>b</sub> = [HB⁺]·[OH⁻]/[B]<br>α = c(disszociált)/c(bemérési)</div>
        <div class="step-list">
          <div>1. Ha a disszociáció mértéke kicsi (α &lt; 5%), akkor [HA] ≈ c<sub>0</sub> − [H⁺] ≈ c<sub>0</sub>, és mivel [H⁺] = [A⁻] = x: <b>[H⁺] ≈ √(K<sub>a</sub>·c<sub>0</sub>)</b>.</div>
          <div>2. Ellenőrizd mindig a közelítést: α = x/c<sub>0</sub>. Ha α &gt; 5%, a pontosabb másodfokú egyenletet kell megoldani: x² + K<sub>a</sub>x − K<sub>a</sub>c<sub>0</sub> = 0.</div>
          <div>3. Gyenge bázisra analóg módon: [OH⁻] ≈ √(K<sub>b</sub>·c<sub>0</sub>), majd pOH-ból pH = 14 − pOH.</div>
          <div>4. A K<sub>a</sub> és K<sub>b</sub> kapcsolata konjugált párra: K<sub>a</sub>·K<sub>b</sub> = K<sub>w</sub>. Minél nagyobb a K<sub>a</sub>, annál erősebb a sav.</div>
          <div>5. A pK<sub>a</sub> = −lg K<sub>a</sub> érték hasznos: ecetsav K<sub>a</sub> = 1,8·10⁻⁵ → pK<sub>a</sub> = 4,76.</div>
        </div>
        <h4>Kidolgozott példa – ecetsav pH-ja</h4>
        <div class="step-list">
          <div><b>Adatok:</b> c(CH₃COOH) = 0,100 mol/dm³; K<sub>a</sub> = 1,8·10⁻⁵.</div>
          <div><b>Összefüggés:</b> [H⁺] ≈ √(K<sub>a</sub>·c₀), pH = −lg[H⁺].</div>
          <div><b>Átrendezés:</b> a közelítés feltétele α &lt; 5%; utána ellenőrizzük.</div>
          <div><b>Behelyettesítés:</b> [H⁺] ≈ √(1,8·10⁻⁵·0,100) = √(1,8·10⁻⁶) = 1,34·10⁻³ mol/dm³; pH = −lg(1,34·10⁻³) = 2,87.</div>
          <div><b>Mértékegység-ellenőrzés:</b> √(mol/dm³ · mol/dm³) = mol/dm³; a pH dimenzionálatlan. ✔</div>
          <div><b>Kerekítés:</b> pH = 2,87; α = 1,34·10⁻³/0,100 = 0,0134 = 1,34%.</div>
          <div><b>Értelmezés:</b> mivel α = 1,34% &lt; 5%, a közelítés jogos. Az ecetsav sokkal gyengébb sav, mint a HCl: 0,100 M HCl pH-ja 1,00, az ecetsavé 2,87.</div>
        </div>
        <h4>Kidolgozott példa – ammónia pH-ja</h4>
        <div class="step-list">
          <div><b>Adatok:</b> c(NH₃) = 0,100 mol/dm³; K<sub>b</sub>(NH₃) = 1,8·10⁻⁵.</div>
          <div><b>Összefüggés:</b> [OH⁻] ≈ √(K<sub>b</sub>·c₀); pOH = −lg[OH⁻]; pH = 14 − pOH.</div>
          <div><b>Átrendezés:</b> közvetlenül számolunk, majd pH-ra váltunk.</div>
          <div><b>Behelyettesítés:</b> [OH⁻] ≈ √(1,8·10⁻⁵·0,100) = 1,34·10⁻³; pOH = 2,87.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol/dm³ → dimenzionálatlan pOH, pH. ✔</div>
          <div><b>Kerekítés:</b> pH = 14,00 − 2,87 = 11,13.</div>
          <div><b>Értelmezés:</b> az ammóniaoldat lúgos, de gyenge bázis: a 0,100 M NaOH pH-ja 13,00, az ammóniáé 11,13.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a gyenge savat erősnek tekintik, és [H⁺] = c₀-t írnak. A gyenge savnál a disszociáció csak töredékes, ezért [H⁺] ≪ c₀; a K<sub>a</sub> nélkül a pH nem számolható.</div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény emelt szintjén a K<sub>s</sub>, K<sub>b</sub> és α mellett „a különböző pH-jú erős sav-, illetve lúgoldatok összekeverésével kapcsolatos egyszerű számítások” is szerepelnek – ezt a ph-l2 leckében gyakoroltuk.</p>
      `,
      commonMistakes: [
        { mistake: "A gyenge sav [H⁺]-ját egyenlőnek veszik a bemért koncentrációval.", why: "A gyenge sav csak részben disszociál; [H⁺] ≈ √(Ka·c₀)." },
        { mistake: "Nem ellenőrzik az 5%-os közelítési feltételt.", why: "Ha α > 5%, a [HA] ≈ c₀ közelítés hibás, és a másodfokú egyenletet kell megoldani." },
        { mistake: "A Kb-ből közvetlenül pH-t számolnak pOH helyett.", why: "Gyenge bázisnál [OH⁻] adódik, pOH = −lg[OH⁻], és csak utána pH = 14 − pOH." }
      ],
      summary: [
        "Ka = [H⁺][A⁻]/[HA]; Kb = [HB⁺][OH⁻]/[B]; Ka·Kb = Kw.",
        "Gyenge sav: [H⁺] ≈ √(Ka·c₀), ha α < 5%.",
        "Gyenge bázis: [OH⁻] ≈ √(Kb·c₀), pH = 14 − pOH.",
        "α = c(disszociált)/c(bemérési); a közelítés jogosságát ellenőrizzük.",
        "pKa = −lg Ka; kis pKa = erős sav."
      ],
      selfCheck: [
        "Mi a savállandó kifejezése a HA ⇌ H⁺ + A⁻ egyensúlyra?",
        "Miért kisebb 0,100 M ecetsav pH-ja, mint 1,00?",
        "Hogyan ellenőrizd, hogy használható-e a √(Ka·c) közelítés?",
        "Mi a kapcsolat Ka, Kb és Kw között?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.7 Kémhatás (emelt)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ks, Kb, disszociációfok, gyenge savak és bázisok pH-ja." },
        { label: "pH számítás – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gyenge savak számítási példái." }
      ]
    },
    {
      id: "ph-l4",
      title: "Hidrolízis és a sók kémhatása",
      minutes: 24,
      objectives: [
        "Magyarázni a sók oldatának savas vagy lúgos kémhatását hidrolízissel.",
        "Kiszámítani a hidrolizáló só oldatának pH-ját a Kb = Kw/Ka összefüggéssel.",
        "Osztályozni a sókat a belőlük keletkező sav és bázis erőssége szerint."
      ],
      prerequisites: ["ph-l3 – gyenge savak, Ka", "Egyensuly – egyensúlyi állandó"],
      html: `
        <p>A <b>hidrolízis</b> a sók ionjainak reakciója a vízzel, amelynek eredményeként a oldat pH-ja megváltozik. A víz saját ionizációja miatt minden oldat tartalmaz H⁺ és OH⁻ ionokat: ha egy sóion megköti az egyiket, a másik felhalmozódik.</p>
        <div class="formula-block">K<sub>b</sub>(A⁻) = K<sub>w</sub>/K<sub>a</sub>(HA) &nbsp;&nbsp; K<sub>a</sub>(HB⁺) = K<sub>w</sub>/K<sub>b</sub>(B)<br>[OH⁻] ≈ √(K<sub>b</sub>·c₀) &nbsp;&nbsp; [H⁺] ≈ √(K<sub>a</sub>·c₀)</div>
        <div class="step-list">
          <div>1. <b>Erős sav + erős bázis sója</b> (NaCl, KNO₃): semleges, pH ≈ 7. A Na⁺ és Cl⁻ nem hidrolizál.</div>
          <div>2. <b>Gyenge sav + erős bázis sója</b> (CH₃COONa, Na₂CO₃): az anion hidrolizál: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ → <b>lúgos</b> oldat.</div>
          <div>3. <b>Erős sav + gyenge bázis sója</b> (NH₄Cl): a kation hidrolizál: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ → <b>savas</b> oldat.</div>
          <div>4. <b>Gyenge sav + gyenge bázis sója</b> (CH₃COONH₄): mindkét ion hidrolizál; a kémhatás a Ka és Kb egymáshoz viszonyításától függ (ecetsav/ammónia esetén közel semleges, mert Ka ≈ Kb).</div>
          <div>5. A hidrolízis állandója a konjugált párra: K<sub>hidr</sub> = K<sub>w</sub>/K<sub>a</sub> (anionra) vagy K<sub>w</sub>/K<sub>b</sub> (kationra). Minél gyengébb a kiindulási sav/bázis, annál erősebben hidrolizál a sója.</div>
        </div>
        <h4>Kidolgozott példa – nátrium-acetát oldat pH-ja</h4>
        <div class="step-list">
          <div><b>Adatok:</b> c(CH₃COONa) = 0,100 mol/dm³; K<sub>a</sub>(CH₃COOH) = 1,8·10⁻⁵; K<sub>w</sub> = 1,0·10⁻¹⁴.</div>
          <div><b>Összefüggések:</b> K<sub>b</sub>(CH₃COO⁻) = K<sub>w</sub>/K<sub>a</sub>; [OH⁻] ≈ √(K<sub>b</sub>·c₀); pOH; pH = 14 − pOH.</div>
          <div><b>Átrendezés:</b> először a hidrolízis állandóját számoljuk, majd a [OH⁻]-t.</div>
          <div><b>Behelyettesítés:</b> K<sub>b</sub> = 1,0·10⁻¹⁴/1,8·10⁻⁵ = 5,6·10⁻¹⁰; [OH⁻] ≈ √(5,6·10⁻¹⁰·0,100) = √(5,6·10⁻¹¹) = 7,5·10⁻⁶ mol/dm³; pOH = 5,13.</div>
          <div><b>Mértékegység-ellenőrzés:</b> (mol/dm³)·(mol/dm³) gyöke = mol/dm³; pH dimenzionálatlan. ✔</div>
          <div><b>Kerekítés:</b> pH = 14,00 − 5,13 = 8,87.</div>
          <div><b>Értelmezés:</b> a nátrium-acetát oldata lúgos, mert az acetátion protonokat vesz fel a vízből, és OH⁻ marad vissza.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> azt hinni, hogy „a só mindig semleges”. Csak az erős sav és erős bázis sója semleges; a gyenge sav vagy gyenge bázis ionjai hidrolizálnak.</div>
        <p><span class="badge badge-brand">EMELT</span> A gyenge bázis erős savval alkotott sójára (NH₄Cl): K<sub>a</sub>(NH₄⁺) = K<sub>w</sub>/K<sub>b</sub>(NH₃) = 5,6·10⁻¹⁰; [H⁺] ≈ √(5,6·10⁻¹⁰·0,100) = 7,5·10⁻⁶ → pH = 5,13. Figyeld meg a szimmetriát: az acetát pH-ja 8,87, az ammóniumé 5,13 – a két érték összege 14,00.</p>
      `,
      commonMistakes: [
        { mistake: "Minden sót semlegesnek tartanak.", why: "A gyenge sav vagy gyenge bázis ionjai hidrolizálnak, ezért a oldat savas vagy lúgos lehet." },
        { mistake: "A hidrolízis állandóját Ka = Kw/Kb helyett tévesztik.", why: "Az anion bázisállandója Kb = Kw/Ka(sav); a kation savállandója Ka = Kw/Kb(bázis)." },
        { mistake: "A hidrolízist a só koncentrációjától függetlennek gondolják.", why: "[OH⁻] ≈ √(Kb·c₀), tehát a hígítás csökkenti a hidrolízis mértékét, bár a hidrolizált ionok aránya nő." }
      ],
      summary: [
        "A hidrolízis a sóionok és a víz reakciója, amely megváltoztatja a pH-t.",
        "Erős sav + erős bázis → semleges; gyenge sav + erős bázis → lúgos; erős sav + gyenge bázis → savas.",
        "Anionra Kb = Kw/Ka; kationra Ka = Kw/Kb.",
        "A hidrolizáló só pH-ja a √Kb·c₀, illetve √Ka·c₀ közelítéssel számolható.",
        "Minél gyengébb a megfelelő sav/bázis, annál erősebb a hidrolízis."
      ],
      selfCheck: [
        "Miért lúgos a CH₃COONa oldata?",
        "Milyen kémhatású az NH₄Cl oldata?",
        "Hogyan számoljuk a CH₃COO⁻ bázisállandóját?",
        "Melyik só semleges: NaCl, Na₂CO₃ vagy NH₄Cl?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.7 Kémhatás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hidrolízis, sók kémhatása, közömbösítési számítások." },
        { label: "pH számítás – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hidrolízis- és só-pH példák." }
      ]
    },
    {
      id: "ph-l5",
      title: "Pufferek – Henderson–Hasselbalch-egyenlet",
      minutes: 26,
      objectives: [
        "Definiálni a puffer fogalmát és összetételét.",
        "Alkalmazni a Henderson–Hasselbalch-egyenletet a pH kiszámítására.",
        "Értelmezni a pufferkapacitást és a hígítás hatását."
      ],
      prerequisites: ["ph-l3 – gyenge savak, Ka", "ph-l4 – hidrolízis", "Oldatok – keverés"],
      html: `
        <p>A <b>puffer</b> (pufferoldat) olyan oldat, amelynek pH-ja nagymértékben ellenáll kis mennyiségű erős sav vagy bázis hozzáadásának, valamint hígításnak. Összetétele: <b>gyenge sav + annak konjugált bázisa</b> (pl. CH₃COOH + CH₃COONa) vagy <b>gyenge bázis + annak konjugált savja</b> (NH₃ + NH₄Cl).</p>
        <div class="formula-block">pH = pK<sub>a</sub> + lg([A⁻]/[HA]) &nbsp;&nbsp; pK<sub>a</sub> = −lg K<sub>a</sub><br>pOH = pK<sub>b</sub> + lg([HB⁺]/[B])</div>
        <div class="step-list">
          <div>1. A gyenge sav „puffereli” a hozzáadott OH⁻-ot, a konjugált bázis pedig a hozzáadott H⁺-ot: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O; CH₃COO⁻ + H⁺ → CH₃COOH.</div>
          <div>2. Ha [HA] = [A⁻], akkor lg 1 = 0, így <b>pH = pK<sub>a</sub></b>. Ez a puffer optimális működési pontja.</div>
          <div>3. A puffer <b>hatékony tartománya</b> kb. pK<sub>a</sub> ± 1, azaz a [A⁻]/[HA] arány 0,1 és 10 között.</div>
          <div>4. A <b>pufferkapacitás</b> annál nagyobb, minél nagyobb a két komponens <i>abszolút</i> koncentrációja. Ugyanakkora arány mellett a hígítás nem változtatja meg a pH-t (a hányados változatlan), de csökkenti a kapacitást.</div>
          <div>5. Erős sav/bázis hozzáadásakor először <b>sztöchiometriailag</b> korrigáld a két komponens anyagmennyiségét, csak utána használd a Henderson–Hasselbalch-egyenletet.</div>
        </div>
        <h4>Kidolgozott példa – puffer pH-ja</h4>
        <div class="step-list">
          <div><b>Adatok:</b> [CH₃COOH] = 0,0500 mol/dm³; [CH₃COONa] = 0,150 mol/dm³; K<sub>a</sub> = 1,8·10⁻⁵.</div>
          <div><b>Összefüggés:</b> pH = pK<sub>a</sub> + lg([A⁻]/[HA]); pK<sub>a</sub> = −lg(1,8·10⁻⁵) = 4,74 ≈ 4,76 (a függvénytáblázatban 4,76 szerepelhet).</div>
          <div><b>Átrendezés:</b> az arányt behelyettesítjük: [A⁻]/[HA] = 0,150/0,0500 = 3,00.</div>
          <div><b>Behelyettesítés:</b> pH = 4,76 + lg 3,00 = 4,76 + 0,477.</div>
          <div><b>Mértékegység-ellenőrzés:</b> a hányados dimenzionálatlan (mol/dm³ / mol/dm³), a logaritmus értelmezhető; pH dimenzionálatlan. ✔</div>
          <div><b>Kerekítés:</b> pH = 5,24.</div>
          <div><b>Értelmezés:</b> a puffer pH-ja közel van a pK<sub>a</sub>-hoz, kissé lúgosabb, mert több a konjugált bázis. Ha a két koncentráció egyenlő lenne, a pH pontosan 4,76 volna.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a Henderson–Hasselbalch-egyenletbe a sav és a bázis <i>tömegét</i> vagy az anyagmennyiséget írják be koncentráció helyett. Ha mindkettő ugyanabban a térfogatban van, az anyagmennyiségek aránya ugyanakkora, mint a koncentrációké – de külön oldatok összeöntésekor a közös térfogatot kell használni.</div>
        <p><span class="badge badge-brand">EMELT</span> A vér szénhidrogén-karbonát puffere (H₂CO₃/HCO₃⁻, pK<sub>a</sub> ≈ 6,1) és a foszfátpuffer (H₂PO₄⁻/HPO₄²⁻, pK<sub>a</sub> ≈ 7,2) élettani jelentőségű. A CO₂ légzéssel történő eltávolítása az egyensúlyt a HCO₃⁻ felé tolja, ezért a hiperventiláció a vér pH-ját megemeli (respiratorikus alkalózis). A CO₂ oldódásának és parciális nyomásának értelmezése a <a href="#/tananyag/gazok">Gázok</a> leckében tanultakat használja.</p>
      `,
      commonMistakes: [
        { mistake: "A puffer pH-ját a gyenge sav önmagában vett pH-jának gondolják.", why: "A puffer pH-ját a konjugált pár aránya határozza meg: pH = pKa + lg([A⁻]/[HA])." },
        { mistake: "A hígítástól a puffer pH-jának megváltozását várják.", why: "A [A⁻]/[HA] arány hígításkor változatlan marad, ezért a pH is; csak a pufferkapacitás csökken." },
        { mistake: "Erős sav hozzáadásakor nem végzik el előbb a sztöchiometriai korrekciót.", why: "A hozzáadott H⁺ előbb a konjugált bázist fogyasztja el (A⁻ + H⁺ → HA), és csak a megváltozott arány kerül az egyenletbe." }
      ],
      summary: [
        "A puffer gyenge savból és konjugált bázisából (vagy gyenge bázisból és konjugált savjából) áll.",
        "pH = pKa + lg([A⁻]/[HA]); ha a két koncentráció egyenlő, pH = pKa.",
        "Hatékony tartomány: pKa ± 1.",
        "A hígítás nem változtatja meg a pH-t, csak a pufferkapacitást csökkenti.",
        "Erős sav/bázis hozzáadásakor először sztöchiometriát kell számolni."
      ],
      selfCheck: [
        "Mi kell egy pufferoldathoz?",
        "Mekkora a puffer pH-ja, ha [A⁻] = [HA]?",
        "Mi történik a puffer pH-jával hígításkor?",
        "Hogyan számoljuk a pH-t erős sav hozzáadása után?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.7 Kémhatás (emelt)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Pufferek, gyenge savak, összetett pH-számítások." },
        { label: "pH számítás – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Puffer-számítási példák." }
      ]
    },
    {
      id: "ph-l6",
      title: "Indikátorok, titrálási görbe és ekvivalenciapont",
      minutes: 28,
      objectives: [
        "Leírni a titrálás menetét és az ekvivalenciapont fogalmát.",
        "Értelmezni a titrálási görbét és a pH-ugrás tartományát.",
        "Kiválasztani a megfelelő indikátort a titrált rendszerhez."
      ],
      prerequisites: ["ph-l2 – erős savak és bázisok", "ph-l3 – gyenge savak", "Számítások egyenletekkel – titrálás"],
      html: `
        <p>A <b>titrálás</b> olyan módszer, amelyben ismert koncentrációjú oldatot (mérőoldatot) adagolunk a vizsgált oldathoz, amíg a reakció épp teljesen le nem zajlik. Az <b>ekvivalenciaponton</b> a hozzáadott és a jelen lévő anyag anyagmennyisége a reakcióegyenlet szerinti arányban van. A <b>végpontot</b> indikátor színváltozása jelzi – ez közelítőleg, de nem feltétlenül pontosan esik egybe az ekvivalenciaponttal.</p>
        <div class="formula-block">V<sub>eq</sub> = n(vizsgált anyag) / c(mérőoldat)<br>pH(erős–erős) = 7,00 &nbsp; pH(gyenge sav–erős bázis) &gt; 7 &nbsp; pH(erős sav–gyenge bázis) &lt; 7</div>
        <div class="step-list">
          <div>1. <b>Erős sav – erős bázis</b> titrálásánál az ekvivalenciapont pH = 7,00 (25 °C-on), mert a keletkező só nem hidrolizál. A pH-ugrás nagy: kb. pH 3,7 → 10,3 egy csepp körül.</div>
          <div>2. <b>Gyenge sav – erős bázis</b> titrálásánál az ekvivalenciapont pH &gt; 7, mert a keletkező anion hidrolizál (pl. CH₃COONa, pH ≈ 8,7).</div>
          <div>3. <b>Erős sav – gyenge bázis</b> titrálásánál az ekvivalenciapont pH &lt; 7, mert a keletkező kation hidrolizál (pl. NH₄Cl, pH ≈ 5,1).</div>
          <div>4. Az <b>indikátort</b> úgy választjuk, hogy átmeneti tartománya a pH-ugrásba essen. Fenolftalein: pH 8,2–10,0 (színtelen → rózsaszín); metilnarancs: pH 3,1–4,4 (vörös → sárga); lakmusz: kb. pH 5–8.</div>
          <div>5. Gyenge sav – erős bázis titrálásakor a <b>fenolftalein</b> megfelelő, a metilnarancs nem: az utóbbi túl korán változtatna színt. Erős sav – gyenge bázisnál a metilnarancs a jobb választás.</div>
        </div>
        <h4>Kidolgozott példa – titrálási görbe szakaszai</h4>
        <p>25,00 cm³ 0,100 M HCl-t titrálunk 0,100 M NaOH-oldattal.</p>
        <div class="step-list">
          <div><b>Adatok:</b> n(HCl) = 0,100·0,02500 = 0,002500 mol; c(NaOH) = 0,100 mol/dm³.</div>
          <div><b>Összefüggés:</b> az ekvivalenciaponton n(NaOH) = n(HCl), tehát V<sub>eq</sub> = n/c.</div>
          <div><b>Átrendezés:</b> V<sub>eq</sub> = 0,002500/0,100 = 0,02500 dm³ = 25,00 cm³.</div>
          <div><b>Behelyettesítés (24,90 cm³-nél):</b> n(OH⁻) = 0,100·0,02490 = 0,002490 mol; felesleg H⁺ = 0,000010 mol; V<sub>össz</sub> = 0,04990 dm³; [H⁺] = 2,0·10⁻⁴ → pH = 3,70.</div>
          <div><b>Behelyettesítés (25,10 cm³-nél):</b> felesleg OH⁻ = 0,000010 mol; V<sub>össz</sub> = 0,05010 dm³; [OH⁻] = 2,0·10⁻⁴ → pOH = 3,70 → pH = 10,30.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol/dm³ koncentrációkból dimenzionálatlan pH. ✔</div>
          <div><b>Kerekítés:</b> pH(24,90 cm³) ≈ 3,70; pH(25,00 cm³) = 7,00; pH(25,10 cm³) ≈ 10,30.</div>
          <div><b>Értelmezés:</b> 0,20 cm³ (kb. 4 csepp) hozzáadása alatt a pH több mint 6 egységet változik. Ezért kell az indikátort lassan, cseppenként hozzáadva figyelni, és a végpontot a tartós színváltozásnál venni.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> az indikátor színváltozását azonosítják az ekvivalenciaponttal. A végpont csak közelítése az ekvivalenciapontnak; a különbség (indikátorhiba) kis, de a pontos titrálásnál számít. Az indikátort magát is csak néhány cseppben adjuk hozzá, mert maga is gyenge sav/bázis.</div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény emelt szintjén „közömbösítési reakciók alapján történő sztöchiometriai számítások” és „sav–bázis titrálással kapcsolatos feladatok” szerepelnek. A titrálás tehát nem csak indikátorválasztás, hanem pontos anyagmennyiség-számítás is: a mérőoldat fogyásából a vizsgált anyag koncentrációja vagy tömege határozható meg.</p>
      `,
      commonMistakes: [
        { mistake: "Minden titrálásnál pH = 7-et vesznek az ekvivalenciapontnak.", why: "Csak erős sav–erős bázis esetén; gyenge savnál > 7, gyenge bázisnál < 7 a hidrolízis miatt." },
        { mistake: "Metilnarancsot használnak ecetsav NaOH-lal történő titrálásához.", why: "A metilnarancs átmeneti tartománya (3,1–4,4) a savoldat tartományában van, távol a lúgos ekvivalenciaponttól; fenolftalein kell." },
        { mistake: "A végpontot az első pillanatnyi színváltozásnál jegyzik meg.", why: "A színnek tartósnak kell lennie (kb. 30 másodperc); az átmeneti elszíneződés még nem jelenti az ekvivalenciapontot." }
      ],
      summary: [
        "A titrálás mérőoldatot használ a vizsgált anyag mennyiségének meghatározására.",
        "Ekvivalenciapont: a reakcióegyenlet szerinti anyagmennyiség-arány teljesül.",
        "Erős–erős: pH = 7; gyenge sav–erős bázis: pH > 7; erős sav–gyenge bázis: pH < 7.",
        "Az indikátor átmeneti tartománya a pH-ugrásba essen.",
        "Fenolftalein: 8,2–10,0; metilnarancs: 3,1–4,4."
      ],
      selfCheck: [
        "Mi a különbség az ekvivalenciapont és a végpont között?",
        "Miért lúgos az ecetsav titrálásának ekvivalenciapontja?",
        "Melyik indikátor megfelelő az NH₃ HCl-lel való titrálásához?",
        "Hogyan számoljuk a mérőoldat szükséges térfogatát?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.7 Kémhatás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Titrálási görbe, ekvivalenciapont, közömbösítési számítások." },
        { label: "Titrimetria – SE, Beni Szabolcs", path: "helyi forrás (2.0: nem mellékelt)", covers: "Titrálási számítások." },
        { label: "Titrimetria – SE, Pélla Tamás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Indikátorválasztás és görbeértelmezés." }
      ]
    }
  ],
  examTips: [
    "A pH logaritmikus: egy egység változás = tízszeres [H⁺]-változás. A számológépen a lg gombot használd.",
    "25 °C-on pH + pOH = 14,0; más hőmérsékleten a Kw változik, de a vizsga 25 °C-ot feltételez.",
    "Erős bázisnál mindig szorozz az OH⁻-ionok számával: Ba(OH)₂ → 2 OH⁻.",
    "Gyenge savnál [H⁺] ≈ √(Ka·c), de mindig ellenőrizd az α < 5%-os feltételt.",
    "Sók kémhatásánál nézd meg, melyik ion származik gyenge savból vagy gyenge bázisból – az hidrolizál.",
    "A hidrolízis állandója: Kb = Kw/Ka vagy Ka = Kw/Kb; a konjugált páron ezek összekapcsolódnak.",
    "Puffernél először sztöchiometriailag korrigáld a komponenseket, csak utána használd a Henderson–Hasselbalch-egyenletet.",
    "Titrálásnál az ekvivalenciapont pH-ja nem mindig 7: hidrolízis esetén a só ionjai döntenek."
  ],
  keyTerms: [
    { term: "Arrhenius-féle sav", def: "Vizes oldatban H⁺ (H₃O⁺) ionokat képező anyag." },
    { term: "Brønsted–Lowry-féle sav", def: "Protondónor anyag; a bázis protonakceptor." },
    { term: "konjugált pár", def: "Egy H⁺-ban különböző sav–bázis pár, pl. NH₄⁺/NH₃." },
    { term: "vízionszorzat (Kw)", def: "[H⁺]·[OH⁻] = 1,0·10⁻¹⁴ 25 °C-on." },
    { term: "pH", def: "A hidrogénion-koncentráció negatív tizedes logaritmusa: pH = −lg[H⁺]." },
    { term: "pOH", def: "A hidroxidion-koncentráció negatív logaritmusa; pH + pOH = 14,0." },
    { term: "savállandó (Ka, Ks)", def: "A gyenge sav disszociációjának egyensúlyi állandója: [H⁺][A⁻]/[HA]." },
    { term: "bázisállandó (Kb)", def: "A gyenge bázis vízzel való reakciójának egyensúlyi állandója." },
    { term: "disszociációfok (α)", def: "A disszociált és a bemért koncentráció aránya: α = c(disszociált)/c(bemérési)." },
    { term: "hidrolízis", def: "Sóionok reakciója a vízzel, amely megváltoztatja az oldat pH-ját." },
    { term: "puffer", def: "Gyenge sav és konjugált bázisa (vagy fordítva) keveréke, amely ellenáll a pH-változásnak." },
    { term: "Henderson–Hasselbalch-egyenlet", def: "pH = pKa + lg([A⁻]/[HA]) pufferoldatra." },
    { term: "indikátor", def: "Gyenge sav vagy bázis, amely adott pH-tartományban színt változtat." },
    { term: "ekvivalenciapont", def: "A titrálás azon pontja, ahol a hozzáadott mérőoldat és a vizsgált anyag sztöchiometriai arányban van." },
    { term: "titrálási görbe", def: "A pH és a hozzáadott mérőoldat térfogatának összefüggését ábrázoló görbe." }
  ],
  flashcards: [
    { id: "ph-01", q: "Mit mond ki az Arrhenius-elmélet?", a: "A sav H⁺-ot, a bázis OH⁻-ot ad le vizes oldatban." },
    { id: "ph-02", q: "Mi a Brønsted–Lowry-féle sav és bázis?", a: "A sav protondónor, a bázis protonakceptor." },
    { id: "ph-03", q: "Melyik konjugált bázisa az NH₄⁺-nak?", a: "Az NH₃ (egy H⁺-ban különböznek)." },
    { id: "ph-04", q: "Mekkora a vízionszorzat 25 °C-on?", a: "Kw = [H⁺]·[OH⁻] = 1,0·10⁻¹⁴." },
    { id: "ph-05", q: "Mi a pH és pOH kapcsolata 25 °C-on?", a: "pH + pOH = 14,0." },
    { id: "ph-06", q: "Mekkora a pH-ja a 0,0100 M HCl-nak?", a: "2,00, mert [H⁺] = 0,0100 = 10⁻²." },
    { id: "ph-07", q: "Mekkora [OH⁻]-ot ad 0,0100 M Ba(OH)₂?", a: "0,0200 mol/dm³, mert két OH⁻-ot ad le." },
    { id: "ph-08", q: "Hogyan számoljuk a gyenge sav [H⁺]-ját?", a: "[H⁺] ≈ √(Ka·c₀), ha a disszociációfok kisebb 5%-nál." },
    { id: "ph-09", q: "Mi a disszociációfok képlete?", a: "α = c(disszociált)/c(bemérési)." },
    { id: "ph-10", q: "Mi a kapcsolat Ka, Kb és Kw között?", a: "Ka·Kb = Kw egy konjugált párra." },
    { id: "ph-11", q: "Milyen kémhatású a CH₃COONa oldata?", a: "Lúgos, mert az acetátion hidrolizál: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻." },
    { id: "ph-12", q: "Milyen kémhatású az NH₄Cl oldata?", a: "Savas, mert az NH₄⁺ hidrolizál: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺." },
    { id: "ph-13", q: "Mi a Henderson–Hasselbalch-egyenlet?", a: "pH = pKa + lg([A⁻]/[HA])." },
    { id: "ph-14", q: "Mi történik a puffer pH-jával hígításkor?", a: "Nem változik, mert az [A⁻]/[HA] arány változatlan; csak a pufferkapacitás csökken." },
    { id: "ph-15", q: "Mekkora az indikátorok átmeneti tartománya?", a: "Fenolftalein: 8,2–10,0; metilnarancs: 3,1–4,4." },
    { id: "ph-16", q: "Mekkora az ekvivalenciapont pH-ja gyenge sav és erős bázis titrálásakor?", a: "Nagyobb, mint 7, mert a keletkező anion hidrolizál." }
  ],
  experiments: [
    {
      id: "ph-exp1",
      title: "Háztartási anyagok kémhatása vöröskáposzta-indikátorral",
      goal: "Savas és lúgos oldatok megkülönböztetése természetes indikátorral; a pH-skála szemléltetése.",
      tools: "Vöröskáposzta, desztillált víz, szűrő, 4–5 főzőpohár, háztartási ecet, citromlé, szódabikarbóna-oldat, szappanos víz, konyhasóoldat, kanál.",
      steps: [
        "A vöröskáposztát apróra vágjuk, langyos vízzel ázzatjuk, majd leszűrjük a lilás kivonatot.",
        "A kivonatot szétosztjuk néhány pohárba, és mindegyikbe egy-egy háztartási oldatot adunk.",
        "Megfigyeljük a színek változását: savra vöröses, lúgra zöldes-kékes, semlegesre lila marad.",
        "A megfigyelt színeket a pH-skálán rendezzük sorrendbe."
      ],
      observation: "Az ecet és a citromlé vörösre, a szappan és a szódabikarbóna zöld-kékre, a konyhasóoldat lila színűre változtatja az indikátort.",
      explanation: "A vöröskáposzta antociánjai gyenge savak/bázisok, amelyek szerkezetüket és színüket a pH-tól függően változtatják – ezért használhatók indikátorként.",
      equation: "HIn ⇌ H⁺ + In⁻ (az indikátor két színes formája)",
      variables: "Független: a hozzáadott háztartási anyag; függő: az indikátor színe; kontrollált: a kivonat mennyisége és a hőmérséklet.",
      control: "Egy pohárba csak desztillált víz kerül a kiindulási lila szín referenciájaként.",
      level: "otthon",
      reqLink: "4.7 Kémhatás – indikátorok, savak és bázisok",
      safety: "A háztartási anyagokat ne keverjük egymással, és ne fogyasszuk a kísérleti oldatokat. A szappanos vizet ne engedjük a szembe.",
      video: { search: "vöröskáposzta indikátor kísérlet pH háztartási anyagok" }
    },
    {
      id: "ph-exp2",
      title: "Ecetsav titrálása NaOH-oldattal",
      goal: "Az ekvivalenciapont meghatározása és a titrálási görbe felvétele gyenge sav–erős bázis rendszerben.",
      tools: "Büretta, pipetta, Erlenmeyer-lombik, pH-mérő vagy univerzális indikátor/fenolftalein, 0,100 M CH₃COOH, 0,100 M NaOH, védőszemüveg.",
      steps: [
        "Pipettázzunk 25,00 cm³ 0,100 M ecetsavat az Erlenmeyer-lombikba, és adjunk hozzá 2–3 csepp fenolftaleint.",
        "A bürettát töltsük fel 0,100 M NaOH-oldattal, jegyezzük a kezdeti leolvasást.",
        "Adjuk a lúgot cseppenként, folyamatosan keverve, és minden 2–5 cm³ után jegyezzük a pH-t.",
        "A szín tartós rózsaszínné válásánál (vagy pH-mérővel az ugrás közepén) jegyezzük a végpontot.",
        "Ábrázoljuk a pH-t a hozzáadott NaOH térfogatának függvényében, és határozzuk meg az ekvivalenciapontot."
      ],
      observation: "A pH lassan nő, majd 25 cm³ körül hirtelen ugrik; fenolftaleinnel a színtelen oldat tartósan rózsaszín lesz. Az ekvivalenciapont pH-ja kb. 8,7.",
      explanation: "CH₃COOH + NaOH → CH₃COONa + H₂O. Az ekvivalenciapontban keletkező nátrium-acetát hidrolizál, ezért a oldat lúgos (pH > 7); a fenolftalein átmeneti tartománya (8,2–10,0) ebbe esik.",
      equation: "CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O; CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻",
      variables: "Független: a hozzáadott NaOH térfogata; függő: a pH; kontrollált: a sav térfogata és koncentrációja, a hőmérséklet.",
      control: "Ugyanakkora mennyiségű desztillált víz hozzáadása az ecetsavhoz a hígítás hatásának kizárására.",
      level: "labor",
      reqLink: "4.7 Kémhatás – titrálási görbe, ekvivalenciapont, hidrolízis",
      safety: "Védőszemüveg és kesztyű kötelező; a NaOH maró hatású, a szembe kerülést azonnal vízzel kell öblíteni. Csak tanár felügyeletével.",
      video: { search: "ecetsav titrálás NaOH fenolftalein titrálási görbe" }
    },
    {
      id: "ph-exp3",
      title: "Puffer hatásának vizsgálata összehasonlító kísérlettel",
      goal: "A puffer pH-stabilizáló hatásának szemléltetése tiszta vízzel való összehasonlításban.",
      tools: "Két főzőpohár, pH-mérő, 100 cm³ desztillált víz, 100 cm³ acetátpuffer (0,1 M CH₃COOH + 0,1 M CH₃COONa), híg HCl és híg NaOH, cseppentő, védőszemüveg.",
      steps: [
        "Mérjük meg mindkét oldat kezdeti pH-ját.",
        "Mindkettőhöz adjunk 1,0 cm³ híg HCl-oldatot, keverjük össze, és mérjük újra a pH-t.",
        "Ismételjük a mérést 1,0 cm³ híg NaOH hozzáadásával (új mintákon).",
        "Hasonlítsuk össze a pH-változásokat: a vízé sokkal nagyobb lesz."
      ],
      observation: "A desztillált víz pH-ja több egységet változik egy csepp savtól/lúgtól, a pufferé legfeljebb néhány tizedet.",
      explanation: "A pufferben a CH₃COO⁻ megköti a hozzáadott H⁺-ot, a CH₃COOH pedig a hozzáadott OH⁻-ot, így az [A⁻]/[HA] arány – és ezért a pH – csak kicsit változik.",
      equation: "CH₃COO⁻ + H⁺ → CH₃COOH; CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O",
      variables: "Független: a hozzáadott sav/lúg mennyisége; függő: a pH-változás; kontrollált: az oldatok térfogata és kezdeti pH-ja.",
      control: "A desztillált vízzel végzett párhuzamos mérés.",
      level: "labor",
      reqLink: "4.7 Kémhatás – pufferek, gyenge savak",
      safety: "Védőszemüveg; a híg sav/lúg is irritáló, csak tanár felügyeletével dolgozzunk.",
      video: { search: "pufferoldat hatása kísérlet ecetsav nátrium acetát" }
    }
  ],
  practice: [
    {
      id: "ph-p1", type: "mcq",
      q: "Melyik párosítás konjugált sav–bázis pár Brønsted–Lowry szerint?",
      options: ["HCl és NaOH", "NH₄⁺ és NH₃", "H₂O és H₂O₂", "CO₂ és CO"],
      correct: 1,
      explain: "Az NH₄⁺ és az NH₃ pontosan egy H⁺-ban különbözik: NH₄⁺ → NH₃ + H⁺, tehát konjugált pár.",
      retry: "Melyik két részecske különbözik pontosan egy protonban?"
    },
    {
      id: "ph-p2", type: "numeric",
      q: "Mekkora egy 0,00500 mol/dm³ koncentrációjú HCl-oldat pH-ja?",
      answer: 2.30, unit: "pH", tolerance: 0.02,
      steps: [
        "1. Adatok: c(HCl) = 0,00500 mol/dm³; HCl erős, egyértékű sav.",
        "2. Összefüggés: [H⁺] = c(HCl) = 0,00500 = 5,00·10⁻³ mol/dm³; pH = −lg[H⁺].",
        "3. Átrendezés: pH = −lg(5·10⁻³) = 3 − lg 5.",
        "4. Behelyettesítés: lg 5 = 0,699 → pH = 3 − 0,699 = 2,301.",
        "5. Mértékegység-ellenőrzés: a logaritmus argumentuma koncentráció, a pH dimenzionálatlan. ✔",
        "6. Kerekítés: pH = 2,30.",
        "7. Értelmezés: az oldat savas; a [H⁺] kb. 200-szöröse a semleges oldaténak."
      ],
      explain: "Az erős sav teljesen disszociál, ezért [H⁺] = c; a pH a negatív logaritmus.",
      retry: "Hogyan számolod a −lg(5·10⁻³) értékét?"
    },
    {
      id: "ph-p3", type: "numeric",
      q: "Mekkora egy 0,0100 mol/dm³ NaOH-oldat pH-ja 25 °C-on?",
      answer: 12.00, unit: "pH", tolerance: 0.02,
      steps: [
        "1. Adatok: c(NaOH) = 0,0100 mol/dm³; NaOH erős bázis; Kw = 1,0·10⁻¹⁴.",
        "2. Összefüggések: [OH⁻] = c(NaOH); pOH = −lg[OH⁻]; pH = 14,00 − pOH.",
        "3. Átrendezés: [OH⁻] = 1,00·10⁻² mol/dm³.",
        "4. Behelyettesítés: pOH = −lg(1,00·10⁻²) = 2,00; pH = 14,00 − 2,00.",
        "5. Mértékegység-ellenőrzés: dimenzionálatlan pH-értékek. ✔",
        "6. Kerekítés: pH = 12,00.",
        "7. Értelmezés: az oldat erősen lúgos."
      ],
      explain: "Először pOH-t számolunk az OH⁻-koncentrációból, majd 14-ből kivonjuk.",
      retry: "−lg(10⁻²) = 2 – és hogyan kapsz pH-t?"
    },
    {
      id: "ph-p4", type: "numeric",
      q: "Mekkora a 0,100 mol/dm³ ecetsav pH-ja? Ka(CH₃COOH) = 1,8·10⁻⁵.",
      answer: 2.87, unit: "pH", tolerance: 0.03,
      steps: [
        "1. Adatok: c₀ = 0,100 mol/dm³; Ka = 1,8·10⁻⁵.",
        "2. Összefüggés: [H⁺] ≈ √(Ka·c₀), ha α < 5%; pH = −lg[H⁺].",
        "3. Átrendezés: [H⁺] = √(1,8·10⁻⁵ · 0,100) = √(1,8·10⁻⁶).",
        "4. Behelyettesítés: [H⁺] = 1,34·10⁻³ mol/dm³; pH = −lg(1,34·10⁻³) = 2,87.",
        "5. Mértékegység-ellenőrzés: √(mol/dm³·mol/dm³) = mol/dm³; pH dimenzionálatlan. ✔",
        "6. Kerekítés: pH = 2,87; α = 1,34·10⁻³/0,100 = 1,34% < 5%, a közelítés jogos.",
        "7. Értelmezés: az ecetsav gyenge sav, pH-ja jóval magasabb, mint az azonos koncentrációjú HCl-é (1,00)."
      ],
      explain: "A gyenge sav nem teljesen disszociál, ezért a [H⁺] nem egyenlő c₀-val.",
      retry: "Használd a [H⁺] ≈ √(Ka·c₀) összefüggést!"
    },
    {
      id: "ph-p5", type: "numeric",
      q: "Mekkora a 0,100 mol/dm³ CH₃COONa-oldat pH-ja? Ka(CH₃COOH) = 1,8·10⁻⁵, Kw = 1,0·10⁻¹⁴.",
      answer: 8.87, unit: "pH", tolerance: 0.03,
      steps: [
        "1. Adatok: c(CH₃COONa) = 0,100 mol/dm³; Ka = 1,8·10⁻⁵; Kw = 1,0·10⁻¹⁴.",
        "2. Összefüggések: Kb(CH₃COO⁻) = Kw/Ka; [OH⁻] ≈ √(Kb·c₀); pOH; pH = 14 − pOH.",
        "3. Átrendezés: Kb = 1,0·10⁻¹⁴/1,8·10⁻⁵ = 5,6·10⁻¹⁰.",
        "4. Behelyettesítés: [OH⁻] ≈ √(5,6·10⁻¹⁰·0,100) = √(5,6·10⁻¹¹) = 7,5·10⁻⁶; pOH = −lg(7,5·10⁻⁶) = 5,13.",
        "5. Mértékegység-ellenőrzés: mol/dm³ koncentrációból dimenzionálatlan pH. ✔",
        "6. Kerekítés: pH = 14,00 − 5,13 = 8,87.",
        "7. Értelmezés: a gyenge sav sója lúgos, mert az acetátion hidrolizál."
      ],
      explain: "A hidrolízis állandója a konjugált sav Ka-jából számolt Kb.",
      retry: "Először számold ki a Kb = Kw/Ka értékét!"
    },
    {
      id: "ph-p6", type: "numeric",
      q: "Mekkora egy olyan acetátpuffer pH-ja, amelyben [CH₃COO⁻] = 0,150 mol/dm³ és [CH₃COOH] = 0,0500 mol/dm³? pKa = 4,76.",
      answer: 5.24, unit: "pH", tolerance: 0.03,
      steps: [
        "1. Adatok: [A⁻] = 0,150 mol/dm³; [HA] = 0,0500 mol/dm³; pKa = 4,76.",
        "2. Összefüggés: pH = pKa + lg([A⁻]/[HA]).",
        "3. Átrendezés: [A⁻]/[HA] = 0,150/0,0500 = 3,00.",
        "4. Behelyettesítés: pH = 4,76 + lg 3,00 = 4,76 + 0,477.",
        "5. Mértékegység-ellenőrzés: a hányados dimenzionálatlan (azonos mértékegységek), a logarithmusa értelmezhető. ✔",
        "6. Kerekítés: pH = 5,24.",
        "7. Értelmezés: a puffer pH-ja a pKa közelében van; a bázis túlsúlya miatt kissé lúgosabb."
      ],
      explain: "A Henderson–Hasselbalch-egyenletben a koncentrációk aránya szerepel.",
      retry: "lg 3 ≈ 0,477 – add hozzá a pKa-hoz!"
    },
    {
      id: "ph-p7", type: "text",
      q: "A táblázat hat, egyaránt 0,100 mol/dm³ koncentrációjú oldat mért pH-értékeit tartalmazza. Rendeld az anyagokhoz a pH-értékeket, és magázd meg a hidrolízis szerepét!",
      qHtml: `<table border="1" cellpadding="6" cellspacing="0"><thead><tr><th>Oldat (0,100 M)</th><th>Mért pH</th><th>Kémhatás</th></tr></thead><tbody><tr><td>HCl</td><td>1,00</td><td>erősen savas</td></tr><tr><td>CH₃COOH</td><td>2,87</td><td>gyengén savas</td></tr><tr><td>NaCl</td><td>7,00</td><td>semleges</td></tr><tr><td>CH₃COONa</td><td>8,87</td><td>gyengén lúgos</td></tr><tr><td>NH₃</td><td>11,13</td><td>gyengén lúgos</td></tr><tr><td>NaOH</td><td>13,00</td><td>erősen lúgos</td></tr></tbody></table><p>Ka(CH₃COOH) = 1,8·10⁻⁵; Kb(NH₃) = 1,8·10⁻⁵; Kw = 1,0·10⁻¹⁴.</p>`,
      answer: "A HCl erős sav, teljesen disszociál: [H⁺] = 0,100 → pH 1,00. Az ecetsav gyenge sav, [H⁺] ≈ √(1,8·10⁻⁵·0,100) = 1,34·10⁻³ → pH 2,87. A NaCl erős sav és erős bázis sója, ionjai nem hidrolizálnak → pH 7,00. A CH₃COONa gyenge sav sója: az acetátion hidrolizál (CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻), Kb = Kw/Ka = 5,6·10⁻¹⁰ → pH 8,87. Az NH₃ gyenge bázis, [OH⁻] ≈ √(1,8·10⁻⁵·0,100) = 1,34·10⁻³ → pOH 2,87 → pH 11,13. A NaOH erős bázis, [OH⁻] = 0,100 → pH 13,00.",
      keywords: ["HCl", "ecetsav", "NaCl semleges", "acetát hidrolízis", "NaOH"],
      accept: ["a sorrend növekvő pH szerint: HCl, CH3COOH, NaCl, CH3COONa, NH3, NaOH"],
      explain: "A pH-t a sav/bázis erőssége és a sóionok hidrolízise határozza meg; a megadott értékek a leckében számolt példákból származnak.",
      retry: "Melyik ion hidrolizál: a Na⁺, a Cl⁻ vagy a CH₃COO⁻?"
    },
    {
      id: "ph-p8", type: "text",
      q: "Az ábra egy 0,100 M erős sav titrálási görbéjét mutatja 0,100 M erős bázissal. Olvasd le az ekvivalenciapont térfogatát és pH-ugrás tartományát, majd válassz indikátort, és indokold, miért nem jó a másik!",
      qHtml: `<svg viewBox="0 0 560 260" width="100%" height="240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Titrálási görbe"><line x1="60" y1="230" x2="530" y2="230" stroke="#64748b" stroke-width="2"/><line x1="60" y1="230" x2="60" y2="20" stroke="#64748b" stroke-width="2"/><polyline points="60,205 200,198 300,190 380,170 405,155 413,120 420,80 440,50 510,40" fill="none" stroke="#0ea5a4" stroke-width="3"/><line x1="416" y1="230" x2="416" y2="20" stroke="#ef4444" stroke-dasharray="5"/><text x="405" y="245" font-size="12">25,00 cm³</text><text x="65" y="25" font-size="12">pH</text><text x="470" y="225" font-size="12">V(NaOH)</text><text x="70" y="200" font-size="12">pH ≈ 1</text><text x="425" y="75" font-size="12">ugrás: 3,7 → 10,3</text><text x="420" y="120" font-size="12" fill="#dc2626">pH = 7</text></svg><p>Fenolftalein: 8,2–10,0; metilnarancs: 3,1–4,4.</p>`,
      answer: "Az ekvivalenciapont 25,00 cm³-nél van, ahol a pH = 7,00. A pH-ugrás tartománya kb. 3,7–10,3. Erős sav–erős bázis titrálásához mind a fenolftalein, mind a metilnarancs megfelel, mert mindkettő átmeneti tartománya az ugrásba esik. Ha a kérdés gyenge sav–erős bázisra vonatkozik (ekvivalenciapont pH ≈ 8,7), akkor a fenolftalein a megfelelő, mert tartománya (8,2–10,0) lefedi az ugrás felső részét; a metilnarancs (3,1–4,4) túl korán színváltana, és jelentős hibát okozna.",
      keywords: ["25,00", "pH 7", "3,7", "10,3", "fenolftalein"],
      accept: ["mindkettő jó erős-erős esetén", "fenolftalein gyenge savhoz"],
      explain: "Az indikátor átmeneti tartományának a pH-ugrásba kell esnie; az ekvivalenciapontban a vízionszorzat miatt pH = 7, ha erős sav és bázis reagál.",
      retry: "Hol van a görbe legmeredekebb szakasza, és melyik indikátor tartománya esik bele?"
    },
    {
      id: "ph-p9", type: "numeric",
      q: "100,0 cm³ 0,100 M HCl és 100,0 cm³ 0,0100 M HCl oldatot összekeverünk. Mekkora a kevert oldat pH-ja?",
      answer: 1.26, unit: "pH", tolerance: 0.02,
      steps: [
        "1. Adatok: V₁ = 0,1000 dm³; c₁ = 0,100 mol/dm³; V₂ = 0,1000 dm³; c₂ = 0,0100 mol/dm³.",
        "2. Összefüggés: ckevert = (c₁V₁ + c₂V₂)/(V₁ + V₂); [H⁺] = ckevert; pH = −lg[H⁺].",
        "3. Átrendezés: a két anyagmennyiséget összeadjuk, majd a teljes térfogatra vonatkoztatjuk.",
        "4. Behelyettesítés: n₁ = 0,100·0,1000 = 0,0100 mol; n₂ = 0,0100·0,1000 = 0,00100 mol; nössz = 0,0110 mol; Vössz = 0,2000 dm³; [H⁺] = 0,0110/0,2000 = 0,0550 mol/dm³.",
        "5. Mértékegység-ellenőrzés: mol/dm³ koncentrációból dimenzionálatlan pH. ✔",
        "6. Kerekítés: pH = −lg(0,0550) = 1,26.",
        "7. Értelmezés: a pH közelebb van az 1-hez, mint a 2-hez, mert a töményebb sav dominál."
      ],
      explain: "A keveréskor a H⁺-ionok mennyisége adódik össze, a térfogat pedig összeadódik.",
      retry: "Ne a pH-kat átlagold – az anyagmennyiségeket add össze!"
    },
    {
      id: "ph-p10", type: "numeric",
      q: "100,0 cm³ 0,100 M HCl-t és 100,0 cm³ 0,0500 M NaOH-ot keverünk össze. Mekkora a végső oldat pH-ja?",
      answer: 1.60, unit: "pH", tolerance: 0.02,
      steps: [
        "1. Adatok: c(HCl) = 0,100 mol/dm³; V(HCl) = 0,1000 dm³; c(NaOH) = 0,0500 mol/dm³; V(NaOH) = 0,1000 dm³.",
        "2. Összefüggés: H⁺ + OH⁻ → H₂O; n(H⁺)felesleg = n(H⁺) − n(OH⁻); [H⁺] = n(H⁺)felesleg/Vösszes.",
        "3. Átrendezés: n = c·V; Vösszes = V(HCl) + V(NaOH).",
        "4. Behelyettesítés: n(H⁺) = 0,100·0,1000 = 0,0100 mol; n(OH⁻) = 0,0500·0,1000 = 0,00500 mol; felesleg = 0,00500 mol; [H⁺] = 0,00500/0,2000 = 0,0250 mol/dm³.",
        "5. Mértékegység-ellenőrzés: mol/dm³ koncentrációból dimenzionálatlan pH. ✔",
        "6. Kerekítés: pH = −lg(0,0250) = 1,60.",
        "7. Értelmezés: a sav van feleslegben, a oldat savas; a bázis teljesen elfogyott."
      ],
      explain: "Először a közömbösítést kell elvégezni anyagmennyiségekben, majd a felesleget a teljes térfogatra vonatkoztatni.",
      retry: "Mennyi H⁺ és OH⁻ van eredetileg, és melyik marad meg?"
    },
    {
      id: "ph-p11", type: "text",
      q: "Egy tanuló 25,00 cm³ ismeretlen koncentrációjú HCl-oldatot titrál 0,100 M NaOH-oldattal. Fenolftaleinnel 18,40 cm³-nél észlelt tartós rózsaszínt. Mennyi volt a HCl koncentrációja, és miért nem okoz problémát, hogy a fenolftalein átmeneti tartománya 8,2–10,0?",
      answer: "n(NaOH) = 0,100·0,01840 = 0,001840 mol. A reakció 1:1 arányú (H⁺ + OH⁻ → H₂O), tehát n(HCl) = 0,001840 mol, így c(HCl) = 0,001840/0,02500 = 0,0736 mol/dm³. A fenolftalein azért használható, mert erős sav–erős bázis titrálásakor az ekvivalenciapont körüli pH-ugrás (kb. 3,7–10,3) lefedi az indikátor 8,2–10,0 tartományát; a színváltás nagyon közel esik az ekvivalenciaponthoz, a belőle számolt koncentráció hibája elhanyagolható.",
      keywords: ["0,001840", "0,0736", "1:1", "pH-ugrás", "fenolftalein"],
      accept: ["c(HCl) ≈ 0,0736 M", "0,0736 mol/dm3"],
      explain: "A titrálás alapja a sztöchiometria; az indikátor akkor megfelelő, ha átmeneti tartománya az éles pH-ugrásba esik.",
      retry: "n(NaOH) = c·V – és milyen arányban reagál a HCl-lel?"
    },
    {
      id: "ph-p12", type: "numeric",
      q: "250 cm³ 0,200 M CH₃COOH-oldathoz 100 cm³ 0,100 M NaOH-ot adunk. Mekkora a keletkezett puffer pH-ja? pKa(CH₃COOH) = 4,76.",
      answer: 4.16, unit: "pH", tolerance: 0.03,
      steps: [
        "1. Adatok: V(HA) = 0,250 dm³; c(HA) = 0,200 mol/dm³; V(NaOH) = 0,100 dm³; c(NaOH) = 0,100 mol/dm³; pKa = 4,76.",
        "2. Összefüggések: n(HA)₀ = c·V; n(OH⁻) = c·V; CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O; pH = pKa + lg(n(A⁻)/n(HA)).",
        "3. Átrendezés: n(HA)végső = n(HA)₀ − n(OH⁻); n(A⁻) = n(OH⁻) (a reakció 1:1, és nem volt kezdetben acetát).",
        "4. Behelyettesítés: n(HA)₀ = 0,200·0,250 = 0,0500 mol; n(OH⁻) = 0,100·0,100 = 0,0100 mol; n(HA)vég = 0,0400 mol; n(A⁻) = 0,0100 mol; arány = 0,0100/0,0400 = 0,250; pH = 4,76 + lg 0,250.",
        "5. Mértékegység-ellenőrzés: az anyagmennyiségek aránya dimenzionálatlan (közös térfogatra osztva koncentrációarány), a pH dimenzionálatlan. ✔",
        "6. Kerekítés: lg 0,250 = −0,602 → pH = 4,16.",
        "7. Értelmezés: a NaOH a sav egy részét acetáttá alakította; mivel most több a sav, a pH a pKa alá esett. A feladat a sztöchiometriát és a puffer-egyenletet köti össze."
      ],
      explain: "Előbb sztöchiometriai korrekció, utána Henderson–Hasselbalch – közös térfogat esetén az anyagmennyiségek aránya használható.",
      retry: "Mennyi ecetsav marad, és mennyi acetát keletkezik a NaOH-ból?"
    },
    {
      id: "ph-p13", type: "numeric",
      q: "Mekkora a 0,100 mol/dm³ ammóniaoldat pH-ja? Kb(NH₃) = 1,8·10⁻⁵.",
      answer: 11.13, unit: "pH", tolerance: 0.03,
      steps: [
        "1. Adatok: c(NH₃) = 0,100 mol/dm³; Kb = 1,8·10⁻⁵.",
        "2. Összefüggések: [OH⁻] ≈ √(Kb·c₀); pOH = −lg[OH⁻]; pH = 14,00 − pOH.",
        "3. Átrendezés: [OH⁻] = √(1,8·10⁻⁵·0,100) = √(1,8·10⁻⁶).",
        "4. Behelyettesítés: [OH⁻] = 1,34·10⁻³ mol/dm³; pOH = 2,87.",
        "5. Mértékegység-ellenőrzés: √(mol/dm³·mol/dm³) = mol/dm³; pH dimenzionálatlan. ✔",
        "6. Kerekítés: pH = 14,00 − 2,87 = 11,13; α = 1,34% < 5%, a közelítés jogos.",
        "7. Értelmezés: az ammónia gyenge bázis, oldata lúgos, de kevésbé, mint az azonos koncentrációjú NaOH (pH 13,00)."
      ],
      explain: "Gyenge bázisnál előbb [OH⁻]-ot és pOH-t számolunk, majd pH-ra váltunk.",
      retry: "Ne felejtsd el a 14 − pOH lépést!"
    }
  ],
  pretest: [
    {
      id: "ph-pre1", type: "mcq",
      q: "Mekkora a semleges oldat pH-ja 25 °C-on?",
      options: ["0", "7", "10", "14"],
      correct: 1,
      explain: "25 °C-on Kw = 1,0·10⁻¹⁴, így semleges oldatban [H⁺] = 1,0·10⁻⁷ mol/dm³, tehát pH = 7.",
      retry: "Mekkora [H⁺] esetén egyenlő a [H⁺] és a [OH⁻]?"
    },
    {
      id: "ph-pre2", type: "numeric",
      q: "Mekkora a pH-ja a 0,0100 mol/dm³ HCl-oldatnak?",
      answer: 2.00, unit: "pH", tolerance: 0.02,
      steps: [
        "1. Adatok: c(HCl) = 0,0100 mol/dm³, erős sav.",
        "2. Összefüggés: [H⁺] = c(HCl); pH = −lg[H⁺].",
        "3. Átrendezés: [H⁺] = 1,00·10⁻² mol/dm³.",
        "4. Behelyettesítés: pH = −lg(1,00·10⁻²) = 2,00.",
        "5. Mértékegység-ellenőrzés: pH dimenzionálatlan. ✔",
        "6. Kerekítés: 2,00.",
        "7. Értelmezés: savas oldat."
      ],
      explain: "Az erős sav teljesen disszociál, ezért [H⁺] = c.",
      retry: "−lg(10⁻²) = ?"
    },
    {
      id: "ph-pre3", type: "mcq",
      q: "Melyik konjugált pár Brønsted–Lowry szerint?",
      options: ["HCl / Cl⁻", "H₂O / OH⁻", "NH₄⁺ / NH₃", "mindhárom"],
      correct: 3,
      explain: "A konjugált pár pontosan egy H⁺-ban különbözik: HCl → Cl⁻ + H⁺, H₂O → OH⁻ + H⁺ és NH₄⁺ → NH₃ + H⁺. Mindhárom felsorolt pár konjugált, ezért a „mindhárom” a helyes válasz.",
      retry: "Melyik pár különbözik pontosan egy protonban?"
    },
    {
      id: "ph-pre4", type: "text",
      q: "Miért lúgos a nátrium-acetát oldata?",
      answer: "A CH₃COO⁻ ion a gyenge ecetsav konjugált bázisa, ezért protonokat vesz fel a vízből: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻. A keletkező OH⁻-ionok miatt a oldat lúgos (pH > 7).",
      keywords: ["acetát", "hidrolízis", "OH", "gyenge sav"],
      explain: "A gyenge sav sójának anionja hidrolizál.",
      retry: "Melyik ion reagál a vízzel: a Na⁺ vagy a CH₃COO⁻?"
    },
    {
      id: "ph-pre5", type: "mcq",
      q: "Melyik indikátor megfelelő gyenge sav és erős bázis titrálásához?",
      options: ["Metilnarancs (3,1–4,4)", "Fenolftalein (8,2–10,0)", "Egyik sem", "Mindkettő"],
      correct: 1,
      explain: "A gyenge sav–erős bázis ekvivalenciapontja lúgos (pH ≈ 8–9), ezért a fenolftalein átmeneti tartománya megfelelő.",
      retry: "Melyik oldalon van az ekvivalenciapont: savas vagy lúgos?"
    },
    {
      id: "ph-pre6", type: "numeric",
      q: "Mekkora a pOH, ha a pH = 3,25 (25 °C-on)?",
      answer: 10.75, unit: "pOH", tolerance: 0.02,
      steps: [
        "1. Adatok: pH = 3,25; 25 °C → pH + pOH = 14,00.",
        "2. Összefüggés: pOH = 14,00 − pH.",
        "3. Átrendezés: közvetlenül kiszámolható.",
        "4. Behelyettesítés: pOH = 14,00 − 3,25.",
        "5. Mértékegység-ellenőrzés: dimenzionálatlan értékek. ✔",
        "6. Kerekítés: pOH = 10,75.",
        "7. Értelmezés: az oldat savas, ezért a pOH nagy."
      ],
      explain: "A pH és pOH összege 25 °C-on mindig 14,00.",
      retry: "14,00 − 3,25 = ?"
    }
  ],
  recall: [
    { id: "ph-r1", lessonId: "ph-l1", q: "Mi a Brønsted–Lowry-féle sav?", a: "Protondónor anyag", accept: ["protondonor", "H+ leadó", "sav"] },
    { id: "ph-r2", lessonId: "ph-l2", q: "Mekkora a vízionszorzat 25 °C-on?", a: "Kw = 1,0·10⁻¹⁴", accept: ["1,0*10^-14", "10^-14", "1e-14"] },
    { id: "ph-r3", lessonId: "ph-l2", q: "Mi a pH és pOH összege 25 °C-on?", a: "14,0", accept: ["14", "14,00"] },
    { id: "ph-r4", lessonId: "ph-l3", q: "Hogyan számoljuk gyenge sav [H⁺]-ját?", a: "[H⁺] ≈ √(Ka·c₀)", accept: ["gyök Ka c", "sqrt(Ka*c)"] },
    { id: "ph-r5", lessonId: "ph-l3", q: "Mi a disszociációfok definíciója?", a: "α = c(disszociált)/c(bemérési)", accept: ["disszociált/bemért", "alfa"] },
    { id: "ph-r6", lessonId: "ph-l4", q: "Milyen kémhatású az NH₄Cl oldata?", a: "Savas", accept: ["savas", "pH<7"] },
    { id: "ph-r7", lessonId: "ph-l5", q: "Írd fel a Henderson–Hasselbalch-egyenletet!", a: "pH = pKa + lg([A⁻]/[HA])", accept: ["pH=pKa+log(A-/HA)", "Henderson"] },
    { id: "ph-r8", lessonId: "ph-l6", q: "Mekkora a fenolftalein átmeneti tartománya?", a: "pH 8,2–10,0", accept: ["8,2-10", "8.2-10.0"] }
  ]
};
