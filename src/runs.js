/* O que acontece em cada etapa depois de Matheus (run 1) e nas runs 2 e 3. Textos e lugares ficam em historia.js. */
import {T,G,grupo,prende,angDif} from './kit.js';
import * as M from './modelos.js';
import * as W from './mundo.js';
import * as C from './conteudo.js';
import * as H from './historia.js';
import {camp,run,resta,grava,zera,DEUSES} from './campanha.js';
import {toca,tenso} from './som.js';
import {$,J,inis,mortos,NPCS,zonas,tiros,cena,nasce,leva,conversa,segue,alerta,zona,faixa,onda,estilhaco,numero,plano,some,discoG,anelG,solta,sorteia,apanha,machuca,cura,move,anda,emboscada,acorda,abrePortao,comecaTrans,legenda,telaFim,apagaMundo,salva,apagaSalvo,setTimeoutJogo,clarao,recruta,posa,poeEtapa,tremer,tiraDeus,etapa,est,tempo,quem,trans,time,toque} from './jogo.js';
const {tx,tz}=W, R=Math.random, L=H.LUGAR, nome=d=>C.QUEM[d].n;
export const CORD={matheus:'#ff9a3c',vilker:'#8fd12a',vinicius:'#4fb8f0'};
/* progresso das runs que vai para o salvamento */
export const D={fuga:0,falou:[],lidos:[],minas:[],entulho:[],antenas:[],travas:[],sopros:[]};
const perto=l=>l.reduce((m,o)=>{ const d=Math.hypot(o.x-J.x,o.z-J.z); return !m||d<m[0]?[d,o]:m; },null)?.[1];
const ate=(x,z)=>Math.hypot(x-J.x,z-J.z), vivos=()=>inis.filter(e=>e.lacaio&&e.vivo).length;
const npc=id=>NPCS.find(n=>n.id===id);

/* ═════ gente e coisas ═════ */
const gentes=[], coisas=[];
function pessoa(id,n,x,z,m,usa,o={}){ const p=W.maisPerto(x,z)||[x,z]; m.raiz.position.set(p[0],0,p[1]); m.raiz.rotation.y=.785; m.k0=m.raiz.scale.x; cena.add(m.raiz); const k={id,n,x:p[0],z:p[1],r:2.6,ok:()=>1,usa,gira:m.raiz,m,...o}; gentes.push(k); NPCS.push(k); return k; }
function objeto(id,n,tipo,c,l,usa,o={}){ const g=M.coisa(tipo); g.position.set(tx(c),0,tz(l)); g.rotation.y=.785; cena.add(g); coisas.push(g); const k={id,n,x:tx(c),z:tz(l),r:2.8,ok:()=>1,usa,g,...o}; NPCS.push(k); return k; }
function tira(id){ for(let i=NPCS.length;i--;) if(NPCS[i].id===id){ const n=NPCS[i]; if(n.m) cena.remove(n.m.raiz); if(n.g) cena.remove(n.g); NPCS.splice(i,1); const j=gentes.indexOf(n); if(j>=0) gentes.splice(j,1); } }
const boneco=d=>M.gente({camisa:CORD[d],brilho:CORD[d],fone:d==='matheus'?CORD[d]:0,calca:'#3a3f55'});
function poeDeus(d,x,z,usa,o={}){ const k=pessoa(o.id||d,nome(d),x,z,boneco(d),usa,o); k.deus=d; onda(k.x,k.z,6,CORD[d],.8); estilhaco(k.x,1,k.z,[CORD[d],'#fff2d0'],26,8); toca('cometa'); return k; }
/* o deus que recebeu o item some no ar */
export function vaiEmbora(){ const d=camp.fora.at(-1), k=gentes.find(g=>g.deus===d); if(!k) return; onda(k.x,k.z,9,CORD[d],.9); estilhaco(k.x,1.4,k.z,[CORD[d],'#fff'],60,12,.24); toca('lenda'); tremer(.6); k.sumindo=1; }

/* ═════ sopros: fala de quem está de fora, sem parar o jogo ═════ */
const fala=[]; let falaT=0;
const sopra=(q,t)=>fala.push([q,t]);
function passaFala(dt){ if(trans||corrida) return; if(falaT>0){ falaT-=dt; if(falaT<=0&&!fala.length) $('voz').hidden=true; return; } if(fala.length){ const [q,t]=fala.shift(); legenda(q,t); toca('fala'); falaT=2.2+t.length*.055; } }

/* ═════ passagem de etapa ═════ */
export function vai(e,aviso){ poeEtapa(e); leva(e); prepara(e); if(H.SOPROS[e]&&!D.sopros.includes(e)){ D.sopros.push(e); H.SOPROS[e].forEach(([q,t])=>sopra(q,t)); } if(aviso) alerta(aviso,3); if(!$('fim').hidden) return; salva(true); }
export const refaz=e=>{ fala.length=0; falaT=0; $('voz').hidden=true; if(run===1&&e<8) return; minas.forEach(m=>{ if(D.minas.includes(m.i)) apagaMina(m); }); for(const e of inis) if(e.ent!==undefined&&D.entulho.includes(e.ent)){ e.vivo=false; e.cai=0; W.tiraSolido('ent'+e.ent); } NPCS.forEach(n=>{ if(n.id==='antena'&&D.antenas.includes(n.i)) n.g.luz.color.set('#23d7a0'); }); if(e!==[0,20,30][run-1]) prepara(e); };
export const comeca=()=>{ if(run===2) sopra('fora1','Lê o bilhete. Não, espera. Não lê, não.'); if(run===3&&etapa===30) sopra('pombo','Trinta e uma mil mensagens deles. Nenhuma pra mim.'); };
export const ocupado=()=>!!corrida;
export const caiu=()=>{ if(corrida) fimCorrida(false); };

