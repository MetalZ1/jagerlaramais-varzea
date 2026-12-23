import {T,G,Peca,grupo,rnd,lerp,prende,angDif,MAT} from './kit.js';
import * as M from './modelos.js';
import * as W from './mundo.js';
import * as C from './conteudo.js';
import {toca,liga,alterna,banda,tenso} from './som.js';
const $=i=>document.getElementById(i), {tx,tz}=W, R=Math.random;
const leve=matchMedia('(pointer:coarse)').matches||Math.min(innerWidth,innerHeight)<560;
let toque=matchMedia('(pointer:coarse)').matches; if(toque) document.body.classList.add('toque');

/* ═════ cena ═════ */
const ren=new T.WebGLRenderer({canvas:$('tela'),antialias:!leve,powerPreference:'high-performance'});
ren.setPixelRatio(Math.min(devicePixelRatio,leve?1.6:1.75)); ren.shadowMap.enabled=true; ren.shadowMap.type=T.PCFShadowMap;
ren.toneMapping=T.ACESFilmicToneMapping; ren.toneMappingExposure=1.12;
const cena=new T.Scene(), cam=new T.PerspectiveCamera(38,1,.5,160), CEU=new T.Color('#8fc4dc'), NADA=new T.Color('#0c0a0d');
cena.background=new T.Color(NADA); cena.fog=new T.Fog('#8fc4dc',60,120);
const sol=new T.DirectionalLight('#ffe2b0',3.3), ceu=new T.HemisphereLight('#bfe0f2','#a8794f',1.55);
sol.castShadow=true; sol.shadow.mapSize.setScalar(leve?1024:2048); Object.assign(sol.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:90}); sol.shadow.bias=-.0006; sol.shadow.normalBias=.05;
cena.add(sol,sol.target,ceu);
const mundo=W.montaMundo(cena,leve);
const sobre=$('sobre'), g2=sobre.getContext('2d'); let LW,LH;
function ajusta(){ LW=innerWidth;LH=innerHeight; ren.setSize(LW,LH,false); cam.aspect=LW/LH; cam.updateProjectionMatrix(); const d=Math.min(devicePixelRatio,2); sobre.width=LW*d; sobre.height=LH*d; g2.setTransform(d,0,0,d,0,0); }
addEventListener('resize',ajusta); ajusta();

/* ═════ estado ═════ */
let est='capa', tempo=0, inicio=0, etapa=0, fusiveis=0, abates=0, mortes=0, congela=0, treme=0, avisoT=0, escolhaFim='';
let zoom=toque?30:26, camAlvo=new T.Vector3(tx(6),0,tz(15)), camDist=44, camDir=new T.Vector3(13,16.5,13).normalize(), camQ={alvo:camAlvo.clone(),dist:44,dir:camDir.clone()};
const DIR=new T.Vector3(13,16.5,13).normalize(), PERTO=new T.Vector3(1,.42,1).normalize(), BAIXA=new T.Vector3(1,.3,1).normalize();
let mundoT=0,mundoV=0,objT=0,objV=0;
const heroi=M.chinela(); heroi.raiz.scale.setScalar(.001); cena.add(heroi.raiz);
const INI=[tx(5.2),tz(16.1)];
const J={x:INI[0],z:INI[1],ang:.785,vida:100,pac:100,nivel:1,xp:0,cafe:3,cafeC:0,equip:{},bolsa:[],cds:{},anda:0,
  bate:0,bateu:false,gira:0,rola:0,rolaCd:0,rolaDir:[0,0],inv:0,tiro:0,grito:0,morta:0,alvo:null,destino:null,cp:null,pede:null};
const xpPede=n=>50+35*(n-1);
const soma=k=>Object.values(J.equip).reduce((a,i)=>a+(i?.af[k]||0),0), tem=id=>Object.values(J.equip).some(i=>i?.lenda===id);
const vidaMax=()=>100+(J.nivel-1)*13+soma('vida'), dano=()=>10+J.nivel*2+soma('dano'), casca=()=>soma('casca'), crit=()=>.08+soma('crit')/100, veloc=()=>6*(1+soma('vel')/100), regen=()=>9*(1+soma('pac')/100);

/* ═════ efeitos ═════ */
const NP=420, part=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial(),NP), ps=Array.from({length:NP},()=>({v:0})), M4=new T.Matrix4(), CR=new T.Color(), Q=new T.Quaternion(), EU=new T.Euler(), V=new T.Vector3(), V2=new T.Vector3(); let pi=0;
for(let i=0;i<NP;i++) part.setColorAt(i,CR.set('#fff')); part.frustumCulled=false; cena.add(part);
function estilhaco(x,y,z,cores,n=10,f=5,t=.16){ for(let i=0;i<n;i++){ const p=ps[pi]; const a=R()*6.28,u=R(); Object.assign(p,{x,y,z,vx:Math.cos(a)*f*u,vy:2+R()*f,vz:Math.sin(a)*f*u,v:.5+R()*.45,m:1,t:t*(.5+R()),r:R()*6}); p.m=p.v; part.setColorAt(pi,CR.set(cores[i%cores.length])); pi=(pi+1)%NP; } part.instanceColor.needsUpdate=true; }
const nums=[]; const numero=(x,y,z,t,c,k=1)=>nums.push({x:x+(R()-.5)*.7,y,z,t,c,k,v:.9});
const discoG=new T.CircleGeometry(1,40), anelG=new T.RingGeometry(.86,1,48); discoG.rotateX(-1.5708); anelG.rotateX(-1.5708);
const plano=(geo,cor,op)=>{ const o=new T.Mesh(geo,new T.MeshBasicMaterial({color:cor,transparent:true,opacity:op,depthWrite:false})); o.position.y=.06; o.renderOrder=2; cena.add(o); return o; };
const ondas=[]; const onda=(x,z,r,cor,t=.4)=>{ const o=plano(anelG,cor,.9); o.position.set(x,.09,z); ondas.push({o,r,t,m:t}); };
const zonas=[]; /* chão vermelho: avisa antes de doer */
function zona(x,z,r,t,fn){ const a=plano(discoG,'#d2301c',.24), b=plano(discoG,'#ff5a3a',.42), c=plano(anelG,'#ffd0a0',.9); for(const o of [a,b,c]){ o.position.x=x;o.position.z=z;o.scale.setScalar(r); } b.position.y=.07; c.position.y=.08; zonas.push({os:[a,b,c],b,r,t,m:t,fn}); }
function faixa(x,z,ang,comp,larg,t){ const o=plano(new T.PlaneGeometry(larg,comp).rotateX(-1.5708).translate(0,0,comp/2),'#d2301c',.4); o.position.set(x,.07,z); o.rotation.y=ang; zonas.push({os:[o],b:null,r:1,t,m:t,fn(){}}); }
const some=o=>{ cena.remove(o); o.material?.dispose?.(); };
const guia=plano(new T.PlaneGeometry(1.1,11).rotateX(-1.5708).translate(0,0,6.3),'#ffd23a',.5); guia.visible=false;
const mira=plano(anelG,'#f3e6c8',0), fx=plano(new T.RingGeometry(1.1,2.9,24,1,-1,2).rotateX(-1.5708),'#fff2d0',0), giro=plano(new T.RingGeometry(1.2,3.1,40,1,0,5).rotateX(-1.5708),'#fff2d0',0);
const alerta=(t,s=2.2)=>{ $('aviso').textContent=t; $('aviso').style.opacity=1; avisoT=s; };

/* ═════ inimigos ═════ */
const FAZ={rato:()=>M.rato(),geladeira:()=>M.geladeira(),ratao:()=>M.rato(1),duplex:()=>M.geladeira(1),galo:()=>M.galo()};
const inis=[], mortos=[]; let boss=null;
function nasce(tipo,x,z,extra){ const d=C.TIPOS[tipo], m=FAZ[tipo](), p=W.maisPerto(x,z)||[x,z]; if(d.elite) m.raiz.scale.setScalar(tipo==='ratao'?1.75:1.35);
  const e={tipo,d,m,x:p[0],z:p[1],ox:p[0],oz:p[1],ang:R()*6,vida:d.vida,cd:R(),bate:0,flash:0,tonto:0,lento:0,kx:0,kz:0,fase:R()*9,viu:false,extra,vivo:true}; m.raiz.position.set(e.x,0,e.z); cena.add(m.raiz); inis.push(e); return e; }
C.ONDAS.forEach(([t,c,l,x],i)=>nasce(t,tx(c),tz(l),x).idx=i);
boss=nasce('galo',tx(21),tz(3.6)); boss.ang=.785; boss.modo='dorme'; boss.t=0; boss.golpes=0;
const cat=M.gente({camisa:'#d99a2b',crianca:1}); const CAT=[tx(6.6),tz(14.6)]; cat.raiz.position.set(CAT[0],0,CAT[1]); cat.raiz.scale.setScalar(.001); cena.add(cat.raiz);
const NPCS=[{id:'cat',n:'Catarino',x:CAT[0],z:CAT[1],r:2.4,ok:()=>1},{id:'quadro',n:'Quadro de luz',x:mundo.quadro.position.x,z:mundo.quadro.position.z+.3,r:2.8,ok:()=>etapa<3}];
W.solido(CAT[0],CAT[1],.2,.2); W.refazGrade();
let deus=null;

function machuca(e,v,op={}){ if(!e.vivo||e.modo==='dorme') return; let c=R()<crit(); if(c) v*=tem('virado')?3:2; v=Math.max(1,Math.round(v*(.9+R()*.2))); e.vida-=v; e.flash=.12; e.viu=true;
  numero(e.x,e.d.chefe?4.2:2.1*(e.d.elite?1.4:1),e.z,v,c?'#ffd23a':'#fff6e0',c?1.5:1); toca(c?'crit':'bate'); if(!op.sem) congela=Math.max(congela,c?.06:.028); if(c) treme=Math.max(treme,.18);
  estilhaco(e.x,1,e.z,e.tipo==='galo'?['#a9a69d','#8b8880','#c4693f']:/^(gel|dup)/.test(e.tipo)?['#dff6ff','#7fc3b4','#fff']:['#e8c23a','#2b2b2e','#d23b3b'],c?10:5);
  if(!e.d.chefe){ const d=Math.hypot(e.x-J.x,e.z-J.z)||1, f=(op.emp??4)*(e.d.elite?.35:1); e.kx=(e.x-J.x)/d*f; e.kz=(e.z-J.z)/d*f; if(op.tonto) e.tonto=op.tonto*(e.d.elite?.6:1); }
  if(op.corpo&&soma('roubo')) cura(soma('roubo'),true);
  if(e.vida<=0) morre(e); }
