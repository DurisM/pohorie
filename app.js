(()=>{'use strict';
const $=i=>document.getElementById(i),D=POHORIE,V=D.vrcholy,N=V.length,M=D.m,T=TEXTY,AMP=.86;
const ZNACKY={srdce:'#c8262c',tulipan:'#1f5fa8',rozeta:'#2c7a3f',labut:'#e9b61c',nas:'#c8262c'};
const pokoj=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pos=V.map((_,i)=>[1.35*Math.sin(i*1.9),-i*2.95]);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,hl=t=>t*t*(3-2*t);

/* ---------- texty a ovládanie ---------- */
document.title=T.nadpis;$('nad').textContent=T.nadpis;$('ven').textContent=T.venovanie;$('uv').textContent=T.uvod;$('start').textContent=T.tlacidlo;
let akt=0,krok=-1,vUvode=true,zhora=false; // krok: -1 = celá hora, 0..n-1 = zastávka na ceste
const inf=i=>T.vrcholy[V[i].id],MES=['januára','februára','marca','apríla','mája','júna','júla','augusta','septembra','októbra','novembra','decembra'];
const MESN=['január','február','marec','apríl','máj','jún','júl','august','september','október','november','december'],mesiac=d=>{const[r,m]=d.split('-');return`${MESN[m-1]} ${r}`};
const den=d=>{const[r,m,x]=d.split('-');return`${+x}. ${MES[m-1]} ${r}`};
function vypln(){const i=akt,t=inf(i),F=V[i].fotky,n=F.length,k=krok;
  $('nazov').textContent=t.nazov;$('znak').style.setProperty('--z',ZNACKY[t.znacka]);$('typ').textContent=t.typ||'';$('typ').hidden=!t.typ;
  const c=$('cesta');c.hidden=!n;c.innerHTML='';
  F.forEach((f,q)=>{const b=document.createElement('button');b.innerHTML=`<img alt="" src="${f.m}"><span>${mesiac(f.d)}</span>`;b.setAttribute('aria-label',`Káva z ${den(f.d)}`);if(q===k)b.setAttribute('aria-current','step');b.onclick=()=>zastav(q);c.append(b)});
  $('panel').classList.toggle('prehlad',k<0);
  const f=$('foto');f.hidden=k<0;f.setAttribute('aria-label','Ukázať celú fotku');
  if(k>=0){$('img').src=`foto/${F[k].s}.jpg`;$('datum').textContent=den(F[k].d)}
  $('datum').hidden=k<0;
  $('obsah').hidden=!n;$('list').hidden=!!n;
  $('spat').disabled=i===0&&k<0;$('dalej').disabled=i===N-1;
  $('dalej').setAttribute('aria-label',k<n-1?'Vyššie po ceste':'Ďalšia hora');$('spat').setAttribute('aria-label',k>=0?'Nižšie po ceste':'Predošlá hora');
  $('hore').hidden=!(k<0&&n);
  [...$('profil').querySelectorAll('button')].forEach((b,q)=>q===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
  $('beh').setAttribute('width',(i+(n?clamp((k+1)/n):1))*100/N)}
(()=>{let d='M0 52';for(let i=0;i<N;i++){const x=(i+.5)*100/N,y=30-14*Math.abs(Math.sin(i*2.3+1))-(i===N-1?6:0);d+=` L${x-1.4} ${y+7} L${x} ${y} L${x+1.7} ${y+9} L${x+50/N} ${44-(i%3)*3}`}
  d+=' L100 56 L0 56Z';
  $('profil').innerHTML=`<svg viewBox="0 0 100 56" preserveAspectRatio="none" aria-hidden="true"><clipPath id="k"><rect id="beh" x="0" y="0" height="56"/></clipPath><path d="${d}" fill="#7a5238"/><path d="${d}" fill="#fbf3e6" clip-path="url(#k)"/></svg>`;
  V.forEach((v,i)=>{const b=document.createElement('button');b.style.left=i*100/N+'%';b.style.width=100/N+'%';b.setAttribute('aria-label',inf(i).nazov);b.title=inf(i).nazov;b.onclick=()=>chod(i);$('profil').append(b)});})();
function popisPohladu(){$('pohlad').textContent=zhora?'Pozrieť z údolia':'Pozrieť zhora'}
let casovac;
function zastav(k){krok=k;if(zhora){zhora=false;popisPohladu()}vypln();gl&&gl.zastav(k)}
function chod(i,hned,k=-1){if(i<0||i>=N||(i===akt&&!vUvode&&!hned)){if(i===akt&&krok>=0)zastav(-1);return}const z=akt,prvy=vUvode;akt=i;krok=k;vUvode=false;zhora=false;popisPohladu();document.body.classList.remove('uvod');
  $('panel').classList.add('mimo');clearTimeout(casovac);casovac=setTimeout(()=>{vypln();$('panel').classList.remove('mimo')},hned||pokoj?0:prvy?1500:2300);
  if(gl)gl.let(z,i,hned||pokoj,prvy)}
const vpred=()=>vUvode?chod(0):krok<V[akt].fotky.length-1?zastav(krok+1):chod(akt+1),vzad=()=>krok>=0?zastav(krok-1):chod(akt-1);
$('start').onclick=()=>chod(0);$('spat').onclick=vzad;$('dalej').onclick=vpred;$('hore').onclick=()=>zastav(0);
$('pohlad').onclick=()=>{zhora=!zhora;if(zhora&&krok>=0){krok=-1;vypln()}popisPohladu();gl&&gl.pohlad(zhora)};
$('foto').onclick=()=>{$('velka').src=`foto/${V[akt].fotky[krok].s}-cela.jpg`;$('lupa').showModal()};$('zavri').onclick=()=>$('lupa').close();$('lupa').onclick=e=>{if(e.target===$('lupa'))$('lupa').close()};
addEventListener('keydown',e=>{if($('lupa').open||e.target===$('pismo'))return;if(e.key==='ArrowRight'||e.key==='ArrowUp')vpred();if((e.key==='ArrowLeft'||e.key==='ArrowDown')&&!vUvode)vzad()});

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
vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
vec3 von(vec3 c){c=c*1.06/(1.+c*.12);return pow(max(c,0.),vec3(1./2.2));}
uniform vec3 uHor,uZen,uSun,uAmb;uniform float uT;
vec3 zem(vec2 p){float n=fbm(p*1.3+fbm(p*.7)*1.6);float c=smoothstep(.35,.75,n);return mix(vec3(.030,.012,.006),vec3(.115,.047,.018),c)*(uSun*.55+uAmb*.9);}
vec3 hmla(vec3 c,float d){return mix(c,lin(uHor),1.-exp(-pow(max(d-2.,0.)*.085,1.5)));}
`;
let gl=null;try{gl=svet()}catch(e){console.warn(e);document.body.style.background='#2a1a12'}
function svet(){
  const r=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});r.outputColorSpace='srgb-linear';
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,1,.02,80);
  const u={uHor:{value:new THREE.Vector3},uZen:{value:new THREE.Vector3},uSun:{value:new THREE.Vector3},uAmb:{value:new THREE.Vector3},uT:{value:0},uHviezdy:{value:0}};
  const tex=(src,hore=false)=>{const t=new THREE.Texture(),im=new Image;t.colorSpace=THREE.NoColorSpace;t.flipY=hore;t.anisotropy=8;t.minFilter=THREE.LinearMipmapLinearFilter;im.onload=()=>{t.image=im;t.needsUpdate=true};im.src=src;return t};
  const px={value:1},kam={value:new THREE.Vector3};
  const hladina=(h,x,y)=>{const a=clamp((x+1)/2*M-.5,0,M-1.001),b=clamp((y+1)/2*M-.5,0,M-1.001),i=a|0,j=b|0,f=a-i,g=b-j;return mix(mix(h[j*M+i],h[j*M+i+1],f),mix(h[j*M+M+i],h[j*M+M+i+1],f),g)/65535};
  const index=k=>{const o=[];for(let j=0;j+k<M;j+=k)for(let i=0;i+k<M;i+=k){const cx=(i+k/2)/M*2-1,cy=(j+k/2)/M*2-1;if(cx*cx+cy*cy>1.04)continue;const a=j*M+i,b=a+k,c=a+k*M,d=c+k;o.push(a,c,b,b,c,d)}return new THREE.BufferAttribute(new Uint16Array(o),1)};
  const plny=index(1),riedky=index(2);
  const vrchy=V.map((v,n)=>{
    const b=atob(v.h),u8=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u8[i]=b.charCodeAt(i);const h=new Uint16Array(u8.buffer);
    const P=new Float32Array(M*M*3),G=new Float32Array(M*M*2),s=2/M;
    for(let j=0;j<M;j++)for(let i=0;i<M;i++){const k=j*M+i,l=Math.max(i-1,0),q=Math.min(i+1,M-1),t=Math.max(j-1,0),w=Math.min(j+1,M-1);
      P[k*3]=(i+.5)*s-1;P[k*3+1]=h[k]/65535;P[k*3+2]=(j+.5)*s-1;
      G[k*2]=(h[j*M+q]-h[j*M+l])/65535/((q-l)*s);G[k*2+1]=(h[w*M+i]-h[t*M+i])/65535/((w-t)*s)}
    const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('g',new THREE.BufferAttribute(G,2));g.setIndex(riedky);
    const m=new THREE.ShaderMaterial({uniforms:{...u,uR:{value:.3},uA:{value:tex(v.tex)},uB:{value:tex(v.aux)}},
      vertexShader:`attribute vec2 g;uniform float uR;varying vec2 q;varying vec3 w,nn;varying float hh;void main(){q=position.xz;hh=position.y;vec3 p=vec3(position.x,position.y*uR*${AMP},position.z);nn=vec3(-g.x*uR*${AMP},1.,-g.y*uR*${AMP});vec4 a=modelMatrix*vec4(p,1.);w=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}`,
      fragmentShader:GLSL+`uniform float uR;uniform sampler2D uA,uB;varying vec2 q;varying vec3 w,nn;varying float hh;void main(){
        float r=length(q);if(r>.995)discard;vec2 uv=q*.5+.5;vec3 al=lin(texture2D(uA,uv).rgb),x=texture2D(uB,uv).rgb;
        vec3 n=normalize(nn);float d=length(cameraPosition-w);
        float det=fbm(q*26.),det2=fbm(q*70.+3.);n=normalize(n+vec3(det-.5,0.,det2-.5)*.55*x.b*uR);
        vec3 L=normalize(vec3(-.94,.55,.34));float nl=max(dot(n,L),0.);
        float strm=1.-n.y;float skala=smoothstep(.40,.62,strm+(det-.5)*.36-hh*.08)*uR;
        vec3 sneh=mix(al,vec3(.90,.86,.80),.62);
        vec3 pena=mix(sneh,mix(vec3(.105,.042,.020),vec3(.27,.125,.06),det2),skala*.84);
        vec3 kava=al*mix(1.,.30+.55*det,uR*.85);
        vec3 a=mix(kava,pena,x.b);
        float sh=mix(1.,x.r,uR),ao=mix(1.,x.g*1.12,uR);
        vec3 lit=a*(uSun*nl*sh*1.32+uAmb*ao*(.55+.45*n.y)+uSun*.10*x.b);
        vec3 ploche=al*mix(vec3(dot(uSun*.62+uAmb*.75,vec3(.333))),uSun*.62+uAmb*.75,.45)*1.12;
        vec3 c=mix(ploche,lit,smoothstep(0.,.35,uR));
        c=mix(c,zem(w.xz),smoothstep(mix(.82,.58,uR),.97,r+(det-.5)*.10));
        gl_FragColor=vec4(von(hmla(c,d)),1.);}`});
    const me=new THREE.Mesh(g,m);me.position.set(pos[n][0],0,pos[n][1]);me.frustumCulled=false;sc.add(me);
    const vl=new THREE.Group,ty=new THREE.Mesh(new THREE.CylinderGeometry(.0035,.0035,.15,6),new THREE.MeshBasicMaterial({color:0x2a1a12}));ty.position.y=.065;vl.add(ty);
    const zn=ZNACKY[inf(n).znacka];['#ffffff',zn,'#ffffff'].forEach((c,k)=>{const f=new THREE.Mesh(new THREE.PlaneGeometry(.075,.016),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));f.material.color.setStyle(c,'srgb-linear');f.position.set(.039,.130-k*.016,0);vl.add(f)});
    vl.position.set(pos[n][0]+v.top[0],0,pos[n][1]+v.top[1]);sc.add(vl);
    // chodník: vyrezaný v teréne, vyznačený bodkami
    const C=v.cesta.map(([x,y])=>[x,hladina(h,x,y),y]),cg=new THREE.BufferGeometry;cg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(C.filter((_,k)=>k%2<1).flat()),3));
    const cm=new THREE.ShaderMaterial({uniforms:{uPx:px,uR:m.uniforms.uR,uZ:{value:new THREE.Color().setStyle(zn,'srgb-linear')}},transparent:true,depthWrite:false,
      vertexShader:`uniform float uPx,uR;varying float f;void main(){vec4 q=modelViewMatrix*vec4(position.x,position.y*uR*${AMP}+.012,position.z,1.);gl_PointSize=clamp(uPx*.021/-q.z,3.,18.);f=smoothstep(.45,.9,uR)*smoothstep(12.,8.,-q.z);gl_Position=projectionMatrix*q;}`,
      fragmentShader:`uniform vec3 uZ;varying float f;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(mix(uZ,vec3(.12,.07,.05),smoothstep(.33,.40,d)),f);}`});
    const cp=new THREE.Points(cg,cm);cp.position.copy(me.position);cp.frustumCulled=false;cp.renderOrder=1;sc.add(cp);
    // medailóny s kávami, od najstaršej dole po najnovšiu na vrchole
    const med=v.fotky.map((f,k)=>{const q=v.fotky.length,[x,y,z]=C[Math.round((q>1?.03+.97*k/(q-1):1)*(C.length-1))],gr=new THREE.Group,ter=new THREE.Group;
      const st=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.12,6),new THREE.MeshBasicMaterial({color:0x2a1a12}));st.position.y=.06;gr.add(st);
      const ob=new THREE.Mesh(new THREE.CircleGeometry(.078,48),new THREE.MeshBasicMaterial);ob.material.color.setStyle('#f6ecd2','srgb-linear');ter.add(ob);
      const kr=new THREE.Mesh(new THREE.CircleGeometry(.070,48),new THREE.MeshBasicMaterial({map:tex(f.m,true)}));kr.position.z=.002;ter.add(kr);ter.position.y=.185;gr.add(ter);sc.add(gr);
      return{gr,ter,x,y,z,s:0,X:pos[n][0]+x,Z:pos[n][1]+z}});
    return{me,m,g,vl,cp,med,C,vh:hladina(h,...v.top),r:.3,ciel:.3}});
  /* zem, more hmly, obloha */
  const rov=(y,fs,o)=>{const g=new THREE.PlaneGeometry(90,90);g.rotateX(-Math.PI/2);const me=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{...u,uP:{value:pos.map(p=>new THREE.Vector2(...p))}},vertexShader:`varying vec3 w;void main(){vec4 a=modelMatrix*vec4(position,1.);w=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}`,fragmentShader:GLSL+`varying vec3 w;uniform vec2 uP[${N}];void main(){float d=length(cameraPosition-w);${fs}}`,...o}));me.position.y=y;me.frustumCulled=false;sc.add(me);return me};
  const zem=rov(-.012,`gl_FragColor=vec4(von(hmla(zem(w.xz),d)),1.);`,{});
  const more=[.05,.12].map((y,k)=>rov(y,`float m=9.;for(int i=0;i<${N};i++)m=min(m,distance(w.xz,uP[i]));
    vec2 p=w.xz*${k?'.9':'.6'}+vec2(uT*.018,uT*${k?'-.011':'.008'});float n=fbm(p+fbm(p*1.7+uT*.01)*.9);
    float a=smoothstep(.84,1.5,m+(n-.5)*.7)*smoothstep(.22,.62,n)*${k?'.62':'.85'};
    vec3 c=mix(lin(uHor),vec3(.80,.86,.95),.60)*(uSun*.42+uAmb*.85)*(.72+.6*n);
    gl_FragColor=vec4(von(hmla(c,d)),a);`,{transparent:true,depthWrite:false}));
  more.forEach((m,k)=>m.renderOrder=2+k);
  const obl=new THREE.Mesh(new THREE.SphereGeometry(60,32,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:u,vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:GLSL+`uniform float uHviezdy;varying vec3 v;void main(){vec3 d=normalize(v);float e=asin(clamp(d.y,-1.,1.)),a=atan(d.x,-d.z);
      vec3 c=mix(lin(uHor),lin(uZen),smoothstep(0.,.62,e));
      vec2 s=vec2(a*46.,e*52.),i=floor(s);float hv=h2(i);vec2 f=fract(s)-.5-(vec2(h2(i+3.),h2(i+7.))-.5)*.6;c+=uHviezdy*step(.90,hv)*smoothstep(.10,.0,length(f))*smoothstep(.12,.4,e)*(.5+.5*sin(uT*1.3+hv*90.));
      for(int k=0;k<3;k++){float q=float(k);float x=a*(5.+q*2.5)+q*17.+40.;float o=0.,am=.5;vec2 p=vec2(x,q*9.);for(int j=0;j<5;j++){o+=am*(1.-abs(vn(p)*2.-1.));p*=2.07;am*=.5;}
        float top=(.120-q*.034)*o*o*1.25+.006;float m=smoothstep(top+.0025,top-.0025,e);
        vec3 hora=mix(lin(uHor)*(.80-q*.16),lin(uZen)*.55+vec3(.035,.018,.012),.28+q*.20);
        c=mix(c,mix(lin(uHor),hora,smoothstep(-.01,.07,e)),m);}
      gl_FragColor=vec4(von(c),1.);}`}));obl.renderOrder=-1;obl.frustumCulled=false;sc.add(obl);
  /* chodník z bodiek medzi vrcholmi a sneženie */
  const bodky=[];for(let i=0;i<N-1;i++){const[a,b]=pos[i],q=V[i+1].cesta[0],c=pos[i+1][0]+q[0],d=pos[i+1][1]+q[1],l=Math.hypot(c-a,d-b);for(let s=1.02;s<l-.1;s+=.085)bodky.push(mix(a,c,s/l)+Math.sin(s*4)*.05,.13,mix(b,d,s/l))}
  const pts=(arr,vs,fs,o)=>{const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(arr),3));const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{...u,uPx:px,uC:kam},vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false}));m.frustumCulled=false;m.renderOrder=6;sc.add(m)};
  pts(bodky,`uniform float uPx;varying float f;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=uPx*.022/-v.z;f=smoothstep(9.,4.,-v.z);gl_Position=projectionMatrix*v;}`,`varying float f;void main(){if(length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(.78,.15,.17,f);}`);
  if(!pokoj)pts(Array.from({length:260*3},()=>Math.random()*6),`uniform float uPx,uT;uniform vec3 uC;varying float f;void main(){vec3 p=position+vec3(sin(uT*.3+position.y*3.)*.2,-uT*.10,uT*.03);p=mod(p-uC,6.)-3.+uC;vec4 v=viewMatrix*vec4(p,1.);gl_PointSize=clamp(uPx*.010/-v.z,1.,6.);f=.55*smoothstep(3.,1.8,-v.z)*smoothstep(.25,.6,-v.z);gl_Position=projectionMatrix*v;}`,`varying float f;void main(){gl_FragColor=vec4(1.,.98,.95,f*smoothstep(.5,.15,length(gl_PointCoord-.5)));}`);
  /* denná doba: od svitania po zlatú hodinu na poslednom vrchole */
  const DOBA=[[0,[.86,.66,.60],[.10,.17,.34],[1.42,.98,.72],[.32,.42,.66],1],[.3,[.80,.83,.86],[.22,.44,.72],[1.42,1.14,.90],[.42,.48,.60],0],[.62,[.72,.85,.94],[.14,.38,.70],[1.45,1.32,1.15],[.46,.53,.64],0],[.86,[.98,.77,.55],[.29,.38,.62],[1.55,1.08,.72],[.42,.42,.55],0],[1,[1,.62,.38],[.17,.16,.36],[1.65,.92,.52],[.40,.36,.50],.8]];
  const doba=t=>{let k=0;while(k<DOBA.length-2&&t>DOBA[k+1][0])k++;const a=DOBA[k],b=DOBA[k+1],f=clamp((t-a[0])/(b[0]-a[0]));[['uHor',1],['uZen',2],['uSun',3],['uAmb',4]].forEach(([n,i])=>u[n].value.set(...a[i].map((x,j)=>mix(x,b[i][j],f))));u.uHviezdy.value=mix(a[5],b[5],f)};
  /* kamera */
  const UDOL={el:.37,di:2.7,ty:.36},HORE={el:1.50,di:3.05,ty:0};
  let S={x:pos[0][0],z:pos[0][1],i:0,...HORE},let_=null,az=0,azC=0,elP=0,elC=0,W,H;
  vrchy[0].r=vrchy[0].ciel=0;
  function velkost(){W=innerWidth;H=innerHeight;const dpr=Math.min(devicePixelRatio||1,2);r.setPixelRatio(dpr);r.setSize(W,H,false);cam.aspect=W/H;px.value=H*dpr*1.3;}
  addEventListener('resize',velkost);velkost();
  let posun=0,posunC=0; // miesto, ktoré zaberá panel
  function kamera(){
    const mob=W<=820&&H>W*.9,vol=mob?H-($('panel').offsetHeight+80):H;posunC=vUvode?0:1;posun=mix(posun,posunC,.06);
    const sx=mob?0:-(W>700?195:0)*posun*(W>1100||H<=620?1:.8),sy=mob?(H-vol)/2*posun*.92:0;
    cam.setViewOffset(W,H,sx,sy,W,H);
    const sirka=mob?W:W-390*posun,vyska=mob?mix(H,vol+60,posun):H; // vrchol sa musí zmestiť do voľného miesta
    const zv=Math.max(1,H/vyska*.82,H*1.06/sirka),el=clamp(S.el+elP*(S.el<1?1:0),.14,1.52),di=S.di*zv,A=az+.10*Math.sin(u.uT.value*.11)*(pokoj||S.el>1.2?0:1);
    cam.position.set(S.x+Math.sin(A)*Math.cos(el)*di,S.ty+Math.sin(el)*di,S.z+Math.cos(A)*Math.cos(el)*di);cam.lookAt(S.x,S.ty,S.z);kam.value.copy(cam.position)}
  let min=0;
  function snimka(ms){requestAnimationFrame(snimka);const t=ms/1000,dt=Math.min(t-min,.05);min=t;u.uT.value=t;
    if(let_){let_.t+=dt/let_.d;const p=clamp(let_.t),a=let_.a,b=let_.b,q=let_.typ==='cesta'?ease(clamp(p/.62)):1;
      if(let_.typ==='cesta'){S.x=mix(a.x,b.x,q);S.z=mix(a.z,b.z,q);S.i=mix(a.i,b.i,q);
        const hore=hl(clamp(p/.42)),dole=hl(clamp((p-.62)/.38));for(const k of['el','di','ty'])S[k]=mix(mix(a[k],HORE[k],hore),UDOL[k],dole);
        if(p>.60)vrchy[let_.n].ciel=1}
      else{const e=hl(p);for(const k of['el','di','ty','x','z'])S[k]=mix(a[k],b[k],e)}
      if(p>=1)let_=null}
    az=mix(az,azC,1-Math.exp(-dt*7));elP=mix(elP,elC,1-Math.exp(-dt*7));
    vrchy.forEach((v,i)=>{v.r+=(v.ciel-v.r)*(1-Math.exp(-dt*(pokoj?99:2.3)));v.m.uniforms.uR.value=v.r;const vid=Math.abs(i-S.i)<3.6;v.me.visible=vid;v.vl.visible=vid&&v.r>.5;v.cp.visible=vid;
      v.med.forEach((e,k)=>{const zi=i===akt&&!vUvode&&!zhora&&v.r>.72+.04*k?1:0,ci=zi*(k===krok?1.28:krok<0?1:.72);e.s+=(ci-e.s)*(1-Math.exp(-dt*(pokoj?99:7)));e.gr.visible=e.s>.02;if(!e.gr.visible)return;e.gr.position.set(e.X,e.y*v.r*AMP,e.Z);e.gr.scale.setScalar(e.s);e.ter.quaternion.copy(cam.quaternion)});
      v.vl.position.y=v.vh*v.r*AMP;v.vl.scale.setScalar(clamp((v.r-.5)*2.2)*(v.med.length&&i===akt?.001:1));v.g.setIndex(Math.abs(i-S.i)<.75?plny:riedky)});
    obl.position.set(S.x,0,S.z);zem.position.x=S.x;zem.position.z=S.z;more.forEach(m=>{m.position.x=S.x;m.position.z=S.z});
    doba(S.i/(N-1));kamera();r.render(sc,cam)}
  requestAnimationFrame(snimka);
  /* ťahanie otáča, rýchle potiahnutie prstom prejde na ďalší vrchol */
  const vv=new THREE.Vector3;function trafa(x,y){let b=-1,m=1e9;vrchy[akt].med.forEach((e,k)=>{if(e.s<.3)return;vv.set(e.X,e.y*vrchy[akt].r*AMP+.185*e.s,e.Z).project(cam);const d=Math.hypot((vv.x+1)/2*W-x,(1-vv.y)/2*H-y);if(d<m){m=d;b=k}});const v=vrchy[akt].med[b];return b>=0&&m<Math.max(26,px.value*.078*v.s/cam.position.distanceTo(v.gr.position)*.95)?b:-1}
  let P=null;const c=$('c');
  c.addEventListener('pointerdown',e=>{if(vUvode)return;if(e.isPrimary===false)return;P={x:e.clientX,y:e.clientY,a:azC,e:elC,t:performance.now()};c.setPointerCapture(e.pointerId)});
  c.addEventListener('pointermove',e=>{if(!P)return;azC=P.a-(e.clientX-P.x)*.006;elC=clamp(P.e+(e.clientY-P.y)*.004,-.22,.75)});
  c.addEventListener('pointerup',e=>{if(!P)return;const dx=e.clientX-P.x;if(Math.hypot(dx,e.clientY-P.y)<8&&performance.now()-P.t<500){P=null;const k=trafa(e.clientX,e.clientY);if(k>=0)zastav(k);return}if(e.pointerType==='touch'&&performance.now()-P.t<260&&Math.abs(dx)>60){azC=P.a;elC=P.e;dx<0?vpred():vzad()}P=null});c.addEventListener('pointercancel',()=>P=null);
  return{let(z,i,hned,prvy){vrchy.forEach((v,k)=>{v.ciel=k<i?1:.3});azC=Math.round(azC/6.2832)*6.2832;elC=0;const b={x:pos[i][0],z:pos[i][1],i,...UDOL};
      if(hned){Object.assign(S,b);vrchy[i].ciel=vrchy[i].r=1;vrchy.forEach((v,k)=>{if(k<i)v.r=1});let_=null;return}
      vrchy[i].ciel=0;let_={typ:'cesta',a:{...S},b,n:i,t:prvy?.55:0,d:prvy?5:4.4}},
    zastav(k){const n=akt;azC=Math.round(azC/6.2832)*6.2832;elC=0;vrchy[n].ciel=1;let b={x:pos[n][0],z:pos[n][1],...UDOL};
      if(k>=0){const e=vrchy[n].med[k];b={x:e.X,z:e.Z,ty:e.y*AMP+.13,el:.40,di:1.28}}
      S.i=n;let_={typ:'krok',a:{...S},b,t:0,d:pokoj?.01:1.25}},
    pohlad(h){const n=akt;azC=Math.round(azC/6.2832)*6.2832;elC=0;vrchy[n].ciel=h?0:1;S.i=n;let_={typ:'pohlad',a:{...S},b:{x:pos[n][0],z:pos[n][1],...(h?HORE:UDOL)},t:0,d:pokoj?.01:1.8}}}
}
popisPohladu();vypln();
const hh=location.hash.slice(1).split('.').map(Number);if(hh[0]>=1&&hh[0]<=N){chod(hh[0]-1,true);if(hh[1])setTimeout(()=>zastav(hh[1]-1),50)}
})();
