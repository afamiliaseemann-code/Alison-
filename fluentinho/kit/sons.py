import numpy as np
from numpy import pi
S=48000;rg=np.random.default_rng(1)
def add(b,t,x,g=1):
    i=int(t*S);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=g*x
def tt(d):return np.arange(int(d*S))/S
def pluck(f,d=.45):
    t=tt(d);return sum(np.sin(2*pi*f*k*t)*np.exp(-t*(7+4*k))/k**1.3 for k in range(1,6))*np.minimum(1,t/.003)
def mid(n):return 440*2**((n-69)/12)
def kick():t=tt(.22);return np.sin(2*pi*(50*t+ 70*(1-np.exp(-t*30))/30*1.5))*np.exp(-t*16)
def hat(d=.05):t=tt(d);x=rg.normal(size=len(t));return np.diff(x,prepend=0)*np.exp(-t*90)
def snap():t=tt(.14);return np.diff(rg.normal(size=len(t)),prepend=0)*np.exp(-t*38)*.6+np.sin(2*pi*210*t)*np.exp(-t*40)*.4
CH=[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]];beat=.45
def sweep(a,b,d,noise=0):
    t=tt(d);f=a*(b/a)**(t/d);ph=2*pi*np.cumsum(f)/S;e=np.sin(pi*t/d);return (np.sin(ph)*(1-noise)+noise*rg.normal(size=len(t))*.35)*e
def pop():return sweep(300,900,.09)
def thud():t=tt(.35);return np.sin(2*pi*70*t+3*np.exp(-t*30))*np.exp(-t*13)+rg.normal(size=len(t))*.25*np.exp(-t*50)
def bell(n,d=1.1):t=tt(d);f=mid(n);return sum(a*np.sin(2*pi*f*r*t)*np.exp(-t*q) for a,r,q in((1,1,4),(.5,2.76,7),(.25,5.4,11)))*np.minimum(1,t/.002)
def whoosh():
    t=tt(.4);x=rg.normal(size=len(t));y=np.convolve(x,np.ones(12)/12,'same');return y*np.sin(pi*t/.4)**2
