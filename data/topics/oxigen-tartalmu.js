/* Források: kemia_2024_e.pdf/.txt (3.4), szerves_kemia.pdf,
   27_oxigentartalmu vegyuletek_SE_Dunkel Petra.pdf,
   Szerves 70-81.pdf, Szerves 82-86.pdf, kiserletek_emelt_erettsegi.pdf */
window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["oxigen-tartalmu"] = {
  intro: "Az oxigéntartalmú szerves vegyületek a mindennapi élet leggyakoribb szerves anyagai: a borotválkozószertől az eceten át a gyümölcsillatokig és a zsírokig mindenhol találkozol velük. A vizsga szempontjából a lényeg nem a nevek magolása, hanem egyetlen kérdés többszöri feltevése: milyen funkciós csoport van a molekulában, és az hogyan határozza meg az oldhatóságot, a sav-bázis viselkedést és a reakciókat? A <a href=\"#/tananyag/szerves-alapok\">funkciós csoportok nevezéktanát</a> itt alkalmazzuk, az oxidáció–redukció alapjait pedig a <a href=\"#/tananyag/kemiai-valtozasok\">kémiai átalakulások</a> témából használjuk fel.",

  meta: {
    level: "emelt",
    estimatedMinutes: 150,
    objectives: [
      "Felismerni a hidroxil-, éter-, oxo-, karboxil- és észtercsoportot konstitúciós képleten, és elnevezni a vegyületet.",
      "Indokolni az olvadáspontot, forráspontot és oldhatóságot a hidrogénkötés és a szénlánc hossza alapján.",
      "Felírni és értelmezni az alkoholok, aldehidek, ketonok és karbonsavak jellemző reakcióit, köztük az oxidációt és az észterezést.",
      "Elvégezni és értelmezni az ezüsttükörpróbát, a Fehling-próbát, a hidrolízist és a szappanosítást.",
      "Összehasonlítani a zsírokat és olajokat szerkezetük, halmazállapotuk és biológiai szerepük szerint.",
      "Összetett felismerési és szintézisfeladatokban több funkciós csoport reakcióit együtt alkalmazni."
    ],
    prerequisites: [
      { id: "szerves-alapok", title: "A szerves vegyületek alapjai", why: "A funkciós csoportok, a nevezéktan és a reakciótípusok (szubsztitúció, addíció, kondenzáció) nyelvtana nélkül nem tudjuk osztályozni a vegyületeket." },
      { id: "kemiai-valtozasok", title: "Kémiai átalakulások", why: "Az oxidáció és redukció fogalma, az oxidációs szám és az egyenletrendezés az oxidációs példák alapja." },
      { id: "kemiai-kotesek", title: "Kémiai kötések", why: "A hidrogénkötés és a molekuláris rács ismerete magyarázza a forráspont- és oldhatósági összehasonlításokat." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség, mol", why: "Az észterezési és hidrolízisi számításokhoz anyagmennyiségi és tömegi kapcsolatok kellenek." }
    ],
    overview: [
      "Az oxigén egyértékű (hidroxil, éter) és kétértékű (oxo, karboxil, észter) funkciós csoportjai szerint osztályozzuk a vegyületeket.",
      "Az O–H kötés hidrogénkötést ad: ez emeli a forráspontot és a kis molekulájú vegyületek vízoldhatóságát; a növekvő szénlánc ezt fokozatosan felülírja.",
      "A savasság sorrendje: karbonsav > fenol > alkohol; a karbonsav sót képez NaHCO₃-tal is, a fenol csak NaOH-tal, az alkohol csak nátriummal.",
      "Az aldehid és a keton megkülönböztethető: az aldehid ezüsttükör- és Fehling-próbát ad, a keton nem.",
      "Az észterezés egyensúlyi kondenzáció, a hidrolízis és a lúgos hidrolízis (szappanosítás) ennek visszafordítása, illetve sóképzéssel teljessé tétele.",
      "A zsírok és olajok gliceridek: telítettségüktől függően szilárdak vagy folyékonyok, lúgos hidrolízisük szappant ad."
    ],
    route: [
      "1. Alkoholok szerkezete, oldhatósága, savassága és a fenol",
      "2. Alkoholok oxidációja és észterezése; az éterek",
      "3. Aldehidek és ketonok – ezüsttükör és Fehling",
      "4. Karbonsavak, sók, észterek és hidrolízis",
      "5. Zsírok, olajok, szappanosítás, emulzió",
      "6. Biokémiai vonatkozások és összetett felismerés"
    ],
    sources: [
      { label: "Hivatalos követelmény – 3.4 Oxigéntartalmú szerves vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Az egész téma; 3.4.1 alkoholok és fenolok, 3.4.2 éterek, 3.4.3 oxovegyületek, 3.4.4 karbonsavak, 3.4.5 észterek és gliceridek." },
      { label: "Hivatalos követelmény (szöveges változat)", path: "helyi forrás (2.0: nem mellékelt)", covers: "3.4 fejezet, 2570–2954. sor: vizsgaszintenkénti követelmények és kulcsfogalmak." },
      { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Az egyes vegyületcsoportok szerkezete, reakciói és példái." },
      { label: "Dunkel Petra – Oxigentartalmú vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Előadási anyag a 3.4 fejezethez, reakcióegyenletekkel és összehasonlításokkal." },
      { label: "Szóbeli tételek – Szerves 70–81", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oxigéntartalmú vegyületek szóbeli tételkérdései." },
      { label: "Szóbeli tételek – Szerves 82–86", path: "helyi forrás (2.0: nem mellékelt)", covers: "Észterek, zsírok, biokémiai kapcsolatok." },
      { label: "Kísérletek emelt érettségihez", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ezüsttükör-, Fehling- és szappanosítási kísérletek leírása." }
    ]
  },

  sections: [
    {
      id: "oxigen-tartalmu-l1",
      title: "Alkoholok és fenolok: szerkezet, oldhatóság, savasság",
      minutes: 26,
      objectives: [
        "Felismerni az egyértékű és többértékű alkoholokat, megállapítani a rendűséget.",
        "Elnevezni az egyszerű alkoholokat szabályos és triviális nevükön.",
        "Indokolni a forráspontot és oldhatóságot hidrogénkötéssel és szénlánchosszal.",
        "Összehasonlítani az etanol, a fenol és a karbonsav savasságát."
      ],
      prerequisites: ["szerves-alapok: funkciós csoportok", "kémiai kötések: hidrogénkötés", "oxigen-tartalmu-l2 előtt érdemes elvégezni"],
      html: `
        <p>Az <b>alkoholok</b> olyan vegyületek, amelyekben egy vagy több <b>hidroxilcsoport</b> (–OH) kapcsolódik szénatomhoz. Az egyszerű, telített, nyílt láncú, egyértékű alkoholok általános képlete:</p>
        <div class="formula-block">C<sub>n</sub>H<sub>2n+1</sub>OH &nbsp;&nbsp; vagy &nbsp;&nbsp; R–OH</div>
        <p>A <a href="#/tananyag/szerves-alapok">funkciós csoportok nevezéktanát</a> követve a szabályos név a hidroxilcsoport helyét is megadja: <b>etanol</b> (CH₃CH₂OH), <b>propán-1-ol</b> (CH₃CH₂CH₂OH), <b>propán-2-ol</b> ((CH₃)₂CHOH). Triviális nevek: <b>faszesz</b> (metanol), <b>borszesz</b> (etanol), <b>glikol</b> (etán-1,2-diol, HOCH₂CH₂OH), <b>glicerin</b> (propán-1,2,3-triol).</p>
        <h4>Rendűség és értékűség</h4>
        <div class="step-list">
          <div>1. Nézd meg, hány OH-csoport van: egyértékű (etanol), kétértékű (glikol), háromértékű (glicerin).</div>
          <div>2. Nézd meg, hogy az OH-t hordozó szénatomhoz hány másik szénatom kapcsolódik: <b>primer</b> (1, pl. etanol), <b>szekunder</b> (2, pl. propán-2-ol), <b>tercier</b> (3, pl. 2-metilpropán-2-ol).</div>
          <div>3. A rendűség dönti el, mivé oxidálódik az alkohol – erről a következő leckében lesz szó.</div>
        </div>
        <h4>Szerkezet és tulajdonságok</h4>
        <p>Az O atom elektronegativitása miatt az O–H és a C–O kötés poláris. Az OH-csoport mind <b>hidrogénkötés-donorként</b>, mind <b>akceptorként</b> viselkedik, ezért az alkoholok molekulái egymáshoz is kapcsolódnak. Következmény: hasonló moláris tömegű alkánhoz képest <b>sokkal magasabb a forráspont</b>.</p>
        <table class="mini-table">
          <tr><th>Vegyület</th><th>M (g/mol)</th><th>Forráspont (°C)</th><th>Vízoldhatóság</th></tr>
          <tr><td>etán</td><td>30</td><td>−89</td><td>gyakorlatilag oldhatatlan</td></tr>
          <tr><td>dimetil-éter</td><td>46</td><td>−24</td><td>korlátozott</td></tr>
          <tr><td>etanol</td><td>46</td><td>78</td><td>korlátlan</td></tr>
          <tr><td>bután-1-ol</td><td>74</td><td>118</td><td>korlátlan</td></tr>
          <tr><td>oktán-1-ol</td><td>130</td><td>195</td><td>gyakorlatilag oldhatatlan</td></tr>
        </table>
        <p><b>Kidolgozott példa – oldhatóság indokolása lépésről lépésre:</b></p>
        <div class="step-list">
          <div>1. Adatok: etanol (46 g/mol) korlátlanul oldódik, oktán-1-ol (130 g/mol) szinte egyáltalán nem.</div>
          <div>2. Összefüggés: az oldódáshoz a vízzel kialakítható hidrogénkötések energiája fedezi a molekulák szétválasztását.</div>
          <div>3. Behelyettesítés: mindkettőben egy OH-csoport van, de az etanolban a hidrofób szénlánc 2, az oktanolban 8 szénatom.</div>
          <div>4. Mértékegység-ellenőrzés: itt minőségi összehasonlítás, mértékegység nincs; a molekulák mérete és a hidrogénkötések száma számít.</div>
          <div>5. Kerekítés: nem szükséges.</div>
          <div>6. Értelmezés: a hosszú apoláris lánc növeli a diszperziós vonzást és csökkenti a vízzel való érintkezést, ezért az oktanol fázist választ. Minél több OH-csoport jut egy szénatomra, annál jobb az oldhatóság (glikol, glicerin: korlátlan).</div>
        </div>
        <h4>Sav-bázis viselkedés</h4>
        <p>Az alkohol <b>nagyon gyenge sav</b>: vizes oldata közel semleges (pKb-juk nagy, pKa-juk kb. 16 körül van), gyakorlatilag nem mutat savi kémhatást. Nátriumfémmel mégis reagál, mert a fém redukálja a hidroxil H-ját:</p>
        <div class="formula-block">2 C<sub>2</sub>H<sub>5</sub>OH + 2 Na → 2 C<sub>2</sub>H<sub>5</sub>ONa + H<sub>2</sub>↑<br>nátrium-etoxid</div>
        <p><span class="badge badge-brand">EMELT</span> <b>Emelt szinten túl:</b> az alkohol szerves és szervetlen savakkal egyaránt észtert képez (lásd 2. lecke); erős savakkal (pl. HCl) halogenid is keletkezhet. Az alkoholok rendkívül gyenge bázisok, de az oxigén nemkötő elektronpárja miatt protonálódhatnak erős sav közegben – ez nyitja meg az éterképződés és a vízelimináció útját.</p>
        <h4>A fenol – különleges hidroxivegyület</h4>
        <p Ha az OH-csoport közvetlenül aromás gyűrűhöz kapcsolódik, <b>fenolról</b> (C₆H₅OH) beszélünk. Kevésbé oldódik vízben, mint az alkoholok, mert a fenilgyűrű hidrofób. Savassága <b>nagyobb az etanolénál</b>, mert a fenoxid-ion (C₆H₅O⁻) negatív töltése delokalizálódik a gyűrűre; <b>gyengébb a szénsavnál és sokkal gyengébb a karbonsavaknál</b>, ezért NaHCO₃-tal nem fejleszt CO₂-t. NaOH-tal viszont sót képez:</p>
        <div class="formula-block">C<sub>6</sub>H<sub>5</sub>OH + NaOH → C<sub>6</sub>H<sub>5</sub>ONa + H<sub>2</sub>O<br>nátrium-fenoxid</div>
        <p>A fenol levegőn, fény hatására oxidálódik (rózsás szín), baktériumölő, ezért fertőtlenítőszer és műanyagok (pl. fenol-formaldehid gyanta) alapanyaga.</p>
        <div class="callout"><b>Gyakori hiba:</b> a fenolt „alkoholnak” nevezni. A fenol OH-csoportja a benzolgyűrűhöz kapcsolódik, savassága és reakciói ezért mások. A másik gyakori hiba: azt hinni, hogy a hosszabb szénlánc növeli a vízoldhatóságot –.valójában a hidrofób lánc növekedése csökkenti azt. <b>Összehasonlító sort memorizálj:</b> HCl ≫ ecetsav > szénsav > fenol ≫ etanol ≫ víz? Nem: a víznél az etanol gyengébb sav, tehát HCl ≫ ecetsav > szénsav > fenol > víz ≈ etanol (közel azonos, nagyon gyenge).</div>
      `,
      commonMistakes: [
        { mistake: "A fenolt alkoholnak tartják, mert van OH-csoportja.", why: "A fenolban az OH aromás gyűrűhöz kapcsolódik; a fenoxid-ion rezonanciával stabilizálódik, ezért sokkal savasabb, és NaOH-tal is reagál." },
        { mistake: "A hosszabb szénláncot nagyobb vízoldhatósággal társítják.", why: "A megnövekedett hidrofób lánc csökkenti a vízoldhatóságot; egyetlen OH-csoport csak kb. 3–4 szénatomig tudja ezt kompenzálni." },
        { mistake: "Az alkohol oldatát savasnak vagy lúgosnak mondják pH-papír alapján egyértelműen.", why: "Az alkohol rendkívül gyenge sav, vizes oldatának kémhatása közel semleges; a nátriummal való reakció nem azonos a vizes oldat kémhatásával." }
      ],
      summary: [
        "Alkohol: R–OH; telített nyílt láncú egyértékű esetben CₙH₂ₙ₊₁OH.",
        "Rendűség: primer / szekunder / tercier – az OH szénatomjának másik szénatomjai szerint.",
        "Hidrogénkötés → magas forráspont és jó vízoldhatóság; a hosszú szénlánc ezt csökkenti.",
        "Savasság: HCl ≫ karbonsav > szénsav > fenol ≫ alkohol; a fenol NaOH-tal, de NaHCO₃-tal nem reagál."
      ],
      selfCheck: [
        "Mi a különbség a propán-1-ol és a propán-2-ol között a rendűséget tekintve?",
        "Miért forr 78 °C-on az etanol, míg a hasonló moláris tömegű dimetil-éter csak −24 °C-on?",
        "Melyik reagál NaHCO₃-tal: az etanol, a fenol vagy az ecetsav?",
        "Hogyan nevezzük a HOCH₂CH₂OH-t és a C₆H₅OH-t?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.4.1 Hidroxivegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Alkoholok általános képlete, nevezéktana, rendűség, oldhatóság, sav-bázis sajtságok, fenol." },
        { label: "Dunkel Petra – Oxigentartalmú vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Alkoholok és fenolok tulajdonságai, összehasonlító táblázatok." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Alkoholok és fenolok szerkezete, hidrogénkötés, savassági összehasonlítás." }
      ]
    },

    {
      id: "oxigen-tartalmu-l2",
      title: "Alkoholok oxidációja, észterezése és az éterek",
      minutes: 27,
      objectives: [
        "Felírni a primer és szekunder alkoholok oxidációjának egyenletét.",
        "Elmagyarázni az észterezés egyensúlyi jellegét és a körülményeket.",
        "Előállítani dietil-étert etanolból, és összehasonlítani az éterek tulajdonságait az alkoholokéval.",
        "Kidolgozott példán keresztül alkalmazni az oxidáció és az észterezés lépéseit."
      ],
      prerequisites: ["oxigen-tartalmu-l1", "kemiai-valtozasok: oxidáció, oxidációs szám", "egyensuly: Le Chatelier-elv"],
      html: `
        <p>Az alkoholok legfontosabb reakciói közé tartozik az <b>égés</b>, az <b>oxidáció</b>, az <b>észterképzés</b>, a nátriummal való reakció, valamint a vízelimináció és az éterképződés. Az oxidáció és redukció alapjait a <a href="#/tananyag/kemiai-valtozasok">kémiai átalakulások</a> témában tanultad; itt a funkciós csoport szintjén alkalmazzuk.</p>
        <h4>1. Oxidáció – a rendűség szabja meg a terméket</h4>
        <div class="step-list">
          <div>1. <b>Primer alkohol</b> (RCH₂OH) → <b>aldehid</b> (RCHO) → <b>karbonsav</b> (RCOOH). Enyhébb oxidálószerrel (pl. CuO, CrO₃) megállhatunk az aldehidnél, erősebbel (KMnO₄, K₂Cr₂O₇/H⁺) a savnál.</div>
          <div>2. <b>Szekunder alkohol</b> (R₂CHOH) → <b>keton</b> (R₂C=O). A keton további oxidációja csak erélyes körülmények között, a C–C kötések szakadásával megy végbe.</div>
          <div>3. <b>Tercier alkohol</b> (R₃COH) szelíd körülmények között nem oxidálódik, mert az OH-t hordozó szénatomon nincs hidrogén.</div>
        </div>
        <div class="formula-block">CH<sub>3</sub>CH<sub>2</sub>OH + [O] → CH<sub>3</sub>CHO + H<sub>2</sub>O<br>etanol → etanal (acetaldehid)<br><br>CH<sub>3</sub>CHO + [O] → CH<sub>3</sub>COOH<br>etanal → etánsav (ecetsav)<br><br>(CH<sub>3</sub>)<sub>2</sub>CHOH + [O] → (CH<sub>3</sub>)<sub>2</sub>CO + H<sub>2</sub>O<br>propán-2-ol → propanon (aceton)</div>
        <p><b>Kidolgozott oxidációs példa – lépésről lépésre:</b></p>
        <div class="step-list">
          <div>1. Adatok: 0,20 mol etanol, feleslegben K₂Cr₂O₇/H⁺; a kérdés: hány mol ecetsav keletkezik?</div>
          <div>2. Összefüggés: az összesített egyenlet CH₃CH₂OH + 2[O] → CH₃COOH + H₂O, tehát az etanol és az ecetsav mólaránya 1 : 1.</div>
          <div>3. Behelyettesítés: n(ecetsav) = 0,20 mol · (1/1) = 0,20 mol.</div>
          <div>4. Mértékegység-ellenőrzés: mol · (mol/mol) = mol. M(ecetsav) = 2·12,01 + 4·1,01 + 2·16,00 = 60,06 g/mol.</div>
          <div>5. Kerekítés: m = 0,20 mol · 60,06 g/mol = 12,0 g (két érvényes jegy).</div>
          <div>6. Értelmezés: az oxidálószer feleslege miatt az etanol teljesen ecetsavvá alakul; ha csak enyhe oxidálószer lenne, a termék acetaldehid (M = 44,05 g/mol, 8,8 g) lenne.</div>
        </div>
        <div class="callout"><b>Redoxi szemlélet:</b> az alkohol oxidációja során az OH-t hordozó szénatom oxidációs száma nő (etanolban −1, acetaldehidben +1, ecetsavban +3), az oxidálószeré (pl. Cr₂O₇²⁻-ben a króm +6 → +3) csökken. <span class="badge badge-brand">EMELT</span> Emelt szinten ezt a töltésmérleget is képesnek kell lennél felírni.</div>
        <h4>2. Észterezés – szerves vagy szervetlen savval</h4>
        <p>Az alkohol <b>karbonsavval</b> való reakciója <b>észtert</b> és vizet ad. A reakció lassú, katalizátort (tömény H₂SO₄) és melegítést igényel, és <b>egyensúlyi</b>:</p>
        <div class="formula-block">CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH <span>⇌</span> CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O<br>ecetsav + etanol ⇌ etil-acetát<br>(tömény H₂SO₄, melegítés)</div>
        <p>Az egyensúlyt a <a href="#/tananyag/egyensuly">Le Chatelier-elv</a> szerint felesleges alkohollal, savval vagy a víz eltávolításával lehet a termék felé tolni. A keletkező kis molekulájú észterek illékonyak, gyakran kellemes gyümölcsillatúak (pl. etil-acetát: körtére emlékeztető; pentil-acetát: banán).</p>
        <p><b>Szervetlen savakkal</b> is észter keletkezik. A glicerin és salétromsav reakciója <b>nitroglicerint</b> (glicerin-trinitrátot) ad – erről az 5. leckében is szó lesz:</p>
        <div class="formula-block">C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub> + 3 HNO<sub>3</sub> → C<sub>3</sub>H<sub>5</sub>(ONO<sub>2</sub>)<sub>3</sub> + 3 H<sub>2</sub>O</div>
        <h4>3. Éterek – R–O–R′</h4>
        <p>Az <b>étercsoport</b> egy oxigén két széncsoport között. Neve: a két csoportnév + „éter” (dietil-éter, metil-etil-éter); szimmetrikus és vegyes éterek különböznek. A dietil-étert etanolból állítják elő tömény kénsav jelenlétében, kb. 140 °C-on:</p>
        <div class="formula-block">2 C<sub>2</sub>H<sub>5</sub>OH → C<sub>2</sub>H<sub>5</sub>–O–C<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O<br>(tömény H₂SO₄, 140 °C)</div>
        <p>Magasabb hőmérsékleten (kb. 170 °C) <b>vízelimináció</b> történik és etén keletkezik – ez a két út verseng egymással.</p>
        <p>Az éterben nincs O–H kötés, ezért <b>önmagában nem tud hidrogénkötést adni</b>, csak elfogadni. Forráspontja ezért jóval alacsonyabb a hasonló moláris tömegű alkoholénál (dietil-éter: 35 °C, bután-1-ol: 118 °C), de valamivel magasabb az azonos méretű alkánénál (bután: −0,5 °C), mert poláris. Vízben korlátozottan oldódik, kiváló apoláris és poláris oldószer, <b>rendkívül gyúlékony</b>, és érzékeny a szerves peroxidok képződésére. Régen altatószerként használták.</p>
        <h4>4. Etanol előállítása és élettani hatása</h4>
        <div class="formula-block">C<sub>2</sub>H<sub>4</sub> + H<sub>2</sub>O → C<sub>2</sub>H<sub>5</sub>OH &nbsp;(H₃PO₄ katalizátor)<br>C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> → 2 C<sub>2</sub>H<sub>5</sub>OH + 2 CO<sub>2</sub> &nbsp;(erjesztés, enzimek)<br>CO + 2 H<sub>2</sub> → CH<sub>3</sub>OH &nbsp;(metanol szintézisgázból)</div>
        <div class="callout"><b>Gyakori hiba:</b> az éterképződést és az észterezést összekeverni. Éter: alkohol + alkohol (vagy alkohol + erős sav, pl. HCl) → R–O–R. Észter: alkohol + karbonsav → R–COO–R′. A két reakcióban a víz mindkét esetben melléktermék, de a kötés más. <b>Mérgezés:</b> a metanol és a glikol mérgező; az etanol oxidációja során keletkező acetaldehid is árt.</div>
      `,
      commonMistakes: [
        { mistake: "A tercier alkoholt is aldehiddé oxidálják.", why: "A tercier alkoholon az OH-t hordozó szénatomhoz nem kapcsolódik hidrogén, ezért szelíd oxidálószerrel nem reagál." },
        { mistake: "Az észterezést teljes átalakulásnak tekintik.", why: "A reakció egyensúlyi; a hozamot felesleges reagenssel vagy a víz eltávolításával növelik." },
        { mistake: "Az étert és az észtert ugyanannak a funkciós csoportnak tartják.", why: "Az éter R–O–R, az észter R–COO–R′; utóbbi tartalmaz karbonilcsoportot is." }
      ],
      summary: [
        "Primer alkohol → aldehid → karbonsav; szekunder → keton; tercier nem oxidálódik szelíd körülmények között.",
        "Észterezés: karbonsav + alkohol ⇌ észter + víz (tömény H₂SO₄, melegítés).",
        "Dietil-éter: 2 etanol → éter + víz, 140 °C, tömény H₂SO₄; 170 °C-on etén képződik.",
        "Az éterek kevésbé polárisak az alkoholoknál, ezért alacsonyabb a forráspontjuk."
      ],
      selfCheck: [
        "Mivé oxidálódik a propán-2-ol?",
        "Miért kell tömény kénsav az észterezéshez?",
        "Melyik magasabb forráspontú: a dietil-éter vagy a bután-1-ol? Indokolj!",
        "Hogyan állítunk elő etanolt eténből és erjesztéssel?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.4.1 és 3.4.2", path: "helyi forrás (2.0: nem mellékelt)", covers: "Alkoholok oxidációja, észteresítése, éterképződés, vízelimináció, előállítás." },
        { label: "Szerves 70–81", path: "helyi forrás (2.0: nem mellékelt)", covers: "Alkoholok reakciói és előállítása, szóbeli összefoglalás." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oxidációs és észterezési egyenletek, éterek tulajdonságai." }
      ]
    },

    {
      id: "oxigen-tartalmu-l3",
      title: "Aldehidek és ketonok – ezüsttükör és Fehling",
      minutes: 26,
      objectives: [
        "Felismerni a formil- és ketocsoportot, elnevezni az egyszerű oxovegyületeket.",
        "Magyarázni az aldehidek és ketonok oxidálhatóságának különbségét.",
        "Felírni és értelmezni az ezüsttükörpróba és a Fehling-reakció egyenletét.",
        "Leírni a karbonilcsoport redukcióját és a formaldehid polimerizációját."
      ],
      prerequisites: ["oxigen-tartalmu-l2 (alkoholok oxidációja)", "kemiai-valtozasok: redoxi egyenletek"],
      html: `
        <p>Az <b>oxovegyületek</b> közös sajátossága a <b>karbonilcsoport</b> (&gt;C=O). Ha a karbonil szénatomhoz egy hidrogén is kapcsolódik, <b>aldehindről</b> van szó (<b>formilcsoport</b>, –CHO, R–CHO); ha két széncsoport, <b>ketonról</b> (<b>ketocsoport</b>, R–CO–R′).</p>
        <table class="mini-table">
          <tr><th>Triviális név</th><th>Szabályos név</th><th>Képlet</th></tr>
          <tr><td>formaldehid</td><td>metanal</td><td>HCHO</td></tr>
          <tr><td>acetaldehid</td><td>etanal</td><td>CH₃CHO</td></tr>
          <tr><td>aceton</td><td>propanon</td><td>(CH₃)₂CO</td></tr>
          <tr><td>benzaldehid</td><td>benzolkarbaldehid</td><td>C₆H₅CHO</td></tr>
          <tr><td>akrolein</td><td>prop-2-enal</td><td>CH₂=CH–CHO</td></tr>
        </table>
        <p>A C=O kötés erősen poláris (az oxigén δ−, a szén δ+), de a molekulában nincs O–H kötés, ezért az oxovegyületek <b>önmaguk nem adnak hidrogénkötést</b>. Forráspontjuk ezért alacsonyabb, mint a megfelelő alkoholénál, de magasabb, mint az éterénél vagy az alkánénál. Az alsó tagok (formaldehid, acetaldehid, aceton) vízben jól oldódnak, mert a karbonil oxigénje hidrogénkötést fogad a víztől.</p>
        <h4>Oxidáció – a megkülönböztetés alapja</h4>
        <div class="step-list">
          <div>1. Az <b>aldehideket</b> már enyhe oxidálószerek is karbonsavvá oxidálják, mert a karbonil szénatomon lévő H könnyen távozik.</div>
          <div>2. A <b>ketonok</b> ellenállnak az enyhe oxidációnak: a karbonil szénatomon nincs hidrogén, a C–C kötés pedig nehezebben törik.</div>
          <div>3. Ezért az aldehid <b>redukálószer</b>, a keton pedig nem reduces a szokásos minőségi próbákban.</div>
        </div>
        <p><b>Ezüsttükörpróba (Tollens-reakció):</b> az ezüst-nitrat ammóniás oldata ([Ag(NH₃)₂]⁺ komplex) az aldehidet karboxiláttá oxidálja, miközben ezüst válik ki. Tiszta kémcsőfalon <b>fénylő ezüstréteg</b> („tükör”) jelenik meg:</p>
        <div class="formula-block">R–CHO + 2 [Ag(NH₃)<sub>2</sub>]⁺ + 3 OH⁻ → R–COO⁻ + 2 Ag↓ + 4 NH<sub>3</sub> + 2 H<sub>2</sub>O</div>
        <p><b>Fehling-próba:</b> lúgos, borkősavas réz(II)-oldat (kék). Az aldehid a Cu²⁺-t <b>vörösesbarna réz(I)-oxidra</b> (Cu₂O) redukálja:</p>
        <div class="formula-block">R–CHO + 2 Cu(OH)<sub>2</sub> + OH⁻ → R–COO⁻ + Cu<sub>2</sub>O↓ + 3 H<sub>2</sub>O<br>egyszerűsítve: R–CHO + 2 Cu(OH)<sub>2</sub> → R–COOH + Cu<sub>2</sub>O↓ + 2 H<sub>2</sub>O</div>
        <p><span class="badge badge-brand">EMELT</span> <b>Emelt szinten túl:</b> a formaldehid különösen erősen redukál, mert a keletkező hangyasav tovább oxidálódhat CO₂-vé. A projektben rendelkezésre álló forrás nem egyértelműsíti a kivált ezüst pontos arányát; a hivatalos követelmény szerint a formaldehid, acetaldehid és aceton oxidálhatóságának különbségét kell ismerni, és az egyenletet acetaldehidre, illetve acetonra fel kell írni.</p>
        <h4>Redukció és más reakciók</h4>
        <div class="formula-block">CH<sub>3</sub>CHO + H<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>OH &nbsp;(Ni katalizátor)<br>(CH<sub>3</sub>)<sub>2</sub>CO + H<sub>2</sub> → (CH<sub>3</sub>)<sub>2</sub>CHOH<br>n HCHO → (–CH<sub>2</sub>–O–)<sub>n</sub> &nbsp;(paraformaldehid)</div>
        <p>A karbonilcsoport <b>addíciós reakciókat</b> is ad: pl. HCN, H₂O, alkoholok (félacetál) kapcsolódnak hozzá. <span class="badge badge-brand">EMELT</span> A formaldehid vizes oldata a <b>formalin</b> (kb. 35–40%), amely tartósítószer és műanyagipari alapanyag; a formaldehid sejtméreg, baktériumölő. Az aceton oldószer, és a cukorbetegség, illetve az alkoholizmus során a vérben megjelenő „ketontestek” egyike.</p>
        <div class="callout"><b>Kísérleti rutin:</b> először ezüsttükör (tiszta kémcső, melegítés), majd Fehling (kék oldat → téglavörös csapadék). A <b>keton mindkettőben negatív</b>. Ha a minta hangyasav, az is ad ezüsttükört – ezért a két próba önmagában nem elég a sav és az aldehid megkülönböztetéséhez: pH-papírt vagy NaHCO₃-oldatot is használj (lásd 4. lecke).</div>
      `,
      commonMistakes: [
        { mistake: "A ketonokról azt állítják, hogy ezüsttükört adnak.", why: "A keton karbonilján nincs hidrogén, ezért enyhe oxidálószerekkel nem reagál; a két próba éppen ezt különbözteti meg." },
        { mistake: "A Fehling-próbában a kék színt tévesztik össze a csapadékkal.", why: "A kék oldat a Cu(II)-tartalom; a pozitív eredmény a vörösesbarna Cu₂O-csapadék." },
        { mistake: "A formalint tiszta formaldehidnek mondják.", why: "A formalin a formaldehid vizes oldata, kb. 35–40%-os, gyakran kis metanollal stabilizálva." }
      ],
      summary: [
        "Aldehid: R–CHO; keton: R–CO–R′; a formilcsoport végen, a ketocsoport a lánc belsejében van.",
        "Az aldehid enyhe oxidálószerrel karbonsavvá alakul, a keton nem – ez a két minőségi próba alapja.",
        "Ezüsttükör: Ag↓ fénylő réteg; Fehling: Cu₂O↓ téglavörös csapadék.",
        "A karbonilcsoport H₂-vel alkohollá redukálódik; a formaldehid polimerizálódhat paraformaldehiddé."
      ],
      selfCheck: [
        "Melyik ad ezüsttükört: az aceton vagy az acetaldehid?",
        "Mi a megfigyelés a Fehling-próbában pozitív esetben?",
        "Miért nincs hidrogénkötés az aceton molekulái között?",
        "Mivé redukálódik a propanon hidrogénezéssel?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.4.3 Oxovegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Oxidáció, redukció, ezüsttükörpróba, Fehling-reakció, paraformaldehid, formalin." },
        { label: "Szerves 70–81", path: "helyi forrás (2.0: nem mellékelt)", covers: "Aldehidek és ketonok szóbeli tételei, reakcióegyenletek." },
        { label: "Kísérletek emelt érettségihez", path: "helyi forrás (2.0: nem mellékelt)", covers: "Ezüsttükör- és Fehling-próba leírása, megfigyelések." }
      ]
    },

    {
      id: "oxigen-tartalmu-l4",
      title: "Karbonsavak, sók, észterek és hidrolízis",
      minutes: 28,
      objectives: [
        "Felismerni a karboxil- és észtercsoportot, megkülönböztetni az acilcsoportot és a savmaradékot.",
        "Indokolni a karbonsavak savasságát és dimerizációját.",
        "Felírni a savak, sók és észterek képződésének egyenleteit.",
        "Kidolgozott példán számolni észterezési és hidrolízisi feladatot."
      ],
      prerequisites: ["oxigen-tartalmu-l2 (észterezés)", "oxigen-tartalmu-l1 (savassági sor)", "ph: gyenge savak, sók kémhatása"],
      html: `
        <p>A <b>karbonsavakban</b> a hidroxilcsoport karbonilcsoporthoz kapcsolódik: ez az <b>egyszerű funkciós csoportokból származtatott összetett karboxilcsoport</b>, –COOH. Telített, nyílt láncú monokarbonsavak általános képlete:</p>
        <div class="formula-block">C<sub>n</sub>H<sub>2n+1</sub>COOH &nbsp;&nbsp; (vagy C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub>, n ≥ 0)</div>
        <p><b>Acilcsoport</b>: R–CO– (a sav OH nélküli része). <b>Savmaradék</b>: R–COO⁻ (a sav H nélküli része). A hangyasav acilcsoportja <b>formil</b> (HCO–), savmaradéka <b>formiát</b> (HCOO⁻); az ecetsavé <b>acetil</b> (CH₃CO–), illetve <b>acetát</b> (CH₃COO⁻).</p>
        <table class="mini-table">
          <tr><th>Triviális név</th><th>Szabályos név</th><th>Képlet</th><th>Megjegyzés</th></tr>
          <tr><td>hangyasav</td><td>metánsav</td><td>HCOOH</td><td>redukáló sav</td></tr>
          <tr><td>ecetsav</td><td>etánsav</td><td>CH₃COOH</td><td>ecet fő alkotója</td></tr>
          <tr><td>vajsav</td><td>butánsav</td><td>C₃H₇COOH</td><td>avadott vaj illata</td></tr>
          <tr><td>palmitinsav</td><td>hexadekánsav</td><td>C₁₅H₃₁COOH</td><td>telített zsírsav</td></tr>
          <tr><td>sztearinsav</td><td>oktadekánsav</td><td>C₁₇H₃₅COOH</td><td>telített zsírsav</td></tr>
          <tr><td>olajsav</td><td>cisz-oktadek-9-énsav</td><td>C₁₇H₃₃COOH</td><td>egyszeresen telítetlen</td></tr>
          <tr><td>oxálsav</td><td>etándisav</td><td>HOOC–COOH</td><td>kétértékű</td></tr>
          <tr><td>benzoesav</td><td>benzolkarbonsav</td><td>C₆H₅COOH</td><td>tartósítószer</td></tr>
          <tr><td>tereftálsav</td><td>benzol-1,4-dikarbonsav</td><td>C₆H₄(COOH)₂</td><td>PET alapanyaga</td></tr>
        </table>
        <h4>Savasság és dimerizáció</h4>
        <p>A karboxilcsoportban a karbonil vonja az elektronokat, ezért az O–H kötés erősen poláris; a keletkező karboxilátion negatív töltése <b>két oxigénre delokalizálódik</b>, ami stabilizálja. Ezért a karbonsavak sokkal erősebb savak, mint az alkoholok és a fenol, de gyengébbek, mint a HCl.</p>
        <div class="formula-block">savi erősség: HCl ≫ HCOOH > CH₃COOH > H₂CO₃ > C₆H₅OH ≫ C₂H₅OH</div>
        <p><span class="badge badge-brand">EMELT</span> <b>Emelt szinten túl:</b> a homológ sorban a savasság kissé csökken (a +I effektusú alkilcsoport növekszik); elektronegatív szubsztituens (pl. Cl) növeli a savasságot. Apoláris oldószerben két karbonsavmolekula <b>két hidrogénkötéssel dimert</b> alkot – ezért rendkívül magas a forráspontjuk a hasonló moláris tömegű észterekhez képest.</p>
        <h4>Jellemző reakciók</h4>
        <div class="formula-block">2 CH₃COOH + 2 Na → 2 CH₃COONa + H<sub>2</sub>↑<br>CH₃COOH + NaOH → CH₃COONa + H<sub>2</sub>O<br>CH₃COOH + NaHCO<sub>3</sub> → CH₃COONa + CO<sub>2</sub>↑ + H<sub>2</sub>O<br>CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH <span>⇌</span> CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O</div>
        <p>A <b>NaHCO₃-tal való CO₂-fejlődés</b> a karbonsavak klasszikus kimutatása: a fenol és az alkohol ilyenkor nem reagál. A karbonsavak sói (nátrium-acetát, nátrium-benzoát) ionvegyületek, szilárdak, vízben oldódnak; a gyenge sav és erős bázis sója lúgos kémhatású (hidrolízis, lásd <a href="#/tananyag/ph">pH</a>). A szappan is ilyen só.</p>
        <p><b>A hangyasav kivételes:</b> redukáló sajátossága van, ezért ezüsttükört ad és elszínteleníti a brómos vizet:</p>
        <div class="formula-block">HCOOH + Br<sub>2</sub> → CO<sub>2</sub>↑ + 2 HBr<br>HCOOH + 2 [Ag(NH<sub>3</sub>)<sub>2</sub>]⁺ + 2 OH⁻ → CO<sub>2</sub> + 2 Ag↓ + 4 NH<sub>3</sub> + 2 H<sub>2</sub>O</div>
        <h4>Egyéb funkciós csoportot tartalmazó karbonsavak</h4>
        <p><b>Tejsav</b> (2-hidroxipropánsav, CH₃CH(OH)COOH), <b>borkősav</b>, <b>citromsav</b>, <b>szalicilsav</b>, <b>piroszőlősav</b>. Szent-Györgyi Albert magyar Nobel-díjas tudós a borkősav és a C-vitamin kutatásával, illetve a citromsavciklusban betöltött szerepével kapcsolatban szerzett elismerést; munkássága a 6. leckében is előkerül.</p>
        <h4>Kidolgozott észterezési feladat</h4>
        <div class="step-list">
          <div>1. Adatok: 0,20 mol ecetsav + 0,30 mol etanol, tömény H₂SO₄, melegítés.</div>
          <div>2. Összefüggés: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O, mólarány 1 : 1 : 1.</div>
          <div>3. Rendezés: a korlátozó reagens az ecetsav (0,20 mol &lt; 0,30 mol).</div>
          <div>4. Behelyettesítés: n(észter)<sub>elméleti</sub> = 0,20 mol; M(C₄H₈O₂) = 4·12,01 + 8·1,01 + 2·16,00 = 88,12 g/mol.</div>
          <div>5. Mértékegység: m = n · M = 0,20 mol · 88,12 g/mol = 17,6 g.</div>
          <div>6. Kerekítés és értelmezés: 17,6 g etil-acetát az <b>elméleti maximum</b>; mivel az reakció egyensúlyi, a tényleges tömeg ennél kisebb, hacsak nem távolítjuk el a vizet vagy nem használunk felesleges etanolt.</div>
        </div>
        <h4>Hidrolízis és lúgos hidrolízis</h4>
        <p>Az észter vizes hidrolízise az észterezés visszafordítása (savkatalizátorral, egyensúlyi). <b>Lúgos hidrolíziskor</b> a keletkező karbonsavat a lúg azonnal sóvá alakítja, így a reakció <b>teljessé válik</b>:</p>
        <div class="formula-block">CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O <span>⇌</span> CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH &nbsp;(H⁺)<br>CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + NaOH → CH<sub>3</sub>COONa + C<sub>2</sub>H<sub>5</sub>OH &nbsp;(teljes)</div>
        <p><b>Kidolgozott hidrolízisi példa:</b> 0,10 mol etil-acetátot 0,15 mol NaOH-oldattal melegítünk. 1. Adatok: n(észter) = 0,10 mol, n(NaOH) = 0,15 mol. 2. Összefüggés: 1 mol észter 1 mol NaOH-t fogyaszt. 3. Rendezés: az észter a korlátozó, NaOH feleslegben van (0,05 mol marad). 4. Behelyettesítés: n(nátrium-acetát) = 0,10 mol, n(etanol) = 0,10 mol. 5. Mértékegység: M(CH₃COONa) = 82,03 g/mol → m = 8,2 g; M(C₂H₅OH) = 46,07 g/mol → m = 4,6 g. 6. Értelmezés: a lúgos hidrolízis teljes, ezért nem egyensúlyi hozammal, hanem a korlátozó reagens alapján számolunk.</p>
        <div class="callout"><b>Gyakori hiba:</b> a savas és lúgos hidrolízist azonosnak tartani. Előbbi reverzibilis, utóbbi a sóképzés miatt irreverzibilis. Ugyancsak hiba azt hinni, hogy az észter hidrolízisekor „karbonsav keletkezik” lúgban – ott <b>karbonsavas só</b> keletkezik.</div>
      `,
      commonMistakes: [
        { mistake: "A karbonsavat erősebbnek tartják a HCl-nél.", why: "A HCl erős sav, teljesen disszociál; az ecetsav gyenge sav, disszociációja részleges és egyensúlyi." },
        { mistake: "A lúgos hidrolízist egyensúlyiként kezelik.", why: "A keletkező karbonsavat a lúg sóvá alakítja, ez a lépés kivonja a terméket az egyensúlyból, így a reakció teljes." },
        { mistake: "Az acilcsoportot és a savmaradékot felcserélik.", why: "Acil = RCO– (OH nélkül), savmaradék = RCOO⁻ (H nélkül, negatív töltéssel)." }
      ],
      summary: [
        "Karboxilcsoport: –COOH; savmaradék: RCOO⁻; acilcsoport: RCO–.",
        "Savasság: HCl ≫ karbonsav > szénsav > fenol ≫ alkohol; NaHCO₃-tal csak a karbonsav fejleszt CO₂-t.",
        "Észterezés: sav + alkohol ⇌ észter + víz; lúgos hidrolízis: észter + NaOH → só + alkohol (teljes).",
        "A karbonsavak dimerizációja és a hangyasav redukáló hatása emelt szinten kiemelt."
      ],
      selfCheck: [
        "Mi a különbség az acetilcsoport és az acetátion között?",
        "Melyik sav fejleszt CO₂-t NaHCO₃-oldattal: a fenol vagy az ecetsav?",
        "Miért teljes a lúgos hidrolízis, míg a savas hidrolízis egyensúlyi?",
        "Mennyi etil-acetát keletkezik elméletileg 0,10 mol ecetsavból felesleges etanollal?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.4.4 Karbonsavak és 3.4.5 Észterek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Savasság, sóképzés, acilcsoport, hangyasav redukciója, észterezés, hidrolízis." },
        { label: "Dunkel Petra – Oxigentartalmú vegyületek", path: "helyi forrás (2.0: nem mellékelt)", covers: "Karbonsavak és észterek egyenletei, összehasonlító tulajdonságok." },
        { label: "Szerves 82–86", path: "helyi forrás (2.0: nem mellékelt)", covers: "Karbonsav-származékok, észterek hidrolízise, szóbeli példák." }
      ]
    },

    {
      id: "oxigen-tartalmu-l5",
      title: "Zsírok, olajok, szappanosítás és emulzió",
      minutes: 23,
      objectives: [
        "Felismerni a glicerideket és felírni egy tetszőleges glicerid képletét.",
        "Magyarázni a zsírok és olajok halmazállapotának különbségét a telítettség alapján.",
        "Felírni a lúgos hidrolízis egyenletét és leírni a szappan tisztító hatását.",
        "Összekapcsolni az emulzió fogalmát a kolloidok témakörével."
      ],
      prerequisites: ["oxigen-tartalmu-l4 (észterek, hidrolízis)", "anyagi-halmazok: emulzió, kolloid"],
      html: `
        <p>A <b>zsírok és olajok</b> a glicerin és magasabb rendű zsírsavak <b>triészterei</b> (trigliceridek). A glicerin három OH-csoportja mindegyikét észteresíti egy-egy zsírsavval:</p>
        <div class="formula-block">CH<sub>2</sub>–O–CO–R<sub>1</sub><br>│<br>CH–O–CO–R<sub>2</sub><br>│<br>CH<sub>2</sub>–O–CO–R<sub>3</sub></div>
        <p>Ha a három zsírsavmaradék azonos, <b>egyszerű gliceridről</b> (pl. trisztearin), ha különböző, <b>vegyes gliceridről</b> beszélünk. A zsírsavak lehetnek telítettek (palmitinsav, sztearinsav) vagy telítetlenek (olajsav, linolsav).</p>
        <h4>Zsír vagy olaj?</h4>
        <div class="step-list">
          <div>1. Telített zsírsavakból álló glicerid: a láncok egyenesek, szorosan illeszkednek → erős diszperziós vonzás → <b>magas olvadáspont, szilárd zsír</b> (pl. disznózsír, vaj).</div>
          <div>2. Telítetlen (cisz kettős kötésű) zsírsavakból álló glicerid: a lánc „megtörik”, nem tudnak szorosan pakolni → <b>alacsony olvadáspont, folyékony olaj</b> (pl. napraforgóolaj, olívaolaj).</div>
          <div>3. Minél több a kettős kötés, annál alacsonyabb az olvadáspont. Ezt a telítetlenséget brómos vízzel vagy jódoldattal (jódszám) lehet kimutatni: a szín eltűnik, mert a kettős kötések addícionálják a halogént.</div>
        </div>
        <p>A gliceridek apolárisak, vízben oldhatatlanok, szerves oldószerekben oldódnak. Biológiai szerepük: <b>energiatárolás</b> (kb. 38 kJ/g), a sejthártya felépítése (foszfolipidek), a zsíroldható vitaminok (A, D, E, K) hordozása. Szobahőmérsékleten a zsír oxidációval (avadás) romlik.</p>
        <h4>Szappanosítás – lúgos hidrolízis</h4>
        <div class="formula-block">C<sub>3</sub>H<sub>5</sub>(OOCC<sub>17</sub>H<sub>35</sub>)<sub>3</sub> + 3 NaOH → C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub> + 3 C<sub>17</sub>H<sub>35</sub>COONa<br>trisztearin + nátrium-hidroxid → glicerin + nátrium-sztearát (szappan)</div>
        <p>A reakció a 4. leckében tanult észter-hidrolízis speciális esete: a lúg a keletkező zsírsavat azonnal sóvá alakítja, ezért a folyamat teljes. A <b>szappan</b> a zsírsav nátrium- vagy káliumsója. Molekulája <b>amfipatikus</b>: hosszú apoláris hidrofób farok + poláris, hidrofil COO⁻Na⁺ fej.</p>
        <div class="step-list">
          <div>1. A szappan molekulái vízben <b>micellákat</b> alkotnak: a hidrofób farkak befelé, a hidrofil fejek kifelé néznek.</div>
          <div>2. A zsír-, olaj- és koromrészecskék a micella belsejébe kerülnek.</div>
          <div>3. A micellák kívülről vízoldhatók, így a szennyeződés <b>emulgálódik</b> és leöblíthető.</div>
          <div>4. Kemény vízben a Ca²⁺ és Mg²⁺ ionok oldhatatlan kalcium-, illetve magnézium-szappant képeznek („szappanhártya”); a modern mosószerek szintetikus szulfátészterek, amelyek erre nem érzékenyek.</div>
        </div>
        <p>Az <a href="#/tananyag/anyagi-halmazok">emulzió</a> két egymással nem elegyedő folyadék (pl. olaj és víz) diszperz rendszere, amelyet emulgátor (pl. szappan, lecitin, tojássárgája) stabilizál. A majonéz, a vaj és a tejszín is emulzió.</p>
        <h4>Szervetlen savak észterei</h4>
        <p>A <b>nitroglicerin</b> (glicerin-trinitrát) erős robbanóanyag és egyben érgörcsoldó gyógyszer – Alfred Nobel dinamitja is erre épült. A <b>szulfátészterek</b> (pl. nátrium-lauril-szulfát) mosószerek, a <b>foszfátészterek</b> pedig a nukleinsavak vázának és az ATP-nak alkotói (<a href="#/tananyag/nukleinsavak">nukleinsavak</a>).</p>
        <div class="callout"><b>Gyakori hiba:</b> „a zsír és az olaj különböző vegyületek”. Valójában mindkettő glicerid; a különbség a zsírsavmaradékok telítettségéből, így a halmazállapotból ered. A másik hiba: a szappant „zsírnak” mondani – a szappan a zsírsav <b>sója</b>, ionos vegyület.</div>
      `,
      commonMistakes: [
        { mistake: "Az olajat és a zsírt külön vegyületcsoportnak tartják.", why: "Mindkettő triglicerid; a halmazállapotot a telítetlen, cisz kettős kötések aránya határozza meg." },
        { mistake: "A szappanosítást savas hidrolízisnek írják le.", why: "A szappanosítás lúgos hidrolízis: NaOH-tal vagy KOH-val, a termék karbonsavas só (szappan)." },
        { mistake: "A szappan hidrofób részét tévesztik össze a hidrofil fejjel.", why: "A hosszú szénlánc hidrofób, a –COO⁻ csoport hidrofil; a micella éppen ettől képes oldani a zsírt." }
      ],
      summary: [
        "Zsírok és olajok: a glicerin triészterei (trigliceridek).",
        "Telített maradékok → szilárd zsír; cisz telítetlenek → folyékony olaj.",
        "Szappanosítás: triglicerid + 3 NaOH → glicerin + 3 zsírsavas só; teljes reakció.",
        "A szappan micellákat alkot; a kemény víz Ca²⁺/Mg²⁺ ionjai oldhatatlan szappant képeznek."
      ],
      selfCheck: [
        "Mi a különbség a trisztearin és a triolein között?",
        "Miért oldódik jobban a napraforgóolaj a brómos vízben?",
        "Írd fel a trisztearin lúgos hidrolízisének egyenletét!",
        "Mi történik a szappannal kemény vízben?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.4.5 Zsírok, olajok (gliceridek)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Szerkezet, halmazállapot, lúgos hidrolízis, telítetlenség kimutatása, szervetlen-sav-észterek." },
        { label: "Szerves 82–86", path: "helyi forrás (2.0: nem mellékelt)", covers: "Zsírok, olajok, szappanosítás, emulzió." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Gliceridek szerkezete, szappan micellái, nitroglicerin." }
      ]
    },

    {
      id: "oxigen-tartalmu-l6",
      title: "Biokémiai vonatkozások és összetett felismerés",
      minutes: 20,
      objectives: [
        "Leírni az etanol és a tejsav keletkezését és élettani hatását.",
        "Azonosítani a zsírsavak biológiai szerepét.",
        "Összeállítani egy több lépéses felismerési folyamatot ismeretlen oxigéntartalmú vegyületre.",
        "Összekapcsolni a funkciós csoportokat egy összetett szintézisfeladatban."
      ],
      prerequisites: ["oxigen-tartalmu-l1…l5", "szerves-alapok: reakciótípusok"],
      html: `
        <h4>Etanol a biológiában és a mindennapokban</h4>
        <p>Az etanol élesztő enzimeinek hatására glükózból keletkezik:</p>
        <div class="formula-block">C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> → 2 C<sub>2</sub>H<sub>5</sub>OH + 2 CO<sub>2</sub>↑</div>
        <p>A szervezetben az alkohol dehydrogenáz (ADH) acetaldehiddé, majd acetaldehid-dehidrogenáz (ALDH) ecetsavvá oxidálja. Az <b>acetaldehid mérgező</b>; a metanol anyagcseréje során formaldehid és hangyasav keletkezik, ezért a metanolmérgezés vakságot és halált okozhat. A glikol (etilén-glikol) szintén erősen mérgező, fagyálló folyadékok alkotója. <span class="badge badge-brand">EMELT</span> Emelt szinten túl: a diszulfiram (Antabuse) az ALDH-t gátolja, így az acetaldehid felhalmozódik – ezt a drogterápiában használják.</p>
        <h4>Tejsav és más hidroxikarbonsavak</h4>
        <div class="formula-block">C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> → 2 CH<sub>3</sub>CH(OH)COOH<br>glükóz → tejsav (2-hidroxipropánsav)</div>
        <p>A tejsav izommunka közben, valamint joghurt, savanyú káposzta és kovász erjesztésekor keletkezik. A <b>borkősav</b>, <b>citromsav</b>, <b>szalicilsav</b> és <b>piroszőlősav</b> szintén több funkciós csoportot tartalmazó karbonsavak. Szent-Györgyi Albert (magyar Nobel-díjas, 1937) a C-vitamin izolálásával és a citromsavciklus kutatásával vált híressé.</p>
        <h4>Zsírsavak az élő szervezetben</h4>
        <p>A zsírsavak energiát szolgáltatnak (β-oxidációval acetil-CoA-t adnak), a sejtmembrán foszfolipidjeinek építőkövei, és számos szabályozó molekula (pl. eikozanoidok) prekurzorai. Az <b>esszenciális zsírsavakat</b> (pl. linolsav, α-linolinolajsav) az ember nem tudja előállítani, ezért táplálékkal kell bevenni.</p>
        <h4>Összetett felismerés – döntési fa</h4>
        <div class="step-list">
          <div>1. Vízoldhatóság és illat: kis molekulájú alkoholok, savak, aldehidek oldódnak; a hosszú láncúak és a gliceridek nem.</div>
          <div>2. pH-papír / indikátor: savas kémhatás → karbonsav (vagy fenol).</div>
          <div>3. NaHCO₃-oldat: CO₂-fejlődés → <b>karbonsav</b>; nincs CO₂, de NaOH-tal só képződik → <b>fenol</b>; egyik sem → <b>alkohol</b>.</div>
          <div>4. Ezüsttükör / Fehling: pozitív → <b>aldehid</b> (vagy hangyasav!). Negatív → keton, alkohol, észter.</div>
          <div>5. Észterszag melegítéssel alkohollal + tömény H₂SO₄val, illetve hidrolízis NaOH-val: észterre utal.</div>
          <div>6. Brómos víz: telítetlen zsírsav vagy olaj elszínteleníti; a fenol fehér csapadékot (tribromofenolt) ad.</div>
        </div>
        <h4>Összetett szintézis – etanolból etil-acetát</h4>
        <div class="step-list">
          <div>1. C<sub>2</sub>H<sub>5</sub>OH + [O] → CH<sub>3</sub>CHO + H<sub>2</sub>O (primer alkohol → aldehid).</div>
          <div>2. CH<sub>3</sub>CHO + [O] → CH<sub>3</sub>COOH (aldehid → karbonsav).</div>
          <div>3. CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH ⇌ CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O (észterezés, tömény H₂SO₄).</div>
          <div>4. Az így kapott észter NaOH-val hidrolizálható: CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + NaOH → CH<sub>3</sub>COONa + C<sub>2</sub>H<sub>5</sub>OH. A két lépés együtt az alkoholt „körbejáratja”.</div>
        </div>
        <div class="callout"><b>Vizsgacsapda:</b> a hangyasav <em>egyszerre</em> karbonsav <em>és</em> redukálószer, ezért NaHCO₃-tal CO₂-t ad <em>és</em> ezüsttükört is. Ha csak az ezüsttükört nézed, tévesen aldehidnek minősíted. <span class="badge badge-brand">EMELT</span> Ugyanígy a glükóz is ad ezüsttükört – a <a href="#/tananyag/szenhidratok">szénhidrátok</a> témájában ennek külön magyarázata van.</div>
      `,
      commonMistakes: [
        { mistake: "A hangyasavat pusztán az ezüsttükör alapján aldehidnek mondják.", why: "A hangyasav COOH-csoportot tartalmaz, de H–CO– szerkezete miatt redukál; NaHCO₃-tal CO₂-t fejleszt, ami megkülönbözteti." },
        { mistake: "A tejsavat egyszerű karbonsavnak tartják.", why: "A tejsav OH- és COOH-csoportot is tartalmaz, tehát bifunkciós hidroxikarbonsav." },
        { mistake: "A metanolmérgezést az etanolhoz hasonlóan értékelik.", why: "A metanol oxidációja formaldehidet és hangyasavat ad, amelyek sokkal mérgezőbbek az acetaldehidnél." }
      ],
      summary: [
        "Etanol erjesztéssel és etén hidratálásával állítható elő; anyagcseréje acetaldehiden át ecetsavhoz vezet.",
        "Tejsav, borkősav, citromsav: több funkciós csoportot tartalmazó karbonsavak; Szent-Györgyi Albert Nobel-díjas kutató.",
        "A felismerés sorrendje: oldhatóság → pH → NaHCO₃ → ezüsttükör/Fehling → észteresítés/hidrolízis → brómos víz.",
        "A hangyasav és a redukáló cukrok hamis pozitívot adhatnak az ezüsttükörpróbában."
      ],
      selfCheck: [
        "Melyik anyag ad egyszerre CO₂-t NaHCO₃-tal és ezüsttükört is?",
        "Hogyan különbözik a tejsav az ecetsavtól?",
        "Miért mérgezőbb a metanol az etanolnál?",
        "Milyen sorrendben vizsgálsz egy ismeretlen szerves mintát?"
      ],
      sources: [
        { label: "Hivatalos követelmény – 3.4.4.1, 3.4.5.2 és „Egyéb”", path: "helyi forrás (2.0: nem mellékelt)", covers: "Biokémiai vonatkozások, tejsav, Szent-Györgyi, mindennapi jelenségek értelmezése." },
        { label: "Szerves 82–86", path: "helyi forrás (2.0: nem mellékelt)", covers: "Élelmiszer-kémia, erjesztés, gyakorlati felismerés." },
        { label: "Szerves kémia tankönyv", path: "helyi forrás (2.0: nem mellékelt)", covers: "Etanol, tejsav, zsírsavak biológiai szerepe." }
      ]
    }
  ],

  examTips: [
    "Minden „miért magas a forráspont?” kérdésnél keresd az OH-csoportot: van-e hidrogénkötés, és hány szénatom van a hidrofób láncban.",
    "A savassági sort ilyenkor érdemes egy csoportba tanulni: HCl ≫ karbonsav > szénsav > fenol ≫ alkohol.",
    "NaHCO₃-tal csak a karbonsav fejleszt CO₂-t – ez a legbiztosabb gyors teszt sav és fenol megkülönböztetésére.",
    "Ezüsttükör és Fehling: aldehid igen, keton nem – DE a hangyasav és a redukáló cukrok is pozitívok.",
    "Az észterezés ⇌, a lúgos hidrolízis →: a nyíl iránya és a katalizátor (tömény H₂SO₄, illetve NaOH) mindig szerepeljen a válaszban.",
    "Számításnál először rendezd a reakcióegyenletet, és jelöld ki a korlátozó reagenset; az egyensúlyi reakciónál ne felejtsd, hogy az elméleti tömeg felső határ.",
    "Zsíroknál a halmazállapotot mindig a telítettséggel indokoljd: cisz kettős kötés → görbe lánc → gyengébb pakolás → alacsonyabb olvadáspont.",
    "Összetett feladatnál írd le a döntési fát lépésről lépésre; a pontszámot a megfigyelés és a következtetés összekapcsolása adja."
  ],

  keyTerms: [
    { term: "hidroxilcsoport", def: "Az –OH funkciós csoport; alkoholokban és karbonsavakban fordul elő, hidrogénkötést ad és fogad." },
    { term: "alkohol", def: "Olyan vegyület, amelyben az –OH csoport telített szénatomhoz kapcsolódik; telített nyílt láncú egyértékű esetben CₙH₂ₙ₊₁OH." },
    { term: "fenol", def: "C₆H₅OH, aromás gyűrűhöz közvetlenül kapcsolódó hidroxilcsoporttal; erősebb sav az etanolnál, gyengébb a szénsavnál." },
    { term: "étercsoport", def: "Az R–O–R′ kapcsolás; poláris, de hidrogénkötés-adó csoport nélkül, ezért alacsonyabb forráspontú, mint az alkohol." },
    { term: "aldehid", def: "R–CHO vegyület, amelyben a karbonil szénatomhoz hidrogén kapcsolódik; enyhe oxidálószerrel karbonsavvá alakul." },
    { term: "keton", def: "R–CO–R′ vegyület; karbonilja a lánc belsejében van, ezért enyhe oxidálószerekkel nem reagál." },
    { term: "ezüsttükörpróba", def: "Ammóniás ezüst-nitratorszerrel végzett minőségi próba: aldehid hatására fénylő ezüst réteg válik ki." },
    { term: "Fehling-próba", def: "Lúgos réz(II)-oldat aldehid hatására vörösesbarna Cu₂O-csapadékot ad; keton negatív." },
    { term: "karboxilcsoport", def: "Az –COOH összetett funkciós csoport; a karbonsavak savasságát a delokalizált karboxilátion okozza." },
    { term: "acilcsoport", def: "A karbonsav OH csoport nélküli maradéka, RCO–; az ecetsavé az acetilcsoport." },
    { term: "észter", def: "Karbonsav és alkohol kondenzációjából keletkező R–COO–R′ vegyület; hidrolízissel visszaalakul." },
    { term: "lúgos hidrolízis", def: "Észter + NaOH → karbonsavas só + alkohol; a sóképzés miatt teljes, nem egyensúlyi reakció." },
    { term: "glicerid", def: "A glicerin és zsírsavak triésztere; telítettségétől függően zsír vagy olaj." },
    { term: "szappanosítás", def: "A gliceridek lúgos hidrolízise, amely glicerint és zsírsavas sókat (szappant) eredményez." },
    { term: "emulzió", def: "Két nem elegyedő folyadék diszperz rendszere, amelyet emulgátor (pl. szappan) stabilizál." }
  ],

  flashcards: [
    { id: "oxt-01", q: "Mi az alkoholok általános képlete telített, nyílt láncú, egyértékű esetben?", a: "CₙH₂ₙ₊₁OH, illetve R–OH." },
    { id: "oxt-02", q: "Mi a különbség a primer és a szekunder alkohol között?", a: "A primer alkoholon az OH-t hordozó szénatomhoz egy, a szekunderen két másik szénatom kapcsolódik." },
    { id: "oxt-03", q: "Miért magasabb az etanol forráspontja a dimetil-éterénél?", a: "Az etanolban van O–H kötés, ezért molekulái hidrogénkötést alkotnak; az éterben nincs O–H." },
    { id: "oxt-04", q: "Melyik oldódik jobban vízben: az etanol vagy az oktán-1-ol?", a: "Az etanol, mert a rövid szénlánc mellett az OH-csoport hidrogénkötései dominálnak." },
    { id: "oxt-05", q: "Mivel reagál a fenol, amivel az etanol nem?", a: "NaOH-tal: C₆H₅OH + NaOH → C₆H₅ONa + H₂O. NaHCO₃-tal viszont egyik sem fejleszt CO₂-t (csak a karbonsav)." },
    { id: "oxt-06", q: "Mivé oxidálódik a propán-2-ol?", a: "Acetonná (propanon), mert szekunder alkohol." },
    { id: "oxt-07", q: "Mivé oxidálódik a tercier butanol?", a: "Szelíd körülmények között nem oxidálódik, mert az OH-szénatomon nincs hidrogén." },
    { id: "oxt-08", q: "Írd fel az etanol és az ecetsav észterezését!", a: "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O, tömény H₂SO₄, melegítés; az reakció egyensúlyi." },
    { id: "oxt-09", q: "Hogyan keletkezik a dietil-éter?", a: "2 C₂H₅OH → C₂H₅OC₂H₅ + H₂O, tömény H₂SO₄, kb. 140 °C." },
    { id: "oxt-10", q: "Mi a formilcsoport?", a: "Az –CHO csoport: karbonil + hidrogén; aldehidekben fordul elő, a lánc végén." },
    { id: "oxt-11", q: "Mi a különbség az ezüsttükör és a Fehling-próba megfigyelésében?", a: "Ezüsttükör: fénylő Ag-réteg. Fehling: vörösesbarna Cu₂O-csapadék a kék oldatban." },
    { id: "oxt-12", q: "Melyik karbonsav ad ezüsttükört?", a: "A hangyasav (HCOOH), mert redukáló sajátossága van; CO₂-vé oxidálódik." },
    { id: "oxt-13", q: "Miért erősebb sav az ecetsav az etanolnál?", a: "A karboxilátion negatív töltése két oxigénre delokalizálódik, így stabil; az etoxid-ion nem." },
    { id: "oxt-14", q: "Mi a savmaradék és mi az acilcsoport?", a: "Savmaradék: RCOO⁻ (H nélkül); acilcsoport: RCO– (OH nélkül). Ecetsavnál: acetát, illetve acetil." },
    { id: "oxt-15", q: "Mi történik etil-acetát és NaOH oldat melegítésekor?", a: "Teljes lúgos hidrolízis: CH₃COONa + C₂H₅OH keletkezik." },
    { id: "oxt-16", q: "Mi a glicerid?", a: "A glicerin triésztere magasabb zsírsavakkal; telített maradékokkal zsír, telítetlenekkel olaj." },
    { id: "oxt-17", q: "Mi a szappan tisztító hatásának lényege?", a: "Amfipatikus molekulái micellákat alkotnak, a zsírt emulgálják, így vízzel leöblíthető." },
    { id: "oxt-18", q: "Miért ad hamis pozitív ezüsttükört a glükóz?", a: "Mert nyílt láncú formájában aldehidcsoportot tartalmaz, tehát redukálószer." }
  ],

  experiments: [
    {
      id: "oxt-exp1",
      title: "Ezüsttükörpróba – aldehid kimutatása",
      goal: "Annak igazolása, hogy az acetaldehid redukálja az ezüst(I)-komplexet, az aceton pedig nem.",
      tools: "Tiszta kémcsövek, 0,1 M AgNO₃-oldat, 1 M ammóniaoldat, 0,1 M NaOH, acetaldehid- és acetonoldat, vízfürdő.",
      steps: [
        "Egy tiszta kémcsőbe 1 cm³ AgNO₃-oldatot teszünk, és cseppenként ammóniát adunk hozzá, amíg a barna Ag₂O-csapadék fel nem oldódik.",
        "Hozzáadunk néhány csepp NaOH-oldatot, majd 2–3 csepp acetaldehid-oldatot.",
        "A kémcsövet meleg vízfürdőbe tesszük, és nem mozgatjuk.",
        "Párhuzamosan ugyanezt acetonoldattal is elvégezzük."
      ],
      observation: "Az acetaldehides kémcső falán fénylő ezüstréteg (tükör) jelenik meg; az acetonos kémcsőben nincs változás.",
      explanation: "Az aldehid karbonsavvá oxidálódik, az Ag⁺ ion pedig fémezüstté redukálódik. A ketonnak nincs hidrogénje a karbonil szénatomon, ezért nem redukál.",
      equation: "R–CHO + 2 [Ag(NH₃)₂]⁺ + 3 OH⁻ → R–COO⁻ + 2 Ag↓ + 4 NH₃ + 2 H₂O",
      variables: "Függő változó: a vizsgált vegyület (aldehid vs. keton); mért eredmény: ezüstcsapadék megjelenése.",
      control: "Ugyanaz a reagens vakpróbával (desztillált vízzel) és acetonnal – negatív kontroll.",
      level: "labor",
      reqLink: "3.4.3 Oxovegyületek – ezüsttükörpróba",
      safety: "A Tollens-reagens ammóniát és ezüstöt tartalmaz: csak tanár felügyeletével, fülke közelében dolgozzunk. A kémcsövet ne hagyjuk állni, mert a száradó ezüst-ammónia maradék robbanásveszélyes lehet; a hulladékot azonnal öblítsük le és gyűjtsük. Otthon NEM végezhető.",
      video: { search: "ezüsttükörpróba acetaldehid kísérlet" }
    },
    {
      id: "oxt-exp2",
      title: "Fehling-próba – aldehid és keton megkülönböztetése",
      goal: "A redukáló aldehid kimutatása réz(II)-komplexszel, összehasonlítva a ketonnal.",
      tools: "Kémcsövek, Fehling-oldat A (CuSO₄) és B (borkősavas NaOH), acetaldehid-, glükóz- és acetonoldat, vízfürdő.",
      steps: [
        "Két kémcsőben 1–1 cm³ Fehling A és B oldatot összekeverünk (mélykék oldat).",
        "Az egyikhez acetaldehid-oldatot, a másikhoz acetonoldatot adunk; egy harmadik kémcsőben glükózt is vizsgálunk.",
        "A kémcsöket forró vízfürdőbe tesszük 2–3 percre.",
        "Összehasonlítjuk a szín és a csapadék megjelenését."
      ],
      observation: "Az acetaldehides és a glükózos kémcsőben vörösesbarna Cu₂O-csapadék jelenik meg; az acetonos kémcső kék marad.",
      explanation: "Az aldehid és a redukáló cukor a Cu²⁺-t Cu⁺-re redukálja, amely oxid formájában kicsapódik. A keton nem redukál.",
      equation: "R–CHO + 2 Cu(OH)₂ + OH⁻ → R–COO⁻ + Cu₂O↓ + 3 H₂O",
      variables: "Függő: a minta típusa; mért: csapadék színe és mennyisége.",
      control: "Acetonnal és desztillált vízzel végzett negatív próba.",
      level: "labor",
      reqLink: "3.4.3 Oxovegyületek – Fehling-reakció",
      safety: "Az erősen lúgos rézoldat maró hatású; védőszemüveg és kesztyű szükséges. Melegítéskor ne nézzünk bele a kémcsőbe. Otthon nem végezhető.",
      video: { search: "Fehling próba acetaldehid glükóz kísérlet" }
    },
    {
      id: "oxt-exp3",
      title: "Zsír lúgos hidrolízise és emulzióképzés",
      goal: "A szappanosítás és a szappan emulgáló hatásának szemléltetése.",
      tools: "Növényi olaj, 10%-os NaOH-oldat, etanol, főzőpohár, vízfürdő, keverőpálca, kémcső, víz.",
      steps: [
        "5 cm³ növényi olajat 10 cm³ 10%-os NaOH-oldattal és kevés etanollal összekeverünk.",
        "A keveréket vízfürdőn, folyamatos keverés mellett 10 percig melegítjük.",
        "A keletkezett szappanoldat egy részét kémcsőbe öntjük, hozzáadunk néhány csepp olajat és vizet, majd felrázzuk.",
        "Párhuzamosan ugyanezt szappan nélkül is kipróbáljuk."
      ],
      observation: "A melegítés után homogén, szappanos oldat keletkezik. A szappanos kémcsőben az olaj tartósan eloszlik (emulzió), szappan nélkül gyorsan különválik.",
      explanation: "A NaOH a trigliceridet glicerinre és zsírsavas sókra (szappanra) bontja. A szappan amfipatikus molekulái micellákat alkotnak, amelyek körülveszik az olajcseppeket.",
      equation: "C₃H₅(OOCR)₃ + 3 NaOH → C₃H₅(OH)₃ + 3 RCOONa",
      variables: "Függő: szappan jelenléte; mért: az emulzió stabilitása (fázisok szétválási ideje).",
      control: "Olaj + víz szappan nélkül: gyors fázisszétválás.",
      level: "labor",
      reqLink: "3.4.5 Zsírok, olajok – lúgos hidrolízis",
      safety: "A NaOH-oldat maró, a forró olaj égésveszélyes; védőszemüveg, kesztyű, tanári felügyelet. Otthon nem végezhető maró lúggal.",
      video: { search: "szappanosítás kísérlet olaj NaOH emulzió" }
    }
  ],

  practice: [
    {
      id: "oxt-p01",
      type: "mcq",
      q: "Melyik vegyület tartalmaz hidroxilcsoportot?",
      options: ["Dietil-éter", "Aceton", "Propán-2-ol", "Etil-acetát"],
      correct: 2,
      explain: "A propán-2-olban (CH₃CH(OH)CH₃) van –OH csoport; az éterben R–O–R, az acetonban C=O, az észterben –COO– található.",
      retry: "Nézd meg a funkciós csoportokat: –OH, –O–, >C=O, –COO–."
    },
    {
      id: "oxt-p02",
      type: "mcq",
      q: "Miért magasabb az etanol forráspontja, mint a dimetil-éteré?",
      options: ["Nagyobb a moláris tömege", "Hidrogénkötéseket alkot", "Erősebb sav", "Több kettős kötése van"],
      correct: 1,
      explain: "Mindkettő M = 46 g/mol, de csak az etanolban van O–H kötés, ezért hidrogénkötések is összetartják a molekulákat.",
      retry: "Hasonlítsd össze a moláris tömeget, majd keresd az O–H kötést."
    },
    {
      id: "oxt-p03",
      type: "mcq",
      q: "Melyik anyag ad CO₂-t NaHCO₃-oldattal?",
      options: ["Etanol", "Fenol", "Ecetsav", "Aceton"],
      correct: 2,
      explain: "Csak a karbonsav elég erős ahhoz, hogy a hidrogén-karbonátból szén-dioxidot szabadítson fel; a fenol és az alkohol nem.",
      retry: "Savassági sor: HCl ≫ karbonsav > szénsav > fenol ≫ alkohol."
    },
    {
      id: "oxt-p04",
      type: "numeric",
      q: "Hány gramm ecetsav keletkezik elméletileg 0,25 mol etanol teljes oxidációjakor? (M(ecetsav) = 60,06 g/mol)",
      answer: 15.0,
      unit: "g",
      tolerance: 0.2,
      steps: [
        "Adatok: n(etanol) = 0,25 mol, M(CH₃COOH) = 60,06 g/mol.",
        "Összefüggés: CH₃CH₂OH + 2[O] → CH₃COOH + H₂O, mólarány 1:1.",
        "Rendezés: az oxidálószer feleslegben van, így az etanol a korlátozó reagens.",
        "Behelyettesítés: n(CH₃COOH) = 0,25 mol.",
        "Mértékegység: m = n · M = 0,25 mol · 60,06 g/mol.",
        "Kerekítés: 15,015 g ≈ 15,0 g.",
        "Értelmezés: teljes oxidáció esetén 15,0 g ecetsav; enyhébb oxidálószerrel acetaldehid maradna."
      ],
      explain: "A két lépéses oxidáció végső terméke a karbonsav; a mólarány 1:1, ezért a tömeget a moláris tömeggel szorozzuk.",
      retry: "Először írd fel a két oxidációs lépést, majd szorozd az anyagmennyiséget 60,06 g/mol-lal."
    },
    {
      id: "oxt-p05",
      type: "text",
      q: "Egy ismeretlen, színtelen folyadékról a következőket jegyeztük fel: vízben korlátlanul oldódik, pH-ja semleges, nátriummal hidrogént fejleszt, ezüsttükörpróbát nem ad, tömény kénsavval melegítve gyümölcsillatú anyag keletkezik ecetsavval. Melyik vegyület ez? Indokolj!",
      answer: "Etanol (CH₃CH₂OH). A korlátlan vízoldhatóság és a semleges pH kis molekulájú alkoholra utal; a nátriummal való H₂-fejlődés az O–H csoportot igazolja; az ezüsttükör negatív, tehát nem aldehid; az ecetsavval történő észterezés illékony, gyümölcsillatú etil-acetátot ad.",
      keywords: ["etanol", "hidroxil", "nátrium", "észter", "negatív ezüsttükör"],
      accept: ["etil-alkohol", "borszesz", "CH3CH2OH", "CH₃CH₂OH"],
      explain: "A négy megfigyelés együtt csak az etanolnak felel meg: alkohol, nem aldehid, és észtert képez.",
      retry: "A nátriummal való reakció O–H-t, az észteresítés alkoholt jelent; az ezüsttükör kizárja az aldehidet."
    },
    {
      id: "oxt-p06",
      type: "text",
      qHtml: "<table class='mini-table'><tr><th>Minta</th><th>Ezüsttükör</th><th>Fehling</th><th>NaHCO₃</th></tr><tr><td>A</td><td>fénylő ezüst</td><td>vörös csapadék</td><td>nincs CO₂</td></tr><tr><td>B</td><td>nincs</td><td>nincs</td><td>CO₂-fejlődés</td></tr><tr><td>C</td><td>nincs</td><td>nincs</td><td>nincs CO₂</td></tr><tr><td>D</td><td>fénylő ezüst</td><td>vörös csapadék</td><td>CO₂-fejlődés</td></tr></table>",
      q: "A táblázat négy ismeretlen mintájának vizsgálati eredményei alapján azonosítsd A, B, C és D anyagát! Választhatók: acetaldehid, aceton, ecetsav, hangyasav.",
      answer: "A: acetaldehid (redukál, de nem sav). B: ecetsav (sav, de nem redukál). C: aceton (sem sav, sem redukálószer). D: hangyasav (egyszerre sav és redukálószer).",
      keywords: ["acetaldehid", "ecetsav", "aceton", "hangyasav", "redukál"],
      accept: ["A=etanal", "D=metánsav", "B=etánsav"],
      explain: "A hangyasav kivételes: COOH-csoportja miatt CO₂-t fejleszt, H–CO– része miatt ezüsttükört ad. Ez a leggyakorabb vizsgacsapda.",
      retry: "Nézd a NaHCO₃-oszlopot a savassághoz, az ezüsttükört a redukcióhoz; a hangyasav mindkettőben pozitív."
    },
    {
      id: "oxt-p07",
      type: "mcq",
      q: "Mi keletkezik etil-acetát lúgos hidrolízisekor?",
      options: ["Ecetsav + etanol", "Nátrium-acetát + etanol", "Ecetsav + nátrium-etoxid", "Acetaldehid + nátrium-acetát"],
      correct: 1,
      explain: "A NaOH a keletkező ecetsavat azonnal nátrium-acetáttá alakítja, ezért a reakció teljes: CH₃COONa + C₂H₅OH.",
      retry: "A lúgos hidrolízisben a sav mindig sóként jelenik meg."
    },
    {
      id: "oxt-p08",
      type: "numeric",
      q: "0,20 mol etil-acetátot 0,30 mol NaOH-tal melegítünk. Hány gramm nátrium-acetát keletkezik? (M(CH₃COONa) = 82,03 g/mol)",
      answer: 16.4,
      unit: "g",
      tolerance: 0.3,
      steps: [
        "Adatok: n(észter) = 0,20 mol, n(NaOH) = 0,30 mol, M(CH₃COONa) = 82,03 g/mol.",
        "Összefüggés: CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH (1:1:1:1).",
        "Rendezés: az észter a korlátozó reagens, NaOH feleslegben (0,10 mol marad).",
        "Behelyettesítés: n(CH₃COONa) = 0,20 mol.",
        "Mértékegység: m = 0,20 mol · 82,03 g/mol.",
        "Kerekítés: 16,406 g ≈ 16,4 g.",
        "Értelmezés: mivel a lúgos hidrolízis teljes, a korlátozó reagens alapján számolunk, egyensúlyi hozammal nem."
      ],
      explain: "A lúgos hidrolízis teljes, ezért a termék mennyiségét a korlátozó reagens (észter) határozza meg.",
      retry: "Határozd meg a korlátozó reagenst, és szorozd az anyagmennyiséget a nátrium-acetát moláris tömegével."
    },
    {
      id: "oxt-p09",
      type: "mcq",
      q: "Mi magyarázza a zsírok szilárd és az olajok folyékony halmazállapotát?",
      options: ["A zsírokban több a kettős kötés", "Az olajok molekuláris rácsúak", "A telítetlen láncok görbültsége gyengíti a pakolást", "A zsírok hidrogénkötéseket alkotnak"],
      correct: 2,
      explain: "A cisz kettős kötések megtörik a láncokat, ezért a molekulák nem illeszkednek szorosan, és alacsonyabb az olvadáspont.",
      retry: "Gondolj a cisz kettős kötés térbeli hatására és a diszperziós erőkre."
    },
    {
      id: "oxt-p10",
      type: "text",
      q: "Írd fel a trisztearin (C₃H₅(OOCC₁₇H₃₅)₃) lúgos hidrolízisének egyenletét, és magyarázd meg a szappan tisztító hatását!",
      answer: "C₃H₅(OOCC₁₇H₃₅)₃ + 3 NaOH → C₃H₅(OH)₃ + 3 C₁₇H₃₅COONa. A nátrium-sztearát amfipatikus: hidrofób szénlánca a zsírba, hidrofil –COO⁻Na⁺ feje a vízbe néz. Micellákat alkot, amelyekbe a zsír bezáródik, így az emulgálódva leöblíthető.",
      keywords: ["trisztearin", "NaOH", "glicerin", "nátrium-sztearát", "micella", "emulzió"],
      accept: ["C17H35COONa", "C₁₇H₃₅COONa", "3 NaOH", "hidrofób/hidrofil"],
      explain: "A lúgos hidrolízis teljes, mert a zsírsavat a lúg sóvá alakítja; a szappan micellái teszik lehetővé a zsír eltávolítását.",
      retry: "Három észterkötés van, ezért 3 NaOH kell; a termékek glicerin és három szappanmolekula."
    },
    {
      id: "oxt-p11",
      type: "text",
      q: "Egy hallgató szerint a metanol és az etanol egyaránt biztonságos, mert mindkettő alkohol. Cáfold az állítást a követelmény alapján!",
      answer: "Nem igaz: mind az etanol, mind a metanol mérgező, de a metanol sokkal veszélyesebb. A szervezetben metanolból formaldehid, majd hangyasav keletkezik, amelyek ideg- és látókárosodást, akár halált okozhatnak; ezért a metanol (és a glikol) különösen mérgező. A hivatalos követelmény 3.4.1.1 szerint az etanol és a metanol mérgező hatása, emelt szinten pedig a glikol mérgező hatása is kötelező.",
      keywords: ["metanol", "mérgező", "formaldehid", "hangyasav", "glikol"],
      accept: ["vakság", "látóideg", "etanol is mérgező"],
      explain: "A követelmény külön nevesíti az etanol, metanol és (emelt szinten) a glikol mérgező hatását.",
      retry: "Nézd meg az anyagcsere-termékeket: az etanol acetaldehiden át ecetsavvá, a metanol formaldehiden át hangyasavvá alakul."
    },
    {
      id: "oxt-p12",
      type: "numeric",
      q: "Egy szappanosítási kísérletben 0,050 mol trisztearint teljesen hidrolizálunk. Hány mol NaOH fogy el, és hány mol szappan keletkezik? Add meg a szappan anyagmennyiségét!",
      answer: 0.15,
      unit: "mol",
      tolerance: 0.005,
      steps: [
        "Adatok: n(trisztearin) = 0,050 mol; a triglicerid három észterkötést tartalmaz.",
        "Összefüggés: C₃H₅(OOCR)₃ + 3 NaOH → C₃H₅(OH)₃ + 3 RCOONa.",
        "Rendezés: 1 mol gliceridhez 3 mol NaOH kell, és 3 mol szappan keletkezik.",
        "Behelyettesítés: n(NaOH) = 3 · 0,050 mol; n(szappan) = 3 · 0,050 mol.",
        "Mértékegység: mindkettő mol.",
        "Kerekítés: 0,150 mol, azaz 0,15 mol.",
        "Értelmezés: a három észtercsoport miatt a szappan és a lúg anyagmennyisége is háromszörös a kiinduló zsíré."
      ],
      explain: "A trigliceridben három észterkötés van, ezért háromszörös a NaOH-igény és a szappanmennyiség.",
      retry: "Számold meg a glicerin három OH-csoportját, és emlékezz: mindegyikhez egy NaOH kell."
    },
    {
      id: "oxt-p13",
      type: "text",
      q: "Összetett szintézis: etanolból kiindulva hogyan állítható elő etil-acetát, majd belőle nátrium-acetát? Írd fel a lépéseket a reakciókörülményekkel együtt!",
      answer: "1) CH₃CH₂OH + [O] → CH₃CHO + H₂O (enyhe oxidáció, pl. CuO). 2) CH₃CHO + [O] → CH₃COOH (erősebb oxidáció, pl. KMnO₄). 3) CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (tömény H₂SO₄, melegítés; egyensúlyi). 4) CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH (lúgos hidrolízis, teljes). Az utolsó lépésben visszakapjuk az etanolt.",
      keywords: ["oxidáció", "acetaldehid", "ecetsav", "észterezés", "hidrolízis", "nátrium-acetát"],
      accept: ["K2Cr2O7", "KMnO4", "tömény kénsav", "visszanyerhető etanol"],
      explain: "A feladat a primer alkohol → aldehid → karbonsav → észter → só útvonalat köti össze; a lúgos hidrolízis etanolt regenerál.",
      retry: "Lépésről lépésre: alkohol → aldehid → sav → észter → só; minden lépéshez írd fel a körülményt is."
    }
  ],

  pretest: [
    {
      id: "oxt-pre1",
      type: "mcq",
      q: "Melyik funkciós csoport jellemzi az alkoholokat?",
      options: ["–CHO", "–OH", "–COOH", "–COO–"],
      correct: 1,
      explain: "Az alkoholok funkciós csoportja a hidroxilcsoport, –OH.",
      retry: "Gondolj a víz egyik hidrogénjének széncsoportra való lecserélésére."
    },
    {
      id: "oxt-pre2",
      type: "mcq",
      q: "Melyik reagálna ezüsttükörpróbával?",
      options: ["Aceton", "Etanol", "Acetaldehid", "Etil-acetát"],
      correct: 2,
      explain: "Az acetaldehid aldehid, tehát redukálja az ezüstkomplexet.",
      retry: "Keresd a –CHO csoportot."
    },
    {
      id: "oxt-pre3",
      type: "mcq",
      q: "Mi a karbonsav és az alkohol reakciójának neve?",
      options: ["Addíció", "Észterezés", "Polimerizáció", "Szubsztitúció"],
      correct: 1,
      explain: "A karbonsav és az alkohol észtert és vizet ad: észterezés (kondenzáció).",
      retry: "A termék egy –COO– csoportot tartalmaz."
    },
    {
      id: "oxt-pre4",
      type: "mcq",
      q: "Miért oldódik jobban vízben az etanol, mint a bután-1-ol?",
      options: ["Nagyobb a moláris tömege", "Rövidebb a hidrofób lánca", "Erősebb sav", "Van benne kettős kötés"],
      correct: 1,
      explain: "Mindkettőben egy OH-csoport van, de az etanol hidrofób lánca rövidebb, ezért a hidrogénkötések dominálnak.",
      retry: "Hasonlítsd össze a szénatomszámot."
    },
    {
      id: "oxt-pre5",
      type: "mcq",
      q: "Mi a szappan kémiai jellege?",
      options: ["Karbonsav", "Karbonsav sója", "Észter", "Alkohol"],
      correct: 1,
      explain: "A szappan a magasabb zsírsavak nátrium- vagy káliumsója, amely a gliceridek lúgos hidrolízisekor keletkezik.",
      retry: "A szappanosítás során a zsírsav sóvá alakul."
    }
  ],

  recall: [
    { id: "oxt-r1", lessonId: "oxigen-tartalmu-l1", q: "Mi az alkoholok általános képlete telített, nyílt láncú, egyértékű esetben?", a: "CₙH₂ₙ₊₁OH (R–OH)", accept: ["CnH2n+1OH", "C_nH_2n+1OH", "R-OH", "R–OH"] },
    { id: "oxt-r2", lessonId: "oxigen-tartalmu-l1", q: "Melyik erősebb sav: a fenol vagy az etanol?", a: "A fenol", accept: ["fenol", "C6H5OH", "C₆H₅OH"] },
    { id: "oxt-r3", lessonId: "oxigen-tartalmu-l2", q: "Mivé oxidálódik a primer alkohol két lépésben?", a: "Aldehidden át karbonsavvá", accept: ["aldehid → karbonsav", "RCHO → RCOOH", "etanol → acetaldehid → ecetsav"] },
    { id: "oxt-r4", lessonId: "oxigen-tartalmu-l2", q: "Melyik hőmérsékleten keletkezik dietil-éter etanolból tömény kénsavval?", a: "Kb. 140 °C", accept: ["140 °C", "140C", "140 fok"] },
    { id: "oxt-r5", lessonId: "oxigen-tartalmu-l3", q: "Mi a megfigyelés a Fehling-próba pozitív esetén?", a: "Vörösesbarna Cu₂O-csapadék", accept: ["Cu2O", "Cu₂O", "vörös csapadék", "téglavörös csapadék"] },
    { id: "oxt-r6", lessonId: "oxigen-tartalmu-l4", q: "Melyik karbonsav ad ezüsttükört?", a: "A hangyasav", accept: ["hangyasav", "HCOOH", "metánsav", "HCO₂H"] },
    { id: "oxt-r7", lessonId: "oxigen-tartalmu-l4", q: "Mi keletkezik etil-acetát NaOH-val való hidrolízisekor?", a: "Nátrium-acetát és etanol", accept: ["CH3COONa + C2H5OH", "CH₃COONa + C₂H₅OH", "nátrium-acetát + etanol"] },
    { id: "oxt-r8", lessonId: "oxigen-tartalmu-l5", q: "Mi a triglicerid?", a: "A glicerin és három zsírsav triésztere", accept: ["glicerid", "zsír/olaj", "triglicerid", "glicerin-triészter"] }
  ]
};
