"""Na vez da reserva (ritmo.py) ou quando a voz do Alisson falha: quem apresenta e o primo do Lingo, com uma desculpa engracada (voz propria de sempre, sem creditos).
python3 substituto.py NN NN   roda voz.py sozinho; depois ./video.sh NN 3. A desculpa gira pelo numero do video."""
import json,os,subprocess,sys
import voz,dia
D=[("O Lingo ficou rouco!","O Lingo ficou rouco de tanto falar! Eu sou o primo dele, e vim pra você não ficar sem vídeo!"),
("O Lingo perdeu a voz!","O Lingo perdeu a voz cantando no chuveiro! Eu sou o primo dele, e hoje a aula é comigo!"),
("O Lingo comeu pimenta!","O Lingo comeu pimenta demais! Eu sou o primo dele, e vim salvar o vídeo de hoje!"),
("O Lingo dormiu demais!","O Lingo dormiu e perdeu a hora! Eu sou o primo dele, e vim no lugar!"),
("O Lingo tá doente!","O Lingo tá doente hoje, coitado! Eu sou o primo dele, e vim pra não faltar vídeo!")]
if __name__=="__main__":
    ns=sys.argv[1:]
    for n in ns:dia.monta(next(p for p in dia.pl if p["n"]==n))
    subprocess.run([sys.executable,"voz.py",*ns],check=True,stdout=subprocess.DEVNULL)
    for n in ns:
        q=f"roteiros/{n}.json";i=int(n)%len(D);tit,fala=D[i];a=f"primo_{i}"
        if not os.path.exists(f"vo_p/{a}.mp3"):voz.grava(a,fala,"pt")
        r=json.load(open(q));c=r["cenas"];c[0].pop("nome",None);bg="amarelo" if c[0]["bg"]!="amarelo" else "roxo"
        c.insert(0,dict(bg=bg,pose="susto",titulo=dia.br(tit),selo="Veio o primo!",nome="Primo do Lingo",falas=[dict(arq=a,texto=fala)],fim=.3))
        json.dump(r,open(q,"w"),ensure_ascii=False,indent=1);print(n,tit)
