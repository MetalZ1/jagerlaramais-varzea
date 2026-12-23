import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {T};
/* Semente fixa: o bairro é igual para todo mundo que abre o arquivo. */
let s = 77123;
export const rnd = (a=1,b)=>{ s^=s<<13; s^=s>>>17; s^=s<<5; const r=(s>>>0)/4294967296; return b===undefined? r*a : a+r*(b-a); };
export const escolhe = l => l[Math.floor(rnd()*l.length)];
export const MAT = new T.MeshStandardMaterial({vertexColors:true, roughness:.88, metalness:.02});
const caixas = {};
export const G = {
  caixa:(x,y,z)=>new T.BoxGeometry(x,y,z),
  macia:(x,y,z,r=.08)=>caixas[[x,y,z,r]] ||= new RoundedBoxGeometry(x,y,z,2,r),
  cil:(a,b,h,n=14)=>new T.CylinderGeometry(a,b,h,n),
  bola:(r,n=14)=>new T.SphereGeometry(r,n,Math.max(6,n*.7|0)),
  cone:(r,h,n=12)=>new T.ConeGeometry(r,h,n),
  aro:(r,t,n=18,arc=Math.PI*2)=>new T.TorusGeometry(r,t,6,n,arc),
  tubo:(pts,r=.04,n=10)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n,r,5)
};
const cor = new T.Color(), m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler();
/* Junta várias formas coloridas numa malha só: um desenho por objeto em vez de vinte. */
export class Peca {
  geos=[];
  add(geo, c, p=[0,0,0], r=[0,0,0], sc=[1,1,1]){
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    if(typeof sc==='number') sc=[sc,sc,sc];
    m.compose(new T.Vector3(...p), q.setFromEuler(e.set(...r)), new T.Vector3(...sc));
    g.applyMatrix4(m); cor.set(c);
    const n=g.attributes.position.count, a=new Float32Array(n*3);
    for(let i=0;i<n;i++){ a[i*3]=cor.r; a[i*3+1]=cor.g; a[i*3+2]=cor.b; }
    g.setAttribute('color', new T.BufferAttribute(a,3));
    for(const k of Object.keys(g.attributes)) if(!['position','normal','uv','color'].includes(k)) g.deleteAttribute(k);
    this.geos.push(g); return this;
  }
  malha(mat=MAT, sombra=true){
    const o=new T.Mesh(mergeGeometries(this.geos), mat);
    o.castShadow=sombra; o.receiveShadow=true; return o;
  }
}
export const grupo = (pai,x=0,y=0,z=0)=>{ const g=new T.Group(); g.position.set(x,y,z); pai?.add(g); return g; };
export function tela(w,h,f){ const c=document.createElement('canvas'); c.width=w;c.height=h; f(c.getContext('2d'),w,h);
  const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; t.anisotropy=8; return t; }
export const lerp=(a,b,t)=>a+(b-a)*t, prende=(v,a,b)=>Math.max(a,Math.min(b,v));
export const angDif=(a,b)=>{ let d=(b-a)%(Math.PI*2); if(d>Math.PI)d-=Math.PI*2; if(d<-Math.PI)d+=Math.PI*2; return d; };
