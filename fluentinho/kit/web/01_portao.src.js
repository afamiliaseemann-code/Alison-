import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(t,a,d)=>cl((t-a)/d),lerp=(a,b,k)=>a+(b-a)*k;
const io=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,out=x=>1-(1-x)**3,back=x=>x<=0?0:x>=1?1:1+2.7*(x-1)**3+1.7*(x-1)**2;
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const P={roxo:'#7843FF',am:'#FFDC38',menta:'#36E6A5',preto:'#171721',branco:'#ffffff',rosa:'#ff5fa2',azul:'#3aa0ff',lar:'#ff8a3c'};
const A=0,B=40,CX=80; // posicao x de cada cenario
let R,S,cam,ctx,U={},tex={},ready;
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.45,metalness:0,...o});
const box=(w,h,d,c,r=.12,o)=>{const m=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01)),typeof c=='string'?mat(c,o):c);m.castShadow=m.receiveShadow=true;return m};
const cyl=(a,b,h,c,o)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,40),mat(c,o));m.castShadow=m.receiveShadow=true;return m};
const at=(m,x,y,z,p=S)=>{m.position.set(x,y,z);p.add(m);return m};
function ct(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.g=g;return t}
const pl=(w,h,t,o={})=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,...o}));
const txt=(g,s,x,y,size,col,w=700)=>{g.font=`${w} ${size}px F`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)};
// letreiro neon: nucleo claro + halo aditivo
function neon(lines,col,w,size=190){const W=1400,lh=size*1.05,H=Math.round(lines.length*lh+260);
 const t=ct(W,H,g=>{g.lineJoin='round';lines.forEach((s,i)=>{const y=130+lh*(i+.5);g.font=`600 ${size}px F`;g.textAlign='center';g.textBaseline='middle';
  for(const [b,a] of [[110,.5],[60,.6],[25,.8]]){g.shadowColor=col;g.shadowBlur=b;g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=12;g.strokeText(s,W/2,y)}
  g.globalAlpha=1;g.shadowBlur=12;g.strokeStyle=col;g.lineWidth=26;g.strokeText(s,W/2,y);g.shadowBlur=0;g.strokeStyle='#fffbe8';g.lineWidth=11;g.strokeText(s,W/2,y);g.globalCompositeOperation='destination-out';g.fillText(s,W/2,y);g.globalCompositeOperation='source-over';g.globalAlpha=.3;g.fillStyle=col;g.fillText(s,W/2,y);g.globalAlpha=1})});
 return pl(w,w*H/W,t,{blending:THREE.AdditiveBlending,depthWrite:false})}
const glowT=()=>tex.glow||(tex.glow=ct(256,256,g=>{const r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'#fff');r.addColorStop(.25,'#ffffff90');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,256,256)}));
const glow=(w,h,c,a)=>pl(w,h,glowT(),{color:c,opacity:a,blending:THREE.AdditiveBlending,depthWrite:false});
const shadowT=()=>tex.sh||(tex.sh=ct(256,256,g=>{const r=g.createRadialGradient(128,128,10,128,128,128);r.addColorStop(0,'#05051cd0');r.addColorStop(1,'#05051c00');g.fillStyle=r;g.fillRect(0,0,256,256)}));
const blob=(w,d)=>{const m=pl(w,d,shadowT(),{depthWrite:false});m.rotation.x=-PI/2;return m};
function plane3d(){const g=new THREE.Group(),w='#f4f1ff';const f=new THREE.Mesh(new THREE.CapsuleGeometry(.62,4.2,12,32),mat(w));f.rotation.z=PI/2;g.add(f);
 const s=box(4.6,.12,1.27,P.roxo,.05);s.position.y=-.16;g.add(s);
 for(let i=0;i<9;i++){const q=box(.2,.26,1.2,'#ffd879',.08,{emissive:'#ffc24a',emissiveIntensity:.9});q.position.set(-1.7+i*.42,.2,0);g.add(q)}
 const wing=box(1.1,.12,3.6,w,.06);wing.position.set(.1,-.25,1.3);wing.rotation.y=-.45;g.add(wing);
 const tail=box(.95,1.3,.16,P.am,.07);tail.position.set(-2.35,.85,0);tail.rotation.z=.35;g.add(tail);
 const e=cyl(.26,.22,.8,P.menta);e.rotation.z=PI/2;e.position.set(.35,-.5,1.35);g.add(e);
 const ck=box(.4,.24,.9,'#24265e',.08);ck.position.set(2.35,.24,0);g.add(ck);return g}
