#!/bin/bash
# ./entrega.sh NN: versao leve + zip dos audios; imprime as referencias para o envio ao Drive
set -e; cd "$(dirname "$0")"; N=$(python3 -c "import json;print(json.load(open('roteiros/$1.json'))['nome'])"); B=${N%_v*}
./leve.sh $N >/dev/null
python3 - $1 $B <<'P'
import json,sys,zipfile
k,b=sys.argv[1:];r=json.load(open(f"roteiros/{k}.json"));V={'propria':'vo_p/','alisson':'vo_a/','alisson_tom':'vo_t/'}.get(r.get('voz'),'vo/');z=zipfile.ZipFile(f"out/{b}_audios.zip","w")
for a in dict.fromkeys(f["arq"] for c in r["cenas"] for f in c["falas"]+c.get("depois",[])):z.write(V+a+'.mp3',a+".mp3")
P
for f in out/leve/$N.mp4 out/${B}_capa.jpg out/${B}_audios.zip; do echo "sha256:$(sha256sum $f|cut -c1-64):$PWD/$f"; done
P=roteiros/$1_legenda.txt; if [ -f $P ]; then echo "--- legenda"; cat $P; fi
