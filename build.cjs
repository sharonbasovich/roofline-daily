const fs=require('node:fs');
const read=p=>fs.readFileSync(p,'utf8');
fs.writeFileSync('index.html',read('page.html').replace('/*ENGINE*/',()=>read('engine.cjs')).replace('/*APP*/',()=>read('ui.js')));
