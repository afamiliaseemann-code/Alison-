import {THREE,PI,cl,pr,lerp,io,out,back,rnd,P,mat,box,cyl,at,ct,pl,txt,neon,glow,blob,plant,slab,lingo,pose,base,mira,pilula,confete,soltaConfete,volume,nomeFala,legenda,quadro,S,R,cam,U} from './lib3d.js';
const LX=-3.2,CR=3.2,MX=46;let V; // Lingo, Croissant, mesa da minhoca
const esf=(r,c,o)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,36,26),mat(c,o));m.castShadow=m.receiveShadow=true;return m};
function croissant(x){const g=new THREE.Group(),b=new THREE.Group();g.add(b);b.position.y=.62;
 for(let i=-3;i<=3;i++){const a=i*.52,r=.66-.1*Math.abs(i)-(Math.abs(i)==3?.07:0),m=esf(r,i%2?'#d98a35':'#efae55',{roughness:.3});m.position.set(Math.sin(a)*.95,Math.cos(a)*.92-.18,-.03*Math.abs(i));m.scale.set(.66,1.06,.92);m.rotation.z=-a;b.add(m)}
 const oc=[];for(const s of[-1,1]){const e=esf(.235,'#fff',{roughness:.15});e.position.set(s*.25,1.0,.55);e.scale.z=.6;b.add(e);const p=esf(.115,'#171721',{roughness:.1});p.position.set(s*.23,.99,.67);p.scale.z=.5;b.add(p);const h=esf(.036,'#fff',{emissive:'#fff',emissiveIntensity:.7});h.position.set(s*.23+.04,1.04,.725);b.add(h);oc.push(e,p,h);
  const so=new THREE.Mesh(new THREE.CapsuleGeometry(.035,.2,6,12),mat('#4a2312'));so.position.set(s*.26,1.3,.55);so.rotation.z=PI/2+s*.18;b.add(so);
  const bi=new THREE.Mesh(new THREE.CapsuleGeometry(.062,.2,8,16),mat('#4a2312'));bi.position.set(s*.15,.71,.67);bi.rotation.z=PI/2-s*.35;b.add(bi);const pt=new THREE.Mesh(new THREE.TorusGeometry(.085,.032,10,20,PI*1.25),mat('#4a2312'));pt.position.set(s*.32,.72,.63);pt.rotation.z=s>0?-PI*.9:-PI*.35;b.add(pt);
  const br=new THREE.Mesh(new THREE.CapsuleGeometry(.065,.42,6,12),mat('#3b1a10'));br.position.set(s*1.02,.25,.1);br.rotation.z=s*.75;b.add(br);const lu=esf(.17,'#fff');lu.position.set(s*1.24,.06,.16);b.add(lu);(g.m||(g.m=[])).push(lu,br);
  const pe=new THREE.Mesh(new THREE.CapsuleGeometry(.07,.42,6,12),mat('#3b1a10'));pe.position.set(s*.25,.36,0);g.add(pe);const sa=box(.34,.2,.5,'#d2324a',.09);sa.position.set(s*.27,.1,.08);g.add(sa)}
 const n=esf(.12,'#f7c373');n.position.set(0,.85,.72);b.add(n);
 const bo=esf(.17,'#5b1020',{roughness:.6});bo.position.set(0,.5,.6);bo.scale.set(1,.2,.35);b.add(bo);
 const bn=new THREE.Group();const d=esf(.62,'#2f49c9',{roughness:.8});d.scale.set(1,.3,.85);bn.add(d);const ca=cyl(.035,.03,.17,'#2f49c9');ca.position.y=.24;bn.add(ca);bn.position.set(.12,1.46,0);bn.rotation.z=-.2;b.add(bn);
 const sh=blob(2.3,1);at(sh,x,.215,0);g.b=b;g.bo=bo;g.bn=bn;g.oc=oc;g.position.set(x,.2,0);S.add(g);return g}
