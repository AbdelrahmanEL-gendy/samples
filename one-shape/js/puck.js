import * as THREE from 'three';
/* the seam, traced from the real Tap Out Point: corner, two arms, one rounded turn */
const P=[-.352,.145],A1=14.5*Math.PI/180,A2=-77.7*Math.PI/180,F=.34;export const SLIDE=(A1+A2)/2;
function hit(px,py,a,r){const dx=Math.cos(a),dy=Math.sin(a),b=px*dx+py*dy,c=px*px+py*py-r*r,t=-b+Math.sqrt(b*b-c);return[px+dx*t,py+dy*t]}
function corner(g){const h=(A1-A2)/2,s=g/Math.sin(h),px=P[0]+Math.cos(SLIDE)*s,py=P[1]+Math.sin(SLIDE)*s,f=Math.max(.05,F-g),k=f/Math.tan(h);return{px,py,f,a:[px+Math.cos(A1)*k,py+Math.sin(A1)*k],b:[px+Math.cos(A2)*k,py+Math.sin(A2)*k],c:[px+Math.cos(SLIDE)*f/Math.sin(h),py+Math.sin(SLIDE)*f/Math.sin(h)]}}
const arc=(cx,cy,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return[cx+Math.cos(t)*r,cy+Math.sin(t)*r]});
function round(pts){return pts}
export function outline(kind,g=0,r=1){const q=corner(g),e1=hit(q.a[0],q.a[1],A1,r),e2=hit(q.b[0],q.b[1],A2,r),t1=Math.atan2(e1[1],e1[0]),t2=Math.atan2(e2[1],e2[0]);const fa=Math.atan2(q.a[1]-q.c[1],q.a[0]-q.c[0]),fb=Math.atan2(q.b[1]-q.c[1],q.b[0]-q.c[0]);let fb2=fb;while(fb2<fa)fb2+=Math.PI*2;const fil=arc(q.c[0],q.c[1],q.f,fa,fb2,24);
return kind==='tab'?[...fil,...arc(0,0,r,t2,t1,48)]:[...fil.slice().reverse(),...arc(0,0,r,t1,t2+Math.PI*2,120)]}
export const path=(kind,g,s=100)=>'M'+outline(kind,g).map(p=>`${(p[0]*s).toFixed(2)} ${(-p[1]*s).toFixed(2)}`).join('L')+'Z';
/* pull an outline inwards so the bevel lands on the true edge */
function inset(pts,d){const n=pts.length,o=[];for(let i=0;i<n;i++){const a=pts[(i-1+n)%n],b=pts[i],c=pts[(i+1)%n];let n1=[-(b[1]-a[1]),b[0]-a[0]],n2=[-(c[1]-b[1]),c[0]-b[0]];const l1=Math.hypot(...n1)||1,l2=Math.hypot(...n2)||1;let nx=n1[0]/l1+n2[0]/l2,ny=n1[1]/l1+n2[1]/l2;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;const k=d/Math.max(.78,nx*n1[0]/l1+ny*n1[1]/l1);o.push([b[0]+nx*k,b[1]+ny*k])}return o}
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
export function stone(hex,{specks=2600,dark=.5,light=.35}={}){const n=1024,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');g.fillStyle=hex;g.fillRect(0,0,n,n);const b=document.createElement('canvas');b.width=b.height=n;const h=b.getContext('2d');h.fillStyle='#999';h.fillRect(0,0,n,n);
for(let i=0;i<specks;i++){const x=rnd()*n,y=rnd()*n,r=.5+Math.pow(rnd(),6)*4.2,d=rnd()<.72;g.fillStyle=d?`rgba(25,20,18,${dark*(.4+rnd()*.6)})`:`rgba(255,255,255,${light})`;g.beginPath();g.ellipse(x,y,r,r*(.6+rnd()*.5),rnd()*3,0,7);g.fill();h.fillStyle=d?'rgba(40,40,40,.6)':'rgba(220,220,220,.4)';h.beginPath();h.arc(x,y,r,0,7);h.fill()}
for(let i=0;i<16000;i++){const v=rnd()*255|0;h.fillStyle=`rgba(${v},${v},${v},.1)`;h.fillRect(rnd()*n,rnd()*n,2,2)}
const mk=(k,s)=>{const t=new THREE.CanvasTexture(k);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.5,.5);t.offset.set(.5,.5);t.anisotropy=8;if(s)t.colorSpace=THREE.SRGBColorSpace;return t};
return new THREE.MeshStandardMaterial({map:mk(c,1),bumpMap:mk(b),bumpScale:.6,roughness:.72,metalness:0})}
const ext=(pts,h,b,m)=>{const s=new THREE.Shape(inset(pts,b).map(p=>new THREE.Vector2(...p)));const g=new THREE.ExtrudeGeometry(s,{depth:h-2*b,bevelSize:b,bevelThickness:b,bevelSegments:7,curveSegments:4});g.translate(0,0,b);const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o};
/* raised letters from a canvas, as real relief */
export function word(m,font='800 300px Gabarito'){const n=512,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.font=font.replace('300','215');g.textBaseline='alphabetic';g.letterSpacing='-6px';g.fillText('tap',118,240);g.fillText('out',66,392);const im=g.getImageData(0,0,n,n).data;const seg=300,geo=new THREE.PlaneGeometry(.62,.62,seg,seg),pos=geo.attributes.position,uv=geo.attributes.uv;const H=(u,v)=>{let s=0;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const x=Math.min(n-1,Math.max(0,(u*n|0)+a*2)),y=Math.min(n-1,Math.max(0,((1-v)*n|0)+b*2));s+=im[(y*n+x)*4+3]}return s/25/255};
for(let i=0;i<pos.count;i++){const q=H(uv.getX(i),uv.getY(i));pos.setZ(i,-.012+.04*Math.min(1,q*1.5))}geo.computeVertexNormals();const o=new THREE.Mesh(geo,m);o.castShadow=o.receiveShadow=true;return o}
/* faces +Z, radius 1 */
export function puck(cBody,cTab=cBody,{text=true,h=.3}={}){const g=new THREE.Group(),mb=typeof cBody==='string'?stone(cBody):cBody,mt=cTab===cBody?mb:typeof cTab==='string'?stone(cTab):cTab;
const base=ext(arc(0,0,.985,0,Math.PI*2,160).slice(0,-1),h*.55,.05,mb);g.add(base);const body=ext(outline('body',0),h*.62,.035,mb);body.position.z=h*.38;g.add(body);const tab=new THREE.Group(),tm=ext(outline('tab',.075),h*.56,.035,mt);tm.position.z=h*.38;tab.add(tm);if(text){const w=word(mt);w.position.set(.32,-.28,h*.94);tab.add(w)}g.add(tab);g.userData={tab,body};return g}
export const slide=(g,t)=>{g.userData.tab.position.set(Math.cos(SLIDE)*t,Math.sin(SLIDE)*t,0)};
