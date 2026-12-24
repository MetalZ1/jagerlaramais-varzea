import {T,G,Peca,grupo,tela,MAT,rnd} from './kit.js';
/* Convenção: todo boneco olha para +z e pisa em y=0. Cada um tem material próprio
   para poder piscar ao levar pancada sem piscar o resto. */
const mat = ()=>MAT.clone();
const PELE='#e8b195', PRATA='#a9adb0', ESC='#33302f';

const florido = ()=>tela(256,256,(c)=>{ c.fillStyle='#45394f'; c.fillRect(0,0,256,256);
  for(let i=0;i<75;i++){ const x=rnd(256),y=rnd(256); 
    c.fillStyle='#5f8a55'; c.beginPath(); c.ellipse(x+7,y+4,8,3,rnd(3),0,7); c.fill();
    c.fillStyle=['#e0607a','#f0a0a8','#e8c26a','#d8495f'][i%4];
    for(let k=0;k<5;k++){ c.beginPath(); c.arc(x+Math.cos(k*1.256)*4.5,y+Math.sin(k*1.256)*4.5,4,0,7); c.fill(); }
    c.fillStyle='#fff0c0'; c.beginPath(); c.arc(x,y,2.4,0,7); c.fill(); } });
export const azulejo = ()=>{ const t=tela(128,128,c=>{ c.fillStyle='#eef0ea'; c.fillRect(0,0,128,128);
  c.strokeStyle='#2f55ad'; c.fillStyle='#2f55ad'; c.lineWidth=5;
  for(const [x,y] of [[0,0],[128,0],[0,128],[128,128]]){ c.beginPath(); c.arc(x,y,40,0,7); c.stroke(); c.beginPath(); c.arc(x,y,18,0,7); c.fill(); }
  c.beginPath(); c.moveTo(64,34); c.lineTo(94,64); c.lineTo(64,94); c.lineTo(34,64); c.closePath(); c.fill();
  c.fillStyle='#eef0ea'; c.beginPath(); c.arc(64,64,11,0,7); c.fill();
  c.strokeStyle='#b9bdb6'; c.lineWidth=3; c.strokeRect(0,0,128,128); }); t.wrapS=t.wrapT=T.RepeatWrapping; return t; };