/* um item, um deus: guarda a campanha na hora, para fechar a página não perder nada */
function entrega(d,falas,fim,reinicio){ grava({run:run+1,fora:[...camp.fora,d],[run===1?'vo':'cat']:{nivel:J.nivel,equip:J.equip}}); apagaSalvo();
  segue(falas.map((f,i)=>i===falas.length-1||i===2?(i===2?[f[0],f[1],'some']:f):f),()=>telaFim(fim[0],fim[1],[[run===1?'Fechar o jogo':'Acordar',()=>{ $('fim').hidden=true; apagaMundo(); setTimeoutJogo(1.4,()=>conversa(reinicio(),()=>setTimeoutJogo(1.9,()=>location.reload()))); }]])); }
const opcao=(ds,fn)=>ds.map(d=>[`Dar para ${nome(d)}`,()=>fn(d)]);

function prepara(e){
  /* ───── run 1 ───── */
  if(e===8){ const [c,l]=L.mae; clarao(tx(c),tz(l),.45); mae=nasce('mae',tx(c),tz(l)); mae.m.raiz.scale.setScalar(2); mae.ang=.785; mae.modo='dorme'; mae.t=0; mae.passa=passaMae; mae.aoVoltar=()=>tom.forEach(t=>liga(t,1));
    mae.filtro=v=>tom.some(t=>t.on)?'NA TOMADA':v; mae.aoCair=()=>{ D.mae=1; tom.forEach(t=>liga(t,0)); solta(mae.x,mae.z,sorteia(2)); solta(mae.x,mae.z,{cafe:1,n:'Cafezinho',cor:'#d8a070'}); estilhaco(mae.x,1.5,mae.z,['#d8a43a','#dff6ff','#fff'],70,11,.3); vai(9,'A porta abriu'); };
    L.tomadas.forEach(([c,l])=>{ const t=objeto('tomada','Tomada','tomada',c,l,()=>{ liga(t,0); toca('pluga'); onda(t.x,t.z,3,'#8fe8ff',.4); if(!tom.some(t=>t.on)){ mae.livre=12; mae.e2=0; alerta('Desligou! Bate agora!',2); toca('nivel'); } else alerta(`Faltam ${tom.filter(t=>t.on).length}`,1.2); },{urgente:1,on:1,r:2.7,ok:()=>t.on&&etapa===8&&mae.modo!=='dorme'}); tom.push(t); }); }
  if(e===9) poeDeus('vilker',tx(L.mae[0]),tz(L.mae[1]),()=>conversa(H.R1.vilker,()=>vai(10,'Alcance o Vinicius')),{quer:()=>etapa===9});
  if(e===10){ const [c,l]=L.fuga[D.fuga]; poeDeus('vinicius',tx(c),tz(l),()=>{},{ok:()=>0}); }
  if(e===11){ if(!npc('vinicius')){ const [c,l]=L.fuga[3]; poeDeus('vinicius',tx(c),tz(l)); } Object.assign(npc('vinicius'),{ok:()=>1,quer:()=>etapa===11,usa:()=>conversa(H.R1.vinicius,()=>vai(12,'Vá até a pracinha do meio'))}); }
  if(e===12){ tiraDeus(); tira('vilker'); tira('vinicius'); clarao(1e4,1e4); const [c,l]=L.meio, x=tx(c),z=tz(l), falar=()=>conversa(H.R1.reuniao,null,opcao(DEUSES,d=>entrega(d,H.R1.entrega[d],H.FIM1,()=>[H.VOLTEI[d],...H.REINICIO1])));
    DEUSES.forEach((d,i)=>poeDeus(d,x+(i-1)*2.6,z-(i-1)*2.6,falar,{quer:()=>etapa===12&&i===1})); }
  /* ───── run 2 ───── */
  if(e===24){ vo=nasce('vo',tx(35.6),tz(4.4)); const v=camp.vo||H.EXEMPLO.vo, af=k=>Object.values(v.equip).reduce((a,i)=>a+(i?.af[k]||0),0), vida=Math.round(C.TIPOS.vo.vida+(100+(v.nivel-1)*13+af('vida'))*6.5);
    Object.assign(vo,{d:{...vo.d,vida,dano:12+(10+v.nivel*2+af('dano'))*.36,vel:4.2*(1+af('vel')/100)},vida,crit:.05+af('crit')/150,lenda:id=>Object.values(v.equip).some(i=>i?.lenda===id),usa:Object.values(v.equip).filter(Boolean).map(i=>i.n).join(' · '),modo:'dorme',t:0,ang:.785,posa:1,passa:passaVo,cafe:1,aoVoltar:()=>{ vo.cafe=1; }});
    vo.aoCair=()=>{ D.vo=[vo.x,vo.z]; vai(25,'Ela sentou'); }; }
  if(e===25||e===26){ if(!npc('vo')){ const [x,z]=D.vo||[tx(35.6),tz(4.4)]; pessoa('vo','Dona Chinela',x,z,M.chinela(),()=>etapa===25?conversa(H.R2.senta,()=>{ toca('lenda'); vai(26,`Item lendário: ${H.ITENS[2]}`); }):conversa([['chinela','Já falei o que eu tinha para falar. Agora é com você.']]),{quer:()=>etapa===25,senta:1,alto:2.3}); } }
  if(e===26) setTimeoutJogo(1.6,()=>{ const x=tx(36),z=tz(5), ds=resta(), falar=()=>conversa(H.R2.reuniao,null,opcao(ds,d=>entrega(d,H.R2.entrega,H.FIM2,()=>H.REINICIO2))); ds.forEach((d,i)=>poeDeus(d,x+(i-.5)*3,z-(i-.5)*3,falar,{quer:()=>etapa===26})); });
  /* ───── run 3 ───── */
  if(e===33) pessoa('voz3','Dona Chinela',tx(6.8),tz(29.6),M.chinela(),()=>conversa(H.R3.vo,()=>{ tira('voz3'); recruta('chinela',(camp.vo||H.EXEMPLO.vo).equip); vai(34); }),{quer:()=>etapa===33});
  if(e===34){ const m=M.catarino(); m.raiz.scale.setScalar(.86); pessoa('cat3','Catarino',tx(L.meio[0]),tz(L.meio[1]),m,()=>conversa(H.R3.cat,()=>{ tira('cat3'); recruta('catarino',(camp.cat||H.EXEMPLO.cat).equip); vai(35); }),{quer:()=>etapa===34}); }
  if(e===35) H.TRAVAS.forEach((t,i)=>{ if(D.travas.includes(i)) return; const e=nasce('trava',tx(t.p[0]),tz(t.p[1]),t.h,t.h==='pombo'?.75:1.1); Object.assign(e,{nome:t.n,h:t.h,t:2,t2:4,ang:.785,passa:passaTrava,filtro:v=>quem!==t.h?t.nao:e.casca?'FECHADA':v,aoCair:()=>{ if(e.o){ some(e.o); e.o=null; } D.travas.push(i); toca('lenda'); onda(e.x,e.z,12,'#c8ff35',.9); if(D.travas.length===3) setTimeoutJogo(1,()=>{ abrePortao(); vai(36,'A quadra abriu'); }); else { alerta(`Travas: ${D.travas.length} de 3`,2.5); salva(true); } }}); });
  if(e===36){ const d=resta()[0]; ult=nasce('ultimo',tx(36),tz(4.4)); Object.assign(ult,{nome:nome(d),modo:'dorme',t:0,ang:.785,passa:passaUltimo,fase:0,solto:1,aoVoltar:()=>{ ult.fase=0; },filtro:v=>{ if(quem===ORDEM[ult.fase]) return v; if(!(ult.dica>tempo)){ ult.dica=tempo+4; alerta(`Escudo de ${C.HEROIS[ORDEM[ult.fase]].n}`,1.6); } return v*.2; }});
    ult.m.solto=(e,t)=>{ const m=e.m; m.corpo.position.y=.55+Math.sin(t*2.4)*.15; m.be.rotation.set(-1.1+Math.sin(t*5)*.2,0,.5); m.bd.rotation.set(-1.1-Math.sin(t*5)*.2,0,-.5); m.pe.rotation.x=.3; m.pd.rotation.x=.45; if(!m.esc3){ m.esc3=new T.Mesh(G.bola(1.5,18),new T.MeshBasicMaterial({transparent:true,opacity:.28,depthWrite:false})); m.esc3.position.y=1.6; m.raiz.add(m.esc3); } m.esc3.material.color.set(C.HEROIS[ORDEM[e.fase]].cor); m.esc3.visible=e.modo!=='dorme'; };
    ult.aoCair=()=>{ if(cur){ cena.remove(cur); cur=null; } D.ult=[ult.x,ult.z]; vai(37,'Acabou a pilha'); }; }
  if(e===37){ const d=resta()[0], [x,z]=D.ult||[tx(36),tz(4.4)]; poeDeus(d,x,z,()=>conversa(H.R3.escolha,null,Object.entries(H.FINAIS).map(([k,f])=>[f.b,()=>final(k)])),{quer:()=>etapa===37}); }
}
function final(k){ const f=H.FINAIS[k]; grava({fim:k}); segue(f.f,()=>{ poeEtapa(38); if(k==='teclado'){ $('fI').hidden=false; $('fI').placeholder='E então…'; }
  const zerar=()=>{ apagaSalvo(); zera(); location.reload(); }; telaFim(f.t,f.p,k==='teclado'?[['Escrever',()=>{ const t=$('fI').value.trim(); if(!t){ $('fI').focus(); return; } $('fI').hidden=true; toca('tecla'); telaFim(f.t,`“${t}”`,[['Jogar tudo de novo',zerar]]); }]]:[['Jogar tudo de novo',zerar]]); }); }
