window.KEMIA_CONTENT = window.KEMIA_CONTENT || {};

window.KEMIA_CONTENT["atomszerkezet"] = {
  intro: "Ez a témakör az egész kémia alapja. A vizsgán nem definíciókat kérnek számon, hanem azt, hogy elektronszerkezetből le tudd vezetni a periódusos rendszerbeli helyet, a párosítatlan elektronok számát, az ionizációs energia és az atomméret trendjét. Először a fogalmakat rögzítsd, utána jönnek a trendek és a számítások.",
  meta: {
    level: "emelt",
    estimatedMinutes: 63,
    objectives: [
      "Értelmezd az atom felépítését: a rendszám, a tömegszám és az elektronok számának kapcsolatát semleges atomra és ionra.",
      "Írd fel az első négy periódus elemeinek alapállapotú elektronszerkezetét a három alapszabályt alkalmazva.",
      "Vezesd le a vegyértékelektronok és a párosítatlan elektronok számát az elektronszerkezetből.",
      "Indokolod atomméret, ionizációs energia és elektronegativitás trendjét, beleértve a kivételeket.",
      "Oldj meg izotópos és részecskeszám-számításokat, és értelmezd a kapott értékeket."
    ],
    prerequisites: [
      { id: "anyagi-halmazok", title: "Anyagi halmazok", why: "Az atomok, molekulák és ionok felépítésének áttekintése megkönnyíti az atomszerkezet értelmezését." },
      { id: "anyagmennyiseg", title: "Anyagmennyiség", why: "A relatív atomtömeg izotópokból történő számítása a moláris tömeg fogalmára épül." }
    ],
    overview: [
      "A magban lévő protonok száma (Z) határozza meg az elemet; a neutronok száma izotópot eredményez.",
      "Az elektronok alhéjakat töltenek be: az energiaminimum elve, a Pauli-elv és a Hund-szabály szerint.",
      "A legkülső elektronok száma megadja a periódusos rendszerbeli főcsoportot és a kémiai viselkedést.",
      "A magtöltés és a héjak száma együtt magyarázza az atomméret, az ionizációs energia és az EN trendjét.",
      "A számítások három típusa: részecskék száma, izotópok keveréke és elektronszerkezet."
    ],
    route: [
      "1. Az atom felépítése és az izotópok – rögzítsd a Z, A, N jelöléseket.",
      "2. Elektronszerkezet – tanuld meg a betöltési sorrendet és a három alapszabályt.",
      "3. A periódusos rendszer és a tulajdonságok trendjei – kapcsold össze a szerkezetet a tulajdonságokkal.",
      "4. Számítások – alkalmazd az összefüggéseket kidolgozott példákon.",
      "5. Zárd a témát előteszttel, visszahívással és a gyakorlófeladatokkal."
    ],
    sources: [
      { label: "Követelmény – 1.1 Atomszerkezet", path: "helyi forrás (2.0: nem mellékelt)", covers: "Atom, elem, izotóp, elektronszerkezet, atomméret, ionok, ionizációs energia." },
      { label: "Atomszerkezet – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Részecskeszámok, izotópok, radioaktivitás és számítási példák." },
      { label: "1. fejezet Az atom – Lénárt Gergely", path: "helyi forrás (2.0: nem mellékelt)", covers: "Az atom modellje, héjak, alhéjak, periódusos rendszer." }
    ]
  },
  sections: [
    {
      id: "atom-felepitese",
      title: "Az atom felépítése és az izotópok",
      minutes: 12,
      objectives: [
        "Tudd megkülönböztetni a protont, a neutront és az elektront töltésük, tömegük és tartózkodási helyük alapján.",
        "Értelmezd a rendszám, a tömegszám és a neutronok számának kapcsolatát, és számold ki a részecskéket ionban is.",
        "Magyarázd meg az izotópok és a relatív atomtömeg kapcsolatát."
      ],
      prerequisites: [
        "Középszintű kémia: az anyagok részecskefelépítése (Anyagi halmazok).",
        "A vegyjelek és az egyszerű képletek olvasása."
      ],
      html: `
        <p>Az atom központi magból (<b>atommag</b>) és körülötte elhelyezkedő <b>elektronfelhőből</b> áll. A magot <b>protonok</b> és <b>neutronok</b> alkotják, ezeket együtt <b>nukleonoknak</b> nevezzük. Az elektron tömege a protonénak nagyjából 1/1836-a, ezért az atom tömegét gyakorlatilag a mag adja.</p>
        <table class="mini-table">
          <tr><th>Részecske</th><th>Jel</th><th>Relatív töltés</th><th>Relatív tömeg</th><th>Hol van?</th></tr>
          <tr><td>proton</td><td>p⁺</td><td>+1</td><td>1</td><td>magban</td></tr>
          <tr><td>neutron</td><td>n⁰</td><td>0</td><td>1</td><td>magban</td></tr>
          <tr><td>elektron</td><td>e⁻</td><td>−1</td><td>1/1836 ≈ 0</td><td>elektronfelhőben</td></tr>
        </table>
        <p>A <b>rendszám</b> (Z) a protonok száma. Ez határozza meg az elemet: minden kémiai tulajdonságot alapvetően az dönt el, hány elektron van, azt pedig a protonok száma szabja meg. Semleges atomban az elektronok száma = Z. A <b>tömegszám</b> (A) a protonok és neutronok száma: <span class="formula">A = Z + N</span>.</p>
        <p>Az atom jelölése: <span class="formula"><sup>A</sup><sub>Z</sub>X</span>, például <sup>35</sup><sub>17</sub>Cl. Ebből Z = 17 (17 proton, 17 elektron), A = 35, tehát N = 35 − 17 = 18 neutron.</p>
        <h4>Izotópok</h4>
        <p>Az <b>izotópok</b> azonos rendszámú, de különböző tömegszámú atomok: ugyanannyi proton, több-kevesebb neutron. Kémiailag szinte azonosan viselkednek, mert elektronszerkezetük azonos; fizikai tulajdonságaik (sűrűség, diffúzió, radioaktivitás) térhetnek el.</p>
        <p>A periódusos rendszerben megadott <b>relatív atomtömeg</b> az izotópok tömegének a természetes gyakoriságukkal súlyozott átlaga. Ezért lehet a klór relatív atomtömege 35,5, pedig nincs 35,5 tömegszámú izotópja:</p>
        <div class="formula-block">A<sub>r</sub>(Cl) = 0,75 · 35 + 0,25 · 37 = 35,5</div>
        <p>A természetben a <sup>35</sup>Cl gyakorisága kb. 75%, a <sup>37</sup>Cl-é kb. 25%.</p>
        <h4>Ionok</h4>
        <p>Az atom elektron leadásával <b>kationná</b> (pozitív), felvételével <b>anionná</b> (negatív) válik. A protonok száma nem változik, csak az elektronoké. Például a <sup>56</sup>Fe<sup>3+</sup>-ionban 26 proton, 30 neutron és 23 elektron van.</p>
        <h4>Radioaktivitás</h4>
        <p>A radioaktív bomlás során az instabil atommag energia kibocsátásával stabilabb állapotba kerül. Három fő típusa:</p>
        <ul>
          <li><b>alfa-bomlás:</b> egy héliummag (<sup>4</sup><sub>2</sub>He) távozik, Z 2-vel, A 4-gyel csökken;</li>
          <li><b>béta-bomlás:</b> a magban egy neutron protonná alakul, elektron (béta-részecske) távozik, Z 1-gyel nő, A nem változik;</li>
          <li><b>gamma-sugárzás:</b> nagy energiájú elektromágneses sugárzás, Z és A nem változik.</li>
        </ul>
        <p>A felezési idő alatt a radioaktív atomok fele elbomlik. Alkalmazások: orvosi izotópdiagnosztika, sugárterápia, kormeghatározás (<sup>14</sup>C), ipari mérések. Hevesy György a radioaktív nyomjelzés módszerét dolgozta ki (Nobel-díj, 1943), a Curie házaspár a radioaktivitás kutatásában ért el úttörő eredményeket, Berzelius a vegyjelrendszer és az atomelmélet fejlesztésében játszott fontos szerepet.</p>
        <div class="callout"><b>Vizsgacsapda:</b> a relatív atomtömeg nem azonos a tömegszámmal! A tömegszám egész szám (nukleonok száma), a relatív atomtömeg az izotópok súlyozott átlaga, ezért lehet tört érték.</div>
      `,
      commonMistakes: [
        { mistake: "A relatív atomtömeget tömegszámnak hiszed.", why: "A tömegszám egész szám (Z + N), a relatív atomtömeg az izotópok gyakorisággal súlyozott átlaga, ezért lehet például 35,5." },
        { mistake: "Ionnál ugyanannyi elektront írsz, mint a semleges atomnak.", why: "A kation elektront veszít, az anion felvesz: a töltés az elektronok számát módosítja, a protonokét nem." },
        { mistake: "A béta-bomlásnál a tömegszámot is csökkented.", why: "Béta-bomláskor egy neutron protonná alakul: Z 1-gyel nő, A (a nukleonok száma) változatlan marad." }
      ],
      summary: [
        "A magot protonok és neutronok alkotják; Z a protonok száma, A = Z + N.",
        "Semleges atomban az elektronok száma Z; kationban kevesebb, anionban több elektron van.",
        "Az izotópok rendszáma azonos, tömegszáma különböző, kémiai tulajdonságaik szinte megegyeznek.",
        "A relatív atomtömeg az izotópok természetes gyakorisággal súlyozott átlaga.",
        "Alfa-bomlásnál Z 2-vel és A 4-gyel csökken, béta-bomlásnál Z 1-gyel nő, gamma esetén egyik sem változik."
      ],
      selfCheck: [
        "Hány proton, neutron és elektron van a ³⁷Cl⁻ ionban?",
        "Miért 35,5 a klór relatív atomtömege, ha nincs 35,5 tömegszámú izotópja?",
        "Melyik részecske száma változik meg ionképződéskor?",
        "Mi történik Z-vel és A-val alfa-, illetve béta-bomláskor?"
      ],
      sources: [
        { label: "Követelmény – 1.1 Atomszerkezet", path: "helyi forrás (2.0: nem mellékelt)", covers: "Atom alkotórészei, izotópok, radioaktív izotópok, relatív atomtömeg." },
        { label: "1. fejezet Az atom – Lénárt Gergely", path: "helyi forrás (2.0: nem mellékelt)", covers: "Az atom felépítése, a részecskék táblázata, izotópok és ionok." },
        { label: "Atomszerkezet – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Részecskeszámok, izotópok, radioaktív bomlás." }
      ]
    },
    {
      id: "elektronszerkezet",
      title: "Elektronszerkezet: héjak, alhéjak, atompályák",
      minutes: 18,
      objectives: [
        "Fel tudod írni az első négy periódus elemeinek alapállapotú elektronszerkezetét.",
        "Tudod alkalmazni az energiaminimum elvét, a Pauli-elvet és a Hund-szabályt a betöltés során.",
        "Meg tudod állapítani a vegyértékelektronok és a párosítatlan elektronok számát.",
        "Értelmezd a gerjesztett állapot és az elemre jellemző színkép kapcsolatát."
      ],
      prerequisites: [
        "Az atom felépítése és az izotópok (előző lecke): a rendszám és az elektronok száma.",
        "A héj fogalma a középszintű kémiából."
      ],
      html: `
        <p>Az elektronok nem tetszőleges pályán keringenek, hanem meghatározott energiájú <b>atompályákon</b> tartózkodhatnak. A pálya nem egy vonal, hanem egy valószínűségi tartomány: azt mutatja meg, hol fordul elő nagy valószínűséggel az elektron.</p>
        <h4>Héjak és alhéjak</h4>
        <p>A fő héjakat <b>n = 1, 2, 3, 4…</b> jelöli. Az első héj legfeljebb 2, a második 8, a harmadik 18, a negyedik 32 elektront fogadhat be. A héjak <b>alhéjakra</b> (pályákra) bomlanak: s, p, d, f. Egy pályán legfeljebb 2 elektron lehet, ellentétes spinnel.</p>
        <table class="mini-table">
          <tr><th>Alhéj</th><th>Pályák száma</th><th>Max. elektron</th><th>Hol kezdődik</th></tr>
          <tr><td>s</td><td>1</td><td>2</td><td>1. héj</td></tr>
          <tr><td>p</td><td>3</td><td>6</td><td>2. héj</td></tr>
          <tr><td>d</td><td>5</td><td>10</td><td>3. héj</td></tr>
          <tr><td>f</td><td>7</td><td>14</td><td>4. héj</td></tr>
        </table>
        <h4>Három alapszabály</h4>
        <ul>
          <li><b>Energiaminimum elve (Aufbau-elv):</b> az elektronok mindig a legkisebb energiájú szabad pályára kerülnek. Betöltési sorrend: 1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p → 5s → 4d → 5p…</li>
          <li><b>Pauli-elv:</b> egy atompályán legfeljebb két elektron lehet, és azok spinje ellentétes.</li>
          <li><b>Hund-szabály:</b> az azonos energiájú pályákat először egy-egy elektron foglalja el, azonos spinnel; csak utána párosodnak.</li>
        </ul>
        <p>Példák alapállapotú atomokra:</p>
        <div class="formula-block">
          Na: 1s² 2s² 2p⁶ 3s¹ &nbsp;→&nbsp; [Ne] 3s¹<br>
          Cl: 1s² 2s² 2p⁶ 3s² 3p⁵ &nbsp;→&nbsp; [Ne] 3s² 3p⁵<br>
          Fe: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s² &nbsp;→&nbsp; [Ar] 3d⁶ 4s²<br>
          Cu: [Ar] 3d¹⁰ 4s¹ &nbsp;&nbsp; Cr: [Ar] 3d⁵ 4s¹
        </div>
        <div class="callout"><b>Kivételek:</b> a réz és a króm esetében a „fél telt” (d⁵) és „teljesen telt” (d¹⁰) alhéj energetikailag kedvezőbb, ezért egy elektron átkerül az s-alhéjról a d-alhéjra. Ezeket a vizsgán is ismerni kell.</div>
        <h4>Vegyértékelektronok, atomtörzs</h4>
        <p>A <b>vegyértékelektronok</b> a legkülső héj elektronjai (a d-mező elemeinél a legkülső s- és a d-alhéj elektronjai is számítanak). Az <b>atomtörzs</b> a nemesgázszerkezetű belső rész. A főcsoport száma megadja a vegyértékelektronok számát: pl. a 17. csoportban (halogének) 7, a 2. csoportban 2.</p>
        <h4>Gerjesztett állapot és színkép</h4>
        <p>Ha az atom energiát vesz fel, elektronja nagyobb energiájú pályára kerül: <b>gerjesztett állapot</b>. Visszatérve fényt (fotont) bocsát ki. A kibocsátott fény hullámhossza az energiakülönbségtől függ, ezért minden elemre jellemző színkép keletkezik. Ezen alapul a lángfestés és a spektroszkópia.</p>
      `,
      commonMistakes: [
        { mistake: "A vasat [Ar] 3d⁸-nak írod, mert a 3d-t előbb töltöd be.", why: "Betöltéskor a 4s alacsonyabb energiájú, ezért előbb töltődik; a rövidített jelölésben viszont a 3d-t írjuk elöl: [Ar] 3d⁶ 4s²." },
        { mistake: "A 3p⁵ alhéjat teljesen párosítottnak tartod.", why: "A három p-pályán 2, 2, 1 elektron van, tehát egy párosítatlan elektron marad." },
        { mistake: "A króm és a réz szerkezetét magolod, de nem érted.", why: "A fél telt (d⁵) és a teljesen telt (d¹⁰) alhéj energetikailag kedvezőbb, ezért kerül egy elektron a 4s-ről a 3d-re." }
      ],
      summary: [
        "Az elektronok meghatározott energiájú atompályákon tartózkodnak: s: 2, p: 6, d: 10, f: 14 elektron.",
        "Betöltési sorrend: 1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p.",
        "Pauli-elv: egy pályán legfeljebb 2 elektron ellentétes spinnel; Hund-szabály: azonos energiájú pályákra először egy-egy elektron.",
        "A vegyértékelektronok száma a főcsoport számából olvasható ki.",
        "A gerjesztett elektron visszatérésekor elemre jellemző energiájú foton keletkezik."
      ],
      selfCheck: [
        "Mi a különbség a héj és az alhéj között?",
        "Hány pálya tartozik a d alhéjhoz, és legfeljebb hány elektron fér oda?",
        "Miért Cr: [Ar] 3d⁵ 4s¹ és nem [Ar] 3d⁴ 4s²?",
        "Hány párosítatlan elektronja van az alapállapotú oxigénatomnak?"
      ],
      sources: [
        { label: "Követelmény – 1.1 Atomszerkezet (elektronszerkezet)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Energiaminimum elve, atompálya, Pauli-elv, Hund-szabály, gerjesztett atom." },
        { label: "Atomszerkezeti jegyzetlap", path: "helyi forrás (2.0: nem mellékelt)", covers: "Alhéjak betöltése, elektronszerkezeti képletek." },
        { label: "Atomszerkezet – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "A betöltés szabályai és a kivételek." }
      ]
    },
    {
      id: "periodusos-rendszer",
      title: "A periódusos rendszer és a tulajdonságok trendjei",
      minutes: 18,
      objectives: [
        "A vegyértékelektron-szerkezetből meghatározod a periódust és a főcsoportot.",
        "Indokolod az atomméret, az ionizációs energia és az elektronegativitás trendjét a szerkezettel.",
        "Összehasonlítod az izoelektronos ionok méretét a magtöltés alapján.",
        "Felismered az ionizációs energia leggyakoribb kivételeit."
      ],
      prerequisites: [
        "Elektronszerkezet: héjak, alhéjak, atompályák (előző lecke).",
        "A rendszám és a vegyértékelektronok fogalma."
      ],
      html: `
        <p>A periódusos rendszerben az elemeket rendszám szerint rendezzük. A <b>periódus</b> a fő héjak számát, a <b>csoport</b> a vegyértékelektronok számát tükrözi. A főcsoportokban (1–2., 13–18.) a vegyértékelektronok a legkülső s-, illetve p-alhéjon vannak; a mellékcsoportokban (3–12.) a d-alhéj is részt vesz.</p>
        <p><b>Tudománytörténet:</b> a rendszert <b>Dmitrij Mengyelejev</b> (1834–1907) állította össze 1869-ben: atomsúly szerint rendezte az elemeket, és üres helyeket hagyott az akkor még ismeretlen elemeknek. A rendszám szerinti rendezés és a nemesgázok csoportja csak később került be; a hivatalos követelmény a csoportosítás tényét és Mengyelejev nevével való kapcsolatát kéri.</p>
        <p>A periódusos rendszer <b>mezőkre</b> oszlik aszerint, hogy melyik alhéj töltődik utoljára: s-mező, p-mező, d-mező, f-mező. Ez magyarázza a csoportok eltérő tulajdonságait.</p>
        <h4>Atomméret</h4>
        <ul>
          <li>Egy <b>periódusban balról jobbra</b> az atomméret csökken: a mag töltése nő, az elektronokat erősebben vonzza, miközben a héjak száma nem változik.</li>
          <li>Egy <b>csoportban fentről lefelé</b> az atomméret nő: újabb elektronhéj épül ki.</li>
          <li>A <b>kation</b> mindig kisebb az atomjánál (elektront veszít, a maradék erősebben vonzódik), az <b>anion</b> nagyobb (többletelektront taszít).</li>
        </ul>
        <h4>Ionizációs energia</h4>
        <p>Az <b>ionizációs energia</b> az az energia, amely egy elektron eltávolításához kell gázhalmazállapotú atomból. Jele: I, mértékegysége kJ/mol.</p>
        <ul>
          <li>Egy periódusban balról jobbra <b>nő</b> (nehezebb elvenni az elektront).</li>
          <li>Egy csoportban fentről lefelé <b>csökken</b> (nagyobb az atom, könnyebb elvenni).</li>
          <li>A nemesgázoké a legnagyobb, az alkálifémeké a legkisebb.</li>
        </ul>
        <div class="callout"><b>Fontos kivételek:</b> a berillium–bór és a magnézium–alumínium párosnál a vártnál kisebb a növekedés, mert a következő elektron új alhéjra kerül. A nitrogén–oxigén párosnál az oxigéné kisebb, mert a párosodó elektron taszítása miatt könnyebb eltávolítani.</div>
        <h4>Elektronegativitás és elektronaffinitás</h4>
        <p>Az <b>elektronegativitás</b> (EN) azt méri, mennyire vonzza egy atom a kötésben lévő elektronpárt. Balról jobbra nő, fentről lefelé csökken; a fluor a legnagyobb. Az <b>elektronaffinitás</b> egy elektron felvételének energiaváltozása.</p>
        <p><b>Tudománytörténet – Emelt:</b> az elektronegativitás-skálát <b>Linus Pauling</b> (1901–1994) vezette be 1932-ben: a fluor értékét 4,0-nek választotta, és a többi elemét ehhez viszonyította. A skála ma is a kötéspolaritás és a kötéstípus becslésének alapja (<a href="#/tananyag/kemiai-kotesek">kémiai kötések</a>). A hivatalos követelmény kifejezetten kéri Pauling munkásságának jelentőségét; a számértékeket a függvénytáblázatból vedd, a skála önkényes kiindulópontja miatt nem mértékegységes.</p>
        <h4>Izoelektronos részecskék</h4>
        <p>Az <b>izoelektronos</b> ionoknak ugyanannyi elektronjuk van (pl. Na⁺, Mg²⁺, F⁻, O²⁻ mind 10 elektronos). Közülük a nagyobb magtöltésű a kisebb, mert erősebben vonzza ugyanazt az elektronszámot. A méret tehát <b>O²⁻ &gt; F⁻ &gt; Na⁺ &gt; Mg²⁺</b> sorrendben csökken (a &gt; itt „nagyobb”-at jelent): az anionok a legnagyobbak, a kétszeres töltésű Mg²⁺ a legkisebb.</p>
        <h4>Fémek, nemfémek, félfémek</h4>
        <p>A bal oldalon a fémek, jobb felső részen a nemfémek, a határvonalon a félfémek (pl. Si, Ge, As) találhatók. A fémes jelleg csoportban lefelé nő, periódusban jobbra csökken.</p>
      `,
      commonMistakes: [
        { mistake: "A trendet magolod, de nem indokolod a szerkezettel.", why: "A vizsgán a magtöltés, a héjak száma és az árnyékolás számít indoklásnak; a „balról jobbra nő” önmagában kevés." },
        { mistake: "Minden elempárnál növekedést vársz az ionizációs energiánál.", why: "Be–B, Mg–Al és N–O esetén az új alhéj, illetve a párosodó elektron taszítása miatt kivétel van." },
        { mistake: "Az izoelektronos ionok közül a nagyobb magtöltésűt tartod nagyobbnak.", why: "Ugyanannyi elektronra a nagyobb magtöltés erősebben vonz, tehát kisebb iont eredményez: O²⁻ > F⁻ > Na⁺ > Mg²⁺." }
      ],
      summary: [
        "A periódus a héjak számát, a főcsoport a vegyértékelektronok számát tükrözi.",
        "Az atomméret egy periódusban csökken, egy csoportban nő; a kation kisebb, az anion nagyobb az atomnál.",
        "Az ionizációs energia periódusban nő, csoportban csökken, ismert kivételekkel.",
        "Az elektronegativitás balról jobbra nő, a fluor a legnagyobb; az elektronaffinitás elektronfelvétellel kapcsolatos.",
        "Izoelektronos ionoknál a nagyobb magtöltés kisebb méretet jelent."
      ],
      selfCheck: [
        "Miért kisebb a Na⁺ ion, mint a Na atom?",
        "Hogyan változik az ionizációs energia a Mg–Al átmenetnél, és miért?",
        "Melyik a legnagyobb: O²⁻, F⁻, Na⁺ vagy Mg²⁺?",
        "Mit jelent az s-, p-, d-, f-mező a periódusos rendszerben?"
      ],
      sources: [
        { label: "Követelmény – 1.1 Atomszerkezet (trendek)", path: "helyi forrás (2.0: nem mellékelt)", covers: "Az atomok mérete, ionsugár, ionizációs energia, elektronaffinitás." },
        { label: "Periódusos rendszer – BME, Molnár Cintia", path: "helyi forrás (2.0: nem mellékelt)", covers: "Csoportok, mezők, atomméret és ionizációs energia trendjei." },
        { label: "Általános kémia", path: "helyi forrás (2.0: nem mellékelt)", covers: "A periódusos rendszer felépítése és a fémes jelleg változása." }
      ]
    },
    {
      id: "szamitasok",
      title: "Számítások atomszerkezetből – kidolgozott példák",
      minutes: 15,
      objectives: [
        "Kiszámolod egy ion proton-, neutron- és elektronjainak számát a jelölésből.",
        "Relatív atomtömeget számolsz izotópok gyakoriságából, illetve izotóparányt keresel megadott átlagból.",
        "Elektronszerkezetből azonosítod az elemet és meghatározod a párosítatlan elektronok számát."
      ],
      prerequisites: [
        "Az atom felépítése és az izotópok; elektronszerkezet (előző leckék).",
        "Százalék törtté alakítása és egyszerű egyenlet megoldása."
      ],
      html: `
        <p>Az atomszerkezet számításai három típusra vezethetők vissza: részecskeszám, izotópok keveréke és elektronszerkezet. Mindig írd fel, mit jelölnek a betűk!</p>
        <h4>1. Példa: részecskék száma ionban</h4>
        <p>Hány proton, neutron és elektron van a <sup>56</sup>Fe<sup>3+</sup>-ionban?</p>
        <div class="step-list">
          <div><b>Z</b> = 26 → 26 proton.</div>
          <div><b>N</b> = A − Z = 56 − 26 = 30 neutron.</div>
          <div>Az atom 26 elektronos, de a 3+ töltés miatt 3 elektront leadott: <b>26 − 3 = 23 elektron</b>.</div>
        </div>
        <h4>2. Példa: átlagos atomtömeg</h4>
        <p>A réz két izotópja: <sup>63</sup>Cu (69,2%) és <sup>65</sup>Cu (30,8%). Mennyi a relatív atomtömege?</p>
        <div class="formula-block">A<sub>r</sub> = 0,692 · 63 + 0,308 · 65 = 43,596 + 20,020 = <b>63,616 ≈ 63,6</b></div>
        <h4>3. Példa: izotópok aránya</h4>
        <p>A bróm relatív atomtömege 79,9. Izotópjai <sup>79</sup>Br és <sup>81</sup>Br. Mennyi a <sup>79</sup>Br aránya?</p>
        <div class="step-list">
          <div>Legyen a <sup>79</sup>Br aránya x, ekkor a <sup>81</sup>Br aránya 1 − x.</div>
          <div>79x + 81(1 − x) = 79,9</div>
          <div>79x + 81 − 81x = 79,9 → −2x = −1,1 → x = 0,55.</div>
          <div>Tehát a <sup>79</sup>Br aránya <b>55%</b>, a <sup>81</sup>Br-é 45%.</div>
        </div>
        <h4>4. Példa: párosítatlan elektronok</h4>
        <p>Hány párosítatlan elektronja van az alapállapotú klóratomnak?</p>
        <div class="step-list">
          <div>Cl: [Ne] 3s² 3p⁵.</div>
          <div>A 3p alhéjon 3 pálya van; a Hund-szabály szerint először mindegyikre egy elektron kerül, majd a negyedik párosodik.</div>
          <div>Így a 3p⁵-ben <b>1 párosítatlan elektron</b> marad.</div>
        </div>
        <h4>5. Példa: elektronszerkezet és hely</h4>
        <p>Melyik elem atomjának elektronszerkezete [Ar] 3d⁵ 4s¹, és hány párosítatlan elektronja van?</p>
        <div class="step-list">
          <div>Az [Ar] 18 elektront jelent; összesen 18 + 5 + 1 = 24 elektron → <b>króm (Cr)</b>.</div>
          <div>A 3d⁵ öt párosítatlan, a 4s¹ egy párosítatlan elektron → összesen <b>6</b>.</div>
        </div>
        <div class="callout"><b>Megoldási rutin:</b> 1) Írd fel Z-t és A-t. 2) Semleges atomnál az elektronok száma Z. 3) Ionnál a töltésnek megfelelően add vagy vonj. 4) Az izotópoknál mindig a gyakoriságok összege 1 (100%). 5) Elektronszerkezetnél használd a nemesgáz-rövidítést és a Hund-szabályt.</div>
      `,
      commonMistakes: [
        { mistake: "A százalékot nem alakítod törtté az izotópos átlagban.", why: "0,75 · 35 + 0,25 · 37 a helyes; 75 · 35 + 25 · 37 százszörös hibát ad." },
        { mistake: "Nem ellenőrzöd, hogy x + (1 − x) = 1, és nem nézed meg, hogy az átlag a két tömegszám közé esik-e.", why: "A két izotóp gyakoriságának összege mindig 100%; a súlyozott átlag nem lehet kisebb a könnyebb, illetve nagyobb a nehezebb izotópnál." },
        { mistake: "A [Ar] rövidítésben elfelejted a 18 elektront.", why: "[Ar] 3d⁵ 4s¹ összesen 18 + 5 + 1 = 24 elektron, tehát a króm (Z = 24)." }
      ],
      summary: [
        "Részecskeszámok: proton = Z, neutron = A − Z, elektron = Z − töltés (kationnál kevesebb, anionnál több).",
        "A relatív atomtömeg: Aᵣ = Σ(izotóptömeg · gyakoriság).",
        "Izotóparány keresésénél az x + (1 − x) = 1 összefüggést használod.",
        "Párosítatlan elektronokhoz rajzold fel a pályákat a Hund-szabály szerint.",
        "Elektronszerkezetből az összes elektron száma adja Z-t, ami azonosítja az elemet."
      ],
      selfCheck: [
        "Hány neutron van a ⁵⁶Fe³⁺ ionmagjában?",
        "Hogyan számolod a réz relatív atomtömegét a két izotóp gyakoriságából?",
        "Mi a megoldása a 79x + 81(1 − x) = 79,9 egyenletnek?",
        "Melyik elem: [Ar] 3d⁵ 4s¹, és hány párosítatlan elektronja van?"
      ],
      sources: [
        { label: "Követelmény – 4.1 Az anyagmennyiség", path: "helyi forrás (2.0: nem mellékelt)", covers: "Relatív atomtömeg számítása izotópok tömegéből és előfordulási arányából (emelt)." },
        { label: "Atomszerkezeti jegyzetlap", path: "helyi forrás (2.0: nem mellékelt)", covers: "Részecskeszám- és izotópszámítások." },
        { label: "Atomszerkezet – ELTE, Szalai István", path: "helyi forrás (2.0: nem mellékelt)", covers: "Relatív atomtömeg, izotóparányok, párosítatlan elektronok." }
      ]
    }
  ],
  examTips: [
    "Ha elektronszerkezetet kérnek, mindig ellenőrizd az összes elektronszámot: Z-vel kell egyeznie (ionnál a töltéssel módosítva).",
    "A „párosítatlan elektronok száma” kérdésnél rajzold fel a pályákat pontokkal – így nem számolod el.",
    "Trendkérdésnél mindig a szerkezettel indokolj: magtöltés, héjak száma, árnyékolás. A „nagyobb a magtöltés” önmagában nem elég.",
    "Az ionizációs energia kivételeit (Be–B, N–O, Mg–Al) külön tanuld meg, ezeket szeretik kérdezni.",
    "Az izotópos számításnál a százalékot törtté alakítva számolj, és ellenőrizd, hogy az átlag a két tömegszám közé esik-e."
  ],
  keyTerms: [
    { term: "rendszám (Z)", def: "A protonok száma az atommagban; meghatározza az elemet és a semleges atom elektronszámát." },
    { term: "tömegszám (A)", def: "A protonok és neutronok együttes száma: A = Z + N." },
    { term: "izotóp", def: "Azonos rendszámú, különböző tömegszámú atom; csak a neutronok számában tér el." },
    { term: "relatív atomtömeg", def: "Az izotópok tömegének a természetes gyakorisággal súlyozott átlaga, a szén-12 tömegének 1/12-éhez viszonyítva." },
    { term: "atompálya", def: "Az elektron tartózkodási valószínűségét leíró térrész; s, p, d, f típusai vannak." },
    { term: "Pauli-elv", def: "Egy atompályán legfeljebb két elektron lehet, ellentétes spinnel." },
    { term: "Hund-szabály", def: "Az azonos energiájú pályákat először egy-egy elektron tölti be azonos spinnel, csak utána párosodnak." },
    { term: "vegyértékelektron", def: "A legkülső héj elektronjai, amelyek a kémiai kötésekben részt vesznek; számuk a főcsoport számával egyezik." },
    { term: "atomtörzs", def: "Az atom nemesgázszerkezetű belső része, a vegyértékelektronok nélkül." },
    { term: "ionizációs energia", def: "Egy elektron eltávolításához szükséges energia gázhalmazállapotú atomból; mértékegysége kJ/mol." },
    { term: "elektronaffinitás", def: "Egy elektron felvételéhez tartozó energiaváltozás." },
    { term: "elektronegativitás", def: "Egy atom elektronvonzó képessége kémiai kötésben; a fluor a legnagyobb." },
    { term: "izoelektronos", def: "Azonos elektronszámú részecskék (pl. Na⁺, Mg²⁺, F⁻, O²⁻)." },
    { term: "gerjesztett állapot", def: "Az atom olyan állapota, amelyben egy elektron nagyobb energiájú pályán van; visszatérve fényt bocsát ki." }
  ],
  flashcards: [
    { id: "at-01", q: "Mit jelent a rendszám, és miért ez a legfontosabb adat?", a: "A protonok száma (Z). Ez határozza meg az elemet, és semleges atomban az elektronok számát is." },
    { id: "at-02", q: "Hogyan számoljuk a neutronok számát?", a: "N = A − Z, azaz tömegszám mínusz rendszám." },
    { id: "at-03", q: "Mi az izotóp?", a: "Azonos rendszámú, de különböző tömegszámú atom; csak a neutronok számában tér el." },
    { id: "at-04", q: "Miért 35,5 a klór relatív atomtömege?", a: "Mert a 35-ös és 37-es izotópjainak súlyozott átlaga: 0,75·35 + 0,25·37 = 35,5." },
    { id: "at-05", q: "Hány elektron fér egy s, p, d, f alhéjra?", a: "s: 2, p: 6, d: 10, f: 14 elektron." },
    { id: "at-06", q: "Mit mond ki a Pauli-elv?", a: "Egy atompályán legfeljebb két elektron lehet, ellentétes spinnel." },
    { id: "at-07", q: "Mit mond ki a Hund-szabály?", a: "Az azonos energiájú pályákra először egy-egy elektron kerül azonos spinnel, csak utána párosodnak." },
    { id: "at-08", q: "Mi a vas alapállapotú elektronszerkezete?", a: "[Ar] 3d⁶ 4s² (Z = 26)." },
    { id: "at-09", q: "Mi a réz és a króm elektronszerkezetének különlegessége?", a: "Cu: [Ar] 3d¹⁰ 4s¹, Cr: [Ar] 3d⁵ 4s¹. A telt és fél telt d-alhéj kedvezőbb." },
    { id: "at-10", q: "Hány párosítatlan elektronja van a klóratomnak?", a: "1 (3p⁵: három pályán 2, 2, 1 elektron)." },
    { id: "at-11", q: "Hogyan változik az atomméret egy periódusban és egy csoportban?", a: "Periódusban balról jobbra csökken, csoportban fentről lefelé nő." },
    { id: "at-12", q: "Hogyan változik az első ionizációs energia a periódusos rendszerben?", a: "Periódusban balról jobbra nő, csoportban fentről lefelé csökken." },
    { id: "at-13", q: "Melyik a nagyobb: a Na atom vagy a Na⁺ ion?", a: "A Na atom. A kation kisebb, mert kevesebb elektronja van, és a mag ugyanannyi protonnal erősebben vonzza őket." },
    { id: "at-14", q: "Mi az izoelektronos részecske?", a: "Olyan részecske, amelynek ugyanannyi elektronja van, mint egy másiknak (pl. Na⁺ és F⁻: 10–10 elektron)." },
    { id: "at-15", q: "Miért kisebb az O²⁻, mint az N³⁻?", a: "Mindkettő 10 elektronos, de az O magjában 8, az N-ben 7 proton van; a nagyobb magtöltés erősebben vonzza az elektronokat." },
    { id: "at-16", q: "Mitől függ a lángfestés színe?", a: "A gerjesztett elektron visszatérésekor kibocsátott foton energiájától, azaz az energiaszintek különbségétől." },
    { id: "at-17", q: "Mi történik az atommagban béta-bomláskor?", a: "Egy neutron protonná alakul, elektron távozik; Z 1-gyel nő, A nem változik." },
    { id: "at-18", q: "Ki dolgozta ki a radioaktív nyomjelzés módszerét?", a: "Hevesy György (Nobel-díj, 1943)." }
  ],
  experiments: [
    {
      id: "langfestes",
      title: "Lángfestés – az atomok gerjesztése",
      goal: "Annak bemutatása, hogy a különböző elemek atomjai jellemző színű lángot festenek, mert energiaszintjeik különböznek.",
      tools: "Vaskos platina- vagy nikrómhuzal, Bunsen-égő, óraüveg, NaCl, KCl, CaCl₂, CuCl₂ (vagy CuSO₄), sósav, védőszemüveg.",
      steps: [
        "A huzalt sósavba mártva, majd a lángban kiizzítva tisztítsuk meg.",
        "Mártsuk a huzalt az egyik sóba, majd tartsuk a láng szélébe.",
        "Figyeljük meg és jegyezzük fel a láng színét.",
        "Minden minta előtt tisztítsuk meg a huzalt, hogy ne keveredjenek a színek."
      ],
      observation: "NaCl: élénksárga; KCl: lila (kis mennyiségnél nehezen látható); CaCl₂: téglavörös; CuCl₂: zöld (kék-zöld).",
      explanation: "A láng hőenergiája gerjeszti az atom elektronjait. Visszatérve alapállapotba, a két energiaszint különbségének megfelelő energiájú fotont bocsátanak ki. Mivel az energiaszintek elemre jellemzőek, a láng színe is az.",
      equation: "E(foton) = ΔE = h·ν",
      level: "labor",
      variables: "Független: a minta fémionja (Na⁺, K⁺, Ca²⁺, Cu²⁺); függő: a láng színe.",
      control: "Ugyanaz a huzal, azonos láng és hasonló mennyiségű minta; a huzal sósavas tisztítása és kiizzítása minden minta előtt.",
      reqLink: "1.1 Atomszerkezet – gerjesztett atom, energiaszintek (elektronszerkezet)",
      safety: "Csak iskolai laborban, tanár felügyeletével: a sósav maró, a huzal és a láng forró. Védőszemüveg kötelező, a lángot ne nézzük hosszan, a sókat kis mennyiségben használjuk. Otthon nem végezhető.",
      video: { search: "lángfestés kémia NaCl KCl CuCl2 kísérlet" }
    },
    {
      id: "szinkep",
      title: "Színkép megfigyelése – a hidrogén vonalas színképe",
      goal: "A vonalas színkép kapcsolata az atomok diszkrét energiaszintjeivel.",
      tools: "Hidrogénlámpa (vagy nátriumlámpa), optikai rács vagy CD-lemez, rés, sötét szoba.",
      steps: [
        "A fényforrás fényét résen keresztül vezessük át.",
        "A rés mögé helyezzük az optikai rácsot (vagy a CD fényes felét).",
        "Figyeljük meg a keletkező vonalak helyét és színét.",
        "Hasonlítsuk össze a különböző lámpák színképét."
      ],
      observation: "A hidrogénlámpa néhány éles vonalat ad (pl. vörös, zöldeskék, ibolya), nem folytonos szivárványt.",
      explanation: "Az atomok elektronjai csak meghatározott energiaszintek között ugorhatnak, ezért csak meghatározott energiájú fotonok keletkeznek. A vonalak helyéből az energiaszintek különbsége számolható.",
      equation: "ΔE = h·ν = h·c/λ",
      level: "labor",
      variables: "Független: a kisülési lámpa gáza (hidrogén, nátrium); függő: a színkép vonalainak helye és színe.",
      control: "Ugyanaz a rés, rács és megfigyelési távolság; a különböző lámpák egymáshoz képest szolgálnak kontrollként.",
      reqLink: "1.1 Atomszerkezet – gerjesztett atom, energiaszintek",
      safety: "A gázkisülési lámpa nagy feszültséget igényel és felforrósodhat: csak tanár felügyeletével, iskolai laborban. Közvetlenül ne nézzünk a fényforrásba, sötét szobában dolgozzunk; otthon nem végezhető.",
      video: { search: "hidrogén színkép vonalas színkép kísérlet" }
    },
    {
      id: "radioaktiv-hatter",
      title: "Természetes háttérsugárzás mérése",
      goal: "A radioaktivitás mindennapi jelenlétének és a mérés módszerének megismerése.",
      tools: "Geiger–Müller-számláló, különböző minták (pl. káliumtartalmú műtrágya, órák világító festéke – ha biztonságos), háttérméréshez üres tér.",
      steps: [
        "Mérjük a háttérsugárzást néhány percig, minták nélkül.",
        "Helyezzük a számláló közelébe az egyes mintákat, és mérjük az impulzusszámot.",
        "Hasonlítsuk össze a mért értékeket a háttérrel.",
        "Ismételjük meg a mérést, hogy lássuk a statisztikus ingadozást."
      ],
      observation: "A minta közelében általában nagyobb az impulzusszám, de a különbség kicsi lehet; a háttér is folyamatosan mérhető.",
      explanation: "A radioaktív bomlás véletlenszerű folyamat; a számláló a belépő sugárzás részecskéit detektálja. A háttérsugárzás természetes forrásokból (kozmikus sugárzás, talaj, építőanyagok) származik.",
      equation: "A = ΔN/Δt (aktivitás, bomlás/s)",
      level: "bemutato",
      variables: "Független: a vizsgált minta (vagy minták nélkül a háttér); függő: az impulzusszám időegységenként.",
      control: "A minták nélküli háttérmérés, azonos mérési idővel és azonos detektortávolsággal.",
      reqLink: "1.1 Atomszerkezet – radioaktív izotópok és alkalmazásuk",
      safety: "Radioaktív anyagot otthon NEM szabad használni! Csak engedélyezett, kis aktivitású mintákkal, tanár felügyeletével, iskolai laborban. A mintát ne vigyük testközelbe, a mérés után mossunk kezet, és tartsuk be a laboratóriumi szabályokat.",
      video: { search: "Geiger Müller számláló háttérsugárzás mérés" }
    }
  ],
  practice: [
    {
      id: "at-p1", type: "mcq",
      q: "Melyik részecske száma határozza meg az elem kémiai azonosságát?",
      options: ["neutronok száma", "protonok száma", "elektronok száma az ionban", "a tömegszám"],
      correct: 1,
      explain: "A rendszám, azaz a protonok száma határozza meg az elemet. A neutronok száma izotópot, az elektronok száma iont eredményez.",
      retry: "Nézd át Az atom felépítése lecke elején a részecskék táblázatát és az at-01 kártyát."
    },
    {
      id: "at-p2", type: "mcq",
      q: "Melyik pár alkot izotópokat?",
      options: ["¹⁴N és ¹⁴C", "²³Na és ²⁴Mg", "³⁵Cl és ³⁷Cl", "²³Na⁺ és ²³Na"],
      correct: 2,
      explain: "Az izotópok rendszáma azonos, tömegszáma különbözik. A ³⁵Cl és ³⁷Cl esetében Z = 17 mindkettőnél.",
      retry: "Ismételd meg az izotópok definícióját és az at-03 kártyát."
    },
    {
      id: "at-p3", type: "mcq",
      q: "Mi a vas alapállapotú elektronszerkezete?",
      options: ["[Ar] 3d⁸", "[Ar] 3d⁶ 4s²", "[Ar] 3d⁵ 4s² 4p¹", "[Ne] 3d⁶ 4s²"],
      correct: 1,
      explain: "A vas Z = 26: [Ar] 3d⁶ 4s². A 4s alhéj a 3d előtt töltődik, de a rövidítésben a 3d-t írjuk előre.",
      retry: "Gyakorold a betöltési sorrendet az Elektronszerkezet leckében, majd nézd az at-08 kártyát."
    },
    {
      id: "at-p4", type: "mcq",
      q: "Hány párosítatlan elektronja van az alapállapotú szénatomnak?",
      options: ["0", "1", "2", "4"],
      correct: 2,
      explain: "C: 2s² 2p². A két p-elektron a Hund-szabály szerint két külön pályán, azonos spinnel van, tehát 2 párosítatlan elektron.",
      retry: "Rajzold fel újra a 2s² 2p² pályákat a Hund-szabály szerint; segít az at-07 kártya."
    },
    {
      id: "at-p5", type: "mcq",
      q: "Melyik részecske a legnagyobb?",
      options: ["Na atom", "Na⁺ ion", "Mg²⁺ ion", "F⁻ ion"],
      correct: 0,
      explain: "A Na atomnak 3 elektronhéja van; a Na⁺, Mg²⁺ és F⁻ mind 10 elektronos (2 héj), közülük a kisebb magtöltésű a nagyobb, de mind kisebb a Na atomnál.",
      retry: "Nézd át az izoelektronos részecskékről szóló részt a periódusos rendszer leckében és az at-14 kártyát."
    },
    {
      id: "at-p6", type: "mcq",
      q: "Melyik sorrend helyes az első ionizációs energia növekedése szerint?",
      options: ["Na < Mg < Al < Si", "Na < Al < Mg < Si", "Si < Al < Mg < Na", "Mg < Na < Si < Al"],
      correct: 1,
      explain: "Általában nő, de a Mg → Al lépésnél az új 3p alhéj miatt az Al ionizációs energiája kisebb a Mg-énál. Helyes sorrend: Na < Al < Mg < Si.",
      retry: "Tanuld meg a Be–B, Mg–Al és N–O kivételeket a periódusos rendszer leckéjéből."
    },
    {
      id: "at-p7", type: "mcq",
      q: "Melyik állítás igaz az elektronegativitásra?",
      options: ["A fluoré a legkisebb.", "Csoportban lefelé nő.", "Periódusban balról jobbra nő.", "Csak fémekre értelmezett."],
      correct: 2,
      explain: "Az elektronegativitás periódusban balról jobbra nő, csoportban fentről lefelé csökken; a fluor a legnagyobb.",
      retry: "Ismételd az elektronegativitás trendjét a harmadik leckében és az at-12 kártyát."
    },
    {
      id: "at-p8", type: "numeric",
      q: "A klór két izotópja 75% ³⁵Cl és 25% ³⁷Cl. Mennyi a relatív atomtömege?",
      answer: 35.5, unit: "g/mol", tolerance: 0.05,
      steps: [
        "Adatok: a ³⁵Cl gyakorisága 75% = 0,75, a ³⁷Cl-é 25% = 0,25; az összeg 1,00.",
        "Összefüggés: Aᵣ = Σ(izotóptömeg · gyakoriság).",
        "A relatív atomtömeg a gyakoriságokkal súlyozott átlag.",
        "Behelyettesítés: Aᵣ = 0,75 · 35 + 0,25 · 37 = 26,25 + 9,25 = 35,5.",
        "Mértékegység: a relatív atomtömeg dimenziótlan (gyakorlati jelölése g/mol).",
        "Kerekítés és értelmezés: 35,5 pontosan a 35 és 37 közé esik, tehát az eredmény ésszerű; 35,5 tömegszámú izotóp nincs."
      ],
      explain: "A súlyozás azt jelenti, hogy az izotóptömeget a gyakoriságával szorozzuk, és a tagokat összeadjuk – nem a két tömegszám számtani közepét vesszük.",
      retry: "Nézd át az at-04 kártyát és a számítások lecke 2. példáját (réz), majd számold újra."
    },
    {
      id: "at-p9", type: "numeric",
      q: "A réz relatív atomtömege 63,55. Izotópjai ⁶³Cu és ⁶⁵Cu. Hány % a ⁶³Cu aránya?",
      answer: 72.5, unit: "%", tolerance: 0.6,
      steps: [
        "Adatok: Aᵣ(Cu) = 63,55; izotópok: ⁶³Cu és ⁶⁵Cu; x = a ⁶³Cu aránya.",
        "Összefüggés: a két gyakoriság összege 1, ezért a második arány 1 − x; a súlyozott átlag: 63x + 65(1 − x) = Aᵣ.",
        "Legyen a ⁶³Cu aránya x, a ⁶⁵Cu-é 1 − x.",
        "Behelyettesítés: 63x + 65(1 − x) = 63,55",
        "Rendezés: 63x + 65 − 65x = 63,55 → −2x = −1,45 → x = 0,725.",
        "Mértékegység: x dimenziótlan arány, százalékban %.",
        "Kerekítés és értelmezés: x = 0,725 → 72,5% ⁶³Cu és 27,5% ⁶⁵Cu; az átlag a 63 és 65 közé esik."
      ],
      explain: "A két izotóp arányának összege mindig 1 (100%), ezért írható a másik arány 1 − x alakban; a megoldott x a könnyebb izotóp gyakorisága.",
      retry: "Oldd meg újra a számítások lecke 3. példáját (bróm, Aᵣ = 79,9) az x + (1 − x) = 1 módszerrel."
    },
    {
      id: "at-p10", type: "numeric",
      q: "Hány neutron van a ⁵⁶Fe atommagban?",
      answer: 30, unit: "neutron", tolerance: 0,
      steps: [
        "Adatok: a jelölés ⁵⁶Fe, tehát A = 56; a vas rendszáma Z = 26.",
        "Összefüggés: N = A − Z, ahol A a nukleonok, Z a protonok száma.",
        "Behelyettesítés: N = A − Z = 56 − 26 = 30.",
        "Mértékegység: darabszám (neutron).",
        "Értelmezés: a 30 neutron és a 26 proton együtt 56 nukleont ad, összhangban a tömegszámmal."
      ],
      explain: "A tömegszám a mag összes nukleonját jelenti; ha kivonjuk belőle a protonok számát (Z), a neutronok számát kapjuk.",
      retry: "Nézd át az at-02 kártyát és az első lecke részecsketáblázatát."
    },
    {
      id: "at-p11", type: "numeric",
      q: "Hány elektronja van a ⁵⁶Fe³⁺ ionnak?",
      answer: 23, unit: "elektron", tolerance: 0,
      steps: [
        "Adatok: ⁵⁶Fe³⁺, Z = 26, a töltés +3.",
        "Összefüggés: ionban a protonok száma változatlan, az elektronok száma = Z − (pozitív töltés nagysága).",
        "A semleges Fe 26 elektronos.",
        "Behelyettesítés: a 3+ töltés 3 elektron leadását jelenti: 26 − 3 = 23.",
        "Mértékegység: darabszám (elektron).",
        "Értelmezés: a leadott 3 elektron miatt az ion pozitív töltésű, és 23 elektronja maradt."
      ],
      explain: "A töltés csak az elektronok számát változtatja: kationnál vonjunk, anionnál adjunk elektronokat – a mag (Z és A) változatlan.",
      retry: "Ismételd az at-02 és at-03 kártyát, valamint az ionokról szóló bekezdést az első leckében."
    },
    {
      id: "at-p12", type: "numeric",
      q: "Hány párosítatlan elektronja van az alapállapotú mangánatomnak (Z = 25)?",
      answer: 5, unit: "elektron", tolerance: 0,
      steps: [
        "Adatok: Z = 25 (mangán), alapállapotú semleges atom.",
        "Összefüggés: az alhéjakat az energiaminimum elve, a Pauli-elv és a Hund-szabály szerint töltjük be.",
        "Behelyettesítés: Mn: [Ar] 3d⁵ 4s².",
        "A 3d⁵ öt pályán egy-egy elektron, mind párosítatlan; a 4s² párosított.",
        "Összesen 5 párosítatlan elektron.",
        "Mértékegység: darabszám (párosítatlan elektron).",
        "Értelmezés: az 5 d-pálya egyszeresen betöltött, tehát öt elektron pár nélkül maradt; [Ar] + 5 + 2 = 25 elektron, egyezik Z-vel."
      ],
      explain: "A d⁵ alhéjon a Hund-szabály miatt mind az öt pálya egy-egy elektronnal van betöltve, ezek mind párosítatlanok; a 4s² már párosodott.",
      retry: "Rajzold le újra a 3d⁵ 4s² pályákat, és nézd át az at-07 kártyát (Hund-szabály)."
    },
    {
      id: "at-p13", type: "text",
      q: "Magyarázd meg, miért kisebb az alumínium első ionizációs energiája a magnéziuménál!",
      answer: "A magnéziumé a nagyobb. A Mg elektronszerkezete [Ne] 3s², az Alé [Ne] 3s² 3p¹. Az alumíniumban a legkülső elektron már a 3p alhéjon van, amely nagyobb energiájú és jobban árnyékolt, ezért könnyebb eltávolítani. Ezért az Al ionizációs energiája kisebb, annak ellenére, hogy a magtöltés nagyobb.",
      keywords: ["3p", "nagyobb energiájú", "árnyékolt", "könnyebb eltávolítani"],
      explain: "A 3p alhéj nagyobb energiájú és jobban árnyékolt, mint a 3s, ezért az Al legkülső elektronját könnyebb eltávolítani a Mg 3s elektronjánál, a nagyobb magtöltés ellenére.",
      retry: "Nézd át a periódusos rendszer lecke ionizációs energiáról szóló kivétel-blokkját."
    },
    {
      id: "at-p14", type: "text",
      q: "Magyarázd meg, miért csökken az atomméret egy periódusban balról jobbra!",
      answer: "A periódusban balról jobbra a magtöltés (protonszám) nő, miközben az elektronhéjak száma nem változik. A növekvő magtöltés erősebben vonzza az azonos héjon lévő elektronokat, ezért az atomfelhő összehúzódik, az atomméret csökken.",
      keywords: ["magtöltés nő", "héjak száma nem változik", "erősebb vonzás", "csökken"],
      explain: "A héjak száma változatlan marad, de a magtöltés nő, így az elektronfelhő erősebb vonzás hatására összehúzódik – ezért csökken az atomméret balról jobbra.",
      retry: "Ismételd az atomméret trendjének magyarázatát a harmadik leckében, majd hasonlítsd össze a Na és a Cl atomját."
    }
  ],
  pretest: [
    {
      id: "at-pre1", type: "mcq",
      q: "Melyik részecske száma határozza meg az elem kémiai azonosságát?",
      options: ["a neutronoké", "a protonoké", "az elektronoké az ionban", "a tömegszám"],
      correct: 1,
      explain: "A rendszám (Z), tehát a protonok száma azonosítja az elemet; a neutronok izotópot, az elektronok iont eredményeznek.",
      retry: "Nézd át az at-01 kártyát és az első lecke részecsketáblázatát."
    },
    {
      id: "at-pre2", type: "numeric",
      q: "Hány neutron van a ²³Na atomban? (Z = 11)",
      answer: 12, unit: "neutron", tolerance: 0,
      steps: [
        "Adatok: A = 23, Z = 11.",
        "Összefüggés: N = A − Z.",
        "Behelyettesítés: N = 23 − 11 = 12.",
        "Mértékegység: darabszám (neutron).",
        "Értelmezés: 11 proton + 12 neutron = 23 nukleon, egyezik a tömegszámmal."
      ],
      explain: "A tömegszám a mag nukleonjainak száma; ha kivonod a protonok számát, a neutronok számát kapod.",
      retry: "Tanuld meg az N = A − Z összefüggést az at-02 kártyával."
    },
    {
      id: "at-pre3", type: "mcq",
      q: "Melyik a klór (Z = 17) helyes alapállapotú elektronszerkezete?",
      options: ["[Ne] 3s² 3p⁵", "[Ne] 3s² 3p⁶", "[Ar] 4s¹", "[Ne] 3s¹ 3p⁶"],
      correct: 0,
      explain: "A klór 17 elektronos: a [Ne] 10 elektronjához 3s² + 3p⁵ = 7 elektron jön, összesen 17.",
      retry: "Gyakorold a betöltési sorrendet a második leckében."
    },
    {
      id: "at-pre4", type: "mcq",
      q: "Melyik két részecske izotóp?",
      options: ["¹⁴C és ¹⁴N", "²³Na és ²⁴Mg", "³⁵Cl és ³⁷Cl", "Na és Na⁺"],
      correct: 2,
      explain: "Az izotópok rendszáma azonos (Z = 17), de a tömegszámuk különbözik: 35 és 37.",
      retry: "Ismételd az izotóp fogalmát az at-03 kártyával."
    },
    {
      id: "at-pre5", type: "text",
      q: "Egy mondatban: miért kisebb a Na⁺ ion, mint a Na atom?",
      answer: "A Na⁺ elektront veszített, és a megmaradt elektronokat ugyanannyi proton erősebben vonzza, ezért az ion kisebb, mint az atom.",
      keywords: ["elektron", "magtöltés", "erősebben", "kisebb"],
      explain: "A kation kevesebb elektronnal, de változatlan magtöltéssel rendelkezik, így az elektronfelhő összehúzódik.",
      retry: "Nézd át az izoelektronos részecskékről szóló részt a harmadik leckében."
    }
  ],
  recall: [
    { id: "at-r1", lessonId: "atom-felepitese", q: "Hány proton van egy adott elem atomjában, és hogyan számolod a neutronok számát?", a: "A protonok száma a rendszám (Z); a neutronok száma N = A − Z.", accept: ["N = A − Z", "A-Z", "tömegszám mínusz rendszám", "neutron = A - Z"] },
    { id: "at-r2", lessonId: "atom-felepitese", q: "Mi az izotóp?", a: "Azonos rendszámú, de különböző tömegszámú atom; csak a neutronok számában tér el.", accept: ["ugyanannyi proton, más tömegszám", "azonos Z, különböző A", "izotóp: eltérő neutronszám"] },
    { id: "at-r3", lessonId: "atom-felepitese", q: "Mi a különbség a tömegszám és a relatív atomtömeg között?", a: "A tömegszám egész szám (Z + N); a relatív atomtömeg az izotópok gyakorisággal súlyozott átlaga.", accept: ["A = Z + N", "súlyozott átlag", "tömegszám egész, relatív atomtömeg törhet"] },
    { id: "at-r4", lessonId: "elektronszerkezet", q: "Legfeljebb hány elektron fér el az s, p, d, f alhéjra?", a: "s: 2, p: 6, d: 10, f: 14 elektron.", accept: ["2, 6, 10, 14", "s2 p6 d10 f14", "s:2 p:6 d:10 f:14"] },
    { id: "at-r5", lessonId: "elektronszerkezet", q: "Mit mond ki a Hund-szabály?", a: "Az azonos energiájú pályákra először egy-egy elektron kerül azonos spinnel, csak utána párosodnak.", accept: ["először egy-egy elektron", "azonos spin, majd párosodás", "Hund: egyesével tölt"] },
    { id: "at-r6", lessonId: "elektronszerkezet", q: "Mi a króm alapállapotú elektronszerkezete?", a: "[Ar] 3d⁵ 4s¹.", accept: ["[Ar] 3d5 4s1", "3d⁵ 4s¹", "[Ar] 3d^5 4s^1"] },
    { id: "at-r7", lessonId: "periodusos-rendszer", q: "Hogyan változik az atomméret egy periódusban és egy csoportban?", a: "Egy periódusban balról jobbra csökken, egy csoportban fentről lefelé nő.", accept: ["periódusban csökken, csoportban nő", "jobbra kisebb, lefelé nagyobb"] },
    { id: "at-r8", lessonId: "periodusos-rendszer", q: "Melyik a legnagyobb: O²⁻, F⁻, Na⁺ vagy Mg²⁺?", a: "Az O²⁻, mert izoelektronos részecskék közül a legkisebb a magtöltésű.", accept: ["O2-", "O²⁻", "oxidion", "O2−"] },
    { id: "at-r9", lessonId: "szamitasok", q: "Hány párosítatlan elektronja van az alapállapotú klóratomnak?", a: "1 (a 3p⁵ alhéjon a három pályán 2, 2, 1 elektron van).", accept: ["1", "egy", "1 db"] },
    { id: "at-r10", lessonId: "szamitasok", q: "Hogyan számolod az átlagos relatív atomtömeget izotópokból?", a: "Aᵣ = Σ(izotóptömeg · gyakoriság), ahol a gyakoriságok összege 1.", accept: ["súlyozott átlag", "Aᵣ = Σ Aᵢ·wᵢ", "tömeg szorozva gyakorisággal, majd összegzés"] }
  ]
};
