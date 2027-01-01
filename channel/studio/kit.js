import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {T};
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
export const lerp=(a,b,t)=>a+(b-a)*t;
export const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// ---------- materials
function noiseTex(rep=4,lo=110,hi=150,seed=1,sz=256){const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d'),r=rng(seed);
 x.fillStyle=`rgb(${(lo+hi)/2|0},${(lo+hi)/2|0},${(lo+hi)/2|0})`;x.fillRect(0,0,sz,sz);
 for(let i=0;i<5000;i++){const v=lerp(lo,hi,r())|0;x.fillStyle=`rgba(${v},${v},${v},.35)`;const s=1+r()*5;x.fillRect(r()*sz,r()*sz,s,s)}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);return t}
const fine=noiseTex(3);
export const vinyl=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.52,clearcoat:.25,clearcoatRoughness:.45,sheen:.3,sheenRoughness:.6,bumpMap:fine,bumpScale:.25,...o});
export const metal=(c,r=.28,o={})=>new T.MeshStandardMaterial({color:c,metalness:1,roughness:r,...o});
export const M={
 skin:vinyl('#f0b48c',{sheenColor:'#ff8860'}),skinD:vinyl('#e59a74'),hair:vinyl('#d4551c',{roughness:.6}),mustard:vinyl('#e0a01e'),mustardD:vinyl('#b87c10'),
 green:vinyl('#1f7a4d',{roughness:.3}),white:vinyl('#f6efe2'),black:vinyl('#17120f',{roughness:.2,clearcoat:1}),glove:vinyl('#8f3b22',{roughness:.75}),gloveC:vinyl('#d9a066'),
 cream:vinyl('#f1e2c4'),terra:vinyl('#b9532f'),terraD:vinyl('#8a3a20'),teal:vinyl('#2f7f83'),boot:vinyl('#5b3320'),
 steel:metal('#c3c7cc',.3),steelD:metal('#8a8f96',.38),brass:metal('#d9a441',.3),bi:metal('#dcd3d3',.34),biDull:metal('#77757a',.62),
 liquid:metal('#e6e4ea',.07),dark:vinyl('#2b2422'),glow:new T.MeshBasicMaterial({color:'#ff5a1c'}),
};
function woodTex(a,b,seed,rx,ry){const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d'),r=rng(seed);
 for(let p=0;p<4;p++){x.fillStyle=p%2?a:b;x.fillRect(0,p*128,512,128);for(let i=0;i<46;i++){x.strokeStyle=`rgba(${r()<.5?'60,25,8':'255,210,160'},${.05+r()*.12})`;x.lineWidth=1+r()*3;x.beginPath();let y=p*128+r()*128;x.moveTo(0,y);for(let k=0;k<=8;k++)x.lineTo(k*64,cl(y+Math.sin(k+i)*3,p*128+2,p*128+126));x.stroke()}
 x.fillStyle='rgba(40,15,5,.55)';x.fillRect(0,p*128,512,3)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t}
M.wood=new T.MeshPhysicalMaterial({map:woodTex('#a9673a','#9c5b31',3,1.6,1),roughness:.55,clearcoat:.25,clearcoatRoughness:.4});
M.wall=new T.MeshPhysicalMaterial({map:woodTex('#c98d62','#c08257',8,2,3),roughness:.8});
// ---------- mesh helpers
export const mesh=(g,m,p,parent,shadow=true)=>{const o=new T.Mesh(g,m);if(p)o.position.copy(p);if(shadow){o.castShadow=true;o.receiveShadow=true}if(parent)parent.add(o);return o};
export const box=(w,h,d,r=.06)=>new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01));
export const sph=(r,w=40,h=28)=>new T.SphereGeometry(r,w,h);
export const cyl=(a,b,h,s=48)=>new T.CylinderGeometry(a,b,h,s);
const unitCyl=new T.CylinderGeometry(1,1,1,24),UP=V(0,1,0);
export const seg=(mat,parent)=>mesh(unitCyl,mat,null,parent);
export function setSeg(m,a,b,r){const d=b.clone().sub(a),l=Math.max(1e-4,d.length());m.position.copy(a).addScaledVector(d,.5);m.scale.set(r,l,r);m.quaternion.setFromUnitVectors(UP,d.multiplyScalar(1/l))}
export const grp=(p,parent)=>{const g=new T.Group();if(p)g.position.copy(p);if(parent)parent.add(g);return g};
// ---------- label plane with text
export function label(txt,{w=3,h=1,size=150,color='#fff3da',bg=null,font='Oswald'}={}){const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const x=c.getContext('2d');
 if(bg){x.fillStyle=bg;x.beginPath();x.roundRect(0,0,c.width,c.height,60);x.fill()}x.fillStyle=color;x.textAlign='center';x.textBaseline='middle';x.font=`700 ${size}px ${font}`;txt.split('\n').forEach((l,i,a)=>x.fillText(l,512,c.height/2+(i-(a.length-1)/2)*size*1.15+size*.04));
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));return m}
// ---------- hand + arm
export function Hand(gloved){const g=grp();const m=gloved?M.glove:M.skin,k=gloved?1.16:1;
 const palm=mesh(sph(.2*k),m,V(0,.17,0),g);palm.scale.set(1.05,1.05,.72);
 g.fing=[];for(let i=0;i<3;i++){const f=grp(V((i-1)*.135*k,.28*k,0),g);const c=mesh(new T.CapsuleGeometry(.075*k,.15,6,14),m,V(0,.11,0),f);f.rotation.z=-(i-1)*.14;g.fing.push(f)}
 const th=grp(V(.17*k,.13,.05),g);mesh(new T.CapsuleGeometry(.075*k,.12,6,14),m,V(0,.1,0),th);th.rotation.z=-.95;g.th=th;
 const cf=mesh(new T.TorusGeometry(.155*k,.06,14,30),gloved?M.gloveC:M.white,V(0,-.02,0),g);cf.rotation.x=Math.PI/2;
 g.curl=(a,b=a)=>{g.fing.forEach(f=>f.rotation.x=a);th.rotation.x=b*.6};return g}
