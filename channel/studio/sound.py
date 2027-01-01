# звук выпуска: голос, эффекты и музыка — всё синтезируется здесь
import numpy as np,wave,json
sr=48000;rg=np.random.default_rng(3)
T=json.load(open('tl.json'));D=T['dur'];N=int(D*sr)
def w(i,j=0):
    L=T['lines'][i]['w']
    if isinstance(j,str):
        for x in L:
            if x[0].lower().startswith(j):return x[1]
        raise KeyError((i,j))
    return L[j][1]
ti=lambda d:np.arange(int(d*sr))/sr
nz=lambda d:rg.standard_normal(int(d*sr))
def filt(x,lo=None,hi=None):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);g=np.ones_like(f)
    if hi:g/=1+(f/hi)**4
    if lo:g*=(f/lo)**4/(1+(f/lo)**4)
    return np.fft.irfft(F*g,len(x))
fx=np.zeros((N+sr*3,2));mu=np.zeros((N+sr*3,2))
def put(b,t,x,g=1,pan=0):
    i=int(max(0,t)*sr);n=min(len(x),len(b)-i)
    if n>0:b[i:i+n,0]+=x[:n]*g*(1-max(0,pan));b[i:i+n,1]+=x[:n]*g*(1+min(0,pan))
def P(t,x,g=.3,pan=0):put(fx,t,x,g,pan)
fade=lambda d,a=.1,b=.2:np.minimum(1,ti(d)/a)*np.minimum(1,(d-ti(d))/b)
def thud(f=70,d=.35):t=ti(d);return np.sin(2*np.pi*(f*t+30*(1-np.exp(-t*30))/30))*np.exp(-t*14)+.25*filt(nz(d),200,1500)*np.exp(-t*40)
def clink(f=1900,d=.9):t=ti(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+4*i))/(1+i) for i,k in enumerate([1,2.76,5.4,1.51]))*.4
def whoosh(d=.28,lo=300,hi=3500):t=ti(d);return filt(nz(d),lo,hi)*np.sin(np.pi*t/d)**2
def pop(f=500):t=ti(.12);return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*35)
def pour(d):t=ti(d);x=filt(nz(d),250,1800)*(.7+.3*np.sin(t*37)*np.sin(t*23));return (x+.06*sum(np.sin(2*np.pi*(f*t+2*np.sin(t*9+f))) for f in(310,420,560)))*fade(d,.15)
def sizz(d):return filt(nz(d),3500,11000)*fade(d,.2,.3)
def tick():return filt(nz(.05),1500,6000)*np.exp(-ti(.05)*120)
def bell(f,d=1.6):t=ti(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*3)+.2*np.sin(2*np.pi*f*3.98*t)*np.exp(-t*7))*np.exp(-t*3.2)
def knock(f=220):t=ti(.14);return (np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*2.3*t))*np.exp(-t*45)+.5*filt(nz(.14),500,4000)*np.exp(-t*90)
def crack(d=.5):t=ti(d);return filt(nz(d),500,7000)*(np.exp(-t*25)+.5*np.exp(-np.abs(t-.07)*90)+.4*np.exp(-np.abs(t-.13)*90))+.6*np.sin(2*np.pi*140*t)*np.exp(-t*22)
def splash(d=.9):t=ti(d);return filt(nz(d),350,5500)*np.exp(-t*5)*np.minimum(1,t/.01)+.4*np.sin(2*np.pi*(260*t-120*t*t))*np.exp(-t*14)
def rumble(d=1.):return filt(nz(d),30,170)*fade(d)*5
def crumble(d=.9):x=filt(nz(d),300,3500)*(rg.random(int(d*sr))<.006)*14;return filt(x,200,4000)*fade(d,.03,.3)+rumble(d)*.35
def rustle(d=.6):t=ti(d);return filt(nz(d),1500,8000)*(.5+.5*np.sin(t*41)*np.sin(t*17))*fade(d)
def wind(d=1.5):t=ti(d);return filt(nz(d),250,1400)*(.6+.4*np.sin(t*5))*fade(d,.3,.3)
def boing(f=180,d=.7):t=ti(d);return np.sin(2*np.pi*(f*t+3*np.sin(t*55)*np.exp(-t*4)))*np.exp(-t*6)
def slide(a,b,d=.6):t=ti(d);return np.sin(2*np.pi*(a*t+(b-a)*t*t/(2*d)))*np.sin(np.pi*t/d)
def motor(f=55,d=1.5):t=ti(d);p=2*np.pi*f*t;return (sum(np.sin(p*k)/k for k in range(1,8))*.5+filt(nz(d),200,1500)*.3)*(.8+.2*np.sin(t*60))*fade(d)
def trumpet(d=.8):t=ti(d);f=330+190*np.sin(np.pi*t/d)+12*np.sin(t*45);p=2*np.pi*np.cumsum(f)/sr;return sum(np.sin(p*k)/k**.8 for k in range(1,9))*.3*fade(d,.05,.2)
def snap():return tick()*1.5+0
def chord(t,ns=(0,4,7,12),r=523,g=.06,d=.05):
    for i,n in enumerate(ns):P(t+i*d,bell(r*2**(n/12),1.5),g,(-.35,.35,-.15,.15)[i%4])
