// TU PÍŠEŠ SVOJE TEXTY. Uprav len to, čo je medzi `spätnými apostrofmi`, ulož a obnov stránku.
// Odkaz sa ukáže na vrchole danej hory. Prázdny vidno ako čiarkované miesto „sem príde tvoj odkaz“.
window.TEXTY = {
  nadpis: `Kávové pohorie`,
  venovanie: `Pre Elču`,
  uvod: `Hory z tvojich vlastných káv.`,
  tlacidlo: `Vyraziť`,

  // znacka = farba turistickej značky: srdce (červená) | tulipan (modrá) | rozeta (zelená) | labut (žltá)
  vrcholy: {
    vsrdci:  { nazov: `Dvojitá srdcovka`, typ: `srdce v srdci`,         znacka: `srdce`,   odkaz: `` },
    tulipan: { nazov: `Tulipánový štít`,  typ: `tulipán`,               znacka: `tulipan`, odkaz: `` },
    vrstvy:  { nazov: `Vrstevnica`,       typ: `viacvrstvový tulipán`,  znacka: `tulipan`, odkaz: `` },
    vlny:    { nazov: `Vejárová stena`,   typ: `vlnité srdce`,          znacka: `rozeta`,  odkaz: `` },
    srdce:   { nazov: `Srdcovka`,         typ: `srdce`,                 znacka: `srdce`,   odkaz: `` },
    kridla:  { nazov: `Okrídlený vrch`,   typ: `tulipán s krídlami`,    znacka: `tulipan`, odkaz: `` },
    rozeta:  { nazov: `Papradie`,         typ: `rozeta`,                znacka: `rozeta`,  odkaz: `` },
    labut:   { nazov: `Labutí štít`,      typ: `labuť`,                 znacka: `labut`,   odkaz: `` },
    nas:     { nazov: `Sem ideme spolu na kávu`, typ: ``,               znacka: `srdce`,   odkaz: `` },
  },
};
