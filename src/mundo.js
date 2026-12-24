import {T,G,Peca,grupo,tela,MAT,rnd,escolhe,prende} from './kit.js';
import {azulejo} from './modelos.js';
import * as C from './conteudo.js';
import * as H from './historia.js';
import {camp,run} from './campanha.js';
/* O bairro é este desenho. Cada letra vale 4×4 metros: # prédio, = asfalto, . chão.
   Embaixo à esquerda: pracinha do Catarino. Acima dela: caixa d'água e beco das geladeiras. No centro: pracinha do meio e ladeira.
   No alto: feira. À direita: campinho, oficina e, lá em cima, a quadra do Galo. */
export const MAPA=`
###########################################
###########################################
##################..........###############
####......########..........#####.......###
###........#######..........#####.......###
###........=======..........#####.......###
###........=======..........#####.......###
###........#######..........#####.......###
###.......########..........#######..######
####..############..........#######..######
####..################..#####...###..######
####..################..#####...###..######
####..################..#####...###..######
####..#############......#####.##......####
####..############........####.##.......###
####.....#########........=======.......###
###.......========........=======.......###
###.......========........#######.......###
###.......###.####........#######......####
###.......###.####.......##########..######
#####..#####...#####..#############..######
#####..#####...#####..#############..######
#####..#####...#####..#############..######
#####..#############..#############..######
#####..#############..#############..######
#####..#############..#############..######
#####..###########......#######........####
#####..###########......#######........####
####.....#########......#######........####
###......=========......=======........####
###......=========......=======........####
###......##########....########........####
####....########################......#####
###########################################
###########################################
###########################################`.trim().split('\n');
/* Run 3: o lugar dos cortados entra embaixo do bairro (vírgula = chão sem textura). LCORTE = primeira linha dele. */
export const LCORTE=MAPA.length;
if(run===3){ const g=Array.from({length:16},()=>Array(MAPA[0].length).fill('#')); for(const [a,b,c,d] of H.CORTES) for(let l=b;l<=d;l++) for(let k=a;k<=c;k++) g[l-LCORTE][k]=','; MAPA.push(...g.map(l=>l.join(''))); }
/* pedaço do bairro que um deus já levou */
export const apagado=(c,l)=>camp.fora.slice(0,run-1).some(d=>{ const [a,b,e,f]=H.APAGA[d]; return c>=a&&l>=b&&c<=e&&l<=f; });
const cru=(c,l)=>l>=LCORTE-1&&run===3||apagado(c,l);
export const TL=4, NX=MAPA[0].length, NZ=MAPA.length, LX=NX*TL, LZ=NZ*TL;
export const tx=c=>(c+.5)*TL-LX/2, tz=l=>(l+.5)*TL-LZ/2;
const ch=(c,l)=>MAPA[l]?.[c]??'#';

/* ───── navegação: grade de meio metro, já engordada pelo raio do boneco ───── */
const CEL=.5, GX=LX/CEL, GZ=LZ/CEL;
export const livre=new Uint8Array(GX*GZ);
const solidos=[];
export const ci=(x,z)=>{ const i=Math.floor((x+LX/2)/CEL), j=Math.floor((z+LZ/2)/CEL); return i<0||j<0||i>=GX||j>=GZ?-1:j*GX+i; };
export const pisavel=(x,z)=>{ const c=ci(x,z); return c>=0&&livre[c]===1; };
export function solido(x,z,mx,mz,tag){ solidos.push({x,z,mx,mz,tag}); }
export function refazGrade(){
  const R=.42;
  for(let j=0;j<GZ;j++) for(let i=0;i<GX;i++){
    const x=(i+.5)*CEL-LX/2, z=(j+.5)*CEL-LZ/2; let ok=1;
    for(const [a,b] of [[R,0],[-R,0],[0,R],[0,-R],[R*.7,R*.7],[-R*.7,R*.7],[R*.7,-R*.7],[-R*.7,-R*.7]])
      if(ch(Math.floor((x+a+LX/2)/TL),Math.floor((z+b+LZ/2)/TL))==='#'){ ok=0; break; }
    livre[j*GX+i]=ok; }
  for(const s of solidos){ const a=Math.floor((s.x-s.mx-R+LX/2)/CEL), b=Math.ceil((s.x+s.mx+R+LX/2)/CEL), c=Math.floor((s.z-s.mz-R+LZ/2)/CEL), d=Math.ceil((s.z+s.mz+R+LZ/2)/CEL);
    for(let j=c;j<d;j++) for(let i=a;i<b;i++) if(i>=0&&j>=0&&i<GX&&j<GZ) livre[j*GX+i]=0; }
}
export function tiraSolido(tag){ for(let i=solidos.length;i--;) if(solidos[i].tag===tag) solidos.splice(i,1); refazGrade(); }
export function maisPerto(x,z){ if(pisavel(x,z)) return [x,z];
  for(let r=.5;r<14;r+=.5) for(let a=0;a<16;a++){ const X=x+Math.cos(a*.3927)*r, Z=z+Math.sin(a*.3927)*r; if(pisavel(X,Z)) return [X,Z]; } return null; }
