// Pecas 3D reutilizaveis do Fluentinho (extraidas do Reel 01)
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(t,a,d)=>cl((t-a)/d),lerp=(a,b,k)=>a+(b-a)*k;
const io=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,out=x=>1-(1-x)**3,back=x=>x<=0?0:x>=1?1:1+2.7*(x-1)**3+1.7*(x-1)**2;
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const P={roxo:'#7843FF',am:'#FFDC38',menta:'#36E6A5',preto:'#171721',branco:'#ffffff',rosa:'#ff5fa2',azul:'#3aa0ff',lar:'#ff8a3c'};
export let R,S,cam,ctx;export const U={},tex={};
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.45,metalness:0,...o});
const box=(w,h,d,c,r=.12,o)=>{const m=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01)),typeof c=='string'?mat(c,o):c);m.castShadow=m.receiveShadow=true;return m};
const cyl=(a,b,h,c,o)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,40),mat(c,o));m.castShadow=m.receiveShadow=true;return m};
const at=(m,x,y,z,p=S)=>{m.position.set(x,y,z);p.add(m);return m};
function ct(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.g=g;return t}
const pl=(w,h,t,o={})=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,...o}));
const txt=(g,s,x,y,size,col,w=700)=>{g.font=`${w} ${size}px F`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)};
// maior tamanho de letra que cabe na largura L
const cabe=(g,s,z,L,w=700)=>{g.font=`${w} ${z}px F`;return Math.min(z,z*L/g.measureText(s).width)};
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
function slab(w,word,tr,c){const g=new THREE.Group();g.add(box(w,.86,.3,'#fff',.17));const f=box(w-.13,.73,.3,c,.13,{roughness:.35});f.position.z=.03;g.add(f);
 const W=Math.round(w*400),mk=(s,z)=>ct(W,344,q=>{if(tr!==null){txt(q,s,W/2,130,cabe(q,s,190,W-110),P.preto);txt(q,tr,W/2,272,cabe(q,tr,66,W-110,600),'#171721d0',600)}else txt(q,s,W/2,182,cabe(q,s,230,W-120),P.preto)});
 const t=pl(w,.86,mk(word));t.position.z=.19;g.add(t);const gl=glow(w*1.7,2.1,c,0);gl.position.z=-.2;g.add(gl);g.gl=gl;S.add(g);return g}
function lingo(){const g=new THREE.Group();g.s={};for(const [n,u] of[['wave',.00259],['thinknf',.00184],['shock',.00181]]){const i=document.createElement('canvas'),im=tex[n].image;i.width=im.width/4|0;i.height=im.height/4|0;const q=i.getContext('2d');q.drawImage(im,0,0,i.width,i.height);const d=q.getImageData(0,0,i.width,i.height).data;let b=0,l=1e9,r=0;for(let y=0;y<i.height;y++)for(let x=0;x<i.width;x++)if(d[(y*i.width+x)*4+3]>128){b=y;l=Math.min(l,x);r=Math.max(r,x)}
  const w=im.width*u,h=im.height*u,m=pl(w,h,tex[n],{alphaTest:.02});m.position.set(-((l+r)/2/i.width-.5)*w*(n=='wave'?1:.9),h/2-(1-b/i.height)*h,0);m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tex[n],alphaTest:.5});m.castShadow=true;g.add(m);g.s[n]=m}
 g.sh=blob(2.3,.95);S.add(g.sh);S.add(g);return g}
function pose(g,n,x,z,{y=0,r=0,sx=1,sy=1}={}){for(const k in g.s)g.s[k].visible=k==n;g.position.set(x,y,z);g.rotation.z=r;g.scale.set(sx,sy,1);g.sh.position.set(x,.02,z);const k=1-.25*cl(y);g.sh.scale.set(k,k,1);g.sh.material.opacity=k}
// o recorte original corta a bochecha em linha reta: completa a curva
function cheek(im,[a,c,b]){const k=document.createElement('canvas');k.width=im.width;k.height=im.height;const g=k.getContext('2d');g.drawImage(im,0,0);
 const r=g.createLinearGradient(1040,470,1122,500);r.addColorStop(0,'#e8447a');r.addColorStop(.55,'#d3386c');r.addColorStop(1,'#a8264f');g.fillStyle=r;g.beginPath();g.moveTo(a[0]-7,a[1]-4);g.quadraticCurveTo(c[0],c[1],b[0]-8,b[1]+2);g.closePath();g.fill();return k}

