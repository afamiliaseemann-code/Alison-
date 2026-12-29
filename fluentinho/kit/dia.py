"""Rotina diaria do Fluentinho.
 python3 dia.py proximos [3]   escreve os roteiros dos proximos videos nao feitos e lista as falas a gravar (JSON em out/falas.json)
 python3 dia.py checar USADO LIMITE   diz se pode gravar (para em 75%)
 python3 dia.py feito NN       marca como feito"""
import json,sys,os,datetime,re
VOZ=dict(en2="bIHbv24MWmeRgasZH58o",es2="tomkxGQGz4b1kE0EM722",fr2="5Qfm4RqcAer0xoyWtoHC",it2="MTgv1KRJpUnc34UMGTHK",de2="zKHQdbB8oaQ7roNTiDTK",ja2="j210dv0vWm7fCknyQpbA",pt="o1OFbwdvCgUIEgO4HfqF",en="hpp4J3VqNfWAUOO0d1Us",es="yCLssSosdMTxyB24Ts1n",fr="CaxQ8vNEQtKr78mnCEH6",it="7itfebRFmfmZSBSR31JR",de="rIJLAEbZtTuf9dMdQv5G",ja="RF4oMoZmVy1Skhsh3ueo")
NO=dict(en="em inglês",es="em espanhol",fr="em francês",it="em italiano",de="em alemão",ja="em japonês")
FL=dict(en="uk",ja="jp");T=str.split
pl=json.load(open("plano.json"))
def br(s):  # quebra o titulo em duas linhas equilibradas
    if len(s)<13:return s
    c=[i for i,x in enumerate(s) if x==" "]
    if not c:return s
    i=min(c,key=lambda i:abs(i-len(s)/2));return s[:i]+"<br>"+s[i+1:]
