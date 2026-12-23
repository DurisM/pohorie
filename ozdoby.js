// Svet každej hory: farby, 3D nápis, ozdoby a počasie. Obrysy písmen sú v lib/pismena.js (zdroj/pismena.py).
window.SVETY={
  // voda = hladina v šálke, pena = kresba na hore, skala = svahy, nebo = [obzor, zenit], pocasie: pozri tvary častíc nižšie
  vsrdci: {voda:'#c4384f',pena:'#ffe1e4',skala:'#99304a',nebo:['#ffb3b0','#8c4a86'],pas:0,poc:0,pf:['#ff5d73','#ffd0d6']},
  tulipan:{voda:'#6fae3c',pena:'#fff3cf',skala:'#7f8a34',nebo:['#ffe9b8','#6fb4dc'],pas:1,poc:1,pf:['#ff8fb0','#ffd35c']},
  vrstvy: {voda:'#2a74bd',pena:'#fff6e4',skala:'#d8402f',nebo:['#ffe0a8','#3f7fc4'],pas:2,poc:6,pf:['#f6c12f','#2a74bd']},
  vlny:   {voda:'#d79a3f',pena:'#ffe9c2',skala:'#b9562c',nebo:['#ffd79a','#3f8f93'],pas:3,poc:5,pf:['#fff2d4','#ffd890']},
  srdce:  {voda:'#120e0f',pena:'#ffffff',skala:'#d3141a',nebo:['#c9282b','#140b0d'],pas:4,poc:6,pf:['#e3191f','#ffffff']},
  kridla: {voda:'#24406a',pena:'#f3e3bf',skala:'#6b4a35',nebo:['#8f8fb4','#1c2a52'],pas:5,poc:8,pf:['#f3dfb8','#b07a48']},
  rozeta: {voda:'#1f6a50',pena:'#cfe894',skala:'#3b5e2b',nebo:['#cfe6b0','#2f6a63'],pas:6,poc:4,pf:['#fff27a','#c9ff7a']},
  labut:  {voda:'#3fa9bd',pena:'#ffffff',skala:'#86a9c4',nebo:['#d9f1f6','#5b9cc9'],pas:7,poc:3,pf:['#ffffff','#e6f7ff']},
  yolo:   {voda:'#41468c',pena:'#ffffff',skala:'#e2559b',nebo:['#5f629f','#2a2d57'],pas:9,poc:9,pf:['#ff6fb1','#ffb0d4']},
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
    kridla:{v:[['#ffd98c',.04,.20,.10],['#3a2214',-.40,.06]],r:.05,kov:.35,oci:[1,7]},
    rozeta:{v:[['#c6f06a',.05,.18],['#1e5a2c',-.38,.07]],r:.05},
    labut:{v:[['#ffffff',.10,.20],['#8fdcea',.02,.11],['#17607c',-.40,.04]],r:.06},
    yolo:{v:[['#ffffff',.08,.20,.12],['#0b0a12',-.02,.09],['#0b0a12',-.46,-.02]],r:.02,max:.70}};
  const oblukL=(()=>{const t=[0];for(let k=1;k<=200;k++){const a=k/200*PI,b=(k-1)/200*PI;t.push(t[k-1]+Math.hypot(1.14*(cos(a)-cos(b)),1.16*(sin(a)-sin(b))))}return t})();
  const naObluku=s=>{const c=clamp(s,0,oblukL[200]);let k=1;while(k<200&&oblukL[k]<c)k++;const f=(c-oblukL[k-1])/(oblukL[k]-oblukL[k-1]),a=PI-(k-1+f)/200*PI;return{x:1.14*cos(a),y:1.16*sin(a),r:Math.atan2(-1.16*cos(a),1.14*sin(a))}};
  function napis(id){
    const S=new Siet,A=P[id].riadky[0],st=STYL[id]||{r:0},adv=A.map(x=>x.a+st.r),sum=adv.reduce((a,b)=>a+b),vel=clamp(2.72/sum,.2,st.max||.44),L=oblukL[200];let s=L/2-sum*vel/2,q=0;
    A.forEach((pi,k)=>{const a=adv[k]*vel,o=naObluku(s+a/2),f=k/A.length,l=[o.x,o.y,f];s+=a;if(!pi.v[0].length)return;q++;
      const m=M(0,0,0,0,0,o.r,vel),ox=-pi.a/2,c=cos(o.r),d=sin(o.r),kam=(x,y)=>{m.x=o.x+(x*c-y*d)*vel;m.y=o.y+(x*d+y*c)*vel;return m};
      st.v.forEach(([F,z0,z1,zi],w)=>pis(S,pi.v[w],kam(ox,0),z0,z1,Array.isArray(F)?F[(q-1)%F.length]:F,zi||0,l));
      if(st.oci&&st.oci.includes(k)){const g=gula(14,8),oko=(x,y,z,r,h,f,e)=>{const n=kam(x,y);S.pridaj(g,{...n,z:z*vel,s:[r*vel,r*vel,h*vel]},f,e,l)};oko(0,.262,.13,.165,.10,'#fff3d6',.15);oko(0,.262,.17,.125,.10,'#ffb019',.45);oko(0,.262,.215,.068,.085,'#120c0a',0);oko(-.028,.292,.285,.022,.02,'#ffffff',1)}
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
  // jeleň s postavičkou, v štýle sov a labutí: guľaté tvary, svetlé brucho a bodky, hlava s parožím sa hýbe samostatne
  const jelen=()=>{const G=gula(14,10),D=gula(8,6),H='#a8642f',T='#7a431f',K='#f6e3bd',C='#2b1a12',R='#e0bd84',S=new Siet,o=new THREE.Group,h=new THREE.Group,us=[],e=(S,x,y,z,s,f,r=[0,0,0],zi=0,g=G)=>S.pridaj(g,M(x,y,z,...r,s),f,zi),ru=(S,l,a,b,f)=>S.pridaj(rura(l,q=>a+(b-a)*q,9),M(),f);
    e(S,-.02,.63,0,[.34,.150,.145],H);e(S,.21,.665,0,[.165,.185,.150],H);e(S,-.24,.655,0,[.180,.170,.155],H);e(S,-.01,.575,0,[.290,.115,.128],K);e(S,.30,.655,0,[.095,.150,.110],K,[0,0,-.25]);
    ru(S,[[.20,.68,0],[.29,.82,0],[.36,.95,0],[.40,1.05,0]],.140,.082,H);ru(S,[[.30,.66,0],[.365,.80,0],[.415,.92,0],[.445,1.01,0]],.085,.050,K);
    for(const s of[1,-1]){const z=s*.085;e(S,-.27,.56,z,[.105,.150,.070],H,[0,0,-.15]);e(S,.22,.56,z,[.075,.130,.062],H);
      const no=s>0?[[.24,.52,z],[.38,.43,z],[.36,.30,z],[.33,.24,z]]:[[.23,.50,z],[.24,.31,z],[.235,.16,z],[.24,.05,z]],za=[[-.27,.50,z],[-.24+s*.04,.36,z],[-.34+s*.04,.24,z],[-.32+s*.04,.05,z]];
      ru(S,no,.050,.027,H);ru(S,za,.062,.027,H);for(const l of[no,za]){const q=l[3];e(S,q[0],q[1]+.045,q[2],[.032,.040,.032],K,[0,0,0],0,D);e(S,q[0]+.008,q[1]-.012,q[2],[.042,.036,.036],C,[0,0,0],0,D)}
      [[-.30,.740],[-.20,.745],[-.10,.725],[.02,.722],[.12,.735],[-.25,.670],[-.14,.665],[-.03,.660],[.08,.670]].forEach(([x,y],k)=>{let m=0;for(const[X,Y,a,b,c]of[[-.02,.63,.34,.150,.145],[.21,.665,.165,.185,.150],[-.24,.655,.180,.170,.155]]){const q=1-((x-X)/a)**2-((y-Y)/b)**2;if(q>0)m=Math.max(m,c*Math.sqrt(q))}const r=k%2?.017:.021;e(S,x,y,s*m,[r,r,.010],K,[-s*Math.min(1.1,(y-.62)*7),0,0],0,D)})}
    e(S,-.425,.735,0,[.055,.075,.050],K,[0,0,.55]);e(S,-.405,.765,0,[.045,.065,.046],T,[0,0,.55]);
    const L=new Siet;e(L,.030,.075,0,[.120,.112,.108],H,[0,0,-.15]);e(L,.135,.030,0,[.105,.066,.068],H,[0,0,-.22]);e(L,.145,.010,0,[.096,.052,.064],K,[0,0,-.22]);e(L,.232,.022,0,[.032,.030,.036],C);e(L,.222,.040,.010,[.008,.006,.010],'#ffffff',[0,0,0],1,D);e(L,.02,.165,0,[.060,.030,.060],T);
    for(const s of[1,-1]){e(L,.098,.098,s*.074,[.038,.042,.030],K,[0,-s*.5,0]);e(L,.108,.098,s*.082,[.026,.032,.024],C,[0,-s*.5,0]);e(L,.126,.110,s*.098,[.009,.010,.008],'#ffffff',[0,0,0],1,D);
      const P=l=>l.map(([x,y,z])=>[x,y,z*s]),b=(l,a,c)=>{const q=P(l);ru(L,q,a,c,R);e(L,...q[q.length-1],[c,c,c],R,[0,0,0],0,D)};
      b([[.00,.150,.045],[-.05,.260,.105],[-.12,.375,.165],[-.14,.500,.200],[-.10,.625,.205]],.028,.015);b([[-.02,.205,.075],[.07,.255,.105],[.12,.345,.115]],.021,.013);b([[-.10,.340,.148],[.00,.405,.175],[.04,.505,.180]],.020,.013);b([[-.14,.480,.195],[-.23,.540,.225],[-.25,.630,.235]],.018,.012);
      const U=new Siet,u_=new THREE.Group;e(U,0,.0,s*.070,[.026,.040,.085],H);e(U,.014,.003,s*.072,[.018,.027,.066],'#e8a58c');pridajM(u_,U);u_.position.set(-.02,.120,s*.075);h.add(u_);us.push([u_,s])}
    pridajM(o,S);pridajM(h,L);h.position.set(.40,1.03,0);o.add(h);
    // postavička z fotky: béžová čiapka, okuliare, kučery, čierna prešívaná bunda; stojí oproti jeleňovi a občas mu dá pusu
    const f=new THREE.Group,fh=new THREE.Group,B=new Siet,F=new Siet,cb='#2b2a35',cb2='#3a3947',pl='#f0c3a0',vl='#6e4226',vl2='#8f5a34',ci='#d8c3a3',ci2='#c3ab88';
    for(const s of[1,-1]){ru(B,[[0,.40,s*.060],[.005,.22,s*.062],[0,.05,s*.062]],.066,.048,'#23222b');e(B,.022,.025,s*.064,[.078,.034,.046],'#17151a');
      ru(B,[[-.01,.79,s*.115],[-.02,.66,s*.178],[.03,.50,s*.182]],.060,.050,cb2);e(B,.036,.462,s*.180,[.030,.038,.028],pl,[0,0,0],0,D)}
    [[.41,.150,.160],[.50,.158,.170],[.59,.156,.168],[.68,.148,.160],[.77,.128,.146]].forEach(([y,a,c],k)=>e(B,0,y,0,[a,.066,c],k%2?cb2:cb));e(B,-.085,.850,0,[.095,.066,.135],cb2,[0,0,.35]);ru(B,[[0,.80,0],[.005,.93,0]],.070,.055,cb);
    e(F,.015,.125,0,[.112,.122,.108],pl);e(F,.126,.112,0,[.022,.018,.018],pl,[0,0,0],0,D);e(F,.116,.066,0,[.018,.012,.022],'#d2606a',[0,0,0],0,D);
    e(F,-.050,.105,0,[.105,.130,.122],vl);for(let k=0;k<30;k++){const a=PI*(.60+.80*(k%6)/5),y=.10-.066*Math.floor(k/6),q=.118+.012*(k%3)-(y<-.10?.012:0),r=.034+.006*((k*7)%4)/3;e(F,-.022+cos(a)*q*.95,y+(k%2)*.028,sin(a)*q*1.02,[r,r*1.15,r],k%3?vl:vl2,[0,0,0],0,D)}
    e(F,-.028,.225,0,[.124,.105,.120],ci,[0,0,.30]);e(F,-.080,.262,0,[.110,.078,.092],ci,[0,0,-.50]);ru(F,Array.from({length:21},(_,k)=>{const a=k/20*2*PI,x=cos(a)*.119;return[-.008+x,.196+x*.22,sin(a)*.117]}),.027,.027,ci2);
    for(const s of[1,-1]){const z=s*.047;ru(F,Array.from({length:15},(_,k)=>{const a=k/14*2*PI;return[.119-s*s*.012*Math.abs(sin(a))*.5,.126+.031*sin(a),z+.034*cos(a)]}),.0062,.0062,'#17151a');ru(F,[[.108,.130,s*.082],[.050,.136,s*.113],[-.01,.136,s*.118]],.006,.006,'#17151a');
      ru(F,[[.112,.126,z-.018],[.116,.117,z],[.110,.126,z+.018]],.0055,.0055,'#3a2015');e(F,.098,.082,s*.066,[.014,.015,.020],'#ee9c8c',[0,-s*.6,0],0,D)}
    ru(F,[[.121,.130,-.014],[.124,.133,0],[.121,.130,.014]],.005,.005,'#17151a');
    pridajM(f,B);pridajM(fh,F);fh.position.set(0,.90,0);f.add(fh);f.position.set(.835,0,-.01);f.rotation.y=PI+.22;o.add(f);
    const sr=pridajM(o,new Siet().pridaj(srdceG(.5),M(0,0,0,0,0,0,.062),'#e3203c',.25));
    return[o,t=>{const k=t*.21,c=Math.floor(k),p=clamp((k-c)*5),q=p*p*(3-2*p),ot=n=>[0,.50,0,-.40][(n%4+4)%4],hl=x=>{x=clamp(x);return x*x*(3-2*x)},z=(c%2+2)%2?0:k-c,b=hl((z-.28)*7)*hl((.80-z)*7),v=clamp((z-.42)/.55);h.rotation.set(0,ot(c-1)+(ot(c)-ot(c-1))*q,.04+.05*sin(t*.8)*(1-b),'YXZ');
      f.position.x=.835-.072*b;f.rotation.z=-.035*b+.012*sin(t*1.3)*(1-b);fh.rotation.set(.05*sin(t*.7)*(1-b),0,.20+.10*b);sr.visible=v>0&&v<1;sr.position.set(.76+.03*sin(v*9),1.30+.42*v,.02);sr.rotation.y=.6*sin(t*2);sr.scale.setScalar(Math.min(1,v*5,(1-v)*4)*1.15||.001);us.forEach(([m,s],j)=>{const z=(t*.27+j*.4)%1;m.rotation.x=-s*(.25+(z<.12?.35*Math.abs(sin(z/.12*2*PI)):0))});o.scale.y=o.scale.x*(1+.008*sin(t*1.8))}]};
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
    // sovy na stromoch: hlavu otáčajú samostatne, očami žmurkajú; štvrtá krúži okolo vrcholu
    kridla(g,vys,v){const G=gula(11,8),D=gula(8,6),kuz=rot([[1,0],[.55,.5],[0,1]],7),lp=(S,x,y,z,s,f,r=[0,0,0],zi=0)=>S.pridaj(G,M(x,y,z,...r,s),f,zi);
      const FAR=[['#8a5a34','#f0dcb4','#5e3a20','#b98350'],['#a9a7ad','#fbf6ea','#77747e','#d3d0d2'],['#b4713a','#ffe9c4','#7c4620','#d99a58']]; // chrbát, brucho, tmavé pierka, svetlé pierka
      const telo=(F,let_)=>{const S=new Siet;lp(S,0,.112,0,[.086,.118,.076],F[0]);lp(S,0,.098,.020,[.069,.098,.066],F[1]);
        for(let r=0;r<4;r++)for(let k=0;k<4-(r%2);k++){const x=(k-(3-(r%2))/2)*.030,y=.150-r*.031,q=1-(x/.069)**2-((y-.098)/.098)**2;if(q>.05)S.pridaj(D,M(x,y,.020+.066*Math.sqrt(q),.25,0,0,[.0085,.013,.005]),F[2])}
        for(const s of[1,-1]){if(!let_){lp(S,s*.080,.112,-.004,[.026,.092,.060],F[2],[.10,0,s*.13]);for(let k=0;k<3;k++)lp(S,s*(.090-k*.006),.118-k*.030,.012-k*.016,[.020,.044,.036],F[k%2?0:3],[.25,0,s*.16])}
          for(let k=-1;k<2;k++)S.pridaj(D,M(s*.034+k*.012,.004,.050,0,0,0,[.007,.009,.018]),'#f0a02c')}
        for(let k=-1;k<2;k++)lp(S,k*.022,.015,-.066,[.018,.070,.010],k?F[0]:F[2],[.42,0,k*.14]);return S};
      const hlava=F=>{const S=new Siet;lp(S,0,.040,0,[.082,.068,.070],F[0]);for(const s of[1,-1]){lp(S,s*.034,.038,.042,[.044,.046,.030],F[2],[0,s*.34,0]);lp(S,s*.034,.038,.047,[.038,.040,.030],F[1],[0,s*.34,0]);S.pridaj(kuz,M(s*.050,.078,.004,.10,0,-s*.50,[.024,.066,.016]),F[2]);S.pridaj(kuz,M(s*.049,.078,.010,.10,0,-s*.50,[.014,.050,.012]),F[3])}
        lp(S,0,.066,.056,[.012,.030,.016],F[0],[-.25,0,0]);S.pridaj(kuz,M(0,.034,.072,PI-.28,0,0,[.012,.036,.013]),'#f39a26');return S};
      const oci=new Siet;for(const s of[1,-1]){oci.pridaj(G,M(s*.036,0,.066,0,s*.30,0,[.025,.025,.016]),'#ffc021',.30);oci.pridaj(G,M(s*.0375,0,.0745,0,s*.30,0,[.0145,.0145,.011]),'#120c0a');oci.pridaj(D,M(s*.0375-.005,.006,.0845,0,0,0,.0042),'#ffffff',1)}
      let oM=null;const sova=(k,let_)=>{const o=new THREE.Group,h=new THREE.Group,F=FAR[k];pridajM(o,telo(F,let_));pridajM(h,hlava(F));const e=oM?klon(h,oM):oM=pridajM(h,oci);e.position.y=.040;h.position.y=.200;o.add(h);g.add(o);return{o,h,e}};
      // strom: krivý kmeň s koreňmi a dutinou, konáre, olistené chumáče a machový ostrovček
      const K1='#6a4630',K2='#4a2f20',strom=(maly)=>{const S=new Siet,kon=(b,r0,r1,f=K1)=>S.pridaj(rura(b,q=>r0+(r1-r0)*q,7),M(),f);S.pridaj(G,M(0,-.005,0,0,0,0,[.135,.034,.120]),'#4e6b3c');
        kon([[.02,0,0],[.0,.10,.0],[-.035,.24,-.01],[-.02,.38,-.02],[.035,.52,-.03],[.03,.64,-.03]],.052,.020);for(let k=0;k<5;k++){const a=k*1.256+.3;kon([[.015,.075,0],[cos(a)*.055,.030,sin(a)*.055],[cos(a)*.115,.012,sin(a)*.10]],.024,.007,k%2?K2:K1)}
        kon([[-.03,.235,-.01],[.06,.262,.05],[.15,.258,.075],[.235,.285,.07]],.027,.012);kon([[-.02,.40,-.02],[-.10,.47,.01],[-.17,.56,.0]],.020,.008);kon([[.03,.50,-.03],[.12,.57,-.05],[.19,.65,-.05]],.018,.007);kon([[-.03,.27,-.01],[-.10,.30,.03],[-.15,.36,.05]],.015,.006,K2);
        S.pridaj(G,M(-.005,.150,.040,0,0,0,[.020,.030,.012]),'#1a100b');for(let k=0;k<7;k++)S.pridaj(D,M(-.005+cos(k*.9)*.023,.150+sin(k*.9)*.033,.043,0,0,0,.0075),K2);
        const li=['#2f5c46','#3d7355','#4f8a5c'];[[.03,.70,-.03,.135],[-.17,.60,.0,.095],[.20,.68,-.05,.10],[-.07,.68,.02,.10],[.12,.74,.0,.095],[-.155,.385,.05,.050],[.245,.305,.07,.038]].slice(0,maly?6:7).forEach(([x,y,z,r],c)=>{for(let k=0;k<(r>.09?6:3);k++){const a=k*2.4+c,q=k?.55:0;S.pridaj(D,M(x+cos(a)*r*q,y+(k%3-1)*r*.30,z+sin(a)*r*q,0,a,0,[r*.62,r*.46,r*.58]),li[(k+c)%3])}});return S};
      const T1=pridajM(g,strom()),ST=[[T1,-.69,.44,1.12,.25],[klon(g,T1),.83,-.18,.95,-.55],[klon(g,T1),-.80,-.20,.74,.55]];ST.forEach(([m,x,z,s,q])=>{m.position.set(x,vys(x,z)+.005,z);m.scale.setScalar(s);m.rotation.y=q});
      const smrek=new Siet;S3(smrek);function S3(S){S.pridaj(rura([[0,0,0],[0,.08,0]],.012,6),M(),K2);for(let k=0;k<4;k++)S.pridaj(kuz,M(0,.045+k*.062,0,0,k*.6,0,[.082-k*.017,.105,.082-k*.017]),['#234a40','#2c5a4a','#356a54','#437c60'][k])}
      let s0=null;[[3.52,.93],[3.86,.90],[4.10,.96],[4.42,.88],[4.70,.95],[5.02,.89],[5.32,.96],[5.58,.90]].forEach(([a,r],k)=>{const m=s0?klon(g,s0):s0=pridajM(g,smrek),x=cos(a)*r,z=sin(a)*r;m.position.set(x,vys(x,z)-.01,z);m.scale.setScalar(.85+.5*((k*5)%4)/4)});
      const SO=ST.map(([m,,,s],k)=>{const q=sova(k),b=[[.135,.283,.070],[.10,.279,.062],[.10,.279,.062]][k];m.updateMatrix();q.o.position.set(...b).applyMatrix4(m.matrix);q.o.scale.setScalar([1.45,1.2,.92][k]);q.o.rotation.y=[.42,-.45,.40][k];q.y=q.o.position.y;return q});
      const L=sova(2,true),kr=new Siet;for(let k=0;k<8;k++){const f=k/7;kr.pridaj(D,M(.05+f*.17,-.002*k,-.050+.018*f,.0,.55-f*1.0,0,[.017,.007,.075-.022*f]),['#7c4620','#e2ab6c'][k%2])}kr.pridaj(D,M(.105,.006,.004,0,.10,0,[.125,.016,.034]),'#b4713a');kr.pridaj(D,M(.07,.010,-.020,0,.10,0,[.085,.012,.036]),'#d99a58');
      const k1=new THREE.Group,k2=new THREE.Group;const kM=pridajM(k1,kr);klon(k2,kM);k2.scale.x=-1;k1.position.set(.045,.150,-.01);k2.position.set(-.045,.150,-.01);kM.rotation.x=-PI/2;k2.children[0].rotation.x=-PI/2;L.o.scale.setScalar(1.25);L.o.add(k1,k2);
      // mesiac
      const me=plocha(-.02,.02,q=>{const n=q*2;return n<1?[cos(PI*(.5+n))*.15,sin(PI*(.5+n))*.15]:[cos(PI*(1.5-(n-1)))*.075,sin(PI*(1.5-(n-1)))*.15]},72,[-.11,0]),mS=pridajM(g,new Siet().pridaj(me,M(),'#ffe6a3',.75));
      const vrch=v.vh*AMP;return(t,dt,o)=>{SO.forEach((q,k)=>{const f=t*.23+k*1.9,c=Math.floor(f),e=clamp((f-c)*7),ot=n=>[0,.75,-.55,.25,-1.0,1.05,0][((n*3+k*2)%7+7)%7],s=e*e*(3-2*e);q.h.rotation.y=ot(c-1)+(ot(c)-ot(c-1))*s;q.h.rotation.z=.10*sin(t*.5+k*2)*(k+1)/2;const z=(t*.31+k*.37)%1;q.e.scale.y=z<.035||(z>.06&&z<.09)?.08:1;q.o.position.y=q.y+.003*sin(t*2+k);q.o.rotation.z=.025*sin(t*.8+k)});
        const a=t*.45,mv=.5+.5*sin(t*.5),kl=sin(t*6.5)*(.18+.40*mv);L.o.visible=!o.krok&&!o.ukaz;mS.visible=!o.ukaz;L.o.position.set(v.top[0]+cos(a)*.98,vrch+.02+.07*sin(t*.7),v.top[1]-.34-sin(a)*.50);L.o.rotation.set(1.15,Math.atan2(-sin(a)*.98,-cos(a)*.50),-.22,'YXZ');L.h.rotation.x=-.95;k1.rotation.y=-kl-.10;k2.rotation.y=kl+.10;
        mS.position.set(v.top[0]-.50,vrch+.24+.015*sin(t*.6),v.top[1]-.30);mS.rotation.set(0,.25*sin(t*.4),-.35)}},
    rozeta(g,vys,v){const[J,jP]=jelen(),[jx,,jz]=v.C[Math.round(.03*(v.C.length-1))];J.scale.setScalar(.19);J.position.set(jx-.075,vys(jx,jz)-.003,jz+.035);J.rotation.y=-.12;g.add(J);
      const S=new Siet,K=11,os=k=>{const f=k/K;return[f*.30,.34*sin(f*2.0),0]};S.pridaj(rura(Array.from({length:K+1},(_,k)=>os(k)),f=>.010*(1.1-f),5),M(),'#3c6b25');for(let k=1;k<=K;k++){const[x,y]=os(k),L=.12*sin(PI*(.16+.80*k/K))+.012;for(const s of[1,-1])S.pridaj(gula(6,4),M(x+.012,y-.012,s*L/2,s*.28,-s*.35,.5-k*.10,[.016,.005,L/2]),k%2?'#4f9a35':'#77bd45')}
      const a=pridajM(g,S),b=[];for(let k=0;k<15;k++){const m=k?klon(g,a):a,q=k<11?PI*(1.0+k/10*1.0):[.25,PI-.25,.55,PI-.55][k-11],r=.80+.06*(k%2);m.position.set(cos(q)*r,vys(cos(q)*r,sin(q)*r)-.01,sin(q)*r);m.scale.setScalar(.85+.4*((k*5)%4)/4);m.userData.q=-q+(k%3-1)*.35;b.push(m)}return t=>{jP(t);b.forEach((m,k)=>{m.rotation.set(0,m.userData.q,.10*sin(t*1.1+k*.9)+.08)})}},
    labut(g,vys){const S=new Siet,b='#ffffff',gu=gula(12,8);S.pridaj(gu,M(0,.05,0,0,0,.10,[.135,.062,.078]),b);S.pridaj(gu,M(-.125,.085,0,0,0,-.55,[.055,.022,.035]),b);for(const s of[1,-1]){S.pridaj(gu,M(-.03,.085,s*.055,s*.25,s*.10,-.22,[.115,.050,.022]),'#f1f6fb');S.pridaj(gu,M(-.075,.115,s*.050,s*.3,s*.1,-.45,[.075,.030,.016]),b)}
      const K=[];for(let k=0;k<=14;k++){const f=k/14;K.push([.105+.060*sin(f*PI*1.05)-.052*f*0+(f>.55?(f-.55)*.10:0)-.05*sin(f*PI*2)*.6,.05+.20*sin(Math.min(f*1.75,PI/2))+(f>.86?-(f-.86)*.12:0),0])}S.pridaj(rura(K,f=>.028-.012*f,8),M(),b);const h=K[14];S.pridaj(gu,M(h[0]+.012,h[1]+.002,0,0,0,-.3,[.034,.024,.022]),b);S.pridaj(rot([[.012,0],[.009,.02],[0,.045]],8),M(h[0]+.040,h[1]-.007,0,0,0,-PI/2-.3),'#ff8a1f');S.pridaj(gu,M(h[0]+.040,h[1]+.006,0,0,0,0,[.010,.010,.013]),'#1b1512');for(const s of[1,-1])S.pridaj(gu,M(h[0]+.022,h[1]+.008,s*.019,0,0,0,.0045),'#111111');
      const a=pridajM(g,S),L=[a,klon(g,a),klon(g,a)];return t=>L.forEach((m,k)=>{const q=[.55,1.45,2.5][k]+.42*sin(t*.16+k*.9)+(k-1)*.06,sm=cos(t*.16+k*.9)>0?1:-1,r=.86;m.position.set(cos(q)*r,vys(cos(q)*r,sin(q)*r)*.5+.012+.006*sin(t*2+k),sin(q)*r);const c=-q-sm*PI/2;let d=((c-(m.userData.y??c))%(2*PI)+3*PI)%(2*PI)-PI;m.userData.y=(m.userData.y??c)+d*.03;m.rotation.set(.03*sin(t*1.7+k),m.userData.y,.03*sin(t*2+k));m.scale.setScalar([1.25,1.0,.85][k])})},
    // hviezdy, prevrhnutá šálka s rozliatym mliekom a kocky, ktoré sa stále hádžu
    yolo(g,vys){const CI='#0b0a12',mc=(x,e)=>Math.sign(x)*Math.pow(Math.abs(x),e),hv=r=>q=>[mc(cos(q*2*PI),2.5)*r,mc(sin(q*2*PI),2.5)*r],G=gula(12,8);
      const hS=new Siet().pridaj(plocha(-.10,.10,hv(1.34),48),M(0,0,-.03),CI).pridaj(plocha(-.05,.16,hv(1),48),M(),'#ff5fa8',.30),h0=pridajM(g,hS),HV=[[2.80,.34,.120],[.22,.40,.125],[3.70,.62,.100],[-.52,.68,.110],[4.45,.86,.090],[-1.15,.92,.075]].map((q,k)=>({q,m:k?klon(g,h0):h0}));
      // šálka: obrys zvonka dnu, uško, pásik
      const S=new Siet;S.pridaj(rot([[0,0],[.060,0],[.075,.012],[.108,.085],[.120,.165],[.126,.170],[.118,.172],[.100,.090],[.066,.022],[0,.018]],22),M(),'#fffaf0');S.pridaj(rot([[.1165,.120],[.1205,.150]],22),M(0,0,0,0,0,0,[1.012,1,1.012]),'#ff5fa8',.1);S.pridaj(rura(Array.from({length:11},(_,k)=>{const a=-PI*.5+k/10*PI;return[.100+.068*cos(a),.092+.050*sin(a),0]}),.014,8),M(0,0,0,0,2.3),'#fffaf0');
      const sa=pridajM(g,S),kal=(r,n,f)=>q=>{const a=q*2*PI,c=.5+.5*sin(a*n+f);return[cos(a)*(r+r*.62*c*c*(.6+.4*sin(a*3.+f*2.))),sin(a)*(r+r*.62*c*c*(.6+.4*sin(a*2.+f)))]};
      const ml=pridajM(g,new Siet().pridaj(plocha(-.010,.008,kal(.185,7,.6),84),M(0,0,0,-PI/2,0,0,[1.35,.92,1]),'#c98f5a').pridaj(plocha(-.004,.018,kal(.125,6,1.9),72),M(.02,0,.01,-PI/2,0,0,[1.35,.90,1]),'#ffffff',.12).pridaj(G,M(.36,.006,.06,0,0,0,[.026,.010,.022]),'#ffffff').pridaj(G,M(.31,.006,-.13,0,0,0,[.018,.009,.016]),'#c98f5a').pridaj(G,M(.42,.006,-.03,0,0,0,[.015,.008,.013]),'#ffffff'));
      const k0=pridajM(g,new Siet().pridaj(G,M(0,0,0,0,0,0,[.015,.019,.015]),'#ffffff',.1)),KV=[k0,...[1,2,3,4,5].map(()=>klon(g,k0))];
      // hracie kocky
      const ko=(()=>{const a=gula(28,18),p=[],n=[];for(let i=0;i<a.p.length;i+=3){const v=[a.p[i],a.p[i+1],a.p[i+2]],d=Math.pow(v.reduce((s,x)=>s+x**8,0),1/8),w=v.map(x=>x/d),l=Math.hypot(...w.map(x=>x**7));p.push(...w);n.push(...w.map(x=>x**7/l))}return{p,n,i:a.i}})();
      const kocka=(f,b)=>{const S=new Siet().pridaj(ko,M(0,0,0,0,0,0,.062),f),o=.46,Z=[[[0,0]],[[-o,-o],[o,o]],[[-o,-o],[0,0],[o,o]],[[-o,-o],[o,o],[-o,o],[o,-o]],[[-o,-o],[o,o],[-o,o],[o,-o],[0,0]],[[-o,-o],[o,o],[-o,o],[o,-o],[-o,0],[o,0]]],st=[[1,1,0],[1,-1,5],[0,1,1],[0,-1,4],[2,1,2],[2,-1,3]];
        st.forEach(([os,zn,c])=>Z[c].forEach(([x,y])=>{const q=[0,0,0],s=[.0135,.0135,.0135];q[os]=zn*.0615;q[(os+1)%3]=x*.062;q[(os+2)%3]=y*.062;s[os]=.004;if(!c)s.forEach((v,k)=>k!==os&&(s[k]=.019));S.pridaj(G,M(...q,0,0,0,s),b)}));return pridajM(g,S)};
      const KO=[[kocka('#ffffff',CI),-.74,.48,1.30,.5],[kocka('#ff5fa8','#ffffff'),-.88,.22,1.05,1.1],[kocka('#23264a','#ff8cc2'),.93,-.06,1.0,.2]];
      const roh=new THREE.Group;g.add(roh);roh.add(sa,ml,...KV);roh.position.set(.78,Math.max(...[[.78,.44],[.66,.58],[.52,.70]].map(q=>vys(...q)))+.012,.42);roh.rotation.y=PI+.80;ml.position.set(.25,0,-.02);ml.scale.setScalar(.80);
      return t=>{HV.forEach(({q:[a,y,r],m},k)=>{const b=a+.07*sin(t*.5+k*1.9),R=k>3?.80:1.0,s=Math.abs(sin(t*1.5+k*1.1));m.position.set(cos(b)*R,y+.07*s,sin(b)*R);m.rotation.set(0,.5*sin(t*.8+k*2),.28*sin(t*1.5+k*1.1)+(k%2?.2:-.15));m.scale.set(r*(1.04-.10*s),r*(.92+.16*s),r)});
        const ky=.06*sin(t*1.6);sa.position.set(-.02,.118,0);sa.rotation.set(.16,.12+ky*.5,-1.62+ky);
        KV.forEach((m,k)=>{const p=(t*.62+k/6)%1,u_=.10+.38*p;m.position.set(.08+u_,.13+(.42-.05*(k%3))*p*(1-p)*1.6-.12*p,(k%3-1)*.13*p);m.scale.setScalar((1.25-.18*(k%3))*Math.min(1,p*7,(1-p)*9)||.001)});
        KO.forEach(([m,x,z,s,q],k)=>{const f=t*.34+k*.37,c=Math.floor(f),e=clamp((f-c)*2.6),h=e*e*(3-2*e);m.position.set(x,vys(x,z)+.058*s+.26*4*e*(1-e)*(1-.3*k),z);m.rotation.set((c%4+h)*PI/2,q,((c*2)%4+2*h)*PI/2,'YXZ');m.scale.setScalar(s)})}},
    nas(g){const b=[['#ffce4a','#d8252b','#4a2170'],['#ff8fd0','#6a37a8','#2a154a'],['#8ff0e0','#246a9a','#20164a']].map(f=>pridajM(g,otaznik(.26,false,f))),L=[...b,klon(g,b[0]),klon(g,b[1]),klon(g,b[2]),klon(g,b[0])];return t=>L.forEach((m,k)=>{const q=k/7*2*PI+t*.14;m.position.set(cos(q)*.99,.16+.10*sin(t*.9+k*1.9)+(k%2)*.22,sin(q)*.99);m.rotation.set(0,sin(t*.8+k)*.7,.25*sin(t*1.1+k*2));m.scale.setScalar(.8+.35*(k%3)/2)})}};
  /* ---------- počasie: 0 srdcia, 1 lupene, 2 dážď, 3 sneh, 4 svetlušky, 5 vietor, 6 konfety, 7 iskry, 8 pierka, 9 ružové hviezdy ---------- */
  function pocasie(w){const n=[34,40,70,60,34,44,40,46,26,30][w.poc],g=new THREE.BufferGeometry,A=new Float32Array(n*3),C=k=>new THREE.Vector3(...rgb(w.pf[k]));for(let i=0;i<n*3;i++)A[i]=(Math.sin((i+1)*78.233*(w.pas+1))*43758.5453)%1*.5+.5;g.setAttribute('position',new THREE.BufferAttribute(A,3));
    const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{...u,uPx:px,uA:{value:C(0)},uB:{value:C(1)}},transparent:true,depthWrite:false,vertexShader:`#define T ${w.poc}
      uniform float uPx,uT;varying float f,h,a,vz;void main(){vec3 s=position;h=s.z;float v=.5+.5*s.x,t,y;vec3 p;float A=s.x*6.2832,R=sqrt(s.y)*1.02;
      #if T==2
      t=fract(s.z+uT*1.5*v);y=.62*(1.-t);p=vec3(cos(A)*R,y,sin(A)*R);
      #elif T==0
      t=fract(s.z+uT*.10*v);y=.05+.95*t;R*=.95;p=vec3(cos(A)*R+.05*sin(uT+A*3.),y,sin(A)*R);
      #elif T==4
      t=fract(s.z+.5);y=.10+.65*s.z+.06*sin(uT*.7+A*4.);p=vec3(cos(A+.2*sin(uT*.3+A))*(.35+.65*s.y),y,sin(A+.2*sin(uT*.3+A))*(.35+.65*s.y));t=.5;
      #elif T==5
      t=fract(s.z+uT*.10);A+=uT*.9*v;R=.72+.38*s.y;y=.10+.65*s.z;p=vec3(cos(A)*R,y+.03*sin(A*3.),sin(A)*R);t=.5;
      #elif T==8
      t=fract(s.z+uT*.055*v);y=1.02*(1.-t);p=vec3(cos(A)*R+.12*sin(uT*.8*v+A*5.),y+.025*sin(uT*1.6*v+A*5.),sin(A)*R);
      #elif T==9
      t=fract(s.z+uT*.045*v);y=.02+1.05*t;R=.42+.66*s.y;p=vec3(cos(A+.3*sin(uT*.4*v))*R,y,sin(A+.3*sin(uT*.4*v))*R);
      #elif T==7
      t=.5;y=.05+.95*s.z;R=.45+.62*s.y;p=vec3(cos(A+uT*.06)*R,y,sin(A+uT*.06)*R);
      #else
      t=fract(s.z+uT*.13*v);y=.98*(1.-t);p=vec3(cos(A)*R+.07*sin(uT*.9+A*5.),y,sin(A)*R+.05*cos(uT*.8+A*3.));
      #endif
      vec4 q=modelViewMatrix*vec4(p,1.);float d=-q.z;gl_PointSize=clamp(uPx*(T==2?.036:T==4?.060:T==5?.060:T==7?.050:T==8?.085:T==9?.085:T==3?.030:.040)*(.7+.6*s.y)/d,2.,60.);f=smoothstep(0.,.12,t)*smoothstep(1.,.85,t);
      #if T==4
      f*=.35+.65*pow(.5+.5*sin(uT*2.*v+A*5.),2.);
      #elif T==7
      f*=pow(.5+.5*sin(uT*2.4*v+A*7.),4.);
      #elif T==5
      f*=.75;
      #endif
      #if T==9
      a=.45*sin(uT*1.7*v+A*5.);gl_PointSize*=.72+.28*sin(uT*2.6*v+A*7.);vz=smoothstep(7.,16.,gl_PointSize);
      #elif T==8
      a=.9*cos(uT*.8*v+A*5.)+A*.3;
      #else
      a=uT*(1.+s.y)+A;
      #endif
      gl_Position=projectionMatrix*q;}`,
      fragmentShader:`#define T ${w.poc}
      uniform vec3 uA,uB;varying float f,h,a,vz;void main(){vec2 p=(gl_PointCoord-.5)*2.;p.y=-p.y;float m=0.;vec3 c=mix(uA,uB,step(.5,fract(h*7.)));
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
      #elif T==9
      float s=sin(a),k=cos(a);p=mat2(k,s,-s,k)*p;float r=sqrt(abs(p.x))+sqrt(abs(p.y));m=smoothstep(1.02,.95,r);c=mix(c,vec3(.04,.035,.07),smoothstep(.80,.87,r)*vz);
      #elif T==8
      float s=sin(a),k=cos(a);p=mat2(k,s,-s,k)*p;p.y+=.25*p.x*p.x;float w=.30*sqrt(max(1.-p.x*p.x*1.15,0.))*(1.-.35*p.x);m=smoothstep(.05,-.05,abs(p.y)-w)*step(-.86,p.x);m=max(m,smoothstep(.05,.0,abs(p.y))*step(abs(p.x),.97));c*=1.-.35*smoothstep(.07,.0,abs(p.y))-.14*step(.6,fract(p.x*5.+abs(p.y)*4.));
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