function ceu(x,w){at(pl(w,20,ct(2000,1100,g=>{const r=g.createLinearGradient(0,0,0,1100);r.addColorStop(0,'#0d1045');r.addColorStop(.5,'#35269a');r.addColorStop(.75,'#a04abf');r.addColorStop(1,'#f08a9a');g.fillStyle=r;g.fillRect(0,0,2000,1100);
  for(let i=0;i<240;i++){g.globalAlpha=.3+.7*rnd(i);g.fillStyle='#fff';g.beginPath();g.arc(rnd(i*3)*2000,rnd(i*7)*600,1+1.8*rnd(i*9),0,7);g.fill()}g.globalAlpha=1;
  for(let i=0;i<34;i++){const h=110+100*rnd(i*5),X=i*60;g.fillStyle=i%2?'#241b6b':'#2b2080';g.fillRect(X,900-h,58,h+200);g.fillStyle='#1a1450';g.beginPath();g.moveTo(X-3,900-h);g.lineTo(X+10,872-h);g.lineTo(X+48,872-h);g.lineTo(X+61,900-h);g.fill();for(let k=0;k<6;k++)for(let j=0;j<3;j++)if(rnd(i*31+k*5+j)>.45){g.fillStyle=rnd(i+k+j)>.3?'#ffd879':'#ff9a6a';g.fillRect(X+8+j*17,912-h+k*30,9,16)}}}),{transparent:false}),x,5.6,-11)}
function torre(x,h){const w=h*.46;at(glow(w*2.2,h*1.35,'#ffb347',.35),x,h*.45,-9.3);at(pl(w,h,ct(460,1000,g=>{g.shadowColor='#ffb347';g.shadowBlur=22;g.strokeStyle='#ffd879';g.lineCap='round';const X=(y)=>18+190*Math.pow(y/960,2.3);
  for(const s of[-1,1]){g.lineWidth=9;g.beginPath();for(let y=40;y<=970;y+=10)g.lineTo(230+s*X(y),y);g.stroke();g.beginPath();for(let y=640;y<=970;y+=10)g.lineTo(230+s*(X(y)-62*(y-600)/370-10),y);g.stroke()}
  g.lineWidth=4;for(let y=90;y<960;y+=34){const a=X(y),b=X(y+34);if(y<640){g.beginPath();g.moveTo(230-a,y);g.lineTo(230+b,y+34);g.moveTo(230+a,y);g.lineTo(230-b,y+34);g.stroke()}else for(const s of[-1,1]){const c=62*(y-600)/370+10;g.beginPath();g.moveTo(230+s*a,y);g.lineTo(230+s*(b-c),y+34);g.moveTo(230+s*(a-c),y);g.lineTo(230+s*b,y+34);g.stroke()}}
  g.lineWidth=16;for(const y of[330,640]){g.beginPath();g.moveTo(230-X(y)-14,y);g.lineTo(230+X(y)+14,y);g.stroke()}g.lineWidth=8;g.beginPath();g.arc(230,970,118,PI*1.08,PI*1.92);g.stroke();g.beginPath();g.moveTo(230,45);g.lineTo(230,8);g.stroke()})),x,h*.5-.3,-9.2)}
function varal(x,y,z,w){for(let i=0;i<9;i++){const k=i/8-.5,X=x+k*w,Y=y+2.2*k*k*1.6,c=[P.am,P.rosa,P.menta,'#9fd0ff'][i%4];const m=esf(.11,c,{emissive:c,emissiveIntensity:1.5});m.castShadow=false;at(m,X,Y,z);at(glow(.9,.9,c,.5),X,Y,z+.1)}
 const C=new THREE.CatmullRomCurve3([...Array(9)].map((_,i)=>{const k=i/8-.5;return new THREE.Vector3(x+k*w,y+.12+3.5*k*k,z)}));S.add(new THREE.Mesh(new THREE.TubeGeometry(C,40,.02,6),mat('#171721')))}
