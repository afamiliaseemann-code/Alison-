# Fluentinho: guia para os próximos vídeos

Fonte: "Guia de marca e produção, edição 01" (PDF do projeto), com uma mudança:
**o personagem se chama Lingo** (no PDF ainda aparece "Tico"). Nunca usar "Tico".

## Marca
- Perfil: @fluentinho.oficial (Instagram Reels e TikTok). Lema: "Um pouquinho por dia, fluentinho um dia."
- Lingo: cérebro rosa 3D, óculos redondos escuros, luvas brancas, tênis verde-menta com amarelo. Curioso, engraçado, distraído; ri da própria confusão. Não imitar sotaques para fazer graça.
- Bordão final: "Mais um neurônio desbloqueado!"
- Cores: roxo #7843FF, amarelo #FFDC38, menta #36E6A5, preto #171721, branco. Texto escuro sobre amarelo/menta; branco sobre roxo escuro.
- Fontes: Fredoka Bold (títulos), Nunito Sans (legendas; o Reel 02 usou Fredoka em tudo).
- Público: brasileiros iniciantes. Explicação em português; idiomas: inglês, espanhol, francês, italiano, alemão, japonês.

## Formato aprovado para produção
- 1080x1920, 30 fps, H.264 + AAC, cerca de 15 a 24 s, áudio em -14 LUFS. Nome: `NN_tema_IDIOMAS_vNN.mp4`.
- Uma descoberta por vídeo. Título no alto (y 200 a 600), Lingo no meio, legenda palavra por palavra em y ~1400, no máximo duas linhas. Nada importante no rodapé nem junto aos ícones da direita.
- Em perguntas ao público, deixar cerca de 3 s para responder.
- Voz: ElevenLabs "Paulo - Social media" (`o1OFbwdvCgUIEgO4HfqF`), modelo `eleven_v4`, um arquivo por fala, com tag de emoção, por exemplo `[curious]`. A conta estava no plano gratuito: conferir crédito e uso comercial.
- Trilha e efeitos: sintetizados em `kit/02_gift_som.py`, sem música de terceiros.
- Entregar também a capa e o texto da legenda com hashtags.

## Série 3D diária (decisões do usuário em 02/01/2027, valem por cima do resto)
- **1 vídeo por dia no estilo 3D.** Numeração própria: 3D02, 3D03...
- **Só voz gratuita** (Kokoro, `kit/voz3d.py`). Zero crédito do ElevenLabs.
- **Capa padrão sempre**, e ela é também os primeiros 0,2 s do vídeo (6 quadros). `capa3d.py` segue o modelo padrão das páginas (Drive, "kit_capas padrao v2"). A capa não entrega a resposta; cada linha tem até 13 letras.
- Não repetir tema: conferir a lista "Feitos" aqui e o "Historico de Temas" mais novo no Drive (pasta Banco de Vozes).
- Não publicar no Instagram: entregar vídeo, capa e legenda no chat.

### Passo a passo de um vídeo NN
1. `./instala_voz.sh` (uma vez por máquina); `npm i three esbuild @iconify-json/fluent-emoji`; `pip install fonttools brotli faster-whisper`.
2. Escrever `falas/NN.json` e rodar `python3 voz3d.py falas/NN.json`. Depois `python3 ouve.py NN`: transcreve as falas; se a frase sair diferente, reescrever (falas de 1 ou 2 palavras falham mais).
3. Cena `web/NN.src.js` (copiar `3D02.src.js`; peças prontas em `web/lib3d.js`), `./bundle.sh NN`, conferir com `./folha.sh NN 1 4 9` (monta `frames_NN/folha.jpg`).
4. Som: `NN_som.py` (copiar `3D02_som.py`). Capa: linha em `capas.json`; ícones com `node icone.js nome`.
5. `node render3d.js NN all` (uns 3 minutos) e `./monta3d.sh NN NOME`.
6. Conferir: primeiro quadro é a capa, nada cortado, áudio em -14 LUFS, duração.

