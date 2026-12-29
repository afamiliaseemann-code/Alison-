"""Prepara o kit do Loro para a "prima do Loro" (voz propria pf_dora, sem creditos), que entra no revezamento (ritmo.py) ou quando a voz do Alisson falha. Uso: python3 prima.py PASTA_DO_KIT  (pode rodar de novo)
No ep/EPnn.json: "nomep" muda a placa de apresentacao. Modelo: EP122-prima.json. Depois: loro.py faz NN, sem mp3."""
import os,sys
p=os.path.join(sys.argv[1],"eng.py");s=open(p).read();a="pill('EU SOU O LORO CURIOSO!',";b="pill(C.get('nomep','EU SOU O LORO CURIOSO!'),"
if b not in s:
    assert s.count(a)==1;open(p,"w").write(s.replace(a,b))
print("prima do Loro pronta")
