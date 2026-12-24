// Passagem entre runs, salvamento no meio delas, troca de personagem, finais e lugares alcançáveis.
const {chromium}=require('playwright');const {join}=require('path');const {pathToFileURL}=require('url');const JOGO=pathToFileURL(join(__dirname,'../site/index.html')).href;
const o=join(__dirname,'../fotos/');require('fs').mkdirSync(o,{recursive:true});
const R=[],ok=(n,v,x='')=>R.push((v?'OK    ':'FALHA ')+n+(v?'':' '+JSON.stringify(x)));
const prep=()=>{const j=__j,J=j.J;j.parado=true;window.r=s=>{for(let i=0;i<s*30;i++){J.inv=9;j.passo(1/30)}};
 window.fala=k=>{for(let i=0;i<2500&&j.est==='dialogo';i++){const b=document.querySelectorAll('#ops button');if(b.length)b[k||0].click();else j.proxFala();j.passo(1/30)}};
 window.npc=id=>j.NPCS.find(n=>n.id===id);window.indo=n=>{J.x=n.x;J.z=n.z+1.5};window.foto=()=>{r(1.2);j.desenha()};
 window.mata=e=>{for(let i=0;i<4000&&e.vivo;i++){J.inv=9;if(j.est==='dialogo')j.proxFala();if(e.modo!=='dorme'){e.filtro=null;j.machuca(e,e.d.vida/20)}else{J.x=e.x;J.z=e.z+4}j.passo(1/30)}};
 window.alcance=()=>{const W=j.W,L=[],GX=W.LX/.5,ci=(x,z)=>Math.floor((z+W.LZ/2)/.5)*GX+Math.floor((x+W.LX/2)/.5);for(const k of['portao','ent0','ent1'])W.tiraSolido(k);const cs=[W.campo(J.x,J.z)];if(j.run===3)cs.push(W.campo(W.tx(5),W.tz(30)));
  for(const [n,x,z] of [...j.inis.map(e=>[e.tipo+e.idx,e.x,e.z]),...j.NPCS.map(n=>[n.id,n.x,n.z]),...j.garrafas.map((g,i)=>['garrafa'+i,g.x,g.z])]){const p=W.maisPerto(x,z);if(!p||cs.every(c=>c[ci(...p)]===65535)||Math.hypot(p[0]-x,p[1]-z)>2.6)L.push(n)}return L}};
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const abre=async(run,f)=>{const x=await b.newContext({viewport:{width:1000,height:600}}),p=await x.newPage();p.on('pageerror',e=>ok('erro na página, run '+run+': '+e.message,0));await p.goto(JOGO);if(run>1){await p.evaluate(r=>__j.RUN.pula(r),run);await p.reload()}await p.evaluate(prep);
 const T={foto:async n=>{await p.evaluate(()=>foto());await p.screenshot({path:o+n+'.png'})},ini:()=>p.evaluate(()=>{document.getElementById('direto').click();r(.5)}),volta:async()=>{await p.evaluate(()=>{__j.salva();Storage.prototype.setItem=()=>{}});await p.reload();await p.evaluate(prep);await p.evaluate(()=>{document.getElementById('continua').click();r(.5)})},
  // o botão do fim da run apaga o mundo, passa a conversa e recarrega
  reinicia:async()=>{const l=p.waitForEvent('load',{timeout:40000});await p.evaluate(()=>{document.querySelector('#fB button').click();__j.parado=true;r(3);fala();r(3)}).catch(()=>{});await l;await p.evaluate(prep)}};
 try{await f(p,T)}catch(e){ok('run '+run+' quebrou: '+e.message.slice(0,300),0)}await x.close()};
