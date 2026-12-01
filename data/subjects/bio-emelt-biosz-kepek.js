window.ERETTSEGI_DATA = window.ERETTSEGI_DATA || {};
/* Illusztrációk a Biosz leckékhez – kép és téma egyeztetve a bioszfera.com jegyzetei alapján.
 * Minden kép helyben tárolva az app/assets/img/ könyvtárban, forrásmegjelöléssel. */
(function () {
  "use strict";
  var d = window.ERETTSEGI_DATA["bio-emelt"];
  if (!d || d.__bioszKepekLoaded) return;
  d.__bioszKepekLoaded = true;
  var LABEL = {
    "1.1_A_biologia_tudomanya_p06_1.jpg": "A tudományos kutatás szakaszai",
    "1.1_A_biologia_tudomanya_p07_1.jpg": "Függő, független és rögzített változó a kísérletben",
    "1.1_A_biologia_tudomanya_p09_1.jpg": "Izolált, zárt és nyílt rendszerek",
    "1.1_A_biologia_tudomanya_p10_1.jpg": "Társulás, biom és bioszféra – szerveződési szintek",
    "1.1_A_biologia_tudomanya_p12_1.jpg": "Rendszerezés, halmazok és csoportosítás",
    "2.2_Azanyagcserefolyamatai_p07_1.jpg": "A fotoszintézis és a pigmentek",
    "2.2_Azanyagcserefolyamatai_p13_1.jpg": "Lebontó folyamatok – követelmények és áttekintés",
    "2.2_Azanyagcserefolyamatai_p15_1.jpg": "A biológiai oxidáció folyamata",
    "2.2_Azanyagcserefolyamatai_p16_1.jpg": "A citrátkör (Krebs-ciklus)",
    "2.2_Azanyagcserefolyamatai_p23_1.jpg": "Gyakorló emelt szintű feladatok a lebontásról",
    "2.2_Azanyagcserefolyamatai_p28_1.jpg": "Lebontó folyamatok laboratóriumi vizsgálata",
    "5.4_Okoszisztema_p02_1.jpg": "Anyagforgalom az ökoszisztémában",
    "5.4_Okoszisztema_p03_1.jpg": "Energiaáramlás és biológiai produkció",
    "5.4_Okoszisztema_p06_1.jpg": "DDT felhalmozódása a táplálékláncban",
    "5.4_Okoszisztema_p07_1.jpg": "Szukcesszió és biomassza-változás",
    "5.4_Okoszisztema_p08_1.jpg": "Energiahasznosítás a tápláléklánc szintjein",
    "5.4_Okoszisztema_p09_1.jpg": "A szén körforgása",
    "5.4_Okoszisztema_p10_1.jpg": "A nitrogén körforgása",
    "5.4_Okoszisztema_p13_1.jpg": "Biodiverzitás és populációk egyedszáma",
    "6.3_Biotechnologia_p10_1.jpg": "Gélelektroforézis és molekulamarker",
    "6.3_Biotechnologia_p19_1.jpg": "Transzdukció – génátvitel bakteriofággal",
    "6.3_Evolucio_p03_1.jpg": "Fajképződés és az evolúció bizonyítékai",
    "6.3_Evolucio_p07_1.jpg": "Gyökér- és szármetszet, kambium (növényi szervek)",
    "6.3_Evolucio_p09_1.jpg": "Különböző testméretű kutyák – hasonlóság és eltérés",
    "6.3_Evolucio_p10_1.jpg": "Hardy–Weinberg-modell, populációgenetika",
    "6.3_Evolucio_p14_1.jpg": "Populációgenetikai számítás (p, q, 2pq)",
    "6.3_Evolucio_p15_1.jpg": "Evolúciós folyamatok a populációkban",
    "6.3_Evolucio_p19_1.jpg": "Genetikai sodródás, alapítóelv",
    "6.3_Evolucio_p30_1.jpg": "Evolúciós fa, homológ szervek és molekuláris rokonság",
    "6.4_A_bioszfera_evolucioja_p06_1.jpg": "A Miller–Urey-kísérlet berendezése",
    "site-05-fizkemia.png": "Logisztikus növekedési görbe, ozmózis és plazmolízis",
    "site-06-zsirok.png": "Triglicerid szerkezete és a zsírok emulgeálása",
    "site-08-biuret.png": "Griffith és Avery kísérlete – a DNS mint örökítőanyag",
    "site-10-replikacio.png": "DNS-replikáció és PCR",
    "site-13-sejtalkotok.png": "Növényi sejt: sejtfal, zöld színtest, vakuólum",
    "site-14-exportfeherje.png": "Fehérjetranszport: ER – Golgi – sejthártya",
    "site-15-emesztes.png": "A sejten belüli emésztés (lizoszóma)",
    "site-16-mitozis.png": "A mitózis végszakasza, telofázis",
    "site-17-receptor.png": "Szteroidhormon-receptor és cAMP-jelátvitel",
    "site-18-fag-ciklus.png": "Bakteriofág litikus/lizogén ciklusa, retrovírus",
    "site-19-eukariotak.png": "A nitrogén körforgása (baktériumok szerepe)",
    "site-21-szovetek.png": "Növényi sejtek és szövetek mikroszkópos képe",
    "site-22-szervek.png": "Testméret és rokonság összehasonlítása",
    "site-23-fas-szar.png": "Fás szár keresztmetszete (xilém, floém, kambium)",
    "site-24-level-stoma.png": "Kétszikű levél metszete és a gázcserenyílás (stoma)",
    "site-25-auxin.png": "Auxin és a növényi növekedés kísérletei",
    "site-27-izomszovet.png": "Harántcsíkolt vázizomszövet felépítése",
    "site-29-hormonok.png": "Hormonális visszacsatolás, ADH és a női ciklus",
    "site-30-bor.png": "Az emberi bőr rétegei (felhám, irha, bőralja)",
    "site-32-emelo.png": "Emelők az emberi testben és a vázizom felépítése",
    "site-33-vazizom.png": "Neuromuszculáris szinapszis, izom-ATP és oxigénkötés",
    "site-34-maj.png": "A máj, az epeutak és a máj sinusoidjai",
    "site-35-belyhok.png": "Bélbolyhok és a tápanyag-felszívás felülete",
    "site-36-legzes.png": "Légzőmozgások és tüdőtérfogatok",
    "site-37-tudo.png": "Tüdő felépítése, hörgők és alveolusok",
    "site-38-verlemezke.png": "A vér alakos elemei: vérsejtek és vérlemezkék",
    "site-39-vese.png": "Szűrés és visszaszívás a kapillárisban (vese működése)",
    "site-40-loewi.png": "Loewi kísérlete – a kémiai ingerületátvitel bizonyítéka",
    "site-41-dializis.png": "Dialízis – az ozmózis orvosi alkalmazása",
    "site-42-gerincvelo.png": "A gerincvelő keresztmetszete és ingervezető pályái",
    "site-43-reflex-palyak.png": "Reflexív lefutása és gerincvelői szakaszok",
    "site-44-reflex.png": "Szomatikus és vegetatív reflexívek"
  };
  var MAP = {
    "bio-biosz-1-1": ["1.1_A_biologia_tudomanya_p06_1.jpg"],
    "bio-biosz-1-2": ["site-05-fizkemia.png","site-41-dializis.png"],
    "bio-biosz-1-3": ["1.1_A_biologia_tudomanya_p07_1.jpg"],
    "bio-biosz-1-4": ["site-08-biuret.png"],
    "bio-biosz-1-5": ["1.1_A_biologia_tudomanya_p10_1.jpg"],
    "bio-biosz-2-1": ["site-06-zsirok.png"],
    "bio-biosz-2-2": ["2.2_Azanyagcserefolyamatai_p07_1.jpg","2.2_Azanyagcserefolyamatai_p15_1.jpg"],
    "bio-biosz-2-3": ["site-13-sejtalkotok.png","site-14-exportfeherje.png"],
    "bio-biosz-2-4": ["2.2_Azanyagcserefolyamatai_p16_1.jpg","site-16-mitozis.png"],
    "bio-biosz-2-5": ["2.2_Azanyagcserefolyamatai_p23_1.jpg"],
    "bio-biosz-2-6": ["2.2_Azanyagcserefolyamatai_p28_1.jpg"],
    "bio-biosz-3-1": ["site-18-fag-ciklus.png"],
    "bio-biosz-3-2": ["site-21-szovetek.png","site-23-fas-szar.png","site-25-auxin.png"],
    "bio-biosz-3-3": ["site-24-level-stoma.png","6.3_Evolucio_p30_1.jpg"],
    "bio-biosz-3-4": ["site-23-fas-szar.png"],
    "bio-biosz-3-5": ["6.3_Evolucio_p30_1.jpg"],
    "bio-biosz-4-1": ["site-27-izomszovet.png","site-32-emelo.png"],
    "bio-biosz-4-2": ["site-38-verlemezke.png"],
    "bio-biosz-4-3": ["site-37-tudo.png","site-39-vese.png"],
    "bio-biosz-4-4": ["site-29-hormonok.png","site-42-gerincvelo.png"],
    "bio-biosz-4-5": ["site-40-loewi.png","site-43-reflex-palyak.png"],
    "bio-biosz-4-6": ["site-38-verlemezke.png"],
    "bio-biosz-4-7": ["site-17-receptor.png"],
    "bio-biosz-5-1": ["6.3_Evolucio_p10_1.jpg"],
    "bio-biosz-5-2": ["site-10-replikacio.png","site-08-biuret.png"],
    "bio-biosz-5-3": ["6.3_Evolucio_p30_1.jpg"],
    "bio-biosz-5-4": ["6.3_Evolucio_p10_1.jpg","6.3_Biotechnologia_p10_1.jpg"],
    "bio-biosz-5-5": ["6.3_Evolucio_p14_1.jpg"],
    "bio-biosz-5-6": ["6.4_A_bioszfera_evolucioja_p06_1.jpg"],
    "bio-biosz-6-1": ["site-05-fizkemia.png"],
    "bio-biosz-6-2": ["5.4_Okoszisztema_p07_1.jpg"],
    "bio-biosz-6-3": ["5.4_Okoszisztema_p06_1.jpg"],
    "bio-biosz-6-4": ["5.4_Okoszisztema_p02_1.jpg","5.4_Okoszisztema_p03_1.jpg"],
    "bio-biosz-6-5": ["5.4_Okoszisztema_p08_1.jpg"],
    "bio-biosz-6-6": ["5.4_Okoszisztema_p09_1.jpg"],
    "bio-biosz-kieg-1112": ["1.1_A_biologia_tudomanya_p06_1.jpg"],
    "bio-biosz-kieg-42": ["site-30-bor.png"],
    "bio-biosz-kieg-441": ["site-35-belyhok.png"],
    "bio-biosz-kieg-48112": ["site-44-reflex.png"],
    "bio-biosz-kieg-561": ["5.4_Okoszisztema_p09_1.jpg"],
    "bio-biosz-potlas-1112": ["1.1_A_biologia_tudomanya_p06_1.jpg"],
    "bio-biosz-potlas-42": ["site-30-bor.png"],
    "bio-biosz-potlas-441": ["site-35-belyhok.png"],
    "bio-biosz-potlas-48112": ["site-42-gerincvelo.png"],
    "bio-biosz-potlas-561": ["5.4_Okoszisztema_p06_1.jpg"]
  };
  Object.keys(d.content).forEach(function (tid) {
    (d.content[tid].sections || []).forEach(function (s) {
      var files = MAP[s.id];
      if (!files || !files.length || s.__bioszFigure) return;
      s.__bioszFigure = true;
      var imgs = files.map(function (f) {
        return "<img src=\"assets/img/" + f + "\" alt=\"" + (LABEL[f] || f) + "\">";
      }).join("");
      var caps = files.map(function (f) { return LABEL[f] || f; }).join("; ");
      s.html = "<figure class=\"theory-figure\">" + imgs +
        "<figcaption>Illusztráció: " + caps + ". Forrás: bioszfera.com (képek a megfelelő jegyzetfejezetekből).</figcaption></figure>" + s.html;
    });
  });
})();
