// Liatie prstom podľa návodu: prst určuje, kde a kedy, šálka si pamätá, čo práve treba, a jemne ho drží pri dráhe.
// Ide pohyb po pohybe (rovnaké údaje ako animácia v navody.js), výšku aj prúd kanvičky nastaví sama.
window.LIATIE=(kroky,priebeh)=>{const TIK=1/60,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mie=(a,b,t)=>a+(b-a)*t,ds=Math.hypot;
const U=priebeh(kroky),M=U.M;let k=0,i=0,a=null,z=null,f=null,treba=false,hot=false,plno=0,rada='',cas=0,Q=null;const j={x:0,y:-1.2,v:6,prud:0,n:0,uhol:0,nastroj:0};
const POKYN={drz:'Polož prst na bodku a drž, kým biela nenarastie.',vlny:'Kývaj prstom z boka na bok, vždy až k bodke.',rez:'Potiahni prst jedným ťahom po čiare.',tah:'Ťahaj prst po čiare až na koniec.',bod:'Ťukni na bodku.',otoc:'Ťukni a šálka sa otočí.'};
const sirka=s=>mie(a.w0,a.w1,a.k>1?s/(a.k-1):0),stred=s=>{const u=a.k>1?s/(a.k-1):0;return[mie(a.x0,a.x1,u),mie(a.y0,a.y1,u)]},smer=s=>(s%2?-1:1)*(z.zrk?-1:1);
// vzdialenosť prsta od miesta, kde sa kýva; po zdvihnutí sa dá pokračovať odkiaľkoľvek z neho
const odVln=()=>{let m=9;for(let s=0;s<a.k;s++){const[x,y]=stred(s);m=Math.min(m,ds(f.x-x,f.y-y))}return m};
const bodDrahy=u=>a.t==='tah'?U.krivka(a.b,u):[mie(a.x0,a.x1,u),mie(a.y0,a.y1,u)];
function akcia(){while(k<kroky.length&&i>=kroky[k].a.length){k++;i=0}if(k>=kroky.length){k=kroky.length-1;hot=true;a=null;j.prud=0;return}a=kroky[k].a[i];z={bezi:0,t:0,s:0,c:0,u:0,ziada:0,zrk:0,amp:0,naliate:0};cas=0;rada='';j.nastroj=a.t==='bod'?(a.hneda?2:1):0}
// začne od kroku q; predošlé kroky dopočíta animácia, miešanie sa vynecháva
function od(q){q=Math.max(q,kroky[0].a[0].t==='mix'?1:0);M.vymaz();U.na(0);U.na(q);plno=U.plno;k=q;i=0;f=null;rad.length=0;treba=hot=false;Object.assign(j,{x:0,y:-1.2,v:6,prud:0,n:0,uhol:U.j.uhol});Q={mimo:0,n:0,amp:0,na:0,zdvihy:0};akcia()}
function dalej(){const n=a.t;i++;akcia();if(!a)return;// aj rez čaká na nové položenie prsta, inak by ho spustilo dokývanie
 if(a.t!=='tah')treba=!!f&&!a.dalej;if(!a.dalej)M.zdvihni();if(!treba&&!f)j.prud=0}
const meraj=d=>{Q.mimo+=Math.min(.5,d);Q.n++};
// kde má byť prst práve teraz
function ciel(){if(!a)return null;if(a.t==='drz'||a.t==='bod')return[a.x,a.y];if(a.t==='otoc')return[0,0];if(a.t==='vlny'){const[x,y]=stred(z.s),w=sirka(z.s)*smer(z.s);return[x+(z.bezi?w:-w),y]}return bodDrahy(z.u)}
// udalosti prsta idú po poradí, aby sa nestratil ani veľmi rýchly ťah medzi dvoma snímkami
const rad=[];function tik(){const n=Math.min(14,rad.length);if(!n)return krok(TIK);for(let q=0;q<n;q++){const e=rad.shift();if(e[0]==='u'){hore();continue}f={x:e[1],y:e[2]};if(e[0]==='d'){cas=0;rada='';if(z)z.novy=1}krok(TIK/n)}}
function krok(dt){cas+=dt;if(hot||!a)return;
 if(a.t==='otoc'){if(!z.bezi&&f&&!treba)z.bezi=1;if(z.bezi){const h=t=>t*t*(3-2*t),p=h(z.t);z.t=Math.min(1,z.t+dt/1.2);const q=(h(z.t)-p)*a.o;M.otoc(q);j.uhol+=q;j.prud=0;if(z.t>=1)dalej()}return}
 // rýchly ťah dobehne do konca aj po zdvihnutí prsta
 if((a.t==='rez'||a.t==='tah')&&z.bezi&&z.u<z.ziada){const du=Math.min(z.ziada-z.u,(a.t==='rez'?.05:.03)*dt/TIK),[x,y]=bodDrahy(z.u+du),o=z.bok,X=x+o[0],Y=y+o[1];
  if(a.t==='rez')M.rez(j.x,j.y,X,Y,a.sila,a.s);else{M.tahaj(j.x,j.y,X,Y,a.A*du,.012,.05);plno+=a.A*.8*du}j.x=X;j.y=Y;j.v=a.v;j.prud=a.t==='rez'?.28:.6;z.u+=du;if(z.u>=.999)return dalej()}
 if(!f){j.prud=0;return}
 if(treba){j.prud=0;j.x=f.x;j.y=f.y;j.v=5;if(cas>.5)rada='Zdvihni prst a polož ho na ďalšiu bodku.';return}
 const[cx,cy]=ciel();
 // po zdvihnutí uprostred čiary treba pokračovať tam, kde rez skončil, nie z druhého konca
 if(z.znova&&z.u<z.ziada)return;
 if(!z.bezi||z.znova){const tol=a.t==='bod'?.3:a.t==='vlny'?.55:a.t==='rez'?.5:.4,d=a.t==='vlny'?odVln():ds(f.x-cx,f.y-cy);j.x=f.x;j.y=f.y;j.v=4;j.prud=0;
  if(d>tol&&!(a.dalej&&!z.novy)){if(cas>.5)rada=a.t==='rez'&&!z.znova?'Začni pri bodke na začiatku čiary.':'Začni pri bodke.';return}
  rada='';cas=0;z.bezi=1;z.znova=0;const p=.3,o=.05;z.bok=[cl((f.x-cx)*p,-o,o),cl((f.y-cy)*p,-o,o)];z.x0=z.kraj=f.x;z.amp=0;z.smerom=0;if(a.t!=='vlny')meraj(d);if(a.t==='rez'||a.t==='tah'){z.bok=[cl((f.x-cx)*.2,-.03,.03),0];const b=bodDrahy(z.u);j.x=b[0]+z.bok[0];j.y=b[1]}}
 if(a.t==='bod'){M.bod(a.x+z.bok[0]*.6,a.y+z.bok[1]*.6,a.r,a.hneda);return dalej()}
 if(a.t==='drz'){const n=a.d/dt;j.x=a.x+z.bok[0];j.y=a.y+z.bok[1];j.v=a.v;j.prud=1;M.nalej(j.x,j.y,a.A/n,{ty:(a.ty??.006)*a.A/.004/n,crema:a.crema??.022});plno+=a.A*.8/n;z.t+=1/n;if(z.t>=1)dalej();return}
 if(a.t==='vlny'){const A=a.A*(1-(a.zuz||0)*(a.k>1?z.s/(a.k-1):0)),w0=sirka(z.s);
  // na ktorú stranu sa kýva, určí prvý zreteľný pohyb, aj po zdvihnutí prsta
  if(!z.smerom&&Math.abs(f.x-z.x0)>cl(w0*.4,.025,.07)){z.smerom=1;if((f.x-z.x0)*smer(z.s)<0)z.zrk=!z.zrk}
  // spiatočný pohyb uzavrie aj užší kmit; kým prst ešte dobieha predošlý, ráta sa mu do šírky
  const sm=smer(z.s),roz=Math.max(.05,2*w0*.6),d=z.smerom?(f.x-z.x0)*sm:0;if(d>z.amp){z.amp=d;z.kraj=f.x}const spat=z.amp>w0*.6&&(z.kraj-f.x)*sm>z.amp*.35;
  if(d<0&&!spat&&z.amp<roz){if(z.s&&z.sirkou&&!z.amp){const p=-d/2/sirka(z.s-1);z.sirkou+=p;Q.amp+=p}z.x0=z.kraj=f.x;z.amp=0}
  // stačí 60 % šírky, prvý ťah sa rozleje aj sám
  let c=spat?1:cl(z.amp/roz);if(!z.s)c=Math.max(c,Math.min(.45,cas*.7));c=Math.min(Math.max(z.c,c),z.c+(spat?.34:.16));
  const w=w0*cl(z.sirkou||1,.8,1.15),[x,y]=stred(z.s),yy=y+cl((f.y-y)*.2,-.03,.03),dA=A*(c-z.c);if(dA>0){M.nalej(x,yy,dA,{sirka:w,ty:.028*(c-z.c),crema:a.crema??.012});plno+=dA*.8;cas=z.s?0:cas}z.c=c;j.x=x+(2*c-1)*w*sm;j.y=yy;j.v=a.v;j.prud=.9;
  if(c>=1){meraj(Math.abs(f.y-y));z.sirkou=z.amp/(2*w0);Q.amp+=Math.min(1.3,z.sirkou);Q.na++;z.s++;z.c=0;z.amp=0;z.x0=z.kraj;cas=0;rada='';if(z.s>=a.k)return dalej();M.zdvihni()}
  else if(cas>1.3)rada='Kývaj z boka na bok, ako keď niekomu mávaš.';return}
 // rez a ťah: prst posúva miesto na dráhe len dopredu
 let naj=9,nu=z.ziada;for(let q=0;q<=24;q++){const u=Math.min(1,z.ziada+q*.0125*(a.t==='rez'?2:1)),[x,y]=bodDrahy(u),d=ds(f.x-x,f.y-y);if(d<naj-1e-4){naj=d;nu=u}}
 if(nu>z.ziada){meraj(naj);cas=0;rada='';const[x]=bodDrahy(nu);z.bok=[mie(z.bok[0],cl((f.x-x)*.2,-.03,.03),.15),0]}z.ziada=nu>.9?1:nu;if(cas>1.2)rada='Pokračuj po čiare až na koniec.'}
// takmer hotový pohyb sa pri zdvihnutí dokončí, inak sa dá pokračovať
function hore(){f=null;treba=false;cas=0;rada='';if(!a||!z.bezi)return;if(a.t==='rez'||a.t==='tah'){if(z.ziada>.55)z.ziada=1;else{z.znova=1;if(z.u>.02)Q.zdvihy++}}else if(a.t==='drz'){if(z.t>.75)dalej();else if(z.t>.15)Q.zdvihy++}else if(a.t==='vlny'){if(z.s>=a.k-(a.k>6?2:1))dalej();else{if(z.s)Q.zdvihy++;z.bezi=0}}j.prud=0}
od(0);
return{M,j,od,tik,ciel,krivka:U.krivka,
 dole(x,y){rad.push(['d',x,y])},hyb(x,y){rad.push(['h',x,y])},hore(){rad.push(['u'])},
 // oba konce práve kývaného kmitu: odkiaľ a kam
 get kmit(){const[x,y]=stred(z.s),w=sirka(z.s)*smer(z.s);return[[x-w,y],[x+w,y]]},
 get k(){return k},get i(){return i},get akcia(){return a},get u(){return a?(a.t==='vlny'?(z.s+z.c)/a.k:a.t==='rez'||a.t==='tah'?z.u:z.t):1},get cast(){const n=kroky[k].a.length;return hot?1:cl((i+this.u)/n)},get plno(){return cl(plno)},get hotovo(){return hot},get dolu(){return!!f||rad.length>0},get bezi(){return!hot&&(!!f||rad.length>0||(a&&(a.t==='otoc'&&z.bezi||z.u<z.ziada)))},get pokyn(){return rada||(a?POKYN[a.t]:'')},
 // ako presne sa lialo: 1 = po dráhe; rada = čo zmeniť nabudúce
 get presnost(){const m=Q.n?Q.mimo/Q.n:0,w=Q.na?Q.amp/Q.na:1;return{p:cl(1-Math.max(0,m-.05)*1.3-Math.min(.1,Q.zdvihy*.03)-Math.max(0,.62-w)*.4,.3),rada:Q.zdvihy>1?'Nabudúce lej jedným ťahom, bez zdvihnutia prsta.':w<.62?'Nabudúce kývaj trochu širšie.':m>.13?'Nabudúce sa drž bližšie pri bodke.':''}}}};