export function tamanco(m){
  const p=new Peca(), V='#a9442f', V2='#8b3323';
  p.add(G.macia(.5,.34,1.5,.12),V,[0,0,0]).add(G.bola(.36,16),V,[0,.12,.78],[-.35,0,0],[.82,.78,1.45])
   .add(G.cone(.19,.36,12),V,[0,.3,1.24],[.95,0,0]).add(G.caixa(.34,.1,.85),'#4a1c14',[0,.15,-.28])
   .add(G.cil(.13,.13,.8,14),PRATA,[0,.22,-.3],[1.571,0,0]).add(G.cil(.17,.17,.12,14),'#74787b',[0,.22,-.05],[1.571,0,0])
   .add(G.cil(.17,.17,.12,14),'#74787b',[0,.22,-.52],[1.571,0,0])
   .add(G.macia(.62,.14,.24,.04),V2,[0,.36,.45]).add(G.macia(.24,.06,.26,.02),PRATA,[0,.45,.45]).add(G.aro(.11,.035,14),PRATA,[0,0,-.86],[0,1.571,0]);
  for(let i=0;i<13;i++) p.add(G.cone(.07,.16,4),'#b9bcbe',[0,-.22,-.68+i*.145],[Math.PI,0,0],[.6,1,1]);
  return p.malha(m);
}
export function chinela(){
  const raiz=grupo(null), corpo=grupo(raiz), m=mat();
  const mv=new T.MeshStandardMaterial({map:florido(),roughness:.9}); mv.map.wrapS=mv.map.wrapT=T.RepeatWrapping; mv.map.repeat.set(2,1);
  const perfil=[[.0,.52],[.66,.52],[.69,.6],[.64,.95],[.58,1.25],[.42,1.55],[.2,1.62],[0,1.62]].map(p=>new T.Vector2(...p));
  const vest=new T.Mesh(new T.LatheGeometry(perfil,28),mv); vest.castShadow=true; vest.receiveShadow=true;
  const tronco=grupo(corpo); tronco.add(vest);
  const av=new Peca();
  av.add(G.aro(.67,.035,28),'#6d2742',[0,.56,0],[1.571,0,0]);
  av.add(new T.CylinderGeometry(.655,.72,.52,18,1,true,-1,2),'#d9c49c',[0,.88,0]);          // avental
  av.add(new T.CylinderGeometry(.5,.62,.42,12,1,true,-.5,1),'#d9c49c',[0,1.3,.02]);
  av.add(new T.CylinderGeometry(.7,.74,.22,18,1,true,-.8,1.6),'#c5ad80',[0,.8,.01]);          // bolso
  [['#8fd13a',-.5],['#3b6fd1',-.3],['#d23b3b',-.1],['#e8c23a',.12],['#d85aa6',.32],['#a9adb0',.5]].forEach(([c,a])=>
    av.add(G.cil(.035,.035,.26,6),c,[Math.sin(a)*.72,.95,Math.cos(a)*.72],[0,0,a*.3]));
  av.add(G.caixa(.09,.7,.04),'#cdb88f',[.17,1.25,-.5],[-.3,0,.5]).add(G.caixa(.09,.7,.04),'#cdb88f',[-.17,1.25,-.5],[-.3,0,-.5]);
  av.add(G.bola(.12,8),'#d9c49c',[.1,1,-.64],[0,0,.6],[1.3,.6,.4]).add(G.bola(.12,8),'#d9c49c',[-.1,1,-.64],[0,0,-.6],[1.3,.6,.4]);
  tronco.add(av.malha(m));
  const cab=grupo(corpo,0,1.72,0), h=new Peca();
  h.add(G.bola(.4,20),PELE,[0,.12,.06],[0,0,0],[1.08,.95,.95]).add(G.bola(.19,12),'#ee9f88',[.24,.02,.28]).add(G.bola(.19,12),'#ee9f88',[-.24,.02,.28])
   .add(G.bola(.1,10),'#ea9079',[0,.1,.47]).add(G.bola(.15,10),PELE,[0,-.18,.28])
   .add(G.bola(.05,8),'#2a1a14',[.14,.2,.41]).add(G.bola(.05,8),'#2a1a14',[-.14,.2,.41])
   .add(G.aro(.1,.014,16),'#d9b04a',[.14,.17,.45]).add(G.aro(.1,.014,16),'#d9b04a',[-.14,.17,.45])
   .add(G.caixa(.17,.04,.05),'#f4f1ee',[.15,.32,.4],[0,0,-.22]).add(G.caixa(.17,.04,.05),'#f4f1ee',[-.15,.32,.4],[0,0,.22])
   .add(G.aro(.1,.018,10,2.2),'#8e3b35',[0,-.03,.42],[0,0,3.6]);
  const cab2=[[0,.66,-.05,.36],[.3,.6,.05,.28],[-.3,.6,.05,.28],[.47,.38,-.04,.27],[-.47,.38,-.04,.27],[.5,.12,-.12,.24],[-.5,.12,-.12,.24],[.22,.5,.24,.2],[-.22,.5,.24,.2],[0,.55,.28,.2],[0,.4,-.4,.36],[.3,.3,-.34,.3],[-.3,.3,-.34,.3],[.22,.03,-.4,.26],[-.22,.03,-.4,.26],[.2,.8,-.1,.2],[-.2,.8,-.1,.2],[0,.82,.08,.18]];
  cab2.forEach(([x,y,z,r],i)=>h.add(G.bola(r,12),i%3?'#f1eff0':'#e2dfe5',[x,y,z]));
  cab.add(h.malha(m));
  const perna=l=>{ const g=grupo(corpo,.27*l,.6,0), p=new Peca();
    p.add(G.cil(.14,.13,.3,10),PELE,[0,-.12,0]);
    ['#6d2742','#2f9a86','#e8a03a','#7a4aa0'].forEach((c,i)=>p.add(G.cil(.145,.145,.07,10),c,[0,-.24-i*.065,0]));
    p.add(G.bola(.2,12),'#8f7550',[0,-.5,.1],[0,0,0],[.85,.55,1.35]).add(G.cone(.09,.2,8),'#8f7550',[0,-.45,.36],[1.1,0,0]);
    g.add(p.malha(m)); return g; };
  const braco=l=>{ const g=grupo(corpo,.5*l,1.42,0), p=new Peca();
    p.add(G.bola(.23,12),'#5a3350',[0,-.05,0]).add(G.cil(.14,.12,.4,10),PELE,[0,-.3,.02]).add(G.bola(.13,10),PELE,[0,-.52,.04]);
    p.add(G.macia(.36,.1,.4,.04),'#eef0ea',[.05*l,.16,0],[0,0,-.35*l]).add(G.macia(.2,.05,.4,.02),'#2f55ad',[.05*l,.21,0],[0,0,-.35*l]).add(G.macia(.16,.05,.18,.02),'#4a4c50',[.05*l,.25,0],[0,0,-.35*l]);
    g.add(p.malha(m)); return g; };
  const pe=perna(1), pd=perna(-1), be=braco(1), bd=braco(-1);
  const arma=grupo(bd,.0,-.52,.1); const t=tamanco(m); t.scale.setScalar(.92); t.position.z=.45; arma.add(t);
  return {raiz,corpo,tronco,cab,pe,pd,be,bd,arma,mats:[m,mv]};
}
export function rato(elite){
  const raiz=grupo(null), corpo=grupo(raiz), m=mat(), p=new Peca(), c=elite?'#7a4a58':'#6f6a72', b='#a89aa0';
  p.add(G.bola(.36,14),c,[0,.42,-.1],[0,0,0],[.9,.85,1.35]).add(G.bola(.24,10),b,[0,.34,-.02],[0,0,0],[.8,.7,1.4]);
  for(let i=0;i<4;i++) p.add(G.aro(.33-.02*i,.035,14),['#d23b3b','#2f6fd1','#e8c23a','#2b2b2e'][i],[0,.42,-.38+i*.14],[0,0,0],[.98,.95,1]);
  p.add(G.tubo([[0,.4,-.5],[.1,.3,-.85],[-.12,.45,-1.1],[.05,.7,-1.3]],.04),'#2b2b2e').add(G.macia(.18,.14,.16,.03),'#f3ead8',[.05,.74,-1.34],[.6,0,0])
   .add(G.cil(.018,.018,.14,6),PRATA,[.0,.84,-1.4],[.6,0,0]).add(G.cil(.018,.018,.14,6),PRATA,[.1,.84,-1.4],[.6,0,0]);
  corpo.add(p.malha(m));
  const cab=grupo(corpo,0,.5,.36), h=new Peca();
  h.add(G.bola(.25,14),c,[0,0,.05],[0,0,0],[.95,.9,1.1]).add(G.cone(.16,.36,12),c,[0,-.05,.36],[1.571,0,0]).add(G.bola(.06,8),'#e58a98',[0,-.03,.54])
   .add(G.cil(.17,.17,.05,12),'#d9929c',[.22,.2,-.02],[1.3,0,-.3]).add(G.cil(.17,.17,.05,12),'#d9929c',[-.22,.2,-.02],[1.3,0,.3])
   .add(G.caixa(.05,.12,.03),'#fff6dc',[.035,-.17,.44]).add(G.caixa(.05,.12,.03),'#fff6dc',[-.035,-.17,.44]);
  cab.add(h.malha(m));
  const o=new T.MeshBasicMaterial({color:elite?'#ff5a3a':'#c8ff35'}); for(const l of [1,-1]){ const e=new T.Mesh(G.bola(.05,8),o); e.position.set(.12*l,.07,.27); cab.add(e); }
  const pernas=[[.2,.2],[-.2,.2],[.2,-.35],[-.2,-.35]].map(([x,z])=>{ const g=grupo(corpo,x,.24,z), q=new Peca(); q.add(G.cil(.07,.06,.22,8),c,[0,-.1,0]).add(G.bola(.08,8),'#d9929c',[0,-.19,.05],[0,0,0],[1,.5,1.5]); g.add(q.malha(m)); return g; });
  return {raiz,corpo,cab,pernas,mats:[m]};
}
export function geladeira(elite){
  const raiz=grupo(null), corpo=grupo(raiz), m=mat(), c=elite?'#d8a43a':rnd()<.5?'#7fc3b4':'#e9e2cf', p=new Peca();
  p.add(G.macia(1.1,1.9,.85,.12),c,[0,1.2,-.05]).add(G.caixa(.9,1.6,.06),'#2b3a44',[0,1.2,.38]);
  [.75,1.15,1.6].forEach(y=>p.add(G.caixa(.86,.04,.1),PRATA,[0,y,.4]));
  p.add(G.cil(.09,.09,.3,8),'#c4532d',[-.25,1.33,.4]).add(G.bola(.12,8),'#8fd13a',[.15,.87,.42]).add(G.macia(.26,.16,.1,.03),'#e8c23a',[.1,1.25,.42]);
  for(let i=0;i<6;i++) p.add(G.cone(.07,.2,4),'#eaf8ff',[-.36+i*.145,1.94,.44],[Math.PI,0,0]).add(G.cone(.07,.18,4),'#eaf8ff',[-.36+i*.145,.46,.44]);
  p.add(G.caixa(.7,.08,.5),'#8d5a3a',[0,2.19,-.05],[0,.1,0]).add(G.tubo([[-.3,2.2,-.1],[-.45,2.6,-.1],[-.6,2.85,-.2]],.02),PRATA).add(G.tubo([[-.3,2.2,-.1],[-.1,2.6,-.1],[.1,2.9,-.2]],.02),PRATA);
  corpo.add(p.malha(m));
  const porta=grupo(corpo,.55,1.2,.4), d=new Peca();
  d.add(G.macia(1.06,1.86,.14,.06),c,[-.53,0,.06]).add(G.macia(.07,.5,.09,.03),PRATA,[-.95,.1,.17]).add(G.caixa(.2,.16,.02),'#f3e6c8',[-.3,.5,.14],[0,0,.15]).add(G.caixa(.15,.15,.02),'#d23b3b',[-.6,-.2,.14],[0,0,-.2]).add(G.caixa(.13,.16,.02),'#2f6fd1',[-.35,-.45,.14]);
  porta.add(d.malha(m));
  const o=new T.MeshBasicMaterial({color:'#8fe8ff'}); for(const l of [1,-1]){ const e=new T.Mesh(G.bola(.1,10),o); e.position.set(-.53+.22*l,.62,.15); porta.add(e); }
  const pernas=[1,-1].map(l=>{ const g=grupo(corpo,.32*l,.32,0),q=new Peca(); q.add(G.cil(.09,.12,.3,8),'#55585b',[0,-.14,0]).add(G.macia(.26,.1,.4,.04),'#55585b',[0,-.26,.06]); g.add(q.malha(m)); return g; });
  return {raiz,corpo,porta,pernas,mats:[m]};
}
export function galo(){
  const raiz=grupo(null), corpo=grupo(raiz,0,1.5,0), m=mat(), p=new Peca(), C='#a9a69d', C2='#8b8880', F='#9a5230';
  p.add(G.macia(2,1.7,2.4,.25),C,[0,.5,0]).add(G.macia(1.6,1.2,.8,.2),'#b8b4a8',[0,.6,1.2]).add(G.macia(1.5,.5,1.2,.1),C2,[0,1.4,-.5],[.2,0,0]);
  for(let i=0;i<5;i++){ const a=-.5+i*.25; p.add(G.macia(.34,1.9,.28,.06),i%2?C2:C,[a*1.7,1.5,-1.5-.1*(2-Math.abs(i-2))],[-.5,0,-a*.7]).add(G.cil(.03,.03,.8,5),F,[a*2.2,2.6,-2],[-.5,0,-a*.7]); }
  [[.7,.9,.4],[-.8,.2,.7],[.3,.1,1.35]].forEach(([x,y,z])=>p.add(G.macia(.45,.3,.35,.03),'#c4693f',[x,y,z]));
  for(let i=0;i<6;i++) p.add(G.cil(.03,.03,.6,5),F,[-.9+rnd(1.8),1.5,-.6+rnd(1)],[rnd(.6),0,rnd(-.4,.4)]);
  corpo.add(p.malha(m));
  const cab=grupo(corpo,0,1.4,1.1), h=new Peca();
  h.add(G.macia(.7,1.3,.7,.14),C,[0,.3,0],[-.15,0,0]).add(G.macia(.9,.8,.95,.18),'#b8b4a8',[0,1.15,.15]).add(G.cone(.28,.8,4),'#e8a03a',[0,1.05,.95],[1.571,.785,0]);
  for(let i=0;i<4;i++) h.add(G.macia(.16,.5+(i==1?.2:0),.34,.05),'#d2402c',[0,1.72,.45-i*.3],[-.2,0,0]);
  h.add(G.macia(.16,.45,.22,.06),'#d2402c',[.12,.62,.62]).add(G.macia(.16,.45,.22,.06),'#d2402c',[-.12,.62,.62]);
  cab.add(h.malha(m));
  const o=new T.MeshBasicMaterial({color:'#ffd23a'}); for(const l of [1,-1]){ const e=new T.Mesh(G.bola(.13,10),o); e.position.set(.44*l,1.28,.4); cab.add(e); }
  const asas=[1,-1].map(l=>{ const g=grupo(corpo,1.02*l,.95,.2), q=new Peca(); q.add(G.macia(.25,1.1,1.8,.08),C2,[.1*l,-.4,-.2]); for(let i=0;i<4;i++) q.add(G.macia(.16,.8,.34,.05),i%2?C:C2,[.14*l,-1,-.9+i*.42]); g.add(q.malha(m)); return g; });
  const pernas=[1,-1].map(l=>{ const g=grupo(raiz,.55*l,1.4,0), q=new Peca(); q.add(G.cil(.16,.14,1.2,8),'#e8a03a',[0,-.65,0]); for(let i=-1;i<2;i++) q.add(G.macia(.2,.16,.8,.05),'#e8a03a',[i*.22,-1.3,.3],[0,i*.4,0]); q.add(G.macia(.2,.16,.5,.05),'#e8a03a',[0,-1.3,-.3]); g.add(q.malha(m)); return g; });
  return {raiz,corpo,cab,asas,pernas,mats:[m]};
}
export function botijao(){
  const raiz=grupo(null), corpo=grupo(raiz), m=mat(), p=new Peca();
  p.add(G.cil(.36,.36,.7,16),'#3f78b8',[0,.75,0]).add(G.bola(.36,14),'#3f78b8',[0,1.08,0],[0,0,0],[1,.55,1]).add(G.bola(.36,14),'#35669c',[0,.42,0],[0,0,0],[1,.5,1]).add(G.aro(.2,.035,14),PRATA,[0,1.36,0],[1.571,0,0]).add(G.cil(.06,.06,.2,8),'#d9a93a',[0,1.34,0]).add(G.caixa(.5,.2,.02),'#f3ead8',[0,.62,.36])
   .add(G.caixa(.2,.05,.04),'#1f2a38',[.14,1.06,.33],[0,0,-.4]).add(G.caixa(.2,.05,.04),'#1f2a38',[-.14,1.06,.33],[0,0,.4]);
  corpo.add(p.malha(m)); const o=new T.MeshBasicMaterial({color:'#ff7a2a'}); for(const l of [1,-1]){ const e=new T.Mesh(G.bola(.06,8),o); e.position.set(.13*l,.95,.34); corpo.add(e); }
  const pernas=[1,-1].map(l=>{ const g=grupo(corpo,.16*l,.32,0),q=new Peca(); q.add(G.cil(.06,.06,.24,8),'#2b2b2e',[0,-.12,0]).add(G.bola(.11,8),'#8a5a3a',[0,-.25,.05],[0,0,0],[1,.6,1.5]); g.add(q.malha(m)); return g; });
  return {raiz,corpo,pernas,mats:[m]};
}
/* Carro do Ovo: kombi com alto-falante na capota e cara de poucos amigos. */
export function kombi(){
  const raiz=grupo(null), corpo=grupo(raiz), m=mat(), p=new Peca(), V='#34424c';
  p.add(G.macia(2.2,1.1,4.4,.2),'#e8b83a',[0,1,0]).add(G.macia(2.1,1,4,.25),'#f3ead8',[0,1.95,-.1]).add(G.caixa(2.14,.55,2.8),V,[0,1.95,-.3]).add(G.caixa(1.7,.6,.08),V,[0,1.95,1.9],[-.1,0,0])
   .add(G.caixa(.7,.12,.06),'#5a2a1a',[.42,2.32,1.95],[0,0,-.35]).add(G.caixa(.7,.12,.06),'#5a2a1a',[-.42,2.32,1.95],[0,0,.35]).add(G.macia(2.2,.18,.18,.05),PRATA,[0,.6,2.2]);
  for(let i=0;i<7;i++) p.add(G.cone(.1,.24,4),'#fff6dc',[-.6+i*.2,.95,2.24],[Math.PI,0,0]);
  for(const [x,z] of [[1,1.4],[-1,1.4],[1,-1.4],[-1,-1.4]]) p.add(G.cil(.44,.44,.3,14),'#2b2b2e',[x,.44,z],[0,0,1.571]).add(G.cil(.2,.2,.32,10),PRATA,[x,.44,z],[0,0,1.571]);
  for(const l of [1,-1]) p.add(G.cil(.5,.12,.7,14),PRATA,[.5*l,2.85,.5],[1.571,0,0]); for(let i=0;i<12;i++) p.add(G.bola(.17,8),i%4?'#f3ead8':'#d9a27a',[-.6+(i%4)*.4,2.6+(i>7?.2:0),-1.4+(i/4|0)*.4],[0,0,0],[1,1.25,1]);
  corpo.add(p.malha(m)); const o=new T.MeshBasicMaterial({color:'#ffd23a'}); for(const l of [1,-1]){ const e=new T.Mesh(G.bola(.2,10),o); e.position.set(.7*l,1.25,2.12); corpo.add(e); }
  return {raiz,corpo,carro:1,mats:[m]};
}
export function gente({camisa,calca='#3d4a78',cabelo='#3b2a22',pele=PELE,crianca,fone,brilho}){
  const raiz=grupo(null), corpo=grupo(raiz), m=mat(), p=new Peca(), k=crianca?.72:1;
  p.add(G.macia(.7,.75,.42,.14),camisa,[0,1.15,0]).add(G.macia(.62,.3,.4,.1),calca,[0,.74,0]);
  if(crianca) p.add(G.macia(.62,.75,.34,.1),'#8f8266',[0,1.2,-.36]).add(G.macia(.4,.3,.16,.05),'#7a6d52',[0,1.02,-.56]).add(G.tubo([[.25,1.5,-.4],[.6,1.8,-.2],[.55,1.1,.1],[.2,1.72,.4]],.03),'#cfe6ea').add(G.caixa(.04,.6,.02),'#2f9a86',[0,1.15,.215]);
  else p.add(G.macia(.26,.2,.03,.01),'#fff6dc',[0,1.24,.215]);
  corpo.add(p.malha(m));
  const cab=grupo(corpo,0,1.62,0), h=new Peca(), r=crianca?.42:.34;
  h.add(G.bola(r,18),pele,[0,.26,0]).add(G.bola(r*1.04,16),cabelo,[0,.36,-.07],[0,0,0],[1,.86,1]).add(G.bola(.05,8),'#2a1a14',[.13,.27,r*.93]).add(G.bola(.05,8),'#2a1a14',[-.13,.27,r*.93]);
  if(crianca) h.add(G.bola(.09,10),'#ec6a5e',[0,.18,r]).add(G.cil(.02,.03,.16,6),'#a8d84a',[.04,.07,r+.02]).add(G.bola(.12,8),pele,[r,.22,0]).add(G.bola(.12,8),pele,[-r,.22,0]);
  if(fone) h.add(G.aro(r+.06,.04,16,Math.PI),'#2b2b2e',[0,.28,0]).add(G.cil(.13,.13,.12,12),fone,[r+.04,.26,0],[0,0,1.571]).add(G.cil(.13,.13,.12,12),fone,[-r-.04,.26,0],[0,0,1.571]);
  cab.add(h.malha(m));
  const membro=(x,y,c1,c2,l)=>{ const g=grupo(corpo,x,y,0), q=new Peca(); q.add(G.cil(.12,.1,l,8),c1,[0,-l/2,0]).add(G.bola(.12,8),c2,[0,-l,.03],[0,0,0],l>.6?[1,.7,1.6]:[1,1,1]); g.add(q.malha(m)); return g; };
  const be=membro(.43,1.42,camisa,pele,.56), bd=membro(-.43,1.42,camisa,pele,.56), pe=membro(.17,.7,crianca?pele:calca,'#4a4f63',.62), pd=membro(-.17,.7,crianca?pele:calca,'#4a4f63',.62);
  if(brilho){ m.emissive.set(brilho); m.emissiveIntensity=.35; }
  raiz.scale.setScalar(k); return {raiz,corpo,cab,be,bd,pe,pd,mats:[m]};
}

