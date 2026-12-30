import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
const read=p=>fs.readFileSync(p,'utf8'),base=p=>fs.readFileSync(p).toString('base64'),write=(p,v)=>fs.writeFileSync(p,v)
fs.mkdirSync('plugin',{recursive:true});
for(let f of ['manifest.json','logo.svg','setup.html'])fs.copyFileSync('public/'+f,'plugin/'+f);
let css='';
for(let [alias,name,w] of [['Body','ibm-plex-sans',400],['Body','ibm-plex-sans',600]]){
 let url='data:font/woff2;base64,'+base('node_modules/@fontsource/'+name+'/files/'+name+'-latin-'+w+'-normal.woff2');
 css+='@font-face{font-family:'+alias+';font-weight:'+w+';src:url('+url+') format("woff2");font-display:swap}'
}
css+=read('src/style.css')+read('src/panels.css');
const crest='data:image/svg+xml;base64,'+base('public/logo.svg');
const define={__CREST__:JSON.stringify(crest),'process.env.NODE_ENV':'"production"'};
const config={minify:true,bundle:true,write:false,platform:'browser',target:'es2021',format:'iife',legalComments:'inline',define,charset:'utf8'};
const licenses=['@fontsource/ibm-plex-sans','lucide','react','react-dom'].map(k=>k+'\n'+read('node_modules/'+k+'/LICENSE')).join('\n\n');
write('plugin/NOTICES.txt',licenses);
const meta='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>REM HEIST</title>';
write('plugin/index.html',`<!doctype html><html lang="en"><head>${meta}</head><body class="embedded"><script>
const id=new URL(location.href).searchParams.get('widgetName')||(window.parent!==window?'index':null);
if(['index','hideout','progress'].includes(id)){
 const script=document.createElement('script');script.type='module';script.src=id+'-sandbox.js';document.body.appendChild(script)
}else{location.replace('./setup.html')}
</script></body></html>`);
for(let name of ['index','hideout','progress']){
 let src=name==='index'?'index':'widget';
 let js=(await build({...config,entryPoints:['src/'+src+'.mjs'],define:{...define,__STRIP__:String(name==='progress')}})).outputFiles[0].text;
 let style=name==='index'?'':'{const el=document.createElement("style");el.textContent='+JSON.stringify(css)+';document.head.appendChild(el)}\n';
 write('plugin/'+name+'-sandbox.js',style+js);
 write('plugin/'+name+'.js','const IMPORT_META=import.meta;\n'+js);
 if(name!=='index')write('plugin/'+name+'.css',css.replace('body{','.rh-frame{').replaceAll('body:not(.embedded)','.rh-frame.unused'))
}
console.log('REM HEIST · RemNote plugin built')