export function pula(r){ grava(r===2?{run:2,fora:['matheus'],vo:H.EXEMPLO.vo,cat:null}:{run:3,fora:['matheus','vilker'],vo:H.EXEMPLO.vo,cat:H.EXEMPLO.cat}); }

/* ═════ o que já está no mundo quando a run abre ═════ */
export function monta(){
  if(run===2){ const B=H.R2;
    objeto('bilhete','Bilhete na mesa','bilhete',...L.bilhete,()=>conversa(B.bilhete,()=>vai(21,'Pergunte aos vizinhos')),{ok:()=>etapa===20,quer:()=>1});
    const viz=(id,n,x,z,cor)=>pessoa(id,n,x,z,M.gente(cor),()=>{ if(etapa<21) return conversa([[id,'Menino, a sua vó deixou um bilhete na mesa. Lê primeiro.']]); if(D.falou.includes(id)) return conversa(B.vizinhoVolta); conversa(B[id],()=>{ D.falou.push(id); if(D.falou.length===3) vai(22,'Pegue o maçarico na oficina'); else { alerta(`Vizinhos: ${D.falou.length} de 3`,2); salva(true); } }); },{quer:()=>etapa===21&&!D.falou.includes(id)});
    viz('dirceu','Seu Dirceu',tx(L.dirceu[0]),tz(L.dirceu[1]),{camisa:'#8fb06a',cabelo:'#d8d3c6',calca:'#5a4a3a'}); viz('neide','Neide da Feira',tx(23),tz(2.35),{camisa:'#7a4aa0',calca:'#6d4a33',cabelo:'#8d8a88'}); viz('cida','Dona Cida',tx(L.cida[0]),tz(L.cida[1]),{camisa:'#d85a6a',calca:'#3f5a7a',cabelo:'#4a2f24'});
    B.bilhetes.forEach(([c,l,t],i)=>{ const o=objeto('papel','Bilhete','bilhete',c,l,()=>conversa([['bilhete',t]],()=>{ D.lidos.push(i); solta(o.x,o.z,{cafe:1,n:'Marmita da vó',cor:'#d8a070'}); }),{ok:()=>!D.lidos.includes(i),quer:()=>1,r:2.4}); });
    objeto('solda','Solda da vó','bilhete',35.5,8.75,n=>{ if(etapa<23) return conversa(B.portaoFalta); conversa(B.portao,()=>comecaTrans(n)); },{ok:()=>etapa<24&&!trans,quer:()=>etapa===23,q:'brava',falas:B.solda,falhou:'A solda esfriou. Tem que começar de novo.',fim:()=>{ abrePortao(); tira('solda'); vai(24); }});
    H.ENTULHO.forEach(([c,l],i)=>{ const e=nasce('entulho',tx(c),tz(l)); e.x=tx(c); e.z=tz(l); e.ang=0; e.ent=i; e.aoCair=()=>{ D.entulho.push(i); W.tiraSolido('ent'+i); toca('boom'); tremer(.6); estilhaco(e.x,1,e.z,['#a03a4a','#b98a54','#7fc3b4'],50,9,.3); alerta('Caminho livre',1.6); }; W.solido(e.x,e.z,1,4,'ent'+i); });
    H.CHINELOS.forEach(([c,l],i)=>{ const g=M.coisa('chinelo'); g.position.set(tx(c),0,tz(l)); g.rotation.y=i*1.7; cena.add(g); coisas.push(g); minas.push({i,g,x:tx(c),z:tz(l),t:0}); });
    /* ela já resolveu o Galo */ const g=M.galo(); g.raiz.position.set(tx(38.3),.4,tz(3.2)); g.raiz.rotation.set(0,2,1.45); g.raiz.scale.setScalar(.8); cena.add(g.raiz); coisas.push(g.raiz); W.solido(tx(38.3),tz(3.2),1.6,1.4); }
  if(run===3){ J.nivel=8; J.vida=C.HEROIS.pombo.vida+7*13;
    pessoa('npc','npc_02',tx(L.npc[0]),tz(L.npc[1]),(()=>{ const m=M.gente({camisa:'#c9c9d4',calca:'#a6a6ba',cabelo:'#b9b9c8',pele:'#dcdce4'}); m.te=1; return m; })(),()=>etapa===30?conversa(H.R3.npc,()=>vai(31,'Ligue as três antenas')):conversa(H.R3.npcVolta),{quer:()=>etapa===30});
    L.antenas.forEach(([c,l],i)=>objeto('antena','Antena','antena',c,l,n=>comecaCorrida(n),{i,ok:()=>etapa===31&&!D.antenas.includes(i)&&!corrida,quer:()=>1,alto:4.2}));
    const p=objeto('portal','Portal','portal',...L.portal,()=>conversa(H.R3.portal,()=>{ toca('cometa'); onda(J.x,J.z,8,'#23d7a0',.7); const q=W.maisPerto(tx(5),tz(30.8)); J.x=q[0]; J.z=q[1]; J.volta=[J.x,J.z]; onda(J.x,J.z,8,'#23d7a0',.7); vai(33,'De volta ao bairro'); }),{ok:()=>etapa===32,quer:()=>1,alto:4.2});
    portalLuz=new T.Mesh(new T.CircleGeometry(1.4,28),new T.MeshBasicMaterial({color:'#23d7a0',transparent:true,opacity:.7,side:2})); portalLuz.position.y=1.8; portalLuz.visible=false; p.g.add(portalLuz); } }
