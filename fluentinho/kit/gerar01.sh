#!/bin/bash
# Gera o Reel 01 (3D) em out/. Precisa de ffmpeg, numpy, node e playwright.
# Se mudar web/01_portao.src.js: npm i three esbuild && npx esbuild web/01_portao.src.js --bundle --minify --outfile=web/01_portao.js
set -e; cd "$(dirname "$0")"; mkdir -p frames01 out; rm -f frames01/f*.jpg
python3 01_portao_som.py & P=$!; node render01.js all; node render01.js c; wait $P
ffmpeg -v error -y -framerate 30 -i frames01/f%04d.jpg -i mix01.wav -vf "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p" -af loudnorm=I=-14:TP=-1.5:LRA=7,volume=2.9dB,alimiter=limit=0.8:level=false:attack=3:release=60 -c:v libx264 -preset fast -crf 17 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 23.8 -movflags +faststart out/01_portao_EN_v01.mp4