function plant(x,z){at(cyl(.3,.22,.5,P.am),x,.25,z);for(let i=0;i<6;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),mat('#23b985'));l.scale.set(.6,1.9,.5);l.position.set(x+Math.cos(i)*.2,.8+.12*(i%2),z+Math.sin(i)*.2);l.rotation.set(Math.sin(i)*.5,0,-Math.cos(i)*.55);l.castShadow=true;S.add(l)}}
function bench(x,z,c){for(let i=0;i<3;i++){at(box(.62,.2,.62,c,.09),x+i*.68,.48,z);at(box(.62,.72,.18,c,.09),x+i*.68,.88,z-.27)}at(box(2,.1,.16,'#8d93c9',.04),x+.68,.34,z);for(const d of[0,1.36])at(cyl(.05,.05,.34,'#8d93c9'),x+d,.17,z)}
function pylon(x,z,n,c){const g=new THREE.Group();const b=box(.95,1.15,.28,c,.14,{emissive:c,emissiveIntensity:.35});b.position.y=2.05;g.add(b);const s=cyl(.08,.08,1.6,'#aab0ea');s.position.y=.8;g.add(s);const f=cyl(.34,.38,.1,'#aab0ea');f.position.y=.05;g.add(f);
 const t=pl(.9,1.1,ct(180,220,q=>{txt(q,'PORTÃO',90,42,38,P.preto);txt(q,n,90,138,120,P.preto)}));t.position.set(0,2.05,.15);g.add(t);g.position.set(x,0,z);S.add(g);return g}
function hall(x,zb,zf,seed){ // salao: janelas ao fundo, piso, teto
 const len=zf-zb,zc=(zf+zb)/2;
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(14,len),new THREE.MeshStandardMaterial({roughness:.32,metalness:.15,map:(()=>{const t=ct(512,512,g=>{g.fillStyle='#3b3590';g.fillRect(0,0,512,512);g.fillStyle='#443da3';g.fillRect(0,0,256,256);g.fillRect(256,256,256,256)});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,len/2.8);return t})()}));
 fl.rotation.x=-PI/2;fl.receiveShadow=true;at(fl,x,0,zc);
 const sky=pl(34,20,ct(1700,1000,g=>{const r=g.createLinearGradient(0,0,0,1000);r.addColorStop(0,'#0d1045');r.addColorStop(.5,'#33248f');r.addColorStop(.72,'#8a3fb5');r.addColorStop(1,'#2a1a66');g.fillStyle=r;g.fillRect(0,0,1700,1000);
  for(let i=0;i<220;i++){g.globalAlpha=.3+.7*rnd(i+seed);g.fillStyle='#fff';g.beginPath();g.arc(rnd(i*3+seed)*1700,rnd(i*7)*560,1+1.8*rnd(i*9),0,7);g.fill()}
  for(let i=0;i<60;i++){const h=40+130*rnd(i*5+seed);g.globalAlpha=1;g.fillStyle=i%2?'#1c1658':'#241b6b';g.fillRect(i*29,760-h,27,h);for(let k=0;k<h/20;k++)if(rnd(i*31+k)>.5){g.fillStyle=rnd(i+k)>.5?'#ffd879':'#7fe8ff';g.fillRect(i*29+5+10*(k%2),768-h+k*18,6,8)}}
  g.fillStyle='#17134d';g.fillRect(0,760,1700,240)}),{transparent:false});at(sky,x,4.5,zb-7);
 // moldura
 for(const [w,h,px,py] of [[14,.9,0,.45],[14,1.1,0,6.9],[.34,6,-4.4,3.5],[.34,6,-1.47,3.5],[.34,6,1.47,3.5],[.34,6,4.4,3.5]])at(box(w,h,.5,'#4b44ad',.1),x+px,py,zb);
 const gl=at(pl(14,6,ct(64,64,g=>{const r=g.createLinearGradient(0,0,64,64);r.addColorStop(.3,'#fff0');r.addColorStop(.45,'#ffffff16');r.addColorStop(.6,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)})),x,3.5,zb+.05);
 for(const s of[-1,1]){at(box(.5,8,len,'#39328f',.1),x+s*3.6,4,zc)}
 for(let i=0,z=zf-3;z>zb+1;z-=5,i++){for(const s of[-1,1]){at(box(.7,7.4,.7,'#5650c4',.16),x+s*3.1,3.7,z);const c=[P.menta,P.rosa,P.am,P.azul][(i+(s>0?1:0))%4];at(box(.1,5.6,.1,c,.05,{emissive:c,emissiveIntensity:1.6}),x+s*2.73,3.4,z+.33);at(glow(1.5,7,c,.28),x+s*2.7,3.4,z+.4)}
  const l=at(box(4.2,.12,.5,'#fff',.05,{emissive:'#cfc4ff',emissiveIntensity:1.5}),x,7.1,z);at(glow(7,2,'#a58bff',.35),x,7,z+.3)}
 U.bok=U.bok||[];for(let i=0;i<26;i++){const c=[P.am,P.rosa,P.menta,'#9fb4ff'][i%4],b=at(glow(.14+.16*rnd(i),.14+.16*rnd(i),c,.55),x+(rnd(i+seed)-.5)*5,.6+rnd(i*2+seed)*5.5,zb+2+rnd(i*4)*9);U.bok.push([b,b.position.y,i])}
}
function slab(w,word,tr,c){const g=new THREE.Group();g.add(box(w,.86,.3,'#fff',.17));const f=box(w-.13,.73,.3,c,.13,{roughness:.35});f.position.z=.03;g.add(f);
 const W=Math.round(w*400),mk=(s,z)=>ct(W,344,q=>{if(tr!==null){txt(q,s,W/2,130,190,P.preto);txt(q,tr,W/2,272,66,'#171721d0',600)}else txt(q,s,W/2,182,230,P.preto)});
 const t=pl(w,.86,mk(word));t.position.z=.19;g.add(t);const gl=glow(w*1.7,2.1,c,0);gl.position.z=-.2;g.add(gl);g.gl=gl;S.add(g);return g}
