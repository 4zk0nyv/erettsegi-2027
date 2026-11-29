/* Érettségi 2027 – hivatalos írásbeli vizsgaidőpontok (2027. május).
   Egyetlen karbantartható adatforrás; a felületen sehol nincs külön dátum.

   Forrás: 1/2026. (VII. 31.) OGYM rendelet a 2026/2027. tanév rendjéről,
   2. melléklet, „3. A 2027. évi május–júniusi írásbeli érettségi vizsgák”.
   https://net.jogtar.hu/jogszabaly?docid=A2600001.OGM
   Ellenőrizve: 2026-11-29.

   A `start` Europe/Budapest (2027 májusában CEST, UTC+02:00) szerinti,
   egyértelmű időpont. A `row` a 2. melléklet 3. táblázatának sorszáma.
   Az emelt és középszintű vizsgát a rendelet ugyanabban a sorban,
   ugyanazzal az időponttal tünteti fel – ezért osztják meg a két szint
   ugyanazt az időpontot (nem egymásból való következtetés). */
(function () {
  "use strict";

  window.ERETTSEGI_VIZSGAIDOPONTOK = {
    meta: {
      source: "1/2026. (VII. 31.) OGYM rendelet, 2. melléklet, 3. táblázat",
      url: "https://net.jogtar.hu/jogszabaly?docid=A2600001.OGM",
      checked: "2026-11-29",
      timeZone: "Europe/Budapest"
    },
    subjects: {
      "magyar-kozep": {
        name: "Magyar nyelv és irodalom",
        date: "2027-05-03", time: "09:00", row: 2,
        start: "2027-05-03T09:00:00+02:00"
      },
      "matematika-kozep": {
        name: "Matematika",
        date: "2027-05-04", time: "09:00", row: 3,
        start: "2027-05-04T09:00:00+02:00"
      },
      "tortenelem-kozep": {
        name: "Történelem",
        date: "2027-05-05", time: "09:00", row: 4,
        start: "2027-05-05T09:00:00+02:00"
      },
      "angol-kozep": {
        name: "Angol nyelv",
        date: "2027-05-06", time: "09:00", row: 5,
        start: "2027-05-06T09:00:00+02:00"
      },
      "bio-emelt": {
        name: "Biológia (emelt és közép szint)",
        date: "2027-05-11", time: "08:00", row: 9,
        start: "2027-05-11T08:00:00+02:00"
      },
      "bio-kozep": {
        name: "Biológia (emelt és közép szint)",
        date: "2027-05-11", time: "08:00", row: 9,
        start: "2027-05-11T08:00:00+02:00"
      },
      "kemia-emelt": {
        name: "Kémia (emelt és közép szint)",
        date: "2027-05-13", time: "08:00", row: 13,
        start: "2027-05-13T08:00:00+02:00"
      }
    }
  };
})();
