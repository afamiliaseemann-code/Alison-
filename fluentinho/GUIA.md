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

## Encerramento padrão (pedido do Alisson, em todo vídeo; entra sozinho no `monta.py`)
1. "Segue a gente e comenta: o que você quer no próximo?" (tela "O que você quer no próximo?", selo "Segue e comenta!"; fala `cta`).
2. Assinatura do Lingo (fala `6`).
3. Últimos 3 s: "Conheça nossas lojas!", botão "Link na bio" e `tiny.cc/seemannlinks2` (fala `lojas`). Só o link da bio, sem listar as lojas.
A legenda também leva o convite e as lojas.

## Kit (`kit/`)
- **Novo Reel:** criar `kit/roteiros/NN.json` (cenas, poses, frases, falas), pôr as falas em `kit/vo/NN_*.mp3` com os tempos das palavras em `.json` ao lado, e rodar `./video.sh NN`. Saem o MP4 e a capa em `kit/out/`. Os tempos seguem a duração das falas; assinatura e tela da bio entram sozinhas. `monta.py` avisa se faltar fala. Prévia: `node motor.js NN fotos 1 5 9`.
- `python3 baixa.py status.json "trecho=07_a" ...` baixa as falas a partir da resposta do ElevenLabs. `./leve.sh NOME` gera a versão para o Drive.
- Quiz: `opcoes`, `resposta`, `conta` e `depois` (ver `roteiros/07.json`). Poses extras: `pensa` e `susto` (recortes justos de `thinknf` e `shock`).
- `gerar.sh` refaz só o Reel 02, que tem animação própria (`web/02_gift.html`).
- `web/`: poses com fundo transparente: `wave` (acena), `avatar` (rosto), `thinknf` (pensando), `shock` (susto), `giftnf` (nervoso com caixa), mais `flag` (Alemanha) e `logo` (só sobre roxo #8824fc).
- Também: `menu` (susto com cardápio), `pizza`, `cafe`, `fones`, `coracao`, `boina` (com baguete). Também `mala`.

## Fluxo combinado
A pessoa não baixa nem reenvia áudios. Gerar as falas no ElevenLabs (uma por vez: muitas juntas são recusadas no plano gratuito), salvar no Google Drive em `Fluentinho/Áudios`, montar o vídeo direto e salvar MP4 e capa em `Fluentinho/Vídeos`.
O envio ao Drive aceita até 7 MB por arquivo: mandar a versão leve do MP4 (`leve.sh`) e entregar a de qualidade máxima no chat. Enviar JPG e MP4 com `disableConversionToGoogleType`, senão a capa vira documento. Se o download do ElevenLabs falhar, usar os áudios que a pessoa puser em `Fluentinho/Áudios`.

## Rotina diária (agendada, de madrugada)
Antes, ler `../NOVIDADES.md` (o que está viralizando, formatos novos). Três vídeos novos por dia, com capa, salvos no Drive. Sempre terminar os três e avisar. Sem repetir tema: a ordem está em `kit/plano.json` (números 08 a 155, com os formatos já misturados).
**Trava:** parar quando o uso do Claude chegar em 75%, na janela de 5 horas ou na semanal. Ver com `list_events` da própria sessão, kinds `rate_limit_event`, campo `unifiedWindows`. Conferir antes de cada vídeo; entregar o que estiver pronto e avisar.
1. `python3 dia.py proximos 3` escreve os roteiros e legendas e lista as falas que faltam (arquivo, voz, texto).
2. Voz do Lingo = **clone do Alisson** no ElevenLabs (plano Starter; achar com `voices_list_mine`). Só as falas em português usam o ElevenLabs; as outras pessoas usam a voz própria, para economizar. `account_get_usage` e `python3 dia.py checar USADO LIMITE`: parar de gastar em 75%. `python3 alisson.py falas NN NN NN` lista o que falta; gerar todas de uma vez (`eleven_v4`, `generations_count` 1, flow `tk0jZXzlMCSU0NqTyYET`), consultar `creative_get_flow_run_status` e rodar `python3 alisson.py baixa NN NN NN`. As falas que se repetem (finais, "Resposta") são reaproveitadas.
   **Revezamento (pedido do Alisson, para os créditos durarem até renovar):** antes de gravar, `python3 ritmo.py USADO LIMITE RENOVA_UNIX F29:CRED F30:CRED F31:CRED` diz a voz de cada vídeo (`alisson` ou `reserva`): pelo menos 1 em cada 5 sai com a reserva, e mais se o saldo pedir. CRED = metade dos caracteres das falas em português. Os marcados `reserva` saem com `substituto.py`, com a piada do primo. No fim, `python3 ritmo.py feito F29=alisson F30=reserva` com a voz que saiu de verdade, e commit do `ritmo.json`.
3. Se não der (75%, erro), não insistir: `python3 substituto.py NN NN NN` faz o vídeo todo com voz própria, sem créditos (`./instala_voz.sh` uma vez por máquina). Quem apresenta é o **primo do Lingo** (ideia do Alisson), com uma desculpa engraçada que muda a cada vídeo; pôr uma piadinha do mesmo tema na legenda. Vale para a vez da reserva no revezamento e quando a voz do Alisson falhar. No Loro é a **prima do Loro**: `loro/prepara.py`. Palavra solta em espanhol (falso amigo) pode sair ruim: conferir e, se preciso, falar com artigo ("el jarrón"), trocar `frase`/`repita` no roteiro e gravar com `voz.grava('NN_f1','el jarrón.','es')` (copiar para `vo_a/`).
   **Nunca** pôr no repositório (público) as gravações do Alisson: `vo_a/` está no `.gitignore`. No fim, sempre informar o consumo do ElevenLabs: créditos de cada vídeo e total usado.
4. `./video.sh NN 3`, `./confere.sh NN NN NN` (olhar `out/folha.png` e as transcrições), `./entrega.sh NN` e enviar ao Drive. **Na pasta Vídeos vão sempre três arquivos por vídeo:** MP4, capa e a legenda (`NN_tema_IDIOMA_legenda.txt`, texto simples), porque quem posta depois pega tudo de lá.
5. `python3 dia.py feito NN`, commit e push na branch de trabalho.

Pastas do Drive: Vídeos `1mHNa1zXCyrTodqSR3ThpvGSVoaVWUUD0`, Áudios `1WVT9zICPfdTghPGDL5dcsnUzm0UNKRrB`.
Voz própria (aprovada): Kokoro (português `pm_alex`) e Piper (alemão). São vozes livres parecidas em tom, não cópias das vozes do ElevenLabs.

## Formatos
Frase de viagem, quiz, falso amigo, em 5 idiomas, **conversa** (diálogo em balões com duas vozes; depois a pessoa responde no lugar do Lingo) e **curiosidade** (origem de palavras, expressões sem tradução). Curiosidade só entra se o fato for confirmado; se a origem é incerta, dizer isso no vídeo. Segunda voz de cada idioma: `en2`, `es2`... em `dia.py` (ElevenLabs) e `voz.py` (própria).

## Roteiros
Feitos: 04 Pizza, 05 Eu te amo, 06 Baguete (v01, cerca de 26 s cada), 07 Que língua é essa (v01, 28,4 s).
Feitos com voz própria: 08 Embarazada, 09 Quem paga, 10 Portão.
Feito: 02 Gift (v02, 22,8 s, com encerramento do link da bio). Estilo ainda sem aprovação explícita.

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