function lingo(){const g=new THREE.Group();g.s={};for(const [n,u] of[['wave',.00259],['thinknf',.00184],['shock',.00181]]){const i=document.createElement('canvas'),im=tex[n].image;i.width=im.width/4|0;i.height=im.height/4|0;const q=i.getContext('2d');q.drawImage(im,0,0,i.width,i.height);const d=q.getImageData(0,0,i.width,i.height).data;let b=0,l=1e9,r=0;for(let y=0;y<i.height;y++)for(let x=0;x<i.width;x++)if(d[(y*i.width+x)*4+3]>128){b=y;l=Math.min(l,x);r=Math.max(r,x)}
  const w=im.width*u,h=im.height*u,m=pl(w,h,tex[n],{alphaTest:.02});m.position.set(-((l+r)/2/i.width-.5)*w*(n=='wave'?1:.9),h/2-(1-b/i.height)*h,0);m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tex[n],alphaTest:.5});m.castShadow=true;g.add(m);g.s[n]=m}
 g.sh=blob(2.3,.95);S.add(g.sh);S.add(g);return g}
function pose(g,n,x,z,{y=0,r=0,sx=1,sy=1}={}){for(const k in g.s)g.s[k].visible=k==n;g.position.set(x,y,z);g.rotation.z=r;g.scale.set(sx,sy,1);g.sh.position.set(x,.02,z);const k=1-.25*cl(y);g.sh.scale.set(k,k,1);g.sh.material.opacity=k}
function suitcase(){const g=new THREE.Group();const b=box(.95,1.2,.5,P.am,.18);b.position.y=.78;g.add(b);for(const x of[-.27,0,.27]){const s=box(.07,1.05,.54,'#e8b800',.03);s.position.set(x,.78,0);g.add(s)}
 for(const x of[-.2,.2]){const h=cyl(.035,.035,.8,'#d9dcff');h.position.set(x,1.7,0);g.add(h)}const t=box(.55,.12,.14,P.preto,.05);t.position.y=2.1;g.add(t);
 for(const x of[-.3,.3]){const w=cyl(.11,.11,.1,P.preto);w.rotation.x=PI/2;w.position.set(x,.11,.1);g.add(w)}
 const st=pl(.5,.5,ct(200,200,q=>{q.fillStyle=P.rosa;q.beginPath();q.arc(100,100,92,0,7);q.fill();txt(q,'OI!',100,106,90,'#fff')}));st.position.set(.14,.95,.3);st.rotation.z=-.2;g.add(st);S.add(g);return g}