await Promise.all([
 abre(1,async(p,T)=>{await T.ini();const a=await p.evaluate(()=>alcance());ok('run 1: tudo alcançável',!a.length,a);
  await p.evaluate(()=>{__j.RUN.vai(8);__j.J.equip.arma={...__j.sorteia(3),s:'arma',h:'chinela'};indo(__j.RUN.est3().mae);__j.J.z+=6;r(.5);fala()});await T.foto('r1mae');
  await p.evaluate(()=>{mata(__j.RUN.est3().mae);r(1)});ok('Geladeira Mãe cai',await p.evaluate(()=>__j.etapa===9));await T.volta();ok('salva depois da Mãe',await p.evaluate(()=>__j.etapa===9&&!!npc('vilker')));await p.evaluate(()=>{delete Storage.prototype.setItem});
 }),
 abre(1,async(p,T)=>{await T.ini();await p.evaluate(()=>{__j.J.nivel=9;__j.J.equip.arma={...__j.sorteia(3),s:'arma',n:'Tamanco do Teste',h:'chinela'};__j.RUN.vai(12);r(.5);indo(npc('vilker'))});await T.foto('r1reuniao');
  await p.evaluate(()=>{npc('vilker').usa(npc('vilker'));fala(1);r(1)});ok('escolher um deus encerra a run 1',await p.evaluate(()=>__j.est==='fim'));await p.screenshot({path:o+'r1fim.png'});await T.reinicia();
  let v=await p.evaluate(()=>({run:__j.run,fora:__j.camp.fora,q:__j.quem,vo:__j.camp.vo?.equip.arma?.n}));ok('reinicia como Catarino, com o deus escolhido fora',v.run===2&&v.fora.length===1&&v.q==='catarino'&&v.vo==='Tamanco do Teste',v);
  await T.ini();await p.evaluate(()=>{__j.RUN.vai(24);r(.3)});v=await p.evaluate(()=>__j.RUN.est3().vo.usa);ok('a vó inimiga usa o equipamento do jogador',/Tamanco do Teste/.test(v),v);
  await p.evaluate(()=>{const e=__j.RUN.est3().vo;__j.abre?.();mata(e);r(1);const n=npc('vo');n.usa(n);fala();r(3)});await T.foto('r2senta');ok('dois deuses aparecem',await p.evaluate(()=>__j.NPCS.filter(n=>n.deus).length===2));
  await p.evaluate(()=>{const n=__j.NPCS.find(n=>n.deus);n.usa(n);fala(0);r(1)});await T.reinicia();v=await p.evaluate(()=>({run:__j.run,f:__j.camp.fora,q:__j.quem,vo:__j.camp.vo?.equip.arma?.n}));ok('terceira run começa com o pombo e um deus só',v.run===3&&new Set(v.f).size===2&&v.q==='pombo'&&v.vo==='Tamanco do Teste',v)}),
 abre(2,async(p,T)=>{await T.ini();const a=await p.evaluate(()=>alcance());ok('run 2: tudo alcançável',!a.length,a);await p.evaluate(()=>{const n=npc('bilhete');indo(n);n.usa(n);fala();for(const k of ['dirceu','cida']){npc(k).usa(npc(k));fala()}});await T.volta();const v=await p.evaluate(()=>[__j.etapa,__j.RUN.D.falou.length,__j.quem]);ok('run 2 salva os vizinhos já ouvidos',v[0]===21&&v[1]===2&&v[2]==='catarino',v);
  await p.evaluate(()=>{__j.RUN.vai(24);const e=__j.RUN.est3().vo;__j.J.x=e.x-3;__j.J.z=e.z+4;r(.3);fala();for(let i=0;i<300&&!__j.zonas.length;i++)r(1/30)});await p.evaluate(()=>__j.desenha());await p.screenshot({path:o+'r2vo.png'})}),
 abre(3,async(p,T)=>{await T.ini();const a=await p.evaluate(()=>alcance());ok('run 3: tudo alcançável',!a.length,a);await p.evaluate(()=>{npc('npc').usa(npc('npc'));fala();const n=npc('antena');indo(n);n.usa(n);r(.4)});await T.foto('r3antena');
  await p.evaluate(()=>{__j.J.x=__j.W.tx(6);__j.J.z=__j.W.tz(30);__j.RUN.vai(33);npc('voz3').usa(npc('voz3'));fala();npc('cat3').usa(npc('cat3'));fala();r(1)});let v=await p.evaluate(()=>[__j.time.length,__j.etapa]);ok('os três se juntam',v[0]===3&&v[1]===35,v);
  v=await p.evaluate(()=>{const o=[];for(let i=0;i<3;i++){r(3);__j.troca();o.push(__j.quem)}return o});ok('R passa pelos três',new Set(v).size===3,v);
  v=await p.evaluate(()=>{r(3);const a=__j.quem;__j.J.vida=1;__j.J.inv=0;__j.J.some=0;const e=__j.inis.find(e=>e.vivo&&e.tipo==='rato');for(let i=0;i<900&&__j.quem===a;i++){__j.J.inv=0;__j.J.vida=Math.min(__j.J.vida,1);e.x=__j.J.x+1;e.z=__j.J.z;e.viu=true;__j.passo(1/30)}return[a,__j.quem,__j.mortes]});ok('quem cai é trocado por outro',v[0]!==v[1]&&v[2]===0,v);
  await T.volta();v=await p.evaluate(()=>[__j.time.length,__j.etapa]);ok('salva o time',v[0]===3&&v[1]===35,v);
  await p.evaluate(()=>{const e=__j.inis.find(e=>e.tipo==='trava');indo(e);__j.J.z+=3});await T.foto('r3trava');
  await p.evaluate(()=>{__j.RUN.vai(36);const e=__j.RUN.est3().ult;__j.J.x=e.x-3;__j.J.z=e.z+4;r(.3);fala();for(let i=0;i<300&&__j.zonas.length<2;i++)r(1/30);__j.desenha()});await p.screenshot({path:o+'r3ult.png'})}),
 ...['casa','prende','teclado'].map((k,i)=>abre(3,async(p,T)=>{await T.ini();await p.evaluate(i=>{__j.RUN.vai(37);r(.5);const n=__j.NPCS.find(n=>n.deus);indo(n);n.usa(n);fala(i);r(1)},i);const v=await p.evaluate(()=>[__j.est,document.getElementById('fT').textContent,document.getElementById('fI').hidden]);ok('final '+k+': '+v[1],v[0]==='fim'&&v[2]===(k!=='teclado'),v);
  if(k==='teclado'){await p.fill('#fI','E a vó tomou café');await p.click('#fB button');ok('a última frase aparece',(await p.textContent('#fP')).includes('E a vó tomou café'))}await p.screenshot({path:o+'final_'+k+'.png'})}))]);
console.log(R.join('\n'));if(R.some(x=>x.startsWith('FALHA')))process.exitCode=1;await b.close()})();
