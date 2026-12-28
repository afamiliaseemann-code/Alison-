#!/bin/bash
# ./confere.sh NN [NN...]: transcreve as falas, mede volume e monta out/folha.png para olhar
cd "$(dirname "$0")"
for k in "$@"; do N=$(python3 -c "import json;print(json.load(open('roteiros/$k.json'))['nome'])"); (echo "$N $(ffprobe -v error -show_entries stream=width,height,duration -of csv=p=0 out/$N.mp4|tr '\n' ' ') $(ffmpeg -hide_banner -i out/$N.mp4 -af ebur128=peak=true -f null - 2>&1|grep -E '^ +(I|Peak):'|tr -s ' \n' ' ')"; ffmpeg -v error -y -i out/$N.mp4 -vf "fps=1/2,scale=170:-1,tile=15x1" -frames:v 1 out/f$k.png)& done; wait
python3 - "$@" <<'P'
import sys,json,subprocess
from PIL import Image
a=[Image.open(f"out/f{k}.png") for k in sys.argv[1:]];W=Image.new("RGB",(a[0].width,sum(x.height for x in a)));y=0
for x in a:W.paste(x,(0,y));y+=x.height
W.save("out/folha.png")
try:
    import numpy as np;from faster_whisper import WhisperModel
except ImportError:sys.exit("sem faster-whisper: pip install faster-whisper")
m=WhisperModel("small",compute_type="int8",cpu_threads=4);v=set()
for k in sys.argv[1:]:
    VO={"propria":"vo_p","alisson":"vo_a","alisson_tom":"vo_t"}.get(json.load(open(f"roteiros/{k}.json")).get("voz"),"vo")
    for c in json.load(open(f"roteiros/{k}.json"))["cenas"]:
        for f in c["falas"]+c.get("depois",[]):
            if f["arq"] in v:continue
            v.add(f["arq"]);x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",VO+"/"+f["arq"]+".mp3","-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout,np.float32)
            cod=json.load(open(f"roteiros/{k}.json"))["nome"].split("_")[-2].lower();est={"en":"uk","ja":"jp"}.get(cod,cod) if f["arq"].split("_")[-1] in("c1","c2","c3","c4") else c.get("flag") if f.get("card") and not f.get("trad") or f["arq"].endswith(("_f1","_f2")) else None
            if f["arq"].endswith("_f1") and not est:est=next((d["flag"] for d in json.load(open(f"roteiros/{k}.json"))["cenas"] if d.get("flag")),None)
            print(f["arq"],"|",f["texto"],"|",*[s.text for s in m.transcribe(x,language={"uk":"en","jp":"ja",None:"pt"}.get(est,est))[0]])
P
