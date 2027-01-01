"""Records the RING-0 read-aloud voice: one small MP3 per line, in ring-0/voice/.

Voice: Kokoro (open model, Apache 2.0), "af_heart". Needs kokoro-v1.0.onnx and voices-v1.0.bin
from github.com/thewh1teagle/kokoro-onnx, in the folder named by VOICES.
  pip install kokoro-onnx numpy ; python3 voice.py [first] [step]
Lines that already have a file are kept. Files for lines the game no longer has are deleted by --finish,
which also writes the list of recorded lines into ring-0/index.html.
"""
import json,os,re,subprocess,sys
HERE=os.path.dirname(os.path.abspath(__file__));GAME=os.path.join(HERE,'../../ring-0');OUT=os.path.join(GAME,'voice')
LINES=json.loads(subprocess.run(['node',HERE+'/lines.cjs'],capture_output=True,text=True,check=True).stdout)
SAY=[(r'\b0800\b','zero eight zero zero'),(r'\b0008\b','zero zero zero eight'),(r'\b86DD\b','eight six D D'),(r'▶ ',''),(r'\bA(?= (?:sends|and B|takes|saves|to B|runs|first|was|costs|then|waits|to TX)\b|, B)','Eigh'),(r' \(lo\)',', called L O'),(r'0x([0-9A-Fa-f]+)',lambda m:'hex '+' '.join(m[1])),(r'\b0(\d) 00\b',r'zero \1, zero zero'),(r'\b0(\d) 0(\d)\b',r'zero \1, zero \2'),(r'\b81 00\b','8 1, zero zero'),(r'\b86 DD\b','8 6, D D'),(r'127\.0\.0\.1','one twenty-seven, dot zero, dot zero, dot one'),
 (r'recv\((\d+), (\d+)\)',r'receive, \1, \2'),(r'p\[(\d+)\]',r'p at \1'),(r'/sys/kernel/btf/vmlinux','the B T F file for v m linux'),
 (r'bpf_xdp_adjust_head','the X D P adjust head helper'),(r'bpf_ringbuf_reserve','ring buffer reserve'),(r'sk_buff','S K buff'),(r'data_end','data end'),
 (r'XDP_(PASS|DROP|TX)',lambda m:'X D P '+m[1].lower().replace('tx','T X')),(r'AF_XDP','A F X D P'),(r'cilium/ebpf','cilium e B P F'),
 (r'eBPF','e B P F'),(r'BPF','B P F'),(r'XDP','X D P'),(r'CO-RE','co-ree'),(r'\brecv\b','receive'),(r'recvfrom','receive from'),(r'EtherType','ether type'),
 (r'IPv(\d)',r'I P version \1'),(r'\bTCP\b','T C P'),(r'\bUDP\b','U D P'),(r'\bBTF\b','B T F'),(r'\bRSS\b','R S S'),(r'\bRX\b','R X'),(r'\bTX\b','T X'),(r'\bEOF\b','end of file'),
 (r'\bNULL\b','null'),(r'\bNAPI\b','nappy'),(r'\bUMEM\b','U mem'),(r'\bNIC\b','nick'),(r'\bVLAN\b','V lan'),(r'\bLSM\b','L S M'),(r'\bELF\b','elf'),(r'\bTC\b','T C'),(r'\bTLS\b','T L S'),
 (r'\bPING\b','ping'),(r'\bHELLO\b','hello'),(r'\bKERNEL\b','kernel'),(r'\bPASS\b','pass'),(r'\bDROP\b','drop'),(r'\bFILL\b','fill'),(r'\bCOMPLETION\b','completion'),
 (r'\bR(\d+)–R(\d+)',r'R \1 to R \2'),(r'\bR(\d+)\b',r'R \1'),(r'\bp99\b','p ninety-nine'),(r'\bns\b','nanoseconds'),(r'(\d),(\d{3})',r'\1\2'),(r'(\d+)–(\d+)',r'\1 to \2'),
 (r'\b(KER|NEL|KE|HEL|RNEL|LO)\b',lambda m:' '.join(m[1])),(r'×',' times '),(r'÷',' divided by '),(r'≤',' at most '),(r'(?<=\d) ?− ?(?=\d)',' minus '),(r'−','minus '),(r' \+ ',' plus '),(r' = ',' equals '),(r' >= ',' is at least '),(r' > ',' is more than '),(r'<(\d)',r'less than \1'),(r' · ','. '),(r'[“”]','')]
def spoken(t):
    for a,b in SAY: t=re.sub(a,b,t)
    t=re.sub(r'\s+',' ',t).strip()
    return t if t[-1:] in '.?!:' else t+'.'
if '--finish' in sys.argv:
    keep={k for k,_ in LINES if os.path.exists(f'{OUT}/{k}.mp3')}
    for f in os.listdir(OUT):
        if f[:-4] not in {k for k,_ in LINES}: os.remove(f'{OUT}/{f}')
    p=GAME+'/index.html';s=open(p).read();s,n=re.subn(r"const voiceHas=new Set\('[^']*'\.split",lambda m:"const voiceHas=new Set('"+' '.join(sorted(keep))+"'.split",s);assert n==1
    open(p,'w').write(s);print(len(keep),'of',len(LINES),'lines recorded');sys.exit()
if '--show' in sys.argv:
    for k,t in LINES: print(k,'|',spoken(t))
    sys.exit()
import numpy as np,onnxruntime as ort
from kokoro_onnx import Kokoro
V=os.environ.get('VOICES','.');o=ort.SessionOptions();o.intra_op_num_threads=1;o.inter_op_num_threads=1
k=Kokoro.from_session(ort.InferenceSession(V+'/kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),V+'/voices-v1.0.bin')
n=[int(a) for a in sys.argv[1:3]] or [0,1]
for key,t in LINES[n[0]::n[1]]:
    f=f'{OUT}/{key}.mp3'
    if os.path.exists(f): continue
    x,sr=k.create(spoken(t),voice='af_heart',speed=1.0,lang='en-us');x=np.asarray(x,dtype=np.float32)
    i=np.where(np.abs(x)>.01)[0];x=x[max(0,i[0]-1200):i[-1]+2400];x*=.89/np.abs(x).max()
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','40k','-f','mp3',f+'.tmp'],input=x.tobytes(),check=True);os.replace(f+'.tmp',f)