let portalLuz=null;

/* ═════ chinelos virados ═════ */
const minas=[]; function apagaMina(m){ m.fim=1; cena.remove(m.g); }
function estoura(m,t){ if(m.pavio||m.fim) return; m.pavio=1; toca('apito'); m.g.luz.color.set('#ffd23a'); zona(m.x,m.z,2.5,t,(x,z)=>{ apagaMina(m); D.minas.push(m.i); toca('boom'); tremer(.4); onda(x,z,2.8,'#ffd23a',.35); estilhaco(x,.6,z,['#2f6fd1','#ffd23a','#f3ead8'],18,8,.2); if(ate(x,z)<2.5) apanha(22); for(const e of [...inis]) if(e.vivo&&!e.d.chefe&&Math.hypot(e.x-x,e.z-z)-e.d.raio<2.8) machuca(e,55,{emp:7,sem:1}); }); }
export function tiroEm(x,z){ const m=minas.find(m=>!m.fim&&!m.pavio&&Math.hypot(m.x-x,m.z-z)<.8); if(m) estoura(m,.12); return !!m; }

/* ═════ a corrida das antenas ═════ */
let corrida=null; const cp=new Uint16Array(W.livre.length);
function comecaCorrida(n){ corrida={n,k:0,o:plano(anelG,'#23d7a0',.95),b:new T.Mesh(new T.CylinderGeometry(.5,.9,14,14,1,true),new T.MeshBasicMaterial({color:'#23d7a0',transparent:true,opacity:.35,depthWrite:false,side:2}))}; cena.add(corrida.b); corrida.o.scale.setScalar(2); alerta(H.R3.antena[0],1.6); toca('apito'); fala.length=0; proxSinal(); }
function proxSinal(){ const c=corrida; W.campo(J.x,J.z,70,cp); let q=[J.x,J.z]; for(let i=0;i<260;i++){ const a=R()*6.28,r=9+R()*10,x=J.x+Math.cos(a)*r,z=J.z+Math.sin(a)*r,k=W.ci(x,z); if(k>=0&&W.livre[k]&&cp[k]>26&&cp[k]<54){ q=[x,z]; break; } } [c.x,c.z]=q; c.t=c.m=4.8; c.o.position.set(c.x,.09,c.z); c.b.position.set(c.x,7,c.z); if(c.k===2||c.k===4) for(let i=0;i<2;i++){ const e=emboscada('cubo',c.x,c.z,4,R()*6.28,C.FORCA[30]); e.lacaio=e.viu=true; } }
function fimCorrida(ok){ const c=corrida; corrida=null; some(c.o); cena.remove(c.b); c.b.material.dispose(); $('voz').hidden=true; if(ok){ D.antenas.push(c.n.i); c.n.g.luz.color.set('#23d7a0'); toca('lenda'); onda(J.x,J.z,8,'#23d7a0',.7); solta(J.x,J.z,sorteia()); if(D.antenas.length===3) vai(32,'O portal ligou'); else { alerta(`Antenas: ${D.antenas.length} de 3`,2.4); salva(true); } } else { toca('nao'); alerta(H.R3.antena[1],2); } }
function passaCorrida(dt){ const c=corrida; if(!c) return; c.t-=dt; c.o.material.opacity=.6+Math.sin(tempo*9)*.3; c.o.scale.setScalar(1.4+c.t/c.m*1.6); legenda('pombo',`Barras de sinal: ${c.k} de 5`,Math.max(0,c.t/c.m)); if(ate(c.x,c.z)<2){ c.k++; toca('moeda'); onda(c.x,c.z,3,'#23d7a0',.3); if(c.k===5) return fimCorrida(true); proxSinal(); } else if(c.t<=0) fimCorrida(false); }