function morre(e){ e.vivo=false; if(e.idx!==undefined) mortos.push(e.idx); e.cai=.5; abates++; toca('morre'); ganhaXp(e.d.xp); estilhaco(e.x,.8,e.z,/^(rat)/.test(e.tipo)?['#6f6a72','#d23b3b','#2f6fd1','#e8c23a']:['#e9e2cf','#7fc3b4','#a9adb0'],e.d.chefe?70:16,e.d.chefe?11:6,e.d.chefe?.4:.18);
  if(e.extra==='fus'){ solta(e.x,e.z,{fus:1,n:'Fusível',cor:'#c8ff35'}); solta(e.x,e.z,sorteia(2)); solta(e.x,e.z,{cafe:1,n:'Cafezinho',cor:'#d8a070'}); }
  else if(e.d.chefe){ treme=1; congela=.25; tenso.v=0; $('chefe').hidden=true; inis.forEach(o=>{ if(o.lacaio&&o.vivo){ o.vida=0; morre(o); } }); solta(e.x,e.z,{prego:1,n:'O Primeiro Prego',cor:'#ff8a2a'}); solta(e.x,e.z,sorteia(3)); solta(e.x,e.z,sorteia(2)); alerta('O Galo virou entulho',3); }
  else { const r=R(); if(!e.lacaio&&r<.24) solta(e.x,e.z,sorteia()); else if(r<.34) solta(e.x,e.z,{cafe:1,n:'Cafezinho',cor:'#d8a070'}); } }
function ganhaXp(v){ J.xp+=v; while(J.xp>=xpPede(J.nivel)){ J.xp-=xpPede(J.nivel); J.nivel++; J.vida=vidaMax(); J.pac=100; alerta(`Nível ${J.nivel}`); toca('nivel'); onda(J.x,J.z,5,'#c8ff35',.7); estilhaco(J.x,1,J.z,['#c8ff35','#f3e6c8'],24,7); } }
function cura(v,q){ const a=J.vida; J.vida=Math.min(vidaMax(),J.vida+v); if(!q&&J.vida-a>=1) numero(J.x,2.8,J.z,'+'+Math.round(J.vida-a),'#a8f060',1.1); }
function apanha(v){ if(J.morta||J.inv>0||est!=='jogo') return false; v=Math.max(1,Math.round(v*(.9+R()*.2)-casca())); J.vida-=v; J.inv=.25; J.dor=.35; heroi.flash=.12; treme=Math.max(treme,.22); numero(J.x,2.7,J.z,v,'#ff7a5a',1.15); toca('dano');
  if(J.vida<=0){ J.vida=0; J.morta=3; mortes++; J.destino=J.alvo=J.pede=null; J.gira=0; alerta('A vó foi sentar um pouco',2.8); } return true; }

/* ═════ itens ═════ */
const quedas=[];
function sorteia(min=0){ let r=R()*100,q=0; for(let i=0,a=0;i<4;i++){ a+=C.RAR[i].p; if(r<a){ q=i; break; } } q=Math.max(q,min); const sl=Object.keys(C.SLOTS); let s=sl[R()*4|0], L=J.nivel, it={rar:q,af:{},lenda:null};
  if(q===3){ const l=C.LENDAS[R()*C.LENDAS.length|0]; s=l.s; it.lenda=l.id; it.n=l.n; it.txt=l.d; } else it.n=`${C.BASES[s][R()*4|0]}${q?' '+C.SUFIXO[R()*C.SUFIXO.length|0]:''}`;
  it.s=s; const ks=Object.keys(C.AFIXOS).filter(k=>C.AFIXOS[k].s.includes(s)).sort((a,b)=>(b==='dano'&&s==='arma')-(a==='dano'&&s==='arma')||R()-.5).slice(0,C.RAR[q].af);
  ks.forEach(k=>it.af[k]=Math.max(1,Math.round(C.AFIXOS[k].v(L)*(.75+R()*.5)*(1+q*.14)))); it.cor=C.RAR[q].cor; return it; }
const poderIt=i=>i?Object.entries(i.af).reduce((a,[k,v])=>a+v/C.AFIXOS[k].v(1),0)+(i.lenda?4:0):0;
function solta(x,z,it){ const a=R()*6.28,p=W.maisPerto(x+Math.cos(a)*1.5,z+Math.sin(a)*1.5)||[x,z], g=grupo(cena,x,.3,z), k=new Peca();
  if(it.cafe) k.add(G.cil(.2,.15,.28,12),'#f3ead8',[0,.1,0]).add(G.cil(.17,.17,.02,12),'#4a2a1a',[0,.24,0]).add(G.aro(.09,.03,10),'#f3ead8',[.22,.1,0]);
  else if(it.fus) k.add(G.cil(.14,.14,.6,12),'#eaf8ff',[0,.2,0],[0,0,1]).add(G.cil(.17,.17,.16,12),'#d9a93a',[.25,.36,0],[0,0,1]).add(G.cil(.17,.17,.16,12),'#d9a93a',[-.25,.04,0],[0,0,1]);
  else if(it.prego) k.add(G.cil(.09,.02,1.5,8),'#ffb04a',[0,.8,0]).add(G.cil(.26,.26,.1,12),'#ffb04a',[0,1.55,0]);
  else k.add(G.macia(.55,.4,.4,.06),it.cor,[0,.15,0]).add(G.macia(.58,.08,.43,.03),'#6d4a33',[0,.2,0]);
  g.add(k.malha()); if(it.rar>=2||it.fus||it.prego){ const f=new T.Mesh(new T.CylinderGeometry(.13,.2,7,10,1,true),new T.MeshBasicMaterial({color:it.cor,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending,side:2})); f.position.y=3.5; g.add(f); }
  quedas.push({it,g,x:p[0],z:p[1],x0:x,z0:z,t:0,ret:null}); if(it.rar===3||it.prego) toca('lenda'); }
function pega(q){ const i=q.it; if(i.cafe){ if(J.cafe>=5) return false; J.cafe++; toca('moeda'); }
  else if(i.fus){ fusiveis++; toca('lenda'); alerta(`Fusível ${fusiveis} de 3`); mundo.luzes.slice(0,fusiveis).forEach(l=>l.material.color.set('#c8ff35')); if(fusiveis>=3&&etapa<=1) etapa=2; }
  else if(i.prego){ toca('lenda'); etapa=4; alerta('Item lendário: O Primeiro Prego',3); chegaDeus(); }
  else { if(J.bolsa.length>=14){ alerta('Bolsa cheia'); toca('nao'); q.nega=2; return false; } J.bolsa.push(i); toca('item'); if(!J.equip[i.s]) equipa(i); if(!$('bolsa').hidden) desenhaBolsa(); }
  cena.remove(q.g); quedas.splice(quedas.indexOf(q),1); return true; }
function equipa(i){ const k=J.bolsa.indexOf(i); if(k>=0) J.bolsa.splice(k,1); if(J.equip[i.s]) J.bolsa.push(J.equip[i.s]); J.equip[i.s]=i; J.vida=Math.min(J.vida,vidaMax()); }
const ICO={arma:'<path d="M4 25q2-7 9-8l8-9q6-2 8 3l3 10q0 5-5 6L7 31q-4 0-3-6z" fill="#c4532d" stroke="#f3e6c8" stroke-width="2"/>',avental:'<path d="M12 5h12l2 9 4 16H6l4-16z" fill="#d9c49a" stroke="#f3e6c8" stroke-width="2"/><path d="M11 19h14v6H11z" fill="#a8895a"/>',oculos:'<circle cx="10" cy="18" r="6.500" fill="#6fb4ff55" stroke="#ffd84a" stroke-width="2.500"/><circle cx="26" cy="18" r="6.500" fill="#6fb4ff55" stroke="#ffd84a" stroke-width="2.500"/><path d="M16 17q2-2 4 0" stroke="#ffd84a" stroke-width="2.500" fill="none"/>',meia:'<path d="M13 4h11v16q0 3-4 5l-7 6q-6 2-7-3 0-3 7-8z" fill="#2f9a86" stroke="#f3e6c8" stroke-width="2"/><path d="M13 9h11M13 14h11" stroke="#e8a03a" stroke-width="3"/>',
  corretivo:'<path d="M3 24q2-7 9-8l7-7q5-2 7 2l2 8q0 4-4 5L7 30q-4 0-4-6z" fill="#c4532d" stroke="#f3e6c8" stroke-width="2"/><path d="M28 6l5-3M30 11h5M27 3l1-3" stroke="#ffd84a" stroke-width="2.500"/>',rodopio:'<path d="M18 5a13 13 0 1 1-12 8" fill="none" stroke="#f3e6c8" stroke-width="3.500"/><path d="M2 16l4-9 6 7z" fill="#f3e6c8"/><circle cx="18" cy="18" r="5" fill="#c8ff35"/>',falei:'<path d="M4 14h7l11-8v24l-11-8H4z" fill="#ffd84a" stroke="#f3e6c8" stroke-width="2"/><path d="M26 12q4 6 0 12M30 8q7 10 0 20" stroke="#f3e6c8" stroke-width="2.500" fill="none"/>',cafe:'<path d="M6 13h19v10q0 7-7 7h-5q-7 0-7-7z" fill="#f3e6c8"/><path d="M25 16q7 0 6 5t-7 4" stroke="#f3e6c8" stroke-width="3" fill="none"/><path d="M11 9q-2-3 0-6M18 9q-2-3 0-6" stroke="#d8a070" stroke-width="2.500" fill="none"/>',rola:'<path d="M5 25h15M3 19h12M7 13h10" stroke="#6fd3ff" stroke-width="3"/><circle cx="24" cy="18" r="7" fill="#f3e6c8"/>',bate:'<path d="M8 30L26 8" stroke="#c4532d" stroke-width="9" stroke-linecap="round"/><path d="M27 20q6 4 5 11M20 25q4 2 4 7" stroke="#ffd84a" stroke-width="2.500" fill="none"/>'};
