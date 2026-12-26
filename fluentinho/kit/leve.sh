#!/bin/bash
# ./leve.sh NOME (sem .mp4): out/leve/NOME.mp4 com menos de 7 MB, limite do envio ao Drive
set -e; cd "$(dirname "$0")/out"; mkdir -p leve
B=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $1.mp4 | awk '{print int(6500*8/$1-215)}')
o="-c:v libx264 -preset medium -b:v ${B}k -maxrate 4M -bufsize 6M -passlogfile leve/$1"
ffmpeg -v error -y -i $1.mp4 $o -pass 1 -an -f null - && ffmpeg -v error -y -i $1.mp4 $o -pass 2 -c:a copy -movflags +faststart leve/$1.mp4
stat -c %s leve/$1.mp4; sha256sum leve/$1.mp4
