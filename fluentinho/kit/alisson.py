"""Voz do Alisson (clone no ElevenLabs) nas falas em portugues; as outras pessoas usam a voz propria (voz.py), sem creditos.
python3 alisson.py falas NN NN   mostra so o que falta gravar com o clone
python3 alisson.py baixa NN NN   pega as falas prontas (resultado do creative_get_flow_run_status nesta conversa), iguala o volume e prepara vo_a/
As gravacoes ficam em vo_a/, fora do repositorio publico."""
import sys,os,re,json,glob,shutil,subprocess,numpy as np
import dia
FIM=[dict(arq="6",lang="pt",prompt="[excited] Mais um neurônio desbloqueado!"),dict(arq="lojas",lang="pt",prompt="[cheerful] Conheça nossas lojas: link na bio!"),dict(arq="cta",lang="pt",prompt="[cheerful] Segue a gente e comenta: o que você quer no próximo?")]
cmd,ns=sys.argv[1],sys.argv[2:];os.makedirs("vo_a",exist_ok=True)
L={}
for n in ns:
    for f in dia.todas(next(p for p in dia.pl if p["n"]==n))+FIM:L[f["arq"]]=f
pt=[f for f in L.values() if f["lang"]=="pt" and not os.path.exists(f"vo_a/{f['arq']}.mp3")]
def rd(f):return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","44100","-f","f32le","-"],capture_output=True).stdout,np.float32)
if cmd=="falas":
    for f in pt:print(f["arq"],f["prompt"],sep=" | ")
    print("creditos (aprox.):",round(sum(len(f["prompt"]) for f in pt)/2));sys.exit()
M={}
def acha(o):
    if isinstance(o,str) and '"media":[' in o:
        try:o=json.loads(o)
        except ValueError:return
        for m in o.get("media",[]):
            if "ALISON" in m.get("voice",{}).get("name","").upper():M[m["prompt"]]=m
    elif isinstance(o,dict):[acha(v) for v in o.values()]
    elif isinstance(o,list):[acha(v) for v in o]
for j in glob.glob(os.path.expanduser("~/.claude/projects/*/*.jsonl")):
    for l in open(j):
        if "generation_links" in l:acha(json.loads(l))
falta=[f["arq"] for f in pt if f["prompt"] not in M]
if falta:sys.exit(f"ainda sem gravacao: {falta}")
for f in pt:
    m=M[f["prompt"]];a=f["arq"];t=f"/tmp/_{a}.mp3";subprocess.run(["curl","-sf","-m","40","-o",t,m["url"]],check=True)
    x=rd(t);g=.11/np.sqrt((x[abs(x)>.02]**2).mean());subprocess.run(["ffmpeg","-v","error","-y","-i",t,"-af",f"volume={g},alimiter=limit=0.95:level=0","-ar","44100","-b:a","160k",f"vo_a/{a}.mp3"],check=True);os.remove(t)
    out=[];tag=False
    for w in m["words"]:
        s=w["text"]
        if s.startswith("["):tag=True
        if not tag:
            if s in"!?:;" and out:out[-1][0]+=" "+s
            else:out.append([s,w["start"]])
        if s.endswith("]"):tag=False
    json.dump(out,open(f"vo_a/{a}.json","w"),ensure_ascii=False)
subprocess.run([sys.executable,"voz.py",*ns],check=True,stdout=subprocess.DEVNULL)
for f in L.values():
    if f["lang"]!="pt":
        for e in("mp3","json"):shutil.copy(f"vo_p/{f['arq']}.{e}",f"vo_a/{f['arq']}.{e}")
for n in ns:
    r=json.load(open(f"roteiros/{n}.json"));r["voz"]="alisson";json.dump(r,open(f"roteiros/{n}.json","w"),ensure_ascii=False,indent=1)
print("prontos:",ns)
