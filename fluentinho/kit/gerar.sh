#!/bin/bash
# Gera o Reel 02 em out/. Precisa de ffmpeg, numpy e playwright (node).
set -e; cd "$(dirname "$0")"; mkdir -p frames out; rm -f frames/f*.jpg
python3 02_gift_som.py & P=$!; node render.js all; node render.js c; wait $P
ffmpeg -v error -y -framerate 30 -i frames/f%04d.jpg -i mix.wav -vf "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p" -af loudnorm=I=-14:TP=-1.5:LRA=7 -c:v libx264 -preset fast -crf 17 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 22.8 -movflags +faststart out/02_gift_EN-DE_v02.mp4