export function visada(x,z,X,Z){ const d=Math.hypot(X-x,Z-z), n=Math.ceil(d/.25); for(let i=1;i<=n;i++) if(!pisavel(x+(X-x)*i/n,z+(Z-z)*i/n)) return false; return true; }
/* Campo de distância: uma varredura a partir do alvo serve para todos que querem chegar nele. */
const fila=new Int32Array(GX*GZ);
export function campo(x,z,lim=9999,out=new Uint16Array(GX*GZ)){
  out.fill(65535); const p=maisPerto(x,z); if(!p) return out; const c0=ci(...p); let a=0,b=0; out[c0]=0; fila[b++]=c0;
  while(a<b){ const c=fila[a++], d=out[c]+1; if(d>lim) continue; for(const o of [1,-1,GX,-GX]){ const n=c+o; if(livre[n]&&out[n]===65535){ out[n]=d; fila[b++]=n; } } }
  return out; }
export function rumo(cp,x,z){ /* ponto mais adiante no caminho que ainda se enxerga em linha reta */
  let c=ci(x,z); if(c<0) return null; if(cp[c]===65535){ const p=maisPerto(x,z); if(!p) return null; c=ci(...p); if(cp[c]===65535) return null; }
  let alvo=null; for(let k=0;k<16&&cp[c]>0;k++){ let m=c; for(const o of [1,-1,GX,-GX,GX+1,GX-1,-GX+1,-GX-1]) if(livre[c+o]&&cp[c+o]<cp[m]) m=c+o; if(m===c) break; c=m;
    const X=(c%GX+.5)*CEL-LX/2, Z=((c/GX|0)+.5)*CEL-LZ/2; if(k<2||visada(x,z,X,Z)) alvo=[X,Z]; else break; } return alvo; }

/* ───── prédios ───── */
const PAREDE=['#d98a4e','#e0b070','#c9694a','#7fb8b0','#d9c49a','#e3a0a0','#8fb06a','#d8b23e','#b7c7d6','#cf7f5a'];
export const predios=[];
let matAz;
function predio(cx,cz,andares,frente){
  const g=grupo(null,cx,0,cz), p=new Peca(), az=new Peca(); let y=0;
  for(let a=0;a<andares;a++){ const h=rnd(2.7,3.2), c=escolhe(PAREDE), w=4-(a?rnd(.0,.5):0), d=4-(a?rnd(0,.5):0), ox=a?rnd(-.2,.2):0, oz=a?rnd(-.2,.2):0;
    p.add(G.caixa(w,h,d),c,[ox,y+h/2,oz]).add(G.caixa(w+.25,.18,d+.25),'#a59c8c',[ox,y+h,oz]);
    if(rnd()<.55) p.add(G.caixa(rnd(.8,1.6),rnd(.5,1),.03),'#b5613f',[ox+rnd(-1,1),y+rnd(.8,2),oz+d/2+.01]);   // reboco caído
    for(const lado of [0,1]){ /* só as duas faces que a câmera vê */
      const R=lado?[0,1.571,0]:[0,0,0], P=(u,v,f)=>lado?[ox+w/2+f,y+v,oz-u]:[ox+u,y+v,oz+d/2+f];
      const porta=a===0&&rnd()<.5, u0=rnd(-.4,.4);
      if(porta){ p.add(G.caixa(1.05,2.05,.1),'#6d4a33',P(u0-.9,1.02,.0),R).add(G.caixa(.9,1.95,.12),escolhe(['#2f6f9a','#a03a2c','#3f7a4a','#d9a93a','#6a4a8a']),P(u0-.9,.98,.02),R); }
      const j=porta?[.95]:rnd()<.5?[-.9,.95]:[u0];
      for(const u of j){ p.add(G.caixa(1.15,1.05,.1),'#efe4cc',P(u,1.75,0),R).add(G.caixa(.95,.85,.12),rnd()<.2?'#ffd98a':'#34424c',P(u,1.75,.02),R);
        for(let k=-1;k<2;k++) p.add(G.caixa(.04,.85,.03),'#55504a',P(u+k*.24,1.75,.1),R);
        if(rnd()<.35) p.add(G.caixa(1.35,.06,.6),escolhe(['#8d9a9c','#b5613f','#3f8f86']),P(u,2.4,.3),lado?[0,1.571,-.0]:[.3,0,0]);
        else if(rnd()<.3) p.add(G.macia(.7,.45,.4,.05),'#d6d3c8',P(u,1.02,.2),R); }
      if(a===0&&rnd()<.4) az.add(G.caixa(4.02,1,.04),'#ffffff',P(0,.5,.02),R); }
    y+=h; }
  /* laje */
  const r=rnd(), topo=y+.09;
  if(r<.42){ p.add(G.cil(.75,.65,1,14),'#2f62a8',[-.8,topo+.75,-.7]).add(G.cil(.8,.8,.1,14),'#264f88',[-.8,topo+1.28,-.7]).add(G.caixa(1.5,.25,1.5),'#a59c8c',[-.8,topo+.12,-.7]); }
  if(r>.3&&r<.75){ p.add(G.cil(.03,.03,2,5),'#8d9091',[1,topo+1,-1]); for(let i=0;i<4;i++) p.add(G.cil(.018,.018,1.1-i*.18,4),'#8d9091',[1,topo+1.95,-1.35+i*.24],[0,0,1.571]); }
  if(r>.65){ p.add(G.caixa(3.6,.08,2.6),escolhe(['#8d9a9c','#a8603f','#3f8f86']),[0,topo+1.1,-.4],[.12,0,0]); for(const [x,z] of [[-1.6,.7],[1.6,.7],[-1.6,-1.5],[1.6,-1.5]]) p.add(G.cil(.05,.05,1.1,5),'#7a5a3e',[x,topo+.5,z]); }
  if(r<.2||r>.85){ p.add(G.cil(.03,.03,1.5,5),'#7a5a3e',[-1.7,topo+.7,1.6]).add(G.cil(.03,.03,1.5,5),'#7a5a3e',[1.7,topo+.7,1.6]).add(G.cil(.012,.012,3.4,4),'#eee',[0,topo+1.35,1.6],[0,0,1.571]);
    for(let i=0;i<5;i++) p.add(G.caixa(.45,rnd(.45,.75),.03),escolhe(['#e8e4da','#8fd13a','#3b6fd1','#d85a5a','#e8c23a','#7a4aa0']),[-1.2+i*.6,topo+1,1.6]); }
  if(rnd()<.3) p.add(G.aro(.32,.05,14),'#b9b6ac',[1.3,topo+.55,1.1],[-.6,.6,0]).add(G.bola(.34,12),'#c9c6bc',[1.3,topo+.5,1.1],[-.6,.6,0],[1,1,.25]);
  const corpo=p.malha(MAT); g.add(corpo); const partes=[corpo];
  if(az.geos.length){ matAz ||= new T.MeshStandardMaterial({map:(()=>{const t=azulejo(); t.repeat.set(7,1.75); return t;})(),roughness:.4}); const o=az.malha(matAz); g.add(o); partes.push(o); }
  return {g,x:cx,z:cz,h:y+.8,partes,op:1,frente};
}
/* prédio que perdeu (ou nunca teve) textura */
let matCru;
function predioCru(cx,cz,andares){ matCru ||= [['#e4e4ec','#9a9ab0'],['#e4e4ec','#9a9ab0'],['#ff4fd8','#1a1012']].map(([a,b],i)=>new T.MeshStandardMaterial({roughness:.9,map:tela(128,128,c=>{ c.fillStyle=a; c.fillRect(0,0,128,128); if(i===2){ c.fillStyle=b; c.fillRect(0,0,64,64); c.fillRect(64,64,64,64); } else { c.strokeStyle=b; c.lineWidth=2; for(let k=0;k<5;k++){ c.strokeRect(k*32,0,32,128); c.strokeRect(0,k*32,128,32); } } })}));
  const g=grupo(null,cx,0,cz), h=andares*2.9, o=new T.Mesh(G.caixa(3.96,h,3.96).translate(0,h/2,0),matCru[rnd()<.07?2:0]); o.castShadow=o.receiveShadow=true; g.add(o); return {g,x:cx,z:cz,h:h+.4,partes:[o],op:1}; }
