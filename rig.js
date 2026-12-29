// Ruch: nagrania z żywych ludzi (CMU mocap) mieszane warstwami, IK rąk, sprężyny na ciosy i ragdoll.
import * as T from 'three';
import {EMO} from './emotes.js';
const V=T.Vector3,Q=T.Quaternion,PI=Math.PI;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const eu=new T.Euler();let C=null,UB=null,NU=0,IU={};
export async function loadAnims(){const b=(j=>{const s=atob(j.b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer})(await(await fetch(new URL('./data/anims.json',import.meta.url))).json()),l=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,l))),o=4+l;UB=h.b;NU=UB.length;UB.forEach((n,i)=>IU[n]=i);C={};
 for(const c of h.c){const q=new Int16Array(b.slice(o+c.q,o+c.q+c.f*NU*8)),p=new Float32Array(b.slice(o+c.p,o+c.p+c.f*12)),Qf=Float32Array.from(q,v=>v/32767);C[c.n]={...c,q:Qf,p,d:(c.f-1)/30};if(c.loop){let m=-9,k=0;const a=IU.thighL,e=IU.thighR;for(let f=0;f<c.f-1;f++){const v=Qf[(f*NU+e)*4]-Qf[(f*NU+a)*4];if(v>m){m=v;k=f}}C[c.n].o=k/(c.f-1)}}return C}
export const clip=n=>C[n];
const UP=new V(0,1,0),X=new V(1,0,0),Z=new V(0,0,1),v0=new V(),v1=new V(),v2=new V(),v3=new V(),v4=new V(),q0=new Q(),q1=new Q(),q2=new Q(),q3=new Q(),m4=new T.Matrix4();
const qg=(a,i,o)=>o.set(a[i*4],a[i*4+1],a[i*4+2],a[i*4+3]),qs=(a,i,q)=>{a[i*4]=q.x;a[i*4+1]=q.y;a[i*4+2]=q.z;a[i*4+3]=q.w};
class Pose{constructor(){this.q=new Float32Array(NU*4);for(let i=0;i<NU;i++)this.q[i*4+3]=1;this.p=new V(0,.95,0)}
 copy(o){this.q.set(o.q);this.p.copy(o.p);return this}
 sample(c,t){let f=c.loop?((t%1+1)%1)*(c.f-1):clamp(t/c.d,0,1)*(c.f-1),a=Math.min(c.f-2,Math.floor(f)),k=f-a,A=a*NU*4,B=(a+1)*NU*4,q=this.q,s=c.q;for(let i=0;i<NU*4;i+=4){let d=s[A+i]*s[B+i]+s[A+i+1]*s[B+i+1]+s[A+i+2]*s[B+i+2]+s[A+i+3]*s[B+i+3],g=d<0?-k:k,x=s[A+i]*(1-k)+s[B+i]*g,y=s[A+i+1]*(1-k)+s[B+i+1]*g,z=s[A+i+2]*(1-k)+s[B+i+2]*g,w=s[A+i+3]*(1-k)+s[B+i+3]*g,l=1/Math.sqrt(x*x+y*y+z*z+w*w);q[i]=x*l;q[i+1]=y*l;q[i+2]=z*l;q[i+3]=w*l}
  const p=c.p,a3=a*3;this.p.set(lerp(p[a3],p[a3+3],k),lerp(p[a3+1],p[a3+4],k),lerp(p[a3+2],p[a3+5],k));return this}
 mix(o,k,mask){if(k<=0)return this;const a=this.q,b=o.q;for(let j=0;j<NU;j++){const m=mask?k*mask[j]:k;if(m<=0)continue;const i=j*4,d=a[i]*b[i]+a[i+1]*b[i+1]+a[i+2]*b[i+2]+a[i+3]*b[i+3],g=d<0?-m:m;let x=a[i]*(1-m)+b[i]*g,y=a[i+1]*(1-m)+b[i+1]*g,z=a[i+2]*(1-m)+b[i+2]*g,w=a[i+3]*(1-m)+b[i+3]*g,l=1/Math.sqrt(x*x+y*y+z*z+w*w);a[i]=x*l;a[i+1]=y*l;a[i+2]=z*l;a[i+3]=w*l}if(!mask)this.p.lerp(o.p,k);return this}}
