/* Források:
   - helyi forrás (2.0: nem mellékelt) (1.4 Anyagi halmazok, 280–469. sor)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
   - helyi forrás (2.0: nem mellékelt)
*/
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["anyagi-halmazok"] = {
  intro: "A kémia nemcsak anyagokat, hanem <i>halmazokat</i> vizsgál: egy pohár víz, egy darab kő, a levegő vagy a vér mind anyagi rendszer. A vizsgán azt kérik, tudd besorolni őket komponensek és fázisok szerint, magyarázd a halmazállapotokat és az olvadáspontot a rácsszerkezettel, és értelmezd, miért viselkedik másként a szol, a gél, az oldat vagy egy víz–alkohol elegy. A rácstípusok alapjait a kémiai kötések témakörben már megtanultad — itt csak a halmazszintű következményeket adjuk hozzá.",
  meta: {
    level: "emelt",
    estimatedMinutes: 165,
    objectives: [
      "Anyagi rendszerek besorolása komponensek, fázisok és homogenitás szerint; állapotjelzők és SI-egységek használata.",
      "Halmazállapot-változások energiaviszonyainak, valamint a folyadékok felületi feszültségének, viszkozitásának és diffúziójának értelmezése.",
      "A kristályos és amorf állapot, az elemi cella, a koordinációs szám és a rácsenergia fogalmának alkalmazása; átmenetek a rácstípusok között.",
      "Diszperz rendszerek és kolloidok csoportosítása, a szol–gél átalakulás, az ozmózis, az adszorpció és Zsigmondy munkássága.",
      "Oldhatóság, telített és túltelített oldat, oldáshő és átkristályosítás; gáz-, illetve folyadékelegyek eltérő viselkedése."
    ],
    prerequisites: [
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A négy rácstípus, a másodrendű erők és a hidrogénkötés ismerete nélkül nem magyarázható az olvadáspont." },
      { id: "atomszerkezet", title: "Atomszerkezet", why: "A részecskék és az ionok töltése határozza meg a kölcsönhatásokat." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "Az oldhatóság, az anyagmérleg és a gáztörvények számításai molban történnek." }
    ],
    overview: [
      "A téma két nagy részből áll: az egykomponensű rendszerek (halmazállapotok, kristályrácsok) és a többkomponensű rendszerek (diszperziók, kolloidok, oldatok, elegyek).",
      "A rácstípusok alap táblázatát és a grafit–gyémánt összehasonlítást lásd a kémiai kötések témakörben; itt csak az emelt többletet (elemi cella, koordinációs szám, rácsenergia, átmenetek) adjuk hozzá.",
      "A részecskeméret a közös szempont: oldat alatt 1 nm, kolloid 1–100 nm, szuszpenzió felett 100 nm.",
      "Az energiaszemlélet végigvész: olvadás, párolgás, oldódás — mindegyiknél azt kell kérdezni, mi bontja és mi stabilizálja a rendszert.",
      "A térfogat-kontrakció mutatja, hogy a folyadékelegyek nem ideálisak, míg a gázelegyek közelítőleg additív térfogatúak."
    ],
    route: [
      "1. Anyagi rendszerek és állapotjelzők (anyagi-halmazok-l1)",
      "2. Halmazállapotok és halmazállapot-változások (anyagi-halmazok-l2)",
      "3. Kristályos/amorf állapot, rácstípusok, átmenetek (anyagi-halmazok-l3)",
      "4. Diszperz és kolloid rendszerek (anyagi-halmazok-l4)",
      "5. Oldatok, oldhatóság, oldáshő (anyagi-halmazok-l5)",
      "6. Gáz- és folyadékelegyek, térfogat-kontrakció (anyagi-halmazok-l6)"
    ],
    sources: [
      { label: "2024-es emelt követelmény – 1.4", path: "helyi forrás (2.0: nem mellékelt)", covers: "Az anyagi halmazok teljes követelményrendszere, középszint és emelt szint bontásban." },
      { label: "Anyagi halmazok – Kiss Tivadar", path: "helyi forrás (2.0: nem mellékelt)", covers: "Rendszerek csoportosítása, halmazállapotok, rácstípusok." },
      { label: "Egykomponensű rendszerek – Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kristályos/amorf állapot, elemi cella, koordinációs szám, rácsenergia, átmenetek." },
      { label: "Többkomponensű rendszerek – Papp Soma", path: "helyi forrás (2.0: nem mellékelt)", covers: "Diszperz rendszerek, kolloidok, szol–gél, ozmózis, adszorpció, oldatok." },
      { label: "Általános kémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldhatóság, oldáshő és halmazállapot-változások összefoglalása." }
    ]
  },
  sections: [
    {
      id: "anyagi-halmazok-l1",
      title: "Anyagi rendszerek, komponensek, fázisok és állapotjelzők",
      minutes: 22,
      objectives: [
        "Besorolni egy anyagi rendszert elem/vegyület/keverék, valamint egy- és többkomponensű szempontjából.",
        "Megkülönböztetni a komponenst a fázistól, és eldönteni a homogenitást.",
        "Felsorolni az állapotjelzőket SI-mértékegységükkel, és alkalmazni Avogadro törvényét."
      ],
      prerequisites: ["Atomszerkezet: atom, molekula, ion", "Anyagmennyiség, mol: n, M, moláris térfogat"],
      html: `
        <p><b>Anyagi halmaz</b> (anyagi rendszer): a vizsgált térfogatban lévő részecskék összessége. A leíráshoz két külön szempont kell: <b>hány kémiailag különböző anyag</b> van jelen, és <b>hány fizikailag elkülönülő rész</b> (fázis) figyelhető meg.</p>
        <div class="step-list">
          <div>1. <b>Komponens</b>: kémiailag azonosítható anyag a rendszerben. Egykomponensű a tiszta anyag (pl. desztillált víz, vas, NaCl), többkomponensű a keverék (pl. levegő, tengervíz).</div>
          <div>2. <b>Elem vagy vegyület?</b> Egykomponensű rendszer lehet elem (O₂, Fe) vagy vegyület (H₂O, NaCl). A keverék komponensei lehetnek elemek és vegyületek egyaránt.</div>
          <div>3. <b>Fázis</b>: a rendszer fizikailag homogén, más fázisoktól határfelülettel elválasztott része. Ugyanaz az anyag több halmazállapotban is megjelenhet: a jég–víz rendszer <b>egykomponensű, kétfázisú</b>.</div>
          <div>4. <b>Homogén</b>: egy fázisú (oldat, gázelegy, ötvözet). <b>Heterogén</b>: több fázisú (szuszpenzió, emulzió, jég vizes oldatban).</div>
          <div>5. A besorolást mindig a vizsgált <i>mintára</i> mondjuk: a levegő egykomponensűnek tűnhet távolról, de valójában többkomponensű, egyfázisú gázelegy.</div>
        </div>
        <table class="mini-table">
          <tr><th>Rendszer</th><th>Komponensek száma</th><th>Fázisok száma</th><th>Homogenitás</th></tr>
          <tr><td>Desztillált víz</td><td>1 (vegyület)</td><td>1</td><td>homogén</td></tr>
          <tr><td>Jég + víz 0 °C-on</td><td>1 (H₂O)</td><td>2</td><td>heterogén</td></tr>
          <tr><td>Levegő</td><td>több (N₂, O₂, Ar, CO₂…)</td><td>1</td><td>homogén</td></tr>
          <tr><td>Sós víz</td><td>2 (NaCl + H₂O)</td><td>1</td><td>homogén (oldat)</td></tr>
          <tr><td>Homok vízben</td><td>2 (SiO₂ + H₂O)</td><td>2</td><td>heterogén (szuszpenzió)</td></tr>
        </table>
        <h4>Állapotjelzők</h4>
        <p>A rendszer állapotát néhány mérhető mennyiség írja le. Ezek az <b>állapotjelzők</b>:</p>
        <div class="formula-block">nyomás: p &nbsp;[Pa], [kPa] &nbsp; (1 bar = 100 kPa)<br>térfogat: V &nbsp;[m³], gyakorlatban [dm³], [cm³]<br>hőmérséklet: T &nbsp;[K] &nbsp; és &nbsp; t &nbsp;[°C] &nbsp; (T = t + 273,15)<br>anyagmennyiség: n &nbsp;[mol]</div>
        <p><b>Avogadro törvénye:</b> azonos hőmérsékleten és nyomáson az azonos térfogatú gázok <b>azonos számú részecskét</b> tartalmaznak. Ezért 25 °C-on és 101 kPa-on 1 mol bármely ideális gáz térfogata <b>24,5 dm³</b> (0 °C-on 22,41 dm³). A törvény a gázok molekuláris képét igazolja: a részecskék közti távolság sokszorosa a méretüknek, ezért a gáz térfogatát nem a részecskék nagysága, hanem a számuk és a hőmérséklet határozza meg.</p>
        <h4>Kidolgozott példa – gáztérfogat</h4>
        <div class="step-list">
          <div>Adatok: 0,500 mol O₂, 25 °C, 101 kPa; V<sub>m</sub> = 24,5 dm³/mol.</div>
          <div>Összefüggés: Avogadro törvényéből V = n · V<sub>m</sub> (adott T, p mellett).</div>
          <div>Behelyettesítés: V = 0,500 mol · 24,5 dm³/mol.</div>
          <div>Mértékegység-ellenőrzés: mol · dm³/mol = dm³.</div>
          <div>Eredmény: 12,25 dm³ ≈ <b>12,3 dm³</b> (3 értékes jegy).</div>
          <div>Értelmezés: ugyanekkora térfogatban ugyanolyan körülmények között 0,500 mol N₂ vagy CO₂ is van — a gáz fajtája nem számít.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a komponens és a fázis összekeverése. A jég–víz rendszerben <b>egy</b> komponens (H₂O) és <b>két</b> fázis van, mert a jég és a víz külön fizikai részek. A szappanos víz lehet egy fázisú, de többkomponensű. A hőmérséklet átváltásánál is figyelj: a gáztörvényekben <b>kelvinben</b> kell számolni, 25 °C = 298,15 K.</div>
      `,
      commonMistakes: [
        { mistake: "A komponenseket a fázisokkal azonosítják.", why: "A jég és a víz egy komponens (H₂O), de két fázis; a fázisok száma a határfelületektől, a komponenseké a kémiai azonosságtól függ." },
        { mistake: "A keveréket mindig heterogénnek tartják.", why: "Az oldatok és a gázelegyek homogén keverékek: egy fázisban több komponens van." },
        { mistake: "A hőmérsékletet °C-ban helyettesítik a gáztörvénybe.", why: "Az abszolút hőmérséklet K-ben értelmezendő: T = t + 273,15; a moláris térfogat 24,5 dm³/mol értéke is 25 °C-ra (298 K) vonatkozik." }
      ],
      summary: [
        "A komponens kémiai anyag, a fázis fizikailag egységes rész; a kettő száma egymástól független.",
        "Egykomponensű lehet elem vagy vegyület; a keverék többkomponensű, de lehet homogén.",
        "Az állapotjelzők: p [Pa], V [m³], T [K], n [mol].",
        "Avogadro törvénye: azonos T és p mellett azonos térfogat → azonos részecskeszám; Vₘ = 24,5 dm³/mol 25 °C-on."
      ],
      selfCheck: [
        "Hány komponense és hány fázisa van a jég–víz rendszernek?",
        "Homogén vagy heterogén a levegő?",
        "Melyik SI-egység a hőmérsékleté és a nyomásé?",
        "Mekkora 1 mol gáz térfogata 25 °C-on, 101 kPa-on?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.4 Anyagi halmaz, állapotjelzők", path: "helyi forrás (2.0: nem mellékelt)", covers: "Komponens, fázis, besorolás, állapotjelzők SI-egységei." },
        { label: "Anyagi halmazok – Kiss Tivadar", path: "helyi forrás (2.0: nem mellékelt)", covers: "Rendszerek csoportosítása." },
        { label: "Anyagmennyiség, mol (saját tananyag)", path: "app/data/topics/anyagmennyiseg.js", covers: "A moláris térfogat és az n = V/Vₘ összefüggés." }
      ]
    },
    {
      id: "anyagi-halmazok-l2",
      title: "Halmazállapotok, változások és a folyadékok jellemzői",
      minutes: 27,
      objectives: [
        "Összehasonlítani a gáz, a folyadék és a szilárd halmazállapotot részecske szintjén.",
        "Előjelesen besorolni a halmazállapot-változásokat endoterm/exoterm szempontból.",
        "Értelmezni a felületi feszültséget, a viszkozitást és a diffúziót kísérletek alapján (emelt)."
      ],
      prerequisites: ["anyagi-halmazok-l1: fázis, állapotjelzők", "Kémiai kötések: másodrendű erők, hidrogénkötés"],
      html: `
        <p>A halmazállapotot a részecskék <b>mozgási energiája</b> és a köztük ható <b>kölcsönhatás</b> együtt határozza meg. Ha a hőmozgás energiája nagy, a kölcsönhatás nem tudja összetartani a részecskéket — gáz keletkezik. Ha a kölcsönhatás dominál, szilárd rács jön létre.</p>
        <table class="mini-table">
          <tr><th>Halmazállapot</th><th>Alak</th><th>Térfogat</th><th>Összenyomhatóság</th><th>Részecskék mozgása</th></tr>
          <tr><td>gáz</td><td>nincs saját</td><td>nincs saját, kitölti az edényt</td><td>nagy</td><td>szabad, gyors, egymástól távol</td></tr>
          <tr><td>folyadék</td><td>nincs saját, alkalmazkodik</td><td>van, gyakorlatilag állandó</td><td>elhanyagolható</td><td>szomszédai mellett elcsúsznak</td></tr>
          <tr><td>szilárd</td><td>van saját</td><td>van saját</td><td>elhanyagolható</td><td>csak rezgés a rácspont körül</td></tr>
        </table>
        <h4>Halmazállapot-változások és energiaviszonyaik</h4>
        <div class="formula-block">olvadás (endoterm) &nbsp;⇌&nbsp; fagyás (exoterm)<br>párolgás / forrás (endoterm) &nbsp;⇌&nbsp; lecsapódás (exoterm)<br>szublimáció (endoterm) &nbsp;⇌&nbsp; deszublimáció (exoterm)</div>
        <p>Az <b>energiasor</b> minden anyagnál: szilárd &lt; folyadék &lt; gáz. A fázisváltáshoz szükséges energiát nem a hőmérséklet emelésére, hanem a részecskék közötti kölcsönhatások <b>bontására</b> használjuk el. Ezért marad a hőmérséklet állandó olvadás vagy forrás közben.</p>
        <p><b>Különleges eset:</b> a jég sűrűsége (kb. 0,92 g/cm³) <b>kisebb</b>, mint a folyadék vízé (kb. 1,00 g/cm³). A hidrogénkötések a jégben nyitott, hatszöges rácsot alakítanak ki, amely nagyobb térfogatot foglal el — ezért úszik a jég. (Részletesen: <a href=\"#/tananyag/kemiai-kotesek\">kémiai kötések</a>.)</p>
        <h4>Kidolgozott példa – olvasztási hő</h4>
        <div class="step-list">
          <div>Adatok: 18,02 g jég; M(H₂O) = 18,02 g/mol; ΔH<sub>olv</sub> = 6,01 kJ/mol.</div>
          <div>Összefüggés: n = m/M, majd Q = n · ΔH<sub>olv</sub>.</div>
          <div>Behelyettesítés: n = 18,02 / 18,02 = 1,000 mol; Q = 1,000 · 6,01.</div>
          <div>Mértékegység-ellenőrzés: mol · kJ/mol = kJ.</div>
          <div>Eredmény: <b>6,01 kJ</b> energiát kell befektetni; a folyamat endoterm.</div>
          <div>Értelmezés: ugyanekkora energia szabadul fel 1 mol víz megfagyásakor (exoterm), de a környezetbe kerül.</div>
        </div>
        <h4><span class="badge badge-brand">EMELT</span> A folyadékok további jellemzői</h4>
        <div class="step-list">
          <div>1. <b>Felületi feszültség:</b> a folyadék felülete a lehető <b>legkisebb</b> területet próbál elfoglalni, mert a belső molekulákat minden irányban vonzzák, a felületieket csak befelé. A víz felületi feszültsége nagy (erős hidrogénkötések), ezért tart meg egy tűt vagy egy rovar lábait. A <b>szappan felületaktív anyag</b>, csökkenti a felületi feszültséget.</div>
          <div>2. <b>Viszkozitás:</b> a folyási ellenállás mértéke. Nő a molekulák méretével és a közöttük ható erőkkel (a méz sűrű, a víz folyékony), és <b>csökken a hőmérséklet emelésével</b>, mert a gyorsabb hőmozgás könnyebben szakítja meg a kölcsönhatásokat.</div>
          <div>3. <b>Diffúzió:</b> a részecskék hőmozgás miatti összekeveredése koncentrációkülönbség esetén. Gázban a leggyorsabb, folyadékban lassabb, szilárdban a leglassabb; mindenhol gyorsul a hőmérséklet növelésével. Festék egy cseppje vizben lassan, a levegőben gyorsan terjed szét.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> „forráskor a hőmérséklet tovább nő”. Fázisváltás közben a hőmérséklet <b>állandó</b> (ha a nyomás is állandó); a bevitt energia a kötések bontásába megy. Az is gyakori, hogy a viszkozitást a sűrűséggel keverik: a viszkozitás a <i>folyási ellenállás</i>, nem a tömeg/térfogat arány.</div>
      `,
      commonMistakes: [
        { mistake: "A fázisváltásokat mind endotermnek tartják.", why: "A fagyás, a lecsapódás és a deszublimáció exoterm: a részecskék közelednek, kölcsönhatásaik energiát szabadítanak fel." },
        { mistake: "A felületi feszültséget a szappan növeli, illetve a vízét alacsonynak gondolják.", why: "A víz felületi feszültsége éppen a hidrogénkötések miatt magas; a szappan (tenzid) csökkenti." },
        { mistake: "A viszkozitás növekedését hőmérséklet-emelkedéssel magyarázzák.", why: "A viszkozitás csökken melegítéssel, mert a nagyobb hőmozgás könnyebben legyőzi a másodrendű kölcsönhatásokat." }
      ],
      summary: [
        "A halmazállapotot a hőmozgás és a kölcsönhatások aránya határozza meg; az energiasor: szilárd < folyadék < gáz.",
        "Olvadás, párolgás, szublimáció endoterm; a fordított folyamatok exoterm; fázisváltás közben a hőmérséklet állandó.",
        "A jég kisebb sűrűségét a hidrogénkötések nyitott rácsa okozza.",
        "Emelt: a felületi feszültség, a viszkozitás és a diffúzió mind a részecskeközi kölcsönhatásokból és a hőmozgásból következik."
      ],
      selfCheck: [
        "Melyik fázisváltás exoterm: a szublimáció vagy a deszublimáció?",
        "Miért úszik a jég a vízen?",
        "Mi történik a viszkozitással a hőmérséklet emelésekor?",
        "Mennyi energiát igényel 1 mol jég megolvadása, ha ΔHolv = 6,01 kJ/mol?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.4 Halmazállapotok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gáz, folyadék, szilárd jellemzői, halmazállapot-változások, felületi feszültség, viszkozitás, diffúzió." },
        { label: "Anyagi halmazok – Kiss Tivadar", path: "helyi forrás (2.0: nem mellékelt)", covers: "Halmazállapot-változások energiaviszonyai." },
        { label: "Általános kémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Jég és víz sűrűsége, hidrogénkötés." }
      ]
    },
    {
      id: "anyagi-halmazok-l3",
      title: "Kristályos és amorf állapot – rácstípusok emelt szinten és átmenetek",
      minutes: 30,
      objectives: [
        "Megkülönböztetni a kristályos és az amorf állapotot olvadáspont alapján.",
        "Értelmezni az elemi cella, a koordinációs szám és a rácsenergia fogalmát.",
        "Magyarázni a rácstípusok közötti átmeneteket (ionos–kovalens, grafit) megadott példákon."
      ],
      prerequisites: ["Kémiai kötések: a négy rácstípus alapja (ide hivatkozunk, nem ismételjük)", "anyagi-halmazok-l2: halmazállapot-változások"],
      html: `
        <p>A rácstípusok <b>alap táblázata</b> (ionrács, atomrács, fémrács, molekularács; rácspontok, összetartó erő, olvadáspont, vezetőképesség) a <a href=\"#/tananyag/kemiai-kotesek\">kémiai kötések</a> témakör 3. leckéjében van — azt itt nem ismételjük, hanem rá hivatkozunk. Itt a halmazszintű és emelt többletet tesszük hozzá.</p>
        <h4>Kristályos és amorf állapot</h4>
        <p><b>Kristályos</b> anyagban a részecskék szabályos, háromdimenziós rendet alkotnak. Emiatt <b>éles olvadáspontja</b> van, és hasadási síkjai, szabályos kristályalakjai lehetnek. <b>Amorf</b> anyagban (pl. üveg, viasz, sok műanyag) nincs hosszú távú rendezettség: <b>nincs éles olvadáspontja</b>, hanem egy <b>lágyulási tartományban</b> fokozatosan folyékonyodik. Ugyanaz a kémiai összetétel (SiO₂) lehet kristályos kvarc vagy amorf üveg — a tulajdonságokat a szerkezet, nem az összegképlet dönti el.</p>
        <h4><span class="badge badge-brand">EMELT</span> A rács leírásának fogalmai</h4>
        <div class="step-list">
          <div>1. <b>Elemi cella:</b> a kristályrács legkisebb olyan ismétlődő egysége, amelyből a rács térben való eltolással felépül. A cella mérete és atomjainak helye határozza meg a sűrűséget és a koordinációs számot.</div>
          <div>2. <b>Koordinációs szám:</b> egy rácspont <b>legközvetlenebb szomszédainak</b> száma. A NaCl-ben 6 (minden Na⁺-t 6 Cl⁻ vesz körül), a CsCl-ben 8, a gyémántban 4 (tetraéderes kovalens háló).</div>
          <div>3. <b>Rácsenergia:</b> az az energia, amely a gázhalmazállapotú ionokból történő kristályképződéskor felszabadul ( vagy amennyit a rács szétbontása igényel). Nő a töltések <b>növelésével</b> és az ionméret <b>csökkentésével</b>: a MgO rácsenergiája nagyobb, mint a NaCl-é, ezért olvadáspontja is magasabb.</div>
          <div>4. A rácsenergia és a hideg vízzel való oldódás kapcsolata az 5. leckében jön elő: az oldáshő a rács bontásának és az ionok hidratációjának eredője.</div>
        </div>
        <div class="formula-block">koordinációs szám: NaCl → 6 &nbsp;|&nbsp; CsCl → 8 &nbsp;|&nbsp; gyémánt → 4<br>rácsenergia ↑ ha |z| ↑ vagy ionsugár ↓</div>
        <h4>Átmenet a kötés- és rácstípusok között</h4>
        <p>Az ionos és a kovalens kötés között <b>nincs éles határ</b>: minél kisebb az elektronegativitás-különbség, annál nagyobb a kovalens jelleg. Emiatt nem minden „fém + nemfém” vegyület ionrácsos.</p>
        <div class="step-list">
          <div>1. <b>NaCl vs. AlCl₃:</b> a NaCl ionrácsos (EN-különbség nagy). Az AlCl₃-ban az Al³⁺ kis mérete és nagy töltése miatt erősen polarizálja a Cl⁻ elektronfelhőjét, ezért a kötés jelentős kovalens részt kap; a vegyület molekuláris (Al₂Cl₆) jellegű, sokkal alacsonyabb olvadásponttal.</div>
          <div>2. <b>CO₂ vs. SiO₂:</b> a CO₂ különálló apoláris molekulákból álló molekularács (szublimál), a SiO₂ viszont térhálós atomrács (magas olvadáspont). Ugyanaz az „XO₂” képlet, más szerkezet.</div>
          <div>3. <b>Grafit:</b> átmeneti eset. A szénatomok rétegen belül kovalensen kapcsolódnak (atomrácsra jellemző), a rétegben delokalizált π-elektronok vezetést tesznek lehetővé (fémes vonás), a rétegeket pedig csak diszperziós erők tartják össze (molekularácsra jellemző). Ezért puha, kenő és vezető.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> minden fém–nemfém vegyületet ionrácsnak mondani. A kivételeket (AlCl₃, BeCl₂) az okozza, hogy a kation nagy töltéssűrűséggel <b>polarizálja</b> az aniont. A másik hiba: a grafitot „molekularácsnak” nevezni — pontosabban <b>réteges atomrácsnak</b> hívjuk, amelyben a rétegek között másodrendű erők hatnak. A négy alap rácstípus adatait a kémiai kötések témaköréből kell elővenni.</div>
      `,
      commonMistakes: [
        { mistake: "Az amorf anyagnak is éles olvadáspontot tulajdonítanak.", why: "A rendezetlenség miatt különböző erősségű kölcsönhatások szakadnak meg egymás után: lágyulási tartomány van." },
        { mistake: "A koordinációs számot az összes szomszédnak, illetve a képletben szereplő atomok számának gondolják.", why: "Csak a legközvetlenebb szomszédok számítanak: NaCl-ben 6, nem 1, és a képlet nem adja meg közvetlenül." },
        { mistake: "A rácsenergiát a kötési energiával keverik.", why: "A kötési energia egy kovalens kötésre, a rácsenergia az egész ionrács összetartására vonatkozik."
        }
      ],
      summary: [
        "A kristályos anyagnak éles olvadáspontja van, az amorfnak lágyulási tartománya.",
        "Az elemi cella a rács legkisebb ismétlődő egysége; a koordinációs szám a legközvetlenebb szomszédok száma.",
        "A rácsenergia a töltéssel nő, az ionmérettel csökken — ez magyarázza a MgO és NaCl olvadáspont-különbségét.",
        "Az ionos és kovalens kötés között átmenet van (AlCl₃); a grafit réteges atomrács, amely fémre és molekularácsra is emlékeztet."
      ],
      selfCheck: [
        "Mi a különbség a kristályos és az amorf anyag olvadása között?",
        "Mekkora a koordinációs szám a NaCl-ben és a gyémántban?",
        "Miért nagyobb a MgO rácsenergiája a NaCl-énél?",
        "Miért vezet a grafit, ha atomrácsos?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.4.1 Kristályrácsok, átmenetek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Amorf/kristályos, elemi cella, koordinációs szám, rácsenergia, átmenet a rácstípusok között." },
        { label: "Egykomponensű rendszerek – Varga Imre", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elemi cella, koordinációs szám, rácsenergia, grafit szerkezete." },
        { label: "Kémiai kötések (saját tananyag)", path: "app/data/topics/kemiai-kotesek.js", covers: "A négy rácstípus alaptáblázata és a rácspontok összetartó ereje." }
      ]
    },
    {
      id: "anyagi-halmazok-l4",
      title: "Diszperz rendszerek és kolloidok",
      minutes: 30,
      objectives: [
        "Besorolni a diszperz rendszereket a komponensek halmazállapota szerint.",
        "Megkülönböztetni az oldat, a kolloid és a szuszpenzió tartományát részecskeméret alapján.",
        "Értelmezni a szol–gél átalakulást, az ozmózist, az adszorpciót és a fajlagos felület szerepét (emelt).",
        "Ismertetni Zsigmondy Richárd kolloidkémiai munkásságát."
      ],
      prerequisites: ["anyagi-halmazok-l1: komponens, fázis, homogenitás", "Kémiai kötések: hidrogénkötés, másodrendű erők"],
      html: `
        <p>A <b>diszperz rendszerben</b> egyik anyag (a <b>diszpergált fázis</b>) finom részecskeként van eloszlatva a másikban (a <b>diszpergáló közegben</b>). A részecske mérete döntő: azonos kémiai anyag más-más viselkedést mutat, ha 1 nm alatt, 1–100 nm között vagy 100 nm felett van.</p>
        <table class="mini-table">
          <tr><th>Tartomány</th><th>Részecskeméret</th><th>Jellemző</th><th>Példa</th></tr>
          <tr><td>oldat (homogén)</td><td>&lt; 1 nm</td><td>ionok/molekulák, átlátszó, nem ülepszik</td><td>sós víz, cukoroldat</td></tr>
          <tr><td>kolloid</td><td>kb. 1–100 nm</td><td>láthatatlan részecskék, de fényszórás, lassú ülepedés</td><td>tej, zselatinoldat, aranykolloid</td></tr>
          <tr><td>szuszpenzió/emulzió</td><td>&gt; 100 nm</td><td>látható részecske, ülepszik, szétválik</td><td>homokos víz, majonéz</td></tr>
        </table>
        <h4>Diszperz rendszerek fajtái a halmazállapot szerint</h4>
        <table class="mini-table">
          <tr><th>Diszpergált fázis</th><th>Közeg</th><th>Elnevezés</th><th>Példa</th></tr>
          <tr><td>folyadék</td><td>gáz</td><td>köd (aeroszol)</td><td>felhő, pára</td></tr>
          <tr><td>szilárd</td><td>gáz</td><td>füst (aeroszol)</td><td>füst, porfelhő</td></tr>
          <tr><td>gáz</td><td>folyadék</td><td>hab</td><td>szappanhab, sült tészta</td></tr>
          <tr><td>folyadék</td><td>folyadék</td><td>emulzió</td><td>tej, majonéz</td></tr>
          <tr><td>szilárd</td><td>folyadék</td><td>szuszpenzió</td><td>mészvíz, homokos víz</td></tr>
        </table>
        <h4>Vizes kolloidok és a szol–gél átalakulás</h4>
        <p>A vizes kolloidokat eredetük szerint két csoportra osztjuk:</p>
        <div class="step-list">
          <div>1. <b>Asszociációs kolloid:</b> kis molekulák vagy ionok rendezett halmaza, <b>micella</b>. A szappan molekulája hidrofil (vízkedvelő) fejjel és hidrofob (víztaszító) farokkal rendelkezik; vízben a farok befelé, a fejek kifelé néznek. A micellák képesek olajat „becsomagolni” — ez a szappan tisztító hatása.</div>
          <div>2. <b>Makromolekulás kolloid:</b> óriásmolekulák, pl. fehérjeoldat, keményítő, zselatin. A láncok vizet kötnek meg és térhálót alkotnak.</div>
          <div>3. <b>Szol:</b> a kolloid részecskék szabadon mozognak, az oldat folyékony, viszkozitása közelít a vízé (pl. meleg zselatinoldat).</div>
          <div>4. <b>Gél:</b> a részecskék összekapcsolódva térhálót alkotnak, amely vizet zár be: félszilárd, rugalmas (pl. kocsonya, zselé). A <b>szol ↔ gél átalakulás</b> sokszor hőmérsékleti változással jár, és <b>visszafordítható</b>: a zselatin melegen folyékony, hűtve megdermed.</div>
        </div>
        <h4><span class="badge badge-brand">EMELT</span> Adszorpció, fajlagos felület, ozmózis</h4>
        <p>Az <b>adszorpció</b> a részecskék (molekulák, ionok) <b>felületen</b> történő megkötődése; fordítottja a <b>deszorpció</b>. A kolloidoknál különösen erős, mert a felületük hatalmas: minél kisebb a részecske, annál nagyobb az <b>egységnyi tömegre jutó felület</b> (fajlagos felület). Ezért használnak aktív szenet szennyező anyagok megkötésére, és ezért képesek a micellák felületén szennyeződéseket megfogni.</p>
        <p>Az <b>ozmózis</b> az oldószer áramlása <b>féligáteresztő membránon</b> keresztül a hígabb oldatból a töményebb felé. A jelenséget az okozza, hogy a membrán az oldószert átengedi, az oldott részecskét nem; a rendszer a koncentrációk kiegyenlítésére törekszik. Az áramláshoz tartozó nyomás az <b>ozmotikus nyomás</b>. Példa: a sós vízben tartott burgonya vizet veszít, az édesvízben pedig vizet vesz fel; a sejtfal és a sejthártya is féligáteresztó.</p>
        <p><b>Zsigmondy Richárd</b> (1865–1929) magyar származású kémikus, <b>1925-ben Nobel-díjat kapott</b> a kolloidokkal kapcsolatos munkásságáért. Ő alapozta meg a kolloidkémiát, szerkesztette az <b>ultramikroszkópot</b>, amellyel a láthatatlan kolloidrészecskék fényszórását tette megfigyelhetővé, és kidolgozta a <b>membrán- és ultraszűrés</b> módszereit. Ezek ma is alapjai a kolloidok vizsgálatának és a víztisztítási eljárásoknak.</p>
        <div class="callout"><b>Gyakori hiba:</b> a kolloidot összekeverni az oldattal, mert „mindkettő folyékony és átlátszónak tűnik”. A kolloid részecskéi nagyobbak: fényt szórnak (Tyndall-jelenség), és nem igazi molekuláris diszperziók. A másik hiba: a gélt „szilárd anyagnak” nevezni — a gél kolloid rendszer, amelyben a folyékony közeg a térhálóba van zárva.</div>
      `,
      commonMistakes: [
        { mistake: "A kolloidot az oldat alá, illetve a szuszpenzió fölé sorolják méretben.", why: "A sorrend: oldat (< 1 nm) < kolloid (1–100 nm) < szuszpenzió (> 100 nm). A részecskeméret határozza meg az ülepedést és a fényszórást." },
        { mistake: "A szappanoldatot igazi oldatnak tartják.", why: "A szappan asszociációs kolloidot, micellákat alkot; a hidrofob rész befelé, a hidrofil fej kifelé néz." },
        { mistake: "Az ozmózist a koncentráció csökkenésével, nem az oldószer áramlásával magyarázzák.", why: "A membrán csak az oldószert engedi át: a híg oldatból a töménybe áramló oldószer hígítja a töményebbet." }
      ],
      summary: [
        "A diszperz rendszert diszpergált fázisra és közegre osztjuk; fajtája a halmazállapotokból adódik (köd, füst, hab, emulzió, szuszpenzió).",
        "A részecskeméret választja el az oldatot, a kolloidot és a szuszpenziót.",
        "A vizes kolloid lehet asszociációs (micella) vagy makromolekulás; szolból géllé, illetve vissza alakulhat.",
        "Emelt: az adszorpció a nagy fajlagos felület miatt erős; az ozmózis oldószeráramlás féligáteresztő membránon. Zsigmondy Richárd Nobel-díjas kolloidkémikus."
      ],
      selfCheck: [
        "Milyen diszperz rendszer a tej és a felhő?",
        "Mi a különbség a szol és a gél között?",
        "Miért erős az adszorpció a kolloidokon?",
        "Melyik irányba áramlik az oldószer ozmóziskor?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.4.2 Diszperz és kolloid rendszerek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Diszperz rendszerek fajtái, szol–gél, ozmózis, adszorpció, fajlagos felület, Zsigmondy." },
        { label: "Többkomponensű rendszerek – Papp Soma", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kolloidok szerkezete, micellák, ozmózis, szol–gél átalakulás." },
        { label: "Általános kémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Kolloidok csoportosítása és Zsigmondy munkássága." }
      ]
    },
    {
      id: "anyagi-halmazok-l5",
      title: "Oldatok, oldhatóság, oldáshő és átkristályosítás",
      minutes: 30,
      objectives: [
        "Meghatározni az oldat, az oldószer és az oldott anyag fogalmát, a telített és túltelített állapotot.",
        "Értelmezni az oldhatóság hőmérsékletfüggését grafikon alapján, és alkalmazni a „hasonló a hasonlóban oldódik” elvet.",
        "A rácsenergia és a hidratációs energia alapján eldönteni az oldódás exoterm vagy endoterm jellegét (emelt)."
      ],
      prerequisites: ["anyagi-halmazok-l1: homogén keverék, komponens", "anyagi-halmazok-l3: rácsenergia", "Anyagmennyiség, mol: tömegszázalék, molkoncentráció"],
      html: `
        <p>Az <b>oldat</b> homogén többkomponensű rendszer: az <b>oldószer</b> (jellemzően nagyobb mennyiségű komponens) és az <b>oldott anyag(ok)</b> molekuláris szinten eloszlanak egymásban. Az <b>oldhatóság</b> azt mutatja meg, adott hőmérsékleten legtöbb hány gramm oldott anyag oldódik 100 g oldószerben (g/100 g víz).</p>
        <div class="step-list">
          <div>1. <b>Telített oldat:</b> dinamikus egyensúly van a feloldott és a még szilárd fázis között: az oldódás és a kristályosodás sebessége megegyezik.</div>
          <div>2. <b>Túltelített oldat:</b> több oldott anyagot tartalmaz, mint amennyit az egyensúly engedne. <b>Metastabil</b> állapot: egy kis kristálymag („magvasítás”), por szemcséje vagy a fal karcolása hatására hirtelen kristályosodik.</div>
          <div>3. <b>Hőmérsékletfüggés:</b> a legtöbb szilárd anyag oldhatósága <b>nő</b> a hőmérséklettel (pl. KNO₃), néhányé csökken (pl. Ca(OH)₂). A <b>gázok</b> oldhatósága ezzel szemben <b>csökken</b> melegítésre (a szénsavas víz melegen gyorsan elveszíti a CO₂-t), és nő a nyomás növelésével.</div>
          <div>4. <b>„Hasonló a hasonlóban oldódik”:</b> a poláris víz ionokat és poláris molekulákat old; az apoláris oldószerek (hexán) az apoláris anyagokat. A víz ezért nem oldja jól a jódot vagy az olajat.</div>
        </div>
        <h4>Ionkristály oldódása és az oldáshő</h4>
        <div class="formula-block">NaCl(sz) → Na⁺(aq) + Cl⁻(aq)<br>ΔH<sub>old</sub> = (+ rácsenergia / rácsbontás) + (− hidratációs energia)</div>
        <p>A víz <b>ion–dipól kölcsönhatással</b> hidratálja az ionokat: az oxigén (δ−) a kationhoz, a hidrogének (δ+) az anionhoz fordulnak. Két energia versenyez:</p>
        <div class="step-list">
          <div>1. A rács <b>szétbontása energiaigény</b> (endoterm, +).</div>
          <div>2. Az ionok <b>hidratációja energiát szabadít fel</b> (exoterm, −).</div>
          <div>3. Ha a hidratációs energia <b>nagyobb</b>, mint a rácsbontás energiája → az oldódás összességében <b>exoterm</b> (pl. NaOH oldódásakor melegszik a víz).</div>
          <div>4. Ha a hidratáció <b>kisebb</b>, mint a rácsenergia → az oldódás <b>endoterm</b> (pl. KNO₃, és kis mértékben a NaCl oldódásakor hűl a víz).</div>
        </div>
        <h4>Kidolgozott példa – átkristályosítás</h4>
        <div class="step-list">
          <div>Adatok: KNO₃ oldhatósága 20 °C-on 31,6 g/100 g víz, 80 °C-on 169 g/100 g víz.</div>
          <div>Összefüggés: 100 g vízben 80 °C-on legfeljebb 169 g, 20 °C-on legfeljebb 31,6 g tartható oldva.</div>
          <div>Behelyettesítés: ha 80 °C-on telített oldatot készítünk 100 g vízzel, majd 20 °C-re hűtjük, akkor 169 − 31,6 = <b>137,4 g</b> KNO₃ kristályosodik ki.</div>
          <div>Mértékegység-ellenőrzés: (g/100 g víz) − (g/100 g víz) = g/100 g víz; 100 g vízre 137,4 g.</div>
          <div>Kerekítés: 137 g (a megadott adatok pontossága szerint).</div>
          <div>Értelmezés: a kristályokat leszűrjük, a szennyezések nagyrészt az <b>anyalúgban</b> maradnak — ez az <b>átkristályosítás</b> tisztítási módszere. Minél meredekebb az oldhatósági görbe, annál hatékonyabb.</div>
        </div>
        <p>A koncentráció pontos kiszámításához (tömegszázalék, molkoncentráció, hígítás, keverés) lásd az <a href=\"#/tananyag/anyagmennyiseg\">anyagmennyiség</a> és az <a href=\"#/tananyag/oldatok\">oldatok, koncentráció</a> témakört — itt csak a halmazállapoti és energetikai hátteret tárgyaljuk.</p>
        <div class="callout"><b>Gyakori hiba:</b> a telített oldatot „töménynek” tartani. A telítettség azt jelenti, hogy <i>adott hőmérsékleten</i> több anyag nem oldódik — egy rosszul oldódó anyag telített oldata lehet nagyon híg. Az oldáshőnél a másik hiba: csak a hidratációs energiát tekinteni. A végeredményt mindig a <b>két energia összege</b> határozza meg.</div>
      `,
      commonMistakes: [
        { mistake: "A telített oldatot azonosítják a tömény oldattal.", why: "A telítettség hőmérsékletfüggő egyensúlyi állapot; a töménység a koncentráció nagysága, ami lehet kicsi is." },
        { mistake: "A túltelített oldatot stabilnak tartják.", why: "Metastabil: kristálymag vagy mechanikai hatás hatására a felesleg hirtelen kicsapódik." },
        { mistake: "A gázok oldhatóságát is növekvőnek gondolják hőmérséklet növelésére.", why: "A gázoknál a hőmozgás növelésével a molekulák könnyebben távoznak az oldatból: az oldhatóság csökken." }
      ],
      summary: [
        "Az oldat homogén keverék; az oldhatóság g/100 g oldószerben mérhető és hőmérsékletfüggő.",
        "A telített oldat dinamikus egyensúlyban van a szilárd fázissal; a túltelített oldat metastabil.",
        "A poláris oldószer ionokat és poláris molekulákat old (hasonló a hasonlóban).",
        "Az oldáshő a rácsbontás (endoterm) és a hidratáció (exoterm) eredője; meredek oldhatósági görbe esetén átkristályosítással tisztíthatunk."
      ],
      selfCheck: [
        "Mi a különbség a telített és a túltelített oldat között?",
        "Hogyan változik a gázok oldhatósága a hőmérséklettel?",
        "Mikor exoterm egy ionvegyület oldódása?",
        "Mennyi KNO₃ kristályosodik ki 100 g vízből 80 °C-ról 20 °C-re hűtve, ha az oldhatóság 169, illetve 31,6 g/100 g?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.4.2.4 Oldatok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldhatóság, telített/túltelített oldat, oldáshő, rácsenergia és hidratáció, átkristályosítás." },
        { label: "Többkomponensű rendszerek – Papp Soma", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldódás mechanizmusa, oldáshő, oldhatósági görbék." },
        { label: "Általános kémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oldhatósági adatok és az ion–dipól kölcsönhatás." }
      ]
    },
    {
      id: "anyagi-halmazok-l6",
      title: "Gáz- és folyadékelegyek – térfogat-kontrakció",
      minutes: 20,
      objectives: [
        "Összehasonlítani a gázelegyek és a folyadékelegyek térfogat-viszonyait.",
        "Alkalmazni a parciális nyomás fogalmát egyszerű feladatokban.",
        "Magyarázni a térfogat-kontrakció okát a részecskeközi kölcsönhatásokkal."
      ],
      prerequisites: ["anyagi-halmazok-l1: Avogadro törvénye, állapotjelzők", "anyagi-halmazok-l2: folyadékok jellemzői"],
      html: `
        <p>Az elegyek viselkedése attól függ, milyen messze vannak egymástól a részecskék. <b>Gázelegyben</b> a molekulák egymástól távol, kölcsönhatásuk elhanyagolható — ezért az ideális gázelegy térfogata a komponensek térfogatának <b>összege</b>, és minden komponens úgy viselkedik, mintha egyedül lenne.</p>
        <div class="formula-block">p<sub>i</sub> = x<sub>i</sub> · p<sub>összes</sub> &nbsp; (Dalton törvénye)<br>x<sub>i</sub> = n<sub>i</sub> / n<sub>összes</sub> &nbsp; (móltört)</div>
        <p>A <b>parciális nyomás</b> az a nyomás, amelyet az adott komponens akkor gyakorolna, ha egyedül töltené be az elegy térfogatát. A teljes nyomás a parciális nyomások összege. A levegőben a nitrogén parciális nyomása kb. 78 kPa, az oxigéné kb. 21 kPa (101 kPa össznyomás mellett) — ez magyarázza, hogy a magas hegyen vagy mélytengeri búvárkodáskor miért számít az oxigén <i>parciális</i> nyomása, nem csak az összetétel.</p>
        <h4>Kidolgozott példa – parciális nyomás</h4>
        <div class="step-list">
          <div>Adatok: 0,20 mol N₂ és 0,30 mol O₂ elegy; össznyomás 100 kPa.</div>
          <div>Összefüggés: n<sub>összes</sub> = 0,20 + 0,30 = 0,50 mol; x(N₂) = n(N₂)/n<sub>összes</sub>; p(N₂) = x(N₂)·p<sub>összes</sub>.</div>
          <div>Behelyettesítés: x(N₂) = 0,20 / 0,50 = 0,40; p(N₂) = 0,40 · 100 kPa = <b>40 kPa</b>.</div>
          <div>Mértékegység-ellenőrzés: móltört dimenzió nélküli, szorozva kPa-val kPa-ot ad.</div>
          <div>Kerekítés: 40 kPa; ellenőrzés: p(O₂) = 0,60 · 100 = 60 kPa, és 40 + 60 = 100 kPa.</div>
          <div>Értelmezés: a térfogat változatlan; csak a részecskék száma és a hőmérséklet határozza meg a nyomást.</div>
        </div>
        <h4>Folyadékelegyek – térfogat-kontrakció</h4>
        <p>A folyadékban a molekulák <b>közel vannak</b> egymáshoz, ezért a keveréskor a kölcsönhatások és a molekulák <b>csomagolódása</b> is megváltozik. Ezért a folyadékelegy térfogata <b>nem feltétlenül</b> az összeadódó térfogatoké.</p>
        <div class="step-list">
          <div>1. Ha 50 cm³ vizet és 50 cm³ etanolt öntünk össze, a keletkező oldat térfogata kb. <b>96 cm³</b> (a pontos érték függ a hőmérséklettől és az összetételtől).</div>
          <div>2. A <b>térfogat-kontrakció</b> oka: a víz és az etanol molekulái egymás üreibe kerülnek, és az eltérő méretű, eltérő kölcsönhatású molekulák <b>szorosabban csomagolódnak</b>, mint az tiszta folyadékokban (a víz–etanol kölcsönhatása is szerepet játszik).</div>
          <div>3. Előfordul <b>térfogat-tágulás</b> is, ha a különböző molekulák kölcsönhatása gyengébb, mint az azonosaké.</div>
          <div>4. Következmény: a koncentrációszámításnál a <b>végső térfogatot</b> kell használni, nem a hozzáöntött folyadékok térfogatának összegét. „250 cm³ oldat készítése” ≠ „250 cm³ vízhez adott anyag”.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a gáztörvényeket folyadékokra alkalmazni. A gázelegy térfogata közelítőleg additív, a folyadékelegyé nem. A másik hiba: a parciális nyomást tömegszázalékból számolni — a móltört <i>anyagmennyiségből</i> jön, tömegből csak M ismeretében számítható.</div>
      `,
      commonMistakes: [
        { mistake: "A folyadékelegyek térfogatát is additívnak gondolják.", why: "A molekulák egymás üreibe kerülnek és a kölcsönhatások is megváltoznak: víz + etanol esetén térfogat-kontrakció történik." },
        { mistake: "A parciális nyomást tömegszázalékkal számolják.", why: "Dalton törvényében a móltört szerepel: pᵢ = xᵢ·p, ahol xᵢ = nᵢ/n(összes)." },
        { mistake: "Az oldat készítésénél a hozzáöntött víz térfogatát használják a koncentráció képletben.", why: "A c = n/V képletben a V a kész oldat térfogata, amit mérőedényben kell beállítani." }
      ],
      summary: [
        "A gázelegyekben a kölcsönhatás elhanyagolható, ezért a térfogat közelítőleg additív; a nyomások összeadódnak.",
        "A parciális nyomás a móltört és az össznyomás szorzata: pᵢ = xᵢ·p.",
        "A folyadékelegyekben a molekulák csomagolódása megváltozik, ezért térfogat-kontrakció vagy tágulás léphet fel.",
        "A koncentrációszámításokhoz mindig a kész oldat térfogatát használjuk."
      ],
      selfCheck: [
        "Mi a parciális nyomás képlete?",
        "Miért nem additív a víz és az etanol térfogata?",
        "Mekkora a parciális nyomása annak a komponensnek, amelynek móltörte 0,25, ha az össznyomás 100 kPa?",
        "Mit jelent az, hogy „250 cm³ oldatot készítünk”?"
      ],
      sources: [
        { label: "2024-es emelt követelmény – 1.4 Egyéb", path: "helyi forrás (2.0: nem mellékelt)", covers: "A gázelegyek és folyadékelegyek tulajdonságai közti eltérés, térfogati kontrakció." },
        { label: "Többkomponensű rendszerek – Papp Soma", path: "helyi forrás (2.0: nem mellékelt)", covers: "Elegyek, térfogatviszonyok." },
        { label: "Gázok (saját tananyag)", path: "app/data/topics/gazok.js", covers: "Avogadro törvénye, moláris térfogat, parciális nyomás részletesebb tárgyalása." }
      ]
    }
  ],
  examTips: [
    "Besoroláskor két kérdést tegyél fel: hány komponens, hány fázis? A kettő nem ugyanaz.",
    "A rácstípusokat és a hidrogénkötéses forráspont-magyarázatot a kémiai kötések témaköréből vedd elő; itt csak az emelt kiegészítés (elemi cella, koordinációs szám, rácsenergia) jön hozzá.",
    "Fázisváltásnál mindig mondd meg az előjelet is, és emeld ki: a hőmérséklet ilyenkor állandó.",
    "Kolloidnál a részecskeméret a kulcs: 1 nm alatt oldat, 1–100 nm között kolloid, afölött szuszpenzió.",
    "Az oldáshő eldöntésénél két energiát írj egymás mellé: rácsbontás (+) és hidratáció (−); a nagyobbik győz.",
    "Gázoknál pᵢ = xᵢ·p; folyadékoknál ne feltételezz additív térfogatot — erre a leggyakoribb vizsgacsapda a víz–alkohol keverék.",
    "Zsigmondy Richárd neve és a három kulcsszó (ultramikroszkóp, membránszűrés, kolloidkémia) gyakran szerepel szóbelin."
  ],
  keyTerms: [
    { term: "anyagi halmaz", def: "A vizsgált térfogatban lévő részecskék összessége; lehet egy- vagy többkomponensű." },
    { term: "komponens", def: "Kémiailag azonosítható anyag egy rendszerben." },
    { term: "fázis", def: "A rendszer fizikailag homogén, más fázisoktól határfelülettel elválasztott része." },
    { term: "állapotjelző", def: "A rendszer állapotát leíró mérhető mennyiség: p, V, T, n." },
    { term: "Avogadro törvénye", def: "Azonos T és p mellett az azonos térfogatú gázok azonos számú részecskét tartalmaznak." },
    { term: "felületi feszültség", def: "A folyadék felületét kicsinyíteni törekvő jelenség; a vízé nagy, a szappan csökkenti." },
    { term: "viszkozitás", def: "A folyadék folyási ellenállása; nő a kölcsönhatásokkal, csökken a hőmérséklettel." },
    { term: "elemi cella", def: "A kristályrács legkisebb ismétlődő egysége." },
    { term: "koordinációs szám", def: "Egy rácspont legközvetlenebb szomszédainak száma." },
    { term: "rácsenergia", def: "Gázhalmazállapotú ionokból kristály képződésekor felszabaduló energia; nő a töltéssel, csökken az ionmérettel." },
    { term: "kolloid", def: "Kb. 1–100 nm méretű részecskékből álló diszperz rendszer; lehet szol vagy gél." },
    { term: "adszorpció", def: "Részecskék megkötődése egy felületen; a kolloidok nagy fajlagos felülete miatt jelentős." },
    { term: "ozmózis", def: "Oldószer áramlása féligáteresztő membránon a hígabb oldatból a töményebb felé." },
    { term: "oldáshő", def: "Az oldódáskor felvett vagy felszabadított hő; a rácsbontás és a hidratáció energiájának eredője." },
    { term: "térfogat-kontrakció", def: "A folyadékelegy térfogatának csökkenése a térfogatok összegéhez képest (pl. víz + etanol)." }
  ],
  flashcards: [
    { id: "ah-01", q: "Hány komponense és fázisa van a jég–víz rendszernek?", a: "Egy komponens (H₂O) és két fázis (szilárd, folyadék)." },
    { id: "ah-02", q: "Mi az SI-mértékegysége a nyomásnak és a hőmérsékletnek?", a: "A nyomásé Pa (vagy kPa), a hőmérsékleté K; a Celsius-fok °C." },
    { id: "ah-03", q: "Mit mond ki Avogadro törvénye?", a: "Azonos hőmérsékleten és nyomáson az azonos térfogatú gázok azonos számú részecskét tartalmaznak." },
    { id: "ah-04", q: "Mennyi 1 mol gáz térfogata 25 °C-on, 101 kPa-on?", a: "24,5 dm³." },
    { id: "ah-05", q: "Melyik fázisváltás endoterm?", a: "Az olvadás, a párolgás/forrás és a szublimáció." },
    { id: "ah-06", q: "Miért úszik a jég?", a: "A hidrogénkötések nyitott rácsa miatt sűrűsége kisebb a folyadék vízénél." },
    { id: "ah-07", q: "Mit nevezünk felületi feszültségnek?", a: "A folyadék felületének kicsinyítésére irányuló jelenséget; a szappan csökkenti." },
    { id: "ah-08", q: "Hogyan változik a viszkozitás melegítéssel?", a: "Csökken, mert a nagyobb hőmozgás legyőzi a molekulák közötti kölcsönhatásokat." },
    { id: "ah-09", q: "Mi a különbség a kristályos és az amorf anyag olvadásában?", a: "A kristályosnak éles olvadáspontja van, az amorfnak lágyulási tartománya." },
    { id: "ah-10", q: "Mekkora a koordinációs szám a NaCl-ben?", a: "6; minden iont hat ellentétes töltésű ion vesz körül." },
    { id: "ah-11", q: "Miért nagyobb a MgO olvadáspontja a NaCl-énél?", a: "A Mg²⁺ és O²⁻ kétszeres töltésű: nagyobb a rácsenergia." },
    { id: "ah-12", q: "Mi a szol és a gél különbsége?", a: "A szol folyékony, szabadon mozgó részecskékkel; a gél térhálós, félszilárd, vizet bezáró rendszer." },
    { id: "ah-13", q: "Mik az asszociációs kolloidok?", a: "Kis molekulákból vagy ionokból álló micellák, pl. a szappanoldat." },
    { id: "ah-14", q: "Mi az ozmózis?", a: "Oldószer áramlása féligáteresztő membránon a hígabb oldatból a töményebb felé." },
    { id: "ah-15", q: "Mit talált ki Zsigmondy Richárd?", a: "Az ultramikroszkópot és a membrán-/ultraszűrés módszereit; 1925-ben Nobel-díjas." },
    { id: "ah-16", q: "Mi a túltelített oldat?", a: "Az egyensúlyi oldhatóságnál több oldott anyagot tartalmazó metastabil oldat." },
    { id: "ah-17", q: "Mikor exoterm az oldódás?", a: "Ha a hidratációs energia meghaladja a rácsbontás energiáját (pl. NaOH)." },
    { id: "ah-18", q: "Mi a térfogat-kontrakció?", a: "A folyadékelegy térfogatának csökkenése a komponensek térfogatának összegéhez képest." }
  ],
  experiments: [
    {
      id: "ah-exp1",
      title: "Felületi feszültség és viszkozitás háztartási anyagokkal",
      goal: "A felületi feszültség és a viszkozitás megfigyelése, illetve a szappan hatásának kimutatása.",
      tools: "Két főzőpohár víz, konyha Klipsz vagy vékony tű, szappanoldat, méz, növényi olaj, kanalak, papírlap.",
      steps: [
        "Egyik pohárba tiszta vizet teszünk, és óvatosan egy klipszet igyekszünk a felszínre fektetni.",
        "A másik pohár vizébe egy csepp szappanoldatot keverünk, majd ugyanezt megismételjük.",
        "Egy kanál mézet és egy kanál olajat egymás mellett lassan lecsorgatunk egy ferde papírlapon, és mérjük az időt.",
        "A mézet enyhén melegítjük (két pohár meleg vízbe állítva), és újra lecsorgatjuk."
      ],
      observation: "A klipsz a tiszta víz felszínén megmarad, szappanos vízben azonban elsüllyed. A méz sokkal lassabban folyik, mint az olaj; melegítve a méz gyorsabban folyik.",
      explanation: "A tiszta víz nagy felületi feszültsége (hidrogénkötések) megtartja a klipszet. A szappan felületaktív anyag, csökkenti a felületi feszültséget, ezért a klipsz elsüllyed. A méz viszkozitása nagy az erős kölcsönhatások miatt; a melegítés csökkenti a viszkozitást.",
      equation: "—",
      variables: "Független: szappan jelenléte, illetve a hőmérséklet; függő: a klipsz süllyedése, a folyási idő.",
      control: "Ugyanakkora klipsz, ugyanakkora pohár, ugyanakkora lejtő és anyagmennyiség.",
      level: "otthon",
      reqLink: "1.4 Halmazállapotok – a folyadékok további általános jellemzői (felületi feszültség, viszkozitás)",
      safety: "A kiömlött vizet azonnal töröljük fel, hogy ne csússzunk el. Tű használatakor figyeljünk egymásra; a meleg vizet ne forraljuk.",
      video: { search: "felületi feszültség kísérlet klipsz szappan víz viszkozitás méz" }
    },
    {
      id: "ah-exp2",
      title: "Szol–gél átalakulás zselatinnal",
      goal: "A kolloid állapot és a hőmérsékleti változás hatásának megfigyelése.",
      tools: "Zselatinpor, víz, főzőpohár, kanál, hűtőszekrény, meleg vízfürdő vagy mikrohullámú sütő (felnőtt felügyeletével).",
      steps: [
        "Oldjunk fel 5 g zselatint 100 cm³ meleg vízben, folyamatosan keverve.",
        "Az oldatot még melegen öntsük egy átlátszó pohárba, és jegyezzük meg a folyékonyságát.",
        "Tegyük a poharat hűtőszekrénybe kb. 1 órára.",
        "Vegyük ki, figyeljük meg a megdermedt gélt, majd melegítsük újra vízfürdőben.",
        "Ismételjük a hűtést, és jegyezzük fel, hogy a folyamat visszafordítható-e."
      ],
      observation: "A meleg zselatinoldat folyékony (szol), lehűtve rugalmas, félszilárd géllé dermed; újra melegítve ismét folyékony lesz.",
      explanation: "A zselatin makromolekulás kolloid. Melegen a láncok szabadon mozognak (szol); hűtéskor hidrogénkötésekkel térhálót alkotnak, amely vizet zár be (gél). A hőmérséklet-változás hatására az átalakulás visszafordítható.",
      equation: "szol ⇌ gél (hőmérsékletfüggő, reverzibilis)",
      variables: "Független: hőmérséklet; függő: az oldat halmazállapota (szol/gél).",
      control: "Ugyanaz a zselatinkoncentráció és ugyanakkora hűtési idő.",
      level: "otthon",
      reqLink: "1.4.2.3 Kolloid rendszerek – szolok és gélek, szol–gél átalakulás",
      safety: "A forró vizet és a mikrohullámút csak felnőtt felügyeletével használjuk; a zselatint ne fogyasszuk el a kísérlet után.",
      video: { search: "zselatin szol gél átalakulás kísérlet kolloid" }
    },
    {
      id: "ah-exp3",
      title: "Oldódás hőhatása: konyhasó és maró nátron",
      goal: "Az exoterm, illetve endoterm oldódás megfigyelése hőmérővel.",
      tools: "Két főzőpohár, hőmérő, keverőpálca, 50–50 cm³ víz, NaCl, NaOH pellet (vagy biztonságosabb alternatívaként KNO₃), mérleg, védőszemüveg, kesztyű.",
      steps: [
        "Mérjük meg mindkét pohárban a víz kezdeti hőmérsékletét.",
        "Az egyikhez adjunk 5 g NaCl-t, a másikhoz 5 g NaOH-ot (tanári felügyelettel).",
        "Keverjük addig, amíg minden szilárd anyag feloldódik, és közben figyeljük a hőmérőt.",
        "Jegyezzük fel a maximális, illetve minimális hőmérsékletet.",
        "Hasonlítsuk össze a két oldódási folyamat energetikai jellegét."
      ],
      observation: "A NaOH oldódásakor a hőmérséklet érezhetően megemelkedik (exoterm); a NaCl oldódásakor kissé csökken (endoterm).",
      explanation: "Mindkét esetben energiát kell befektetni az ionrács bontására, de az ionok hidratációja energiát szabadít fel. NaOH-nál a hidratáció energiája nagyobb, ezért melegszik a víz; NaCl-nél a rácsbontás kerül túlsúlyba, ezért hűl.",
      equation: "NaCl(sz) → Na⁺(aq) + Cl⁻(aq); NaOH(sz) → Na⁺(aq) + OH⁻(aq)",
      variables: "Független: az oldott anyag fajtája; függő: a hőmérséklet változása.",
      control: "Ugyanakkora vízmennyiség, ugyanakkora anyagtömeg, azonos kezdeti hőmérséklet.",
      level: "labor",
      reqLink: "1.4.2.4 Oldatok – anyagok exoterm és endoterm oldódása, oldáshő",
      safety: "A NaOH erősen maró: kizárólag tanár felügyeletével, védőszemüveggel és kesztyűvel, fülkében dolgozzunk; a szembe kerülő oldatot azonnal öblítsük vízzel. Otthon nem végezhető. Ha a NaOH nem elérhető, a kísérletet KNO₃-mal (endoterm) és CaCl₂-vel (exoterm) is elvégezhetjük.",
      video: { search: "oldódás hőhatása NaCl NaOH kísérlet hőmérséklet" }
    }
  ],
  practice: [
    {
      id: "ah-p1", type: "mcq",
      q: "Melyik rendszer egykomponensű, de kétfázisú?",
      options: ["levegő", "jég vízben", "sós víz", "homok vízben"], correct: 1,
      explain: "A jég és a víz ugyanaz az anyag (H₂O), tehát egy komponens, de két fizikai fázis.",
      retry: "A komponens a kémiai anyag, a fázis a fizikailag elkülönülő rész."
    },
    {
      id: "ah-p2", type: "mcq",
      q: "Melyik diszperz rendszer folyadék gázban?",
      options: ["füst", "köd", "hab", "emulzió"], correct: 1,
      explain: "A köd folyadékcseppekből álló aerosol (pl. felhő); a füst szilárd gázban, a hab gáz folyadékban, az emulzió folyadék folyadékban.",
      retry: "Nézd meg a diszpergált fázis és a közeg halmazállapotát."
    },
    {
      id: "ah-p3", type: "mcq",
      q: "Melyik anyagnak NINCS éles olvadáspontja?",
      options: ["NaCl", "jég", "üveg", "réz"], correct: 2,
      explain: "Az üveg amorf, ezért lágyulási tartománya van. A NaCl, a jég és a réz kristályos anyagok.",
      retry: "Az amorf anyagokban nincs hosszú távú rendezettség."
    },
    {
      id: "ah-p4", type: "numeric",
      q: "Mekkora térfogatú 0,500 mol gáz 25 °C-on, 101 kPa-on?",
      answer: 12.25, unit: "dm³", tolerance: 0.05,
      steps: [
        "Adatok: n = 0,500 mol; Vₘ = 24,5 dm³/mol (25 °C, 101 kPa).",
        "Összefüggés: Avogadro törvénye alapján V = n · Vₘ.",
        "Behelyettesítés: V = 0,500 · 24,5.",
        "Mértékegység-ellenőrzés: mol · dm³/mol = dm³.",
        "Kerekítés: 12,25 dm³ ≈ 12,3 dm³ (3 értékes jegy).",
        "Értelmezés: 0,500 mol bármely ideális gáznál ugyanekkora térfogat."
      ]
    },
    {
      id: "ah-p5", type: "numeric",
      q: "Mennyi hő kell 18,02 g jég 0 °C-on történő megolvadásához? ΔHolv = 6,01 kJ/mol.",
      answer: 6.01, unit: "kJ", tolerance: 0.05,
      steps: [
        "Adatok: m = 18,02 g; M(H₂O) = 18,02 g/mol; ΔHolv = 6,01 kJ/mol.",
        "Összefüggés: n = m/M; Q = n · ΔHolv.",
        "Behelyettesítés: n = 18,02/18,02 = 1,000 mol; Q = 1,000 · 6,01.",
        "Mértékegység-ellenőrzés: mol · kJ/mol = kJ.",
        "Kerekítés: 6,01 kJ.",
        "Értelmezés: a folyamat endoterm; ugyanekkora hő szabadul fel fagyáskor."
      ]
    },
    {
      id: "ah-p6", type: "numeric",
      q: "100 g vízben 80 °C-on 169 g KNO₃ van oldva. Hány gramm kristály válik ki 20 °C-re hűtve, ha az oldhatóság ott 31,6 g/100 g víz?",
      answer: 137.4, unit: "g", tolerance: 0.5,
      steps: [
        "Adatok: oldhatóság 80 °C-on 169 g/100 g víz, 20 °C-on 31,6 g/100 g víz; víz tömege 100 g.",
        "Összefüggés: a kivált tömeg = telített oldatban lévő tömeg 80 °C-on − oldva maradó tömeg 20 °C-on.",
        "Behelyettesítés: 169 − 31,6 = 137,4.",
        "Mértékegység-ellenőrzés: g/100 g víz alapján 100 g vízre g.",
        "Kerekítés: 137,4 g ≈ 137 g.",
        "Értelmezés: az átkristályosítással tisztított KNO₃ kristály, a szennyezések az anyalúgban maradnak."
      ]
    },
    {
      id: "ah-p7", type: "numeric",
      q: "Egy gázelegy 0,20 mol N₂-t és 0,30 mol O₂-t tartalmaz. Mekkora az N₂ parciális nyomása, ha az össznyomás 100 kPa?",
      answer: 40, unit: "kPa", tolerance: 0.5,
      steps: [
        "Adatok: n(N₂) = 0,20 mol; n(O₂) = 0,30 mol; p = 100 kPa.",
        "Összefüggés: n(összes) = 0,20 + 0,30 = 0,50 mol; x(N₂) = n(N₂)/n(összes); p(N₂) = x(N₂)·p.",
        "Behelyettesítés: x(N₂) = 0,20/0,50 = 0,40; p(N₂) = 0,40 · 100.",
        "Mértékegység-ellenőrzés: móltört · kPa = kPa.",
        "Kerekítés: 40 kPa.",
        "Értelmezés: ellenőrzésként p(O₂) = 60 kPa, és 40 + 60 = 100 kPa."
      ]
    },
    {
      id: "ah-p8", type: "text",
      q: "Egy tanuló klipszet próbál úszatni egy pohár vízen: sikerül. Miután egy csepp szappanos vizet ad a felszínhez, a klipsz elsüllyed. Magyarázd meg a jelenséget!",
      answer: "A tiszta víz felületi feszültsége nagy, mert a felszíni molekulákat a belső molekulák minden irányból vonzzák, kivéve fölfelé; a felszín úgy viselkedik, mint egy vékony hártya, ami megtartja a klipszet. A szappan felületaktív anyag: molekulái a felszínre rendeződnek és csökkentik a felületi feszültséget, így a hártya már nem elég erős, a klipsz elsüllyed.",
      keywords: ["felületi feszültség", "hidrogénkötés", "szappan", "csökkenti", "felszín"],
      explain: "A hidrogénkötések miatt a víz felületi feszültsége különösen nagy a legtöbb folyadékhoz képest."
    },
    {
      id: "ah-p9", type: "text",
      q: "Miért oldódik a NaCl vízben, de nem oldódik a jód? Kapcsold össze a kötéspolaritással és az oldáshővel!",
      answer: "A víz poláris molekula. A Na⁺ és Cl⁻ ionokat ion–dipól kölcsönhatással hidratálja: a hidratációs energia fedezi az ionrács bontásának energiáját, ezért a NaCl oldódik (kis mértékben endoterm). A jód apoláris molekulája csak gyenge diszperziós kölcsönhatást tudna kialakítani a vízzel, ez nem fedezné a molekularács bontásához kell energiát, ezért a jód gyakorlatilag nem oldódik vízben; hexánban viszont igen (hasonló a hasonlóban).",
      keywords: ["poláris", "ion–dipól", "hidratációs energia", "apoláris", "diszperziós"],
      explain: "A „hasonló a hasonlóban oldódik” elv a részecskeközi kölcsönhatások energiájából következik."
    },
    {
      id: "ah-p10", type: "text",
      q: "Hasonlítsd össze a víz–etanol elegyet a levegővel! Mit mondhatsz a térfogatról, a nyomásról és a részecskeközi kölcsönhatásokról?",
      answer: "A levegő gázelegy: a molekulák egymástól távol vannak, a kölcsönhatás elhanyagolható, ezért a térfogat közelítőleg additív, és a nyomás a parciális nyomások összege (pᵢ = xᵢ·p). A víz–etanol folyadékelegyben a molekulák közel vannak egymáshoz; a keveréskor átrendeződnek, egymás üreibe kerülnek, ezért térfogat-kontrakció történik: 50 cm³ + 50 cm³ nem 100 cm³, hanem kb. 96 cm³. A parciális nyomás fogalma folyadékokra nem alkalmazható ugyanígy. A különbség oka, hogy gázban a részecskék közti távolság, folyadékban a csomagolódás és a kölcsönhatás dominál.",
      keywords: ["gázelegy", "additív", "parciális nyomás", "folyadékelegy", "kontrakció", "csomagolódás"],
      explain: "Ez a feladat az 1., 2. és 6. leckét köti össze: az állapotjelzők, a halmazállapot és az elegy viselkedése együtt értelmezendő."
    },
    {
      id: "ah-p11", type: "text",
      q: "Egy diák 50 cm³ vizet és 50 cm³ etanolt önt össze mérőhengerbe. A leolvasott térfogat kb. 96 cm³. Magyarázd meg, és mondd meg, hogyan készítsünk pontosan 100 cm³ ilyen elegyet!",
      answer: "A 4 cm³-es térfogat-kontrakció azért történik, mert a víz és az etanol molekulái különböző méretűek és kölcsönhatásúak: a keveredéskor szorosabban csomagolódnak, mint a tiszta folyadékokban. Ezért a térfogatok nem adódnak össze. Pontosan 100 cm³ elegyet úgy készítünk, hogy a két folyadékot egy mérőedényben összeöntjük, majd a végső térfogatot vízzel vagy eleggyel 100 cm³-re egészítjük ki (vagyis a kész elegy térfogatát állítjuk be, nem a hozzáöntött mennyiségeket).",
      keywords: ["térfogat-kontrakció", "csomagolódás", "kölcsönhatás", "végső térfogat", "mérőedény"],
      explain: "Ugyanez az elv vonatkozik az oldatok készítésére: a c = n/V képletben a V a kész oldat térfogata."
    },
    {
      id: "ah-p12", type: "text",
      q: "Mutasd be Zsigmondy Richárd munkásságát három kulcsszóval, és magyarázd, miért fontos a kolloidkémia a mindennapi életben!",
      answer: "Zsigmondy Richárd magyar származású kémikus, 1925-ben Nobel-díjat kapott. Három kulcsszó: (1) a kolloidkémia megalapítása, (2) az ultramikroszkóp, amellyel a kolloidrészecskék fényszórása volt megfigyelhető, (3) a membrán- és ultraszűrés. A kolloidkémia fontos a mindennapokban: a tej, a zselatin, a szappanoldat, a festékek és a gyógyszerformulációk mind kolloid rendszerek; az adszorpció és a szűrés pedig víztisztítási és orvosi eljárások alapja.",
      keywords: ["Nobel", "1925", "ultramikroszkóp", "membránszűrés", "kolloidkémia"],
      explain: "A részecskeméret és a fajlagos felület összekapcsolja az elméletet a gyakorlati alkalmazásokkal."
    }
  ],
  pretest: [
    {
      id: "ah-pre1", type: "mcq",
      q: "Melyik homogén keverék?",
      options: ["homok vízben", "jég vízben", "sós víz", "füst"], correct: 2,
      explain: "A sós víz egy fázisú, többkomponensű rendszer: oldat."
    },
    {
      id: "ah-pre2", type: "mcq",
      q: "Mi jellemzi a gázt a szilárddal szemben?",
      options: ["saját alakja van", "nem összenyomható", "kitölti az edényt", "nincs hőmozgása"], correct: 2,
      explain: "A gáznak nincs saját alakja és térfogata; erősen összenyomható, és kitölti a rendelkezésre álló teret."
    },
    {
      id: "ah-pre3", type: "mcq",
      q: "Melyik kolloid típus a tej?",
      options: ["szuszpenzió", "emulzió", "köd", "hab"], correct: 1,
      explain: "A tej zsírcseppek folyadék közegben (vízben) diszpergált emulzió, egyben kolloid rendszer."
    },
    {
      id: "ah-pre4", type: "mcq",
      q: "Mikor exoterm az oldódás?",
      options: ["ha a rácsenergia nagyobb", "ha a hidratációs energia nagyobb", "mindig", "soha"], correct: 1,
      explain: "Ha a hidratációval felszabaduló energia meghaladja a rács bontásához kell energiát, az oldódás exoterm."
    },
    {
      id: "ah-pre5", type: "numeric",
      q: "Hány fázisa van a jég–víz rendszernek?",
      answer: 2, unit: "fázis", tolerance: 0,
      steps: ["Adatok: jég (szilárd) és víz (folyadék) egy rendszerben.", "Összefüggés: minden halmazállapot külön fázis, határfelülettel.", "Behelyettesítés: szilárd + folyadék = 2 fázis.", "Mértékegység-ellenőrzés: fázisok száma, egész szám.", "Értelmezés: egy komponens (H₂O), két fázis → heterogén rendszer."]
    }
  ],
  recall: [
    { id: "ah-r1", lessonId: "anyagi-halmazok-l1", q: "Mi a komponens és mi a fázis?", a: "Komponens a kémiai anyag, fázis a fizikailag homogén, elkülönült rész.", accept: ["komponens = anyag", "fázis = fizikai rész"] },
    { id: "ah-r2", lessonId: "anyagi-halmazok-l1", q: "Mit mond ki Avogadro törvénye?", a: "Azonos T és p mellett az azonos térfogatú gázok azonos számú részecskét tartalmaznak.", accept: ["azonos térfogat, azonos részecskeszám"] },
    { id: "ah-r3", lessonId: "anyagi-halmazok-l2", q: "Melyik fázisváltás exoterm?", a: "A fagyás, a lecsapódás és a deszublimáció.", accept: ["fagyás", "lecsapódás", "deszublimáció"] },
    { id: "ah-r4", lessonId: "anyagi-halmazok-l2", q: "Mi történik a viszkozitással melegítéssel?", a: "Csökken.", accept: ["kisebb lesz", "csökken"] },
    { id: "ah-r5", lessonId: "anyagi-halmazok-l3", q: "Mekkora a koordinációs szám a gyémántban?", a: "4 (tetraéderesen négy szén szomszédos).", accept: ["4", "négy"] },
    { id: "ah-r6", lessonId: "anyagi-halmazok-l4", q: "Mi a különbség a szol és a gél között?", a: "A szol folyékony, a gél térhálós, félszilárd kolloid.", accept: ["szol folyékony, gél szilárdabb", "gél térháló"] },
    { id: "ah-r7", lessonId: "anyagi-halmazok-l5", q: "Mi a túltelített oldat?", a: "Metastabil oldat, amely az egyensúlyi oldhatóságnál több oldott anyagot tartalmaz.", accept: ["többet tartalmaz, mint a telített", "metastabil"] },
    { id: "ah-r8", lessonId: "anyagi-halmazok-l6", q: "Mi a parciális nyomás képlete?", a: "pᵢ = xᵢ · p(összes), ahol xᵢ = nᵢ/n(összes).", accept: ["pi = xi*p", "p_i = (n_i/n)*p"] }
  ]
};
