"""Reveza a voz do Alisson com o primo do Lingo / a prima do Loro, para os creditos do ElevenLabs durarem ate a renovacao (para em 75%).
python3 ritmo.py USADO LIMITE RENOVA_UNIX F29:52 F30:60 F31:55 L32:800 L33:750
   F = Fluentinho, L = Loro, depois dos dois pontos os creditos estimados do video com a voz do Alisson (caracteres/2). Diz a voz de cada um.
python3 ritmo.py feito F29=alisson L32=reserva   registra a voz que saiu de verdade (ritmo.json)
Regra: no maximo 4 de cada 5 com a voz do Alisson; se o saldo por dia nao der, a reserva entra mais vezes, sempre intercalada."""
import json,os,sys,time
H=os.path.join(os.path.dirname(os.path.abspath(__file__)),"ritmo.json");MED=dict(F=(3,55),L=(2,560))  # videos por dia, media de creditos
def decide(h,usado,limite,dias,vs):
    teto=limite*.75;b=max(0,teto-usado)/max(1,dias);nF=MED["F"][0]*MED["F"][1]
    r=dict(F=min(.8,b/nF));r["L"]=max(0,min(.8,(b-r["F"]*nF)/(MED["L"][0]*MED["L"][1])));out=[]
    for v,c in vs:
        k=v[0];u=[x[1] for x in h if x[0][0]==k][-4 if r[k]>=.8 else -9:];a=u.count("alisson")
        ok=a+1<=r[k]*(len(u)+1)+.5 or (len(u)>1 and u[-2:]==["reserva"]*2)
        voz="alisson" if ok and usado+c<teto else "reserva"
        if voz=="alisson":usado+=c
        h=h+[[v,voz]];out.append((v,voz,c))
    return out,r,b,usado
if __name__=="__main__":
    h=json.load(open(H)) if os.path.exists(H) else []
    if sys.argv[1]=="feito":
        for x in sys.argv[2:]:
            v,z=x.split("=");assert z in("alisson","reserva");h=[y for y in h if y[0]!=v]+[[v,z]]
        json.dump(h,open(H,"w"));print("registrado")
    else:
        u,l,t=map(int,sys.argv[1:4]);d=(t-time.time())/86400
        o,r,b,_=decide(h,u,l,d,[(x.split(":")[0],int(x.split(":")[1])) for x in sys.argv[4:]])
        for v,z,c in o:print(v,z,f"~{c if z=='alisson' else 0} creditos")
        print(f"saldo ate 75%: {int(l*.75)-u} | {b:.0f} por dia, {d:.0f} dias ate renovar | meta com a voz do Alisson: Fluentinho {r['F']:.0%}, Loro {r['L']:.0%}")
