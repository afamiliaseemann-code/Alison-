// node render01.js t 1 5 ...  (quadros de teste) | all | c (capa)
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [,,mode,...a]=process.argv,N=714;
const IMG=Object.fromEntries(['wave','thinknf','shock','logo'].map(n=>[n,'data:image/png;base64,'+fs.readFileSync(__dirname+`/web/${n}.png`).toString('base64')]));
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const mk=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.setDefaultTimeout(0);p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));await p.addInitScript(i=>{window.IMG=i},IMG);await p.goto('file://'+__dirname+'/web/01_portao.html');await p.evaluate(()=>window.ready);return p};
const shot=(p,t,f,nc)=>p.evaluate(([t,nc])=>render(t,nc),[t,nc]).then(()=>p.screenshot({path:f,type:'jpeg',quality:95,timeout:0}));
fs.mkdirSync(__dirname+'/frames01',{recursive:true});fs.mkdirSync(__dirname+'/out',{recursive:true});
if(mode=='c'){const p=await mk();await shot(p,1.02,__dirname+'/out/01_portao_capa.jpg',1)}
else if(mode=='t'){const p=await mk();for(const t of a){const s=Date.now();await shot(p,+t,__dirname+`/frames01/t${t}.jpg`);console.log(t,Date.now()-s,'ms')}}
else{let i=0;await Promise.all([0,1,2,3].map(async()=>{const p=await mk();while(i<N){const k=i++,f=__dirname+`/frames01/f${String(k).padStart(4,'0')}.jpg`;if(a[0]=='resume'&&fs.existsSync(f))continue;await shot(p,k/30,f);if(k%50==0)console.log(k)}}))}
await b.close()})()
