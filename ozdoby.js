// Svet každej hory: farby, 3D nápis, ozdoby a počasie. Obrysy písmen sú v lib/pismena.js (zdroj/pismena.py).
window.SVETY={
  // voda = hladina v šálke, pena = kresba na hore, skala = svahy, nebo = [obzor, zenit], pocasie: pozri tvary častíc nižšie
  vsrdci: {voda:'#c4384f',pena:'#ffe1e4',skala:'#99304a',nebo:['#ffb3b0','#8c4a86'],pas:0,poc:0,pf:['#ff5d73','#ffd0d6']},
  tulipan:{voda:'#6fae3c',pena:'#fff3cf',skala:'#7f8a34',nebo:['#ffe9b8','#6fb4dc'],pas:1,poc:1,pf:['#ff8fb0','#ffd35c']},
  vrstvy: {voda:'#2a74bd',pena:'#fff6e4',skala:'#d8402f',nebo:['#ffe0a8','#3f7fc4'],pas:2,poc:6,pf:['#f6c12f','#2a74bd']},
  vlny:   {voda:'#d79a3f',pena:'#ffe9c2',skala:'#b9562c',nebo:['#ffd79a','#3f8f93'],pas:3,poc:5,pf:['#fff2d4','#ffd890']},
  srdce:  {voda:'#120e0f',pena:'#ffffff',skala:'#d3141a',nebo:['#c9282b','#140b0d'],pas:4,poc:6,pf:['#e3191f','#ffffff']},
  kridla: {voda:'#2e4a68',pena:'#e3ecf6',skala:'#46566e',nebo:['#a9b9cc','#33445e'],pas:5,poc:2,pf:['#cfe4ff','#8fb4e0']},
  rozeta: {voda:'#1f6a50',pena:'#cfe894',skala:'#3b5e2b',nebo:['#cfe6b0','#2f6a63'],pas:6,poc:4,pf:['#fff27a','#c9ff7a']},
  labut:  {voda:'#3fa9bd',pena:'#ffffff',skala:'#86a9c4',nebo:['#d9f1f6','#5b9cc9'],pas:7,poc:3,pf:['#ffffff','#e6f7ff']},
  nas:    {voda:'#4c2f78',pena:'#f4e8ff',skala:'#7f55b0',nebo:['#ff9f8a','#3a2465'],pas:8,poc:7,pf:['#ffe27a','#ffffff']},
};
window.OZDOBY=function({THREE,u,px,GLSL,AMP}){
  const PI=Math.PI,sin=Math.sin,cos=Math.cos,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const rgb=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)/255);
  const pom=new THREE.Group,bod=new THREE.Vector3;
  const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>({x,y,z,rx,ry,rz,s:Array.isArray(s)?s:[s,s,s]});
  /* ---------- skladanie sietí ---------- */
  class Siet{constructor(){this.p=[];this.n=[];this.c=[];this.l=[]}
    // geo = {p,n,i}; farba, žiara 0..1, l = [stred x, stred y, fáza] pre pohyb písmen
    pridaj(g,m,farba,ziara=0,l=[0,0,0]){pom.position.set(m.x,m.y,m.z);pom.rotation.set(m.rx,m.ry,m.rz);pom.scale.set(...m.s);pom.updateMatrix();const f=rgb(farba);
      for(const i of g.i){bod.set(g.p[i*3],g.p[i*3+1],g.p[i*3+2]).applyMatrix4(pom.matrix);this.p.push(bod.x,bod.y,bod.z);bod.set(g.n[i*3]/m.s[0],g.n[i*3+1]/m.s[1],g.n[i*3+2]/m.s[2]).applyQuaternion(pom.quaternion).normalize();this.n.push(bod.x,bod.y,bod.z);this.c.push(...f,ziara);this.l.push(...l)}return this}
    mesh(mat){const g=new THREE.BufferGeometry;[['position',this.p,3],['normal',this.n,3],['farba',this.c,4],['pis',this.l,3]].forEach(([k,a,n])=>g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(a),n)));g.computeBoundingSphere();return new THREE.Mesh(g,mat)}}
  const rot=(prof,S=14)=>{const p=[],n=[],i=[],K=prof.length;for(let a=0;a<=S;a++){const t=a/S*2*PI;prof.forEach(([r,y],k)=>{const A=prof[Math.max(k-1,0)],B=prof[Math.min(k+1,K-1)],dr=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dr,dy)||1;p.push(r*cos(t),y,r*sin(t));n.push(dy/l*cos(t),-dr/l,dy/l*sin(t))})}
    for(let a=0;a<S;a++)for(let k=0;k<K-1;k++){const q=a*K+k,w=q+K;i.push(q,q+1,w,w,q+1,w+1)}return{p,n,i}};
  const gula=(S=12,R=8)=>rot(Array.from({length:R+1},(_,k)=>[sin(k/R*PI),-cos(k/R*PI)]),S);
  const rura=(body,pol,S=8)=>{const p=[],n=[],i=[],N=body.length,V=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],J=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
    body.forEach((b,k)=>{const t=J(V(body[Math.min(k+1,N-1)],body[Math.max(k-1,0)])),s=J(X(t,Math.abs(t[2])>.9?[0,1,0]:[0,0,1])),q=X(s,t),r=typeof pol==='function'?pol(k/(N-1)):pol;for(let j=0;j<=S;j++){const a=j/S*2*PI,m=s.map((x,d)=>x*cos(a)+q[d]*sin(a));n.push(...m);p.push(...b.map((x,d)=>x+m[d]*r))}});
    for(let k=0;k<N-1;k++)for(let j=0;j<S;j++){const a=k*(S+1)+j,b=a+S+1;i.push(a,b,a+1,b,b+1,a+1)}return{p,n,i}};
  // vysunutie plochy {b: body, k: konce obrysov, t: trojuholníky} do hĺbky
  const vysun=(b,k,t,z0,z1)=>{const p=[],n=[],i=[],N=b.length/2;for(let j=0;j<N;j++){p.push(b[j*2],b[j*2+1],z1);n.push(0,0,1)}i.push(...t);let s=0;
    for(const e of k){const m=e-s,nor=[];for(let j=0;j<m;j++){const a=s+j,c=s+(j+1)%m,dx=b[c*2]-b[a*2],dy=b[c*2+1]-b[a*2+1],l=Math.hypot(dx,dy)||1;nor.push([dy/l,-dx/l])}
      let pl=0;for(let j=0;j<m;j++){const a=s+j,c=s+(j+1)%m;pl+=b[a*2]*b[c*2+1]-b[c*2]*b[a*2+1]}const zn=(pl>0?1:-1)*(s===0?1:-1);
      for(let j=0;j<m;j++){const a=s+j,c=s+(j+1)%m,h=[nor[(j+m-1)%m],nor[j],nor[(j+1)%m]],hl=(x,y)=>x[0]*y[0]+x[1]*y[1]>.6?[(x[0]+y[0])/2,(x[1]+y[1])/2]:null,A=hl(h[0],h[1])||h[1],B=hl(h[2],h[1])||h[1],o=p.length/3;
        p.push(b[a*2],b[a*2+1],z0,b[a*2],b[a*2+1],z1,b[c*2],b[c*2+1],z0,b[c*2],b[c*2+1],z1);n.push(A[0]*zn,A[1]*zn,0,A[0]*zn,A[1]*zn,0,B[0]*zn,B[1]*zn,0,B[0]*zn,B[1]*zn,0);i.push(o,o+2,o+1,o+1,o+2,o+3)}s=e}return{p,n,i}};
  const plocha=(z0,z1,f,N=36,c=[0,0])=>{const b=[c[0],c[1]],t=[];for(let k=0;k<N;k++){const q=f(k/N);b.push(q[0],q[1]);t.push(0,k+1,(k+1)%N+1)}const g=vysun(b.slice(2),[N],[],z0,z1),o=g.p.length/3;for(let k=0;k<=N;k++){g.p.push(b[k*2],b[k*2+1],z1);g.n.push(0,0,1)}t.forEach(x=>g.i.push(o+x));const o2=g.p.length/3;for(let k=0;k<=N;k++){g.p.push(b[k*2],b[k*2+1],z0);g.n.push(0,0,-1)}t.forEach(x=>g.i.push(o2+x));return g};
  const srdceB=t=>{const a=t*2*PI;return[.0625*16*sin(a)**3,.0625*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))+.1]};
  const srdceG=(h=.35)=>plocha(-h/2,h/2,srdceB,40,[0,.1]);
  /* ---------- spoločný lesklý materiál ---------- */
  const mat=(o={})=>{const m=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{...u,uS:{value:1},uH:{value:0},uV:{value:o.vlni||0},uK:{value:o.kov||0},uB:{value:o.blik||0}},
    vertexShader:`attribute vec4 farba;attribute vec3 pis;uniform float uS,uV,uT,uH,uPre;varying vec3 w,n;varying vec4 f;varying float fz;void main(){f=farba;fz=pis.z;vec3 p=position;float s=1.;
      if(uV>0.){s=clamp(uS*1.7-pis.z*.7,0.,1.);s*=1.+.25*sin(s*3.1416);float a=sin(uT*1.5+pis.z*7.)*.10*uV+uH*sin(uT*9.+pis.z*9.)*.10;vec2 q=(p.xy-pis.xy)*s;q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;p.xy=pis.xy+q;p.z*=s;p.y+=sin(uT*1.9+pis.z*8.)*.018*uV+uH*.05*abs(sin(uT*6.+pis.z*6.));}
      vec4 a=modelMatrix*vec4(p,1.);w=a.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*a;}`,
    fragmentShader:GLSL+`uniform float uH,uK,uB;varying vec3 w,n;varying vec4 f;varying float fz;void main(){vec3 N=normalize(n),E=normalize(cameraPosition-w);if(dot(N,E)<0.)N=-N;float d=length(cameraPosition-w);vec3 al=lin(f.rgb);
      float nl=max(dot(N,LUC),0.),ne=max(dot(N,E),0.);vec3 c=al*(uSun*(nl*.55+.30*ne)+uAmb*(.62+.35*N.y)+.10);
      vec3 H=normalize(LUC+E),R=reflect(-E,N);c+=uSun*pow(max(dot(N,H),0.),50.)*.55+lin(uHor)*pow(1.-ne,3.)*.22;
      if(uK>0.){float p=R.y*.5+.5;vec3 k=mix(lin(uZen)*.35,vec3(1.,.97,.92)*1.25,smoothstep(.42,.60,p))+vec3(.25)*smoothstep(.40,.36,p);c=mix(c,k*mix(vec3(1.),al,.75)*(uSun*.45+uAmb*.5),uK*smoothstep(.35,.8,max(f.r,f.b)));}
      float z=f.a*(1.-uB+uB*(.35+.65*step(.45,fract(fz*1.5-uT*.9))));c=mix(c,al*1.9+z*.15,z);c*=1.+uH*.22;
      gl_FragColor=vec4(von(hmla(c,d)),1.);}`});return m};
  /* ---------- nápisy ---------- */
  const P=PISMENA,mm=a=>a.map(x=>x/1000);
  const pis=(S,vr,m,z0,z1,farba,zi,l)=>vr.forEach(([b,k,t])=>S.pridaj(vysun(mm(b),k,t,z0,z1),m,farba,zi,l));
  // [farba, zadná hĺbka, predná hĺbka, žiara] po vrstvách spredu dozadu, v násobkoch veľkosti písma
  const STYL={
    vsrdci:{v:[['#e3203c',.10,.20],['#ff9db0',.0,.11],['#fff1e8',-.42,.02]],r:.06},
    tulipan:{v:[[['#ef3b57','#ffb81f','#ff7fb0','#a24bc4','#ff6a2b'],.06,.20],['#2f7d32',-.40,.08]],r:.06},
    vrstvy:{v:[['#f7f3ea',.24,.36],['#2463b8',.12,.25],['#f7c325',.0,.13],['#d8312a',-.42,.01]],r:.10},
    vlny:{v:[['#ffcf5a',.04,.18,.12],['#0e5560',-.38,.06]],r:.05,kov:.55},
    srdce:{v:[['#ffffff',.12,.22,.35],['#0d0a0b',-.02,.13],['#e3191f',-.40,.0]],r:.17,max:.60,ciara:4},
    kridla:{v:[['#f3f7ff',.04,.20],['#14213d',-.40,.06]],r:.05,kov:.6},
    rozeta:{v:[['#c6f06a',.05,.18],['#1e5a2c',-.38,.07]],r:.05},
    labut:{v:[['#ffffff',.10,.20],['#8fdcea',.02,.11],['#17607c',-.40,.04]],r:.06}};
  const oblukL=(()=>{const t=[0];for(let k=1;k<=200;k++){const a=k/200*PI,b=(k-1)/200*PI;t.push(t[k-1]+Math.hypot(1.14*(cos(a)-cos(b)),1.16*(sin(a)-sin(b))))}return t})();
  const naObluku=s=>{const c=clamp(s,0,oblukL[200]);let k=1;while(k<200&&oblukL[k]<c)k++;const f=(c-oblukL[k-1])/(oblukL[k]-oblukL[k-1]),a=PI-(k-1+f)/200*PI;return{x:1.14*cos(a),y:1.16*sin(a),r:Math.atan2(-1.16*cos(a),1.14*sin(a))}};
  function napis(id){
    const S=new Siet,A=P[id].riadky[0],st=STYL[id]||{r:0},adv=A.map(x=>x.a+st.r),sum=adv.reduce((a,b)=>a+b),vel=clamp(2.72/sum,.2,st.max||.44),L=oblukL[200];let s=L/2-sum*vel/2,q=0;
    A.forEach((pi,k)=>{const a=adv[k]*vel,o=naObluku(s+a/2),f=k/A.length,l=[o.x,o.y,f];s+=a;if(!pi.v[0].length)return;q++;
      const m=M(0,0,0,0,0,o.r,vel),ox=-pi.a/2,c=cos(o.r),d=sin(o.r),kam=(x,y)=>{m.x=o.x+(x*c-y*d)*vel;m.y=o.y+(x*d+y*c)*vel;return m};
      st.v.forEach(([F,z0,z1,zi],w)=>pis(S,pi.v[w],kam(ox,0),z0,z1,Array.isArray(F)?F[(q-1)%F.length]:F,zi||0,l));
      if(st.ciara===k){const g=plocha(-.05,.05,q=>[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]][Math.round(q*4)%4],4),z=(sx,sy,zz,f,e)=>{const n=kam(0,.375);S.pridaj(g,{...n,z:zz*vel,rz:o.r-.62,s:[sx*vel,sy*vel,vel]},f,e,l)};z(.088,.68,.17,'#0d0a0b',0);z(.055,.64,.235,'#ff2329',.4)}});
    return S.mesh(mat({vlni:1,kov:st.kov}))}
  function otaznik(vel,ziar=true,farby=['#ffce4a','#d8252b','#4a2170']){const S=new Siet,v=P.otaznik.riadky[0][0],m=M(-v.a/2*vel,0,0,0,0,0,vel);
    pis(S,v.v[0],m,.10,.20,farby[0],.25,[0,0,0]);pis(S,v.v[1],m,.0,.11,farby[1],0,[0,0,0]);pis(S,v.v[2],m,-.34,.02,farby[2],0,[0,0,0]);
    if(ziar){const g=gula(8,6);v.v[1].forEach(([b,k])=>{const n=k[0],B=mm(b);let c=0;for(let j=0;j<n;j++){const a=[B[j*2],B[j*2+1]],e=[B[(j+1)%n*2],B[(j+1)%n*2+1]],l=Math.hypot(a[0]-e[0],a[1]-e[1]);for(;c<l;c+=.135){const x=a[0]+(e[0]-a[0])*c/l,y=a[1]+(e[1]-a[1])*c/l;S.pridaj(g,M((x-v.a/2)*vel,y*vel,.115*vel,0,0,0,.034*vel),'#fff0b0',1,[0,0,(x*2+y*3)%1])}c-=l}})}
    return S.mesh(mat({blik:1}))}
  function tabula(){const S=new Siet,T=P.nas.tabula,l=[0,0,0];pis(S,T[0],M(),-.14,.05,'#e8ab2c',.25,l);pis(S,T[1],M(),.05,.062,'#fff2d2',.55,l);
    const g=gula(8,6);T[2].forEach(([x,y],k)=>S.pridaj(g,M(x/1000,y/1000,.062,0,0,0,.030),'#fff6cf',1,[0,0,k/8%1]));
    P.nas.riadky.forEach((R,r)=>{const sum=R.reduce((a,b)=>a+b.a+.02,0),vel=Math.min(.27,1.62/sum),w=sum*vel;let x=-w/2;R.forEach(p=>{if(p.v[0].length)pis(S,p.v[0],M(x,r?-.265:.055,0,0,0,0,vel),.25,.42,'#cf2a26',0,l);x+=(p.a+.02)*vel})});
    const h=srdceG(.3);S.pridaj(h,M(0,.42,.08,0,0,0,.085),'#cf2a26',.1,l);S.pridaj(h,M(0,-.40,.08,0,0,0,.065),'#cf2a26',.1,l);return S.mesh(mat({blik:1}))}
  /* ---------- ozdoby: každá funkcia vráti [skupina, pohyb(t, dt)] ---------- */
  // kruhy s ručne kreslenými vzormi: pruhy, terč, cikcak, šachovnica, krížiky, lúče, srdce, čmáranica
  const kruhM=d=>{const F=[['#e3191f','#0d0a0b'],['#ffffff','#e3191f'],['#0d0a0b','#ffffff'],['#ffffff','#0d0a0b'],['#e3191f','#ffffff'],['#0d0a0b','#e3191f'],['#ffffff','#e3191f'],['#e3191f','#0d0a0b']][d].map(h=>({value:new THREE.Vector3(...rgb(h))}));
    return new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{...u,uF:F[0],uG:F[1]},vertexShader:`varying vec3 w,n;varying vec2 q;varying float c;void main(){q=position.xy;c=abs(normal.z);vec4 a=modelMatrix*vec4(position,1.);w=a.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*a;}`,
      fragmentShader:GLSL+`uniform vec3 uF,uG;varying vec3 w,n;varying vec2 q;varying float c;
      float ho(float e,float x){return smoothstep(-1.,1.,(x-e)/max(fwidth(x),.001));}float pr(float x){return smoothstep(-1.,1.,(abs(fract(x)-.5)*4.-1.)/max(fwidth(x)*4.,.001));}
      void main(){vec3 N=normalize(n),E=normalize(cameraPosition-w);if(dot(N,E)<0.)N=-N;float tik=floor(uT*3.),r=length(q),g=0.;vec2 p=q+(vec2(vn(q*4.+tik*7.),vn(q*4.+tik*7.+30.))-.5)*.11;float R=length(p),A=atan(p.y,p.x);
      ${[`g=pr((p.x+p.y)*1.7);`,`g=pr(R*2.5+.25);`,`g=pr(p.y*1.9+abs(fract(p.x*1.6)-.5)*1.1);`,`vec2 s=sin(p*7.4);g=ho(0.,s.x*s.y*4.);`,`vec2 s=abs(fract(p*1.55+.5)-.5);g=ho(-.085,-abs(s.x-s.y))*ho(-.36,-max(s.x,s.y));`,`g=pr(A/6.28318*9.);g=mix(g,1.,ho(-.24,-R));`,`vec2 s=p*1.55;s.y+=.06;float z=length(vec2(s.x,s.y-.62*sqrt(abs(s.x)+.002)));g=ho(-.86,-z)*max(1.-ho(-.66,-z),pr((s.x-s.y)*2.6));`,`g=ho(-.10,-abs(p.y*1.0-.62*sin(p.x*13.)*sqrt(max(1.-p.x*p.x*1.2,0.))));`][d]}
      vec3 al=mix(lin(uF),lin(uG),g);al=mix(al,vec3(.004),ho(.86+.05*vn(vec2(A*3.,tik)),r));if(c<.5)al=vec3(.006);
      vec3 k=al*(uSun*(max(dot(N,LUC),0.)*.35+.45)+uAmb*.65);k+=uSun*pow(max(dot(N,normalize(LUC+E)),0.),60.)*.25;gl_FragColor=vec4(von(hmla(k,length(cameraPosition-w))),1.);}`})};
  const lesk=mat(),bal=new THREE.Group,pridajM=(g,S,m=lesk)=>{const x=S.mesh?S.mesh(m):S;g.add(x);return x};
  const klon=(g,me)=>{const x=new THREE.Mesh(me.geometry,me.material);g.add(x);return x};
  const OZD={
    vsrdci(g){const S=new Siet,h=srdceG(.42);S.pridaj(h,M(0,0,0,0,0,0,.115),'#e3203c').pridaj(srdceG(.55),M(0,.004,0,0,0,0,.062),'#ffd3da',.15);const a=pridajM(g,S),b=[a,...[1,2,3,4,5].map(()=>klon(g,a))];
      return t=>b.forEach((m,k)=>{const q=[2.75,.30,3.6,-.45,4.35,5.1][k]+.12*sin(t*.35+k);m.position.set(cos(q)*1.0,.24+.13*sin(t*.9+k*2.1)+(k%2)*.16,sin(q)*1.0);m.rotation.y=t*.7+k;m.scale.setScalar(1+.10*Math.pow(Math.abs(sin(t*2.2+k*.4)),8))})},
    tulipan(g,vys){const F=['#ef3b57','#ffb81f','#ff7fb0','#a24bc4','#ff6a2b','#fff1d6'],kv=[[.0,0],[.045,.012],[.068,.05],[.066,.09],[.045,.135]],mesh=F.map(f=>{const S=new Siet,st=[];for(let k=0;k<=6;k++)st.push([.015*sin(k/6*2),k/6*.24,0]);S.pridaj(rura(st,.011,6),M(),'#3f8f35');
        for(let p=0;p<6;p++){const a=p/6*2*PI;S.pridaj(gula(8,6),M(.015+cos(a)*.030,.305,sin(a)*.030,0,-a,p%2?-.12:-.05,[.026,p%2?.075:.068,.036]),f)}
        for(const s of[1,-1])S.pridaj(gula(8,6),M(s*.045,.11,0,0,0,-s*.45,[.015,.11,.030]),'#58a63f');return S});
      const kde=[];for(let k=0;k<13;k++){const a=PI*(.98+k/12*1.04)+(k%2)*.05,r=k%2?.90:.80;kde.push([cos(a)*r,sin(a)*r])}[[.86,.30],[-.88,.26],[.74,.52],[-.76,.50]].forEach(q=>kde.push(q));const prve=[];
      const b=kde.map(([x,z],k)=>{const f=k%6,m=prve[f]?klon(g,prve[f]):prve[f]=pridajM(g,mesh[f]);m.position.set(x,vys(x,z),z);m.scale.setScalar(.95+.35*((k*7)%5)/5);return m});return t=>b.forEach((m,k)=>{m.rotation.z=.10*sin(t*1.3+k*.8);m.rotation.x=.06*sin(t*1.1+k)})},
    vrstvy(g){const obl=q=>{const a=q*2*PI,r=.5+.10*Math.abs(sin(a*2.5+.4));return[cos(a)*r*1.5,Math.max(sin(a)*r,-.28)]},S=new Siet;[['#f7f3ea',.0,.05,1],['#2463b8',-.05,.0,1.16],['#f7c325',-.10,-.05,1.32],['#d8312a',-.17,-.10,1.48]].forEach(([f,a,b,s])=>S.pridaj(plocha(a,b,obl,50),M(0,0,0,0,0,0,[.12*s,.12*s,.8]),f));const a=pridajM(g,S),b=[a,klon(g,a),klon(g,a),klon(g,a)];
      return t=>b.forEach((m,k)=>{const q=[2.80,.28,3.75,-.55][k]+.14*sin(t*.3+k);m.position.set(cos(q)*1.02,.30+.05*sin(t+k*2)+(k%2)*.14,sin(q)*1.02);m.rotation.y=.35*sin(t*.5+k);m.scale.setScalar(k%2?.8:1.05)})},
    vlny(g){const V=[];const S=k=>{const s=new Siet;for(let r=0;r<11;r++){s.pridaj(plocha(-.006,.006,q=>{const a=q*2*PI,y=sin(a)*.5+.5;return[cos(a)*(.012+.048*y),y*.27]},16,[0,.14]),M(),(r+k)%2?'#ffe0a0':['#0e6a74','#c8442a','#e8a02c'][k%3],0,[0,0,0])}return s};
      for(let k=0;k<4;k++){const w=new THREE.Group;g.add(w);const l=[];let zak=[];for(let r=0;r<11;r++){const f=r%2?'#ffe6b4':['#0e6a74','#c8442a','#0e6a74','#c8442a'][k],key=f;let m=zak[key];const s=m?klon(w,m):zak[key]=pridajM(w,new Siet().pridaj(plocha(-.006,.006,q=>{const a=q*2*PI,y=sin(a)*.5+.5;return[cos(a)*(.012+.036*y),y*.30]},16,[0,.16]),M(),f).pridaj(gula(6,4),M(0,.285,0,0,0,0,.016),'#ffcf5a',.2));s.position.z=(r-5)*.0035;l.push(s)}const q=[2.72,.38,3.65,-.55][k];w.position.set(cos(q)*.97,.06,sin(q)*.97);w.rotation.y=k%2?-.35:.35;V.push(l)}
      return t=>V.forEach((l,k)=>{const o=.10+.17*(.5+.5*sin(t*.9+k*1.7));l.forEach((m,r)=>m.rotation.z=(r-5)*o)})},
    srdce(g){const pl=plocha(-.5,.5,q=>[cos(q*2*PI),sin(q*2*PI)],56),KR=[[2.80,.30,.20,0],[.30,.26,.21,1],[3.62,.50,.17,2],[-.50,.46,.18,3],[4.10,.80,.14,4],[-1.02,.78,.15,5],[2.30,.22,.13,6],[.86,.20,.12,7]];
      const V=KR.map(([a,y,r,d])=>{const m=new THREE.Mesh(new Siet().pridaj(pl,M(0,0,0,0,0,0,[1,1,.16]),'#0d0a0b').mesh(null).geometry,kruhM(d));g.add(m);return m});
      let bl=1;return(t,dt,o)=>{bl+=((o.krok?0:1)-bl)*(1-Math.exp(-dt*6));V.forEach((m,k)=>{const[a,y,r]=KR[k],q=a+.05*sin(t*.4+k*1.7),R=k>5?.98:1.02;m.position.set(cos(q)*R,y+.03*sin(t*1.1+k*2.1),sin(q)*R);m.rotation.set(-.22,.38*sin(t*.55+k*1.3),0);m.scale.setScalar(r*(1+.05*Math.pow(Math.abs(sin(t*2.6+k*.9)),10))*(k>5?bl||.001:1));m.visible=k<6||bl>.02})}},
    kridla(g,vys,v){const S=new Siet;for(let r=0;r<3;r++)for(let k=0;k<9-r;k++){const a=1.30-k*.185-r*.06,L=(.44-k*.026)*(1-r*.27),x=.03+k*.030;S.pridaj(gula(8,6),M(x+cos(a)*L/2,.02-k*.012+sin(a)*L/2,.012*r+k*.002,0,0,a,[L/2,.036-.004*r,.010]),['#dfe9f6','#ffffff','#b9cde6'][r])}S.pridaj(gula(10,6),M(.10,.02,.01,0,0,-.35,[.15,.045,.03]),'#ffffff');
      const P=new THREE.Group,L=new THREE.Group,a=pridajM(P,S);klon(L,a);L.scale.x=-1;g.add(P);g.add(L);const y=v.top?v.vh*AMP*.60:.5;P.position.set(v.top[0]+.13,y,v.top[1]-.10);L.position.set(v.top[0]-.13,y,v.top[1]-.10);
      const O=new Siet,gu=gula(12,8);[[0,0,.12],[.12,-.02,.09],[-.12,-.02,.10],[.05,.07,.09],[-.06,.06,.08]].forEach(([x,y,r])=>O.pridaj(gu,M(x,y,0,0,0,0,[r,r*.8,r*.8]),'#53637d'));const o=pridajM(g,O),o2=klon(g,o),bl=[.02,.0,-.05,-.13,-.005,-.13,-.045,-.27,.075,-.09,.02,-.09,.055,0],bm=mat(),B=new Siet().pridaj(vysun(bl,[7],[0,1,2,0,2,5,0,5,6,2,3,4,2,4,5],-.015,.015),M(),'#ffe14a',1),b1=pridajM(g,B,bm),b2=klon(g,b1);
      return t=>{const f=.34*sin(t*2.3);P.rotation.set(0,-f,.12*sin(t*2.3+.5));L.rotation.set(0,f,-.12*sin(t*2.3+.5));o.position.set(.86,.44+.02*sin(t),.34);o2.position.set(-.90,.38+.02*sin(t+2),.10);o2.scale.setScalar(.85);b1.position.set(.86,.40,.36);b2.position.set(-.90,.35,.12);const z=x=>x%3.1<.10||(x%3.1>.18&&x%3.1<.34);b1.visible=z(t);b2.visible=z(t+1.4)}},
    rozeta(g,vys){const S=new Siet,K=11,os=k=>{const f=k/K;return[f*.30,.34*sin(f*2.0),0]};S.pridaj(rura(Array.from({length:K+1},(_,k)=>os(k)),f=>.010*(1.1-f),5),M(),'#3c6b25');for(let k=1;k<=K;k++){const[x,y]=os(k),L=.12*sin(PI*(.16+.80*k/K))+.012;for(const s of[1,-1])S.pridaj(gula(6,4),M(x+.012,y-.012,s*L/2,s*.28,-s*.35,.5-k*.10,[.016,.005,L/2]),k%2?'#4f9a35':'#77bd45')}
      const a=pridajM(g,S),b=[];for(let k=0;k<15;k++){const m=k?klon(g,a):a,q=k<11?PI*(1.0+k/10*1.0):[.25,PI-.25,.55,PI-.55][k-11],r=.80+.06*(k%2);m.position.set(cos(q)*r,vys(cos(q)*r,sin(q)*r)-.01,sin(q)*r);m.scale.setScalar(.85+.4*((k*5)%4)/4);m.userData.q=-q+(k%3-1)*.35;b.push(m)}return t=>b.forEach((m,k)=>{m.rotation.set(0,m.userData.q,.10*sin(t*1.1+k*.9)+.08)})},
    labut(g,vys){const S=new Siet,b='#ffffff',gu=gula(12,8);S.pridaj(gu,M(0,.05,0,0,0,.10,[.135,.062,.078]),b);S.pridaj(gu,M(-.125,.085,0,0,0,-.55,[.055,.022,.035]),b);for(const s of[1,-1]){S.pridaj(gu,M(-.03,.085,s*.055,s*.25,s*.10,-.22,[.115,.050,.022]),'#f1f6fb');S.pridaj(gu,M(-.075,.115,s*.050,s*.3,s*.1,-.45,[.075,.030,.016]),b)}
      const K=[];for(let k=0;k<=14;k++){const f=k/14;K.push([.105+.060*sin(f*PI*1.05)-.052*f*0+(f>.55?(f-.55)*.10:0)-.05*sin(f*PI*2)*.6,.05+.20*sin(Math.min(f*1.75,PI/2))+(f>.86?-(f-.86)*.12:0),0])}S.pridaj(rura(K,f=>.028-.012*f,8),M(),b);const h=K[14];S.pridaj(gu,M(h[0]+.012,h[1]+.002,0,0,0,-.3,[.034,.024,.022]),b);S.pridaj(rot([[.012,0],[.009,.02],[0,.045]],8),M(h[0]+.040,h[1]-.007,0,0,0,-PI/2-.3),'#ff8a1f');S.pridaj(gu,M(h[0]+.040,h[1]+.006,0,0,0,0,[.010,.010,.013]),'#1b1512');for(const s of[1,-1])S.pridaj(gu,M(h[0]+.022,h[1]+.008,s*.019,0,0,0,.0045),'#111111');
      const a=pridajM(g,S),L=[a,klon(g,a),klon(g,a)];return t=>L.forEach((m,k)=>{const q=[.55,1.45,2.5][k]+.42*sin(t*.16+k*.9)+(k-1)*.06,sm=cos(t*.16+k*.9)>0?1:-1,r=.86;m.position.set(cos(q)*r,vys(cos(q)*r,sin(q)*r)*.5+.012+.006*sin(t*2+k),sin(q)*r);const c=-q-sm*PI/2;let d=((c-(m.userData.y??c))%(2*PI)+3*PI)%(2*PI)-PI;m.userData.y=(m.userData.y??c)+d*.03;m.rotation.set(.03*sin(t*1.7+k),m.userData.y,.03*sin(t*2+k));m.scale.setScalar([1.25,1.0,.85][k])})},
    nas(g){const b=[['#ffce4a','#d8252b','#4a2170'],['#ff8fd0','#6a37a8','#2a154a'],['#8ff0e0','#246a9a','#20164a']].map(f=>pridajM(g,otaznik(.26,false,f))),L=[...b,klon(g,b[0]),klon(g,b[1]),klon(g,b[2]),klon(g,b[0])];return t=>L.forEach((m,k)=>{const q=k/7*2*PI+t*.14;m.position.set(cos(q)*.99,.16+.10*sin(t*.9+k*1.9)+(k%2)*.22,sin(q)*.99);m.rotation.set(0,sin(t*.8+k)*.7,.25*sin(t*1.1+k*2));m.scale.setScalar(.8+.35*(k%3)/2)})}};
  /* ---------- počasie: 0 srdcia, 1 lupene, 2 dážď, 3 sneh, 4 svetlušky, 5 vietor, 6 konfety, 7 iskry ---------- */
  function pocasie(w){const n=[34,40,70,60,34,44,40,46][w.poc],g=new THREE.BufferGeometry,A=new Float32Array(n*3),C=k=>new THREE.Vector3(...rgb(w.pf[k]));for(let i=0;i<n*3;i++)A[i]=(Math.sin((i+1)*78.233*(w.pas+1))*43758.5453)%1*.5+.5;g.setAttribute('position',new THREE.BufferAttribute(A,3));
    const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{...u,uPx:px,uA:{value:C(0)},uB:{value:C(1)}},transparent:true,depthWrite:false,vertexShader:`#define T ${w.poc}
      uniform float uPx,uT;varying float f,h,a;void main(){vec3 s=position;h=s.z;float v=.5+.5*s.x,t,y;vec3 p;float A=s.x*6.2832,R=sqrt(s.y)*1.02;
      #if T==2
      t=fract(s.z+uT*1.5*v);y=.62*(1.-t);p=vec3(cos(A)*R,y,sin(A)*R);
      #elif T==0
      t=fract(s.z+uT*.10*v);y=.05+.95*t;R*=.95;p=vec3(cos(A)*R+.05*sin(uT+A*3.),y,sin(A)*R);
      #elif T==4
      t=fract(s.z+.5);y=.10+.65*s.z+.06*sin(uT*.7+A*4.);p=vec3(cos(A+.2*sin(uT*.3+A))*(.35+.65*s.y),y,sin(A+.2*sin(uT*.3+A))*(.35+.65*s.y));t=.5;
      #elif T==5
      t=fract(s.z+uT*.10);A+=uT*.9*v;R=.72+.38*s.y;y=.10+.65*s.z;p=vec3(cos(A)*R,y+.03*sin(A*3.),sin(A)*R);t=.5;
      #elif T==7
      t=.5;y=.05+.95*s.z;R=.45+.62*s.y;p=vec3(cos(A+uT*.06)*R,y,sin(A+uT*.06)*R);
      #else
      t=fract(s.z+uT*.13*v);y=.98*(1.-t);p=vec3(cos(A)*R+.07*sin(uT*.9+A*5.),y,sin(A)*R+.05*cos(uT*.8+A*3.));
      #endif
      vec4 q=modelViewMatrix*vec4(p,1.);float d=-q.z;gl_PointSize=clamp(uPx*(T==2?.036:T==4?.060:T==5?.060:T==7?.050:T==3?.030:.040)*(.7+.6*s.y)/d,2.,60.);f=smoothstep(0.,.12,t)*smoothstep(1.,.85,t);
      #if T==4
      f*=.35+.65*pow(.5+.5*sin(uT*2.*v+A*5.),2.);
      #elif T==7
      f*=pow(.5+.5*sin(uT*2.4*v+A*7.),4.);
      #elif T==5
      f*=.75;
      #endif
      a=uT*(1.+s.y)+A;gl_Position=projectionMatrix*q;}`,
      fragmentShader:`#define T ${w.poc}
      uniform vec3 uA,uB;varying float f,h,a;void main(){vec2 p=(gl_PointCoord-.5)*2.;p.y=-p.y;float m=0.;vec3 c=mix(uA,uB,step(.5,fract(h*7.)));
      #if T==0
      p*=1.15;p.y-=.05;float x=abs(p.x);m=smoothstep(.06,-.06,length(vec2(p.x,p.y-.62*sqrt(x)))-.78);
      #elif T==1
      float s=sin(a),k=cos(a);p=mat2(k,s,-s,k)*p;m=smoothstep(.1,-.1,length(vec2(p.x*(1.6+.8*sin(a*1.7)),p.y))-.8);
      #elif T==2
      m=smoothstep(.12,.0,abs(p.x))*smoothstep(1.,.3,abs(p.y))*.8;
      #elif T==3
      float r=length(p),q=abs(sin(atan(p.y,p.x)*3.+a*.3));m=smoothstep(.95,.7,r)*max(smoothstep(.45,.0,q*r*1.4),smoothstep(.4,.2,r));
      #elif T==4
      float r=length(p);m=exp(-r*r*5.)*.8+smoothstep(.28,.1,r);
      #elif T==5
      m=smoothstep(.10,.0,abs(p.y+.18*sin(p.x*2.6+a)))*smoothstep(1.,.2,abs(p.x));
      #elif T==6
      float s=sin(a),k=cos(a);p=mat2(k,s,-s,k)*p;m=step(abs(p.x),.62)*step(abs(p.y),.62*abs(sin(a*1.9))+.08);
      #else
      float r=length(p);m=max(smoothstep(.14,.0,abs(p.x)*abs(p.y)*6.)*smoothstep(1.,.1,r),exp(-r*r*14.));
      #endif
      m*=f;if(m<.02)discard;gl_FragColor=vec4(c,m);}`}));m.frustumCulled=false;m.renderOrder=5;return m}
  /* ---------- všetko pre jednu horu ---------- */
  return function(v,id,vys){const g=new THREE.Group,w=SVETY[id];v.sk.add(g);const poh=OZD[id](g,vys,v),poc=pocasie(w);v.sk.add(poc);
    const drz=new THREE.Group,na=id==='nas'?otaznik(.95):napis(id);if(id==='nas')na.position.y=1.02;drz.add(na);v.sk.add(drz);let tab=null,ts=0;if(id==='nas'){tab=tabula();v.sk.add(tab)}
    let hh=0,sc=0;
    return{vidno(x){if(!x){g.visible=poc.visible=drz.visible=false;if(tab)tab.visible=false}},poh(t,dt,o){ // o: v (1 = prehľad), el, akt, nad, r, kam
      g.visible=o.r>.03;g.scale.setScalar(clamp(o.r*1.15-.1)||.001);if(g.visible)poh(t,dt,o);poc.visible=o.r>.6;
      hh+=((o.nad?1:0)-hh)*(1-Math.exp(-dt*9));const c=o.ukaz?1:0;sc+=(c-sc)*(1-Math.exp(-dt*(o.ukaz?1.9:7)));drz.visible=sc>.02;
      if(drz.visible){drz.rotation.set(-o.el+.16,0,0);na.rotation.y=.20*sin(t*.55+w.pas*1.3)+(id==='nas'?.45*sin(t*.9):0);na.rotation.x=.05*sin(t*.7+w.pas);const U=na.material.uniforms;U.uS.value=sc;U.uH.value=hh;na.scale.setScalar((id==='nas'?clamp(sc):1)*(1+.08*hh)||.001)}
      if(tab){ts+=((o.tab?1:0)-ts)*(1-Math.exp(-dt*3));tab.visible=ts>.02;tab.scale.setScalar(ts*.66||.001);tab.position.set(v.top[0],v.vh*AMP+.40+.02*sin(t*1.2),v.top[1]+.05);tab.rotation.set(-.22,.12*sin(t*.6),.015*sin(t*.9))}}}}
};
