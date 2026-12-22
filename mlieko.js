// Mlieko v šálke. Každá vrstva je mnohouholník; nové mlieko všetko okolo seba roztlačí (matematické mramorovanie), tenký prúd kresbu ťahá so sebou.
// Súradnice: stred šálky 0,0, okraj hladiny 1, y rastie nadol. Hrot kresby je dole, kanvička prichádza zhora.
window.MLIEKO=function(){
const OKRAJ=.955,V=[];let stopa=null; // stopa = vrstva, do ktorej sa práve leje
const novy=(x,y,r,crema,w=0)=>{const n=w?64:40,b=new Float32Array(n*2);for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI*2,c=Math.cos(a),q=w?Math.sign(c)*w:0;b[2*i]=x+q+c*r;b[2*i+1]=y+Math.sin(a)*r}return{b,crema}};
function vnutri(b,x,y){let v=false;for(let i=0,j=b.length-2;i<b.length;j=i,i+=2){const yi=b[i+1],yj=b[j+1];if(yi>y!==yj>y&&x<(b[j]-b[i])*(y-yi)/(yj-yi)+b[i])v=!v}return v}
// zahustí riedke hrany a zruší nahustené body
function uprav(v){const b=v.b,o=[],n=b.length;let px=b[n-2],py=b[n-1];for(let i=0;i<n;i+=2){const x=b[i],y=b[i+1],d=Math.hypot(x-px,y-py);if(d<.004&&n>60)continue;if(d>.028){const k=Math.min(6,Math.ceil(d/.02));for(let q=1;q<k;q++)o.push(px+(x-px)*q/k,py+(y-py)*q/k)}o.push(x,y);px=x;py=y}if(o.length>=12)v.b=Float32Array.from(o)}
// tok z miesta x,y: objem r2, sx a sy = polovičná šírka prúdu, tlak = o koľko prúd posúva hladinu dopredu
function lej(x,y,r2,sx=0,tx=0,ty=0){for(const v of V){const b=v.b;for(let i=0;i<b.length;i+=2){let dx=b[i]-x,dy=b[i+1]-y;if(sx){const c=Math.max(-sx,Math.min(sx,dx));dx-=c}
  const d2=dx*dx+dy*dy+1e-7,k=Math.sqrt(1+r2/d2)-1,g=Math.exp(-d2*7);let X=b[i]+dx*k+tx*g,Y=b[i+1]+dy*k+ty*g;const R=Math.hypot(X,Y);if(R>OKRAJ-.12){const m=OKRAJ-.12+.12*(1-Math.exp(-(R-OKRAJ+.12)/.12));X*=m/R;Y*=m/R}b[i]=X;b[i+1]=Y}}}
let pocet=0;
const S={V,
 vymaz(){V.length=0;stopa=null;pocet=0},
 // začne novú vrstvu; crema = hrúbka hnedej linky okolo nej
 vrstva(x,y,crema=.02,w=0){const r=.012;lej(x,y,(r+crema)**2,w);stopa=novy(x,y,r,crema,w);uprav(stopa);V.push(stopa);return stopa},
 // leje: mnozstvo = pribudnutá plocha/π, tlak dopredu (v smere kresby nadol)
 nalej(x,y,mnozstvo,{sirka=0,tx=0,ty=0,crema=.02}={}){if(!stopa||!vnutri(stopa.b,x,y))S.vrstva(x,y,crema,sirka);lej(x,y,mnozstvo,sirka,tx,ty);if(++pocet%3===0)V.forEach(uprav)},
 // ťah: kanvička sa pohne pri hladine z x0,y0 a biela stopa ide s ňou
 tahaj(x0,y0,x1,y1,mnozstvo,crema=.012,s=.06){const L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(L/.012));for(let q=0;q<n;q++){const ax=x0+(x1-x0)*q/n,ay=y0+(y1-y0)*q/n,mx=(x1-x0)/n,my=(y1-y0)/n;if(!stopa)S.vrstva(ax,ay,crema);const b=stopa.b;for(let i=0;i<b.length;i+=2){const dx=b[i]-ax,dy=b[i+1]-ay,d2=dx*dx+dy*dy,g=d2<s*s*.36?1:Math.exp(-(d2-s*s*.36)/(s*s));b[i]+=mx*g;b[i+1]+=my*g}lej(ax+mx,ay+my,mnozstvo/n);if(++pocet%2===0)V.forEach(uprav)}},
 zdvihni(){stopa=null},
 // otočenie šálky a bodka špajdľou (hnedá) alebo lyžičkou (biela)
 otoc(a){const c=Math.cos(a),s=Math.sin(a);for(const v of V){const b=v.b;for(let i=0;i<b.length;i+=2){const x=b[i],y=b[i+1];b[i]=x*c-y*s;b[i+1]=x*s+y*c}}},
 bod(x,y,r,hneda){const v=novy(x,y,r,hneda?0:.014);v.hneda=hneda;V.push(v);stopa=null},
 // rez: tenký prúd zhora ťahá kresbu za sebou z x0,y0 do x1,y1
 rez(x0,y0,x1,y1,sila=.8,s=.075){const L=Math.hypot(x1-x0,y1-y0);if(L<1e-5)return;const n=Math.ceil(L/.012),ux=(x1-x0)/L,uy=(y1-y0)/L,h=L/n;for(let q=0;q<n;q++){const cx=x0+ux*h*(q+.5),cy=y0+uy*h*(q+.5);for(const v of V){const b=v.b;for(let i=0;i<b.length;i+=2){const dx=b[i]-cx,dy=b[i+1]-cy,g=h*sila*Math.exp(-(dx*dx+dy*dy)/(2*s*s));if(g>1e-6){b[i]+=ux*g;b[i+1]+=uy*g;const R=Math.hypot(b[i],b[i+1]);if(R>OKRAJ){b[i]*=OKRAJ/R;b[i+1]*=OKRAJ/R}}}}if(++pocet%4===0)V.forEach(uprav)}},
 // vykreslí hladinu do štvorca so stredom cx,cy a polomerom R
 kresli(g,cx,cy,R,{kava='#8a4f24',krem='#c98a4b',mlieko='#fff6e6',tma='#5d3518'}={}){
  g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();const q=g.createRadialGradient(cx-R*.2,cy-R*.25,R*.1,cx,cy,R);q.addColorStop(0,krem);q.addColorStop(.72,krem);q.addColorStop(1,kava);g.fillStyle=q;g.fillRect(cx-R,cy-R,2*R,2*R);
  g.lineJoin='round';for(const v of V){const b=v.b,n=b.length;g.beginPath();let x=(b[n-2]+b[0])/2,y=(b[n-1]+b[1])/2;g.moveTo(cx+x*R,cy+y*R);for(let i=0;i<n;i+=2){const j=(i+2)%n;g.quadraticCurveTo(cx+b[i]*R,cy+b[i+1]*R,cx+(b[i]+b[j])/2*R,cy+(b[i+1]+b[j+1])/2*R)}g.closePath();if(v.crema){g.strokeStyle=krem;g.lineWidth=v.crema*2*R;g.stroke()}g.fillStyle=v.hneda?tma:mlieko;g.fill()}
  g.restore()},
 get bodov(){return V.reduce((a,v)=>a+v.b.length/2,0)}};return S};
