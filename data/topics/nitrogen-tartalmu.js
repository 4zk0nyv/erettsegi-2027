/* Források: kemia_2024_e.pdf/.txt (3.5), szerves_kemia.pdf,
   28_Nitrogentartalmu vegyuletek_SE_Dunkel Petra.pdf,
   Szerves 82-86.pdf, kiserletek_emelt_erettsegi.pdf */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["nitrogen-tartalmu"] = {
  intro: "A nitrogén az egyik legizgalmasabb elem a szerves kémiában: ugyanaz az atom lehet bázis (aminok), gyenge sav (pirrol), semleges gyűrűtag (piridin), vagy épp két világ találkozása (ikerionos aminosavak). A téma kulcsa a nitrogén <b>nemkötő elektronpárja</b>: hol szabadon fogad protont, hol a gyűrű π-rendszerébe van vonva. A <a href=\"#/tananyag/szerves-alapok\">funkciós csoportok nevezéktanát</a> itt használjuk, a redukciónál és oxidációnál pedig a <a href=\"#/tananyag/kemiai-valtozasok\">redoxi alapokra</a> támaszkodunk. Az aminosavak fehérjében betöltött szerepét a <a href=\"#/tananyag/feherjek\">fehérjék</a> témakör tárgyalja részletesen – itt csak mint funkciós vegyületeket nézzük őket.",

  meta: {
    level: "emelt",
    estimatedMinutes: 70,
    objectives: [
      "Felismerni és elnevezni az aminokat rendűségük és értékűségük szerint, valamint magyarázni bázisosságukat.",
      "Leírni a nitrovegyületek redukcióját anilinné, és összehasonlítani az anilin és az alkil-aminok bázisosságát.",
      "Értelmezni az aminosavak bifunkciós jellegét és ikerionos szerkezetét, és a peptidkötést mint kondenzációt azonosítani.",
      "Megkülönböztetni a piridin, pirimidin, pirrol, imidazol és purin gyűrűjét elektronrendszerük és sav-bázis viselkedésük alapján.",
      "Felismerni a savamidokat és szerepüket (karbamid, biuret), valamint kapcsolódásukat a fehérjékhez.",
      "Összetett felismerési és szintézisfeladatokban nitrogéntartalmú funkciós csoportokat azonosítani."
    ],
    prerequisites: [
      { id: "szerves-alapok", title: "A szerves vegyületek alapjai", why: "A funkciós csoportok és a kondenzáció fogalma nélkül nem érthető az amid- és peptidkötés." },
      { id: "kemiai-valtozasok", title: "Kémiai átalakulások", why: "A nitrocsoport aminná történő redukciója redoxi folyamat; az oxidációs szám változását itt is alkalmazzuk." },
      { id: "ph", title: "Kémhatás, pH", why: "A gyenge bázisok, a pKb és a sók kémhatása magyarázza az aminok és aminosavak viselkedését." },
      { id: "molekulak", title: "Molekulák, összetett ionok", why: "A delokalizált elektronok és a téralkat ismerete kell a heterociklusok aromás rendszeréhez." }
    ],
    overview: [
      "Az aminokban a nitrogén nemkötő elektronpárja bázisosságot ad; az alkilcsoportok +I hatása növeli, az aromás gyűrű delokalizációja pedig csökkenti a bázisosságot.",
      "A nitrocsoport (–NO₂) redukciója amint ad: C₆H₅NO₂ → C₆H₅NH₂, 6 elektronos redoxi átalakulás.",
      "Az α-aminosavak bifunkciósak, ikerion formában belső sót alkotnak; a peptidkötés –CO–NH– kondenzációval jön létre.",
      "A savamidok (–CONH₂) sík, delokalizált elektronrendszerük miatt gyenge bázisok és erős hidrogénkötés-hálózatot alkotnak.",
      "A piridinben a nitrogén elektronpárja kívül esik az aromás sextetten → bázis; a pirrolban beletartozik → gyakorlatilag nem bázis.",
      "A pirimidin és a purin származékai a nukleotidok bázisai; a pirrolváz a porfirinek (hemoglobin, klorofill) alapja."
    ],
    route: [
      "1. Aminok: szerkezet, rendűség, bázisosság, előállítás",
      "2. Nitrovegyületek, redukció, anilin",
      "3. Aminosavak mint bifunkciós vegyületek (ikerion)",
      "4. Savamidok: karbamid és biuret",
      "5. Nitrogéntartalmú heterociklusok",
      "6. Gyógyszerek, drogok és összetett felismerés"
    ],
    sources: [
      { label: "Hivatalos követelmény – 3.5 Nitrogéntartalmú szerves vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "3.5.1 aminok, 3.5.2 aminosavak, 3.5.3 savamidok, 3.5.4 heterociklusok, 3.5.5 gyógyszerek és drogok." },
      { label: "Hivatalos követelmény (szöveges változat)", path: "helyi forrás (2.0: nem mellékelt)", covers: "3.5 fejezet, 2955–3138. sor: vizsgaszintenkénti követelmények." },
      { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aminok, nitrovegyületek, amidok és heterociklusok szerkezete és reakciói." },
      { label: "Dunkel Petra – Nitrogentartalmú vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Előadási anyag a 3.5 fejezethez, összehasonlító táblázatokkal." },
      { label: "Szóbeli tételek – Szerves 82–86", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nitrogéntartalmú vegyületek, aminosavak, fehérjék szóbeli tételei." },
      { label: "Kísérletek emelt érettségihez", path: "helyi forrás (2.0: nem mellékelt)", covers: "Biuret-próba, aminosav- és aminkísérletek." }
    ]
  },

  sections: [
    {
      id: "nitrogen-tartalmu-l1",
      title: "Aminok: szerkezet, rendűség, bázisosság, előállítás",
      minutes: 15,
      objectives: [
        "Felismerni az amino funkciós csoportot és meghatározni az amin rendűségét.",
        "Elnevezni az egyszerű aminokat szabályos és triviális nevükön.",
        "Indokolni az aminok bázisosságát és a forráspont-összehasonlításokat.",
        "Felírni az aminok előállításának és sóképzésének egyenleteit."
      ],
      prerequisites: ["szerves-alapok: funkciós csoportok", "ph: gyenge bázisok és sók"],
      html: `
        <p>Az <b>aminok</b> olyan vegyületek, amelyekben egy vagy több <b>aminocsoport</b> (–NH₂, –NHR, –NR₂) kapcsolódik széncsoporthoz. Az egyértékű, telített, nyílt láncú alkil-aminok homológ sorának általános képlete:</p>
        <div class="formula-block">C<sub>n</sub>H<sub>2n+1</sub>NH<sub>2</sub> &nbsp;&nbsp; vagy &nbsp;&nbsp; R–NH<sub>2</sub></div>
        <p>A nitrogén sp³ hibridizációjú, a molekula <b>piramis alakú</b>, és van egy <b>nemkötő elektronpárja</b>. Ez a pár teszi az aminokat <b>Brønsted-bázissá</b> és növeli a molekula polaritását.</p>
        <h4>Rendűség, értékűség, nevezéktan</h4>
        <div class="step-list">
          <div>1. <b>Rendűség:</b>a nitrogénhez kapcsolódó széncsoportok száma: primer RNH₂, szekunder R₂NH, tercier R₃N. A negyedik széncsoport felvétele kvaterner ammóniumsót ad (R₄N⁺X⁻).</div>
          <div>2. <b>Értékűség:</b> hány aminocsoport van a molekulában (pl. etán-1,2-diamin = kétértékű).</div>
          <div>3. <b>Nevezés:</b> szabályosan „alkil-amin” (metil-amin, etil-amin, dimetil-amin, trimetil-amin) vagy szabályos rendszerben metanamin, etanamin. A <b>fenil-amin triviális neve anilin</b>.</div>
        </div>
        <table class="mini-table">
          <tr><th>Vegyület</th><th>Képlet</th><th>Rendűség</th><th>Forráspont (°C)</th></tr>
          <tr><td>etil-amin</td><td>C₂H₅NH₂</td><td>primer</td><td>17</td></tr>
          <tr><td>dimetil-amin</td><td>(CH₃)₂NH</td><td>szekunder</td><td>7</td></tr>
          <tr><td>trimetil-amin</td><td>(CH₃)₃N</td><td>tercier</td><td>3</td></tr>
          <tr><td>anilin</td><td>C₆H₅NH₂</td><td>primer (aril)</td><td>184</td></tr>
        </table>
        <p>Az azonos moláris tömegű izomerek között a <b>primer &gt; szekunder &gt; tercier</b> a forráspont sorrendje, mert a primer N–H₂ két, a szekunder egy hidrogénkötést tud adni, a tercier egyet sem (csak fogadni tud). Mindegyik magasabb, mint a megfelelő alkáné, mert a C–N és N–H kötések polárisak. A kis molekulájú aminok vízben jól oldódnak (hidrogénkötés a vízzel), de az <b>anilin vízoldhatósága kicsi</b>, mert a fenilgyűrű hidrofób.</p>
        <h4>Bázisosság és sóképzés</h4>
        <div class="formula-block">CH<sub>3</sub>NH<sub>2</sub> + H<sub>2</sub>O <span>⇌</span> CH<sub>3</sub>NH<sub>3</sub>⁺ + OH⁻<br>CH<sub>3</sub>NH<sub>2</sub> + HCl → CH<sub>3</sub>NH<sub>3</sub>Cl<br>metil-amin + hidrogén-klorid → metil-ammónium-klorid</div>
        <p>Az alkilcsoportok pozitív induktív (+I) hatása növeli a nitrogén elektronjait, ezért a metil-amin <b>erősebb bázis, mint az ammónia</b>. Vizes oldatban a szekunder aminok gyakran a legerősebbek (szolvatáció és induktív hatás együttese). <span class="badge badge-brand">EMELT</span> Az <b>anilin sokkal gyengébb bázis</b>: a nitrogén nemkötő elektronpárja a benzolgyűrű π-rendszerébe delokalizálódik, ezért kevésbé áll rendelkezésre protonfelvételre.</p>
        <h4>Előállítás és amidképzés</h4>
        <div class="step-list">
          <div>1. Halogénalkán + ammónia (szubsztitúció): C₂H₅Br + 2 NH₃ → C₂H₅NH₂ + NH₄Br. Hátránya, hogy a termék tovább alkilálódhat, ezért felesleges ammónia kell.</div>
          <div>2. Nitril redukciója: CH₃CN + 4[H] → CH₃CH₂NH₂ (pl. LiAlH₄ vagy H₂/Ni).</div>
          <div>3. Nitrovegyület redukciója (lásd 2. lecke) és savamid redukciója.</div>
          <div>4. <b>Amidképzés:</b> RNH₂ + R′COOH → R′CONHR + H₂O – közvetlenül először ammóniumsó keletkezik, majd hevítéssel/aktiválással amid.</div>
        </div>
        <div class="callout"><b>Gyakori hiba:</b> a tercier amint nem bázisnak tartani, mert „nincs N–H kötése”. A bázisosságot a <b>nemkötő elektronpár</b> adja, amely a tercier aminon is megvan; csak hidrogénkötést nem tud adni. A másik hiba: az anilint erősebb bázisnak hinni a metil-aminnál a nagyobb moláris tömeg miatt – a delokalizáció épp az ellenkezőjét okozza.</div>
      `,
      commonMistakes: [
        { mistake: "A rendűséget a molekula szénatomjainak számából következtetik.", why: "A rendűséget a nitrogénhez kapcsolódó széncsoportok száma adja meg, nem a lánc hossza." },
        { mistake: "A tercier amint nem tekintik bázisnak.", why: "A nemkötő elektronpár jelen van, tehát protonfelvételre képes; csak hidrogénkötés-adó képessége hiányzik." },
        { mistake: "Az anilint erősebb bázisnak tartják, mint az alkil-aminokat.", why: "A nitrogén elektronpárja a aromás gyűrűbe delokalizálódik, ezért az anilin sokkal gyengébb bázis." }
      ],
      summary: [
        "Aminocsoport: –NH₂/–NHR/–NR₂; rendűség = a N-hez kötött széncsoportok száma.",
        "A nemkötő elektronpár bázisosságot ad; alkilcsoportok növelik, aromás delokalizáció csökkenti.",
        "Forráspont: primer > szekunder > tercier izomerek között; mind magasabb, mint az alkánoké.",
        "Előállítás: halogénalkán + NH₃, nitrilredukció, nitroredukció; HCl-val ammóniumsó keletkezik."
      ],
      selfCheck: [
        "Melyik rendűségű a (CH₃)₂NH és a (CH₃)₃N?",
        "Miért oldódik rosszul az anilin vízben?",
        "Mivé alakul a metil-amin HCl hatására?",
        "Miért erősebb bázis a metil-amin az ammóniánál?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.5.1 Aminok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Funkciós csoport, rendűség, nevezéktan, tulajdonságok, sav-bázis sajtságok." },
        { label: "Dunkel Petra – Nitrogentartalmú vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aminok osztályozása, bázisossági összehasonlítás." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aminok szerkezete, előállítása, sóképzése." }
      ]
    },

    {
      id: "nitrogen-tartalmu-l2",
      title: "Nitrovegyületek, redukció és anilin",
      minutes: 13,
      objectives: [
        "Felismerni a nitrocsoportot és leírni a nitrobenzol tulajdonságait.",
        "Felírni a nitrobenzol anilinné történő redukciójának egyenletét.",
        "Értelmezni a redukciót oxidációs számok változásával.",
        "Összehasonlítani az anilin és az alkil-aminok bázisosságát és oldhatóságát."
      ],
      prerequisites: ["nitrogen-tartalmu-l1", "kemiai-valtozasok: oxidációs szám, redoxi egyenlet"],
      html: `
        <p>A <b>nitrovegyületek</b> funkciós csoportja a <b>nitrocsoport</b>, –NO₂. A nitrobenzol (C₆H₅NO₂) halványsárga, keserűmandula-illatú, mérgező folyadék. Előállítása a benzol <b>nitrálása</b>:</p>
        <div class="formula-block">C<sub>6</sub>H<sub>6</sub> + HNO<sub>3</sub> → C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub> + H<sub>2</sub>O<br>(tömény HNO₃ + tömény H₂SO₄, 50–60 °C)</div>
        <p><span class="badge badge-brand">EMELT</span> Emelt szinten túl: a kénsav vizet köt meg és megnöveli az elektrofil NO₂⁺ (nitronium-ion) koncentrációját; a reakció <b>elektrofil aromás szubsztitúció</b>. Ugyanezek a vegyületek robbanóanyagok is lehetnek: a TNT (trinitrotoluol) és a glicerin-trinitrát (nitroglicerin, lásd <a href="#/tananyag/oxigen-tartalmu">oxigéntartalmú vegyületek</a>).</p>
        <h4>Redukció anilinné – kidolgozott példa</h4>
        <div class="step-list">
          <div>1. Adatok: nitrobenzol, ón/sósav, majd lúgosítás; a termék az anilin (fenil-amin).</div>
          <div>2. Összefüggés: C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2 H₂O.</div>
          <div>3. Rendezés: a nitrocsoport Nje <b>+3</b>, az aminocsoport Nje <b>−3</b> oxidációs számú.</div>
          <div>4. Behelyettesítés: a változás 6 egység, tehát 6 elektron (6[H]) felvételére van szükség; a hidrogén egyszeres oxidációja 6 H-ból 6 H⁺-t ad.</div>
          <div>5. Mértékegység-ellenőrzés: bal oldal C₆H₅NO₂ + 6 H = C₆H₁₁NO₂; jobb oldal C₆H₇N + 2 H₂O = C₆H₁₁NO₂. A darabszám rendben van.</div>
          <div>6. Kerekítés: nem kell; a reakcióegyenlet egészekkel rendezett.</div>
          <div>7. Értelmezés: ez egy <b>redoxi reakció</b>: a nitrovegyület redukálódik (oxidálószerként viselkedik), a hidrogén/ón oxidálódik (redukálószer). <span class="badge badge-brand">EMELT</span> Ugyanez az átalakulás iparban H₂/Ni katalizátorral is lejátszódik.</div>
        </div>
        <div class="formula-block">C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub> + 6[H] → C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + 2 H<sub>2</sub>O<br>(Sn/HCl, majd NaOH; vagy Fe/HCl; vagy H₂/Ni)</div>
        <h4>Az anilin sajátosságai</h4>
        <p>Az anilin színtelen, eleinte olajos folyadék, levegőn barnul (oxidáció), <b>mérgező</b>, bőrön keresztül is felszívódik. Vízben rosszul oldódik, de savakban jól, mert sót képez:</p>
        <div class="formula-block">C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + HCl → C<sub>6</sub>H<sub>5</sub>NH<sub>3</sub>Cl<br>anilin + hidrogén-klorid → anilinium-klorid</div>
        <p>A bázisosság összehasonlítása: <b>metil-amin ≫ ammónia &gt; anilin</b>. Magyarázata, hogy az anilinben a nitrogén elektronpárja a benzol π-elektronrendszerébe delokalizálódik, ezért protonszaporításra kevésbé hajlandó. Brómos vízzel az anilin <b>fehér csapadékot</b> ad (2,4,6-tribromanilin), mert az –NH₂ csoport erősen aktiválja az aromás gyűrűt – ez a szubsztitúció sokkal könnyebb, mint benzolnál.</p>
        <p><span class="badge badge-brand">EMELT</span> <b>Emelt szinten túl:</b> az anilin salétromsavval 0–5 °C-on <b>diazóniumsót</b> képez (C₆H₅N₂⁺Cl⁻), amely azol festékek (azo színezékek) kiindulóanyaga; melegítéssel N₂ fejlődése mellett fenollá hidrolizál. A diazotálás pontos körülményeit a projektben rendelkezésre álló forrás nem egyértelműsíti; a hivatalos követelmény 3.5.1 szerint az anilin triviális neve és savval való reakciója kötelező.</p>
        <div class="callout"><b>Gyakori hiba:</b> a nitrocsoportot és az aminocsoportot összekeverni. A nitro –NO₂ <b>oxidált állapot</b>, nem bázis; az amino –NH₂ <b>redukált állapot</b>, bázis. A redukció éppen a kettő közötti átmenet.</div>
      `,
      commonMistakes: [
        { mistake: "A nitrocsoportot bázisosnak tartják.", why: "A nitro –NO₂ erősen elektronvonó, nem rendelkezik protonfelvehető nemkötő párral; az amin –NH₂ rendelkezik." },
        { mistake: "A nitrobenzol → anilin redukciót 4[H]-vel írják fel.", why: "A nitro-N (+3) és az amino-N (−3) között 6 egység az oxidációs szám változás, ezért 6[H] szükséges." },
        { mistake: "Az anilint jól oldódónak tartják vízben.", why: "A fenilgyűrű hidrofób; az anilin csak korlátozottan oldódik, de savakban sót képezve oldódik." }
      ],
      summary: [
        "Nitrobenzol: C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (H₂SO₄, 50–60 °C).",
        "Redukció: C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2 H₂O; N: +3 → −3.",
        "Anilin: gyenge bázis, mert a N elektronpárja delokalizálódik; HCl-val anilinium-kloridot ad.",
        "Brómos vízzel fehér 2,4,6-tribromanilin csapadék; ez a gyűrű aktiválását mutatja."
      ],
      selfCheck: [
        "Mennyi [H] kell a nitrobenzol anilinné való redukciójához?",
        "Miért gyengébb bázis az anilin a metil-aminnál?",
        "Mi keletkezik anilin és HCl reakciójakor?",
        "Mi a megfigyelés, ha anilinhoz brómos vizet adunk?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.5.1 (anilin) és 3.4.5.2 (nitroglicerin)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Anilin triviális név, nitrovegyületek gyakorlati jelentősége." },
        { label: "Szerves 82–86", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nitrovegyületek redukciója, anilin reakciói." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Nitrálás, redukciós módszerek, diazotálás." }
      ]
    },

    {
      id: "nitrogen-tartalmu-l3",
      title: "Aminosavak mint funkciós vegyületek – bifunkcionalitás, ikerion",
      minutes: 13,
      objectives: [
        "Felírni az α-aminosavak általános szerkezetét.",
        "Magyarázni az aminosavak ikerionos (belső só) szerkezetét.",
        "Felírni a glicin reakcióját HCl-lal és NaOH-tal.",
        "A peptidkötést kondenzációként azonosítani, és a további tanulást a fehérjék témához irányítani."
      ],
      prerequisites: ["nitrogen-tartalmu-l1 (aminok)", "oxigen-tartalmu-l4 (karbonsavak)", "szerves-alapok: kondenzáció"],
      html: `
        <p>Az <b>aminosavak</b> olyan vegyületek, amelyekben <b>aminocsoport és karboxilcsoport</b> is van. A fehérjéket felépítő természetes aminosavak többségében a két csoport az <b>α-szénatomon</b> helyezkedik el:</p>
        <div class="formula-block">H<sub>2</sub>N–CH(R)–COOH &nbsp;&nbsp; (α-aminosav)<br>glicin: H<sub>2</sub>N–CH<sub>2</sub>–COOH (R = H)</div>
        <p>A két funkciós csoport miatt az aminosavak <b>bifunkciósak</b>, és <b>amfoter</b> (savval és lúggal egyaránt reagálnak). Szilárd halmazállapotban és vizes oldatban nem a „H₂N–CHR–COOH” alak, hanem az <b>ikerion</b> (zwitterion) van jelen: a karboxilcsoport leadja, az aminocsoport felveszi a protont.</p>
        <div class="formula-block">H<sub>2</sub>N–CH<sub>2</sub>–COOH <span>⇌</span> ⁺H<sub>3</sub>N–CH<sub>2</sub>–COO⁻<br>ikerion = belső só</div>
        <p>Ez magyarázza, hogy a glicin <b>magas olvadáspontú</b> (kb. 233 °C, bomlással), kristályos, vízben jól oldódó, de szerves oldószerekben rosszul oldódó anyag: ionos jellegű, erős ion–dipól kölcsönhatásokkal. Az ikerion negatív és pozitív töltései kioltják egymást, ezért elektromos térben az izoelektromos ponton (pI) nem vándorol.</p>
        <div class="step-list">
          <div>1. <b>Sav hozzáadása:</b> ⁺H₃N–CH₂–COO⁻ + H⁺ → ⁺H₃N–CH₂–COOH (a karboxilát protonálódik; kation keletkezik).</div>
          <div>2. <b>Lúg hozzáadása:</b> ⁺H₃N–CH₂–COO⁻ + OH⁻ → H₂N–CH₂–COO⁻ + H₂O (az ammóniumcsoport deprotonálódik; anion keletkezik).</div>
          <div>3. A két egyenlet együtt bizonyítja az <b>amfoter</b> viselkedést.</div>
        </div>
        <h4>Oldalláncok és kiralitás</h4>
        <p>Az R csoport szerint megkülönböztetünk apoláris (glicin, alanin, valin, leucin), poláris (szerin, treonin, cisztein), savas (aszparaginsav, glutaminsav), bázisos (lizin, arginin, hisztidin) és aromás (fenil-alanin, tirozin, triptofán) aminosavakat. <span class="badge badge-brand">EMELT</span> <b>Kiralitás:</b> a glicin kivételével minden α-aminosav α-szénatomja királis (négy különböző csoport kapcsolódik hozzá), a természetes fehérjékben <b>L-konfigurációban</b> fordulnak elő.</p>
        <h4>Peptidkötés – rövid utalás</h4>
        <p>Két aminosav <b>kondenzációval</b> kapcsolódik: az egyik COOH-csoportja és a másik NH₂-csoportja vizet veszít, és <b>–CO–NH– peptidkötés</b> jön létre. Ez egy savamidkötés, tehát a 4. leckében tanult amidkémia része.</p>
        <div class="formula-block">H₂N–CHR–COOH + H₂N–CHR′–COOH → H₂N–CHR–CO–NH–CHR′–COOH + H₂O</div>
        <div class="callout"><b>Fontos határ:</b> az aminosavak <b>felépítése, esszenciális voltuk, a peptidlánc szerkezete, a fehérjék szintjei, a denaturáció és a biuret/xantoprotein/ninhidrin-próbák</b> részletes tárgyalása a <a href="#/tananyag/feherjek">fehérjék</a> témakörben található. Itt az aminosavat csak mint <b>két funkciós csoportot tartalmazó szerves vegyületet</b> vizsgáltuk. A biuret-próba kísérletét azonban az experiments részben itt is megtalálod, mert a peptidkötés kimutatásának alapja.</div>
      `,
      commonMistakes: [
        { mistake: "Az aminosavat „sem savnak, sem bázisnak” tartják, mert a két csoport kioltja egymást.", why: "A két csoport nem tűnik el: ikerionként van jelen, és savval vagy lúggal valóban reagál (amfoter)." },
        { mistake: "A glicint folyékony, illékony anyagnak képzelik.", why: "Az ikerion erős ionos kölcsönhatásai miatt magas olvadáspontú, bomlással olvadó szilárd anyag." },
        { mistake: "A peptidkötést addíciónak mondják.", why: "Vízt veszítünk, tehát kondenzáció; a keletkező –CO–NH– amidkötés." }
      ],
      summary: [
        "α-aminosav: H₂N–CH(R)–COOH; két funkciós csoporttal, amfoter viselkedéssel.",
        "Ikerion: ⁺H₃N–CH(R)–COO⁻; belső só, magas olvadáspont, jó vízoldhatóság.",
        "HCl-lal kation, NaOH-tal anion keletkezik.",
        "A peptidkötés –CO–NH– kondenzáció; részletes fehérjekémia: #/tananyag/feherjek."
      ],
      selfCheck: [
        "Mi az ikerionos szerkezet és miért magas az olvadáspontja a glicinnek?",
        "Mivé alakul a glicin sósav hatására?",
        "Mivé alakul a glicin NaOH hatására?",
        "Melyik aminosav nem királis és miért?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.5.2 Aminosavak", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aminosav fogalma, glicin, α-aminosav szerkezete, amfoter jelleg, ikerion." },
        { label: "Szerves 82–86", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aminosavak és peptidkötés szóbeli tételei." },
        { label: "Szerves kémia tankönyv – aminosavak", path: "helyi forrás (2.0: nem mellékelt)", covers: "Az aminosavak és peptidek szerkezete; részletesebb fehérjekémia: #/tananyag/feherjek." }
      ]
    },

    {
      id: "nitrogen-tartalmu-l4",
      title: "Savamidok: formamid, acetamid, karbamid és biuret",
      minutes: 12,
      objectives: [
        "Felismerni az –CONH₂ amidcsoportot és elnevezni az egyszerű amidokat.",
        "Magyarázni az amidok síkalkatát és delokalizált π-elektronrendszerét.",
        "Leírni a karbamid keletkezését (Wöhler) és a biuret képződését.",
        "Felírni a savamidok savas és lúgos hidrolízisét."
      ],
      prerequisites: ["oxigen-tartalmu-l4 (karbonsavak)", "nitrogen-tartalmu-l1 (aminok)", "molekulak: delokalizált elektronok"],
      html: `
        <p>A <b>savamidok</b> funkciós csoportja az <b>–CONH₂</b> (általánosan R–CO–NR′R″). Nevezéktanuk a karbonsav nevéből származik: a hangyasavból <b>formamid</b> (HCONH₂), az ecetsavból <b>acetamid</b> (CH₃CONH₂), a szénsavból <b>karbamid</b> (CO(NH₂)₂, szokásos nevén urea).</p>
        <div class="formula-block">H–CO–NH<sub>2</sub> &nbsp; formamid &nbsp;&nbsp;|&nbsp;&nbsp; CH<sub>3</sub>–CO–NH<sub>2</sub> &nbsp; acetamid<br>O=C(NH<sub>2</sub>)<sub>2</sub> &nbsp; karbamid (urea)</div>
        <h4>Szerkezet és tulajdonságok</h4>
        <p>A nitrogén nemkötő elektronpárja a karbonilcsoport π-rendszerébe delokalizálódik, ezért a C–N kötés <b>részben kettős kötés jellegű</b>, a váz <b>síkalkatú</b>. Ennek következménye:</p>
        <div class="step-list">
          <div>1. A delokalizáció miatt az amid <b>sokkal gyengébb bázis</b>, mint az amin.</div>
          <div>2. A karbonil oxigénje kiváló hidrogénkötés-akceptor, az N–H hidrogénje pedig adó – <span class="badge badge-brand">EMELT</span> emelt szinten ezt a karbonsavakénál erősebb, kiterjedtebb hidrogénkötés-hálózatként kell indokolni.</div>
          <div>3. Ezért az amidok <b>magas olvadáspontú</b> szilárd anyagok (a karbamid kb. 133 °C-on bomlik), és kis molekulájuk vízben jól oldódik.</div>
        </div>
        <h4>Történeti és biológiai jelentőség</h4>
        <p>1828-ban <b>Friedrich Wöhler</b> ammónium-cianát hevítésével karbamidot állított elő: ez döntötte meg azt az elképzelést, hogy a szerves vegyületek csak élő szervezetben keletkezhetnek. A karbamid a fehérje-anyagcsere végterméke a vizeletben, iparában <b>nitrogénműtrágya</b>.</p>
        <div class="formula-block">NH<sub>4</sub>OCN → CO(NH<sub>2</sub>)<sub>2</sub> &nbsp; (Wöhler, 1828)<br>2 CO(NH<sub>2</sub>)<sub>2</sub> → H<sub>2</sub>N–CO–NH–CO–NH<sub>2</sub> + NH<sub>3</sub>↑<br>karbamid → biuret (két peptidkötéses vegyület)</div>
        <p>A <b>biuret</b> két peptidkötést tartalmaz, ezért lúgos réz(II)-oldattal <b>ibolyaszínű komplexet</b> ad – ez a <a href="#/tananyag/feherjek">fehérjék biuret-próbájának</a> alapja. A teszthez legalább két –CO–NH– kötés kell; a szabad aminosavak ezért negatívak.</p>
        <h4>Hidrolízis</h4>
        <div class="formula-block">RCONH<sub>2</sub> + H<sub>2</sub>O + HCl → RCOOH + NH<sub>4</sub>Cl<br>RCONH<sub>2</sub> + NaOH + H<sub>2</sub>O → RCOONa + NH<sub>3</sub>↑</div>
        <p>Az amid hidrolízise savval vagy lúggal, melegítéssel megy végbe; ez a peptidkötés fehérjékben történő hasításának modellje.</p>
        <div class="callout"><b>Gyakori hiba:</b> az amidot az aminhoz hasonlóan erős bázisnak mondani. Az –NH₂ itt egy karbonilcsoporthoz kapcsolódik, amely elvonja az elektronpárt; az amidok <b>gyakorlatilag semleges</b> vegyületek.</div>
      `,
      commonMistakes: [
        { mistake: "A karbamidot aminnak tartják a két NH₂ csoport miatt.", why: "A két nitrogén karbonilhoz kapcsolódik, amidcsoportot alkot; a delokalizáció miatt nem bázisos." },
        { mistake: "A biuret-próbát szabad aminosavakkal is pozitívnak gondolják.", why: "A komplex kialakulásához legalább két peptidkötés kell; a szabad aminosavakban nincs –CO–NH– kötés." },
        { mistake: "Az amid hidrolízisét amin + víz reakciónak írják.", why: "Savas hidrolízisben karbonsav + ammóniumsó, lúgosban karbonsavas só + ammónia keletkezik." }
      ],
      summary: [
        "Savamid: R–CO–NH₂; formamid, acetamid, karbamid (urea).",
        "Sík C–N váz, delokalizált π-elektronok → gyenge bázis, magas olvadáspont, erős H-kötések.",
        "Wöhler: NH₄OCN → CO(NH₂)₂; a karbamid műtrágya és anyagcsere-végtermék.",
        "Két karbamidból biuret → ibolyaszínű rézkomplex a biuret-próbában."
      ],
      selfCheck: [
        "Mi a különbség az acetamid és a metil-amin bázisossága között?",
        "Miért magas a karbamid olvadáspontja?",
        "Mi történik a karbamid hevítésekor?",
        "Melyik ad biuret-próbát: a glicin vagy a glicil-glicin?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.5.3 Savamidok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Funkciós csoport, nevezéktan, delokalizált π-rendszer, hidrogénkötés, hidrolízis." },
        { label: "Szerves 82–86", path: "helyi forrás (2.0: nem mellékelt)", covers: "Karbamid, biuret, Wöhler-kísérlet." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Savamidok szerkezete és reakciói." }
      ]
    },

    {
      id: "nitrogen-tartalmu-l5",
      title: "Nitrogéntartalmú heterociklusok: piridin, pirimidin, pirrol, imidazol, purin",
      minutes: 15,
      objectives: [
        "Megkülönböztetni a hat- és öttagú nitrogénheterociklusokat konstitúciójuk alapján.",
        "Magyarázni, hogyan járul hozzá a nitrogén elektronpárja az aromás elektronrendszerhez.",
        "Összehasonlítani a piridin és a pirrol bázisosságát, oldhatóságát és szubsztitúciós hajlamát.",
        "Azonosítani a heterociklusok biológiai szerepét (vitaminok, nukleotidok, porfirinek, enzimek)."
      ],
      prerequisites: ["molekulak: delokalizált elektronok, aromás rendszer", "nitrogen-tartalmu-l1: bázisosság", "kemiai-kotesek: hidrogénkötés"],
      html: `
        <p>A heterociklusos vegyületek gyűrűjében a szénatomok mellett más atom (heteroatom) is található. A nitrogéntartalmú aromás gyűrűkben a döntő kérdés: <b>a nitrogén nemkötő elektronpárja belép-e a 6 π-elektronos aromás rendszerbe</b>?</p>
        <table class="mini-table">
          <tr><th>Gyűrű</th><th>Képlet</th><th>A N elektronpárja</th><th>Sav-bázis viselkedés</th><th>Jelentőség</th></tr>
          <tr><td>piridin</td><td>C₅H₅N</td><td>kívül marad (sp²)</td><td>bázis</td><td>vitaminok, NAD⁺, gyógyszerek</td></tr>
          <tr><td>pirimidin</td><td>C₄H₄N₂</td><td>kívül marad</td><td>gyenge bázis</td><td>citozin, timin, uracil – nukleotidok</td></tr>
          <tr><td>pirrol</td><td>C₄H₅N</td><td>belekerül (2 e⁻)</td><td>gyakorlatilag nem bázis, gyenge sav</td><td>porfirin, klorofill, hemoglobin</td></tr>
          <tr><td>imidazol</td><td>C₃H₄N₂</td><td>egyik kívül, másik belül</td><td>amfoter</td><td>hisztidin oldallánca, protonátvitel</td></tr>
          <tr><td>purin</td><td>C₅H₄N₄</td><td>kondenzált rendszer</td><td>gyenge bázis</td><td>adenin, guanin, koffein, urik sav</td></tr>
        </table>
        <h4>Piridin – bázisos aromás gyűrű</h4>
        <p>A piridin hatszögű gyűrűje a benzolhoz hasonló, de egy CH-csoportot N atom helyettesít. Az 5 szén és 1 nitrogén egy-egy p-elektronja adja a <b>6 π-elektronos aromás sextettet</b>; a nitrogén nemkötő elektronpárja a gyűrű síkjában, sp² orbitalban van, ezért <b>nem része az aromás rendszernek</b>, és fel tud venni protont:</p>
        <div class="formula-block">C<sub>5</sub>H<sub>5</sub>N + H<sub>2</sub>O <span>⇌</span> C<sub>5</sub>H<sub>5</sub>NH⁺ + OH⁻<br>C<sub>5</sub>H<sub>5</sub>N + HCl → C<sub>5</sub>H<sub>5</sub>NH<sup>+</sup>Cl<sup>−</sup> (piridinium-klorid)</div>
        <p>A piridin poláris, szobahőmérsékleten folyékony, vízzel korlátlanul elegyedő, kellemetlen szagú vegyület. Bázisossága kisebb a metil-aminénál (az sp² nitrogen elektronegativitása nagyobb), de nagyobb az anilinénál. <span class="badge badge-brand">EMELT</span> Elektronhiányos gyűrűje miatt <b>elektrofil szubsztitúciója nehezebb, mint a benzolé</b> és a 3-as helyzetben megy végbe; brómos vízzel szemben ellenállóbb. Származékai: nikotinsav (B₃-vitamin), piridoxál (B₆), izoniazid (tuberkulózis elleni gyógyszer), NAD⁺/NADP⁺ koenzimek.</p>
        <h4>Pirimidin – a nukleotidok bázisa</h4>
        <p>A pirimidin (1,3-diazin) két nitrogénje két különböző pozícióban van. Aromás, poláris, vízben oldódó, de <b>nagyon gyenge bázis</b>. Származékai: <b>citozin, timin (DNS) és uracil (RNS)</b>, amelyek a <a href="#/tananyag/nukleinsavak">nukleotidok</a> bázisai; a timin és citozin képes komplementer bázispárosodásra.</p>
        <h4>Pirrol – a π-rendszerbe lépő nitrogén</h4>
        <p>A pirrol öttagú gyűrű: négy szénatom 4 π-elektronja + az NH nitrogén elektronpárja = <b>6 aromás π-elektron</b>. Mivel a pár a rendszer része, a pirrol <b>gyakorlatilag nem bázis</b>, sőt az N–H miatt <b>gyenge sav</b>. Vízben csak kevéssé oldódik, de forráspontja (kb. 130 °C) <b>magasabb a piridinénél</b> (115 °C), mert az N–H csoport hidrogénkötéseket ad. <span class="badge badge-brand">EMELT</span> Az elektronban gazdag gyűrű <b>sokkal könnyebben szubsztituálódik, mint a benzol</b>: brómmal már enyhe körülmények között, a 2-es helyzetben reagál; a reakció körülményeit a hivatalos követelmény 3.5.4.3 emeli ki. A pirrolváz négy egysége alkotja a <b>porfirinvázat</b>: a hemoglobinban Fe²⁺, a klorofillben Mg²⁺ iont köt központban.</p>
        <h4>Imidazol és purin</h4>
        <p>Az <b>imidazol</b> két nitrogénjéből az egyik „piridin-szerű” (bázisos), a másik „pirrol-szerű” (sav) – ezért <b>amfoter</b>. Magasabb az olvadáspontja, mint a pirrolnak, mert erősebb hidrogénkötés-hálózatot alkot. A hisztidin aminosav oldalláncaként az enzimek aktív központjában <b>protonátvivő</b> szerepet játszik (lásd <a href="#/tananyag/feherjek">fehérjék</a>). A <b>purin</b> egy pirimidin- és egy imidazolgyűrű kondenzációja; adenine és guanin formájában a DNS/RNS bázisa, és számos hatóanyag (koffein, teobromin, urik sav) alapváza.</p>
        <div class="callout"><b>Gyakori hiba:</b> a pirrolt és a piridint azonos bázisosságúnak tartani, mert mindkettőben van N. A piridinben a nemkötő pár <b>szabad</b>, a pirrolban <b>az aromás sextett része</b> – ezért az egyik bázis, a másik gyakorlatilag nem. Ugyanez a különbség magyarázza a brómos vizes reakció eltérő könnyedségét is.</div>
      `,
      commonMistakes: [
        { mistake: "A pirrolt bázisosnak mondják, mert van benne NH₂-szerű nitrogén.", why: "A pirrol N-elektronpárja az aromás sextetthez tartozik, így nem áll rendelkezésre protonfelvételre." },
        { mistake: "A piridint a benzolnál reaktívabbnak tartják elektrofil szubsztitúcióra.", why: "A gyűrű elektronhiányos, ezért az elektrofil támadás nehezebb; a szubsztitúció a 3-as helyzetben megy végbe." },
        { mistake: "A pirrol forráspontját alacsonyabbnak gondolják a piridinénél.", why: "Az N–H hidrogénkötések miatt a pirrol forráspontja magasabb, bár vízoldhatósága kisebb." }
      ],
      summary: [
        "Piridin: 6 π-elektron, N-pár kívül → bázis, vízoldható, nehezebben szubsztituálódik, mint a benzol.",
        "Pirimidin: gyenge bázis; citozin, timin, uracil = nukleotidalkotók.",
        "Pirrol: N-pár a sextettben → nem bázis, gyenge sav; könnyen brómozható; porfirinváz.",
        "Imidazol amfoter, protonátvivő; purin = adenin és guanin alapja."
      ],
      selfCheck: [
        "Miért bázis a piridin, de nem az a pirrol?",
        "Melyik bázisok tartoznak a pirimidin származékai közé?",
        "Miért magasabb a pirrol forráspontja a piridinénél?",
        "Hol találkozunk imidazollal a biológiában?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.5.4 Nitrogéntartalmú heterociklusok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Piridin, pirimidin, pirrol, imidazol, purin; aromás elektronrendszer, sav-bázis sajtságok, jelentőség." },
        { label: "Dunkel Petra – Nitrogentartalmú vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Heterociklusok összehasonlító táblázata, szubsztitúciós hajlam." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aromás heterociklusok elektronrendszere és biológiai szerepe." }
      ]
    },

    {
      id: "nitrogen-tartalmu-l6",
      title: "Gyógyszerek, drogok, hatóanyagok és összetett felismerés",
      minutes: 12,
      objectives: [
        "Azonosítani a nitrogéntartalmú hatóanyagok fő csoportjait.",
        "Értelmezni a gyógyszer és a drog közötti különbséget a hatás és az adagolás szempontjából.",
        "Összeállítani egy több lépéses felismerési eljárást aminok, aminosavak és heterociklusok megkülönböztetésére.",
        "Összekapcsolni a nitrovegyület-redukciót, az amidképzést és a biuret-próbát egy szintézisfeladatban."
      ],
      prerequisites: ["nitrogen-tartalmu-l1…l5", "oxigen-tartalmu: karboxil- és amidcsoport"],
      html: `
        <p>A hivatalos követelmény 3.5.5 szerint a gyógyszerek és drogok élettani, pszichikai hatását a mindennapi információk értelmezésében kell alkalmazni. A nitrogéntartalmú vegyületek közül ide tartoznak az <b>alkaloidok</b> (pl. koffein, nikotin, kinin, morfin), számos <b>antibiotikum</b>, helyi érzéstelenítők (lidokain) és pszichoaktív anyagok.</p>
        <div class="step-list">
          <div>1. <b>Gyógyszer:</b> meghatározott hatóanyag-tartalmú, adagolásra és indikációra engedélyezett készítmény; a cél a terápiás hatás.</div>
          <div>2. <b>Drog:</b> elsősorban pszichikai hatása miatt használt anyag; a dózis és a rendszeres használat <b>függőséget</b>, toleranciát és elvonási tüneteket okozhat.</div>
          <div>3. Ugyanaz a molekula kis adagban gyógyszer, nagyobb adagban mérgező lehet – ezért a dózis és a cél egyaránt számít.</div>
        </div>
        <p>Példák: a koffein (purinszármazék, élénkítő), a nikotin (piridin-származék, erősen addiktív), az izoniazid (piridin-származék, tuberkulózis ellen), a morfin (alkaloid, opioid fájdalomcsillapító). A szenvedélybetegségek értelmezésénél a hatás receptorszintű, nem „akarat kérdése” – ezt a követelmény kifejezetten megemlíti.</p>
        <h4>Összetett felismerési folyamat</h4>
        <div class="step-list">
          <div>1. <b>Oldhatóság és szag:</b> kis alkil-aminok vízoldhatók, ammóniás szagúak; az anilin olajos, rosszul oldódik; a glicin kristályos, vízoldható.</div>
          <div>2. <b>pH-papír:</b> lúgos kémhatás → amin vagy piridin; semleges, de-ionos → aminosav (ikerion); semleges → amid, pirrol.</div>
          <div>3. <b>HCl-oldat:</b> minden bázisos amin és a piridin sót képezve oldódik; az anilin is.</div>
          <div>4. <b>Salétromsav (HNO₂) próba</b> <span class="badge badge-brand">EMELT</span>: primer alifás amin N₂-t fejleszt; primer aromás amin (anilin) 0–5 °C-on diazóniumsót ad, amely azol festéket képez; szekunder amin sárga nitrozamint; tercier alifás amin sót.</div>
          <div>5. <b>Brómos víz:</b> az anilin fehér 2,4,6-tribromanilint, a pirrol gyorsan brómozódott terméket ad; a piridin nem reagál hasonlóan könnyen.</div>
          <div>6. <b>Biuret-próba:</b> ibolyaszín → legalább két peptidkötés (lásd <a href="#/tananyag/feherjek">fehérjék</a>).</div>
          <div>7. <b>Hinsberg-próba</b> <span class="badge badge-brand">EMELT</span>: benzolszulfonil-kloriddal a primer amin lúgban oldódó szulfonamidot, a szekunder lúgban oldhatatlant ad, a tercier nem reagál.</div>
        </div>
        <h4>Összetett szintézis – benzolból acetanilid</h4>
        <div class="step-list">
          <div>1. C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (nitrálás, tömény HNO₃/H₂SO₄).</div>
          <div>2. C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2 H₂O (Sn/HCl, majd NaOH – redoxi, N: +3 → −3).</div>
          <div>3. C₆H₅NH₂ + CH₃COOH → C₆H₅NHCOCH₃ + H₂O (amidképzés; gyakorlatban acetil-kloriddal vagy ecetsav-anhidriddel).</div>
          <div>4. Az acetanilidben a nitrogén elektronpárja már delokalizálódik, ezért bázisossága kisebb, mint az aniliné – ez magyarázza, hogy az amid nem sóképző erős bázis.</div>
        </div>
        <div class="callout"><b>Vizsgacsapda:</b> a biuret-próba az amidkötést mutatja, de <b>két kötést</b> kíván meg; a szabad glicin és az egyszerű acetamid negatív. A diazotálás viszont primer aromás aminra jellemző: az anilin 0–5 °C-on diazóniumsót ad, melegítéssel N₂-t fejleszt.</div>
      `,
      commonMistakes: [
        { mistake: "A gyógyszert és a drogot kémiailag külön vegyületcsoportnak tartják.", why: "A különbség elsősorban a használat céljában és a dózisban van; ugyanaz a molekula lehet gyógyszer vagy drog." },
        { mistake: "A biuret-próbát minden aminnál pozitívnak gondolják.", why: "A próbához legalább két peptidkötés (–CO–NH–) szükséges; egy egyszerű amin nem ad ibolyaszínt." },
        { mistake: "A diazotálást minden aminra alkalmazzák.", why: "Csak primer aromás aminok adnak stabil diazóniumsót 0–5 °C-on; a primer alifás aminok N₂-t fejlesztenek." }
      ],
      summary: [
        "Gyógyszer vs. drog: cél és dózis; a függőség receptorszintű, pszichikai hatás.",
        "Felismerés: oldhatóság → pH → HCl → HNO₂ → brómos víz → biuret → Hinsberg.",
        "Benzol → nitrobenzol → anilin → acetanilid: nitrálás, redukció, amidképzés.",
        "A diazotálás és a Hinsberg-próba emelt szintű megkülönböztető módszerek."
      ],
      selfCheck: [
        "Melyik amin ad diazóniumsót 0–5 °C-on?",
        "Miért negatív a biuret-próba glicinre?",
        "Milyen sorrendben különböztetnél meg metil-amint, anilint és piridint?",
        "Milyen lépésekkel juthatsz el benzolból acetanilidhez?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.5.5 Gyógyszerek, drogok, hatóanyagok", path: "helyi forrás (2.0: nem mellékelt)", covers: "Élettani és pszichikai hatás, szenvedélybetegségek, mindennapi információk." },
        { label: "Szerves 82–86", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gyógyszerkémiai példák, felismerési feladatok." },
        { label: "Dunkel Petra – Nitrogentartalmú vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Átalakulások és kapcsolódó gyakorlati példák." }
      ]
    }
  ],

  examTips: [
    "A bázisosságnál mindig a nitrogén nemkötő elektronpárjából indulj ki: szabad-e, vagy delokalizált?",
    "Sorrend: metil-amin ≫ ammónia > piridin > anilin ≫ pirrol (utóbbi gyakorlatilag nem bázis).",
    "Nitro → amino redukció: C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2 H₂O; az N +3-ból −3-ba megy, ez 6 elektron.",
    "Aminosavaknál először az ikeriont írd fel, csak utána a sav/lúg reakciót – sok pont erre megy el.",
    "A részletes aminosav- és fehérjekémia a #/tananyag/feherjek témában van; ide csak a bifunkciós jelleg és az ikerion tartozik.",
    "Piridin vs. pirrol: a kérdés mindig az, hogy a N elektronpárja a 6 π-elektronos rendszeren belül vagy kívül van.",
    "A biuret-próba két peptidkötést kíván: a glicin és a karbamid önmagukban nem adnak pozitív eredményt (a karbamidból keletkezett biuret igen).",
    "Összetett feladatnál a felismerés lépéseit számozva írd: minden megfigyeléshez egy következtetés tartozzon."
  ],

  keyTerms: [
    { term: "aminocsoport", def: "Az –NH₂, –NHR vagy –NR₂ funkciós csoport; bázisosságát a nitrogén nemkötő elektronpárja adja." },
    { term: "amin rendűsége", def: "A nitrogénhez kapcsolódó széncsoportok száma: primer (1), szekunder (2), tercier (3)." },
    { term: "bázisosság", def: "Protonfelvételre való képesség; az alkil-aminok +I hatása növeli, az aromás delokalizáció csökkenti." },
    { term: "nitrocsoport", def: "Az –NO₂ erősen elektronvonó funkciós csoport; redukciójával amino csoport keletkezik." },
    { term: "anilin", def: "A fenil-amin triviális neve; gyenge bázis, mert a nitrogén elektronpárja a benzolgyűrűbe delokalizálódik." },
    { term: "amfoter jelleg", def: "Savval és lúggal egyaránt történő reakció; az aminosavak és az imidazol jellemzője." },
    { term: "ikerion", def: "Belső só: egy molekulán belül pozitív (–NH₃⁺) és negatív (–COO⁻) töltés; magyarázza a glicin magas olvadáspontját." },
    { term: "peptidkötés", def: "A –CO–NH– amidkötés, amely két aminosav kondenzációjakor vízveszteséggel jön létre." },
    { term: "savamid", def: "Az R–CO–NH₂ funkciós csoportot tartalmazó vegyület; gyenge bázis, magas olvadáspontú." },
    { term: "karbamid", def: "A szénsav diamidja, CO(NH₂)₂; Wöhler állította elő, műtrágya és anyagcsere-végtermék." },
    { term: "biuret", def: "Két peptidkötést tartalmazó vegyület; lúgos réz(II)-oldattal ibolyaszínű komplexet ad." },
    { term: "piridin", def: "Hatszögű aromás heterociklus C₅H₅N; a N elektronpárja kívül esik a sextetten, ezért bázis." },
    { term: "pirrol", def: "Öttagú aromás heterociklus C₄H₅N; a N elektronpárja a 6 π-elektron része, ezért gyakorlatilag nem bázis." },
    { term: "purin", def: "Pirimidinből és imidazolyból álló kondenzált gyűrű; adenin, guanin és koffein alapváza." },
    { term: "diazotálás", def: "Primer aromás amin salétromsavas (HNO₂) kezelése 0–5 °C-on diazóniumsót adva; emelt szintű felismerési módszer." }
  ],

  flashcards: [
    { id: "ntg-01", q: "Mi az aminok funkciós csoportja?", a: "Az –NH₂, –NHR vagy –NR₂; bázisosságát a nitrogén nemkötő elektronpárja okozza." },
    { id: "ntg-02", q: "Hogyan határozzuk meg az amin rendűségét?", a: "A nitrogénhez kapcsolódó széncsoportok száma alapján: primer, szekunder, tercier." },
    { id: "ntg-03", q: "Miért oldódik rosszul az anilin vízben?", a: "A fenilgyűrű hidrofób, ezért a kis bázisosság ellenére korlátozott a vízoldhatósága." },
    { id: "ntg-04", q: "Melyik erősebb bázis: a metil-amin vagy az anilin?", a: "A metil-amin; az anilinben a N elektronpárja a benzol π-rendszerébe delokalizálódik." },
    { id: "ntg-05", q: "Mi keletkezik metil-amin és HCl reakciójakor?", a: "Metil-ammónium-klorid, CH₃NH₃Cl (ammóniumsó)." },
    { id: "ntg-06", q: "Hogyan állítható elő amin halogénalkánból?", a: "C₂H₅Br + 2 NH₃ → C₂H₅NH₂ + NH₄Br; felesleges ammónia kell a továbbalkilálás ellen." },
    { id: "ntg-07", q: "Írd fel a nitrobenzol anilinné való redukcióját!", a: "C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2 H₂O (Sn/HCl, majd NaOH; vagy H₂/Ni)." },
    { id: "ntg-08", q: "Hány elektront vesz fel a nitrocsoport nitrogénje a redukció során?", a: "6-ot: az oxidációs szám +3-ról −3-ra változik." },
    { id: "ntg-09", q: "Mi a megfigyelés anilin és brómos víz reakciójakor?", a: "Fehér csapadék (2,4,6-tribromanilin) jelenik meg." },
    { id: "ntg-10", q: "Mi az α-aminosav általános képlete?", a: "H₂N–CH(R)–COOH." },
    { id: "ntg-11", q: "Mi az ikerion?", a: "Belső só, ⁺H₃N–CH(R)–COO⁻; magas olvadáspontot és jó vízoldhatóságot ad." },
    { id: "ntg-12", q: "Hogyan reagál a glicin HCl-lal és NaOH-tal?", a: "HCl-lal ⁺H₃N–CH₂–COOH (kation), NaOH-tal H₂N–CH₂–COO⁻ (anion) keletkezik." },
    { id: "ntg-13", q: "Mi a peptidkötés?", a: "A –CO–NH– amidkötés, amely két aminosav kondenzációjakor vízveszteséggel jön létre." },
    { id: "ntg-14", q: "Miért gyenge bázis az acetamid?", a: "A nitrogén elektronpárja a karbonil π-rendszerébe delokalizálódik, ezért nem érhető el protonfelvételre." },
    { id: "ntg-15", q: "Mi a karbamid és hogyan keletkezett Wöhler kísérletében?", a: "CO(NH₂)₂; ammónium-cianát hevítéséből: NH₄OCN → CO(NH₂)₂ (1828)." },
    { id: "ntg-16", q: "Miért bázis a piridin, de nem a pirrol?", a: "A piridin N-elektronpárja a gyűrű síkjában marad és protonálódhat; a pirrolé az aromás sextett része." },
    { id: "ntg-17", q: "Melyik gyűrű van a DNS-ben: pirimidin vagy purin?", a: "Mindkettő: a citozin és timin pirimidin, az adenin és guanin purin származék." },
    { id: "ntg-18", q: "Milyen színű a pozitív biuret-próba?", a: "Ibolya/lila: réz(II)-komplex képződik legalább két peptidkötéssel." }
  ],

  experiments: [
    {
      id: "ntg-exp1",
      title: "Biuret-próba – peptidkötések kimutatása",
      goal: "A peptidkötés (legalább kettő) kimutatása réz(II)-komplexszel; összehasonlítás szabad aminosavval.",
      tools: "Kémcsövek, 1%-os NaOH-oldat, 1%-os CuSO₄-oldat, fehérjeoldat (pl. tojásfehérje-oldat), glicinoldat, biuret-oldat, vízfürdő.",
      steps: [
        "3 kémcsőbe egyenként 2 cm³ fehérjeoldatot, glicinoldatot, illetve biuret-oldatot teszünk.",
        "Minden kémcsőhöz 2 cm³ NaOH-oldatot adunk, és összekeverjük.",
        "Cseppenként 3–4 csepp CuSO₄-oldatot adunk, közben keverjük, hogy a kék Cu(OH)₂ ne maradjon csapadékban.",
        "Összehasonlítjuk a kialakult színeket."
      ],
      observation: "A fehérjeoldat és a biuret-oldat ibolyaszínűre változik; a glicinoldat kék marad (vagy halvány kék csapadékot mutat).",
      explanation: "A réz(II) ion két vagy több –CO–NH– kötés nitrogénatomjával koordinálódik lúgos közegben, és ibolyaszínű komplexet alkot. A szabad glicinben nincs peptidkötés, ezért negatív.",
      equation: "Cu²⁺ + 2 (–CO–NH–) + OH⁻ → [Cu(peptid)₂] ibolyaszínű komplex",
      variables: "Függő: a minta típusa (fehérje / biuret / aminosav); mért: a szín és annak intenzitása.",
      control: "Glicinoldat negatív kontroll; desztillált víz vakpróba.",
      level: "labor",
      reqLink: "3.5.2 Aminosavak / 3.5.3 Savamidok; kapcsolódás: 3.6 Fehérjék biuret-próbája",
      safety: "A NaOH maró hatású, védőszemüveg és kesztyű kell; a CuSO₄ mérgező, ne nyeljük le. Otthon nem végezhető.",
      video: { search: "biuret próba fehérje kísérlet ibolyaszín" }
    },
    {
      id: "ntg-exp2",
      title: "Glicin amfoter viselkedése – ikerionos kémhatás",
      goal: "A glicin savval és lúggal szembeni reakciójának, illetve az ikerionos szerkezet igazolása.",
      tools: "Glicin, desztillált víz, 0,1 M HCl, 0,1 M NaOH, univerzális indikátor/pH-papír, kémcsövek.",
      steps: [
        "Oldjunk fel kevés glicint 5 cm³ desztillált vízben, és mérjük meg a pH-t.",
        "Az oldat egyik feléhez cseppenként HCl-oldatot, a másikhoz NaOH-oldatot adunk.",
        "Mindkét esetben újra ellenőrizzük a pH-t és jegyezzük fel az észlelt változást.",
        "Összehasonlítjuk a glicin oldat pH-ját a tiszta vízével."
      ],
      observation: "A glicinoldat pH-ja kb. 6 (izoelektromos környezet). HCl hozzáadására a pH csökken, NaOH-ra nő, de a glicin mindkét esetben oldva marad, mert kationná, illetve anionná alakul.",
      explanation: "A glicin ikerionként van jelen: ⁺H₃N–CH₂–COO⁻. Savban a karboxilát protonálódik (⁺H₃N–CH₂–COOH), lúgban az ammóniumcsoport veszíti el a protont (H₂N–CH₂–COO⁻).",
      equation: "⁺H₃N–CH₂–COO⁻ + H⁺ → ⁺H₃N–CH₂–COOH; ⁺H₃N–CH₂–COO⁻ + OH⁻ → H₂N–CH₂–COO⁻ + H₂O",
      variables: "Függő: hozzáadott sav vagy lúg; mért: pH változás.",
      control: "Tiszta víz azonos mennyiségű HCl-lel, illetve NaOH-tal.",
      level: "labor",
      reqLink: "3.5.2 Aminosavak – amfoter jelleg, ikerionos szerkezet",
      safety: "Híg savakkal és lúgokkal is viselj védőszemüveget; az oldatokat ne igyuk meg. Tanári felügyelet szükséges.",
      video: { search: "glicin ikerion amfoter kísérlet pH" }
    },
    {
      id: "ntg-exp3",
      title: "Nitrobenzol redukciója és az anilin kimutatása",
      goal: "A nitrocsoport aminná történő redukciójának és az anilin bázisosságának szemléltetése.",
      tools: "Nitrobenzol, ónpor/sósav vagy Fe/HCl, NaOH-oldat, anilin, brómos víz, HCl-oldat, kémcsövek, fülke.",
      steps: [
        "Nitrobenzolt kevés ónporral és tömény sósavval melegítünk vízfürdőn (tanár végzi, fülkében).",
        "A reakcióelegyet lehűtjük, NaOH-tal lúgosítjuk, és az anilint kémcsőbe különítjük el.",
        "Az anilin egy részéhez híg HCl-t adunk: a bázis sót képezve oldódik.",
        "Egy másik részéhez brómos vizet cseppentünk, és figyeljük a csapadékot."
      ],
      observation: "A sárga nitrobenzol színe eltűnik; az anilin színtelen-olajos folyadék. HCl hatására oldódik (anilinium-klorid), brómos víz hatására fehér csapadék (2,4,6-tribromanilin) keletkezik.",
      explanation: "A nitrocsoport Nje +3, az amino csoporté −3 oxidációs számú: 6 elektron felvétele történik. Az –NH₂ erősen aktiválja az aromás gyűrűt, ezért brómozódik; a bázisosságot a nemkötő elektronpár adja, bár az delokalizált.",
      equation: "C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2 H₂O; C₆H₅NH₂ + HCl → C₆H₅NH₃Cl",
      variables: "Függő: redukció megtörténte; mért: színváltozás, oldhatóság HCl-ben, brómos próba.",
      control: "Nitrobenzol brómos vízzel (negatív), illetve tiszta anilin HCl nélkül.",
      level: "bemutato",
      reqLink: "3.5.1 Aminok – anilin; nitrovegyületek redukciója: 2. lecke (tananyagbővítés)",
      safety: "A nitrobenzol és az anilin mérgező, bőrön át is felszívódik; a tömény sósav maró. A kísérletet kizárólag tanár végezheti elszívó fülkében, védőfelszereléssel. OTTHON SEMMIKÉPPEN NE VÉGEZD!",
      video: { search: "nitrobenzol redukciója anilin bemutató kísérlet" }
    }
  ],

  practice: [
    {
      id: "ntg-p01",
      type: "mcq",
      q: "Milyen rendűségű a (CH₃)₂NH amin?",
      options: ["Primer", "Szekunder", "Tercier", "Kvaterner"],
      correct: 1,
      explain: "A nitrogénhez két metilcsoport kapcsolódik, tehát szekunder amin.",
      retry: "Számold a nitrogénhez kötött széncsoportokat."
    },
    {
      id: "ntg-p02",
      type: "mcq",
      q: "Miért gyengébb bázis az anilin a metil-aminnál?",
      options: ["Nagyobb a moláris tömege", "A nitrogén elektronpárja delokalizálódik", "Nincs nemkötő elektronpárja", "Erősebb sav"],
      correct: 1,
      explain: "Az anilinben a nitrogén elektronpárja a benzol π-rendszerébe kerül, ezért kevésbé érhető el protonfelvételre.",
      retry: "Gondolj a delokalizációra, ne a tömegre."
    },
    {
      id: "ntg-p03",
      type: "numeric",
      q: "12,3 g nitrobenzol teljes redukciójakor hány gramm anilin keletkezik? (M(C₆H₅NO₂) = 123,1 g/mol; M(C₆H₅NH₂) = 93,1 g/mol)",
      answer: 9.3,
      unit: "g",
      tolerance: 0.2,
      steps: [
        "Adatok: m(nitrobenzol) = 12,3 g, M = 123,1 g/mol; M(anilin) = 93,1 g/mol.",
        "Összefüggés: C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2 H₂O, mólarány 1:1.",
        "Rendezés: a redukálószer feleslegben van, a nitrobenzol korlátozó reagens.",
        "Behelyettesítés: n = 12,3 g / 123,1 g/mol ≈ 0,100 mol; n(anilin) = 0,100 mol.",
        "Mértékegység: m = 0,100 mol · 93,1 g/mol.",
        "Kerekítés: 9,31 g ≈ 9,3 g.",
        "Értelmezés: az anilin tömege kisebb, mert a nitrocsoport két oxigénje vízként távozik."
      ],
      explain: "A mólarány 1:1, ezért a nitrobenzol anyagmennyisége megegyezik a keletkező anilinével; a tömegét az anilin moláris tömegével szorozzuk.",
      retry: "Először számold ki a nitrobenzol anyagmennyiségét, majd szorozd 93,1 g/mol-lal."
    },
    {
      id: "ntg-p04",
      type: "text",
      q: "Magyarázd meg a glicin amfoter viselkedését! Írd fel az ikeriont, és mutasd meg, hogyan reagál sósavval, illetve nátrium-hidroxiddal.",
      answer: "A glicin ikerionban van jelen: ⁺H₃N–CH₂–COO⁻. HCl hatására a karboxilátion protonálódik: ⁺H₃N–CH₂–COO⁻ + H⁺ → ⁺H₃N–CH₂–COOH (kation). NaOH hatására az ammóniumcsoport deprotonálódik: ⁺H₃N–CH₂–COO⁻ + OH⁻ → H₂N–CH₂–COO⁻ + H₂O (anion). Tehát a molekula savval és lúggal is reagál: amfoter.",
      keywords: ["ikerion", "⁺H₃N", "COO⁻", "sósav", "NaOH", "amfoter"],
      accept: ["H3N+", "NH3+", "COOH", "HCOOH nem", "kation", "anion"],
      explain: "A két funkciós csoport egymás belső sóját alkotja; savban kation, lúgban anion keletkezik.",
      retry: "Először írd az ikeriont, majd nézd: melyik töltést semlegesíti a H⁺ és melyiket az OH⁻."
    },
    {
      id: "ntg-p05",
      type: "mcq",
      q: "Melyik gyűrűben van a nitrogén nemkötő elektronpárja az aromás sextetten kívül?",
      options: ["Pirrol", "Piridin", "Imidazol pirrol-típusú Nje", "Purin"],
      correct: 1,
      explain: "A piridinben az sp² nitrogénpár a gyűrű síkjában marad, ezért protonálódhat: a piridin bázis.",
      retry: "A hat tagú piridin 5 C + 1 N p-elektronja adja a sextettet; a pár kívül van."
    },
    {
      id: "ntg-p06",
      type: "text",
      qHtml: "<table class='mini-table'><tr><th>Minta</th><th>pH</th><th>Brómos víz</th><th>Biuret</th></tr><tr><td>1</td><td>lúgos</td><td>fehér csapadék</td><td>negatív</td></tr><tr><td>2</td><td>közel semleges</td><td>nincs változás</td><td>ibolyaszín</td></tr><tr><td>3</td><td>lúgos</td><td>nincs változás</td><td>negatív</td></tr><tr><td>4</td><td>közel semleges</td><td>nincs változás</td><td>negatív</td></tr></table>",
      q: "A táblázat alapján azonosítsd a mintákat! Választhatók: anilin, fehérjeoldat, piridinoldat, glicinoldat.",
      answer: "1: anilin (gyenge bázis, brómos vízzel fehér 2,4,6-tribromanilin). 2: fehérjeoldat (ikerionos/peptidkötések, biuret pozitív). 3: piridin (bázis, de nem brómozódik könnyen). 4: glicin (ikerion, nincs peptidkötés).",
      keywords: ["anilin", "fehérje", "piridin", "glicin", "biuret", "brómos"],
      accept: ["1=anilin", "2=fehérje", "3=piridin", "4=glicin", "fenil-amin"],
      explain: "A brómos próba az anilinre, a biuret a legalább két peptidkötésre jellemző; a piridin bázis, de nem ad fehér csapadékot.",
      retry: "A lúgos pH és a fehér csapadék együtt az anilin; az ibolyaszín biuret a fehérjét jelöli."
    },
    {
      id: "ntg-p07",
      type: "numeric",
      q: "Mekkora a nitrogén tömegszázaléka a glicinben (C₂H₅NO₂)? (M = 75,07 g/mol; Aᵣ(N) = 14,01)",
      answer: 18.7,
      unit: "%",
      tolerance: 0.2,
      steps: [
        "Adatok: M(glicin) = 75,07 g/mol, egy molekulában 1 N atom, Aᵣ(N) = 14,01.",
        "Összefüggés: w(N) = Aᵣ(N) / M(vegyület) · 100%.",
        "Rendezés: 1 mol glicin 14,01 g nitrogént tartalmaz.",
        "Behelyettesítés: w(N) = 14,01 / 75,07 · 100%.",
        "Mértékegység: g/mol ÷ g/mol · 100% = %.",
        "Kerekítés: 0,1866 · 100% = 18,66% ≈ 18,7%.",
        "Értelmezés: a glicin közel 19 tömeg%-ban nitrogén – ez jól mérhető mennyiség a képlet ellenőrzéséhez."
      ],
      explain: "A tömegszázalékot az egy molekulára jutó nitrogén tömegéből és a moláris tömegből számoljuk.",
      retry: "Oszd el 14,01-et 75,07-tel, és szorozd 100-zal."
    },
    {
      id: "ntg-p08",
      type: "text",
      q: "Hasonlítsd össze a piridin és a pirrol bázisosságát, oldhatóságát és szubsztitúciós hajlamát! Magyarázd meg a különbséget az elektronrendszer alapján!",
      answer: "Piridin: a nitrogén nemkötő elektronpárja az sp² orbitalban, a gyűrű síkjában marad, kívül esik a 6 π-elektronos sextetten → bázis, vízzel korlátlanul elegyedő; elektronhiányos gyűrű, ezért elektrofil szubsztitúciója nehezebb a benzolénál (3-as helyzet). Pirrol: a nitrogén párja a sextett része (4 C + 2 e⁻ = 6) → gyakorlatilag nem bázis, gyenge sav; kevésbé oldódik vízben, de N–H hidrogénkötései miatt magasabb a forráspontja; elektronban gazdag gyűrű, brómmal már enyhe körülmények között szubsztituálódik (2-es helyzet).",
      keywords: ["piridin", "pirrol", "sextett", "bázis", "hidrogénkötés", "bróm"],
      accept: ["6 π-elektron", "sp2", "delokalizált", "3-as helyzet", "2-es helyzet"],
      explain: "A különbség oka, hogyan viszonyul a N elektronpárja az aromás rendszerhez.",
      retry: "Döntsd el: a N párja belül van-e a 6 elektronos rendszerben vagy kívül."
    },
    {
      id: "ntg-p09",
      type: "mcq",
      q: "Melyik állítás igaz a savamidokra?",
      options: ["Erős bázisok", "Sík C–N vázuk és delokalizált π-elektronjaik vannak", "Hidrolízisük amin + vizet ad", "Nincs hidrogénkötés közöttük"],
      correct: 1,
      explain: "A nitrogén elektronpárja a karbonil π-rendszerébe delokalizálódik: a C–N kötés részben kettős, a váz sík, az amid gyenge bázis.",
      retry: "Gondolj a rezonanciára és arra, hogy a hidrolízis karbonsavat (vagy sót) ad."
    },
    {
      id: "ntg-p10",
      type: "text",
      q: "Egy ismeretlen fehérjetartalmú mintát biuret-próbának vetünk alá, de az eredmény halvány kék marad. A hallgató szerint ezért nincs benne fehérje. Értékeld az állítást, és magyarázd meg a biuret-próba feltételét!",
      answer: "A biuret-próba csak akkor pozitív (ibolyaszín), ha legalább két peptidkötés van a molekulában, mert a Cu²⁺ ion kettővel koordinálódik. A szabad aminosavak (pl. glicin) és az acetamid negatívok. Ha a minta halvány kék maradt, akkor lehet, hogy nem tartalmaz peptidet, de az is lehet, hogy túl kevés reagens vagy túl sok CuSO₄ lett adagolva – a kék Cu(OH)₂ ugyanis elfedheti az ibolyaszínt. Ezért a kísérletet megfelelő kontrollal (biurettel) és arányokkal kell elvégezni.",
      keywords: ["két peptidkötés", "ibolyaszín", "kontroll", "glicin", "réz"],
      accept: ["biuret", "legalább kettő", "Cu2+", "negatív aminosav"],
      explain: "A próba érzékenysége a peptidkötések számától és a reagensek arányától függ.",
      retry: "Miért nem ad színreakciót a glicin? Hány kötés kell a komplexhez?"
    },
    {
      id: "ntg-p11",
      type: "text",
      q: "Összetett szintézis: benzolból kiindulva hogyan állítható elő acetanilid? Írd fel a lépéseket, és nevezd meg a reakciótípusokat!",
      answer: "1) Nitrálás: C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (tömény HNO₃/H₂SO₄, 50–60 °C; elektrofil szubsztitúció). 2) Redukció: C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2 H₂O (Sn/HCl, majd NaOH; az N +3 → −3). 3) Amidképzés: C₆H₅NH₂ + CH₃COOH → C₆H₅NHCOCH₃ + H₂O (kondenzáció; gyakorlatban acetil-klorid/ecetsav-anhidrid). Az acetanilidben a N elektronpárja delokalizált, ezért gyengébb bázis az anilinnél.",
      keywords: ["nitrálás", "redukció", "anilin", "acetanilid", "amidképzés", "6[H]"],
      accept: ["HNO3", "H2SO4", "Sn/HCl", "Fe/HCl", "CH3COCl"],
      explain: "A három lépés: elektrofil szubsztitúció, redoxi átalakulás, kondenzáció (amidation).",
      retry: "Benzol → nitrobenzol → anilin → acetanilid; minden lépéshez írd a reakciónevet."
    },
    {
      id: "ntg-p12",
      type: "text",
      q: "Miért nevezhető a karbamid a szervetlen és szerves kémia határának? Hogyan kapcsolódik a biuret-próbához?",
      answer: "Wöhler 1828-ban ammónium-cianát (szervetlen só) hevítésével karbamidot (szerves vegyületet) állított elő: NH₄OCN → CO(NH₂)₂. Ezzel megcáfolta azt az elméletet, hogy szerves anyag csak élő szervezetben keletkezhet. A karbamid két molekulája hevítéskor biuretté alakulhat: 2 CO(NH₂)₂ → H₂N–CO–NH–CO–NH₂ + NH₃. A biuret két peptidkötést tartalmaz, ezért lúgos Cu²⁺-oldattal ibolyaszínű komplexet ad – ez a fehérjék biuret-próbájának alapja.",
      keywords: ["Wöhler", "ammónium-cianát", "karbamid", "biuret", "peptidkötés", "ibolyaszín"],
      accept: ["1828", "NH4OCN", "szerves", "NH3", "két kötés"],
      explain: "A karbamid történeti jelentősége a revitalizmus megcáfolása; a belőle keletkező biuret a fehérjekimutatás modellje.",
      retry: "Keresd a Wöhler-féle átalakulást és a két karbamidból történő biuretképződést."
    }
  ],

  pretest: [
    {
      id: "ntg-pre1",
      type: "mcq",
      q: "Mi az aminok funkciós csoportja?",
      options: ["–OH", "–NH₂", "–NO₂", "–COOH"],
      correct: 1,
      explain: "Az aminok funkciós csoportja az amino csoport: –NH₂, –NHR vagy –NR₂.",
      retry: "A nitrogén hidrogénnel és széncsoportokkal kapcsolódik."
    },
    {
      id: "ntg-pre2",
      type: "mcq",
      q: "Melyik erősebb bázis?",
      options: ["Anilin", "Metil-amin", "Pirrol", "Acetamid"],
      correct: 1,
      explain: "A metil-amin alkilcsoportja növeli a N elektronjait; az anilin delokalizációja, a pirrol és az amid delokalizációja gyengíti a bázisosságot.",
      retry: "Keresd a szabad nemkötő elektronpárt."
    },
    {
      id: "ntg-pre3",
      type: "mcq",
      q: "Hány [H] kell a nitrobenzol anilinné való redukciójához?",
      options: ["2", "4", "6", "8"],
      correct: 2,
      explain: "A nitro-N oxidációs száma +3, az amino-Né −3: 6 egység a változás, tehát 6[H].",
      retry: "Számold ki a nitrogén oxidációs számát a két vegyületben."
    },
    {
      id: "ntg-pre4",
      type: "mcq",
      q: "Milyen szerkezetben van jelen a glicin szilárd állapotban?",
      options: ["H₂N–CH₂–COOH", "⁺H₃N–CH₂–COO⁻", "H₂N–CH₂–COO⁻", "⁺H₃N–CH₂–COOH"],
      correct: 1,
      explain: "A glicin ikerionként (belső sóként) van jelen, innen a magas olvadáspont.",
      retry: "A sav leadja, a bázis felveszi a protont – egy molekulán belül."
    },
    {
      id: "ntg-pre5",
      type: "mcq",
      q: "Melyik heterociklus bázis?",
      options: ["Pirrol", "Piridin", "Karbamid", "Acetamid"],
      correct: 1,
      explain: "A piridin nitrogénjének elektronpárja kívül esik az aromás sextetten, ezért protonálódik; a pirrol, a karbamid és az acetamid nem.",
      retry: "A hat tagú gyűrűben a N párja szabad marad."
    }
  ],

  recall: [
    { id: "ntg-r1", lessonId: "nitrogen-tartalmu-l1", q: "Hogyan nevezik a C₆H₅NH₂-t?", a: "Anilin (fenil-amin)", accept: ["anilin", "fenil-amin", "fenilamin"] },
    { id: "ntg-r2", lessonId: "nitrogen-tartalmu-l1", q: "Miért bázisos a metil-amin?", a: "A nitrogén nemkötő elektronpárja protonálódik; a metilcsoport +I hatása növeli az elektronjait.", accept: ["nemkötő elektronpár", "+I", "NH2", "protonfelvétel"] },
    { id: "ntg-r3", lessonId: "nitrogen-tartalmu-l2", q: "Írd fel a nitrobenzol redukciójának egyenletét!", a: "C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2 H₂O", accept: ["C6H5NO2 + 6[H] → C6H5NH2 + 2H2O", "C₆H₅NO₂+6[H]=C₆H₅NH₂+2H₂O", "nitrobenzol + 6H = anilin + 2 víz"] },
    { id: "ntg-r4", lessonId: "nitrogen-tartalmu-l3", q: "Mi az aminosavak ikerionos szerkezete?", a: "⁺H₃N–CH(R)–COO⁻", accept: ["H3N+-CHR-COO-", "⁺H₃N–CHR–COO⁻", "belső só", "zwitterion"] },
    { id: "ntg-r5", lessonId: "nitrogen-tartalmu-l4", q: "Mi keletkezik két karbamid molekula hevítéskor?", a: "Biuret és ammónia", accept: ["biuret", "H2N-CO-NH-CO-NH2", "NH3", "ammónia"] },
    { id: "ntg-r6", lessonId: "nitrogen-tartalmu-l5", q: "Melyik bázis: a piridin vagy a pirrol?", a: "A piridin", accept: ["piridin", "C5H5N", "a piridin bázis"] },
    { id: "ntg-r7", lessonId: "nitrogen-tartalmu-l5", q: "Melyik bázis található a DNS-ben: a citozin vagy a tripsin?", a: "A citozin (pirimidinszármazék)", accept: ["citozin", "pirimidin", "cytosine"] }
  ]
};
