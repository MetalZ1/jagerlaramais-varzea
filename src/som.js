/* Nenhum arquivo de áudio: tudo é sintetizado na hora. */
let ac, saida, mudo=false, ruido, musica, passo=0, prox=0; export let tenso={v:0};
export function liga(){ if(ac){ ac.resume(); return; } try{ ac=new (window.AudioContext||window.webkitAudioContext)(); }catch{ return; }
  saida=ac.createGain(); saida.gain.value=.5; const c=ac.createDynamicsCompressor(); saida.connect(c); c.connect(ac.destination);
  ruido=ac.createBuffer(1,ac.sampleRate,ac.sampleRate); const d=ruido.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
export const alterna=()=>{ mudo=!mudo; if(saida) saida.gain.value=mudo?0:.5; return mudo; };
function nota(f,t,d,tipo='triangle',v=.2,f2){ const o=ac.createOscillator(),g=ac.createGain(); o.type=tipo; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+d); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.008); g.gain.exponentialRampToValueAtTime(.0008,t+d); o.connect(g); g.connect(saida); o.start(t); o.stop(t+d+.02); }
function chiado(t,d,f,v=.2,tipo='bandpass'){ const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain(); s.buffer=ruido; q.type=tipo; q.frequency.value=f; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0008,t+d); s.connect(q); q.connect(g); g.connect(saida); s.start(t,Math.random()*.5,d+.05); }
const EF={
  gira:t=>chiado(t,.14,900,.16), bate:t=>{ chiado(t,.09,2200,.35); nota(170,t,.11,'square',.16,70); }, crit:t=>{ chiado(t,.14,2600,.5); nota(240,t,.2,'square',.22,60); },
  tiro:t=>{ nota(140,t,.25,'sawtooth',.25,45); chiado(t,.2,500,.4,'lowpass'); }, boom:t=>{ nota(90,t,.45,'sine',.6,30); chiado(t,.4,380,.6,'lowpass'); },
  tecla:t=>{ for(let i=0;i<14;i++) chiado(t+i*.11+Math.random()*.05,.03,2600+Math.random()*1800,.3); chiado(t+1.75,.08,900,.5); }, pru:t=>{ nota(300,t,.18,'sine',.2,380); nota(360,t+.16,.3,'sine',.2,260); }, cospe:t=>{ nota(420,t,.1,'sine',.18,150); chiado(t,.08,1200,.18); }, espirro:t=>{ chiado(t,.12,3000,.2); chiado(t+.14,.35,1400,.7); nota(500,t+.14,.25,'sawtooth',.15,120); }, troca:t=>{ nota(500,t,.08,'triangle',.2,900); chiado(t,.12,1800,.2); }, clique:t=>{ chiado(t,.03,3500,.5); nota(1100,t,.03,'square',.1); }, pluga:t=>{ nota(80,t,.5,'sawtooth',.2,40); chiado(t,.1,2000,.3); },
  buzina:t=>[0,.22].forEach(a=>{ nota(392,t+a,.2,'square',.12); nota(494,t+a,.2,'square',.1); }), choque:t=>{ chiado(t,.22,3400,.3); nota(1200,t,.2,'sawtooth',.08,200); }, apito:t=>nota(1800,t,.5,'sine',.07,2600),
  falei:t=>{ [0,.13].forEach((a,i)=>{ nota(520-i*90,t+a,.28,'sawtooth',.18,300); nota(780-i*120,t+a,.25,'square',.08,460); }); }, dano:t=>nota(210,t,.18,'sawtooth',.2,90),
  item:t=>{ nota(660,t,.12,'triangle',.2); nota(990,t+.07,.2,'triangle',.2); }, lenda:t=>[523,659,784,1046,1318].forEach((f,i)=>nota(f,t+i*.08,.6,'triangle',.22)), moeda:t=>{ nota(1400,t,.06,'square',.05); nota(1900,t+.05,.1,'square',.05); },
  nivel:t=>[392,523,659,784].forEach((f,i)=>nota(f,t+i*.1,.45,'triangle',.25)), cafe:t=>[0,.1,.2].forEach((a,i)=>nota(300+i*80,t+a,.12,'sine',.25,420+i*60)), morre:t=>nota(300,t,.22,'square',.09,60),
  galo:t=>[[440,.16],[620,.16],[560,.13],[760,.75]].reduce((a,[f,d])=>{ nota(f,a,d+.05,'sawtooth',.26,f*(d>.5?.55:1.08)); return a+d; },t), cometa:t=>{ nota(1500,t,1.1,'sine',.12,160); chiado(t+1,.7,220,.8,'lowpass'); }, fala:t=>nota(420+Math.random()*90,t,.04,'triangle',.06), porta:t=>{ chiado(t,1.2,300,.4); nota(70,t,1.2,'sawtooth',.15,110); }, nao:t=>nota(150,t,.12,'square',.08)
};
export const toca=k=>{ if(ac&&!mudo) EF[k]?.(ac.currentTime); };
/* Baião de garagem: zabumba, triângulo, baixo e uma melodia em mixolídio. */
const MEL=[0,4,7,9,10,9,7,4, 5,9,12,9,7,5,4,2, 0,4,7,10,12,10,9,7, 5,4,2,4,0,-1,-1,-1], BX=[0,0,5,5,0,0,-2,0];
export function banda(){ if(!ac||mudo||ac.state!=='running') return; const bpm=tenso.v?132:104, p=60/bpm/4; if(prox<ac.currentTime-.5) prox=ac.currentTime+.05;
  while(prox<ac.currentTime+.25){ const i=passo%16, comp=(passo/16|0), t=prox, raiz=tenso.v?41:45, hz=n=>440*2**((n-69)/12);
    if(i===0||i===6||i===8&&tenso.v) nota(95,t,.2,'sine',.32,48); if(i===3||i===11||i===14) chiado(t,.05,1500,.07);
    chiado(t,i%4===2?.1:.03,7800,i%4===2?.045:.018,'highpass');
    if(i%8===0||i%8===6) nota(hz(raiz+BX[comp%8]),t,.22,'triangle',.2);
    if(i%2===0&&comp%4!==3||tenso.v&&i%2===0){ const n=MEL[(passo/2|0)%32]; if(n>=0) nota(hz(raiz+24+n+(tenso.v&&n===4?-1:0)),t,.2,'square',.026); }
    passo++; prox+=p; } }
