// Okienko pri prvom otvorení hôr: tri karty na posúvanie. Texty sú v texty.js, ukáže sa raz na zariadenie, potom cez tlačidlo #pomoc.
(()=>{const $=i=>document.getElementById(i),T=TEXTY.sprievodca,D=$('sprievodca'),K=$('sK'),KEY='kavove-pohorie-sprievodca',pokoj=matchMedia('(prefers-reduced-motion:reduce)').matches,mys=matchMedia('(hover:hover) and (pointer:fine)').matches;
const slova=t=>(mys?t.replace('Ťuknutím','Kliknutím').replace('Ťukni','Klikni'):t).replace(/(^|[ (])([aikosuvzAIKOSUVZ]) /g,'$1$2\u00a0'); // jednopísmenové slová neostanú na konci riadka
const IK={hora:'<path class="p" d="M4 35 17 13l8 12 5-7 14 17z"/><path class="b" d="m17 13-6 10 5-2 4 4 3-3z"/>',chodnik:'<path class="c" d="M10 39c14 0 24-4 20-11S12 23 17 16s12-3 14-8" stroke-dasharray="0 5.6"/><circle class="r" cx="10" cy="39" r="4"/><circle class="r" cx="31" cy="8" r="4"/>',sipky:'<path class="c" d="M20 16H7m0 0 6-6m-6 6 6 6M28 32h13m0 0-6-6m6 6-6 6"/>',otaznik:'<path class="c" d="M16 17c0-11 17-10 16 0-.6 6-8 6-8 13"/><circle class="p" cx="24" cy="38" r="3"/>',nota:'<path class="c" d="M19 35V11l17-3v23"/><ellipse class="p" cx="14.5" cy="35" rx="5.5" ry="4.300"/><ellipse class="p" cx="31.5" cy="31" rx="5.5" ry="4.300"/>',vlny:'<path class="c" d="M7 20v8M15.5 13v22M24 8v32M32.5 15v18M41 20v8"/>',reproduktor:'<path class="p" d="M7 18v12h8l11 9V9l-11 9z"/><path class="c" d="M32 18a8 8 0 0 1 0 12M36.5 12a16 16 0 0 1 0 24"/>'};
const e=(t,tr,h)=>{const x=document.createElement(t);if(tr)x.className=tr;if(h)x.innerHTML=h;return x};
function ikona(o){const i=e('i',IK[o]?'':'kava');if(IK[o])i.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${IK[o]}</svg>`;else i.append(KNIHA.kresba(o));return i}
function postav(){if(K.firstChild)return;T.karty.forEach((k,n)=>{const s=e('section'),u=e('ul');s.append(e('h2','',k.nadpis));if(k.uvod)s.append(e('p','',slova(k.uvod)));k.body.forEach(b=>{const l=e('li');l.append(ikona(b.obr),e('span','',slova(b.text)));u.append(l)});s.append(u);K.append(s);$('sB').append(e('i'))})}
let n=0;const posl=()=>n===T.karty.length-1;
function stav(){[...$('sB').children].forEach((b,i)=>b.className=i===n?'je':'');[...K.children].forEach((s,i)=>s.inert=i!==n);$('sH').textContent=posl()?T.hotovo:T.dalej;$('sX').style.visibility=posl()?'hidden':'';D.setAttribute('aria-label',T.karty[n].nadpis)}
const na=(i,hned)=>{n=Math.max(0,Math.min(T.karty.length-1,i));K.scrollTo({left:n*K.clientWidth,behavior:hned||pokoj?'instant':'smooth'});stav()};
let cas;K.addEventListener('scroll',()=>{clearTimeout(cas);cas=setTimeout(()=>{const i=Math.round(K.scrollLeft/K.clientWidth);if(D.open&&i!==n){n=i;stav()}},90)},{passive:true});
function otvor(){if(D.open)return;postav();D.showModal();na(0,true);$('sH').focus({preventScroll:true})}
function zatvor(){if(D.open)D.close()}
D.addEventListener('close',()=>{try{localStorage.setItem(KEY,'1')}catch{}bolo=true});
D.addEventListener('click',v=>{if(v.target===D)zatvor()});D.addEventListener('keydown',v=>{if(v.key==='ArrowRight')na(n+1);else if(v.key==='ArrowLeft')na(n-1)});
$('sX').textContent=T.preskocit;$('sX').onclick=zatvor;$('sH').onclick=()=>posl()?zatvor():na(n+1);addEventListener('popstate',zatvor);addEventListener('resize',()=>D.open&&na(n,true));
$('pomoc').setAttribute('aria-label',T.otvorit);$('pomoc').title=T.otvorit;$('pomoc').onclick=otvor;
// samo sa ukáže, až keď sú hory naozaj vidno: menu je preč, obrázok sa rozplynul a nič iné nie je otvorené
let bolo=false,caka;try{bolo=localStorage.getItem(KEY)==='1'}catch{}
const B=document.body.classList,vidno=()=>B.contains('uvod')&&!B.contains('menu')&&!B.contains('cita')&&!B.contains('dvih')&&$('mObraz').hidden&&$('vstup').hidden&&!$('hrac').open;
function skus(){clearTimeout(caka);if(!bolo&&!D.open&&vidno())caka=setTimeout(()=>!bolo&&vidno()&&otvor(),1100)}
const O=new MutationObserver(skus);O.observe(document.body,{attributes:true,attributeFilter:['class']});for(const x of['mObraz','vstup'])O.observe($(x),{attributes:true,attributeFilter:['hidden']});skus()})();
