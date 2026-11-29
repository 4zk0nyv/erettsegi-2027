/* Források: helyi forrás (2.0: nem mellékelt) (3.9 Műanyagok, 3430–3480. sor);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt);
   helyi forrás (2.0: nem mellékelt) */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["muanyagok"] = {
  intro: "<p>A műanyagok a 20. század legnagyobb anyagi találmányai: könnyűek, olcsók, formálhatók és kémiailag ellenállók. Ugyanakkor épp ezek a tulajdonságaik okozzák a hulladékproblémát. A témakör kulcsa a polimerizáció: hogyan lesz egy kis monomerből több ezer egységből álló lánc, és hogyan változtatja meg a térhálósodás a viselkedését. A <a href=\"#/tananyag/szerves-alapok\">szerves alapok</a> és a <a href=\"#/tananyag/kemiai-kotesek\">kémiai kötések</a> ismerete itt is alapvető.</p>",
  meta: {
    level: "emelt",
    estimatedMinutes: 95,
    objectives: [
      "Felírni egy adott monomer láncpolimerizációs egyenletét.",
      "Megkülönböztetni a polimerizációt és a polikondenzációt melléktermék alapján.",
      "Csoportosítani a műanyagokat hőviselkedés, eredet és fő lánc szerint.",
      "Ismertetni a PE, PP, PVC, PS, PET, PA és bakelit felépítését és felhasználását.",
      "Magyarázni az újrahasznosítás és a mikroműanyagok környezeti vonatkozásait."
    ],
    prerequisites: [
      { id: "szerves-alapok", title: "A szerves vegyületek alapjai", why: "A kettős kötés addíciója és a kondenzáció itt jelenik meg ipari méretben." },
      { id: "szerves-alapok.2", title: "Szénhidrogének", why: "Az alkének (etilén, propilén, sztirol) a legfontosabb monomerek." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A láncok közötti kötések erőssége határozza meg a termoplaszt és a duroplaszt tulajdonságait." }
    ],
    overview: [
      "Láncpolimerizáció: kettős kötések addíciója, nincs melléktermék.",
      "Polikondenzáció: többfunkciós monomerek, kis molekula (H₂O) kilép.",
      "Termoplaszt, duroplaszt, elasztomér – térhálósodás és hőviselkedés.",
      "A legfontosabb műanyagok: PE, PP, PVC, PS, PET, PA, bakelit, szilikon.",
      "Adalékok, kopolimerek, újrahasznosítás, mikroműanyag."
    ],
    route: [
      "1. Láncpolimerizáció – addíciós műanyagok",
      "2. Polikondenzáció – PET, nejlon, bakelit, szilikon",
      "3. Csoportosítás, térhálósodás, adalékok",
      "4. Környezeti hatás és újrahasznosítás"
    ],
    sources: [
      { label: "Hivatalos követelmény – 3.9 Műanyagok", path: "helyi forrás (2.0: nem mellékelt)", covers: "A teljes 3.9 fejezet: eredet, feldolgozás, polimerizációs és polikondenzációs műanyagok, környezetvédelem (3430–3480. sor)." },
      { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Polimerizáció, polikondenzáció, műanyagok szerkezete és tulajdonságai." },
      { label: "Műanyagok – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Egyetemi előadás: műanyagok osztályozása, előállítása, alkalmazásai." },
      { label: "Kísérletek emelt érettségire", path: "helyi forrás (2.0: nem mellékelt)", covers: "Műanyagok azonosítása, égetési próba kísérleti háttere." }
    ]
  },
  sections: [
    {
      id: "muanyagok-l1",
      title: "Láncpolimerizáció – addíciós műanyagok",
      minutes: 28,
      objectives: [
        "Felírni a láncpolimerizáció egyenletét adott monomerre.",
        "Magyarázni a gyökös polimerizáció alaplépéseit.",
        "Kiszámolni a polimer moláris tömegét a láncegységből.",
        "Felsorolni a legfontosabb addíciós műanyagokat és felhasználásukat."
      ],
      prerequisites: ["#/tananyag/szerves-alapok – addíció", "#/tananyag/szenhidrogenek – alkének"],
      html: `
        <p>A <b>láncpolimerizáció</b> (addíciós polimerizáció) során telítetlen monomerek – általában alkének – kettős kötése nyílik meg, és az egységek <b>melléktermék nélkül</b> kapcsolódnak össze hosszú lánccá. A kiinduló molekulát <b>monomernek</b>, az ismétlődő egységet <b>láncegységnek</b>, a végterméket <b>polimernek</b> nevezzük. Az n a polimerizációs fok, azaz a láncegységek száma.</p>
        <div class="formula-block">n CH₂=CH₂ → [–CH₂–CH₂–]<sub>n</sub> &nbsp; (polietilén, PE)</div>
        <p>A láncegység összegképlete megegyezik a monomerével, mert nem távozik semmi. A polimer moláris tömege ezért: <b>M(polimer) = n · M(monomer)</b>.</p>
        <h4>A gyökös polimerizáció lépései <span class="badge badge-brand">EMELT</span></h4>
        <div class="step-list">
          <div>1. <b>Indítás:</b> egy iniciátor (pl. peroxid) homolitikusan bomlik le, és szabad gyököt képez, amely a monomer kettős kötésére támad.</div>
          <div>2. <b>Láncnövekedés:</b> az új gyök mindig egy újabb monomerhez kapcsolódik, és a gyökös centrum a lánc végén vándorol. Ez több ezer lépésben ismétlődik.</div>
          <div>3. <b>Lánclezárás:</b> két gyökös láncvég összekapcsolódása (rekombináció) vagy diszproporcionálás révén a növekedés leáll.</div>
          <div>4. <b>Átvitel:</b> a gyök átugrik egy másik molekulára (pl. oldószerre), és új lánc indul. Ez korlátozza a lánchosszt.</div>
        </div>
        <h4>A legfontosabb addíciós polimerek</h4>
        <div class="step-list">
          <div>1. <b>Polietilén (PE):</b> n CH₂=CH₂ → [–CH₂–CH₂–]ₙ. Két fajtája: a magas nyomáson készült <b>LDPE</b> (elágazó, puha, átlátszó – fólia), és a koordinációs katalizátorral készült <b>HDPE</b> (lineáris, keményebb – cső, flakon). Sűrűsége kisebb a vízénél, ezért úszik.</div>
          <div>2. <b>Polipropilén (PP):</b> n CH₂=CH–CH₃ → [–CH₂–CH(CH₃)–]ₙ. Keményebb, hőállóbb a PE-nél; élelmiszer-csomagolás, textil, autóipar.</div>
          <div>3. <b>Polivinil-klorid (PVC):</b> n CH₂=CHCl → [–CH₂–CHCl–]ₙ. A Cl oldallánc miatt poláris, kemény; lágyítóval lágyítható. Csövek, ablakkeretek, padló, kábelköpeny. Égetésekor <b>HCl</b> keletkezik.</div>
          <div>4. <b>Polisztirol (PS):</b> n CH₂=CH–C₆H₅ → [–CH₂–CH(C₆H₅)–]ₙ. Aromás oldallánc, üvegszerű, törékeny; hungarocell (habosított PS), dobozok.</div>
          <div>5. <b>Politetrafluor-etilén (PTFE, teflon):</b> n CF₂=CF₂ → [–CF₂–CF₂–]ₙ. Rendkívül ellenálló, csúszós, hőálló; edénybevonat, tömítések.</div>
          <div>6. <b>Polimetil-metakrilát (PMMA, plexi):</b> átlátszó, kemény, üveg helyettesítésére használják.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a polimer képletét úgy írják, mintha a monomer kettős kötése megmaradna: [CH₂=CH₂]ₙ. A polimerizációkor a <b>kettős kötés egyszeresre változik</b>, ezért a láncegység [–CH₂–CH₂–].</div>
        <h4>Kidolgozott példa – polietilén moláris tömege</h4>
        <div class="step-list">
          <div><b>Adatok:</b> etilén monomer, M(C₂H₄) = 28,0 g/mol; polimerizációs fok n = 1000.</div>
          <div><b>Összefüggés:</b> M(polimer) = n · M(monomer), mert nincs melléktermék.</div>
          <div><b>Behelyettesítés:</b> M = 1000 · 28,0 g/mol = 28 000 g/mol.</div>
          <div><b>Mértékegység-ellenőrzés:</b> (láncegységek száma) · (g/mol) = g/mol.</div>
          <div><b>Ellenőrzés:</b> 28,0 g monomerből 28,0 g polimer lesz, akárhány egység kapcsolódik – a tömegmegmaradás miatt.</div>
          <div><b>Értelmezés:</b> a kapott moláris tömeg átlagos érték: a valódi mintában különböző hosszúságú láncok vannak. Ezért a műanyagoknak nincs éles olvadáspontja, hanem lágyulási tartománya van.</div>
        </div>
        <p><b>Emelt szinten túl:</b> a gyökös mechanizmust az <a href=\"#/tananyag/szenhidrogenek\">alkének addíciójánál</a> tanult elektronmozgásokkal lehet levezetni; a koordinációs (Ziegler–Natta) polimerizáció viszont ionos jellegű, és szabályozza a lánc elágazását.</p>
      `,
      commonMistakes: [
        { mistake: "A polimer láncegységében meghagyják a kettős kötést.", why: "A polimerizáció a kettős kötést nyitja meg: a láncegységben egyszeres kötések vannak." },
        { mistake: "A polimerizációnál vizet írnak melléktermékként.", why: "A láncpolimerizáció addíció: nincs melléktermék. A víz a polikondenzációra jellemző." },
        { mistake: "A PVC monomerjét vinil-klorid helyett klórozott etilénnek nevezik anélkül, hogy felírnák.", why: "A helyes monomer a vinil-klorid: CH₂=CHCl; a láncegység [–CH₂–CHCl–]." },
        { mistake: "A polimer moláris tömegét a monomerével azonosnak hiszik.", why: "A polimer moláris tömege n-szerese a monomerének (n pedig több száz vagy ezer)." }
      ],
      summary: [
        "A láncpolimerizáció telítetlen monomerek addíciója, melléktermék nélkül.",
        "A láncegység megegyezik a monomerrel, de a kettős kötés egyszeresre változik.",
        "M(polimer) = n · M(monomer); a polimerizációs fok változó, ezért átlagos M.",
        "PE, PP, PVC, PS, PTFE és PMMA a legfontosabb addíciós műanyagok."
      ],
      selfCheck: [
        "Írd fel a polipropilén polimerizációs egyenletét!",
        "Miért nincs mellékterméke a láncpolimerizációnak?",
        "Mekkora egy 500 egységből álló PVC-lánc moláris tömege? (M(láncegység) = 62,5 g/mol)",
        "Mi a különbség az LDPE és az HDPE között?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.9.2.1 Polimerizációs műanyagok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Polietilén, teflon, PVC, polipropilén, polisztirol, plexi, műgumi; polimerizációs egyenlet (3450–3463. sor)." },
        { label: "Műanyagok – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Addíciós polimerizáció és a legfontosabb polimerek." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Polimerizációs mechanizmusok." }
      ]
    },
    {
      id: "muanyagok-l2",
      title: "Polikondenzáció – PET, nejlon, bakelit, szilikon",
      minutes: 30,
      objectives: [
        "Felismerni a polikondenzáció jellemzőjét: a kis molekula kilépését.",
        "Felírni a PET és a poliamid képződésének egyenletét.",
        "Magyarázni a bakelit térhálósodását.",
        "Összehasonlítani a polimerizáció és a polikondenzáció termékeit."
      ],
      prerequisites: ["muanyagok-l1 – láncpolimerizáció", "#/tananyag/szerves-alapok – kondenzáció", "#/tananyag/oxigen-tartalmu – észterek"],
      html: `
        <p>A <b>polikondenzáció</b> során legalább két funkciós csoportot hordozó monomerek kapcsolódnak össze, és minden kötés kialakulásakor egy <b>kis molekula</b> – leggyakrabban víz, ritkábban HCl vagy ammónia – távozik. A láncegység összegképlete ezért <b>nem</b> egyezik meg a monomerekével. A hivatalos követelmény 3.9.2.2 pontja kifejezetten kéri a felsorolt polikondenzációs műanyagok alapegységeit és felhasználását.</p>
        <h4>Poliészter (PET, terilén)</h4>
        <p>Alapanyagok: <b>tereftálsav</b> (HOOC–C₆H₄–COOH) és <b>etilén-glikol</b> (HO–CH₂–CH₂–OH). Az észtercsoportok kötik össze a láncot:</p>
        <div class="formula-block">n HOOC–C₆H₄–COOH + n HO–CH₂–CH₂–OH → [–OC–C₆H₄–COO–CH₂–CH₂–O–]<sub>n</sub> + (2n−1) H₂O</div>
        <p>A tankönyvek gyakran 2n H₂O-val írják; egyetlen lineáris láncnál a pontos szám <b>(2n−1)</b>, mert a két láncvégen marad egy-egy nem reagált csoport. PET-palack, textilszál (terilén), fólia. A PET a legjobban újrahasznosítható műanyagok egyike.</p>
        <h4>Poliamid (PA, nejlon)</h4>
        <p>A <b>nejlon-6,6</b> alapanyagai: adipinsav (HOOC–(CH₂)₄–COOH) és hexametilén-diamin (H₂N–(CH₂)₆–NH₂).</p>
        <div class="formula-block">n H₂N–(CH₂)₆–NH₂ + n HOOC–(CH₂)₄–COOH → [–NH–(CH₂)₆–NH–CO–(CH₂)₄–CO–]<sub>n</sub> + (2n−1) H₂O</div>
        <p>A láncban <b>amidkötések</b> (–CO–NH–) vannak – ugyanazok, mint a peptidekben <a href=\"#/tananyag/feherjek\">fehérjék</a>. A hidrogénkötések közöttük erősek, ezért a nejlon szilárd, rugalmas szál. Harisnya, horgászzsinór, fogkefe, autóalkatrészek.</p>
        <h4>Fenoplaszt (bakelit) és aminoplasztok</h4>
        <p>A <b>bakelit</b> fenol és formaldehid (HCHO) polikondenzációja, vízkilépéssel. A fenolgyűrű több helyen is reagál, ezért a molekulák <b>térhálósan</b> kapcsolódnak: a végtermék kemény, hőre nem lágyuló, elektromos szigetelő. Régi rádióházak, fogantyúk, kapcsolók. Az <b>aminoplasztok</b> (pl. melamin-formaldehid) hasonló elven készülnek, és kemény, hőálló felületeket adnak (pl. melamin étkészlet).</p>
        <h4>Szilikonok <span class="badge badge-brand">EMELT</span></h4>
        <p>A szilikonok fő lánca <b>szervetlen</b>: –Si–O–Si–O– ismétlődés, a szilícium oldalláncai szerves csoportok (pl. –CH₃). A hivatalos követelmény emelt szinten külön kiemeli a szerves, illetve szervetlen láncú műanyagok megkülönböztetését. Hőállóak, hidrofóbok, rugalmasak: tömítések, orvosi eszközök, kozmetika, sütőformák.</p>
        <div class="callout"><b>Gyakori hiba:</b> a PET-et polimerizációs terméknek hiszik, mert „palack”. A PET <b>poliészter</b>, azaz polikondenzációs termék: a gyártás során víz távozik. A palack maga PET, de a PVC is használatos volt – azonosításukhoz kémiai próba kell.</div>
        <h4>Kidolgozott példa – hidrolízis visszaadja a monomereket</h4>
        <div class="step-list">
          <div><b>Adatok:</b> egy lineáris PET-lánc 100 láncegységet tartalmaz, tehát két láncvégén kivétellel 199 észterkötés van.</div>
          <div><b>Összefüggés:</b> minden észterkötés hidrolízise egy mol vizet fogyaszt, és egy monomerpárt szabadít fel.</div>
          <div><b>Behelyettesítés:</b> 1 mol polimer teljes hidrolíziséhez 199 mol víz kell; m(H₂O) = 199 · 18,0 g = 3582 g.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol · g/mol = g.</div>
          <div><b>Értelmezés:</b> a polikondenzáció fordítottja a hidrolízis – ez a kémiai újrahasznosítás alapja. A keletkező tereftálsav és etilén-glikol újra polimerizálható.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A polikondenzációnál is azt írják, hogy nincs melléktermék.", why: "A polikondenzáció lényege épp a kis molekula (általában H₂O) kilépése." },
        { mistake: "A PET láncegységét a két monomer összegképletének hiszik.", why: "A két monomer vízveszteséggel kapcsolódik: a láncegység C₁₀H₈O₄, nem pedig C₁₂H₁₄O₆." },
        { mistake: "A bakelitot termoplasztnak mondják.", why: "A bakelit erősen térhálós duroplaszt: melegítésre nem lágyul, nem olvad." },
        { mistake: "A szilikon fő láncát szénláncnak hiszik.", why: "A szilikon fő lánca –Si–O–, tehát szervetlen; a szerves csoportok csak oldalláncok." }
      ],
      summary: [
        "A polikondenzáció kis molekula (H₂O) kilépésével jár.",
        "PET: tereftálsav + etilén-glikol → poliészter; PA: diamin + dikarbonsav → poliamid.",
        "A bakelit fenol + formaldehid térhálós polikondenzátuma: duroplaszt.",
        "A szilikon fő lánca szervetlen –Si–O– lánc."
      ],
      selfCheck: [
        "Miben különbözik a polikondenzáció a láncpolimerizációtól?",
        "Melyik két monomerből készül a PET?",
        "Miért nem olvad meg a bakelit?",
        "Hány mol víz kell 100 láncegységből álló PET hidrolíziséhez?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.9.2.2 Polikondenzációs műanyagok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szilikonok, fenoplasztok, aminoplasztok, poliészterek, poliamidok alapegységei és felhasználása (3464–3470. sor)." },
        { label: "Műanyagok – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Polikondenzációs műanyagok." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Észteresítés, amidképződés, polikondenzáció." }
      ]
    },
    {
      id: "muanyagok-l3",
      title: "Csoportosítás, térhálósodás, kopolimerek és adalékok",
      minutes: 27,
      objectives: [
        "Megkülönböztetni a termoplasztot, a duroplasztot és az elasztomert.",
        "Magyarázni a térhálósodás és a vulkanizálás hatását.",
        "Ismertetni a kopolimereket és a leggyakoribb adalékokat.",
        "Összekapcsolni a szerkezetet a hőviselkedéssel."
      ],
      prerequisites: ["muanyagok-l1 – addíciós polimerek", "muanyagok-l2 – polikondenzáció", "#/tananyag/kemiai-kotesek – kötések erőssége"],
      html: `
        <p>A hivatalos követelmény két szempont szerint kéri a csoportosítást: <b>eredet szerint</b> (természetes, szintetikus) és <b>feldolgozás szerint</b> (hőre lágyuló, hőre keményedő). Emelt szinten jön hozzá a <b>szerves vagy szervetlen fő lánc</b> szerinti felosztás.</p>
        <div class="step-list">
          <div>1. <b>Termoplaszt (hőre lágyuló):</b> lineáris vagy gyengén elágazó láncok, amelyeket csak másodrendű kötések tartanak össze. Melegítéskor a láncok elcsúsznak egymáson, a műanyag megolvad, majd hűtéskor újra megszilárdul. <b>Többször formálható, újrahasznosítható.</b> Pl. PE, PP, PVC, PS, PET, PA, PMMA.</div>
          <div>2. <b>Duroplaszt (hőre keményedő):</b> erősen térhálós, kovalens kötésekkel összekapcsolt láncok. Melegítéskor nem olvad, hanem bomlik, karbonizálódik. <b>Nem újraolvasztható.</b> Pl. bakelit, melamin, epoxi gyanták.</div>
          <div>3. <b>Elasztomerek:</b> gyengén térhálós láncok, amelyek nyújtás után visszatérnek eredeti alakjukhoz. Pl. természetes gumi, műgumi (szintetikus kaucsuk), szilikon gumi.</div>
        </div>
        <h4>Térhálósodás és vulkanizálás</h4>
        <p>A <b>térhálósodás</b> a polimerláncok kovalens összekapcsolása. A természetes kaucsukot kénnel vagy kénvegyületekkel <b>vulkanizálják</b>: a láncok között –S–S– hidak keletkeznek. Ez megszünteti a ragadósságot és növeli a rugalmasságot. Ha a térhálósítást nagy fokban végzik, kemény, szigetelő anyagot kapnak: ez az <b>ebonit</b> (keménygumi), amely a hivatalos követelményben a természetes alapú műanyagok között szerepel a gumi mellett.</p>
        <div class="callout"><b>Gyakori hiba:</b> a térhálósodást a polimerizációval keverik. A polimerizáció <i>hosszú láncokat</i> épít; a térhálósodás ezeket a láncokat <i>keresztirányban</i> köti össze, és ezzel változtatja meg a hőviselkedést.</div>
        <h4>Kopolimerek <span class="badge badge-brand">EMELT</span></h4>
        <p>Ha két vagy több különböző monomert együtt polimerizálunk, <b>kopolimert</b> kapunk, amelynek tulajdonságai a komponenseké között vannak, vagy éppen új tulajdonságokat mutatnak.</p>
        <ul>
          <li><b>SBR:</b> sztirol + butadién → autógumiabroncs.</li>
          <li><b>ABS:</b> akrilonitril + butadién + sztirol → kemény, ütésálló műanyag (pl. számítógépház, sisak).</li>
          <li><b>EVA:</b> etilén + vinil-acetát → rugalmas fólia, cipőtalp.</li>
        </ul>
        <h4>Adalékanyagok</h4>
        <p>A tiszta polimer ritkán használható közvetlenül, ezért adalékokat kevernek bele:</p>
        <div class="step-list">
          <div>1. <b>Lágyítók:</b> növelik a rugalmasságot (pl. ftalátok a PVC-ben). Egyes ftalátok endokrin hatásúak, ezért használatuk szabályozott.</div>
          <div>2. <b>Stabilizátorok, antioxidánsok:</b> megakadályozzák a hő, az UV-fény és az oxigén okozta bomlást.</div>
          <div>3. <b>Töltőanyagok, erősítők:</b> korom (fényvédelem, szín), üvegrost, talkum – növelik a szilárdságot és csökkentik az árat.</div>
          <div>4. <b>Színezékek, égésgátlók, habosítók:</b> megjelenés, tűzbiztonság, illetve könnyű habos szerkezet (hungarocell).</div>
        </div>
        <p>A hivatalos követelmény 3.9.2.3 pontja az <b>allergén hatást</b> is említi: a formaldehid, egyes oldószerek és adalékok érzékenységet okozhatnak, ezért a bőrrel érintkező és a gyermekjátékokra vonatkozó szabványok szigorúak. <i>Megjegyzés:</i> a kopolimerek és adalékok részletes tárgyalása emelt szintű kiegészítés a projekt forrásai alapján.</p>
      `,
      commonMistakes: [
        { mistake: "A duroplasztot újraolvasztják.", why: "A térhálós kovalens szerkezet nem olvad: a duroplaszt melegítéskor bomlik le." },
        { mistake: "A vulkanizálást a polimerizációval azonosítják.", why: "A vulkanizálás kénhidakat épít a meglévő láncok közé; nem új láncot épít." },
        { mistake: "Mindegyik gumi természetes eredetűnek hiszik.", why: "A műgumi szintetikus kopolimer (pl. SBR); a természetes gumi kaucsukból származik." },
        { mistake: "A ftalátokat hasznos tápanyagnak hiszik.", why: "Lágyító adalékok, és egyes képviselőik endokrin hatásúak – ezért korlátozzák őket." }
      ],
      summary: [
        "Termoplaszt: lineáris lánc, újraolvasztható; duroplaszt: térhálós, nem olvad.",
        "Az elasztomereket gyenge térhálósodás teszi rugalmassá; a vulkanizálás –S–S– hidakat hoz létre.",
        "A kopolimerek többféle monomerből épülnek (SBR, ABS, EVA).",
        "Az adalékok (lágyítók, stabilizátorok, töltőanyagok) szabják meg a gyakorlati tulajdonságokat."
      ],
      selfCheck: [
        "Miért nem olvad meg a bakelit?",
        "Mi történik a kaucsukkal vulkanizáláskor?",
        "Melyik monomerpárokból áll az SBR és az ABS?",
        "Milyen adalékot használnak a PVC lágyítására?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.9 Csoportosítás, 3.9.1 Természetes alapú", path: "helyi forrás (2.0: nem mellékelt)", covers: "Eredet és feldolgozás szerinti csoportosítás, gumi, ebonit, szerves/szervetlen lánc (3431–3443. sor)." },
        { label: "Műanyagok – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Térhálósodás, adalékok, kopolimerek." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Műanyagok tulajdonságai és csoportosítása." }
      ]
    },
    {
      id: "muanyagok-l4",
      title: "Környezeti hatás, újrahasznosítás, mikroműanyag",
      minutes: 25,
      objectives: [
        "Összehasonlítani a mechanikai, kémiai és energetikai újrahasznosítást.",
        "Magyarázni a műanyaghulladék égetésének kockázatait.",
        "Ismertetni a mikroműanyagok eredetét és hatását.",
        "Összekapcsolni a műanyag életciklusát a fenntarthatósággal."
      ],
      prerequisites: ["muanyagok-l3 – csoportosítás", "#/tananyag/szerves-alapok – égés"],
      html: `
        <p>A hivatalos követelmény 3.9.2.3 pontja négy környezeti szempontot sorol fel: <b>savas eső, hulladékfelhalmozódás, hulladékégetés és újrahasznosítás, allergén hatás</b>. Ezeket itt a mindennapi élet példáin keresztül tárgyaljuk.</p>
        <h4>Égetés és savas eső</h4>
        <p>A legtöbb műanyag szén- és hidrogénalapú, így teljes égéskor CO₂ és H₂O keletkezik. A CO₂ üvegházhatású gáz. A <b>PVC égésekor azonban hidrogén-klorid (HCl)</b> is keletkezik, amely nedves levegőben sósavat alkot, és hozzájárul a <b>savas esőhöz</b>; nem megfelelő égetéskor klórozott szerves szennyezők (dioxinok) is képződhetnek. A polisztirol és a bakelit koromot, aromás vegyületeket, a PTFE pedig fluorozott bomlástermékeket adhat. Ezért a háztartási hulladék <b>nem égethető el nyílt tűzben</b>.</p>
        <div class="formula-block">[–CH₂–CH₂–]ₙ + 3n O₂ → 2n CO₂ + 2n H₂O &nbsp; (PE teljes égése)</div>
        <h4>Újrahasznosítás</h4>
        <div class="step-list">
          <div>1. <b>Mechanikai:</b> a hulladékot válogatják, mossák, aprítják, majd újraolvasztják és formálják. Csak termoplasztokra alkalmazható. A PET és a HDPE a legjobban újrahasznosíthatók; minden ciklus ronthatja a láncokat, ezért korlátozott a felhasználás.</div>
          <div>2. <b>Kémiai:</b> a polimert visszabontják monomerekké (pl. PET hidrolízise vagy alkoholízise), amelyekből új, tiszta polimer készül. Energiaigényesebb, de jobb minőségű anyagot ad.</div>
          <div>3. <b>Energetikai:</b> ellenőrzött égetéssel energiát nyernek (hulladékégető művek), de CO₂-t és – megfelelő füstgáztisztítás híján – káros anyagokat bocsátanak ki. A térhálós duroplasztok gyakran csak így hasznosíthatók.</div>
          <div>4. <b>Bioalapú és komposztálható műanyagok:</b> pl. a kukoricakeményítőből készült PLA. Előnyük a megújuló alapanyag, de ipari komposztálási körülményeket igényelnek; otthoni komposztban nem feltétlenül bomlanak le.</div>
        </div>
        <h4>Mikroműanyag <span class="badge badge-brand">EMELT</span></h4>
        <p>A <b>mikroműanyag</b> az 5 mm-nél kisebb méretű műanyag töredék. Két fő csoportja van:</p>
        <ul>
          <li><b>Elsődleges:</b> eleve ilyen méretre gyártott részecskék – például régen a kozmetikai szerek súroló szemcséi (microbeads) vagy az ipari műanyag pellet.</li>
          <li><b>Másodlagos:</b> nagyobb tárgyak aprózódásából származnak: szintetikus ruhák mosási vízéből származó szálak, gumiabroncs-kopás, tengeri hullámok és UV-sugárzás által szétmozgatott palackok, csomagolások.</li>
        </ul>
        <p>A mikroműanyagok a vízben és a talajban perzisztensnek számítanak, mert a legtöbb polimer biológiailag nem bomlik le rövid idő alatt. Kimutatták őket édesvízi és tengeri élőszervezetekben, valamint az emberi környezetben is; az ökológiai és egészségi hatások kutatása folyamatos, ezért a vizsgán a megalapozott következtetéseket érdemes hangsúlyozni: a <b>mechanikai hatás, a kémiai stabilitás és a hulladékkeletkezés</b> kapcsolatát.</p>
        <div class="callout"><b>Gyakori hiba:</b> a „biologically lebontható” és a „komposztálható” fogalmakat azonosítják. A bioalapú műanyag nem feltétlenül bomlik le könnyen, és a komposztálhatóságot szabvány határozza meg (hőmérséklet, nedvesség, idő).</div>
        <h4>Kidolgozott példa – polietilén égésének oxigénigénye</h4>
        <div class="step-list">
          <div><b>Adatok:</b> 28,0 g polietilén-láncegység (1 mol C₂H₄-egység); Vₘ = 24,5 dm³/mol 25 °C-on.</div>
          <div><b>Összefüggés:</b> C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O, tehát 1 mol láncegységhez 3 mol oxigén kell.</div>
          <div><b>Behelyettesítés:</b> n(O₂) = 3 · 1 mol = 3 mol; V(O₂) = 3 mol · 24,5 dm³/mol = 73,5 dm³.</div>
          <div><b>Mértékegység-ellenőrzés:</b> mol · dm³/mol = dm³.</div>
          <div><b>Ellenőrzés:</b> 1 mol egység tömege 28 g; 3 mol O₂ tömege 96 g; a termékek 2·44 + 2·18 = 124 g = 28 + 96 g, tehát a tömegmegmaradás teljesül.</div>
          <div><b>Értelmezés:</b> már 28 g műanyag elégetéséhez is jelentős mennyiségű oxigén kell; zárt térben ez fulladásveszélyt jelent, nyílt térben pedig a CO₂-kibocsátás miatt környezeti terhelést.</div>
        </div>
      `,
      commonMistakes: [
        { mistake: "A PVC égéséből csak CO₂ és víz keletkezik.", why: "A klórtartalom miatt HCl is képződik, ami savas esőt okozhat, és dioxinok is megjelenhetnek." },
        { mistake: "Minden műanyagot újra lehet olvasztani.", why: "Csak a termoplasztok; a térhálós duroplasztok nem olvadnak." },
        { mistake: "A mikroműanyagot mindig szándékosan gyártják.", why: "A legtöbb másodlagos: nagyobb tárgyak, textilszálak és abroncsok kopásából származik." },
        { mistake: "A bioalapú műanyagot automatikusan környezetbarátnak hiszik.", why: "A bioalapú alapanyag nem garantálja a gyors lebomlást; a komposztálhatóságot szabvány határozza meg." }
      ],
      summary: [
        "A műanyagégetés CO₂-vel, PVC esetén HCl-lel és egyéb káros anyagokkal jár.",
        "Mechanikai újrahasznosítás csak termoplasztokra; kémiai bontás monomereket ad vissza.",
        "A mikroműanyag < 5 mm; elsődleges és másodlagos eredete különbözik.",
        "A bioalapú és komposztálható fogalmak nem azonosak."
      ],
      selfCheck: [
        "Miért okoz savas esőt a PVC égetése?",
        "Melyik műanyagtípus újraolvasztható?",
        "Mi a különbség az elsődleges és a másodlagos mikroműanyag között?",
        "Hány mol oxigént igényel 1 mol polietilén-láncegység égése?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.9.2.3 Környezetvédelmi szempontok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Savas eső, hulladékfelhalmozódás, hulladékégetés, újrahasznosítás, allergén hatás (3471–3476. sor)." },
        { label: "Műanyagok – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Műanyagok környezeti hatása és hulladékgazdálkodás." },
        { label: "Kísérletek emelt érettségire", path: "helyi forrás (2.0: nem mellékelt)", covers: "Műanyagok égetéses azonosításának kísérleti háttere." }
      ]
    }
  ],
  examTips: [
    "A polimerizációs egyenletben a kettős kötést nyisd meg: n CH₂=CHR → [–CH₂–CH(R)–]ₙ, zárójellel és n indexszel.",
    "Polimerizáció: nincs melléktermék. Polikondenzáció: víz (vagy HCl, NH₃) távozik – ez a leggyakoribb összehasonlító kérdés.",
    "A PET poliészter, a nejlon poliamid, a bakelit fenol-formaldehid gyanta – ezeket érdemes név szerint tudni.",
    "Termoplaszt = újraolvasztható; duroplaszt = térhálós, nem olvad; elasztomer = rugalmas, gyengén térhálós.",
    "A szilikon kivétel: fő lánca –Si–O–, tehát szervetlen.",
    "A PVC égéséből HCl keletkezik – ez a savas eső és a bemutatós égetési próba magyarázata.",
    "A műanyagok moláris tömege átlagos: a különböző lánchosszúságok miatt nincs éles olvadáspontjuk."
  ],
  keyTerms: [
    { term: "monomer", def: "Kis molekula, amely polimerizációval vagy polikondenzációval polimer láncba épül." },
    { term: "polimer", def: "Sok ismétlődő láncegységből álló nagy molekula." },
    { term: "láncegység", def: "A polimerben ismétlődő szerkezeti egység, zárójelben az n indexszel jelölve." },
    { term: "polimerizációs fok (n)", def: "A láncegységek száma egy polimer molekulában; átlagos érték." },
    { term: "láncpolimerizáció", def: "Telítetlen monomerek addíciós polimerizációja melléktermék nélkül." },
    { term: "polikondenzáció", def: "Többfunkciós monomerek összekapcsolódása kis molekula (pl. víz) kilépésével." },
    { term: "termoplaszt", def: "Hőre lágyuló, lineáris vagy gyengén elágazó polimer, amely többször újraolvasztható." },
    { term: "duroplaszt", def: "Hőre keményedő, erősen térhálós polimer, amely nem olvad, csak bomlik." },
    { term: "elasztomer", def: "Gyengén térhálós, rugalmas polimer, amely nyújtás után visszanyeri alakját." },
    { term: "térhálósodás", def: "A polimerláncok kovalens keresztkötésekkel történő összekapcsolása." },
    { term: "vulkanizálás", def: "Kaucsuk kénes térhálósítása –S–S– hidakkal a rugalmasság növelésére." },
    { term: "kopolimer", def: "Két vagy több különböző monomer együttes polimerizációjából keletkezett polimer." },
    { term: "adalékanyag", def: "A polimerhez kevert anyag (lágyító, stabilizátor, töltőanyag, színezék) a tulajdonságok javítására." },
    { term: "mikroműanyag", def: "5 mm-nél kisebb műanyag részecske, amely lehet elsődleges vagy másodlagos eredetű." }
  ],
  flashcards: [
    { id: "mu-01", q: "Mi a polimerizáció egyenlete etilénre?", a: "n CH₂=CH₂ → [–CH₂–CH₂–]ₙ." },
    { id: "mu-02", q: "Van-e mellékterméke a láncpolimerizációnak?", a: "Nincs; a kettős kötés addíciója történik." },
    { id: "mu-03", q: "Mi a különbség a polimerizáció és a polikondenzáció között?", a: "A polimerizáció addíció (nincs melléktermék), a polikondenzáció víz vagy más kis molekula kilépésével jár." },
    { id: "mu-04", q: "Mekkora egy polimer moláris tömege?", a: "M = n · M(láncegység); átlagos érték." },
    { id: "mu-05", q: "Melyik monomerből készül a PVC?", a: "Vinil-kloridból: CH₂=CHCl → [–CH₂–CHCl–]ₙ." },
    { id: "mu-06", q: "Mi a polipropilén láncegysége?", a: "[–CH₂–CH(CH₃)–]." },
    { id: "mu-07", q: "Melyik két monomerből készül a PET?", a: "Tereftálsavból és etilén-glikolból." },
    { id: "mu-08", q: "Mi a nejlon-6,6 két alapanyaga?", a: "Adipinsav és hexametilén-diamin." },
    { id: "mu-09", q: "Mi a bakelit?", a: "Fenol és formaldehid térhálós polikondenzátuma, duroplaszt." },
    { id: "mu-10", q: "Mi a szilikon fő lánca?", a: "Szervetlen –Si–O–Si–O– lánc." },
    { id: "mu-11", q: "Mi jellemzi a termoplasztot?", a: "Melegítéskor olvad, hűtéskor megszilárdul; többször formálható." },
    { id: "mu-12", q: "Miért nem olvad a duroplaszt?", a: "Erősen térhálós, kovalens kötésekkel összekapcsolt szerkezete van." },
    { id: "mu-13", q: "Mi a vulkanizálás?", a: "Kaucsuk kénes térhálósítása –S–S– hidakkal." },
    { id: "mu-14", q: "Mi az ebonit?", a: "Erősen térhálósított gumi (keménygumi), szigetelő." },
    { id: "mu-15", q: "Mit jelent a kopolimer? Példa?", a: "Kétféle monomerből készült polimer, pl. SBR = sztirol + butadién." },
    { id: "mu-16", q: "Miért keletkezik HCl PVC égetésekor?", a: "A klórtartalmú láncegységek bomlásából; ez savas esőt okozhat." },
    { id: "mu-17", q: "Melyik műanyag újrahasznosítható mechanikusan?", a: "A termoplasztok, pl. PE, PP, PET." },
    { id: "mu-18", q: "Mi a mikroműanyag?", a: "5 mm-nél kisebb műanyag töredék; elsődleges vagy másodlagos eredetű." }
  ],
  experiments: [
    {
      id: "mu-exp1",
      title: "Műanyagok azonosítása úszási próbával",
      goal: "A sűrűség alapján történő gyors előszűrés: PE és PP úsznak, PET, PVC és PS elsüllyednek.",
      tools: "Kis műanyagdarabok (PE-flakon, PP-fedél, PET-palack, PVC-cső, PS-doboz), vízzel teli átlátszó edény, csipesz, címkék.",
      steps: [
        "A műanyagdarabokat megtisztítjuk és címkézzük.",
        "Egyenként az edény vízfelszínére helyezzük őket, és figyeljük, úsznak-e.",
        "A megfigyeléseket táblázatba írjuk a címke és a sűrűség alapján.",
        "Összehasonlítjuk a várt eredménnyel: ρ(PE) ≈ 0,92–0,96, ρ(PP) ≈ 0,90, ρ(PET) ≈ 1,34, ρ(PVC) ≈ 1,38, ρ(PS) ≈ 1,05 g/cm³."
      ],
      observation: "A PE és a PP a víz felszínén marad, a PET, a PVC és a PS a fenékre süllyed. A habosított PS (hungarocell) viszont úszik, mert levegőt tartalmaz.",
      explanation: "Az anyag akkor úszik, ha sűrűsége kisebb a vízénél (1,0 g/cm³). A PE és PP láncai könnyebbek; a klór (PVC) és az aromás gyűrű (PS, PET) növeli a sűrűséget. A habosított anyag látszólagos sűrűségét a bezárt levegő csökkenti.",
      equation: "ρ = m / V; úszás feltétele: ρ(anyag) < ρ(víz) ≈ 1,0 g/cm³",
      variables: "Független: a műanyag fajtája; függő: úszás/süllyedés; kontroll: ismert sűrűségű PE-darab.",
      control: "PE-darab (pozitív úszó kontrol) és kő (negatív kontrol).",
      level: "otthon",
      reqLink: "3.9.2 Szintetikusan előállított műanyagok – anyagok azonosítása",
      safety: "A mintákat alaposan mossuk meg; éles széleik miatt óvatosan kezeljük őket. A próba önmagában nem elég a pontos azonosításhoz.",
      video: { search: "műanyag azonosítás úszási próba PE PP PET" }
    },
    {
      id: "mu-exp2",
      title: "Műanyagok égetési próbája – BEMUTATÓ",
      goal: "A különböző polimerek égési viselkedésének összehasonlítása (láng színe, füst, szag, maradék).",
      tools: "Kis minták PE-ből, PVC-ből, PS-ből és PET-ből, fémcsipesz, égő, elszívófülke, tűzálló tál, védőszemüveg, kesztyű, tűzoltó készülék.",
      steps: [
        "A mintákat egyenként csipesszel megfogjuk, és az égő lángjába tartjuk (elszívó alatt!).",
        "Megfigyeljük a láng színét, a füst mennyiségét és színét, a szagot (óvatosan, nem közvetlenül szagolva!) és a maradékot.",
        "A mintákat a lángból kivéve ellenőrizzük, hogy tovább égnek-e (önkioltás).",
        "Az eredményeket összehasonlítjuk a várható viselkedéssel."
      ],
      observation: "A PE kék lánggal, paraffinhoz hasonló szaggal ég, gyakran csepeg. A PVC zöldes lánggal ég, sok koromot és csípős, ködös HCl-gázt fejleszt, és nehezen gyullad. A PS erősen koromos, füstös lánggal ég, aromás szagú. A PET lángja sárgás, kevés korommal jár, és a minta gyakran önkiolt.",
      explanation: "A különbségeket a lánc összetétele okozza: a PE egyszerű C–H lánc, a PVC klórt tartalmaz, ezért égésekor HCl keletkezik, és a láng zöldes árnyalatú; a PS és PET aromás gyűrűi koromképződésre hajlamosak.",
      equation: "PE: C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O; PVC: –[CH₂–CHCl]– + O₂ → CO₂ + H₂O + HCl + korom",
      variables: "Független: a műanyag típusa; függő: láng, füst, szag, maradék; kontroll: ismert PE-minta.",
      control: "PE-minta referenciaként; minden mintát azonos körülmények között égetünk.",
      level: "bemutato",
      reqLink: "3.9.2.3 Környezetvédelmi szempontok – hulladékégetés, savas eső",
      safety: "A kísérlet kizárólag tanár által, elszívó alatt végezhető. OTHON SZIGORÚAN TILTOTT! A PVC égésekor keletkező HCl és a PS/PET füstje mérgező, a korom és a dioxinok rákkeltő hatásúak lehetnek. A mintákat nem szabad beltérben, nyílt láng közelében gyújtani; tűzveszély és mérgezés veszélye áll fenn. Védőszemüveg, kesztyű és tűzoltó készülék kötelező.",
      video: { search: "műanyagok égetési próbája PVC PE bemutató" }
    },
    {
      id: "mu-exp3",
      title: "Láncpolimerizáció modellezése – papírcsatokból lánc",
      goal: "A monomer → láncegység → polimer kapcsolat és a kettős kötés megnyílásának szemléltetése.",
      tools: "Papírcsatok vagy gyurmadarabok, két színű ceruza, „monomer” feliratú kártyák, vonalzó.",
      steps: [
        "Minden kártyára felírjuk a monomer képletét, pl. CH₂=CH₂.",
        "A kettős kötést áthúzzuk, és a két szabad kötési pontot nyílal jelöljük (ez a láncegység).",
        "A kártyákat egymáshoz kapcsolva 10 egységes láncot építünk.",
        "Leírjuk a lánc képletét [–CH₂–CH₂–]₁₀ alakban, és kiszámoljuk a moláris tömeget."
      ],
      observation: "A kettős kötések eltűnnek, és minden egység két szomszédjához kapcsolódik; a lánc két vége szabad kötési pont marad.",
      explanation: "A polimerizáció során a π-kötés felnyílik, és helyette két új σ-kötés létesül a szomszédos egységekkel. A láncvégek mindig két szabad kötéssel végződnek, ezért a valódi polimereket iniciátor- és lánclezáró csoportok határolják.",
      equation: "n CH₂=CH₂ → [–CH₂–CH₂–]ₙ",
      variables: "Független: a monomer fajtája; függő: a láncegység képlete; kontroll: a monomer eredeti kettős kötése.",
      control: "Egy fel nem használt monomerkártya a kiinduló kettős kötéssel.",
      level: "otthon",
      reqLink: "3.9.2.1 Polimerizációs műanyagok – polimerizációs egyenlet",
      safety: "Nincs különleges veszély; olló használatakor figyeljünk a vágásra.",
      video: { search: "polimerizáció szemléltetése modell kémia" }
    }
  ],
  practice: [
    {
      id: "mu-p1", type: "mcq",
      q: "Mi keletkezik etilén polimerizációjakor?",
      options: ["[–CH₂–CH₂–]ₙ + H₂O", "[–CH₂–CH₂–]ₙ", "[–CH₂–O–]ₙ + H₂", "CH₃–CH₃"],
      correct: 1,
      explain: "A láncpolimerizáció addíció: nincs melléktermék, a kettős kötés egyszeresre változik.",
      retry: "Van-e itt vízkilépés? Melyik reakciótypusra jellemző?"
    },
    {
      id: "mu-p2", type: "numeric",
      q: "Mekkora egy polietilén molekula moláris tömege, ha a polimerizációs fok 1500? (M(láncegység) = 28,0 g/mol)",
      answer: 42000, unit: "g/mol", tolerance: 100,
      steps: [
        "Adatok: n = 1500; M(C₂H₄) = 28,0 g/mol.",
        "Összefüggés: M(polimer) = n · M(láncegység), mert nincs melléktermék.",
        "Behelyettesítés: M = 1500 · 28,0 = 42 000 g/mol.",
        "Mértékegység: darabszám · g/mol = g/mol.",
        "Értelmezés: átlagos moláris tömeg, mert a láncok hossza eltérő."
      ],
      explain: "A polimer tömege a láncegységek számának és tömegének szorzata.",
      retry: "Szorozd a polimerizációs fokot a láncegység moláris tömegével."
    },
    {
      id: "mu-p3", type: "text",
      q: "Írd fel a vinil-klorid (CH₂=CHCl) polimerizációs egyenletét, és nevezd meg a terméket és egy felhasználási területét!",
      answer: "n CH₂=CHCl → [–CH₂–CHCl–]ₙ. A termék a polivinil-klorid (PVC). A klórtartalmú oldallánc miatt a polimer poláris, kemény, jó szigetelő. Lágyító hozzáadásával rugalmas is lehet. Felhasználása: víz- és csatornacsövek, ablakkeretek, padlóburkolat, kábelköpeny, orvosi eszközök. Égetésekor HCl keletkezik, ezért a hulladékát nem szabad nyílt tűzben égetni.",
      keywords: ["CH₂=CHCl", "CHCl", "PVC", "polivinil-klorid", "cső", "HCl"],
      accept: ["[–CH2–CHCl–]n", "polivinilklorid", "kábel"],
      explain: "A kettős kötés nyílik meg, a klór oldalláncként megmarad.",
      retry: "A monomer CH₂=CHCl; a kettős kötés helyére láncot írj: –CH₂–CHCl–."
    },
    {
      id: "mu-p4", type: "text",
      q: "Egy égetési próbán két ismeretlen műanyagról a következőket figyelik meg: A minta kék lánggal, paraffinszagúan ég és csepeg; B minta zöldes lánggal, erős korommal és csípős füsttel ég. Melyik melyik, és hogyan magyarázod a különbséget?",
      qHtml: "<table><tr><th>Minta</th><th>Láng</th><th>Füst / szag</th></tr><tr><td>A</td><td>kék, csepeg</td><td>paraffinhoz hasonló</td></tr><tr><td>B</td><td>zöldes, koromos</td><td>csípős, ködös</td></tr></table>",
      answer: "A minta a polietilén (PE): egyszerű C–H lánca van, ezért kék lánggal, paraffinéhoz hasonló szaggal ég, és olvadása miatt csepeg. A B minta a polivinil-klorid (PVC): klórtartalma miatt a láng zöldes árnyalatú, és égéskor hidrogén-klorid (HCl) keletkezik, amely a levegő nedvességével csípős közeget képez; a nehéz égés koromképződéssel jár. A próbát kizárólag elszívó alatt, bemutató keretében szabad elvégezni – otthon tilos.",
      keywords: ["PE", "polietilén", "PVC", "HCl", "klór", "kék láng", "korom", "bemutató"],
      accept: ["A = PE, B = PVC", "PVC égésekor HCl keletkezik"],
      explain: "Az égési próba a lánc elemösszetételét tükrözi; klór jelenlétében savas, koromos füst keletkezik.",
      retry: "Melyik műanyag tartalmaz klórt, és mi keletkezik belőle égéskor?"
    },
    {
      id: "mu-p5", type: "mcq",
      q: "Melyik tulajdonság jellemzi a duroplasztot?",
      options: ["Melegítéskor megolvad", "Többször újraformálható", "Térhálós szerkezet, nem olvad", "Csak természetes eredetű lehet"],
      correct: 2,
      explain: "A duroplaszt kovalens térhálós szerkezete miatt nem lágyul meg újra; ilyen pl. a bakelit.",
      retry: "Gondolj a bakelitra: mi történik vele a tűz közelében?"
    },
    {
      id: "mu-p6", type: "text",
      q: "Hasonlítsd össze a PET és a PE képződését! Melyik polimerizáció, melyik polikondenzáció, és miért?",
      answer: "A PE láncpolimerizációval készül: az etilén (CH₂=CH₂) kettős kötése nyílik meg, és az egységek melléktermék nélkül kapcsolódnak: n CH₂=CH₂ → [–CH₂–CH₂–]ₙ. A PET polikondenzációval készül: a tereftálsav karboxilcsoportjai és az etilén-glikol hidroxilcsoportjai észterkötéseket létesítenek, miközben víz távozik: n HOOC–C₆H₄–COOH + n HO–CH₂–CH₂–OH → [–OC–C₆H₄–COO–CH₂–CH₂–O–]ₙ + (2n−1) H₂O. A különbség oka, hogy a PET monomerjei kétfunkciósak, míg az etilén egy kettős kötéssel rendelkezik, amely addícióra képes. A PET hidrolizálható, a PE nem.",
      keywords: ["PE", "addíció", "PET", "polikondenzáció", "víz", "észter", "tereftálsav", "etilén-glikol"],
      accept: ["PET: víz kilép", "PE: nincs melléktermék"],
      explain: "A mechanizmust a monomer funkciós csoportjai határozzák meg.",
      retry: "Melyik két monomernek kell vízveszteséggel kapcsolódnia?"
    },
    {
      id: "mu-p7", type: "numeric",
      q: "Egy lineáris PET-lánc 200 láncegységet tartalmaz. Hány mol víz kell a teljes hidrolízishez 1 mol polimerre? (A láncvégeket is vedd figyelembe!)",
      answer: 399, unit: "mol", tolerance: 1,
      steps: [
        "Adatok: n = 200 láncegység; lineáris lánc két szabad láncvéggel.",
        "Összefüggés: az észterkötések száma a képződéskor 2n−1, ennyi víz távozott, és ennyi kell a hidrolízishez.",
        "Behelyettesítés: 2 · 200 − 1 = 399 mol víz 1 mol polimerre.",
        "Mértékegység: mol.",
        "Értelmezés: 399 mol · 18,0 g/mol = 7182 g víz kellene; a kapott monomerekből új PET állítható elő."
      ],
      explain: "Minden észterkötés egy vízmolekulának felel meg; a láncvégeknél két csoport nem reagált.",
      retry: "200 egységből 199 kötés lenne, ha egyféle monomerről lenne szó – itt kettő van, ezért 2n−1."
    },
    {
      id: "mu-p8", type: "mcq",
      q: "Melyik anyag NEM ad HCl-t égetéskor?",
      options: ["PVC", "Polivinilidén-klorid", "Polietilén", "Klórozott PET"],
      correct: 2,
      explain: "A polietilén csak szenet és hidrogént tartalmaz: égésekor CO₂ és H₂O keletkezik.",
      retry: "Melyik anyagban nincs klóratom?"
    },
    {
      id: "mu-p9", type: "numeric",
      q: "Hány dm³ oxigént igényel 28,0 g polietilén (1 mol C₂H₄-egység) teljes égése 25 °C-on, 101 kPa-on? (Vₘ = 24,5 dm³/mol)",
      answer: 73.5, unit: "dm³", tolerance: 0.5,
      steps: [
        "Adatok: 28,0 g PE = 1 mol láncegység; Vₘ = 24,5 dm³/mol.",
        "Összefüggés: C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O, tehát 1 mol egységhez 3 mol O₂.",
        "Behelyettesítés: n(O₂) = 3,00 mol; V = n · Vₘ = 3,00 · 24,5 = 73,5 dm³.",
        "Mértékegység: mol · dm³/mol = dm³.",
        "Ellenőrzés: 28 g + 96 g = 124 g termék (2·44 + 2·18 = 124 g), tömegmegmaradás."
      ],
      explain: "A reakcióegyenletből jön a 3 mol O₂; a gáztérfogatot a megadott hőmérséklet moláris térfogatával számoljuk.",
      retry: "Rendezd az égési egyenletet, és figyeld a hármas együtthatót az O₂ előtt."
    },
    {
      id: "mu-p10", type: "text",
      q: "Összetett feladat: egy város 1000 db 0,500 kg tömegű PET-palackot gyűjt össze. a) Mennyi a PET tömege összesen? b) Ha mechanikusan újrahasznosítják, hány palack készülhet belőle 95%-os anyaghasznosítás mellett? c) Magyarázd meg, miért nem lehet ugyanezt bakelittal megtenni!",
      answer: "a) 1000 · 0,500 kg = 500 kg PET. b) Ha a veszteség elhanyagolható (a feladat 95%-os hasznosítást feltételez), akkor 0,95 · 500 kg = 475 kg újrahasznosított PET, amiből 475 / 0,5 = 950 palack készülhet. c) A bakelit duroplaszt: erősen térhálós, kovalens kötésekkel összekapcsolt szerkezet, ezért melegítéskor nem olvad meg, hanem bomlik. Mechanikai újrahasznosítása ezért nem lehetséges; legfeljebb őrlés után töltőanyagként használható, vagy energetikai hasznosításra kerül.",
      keywords: ["500 kg", "475 kg", "950 palack", "duroplaszt", "térhálós", "nem olvad"],
      accept: ["950", "bakelit nem olvasztható újra"],
      explain: "A feladat összekapcsolja a tömegszámítást, az újrahasznosítást és a hőviselkedést.",
      retry: "Először a teljes tömeget számold ki, majd szorozd a hasznosítási aránnyal, végül oszd egy palack tömegével."
    }
  ],
  pretest: [
    {
      id: "mu-d1", type: "mcq",
      q: "Mi jellemző a láncpolimerizációra?",
      options: ["Víz távozik", "Kettős kötés nyílik meg, nincs melléktermék", "Csak két funkciós monomer reagál", "A termék mindig térhálós"],
      correct: 1,
      explain: "Az addíciós polimerizációban a monomer kettős kötése nyílik meg, melléktermék nélkül.",
      retry: "Melyik típusnál nincs vízkilépés?"
    },
    {
      id: "mu-d2", type: "mcq",
      q: "Melyik műanyag duroplaszt?",
      options: ["Polietilén", "Polipropilén", "Bakelit", "PET"],
      correct: 2,
      explain: "A bakelit térhálós fenol-formaldehid gyanta, amely nem olvad meg újra.",
      retry: "Melyiknél van erős térhálósodás?"
    },
    {
      id: "mu-d3", type: "numeric",
      q: "Mekkora a polietilén láncegységének moláris tömege? (C₂H₄)",
      answer: 28.0, unit: "g/mol", tolerance: 0.2,
      steps: [
        "Adatok: a láncegység C₂H₄, M(C) = 12,01 g/mol, M(H) = 1,01 g/mol.",
        "Összefüggés: M = 2·M(C) + 4·M(H); a polimerizációban nincs veszteség.",
        "Behelyettesítés: M = 2·12,01 + 4·1,01 = 28,06 g/mol.",
        "Mértékegység: g/mol.",
        "Kerekítés és értelmezés: ≈ 28,0 g/mol; ekkora tömegű láncegységekből épül fel a PE."
      ],
      explain: "A láncegység ugyanaz, mint a monomer, mert nincs veszteség.",
      retry: "Számold össze a C₂H₄ atomjainak tömegét."
    },
    {
      id: "mu-d4", type: "mcq",
      q: "Mi keletkezik a PVC égetésekor a CO₂ és víz mellett?",
      options: ["Ammónia", "Hidrogén-klorid", "Metán", "Kénsav"],
      correct: 1,
      explain: "A klórtartalom miatt HCl keletkezik, amely savas esőt okozhat.",
      retry: "Melyik elem van jelen a PVC-ben a C és H mellett?"
    },
    {
      id: "mu-d5", type: "mcq",
      q: "Mi a mikroműanyag?",
      options: ["Egy speciális gyártási eljárás", "5 mm-nél kisebb műanyag részecske", "Csak kozmetikában használt anyag", "Bioalapú polimer"],
      correct: 1,
      explain: "A mikroműanyag méret szerint definiált: 5 mm alatti töredék, többféle eredettel.",
      retry: "Melyik válasz méretet mond, nem gyártási módot?"
    }
  ],
  recall: [
    { id: "mu-r1", lessonId: "muanyagok-l1", q: "Mi a polietilén polimerizációs egyenlete?", a: "n CH₂=CH₂ → [–CH₂–CH₂–]ₙ", accept: ["n CH2=CH2 → [-CH2-CH2-]n", "[-CH2-CH2-]n", "CH2=CH2 polimerizációja"] },
    { id: "mu-r2", lessonId: "muanyagok-l1", q: "Melyik monomerből készül a PVC?", a: "Vinil-klorid, CH₂=CHCl", accept: ["vinil-klorid", "CH2=CHCl", "klóretilén"] },
    { id: "mu-r3", lessonId: "muanyagok-l2", q: "Melyik két monomerből készül a PET?", a: "Tereftálsav és etilén-glikol", accept: ["tereftálsav + etilén-glikol", "HOOC-C6H4-COOH és HO-CH2-CH2-OH"] },
    { id: "mu-r4", lessonId: "muanyagok-l2", q: "Mi a polikondenzáció mellékterméke?", a: "Általában víz", accept: ["víz", "H2O", "kis molekula, pl. víz"] },
    { id: "mu-r5", lessonId: "muanyagok-l3", q: "Miért nem olvad a duroplaszt?", a: "Erősen térhálós kovalens szerkezete van", accept: ["térhálós", "kovalens térháló", "nem lágyul"] },
    { id: "mu-r6", lessonId: "muanyagok-l3", q: "Mi a vulkanizálás?", a: "Kaucsuk térhálósítása kénes –S–S– hidakkal", accept: ["kénes térhálósítás", "S-S hidak", "kaucsuk kezelése kénnel"] },
    { id: "mu-r7", lessonId: "muanyagok-l4", q: "Miért okoz savas esőt a PVC égetése?", a: "HCl keletkezik a klórtartalomból", accept: ["HCl", "hidrogén-klorid", "sósav a levegő nedvességében"] },
    { id: "mu-r8", lessonId: "muanyagok-l4", q: "Mi a mikroműanyag méret határa?", a: "5 mm", accept: ["5 mm", "5 milliméter"] }
  ]
};