// o recorte original corta a bochecha em linha reta: completa a curva
function cheek(im,[a,c,b]){const k=document.createElement('canvas');k.width=im.width;k.height=im.height;const g=k.getContext('2d');g.drawImage(im,0,0);
 const r=g.createLinearGradient(1040,470,1122,500);r.addColorStop(0,'#e8447a');r.addColorStop(.55,'#d3386c');r.addColorStop(1,'#a8264f');g.fillStyle=r;g.beginPath();g.moveTo(a[0]-7,a[1]-4);g.quadraticCurveTo(c[0],c[1],b[0]-8,b[1]+2);g.closePath();g.fill();return k}
async function init(){
 const c=document.getElementById('c');ctx=c.getContext('2d');
 R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=.92;
 S=new THREE.Scene();S.background=new THREE.Color('#14113f');S.fog=new THREE.Fog('#1d1760',14,46);
 const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.34;
 cam=new THREE.PerspectiveCamera(40,1080/1920,.1,120);
 await Promise.all(['600 20px F','700 20px F'].map(f=>document.fonts.load(f)));
 const L=new THREE.TextureLoader();
 await Promise.all(['wave','thinknf','shock','logo'].map(async n=>{const t=tex[n]=new THREE.Texture();const im=new Image();im.src=window.IMG[n];await im.decode();t.image=n=='shock'?cheek(im,[[1101,393],[1146,520],[1027,612]]):im;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true}));
 S.add(new THREE.HemisphereLight('#b9b4ff','#3a1f78',.9));
 const k=U.key=new THREE.DirectionalLight('#fff0dc',2.4);k.castShadow=true;k.shadow.mapSize.set(2048,2048);Object.assign(k.shadow.camera,{left:-5,right:5,top:7,bottom:-4,near:1,far:30});k.shadow.radius=6;k.shadow.bias=-.0006;k.shadow.normalBias=.03;S.add(k,k.target);
 U.rim=new THREE.PointLight(P.rosa,40,14);U.rim2=new THREE.PointLight('#4db8ff',40,14);S.add(U.rim,U.rim2);
 // A
 hall(A,-8,40,1);U.pa=at(plane3d(),A+.6,2.1,-12);U.pa.scale.setScalar(1.15);
 U.nA=at(neon(['ÚLTIMA','CHAMADA!'],'#ff4f8b',4.1,250),A,4.05,-1.2);
 bench(A-2.5,-4.2,P.menta);plant(A+2.3,-4.6);['9','10','11','9','10','11'].forEach((n,i)=>pylon(A+(i%2?1:-1)*1.8,3+i*4.4,n,[P.menta,P.am,P.rosa][i%3]));
 U.case=suitcase();U.l=lingo();
 U.puf=[...Array(8)].map((_,i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),mat('#d9d3ff',{transparent:true}));S.add(m);return m});
 // B
 hall(B,-8,12,40);U.pb=at(plane3d(),B-.5,2.1,-12);
 bench(B-2.5,-4.4,P.rosa);plant(B+2.35,-3);plant(B-2.35,-1.6);
 const pod=x=>{at(cyl(1.35,1.45,.2,P.roxo),x,.1,0);at(cyl(1.47,1.47,.06,P.menta,{emissive:P.menta,emissiveIntensity:1}),x,.05,0)};pod(B);pod(CX);
 const row=x=>[slab(2.75,"WHERE'S",'ONDE FICA',P.am),slab(1.62,'GATE','PORTÃO',P.menta),null];
 U.sb=row(B);U.sb[2]=slab(1.05,'12?','DOZE','#c9a8ff');U.sc=row(CX);U.sc[2]=slab(1.05,'8?','OITO','#ff9cc6');
 U.rep=new THREE.Group();{const b=box(1.95,.5,.18,P.roxo,.22);U.rep.add(b);const t=pl(1.95,.5,ct(780,200,q=>txt(q,'REPITA!',390,106,128,'#fff')));t.position.z=.1;U.rep.add(t);S.add(U.rep)}
 // C
 hall(CX,-8,12,90);U.pc=at(plane3d(),CX+.4,2.1,-12);plant(CX+2.35,-3.2);bench(CX-2.5,-4.4,P.azul);
 U.bd=new THREE.Group();U.bd.add(box(3.45,1.9,.35,'#fff',.22));{const b=box(3.3,1.75,.35,'#171731',.18);b.position.z=.03;U.bd.add(b)}
 U.bt=ct(1320,700,()=>{});const bt=pl(3.3,1.75,U.bt);bt.position.z=.215;U.bd.add(bt);S.add(U.bd);
 U.ct=ct(400,400,()=>{});U.cd=at(pl(.98,.98,U.ct),0,0,0);
 U.nC=at(neon(['BOA VIAGEM!'],'#36E6A5',3.75,215),CX,3.75,-.5);
 U.at=new THREE.Group();{const b=box(2.9,.5,.16,P.roxo,.24);U.at.add(b);const t=pl(2.9,.5,ct(1160,200,q=>txt(q,'@fluentinho.oficial',580,104,112,'#fff')));t.position.z=.09;U.at.add(t);S.add(U.at)}
 const g=new THREE.PlaneGeometry(.13,.2);U.conf=[...Array(110)].map((_,i)=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:[P.am,P.menta,P.rosa,P.roxo,'#fff',P.azul][i%6],side:2,toneMapped:false}));S.add(m);return m});
 // passe de embarque na mao
 U.pass=new THREE.Group();{const t=pl(.62,.34,ct(372,204,q=>{q.fillStyle='#fff';q.beginPath();q.roundRect(4,4,364,196,26);q.fill();q.fillStyle=P.roxo;q.beginPath();q.roundRect(4,4,364,62,[26,26,0,0]);q.fill();txt(q,'EMBARQUE',186,37,40,'#fff');txt(q,'PORTÃO ?',186,130,62,P.preto)}));U.pass.add(t);S.add(U.pass)}
}
const V1=.2,V2=4.55,V4=6.75,V3=9,V5=12.5,V6=19,V7=20.7;
const CAP=[[V1,1.36,[['Seu',.08],['voo',.24],['tá',.48],['fechando!',.64]]],[V1+1.36,.9,[['Como',0],['você',.24],['pergunta',.56]]],[V1+2.28,1.75,[['onde',0],['fica',.17],['o',.32],['portão',.44],['12?',.8]]],
[V2,2.15,[["Where's",.24],['gate',.72],['twelve?',1.04]],1],[V4,2.2,[['Onde',.13],['fica',.48],['o',.8],['portão',1],['12?',1.36]]],[V3,1.95,[['Agora',.16],['é',.48],['a',.53],['sua',.72],['vez!',1.2]]],
[V5,2.28,[['Ih,',.08],['mudou',.48],['pro',.88],['portão',1.08],['8!',1.44]]],[V5+2.29,1.5,[['E',0],['agora,',.08],['como',.79],['fica?',.95]]],[V6,1.65,[["Where's",.16],['gate',.6],['eight?',.8]],1],[V7,1.24,[['Mais',.24],['um',.56],['neurônio',.72]]],[V7+1.24,1.7,[['desbloqueado!',.04]]]];
function board(t){const g=U.bt.g,W=1320,H=700,f=pr(t,12.98,.95),ch=f>=1?'8':f<=0?'12':String([12,3,27,5,19,8][Math.min(5,f*6|0)]),ph=f>0&&f<1?Math.abs(Math.cos(f*6*PI)):1,c=f>=1?P.menta:P.am;
 g.clearRect(0,0,W,H);g.textBaseline='middle';g.font='600 74px F';g.textAlign='left';g.fillStyle='#b9b4ff';g.fillText('SEU VOO',70,86);g.textAlign='right';g.fillStyle=f>=1&&t%.5<.33?P.rosa:'#b9b4ff';g.fillText(f>=1?'MUDOU!':'LONDRES',W-70,86);
 g.textAlign='left';g.font='700 150px F';g.fillStyle='#fff';g.fillText('PORTÃO',70,400);
 g.fillStyle='#2b2b55';g.beginPath();g.roundRect(780,180,470,440,50);g.fill();g.save();g.beginPath();g.roundRect(780,180,470,440,50);g.clip();g.translate(1015,408);g.scale(1,Math.max(.06,ph));g.font='700 390px F';g.textAlign='center';g.fillStyle=c;g.fillText(ch,0,12);g.restore();g.fillStyle='#14142e';g.fillRect(780,396,470,9);U.bt.needsUpdate=true}