/* ───── chão pintado ───── */
function chao(px){
  const W=LX*px,H=LZ*px,X=x=>(x+LX/2)*px,Z=z=>(z+LZ/2)*px;
  return tela(W,H,c=>{ c.fillStyle='#b9a07c'; c.fillRect(0,0,W,H);
    for(let l=0;l<NZ;l++) for(let k=0;k<NX;k++){ const t=ch(k,l); c.fillStyle=t==='='?'#77716c':t==='#'?'#9a8566':escolhe(['#c8b08a','#c2a983','#cdb692','#bfa680']); c.fillRect(k*TL*px-1,l*TL*px-1,TL*px+2,TL*px+2);
      if(t==='.'){ c.strokeStyle='#a48c6a66'; c.lineWidth=px*.05; c.strokeRect(k*TL*px,l*TL*px,TL*px,TL*px); } }
    for(let i=0;i<9500;i++){ const r=rnd(.05,.9)*px; c.fillStyle=escolhe(['#8a704e14','#fff2d012','#6b553c12','#d9bd9018']); c.beginPath(); c.ellipse(rnd(W),rnd(H),r,r*rnd(.4,1),rnd(3),0,7); c.fill(); }
    for(let i=0;i<15000;i++){ c.fillStyle=escolhe(['#7d684c55','#e8d6b255','#5d4d3a44']); const r=rnd(.02,.06)*px; c.fillRect(rnd(W),rnd(H),r,r); }
    c.lineCap='round'; for(let i=0;i<420;i++){ let x=rnd(W),y=rnd(H),a=rnd(6.3); c.strokeStyle='#6d583f77'; c.lineWidth=px*rnd(.02,.06); c.beginPath(); c.moveTo(x,y); for(let k=0;k<7;k++){ a+=rnd(-.8,.8); x+=Math.cos(a)*px*.45; y+=Math.sin(a)*px*.45; c.lineTo(x,y);} c.stroke(); }
    for(let i=0;i<1500;i++){ const x=rnd(NX),z=rnd(NZ),k=x|0,l=z|0; if(ch(k,l)==='#') continue; const borda=['#'===ch(k-1,l)&&x-k<.25,'#'===ch(k+1,l)&&x-k>.75,'#'===ch(k,l-1)&&z-l<.25,'#'===ch(k,l+1)&&z-l>.75].some(Boolean); if(!borda) continue;
      for(let b=0;b<9;b++){ c.fillStyle=escolhe(['#6f8f45','#88a653','#577a3c']); c.beginPath(); c.ellipse(x*TL*px+rnd(-.4,.4)*px,z*TL*px+rnd(-.4,.4)*px,px*.07,px*.2,rnd(-.7,.7),0,7); c.fill(); } }
    const vazios=()=>{ for(let l=0;l<NZ;l++) for(let k=0;k<NX;k++) if(cru(k,l)){ c.fillStyle=(k+l)%2?'#d9d9e2':'#e3e3ea'; const x=k*TL*px,y=l*TL*px; c.fillRect(x-1,y-1,TL*px+2,TL*px+2); c.strokeStyle='#a6a6ba'; c.lineWidth=px*.05; for(let i=0;i<4;i++){ c.strokeRect(x+i*px,y,px,TL*px); c.strokeRect(x,y+i*px,TL*px,px); } } };
    /* faixa do asfalto */ c.strokeStyle='#e8d9a0aa'; c.lineWidth=px*.14; c.setLineDash([px*1.2,px*1]);
    for(const [a,b,l] of [[9,18,30],[24,31,30],[10,18,17],[26,33,16],[11,18,6]]){ c.beginPath(); c.moveTo(a*TL*px,l*TL*px); c.lineTo(b*TL*px,l*TL*px); c.stroke(); } c.setLineDash([]);
    /* campinho */ const f=(k,l,w,h)=>{ c.strokeStyle='#f3ead8bb'; c.lineWidth=px*.12; c.strokeRect(k*TL*px,l*TL*px,w*TL*px,h*TL*px); c.beginPath(); c.moveTo((k+w/2)*TL*px,l*TL*px); c.lineTo((k+w/2)*TL*px,(l+h)*TL*px); c.stroke(); c.beginPath(); c.arc((k+w/2)*TL*px,(l+h/2)*TL*px,px*1.6,0,7); c.stroke(); }; f(32,27.4,6,4);
    /* amarelinha */ c.font=`${px*.6}px Staatliches`; c.textAlign='center'; c.textBaseline='middle'; [[0,0],[1,0],[2,-.5],[2,.5],[3,0],[4,-.5],[4,.5],[5,0]].forEach(([a,b],i)=>{ const x=X(tx(6))+a*px*.95,y=Z(tz(31.4))+b*px*.95; c.strokeStyle='#f3ead8cc'; c.lineWidth=px*.07; c.strokeRect(x,y,px*.95,px*.95); c.fillStyle='#f3ead8cc'; c.fillText(i+1,x+px*.47,y+px*.5); });
    /* chão da arena: terra batida e círculo de tinta */ const ax=X(tx(36)),az=Z(tz(5)); const gr=c.createRadialGradient(ax,az,px*2,ax,az,px*13); gr.addColorStop(0,'#a4623caa'); gr.addColorStop(1,'#a4623c00'); c.fillStyle=gr; c.fillRect(ax-px*14,az-px*14,px*28,px*28); c.strokeStyle='#d9c49a88'; c.lineWidth=px*.2; c.beginPath(); c.arc(ax,az,px*6,0,7); c.stroke();
    vazios();
    /* sombra no pé dos prédios */ for(let l=0;l<NZ;l++) for(let k=0;k<NX;k++) if(ch(k,l)!=='#'){ const s=(x,y,w,h,dx,dy)=>{ const g=c.createLinearGradient(x,y,x+dx,y+dy); g.addColorStop(0,'#3a261a77'); g.addColorStop(1,'#3a261a00'); c.fillStyle=g; c.fillRect(x,y,w,h); }, x=k*TL*px,y=l*TL*px,t=TL*px,b=px*.8;
      if(ch(k,l-1)==='#') s(x,y,t,b,0,b); if(ch(k-1,l)==='#') s(x,y,b,t,b,0); if(ch(k,l+1)==='#') s(x,y+t-b,t,b,0,b); if(ch(k+1,l)==='#') s(x+t-b,y,b,t,b,0); }
  });
}
/* ───── objetos soltos ───── */
const OBJ={
  kombi(p,c='#e8b83a'){ p.add(G.macia(1.9,.95,4,.2),c,[0,.85,0]).add(G.macia(1.8,.85,3.6,.25),'#f3ead8',[0,1.65,-.1]).add(G.caixa(1.84,.5,2.6),'#34424c',[0,1.65,-.2]).add(G.caixa(1.4,.5,.08),'#34424c',[0,1.65,1.68],[-.1,0,0]);
    for(const [x,z] of [[.85,1.25],[-.85,1.25],[.85,-1.3],[-.85,-1.3]]) p.add(G.cil(.38,.38,.26,14),'#2b2b2e',[x,.38,z],[0,0,1.571]).add(G.cil(.18,.18,.28,10),'#b9bcbe',[x,.38,z],[0,0,1.571]);
    p.add(G.cil(.17,.17,.08,12),'#fff2c0',[.6,.9,2],[1.571,0,0]).add(G.cil(.17,.17,.08,12),'#fff2c0',[-.6,.9,2],[1.571,0,0]).add(G.macia(1.9,.16,.16,.05),'#b9bcbe',[0,.5,2.02]).add(G.macia(1.3,.4,1,.05),'#a8603f',[.1,2.25,-.4],[0,.3,0]).add(G.cil(.4,.4,.25,12),'#2b2b2e',[-.2,2.2,.8]); return [1.05,2.1]; },
  fusca(p){ const c=escolhe(['#4f9fb8','#c4532d','#8fb06a']); p.add(G.macia(1.6,.6,3.2,.25),c,[0,.6,0]).add(G.bola(.85,16),c,[0,.9,-.1],[0,0,0],[.85,.8,1.2]).add(G.bola(.8,16),'#34424c',[0,1,-.1],[0,0,0],[.93,.65,1.1]); for(const [x,z] of [[.72,1],[-.72,1],[.72,-1],[-.72,-1]]) p.add(G.cil(.33,.33,.24,12),'#2b2b2e',[x,.33,z],[0,0,1.571]); return [.95,1.7]; },
  sofa(p){ const c=escolhe(['#a03a4a','#3f7a6a','#c98a3a']); p.add(G.macia(2.2,.5,.95,.12),c,[0,.4,0]).add(G.macia(2.2,.75,.3,.1),c,[0,.85,-.38]).add(G.macia(.3,.7,.95,.1),c,[1.05,.55,0]).add(G.macia(.3,.7,.95,.1),c,[-1.05,.55,0]).add(G.macia(.5,.4,.15,.06),'#e8c23a',[-.5,.85,-.1],[-.3,.2,.2]); return [1.15,.5]; },
  geladeiras(p){ p.add(G.macia(.9,1.7,.8,.1),'#7fc3b4',[-.5,.85,0]).add(G.macia(.9,1.6,.8,.1),'#e9e2cf',[.5,.8,.1],[0,.2,0]).add(G.macia(.85,1.5,.75,.1),'#c4693f',[0,1.95,0],[0,.3,1.571]).add(G.macia(.05,.5,.08,.02),'#b9bcbe',[-.8,1,.42]); return [1,.5]; },
  pneus(p){ for(let i=0;i<5;i++) p.add(G.aro(.36,.16,16),'#2f2d2e',[rnd(-.08,.08)+(i>3?.8:0),.17+(i>3?0:i*.3),rnd(-.08,.08)],[1.571,0,0]); return [.6,.5]; },
  mesa(p){ p.add(G.macia(1.1,.07,1.1,.03),'#e8c23a',[0,.8,0]); for(const [a,b] of [[1,1],[1,-1],[-1,1],[-1,-1]]) p.add(G.cil(.04,.04,.8,5),'#b9bcbe',[a*.45,.4,b*.45]); for(const l of [1,-1]) p.add(G.macia(.55,.07,.55,.03),'#e9e4d8',[l*1,.45,0]).add(G.macia(.07,.6,.55,.03),'#e9e4d8',[l*1.28,.75,0]).add(G.caixa(.4,.42,.4),'#d8d3c6',[l*1,.22,0]); p.add(G.cil(.06,.07,.28,8),'#7a4a2a',[.15,.97,.1]).add(G.cil(.05,.04,.1,8),'#fff',[-.2,.9,-.1]); return [1.3,.55]; },
  arvore(p){ p.add(G.cil(.2,.3,2.4,8),'#7a5a3e',[0,1.2,0]).add(G.tubo([[0,1.8,0],[.5,2.4,.2],[.9,2.9,.3]],.1),'#7a5a3e'); [[0,3.2,0,1.2],[.9,3,.4,.85],[-.8,2.9,.2,.9],[.1,3,-.9,.9],[.2,3.8,.2,.8]].forEach(([x,y,z,r],i)=>p.add(G.bola(r,9),i%2?'#6f9a45':'#84ad50',[x,y,z])); for(let i=0;i<9;i++) p.add(G.bola(.13,7),'#f0902a',[rnd(-1.2,1.4),rnd(2.4,3.6),rnd(.5,1.2)]); return [.35,.35]; },
  caixote(p){ p.add(G.macia(.9,.7,.7,.03),'#b98a54',[0,.35,0],[0,.2,0]).add(G.macia(.7,.6,.6,.03),'#a87a48',[.1,1,0],[0,-.3,0]).add(G.cil(.22,.22,.6,12),'#3f78b8',[.8,.3,.2]).add(G.bola(.2,10),'#3f78b8',[.8,.62,.2]); return [.8,.45]; },
  orelhao(p){ p.add(G.cil(.06,.06,1.7,8),'#77736c',[0,.85,-.1]).add(new T.SphereGeometry(.62,16,12,0,6.3,0,1.9),'#e87a2a',[0,1.75,0],[.9,0,0]).add(G.macia(.3,.42,.18,.04),'#2f6fd1',[0,1.55,-.1]); return [.4,.4]; },
  barraca(p){ const c=escolhe(['#d2402c','#2f7fb8','#3f8f5a','#e8a03a']); p.add(G.macia(2.4,.12,1.1,.03),'#b98a54',[0,.85,0]); for(const [a,b] of [[1.1,.5],[-1.1,.5],[1.1,-.5],[-1.1,-.5]]) p.add(G.cil(.04,.04,2.3,5),'#d8d3c6',[a,1.15,b]); for(let i=0;i<6;i++) p.add(G.caixa(.42,.06,1.6),i%2?'#f3ead8':c,[-1.05+i*.42,2.3,0],[.12,0,0]); for(let i=0;i<14;i++) p.add(G.bola(.13,7),escolhe(['#d2402c','#e8a03a','#6f9a45','#8a3a6a']),[rnd(-1,1),1,rnd(-.4,.4)]); return [1.25,.6]; },
  garrafa(p){ p.add(G.macia(.8,.6,.6,.04),'#b98a54',[0,.3,0]).add(G.cil(.16,.18,.55,12),'#c4532d',[-.1,.88,0]).add(G.cil(.1,.14,.16,12),'#2b2b2e',[-.1,1.22,0]).add(G.cil(.07,.06,.13,8),'#f3ead8',[.22,.67,.1]).add(G.cil(.07,.06,.13,8),'#f3ead8',[.2,.67,-.15]).add(G.macia(.5,.07,.5,.03),'#3f8f86',[.95,.4,.1]).add(G.cil(.03,.03,.4,5),'#55504a',[.95,.2,.1]); return [.45,.35]; },
  radio(p){ p.add(G.cil(.09,.14,4.6,8),'#8f8a80',[0,2.3,0]).add(G.macia(.7,.9,.35,.05),'#55606a',[0,1.2,.12]).add(G.cil(.08,.08,.06,10),'#ffd84a',[-.15,1.4,.31],[1.571,0,0]).add(G.cil(.08,.08,.06,10),'#d2402c',[.15,1.4,.31],[1.571,0,0]); for(const a of [0,2.1,4.2]) p.add(G.cil(.42,.1,.6,14),'#b9bcbe',[Math.sin(a)*.4,4.5,Math.cos(a)*.4],[1.571,0,-a],[1,1,1]); return [.4,.35]; },
  marca(p,c='#c9c9d4'){ p.add(G.caixa(1.6,1.6,1.6),c,[0,.8,0]).add(G.caixa(1.64,.1,1.64),'#8a8aa0',[0,1.6,0]); return [.85,.85]; },
  trave(p){ p.add(G.cil(.06,.06,1.6,6),'#f3ead8',[1.2,.8,0]).add(G.cil(.06,.06,1.6,6),'#f3ead8',[-1.2,.8,0]).add(G.cil(.06,.06,2.5,6),'#f3ead8',[0,1.6,0],[0,0,1.571]); return [1.25,.15]; }
};
export const objetos=[];
export function montaMundo(cena,leve){
  const raiz=grupo(cena);
  const matChao=new T.MeshStandardMaterial({map:chao(leve?14:Math.min(30,4096/LX|0)),roughness:.95});
  const ch0=new T.Mesh(new T.PlaneGeometry(LX,LZ),matChao); ch0.rotation.x=-1.5708; ch0.receiveShadow=true; raiz.add(ch0);
  for(let l=0;l<NZ;l++) for(let k=0;k<NX;k++) if(ch(k,l)==='#'){
    let perto=99; for(let a=-3;a<4;a++) for(let b=-3;b<4;b++) if(ch(k+a,l+b)!=='#'&&MAPA[l+b]) perto=Math.min(perto,Math.max(Math.abs(a),Math.abs(b)));
    if(perto>2) continue; /* a câmera nunca chega lá */
    const tapa=[[-1,0],[0,-1],[-1,-1],[-2,-1],[-1,-2]].some(([a,b])=>MAPA[l+b]&&ch(k+a,l+b)!=='#');
    const an=tapa?1:perto===1?1+(rnd()*2.4|0):2+(rnd()*1.9|0), d=cru(k,l)?predioCru(tx(k),tz(l),an):predio(tx(k),tz(l),an,!tapa); raiz.add(d.g); predios.push(d); }
  const poe=(tipo,k,l,ry=0,arg)=>{ const p=new Peca(), [mx,mz]=OBJ[tipo](p,arg), o=p.malha(); o.position.set(tx(k),0,tz(l)); o.rotation.y=ry; raiz.add(o); objetos.push(o);
    const c=Math.abs(Math.cos(ry)),s=Math.abs(Math.sin(ry)); solido(tx(k),tz(l),mx*c+mz*s,mx*s+mz*c); };
  /* pracinha do Catarino */ poe('arvore',4,28.3); poe('mesa',7,28.2,.2); poe('sofa',3.1,30.4,1.571); poe('caixote',7.7,31.8); poe('orelhao',8.3,28.2,-.3); poe('pneus',4.2,32.2);
  /* rua de baixo e ladeira */ poe('kombi',10,29.1,1.45); poe('fusca',14,30.35,1.5); poe('caixote',17.3,28.75); poe('sofa',18.2,27.2,1.571); poe('arvore',22.6,26.2); poe('mesa',19.4,26.4); poe('pneus',22.6,30.6); poe('geladeiras',18.4,29,1.571);
  /* caixa d'água */ poe('arvore',4,16); poe('caixote',8.8,17.6); poe('fusca',4.2,18.9,1.2); poe('sofa',8,14.95); poe('pneus',5.1,25.8); poe('caixote',6.35,22.4); poe('pneus',5.35,12);
  /* beco das geladeiras */ poe('geladeiras',3.1,5.4,1.571); poe('geladeiras',6.4,2.95,.1); poe('geladeiras',8.8,2.95,-.2); poe('geladeiras',10.2,5,1.571); poe('caixote',3.2,7.9); poe('arvore',7.6,7.9); poe('sofa',9.2,8.2,3.14); poe('fusca',13.6,4.85,1.6); poe('pneus',16.8,6.3);
  /* pracinha do meio */ poe('arvore',19,15); poe('arvore',24.4,16.4); poe('mesa',21,18.8); poe('sofa',18.1,16.9,1.571); poe('orelhao',24.2,13.1); poe('caixote',22.8,19.1); poe('kombi',15.8,17.35,1.5,'#4f9fb8'); poe('pneus',21.35,22); poe('caixote',19.7,24.3);
  /* becos sem saída */ poe('geladeiras',12.1,20.2); poe('pneus',14.2,22.2); poe('caixote',31.2,10); poe('sofa',29,12.1,1.571);
  /* campinho */ poe('trave',32,29.4,1.571); poe('trave',38,29.4,1.571); poe('arvore',37.9,26.2); poe('sofa',34.4,25.95); poe('caixote',31.1,27.4); poe('orelhao',37,32.1); poe('fusca',27,30.4,1.6); poe('pneus',30.4,28.75);
  /* oficina */ poe('fusca',33.4,15.8,.3); poe('fusca',38.8,15.2,-.2); poe('kombi',37.2,18,1.5,'#8fb06a'); poe('pneus',34.2,13); poe('pneus',38.2,13); poe('pneus',35,17.4); poe('caixote',36.4,12.95); poe('geladeiras',29.4,14.75,.1); poe('caixote',36.4,23.4); poe('pneus',34.75,20.6);
  /* feira */ poe('barraca',19.4,2.05); poe('barraca',21,2.05); poe('barraca',24.6,2.05); poe('barraca',26.2,2.05); poe('barraca',18,4.2,1.571); poe('barraca',18,7.4,1.571); poe('barraca',27.1,4.4,1.571); poe('barraca',27.1,7,1.571); poe('caixote',19,9.2); poe('caixote',26.6,9.1);
  /* quadra */ poe('pneus',33.1,3.1); poe('pneus',39,7.1); poe('caixote',39.1,2.9); poe('geladeiras',33.1,7.1,.6);
  if(run===3){ /* lugar dos cortados: sobras de cenário que nunca entraram */ poe('kombi',17,39.2,.5,'#c9c9d4'); poe('marca',12.8,40.75); poe('marca',19.6,43.6,.4); poe('sofa',4.2,42.2,1.571); poe('geladeiras',30.8,40.6,.6); poe('marca',27.4,48.4,.3); poe('trave',29,45.4); poe('arvore',9,49.2); poe('marca',4.6,49.4,.5); poe('kombi',37.4,45.2,1.2,'#ff4fd8'); poe('barraca',39.4,40.9,1.571);
    H.PLACAS.forEach(([k,l,txt])=>{ const t=tela(512,160,c=>{ c.fillStyle='#ffe95a'; c.fillRect(0,0,512,160); c.fillStyle='#1a1012'; c.textAlign='center'; c.textBaseline='middle'; c.font=`${Math.min(64,900/txt.length)}px Bitter,Georgia,serif`; c.fillText(txt,256,84); }), o=new T.Mesh(new T.PlaneGeometry(3.2,1),new T.MeshBasicMaterial({map:t})); o.position.set(tx(k),1.9,tz(l)); o.rotation.y=.785; raiz.add(o); objetos.push(o); }); }
  C.RADIOS.forEach(([k,l])=>poe('radio',k,l)); C.GARRAFAS.forEach(([k,l])=>poe('garrafa',k,l));
  /* postes e fiação */
  const postes=[[8.6,28.6],[12.4,28.75],[16.4,28.75],[20.1,25.8],[25,28.75],[29.4,28.75],[34.8,25.4],[36.4,21],[33,14.9],[28.4,14.75],[25.2,14.8],[23.3,11],[21.8,9.2],[16.4,4.75],[11.6,4.75],[5.3,9.6],[3.8,13.6],[10.4,15.75],[6.3,20.8],[6.3,26.6]], f=new Peca();
  postes.forEach(([k,l],i)=>{ const x=tx(k),z=tz(l); f.add(G.cil(.11,.15,6.4,8),'#8f8a80',[x,3.2,z]).add(G.caixa(1.6,.12,.12),'#7a5a3e',[x,5.9,z],[0,i,0]).add(G.cil(.22,.22,.55,10),'#77787a',[x+.25,5,z]); solido(x,z,.15,.15);
    const n=postes[(i+1)%postes.length], X=tx(n[0]),Z=tz(n[1]); for(let w=0;w<3;w++) f.add(G.tubo([[x+w*.25-.25,5.95,z],[(x+X)/2+w*.2,4.6+w*.35,(z+Z)/2],[X+w*.25-.25,5.95,Z]],.022,14),'#2b2624'); });
  const fio=f.malha(); raiz.add(fio); objetos.push(fio);
  /* rachaduras verdes */
  const mv=new T.MeshBasicMaterial({color:'#b6ff1a',toneMapped:false}), rach=new Peca(), brilhos=[];
  for(const [k,l,n] of [[5.4,4.6,6],[36.6,15.2,6],[35.6,29.2,6],[6.2,30.2,3],[36,5,7],[13.5,29.6,3],[21.6,16.4,4],[22.5,5.4,5],[35.5,10,3],[5.5,24,3],[13,21.2,4],[30,10.8,4]]) { for(let i=0;i<n;i++){ let a=i/n*6.28+rnd(.5),x=tx(k),z=tz(l); for(let s=0;s<5;s++){ const L=rnd(.35,.7), X=x+Math.cos(a)*L,Z=z+Math.sin(a)*L; rach.add(G.caixa(L*1.1,.02,.13-.022*s),'#fff',[(x+X)/2,.02,(z+Z)/2],[0,-a,0]); x=X;z=Z;a+=rnd(-.8,.8);} } brilhos.push([tx(k),tz(l)]); }
  const rm=rach.malha(mv,false); raiz.add(rm);
  const halo=tela(64,64,c=>{ const g=c.createRadialGradient(32,32,2,32,32,32); g.addColorStop(0,'#fff'); g.addColorStop(1,'#fff0'); c.fillStyle=g; c.fillRect(0,0,64,64); });
  const mh=new T.MeshBasicMaterial({map:halo,color:'#6fc80c',transparent:true,opacity:.4,depthWrite:false,toneMapped:false});
  brilhos.forEach(([x,z])=>{ const o=new T.Mesh(new T.PlaneGeometry(8,8),mh); o.rotation.x=-1.571; o.position.set(x,.04,z); raiz.add(o); });
  /* a cidade continua: caixas simples até sumir na névoa */
  const fora=[]; for(let l=-9;l<NZ+9;l++) for(let k=-9;k<NX+9;k++){ const dentro=k>=0&&l>=0&&k<NX&&l<NZ; if(dentro&&predios.some(p=>p.x===tx(k)&&p.z===tz(l))||dentro&&ch(k,l)!=='#') continue; fora.push([tx(k),tz(l)]); }
  const longe=new T.InstancedMesh(new T.BoxGeometry(3.9,1,3.9).translate(0,.5,0),new T.MeshStandardMaterial({roughness:.95}),fora.length), mm=new T.Matrix4(), cc=new T.Color(); fora.forEach(([x,z],i)=>{ longe.setMatrixAt(i,mm.makeScale(1,rnd(2.8,8.5),1).setPosition(x,0,z)); const c0=escolhe(PAREDE); longe.setColorAt(i,cru(Math.round((x+LX/2)/TL-.5),Math.round((z+LZ/2)/TL-.5))?cc.set('#d0d0da'):cc.set(c0).lerp(new T.Color('#a59c8c'),.35)); }); longe.frustumCulled=false; raiz.add(longe);
  /* portão da arena */
  const pt=new Peca(); pt.add(G.caixa(.5,3.6,.6),'#8f8a80',[-4,1.8,0]).add(G.caixa(.5,3.6,.6),'#8f8a80',[4,1.8,0]); raiz.add(pt.malha()).children.at(-1).position.set(tx(35.5),0,tz(8));
  const pf=new Peca(); for(let i=0;i<8;i++) pf.add(G.macia(.96,3,.14,.02),['#3f8f86','#c4693f','#d9a93a','#8d9a9c','#2f6f9a'][i%5],[-3.4+i*.97,1.55+rnd(-.12,.12),0]); pf.add(G.caixa(7.8,.2,.24),'#55504a',[0,2.5,.05]).add(G.caixa(7.8,.2,.24),'#55504a',[0,.7,.05]);
  const portao=pf.malha(); portao.position.set(tx(35.5),0,tz(8)); raiz.add(portao); solido(tx(35.5),tz(8),4,.4,'portao');
  const qd=new Peca(); qd.add(G.macia(.9,1.3,.4,.05),'#55606a',[0,1.3,0]).add(G.caixa(.12,.8,.12),'#55504a',[0,.4,-.1]); for(let i=0;i<3;i++) qd.add(G.cil(.09,.09,.1,8),'#1f1f22',[-.25+i*.25,1.5,.2],[1.571,0,0]);
  const quadro=qd.malha(); quadro.position.set(tx(22.4),0,tz(12.8)); solido(tx(22.4),tz(12.8),.5,.25); raiz.add(quadro);
  const luzes=[0,1,2].map(i=>{ const o=new T.Mesh(G.bola(.09,8),new T.MeshBasicMaterial({color:'#ff3b2a'})); o.position.set(-.25+i*.25,1.12,.22); quadro.add(o); return o; });
  refazGrade();
  return {raiz,longe,matChao,portao,quadro,luzes,halo,rach:rm,mh};
}
/* prédio que tapa a jogadora fica translúcido */
export function desvanece(px,pz,dt){
  for(const p of predios){ const dx=p.x-px,dz=p.z-pz; if(px<9e3){ p.g.visible=Math.abs(dx)+Math.abs(dz)<105; if(!p.g.visible) continue; } const ao=(dx+dz)*.7071, la=Math.abs(dx-dz)*.7071, tapa=ao>0&&ao<14&&la<3.8&&p.h>.6+(ao-3)*.92, alvo=tapa?.22:1;
    if(p.op===alvo) continue; p.op=Math.abs(p.op-alvo)<.03?alvo:p.op+(alvo-p.op)*prende(dt*9,0,1);
    if(!p.mats){ p.mats=p.partes.map(o=>o.material); p.trans=p.partes.map(o=>{ const m=o.material.clone(); m.transparent=true; return m; }); }
    p.partes.forEach((o,i)=>{ o.material=p.op===1?p.mats[i]:p.trans[i]; p.trans[i].opacity=p.op; }); }
}
