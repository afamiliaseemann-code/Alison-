"""Gera plano.json: 100 videos (10 a 109), sem repetir tema. Rodar uma vez; depois so dia.py mexe nele."""
import json,itertools,re,unicodedata
# F: idioma|pose|abertura|frase|traducao|2a pergunta|2a frase|traducao   ( texto~como falar )
F="""en|mala|Como perguntar onde é o portão?|Where's gate twelve?|Onde fica o portão 12?|E o banheiro?|Where's the restroom?|Onde fica o banheiro?
en|menu|Como dividir a conta em inglês?|Can we split the bill?|Podemos dividir a conta?|E pra pedir a conta?|The check, please.|A conta, por favor.
en|mala|Janela ou corredor no avião?|A window seat, please.|Um lugar na janela, por favor.|E se quiser corredor?|An aisle seat, please.|Um lugar no corredor, por favor.
en|mala|Como chegar no hotel falando inglês?|I have a reservation.|Eu tenho uma reserva.|E pra pedir a chave?|My room key, please.|A chave do quarto, por favor.
en|susto|Como recusar um convite em inglês?|Sorry, I can't make it.|Desculpa, não vou conseguir ir.|E pra deixar pra depois?|Maybe next time!|Quem sabe na próxima!
en|cafe|Como pedir pra viagem em inglês?|To go, please.|Pra viagem, por favor.|E pra comer ali mesmo?|For here, please.|Pra comer aqui, por favor.
en|susto|E se você perder o voo?|I missed my flight.|Eu perdi meu voo.|E pra pedir ajuda?|Can you help me?|Você pode me ajudar?
en|pizza|Como dizer que está com fome?|I'm starving!|Estou morrendo de fome!|E se for sede?|I'm so thirsty!|Estou com muita sede!
en|wave|Como pedir só um segundo?|Just a second!|Só um segundo!|E pra dizer já volto?|I'll be right back!|Já volto!
en|fones|Como pedir a senha do wi-fi?|What's the wi-fi password?|Qual é a senha do wi-fi?|E pra carregar o celular?|Can I charge my phone?|Posso carregar meu celular?
es|menu|Como pedir a conta em espanhol?|La cuenta, por favor.|A conta, por favor.|E se estiver errada?|Creo que hay un error.|Acho que tem um erro.
es|mala|Como achar a saída em espanhol?|¿Dónde está la salida?|Onde fica a saída?|E a entrada?|¿Dónde está la entrada?|Onde fica a entrada?
es|pensa|Como pedir um tamanho maior?|¿Tiene una talla más grande?|Você tem um tamanho maior?|E um menor?|¿Tiene una talla más pequeña?|Você tem um tamanho menor?
es|wave|Como combinar um horário?|¿Nos vemos a las ocho?|A gente se vê às oito?|E pra dizer combinado?|¡De acuerdo!|Combinado!
es|wave|Como pedir um momento em espanhol?|Un momento, por favor.|Um momento, por favor.|E pra dizer já vou?|¡Ya voy!|Já vou!
es|menu|Como perguntar o preço em espanhol?|¿Cuánto cuesta?|Quanto custa?|E se achar caro?|Es muy caro.|É muito caro.
es|cafe|Como pedir água em espanhol?|Una botella de agua, por favor.|Uma garrafa de água, por favor.|E sem gás?|Sin gas, por favor.|Sem gás, por favor.
es|wave|Como se apresentar em espanhol?|Me llamo Lingo.|Eu me chamo Lingo.|E pra dizer prazer?|¡Mucho gusto!|Muito prazer!
fr|cafe|Café sem açúcar em francês?|Un café sans sucre, s'il vous plaît.|Um café sem açúcar, por favor.|E com leite?|Un café au lait, s'il vous plaît.|Um café com leite, por favor.
fr|fones|E se você não entender o francês?|Vous pouvez répéter ?|Você pode repetir?|E mais devagar?|Plus lentement, s'il vous plaît.|Mais devagar, por favor.
fr|mala|Como comprar passagem em francês?|Un billet pour Paris, s'il vous plaît.|Uma passagem pra Paris, por favor.|E ida e volta?|Un aller-retour, s'il vous plaît.|Ida e volta, por favor.
fr|coracao|Como dizer que está com saudade?|Tu me manques.|Sinto sua falta.|E pra mandar beijos?|Bisous !|Beijos!
fr|boina|Como pedir sobremesa em francês?|Un dessert, s'il vous plaît.|Uma sobremesa, por favor.|E pra elogiar?|C'est délicieux !|Está delicioso!
fr|boina|Como se despedir em francês?|À bientôt !|Até logo!|E só até amanhã?|À demain !|Até amanhã!
fr|susto|Esbarrou em alguém em Paris?|Pardon !|Perdão!|E pra pedir passagem?|Excusez-moi !|Com licença!
fr|mala|Como pedir ajuda em francês?|Vous pouvez m'aider ?|Você pode me ajudar?|E se estiver perdido?|Je suis perdu(e).~Je suis perdue.|Estou perdido(a).
it|pizza|Como pedir água em italiano?|Un bicchiere d'acqua, per favore.|Um copo de água, por favor.|E com gás?|Acqua frizzante, per favore.|Água com gás, por favor.
it|menu|Como pedir uma mesa em italiano?|Un tavolo per due, per favore.|Uma mesa pra dois, por favor.|E pra ver o cardápio?|Il menù, per favore.|O cardápio, por favor.
it|cafe|Como chamar alguém pra um café?|Andiamo a prendere un caffè?|Vamos tomar um café?|E pra aceitar o convite?|Volentieri!|Com prazer!
it|pensa|Como perguntar o preço em italiano?|Quanto costa?|Quanto custa?|E pra pagar no cartão?|Posso pagare con la carta?|Posso pagar com cartão?
it|coracao|Saudade em italiano? Tem jeito!|Mi manchi.|Sinto sua falta.|E pra mandar um abraço?|Un abbraccio!|Um abraço!
it|pensa|Como perguntar as horas em italiano?|Che ore sono?|Que horas são?|E a que horas abre?|A che ora apre?|A que horas abre?
it|pizza|Como pedir sorvete em italiano?|Un gelato al cioccolato, per favore.|Um sorvete de chocolate, por favor.|E pra elogiar?|È buonissimo!|Está uma delícia!
it|wave|Como dizer que não entendeu em italiano?|Non ho capito.|Eu não entendi.|E pra pedir pra repetir?|Può ripetere?|Você pode repetir?
de|mala|Como pedir ajuda em alemão?|Können Sie mir helfen?|Você pode me ajudar?|E pra agradecer muito?|Vielen Dank!|Muito obrigado(a)!
de|mala|Como achar a estação em alemão?|Wo ist der Bahnhof?|Onde fica a estação?|E o aeroporto?|Wo ist der Flughafen?|Onde fica o aeroporto?
de|cafe|Como pedir um café em alemão?|Einen Kaffee, bitte.|Um café, por favor.|E com leite?|Mit Milch, bitte.|Com leite, por favor.
de|pizza|Como desejar bom apetite em alemão?|Guten Appetit!|Bom apetite!|E pra responder?|Danke, gleichfalls!|Obrigado, igualmente!
de|wave|Como se despedir em alemão?|Bis bald!|Até logo!|E só até amanhã?|Bis morgen!|Até amanhã!
de|fones|E se você não entender o alemão?|Ich verstehe nicht.|Eu não entendo.|E mais devagar?|Langsamer, bitte.|Mais devagar, por favor.
de|menu|Como pedir a conta em alemão?|Die Rechnung, bitte.|A conta, por favor.|E pra pagar tudo junto?|Zusammen, bitte.|Tudo junto, por favor.
ja|cafe|Bom dia em japonês?|Ohayō!~おはよう！|Bom dia!|E se for seu professor?|Ohayō gozaimasu!~おはようございます！|Bom dia! (mais educado)
ja|wave|Como agradecer em japonês?|Arigatō gozaimasu!~ありがとうございます！|Muito obrigado!|E com os amigos?|Arigatō!~ありがとう！|Valeu!
ja|susto|Como pedir licença em japonês?|Sumimasen!~すみません！|Com licença!|E pra pedir desculpa?|Gomen nasai!~ごめんなさい！|Me desculpa!
ja|wave|Até amanhã em japonês?|Mata ashita!~また明日！|Até amanhã!|E só até mais?|Jā, mata!~じゃあ、また！|Até mais!
ja|wave|Conheceu alguém no Japão?|Hajimemashite!~はじめまして！|Prazer em conhecer!|E pra completar?|Yoroshiku onegai shimasu.~よろしくお願いします。|Conto com você!
ja|pizza|O que o japonês diz antes de comer?|Itadakimasu!~いただきます！|Obrigado por esta comida!|E depois de comer?|Gochisōsama deshita!~ごちそうさまでした！|Obrigado, estava ótimo!
ja|coracao|Boa noite em japonês?|Oyasumi!~おやすみ！|Boa noite! (ao dormir)|E mais educado?|Oyasuminasai.~おやすみなさい。|Boa noite! (mais educado)"""
# Q: idioma|pose|tipo(L=que lingua, S=o que quer dizer)|frase|traducao|A|B|C|certa
Q="""it|fones|L|Buongiorno! Come stai?|Bom dia! Como você está?|Espanhol|Italiano|Francês|B
fr|fones|L|Bonne nuit, à demain !|Boa noite, até amanhã!|Francês|Italiano|Alemão|A
ja|fones|L|Kore wa nan desu ka?~これは何ですか？|O que é isto?|Coreano|Chinês|Japonês|C
es|fones|L|¿Cómo te llamas?|Como você se chama?|Italiano|Espanhol|Francês|B
de|fones|L|Ich habe Hunger!|Estou com fome!|Holandês|Sueco|Alemão|C
en|susto|S|Break a leg!|Boa sorte!|Quebre a perna!|Boa sorte!|Corre!|B
en|susto|S|It's raining cats and dogs!|Está chovendo muito!|Chove muito!|Olha os bichos!|Que bagunça!|A
en|wave|S|Piece of cake!|Moleza!|Quero bolo!|Estou cheio!|Moleza!|C
en|pensa|S|I'm under the weather.|Não estou me sentindo bem.|Estou doente|Está chovendo|Estou com frio|A
es|susto|S|¡Qué padre!|Que legal! (no México)|Que pai!|Que padre!|Que legal!|C
es|cafe|S|Tengo ganas de café.|Estou com vontade de café.|Ganhei um café|Quero um café|Acabou o café|B
es|pensa|S|Me da igual.|Pra mim, tanto faz.|Tanto faz|Quero igual|Me dá um|A
fr|susto|S|C'est pas grave !|Não tem problema!|Que grave!|Sem problema!|É proibido!|B
fr|boina|S|Ça marche !|Combinado!|Vamos andar!|Combinado!|Já é março!|B
it|susto|S|In bocca al lupo!|Boa sorte!|Olha o lobo!|Fecha a boca!|Boa sorte!|C
it|pensa|S|Non vedo l'ora!|Mal posso esperar!|Que horas são?|Mal posso esperar!|Não vejo nada!|B
de|pensa|S|Ich drücke dir die Daumen!|Estou torcendo por você!|Estou torcendo!|Me dá a mão!|Meu dedo dói!|A
de|susto|S|Das ist mir Wurst!|Pra mim, tanto faz!|Quero salsicha!|Estou com fome!|Tanto faz!|C
ja|pensa|S|Ringo~りんご|Maçã|Cérebro|Maçã|Óculos|B
ja|wave|S|Daijōbu?~大丈夫？|Está tudo bem?|Tudo bem?|Que horas são?|Quem é?|A"""
# V (falso amigo): idioma|palavra|parece|significa|palavra certa
V="""es|vaso|vaso|copo|jarrón
es|exquisito|esquisito|delicioso|raro
es|apellido|apelido|sobrenome|apodo
es|rato|rato|um tempinho|ratón
es|oficina|oficina|escritório|taller
es|borracha|borracha|bêbada|goma de borrar
es|largo|largo|comprido|ancho
es|cena|cena|jantar|escena
en|pretend|pretender|fingir|intend
en|push|puxe|empurre|pull
en|parents|parentes|pais|relatives
en|library|livraria|biblioteca|bookstore
en|actually|atualmente|na verdade|currently
it|burro|burro|manteiga|asino
it|salire|sair|subir|uscire
fr|entendre|entender|ouvir|comprendre
de|Rat|rato|conselho|Ratte"""
# M: tema|en|es|fr|it|de
M="""obrigado|Thank you!|¡Gracias!|Merci !|Grazie!|Danke!
água|Water|Agua|Eau|Acqua|Wasser
bom dia|Good morning!|¡Buenos días!|Bonjour !|Buongiorno!|Guten Morgen!
boa noite|Good night!|¡Buenas noches!|Bonne nuit !|Buonanotte!|Gute Nacht!
por favor|Please|Por favor|S'il vous plaît|Per favore|Bitte
desculpa|Sorry!|¡Perdón!|Pardon !|Scusa!|Entschuldigung!
feliz aniversário|Happy birthday!|¡Feliz cumpleaños!|Joyeux anniversaire !|Buon compleanno!|Alles Gute!
saúde no brinde|Cheers!|¡Salud!|Santé !|Salute!|Prost!
amigo|Friend|Amigo|Ami|Amico|Freund
família|Family|Familia|Famille|Famiglia|Familie
boa sorte|Good luck!|¡Buena suerte!|Bonne chance !|Buona fortuna!|Viel Glück!
parabéns|Congratulations!|¡Felicidades!|Félicitations !|Congratulazioni!|Glückwunsch!
café|Coffee|Café|Café|Caffè|Kaffee
tchau|Bye!|¡Adiós!|Salut !|Ciao!|Tschüss!
bem-vindo|Welcome!|¡Bienvenido!|Bienvenue !|Benvenuto!|Willkommen!"""
rows=lambda s,t:[[t]+l.split("|") for l in s.split("\n")]
def espalha(L,k):  # alterna idiomas
    g={}
    for x in L:g.setdefault(k(x),[]).append(x)
    o=[]
    while any(g.values()):
        for q in sorted(g,key=lambda q:-len(g[q])):
            if g[q]:o.append(g[q].pop(0))
    return o
