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
