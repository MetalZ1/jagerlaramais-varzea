// Um robô joga as três runs inteiras. Falha se alguma não chegar ao fim ou der erro.
// node testes/partidas.cjs        joga tudo, cada run em duas sementes
// node testes/partidas.cjs 2 7    joga só a run 2 com a semente 7
const {chromium}=require('playwright');const {join}=require('path');const {pathToFileURL}=require('url');const JOGO=pathToFileURL(join(__dirname,'../site/index.html')).href;
const o=join(__dirname,'../fotos/');require('fs').mkdirSync(o,{recursive:true});
const robo=()=>{const j=__j;j.parado=true;document.getElementById('direto').click();window.log=[];let et=-1,n=0,preso=0,ux=0,uz=0,itens=0,chefe='',usos={};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
window.robo=(seg)=>{const J=j.J;for(let i=0;i<seg*30;i++){n++;j.passo(1/30);
 if(j.est==='dialogo'){const ops=document.querySelectorAll('#ops button');if(ops.length)ops[n%ops.length].click();else j.proxFala();continue}
 if(j.est==='fim')return 'FIM'; if(j.est!=='jogo'||J.morta)continue;
 if(j.etapa!==et){et=j.etapa;log.push(`etapa ${et} em ${(n/30)|0}s nv${J.nivel} vida${J.vida|0} cafe${J.cafe} mortes${j.mortes} itens${itens}`)}
 if(j.trans&&dist(J,j.trans.n)>5){j.vaiPara(j.trans.n.x,j.trans.n.z+1);J.alvo=null;continue}
 itens=Math.max(itens,J.bolsa.length+Object.keys(J.equip).length);
 for(const it of [...J.bolsa])if((!it.h||it.h===j.quem)&&j.poderIt(it)>j.poderIt(J.equip[it.s]))j.equipa(it);
 if(J.bolsa.length>8)J.bolsa.splice(0,4);
 if(J.vida<j.vidaMax()*.45)j.cafe();
 if(j.zonas.some(z=>z.b&&z.t<.3&&Math.hypot(z.os[0].position.x-J.x,z.os[0].position.z-J.z)<z.r)&&n%3===0&&Math.random()<.4){J.ang+=2;j.rola()}
 if(n%5)continue;
 const cor=j.RUN.est3().corrida; if(cor){J.alvo=J.pede=null;j.vaiPara(cor.x,cor.z);continue}
 const da=e=>{const r=e.filtro?.(1,{});return !(typeof r==='string'||r!==undefined&&r<1)};
 // troca de personagem quando o alvo pede outro
 const ped=j.inis.find(e=>e.vivo&&e.modo!=='dorme'&&dist(e,J)<14&&(e.h||e.tipo==='ultimo')); if(ped&&j.time.length>1){const q=ped.h||j.RUN.est3().ORDEM[ped.fase];if(q!==j.quem&&j.fichas[q]?.vida>0)j.troca(q)}
 let al=null,m=13;for(const e of j.inis)if(e.vivo&&e.modo!=='dorme'){const d=dist(e,J);if(d<m&&da(e)&&(e.tipo==='entulho'?d<9:j.W.visada(J.x,J.z,e.x,e.z))){m=d;al=e}}
 if(al){J.alvo=al;J.ang=Math.atan2(al.x-J.x,al.z-J.z);const pr=j.inis.filter(e=>e.vivo&&dist(e,J)<4).length;if(n%20===0){const h=al.d.chefe&&Math.random()<.5?'corretivo':pr>3?'falei':pr>1?'rodopio':0;if(h)j.hab(h)}if(++usos.t>0);continue}
 const q=j.quedas.find(q=>q.t>.6&&!(q.it.cafe&&J.cafe>=5)&&(q.it.missao||dist(q,J)<9)); if(q){J.pede={q};continue}
 const t=j.alvoMissao(); if(!t){if(j.trans)J.destino=null;continue} if(j.trans)continue; if(t.id&&t.ok?.())J.pede={n:t};else{J.pede=null;j.vaiPara(t.x,t.z)}
 if(Math.hypot(J.x-ux,J.z-uz)<.05){if(++preso===60)log.push(`PRESO em ${J.x.toFixed(1)},${J.z.toFixed(1)} etapa ${et}`)}else preso=0;ux=J.x;uz=J.z;}return j.est}};
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const um=async(run,seed)=>{const x=await b.newContext({viewport:{width:1280,height:720}}),p=await x.newPage();p.on('pageerror',e=>{process.exitCode=1;console.log('ERRO run',run,e.stack.slice(0,600))});
await p.addInitScript(s=>{let x=s;Math.random=()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}},seed*7919);
await p.goto(JOGO);if(run>1){await p.evaluate(r=>__j.RUN.pula(r),run);await p.reload()}await p.evaluate(robo);
let r='';for(let k=0;k<100&&r!=='FIM'&&r!=='ERRO';k++)r=await p.evaluate(()=>robo(12)).catch(e=>{console.log('ERRO run',run,e.message.slice(0,500));return'ERRO'});
if(r!=='FIM')process.exitCode=1;
await p.evaluate(()=>__j.desenha());await p.screenshot({path:o+`fim${run}.png`});
console.log(`run ${run} semente ${seed} ${r}\n   `+(await p.evaluate(()=>log)).join('\n   ')+'\n   '+await p.evaluate(()=>document.getElementById('fS').textContent+` | parou em ${__j.J.x.toFixed(1)},${__j.J.z.toFixed(1)} ${__j.est}`));await x.close()};
const [,,r,s]=process.argv; await Promise.all(r?[um(+r,+s||1)]:[1,2,3].flatMap(r=>[um(r,1),um(r,2)]));await b.close()})();
