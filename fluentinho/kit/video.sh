#!/bin/bash
# ./video.sh 04 [paginas em paralelo, padrao 2]   gera out/<nome>.mp4 e a capa a partir de roteiros/04.json
set -e; cd "$(dirname "$0")"; K=$1; rm -f frames/$K/f*.jpg
python3 monta.py $K; node motor.js $K video ${2:-2}
read N D < <(python3 -c "import json;d=json.load(open('out/$K.json'));print(d['nome'],d['D'])")
ffmpeg -v error -y -framerate 30 -i frames/$K/f%04d.jpg -i out/$K.wav -vf "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p" -af loudnorm=I=-14:TP=-1.5:LRA=7,volume=1.3dB,aresample=48000,alimiter=limit=0.84:level=0 -c:v libx264 -preset fast -crf 18 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t $D -movflags +faststart out/$N.mp4
ffprobe -v error -show_entries stream=codec_name,nb_frames,duration -of csv out/$N.mp4
