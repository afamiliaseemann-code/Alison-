"""python3 baixa.py status.json "trecho do texto=07_a" ...  -> vo/07_a.mp3 e .json (tempos das palavras)"""
import json,subprocess,sys
d=json.load(open(sys.argv[1]));nm=dict(a.rsplit("=",1) for a in sys.argv[2:]);P={}
for m in d["media"]:
    k=[v for a,v in nm.items() if a in m["prompt"]]
    if len(k)!=1:sys.exit(f"sem par unico: {m['prompt']} {k}")
    k=k[0];P[k]=subprocess.Popen(["curl","-sf","-m","40","-o",f"vo/{k}.mp3",m["url"]]);out=[];tag=False
    for x in m["words"]:
        t=x["text"]
        if t.startswith("["):tag=True
        if not tag:
            if t in"!?:;" and out:out[-1][0]+=" "+t
            else:out.append([t,x["start"]])
        if t.endswith("]"):tag=False
    json.dump(out,open(f"vo/{k}.json","w"),ensure_ascii=False)
print({k:p.wait() for k,p in P.items()},"faltou:",set(nm.values())-set(P))