ICO.fala='<path d="M4 7h28v17H17l-8 8v-8H4z" fill="#c8ff35" stroke="#f3e6c8" stroke-width="2"/><path d="M10 13h16M10 18h10" stroke="#2a1a14" stroke-width="2.500"/>'; ICO.mao='<path d="M18 4v17M10 14l8 9 8-9M6 25v6h24v-6" fill="none" stroke="#c8ff35" stroke-width="4"/>';
const svg=k=>`<svg viewBox="0 0 36 36" aria-hidden="true">${ICO[k]}</svg>`, txtAf=i=>Object.entries(i.af).map(([k,v])=>C.AFIXOS[k].n(v)).join(', ')+(i.txt?`. ${i.txt}`:'');
function desenhaBolsa(){ const b=$('bolsa'); b.innerHTML=`<header><h2>Bolsa da vó</h2><button class="bot" id="fecha">Fechar</button></header><div id="stats"></div><h2 style="font-size:21px">Usando</h2>`;
  $('stats').innerHTML=[['Dano',dano()],['Vida',vidaMax()],['Casca',casca()],['Crítico',Math.round(crit()*100)+'%'],['Velocidade','+'+soma('vel')+'%'],['Paciência/s',regen().toFixed(1)]].map(([a,v])=>`<span>${a}<b>${v}</b></span>`).join('');
  for(const s in C.SLOTS){ const i=J.equip[s]; b.insertAdjacentHTML('beforeend',`<button class="it" disabled style="border-color:${i?i.cor:'#6a4a38'}">${svg(s)}<span><b style="color:${i?i.cor:'#b89a80'}">${i?i.n:C.SLOTS[s]+': vazio'}</b>${i?txtAf(i):''}</span></button>`); }
  b.insertAdjacentHTML('beforeend',`<h2 style="font-size:21px">Guardado (${J.bolsa.length}/14)</h2>${J.bolsa.length?`<p style="font-size:14px">${toque?'Toque':'Clique'} para usar. O que é pior dá para jogar fora.</p>`:'<p style="font-size:14px">Nada ainda. Bicho derrubado costuma deixar coisa.</p>'}`);
  J.bolsa.forEach(i=>{ const e=document.createElement('button'), m=poderIt(i)-poderIt(J.equip[i.s]); e.className='it'; e.style.borderColor=i.cor; e.innerHTML=`${svg(i.s)}<span><b style="color:${i.cor}">${i.n}</b>${txtAf(i)}</span><span class="d" style="color:${m>0?'#c8ff35':'#ff8a6a'}">${m>.3?'Melhor':m<-.3?'Pior':'Parecido'}</span>`; e.onclick=()=>{ equipa(i); toca('item'); desenhaBolsa(); }; b.append(e); });
  if(J.bolsa.some(i=>poderIt(i)<=poderIt(J.equip[i.s])&&!i.lenda)){ const e=document.createElement('button'); e.className='bot'; e.textContent='Jogar fora o que é pior'; e.onclick=()=>{ J.bolsa=J.bolsa.filter(i=>i.lenda||poderIt(i)>poderIt(J.equip[i.s])); toca('gira'); desenhaBolsa(); }; b.append(e); }
  $('fecha').onclick=bolsa; }
function bolsa(){ if(est!=='jogo'&&$('bolsa').hidden) return; $('bolsa').hidden=!$('bolsa').hidden; if(!$('bolsa').hidden) desenhaBolsa(); J.destino=null; solto(); }

/* ═════ falas ═════ */
let fila=[], fimFala=null, letra=0, textoFala='', opcoes=null, volta='jogo';
function conversa(l,fim,ops){ fila=[...l]; fimFala=fim; opcoes=ops; if(est!=='dialogo') volta=est; est='dialogo'; solto(); J.destino=J.alvo=J.pede=null; proxFala(); }
function proxFala(){ if(textoFala&&letra<textoFala.length){ letra=textoFala.length; $('fala').querySelector('p').textContent=textoFala; mostraOps(); return; }
  if(!fila.length){ if(opcoes) return; $('fala').hidden=true; textoFala=''; est=volta; const f=fimFala; fimFala=null; f?.(); return; }
  const [q,t,ev]=fila.shift(), w=C.QUEM[q], f=$('fala'); f.hidden=false; const im=f.querySelector('img'); im.hidden=!w.img; if(w.img) im.src=IMG[w.img]; f.querySelector('.sta').textContent=w.n; f.querySelector('.sta').style.color=w.cor; textoFala=t; letra=0; f.querySelector('p').textContent=''; $('ops').innerHTML=''; f.querySelector('.seg').hidden=false; if(ev) EVENTO[ev]?.(); }
function mostraOps(){ if(fila.length||!opcoes||$('ops').children.length) return; $('fala').querySelector('.seg').hidden=true; opcoes.forEach(([t,fn])=>{ const b=document.createElement('button'); b.textContent=t; b.onclick=e=>{ e.stopPropagation(); opcoes=null; textoFala=''; fn(); }; $('ops').append(b); }); }
$('fala').onclick=()=>proxFala();

/* ═════ abertura ═════ */
const cometas=[]; let pula=false;
const EVENTO={ mundo(){ mundoT=1; toca('porta'); treme=.5; }, objetos(){ objT=1; toca('boom'); },
  chinela(){ heroi.alvo=1; camQ.alvo.set(J.x,1,J.z); camQ.dist=17; toca('nivel'); onda(J.x,J.z,4,'#f3e6c8',.8); estilhaco(J.x,1,J.z,['#e0607a','#f3e6c8','#5f8a55'],30,6); },
  closeBrava(){ camQ.alvo.set(J.x,1.45,J.z); camQ.dist=7; camQ.dir.copy(PERTO); }, cometas(){ camQ.dir.copy(BAIXA); camQ.dist=36; camQ.alvo.set(J.x-2,6.5,J.z-4); } };
function abertura(){ est='abertura'; $('capa').hidden=true; $('pula').hidden=false; conversa(C.ABERTURA,caem); }
function caem(){ est='cometas'; $('fala').hidden=true; ['#ff9a3c','#c8ff35','#6fd3ff'].forEach((c,i)=>{ const o=grupo(cena), b=new T.Mesh(G.bola(.8,14),new T.MeshBasicMaterial({color:c})), r=new T.Mesh(new T.ConeGeometry(.75,11,14,1,true),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.6,side:2,depthWrite:false})); r.position.y=5.5; o.add(b,r); o.visible=false;
    const p=[[J.x-14,J.z-30],[J.x-19,J.z-9],[J.x+22,J.z-26]][i]; cometas.push({o,c,x:p[0],z:p[1],t:-.9-i*.6}); }); inicio=tempo; }
function fimAbertura(){ if(fimAbertura.f) return; fimAbertura.f=1; cometas.forEach(c=>cena.remove(c.o)); cometas.length=0; mundoT=mundoV=objT=objV=1; abre.ok=false; heroi.alvo=1; fila=[]; opcoes=null; textoFala=''; fimFala=null; $('fala').hidden=true; $('pula').hidden=true; $('capa').hidden=true; $('hud').hidden=false; $('titulo').style.opacity=0; camQ.dir.copy(DIR); est='jogo'; inicio=tempo; alerta('Fale com o Catarino',3); }

/* ═════ história ═════ */
function usa(n){ if(n.id==='cat'){ olha(n); if(etapa===0) conversa(C.FALAS.catarino,()=>{ etapa=fusiveis>=3?2:1; alerta('Ache os três fusíveis'); }); else conversa(etapa===2?C.FALAS.catarinoPronto:C.FALAS.catarinoEspera); }
  if(n.id==='quadro'){ if(fusiveis<3) conversa(C.FALAS.portaoFalta); else if(etapa<3){ etapa=3; toca('porta'); treme=.4; W.tiraSolido('portao'); alerta('O portão abriu'); } }
  if(n.id==='deus'){ olha(n); if(etapa===4) conversa(C.FALAS.deus,null,[['Entregar o prego',()=>decide('entrega')],['“E a Odete?”',()=>decide('recusa')]]); else conversa([['matheus',escolhaFim==='entrega'?'Faltam dois. Eu conto com você. Quer dizer, o mundo conta.':'Eu espero. Eu tenho todo o tempo do… é, desse mundo.']]); } }
function decide(k){ escolhaFim=k; fila=[...C.FALAS[k]]; fimFala=()=>{ etapa=5; est='fim'; $('fim').hidden=false; $('fT').textContent=k==='entrega'?'Um prego a menos':'Fora do roteiro'; $('fP').textContent=k==='entrega'?'Matheus guardou o Primeiro Prego depressa demais. Longe dali, outros dois deuses sentiram o mundo ranger. Fim do protótipo.':'Dona Chinela ficou com o prego. Pela primeira vez, uma personagem disse uma fala que ninguém escreveu. Fim do protótipo.';
    const s=Math.round(tempo-inicio); $('fS').textContent=`${s/60|0} min ${s%60} s, nível ${J.nivel}, ${abates} bichos, ${mortes} ${mortes===1?'descanso':'descansos'}`; toca('nivel'); salva(true); }; proxFala(); }
function chegaDeus(){ const x=tx(20.4), z=tz(2.8); setTimeoutJogo(1.2,()=>{ deus=M.gente({camisa:'#ff9a3c',fone:'#ff9a3c',brilho:'#ff7a1c'}); deus.raiz.position.set(x,0,z); deus.raiz.rotation.y=.785; cena.add(deus.raiz); onda(x,z,7,'#ff9a3c',.9); toca('cometa'); treme=.6; estilhaco(x,1,z,['#ff9a3c','#fff2d0'],40,9); const h=new T.Mesh(new T.PlaneGeometry(9,9).rotateX(-1.571),mundo.mh.clone()); h.material.color.set('#ff9a3c'); h.position.set(x,.05,z); cena.add(h); NPCS.push({id:'deus',n:'Um dos deuses',x,z,r:2.6,ok:()=>1}); alerta('Alguém se levanta do entulho',3); }); }
const espera=[]; const setTimeoutJogo=(t,fn)=>espera.push({t,fn});
const olha=n=>{ J.ang=Math.atan2(n.x-J.x,n.z-J.z); if(n.id==='cat') cat.raiz.rotation.y=Math.atan2(J.x-n.x,J.z-n.z); if(n.id==='deus') deus.raiz.rotation.y=Math.atan2(J.x-n.x,J.z-n.z); };
const MISSAO=()=>[['Três riscos no céu','Fale com o Catarino, na pracinha.'],['Sem luz, sem portão',`Fusíveis: ${fusiveis} de 3. Siga a seta verde.`],['Sem luz, sem portão','Ligue o quadro ao lado do portão da quadra.'],['O dono do terreiro',boss.vivo?'Derrube o Galo de Concreto.':'Pegue o que o Galo guardava.'],['Quem caiu do céu',deus?'Fale com quem saiu do entulho.':'Espere…'],['A Várzea do Fim','Fim do protótipo. O bairro continua aberto.']][etapa];

/* ═════ comandos ═════ */
const tec={}, rat={x:0,y:0,b:false,wx:0,wz:0,sobre:null,shift:false}, man={x:0,y:0,id:null}; let tecT=-9, batendo=false, batId=null, miraT=null;
const solto=()=>{ rat.b=false; batendo=false; batId=null; if(miraT){ miraT=null; guia.visible=false; } mancheFim(); for(const k in tec) tec[k]=false; };
addEventListener('blur',solto);
addEventListener('keydown',e=>{ const k=e.key.toLowerCase(); rat.shift=e.shiftKey; if(['tab',' '].includes(k)&&est!=='capa'&&est!=='fim') e.preventDefault(); if(e.repeat) return;
  if(k==='m') return somBot(); if(est==='dialogo'){ if([' ','enter','e'].includes(k)){ if(!$('ops').children.length) proxFala(); } return; } if(k==='i'||k==='tab') return bolsa(); if(k==='escape'&&!$('bolsa').hidden) return bolsa(); if(est!=='jogo') return;
  tec[k]=true; if('wasd'.includes(k)||k.startsWith('arrow')) tecT=tempo; if(k==='1') hab('corretivo'); if(k==='2') hab('rodopio'); if(k==='3') hab('falei'); if(k===' ') rola(); if(k==='q') cafe(); if(k==='e'||k==='f') interage(); });