## Kit (`kit/`)
- `gerar.sh` refaz o Reel 02 em `kit/out/`. `web/02_gift.html` é a animação: `render(t)` desenha o instante t. Para um novo Reel, copiar o HTML e o script de som e trocar cenas, falas e tempos.
- `web/`: poses com fundo transparente: `wave` (acena), `avatar` (rosto), `thinknf` (pensando), `shock` (susto), `giftnf` (nervoso com caixa), mais `flag` (Alemanha) e `logo` (só sobre roxo #8824fc).
- As outras poses (mala, café, pizza, boina, fones, coração, conta) estão na página 5 do PDF. Pedir o PDF de novo para recortá-las: ampliar com realesr-general-x4v3 e recortar com isnet-general-use.

- **Estilo 3D (Reel 01)**: `gerar01.sh` refaz o vídeo em `kit/out/`. Cena em `web/01_portao.src.js` (three.js; gera `01_portao.js` com esbuild), som em `01_portao_som.py`, falas em `vo01/`. O Lingo é recorte em 2D dentro do cenário 3D. A renderização completa leva mais de 10 minutos: testar antes com `node render01.js t 1 5 9`. Frases em inglês com voz nativa: Ayotunde (`cVxVNu1SpBBMi25b1RXe`).

## Pesquisa de formatos (02/01/2027)
Múltiplo = visualizações comparadas ao normal da própria conta. Fontes são blogs e ferramentas de marketing: indicação, não prova.
- Abrir com pergunta que o público sabe responder: 51x típico, 3 contas (tryvolume.app/working/learning-and-careers).
- Frase pronta para copiar na tela: 7x típico, 7 contas (mesma página).
- Animação simples corrigindo um erro comum: 5 criadores, maior post com 4,5 mi (ppl.studio/viral-formats).
- Caso de idiomas: @fluentlytips, "My brain after 5 straight hours of English practice:", 427x o normal da conta.
- Regra prática: gancho com situação + pergunta nos primeiros 3 s, frase grande na tela, pausa para responder.

## Pesquisa pesada: o que mais viralizou em idiomas (02/01/2027)
Números de bibliotecas de marketing (viral.app, slidemill.co), não ranking oficial. Copiar só a mecânica, nunca texto, arte ou áudio.
- Maior achado: carrossel no TikTok de @vocabulous.us, "em vez de 'lol', diga...", uns 47 mi (slidemill.co/examples/language-learning).
- Maior em vídeo: Reel de @jackielanguage, "How do you say cat in Italian?", 29,8 mi, 565x os seguidores, 700 mil compartilhamentos (viral.app/free-tools/ugc-examples).
- Outros: "Why tf is english so hard?" 18,8 mi; "HELLO in Japanese" 12,5 mi; "six in French" 11,3 mi; "watermelon in Chinese" 7,3 mi.
- **Mecânica campeã:** "Como se diz X em Y?" em escada, respostas curtas e parecidas, cortes rápidos entre quem pergunta e quem responde, e no fim uma frase absurda que junta tudo. 5 dos 10 maiores começam com essa pergunta. Duração mediana: 26 s.
- Não achei vídeo brasileiro de idiomas com milhões de visualizações confirmado.

## Roteiros
Feitos: 02 Gift (v01, 19,6 s) e 01 Inglês na viagem em 3D (v01, 23,8 s). **O estilo 3D foi aprovado pelo usuário em 02/01/2027.** 3D02 Verde em francês (ver / vert / verre / vers).

- **01 Inglês na viagem, 16 s.** 0-4 Lingo corre com a mala: "Como pergunto onde fica o portão 12?" 4-11 placa e "Where's gate twelve?", pausa para repetir, tradução "Onde fica o portão 12?". 11-16 número 8: "E agora?" "Where's gate eight?"
- **03 Bom dia em japonês, 18 s.** 0-4 café: "Vai cumprimentar um amigo?" 4-12 "Ohayō", depois "Ohayō gozaimasu" (mais polida), em letras latinas. 12-18 "E se for seu professor?" Repete a polida.
- **04 Pizza em italiano, 17 s.** 0-4 cardápio: "Como pedir uma pizza sem apontar?" 4-12 "Vorrei una pizza, per favore." = "Eu gostaria de uma pizza, por favor"; realçar vorrei. 12-17 "Vorrei un caffè, per favore."
- **05 Eu te amo em cinco idiomas, 24 s.** 0-3 coração: "Como se declarar em cinco idiomas?" 3-19 I love you / Te amo / Je t'aime / Ti amo / Ich liebe dich, uma voz por idioma. 19-24 "Qual você conseguiu repetir?"
- **06 Bora falar francês?, 18 s.** 0-4 padaria: "Como pedir uma baguete?" 4-13 "Bonjour ! Une baguette, s'il vous plaît." = "Bom dia! Uma baguete, por favor"; devagar, depois natural. 13-18 "Como agradecer?" "Merci !"
- **07 Que língua é essa?, 15 s.** 0-4 fones: "Guten Morgen! Wie geht's dir?" 4-9 A Holandês, B Alemão, C Sueco; 3 s antes da bandeira. 9-15 "B, alemão! Bom dia! Como você está?" Repete a frase.
- **08 Embarazada?, 19 s.** 0-5 "Você quis dizer que está com vergonha e disse Estoy embarazada?" 5-12 "Em espanhol, isso significa Estou grávida." 12-19 "Para dizer Que vergonha!, use ¡Qué vergüenza!" Pausa.
- **09 Quem paga?, 17 s.** 0-4 pizzaria, amigo diz "It's on me!" 4-10 "Quem paga? A. O amigo. B. O Lingo. C. Cada um paga o seu." 3 s. 10-17 "A! Nesse contexto, ele disse É por minha conta!" Lingo pede sobremesa.

## Calendário depois dos nove (dia: vídeo 1 / vídeo 2)
Dias 1 a 5 usam os roteiros acima na ordem 01 a 09; o segundo vídeo do dia 5 é "Alemão, um presente de verdade".
- 06: Espanhol • pedir a conta / Inglês • dividir a conta
- 07: Francês • café sem açúcar / Japonês • agradecer com educação
- 08: Italiano • pedir água / Quiz • água em três idiomas
- 09: Inglês • janela ou corredor? / Espanhol • onde é a saída?
- 10: Alemão • pedir ajuda / Francês • pedir para repetir
- 11: Japonês • com licença / Quiz • que saudação é essa?
- 12: Italiano • uma mesa para dois / Inglês • reserva de hotel
- 13: Espanhol • o que é rato? / Alemão • como dizer obrigado?
- 14: Francês • tutoyer ou vouvoyer? / Quiz • qual é o idioma do áudio?
- 15: Inglês • como recusar um convite / Italiano • vamos tomar café?
- 16: Espanhol • combinar um horário / Japonês • até amanhã
- 17: Alemão • onde fica a estação? / Quiz • qual é o transporte?
- 18: Francês • comprar um bilhete / Inglês • perdi meu voo
- 19: Italiano • pedir o preço / Espanhol • qual é o tamanho?
- 20: Japonês • dizer seu nome / Quiz • prazer em conhecer
- 21: Alemão • pedir um café / Inglês • para viagem
- 22: Francês • matar a saudade / Italiano • dizer que sente falta
- 23: Espanhol • te quiero ou te amo? / Quiz • qual é a declaração?
- 24: Japonês • antes de comer / Alemão • desejar bom apetite
- 25: Inglês • estou com fome / Francês • pedir uma sobremesa
- 26: Italiano • perguntar as horas / Quiz • que horas o Lingo ouviu?
- 27: Espanhol • esperar um momento / Inglês • só um segundo
- 28: Alemão • até logo / Japonês • boa noite ao dormir
- 29: Cinco formas de agradecer / Quiz • os falsos amigos do mês
- 30: Lingo responde a um comentário / Desafio final • três idiomas
