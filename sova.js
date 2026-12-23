// Sova v knižke latte artu: kým je knižka otvorená, lieta okolo a pred prstom či myšou uhne. Raz za čas si sadne na horný okraj knižky a má bublinu „Chyť ma!“.
// Pri prvom pokuse uletí, keď si sadne znova, ťuknutie otvorí okienko s výhrou. Potom už len sedí a občas sa spýta, či ju chce znova naháňať; ťuknutie na ňu začne odznova. Texty sú v texty.js (sova), vzhľad v sova.css.
(()=>{const T=TEXTY.sova,$=i=>document.getElementById(i),K=$('kniha'),S=$('kTelo');
const pokoj=matchMedia('(prefers-reduced-motion:reduce)').matches,nah=(a,b)=>a+Math.random()*(b-a),medzi=(x,a,b)=>Math.max(a,Math.min(b,x));
const e=(t,i,h)=>{const x=document.createElement(t);x.id=i;if(h)x.innerHTML=h;return x},obe=f=>f+`<g transform="scale(-1 1)">${f}</g>`;
// počiatok kresby (0,0) je medzi pazúrmi
const O=e('div','sova',`<svg viewBox="-85 -115 170 130" aria-hidden="true">
<path class="chvost" fill="#7c4620" d="M-12-14-15 7Q-11 11-7 7-4 12 0 8 4 12 7 7 11 11 15 7L12-14z"/>
${obe(`<g transform="translate(17 -54)"><g class="kridlo"><path fill="#7c4620" d="M-6-3C12-20 40-25 62-13Q66-3 57 1 59 10 48 10 48 19 37 17 35 25 24 21 14 27-6 18z"/><path fill="#b4713a" d="M-6-3C12-20 38-23 56-13 52-3 43 0 41 0 40 7 32 7 30 7 28 14 20 12 12 18L-6 14z"/><path fill="#d99a58" d="M-4-4C10-17 28-19 41-13 34-5 24-4 22-4 18 3 8 3-4 6z"/></g></g>`)}
<path fill="#b4713a" d="M0-76C22-76 29-54 28-34 27-12 16-2 0-2S-27-12-28-34C-29-54-22-76 0-76z"/><path fill="#ffe9c4" d="M0-62C15-62 21-46 20-31 19-13 11-5 0-5S-19-13-20-31C-21-46-15-62 0-62z"/>
<path fill="none" stroke="#b98350" stroke-width="2.6" stroke-linecap="round" d="M-11-40q3 4 6 0M-3-40q3 4 6 0M5-40q3 4 6 0M-7-30q3 4 6 0M1-30q3 4 6 0M-11-20q3 4 6 0M-3-20q3 4 6 0M5-20q3 4 6 0"/>
${obe(`<path class="zlozene" fill="#7c4620" d="M18-62C33-54 36-30 24-7 17-16 14-42 18-62z"/><path class="zlozene" fill="none" stroke="#d99a58" stroke-width="2.4" stroke-linecap="round" d="M23-45q5 6 5 13M21-33q4 6 4 13"/><path class="noha" fill="none" stroke="#f0a02c" stroke-width="4.6" stroke-linecap="round" d="M10-4v4M6-3 5 1M14-3l1 4"/>`)}
<g class="hlava">${obe('<path fill="#7c4620" d="M9-93 27-111 29-84z"/><path fill="#d99a58" d="M15-94 25-105 26-88z"/>')}<path fill="#b4713a" d="M0-99C20-99 32-90 32-75S19-52 0-52-32-60-32-75-20-99 0-99z"/>
${obe('<circle fill="#7c4620" cx="13" cy="-75" r="16.5"/><circle fill="#ffe9c4" cx="13" cy="-75" r="14.5"/>')}<path fill="#b4713a" d="M0-97 7-80 0-72-7-80z"/>
<g class="oci">${obe('<circle fill="#ffc021" cx="13" cy="-75" r="9.5"/>')}<g class="zrenice"><circle fill="#120c0a" cx="13" cy="-75" r="5.6"/><circle fill="#120c0a" cx="-13" cy="-75" r="5.6"/><circle fill="#fff" cx="15" cy="-77.4" r="1.9"/><circle fill="#fff" cx="-11" cy="-77.4" r="1.9"/></g></g>
<path fill="#f39a26" d="M-5-71Q0-75 5-71L0-59z"/></g></svg>`);
const tuk=e('button','sovaTuk');tuk.append(e('span','sovaBub'));tuk.firstChild.textContent=T.bublina;O.append(tuk);
// zlatý bludišťák, vlastná kresba: valec s dvoma tykadlami, veľké oči a červený úsmev; počiatok je dole v strede
const iskra=(x,y,r)=>`<path class="lesk" fill="#e9a91c" d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y} ${x} ${y} ${x} ${y+r} ${x} ${y} ${x-r} ${y} ${x} ${y} ${x} ${y-r}z"/>`;
const BLUDISTAK=`<svg viewBox="-90 -262 180 274" aria-hidden="true"><defs><linearGradient id="sZl"><stop offset="0" stop-color="#c98a12"/><stop offset=".24" stop-color="#ffdf6b"/><stop offset=".4" stop-color="#fff3b8"/><stop offset=".62" stop-color="#f7bd2b"/><stop offset="1" stop-color="#b87408"/></linearGradient></defs>
<ellipse cx="0" cy="2" rx="46" ry="8" fill="#2a1a1230"/><g class="postava"><g fill="url(#sZl)" stroke="#8f5a08" stroke-width="2.5" stroke-linejoin="round"><rect x="-13" y="-62" width="26" height="68" rx="13" transform="translate(-17 -190) rotate(-15)"/><rect x="-13" y="-62" width="26" height="68" rx="13" transform="translate(17 -190) rotate(17)"/>
<path d="M-38-158C-40-190-26-204 0-204S40-190 38-158C36-120 32-90 36-50 38-30 42-22 40-10 38 2 20 3 0 3S-38 2-40-10C-42-22-38-30-36-50-32-90-36-120-38-158z"/></g><path fill="none" stroke="#8f5a08" stroke-width="2.5" stroke-linecap="round" d="M-36-46Q0-38 36-46"/>
<g fill="#fff" stroke="#2a1a12" stroke-width="2.5"><ellipse cx="-15" cy="-164" rx="10.5" ry="13"/><ellipse cx="15" cy="-164" rx="10.5" ry="13"/></g><g fill="#120c0a"><circle cx="-12.5" cy="-160" r="5.2"/><circle cx="12.5" cy="-160" r="5.2"/></g><g fill="#fff"><circle cx="-11" cy="-162" r="1.7"/><circle cx="14" cy="-162" r="1.7"/></g>
<path fill="#d3261c" stroke="#8a1610" stroke-width="2" stroke-linejoin="round" d="M-21-142Q0-133 21-142 15-119 0-119T-21-142z"/></g>${iskra(-66,-196,15)}${iskra(66,-150,12)}${iskra(-60,-84,9)}${iskra(62,-228,10)}${iskra(64,-52,13)}</svg>`;
const D=e('dialog','sovaOkno',`<h2></h2><p></p>${BLUDISTAK}<button class="tlac"></button>`),nadpis=D.querySelector('h2'),text=D.querySelector('p'),zavri=D.querySelector('button');
nadpis.textContent=T.nadpis;text.textContent=T.text;zavri.textContent=T.zavriet;D.setAttribute('aria-label',T.nadpis);
K.append(O,D);const zrenice=O.querySelector('.zrenice');


let stav='leti',x=0,y=0,vx=0,vy=0,cx=0,cy=0,novyCiel=0,zmena=0,cas=0,pred=0,strana=1,z={},mys=null,mysDo=0,V=80,skusene=false,prave=-1e4,ram=0,vzlietla=0,chytena=false,pytaj=0,sirka=0;
const rozmer=()=>{V=medzi(S.offsetTop-6,58,104);O.style.setProperty('--v',V+'px');const b=tuk.firstChild,t=b.textContent;b.textContent=T.bublina;sirka=b.offsetWidth;b.textContent=t};
// miesto na hornom okraji knižky medzi záložkami Obsah a Zavrieť, aby ostali voľné aj s bublinou
const bidlo=()=>{const w=Math.max(46,V*.8)/2,a=$('kObsah').getBoundingClientRect().right+w+4,b=$('kVpravo').getBoundingClientRect().left-w-sirka-18;return{x:strana<0||b<a?a:b,y:Math.max(S.offsetTop-4,V*1.03)}};
// lieta po obvode: vyberá miesta pri krajoch obrazovky a radšej nejde cez stred, kde sa číta
function vyberCiel(){const W=innerWidth,H=innerHeight,m=V*.45;let naj=-1e9;
  for(let i=0;i<10;i++){const n=Math.random()*4|0,a=n<2?nah(m,W-m):n===2?m*.4:W-m*.4,b=n===0?V:n===1?H-6:nah(V,H-6),sx=((a+x)/2-W/2)/W,sy=((b+y-V)/2-H/2)/H,s=Math.min(.35,Math.hypot(sx,sy))*4+Math.min(1,Math.hypot(a-x,b-y)/(Math.min(W,H)*.5))+(mys&&cas<mysDo?Math.min(1.5,Math.hypot(a-mys.x,b-mys.y)/200):0)+Math.random()*.5;if(s>naj){naj=s;cx=a;cy=b}}
  novyCiel=cas+nah(1.6,3.2)}
const nastav=s=>{stav=s;O.classList.toggle('sedi',s==='sedi');tuk.disabled=s!=='sedi'};
function vzlet(){nastav('leti');vzlietla=cas;vx=strana*nah(160,260);vy=nah(-60,120);zmena=cas+nah(12,20);vyberCiel()}
function let_(d){if(cas>novyCiel||Math.hypot(cx-x,cy-y)<V*.6)vyberCiel();
  let max=150+Math.min(innerWidth,innerHeight)*.2;const k=Math.hypot(cx-x,cy-y)||1;let ax=((cx-x)/k*max-vx)*2.1,ay=((cy-y)/k*max-vy)*2.1+Math.sin(cas*3.1)*90;
  if(mys&&cas<mysDo){const mx=x-mys.x,my=y-V*.5-mys.y,l=Math.hypot(mx,my)||1,R=Math.max(130,V*1.7);if(l<R){const s=4200*(1-l/R)+900;ax+=mx/l*s;ay+=my/l*s;max*=2.4;if(novyCiel-cas>.3)novyCiel=cas+.3}}
  vx+=ax*d;vy+=ay*d;const v=Math.hypot(vx,vy);if(v>max){vx*=max/v;vy*=max/v}x+=vx*d;y+=vy*d;
  if(cas>3){x=medzi(x,0,innerWidth);y=medzi(y,V*.7,innerHeight)}
  if(cas>zmena&&!D.open&&!KNIHA.listuje){strana=x<innerWidth/2?-1:1;z={x,y,vx,vy,od:cas,T:1.6};nastav('pristava')}}
function pristan(){const t=Math.min(1,(cas-z.od)/z.T),b=bidlo(),a=t*t,c=a*t,h=2*c-3*a+1,i=c-2*a+t,j=3*a-2*c,k=c-a,px=x;// plynulá krivka z letu na okraj, posledný kúsok zhora
  x=h*z.x+i*z.T*z.vx+j*b.x;y=h*z.y+i*z.T*z.vy+j*b.y+k*z.T*V*.6;vx=(x-px)*60;if(t===1){nastav('sedi');zmena=cas+7}}
function snimka(t){ram=requestAnimationFrame(snimka);const d=medzi((t-pred)/1000,0,.05);pred=t;cas+=d;
  if(stav==='leti')let_(d);else if(stav==='pristava')pristan();else{const b=bidlo();x=b.x;y=b.y;if(chytena){const o=!D.open&&cas>pytaj;O.classList.toggle('pyta',o);if(D.open)pytaj=cas+4;else if(cas>pytaj+5)pytaj=cas+nah(13,20)}else if(D.open)zmena=cas+.7;else if(cas>zmena&&!pokoj)vzlet()}
  const sedi=stav==='sedi',nakl=sedi?0:medzi(vx/16,-24,24),let1=sedi?0:stav==='pristava'?Math.max(0,1-(cas-z.od)/z.T):Math.min(1,cas-vzlietla),hlbka=1+(.22+.1*Math.sin(cas*.9))*medzi(let1,0,1);
  O.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${nakl.toFixed(1)}deg) scale(${hlbka.toFixed(3)})`;
  const m=mys&&cas<mysDo?mys:null,gx=m?m.x-x:sedi?0:vx,gy=m?m.y-y+V*.6:sedi?0:vy,g=Math.hypot(gx,gy);zrenice.style.transform=g>1?`translate(${(gx/g*3).toFixed(1)}px,${(gy/g*2.6).toFixed(1)}px)`:''}
for(const u of['pointermove','pointerdown'])addEventListener(u,v=>{mys={x:v.clientX,y:v.clientY};mysDo=cas+(v.pointerType==='mouse'?3:.7)},{passive:true});
// prvý pokus: uletí a o chvíľu si sadne znova
function uhni(){skusene=true;if(pokoj){strana*=-1;return}vzlet();zmena=cas+nah(6,9)}
// po výhre ostane sedieť vľavo pri záložke Obsah, kde nezakrýva číslo kresby
function chyt(){chytena=true;D.showModal();O.classList.add('chytena');tuk.firstChild.textContent=T.znova}
D.addEventListener('close',()=>{if(!K.open||!chytena)return;pytaj=cas+5;if(strana>0){strana=-1;if(!pokoj){z={x,y,vx:-120,vy:-160,od:cas,T:1.3};nastav('pristava')}}});
function znova(){chytena=skusene=false;O.classList.remove('chytena','pyta');tuk.firstChild.textContent=T.bublina;if(!pokoj){vzlet();zmena=cas+nah(7,10)}}
tuk.addEventListener('pointerdown',()=>{if(stav!=='sedi')return;if(chytena){znova();prave=performance.now()}else if(skusene)zmena=Math.max(zmena,cas+1.2);else{uhni();prave=performance.now()}});// pri druhom pokuse neodletí spod prsta uprostred ťuknutia
tuk.onclick=()=>{if(stav!=='sedi'||D.open||performance.now()-prave<700)return;if(chytena)znova();else if(skusene)chyt();else uhni()};
zavri.onclick=()=>D.close();D.addEventListener('click',v=>{if(v.target===D)D.close()});D.addEventListener('keydown',v=>v.stopPropagation());// šípky pod okienkom nelistujú
// lieta, len kým je knižka otvorená; po otvorení počká, kým sa odklopí obálka
function start(hned){cancelAnimationFrame(ram);rozmer();cas=vzlietla=0;mys=null;mysDo=0;x=-V*2;y=innerHeight*.35;vx=200;vy=-40;vyberCiel();zmena=nah(9,12);O.style.transform=`translate(${-V*3}px,0)`;if(chytena){strana=-1;pytaj=5}nastav(pokoj||chytena?'sedi':'leti');setTimeout(()=>{if(!K.open||vypnuta)return;cancelAnimationFrame(ram);ram=requestAnimationFrame(t=>{pred=t;snimka(t)})},pokoj||hned?0:1500)}
function stop(){cancelAnimationFrame(ram);if(D.open)D.close();nastav('leti');O.style.transform=`translate(${-V*3}px,0)`}
// tlačidlo vpravo hore v knižke, voľba sa pamätá
const KEY='kavove-pohorie-sova',B=$('kSova');let vypnuta=false;try{vypnuta=localStorage.getItem(KEY)==='0'}catch{}
function prepinac(){const t=vypnuta?T.zapnut:T.vypnut;B.classList.toggle('vyp',vypnuta);B.setAttribute('aria-pressed',!vypnuta);B.setAttribute('aria-label',t);B.title=t;O.hidden=vypnuta}
B.onclick=()=>{vypnuta=!vypnuta;try{vypnuta?localStorage.setItem(KEY,'0'):localStorage.removeItem(KEY)}catch{}prepinac();vypnuta?stop():start(true)};prepinac();B.hidden=false;
new MutationObserver(()=>K.open&&!vypnuta?start():stop()).observe(K,{attributes:true,attributeFilter:['open']});
addEventListener('resize',()=>K.open&&rozmer());if(K.open&&!vypnuta)start();
})();
