import numpy as np,subprocess
from numpy import pi
S=48000;D=22.8;N=int(S*D);mus=np.zeros(N);fx=np.zeros(N);vo=np.zeros(N);rg=np.random.default_rng(1)
def add(b,t,x,g=1):
    i=int(t*S);x=x[:N-i];b[i:i+len(x)]+=g*x
def tt(d):return np.arange(int(d*S))/S
def pluck(f,d=.45):
    t=tt(d);return sum(np.sin(2*pi*f*k*t)*np.exp(-t*(7+4*k))/k**1.3 for k in range(1,6))*np.minimum(1,t/.003)
def mid(n):return 440*2**((n-69)/12)
def kick():t=tt(.22);return np.sin(2*pi*(50*t+ 70*(1-np.exp(-t*30))/30*1.5))*np.exp(-t*16)
def hat(d=.05):t=tt(d);x=rg.normal(size=len(t));return np.diff(x,prepend=0)*np.exp(-t*90)
def snap():t=tt(.14);return np.diff(rg.normal(size=len(t)),prepend=0)*np.exp(-t*38)*.6+np.sin(2*pi*210*t)*np.exp(-t*40)*.4
CH=[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]];beat=.45
def loop(a,b):
    n=0;t=a
    while t<b-.05:
        c=CH[(n//8)%4];s=n%8
        if s in(0,3,6):add(mus,t,pluck(mid(c[0]-12),.5),.5)
        for j in([0,1,2],[3],[1,2],[2,3],[0,1,3],[2],[1,2,3],[3])[s]:add(mus,t+j*.008,pluck(mid(c[j]+12)),.17)
        if s%4==0:add(mus,t,kick(),.55)
        if s%4==2:add(mus,t,snap(),.22)
        add(mus,t,hat(),.09 if s%2 else .05);n+=1;t=a+n*beat/2
loop(0,6.55);loop(12.7,22.1)
for i,n in enumerate([72,76,79,84]):add(mus,22.1+i*.05,pluck(mid(n),.9),.25)
# suspense
t=tt(5.0);dr=(np.sin(2*pi*65.4*t)+.6*np.sin(2*pi*77.8*t)+.3*np.sin(2*pi*92.5*t))*(.6+.4*np.sin(2*pi*3*t))
add(mus,6.9,dr*np.minimum(1,t/.8)*np.minimum(1,(5-t)/.1).clip(0,1),.13)
for i in range(10):add(mus,7.0+i*.47,pluck(mid(48 if i%2 else 49),.2),.35)
def sweep(a,b,d,noise=0):
    t=tt(d);f=a*(b/a)**(t/d);ph=2*pi*np.cumsum(f)/S;e=np.sin(pi*t/d);return (np.sin(ph)*(1-noise)+noise*rg.normal(size=len(t))*.35)*e
def pop():return sweep(300,900,.09)
def thud():t=tt(.35);return np.sin(2*pi*70*t+3*np.exp(-t*30))*np.exp(-t*13)+rg.normal(size=len(t))*.25*np.exp(-t*50)
def bell(n,d=1.1):t=tt(d);f=mid(n);return sum(a*np.sin(2*pi*f*r*t)*np.exp(-t*q) for a,r,q in((1,1,4),(.5,2.76,7),(.25,5.4,11)))*np.minimum(1,t/.002)
def whoosh():
    t=tt(.4);x=rg.normal(size=len(t));y=np.convolve(x,np.ones(12)/12,'same');return y*np.sin(pi*t/.4)**2
add(fx,.95,sweep(900,250,.35),.12);add(fx,1.3,thud(),.55)
for x in(3.0,9.2,12.7,16.6,19.6):add(fx,x-.2,whoosh(),.6)
add(fx,3.95,pop(),.4)
for i,n in enumerate([72,76,79,84,88]):add(fx,4.0+i*.07,bell(n,.7),.1)
for i in range(3):add(fx,4.05+i*.06,rg.normal(size=int(.12*S))*np.exp(-tt(.12)*40),.12)
# scratch stop
q=tt(.3);add(fx,6.5,np.sin(2*pi*np.cumsum(500+450*np.sin(2*pi*7*q))/S)*.5*np.exp(-q*4)+rg.normal(size=len(q))*.25*np.exp(-q*6),.4)
add(fx,8.05,pop(),.4);add(fx,9.35,pop(),.3)
for n in(36,42,48,51):add(fx,11.68,pluck(mid(n),1.2),.3)
add(fx,11.68,thud(),.8)
add(fx,15.85,whoosh(),.4);add(fx,14.9,pop(),.35)
add(fx,17.35,bell(91,1.6),.16);add(fx,17.45,bell(96,1.6),.12);add(fx,18.1,pop(),.3)
add(fx,20.05,pop(),.4);add(fx,21.4,bell(88,1.2),.12)
for i,at in enumerate([.4,3.1,6.75,9.3,12.75,16.75,19.75],1):
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f"vo/{i}.mp3","-ac","1","-ar",str(S),"-f","f32le","-"],capture_output=True).stdout,np.float32)
    r=np.sqrt((a[abs(a)>.02]**2).mean());add(vo,at,a*.16/r)
e=np.convolve(abs(vo),np.ones(9600)/9600,'same');duck=1-.55*np.clip(e/.04,0,1)
m=vo+mus*.32*duck+fx*.4*(1-.3*np.clip(e/.04,0,1))
m=np.tanh(m*1.2);m[-int(.3*S):]*=np.linspace(1,0,int(.3*S))
import wave
w=wave.open("mix.wav","wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(S);w.writeframes((m/abs(m).max()*.95*32767).astype("<i2").tobytes())