addEventListener('keyup',e=>{ tec[e.key.toLowerCase()]=false; rat.shift=e.shiftKey; });
addEventListener('contextmenu',e=>e.preventDefault());
const raio=new T.Raycaster(), chaoP=new T.Plane(new T.Vector3(0,1,0),0);
function aponta(){ raio.setFromCamera(V2.set(rat.x/LW*2-1,1-rat.y/LH*2,0),cam); if(raio.ray.intersectPlane(chaoP,V)){ rat.wx=V.x; rat.wz=V.z; }
  rat.sobre=null; for(const q of quedas) if(q.ret&&rat.x>q.ret[0]&&rat.x<q.ret[2]&&rat.y>q.ret[1]&&rat.y<q.ret[3]) return rat.sobre={q};
  let m=1; for(const e of inis) if(e.vivo&&e.perto&&e.modo!=='dorme'){ const o=raio.ray.distanceToPoint(V.set(e.x,e.d.chefe?2.2:.8,e.z))/(e.d.raio*(e.d.chefe?1.3:1.2)+.35); if(o<m){ m=o; rat.sobre={e}; } }
  if(!rat.sobre) for(const n of NPCS) if(n.ok()&&raio.ray.distanceToPoint(V.set(n.x,1,n.z))<1) rat.sobre={n}; }
const cv=$('tela'), mancheMv=e=>{ let x=(e.clientX-man.cx)/50,y=(e.clientY-man.cy)/50; const d=Math.hypot(x,y); if(d>1){x/=d;y/=d;} man.x=d<.18?0:x; man.y=d<.18?0:y; $('manche').firstElementChild.style.transform=`translate(${x*36}px,${y*36}px)`; };
function mancheIni(e){ const m=$('manche'), h=m.offsetWidth/2; man.id=e.pointerId; man.cx=prende(e.clientX,h+6,LW-h-6); man.cy=prende(e.clientY,h+6,LH-h-6); m.style.left=man.cx-h+'px'; m.style.top=man.cy-h+'px'; m.style.bottom='auto'; m.classList.add('ativo'); mancheMv(e); }
const mancheFim=e=>{ if(e&&e.pointerId!==man.id) return; man.id=null; man.x=man.y=0; const m=$('manche'); m.style.left=m.style.top=m.style.bottom=''; m.classList.remove('ativo'); m.firstElementChild.style.transform=''; };
addEventListener('pointermove',e=>{ if(e.pointerId===man.id) mancheMv(e); }); addEventListener('pointerup',mancheFim); addEventListener('pointercancel',mancheFim);
for(const t of ['touchmove','gesturestart','dblclick']) document.addEventListener(t,e=>{ if(!e.target.closest?.('#bolsa,#capa,#fim')) e.preventDefault(); },{passive:false});
cv.addEventListener('pointermove',e=>{ rat.x=e.clientX; rat.y=e.clientY; });
cv.addEventListener('pointerdown',e=>{ if(e.pointerType==='touch'&&!toque){ toque=true; document.body.classList.add('toque'); $('manche').hidden=false; zoom=30; } rat.x=e.clientX; rat.y=e.clientY; liga(); if(est!=='jogo') return; aponta(); if(e.button===2) return hab('corretivo'); if(e.button) return;
  J.destino=J.alvo=J.pede=null; const s=rat.sobre; if(s?.q) J.pede={q:s.q}; else if(s?.n) J.pede={n:s.n}; else if(toque){ if(e.pointerType==='touch'&&man.id===null&&e.clientX<LW*.55) mancheIni(e); else if(s?.e) J.alvo=s.e; } else if(s?.e){ J.alvo=s.e; rat.b=true; } else { rat.b=true; if(rat.shift||tempo-tecT<2.5) batendo=true; } });
for(const t of ['pointerup','pointercancel']) addEventListener(t,e=>{ if(e.pointerId===man.id) return; rat.b=false; if(batId===null||e.pointerId===batId){ batendo=false; batId=null; } if(miraT&&e.pointerId===miraT.id){ const m=miraT; miraT=null; guia.visible=false; if(t==='pointerup'&&est==='jogo') hab('corretivo',m.ang); } });
addEventListener('wheel',e=>{ if(est==='jogo'&&$('bolsa').hidden) zoom=prende(zoom+e.deltaY*.012,15,33); },{passive:true});
$('manche').hidden=!toque;
const BOTS=[...(toque?[{id:'bate',t:'',n:'Bater ou conversar'}]:[]),...C.HAB,{id:'cafe',t:'Q',n:'Cafezinho',d:'Recupera 45% da vida.'},{id:'rola',t:'Esp',n:'Esquiva',d:'Rola e não toma dano no caminho.'}];
BOTS.forEach(h=>{ const b=document.createElement('button'); b.className='hab'; b.id='h_'+h.id; b.title=`${h.n}${h.d?': '+h.d:''}${h.custo?` Custa ${h.custo} de paciência.`:''}`; b.setAttribute('aria-label',h.n); b.innerHTML=svg(h.id)+`<span class="cd"></span><kbd>${h.t}</kbd>`; b.addEventListener('pointerdown',e=>{ e.preventDefault(); if(est!=='jogo') return; if(h.id==='bate'){ if(!interage(true)){ batendo=true; batId=e.pointerId; } } else if(h.id==='corretivo'&&e.pointerType==='touch'){ miraT={id:e.pointerId,x:e.clientX,y:e.clientY}; if(b.hasPointerCapture?.(e.pointerId)) b.releasePointerCapture(e.pointerId); } else if(h.id==='cafe') cafe(); else if(h.id==='rola') rola(); else hab(h.id); }); $('habs').append(b); });
$('bBolsa').onclick=bolsa; const somBot=()=>{ $('bSom').textContent=alterna()?'Sem som':'Som'; }; $('bSom').onclick=somBot;
$('comeca').onclick=()=>{ liga(); apagaSalvo(); abertura(); }; $('direto').onclick=()=>{ liga(); fimAbertura(); }; $('pula').onclick=fimAbertura; $('fC').onclick=()=>{ $('fim').hidden=true; est='jogo'; }; $('fR').onclick=()=>{ apagaSalvo(); est='recomeca'; location.reload(); };
if(toque) $('fala').querySelector('.seg').textContent='Toque para seguir';
if(toque) $('teclas').innerHTML='<b>Lado esquerdo</b><span>Encoste e arraste para andar</span><b>Botão grande</b><span>Segure para bater. Também conversa e pega itens</span><b>O Corretivo</b><span>Toque para mirar sozinho, arraste para escolher a direção</span><b>Em volta</b><span>Rodopio, grito, café e esquiva</span>';

function miraPara(){ if(toque||tempo-tecT<0){ const e=pertinho(11); return e?[e.x,e.z]:[J.x+Math.sin(J.ang)*8,J.z+Math.cos(J.ang)*8]; } aponta(); const s=rat.sobre?.e; return s?[s.x,s.z]:[rat.wx,rat.wz]; }
const pertinho=d=>{ let m=d,r=null; for(const e of inis) if(e.vivo&&e.modo!=='dorme'){ const k=Math.hypot(e.x-J.x,e.z-J.z)-e.d.raio; if(k<m&&W.visada(J.x,J.z,e.x,e.z)){ m=k;r=e; } } return r; };
addEventListener('pointermove',e=>{ if(!miraT||e.pointerId!==miraT.id) return; const a=e.clientX-miraT.x,b=e.clientY-miraT.y; if(Math.hypot(a,b)>16){ miraT.ang=Math.atan2(a+b,b-a); guia.visible=true; } else { miraT.ang=undefined; guia.visible=false; } });
function hab(id,ang){ if(est!=='jogo'||J.morta||J.rola>0) return; const h=C.HAB.find(h=>h.id===id); if((J.cds[id]||0)>0) return; if(J.pac<h.custo){ toca('nao'); alerta('Sem paciência',.9); return; } J.pac-=h.custo; J.cds[id]=h.cd;
  if(id==='corretivo'){ const [x,z]=ang===undefined?miraPara():[J.x+Math.sin(ang)*8,J.z+Math.cos(ang)*8]; J.ang=Math.atan2(x-J.x,z-J.z); J.tiro=.35; J.bate=0; J.destino=null; toca('tiro'); treme=Math.max(treme,.15); (tem('triplo')?[-.28,0,.28]:[0]).forEach(o=>{ const m=M.tamanco(MAT); m.scale.setScalar(.7); m.position.set(J.x,1.1,J.z); cena.add(m); tiros.push({m,x:J.x+Math.sin(J.ang)*.8,z:J.z+Math.cos(J.ang)*.8,a:J.ang+o,v:17,t:.85,meu:1}); }); estilhaco(J.x+Math.sin(J.ang),1.2,J.z+Math.cos(J.ang),['#fff2d0','#ffd23a','#c4b8a8'],9,4); }
  if(id==='rodopio'){ J.gira=1.15; J.giraT=0; J.bate=0; } if(id==='falei'){ J.grito=.5; J.bate=0; toca('falei'); treme=.4; onda(J.x,J.z,8,'#ffd84a',.45); onda(J.x,J.z,6,'#f3e6c8',.6); numero(J.x,3.3,J.z,'JÁ FALEI!','#ffd84a',1.9); for(const e of [...inis]) if(e.vivo&&Math.hypot(e.x-J.x,e.z-J.z)<7.5+e.d.raio){ machuca(e,dano()*.8+(tem('eco')&&!e.d.elite&&!e.d.chefe?e.vida*.5:0),{tonto:2,emp:7}); } for(let i=tiros.length;i--;) if(!tiros[i].meu){ cena.remove(tiros[i].m); tiros.splice(i,1); } } }
function rola(){ if(est!=='jogo'||J.morta||J.rolaCd>0) return; let [x,z]=dirTec(); if(!x&&!z){ if(toque) [x,z]=[Math.sin(J.ang),Math.cos(J.ang)]; else { aponta(); x=rat.wx-J.x; z=rat.wz-J.z; } } const d=Math.hypot(x,z)||1; J.rolaDir=[x/d,z/d]; J.ang=Math.atan2(x,z); J.rola=.34; J.inv=Math.max(J.inv,.4); J.rolaCd=1.3; J.bate=0; J.gira=0; J.destino=J.alvo=null; toca('gira'); estilhaco(J.x,.2,J.z,['#cdb692','#a9936e'],8,3,.14);
  if(tem('eletrica')){ onda(J.x,J.z,4,'#8fe8ff',.35); for(const e of inis) if(e.vivo&&Math.hypot(e.x-J.x,e.z-J.z)<4) machuca(e,dano()*1.2,{tonto:.5}); } }
