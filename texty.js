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