/* ═════ travas da run 3 ═════ cada uma pede um jeito de lutar */
function passaTrava(e,dt){ const d=ate(e.x,e.z); if(J.morta||d>17){ e.t=1.5; return; } e.viu=true; e.t-=dt; e.t2-=dt;
  if(e.h==='pombo'&&e.t<=0){ e.casca=e.casca?0:1; e.t=e.casca?2.6:2.8; toca(e.casca?'porta':'nivel'); }
  if(e.h==='catarino'){ if(!e.o){ e.o=plano(anelG,'#ff7a2a',.8); e.o.position.set(e.x,.09,e.z); e.o.scale.setScalar(5.6); } e.o.material.opacity=.5+Math.sin(tempo*8)*.3; if(e.t<=0){ e.t=.7; if(d<5.5){ apanha(e.d.dano*.8); estilhaco(J.x,.5,J.z,['#ff7a2a','#ffd23a'],8,4); } } }
  if(e.h==='chinela'&&e.t<=0){ e.t=2.6; for(const [a,b] of [[0,0],[2.6,0],[-2.6,0]]) zona(J.x+a,J.z+b,1.7,1,(x,z)=>{ if(ate(x,z)<1.8) apanha(e.d.dano); toca('boom'); estilhaco(x,.4,z,['#a9a69d','#8b8880'],12,6); },e); }
  if(e.t2<=0){ e.t2=9; if(vivos()<4) for(let i=0;i<2;i++){ const q=emboscada(i?'cubo':'rato',e.x,e.z,6,R()*6.28,2); q.lacaio=q.viu=true; onda(q.x,q.z,2,'#ff7a5a',.5); } } }

/* ═════ Geladeira Mãe ═════ não toma dano enquanto houver tomada ligada */
let mae=null; const tom=[]; const liga=(t,on)=>{ t.on=on; t.g.luz.color.set(on?'#ff3b2a':'#3a3f4a'); };
function gelo(e,as){ as.forEach(a=>{ const m=new T.Mesh(G.macia(.42,.42,.42,.06),new T.MeshStandardMaterial({color:'#c9f1ff'})); m.position.set(e.x,1.3,e.z); cena.add(m); tiros.push({m,x:e.x+Math.sin(a)*1.4,z:e.z+Math.cos(a)*1.4,a,v:8,t:2,dano:e.d.dano*.75}); }); toca('gira'); }
function passaMae(e,dt){ const dx=J.x-e.x,dz=J.z-e.z,d=Math.hypot(dx,dz), on=tom.some(t=>t.on); e.anda=0; e.bate=Math.max(0,e.bate-dt);
  if(e.modo==='dorme'){ if(d<13&&!J.morta){ acorda(e,'porta'); onda(e.x,e.z,9,'#8fe8ff',.7); if(!e.falou){ e.falou=1; conversa(H.R1.mae,()=>alerta('Desligue as três tomadas',2.6)); } } return; }
  if(J.morta) return; e.tonto=on?0:.2; if(!on){ e.livre-=dt; if(e.livre<=0){ tom.forEach(t=>liga(t,1)); alerta('Ela se ligou de novo',1.8); toca('pluga'); onda(e.x,e.z,7,'#8fe8ff',.5); } }
  e.t-=dt; e.ang+=angDif(e.ang,Math.atan2(dx,dz))*prende(dt*2.5,0,1); if(e.t>0) return; const n=e.golpes++, f2=e.vida<e.d.vida*.5, a=Math.atan2(dx,dz); e.t=(on?1.9:2.7)-(f2?.35:0);
  if(n%3===0){ e.bate=.7; gelo(e,(f2?[-.75,-.5,-.25,0,.25,.5,.75]:[-.5,-.25,0,.25,.5]).map(o=>a+o)); }
  else if(n%3===1) for(let i=0;i<(f2?5:3);i++){ const b=i*2.1, r=i?2.8:0; zona(J.x+Math.cos(b)*r,J.z+Math.sin(b)*r,1.7,1+i*.12,(x,z)=>{ if(ate(x,z)<1.8) apanha(e.d.dano*.8); toca('choque'); estilhaco(x,.4,z,['#dff6ff','#8fe8ff'],14,6); },e); }
  else if(vivos()<4) for(const k of f2?['rato','rato','botijao']:['rato','rato']){ const q=emboscada(k,e.x,e.z,6,R()*6.28,1.9); q.lacaio=q.viu=true; onda(q.x,q.z,2,'#ff7a5a',.5); } }