function cafe(){ if(est!=='jogo'||J.morta||J.cafeC>0) return; if(!J.cafe){ toca('nao'); alerta('Acabou o café',.9); return; } if(J.vida>=vidaMax()) return; J.cafe--; J.cafeC=1; cura(vidaMax()*.45); toca('cafe'); estilhaco(J.x,1.8,J.z,['#6a3f22','#f3e6c8'],12,3); }
function interage(so){ let m=3,n0=null; for(const n of NPCS) if(n.ok()){ const d=Math.hypot(n.x-J.x,n.z-J.z); if(d<m){ m=d;n0=n; } } if(so&&pertinho(3)) return false; if(n0){ usa(n0); return true; } let q0=null; m=3.5; for(const q of quedas){ const d=Math.hypot(q.x-J.x,q.z-J.z); if(d<m){m=d;q0=q;} } if(q0){ pega(q0); return true; } return false; }
const dirTec=()=>{ const a=(tec.d||tec.arrowright?1:0)-(tec.a||tec.arrowleft?1:0)+man.x, b=(tec.s||tec.arrowdown?1:0)-(tec.w||tec.arrowup?1:0)+man.y; return [a+b,b-a]; };

/* ═════ passo do jogo ═════ */
const tiros=[], cpJ=new Uint16Array(W.livre.length), cpI=new Uint16Array(W.livre.length); let cpT=0;
function move(o,dx,dz){ const x=o.x+dx,z=o.z+dz; if(W.pisavel(x,z)){ o.x=x;o.z=z; return true; } if(W.pisavel(x,o.z)){ o.x=x; return true; } if(W.pisavel(o.x,z)){ o.z=z; return true; } return false; }
function vaiPara(x,z){ const p=W.maisPerto(x,z); if(!p) return; if(J.destino&&Math.hypot(J.destino[0]-p[0],J.destino[1]-p[1])<.4) return; J.destino=p; if(!W.visada(J.x,J.z,p[0],p[1])) { W.campo(p[0],p[1],9999,cpJ); J.cp=cpJ; } else J.cp=null; }
function golpe(){ if(J.bate>0||J.gira>0) return; J.bate=.4; J.bateu=false; J.lado=!J.lado; toca('gira'); }
function passaJ(dt){
  for(const k in J.cds) J.cds[k]=Math.max(0,J.cds[k]-dt); for(const k of ['inv','rolaCd','cafeC','tiro','grito']) J[k]=Math.max(0,J[k]-dt); J.dor=Math.max(0,(J.dor||0)-dt);
  if(J.morta){ J.morta-=dt; if(J.morta<=0){ J.morta=0; J.vida=vidaMax(); J.pac=100; J.cafe=Math.max(3,J.cafe); J.x=INI[0]; J.z=INI[1]; J.inv=2; if(boss.vivo&&boss.modo!=='dorme'){ boss.vida=boss.d.vida; boss.modo='dorme'; boss.f2=0; if(boss.o){ some(boss.o); boss.o=null; } zonas.splice(0).forEach(z=>z.os.forEach(some)); boss.x=boss.ox; boss.z=boss.oz; tenso.v=0; $('chefe').hidden=true; for(const e of inis) if(e.lacaio&&e.vivo){ e.vivo=false; e.cai=.1; } } alerta('De volta à laje. Nada se perdeu.',2.4); } return; }
  J.pac=Math.min(100,J.pac+regen()*dt); let vx=0,vz=0, [kx,kz]=dirTec();
  if(J.rola>0){ J.rola-=dt; move(J,J.rolaDir[0]*17*dt,J.rolaDir[1]*17*dt); J.anda=1; return; }
  if(kx||kz){ const d=Math.hypot(kx,kz), f=Math.min(1,d/1.41); vx=kx/d*f;vz=kz/d*f; J.destino=J.alvo=J.pede=null; if(!toque) tecT=tempo; }
  if(rat.b&&!batendo&&!J.alvo){ aponta(); if(Math.hypot(rat.wx-J.x,rat.wz-J.z)>.5){ J.destinoT=(J.destinoT||0)-dt; if(J.destinoT<=0||!J.destino){ vaiPara(rat.wx,rat.wz); J.destinoT=.08; } } }
  if(batendo){ const e=toque&&pertinho(4.5); if(e) J.ang=Math.atan2(e.x-J.x,e.z-J.z); else if(!toque&&J.bate<=0){ aponta(); J.ang=Math.atan2(rat.wx-J.x,rat.wz-J.z); } golpe(); }
  if(J.alvo){ const e=J.alvo; if(!e.vivo){ J.alvo=null; J.destino=null; if(rat.b){ aponta(); if(rat.sobre?.e) J.alvo=rat.sobre.e; else rat.b=false; } } else { const d=Math.hypot(e.x-J.x,e.z-J.z)-e.d.raio; if(d<1.75&&W.visada(J.x,J.z,e.x,e.z)||d<.9){ J.destino=null; if(J.bate<=0){ J.ang=Math.atan2(e.x-J.x,e.z-J.z); golpe(); if(!rat.b) J.alvo=null; } } else if(J.bate<=0) vaiPara(e.x,e.z); } }
  if(J.pede){ const p=J.pede.q||J.pede.n, d=Math.hypot(p.x-J.x,p.z-J.z); if(J.pede.q&&!quedas.includes(p)) J.pede=null; else if(d<(p.r?p.r-.4:1.3)||p.r&&d<p.r&&!J.destino){ const o=J.pede; J.pede=J.destino=null; o.q?pega(o.q):usa(o.n); if(est!=='jogo') return; } else vaiPara(p.x,p.z); }
  if(J.destino){ const [x,z]=J.destino, d=Math.hypot(x-J.x,z-J.z); if(d<.2){ J.destino=null; } else { let a=J.destino; if(J.cp&&!W.visada(J.x,J.z,x,z)) a=W.rumo(J.cp,J.x,J.z)||a; const D=Math.hypot(a[0]-J.x,a[1]-J.z)||1; vx=(a[0]-J.x)/D; vz=(a[1]-J.z)/D; } }
  const anda=Math.hypot(vx,vz)>.05, f=J.bate>0?.3:J.tiro>0||J.grito>0?.25:J.gira>0?.85:1; if(anda){ if(!move(J,vx*veloc()*f*dt,vz*veloc()*f*dt)) J.destino=null; if(J.bate<=0&&J.gira<=0&&J.tiro<=0) J.ang+=angDif(J.ang,Math.atan2(vx,vz))*prende(dt*14,0,1); } J.anda=lerp(J.anda,anda?1:0,prende(dt*12,0,1));
  if(J.bate>0){ J.bate-=dt; if(!J.bateu&&J.bate<.25){ J.bateu=true; J.fx=.14; for(const e of [...inis]) if(e.vivo){ const dx=e.x-J.x,dz=e.z-J.z,d=Math.hypot(dx,dz)-e.d.raio; if(d<2.3&&(d<.4||Math.abs(angDif(J.ang,Math.atan2(dx,dz)))<1.05)) { machuca(e,dano(),{corpo:1}); J.pac=Math.min(100,J.pac+2.5); } } } }
  if(J.gira>0){ J.gira-=dt; J.giraT-=dt; if(J.giraT<=0){ J.giraT=.19; toca('gira'); for(const e of [...inis]) if(e.vivo&&Math.hypot(e.x-J.x,e.z-J.z)-e.d.raio<2.7) machuca(e,dano()*.62,{emp:2,corpo:1}); } }
  for(const q of [...quedas]) if(q.t>.5){ q.nega=(q.nega||0)-dt; if(q.nega<=0&&Math.hypot(q.x-J.x,q.z-J.z)<1.15) pega(q); } }
function passaI(dt){
  cpT-=dt; if(cpT<=0){ cpT=.3; W.campo(J.x,J.z,64,cpI); }
  const at=inis.filter(e=>{ e.perto=Math.hypot(e.x-J.x,e.z-J.z)<32; return e.vivo&&e.perto; });
  for(const e of at){ if(e.d.chefe){ passaGalo(e,dt); continue; } const dx=J.x-e.x,dz=J.z-e.z,d=Math.hypot(dx,dz)||1; e.cd-=dt; if(e.kx||e.kz){ move(e,e.kx*dt,e.kz*dt); const k=Math.exp(-9*dt); e.kx*=k;e.kz*=k; if(Math.abs(e.kx)+Math.abs(e.kz)<.1) e.kx=e.kz=0; }
    e.anda=0; if(e.tonto>0){ e.tonto-=dt; e.bate=0; continue; } const ve=d<e.d.ver+6&&W.visada(e.x,e.z,J.x,J.z); if(!e.viu){ if(d<e.d.ver&&ve&&!J.morta){ e.viu=true; for(const o of at) if(!o.d.chefe&&Math.hypot(o.x-e.x,o.z-e.z)<5) o.viu=true; } else continue; }
    if(J.morta||d>26){ e.viu=false; continue; }
    if(e.bate>0){ const a=e.bate; e.bate-=dt; if(a>.22&&e.bate<=.22){ if(e.d.alc>4) atira(e); else if(d-.4<e.d.alc+.35) apanha(e.d.dano); } continue; }
    const mel=e.d.alc<4, alc=mel?e.d.alc+(e.d.elite?.4:0):e.d.alc; if(d<alc&&ve){ e.ang+=angDif(e.ang,Math.atan2(dx,dz))*prende(dt*10,0,1); if(e.cd<=0){ e.bate=mel?.5:.7; e.cd=e.d.cd+R()*.5; } else if(!mel&&d<4) anda(e,-dx/d,-dz/d,.8,dt); continue; }
    let a=ve?[J.x,J.z]:W.rumo(cpI,e.x,e.z); if(!a) continue; const D=Math.hypot(a[0]-e.x,a[1]-e.z)||1; anda(e,(a[0]-e.x)/D,(a[1]-e.z)/D,1,dt); }
  for(let i=0;i<at.length;i++) for(let j=i+1;j<at.length;j++){ const a=at[i],b=at[j],dx=b.x-a.x,dz=b.z-a.z,m=(a.d.raio+b.d.raio)*1.05,d=Math.hypot(dx,dz); if(d<m&&d>.001){ const k=(m-d)*.5*prende(dt*10,0,1)/d; if(!a.d.chefe) move(a,-dx*k,-dz*k); if(!b.d.chefe) move(b,dx*k,dz*k); } } }