let MU=null;const upper=()=>MU||(MU=Float32Array.from(UB,n=>/^(spine|chest|clav|arm|fore|hand)/.test(n)?1:n==='neck'||n==='head'?.6:0));

export class Rig{
 constructor(H){this.H=H;this.B=UB.map(n=>H.b[n]);this.pose=new Pose;this.a=new Pose;this.b=new Pose;this.from=new Pose;this.ft=0;this.fd=0;this.ph=Math.random();this.act=null;this.up=null;this.hy=0;this.spd=0;this.back=0;this.it=Math.random()*9;this.k=H.j[0][1]/H.A.h.j[0][1];
  this.fight=0;this.guard=0;this.sp={x:0,z:0,vx:0,vz:0,y:0,vy:0};this.hd={x:0,y:0,z:0,vx:0,vy:0,vz:0};this.lean={x:0,z:0};this.look=new V;this.lookW=0;this.crouch=0;this.arm={L:{w:0,t:new V},R:{w:0,t:new V}};this.rag=null;this.foot=0;
  const j=n=>new V(...H.j[H.names.indexOf(n)]);this.r={};for(const s of'LR'){const a=j('arm'+s),e=j('fore'+s),h=j('hand'+s),t=j('f31'+s);this.r[s]={u:e.clone().sub(a),f:h.clone().sub(e),lu:e.distanceTo(a),lf:h.distanceTo(e),lh:t.distanceTo(h)+.02}}
  this.lg={};for(const s of'LR'){const a=j('thigh'+s),e=j('shin'+s),h=j('foot'+s);this.lg[s]={u:e.clone().sub(a),f:h.clone().sub(e),o:a.clone().sub(j('hips')),a:h.y}}this.hy0=j('hips').y;this.emo=null}
 emote(id,loop){if(!EMO[id])return 0;this.emo={id,t:0,w:0,loop,turn:0};return EMO[id].d}
 fade(d=.15){this.from.copy(this.pose);this.ft=0;this.fd=d}
 play(n,o={}){const c=C[n];this.fade(o.fade??.12);this.act={c,t:o.t0||0,r:o.rate||1,end:o.end??c.d,cb:o.cb,ct:o.contact,out:o.out??.18,hold:o.hold,h:o.heading||0};return this.act}
 playUp(n,o={}){const c=C[n];this.up={c,t:0,r:o.rate||1,in:o.in??.05,out:o.out??.16,side:o.side||n.slice(-1),aim:o.aim||null,done:false,w:0,ext:0};return this.up}
 // s: prędkość lokalna (fwd,right), flagi
 update(dt,s){const P=this.pose;this.it+=dt;
  if(this.rag){this.fromRag();return}
  const sp=Math.hypot(s.f,s.r);this.spd+=(sp-this.spd)*(1-Math.exp(-14*dt));const v=this.spd;
  this.fight+=((s.fight?1:0)-this.fight)*(1-Math.exp(-7*dt));this.guard+=((s.guard?1:0)-this.guard)*(1-Math.exp(-16*dt));this.crouch+=((s.crouch||0)-this.crouch)*(1-Math.exp(-12*dt));
  // kierunek: do przodu, tyłem albo z biodrami skręconymi w bok
  let th=sp>.3?Math.atan2(s.r,s.f):0;const bk=Math.abs(th)>(this.bw?1.75:2.05)&&sp>.3;if(sp>.3)this.bw=bk;let hy=sp>.3?(this.bw?wrap(th-PI):th):0;hy=clamp(hy,-1.25,1.25);this.hy+=wrap(hy-this.hy)*(1-Math.exp(-9*dt));
  const wk=C.walk,jg=C.jog,rn=C.run,kk=this.k;const kw=smooth(v/1.1),kj=smooth((v-1.5)/1.6),kr=smooth((v-3.6)/2.2);
  const stride=lerp(lerp(wk.v*wk.d,jg.v*jg.d,kj),rn.v*rn.d*1.22,kr)*kk;const ph0=this.ph;this.ph+=(this.bw?-1:1)*v/Math.max(.6,stride)*dt;this.foot=Math.floor(this.ph*2)!==Math.floor(ph0*2)&&v>.8?1:0;
  const st=C.stance,id=C.idle;P.sample(id,this.it*.16);if(this.fight>.01)P.mix(this.a.sample(st,this.it/st.d*.8),this.fight);
  if(kw>.01){const a=this.a.sample(wk,this.ph+wk.o);if(kj>0)a.mix(this.b.sample(jg,this.ph+jg.o),kj);if(kr>0){this.b.sample(rn,this.ph+rn.o);if(kr>.2)for(const n of['thighL','thighR']){const i=IU[n]*4,q=this.b.q;q[i]*=1+.16*kr;const l=Math.hypot(q[i],q[i+1],q[i+2],q[i+3]);q[i]/=l;q[i+1]/=l;q[i+2]/=l;q[i+3]/=l}a.mix(this.b,kr)}
   // w walce i przy małej prędkości ręce zostają w gardzie
   const g=this.fight*(1-kr*.75);if(g>.02)a.mix(this.b.sample(st,this.it/st.d*.8),g*.85,upper());P.mix(a,kw)}
  P.p.multiplyScalar(kk);
  // przechylenie przy zmianach prędkości
  this.lean.x+=((s.ax||0)-this.lean.x)*(1-Math.exp(-6*dt));this.lean.z+=((s.az||0)-this.lean.z)*(1-Math.exp(-6*dt));
  if(this.act){const a=this.act;a.t+=dt*a.r;this.a.sample(a.c,a.t);this.a.p.multiplyScalar(kk);P.copy(this.a);if(a.cb&&a.ct!==undefined&&a.t>=a.ct){const f=a.cb;a.cb=null;f()}if(a.t>=a.end&&!a.hold){this.act=null;this.fade(a.out)}}
  // górna warstwa: ciosy
  let uw=0;if(this.up){const u=this.up;u.t+=dt*u.r;const c=u.c;uw=smooth(u.t/u.in)*smooth((c.d-u.t)/u.out);u.w=uw;if(u.t>=c.d){this.up=null}else{const a=this.a.sample(c,u.t);qg(a.q,0,q0);qg(a.q,IU.spine,q1);q0.multiply(q1);qg(P.q,0,q2);q2.invert().multiply(q0);qs(a.q,IU.spine,q2);P.mix(a,uw,upper());
    // biodra idą za ciosem, gdy zawodnik stoi
    const hw=uw*(1-smooth(v/2.5))*.55;if(hw>.01){qg(a.q,0,q0);v0.set(0,0,1).applyQuaternion(q0);q1.setFromAxisAngle(UP,Math.atan2(v0.x,v0.z)*hw);qg(P.q,0,q2);q3.copy(q1).multiply(q2);qs(P.q,0,q3);for(const n of['spine']){qg(P.q,IU[n],q2);q3.copy(qg(a.q,0,q0)).identity()}}}}
  if(this.fd>0){this.ft+=dt;const k=smooth(this.ft/this.fd);if(k>=1)this.fd=0;else{this.b.copy(this.from).mix(P,k);P.copy(this.b)}}
  this.write(dt,s,v)}
 write(dt,s,v){const P=this.pose,B=this.B,full=this.act?.c&&!this.up;for(let i=0;i<NU;i++)qg(P.q,i,B[i].quaternion);B[0].position.copy(P.p);
  // sprężyny reakcji
  const S=this.sp,D=this.hd;const n=Math.max(1,Math.ceil(dt/.009)),h=dt/n;for(let i=0;i<n;i++){S.vx+=(-170*S.x-15*S.vx)*h;S.x+=S.vx*h;S.vz+=(-170*S.z-15*S.vz)*h;S.z+=S.vz*h;S.vy+=(-150*S.y-14*S.vy)*h;S.y+=S.vy*h;D.vx+=(-240*D.x-15*D.vx)*h;D.x+=D.vx*h;D.vy+=(-240*D.y-15*D.vy)*h;D.y+=D.vy*h;D.vz+=(-240*D.z-15*D.vz)*h;D.z+=D.vz*h}
  const b=this.H.b,pre=(o,ax,a)=>{q0.setFromAxisAngle(ax,a);o.quaternion.premultiply(q0)};
  if(!full){const hy=this.hy*smooth(v/1.2);if(Math.abs(hy)>.01){pre(b.hips,UP,hy);pre(b.spine,UP,-hy*.55);pre(b.chest,UP,-hy*.42)}
   pre(b.hips,Z,-this.lean.x*.5);pre(b.hips,X,this.lean.z*.5)}
  if(this.crouch*(1-(s.crawl||0))>.01){const c=this.crouch*(1-(s.crawl||0));b.hips.position.y-=.22*c;for(const e of'LR'){b['thigh'+e].quaternion.premultiply(q0.setFromAxisAngle(X,-.62*c));b['shin'+e].quaternion.multiply(q0.setFromAxisAngle(X,1.18*c));b['foot'+e].quaternion.premultiply(q0.setFromAxisAngle(X,-.56*c))}pre(b.spine,X,.32*c)}
  if(s.slide>.01&&!(s.crawl>.3)){const w=s.slide,tq=(o,x,z=0)=>o.quaternion.slerp(q0.setFromEuler(eu.set(x,0,z)),w);b.hips.position.y=lerp(b.hips.position.y,.27*this.k,w);tq(b.hips,-.98);tq(b.spine,.34);tq(b.chest,.30);tq(b.neck,.2);tq(b.thighR,-.42);tq(b.shinR,.12);tq(b.footR,.25);tq(b.thighL,-.95);tq(b.shinL,1.75);tq(b.footL,-.1)}
  if(s.crawl>.01){const w=s.crawl,ri=s.rise||0,tq=(o,x,z=0)=>o.quaternion.slerp(q0.setFromEuler(eu.set(x,0,z)),w);b.hips.position.y=lerp(b.hips.position.y,.17*this.k,w);b.hips.position.x*=1-w;b.hips.position.z*=1-w;tq(b.clavL,0);tq(b.clavR,0);tq(b.hips,1.42-.5*ri-(s.slope||0));tq(b.spine,-.22-.3*ri);tq(b.chest,-.34-.22*ri);tq(b.neck,-.42+.3*ri);tq(b.thighL,.08+.5*ri,.10);tq(b.thighR,.08+.5*ri,-.10);tq(b.shinL,0);tq(b.shinR,0)}
  if(s.hop){const g=s.hop.h,m=s.hop.m,o=m==='L'?'R':'L',d=1-g,tq=(q,x,z=0,w=.9)=>q.quaternion.slerp(q0.setFromEuler(eu.set(x,0,z)),w);b.hips.position.y=(b.hips.position.y*.985)+(.17*g-.07*d)*this.k;tq(b['thigh'+o],-.42*d-.05,o==='L'?-.07:.07);tq(b['shin'+o],.80*d+.06);tq(b['foot'+o],-.36*d+.45*g);tq(b['thigh'+m],-.55+.25*g);pre(b.spine,X,.14+.10*d)}
  if(s.dive){const w=smooth(s.dive.w),d=s.dive.d;b.hips.quaternion.slerp(q0.setFromEuler(eu.set(.05,0,-d*1.38)),w);b.hips.position.y=lerp(b.hips.position.y,b.hips.position.y*.62+s.dive.y,w)}
  const cz=1-.88*(s.crawl||0);
  // radość po golu
  if(this.emo){const e=this.emo,E=EMO[e.id];e.t+=dt;if(e.loop&&e.t>E.d)e.t-=E.d;const w=e.w=smooth(e.t/(E.free&&e.id!=='salto'?.05:.24))*(e.loop?1:smooth((E.d-e.t)/.28));if(e.t>=E.d&&!e.loop)this.emo=null;else{const o=E.f(e.t),k=this.k,sl=(q,x,y,z)=>q.quaternion.slerp(q0.setFromEuler(eu.set(x,y,z,'XYZ')),w);e.slide=o.slide||o.go||0;
   const h=o.hip||[0,0,0];const qh=new Q().setFromEuler(eu.set(h[0],0,h[2],'XYZ'));const qy=new Q().setFromAxisAngle(UP,o.turn||0);if(!o.run||o.hip)b.hips.quaternion.slerp(q0.copy(qy).multiply(qh),w);const s_=o.sp||[0,0,0],hd=o.hd||[0,0,0];sl(b.spine,s_[0]*.6,s_[1]*.6,s_[2]*.6);sl(b.chest,s_[0]*.4,s_[1]*.4,s_[2]*.4);sl(b.neck,hd[0]*.4,hd[1]*.4,hd[2]);sl(b.head,hd[0]*.6,hd[1]*.6,0);
   const lim=(U,Lw,rs,d,sg)=>{const r=v0.copy(rs.u).normalize(),q=new Q().setFromUnitVectors(r,v1.set(d[0]*sg,d[1],d[2]).normalize());const l=v2.set(d[3]*sg,d[4],d[5]).normalize().applyQuaternion(q2.copy(q).invert()),qf=new Q().setFromUnitVectors(v3.copy(rs.f).normalize(),l);U.quaternion.slerp(q,w);Lw.quaternion.slerp(qf,w);return[q,qf]};
   if(o.L)for(const e_ of'LR'){const sg=e_==='L'?1:-1;b['clav'+e_].quaternion.slerp(q0.identity(),w);lim(b['arm'+e_],b['fore'+e_],this.r[e_],e_==='R'&&o.R||o.L,sg);b['hand'+e_].quaternion.slerp(q0.identity(),w)}
   if(!o.run){let mn=9;for(const e_ of'LR'){const sg=e_==='L'?1:-1,g=this.lg[e_],d=e_==='R'?(o.lR||o.lL):o.lL,[q,qf]=lim(b['thigh'+e_],b['shin'+e_],g,d||[.10,-1,.05,.02,-1,-.05],sg),t=q.clone().multiply(qf);const v=g.o.clone().add(g.u.clone().applyQuaternion(q)).add(g.f.clone().applyQuaternion(t)).applyQuaternion(qh);mn=Math.min(mn,v.y);const ft=b['foot'+e_];if(E.free)ft.quaternion.slerp(q0.setFromEuler(eu.set(.5,0,0)),w);else ft.quaternion.slerp(q0.copy(qh).multiply(t).invert(),w)}
    const y=o.h!==undefined?o.h*this.hy0/.947:-mn+this.lg.L.a+(o.y||0);b.hips.position.y=lerp(b.hips.position.y,y,w)}else if(o.y)b.hips.position.y+=o.y*w}}
  pre(b.spine,X,cz*S.x*.5);pre(b.spine,Z,cz*S.z*.5);pre(b.spine,UP,cz*S.y*.5);pre(b.chest,X,cz*S.x*.6);pre(b.chest,Z,cz*S.z*.6);pre(b.chest,UP,cz*S.y*.6);if(s.pitch){pre(b.spine,X,-s.pitch*.25);pre(b.chest,X,-s.pitch*.2)}
  pre(b.head,X,D.x);pre(b.head,UP,D.y);pre(b.head,Z,D.z);pre(b.neck,X,D.x*.5);pre(b.neck,Z,D.z*.5);
  this.H.root.updateMatrixWorld(true);
  // wzrok na cel
  if(s.look&&!full){const hd=b.head;hd.getWorldPosition(v0);v1.copy(s.look).sub(v0);this.H.root.getWorldQuaternion(q0);b.chest.getWorldQuaternion(q1);v1.applyQuaternion(q2.copy(q1).invert());const y=clamp(Math.atan2(v1.x,v1.z),-1.15,1.15),p=clamp(-Math.atan2(v1.y,Math.hypot(v1.x,v1.z)),-.5,.6);this.ly=lerp(this.ly||0,y,1-Math.exp(-10*dt));this.lp=lerp(this.lp||0,p,1-Math.exp(-10*dt));q2.setFromEuler(eu.set(this.lp*.4,this.ly*.4,0));b.neck.quaternion.slerp(q2,.8);q2.setFromEuler(eu.set(this.lp*.6,this.ly*.6,0));b.head.quaternion.slerp(q2,.8);pre(b.head,X,D.x);pre(b.head,UP,D.y);pre(b.head,Z,D.z);b.neck.updateMatrixWorld(true)}
  // garda: dłonie przy twarzy
  if(this.guard>.02&&!this.up&&!(s.crawl>.3)){for(const e of'LR'){const x=e==='L'?1:-1;b.head.getWorldPosition(v0);v1.set(x*.10,-.035,.20).multiplyScalar(this.scl()).applyQuaternion(this.H.root.getWorldQuaternion(q0));this.ik(e,v0.add(v1),this.guard,v2.set(x*.35,-1,.1).applyQuaternion(q0),-x*.2)}}
  for(const e of'LR'){const a=this.arm[e];if(a.w>.01)this.ik(e,a.t,a.w,a.pole,a.roll)}
  if(this.up&&this.up.aim){const u=this.up,c=u.c.c,w=smooth((u.t-c+.11)/.09)*smooth((c+.13-u.t)/.10);if(w>.02){const e=u.side;this.H.b['hand'+e].getWorldPosition(v0);v1.copy(u.aim).sub(v0);this.ik(e,v1.multiplyScalar(w).add(v0),1,null,0,true)}}
  for(const e of'LR')b['hand'+e].quaternion.slerp(q3.identity(),.82);
  // skręt przedramienia rozłożony na dwie kości
  for(const e of'LR'){const t=b['twist'+e];q0.copy(b['hand'+e].quaternion);t.quaternion.set(0,0,0,1)}}
 stretch(e,k){const b=this.H.b,r=this.r[e];b['fore'+e].position.copy(r.u).multiplyScalar(k);b['hand'+e].position.copy(r.f).multiplyScalar(k);r.k=k}
 scl(){return this.H.root.getWorldScale(v4).x}
 // dwie kości: bark -> dłoń
 ik(e,tg,w,pole,roll=0,keep=false){const b=this.H.b,A=b['arm'+e],F=b['fore'+e],Hn=b['hand'+e],r=this.r[e],sc=this.scl();A.getWorldPosition(v2);const kk=r.k||1,LU=r.lu*kk,LF=r.lf*kk;const L=v3.copy(tg).sub(v2);let d=clamp(L.length()/sc,.12,(LU+LF)*.985);L.normalize();
  if(pole)v4.copy(pole);else{F.getWorldPosition(v4).sub(v2)}v4.addScaledVector(L,-v4.dot(L)).normalize();const ca=clamp((LU*LU+d*d-LF*LF)/(2*LU*d),-1,1),sa=Math.sqrt(1-ca*ca),el=new V().copy(L).multiplyScalar(ca*LU).addScaledVector(v4,sa*LU),ha=new V().copy(L).multiplyScalar(d).sub(el);
  A.parent.getWorldQuaternion(q0);q1.copy(q0).invert();const du=el.clone().normalize().applyQuaternion(q1),ru=v0.copy(r.u).normalize();q2.setFromUnitVectors(ru,du);
  // zachowaj skręt ramienia, dopasuj płaszczyznę łokcia
  const wa=q0.clone().multiply(q2);const df=ha.clone().normalize(),wi=wa.clone().invert(),lf=df.clone().applyQuaternion(wi),rf=v0.copy(r.f).normalize();const ax=v1.copy(r.u).normalize();const pa=rf.clone().addScaledVector(ax,-rf.dot(ax)),pb=lf.clone().addScaledVector(ax,-lf.dot(ax));if(pa.lengthSq()>1e-6&&pb.lengthSq()>1e-6){pa.normalize();pb.normalize();let an=Math.acos(clamp(pa.dot(pb),-1,1));if(pa.clone().cross(pb).dot(ax)<0)an=-an;q3.setFromAxisAngle(ax,an*.9);q2.multiply(q3)}
  A.quaternion.slerp(q2,w);A.updateMatrixWorld(true);A.getWorldQuaternion(q0);const l2=df.applyQuaternion(q0.invert());q2.setFromUnitVectors(rf.normalize(),l2);if(roll)q2.multiply(q3.setFromAxisAngle(rf,roll));F.quaternion.slerp(q2,w);if(!keep)Hn.quaternion.slerp(q3.identity(),w*.7);F.updateMatrixWorld(true)}
 hit(dx,dz,up,head,k){const f=dz,r=dx;if(head){this.hd.vx+=-f*9*k*(up?1.6:1);this.hd.vz+=-r*-7*k;this.hd.vy+=r*9*k;this.sp.vx+=-f*3.2*k;this.sp.vy+=r*3*k}else{this.sp.vx+=f*(-5)*k*-1;this.sp.vz+=r*-4*k*-1;this.hd.vx+=4*k}}

