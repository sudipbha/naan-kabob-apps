import os
HERE=os.path.dirname(os.path.abspath(__file__)); VOICES=os.environ.get('VOICES','voices')  # folder with the unpacked sherpa-onnx voice downloads
import numpy as np,json,os,subprocess,difflib,glob,sys,hashlib
from concurrent.futures import ThreadPoolExecutor
from qa import say,hear,norm,PiperVoice,SynthesisConfig,M
from parse import load,tokens
OUT=os.path.join(HERE,'../../voie10/audio'); RAD=OUT+'/radio'; os.makedirs(RAD,exist_ok=True)
SR=24000
U,E=load()
amy=PiperVoice.load(glob.glob(VOICES+'/vits-piper-en_US-amy-medium/*.onnx')[0])
def en(t):
    x=np.concatenate([c.audio_float_array for c in amy.synthesize(t,syn_config=SynthesisConfig(length_scale=1.05))]); return clean(x,amy.config.sample_rate)
def clean(x,sr,pad=.05):
    x=np.asarray(x,dtype=np.float32)
    e=np.convolve(np.abs(x),np.ones(sr//100)/(sr//100),'same'); th=max(e.max()*.03,1e-4); i=np.where(e>th)[0]
    a=max(0,i[0]-int(.03*sr)); b=min(len(x),i[-1]+int(.09*sr)); x=x[a:b].copy()
    n=int(.012*sr); x[:n]*=np.linspace(0,1,n); n=int(.04*sr); x[-n:]*=np.linspace(1,0,n)
    act=x[np.abs(x)>.02]; r=np.sqrt((act**2).mean()) if len(act) else .1
    x=np.tanh(x*(.16/r)*1.0)*.97
    if sr!=SR:
        import soxr; x=soxr.resample(x,sr,SR)
    return np.concatenate([np.zeros(int(pad*SR)),x,np.zeros(int(.06*SR))]).astype(np.float32)
def mp3(x,q='6',path=None):
    c=['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-q:a',q,'-write_xing','0','-id3v2_version','0','-f','mp3',path or '-']
    return subprocess.run(c,input=x.astype(np.float32).tobytes(),stdout=subprocess.PIPE,check=True).stdout
def score(t,x):
    import re
    h=hear(x,SR); D={'0':'zéro','1':'un','2':'deux','3':'trois','4':'quatre','5':'cinq','6':'six','7':'sept','8':'huit','9':'neuf','10':'dix','12':'douze','20':'vingt','28':'vingt-huit','30':'trente'}
    f=lambda s:norm(re.sub(r'(\d+) ?h\b',lambda m:m[1]+' heures',re.sub(r'\$',' dollars ',s))); g=lambda s:re.sub(r'\d+',lambda m:D.get(m[0],m[0]),f(s)).replace(' ','').replace('œ','oe').replace('-','')
    return difflib.SequenceMatcher(None,g(t),g(h)).ratio(),h
report=[]
def best(t,prefs,ls=1.08,min_ok=.9):
    top=None
    for v in prefs:
        for l in (ls,ls*1.12):
            x=clean(*say(v,t,l)); r,h=score(t,x)
            if top is None or r>top[0]: top=(r,x,v,h)
            if r>=min_ok: return top
    report.append((round(top[0],2),top[2],t,top[3])); return top
packs={};wav={}
def add(pack,key,x,q='6'): packs.setdefault(pack,[]).append((key,x)); wav[key]=x
for ui,u in enumerate(U):
    print(u['id'],flush=True)
    for i,w in enumerate(u['words']):
        v=['siwis','tom'][i%2]; add(u['id'],w['id']+'.a',clean(*say(v,w['fr']+'.',1.12))); add(u['id'],w['id']+'.b',clean(*say(['tom','siwis'][i%2],w['fr']+'.',1.12)))
    for i,p in enumerate(u['phrases']):
        r,x,v,_=best(p['fr'],['siwis','tom'][::1 if i%2 else -1]); add(u['id'],p['id']+'.a',x)
        o='tom' if v=='siwis' else 'siwis'; r2,x2,v2,_=best(p['fr'],[['pierre','jess'][i%2],o,'siwis'] if i%3==0 else [o,'jess','pierre','siwis'],1.0); add(u['id'],p['id']+'.b',x2)
        add(u['id'],p['id']+'.s',clean(*say('siwis',p['fr'],1.75)))
    male=u['id'] in('placedarmes','lachine','rosemont')
    for i,l in enumerate(u['scene']['lines']):
        pr=['tom'] if l['w']=='B' else (['pierre','siwis'] if male else (['jess','siwis'] if ui%3==2 else ['siwis']))
        # keep one voice per role
        l['x']=None
        add(u['id'],f"{u['scene']['id']}{i}.a",best(l['fr'],['tom','siwis'] if l['w']=='B' else ['siwis'],1.05,.9)[1])
        add(u['id'],f"{u['scene']['id']}{i}.s",clean(*say('tom' if l['w']=='B' else 'siwis',l['fr'],1.6)))
for t in sorted({t for u in U for x in u['phrases'] for t in tokens(x['fr'])},key=str.lower):
    k='t:'+t.lower()
    if k not in wav: add('tok',k,clean(*say('siwis',t+'.',1.1),pad=.02))
for e in E:
    for s in 'ab':
        for v,n in(('siwis','a'),('tom','b')): add('ear',f"{e['id']}{s}.{n}",clean(*say(v,e[s]+'.',1.2)))
idx={'packs':{},'clips':{}}
with ThreadPoolExecutor(3) as ex:
    for pk,cl in packs.items():
        data=list(ex.map(lambda c:mp3(c[1]),cl)); off=0
        for (k,x),d in zip(cl,data): idx['clips'][k]=[pk,off,len(d),round(len(x)/SR,2)]; off+=len(d)
        b=b''.join(data); h=hashlib.md5(b).hexdigest()[:8]; open(f'{OUT}/{pk}.bin','wb').write(b); idx['packs'][pk]=[f'{pk}.bin?v={h}',len(b)]
json.dump(idx,open(OUT+'/index.json','w'),ensure_ascii=False,separators=(',',':'))
def sil(s): return np.zeros(int(s*SR),dtype=np.float32)
def chime():
    out=np.zeros(int(1.9*SR),dtype=np.float32)
    for i,f in enumerate((392.0,587.33,493.88,783.99)):
        t=np.arange(int(1.2*SR))/SR; n=(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*np.exp(-4*t)*.13; a=int(i*.19*SR); m=min(len(n),len(out)-a); out[a:a+m]+=n[:m]
    return out
meta={}
for n,u in enumerate(U):
    s=[chime(),en(f"Station {n+1}. {u['title']}. I'll say the English. You say it in French before I do."),sil(1)]
    for p in u['phrases']:
        a,b=wav[p['id']+'.a'],wav[p['id']+'.b']; s+=[en(p['en']),sil(1.6+1.25*len(a)/SR),a,sil(.9),b,sil(1.3)]
    s+=[chime(),en(f"Now listen to the scene. {u['scene']['place']}."),sil(.6)]
    dlg=[]; 
    for i,l in enumerate(u['scene']['lines']): dlg+=[wav[f"{u['scene']['id']}{i}.a"],sil(.45)]
    s+=dlg+[sil(1),en("Once more. This time, whisper along."),sil(.5)]+dlg+[chime()]
    x=np.concatenate(s); mp3(x,'6',f"{RAD}/{u['id']}.mp3"); meta[u['id']]=round(len(x)/SR)
json.dump(meta,open(RAD+'/index.json','w'))
json.dump(sorted(report),open('audio_report.json','w'),ensure_ascii=False,indent=0)
print('DONE',len(wav),'flagged',len(report))