def up(t,n=8,g=.05,d=.08,r=523):
    for i in range(n):P(t+i*d,bell(r*2**([0,2,4,7,9,12,14,16,19,21][i%10]/12),.8),g,(i%3-1)*.35)
def steps(t,n,d=.22,g=.35,f=90):
    for i in range(n):P(t+i*d,thud(f,.2),g,(-.2,.2)[i%2])
def knocks(t,n,d=.21,g=.35,f=230):
    for i in range(n):P(t+i*d,knock(f*(1+.06*(i%2))),g,(-.2,.2)[i%2])
def warn(i):P(w(i)-.08,bell(988,.5),.12);P(w(i)+.1,bell(740,.6),.12)
def ducky(d=.25):t=ti(d);f=900+300*np.sin(np.pi*t/d);p=2*np.pi*np.cumsum(f)/sr;return np.sign(np.sin(p))*.3*np.sin(np.pi*t/d)*(1+.5*np.sin(t*300))
def mar(f,d=.5):t=ti(d);return np.sin(2*np.pi*f*t)*np.exp(-t*9)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*28)
def pluck(f,d=.5):t=ti(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+3*k))/k for k in range(1,6))*.8
def pad(f,d=2.):t=ti(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.004*t)+.3*np.sin(4*np.pi*f*t))*fade(d,.4,.5)*.5
def bass(f,d=.42):t=ti(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.006)
def finish(H,pat,bpm=112,C=261.63,inst=mar,bs=(0,3,4),pads=0,oct=(6,13)):
    # петля: целое число тактов на длину ролика
    bpm=max(4,round(D/60*bpm/4)*4)*60/D;b=60/bpm;beats=int(round(D/b))
    for q in range(beats*2):
        bar=q//8;r0,ch=H[bar%len(H)];t=q*b/2;k=pat[q%len(pat)]
        if k is not None:put(mu,t,inst(C*2**((ch[k%3]+12*(k//3)+(12 if q%16 in oct else 0))/12)),.16*(1 if q%2==0 else .75),(-.35 if q%2 else .35))
        if q%8 in bs:put(mu,t,bass(C/2*2**((r0-12 if r0>6 else r0)/12)),.24)
        if pads and q%8==0:
            for c in ch:put(mu,t,pad(C*2**(c/12),b*4.2),pads)
        put(mu,t,filt(nz(.07),6000)*np.exp(-ti(.07)*60),.05 if q%2 else .025)
        if q%4==2:put(mu,t,filt(nz(.09),1200,7000)*np.exp(-ti(.09)*45),.10)
    M_=mu.copy();F_=fx.copy();M_[:3*sr]+=M_[N:N+3*sr];F_[:sr//2]+=F_[N:N+sr//2];M_=M_[:N];F_=F_[:N]
    v=wave.open('v/voice.wav');vr=v.getframerate();a=np.frombuffer(v.readframes(v.getnframes()),'<i2')/32768
    vo=np.interp(np.arange(N)/sr,np.arange(len(a))/vr,a,right=0);vo=filt(vo,75);vo=vo+.35*filt(vo,2500,9000)
    env=np.sqrt(np.convolve(vo**2,np.ones(960)/960,'same'))+1e-4;vo*=np.minimum(1,(.12/env))**.45;vo/=np.abs(vo).max();vo*=.85
    e=np.convolve(np.abs(vo),np.ones(9600)/9600,'same');duck=1-.45*np.minimum(1,e/.06)
    mix=vo[:,None]*.95+F_*.62+M_*(duck*.42)[:,None];mix=np.tanh(mix*1.05);mix*=.93/np.abs(mix).max()
    o=wave.open('v/mix.wav','wb');o.setparams((2,2,sr,0,'NONE',''));o.writeframes((mix*32767).astype('<i2').tobytes());o.close()
    print('ok',round(bpm,1),[round(float(np.sqrt((x**2).mean())),4) for x in(vo*.95,F_*.62,M_*.42)])
