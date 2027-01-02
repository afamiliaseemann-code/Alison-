from som3d import *
# valsinha de cafe (composta aqui): baixo + dois acordes, sanfona na melodia
A=[[57,60,64],[50,57,65],[52,56,62],[57,60,64]];M=[76,74,72,77,76,74,71,72];b=.34
def valsa(a,z):
    n=0;t=a
    while t<z-.05:
        c=A[(n//6)%4];k=n%3
        if k==0:add(mus,t,pluck(mid(c[0]-12),.6),.6)
        else:[add(mus,t+j*.006,pluck(mid(x+12),.25),.13) for j,x in enumerate(c)]
        if k==0:add(mus,t,sanfona(M[(n//3)%8],min(b*2.6,z-t)),.1)
        add(mus,t,hat(),.05);n+=1;t=a+n*b
valsa(0,t0("q5")-.1);valsa(t0("q6"),t0("r7")-.25);valsa(t0("q9")-.1,D)
add(fx,0,bell(76,1.2),.2)
for i,n in enumerate(["r1","r2","r3","r4"]):add(fx,t0(n)-.1,whoosh(),.6);add(fx,t0(n),pop(),.4);add(fx,t0(n)+.1,bell(79+2*i,.6),.13)
for n in["q2","q3","q4"]:add(fx,t0(n)-.12,whoosh(),.5)
add(fx,t0("q5")-.1,thud(),.7);add(fx,t0("q5")-.08,sweep(700,240,.5),.25)
for i,k in enumerate([0,2,3,4,5,7]):add(fx,t0("r6")+V["r6"]["w"][k][1],pop(),.35)
for i in range(9):add(mus,t0("r7")-.2+i*.34,pluck(mid([45,46][i%2]),.25),.45);add(fx,t0("r7")-.2+i*.34,sweep(300,520,.12),.1)
add(fx,t0("q7")-.15,thud(),.8)
for i in range(10):add(fx,t0("q7")-.05+i*.07,puff(),.45)
add(fx,t0("q7"),sweep(900,160,.7),.22)
for i,n in enumerate([72,76,79,84,88]):add(fx,t0("q9")-.05+i*.06,bell(n,.9),.1)
add(fx,t0("q9"),whoosh(),.6);add(fx,t0("q9")+.3,pop(),.35)
for i,n in enumerate([69,72,76,81]):add(mus,D-.75+i*.05,pluck(mid(n),.7),.25)
fecha()
