"""Prepara o kit do Loro com as novidades (pode rodar de novo). Uso: python3 prepara.py PASTA_DO_KIT
- "nomep": placa da prima do Loro (modelo EP122-prima.json)
- "niveis":1 (formato A): etiqueta FACIL, MEDIO, DIFICIL, IMPOSSIVEL em cada pergunta, conforme a posicao
- icone "emo:fish+ox": pista de emojis (2 ou 3 icones) no cartao; "ic2" e o icone da resposta (modelo EP33-emojis.json)"""
import os,sys
D=sys.argv[1]
def troca(arq,pares):
    p=os.path.join(D,arq);s=open(p).read()
    for a,b in pares:
        if b in s:continue
        assert s.count(a)==1,(arq,a[:60],s.count(a));s=s.replace(a,b)
    open(p,"w").write(s)
troca("eng.py",[
("pill('EU SOU O LORO CURIOSO!',","pill(C.get('nomep','EU SOU O LORO CURIOSO!'),"),
("def em(n,w):\n","""def em(n,w):
    if n.startswith('emo:'):
        P=n[4:].split('+');k=len(P);w0=w;w=int(w*1.24);z=int(w*(.45 if k==2 else .31));im=Image.new('RGBA',(w,w0));y=(w0-z)//2;g=(w-k*z)//(k-1)
        for j,p in enumerate(P):im.alpha_composite(em(p,z),(j*(z+g),y))
        d=ImageDraw.Draw(im)
        for j in range(1,k):d.text((j*z+(j-1)*g+g//2,w0//2),'+',font=LF(int(w*.17)),fill=OR,anchor='mm',stroke_width=max(1,w//50),stroke_fill=WHT)
        return im
"""),
("fw='flag' in r['ic']\n    tw=430 if fw else 300\n","fw='flag' in r['ic'] or r['ic'].startswith('emo:')\n    tw=(510 if 'emo:' in r['ic'] else 430) if fw else 300\n"),
("TIB.append(pm(shad(em(r['ic2'],400 if fw else 250))))","TIB.append(pm(shad(em(r['ic2'],400 if fw and ('flag' in r['ic2'] or 'emo:' in r['ic2']) else 270 if fw else 250))))"),
("a1,a2,a3=(1.6,2.7,3.6) if A","a1,a2,a3=((1.6,2.7,3.6) if N>7 else (1.,1.7,2.4)) if A"),
("CARD=[];TIA=[]","""NIV=[('FÁCIL',(24,160,72)),('MÉDIO',(236,120,0)),('DIFÍCIL',(214,34,50)),('IMPOSSÍVEL',(116,42,186))]
def nivel(i):return 3 if i==N-1 else min(2,i*3//(N-1))
LVL=[pm(pill(NIV[nivel(i)][0],LF(46),WHT,NIV[nivel(i)][1],26,72,WHT,5)) for i in range(N)] if C.get('niveis') else None
CARD=[];TIA=[]"""),
("                put(f,BDG[i],540-450*cs,532-144*cs,cs)\n","                put(f,BDG[i],540-450*cs,532-144*cs,cs)\n                if LVL:put(f,LVL[i],990-LVL[i].shape[1]/2,372,pop(u-.3,.3)*(1+.04*math.sin(t*6)),3)\n"),
])
troca("eng.py",[("pill('SEGUE O LORO!',LF(54)","pill('SEGUE E PEDE O PRÓXIMO TEMA!',LF(54)")])
troca("loro.py",[("if er:raise","if 'próximo' not in D['fim'].lower() or 'segue' not in D['fim'].lower():er.append('fim: pedir para seguir e comentar o tema do proximo')\nif er:raise")])
troca("icones.py",[("def garante(n):\n","def garante(n):\n    if n.startswith('emo:'):\n        for p in n[4:].split('+'):garante(p)\n        return\n")])
print("kit pronto: prima, niveis e emojis")
