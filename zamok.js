// Odpočet: do chvíle KEDY ukazuje stránka len šálku s časom, ostatné skripty sa načítajú až po vstupe.
(()=>{const KEDY=Date.UTC(2026,11,23,22,59,0), // 23. 12. 2026 o 23:59 v Bratislave (UTC+1)
KEY='kavove-pohorie-vstup',T=TEXTY.odpocet,$=i=>document.getElementById(i),B=document.body,Z=$('zamok'),KRUH=100;
let kedy=KEDY,posun=0,cas,overuje=false,pusta=false;
const uloz=v=>{try{v?localStorage.setItem(KEY,v):localStorage.removeItem(KEY)}catch{}},stav=()=>{try{return localStorage.getItem(KEY)}catch{}};
const h=s=>{let x=2166136261;for(const c of s)x=Math.imul(x^c.charCodeAt(0),16777619)>>>0;return x};
const zvysok=()=>kedy-Date.now()-posun;
let bezi=false,pocka=[];// hudba hrá už pri odpočte, menu sa pridá až po vstupe
function nacitaj(...n){pocka.push(...n);if(!bezi)dalsi(0)}
function dalsi(pokus){const u=pocka[0];bezi=!!u;if(!u)return;const s=document.createElement('script');s.src=u;s.onload=()=>{pocka.shift();dalsi(0)};s.onerror=()=>{s.remove();if(pokus<5)setTimeout(()=>dalsi(pokus+1),300*(pokus+1));else bezi=false};B.append(s)}
function vojdi(hned){clearTimeout(cas);B.classList.remove('zamknute');document.title=TEXTY.nadpis;nacitaj(...(hned?['zvuk.js','menu.js']:['menu.js']));if(hned)Z.remove();else{Z.classList.add('prec');setTimeout(()=>Z.remove(),900)}}
// presný čas povie server, zle nastavené hodiny v telefóne tak nevadia; bez spojenia platia hodiny telefónu
async function over(){if(location.protocol==='file:')return;const c=new AbortController,t=setTimeout(()=>c.abort(),3000);
  try{const a=Date.now(),r=await fetch('texty.js?'+a,{method:'HEAD',cache:'no-store',signal:c.signal}),b=Date.now(),d=Date.parse(r.headers.get('date'));if(d){const p=d+500-(a+b)/2;posun=Math.abs(p)>3000?p:0}}catch{}clearTimeout(t)}
const tvar=(n,[a,b,c])=>n===1?a:n>1&&n<5?b:c,dve=n=>String(n).padStart(2,'0');
function kresli(){const s=Math.max(0,Math.ceil(zvysok()/1000)),d=Math.floor(s/86400),c=[Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];
  $('zDni').textContent=d?d+' '+tvar(d,T.dni):'';
  c.forEach((n,i)=>{const e=$('zCas').children[i];e.firstChild.textContent=dve(n);e.lastChild.textContent=tvar(n,[T.hodiny,T.minuty,T.sekundy][i])});
  $('zKruh').style.strokeDashoffset=s?KRUH*(s%60)/60:0;return s}
async function tik(){clearTimeout(cas);if(overuje||pusta)return;if(kresli()){cas=setTimeout(tik,Math.max(30,zvysok()%1000+15));return}
  overuje=true;if(kedy===KEDY)await over();overuje=false;if(zvysok()>0)return tik();
  pusta=true;if(kedy===KEDY)uloz('1');Z.classList.add('hotovo');$('zNad').textContent=T.hotovo;$('zText').textContent=T.hotovoText;$('zVstup').hidden=false;$('zVstup').focus({preventScroll:true})}
function zamkni(){document.title=T.nadpis;$('zNad').textContent=T.nadpis;$('zText').textContent=T.text;$('zVstup').textContent=T.vstup;$('zHudba').lastChild.textContent=matchMedia('(hover:hover) and (pointer:fine)').matches?T.hudbaMys:T.hudba;nacitaj('zvuk.js','sova.js');$('zVstup').onclick=()=>vojdi();Z.hidden=false;tik();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tik()})}
const q=new URLSearchParams(location.search).get('k');let raz=false;
if(q!==null){const x=h(q);if(x===2276481959){uloz('2');raz=true}else if(x===3720238585)uloz();else if(x===1974426014){uloz();kedy=Date.now()+12000}try{history.replaceState(null,'',location.pathname+location.hash)}catch{}}
const s=stav();
if(raz||s==='2'||s==='1'&&Date.now()>KEDY-864e5)return vojdi(true);
if(kedy!==KEDY||zvysok()>0){zamkni();if(kedy===KEDY)over().then(tik);return}
over().then(()=>{if(zvysok()>0)zamkni();else{uloz('1');vojdi(true)}});
})();
