import os
import json,re,unicodedata
def load(path=os.path.join(os.path.dirname(os.path.abspath(__file__)),'course.txt')):
    units=[];ears=[];u=None
    for ln in open(path,encoding='utf8'):
        ln=ln.rstrip('\n')
        if not ln.strip() or ln[0]=='#': continue
        k,rest=ln[0],ln[2:]; f=[x.strip() for x in rest.split('|')]
        if k=='U': u=dict(id=f[0],name=f[1],title=f[2],can=f[3],cards=[],words=[],phrases=[],scene=None); units.append(u)
        elif k=='I': u['cards'].append(dict(id=f"{u['id']}-i{len(u['cards'])}",t=f[0],b=f[1],x=[e.strip() for e in f[2].split(';')]))
        elif k=='W': u['words'].append(dict(id=f"{u['id']}-w{len(u['words'])}",k='w',fr=f[0],en=f[1],e=f[2],g=f[3] if len(f)>3 else ''))
        elif k=='P':
            a,o=f[3].split('>'); toks=f[0].split()
            u['phrases'].append(dict(id=f"{u['id']}-p{len(u['phrases'])}",k='p',fr=f[0],en=f[1],tags=f[2].split(','),cl=a.strip(),op=[x.strip() for x in o.split(',')]))
        elif k=='S': u['scene']=dict(id=f"{u['id']}-s",t=f[0],place=f[1],lines=[],q=[])
        elif k in 'AB': u['scene']['lines'].append(dict(w=k,fr=f[0],en=f[1]))
        elif k=='Q': u['scene']['q'].append(dict(q=f[0],a=f[1:]))
        elif k=='E': ears.append(dict(id=f"ear{len(ears)}",a=f[0],b=f[1],ea=f[2],eb=f[3],s=f[4]))
        else: raise SystemExit('bad '+ln)
    return units,ears
def norm(t):
    t=t.replace('’',"'").lower(); t=re.sub(r"[^\w' -]",' ',t); return re.sub(r'\s+',' ',t).strip()
def tokens(fr): return [x for x in (re.sub(r'[!?.,;:«»]','',w) for w in fr.split()) if x]
if __name__=='__main__':
    U,E=load(); bad=0
    for u in U:
        assert len(u['cards'])==2 and u['scene'] and len(u['scene']['q'])==2,u['id']
        assert u['scene']['q'] and all(len(q['a'])==3 for q in u['scene']['q'])
        for p in u['phrases']:
            t=[x.lower() for x in tokens(p['fr'])]; c=[x.lower() for x in p['cl'].split()]
            if not any(t[i:i+len(c)]==c for i in range(len(t))): print('CLOZE?',p['fr'],p['cl']); bad+=1
            if len(p['op'])!=2: print('OPT?',p['fr']); bad+=1
    fr=[x['fr'] for u in U for x in u['words']+u['phrases']]; print('dups',{x for x in fr if fr.count(x)>1})
    print(len(U),sum(len(u['words']) for u in U),sum(len(u['phrases']) for u in U),len(E),'bad',bad)
    print(len({t.lower() for u in U for x in u['phrases'] for t in tokens(x['fr'])}),'tokens')
