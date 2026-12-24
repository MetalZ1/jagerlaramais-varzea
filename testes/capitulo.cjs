// Cair e salvar em cada etapa da missão: nada pode travar nem se perder.
const {chromium}=require('playwright');const {join}=require('path');const {pathToFileURL}=require('url');const JOGO=pathToFileURL(join(__dirname,'../site/index.html')).href;
const R=[],ok=(n,v,x='')=>R.push((v?'OK    ':'FALHA ')+n+(v?'':' '+JSON.stringify(x)));
const prepara=()=>{const j=__j,J=j.J;j.parado=true;window.r=s=>{for(let i=0;i<s*30;i++)j.passo(1/30)};window.fala=()=>{for(let i=0;i<900&&j.est==='dialogo';i++){j.proxFala();j.passo(1/30)}};
  window.dá=it=>{j.solta(J.x,J.z,{cor:'#fff',n:'x',...it});j.pega(j.quedas.at(-1))};window.npc=(id,i)=>j.NPCS.find(n=>n.id===id&&(i===undefined||n.i===i));window.vai=n=>{J.x=n.x;J.z=n.z+1.5};
  window.cai=()=>{J.inv=0;J.vida=1;J.equip={};let n=0;while(!J.morta&&n++<3000){if(j.est==='dialogo')j.proxFala();J.vida=Math.min(J.vida,1);j.passo(1/30)}const m=J.morta;r(4);return m>0};
  window.luz=()=>{for(let i=0;i<3;i++)dá({fus:1});vai(npc('quadro'));j.usa(npc('quadro'));fala()};};
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const um=async f=>{const x=await b.newContext({viewport:{width:640,height:400}}),p=await x.newPage();p.on('pageerror',e=>ok('erro na página: '+e.message,0));await p.goto(JOGO);await p.evaluate(prepara);await p.evaluate(()=>document.getElementById('direto').click());
  const volta=async()=>{await p.evaluate(()=>{__j.salva();Storage.prototype.setItem=()=>{}});await p.reload();await p.evaluate(prepara);await p.evaluate(()=>{document.getElementById('continua').click();r(.5)})};await f(p,volta);await x.close()};
await Promise.all([
 um(async(p,volta)=>{ let v=await p.evaluate(()=>{const g=__j.garrafas[1];__j.J.x=g.x+1;__j.J.z=g.z+1;r(.2);luz();const n=npc('radio',0);vai(n);__j.usa(n);r(3);const vivo=!!__j.trans;const c=cai();return{e:__j.etapa,vivo,c,t:!!__j.trans,lac:__j.inis.filter(e=>e.lacaio&&e.vivo).length,d:Math.hypot(__j.J.x-g.x,__j.J.z-g.z)}});
  ok('cair no alto-falante corta o sinal',v.e===3&&v.vivo&&v.c&&!v.t&&v.lac===0,v);ok('volta na última garrafa de café',v.d<3,v);
  v=await p.evaluate(()=>{const n=npc('radio',0);vai(n);__j.usa(n);for(let i=0;i<40&&__j.trans;i++){__j.J.inv=9;r(1)}return __j.radios});ok('segurar o sinal liga o alto-falante',v.length===1,v);
  await volta();v=await p.evaluate(()=>({e:__j.etapa,r:__j.radios,v:__j.J.volta,n:__j.inis.length}));ok('salva os alto-falantes e a garrafa',v.e===3&&v.r.length===1&&v.v,v);}),
 um(async(p,volta)=>{ let v=await p.evaluate(()=>{luz();__j.radios.push(0,1);const n=npc('radio',2);vai(n);__j.usa(n);r(.2);fala();r(1);const modo=__j.kombi.modo;const c=cai();return{e:__j.etapa,modo,c,m2:__j.kombi.modo,vida:__j.kombi.vida===__j.kombi.d.vida,z:__j.zonas.length}});
  ok('cair no Carro do Ovo recomeça a luta',v.e===4&&v.modo!=='dorme'&&v.c&&v.m2==='dorme'&&v.vida&&v.z===0,v);
  await volta();v=await p.evaluate(()=>{vai(npc('radio',2));__j.J.vida=1e4;r(.3);fala();return{e:__j.etapa,m:__j.kombi.modo}});ok('Carro do Ovo volta depois de salvar',v.e===4&&v.m!=='dorme',v);
  v=await p.evaluate(()=>{const k=__j.kombi;for(let i=0;i<4000&&k.vivo;i++){__j.J.inv=9;__j.J.nivel=60;__j.J.x=k.x+2.2;__j.J.z=k.z;__j.J.ang=-1.571;__j.golpe();__j.passo(1/30)}return{k:k.vivo,q:__j.quedas.some(q=>q.it.chave)||__j.etapa===5}});ok('Carro do Ovo larga a chave',!v.k&&v.q,v);}),
 um(async(p,volta)=>{ await p.evaluate(()=>{luz();dá({chave:1});});await volta();let v=await p.evaluate(()=>{const e=__j.etapa,n=npc('portao');vai(n);const antes=__j.W.pisavel(n.x,__j.W.tz(8));__j.usa(n);fala();return{e,antes,e2:__j.etapa,depois:__j.W.pisavel(n.x,__j.W.tz(8))}});ok('a chave salva abre o portão',v.e===5&&!v.antes&&v.e2===6&&v.depois,v);
  await volta();v=await p.evaluate(()=>({e:__j.etapa,p:__j.W.pisavel(npc('portao').x,__j.W.tz(8))}));ok('portão continua aberto',v.e===6&&v.p,v);}),
 um(async p=>{const v=await p.evaluate(()=>{let q=0,n=0,m=0;for(let k=0;k<4000;k++){const a=__j.quedas.length,e={};n++;const i=__j.sorteia();m+=i.rar===3;if(!['arma','armadura','bota'].includes(i.s)||!Object.keys(i.af).length)q++}return{q,m}});ok('todo item sorteado é válido e o lendário é raro',v.q===0&&v.m>80&&v.m<260,v)})]);
console.log(R.join('\n'));if(R.some(x=>x.startsWith('FALHA')))process.exitCode=1;await b.close()})();
