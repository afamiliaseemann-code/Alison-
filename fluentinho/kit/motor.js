// node motor.js 04 fotos 0 2.5 ...  |  node motor.js 04 video  (frames/04/)
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [,,k,modo,...a]=process.argv;const L=JSON.parse(fs.readFileSync(`${__dirname}/out/${k}.json`));
const dir=`${__dirname}/frames/${k}`;fs.mkdirSync(dir,{recursive:true});const b=await chromium.launch();
const mk=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.log('ERRO',e.message);process.exitCode=1});await p.goto('file://'+__dirname+'/web/motor.html');await p.evaluate(l=>init(l),L);return p};
const foto=(p,t,f,n)=>p.evaluate(([t,n])=>render(t,n),[t,n]).then(()=>p.screenshot({path:f,type:'jpeg',quality:95}));
if(modo=='fotos'){const p=await mk();for(const t of a)await foto(p,+t,`${dir}/t${t}.jpg`)}
else{const n=Math.round(L.D*30);let i=0;await Promise.all(Array.from({length:+(a[0]||2)}).map(async()=>{const p=await mk();while(i<n){const q=i++;await foto(p,q/30,`${dir}/f${String(q).padStart(4,'0')}.jpg`)}}));const p=await mk();await foto(p,1.2,`${__dirname}/out/${L.nome.replace(/_v\d+$/,'')}_capa.jpg`,1)}
await b.close()})()
