// Knižka latte artu: otváranie, listovanie, animovaná šálka a liatie prstom. Mlieko počíta mlieko.js, obsah je v navody.js.
window.KNIHA=(()=>{const $=i=>document.getElementById(i),N=NAVODY,PI=Math.PI,pokoj=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mie=(a,b,t)=>a+(b-a)*t,hl=t=>t*t*(3-2*t);
const e=(z,tr,o={},...d)=>{const x=document.createElement(z);if(tr)x.className=tr;for(const k in o)k==='text'?x.textContent=o[k]:k.startsWith('on')?x[k]=o[k]:x.setAttribute(k,o[k]);x.append(...d.filter(Boolean));return x};
const FARBA=t=>t.hora?SVETY[t.hora].voda:'#7a5238',HORA=t=>t.hora&&TEXTY.vrcholy[t.hora].nazov;
// ---------- priebeh liatia: každý krok je zoznam pohybov, počíta sa po 1/60 s, preto sa dá skočiť kamkoľvek ----------
const TIK=1/60;
// pokyny sú písané pre prst, pri myši sa len vymenia slová
const MYS=matchMedia('(hover:hover) and (pointer:fine)').matches,SLOVA=[['Polož prst na bodku a drž','Stlač tlačidlo myši na bodke a drž'],['Zdvihni prst a polož ho na ďalšiu bodku','Pusti tlačidlo a stlač ho na ďalšej bodke'],['bez zdvihnutia prsta','bez pustenia tlačidla'],['Potiahni prst','So stlačeným tlačidlom potiahni myš'],['Ťahaj prst','So stlačeným tlačidlom ťahaj myš'],['Kývaj prstom','So stlačeným tlačidlom kývaj'],['Ťukni','Klikni'],['prstom','myšou']],slovom=t=>MYS?SLOVA.reduce((t,[a,b])=>t.replace(a,b),t):t;
function priebeh(kroky){const M=MLIEKO(),K=kroky.map(k=>{const p=[];k.a.forEach(a=>{p.push({t:'let',d:a.dalej?.02:.45,k:a},a)});p.push({t:'koniec',d:.35});return p});
 const j={x:0,y:-1.25,v:9,prud:0,n:1,uhol:0,nastroj:0};let plno=.12,ki=0,pi=0,c=0,kmit=-1,z=null;
 const zac=a=>a.t==='mix'?[0,-.05]:a.t==='drz'||a.t==='bod'?[a.x,a.y]:a.t==='otoc'?[j.x,Math.min(j.y,-.75)]:a.t==='tah'?a.b[0]:a.t==='vlny'?[a.x0-a.w0,a.y0]:[a.x0,a.y0];
 function bod(b,t){const n=b.length-1,q=Math.min(n-1,Math.floor(t*n)),u=t*n-q,g=i=>b[cl(i,0,n)],h=k=>{const a=g(q-1)[k],B=g(q)[k],C=g(q+1)[k],D=g(q+2)[k];return .5*(2*B+(C-a)*u+(2*a-5*B+4*C-D)*u*u+(3*B-a-3*C+D)*u*u*u)};return[h(0),h(1)]}
 function tik(){const P=K[ki];if(!P||pi>=P.length)return false;const a=P[pi],n=Math.max(1,Math.round(a.d/TIK));if(!c)z={x:j.x,y:j.y,v:j.v,n:j.n};c++;const t=c/n,pr=(c-1)/n;
  if(a.t==='let'){j.nastroj=a.k.t==='bod'?(a.k.hneda?2:1):0;const[X,Y]=zac(a.k),u=hl(t);j.x=mie(z.x,X,u);j.y=mie(z.y,Y,u);j.v=mie(z.v,a.k.v,u)+(a.k.t==='mix'?0:Math.sin(u*PI)*1.4);j.n=mie(z.n,a.k.n,u);if(!a.k.dalej)j.prud=0;if(c===1&&!a.k.dalej)M.zdvihni();kmit=-1}
  else if(a.t==='koniec'){j.prud=0;j.v=mie(z.v,Math.max(z.v,4),hl(t))}
  else{j.n=mie(z.n,a.n,cl(t*2));
   if(a.t==='mix'){j.prud=.55;j.x=Math.sin(t*PI*5)*.2*(1-t*.5);j.y=-.05+Math.cos(t*PI*5)*.2*(1-t*.5);j.v=a.v;plno=mie(plno,a.plno,1/(n-c+1))}
   if(a.t==='drz'){j.prud=1;j.x=a.x;j.y=a.y+Math.min(.05,a.A*.5)*Math.sin(t*PI);j.v=a.v;M.nalej(a.x,a.y,a.A/n,{ty:(a.ty??.006)*a.A/.004/n,crema:a.crema??.022});plno+=a.A*.8/n}
   if(a.t==='vlny'){const s=Math.min(a.k-1,Math.floor(pr*a.k)),f=t*a.k-s,u=a.k>1?s/(a.k-1):0,w=mie(a.w0,a.w1,u),sm=s%2?-1:1,x=mie(a.x0,a.x1,u),y=mie(a.y0,a.y1,u);if(s!==kmit){kmit=s;M.zdvihni()}j.prud=.9;j.x=x-Math.cos(f*PI)*w*sm;j.y=y;j.v=a.v;const A=a.A*(1-(a.zuz||0)*u)*a.k/n;M.nalej(x,y,A,{sirka:w,ty:.028*a.k/n,crema:a.crema??.012});plno+=A*.8}
   if(a.t==='tah'){const[X,Y]=bod(a.b,t);j.prud=.6;M.tahaj(j.x,j.y,X,Y,a.A/n,.012,.05);j.x=X;j.y=Y;j.v=a.v;plno+=a.A*.8/n}
   if(a.t==='otoc'){const u=hl(t),q=(u-hl(pr))*a.o;j.prud=0;j.v=4;M.otoc(q);j.uhol+=q}
   if(a.t==='bod'){j.prud=0;j.v=t<.5?mie(4,.5,t*2):mie(.5,4,t*2-1);if(c===Math.ceil(n/2))M.bod(a.x,a.y,a.r,a.hneda)}
   if(a.t==='rez'){const u=t<.5?2*t*t:1-2*(1-t)*(1-t),X=mie(a.x0,a.x1,u),Y=mie(a.y0,a.y1,u);j.prud=.28;M.rez(j.x,j.y,X,Y,a.sila,a.s);j.x=X;j.y=Y;j.v=mie(a.v*.6,a.v,t);plno+=.03/n}}
  if(c>=n){c=0;pi++}return pi<P.length}
 return{M,j,tik,krivka:bod,get plno(){return cl(plno)},
  // aká časť kroku je naliata
  get cast(){const P=K[ki];let a=c*TIK,b=0;P.forEach((q,i)=>{b+=q.d;if(i<pi)a+=q.d});return cl(a/b)},get krok(){return ki},
  // pripraví stav na začiatku kroku k
  na(k,m=0){if(k<ki||(k===ki&&(pi||c))){M.vymaz();Object.assign(j,{x:0,y:-1.25,v:9,prud:0,n:1,uhol:0,nastroj:0});plno=.12;ki=0;pi=c=0}while(ki<k){while(tik());ki++;pi=c=0}while(pi<2*m&&tik());},get pohyb(){return pi>>1},dokonci(){while(tik());}}}
// ---------- kreslenie šálky pri pohľade zhora ----------
function salka(g,W,H,M,plno,far,j,opt={}){const R=Math.min(W,H)*(opt.R||.385),cx=W/2-R*.09,cy=H/2+(opt.dy??.025)*H,Rk=R*(.86+.11*plno);g.clearRect(0,0,W,H);
 g.save();g.fillStyle='#2a1a1226';g.beginPath();g.ellipse(cx+R*.05,cy+R*.1,R*1.16,R*1.13,0,0,7);g.fill();
 // ucho
 g.save();g.translate(cx,cy);g.rotate(j&&j.uhol||0);g.translate(-cx,-cy);
 g.lineCap='round';g.strokeStyle='#d9ccb8';g.lineWidth=R*.17;g.beginPath();g.ellipse(cx+R*1.1,cy+R*.12,R*.2,R*.24,.1,-1.7,1.9);g.stroke();g.strokeStyle='#fffaf0';g.lineWidth=R*.1;g.stroke();g.restore();
 g.fillStyle='#d9ccb8';g.beginPath();g.arc(cx,cy+R*.025,R*1.09,0,7);g.fill();g.fillStyle='#fffaf0';g.beginPath();g.arc(cx,cy,R*1.09,0,7);g.fill();
 g.strokeStyle=far;g.lineWidth=R*.028;g.setLineDash([R*.028,R*.075]);g.beginPath();g.arc(cx,cy,R*1.045,0,7);g.stroke();g.setLineDash([]);
 g.fillStyle='#cbb99f';g.beginPath();g.arc(cx,cy,R,0,7);g.fill();
 M.kresli(g,cx,cy,Rk);
 g.strokeStyle='#5d351880';g.lineWidth=R*.02;g.beginPath();g.arc(cx,cy,Rk,0,7);g.stroke();
 g.fillStyle='#ffffff30';g.beginPath();g.ellipse(cx-R*.45,cy-R*.62,R*.3,R*.09,-.62,0,7);g.fill();g.restore();return{cx,cy,R:Rk}}
// kanvička zhora; čím vyššie, tým väčší tieň a posun
function kanvica(g,s,j){if(j.nastroj){const X=s.cx+j.x*s.R,Y=s.cy+j.y*s.R-j.v*s.R*.02,l=s.R*.95;g.save();g.translate(X,Y);g.rotate(.55);g.lineCap='round';if(j.nastroj===2){g.strokeStyle='#8a5a2b';g.lineWidth=s.R*.035;g.beginPath();g.moveTo(0,0);g.lineTo(0,-l);g.stroke();g.strokeStyle='#e3bd85';g.lineWidth=s.R*.02;g.stroke()}else{g.strokeStyle='#4b535b';g.lineWidth=s.R*.06;g.beginPath();g.moveTo(0,-s.R*.12);g.lineTo(0,-l);g.stroke();g.strokeStyle='#cfd6db';g.lineWidth=s.R*.04;g.stroke();g.fillStyle='#cfd6db';g.strokeStyle='#4b535b';g.lineWidth=1.2;g.beginPath();g.ellipse(0,-s.R*.05,s.R*.07,s.R*.11,0,0,7);g.fill();g.stroke()}g.restore();return}const r=s.R*.3,X=s.cx+j.x*s.R,Y=s.cy+j.y*s.R,h=j.v/8,dy=-s.R*(.1+h*.16),sir=s.R*(.022+.05*j.prud);g.save();
 g.fillStyle='#2a1a1222';g.beginPath();g.ellipse(X+h*r*.5,Y-r*1.15+h*r*.45,r,r*.95,0,0,7);g.fill();
 if(j.prud){g.strokeStyle='#fffaf0';g.lineCap='round';g.lineWidth=sir;g.beginPath();g.moveTo(X,Y+dy);g.lineTo(X,Y);g.stroke();g.strokeStyle='#ffffffb0';g.lineWidth=s.R*.012;g.beginPath();g.ellipse(X,Y,sir*1.1,sir*.8,0,0,7);g.stroke()}
 g.globalAlpha=.42;g.translate(X,Y+dy);
 g.strokeStyle='#6f7780';g.lineWidth=r*.2;g.lineCap='round';g.beginPath();g.moveTo(0,-r*2.02);g.lineTo(0,-r*2.5);g.stroke();
 g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(r*.22,-r*.3,r*.72,-r*.52);g.arc(0,-r*1.12,r*.94,.7,PI-.7,true);g.quadraticCurveTo(-r*.22,-r*.3,0,0);g.closePath();const q=g.createLinearGradient(-r,0,r,0);q.addColorStop(0,'#8d969f');q.addColorStop(.35,'#eef2f5');q.addColorStop(.7,'#aab3bb');q.addColorStop(1,'#7a838c');g.fillStyle=q;g.fill();g.strokeStyle='#4b535b';g.lineWidth=Math.max(1,r*.04);g.stroke();
 g.fillStyle='#fffaf0';g.beginPath();g.moveTo(0,-r*.1);g.quadraticCurveTo(r*.2,-r*.42,r*.52,-r*.66);g.arc(0,-r*1.12,r*.74,.68,PI-.68,true);g.quadraticCurveTo(-r*.2,-r*.42,0,-r*.1);g.fill();g.restore()}
// bodka, kam dopadá mlieko: kreslí za sebou stopu, pri státí sa z nej šíri kruh, pri reze je drobná a rýchla
const BOD='#e8401c';
function bodka(g,s,j,st){if(j.nastroj)return;const X=s.cx+j.x*s.R,Y=s.cy+j.y*s.R,r=Math.max(4,s.R*(.04+.034*j.prud));g.save();g.lineCap='round';g.strokeStyle=BOD;
 for(let i=1;i<st.length;i++){const a=st[i-1],b=st[i];if(!a[2]||!b[2])continue;const u=i/st.length;g.globalAlpha=u*u*.75;g.lineWidth=r*1.5*u*(b[2]<.4?.8:1);g.beginPath();g.moveTo(s.cx+a[0]*s.R,s.cy+a[1]*s.R);g.lineTo(s.cx+b[0]*s.R,s.cy+b[1]*s.R);g.stroke()}
 const z=st[Math.max(0,st.length-14)];if(j.prud>.8&&z&&Math.hypot(z[0]-j.x,z[1]-j.y)<.02){const t=performance.now()/650;for(const o of[0,.5]){const u=(t+o)%1;g.globalAlpha=(1-u)*.8;g.lineWidth=2.5;g.beginPath();g.arc(X,Y,r*(1+u*3.2),0,7);g.stroke()}}
 g.globalAlpha=1;g.beginPath();g.arc(X,Y,r,0,7);if(j.prud){g.fillStyle=BOD;g.fill();g.strokeStyle='#fffdf6';g.lineWidth=Math.max(1.5,r*.28);g.stroke()}else{g.strokeStyle='#fffdf6';g.lineWidth=4.5;g.stroke();g.strokeStyle=BOD;g.lineWidth=2.2;g.stroke()}g.restore()}
// pohľad zboku: výška hubičky a náklon šálky
function zboku(g,x,y,w,j,plno){const h=w*.92;g.save();g.translate(x,y);g.fillStyle='#fffaf0e8';g.strokeStyle='#2a1a1233';g.lineWidth=1;g.beginPath();g.roundRect(0,0,w,h,6);g.fill();g.stroke();
 const a=j.n*.5,cx=w*.4,cy=h*.74,r=w*.23;g.save();g.translate(cx,cy);g.rotate(a);const sal=()=>{g.beginPath();g.moveTo(-r,-r*.5);g.quadraticCurveTo(-r*.95,r*.62,0,r*.66);g.quadraticCurveTo(r*.95,r*.62,r,-r*.5);g.closePath()};sal();g.fillStyle='#fff';g.fill();g.clip();g.rotate(-a);g.fillStyle='#a8683a';g.fillRect(-r*2,r*.6-r*1.15*plno+r*.02,r*4,r*3);g.restore();g.save();g.translate(cx,cy);g.rotate(a);sal();g.strokeStyle='#2a1a12';g.lineWidth=1.6;g.stroke();g.restore();
 const hy=cy+r*.6-r*1.15*plno,v=Math.max(2,j.v*w*.045),px=cx+r*.3,py=hy-v;if(j.prud){g.strokeStyle='#e9d9bb';g.lineWidth=1+3*j.prud;g.beginPath();g.moveTo(px,py);g.lineTo(px-1,hy);g.stroke()}
 g.save();g.translate(px,py);g.rotate(-.55-j.prud*.25);g.fillStyle='#b9c1c8';g.strokeStyle='#4b535b';g.lineWidth=1.3;g.beginPath();g.moveTo(0,0);g.lineTo(w*.07,w*.03);g.lineTo(w*.04,w*.24);g.lineTo(w*.29,w*.24);g.lineTo(w*.25,w*.0);g.closePath();g.fill();g.stroke();g.restore();
 g.fillStyle='#2a1a12';g.font=`600 ${Math.round(w*.17)}px Yrsa,serif`;g.textBaseline='top';g.fillText(`${Math.max(1,Math.round(j.v))} cm`,w*.07,h*.06);g.restore()}
const platno=(c,w,h)=>{const d=Math.min(2,devicePixelRatio||1);c.width=w*d;c.height=h*d;const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);return g};
const hotove={};function obrazky(t){if(hotove[t.id])return hotove[t.id];const P=priebeh(t.kroky),o=[];t.kroky.forEach((k,i)=>{P.na(i);P.dokonci();const c=e('canvas');salka(platno(c,92,92),92,92,P.M,P.plno,FARBA(t),P.j,{R:.385,dy:0});o.push(c)});const m=e('canvas');m.width=m.height=48;P.M.kresli(m.getContext('2d',{willReadFrequently:true}),24,24,24,{kava:'#000',krem:'#000',mlieko:'#fff',tma:'#000'});return hotove[t.id]={o,maska:m}}
const kopia=c=>{const k=e('canvas');k.width=c.width;k.height=c.height;k.getContext('2d').drawImage(c,0,0);return k};
// ---------- listy ----------
let aktivna=null; // strana, ktorej šálka sa práve hýbe
function lejStrana(t){const volna=!t.kroky,far=volna?'#e3191f':FARBA(t),c=e('canvas','salka'),ob=e('div','ob',{},c),nad=e('h3','',{'aria-live':'polite'}),txt=e('p','krokText'),pas=e('ol','pas',{'aria-label':'Kroky'}),hraj=e('button','hraj',{type:'button',onclick:()=>prepni()}),ovl=e('div','ovl'),s=e('section','strana leje',{},
  e('header','',{},e('h2','',{text:volna?N.volna.nadpis:t.nazov}),volna?null:e('p','podnadpis',{text:t.uvod})),ob,volna?null:pas,e('div','slovo',{},nad,txt),ovl);if(!volna)ob.append(hraj);
 let P=volna?null:priebeh(t.kroky),g=null,W=0,H=0,hra=false,k=0,zv=0,posl=0,prst=volna,M=volna?MLIEKO():null,nizko=true,plno=.4,J={x:.2,y:-1.2,v:6,prud:0,n:0},ziv=false,sm={},caka=0;const L=volna?null:LIATIE(t.kroky,priebeh);
 function rozmer(){const w=ob.clientWidth,h=ob.clientHeight;if(!w||!h)return;W=w;H=h;c.style.width=w+'px';c.style.height=h+'px';g=platno(c,w,h);kresli()}
 // slabá dráha pohybu; pri skúške prstom celá, v návode len pre práve naliaty krok
 function draha(q,kr,al){g.save();g.setLineDash([1.5,6]);g.lineCap='round';g.lineWidth=2.2;g.strokeStyle='#2a1a12';g.globalAlpha=al;kr.forEach(K=>K.a.forEach(a=>{g.beginPath();const b=(x,y,m)=>g[m?'moveTo':'lineTo'](q.cx+x*q.R,q.cy+y*q.R);if(a.t==='drz')g.arc(q.cx+a.x*q.R,q.cy+a.y*q.R,Math.sqrt(a.A)*q.R*.8,0,7);else if(a.t==='mix')for(let i=0;i<=60;i++){const t=i/60;b(Math.sin(t*PI*5)*.2*(1-t*.5),-.05+Math.cos(t*PI*5)*.2*(1-t*.5),!i)}else if(a.t==='vlny')for(let i=0;i<=a.k*8;i++){const u=i/a.k/8;b(mie(a.x0,a.x1,u)-Math.cos(u*a.k*PI)*mie(a.w0,a.w1,u),mie(a.y0,a.y1,u),!i)}else if(a.t==='tah')for(let i=0;i<=40;i++)b(...P.krivka(a.b,i/40),!i);else if(a.t==='rez'){b(a.x0,a.y0,1);b(a.x1,a.y1)}g.stroke()}));g.restore()}
 // kým je prst hore, bodka dookola predvádza pohyb, ktorý je na rade
 const PLNA='Šálka je plná. Prepni na Prerezať a potiahni stredom.';let st=[],pauza=0,dk=-1;const stopa=j=>{st.push([j.x,j.y,j.prud]);if(st.length>34)st.shift()},duch=()=>prst&&!volna&&!L.hotovo&&!L.bezi;
 function duchTik(){const kl=L.k*20+L.i;if(dk!==kl||pauza===1){dk=kl;P.na(L.k,L.i);st=[];pauza=0}if(pauza>0){pauza--;return}if(!P.tik()||P.pohyb!==L.i){pauza=45;st=[];return}stopa(P.j)}
 // miesto pre prst: krúžok je väčší než bruško prsta, aby ho bolo vidno okolo neho
 function terc(q){const o=L.ciel();if(!o)return;const X=q.cx+o[0]*q.R,Y=q.cy+o[1]*q.R,p=.5+.5*Math.sin(performance.now()/260),a=L.akcia;g.save();
  if(a.t==='otoc'){g.strokeStyle=BOD;g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(X,Y,q.R*.45,-2.6,1.9);g.stroke();const h=1.9,x=X+Math.cos(h)*q.R*.45,y=Y+Math.sin(h)*q.R*.45;g.translate(x,y);g.rotate(h+PI/2);g.fillStyle=BOD;g.beginPath();g.moveTo(14,0);g.lineTo(-4,-10);g.lineTo(-4,10);g.fill();g.restore();return}
  // šípka na konci čiary; pri kývaní ukazuje, kam ísť najprv
  if(a.t==='rez'||a.t==='tah'||a.t==='vlny'&&!L.dolu){const A=a.t==='vlny'?L.kmit[0]:a.t==='rez'?[a.x0,a.y0]:L.krivka(a.b,.93),B=a.t==='vlny'?[L.kmit[1][0]+Math.sign(L.kmit[1][0]-A[0])*.12,A[1]]:a.t==='rez'?[a.x1,a.y1]:a.b.at(-1);g.save();g.translate(q.cx+B[0]*q.R,q.cy+B[1]*q.R);g.rotate(Math.atan2(B[1]-A[1],B[0]-A[0]));g.strokeStyle='#fffdf6';g.fillStyle=BOD;g.lineWidth=2;g.beginPath();g.moveTo(9,0);g.lineTo(-6,-8);g.lineTo(-6,8);g.closePath();g.stroke();g.fill();g.restore()}
  g.lineWidth=5;g.strokeStyle='#fffdf6';g.globalAlpha=.8;g.beginPath();g.arc(X,Y,20+p*5,0,7);g.stroke();g.globalAlpha=1;g.lineWidth=2.5;g.strokeStyle=BOD;g.stroke();if(!L.dolu){g.fillStyle=BOD;g.beginPath();g.arc(X,Y,6,0,7);g.fill();g.strokeStyle='#fffdf6';g.lineWidth=2;g.stroke()}g.restore()}
 function kresli(){if(!g)return;const ve=prst&&!volna,m=prst?M:P.M,pl=ve?L.plno:prst?plno:P.plno,j=ve?L.j:prst?J:P.j,q=salka(g,W,H,m,pl,far,prst&&volna?null:j);s.q=q;
  if(ve){if(!L.hotovo){const a=L.akcia;if(a.t==='vlny'){const[A,B]=L.kmit;draha(q,[{a:[{t:'rez',x0:A[0],y0:A[1],x1:B[0],y1:B[1]}]}],.6)}else draha(q,[{a:[a]}],.6);terc(q);if(duch()){if(!pauza&&L.akcia.t!=='otoc')bodka(g,q,P.j,st)}else if(L.dolu||L.j.prud){kanvica(g,q,j);bodka(g,q,j,st)}}pokrok()}
  else if(!prst){const hot=k===t.kroky.length-1&&P.cast>=1;if(!hot){draha(q,[t.kroky[k]],.32);kanvica(g,q,j)}if(P.cast<1)bodka(g,q,j,st)}
  else if(ziv){kanvica(g,q,j);bodka(g,q,j,st)}
  if(!prst){let w=Math.min(92,W*.27);while(w>56&&Math.hypot(q.cx-2-w,H-2-w*.92-q.cy)<q.R*1.17)w-=2;if(!j.nastroj)zboku(g,2,H-w*.92-2,w,j,pl);pokrok()}}
 const kr=()=>k;
 // mlieko tečie po čiare od šálky k šálke, na dvojstrane sa podfarbuje aj krok v zozname
 function pokrok(){const ve=prst,k=ve?L.k:kr(),u=ve?L.cast:P.cast,n=t.kroky.length;pas.style.setProperty('--p',Math.max(0,(k-1+u)/n));const o=s.isConnected&&D.querySelector(`.kroky[data-c="${+s.dataset.c+1}"] ol`);if(o)[...o.children].forEach((l,i)=>{l.classList.toggle('ide',i===k);l.style.setProperty('--p',i===k?u:0)})}
 function prepni(){if(prst)return;if(hra||caka){hra=false;clearTimeout(caka);caka=0}else if(P.cast<1){hra=true;spusti()}else if(k<t.kroky.length-1)return skoc(k+1);else return skoc(0);ovladace()}
 function popis(){s.classList.toggle('prst',prst);if(volna){nad.textContent=slovom('Lej prstom');txt.textContent=N.volna.text;return ovladace()}
  const q=prst?L.k:k,K=t.kroky[q];pas.hidden=false;hraj.hidden=prst;if(!prst||!L.hotovo){nad.textContent=`${q+1}. ${K.nazov}`;txt.textContent=prst?slovom(L.pokyn):K.text}[...pas.children].forEach((l,i)=>{const b=l.firstChild;l.className=i<q?'bol':i===q?'je':'';i===q?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});ovladace()}
 const tl=(text,f,tr='')=>e('button','tl '+tr,{text,onclick:f,type:'button'});
 const IK={hraj:'M9 6l11 7-11 7z',stoj:'M8 6h4v14H8zM15 6h4v14h-4z',znova:'M13.5 5.5V2L8 7l5.5 5V8.5a5.2 5.2 0 1 1-5.2 5.2h-3a8.2 8.2 0 1 0 8.2-8.2z'};
 // hlavná akcia je vždy jedna: na telefóne dole v strede, inde pod šálkou
 function ovladace(){const hl=prst?(volna?['Poslať',posli]:[L.hotovo?'Ešte raz':'Od začiatku',vylej]):[slovom('Skúsiť prstom'),()=>{prst=true;hra=false;clearTimeout(caka);caka=0;vylej()}];s.hlavne=hl;const fo=ovl.querySelector(':focus-visible'),fi=fo?[...ovl.querySelectorAll('button')].indexOf(fo):-1;ovl.replaceChildren();
  if(prst&&!volna)ovl.append(tl('Návod',()=>{prst=false;skoc(0)}));else if(prst){const a=tl('Kresliť',()=>rezim(true)),b=tl('Prerezať',()=>rezim(false));a.setAttribute('aria-pressed',nizko);b.setAttribute('aria-pressed',!nizko);ovl.append(e('div','prep',{role:'group','aria-label':'Výška kanvičky'},a,b),tl('Vyliať',vylej))}
  else{const q=hra||caka?'stoj':P.cast<1||k<t.kroky.length-1?'hraj':'znova';if(hraj.dataset.q!==q){hraj.dataset.q=q;hraj.innerHTML=`<svg viewBox="0 0 26 26" aria-hidden="true"><path d="${IK[q]}"/></svg>`;hraj.setAttribute('aria-label',{hraj:'Prehrať',stoj:'Zastaviť',znova:'Prehrať od začiatku'}[q])}}
  ovl.append(tl(hl[0],hl[1],'hl'));if(fo){const b=ovl.querySelectorAll('button');(b[fi]||b[b.length-1]).focus()}if(aktivna===s)hlavne()}
 // od kroku i hrá všetko až do konca; je to samotný návod, preto beží aj pri obmedzenom pohybe v systéme
 function skoc(i){clearTimeout(caka);caka=0;st=[];k=i;P.na(k);hra=true;zv=0;popis();kresli();spusti()}
 function vylej(){ziv=false;sm={};nizko=true;st=[];pauza=0;dk=-1;s.skore=null;if(volna){M.vymaz();plno=.3}else{L.od(0);M=L.M}popis();kresli();spusti()}
 function odKroku(i){L.od(i);st=[];dk=-1;s.skore=null;popis();kresli();spusti()}
 // čo je ešte v rade, patrí k predošlému ťahu, preto sa pred zmenou doleje
 const dolej=()=>{while(sm.rad&&sm.rad.length)prstTik()};
 function rezim(n){dolej();nizko=n;txt.textContent=n?(plno<1?N.volna.text:PLNA):'Potiahni jedným ťahom stredom zhora až nadol.';ovladace();kresli()}
 // ---- liatie prstom ----
 const kde=v=>{const r=c.getBoundingClientRect(),q=s.q;return[(v.clientX-r.left-q.cx)/q.R,(v.clientY-r.top-q.cy)/q.R]};
 c.addEventListener('pointerdown',v=>{if(!prst||v.isPrimary===false||v.button)return;const[x,y]=kde(v);if(Math.hypot(x,y)>(volna?1.05:1.35))return;v.preventDefault();c.setPointerCapture(v.pointerId);ziv=true;st=[];if(!volna){L.dole(x,y);return spusti()}dolej();J={x,y,v:nizko?1:5,prud:nizko?.9:.28,n:0};sm={x,y,px:x,py:y,ox:x,smer:0,w:0,cas:0,rad:[]};M.zdvihni();spusti()});
 c.addEventListener('pointermove',v=>{if(ziv&&v.pointerType==='mouse'&&!(v.buttons&1))return pusti();if(ziv){const[x,y]=kde(v);if(!volna)return L.hyb(x,y);const r=Math.hypot(x,y),o=r>.93?.93/r:1;sm.rad.push([x*o,y*o])}});
 const pusti=()=>{if(ziv&&!(volna&&sm.koniec)){ziv=false;st=[];if(volna){ziv=!!sm.rad.length;sm.koniec=1;if(!ziv)M.zdvihni()}else L.hore();spusti();kresli()}};c.addEventListener('pointerup',pusti);c.addEventListener('pointercancel',pusti);c.addEventListener('lostpointercapture',pusti);
 // jeden tik podľa návodu: sleduje, či sa zmenil krok, rada alebo je hotovo
 let bolo='';function vedTik(){L.tik();if(L.dolu||L.j.prud)stopa(L.j);const n=L.k+(L.hotovo?'h':'')+L.pokyn;if(n!==bolo){bolo=n;if(L.hotovo){popis();ohodnot()}else popis()}}
 // voľná šálka: jednu bielu bodku širší rez stiahne do srdca, listy reže tenko; každá zmena smeru začne nový list, aj keď sa kýva pomaly
 function prstTik(){const n=Math.min(Math.max(8,sm.rad.length>>2),sm.rad.length);for(let i=0;i<Math.max(1,n);i++){if(n)[sm.x,sm.y]=sm.rad.shift();prstKrok(1/Math.max(1,n))}if(sm.koniec&&!sm.rad.length){ziv=false;st=[];M.zdvihni()}}
 function prstKrok(d){const x=mie(sm.px,sm.x,.55),y=mie(sm.py,sm.y,.55),dx=x-sm.px;J.x=x;J.y=y;
  if(!nizko){const s=M.V.length<3;M.rez(sm.px,sm.py,x,y,s?.75:.8,s?.15:.05)}else if(plno<1){const A=.0016*d;plno+=A*.62;sm.cas+=TIK*d;const s1=Math.abs(dx)>.0015?Math.sign(dx):sm.smer;
   if(s1&&sm.smer&&s1!==sm.smer&&Math.abs(sm.px-sm.ox)>.055){sm.w=cl(Math.abs(sm.px-sm.ox)/2,.03,.36);sm.ox=sm.px;sm.cas=0;M.zdvihni()}if(s1)sm.smer=s1;if(sm.cas>1.3){sm.w=0;sm.ox=x}
   if(sm.w)M.nalej(sm.ox+sm.w*sm.smer,y,A,{sirka:sm.w,ty:.0016,crema:.014});else M.tahaj(sm.px,sm.py,x,y,A,.02,.05)}else{J.prud=0;if(!sm.plna){sm.plna=1;txt.textContent=PLNA}}
  sm.px=x;sm.py=y}
 function ohodnot(){const m=e('canvas');m.width=m.height=48;const h=m.getContext('2d',{willReadFrequently:true});M.kresli(h,24,24,24,{kava:'#000',krem:'#000',mlieko:'#fff',tma:'#000'});const A=h.getImageData(0,0,48,48).data,B=obrazky(t).maska.getContext('2d').getImageData(0,0,48,48).data;let na=0,nb=0,best=0;for(let i=0;i<2304;i++){na+=A[i*4]>127;nb+=B[i*4]>127}
  if(na)for(let ox=-6;ox<=6;ox+=2)for(let oy=-6;oy<=6;oy+=2){let p=0;for(let y=6;y<42;y++)for(let x=6;x<42;x++)p+=A[(y*48+x)*4]>127&&B[((y+oy)*48+x+ox)*4]>127;best=Math.max(best,p/(na+nb-p))}
  const Q=L.presnost;best*=Q.p;s.skore=best;nad.textContent='Hotovo';txt.textContent=N.hodnotenie.find(r=>best>=r[0])[1]+(best<.72&&Q.rada?' '+slovom(Q.rada):'')}
 function posli(){const v=e('canvas'),h=platno(v,600,600);h.fillStyle='#f6ecd2';h.fillRect(0,0,600,600);const o=h.clearRect;h.clearRect=()=>{};salka(h,600,600,M,1,far,null,{dy:0});h.clearRect=o;v.toBlob(async b=>{const f=new File([b],'kava.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch{}return}const a=e('a','',{href:URL.createObjectURL(b),download:'kava.png'});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);txt.textContent='Obrázok je uložený medzi stiahnutými súbormi.'},'image/png')}
 // ---- slučka beží, len keď sa niečo hýbe ----
 let bezi=0;function spusti(){if(!bezi){posl=performance.now();bezi=requestAnimationFrame(sn)}}
 function sn(ms){bezi=0;if(aktivna!==s||!s.isConnected){hra=false;return}zv+=Math.min(.05,(ms-posl)/1000);posl=ms;let n=0;while(zv>=TIK&&n++<4){zv-=TIK;if(prst){if(volna){if(ziv){prstTik();stopa(J)}}else{vedTik();if(duch())duchTik()}}else if(hra&&(stopa(P.j),!P.tik())){hra=false;if(k<t.kroky.length-1)caka=setTimeout(()=>{caka=0;if(!hra&&!prst&&aktivna===s)skoc(k+1)},1000);ovladace();break}}kresli();if(prst?volna?ziv:!L.hotovo:hra)bezi=requestAnimationFrame(sn)}
 if(!volna)t.kroky.forEach((K,i)=>pas.append(e('li','',{},e('button','',{type:'button','aria-label':`Krok ${i+1}: ${K.nazov}`,onclick:()=>prst?odKroku(i):skoc(i)},kopia(obrazky(t).o[i])))));
 c.addEventListener('click',prepni);if(!volna)pas.style.setProperty('--n',t.kroky.length);
 new ResizeObserver(()=>s.isConnected&&(ob.clientWidth!==W||ob.clientHeight!==H)&&rozmer()).observe(ob);
 s.ukaz=()=>{aktivna=s;popis();rozmer();if(!volna&&!prst)skoc(k);else if(!volna)spusti()};s.rozmer=rozmer;s.skoc=i=>{k=i;prst=false};s.odKroku=odKroku;s.stop=()=>{clearTimeout(caka);caka=0;hra=false;ziv=false};s.M=()=>prst?M:P.M;s.prepni=prepni;s.kroku=volna?0:t.kroky.length;s.liatie=L;s.stav=()=>({k:prst&&!volna?L.k:k,hra,prst,hotovo:prst&&!volna&&L.hotovo,plno:prst&&!volna?L.plno:plno,skore:s.skore,vrstiev:s.M().V.length});if(!volna)P.na(0);popis();return s}
function krokyStrana(t,i){const s=e('section','strana kroky'),o=e('ol');const O=obrazky(t).o;t.kroky.forEach((K,q)=>o.append(e('li','',{},e('button','',{type:'button','aria-label':`Ukázať krok ${q+1}`,onclick:()=>ukazKrok(i,q)},kopia(O[q]),e('span','',{},e('b','',{text:`${q+1}. ${K.nazov}`}),e('span','co',{text:K.text}))))));
 s.append(e('h3','',{text:'Krok za krokom'}),o,e('h3','',{text:'Keď to nejde'}),e('dl','',{},...t.chyby.flatMap(([a,b])=>[e('dt','',{text:a}),e('dd','',{text:b})])),e('p','tip',{},e('b','',{text:'Tip '}),t.tip));
 if(t.hora)s.append(e('button','naHoru',{type:'button',onclick:()=>zavri(t.hora)},'Tvoje kávy na hore ',e('em','',{text:HORA(t)})));return s}
const zoznam=(tr,o)=>{const s=e('section','strana text '+tr,{},e('h2','',{text:o.nadpis}));if(o.body)s.append(e('ul','',{},...o.body.map(b=>e('li','',{text:b}))));if(o.obrazok)s.append(e('p','',{text:o.obrazok}));if(o.tip)s.append(e('p','tip',{},e('b','',{text:'Tip '}),o.tip));return s};
function obsah(){const s=e('section','strana obsah',{},e('h2','',{text:'Obsah'}),e('div','kraj',{},e('button','tl',{type:'button',text:N.priprava.nadpis,onclick:()=>chodNa(2)}),e('button','tl',{type:'button',text:N.volna.nadpis,onclick:()=>chodNa(4+2*N.tvary.length)})));
 [['Na rozcvičku',1,2],['Keď už to ide',3,4],['Frajeriny',5,5]].forEach(([n,a,b])=>{const o=e('ol');N.tvary.forEach((t,i)=>{if(t.uroven<a||t.uroven>b)return;const c=e('span','mini');o.append(e('li','',{},e('button','',{type:'button',onclick:()=>chodNa(4+2*i)},c,e('span','n',{text:t.nazov}))));setTimeout(()=>c.append(kopia(obrazky(t).o.at(-1))),60+i*40)});s.append(e('h3','',{text:n}),o)});return s}
// kanvička zhora s vírom hladkého mlieka
function vir(){const c=e('canvas','vir'),g=platno(c,190,170);g.translate(92,92);g.strokeStyle='#6f7780';g.lineCap='round';g.lineWidth=15;g.beginPath();g.arc(72,0,18,-1.4,1.4);g.stroke();g.strokeStyle='#c3cbd1';g.lineWidth=9;g.stroke();g.fillStyle='#b4bdc5';g.strokeStyle='#4b535b';g.lineWidth=2;g.beginPath();g.arc(0,0,72,-PI+.32,PI-.32);g.lineTo(-90,0);g.closePath();g.fill();g.stroke();g.fillStyle='#fffaf0';g.beginPath();g.arc(0,0,61,0,7);g.fill();g.strokeStyle='#dcc9a3';g.lineWidth=2.5;for(let k=0;k<3;k++){g.beginPath();for(let a=0;a<5.2;a+=.1){const r=6+a*10;g[a?'lineTo':'moveTo'](Math.cos(a+k*2.1)*r,Math.sin(a+k*2.1)*r)}g.stroke()}g.fillStyle='#ffffff';g.beginPath();g.ellipse(-22,-36,20,7,-.5,0,7);g.fill();return c}
function rukyStrana(){const s=zoznam('ru',N.priprava.ruky);[[8,.45,.9,.35],[1,.95,.5,.65],[5,.25,0,.9]].forEach(([v,prud,n,pl],i)=>{const c=e('canvas','bok');zboku(platno(c,96,89),1,1,93,{v,prud,n},pl);s.querySelectorAll('li')[i].prepend(c)});return s}
const S=[()=>e('section','strana exlibris',{},kopia(obrazky(N.tvary[1]).o.at(-1)),e('p','',{text:'Táto knižka patrí'}),e('h2','',{text:N.patri||'Elči'}),e('p','',{text:'Od bodky po fénixa. Listuj, ťukaj, lej.'})),obsah,()=>{const s=zoznam('ml',N.priprava.mlieko);s.append(vir());return s},rukyStrana];
N.tvary.forEach((t,i)=>S.push(()=>lejStrana(t),()=>krokyStrana(t,4+2*i)));S.push(()=>lejStrana({}),()=>{const s=zoznam('zdroje',{nadpis:N.zdroje.nadpis});s.append(e('p','',{text:N.zdroje.text}),e('ul','',{},...N.zdroje.odkazy.map(([a,b])=>e('li','',{},e('a','',{href:b,target:'_blank',rel:'noopener',text:a})))));return s});
// ---------- knižka ----------
const D=$('kniha'),L=$('kL'),R=$('kP'),kn=$('kTelo');let i=1,dva=true,listuje=false;const DVE=()=>innerWidth>=900&&innerHeight>=520;
const strana=q=>{const s=S[q]();s.dataset.c=q;s.append(e('i','cislo',{text:q?String(q):''}));
 // dlhá strana sa dole stráca, kým sa nedočíta
 if(!s.ukaz){const f=()=>{s.classList.toggle('dlha',s.scrollHeight>s.clientHeight+4);s.classList.toggle('dole',s.scrollHeight-s.scrollTop>s.clientHeight+6)};s.addEventListener('scroll',f,{passive:true});new ResizeObserver(f).observe(s)}return s};
const NAZ=q=>q<1?'Ako na Latte Art':q<2?'Obsah':q<3?'Mlieko':q<4?'Ruky':q<4+2*N.tvary.length?N.tvary[(q-4)>>1].nazov:q<S.length-1?N.volna.nadpis:N.zdroje.nadpis;
// tlačidlo dole v strede na telefóne: akcia strany, inak čo nasleduje
function hlavne(){const b=$('kHlav'),h=aktivna&&aktivna.hlavne;if(h){b.textContent=h[0];b.onclick=h[1]}else{const n=i>=S.length-1?1:i===1?4:i+1;b.textContent=i===1?'Začať bodkou':NAZ(n);b.onclick=()=>chodNa(n)}}
const zobraz=()=>{const v=[...L.children,...R.children],a=v.find(s=>s.ukaz);aktivna=null;if(a)a.ukaz();const q=i-4;$('kCis').innerHTML=q>=0&&q<2*N.tvary.length?`<b><span>Kresba </span>${(q>>1)+1} z ${N.tvary.length}</b>`:'';hlavne();$('kSpat').disabled=dva?i<2:i<1;$('kDalej').disabled=dva?i>=S.length-2:i>=S.length-1};
function poloz(){const m=[...L.children,...R.children],d=q=>m.find(s=>+s.dataset.c===q)||strana(q);if(dva){const z=i-i%2,a=d(z),b=d(z+1);L.replaceChildren(a);R.replaceChildren(b)}else{const a=d(i);L.replaceChildren();R.replaceChildren(a)}zobraz()}
// ďalšie ťuknutie počas listovania dokončí rozbehnutý list hneď
let doloz=null;
function chodNa(n,krok){n=cl(n,0,S.length-1);if(doloz)doloz();const z=dva?i-i%2:i,c=dva?n-n%2:n;if(c===z){i=n;return zobraz()}const vpred=c>z;i=n;[...L.children,...R.children].forEach(s=>s.stop&&s.stop());aktivna=null;window.ZVUK&&ZVUK.list&&ZVUK.list();
 const n1=strana(c),n2=dva?strana(c+1):null;[n1,n2].forEach(s=>s&&krok!=null&&s.skoc&&s.skoc(krok));
 if(pokoj){if(dva){L.replaceChildren(n1);R.replaceChildren(n2)}else R.replaceChildren(n1);return zobraz()}
 listuje=true;const p=e('div','plocha pred'),q=e('div','plocha rub'),lst=e('div','list '+(vpred?'vpred':'vzad'),{},p,q);
 const st=dva?(vpred?R:L).firstElementChild:R.firstElementChild;
 if(dva){if(vpred){p.append(st);q.append(n1);R.append(n2)}else{q.append(st);p.append(n2);L.append(n1)}}else if(vpred){p.append(st);R.append(n1)}else p.append(n1);
 kn.append(lst);[n1,n2].forEach(s=>s&&s.rozmer&&s.rozmer());
 let hotovo=false;const hot=()=>{if(hotovo||!lst.isConnected)return;hotovo=true;listuje=false;doloz=null;if(dva){if(vpred)L.replaceChildren(n1);else R.replaceChildren(n2)}else R.replaceChildren(n1);lst.remove();zobraz()};doloz=hot;
 const an=lst.animate([{transform:`rotateY(${vpred?0:-180}deg)`},{transform:`rotateY(${vpred?-180:0}deg)`}],{duration:dva?760:560,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'});an.onfinish=hot;setTimeout(hot,1100)}
const krokom=s=>chodNa(dva?i-i%2+2*s:i+s);
function ukazKrok(str,q){const s=[...L.children,...R.children].find(x=>+x.dataset.c===str);if(s){s.skoc(q);s.ukaz()}else chodNa(str,q)}
let otvorena=false,ciel=null,zavriem=false,obT=0,rc=0;
function otvor(){if(otvorena)return;otvorena=true;window.STOJ=true;try{history.pushState({kniha:1},'',location.href)}catch{}dva=DVE();document.body.classList.add('cita');D.classList.toggle('jedna',!dva);D.classList.toggle('dve',dva);D.showModal();D.focus();poloz();ZVUK.list&&ZVUK.list();if(!pokoj){const o=$('kObal');o.hidden=false;o.animate([{transform:'rotateY(0)'},{transform:'rotateY(-180deg)'}],{duration:900,delay:380,easing:'cubic-bezier(.5,.05,.3,1)',fill:'both'}).onfinish=()=>{o.hidden=true};obT=setTimeout(()=>o.hidden=true,1500);kn.animate([{transform:`translateX(${dva?'-25%':'0'}) scale(.86)`,opacity:.2},{transform:`translateX(${dva?'-25%':'0'}) scale(.94)`,opacity:1,offset:.3},{transform:'none',opacity:1}],{duration:1250,easing:'ease-out'})}}
function zatvor(){if(!otvorena)return;otvorena=false;window.STOJ=false;aktivna=null;document.body.classList.remove('cita');if(D.open)D.close();L.replaceChildren();R.replaceChildren();[...kn.querySelectorAll('.list')].forEach(x=>x.remove());listuje=zavriem=false;doloz=null;clearTimeout(rc);clearTimeout(obT);$('kObal').getAnimations().forEach(a=>a.cancel());if(ciel){const h=ciel;ciel=null;KNIHA.naHoru&&KNIHA.naHoru(h)}}
function zavri(h){if(zavriem)return;zavriem=true;ciel=h||null;if(history.state&&history.state.kniha)history.back();else zatvor()}
D.addEventListener('cancel',v=>{v.preventDefault();zavri()});D.addEventListener('close',()=>otvorena&&!D.open&&zavri());
// fokus po otvorení drží sama knižka, nie záložka Obsah
D.tabIndex=-1;D.style.outline='none';$('knizka').onclick=otvor;$('kZavri').onclick=()=>zavri();$('kSpat').onclick=()=>krokom(-1);$('kDalej').onclick=()=>krokom(1);$('kObsah').onclick=()=>chodNa(1);
document.addEventListener('keydown',v=>{if(!otvorena||v.metaKey||v.ctrlKey||v.altKey)return;const a=aktivna,x=v.key;if(v.repeat&&(listuje||x===' '||+x>0)){if(!v.target.closest('button,a'))v.preventDefault();return}if(x==='ArrowRight'||x==='PageDown')krokom(1);else if(x==='ArrowLeft'||x==='PageUp')krokom(-1);else if(x==='Home')chodNa(1);else if(x===' '&&a&&a.kroku&&!a.stav().prst&&!v.target.closest('button,a'))a.prepni();else if(a&&+x>0&&+x<=a.kroku){if(a.stav().prst)a.odKroku(+x-1);else{a.skoc(+x-1);a.ukaz()}}else return;v.preventDefault()});
// po kliknutí myšou tlačidlo nedrží fokus, aby medzerník ďalej púšťal a zastavoval liatie
D.addEventListener('click',v=>{const b=v.detail&&v.target.closest('button');if(b)b.blur()});
let tx=null;kn.addEventListener('pointerdown',v=>{tx=v.pointerType==='touch'&&!(aktivna&&aktivna.stav().prst&&v.target.closest('canvas'))?[v.clientX,v.clientY]:null});kn.addEventListener('pointerup',v=>{if(!tx)return;const dx=v.clientX-tx[0],dy=v.clientY-tx[1];tx=null;if(Math.abs(dx)>55&&Math.abs(dx)>1.6*Math.abs(dy))krokom(dx<0?1:-1)});kn.addEventListener('pointercancel',()=>tx=null);
addEventListener('resize',()=>{if(!otvorena)return;clearTimeout(rc);rc=setTimeout(()=>{if(DVE()!==dva){if(doloz)doloz();dva=DVE();D.classList.toggle('jedna',!dva);D.classList.toggle('dve',dva);poloz()}else[...L.children,...R.children].forEach(s=>s.rozmer&&s.rozmer())},120)});
return{otvor,zatvor,chodNa,get otvorena(){return otvorena},get i(){return i},get listuje(){return listuje},get aktivna(){return aktivna},kresba:id=>kopia(obrazky(N.tvary.find(t=>t.id===id)).o.at(-1)),priebeh,salka,platno,pocet:S.length}})();
