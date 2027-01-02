"""Voz propria, sem creditos (Kokoro, modelo livre Apache 2.0). Uso: python3 voz3d.py falas/NN.json
falas/NN.json: lista de [nome, idioma, texto, pausa antes, velocidade]. Grava vo_NN/nome.wav e vo_NN/tempos.json (duracao, palavras, volume a 30 fps).
Instalar os modelos uma vez por maquina: ./instala_voz.sh"""
import json,os,sys,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
M=os.path.expanduser("~/.cache/fluentinho-voz/");SR=24000
V=dict(pt=("pm_alex","pt-br",1.08,1.06),pt2=("pf_dora","pt-br",1.05,1),en=("af_heart","en-us",.95,1),en2=("am_michael","en-us",.95,1),es=("ef_dora","es",.95,1),es2=("em_alex","es",.95,1),fr=("ff_siwis","fr-fr",.9,1),it=("if_sara","it",.95,1),it2=("im_nicola","it",.95,1))
k=Kokoro(M+"kokoro-v1.0.onnx",M+"voices-v1.0.bin")
def apara(x,l=.012):
    q=np.where(abs(x)>l)[0];return x[max(0,q[0]-int(.03*SR)):q[-1]+int(.08*SR)]
def diz(t,l,vel=1):
    v,g,s,tom=V[l];x,_=k.create(t,voice=v,speed=s*vel/tom,lang=g)
    if tom!=1:x=resample(x,int(len(x)/tom))      # sobe o tom; a velocidade ja foi compensada
    x=apara(x);return x*(.1/np.sqrt((x[abs(x)>.02]**2).mean()))
if __name__=="__main__":
    f=sys.argv[1];n=os.path.basename(f)[:-5];os.makedirs(f"vo_{n}",exist_ok=True);T={};at=0
    for nome,l,t,pausa,vel in json.load(open(f)):
        x=np.clip(diz(t,l,vel),-1,1);sf.write(f"vo_{n}/{nome}.wav",x,SR);d=len(x)/SR
        ws=t.split();c=np.cumsum([0]+[len(w)+1.5+(3 if w[-1] in ".,!?:" else 0) for w in ws])
        e=[round(float(min(1,np.sqrt((x[int(i*SR/30):int((i+1)*SR/30)]**2).mean())/.13)),2) for i in range(int(d*30))]
        at+=pausa;T[nome]=dict(t=round(at,3),d=round(d,3),w=[[w,round(d*c[i]/c[-1],3)] for i,w in enumerate(ws)],e=e,l=l);print(nome,l,round(at,2),round(d,2),t);at+=d
    json.dump(T,open(f"vo_{n}/tempos.json","w"),ensure_ascii=False)
