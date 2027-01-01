import numpy as np,wave,json
S='./';sr=48000;rg=np.random.default_rng(3)
T=json.load(open(S+'tl.json'));D=T['dur'];N=int(D*sr);w=lambda i,j=0:T['lines'][i]['w'][j][1]
v=wave.open(S+'v/voice.wav');a=np.frombuffer(v.readframes(v.getnframes()),'<i2')/32768
vo=np.interp(np.arange(N)/sr,np.arange(len(a))/24000,a)
def filt(x,lo=None,hi=None):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);g=np.ones_like(f)
    if hi:g/=1+(f/hi)**4
    if lo:g*=(f/lo)**4/(1+(f/lo)**4)
    return np.fft.irfft(F*g,len(x))
# voice polish: low cut, presence, soft compression
vo=filt(vo,75); vo=vo+.35*filt(vo,2500,9000)
env=np.sqrt(np.convolve(vo**2,np.ones(960)/960,'same'))+1e-4;vo*=np.minimum(1,(.12/env))**.45;vo/=np.abs(vo).max();vo*=.85
fx=np.zeros((N+sr*3,2));mu=np.zeros((N+sr*3,2))
def put(b,t,x,g=1,pan=0):
    i=int(max(0,t)*sr);n=min(len(x),len(b)-i);b[i:i+n,0]+=x[:n]*g*(1-max(0,pan));b[i:i+n,1]+=x[:n]*g*(1+min(0,pan))
ti=lambda d:np.arange(int(d*sr))/sr
nz=lambda d:rg.standard_normal(int(d*sr))
def thud(f=70,d=.35):t=ti(d);return np.sin(2*np.pi*(f*t+30*(1-np.exp(-t*30))/30))*np.exp(-t*14)+.25*filt(nz(d),200,1500)*np.exp(-t*40)
def clink(f=1900,d=.9):t=ti(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+4*i))/(1+i) for i,k in enumerate([1,2.76,5.4,1.51]))*.4
def whoosh(d=.28):t=ti(d);return filt(nz(d),300,3500)*np.sin(np.pi*t/d)**2
def pop(f=500):t=ti(.12);return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*35)
def pour(d):t=ti(d);x=filt(nz(d),250,1800)*(.7+.3*np.sin(t*37)*np.sin(t*23));return (x+.5*sum(np.sin(2*np.pi*(f*t+2*np.sin(t*9+f))) for f in(310,420,560))*.12)*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.2)
def sizz(d):t=ti(d);return filt(nz(d),3500,11000)*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.3)
def tick():t=ti(.05);return filt(nz(.05),1500,6000)*np.exp(-t*120)
def bell(f,d=1.6):t=ti(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*3)+.2*np.sin(2*np.pi*f*3.98*t)*np.exp(-t*7))*np.exp(-t*3.2)
for i,f in enumerate([1047,1319,1568]):put(fx,.05+i*.07,bell(f),.07,(-.3,0,.3)[i])
put(fx,w(1)+.2,thud(),.6);put(fx,w(1)+.2,clink(1200,.5),.08)
for i in range(10):put(fx,w(1,6)+.05+i*.09,bell([784,880,1047,1175,1319,1568,1760,2093,2349,2637][i],1.),.04,(i%3-1)*.4)
put(fx,w(2)+.0,pop(),.3)
for i in range(18):put(fx,w(3)+.3+i*.12,pop(300+i*35),.07)
put(fx,w(3,4),clink(1568,1.2),.14);put(fx,w(3,7)+.4,tick(),1.2);put(fx,w(3,8),sizz(1.6),.10)
put(fx,w(4)+1.05,clink(900),.3);put(fx,w(4)+1.05,thud(110,.2),.3);put(fx,w(4,5),sizz(1.7),.14)
for i in range(7):put(fx,w(5)+i*.19,tick(),.9,(-.3,.3)[i%2])
put(fx,w(5,4)+.5,thud(85),.6);put(fx,w(5,4)+.5,clink(700,.6),.15)
put(fx,w(6)+.15,whoosh(.5),.12);put(fx,w(7,7),thud(60,.5),.5)
put(fx,w(8)+.25,bell(1760),.13);put(fx,w(8)+.25,pop(700),.2);put(fx,w(9),sizz(1.3),.10);put(fx,w(9,4),pour(1.0),.28)
for i in range(5):put(fx,w(9,6)+.2+i*.11,clink(2400+i*210,.3),.07,(i%3-1)*.4)
put(fx,w(10)+.1,thud(150,.15),.5)
for i in range(6):put(fx,w(11)+i*.28,tick(),.7,(-.3,.3)[i%2])
c=filt(nz(1.3),800,5000)*(rg.random(int(1.3*sr))<.004)*12;put(fx,w(11,6),filt(c,300,6000),.35)
put(fx,w(12)+.3,thud(180,.2),.6);put(fx,w(12)+.3,filt(nz(.25),700,5000)*np.exp(-ti(.25)*18),.4);put(fx,w(12,2),pour(1.05),.3)
put(fx,w(12,4),whoosh(.5),.15);put(fx,w(13),pop(300),.2);put(fx,w(14)+.1,pop(900),.2);put(fx,w(15)+.9,tick(),1.3);put(fx,w(15,7)+.1,pop(400),.2)
for i in range(7):put(fx,w(15,7)+.2+i*.2,bell(523*2**([0,2,4,7,9,12,14][i]/12),.8),.05)
put(fx,w(17)+.15,filt(nz(1.1),1200,5000)*np.sin(np.pi*ti(1.1)/1.1)**2,.12);put(fx,w(17)+.1,clink(1500,.5),.12)
for i in range(22):put(fx,w(18,5)+.05+i*.075,clink(700*2**(i/16),.18),.07,(i%3-1)*.3)
put(fx,w(19),pour(1.9),.3);put(fx,w(19,6)+.05,clink(1100,.8),.2)
for j,k in enumerate((3,4,5)):
    for i,f in enumerate([0,4,7,12]):put(fx,w(20,k)-.05+i*.05,bell([523,587,698][j]*2**(f/12),1.8),.06,(-.4,.4,-.2,.2)[i])