f=espalha(rows(F,"F"),lambda x:x[1]);o=espalha(rows(Q,"Q"),lambda x:x[1]+x[3]);v=espalha(rows(V,"V"),lambda x:x[1]);m=rows(M,"M")
for n,l,c in((48,f,9),(20,o,10),(17,v,5),(15,m,7)):assert len(l)==n and all(len(x)==c+(0 if l is not v else 1) for x in l),(n,len(l),[x for x in l if len(x)!=c][:2])
P=[]
for L in(f,o,v,m):P+=[((i+.5)/len(L),"FQVM".index(L[0][0]),x) for i,x in enumerate(L)]
P=[x for *_,x in sorted(P,key=lambda p:p[:2])]
slug=lambda s:re.sub("-+","-",re.sub("[^a-z0-9]","-",unicodedata.normalize("NFD",s.lower()).encode("ascii","ignore").decode())).strip("-")
def tema(x):
    t=x[0]
    return {"F":lambda:slug(x[5]),"Q":lambda:"quiz-"+slug(x[4].split("~")[0]),"V":lambda:"falso-amigo-"+slug(x[2]),"M":lambda:slug(x[1])+"-5-idiomas"}[t]()[:38].strip("-")
pl=[dict(n=n,tema=t,idioma=i,feito=None) for n,t,i in(("08","embarazada","ES"),("09","quem-paga","EN"))]
pl+=[dict(n=str(10+i),tema=tema(x),idioma="MULTI" if x[0]=="M" else x[1].upper(),feito=None,dados=x) for i,x in enumerate(P)]
t=[p["tema"]+p["idioma"] for p in pl];assert len(set(t))==len(t),[a for a in t if t.count(a)>1]
json.dump(pl,open("plano.json","w"),ensure_ascii=False,indent=0);print(len(pl))
