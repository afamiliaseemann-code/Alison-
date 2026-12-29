"""Quando a voz do Alisson falha: quem apresenta e o primo do Lingo, de Portugal, com uma desculpa engracada (voz propria com pronuncia de Portugal, sem creditos).
python3 substituto.py NN NN   roda voz.py sozinho; depois ./video.sh NN 3. Os audios ficam em vo_pt/. A desculpa gira pelo numero do video."""
import json,os,shutil,subprocess,sys
import voz,dia
voz.DIR="vo_pt";voz.V["pt"]=("pm_alex","pt",.92,1.06)
D=[("O Lingo ficou rouco!","Ora viva! O Lingo ficou rouco de tanto falar! Eu sou o primo dele, de Portugal, e vim para não ficares sem vídeo!"),
("O Lingo perdeu a voz!","Ora viva! O Lingo perdeu a voz a cantar no chuveiro! Eu sou o primo dele, de Portugal, e hoje a aula é comigo!"),
("O Lingo comeu pimenta!","Ora viva! O Lingo comeu pimenta a mais! Eu sou o primo dele, de Portugal, e vim salvar o vídeo!"),
("O Lingo dormiu demais!","Ora viva! O Lingo adormeceu e perdeu a hora! Eu sou o primo dele, de Portugal, e vim no lugar dele!"),
("O Lingo tá doente!","Ora viva! O Lingo está doente, coitado! Eu sou o primo dele, de Portugal, e vim para não faltar o vídeo!")]
if __name__=="__main__":
    ns=sys.argv[1:];os.makedirs("vo_pt",exist_ok=True)
    subprocess.run([sys.executable,"voz.py",*ns],check=True,stdout=subprocess.DEVNULL)
    for n in ns:
        q=f"roteiros/{n}.json";p=next(p for p in dia.pl if p["n"]==n);i=int(n)%len(D);tit,fala=D[i];a=f"primo_{i}"
        L=dia.todas(p)+[dict(arq=k,prompt=t,lang="pt") for k,t in voz.FIM]+[dict(arq=a,prompt=fala,lang="pt")]
        for f in L:
            k=f["arq"]
            if f["lang"]!="pt":
                for e in("mp3","json"):shutil.copy(f"vo_p/{k}.{e}",f"vo_pt/{k}.{e}")
            elif not os.path.exists(f"vo_pt/{k}.mp3"):voz.grava(k,f["prompt"],"pt")
        r=json.load(open(q));c=r["cenas"];c[0].pop("nome",None);bg="amarelo" if c[0]["bg"]!="amarelo" else "roxo"
        c.insert(0,dict(bg=bg,pose="susto",titulo=dia.br(tit),selo="Veio o primo!",nome="Primo de Portugal",falas=[dict(arq=a,texto=fala)],fim=.3))
        r["voz"]="primo";json.dump(r,open(q,"w"),ensure_ascii=False,indent=1);print(n,tit)
