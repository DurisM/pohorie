(()=>{'use strict';
const $=i=>document.getElementById(i),D=POHORIE,V=D.vrcholy,N=V.length,M=D.m,T=TEXTY,AMP=.86;
const ZNACKY={srdce:'#c8262c',tulipan:'#1f5fa8',rozeta:'#2c7a3f',labut:'#e9b61c',yolo:'#e8468f',nas:'#c8262c'};
// fotky YOLO vrchu nie sú v repozitári; keď chýbajú, na chodníku sú namiesto nich hviezdy
// fotky z YOLO vrchu sú v balíčkoch foto/yolo-*.js, aby sa v súboroch stránky neukazovali ako obrázky (nie je to šifra, len skrytie pred náhodným okom)
const rozbal=s=>{const b=atob(s),K='zije sa len raz';let o='';for(let i=0;i<b.length;i++)o+=String.fromCharCode(b.charCodeAt(i)^K.charCodeAt(i%K.length));return'data:image/jpeg;base64,'+btoa(o)};
const balik=f=>f.p||(f.p=new Promise((ok,zle)=>{const s=document.createElement('script');s.src=`foto/${f.s}.js`;s.onload=()=>ok(rozbal(window.YOLO_FOTO[f.s]));s.onerror=()=>{f.p=null;s.remove();zle()};document.head.append(s)}));
const ukazFoto=(o,f,cela)=>{o._f=f;if(f.d){o.src=`foto/${f.s}${cela?'-cela':''}.jpg`;return}o.src=f.m;if(!f.nie)balik(f).then(u=>{if(o._f===f)o.src=u},()=>{})};
// na Papradí je pred kávami fotka s jeleňom; v = o koľko vyššie visí, aby sa jeleň zmestil pod ňu
V.find(v=>v.id==='rozeta').fotky.unshift({s:'jelen-1',v:.22});
V.forEach(v=>v.fotky.forEach((f,k)=>{if(f.m)return;f.m=v.id==='yolo'?(window.YOLO_MEDAILY||[])[k]:window.JELEN_MEDAILA;if(f.m)f.m=rozbal(f.m);if(!f.m){f.nie=true;f.m='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="#454a78" d="M0 0h256v256H0z"/><path fill="#ff6fb1" stroke="#0b0a12" stroke-width="12" d="M128 40q14 74 88 88-74 14-88 88-14-74-88-88 74-14 88-88z"/></svg>')}}));
const pokoj=matchMedia('(prefers-reduced-motion:reduce)').matches;
// voľné rozmiestnenie hôr na úvode: [x, z, veľkosť, výška] pre každú, zvlášť na výšku, na tablet a na šírku (hľadá ho zdroj/rozhod.js)
const MOB=matchMedia('(pointer:coarse)').matches,pos=V.map(()=>[0,0,1,0]);let stlpce=0;
const ROZ={4:{el:.50,fov:40,p:[[1.56,-3.36,0.96,0.26],[-1.26,-6.5,1.16,0.34],[-5.96,-6.24,1.15,0.08],[-4.97,-1.25,0.84,0.14],[-2.4,-2.19,0.89,0.22],[0.01,-0.31,0.84,0],[3.31,0.0,0.84,0.26],[7.02,-1.27,0.86,0.07],[6.72,-4.9,1.05,0.21],[4.39,-7.76,1.22,0.34]]},
  3:{el:.72,fov:34,p:[[-3.18,0.0,0.88,0.04],[-4.15,-3.29,1.03,0],[-5.27,-7.09,1.06,0.15],[-2.14,-6.0,1.07,0],[-1.17,-2.1,1.03,0],[1.76,-0.91,1.04,0.09],[1.09,-4.54,1.14,0.19],[2.95,-8.26,1.09,0.24],[-0.2,-9.83,1.14,0.07],[-3.59,-11.05,1.19,0.22]]},
  2:{el:.80,fov:30,p:[[-0.67,0.0,0.88,0],[-2.38,-2.12,0.9,0.3],[-2.09,-6.74,1,0.1],[-1.58,-11.54,1.14,0.16],[0.62,-7.96,1.06,0.34],[-0.06,-3.8,1.04,0.2],[1.86,-1.09,1.02,0.18],[2.69,-5.22,1.02,0.17],[3.63,-9.72,1.06,0.02],[1.47,-12.96,1.13,0.07]]}};
const UCHO=[.62,2.45,.25,2.8,.8,.5,2.2,.35,1.0,2.65]; // kam smeruje uško
function rozloz(){const p=innerWidth/innerHeight,s=p>1.4?4:p>.62?3:2;if(s===stlpce)return false;stlpce=s;ROZ[s].p.forEach((q,i)=>pos[i]=q);return true}
rozloz();
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,hl=t=>t*t*(3-2*t);

/* ---------- texty a ovládanie ---------- */
document.title=T.nadpis;$('nad').textContent=T.nadpis;$('ven').textContent=T.venovanie;$('uv').textContent=T.uvod;$('start').textContent=T.tlacidlo;
let akt=0,krok=-1,vUvode=true,zhora=false; // krok: -1 = celá hora, 0..n-1 = zastávka na ceste
const inf=i=>T.vrcholy[V[i].id],verejny=i=>inf(i).nahlad||inf(i).nazov,MES=['januára','februára','marca','apríla','mája','júna','júla','augusta','septembra','októbra','novembra','decembra'],CZ=['leden','únor','březen','duben','květen','červen','červenec','srpen','září','říjen','listopad','prosinec'],CZ2=['ledna','února','března','dubna','května','června','července','srpna','září','října','listopadu','prosince'];
const MESN=['január','február','marec','apríl','máj','jún','júl','august','september','október','november','december'],mesiac=d=>{const[r,m]=d.split('-');return`${MESN[m-1]} (${CZ[m-1]}) ${r}`};
const den=d=>{const[r,m,x]=d.split('-');return`${+x}. ${MES[m-1]} (${CZ2[m-1]}) ${r}`};
function vypln(){const i=akt,t=inf(i),F=V[i].fotky,n=F.length,k=krok;
  document.body.dataset.svet=V[i].id;$('nazov').textContent=t.nazov;$('nazov').style.fontFamily=`'${PISMA[V[i].id]}',Yrsa,serif`;$('znak').style.setProperty('--z',ZNACKY[t.znacka]);$('typ').textContent=t.typ||'';$('typ').hidden=!t.typ;velNazvu();
  const c=$('cesta');c.hidden=!n;c.innerHTML='';
  F.forEach((f,q)=>{const b=document.createElement('button');b.innerHTML=`<img alt="" src="${f.m}">${f.d?`<span>${mesiac(f.d)}</span>`:''}`;b.setAttribute('aria-label',f.d?`Káva z ${den(f.d)}`:`Fotka ${q+1} z ${n}`);if(q===k)b.setAttribute('aria-current','step');b.onclick=()=>zastav(q);c.append(b)});
  $('panel').classList.toggle('prehlad',k<0);
  document.body.dataset.foto=k>=0&&!F[k].d?'cela':'';const f=$('foto');f.hidden=k<0;f.setAttribute('aria-label','Ukázať celú fotku');
  if(k>=0){ukazFoto($('img'),F[k]);if(!F[k].d&&!F[k].nie)F.forEach(f=>f.d||balik(f).catch(()=>{}));$('img').alt=F[k].d?'Fotka kávy':`Fotka ${k+1} z ${n}`;$('datum').textContent=F[k].d?den(F[k].d):''}
  $('datum').hidden=k<0||!F[k].d;
  $('obsah').hidden=!n;$('list').hidden=!!n;
  $('dalej').disabled=i===N-1;
  $('dalej').setAttribute('aria-label',k<n-1?'Vyššie po ceste':'Ďalšia hora');$('spat').setAttribute('aria-label',k>=0?'Nižšie po ceste':i?'Predošlá hora':'Všetky hory');
  $('hore').hidden=!(k<0&&n);
  [...$('profil').querySelectorAll('button')].forEach((b,q)=>q===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
  $('beh').setAttribute('width',(i+(n?clamp((k+1)/n):1))*100/N)}
(()=>{let d='M0 52';for(let i=0;i<N;i++){const x=(i+.5)*100/N,y=30-14*Math.abs(Math.sin(i*2.3+1))-(i===N-1?6:0);d+=` L${x-1.4} ${y+7} L${x} ${y} L${x+1.7} ${y+9} L${x+50/N} ${44-(i%3)*3}`}
  d+=' L100 56 L0 56Z';
  $('profil').innerHTML=`<svg viewBox="0 0 100 56" preserveAspectRatio="none" aria-hidden="true"><clipPath id="k"><rect id="beh" x="0" y="0" height="56"/></clipPath><path d="${d}" fill="#7a5238"/><path d="${d}" fill="#fbf3e6" clip-path="url(#k)"/></svg>`;
  V.forEach((v,i)=>{const b=document.createElement('button');b.style.left=i*100/N+'%';b.style.width=100/N+'%';b.setAttribute('aria-label',verejny(i).length<3?'Tajná hora':verejny(i));b.title=verejny(i);b.onclick=()=>chod(i);$('profil').append(b)});})();
// názov na tabuli: každé písmo dostane takú veľkosť, aby vyplnilo šírku tabule
function velNazvu(){const h=$('nazov'),i=akt;h.style.whiteSpace='nowrap';h.style.fontSize='100px';const w=h.offsetWidth||1,mob=innerWidth<=820&&innerHeight>innerWidth*.9,s=mob?Math.min(innerWidth-28,460)-86-$('typ').offsetWidth:innerHeight<=620?276:300,k={rozeta:1.05,srdce:1.02,tulipan:1.15}[V[i].id]||1;
  if(!V[i].fotky.length){h.style.whiteSpace='';h.style.fontSize='';return}h.style.fontSize=clamp(s/w*100,mob?18:30,(mob?({vsrdci:23,tulipan:23}[V[i].id]||27):innerHeight<=620?46:62)*k).toFixed(1)+'px'}
document.fonts&&document.fonts.ready.then(velNazvu);addEventListener('resize',velNazvu);
function popisPohladu(){$('pohlad').textContent=zhora?'Pozrieť z údolia':'Pozrieť zhora'}
// názvy v polkruhu nad horami, každý vlastným písmom; posledná hora je do otvorenia len „?“
const PISMA={vsrdci:'Pacifico',tulipan:'Emilys Candy',vrstvy:'Chango',vlny:'Fascinate Inline',srdce:'League Gothic',kridla:'New Rocker',rozeta:'Griffy',labut:'Berkshire Swash',yolo:'Samorast',nas:`Rye','Kolotoc`},FARBY={srdce:'#a3161d',tulipan:'#174a8c',rozeta:'#0f4a22',labut:'#8a5a00',yolo:'#a81f60'};
V.forEach((v,i)=>{const b=document.createElement('button'),z=verejny(i),jeden=z.length<3;b.setAttribute('aria-label',jeden?'Tajná hora':z);b.style.setProperty('--i',i);b.style.color=FARBY[inf(i).znacka];
  b.innerHTML=`<svg viewBox="-1.8 -1.8 3.6 2.2" aria-hidden="true"><path id="obl${i}" d="M-1.14 0A1.14 1.16 0 0 1 1.14 0" fill="none"/><text text-anchor="middle" style="font-family:'${PISMA[v.id]}',Yrsa,serif">${jeden?'':`<textPath href="#obl${i}" startOffset="50%"></textPath>`}</text></svg>`;
  const t=b.querySelector('text');(jeden?t:t.firstChild).textContent=z;if(jeden){t.setAttribute('y','-1.0');t.style.fontSize='1.25px'}b.onclick=()=>chod(i);
  b.onpointerenter=()=>nad=i;b.onpointerleave=()=>nad=-1;b.onfocus=()=>nad=i;b.onblur=()=>nad=-1;$('mapa').append(b)});
function rozpis(){[...$('mapa').querySelectorAll('textPath')].forEach(p=>{const t=p.parentNode;t.style.fontSize='1px';t.style.fontSize=clamp(2.75/t.getComputedTextLength(),.2,.5)+'px'})}
let nad=-1,casovac;
function zastav(k){k=Math.min(k,V[akt].fotky.length-1);krok=k;ZVUK.tuk(akt,k);if(zhora){zhora=false;popisPohladu()}vypln();gl&&gl.zastav(k)}
const adresa=i=>location.pathname+location.search+(i<0?'#hory':'#'+(i+1));
function prehlad(hned){if(vUvode)return;vUvode=true;krok=-1;zhora=false;popisPohladu();clearTimeout(casovac);document.body.classList.add('uvod');ZVUK.na('uvod',akt,-1);if(gl)gl.prehlad(hned||pokoj)}
function domov(){if(vUvode)return;if(history.state&&history.state.hora)history.back();else{try{history.replaceState(null,'',adresa(-1))}catch{}prehlad()}}
KNIHA.naHoru=h=>chod(V.findIndex(v=>v.id===h));
addEventListener('popstate',()=>{if(KNIHA.otvorena)return MENU.zatvorKnihu();if($('lupa').open)$('lupa').close();if($('hrac').open)$('hrac').close();const i=parseInt(location.hash.slice(1))-1;if(i>=0&&i<N)chod(i,false,-1,true);else{prehlad();MENU.podla()}});
function chod(i,hned,k=-1,zHist){if(i<0||i>=N||(i===akt&&!vUvode&&!hned)){if(i===akt&&krok>=0)zastav(-1);return}const z=akt,prvy=vUvode;if(MENU.je){MENU.skry();if(!zHist)try{history.pushState({hory:1},'',adresa(-1))}catch{}}if(!zHist)try{history[prvy&&!hned?'pushState':'replaceState'](prvy&&!hned?{hora:1}:history.state,'',adresa(i))}catch{}akt=i;krok=k;vUvode=false;zhora=false;popisPohladu();document.body.classList.remove('uvod');ZVUK.na(V[i].id,i,1);
  $('panel').classList.add('mimo');clearTimeout(casovac);casovac=setTimeout(()=>{vypln();$('panel').classList.remove('mimo')},hned||pokoj?0:prvy?1700:2300);
  if(gl)gl.let(z,i,hned||pokoj,prvy)}
const vpred=()=>vUvode?chod(0):krok<V[akt].fotky.length-1?zastav(krok+1):chod(akt+1),vzad=()=>krok>=0?zastav(krok-1):akt?chod(akt-1):domov();
$('start').onclick=()=>chod(0);$('spat').onclick=vzad;$('dalej').onclick=vpred;$('hore').onclick=()=>zastav(0);
$('domov').onclick=domov;
$('pohlad').onclick=()=>{zhora=!zhora;if(zhora&&krok>=0){krok=-1;vypln()}popisPohladu();gl&&gl.pohlad(zhora)};
$('foto').onclick=()=>{const f=V[akt].fotky[krok];ukazFoto($('velka'),f,1);$('velka').alt=f.d?'Pôvodná fotka kávy':'Celá fotka';$('lupa').showModal()};$('zavri').onclick=()=>$('lupa').close();$('lupa').onclick=e=>{if(e.target===$('lupa'))$('lupa').close()};
addEventListener('keydown',e=>{if($('lupa').open||$('hrac').open||$('sprievodca').open||KNIHA.otvorena||MENU.je||MENU.spatky||e.target===$('pismo'))return;if(e.key==='Escape')return vUvode?MENU.spat():domov();if(e.key==='ArrowRight'||e.key==='ArrowUp')vpred();if((e.key==='ArrowLeft'||e.key==='ArrowDown')&&!vUvode)vzad()});

/* ---------- list na poslednej hore: ostáva v prehliadači, kým ho sama nepošle ---------- */
(()=>{const L=T.list,p=$('pismo'),s=$('stav'),b=$('posli'),K='kavove-pohorie-list';
  document.querySelector('#list label').textContent=L.vyzva;b.textContent=L.poslat;s.textContent=L.sukromie;
  try{p.value=localStorage.getItem(K)||''}catch{}
  const stav=()=>{b.disabled=!p.value.trim()};stav();
  p.oninput=()=>{stav();let ok=true;try{localStorage.setItem(K,p.value)}catch{ok=false}s.textContent=ok?L.sukromie:L.neulozene};
  const kopiruj=async()=>{let ok=false;try{await navigator.clipboard.writeText(p.value);ok=true}catch{p.focus();p.select();try{ok=document.execCommand('copy')}catch{}}s.textContent=ok?L.skopirovane:L.neskopirovane};
  $('list').onsubmit=async e=>{e.preventDefault();if(!p.value.trim())return;
    if(navigator.share){try{await navigator.share({text:p.value});return}catch(x){if(x.name==='AbortError')return}}
    await kopiruj()}})();

/* ---------- 3D ---------- */
const GLSL=`
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float fb3(vec2 p){float s=0.,a=.54;for(int i=0;i<3;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
vec3 von(vec3 c){c=c*1.06/(1.+c*.12);return pow(max(c,0.),vec3(1./2.2));}
uniform vec3 uHor,uZen,uSun,uAmb;uniform float uT,uPre,uDi,uBl;
const vec3 LUC=vec3(-.824,.482,.298);
vec3 oblak(float l){return mix(mix(lin(uZen),lin(uHor),.30)*(uAmb*1.0+uSun*.12)*1.15,mix(lin(uHor),vec3(1.,.97,.94),.74)*(uSun*.50+uAmb*.42),l);}
vec3 hmla(vec3 c,float d){return mix(c,lin(uHor),1.-exp(-pow(max(d-mix(uBl,uDi*.80,uPre),0.)*mix(.085,.60/uDi,uPre),1.5)));}
`;
const hex=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)/255);
let gl=null;try{gl=svet();document.body.classList.add('gl3')}catch(e){console.warn(e);document.body.style.background='#2a1a12'}
function svet(){
  const r=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});r.outputColorSpace='srgb-linear';
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,1,.05,120);
  const v3=()=>({value:new THREE.Vector3}),u={uHor:v3(),uZen:v3(),uSun:v3(),uAmb:v3(),uT:{value:0},uPre:{value:0},uDi:{value:10},uBl:{value:2},uHviezdy:{value:0},uZrno:{value:0},uW:{value:0}};
  const tex=(src,hore=false)=>{const t=new THREE.Texture(),im=new Image;t.colorSpace=THREE.NoColorSpace;t.flipY=hore;t.anisotropy=MOB?4:8;t.minFilter=THREE.LinearMipmapLinearFilter;im.onload=()=>{t.image=im;t.needsUpdate=true;fronta.push(t)};im.src=src;return t};
  const fronta=[],px={value:1},kam=v3(),uP={value:V.map(()=>new THREE.Vector3)}; // x, z, ponorenie
  const hladina=(h,x,y)=>{const a=clamp((x+1)/2*M-.5,0,M-1.001),b=clamp((y+1)/2*M-.5,0,M-1.001),i=a|0,j=b|0,f=a-i,g=b-j;return mix(mix(h[j*M+i],h[j*M+i+1],f),mix(h[j*M+M+i],h[j*M+M+i+1],f),g)/65535};
  const index=k=>{const o=[];for(let j=0;j+k<M;j+=k)for(let i=0;i+k<M;i+=k){const cx=(i+k/2)/M*2-1,cy=(j+k/2)/M*2-1;if(cx*cx+cy*cy>1.04)continue;const a=j*M+i,b=a+k,c=a+k*M,d=c+k;o.push(a,c,b,b,c,d)}return new THREE.BufferAttribute(new Uint16Array(o),1)};
  const far=h=>({value:new THREE.Color().setStyle(h,'srgb-linear')}),svety=V.map(v=>SVETY[v.id]),ozdob=OZDOBY({THREE,u,px,GLSL,AMP});
  const plny=index(1),riedky=index(2),male=MOB?index(3):riedky;
  /* šálka: porcelánový okraj s prúžkom vo farbe značky a uško */
  const PROFIL=[[.972,-.05],[.982,.022],[.992,.046],[1.012,.056],[1.034,.048],[1.046,.022],[1.044,-.06],[1.03,-.18],[.995,-.33],[.93,-.50],[.80,-.68]];
  const salkaG=new THREE.BufferGeometry;(()=>{const S=96,K=PROFIL.length,p=[],n=[],ix=[];
    for(let i=0;i<=S;i++){const a=i/S*Math.PI*2,c=Math.cos(a),q=Math.sin(a);PROFIL.forEach(([R,y],k)=>{const A=PROFIL[Math.max(k-1,0)],B=PROFIL[Math.min(k+1,K-1)],dr=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dr,dy);p.push(R*c,y,R*q);n.push(-dy/l*c,dr/l,-dy/l*q)})}
    for(let i=0;i<S;i++)for(let k=0;k<K-1;k++){const a=i*K+k,b=a+K;ix.push(a,a+1,b,b,a+1,b+1)}
    const z=p.length/3,S1=24,S2=10,uh=.62,cu=Math.cos(uh),su=Math.sin(uh); // uško vpravo vpredu
    const luk=f=>{const a=(f-.5)*Math.PI;return[1.012+.012*f+.295*Math.pow(Math.max(Math.cos(a),0),.8),-.205+.125*Math.sin(a)+.02*Math.cos(a)]};
    for(let i=0;i<=S1;i++){const f=i/S1,[R0,y0]=luk(f),A=luk(Math.max(f-.02,0)),B=luk(Math.min(f+.02,1)),l=Math.hypot(B[0]-A[0],B[1]-A[1]),nr=(B[1]-A[1])/l,ny=-(B[0]-A[0])/l,h=.030+.010*Math.pow(Math.abs(f*2-1),3);
      for(let j=0;j<=S2;j++){const b=j/S2*Math.PI*2,c=Math.cos(b),q=Math.sin(b),R=Math.max(R0+nr*c*h,1.0),y=y0+ny*c*h,t=q*.050;p.push(R*cu-t*su,y,R*su+t*cu);n.push(c*nr*cu-q*su,c*ny,c*nr*su+q*cu)}}
    for(let i=0;i<S1;i++)for(let j=0;j<S2;j++){const a=z+i*(S2+1)+j,b=a+S2+1;ix.push(a,b,a+1,b,b+1,a+1)}
    salkaG.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));salkaG.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(n),3));salkaG.setIndex(ix)})();
  const salkaM=(sv,uN)=>new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,uniforms:{...u,uN,uZ:far(sv.skala)},
    vertexShader:`varying vec3 w,n,o;void main(){o=position;n=mat3(modelMatrix)*normal;vec4 a=modelMatrix*vec4(position,1.);w=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}`,
    fragmentShader:GLSL+`uniform vec3 uZ;uniform float uN;varying vec3 w,n,o;void main(){vec3 N=normalize(n),E=normalize(cameraPosition-w);float d=length(cameraPosition-w),R=length(o.xz);
      // každá šálka má na páse vlastný vzor
      float vz=(o.y+.168)/.112,a=atan(o.z,o.x)/6.28318+.5,g=0.;vec2 q=vec2(0.);float pas=step(0.,vz)*step(vz,1.)*step(1.008,R)*step(R,1.0465);
      #define ST(e,x) smoothstep(-1.,1.,((x)-(e))/max(fwidth(x)+fwidth(e),.0001))
      #define PR(x) smoothstep(-1.,1.,(abs(fract(x)-.5)*4.-1.)/max(fwidth(x)*4.,.0001))
      #define DLA(n) q=vec2(fract(a*n)-.5,vz-.5)
      ${[`DLA(26.);q.x*=2.2;q.y=q.y*2.2+.1;g=ST(length(vec2(q.x,q.y-.6*sqrt(abs(q.x)))),.62);`,
         `DLA(24.);g=max(ST(length(vec2(q.x*2.4,q.y+.05)),.46),step(abs(q.x),.05)*step(q.y,0.));`,
         `g=PR(vz*2.5+.25);`,
         `DLA(18.);g=PR(length(vec2(q.x*1.6,q.y+.5))*3.4);`,
         `g=PR(vz*1.5+abs(fract(a*26.)-.5)*2.);`,
         `g=PR(a*52.+vz*1.6);`,
         `g=ST(.5,vn(vec2(abs(a-.5)*70.,vz*3.5+3.)));`,
         `g=PR(vz*2.+.28*sin(a*6.28318*22.));`,
         `DLA(30.);g=ST(length(vec2(q.x*1.5,q.y)),.30);`,
         `DLA(22.);g=max(ST(sqrt(abs(q.x)*1.5)+sqrt(abs(q.y)),.66),ST(length(vec2((abs(q.x)-.5)*2.4,q.y-.22)),.12));`][sv.pas]}
      ${sv.pas===4?`vec3 al=mix(vec3(.018,.016,.017),mix(vec3(.86),lin(uZ),max(g,step(vz,.10)+step(.90,vz))),pas);`:`vec3 al=mix(vec3(.90,.85,.78),lin(uZ),pas*max(g,step(vz,.10)+step(.90,vz)));`}float nl=dot(N,LUC);
      vec3 c=al*(uSun*max(nl,0.)*.72+uSun*.13*smoothstep(-.6,.6,nl)+uAmb*(.50+.35*N.y));
      vec3 h=normalize(LUC+E);c+=uSun*pow(max(dot(N,h),0.),90.)*.8;c+=lin(uHor)*pow(1.-max(dot(N,E),0.),4.)*.35;
      c*=1.+uN*.22;float v=w.y+(vn(w.xz*5.+uT*.12)-.5)*.14,al2=1.-smoothstep(-.17,-.36,v);if(al2<.01)discard;c=mix(c,oblak(.55),smoothstep(-.12,-.32,v)*.6);
      gl_FragColor=vec4(von(hmla(c,d)),al2);}`});
  const vrchy=V.map((v,n)=>{
    const b=atob(v.h),u8=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u8[i]=b.charCodeAt(i);const h=new Uint16Array(u8.buffer);
    const P=new Float32Array(M*M*3),G=new Float32Array(M*M*2),s=2/M;
    for(let j=0;j<M;j++)for(let i=0;i<M;i++){const k=j*M+i,l=Math.max(i-1,0),q=Math.min(i+1,M-1),t=Math.max(j-1,0),w=Math.min(j+1,M-1);
      P[k*3]=(i+.5)*s-1;P[k*3+1]=h[k]/65535;P[k*3+2]=(j+.5)*s-1;
      G[k*2]=(h[j*M+q]-h[j*M+l])/65535/((q-l)*s);G[k*2+1]=(h[w*M+i]-h[t*M+i])/65535/((w-t)*s)}
    const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('g',new THREE.BufferAttribute(G,2));g.setIndex(riedky);
    g.computeBoundingSphere();
    const uN={value:0},m=new THREE.ShaderMaterial({uniforms:{...u,uN,uR:{value:0},uVo:far(svety[n].voda),uPe:far(svety[n].pena),uSk:far(svety[n].skala),uA:{value:tex(v.tex)},uB:{value:tex(v.aux)}},
      vertexShader:`attribute vec2 g;uniform float uR;varying vec2 q;varying vec3 w,nn;varying float hh;void main(){q=position.xz;hh=position.y;vec3 p=vec3(position.x,position.y*uR*${AMP},position.z);nn=vec3(-g.x*uR*${AMP},1.,-g.y*uR*${AMP});vec4 a=modelMatrix*vec4(p,1.);w=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}`,
      fragmentShader:GLSL+`uniform vec3 uVo,uPe,uSk;uniform float uR,uN;uniform sampler2D uA,uB;varying vec2 q;varying vec3 w,nn;varying float hh;void main(){
        float r=length(q);if(r>.99)discard;vec2 uv=q*.5+.5;vec3 al=lin(texture2D(uA,uv).rgb),x=texture2D(uB,uv).rgb;
        al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,.86);
        vec3 n=normalize(nn),E=normalize(cameraPosition-w);float d=length(cameraPosition-w);
        float det=fb3(q*26.),det2=fb3(q*70.+3.);n=normalize(n+vec3(det-.5,0.,det2-.5)*.55*x.b*uR);float vlh=(1.-x.b)*uR*smoothstep(.16,.04,hh);
        n=normalize(n+vec3(vn(q*17.+vec2(uT*.5,uT*.3))-.5,0.,vn(q*17.+vec2(9.-uT*.4,uT*.45))-.5)*.22*vlh);
        float nl=max(dot(n,LUC),0.);
        float strm=1.-n.y;float skala=smoothstep(.40,.62,strm+(det-.5)*.36-hh*.08)*uR;
        // naplocho je to skutočná káva z fotky, zdvihnutá hora dostane farby svojho sveta
        float jas=clamp(dot(al,vec3(.3,.6,.1))/.17,.45,1.6);vec3 sk=lin(uSk)*mix(.30,1.15,det2),vo=lin(uVo)*(.62+.42*jas),pe=lin(uPe)*(.80+.16*min(jas,1.3));
        ${svety[n].pas===2?`{float b=fract(hh*2.6+(det-.5)*.10)*4.;vec3 k=b<1.?lin(vec3(.97,.95,.90)):b<2.?lin(vec3(.14,.39,.74)):b<3.?lin(vec3(.97,.76,.15)):lin(vec3(.85,.19,.16));sk=k*(.65+.5*det2);pe=mix(pe,k,.55*smoothstep(.10,.3,hh));}`:''}
        vo=mix(vo,sk*1.15,smoothstep(.07,.26,hh)*${svety[n].pas===1?'.45':'.8'});
        vec3 pena=mix(mix(mix(al,vec3(.93,.88,.82),.66),pe,uR),sk,skala*.85);
        vec3 kava=mix(al,vo*mix(1.,.72+.50*det,.8),uR*.93);
        ${svety[n].pas===4?`{vec2 p=mat2(.82,.57,-.57,.82)*q;float o=vn(q*3.+7.),z=fract(p.x*9.+(vn(p*vec2(2.,5.))-.5)*.9),sir=.13+.13*vn(p*vec2(9.,2.));
          float t=smoothstep(sir,sir-.05,abs(z-.5))*smoothstep(.50,.60,o)*smoothstep(.02,.10,hh)*smoothstep(.15,.45,vn(p*vec2(40.,6.))+.25)*uR;pena=mix(pena,lin(vec3(.07,.06,.06)),t);
          float o2=vn(q*3.3+31.);vec2 k=mat2(.60,-.80,.80,.60)*q;float y=fract(k.x*7.+(vn(k*vec2(2.,5.))-.5)*.9);t=smoothstep(.20,.15,abs(y-.5))*smoothstep(.58,.66,o2)*(1.-smoothstep(.50,.60,o))*smoothstep(.02,.10,hh)*uR;pena=mix(pena,lin(vec3(.86,.09,.09)),t);}`:''}
        vec3 a=mix(kava,pena,x.b);
        float sh=mix(1.,x.r,uR),ao=mix(1.,x.g*1.12,uR);
        vec3 lit=a*(uSun*nl*sh*1.36+uAmb*ao*(.55+.45*n.y)+uSun*.10*x.b);
        lit+=pena*x.b*uSun*vec3(1.,.55,.36)*.16*pow(1.-max(dot(n,E),0.),2.5)*ao*uR;                       // teplý obrys hrebeňov
        float lesk=(1.-x.b)*(1.-skala*.6);vec3 H=normalize(LUC+E);                                         // mokrý lesk kávy
        lit+=lesk*(uSun*pow(max(dot(n,H),0.),60.)*.55*sh+lin(uHor)*pow(1.-max(dot(n,E),0.),4.)*.45*ao);
        float isk=step(.985,h2(floor(q*210.)))*x.b*(1.-skala);lit+=uSun*isk*nl*sh*.5*pow(.5+.5*sin(uT*1.6+h2(floor(q*210.)+9.)*60.),6.)*smoothstep(5.,1.5,d);
        vec3 ploche=al*mix(vec3(dot(uSun*.62+uAmb*.75,vec3(.333))),uSun*.62+uAmb*.75,.45)*mix(1.12,1.04,uPre);
        vec3 c=mix(ploche,lit,smoothstep(0.,.35,uR));
        c*=mix(1.,.42,smoothstep(.90,.99,r));c*=1.+uN*.20;
        gl_FragColor=vec4(von(hmla(c,d)),1.);}`});
    const zn=ZNACKY[inf(n).znacka],sv=svety[n],sk=new THREE.Group;sc.add(sk);const me=new THREE.Mesh(g,m);sk.add(me);const sa=new THREE.Mesh(salkaG,salkaM(sv,uN));sa.renderOrder=2;sa.rotation.y=.62-UCHO[n];sk.add(sa);
    const vl=new THREE.Group,ty=new THREE.Mesh(new THREE.CylinderGeometry(.0035,.0035,.15,6),new THREE.MeshBasicMaterial({color:0x2a1a12}));ty.position.y=.065;vl.add(ty);
    ['#ffffff',zn,'#ffffff'].forEach((c,k)=>{const f=new THREE.Mesh(new THREE.PlaneGeometry(.075,.016),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));f.material.color.setStyle(c,'srgb-linear');f.position.set(.039,.130-k*.016,0);vl.add(f)});
    vl.position.set(v.top[0],0,v.top[1]);sk.add(vl);
    // chodník: vyrezaný v teréne, vyznačený bodkami
    const C=v.cesta.map(([x,y])=>[x,hladina(h,x,y),y]),cg=new THREE.BufferGeometry;cg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(C.filter((_,k)=>k%2<1).flat()),3));
    const cm=new THREE.ShaderMaterial({uniforms:{uPx:px,uR:m.uniforms.uR,uZ:{value:new THREE.Color().setStyle(zn,'srgb-linear')}},transparent:true,depthWrite:false,
      vertexShader:`uniform float uPx,uR;varying float f;void main(){vec4 q=modelViewMatrix*vec4(position.x,position.y*uR*${AMP}+.012,position.z,1.);gl_PointSize=clamp(uPx*.021/-q.z,3.,18.);f=smoothstep(.45,.9,uR)*smoothstep(9.,6.,-q.z);gl_Position=projectionMatrix*q;}`,
      fragmentShader:`uniform vec3 uZ;varying float f;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(mix(uZ,vec3(.12,.07,.05),smoothstep(.33,.40,d)),f);}`});
    const cp=new THREE.Points(cg,cm);cp.frustumCulled=false;cp.renderOrder=4;sk.add(cp);
    // medailóny s kávami, od najstaršej dole po najnovšiu na vrchole
    const med=v.fotky.map((f,k)=>{const q=v.fotky.length,[x,y,z]=C[Math.round((q>1?.03+.97*k/(q-1):1)*(C.length-1))],gr=new THREE.Group,ter=new THREE.Group;
      const st=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.12,6),new THREE.MeshBasicMaterial({color:0x2a1a12}));st.position.y=.06;gr.add(st);
      const ob=new THREE.Mesh(new THREE.CircleGeometry(.078,48),new THREE.MeshBasicMaterial);ob.material.color.setStyle('#f6ecd2','srgb-linear');ter.add(ob);
      const kr=new THREE.Mesh(new THREE.CircleGeometry(.070,48),new THREE.MeshBasicMaterial({map:tex(f.m,true)}));kr.position.z=.002;ter.add(kr);ter.position.y=.185;gr.add(ter);gr.visible=false;sk.add(gr);
      return{gr,ter,st,x,y,z,s:0,v:f.v||0}});
    const O={sk,me,m,g,vl,cp,med,C,uN,top:v.top,vh:hladina(h,...v.top),r:0,ciel:1,p:0};O.oz=ozdob(O,v.id,(x,y)=>hladina(h,x,y)*AMP);return O});
  /* more oblakov, obloha */
  const rov=(y,fs,o)=>{const g=new THREE.PlaneGeometry(200,200);g.rotateX(-Math.PI/2);const me=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{...u,uP},vertexShader:`varying vec3 w;void main(){vec4 a=modelMatrix*vec4(position,1.);w=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}`,
    fragmentShader:GLSL+`varying vec3 w;uniform vec3 uP[${N}];void main(){float d=length(cameraPosition-w),m=9.,ti=9.;for(int i=0;i<${N};i++){float s=uP[i].z*4.;m=min(m,distance(w.xz,uP[i].xy)+s);ti=min(ti,distance(w.xz,uP[i].xy+vec2(.62,-.22))+s);}${fs}}`,...o}));me.position.y=y;me.frustumCulled=false;me.renderOrder=1.2;sc.add(me);return me};
  // vankúše oblakov: sieť zdvihnutá šumom, okolo šálok nižšia; ďalej len rovina v hmle
  const VLNA=`uniform vec3 uP[${N}];vec2 ok(vec2 p){float m=9.,t=9.;for(int i=0;i<${N};i++){float s=uP[i].z*4.;m=min(m,distance(p,uP[i].xy)+s);t=min(t,distance(p,uP[i].xy+vec2(.62,-.22))+s);}return vec2(m,t);}
    float puf(vec2 p){p+=vec2(uT*.022,uT*.009);p+=(vec2(vn(p*.6+3.),vn(p*.6+11.))-.5)*.9;float s=0.,a=.56,k=.62;for(int i=0;i<4;i++){float n=abs(vn(p*k)*2.-1.);s+=a*sqrt(n+.02);a*=.46;k*=2.1;p+=17.3;}return s;}
    uniform vec3 uKol[${N}];vec4 kol(vec2 p){vec3 k=vec3(0.);float a=0.;for(int i=0;i<${N};i++){float t=smoothstep(2.5,.85,distance(p,uP[i].xy)+uP[i].z*4.);k+=uKol[i]*t;a+=t;}return vec4(k/max(a,.001),min(a,1.));}
    float vys(vec2 p){float m=ok(p).x;return -.52+puf(p)*(.30*smoothstep(.9,1.5,m)+.75*smoothstep(1.7,4.2,m));}`;
  const morG=new THREE.PlaneGeometry(1,1,...(MOB?[120,150]:[230,280]));morG.rotateX(-Math.PI/2);
  const vankuse=new THREE.Mesh(morG,new THREE.ShaderMaterial({uniforms:{...u,uP,uKol:{value:svety.map(w=>new THREE.Vector3(...hex(w.voda).map(x=>Math.pow(x*.62+.38,2.2))))}},vertexShader:GLSL+VLNA+`varying vec3 w,n;varying float ti,kr;varying vec4 ko;void main(){vec2 o=.5-abs(position.xz);kr=smoothstep(0.,.13,min(o.x,o.y));vec4 a=modelMatrix*vec4(position,1.);vec2 p=a.xz;float h=vys(p),e=.09;n=vec3(h-vys(p+vec2(e,0.)),e,h-vys(p+vec2(0.,e)));a.y=mix(-.66,h,kr);ti=ok(p).y;ko=kol(p);w=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}`,
    fragmentShader:GLSL+`uniform float uZrno;varying vec3 w,n;varying float ti,kr;varying vec4 ko;void main(){float d=length(cameraPosition-w);vec3 N=normalize(n+vec3(vn(w.xz*9.)-.5,0.,vn(w.xz*9.+9.)-.5)*.03);
      float lit=clamp(.40+.75*dot(N,LUC)-.12+(w.y+.30)*.55,0.,1.);lit*=1.-.42*smoothstep(1.75,.75,ti);lit=mix(.6,lit,kr);
      vec3 c=mix(oblak(lit),ko.rgb*(uSun*(.12+.50*lit)+uAmb*(.35+.25*lit)),ko.a*.66);c*=1.+uZrno*(h2(floor(gl_FragCoord.xy*.7)+floor(uT*5.)*7.)-.5)*.22;gl_FragColor=vec4(von(hmla(c,d)),1.);}`}));vankuse.frustumCulled=false;vankuse.renderOrder=1;sc.add(vankuse);
  const more=[rov(-.66,`gl_FragColor=vec4(von(hmla(oblak(.6),d)),1.);`,{})];
  const obl=new THREE.Mesh(new THREE.SphereGeometry(90,32,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:u,vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:GLSL+`uniform float uHviezdy,uZrno;varying vec3 v;void main(){vec3 d=normalize(v);float e=asin(clamp(d.y,-1.,1.)),a=atan(d.x,-d.z);
      vec3 c=mix(lin(uHor),lin(uZen),smoothstep(0.,mix(.62,.42,uPre),e));
      c+=uSun*vec3(.30,.17,.09)*exp(-pow(length(vec2(a+.75,(e-.03)*1.6))*2.1,2.))*.8;
      vec2 s=vec2(a*46.,e*52.),i=floor(s);float hv=h2(i);vec2 f=fract(s)-.5-(vec2(h2(i+3.),h2(i+7.))-.5)*.6;c+=uHviezdy*step(.90,hv)*smoothstep(.10,.0,length(f))*smoothstep(.12,.4,e)*(.5+.5*sin(uT*1.3+hv*90.));
      for(int k=0;k<3;k++){float q=float(k);float x=a*(5.+q*2.5)+q*17.+40.;float o=0.,am=.5;vec2 p=vec2(x,q*9.);for(int j=0;j<5;j++){o+=am*(1.-abs(vn(p)*2.-1.));p*=2.07;am*=.5;}
        float top=(.120-q*.034)*o*o*1.25+.006;float m=smoothstep(top+.0025,top-.0025,e);
        vec3 hora=mix(lin(uHor)*(.80-q*.16),lin(uZen)*.55+vec3(.035,.018,.012),.28+q*.20);
        c=mix(c,mix(lin(uHor),hora,smoothstep(-.01,.07,e)),m);}
      c*=1.+uZrno*((h2(floor(gl_FragCoord.xy*.7)+floor(uT*5.)*7.)-.5)*.34+(vn(vec2(a,e)*26.)-.5)*.35); // zrnité pozadie YOLO vrchu
      gl_FragColor=vec4(von(c),1.);}`}));obl.renderOrder=1.4;obl.frustumCulled=false;sc.add(obl);
  /* chodník z bodiek medzi šálkami a sneženie */
  const pts=(arr,vs,fs)=>{const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(arr),3));const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{...u,uPx:px,uC:kam},vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false}));m.frustumCulled=false;m.renderOrder=3;sc.add(m);return m};
  const spoje=pts([0,0,0],`uniform float uPx,uPre,uW;varying float f;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=max(uPx*.024/-v.z,uPx*.0030);f=mix(smoothstep(9.,4.,-v.z),.95,uPre)*smoothstep(.12,0.,uW);gl_Position=projectionMatrix*v;}`,`varying float f;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.78,.15,.17,f*smoothstep(.5,.36,d));}`);
  function rozmiestni(){const b=[],hl_=-Math.min(...pos.map(q=>q[1]));vankuse.scale.set(stlpce===2?30:42,1,hl_+34);vankuse.position.set(0,0,-hl_/2-5);vrchy.forEach((v,i)=>{v.sk.position.set(pos[i][0],0,pos[i][1]);uP.value[i].set(pos[i][0],pos[i][1],v.p)});
    for(let i=0;i<N-1;i++){const[ax,az]=pos[i],q=V[i+1].cesta[0],[X,Z]=pos[i+1],c=X+q[0]*.6,d=Z+q[1]*.6,l=Math.hypot(c-ax,d-az);
      for(let s=1.12;s<l;s+=.105){const x=mix(ax,c,s/l),z=mix(az,d,s/l)+Math.sin((s-1.12)/(l-1.12)*Math.PI*2)*.12,k=Math.min(Math.hypot(x-ax,z-az),Math.hypot(x-X,z-Z));if(k<1.1)continue;b.push(x,mix(.09,-.05,hl(clamp((k-1.1)/.3))),z)}}
    spoje.geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(b),3))}
  rozmiestni();
  if(!pokoj)pts(Array.from({length:260*3},()=>Math.random()*6),`uniform float uPx,uT;uniform vec3 uC;varying float f;void main(){vec3 p=position+vec3(sin(uT*.3+position.y*3.)*.2,-uT*.10,uT*.03);p=mod(p-uC,6.)-3.+uC;vec4 v=viewMatrix*vec4(p,1.);gl_PointSize=clamp(uPx*.010/-v.z,1.,6.);f=.55*smoothstep(3.,1.8,-v.z)*smoothstep(.25,.6,-v.z);gl_Position=projectionMatrix*v;}`,`varying float f;void main(){gl_FragColor=vec4(1.,.98,.95,f*smoothstep(.5,.15,length(gl_PointCoord-.5)));}`).renderOrder=6;
  /* denná doba: od svitania po zlatú hodinu na poslednom vrchole */
  const DOBA=[[0,[.86,.66,.60],[.10,.17,.34],[1.42,.98,.72],[.32,.42,.66],1],[.3,[.80,.83,.86],[.22,.44,.72],[1.42,1.14,.90],[.42,.48,.60],0],[.62,[.72,.85,.94],[.14,.38,.70],[1.45,1.32,1.15],[.46,.53,.64],0],[.86,[.98,.77,.55],[.29,.38,.62],[1.55,1.08,.72],[.42,.42,.55],0],[1,[1,.62,.38],[.17,.16,.36],[1.65,.92,.52],[.40,.36,.50],.8]];
  const PREDOBA=[0,[.99,.74,.60],[.15,.21,.45],[1.66,1.10,.76],[.40,.46,.70],.5];
  const doba=(t,pre)=>{let k=0;while(k<DOBA.length-2&&t>DOBA[k+1][0])k++;const a=DOBA[k],b=DOBA[k+1],f=clamp((t-a[0])/(b[0]-a[0]));[['uHor',1],['uZen',2],['uSun',3],['uAmb',4]].forEach(([n,i])=>u[n].value.set(...a[i].map((x,j)=>mix(mix(x,b[i][j],f),PREDOBA[i][j],pre))));u.uHviezdy.value=mix(mix(a[5],b[5],f),PREDOBA[5],pre);
    const q=Math.min(Math.floor(S.i),N-2),g=S.i-q;['uHor','uZen'].forEach((n,k)=>{const A=hex(svety[q].nebo[k]),B=hex(svety[q+1].nebo[k]);['x','y','z'].forEach((o,j)=>u[n].value[o]=mix(u[n].value[o],mix(A[j],B[j],g),.68*(1-pre)))});
    if(u.uZrno.value)[['uSun',[1.05,.96,1.14]],['uAmb',[.36,.38,.66]],['uHor',hex(SVETY.yolo.nebo[0])],['uZen',hex(SVETY.yolo.nebo[1])]].forEach(([n,c])=>['x','y','z'].forEach((o,j)=>u[n].value[o]=mix(u[n].value[o],c[j],.85*u.uZrno.value)))}; // na YOLO vrchu je modrý večer
  /* kamera; v = 1 je prehľad všetkých hôr, v = 0 pohľad na jednu horu */
  const UDOL={el:.37,di:3.12,ty:.27,v:0,w:0},udol=i=>i===N-1?{...UDOL,di:3.75,ty:.52}:UDOL,HORE={el:1.50,di:3.05,ty:0,v:0,w:0},CISLA=['el','ty','x','z','v','i','w'];
  const PRE={el:.5,di:14,ty:0,x:0,z:0,v:1,i:0,w:0,sx:0,sy:0},skus=new THREE.PerspectiveCamera(50,1,.05,120),bod=new THREE.Vector3;
  // w = 1: skutočné kávy zhora, natesno vedľa seba, presne ako na obrázku v menu (MENU.zhora); w = 0: hory na svojich miestach
  let Z=MENU.zhora(),dole=false,rast=2.3,dvih=false;const PRED=()=>({...PRE,el:1.5,di:Z.D,w:1}),XZ=V.map(()=>[0,0]);
  // kde práve stoja šálky; po ceste medzi oboma rozmiestneniami sa navzájom obchádzajú
  function rozostav(){const w=S.w;XZ.forEach((q,i)=>{q[0]=mix(pos[i][0],PRE.x+Z.p[i][0],w);q[1]=mix(pos[i][1],PRE.z+Z.p[i][1],w)});if(w<.001||w>.999)return;
    for(let n=0;n<10;n++)for(let a=1;a<N;a++)for(let b=0;b<a;b++){const x=XZ[a][0]-XZ[b][0],z=XZ[a][1]-XZ[b][1],d=Math.hypot(x,z)||.01,m=Math.min(2.3,Math.hypot(pos[a][0]-pos[b][0],pos[a][1]-pos[b][1]),Math.hypot(Z.p[a][0]-Z.p[b][0],Z.p[a][1]-Z.p[b][1]));if(d<m){const k=(m-d)/d/2;XZ[a][0]+=x*k;XZ[a][1]+=z*k;XZ[b][0]-=x*k;XZ[b][1]-=z*k}}}
  let S={...PRE},let_=null,az=0,azC=0,elP=0,elC=0,W,H,kval=1,ukaz=0;
  const jednotka=(k,x,z,s=1,y=0)=>{const d=bod.set(x,y,z).applyMatrix4(k.matrixWorldInverse).z;bod.applyMatrix4(k.projectionMatrix);return s*H/2/Math.tan(k.fov*Math.PI/360)/-d}; // koľko px má jednotka scény; bod = poloha na obrazovke
  // vzdialenosť a posun, pri ktorých sa všetky hory zmestia medzi nadpis a tlačidlo
  function zmesti(){const nz=$('nad').getBoundingClientRect(),uv=$('uv').getBoundingClientRect(),uzky=stlpce===2,L=uzky?10:Math.max(18,W*.03),T_=nz.bottom+(uzky?6:0),B=uv.top-8;
    const o=ROZ[stlpce];PRE.el=o.el;PRE.fov=skus.fov=o.fov;PRE.x=0;PRE.z=Math.min(...pos.map(q=>q[1]))/2;PRE.sx=PRE.sy=0;skus.aspect=W/H;skus.updateProjectionMatrix();
    const se=Math.sin(o.el),ce=Math.cos(o.el),meraj=di=>{skus.position.set(PRE.x,se*di,PRE.z+ce*di);skus.lookAt(PRE.x,0,PRE.z);skus.updateMatrixWorld();let a=1e9,b=-1e9,c=1e9,d=-1e9; // hora s názvom: polkruh nad stredom, šálka pod ním
      pos.forEach(([x,z,s,h],i)=>{const m=jednotka(skus,x,z,s,h),X=(bod.x+1)/2*W,Y=(1-bod.y)/2*H,sir=(i===N-1?1.36:1.42)*m;a=Math.min(a,X-sir);b=Math.max(b,X+sir);c=Math.min(c,Y-(i===N-1?1.95:1.50)*m);d=Math.max(d,Y+(se*1.05+.32*ce)*m)});return[a,b,c,d]};
    let lo=8,hi=90;for(let k=0;k<22;k++){const m=(lo+hi)/2,[a,b,c,d]=meraj(m);if(b-a<=W-2*L&&d-c<=Math.max(B-T_,120))hi=m;else lo=m}
    PRE.di=hi;const[a,b,c,d]=meraj(hi);PRE.sx=(a+b)/2-W/2;PRE.sy=(c+d)/2-(T_+B)/2}
  function velkost(){W=innerWidth;H=innerHeight;Z=MENU.zhora();if(rozloz()){rozmiestni();if(!vUvode){let_=null;Object.assign(S,{x:pos[akt][0],z:pos[akt][1],...udol(akt)});if(krok>=0)zastav(krok)}}
    const dpr=Math.min(devicePixelRatio||1,MOB?1.75:2)*kval;r.setPixelRatio(dpr);r.setSize(W,H,false);cam.aspect=W/H;px.value=H*dpr*1.3;zmesti();if(vUvode&&!let_)Object.assign(S,dole?PRED():PRE);else if(let_&&let_.b.v)let_.b=dole?PRED():{...PRE,i:let_.b.i}}
  addEventListener('resize',velkost);velkost();document.fonts&&document.fonts.ready.then(()=>{rozpis();velkost()});
  let posun=0; // miesto, ktoré zaberá panel
  function kamera(){
    const mob=W<=820&&H>W*.9,posl=mob&&!vUvode&&akt===N-1,vrch=posl?62:0,vol=mob?H-($('panel').offsetHeight+80)-vrch:H,v=S.v;posun=mix(posun,vUvode?0:1,.06);
    const sx=mob?0:-(W>700?195:0)*posun*(W>1100||H<=620?1:.8),sy=mob?((H-vol)/2*.92-vrch*.96)*posun:0;
    cam.setViewOffset(W,H,mix(sx,PRE.sx,v)*(1-S.w),mix(sy,PRE.sy,v)*(1-S.w),W,H);
    const sirka=mob?W:W-390*posun,vyska=mob?mix(H,vol+(posl?-14:60),posun):H; // vrchol sa musí zmestiť do voľného miesta
    const zv=mix(Math.max(1,H/vyska*.82,H*1.06/sirka),1,v),el=clamp(S.el+elP*(S.el<1?1:0),.14,1.52),di=S.di*zv,A=az+.10*Math.sin(u.uT.value*(v>.5?.16:.11))*(pokoj?0:mix(1,.2,v)*(1-hl(clamp((S.el-.8)/.4))));cam.fov=mix(mix(42,PRE.fov,v),Math.atan(H/2/Z.q/Z.D)*360/Math.PI,S.w);u.uDi.value=mix(PRE.di,Z.D,S.w);u.uW.value=S.w;u.uBl.value=2+Math.max(0,di-3.3);
    cam.position.set(S.x+Math.sin(A)*Math.cos(el)*di,S.ty+Math.sin(el)*di,S.z+Math.cos(A)*Math.cos(el)*di);cam.lookAt(S.x,S.ty,S.z);cam.updateMatrixWorld();kam.value.copy(cam.position)}
  // hora, ktorá by stála medzi kamerou a cieľom, sa ponorí do oblakov
  function zacla(i){if(vUvode||i===akt||S.el>1||(let_&&let_.typ==='cesta'&&let_.t<.55))return false;const dx=cam.position.x-S.x,dz=cam.position.z-S.z,l=Math.hypot(dx,dz)||1,px_=pos[i][0]-S.x,pz=pos[i][1]-S.z;if(stlpce===2&&S.v<.5&&pz<-1&&pz>-5&&Math.abs(px_)<1.6)return true; // na výšku by stála hneď za vrcholom
    const t=clamp((px_*dx+pz*dz)/l,0,l+1);return t>.9&&Math.hypot(px_-dx/l*t,pz-dz/l*t)<1.45}
  /* menovky nad mapou */
  let menN=-1;const men=[...$('mapa').children];
  function menovky(){const uk=vUvode&&!dole&&S.v>.93&&S.w<.03&&(!let_||let_.t>.8);if(uk!==ukaz){ukaz=uk;$('mapa').classList.toggle('vidno',uk)}if(S.v<.6)return;
    if(document.body.classList.contains('gl3')&&++menN%12)return;men.forEach((b,i)=>{const m=jednotka(cam,...pos[i]);if(Math.abs(m-(b.m||0))>.4){b.m=m;b.firstChild.style.width=(3.6*m).toFixed(1)+'px'}b.style.transform=`translate(${((bod.x+1)/2*W-1.8*b.m).toFixed(1)}px,${((1-bod.y)/2*H-1.8*b.m).toFixed(1)}px)`;b.classList.toggle('nad',i===nad)})}
  /* ak telefón nestíha, zníži sa rozlíšenie; ak to nepomôže, vráti sa späť */
  let sn=0,su=0,stare=0,hotovo=false;
  function tempo(dt){if(hotovo||document.hidden||dt>.2){sn=su=0;return}su+=dt;if(++sn<45)return;const pr=su/sn;sn=su=0;
    if(stare&&pr>stare*.93){kval=Math.min(1,kval/.8);hotovo=true;velkost();return}
    if(pr>.0186&&kval>.62){stare=pr;kval*=.8;velkost()}else stare=0}
  let min=0,start=0,fn=0;const YOLO=V.findIndex(v=>v.id==='yolo');
  let zahrej=4; // pod menu scéna stojí: nakreslí pár snímok, aby bola pripravená, a potom len po jednej posiela fotky do grafiky
  function snimka(ms){requestAnimationFrame(snimka);if(window.STOJ){sn=su=0;return}if(MENU.je&&--zahrej<0){sn=su=0;if(fronta.length&&!(++fn%8))r.initTexture(fronta.shift());return}const t=ms/1000,dtS=t-min,dt=Math.min(dtS,.05);min=t;start+=dt;u.uT.value=pokoj?2:2+start;if(start>2)tempo(dtS);
    if(let_){let_.t+=dt/let_.d;const p=clamp(let_.t),a=let_.a,b=let_.b;
      if(let_.typ==='cesta'){const q=ease(clamp(p/.62));S.x=mix(a.x,b.x,q);S.z=mix(a.z,b.z,q);S.i=mix(a.i,b.i,q);S.v=mix(a.v,0,hl(clamp(p/.42)));
        const hore=hl(clamp(p/.42)),dole=hl(clamp((p-.62)/.38));for(const k of['el','di','ty'])S[k]=mix(mix(a[k],HORE[k],hore),b[k],dole);
        if(p>.60)vrchy[let_.n].ciel=1}
      else{const e=let_.typ==='let'?ease(p)*.5+hl(p)*.5:hl(p);for(const k of CISLA)if(k in b)S[k]=mix(a[k],b[k],e);S.di=a.di*Math.pow(b.di/a.di,e)}
      if(p>=1)let_=null}
    const dv=dole||!!let_&&let_.typ==='uvod'&&let_.t<.74;if(dv!==dvih)document.body.classList.toggle('dvih',dvih=dv);
    az=mix(az,azC,1-Math.exp(-dt*7));elP=mix(elP,elC,1-Math.exp(-dt*7));u.uPre.value=S.v;kamera();rozostav();
    vrchy.forEach((v,i)=>{if(start>v.cakaj||!v.cakaj)v.r+=(v.ciel-v.r)*(1-Math.exp(-dt*(pokoj?99:rast*(v.cakaj?clamp((start-v.cakaj)/1.1):1))));v.m.uniforms.uR.value=v.r;
      v.p+=((zacla(i)?1:0)-v.p)*(1-Math.exp(-dt*(pokoj?99:3.2)));v.sk.position.set(XZ[i][0],pos[i][3]*S.v*(1-S.w)-1.7*v.p,XZ[i][1]);v.sk.visible=v.p<.985;uP.value[i].set(v.sk.position.x,v.sk.position.z,v.p);
      v.uN.value+=((vUvode&&nad===i?1:0)-v.uN.value)*(1-Math.exp(-dt*9));
      v.sk.scale.setScalar(mix(1,pos[i][2],S.v*(1-S.w))*(1+.045*v.uN.value));
      v.med.forEach((e,k)=>{const zi=i===akt&&!vUvode&&!zhora&&v.r>.72+.04*k?1:0,ci=zi*(k===krok?1.28:krok<0?1:.72);e.s+=(ci-e.s)*(1-Math.exp(-dt*(pokoj?99:7)));e.gr.visible=e.s>.02;if(!e.gr.visible)return;e.gr.position.set(e.x,e.y*v.r*AMP,e.z);e.gr.scale.setScalar(e.s);if(e.v){const h=e.v/e.s;e.ter.position.y=.185+h;e.st.position.y=(.12+h)/2;e.st.scale.y=(.12+h)/.12}e.ter.quaternion.copy(cam.quaternion)});
      const vz=clamp((v.r-.5)*2.2)*(1-S.v)*(v.med.length&&i===akt?0:1);v.vl.visible=vz>.02;v.vl.position.y=v.vh*v.r*AMP;v.vl.scale.setScalar(Math.max(vz,.001));
      const vid=S.v>.02||i===akt||pos[i][1]<cam.position.z&&Math.hypot(pos[i][0]-S.x,pos[i][1]-S.z)<9;v.oz.vidno(vid);if(v.sk.visible&&vid)v.oz.poh(pokoj?2:t,dt,{el:S.el,r:v.r,nad:vUvode&&nad===i,ukaz:ukaz&&v.r>.6,krok:i===akt&&krok>=0,tab:i===N-1&&i===akt&&!vUvode&&!zhora&&v.r>.8&&S.v<.6});
      v.g.setIndex(i===akt&&S.v<.6||S.v<.5&&Math.abs(i-S.i)<.75?plny:S.v>.5?male:riedky)});
    obl.position.copy(cam.position).setY(0);more.forEach(m=>{m.position.x=S.x;m.position.z=S.z});
    u.uZrno.value=clamp(1-Math.abs(S.i-YOLO))*(1-S.v);doba(Math.min(1,S.i/(N-2)),S.v);menovky();r.render(sc,cam);
    if(fronta.length&&!(++fn%3))r.initTexture(fronta.shift())} // fotky idú do grafiky po jednej, nie všetky naraz pri otvorení hory
  // usad: pod menu ležia kávy tak ako na obrázku; vyrast: zdvihnú sa z nich hory a rozídu sa na svoje miesta; spat: naopak, pred návratom do menu
  const usad=()=>{dole=true;vrchy.forEach(v=>{v.ciel=v.r=v.p=v.cakaj=0});azC=az=elC=elP=0;nad=-1;let_=null;Object.assign(S,PRED());posun=0;ukaz=false;$('mapa').classList.remove('vidno');document.body.classList.toggle('dvih',dvih=true)},
    vyrast=()=>{dole=false;rast=2.7;azC=elC=0;if(pokoj){vrchy.forEach(v=>v.ciel=v.r=1);let_=null;Object.assign(S,PRE);return}vrchy.forEach((v,i)=>{v.ciel=1;v.cakaj=start+.35+i*.13});let_={typ:'uvod',a:{...S},b:{...PRE},t:-.14,d:4}},
    spat=()=>{dole=true;rast=8;azC=elC=0;nad=-1;vrchy.forEach(v=>v.ciel=v.cakaj=0);let_={typ:'spat',a:{...S},b:PRED(),t:0,d:.85}};window.SCENA={usad,vyrast,spat};
  usad();if(!MENU.zacalo)vyrast();
  r.compile(sc,cam);requestAnimationFrame(snimka);
  /* ťahanie otáča, rýchle potiahnutie prstom prejde na ďalší vrchol, ťuknutie vyberie horu alebo kávu */
  const vv=new THREE.Vector3;function trafa(x,y){let b=-1,m=1e9;vrchy[akt].med.forEach((e,k)=>{if(e.s<.3)return;vv.set(pos[akt][0]+e.x,e.y*vrchy[akt].r*AMP+.185*e.s+e.v,pos[akt][1]+e.z).project(cam);const d=Math.hypot((vv.x+1)/2*W-x,(1-vv.y)/2*H-y);if(d<m){m=d;b=k}});if(b<0)return b;const v=vrchy[akt].med[b];v.ter.getWorldPosition(vv);return m<Math.max(26,px.value/r.getPixelRatio()*.078*v.s/cam.position.distanceTo(vv)*.95)?b:-1}
  const smer=new THREE.Vector3;function ktora(x,y){if(dole||S.w>.05)return -1;const o=cam.position,d=smer.set(x/W*2-1,1-y/H*2,.5).unproject(cam).sub(o).normalize();let b=-1,m=1e9;
    // lúč proti kužeľu hory: hľadá sa prvý bod pod obrysom
    for(let i=0;i<N;i++){const t0=(1.0-o.y)/d.y,t1=(-.3-o.y)/d.y;if(!(t1>0))continue;for(let k=0;k<=24;k++){const t=mix(Math.max(t0,0),t1,k/24),X=o.x+d.x*t-pos[i][0],Y=o.y+d.y*t-pos[i][3],Z=o.z+d.z*t-pos[i][1],vr=V[i].top,s=clamp(Y/.95),R=(1.08*(1-s)+.14*s)*pos[i][2];if(Math.hypot(X-vr[0]*s,Z-vr[1]*s)<R){if(t<m){m=t;b=i}break}}}return b}
  let P=null;const c=$('c');
  c.addEventListener('pointerdown',e=>{if(e.isPrimary===false)return;P={x:e.clientX,y:e.clientY,a:azC,e:elC,t:performance.now()};c.setPointerCapture(e.pointerId)});
  c.addEventListener('pointermove',e=>{if(!P){if(vUvode&&e.pointerType==='mouse'){nad=ktora(e.clientX,e.clientY);c.style.cursor=nad>=0?'pointer':''}return}
    if(vUvode){azC=clamp(P.a-(e.clientX-P.x)*.0025,-.55,.55);elC=clamp(P.e+(e.clientY-P.y)*.002,-.16,.35);return}azC=P.a-(e.clientX-P.x)*.006;elC=clamp(P.e+(e.clientY-P.y)*.004,-.22,.75)});
  c.addEventListener('pointerup',e=>{if(!P)return;const dx=e.clientX-P.x;if(Math.hypot(dx,e.clientY-P.y)<8&&performance.now()-P.t<500){P=null;if(vUvode){const i=ktora(e.clientX,e.clientY);if(i>=0)chod(i);return}const k=trafa(e.clientX,e.clientY);if(k>=0)zastav(k);return}
    if(!vUvode&&e.pointerType==='touch'&&performance.now()-P.t<260&&Math.abs(dx)>60){azC=P.a;elC=P.e;dx<0?vpred():vzad()}P=null});c.addEventListener('pointercancel',()=>P=null);c.addEventListener('pointerleave',()=>{if(!P)nad=-1});
  const rovno=()=>{azC=Math.round(azC/6.2832)*6.2832;elC=0;nad=-1;c.style.cursor=''},teraz=()=>{dole=false;rast=2.3;vrchy.forEach(v=>v.cakaj=0)};
  return{let(z,i,hned,prvy){rovno();teraz();vrchy.forEach(v=>v.ciel=1);const b={x:pos[i][0],z:pos[i][1],i,...udol(i)};
      if(hned){Object.assign(S,b);vrchy.forEach(v=>v.r=1);posun=1;let_=null;return}
      if(prvy){S.i=i;let_={typ:'let',a:{...S},b,t:0,d:2.7};return}
      vrchy[i].ciel=0;let_={typ:'cesta',a:{...S},b,n:i,t:0,d:4.4}},
    prehlad(hned){rovno();teraz();vrchy.forEach(v=>v.ciel=1);if(hned){Object.assign(S,PRE);let_=null;return}let_={typ:'let',a:{...S},b:{...PRE,i:S.i},t:0,d:2.4}},
    zastav(k){const n=akt;rovno();teraz();vrchy[n].ciel=1;let b={x:pos[n][0],z:pos[n][1],...udol(n)};
      if(k>=0){const e=vrchy[n].med[k];b={x:pos[n][0]+e.x,z:pos[n][1]+e.z,ty:e.y*AMP+.13+e.v*.95,el:e.v?.26:.40,di:e.v?1.72:1.28,v:0}}
      S.i=n;let_={typ:'krok',a:{...S},b,t:0,d:pokoj?.01:1.25}},
    pohlad(h){const n=akt;rovno();vrchy[n].ciel=h?0:1;S.i=n;let_={typ:'pohlad',a:{...S},b:{x:pos[n][0],z:pos[n][1],...(h?HORE:udol(n))},t:0,d:pokoj?.01:1.8}}}
}
popisPohladu();vypln();
const hh=location.hash.slice(1).split('.').map(Number);if(hh[0]>=1&&hh[0]<=N){chod(hh[0]-1,true);if(hh[1])setTimeout(()=>zastav(hh[1]-1),50)}
})();