/* ═════ Dona Chinela, inimiga ═════ os mesmos golpes que o jogador usou, com o equipamento que ele juntou */
let vo=null; const naQuadra=()=>J.z<tz(7.3)&&J.x>tx(32.4);
function passaVo(e,dt){ const dx=J.x-e.x,dz=J.z-e.z,d=Math.hypot(dx,dz)||1, f2=e.vida<e.d.vida*.5, a=Math.atan2(dx,dz), bate=k=>e.d.dano*k*(R()<e.crit?1.6:1); e.anda=0; for(const k of ['bate','tiro','grito']) e[k]=Math.max(0,(e[k]||0)-dt);
  if(e.modo==='dorme'){ e.ang+=angDif(e.ang,a)*prende(dt*3,0,1); if(naQuadra()&&!J.morta){ acorda(e,'falei'); if(!e.falou){ e.falou=1; conversa(H.R2.confronto); } } return; }
  if(J.morta) return; if(e.tonto>0){ e.tonto=0; if(e.modo==='para') e.t+=.35; } e.t-=dt;
  if(e.rola>0){ e.rola-=dt; move(e,e.rd[0]*15*dt,e.rd[1]*15*dt); return; }
  if(e.modo==='para'){ e.ang+=angDif(e.ang,a)*prende(dt*8,0,1); if(d>2.6&&e.t<.9) anda(e,dx/d,dz/d,1,dt); if(e.t>0) return; const n=e.golpes++;
    if(e.cafe&&e.vida<e.d.vida*.4){ e.cafe=0; e.modo='cafe'; e.t=2.4; e.v0=e.vida; numero(e.x,3.4,e.z,'CAFEZINHO','#d8a070',1.4); alerta('Ela vai tomar café. Interrompe!',2); toca('cafe'); return; }
    if(n%6===5){ const l=R()<.5?1:-1; e.rola=.34; e.rd=[dz/d*l,-dx/d*l]; toca('gira'); if(e.lenda('eletrica')&&d<4) apanha(bate(.5)); e.t=.35; return; }
    const op=n%5===2?'rodopio':n%5===4?'falei':d<4.6?'tamanco':'corretivo'; e.modo=op; e.a=e.ang=a;
    if(op==='tamanco'){ e.t=.55; zona(e.x+Math.sin(a)*1.7,e.z+Math.cos(a)*1.7,2.1,.55,(x,z)=>{ e.bate=e.bateM=.4; e.bate*=.6; e.lado=!e.lado; toca('gira'); if(ate(x,z)<2.2) apanha(bate(1)); },e); }
    if(op==='corretivo'){ e.t=.85; (e.lenda('triplo')?[-.28,0,.28]:[0]).forEach(o=>faixa(e.x,e.z,a+o,13,1.5,.85,e,()=>{ e.tiro=.35; toca('tiro'); const m=M.tamanco(); m.scale.setScalar(.8); m.position.set(e.x,1.1,e.z); cena.add(m); tiros.push({m,x:e.x+Math.sin(a+o)*.8,z:e.z+Math.cos(a+o)*.8,a:a+o,v:18,t:.8,dano:bate(1.15),tam:1}); })); }
    if(op==='rodopio'){ e.t=.7; e.gt=0; numero(e.x,3.2,e.z,'!','#ff5a3a',1.8); }
    if(op==='falei'){ e.t=.75; e.pegou=false; } }
  else if(e.modo==='tamanco'){ if(e.t<=-.25){ if(f2&&!e.dois){ e.dois=1; e.modo='para'; e.t=.05; e.golpes--; } else { e.dois=0; e.modo='para'; e.t=f2?.55:.85; } } }
  else if(e.modo==='corretivo'){ if(e.t<=-.1){ e.modo='para'; e.t=.8; } }
  else if(e.modo==='rodopio'){ if(e.t<=0&&!(e.gira>0)&&!e.jg){ e.jg=1; e.gira=f2?2.8:2.2; } if(e.gira>0){ e.gira-=dt; e.gt-=dt; anda(e,dx/d,dz/d,1.12,dt); if(e.gt<=0){ e.gt=.42; toca('gira'); if(d<2.8) apanha(bate(.55)); } if(e.gira<=0){ e.gira=0; e.jg=0; e.modo='para'; e.t=1.7; numero(e.x,3.2,e.z,'AI, A COLUNA','#ffd23a',1.3); } } }
  else if(e.modo==='falei'){ if(e.t<=0&&!e.o){ e.grito=.5; toca('falei'); tremer(.4); numero(e.x,3.4,e.z,'JÁ FALEI!','#ffd84a',2); e.o=plano(anelG,'#ff5a3a',.9); e.r=1.2; } if(e.o){ e.r+=9.5*dt; e.o.position.set(e.x,.1,e.z); e.o.scale.setScalar(e.r+.4); if(!e.pegou&&Math.abs(d-e.r)<.6&&apanha(bate(e.lenda('eco')?1.3:.9))) e.pegou=true; if(e.r>11){ some(e.o); e.o=null; e.modo='para'; e.t=.8; } } }
  else if(e.modo==='cafe'){ if(e.v0-e.vida>e.d.vida*.06){ e.modo='para'; e.t=1.6; numero(e.x,3.4,e.z,'DERRAMOU!','#c8ff35',1.5); toca('dano'); } else if(e.t<=0){ e.vida=Math.min(e.d.vida,e.vida+e.d.vida*.2); numero(e.x,3.4,e.z,'+'+Math.round(e.d.vida*.2),'#a8f060',1.5); toca('nivel'); e.modo='para'; e.t=.8; } } }

