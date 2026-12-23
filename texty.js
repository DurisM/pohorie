// TU PÍŠEŠ SVOJE TEXTY. Uprav len to, čo je medzi `spätnými apostrofmi`, ulož a obnov stránku.
window.TEXTY = {
  nadpis: `Kávové pohoria`,
  venovanie: `Pre Elču`,
  uvod: `Hory z tvojich vlastných káv. Ťukni na horu.`,
  tlacidlo: `Vyraziť`,

  // Odpočet, kým je stránka zamknutá. Čas odomknutia je v zamok.js. Tvary slov: 1, 2 až 4, 5 a viac
  odpocet: {
    nadpis: `Ešte chvíľu`, text: `Stránka sa otvorí 23. decembra o 23:59.`,
    hotovo: `Už je čas`, hotovoText: `Stránka je otvorená.`, vstup: `Vstúpiť`,
    hudba: `Ťukni a zahrá hudba`, hudbaMys: `Klikni a zahrá hudba`,
    dni: [`deň`, `dni`, `dní`], hodiny: [`hodina`, `hodiny`, `hodín`], minuty: [`minúta`, `minúty`, `minút`], sekundy: [`sekunda`, `sekundy`, `sekúnd`],
  },

  // Okienko pri prvom otvorení hôr. obr = ikona (start, hora, chodnik, sipky, otaznik, vlny, reproduktor) alebo kresba z knižky (rozeta, labut, vrstvy, srdce…)
  sprievodca: {
    otvorit: `Ako to tu funguje`, dalej: `Ďalej`, preskocit: `Preskočiť`, hotovo: `Ideme`,
    karty: [
      { nadpis: `Ako sa tu chodí`, body: [
        { obr: `start`,   text: `<b>Začni tlačidlom „Vyraziť“.</b> Priletíš k prvej hore.` },
        { obr: `hora`,    text: `<b>Potom sa môžeš hrať.</b> Ťukni na ktorúkoľvek horu a priletíš k nej.` },
        { obr: `chodnik`, text: `<b>Chodník</b> vedie od najstaršej kávy dole po najnovšiu na vrchole. Ťuknutím fotku zväčšíš.` },
        { obr: `sipky`,   text: `<b>Šípky</b> ťa vedú ďalej, z kávy na kávu aj z hory na horu. Sem sa vrátiš cez „Všetky hory“.` },
        { obr: `otaznik`, text: `<b>Jedna hora nemá meno.</b> Čo je na nej, zistíš, až keď ju otvoríš.` },
      ] },
      { nadpis: `Prečo je každá iná`, uvod: `Hory vyrástli z peny na tvojich kávach. Čo je na fotke biele, to je tu hrebeň. Každý tvar má vlastnú horu a vlastný svet.`, body: [
        { obr: `rozeta`, text: `<b>Papradie</b> je z rozety, lebo jej lístky vyzerajú ako papraď.` },
        { obr: `labut`,  text: `<b>Labutí štít</b> stojí v ľadovomodrej vode, ako sa na labuť patrí.` },
        { obr: `vrstvy`, text: `<b>Vrstevnica</b> sa volá ako čiara na turistickej mape, lebo tento tulipán má vrstvu na vrstve.` },
        { obr: `srdce`,  text: `<b>srdcøvka</b> je celá v štýle Twenty One Pilots, aj s prečiarknutým ø.` },
      ] },
      { nadpis: `Hudba`, body: [
        { obr: `vlny`,        text: `<b>V pozadí</b> hrajú melódie Twenty One Pilots vybrané ku každej hore.` },
        { obr: `reproduktor`, text: `<b>Reproduktor</b> v pravom hornom rohu hudbu vypne a zapne.` },
      ] },
    ],
  },

  // Sova, ktorá lieta v knižke „Ako na Latte Art“: bublina, keď si sadne, a okienko, keď ju niekto na druhý pokus chytí; znova = na čo sa potom občas spýta
  sova: { bublina: `Chyť ma!`, vypnut: `Vypnúť sovu`, zapnut: `Zapnúť sovu`, znova: `Chceš ma znova naháňať?`, nadpis: `Chytila si sovu!`, text: `Vyhrávaš zlatého bludišťáka.`, zavriet: `Zavrieť` },

  // Posledná hora: sem Elča napíše, kam pôjdete, a pošle ti to.
  list: {
    vyzva: `Kam pôjdeme? Napíš a pošli mi.`,
    poslat: `Poslať`,
    sukromie: `Text ostáva len v tomto prehliadači. Nikto ho neuvidí, kým ho nepošleš.`,
    neulozene: `Text sa tu nedá uložiť. Pošli ho skôr, než stránku zavrieš.`,
    skopirovane: `Skopírované. Vlož to do správy a pošli.`,
    neskopirovane: `Nepodarilo sa skopírovať. Označ text a skopíruj ho ručne.`,
  },

  // Zvuk a pesničky. Každá hora má vlastnú hudbu; tlačidlo s notou pustí skutočnú pesničku v prehrávači YouTube.
  // video = kód z adresy na YouTube, od a po = úsek v sekundách, ktorý sa opakuje
  hudba: { vstup: `Ťukni a vstúp`, vypnut: `Vypnúť zvuk`, zapnut: `Zapnúť zvuk`, otvorit: `Otvoriť na YouTube`, nejde: `Tu sa pesnička nedá prehrať. Otvor ju na YouTube.` },
  piesne: {
    uvod:    { nazov: `Stressed Out`,              video: `pXRviuL6vMY`, od: 55,  po: 110 },
    vsrdci:  { nazov: `Tear in My Heart`,          video: `nky4me4NP70`, od: 4,   po: 60 },
    tulipan: { nazov: `House of Gold`,             video: `mDyxykpYeu8`, od: 4,   po: 60 },
    vrstvy:  { nazov: `Saturday`,                  video: `FiXVRdotCEk`, od: 158, po: 214 },
    vlny:    { nazov: `Ride`,                      video: `Pw-0pbY9JeU`, od: 48,  po: 104 },
    srdce:   { nazov: `Heavydirtysoul`,            video: `r_9Kf0D5BTs`, od: 16,  po: 72 },
    kridla:  { nazov: `Levitate`,                  video: `uv_1AKKKJnk`, od: 56,  po: 112 },
    rozeta:  { nazov: `Trees`,                     video: `szp9x1ZlZn4`, od: 36,  po: 92 },
    labut:   { nazov: `Christmas Saves The Year`,  video: `ByK84WFMaJw`, od: 45,  po: 100 },
    nas:     { nazov: `Formidable`,                video: `UoNSBtZgtQ0`, od: 4,   po: 60 },
  },

  // znacka = farba turistickej značky: srdce (červená) | tulipan (modrá) | rozeta (zelená) | labut (žltá) | yolo (ružová)
  vrcholy: {
    vsrdci:  { nazov: `Dvojitá srdcovka`, typ: `srdce v srdci`,         znacka: `srdce` },
    tulipan: { nazov: `Tulipánový štít`,  typ: `tulipán`,               znacka: `tulipan` },
    vrstvy:  { nazov: `Vrstevnica`,       typ: `viacvrstvový tulipán`,  znacka: `tulipan` },
    vlny:    { nazov: `Vejárová stena`,   typ: `vlnité srdce`,          znacka: `rozeta` },
    srdce:   { nazov: `srdcøvka`,         typ: `srdce`,                 znacka: `srdce` },
    kridla:  { nazov: `Sovia hora`,       typ: `tulipán s krídlami`,    znacka: `tulipan` },
    rozeta:  { nazov: `Papradie`,         typ: `rozeta`,                znacka: `rozeta` },
    labut:   { nazov: `Labutí štít`,      typ: `labuť`,                 znacka: `labut` },
    yolo:    { nazov: `YOLO vrch`,        typ: `žije sa len raz`,       znacka: `yolo` },
    // nahlad = čo je na úvode namiesto názvu; názov sa ukáže až po otvorení hory
    nas:     { nahlad: `?`, nazov: `A akú kávu urobíš mne?`, typ: ``,               znacka: `srdce` },
  },
};
