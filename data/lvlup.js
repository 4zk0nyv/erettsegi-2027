/* lvlUP (https://lvlmeup.hu/letoltesek/) – kémia szóbeli A-tétel gyűjtemény és tanulási segédanyagok.
   A letöltött PDF-ket az ÁSZF 6.4 pontja miatt nem másoljuk az alkalmazásba.
   A tételek címei és a segédanyagok rövid leírása saját összefoglaló, forráshivatkozással és
   az eredeti anyagra mutató linkkel. A teljes kidolgozás nem kerül be a projektbe. */
(function () {
  "use strict";

  window.ERETTSEGI_LVLUP = {
    sourcePage: "https://lvlmeup.hu/letoltesek/",
    authors: "Dr. Dorkó Éva és Dr. Szabó Márk (lvlUP)",

    aCollection: {
      title: "Szóbeli A-tételek gyűjteménye",
      pdfUrl: "https://lvlmeup.hu/wp-content/letoltesek/Ke%CC%81mia%20szo%CC%81beli%20A%20te%CC%81telek.pdf",
      note: "A gyűjtemény korábbi vizsgákon ténylegesen előfordult tételeket tartalmaz. Nem hivatalos tételsor és nem a teljes aktuális tételsor: a vizsgaszervező által kiadott tételek és a 2024-es követelmény irányadók. Az itt megjelenő tételek kifejtését a megfelelő tananyagleckékben találod.",
      groups: [
        {
          id: "altalanos", title: "Általános kémia",
          items: [
            { n: 1, title: "A kémiai jelrendszer" },
            { n: 2, title: "Az atom felépítése, az elektronszerkezet, a periódusos rendszer" },
            { n: 3, title: "Atomok és ionok" },
            { n: 4, title: "A kovalens kötés, a molekulák alakja és polaritása" },
            { n: 5, title: "A delokalizált π-kötések kialakulásának feltételei, jellemzői" },
            { n: 6, title: "Három atomból álló molekulák jellemzése" },
            { n: 7, title: "A molekulák térszerkezete" },
            { n: 8, title: "Molekulaszerkezet" },
            { n: 9, title: "Az ionok, az ionos kötés és az ionrácsos anyagok" },
            { n: 10, title: "Ionos és fémes kötés" },
            { n: 11, title: "A fémrács és a fémes kötés jellemzése, kialakulása" },
            { n: 12, title: "Az ionos és a kovalens kötés" },
            { n: 13, title: "Elsőrendű és másodrendű kötések, kötéserősség" },
            { n: 14, title: "Másodrendű kémiai kötések és a molekularácsos anyagok" },
            { n: 15, title: "A hidrogénkötés" },
            { n: 16, title: "Rácstípusok" },
            { n: 17, title: "Anyagi halmazok, halmazállapotok" },
            { n: 18, title: "Keverékek" },
            { n: 19, title: "Oldatok" },
            { n: 20, title: "Termokémiai alapfogalmak és összefüggések, a reakciók energiaviszonyai" },
            { n: 21, title: "A kémiai reakciók csoportosítása és sebessége" },
            { n: 22, title: "Dinamikus egyensúlyra vezető kémiai folyamatok" },
            { n: 23, title: "Savak és bázisok vizes oldatainak kémhatása" },
            { n: 24, title: "A víz kémiai tulajdonságai" },
            { n: 25, title: "Sóoldatok kémhatása" },
            { n: 26, title: "Az oxidációs szám fogalma, meghatározásának elvei" },
            { n: 27, title: "Redoxireakciók szervetlen és szerves vegyületek esetében" },
            { n: 28, title: "Redoxifolyamatok, galvánelemek" },
            { n: 29, title: "Az elektrolízis fogalma, elvi működése, feltételei és főbb törvényszerűségei" },
            { n: 30, title: "Az elektrolízis és mennyiségi viszonyai" }
          ]
        },
        {
          id: "szervetlen", title: "Szervetlen kémia",
          items: [
            { n: 31, title: "A hidrogén jellemzése" },
            { n: 32, title: "Halogénelemek, a klór" },
            { n: 33, title: "A hidrogén-halogenidek összehasonlítása" },
            { n: 34, title: "A NaCl és a hidrogén-halogenidek" },
            { n: 35, title: "A hidrogén-klorid és a sósav szervetlen és szerves reakciókban" },
            { n: 36, title: "A klór: szervetlen klórvegyületek, klórozott szénhidrogének" },
            { n: 37, title: "A bróm tulajdonságai, reakciói szervetlen és szerves anyagokkal" },
            { n: 38, title: "A második periódus kétatomos elemi gázainak összehasonlítása" },
            { n: 39, title: "Az elemek allotrópiájának bemutatása: szén, oxigén, kén, foszfor" },
            { n: 40, title: "A levegő alkotórészei" },
            { n: 41, title: "Az oxigén és vegyületei" },
            { n: 42, title: "A víz fizikai tulajdonságai" },
            { n: 43, title: "A víz és a kén-hidrogén összehasonlító jellemzése" },
            { n: 44, title: "A kén jellemzése" },
            { n: 45, title: "A kén és az oxigén összehasonlítása" },
            { n: 46, title: "A kén és oxidjai jellemzése" },
            { n: 47, title: "A kén-dioxid és a szén-dioxid összehasonlító jellemzése" },
            { n: 48, title: "A sósav (HCl) és a kénsav (H₂SO₄) összehasonlítása" },
            { n: 49, title: "A nátrium-hidroxid és a sósav összehasonlítása" },
            { n: 50, title: "A kénsav és a salétromsav összehasonlítása" },
            { n: 51, title: "A salétromsav jellemzése" },
            { n: 52, title: "Az ammónia fizikai és kémiai tulajdonságai" },
            { n: 53, title: "A nitrogén és fontosabb oxidjai" },
            { n: 54, title: "A foszfor és legfontosabb vegyületei" },
            { n: 55, title: "A szén" },
            { n: 56, title: "A szén és a szilícium összehasonlító jellemzése" },
            { n: 57, title: "A szén-monoxid és a szén-dioxid összehasonlító jellemzése" },
            { n: 58, title: "A fémrácsos anyagok általános jellemzése" },
            { n: 59, title: "Fémek csoportosítása, redoxi sajátságai" },
            { n: 60, title: "Az alkálifémek jellemzése" },
            { n: 61, title: "A nátrium és vegyületeinek jellemzése" },
            { n: 62, title: "Az alkálifémek és az alkáliföldfémek összehasonlítása" },
            { n: 63, title: "A kalcium és a magnézium jellemzése" },
            { n: 64, title: "Az alkáliföldfémek vegyületeinek jellemzése" },
            { n: 65, title: "Az alumínium jellemzése" },
            { n: 66, title: "A p-mező fémei" },
            { n: 67, title: "A vascsoport elemeinek jellemzése" },
            { n: 68, title: "A vas és az alumínium összehasonlító elemzése" },
            { n: 69, title: "A vas és a réz összehasonlító jellemzése" },
            { n: 70, title: "A rézcsoport elemeinek általános jellemzése" },
            { n: 71, title: "A nemesfémek (arany, ezüst, higany) jellemzése" }
          ]
        },
        {
          id: "szerves", title: "Szerves kémia",
          items: [
            { n: 72, title: "Szerves vegyületek csoportosítása" },
            { n: 73, title: "Az alkánok általános jellemzése" },
            { n: 74, title: "A szerves vegyületek izomériája" },
            { n: 75, title: "A szénhidrogének ipari jelentősége, energiagazdálkodás" },
            { n: 76, title: "A metán és az etén összehasonlító jellemzése" },
            { n: 77, title: "Az alkének általános jellemzése" },
            { n: 78, title: "Több kettős kötést tartalmazó szénhidrogének" },
            { n: 79, title: "Az acetilén és az etén összehasonlítása" },
            { n: 80, title: "Az acetilén (etin) jellemzése" },
            { n: 81, title: "A benzol jellemzése" },
            { n: 82, title: "Az aromás szénhidrogének általános jellemzése" },
            { n: 83, title: "A benzol, a piridin és a pirimidin összehasonlítása" },
            { n: 84, title: "Szénhidrogének és halogénezett származékaik reakciótípusai" },
            { n: 85, title: "A nátrium-hidroxid szerepe a szerves kémiai reakciókban" },
            { n: 86, title: "Az egyértékű alkoholok általános jellemzése" },
            { n: 87, title: "Az etil-alkohol és a dietil-éter összehasonlító jellemzése" },
            { n: 88, title: "A hidroxivegyületek jellemzése" },
            { n: 89, title: "Az oxovegyületek fogalma és funkciós csoportjai" },
            { n: 90, title: "Az aldehidek és ketonok összehasonlító jellemzése" },
            { n: 91, title: "Az egyszerű funkciós csoportot tartalmazó oxigéntartalmú vegyületek összehasonlító jellemzése" },
            { n: 92, title: "A konstitúciós izomer éterek és alkoholok, illetve az oxovegyületek összehasonlító jellemzése" },
            { n: 93, title: "Karbonsavak jellemzése" },
            { n: 94, title: "A hangyasav és az ecetsav összehasonlító jellemzése" },
            { n: 95, title: "A karbonsav-észterek előállítása, fizikai és kémiai jellemzőik" },
            { n: 96, title: "A zsírok és olajok részletes jellemzése és összehasonlítása" },
            { n: 97, title: "Az aminok jellemzése" },
            { n: 98, title: "Aminok és amidok összehasonlító jellemzése" },
            { n: 99, title: "Nitrogénatom beépülésének lehetőségei szerves molekulákba" },
            { n: 100, title: "A nitrogéntartalmú heteroaromás vegyületek összehasonlító jellemzése" },
            { n: 101, title: "A monoszacharidok általános jellemzése" },
            { n: 102, title: "A diszacharidok jellemzése és összehasonlítása" },
            { n: 103, title: "A szőlőcukor és a répacukor összehasonlító jellemzése" },
            { n: 104, title: "A poliszacharidok általános jellemzése" },
            { n: 105, title: "Az aminosavak általános jellemzése" },
            { n: 106, title: "Nukleinsavak" },
            { n: 107, title: "Műanyagok" }
          ]
        }
      ]
    },

    /* Tanulási segédanyagok – nem szóbeli tételek. Rövid, saját megfogalmazású
       leírás + link az eredeti, ingyenesen letölthető PDF-hez. */
    resources: [
      {
        id: "lvl-csapadekok", title: "Csapadékok listája és színei",
        summary: "A vizsgán gyakran előforduló csapadékok összegyűjtése színekkel. A színek nem szerepelnek a függvénytáblázatban, ezért érdemes külön átismételni őket.",
        url: "https://lvlmeup.hu/wp-content/letoltesek/Csapadekok.pdf",
        topics: ["kemiai-valtozasok", "ph", "halogenelemek", "oxigencsoport", "nitrogen-csoport", "femek", "szen-csoport"]
      },
      {
        id: "lvl-szervetlen-nevek", title: "Szervetlen anyagok hétköznapi nevei",
        summary: "Szervetlen vegyületek köznapi neveinek és képleteinek jegyzéke (pl. szóda, mész, gálic, salétrom). A név ismerete nélkül egyébként egyszerű feladatok is elvesznek.",
        url: "https://lvlmeup.hu/wp-content/letoltesek/Szervetlen%20vegyuletek%20neve.pdf",
        topics: ["hidrogen", "halogenelemek", "oxigencsoport", "nitrogen-csoport", "szen-csoport", "femek", "energia"]
      },
      {
        id: "lvl-szerves-nevek", title: "Szerves anyagok hétköznapi nevei",
        summary: "Szerves vegyületek hétköznapi neveinek gyűjteménye képletekkel; a funkciós csoportok és a gyakori szóhasználat áttekintéséhez hasznos.",
        url: "https://lvlmeup.hu/wp-content/letoltesek/Szerves%20vegyuletek%20neve.pdf",
        topics: ["szerves-alapok", "szenhidrogenek", "halogen-tartalmu", "oxigen-tartalmu", "nitrogen-tartalmu", "szenhidratok", "feherjek", "muanyagok"]
      },
      {
        id: "lvl-szinek", title: "Színek a kémia érettségin",
        summary: "Szilárd anyagok, hidratált ionok, oldatok és gázok színeinek összegyűjtése – olyan információk, amelyek a függvénytáblázatban általában nem találhatók meg.",
        url: "https://lvlmeup.hu/wp-content/letoltesek/Szi%CC%81nek%20a%20ke%CC%81mia%20e%CC%81rettse%CC%81gin.pdf",
        topics: ["atomszerkezet", "halogenelemek", "oxigencsoport", "nitrogen-csoport", "femek", "szen-csoport", "oxigen-tartalmu", "feherjek", "szenhidratok"]
      },
      {
        id: "lvl-egyenletek", title: "Reakcióegyenletek gyűjteménye",
        summary: "A kémiaérettségin előforduló reakcióegyenletek átfogó gyűjteménye; a tananyag reakciói mellé gyakorlólistának alkalmas.",
        url: "https://lvlmeup.hu/wp-content/letoltesek/Reakcio%CC%81egyenletek.pdf",
        topics: ["kemiai-valtozasok", "egyenletekkel", "hidrogen", "halogenelemek", "oxigencsoport", "nitrogen-csoport", "szen-csoport", "femek", "szenhidrogenek", "oxigen-tartalmu", "nitrogen-tartalmu"]
      },
      {
        id: "lvl-egyensuly", title: "Egyensúlyi reakciók gyűjteménye",
        summary: "Megfordítható reakciók listája a megfelelő nyíl jelölésével. A nyíl helytelen használata pontlevonáshoz vezethet.",
        url: "https://lvlmeup.hu/wp-content/letoltesek/Reakcio%CC%81egyenletek%20-%20egyensu%CC%81ly.pdf",
        topics: ["egyensuly", "kemiai-valtozasok", "termokemia", "kemiai-kotesek"]
      }
    ]
  };
})();
