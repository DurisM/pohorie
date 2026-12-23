// KNIŽKA LATTE ARTU: texty a pohyby kanvičky. Texty medzi `spätnými apostrofmi` sa dajú pokojne prepísať.
// Obrázok: stojíš hore, kanvička ide „od teba“ nadol, hrot kresby je dole. Šálka má polomer 1, stred je 0,0.
// Pohyby (d = sekundy, v = výška hubičky v cm, n = náklon šálky 0 až 1):
//   mix = miešanie z výšky | drz = drží na mieste, A je plocha mlieka | vlny = kývanie, k kmitov, šírka w | tah = ťahá stopu cez body | rez = tenký prúd cez kresbu | otoc = otočí šálku | bod = bodka lyžičkou alebo špajdľou
window.NAVODY=(()=>{
const mix=(plno,d=3)=>({t:'mix',d,plno,v:8,n:1}),drz=(x,y,A,o={})=>({t:'drz',x,y,A,d:.6+A*11,v:1,n:.6,...o}),vlny=(x0,y0,x1,y1,k,w0,w1,A,o={})=>({t:'vlny',x0,y0,x1,y1,k,w0,w1,A,d:k*.3,v:1,n:.5,...o}),rez=(x0,y0,x1,y1,o={})=>({t:'rez',x0,y0,x1,y1,sila:.72,s:.047,d:1.1,v:5,n:0,...o}),tah=(b,A,o={})=>({t:'tah',b,A,d:1.6,v:1,n:.2,...o}),otoc=o=>({t:'otoc',o,d:1.3,v:4,n:.3}),bod=(x,y,r,hneda)=>({t:'bod',x,y,r,hneda,d:.7,v:4,n:0});
return{
priprava:{nadpis:`Skôr než začneš`,mlieko:{nadpis:`Mlieko`,body:[
 `Začni so studeným mliekom z chladničky. Máš viac času a pena vyjde jemnejšia.`,
 `Vzduch pusti len na pár sekúnd na začiatku, kým mlieko jemne syčí. Potom trysku ponor a nechaj mlieko krúžiť.`,
 `Prestaň okolo 60 °C. Keď kanvičku ledva udržíš v dlani, je hotovo.`,
 `Bublinky vyklep o stôl a mliekom zakrúž, kým sa leskne ako mokrá farba.`],tip:`Husté mlieko robí fľaky, riedke sa rozutečie. Hľadáš tekutú smotanu. Na tulipány a rozetu radšej o chlp redšie.`},
 ruky:{nadpis:`Ruky`,body:[
 `Vysoko, asi 8 cm: mlieko sa ponorí pod kávu a nič nekreslí. Takto miešaš.`,
 `Nízko, asi 1 cm: biela zostane na hladine. Takto kreslíš.`,
 `Tenký prúd z 5 cm: kresbu prereže a stiahne do hrotu.`],tip:`Šálku nakloň ku kanvičke a pri liatí ju pomaly vyrovnávaj. Hubička sa tak dostane k hladine skôr, než je šálka plná.`,
 obrazok:`Na všetkých obrázkoch stojíš hore. „K sebe“ je nahor, „od seba“ nadol.`}},
tvary:[
{id:'bodka',nazov:`Bodka`,uroven:1,uvod:`Vyzerá ako nič, ale je v každej kresbe.`,kroky:[
 {nazov:`Zmiešaj`,text:`Šálku nakloň. Lej tenko z výšky do stredu, kým nie je do polovice plná.`,a:[mix(.5)]},
 {nazov:`Zníž`,text:`Polož hubičku tesne nad hladinu a pridaj prúd. Biela sa zjaví sama.`,a:[drz(0,-.08,.07)]},
 {nazov:`Drž`,text:`Nehýb sa. Bodka rastie, ty len vyrovnávaš šálku. Potom prúd zastav a zdvihni.`,a:[drz(0,-.08,.17,{n:0,dalej:1})]}],
 chyby:[[`Biela sa neukázala`,`Hubička je privysoko alebo leješ pomaly.`],[`Bodka uteká nabok`,`Kanvička nejde kolmo na ucho šálky.`]],tip:`Cvič s vodou a kvapkou saponátu. Ruky sa učia rovnako a káva zostane na pitie.`},
{id:'srdce',hora:'srdce',nazov:`Srdce`,uroven:1,uvod:`Bodka, ktorá dostala odvahu.`,kroky:[
 {nazov:`Zmiešaj`,text:`Tenký prúd z výšky do stredu, asi do polovice šálky.`,a:[mix(.5)]},
 {nazov:`Nalej bodku`,text:`Hubičku zníž k hladine kúsok nad stred a pridaj prúd. Nechaj bielu narásť.`,a:[drz(0,-.1,.24)]},
 {nazov:`Prerež`,text:`Zdvihni kanvičku, stenči prúd a prejdi stredom od seba. Plynule, ako keď vzlieta lietadlo.`,a:[rez(0,-.7,0,.74,{sila:.76,s:.07})]}],
 chyby:[[`Srdce je cibuľa`,`Rez bol pomalý alebo hrubý. Najprv zdvihni, až potom choď.`],[`Srdce sa potopilo`,`Pri reze si zaváhala a mlieko ho stiahlo dole.`]],tip:`Menej miešania na začiatku znamená väčšie srdce. Viac miešania znamená menšie, ale pevnejšie.`},
{id:'vlny',hora:'vlny',nazov:`Vlnité srdce`,uroven:2,uvod:`Srdce, ktoré sa trochu triaslo.`,kroky:[
 {nazov:`Zmiešaj`,text:`Lej z výšky, no skonči skôr než pri srdci. Vlny potrebujú miesto.`,a:[mix(.42)]},
 {nazov:`Kývaj na mieste`,text:`Hubička pri hladine, prúd silnejší. Kývaj z boku na bok ako kyvadlo a cúvaj len o kúsok.`,a:[vlny(0,.2,0,-.16,8,.25,.13,.036,{crema:.017})]},
 {nazov:`Prerež`,text:`Prestaň kývať, zdvihni a tenkým prúdom prejdi stredom. Vlny sa zložia do vejára.`,a:[rez(0,-.75,0,.8)]}],
 chyby:[[`Vlny sú zubaté`,`Kývanie nemá rytmus. Pomáha počítať si alebo si pustiť hudbu.`],[`Všetko je biele`,`Kývaš primálo alebo je mlieko prihusté.`]],tip:`Kývaj prstami, nie celou rukou. Úzko a rýchlo pre jemné pásiky, zoširoka pre hrubé.`},
{id:'vsrdci',hora:'vsrdci',nazov:`Srdce v srdci`,uroven:2,uvod:`Jedno objíma druhé.`,kroky:[
 {nazov:`Zmiešaj`,text:`Z výšky len do polovice, budeš liať dvakrát.`,a:[mix(.45)]},
 {nazov:`Vonkajšie srdce`,text:`Zníž k hladine a párkrát jemne zakývaj. Zastav prúd zdvihnutím a zaklonením kanvičky.`,a:[vlny(0,.16,0,.04,4,.26,.2,.04,{crema:.018})]},
 {nazov:`Vnútorné srdce`,text:`Začni o kúsok bližšie k sebe a bodku zatlač dopredu do prvého srdca. To sa okolo nej ovinie.`,a:[drz(0,-.14,.135,{crema:.026})]},
 {nazov:`Prerež`,text:`Zdvihni a jedným ťahom prejdi obe srdcia.`,a:[rez(0,-.75,0,.8,{s:.055})]}],
 chyby:[[`Srdcia sa zliali`,`Medzi nimi si nezastavila prúd. Hnedá linka vznikne len z prestávky.`],[`Druhé sa neujalo`,`Leješ z výšky. Pred každou vrstvou sa vráť k hladine.`]],tip:`Druhú bodku lej pokojne. Čím dlhšie tlačíš, tým viac ju prvé srdce objíme.`},
{id:'tulipan',hora:'tulipan',nazov:`Tulipán`,uroven:3,uvod:`Lej, zastav, lej, zastav.`,kroky:[
 {nazov:`Zmiešaj`,text:`Z výšky tesne pod polovicu šálky.`,a:[mix(.42)]},
 {nazov:`Prvý lupeň`,text:`Hubičku polož k hladine kúsok za stred, od seba. Nalej bodku a zastav.`,a:[drz(0,.14,.15)]},
 {nazov:`Druhý lupeň`,text:`Začni bližšie k sebe a zatlač do prvého. Zmení sa na polmesiac.`,a:[drz(0,-.02,.12,{ty:.01,crema:.026})]},
 {nazov:`Púčik`,text:`Cúvni ešte viac, nalej malú bodku a nechaj ju stáť osamote.`,a:[drz(0,-.5,.042)]},
 {nazov:`Prerež`,text:`Zdvihni, stenči prúd a prejdi rovno cez všetko. To je stonka.`,a:[rez(0,-.8,0,.82)]}],
 chyby:[[`Z tulipánu je fľak`,`Prúd sa medzi vrstvami nezastavil.`],[`Vrstvy utekajú nabok`,`Šálka sa otáča. Drž ju pevne a hýb len kanvičkou.`]],tip:`Prúd zastavíš tak, že kanvičku naraz nadvihneš a zakloníš. Skús to najprv naprázdno.`},
{id:'macko',nazov:`Macko`,uroven:3,uvod:`Trocha podvádzania so špajdľou.`,kroky:[
 {nazov:`Zmiešaj`,text:`Z výšky do dvoch tretín šálky.`,a:[mix(.64)]},
 {nazov:`Hlava`,text:`Nízko do stredu nalej veľkú bodku a nerež ju.`,a:[drz(0,.05,.26)]},
 {nazov:`Ňufák`,text:`Zastav a do spodnej polovice hlavy nalej menšiu bodku.`,a:[drz(0,.2,.028,{crema:.022})]},
 {nazov:`Uši`,text:`Lyžičkou polož dve kôpky peny na horný okraj hlavy.`,a:[bod(-.42,-.42,.14),bod(.42,-.42,.14)]},
 {nazov:`Oči a nos`,text:`Špajdľu namoč do kávovej peny a urob tri bodky. Hotovo, pozerá na teba.`,a:[bod(-.2,-.08,.045,1),bod(.2,-.08,.045,1),bod(0,.13,.055,1)]}],
 chyby:[[`Oči slzia`,`Pena je riedka. Počkaj pár sekúnd, kým sa hladina upokojí.`],[`Macko schudol`,`Hlavu lej nízko a silnejším prúdom.`]],tip:`Špajdľu po každej bodke utri. Uši mu ukradni z posledných milimetrov peny v kanvičke.`},
{id:'yolo',nazov:`Nápis YOLO`,uroven:3,uvod:`Život je hra. Toto je level káva.`,kroky:[
 {nazov:`Zmiešaj`,text:`Telefón odlož, toto je offline zážitok. Z výšky tesne pod polovicu šálky.`,a:[mix(.45)]},
 {nazov:`Y`,text:`Nízko potiahni dlhú nohu a k nej krátku ruku. Komfortná zóna končí na okraji šálky. +50 bodov.`,a:[tah([[-.7,-.28],[-.58,-.02],[-.58,.3]],.028),tah([[-.38,-.3],[-.46,-.17],[-.56,-.02]],.017,{d:1})]},
 {nazov:`O`,text:`Nalej bodku a do stredu pichni špajdľu namočenú v káve. Ak sa na teba pozerá, je to správne.`,a:[drz(-.18,.02,.05),bod(-.18,.02,.12,1)]},
 {nazov:`L`,text:`Jeden ťah od seba a na konci doprava. Nerozmýšľaj, za to sa body strhávajú.`,a:[tah([[.17,-.32],[.17,.02],[.18,.28],[.36,.28]],.032)]},
 {nazov:`Druhé O`,text:`To isté ešte raz. Druhý život nemáš, druhé O áno.`,a:[drz(.56,.02,.045),bod(.56,.02,.11,1)]},
 {nazov:`Úsmev`,text:`Zvyšným mliekom potiahni oblúk pod nápis. Neber sa vážne, káva to tiež nerobí.`,a:[tah([[-.42,.6],[-.2,.7],[0,.73],[.2,.7],[.42,.6]],.014)]}],
 chyby:[[`Vyšlo ti YOGA`,`Zhlboka dýchaj. Aj to je životný štýl.`],[`Písmená sa zliali`,`Medzi nimi zastav prúd. Odvaha áno, potopa nie.`]],tip:`Kto sa bojí, kreslí písmená špajdľou. Ty ich lej rovno z kanvičky, žije sa len raz.`},
{id:'vrstvy',hora:'vrstvy',nazov:`Viacvrstvový tulipán`,uroven:4,uvod:`Tulipán, ktorý nevedel prestať.`,kroky:[
 {nazov:`Zmiešaj`,text:`Len asi do tretiny. Čím viac vrstiev, tým menej základu.`,a:[mix(.32)]},
 {nazov:`Dve široké`,text:`Dve väčšie bodky za stredom. Druhú začni o kúsok bližšie k sebe, nech zatlačí do prvej.`,a:[drz(0,.22,.11,{crema:.026}),drz(0,.12,.088,{crema:.026})]},
 {nazov:`Tri menšie`,text:`Stále ten istý rytmus, vždy o kúsok bližšie k sebe a vždy o trochu menej mlieka.`,a:[drz(0,0,.072,{crema:.026}),drz(0,-.15,.052,{crema:.026}),drz(0,-.33,.034,{crema:.024})]},
 {nazov:`Púčik`,text:`Posledná bodka stojí sama pri okraji.`,a:[drz(0,-.6,.028)]},
 {nazov:`Prerež`,text:`Jeden rýchly rovný ťah. Šálka je už plná, tak len tenučko.`,a:[rez(0,-.88,0,.84,{s:.045})]}],
 chyby:[[`Došlo miesto`,`Základ bol privysoko alebo boli prvé vrstvy priveľké.`],[`Vrstvy sa pri reze potiahli`,`Rez bol nízko a pomalý.`]],tip:`Najprv tri vrstvy čisto, až potom štvrtú. Rytmus je dôležitejší než počet.`},
{id:'rozeta',hora:'rozeta',nazov:`Rozeta`,uroven:4,uvod:`Papraď, ktorá vyrastie za päť sekúnd.`,kroky:[
 {nazov:`Zmiešaj`,text:`Z výšky do polovice až dvoch tretín. Potom zníž k hladine.`,a:[mix(.5)]},
 {nazov:`Rozkývaj základ`,text:`V strede kývaj zoširoka so silnejším prúdom, kým sa nerozprestrú prvé listy.`,a:[vlny(0,.24,0,.1,4,.3,.27,.04,{crema:.02})]},
 {nazov:`Cúvaj`,text:`Kývaj ďalej a pomaly cúvaj k sebe. Kmity sa zužujú, tempo zostáva.`,a:[vlny(0,.02,0,-.55,8,.25,.07,.02,{crema:.018,zuz:.45})]},
 {nazov:`Špička`,text:`Pri okraji na chvíľu zastaň. Vznikne malé srdiečko.`,a:[drz(0,-.68,.02)]},
 {nazov:`Prerež`,text:`Zdvihni a tenkým prúdom prejdi stredom od seba. Pásiky sa zmenia na listy.`,a:[rez(0,-.9,0,.86,{sila:.75,s:.042})]}],
 chyby:[[`Listy sú len na konci`,`Cúvala si prirýchlo. Pri okraji má byť šálka už plná vrstiev.`],[`Listy sa zlepili`,`Kývaš rýchlejšie, než stíha tiecť mlieko.`],[`Stonka ju rozdelila`,`Rez bol hrubý. Zdvihni vyššie, nech sa leje len nitka.`]],tip:`Kývaj zápästím, nekresli cikcak celou rukou. Mlieko si listy nakreslí samo.`},
{id:'obrateny',nazov:`Obrátený tulipán`,uroven:4,uvod:`V polovici otočíš šálku. Naozaj.`,kroky:[
 {nazov:`Zmiešaj`,text:`Z výšky asi do tretiny.`,a:[mix(.35)]},
 {nazov:`Vlny`,text:`V strede kývaj zoširoka a trochu cúvni. Stonku nerob, zastav a zdvihni.`,a:[vlny(0,.26,0,.1,4,.34,.3,.042,{crema:.02})]},
 {nazov:`Otoč šálku`,text:`O pol kruhu, plynule a bez váhania. Ucho je zrazu na druhej strane.`,a:[otoc(Math.PI)]},
 {nazov:`Tulipán`,text:`Nalej bodku proti vlnám, zatlač a do nej ešte dve menšie.`,a:[drz(0,.22,.11,{crema:.028,d:1.4}),drz(0,.1,.075,{crema:.026,d:1.15}),drz(0,-.06,.045,{crema:.024,d:.9})]},
 {nazov:`Prerež`,text:`Tenký prúd rovno stredom od seba.`,a:[rez(0,-.5,0,.86)]}],
 chyby:[[`Druhá polovica sa neujala`,`Otáčanie trvalo pridlho a pena stuhla.`],[`Vlny sa rozbehli`,`Šálku si otočila trhnutím.`]],tip:`Otočenie si najprv nacvič s prázdnou šálkou. Prsty si potom samy pamätajú, kam patria.`},
{id:'trirozety',nazov:`Tri rozety`,uroven:5,uvod:`Les v jednej šálke.`,kroky:[
 {nazov:`Zmiešaj`,text:`Len do tretiny. Tri rastliny potrebujú tri kusy hladiny.`,a:[mix(.3)]},
 {nazov:`Veľká v strede`,text:`Normálna rozeta, len užšia, aj s rezom. Po stranách nechaj miesto.`,a:[vlny(0,.3,0,-.5,10,.19,.05,.0155,{crema:.017,zuz:.4,d:2.7}),drz(0,-.64,.014,{d:.5}),rez(0,-.86,0,.84,{s:.04,d:1})]},
 {nazov:`Malá vľavo`,text:`Šálku trochu nakloň na stranu a rýchlo kývaj popri veľkej. Hneď aj prerež.`,a:[vlny(-.52,.2,-.4,-.3,7,.11,.035,.0085,{crema:.014,zuz:.4,d:1.9}),rez(-.38,-.55,-.52,.5,{s:.03,d:.8})]},
 {nazov:`Malá vpravo`,text:`To isté zrkadlovo. Potom sa nadýchni.`,a:[vlny(.52,.2,.4,-.3,7,.11,.035,.0085,{crema:.014,zuz:.4,d:1.9}),rez(.38,-.55,.52,.5,{s:.03,d:.8})]}],
 chyby:[[`Rozety sa vtiahli do seba`,`Leješ prirýchlo. Každá ďalšia chce slabší prúd.`],[`Tretia je hrudka`,`Leješ pripomaly a mlieko v kanvičke medzitým zhustlo.`]],tip:`Medzi rozetami kanvičkou jemne zakrúž, aby sa pena neoddelila.`},
{id:'kridla',hora:'kridla',nazov:`Tulipán s krídlami`,uroven:5,uvod:`Najprv krídla, potom telo.`,kroky:[
 {nazov:`Zmiešaj`,text:`Iba do tretiny. Krídla musia mať kam odplávať.`,a:[mix(.32)]},
 {nazov:`Krídla`,text:`Kývaj zoširoka a plynule. Prúd odnáša pásiky od teba k stenám šálky.`,a:[vlny(0,.3,0,.12,4,.32,.28,.042,{crema:.02})]},
 {nazov:`Zatlač`,text:`Zastav, cúvni a nalej bodku do medzery za pásikmi. Roztlačí ich do strán a krídla sa zdvihnú.`,a:[drz(0,.0,.12,{ty:.012,crema:.036})]},
 {nazov:`Druhá vrstva a púčik`,text:`Ďalšia bodka do predošlej, potom malá osamote bližšie k sebe.`,a:[drz(0,-.12,.075,{crema:.028}),drz(0,-.58,.034)]},
 {nazov:`Prerež`,text:`Tenko a rovno cez celú kresbu.`,a:[rez(0,-.85,0,.84,{s:.045})]}],
 chyby:[[`Krídla sa neovinuli`,`Medzi pásikmi a bodkou nebola medzera, takže ich nemalo čo roztlačiť.`],[`Spodok je plochý`,`S kývaním si skončila priskoro.`]],tip:`Mlieko nech je redšie, takmer ako voda. Husté krídla nedoletia.`},
{id:'labut',hora:'labut',nazov:`Labuť`,uroven:5,uvod:`Pol rozety, krk a trochu drzosti.`,kroky:[
 {nazov:`Zmiešaj`,text:`Z výšky pod polovicu šálky.`,a:[mix(.4)]},
 {nazov:`Telo`,text:`V strede zakývaj zoširoka. Na tomto bude labuť sedieť.`,a:[vlny(0,.34,0,.22,3,.3,.26,.04,{crema:.019})]},
 {nazov:`Krídlo`,text:`Kývaj ďalej, ale cúvaj šikmo na jednu stranu. Kmity zmenšuj.`,a:[vlny(.16,.1,.42,-.46,7,.2,.05,.018,{crema:.017,zuz:.6})]},
 {nazov:`Zarež krídlo`,text:`Zdvihni a tenko prejdi po vnútornom okraji krídla dole k telu. Nie stredom.`,a:[rez(.3,-.66,.05,.1,{sila:.8,s:.05})]},
 {nazov:`Krk`,text:`Späť k hladine. Nalej malú bodku a bez zastavenia ju ťahaj k sebe do oblúka.`,a:[drz(-.1,.1,.012),tah([[-.1,.1],[-.2,.0],[-.3,-.14],[-.3,-.3],[-.2,-.42],[-.16,-.52]],.02,{dalej:1})]},
 {nazov:`Hlava`,text:`Na koniec krku daj maličkú bodku a tenkým prúdom ju pretiahni do strany. To je zobák.`,a:[drz(-.2,-.6,.009,{crema:.008}),rez(-.08,-.64,-.5,-.5,{sila:.75,s:.028,d:.7})]}],
 chyby:[[`Krk zmizol`,`Kanvička bola privysoko. Pri ťahaní takmer kĺže po hladine.`],[`Labuť je kačka`,`Krk bol pomalý a mlieka bolo priveľa. Zrýchli a uber prúd.`]],tip:`Keď sa nevydarí, tvrď, že je to plameniak.`},
{id:'sova',nazov:`Sova`,uroven:5,uvod:`Jediná, čo po káve nespí naschvál.`,kroky:[
 {nazov:`Zmiešaj`,text:`Do tretiny. Sova sa rada rozťahuje.`,a:[mix(.34)]},
 {nazov:`Krídla`,text:`Za stredom zoširoka kývaj a cúvaj. Zatiaľ stoh palaciniek.`,a:[vlny(0,.4,0,.02,7,.34,.4,.03,{crema:.022})]},
 {nazov:`Brucho`,text:`Zastav a do pásikov nalej bodku. Roztlačí ich do strán.`,a:[drz(0,.14,.13,{crema:.034,ty:.01})]},
 {nazov:`Hlava`,text:`Zastav, cúvni a nalej väčšiu bodku. Krídla sa zdvihnú.`,a:[drz(0,-.27,.21,{crema:.034})]},
 {nazov:`Uši`,text:`Tenkým prúdom vytiahni dva rožky k okraju. Medzi nimi krátko od seba, nech sa mračí.`,a:[rez(-.3,-.45,-.47,-.81,{s:.1,sila:.85,d:.7}),rez(.3,-.45,.47,-.81,{s:.1,sila:.85,d:.7}),rez(0,-.84,0,-.58,{s:.09,sila:.75,d:.6})]},
 {nazov:`Tvár a perie`,text:`Lyžičkou kruhy peny, špajdľou z kávy zrenice, zobák a bodky na brucho. Do očí biele iskry.`,a:[bod(-.2,-.31,.19),bod(.2,-.31,.19),bod(-.19,-.3,.12,1),bod(.19,-.3,.12,1),bod(0,-.14,.052,1),bod(0,-.08,.034,1),bod(-.13,.39,.032,1),bod(.13,.39,.032,1),bod(0,.49,.032,1),bod(-.165,-.345,.034),bod(.215,-.345,.034)]}],
 chyby:[[`Sova je mačka`,`Oči sú primalé. Pridaj penu, kým nevyzerá prekvapene.`],[`Krídla sa nezdvihli`,`Pred bruchom alebo hlavou si nezastavila prúd.`]],tip:`Liatím vznikne len silueta, tvár je práca lyžičky a špajdle. Neponáhľaj sa, sova má celú noc.`},
{id:'konik',nazov:`Morský koník`,uroven:5,uvod:`Labuť, ktorá sa dala na potápanie.`,kroky:[
 {nazov:`Zmiešaj`,text:`Z výšky pod polovicu šálky.`,a:[mix(.4)]},
 {nazov:`Chrbát`,text:`Mierne mimo stredu poskladaj krátke, pravidelné kmity nad seba.`,a:[vlny(.24,.3,.16,-.3,9,.17,.07,.017,{crema:.017,zuz:.3})]},
 {nazov:`Zarež chrbát`,text:`Zdvihni a tenko prejdi po jeho vnútornej strane. Z kmitov budú pichliače.`,a:[rez(.03,-.52,.1,.5,{sila:.8,s:.05})]},
 {nazov:`Telo a chvost`,text:`Späť k hladine. Od krku ťahaj oblúk nadol a na konci ho stoč dovnútra. Mlieka stále menej.`,a:[drz(.0,-.4,.01),tah([[.0,-.4],[-.12,-.2],[-.12,.05],[.0,.3],[.0,.52],[-.16,.64],[-.32,.54],[-.28,.4],[-.2,.44]],.03,{d:2.4,dalej:1})]},
 {nazov:`Hlava`,text:`Hore nalej malú bodku a krátko ju potiahni šikmo nadol. To je ňufák.`,a:[drz(-.04,-.54,.022,{crema:.008}),tah([[-.08,-.52],[-.24,-.44],[-.38,-.34]],.012,{d:.7,dalej:1})]},
 {nazov:`Oko`,text:`Jediná bodka špajdľou namočenou v káve.`,a:[bod(-.04,-.58,.03,1)]}],
 chyby:[[`Chvost sa roztiekol`,`V oblúku si zastala. Hýb sa plynule a uber prúd.`],[`Je to hadík`,`Chrbát mal málo kmitov.`]],tip:`Pri chvoste môžeš namiesto ruky otáčať šálku. Je to ľahšie, len to vyzerá ťažšie.`},
{id:'fenix',nazov:`Fénix`,uroven:5,uvod:`Záverečná skúška. Dve krídla, telo, krk a hlava.`,kroky:[
 {nazov:`Zmiešaj`,text:`Iba do tretiny, budeš potrebovať každý milimeter.`,a:[mix(.3)]},
 {nazov:`Ľavé krídlo`,text:`Vľavo kývaj a cúvaj šikmo k okraju. Prerež ho po vnútornej strane, nie stredom.`,a:[vlny(-.24,.3,-.5,-.36,9,.18,.05,.0135,{crema:.016,zuz:.5,d:2.5}),rez(-.36,-.62,-.05,.42,{sila:.8,s:.045})]},
 {nazov:`Pravé krídlo`,text:`To isté vpravo a s menším prúdom. Tu sa šálka najľahšie preleje.`,a:[vlny(.24,.3,.5,-.36,9,.18,.05,.0135,{crema:.016,zuz:.5,d:2.5}),rez(.36,-.62,.05,.42,{sila:.8,s:.045})]},
 {nazov:`Telo`,text:`Medzi krídla nalej bodku a trochu ju zatlač od seba.`,a:[drz(0,.24,.05,{crema:.022,ty:.01})]},
 {nazov:`Krk`,text:`Z tela ťahaj k sebe a hore ho ohni do háčika.`,a:[drz(0,.1,.006),tah([[0,.1],[.05,-.1],[.03,-.32],[-.05,-.52],[-.03,-.7]],.017,{d:1.5,dalej:1})]},
 {nazov:`Hlava a chvost`,text:`Malá bodka, krátky ťah na zobák. Nakoniec tenký prúd z tela od seba.`,a:[drz(-.02,-.72,.008,{crema:.008}),rez(.08,-.76,-.3,-.62,{sila:.8,s:.026,d:.7}),rez(0,.2,0,.9,{s:.06,d:.8})]}],
 chyby:[[`Krídla zaliali stred`,`Prvé krídlo dostalo priveľa mlieka.`],[`Krk sa neťahá`,`Hubička je privysoko alebo už nie je čo liať.`]],tip:`Kto zvládne labuť na obe strany, ten zvládne aj fénixa. A keď nie, vstane z popola pri ďalšej káve.`}],
volna:{nadpis:`Tvoja šálka`,text:`Žiadny návod. Kývaj alebo nechaj bielu narásť, potom prepni na Prerezať a potiahni.`},
hodnotenie:[[.72,`Toto by si v kaviarni fotili.`],[.58,`Veľmi pekné. Barista prikyvuje.`],[.44,`Už sa to podobá. Ešte jednu kávu.`],[.28,`Moderné umenie. Chuť je rovnaká.`],[0,`Zamiešaj a tvár sa, že to tak malo byť.`]],
zdroje:{nadpis:`Odkiaľ sú postupy`,text:`Postupy vychádzajú z týchto návodov. Obrázky a texty v knižke sú vlastné.`,odkazy:[[`Prima Coffee: The Complete Guide to Pouring Latte Art`,`https://prima-coffee.com/learn/article/espresso/the-complete-guide-to-pouring-latte-art/guide-to-latte-art`],[`Flair Espresso: Mastering the Heart`,`https://flairespresso.com/blogs/news/tutorial-world-champion-latte-art`],[`LatteCoach: Tulip`,`https://www.lattecoach.app/en/guides/latte-art-tulip`],[`Latte Art Guide: Swan`,`https://www.latteartguide.com/swan-latte-art/`],[`Five Senses: Your First Rosetta`,`https://fivesenses.com.au/blogs/news/pouring-your-first-rosetta`],[`Verve Coffee: Rosetta`,`https://vervecoffee.com/blogs/the-verve-blog/how-to-pour-rosetta-latte-art`],[`Lattecrafter: Rosetta and Tulip`,`https://lattecrafter.github.io/posts/5`],[`Latte Art Guide: Phoenix`,`https://www.latteartguide.com/phoenix-latte-art/`],[`Latte Art Guide: Inverted Tulip`,`https://www.latteartguide.com/inverted-rosetta-tulip/`],[`Trading Post: Seahorse`,`https://www.tradingpostcoffee.co.uk/blogs/the-roasters-journal/seahorse-latte-art-tutorial`],[`BeanScene: Baby Owl (Victor Vu), inšpirácia pre sovu`,`https://www.beanscenemag.com.au/baby-owl-latte-art-by-victor-vu/`],[`Howcast: Multiple Rosettas`,`https://www.howcast.com/videos/511307-how-to-pour-multiple-rosettas-latte-art`],[`Beans Coffee Club: 5 Patterns`,`https://beanscoffeeclub.com/coffee-school/how-to-make-latte-art-5-patterns-for-beginners/`],[`Greenplantation: Swan`,`https://www.greenplantation.com/a/how-to-make-latte-art-swans-and-other-animals`],[`Han Wang: How to Wing`,`https://steemit.com/art/@coffeelatte/advance-latte-art-how-to-wing`]]}
}})();
