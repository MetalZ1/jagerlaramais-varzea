import {build} from 'esbuild'; import {readFileSync as l,writeFileSync as w,mkdirSync} from 'fs';
// Junta src/ e assets/ num arquivo só: site/index.html. É ele que vai para o link de jogar.
const b=f=>l('assets/'+f).toString('base64');
const r=await build({entryPoints:['src/jogo.js'],bundle:true,minify:!process.argv.includes('--dev'),format:'iife',write:false,target:'es2022',charset:'utf8',legalComments:'none',define:{IMG:JSON.stringify(Object.fromEntries(['chinela','chinela-brava','catarino','pombo'].map(n=>[n.replace('chinela-',''),`data:image/jpeg;base64,${b(n+'.jpg')}`])))}});
const fontes=[['AlfaSlab','AlfaSlabOne',400],['Staatliches','Staatliches',400],['Bitter','Bitter',400],['Bitter','BitterBold',700]].map(([n,f,p])=>`@font-face{font-family:${n};font-weight:${p};src:url(data:font/woff2;base64,${b(f+'.woff2')})}`).join('');
const js=r.outputFiles[0].text.replaceAll('</script','<\\/script');
mkdirSync('site',{recursive:true});
w('site/index.html',l('src/pagina.html','utf8').replace('/*FONTES*/',()=>fontes).replace('/*JOGO*/',()=>js));
console.log('site/index.html',(l('site/index.html').length/1024|0)+' KB');
