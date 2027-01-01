import json,wave,sys,re,numpy as np,onnxruntime as ort,os
D=os.path.dirname(os.path.abspath(__file__));M=json.load(open(D+'/manifest.json'));V=M['symbols'];s=ort.InferenceSession(D+'/model.onnx')
def say(t,spk,speed=1.0):
    t=re.sub(r'(?<!\+)ё','+ё',t.lower()); ids=[M['sos_id']]+[V[c] for c in t if c in V]+[M['eos_id']]
    return s.run(None,{'input_ids':np.array([ids]),'speaker_id':np.array([M['speakers'][spk]]),'speed':np.array([speed],dtype=np.float32)})[0][0]
def save(p,a,sr=24000):
    w=wave.open(p,'wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes());w.close()
def f0(a,sr=24000):
    r=[]
    for i in range(0,len(a)-1200,600):
        x=a[i:i+1200]; 
        if x.std()<.03: continue
        x=x-x.mean();c=np.correlate(x,x,'full')[1199:];k=np.argmax(c[60:400])+60
        if c[k]>.5*c[0]: r.append(sr/k)
    return np.percentile(r,[10,50,90]) if r else [0,0,0]
if __name__=='__main__':
    L=open(D+'/lines.txt').read().split('\n')[:-1];T=' '.join(L[3:8])
    for k in 'alexandr dmitriy bogdan igor roman eduard marat gamat sibday safarhuja'.split():
        a=say(T,'ru_'+k);save(f'{D}/t_{k}.wav',a);print(k,round(len(a)/24000,1),'s f0',[int(v) for v in f0(a)],'rms',round(float(a.std()),3),flush=True)