/* ═════ personagens jogáveis das runs 2 e 3 ═════ mesmas peças da Dona Chinela: pe/pd pernas, be/bd braços, arma na mão */
export function catarino(){
  const g=gente({camisa:'#d99a2b',crianca:1}), arma=grupo(g.bd,0,-.5,.1), p=new Peca();
  p.add(G.cil(.09,.09,1.1,12),'#d9b04a',[0,0,.45],[1.571,0,0]).add(G.cil(.24,.1,.4,14),'#c4532d',[0,0,1.12],[1.571,0,0]).add(G.aro(.24,.035,14),PRATA,[0,0,1.31]);
  for(let i=0;i<4;i++) p.add(G.cil(.045,.045,.06,8),'#2f9a86',[0,.1,.2+i*.19]); p.add(G.bola(.13,10),'#a8d84a',[0,.16,-.05]); arma.add(p.malha(g.mats[0]));
  return {...g,arma,k:.86,tipo:'catarino'}; }
export function pombo(){
  const raiz=grupo(null), corpo=grupo(raiz,0,0,0), m=mat(), p=new Peca(), C='#77859c', C2='#4d5a70', Y='#e0ab35', K='#2b2f38';
  p.add(G.bola(.47,18),C,[0,.98,.02],[.2,0,0],[1,1.1,1.08]).add(G.bola(.37,14),'#2f8f72',[0,1.32,.13],[0,0,0],[1,.7,1]).add(G.bola(.36,14),'#7a4f86',[0,1.18,.2],[0,0,0],[1,.6,1]).add(G.bola(.3,14),C,[0,1.48,.12]);
  for(let i=-1;i<2;i++) p.add(G.macia(.2,.07,.85,.03),C2,[i*.17,.84,-.62],[.3,i*-.18,0]);
  /* crucifixo de placa */ p.add(G.caixa(.09,.36,.05),'#a8623f',[0,1.02,.56],[-.15,0,0]).add(G.caixa(.26,.09,.05),'#a8623f',[0,1.09,.55],[-.15,0,0]).add(G.caixa(.11,.11,.03),'#3f9a4a',[0,1.09,.59],[-.15,0,0]);
  /* roteador amarelo nas costas */ p.add(G.macia(.66,.24,.52,.05),Y,[0,1.36,-.36],[.35,0,0]).add(G.macia(.68,.1,.54,.03),K,[0,1.25,-.34],[.35,0,0]).add(G.cil(.1,.1,.24,12),'#c47a45',[.12,1.56,-.3],[0,0,1.571]); for(const x of [-.24,.24]) p.add(G.cil(.025,.045,.8,6),K,[x*1.25,1.86,-.46],[-.2,0,-x*1.1]);
  corpo.add(p.malha(m)); [['#ff3b2a',-.1],['#7dff3a',.02]].forEach(([c,x])=>{ const e=new T.Mesh(G.bola(.035,6),new T.MeshBasicMaterial({color:c})); e.position.set(x-.12,1.4,-.62); corpo.add(e); });
  const cab=grupo(corpo,0,1.62,.1), h=new Peca();
  h.add(G.bola(.29,16),C,[0,.12,0]).add(G.cone(.09,.26,8),'#59606c',[0,.05,.35],[1.9,0,0]).add(G.bola(.08,8),'#e8b9b4',[0,.13,.29],[0,0,0],[1.2,.6,1]).add(G.bola(.085,10),'#ffb52a',[-.15,.2,.2]).add(G.bola(.04,8),'#1a1012',[-.16,.2,.275]).add(G.macia(.2,.07,.12,.02),C2,[-.15,.285,.19],[.2,0,-.25]).add(G.caixa(.025,.16,.02),'#a03a3a',[-.17,.05,.25])
   /* olho de câmera */ .add(G.cil(.13,.12,.3,14),PRATA,[.2,.2,.2],[1.571,0,0]).add(G.cil(.1,.1,.02,14),K,[.2,.2,.36],[1.571,0,0]);
  for(let i=0;i<5;i++) h.add(G.macia(.06,.36-.04*Math.abs(i-1),.13,.02),i%2?'#2f3848':'#3a4558',[(i%2-.5)*.06,.46-.03*i,.14-i*.1],[-.25*i+.15,0,(i%2-.5)*.3]); cab.add(h.malha(m));
  const ol=new T.Mesh(G.bola(.05,10),new T.MeshBasicMaterial({color:'#ff2a1a'})); ol.position.set(.2,.2,.365); cab.add(ol);
  const asa=l=>{ const g=grupo(corpo,.43*l,1.22,0), q=new Peca(); if(l<0) q.add(G.macia(.12,.6,.52,.05),PRATA,[-.05,-.25,-.04]).add(G.macia(.13,.58,.16,.03),'#3f8fc4',[-.055,-.26,-.16]).add(G.bola(.04,6),'#a8623f',[-.12,-.1,.1]); else q.add(G.macia(.12,.6,.5,.05),C2,[.05,-.25,-.06]);
    for(let i=0;i<3;i++) l<0?q.add(G.macia(.08,.34,.16,.03),C2,[-.06,-.62,-.24+i*.17]):q.add(G.macia(.03,.46,.09,.01),'#c3c9ce',[.07,-.62,.02+i*.13],[-.35-i*.2,0,0]); g.add(q.malha(m)); return g; };
  const perna=l=>{ const g=grupo(corpo,.18*l,.56,0), q=new Peca(); q.add(G.cil(.055,.05,.42,8),PRATA,[0,-.2,0]); if(l<0) q.add(G.cil(.13,.13,.09,14),K,[0,-.43,.02],[0,0,1.571]).add(G.cil(.06,.06,.1,10),PRATA,[0,-.43,.02],[0,0,1.571]); else for(let i=-1;i<2;i++) q.add(G.macia(.07,.06,.32,.02),'#cf7f84',[i*.08,-.5,.12],[0,i*.45,0]); g.add(q.malha(m)); return g; };
  const be=asa(1), bd=asa(-1), arma=grupo(bd,0,-.6,0);
  return {raiz,corpo,cab,be,bd,pe:perna(1),pd:perna(-1),arma,k:1,tipo:'pombo',mats:[m]}; }

