const {chromium}=require('playwright');(async()=>{const [,,mode,...a]=process.argv;const b=await chromium.launch();
const mk=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/web/02_gift.html');await p.evaluate(()=>Promise.all([document.fonts.load('700 20px F'),document.fonts.load('600 20px F'),...[...document.images].map(i=>i.decode())]));return p};
const shot=(p,t,f)=>p.evaluate(t=>render(t),t).then(()=>p.screenshot({path:f,type:'jpeg',quality:95}));
if(mode=='c'){const p=await mk();await p.evaluate(()=>render(2.2,1));await p.screenshot({path:'out/02_gift_capa.jpg',type:'jpeg',quality:95})}
else if(mode=='t'){const p=await mk();for(const t of a)await shot(p,+t,`frames/t${t}.jpg`)}
else{const n=588;let i=0;await Promise.all([0,1,2,3].map(async()=>{const p=await mk();while(i<n){const k=i++;await shot(p,k/30,`frames/f${String(k).padStart(4,'0')}.jpg`)}}))}
await b.close()})()
