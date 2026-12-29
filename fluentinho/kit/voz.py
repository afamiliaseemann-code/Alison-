"""Voz propria, sem creditos (Kokoro + Piper, modelos livres). Uso: python3 voz.py 21 22 23   grava em vo_p/ todas as falas desses videos e marca o roteiro para usar so esta voz
Instalar: ./instala_voz.sh"""
import json,os,re,subprocess,sys,numpy as np,soundfile as sf
M=os.path.expanduser("~/.cache/fluentinho-voz/");SR=24000
# voz, idioma do kokoro, velocidade, tom (1.06 aproxima o Alex da voz do Paulo)
V=dict(en2=("am_michael","en-us",.95,1),es2=("em_alex","es",.95,1),fr2=("ff_siwis","fr-fr",.95,.8),it2=("im_nicola","it",.95,1),ja2=("jm_kumo","ja",.9,1),pt=("pm_alex","pt-br",1.0,1.06),en=("af_heart","en-us",.95,1),es=("ef_dora","es",.95,1),fr=("ff_siwis","fr-fr",.9,1),it=("if_sara","it",.95,1),ja=("jf_alpha","ja",.9,1))
# japones: leitura fonetica escrita a mao (a automatica saiu ininteligivel). Frase nova precisa entrar aqui.
JA={"お元気ですか？":"oɡeŋki desɨ ka?","はい、元気です！":"hai, ɡeŋki desɨ!","コーヒーはいかがですか？":"koːçiː wa ikaɡa desɨ ka?","はい、お願いします！":"hai, oneɡai ɕimasɨ!","積ん読":"ʦɨndokɯ.","木漏れ日":"komoɾebi.","天ぷら！":"tempɯɾa!","漢字":"kaɴʥi.","おはようございます！":"ohajoː ɡoʣaimasɨ!","おはよう！":"ohajoː!","ありがとうございます！":"aɾiɡatoː ɡoʣaimasɨ!","ありがとう！":"aɾiɡatoː!","りんご":"ɾiŋɡo.","すみません！":"sɨmimaseɴ!","ごめんなさい！":"ɡomeɴ nasai!","これは何ですか？":"koɾe wa naɴ desɨ ka?","また明日！":"mata aɕita!","じゃあ、また！":"ʥaː, mata!","はじめまして！":"haʥimemaɕite!","よろしくお願いします。":"joɾoɕikɯ oneɡai ɕimasɨ.","いただきます！":"itadakimasɨ!","ごちそうさまでした！":"ɡoʨisoːsama deɕita!","大丈夫？":"daiʥoːbɯ?","おやすみ！":"ojasɨmi!","おやすみなさい。":"ojasɨmi nasai."}
# palavra solta e curta sai com ruido: gera dentro de uma frase e corta (frase, segundos). Novas palavras ruins no confere.sh entram aqui.
CURTA={("es","Agua"):("Agua, por favor.",.40),("fr","Eau"):("Eau. Merci beaucoup.",.28)}
_k=_p=None
def apara(x):
    q=np.where(abs(x)>.01)[0];return x[max(0,q[0]-int(.03*SR)):q[-1]+int(.06*SR)] if len(q) else x
def diz(t,l):
    global _k,_p
    if (l,t) in CURTA:
        f,c=CURTA[l,t];x=diz(f,l)[:int(c*SR)].copy();n=int(.05*SR);x[-n:]*=np.linspace(1,0,n);return x
    if l[:2]=="de" and t.isalpha():t+="."
    if l in("de","de2"):
        import piper_tts,io,wave
        _p=_p or piper_tts.PiperVoice.load(M+"de_DE-thorsten-high.onnx");b=io.BytesIO()
        with wave.open(b,"wb") as w:_p.synthesize_wav(t,w,syn_config=piper_tts.SynthesisConfig(length_scale=1.2,noise_scale=.2,noise_w_scale=.3) if t[:-1].isalpha() else None)
        b.seek(0);x,s=sf.read(b,dtype="float32");tom=1
        x=np.interp(np.arange(0,len(x),s/SR),np.arange(len(x)),x);tom=1.17 if l=="de2" else 1
        return apara(muda(x,tom))
    from kokoro_onnx import Kokoro
    _k=_k or Kokoro(M+"kokoro-v1.0.onnx",M+"voices-v1.0.bin");v,g,vel,tom=V[l]
    if l[:2]=="ja":x,_=_k.create(JA[t],voice=v,speed=.8,is_phonemes=True)
    else:x,_=_k.create(t,voice=v,speed=vel,lang=g)
    return apara(muda(x,tom))
def muda(x,tom):
    if tom!=1:x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af",f"asetrate={int(SR*tom)},aresample={SR},atempo={1/tom:.4f}","-f","f32le","-"],input=x.astype(np.float32).tobytes(),capture_output=True).stdout,np.float32)
    return x
def grava(a,texto,l):
    t=re.sub(r"\[.*?\]\s*","",texto);out=[np.zeros(int(.05*SR),np.float32)];W=[]
    P=[s for s in re.split(r"(?<=[.!?:])\s+",t) if s.strip()] if l=="pt" else [t]  # frase a frase: tempos exatos das opcoes
    for i,s in enumerate(P):
        x=diz(s,l);x=x*(.1/np.sqrt((x[abs(x)>.02]**2).mean()));n0=sum(map(len,out))/SR;d=len(x)/SR;ws=s.split();c=np.cumsum([0]+[len(w)+1 for w in ws])
        W+=[[w,round(n0+d*c[j]/c[-1],3)] for j,w in enumerate(ws)];out+=[x,np.zeros(int((.12 if s.endswith(":") else .22)*SR),np.float32)]
    y=np.clip(np.concatenate(out),-1,1);sf.write("/tmp/_v.wav",y,SR);subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/_v.wav","-ar","44100","-b:a","128k",f"vo_p/{a}.mp3"],check=True)
    json.dump(W,open(f"vo_p/{a}.json","w"),ensure_ascii=False);print(a,l,round(len(y)/SR,2),t)
FIM=[("6","Mais um neurônio desbloqueado!"),("lojas","Conheça nossas lojas: link na bio!"),("cta","Segue a gente e comenta: o que você quer no próximo?")]
if __name__=="__main__":
    import dia
    os.makedirs("vo_p",exist_ok=True)
    for n in sys.argv[1:]:
        p=next(p for p in dia.pl if p["n"]==n);L=dia.todas(p)
        r=json.load(open(f"roteiros/{n}.json"));r["voz"]="propria";json.dump(r,open(f"roteiros/{n}.json","w"),ensure_ascii=False,indent=1)
        for a,t,l in [(f["arq"],f["prompt"],f["lang"]) for f in L]+[(a,t,"pt") for a,t in FIM]:
            if not os.path.exists(f"vo_p/{a}.mp3"):grava(a,t,l)
