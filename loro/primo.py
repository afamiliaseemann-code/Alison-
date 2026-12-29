"""Ensina ao kit do Loro o "primo de Portugal": voz propria (Kokoro) com pronuncia de Portugal, sem creditos. Uso: python3 primo.py PASTA_DO_KIT  (pode rodar de novo)
No ep/EPnn.json: "voz":"primo", "nomep" (placa de apresentacao), "seg" e "loj" (falas fixas adaptadas). Modelo: EP122-primo.json.
A voz Piper pt_PT-tugao foi testada e reprovada (dificil de entender)."""
import os,sys
K=sys.argv[1]
def troca(f,*ps):
    p=os.path.join(K,f);s=open(p).read()
    for a,b in ps:
        if b in s:continue
        assert s.count(a)==1,(f,a);s=s.replace(a,b)
    open(p,"w").write(s)
troca("cfg.py",("EP={N:D}\n","EP={N:D}\nSEG=D.get('seg',SEG);LOJ=D.get('loj',LOJ)\n"))
troca("eng.py",("pill('EU SOU O LORO CURIOSO!',","pill(C.get('nomep','EU SOU O LORO CURIOSO!'),"))
troca("voz.py",("k.create(l,voice='pf_dora',speed=1.02,lang='pt-br')","k.create(l,**(dict(voice='pm_santa',speed=.95,lang='pt') if D.get('voz')=='primo' else dict(voice='pf_dora',speed=1.02,lang='pt-br')))"))
print("primo de Portugal pronto")