/* ═════ bichos e coisas das runs 1 (fim), 2 e 3 ═════ solto = animação própria */
export function cubo(elite){ const raiz=grupo(null), corpo=grupo(raiz), m=mat(), p=new Peca(), k=elite?1.5:1, c=elite?'#ff4fd8':'#c9c9d4';
  p.add(G.caixa(.9*k,.9*k,.9*k),c,[0,.75*k,0]).add(G.caixa(.92*k,.12,.92*k),'#8a8aa0',[0,1.2*k,0]).add(G.caixa(.14,.2,.04),'#1a1012',[.2*k,.85*k,.46*k]).add(G.caixa(.14,.2,.04),'#1a1012',[-.2*k,.85*k,.46*k]).add(G.caixa(.5*k,.07,.04),'#1a1012',[0,.55*k,.46*k]); corpo.add(p.malha(m));
  return {raiz,corpo,mats:[m],solto(e,t){ const w=t*13+e.fase, at=e.bate>0?Math.sin((1-e.bate/.5)*3.14):0; corpo.position.set(0,Math.abs(Math.sin(w))*.3*(e.anda||0),at*.6); corpo.rotation.set(at*.5,0,e.tonto>0?Math.sin(t*18)*.2:Math.sin(w)*.08*(e.anda||0)); }}; }
