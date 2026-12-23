// Zvuk: vlastná hudba každej hory (hudba/*.m4a pripraví zdroj/nahravky.py), prelínanie, zvuk ťuknutia a prehrávač YouTube na tlačidlo.
window.ZVUK=(()=>{const $=i=>document.getElementById(i),T=TEXTY.hudba,P=TEXTY.piesne,KEY='kavove-pohorie-ticho',SUBOR=location.protocol==='file:';
const DLZKA={uvod:161.3000,vsrdci:57.8389,tulipan:63.1781,vrstvy:58.2,vlny:59.7240,srdce:60.1172,kridla:62.7344,rozeta:62.6118,labut:63.8944,yolo:62.6935,nas:65.2117},OKRAJ=.12,PRECHOD=2.6,HLAS=.62;
const STUPNE=[0,2,4,7,9,12,14,16,19];let C,hlavny,efekty,ciel='uvod',hra=null,ticho=false,vPrehravaci=false,gesto=false,hralo=false,sum;const pamat=new Map;
try{ticho=localStorage.getItem(KEY)==='1'}catch{}
const chce=()=>C&&!ticho&&!vPrehravaci&&!document.hidden,bezi=()=>chce()&&(gesto||hralo);
function popis(){const zap=!ticho,t=zap?T.vypnut:T.zapnut;for(const z of[$('zvuk'),$('kZvuk')]){z.classList.toggle('vyp',!zap);z.setAttribute('aria-label',t);z.setAttribute('aria-pressed',zap);z.title=t}
  const p=P[ciel];$('piesen').hidden=!p;if(p){$('piesen').querySelector('span').textContent=p.nazov;$('piesen').setAttribute('aria-label','Twenty One Pilots: '+p.nazov)}}
// Pamäť telefónu: rozbalené sú najviac tri slučky naraz
function nacitaj(id){if(pamat.has(id)){const p=pamat.get(id);pamat.delete(id);pamat.set(id,p);return p}
  const p=fetch(`hudba/${id}.m4a`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((a,z)=>C.decodeAudioData(b,a,z)));p.catch(()=>pamat.delete(id));pamat.set(id,p);
  for(const k of pamat.keys()){if(pamat.size<=3)break;if(k!==id&&k!==ciel)pamat.delete(k)}return p}
const krivka=(od,po)=>{const k=new Float32Array(33);for(let i=0;i<33;i++){const x=i/32;k[i]=od+(po-od)*(po>od?Math.sin(x*Math.PI/2):1-Math.cos(x*Math.PI/2))}return k};
const uroven=s=>{const x=Math.min(1,Math.max(0,(C.currentTime-s.t)/s.d));return s.od+(s.po-s.od)*(s.po>s.od?Math.sin(x*Math.PI/2):1-Math.cos(x*Math.PI/2))};
function posun(s,po,d){const t=C.currentTime,od=uroven(s);s.g.gain.cancelScheduledValues(0);s.g.gain.setValueAtTime(od,t);s.g.gain.setValueCurveAtTime(krivka(od,po),t+.005,d);Object.assign(s,{t,d,od,po})}
function stis(s){posun(s,0,PRECHOD);const t=C.currentTime;s.f.frequency.cancelScheduledValues(0);s.f.frequency.setValueAtTime(18000,t);s.f.frequency.exponentialRampToValueAtTime(260,t+PRECHOD);s.b.stop(t+PRECHOD+.1)}
function hudba(){if(!C||SUBOR)return subor();if(hra&&hra.id===ciel)return;const id=ciel;if(hra){stis(hra);hra=null}
  nacitaj(id).then(buf=>{if(ciel!==id||hra)return;const b=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain(),t=C.currentTime;b.buffer=buf;b.loop=true;b.loopStart=OKRAJ;b.loopEnd=OKRAJ+DLZKA[id];f.type='lowpass';f.Q.value=.5;
    f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(18000,t+PRECHOD*.85);g.gain.value=0;b.connect(f).connect(g).connect(hlavny);b.start(t,OKRAJ);b.onended=()=>{g.disconnect();f.disconnect()};hra={id,b,f,g,t,d:1,od:0,po:0};posun(hra,1,PRECHOD)}).catch(()=>{})}
// Stránka otvorená priamo zo súboru nevie načítať zvuk do mixu, preto tam hrá obyčajný prehrávač
let el;function subor(){if(!SUBOR||!C)return;if(el&&el.id_===ciel)return;const st=el,n=el=new Audio(`hudba/${ciel}.m4a`);n.id_=ciel;n.loop=true;n.volume=0;if(bezi())n.play().catch(()=>{});let k=0;const i=setInterval(()=>{k=Math.min(1,k+.04);n.volume=Math.sin(k*1.57)*HLAS*(el===n?1:0);if(st){st.volume=Math.cos(k*1.57)*HLAS*(k<1?1:0);if(k===1)st.pause()}if(k===1)clearInterval(i)},PRECHOD*40)}
function stav(){popis();document.body.classList.toggle('cakaTuk',!!C&&!ticho&&!gesto&&!hralo);$('vstup').hidden=!(C&&!ticho&&!gesto&&!hralo&&ciel==='uvod'&&!document.body.classList.contains('menu'));if(!C)return;const h=bezi(),t=C.currentTime;hlavny.gain.cancelScheduledValues(0);clearTimeout(stav.c);
  if(h){if(C.state!=='running')C.resume().catch(()=>{});hlavny.gain.setTargetAtTime(HLAS,t,.18);hudba();if(el)el.play().catch(()=>{})}
  else{hlavny.gain.setTargetAtTime(0,t,.09);if(el)el.pause();stav.c=setTimeout(()=>{if(!bezi())C.suspend().catch(()=>{})},document.hidden?0:450)}}
function spusti(){if(C||ticho)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  C=new A({latencyHint:'playback'});hlavny=C.createGain();hlavny.gain.value=0;hlavny.connect(C.destination);efekty=C.createGain();efekty.gain.value=.5;efekty.connect(C.destination);
  const n=C.sampleRate*2|0;sum=C.createBuffer(1,n,C.sampleRate);const d=sum.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  // Skúsi hrať hneď po otvorení. Ak to prehliadač nedovolí, slučka sa zatiaľ pripraví a hudba začne prvým ťuknutím.
  C.onstatechange=()=>{if(C.state==='running'&&!hralo){hralo=true;stav()}};C.resume().catch(()=>{});if(!SUBOR)nacitaj(ciel).catch(()=>{});setTimeout(stav,gesto?30:250)}
// cinknutie lyžičky o šálku
function cink(f,t,v=1){[[1,1,.9],[2.76,.42,.4],[5.4,.2,.18]].forEach(([k,a,d])=>{const o=C.createOscillator(),g=C.createGain();o.frequency.value=f*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a*v*.34,t+.003);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(efekty);o.start(t);o.stop(t+d+.05)})}
// závan, ktorý prenesie jednu hudbu do druhej; smer 1 = let k hore, -1 = späť nad všetky
function zavan(t,smer){const s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();s.buffer=sum;f.type='bandpass';f.Q.value=1.1;const[a,b,c]=smer>0?[260,2600,500]:[1900,700,180];f.frequency.setValueAtTime(a,t);f.frequency.exponentialRampToValueAtTime(b,t+.75);f.frequency.exponentialRampToValueAtTime(c,t+1.8);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+.7);g.gain.exponentialRampToValueAtTime(.001,t+1.8);s.connect(f).connect(g);if(C.createStereoPanner){const p=C.createStereoPanner();p.pan.setValueAtTime(-.5*smer,t);p.pan.linearRampToValueAtTime(.5*smer,t+1.7);g.connect(p).connect(efekty)}else g.connect(efekty);s.start(t);s.stop(t+1.85)}
const ton=i=>587.33*2**(STUPNE[Math.max(0,i)%9]/12);
function na(id,i,smer){const zmena=ciel!==id;ciel=id;popis();if(id!=='uvod')$('vstup').hidden=true;if(!bezi())return;if(zmena&&gesto){const t=C.currentTime+.01;cink(ton(i),t);cink(ton(i)*(smer>0?1.5:.75),t+.09,.7);zavan(t,smer)}hudba()}
function tuk(i,k){if(bezi())cink(ton(i)*2**(STUPNE[Math.max(0,k+1)%9]/12),C.currentTime+.005,.45)}
// prevrátenie listu
function list(){if(!bezi())return;const t=C.currentTime,s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();s.buffer=sum;f.type='bandpass';f.Q.value=.7;f.frequency.setValueAtTime(1400,t);f.frequency.exponentialRampToValueAtTime(4200,t+.28);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.12);g.gain.exponentialRampToValueAtTime(.001,t+.42);s.connect(f).connect(g).connect(efekty);s.start(t,Math.random());s.stop(t+.45)}
// --- pesnička v oficiálnom prehrávači ---
let yt,ytApi,ytCas;const api=()=>ytApi||(ytApi=new Promise((ok,zle)=>{if(window.YT&&YT.Player)return ok();window.onYouTubeIframeAPIReady=ok;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{ytApi=null;zle()};document.head.append(s)}));
const nejde=()=>{$('hracS').textContent=T.nejde};
function otvor(){const p=P[ciel];if(!p)return;vPrehravaci=true;stav();$('hracN').textContent='Twenty One Pilots: '+p.nazov;$('hracS').textContent='';$('hracO').textContent=T.otvorit;$('hracO').href=`https://www.youtube.com/watch?v=${p.video}&t=${p.od}s`;
  const r=document.createElement('iframe'),q=new URLSearchParams({autoplay:1,playsinline:1,rel:0,start:p.od,end:p.po,enablejsapi:1});if(!SUBOR)q.set('origin',location.origin);
  r.id='hracR';r.title=p.nazov;r.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';r.referrerPolicy='strict-origin-when-cross-origin';$('hracV').replaceChildren(r);$('hrac').showModal();r.src=`https://www.youtube-nocookie.com/embed/${p.video}?${q}`;
  if(!navigator.onLine)nejde();
  api().then(()=>{if(!$('hrac').open||$('hracR')!==r)return;ytCas=setInterval(()=>{try{const t=yt.getCurrentTime();if(t>=p.po-.3&&t<p.po+2)yt.seekTo(p.od,true)}catch{}},400);yt=new YT.Player(r,{events:{onError:nejde,onStateChange:e=>{if(e.data===0)e.target.loadVideoById({videoId:p.video,startSeconds:p.od,endSeconds:p.po})}}})}).catch(nejde)}