function count(t){const g=U.ct.g,k=(t-16.2)/2.7;g.clearRect(0,0,400,400);g.fillStyle=P.preto;g.beginPath();g.arc(200,200,180,0,7);g.fill();g.lineWidth=30;g.strokeStyle='#4a4788';g.beginPath();g.arc(200,200,160,0,7);g.stroke();g.strokeStyle=P.am;g.lineCap='round';g.beginPath();g.arc(200,200,160,-PI/2,-PI/2+2*PI*cl(1-k));g.stroke();txt(g,String(3-Math.min(2,Math.max(0,k*3|0))),200,212,220,'#fff');U.ct.needsUpdate=true}
function camera(t){ // alvo e distancia por cena, com chicote lateral entre elas
 const run=io(pr(t,1.5,.5))*0+Math.max(0,t-1.55),z=runZ(t);
 const a={x:A+.12*Math.sin(t*1.3),y:lerp(3.1,2.5,out(pr(t,1.3,.8))),z:z+lerp(9.9,7.4,io(pr(t,.9,1.2))),lx:A,ly:lerp(1.75,1.35,out(pr(t,1.3,.8))),lz:z};
 const b={x:B+.5*Math.sin((t-8)*.35),y:2.7,z:lerp(9.5,8.7,io(pr(t,4.6,7))),lx:B,ly:1.42,lz:0};
 const zi=io(pr(t,14.7,.6))*(1-io(pr(t,18.8,.35)));
 const c={x:CX-.45*Math.sin((t-16)*.3),y:2.7,z:9.1-.5*zi+.45*io(pr(t,20.5,.6)),lx:CX,ly:1.42,lz:0};
 const w1=io(pr(t,4.1,.42)),w2=io(pr(t,12.12,.42));const o=w2>=.5?c:w1>=.5?b:a;if(w1<1&&w1>0)o.lx+=w1<.5?26*w1*w1*w1:-26*(1-w1)**3;if(w2<1&&w2>0)o.lx+=w2<.5?26*w2**3:-26*(1-w2)**3;
 const sh=(t>13.9?Math.exp(-(t-13.93)*7):0)*.12;cam.position.set(o.x+sh*Math.sin(t*90),o.y+sh*Math.cos(t*77),o.z);cam.lookAt(o.lx+sh*Math.sin(t*90),o.ly,o.lz);
 cam.rotation.z+=.10*Math.sin(PI*w1)-.10*Math.sin(PI*w2)+.012*Math.sin(t*1.1);
 const X=w2>.5?CX:w1>.5?B:A,Z=w1>.5?0:z;U.key.position.set(X+3.2,8.5,Z+7);U.key.target.position.set(X,0,Z-1);U.rim.position.set(X-2.4,2.6,Z-1.6);U.rim2.position.set(X+2.4,3.4,Z-1.6);
}
function runZ(t){const d=Math.max(0,t-1.5);return d<.5?d*d*6.4:1.6+(d-.5)*6.4}
function draw(t){
 camera(t);const L=U.l,hop=f=>Math.abs(Math.sin(t*PI*f));
 for(const [b,y,i] of U.bok)b.position.y=y+.25*Math.sin(t*.8+i);
 U.pa.position.x=A+lerp(-1.6,1.2,t/4.5);U.pb.position.x=B+lerp(-1,1,(t-4)/9);U.pc.position.x=CX+lerp(-.8,.6,(t-12)/8)+5*pr(t,20.4,3.6)**2;U.pc.position.y=2.1+2.4*pr(t,21,3)**2;U.pc.rotation.z=.22*pr(t,21,1.4);
 // A
 const fl=t<.5?(rnd(Math.floor(t*24))>.35||t>.36?1:.25):1;U.nA.material.opacity=fl;U.nA.scale.setScalar(1+.015*Math.sin(t*9));U.nA.position.z=-1.2+runZ(t);U.nA.visible=t<4.5;
 U.pass.visible=false;
 if(t<4.32){const z=runZ(t),r=t>1.5;
  const h=r?hop(3.6):hop(2.6),sq=r?0:.06*(1-h);pose(L,'shock',A-.15+(r?.16*Math.sin(t*6):0),z,{y:(r?.34:.28)*h,r:r?.13*Math.sin(t*PI*3.6):.05*Math.sin(t*22),sx:1+sq,sy:1-sq});
  U.case.visible=true;U.case.position.set(A+1.28+(r?.1*Math.sin(t*6):0),r?.1*hop(7.2):0,z-.25);U.case.rotation.set(0,-.35,r?-.28+.1*Math.sin(t*14):-.04*Math.sin(t*22));
 }else U.case.visible=false;
 U.puf.forEach((m,i)=>{const on=t>1.6&&t<4.5;m.visible=on;if(!on)return;const c=((t-1.6)*2.2+i/8)%1,t0=t-c/2.2;m.position.set(A+(i%2?.6:-.7)+(rnd(i)-.5)*.5,.15+.6*c,runZ(t0)-.5-.3*c);m.scale.setScalar(.5+1.5*c);m.material.opacity=.75*(1-c)});
 // blocos
 const slabs=(s,x,ts,on,lit)=>{const pos=[[0,3.8],[-.56,2.87],[.84,2.87]];s.forEach((g,i)=>{g.visible=on&&t>ts[i]-.02;if(!g.visible)return;const p=back(pr(t,ts[i],.38)),q=lit(i);g.position.set(x+pos[i][0],pos[i][1]+lerp(1.9,0,p)+.03*Math.sin(t*2+i),-.1+.3*q);g.rotation.set(-.5*(1-p),.06*Math.sin(t*1.5+i),lerp([.3,-.3,.3][i],[-.025,.03,-.04][i],p));g.scale.setScalar(lerp(.5,1,cl(p))*(1+.07*q));g.gl.material.opacity=.12+.6*q})};
 const pulse=(a,d)=>Math.sin(PI*pr(t,a,d));
 const w2=[.24,.72,1.04].map(v=>V2+v),w4=[V4+.13,V4+1,V4+1.36],wr=[11,11.42,11.78];
 slabs(U.sb,B,w2.map(v=>v-.08),t>4.2&&t<12.55,i=>Math.max(pulse(w2[i],[.5,.4,.9][i]),pulse(w4[i],[.7,.4,.75][i]),pulse(wr[i],[.5,.45,.7][i])));
 if(t>=4.32&&t<12.33){const s=t<V4?'thinknf':'wave',tp=t<V4?4.4:V4,e=Math.exp(-(t-tp)*6)*Math.cos((t-tp)*20),fast=t>V3?2.6:1.4;
  pose(L,s,B-.05,.1,{y:.2+(s=='wave'?.05*hop(fast):.02),r:(s=='wave'?.07:.03)*Math.sin(t*(t>V3?8:4)),sx:1+.14*e+.01*Math.sin(t*5),sy:1-.14*e-.01*Math.sin(t*5)})}
 U.rep.visible=t>10.75&&t<12.5;if(U.rep.visible){U.rep.position.set(B+.0,.33,1.5);U.rep.scale.setScalar(.95*back(pr(t,10.8,.3))*(1+.03*Math.sin(t*12)));U.rep.rotation.z=-.05}
 // C
 if(t>12)board(t);const bu=io(pr(t,18.75,.35));U.bd.visible=t>12&&bu<1;const dt=t-13.93,im=dt>0?Math.exp(-dt*6)*Math.cos(dt*24):0;
 U.bd.position.set(CX,3.4+3.5*bu+.03*Math.sin(t*2),0);U.bd.rotation.set(.04,.05*Math.sin(t*1.2),-.02+.03*im);U.bd.scale.setScalar(.88*(1+.07*im));
 const w6=[.16,.6,.8].map(v=>V6+v),offC=t<20.62;slabs(U.sc,CX,w6.map(v=>v-.08),t>18.9&&offC,i=>pulse(w6[i],[.45,.3,.8][i]));
 if(t>=12.33){let n='shock',tp=12.98,y=.2,r=.04*Math.sin(t*24)*Math.exp(-Math.max(0,t-14)*2);if(t>14.75){n='thinknf';tp=14.75;r=.045*Math.sin(t*2.6)}if(t>V6){n='wave';tp=V6;y=.2+.05*hop(2);r=.07*Math.sin(t*7)}if(t>V7){y=.2+.42*hop(1.6)*(1-.5*pr(t,22.4,1));r=.1*Math.sin(t*5)}
  const d=Math.max(0,t-tp),e=Math.exp(-d*6)*Math.cos(d*20)*(t>tp);pose(L,n,CX-.05,.1,{y:y+(n=='shock'&&t>12.98?.5*Math.sin(PI*pr(t,12.98,.4)):0),r,sx:1+.14*e+.01*Math.sin(t*5),sy:1-.14*e-.01*Math.sin(t*5)});
  U.pass.visible=n=='thinknf'}
 if(t>=4.32&&t<V4)U.pass.visible=true;
 if(U.pass.visible){L.updateMatrixWorld();const v=new THREE.Vector3(.86,.98,.06).applyMatrix4(L.matrixWorld);U.pass.position.copy(v);U.pass.rotation.z=L.rotation.z-.18+.08*Math.sin(t*6)}
 U.cd.visible=t>16.05&&t<19;if(U.cd.visible){count(t);const k=((t-16.2)/.9)%1;U.cd.position.set(CX-1.02,2.12,.55);U.cd.scale.setScalar(back(pr(t,16.05,.3))*(1+.12*Math.exp(-cl(k)*7))*(1-pr(t,18.85,.12)))}
 U.nC.visible=U.at.visible=t>20.6;U.nC.material.opacity=t<20.95?(rnd(Math.floor(t*24))>.4?1:.2):1;U.nC.scale.setScalar(1+.02*Math.sin(t*7));U.at.position.set(CX,2.98,-.2);U.at.scale.setScalar(Math.max(.001,back(pr(t,21.3,.35))));
 U.conf.forEach((m,i)=>{const d=t-20.72;m.visible=d>0;if(d<0)return;const s=i%2?1:-1,a=rnd(i)*.9+.75,v=5+4.5*rnd(i*3),k=(1-Math.exp(-1.9*d))/1.9;m.position.set(CX+s*(2-Math.cos(a)*v*k*.62),.6+Math.sin(a)*v*k*1.15-1.0*d*d*.55,1.2*(rnd(i*5)-.3));m.rotation.set(d*(4+6*rnd(i)),d*5*rnd(i+9),i)});
 R.render(S,cam)}
const cap=document.getElementById('cap');
function caption(t){const c=CAP.findLast(c=>t>=c[0]&&t<c[0]+c[1]);if(!c){cap.innerHTML='';return}
 cap.innerHTML='<div>'+c[2].map((w,i)=>{const a=c[0]+w[1]-.04,n=c[2][i+1]?c[0]+c[2][i+1][1]-.04:1e9,on=t>=a&&t<n,k=on?1+.08*(1-pr(t,a,.16)):1;return `<span style="transform:scale(${k});color:${on?(c[3]?'#36E6A5':'#FFDC38'):t<a?'#ffffff55':'#fff'}">${w[0]}</span>`}).join(' ')+'</div>'}
window.render=(t,nocap)=>{const whip=(t>4.1&&t<4.55)||(t>12.1&&t<12.55),n=whip?12:1;
 for(let i=0;i<n;i++){draw(t+(i/n-.5*(n>1))*(whip?.6:.4)/30*(whip?1.2:1));ctx.globalAlpha=1/(i+1);ctx.drawImage(R.domElement,0,0)}ctx.globalAlpha=1;nocap?cap.innerHTML='':caption(t)};
window.ready=init();
