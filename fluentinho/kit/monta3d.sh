#!/bin/bash
# video final: ./monta3d.sh NN NOME  -> out/NOME.mp4 (capa padrao nos primeiros 0,2 s, som a -14 LUFS) e out/NOME_leve.mp4 (ate ~7 MB)
set -e; cd "$(dirname "$0")"; N=$1; O=out/$2
python3 ${N}_som.py; python3 capa3d.py $N
# volume: mede, ajusta e limita ate chegar em -14 LUFS, com folga no pico
med(){ ffmpeg -hide_banner -i mix_$N.wav -af "$1,ebur128" -f null - 2>&1 | awk '/^ +I:/{v=$2}END{print v}'; }
LIM="alimiter=limit=0.58:level=false:attack=3:release=60"; G=0
for k in 1 2 3 4 5; do I=$(med "volume=${G}dB,$LIM"); G=$(python3 -c "print(round($G-14-($I),2))"); done
AF="adelay=200:all=1,volume=${G}dB,$LIM"
VF="[0:v]fps=30,scale=1080:1920:in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p,setsar=1[c];[1:v]scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p,setsar=1[v];[c][v]concat=n=2:v=1:a=0[o];[2:a]$AF[a]"
faz(){ ffmpeg -v error -y -loop 1 -framerate 30 -t 0.2 -i out/${N}_capa.jpg -framerate 30 -i frames_$N/f%04d.jpg -i mix_$N.wav -filter_complex "$VF" -map "[o]" -map "[a]" -c:v libx264 -preset fast "${@:2}" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -ar 48000 -shortest -movflags +faststart $1; }
faz $O.mp4 -crf 17 -b:a 192k & P=$!; faz ${O}_leve.mp4 -b:v 1900k -maxrate 3800k -bufsize 3800k -b:a 96k; wait $P
ffmpeg -hide_banner -i $O.mp4 -af ebur128=peak=true -vn -f null - 2>&1 | grep -E '^ +(I|Peak):'