export function entulho(){ const raiz=grupo(null), corpo=grupo(raiz), m=mat(), p=new Peca(); const c=['#a03a4a','#b98a54','#7fc3b4','#e9e2cf','#d9a93a','#c4693f'];
  for(let i=0;i<15;i++) p.add(G.macia(rnd(.7,1.5),rnd(.5,1.2),rnd(.6,1.2),.08),c[i%6],[rnd(-.7,.7),.4+(i%3)*.75,-3.6+i*.52],[rnd(-.4,.4),rnd(3),rnd(-.4,.4)]); p.add(G.caixa(.1,1,2.4),'#f3ead8',[.95,1.7,0],[0,0,-.1]).add(G.caixa(.04,.12,1.6),'#d2301c',[1.03,1.8,0],[0,0,-.1]).add(G.caixa(.04,.12,1.1),'#d2301c',[1.0,1.5,0],[0,0,-.1]); corpo.add(p.malha(m));
  return {raiz,corpo,mats:[m],solto(e){ raiz.rotation.y=0; corpo.position.x=e.flash>0?.12:0; }}; }
const COR={chinela:'#c4532d',catarino:'#ffc94a',pombo:'#23d7a0'};
export function trava(h){ const raiz=grupo(null), corpo=grupo(raiz), m=mat(), p=new Peca(), c=COR[h];
  if(h==='chinela') p.add(G.macia(1.7,2.6,1.7,.15),'#a9a69d',[0,1.3,0]).add(G.macia(1.9,.4,1.9,.08),'#8b8880',[0,.3,0]).add(G.macia(1.9,.4,1.9,.08),'#8b8880',[0,2.5,0]);
  else if(h==='catarino') p.add(G.cil(.7,.95,2.4,14),'#5a3a30',[0,1.2,0]).add(G.aro(.85,.1,18),'#ff7a2a',[0,.8,0],[1.571,0,0]).add(G.aro(.78,.1,18),'#ff7a2a',[0,1.6,0],[1.571,0,0]);
  else p.add(G.macia(1.3,2.2,1.3,.2),'#2b3040',[0,1.3,0]).add(G.cil(.06,.06,1.2,6),PRATA,[.3,3,0]).add(G.cil(.06,.06,1.2,6),PRATA,[-.3,3,0]);
  p.add(G.aro(.34,.09,14),'#1a1012',[0,1.5,.92]); corpo.add(p.malha(m)); const luz=new T.Mesh(G.bola(.3,14),new T.MeshBasicMaterial({color:c})); luz.position.set(0,1.5,.92); corpo.add(luz);
  const casca=new T.Mesh(G.bola(1.9,20),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.25,depthWrite:false})); casca.position.y=1.4; raiz.add(casca);
  return {raiz,corpo,luz,casca,mats:[m],solto(e,t){ raiz.rotation.y=.785; casca.visible=!!e.casca; casca.material.opacity=.2+Math.sin(t*9)*.06; luz.scale.setScalar(1+Math.sin(t*5)*.15); corpo.rotation.z=e.flash>0?.05:0; }}; }
