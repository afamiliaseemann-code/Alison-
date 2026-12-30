#!/usr/bin/env python3
"""Embute os arquivos de src/ no index.html de cada app.

Edite sempre src/ (dados e JavaScript) e rode:  python3 apps/scripts/build.py
O HTML e o CSS ficam no próprio index.html, fora dos blocos <!-- build:... -->.
Com --check, só avisa se algum index.html está desatualizado (sai com código 1).
"""
import json
import re
import sys
from pathlib import Path

APPS = Path(__file__).resolve().parent.parent
NOMES = ("louro-curioso", "fluentinho")
BLOCO = re.compile(r"(<!-- build:(\S+) -->\n).*?(<!-- /build -->)", re.S)


def conteudo(app: Path, alvo: str) -> str:
    if alvo == "audios":  # lista do que existe, para o app só mostrar botões que tocam
        audios = sorted(p.relative_to(app).as_posix()
                        for p in (app / "assets/audio").rglob("*.mp3") if p.stat().st_size)
        return f'<script type="application/json" id="audios">{json.dumps(audios)}</script>\n'
    texto = (app / alvo).read_text(encoding="utf-8")
    if alvo.endswith(".json"):
        compacto = json.dumps(json.loads(texto), ensure_ascii=False, separators=(",", ":"))
        return ('<script type="application/json" id="dados">'
                + compacto.replace("</", "<\\/") + "</script>\n")
    return "<script>\n" + texto.replace("</script", "<\\/script").rstrip() + "\n</script>\n"


def montar(app: Path) -> str:
    html = (app / "index.html").read_text(encoding="utf-8")
    return BLOCO.sub(lambda m: m[1] + conteudo(app, m[2]) + m[3], html)


def main(checar: bool = False) -> int:
    desatualizados = 0
    for nome in NOMES:
        app = APPS / nome
        arquivo = app / "index.html"
        novo = montar(app)
        if novo == arquivo.read_text(encoding="utf-8"):
            print(f"{nome}: em dia")
        elif checar:
            desatualizados += 1
            print(f"{nome}: desatualizado, rode python3 apps/scripts/build.py")
        else:
            arquivo.write_text(novo, encoding="utf-8")
            print(f"{nome}: index.html atualizado")
    return 1 if desatualizados else 0


if __name__ == "__main__":
    sys.exit(main("--check" in sys.argv[1:]))
