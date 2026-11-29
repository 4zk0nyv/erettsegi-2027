/* Források: helyi forrás (2.0: nem mellékelt) (4.5 Termokémia, 3695–3710. sor);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt). */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["termokemia"] = {
  intro: "<p>Minden kémiai reakció energiával jár: a kötések felbomlása energiát igényel, az új kötések keletkezése energiát szabadít fel. A termokémia ezt a mérleget írja le. Emelt szinten nem elég a „hő termelődik” mondat: a ΔH előjelét, a standard állapotot, a képződéshőket és a körfolyamatokat (Hess, Born–Haber) is pontosan kell kezelned, gyakran a kalorimetria mérési adataiból kiindulva.</p>",
  meta: {
    level: "emelt",
    estimatedMinutes: 150,
    objectives: [
      "Felismerni az exoterm és endoterm reakciót, és helyesen értelmezni a ΔH előjelét, egységét és a reakcióegyenlethez való viszonyát.",
      "Kiszámítani a reakcióhőt képződéshőkből, valamint Hess-tétellel körfolyamatokból.",
      "Magázni és alkalmazni a kötési energia, rácsenergia, ionizációs energia és elektronaffinitás fogalmát Born–Haber-körben.",
      "Kalorimetriai mérésből (Q = m·c·ΔT) reakcióhőt számolni, a hőveszteség és a kaloriméter hőkapacitásának szerepét értelmezni.",
      "Energiadiagramon leolvasni a reakcióhőt és az aktiválási energiát, és magyarázni a katalizátor hatását.",
      "Összekapcsolni a termokémiát az anyagmennyiséggel, a gáztörvényekkel és az oldatok koncentrációjával."
    ],
    prerequisites: [
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "A ΔH kJ/mol-ban értendő, ezért a mért hőt anyagmennyiségekre kell vonatkoztatni: n = m/M, n = c·V." },
      { id: "oldatok", title: "Oldatok, koncentráció", why: "A kalorimetriai feladatokban a reagáló oldatok térfogatából és koncentrációjából számolódik az anyagmennyiség." },
      { id: "gazok", title: "Gázok", why: "A standard állapot gázokra 101 kPa (100 kPa), és a gáztérfogatból n = V/Vₘ vagy pV = nRT alapján jutunk anyagmennyiséghez." },
      { id: "kemiai-valtozasok", title: "Kémiai átalakulások", why: "A rendezett reakcióegyenlet adja meg a sztöchiometriai együtthatókat, amelyek a ΔH-értéket is arányosítják." }
    ],
    overview: [
      "A reakcióhő (ΔH) az állandó nyomáson felvett vagy leadott hő; jele az exoterm reakciónál negatív, az endotermnél pozitív.",
      "A standard képződéshő (ΔHf°) az elemekből, standard állapotban, 1 mol termékre vonatkozó reakcióhő; az elemek standard állapotban ΔHf° = 0.",
      "Hess tétele szerint a reakcióhő csak a kiindulási és végállapottól függ, nem az útvonaltól: ΔH° = ΣνΔHf°(termékek) − ΣνΔHf°(reagensek).",
      "A kötési energia, rácsenergia, ionizációs energia és elektronaffinitás energialépései körfolyamattá állíthatók össze (Born–Haber).",
      "A kalorimetria a hőmérsékletváltozásból méri a hőt: Q = m·c·ΔT, majd ΔH = −Q/n (exoterm folyamatra).",
      "A katalizátor csökkenti az aktiválási energiát, de nem változtatja meg sem a ΔH-t, sem az egyensúlyi helyzetet."
    ],
    route: [
      "1. Exoterm és endoterm reakció – a ΔH jele és egysége (termokemia-l1).",
      "2. Standard állapot, képződéshő és Hess-tétel (termokemia-l2).",
      "3. Kötési energia, rácsenergia, Born–Haber-kör (termokemia-l3).",
      "4. Kalorimetria és fajhő – hőmérsékletből reakcióhő (termokemia-l4).",
      "5. Energiadiagram, aktiválási energia, katalizátor (termokemia-l5)."
    ],
    sources: [
      { label: "Hivatalos követelmény – 4.5 Termokémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakcióhő, képződéshő, Hess tétele; emelt: kötési energia, rácsenergia, hidratációs energia, ionizációs energia, elektronaffinitás." },
      { label: "Termokémia – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Fogalmi alapok, energiadiagramok, képződéshő-táblázatok." },
      { label: "Reakciókinetika – SE, Csicsák Dóra", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aktiválási energia és katalizátor szerepe (l5)." },
      { label: "Termokémiai számítás – SZTE, Kiss Tivadar", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kidolgozott Hess-, képződéshő- és kalorimetria-példák." },
      { label: "Termokémiai érettségi feladatok – SZTE, Kiss Tivadar", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vizsgaszerű reakcióhő- és körfolyamat-feladatok." }
    ]
  },
  sections: [
    {
      id: "termokemia-l1",
      title: "Exoterm és endoterm reakció – a reakcióhő jele",
      minutes: 22,
      objectives: [
        "Megkülönböztetni a rendszer és a környezet energiacseréjét.",
        "Helyesen használni a ΔH jelet és a kJ/mol mértékegységet.",
        "A reakcióhőt a sztöchiometriai együtthatókhoz rendelni."
      ],
      prerequisites: ["Kémiai átalakulások – reakcióegyenlet rendezése", "Anyagmennyiség – mol fogalma"],
      html: `
        <p>A kémiai reakció során a kötések átrendeződnek. A <b>rendszer</b> a reagáló anyagok összessége, a <b>környezet</b> minden más. Állandó nyomáson a rendszer által felvett vagy leadott hőt <b>reakcióhőnek</b> nevezzük, jele <b>ΔH</b> (a görög delta „változást” jelent), mértékegysége <b>kJ/mol</b>.</p>
        <div class="formula-block">ΔH = H(termékek) − H(reagensek)</div>
        <div class="step-list">
          <div><b>1. Exoterm reakció:</b> a termékek energiaszintje alacsonyabb, mint a reagenseké. A rendszer hőt <i>ad le</i> a környezetnek, ezért <b>ΔH &lt; 0</b> (negatív). Példa: égés, semlegesítés, sok kötés keletkezése.</div>
          <div><b>2. Endoterm reakció:</b> a termékek energiaszintje magasabb. A rendszer hőt <i>vesz fel</i>, ezért <b>ΔH &gt; 0</b> (pozitív). Példa: CaCO₃ → CaO + CO₂, ammónium-nitrát oldódása, a N₂O₄ disszociációja.</div>
          <div><b>3. A „mol” mindig a rendezett egyenletre vonatkozik.</b> Ha az egyenletet megduplázzuk, a ΔH is kétszeresére nő. A ΔH tehát nem „egy molekulára”, hanem az egyenletben szereplő anyagmennyiségekre jut.</div>
          <div><b>4. A hőmérséklet nem azonos a hővel.</b> A hőmennyiség (Q, J vagy kJ) energiaátadás; a hőmérséklet (T, K vagy °C) a részecskék átlagos mozgási energiájának mértéke.</div>
        </div>
        <h4>Kidolgozott példa – égési hő és anyagmennyiség</h4>
        <div class="step-list">
          <div><b>Adatok:</b> CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l), ΔH = −890 kJ/mol; m(CH₄) = 8,02 g; M(CH₄) = 16,04 g/mol.</div>
          <div><b>Összefüggés kiválasztása:</b> a leadott hő Q = |ΔH| · n, ahol n = m/M.</div>
          <div><b>Átrendezés:</b> n = m/M, majd Q = |ΔH| · m/M.</div>
          <div><b>Behelyettesítés:</b> n = 8,02 g / 16,04 g/mol = 0,500 mol; Q = 890 kJ/mol · 0,500 mol = 445 kJ.</div>
          <div><b>Mértékegység-ellenőrzés:</b> (g)/(g/mol) = mol; (kJ/mol)·mol = kJ. ✔</div>
          <div><b>Kerekítés:</b> a megadott adatok 3 értékes jegyük, tehát Q ≈ 445 kJ.</div>
          <div><b>Értelmezés:</b> a rendszer 445 kJ hőt ad le a környezetnek; a reakció exoterm, ezért ΔH = −445 kJ a megadott mennyiségekre.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> „exoterm = pozitív ΔH”. A ΔH a <i>rendszer</i> energiaváltozása: ha a rendszer hőt ad le, a saját entalpiája csökken, tehát negatív. A környezet viszont nyer hőt. Ugyancsak hiba a ΔH-t hőmérsékletként („−890 °C”) értelmezni: a mértékegység kJ/mol.</div>
        <p><span class="badge badge-brand">EMELT</span> <b>Emelt szinten túl:</b> a ΔH állandó nyomásra (entalpia), a ΔU (belső energia) állandó térfogatra értelmezendő. Gázelegyeknél ΔH = ΔU + Δn<sub>g</sub>·R·T, ahol Δn<sub>g</sub> a gáz anyagmennyiségének változása. Ezt a kapcsolatot a követelmény nem kéri számolni, de magyarázatot ad arra, miért tér el a bombakaloriméterben mért érték az állandó nyomású ΔH-tól.</p>
        <div class="callout"><b>Kapcsolódás:</b> a számításhoz az anyagmennyiséget a <a href="#/tananyag/anyagmennyiseg">anyagmennyiség</a> leckében tanult n = m/M összefüggéssel kell meghatározni.</div>
      `,
      commonMistakes: [
        { mistake: "Az exoterm reakció ΔH-ját pozitívnak írják, mert „hő keletkezik”.", why: "A ΔH a rendszer entalpiaváltozása: hő leadása esetén a rendszer energiája csökken, ezért ΔH < 0." },
        { mistake: "A ΔH egységét °C-ként vagy kJ-ként adják meg.", why: "A reakcióhőt anyagmennyiségekre vonatkoztatva, kJ/mol-ban kell megadni; a kJ csak a konkrét mennyiséghez tartozó Q egysége." },
        { mistake: "A reakcióegyenlet szorzásakor nem szorozzák a ΔH-t.", why: "A ΔH az egyenletben lévő sztöchiometriai mennyiségekre vonatkozik, ezért az egyenlet szorzása a ΔH-t is szorozza." }
      ],
      summary: [
        "ΔH = H(termékek) − H(reagensek), mértékegysége kJ/mol.",
        "Exoterm: ΔH < 0, hő leadódik; endoterm: ΔH > 0, hő felvétel történik.",
        "A ΔH mindig a rendezett reakcióegyenletre és a megadott állapotokra vonatkozik.",
        "A hőmennyiség (Q, kJ) és a hőmérséklet (T, K) különböző fizikai mennyiségek."
      ],
      selfCheck: [
        "Miért negatív a metán égésének reakcióhője?",
        "Hogyan változik a ΔH, ha a H₂ + ½O₂ → H₂O egyenletet 2-vel szorozzuk?",
        "Mekkora hő szabadul fel 0,250 mol metán égésekor, ha ΔH = −890 kJ/mol?",
        "Mi a különbség a Q = 50 kJ és a ΔH = −50 kJ/mol között?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.5 Termokémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "A reakcióhő fogalma, jele, mértékegysége." },
        { label: "Termokémia – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Exoterm/endoterm reakciók, energiaviszonyok." },
        { label: "Termokémiai számítás – SZTE, Kiss Tivadar", path: "helyi forrás (2.0: nem mellékelt)", covers: "Reakcióhő és anyagmennyiség kapcsolata." }
      ]
    },
    {
      id: "termokemia-l2",
      title: "Standard állapot, képződéshő és Hess-tétel",
      minutes: 28,
      objectives: [
        "Definiálni a standard állapotot és a standard képződéshőt.",
        "Kiszámítani a reakcióhőt képződéshőkből a ΣνΔHf° különbséggel.",
        "Hess-tétellel körfolyamatból hiányzó reakcióhőt meghatározni."
      ],
      prerequisites: ["termokemia-l1 – a ΔH jele és egysége", "Kémiai átalakulások – reakcióegyenlet"],
      html: `
        <p>A reakcióhő csak akkor hasonlítható össze különböző anyagok között, ha a körülményeket rögzítjük. A <b>standard állapot</b> (jelölése °) 25 °C (298 K) és 101 kPa nyomás (egyes táblázatok 100 kPa-t használnak):</p>
        <div class="step-list">
          <div>1. Gáz: tiszta gáz 101 kPa nyomáson.</div>
          <div>2. Folyadék: tiszta folyadék ugyanezen a nyomáson.</div>
          <div>3. Szilárd: a legstabilabb módosulat (pl. szénnél a grafit, nem a gyémánt).</div>
          <div>4. Oldat: 1 mol/dm³ koncentráció.</div>
          <div>5. <b>Elemek standard állapotban: ΔHf° = 0 kJ/mol.</b> Ez nem azt jelenti, hogy energiájuk zérus, hanem azt, hogy önmagukból nem keletkeznek.</div>
        </div>
        <p>A <b>standard képződéshő</b> (ΔHf°) annak a reakciónak a hője, amelyben az elemekből, standard állapotból <b>1 mol</b> vegyület keletkezik standard állapotban. Példa: C(grafit) + O₂(g) → CO₂(g), ΔHf° = −393,5 kJ/mol.</p>
        <div class="formula-block">ΔH°<sub>reakció</sub> = Σ ν · ΔHf°(termékek) − Σ ν · ΔHf°(reagensek)</div>
        <p>Itt a ν (nü) a rendezett egyenletben szereplő sztöchiometriai együttható. <b>Hess tétele</b> szerint a reakcióhő csak a kezdeti és a végső állapottól függ, nem pedig az útvonaltól: akkor is ugyanazt kapjuk, ha a reakciót több lépésre bontjuk.</p>
        <h4>Kidolgozott példa 1 – képződéshőkből</h4>
        <div class="step-list">
          <div><b>Adatok:</b> CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l). ΔHf°: CH₄ = −74,8; O₂ = 0; CO₂ = −393,5; H₂O(l) = −285,8 kJ/mol.</div>
          <div><b>Összefüggés:</b> ΔH° = ΣνΔHf°(termékek) − ΣνΔHf°(reagensek).</div>
          <div><b>Átrendezés:</b> [1·(−393,5) + 2·(−285,8)] − [1·(−74,8) + 2·0].</div>
          <div><b>Behelyettesítés:</b> (−393,5 − 571,6) − (−74,8) = −965,1 + 74,8.</div>
          <div><b>Mértékegység-ellenőrzés:</b> minden tag kJ/mol, a szorzatoké is kJ/mol. ✔</div>
          <div><b>Kerekítés:</b> ΔH° = −890,3 kJ/mol ≈ −890 kJ/mol.</div>
          <div><b>Értelmezés:</b> 1 mol metán leégetésekor 890,3 kJ hő adódik át a környezetnek; az égés exoterm.</div>
        </div>
        <h4>Kidolgozott példa 2 – Hess-tétel körfolyamattal</h4>
        <p>A CO(k) képződéshőjét keressük a következő adatokból: C(grafit) + O₂(g) → CO₂(g), ΔH₁ = −393,5 kJ/mol; CO(g) + ½O₂(g) → CO₂(g), ΔH₂ = −283,0 kJ/mol.</p>
        <div class="step-list">
          <div><b>Adatok:</b> ΔH₁ = −393,5 kJ/mol; ΔH₂ = −283,0 kJ/mol; keresett: C + ½O₂ → CO, ΔH₃.</div>
          <div><b>Összefüggés:</b> Hess szerint ΔH₁ = ΔH₃ + ΔH₂, mert a C + O₂ → CO₂ út felbontható C + ½O₂ → CO → CO₂-re.</div>
          <div><b>Átrendezés:</b> ΔH₃ = ΔH₁ − ΔH₂.</div>
          <div><b>Behelyettesítés:</b> ΔH₃ = −393,5 − (−283,0) = −393,5 + 283,0.</div>
          <div><b>Mértékegység-ellenőrzés:</b> kJ/mol − kJ/mol = kJ/mol. ✔</div>
          <div><b>Kerekítés:</b> ΔH₃ = −110,5 kJ/mol.</div>
          <div><b>Értelmezés:</b> ez a CO standard képződéshője: a szén részleges oxidációja kevesebb hőt ad, mint a teljes oxidáció.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a körfolyamatban a „visszafelé” írt reakció ΔH-ját nem változtatják meg előjelben. Ha egy lépést megfordítunk, a ΔH előjele is megfordul; ha egy lépést n-szer veszünk, a ΔH-t is n-szer vesszük.</div>
        <p><span class="badge badge-brand">EMELT</span> A követelmény emelt szinten kifejezetten megkívánja a „reakcióhőt, képződéshőt egyszerű körfolyamat segítségével” történő meghatározást, tehát nem elég a képlet betanulása: a körfolyamat rajzát is tudni kell értelmezni.</p>
      `,
      commonMistakes: [
        { mistake: "Az elemek ΔHf° értékét nem nullának veszik, hanem a kötési energiájuknak.", why: "A képződéshő definíció szerint az elemből önmagába történő átalakulás hője, ez 0 kJ/mol; a kötési energia egy másik mennyiség." },
        { mistake: "A képződéshők összeadásánál elfelejtik szorozni a 2 H₂O(l) együtthatójával.", why: "A ΔHf° 1 mol vegyületre vonatkozik, ezért a termékek összegében az együttható szorzóként jelenik meg." },
        { mistake: "Hess-tételnél a kivont reakciót nem fordítják meg.", why: "A megfordított reakció ΔH-je előjelesen ellentétes; ezt az összegzésnél figyelembe kell venni." }
      ],
      summary: [
        "Standard állapot: 25 °C, 101 kPa, 1 mol/dm³ oldat, legstabilabb módosulat.",
        "ΔHf°(elem, standard állapot) = 0 kJ/mol.",
        "ΔH° = ΣνΔHf°(termékek) − ΣνΔHf°(reagensek).",
        "Hess tétele: a reakcióhő útvonaltól független, csak a kezdeti és végső állapottól függ.",
        "A körfolyamatban a reakció megfordítása a ΔH előjelét is megfordítja."
      ],
      selfCheck: [
        "Mi a standard képződéshő definíciója?",
        "Miért 0 kJ/mol a ΔHf°(O₂, g)?",
        "Hogyan számoljuk ΔH°-t képződéshőkből?",
        "Hogyan kapjuk a C + ½O₂ → CO hőjét, ha ismerjük a C → CO₂ és a CO → CO₂ hőjét?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.5 Termokémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Képződéshő, Hess tétele, reakcióhő képződéshőkből." },
        { label: "Termokémiai számítás – SZTE, Kiss Tivadar", path: "helyi forrás (2.0: nem mellékelt)", covers: "Képződéshőből és körfolyamatból számolt reakcióhők." },
        { label: "Termokémia – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Standard állapot és Hess-tétel magyarázata." }
      ]
    },
    {
      id: "termokemia-l3",
      title: "Kötési energia, rácsenergia, Born–Haber-kör",
      minutes: 30,
      objectives: [
        "A kötési energiával becsülni a gázfázisú reakciók hőjét.",
        "Értelmezni a rácsenergia, ionizációs energia és elektronaffinitás fogalmát.",
        "Born–Haber-körben kiszámítani egy ionvegyület képződéshőjét vagy rácsenergiáját."
      ],
      prerequisites: ["termokemia-l2 – képződéshő és Hess-tétel", "Kémiai kötések – ionkötés és kristályrács"],
      html: `
        <p>A reakcióhő mikroszkopikus oka: a <b>kötések felbomlásához energiát kell befektetni</b> (endoterm lépés), az <b>új kötések keletkezésekor energia szabadul fel</b> (exoterm lépés).</p>
        <div class="formula-block">ΔH ≈ ΣD(bontott kötések) − ΣD(keletkező kötések)<br>ΔHf° = ΔH<sub>szubl</sub> + ½D + I₁ + E<sub>ea</sub> − U</div>
        <div class="step-list">
          <div>1. <b>Kötési energia (D):</b> egy mol adott kötés felbomlásához szükséges energia gázfázisban, kJ/mol-ban. Minél nagyobb, annál erősebb a kötés.</div>
          <div>2. <b>Ionizációs energia (I):</b> energia, amellyel egy gáz halmazállapotú atomról egy elektron leszakítható: Na(g) → Na⁺(g) + e⁻, I₁ = +496 kJ/mol.</div>
          <div>3. <b>Elektronaffinitás (E<sub>ea</sub>):</b> az az energiaváltozás, amikor egy gázatom elektronfelvesz: Cl(g) + e⁻ → Cl⁻(g), E<sub>ea</sub> = −349 kJ/mol. (Egyes táblázatok pozitív „felszabaduló energiaként” adják meg: ekkor a körfolyamatban előjelesen kell bevezetni.)</div>
          <div>4. <b>Rácsenergia (U):</b> az az energia, amely 1 mol ionrácsot a gáz halmazállapotú ionjaira bont szét (pozitív érték). A fordított folyamat, Na⁺(g) + Cl⁻(g) → NaCl(s), ennek ellentéte: −U.</div>
          <div>5. <b>Hidratációs energia:</b> az az energia, amely 1 mol gázion vízbe kerülésekor felszabadul; az oldódás hője a rácsenergia és a hidratációs energiák különbsége.</div>
        </div>
        <h4>Kidolgozott példa 1 – kötési energiákból</h4>
        <div class="step-list">
          <div><b>Adatok:</b> H₂(g) + Cl₂(g) → 2 HCl(g). D(H−H) = 436, D(Cl−Cl) = 243, D(H−Cl) = 431 kJ/mol.</div>
          <div><b>Összefüggés:</b> ΔH ≈ ΣD(bontott kötések) − ΣD(keletkező kötések).</div>
          <div><b>Átrendezés:</b> ΔH ≈ [D(H−H) + D(Cl−Cl)] − 2·D(H−Cl).</div>
          <div><b>Behelyettesítés:</b> ΔH ≈ (436 + 243) − 2·431 = 679 − 862.</div>
          <div><b>Mértékegység-ellenőrzés:</b> kJ/mol − kJ/mol = kJ/mol. ✔</div>
          <div><b>Kerekítés:</b> ΔH ≈ −183 kJ/mol.</div>
          <div><b>Értelmezés:</b> a reakció exoterm. A kísérleti érték 2·(−92,3) = −184,6 kJ/mol: az eltérés oka, hogy a kötési energiák <i>átlagos</i> értékek, és más molekulákban mérték őket.</div>
        </div>
        <h4>Kidolgozott példa 2 – Born–Haber-kör (NaCl)</h4>
        <p>Cél: ΔHf°(NaCl, s) meghatározása Na(s) + ½Cl₂(g) → NaCl(s). Adatok: szublimáció 108 kJ/mol; ½Cl₂ → Cl 121 kJ/mol; I₁(Na) = 496 kJ/mol; E<sub>ea</sub>(Cl) = −349 kJ/mol; U(NaCl) = 787 kJ/mol.</p>
        <div class="step-list">
          <div><b>Adatok és lépések:</b> Na(s) → Na(g) (+108); ½Cl₂(g) → Cl(g) (+121); Na(g) → Na⁺(g) + e⁻ (+496); Cl(g) + e⁻ → Cl⁻(g) (−349); Na⁺(g) + Cl⁻(g) → NaCl(s) (−787).</div>
          <div><b>Összefüggés:</b> Hess tétele alapján ΔHf° = ΔH<sub>szubl</sub> + ½D(Cl₂) + I₁ + E<sub>ea</sub> − U.</div>
          <div><b>Átrendezés:</b> rendezés után minden lépés előjelesen összeadódik.</div>
          <div><b>Behelyettesítés:</b> 108 + 121 + 496 − 349 − 787 = −411.</div>
          <div><b>Mértékegység-ellenőrzés:</b> valamennyi lépés kJ/mol-ban van, az összeg is kJ/mol. ✔</div>
          <div><b>Kerekítés:</b> ΔHf°(NaCl, s) ≈ −411 kJ/mol.</div>
          <div><b>Értelmezés:</b> a képződés összességében exoterm, bár két lépés (szublimáció, ionizáció) is energiát igényel; a rácsenergia nagysága ellensúlyozza őket.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a rácsenergia előjele. Ha az adatlap „rácsenergia: 787 kJ/mol”-t ír, az leggyakrabban a <i>szétbontáshoz</i> szükséges pozitív érték; a körfolyamatban az ionokból történő kristályosodáshoz −787-et kell használni. Mindig ellenőrizd a táblázat definícióját!</div>
        <p><span class="badge badge-brand">EMELT</span> A hivatalos követelmény emelt szintjén a hidratációs energia is megjelenik: egy ionvegyület oldódásának hője ΔH<sub>old</sub> = −U + ΔH<sub>hidr</sub>(kation) + ΔH<sub>hidr</sub>(anion). A kisebb ionok erősebben hidratálódnak, de a rácsenergiájuk is nagyobb – ezért pl. a LiF és CsI oldódási hője nem egyértelműen növekszik.</p>
        <div class="callout"><b>Szerkezet–tulajdonság kapcsolat:</b> minél kisebb az ionok sugara és minél nagyobb a töltésük, annál nagyobb a rácsenergia, és annál magasabb az olvadáspont. Ezért olvad MgO (U ≈ 3795 kJ/mol) sokkal magasabb hőmérsékleten, mint NaCl (U ≈ 787 kJ/mol).</div>
      `,
      commonMistakes: [
        { mistake: "A kötési energiákat összeadják, de nem vonják ki a keletkező kötések energiáját.", why: "A bontás energiát igényel (+), a kötésképzés energiát ad le (−): ΔH ≈ bontott − keletkezett." },
        { mistake: "Az elektronaffinitást mindenképpen pozitívnak veszik.", why: "A legtöbb nemfém esetén az elektronfelvétel exoterm, ezért a körfolyamatban negatív előjellel szerepel (ha a táblázat a felszabaduló energiát adja meg, át kell váltani előjelet)." },
        { mistake: "Összekeverik a rácsenergiát a kötési energiával.", why: "A kötési energia egy kovalens kötésre, a rácsenergia egy egész ionrács 1 moljának szétbontására vonatkozik." }
      ],
      summary: [
        "ΔH ≈ ΣD(bontott) − ΣD(keletkezett); a kötési energiák átlagos gázfázisú értékek.",
        "Ionizációs energia: elektron levétel (pozitív); elektronaffinitás: elektronfelvétel (általában negatív).",
        "A rácsenergia az ionrács szétbontásához szükséges energia; kristályosodáskor −U jelenik meg.",
        "A Born–Haber-kör a Hess-tétel egy alkalmazása: a lépések előjelesen összeadódnak.",
        "Kis ionok, nagy töltések → nagy rácsenergia → magas olvadáspont."
      ],
      selfCheck: [
        "Miért csak közelítő a kötési energiákból számolt ΔH?",
        "Melyik lépés endoterm a NaCl Born–Haber-körében?",
        "Mit jelent a rácsenergia, és milyen előjellel szerepel a kristályosodáskor?",
        "Hogyan függ a rácsenergia az ionok sugarától?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.5 Termokémia (emelt)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kötési energia, rácsenergia, hidratációs energia, ionizációs energia, elektronaffinitás; körfolyamat." },
        { label: "Termokémia – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Born–Haber-kör és rácsenergia." },
        { label: "Kémiai kötések – BME, Rapi Zsolt", path: "helyi forrás (2.0: nem mellékelt)", covers: "Rácsenergia és olvadáspont összefüggése." }
      ]
    },
    {
      id: "termokemia-l4",
      title: "Kalorimetria, fajhő és hőmérleg",
      minutes: 26,
      objectives: [
        "Használni a Q = m·c·ΔT összefüggést és a fajhő fogalmát.",
        "Kalorimetriai mérésből reakcióhőt számolni anyagmennyiségekre vonatkoztatva.",
        "Felismerni a hőveszteség és a kaloriméter hőkapacitásának hatását."
      ],
      prerequisites: ["termokemia-l1 – reakcióhő és ΔH", "Anyagmennyiség – n = m/M, n = c·V", "Oldatok – molkoncentráció"],
      html: `
        <p>A <b>kalorimetria</b> a hő mérése hőmérsékletváltozás útján. A kaloriméter szigetelt edény, benne ismert tömegű víz vagy oldat. A felvett hő:</p>
        <div class="formula-block">Q = m · c · ΔT &nbsp;&nbsp;&nbsp; ΔT = T<sub>végső</sub> − T<sub>kezdő</sub></div>
        <p>A <b>fajhő</b> (c) az a hőmennyiség, amely 1 g anyag hőmérsékletét 1 K-rel (1 °C-kal) emeli; egysége J/(g·K). Vízre c = 4,18 J/(g·K). A hűtőszekrényben, fürdőben is ez az érték magyarázza, hogy a víz sok hőt képes tárolni.</p>
        <div class="step-list">
          <div>1. A hőmérsékletváltozásból számoljuk a víz (vagy oldat) által felvett hőt: Q<sub>oldat</sub> = m·c·ΔT.</div>
          <div>2. Ha a kaloriméter maga is hőt vesz fel, hőkapacitásával C<sub>kal</sub> számolunk: Q<sub>összes</sub> = m·c·ΔT + C<sub>kal</sub>·ΔT.</div>
          <div>3. A reakcióhő előjele: a környezet (oldat) által felvett hő Q<sub>oldat</sub> = −Q<sub>rendszer</sub>.</div>
          <div>4. A reakcióhőt anyagmennyiségekre vonatkoztatjuk: ΔH = Q<sub>rendszer</sub>/n = −Q<sub>oldat</sub>/n.</div>
          <div>5. Oldatoknál a tömegét gyakran a sűrűségből becsülik: m = ρ·V, híg vizes oldatra ρ ≈ 1,00 g/cm³.</div>
        </div>
        <h4>Kidolgozott példa – semlegesítési hő</h4>
        <div class="step-list">
          <div><b>Adatok:</b> 50,0 cm³ 1,00 M HCl + 50,0 cm³ 1,00 M NaOH; ρ ≈ 1,00 g/cm³; c = 4,18 J/(g·K); T<sub>kezdő</sub> = 20,0 °C; T<sub>végső</sub> = 26,5 °C.</div>
          <div><b>Összefüggés:</b> Q = m·c·ΔT, majd ΔH = −Q/n(H₂O).</div>
          <div><b>Átrendezés:</b> m = ρ·(V<sub>sav</sub> + V<sub>lúg</sub>); n(H₂O) = c<sub>HCl</sub>·V<sub>HCl</sub> (1:1 arány).</div>
          <div><b>Behelyettesítés:</b> m = 1,00·(50,0 + 50,0) = 100 g; ΔT = 6,5 K; Q = 100 · 4,18 · 6,5 = 2717 J = 2,717 kJ; n = 1,00 · 0,0500 = 0,0500 mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> g·J/(g·K)·K = J; kJ/mol adja a reakcióhőt. ✔</div>
          <div><b>Kerekítés:</b> ΔH = −2,717/0,0500 = −54,3 kJ/mol ≈ −54 kJ/mol.</div>
          <div><b>Értelmezés:</b> a reakció exoterm. Az irodalmi érték −57,3 kJ/mol; a különbséget a hőveszteség és az, hogy a kaloriméter edénye is elnyel hőt, magyarázza.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a ΔT-t °C-ban számolják, de a hőmérsékletet nem változtatják át kelvinre a pV = nRT-számításnál. A <i>különbség</i> °C-ban és K-ben ugyanakkora, de az <i>abszolút</i> hőmérsékletet mindig K-ben kell behelyettesíteni (T/K = t/°C + 273,15).</div>
        <p><span class="badge badge-brand">EMELT</span> Több lépéses hőmérlegnél a hőtömegegyenlet: ΣQ = 0, azaz Q<sub>reakció</sub> + Q<sub>oldat</sub> + Q<sub>kaloriméter</sub> = 0. Ha jég olvad vagy gáz keletkezik, a halmazállapot-változás hőjét is be kell vonni (pl. Q = n·ΔH<sub>olv</sub>).</p>
        <div class="callout"><b>Kapcsolódás:</b> a térfogatot dm³-re, a koncentrációt mol/dm³-re kell váltani az <a href="#/tananyag/oldatok">oldatok</a> leckéjében tanultak szerint; a gáz térfogatából anyagmennyiséget a <a href="#/tananyag/gazok">gázok</a> leckéje alapján számolunk.</div>
      `,
      commonMistakes: [
        { mistake: "A Q = m·c·ΔT-ben a m-t a reagáló só tömegének veszik.", why: "A m a hőt felvevő közeg tömege: vízé vagy a teljes oldaté (ρ·V), nem az oldott anyagé." },
        { mistake: "A kalorimetriai hőt pozitív ΔH-ként írják exoterm reakcióra.", why: "Az oldat hőmérséklete emelkedik (Q_oldat > 0), tehát a rendszer hőt ad le: ΔH < 0." },
        { mistake: "A hőmérsékletet °C-ban helyettesítik be a pV = nRT-be.", why: "Az ideális gáz egyenletében a hőmérséklet abszolút, kelvinben értendő." }
      ],
      summary: [
        "Q = m·c·ΔT, ahol c(víz) = 4,18 J/(g·K).",
        "A hőmérséklet-emelkedésből számolt Q a környezet által felvett hő.",
        "ΔH = −Q/n a rendszerre vonatkoztatva; exoterm reakciónál negatív.",
        "A kaloriméter hőkapacitása és a hőveszteség torzítja a mérést.",
        "A hőmérséklet-különbség °C és K egységben azonos nagyságú."
      ],
      selfCheck: [
        "Mekkora hő emeli 200 g víz hőmérsékletét 20,0 °C-ról 25,0 °C-ra?",
        "Miért negatív a ΔH, ha a kaloriméterben emelkedik a hőmérséklet?",
        "Honnan számoljuk az oldat tömegét, ha csak térfogat adott?",
        "Milyen hibát okoz, ha a kaloriméter hőkapacitását elhanyagoljuk?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.5 Termokémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kalorimetria, fajhő, hőmennyiség a középszintű követelményben." },
        { label: "Termokémiai számítás – SZTE, Kiss Tivadar", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kalorimetriai példák." },
        { label: "Termokémia – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Hőmérleg és hőkapacitás." }
      ]
    },
    {
      id: "termokemia-l5",
      title: "Energiadiagram, aktiválási energia, katalizátor",
      minutes: 22,
      objectives: [
        "Leolvasni az energiadiagramról a ΔH-t és az aktiválási energiát.",
        "Összefüggést találni az előre és visszafelé menő aktiválási energia és a ΔH között.",
        "Magyarázni, hogyan csökkenti a katalizátor az aktiválási energiát a hozam változtatása nélkül."
      ],
      prerequisites: ["termokemia-l1 – exoterm/endoterm", "Reakciókinetika – reakciósebesség", "Kémiai egyensúly – katalizátor szerepe (későbbi téma)"],
      html: `
        <p>Az <b>energiadiagram</b> a reakció során végigmenő energiaszintet mutatja a reakciókoordináta függvényében. A görbe csúcsa az <b>átmeneti állapot</b>, nem pedig egy izolálható vegyület.</p>
        <div class="formula-block">E<sub>a</sub>(előre) = E(átmeneti állapot) − E(reagensek)<br>E<sub>a</sub>(vissza) = E(átmeneti állapot) − E(termékek)<br>ΔH = E<sub>a</sub>(előre) − E<sub>a</sub>(vissza)</div>
        <div class="step-list">
          <div>1. Exoterm reakciónál a termékek szintje <i>lejjebb</i> van: ΔH &lt; 0, tehát E<sub>a</sub>(vissza) &gt; E<sub>a</sub>(előre).</div>
          <div>2. Endoterm reakciónál a termékek szintje <i>feljebb</i> van: ΔH &gt; 0, tehát E<sub>a</sub>(előre) &gt; E<sub>a</sub>(vissza).</div>
          <div>3. Az <b>aktiválási energia</b> (E<sub>a</sub>) az a minimális energia, amelyet a részecskéknek a reakció megindításához be kell szerezniük. Minél kisebb, annál több részecske képes reagálni adott hőmérsékleten, annál gyorsabb a reakció.</div>
          <div>4. A <b>katalizátor</b> egy másik (alacsonyabb energiájú) reakcióútvonalat biztosít. Csökkenti E<sub>a</sub>-t, de <b>nem változtatja meg a reagensek és termékek energiaszintjét</b>, így a ΔH-t és az egyensúlyi helyzetet sem.</div>
          <div>5. A hőmérséklet növelése megnöveli a megfelelő energiájú ütközések arányát (Arrhenius: k = A·e<sup>−E<sub>a</sub>/(RT)</sup>), ezért gyorsít; a katalizátor ellenben E<sub>a</sub>-t csökkenti.</div>
        </div>
        <h4>Kidolgozott példa – aktiválási energia leolvasása</h4>
        <div class="step-list">
          <div><b>Adatok:</b> egy exoterm reakció ΔH = −100 kJ/mol; a visszafelé menő reakció aktiválási energiája E<sub>a</sub>(vissza) = 180 kJ/mol.</div>
          <div><b>Összefüggés:</b> ΔH = E<sub>a</sub>(előre) − E<sub>a</sub>(vissza).</div>
          <div><b>Átrendezés:</b> E<sub>a</sub>(előre) = ΔH + E<sub>a</sub>(vissza).</div>
          <div><b>Behelyettesítés:</b> E<sub>a</sub>(előre) = −100 + 180 = 80.</div>
          <div><b>Mértékegység-ellenőrzés:</b> kJ/mol + kJ/mol = kJ/mol. ✔</div>
          <div><b>Kerekítés:</b> E<sub>a</sub>(előre) = 80 kJ/mol.</div>
          <div><b>Értelmezés:</b> az átmeneti állapot 80 kJ/mol-lal a reagensek felett, 180 kJ/mol-lal a termékek felett van; a katalizátor mindkét értéket csökkentheti, de a −100 kJ/mol-os különbséget nem.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> azt állítani, hogy a katalizátor „növeli a hozamot”. Valójában a katalizátor gyorsítja az egyensúly beállását, de az egyensúlyi koncentrációkat nem változtatja meg; ugyanúgy hat az előre és a visszafelé menő reakcióra. Ugyanígy nem változtatja a ΔH-t sem.</div>
        <p><span class="badge badge-brand">EMELT</span> <b>Emelt szinten túl:</b> két hőmérsékleten mért sebességi állandókból az Arrhenius-egyenlet rendezésével az aktiválási energia is meghatározható: ln(k₂/k₁) = (E<sub>a</sub>/R)·(1/T₁ − 1/T₂), ahol R = 8,314 J/(mol·K). A hőmérsékletet itt is kelvinben kell megadni.</p>
        <div class="callout"><b>Kapcsolódás:</b> a katalizátor egyensúlyra gyakorolt hatását a <a href="#/tananyag/egyensuly">Kémiai egyensúly</a> leckében újra tárgyaljuk; a redoxi katalízis példái a <a href="#/tananyag/kemiai-valtozasok">Kémiai átalakulások</a> témakörhöz kapcsolódnak.</div>
      `,
      commonMistakes: [
        { mistake: "Az átmeneti állapotot azonosítják egy közbenső termékkel.", why: "A közbenső termék egy lokális energiaminimum, izolálható; az átmeneti állapot a görbe maximuma, nem izolálható." },
        { mistake: "A katalizátortól azt várják, hogy csökkentse a ΔH-t.", why: "A katalizátor nem módosítja a reagensek és termékek energiáját, csak az átmeneti állapotét; a ΔH változatlan." },
        { mistake: "A hőmérséklet emelését és a katalizátort ugyanolyan mechanizmusnak tartják.", why: "A hőmérséklet a részecskék energiáját növeli, a katalizátor az aktiválási energiát csökkenti." }
      ],
      summary: [
        "Az energiadiagram csúcsa az átmeneti állapot; E<sub>a</sub> a reagensektől mért energiakülönbség.",
        "ΔH = E<sub>a</sub>(előre) − E<sub>a</sub>(vissza).",
        "Exoterm reakciónál a visszafelé menő aktiválási energia a nagyobb.",
        "A katalizátor alacsonyabb energiájú útvonalat nyit: gyorsít, de ΔH-t és egyensúlyt nem változtat.",
        "A hőmérséklet növelése az Arrhenius-összefüggés szerint gyorsít."
      ],
      selfCheck: [
        "Hol van az átmeneti állapot az energiadiagramon?",
        "Hogyan számolható az E<sub>a</sub>(előre) a ΔH és E<sub>a</sub>(vissza) ismeretében?",
        "Miben különbözik a katalizátor és a hőmérséklet hatása?",
        "Miért nem változtatja meg a katalizátor az egyensúlyi hozamot?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 4.5 Termokémia / kémiai átalakulások", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aktiválási energia, katalizátor, exoterm–endoterm reakció." },
        { label: "Reakciókinetika – SE, Csicsák Dóra", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aktiválási energia, Arrhenius-egyenlet, katalizátor." },
        { label: "Termokémia – BME, Hornyánszky Gábor", path: "helyi forrás (2.0: nem mellékelt)", covers: "Energiadiagram értelmezése." }
      ]
    }
  ],
  examTips: [
    "A ΔH előjelét mindig a rendszer szemszögéből add meg: exoterm → negatív, endoterm → pozitív.",
    "A kJ/mol a rendezett reakcióegyenletre vonatkozik; együttható szorzásakor a ΔH-t is szorozd.",
    "Képződéshőből: termékek összege mínusz reagensek összege – előbb rendezd az egyenletet!",
    "Körfolyamatban a megfordított lépés ΔH-je előjelet vált, a megszorzott lépésé pedig szorzót kap.",
    "A kalorimetrában a Q = m·c·ΔT a környezet hője; a reakcióhő ennek ellentéte: ΔH = −Q/n.",
    "A hőmérséklet-különbség °C-ban és K-ben megegyezik, de az abszolút T-t mindig K-ben használd (pV = nRT, Arrhenius).",
    "A katalizátor nem változtat ΔH-t, E<sub>a</sub>-t viszont igen – ezt a vizsga gyakran kifejezetten kérdezi.",
    "A hivatalos követelmény 96500 C/mol-t ír Faraday-állandóra; a pontosabb 96485 C/mol. Ha a feladat ad értéket, azt használd."
  ],
  keyTerms: [
    { term: "reakcióhő (ΔH)", def: "Állandó nyomáson a rendszer által felvett vagy leadott hő, kJ/mol-ban; exotermre negatív, endotermre pozitív." },
    { term: "exoterm reakció", def: "Olyan reakció, amely hőt ad le a környezetnek; ΔH < 0." },
    { term: "endoterm reakció", def: "Olyan reakció, amely hőt vesz fel a környezettől; ΔH > 0." },
    { term: "standard állapot", def: "25 °C, 101 kPa nyomás, tiszta anyag, illetve 1 mol/dm³ oldat; jele a felső °." },
    { term: "standard képződéshő (ΔHf°)", def: "Az elemekből 1 mol vegyületet létrehozó reakció hője standard körülmények között." },
    { term: "Hess tétele", def: "A reakcióhő független az útvonaltól, csak a kiindulási és végállapottól függ." },
    { term: "kötési energia (D)", def: "Egy mol adott kötés gázfázisú felbomlásának energiája, kJ/mol." },
    { term: "ionizációs energia", def: "Egy gázatomról egy elektron eltávolításának energiája, pozitív érték." },
    { term: "elektronaffinitás", def: "Gázatom elektronfelvételének energiaváltozása; nemfémeknél többnyire negatív." },
    { term: "rácsenergia (U)", def: "Egy mol ionrács gázionokra bontásához szükséges energia; a kristályosodásé −U." },
    { term: "hidratációs energia", def: "Egy mol gázion vízbe kerülésekor felszabaduló energia." },
    { term: "Born–Haber-kör", def: "Az ionvegyület képződését elemekből energialépésekre bontó körfolyamat." },
    { term: "fajhő (c)", def: "1 g anyag 1 K-es hőmérséklet-emelkedéséhez szükséges hő, J/(g·K); vízre 4,18." },
    { term: "kalorimetria", def: "Hőmennyiségek mérése hőmérsékletváltozásból, Q = m·c·ΔT alapján." },
    { term: "aktiválási energia (Ea)", def: "A reakció megindításához szükséges minimális energia; a katalizátor csökkenti." }
  ],
  flashcards: [
    { id: "tk-01", q: "Mi a reakcióhő jele és mértékegysége?", a: "ΔH, kJ/mol. Exotermre negatív, endotermre pozitív." },
    { id: "tk-02", q: "Miért negatív az exoterm reakció ΔH-je?", a: "Mert a rendszer hőt ad le, ezért a saját entalpiája csökken: H(termékek) < H(reagensek)." },
    { id: "tk-03", q: "Mi a standard képződéshő?", a: "Az elemekből 1 mol vegyületet létrehozó reakció hője 25 °C-on, 101 kPa-on." },
    { id: "tk-04", q: "Mennyi egy elem standard képződéshője?", a: "0 kJ/mol." },
    { id: "tk-05", q: "Írd fel a képződéshőkből számolt reakcióhő képletét!", a: "ΔH° = ΣνΔHf°(termékek) − ΣνΔHf°(reagensek)." },
    { id: "tk-06", q: "Mit mond ki Hess tétele?", a: "A reakcióhő nem függ az útvonaltól, csak a kezdeti és a végső állapottól." },
    { id: "tk-07", q: "Hogyan számoljuk kötési energiákból a ΔH-t?", a: "ΔH ≈ ΣD(bontott kötések) − ΣD(keletkező kötések)." },
    { id: "tk-08", q: "Mi az ionizációs energia?", a: "Egy gázatomról egy elektron leszakításának energiája, pozitív érték." },
    { id: "tk-09", q: "Milyen előjellel szerepel a rácsenergia a kristályosodásnál?", a: "Negatívval: Na⁺(g) + Cl⁻(g) → NaCl(s), ΔH = −U." },
    { id: "tk-10", q: "Mi a kalorimetria alapösszefüggése?", a: "Q = m·c·ΔT." },
    { id: "tk-11", q: "Mekkora a víz fajhője?", a: "4,18 J/(g·K)." },
    { id: "tk-12", q: "Hogyan jutunk kalorimetriai mérésből a reakcióhőhöz?", a: "ΔH = −Q/n, ahol Q a környezet által felvett hő, n a reagált anyagmennyiség." },
    { id: "tk-13", q: "Mi az energiadiagram csúcsa?", a: "Az átmeneti állapot." },
    { id: "tk-14", q: "Hogyan függ össze ΔH az aktiválási energiákkal?", a: "ΔH = Ea(előre) − Ea(vissza)." },
    { id: "tk-15", q: "Mit változtat meg a katalizátor?", a: "Csökkenti az aktiválási energiát és gyorsít; ΔH-t és az egyensúlyt nem változtatja." },
    { id: "tk-16", q: "Milyen egységben mérjük a hőmérsékletet a pV = nRT-ben?", a: "Kelvinben: T/K = t/°C + 273,15." }
  ],
  experiments: [
    {
      id: "tk-exp1",
      title: "Endoterm reakció otthoni hőmérése",
      goal: "A hőmérséklet-csökkenés mérése szódabikarbóna és ecetsav reakciójánál; a Q = m·c·ΔT gyakorlása.",
      tools: "Digitális hőmérő, mérleg, főzőpohár, 50 cm³ ecetsav (10%-os), 5,0 g szódabikarbóna (NaHCO₃), víz, védőszemüveg.",
      steps: [
        "Mérjünk 50 g-ot (≈50 cm³) az ecetsavból a főzőpohárba, és jegyezzük fel a kezdeti hőmérsékletet.",
        "Adjunk hozzá 5,0 g szódabikarbónát, és kevergetve figyeljük a hőmérőt.",
        "Jegyezzük fel a legalacsonyabb elért hőmérsékletet.",
        "Számoljuk ki a hőfelvételt: Q = m·c·ΔT, c ≈ 4,2 J/(g·K).",
        "Hasonlítsuk össze a mért értéket a reakció várható endoterm jellegével."
      ],
      observation: "Pezsgés (CO₂ fejlődik), és a hőmérséklet néhány fokkal csökken.",
      explanation: "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂. A reakció hőt von ki az oldatból, ezért ΔT < 0, Q_oldat < 0, a reakció endoterm (ΔH > 0).",
      equation: "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂; Q = m·c·ΔT",
      variables: "Független: a szódabikarbóna mennyisége; függő: a hőmérséklet-változás (ΔT); kontrollált: az ecetsav tömege és a kezdeti hőmérséklet.",
      control: "Vakpróba: ugyanakkora mennyiségű ecetsav hozzáadása vízhez, reakció nélkül – így kiszűrhető a környezeti hőátadás.",
      level: "otthon",
      reqLink: "4.5 Termokémia – exoterm és endoterm reakció, kalorimetria",
      safety: "Védőszemüveg ajánlott; az ecetsavat ne öntsük bőrre vagy szembe. A kísérletet csak híg (10%-os) ecetsavval végezzük, erősebb savat otthon ne használjunk.",
      video: { search: "szódabikarbóna ecetsav endoterm reakció hőmérséklet kísérlet" }
    },
    {
      id: "tk-exp2",
      title: "Semlegesítési hő mérése kaloriméterben",
      goal: "Erős sav és erős bázis reakcióhőjének meghatározása hőmérséklet-emelkedésből.",
      tools: "Kaloriméter (vagy kettős főzőpohár), hőmérő, mérőhenger, 50,0 cm³ 1,00 M HCl, 50,0 cm³ 1,00 M NaOH, védőszemüveg, kesztyű.",
      steps: [
        "A kaloriméterbe mérjük az 50,0 cm³ HCl-oldatot, és mérjük a hőmérsékletet.",
        "Adjuk hozzá az 50,0 cm³ NaOH-oldatot (azonos kezdeti hőmérsékleten), és rögtön keverjük.",
        "Jegyezzük fel a maximális hőmérsékletet.",
        "Számoljuk Q = m·c·ΔT-vel a felvett hőt (m ≈ 100 g, c = 4,18 J/(g·K)).",
        "Számoljuk ΔH = −Q/n(H₂O)-vel a semlegesítés hőjét, és hasonlítsuk az irodalmi −57,3 kJ/mol értékhez."
      ],
      observation: "A hőmérséklet gyorsan emelkedik, majd lassan csökkenni kezd a hőveszteség miatt.",
      explanation: "H⁺ + OH⁻ → H₂O; a vízkötés keletkezése exoterm. A mért érték abszolút értéke általában kisebb az irodalminál, mert a kaloriméter fal is elnyel hőt, és hő távozik a környezetbe.",
      equation: "HCl + NaOH → NaCl + H₂O; Q = m·c·ΔT; ΔH = −Q/n",
      variables: "Független: a sav és a lúg koncentrációja; függő: ΔT; kontrollált: térfogatok, kezdeti hőmérséklet, kaloriméter.",
      control: "Ugyanakkora térfogatú víz összekeverése vízzel azonos körülmények között.",
      level: "labor",
      reqLink: "4.5 Termokémia – reakcióhő, kalorimetria",
      safety: "Tömény sav és lúg csak tanár felügyeletével! Védőszemüveg, kesztyű kötelező, az oldatokat ne engedjük a bőrre vagy szembe.",
      video: { search: "semlegesítési hő mérése kaloriméter HCl NaOH" }
    },
    {
      id: "tk-exp3",
      title: "Égési hő mérése – bemutató kaloriméterrel",
      goal: "Egy éghető anyag égési hőjének becslése víz felmelegítéséből.",
      tools: "Bombakaloriméter vagy égővel szerelt kaloriméterpalást, metán-/butánégnő, hőmérő, mérleg, víz, védőfelszerelés.",
      steps: [
        "Ismert tömegű vizet (pl. 500 g) helyezünk a kaloriméterpalástba.",
        "Ismert tömegű tüzelőanyagot elégetünk a víz alatt vezetett láng felett.",
        "Mérjük a hőmérséklet-emelkedést, majd számoljuk Q = m·c·ΔT-t.",
        "A tüzelőanyag anyagmennyiségéből számoljuk ΔH = −Q/n értéket."
      ],
      observation: "A víz hőmérséklete emelkedik; a mért hő kisebb, mint a táblázati égési hő a jelentős hőveszteség miatt.",
      explanation: "A metán égése exoterm: CH₄ + 2O₂ → CO₂ + 2H₂O, ΔH ≈ −890 kJ/mol. A kísérleti eltérést a hőveszteség, a tökéletlen égés és a korom okozza.",
      equation: "CH₄ + 2O₂ → CO₂ + 2H₂O; Q = m·c·ΔT",
      variables: "Független: az elégetett tüzelőanyag tömege; függő: ΔT; kontrollált: a víz tömege, a környezeti hőmérséklet.",
      control: "Vakmérés égés nélkül ugyanakkora ideig a környezeti hőátadás mérésére.",
      level: "bemutato",
      reqLink: "4.5 Termokémia – reakcióhő és kalorimetria",
      safety: "Bemutató – otthon nem végezhető! Nyílt láng, éghető gáz és forró víz; csak tanár felügyeletével, tűzálló alapon, védőszemüveggel. Otthoni kivitelezése tilos.",
      video: { search: "égési hő mérése bombakaloriméter bemutató" }
    }
  ],
  practice: [
    {
      id: "tk-p1", type: "mcq",
      q: "Melyik állítás igaz az exoterm reakcióra?",
      options: ["ΔH > 0, a rendszer hőt vesz fel", "ΔH < 0, a rendszer hőt ad le", "ΔH = 0, nincs hőcsere", "A ΔH mindig +890 kJ/mol"],
      correct: 1,
      explain: "Az exoterm reakcióban a termékek energiaszintje alacsonyabb, a rendszer hőt ad le a környezetnek, ezért ΔH < 0.",
      retry: "Gondolj a rendszer energiájának változására: nő vagy csökken?"
    },
    {
      id: "tk-p2", type: "numeric",
      q: "Mekkora a 2 H₂(g) + O₂(g) → 2 H₂O(l) reakció standard reakcióhője? ΔHf°(H₂O, l) = −285,8 kJ/mol, ΔHf°(H₂) = ΔHf°(O₂) = 0 kJ/mol.",
      answer: -571.6, unit: "kJ/mol", tolerance: 0.5,
      steps: [
        "1. Adatok: ΔHf°(H₂O(l)) = −285,8 kJ/mol; ΔHf°(H₂) = 0; ΔHf°(O₂) = 0; együtthatók: 2, 1, 2.",
        "2. Összefüggés: ΔH° = ΣνΔHf°(termékek) − ΣνΔHf°(reagensek).",
        "3. Átrendezés: ΔH° = 2·(−285,8) − [2·0 + 1·0].",
        "4. Behelyettesítés: ΔH° = −571,6 − 0.",
        "5. Mértékegység-ellenőrzés: (kJ/mol)·dimenzionálatlan együttható = kJ/mol. ✔",
        "6. Kerekítés: −571,6 kJ/mol (egy tizedes jegy).",
        "7. Értelmezés: a vízképződés exoterm; 2 mol vízre 571,6 kJ hő szabadul fel."
      ],
      explain: "A képződéshőt mindig az együtthatóval szorozzuk; a két mol víz összesen 571,6 kJ hőt jelent.",
      retry: "Nem felejtetted el a 2-es szorzót a termékeknél?"
    },
    {
      id: "tk-p3", type: "numeric",
      q: "C(grafit) + O₂(g) → CO₂(g): ΔH = −393,5 kJ/mol; CO(g) + ½O₂(g) → CO₂(g): ΔH = −283,0 kJ/mol. Mekkora a C(grafit) + ½O₂(g) → CO(g) reakcióhője?",
      answer: -110.5, unit: "kJ/mol", tolerance: 0.5,
      steps: [
        "1. Adatok: ΔH₁ = −393,5 kJ/mol (C→CO₂); ΔH₂ = −283,0 kJ/mol (CO→CO₂).",
        "2. Összefüggés (Hess): ΔH₁ = ΔH₃ + ΔH₂, ahol ΔH₃ a keresett C→CO lépés.",
        "3. Átrendezés: ΔH₃ = ΔH₁ − ΔH₂.",
        "4. Behelyettesítés: ΔH₃ = −393,5 − (−283,0) = −393,5 + 283,0.",
        "5. Mértékegység-ellenőrzés: kJ/mol − kJ/mol = kJ/mol. ✔",
        "6. Kerekítés: −110,5 kJ/mol.",
        "7. Értelmezés: ez a CO standard képződéshője; a részleges oxidáció kevesebb hővel jár, mint a teljes."
      ],
      explain: "A C→CO₂ út felbontható C→CO→CO₂-re, így a hiányzó lépés a különbség.",
      retry: "Rajzold meg a körfolyamatot, és figyeld a kivonandó reakció előjelét!"
    },
    {
      id: "tk-p4", type: "numeric",
      q: "Becsüljük a H₂(g) + Br₂(g) → 2 HBr(g) reakcióhőjét! D(H−H) = 436 kJ/mol, D(Br−Br) = 193 kJ/mol, D(H−Br) = 366 kJ/mol.",
      answer: -103, unit: "kJ/mol", tolerance: 2,
      steps: [
        "1. Adatok: bontott kötések: 1 H−H (436), 1 Br−Br (193); keletkező: 2 H−Br (366) kJ/mol.",
        "2. Összefüggés: ΔH ≈ ΣD(bontott) − ΣD(keletkezett).",
        "3. Átrendezés: ΔH ≈ D(H−H) + D(Br−Br) − 2·D(H−Br).",
        "4. Behelyettesítés: ΔH ≈ (436 + 193) − 2·366 = 629 − 732.",
        "5. Mértékegység-ellenőrzés: kJ/mol − kJ/mol = kJ/mol. ✔",
        "6. Kerekítés: −103 kJ/mol (a kötési energiák átlagos értékek, 2–3 kJ a bizonytalanság).",
        "7. Értelmezés: a reakció közelítőleg −103 kJ/mol, azaz exoterm; a kísérleti értéktől kissé eltérhet."
      ],
      explain: "A kötési energiákból számolt érték mindig közelítés, mert az átlagos kötési energiákat különböző molekulákból származtatják.",
      retry: "A keletkező kötések energiáját ki kell vonni, nem hozzáadni."
    },
    {
      id: "tk-p5", type: "numeric",
      q: "Born–Haber-körből számoljuk KCl(s) képződéshőjét! Adatok: K(s)→K(g) 89 kJ/mol; ½Cl₂→Cl 121 kJ/mol; I₁(K) = 419 kJ/mol; Eea(Cl) = −349 kJ/mol; U(KCl) = 715 kJ/mol.",
      answer: -435, unit: "kJ/mol", tolerance: 3,
      steps: [
        "1. Adatok: +89 (szublimáció), +121 (disszociáció), +419 (ionizáció), −349 (elektronaffinitás), −715 (kristályosodás) kJ/mol.",
        "2. Összefüggés (Hess): ΔHf° = ΔHszubl + ½D + I₁ + Eea − U.",
        "3. Átrendezés: mind az öt lépés előjelesen összeadódik.",
        "4. Behelyettesítés: 89 + 121 + 419 − 349 − 715 = −435.",
        "5. Mértékegység-ellenőrzés: valamennyi tag kJ/mol. ✔",
        "6. Kerekítés: −435 kJ/mol (a megadott adatok pontossága szerint).",
        "7. Értelmezés: a KCl képződése exoterm; a rácsenergia fedezi a szublimáció és ionizáció költségét."
      ],
      explain: "A rácsenergiát negatív előjellel vegyük figyelembe, mert az ionokból kristály keletkezik.",
      retry: "Ellenőrizd az elektronaffinitás és a rácsenergia előjelét!"
    },
    {
      id: "tk-p6", type: "numeric",
      q: "Egy kaloriméterben 250 g vizet 20,0 °C-ról 28,0 °C-ra melegít egy reakció. c(víz) = 4,18 J/(g·K). Mekkora hőt vett fel a víz kJ-ben?",
      answer: 8.36, unit: "kJ", tolerance: 0.05,
      steps: [
        "1. Adatok: m = 250 g; c = 4,18 J/(g·K); T₁ = 20,0 °C; T₂ = 28,0 °C.",
        "2. Összefüggés: Q = m·c·ΔT.",
        "3. Átrendezés: ΔT = T₂ − T₁ = 28,0 − 20,0 = 8,0 K.",
        "4. Behelyettesítés: Q = 250 · 4,18 · 8,0 = 8360 J.",
        "5. Mértékegység-ellenőrzés: g · J/(g·K) · K = J; 8360 J = 8,36 kJ. ✔",
        "6. Kerekítés: 8,36 kJ (két értékes jegy a ΔT miatt).",
        "7. Értelmezés: a víz (környezet) 8,36 kJ hőt vett fel, tehát a rendszer legfeljebb ennyit adott le."
      ],
      explain: "A hőmérséklet-különbség 8,0 K (ugyanakkora, mint 8,0 °C); a Q-t J-ben kapjuk, majd kJ-re váltunk.",
      retry: "1000 J = 1 kJ – elvégezted az átváltást?"
    },
    {
      id: "tk-p7", type: "numeric",
      q: "1,60 g metán elégetésével keletkező hőt 400 g víz nyeli el (c = 4,18 J/(g·K)). ΔH(CH₄ égés) = −890 kJ/mol, M(CH₄) = 16,04 g/mol. Mekkora a víz hőmérséklet-emelkedése K-ben?",
      answer: 53.1, unit: "K", tolerance: 0.5,
      steps: [
        "1. Adatok: m(CH₄) = 1,60 g; M = 16,04 g/mol; ΔH = −890 kJ/mol; m(víz) = 400 g; c = 4,18 J/(g·K).",
        "2. Összefüggések: n = m/M; Q = n·|ΔH|; ΔT = Q/(m·c).",
        "3. Átrendezés: ΔT = (m(CH₄)/M · |ΔH|) / (m(víz)·c).",
        "4. Behelyettesítés: n = 1,60/16,04 = 0,0998 mol; Q = 0,0998 · 890 = 88,8 kJ = 88800 J; ΔT = 88800/(400·4,18) = 88800/1672.",
        "5. Mértékegység-ellenőrzés: J/(g·J/(g·K)) = K. ✔",
        "6. Kerekítés: ΔT ≈ 53,1 K.",
        "7. Értelmezés: a víz hőmérséklete mintegy 53 °C-kal emelkedik (feltéve, hogy nincs hőveszteség)."
      ],
      explain: "Először anyagmennyiséget számolunk, onnan hőt, majd a hőből hőmérséklet-emelkedést – a kJ-t J-re kell váltani!",
      retry: "Figyelj a kJ → J átváltásra a ΔT számításánál."
    },
    {
      id: "tk-p8", type: "text",
      q: "A megadott képződéshő-táblázat alapján számítsd ki a metán és a metanol égési hőjét molonként és grammonként! Melyik ad le több hőt tömegre vonatkoztatva, és miért?",
      qHtml: `<table border="1" cellpadding="6" cellspacing="0"><thead><tr><th>Anyag</th><th>ΔHf° (kJ/mol)</th><th>M (g/mol)</th></tr></thead><tbody><tr><td>CH₄(g)</td><td>−74,8</td><td>16,04</td></tr><tr><td>CH₃OH(l)</td><td>−238,7</td><td>32,04</td></tr><tr><td>CO₂(g)</td><td>−393,5</td><td>44,01</td></tr><tr><td>H₂O(l)</td><td>−285,8</td><td>18,02</td></tr><tr><td>O₂(g)</td><td>0</td><td>32,00</td></tr></tbody></table><p>Égési egyenletek: CH₄ + 2O₂ → CO₂ + 2H₂O; CH₃OH + 1,5O₂ → CO₂ + 2H₂O.</p>`,
      answer: "CH₄: ΔH = [−393,5 + 2·(−285,8)] − (−74,8) = −890,3 kJ/mol; 890,3/16,04 ≈ 55,5 kJ/g. CH₃OH: ΔH = [−393,5 + 2·(−285,8)] − (−238,7) = −726,4 kJ/mol; 726,4/32,04 ≈ 22,7 kJ/g. Tömegre vonatkoztatva a metán ad le több hőt, mert molekuláris tömegre jutóan több oxidálható (redukáltabb) szén–hidrogén kötése van, és égésekor több víz keletkezik.",
      keywords: ["−890", "−726", "55,5", "22,7", "metán"],
      accept: ["metán ad le többet", "CH₄"],
      explain: "A képződéshők különbsége adja az égési hőt; tömegre való átváltáshoz el kell osztani a moláris tömeggel.",
      retry: "Használd a ΔH° = ΣΔHf°(termékek) − ΣΔHf°(reagensek) összefüggést!"
    },
    {
      id: "tk-p9", type: "text",
      q: "Az alábbi energiadiagram alapján add meg a reakcióhőt, az előre és a visszafelé menő aktiválási energiát, és mondd meg, exoterm vagy endoterm a folyamat!",
      qHtml: `<svg viewBox="0 0 560 250" width="100%" height="230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Energiadiagram"><line x1="50" y1="215" x2="530" y2="215" stroke="#64748b" stroke-width="2"/><text x="8" y="30" font-size="13">E (kJ/mol)</text><line x1="80" y1="180" x2="230" y2="180" stroke="#0ea5a4" stroke-width="3"/><line x1="360" y1="250" x2="510" y2="250" stroke="#f59e0b" stroke-width="3"/><path d="M230 180 Q295 20 360 250" fill="none" stroke="#334155" stroke-width="3"/><text x="85" y="172" font-size="13" fill="#0f766e">Reagensek: 0</text><text x="362" y="242" font-size="13" fill="#b45309">Termékek: −120</text><text x="238" y="35" font-size="13">Átmeneti állapot: +80</text><line x1="230" y1="180" x2="230" y2="20" stroke="#ef4444" stroke-dasharray="5"/><line x1="360" y1="250" x2="360" y2="20" stroke="#8b5cf6" stroke-dasharray="5"/><text x="400" y="100" font-size="12" fill="#7c3aed">vissza: 200</text><text x="120" y="100" font-size="12" fill="#dc2626">előre: 80</text></svg><p>Az ábra értékeit használd (energiák kJ/mol-ban).</p>`,
      answer: "ΔH = −120 − 0 = −120 kJ/mol; Ea(előre) = 80 − 0 = 80 kJ/mol; Ea(vissza) = 80 − (−120) = 200 kJ/mol. A reakció exoterm, mert a termékek energiaszintje alacsonyabb a reagenseknél, így ΔH < 0. Ellenőrzés: ΔH = Ea(előre) − Ea(vissza) = 80 − 200 = −120 kJ/mol.",
      keywords: ["−120", "80", "200", "exoterm"],
      accept: ["minusz 120", "120 kJ/mol"],
      explain: "A ΔH a termékek és reagensek szintjének különbsége; az aktiválási energiát mindig az átmeneti állapottól kell mérni.",
      retry: "Nézd meg: melyik szinttől méred az átmeneti állapotig?"
    },
    {
      id: "tk-p10", type: "text",
      q: "Egy tanuló HCl és NaOH oldatok semlegesítését mérte kaloriméterben. A számolt ΔH = −52 kJ/mol lett, míg a függvénytáblázat −57,3 kJ/mol-t ír. Magyarázd meg a különbséget legalább két okkal, és javasolj méréstechnikai javítást!",
      answer: "A mért hő abszolút értéke azért kisebb, mert (1) a kaloriméter fala, keverője és hőmérője is elnyel hőt, amit a számítás nem vett figyelembe (Ckal·ΔT hiányzik); (2) hő távozik a környezetbe a mérés alatt, különösen ha a leolvasás nem azonnal történik; (3) előfordulhat koncentrációs vagy térfogati mérési hiba. Javítás: a Q = m·c·ΔT + Ckal·ΔT összefüggés használata, előre hűtött/fűtött oldatok azonos kezdeti hőmérséklettel, szigetelt edény, gyors keverés és a maximális hőmérséklet extrapolálása.",
      keywords: ["hőveszteség", "kaloriméter hőkapacitása", "Ckal", "szigetelés"],
      accept: ["pontatlan koncentráció", "hőmérő késleltetése"],
      explain: "A kalorimetriai mérést a hőveszteség és a műszer saját hőfelvétele torzítja; ezek mind a mért ΔT-t csökkentik.",
      retry: "Hová tűnhet el a hő a feltételezett 100 g vízből?"
    },
    {
      id: "tk-p11", type: "numeric",
      q: "Mekkora hőmérséklet-emelkedést okoz 4,90 dm³ CO (25 °C, 101 kPa) CO₂-vé égése 300 g vízben? ΔH(CO + ½O₂ → CO₂) = −283,0 kJ/mol, Vₘ = 24,5 dm³/mol, c(víz) = 4,18 J/(g·K).",
      answer: 45.1, unit: "K", tolerance: 0.6,
      steps: [
        "1. Adatok: V(CO) = 4,90 dm³; Vₘ = 24,5 dm³/mol; ΔH = −283,0 kJ/mol; m(víz) = 300 g; c = 4,18 J/(g·K).",
        "2. Összefüggések: n = V/Vₘ; Q = n·|ΔH|; ΔT = Q/(m·c).",
        "3. Átrendezés: ΔT = [(V/Vₘ)·|ΔH|]/(m·c).",
        "4. Behelyettesítés: n = 4,90/24,5 = 0,200 mol; Q = 0,200 · 283,0 = 56,6 kJ = 56600 J; ΔT = 56600/(300·4,18) = 56600/1254.",
        "5. Mértékegység-ellenőrzés: dm³/(dm³/mol) = mol; mol·kJ/mol = kJ; J/(g·J/(g·K)) = K. ✔",
        "6. Kerekítés: ΔT ≈ 45,1 K.",
        "7. Értelmezés: a víz mintegy 45 °C-kal melegszik (hőveszteség nélkül); a feladat a gázok, a termokémia és a kalorimetria ismeretét köti össze."
      ],
      explain: "Három lépés: gáztérfogat → anyagmennyiség → hő → hőmérséklet-emelkedés. A kJ-t J-re kell váltani.",
      retry: "Először a 24,5 dm³/mol-os moláris térfogattal számolj anyagmennyiséget!"
    },
    {
      id: "tk-p12", type: "mcq",
      q: "Mit változtat meg a katalizátor egy reakcióban?",
      options: ["A reakció ΔH-ját és az egyensúlyi hozamot egyaránt", "Csak az aktiválási energiát, így a sebességet növeli", "A termékek energiaszintjét", "A reagensek entalpiáját"],
      correct: 1,
      explain: "A katalizátor alacsonyabb energiájú útvonalat nyit, ezért csökkenti Eₐ-t és gyorsítja a reakciót, de a reagensek és termékek energiája változatlan marad, így ΔH és az egyensúly sem változik.",
      retry: "Gondolj az energiadiagramra: melyik szint mozdul el?"
    },
    {
      id: "tk-p13", type: "numeric",
      q: "Mekkora a N₂(g) + 3H₂(g) → 2NH₃(g) reakció standard reakcióhője? ΔHf°(NH₃, g) = −46,1 kJ/mol.",
      answer: -92.2, unit: "kJ/mol", tolerance: 0.3,
      steps: [
        "1. Adatok: ΔHf°(NH₃(g)) = −46,1 kJ/mol; ΔHf°(N₂) = ΔHf°(H₂) = 0 kJ/mol; együttható: 2 NH₃.",
        "2. Összefüggés: ΔH° = ΣνΔHf°(termékek) − ΣνΔHf°(reagensek).",
        "3. Átrendezés: ΔH° = 2·(−46,1) − [1·0 + 3·0].",
        "4. Behelyettesítés: ΔH° = −92,2 − 0.",
        "5. Mértékegység-ellenőrzés: (kJ/mol)·együttható = kJ/mol. ✔",
        "6. Kerekítés: −92,2 kJ/mol.",
        "7. Értelmezés: az ammóniaképződés exoterm; erre épül a Haber–Bosch-eljárás hőmérsékleti optimalizálása."
      ],
      explain: "Két mol ammónia képződik, ezért a képződéshőt kettővel szorozzuk.",
      retry: "Figyeld a reakcióegyenletben az NH₃ együtthatóját!"
    }
  ],
  pretest: [
    {
      id: "tk-pre1", type: "mcq",
      q: "Melyik reakció endoterm?",
      options: ["Metán égése", "HCl + NaOH semlegesítése", "CaCO₃ → CaO + CO₂", "H₂ + Cl₂ → 2HCl"],
      correct: 2,
      explain: "A mészkő hevítése (kalcinálás) hőfelvétellel jár: ΔH > 0. Az égés, a semlegesítés és a hidrogén-klorid képződése exoterm.",
      retry: "Melyik folyamat igényel folyamatos hevítést?"
    },
    {
      id: "tk-pre2", type: "numeric",
      q: "Mennyi hő kell 100 g víz 10 K-es felmelegítéséhez? c = 4,18 J/(g·K). Válasz kJ-ben.",
      answer: 4.18, unit: "kJ", tolerance: 0.05,
      steps: [
        "1. Adatok: m = 100 g; c = 4,18 J/(g·K); ΔT = 10 K.",
        "2. Összefüggés: Q = m·c·ΔT.",
        "3. Átrendezés: nem szükséges, Q közvetlenül számolható.",
        "4. Behelyettesítés: Q = 100 · 4,18 · 10 = 4180 J.",
        "5. Mértékegység-ellenőrzés: g·J/(g·K)·K = J; 4180 J = 4,18 kJ. ✔",
        "6. Kerekítés: 4,18 kJ.",
        "7. Értelmezés: ennyi hőt kell a víznek felvennie."
      ],
      explain: "A fajhő segítségével közvetlenül számolható a hőmennyiség.",
      retry: "4180 J = hány kJ?"
    },
    {
      id: "tk-pre3", type: "mcq",
      q: "Mennyi egy elem standard képződéshője (pl. O₂(g))?",
      options: ["−285,8 kJ/mol", "0 kJ/mol", "+100 kJ/mol", "Nem definiált"],
      correct: 1,
      explain: "Definíció szerint az elemek standard képződéshője 0 kJ/mol, mert önmagukból nem keletkeznek.",
      retry: "Gondolj a képződéshő definíciójára: elem → elem."
    },
    {
      id: "tk-pre4", type: "text",
      q: "Mit mond ki Hess tétele egy mondatban?",
      answer: "A kémiai reakció hője nem függ az útvonaltól, csak a kiindulási és a végállapottól, ezért több lépés reakcióhője összeadódik.",
      keywords: ["útvonal", "kezdő", "végállapot", "összeadódik"],
      explain: "Ez az energiamegmaradás következménye; a körfolyamatok számításainak alapja.",
      retry: "Mire emlékeztet a hegymászás: számít, melyik utat választod?"
    },
    {
      id: "tk-pre5", type: "mcq",
      q: "Hogyan változtatja a katalizátor az aktiválási energiát?",
      options: ["Növeli", "Csökkenti", "Nem változtatja", "Nullára állítja"],
      correct: 1,
      explain: "A katalizátor alacsonyabb energiájú reakcióútvonalat biztosít, ezért csökkenti az aktiválási energiát, de nem változtatja a ΔH-t.",
      retry: "Miért gyorsul a reakció katalizátorral?"
    }
  ],
  recall: [
    { id: "tk-r1", lessonId: "termokemia-l1", q: "Mi a reakcióhő jele és mértékegysége?", a: "ΔH, kJ/mol", accept: ["delta H", "ΔH", "kJ/mol", "kJ mol−1"] },
    { id: "tk-r2", lessonId: "termokemia-l1", q: "Milyen előjelű az endoterm reakció ΔH-je?", a: "Pozitív, ΔH > 0", accept: ["pozitív", "+", "ΔH>0"] },
    { id: "tk-r3", lessonId: "termokemia-l2", q: "Hogyan számoljuk a reakcióhőt képződéshőkből?", a: "ΔH° = ΣνΔHf°(termékek) − ΣνΔHf°(reagensek)", accept: ["termékek mínusz reagensek", "ΣΔHf(termék)−ΣΔHf(reagens)"] },
    { id: "tk-r4", lessonId: "termokemia-l2", q: "Mi a grafit ΔHf° értéke?", a: "0 kJ/mol", accept: ["0", "nulla"] },
    { id: "tk-r5", lessonId: "termokemia-l3", q: "Mit mér a rácsenergia?", a: "Egy mol ionrács gázionokra bontásához szükséges energiát", accept: ["ionrács szétbontása", "kristályból ionok", "U"] },
    { id: "tk-r6", lessonId: "termokemia-l4", q: "Mekkora a víz fajhője?", a: "4,18 J/(g·K)", accept: ["4,18", "4.18 J/gK"] },
    { id: "tk-r7", lessonId: "termokemia-l4", q: "Melyik összefüggés adja a kalorimetriai hőt?", a: "Q = m·c·ΔT", accept: ["Q=mcdT", "m*c*ΔT"] },
    { id: "tk-r8", lessonId: "termokemia-l5", q: "Hogyan függ össze a ΔH és a két aktiválási energia?", a: "ΔH = Ea(előre) − Ea(vissza)", accept: ["Ea(előre)-Ea(vissza)", "előre mínusz vissza"] }
  ]
};
