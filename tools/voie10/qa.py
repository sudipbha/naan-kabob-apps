import os
HERE=os.path.dirname(os.path.abspath(__file__)); VOICES=os.environ.get('VOICES','voices')  # folder with the unpacked sherpa-onnx voice downloads
import sherpa_onnx as s,numpy as np,glob,re,sys,difflib
from piper import PiperVoice,SynthesisConfig
from parse import load,norm
W=VOICES+'/sherpa-onnx-whisper-small/small-'
R=s.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt',language='fr',num_threads=2)
def hear(x,sr):
    st=R.create_stream(); x=np.concatenate([np.zeros(sr//4),x,np.zeros(sr//2)]).astype(np.float32); st.accept_waveform(sr,x); R.decode_stream(st); return st.result.text
VS={'siwis':('siwis',0),'tom':('tom',0),'jess':('upmc',0),'pierre':('upmc',1)}
M={n:PiperVoice.load(glob.glob(VOICES+f'/vits-piper-fr_FR-{n}-medium/*.onnx')[0]) for n in ['siwis','tom','upmc']}
def say(v,t,ls=1.08):
    m,sid=VS[v]; ch=[c.audio_float_array for c in M[m].synthesize(t,syn_config=SynthesisConfig(speaker_id=sid,length_scale=ls))]
    return np.concatenate(ch),M[m].config.sample_rate
if __name__=='__main__':
    U,E=load(); P=[p['fr'] for u in U for p in u['phrases']][::8]
    for v in VS:
        tot=0
        for t in P:
            x,sr=say(v,t); h=hear(x,sr); r=difflib.SequenceMatcher(None,norm(t),norm(h)).ratio(); tot+=r
            if r<.85: print(v,'|',t,'|',h)
        print(v,round(tot/len(P),3),sr)
