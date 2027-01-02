#!/bin/bash
# junta a cena NN e o three.js num arquivo so: ./bundle.sh NN (precisa de three e esbuild em $NM ou node_modules)
cd "$(dirname "$0")"; NM=${NM:-$PWD/node_modules}; NODE_PATH=$NM $NM/.bin/esbuild web/$1.src.js --bundle --minify --log-level=warning --outfile=web/$1.js
