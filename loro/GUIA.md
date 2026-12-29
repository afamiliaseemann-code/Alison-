# Loro Curioso (@quizdolorocurioso): rotina diária
Dois vídeos por dia, com capa, na pasta do Drive "Loro Curioso - Vídeos prontos (EP18 em diante)" (`1EYkdGOEF_JsokvHwRxfSBtFg7tfjFVSD`). Nunca misturar com a do Fluentinho. Não postar no Instagram. Não apagar nem alterar nada no Drive. Sempre terminar e avisar.

1. **Kit:** `Loro_Kit (nao apagar).zip` (`1iniJaNEzhWzqYZL5mDBlnEc3xCsU74-K`), na mesma pasta. Se não estiver no scratchpad (`kitL`), baixar, descompactar em pasta vazia, ler `COMO_FAZER.md`, rodar `setup.sh` (`k.onnx` e `v.bin` podem ser links para `~/.cache/fluentinho-voz/`) e `python3 loro/prepara.py PASTA_DO_KIT`.
2. **Quais:** ler `NOVIDADES.md` (formatos novos e trocas no plano). Os 2 menores números do `plano.txt` (EP23 a EP122, e as trocas 123 a 127) sem .mp4 na pasta do Drive (seguir toda a paginação). Nunca refazer nem duplicar.
3. **Roteiro:** `ep/EPnn.json`, seguindo os modelos (EP23 A, EP24 C, EP25 B, EP999 mapa). Conferir os fatos (na web: todos os do formato C e os duvidosos). Não repetir `usados.txt`. Ícone e capa não entregam a resposta. Capa chamativa e variada. **Final de todo episódio (pedido do Alisson):** `fim` pede para seguir e comentar qual tema quer no próximo ("Quantas você acertou? Segue o Loro e comenta: qual tema você quer no próximo?"); depois entram as lojas, sozinhas. A legenda também leva os dois.
4. **Voz de cada vídeo:** `python3 fluentinho/kit/ritmo.py USADO LIMITE RENOVA_UNIX L32:CRED L33:CRED` (números do `account_get_usage`; CRED = metade dos caracteres do texto inteiro que iria ao ElevenLabs, com as pausas).
   - `alisson`: voz clonada do Alisson, natural (`eleven_v4`, `generations_count` 1). O texto leva todas as falas, na ordem de `linhas()` do `cfg.py`, separadas por linha em branco e `[long pause]`. Gerar uma vez só, baixar com curl e usar `previa NN audio.mp3` e `faz NN audio.mp3`. Se falhar, não regenerar: usar a reserva.
   - `reserva`: a **prima do Loro**, voz própria `pf_dora` (sem créditos, sem mp3). Modelo: `EP122-prima.json` (`nomep` "SOU A PRIMA DO LORO!", gancho, intro e fim adaptados; nenhuma fala diz "eu sou o Loro"). A intro traz uma desculpa engraçada e leve que muda a cada vez: comeu pimenta demais, cantou no chuveiro, dormiu e perdeu a hora, ficou rouco de tanto falar, tá doente hoje. Piadinha do mesmo tema na legenda.
   - No fim, `ritmo.py feito L32=alisson L33=reserva` com a voz que saiu de verdade, commit e push na branch de trabalho.
   - **Nunca** pôr no repositório (público) as gravações do Alisson nem o id da voz. Parar em 75% dos créditos.
5. `loro.py confere NN`, `previa NN` (olhar `e7/pNN.jpg` e corrigir), `faz NN` em segundo plano (5 a 8 minutos).
6. **Drive:** vídeo (versão leve, se houver) e capa. **Aqui:** `SendUserFile` com os vídeos em qualidade cheia e as capas.
7. **Aviso curto:** episódios, voz de cada um, créditos por vídeo, total, limite e %, uso do Claude, link da pasta, legendas (sem entregar a resposta, "Comenta seu placar" ou "Comenta a letra", chamada do próximo, "Nossas lojas no link da bio 👇", 5 a 7 hashtags) e quantos faltam.

Quando todos acabarem, não inventar outros: avisar e perguntar se o Alisson quer mais.
