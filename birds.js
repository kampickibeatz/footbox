// Orły nad areną, kurczak wyrzucany przez kibica i pióra.
import * as T from 'three';
import * as S from './sim.js';
import {part} from './beasts.js';
const V=T.Vector3,{clamp}=S,rnd=(a,b)=>a+Math.random()*(b-a),sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const HOLD=1.3,GR=18,SC=1.4,LIVE=45,GAP=60; // rzut po HOLD sekundach, ciążenie kury, skala, czas na arenie, minimalny odstęp między kurczakami
const t0=new V(),t1=new V(),q0=new T.Quaternion(),m0=new T.Matrix4(),e0=new T.Euler(),c0=new T.Color(),WH=new T.Color('#fff7e6'),SAND=new T.Color('#c49a66');

// ---- orły: kilka krąży tak, żeby ich cień szedł po piasku, reszta daleko nad miastem
export class Birds{
 constructor(W){const g=part('orzel',0),far=part('orzel',1);this.b=[];if(!g)return;const sd=W.sunDir,mk=(geo,L,sh)=>{geo.translate(0,-1,0);const F=new T.InstancedBufferAttribute(new Float32Array(L.length*2),2);F.setUsage(T.DynamicDrawUsage);geo.setAttribute('aF',F);
   const bend=s=>{s.vertexShader='attribute vec2 aF;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{float ax=abs(position.x),sx=sign(position.x),w=max(0.,ax-.08),v=max(0.,ax-.7);float a=aF.x*smoothstep(0.,.25,w);transformed.y+=sin(a)*w+sin(aF.y)*v;transformed.x-=sx*((1.-cos(a))*w+(1.-cos(aF.y))*v);}')};
   const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});m.onBeforeCompile=bend;const o=new T.InstancedMesh(geo,m,L.length);const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.onBeforeCompile=bend;o.customDepthMaterial=d;o.castShadow=sh;o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);W.scene.add(o);this.b.push({o,L,F})};
  const near=[[-8,-52,30,58,1],[14,30,38,72,-1],[-20,64,26,50,1],[6,-6,50,88,-1]].map(([x,z,r,h,d])=>({x:x+sd.x*h/sd.y,z:z+sd.z*h/sd.y,r,h,sp:d*(8.5+Math.random()*2)/r,a:rnd(0,6.3),s:rnd(3.7,4.4),p:rnd(0,20)}));
  const L=[];for(const[x,z,h]of[[330,-60,120],[-120,380,150]])for(let i=0;i<3;i++)L.push({x:x+i*16,z:z+i*11,r:70+i*9,h:h+i*7,sp:.12,a:i*.5+x,s:rnd(3.4,4),p:rnd(0,20)});
  mk(g,near,false);mk(far,L,false)}
 show(v){this.on=v;for(const{o}of this.b)o.visible=v}
 step(dt,t){if(this.on===false)return;for(const{o,L,F}of this.b){L.forEach((b,i)=>{b.a+=b.sp*dt;const cy=(t*.09+b.p*.37)%1,fl=sm(0,.05,cy)*sm(.3,.22,cy);b.ph=(b.ph||b.p)+dt*(3+fl*3.4);const r=b.r*(1+.16*Math.sin(b.a*2.3+b.p)),x=b.x+Math.cos(b.a)*r,z=b.z+Math.sin(b.a)*r*1.15,y=b.h+Math.sin(t*.23+b.p)*3.5+fl*1.2;
   if(b.lx===undefined){b.lx=x-Math.sin(b.a)*Math.sign(b.sp)*-.1;b.lz=z-Math.cos(b.a)*Math.sign(b.sp)*.1;b.yaw=0}const dx=x-b.lx,dz=z-b.lz;if(dx*dx+dz*dz>1e-7)b.yaw=Math.atan2(dx,dz);b.lx=x;b.lz=z;
   e0.set(-.04-fl*.1+Math.sin(t*.7+b.p)*.03,b.yaw,Math.sign(b.sp)*(.3+.1*Math.sin(t*.5+b.p)),'YXZ');m0.compose(t0.set(x,y,z),q0.setFromEuler(e0),t1.setScalar(b.s));o.setMatrixAt(i,m0);
   F.setXY(i,.13+fl*(Math.sin(b.ph)*.62+.05)+Math.sin(t*1.3+b.p)*.02,.12+fl*Math.sin(b.ph-1.15)*.62)});o.instanceMatrix.needsUpdate=true;F.needsUpdate=true}}}

