"""Rodado uma vez em 26/12/2026: junta 18 conversas (C) e 18 curiosidades (K) aos temas que faltavam, intercala e renumera os nao feitos."""
import json,glob,os
# idioma|slug|pose|titulo|abertura|A1=tr|B1=tr|A2=tr|B2=tr   (A = quem puxa a conversa, B = Lingo)
C="""en|cafe|cafe|No café|Pedindo um café em inglês!|Hi! What can I get you?=Oi! O que vai querer?|A latte, please.=Um café com leite, por favor.|Anything else?=Mais alguma coisa?|No, that's all. Thanks!=Não, é só isso. Obrigado!
es|encontrando-um-amigo|wave|Encontrando um amigo|Encontrou um amigo na Espanha?|¡Hola! ¿Cómo estás?=Oi! Como você está?|Muy bien, ¿y tú?=Muito bem, e você?|Bien. ¿Tomamos algo?=Bem. Vamos beber algo?|¡Claro, vamos!=Claro, vamos!
fr|na-padaria|boina|Na padaria|Conversa na padaria, em francês!|Bonjour ! Vous désirez ?=Bom dia! O que deseja?|Deux croissants, s'il vous plaît.=Dois croissants, por favor.|Et avec ça ?=Mais alguma coisa?|C'est tout, merci !=É só isso, obrigado!
it|na-sorveteria|wave|Na sorveteria|Pedindo um sorvete na Itália!|Ciao! Cosa prendi?=Oi! O que vai querer?|Un cono, per favore.=Uma casquinha, por favor.|Che gusti vuoi?=Quais sabores você quer?|Limone e fragola!=Limão e morango!
de|se-conhecendo|wave|Se conhecendo|Conversa pra conhecer alguém, em alemão!|Woher kommst du?=De onde você é?|Aus Brasilien!=Do Brasil!|Sprichst du Deutsch?=Você fala alemão?|Ja, ein bisschen!=Sim, um pouco!
en|se-conhecendo|wave|Se conhecendo|Como puxar conversa em inglês?|Hi! What's your name?=Oi! Qual é o seu nome?|I'm Lingo. And you?=Eu sou o Lingo. E você?|I'm Bella. Nice to meet you!=Sou a Bella. Prazer!|Nice to meet you too!=O prazer é meu!
es|pedindo-direcao|mala|Pedindo direção|Alguém te pediu direção em espanhol?|Perdón, ¿dónde está el metro?=Com licença, onde fica o metrô?|Todo recto, está cerca.=Siga reto, é perto.|¿Puedo ir a pie?=Dá pra ir a pé?|Sí, son cinco minutos.=Sim, são cinco minutos.
ja|aceita-um-cafe|cafe|Aceita um café?|Uma conversa educada em japonês!|Ogenki desu ka?~お元気ですか？=Tudo bem com você?|Hai, genki desu!~はい、元気です！=Sim, tudo bem!|Kōhī wa ikaga desu ka?~コーヒーはいかがですか？=Aceita um café?|Hai, onegai shimasu!~はい、お願いします！=Sim, por favor!
fr|se-conhecendo|boina|Se conhecendo|Como puxar conversa em francês?|Tu t'appelles comment ?=Como você se chama?|Je m'appelle Lingo.=Eu me chamo Lingo.|Tu viens d'où ?=De onde você é?|Je viens du Brésil !=Eu sou do Brasil!
en|no-hotel|mala|No hotel|Chegando no hotel, em inglês!|Good evening! Checking in?=Boa noite! Vai fazer o check-in?|Yes, I have a booking.=Sim, tenho uma reserva.|Your name, please?=Seu nome, por favor?|Lingo, with an L.=Lingo, com L.
it|se-conhecendo|wave|Se conhecendo|Conversa pra fazer amigos na Itália!|Di dove sei?=De onde você é?|Sono brasiliano!=Sou brasileiro!|Parli bene l'italiano!=Você fala bem italiano!|Grazie, sto imparando!=Obrigado, estou aprendendo!
es|no-telefone|fones|No telefone|Como atender o telefone na Espanha?|¿Diga?=Alô?|Hola, ¿está Marta?=Oi, a Marta está?|Sí, soy yo. ¿Quién es?=Sim, sou eu. Quem é?|¡Soy Lingo!=É o Lingo!
de|na-padaria|wave|Na padaria|Conversa na padaria, em alemão!|Guten Tag! Was möchten Sie?=Boa tarde! O que deseja?|Zwei Brötchen, bitte.=Dois pãezinhos, por favor.|Sonst noch etwas?=Mais alguma coisa?|Nein, danke!=Não, obrigado!
en|fazendo-planos|pizza|Fazendo planos|Te chamaram pra sair em inglês?|Are you free tonight?=Está livre hoje à noite?|Yes! What's the plan?=Sim! Qual é o plano?|Let's get pizza!=Vamos comer pizza!|I'm in!=Tô dentro!
fr|cinema|coracao|Convite pro cinema|Um convite em francês!|On va au cinéma ?=Vamos ao cinema?|Oui ! À quelle heure ?=Sim! A que horas?|À huit heures.=Às oito horas.|D'accord, à ce soir !=Combinado, até a noite!
it|no-trem|mala|No trem|Conversa no trem, em italiano!|Dove vai?=Pra onde você vai?|Vado a Roma.=Vou pra Roma.|Anch'io! A che ora parti?=Eu também! A que horas você sai?|Alle nove.=Às nove.
es|no-restaurante|menu|No restaurante|Conversa com o garçom, em espanhol!|¿Qué desea beber?=O que deseja beber?|Un zumo de naranja.=Um suco de laranja.|¿Y para comer?=E pra comer?|Una tortilla, por favor.=Uma tortilha, por favor.
en|na-loja|pensa|Na loja|O vendedor falou com você em inglês?|Can I help you?=Posso ajudar?|I'm just looking, thanks.=Só estou olhando, obrigado.|Take your time!=Fique à vontade!|How much is this one?=Quanto custa este?"""
# idioma|pose|gancho|palavra|traducao|fato 1|titulo 2|fato 2
K="""ja|susto|Arigatô veio do português?|Arigatō!~ありがとう！|Obrigado!|É mito! A palavra já existia antes dos portugueses chegarem!|Mas tem uma que veio!|Em japonês, pão é pan, e essa veio do português mesmo!
de|pensa|Como o alemão diz geladeira?|Kühlschrank|geladeira|Ao pé da letra, é armário gelado!|E tem mais!|Todo substantivo alemão começa com letra maiúscula!
it|wave|De onde veio o nosso tchau?|Ciao!|Oi! / Tchau!|Veio de Veneza, e queria dizer: sou seu escravo!|E tem mais!|Na Itália, ele serve pra dizer oi e pra dizer tchau!
en|susto|De onde veio o OK?|OK!|Tudo certo!|A origem mais aceita é uma piada de jornal, em 1839!|Que piada?|Era a sigla de tudo certo, escrito errado de propósito!
es|susto|Sobremesa em espanhol não é doce?|Sobremesa|conversa depois de comer|É aquela conversa que continua na mesa depois da comida!|E o doce?|O doce depois da refeição se chama postre!
fr|susto|Como se diz 99 em francês?|Quatre-vingt-dix-neuf|noventa e nove|Ao pé da letra: quatro vintes, dez e nove!|Nem todos fazem essa conta!|Na Bélgica e na Suíça, noventa tem uma palavra só!
de|fones|Música grudada na cabeça tem nome?|Ohrwurm|música que não sai da cabeça|Em alemão, ela é um verme de ouvido!|E tem mais!|O inglês gostou tanto que copiou a ideia!
ja|pensa|Você compra livro e não lê?|Tsundoku~積ん読|comprar livros e não ler|Em japonês, esse costume tem nome!|Marca o culpado!|É deixar os livros empilhados em casa, sem ler!
en|pensa|Que frase usa o alfabeto inteiro?|The quick brown fox jumps over the lazy dog.|A rápida raposa marrom pula sobre o cachorro preguiçoso.|Ela tem todas as letras do alfabeto inglês!|Pra que serve?|É muito usada pra testar teclados e tipos de letra!
es|pensa|Por que o espanhol vira o ponto?|¿Qué?|O quê?|O sinal invertido avisa que a pergunta já vai começar!|E tem mais!|Com a exclamação é igual: um no começo, outro no fim!
it|wave|De onde veio a palavra paparazzi?|Paparazzi|fotógrafos de famosos|Veio de Paparazzo, um fotógrafo de um filme de Fellini!|E tem mais!|Paparazzi já é plural! Um só é paparazzo!
ja|coracao|Uma palavra só pra luz do sol?|Komorebi~木漏れ日|luz do sol entre as folhas|É a luz do sol que passa entre as folhas das árvores!|Bonito, né?|O português não tem uma palavra só pra isso!
fr|boina|Uma palavra com todas as vogais?|Oiseau|pássaro|Ela tem as cinco vogais: a, e, i, o, u!|E a pronúncia?|Nenhuma dessas vogais soa como a gente espera!
de|susto|Por que o alemão tem palavras gigantes?|Handschuh|luva|Ele junta palavras! Luva, por exemplo, é sapato de mão!|E tem mais!|Dá pra juntar várias, por isso ficam tão compridas!
en|wave|Goodbye já foi uma bênção?|Goodbye!|Tchau!|Sim! Nasceu de uma frase antiga: Deus esteja com você!|E tem mais!|O nosso adeus também tem Deus no nome!
es|coracao|Ojalá e oxalá são parentes?|¡Ojalá!|Tomara!|São! As duas vieram do árabe, com a ideia de se Deus quiser!|E tem mais!|O árabe deixou milhares de palavras no espanhol!
ja|pizza|Tempurá tem a ver com Portugal?|Tempura!~天ぷら！|legumes e peixes fritos|Tudo indica que sim! Os portugueses levaram a receita!|E o nome?|Deve vir de tempero ou de têmporas, mas ninguém tem certeza!
ja|susto|Quantas escritas tem o japonês?|Kanji~漢字|os caracteres que vieram da China|São três: hiragana, katakana e kanji!|E tem mais!|As três podem aparecer juntas na mesma frase!"""
C=[["C"]+l.split("|") for l in C.split("\n")];K=[["K"]+l.split("|") for l in K.split("\n")]
assert len(C)==len(K)==18 and all(len(x)==10 for x in C) and all(len(x)==9 for x in K),([len(x) for x in C],[len(x) for x in K])
import re,unicodedata
slug=lambda s:re.sub("-+","-",re.sub("[^a-z0-9]","-",unicodedata.normalize("NFD",s.lower()).encode("ascii","ignore").decode())).strip("-")
pl=json.load(open("plano.json"));F=[p for p in pl if p["feito"]];R=[p for p in pl if not p["feito"]];assert len(R)==99
N=[x for a in zip(C,K) for x in a];out=[]
for i,x in enumerate(N):out.append(((i+.62)*99/36,dict(n="",tema="conversa-"+x[2] if x[0]=="C" else "curiosidade-"+slug(x[4].split("~")[0])[:24].strip("-"),idioma=x[1].upper(),feito=None,dados=x)))
out+=[(i,p) for i,p in enumerate(R)]
R=[p for _,p in sorted(out,key=lambda t:t[0])]
for i,p in enumerate(R):p["n"]=str(11+i)
t=[p["tema"]+p["idioma"] for p in F+R];assert len(set(t))==len(t),[a for a in t if t.count(a)>1]
for f in glob.glob("roteiros/*"):
    if int(re.match(r"\d+",os.path.basename(f))[0])>=11:os.remove(f)   # rascunhos automaticos com a numeracao antiga
json.dump(F+R,open("plano.json","w"),ensure_ascii=False,indent=0);print(len(R),[p["n"]+" "+p["tema"]+" "+p["idioma"] for p in R[:12]])
