/* Források: helyi forrás (2.0: nem mellékelt) (3.3), helyi forrás (2.0: nem mellékelt),
   26_Halogéntartalmú szerves vegyületek_ELTE_Bánóczi Zoltán.pdf, 22_Reakciótípusok_BME_Hornyánszky Gabor.pdf,
   Szerves 59-69.pdf.
   Izoméria és nevezéktan: #/tananyag/szerves-alapok; kötések: #/tananyag/kemiai-kotesek;
   szénhidrogének: #/tananyag/szenhidrogenek */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["halogen-tartalmu"] = {
  intro: "A halogéntartalmú szerves vegyületek egyszerre hasznosak és veszélyesek: belőlük készül a PVC és a teflon, de a freonok lyukat ütöttek az ózonrétegbe, a dioxinok pedig a legmérgezőbb környezetszennyezők közé tartoznak. A vizsgán két dolgot kérnek számon: felismerni, mikor történik szubsztitúció és mikor elimináció, és ezt mechanizmussal indokolni. A nevezéktan és az izoméria alapjait a <a href=\"#/tananyag/szerves-alapok\">szerves alapok</a> témában tanultad, a kiinduló szénhidrogének reakcióit pedig a <a href=\"#/tananyag/szenhidrogenek\">szénhidrogéneknél</a>.",
  meta: {
    level: "emelt",
    estimatedMinutes: 60,
    objectives: [
      "Elnevezni és osztályozni a halogénalkánokat rendűségük szerint.",
      "Magyarázni a C−X kötés polaritásának hatását a fizikai tulajdonságokra.",
      "Felírni nukleofil szubsztitúciós és eliminációs reakciókat a megfelelő körülményekkel.",
      "Megkülönböztetni az SN1/SN2/E1/E2 mechanizmusokat.",
      "Értékelni a freonok, PVC és peszticidek környezeti hatását."
    ],
    prerequisites: [
      { id: "szerves-alapok", title: "A szerves vegyületek alapjai", why: "Az izoméria, a funkciós csoportok és a reakciók csoportosítása nélkül a szubsztitúció/elimináció nem érthető." },
      { id: "szenhidrogenek", title: "Szénhidrogének", why: "A halogénalkánok többsége alkánok gyökös halogénezéséből vagy alkének addíciójából származik." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A kötéspolaritás és a másodrendű erők magyarázzák a forráspontot és az oldhatóságot." }
    ],
    overview: [
      "A C−X kötés poláris: a szén részlegesen pozitív, ezért támadható nukleofillel.",
      "A vízben oldódó OH⁻, CN⁻, NH₃ szubsztituál; alkoholos lúg és hő hatására elimináció történik.",
      "A mechanizmust a szubsztrát rendűsége, a nukleofil erőssége, az oldószer és a hőmérséklet dönti el.",
      "A Zajcev-szabály szerint az elimináció a több szubsztituált alként eredményezi.",
      "A CFC-k (freonok) katalitikusan bontják az ózont; a PVC égetésekor HCl és dioxinok keletkezhetnek."
    ],
    route: [
      "1. Halogénalkánok nevezéktana, rendűsége, fizikai tulajdonságai",
      "2. Nukleofil szubsztitúció és elimináció",
      "3. Mechanizmusok: SN1, SN2, E1, E2",
      "4. Haloének, freonok, peszticidek, PVC",
      "5. Környezeti és élettani hatás"
    ],
    sources: [
      { label: "Hivatalos követelmény – 3.3 Halogéntartalmú szerves vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Minden lecke: elnevezés, polaritás, szubsztitúció, elimináció, Zajcev-szabály, felhasználás, környezet." },
      { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Képletek, reakcióegyenletek, példák." },
      { label: "Bánóczi Zoltán: Halogéntartalmú szerves vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elnevezés, rendűség, polaritás, forráspont-adatok, szubsztitúció, elimináció, polimerizáció, környezet." },
      { label: "Hornyánszky Gábor: Reakciótípusok", path: "helyi forrás (2.0: nem mellékelt)", covers: "SN1/SN2 kinetika, oldószerek, sztereokémia, zsúfoltság." },
      { label: "Szóbeli tételek – Szerves 59–69", path: "helyi forrás (2.0: nem mellékelt)", covers: "Definíciók és összefoglalás szóbeli feleléshez." }
    ]
  },
  sections: [
    {
      id: "halogen-tartalmu-l1",
      title: "Halogénalkánok nevezéktana, rendűsége és fizikai tulajdonságai",
      minutes: 12,
      objectives: [
        "Elnevezni az alkil-halogenideket szabályos és csoportfunkciós néven.",
        "Meghatározni a halogént hordozó szénatom rendűségét.",
        "Indokolni a forráspontot és az oldhatóságot a C−X kötésből."
      ],
      prerequisites: ["#/tananyag/szerves-alapok", "#/tananyag/kemiai-kotesek"],
      html: `
        <p>A <b>halogénalkánok</b> (alkil-halogenidek) olyan telített szerves vegyületek, amelyekben egy vagy több hidrogént halogénatom (F, Cl, Br, I) helyettesít: általános képletük <b>R−X</b>. A halogén szubsztituensként jelenik meg a névben, ezért a szabályos elnevezés a szénlánc nevéből és a halogén helyéből áll. A <b>csoportfunkciós név</b> az alkilcsoportot és a halogenidként írt funkciós csoportot különíti el: CH₃Cl = <b>metil-klorid</b>, CH₃CH₂Br = <b>etil-bromid</b>, (CH₃)₂CHCl = <b>izopropil-klorid</b>.</p>
        <div class="step-list">
          <div>1. Válaszd ki a leghosszabb szénláncot, és számozd a szubsztituensek felől a legkisebb számok elérése érdekében.</div>
          <div>2. A halogéneket előtagként írd a lánc neve elé, sorszámmal: 2-klórbután, 1-bróm-3-fluorpropán.</div>
          <div>3. Több különböző halogén esetén betűrendben sorold: <b>3-bróm-1-fluor-4-jód-2-klórheptán</b>.</div>
        </div>
        <p><b>Kidolgozott példa:</b> CH₃−CHCl−CH(Br)−CH₃. A lánc négy szénatomos; a számozás mindkét irányból 2,3-as locantokat ad. Ilyenkor az előbb betűrendben lévő szubsztituens (bróm) kapja a kisebb számot: <b>2-bróm-3-klórbután</b>. Ellenőrzés: C₄H₈BrCl, minden szén négy kötéssel.</p>
        <h4>Rendűség</h4>
        <p>A reakciókészség nagymértékben függ attól, hogy a halogén milyen rendű szénatomhoz kapcsolódik. A rendűséget a halogént hordozó szén szomszédos <b>szénatomjainak száma</b> adja meg:</p>
        <table class="mini-table">
          <tr><th>Típus</th><th>Példa</th><th>Szomszédos C atomok száma</th></tr>
          <tr><td>primer halogenid</td><td>CH₃CH₂Cl (etil-klorid)</td><td>1</td></tr>
          <tr><td>szekunder halogenid</td><td>(CH₃)₂CHBr (izopropil-bromid)</td><td>2</td></tr>
          <tr><td>tercier halogenid</td><td>(CH₃)₃CCl (terc-butil-klorid)</td><td>3</td></tr>
        </table>
        <h4>Polaritás és fizikai tulajdonságok</h4>
        <p>Az elektronegativitások: C = 2,5; F = 4,0; Cl = 3,0; Br = 2,8; I = 2,5. Emiatt a <b>C−X kötés poláris</b>: a szén δ+, a halogén δ−. A molekulák között <b>dipólus–dipólus</b> kölcsönhatás is hat, ezért a halogénalkánok forráspontja magasabb az azonos szénatomszámú alkánokénál. A molekulatömeg növekedésével a diszperziós erő is nő:</p>
        <table class="mini-table">
          <tr><th>Vegyület</th><th>F</th><th>Cl</th><th>Br</th><th>I</th></tr>
          <tr><td>CH₃−X forráspont (°C)</td><td>−78</td><td>−24</td><td>4</td><td>42</td></tr>
          <tr><td>CH₃CH₂−X forráspont (°C)</td><td>−38</td><td>12</td><td>39</td><td>72</td></tr>
          <tr><td>CH₃CH₂CH₂−X forráspont (°C)</td><td>−3</td><td>47</td><td>71</td><td>102</td></tr>
        </table>
        <p>A kis molekulák gázok, a közepesek folyékonyak, a nagymoláris tömegűek szilárdak. Vízben <b>rosszul oldódnak</b>, mert nem képesek hidrogénkötést létesíteni a vízzel (az alkilfluoridok kivételével), viszont jól oldódnak szerves oldószerekben. A <b>több halogénatomot</b> tartalmazó származékok sűrűsége a víznél nagyobb: a kloroform (CHCl₃) és a szén-tetraklorid (CCl₄) nehéz, alsó fázisként gyűlik össze vízben.</p>
        <div class="callout"><b>Gyakori hiba:</b> a rendűséget a hidrogének számából következtetni. A terc-butil-kloridban a Cl-es szénen <b>nincs</b> hidrogén, mégis tercier, mert három szénatom szomszédos vele. A másik gyakori hiba: a fluoridokat is „vízben oldódónak” hinni a C−F kötés polaritása miatt – az erős dipólus ellenére a hidrogénkötés hiánya dönt.</div>
      `,
      commonMistakes: [{ mistake: "A rendűséget a hidrogének számából határozzák meg.", why: "A terc-butil-kloridban nincs H a Cl-es szénen, mégis tercier: három szomszédos szén van." }, { mistake: "A fluoridokat is vízoldhatónak tartják a poláris C−F kötés miatt.", why: "A hidrogénkötés hiánya miatt a vízoldhatóság itt is rossz." }],
      summary: ["A halogénalkánok (R−X) neve szabályosan halogén-előtaggal, csoportfunkciósan alkil-halogenidként adódik.", "A rendűséget a halogént hordozó szén szomszédos szénatomjainak száma adja meg.", "A C−X kötés poláris; a dipólus és a növekedő moláris tömeg növeli a forráspontot.", "Hidrogénkötés híján vízben rosszul oldódnak; a többszörösen halogénezettek sűrűbbek a víznél."],
      selfCheck: ["Mi a (CH₃)₂CHBr csoportfunkciós neve?", "Miért magasabb a brómetán forráspontja a klóretánénál?", "Milyen rendű a terc-butil-klorid?"],
      sources: [{ label: "Hivatalos követelmény – 3.3 Elnevezés, anyagszerkezet, tulajdonságok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Alkil-halogenidek neve, rendűség, polaritás, halmazállapot, oldhatóság." }, { label: "Bánóczi Zoltán – Halogéntartalmú vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nevezéktan, rendűség, EN-értékek, forráspont-táblázat." }]
    },
    {
      id: "halogen-tartalmu-l2",
      title: "Nukleofil szubsztitúció és elimináció",
      minutes: 14,
      objectives: [
        "Felírni a R−X + Nu⁻ → R−Nu + X⁻ reakciókat (OH⁻, CN⁻, NH₃).",
        "Felismerni az elimináció feltételeit és alkalmazni a Zajcev-szabályt.",
        "Eldönteni, milyen körülmények között dominál a szubsztitúció vagy az elimináció."
      ],
      prerequisites: ["halogen-tartalmu-l1", "#/tananyag/szerves-alapok"],
      html: `
        <p>A C−X kötés poláris, ezért a szénatom <b>részlegesen pozitív</b>: elektronpárt adó <b>nukleofil</b> (Nu⁻) támadhatja. Ilyenkor a halogén (leváló csoport) távozik, és a helyére kerül a nukleofil: ez a <b>nukleofil szubsztitúció</b>.</p>
        <div class="formula-block">R−X + Nu⁻ → R−Nu + X⁻</div>
        <table class="mini-table">
          <tr><th>Nukleofil</th><th>Reakció</th><th>Termék</th></tr>
          <tr><td>OH⁻ (vizes NaOH/KOH)</td><td>CH₃CH₂Br + NaOH → CH₃CH₂OH + NaBr</td><td>etanol (alkohol)</td></tr>
          <tr><td>CN⁻ (KCN)</td><td>CH₃CH₂Br + KCN → CH₃CH₂CN + KBr</td><td>propán-nitril (nitril)</td></tr>
          <tr><td>NH₃</td><td>CH₃CH₂Br + 2 NH₃ → CH₃CH₂NH₂ + NH₄Br</td><td>etil-amin (amin)</td></tr>
          <tr><td>H₂O</td><td>(CH₃)₃CCl + H₂O → (CH₃)₃COH + HCl</td><td>terc-butanol</td></tr>
        </table>
        <p>A szubsztitúció <b>mindig társtermékkel</b> jár (itt: halogenid-só vagy HX). Ugyanezzel a módszerrel állíthatók elő az alkoholok, aminok, nitrilek és éterek is – ezért a halogénalkánok fontos <b>közbenső vegyületek</b> a szintézisekben.</p>
        <h4>Elimináció és a Zajcev-szabály</h4>
        <p>Ha a reagens <b>erős bázis</b> (pl. alkoholos KOH) és a elegyet <b>melegítjük</b>, a bázis nem a szénatomot támadja, hanem egy szomszédos hidrogént von ki. A halogén és a hidrogén mint HX (H₂O + halogenid) távozik, és <b>kettős kötés</b> keletkezik:</p>
        <div class="formula-block">CH₃CH₂Br + KOH(alkoholos, hő) → CH₂=CH₂ + KBr + H₂O</div>
        <p>Több lehetséges termék esetén a <b>Zajcev-szabály</b> dönt: a hidrogén a <b>hidrogénben szegényebb, magasabb rendű szomszédos szénatomról</b> szakad le, így a <b>több alkilcsoporttal szubsztituált, stabilabb alkén</b> lesz a főtermék.</p>
        <div class="step-list">
          <div>1. <b>Feladat:</b> 2-brómbután + alkoholos KOH, melegítés. Melyik alkén lesz a főtermék?</div>
          <div>2. A bróm a C2-n van; szomszédos szénatomok: C1 (CH₃, három H) és C3 (CH₂, két H).</div>
          <div>3. A C3 kevesebb hidrogént hordoz (magasabb rendű), így onnan szakad le a H → a kettős kötés a C2 és C3 között lesz.</div>
          <div>4. Termékek: <b>but-2-én</b> (Zajcev-termék, főtermék) és kis mennyiségben but-1-én.</div>
          <div>5. Ellenőrzés: C₄H₉Br − HBr = C₄H₈; mindkét termék összegképlete C₄H₈.</div>
        </div>
        <h4>Szubsztitúció vagy elimináció?</h4>
        <table class="mini-table">
          <tr><th>Körülmény</th><th>Várható reakció</th><th>Magyarázat</th></tr>
          <tr><td>vizes lúg, alacsony hőmérséklet, primer halogenid</td><td>SN2 szubsztitúció</td><td>a kis zsúfoltságú szén könnyen támadható</td></tr>
          <tr><td>vizes/poláris protikus oldószer, tercier halogenid</td><td>SN1 szubsztitúció</td><td>stabil karbocation keletkezik</td></tr>
          <tr><td>alkoholos lúg, magas hőmérséklet</td><td>E2 elimináció</td><td>az erős bázis protont von ki; az elimináció entrópiája kedvezőbb</td></tr>
          <tr><td>tercier halogenid, gyenge bázis, melegítés</td><td>E1 elimináció</td><td>a karbation könnyen ledeprotonálódik</td></tr>
        </table>
        <div class="callout"><b>Gyakori hiba:</b> a vizes és alkoholos KOH felcserélése. <b>Vizes</b> NaOH/KOH → szubsztitúció (alkohol); <b>alkoholos</b> KOH + hő → elimináció (alkén). A Zajcev-szabályt is gyakran fordítva alkalmazzák: a hidrogén a <b>kevesebb H-vel</b> rendelkező szénről távozik.</div>
      `,
      commonMistakes: [{ mistake: "A vizes és alkoholos KOH hatását felcserélik.", why: "Vizes lúg → szubsztitúció (alkohol); alkoholos lúg + hő → elimináció (alkén)." }, { mistake: "A Zajcev-szabályt fordítva alkalmazzák.", why: "A hidrogén a hidrogénben szegényebb szomszédos szénről távozik." }],
      summary: ["A poláris C−X kötés szénatomját nukleofilek (OH⁻, CN⁻, NH₃, H₂O) támadják.", "A szubsztitúció során R−Nu és X⁻ keletkezik – társtermék mindig van.", "Az elimináció erős bázissal és melegítéssel kettős kötést eredményez.", "A Zajcev-szabály a stabilabb, többszörösen szubsztituált alként jelöli főterméknek."],
      selfCheck: ["Milyen terméket ad az etil-bromid NaOH-oldattal?", "Mi történik 2-brómbután + alkoholos KOH esetén?", "Mit ad a brómetán KCN-nal?"],
      sources: [{ label: "Hivatalos követelmény – 3.3 Kémiai reakciók", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szubsztitúció, elimináció, Zajcev-szabály." }, { label: "Bánóczi Zoltán – Szubsztitúció, elimináció", path: "helyi forrás (2.0: nem mellékelt)", covers: "OH⁻, OR⁻, H₂O reakciók; Zajcev-termék." }]
    },
    {
      id: "halogen-tartalmu-l3",
      title: "Mechanizmusok: SN1, SN2, E1, E2",
      minutes: 16,
      objectives: [
        "Összehasonlítani a négy alapmechanizmust kinetika és lépésszám szerint.",
        "Indokolni a sztereokémiai következményeket (inverzió, racemizáció).",
        "Kiválasztani a valószínű mechanizmust a körülményekből."
      ],
      prerequisites: ["halogen-tartalmu-l2", "#/tananyag/szerves-alapok"],
      html: `
        <p><span class="badge badge-brand">EMELT</span> A mechanizmust a sebességmeghatározó lépésben részt vevő részecskék száma (molekularitás), a kötéshasadás módja és a köztitermék jellege határozza meg. A reakciók gyakran <b>S<sub>N</sub>1</b>, <b>S<sub>N</sub>2</b>, <b>E1</b> vagy <b>E2</b> jelölést kapnak: az S a szubsztitúciót, az E az eliminációt, az 1 a mono-, a 2 a bimolekularitást jelöli.</p>
        <table class="mini-table">
          <tr><th>Jellemző</th><th>SN2</th><th>SN1</th><th>E2</th><th>E1</th></tr>
          <tr><td>Lépésszám</td><td>egylépéses, koncertikus</td><td>kétlépéses, karbation köztitermék</td><td>egylépéses, koncertikus</td><td>kétlépéses, karbation köztitermék</td></tr>
          <tr><td>Kinetika</td><td>v = k[R−X][Nu⁻]</td><td>v = k[R−X]</td><td>v = k[R−X][B⁻]</td><td>v = k[R−X]</td></tr>
          <tr><td>Kedvező szubsztrát</td><td>primer &gt; szekunder</td><td>tercier &gt; szekunder</td><td>primer/szekunder erős bázissal</td><td>tercier</td></tr>
          <tr><td>Oldószer</td><td>poláris aprotikus (aceton, DMF)</td><td>poláris protikus (víz, alkohol)</td><td>alkoholos közeg</td><td>poláris protikus</td></tr>
          <tr><td>Sztereokémia</td><td>hátoldali támadás → <b>inverzió</b></td><td>síkos karbation → <b>racemizáció</b></td><td>anti-elimináció</td><td>nem sztereospecifikus</td></tr>
          <tr><td>Hőmérséklet</td><td>alacsonyabb</td><td>alacsonyabb</td><td>magasabb</td><td>magasabb</td></tr>
        </table>
        <h4>SN2 – egylépéses, hátoldali támadás</h4>
        <p>A nukleofil a halogén <b>ellenkező oldaláról</b> támadja a szénatomot; az átmeneti állapotban a belépő és a leváló csoport is részben kötött. A zsúfolt átmeneti állapot miatt a primer halogenidek reagálnak leggyorsabban. Ha a támadott szén királis, a konfiguráció <b>megfordul</b> (Walden-inverzió), mint egy esernyő kifordulása. Példa: CH₃CH₂Cl + OH⁻ → CH₃CH₂OH + Cl⁻.</p>
        <h4>SN1 – karbation köztitermékkel</h4>
        <p>Először a C−X kötés heterolitikusan szakad meg: (CH₃)₃C−Cl → (CH₃)₃C⁺ + Cl⁻ (lassú, sebességmeghatározó lépés). A karbation síkos, így a nukleofil <b>mindkét oldalról</b> támadhat: <b>racemizáció</b> történik, ha királis centrusról van szó. A tercier karbation a három alkilcsoport miatt stabil, ezért a terc-butil-klorid vízzel vagy lúggal SN1-ben reagál: (CH₃)₃CCl + OH⁻ → (CH₃)₃COH + Cl⁻.</p>
        <h4>E2 és E1</h4>
        <p>Az <b>E2</b> során az erős bázis egyszerre vonja ki a β-hydrogént, miközben a halogén távozik és a kettős kötés kialakul. A bázis és a leváló csoport <b>anti</b> (egymással szemben) helyzetben van; a Zajcev-termék többségben keletkezik. Az <b>E1</b> az SN1-hez hasonlóan karbationnal indul, majd a bázis levesz egy protont − ezért az SN1 és E1 gyakran <b>verseng</b>; a magasabb hőmérséklet az eliminációnak kedvez.</p>
        <div class="step-list">
          <div><b>Döntési fa:</b> 1) primer szubsztrát + erős nukleofil, alacsony hő → SN2. 2) tercier szubsztrát + gyenge nukleofil, protikus oldószer → SN1. 3) alkoholos erős bázis + hő → E2. 4) tercier + gyenge bázis + hő → E1.</div>
          <div><b>Példa:</b> CH₃CH₂Br + NaOH(vizes, 25 °C) → primer szubsztrát, erős nukleofil, alacsony hő → <b>SN2</b>, etanol.</div>
          <div><b>Példa:</b> (CH₃)₃CCl + H₂O (25 °C) → tercier szubsztrát, gyenge nukleofil, poláris protikus oldószer → <b>SN1</b>, terc-butanol.</div>
          <div><b>Példa:</b> CH₃CHBrCH₂CH₃ + KOH(alkoholos, 80 °C) → erős bázis, hő → <b>E2</b>, főtermék but-2-én (Zajcev).</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a stabil karbation elfelejtése az SN1/E1 esetén, vagy annak hinni, hogy az SN1 mindenképpen racemizációt ad – a teljes racemizáció csak akkor várható, ha a karbation valóban síkos és szabadon támadható. Azt is gyakran összekeverik, hogy az SN2 <b>egylépéses</b>, de nem „koncertikus addíció”: itt szubsztitúció történik.</div>
      `,
      commonMistakes: [{ mistake: "Az 1-es és 2-es indexet a lépések számaként értelmezik.", why: "Az index a molekularitást jelenti: 1 = monomolekuláris, 2 = bimolekuláris." }, { mistake: "Minden szekunder halogenidre SN2-t írnak.", why: "A körülmények (oldószer, bázis, hőmérséklet) döntenek; alkoholos lúg és hő esetén E2 is lehet." }],
      summary: ["SN2: egylépéses, bimolekuláris, hátoldali támadás, inverzió, primer szubsztrát.", "SN1: kétlépéses, monomolekuláris, karbation köztitermék, racemizáció, tercier szubsztrát.", "E2: egylépéses, erős bázis, magas hő, Zajcev-termék; E1: karbationos, gyenge bázis.", "A döntést a szubsztrát rendűsége, a reagens, az oldószer és a hőmérséklet együtt határozza meg."],
      selfCheck: ["Melyik mechanizmus ad inverziót?", "Milyen kinetikája van az SN1-nek?", "Miért kedvez a magas hőmérséklet az eliminációnak?"],
      sources: [{ label: "Hivatalos követelmény – 3.3 Emelt: SN1, SN2, E1, E2", path: "helyi forrás (2.0: nem mellékelt)", covers: "Mechanizmusok megkülönböztetése." }, { label: "Hornyánszky Gábor – SN1/SN2", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kinetika, oldószerek, racemizáció, inverzió, zsúfoltság." }, { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Mechanizmusok ábrái." }]
    },
    {
      id: "halogen-tartalmu-l4",
      title: "Haloének, freonok, peszticidek és PVC",
      minutes: 12,
      objectives: [
        "Leírni a vinil-klorid és a tetrafluor-etén polimerizációját.",
        "Felsorolni a halogéntartalmú vegyületek fő felhasználási területeit.",
        "Magyarázni a freonok népszerűségének okát."
      ],
      prerequisites: ["halogen-tartalmu-l2", "#/tananyag/szenhidrogenek"],
      html: `
        <h4>Haloének és polimerjeik</h4>
        <p>A <b>haloénekben</b> a halogén kettős kötésű szénatomhoz kapcsolódik. Legfontosabb képviselőjük a <b>vinil-klorid</b> (klóretén, CH₂=CHCl), amelyet az etin HCl-addíciójával vagy az 1,2-diklóretán HCl-vesztésével állítanak elő. Láncpolimerizációval <b>PVC-t</b> (poli(vinil-klorid)) ad:</p>
        <div class="formula-block">n CH₂=CHCl → (–CH₂–CHCl–)ₙ</div>
        <p>A PVC kemény, szigetelő, időjárás- és vegyszerálló műanyag: csövek, flakonok, padlóburkolat, kábelköpeny. Lágyítókkal rugalmasabbá tehető. A <b>tetrafluor-etén</b> (CF₂=CF₂) polimerizációja <b>teflont</b> (PTFE, politetrafluoretilén) eredményez: (–CF₂–CF₂–)ₙ. A C−F kötés rendkívül erős, ezért a teflon tapadásmentes, hő- és vegyszerálló (serpenyőbevonat, tömítések).</p>
        <h4>Freonok</h4>
        <p>A <b>freonok</b> klórozott és fluorozott alacsony forráspontú alkánok (CFC-k). A legismertettebb a <b>freon-12</b> (CCl₂F₂, difluor-diklórmetán). Régen <b>hűtőközegként</b> (hűtőszekrény, légkondicionáló) és <b>hajtógázként</b> (aeroszolos palackok) használták, mert nem mérgezőek, nem gyúlékonyak, kémiailag rendkívül stabilok és kedvező a forráspontjuk. Éppen ez a stabilitás okozza a problémát: a troposzférában nem bomlanak le, hanem eljutnak a sztratoszférába.</p>
        <h4>Egyéb felhasználás</h4>
        <table class="mini-table">
          <tr><th>Vegyület / csoport</th><th>Felhasználás</th></tr>
          <tr><td>kloroform (CHCl₃)</td><td>oldószer; korábban érzéstelenítő (ma mérgezősége miatt nem)</td></tr>
          <tr><td>szén-tetraklorid (CCl₄)</td><td>oldószer; korábban tűzoltószer (ózonkárosító, mérgező)</td></tr>
          <tr><td>klórozott peszticidek (pl. DDT)</td><td>rovarirtás; tartós, biológiailag felhalmozódó vegyületek</td></tr>
          <tr><td>metil-klorid, etil-bromid</td><td>közbenső vegyületek szintézisekben (alkilálószerek)</td></tr>
        </table>
        <h4>Előállítási utak – áttekintés</h4>
        <div class="step-list">
          <div>1. Alkán + X₂, fény → gyökös szubsztitúció (pl. CH₄ + Cl₂ → CH₃Cl + HCl).</div>
          <div>2. Alkén + HX vagy X₂ → ionos addíció (pl. CH₂=CH₂ + HCl → CH₃CH₂Cl).</div>
          <div>3. Alkohol + HX → szubsztitúció (CH₃CH₂OH + HCl → CH₃CH₂Cl + H₂O).</div>
          <div>4. Benzol + X₂ (FeX₃ katalizátor) → aromás elektrofil szubsztitúció (C₆H₆ + Cl₂ → C₆H₅Cl + HCl).</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a freonokat „ártalmatlan gáznak” hinni, mert nem mérgezőek belélegezve. A környezeti hatás nem az akut mérgezésben, hanem a sztratoszférikus ózon katalitikus bontásában van. A teflon és a PVC polimerizációja közti különbség: mindkettő addíciós láncpolimerizáció, de a monomer különböző (CF₂=CF₂ vs. CH₂=CHCl).</div>
      `,
      commonMistakes: [{ mistake: "A freonokat ártalmatlannak tartják, mert nem mérgezőek.", why: "A környezeti hatás a sztratoszférikus ózon katalitikus bontásában van." }, { mistake: "A PVC és a teflon polimerizációját polikondenzációnak hinni.", why: "Mindkettő addíciós láncpolimerizáció, melléktermék nélkül." }],
      summary: ["A vinil-klorid (CH₂=CHCl) PVC-vé, a tetrafluor-etén teflonná polimerizál.", "A freon-12 (CCl₂F₂) stabil, nem gyúlékony hűtőközeg és hajtógáz volt.", "Kloroform és szén-tetraklorid: klórozott oldószerek; DDT: klórozott peszticid.", "A halogénalkánok előállíthatók gyökös halogénezéssel, addícióval, alkoholból vagy aromás szubsztitúcióval."],
      selfCheck: ["Mi a PVC monomerje?", "Miért használtak freont hűtőközegként?", "Hogyan állítható elő etil-klorid etanolból?"],
      sources: [{ label: "Hivatalos követelmény – 3.3 Felhasználás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldószerek, hajtógáz, hűtőfolyadék, PVC, teflon." }, { label: "Bánóczi Zoltán – Polimerizáció, felhasználás", path: "helyi forrás (2.0: nem mellékelt)", covers: "PVC, teflon, freon-12, előállítási utak." }]
    },
    {
      id: "halogen-tartalmu-l5",
      title: "Környezeti és élettani hatás: ózonréteg, dioxinok, savas eső",
      minutes: 12,
      objectives: [
        "Leírni a freonok ózonkárosító mechanizmusát.",
        "Magyarázni a dioxinok keletkezését és ártalmát.",
        "Összekapcsolni a halogénezett vegyületek égését a savas esővel."
      ],
      prerequisites: ["halogen-tartalmu-l4", "#/tananyag/halogenelemek"],
      html: `
        <h4>Az ózonréteg károsítása</h4>
        <p>A sztratoszféra ózonja (O₃) elnyeli az ibolyántúli sugárzás nagy részét. A CFC-molekulák <b>UV-fény hatására homogenolitikusan bomlanak</b>, klóradikált szabadítva fel:</p>
        <div class="step-list">
          <div>1. CCl₂F₂ + UV → ·CClF₂ + <b>Cl·</b> (fotolízis).</div>
          <div>2. Cl· + O₃ → ClO· + O₂ (az ózon elbomlásának első lépése).</div>
          <div>3. ClO· + O → Cl· + O₂ (a klóradikál <b>visszaalakul</b>, tehát újra reagálhat).</div>
          <div>4. Nettó reakció: O₃ + O → 2 O₂. Egyetlen Cl· gyök <b>akár több ezer</b> ózonmolekulát képes megsemmisíteni – ez a <b>katalitikus</b> hatás oka.</div>
          <div>5. Következmény: az <b>ózonlyuk</b>, fokozott UV-B sugárzás, bőrrák- és szemkárosodás-kockázat, ökológiai hatások. Az 1987-es <b>Montreali Jegyzőkönyv</b> óta a CFC-k gyártását fokozatosan betiltották; helyüket rövidebb élettartamú HCFC-, HFC-, majd HFO-vegyületek vették át.</div>
        </div>
        <h4>Dioxinok</h4>
        <p>A <b>dioxinok</b> (PCDD-k) és rokon vegyületeik (furánok, PCDF-k) klórozott, két benzolgyűrűt tartalmazó vegyületek. <b>Melléktermékként</b> keletkeznek klórtartalmú anyagok égetésekor (pl. PVC-hulladék, klórozott peszticidek gyártása, égési folyamatok, dohányfüst), valamint egyes ipari folyamatokban. Rendkívül mérgezőek, rákkeltőek, hormonrendszert károsítanak, és <b>zírban felhalmozódnak</b> (bioakkumuláció), mert zsírban oldódnak és nehezen bomlanak le. <i>A projektben rendelkezésre álló forrás a dioxinok részletes kémiáját nem tárgyalja; a hivatalos követelmény 3.3 a környezetvédelmi vonatkozásokat és a mérgező hatást kéri számon.</i></p>
        <h4>Savas eső és egyéb ártalmak</h4>
        <p>Halogéntartalmú szerves anyagok <b>égetésekor</b> hidrogén-halogenidek (főleg HCl) keletkeznek, amelyek vízben oldódva savas esőt okoznak, és korrodálják a fémeket. A PVC égetése így kettős terhelést jelent: HCl-gáz + dioxin-nyomok. A szén-tetraklorid és a kloroform máj- és idegrendszeri mérgező hatású; a klórozott peszticidek (pl. DDT) a zsírszövetben halmozódnak fel, és a táplálékláncban koncentrálódnak.</p>
        <div class="callout"><b>Gyakori hiba:</b> a freon-ózon kapcsolatot úgy magyarázni, mintha a freon közvetlenül „reagálna az ózonnal és eltűnne”. A klóradikál <b>katalizátorként</b> működik, újra és újra visszatér. A dioxinokat nem szabad azonosítani a sima HCl-gázzal: előbbi tartós, zsírban oldódó, rendkívül mérgező szerves vegyület, utóbbi akut irritáló hatású gáz.</div>
      `,
      commonMistakes: [{ mistake: "A klóradikált egy reakció után eltűnő reagensnek hinni.", why: "A Cl· újratermelődik, ezért katalitikusan, sokszor hat." }, { mistake: "A dioxint azonosítani a HCl-gázzal.", why: "A HCl akut irritáló gáz; a dioxin tartós, zsírban oldódó, rákkeltő szerves vegyület." }],
      summary: ["A CFC-k UV-fényre klóradikált adnak, amely katalitikusan bontja az ózont.", "A nettó folyamat: O₃ + O → 2 O₂; egy gyök több ezer ózonmolekulát semmisít meg.", "A Montreali Jegyzőkönyv (1987) óta a CFC-k használatát fokozatosan megszüntették.", "A halogénezett anyagok égésekor HCl (savas eső) és dioxinok (mérgezés, bioakkumuláció) keletkezhetnek."],
      selfCheck: ["Mi a klóradikál szerepe az ózonbontásban?", "Honnan származnak a dioxinok?", "Miért okoz savas esőt a PVC égetése?"],
      sources: [{ label: "Hivatalos követelmény – 3.3 Élettani, környezeti hatás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ózonlyuk, savas eső, mérgező hatás." }, { label: "Bánóczi Zoltán – Ökológiai hatás", path: "helyi forrás (2.0: nem mellékelt)", covers: "Freon–ózonlyuk, égetés–savas eső, mérgezőség." }]
    }
  ],
  examTips: [
    "A vizes lúg szubsztitúciót, az alkoholos lúg + hő eliminációt jelent – ez a leggyakoribb vizsgadöntés.",
    "A Zajcev-szabálynál a hidrogén a hidrogénben szegényebb szomszédos szénről távozik: a stabilabb, többszörösen szubsztituált alkén lesz a főtermék.",
    "SN2: primer, erős nukleofil, aprotikus oldószer, inverzió. SN1: tercier, gyenge nukleofil, protikus oldószer, racemizáció.",
    "Az E1 és SN1 közös köztiterméke a karbation; a hőmérséklet növelése az eliminációnak kedvez.",
    "A halogénalkánok forráspontját a molekulatömeg (diszperzió) és a C−X dipólus együtt növeli; hidrogénkötés nincs, ezért vízben rosszul oldódnak.",
    "A freon ózonkárosításában a Cl· gyök katalitikusan működik: egy gyök több ezer O₃-molekulát bont le.",
    "A PVC égetésekor HCl és dioxinok is keletkezhetnek – mindkettő környezeti probléma, de más jellegű."
  ],
  keyTerms: [
    { term: "alkil-halogenid", def: "Telített szerves vegyület, amelyben egy vagy több hidrogént halogénatom helyettesít: R−X." },
    { term: "rendűség", def: "A halogént hordozó szénatom osztályozása a szomszédos szénatomok száma szerint: primer, szekunder, tercier." },
    { term: "nukleofil szubsztitúció", def: "Elektronpárt adó reagens támadja a poláris C−X kötés szénatomját; a halogén leváló csoportként távozik." },
    { term: "nukleofil", def: "Elektronpárt adó, atommagot kedvelő ion vagy molekula, pl. OH⁻, CN⁻, NH₃." },
    { term: "leváló csoport", def: "Az az atom vagy atomcsoport, amely a szubsztitúció vagy elimináció során eltávozik (pl. Cl⁻, Br⁻)." },
    { term: "elimináció", def: "Reakció, amelyben egy kis molekula (pl. HX, H₂O) lép ki a szubsztrátumból, és gyakran kettős kötés keletkezik." },
    { term: "Zajcev-szabály", def: "Eliminációkor a hidrogén a hidrogénben szegényebb, magasabb rendű szomszédos szénről távozik: a többszörösen szubsztituált alkén a főtermék." },
    { term: "SN2", def: "Bimolekuláris nukleofil szubsztitúció: egylépéses, hátoldali támadás, inverzióval; v = k[R−X][Nu⁻]." },
    { term: "SN1", def: "Monomolekuláris nukleofil szubsztitúció: karbation köztitermékkel, racemizációval; v = k[R−X]." },
    { term: "E2", def: "Bimolekuláris elimináció: erős bázis, egylépéses anti-mechanizmus, Zajcev-termék." },
    { term: "E1", def: "Monomolekuláris elimináció: karbation köztitermék, gyenge bázis, magas hőmérséklet." },
    { term: "vinil-klorid", def: "CH₂=CHCl, a PVC monomere; etin + HCl addíciójával állítható elő." },
    { term: "freon", def: "Klórozott-fluorozott alkán (CFC), régen hűtőközeg és hajtógáz; sztratoszférikus UV-fényre klóradikált szabadít." },
    { term: "dioxin", def: "Klórozott aromás vegyület, mérgező, rákkeltő égési melléktermék, amely a zsírszövetben halmozódik fel." }
  ],
  flashcards: [
    { id: "ht-01", q: "Mi az alkil-halogenid általános képlete?", a: "R−X, ahol R alkilcsoport, X halogénatom (F, Cl, Br, I)." },
    { id: "ht-02", q: "Hogyan nevezzük a (CH₃)₂CHCl-t?", a: "2-klórpropán, csoportfunkciós nevén izopropil-klorid; a Cl-es szén szekunder." },
    { id: "ht-03", q: "Mi határozza meg a halogénalkán rendűségét?", a: "A halogént hordozó szénatomhoz közvetlenül kapcsolódó szénatomok száma." },
    { id: "ht-04", q: "Miért poláris a C−Cl kötés?", a: "EN(Cl) = 3,0 > EN(C) = 2,5, így a klór δ−, a szén δ+ töltést kap." },
    { id: "ht-05", q: "Miért magasabb a klóretán forráspontja a propánénál?", a: "A C−Cl kötés dipólusa miatt dipólus–dipólus kölcsönhatás is hat, és a molekula nagyobb moláris tömegű." },
    { id: "ht-06", q: "Mi történik etil-bromid + NaOH(vizes) reakcióban?", a: "Nukleofil szubsztitúcióval etanol keletkezik: CH₃CH₂Br + NaOH → CH₃CH₂OH + NaBr." },
    { id: "ht-07", q: "Melyik terméket adja az etil-bromid + KCN?", a: "Propán-nitrilt (CH₃CH₂CN) és KBr-t – a CN⁻ nukleofil szubsztitúciója." },
    { id: "ht-08", q: "Mi az elimináció feltétele?", a: "Erős bázis (alkoholos KOH) és melegítés; ilyenkor HX távozik és kettős kötés keletkezik." },
    { id: "ht-09", q: "Mit mond ki a Zajcev-szabály?", a: "A hidrogén a hidrogénben szegényebb szomszédos szénről távozik, így a stabilabb, többszörösen szubsztituált alkén lesz a főtermék." },
    { id: "ht-10", q: "Miben különbözik az SN1 és az SN2?", a: "SN1: kétlépéses, karbation, monomolekuláris, racemizáció, tercier. SN2: egylépéses, hátoldali támadás, bimolekuláris, inverzió, primer." },
    { id: "ht-11", q: "Melyik oldószer kedvez az SN2-nek?", a: "A poláris aprotikus oldószer, pl. aceton vagy DMF." },
    { id: "ht-12", q: "Mi a vinil-klorid képlete és mivé polimerizál?", a: "CH₂=CHCl; polimerizációval PVC-t (–CH₂–CHCl–)ₙ ad." },
    { id: "ht-13", q: "Mi a freon-12 képlete és régi felhasználása?", a: "CCl₂F₂; hűtőközeg és aeroszol-hajtógáz volt." },
    { id: "ht-14", q: "Hogyan károsítják a freonok az ózonréteget?", a: "UV-fényre Cl· gyök keletkezik, amely katalitikusan bontja az ózont: Cl· + O₃ → ClO· + O₂, majd ClO· + O → Cl· + O₂." },
    { id: "ht-15", q: "Honnan származnak a dioxinok?", a: "Klórtartalmú anyagok égetéséből (pl. PVC, peszticidek) melléktermékként; mérgezőek, rákkeltőek, zsírban felhalmozódnak." },
    { id: "ht-16", q: "Miért keletkezik savas eső PVC égetésekor?", a: "A szerves klór HCl-gázként távozik, amely vízben oldódva savas kémhatást ad." }
  ],
  experiments: [
    {
      id: "ht-exp1",
      title: "Halogenidionok kimutatása ezüst-nitráttal",
      goal: "A klorid-, bromid- és jodidion megkülönböztetése csapadék színe és oldhatósága alapján.",
      tools: "NaCl, NaBr, NaI oldatok (vagy megfelelő halogenid-oldatok), ezüst-nitrát-oldat, híg és tömény ammóniaoldat, kémcsövek, védőkesztyű, védőszemüveg.",
      steps: [
        "Három kémcsőbe egy-egy cm³-t öntsünk a NaCl, NaBr és NaI oldatokból.",
        "Mindegyikhez adjunk néhány csepp AgNO₃-oldatot, és figyeljük a csapadék színét.",
        "A csapadékot vizsgáljuk híg, majd szükség esetén tömény ammóniaoldattal: melyik oldódik fel?",
        "Jegyezzük fel az eredményt, és hasonlítsuk össze a halogenidek rendjével.",
        "A használt oldatokat az előírt gyűjtőedénybe öntsük (ezüsthulladék)."
      ],
      observation: "NaCl: fehér AgCl csapadék, híg NH₃-ban feloldódik. NaBr: halványsárga AgBr, csak tömény NH₃-ban oldódik részben. NaI: sárga AgI, ammóniában nem oldódik.",
      explanation: "Az Ag⁺ ion halogenidionokkal rosszul oldódó sót képez. A AgCl → AgBr → AgI sorozatban egyre kisebb az oldhatóság, mert a nagyobb, polarizálhatóbb jodidionnal az ionos kötés egyre inkább kovalens jellegűvé válik.",
      equation: "Ag⁺ + Cl⁻ → AgCl↓ (fehér); Ag⁺ + Br⁻ → AgBr↓ (halványsárga); Ag⁺ + I⁻ → AgI↓ (sárga)",
      variables: "Függő: a csapadék színe és oldhatósága; független: a halogenidion fajtája.",
      control: "Desztillált víz AgNO₃-tal (nem képződik csapadék).",
      level: "labor",
      reqLink: "3.3 Halogéntartalmú szerves vegyületek – tulajdonságok; 2.3 Halogénelemek (halogenidionok kimutatása)",
      safety: "Az AgNO₃ festi a bőrt és a ruhát, a tömény ammónia gőze irritáló: csak tanár felügyeletével, védőszemüveggel és kesztyűvel. Az ezüsttartalmú hulladékot ne öntsük a lefolyóba.",
      video: { search: "halogenidion kimutatás ezüstnitrát AgCl AgBr AgI kísérlet" }
    },
    {
      id: "ht-exp2",
      title: "Bróm kísérlet: alkén és halogénalkán összehasonlítása",
      goal: "Annak igazolása, hogy a kettős kötés brómmal addícionál, a telített C−X kötés pedig nem.",
      tools: "Brómos víz (híg, tanár által készített), 1-brómbután, ciklohexén, kémcsövek, védőkesztyű, elszívó.",
      steps: [
        "A tanár két kémcsőbe azonos mennyiségű brómos vizet ad.",
        "Az egyikbe 1-brómbutánt, a másikba ciklohexént adagol.",
        "Rázza össze, és figyelje, melyik kémcsőben tűnik el a bróm színe.",
        "Végezzen vakpróbát brómos vízzel és desztillált vízzel.",
        "Jegyezze fel, hogy a halogenid önmagában okoz-e színváltozást."
      ],
      observation: "A ciklohexén gyorsan elszínteleníti a brómos vizet; az 1-brómbután nem (legfeljebb fizikai kivonás miatt halványodik a vizes fázis).",
      explanation: "A ciklohexén π-kötése addíciós reakcióban vesz részt: C₆H₁₀ + Br₂ → C₆H₁₀Br₂. Az 1-brómbután telített, a C−Br kötés csak erős nukleofil (pl. OH⁻) hatására szubsztituálódik, brómos vízzel nem reagál.",
      equation: "C₆H₁₀ + Br₂ → C₆H₁₀Br₂ (1,2-dibrómciklohexán)",
      variables: "Függő: a bróm színének eltűnése; független: a szénhidrogén telítettsége.",
      control: "Brómos víz desztillált vízzel, valamint brómos víz 1-brómbutánnal.",
      level: "bemutato",
      reqLink: "3.3 Kémiai reakciók – szubsztitúció, elimináció; 3.2.2 Alkének – brómaddíció",
      safety: "A bróm maró, mérgező, illékony anyag: a kísérletet otthon semmiképpen ne végezheted, kizárólag tanári bemutatóban, elszívó alatt, védőfelszereléssel! A szerves anyagok gyúlékonyak, nyílt láng tilos.",
      video: { search: "brómos víz alkén addíció bemutató kísérlet" }
    },
    {
      id: "ht-exp3",
      title: "Freon és ózonréteg – tanári bemutató / modellkísérlet",
      goal: "A CFC-k UV-fény hatására történő bomlásának és az ózon katalitikus lebomlásának szemléltetése.",
      tools: "Ózonfejlesztő (tanári), UV-lámpa árnyékolással, freon-12 mintája (vagy más CFC, ha rendelkezésre áll), ózont érzékelő indikátoroldat, elszívó, UV-védőszemüveg.",
      steps: [
        "A tanár ózont fejleszt, és az indikátorral igazolja jelenlétét (kontrollmérés).",
        "A rendszerbe kis mennyiségű freont juttat, majd UV-fénynek teszi ki.",
        "Időnként újra méri az ózon mennyiségét, és összehasonlítja a kontrollal.",
        "A kapott adatokból levonja a következtetést a klóradikál katalitikus szerepére.",
        "Ha valós kísérlet nem végezhető, a tanár videóelemzést vagy adatok értelmezését használja."
      ],
      observation: "A freon jelenlétében az ózon koncentrációja gyorsabban csökken, mint a kontrollban, annak ellenére, hogy a freon maga nem fogy el észrevehetően.",
      explanation: "A CCl₂F₂ UV-fényre Cl· gyököt szabadít; a gyök Cl· + O₃ → ClO· + O₂, majd ClO· + O → Cl· + O₂ lépésekben újratermelődik, tehát katalitikusan bontja az ózont.",
      equation: "CCl₂F₂ + UV → ·CClF₂ + Cl·; Cl· + O₃ → ClO· + O₂; ClO· + O → Cl· + O₂",
      variables: "Függő: az ózonkoncentráció változása; független: a freon jelenléte és az UV-besugárzás.",
      control: "Ózon UV-fénynek kitéve freon nélkül (kontroll).",
      level: "bemutato",
      reqLink: "3.3 Élettani, környezeti hatás – ózonlyuk; 2.2 Oxigéncsoport – ózon, ózonréteg",
      safety: "Az ózon és az UV-sugárzás ártalmas, a freonok és más halogénezett vegyületek belégzése veszélyes: otthon semmiképpen ne végezhető! Kizárólag tanári bemutatóban, elszívó alatt, UV-védő felszereléssel; a kísérlet anyagait környezetvédelmi előírások szerint kell kezelni.",
      video: { search: "freon ózonréteg károsítás kísérlet bemutató klór gyök" }
    }
  ],
  practice: [
    {
      id: "ht-p1", type: "mcq",
      q: "Mi a (CH₃)₂CHBr szabályos és csoportfunkciós neve?",
      options: [
        "1-brómpropán / propil-bromid",
        "2-brómpropán / izopropil-bromid",
        "2-bróm-2-metilpropán / terc-butil-bromid",
        "brómbután / butil-bromid"
      ],
      correct: 1,
      explain: "A bróm a propán középső (másodrendű) szénatomján van: 2-brómpropán, izopropil-bromid.",
      retry: "A három szénes lánc középső szénje a C2; a csoportfunkciós névben az izopropilcsoport szerepel."
    },
    {
      id: "ht-p2", type: "numeric",
      q: "Hány különböző monoklórozott származéka keletkezhet az izobutánból (2-metilpropánból)?",
      answer: 2, unit: "db", tolerance: 0,
      steps: [
        "Adatok: az izobután (2-metilpropán) képlete (CH₃)₃CH.",
        "Összefüggés: a három metilcsoport ekvivalens, a központi szén különbözik tőlük.",
        "1. pozíció: egy metilcsoport H-jének klórozása → 1-klór-2-metilpropán.",
        "2. pozíció: a központi (tercier) szén H-jének klórozása → 2-klór-2-metilpropán.",
        "Ellenőrzés: mindkét termék C₄H₉Cl, eltérő a kapcsolódási sorrendjük, tehát 2 konstitúciós izomer.",
        "Megjegyzés: a gyökös klórozásban a tercier gyök stabilabb, így a 2-klór-2-metilpropán a főtermék."
      ],
      explain: "A három metilcsoport szimmetrikus, ezért csak két különböző hidrogénkörnyezet van a molekulában.",
      retry: "Rajzold le az izobutánt, és nézd meg, hány különböző szénatomon van hidrogén."
    },
    {
      id: "ht-p3", type: "numeric",
      q: "Mennyi a klór tömegszázaléka a 2-klórpropánban? (Ar: C = 12,0; H = 1,0; Cl = 35,5)",
      answer: 45.2, unit: "%", tolerance: 0.3,
      steps: [
        "Adatok: 2-klórpropán képlete C₃H₇Cl; Ar(C) = 12,0; Ar(H) = 1,0; Ar(Cl) = 35,5.",
        "Összefüggés: w(Cl) = Ar(Cl) / M(C₃H₇Cl) · 100%.",
        "M(C₃H₇Cl) = 3·12,0 + 7·1,0 + 35,5 = 36,0 + 7,0 + 35,5 = 78,5 g/mol.",
        "Behelyettesítés: w(Cl) = 35,5 / 78,5 · 100% = 45,22…%.",
        "Mértékegység-ellenőrzés: (g/mol)/(g/mol) · 100% = %.",
        "Kerekítés és értelmezés: kb. 45,2% klórt és 54,8% C+H-t tartalmaz a vegyület; az ellenőrzés: 45,2 + 54,8 = 100%."
      ],
      explain: "A tömegszázalék számításához a moláris tömeget kell először kiszámolni; a képletben egy klóratom van.",
      retry: "M(C₃H₇Cl) = 78,5 g/mol; oszd el vele a 35,5-öt, és szorozz 100-zal."
    },
    {
      id: "ht-p4", type: "text",
      qHtml: "<p>Három színtelen folyékony minta (X, Y, Z) vizsgálatának adatai (a forráspontok és az AgNO₃-oldattal kapott csapadék színe):</p><table class='mini-table'><tr><th>Minta</th><th>Forráspont (°C)</th><th>AgNO₃ csapadék</th><th>Vízben oldódik</th></tr><tr><td>X</td><td>12</td><td>fehér</td><td>nem</td></tr><tr><td>Y</td><td>39</td><td>halványsárga</td><td>nem</td></tr><tr><td>Z</td><td>72</td><td>sárga</td><td>nem</td></tr></table><p>Lehetséges anyagok: klóretán, brómetán, jodetán, etanol.</p>",
      q: "Azonosítsd a mintákat, és indokold a döntésedet a molekulatömeg és a polaritás alapján!",
      answer: "X = klóretán (C₂H₅Cl): a legkisebb moláris tömegű halogénszármazék a három közül, ezért a legalacsonyabb a forráspontja (12 °C); az Ag⁺ fehér AgCl-csapadékot ad. Y = brómetán (C₂H₅Br): nagyobb moláris tömeg és erősebb diszperziós kölcsönhatás → 39 °C; AgBr halványsárga. Z = jodetán (C₂H₅I): a legnagyobb moláris tömeg, legnagyobb polarizálhatóság → 72 °C; az AgI sárga. Az etanol kizárható, mert korlátlanul oldódik vízben, és nem ad halogenid-csapadékot.",
      keywords: ["klóretán", "brómetán", "jodetán", "AgCl", "AgBr", "AgI", "moláris tömeg", "diszperzió"],
      accept: ["X klóretán, Y brómetán, Z jodetán", "növekvő forráspont: Cl < Br < I"],
      explain: "A forráspontot a molekulatömeggel növekedő diszperziós erő és a C−X dipólus együtt határozza meg; a csapadék színe a halogenidionra jellemző.",
      retry: "A Cl < Br < I sorrendben nő a moláris tömeg és a forráspont; a csapadék színe: fehér, halványsárga, sárga."
    },
    {
      id: "ht-p5", type: "text",
      q: "Hasonlítsd össze az SN1 és SN2 mechanizmust szubsztrát, kinetika, lépésszám és sztereokémia szerint!",
      answer: "SN1: monomolekuláris (v = k[R−X]), kétlépéses; először karbation keletkezik, majd a nukleofil támad. Tercier szubsztrátnak kedvez, poláris protikus oldószerben. A síkos karbation miatt racemizáció figyelhető meg. SN2: bimolekuláris (v = k[R−X][Nu⁻]), egylépéses koncertikus folyamat; a nukleofil hátoldalról támad, miközben a leváló csoport távozik. Primer szubsztrátnak kedvez, poláris aprotikus oldószerben. Királis centrum esetén inverzió történik.",
      keywords: ["SN1", "SN2", "karbation", "bimolekuláris", "monomolekuláris", "inverzió", "racemizáció", "primer", "tercier"],
      explain: "A két mechanizmus a sebességmeghatározó lépésben részt vevő részecskék számában és a köztitermék jelenlétében különbözik.",
      retry: "Az 1-es szám mono-, a 2-es bimolekularitást jelent; az SN1 karbationos, az SN2 egylépéses."
    },
    {
      id: "ht-p6", type: "mcq",
      q: "Mi lesz a 2-brómbután + alkoholos KOH (melegítés) főterméke?",
      options: ["bután-1-ol", "but-1-én", "but-2-én", "2-butanol"],
      correct: 2,
      explain: "Alkoholos lúg és hő hatására elimináció történik; a Zajcev-szabály szerint a hidrogén a C3-ról (hidrogénben szegényebb szén) távozik, így but-2-én keletkezik főtermékként.",
      retry: "Az alkoholos KOH eliminációt okoz; a Zajcev-termék a belső kettős kötésű alkén."
    },
    {
      id: "ht-p7", type: "text",
      q: "Összetett szintézisfeladat: 1-brómpropánból kiindulva állíts elő propán-2-olt két különböző úton! Írd fel a lépéseket és a reakciótípusokat.",
      answer: "1. közvetlen út (SN2): CH₃CH₂CH₂Br + NaOH(vizes) → CH₃CH₂CH₂OH + NaBr. Ez propán-1-olt ad, tehát nem a kívánt termék – viszont igazolja, hogy a szubsztitúció a halogén helyén megy végbe. 2. kívánt út: első lépés – elimináció: CH₃CH₂CH₂Br + KOH(alkoholos, hő) → CH₂=CH−CH₃ + KBr + H₂O (propén). Második lépés – vízaddíció Markovnyikov szerint: CH₂=CH−CH₃ + H₂O → CH₃−CH(OH)−CH₃ (H⁺ katalizátorral). A hidrogén a C1-re, az OH a C2-re kerül, mert így stabilabb másodrendű karbation keletkezik. Végeredmény: propán-2-ol.",
      keywords: ["SN2", "elimináció", "propén", "vízaddíció", "Markovnyikov", "propán-2-ol", "alkoholos KOH"],
      accept: ["1-brómpropán → propén (elimináció) → propán-2-ol (H₂O addíció)", "A közvetlen hidrolízis propán-1-olt ad"],
      explain: "A feladat összekapcsolja a szubsztitúció, elimináció és addíció témákat; a funkcionalitás helyét az eliminációval és a Markovnyikov-addícióval lehet megváltoztatni.",
      retry: "A halogén helyén hidroxil csak propán-1-olt adna; először eliminálj propénné, majd adj hozzá vizet Markovnyikov szerint."
    },
    {
      id: "ht-p8", type: "text",
      q: "Magyarázd lépésről lépésre, miért károsítja a freon-12 az ózonréteget, és miért tartják ezt katalitikus folyamatnak!",
      answer: "1. A CCl₂F₂ a troposzférában stabil, ezért eljut a sztratoszférába. 2. UV-fény hatására homolízissel klóradikált szabadít: CCl₂F₂ → ·CClF₂ + Cl·. 3. A Cl· reagál az ózonnal: Cl· + O₃ → ClO· + O₂. 4. A ClO· atomos oxigénnel találkozva visszaadja a klóradikált: ClO· + O → Cl· + O₂. 5. A nettó reakció O₃ + O → 2 O₂, és a Cl· nem fogy el, hanem újra felhasználódik – ezért katalitikus. Egyetlen gyök több ezer ózonmolekulát képes lebontani, ezért vezetett a CFC-k betiltásához a Montreali Jegyzőkönyv.",
      keywords: ["UV", "klóradikál", "katalitikus", "ózon", "ClO", "Montreali", "nettó"],
      explain: "A katalitikus ciklus lényege, hogy a klóradikál a második lépésben újratermelődik, így sokszorozza a hatást.",
      retry: "A Cl· az első lépésben keletkezik, a másodikban O₃-at bont, a harmadikban pedig visszatér Cl· formájába."
    },
    {
      id: "ht-p9", type: "text",
      q: "Milyen környezeti problémákat okoz a PVC életciklusa? Kapcsold össze a gyártást, a felhasználást és a hulladékkezelést!",
      answer: "A PVC monomerje, a vinil-klorid mérgező, illékony anyag, ezért előállítása és feldolgozása során kibocsátási kockázat van. A kész PVC tartós, nehezen bontható le, így hulladékként hosszú ideig megmarad (mikroműanyag-forrás). Égetésekor HCl-gáz keletkezik, amely vízben oldódva savas esőt okoz és korrodálja a berendezéseket; emellett nem teljes égés esetén rendkívül mérgező dioxinok és furánok is képződhetnek. Ezért a PVC égetése csak megfelelő, magas hőmérsékletű, gáztisztítóval felszerelt berendezésben engedélyezett; az anyag újrahasznosítása vagy más hulladékkezelési út előnyösebb.",
      keywords: ["vinil-klorid", "HCl", "savas eső", "dioxin", "mikroműanyag", "újrahasznosítás"],
      explain: "A környezeti hatás nem egyetlen lépésre korlátozódik: a monomer, a polimer tartóssága és az égetési melléktermékek egyaránt számítanak.",
      retry: "Gondolj a monomer mérgezésére, a műanyag tartósságára és az égetéskor keletkező HCl-re + dioxinra."
    },
    {
      id: "ht-p10", type: "mcq",
      q: "Miért oldódik rosszul a brómetán vízben?",
      options: [
        "Mert ionos vegyület.",
        "Mert nincs O−H vagy N−H kötése, így nem alakít ki hidrogénkötést a vízzel.",
        "Mert apoláris a C−Br kötés.",
        "Mert nagyon kicsi a moláris tömege."
      ],
      correct: 1,
      explain: "A C−Br kötés poláris, de a molekulának nincs hidrogénkötésre alkalmas O−H/N−H kötése, ezért a víz nem tudja hidratálni; a diszperziós és dipólus-kölcsönhatás nem elég a hidratációhoz.",
      retry: "A hidrogénkötés feltétele: H kapcsolódjon O-hoz, N-hez vagy F-hez – itt ez nem teljesül."
    }
  ],
  pretest: [
    {
      id: "ht-d1", type: "mcq",
      q: "Melyik vegyület tercier halogenid?",
      options: ["CH₃Cl", "CH₃CH₂Br", "(CH₃)₂CHCl", "(CH₃)₃CCl"],
      correct: 3,
      explain: "A terc-butil-kloridban a klórt hordozó szénhez három másik szénatom kapcsolódik.",
      retry: "Számold meg a halogénes szén szomszédos szénatomjait!"
    },
    {
      id: "ht-d2", type: "mcq",
      q: "Mit jelent az SN2 jelölés?",
      options: [
        "Kétlépéses nukleofil szubsztitúció",
        "Bimolekuláris nukleofil szubsztitúció",
        "Két szubsztituált szénatom",
        "Bimolekuláris elimináció"
      ],
      correct: 1,
      explain: "Az S a szubsztitúciót, az N a nukleofil jelleget, a 2 a sebességmeghatározó lépésben részt vevő két részecskét jelenti.",
      retry: "Az 1 és 2 a molekularitásra utal, nem a lépések számára."
    },
    {
      id: "ht-d3", type: "mcq",
      q: "Melyik körülmény kedvez az eliminációnak a szubsztitúcióval szemben?",
      options: ["vizes NaOH, 25 °C", "alkoholos KOH, 80 °C", "híg HCl, 25 °C", "KCN vizes oldata"],
      correct: 1,
      explain: "Az erős bázis, az alkoholos közeg és a magas hőmérséklet együtt az eliminációnak kedvez.",
      retry: "A magas hőmérséklet és az alkoholos lúg a kettős kötés kialakulását segíti."
    },
    {
      id: "ht-d4", type: "text",
      q: "Mit mond ki a Zajcev-szabály?",
      answer: "Elimináció során a hidrogén a hidrogénben szegényebb (magasabb rendű) szomszédos szénatomról távozik, így a több szénlánccal szubsztituált, stabilabb alkén lesz a főtermék.",
      keywords: ["hidrogénben szegényebb", "magasabb rendű", "stabilabb alkén", "főtermék"]
    },
    {
      id: "ht-d5", type: "text",
      q: "Miért vonták ki a freonokat a forgalomból?",
      answer: "Mert a sztratoszférában UV-fény hatására klóradikátokat szabadítanak, amelyek katalitikusan bontják az ózont, ezért ózonlyukat okoznak.",
      keywords: ["UV", "klóradikál", "katalitikus", "ózonlyuk"]
    }
  ],
  recall: [
    { id: "ht-r1", lessonId: "halogen-tartalmu-l1", q: "Mekkora a C−X kötés polaritása szempontjából a szén és a klór elektronegativitása?", a: "C: 2,5; Cl: 3,0 – a szén δ+, a klór δ−.", accept: ["2,5 és 3,0", "C 2.5 Cl 3.0", "δ+ C, δ− Cl"] },
    { id: "ht-r2", lessonId: "halogen-tartalmu-l1", q: "Hogyan nevezik a CH₃CH₂Br-t csoportfunkciós néven?", a: "Etil-bromid.", accept: ["etil-bromid", "etilbromid", "ethyl bromide"] },
    { id: "ht-r3", lessonId: "halogen-tartalmu-l2", q: "Milyen terméket ad az etil-bromid KCN-nal?", a: "Propán-nitril (CH₃CH₂CN) és KBr.", accept: ["propán-nitril", "CH3CH2CN", "nitril"] },
    { id: "ht-r4", lessonId: "halogen-tartalmu-l2", q: "Melyik lúg okoz eliminációt: a vizes vagy az alkoholos?", a: "Az alkoholos KOH (melegítéssel).", accept: ["alkoholos", "alkoholos KOH", "tömény alkoholos lúg"] },
    { id: "ht-r5", lessonId: "halogen-tartalmu-l3", q: "Melyik mechanizmus ad racemizáció és melyik inverzió?", a: "SN1 racemizáció, SN2 inverzió.", accept: ["SN1 racemizáció, SN2 inverzió", "SN1: racemizáció; SN2: Walden-inverzió"] },
    { id: "ht-r6", lessonId: "halogen-tartalmu-l4", q: "Mi a PVC monomerje?", a: "A vinil-klorid (CH₂=CHCl).", accept: ["vinil-klorid", "CH2=CHCl", "klóretén"] },
    { id: "ht-r7", lessonId: "halogen-tartalmu-l5", q: "Mi a freon-12 képlete, és milyen hatása van az ózonra?", a: "CCl₂F₂; UV-fényre klóradikált ad, amely katalitikusan bontja az ózont.", accept: ["CCl2F2", "CCl₂F₂", "ózonbontás", "klóradikál"] }
  ]
};
