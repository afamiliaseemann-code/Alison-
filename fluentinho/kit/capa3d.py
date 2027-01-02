"""Capa padrao do Fluentinho (modelo unico das 3 paginas, criado em 30/12/2026). Area que aparece no perfil: y 240 a 1680.
Uso: python3 capa3d.py NN  (le capas.json e grava out/NN_capa.jpg)
capas.json: NN -> [tipo, numero, linha1, linha2, [[icone, largura, x, y, giro], ...], pose, largura do mascote]. Icones: node icone.js NOME"""
import json,math,os,sys,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
D=os.path.dirname(os.path.abspath(__file__))+'/';S=D+'capa/';W,H=1080,1920;YE=(255,214,40);WH=(255,255,255)
PG={'flu':dict(f=D+'web/fredoka-latin-700-normal.ttf',nome='FLUENTINHO',arroba='@fluentinho.oficial',faixa=(112,28,214),esc=(40,12,84))}
TIPO={'QUIZ':((30,132,255),'red-question-mark'),'CURIOSIDADE':((255,140,20),'light-bulb'),'HISTÓRIA':((146,66,240),'open-book'),'BATALHA':((226,30,70),'crossed-swords'),'MICO':((255,72,120),'face-screaming-in-fear'),'IDIOMAS':((0,168,170),'speech-balloon')}
def fonte(p,s):return ImageFont.truetype(PG[p]['f'],s)
def raios(c):
    y,x=np.mgrid[0:H,0:W].astype(np.float32);dx,dy=x-540,y-1040;r=np.hypot(dx,dy);a=(np.sin(np.arctan2(dy,dx)*13)>0)*.16;l=np.clip(1.22-r/1150,.42,1.25)-a*.9
    g=np.array(c,np.float32)[None,None]*l[...,None]+255*np.clip(.42-r/900,0,1)[...,None]*.75;return Image.fromarray(np.clip(g,0,255).astype(np.uint8)).convert('RGBA')
def adesivo(im,b=14,cor=WH,som=26):
    """contorno branco de figurinha + sombra"""
    p=b+som+10;o=Image.new('RGBA',(im.width+2*p,im.height+2*p));a=Image.new('L',o.size);a.paste(im.getchannel('A'),(p,p));m=a.filter(ImageFilter.GaussianBlur(b*.62)).point(lambda v:min(255,max(0,(v-14)*9)))
    s=Image.new('RGBA',o.size,(0,0,0,0));s.putalpha(Image.eval(m.filter(ImageFilter.GaussianBlur(som*.55)),lambda v:int(v*.5)));o.alpha_composite(s,(0,14));c=Image.new('RGBA',o.size,cor+(255,));c.putalpha(m);o.alpha_composite(c);o.alpha_composite(im,(p,p));return o
def cola(f,im,x,y,rot=0):
    if rot:im=im.rotate(rot,Image.BICUBIC,expand=True)
    t=Image.new('RGBA',f.size);t.paste(im,(int(x-im.width/2),int(y-im.height/2)));f.alpha_composite(t)
def linha(p,t,cor,larg=990,alt=250):
    """linha do titulo: ocupa a largura toda, ate a altura maxima; contorno grosso e sombra dura"""
    s=420
    while 1:
        F=fonte(p,s);x0,y0,x1,y1=F.getbbox(t)
        if x1-x0<=larg-50 and y1-y0<=alt:break
        s-=4
    st=max(15,int(s*.085));w,h=x1-x0+2*st+10,y1-y0+2*st+26;im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im);o=(st+4-x0,st+4-y0);e=PG[p]['esc']
    d.text((o[0],o[1]+15),t,font=F,fill=e,stroke_width=st,stroke_fill=e);d.text(o,t,font=F,fill=cor,stroke_width=st,stroke_fill=e);d.text(o,t,font=F,fill=cor);return im
def selo(p,t,bg,fg,s=58,ico=None):
    F=fonte(p,s);x0,y0,x1,y1=F.getbbox(t);h=s+38;i=h-22 if ico else 0;w=x1-x0+64+(i+12 if ico else 0);im=Image.new('RGBA',(w,h+10));d=ImageDraw.Draw(im);d.rounded_rectangle((0,8,w-1,h+9),h//2,fill=PG[p]['esc']);d.rounded_rectangle((0,0,w-1,h-1),h//2,fill=WH);d.rounded_rectangle((6,6,w-7,h-7),h//2-6,fill=bg)
    if ico:q=Image.open(S+f'icones/{ico}.png').convert('RGBA').resize((i,i),Image.LANCZOS);im.alpha_composite(q,(18,11))
    d.text((32+(i+4 if ico else 0)-x0,h/2-(y0+y1)/2),t,font=F,fill=fg);return im
def icone(n,w):
    q=Image.open(S+f'icones/{n}.png').convert('RGBA');q=q.crop(q.getbbox());return q.resize((w,int(w*q.height/q.width)),Image.LANCZOS)
def capa(p,tipo,num,l1,l2,obj,pose,saida,mx=None,mw=None):
    """obj: lista de (icone ou imagem PIL, largura, x, y, giro); na 'eng' e o arquivo do quadro 3D"""
    P=PG[p];eng=False
    f=raios(TIPO[tipo][0])
    if not eng:
        for o,w,x,y,r in obj:cola(f,adesivo(o if isinstance(o,Image.Image) else icone(o,w)),x,y,r)
    m=Image.open(S+pose+'.webp').convert('RGBA');m=m.crop(m.getbbox());w=mw or (520 if eng else 700 if p=='loro' else 660);m=m.resize((w,int(m.height*w/m.width)),Image.LANCZOS);base=1345 if eng else 1590 if p=='loro' else 1600;a=adesivo(m,15);cola(f,a,mx or (275 if eng else 370),base-m.height/2)
    d=ImageDraw.Draw(f);d.rectangle((0,1562,W,H),fill=P['faixa']);d.rectangle((0,1550,W,1564),fill=YE)
    F=fonte(p,66);d.text((540,1622),P['nome'],font=F,fill=WH,anchor='mm');d.text((540,1730),P['arroba'],font=fonte(p,44),fill=YE,anchor='mm')
    c=TIPO.get(tipo,((228,38,60),None));s=selo(p,tipo,YE if eng else WH,P['esc'],56,c[1]);f.alpha_composite(s,(44,268));n=selo(p,num,(228,38,60),WH,56);f.alpha_composite(n,(W-44-n.width,268))
    a,b=linha(p,l1,WH,1010,150 if not eng else 185),linha(p,l2,YE,1010,215 if not eng else 165);y=392 if not eng else 1546-a.height-b.height+26+8;f.alpha_composite(a,((W-a.width)//2,y));f.alpha_composite(b,((W-b.width)//2,y+a.height-26));f.convert('RGB').save(saida,quality=93)
if __name__=='__main__':
    n=sys.argv[1];t,num,a,b,o,pose,mw=json.load(open(D+'capas.json'))[n];os.makedirs(D+'out',exist_ok=True);capa('flu',t,num,a,b,o,pose,D+f'out/{n}_capa.jpg',mw=mw)