function cafe(x,cor){ // fachada do cafe: toldo listrado, vitrine, lampiao
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(40,24),new THREE.MeshStandardMaterial({roughness:.4,metalness:.1,map:(()=>{const t=ct(512,512,g=>{g.fillStyle='#2f2a7a';g.fillRect(0,0,512,512);for(let r=0;r<8;r++)for(let c=0;c<9;c++){g.fillStyle=['#413aa0','#3a3492','#4841ac'][(r*5+c*3)%3];g.beginPath();g.roundRect(c*64-(r%2)*32+3,r*64+3,58,58,14);g.fill()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(14,8);return t})()}));return fl}
function poste(x,z){at(cyl(.07,.1,3.6,'#24205e'),x,1.8,z);at(cyl(.24,.3,.14,'#24205e'),x,.07,z);const l=esf(.26,'#fff2c0',{emissive:'#ffcf6b',emissiveIntensity:1.4});at(l,x,3.8,z);at(glow(2.8,2.8,'#ffc35a',.55),x,3.8,z+.2);at(cyl(.06,.28,.16,'#24205e'),x,4.1,z)}
function podio(x,c){at(cyl(1.35,1.45,.2,P.roxo),x,.1,0);at(cyl(1.47,1.47,.06,c,{emissive:c,emissiveIntensity:1}),x,.05,0)}
function mesinha(x,z){at(cyl(.62,.62,.09,'#fff'),x,1.0,z);at(cyl(.06,.06,1,'#24205e'),x,.5,z);at(cyl(.32,.36,.07,'#24205e'),x,.04,z);at(cyl(.15,.1,.2,P.rosa),x-.18,1.14,z);at(cyl(.2,.2,.03,'#fff'),x-.18,1.05,z)}
function copo(x,y,z,s=1){const g=new THREE.Group();const v=new THREE.Mesh(new THREE.CylinderGeometry(.42,.32,.95,40,1,true),new THREE.MeshStandardMaterial({color:'#4dffa0',transparent:true,opacity:.5,roughness:.08,metalness:.1,side:2,emissive:'#0fae5a',emissiveIntensity:.35}));v.position.y=.48;g.add(v);const l=cyl(.36,.31,.55,'#25d978',{emissive:'#11a651',emissiveIntensity:.35});l.position.y=.32;g.add(l);const a=new THREE.Mesh(new THREE.TorusGeometry(.42,.03,10,40),mat('#d6ffe6'));a.rotation.x=PI/2;a.position.y=.955;g.add(a);const b=cyl(.33,.33,.06,'#bfffd8');b.position.y=.03;g.add(b);
 const cn=cyl(.035,.035,1.15,P.rosa);cn.position.set(.13,.75,0);cn.rotation.z=-.22;g.add(cn);g.scale.setScalar(s);at(g,x,y,z);return g}
function minhoca(s=1){const g=new THREE.Group();g.n=[...Array(8)].map((_,i)=>{const m=esf(.235-.012*i,i%2?'#36c96a':'#5be88a',{roughness:.3});g.add(m);return m});const f=new THREE.Group();for(const k of[-1,1]){const e=esf(.1,'#fff',{roughness:.1});e.position.set(.1,.14,k*.1+.06);f.add(e);const p=esf(.05,'#171721');p.position.set(.16,.15,k*.1+.1);f.add(p)}const bo=new THREE.Mesh(new THREE.TorusGeometry(.07,.018,8,16,PI),mat('#171721'));bo.position.set(.12,-.02,.2);bo.rotation.z=PI;f.add(bo);const bn=esf(.19,'#d2324a',{roughness:.8});bn.scale.set(1,.32,1);bn.position.set(-.02,.24,.02);f.add(bn);g.add(f);g.f=f;g.scale.setScalar(s);S.add(g);return g}
function anda(g,x,y,z,t){g.position.set(x,y,z);const o=.5+.5*Math.sin(t*5);g.n.forEach((m,i)=>{const k=i/7;m.position.set(-i*lerp(.26,.17,o),.22+.52*o*Math.sin(PI*k)**2,0)});g.f.position.copy(g.n[0].position);g.f.position.y+=.05}
async function init(){await base(['wave','thinknf','shock']);V=window.VO;
 ceu(0,40);ceu(MX,40);torre(1.9+CR-1.2,7.6);torre(LX+1.4,7.2);torre(MX+1.3,7.2);
 for(const x of[0,MX]){const f=cafe(x);f.rotation.x=-PI/2;f.receiveShadow=true;at(f,x,0,0)}
 for(const x of[LX,CR]){podio(x,x==LX?P.menta:P.rosa);varal(x,4.35,-3,7)}varal(MX,4.5,-3,7);
 poste(LX-2,-2.4);poste(CR-2.1,-2.6);poste(MX-2,-2.6);mesinha(LX+1.95,-2.2);mesinha(CR+2,-2.3);plant(LX-1.7,-3.4);plant(CR+1.2,-4);plant(MX+2.2,-2.6);
 U.l=lingo();U.c=croissant(CR);
 U.tit=slab(3.05,'VERDE?','EM FRANCÊS','#5be88a');
 const W=[['r1','VERT','VERDE','#5be88a'],['r2','VERRE','COPO','#8fd8ff'],['r3','VER','MINHOCA','#ff9cc6'],['r4','VERS','NA DIREÇÃO DE',P.am]];
 U.w=W.map(([n,a,b,c])=>({n,g:slab(2.75,a,b,c)}));
 U.mini=W.map(([n,a,b,c])=>slab(1.5,a,null,c));
 U.som=pilula(2.3,'SOM: “VÉR”',P.preto,P.am);
 // objetos das respostas
 U.tinta=new THREE.Group();{const b=cyl(.42,.42,.62,'#d9dcff');b.position.y=.31;U.tinta.add(b);const l=cyl(.38,.38,.06,'#2fdc7c',{emissive:'#13a552',emissiveIntensity:.5});l.position.y=.62;U.tinta.add(l);for(const [a,h] of[[.1,.42],[.65,.25],[-.5,.33]]){const d=new THREE.Mesh(new THREE.CapsuleGeometry(.07,h,6,12),mat('#2fdc7c'));d.position.set(Math.sin(a)*.42,.58-h/2,Math.cos(a)*.42);U.tinta.add(d)}S.add(U.tinta)}
 U.co=copo(0,0,0,.95);U.mi=minhoca(.85);
 U.se=new THREE.Group();{const sh=new THREE.Shape();sh.moveTo(-.6,-.16);sh.lineTo(.1,-.16);sh.lineTo(.1,-.42);sh.lineTo(.65,0);sh.lineTo(.1,.42);sh.lineTo(.1,.16);sh.lineTo(-.6,.16);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.16,bevelSize:.05,bevelThickness:.05,bevelSegments:4}),mat(P.am,{emissive:'#b88a00',emissiveIntensity:.35}));m.castShadow=true;U.se.add(m);S.add(U.se)}
 // mesa da frase final
 at(box(5.4,.26,2.3,'#fff',.1),MX,.9,0);at(box(5.1,.9,1.9,P.roxo,.12),MX,.42,0);for(let i=0;i<9;i++)at(box(.3,.16,2.36,i%2?P.rosa:'#fff',.05),MX-2.4+i*.6,.9,0);
 U.cf=copo(MX+1.3,1.03,.1,1.15);U.mf=minhoca(.86);
 const F=[['LE VER','a minhoca',1.72,'#ff9cc6'],['VERT','verde',1.3,'#5be88a'],['VA','vai',.82,'#fff'],['VERS','na direção de',1.5,P.am],['LE VERRE','o copo',1.9,'#8fd8ff'],['VERT','verde',1.3,'#5be88a']];
 U.fr=F.map(([a,b,w,c])=>slab(w,a,b.toUpperCase(),c));
 const letra=(t,c,w)=>pl(w,1,ct(Math.round(w*400),400,g=>{const z=300;g.font=`700 ${z}px F`;const k=Math.min(z,z*(w*400-80)/g.measureText(t).width);g.shadowColor=c;for(const b of[60,26,0]){g.shadowBlur=b;txt(g,t,w*200,210,k,b?c:'#fff');}g.shadowBlur=0;g.globalAlpha=.45;txt(g,t,w*200,210,k,c)}));const pl2=(w,n)=>{const g=new THREE.Group();g.add(box(w,1.15,.14,'#171740',.2));n.position.z=.12;g.add(n);g.n=n;at(g,LX,3.95,-.4);return g};U.neon=pl2(2.5,letra('TILT!','#ff6f9f',2.3));U.n2=pl2(3.5,letra('É TUDO “VÉR”!','#5dffc0',3.3));U.at=pilula(3.1,'MANDA PRA QUEM FAZ FRANCÊS');U.at.scale.setScalar(.9);
 U.fum=[...Array(12)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.24,16,12),mat('#e6e0ff',{transparent:true}));S.add(m);return m});U.cfe=confete()}
