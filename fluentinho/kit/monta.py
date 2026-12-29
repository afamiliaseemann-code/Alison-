"""python3 monta.py 04  -> out/04.json (tempos) e out/04.wav (som)"""
import sys,json,os,subprocess,wave,numpy as np
import sons as Z
from sons import S,add,pluck,mid,kick,snap,hat,whoosh,pop,bell,tt,CH
K=sys.argv[1];R=json.load(open(f"roteiros/{K}.json"));os.makedirs("out",exist_ok=True);VO={"propria":"vo_p","alisson":"vo_a"}.get(R.get("voz"),"vo")
def audio(a,vel=1):
    f=f"{VO}/{a}.mp3"
    if not os.path.exists(f):return None
    x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-af",f"atempo={vel}","-ac","1","-ar",str(S),"-f","f32le","-"],capture_output=True).stdout,np.float32)
    k=np.where(abs(x)>.012)[0];return x[:min(len(x),k[-1]+int(.12*S))]  # tira o silencio do fim
F=[];falta=[];t=0;C=R["cenas"]+[dict(bg="menta" if R["cenas"][-1]["bg"]!="menta" else "amarelo",pose="wave",titulo="O que você quer<br>no próximo?",selo="Segue e comenta!",falas=[dict(arq="cta",texto="Segue a gente e comenta: o que você quer no próximo?")],fim=.35),dict(tipo="logo",bg="roxo",falas=[dict(arq="6",texto="")],atraso=.15,dur=3.0),dict(tipo="bio",bg="amarelo",falas=[dict(arq="lojas",texto="",mudo_legenda=1)],atraso=.15,dur=3.2)]
for i,c in enumerate(C):
    c["ini"]=t;q=t+c.get("atraso",.35)
    for f in c["falas"]+["conta"]*("conta" in c)+c.get("depois",[]):
        if f=="conta":c["containi"]=q+.1;q+=.25+c["conta"];continue
        q+=f.get("gap",0);v=f.get("vel",1);x=audio(f["arq"],v)
        if x is None:falta.append(f["arq"]);n=.5+len(f["texto"])*.062;ws=f["texto"].split();W=[[w,n*j/len(ws)] for j,w in enumerate(ws)]
        else:n=len(x)/S;p=f"{VO}/{f['arq']}.json";W=[[w,s/v] for w,s in json.load(open(p))] if os.path.exists(p) else []
        if f.get("card"):c["card"]=q
        if f.get("trad"):c["tradt"]=q+(W[f["trad_em"]][1] if "trad_em" in f else 0)
        if "chat" in f:c.setdefault("chatT",[]).append(q)
        if f.get("revela"):c["revela"]=q
        if f.get("opcoes"):c["opt"]=[q+next(s for w,s in W if w.strip(".,:?!")==L) for L in "ABC"]
        # legenda so nas falas em portugues; a frase estrangeira ja esta no cartao
        lg=bool(f.get("legenda")) or not(f.get("card") or f.get("mudo_legenda"))
        k=len(W)
        if lg and sum(len(w)+1 for w,_ in W)>50:  # fala longa: legenda em duas partes, cortando na pontuacao mais central
            tot=sum(len(w)+1 for w,_ in W);ac=np.cumsum([len(w)+1 for w,_ in W]);k=1+min(range(len(W)-1),key=lambda i:abs(ac[i]-tot/2)-(9 if W[i][0][-1] in ",.!?:" else 0))
        F.append(dict(t=q,dur=n,x=x,palavras=W[:k],legenda=lg))
        if k<len(W):o=W[k][1];F.append(dict(t=q+o,dur=n-o,x=None,palavras=[[w,s-o] for w,s in W[k:]],legenda=lg))
        q+=n
    t=c["ini"]+c["dur"] if "dur" in c else q+c.get("fim",.1)
    c["fimabs"]=t
for a,b in zip(F,F[1:]+[None]):
    cena=next(c for c in C if c["ini"]<=a["t"]<c["fimabs"]);a["ate"]=min(cena["fimabs"],b["t"] if b else 1e9)
D=round(t*30)/30;N=int(D*S);mus,fx,vo=(np.zeros(N) for _ in range(3))
tr={"04":-2,"05":-5,"06":3,"07":-3}.get(K,[-2,3,-5,0,2,-4][int(K)%6]);B=.45;n=0;m=0
while m<D-.75:
    ch=CH[(n//8)%4];s=n%8
    if s in(0,3,6):add(mus,m,pluck(mid(ch[0]-12+tr),.5),.5)
    for j in([0,1,2],[3],[1,2],[2,3],[0,1,3],[2],[1,2,3],[3])[s]:add(mus,m+j*.008,pluck(mid(ch[j]+12+tr)),.17)
    if s%4==0:add(mus,m,kick(),.55)
    if s%4==2:add(mus,m,snap(),.22)
    add(mus,m,hat(),.09 if s%2 else .05);n+=1;m=n*B/2
for i,k in enumerate([72,76,79,84]):add(mus,D-.7+i*.05,pluck(mid(k+tr),.9),.25)
for c in C:
    if c["ini"]:add(fx,c["ini"]-.2,whoosh(),.5)
    if "card" in c:add(fx,c["card"]-.05,pop(),.35)
    if "tradt" in c:add(fx,c["tradt"],pop(),.3)
    for o in c.get("opt",[])+c.get("chatT",[]):add(fx,o-.05,pop(),.3)
    if "revela" in c:add(fx,c["revela"],bell(88,1.2),.16);add(fx,c["revela"]+.09,bell(93,1.2),.14)
    if "containi" in c:
        for j in range(3):add(fx,c["containi"]+j*c["conta"]/3,bell(84,.25),.16)
        add(fx,c["containi"]+c["conta"]-.05,bell(91,.8),.16)
        i0,i1=int(c["containi"]*S),int((c["containi"]+c["conta"])*S);mus[i0:i1]*=.45
    if c.get("tipo")=="logo":
        add(fx,c["ini"]+.75,bell(91,1.6),.16);add(fx,c["ini"]+.85,bell(96,1.6),.12);add(fx,c["ini"]+1.5,pop(),.3)
    if c.get("tipo")=="bio":add(fx,c["ini"]+.45,pop(),.4);add(fx,c["ini"]+1.8,bell(88,1.2),.12)
for f in F:
    x=f.pop("x")
    if x is not None:add(vo,f["t"],x*.16/np.sqrt((x[abs(x)>.02]**2).mean()))
e=np.convolve(abs(vo),np.ones(9600)/9600,"same");dk=np.clip(e/.04,0,1)
y=np.tanh((vo+mus*.32*(1-.55*dk)+fx*.4*(1-.3*dk))*1.2);y[-int(.25*S):]*=np.linspace(1,0,int(.25*S))
w=wave.open(f"out/{K}.wav","wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes((y/abs(y).max()*.95*32767).astype("<i2").tobytes())
json.dump(dict(nome=R["nome"],coracoes=R.get("coracoes"),D=D,cenas=C,falas=F),open(f"out/{K}.json","w"),ensure_ascii=False)
print(K,R["nome"],f"{D:.1f}s","FALTAM FALAS:" if falta else "ok",*sorted(set(falta)))