export class Arm{constructor(parent,side=1){this.side=side;this.g=grp(null,parent);this.u=seg(M.white,this.g);this.f=seg(M.skin,this.g);this.sh=mesh(sph(.235),M.white,null,this.g);this.el=mesh(sph(.16),M.skin,null,this.g);
  this.hB=Hand(false);this.hG=Hand(true);this.g.add(this.hB,this.hG);this.hG.visible=false;if(side<0){this.hB.scale.x=-1;this.hG.scale.x=-1}}
 set(s,h,{glove=false,bend=V(this.side*.6,-1,.1),dir=null,roll=0,curl=0,l=1.0}={}){const d=h.clone().sub(s);let L=d.length();let l1=l;if(L>1.98*l1)l1=L/1.98;const mid=s.clone().addScaledVector(d,.5),off=Math.sqrt(Math.max(0,l1*l1-L*L/4));
  const n=d.clone().normalize(),b=bend.clone().addScaledVector(n,-bend.dot(n)).normalize();const e=mid.addScaledVector(b,off);
  setSeg(this.u,s,e,.185);setSeg(this.f,e,h,.14);this.sh.position.copy(s);this.el.position.copy(e);
  this.hB.visible=!glove;this.hG.visible=glove;const H=glove?this.hG:this.hB;H.position.copy(h);const dd=(dir||h.clone().sub(e)).clone().normalize();H.quaternion.setFromUnitVectors(UP,dd);H.rotateY(roll);H.curl(curl);this.hand=H;return this}}