function anda(e,x,z,f,dt){ e.anda=1; move(e,x*e.d.vel*f*dt,z*e.d.vel*f*dt); e.ang+=angDif(e.ang,Math.atan2(x,z)*1)*prende(dt*9,0,1); }
function atira(e){ const a=Math.atan2(J.x-e.x,J.z-e.z); (e.d.elite?[-.3,0,.3]:[0]).forEach(o=>{ const p=new Peca(); p.add(G.macia(.42,.42,.42,.06),'#c9f1ff'); const m=p.malha(); m.position.set(e.x,1.3,e.z); cena.add(m); tiros.push({m,x:e.x+Math.sin(a)*.8,z:e.z+Math.cos(a)*.8,a:a+o,v:8.5,t:1.6,dano:e.d.dano}); }); toca('gira'); }
function explode(x,z){ onda(x,z,2.9,'#ffd23a',.35); toca('boom'); treme=Math.max(treme,.3); estilhaco(x,.7,z,['#ffd23a','#c4532d','#cdb692','#fff2d0'],18,8,.22); for(const e of [...inis]) if(e.vivo&&Math.hypot(e.x-x,e.z-z)-e.d.raio<2.7) machuca(e,dano()*1.9,{emp:6}); }
function passaTiros(dt){ for(let i=tiros.length;i--;){ const t=tiros[i]; t.t-=dt; t.x+=Math.sin(t.a)*t.v*dt; t.z+=Math.cos(t.a)*t.v*dt; t.m.position.x=t.x;t.m.position.z=t.z; let fim=t.t<=0||!W.pisavel(t.x,t.z);
    if(t.meu){ t.m.rotation.set(tempo*13,t.a,0,'YXZ'); if(inis.some(e=>e.vivo&&e.modo!=='dorme'&&Math.hypot(e.x-t.x,e.z-t.z)<e.d.raio+.55)) fim=true; if(fim) explode(t.x,t.z); } else { t.m.rotation.set(tempo*7,tempo*5,0); if(Math.hypot(J.x-t.x,J.z-t.z)<.75&&!J.morta){ if(J.rola>0) continue; apanha(t.dano); fim=true; } if(fim) estilhaco(t.x,1,t.z,['#c9f1ff','#fff'],7,4,.13); }
    if(fim){ cena.remove(t.m); tiros.splice(i,1); } } }
/* O Galo: cada golpe se anuncia no chão antes de acertar. */
function passaGalo(e,dt){ const dx=J.x-e.x,dz=J.z-e.z,d=Math.hypot(dx,dz)||1, f2=e.vida<e.d.vida*.5, dentro=J.z<tz(6.3)&&J.x>tx(17.4); e.anda=0;
  if(e.modo==='dorme'){ if(dentro&&etapa===3&&!J.morta){ e.modo='para'; e.t=1.6; e.golpes=0; tenso.v=1; $('chefe').hidden=false; toca('galo'); treme=.6; if(!e.falou){ e.falou=1; conversa(C.FALAS.galo); } } return; }
  if(J.morta) return; if(e.tonto>0){ e.tonto=0; e.t+=.7; } e.t-=dt; const vira=k=>e.ang+=angDif(e.ang,Math.atan2(dx,dz))*prende(dt*k,0,1);
  if(!f2===false&&!e.f2){ e.f2=1; toca('galo'); treme=.7; alerta('O Galo perdeu a paciência',2); for(let i=0;i<4;i++){ const o=nasce('rato',e.x+Math.cos(i*1.57)*4,e.z+Math.sin(i*1.57)*4); o.lacaio=o.viu=true; } }
  if(e.modo==='para'){ vira(5); if(d>4&&e.t<.6){ anda(e,dx/d,dz/d,f2?1.3:1,dt); } if(e.t<=0){ const n=e.golpes++; const op=d>8?'corre':n%4===1?'grito':n%4===3?(f2?'ovos':'corre'):d<5.4?'bica':'corre'; e.modo=op;
      if(op==='bica'){ e.t=f2?.6:.75; const a=Math.atan2(dx,dz); e.ang=a; zona(e.x+Math.sin(a)*2.7,e.z+Math.cos(a)*2.7,2.5,e.t,(x,z)=>{ if(Math.hypot(J.x-x,J.z-z)<2.6) apanha(e.d.dano); treme=.45; toca('boom'); estilhaco(x,.4,z,['#a9a69d','#c8b08a'],16,6); }); }
      if(op==='corre'){ e.t=f2?.75:.95; e.a=Math.atan2(dx,dz); e.ang=e.a; e.pegou=false; faixa(e.x,e.z,e.a,15,2.8,e.t); }
      if(op==='grito'){ e.t=.8; e.r=0; } if(op==='ovos'){ e.t=1.5; for(let i=0;i<5;i++){ const a=i*1.257,r=i?3.2:0; zona(J.x+Math.cos(a)*r,J.z+Math.sin(a)*r,1.7,1.05+i*.13,(x,z)=>{ if(Math.hypot(J.x-x,J.z-z)<1.8) apanha(e.d.dano*.9); toca('boom'); treme=.3; estilhaco(x,.4,z,['#f3ead8','#ffb03a'],12,6); }); } } } }
  else if(e.modo==='bica'){ if(e.t<=0){ e.modo='para'; e.t=f2?.65:1; } }
  else if(e.modo==='corre'){ if(e.t<=0){ e.modo='indo'; e.t=.75; toca('galo'); } }
  else if(e.modo==='indo'){ e.anda=2; const ok=move(e,Math.sin(e.a)*19*dt,Math.cos(e.a)*19*dt); if(!e.pegou&&d<2.3){ if(apanha(e.d.dano*1.15)){ e.pegou=true; for(let i=0;i<6;i++) move(J,Math.sin(e.a)*.35,Math.cos(e.a)*.35); } } if(!ok||e.t<=0){ e.modo='para'; e.t=ok?.9:1.7; if(!ok){ treme=.6; toca('boom'); numero(e.x,4.6,e.z,'TONTO','#ffd23a',1.4); } } }
  else if(e.modo==='grito'){ if(e.t<=0&&!e.o){ toca('galo'); e.o=plano(anelG,'#ff5a3a',.9); e.r=1.5; e.pegou=false; } if(e.o){ e.r+=8.5*dt; e.o.position.set(e.x,.1,e.z); e.o.scale.setScalar(e.r+.5); if(!e.pegou&&Math.abs(d-e.r)<.6){ if(apanha(e.d.dano*.9)) e.pegou=true; } if(e.r>12){ some(e.o); e.o=null; e.modo='para'; e.t=.7; } } }
  else if(e.modo==='ovos'){ if(e.t<=0){ e.modo='para'; e.t=.8; } } }

/* ═════ animação ═════ */
const flash=(m,on,cor='#ffffff')=>m.mats.forEach(k=>{ k.emissive.set(on?cor:'#000'); k.emissiveIntensity=on?(m.asas?.16:.55):0; });
function anima(dt){ const h=heroi, s=Math.sin(tempo*12.5), A=J.anda; h.esc=lerp(h.esc||0,h.alvo||0,prende(dt*7,0,1)); h.raiz.scale.setScalar(Math.max(.001,h.esc)); h.raiz.position.set(J.x,0,J.z); h.raiz.rotation.y=J.ang;
  h.pe.rotation.x=s*.75*A; h.pd.rotation.x=-s*.75*A; h.corpo.position.y=Math.abs(Math.cos(tempo*12.5))*.09*A; h.corpo.rotation.set(.08*A,0,s*.06*A); h.cab.rotation.set(Math.sin(tempo*2)*.03,0,-s*.04*A); h.cab.scale.setScalar(1); h.be.rotation.set(-s*.6*A,0,.25); let bx=-.5+s*.15*A, by=0, bz=-.2; h.arma.rotation.set(-.35,1.12,0); h.arma.position.set(.02,-.6,.42);
  if(J.bate>0){ const t=1-J.bate/.4, k=t<.35?t/.35:1-(t-.35)/.65, g=t<.35?-1.1*k:lerp(1.3,-.2,(t-.35)/.65); h.corpo.rotation.y=(J.lado?1:-1)*g*(t<.35?1:-1)*-.9; bx=-1.45; by=(J.lado?1:-1)*(t<.35?-.9*k:.9*k); h.arma.rotation.set(.1,0,0); h.arma.scale.setScalar(1+.35*(t>.35?k:0)); } else h.arma.scale.setScalar(1);
  if(J.tiro>0){ const k=J.tiro/.35; bx=-1.5+k*.5; h.corpo.rotation.x=-.25*k; h.be.rotation.x=-1.3; h.arma.rotation.set(1.4,0,0); }
  if(J.gira>0){ h.corpo.rotation.y=-tempo*21; bx=-1.5; bz=-.9; h.arma.rotation.set(0,0,0); h.be.rotation.z=1.3; }
  if(J.grito>0){ const k=Math.sin(J.grito*6.28); h.cab.rotation.x=-.35; h.cab.scale.setScalar(1+k*.22); h.be.rotation.set(-2.6,0,.4); h.corpo.rotation.x=-.12; }
  if(J.rola>0){ const t=1-J.rola/.34; h.corpo.rotation.x=t*6.28; h.corpo.position.y=.35*Math.sin(t*3.14)+(1-Math.cos(t*6.28))*.75; }
  if(J.morta){ const t=prende((3-J.morta)*3,0,1); h.corpo.position.y=-.45*t; h.corpo.rotation.x=.2*t; h.cab.rotation.x=.45*t; h.pe.rotation.x=h.pd.rotation.x=-1.45*t; }
  h.bd.rotation.set(bx,by,bz); if((h.flash=(h.flash||0)-dt)>-dt*2) flash(h,h.flash>0,'#ff3a1a');
  J.fx=(J.fx||0)-dt; fx.material.opacity=Math.max(0,J.fx/.14)*.6; fx.position.set(J.x,1,J.z); fx.rotation.y=J.ang-1.5708; giro.material.opacity=J.gira>0?.42:0; giro.position.set(J.x,.9,J.z); giro.rotation.y=-tempo*21;
  const cs=heroi.esc>0||est==='jogo'?Math.min(1,objV):0; cat.raiz.scale.setScalar(Math.max(.001,cs*.72)); cat.corpo.position.y=Math.sin(tempo*2.4)*.02; cat.be.rotation.z=.15; cat.bd.rotation.z=-.15; if(etapa===0){ cat.be.rotation.z=2.5+Math.sin(tempo*9)*.35; }
  if(deus){ deus.corpo.position.y=Math.sin(tempo*2)*.04; deus.be.rotation.set(-.5+Math.sin(tempo*3)*.2,0,.3); deus.bd.rotation.set(-.5+Math.cos(tempo*2.6)*.2,0,-.3); }
  for(let i=inis.length;i--;){ const e=inis[i],m=e.m; if(!e.vivo){ e.cai-=dt; if(e.cai<=0){ cena.remove(m.raiz); if(e.o) some(e.o); m.mats.forEach(k=>k.dispose()); inis.splice(i,1); } else { m.raiz.rotation.z=(1-e.cai/.5)*1.5; m.raiz.position.y=-(1-e.cai/.5)*.4; } continue; }
    m.raiz.visible=objV>.6&&(est!=='jogo'&&est!=='dialogo'?false:e.perto!==false); if(!m.raiz.visible) continue; m.raiz.position.set(e.x,0,e.z); m.raiz.rotation.y=e.ang; const w=tempo*14+e.fase; if(e.flash>-1){ e.flash-=dt; flash(m,e.flash>0); if(e.flash<=0) e.flash=-1; }
    const at=e.bate>0?Math.sin((1-e.bate/(e.d.alc<4?.5:.7))*3.14):0;
    if(m.asas){ const f=e.anda?1:0, z=e.modo==='dorme'; m.pernas[0].rotation.x=Math.sin(w*(e.anda||1))*.6*f; m.pernas[1].rotation.x=-m.pernas[0].rotation.x; m.corpo.position.y=1.5+(z?-.75:Math.abs(Math.sin(w))*.1*f); m.corpo.rotation.x=e.modo==='bica'?-.45*prende(1-e.t/.75,0,1):e.modo==='corre'?.3:e.modo==='indo'?.35:0; m.cab.rotation.x=z?.5+Math.sin(tempo*1.5)*.05:e.modo==='para'&&e.t>.7&&e.golpes?.35:e.modo==='grito'?-.5:Math.sin(tempo*3)*.06; m.asas.forEach((a,k)=>a.rotation.z=(k?-1:1)*(e.modo==='grito'||e.modo==='corre'?1+Math.sin(tempo*24)*.25:e.modo==='indo'?1.1:z?0:.15)); }
    else if(m.porta){ m.porta.rotation.y=at*1.7+Math.sin(tempo*3+e.fase)*.05; m.corpo.rotation.z=Math.sin(w*.55)*.09*(e.anda||0); m.pernas.forEach((p,k)=>p.rotation.x=Math.sin(w*.55+k*3.14)*.5*(e.anda||0)); m.corpo.rotation.x=e.tonto>0?Math.sin(tempo*18)*.07:-at*.12; }
    else { m.pernas.forEach((p,k)=>p.rotation.x=Math.sin(w*1.5+(k%3?3.14:0))*.8*(e.anda||0)); m.corpo.position.set(0,Math.abs(Math.sin(w))*.07*(e.anda||0)+at*.35,at*.6); m.corpo.rotation.x=-at*.4; m.corpo.rotation.z=e.tonto>0?Math.sin(tempo*18)*.2:0; } }
  for(const q of quedas){ q.t+=dt; const t=prende(q.t/.45,0,1); q.g.position.set(lerp(q.x0,q.x,t),.12+Math.sin(t*3.14)*1.6+(t===1?Math.sin(tempo*3)*.06:0),lerp(q.z0,q.z,t)); q.g.rotation.y=tempo*1.3; }
  for(let i=0;i<NP;i++){ const p=ps[i]; if(p.v>0){ p.v-=dt; p.vy-=19*dt; p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt; if(p.y<.06){ p.y=.06;p.vy*=-.35;p.vx*=.6;p.vz*=.6; } const k=p.t*Math.min(1,p.v/p.m*2); M4.compose(V.set(p.x,p.y,p.z),Q.setFromEuler(EU.set(p.r+p.v*9,p.r,0)),V2.set(k,k,k)); } else M4.makeScale(0,0,0); part.setMatrixAt(i,M4); } part.instanceMatrix.needsUpdate=true;
  for(let i=ondas.length;i--;){ const o=ondas[i]; o.t-=dt; const k=1-o.t/o.m; o.o.scale.setScalar(.3+o.r*(1-(1-k)**2)); o.o.material.opacity=1-k; if(o.t<=0){ some(o.o); ondas.splice(i,1); } }
  mira.material.opacity=J.destino&&!toque?.7:0; if(J.destino){ mira.position.set(J.destino[0],.07,J.destino[1]); mira.scale.setScalar(.32+Math.sin(tempo*9)*.05); }
  mundo.portao.position.y=lerp(mundo.portao.position.y,etapa>=3?-3.3:0,prende(dt*1.6,0,1)); mundo.mh.opacity=(.34+Math.sin(tempo*2)*.1)*mundoV; }
