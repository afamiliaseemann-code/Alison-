# O que está viralizando e como usamos (pesquisa de 29/12/2026)
Refazer a varredura a cada 30 dias (próxima: fim de janeiro de 2027). Copiar a **mecânica**, nunca o vídeo, o texto, a música ou a arte de outro canal. Não inventar porcentagens ("só 1% acerta").

## Dados
- **Reels de idiomas** (Aubrium, 1.700+ virais): piadas e confusões entre línguas foram as que mais passaram do tamanho da conta: 35x os seguidores, e 119x em contas com menos de 10 mil. Aula comum: cerca de 11x. Esquete: 21x. Ganchos de 5 a 8 palavras foram mais longe. Ritmo rápido 22x, médio 13x.
- **Quiz no YouTube** (busca de 29/12/2026, vídeos longos do último ano): bandeiras "do fácil ao impossível" 5,0 mi e 1,2 mi; animal pelo emoji 3,0 mi, 2,2 mi e 1,7 mi; país sem vogais 409 mil; país pelas 2 primeiras letras 171 mil. São vídeos de 10 a 30 minutos: a mecânica vale, o tamanho não.
- **Instagram:** Mosseri cita tempo assistido, curtidas e envios como os três sinais principais; envio pesa um pouco mais para quem ainda não segue. Por isso, "Manda pra quem...".

## Regras para os dois
1. O gancho é a primeira coisa, em até 8 palavras. Nada de apresentação longa antes dele. A desculpa do primo ou da prima vem curta e depois (Fluentinho) ou na mesma frase (Loro).
2. Guardar o melhor para o fim e avisar no começo ("a última engana", "espera o alemão").
3. Fim com motivo para **mandar** a alguém, além de comentar.
4. Mais curto: Fluentinho 22 a 32 s, Loro 50 a 70 s.

## Fluentinho: formatos novos (`dia.py`, já no `plano.json`)
- **P, piada que ensina:** o Lingo entende tudo errado numa conversa em balões; depois vem o sentido verdadeiro e a palavra certa. Sem zombar de povo nem de sotaque: quem erra é o Lingo.
- **N, três níveis:** fácil, médio e uma que engana.
- **A, espera o alemão:** a palavra em cinco idiomas, com a mais comprida no fim.
- **X, escola x vida real:** a frase do livro e a que se usa de verdade.
Já escritos: 29 30 31 34 37 41 44 45 48 52 53 56 59 61 63 70, misturados aos antigos. Os temas que saíram foram para o fim da lista. Ao passar do 70, continuar convertendo cerca de metade (falso amigo vira P; frase vira N ou X) antes de gravar, conferindo a frase no idioma.

## Loro: mecânicas novas (`loro/prepara.py`)
- **Sempre no formato A:** `"niveis":1` e **7 perguntas** (2 fáceis, 2 médias, 2 difíceis, 1 impossível), em ordem. Das 10 do plano, escolher 7 boas de graduar; menos falas também poupam créditos.
- **Emojis:** `"ic":"emo:fish+ox"` (modelo `EP33-emojis.json`). Só combinações que formam mesmo o nome.
- **Sem vogais:** `"q":["BR_S_L"]`, `ic` `world-map`, `ic2` a bandeira. Conferir letra por letra; só uma resposta possível.
- **Primeiras letras:** `"q":["PAÍS COM","PO..."]`, dizendo quantas letras tem.
- Falas curtas ("Três! E esse?"). Intro em até 2 frases, já com o desafio.
- Trocas no plano: **33 bichos pelos emojis** (bandeiras da Europa vai para o 123); **38 países sem vogais** (América do Sul e outros; o tema antigo vai para o 124); **45 comidas pelos emojis** (o antigo vai para o 125); **51 país pelas primeiras letras** (o antigo vai para o 126); **78 filmes e contos pelos emojis**, só títulos (o antigo vai para o 127). O resto do `plano.txt` segue igual, com os níveis. O plano agora vai até o EP127.