export function coisa(tipo){ const p=new Peca(), g=grupo(null); let luz=null;
  if(tipo==='tomada'){ p.add(G.macia(.8,1.1,.3,.06),'#f3ead8',[0,1,0]).add(G.caixa(.12,.7,.12),'#55504a',[0,.35,0]).add(G.macia(.3,.3,.4,.05),'#1f2229',[0,1,.3]).add(G.tubo([[0,1,.45],[.3,.5,.9],[.8,.06,1.2],[1.8,.05,1.4]],.05),'#1f2229'); luz=[0,1.42,.17]; }
  if(tipo==='antena'){ p.add(G.cil(.08,.14,3.4,8),'#8a8aa0',[0,1.7,0]).add(G.macia(.9,.6,.7,.05),'#c9c9d4',[0,.3,0]); for(let i=0;i<4;i++) p.add(G.cil(.03,.03,1.5-i*.28,5),'#8a8aa0',[0,2.2+i*.35,0],[0,0,1.571]); luz=[0,3.5,0]; }
  if(tipo==='bilhete'){ p.add(G.macia(.7,.9,.03,.01),'#fff6dc',[0,1.3,.06]).add(G.cil(.04,.04,1.4,6),'#7a5a3e',[0,.7,0]); for(let i=0;i<4;i++) p.add(G.caixa(.48,.04,.02),'#6d4a33',[0,1.55-i*.15,.09]); p.add(G.caixa(.12,.12,.04),'#d2402c',[0,1.7,.09]); }
  if(tipo==='chinelo'){ p.add(G.macia(.34,.09,.85,.04),'#2f6fd1',[0,.1,0]).add(G.tubo([[-.13,.02,.05],[0,-.02,.3],[.13,.02,.05]],.03),'#f3ead8'); luz=[0,.24,-.2]; }
  if(tipo==='portal'){ p.add(G.aro(1.5,.16,28),'#8a8aa0',[0,1.8,0]).add(G.macia(3.4,.3,1,.05),'#c9c9d4',[0,.15,0]); }
  g.add(p.malha()); if(luz){ const o=new T.Mesh(G.bola(tipo==='chinelo'?.07:.13,10),new T.MeshBasicMaterial({color:'#ff3b2a'})); o.position.set(...luz); g.add(o); g.luz=o.material; } return g; }
export function cursor(){ const f=new T.Shape(); [[0,0],[0,-1.7],[.42,-1.32],[.7,-1.95],[1,-1.8],[.72,-1.2],[1.25,-1.15]].forEach(([x,y],i)=>i?f.lineTo(x,y):f.moveTo(x,y)); const g=grupo(null); const o=new T.Mesh(new T.ExtrudeGeometry(f,{depth:.2,bevelEnabled:false}),new T.MeshBasicMaterial({color:'#fff'})), b=new T.Mesh(o.geometry,new T.MeshBasicMaterial({color:'#1a1012'})); b.scale.set(1.18,1.14,.8); b.position.set(-.09,.14,-.05); g.add(o,b); g.rotation.set(-.3,.785,0,'YXZ'); g.scale.setScalar(1.5); return g; }
