# голос: строки lines.txt вида «текст|пауза», + перед ударной гласной, * перед жёлтым словом в субтитрах
import os,json,subprocess,re,numpy as np;os.makedirs('v',exist_ok=True)
from say import say,save
L0=[l for l in open('lines.txt').read().strip().split('\n')];sr=24000
L=[l.split('|')[0] for l in L0];gap=[float(l.split('|')[1]) for l in L0]
out=[np.zeros(int(.1*sr))];t=.1;tl=[]
def trim(a):
    e=np.convolve(np.abs(a),np.ones(240)/240,'same');i=np.where(e>.006)[0];return a[max(0,i[0]-480):i[-1]+960]
for i,l in enumerate(L):
    a=trim(say(l.replace('*',''),'ru_bogdan',1.08));a=a/np.percentile(np.abs(a),99.5)*.6;save(f'v/l{i}.wav',a)
    r=json.loads(subprocess.run(['./asr.sh',f'v/l{i}.wav'],capture_output=True,text=True).stdout.split('\n')[0]);ws=[];cur=None
    for tk,ts in zip(r['tokens'],r['timestamps']):
        if tk==' ' or tk.startswith('▁'):cur=None
        tk=tk.replace('▁','').strip()
        if tk:
            if cur is None:cur=[tk,ts];ws.append(cur)
            else:cur[0]+=tk
    ref=[w.replace('+','') for w in l.split()];nr=[re.sub(r'[^а-я]','',w.lower().replace('ё','е')) for w in ref]
    if [w[0] for w in ws]!=nr:print('DIFF',i,' '.join(nr),'|',' '.join(w[0] for w in ws))
    if len(ws)==len(ref):tm=[w[1] for w in ws]
    else:c=np.cumsum([0]+[len(x)+1 for x in nr]);tm=list(c[:-1]/c[-1]*(len(a)/sr-.1))
    tl.append(dict(t0=t,t1=t+len(a)/sr,w=[[w.replace('*',''),round(t+x,3),int('*' in w)] for w,x in zip(ref,tm)]))
    out+=[a,np.zeros(int(gap[i]*sr))];t+=len(a)/sr+gap[i]
v=np.concatenate(out);save('v/voice.wav',v);D=len(v)/sr
json.dump(dict(dur=D,lines=tl),open('tl.json','w'),ensure_ascii=False);print('dur',round(D,2),'words',sum(len(x['w']) for x in tl))
