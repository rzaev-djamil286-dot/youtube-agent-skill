// свет, камера и «плёнка»: затенение в щелях, глубина резкости, свечение, цвет
import {T,V} from './kit.js';import * as K0 from './kit.js';
export const W=window.WW||1080,Hh=window.HH||1920;const Q=window.Q||1,w=W*Q|0,h=Hh*Q|0;
export const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(w,h);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;R.outputColorSpace=T.LinearSRGBColorSpace;
export const scene=new T.Scene();scene.background=new T.Color('#05080c');
// studio environment: dark room with soft boxes, gives metal crisp highlights
const es=new T.Scene();es.add(new T.Mesh(new T.BoxGeometry(20,20,20),new T.MeshBasicMaterial({color:'#0d1319',side:T.BackSide})));
const sb=(c,i,p,sx,sy)=>{const m=new T.Mesh(new T.PlaneGeometry(sx,sy),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);es.add(m)};
sb('#ffd9a8',9,[6,6,5],5,3);sb('#ffe8cc',5,[0,9,0],6,2.4);sb('#6fb2ff',7,[-9,3,-3],2,8);sb('#ffb688',2.4,[9,0,-4],1.5,6);sb('#dfeaff',3,[-5,5,8],1,6);sb('#6b625e',.9,[0,-9,0],18,18);sb('#ffffff',6,[3,1,9],.6,7);
export const ENV=new T.PMREMGenerator(R).fromScene(es,.015).texture;scene.environment=ENV;scene.environmentIntensity=.5;
const es2=new T.Scene();es2.add(new T.Mesh(new T.BoxGeometry(20,20,20),new T.MeshBasicMaterial({color:'#8d97a8',side:T.BackSide})));const tmp=(c,i,p,sx,sy)=>{const m=new T.Mesh(new T.PlaneGeometry(sx,sy),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);es2.add(m)};tmp('#ffffff',3.2,[0,9,-3],9,3);tmp('#ffe0b8',3,[6,7,3],3,7);tmp('#2a3344',1,[-3,9,4],5,3);tmp('#20283a',1,[0,4,-9],14,1.6);tmp('#a8c8ff',2.4,[-9,5,0],2,10);tmp('#2c2a30',1,[7,3,-6],3,3);for(let i=0;i<5;i++){tmp('#1a2230',1,[-7+i*3.4,8.2-Math.abs(i-2)*.5,-7],.5,5);tmp('#ffd9a0',5,[-5.5+i*3,6.6,-8.5],.55,.55)}tmp('#39465c',1,[0,7.4,-8.8],16,.5);
export const ENVL=new T.PMREMGenerator(R).fromScene(es2,.01).texture;
export const cam=new T.PerspectiveCamera(32,W/Hh,.1,160);
export const key=new T.SpotLight('#ffe0bd',290,30,.6,.7,2);key.position.set(4.6,7.6,5.6);key.target.position.set(0,.9,-.7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=6;key.shadow.bias=-.0015;key.shadow.normalBias=.07;key.shadow.camera.near=3;key.shadow.camera.far=22;
export const rim=new T.DirectionalLight('#5fa8ff',2.4);rim.position.set(-6,5,-5);
export const fill=new T.DirectionalLight('#ffe3cf',1.25);fill.position.set(-2.5,3.5,8);
export const rimW=new T.DirectionalLight('#ff8b45',1.1);rimW.position.set(6,3,-6);
export const heatL=new T.PointLight('#ff5a1a',0,6,2);
scene.add(key,key.target,rim,fill,rimW,heatL);
// ---------- post
const HF={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false};
const rt=new T.WebGLRenderTarget(w,h,{...HF,depthBuffer:true,samples:4});rt.depthTexture=new T.DepthTexture(w,h);rt.depthTexture.type=T.UnsignedIntType;
const mk=d=>new T.WebGLRenderTarget(Math.ceil(w/d),Math.ceil(h/d),HF);
const ao=mk(2),ao2=mk(2),pre=mk(2),dof=mk(2),B=[4,8,16,32].map(d=>[mk(d),mk(d)]);
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),qm=new T.Mesh(new T.PlaneGeometry(2,2));qs.add(qm);
const P=(u,fs)=>new T.ShaderMaterial({uniforms:Object.fromEntries(Object.entries(u).map(([k,v])=>[k,{value:v}])),vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;\n'+fs,depthTest:false,depthWrite:false,toneMapped:false});
const run=(m,t)=>{qm.material=m;R.setRenderTarget(t);R.render(qs,qc)};
const LZ='uniform mat4 iP;uniform sampler2D tD;vec3 vp(vec2 u){vec2 S=vec2(textureSize(tD,0));u=(floor(u*S+.01)+.5)/S;vec4 p=iP*vec4(vec3(u,texture2D(tD,u).r)*2.-1.,1.);return p.xyz/p.w;}\n';
const mAO=P({iP:new T.Matrix4,tD:rt.depthTexture,P0:0,px:new T.Vector2(1/w,1/h)},LZ+`uniform float P0;uniform vec2 px;
void main(){vec3 p=vp(v);if(p.z<-60.){gl_FragColor=vec4(1.);return;}
vec3 a=vp(v+vec2(px.x,0.))-p,b=p-vp(v-vec2(px.x,0.)),c=vp(v+vec2(0.,px.y))-p,d=p-vp(v-vec2(0.,px.y));
vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
vec2 tc=mod(floor(gl_FragCoord.xy),4.);float an=mod(tc.x*5.+tc.y*4.+mod(tc.y,2.)*2.,16.)/16.*6.283,o=0.;
for(int i=0;i<14;i++){float f=(float(i)+.5)/14.,g=an+float(i)*2.39996;float r=mix(.05,.55,f*f);vec2 q=v+vec2(cos(g),sin(g)*${(W/Hh).toFixed(4)})*r*P0/-p.z;
vec3 e=vp(q)-p;float l=length(e);o+=max(0.,dot(e,n)/(l+.0001)-.12)*smoothstep(.9,.25,l);}
gl_FragColor=vec4(clamp(1.-o/14.*1.6,0.,1.));}`);
const mBl=P({t:null,px:new T.Vector2(2/w,2/h)},`uniform sampler2D t;uniform vec2 px;void main(){float s=0.;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++)s+=texture2D(t,v+vec2(x,y)*px).r;gl_FragColor=vec4(s/16.);}`);
// --- объёмный туман: луч камеры идёт сквозь воздух, в каждой точке смотрим, достаёт ли до неё солнце (карта теней + просветы в листве)
const nzT=(()=>{const n=256,r=K0.rng(77),L=[];for(let c=0;c<4;c++){const a=new Float32Array(n*n);for(const[f,k]of[[8,.5],[16,.27],[32,.15],[64,.08]]){const g=Array.from({length:f*f},()=>r());for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=i/n*f,y=j/n*f,X=x|0,Y=y|0,u=x-X,v=y-Y,U=u*u*(3-2*u),W_=v*v*(3-2*v),q=(a,b)=>g[(b%f)*f+a%f];a[j*n+i]+=k*((q(X,Y)*(1-U)+q(X+1,Y)*U)*(1-W_)+(q(X,Y+1)*(1-U)+q(X+1,Y+1)*U)*W_)}}L.push(a)}const d=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++)for(let c=0;c<4;c++)d[i*4+c]=255*L[c][i];const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t})();
export const vol={on:0,d:0,hz:0,k:1.1,y0:0,sun:null,dir:new T.Vector3(0,1,0),sc:new T.Color(),fc:new T.Color(),beam:1,dap:0,bs:0};
const vU=()=>({iP:new T.Matrix4,cW:new T.Matrix4,tD:rt.depthTexture,nT:nzT,tm:0,dir:vol.dir,dap:0});
const GB=`uniform mat4 cW;uniform sampler2D nT;uniform vec3 dir;uniform float tm;
float gobo(vec3 p){vec3 a=normalize(cross(dir,vec3(.31,.1,.95))),b=cross(dir,a);vec2 q=vec2(dot(p,a)*.19,dot(p,b)*.026)+vec2(tm*.004,tm*.0025);return smoothstep(.50,.61,texture2D(nT,q).r+.22*(texture2D(nT,q*3.7+.3).g-.5));}
`;
const fg=mk(3),fg2=mk(3);
const mV=P({...vU(),sD:null,sM:new T.Matrix4,hs:0,sc:vol.sc,fc:vol.fc,D:0,HZ:0,hk:1.1,y0:0,bm:1,nf:7,bs:0},LZ+GB+`uniform highp sampler2DShadow sD;uniform mat4 sM;uniform float hs,D,HZ,hk,y0,bm,nf,bs;uniform vec3 sc,fc;
void main(){vec3 vq=vp(v);float L=min(length(vq),46.);vec3 o=cW[3].xyz,d=normalize((cW*vec4(vq,0.)).xyz);
float j=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));float mu=dot(d,dir),g=.62,ph=.30+.55*(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.5;
float T=1.;vec3 S=vec3(0.);float pz=0.;const float N=22.;
for(float i=0.;i<N;i++){float u=(i+1.)/N,z=L*u*(.35+.65*u),dz=z-pz;vec3 p=o+d*(pz+dz*j);pz=z;
float h=max(p.y-y0,0.),n=texture2D(nT,p.xz*.055+vec2(.11,.07)*p.y+vec2(tm*.011,tm*.004)).b*.65+texture2D(nT,p.xz*.17-vec2(.2,.13)*p.y-vec2(tm*.016,0.)).a*.35;
float nr=smoothstep(nf*.55,nf*1.05,pz);float ds=HZ*(.6+.8*n)*(.25+.75*nr)+D*exp(-h*hk)*smoothstep(.36,.66,n)*nr*smoothstep(-1.6,-.1,p.y-y0);
float li=mix(1.,gobo(p),bm);if(hs>.5){vec4 s=sM*vec4(p,1.);vec3 c=s.xyz/s.w;if(all(greaterThan(c,vec3(.002)))&&all(lessThan(c,vec3(.998))))li*=texture(sD,vec3(c.xy,c.z-.0015));}
float a=1.-exp(-ds*dz);S+=T*a*(fc*.55+sc*li*ph)+T*sc*li*bs*dz*(.55+.9*n)*smoothstep(nf*.3,nf*1.02,pz)*smoothstep(24.,7.,pz)*smoothstep(-3.5,0.,p.y-y0);T*=1.-a;}
gl_FragColor=vec4(S,T);}`);
const mVb=P({iP:new T.Matrix4,tD:rt.depthTexture,t:fg.texture,px:new T.Vector2(3/w,3/h)},LZ+`uniform sampler2D t;uniform vec2 px;void main(){float z=-vp(v).z,W=0.;vec4 s=vec4(0.);for(int x=-2;x<3;x++)for(int y=-2;y<3;y++){vec2 q=v+vec2(x,y)*px;float k=exp(-abs(-vp(q).z-z)/(.06*z+.05))+1e-4;s+=texture2D(t,q)*k;W+=k;}gl_FragColor=s/W;}`);
const rc=mk(1);
const mC=P({...vU(),t:rt.texture,tA:ao2.texture,tV:fg2.texture,on:0,px:new T.Vector2(3/w,3/h)},LZ+GB+`uniform sampler2D t,tA,tV;uniform float on,dap;uniform vec2 px;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(14.))*mix(vec3(.06,.09,.16),vec3(1.),texture2D(tA,v).r);
if(on>.5){vec3 p=vp(v);float z=-p.z;if(z<90.&&dap>0.){float g=gobo((cW*vec4(p,1.)).xyz);c*=mix(vec3(1.),mix(vec3(.66,.72,.84),vec3(1.1,1.06,.98),g),dap);}
vec4 s=vec4(0.);float W=0.;for(int i=0;i<4;i++){vec2 q=v+(vec2(float(i&1),float(i>>1))-.5)*px;float k=exp(-abs(-vp(q).z-z)/(.05*z+.04))+1e-4;s+=texture2D(tV,q)*k;W+=k;}s/=W;c=c*s.a+s.rgb;}
gl_FragColor=vec4(c,1.);}`);
const mPre=P({iP:new T.Matrix4,tD:rt.depthTexture,t:rc.texture,F:7,A:0},LZ+`uniform sampler2D t;uniform float F,A;void main(){float z=-vp(v).z;vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(c,clamp((1./F-1./z)*A,-1.,1.));}`);
const mDof=P({t:pre.texture,px:new T.Vector2(2/w,2/h),M:11*Q},`uniform sampler2D t;uniform vec2 px;uniform float M;
void main(){vec4 c=texture2D(t,v);float cs=abs(c.a)*M,tot=1.,ac=cs;vec3 s=c.rgb;
for(int i=1;i<56;i++){float r=sqrt(float(i)/56.)*M,g=float(i)*2.39996;vec4 q=texture2D(t,v+vec2(cos(g),sin(g))*r*px);float z=abs(q.a)*M;if(q.a>c.a)z=min(z,cs*2.);float m=smoothstep(r-.7,r+.7,z);s+=mix(s/tot,q.rgb,m);ac+=mix(ac/tot,z,m);tot+=1.;}
gl_FragColor=vec4(s/tot,ac/tot);}`);
const mBr=P({t:dof.texture},`uniform sampler2D t;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.95,2.4,l),1.);}`);
const mG=P({t:null,d:new T.Vector2},`uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,v).rgb*.2;float w[4];w[0]=.17;w[1]=.12;w[2]=.07;w[3]=.04;for(int i=0;i<4;i++){vec2 o=d*(float(i)+1.)*1.4;s+=(texture2D(t,v+o).rgb+texture2D(t,v-o).rgb)*w[i];}gl_FragColor=vec4(s,1.);}`);
const mF=P({iP:new T.Matrix4,tD:rt.depthTexture,t:rc.texture,sh:0,px:new T.Vector2(1/w,1/h),tS:dof.texture,b0:B[0][0].texture,b1:B[1][0].texture,b2:B[2][0].texture,b3:B[3][0].texture,sd:0,Ex:1.15,bl:1,vg:.55,sat:1.03},LZ+`uniform sampler2D t,tS,b0,b1,b2,b3;uniform vec2 px;uniform float sh,sd,Ex,bl,vg,sat;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture2D(t,v).rgb;if(sh>0.){vec3 n=(texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb)*.25;c=max(c+clamp(c-n,-.25*c-.02,.25*c+.02)*sh,0.);}vec4 s=texture2D(tS,v);c=mix(c,s.rgb,smoothstep(.6,2.2,s.a));
c+=(texture2D(b0,v).rgb*.30+texture2D(b1,v).rgb*.26+texture2D(b2,v).rgb*.22+texture2D(b3,v).rgb*.18)*bl;
c=aces(c*Ex*.72);c=pow(c,vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));
c=mix(vec3(l),c,sat);c+=(1.-smoothstep(0.,.42,l))*vec3(-.012,.004,.026)+smoothstep(.55,1.,l)*vec3(.022,.008,-.02);
vec2 q=(v-vec2(.5,.54))*vec2(.78,1.);c*=1.-smoothstep(.30,.72,length(q))*vg;
float g=fract(sin(dot(gl_FragCoord.xy+sd*17.3,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.028;gl_FragColor=vec4(c,1.);}`);
export const look={vig:.55,sat:1.03,focus:7,ap:1,ex:1.15,bloom:1,sharp:0};
export function render(t){R.setRenderTarget(rt);R.render(scene,cam);const i=cam.projectionMatrixInverse;for(const m of[mAO,mPre,mF,mV,mVb,mC])m.uniforms.iP.value.copy(i);
 mAO.uniforms.P0.value=cam.projectionMatrix.elements[0]*.5;run(mAO,ao);mBl.uniforms.t.value=ao.texture;run(mBl,ao2);
 const on=vol.on?1:0;mC.uniforms.on.value=on;if(on){const sl=vol.sun&&vol.sun.visible?vol.sun.shadow:null,ok=sl&&sl.map&&sl.map.depthTexture;for(const m of[mV,mC]){m.uniforms.cW.value.copy(cam.matrixWorld);m.uniforms.tm.value=t}const u=mV.uniforms;u.hs.value=ok?1:0;u.sD.value=ok?sl.map.depthTexture:null;if(ok)u.sM.value.copy(sl.matrix);u.D.value=vol.d;u.HZ.value=vol.hz;u.hk.value=vol.k;u.y0.value=vol.y0;u.bm.value=vol.beam;u.nf.value=look.focus;u.bs.value=vol.bs;mC.uniforms.dap.value=vol.dap;run(mV,fg);run(mVb,fg2)}run(mC,rc);
 mPre.uniforms.F.value=look.focus;mPre.uniforms.A.value=look.ap*look.focus*1.5;run(mPre,pre);run(mDof,dof);
 mBr.uniforms.t.value=dof.texture;run(mBr,B[0][0]);B.forEach(([a,b],k)=>{const px=1/a.width,py=1/a.height;if(k){mG.uniforms.t.value=B[k-1][0].texture;mG.uniforms.d.value.set(px*.5,0);run(mG,a)}mG.uniforms.t.value=a.texture;mG.uniforms.d.value.set(px,0);run(mG,b);mG.uniforms.t.value=b.texture;mG.uniforms.d.value.set(0,py);run(mG,a)});
 mF.uniforms.sd.value=Math.round(t*30)%97;mF.uniforms.Ex.value=look.ex;mF.uniforms.bl.value=look.bloom;mF.uniforms.vg.value=look.vig;mF.uniforms.sat.value=look.sat;mF.uniforms.sh.value=look.sharp;run(mF,null)}