const fim=n=>V[n].t+V[n].d;
// cortes: [instante, cena]
const cena=t=>{const c=[[0,'L'],[V.r1.t-.08,'C'],[V.q2.t-.1,'L'],[V.r2.t-.08,'C'],[V.q3.t-.1,'L'],[V.r3.t-.08,'C'],[V.q4.t-.1,'L'],[V.r4.t-.08,'C'],[V.q5.t-.12,'L'],[V.r6.t-.12,'C'],[V.r7.t-.3,'M'],[V.q7.t-.1,'L']];return c.findLast(x=>t>=x[0])};
function draw(t){const [t0,c]=cena(t),d=t-t0,fl=nomeFala(t)||'q1',v=volume(fl,t),zoom=.55*Math.exp(-d*9)+(-.12*Math.min(d,4));
 const X=c=='L'?LX:c=='C'?CR:MX,lento=c=='M';
 const sh=c=='L'&&fl=='q7'?.06*Math.exp(-d*2.5):0;
 mira({x:X+.25*Math.sin(t*.7),y:lento?3.1:2.6,z:(lento?10.2:9)+zoom,lx:X+sh*Math.sin(t*80),ly:lento?1.75:1.45,lz:0},t,(c=='L'?-1:1)*.03*Math.exp(-d*8));
 // Lingo
 let n='wave',y=.2,r=.05*Math.sin(t*5);if(fl=='q3'||fl=='r3'||fl=='q4')n='thinknf';if(fl=='q5'||fl=='q7')n='shock';if(fl=='q6')n=t<V.q6.t+V.q6.d*.28?'wave':'thinknf';if(fl=='r6'||fl=='r7')n='shock';
 const q=fl[0]=='q'?v:0,e=Math.exp(-d*7)*Math.cos(d*22);
 if(fl=='q9'){y=.2+.38*Math.abs(Math.sin((t-V.q9.t)*PI*1.7));r=.1*Math.sin(t*5)}else y+=.07*q;if(fl=='q7')r=.09*Math.sin(t*34)*Math.exp(-d*.8);
 pose(U.l,n,LX-.05,.1,{y,r,sx:1+.12*e-.03*q,sy:1-.12*e+.05*q});U.l.sh.position.y=.22;
 // Croissant: boca acompanha o volume
 const k=fl[0]=='r'?v:0,cr=U.c;cr.bo.scale.set(1-.25*k,.16+.95*k,.35);cr.b.position.y=.62+.05*k+.015*Math.sin(t*4);cr.b.rotation.z=.05*Math.sin(t*(k>0?9:2.4));cr.scale.setScalar(fl=='r6'?.76:1);cr.b.scale.set(1+.02*Math.sin(t*4),1-.02*Math.sin(t*4)+.03*k,1);cr.bn.position.y=1.46+.1*k;cr.bn.rotation.z=-.2-.08*k;
 const pisca=(t%2.3)>2.2?.12:1;cr.oc.forEach((m,i)=>m.scale.y=(i%3==0?1:1)*pisca);cr.m.forEach((m,i)=>{if(i%2==0)m.position.y=.06+.14*k+.04*Math.sin(t*6+i)});
 // titulo do gancho
 U.tit.visible=t<V.r1.t;if(U.tit.visible){const p=t<.01?1:1;U.tit.position.set(LX,3.45+.04*Math.sin(t*3),0);U.tit.rotation.set(0,.06*Math.sin(t*2),-.03);U.tit.scale.setScalar(p*(1+.05*Math.exp(-t*6)*Math.cos(t*20)));U.tit.gl.material.opacity=.3}
 // palavra da resposta + objeto
 const ob={r1:U.tinta,r2:U.co,r3:U.mi,r4:U.se};
 U.w.forEach(({n,g})=>{const on=c=='C'&&fl==n;g.visible=on;const o=ob[n];o.visible=on;if(!on)return;const p=back(pr(t,V[n].t-.02,.3));g.position.set(CR,3.5+1.6*(1-p),.1);g.rotation.set(-.5*(1-p),.05*Math.sin(t*3),.03);g.scale.setScalar(.6+.4*cl(p)+.04*v);g.gl.material.opacity=.25+.5*v;
  const z=1.05,po=back(pr(t,V[n].t+.06,.3));if(n=='r3')anda(o,CR+1.15,.25,z,t*1.6);else o.position.set(CR+(n=='r4'?.72:1.02),n=='r4'?.75:.22,z);o.scale.setScalar(Math.max(.01,po)*(n=='r3'?.72:n=='r4'?.8:.85));if(n!='r3')o.rotation.y=n=='r4'?.25*Math.sin(t*7):.3*Math.sin(t*4)});
 // coleção de palavras com o mesmo som, acima do Lingo
 const ok=['r1','r2','r3','r4'];U.mini.forEach((g,i)=>{const on=c=='L'&&t>fim(ok[i])&&t<V.q7.t-.2&&fl!='q1';g.visible=on;if(!on)return;const a=t>V.q5.t-.1,p=i==ok.filter(n=>t>fim(n)).length-1&&!a?back(pr(t,t0,.3)):1,pul=a&&fl=='q5'?.1*Math.max(0,Math.sin((t-V.q5.t)*12-i*1.3)):0;
  g.position.set(LX+(i%2?.84:-.84),(i<2?3.72:2.86)+.02*Math.sin(t*3+i),-.1+pul);g.rotation.set(0,0,[-.03,.04,.03,-.04][i]);g.scale.setScalar(Math.max(.01,p)*(1+pul));g.gl.material.opacity=.1+pul*4});
 U.som.visible=c=='C'&&ok.includes(fl);if(U.som.visible){U.som.position.set(CR,2.86,.15);U.som.scale.setScalar(.86*(back(pr(t,V[fl].t+.1,.25))||.01))}
 // frase final: rapida com o Croissant, devagar com a minhoca
 const f=c=='M'?'r7':c=='C'&&fl=='r6'?'r6':0;const ws=[0,2,3,4,5,7],W=V.r7.w,pos=[[-.86,3.95],[.92,3.95],[-1.27,3.02],[-.02,3.02],[-.72,2.09],[1.03,2.09]];
 U.fr.forEach((g,i)=>{g.visible=!!f;if(!f)return;const T=V[f],a=T.t+T.w[ws[i]][1],b=i<5?T.t+T.w[ws[i+1]][1]:fim(f)+.1,on=t>=a-.03&&t<b,p=f=='r6'?back(pr(t,a-.05,.22)):1;g.visible=p>0;const s=f=='r6'?.86:.92;
  g.position.set(X+pos[i][0]*s,(f=='r6'?3.95+(pos[i][1]-3.95)*.86:4.62+(pos[i][1]-3.95)*.94)+.02*Math.sin(t*3+i),f=='r6'?(i>3?.95:.2):.1+(on?.25:0));g.rotation.z=[.02,-.03,.03,-.02,.02,-.02][i];g.scale.setScalar(s*Math.max(.01,p)*(on?1.07:1));g.gl.material.opacity=on?.6:.06});
 if(f=='r6')U.fr.forEach((g,i)=>{g.position.y=3.98-[0,0,.69,.69,1.38,1.38][i];g.position.z=.1;g.scale.multiplyScalar(.84);g.position.x=CR+pos[i][0]*.79});
 if(c=='M'){const k=pr(t,t0,V.r7.d+.55);anda(U.mf,MX+lerp(-.75,.5,k),1.05,.25,t*1.5);U.cf.rotation.z=.06*Math.sin(t*10)*pr(k,.85,.1);U.mf.visible=true}else U.mf.visible=false;
 // pane do Lingo
 const b=t-V.q7.t;U.neon.visible=b>-.1&&fl=='q7';U.neon.n.material.opacity=rnd(Math.floor(t*20))>.3?1:.25;U.neon.rotation.z=.05*Math.sin(t*30)*Math.exp(-Math.max(0,b)*2);
 U.fum.forEach((m,i)=>{m.visible=b>0&&b<2.2;if(!m.visible)return;const k=(b*.9+i/12)%1;m.position.set(LX+(rnd(i)-.5)*1.3+.2*Math.sin(t*3+i),2.35+1.3*k,-.25+.4*rnd(i*3));m.scale.setScalar(.4+1.3*k);m.material.opacity=.75*(1-k)*pr(b,0,.2)*(1-pr(b,1.6,.6))});
 const z=t-V.q9.t;U.n2.visible=z>-.05&&fl=='q9';U.at.visible=z>.3&&fl=='q9';U.n2.scale.setScalar(.92+.02*Math.sin(t*7));U.at.position.set(LX,3.05,.2);U.at.scale.setScalar(.94*(back(pr(z,.3,.35))||.01));soltaConfete(U.cfe,fl=='q9'?z:-1,LX);
 R.render(S,cam)}
window.render=(t,nocap)=>{quadro(draw,t);legenda(t,nocap,{},['r1','r2','r3','r4','r6','r7'])};
window.ready=init();
