"""Sons sintetizados aqui (sem direitos de terceiros) + mixagem com a voz. Cada video tem um NN_som.py que chama isto:
V=tempos da voz; mus/fx=faixas; add(faixa,instante,som,ganho); fecha(NN) grava mix_NN.wav."""
import json,sys,wave,numpy as np,soundfile as sf
from numpy import pi
from scipy.signal import resample_poly
NN=sys.argv[0].split("/")[-1][:-7];V=json.load(open(f"vo_{NN}/tempos.json"));S=48000
u=list(V.values())[-1];D=np.ceil((u["t"]+u["d"]+.7)*30)/30;N=int(S*D);mus=np.zeros(N);fx=np.zeros(N);rg=np.random.default_rng(1)
t0=lambda n:V[n]["t"]
fim=lambda n:V[n]["t"]+V[n]["d"]
def add(b,t,x,g=1):
    i=max(0,int(t*S));x=x[:max(0,N-i)];b[i:i+len(x)]+=g*x
def tt(d):return np.arange(int(d*S))/S
def pluck(f,d=.45):
    t=tt(d);return sum(np.sin(2*pi*f*k*t)*np.exp(-t*(7+4*k))/k**1.3 for k in range(1,6))*np.minimum(1,t/.003)
def mid(n):return 440*2**((n-69)/12)
def kick():t=tt(.22);return np.sin(2*pi*(50*t+ 70*(1-np.exp(-t*30))/30*1.5))*np.exp(-t*16)
def hat(d=.05):t=tt(d);x=rg.normal(size=len(t));return np.diff(x,prepend=0)*np.exp(-t*90)
def snap():t=tt(.14);return np.diff(rg.normal(size=len(t)),prepend=0)*np.exp(-t*38)*.6+np.sin(2*pi*210*t)*np.exp(-t*40)*.4
def sweep(a,b,d,noise=0):
    t=tt(d);f=a*(b/a)**(t/d);ph=2*pi*np.cumsum(f)/S;e=np.sin(pi*t/d);return (np.sin(ph)*(1-noise)+noise*rg.normal(size=len(t))*.35)*e
def pop():return sweep(300,900,.09)
def thud():t=tt(.35);return np.sin(2*pi*70*t+3*np.exp(-t*30))*np.exp(-t*13)+rg.normal(size=len(t))*.25*np.exp(-t*50)
def bell(n,d=1.1):t=tt(d);f=mid(n);return sum(a*np.sin(2*pi*f*r*t)*np.exp(-t*q) for a,r,q in((1,1,4),(.5,2.76,7),(.25,5.4,11)))*np.minimum(1,t/.002)
def whoosh():
    t=tt(.4);x=rg.normal(size=len(t));y=np.convolve(x,np.ones(12)/12,'same');return y*np.sin(pi*t/.4)**2
def puff():t=tt(.07);return np.diff(rg.normal(size=len(t)),prepend=0)*np.exp(-t*70)
def sanfona(n,d):
    t=tt(d);f=mid(n);vb=1+.004*np.sin(2*pi*5.5*t);return sum(np.sin(2*pi*f*k*q*np.cumsum(vb)/S)/k**1.25 for k in range(1,8) for q in(1,1.006))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.06)*.4
def fecha(gm=.32,gf=.4):
    vo=np.zeros(N)
    for n,v in V.items():
        a,r=sf.read(f"vo_{NN}/{n}.wav");a=resample_poly(a,S,r);add(vo,v["t"],a*.16/np.sqrt((a[abs(a)>.02]**2).mean()))
    e=np.convolve(abs(vo),np.ones(9600)/9600,"same");q=np.clip(e/.04,0,1);m=vo+mus*gm*(1-.55*q)+fx*gf*(1-.3*q)
    m=np.tanh(m*1.2);k=int(.3*S);m[-k:]*=np.linspace(1,0,k);w=wave.open(f"mix_{NN}.wav","wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes((m/abs(m).max()*.95*32767).astype("<i2").tobytes());w.close()