function abre(dt){ /* o mundo levanta do chão enquanto os criadores falam */
  if(mundoV===mundoT&&objV===objT&&abre.ok) return; mundoV=Math.abs(mundoT-mundoV)<.002?mundoT:mundoV+(mundoT-mundoV)*prende(dt*1.1,0,1); objV=Math.abs(objT-objV)<.004?objT:lerp(objV,objT,prende(dt*5,0,1)); abre.ok=true;
  const cx=tx(6),cz=tz(15); for(const p of W.predios){ const at=Math.hypot(p.x-cx,p.z-cz)/60, k=prende(mundoV*(1.6+at)-at,0,1), s=k<=0?.0001:k>=1?1:1+Math.sin(k*3.14*1.5)*.12*(1-k)-(1-k)**3; p.g.scale.y=Math.max(.0001,s); p.g.visible=k>0; }
  W.objetos.forEach(o=>{ o.scale.setScalar(Math.max(.0001,objV)); o.visible=objV>.01; }); mundo.longe.scale.y=Math.max(.0001,prende(mundoV*1.6-.6,0,1)); mundo.longe.visible=mundoV>.4; mundo.portao.visible=mundo.quadro.visible=mundoV>.5; mundo.rach.visible=mundoV>.4;
  mundo.matChao.color.setScalar(.02+.98*mundoV); sol.intensity=.25+3.05*mundoV; ceu.intensity=.35+1.2*mundoV; cena.background.lerpColors(NADA,CEU,mundoV); cena.fog.color.copy(cena.background); }
let vistaPx=null;
function camera(dt){ const k=prende(dt*(est==='jogo'?7:1.9),0,1); if(est==='jogo'||est==='dialogo'&&volta==='jogo'||est==='fim'){ camQ.alvo.set(J.x,1,J.z); camQ.dist=(est==='dialogo'?zoom*.66:zoom)*(LW<LH?1.12:LH<460?.88:1); camQ.dir.copy(DIR); if(est==='dialogo') camQ.alvo.y=.2; if(!toque&&est==='jogo'&&$('bolsa').hidden){ camQ.alvo.x+=((rat.x/LW-.5)+(rat.y/LH-.5))*1.6; camQ.alvo.z+=((rat.y/LH-.5)-(rat.x/LW-.5))*1.6; } }
  camAlvo.lerp(camQ.alvo,k); camDist=lerp(camDist,camQ.dist,k*.8); camDir.lerp(camQ.dir,k).normalize(); cam.position.copy(camAlvo).addScaledVector(camDir,camDist); cam.lookAt(camAlvo); if(treme>0){ treme=Math.max(0,treme-dt*1.7); const f=treme*treme*.9; cam.position.x+=(R()-.5)*f; cam.position.y+=(R()-.5)*f; cam.position.z+=(R()-.5)*f; }
  sol.target.position.set(Math.round(camAlvo.x),0,Math.round(camAlvo.z)); sol.position.copy(sol.target.position).add(V.set(-14,34,20)); W.desvanece(est==='jogo'||est==='dialogo'||est==='fim'?J.x:1e4,J.z,dt); }

/* ═════ interface ═════ */
function alvoMissao(){ const perto=l=>l.reduce((m,o)=>{ const d=Math.hypot(o.x-J.x,o.z-J.z); return !m||d<m[0]?[d,o]:m; },null)?.[1]; const q=quedas.filter(q=>q.it.fus||q.it.prego); if(q.length) return perto(q);
  return [()=>NPCS[0],()=>perto(inis.filter(e=>e.vivo&&e.extra==='fus')),()=>NPCS[1],()=>boss.vivo?boss:null,()=>NPCS[2]][etapa]?.(); }
const proj=(x,y,z)=>{ V.set(x,y,z).project(cam); return [(V.x+1)/2*LW,(1-V.y)/2*LH,V.z<1]; };
const esc=(t,x,y,tam,cor,f='Staatliches')=>{ g2.font=`${tam}px ${f},Impact,sans-serif`; g2.lineWidth=tam*.22; g2.strokeStyle='#1a0f0b'; g2.lineJoin='round'; g2.strokeText(t,x,y); g2.fillStyle=cor; g2.fillText(t,x,y); };
function sobrepoe(dt){ g2.clearRect(0,0,LW,LH); if(est!=='jogo'&&est!=='dialogo') { nums.length=0; return; } g2.textAlign='center'; g2.textBaseline='middle';
  for(const e of inis) if(e.vivo&&e.perto&&!e.d.chefe&&e.viu){ const [x,y,ok]=proj(e.x,(e.tipo[0]==='r'?1.25:2.75)*(e.d.elite?1.65:1),e.z); if(!ok) continue; const w=e.d.elite?92:44; g2.fillStyle='#1a0f0b'; g2.fillRect(x-w/2-2,y-5,w+4,9); g2.fillStyle=e.d.elite?'#ff9a3c':'#d2402c'; g2.fillRect(x-w/2,y-3,w*Math.max(0,e.vida/e.d.vida),5); if(e.d.elite) esc(e.d.n,x,y-17,19,'#ffb04a'); if(e.tonto>0) esc('✶',x,y-(e.d.elite?38:15),20,'#ffd84a'); }
  if(est==='jogo') for(const n of NPCS) if(n.ok()){ const [x,y,ok]=proj(n.x,n.id==='cat'?2.35:2.75,n.z); if(!ok||x<-50||x>LW+50) continue; const d=Math.hypot(n.x-J.x,n.z-J.z); if(n.id==='cat'&&etapa===0||n.id==='quadro'&&etapa===2||n.id==='deus'&&etapa===4) esc('!',x,y-28+Math.sin(tempo*4)*4,42,'#c8ff35'); if(d<9) esc(n.n+(d<3&&!toque?'  (E)':''),x,y,20,'#f3e6c8'); }
  const al=est==='jogo'&&alvoMissao(); if(al){ const dx=al.x-J.x,dz=al.z-J.z,d=Math.hypot(dx,dz); if(d>11){ const a=Math.atan2(dx+dz,dx-dz)+0, [px,py]=proj(J.x,.2,J.z), r=toque?78:104, X=px+Math.cos(a)*r, Y=py+Math.sin(a)*r*.75; g2.save(); g2.translate(X,Y); g2.rotate(a); g2.beginPath(); g2.moveTo(17,0); g2.lineTo(-9,-11); g2.lineTo(-3,0); g2.lineTo(-9,11); g2.closePath(); g2.lineWidth=5; g2.strokeStyle='#1a0f0b'; g2.lineJoin='round'; g2.stroke(); g2.fillStyle='#c8ff35'; g2.fill(); g2.restore(); } }
  const us=[]; for(const q of quedas){ const [x,y0,ok]=proj(q.x,.9,q.z); q.ret=null; if(!ok||q.t<.45||est!=='jogo') continue; g2.font='18px Staatliches,Impact,sans-serif'; const w=g2.measureText(q.it.n).width+18; let y=y0-14; for(let k=0;k<8&&us.some(u=>Math.abs(u[0]-x)<(u[2]+w)/2&&Math.abs(u[1]-y)<25);k++) y-=26; us.push([x,y,w]); q.ret=[x-w/2,y-12,x+w/2,y+12]; const s=rat.sobre?.q===q; g2.fillStyle=s?'#5a3a28':'#1a0f0be0'; g2.fillRect(x-w/2,y-12,w,24); g2.strokeStyle=q.it.cor; g2.lineWidth=1.5; g2.strokeRect(x-w/2,y-12,w,24); g2.fillStyle=q.it.cor; g2.fillText(q.it.n,x,y+1); }
  for(let i=nums.length;i--;){ const n=nums[i]; n.v-=dt; n.y+=dt*1.7; if(n.v<=0){ nums.splice(i,1); continue; } const [x,y,ok]=proj(n.x,n.y,n.z); if(!ok) continue; g2.globalAlpha=Math.min(1,n.v*3); esc(n.t,x,y,23*n.k*(n.v>.8?1.35:1),n.c); g2.globalAlpha=1; } }