/* ═════ o último deus ═════ o escudo troca de cor: cada terço da vida pede um personagem */
let ult=null, cur=null; const ORDEM=['pombo','catarino','chinela'];
function passaUltimo(e,dt){ const dx=J.x-e.x,dz=J.z-e.z,d=Math.hypot(dx,dz)||1, a=Math.atan2(dx,dz); e.anda=0;
  if(e.modo==='dorme'){ if(naQuadra()&&!J.morta){ acorda(e,'cometa'); if(!e.falou){ e.falou=1; conversa(H.R3.ultimo); } } return; }
  const f=e.vida>e.d.vida*.66?0:e.vida>e.d.vida*.33?1:2; if(f!==e.fase){ e.fase=f; onda(e.x,e.z,9,C.HEROIS[ORDEM[f]].cor,.8); toca('troca'); tremer(.5); alerta(`O escudo mudou: ${C.HEROIS[ORDEM[f]].n}`,2.2); sopra('fora1',f===1?'Troquei a cor! Eles nunca vão perceber.':'Acabou a cor. Alguém pegou a pilha do controle da TV?'); }
  if(J.morta) return; e.tonto=0; e.t-=dt; e.ang+=angDif(e.ang,a)*prende(dt*5,0,1); if(d<5) anda(e,-dx/d,-dz/d,.8,dt);
  if(e.cl>0){ e.ct-=dt; if(e.ct<=0){ e.ct=.55; e.cl--; if(!cur){ cur=M.cursor(); cena.add(cur); } const x=J.x,z=J.z; cur.alvo=[x,z]; zona(x,z,1.8,.8,(x,z)=>{ toca('clique'); onda(x,z,2.4,'#fff',.25); tremer(.2); if(cur) cur.position.y=1.2; if(ate(x,z)<1.9) apanha(e.d.dano*.8); },e); } }
  if(e.t>0||e.cl>0) return; const n=e.golpes++%4; e.t=2.4-f*.3;
  if(n===0||n===2&&vivos()>=4){ e.cl=4+f; e.ct=0; numero(e.x,4,e.z,'CLIQUE','#fff',1.4); }
  else if(n===1){ numero(e.x,4,e.z,'DELETE','#ff5a3a',1.6); const b=R()*3.14, vx=Math.sin(b), vz=Math.cos(b), lx=vz, lz=-vx; for(let i=-1;i<2;i++){ const X=J.x+lx*i*5.2-vx*12, Z=J.z+lz*i*5.2-vz*12; faixa(X,Z,b,24,2.8,1.25,e,()=>{ const px=J.x-X,pz=J.z-Z, l=px*vx+pz*vz, s=Math.abs(px*lx+pz*lz); if(l>0&&l<24&&s<1.5) apanha(e.d.dano); if(i===0){ toca('boom'); tremer(.4); } for(let k=0;k<6;k++) estilhaco(X+vx*k*4,.3,Z+vz*k*4,['#fff','#d3d5e2'],4,4,.2); }); } }
  else if(n===2){ numero(e.x,4,e.z,'CTRL+V','#ff4fd8',1.6); for(const k of ['cubo','cubo','botijao']){ const q=emboscada(k,e.x,e.z,5,R()*6.28,2.1); q.lacaio=q.viu=true; onda(q.x,q.z,2,'#ff4fd8',.5); } }
  else { numero(e.x,4,e.z,'ARRASTAR','#8fe8ff',1.6); e.pux=1.3; zona(e.x,e.z,4.6,1.4,(x,z)=>{ toca('boom'); tremer(.5); if(ate(x,z)<4.7) apanha(e.d.dano*1.1); estilhaco(x,.5,z,['#8fe8ff','#fff'],30,9); },e); } }

/* ═════ a cada passo ═════ */
export function passa(dt){ passaFala(dt); passaCorrida(dt);
  for(const m of minas) if(!m.fim&&!m.pavio&&!J.morta&&ate(m.x,m.z)<1.7) estoura(m,.75);
  if(ult?.pux>0&&ult.vivo){ ult.pux-=dt; const d=ate(ult.x,ult.z)||1; if(d>2&&!J.rola) move(J,(ult.x-J.x)/d*4.2*dt,(ult.z-J.z)/d*4.2*dt); }
  if(etapa===10){ const v=npc('vinicius'); if(v&&!J.morta&&ate(v.x,v.z)<7.5){ sopra('vinicius',H.R1.fuga[D.fuga]); if(D.fuga===3) vai(11,'Ele cansou'); else { onda(v.x,v.z,5,CORD.vinicius,.6); estilhaco(v.x,1,v.z,[CORD.vinicius,'#fff'],24,8); toca('cometa'); for(const k of ['rato','rato','botijao','geladeira'].slice(0,2+D.fuga)){ const q=emboscada(k,v.x,v.z,4,R()*6.28,2.2); q.viu=q.lacaio=true; } D.fuga++; const [c,l]=L.fuga[D.fuga], p=W.maisPerto(tx(c),tz(l)); v.x=p[0]; v.z=p[1]; v.m.raiz.position.set(v.x,0,v.z); alerta('Ele correu!',1.8); salva(true); } } }
  if(etapa===22&&!D.mac&&!inis.some(e=>e.vivo&&e.extra==='mac')&&!D.macT){ D.macT=1; if(!document.hidden) setTimeoutJogo(1,()=>{ D.macT=0; if(!D.mac&&!alvoMac()) solta(J.x,J.z,{missao:'mac',n:'Maçarico',cor:'#c8ff35'}); }); }
  if(run===3&&etapa===35&&!D.sumiu&&ate(tx(22.6),tz(4))<8&&!inis.some(e=>e.viu&&e.vivo&&e.perto&&!e.d.parado)){ D.sumiu=1; conversa(H.R3.sumiu); } }
