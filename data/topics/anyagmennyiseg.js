window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["anyagmennyiseg"] = {
  intro: "A kémiai számítások 80%-a ezen a három fogalmon áll vagy bukik: anyagmennyiség (n), moláris tömeg (M) és Avogadro-állandó (Nᴀ). Ha ezeket biztosan használod, a legtöbb feladat már csak arányosítás. Itt a cél, hogy ne képletet magolj, hanem lásd, mit jelent a mól.",
  meta: {
    level: "emelt",
    estimatedMinutes: 59,
    objectives: [
      "Értelmezd a mól, a moláris tömeg és az Avogadro-állandó fogalmát, és válts át tömeg, részecskeszám, térfogat és anyagmennyiség között.",
      "Számold ki a tömegszázalékos összetételt, a tapasztalati és a molekulaképletet.",
      "Készíts oldatot megadott molkoncentrációval, és oldj hígítási, keverési és kristályvizes feladatokat.",
      "Alkalmazd emelt szinten a tömegkoncentrációt, a móltörtet és az ideálisgáz-egyenletet.",
      "Használj következetes négy lépéses számítási rutint: adatok, összefüggés, számítás, ellenőrzés."
    ],
    prerequisites: [
      { id: "atomszerkezet", title: "Atomszerkezet", why: "A relatív atomtömeg és az izotópok súlyozott átlaga a moláris tömeg alapja." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A képletekben szereplő ionok és molekulák azonosítása a részecskeszám-számításokhoz kell." }
    ],
    overview: [
      "Az anyagmennyiség (n, mol) a részecskék számát méri; 1 mol = 6,022·10²³ részecske.",
      "A moláris tömeg (M, g/mol) egy mól anyag tömege: n = m/M és m = n·M.",
      "Gázoknál a moláris térfogat 25 °C-on, 101 kPa-on 24,5 dm³/mol; emelt szinten pV = nRT.",
      "A tömegszázalékból tapasztalati képlet, a moláris tömegből molekulaképlet jut eszébe.",
      "Az oldatoknál a molkoncentráció c = n/V, ahol V a kész oldat térfogata dm³-ben."
    ],
    route: [
      "1. A mól és a moláris tömeg – négy alapkapcsolat, mértékegységek.",
      "2. Összetétel, tömegszázalék, képletmeghatározás – gyakorold a 100 g-ra vonatkoztatást.",
      "3. Anyagmennyiség és koncentráció – oldatkészítés, hígítás, keverés.",
      "4. Kidolgozott feladatok és a számítási rutin – négy lépés minden feladatnál.",
      "5. Előteszt, visszahívás és gyakorlófeladatok a lezáráshoz."
    ],
    sources: [
      { label: "Követelmény – 4.1 Az anyagmennyiség, 4.3 Oldatok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Anyagmennyiség, moláris tömeg, Avogadro-állandó, koncentráció, kristályvizes sók." },
      { label: "Koncentrációszámítás – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldatok készítése, hígítás, keverés, tömegszázalék és molkoncentráció." },
      { label: "Számítások gázokkal – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Moláris térfogat, gázsűrűség, ideálisgáz-egyenlet." }
    ]
  },
  sections: [
    {
      id: "mol",
      title: "A mól és a moláris tömeg",
      minutes: 14,
      objectives: [
        "Értelmezd, hogy 1 mol 6,022·10²³ részecskét jelent, függetlenül az anyag minőségétől.",
        "Válts át tömeg, anyagmennyiség és részecskeszám között az n = m/M és N = n·Nᴀ összefüggésekkel.",
        "Használd a gázok moláris térfogatát és sűrűségét megadott körülmények között.",
        "Emelt szinten alkalmazd a pV = nRT egyenletet, kelvinben mérve a hőmérsékletet."
      ],
      prerequisites: [
        "Relatív atomtömeg és izotópok (Atomszerkezet).",
        "A képletekben szereplő atomok és ionok számának olvasása."
      ],
      html: `
        <p>A kémikusok nem darabszámban, hanem <b>anyagmennyiségben</b> számolnak, mert a részecskék száma hihetetlenül nagy. Az anyagmennyiség jele <b>n</b>, mértékegysége a <b>mol</b>.</p>
        <p>Egy mól annak az anyagnak a mennyisége, amelyben <b>6,022 · 10²³</b> részecske van. Ez az <b>Avogadro-állandó</b> (Nᴀ). A szám onnan jön, hogy 12 g szén-12-ben pontosan ennyi atom van.</p>
        <div class="formula-block">n = N / Nᴀ &nbsp;&nbsp;&nbsp; N = n · Nᴀ</div>
        <p>A <b>moláris tömeg</b> (M) egy mól anyag tömege, mértékegysége g/mol. Számértéke megegyezik a relatív atomtömeggel, illetve a molekula relatív molekulatömegével. Például a víz M = 18,02 g/mol, mert 2·1,01 + 16,00 = 18,02.</p>
        <p><b>Kidolgozott példa – tömegből részecskeszámra:</b> 5,85 g NaCl anyagmennyisége n = m/M = 5,85 / 58,44 = 0,100 mol. Egy NaCl-egység egy Na⁺ és egy Cl⁻ ionból áll, tehát ez 0,100 mol Na⁺-t és 0,100 mol Cl⁻-t, összesen 0,200 mol iont jelent. Részecskeszámban: N = 0,200 · 6,022·10²³ ≈ 1,20·10²³ ion. A képlet mindig megmondja, milyen részecskékre kell továbblépni: 1 mol H₂O = 2 mol H-atom + 1 mol O-atom = 3 mol atom.</p>
        <div class="formula-block">n = m / M &nbsp;&nbsp;&nbsp; m = n · M &nbsp;&nbsp;&nbsp; M = m / n</div>
        <p>Gázoknál hasznos a <b>moláris térfogat</b>: 25 °C-on és 101 kPa-on 1 mol ideális gáz térfogata <b>24,5 dm³</b>. (Régi feladatokban 22,41 dm³ szerepelhet 0 °C-ra; mindig figyeld az adott hőmérsékletet!)</p>
        <div class="formula-block">n = V / V<sub>m</sub> &nbsp;&nbsp;&nbsp; V = n · 24,5 dm³/mol (25 °C)</div>
        <p>A gázok <b>sűrűsége</b> is kiszámolható: ρ = m/V, illetve ρ = M / V<sub>m</sub>. 25 °C-on a CO₂ sűrűsége 44,0 / 24,5 ≈ 1,80 g/dm³, a hidrogéné 2,02 / 24,5 ≈ 0,082 g/dm³. Ez magyarázza, hogy a hidrogén felszáll, a CO₂ pedig a levegőnél nehezebb lévén leülepszik. Emelt szinten a nyomás és a hőmérséklet változását az <b>pV = nRT</b> ideálisgáz-egyenlettel kezeled (R = 8,314 J/(mol·K), a hőmérsékletet kelvinben mérd!).</p>
        <h4>Négy alapkapcsolat – átváltási rutin</h4>
        <div class="step-list">
          <div>1. Tömeg ↔ anyagmennyiség: n = m / M, illetve m = n · M.</div>
          <div>2. Részecskeszám ↔ anyagmennyiség: N = n · Nᴀ, illetve n = N / Nᴀ.</div>
          <div>3. Gáztérfogat ↔ anyagmennyiség: V = n · V<sub>m</sub>, de csak megadott hőmérséklet és nyomás mellett.</div>
          <div>4. Sűrűség ↔ tömeg és térfogat: ρ = m / V, gázra ρ = M / V<sub>m</sub>.</div>
        </div>
        <h4>Mit jelent a mol? – szemléltetés</h4>
        <ul>
          <li>1 mol víz: 18,02 g, kb. 18 cm³.</li>
          <li>1 mol konyhasó: 58,44 g.</li>
          <li>1 mol szén: 12,01 g.</li>
          <li>1 mol gáz 25 °C-on: 24,5 dm³, azaz kb. egy nagyobb hordó térfogata.</li>
        </ul>
        <div class="callout"><b>Gyakori hiba:</b> a mólt és a moláris tömeget keverik. A mól a mennyiség (darabszám), a moláris tömeg az egy mólra jutó tömeg. Az n = m/M összefüggésben az m grammban, az M g/mol-ban van, így n mol lesz. Az Nᴀ értéke 6,022·10²³ <i>mol⁻¹</i>, az N viszont puszta darabszám: „hány molekula?” esetén N = n · Nᴀ, „hány atom?” esetén a képletben lévő atomok számával még szorozz.</div>
      `,
      commonMistakes: [
        { mistake: "A mól és a moláris tömeg fogalmát kevered.", why: "A mól a részecskék mennyisége (6,022·10²³ darab), a moláris tömeg az egy mólra jutó tömege (g/mol)." },
        { mistake: "A „hány atom?” kérdésre a molekulák számát adod.", why: "A képletben szereplő atomok számával még szorozni kell: 1 mol H₂O = 3 mol atom." },
        { mistake: "A gáz térfogatánál nem ellenőrzöd a hőmérsékletet.", why: "25 °C-on Vₘ = 24,5 dm³/mol, 0 °C-on 22,41 dm³/mol; a moláris térfogat csak adott körülmények között állandó." },
        { mistake: "Az ideálisgáz-egyenletben Celsius-fokot használsz.", why: "A pV = nRT összefüggésben a hőmérsékletet kelvinben kell megadni: T(K) = t(°C) + 273,15." }
      ],
      summary: [
        "Egy mól anyagban 6,022·10²³ részecske van: N = n·Nᴀ, illetve n = N/Nᴀ.",
        "A moláris tömeg számértéke a relatív atom-, illetve molekulatömeggel egyezik: n = m/M.",
        "Gázra 25 °C-on, 101 kPa-on Vₘ = 24,5 dm³/mol, így n = V/Vₘ.",
        "A gáz sűrűsége ρ = M/Vₘ; emelt szinten pV = nRT (R = 8,314 J/(mol·K)).",
        "Mindig ellenőrizd a mértékegységet és a képletben szereplő részecskék számát."
      ],
      selfCheck: [
        "Mennyi 0,250 mol víz tömege?",
        "Hány részecske van 0,500 mol anyagban?",
        "Mekkora 0,200 mol gáz térfogata 25 °C-on?",
        "Miért kell a pV = nRT-ben kelvinben számolni?"
      ],
      sources: [
        { label: "Követelmény – 4.1 Az anyagmennyiség, 4.2 Gázok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Anyagmennyiség, moláris tömeg, Avogadro-állandó, gázok moláris térfogata, ideálisgáz-egyenlet." },
        { label: "Számítások gázokkal – ELTE, Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Moláris térfogat, gázsűrűség, pV = nRT." },
        { label: "Atomszerkezet – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Relatív atomtömeg és moláris tömeg kapcsolata." }
      ]
    },
    {
      id: "osszetetel",
      title: "Összetétel, tömegszázalék, képletmeghatározás",
      minutes: 16,
      objectives: [
        "Kiszámolod egy elem vagy a kristályvíz tömegszázalékát a vegyületben.",
        "Tömegszázalékos adatokból meghatározod a tapasztalati képletet.",
        "A moláris tömeg ismeretében a tapasztalati képletből molekulaképletet kapsz.",
        "Ellenőrzöd a kapott arányokat és a tömegszázalékok összegét."
      ],
      prerequisites: [
        "A mól és a moláris tömeg (előző lecke).",
        "Az összegképlet és a relatív atomtömegek használata."
      ],
      html: `
        <p>Egy vegyület <b>tömegszázalékos összetétele</b> megmutatja, hogy 100 g anyagban hány gramm van az egyes elemekből. Kiszámítása:</p>
        <div class="formula-block">w(X) = m(X) / m(összes) · 100% = (n·M(X)) / M(vegyület) · 100%</div>
        <p>Példa: a vízben a hidrogén tömegszázaléka: 2·1,01 / 18,02 · 100% = 11,2%; az oxigéné 88,8%.</p>
        <h4>Tapasztalati képlet</h4>
        <p>A tapasztalati (empirikus) képlet a legegyszerűbb egész arányt adja meg. Menete:</p>
        <div class="step-list">
          <div>1. A tömegszázalékokat tekintsd 100 g anyagra, így grammokat kapsz.</div>
          <div>2. Oszd el mindegyiket a saját moláris tömegével → anyagmennyiség (mol).</div>
          <div>3. Oszd el mindegyiket a legkisebbel → mólarány.</div>
          <div>4. Ha nem egész jön ki, szorozd fel az egész arány eléréséhez.</div>
        </div>
        <p>Példa: 40,0% C, 6,7% H, 53,3% O. 100 g-ra: 40,0 g C = 3,33 mol; 6,7 g H = 6,64 mol; 53,3 g O = 3,33 mol. A legkisebb 3,33: C:H:O = 1:2:1 → <b>CH₂O</b>.</p>
        <h4>Molekulaképlet</h4>
        <p>A molekulaképlet a tapasztalati képlet egész számú többszöröse. Ha ismert a moláris tömeg, akkor:</p>
        <div class="formula-block">n = M(vegyület) / M(tapasztalati képlet)</div>
        <p>A CH₂O moláris tömege 30 g/mol. Ha a mért moláris tömeg 180 g/mol, akkor n = 180/30 = 6, a molekulaképlet <b>C₆H₁₂O₆</b> (glükóz).</p>
        <h4>Kristályvíz</h4>
        <p>A kristályvíz a kristályrácsba épült víz, amely hevítéskor távozik. Például a réz(II)-szulfát-pentahidrát: CuSO₄·5H₂O. A kristályvíz tömegszázaléka: 5·18,02 / 249,7 · 100% = 36,1%.</p>
        <div class="callout"><b>Ellenőrzés:</b> a tömegszázalékok összege 100% kell legyen (kerekítési hibán belül). A mólaránynál mindig a legkisebb értékkel ossz el, és ellenőrizd, hogy egész számokat kaptál-e.</div>
        <p><b>Gyakori hiba:</b> a százalékot úgy kezeljük, mintha gramm lenne. A 40,0% C azt jelenti, hogy 100 g vegyületben 40,0 g szén van; 25 g mintában viszont csak 10,0 g. Ezért érdemes a képletmeghatározásnál minden feladatban 100 g-ra vonatkoztatni, és a kapott mólarányt utána ellenőrizni a képlet moláris tömegével.</p>
      `,
      commonMistakes: [
        { mistake: "A tömegszázalékos értéket közvetlenül grammként használod egy tetszőleges mintára.", why: "A 40,0% C minden esetben 100 g vegyületre vonatkozik; 25 g mintában csak 10,0 g szén van." },
        { mistake: "A mólaránynál nem a legkisebb értékkel osztasz.", why: "A legkisebbel való osztás adja a legegyszerűbb egész arányt; ellenőrizd, hogy valóban egész számokat kaptál-e." },
        { mistake: "A kapott tört arányt rögtön kerekíted.", why: "Először szorozd fel a teljes arányt (pl. 1:1,5 → 2:3), és csak utána ellenőrizd a képlet moláris tömegét." },
        { mistake: "A kristályvizet beleszámolod a CuSO₄ anyagmennyiségébe.", why: "A kristályvíz a képleti egység része, de nem növeli a só (CuSO₄) mennyiségét; a hidrát moláris tömege nagyobb." }
      ],
      summary: [
        "A tömegszázalék: w(X) = m(X)/m(összes) · 100%; a százalékok összege 100%.",
        "Tapasztalati képlet: 100 g-ra vonatkoztat → m/M → osztás a legkisebbel → egész arány.",
        "A molekulaképlet a tapasztalati képlet egész többszöröse: n = M(vegyület)/M(tapasztalati képlet).",
        "A kristályvíz tömegszázaléka: w = (víz tömege)/M(hidrát) · 100%.",
        "Az eredményt mindig ellenőrizd a kapott képlet moláris tömegével."
      ],
      selfCheck: [
        "Miért érdemes 100 g-ra vonatkoztatni a tömegszázalékos adatokat?",
        "Hogyan jutunk a mólarányból a tapasztalati képlethez?",
        "Mit jelent, ha a molekulaképlet (CH₂O) hatszöröse a tapasztalati képletnek?",
        "Hány tömegszázalék kristályvizet tartalmaz a CuSO₄·5H₂O?"
      ],
      sources: [
        { label: "Követelmény – 4.4 Számítások a képlettel kapcsolatban", path: "helyi forrás (2.0: nem mellékelt)", covers: "Tapasztalati és molekulaképlet, tömegszázalékos összetétel." },
        { label: "Képletmeghatározás – SE, Béni Szabolcs", path: "", covers: "Összetételből történő képletmeghatározás lépései." },
        { label: "Kémia emelt 2025", path: "helyi forrás (2.0: nem mellékelt)", covers: "Tömegszázalék, tapasztalati képlet, kristályvíz." }
      ]
    },
    {
      id: "koncentracio-alap",
      title: "Anyagmennyiség és koncentráció",
      minutes: 14,
      objectives: [
        "Oldat készítésénél a c = n/V összefüggéssel kiszámolod a szükséges anyagmennyiséget és tömeget.",
        "Hígításnál és keverésnél alkalmazod az anyagmegmaradás elvét.",
        "Kristályvizes sóból készítesz oldatot, figyelembe véve a hidrát moláris tömegét.",
        "Emelt szinten tömegszázalékból és sűrűségből molkoncentrációt számolsz."
      ],
      prerequisites: [
        "A mól és a moláris tömeg (első lecke).",
        "A tömegszázalék fogalma (második lecke)."
      ],
      html: `
        <p>Az oldatok koncentrációja megadja, mennyi oldott anyag van egységnyi térfogatban. A leggyakoribb a <b>molkoncentráció</b> (c), mértékegysége mol/dm³ (M):</p>
        <div class="formula-block">c = n / V &nbsp;&nbsp;&nbsp; n = c · V &nbsp;&nbsp;&nbsp; V = n / c</div>
        <p>Fontos: a térfogatot <b>dm³</b>-ben kell megadni! 250 cm³ = 0,250 dm³; 25 cm³ = 0,025 dm³. A képletben a V mindig a <b>kész oldat</b> térfogata, nem a hozzáöntött vízé: ha „250 cm³ oldatot készítünk”, akkor a sót kevés vízben oldjuk, és a végső térfogatot mérőedényben 250 cm³-re egészítjük ki.</p>
        <h4>Példa: oldat készítése</h4>
        <p>Hogyan készítünk 250 cm³ 0,200 M NaOH-oldatot?</p>
        <div class="step-list">
          <div>n = c · V = 0,200 mol/dm³ · 0,250 dm³ = 0,0500 mol.</div>
          <div>m = n · M = 0,0500 mol · 40,0 g/mol = 2,00 g.</div>
          <div>Mérjünk be 2,00 g NaOH-t, oldjuk kevés desztillált vízben, majd töltsük fel 250 cm³-re.</div>
        </div>
        <p><b>Ugyanilyen feladat kristályvizes sóból:</b> 250 cm³ 0,100 M CuSO₄-oldat készítéséhez n = c · V = 0,100 · 0,250 = 0,0250 mol CuSO₄ kell. CuSO₄·5H₂O-ból mérve azonban a hidrát moláris tömege 249,7 g/mol, tehát 0,0250 · 249,7 ≈ <b>6,24 g</b> kristályt mérünk be. A kristályvíz belép a tömegbe, de nem növeli a CuSO₄ anyagmennyiségét.</p>
        <h4>Hígítás</h4>
        <p>Hígításkor az oldott anyag mennyisége nem változik, csak a térfogat nő:</p>
        <div class="formula-block">c₁ · V₁ = c₂ · V₂</div>
        <p>Példa: 10,0 cm³ 0,500 M oldatot hígítunk 100,0 cm³-re. c₂ = 0,500 · 10,0 / 100,0 = 0,0500 M.</p>
        <h4>Keverés</h4>
        <p>Két oldat összeöntésekor az anyagmennyiségek összeadódnak, a térfogatok közelítőleg szintén (ha a térfogatváltozást elhanyagoljuk):</p>
        <div class="formula-block">c<sub>kevert</sub> = (c₁V₁ + c₂V₂) / (V₁ + V₂)</div>
        <p>Ha az egyik oldat tiszta oldószer (c = 0), akkor a hígítási képletet kapjuk vissza.</p>
        <h4>Tömegszázalékból molkoncentráció (emelt szint)</h4>
        <p>A feladat gyakran tömegszázalékot és sűrűséget ad meg. Ilyenkor válassz kényelmes kiinduló mennyiséget: <b>1 dm³ oldatot</b>.</p>
        <div class="step-list">
          <div>Példa: 10,0 tömeg% NaOH-oldat sűrűsége 1,11 g/cm³. Mennyi a c(NaOH)?</div>
          <div>1 dm³ oldat tömege: m(oldat) = ρ · V = 1,11 g/cm³ · 1000 cm³ = 1110 g.</div>
          <div>m(NaOH) = 0,100 · 1110 g = 111 g → n = 111 / 40,0 = 2,78 mol.</div>
          <div>c = n / V = 2,78 / 1,00 = <b>2,78 mol/dm³</b>.</div>
        </div>
        <p>Két további, emelt szinten kért mennyiség: a <b>tömegkoncentráció</b> γ = m(oldott anyag) / V<sub>oldat</sub> (pl. g/dm³), és a <b>móltört</b> x = n(i) / n(összes). Ha egy erős elektrolit teljesen disszociál, az ionok koncentrációja a képletből jön: 0,200 M NaCl-oldatban c(Na⁺) = c(Cl⁻) = 0,200 mol/dm³, míg 0,200 M CaCl₂-oldatban c(Cl⁻) = 0,400 mol/dm³.</p>
        <div class="callout"><b>Vizsgacsapda:</b> a „cm³” és „dm³” átváltás. 1 dm³ = 1000 cm³. Ha cm³-ben számolsz, a koncentrációt mol/dm³-ben megadva a térfogatot oszd 1000-rel, különben 1000-szeres hibát kapsz. A másik gyakori hiba a „250 cm³ vízhez adok 2 g sót” és a „250 cm³ oldatot készítek” összekeverése: az előbbinél a végső térfogat nem pont 250 cm³. Két folyadék elegyítésekor ráadásul <b>térfogat-kontrakció</b> is előfordulhat, ezért a keverési képlet csak akkor pontos, ha a feladat ezt elhanyagolhatónak mondja.</div>
      `,
      commonMistakes: [
        { mistake: "A cm³ értéket változtatás nélkül használod a c = n/V képletben.", why: "A koncentráció mértékegysége mol/dm³, ezért a térfogatot 1000-rel osztva kell dm³-re átváltani." },
        { mistake: "A „250 cm³ vízhez adok sót” és a „250 cm³ oldatot készítek” feladatot összekevered.", why: "Az előbbinél a végső térfogat nagyobb lesz 250 cm³-nél; a képletben mindig a kész oldat térfogata szerepel." },
        { mistake: "Kristályvizes sóból a vízmentes só moláris tömegével számolod a mérést.", why: "A CuSO₄·5H₂O moláris tömege 249,7 g/mol, ezért nagyobb tömeget kell mérni ugyanakkora CuSO₄-mennyiséghez." },
        { mistake: "Hígításkor az oldott anyag mennyiségét is csökkented.", why: "Csak oldószert adsz hozzá: n változatlan, a térfogat nő, ezért c₁V₁ = c₂V₂." }
      ],
      summary: [
        "A molkoncentráció c = n/V, ahol V a kész oldat térfogata dm³-ben.",
        "Oldatkészítés: n = c·V, majd m = n·M; kristályvizes sóból a hidrát M-jét használd.",
        "Hígítás: c₁V₁ = c₂V₂, mert az oldott anyag mennyisége nem változik.",
        "Keverés: c = (c₁V₁ + c₂V₂)/(V₁ + V₂), ha a térfogat-kontrakció elhanyagolható.",
        "Emelt: γ = m/V, x = n(i)/n(összes); erős elektrolitnál az ionkoncentráció a képletből jön."
      ],
      selfCheck: [
        "Hány cm³ = 0,250 dm³?",
        "Hány gramm NaOH kell 250 cm³ 0,200 M oldathoz?",
        "Miért kell többet mérni CuSO₄·5H₂O-ból, mint vízmentes CuSO₄-ból?",
        "Mennyi c(Cl⁻) egy 0,200 M CaCl₂-oldatban?"
      ],
      sources: [
        { label: "Követelmény – 4.3 Oldatok, elegyek, keverékek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Anyagmennyiség-koncentráció, hígítás, keverés, kristályvizes sók, móltört, tömegkoncentráció." },
        { label: "Koncentrációszámítás – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldatkészítés, hígítás és átváltás tömegszázalékból." },
        { label: "Koncentrációszámítási érettségi feladatok – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldatokkal, hígítással és kristályvizes sókkal kapcsolatos vizsgafeladatok." }
      ]
    },
    {
      id: "szamitas-rutin",
      title: "Kidolgozott feladatok és a számítási rutin",
      minutes: 15,
      objectives: [
        "Minden számítási feladatnál következetesen alkalmazod az adatok → összefüggés → számítás → ellenőrzés lépéseit.",
        "Több lépéses feladatokban (tömeg → anyagmennyiség → részecskeszám vagy térfogat) nem veszíted el a mértékegységet.",
        "Ellenőrzöd a végeredmény nagyságrendjét és értelmességét.",
        "A kerekítést csak a végeredményen végzed."
      ],
      prerequisites: [
        "A mól, a moláris tömeg, a tömegszázalék és a koncentráció (előző leckék).",
        "Alapvető arányossági és egyenletmegoldási készség."
      ],
      html: `
        <p>A legtöbb hiba nem a képlet hiánya, hanem a rendezetlen felírás. Használd ezt a négy lépést minden feladatnál.</p>
        <div class="step-list">
          <div><b>1. Adatok:</b> írd fel, mi ismert (m, V, c, M), és mi a kérdés. Azonnal váltsd át a mértékegységeket.</div>
          <div><b>2. Összefüggés:</b> írd fel a képletet vagy a reakcióegyenletet.</div>
          <div><b>3. Számítás:</b> helyettesíts be, és mértékegységgel együtt számolj.</div>
          <div><b>4. Ellenőrzés:</b> nagyságrend, értelmes-e az eredmény, jó-e a mértékegység.</div>
        </div>
        <h4>1. Feladat: részecskeszám</h4>
        <p>Hány molekula van 9,0 g vízben?</p>
        <div class="step-list">
          <div>M(H₂O) = 18,02 g/mol → n = 9,0 / 18,02 = 0,499 mol.</div>
          <div>N = n · Nᴀ = 0,499 · 6,022·10²³ = 3,0·10²³ molekula.</div>
        </div>
        <h4>2. Feladat: gáz térfogata</h4>
        <p>Mekkora térfogatú 8,8 g CO₂ 25 °C-on, 101 kPa-on?</p>
        <div class="step-list">
          <div>M(CO₂) = 44,0 g/mol → n = 8,8 / 44,0 = 0,200 mol.</div>
          <div>V = n · 24,5 dm³/mol = 4,90 dm³.</div>
        </div>
        <h4>3. Feladat: tömegszázalék</h4>
        <p>Hány % vizet tartalmaz a CuSO₄·5H₂O?</p>
        <div class="step-list">
          <div>M(CuSO₄·5H₂O) = 63,5 + 32,1 + 4·16,0 + 5·18,02 = 249,7 g/mol.</div>
          <div>A víz tömege 1 mol vegyületben: 5·18,02 = 90,1 g.</div>
          <div>w = 90,1 / 249,7 · 100% = 36,1%.</div>
        </div>
        <h4>4. Feladat: oldat</h4>
        <p>200 cm³ 0,150 M NaCl-oldatban hány gramm NaCl van?</p>
        <div class="step-list">
          <div>V = 0,200 dm³; n = c·V = 0,150 · 0,200 = 0,0300 mol.</div>
          <div>m = n·M = 0,0300 · 58,44 = 1,75 g.</div>
        </div>
        <h4>5. Feladat: képletmeghatározás</h4>
        <p>Egy szénhidrogén 85,7% szenet és 14,3% hidrogént tartalmaz. Mi a tapasztalati képlete?</p>
        <div class="step-list">
          <div>100 g-ra: 85,7 g C = 7,14 mol; 14,3 g H = 14,3 mol.</div>
          <div>Osszuk a kisebbel (7,14): C:H = 1:2 → <b>CH₂</b>.</div>
          <div>Ha a moláris tömeg 42 g/mol, akkor (CH₂)ₙ: 14n = 42 → n = 3 → C₃H₆ (propén).</div>
        </div>
        <div class="callout"><b>Tipp:</b> a számológépen számolj végig, ne kerekíts minden lépésnél. A végeredményt add meg a feladat által kért pontossággal (általában 3 értékes jegy).</div>
      `,
      commonMistakes: [
        { mistake: "Mindegyik részlépés után kerekítesz.", why: "A kerekítési hibák összeadódnak; a számológépen végig viszed az értéket, és csak a végeredményt kerekíted." },
        { mistake: "Nem írod fel, mit jelölnek a betűk.", why: "Az m, n, M, V, c, ρ és N jelölések áttekintése nélkül könnyen rossz képletet választasz." },
        { mistake: "A végeredményt nem veted össze a józan ésszel.", why: "1 g anyagból nem lesz 100 g termék; a nagyságrend ellenőrzése gyakran elárulja a 1000-szeres hibát." },
        { mistake: "A mértékegységet csak a végén írod oda.", why: "A mértékegységekkel együtt történő számolás (g / (g/mol) = mol) azonnal kiszűri a téves behelyettesítést." }
      ],
      summary: [
        "Négy lépés: adatok (egységekkel) → összefüggés → számítás → ellenőrzés.",
        "Tömeg → n = m/M; részecskeszám → N = n·Nᴀ; gáz → V = n·24,5 dm³/mol 25 °C-on.",
        "Tömegszázalék → 100 g-ra vonatkoztatás; képlet → mólarány → egész számok.",
        "Oldatnál a V mindig a kész oldat térfogata, dm³-ben.",
        "A végeredményt a feladat által kért pontossággal, mértékegységgel add meg."
      ],
      selfCheck: [
        "Mi a négy lépés a számítási rutinban?",
        "Hány molekula van 9,0 g vízben?",
        "Mekkora térfogatú 8,8 g CO₂ 25 °C-on?",
        "Miért nem szabad minden lépés után kerekíteni?"
      ],
      sources: [
        { label: "Követelmény – 4.1, 4.3, 4.4 Kémiai számítások", path: "helyi forrás (2.0: nem mellékelt)", covers: "Anyagmennyiség, oldatok, képletmeghatározás összefüggései." },
        { label: "Számítási példák gyűjteménye", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kidolgozott többlépéses számítások." },
        { label: "Érettségi feladatok – oldatok és képletek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Vizsgaszerű képlet- és összetételszámítások." }
      ]
    }
  ],
  examTips: [
    "Mindig írd ki a mértékegységeket, és a cm³-t azonnal váltsd dm³-re (÷1000).",
    "A moláris tömeget a függvénytáblázatból pontosan vedd ki; a kerekített érték csak az ellenőrzésre jó.",
    "Gázoknál ellenőrizd a hőmérsékletet: 25 °C → 24,5 dm³/mol, 0 °C → 22,41 dm³/mol.",
    "A tömegszázalék és a molkoncentráció nem ugyanaz; a feladat szövegéből derül ki, melyiket kell használni.",
    "A végeredményt mindig vesd össze a józan ésszel: 1 g anyagból nem lesz 100 g termék."
  ],
  keyTerms: [
    { term: "anyagmennyiség (n)", def: "Az anyag részecskéinek mennyisége, mértékegysége a mol." },
    { term: "Avogadro-állandó (Nᴀ)", def: "Egy mól anyagban lévő részecskék száma: 6,022·10²³ mol⁻¹." },
    { term: "moláris tömeg (M)", def: "Egy mól anyag tömege g/mol-ban; számértéke a relatív molekulatömeggel egyezik." },
    { term: "moláris térfogat", def: "Egy mól gáz térfogata adott körülmények között; 25 °C-on 24,5 dm³/mol." },
    { term: "tömegszázalék (w)", def: "Az oldott anyag vagy elem tömege 100 g oldatban/vegyületben." },
    { term: "tapasztalati képlet", def: "A legegyszerűbb egész mólarányt mutató képlet." },
    { term: "molekulaképlet", def: "A molekulában lévő atomok tényleges számát megadó képlet; a tapasztalati képlet egész többszöröse." },
    { term: "molkoncentráció (c)", def: "Oldott anyag anyagmennyisége egységnyi térfogatban: c = n/V, mértékegysége mol/dm³." },
    { term: "kristályvíz", def: "A kristályrácsba épült víz, amely hevítéskor távozik (pl. CuSO₄·5H₂O)." }
  ],
  flashcards: [
    { id: "am-01", q: "Mit jelent 1 mol anyag?", a: "6,022·10²³ részecskét (atomot, molekulát vagy iont)." },
    { id: "am-02", q: "Hogyan számoljuk az anyagmennyiséget tömegből?", a: "n = m / M, ahol m grammban, M g/mol-ban van." },
    { id: "am-03", q: "Mi a víz moláris tömege?", a: "18,02 g/mol (2·1,01 + 16,00)." },
    { id: "am-04", q: "Mennyi 1 mol gáz térfogata 25 °C-on, 101 kPa-on?", a: "24,5 dm³." },
    { id: "am-05", q: "Hogyan számoljuk a részecskeszámot anyagmennyiségből?", a: "N = n · Nᴀ, ahol Nᴀ = 6,022·10²³ mol⁻¹." },
    { id: "am-06", q: "Mit ad meg a tömegszázalék?", a: "100 g oldatban vagy vegyületben lévő oldott anyag/elem tömegét." },
    { id: "am-07", q: "Hogyan jutunk a tapasztalati képletből a molekulaképlethez?", a: "A moláris tömeg és a tapasztalati képlet moláris tömegének hányadosával szorozzuk a képletet." },
    { id: "am-08", q: "Mi a kristályvíz?", a: "A kristályrácsba épült víz, amely hevítéskor távozik; pl. CuSO₄·5H₂O." },
    { id: "am-09", q: "Mi a molkoncentráció képlete?", a: "c = n / V, ahol V dm³-ben van; mértékegysége mol/dm³." },
    { id: "am-10", q: "Hogyan hígítunk egy oldatot?", a: "Oldószer hozzáadásával; az oldott anyag mennyisége nem változik: c₁V₁ = c₂V₂." },
    { id: "am-11", q: "250 cm³ hány dm³?", a: "0,250 dm³." },
    { id: "am-12", q: "Hogyan számoljuk a tömegszázalékot?", a: "w = m(oldott anyag) / m(oldat) · 100%." },
    { id: "am-13", q: "Miért nem változik az oldott anyag mennyisége hígításkor?", a: "Csak oldószert adunk hozzá, oldott anyagot nem; a koncentráció csökken, a mennyiség állandó." },
    { id: "am-14", q: "Mit jelent a 0,1 M oldat?", a: "1 dm³ oldatban 0,1 mol oldott anyag van." }
  ],
  experiments: [
    {
      id: "egy-mol",
      title: "Egy mól anyag – tömeg és térfogat szemléltetése",
      goal: "A mol fogalmának és a moláris tömegnek a megtapasztalása méréssel.",
      tools: "Digitális mérleg, főzőpohár, mérőhenger, víz, NaCl, szacharóz, szén (grafitrúd), 24,5 dm³-es doboz vagy karton.",
      steps: [
        "Mérjünk ki 18,02 g vizet, 58,44 g NaCl-t és 12,01 g szenet.",
        "Hasonlítsuk össze a térfogatukat és a részecskeszámukat.",
        "Mutassuk meg, hogy mindegyikben ugyanannyi részecske (1 mol) van.",
        "Egy 24,5 dm³-es kartonnal szemléltessük 1 mol gáz térfogatát 25 °C-on."
      ],
      observation: "A három anyag tömege és térfogata nagyon különbözik, de a részecskék száma azonos.",
      explanation: "A mol a részecskeszámot méri, nem a tömeget. A moláris tömeg anyagonként eltér, ezért 1 mol különböző anyag tömege más.",
      equation: "n = m/M; N = n·Nᴀ",
      level: "otthon",
      variables: "Független: az anyag fajtája (víz, NaCl, szén); függő: az 1 mol anyag tömege és térfogata.",
      control: "Ugyanaz az anyagmennyiség (1 mol) mindhárom anyagnál; azonos mérleg és mérőedények.",
      reqLink: "4.1 Az anyagmennyiség – anyagmennyiség, moláris tömeg, Avogadro-állandó",
      safety: "A szént és a sót ne fogyasszuk. A mérleget óvatosan használjuk. Háztartási anyagokkal biztonságosan elvégezhető.",
      video: { search: "egy mól anyag szemléltetése kémia" }
    },
    {
      id: "kristalyviz",
      title: "Kristályvíz meghatározása hevítéssel",
      goal: "A kristályvíz mennyiségének kísérleti meghatározása és a képlet igazolása.",
      tools: "Porcelán tégely vagy óraüveg, Bunsen-égő, háromláb, hőmérő, mérleg, CuSO₄·5H₂O, védőszemüveg.",
      steps: [
        "Mérjük meg az üres tégely tömegét.",
        "Mérjünk bele kb. 2 g CuSO₄·5H₂O-t, és mérjük meg a tégelyt a sóval.",
        "Hevítsük óvatosan, amíg a kék szín eltűnik (fehér lesz).",
        "Hűtsük ki, majd mérjük meg újra.",
        "A tömegcsökkenésből számoljuk a távozott víz anyagmennyiségét, és hasonlítsuk össze a só anyagmennyiségével."
      ],
      observation: "A kék kristályok hevítésre fehérré válnak, és a tömeg csökken. A tömegcsökkenés a távozó víznek felel meg.",
      explanation: "A hevítés során a kristályvíz eltávozik: CuSO₄·5H₂O → CuSO₄ + 5H₂O. A tömegek arányából a kristályvíz mólaránya kiszámítható; elméletileg 5:1.",
      equation: "CuSO₄·5H₂O → CuSO₄ + 5 H₂O",
      level: "labor",
      variables: "Független: a hevítés (hidrát → vízmentes só); függő: a tömegcsökkenés, illetve a víz és a só anyagmennyiségi aránya.",
      control: "A tégely üres tömegének mérése és a minták azonos kezdeti tömege; az ismételt mérés a tömegállandóságig.",
      reqLink: "4.3 Oldatok, elegyek, keverékek – kristályvizes és kristályvízmentes sók (emelt)",
      safety: "A hevített tégely forró: fogó és védőszemüveg kötelező. A vízmentes CuSO₄ higroszkópos és ártalmas, ne lélegezzük be a port, ne hagyjuk nyitva. Bunsen-égő miatt otthon NEM végezhető, csak iskolai laborban, tanár felügyeletével.",
      video: { search: "kristályvíz meghatározás CuSO4 hevítés kísérlet" }
    },
    {
      id: "gazfejlodes",
      title: "Gázfejlődés mérése – szódabikarbóna és ecet",
      goal: "A reakció során keletkező gáz anyagmennyiségének becslése tömegméréssel.",
      tools: "Mérleg, Erlenmeyer-lombik, léggömb vagy dugó, szódabikarbóna (NaHCO₃), ecetsav (CH₃COOH), védőszemüveg.",
      steps: [
        "Mérjünk be ismert tömegű szódabikarbónát a lombikba.",
        "Öntsünk rá feleslegben ecetsavat, és azonnal zárjuk le a lombikot léggömbbel.",
        "A reakció végén mérjük meg a rendszer tömegét.",
        "A tömegcsökkenésből számoljuk a távozó CO₂ anyagmennyiségét.",
        "Hasonlítsuk össze az elméleti értékkel."
      ],
      observation: "Pezsgés, gázfejlődés, a léggömb felfúvódik; a rendszer tömege csökken, mert CO₂ távozik.",
      explanation: "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂. A tömegcsökkenés a távozó CO₂ tömege, ebből n = m/M.",
      equation: "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂",
      level: "otthon",
      variables: "Független: a szódabikarbóna anyagmennyisége; függő: a keletkező CO₂ tömege (tömegcsökkenés) és térfogata.",
      control: "Feleslegben lévő ecetsav minden mérésnél, azonos körülmények (hőmérséklet, nyomás) és zárt rendszer a méréshez.",
      reqLink: "4.4 Számítások a képlettel és a kémiai egyenlettel kapcsolatban",
      safety: "Védőszemüveg ajánlott, az ecetsavat ne öntsük bőrre vagy szembe. A léggömböt ne fújjuk túl, és ne használjunk törhető, zárt üvegedényt. Háztartási anyagokkal, felnőtt felügyelete mellett biztonságosan elvégezhető.",
      video: { search: "szódabikarbóna ecet gázfejlődés kísérlet" }
    }
  ],
  practice: [
    {
      id: "am-p1", type: "numeric",
      q: "Hány gramm 0,250 mol víz? (M = 18,02 g/mol)",
      answer: 4.505, unit: "g", tolerance: 0.02,
      steps: [
        "Adatok: n = 0,250 mol; M(H₂O) = 18,02 g/mol.",
        "Összefüggés: m = n · M.",
        "Behelyettesítés: m = n·M = 0,250 · 18,02 = 4,505 g.",
        "Mértékegység: mol · g/mol = g.",
        "Kerekítés és értelmezés: 4,505 g ≈ 4,51 g víz; ez kb. 0,25 × 18 g, tehát ésszerű."
      ],
      explain: "Egy mól víz tömege 18,02 g, ezért negyed mól tömege negyedakkora. A mol és a g/mol szorzása grammot ad.",
      retry: "Nézd át az am-02 és am-03 kártyát, és gyakorold az m = n·M összefüggést."
    },
    {
      id: "am-p2", type: "numeric",
      q: "Hány mol 5,85 g NaCl? (M = 58,44 g/mol)",
      answer: 0.100, unit: "mol", tolerance: 0.001,
      steps: [
        "Adatok: m = 5,85 g NaCl; M(NaCl) = 58,44 g/mol.",
        "Összefüggés: n = m / M.",
        "Behelyettesítés: n = m/M = 5,85 / 58,44 = 0,100 mol.",
        "Mértékegység: g / (g/mol) = mol.",
        "Értelmezés: 5,85 g konyhasó közelítőleg 1/10 mól, mert egy mól NaCl tömege 58,44 g."
      ],
      explain: "A moláris tömeg azt mondja meg, hány gramm egy mól anyag; a mért tömeg és ez az érték hányadosa adja az anyagmennyiséget.",
      retry: "Tanuld meg az n = m/M összefüggést az am-02 kártyával."
    },
    {
      id: "am-p3", type: "numeric",
      q: "Hány mol 3,01·10²³ molekula?",
      answer: 0.500, unit: "mol", tolerance: 0.005,
      steps: [
        "Adatok: N = 3,01·10²³ molekula; Nᴀ = 6,022·10²³ mol⁻¹.",
        "Összefüggés: n = N / Nᴀ.",
        "Behelyettesítés: n = N/Nᴀ = 3,01·10²³ / 6,022·10²³ = 0,500 mol.",
        "Mértékegység: darabszám / (darabszám/mol) = mol.",
        "Értelmezés: a megadott részecskeszám az Avogadro-állandó fele, tehát fél mól anyagról van szó."
      ],
      explain: "A részecskeszámot az Avogadro-állandóval osztva kapjuk meg az anyagmennyiséget; a 10²³ hatványok kioltják egymást.",
      retry: "Nézd át az am-01 és am-05 kártyát, valamint az N = n·Nᴀ összefüggést."
    },
    {
      id: "am-p4", type: "numeric",
      q: "Mekkora térfogatú 0,200 mol gáz 25 °C-on, 101 kPa-on? (Vₘ = 24,5 dm³/mol)",
      answer: 4.90, unit: "dm³", tolerance: 0.02,
      steps: [
        "Adatok: n = 0,200 mol; a körülmények 25 °C, 101 kPa, ezért Vₘ = 24,5 dm³/mol.",
        "Összefüggés: V = n · Vₘ.",
        "Behelyettesítés: V = n·Vₘ = 0,200 · 24,5 = 4,90 dm³.",
        "Mértékegység: mol · dm³/mol = dm³.",
        "Értelmezés: 0,2 mol gáz térfogata közel 5 dm³, ami ötszöröse az 1 mol gáz 24,5 dm³-es térfogatának megfelelő aránynak; a hőmérséklet megadása itt kulcsfontosságú."
      ],
      explain: "A gáz térfogata adott hőmérsékleten és nyomáson arányos az anyagmennyiséggel; 25 °C-on egy mól 24,5 dm³-t foglal el.",
      retry: "Nézd át a moláris térfogatról szóló részt az első leckében és az am-04 kártyát."
    },
    {
      id: "am-p5", type: "numeric",
      q: "Hány gramm NaOH szükséges 250 cm³ 0,200 M oldat készítéséhez? (M = 40,0 g/mol)",
      answer: 2.00, unit: "g", tolerance: 0.02,
      steps: [
        "Adatok: V = 250 cm³ = 0,250 dm³ (a kész oldat térfogata); c = 0,200 mol/dm³; M(NaOH) = 40,0 g/mol.",
        "Összefüggések: n = c · V, majd m = n · M.",
        "V = 0,250 dm³",
        "Behelyettesítés: n = c·V = 0,200 · 0,250 = 0,0500 mol.",
        "Behelyettesítés: m = n·M = 0,0500 · 40,0 = 2,00 g.",
        "Mértékegység: (mol/dm³)·dm³ = mol, majd mol·(g/mol) = g.",
        "Értelmezés: 2,00 g NaOH-t kevés vízben oldunk, és a végső térfogatot 250 cm³-re egészítjük ki – nem 250 cm³ vízhez adjuk."
      ],
      explain: "A molkoncentráció és a térfogat szorzata adja az oldott anyag mennyiségét, amelyből a moláris tömeggel tömeg lesz.",
      retry: "Nézd át az oldatkészítés példáját a harmadik leckében és az am-09 kártyát."
    },
    {
      id: "am-p6", type: "numeric",
      q: "Hány tömegszázalék oxigént tartalmaz a víz? (M = 18,02 g/mol)",
      answer: 88.8, unit: "%", tolerance: 0.2,
      steps: [
        "Adatok: M(H₂O) = 18,02 g/mol; 1 mol vízben 1 mol O atom van, M(O) = 16,00 g/mol.",
        "Összefüggés: w(O) = m(O)/m(víz) · 100%.",
        "1 mol vízben 16,00 g oxigén van.",
        "Behelyettesítés: w = 16,00 / 18,02 · 100% = 88,8%.",
        "Mértékegység: a tömegarány dimenziótlan, százalékban adjuk meg.",
        "Ellenőrzés és értelmezés: w(H) ≈ 11,2%, így a két tömegszázalék összege 100%; a víz tömegének közel 89%-a oxigén."
      ],
      explain: "A tömegszázalék azt mutatja, hogy 100 g vegyületben hány gramm van az adott elemből; itt egy mól vízre vonatkoztattunk.",
      retry: "Nézd át a tömegszázalék képletét a második leckében és az am-12 kártyát."
    },
    {
      id: "am-p7", type: "numeric",
      q: "Egy vegyület 40,0% szenet, 6,7% hidrogént és 53,3% oxigént tartalmaz. Mi a tapasztalati képlet? (Add meg a képlet moláris tömegét g/mol-ban!)",
      answer: 30.0, unit: "g/mol", tolerance: 0.3,
      steps: [
        "Adatok: w(C) = 40,0%; w(H) = 6,7%; w(O) = 53,3%; összegük 100,0%.",
        "Összefüggések: 100 g mintára w értéke gramm; n = m/M; a legkisebb n-vel osztunk.",
        "100 g-ra: 40,0 g C = 3,33 mol; 6,7 g H = 6,64 mol; 53,3 g O = 3,33 mol.",
        "Behelyettesítés: C:H:O mólarány = 3,33 : 6,64 : 3,33.",
        "Rendezés: a legkisebbel (3,33-mal) osztva C:H:O = 1:2:1 → CH₂O.",
        "Mértékegység: az arány dimenziótlan; a moláris tömeg g/mol.",
        "Behelyettesítés: M(CH₂O) = 12,01 + 2·1,01 + 16,00 = 30,03 g/mol ≈ 30,0 g/mol.",
        "Értelmezés: a tapasztalati képlet legegyszerűbb egész arány; a kért moláris tömeg 30,0 g/mol."
      ],
      explain: "A százalékot 100 grammra vonatkoztatjuk, minden tömeget a saját moláris tömegével osztunk, majd a legkisebb értékkel normáljuk az arányt.",
      retry: "Gyakorold a képletmeghatározás négy lépését a második leckében, majd oldd meg újra az am-p8 feladatot."
    },
    {
      id: "am-p8", type: "numeric",
      q: "A CuSO₄·5H₂O hány tömegszázalék kristályvizet tartalmaz? (M = 249,7 g/mol)",
      answer: 36.1, unit: "%", tolerance: 0.4,
      steps: [
        "Adatok: CuSO₄·5H₂O, M(hidrát) = 249,7 g/mol; M(H₂O) = 18,02 g/mol; 5 vízmolekula a képleti egységben.",
        "Összefüggés: w(kristályvíz) = m(kristályvíz)/M(hidrát) · 100%.",
        "A kristályvíz tömege 5·18,02 = 90,1 g/mol.",
        "Behelyettesítés: w = 90,1 / 249,7 · 100% = 36,1%.",
        "Mértékegység: tömegarány, százalékban megadva.",
        "Ellenőrzés és értelmezés: a fennmaradó 63,9% a vízmentes CuSO₄; a két érték összege 100%."
      ],
      explain: "A kristályvíz a kristályrácsba épült víz: egy mól hidrátban 5 mól víz van, ezért a víz tömege 5·18,02 g.",
      retry: "Nézd át a kristályvízről szóló részt a második leckében és az am-08 kártyát."
    },
    {
      id: "am-p9", type: "numeric",
      q: "200 cm³ 0,150 M NaCl-oldatban hány gramm NaCl van? (M = 58,44 g/mol)",
      answer: 1.75, unit: "g", tolerance: 0.02,
      steps: [
        "Adatok: V = 200 cm³ = 0,200 dm³ (kész oldat); c = 0,150 mol/dm³; M(NaCl) = 58,44 g/mol.",
        "Összefüggések: n = c · V, majd m = n · M.",
        "V = 0,200 dm³",
        "Behelyettesítés: n = 0,150 · 0,200 = 0,0300 mol.",
        "Behelyettesítés: m = 0,0300 · 58,44 = 1,75 g.",
        "Mértékegység: (mol/dm³)·dm³ = mol; mol·(g/mol) = g.",
        "Értelmezés: 200 cm³ oldatban kb. 1,75 g konyhasó van; 0,15 M esetén 1 dm³-ben 0,15 mol lenne, ez az ötöd tömege."
      ],
      explain: "Először a molkoncentrációból és a térfogatból számoljuk az anyagmennyiséget, majd a moláris tömegből a tömeget.",
      retry: "Nézd át az oldatokra vonatkozó példát a harmadik leckében és az am-09 kártyát."
    },
    {
      id: "am-p10", type: "numeric",
      q: "10,0 cm³ 0,500 M oldatot hígítunk 100,0 cm³-re. Mennyi a hígított oldat koncentrációja?",
      answer: 0.0500, unit: "mol/dm³", tolerance: 0.001,
      steps: [
        "Adatok: c₁ = 0,500 mol/dm³; V₁ = 10,0 cm³; V₂ = 100,0 cm³. A térfogatokat azonos egységben használjuk, így arányuk változatlan.",
        "Összefüggés: hígításkor az oldott anyag mennyisége változatlan: c₁V₁ = c₂V₂.",
        "Behelyettesítés: 0,500 · 10,0 = c₂ · 100,0.",
        "Rendezés: c₂ = (0,500 · 10,0)/100,0 = 0,0500.",
        "Mértékegység: mol/dm³, mert a térfogatok egysége kioltódik.",
        "Értelmezés: a térfogat tízszeresére nőtt, ezért a koncentráció a tizedére csökkent."
      ],
      explain: "Hígításkor csak oldószert adunk hozzá, az oldott anyag mennyisége (c·V) változatlan marad.",
      retry: "Nézd át a hígításról szóló részt a harmadik leckében és az am-10 kártyát."
    },
    {
      id: "am-p11", type: "text",
      q: "Magyarázd meg a különbséget a mól és a moláris tömeg között!",
      answer: "A mól az anyagmennyiség mértékegysége: 1 mol 6,022·10²³ részecskét jelent. A moláris tömeg egy mól anyag tömege g/mol-ban, amely anyagonként eltér. A kettőt az n = m/M összefüggés kapcsolja össze.",
      keywords: ["anyagmennyiség", "6,022", "egy mól tömege", "g/mol"],
      explain: "A mól darabszám-mérték, a moláris tömeg pedig anyagonként változó tömeg; az n = m/M képlet kapcsolja össze őket.",
      retry: "Nézd át az am-01, am-02 és am-03 kártyát, valamint az első lecke definícióit."
    },
    {
      id: "am-p12", type: "text",
      q: "Miért kell a gázok térfogatánál megadni a hőmérsékletet és a nyomást?",
      answer: "A gázok térfogata a hőmérséklettől és a nyomástól függ, mert a részecskék mozgása és a köztük lévő távolság változik. Ezért a moláris térfogat csak adott állapotjelzők mellett állandó (25 °C-on 24,5 dm³/mol).",
      keywords: ["hőmérséklet", "nyomás", "térfogat változik", "24,5"],
      explain: "A gázrészecskék átlagos távolsága függ a hőmérséklettől és a nyomástól, ezért a moláris térfogat csak megadott állapotjelzők mellett használható.",
      retry: "Nézd át a moláris térfogatról és az ideálisgáz-egyenletről szóló részt az első leckében."
    }
  ],
  pretest: [
    {
      id: "am-pre1", type: "mcq",
      q: "Mennyi részecske van 1 mol anyagban?",
      options: ["6,022·10²³", "1", "18,02", "1000"],
      correct: 0,
      explain: "Egy mól anyagban 6,022·10²³ részecske van; ez az Avogadro-állandó.",
      retry: "Tanuld meg az am-01 kártyát."
    },
    {
      id: "am-pre2", type: "numeric",
      q: "Hány mol 9,0 g víz? (M = 18,02 g/mol)",
      answer: 0.500, unit: "mol", tolerance: 0.005,
      steps: [
        "Adatok: m = 9,0 g; M(H₂O) = 18,02 g/mol.",
        "Összefüggés: n = m / M.",
        "Behelyettesítés: n = 9,0 / 18,02 = 0,499 mol.",
        "Mértékegység: g / (g/mol) = mol.",
        "Kerekítés és értelmezés: ≈ 0,500 mol, mert 9 g közel fele egy mól víz tömegének."
      ],
      explain: "A tömeg és a moláris tömeg hányadosa az anyagmennyiséget adja meg.",
      retry: "Gyakorold az n = m/M összefüggést az am-02 kártyával."
    },
    {
      id: "am-pre3", type: "numeric",
      q: "250 cm³ hány dm³?",
      answer: 0.250, unit: "dm³", tolerance: 0.001,
      steps: [
        "Adatok: V = 250 cm³.",
        "Összefüggés: 1 dm³ = 1000 cm³.",
        "Behelyettesítés: 250 / 1000 = 0,250.",
        "Mértékegység: dm³.",
        "Értelmezés: a molkoncentráció számításánál a térfogatot mindig dm³-ben kell használni."
      ],
      explain: "A cm³ és dm³ közötti váltás 1000-es osztás; ennek elmulasztása 1000-szeres hibát okozna.",
      retry: "Nézd át az am-11 kártyát és a harmadik lecke mértékegység-részeit."
    },
    {
      id: "am-pre4", type: "mcq",
      q: "Melyik összefüggés helyes az anyagmennyiségre tömegből?",
      options: ["n = m · M", "n = m / M", "n = M / m", "n = m / V"],
      correct: 1,
      explain: "Az anyagmennyiség a tömeg és a moláris tömeg hányadosa: n = m/M.",
      retry: "Nézd át az első lecke négy alapkapcsolatát."
    },
    {
      id: "am-pre5", type: "text",
      q: "Egy mondatban: mi a különbség a mól és a moláris tömeg között?",
      answer: "A mól a részecskék mennyiségének mértékegysége (6,022·10²³ darab), a moláris tömeg pedig egy mól anyag tömege g/mol-ban.",
      keywords: ["mennyiség", "6,022", "tömeg", "g/mol"],
      explain: "Az egyik darabszám, a másik tömeg; az n = m/M képlet kapcsolja össze őket.",
      retry: "Nézd át az első lecke definícióit és az am-02 kártyát."
    }
  ],
  recall: [
    { id: "am-r1", lessonId: "mol", q: "Mit jelent 1 mol anyag?", a: "6,022·10²³ részecskét (atomot, molekulát vagy iont).", accept: ["6,022·10²³", "6.022·10^23", "Avogadro-állandó számú részecske"] },
    { id: "am-r2", lessonId: "mol", q: "Mi a moláris tömeg mértékegysége?", a: "g/mol.", accept: ["g/mol", "gramm per mól", "g mol-1"] },
    { id: "am-r3", lessonId: "mol", q: "Mennyi 1 mol gáz térfogata 25 °C-on, 101 kPa-on?", a: "24,5 dm³.", accept: ["24,5 dm³", "24.5 dm3", "24,5 liter"] },
    { id: "am-r4", lessonId: "mol", q: "Hogyan számolod a részecskeszámot anyagmennyiségből?", a: "N = n · Nᴀ.", accept: ["N = n * NA", "n szorozva Avogadro-állandóval", "N=n·6,022·10²³"] },
    { id: "am-r5", lessonId: "osszetetel", q: "Mit jelent a tömegszázalék?", a: "100 g anyagban hány gramm van az adott elemből vagy oldott anyagból.", accept: ["100 g-ra vonatkozó tömeg", "w = m(X)/m·100%", "tömegarány százalékban"] },
    { id: "am-r6", lessonId: "osszetetel", q: "Hogyan kapsz tapasztalati képletet a tömegszázalékokból?", a: "100 g-ra vonatkoztat, minden tömeget eloszt a saját M-jével, majd a legkisebb mólaránnyal oszt.", accept: ["100 g, n = m/M, osztás a legkisebbel", "mólarány egészítése", "legkisebb értékkel osztás"] },
    { id: "am-r7", lessonId: "osszetetel", q: "Mi a kristályvíz?", a: "A kristályrácsba épült víz, amely hevítéskor eltávozik (pl. CuSO₄·5H₂O).", accept: ["rácsba épült víz", "hidrátvíz", "CuSO4·5H2O"] },
    { id: "am-r8", lessonId: "koncentracio-alap", q: "Mi a molkoncentráció képlete és mértékegysége?", a: "c = n/V, mértékegysége mol/dm³.", accept: ["c = n / V", "mol/dm3", "mol/dm³"] },
    { id: "am-r9", lessonId: "koncentracio-alap", q: "Melyik összefüggés igaz hígításkor?", a: "c₁V₁ = c₂V₂, mert az oldott anyag mennyisége nem változik.", accept: ["c1V1=c2V2", "c₁ · V₁ = c₂ · V₂", "az anyagmennyiség állandó"] },
    { id: "am-r10", lessonId: "szamitas-rutin", q: "Mi a négy lépés a számítási rutinban?", a: "Adatok (mértékegységekkel), összefüggés, számítás, ellenőrzés.", accept: ["adatok, képlet, számítás, ellenőrzés", "adatok→összefüggés→számítás→ellenőrzés"] }
  ]
};
