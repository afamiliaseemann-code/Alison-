# transcreve as falas para conferir a pronuncia: python3 ouve.py 3D02
import json,sys
import soundfile as sf,numpy as np
from math import gcd
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
n=sys.argv[1];m=WhisperModel("small",compute_type="int8");T=json.load(open(f"vo_{n}/tempos.json"))
for a,i in T.items():
    y,r=sf.read(f"vo_{n}/{a}.wav",dtype="float32");g=gcd(r,16000);y=np.pad(resample_poly(y,16000//g,r//g),8000).astype("float32")
    s,_=m.transcribe(y,language=i["l"][:2]);print(a,"|"," ".join(w["w"] if isinstance(w,dict) else w[0] for w in i["w"]),"|","".join(x.text for x in s))