ap=lambda s:s.replace("'","’")
def monta(p):
    n=p["n"];x=p["dados"];t=x[0];falas=[];BG=[["amarelo","menta","roxo","amarelo"],["roxo","amarelo","menta","amarelo"],["menta","roxo","amarelo","roxo"]][int(n)%3]
    def f(k,lang,texto,tom="",**o):
        a=k if k.startswith(("resp_","ab_","05_","07_","nivel_")) else f"{n}_{k}"
        vis,_,dito=texto.partition("~");falas.append(dict(arq=a,voz=VOZ[lang],lang=lang,prompt=(f"[{tom}] " if tom else "")+(dito or vis)));return dict(arq=a,texto=vis,**o)
    if t=="F":
        _,l,pose,ab,f1,t1,q2,f2,t2=x;g=FL.get(l,l);v1,v2=[ap(s.split("~")[0]) for s in(f1,f2)]
        c=[dict(bg=BG[0],pose=pose,titulo=br(ab),nome=1,falas=[f("a","pt",ab,"curious")],fim=.4),
           dict(bg=BG[1],pose="wave" if pose!="wave" else "avatar_",flag=g,idioma=NO[l],frase=v1,trad=t1,falas=[f("f1",l,f1,card=1),f("t1","pt",re.sub(r"\(.*?\)","",t1).strip(),trad=1,gap=.35)],fim=.4),
           dict(bg=BG[2],pose="fones" if pose!="fones" else "wave",repita=v1,flag=g,falas=[f("f1",l,f1,mudo_legenda=1)],conta=2.6),
           dict(bg=BG[3],pose=pose,flag=g,idioma=NO[l],frase=v2,trad=t2,pergunta=br(q2),falas=[f("q2","pt",q2,"curious"),f("f2",l,f2,card=1,gap=.6)],fim=1.4)]
        if c[1]["pose"]=="avatar_":c[1]["pose"]="pizza" if "comer" in ab else "coracao"
        leg=f"{ab} {{}}\n“{v1}” = {t1}\nSalva pra treinar depois!"
    elif t=="Q":
        _,l,pose,tipo,fr,tr,A,B,C,ok=x;g=FL.get(l,l);v=ap(fr.split("~")[0]);per="Que língua é essa?" if tipo=="L" else "O que isso quer dizer?";i="ABC".index(ok)
        ab=f("07_a" if tipo=="L" else "ab_significa","pt",per,"curious")
        c=[dict(bg=BG[0],pose=pose,pergunta=br(per),idioma="Escuta só..." if tipo=="L" else NO[l],frase=v,nome=1,falas=[ab,f("f1",l,fr,card=1,gap=.3)],fim=.5,**({} if tipo=="L" else dict(flag=g))),
           dict(bg=BG[1],pose="pensa",titulo=per if tipo=="L" else "O que quer dizer?",opcoes=[A,B,C],resposta=i,flag=g if tipo=="L" else None,falas=[f("op","pt",f"Letra A: {A.rstrip('!?')}. Letra B: {B.rstrip('!?')}. Ou letra C: {C.rstrip('!?')}?","playful",opcoes=1,mudo_legenda=1)],conta=3,depois=[f("resp_"+ok,"pt",f"A resposta é a letra {ok}!","excited",revela=1)],fim=.5),
           dict(bg=BG[2],pose="wave",flag=g,idioma=NO[l],frase=v,trad=tr,falas=[f("f1",l,fr,card=1),f("t1","pt",re.sub(r"\(.*?\)","",tr).strip(),"cheerful",trad=1,gap=.35)],fim=.9)]
        if tipo=="L" and BG[1]=="amarelo":c[1]["bg"]="roxo"
        leg=f"{per} {{}} A, B ou C?\nResponde antes de ver o final!\nMarca quem jura que sabe tudo de idiomas."
    elif t=="C":
        _,l,_s,pose,tit,ab,*fs=x;g=FL.get(l,l);A,B=(l+"2",l) if l=="de" else (l,l+"2");P=[z.split("=") for z in fs];vs=[ap(a.split("~")[0]) for a,_ in P]
        bal=[dict(lado=i%2,texto=vs[i],trad=P[i][1]) for i in range(4)];fa=lambda i,**o:f(f"c{i+1}",(A,B)[i%2],P[i][0],mudo_legenda=1,**o)
        c=[dict(bg=BG[0],pose=pose,titulo=br(ab.rstrip("!")),nome=1,falas=[f("a","pt",ab,"cheerful")],fim=.35),
           dict(bg=BG[1],pose=pose if pose!="menu" else "wave",chat=bal,falas=[fa(i,chat=i,gap=.3 if i else .1) for i in range(4)],fim=1.3),
           dict(bg=BG[2],pose="fones",titulo="Agora é você!",flag=g,chat=[bal[0],bal[1]],falas=[fa(0,chat=0)],conta=2.6,depois=[fa(1,chat=1)],fim=1.0)]
        leg=f"{tit}, {NO[l]} {{}}\nTreina essa conversa: “{vs[0]}” “{vs[1]}”\nChama um amigo pra treinar com você!"
    elif t=="K":
        _,l,pose,ga,w,tr,f1,t2,f2=x;g=FL.get(l,l);v=ap(w.split("~")[0])
        c=[dict(bg=BG[0],pose=pose,titulo=br(ga),nome=1,falas=[f("a","pt",ga,"curious")],fim=.4),
           dict(bg=BG[1],pose="wave" if pose!="wave" else "coracao",flag=g,idioma=NO[l],frase=f"*{v}*",trad=tr,**({"grande":1} if len(v)<24 else {}),falas=[f("f1",l,w,card=1),f("k1","pt",f1,"excited",trad=1,gap=.4)],fim=.6),
           dict(bg=BG[2],pose=pose,titulo=br(t2),selo="Você sabia?",falas=[f("k2","pt",f2,"cheerful")],fim=1.0)]
        leg=f"{ga} {{}}\n{f1} {f2}\nVocê sabia? Conta aqui!"
    elif t=="V":
        _,l,w,par,sig,cer=x;g=FL.get(l,l);nm=NO[l]
        c=[dict(bg=BG[0],pose="pensa",pergunta=br(f"Parece “{par}”, mas não é!"),flag=g,idioma=nm,frase=w,grande=1,nome=1,falas=[f("a","pt",f"Parece {par}, mas não é!","playful"),f("f1",l,w,card=1,gap=.2)],fim=.4),
           dict(bg=BG[1],pose="susto",flag=g,idioma=nm,frase=f"*{w}*",grande=1,trad=sig,falas=[f("s","pt",f"{nm.capitalize()}, isso significa: {sig}!","laughs",card=1,legenda=1,trad=1,trad_em=4)],fim=.9),
           dict(bg=BG[2],pose="wave",pergunta=br(f"E como se diz “{par}”?"),flag=g,idioma=nm,frase=f"*{cer}*",grande=1,trad=par,falas=[f("q2","pt",f"E como se diz {par}?","curious"),f("f2",l,cer,card=1,gap=.4)],fim=1.1),
           dict(bg=BG[3],pose="fones",repita=cer,flag=g,falas=[f("f2",l,cer,mudo_legenda=1)],conta=2.4)]
        leg=f"Cuidado com esse falso amigo {{}}\n{nm.capitalize()}, “{w}” é {sig}. Pra dizer {par}, use “{cer}”.\nJá caiu nessa? Conta aqui!"
    elif t=="P":  # piada que ensina: mal-entendido em baloes, revelacao e a frase de novo com a traducao
        _,l,pose,tela,gan,chat,w,sig,exp,per,cer,tcer=x;g=FL.get(l,l);nm=NO[l];z=chat[0]
        bal=[dict(lado=int(q=="L"),texto=ap(a),trad="Lingo" if q=="L" else "???") for q,a,*_ in chat]
        c=[dict(bg=BG[0],pose=pose,titulo=br(tela),nome=1,falas=[f("a","pt",gan,"laughs")],fim=.25),
           dict(bg=BG[1],pose="susto",chat=bal,falas=[f(f"c{i+1}","pt" if q=="L" else l,a,"shocked" if q=="L" else "",mudo_legenda=1,chat=i,gap=.2) for i,(q,a,*_) in enumerate(chat)],fim=.7),
           dict(bg=BG[2],pose="susto",flag=g,idioma=nm,frase=f"*{w}*",grande=1,trad=sig,falas=[f("s","pt",exp,"laughs",card=1,legenda=1,trad=1)],fim=.4),
           dict(bg=BG[0],pose="wave",flag=g,idioma="O que foi dito",frase=ap(z[1]),trad=z[2],falas=[f("c1",l,z[1],card=1,trad=1)],fim=1.3),
           dict(bg=BG[1],pose="wave",pergunta=br(per),flag=g,idioma=nm,frase=f"*{cer}*",grande=1,trad=tcer,falas=[f("q2","pt",per,"curious"),f("f2",l,cer,card=1,gap=.3)],fim=1.2)]
        leg=f"{tela} {{}}\n{nm.capitalize()}, “{w}” é {sig}! E {tcer} é “{cer}”.\nManda pra quem ia passar essa vergonha com você!"
    elif t=="X":  # na escola x na vida real
        _,l,pose,tela,gan,*ps=x;g=FL.get(l,l);nm=NO[l];c=[dict(bg=BG[0],pose=pose,titulo=br(tela),nome=1,falas=[f("a","pt",gan,"playful")],fim=.3)]
        for i,(e,r,tr) in enumerate(ps):
            c+=[dict(bg=BG[1+i],pose=["pensa","coracao"][i],titulo=f"“{tr}”",flag=g,chat=[dict(lado=0,texto=ap(e),trad="Na escola"),dict(lado=1,texto=ap(r),trad="Na vida real")],falas=[f(f"p{i+1}","pt",tr,"cheerful",mudo_legenda=1),f(f"e{i+1}",l,e,mudo_legenda=1,chat=0,gap=.25),f(f"r{i+1}",l+"2" if l!="de" else l,r,mudo_legenda=1,chat=1,gap=.45)],fim=1.1)]
        c+=[dict(bg=BG[3],pose="fones",repita=ap(ps[0][1]),flag=g,falas=[f("r1",l+"2" if l!="de" else l,ps[0][1],mudo_legenda=1)],conta=2.4)]
        leg=f"{tela} {{}}\n“{ps[0][2]}” = “{ap(ps[0][1])}”\n“{ps[1][2]}” = “{ap(ps[1][1])}”\nSalva e manda pra quem fala igual ao livro!"
    elif t=="A":  # cinco idiomas com o alemao no final
        pal,fala,fim=x[1:4];B5=["amarelo","menta","roxo","amarelo","menta"];PS=["wave","coracao","boina","pizza","susto"]
        c=[dict(bg="roxo",pose="pensa",titulo=br(f"“{pal.capitalize()}” em 5 idiomas"),selo="Espera o alemão!",nome=1,falas=[f("a","pt",fala,"playful")],fim=.3)]
        c+=[dict(bg=B5[i],pose=PS[i],flag=FL.get(l,l),idioma=NO[l],frase=ap(w),grande=1,n=i+1,falas=[f(l,l,w,card=1)],fim=.75 if l!="de" else 1.2) for i,(l,w) in enumerate(zip(T("en es fr it de"),x[4:]))]
        c+=[dict(bg="amarelo",pose="coracao",titulo=br(fim),selo="Qual ganhou?",falas=[f("z","pt",fim+" Qual você achou mais bonita?","laughs")],fim=1.0)]
        leg=f"“{pal.capitalize()}” em 5 idiomas. Espera o alemão! {{}}\nQual ganhou? Comenta aqui!\nManda pra quem estuda alemão."
    elif t=="N":  # tres niveis, a ultima palavra engana
        _,l,pose,tela,gan,*ns=x;g=FL.get(l,l);nm=NO[l];c=[dict(bg=BG[0],pose=pose,titulo=br(tela),nome=1,falas=[f("a","pt",gan,"playful")],fim=.25)]
        for i,(w,tr) in enumerate(ns):
            nv=["Nível 1: fácil","Nível 2: médio","Nível 3: engana!"][i]
            c+=[dict(bg=BG[1+i],pose=["wave","pensa","susto"][i],pergunta=br(nv),flag=g,idioma=nv,frase=f"*{ap(w)}*",grande=1,trad=tr.split("~")[0],falas=[f(f"nivel_{i+1}","pt",["Fácil!","Médio!","Essa engana!"][i],"playful",mudo_legenda=1),f(f"w{i+1}",l,w,card=1,gap=.15)],conta=2.4,depois=[f(f"t{i+1}","pt",tr,"cheerful",trad=1)],fim=.7 if i<2 else 1.2)]
        leg=f"{tela} {{}}\nAcertou as três? Comenta 1, 2 ou 3!\nManda pra quem jura que entende tudo {nm}."
    else:
        tm=x[1];B5=["amarelo","menta","roxo","amarelo","menta"];PS=["wave","coracao","boina","pizza","fones"]
        c=[dict(bg="roxo",pose="cafe" if tm in("café","água","bom dia") else "coracao",titulo=br(f"“{tm.capitalize()}” em 5 idiomas"),nome=1,falas=[f("a","pt",f"Como se diz {tm} em cinco idiomas?","curious")],fim=.4)]
        c+=[dict(bg=B5[i],pose=PS[i],flag=FL.get(l,l),idioma=NO[l],frase=ap(w),grande=1,n=i+1,falas=[f(l,l,w,card=1)],fim=1.15) for i,(l,w) in enumerate(zip(T("en es fr it de"),x[2:]))]
        c+=[dict(bg="amarelo",pose="coracao",titulo="Qual você<br>conseguiu repetir?",selo="Comenta aqui!",falas=[f("05_fim","pt","Qual você conseguiu repetir?")],fim=.9)]
        leg=f"“{tm.capitalize()}” em 5 idiomas {{}}\nQual você conseguiu repetir? Comenta aqui!\nMarca quem vai treinar com você."
    nome=f"{n}_{p['tema']}_{p['idioma']}_v01";q=f"roteiros/{n}.json";v=json.load(open(q)).get("voz") if os.path.exists(q) else None
    json.dump(dict(nome=nome,cenas=c,**({"voz":v} if v else {})),open(q,"w"),ensure_ascii=False,indent=1)
    h=dict(EN="#ingles #aprenderingles",ES="#espanhol #aprenderespanhol",FR="#frances #aprenderfrances",IT="#italiano #aprenderitaliano",DE="#alemao #aprenderalemao",JA="#japones #aprenderjapones",MULTI="#poliglota #aprenderidiomas")[p["idioma"]]
    em=dict(EN="🇬🇧",ES="🇪🇸",FR="🇫🇷",IT="🇮🇹",DE="🇩🇪",JA="🇯🇵",MULTI="🌍")[p["idioma"]]
    if t=="Q" and x[3]=="L":em="🎧";h="#quiz #poliglota"  # nao entrega a resposta
    open(f"roteiros/{n}_legenda.txt","w").write(leg.format(em)+f"\nSegue a gente e comenta o que você quer no próximo!\nNossas lojas no link da bio 👇\n#idiomas {h} #fluentinho\n");return falas