 /* ---- ragdoll ---- */
 startRag(vel,ground,o={}){this.emo=null;const b=this.H.b,g=n=>b[n].getWorldPosition(new V),K=this.scl();const nm=['hips','chest','head','armL','foreL','handL','armR','foreR','handR','thighL','shinL','footL','thighR','shinR','footR'],P=nm.map(n=>g(n));{const u=new V(0,.19,0).applyQuaternion(b.head.getWorldQuaternion(q0)).multiplyScalar(K);P[2].add(u)}P[1].copy(g('neck')).lerp(g('chest'),.25);
  const R=this.rag={p:P,o:P.map(p=>p.clone()),K,g:ground,pin:null,rad:[.13,.13,.115,.07,.055,.05,.07,.055,.05,.09,.065,.055,.09,.065,.055].map(v=>v*K),im:[1,1,1.3,1.4,2,2.4,1.4,2,2.4,1.1,1.6,2.2,1.1,1.6,2.2],c:[],t:0,still:0};
  const add=(a,e,k=1)=>R.c.push([a,e,P[a].distanceTo(P[e]),k]);for(const[a,e]of[[3,4],[4,5],[6,7],[7,8],[9,10],[10,11],[12,13],[13,14]])add(a,e);for(const[a,e]of[[0,1],[1,2],[1,3],[1,6],[3,6],[0,9],[0,12],[9,12],[3,9],[6,12],[3,12],[6,9],[2,3],[2,6],[0,3],[0,6],[1,9],[1,12]])add(a,e,.9);
  // długości z postaci spoczynkowej, nie z chwilowej pozy
  const H=this.H,J=n=>new V(...H.j[H.names.indexOf(n)]),rest=nm.map(J);rest[2].y+=.19*this.k;rest[1]=J('neck').lerp(J('chest'),.25);for(const c of R.c)c[2]=rest[c[0]].distanceTo(rest[c[1]])*K;R.rest=rest;
  const f=this.H.root.getWorldQuaternion(new Q);for(let i=0;i<P.length;i++){const w=o.at===undefined?1:(i===o.at?1.9:[0,1,2].includes(i)?1:.62);R.o[i].copy(P[i]).addScaledVector(vel,-w/120);if(o.spin){v0.copy(P[i]).sub(P[0]).cross(o.spin);R.o[i].addScaledVector(v0,1/120)}}this.act=null;this.up=null;return R}
 stepRag(h,wall){const R=this.rag,P=R.p,O=R.o,K=R.K,gr=-13.5*(R.gk||1)*K*h*h;R.t+=h;if(!R.q)R.q=P.map(p=>p.clone());else for(let i=0;i<P.length;i++)R.q[i].copy(P[i]);let mv=0;for(let i=0;i<P.length;i++){const p=P[i],o=O[i],a=.9965,x=p.x+(p.x-o.x)*a,y=p.y+(p.y-o.y)*a+gr,z=p.z+(p.z-o.z)*a;mv+=Math.abs(p.x-o.x)+Math.abs(p.z-o.z)+Math.abs(p.y-o.y);o.copy(p);p.set(x,y,z)}
  R.still=mv/P.length/h/K<.35?R.still+h:0;
  for(let it=0;it<7;it++){for(const[a,b,l,k]of R.c){const p=P[a],q=P[b],dx=q.x-p.x,dy=q.y-p.y,dz=q.z-p.z,d=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-4,w=R.im[a]+R.im[b],e=(d-l)/d*k,wa=e*R.im[a]/w,wb=e*R.im[b]/w;p.x+=dx*wa;p.y+=dy*wa;p.z+=dz*wa;q.x-=dx*wb;q.y-=dy*wb;q.z-=dz*wb}
   // stawy: łokcie i kolana nie składają się na płasko ani w złą stronę
   const mn=(a,b,l)=>{const p=P[a],q=P[b],d=p.distanceTo(q);if(d<l){v0.copy(q).sub(p).multiplyScalar((l-d)/(d||1)*.5);p.sub(v0);q.add(v0)}};mn(3,5,.26*K);mn(6,8,.26*K);mn(9,11,.36*K);mn(12,14,.36*K);mn(10,13,.15*K);mn(11,14,.16*K);mn(2,0,.60*K);mn(2,5,.2*K);mn(2,8,.2*K);mn(5,0,.18*K);mn(8,0,.18*K);mn(1,10,.42*K);mn(1,13,.42*K);
   v1.copy(P[9]).sub(P[12]);v2.copy(P[1]).sub(P[0]);v3.crossVectors(v1,v2).normalize(); // przód miednicy
   for(const[h_,k_,f_]of[[9,10,11],[12,13,14]]){v0.copy(P[h_]).add(P[f_]).multiplyScalar(.5);v4.copy(P[k_]).sub(v0);const d=v4.dot(v3);if(d<.02*K)P[k_].addScaledVector(v3,(.02*K-d)*.5)}
   for(let i=0;i<P.length;i++){const p=P[i],o=O[i];R.side?.(p,o);const g=R.g(p.x,p.z)+R.rad[i];if(p.y<g){const pen=g-p.y;p.y=g;const f=clamp(.12+pen*3,0,.5);p.x-=(p.x-o.x)*f;p.z-=(p.z-o.z)*f;if(o.y<p.y)o.y=lerp(o.y,p.y,.75)}wall?.(p,o,R.rad[i])}
   if(R.pin){for(const[i,t,k]of R.pin){P[i].lerp(t,k);O[i].lerp(P[i],k*.5)}}}}
 ragLerp(al){const R=this.rag;if(!R.q)return;R.s=R.s||R.p.map(p=>p.clone());for(let i=0;i<R.p.length;i++)R.s[i].lerpVectors(R.q[i],R.p[i],al)}
 fromRag(){const R=this.rag,P=R.s||R.p,b=this.H.b,root=this.H.root,rest=R.rest;root.updateMatrixWorld(true);const iq=root.getWorldQuaternion(new Q).invert(),L=i=>root.worldToLocal(v4.copy(P[i])).clone();const p=P.map((_,i)=>L(i));
  const frame=(x,y,o)=>{const Y=y.clone().normalize(),X_=x.clone().addScaledVector(Y,-x.dot(Y)).normalize(),Z_=new V().crossVectors(X_,Y);m4.makeBasis(X_,Y,Z_);return o.setFromRotationMatrix(m4)};
  const fr=(a,c,d,e)=>{const n=new Q,r=new Q;frame(p[a].clone().sub(p[c]),p[d].clone().sub(p[e]),n);frame(rest[a].clone().sub(rest[c]),rest[d].clone().sub(rest[e]),r);return n.multiply(r.invert())};
  const G={};G.hips=fr(9,12,1,0);G.chest=fr(3,6,1,0);const up=p[2].clone().sub(p[1]).normalize();G.head=G.chest.clone();{const ru=rest[2].clone().sub(rest[1]).normalize().applyQuaternion(G.chest);G.head.premultiply(new Q().setFromUnitVectors(ru,up))}G.spine=G.hips.clone().slerp(G.chest,.5);G.neck=G.chest.clone().slerp(G.head,.5);
  const limb=(n,a,c,par)=>{const r=rest[c].clone().sub(rest[a]).normalize().applyQuaternion(G[par]);G[n]=new Q().setFromUnitVectors(r,p[c].clone().sub(p[a]).normalize()).multiply(G[par])};
  for(const[s,o,g]of[['L',3,9],['R',6,12]]){G['clav'+s]=G.chest.clone();limb('arm'+s,o,o+1,'chest');limb('fore'+s,o+1,o+2,'arm'+s);G['hand'+s]=G['fore'+s].clone();limb('thigh'+s,g,g+1,'hips');limb('shin'+s,g+1,g+2,'thigh'+s);G['foot'+s]=G['shin'+s].clone();G['toe'+s]=G['shin'+s].clone()}
  const par={hips:null,spine:'hips',chest:'spine',neck:'chest',head:'neck'};for(const s of'LR')Object.assign(par,{['clav'+s]:'chest',['arm'+s]:'clav'+s,['fore'+s]:'arm'+s,['hand'+s]:'fore'+s,['thigh'+s]:'hips',['shin'+s]:'thigh'+s,['foot'+s]:'shin'+s,['toe'+s]:'foot'+s});
  for(let i=0;i<NU;i++){const n=UB[i],a=par[n],q=a?q0.copy(G[a]).invert().multiply(G[n]):q0.copy(G[n]);b[n].quaternion.copy(q);qs(this.pose.q,i,q)}
  // miednica: środek bioder
  v0.copy(rest[0]).sub(v1.copy(rest[9]).add(rest[12]).multiplyScalar(.5)).applyQuaternion(G.hips);b.hips.position.copy(p[9]).add(p[12]).multiplyScalar(.5).add(v0);this.pose.p.copy(b.hips.position)}
 ragUp(){const P=this.rag.p;v1.copy(P[3]).sub(P[6]);v2.copy(P[1]).sub(P[0]);return v3.crossVectors(v1,v2).normalize().y>0} // twarzą do góry?
}