// prepara camera, luzes e texturas. poses: lista de PNGs em web/
async function base(poses){
 ctx=document.getElementById('c').getContext('2d');
 R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=.92;
 S=new THREE.Scene();S.background=new THREE.Color('#14113f');S.fog=new THREE.Fog('#1d1760',16,46);
 S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.34;
 cam=new THREE.PerspectiveCamera(40,1080/1920,.1,120);
 await Promise.all(['600 20px F','700 20px F'].map(f=>document.fonts.load(f)));
 await Promise.all(poses.map(async n=>{const t=tex[n]=new THREE.Texture(),im=new Image();im.src=window.IMG[n];await im.decode();t.image=n=='shock'?cheek(im,[[1101,393],[1146,520],[1027,612]]):im;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true}));
 S.add(new THREE.HemisphereLight('#b9b4ff','#3a1f78',.9));
 const k=U.key=new THREE.DirectionalLight('#fff0dc',2.4);k.castShadow=true;k.shadow.mapSize.set(2048,2048);Object.assign(k.shadow.camera,{left:-5,right:5,top:7,bottom:-4,near:1,far:30});k.shadow.radius=6;k.shadow.bias=-.0006;k.shadow.normalBias=.03;S.add(k,k.target);
 U.rim=new THREE.PointLight(P.rosa,40,14);U.rim2=new THREE.PointLight('#4db8ff',40,14);S.add(U.rim,U.rim2)}
// camera {x,y,z,lx,ly,lz}; as luzes acompanham
function mira(o,t,giro=0){cam.position.set(o.x,o.y,o.z);cam.lookAt(o.lx,o.ly,o.lz);cam.rotation.z+=giro+.008*Math.sin(t*1.1);U.key.position.set(o.lx+3.2,8.5,o.lz+7);U.key.target.position.set(o.lx,0,o.lz-1);U.rim.position.set(o.lx-2.4,2.6,o.lz-1.6);U.rim2.position.set(o.lx+2.4,3.4,o.lz-1.6)}
const pilula=(w,s,c=P.roxo,k='#fff')=>{const g=new THREE.Group();g.add(box(w,.5,.16,c,.24));const t=pl(w,.5,ct(Math.round(w*400),200,q=>txt(q,s,w*200,104,cabe(q,s,104,w*400-90),k)));t.position.z=.09;g.add(t);S.add(g);return g};
function confete(n=110){const g=new THREE.PlaneGeometry(.13,.2);return[...Array(n)].map((_,i)=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:[P.am,P.menta,P.rosa,P.roxo,'#fff',P.azul][i%6],side:2,toneMapped:false}));S.add(m);return m})}
function soltaConfete(c,d,x0){c.forEach((m,i)=>{m.visible=d>0;if(d<0)return;const s=i%2?1:-1,a=rnd(i)*.9+.75,v=5+4.5*rnd(i*3),k=(1-Math.exp(-1.9*d))/1.9;m.position.set(x0+s*(2-Math.cos(a)*v*k*.62),.6+Math.sin(a)*v*k*1.15-d*d*.55,1.2*(rnd(i*5)-.3));m.rotation.set(d*(4+6*rnd(i)),d*5*rnd(i+9),i)})}
// falas de tempos.json: volume (0..1) da fala n no instante t, e legenda palavra por palavra
const volume=(n,t)=>{const v=window.VO[n],i=(t-v.t)*30;if(i<0||i>=v.e.length)return 0;const a=v.e[i|0],b=v.e[Math.min(v.e.length-1,(i|0)+1)];return lerp(a,b,i%1)};
const falando=(n,t)=>t>=window.VO[n].t&&t<window.VO[n].t+window.VO[n].d;
const nomeFala=t=>Object.keys(window.VO).findLast(n=>t>=window.VO[n].t-.05);
function legenda(t,nocap,troca={},esconde=[]){const el=document.getElementById('cap'),n=nomeFala(t),v=n&&window.VO[n];if(nocap||!v||esconde.includes(n)||t>v.t+v.d+.22){el.innerHTML='';return}
 // quebra a fala em blocos equilibrados de ~24 letras
 const tot=v.w.reduce((a,w)=>a+w[0].length+1,0),nb=Math.ceil(tot/24),B=[[]];let c=0;v.w.forEach((w,i)=>{const L=w[0].length;if(B.length<nb&&B.at(-1).length&&c+L/2>tot*B.length/nb)B.push([]);c+=L+1;B.at(-1).push([troca[w[0]]||w[0],v.t+w[1],i+1<v.w.length?v.t+v.w[i+1][1]:1e9])});
 const b=B.findLast(b=>t>=b[0][1]-.05)||B[0],cor=v.l.startsWith('pt')?'#FFDC38':'#36E6A5';
 el.innerHTML='<div>'+b.map(w=>{const on=t>=w[1]-.03&&t<w[2]-.03,k=on?1+.08*(1-pr(t,w[1]-.03,.16)):1;return `<span style="transform:scale(${k});color:${on?cor:t<w[1]-.03?'#ffffff55':'#fff'}">${w[0]}</span>`}).join(' ')+'</div>'}
// desenha um quadro; n>1 borra o movimento
function quadro(draw,t,n=1,ab=.7){for(let i=0;i<n;i++){draw(t+(n>1?(i/n-.5)*ab/30:0));ctx.globalAlpha=1/(i+1);ctx.drawImage(R.domElement,0,0)}ctx.globalAlpha=1}
export{THREE,RoundedBoxGeometry,PI,cl,pr,lerp,io,out,back,rnd,P,mat,box,cyl,at,ct,pl,txt,neon,glow,blob,plane3d,plant,bench,slab,lingo,pose,base,mira,pilula,confete,soltaConfete,volume,falando,nomeFala,legenda,quadro};
