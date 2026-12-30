#!/usr/bin/env python3
"""Gera os áudios das vozes secundárias (inglês, alemão, francês e dicas) com edge-tts.

Instalar:   pip install edge-tts
Gerar:      python3 apps/scripts/tts_secondary.py
Conferir:   python3 apps/scripts/tts_secondary.py --listar
Voz do Alison (ElevenLabs): este script NUNCA gera. Ele só conta os caracteres:
            python3 apps/scripts/tts_secondary.py --contar-alison

Só gera o que falta ou o que mudou de texto/voz, e no fim atualiza os index.html.
"""
import argparse
import asyncio
import json
import sys
from pathlib import Path

import build

APPS = build.APPS
VOZES = {
    "en": "en-US-JennyNeural",
    "de": "de-DE-KatjaNeural",
    "fr": "fr-FR-DeniseNeural",
    "dicas": "pt-BR-FranciscaNeural",
}
RITMO = "-10%"  # um pouco mais devagar, para quem está aprendendo
SIMULTANEOS = 4
TENTATIVAS = 3


def ler(app: str, arquivo: str) -> dict:
    return json.loads((APPS / app / "src/data" / arquivo).read_text(encoding="utf-8"))


def temas(dados: dict) -> list:
    return dados["licoes"] + dados["trilhas"]


def itens_secundarios() -> list:
    """Lista de (app, tipo de voz, caminho relativo ao app, texto)."""
    itens = []
    for mundo in ler("louro-curioso", "mundos.json")["mundos"]:
        for p in mundo["perguntas"]:
            itens.append(("louro-curioso", "dicas", f"assets/audio/dicas/{p['id']}.mp3", p["dica"]))
    dados = ler("fluentinho", "trilhas.json")
    for tema in temas(dados):
        for c in tema["cartoes"]:
            for idioma in (i["id"] for i in dados["idiomas"]):
                itens.append(("fluentinho", idioma, f"assets/audio/{idioma}/{c['id']}.mp3", c[idioma]))
                dica = c.get("dica", {}).get(idioma)
                if dica:
                    itens.append(("fluentinho", "dicas",
                                  f"assets/audio/dicas/{c['id']}-{idioma}.mp3", dica))
    return itens


def itens_alison() -> dict:
    """Textos fixos da voz principal: {caminho: texto}. O dicionário elimina repetidos."""
    itens = {}
    base = "louro-curioso/assets/audio/alison"
    louro = ler("louro-curioso", "mundos.json")
    for fala in louro["falas"]:
        itens[f"{base}/{fala['id']}.mp3"] = fala["texto"]
    for mundo in louro["mundos"]:
        for p in mundo["perguntas"]:
            itens[f"{base}/{p.get('audioPergunta', p['id'] + '-pergunta')}.mp3"] = p["pergunta"]
            itens[f"{base}/{p['id']}-curiosidade.mp3"] = p["curiosidade"]
    for tema in temas(ler("fluentinho", "trilhas.json")):
        itens[f"fluentinho/assets/audio/alison/{tema['id']}.mp3"] = tema["abertura"]
    return itens


def contar_alison() -> None:
    itens = itens_alison()
    faltam = {c: t for c, t in itens.items() if not (APPS / c).exists()}
    for caminho, texto in faltam.items():
        print(f"{len(texto):4}  {caminho}\n      {texto}")
    print(f"\nTotal da voz Alison: {len(itens)} áudios, {sum(map(len, itens.values()))} caracteres.")
    print(f"Ainda faltam: {len(faltam)} áudios, {sum(map(len, faltam.values()))} caracteres.")
    print("Nada foi gerado. Confirme o total antes de qualquer lote no ElevenLabs.")


async def gerar(pendentes: list, registros: dict) -> int:
    try:
        import edge_tts
    except ImportError:
        print("Falta o edge-tts. Instale com: pip install edge-tts", file=sys.stderr)
        return len(pendentes)

    vagas = asyncio.Semaphore(SIMULTANEOS)

    async def um(app, tipo, caminho, texto) -> bool:
        destino = APPS / app / caminho
        parcial = destino.with_suffix(".parcial")
        destino.parent.mkdir(parents=True, exist_ok=True)
        async with vagas:
            for tentativa in range(1, TENTATIVAS + 1):
                try:
                    await edge_tts.Communicate(texto, VOZES[tipo], rate=RITMO).save(str(parcial))
                    parcial.replace(destino)
                    registros[app][caminho] = assinatura(tipo, texto)
                    print(f"ok     {app}/{caminho}")
                    return True
                except Exception as erro:  # rede instável: tenta de novo e relata no fim
                    parcial.unlink(missing_ok=True)
                    if tentativa == TENTATIVAS:
                        print(f"FALHOU {app}/{caminho}: {erro}", file=sys.stderr)
                    else:
                        await asyncio.sleep(2 * tentativa)
        return False

    return (await asyncio.gather(*(um(*p) for p in pendentes))).count(False)


def assinatura(tipo: str, texto: str) -> str:
    return f"{VOZES[tipo]}|{RITMO}|{texto}"


def main() -> int:
    ap = argparse.ArgumentParser(description="Áudios secundários gratuitos com edge-tts.")
    ap.add_argument("--app", choices=build.NOMES, help="gera só para um dos apps")
    ap.add_argument("--voz", choices=VOZES, help="gera só um idioma, ou só as dicas")
    ap.add_argument("--forcar", action="store_true", help="refaz também o que já existe")
    ap.add_argument("--listar", action="store_true", help="mostra o que seria gerado e sai")
    ap.add_argument("--contar-alison", action="store_true",
                    help="conta os caracteres da voz principal e sai, sem gerar nada")
    args = ap.parse_args()

    if args.contar_alison:
        contar_alison()
        return 0

    # Registro do texto usado em cada mp3: se o texto mudar, o áudio é refeito.
    arquivos = {n: APPS / n / "assets/audio/secundarias.json" for n in build.NOMES}
    registros = {n: json.loads(a.read_text(encoding="utf-8")) if a.exists() else {}
                 for n, a in arquivos.items()}
    pendentes = [
        i for i in itens_secundarios()
        if args.app in (None, i[0]) and args.voz in (None, i[1])
        and (args.forcar or not (APPS / i[0] / i[2]).exists()
             or registros[i[0]].get(i[2]) != assinatura(i[1], i[3]))
    ]
    print(f"{len(pendentes)} áudios para gerar.")
    if args.listar:
        for app, tipo, caminho, texto in pendentes:
            print(f"{VOZES[tipo]:24} {app}/{caminho}: {texto}")
        return 0

    falhas = asyncio.run(gerar(pendentes, registros)) if pendentes else 0
    for nome, arquivo in arquivos.items():
        arquivo.parent.mkdir(parents=True, exist_ok=True)
        arquivo.write_text(json.dumps(registros[nome], ensure_ascii=False, indent=1, sort_keys=True)
                           + "\n", encoding="utf-8")
    build.main()
    if falhas:
        print(f"{falhas} áudios falharam. Rode de novo para tentar só os que faltam.", file=sys.stderr)
    return 1 if falhas else 0


if __name__ == "__main__":
    sys.exit(main())
