#!/bin/bash
# instala a voz propria (uns 500 MB em ~/.cache, so na primeira vez de cada maquina)
D=~/.cache/fluentinho-voz; mkdir -p $D; cd $D
python3 -c "import kokoro_onnx,piper_tts,soundfile" 2>/dev/null || pip install -q kokoro-onnx piper-tts soundfile scipy faster-whisper 2>&1 | grep -iE "^error" 
G=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0; H=https://huggingface.co/rhasspy/piper-voices/resolve/main/de/de_DE/thorsten/high
for u in $G/voices-v1.0.bin $G/kokoro-v1.0.onnx $H/de_DE-thorsten-high.onnx $H/de_DE-thorsten-high.onnx.json; do f=$(basename $u); [ -s $f ] || (curl -sfL --retry 4 -m 300 -o $f.p $u && mv $f.p $f) & done; wait; ls -la $D | awk 'NR>3{print $5,$9}'
