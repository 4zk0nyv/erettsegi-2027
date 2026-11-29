/* Források: helyi forrás (2.0: nem mellékelt) (3.1), helyi forrás (2.0: nem mellékelt),
   21_A szerves vegyuletek általános jellemzoi_SZTE_Zalan Zita.pdf, 22_Reakciótípusok_BME_Hornyánszky Gabor.pdf,
   23_Reakcio típusok szerves redoxi reakciok_SZTE_Lorinczi Balint.pdf, Szerves 59-69.pdf.
   A kötések alapjai: #/tananyag/kemiai-kotesek */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["szerves-alapok"] = {
  intro: "A szerves kémia nyelvtana minden további téma alapja. Ha biztosan tudod, hogyan épül fel a szénváz, hogyan keletkeznek az izomerek és hogyan olvasd ki a reakcióegyenletből a reakció típusát, akkor a szénhidrogének, az oxigén- és nitrogéntartalmú vegyületek már csak „szókincset” jelentenek. Itt nem vegyületeket magolsz, hanem azt a rendszert tanulod meg, amivel önállóan is boldogulsz.",
  meta: {
    level: "emelt",
    estimatedMinutes: 85,
    objectives: [
      "Értsd a szén tetravalenciáját, és szerkessz helyes konstitúciós képleteket.",
      "Különböztsd meg a konstitúciós és a térizomériát, és számolj izomereket.",
      "Ismerd fel a funkciós csoportokat, és alkalmazd az egyszerűbb nevezéktani szabályokat.",
      "Sorold be a reakciókat szubsztitúció, addíció, elimináció, kondenzáció és polimerizáció szerint.",
      "Indokolj olvadáspontot, forráspontot és oldhatóságot a molekulaszerkezetből."
    ],
    prerequisites: [
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A kovalens kötés, a poláritás és a másodrendű erők ismerete nélkül nem érthető a szerves molekulák alakja és oldhatósága." },
      { id: "atomszerkezet", title: "Atomszerkezet", why: "A szén négy vegyértékelektronja és a periódusos rendszer trendszerűsége magyarázza a tetravalenciát." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "Az összegképletek és a reakcióegyenletek mennyiségi értelmezéséhez kell a mol fogalma." }
    ],
    overview: [
      "A szén kis mérete és négy kovalens kötése stabil hosszú láncokat és gyűrűket eredményez.",
      "Az azonos összegképlet többféle szerkezetet is jelenthet: ez az izoméria.",
      "A funkciós csoport határozza meg a vegyület reakciókészségét és a nevét.",
      "A reakciókat a szubsztrátumon végbemenő változás és a mechanizmus szerint egyaránt csoportosíthatjuk.",
      "A fizikai tulajdonságok a másodrendű kölcsönhatásokból következnek."
    ],
    route: [
      "1. A szénatom és a szerves molekulák felépítése",
      "2. Konstitúciós izoméria és izomerszámlálás",
      "3. Térizoméria: konformáció, geometriai és optikai izoméria",
      "4. Funkciós csoportok és nevezéktan",
      "5. Reakciótípusok és mechanizmusi alapok",
      "6. Fizikai tulajdonságok és oldhatóság"
    ],
    sources: [
      { label: "Hivatalos követelmény – 3.1 A szerves vegyületek általános jellemzői", path: "helyi forrás (2.0: nem mellékelt)", covers: "Az egész témakör: izoméria, funkciós csoport, reakciótípusok, térszerkezet, tulajdonságok." },
      { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Példák, képletek, reakcióegyenletek minden leckéhez." },
      { label: "Zalán Zita: A szerves vegyületek általános jellemzői", path: "helyi forrás (2.0: nem mellékelt)", covers: "Wöhler, organogén elemek, képletek, izoméria, konformáció, enantiomerek." },
      { label: "Hornyánszky Gábor: Reakciótípusok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szubsztrátum, reagens, homolízis–heterolízis, reakciók csoportosítása." },
      { label: "Lőrinczi Bálint: Szerves redoxi reakciók", path: "helyi forrás (2.0: nem mellékelt)", covers: "Égés, kormozás és a szerves kémia redoxi folyamatai." },
      { label: "Szóbeli tételek – Szerves 59–69", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szóbeli feleléshez szükséges definíciók és példák." }
    ]
  },
  sections: [
    {
      id: "szerves-alapok-l1",
      title: "A szénatom és a szerves molekulák felépítése",
      minutes: 14,
      objectives: [
        "Indokolni a szén tetravalenciáját az elektronfelépítésből.",
        "Megkülönböztetni a nyílt láncú, elágazó és gyűrűs vázakat.",
        "Definiálni a konstitúció, konformáció és konfiguráció fogalmát."
      ],
      prerequisites: ["#/tananyag/kemiai-kotesek", "Atomszerkezet – vegyértékelektronok"],
      html: `
        <p>A szerves vegyületeket eredetileg az élő szervezetekből nyert anyagoknak tartották: Berzelius nevezte őket szervesnek, és a <b>vis vitalis</b> (életerő) elmélete szerint csak az élő szervezet tudta őket előállítani. <b>Wöhler</b> 1824-ben oxálsavat, 1828-ban karbamidot állított elő szervetlen anyagokból (ammónium-cianátból), ezzel az elméletet megcáfolta. Ma a szerves kémia a <b>szén vegyületeinek kémiája</b>; a leggyakoribb organogén elemek: C, H, O, N, P, S és a halogének.</p>
        <h4>Miért képes a szén ilyen sokféle molekulát alkotni?</h4>
        <p>A szénatom külső elektronhéján <b>4 elektron</b> van, így négy erős kovalens kötést alakít ki. Kis mérete és megfelelő elektronegativitása miatt a C–C kötés nagyon stabil, ezért hosszú láncok és gyűrűk is létrejöhetnek. A kötések térbeli iránya a hibridizációtól függ (lásd <a href="#/tananyag/kemiai-kotesek">kémiai kötések</a>):</p>
        <table class="mini-table">
          <tr><th>Hibridizáció</th><th>Kötések a C körül</th><th>Téralkat</th><th>Kötésszög</th><th>Példa</th></tr>
          <tr><td>sp³</td><td>4 σ-kötés</td><td>tetraéderes</td><td>109,5°</td><td>metán, etán</td></tr>
          <tr><td>sp²</td><td>3 σ + 1 π</td><td>síkos, háromszög</td><td>120°</td><td>etén, benzol</td></tr>
          <tr><td>sp</td><td>2 σ + 2 π</td><td>lineáris</td><td>180°</td><td>etin</td></tr>
        </table>
        <p>A szénváz lehet <b>nyílt láncú</b> (normál vagy elágazó) vagy <b>gyűrűs</b>. Telítettség szerint <b>telített</b> vegyületről beszélünk, ha a szénatomok között csak egyszeres kötések vannak; <b>telítetlen</b>, ha van legalább egy C=C vagy C≡C kötés; az <b>aromás</b> vegyület gyűrűs, delokalizált elektronrendszerű telítetlen vegyület.</p>
        <h4>Három fogalom, amit érdemes megkülönböztetni</h4>
        <div class="step-list">
          <div>1. <b>Konstitúció:</b> az atomok kapcsolódási sorrendje. Ezt írja le a konstitúciós (szerkezeti) képlet.</div>
          <div>2. <b>Konformáció:</b> egymáshoz nem kapcsolódó atomok, atomcsoportok térbeli elrendeződése, amely az egyszeres kötés mentén történő elfordulással változik. Az így kapott alakok a <b>konformerek</b> (pl. etán fedő és nyitott állása).</div>
          <div>3. <b>Konfiguráció:</b> egy adott szénatomhoz közvetlenül kapcsolódó ligandumok térbeli elrendeződése, amely kötés törése nélkül nem változtatható meg.</div>
        </div>
        <p><b>Kidolgozott példa – összegképletből váz:</b> Adott a C₄H₁₀. A telített, nyílt láncú alkánok összegképlete C<sub>n</sub>H<sub>2n+2</sub>, tehát n = 4 rendben van. A négy szént kétféleképpen tudjuk összekapcsolni: egy szakadatlan láncként (bután) vagy egy hármas lánchoz egy oldalláncot csatlakoztatva (2-metilpropán). Ellenőrzés: mindkettőben 4 C és 10 H van, és minden szénatom négy kötéssel rendelkezik.</p>
        <div class="callout"><b>Gyakori hiba:</b> az összegképletet összekeverjük a tapasztalati képlettel. A ciklohexán összegképlete C₆H₁₂, de a tapasztalati képlete CH₂, mert az atomarány a legkisebb egész számokra egyszerűsíthető. A tapasztalati képlet önmagában nem azonosít vegyületet.</div>
        <p><span class="badge badge-brand">EMELT</span> <b>Emelt szinten túl:</b> a ciklohexán szénatomjai nem egy síkban vannak; a „szék” konformációban a ligandumok <b>axiális</b> (a gyűrű síkjára közel merőleges) vagy <b>ekvatoriális</b> (a gyűrű síkjával közel párhuzamos) helyzetűek. A nagyobb csoport az ekvatoriális helyzetben kedvezőbb, mert ott kevesebb a térbeli taszítás.</p>
      `,
      commonMistakes: [{ mistake: "A tapasztalati képletet összegképletnek nézik (pl. ciklohexán: CH₂ helyett C₆H₁₂).", why: "A tapasztalati képlet csak az atomarányt adja meg; az összegképlet a molekulában lévő atomok pontos számát." }, { mistake: "A szénláncot egyenes vonalnak rajzolják.", why: "A tetraéderes sp³ szerkezet miatt a lánc cikcakkos; ezt a konformáció fogalma írja le." }],
      summary: ["A szén négy vegyértékelektronja miatt tetravalens; sp³, sp² és sp hibridizációval 109,5°, 120°, illetve 180° kötésszögek jellemzők.", "A váz lehet nyílt láncú (normál/elágazó) vagy gyűrűs; telítettség szerint telített, telítetlen és aromás csoportok vannak.", "A konstitúció a kapcsolódási sorrend, a konformáció forgatással változó alak, a konfiguráció rögzített térbeli elrendezés.", "Wöhler karbamid-szintézise megcáfolta a vis vitalis elméletet."],
      selfCheck: ["Miért alakíthat ki a szén hosszú, stabil láncokat?", "Mekkora a kötésszög sp² hibridizáció esetén?", "Mi a különbség a konstitúció és a konformáció között?"],
      sources: [{ label: "Hivatalos követelmény – 3.1", path: "helyi forrás (2.0: nem mellékelt)", covers: "A szén molekulaképző sajátságai; konstitúció, konformáció, konfiguráció." }, { label: "Zalán Zita – Szerves vegyületek általános jellemzői", path: "helyi forrás (2.0: nem mellékelt)", covers: "Wöhler, organogén elemek, képletek, telítettség." }, { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szerkezeti képletek és hibridizáció." }]
    },
    {
      id: "szerves-alapok-l2",
      title: "Konstitúciós izoméria és izomerszámlálás",
      minutes: 16,
      objectives: [
        "Definiálni az izoméria és a konstitúciós izoméria fogalmát.",
        "Felismerni a váz-, helyzet- és funkciós izomériát.",
        "Rendszeresen számolni egy adott összegképlet izomerjeit."
      ],
      prerequisites: ["szerves-alapok-l1"],
      html: `
        <p><b>Izomerek:</b> azonos összegképletű, de eltérő szerkezetű molekulák. <b>Konstitúciós izomerek</b> esetén az atomok <b>kapcsolódási sorrendje</b> eltérő, ezért a tulajdonságaik is különböznek. A konstitúciós izoméria három gyakori fajtája:</p>
        <ul>
          <li><b>Vázizoméria (láncizoméria):</b> normál vagy elágazó szénváz – pl. bután és 2-metilpropán.</li>
          <li><b>Helyzetizoméria:</b> a funkciós csoport vagy a kettős kötés helye változik – pl. propán-1-ol és propán-2-ol; but-1-én és but-2-én.</li>
          <li><b>Funkciós izoméria:</b> más funkciós csoport van jelen – pl. C₂H₆O esetén etanol (hidroxilcsoport) és dimetil-éter (étercsoport). Forráspontjuk 78,4 °C, illetve −23,7 °C: a különbséget a hidrogénkötés okozza.</li>
        </ul>
        <h4>Kidolgozott példa – hány konstitúciós izomerje van a C₄H₉Cl-nek?</h4>
        <div class="step-list">
          <div>1. <b>Adatok és összefüggés:</b> a C₄H₉Cl telített halogénszármazék, a klór egy hidrogént helyettesít. Először a C₄H₁₀ két vázát kell figyelembe venni: bután és 2-metilpropán.</div>
          <div>2. <b>Bután váz:</b> a szénlánc kétféle szénatomja különbözik. A terminális C1-re kerülve: <b>1-klórbután</b>; a belső C2-re kerülve: <b>2-klórbután</b>. A C3 és C4 a szimmetria miatt nem ad új vegyületet.</div>
          <div>3. <b>2-metilpropán váz:</b> kétféle szénatom van. A három metilcsoport bármelyikén: <b>1-klór-2-metilpropán</b>; a központi szénen: <b>2-klór-2-metilpropán</b>.</div>
          <div>4. <b>Összeszámlálás és ellenőrzés:</b> 2 + 2 = <b>4 konstitúciós izomer</b>. Mindegyik összegképlete C₄H₉Cl, és minden szénatom négy kötéssel rendelkezik. A listában nincs ismétlődés.</div>
        </div>
        <p><span class="badge badge-brand">EMELT</span> A 2-klórbután 2-es szénatomja <b>királis</b> (négy különböző ligandum: H, Cl, CH₃, C₂H₅), ezért két enantiomerje van. Ha a térizomereket is számoljuk, a C₄H₉Cl összesen <b>5 izomer</b>: a négy konstitúciós közül egy kettőre hasad. A hivatalos követelmény középszinten a konstitúciós izomerírást, emelt szinten az optikai izoméria felismerését kéri.</p>
        <div class="step-list">
          <div><b>Számlálási rutin:</b> 1) írd fel a lehetséges szénvázakat; 2) minden vázban keresd a szimmetriát (ekvivalens szénatomok); 3) helyezd el a funkciós csoportot/kettős kötést a különböző pozíciókban; 4) ellenőrizd az összegképletet és a vegyértékeket; 5) emelt szinten nézd meg a királis centrumpot és a cisz–transz lehetőséget.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a szimmetrikus pozíciókat kétszer számoljuk (pl. bután C1 és C4), vagy elfelejtjük az elágazó vázat. C₅H₁₂-nek például <b>3</b> izomerje van: pentán, 2-metilbután és 2,2-dimetilpropán.</div>
      `,
      commonMistakes: [{ mistake: "A szimmetrikus szénatomokat (pl. bután C1 és C4) kétszer számolják.", why: "A szimmetria miatt ezek ekvivalensek: ugyanazt a vegyületet adják." }, { mistake: "Csak a normál láncot nézik, az elágazót elfelejtik.", why: "A C₄H₉Cl négy izomere közül kettő az izobután váza." }],
      summary: ["Az izomerek azonos összegképletű, de eltérő szerkezetű molekulák.", "Konstitúciós izoméria lehet váz-, helyzet- és funkciós izoméria.", "A C₄H₁₀-nek 2, a C₄H₉Cl-nek 4, a C₅H₁₂-nek 3 konstitúciós izomerje van.", "Izomerszámláláskor előbb a vázakat, majd a szubsztituensek helyét kell végigjárni."],
      selfCheck: ["Hány izomerje van a C₄H₉Cl-nek?", "Milyen izoméria van az etanol és a dimetil-éter között?", "Miért nem számít külön izomernek a bután C1 és C4 helyettesítése?"],
      sources: [{ label: "Hivatalos követelmény – 3.1 Izoméria", path: "helyi forrás (2.0: nem mellékelt)", covers: "Konstitúciós izomerjek felírása, izoméria típusai." }, { label: "Zalán Zita – Izoméria", path: "helyi forrás (2.0: nem mellékelt)", covers: "Váz-, helyzet- és funkciós izoméria példái." }]
    },
    {
      id: "szerves-alapok-l3",
      title: "Térizoméria: konformáció, geometriai és optikai izoméria",
      minutes: 18,
      objectives: [
        "Megkülönböztetni a konformációs és konfigurációs izomériát.",
        "Felismerni a cisz–transz (Z/E) izoméria feltételét.",
        "Azonosítani a királis szénatomot és számolni az enantiomereket."
      ],
      prerequisites: ["szerves-alapok-l2", "#/tananyag/kemiai-kotesek"],
      html: `
        <p><b>Sztereoizomerek:</b> azonos az összegképletük és azonos a konstitúciójuk, de <b>különböző a térszerkezetük</b>. Két nagy csoportjuk a konformáció és a konfiguráció.</p>
        <h4>Konformáció – forgatással átalakuló alakok</h4>
        <p>Az etánban a C–C egyszeres kötés mentén szabad forgás lehetséges: a <b>fedő</b> és a <b>nyitott</b> állás konformerek, egymásba alakulnak, energiájuk különbözik (a nyitott állás kedvezőbb). A ciklohexán <b>szék</b> és <b>kád</b> alakot vehet fel; a székben a ligandumok axiális vagy ekvatoriális helyzetűek.</p>
        <h4>Geometriai (cisz–transz) izoméria</h4>
        <p>A kettős kötés körül <b>nincs szabad forgás</b>, mert a π-kötés ezt megakadályozza. Ha mindkét kettős kötéses szénatomhoz két <b>különböző</b> ligandum kapcsolódik, két rögzített térszerkezet jön létre. A but-2-én esetén:</p>
        <table class="mini-table">
          <tr><th>Izomer</th><th>Elrendezés</th><th>Jelölés</th><th>Forráspont</th></tr>
          <tr><td>cisz-but-2-én</td><td>a két CH₃ egyoldalt van</td><td>Z-but-2-én</td><td>kb. 4 °C</td></tr>
          <tr><td>transz-but-2-én</td><td>a két CH₃ egymással szemben van</td><td>E-but-2-én</td><td>kb. 1 °C</td></tr>
        </table>
        <p>A Z (zusammen = együtt) és E (entgegen = szemben) jelölés a nagyobb prioritású csoportok helyzetére utal. A geometriai izomerek fizikai tulajdonságai eltérnek, mert a molekula dipólusa és a csomagolódása más. A kettős kötés egyik végén azonos ligandumok esetén <b>nincs</b> cisz–transz izoméria (pl. but-1-én, 2-metilpropén).</p>
        <h4>Optikai izoméria – a kiralitás</h4>
        <div class="step-list">
          <div>1. Egy szénatom <b>királis centrum</b> (kiralitáscentrum), ha négy <b>különböző</b> atom vagy atomcsoport kapcsolódik hozzá (pl. 2-butanol 2-es C-je: H, OH, CH₃, C₂H₅).</div>
          <div>2. Ilyenkor a molekula kétféle térszerkezetű lehet: a kettő egymás <b>tükörképe</b>, de egymással <b>nem hozható fedésbe</b>. Ezek az <b>enantiomerek</b>.</div>
          <div>3. Az enantiomerek fizikai és kémiai tulajdonságai (olvadáspont, forráspont, oldhatóság) azonosak, de a síkban polarizált fény síkját <b>ellentétes irányba forgatják</b>, és a biológiai hatásuk eltérő lehet. A polarizációs síkot forgató anyag <b>optikailag aktív</b>.</div>
          <div>4. Ha több kiralitáscentrum van, <b>n kiralitáscentrum legfeljebb 2ⁿ izomert</b> eredményez. Azok a térizomerek, amelyek nem egymás tükörképei, <b>diasztereomerek</b>; fizikai tulajdonságaik különbözhetnek.</div>
        </div>
        <p><b>Kidolgozott példa – 3-bróm-2-butanol izomerjei:</b></p>
        <div class="step-list">
          <div>Adatok: CH₃–CH(OH)–CH(Br)–CH₃. A 2-es szén ligandumai: H, OH, CH₃, CH(Br)CH₃ – négy különböző, tehát királis. A 3-as szén ligandumai: H, Br, CH₃, CH(OH)CH₃ – szintén királis.</div>
          <div>Összefüggés: n = 2 kiralitáscentrum → 2² = <b>4 térizomer</b>.</div>
          <div>Rendezés: (2R,3R) és (2S,3S) egy enantiomerpár; (2R,3S) és (2S,3R) egy másik enantiomerpár. Az első enantiomerpár egyik tagja és a második pár egyik tagja között <b>diasztereomer</b> a kapcsolat.</div>
          <div>Ellenőrzés: a két centrum konfigurációja mind a négy kombinációban előfordul, és nincs olyan szimmetria, ami két alakot azonosítana.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a konformereket izomernek nevezni úgy, hogy közben nem lehet őket elkülöníteni; vagy azt hinni, hogy a királis centrumhoz elég két különböző csoport. Négy különböző ligandum kell! Az enantiomereket nem lehet „csak megforgatni” és fedésbe hozni – ez a különbség a konformáció és a konfiguráció között.</div>
      `,
      commonMistakes: [{ mistake: "A konformereket külön izomerként kezelik és izolálhatónak tartják.", why: "A konformerek egyszeres kötés forgatásával egymásba alakulnak, és általában nem különíthetők el." }, { mistake: "Két különböző ligandumból királis centrumot feltételeznek.", why: "A kiralitáshoz négy különböző ligandum szükséges." }],
      summary: ["A sztereoizomerek konstitúciója azonos, térszerkezetük különbözik.", "A kettős kötés miatt a but-2-én cisz- és transz-alakja (Z/E) külön vegyület.", "A királis centrumhoz négy különböző ligandum kell; az enantiomerek tükörképek, de nem fedhetők egymásra.", "n kiralitáscentrum legfeljebb 2ⁿ izomert ad; a nem tükörképi párok diasztereomerek."],
      selfCheck: ["Miért nincs cisz–transz izomerje a but-1-énnek?", "Melyik butanol királis: az 1- vagy a 2-butanol?", "Hány izomerje van a 3-bróm-2-butanolnak?"],
      sources: [{ label: "Hivatalos követelmény – 3.1 Emelt: optikai izoméria", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kiralitás, enantiomerpár, diasztereomerpár, geometriai izomerek." }, { label: "Zalán Zita – Sztereoizoméria", path: "helyi forrás (2.0: nem mellékelt)", covers: "Konformáció, cisz–transz, enantiomerek, diasztereomerek, 2ⁿ szabály." }]
    },
    {
      id: "szerves-alapok-l4",
      title: "Funkciós csoportok és nevezéktan",
      minutes: 15,
      objectives: [
        "Felismerni a tanult funkciós csoportokat a képletben.",
        "Elnevezni egyszerűbb nyílt láncú vegyületeket.",
        "Indokolni, miért határozza meg a funkciós csoport a tulajdonságokat."
      ],
      prerequisites: ["szerves-alapok-l1", "szerves-alapok-l2"],
      html: `
        <p><b>Funkciós csoport:</b> a molekula körülhatárolt része, amely a molekulára jellemző tulajdonságokat alapvetően meghatározza. Ugyanaz a funkciós csoport hasonló reakciókat eredményez, ezért a szerves kémiát funkciós csoportok szerint tagoljuk.</p>
        <table class="mini-table">
          <tr><th>Csoport</th><th>Képlete</th><th>Névtag / előtag</th><th>Példa</th></tr>
          <tr><td>halogén</td><td>−F, −Cl, −Br, −I</td><td>fluor-, klór-, bróm-, jód-</td><td>2-klórpropán</td></tr>
          <tr><td>hidroxil</td><td>−OH</td><td>hidroxi- / -ol</td><td>etanol</td></tr>
          <tr><td>oxo (aldehid)</td><td>−CHO (láncvég)</td><td>-al</td><td>etanal</td></tr>
          <tr><td>oxo (keton)</td><td>&gt;C=O (láncköz)</td><td>-on</td><td>propanon (aceton)</td></tr>
          <tr><td>karboxil</td><td>−COOH</td><td>-sav</td><td>ecetsav</td></tr>
          <tr><td>észter</td><td>−COO−</td><td>-oát (…-sav …-észter)</td><td>etil-acetát</td></tr>
          <tr><td>éter</td><td>−O−</td><td>alkiloxi- / -éter</td><td>dimetil-éter</td></tr>
          <tr><td>amino</td><td>−NH₂</td><td>amino- / -amin</td><td>metil-amin</td></tr>
          <tr><td>nitro</td><td>−NO₂</td><td>nitro-</td><td>nitrobenzol</td></tr>
          <tr><td>amid</td><td>−CONH₂</td><td>-amid</td><td>karbamid</td></tr>
        </table>
        <h4>Szabályos (IUPAC-szerű) elnevezés lépésről lépésre</h4>
        <div class="step-list">
          <div>1. Válaszd ki a <b>leghosszabb szénláncot</b>, amely a legfontosabb funkciós csoportot tartalmazza.</div>
          <div>2. Számozd úgy, hogy a <b>funkciós csoport</b> (vagy többszörös kötés) a <b>lehető legkisebb számot</b> kapja.</div>
          <div>3. A főcsoportot a név végén jelöld (-ol, -al, -on, -sav), a többi csoportot előtagként, sorszámmal.</div>
          <div>4. Több azonos csoportnál használd a di-, tri-, tetra- előtagot; a kettős kötés helyét a szénlánc neve előtt írd (but-2-én).</div>
        </div>
        <p><b>Kidolgozott példa:</b> CH₃–CH(CH₃)–CH₂–CH₂–OH.</p>
        <div class="step-list">
          <div>Adatok: a hidroxilcsoport a láncvégen van; a leghosszabb lánc, ami tartalmazza, 4 szénatomos.</div>
          <div>Számozás: a CHO-hoz közelebbi végtől indulunk, így a hidroxil a C1-en, a metilcsoport a C3-on van.</div>
          <div>Név: <b>3-metilbután-1-ol</b>. Ellenőrzés: 4 C a főlánc + 1 C az oldallánc = 5 C, összegképlete C₅H₁₂O.</div>
          <div>Második példa: CH₂=CH–CH(Cl)–CH₃ → a kettős kötés miatt a bal végtől számozunk: <b>3-klórbut-1-én</b> (nem 2-klórbut-3-én).</div>
        </div>
        <p>A <b>csoportfunkciós név</b> is használatos: az alkilcsoport és a funkciós csoport nevét különírjuk, pl. CH₃CH₂Cl = <b>etil-klorid</b>, (CH₃)₂CHBr = <b>izopropil-bromid</b>. A benzolból származó arilcsoportok: <b>fenil</b> (C₆H₅−) és <b>benzil</b> (C₆H₅CH₂−); diszubsztituált benzoloknál az <b>orto-</b> (1,2), <b>meta-</b> (1,3) és <b>para-</b> (1,4) előtagokat használjuk.</p>
        <div class="callout"><b>Gyakori hiba:</b> a főlánc nem a leghosszabb, vagy a számozás a rossz végről indul. A funkciós csoport elsőbbséget élvez a kettős kötéssel és az oldalláncokkal szemben: a pentán-2-ol C1-től számozódik, még ha az másik végről kisebb számot is adna a metilcsoportnak.</div>
      `,
      commonMistakes: [{ mistake: "A számozást a rossz végről kezdik, mert ott kisebb számot kap egy oldallánc.", why: "A legfontosabb funkciós csoport (vagy a többszörös kötés) elsőbbséget élvez." }, { mistake: "Nem a leghosszabb szénláncot választják főláncnak.", why: "A név a leghosszabb, a fő funkciós csoportot tartalmazó láncon alapul." }],
      summary: ["A funkciós csoport a molekula körülhatárolt része, amely meghatározza a tulajdonságokat.", "A hidroxil, oxo, karboxil, amino, halogén stb. csoportok saját névtagot kapnak.", "A nevezés lépései: leghosszabb lánc, számozás, funkciós csoport jelölése, előtagok betűrendben.", "A csoportfunkciós név az alkilcsoportot és a halogenid/funkciós csoportot különíti el."],
      selfCheck: ["Mi a hidroxilcsoport képlete?", "Hogyan nevezzük a CH₃−CH(CH₃)−CH₂−CH₂−OH-t?", "Mit jelent az orto-, meta-, para- előtag a benzol származékainál?"],
      sources: [{ label: "Hivatalos követelmény – 3.1 Funkciós csoport", path: "helyi forrás (2.0: nem mellékelt)", covers: "Funkciós csoportok felismerése és nevezéktan." }, { label: "Zalán Zita – Funkciós csoportok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Funkciós csoportok táblázata és példák." }]
    },
    {
      id: "szerves-alapok-l5",
      title: "Reakciótípusok és mechanizmusi alapok",
      minutes: 16,
      objectives: [
        "Besorolni egy reakciót a szubsztrátumon végbemenő változás alapján.",
        "Megkülönböztetni a homolitikus és heterolitikus kötéshasadást.",
        "Felismerni a gyökös és ionos mechanizmus jeleit."
      ],
      prerequisites: ["szerves-alapok-l4", "#/tananyag/kemiai-kotesek"],
      html: `
        <p><b>Szubsztrátum:</b> az a szerves vegyület, amelynek szerkezete a reakcióban megváltozik. <b>Reagens:</b> az anyag, amelynek hatására ez megtörténik, és maga is átalakul. <b>Katalizátor:</b> részt vesz a reakcióban, de a végén változatlanul visszamarad.</p>
        <h4>Kötéshasadás és mechanizmus</h4>
        <p><b>Homolízis:</b> a közös elektronpár felbomlik, mindkét atom egy-egy elektront kap → <b>gyökök</b> keletkeznek (fény, hő hatására). <b>Heterolízis:</b> az elektronpár az egyik atomhoz kerül → <b>ionok</b> keletkeznek. Eszerint a mechanizmus <b>gyökös</b> vagy <b>ionos</b> lehet; utóbbin belül az elektrofil (elektront vonzó) és a nukleofil (atommagot kedvelő, elektronpárt adó) reagensek szerepe fontos. <b>Koncertikus</b> (összehangolt) reakcióban minden elektronmozgás egy lépésben történik.</p>
        <table class="mini-table">
          <tr><th>Reakciótípus</th><th>Mi történik?</th><th>Példa</th></tr>
          <tr><td>Szubsztitúció (S)</td><td>egy atom/csoport lecserélődik; társtermék keletkezik</td><td>CH₄ + Cl₂ → CH₃Cl + HCl (fény, gyökös)</td></tr>
          <tr><td>Addíció (Ad)</td><td>két reagens egyesül, a többszörös kötés telítődik; nincs társtermék</td><td>CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br</td></tr>
          <tr><td>Elimináció (E)</td><td>kis molekula lép ki, gyakran kettős kötés keletkezik</td><td>CH₃CH₂Cl + KOH → CH₂=CH₂ + KCl + H₂O</td></tr>
          <tr><td>Kondenzáció</td><td>két molekula egyesül kis molekula (pl. víz) kiválásával</td><td>ecetsav + etanol → etil-acetát + H₂O</td></tr>
          <tr><td>Polimerizáció</td><td>sok kis molekula (monomer) óriásmolekulát alkot, melléktermék nélkül</td><td>n CH₂=CH₂ → (–CH₂–CH₂–)ₙ</td></tr>
        </table>
        <div class="step-list">
          <div><b>Reakció besorolása – rutin:</b> 1) összehasonlítod a kiinduló anyag és a termék szénvázát; 2) megnézed, történt-e kötéshasadás vagy kötésképződés a többszörös kötésen; 3) keresed a társterméket (szubsztitúció/kondenzáció) vagy annak hiányát (addíció/polimerizáció); 4) a körülményekből (fény, hő, katalizátor, oldószer) következtetsz a mechanizmusra.</div>
        </div>
        <p><b>Kidolgozott példa:</b> CH₃–CH=CH₂ + HBr → CH₃–CHBr–CH₃. A kiinduló anyag telítetlen, a termék telített: <b>addíció</b>. Nincs társtermék. A HBr heterolitikusan hasad, a H⁺ elektrofil támadja a kettős kötést; a keletkező karbocation stabilitása dönt a termékről (ezt a <a href="#/tananyag/szenhidrogenek?tab=tananyag">szénhidrogéneknél</a> Markovnyikov-szabályként tárgyaljuk).</p>
        <div class="callout"><b>Gyakori hiba:</b> a polimerizációt kondenzációnak nevezni. A polimerizáció során <b>nincs</b> melléktermék, a polikondenzáció során viszont kis molekula (víz, HCl, ammónia) távozik. Az észterezés tehát kondenzáció, a polietilén képződése addíciós polimerizáció.</div>
        <p><span class="badge badge-brand">EMELT</span> A π-kötés elektronjai könnyen polarizálhatók, ezért a telítetlen vegyületek reakciókészsége nagyobb, mint a telítetteké: az addíció energetikailag kedvező, mert a gyenge π-kötés helyett két erős σ-kötés keletkezik. Ezt a különbséget a brómos vízzel végzett kísérletben is megfigyelhetjük.</p>
      `,
      commonMistakes: [{ mistake: "A polimerizációt kondenzációnak nevezik.", why: "A polimerizációnak nincs mellékterméke, a kondenzációnak van (pl. víz)." }, { mistake: "A homolízist heterolízissel keverik.", why: "Homolíziskor gyökök, heterolíziskor ionok keletkeznek." }],
      summary: ["A reakciókat a szerkezetváltozás (S, Ad, E, kondenzáció, polimerizáció) és a mechanizmus (gyökös/ionos) szerint is csoportosítjuk.", "A szubsztitúciónál társtermék keletkezik, az addíciónál nem.", "A π-kötés gyenge és polarizálható, ezért a telítetlenek addícióra hajlamosak.", "A koncertikus reakció egylépéses, az összetett reakciónak köztiterméke van."],
      selfCheck: ["Melyik reakció ad társterméket: addíció vagy szubsztitúció?", "Mi történik heterolíziskor?", "Sorolj be egy etil-klorid + KOH reakciót!"],
      sources: [{ label: "Hivatalos követelmény – 3.1 Reakciótípusok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szubsztitúció, addíció, polimerizáció; emelt: elimináció, polikondenzáció, π-kötés." }, { label: "Hornyánszky Gábor – Reakciótípusok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Homolízis, heterolízis, mechanizmusfajták." }]
    },
    {
      id: "szerves-alapok-l6",
      title: "Fizikai tulajdonságok és oldhatóság",
      minutes: 12,
      objectives: [
        "Összekapcsolni a másodrendű kölcsönhatásokat a forrásponttal.",
        "Magyarázni a vízben való oldhatóságot a polaritásból.",
        "Összehasonlítani azonos összegképletű izomerek tulajdonságait."
      ],
      prerequisites: ["szerves-alapok-l4", "#/tananyag/kemiai-kotesek"],
      html: `
        <p>A szerves vegyületek olvadás- és forráspontját, oldhatóságát a <a href="#/tananyag/kemiai-kotesek">másodrendű kölcsönhatások</a> határozzák meg. Három tényezőt érdemes sorrendben vizsgálni:</p>
        <div class="step-list">
          <div>1. <b>Hidrogénkötés:</b> van-e O−H, N−H vagy F−H kötés? Ha igen, a forráspont kiugróan magas és a vízoldhatóság jó (rövid lánc esetén).</div>
          <div>2. <b>Polaritás:</b> poláris molekula esetén dipólus–dipólus kölcsönhatás is hat; a C−X, C=O, C−O kötések polárisak.</div>
          <div>3. <b>Méret és alak:</b> minél több az elektron (nagyobb a moláris tömeg), annál erősebb a diszperziós kölcsönhatás. Az elágazás csökkenti a molekula felszínét, ezért <b>alacsonyabb</b> a forráspont; az olvadáspontnál a szimmetria és a csomagolódás számít.</div>
        </div>
        <p><b>Kidolgozott példa – növekvő forráspont rendezése:</b> etán, dimetil-éter, etanol, etán-1,2-diol.</p>
        <div class="step-list">
          <div>Adatok: C₂H₆ (etán), C₂H₆O (dimetil-éter és etanol), C₂H₆O₂ (etán-1,2-diol).</div>
          <div>Összehasonlítás: az etán apoláris, csak diszperziós erők hatnak → legalacsonyabb a forráspont (kb. −89 °C).</div>
          <div>A dimetil-éter poláris (C−O−C), de nincs O−H kötése, ezért nincs hidrogénkötés → kb. −24 °C.</div>
          <div>Az etanol hidroxilcsoportjával hidrogénkötéseket alakít ki → 78,4 °C. A C₂H₆O két funkciós izomere tehát több mint 100 °C-kal különbözik!</div>
          <div>Az etán-1,2-diol két hidroxilcsoportja miatt még több hidrogénkötést képez → kb. 197 °C.</div>
          <div>Eredmény: etán &lt; dimetil-éter &lt; etanol &lt; etán-1,2-diol. Mértékegység: °C; a sorrend indoklása a kötőerők erősségén alapul.</div>
        </div>
        <h4>Oldhatóság</h4>
        <p>Az alapelv: <b>„hasonló a hasonlóban oldódik”</b>. A poláris és hidrogénkötés-képző molekulák (rövid láncú alkoholok, karbonsavak, aceton) vízben jól oldódnak, mert a víz hidrogénkötést alakít ki velük. Ahogy a szénlánc nő, az apoláris rész dominál, és az oldhatóság csökken: az etanol korlátlanul elegyedik vízzel, a bután-1-ol csak mérsékelten, a hosszú láncú alkoholok gyakorlatilag nem oldódnak. Az apoláris szénhidrogének (hexán, benzol) viszont apoláris oldószerekben oldódnak.</p>
        <div class="callout"><b>Gyakori hiba:</b> azt hinni, hogy minden poláris molekula korlátlanul oldódik vízben. A molekula egésze számít: két hidroxilcsoport például növeli az oldhatóságot, egy hosszú C₈-lánc viszont csökkenti. Az olvadáspontnál nem elég a forráspont szabályait alkalmazni: a szimmetrikusabb molekulák (pl. a para-izomerek) jobban csomagolódnak, ezért magasabb olvadáspontúak lehetnek.</div>
      `,
      commonMistakes: [{ mistake: "Minden poláris molekulát korlátlanul vízoldhatónak tartanak.", why: "A hosszú apoláris szénlánc csökkenti az oldhatóságot még hidroxilcsoport mellett is." }, { mistake: "A hidrogénkötést C−H kötésre is feltételezik.", why: "Hidrogénkötéshez O−H, N−H vagy F−H kötés szükséges." }],
      summary: ["A forráspontot a hidrogénkötés, a dipólus és a diszperziós erő sorrendben határozza meg.", "Az elágazás csökkenti a forráspontot a kisebb felszín miatt.", "A hidrogénkötés több mint 100 °C-kal emelheti az azonos összegképletű izomer forráspontját.", "Az oldhatóságra a „hasonló a hasonlóban oldódik” elv érvényes."],
      selfCheck: ["Miért forr magasabban az etanol, mint a dimetil-éter?", "Miért csökkenti az elágazás a forráspontot?", "Miért nem oldódik a hexán vízben?"],
      sources: [{ label: "Hivatalos követelmény – 3.1 Tulajdonságok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Olvadáspontot, forráspontot és oldhatóságot befolyásoló tényezők." }, { label: "Zalán Zita – Izomerek tulajdonságai", path: "helyi forrás (2.0: nem mellékelt)", covers: "C₂H₆O izomerek sűrűsége és forráspontja." }, { label: "Kémiai kötések", path: "helyi forrás (2.0: nem mellékelt)", covers: "Másodrendű kölcsönhatások hatása a tulajdonságokra." }]
    }
  ],
  examTips: [
    "Izomerszámláláskor mindig először írd fel a lehetséges szénvázakat, és csak utána helyezd el a funkciós csoportot – így nem marad ki az elágazó váz.",
    "Két vegyület akkor izomer, ha az összegképletük azonos. Ha csak a tapasztalati képlet azonos, az még nem elég.",
    "A hidrogénkötés keresése az első lépés minden forráspont- és oldhatósági kérdésnél; csak utána jön a dipólus és a diszperzió.",
    "A reakciótípus eldöntéséhez nézd meg a társterméket: ha nincs, addíció vagy polimerizáció; ha van, szubsztitúció vagy kondenzáció.",
    "Királis centrumhoz négy különböző ligandum kell. Ha két csoport azonos, a szénatom akirális – még ha a képlet bonyolultnak is tűnik.",
    "A cisz–transz izomériához a kettős kötés mindkét végén két különböző csoport szükséges; a but-1-énnek nincs geometriai izomere."
  ],
  keyTerms: [
    { term: "szerves vegyület", def: "A szén vegyülete; hagyományosan az élő szervezetből származó anyagok, de Wöhler óta ismert, hogy szervetlen anyagokból is előállítható." },
    { term: "organogén elem", def: "Szerves anyagot képző elem: C, H, O, N, P, S és a halogének." },
    { term: "tetravalencia", def: "A szénatom négy kovalens kötés kialakítására való képessége a négy vegyértékelektronja miatt." },
    { term: "konstitúció", def: "Az atomok kapcsolódási sorrendje a molekulában; a konstitúciós képlet ezt írja le." },
    { term: "konformáció", def: "Az egyszeres kötés mentén történő forgatással létrejövő térbeli elrendezés; az alakok a konformerek." },
    { term: "konfiguráció", def: "Egy adott atom körüli ligandumok rögzített térbeli elrendeződése, amely kötéshasadás nélkül nem változik." },
    { term: "izoméria", def: "Azonos összegképletű, de eltérő szerkezetű molekulák jelensége." },
    { term: "konstitúciós izoméria", def: "Az atomok kapcsolódási sorrendje eltér; lehet váz-, helyzet- és funkciós izoméria." },
    { term: "sztereoizoméria", def: "Azonos konstitúció, de különböző térszerkezet; ide tartozik a geometriai és az optikai izoméria." },
    { term: "kiralitáscentrum", def: "Olyan atom, amelyhez négy különböző ligandum kapcsolódik; ezért a molekula nem azonos a tükörképével." },
    { term: "enantiomerek", def: "Egymás tükörképei, de fedésbe nem hozható molekulák; azonos fizikai tulajdonságaik vannak, de ellentétesen forgatják a polarizált fényt." },
    { term: "diasztereomerek", def: "Nem enantiomer, de nem is azonos térizomerek; több kiralitáscentrum esetén fordulnak elő, tulajdonságaik eltérőek." },
    { term: "funkciós csoport", def: "A molekula körülhatárolt része, amely alapvetően meghatározza a vegyület tulajdonságait és reakcióit." },
    { term: "homológ sor", def: "Azonos funkciós csoportú, egymástól egy CH₂-csoporttal különböző vegyületek sorozata." },
    { term: "polimerizáció", def: "Kis molekulák (monomerek) melléktermék nélkül történő egyesülése óriásmolekulává." }
  ],
  flashcards: [
    { id: "sa-01", q: "Miért tetravalens a szén?", a: "A külső elektronhéján 4 elektron van, így négy kovalens kötést alakít ki; sp³ esetén tetraéderesen, 109,5°-os szögekkel." },
    { id: "sa-02", q: "Mi a különbség a konstitúció és a konformáció között?", a: "A konstitúció az atomok kapcsolódási sorrendje, a konformáció az egyszeres kötés forgatásából származó térbeli elrendezés." },
    { id: "sa-03", q: "Hány konstitúciós izomerje van a C₄H₁₀-nek?", a: "Kettő: a bután és a 2-metilpropán." },
    { id: "sa-04", q: "Hány konstitúciós izomerje van a C₄H₉Cl-nek?", a: "Négy: 1-klórbután, 2-klórbután, 1-klór-2-metilpropán, 2-klór-2-metilpropán." },
    { id: "sa-05", q: "Mikor van cisz–transz izoméria?", a: "Ha a kettős kötés mindkét atomjához két különböző ligandum kapcsolódik, mert a kettős kötés mentén nincs szabad forgás." },
    { id: "sa-06", q: "Mi a királis centrum feltétele?", a: "A szénatomhoz négy különböző atom vagy atomcsoport kapcsolódik." },
    { id: "sa-07", q: "Miben különböznek az enantiomerek?", a: "A síkban polarizált fény síkját ellentétes irányba forgatják, és biológiai hatásuk eltérhet; egyéb fizikai tulajdonságaik azonosak." },
    { id: "sa-08", q: "Hány térizomere lehet n kiralitáscentrusnak?", a: "Legfeljebb 2ⁿ (ha nincs szimmetria miatti azonosulás)." },
    { id: "sa-09", q: "Mi a funkciós csoport?", a: "A molekula körülhatárolt része, amely meghatározza a jellemző tulajdonságokat és reakciókat." },
    { id: "sa-10", q: "Mi a különbség a szubsztitúció és az addíció között?", a: "Szubsztitúcióban egy csoport lecserélődik és társtermék keletkezik; addícióban két reagens egyesül, a többszörös kötés telítődik, társtermék nélkül." },
    { id: "sa-11", q: "Mi a kondenzáció?", a: "Két molekula egyesülése kis molekula (pl. víz) kiválásával." },
    { id: "sa-12", q: "Mi történik homolíziskor?", a: "A kötő elektronpár felbomlik, mindkét atom egy elektront kap, gyökök keletkeznek." },
    { id: "sa-13", q: "Mi a heterolízis?", a: "Az elektronpár az egyik atomhoz kerül, ionok keletkeznek; ez ionos mechanizmust eredményez." },
    { id: "sa-14", q: "Miért forr magasabb hőmérsékleten az etanol, mint a dimetil-éter?", a: "Az etanolban van O−H kötés, így hidrogénkötéseket alakít ki; a dimetil-éterben nincs hidrogénkötés." },
    { id: "sa-15", q: "Hogyan nevezzük a CH₃−CH(CH₃)−CH₂−CH₂−OH-t?", a: "3-metilbután-1-ol: a leghosszabb lánc 4 szénatomos, a hidroxil a C1-en, a metil a C3-on van." },
    { id: "sa-16", q: "Miért oldódik rosszul a hexán vízben?", a: "A hexán apoláris, a víz poláris; közöttük csak gyenge diszperziós kölcsönhatás van, hidratáció nem történik." }
  ],
  experiments: [
    {
      id: "sa-exp1",
      title: "Oldhatóság és hidrogénkötés – melyik oldódik vízben?",
      goal: "Annak megfigyelése, hogyan függ a vízoldhatóság a funkciós csoporttól és a szénlánc hosszától.",
      tools: "Kémcsövek, desztillált víz, etanol (vagy 96%-os alkohol), konyhaecet, étolaj, konyhasó, cukor, kis kanalak.",
      steps: [
        "Töltsünk egy-egy kémcsőbe 2–3 cm³ desztillált vizet.",
        "Adjunk hozzá egy-egy csepp etanolt, ecetet, illetve étolajat, és rázzuk össze.",
        "Külön kémcsőben oldjunk konyhasót, majd cukrot vízben.",
        "Figyeljük meg, melyik anyag elegyedik, és melyik válik el két fázisra.",
        "Ismételjük meg növényi olajjal és vízzel, majd egy csepp mosogatószerrel (emulgálás)."
      ],
      observation: "Az etanol és az ecet korlátlanul elegyedik a vízzel; a só és a cukor feloldódik; az étolaj külön fázist képez, és a mosogatószer hatására emulgálódik.",
      explanation: "Az etanol és az ecet hidrogénkötést alakít ki a vízzel, az ionos sót a víz hidratálja, a cukor sok hidroxilcsoportja miatt oldódik. Az étolaj apoláris, így nem lép kölcsönhatásba a poláris vízzel; a mosogatószer amfifil molekulái emulziót képeznek.",
      equation: "—",
      variables: "Függő: az oldódás mértéke; független: a vizsgált anyag funkciós csoportja és polaritása.",
      control: "Desztillált víz önmagában, valamint azonos térfogatú minták.",
      level: "otthon",
      reqLink: "3.1 Tulajdonságok – az olvadáspont, forráspont és oldhatóságot befolyásoló tényezők",
      safety: "Csak háztartási anyagokat használjunk. Az alkoholt és az ecetet ne ízleljük kísérlet közben, és tartsuk távol nyílt lángtól.",
      video: { search: "oldhatóság víz etanol étolaj hidrogénkötés kísérlet" }
    },
    {
      id: "sa-exp2",
      title: "Izomer modellek – azonos összegképlet, különböző szerkezet",
      goal: "A konstitúciós és térizoméria szemléltetése molekulamodellekkel.",
      tools: "Molekulamodell-készlet vagy gyurma és fogpiszkáló (4 szín: C, H, Cl, OH).",
      steps: [
        "Építsük meg a C₄H₁₀ két vázát: a butánt és a 2-metilpropánt.",
        "Cseréljük egy hidrogén mindegyik modellen klórra, és jegyezzük fel a kapott C₄H₉Cl-izomereket.",
        "Állítsuk össze a but-2-én két alakját, és próbáljuk egymásra illeszteni őket forgatás nélkül.",
        "Építsünk 2-butanolt és tükörképét; ellenőrizzük, hogy fedésbe hozhatók-e."
      ],
      observation: "A C₄H₁₀ két, a C₄H₉Cl négy különböző modell adódik. A but-2-én két alakja forgatással nem alakítható egymásba. A 2-butanol tükörképe nem illeszthető rá a másikra.",
      explanation: "Az első két esetben a kapcsolódási sorrend eltér (konstitúciós izoméria). A but-2-énnél és a 2-butanolnál a konstitúció azonos, de a térszerkezet különbözik (geometriai, illetve optikai izoméria).",
      equation: "—",
      variables: "Függő: az építhető különböző modellek száma; független: a szénváz és a szubsztituensek elhelyezkedése.",
      control: "A kiindulási összegképlet minden modellben azonos.",
      level: "otthon",
      reqLink: "3.1 Izoméria, az izoméria típusai; Emelt: optikai izoméria, kiralitás, enantiomerpár",
      safety: "A fogpiszkáló és a gyurma éles végei miatt figyeljünk a szemre; kisebb gyerekeknek csak szemfelügyelettel.",
      video: { search: "izoméria modell készítés bután izobután enantiomer" }
    }
  ],
  practice: [
    {
      id: "sa-p1", type: "mcq",
      q: "Hány konstitúciós izomerje van a C₄H₁₀-nek?",
      options: ["1", "2", "3", "4"],
      correct: 1,
      explain: "Kettő: a normál láncú bután és az elágazó 2-metilpropán (izobután).",
      retry: "Rajzold le a lehetséges szénvázakat: egy négy szénből álló lánc, illetve egy hármas lánc egy metilcsoporttal."
    },
    {
      id: "sa-p2", type: "mcq",
      q: "Melyik reakció addíció?",
      options: [
        "CH₄ + Cl₂ → CH₃Cl + HCl",
        "CH₂=CH₂ + H₂O → CH₃CH₂OH",
        "CH₃CH₂OH + CH₃COOH → CH₃COOCH₂CH₃ + H₂O",
        "n CH₂=CH₂ → (–CH₂–CH₂–)ₙ"
      ],
      correct: 1,
      explain: "A vízaddíció során a kettős kötés telítődik, és nem keletkezik társtermék. Az első szubsztitúció, a harmadik kondenzáció, a negyedik polimerizáció.",
      retry: "Keresd a társterméket, és nézd meg, eltűnik-e a kettős kötés."
    },
    {
      id: "sa-p3", type: "numeric",
      q: "Hány konstitúciós izomerje van a C₆H₁₄-nek?",
      answer: 5, unit: "db", tolerance: 0,
      steps: [
        "Adatok: C₆H₁₄ telített, nyílt láncú alkán (CₙH₂ₙ₊₂).",
        "Összefüggés: először a lehetséges szénvázakat kell felsorolni.",
        "Normál lánc: hexán (1).",
        "Egy metil-oldallánc: 2-metilpentán és 3-metilpentán (2, 3).",
        "Két metil-oldallánc: 2,2-dimetilbután és 2,3-dimetilbután (4, 5).",
        "Ellenőrzés: mind az öt képlete C₆H₁₄, és nincs két azonos váz; a válasz 5 izomer."
      ],
      explain: "A szisztematikus vázépítés: 6, 5+1, 4+2, 3+3 szénatomos főláncok; a 3+3 esetben a 2,3-dimetilbután azonos a 3,2-vel, ezért csak egyszer számít.",
      retry: "Ne felejtsd el a két metilcsoporttal rendelkező vázakat sem, és ellenőrizd a szimmetriát."
    },
    {
      id: "sa-p4", type: "numeric",
      q: "Hány konstitúciós izomerje van a C₄H₉Cl-nek?",
      answer: 4, unit: "db", tolerance: 0,
      steps: [
        "Adatok: a C₄H₁₀-nek két váza van: bután és 2-metilpropán.",
        "Bután: a klór a C1-en (1-klórbután) vagy a C2-n (2-klórbután) lehet; a C3 és C4 szimmetrikus.",
        "2-metilpropán: a klór a metilcsoporton (1-klór-2-metilpropán) vagy a központi szénen (2-klór-2-metilpropán) lehet.",
        "Összesen 2 + 2 = 4 konstitúciós izomer.",
        "Megjegyzés: a 2-klórbután királis, így térizomereket is számolva 5 izomer adódik."
      ],
      explain: "A négy konstitúciós izomer: 1-klórbután, 2-klórbután, 1-klór-2-metilpropán, 2-klór-2-metilpropán.",
      retry: "Vizsgáld külön a bután és az izobután vázat, és figyelj a szimmetrikus szénatomokra."
    },
    {
      id: "sa-p5", type: "text",
      qHtml: "<p>Három, egyenként azonosítatlan, szobahőmérsékleten folyékony minta (A, B, C) vizsgálatának eredményei:</p><table class='mini-table'><tr><th>Minta</th><th>Vízben oldódik</th><th>Brómos víz (tanári bemutató)</th><th>pH (univerzális indikátor)</th></tr><tr><td>A</td><td>igen, korlátlanul</td><td>nem színtelenít</td><td>semleges</td></tr><tr><td>B</td><td>nem</td><td>elszínteleníti</td><td>semleges</td></tr><tr><td>C</td><td>igen</td><td>nem színtelenít</td><td>savas (pH ≈ 3)</td></tr></table><p>A minták lehetséges anyagai: etanol, hexán, ecetsav, propén, éter.</p>",
      q: "A kísérleti adatok alapján azonosítsd az A, B és C mintákat, és indokold a döntést!",
      answer: "A = etanol: vízben korlátlanul oldódik a hidroxilcsoport miatt, semleges, és nincs kettős kötése, ezért nem színteleníti a brómos vizet. B = hexán: apoláris, vízben nem oldódik, telített, így nem reagál brómmal (propén színtelenítene, de az gáz). C = ecetsav: karboxilcsoportja miatt vízoldható és savas kémhatású, brómos vizet nem színtelenít.",
      keywords: ["etanol", "hexán", "ecetsav", "hidrogénkötés", "savas", "apoláris"],
      accept: ["A etanol; B hexán; C ecetsav", "A: etanol, B: hexán, C: ecetsav"],
      explain: "A három megfigyelés együtt egyértelmű: a vízoldhatóság és a pH a funkciós csoportra, a brómos víz a telítettségre utal.",
      retry: "Nézd meg először a pH-t, majd a vízoldhatóságot, végül a brómos vízre adott választ."
    },
    {
      id: "sa-p6", type: "text",
      q: "Nevezd el a CH₂=CH−CH(Cl)−CH₃ vegyületet, és indokold a számozást!",
      answer: "3-klórbut-1-én. A leghosszabb lánc 4 szénatomos és tartalmazza a kettős kötést. A számozást a kettős kötéshez közelebbi végről kezdjük, így a kettős kötés az 1, a klór a 3. helyen van. A fordított számozás (2-klórbut-3-én) helytelen, mert a többszörös kötésnek kisebb sorszám jár.",
      keywords: ["3-klórbut-1-én", "kettős kötés", "kisebb sorszám", "leghosszabb lánc"],
      explain: "A nevezéktanban a többszörös kötés elsőbbséget élvez a halogén szubsztituensszel szemben.",
      retry: "A kettős kötés helyét mindig a kisebb számmal jelöld."
    },
    {
      id: "sa-p7", type: "mcq",
      q: "Melyik szénatom királis a 3-metilpentánban?",
      options: ["A C1 (metilcsoport)", "A C3 (a metilcsoportot hordozó szén)", "A C2 (CH₂-csoport)", "Egyik sem"],
      correct: 3,
      explain: "A C3-hoz H, CH₃ és két azonos C₂H₅-csoport kapcsolódik, így a C3 nem királis. A C1 és C2 szénatomhoz is legalább két azonos ligandum tartozik, tehát egyik sem királis.",
      retry: "Négy különböző ligandum kell! A 3-metilpentánban minden szénatomhoz legalább két azonos csoport kapcsolódik."
    },
    {
      id: "sa-p8", type: "text",
      q: "Magyarázd meg, miért különbözik több mint 100 °C-kal az etanol és a dimetil-éter forráspontja!",
      answer: "Mindkettő összegképlete C₂H₆O, tehát funkciós izomerek. Az etanol hidroxilcsoportja O−H kötést tartalmaz, így a molekulák között erős hidrogénkötések alakulnak ki, amelyek szétbontásához sok energia kell (78,4 °C). A dimetil-éterben a hidrogének szénhez kapcsolódnak, nincs O−H kötés, ezért csak gyengébb dipólus–dipólus és diszperziós erők hatnak (−23,7 °C).",
      keywords: ["hidrogénkötés", "O−H", "funkciós izomer", "dipólus", "78", "−24"],
      explain: "A hidrogénkötés a legerősebb másodrendű kölcsönhatás; jelenléte a legfontosabb magyarázó tényező.",
      retry: "Keresd az O−H kötést a két képletben."
    },
    {
      id: "sa-p9", type: "text",
      q: "Összetett szintézisfeladat: propánból kiindulva állíts elő propán-2-olt két lépésben! Írd fel a reakciókat, nevezd meg a reakciótípusokat, és magyarázd, miért nem a propán-1-ol lesz a főtermék.",
      answer: "1. lépés: CH₃−CH₂−CH₃ + Cl₂ → CH₃−CHCl−CH₃ + HCl (fény hatására, gyökös szubsztitúció). A másodrendű szénatomon lévő H helyettesítődik, mert a másodrendű gyök stabilabb, ezért a 2-klórpropán a főtermék. 2. lépés: CH₃−CHCl−CH₃ + NaOH(aq) → CH₃−CH(OH)−CH₃ + NaCl (nukleofil szubsztitúció, OH⁻ támad). A propán-1-ol csak kis mennyiségben keletkezik az első lépésben, mert a primer gyök kevésbé stabil, így a primer C-n történő klórozás kedvezőtlenebb.",
      keywords: ["gyökös szubsztitúció", "2-klórpropán", "nukleofil szubsztitúció", "másodrendű", "NaOH", "fény"],
      accept: ["Br₂ alkalmazása is megfelelő: 2-brómpropán → propán-2-ol", "A két lépés: halogénezés, majd hidrolízis"],
      explain: "A feladat összekapcsolja a gyökös halogénezést (szénhidrogének) a nukleofil szubsztitúcióval (halogéntartalmú vegyületek).",
      retry: "Először halogénezz fény hatására, majd hidrolizáld lúggal; a gyök stabilitása dönt a főtermékről."
    },
    {
      id: "sa-p10", type: "text",
      q: "Egy vegyület összegképlete C₃H₆O. Írj fel két különböző funkciós izomert, és mondd meg, melyik ad ezüsttükör-próbát!",
      answer: "Két lehetséges funkciós izomer: a propanal (CH₃−CH₂−CHO, aldehidcsoport) és a propanon (aceton, CH₃−CO−CH₃, ketoncsoport), illetve a prop-2-én-1-ol (allyl-alkohol, hidroxil- és kettős kötéssel). Az ezüsttükör-próbát a propanal adja, mert aldehidcsoportja könnyen oxidálódik karbonsavvá és ezüstöt választ le; a keton nem adja.",
      keywords: ["propanon", "propanal", "aldehid", "ezüsttükör", "keton"],
      explain: "A C₃H₆O összegképlet CₙH₂ₙO alapján telítetlen: lehet oxovegyület (propanal, propanon) vagy alkenol. Az aldehid megkülönböztető próbája az ezüsttükör-reakció.",
      retry: "Az aldehidcsoport a lánc végén (−CHO) van, és redukálja az ammóniás ezüst-nitrátot."
    }
  ],
  pretest: [
    {
      id: "sa-d1", type: "mcq",
      q: "Mennyi kovalens kötést alakít ki egy szénatom telített vegyületben?",
      options: ["2", "3", "4", "5"],
      correct: 2,
      explain: "A szén négy vegyértékelektronja miatt négy kovalens kötést alakít ki (tetravalencia).",
      retry: "Gondolj a metánra: CH₄."
    },
    {
      id: "sa-d2", type: "mcq",
      q: "Melyik páros konstitúciós izomer?",
      options: [
        "bután és 2-metilpropán",
        "cisz-but-2-én és transz-but-2-én",
        "(R)-2-butanol és (S)-2-butanol",
        "etán fedő és nyitott konformációja"
      ],
      correct: 0,
      explain: "A bután és a 2-metilpropán összegképlete azonos (C₄H₁₀), de a kapcsolódási sorrend eltér. A második és harmadik térizomer, a negyedik konformerpár.",
      retry: "A konstitúciós izomérában az atomok kapcsolódási sorrendje változik meg."
    },
    {
      id: "sa-d3", type: "mcq",
      q: "Mi keletkezik homolíziskor?",
      options: ["ionok", "gyökök", "dipólusok", "komplex ionok"],
      correct: 1,
      explain: "A kötő elektronpár szétválásakor mindkét atom egy-egy elektront kap: gyökök keletkeznek.",
      retry: "A homolízis szó a „homos” (azonos) szóból jön: mindkét fél azonos elektronkap."
    },
    {
      id: "sa-d4", type: "text",
      q: "Mi a funkciós csoport, és miért fontos?",
      answer: "A funkciós csoport a molekula körülhatárolt része, amely alapvetően meghatározza a vegyület tulajdonságait és reakcióit. Ugyanaz a funkciós csoport hasonló reakciókat eredményez, ezért a szerves vegyületeket funkciós csoportjuk szerint csoportosítjuk.",
      keywords: ["körülhatárolt rész", "tulajdonság", "reakció", "csoportosítás"]
    },
    {
      id: "sa-d5", type: "text",
      q: "Miért magasabb az etanol forráspontja a dimetil-éterénél?",
      answer: "Az etanolban van O−H kötés, ezért a molekulák hidrogénkötést alakítanak ki egymással. A dimetil-éterben nincs O−H kötés, így csak gyengébb kölcsönhatások hatnak.",
      keywords: ["hidrogénkötés", "O−H", "dimetil-éter"]
    }
  ],
  recall: [
    { id: "sa-r1", lessonId: "szerves-alapok-l1", q: "Mekkora a kötésszög sp³ hibridizációjú szén körül?", a: "109,5° (tetraéderes)", accept: ["109.5°", "109,5 fok", "109,5 °", "tetraéderes"] },
    { id: "sa-r2", lessonId: "szerves-alapok-l1", q: "Ki döntötte meg a vis vitalis elméletét, és mivel?", a: "Wöhler, 1828-ban karbamidot állított elő ammónium-cianátból", accept: ["Wöhler", "karbamid", "ammónium-cianát"] },
    { id: "sa-r3", lessonId: "szerves-alapok-l2", q: "Hány konstitúciós izomerje van a C₅H₁₂-nek?", a: "3: pentán, 2-metilbután, 2,2-dimetilpropán", accept: ["3", "három"] },
    { id: "sa-r4", lessonId: "szerves-alapok-l2", q: "Mi a különbség a váz- és a funkciós izoméria között?", a: "Vázizoméria: a szénváz elágazása eltér. Funkciós izoméria: más funkciós csoport van jelen.", accept: ["szénváz", "funkciós csoport", "kapcsolódási sorrend"] },
    { id: "sa-r5", lessonId: "szerves-alapok-l3", q: "Melyik buténnek van cisz–transz izomere?", a: "A but-2-énnek (a but-1-énnek és a 2-metilpropénnek nincs).", accept: ["but-2-én", "2-butén", "cisz-transz but-2-én"] },
    { id: "sa-r6", lessonId: "szerves-alapok-l3", q: "Hány izomerje lehet két kiralitáscentrum esetén?", a: "Legfeljebb 4 (2²).", accept: ["4", "négy", "2^2"] },
    { id: "sa-r7", lessonId: "szerves-alapok-l4", q: "Mi a hidroxilcsoport képlete, és melyik névtag jelöli?", a: "−OH; a névben a -ol végződés (vagy a hidroxi- előtag).", accept: ["OH", "−OH", "hidroxi", "-ol"] },
    { id: "sa-r8", lessonId: "szerves-alapok-l5", q: "Melyik reakciótípusnál keletkezik társtermék: addíció vagy szubsztitúció?", a: "A szubsztitúciónál (pl. CH₄ + Cl₂ → CH₃Cl + HCl).", accept: ["szubsztitúció", "helyettesítés"] }
  ]
};