import {quedas} from './jogo.js'; const alvoMac=()=>quedas.some(q=>q.it.missao==='mac');
export function pegou(k){ if(k==='mac'){ D.mac=1; vai(23,'Maçarico: corte a solda do portão'); } }
export function anima(dt,obj){ for(const g of gentes){ const m=g.m; if(g.sumindo){ g.sumindo-=dt*.9; if(g.sumindo<=.02){ tira(g.id); continue; } } const vis=obj>.05&&ate(g.x,g.z)<45; m.raiz.visible=vis; if(!vis) continue; if(g.senta){ m.k=1; posa(m,{x:g.x,z:g.z,ang:m.raiz.rotation.y,morta:1},dt); m.raiz.scale.setScalar(Math.max(.001,obj)); continue; }
    const k=m.k0*obj*(g.sumindo??1); m.raiz.scale.set(k,k*(g.sumindo?2-g.sumindo:1),k); m.corpo.position.y=Math.sin(tempo*2+g.x)*.03; if(m.te){ m.be.rotation.z=1.571; m.bd.rotation.z=-1.571; } else if(!m.arma||m.tipo==='catarino'){ m.be.rotation.z=.15+Math.sin(tempo*2.4+g.z)*.08; m.bd.rotation.z=-.15-Math.sin(tempo*2+g.z)*.08; if(g.deus&&etapa===10){ m.be.rotation.z=2.6; m.bd.rotation.z=-2.6; m.raiz.rotation.y+=Math.sin(tempo*18)*.05; } } }
  for(const g of coisas) g.visible=obj>.05&&ate(g.position.x,g.position.z)<48; NPCS.forEach(n=>{ if(n.id==='bilhete'||n.id==='papel') n.g.visible=n.g.visible&&!!n.ok(); });
  if(portalLuz){ portalLuz.visible=etapa>=32; portalLuz.material.opacity=.55+Math.sin(tempo*4)*.2; } if(cur){ if(cur.alvo){ const p=cur.position; p.x+=(cur.alvo[0]-p.x)*prende(dt*9,0,1); p.z+=(cur.alvo[1]-p.z)*prende(dt*9,0,1); p.y+=(5-p.y)*prende(dt*5,0,1); } cur.visible=!!ult?.vivo&&ult.modo!=='dorme'; } }

/* ═════ missão, seta e mapa ═════ */
export const missao=e=>({8:['A luz verde','Vá até o beco das geladeiras e veja quem acendeu.'],9:['O segundo deus','Fale com quem saiu da geladeira.'],10:['O terceiro deus',`Alcance o Vinicius. Ele fugiu ${D.fuga} ${D.fuga===1?'vez':'vezes'}.`],11:['O terceiro deus','Fale com o Vinicius, no campinho.'],12:['O dono do prego','Escolha um deus, na pracinha do meio.'],13:['Fim','…'],
  20:['A vó sumiu','Leia o bilhete na mesa da pracinha.'],21:['A vó surtou?',`Vizinhos: ${D.falou.length} de 3. Atire nos chinelos virados.`],22:['Solda de vó','Pegue o maçarico com a geladeira da oficina.'],23:['Solda de vó',trans?'Corte a solda. Não saia do círculo.':'Corte a solda do portão da quadra.'],24:['De castigo','Enfrente a Dona Chinela.'],25:['De castigo','Fale com a vó.'],26:['A Última Fita Isolante','Escolha quem fica com a fita.'],
  30:['Pasta “Cortados”','Fale com o npc_02.'],31:['Pasta “Cortados”',`Antenas: ${D.antenas.length} de 3. Corra atrás do sinal.`],32:['Pasta “Cortados”','Entre no portal.'],33:['Quem chamou','Fale com a Dona Chinela, na pracinha.'],34:['Quem chamou','Encontre o Catarino, na pracinha do meio.'],35:['Uma trava para cada um',`Travas: ${D.travas.length} de 3. Troque de personagem ${toque?'pelo nome':'com R'}.`],36:['O último deus','A cor do escudo diz quem deve bater.'],37:['O último deus','Decida o que fazer.'],38:['Fim','…']})[e]||['',''];
const vizs=()=>NPCS.filter(n=>['dirceu','neide','cida'].includes(n.id)&&!D.falou.includes(n.id)), ants=()=>NPCS.filter(n=>n.id==='antena'&&!D.antenas.includes(n.i)), trv=()=>inis.filter(e=>e.tipo==='trava'&&e.vivo);
export function alvo(e){ return ({8:()=>mae&&mae.modo!=='dorme'&&perto(tom.filter(t=>t.on))||mae,9:()=>npc('vilker'),10:()=>npc('vinicius'),11:()=>npc('vinicius'),12:()=>npc('vilker'),20:()=>npc('bilhete'),21:()=>perto(vizs()),22:()=>inis.find(e=>e.vivo&&e.extra==='mac'),23:()=>npc('solda'),24:()=>vo,25:()=>npc('vo'),26:()=>gentes.find(g=>g.deus),
  30:()=>npc('npc'),31:()=>corrida||perto(ants()),32:()=>npc('portal'),33:()=>npc('voz3'),34:()=>npc('cat3'),35:()=>perto(trv()),36:()=>ult,37:()=>gentes.find(g=>g.deus)})[e]?.()||null; }
export const marcas=e=>e===21?vizs():e===31&&!corrida?ants():e===35?trv():null;
export const est3=()=>({corrida,ORDEM,mae,vo,ult,tom,minas,travas:H.TRAVAS});