// ---------- Gosha
export class Toy{constructor({hair='curly',body=M.mustard,bodyD=M.mustardD,hairM=M.hair,glasses=true,skin=M.skin}={}){const g=this.g=grp();
  const st=document.createElement('canvas');st.width=64;st.height=256;const x=st.getContext('2d');for(let i=0;i<8;i++){x.fillStyle=i%2?'#c2352b':'#f6efe2';x.fillRect(0,i*32,64,32)}const tx=new T.CanvasTexture(st);tx.colorSpace=T.SRGBColorSpace;
  const shirt=glasses?vinyl('#ffffff',{map:tx}):M.white;
  const pts=[[0,-2.1],[.62,-2.1],[.78,-1.6],[.82,-.9],[.78,-.3],[.62,.12],[.34,.32],[0,.36]].map(p=>new T.Vector2(...p));
  const to=mesh(new T.LatheGeometry(new T.SplineCurve(pts).getPoints(40),48),shirt,null,g);to.scale.z=.8;
  const lw=mesh(new T.LatheGeometry(new T.SplineCurve([[0,-2.15],[.68,-2.12],[.85,-1.6],[.87,-1.05],[.845,-.72]].map(p=>new T.Vector2(...p))).getPoints(30),48),body,null,g);lw.scale.z=.82;
  const bib=mesh(box(.95,.8,.16,.08),body,V(0,-.48,.6),g);bib.rotation.x=-.1;const pk=mesh(box(.5,.34,.08,.05),bodyD,V(0,-.5,.69),g);pk.rotation.x=-.1;
  for(const s of[-1,1]){const c=new T.CatmullRomCurve3([V(s*.34,-.2,.66),V(s*.4,-.0,.6),V(s*.44,.16,.36),V(s*.44,.23,.02),V(s*.4,.1,-.38),V(s*.3,-.5,-.66)]);mesh(new T.TubeGeometry(c,30,.075,10),body,null,g);mesh(sph(.085),M.brass,V(s*.34,-.17,.71),g)}
  const h=this.h=grp(V(0,.38,0),g);const H=grp(V(0,.86,0),h);
  const hd=mesh(sph(.95,56,40),skin,null,H);hd.scale.set(1.04,.97,.93);
  for(const s of[-1,1]){const e=mesh(sph(.2),skin,V(s*.98,-.08,-.02),H);e.scale.set(.6,1,.85)}
  mesh(sph(.15),M.skinD,V(0,-.13,.93),H).scale.set(1,.85,.9);
  this.eyes=[];this.brow=[];for(const s of[-1,1]){const e=grp(V(s*.34,.05,.83),H);const b=mesh(sph(.115),M.black,null,e,false);b.scale.set(.85,1.25,.5);const hl=mesh(sph(.034),new T.MeshBasicMaterial({color:'#fff'}),V(.03,.06,.055),e,false);this.eyes.push(e);
   const w=mesh(new T.CapsuleGeometry(.05,.24,6,12),hairM,V(s*.36,.42,.84),H);w.rotation.z=Math.PI/2;this.brow.push(w);
   if(glasses){const t=mesh(new T.TorusGeometry(.27,.045,14,48),M.green,V(s*.34,.05,.93),H);t.rotation.y=s*.16;const ln=mesh(new T.CircleGeometry(.26,32),new T.MeshPhysicalMaterial({color:'#dff',transparent:true,opacity:.1,roughness:.02}),V(s*.34,.05,.93),H,false);ln.rotation.y=s*.16;
    const arm=seg(M.green,H);setSeg(arm,V(s*.6,.08,.9),V(s*.98,.06,.1),.03)}}
  if(glasses){mesh(new T.TorusGeometry(.1,.035,10,20,Math.PI),M.green,V(0,.06,.99),H);const r=rng(5);for(const s of[-1,1])for(let i=0;i<4;i++){const a=V(s*(.42+r()*.24),-.2-r()*.14,0);a.z=Math.sqrt(Math.max(0,1-(a.x/.99)**2-(a.y/.92)**2))*.885;const f=mesh(sph(.022),M.skinD,a,H,false);f.scale.z=.4}}
  const gg=this.gog=grp(null,H);const str=mesh(new T.TorusGeometry(.985,.07,10,60),M.dark,V(0,.06,0),gg);str.rotation.x=Math.PI/2;str.scale.set(1.03,.95,1.6);
  const fr=mesh((()=>{const o=new T.Shape(),R=(p,w,h,q)=>{p.moveTo(-w+q,-h);p.lineTo(w-q,-h);p.quadraticCurveTo(w,-h,w,-h+q);p.lineTo(w,h-q);p.quadraticCurveTo(w,h,w-q,h);p.lineTo(-w+q,h);p.quadraticCurveTo(-w,h,-w,h-q);p.lineTo(-w,-h+q);p.quadraticCurveTo(-w,-h,-w+q,-h)};R(o,.76,.38,.24);const i=new T.Path();R(i,.64,.27,.18);o.holes.push(i);return new T.ExtrudeGeometry(o,{depth:.3,bevelSize:.03,bevelThickness:.03,bevelSegments:3})})(),M.teal,V(0,.06,.78),gg);const le=mesh(box(1.24,.48,.1,.22),new T.MeshPhysicalMaterial({color:'#ffd58a',roughness:.04,clearcoat:1,transparent:true,opacity:.3,depthWrite:false}),V(0,.06,1.03),gg);gg.visible=false;
  // mouths
  this.m={};const mm=vinyl('#7a2418',{roughness:.4});const tor=(r,a)=>new T.TorusGeometry(r,.032,10,24,a);
  const add=(k,ge,p,rz=0,mt=mm,sc)=>{const q=mesh(ge,mt,p,H,false);q.rotation.z=rz;if(sc)q.scale.set(...sc);this.m[k]=this.m[k]||[];this.m[k].push(q)};
  add('smile',tor(.24,2.1),V(0,-.3,.845),-Math.PI/2-1.05);add('sad',tor(.22,1.9),V(0,-.66,.79),Math.PI/2-.95);add('flat',new T.CapsuleGeometry(.032,.26,6,10),V(0,-.48,.8),Math.PI/2);add('o',sph(.12),V(0,-.49,.77),0,mm,[.9,1.15,.5]);
  add('grin',new T.SphereGeometry(.27,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2),V(0,-.36,.8),0,mm,[1.1,.95,.42]);add('grin',box(.38,.085,.06,.03),V(0,-.4,.9),0,M.white);
  const r=rng(11),hg=grp(null,H);if(hair==='curly'){for(let i=0;i<120;i++){const u=i/120,ph=Math.acos(1-u*1.15),th=i*2.39996;let y=Math.cos(ph),x=Math.sin(ph)*Math.cos(th),z=Math.sin(ph)*Math.sin(th);if(z>.25&&y<.62)continue;if(y<-.1&&z>-.25)continue;const s=.17+r()*.09;mesh(sph(s,16,12),hairM,V(x*.98,y*.97+.05,z*.9-.04),hg)}
   for(let i=0;i<7;i++)mesh(sph(.19+r()*.05,16,12),hairM,V((i-3)*.2,.86+r()*.12-Math.abs(i-3)*.05,.42+r()*.1-Math.abs(i-3)*.03),hg)}
  else{const c=mesh(new T.SphereGeometry(1.03,48,24,0,Math.PI*2,0,hair==='bob'?1.75:1.15),hairM,V(0,.05,-.08),hg);c.scale.set(1.04,1,.98);c.rotation.x=-.34;if(hair==='bob'){for(const s of[-1,1])mesh(sph(.3),hairM,V(s*.88,-.35,-.1),hg).scale.y=1.5}}
  this.aR=new Arm(g,1);this.aL=new Arm(g,-1);this.H=H;this.face('smile')}
 face(m,{brow=0,tilt=0,blink=0,look=[0,0]}={}){for(const k in this.m)this.m[k].forEach(q=>q.visible=k===m);this.brow.forEach((b,i)=>{const s=i?1:-1;b.position.y=.43+brow*.09;b.rotation.z=Math.PI/2+s*tilt});this.eyes.forEach((e,i)=>{e.scale.y=1-blink*.9;e.position.x=(i?1:-1)*.34+look[0]*.07;e.position.y=.05+look[1]*.06});return this}
 head(x=0,y=0,z=0){this.h.rotation.set(x,y,z,'YXZ');return this}
 hands(R,L,oR={},oL={}){this.aR.set(V(.74,-.02,0),R||V(.95,-1.7,.35),{dir:R?null:V(0,-1,.1),...oR});this.aL.set(V(-.74,-.02,0),L||V(-.95,-1.7,.35),{dir:L?null:V(0,-1,.1),...oL});return this}}
