"""Collects the Alpine Linux packages for Real Linux: the kernel, and the few programs in WANT."""
import re,os,subprocess,shutil
B='https://dl-cdn.alpinelinux.org/alpine/v3.25';P={};SO={}
for r,repo in(('main','main'),('comm','community')):
    os.makedirs(f'idx/{r}',exist_ok=True)
    if not os.path.exists(f'idx/{r}/APKINDEX'):
        subprocess.run(['curl','-sf','-o','i.tgz',f'{B}/{repo}/x86/APKINDEX.tar.gz'],check=True);subprocess.run(['tar','xzf','i.tgz','-C',f'idx/{r}'],stderr=subprocess.DEVNULL)
for r in('main','comm'):
    for b in open(f'idx/{r}/APKINDEX').read().split('\n\n'):
        d=dict(l.split(':',1) for l in b.split('\n') if ':' in l)
        if 'P' in d:
            repo={'main':'main','comm':'community'}[r];P[d['P']]=(repo,d['V'],d.get('D','').split(),d.get('L',''),d.get('U',''))
            for x in d.get('p','').split():
                if x.startswith('so:'): SO[x.split('=')[0]]=d['P']
WANT=['busybox','busybox-extras','iproute2-ss','tcpdump','micropython']
got=[]
def need(n):
    n=re.split('[<>=~]',n)[0] if not n.startswith('so:') else SO.get(re.split('=',n)[0])
    if not n or n in got or n not in P or n.startswith('/'): return
    got.append(n)
    for d in P[n][2]:
        if not d.startswith('!'): need(d)
for w in WANT: need(w)
os.makedirs('apk',exist_ok=True)
for n in got+['linux-virt']:
    r,v=P[n][:2];f=f'apk/{n}-{v}.apk'
    if not os.path.exists(f): subprocess.run(['curl','-sf','-o',f,f'{B}/{r}/x86/{n}-{v}.apk'],check=True)
    print(n,v,P[n][3],os.path.getsize(f))
shutil.rmtree('root',ignore_errors=True);os.makedirs('root')
for n in got: subprocess.run(['tar','xzf',f'apk/{n}-{P[n][1]}.apk','-C','root','--exclude=.*'],stderr=subprocess.DEVNULL)
os.makedirs('kern',exist_ok=True);subprocess.run(['tar','xzf',f"apk/linux-virt-{P['linux-virt'][1]}.apk",'-C','kern','--exclude=.SIGN*'],stderr=subprocess.DEVNULL)
