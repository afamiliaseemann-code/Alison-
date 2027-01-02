// icone para a capa (Fluent Emoji da Microsoft, licenca MIT): node icone.js worm cup-with-straw  -> capa/icones/NOME.png
// precisa do pacote: npm i @iconify-json/fluent-emoji (caminho em NODE_PATH)
const {chromium}=require('playwright'),j=require('@iconify-json/fluent-emoji/icons.json');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:640,height:640}});
for(const n of process.argv.slice(2)){const i=j.icons[n];if(!i){console.log('nao existe',n,Object.keys(j.icons).filter(k=>k.includes(n.split('-')[0])).slice(0,20).join(' '));continue}
await p.setContent(`<style>*{margin:0}</style><svg width=640 height=640 viewBox="0 0 ${i.width||j.width} ${i.height||j.height}">${i.body}</svg>`);await p.screenshot({path:`${__dirname}/capa/icones/${n}.png`,omitBackground:true})}await b.close()})()
