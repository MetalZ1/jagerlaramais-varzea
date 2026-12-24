// Um robô joga quatro partidas inteiras. Falha se alguma não chegar ao fim ou der erro.
const {chromium}=require('playwright');const {join}=require('path');const {pathToFileURL}=require('url');const JOGO=pathToFileURL(join(__dirname,'../site/index.html')).href;
const o=join(__dirname,'../fotos/');require('fs').mkdirSync(o,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const um=async(seed,fotos)=>{const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>{process.exitCode=1;console.log('ERRO',e.stack.slice(0,600))});
await p.addInitScript(s=>{let x=s;Math.random=()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}},seed*7919);
await p.goto(JOGO);
await p.evaluate(()=>{const j=__j;j.parado=true;document.getElementById('direto').click();
window.log=[];
// tudo que importa precisa ser alcançável a pé, com o portão fechado (menos a quadra)
{const c=j.W.campo(j.J.x,j.J.z),ci=(x,z)=>Math.floor((z+j.W.LZ/2)/.5)*(j.W.LX/.5)+Math.floor((x+j.W.LX/2)/.5);const la=j.W.tz(7.5);
 for(const [n,o] of [...j.inis.map(e=>[e.tipo+' '+e.idx,e]),...j.NPCS.map(n=>[n.id,n]),...j.garrafas.map((g,i)=>['garrafa '+i,g])]){if(o.z<la&&o.x>j.W.tx(32))continue;const p=j.W.maisPerto(o.x,o.z);if(!p||c[ci(...p)]===65535||Math.hypot(p[0]-o.x,p[1]-o.z)>2.4)log.push('INALCANÇÁVEL '+n)}}
window.itens=0;
let et=-1,n=0,preso=0,ux=0,uz=0;
window.robo=(seg)=>{const J=j.J;for(let i=0;i<seg*30;i++){n++;j.passo(1/30);
 if(j.est==='dialogo'){const ops=document.querySelectorAll('#ops button');if(ops.length)ops[seg%2|0].click();else j.proxFala();continue}
 if(j.est==='fim'){return 'FIM'} if(j.est!=='jogo'||J.morta)continue;
 if(j.etapa!==et){et=j.etapa;log.push(`etapa ${et} em ${(n/30)|0}s nv${J.nivel} vida${J.vida|0} cafe${J.cafe} mortes${j.mortes} itens${itens}`)}
 if(j.trans&&Math.hypot(J.x-j.trans.n.x,J.z-j.trans.n.z)>5.5){j.vaiPara(j.trans.n.x,j.trans.n.z+1);J.alvo=null;continue}
 window.itens=Math.max(itens,J.bolsa.length+Object.keys(J.equip).length);
 for(const it of [...J.bolsa])if(j.poderIt(it)>j.poderIt(J.equip[it.s]))j.equipa(it); 
 if(J.vida<45)j.cafe();
 // reage como gente: só desvia de parte dos avisos
 if(j.zonas.some(z=>z.b&&z.t<.3&&Math.hypot(z.os[0].position.x-J.x,z.os[0].position.z-J.z)<z.r)&&n%3===0&&Math.random()<.4){J.ang+=2;j.rola()}
 if(n%5)continue; let al=null,m=13;for(const e of j.inis)if(e.vivo&&e.modo!=='dorme'){const d=Math.hypot(e.x-J.x,e.z-J.z);if(d<m&&j.W.visada(J.x,J.z,e.x,e.z)){m=d;al=e}}
 if(al){J.alvo=al;J.ang=Math.atan2(al.x-J.x,al.z-J.z);const pr=j.inis.filter(e=>e.vivo&&Math.hypot(e.x-J.x,e.z-J.z)<4).length;if(n%20===0){if(pr>3)j.hab('falei');else if(pr>1)j.hab('rodopio');}continue}
 const q=j.quedas.find(q=>q.t>.6&&!(q.it.cafe&&J.cafe>=5)&&(q.it.fus||q.it.prego||q.it.chave||Math.hypot(q.x-J.x,q.z-J.z)<9)); if(q){J.pede={q};continue}
 const N=id=>j.NPCS.find(x=>x.id===id); let t; if(et===0)t=N('cat');else if(et===1)t=j.inis.filter(e=>e.vivo&&e.extra==='fus').sort((a,b)=>Math.hypot(a.x-J.x,a.z-J.z)-Math.hypot(b.x-J.x,b.z-J.z))[0];else if(et===2)t=N('quadro');else t=j.alvoMissao();
 if(!t){if(j.trans)J.destino=null;continue} if(j.trans)continue; if(t.id)J.pede={n:t};else j.vaiPara(t.x,t.z);
 if(Math.hypot(J.x-ux,J.z-uz)<.05){if(++preso===60)log.push(`PRESO em ${J.x.toFixed(1)},${J.z.toFixed(1)} etapa ${et}`)}else preso=0;ux=J.x;uz=J.z;}return j.est}});
let r='',k=0;for(;k<120&&r!=='FIM';k++){r=await p.evaluate(()=>robo(15));if(fotos&&[1,6,12,18,24].includes(k)){await p.evaluate(()=>__j.desenha());await p.screenshot({path:o+'r'+k+'.png'})}
 if(fotos&&await p.evaluate(()=>__j.etapa===6&&__j.boss.vivo&&__j.boss.modo!=='dorme')&&!fotos.g){fotos.g=1;for(let i=0;i<60&&!await p.evaluate(()=>{robo(.2);return __j.zonas.length>0&&__j.zonas[0].t<.35});i++);await p.evaluate(()=>__j.desenha());await p.screenshot({path:o+'galo.png'})}}
if(fotos){await p.screenshot({path:o+'fim.png'})}
if(r!=='FIM'||await p.evaluate(()=>log.some(l=>l.startsWith('INALC'))))process.exitCode=1;
console.log('semente',seed,r,(await p.evaluate(()=>log)).join(' | '),await p.evaluate(()=>document.getElementById('fS').textContent));await p.close()};
await Promise.all([um(1,{}),um(2),um(3),um(4)]);await b.close()})();
