# Aplicativos

Dois apps independentes, sem dependências para rodar:
- `louro-curioso/`: quiz infantil **Loro Curioso** (na marca se escreve "Loro", só a pasta ficou com "louro").
- `fluentinho/`: flashcards de inglês, alemão e francês com o Lingo.

## Testar
Na raiz do repositório:

    python3 -m http.server 8000 --directory apps

- http://localhost:8000/louro-curioso/
- http://localhost:8000/fluentinho/

Abrir o `index.html` com dois cliques também funciona, mas sem instalação nem modo offline.
Em `localhost` aparecem botões de "Simular compra" e "Simular assinatura"; em um site publicado, não.
Para voltar ao começo, apague os dados do site no navegador.

## Editar
O `index.html` funciona sozinho porque o conteúdo de `src/` vai embutido nele.
- Perguntas, frases, preços e links de pagamento: `src/data/*.json`
- Comportamento: `src/app.js` e `src/components/`
- HTML e CSS: no `index.html`, fora dos blocos `<!-- build:... -->`

Depois de mexer em `src/` ou nos áudios: `python3 apps/scripts/build.py`

Não troque o `id` de perguntas e cartões: ele liga o texto ao áudio e ao progresso salvo.

## Áudio e custos
- **Voz do Alison (ElevenLabs):** só arquivos fixos, pré-gravados, em `assets/audio/alison/`. Nunca gerar por usuário nem dentro do app. Antes de qualquer lote, rodar `python3 apps/scripts/tts_secondary.py --contar-alison`, mostrar o total de caracteres e **esperar confirmação**. A lista traz o nome exato de cada arquivo. O botão de ouvir aparece quando o mp3 existe.
- **Vozes secundárias (EN, DE, FR e dicas):** edge-tts, gratuito. `pip install edge-tts` e `python3 apps/scripts/tts_secondary.py`. Só refaz o que faltar ou mudar.

## Venda
- Louro: `loja.produtos` em `mundos.json`. Animais e Bandeiras são grátis; o resto é compra única.
- Fluentinho: `pro.planos` em `trilhas.json`. `licoes` são grátis; `trilhas` e revisão são Pro.
- `checkout` vazio mostra que as vendas não começaram. Com um link `https://`, o botão de compra abre o pagamento.
- **Antes de vender:** falta um servidor que confirme o pagamento e libere o acesso. Hoje a liberação fica no `localStorage` e o conteúdo pago está dentro do HTML, então é fácil de burlar.
- No Louro, compra e links externos ficam sempre atrás da conta da Área dos Pais (`AreaDosPais.js`).

## Identidade do Loro Curioso
Tirada dos vídeos do @quizdolorocurioso:
- Personagem: papagaio 3D de óculos laranja, gravata-borboleta, mochila e mapa. `assets/img/loro-fala.webp` (animado) e `loro-quieto.webp` (ouvindo), sempre apoiado no pé da tela.
- Fundo de raios girando: azul na pergunta, verde no acerto, rosa no erro, laranja no início e no fim.
- Letras: Lilita One, brancas ou amarelas com contorno azul-marinho #0B1F4B. Textos corridos em Baloo 2.
- Faixas amarelas com borda branca, bolinhas numeradas, cartões creme e confete no acerto.
