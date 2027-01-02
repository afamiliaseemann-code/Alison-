import numpy as np,subprocess
from numpy import pi
S=48000;D=23.8;N=int(S*D);mus=np.zeros(N);fx=np.zeros(N);vo=np.zeros(N);rg=np.random.default_rng(1)
def add(b,t,x,g=1):
    i=int(t*S);x=x[:N-i];b[i:i+len(x)]+=g*x
def tt(d):return np.arange(int(d*S))/S
def pluck(f,d=.45):
    t=tt(d);return sum(np.sin(2*pi*f*k*t)*np.exp(-t*(7+4*k))/k**1.3 for k in range(1,6))*np.minimum(1,t/.003)
def mid(n):return 440*2**((n-69)/12)
def kick():t=tt(.22);return np.sin(2*pi*(50*t+ 70*(1-np.exp(-t*30))/30*1.5))*np.exp(-t*16)
def hat(d=.05):t=tt(d);x=rg.normal(size=len(t));return np.diff(x,prepend=0)*np.exp(-t*90)
def snap():t=tt(.14);return np.diff(rg.normal(size=len(t)),prepend=0)*np.exp(-t*38)*.6+np.sin(2*pi*210*t)*np.exp(-t*40)*.4
CH=[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]];beat=.42
def loop(a,b):
    n=0;t=a
    while t<b-.05:
        c=CH[(n//8)%4];s=n%8
        if s in(0,3,6):add(mus,t,pluck(mid(c[0]-12),.5),.5)
        for j in([0,1,2],[3],[1,2],[2,3],[0,1,3],[2],[1,2,3],[3])[s]:add(mus,t+j*.008,pluck(mid(c[j]+12)),.17)
        if s%4==0:add(mus,t,kick(),.55)
        if s%4==2:add(mus,t,snap(),.22)
        add(mus,t,hat(),.09 if s%2 else .05);n+=1;t=a+n*beat/2
loop(0,4.15);loop(4.5,12.15);loop(18.95,23.0)
for i,n in enumerate([72,76,79,84]):add(mus,23.0+i*.05,pluck(mid(n),.8),.25)
# suspense da mudanca de portao
t=tt(4.9);dr=(np.sin(2*pi*65.4*t)+.6*np.sin(2*pi*77.8*t))*(.6+.4*np.sin(2*pi*3*t))
add(mus,14.1,dr*np.minimum(1,t/.8)*np.minimum(1,(4.9-t)/.1).clip(0,1),.12)
for i in range(5):add(mus,14.1+i*.42,pluck(mid(48 if i%2 else 49),.2),.35)
def sweep(a,b,d,noise=0):
    t=tt(d);f=a*(b/a)**(t/d);ph=2*pi*np.cumsum(f)/S;e=np.sin(pi*t/d);return (np.sin(ph)*(1-noise)+noise*rg.normal(size=len(t))*.35)*e
def pop():return sweep(300,900,.09)
def thud():t=tt(.35);return np.sin(2*pi*70*t+3*np.exp(-t*30))*np.exp(-t*13)+rg.normal(size=len(t))*.25*np.exp(-t*50)
def bell(n,d=1.1):t=tt(d);f=mid(n);return sum(a*np.sin(2*pi*f*r*t)*np.exp(-t*q) for a,r,q in((1,1,4),(.5,2.76,7),(.25,5.4,11)))*np.minimum(1,t/.002)
def whoosh():
    t=tt(.4);x=rg.normal(size=len(t));y=np.convolve(x,np.ones(12)/12,'same');return y*np.sin(pi*t/.4)**2
def puff():t=tt(.07);return np.diff(rg.normal(size=len(t)),prepend=0)*np.exp(-t*70)
add(fx,0,bell(76,1.5),.22);add(fx,.02,thud(),.3)
for i in range(18):add(fx,1.62+i*.139,thud()[:4000]*np.linspace(1,0,4000),.16)      # passos correndo
for x in(4.1,12.12,18.72):add(fx,x-.05,whoosh(),.9)
for x in(4.71,5.19,5.51,19.08,19.52,19.72):add(fx,x+.14,thud(),.38);add(fx,x,pop(),.35)
add(fx,10.8,pop(),.4)
for x in(11,11.42,11.78):add(fx,x,bell(84,.4),.1)
for i in range(13):add(fx,12.98+i*.075,puff(),.5)                                     # painel girando
add(fx,13.93,thud(),.8)
for n in(36,42,48):add(fx,13.93,pluck(mid(n),1.1),.28)
for i in range(3):add(fx,16.2+i*.9,bell(79,.35),.16);add(fx,16.65+i*.9,bell(74,.25),.08)
add(fx,18.9,bell(88,1.2),.16);add(fx,18.98,bell(91,1.2),.12)
for i,n in enumerate([72,76,79,84,88]):add(fx,20.7+i*.06,bell(n,.9),.1)
add(fx,20.72,whoosh(),.6);add(fx,20.72,puff(),.8);add(fx,21.3,pop(),.35)
for f,at in[("1_gancho",.2),("2_gate12",4.55),("4_traducao",6.75),("3_suavez",9.0),("5_mudou",12.5),("6_gate8",19.0),("7_bordao",20.7)]:
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"vo01/{f}.mp3","-ac","1","-ar",str(S),"-f","f32le","-"],capture_output=True).stdout,np.float32)
    r=np.sqrt((a[abs(a)>.02]**2).mean());add(vo,at,a*.16/r)
e=np.convolve(abs(vo),np.ones(9600)/9600,'same');duck=1-.55*np.clip(e/.04,0,1)
m=vo+mus*.32*duck+fx*.4*(1-.3*np.clip(e/.04,0,1))
m=np.tanh(m*1.2);m[-int(.3*S):]*=np.linspace(1,0,int(.3*S))
import wave
w=wave.open("mix01.wav","wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes((m/abs(m).max()*.95*32767).astype("<i2").tobytes())
