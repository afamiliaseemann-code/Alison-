#!/bin/bash
# folha de conferencia: ./folha.sh NN 1 4 9 ...
cd "$(dirname "$0")"; N=$1; shift; node render3d.js $N t "$@"; i=""; for t in "$@"; do i="$i -i frames_$N/t$t.jpg"; done; c=$(( ($#+1)/2 )); f=""; for k in $(seq 0 $(($#-1))); do f="$f[$k]scale=480:-1[a$k];"; done; l=$(for k in $(seq 0 $(($#-1))); do echo -n "$((k%c*480))_$((k/c*853))|"; done)
ffmpeg -v error -y $i -filter_complex "$f$(for k in $(seq 0 $(($#-1))); do echo -n "[a$k]"; done)xstack=inputs=$#:layout=${l%|}" -frames:v 1 frames_$N/folha.jpg
