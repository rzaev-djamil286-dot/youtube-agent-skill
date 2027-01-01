import os,json,subprocess,re,numpy as np;os.makedirs('v',exist_ok=True)
from say import say,save
S='./'
L=open(S+'lines.txt').read().strip().split('\n'); sr=24000
caps=[re.sub(r'\+','',l) for l in L]
# pause after each line
gap={0:.18,1:.25,2:.12,5:.22,7:.3,8:.12,9:.2,10:.4,12:.12,13:.35,17:.25,18:.3,19:.35,20:.3,22:.3,23:0}
out=[np.zeros(int(.1*sr))];t=.1;tl=[]
def trim(a):
    e=np.convolve(np.abs(a),np.ones(240)/240,'same');i=np.where(e>.006)[0];return a[max(0,i[0]-480):i[-1]+960]
for i,l in enumerate(L):
    a=trim(say(l,'ru_bogdan',1.06)); a=a/np.percentile(np.abs(a),99.5)*.6
    save(f'{S}v/l{i}.wav',a)
    r=json.loads(subprocess.run([S+'asr.sh',f'{S}v/l{i}.wav'],capture_output=True,text=True).stdout.split('\n')[0])
    hyp=r['text'].strip(); ws=[];cur=None
    for tk,ts in zip(r['tokens'],r['timestamps']):
        if tk==' ' or tk.startswith('▁') : cur=None
        tk=tk.replace('▁','').strip()
        if tk:
            if cur is None: cur=[tk,ts];ws.append(cur)
            else: cur[0]+=tk
    ref=caps[i].split(); nr=[re.sub(r'[^а-я]','',w.lower().replace('ё','е')) for w in ref]
    ok=[w[0] for w in ws]==nr
    if not ok: print('DIFF',i,nr,[w[0] for w in ws])
    tm=[w[1] for w in ws] if len(ws)==len(ref) else list(np.linspace(0,len(a)/sr,len(ref)+1)[:-1])
    tl.append(dict(t0=t,t1=t+len(a)/sr,w=[[w,round(t+x,3)] for w,x in zip(ref,tm)]))
    out+=[a,np.zeros(int(gap.get(i,.15)*sr))];t+=len(a)/sr+gap.get(i,.15)
v=np.concatenate(out);save(S+'v/voice.wav',v);D=len(v)/sr
json.dump(dict(dur=D,lines=tl),open(S+'tl.json','w'),ensure_ascii=False);print('dur',D)
for i,x in enumerate(tl):print(i,round(x['t0'],2),round(x['t1'],2),' '.join(f"{w}@{s:.1f}" for w,s in x['w']))