for i in range(16):put(fx,w(21)+.7+i*.06,pop(600+40*(i%5)),.07)
for i in range(4):put(fx,w(22)+.5+i*.12,bell(880*2**([0,4,7,12][i]/12),1.),.06)
put(fx,w(23)+.25,bell(1319),.08);put(fx,w(23)+.32,bell(1568),.08)
# music: marimba + bass + shaker; loop length fits the video exactly
bpm=round(D/60*112/4)*4*60/D;b=60/bpm;beats=int(round(D/b))
def mar(f,d=.5):t=ti(d);return (np.sin(2*np.pi*f*t)*np.exp(-t*9)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*28))
def bass(f,d=.42):t=ti(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.006)
H=[(0,[0,4,7]),(9,[9,12,16]),(5,[5,9,12]),(7,[7,11,14])];C=261.63
pat=[0,1,2,1,0,2,1,2]
for q in range(beats*2):
    bar=q//8;r0,ch=H[bar%4];t=q*b/2;n=ch[pat[q%8]]+(12 if (q%16)in(6,13) else 0)
    if q%8!=5 or bar%2:put(mu,t,mar(C*2**(n/12)),.16*(1 if q%2==0 else .75),(-.35 if q%2 else .35))
    if q%4==0 or q%8==3:put(mu,t,bass(C/2*2**((r0-12 if r0>6 else r0)/12)),.24)
    s=filt(nz(.07),6000)*np.exp(-ti(.07)*60);put(mu,t,s,.05 if q%2 else .025)
    if q%4==2:put(mu,t,filt(nz(.09),1200,7000)*np.exp(-ti(.09)*45),.10)
for x in(mu,fx):x[:3*sr]+=np.vstack([x[N:],np.zeros((3*sr-(len(x)-N),2))]) if len(x)>N else 0
mu=mu[:N];fx=fx[:N]
e=np.convolve(np.abs(vo),np.ones(9600)/9600,'same');duck=1-.45*np.minimum(1,e/.06)
mix=vo[:,None]*.95+fx*.62+mu*(duck*.42)[:,None]
mix=np.tanh(mix*1.05);mix*=.93/np.abs(mix).max()
o=wave.open(S+'v/mix.wav','wb');o.setparams((2,2,sr,0,'NONE',''));o.writeframes((mix*32767).astype('<i2').tobytes());o.close()
print('ok',bpm,[round(float(np.sqrt((x**2).mean())),4) for x in(vo*.95,fx*.62,mu*.42)])