$('hrac').addEventListener('close',()=>{clearInterval(ytCas);try{yt&&yt.destroy()}catch{}yt=null;$('hracV').replaceChildren();vPrehravaci=false;stav()});
$('vstup').firstChild.textContent=T.vstup;$('hracZ').onclick=()=>$('hrac').close();$('hrac').onclick=e=>{if(e.target===$('hrac'))$('hrac').close()};$('piesen').onclick=otvor;
$('zvuk').onclick=$('kZvuk').onclick=()=>{ticho=C&&!gesto&&!hralo?false:!ticho;gesto=true;if(!C)spusti();try{ticho?localStorage.setItem(KEY,'1'):localStorage.removeItem(KEY)}catch{}stav()};
// iPhone dovolí zvuk až po ťuknutí: prvé ťuknutie kdekoľvek hudbu pustí. Kým ťuknutie povie, na ktorú horu sa ide, chvíľu počká.
const prve=e=>{if(e.target.closest&&e.target.closest('#zvuk,#kZvuk,#hrac'))return;if(!C)spusti();if(!C||ticho)return;if(!gesto){gesto=true;setTimeout(stav,30)}if(C.state!=='running'&&!vPrehravaci)C.resume().catch(()=>{})};
for(const u of['pointerup','touchend','click','keydown'])addEventListener(u,prve,{capture:true,passive:true});
document.addEventListener('visibilitychange',stav);addEventListener('pagehide',()=>C&&C.suspend().catch(()=>{}));
spusti();popis();return{na,tuk,list,stav_:stav,get stav(){return{ciel,hra:hra&&hra.id,gesto,hralo,uroven:hra?uroven(hra):0,ctx:C&&C.state,ticho,hlasitost:hlavny&&hlavny.gain.value,pamat:[...pamat.keys()]}},get C(){return C},get hlavny(){return hlavny}}})();
