// Úvodné menu: karta s horami sa zväčší na celú obrazovku, knižka vyletí zo svojej karty. Adresy: (nič) = menu, #hory = prehľad, #1 až #10 = hora.
window.MENU=(()=>{const $=i=>document.getElementById(i),B=document.body,M=$('menu'),O=$('mObraz'),VN=$('mVnut'),IM=$('mDych'),I1=IM.querySelector('img'),K=$('kniha'),pokoj=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,DLHO=950,zaklad=()=>location.pathname+location.search;
const naHory=()=>location.hash==='#hory',priamo=()=>/^#(hory$|[1-9])/.test(location.hash);
let je=!priamo(),hotovo=false,spatky=false,cakaKnihu=false,A=[],smer=0,zrus=[],dych=null;const zacalo=je;
document.title=TEXTY.nadpis;$('mPre').textContent='Menu';$('mHory').querySelector('b').textContent=TEXTY.nadpis;
const neskor=(f,ms)=>zrus.push(setTimeout(f,ms)),ticho=()=>{zrus.forEach(clearTimeout);zrus=[]};
// ---------- obrázok hôr: t = 0 v karte, t = 1 na celej obrazovke ----------
// výrez pre každý obrázok: stred x, y a šírka, v podieloch prehľadu
const VYREZ={2:[.705,.475,.46],3:[.70,.475,.48],4:[.765,.60,.465],5:[.69,.58,.36]};let kar=null;function rozmer(){const W=innerWidth,H=innerHeight,r=$('mHory').getBoundingClientRect(),pas=parseFloat(getComputedStyle($('mHory').querySelector('b')).height)||70,nw=I1.naturalWidth/1.2,nh=I1.naturalHeight/1.3,s=nw?Math.max(W/nw,H/nh):1,[fx,fy,fs]=VYREZ[(I1.currentSrc.match(/pohoria-(\d)/)||[0,4])[1]],iw=nw*s||W,ih=nh*s||H;
  // stred výrezu padne do stredu okienka medzi oblakmi (42 % výšky karty); obrázok má po stranách 10 % a dole 30 % oblakov navyše
  const S=r.width*.80/(fs*iw),x=(W-iw)/2+fx*iw,y=(H-ih)/2+fy*ih;kar={W,H,X:r.left,Y:r.top,w:r.width,h:r.height,S,cx:r.left+r.width/2-S*(x-W/2),cy:r.top+r.height*.42-S*(y-H/2)};IM.style.transformOrigin=x+'px '+y+'px';
  if(nw)Object.assign(I1.style,{width:iw*1.2+'px',height:ih*1.3+'px',left:(W-iw)/2-iw*.1+'px',top:(H-ih)/2+'px'});
  const k=$('mKniha').getBoundingClientRect(),dva=W>=900&&H>=520,sir=dva?Math.min(.44*W,580)+9:Math.min(W-16,540)+8,vys=dva?Math.min(H-78,740)+18:H-114,p=Math.min(.92,Math.max(.68,sir/vys)),mv=(k.height-pas)*.75,v=Math.min(mv,k.width*.72/p),ks=v*p,q=ks/sir,f=Math.min(58,Math.max(38,.07*Math.min(W,H)));
  M.style.setProperty('--ks',ks.toFixed(1)+'px');M.style.setProperty('--kv',v.toFixed(1)+'px');M.style.setProperty('--kf',Math.max(17,f*q).toFixed(1)+'px')}
const snim=e=>{const k=kar,X=mix(k.X,0,e),Y=mix(k.Y,0,e),sx=mix(k.w/k.W,1,e),sy=mix(k.h/k.H,1,e),S=mix(k.S,1,e),cx=mix(k.cx,k.W/2,e),cy=mix(k.cy,k.H/2,e);
  return[`translate(${X}px,${Y}px) scale(${sx},${sy})`,`matrix(${S/sx},0,0,${S/sy},${(cx-X-S*k.W/2)/sx},${(cy-Y-S*k.H/2)/sy})`]};
function poloz(e){[O.style.transform,VN.style.transform]=snim(e)}
function dychaj(){if(pokoj||dych)return;dych=IM.animate([{transform:'none'},{transform:'scale(1.05)'}],{duration:13000,direction:'alternate',iterations:Infinity,easing:'ease-in-out'})}
function nadych(){if(!dych)return'none';const m=getComputedStyle(IM).transform;dych.cancel();dych=null;return m}
function stavba(){rozmer();poloz(0);const a=[],b=[],n=36;for(let i=0;i<=n;i++){const[x,y]=snim(ease(i/n));a.push({transform:x});b.push({transform:y})}const o={duration:DLHO,fill:'both'},m=nadych();
  A=[O.animate(a,o),VN.animate(b,o),IM.animate([{transform:m},{transform:'none'}],{...o,easing:'ease-in-out'}),$('mClona').animate([{transform:'none',opacity:1},{transform:'scale(1.9)',opacity:0,offset:.8},{transform:'scale(2.1)',opacity:0}],{...o,easing:'cubic-bezier(.45,0,.7,1)'}),$('mClona2').animate([{transform:'rotate(180deg) scale(1.5)',opacity:.4},{transform:'rotate(180deg) scale(3)',opacity:0,offset:.7},{transform:'rotate(180deg) scale(3.4)',opacity:0}],{...o,easing:'cubic-bezier(.4,0,.7,1)'}),$('mHory').animate([{opacity:1},{opacity:0,offset:.3},{opacity:0}],o)];
  A.forEach(x=>x.pause());A[0].onfinish=()=>smer>0?vnutri():vonku()}
function let_(s){if(!A.length){stavba();if(s<0)A.forEach(x=>x.currentTime=DLHO)}smer=s;A.forEach(x=>{x.playbackRate=s;x.play()})}
const konec=()=>{A.forEach(x=>x.cancel());A=[];smer=0};
// obrázok zakryl obrazovku: rozbehne sa scéna a obrázok sa v nej rozplynie
function vnutri(){je=false;B.classList.remove('menu');O.classList.add('von');O.style.borderRadius=0;$('doMenu').focus({preventScroll:true});ZVUK.stav_();
  (function cakaj(){if(!hotovo)return neskor(cakaj,60);neskor(()=>{O.style.transition=`opacity ${pokoj?1:520}ms`;O.style.opacity=0;neskor(()=>{schovaj()},pokoj?20:560)},90)})()}
function schovaj(){konec();O.hidden=true;O.classList.remove('von');O.style.opacity=O.style.transition=O.style.borderRadius=''}
function vonku(){konec();poloz(0);dychaj();$('mHory').focus({preventScroll:true})}
const naMenu=()=>{je=true;B.classList.add('menu');SCENA_usad()},SCENA_usad=()=>window.SCENA&&SCENA.usad();
function otvorHory(){if(!je){if(spatky){spatky=false;ticho();vnutri()}return}if(smer>0)return;ticho();if(pokoj){rozmer();poloz(1);$('mClony').style.opacity=0;O.animate([{opacity:0},{opacity:1}],220).onfinish=vnutri;return}let_(1)}
// späť: živá scéna sa prekryje obrázkom a ten sa zmenší do karty
function ukaz(){if(je){if(smer>0)let_(-1);return}if(spatky)return;ticho();O.hidden=false;$('mClony').style.opacity='';
  if(pokoj){schovaj();O.hidden=false;naMenu();rozmer();vonku();O.animate([{opacity:0},{opacity:1}],220);return}
  const bol=A.length;O.classList.add('von');O.style.borderRadius=0;if(!bol){O.style.transition='none';O.style.opacity=0;stavba();A.forEach(x=>x.currentTime=DLHO);O.offsetWidth}O.style.transition='opacity .28s';O.style.opacity=1;
  spatky=true;neskor(()=>{spatky=false;naMenu();O.classList.remove('von');O.style.opacity=O.style.transition=O.style.borderRadius='';let_(-1)},300)}
// hneď preč z menu, napríklad z knižky rovno na horu
function skry(){if(!je)return;ticho();je=false;B.classList.remove('menu');nadych();schovaj()}
// ---------- knižka ----------
let zMenu=false,rovno=false,KA=[];const obal=()=>$('kObal'),telo=()=>$('kTelo');
function start(){const d=!K.classList.contains('jedna'),t=telo().getBoundingClientRect(),o=d?9:4,b=$('mKn').getBoundingClientRect(),w=(d?t.width/2:t.width)+o*(d?1:2),h=t.height+2*o,sx=b.width/w,sy=b.height/h,ox=d?t.left+t.width/2:t.left-o; // ľavý horný roh obalu
  return`translate(${b.left-sx*(ox-t.left)-t.left}px,${b.top+sy*o-t.top}px) scale(${sx},${sy})`}
function leti(s,cas,oneskor,dl,ea){KA.forEach(a=>a.cancel());telo().style.transformOrigin='0 0';const o={duration:cas,fill:'both',easing:'cubic-bezier(.45,.05,.2,1)'},z=start(),kr=[{transform:z},{transform:'none'}],l=[{transform:'rotateY(180deg)'},{transform:'none'}],ob=[{transform:'rotateY(0)'},{transform:'rotateY(-180deg)'}],p={duration:dl,delay:oneskor,easing:ea,fill:'both'},li=[{opacity:0},{opacity:0,offset:s>0?.7:.75},{opacity:1}];
  
  // na karte je na obale len šálka v strede, nápis sa pri lete objaví a šálka mu uvoľní miesto
  const zn=obal().querySelector('svg'),np=obal().querySelector('span'),dy=(np.offsetHeight+(parseFloat(getComputedStyle(obal()).rowGap)||0))/2,zk=[{transform:`translateY(${dy}px)`},{transform:'none'}],nk=[{opacity:0},{opacity:0,offset:.6},{opacity:1}];if(s<0)zk.reverse(),nk.reverse(),nk[1].offset=.4;const oz={duration:s>0?520:700,delay:s>0?60:250,fill:'both',easing:'ease-in-out'};
  // za polovicou otočenia je vidno už len rub: Safari ho inak ukáže zrkadlovo
  const vid=(x,y)=>[{opacity:x},{opacity:x,offset:.5},{opacity:y,offset:.5},{opacity:y}],pr=s>0?[1,0]:[0,1];
  if(s<0)[kr,l,ob].forEach(x=>x.reverse()),li.reverse(),li[1].offset=.25;KA=[telo().animate(kr,o),zn.animate(zk,oz),np.animate(nk,oz),obal().animate(vid(...pr),p),$('kL').animate(vid(pr[1],pr[0]),p),$('kL').animate(l,p),$('kLista').animate(li,{duration:cas,fill:'both'})];if(s<0)KA.push(obal().animate(ob,p));return KA[0]}
function uprac(){KA.forEach(a=>a.cancel());KA=[];K.classList.remove('zMenu','zav');telo().style.transformOrigin='';M.classList.remove('letiKniha')}
function otvorKnihu(){if(!je||smer||K.open)return;if(!hotovo){cakaKnihu=true;return}cakaKnihu=false;rozmer();zMenu=true;rovno=false;if(pokoj)return KNIHA.otvor();
  K.classList.add('zMenu');KNIHA.otvor();obal().hidden=false;const a=obal().getAnimations()[0],t=a?a.effect.getTiming():{delay:380,duration:900,easing:'ease'};telo().getAnimations().forEach(x=>x.cancel());M.classList.add('letiKniha','sKnizkou');
  leti(1,1250,t.delay,t.duration,t.easing).onfinish=()=>{K.classList.contains('zav')||uprac()}}
function zatvorKnihu(){if(!zMenu||rovno||pokoj||!K.open||K.classList.contains('zav'))return KNIHA.zatvor();
  obal().getAnimations().forEach(x=>x.cancel());K.classList.add('zMenu','zav');M.classList.add('letiKniha');M.classList.remove('sKnizkou');leti(-1,1000,0,760,'cubic-bezier(.5,.05,.4,1)').onfinish=()=>KNIHA.zatvor();neskor(()=>K.classList.contains('zav')&&KNIHA.zatvor(),1300)}
K.addEventListener('click',e=>{if(e.target.closest('.naHoru'))rovno=true},true);K.addEventListener('close',()=>{uprac();M.classList.remove('sKnizkou');zMenu=rovno=false});
// ---------- história ----------
function hory(){if(!je||smer||K.open)return;cakaKnihu=false;try{history.pushState({hory:1},'',zaklad()+'#hory')}catch{}otvorHory()}
function spat(){if(je)return;if(history.state&&history.state.hory)history.back();else{try{history.replaceState(null,'',zaklad())}catch{}ukaz()}}
// podľa adresy: volá to app.js po každom kroku späť alebo dopredu
function podla(){naHory()?otvorHory():ukaz()}
$('mHory').onclick=hory;$('mKniha').onclick=otvorKnihu;$('doMenu').onclick=spat;
if(je)B.classList.add('menu');rozmer();poloz(0);if(je)dychaj();else O.hidden=true;
const znova=()=>{if(je&&!smer){rozmer();poloz(0)}};addEventListener('resize',znova);I1.addEventListener('load',()=>smer||rozmer());document.fonts&&document.fonts.ready.then(znova);
// ---------- scéna a knižka sa načítajú, až keď je menu nakreslené ----------
function nacitaj(){if(nacitaj.bolo)return;nacitaj.bolo=true;const S=M.dataset.potom.split(' ');S.forEach(u=>{const l=document.createElement('link');l.rel='preload';l.as='script';l.href=u;document.head.append(l)});
  // jeden po druhom; keď spojenie vypadne, skúsi ten istý súbor znova; bez náhľadov z foto/ sa zaobíde
  (function dalsi(i,pokus){if(i===S.length){hotovo=true;if(naHory()||!priamo())podla();if(cakaKnihu)otvorKnihu();return}const s=document.createElement('script');s.src=S[i];s.onload=()=>dalsi(i+1,0);s.onerror=()=>{s.remove();if(pokus>1&&/^foto\//.test(S[i]))return dalsi(i+1,0);if(pokus<5)setTimeout(()=>dalsi(i,pokus+1),300*(pokus+1))};B.append(s)})(0,0)}
const poKresleni=()=>requestAnimationFrame(()=>setTimeout(nacitaj,je?60:0));je&&document.fonts?document.fonts.ready.then(poKresleni):poKresleni();setTimeout(nacitaj,1500);
return{hory,spat,podla,skry,zatvorKnihu,otvorKnihu,zacalo,get je(){return je}}})();
