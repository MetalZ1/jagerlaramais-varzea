/* Em que run a pessoa está e o que passa de uma para a outra. Trocar de run recarrega a página: o mundo reinicia de verdade. */
const K='varzea-campanha';
const le=()=>{ try{ const s=localStorage.getItem(K); if(s) return JSON.parse(s); }catch{} try{ if(window.name.startsWith(K)) return JSON.parse(window.name.slice(K.length)); }catch{} return null; };
/* run: 1 Dona Chinela, 2 Catarino, 3 P.O.M.B.O. · fora: deuses que já voltaram para casa, em ordem · vo/cat: nível e equipamento com que cada um terminou */
export const camp=Object.assign({run:1,fora:[],vo:null,cat:null},le());
export const run=camp.run;
export const DEUSES=['matheus','vilker','vinicius'];
export const resta=()=>DEUSES.filter(d=>!camp.fora.includes(d));
export function grava(c){ Object.assign(camp,c); const s=JSON.stringify(camp); try{ localStorage.setItem(K,s); }catch{} try{ window.name=K+s; }catch{} }
export function zera(){ try{ localStorage.removeItem(K); }catch{} try{ if(window.name.startsWith(K)) window.name=''; }catch{} }
