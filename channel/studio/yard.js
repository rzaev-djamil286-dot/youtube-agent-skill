// двор Гоши: лужайка, дом, деревья, забор
import * as K from './kit.js';import * as O from './world.js';const {T,V,M,grp,cl,ss,fbm}=K;
export function Yard({hole=null,season='summer',house=true}={}){const g=grp();const win=season==='winter';const h=(x,z)=>{const d=Math.hypot(x,z);return ss(9,30,d)*1.6*fbm(x/80+.5,z/80+.5,5,5,3,2)+.07*Math.sin(x*.7)*Math.cos(z*.8)*ss(2.5,5,d)};g.h=h;
 g.add(O.Terrain((x,z)=>h(x,z)-(hole&&hole(x,z)?4:0),{m:win?O.W.snow:O.W.grass,n:170,sx:90,sz:90}));
 const free=(x,z,m=0)=>!(hole&&hole(x,z,.0))&&!(house&&x>-7.4-m&&x<-.2+m&&z<-5&&z>-10);
 if(!win){g.add(O.Grass(8500,r=>{const a=r()*6.283,d=Math.sqrt(r())*9.5,x=Math.cos(a)*d,z=Math.sin(a)*d-.5;return free(x,z)?[x,z]:null},h,1),O.Grass(5200,r=>{const x=(r()-.5)*44,z=-4-r()*24;return free(x,z)?[x,z]:null},h,5,{s:1.7}));g.add(O.Flowers(120,r=>{const a=r()*6.283,d=2.6+r()*7,x=Math.cos(a)*d,z=Math.sin(a)*d-1;return free(x,z)?[x,z]:null},h))}
 g.add(O.Stones(46,r=>{const a=r()*6.283,d=1.8+r()*8,x=Math.cos(a)*d,z=Math.sin(a)*d;return free(x,z)?[x,z]:null},h));
 const T0=win?0:1700;[[4.6,-5.6,1,'green',1.1],[7.5,-8.5,2,'warm',1.25],[-9.3,-5.6,3,'green',1.15],[2.4,-11,4,'dark',1.35],[10.5,-4,5,'green',1.2],[-11.5,-10,6,'warm',1.3],[-3.5,-14,7,'dark',1.4]].forEach(([x,z,s,p,k])=>{const t=O.Tree(s,{pal:p,leaves:T0});t.position.set(x,h(x,z),z);t.scale.setScalar(k);g.add(t)});
 if(house){const H=O.House();H.position.set(-3.8,0,-7.6);H.rotation.y=.12;g.add(H)}
 if(!win)[[.6,-5.6,1,'#f28ab0'],[1.5,-6.2,2,null],[-7.6,-4.9,3,'#ffd23a'],[3.1,-7.2,4,'#ffffff'],[6.2,-4.6,5,null]].forEach(([x,z,s,f])=>{const b=O.Bush(s,{fl:f});b.position.set(x,h(x,z),z);g.add(b)});
 const f=O.Fence(34);f.position.set(.9,0,-9.2);g.add(f);const f2=O.Fence(26);f2.position.set(-18,0,-9.0);g.add(f2);
 g.add(O.Hills({snow:win,pal:win?['#dfe9f2','#c4d4e0','#eef4fa']:undefined}));return g}