const base=document.createElement('canvas'); base.width=224; base.height=160; { const c=base.getContext('2d'); c.fillStyle='#1a0f0b'; c.fillRect(0,0,224,160); W.MAPA.forEach((l,j)=>[...l].forEach((t,i)=>{ if(t!=='#'){ c.fillStyle=t==='='?'#7d7670':'#b89a72'; c.fillRect(i*8,j*8,8,8); } })); }
let mT=0,hudT=0; const mc=$('mapa').getContext('2d'), mx=x=>(x+W.LX/2)*2, mz=z=>(z+W.LZ/2)*2, el=(p,q)=>$(p).querySelector(q);
function painel(dt){ avisoT-=dt; if(avisoT<=0) $('aviso').style.opacity=0; hudT-=dt; if(hudT>0||$('hud').hidden) return; hudT=.06; const vm=vidaMax(); el('vida','i').style.transform=`scaleY(${J.vida/vm})`; el('vida','b').innerHTML=`${Math.ceil(J.vida)}<small>Vida</small>`; el('pac','i').style.transform=`scaleY(${J.pac/100})`; el('pac','b').innerHTML=`${J.pac|0}<small>Paciência</small>`; el('xp','i').style.transform=`scaleX(${J.xp/xpPede(J.nivel)})`; $('nivel').textContent=`Nível ${J.nivel}`; $('dor').style.opacity=Math.max((J.dor||0)*2,J.vida/vm<.3?.55+Math.sin(tempo*5)*.15:0);
  for(const h of BOTS){ const b=$('h_'+h.id), cd=h.id==='rola'?J.rolaCd/1.3:h.id==='cafe'?J.cafeC:h.cd?(J.cds[h.id]||0)/h.cd:0; b.querySelector('.cd').style.transform=`scaleY(${cd})`; b.classList.toggle('sem',h.custo>J.pac||h.id==='cafe'&&!J.cafe); if(h.id==='cafe') b.querySelector('kbd').textContent=toque?J.cafe:`${J.cafe} Q`; }
  if(toque){ const n=NPCS.find(n=>n.ok()&&Math.hypot(n.x-J.x,n.z-J.z)<3), q=!n&&quedas.some(q=>q.t>.5&&Math.hypot(q.x-J.x,q.z-J.z)<2.4), k=pertinho(3)?'bate':n?'fala':q?'mao':'bate', b=$('h_bate'); if(b.dataset.k!==k){ b.dataset.k=k; b.querySelector('svg').outerHTML=svg(k); } }
  const novo=J.bolsa.some(i=>poderIt(i)>poderIt(J.equip[i.s])+.3); $('bBolsa').textContent=(toque?'Bolsa':'Bolsa (I)')+(novo?' ▲':''); $('bBolsa').style.color=novo?'#c8ff35':''; if(boss.vivo) $('cV').style.transform=`scaleX(${boss.vida/boss.d.vida})`; const [a,b]=MISSAO(); $('mT').textContent=a; $('mP').textContent=b;
  mT-=.06; if(mT<=0&&!toque){ mT=.15; mc.drawImage(base,0,0); const p=(x,z,c,r)=>{ mc.fillStyle='#1a0f0b'; mc.beginPath(); mc.arc(mx(x),mz(z),r+1.5,0,7); mc.fill(); mc.fillStyle=c; mc.beginPath(); mc.arc(mx(x),mz(z),r,0,7); mc.fill(); }; for(const e of inis) if(e.vivo&&e.perto&&e.viu) p(e.x,e.z,'#d2402c',2); if(etapa===0) p(...CAT,'#c8ff35',4.5); if(etapa===1){ for(const e of inis) if(e.vivo&&e.extra==='fus') p(e.x,e.z,'#c8ff35',4.5); } for(const q of quedas) if(q.it.fus||q.it.prego) p(q.x,q.z,'#c8ff35',4.5); if(etapa===2) p(NPCS[1].x,NPCS[1].z,'#c8ff35',4.5); if(etapa===3&&boss.vivo) p(boss.x,boss.z,'#c8ff35',4.5); if(etapa===4&&deus) p(tx(20.4),tz(2.8),'#c8ff35',4.5); p(J.x,J.z,'#fff',3.5); } }

/* ═════ progresso ═════ guardado só no aparelho de quem joga */
const CHAVE='varzea-1'; let salT=0; const le=()=>{ try{ return JSON.parse(localStorage.getItem(CHAVE)); }catch{ return null; } };
function salva(ja){ if(!ja&&(est!=='jogo'||J.morta||boss.vivo&&boss.modo!=='dorme')) return; const {x,z,nivel,xp,cafe,equip,bolsa,vida}=J; try{ localStorage.setItem(CHAVE,JSON.stringify({x,z,nivel,xp,cafe,equip,bolsa,vida,etapa,fusiveis,mortos,galo:!boss.vivo,escolhaFim,abates,mortes,t:tempo-inicio})); }catch{} }
const apagaSalvo=()=>{ try{ localStorage.removeItem(CHAVE); }catch{} };
function continua(){ const s=le(); fimAbertura(); if(!s) return; for(const k of ['x','z','nivel','xp','cafe','equip','bolsa','vida']) J[k]=s[k]; J.vida=Math.max(J.vida,vidaMax()*.5); ({etapa,fusiveis,escolhaFim,abates,mortes}=s); inicio=tempo-s.t; mortos.push(...s.mortos);
  for(const e of inis) if(mortos.includes(e.idx)||e===boss&&s.galo){ e.vivo=false; e.cai=0; } mundo.luzes.slice(0,fusiveis).forEach(l=>l.material.color.set('#c8ff35')); if(etapa>=3) W.tiraSolido('portao'); const p=W.maisPerto(J.x,J.z)||INI; J.x=p[0]; J.z=p[1]; camAlvo.set(J.x,1,J.z);
  /* item de missão que ficou no chão volta para perto dela */ const f=C.ONDAS.filter((o,i)=>o[3]==='fus'&&mortos.includes(i)).length-fusiveis; for(let i=0;i<f;i++) solta(J.x,J.z,{fus:1,n:'Fusível',cor:'#c8ff35'}); if(etapa===3&&s.galo) solta(J.x,J.z,{prego:1,n:'O Primeiro Prego',cor:'#ff8a2a'}); if(etapa>=4) chegaDeus(); alerta('De volta à Várzea',2); }
addEventListener('visibilitychange',()=>{ if(document.hidden){ salva(); solto(); } });
if(le()){ $('continua').hidden=false; $('comeca').textContent='Novo jogo (apaga o salvo)'; $('comeca').style.cssText=$('direto').style.cssText; $('direto').hidden=true; } $('continua').onclick=()=>{ liga(); continua(); };
{ const b=$('bTela'), d=document.documentElement; if(toque&&document.fullscreenEnabled&&d.requestFullscreen){ b.hidden=false; b.onclick=()=>{ (document.fullscreenElement?document.exitFullscreen():d.requestFullscreen()).catch(()=>{ b.hidden=true; }); }; } }

/* ═════ desempenho ═════ se o aparelho não acompanha, baixa a nitidez e depois as sombras */
let adN=0,adS=0,adF=0,nitidez=ren.getPixelRatio();
function adapta(dt){ if(est!=='jogo'){ adN=adS=0; return; } adN++; adS+=dt; if(adS<1.5) return; const fps=adN/adS; adN=adS=0; if(fps>36){ adF=0; return; } if(++adF<2) return; adF=0; if(nitidez>.8){ nitidez=Math.max(.8,nitidez*.8); ren.setPixelRatio(nitidez); ajusta(); } else if(sol.castShadow) sol.castShadow=false; }

/* ═════ laço ═════ */
function passo(dt){ tempo+=dt; if(est==='dialogo'&&letra<textoFala.length){ const a=letra|0; letra=Math.min(textoFala.length,letra+dt*48); if((letra|0)!==a){ $('fala').querySelector('p').textContent=textoFala.slice(0,letra|0); if((letra|0)%3===0) toca('fala'); } if(letra>=textoFala.length) mostraOps(); }
  if(est==='cometas'){ let vivos=0; for(const c of cometas){ const a=c.t; c.t+=dt/1.5; if(a<=0&&c.t>0) toca('cometa'); if(c.t<1){ vivos++; c.o.visible=c.t>0; const k=1-c.t; c.o.position.set(c.x+k*16,k*34+2,c.z-k*16); c.o.scale.setScalar(1.8); c.o.rotation.set(-.42,0,-.42); } else if(a<1){ c.o.visible=false; treme=1; onda(c.x,c.z,14,c.c,.9); estilhaco(c.x,7,c.z,[c.c,'#fff2d0','#cdb692'],60,16,.8); } } if(!vivos){ $('titulo').style.opacity=1; if(!fimAbertura.t){ fimAbertura.t=1; setTimeoutJogo(3.2,fimAbertura); } } }
  for(let i=espera.length;i--;){ espera[i].t-=dt; if(espera[i].t<=0){ const f=espera[i].fn; espera.splice(i,1); f(); } }
  let d=dt; if(congela>0){ congela-=dt; d=dt*.12; }
  if(est==='jogo'&&$('bolsa').hidden){ passaJ(d); if(est==='jogo') passaI(d); passaTiros(d); for(let i=zonas.length;i--;){ const z=zonas[i]; z.t-=d; if(z.b) z.b.scale.setScalar(z.r*(1-z.t/z.m)); if(z.t<=0){ z.os.forEach(some); zonas.splice(i,1); if(boss.vivo) z.fn(z.os[0].position.x,z.os[0].position.z); } } if(!toque) aponta(); }
  salT-=dt; if(salT<=0){ salT=4; salva(); } if(guia.visible&&miraT){ guia.position.set(J.x,.08,J.z); guia.rotation.y=miraT.ang; }
  abre(dt); anima(d); camera(dt); }
let ant=0; function quadro(t){ requestAnimationFrame(quadro); if(J_.parado) return; const dt=Math.min(.05,(t-ant)/1000||.016); ant=t; if(est==='capa') { return; } passo(dt); ren.render(cena,cam); sobrepoe(dt); painel(dt); adapta(dt); cv.style.cursor=est==='jogo'&&rat.sobre?'pointer':'default'; banda(); }
const J_=window.__j={salva,le,mortos,get nitidez(){return nitidez},get miraT(){return miraT},man,proj,solta,J,inis,quedas,tiros,zonas,NPCS,W,passo,hab,rola,cafe,usa,pega,vaiPara,equipa,sorteia,fimAbertura,proxFala,golpe,boss,ren,poderIt,parado:false,get est(){return est},get etapa(){return etapa},get tempo(){return tempo},get mortes(){return mortes},get abates(){return abates},desenha(){ ren.render(cena,cam); sobrepoe(.016); hudT=0; painel(.016); }};
passo(.001); ren.compile(cena,cam); requestAnimationFrame(quadro);
