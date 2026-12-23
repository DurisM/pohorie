// Sova na odpočte: lieta okolo šálky a pred prstom či myšou uhne. Raz za čas si sadne na okraj šálky a má bublinu „Chyť ma!“.
// Pri prvom pokuse uletí, keď si sadne znova, ťuknutie otvorí okienko. Texty sú v texty.js (odpocet.sova).
(()=>{const T=TEXTY.odpocet.sova,Z=document.getElementById('zamok'),S=document.getElementById('zSalka');
if(!Z||!S)return;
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
const D=e('dialog','sovaOkno','<h2></h2><p></p><button class="tlac"></button>'),[nadpis,text,zavri]=D.children;
nadpis.textContent=T.nadpis;text.textContent=T.text;zavri.textContent=T.zavriet;D.setAttribute('aria-label',T.nadpis);
Z.append(O,D);const zrenice=O.querySelector('.zrenice');

let stav='leti',x=-90,y=innerHeight*.3,vx=260,vy=-40,cx=0,cy=0,novyCiel=0,zmena=nah(8,11),cas=0,pred=0,strana=1,z={},mys=null,mysDo=0,V=100,odchod=false,skusene=false,nizko=false;
const rozmer=()=>{nizko=innerHeight<=460&&innerWidth>innerHeight;V=nizko?72:medzi(Math.min(innerWidth,innerHeight)*.25,78,140);if(nizko)strana=1;O.classList.toggle('nizko',nizko);O.style.setProperty('--v',V+'px')};
// miesto na okraji šálky, šikmo hore, aby sova nezakryla nadpis ani čas
const bidlo=()=>{const r=S.getBoundingClientRect(),u=.84*strana;return{x:r.left+r.width*(.5+.468*Math.sin(u)),y:r.top+r.height*(.5-.468*Math.cos(u))}};
function vyberCiel(){const r=S.getBoundingClientRect(),sx=r.left+r.width/2,sy=r.top+r.height/2;let naj=-1;
  for(let i=0;i<7;i++){const a=nah(V*.5,innerWidth-V*.5),b=nah(V,innerHeight-V*.2),s=Math.min(1,Math.hypot(a-sx,b-sy)/(r.width*.5))+Math.min(1,Math.hypot(a-x,b-y)/(innerHeight*.4))+(mys?Math.min(1.5,Math.hypot(a-mys.x,b-mys.y)/200):0)+Math.random()*.4;if(s>naj){naj=s;cx=a;cy=b}}
  novyCiel=cas+nah(1.3,2.6)}
const nastav=s=>{stav=s;O.classList.toggle('sedi',s==='sedi');tuk.disabled=s!=='sedi';if(s==='sedi'){const b=tuk.firstChild,l=bidlo().x,w=b.offsetWidth/2+10;b.style.setProperty('--x',medzi(l,w,innerWidth-w)-l+'px')}};
function vzlet(){nastav('leti');vx=strana*nah(160,260);vy=-nah(300,380);zmena=cas+nah(12,20);vyberCiel();cy=nah(V,innerHeight*.4)}
function let_(d){if(cas>novyCiel||Math.hypot(cx-x,cy-y)<V*.6)vyberCiel();if(odchod){cx=strana*1e4;cy=-2e3}
  let max=170+Math.min(innerWidth,innerHeight)*.22;const k=Math.hypot(cx-x,cy-y)||1;let ax=((cx-x)/k*max-vx)*2.1,ay=((cy-y)/k*max-vy)*2.1+Math.sin(cas*3.1)*90;
  if(mys&&cas<mysDo){const mx=x-mys.x,my=y-V*.35-mys.y,l=Math.hypot(mx,my)||1,R=Math.max(130,V*1.7);if(l<R){const s=4200*(1-l/R)+900;ax+=mx/l*s;ay+=my/l*s;max*=2.4;if(novyCiel-cas>.3)novyCiel=cas+.3}}
  vx+=ax*d;vy+=ay*d;const v=Math.hypot(vx,vy);if(v>max){vx*=max/v;vy*=max/v}x+=vx*d;y+=vy*d;
  if(!odchod){const a=V*.45;if(x<a&&vx<0||x>innerWidth-a&&vx>0)vx*=1-Math.min(1,9*d);if(y<V*.8&&vy<0||y>innerHeight-8&&vy>0)vy*=1-Math.min(1,9*d);if(cas>2){x=medzi(x,V*.3,innerWidth-V*.3);y=medzi(y,V*.7,innerHeight)}
    if(cas>zmena&&!document.querySelector('dialog[open]')){strana=!nizko&&x<innerWidth/2?-1:1;z={x,y,vx,vy,od:cas,T:1.6};nastav('pristava')}}}
function pristan(){const t=Math.min(1,(cas-z.od)/z.T),b=bidlo(),a=t*t,c=a*t,h=2*c-3*a+1,i=c-2*a+t,j=3*a-2*c,k=c-a,px=x;// plynulá krivka z letu na okraj, posledný kúsok zhora
  x=h*z.x+i*z.T*z.vx+j*b.x;y=h*z.y+i*z.T*z.vy+j*b.y+k*z.T*V*1.6;vx=(x-px)*60;if(t===1){nastav('sedi');zmena=cas+7}}
function snimka(t){if(!Z.isConnected)return;const d=medzi((t-pred)/1000,0,.05);pred=t;cas+=d;
  if(!odchod&&Z.classList.contains('hotovo')&&!D.open){odchod=true;if(pokoj){O.remove();return}if(stav!=='leti')vzlet()}
  if(odchod&&(x<-V||x>innerWidth+V||y<-V)){O.remove();return}
  if(stav==='leti')let_(d);else if(stav==='pristava')pristan();else{const b=bidlo();x=b.x;y=b.y;if(D.open)zmena=cas+.7;else if(cas>zmena&&!pokoj)vzlet()}
  const sedi=stav==='sedi',nakl=sedi?strana*7:medzi(vx/16,-24,24),hlbka=sedi?1:1+.1*Math.sin(cas*.9)*(stav==='pristava'?Math.max(0,1-(cas-z.od)/z.T):1);
  O.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${nakl.toFixed(1)}deg) scale(${hlbka.toFixed(3)})`;
  const m=mys&&cas<mysDo?mys:null,gx=m?m.x-x:sedi?0:vx,gy=m?m.y-y+V*.6:sedi?0:vy,g=Math.hypot(gx,gy);zrenice.style.transform=g>1?`translate(${(gx/g*3).toFixed(1)}px,${(gy/g*2.6).toFixed(1)}px)`:'';
  requestAnimationFrame(snimka)}
for(const u of['pointermove','pointerdown'])addEventListener(u,v=>{mys={x:v.clientX,y:v.clientY};mysDo=cas+(v.pointerType==='mouse'?3:.7)},{passive:true});
// prvý pokus: uletí a o chvíľu si sadne znova
function uhni(){skusene=true;if(pokoj){if(!nizko)strana*=-1;nastav('sedi');return}vzlet();zmena=cas+nah(6,9)}
tuk.addEventListener('pointerdown',()=>{if(stav!=='sedi')return;if(skusene)zmena=Math.max(zmena,cas+1.2);else{uhni();prave=performance.now()}});// pri druhom pokuse neodletí spod prsta uprostred ťuknutia
let prave=-1e4;tuk.onclick=()=>{if(stav!=='sedi'||D.open||performance.now()-prave<700)return;if(skusene)D.showModal();else uhni()};
zavri.onclick=()=>D.close();D.addEventListener('click',v=>{if(v.target===D)D.close()});
addEventListener('resize',rozmer);rozmer();vyberCiel();nastav(pokoj?'sedi':'leti');requestAnimationFrame(t=>{pred=t;snimka(t)});
})();