ANT={"08":[("08_a","pt","[curious] Você quis dizer que está com vergonha, e falou:"),("08_es1","es","Estoy embarazada."),("08_sig","pt","[laughs] Em espanhol, isso significa: estou grávida!"),("08_use","pt","[curious] Pra dizer que vergonha, fala assim:"),("08_es2","es","¡Qué vergüenza!")],
"09":[("09_a","pt","[curious] Na pizzaria, sua amiga fala:"),("09_en","en","[cheerful] It's on me!"),("09_op","pt","[playful] Quem paga? Letra A, a amiga. Letra B, o Lingo. Ou letra C, cada um paga o seu?"),("09_resp","pt","[excited] Letra A, a amiga!"),("09_pt","pt","[cheerful] É por minha conta!"),("09_fim","pt","[excited] Oba, então eu quero sobremesa!")]}
def todas(p):
    L=monta(p) if "dados" in p else [dict(arq=a,voz=VOZ[l],lang=l,prompt=t) for a,l,t in ANT[p["n"]]]
    return list({x["arq"]:x for x in L}.values())
falas=lambda p:[x for x in todas(p) if not os.path.exists(f"vo/{x['arq']}.mp3")]
if __name__=="__main__":
    c=sys.argv[1]
    if c=="checar":
        u,l=map(int,sys.argv[2:4]);print(f"{u/l:.0%} usado.",f"PODE gravar ate {int(l*.75)-u} creditos" if u<l*.75 else "PARAR: passou de 75%, esperar renovar")
    elif c=="feito":
        next(p for p in pl if p["n"]==sys.argv[2])["feito"]=str(datetime.date.today());json.dump(pl,open("plano.json","w"),ensure_ascii=False,indent=0);print("faltam",sum(not p["feito"] for p in pl))
    elif c=="proximos":
        k=int(sys.argv[2]) if len(sys.argv)>2 else 3;S=[p for p in pl if not p["feito"]][:k];os.makedirs("out",exist_ok=True);tudo=[]
        for p in S:
            L=[x for x in falas(p) if x["arq"] not in{y["arq"] for y in tudo}];tudo+=L;print(f"\n== {p['n']} {p['tema']} ({p['idioma']}): {len(L)} falas, ~{sum(len(x['prompt']) for x in L)} creditos")
            for x in L:print(x["arq"],x["voz"],x["prompt"],sep=" | ")
        json.dump(tudo,open("out/falas.json","w"),ensure_ascii=False,indent=1)
