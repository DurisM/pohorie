// TU PÍŠEŠ SVOJE TEXTY. Uprav len to, čo je medzi `spätnými apostrofmi`, ulož a obnov stránku.
window.TEXTY = {
  nadpis: `Kávové pohoria`,
  venovanie: `Pre Elču`,
  uvod: `Hory z tvojich vlastných káv. Ťukni na horu.`,
  tlacidlo: `Vyraziť`,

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

  // znacka = farba turistickej značky: srdce (červená) | tulipan (modrá) | rozeta (zelená) | labut (žltá)
  vrcholy: {
    vsrdci:  { nazov: `Dvojitá srdcovka`, typ: `srdce v srdci`,         znacka: `srdce` },
    tulipan: { nazov: `Tulipánový štít`,  typ: `tulipán`,               znacka: `tulipan` },
    vrstvy:  { nazov: `Vrstevnica`,       typ: `viacvrstvový tulipán`,  znacka: `tulipan` },
    vlny:    { nazov: `Vejárová stena`,   typ: `vlnité srdce`,          znacka: `rozeta` },
    srdce:   { nazov: `srdcøvka`,         typ: `srdce`,                 znacka: `srdce` },
    kridla:  { nazov: `Okrídlený vrch`,   typ: `tulipán s krídlami`,    znacka: `tulipan` },
    rozeta:  { nazov: `Papradie`,         typ: `rozeta`,                znacka: `rozeta` },
    labut:   { nazov: `Labutí štít`,      typ: `labuť`,                 znacka: `labut` },
    // nahlad = čo je na úvode namiesto názvu; názov sa ukáže až po otvorení hory
    nas:     { nahlad: `?`, nazov: `A akú kávu urobíš mne?`, typ: ``,               znacka: `srdce` },
  },
};