// ---------- bismuth hopper crystal
export const filmU={};
export function filmMat(rough=.2){const u={ox:{value:0},dull:{value:0},band:{value:0}};const m=new T.MeshStandardMaterial({metalness:1,roughness:rough,color:'#ffffff',side:T.DoubleSide});m.userData.u=u;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float th;varying float vTh;varying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvTh=th;vO=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform float ox,dull,band;varying float vTh;varying vec3 vO;
vec3 film(float d){vec3 c[9];c[0]=vec3(.80,.78,.79);c[1]=vec3(1.,.80,.42);c[2]=vec3(1.,.62,.12);c[3]=vec3(1.,.28,.38);c[4]=vec3(.72,.16,.78);c[5]=vec3(.14,.26,.95);c[6]=vec3(.05,.66,.95);c[7]=vec3(.18,.88,.55);c[8]=vec3(.95,.86,.25);
 d=clamp(d,0.,7.999);int i=int(floor(d));float f=smoothstep(0.,1.,fract(d));return mix(c[i],c[i+1],f);}`)
  .replace('#include <color_fragment>',`float d_=ox*(.42+.62*vTh+.10*sin(vO.x*3.1+vO.y*4.3)+.08*sin(vO.z*5.2-vO.x*2.));diffuseColor.rgb=mix(film(d_),vec3(.33,.32,.34),dull);`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.68,dull);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.16*(1.-dull);')};return m}
function boxG(w,h,d,x,y,z,th){const g=new RoundedBoxGeometry(w,h,d,1,Math.min(w,h,d)*.16);g.translate(x,y,z);const n=g.attributes.position.count;g.setAttribute('th',new T.BufferAttribute(new Float32Array(n).fill(th),1));g.deleteAttribute('uv');return g}
function unit(S,H,n,parts,mx,r){const t=S/n*1.02;let lv=[];for(let k=0;k<n;k++){const a=S*(1-k/n*.93);for(let j=0;j<4;j++){const top=H*(1-(k+j/4)/n*.82),th=(k+j/4)/n*.8+r()*.2;const L=2*a,g=boxG(L,top,t,0,top/2,-(a-t/2),th);g.rotateY(j*Math.PI/2);lv.push(g)}}
 // outer terraces
 for(let k=1;k<=3;k++){const a=S+k*t*.55,top=H*(.82-k*.2);for(let j=0;j<4;j++){const L=2*a*(.75+r()*.25);const g=boxG(L,top,t*.6,(r()-.5)*.2*S,top/2,-(a-t*.3),.3+k*.2+r()*.1);g.rotateY(j*Math.PI/2);lv.push(g)}}
 const g=mergeGeometries(lv);g.applyMatrix4(mx);parts.push(g)}
export function crystal(seed=1,mat,{n=7,extra=7,big=1}={}){const r=rng(seed),p=[];const mx=(x,y,z,rx,ry,rz)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(1,1,1));
 unit(.64*big,.86*big,n,p,mx(0,0,0,0,0,0),r);
 for(let i=0;i<extra;i++){const a=i/extra*6.283+r()*.5,s=.2+r()*.22,d=.56+r()*.14;unit(s,s*(1.5+r()),Math.max(4,n-2),p,mx(Math.cos(a)*d,r()*.25-.05,Math.sin(a)*d,(r()-.5)*.25+Math.sin(a)*.42,Math.round(r()*3)*.0+(r()-.5)*.3,-Math.cos(a)*.42),r)}
 const m=mesh(mergeGeometries(p),mat);return m}
// ---------- pan, stove
export function Pan(cut=false){const g=grp();const prof=[[0,0],[.98,0],[1.1,.06],[1.14,.2],[1.18,.86],[1.235,.9],[1.235,.95],[1.16,.95],[1.1,.88],[1.06,.2],[.98,.08],[0,.07]].map(p=>new T.Vector2(...p));
 const sm=M.steel.clone();sm.side=T.DoubleSide;const b=mesh(new T.LatheGeometry(prof,72,cut?Math.PI/2:0,cut?Math.PI:Math.PI*2),sm,null,g);
 if(cut){const s=new T.Shape(prof);const s2=new T.Shape(prof.map(p=>new T.Vector2(-p.x,p.y)));const e=new T.MeshStandardMaterial({color:'#d9734a',roughness:.6,side:T.DoubleSide});for(const q of[s,s2])mesh(new T.ShapeGeometry(q),e,V(0,0,.003),g)}
 const hd=grp(V(-1.15,.78,0),g);const a=mesh(cyl(.06,.08,.5,20),M.steelD,V(-.25,.03,0),hd);a.rotation.z=Math.PI/2;const c=mesh(new T.CapsuleGeometry(.115,1.0,8,20),M.terraD,V(-.95,.06,0),hd);c.rotation.z=Math.PI/2;g.handle=hd;return g}
export function Stove(){const g=grp();mesh(box(3.2,.6,2.7,.16),M.cream,V(0,.3,0),g);mesh(cyl(1.18,1.22,.08,64),M.dark,V(0,.63,0),g);g.coil=[];for(let i=0;i<5;i++){const m=new T.MeshStandardMaterial({color:'#2a1d1a',roughness:.6,emissive:'#ff4a12',emissiveIntensity:0});const t=mesh(new T.TorusGeometry(.2+i*.2,.045,10,64),m,V(0,.68,0),g);t.rotation.x=Math.PI/2;g.coil.push(m)}
 const k=grp(V(.95,.3,1.36),g);const d=mesh(cyl(.19,.21,.14,32),M.terra,V(0,0,.05),k);d.rotation.x=Math.PI/2;mesh(box(.05,.26,.06,.02),M.cream,V(0,.04,.14),k);g.knob=k;for(let i=0;i<7;i++){const a=(-120+i*40)*Math.PI/180;mesh(sph(.022,10,8),M.terraD,V(.95+Math.sin(a)*.3,.3+Math.cos(a)*.27,1.35),g,false)}
 g.lamp=mesh(sph(.055),new T.MeshStandardMaterial({color:'#40100a',emissive:'#ff3010',emissiveIntensity:0}),V(.4,.3,1.35),g,false);
 g.heat=h=>{g.coil.forEach(m=>m.emissiveIntensity=h*2.6);g.lamp.material.emissiveIntensity=h>.05?2.5:0;k.rotation.z=-h*2.2};g.heat(0);return g}
// ---------- garage
export function Garage(){const g=grp();mesh(box(16,.35,5.2,.1),M.wood,V(0,-.175,0),g);mesh(new T.PlaneGeometry(22,16),M.wall,V(0,3,-6),g);
 const sh=(y,x,w)=>{mesh(box(w,.14,.9,.04),M.terraD,V(x,y,-5.5),g)};sh(3.1,-2.9,3.6);sh(4.9,-2.9,3.6);sh(4.2,3.2,3.2);const r=rng(4);const cs=[M.teal,M.cream,M.terra,M.mustard,M.green];
 for(const[y,x0,n]of[[3.17,-4.3,6],[4.97,-4.3,6],[4.27,2,5]])for(let i=0;i<n;i++){const h=.45+r()*.6,w=.2+r()*.09,x=x0+i*.57;if(r()<.55){mesh(cyl(w,w,h,24),cs[i%5],V(x,y+h/2,-5.5),g);mesh(cyl(w*.8,w*.8,.12,24),M.brass,V(x,y+h+.05,-5.5),g)}else mesh(box(w*2,h,.4,.05),cs[(i+2)%5],V(x,y+h/2,-5.5),g)}
 // window
 const wi=grp(V(3.1,1.9,-5.9),g);mesh(box(2.8,2.3,.2,.08),M.cream,null,wi);mesh(new T.PlaneGeometry(2.4,1.9),new T.MeshBasicMaterial({color:'#ffe2a8'}),V(0,0,.12),wi,false);mesh(box(.1,1.95,.1,.02),M.cream,V(0,0,.16),wi);mesh(box(2.4,.1,.1,.02),M.cream,V(0,0,.16),wi);
 // pegboard tools
 const pb=grp(V(-3,1.3,-5.85),g);mesh(box(3.4,2.3,.12,.06),M.teal,null,pb);for(let i=0;i<4;i++){const x=-1.2+i*.8;mesh(box(.14,.9,.1,.04),i%2?M.mustard:M.terra,V(x,-.25,.15),pb);mesh(i%2?box(.5,.24,.16,.05):new T.TorusGeometry(.2,.07,10,24),M.steel,V(x,.42,.15),pb)}
 // clock
 const ck=g.clock=grp(V(0,4.5,-5.8),g);const rim=mesh(new T.TorusGeometry(.75,.1,14,50),M.brass,null,ck);const f=mesh(cyl(.74,.74,.08,48),M.cream,null,ck);f.rotation.x=Math.PI/2;for(let i=0;i<12;i++){const a=i*Math.PI/6;const q=mesh(box(.04,.13,.02,.01),M.dark,V(Math.sin(a)*.6,Math.cos(a)*.6,.06),ck,false);q.rotation.z=-a}
 ck.h=grp(V(0,0,.09),ck);mesh(box(.07,.38,.03,.015),M.dark,V(0,.17,0),ck.h,false);ck.m=grp(V(0,0,.12),ck);mesh(box(.05,.56,.03,.015),M.terra,V(0,.26,0),ck.m,false);return g}
// ---------- liquid helpers
export function rippleDisc(r,mat){const geo=new T.PlaneGeometry(2*r,2*r,70,70);geo.rotateX(-Math.PI/2);const p=geo.attributes.position;const b=[];for(let i=0;i<p.count;i++){let x=p.getX(i)/r,z=p.getZ(i)/r;const X=x*Math.sqrt(1-z*z/2),Z=z*Math.sqrt(1-x*x/2);p.setXYZ(i,X*r,0,Z*r);b.push([X*r,Z*r])}
 const m=mesh(geo,mat);m.wave=(t,a=.012,dome=0)=>{for(let i=0;i<p.count;i++){const[x,z]=b[i],q=Math.hypot(x,z)/r;p.setY(i,a*(Math.sin(x*5+t*4)+Math.sin(z*6.3-t*3.2)+.6*Math.sin((x+z)*9+t*6))*(1-q*q*.6)+dome*(1-Math.pow(q,6)))}p.needsUpdate=true;geo.computeVertexNormals()};return m}
export function stream(mat){const m=mesh(new T.BufferGeometry(),mat);m.set=(a,b,t,rad=.13,vx=.5)=>{const pts=[];for(let i=0;i<=10;i++){const u=i/10;pts.push(V(a.x+(b.x-a.x)*(1-Math.pow(1-u,1.9)),a.y+(b.y-a.y)*u*u*.9+(b.y-a.y)*u*.1,a.z+(b.z-a.z)*u))}const c=new T.CatmullRomCurve3(pts);m.geometry.dispose();const g=new T.TubeGeometry(c,40,1,16,false);const p=g.attributes.position;for(let i=0;i<=40;i++){const ct=c.getPointAt(i/40),R=rad*(1-.45*i/40)*(1+.1*Math.sin(i*.28-t*26)+.05*Math.sin(i*.55-t*39));for(let j=0;j<=16;j++){const k=i*17+j;p.setXYZ(k,ct.x+(p.getX(k)-ct.x)*R,ct.y+(p.getY(k)-ct.y)*R,ct.z+(p.getZ(k)-ct.z)*R)}}g.computeVertexNormals();m.geometry=g};return m}
