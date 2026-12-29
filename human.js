// Gladiator: ciało z morfami (MakeHuman, CC0), szkielet, strój liczony z powierzchni ciała, włosy, zarost, rany.
import {uT} from './gfx.js';
import * as T from 'three';
import {BY,randomCos} from './items.js';
import {hat as mkHat} from './hats.js';
const url=n=>new URL(n,import.meta.url).href;
const bin={},texs={};
export async function load(n){if(bin[n])return bin[n];return bin[n]=(async()=>{const b=(j=>{const s=atob(j.b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer})(await(await fetch(url('./data/'+n+'.json'))).json()),l=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,l))),o=4+l,q=1/h.q;
 const I=(C,a,n)=>new C(b.slice(o+a,o+a+n*C.BYTES_PER_ELEMENT)),A={n:h.n,r:h.r,h};
 A.p=Float32Array.from(I(Int16Array,h.p,h.n*3),v=>v*q);A.uv=Float32Array.from(I(Uint16Array,h.uv,h.r*2),v=>v/65535);A.vm=I(Uint16Array,h.vm,h.r);A.si=I(Uint8Array,h.si,h.n*4);A.sw=I(Uint8Array,h.sw,h.n*4);A.ix=h.ix.map(([a,n])=>I(Uint16Array,a,n));A.m={};
 for(const[k,t,a,n,c]of h.m)A.m[k]={d:I(Int16Array,a,n*3),i:t==='s'?I(Uint16Array,c,n):null};A.q=q;return A})()}
const TL=new T.TextureLoader();
export function tex(n,srgb=true){if(texs[n])return texs[n];const t=TL.load(url('./tex/'+n+'.webp'));if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return texs[n]=t}
export const texReady=n=>{const t=tex(n);return t.image?.complete?Promise.resolve():new Promise(r=>{const i=setInterval(()=>{if(t.image?.complete){clearInterval(i);r()}},30);setTimeout(()=>{clearInterval(i);r()},12000)})};

/* ---- opcje kreatora ---- */
export const SKINS=[
 {n:'Jasna',t:['ml','fl'],c:'#ffffff'},{n:'Opalona',t:['ml','fl'],c:'#e3b48e'},{n:'Zahartowana',t:['ml2','fl'],c:'#e9c3a4'},{n:'Oliwkowa',t:['ma','fa'],c:'#d2a878',r:'asian',k:.35},
 {n:'Azjatycka',t:['ma','fa'],c:'#f6dcc0',r:'asian',k:1},{n:'Śniada',t:['ma','fa'],c:'#a8744c',r:'african',k:.35},{n:'Brązowa',t:['md','fd'],c:'#ffcfa6',r:'african',k:.7},{n:'Ciemna',t:['md','fd'],c:'#d6b8a4',r:'african',k:1}];
export const HAIRS=[['none','Łysina'],['buzz','Na jeża'],['mohawk','Irokez'],['short04','Zaczesane'],['short02','Krótkie'],['short01','Gęste'],['short03','Z przedziałkiem'],['afro01','Afro'],['ponytail01','Kucyk'],['braid01','Warkocz'],['long01','Długie'],['bob01','Do brody']];
export const HCOL=['#14100d','#2e1d12','#5a3820','#8c5a2c','#c08f4e','#7e2c12','#8f8b86','#e6e1d8'];
export const EYES=['#5a3116','#2f6ea0','#4c7a3c','#7b8894','#a8741c'];
export const BEARDS=[['none','Gładko'],['stub','Kilkudniowy'],['short','Krótka broda'],['full','Pełna broda'],['goat','Kozia bródka'],['must','Wąsy']];
export const FACE=[['noseW','Szerokość nosa'],['noseL','Długość nosa'],['noseH','Garb nosa'],['jaw','Szczęka'],['chin','Podbródek'],['cheek','Kości policzkowe'],['puff','Policzki'],['brow','Łuk brwiowy'],['eyes','Oczy'],['lips','Usta: pełność'],['mouth','Usta: szerokość'],['head','Kształt głowy'],['ears','Uszy']];
export const LOOK0={sex:0,skin:1,muscle:.85,fat:0,tall:.5,old:.15,hair:'short04',hcol:1,beard:'stub',brow:1,eye:0,face:{},pauldron:1,harness:1,greaves:1,wrap:0,cos:{}};
const HL={short01:.0093,short02:.0483,short03:.0484,short04:.015,afro01:.0027,bob01:.0186,long01:.024,braid01:.0083,ponytail01:.0603};
export const setHL=o=>Object.assign(HL,o);
const R=Math.random,rr=(a,b)=>a+R()*(b-a),pk=a=>a[R()*a.length|0];
export function randomLook(fem=.25){const f=R()<fem?1:0,face={};for(const[k]of FACE)face[k]=+rr(-.75,.75).toFixed(2);const sk=R()*8|0;
 return{sex:f,skin:sk,muscle:f?rr(.45,.95):rr(.55,1),fat:rr(-.45,.75)*(R()<.5?1:.4),tall:rr(.2,.9),old:R()<.3?rr(.3,.9):rr(0,.2),hair:f?pk(['ponytail01','braid01','long01','bob01','short03','buzz']):pk(['none','buzz','mohawk','short04','short02','short01','afro01','short04','short02']),hcol:sk>5?pk([0,0,1,6]):R()*8|0,beard:f?'none':pk(['none','stub','stub','short','full','goat','must']),brow:pk([1,3,6,12]),eye:sk>4?0:R()*5|0,face,pauldron:R()*4|0,harness:R()*3|0,greaves:R()*2|0,wrap:R()*3|0,cos:randomCos(.22)}}

/* ---- pomocnicze ---- */
const ss=(a,b,x)=>{x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)},clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot;
function morphW(P){const s=SKINS[P.skin]||SKINS[0],w={lean:Math.max(-.25,(.55-P.muscle)*1.5),beef:Math.max(0,P.muscle-.35)*(P.sex?.7:1.35),thin:Math.max(0,-P.fat),fat:Math.max(0,P.fat),female:P.sex,old:P.old*.8};if(s.r)w[s.r]=s.k;for(const[k]of FACE){const v=P.face?.[k]||0;if(v)w[k+(v>0?'+':'-')]=Math.abs(v)}return w}
function shape(A,w){const p=A.p.slice();for(const k in w){const m=A.m[k],s=w[k]*A.q;if(!m||!s)continue;const d=m.d;if(m.i)for(let i=0;i<m.i.length;i++){const j=m.i[i]*3;p[j]+=d[i*3]*s;p[j+1]+=d[i*3+1]*s;p[j+2]+=d[i*3+2]*s}else for(let i=0;i<d.length;i++)p[i]+=d[i]*s}return p}
function norms(A,p){const n=new Float32Array(p.length),I=A.ix[0],vm=A.vm;for(let i=0;i<I.length;i+=3){const a=vm[I[i]]*3,b=vm[I[i+1]]*3,c=vm[I[i+2]]*3,ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const k of[a,b,c]){n[k]+=x;n[k+1]+=y;n[k+2]+=z}}
 for(let i=0;i<n.length;i+=3){const l=hyp(n[i],n[i+1],n[i+2])||1;n[i]/=l;n[i+1]/=l;n[i+2]/=l}return n}
function adj(A){if(A.adj)return A.adj;const L=Array.from({length:A.n},()=>new Set),I=A.ix[0],v=A.vm;for(let i=0;i<I.length;i+=3){const a=v[I[i]],b=v[I[i+1]],c=v[I[i+2]];L[a].add(b).add(c);L[b].add(a).add(c);L[c].add(a).add(b)}return A.adj=L.map(s=>[...s])}
// zagłębienia między mięśniami: im głębiej, tym ciemniej
function cavity(A,p,n){const N=adj(A);let c=new Float32Array(A.n);for(let i=0;i<A.n;i++){let s=0;for(const j of N[i]){const x=p[j*3]-p[i*3],y=p[j*3+1]-p[i*3+1],z=p[j*3+2]-p[i*3+2];s+=(x*n[i*3]+y*n[i*3+1]+z*n[i*3+2])/(hyp(x,y,z)||1)}c[i]=s/(N[i].length||1)}
 for(let k=0;k<3;k++){const d=c.slice();for(let i=0;i<A.n;i++){let s=0;for(const j of N[i])s+=c[j];d[i]=c[i]*.4+.6*s/(N[i].length||1)}c=d}return c}
const ex=(A,a,k)=>{const o=new Float32Array(A.r*k);for(let i=0;i<A.r;i++)for(let j=0;j<k;j++)o[i*k+j]=a[A.vm[i]*k+j];return o};
const exU=(A,a)=>{const o=new Uint8Array(A.r*4);for(let i=0;i<A.r;i++)for(let j=0;j<4;j++)o[i*4+j]=a[A.vm[i]*4+j];return o};
const BA=(a,k,n)=>new T.BufferAttribute(a,k,n);

const NOISE=`float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 bump(vec3 n,float h,vec3 vp){vec3 sx=dFdx(vp),sy=dFdy(vp),r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1),lx=length(sx)*.9,ly=length(sy)*.9;vec3 g=sign(d)*(clamp(dFdx(h),-lx,lx)*r1+clamp(dFdy(h),-ly,ly)*r2);vec3 q=abs(d)*n-g;float l=dot(q,q);return l>1e-20?q*inversesqrt(l):n;}
`;
// wspólny kod ran, brudu i krwi
const WND=`uniform vec4 uW[8];uniform float uWk[8];uniform float uDirt,uFl;
void wound(vec3 p,inout vec3 c,inout float ro,float cloth){float nn=n3(p*70.)*.6+n3(p*190.)*.4,bl=0.,br=0.;for(int i=0;i<8;i++){if(uW[i].w<=0.)continue;vec3 d=p-uW[i].xyz;if(d.y<0.)d.y*=.42;float q=length(d)/uW[i].w;br+=smoothstep(1.5,.3,q+nn*.5)*(1.-cloth);bl=max(bl,smoothstep(.08,.0,q-.95+nn*.75)*uWk[i]);}
 br=min(br,1.);c=mix(c,c*vec3(.62,.36,.42),br*.75);float dr=n3(p*vec3(120.,14.,120.));bl*=smoothstep(.12,.4,dr+nn*.5);c=mix(c,vec3(.17,.004,.008)*(.7+.6*nn),bl*.95);ro=mix(ro,.16,bl);
 float du=uDirt*smoothstep(.35,.75,n3(p*9.)*.55+n3(p*37.)*.45+uDirt*.25-p.y*.12);c=mix(c,vec3(.36,.25,.14),du*.6);ro=mix(ro,.95,du*.6);c+=uFl*vec3(.5,.08,.05);}
`;
function hook(m,key,o){m.onBeforeCompile=s=>{Object.assign(s.uniforms,o.u||{});s.vertexShader=(o.vh||'')+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.vb||''));let f=s.fragmentShader;f=f.replace('#include <common>','#include <common>\n'+NOISE+(o.fh||''));
  if(o.start)f=f.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n'+o.start);if(o.col)f=f.replace('#include <color_fragment>','#include <color_fragment>\n'+o.col);if(o.rough)f=f.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+o.rough);if(o.metal)f=f.replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n'+o.metal);if(o.nrm)f=f.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+o.nrm);if(o.emi)f=f.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+o.emi);s.fragmentShader=f};m.customProgramCacheKey=()=>key;return m}

/* ---- strefy stroju, liczone na nieruszonym ciele wzorcowym ---- */
let REG=null;
function regions(A){if(REG)return REG;const n=A.n,p=A.p,b=A.h.bones,J=Object.fromEntries(b.map((k,i)=>[k,A.h.j[i]])),id=k=>b.indexOf(k),W=(i,f)=>{let s=0;for(let q=0;q<4;q++)if(f(b[A.si[i*4+q]]))s+=A.sw[i*4+q];return s/255};
 const L={ // [identyfikator materiału, sd, lp(3), offset]
  A:{sd:new Float32Array(n).fill(-1),id:new Float32Array(n),lp:new Float32Array(n*3)},B:{sd:new Float32Array(n).fill(-1),id:new Float32Array(n),lp:new Float32Array(n*3)}};
 const R={L,arm:new Float32Array(n),head:new Float32Array(n),beard:new Float32Array(n),scalp:new Float32Array(n),top:new Float32Array(n).fill(-1),tank:new Float32Array(n).fill(-1),leg:new Float32Array(n).fill(-1),foot:new Float32Array(n),fem:new Float32Array(n).fill(-1),side:new Int8Array(n),pau:new Float32Array(n).fill(-1),har:[new Float32Array(n).fill(-1),new Float32Array(n).fill(-1)],gre:new Float32Array(n).fill(-1)};
 const put=(l,i,d,k,a,b_,c)=>{if(d>l.sd[i]){l.sd[i]=d;l.id[i]=k;l.lp[i*3]=a;l.lp[i*3+1]=b_;l.lp[i*3+2]=c}};
 const ax=(a,c)=>{const d=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],l=hyp(...d);d.forEach((v,i)=>d[i]=v/l);const u=[d[1],-d[0],0],m=hyp(...u);u.forEach((v,i)=>u[i]=v/m);const w=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];return{a,d,l,u,w,f(x,y,z){const q=[x-a[0],y-a[1],z-a[2]],s=(e)=>q[0]*e[0]+q[1]*e[1]+q[2]*e[2];return[s(d),s(u),s(w)]}}};
 const F={L:ax(J.foreL,J.handL),R:ax(J.foreR,J.handR)},U={L:ax(J.armL,J.foreL),R:ax(J.armR,J.foreR)};
 for(let i=0;i<n;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2],s=x>0?'L':'R',X=Math.abs(x),arm=W(i,k=>/^(arm|fore|twist|hand|f\d)/.test(k)),low=W(i,k=>/^(fore|twist|hand|f\d)/.test(k)),leg=W(i,k=>/^(shin|foot|toe)/.test(k)),hd=W(i,k=>k==='head'),nk=W(i,k=>k==='neck'),tor=(.5-arm)*.2;R.arm[i]=arm;R.head[i]=hd+nk;R.side[i]=x>0?1:-1;
  // warstwa A: przepaska, opaska na piersi, owijki, sandały
  if(arm<.3){put(L.A,i,Math.min(y-.835,1.05-y),1,x,y,z);R.fem[i]=Math.min(y-1.205,1.338-y,tor)}
  if(low>.35){const q=F[s].f(x,y,z);put(L.A,i,Math.min(q[0]-.085,F[s].l+.128-q[0],W(i,k=>/^f1[23]/.test(k))>.35?-.01:1),2,...q)}
  if(leg>.4){put(L.A,i,Math.min(.315-y,y<.12?.2:1),3,X-(y<.1?.17:.165),y,z)}
  // warstwa B: pas, naramiennik, szelki, nagolenniki
  if(arm<.3)put(L.B,i,Math.min(y-1.0,1.105-y),4,x,y,z);
  {const q=U[s].f(x,y,z);R.pau[i]=low>.2?-1:Math.min(q[0]+.072,.175-q[0],X-.125,arm>.45?1:y-1.335);if(R.pau[i]>-.05)put(L.B,i,R.pau[i],5,q[0],q[1],q[2])}
  if(y>1.02&&arm<.9){const f=(sg)=>.026-Math.abs((x*sg+.135)*.81+(y-1.46)*.586),g=y-1.06;R.har[0][i]=Math.min(f(1),g);R.har[1][i]=Math.min(f(-1),g)}
  if(leg>.4){const c=J['shin'+s],e=J['foot'+s],t=(y-e[1])/(c[1]-e[1]),cz=e[2]+(c[2]-e[2])*t,cx=e[0]+(c[0]-e[0])*t,a=Math.atan2(X-Math.abs(cx),z-cz);R.gre[i]=Math.min(y-.135,.5+.03*Math.cos(a)-y,(1.55-Math.abs(a))*.05)}
  {const q=U[s].f(x,y,z),nk=hyp(x*.9,(z-.012)*1.05),neck=(y>1.40?Math.max(1.452-y,nk-.082):1),base=Math.min(y-.965,neck);if(hd<.2&&low<.3&&leg<.2){R.top[i]=Math.min(base,arm>.25?.185-q[0]:1);R.tank[i]=Math.min(base,arm>.7?-1:1,.012+.155-X+(y<1.3?.2*(1.3-y)+.02:0),y>1.40?(.150-X):1)}}
  if(arm<.3&&hd<.1)R.leg[i]=1.045-y;R.foot[i]=leg;
  // broda i skóra głowy
  const my=1.5555;if(hd>.3){const u=X/.075,line=1.583+.050*ss(.62,1.1,u)-.006*ss(.0,.3,u);let m=ss(line+.004,line-.006,y)*ss(.036,.062,z+Math.max(0,1.565-y)*.55);const lp=hyp(X/.030,(y-my)/.0125);m*=ss(.95,1.25,lp);if(y>my+.012&&X<.05)m*=ss(1.5925,1.5865,y);m*=ss(1.468,1.485,y+z*.12);R.beard[i]=m;
   R.scalp[i]=ss(1.655,1.675,y-ss(.02,.11,z)*.035+ss(-.02,.05,-z)*.085)*ss(.137,.12,z+ss(1.69,1.73,y)*0)}
 }return REG=R}

const CLO=`uniform vec3 uTeam,uWrap,uPA[3],uPB[3];uniform float uPK[3],uPM[3],uTm;uniform float uGr;uniform float uT;float hG,mG,rG;vec3 cG,eG=vec3(0.);vec3 hu3(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}
void fabric(float K,vec3 a,vec3 b,float mt,int w,vec3 p,float n,float f,float sd,vec3 lq){float fo=sin(p.x*70.+n3(p*16.)*8.+p.y*22.);vec3 c=a;hG+=fo*.0010+f*.0004;rG=mix(.86,.34,mt);mG=mt*.95;float X=abs(p.x);
 if(K<.5){}
 else if(K<1.5){c=mix(a,b,smoothstep(.45,.5,abs(fract(p.y*10.)-.5)*2.-.0));}
 else if(K<2.5){c=mix(a,b,step(.5,fract(p.x*(w==2?15.:22.)+.25)));}
 else if(K<3.5){float u=step(.5,fract(p.x*13.+.25+p.z*13.)),v=step(.5,fract(p.y*13.)),t=max(step(.9,fract(p.x*13.+p.z*13.+.02)),step(.9,fract(p.y*13.+.27)));c=mix(a,b,(u+v)*.42);c=mix(c,vec3(.85,.78,.6),t*.45);}
 else if(K<4.5){vec2 q=vec2(p.x+p.z*.8,p.y)*13.;vec2 i=floor(q);vec3 r3=vec3(h3(vec3(i,1.)),h3(vec3(i,2.)),h3(vec3(i,3.)));vec2 g=fract(q)-.5-(r3.xy-.5)*.35;float an=atan(g.y,g.x)+r3.z*6.,l=length(g),pt=.25+.10*cos(an*5.);c=mix(c,a*.45,smoothstep(.42,.36,length(g-vec2(.18,-.2)*(r3.x*2.-1.)))*.6);c=mix(c,b,smoothstep(pt,pt-.04,l));c=mix(c,vec3(.95,.85,.5),smoothstep(.09,.06,l));}
 else if(K<5.5){float s=sin(p.y*62.+n3(p*11.)*10.+X*16.);c=mix(a,vec3(.93,.86,.72),smoothstep(.05,.0,X)*.6*step(0.,p.z));c=mix(c,b,smoothstep(.25,.5,s*(.6+.8*n3(p*7.+4.))));hG+=n3(p*vec3(260.,60.,260.))*.0009;rG=.95;}
 else if(K<6.5){vec3 q=p*27.;vec3 i=floor(q);float m=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 o=vec3(float(x),float(y),float(z)),r3=vec3(h3(i+o),h3(i+o+7.3),h3(i+o+3.7));m=min(m,length(fract(q)-o-r3*.8-.1));}float g=smoothstep(.44,.38,m)-smoothstep(.24,.18,m)*.75;c=mix(a,b,clamp(g,0.,1.)*step(.25,n3(p*22.+9.)));hG+=n3(p*vec3(260.,60.,260.))*.0009;rG=.95;}
 else if(K<7.5){vec2 q=vec2(atan(p.x-sign(p.x)*(w==0?.14:0.),p.z+.02)*(w==0?3.2:5.4),p.y*30.);float ro=floor(q.y);q.x+=mod(ro,2.)*.5;vec2 g=vec2(fract(q.x)-.5,fract(q.y));float d=length(vec2(g.x,(g.y-1.)*.62));float e=smoothstep(.56,.46,d);c=mix(b,a,e*(.55+.45*g.y));hG+=e*.0030*(1.2-g.y)+n*.0003;rG=.27+.18*n;}
 else if(K<8.5){float t=p.y*(w==1?26.:17.),g=fract(t),e=smoothstep(.0,.10,g);c=mix(b,a,e)*(.75+.35*n);hG+=g*.0042;float rv=length(vec2(fract((p.x+p.z)*14.)-.5,(g-.28)*.9));if(rv<.13){hG+=.0016;c*=1.3;}rG=.28+.2*n;}
 else if(K<9.5){float m=0.;if(w==2){m=smoothstep(.016,.011,X)*step(1.02,p.y);m=max(m,smoothstep(.0,.35,sin((p.y+X*.55)*92.))*smoothstep(.150,.135,X)*step(1.13,p.y)*step(p.y,1.40));m=max(m,smoothstep(.013,.009,abs(p.y-1.408-X*.12))*smoothstep(.19,.17,X)*step(0.,p.z));m*=mix(.9,1.,n);}else{float cx=mix(.196,.112,clamp((p.y-.07)/.87,0.,1.)),kn=smoothstep(.07,.0,abs(p.y-.513))+smoothstep(.08,.0,abs(p.y-.10));m=smoothstep(.004,.0,abs(X-cx)-.015-.017*kn);if(p.y<.44&&p.y>.13)m=min(m,smoothstep(.002,.005,abs(X-cx-.004)));}c=mix(a,b*(.75+.4*n),m);hG+=m*.0022;}
 else if(K<10.5){vec3 q=p*46.;vec3 i=floor(q);float r1=h3(i),l=length(fract(q)-.5-(vec3(h3(i+3.),h3(i+5.),h3(i+9.))-.5)*.5);float nb=n3(p*7.),n2=n3(p*13.+5.);c=mix(a,vec3(.28,.06,.36),smoothstep(.45,.8,nb));c=mix(c,vec3(.04,.2,.42),smoothstep(.55,.85,n2));c+=b*3.2*step(.80,r1)*smoothstep(.20,.03,l);rG=.55;}
 else if(K<11.5){float q=n3(p*10.)*.7+n3(p*23.)*.3,v=n3(p*9.+7.)*.7+n3(p*21.+3.)*.3;c=mix(a,b,smoothstep(.52,.54,q));c=mix(c,vec3(.24,.17,.09),smoothstep(.56,.58,v));}
 else if(K>15.5){float q=smoothstep(.05,.0,abs(fract(p.y*9.)-.5)-.44);c=mix(a,b,q);rG=.05+.25*q;mG=1.;hG+=q*-.002;}
 else if(K>14.5){float m=smoothstep(.45,.8,n3(p*17.)),q=abs(n3(p*13.+4.)-.5),h=h3(floor(p*150.));c=mix(a,b,m);rG=mix(.05,.7,m);hG+=m*.0025;eG=vec3(.4,.95,1.4)*smoothstep(.035,.0,q)*.8+vec3(.05,.16,.3)+vec3(1.3)*step(.985,h)*(.5+.5*sin(uT*4.+h*300.));}
 else if(K>13.5){float q=smoothstep(.09,.0,abs(fract(p.y*8.-uT*.5+abs(p.x)*2.)-.5)-.02);vec3 h=hu3(uT*.14+p.y*.55);eG=h*(.07+q*1.05);rG=.25;}
 else if(K>12.5){float m=n3(p*14.+vec3(0.,-uT*.22,0.))*.65+n3(p*37.)*.35,q=smoothstep(.09,.0,abs(m-.5));eG=mix(vec3(.5,.03,.0),vec3(1.05,.42,.01),q)*q*(.8+.35*sin(uT*2.+p.y*7.));hG-=q*.003;rG=.9;}
 else{if(w==0){float cx=mix(.196,.112,clamp((p.y-.07)/.87,0.,1.));float s=smoothstep(.024,.021,abs(p.z-mix(.02,-.004,clamp(p.y,0.,1.))))*step(cx,X);c=mix(a,b,s);}else{float s=step(.52,fract((p.z*.9+p.y)*24.))*step(-.03,p.z)*step(p.z,.085)*step(.03,p.y)*step(p.y,.095)*step(.02,abs(X-.196));c=mix(a,b,s);if(p.z>.09)c=mix(c,b,.0);}}
 if(w==1&&lq.y<.024){c=mix(b,vec3(.05),.25);mG*=.3;hG+=.0012;}
 cG=c*(.80+.10*fo*(1.-mt)+.26*n);if(w!=1&&sd<.011&&mt<.5){cG=uTeam*(.8+.4*n);hG+=.0006;}}
float weave(vec2 u){return .5+.25*sin(u.x*6.283)*sign(sin(u.y*3.1416))+.25*sin(u.y*6.283);}
void gear(float id,vec3 l,vec3 p,float sd){float n=n3(p*60.),f=n3(p*240.),e=smoothstep(.0,.007,sd);hG=e*.003;mG=0.;rG=.8;cG=vec3(.2);
 if(id<1.5){float fo=sin(p.x*90.+n3(p*20.)*9.+p.y*18.);cG=uTeam*(.62+.22*fo+.3*n);hG+=fo*.0016+f*.0004;rG=.92;}
 else if(id<2.5){float a=atan(l.y,l.z)/6.283,t=l.x*36.+a,b=fract(t),k=smoothstep(0.,.1,b)*smoothstep(1.,.86,b);cG=mix(uWrap*.32,uWrap,k)*(.7+.45*n);cG*=mix(.55,1.,smoothstep(.0,.25,b));hG+=k*.0022+sin(b*20.)*.00012+f*.0003;rG=.85;}
 else if(id<3.5){float st;if(p.y<.105){st=smoothstep(.0,.05,.5-abs(fract(p.z*17.+l.x*3.)-.5)-.13);if(p.y<.022){st=1.;}}else{float a=l.x*13.;st=max(smoothstep(.13,.18,abs(fract(p.y*13.+a)-.5)),smoothstep(.13,.18,abs(fract(p.y*13.-a)-.5)));st=max(st*step(.0,1.),step(.292,p.y));}if(st<.5)discard;cG=vec3(.08,.034,.013)*(.7+.7*n);hG+=st*.003+f*.0003;rG=.6;if(p.y<.02)cG*=.5;}
 else if(id<4.5){float r=min(abs(p.y-1.012),abs(p.y-1.094)),rv=length(vec2(fract(p.x*24.+.5)-.5,(p.y-1.053)*24.));cG=mix(vec3(.09,.037,.014),uTeam*.5,uTm)*(.6+.8*n);hG+=smoothstep(.007,.004,r)*.0018+f*.0004;rG=.5;if(rv<.26){mG=1.;cG=vec3(.75,.5,.2);hG+=sqrt(max(0.,.07-rv*rv))*.014;rG=.3;}}
 else if(id<5.5){float t=l.x*30.,b=fract(t),k=smoothstep(.0,.12,b);cG=mix(vec3(.62,.40,.17),vec3(.5,.33,.16),n);cG*=mix(.35,1.,k);mG=.95;hG+=(b*.0036)+n*.0004;rG=.32+.2*n;float rv=length(vec2(fract(atan(l.y,l.z)*4.)-.5,(b-.3)*1.1));if(rv<.13){hG+=.0016;cG*=1.25;}}
 else if(id<6.5){cG=vec3(.085,.035,.013)*(.6+.8*n);float s=min(1.,abs(sd-.006)*500.);hG+=smoothstep(.0,.004,sd)*.001-(1.-s)*.0006*step(.4,fract((p.y+p.z)*110.))+f*.0004;rG=.52;}
 else if(id>7.5){int w=int(id-7.5);fabric(uPK[w],uPA[w],uPB[w],uPM[w],w,p,n,f,sd,l);}
 else{cG=mix(vec3(.66,.43,.18),vec3(.40,.27,.14),smoothstep(.3,.8,n));mG=.95;rG=.28+.25*n;float a=l.x,rib=smoothstep(.007,.0,abs(abs(a)-.028+(p.y-.3)*.05));hG+=rib*.0022+smoothstep(.02,.012,sd)*.0018+n3(p*vec3(25.,8.,25.))*.0012;}
 cG*=mix(.45,1.,e);}
`;
const U4=()=>Array.from({length:8},()=>new T.Vector4(0,0,0,0));
const lampU=()=>({uW:{value:U4()},uWk:{value:new Float32Array(8)},uDirt:{value:0},uFl:{value:0},uFP:{value:0},uFY:{value:9}});
const FPH='uniform float uFP,uFY;',FPS='if(uFP>.5&&vRp.y>1.44&&abs(vRp.x)<.19||uFP>.5&&vRp.y>uFY&&abs(vRp.x)<.385||uFP>1.5&&vRp.y>.86&&abs(vRp.x)<.26)discard;';

/* ---- człowiek ---- */
export async function preload(P){const s=SKINS[P.skin],t=s.t[P.sex?1:0],L=[load('body'),load('eyes'),load('lash'),load('brow'+(P.brow||1)),texReady('skin_'+t),texReady('eye'),texReady('lash'),texReady('brow'+(P.brow||1))];if(HL[P.hair])L.push(load('h_'+P.hair),texReady('h_'+P.hair));await Promise.all(L)}
export function build(P,o={}){ // o.team: Color, o.lod
 const it=k=>BY[P.cos?.[k]]||null,CS=[it('leg'),it('shoe'),it('top')];if(it('hat')?.hide&&P.hair!=='none')P={...P,hair:'buzz'};
 const A=bin_('body'),w=morphW(P),reg=regions(A),p=shape(A,w),H={P,A};let g0=9;for(let i=1;i<p.length;i+=3)if(p[i]<g0)g0=p[i];const sc=(.94+P.tall*.13)*(P.sex?1.03:1)*(o.big||1);
 const fit=q=>{for(let i=0;i<q.length;i+=3){q[i]*=sc;q[i+1]=(q[i+1]-g0)*sc;q[i+2]*=sc}return q};fit(p);H.sc=sc;
 const j=A.h.j.map((v,i)=>{const q=v.slice();for(const k in w){const d=A.h.jd[k];if(d)for(let c=0;c<3;c++)q[c]+=d[i][c]*w[k]}return[q[0]*sc,(q[1]-g0)*sc,q[2]*sc]});H.j=j;H.names=A.h.bones;H.par=A.h.par;
 const root=H.root=new T.Group(),bones=A.h.bones.map((n,i)=>{const b=new T.Bone();b.name=n;return b});bones.forEach((b,i)=>{const q=A.h.par[i];if(q<0){b.position.set(...j[i]);root.add(b)}else{b.position.set(j[i][0]-j[q][0],j[i][1]-j[q][1],j[i][2]-j[q][2]);bones[q].add(b)}});H.bones=bones;H.b=Object.fromEntries(bones.map(b=>[b.name,b]));root.updateMatrixWorld(true);const skel=H.skel=new T.Skeleton(bones);
 if(o.bulk){const nn=norms(A,p),J=k=>A.h.j[A.h.bones.indexOf(k)],hx_=Math.abs(J('handL')[0])-.03,sy=J('armL')[1];for(let i=0;i<A.n;i++){const x=Math.abs(A.p[i*3]),y=A.p[i*3+1];let m=ss(1.47,1.40,y)*ss(.10,.24,y)*ss(hx_+.02,hx_-.10,x);if(x>.17&&y>1.02)m*=1.15;if(y>1.18&&x>.05)m*=1.35;m*=1-.45*ss(1.18,1.06,y)*ss(.90,1.02,y);for(let c=0;c<3;c++)p[i*3+c]+=nn[i*3+c]*o.bulk*m*sc}}
 const n=norms(A,p),cav=cavity(A,p,n);H.p=p;const U=H.u=lampU(),team=o.team||new T.Color('#8fd400'),mats=H.mats=[],si=BA(exU(A,A.si),4),sw=BA(exU(A,A.sw),4,true),rp=BA(ex(A,A.p,3),3),uv=BA(A.uv,2);H.lods=[];
 const HEM=[.60,.40,.095],SHO=[.118,.30],cLeg=CS[0],cSh=CS[1],cTop=CS[2],cloth=i=>{const y=A.p[i*3+1];let d=-9,k=0;if(cTop){const t=(cTop.f===1?reg.tank:reg.top)[i];if(t>d){d=t;k=10}}if(cLeg){const l=Math.min(reg.leg[i],y-HEM[cLeg.f||0]);if(l>d){d=l;k=8}}if(cSh){const q=reg.foot[i]>.4?SHO[cSh.f||0]-y:-9;if(q>-.05&&(q>-.004||d<0)){d=Math.max(q,-.05);k=9}}return[d,k]};
 const mesh=(g,m,par=root)=>{const s=new T.SkinnedMesh(g,m);s.castShadow=s.receiveShadow=true;s.frustumCulled=false;par.add(s);s.bind(skel,new T.Matrix4());mats.push(m);return s};
 // skóra
 const S=SKINS[P.skin],tx=tex('skin_'+S.t[P.sex?1:0]),stub=P.sex?0:{none:0,stub:.62,short:.5,full:.6,goat:.3,must:.2}[P.beard]||0,hc=new T.Color(HCOL[P.hcol]),buzz={buzz:.75,mohawk:.45,none:0}[P.hair]??.35;
 const g=new T.BufferGeometry();{const q=p.slice();for(let i=0;i<A.n;i++){const y=A.p[i*3+1];let d=0;if(reg.arm[i]<.3&&y>.852&&y<1.04)d=.005;if(P.sex&&reg.fem[i]>.012)d=.011;if(cLeg||cSh||cTop){const c=cloth(i);if(c[0]>.012)d=Math.max(d,c[1]===9?.012:.008)}if(d)for(let c=0;c<3;c++)q[i*3+c]-=n[i*3+c]*d*sc}g.setAttribute('position',BA(ex(A,q,3),3))}g.setAttribute('normal',BA(ex(A,n,3),3));g.setAttribute('uv',uv);g.setAttribute('skinIndex',si);g.setAttribute('skinWeight',sw);g.setAttribute('rp',rp);{const e=new Float32Array(A.r*3);for(let i=0;i<A.r;i++){const v=A.vm[i];e[i*3]=cav[v];e[i*3+1]=reg.beard[v];e[i*3+2]=reg.scalp[v]}g.setAttribute('ex',BA(e,3))}
 const sm=hook(new T.MeshStandardMaterial({map:tx,color:S.c,roughness:.5,envMapIntensity:.72}),'skin',{u:{...U,uHc:{value:hc},uSt:{value:new T.Vector2(stub,buzz)}},vh:'attribute vec3 rp,ex;varying vec3 vRp,vEx;',vb:'vRp=rp;vEx=ex;',fh:'varying vec3 vRp,vEx;uniform vec3 uHc;uniform vec2 uSt;float hS;'+FPH+WND,start:FPS,
  col:`{float lu=dot(diffuseColor.rgb,vec3(.33)),po=n3(vRp*900.),pq=n3(vRp*260.),big=n3(vRp*11.);diffuseColor.rgb*=.84+.14*big;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.08,.9,.86),smoothstep(.45,.8,n3(vRp*6.+3.))*.5);
   diffuseColor.rgb*=1.-clamp(vEx.x*4.2,-.14,.66);hS=lu*.004+po*.00022+pq*.0003;
   float st=vEx.y*uSt.x*(.55+.45*smoothstep(.35,.6,po)),bz=vEx.z*uSt.y*(.6+.4*smoothstep(.3,.6,po));diffuseColor.rgb=mix(diffuseColor.rgb,uHc*.6,clamp(max(st,bz),0.,1.)*.8);}`,
  rough:'roughnessFactor=.43+.16*n3(vRp*30.)+.12*n3(vRp*700.);wound(vRp,diffuseColor.rgb,roughnessFactor,0.);',nrm:'normal=bump(normal,hS,-vViewPosition);',
  // światło przechodzące przez skórę na krawędziach cienia
  emi:'{float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.028,.016)*(.35+fr);}'});
 H.skin=mesh(g,sm);const IX=A.ix.map(i=>BA(i,1));H.lods.push([H.skin,IX]);
 // warstwy stroju
 const wrapC=['#c9b492','#5a3820','#8d1f1a'][P.wrap||0],pc=P.pauldron|0,hr=P.harness|0;
 const layer=(L,B)=>{const np=p.slice();if(!B&&P.sex){const N=adj(A);for(let k=0;k<9;k++){const q=np.slice();for(let i=0;i<A.n;i++)if(reg.fem[i]>-.012){let x=0,y=0,z=0;const L=N[i];for(const j of L){x+=q[j*3];y+=q[j*3+1];z+=q[j*3+2]}np[i*3]=x/L.length;np[i*3+1]=y/L.length;np[i*3+2]=z/L.length}}}if(!B&&cSh){const N=adj(A);let nn=n;for(let k=0;k<5;k++){const q=nn.slice();for(let i=0;i<A.n;i++)if(reg.foot[i]>.4&&A.p[i*3+1]<.12)for(let c=0;c<3;c++){let x=nn[i*3+c];for(const o of N[i])x+=nn[o*3+c];q[i*3+c]=x/(N[i].length+1)}nn=q}const JT=k=>A.h.j[A.h.bones.indexOf(k)];for(let i=0;i<A.n;i++){const X=A.p[i*3],Y=A.p[i*3+1],Z=A.p[i*3+2];if(reg.foot[i]<.4||Y>.115)continue;const sd_=X>0?'L':'R',w=ss(.045,.085,Z)*ss(.105,.07,Y-(.11-Z)*.4);if(w<=0)continue;const t=JT('toe'+sd_),zm=.268,u=clamp((zm-Z*1.02)/.085,0,1),rd=Math.sqrt(1-(1-u)*(1-u)),hw=.052*(.35+.65*rd),hh=(.027+.022*ss(.17,.06,Z))*(.5+.5*rd),nx=nn[i*3],ny=nn[i*3+1],l=hyp(nx,ny)||1,tg=[t[0]+nx/l*hw,hh+ny/l*hh,Z*1.02],g=j[H.names.indexOf('toe'+sd_)];for(let c=0;c<3;c++)np[i*3+c]=np[i*3+c]*(1-w)+((c===1?tg[1]*sc:g[c]+(tg[c]-t[c])*sc))*w}for(let k=0;k<4;k++){const q=np.slice();for(let i=0;i<A.n;i++)if(reg.foot[i]>.4&&A.p[i*3+1]<.112&&A.p[i*3+2]>.02)for(let c=0;c<3;c++){let x=q[i*3+c];for(const o of N[i])x+=q[o*3+c];np[i*3+c]=x/(N[i].length+1)}}}const sd=new Float32Array(A.n),id=new Float32Array(A.n),lp=L.lp;for(let i=0;i<A.n;i++){let d=L.sd[i],k=L.id[i];
   if(!B){if(cSh&&k===3)d=-1;if((cLeg||cTop)&&k===1)d=-1;if(P.sex&&!cTop&&reg.fem[i]>d){d=reg.fem[i];k=1}if(cLeg||cSh||cTop){const c=cloth(i);if(c[0]>-.05&&(c[0]>d||c[1]===9&&c[0]>-.004||c[1]===8&&k===3&&c[0]>-.004)){d=c[0];k=c[1]}}if(!P.sex&&hr&&!cTop){const h=hr===2?Math.max(reg.har[0][i],reg.har[1][i]):reg.har[0][i];if(h>d){d=h;k=6}}}
   else{if(k===5){const s=reg.side[i];if(!(pc===3||(pc===1&&s>0)||(pc===2&&s<0))){d=-1;k=4}}if(P.sex&&hr){const h=Math.min(hr===2?Math.max(reg.har[0][i],reg.har[1][i]):reg.har[0][i],A.p[i*3+1]-1.115);if(h>d&&!(k===5&&d>-.01)){d=h;k=6}}if(P.greaves&&reg.gre[i]>d){d=reg.gre[i];k=7}}
   sd[i]=d;id[i]=k;let of=[0,.006,.0055,.0065,cLeg||cTop?.020:.013,cTop?.022:.017,cTop?.018:.0085,cLeg||cSh?.022:.012,.0125,.011,.012][k|0]*(ss(-.03,.012,d)*.6+.4);if(!B&&P.sex&&reg.fem[i]>-.03)of=.015;if(k===5)of+=.006*ss(0,.1,d);if(k===7)of+=.006*ss(.44,.5,A.p[i*3+1]);if(k===4)of+=.002;np[i*3]+=n[i*3]*of*sc;np[i*3+1]+=n[i*3+1]*of*sc;np[i*3+2]+=n[i*3+2]*of*sc;if(!B&&(P.sex&&reg.fem[i]>-.02||k===9&&d>-.02)){const a=i*3,h=(np[a]-p[a])*n[a]+(np[a+1]-p[a+1])*n[a+1]+(np[a+2]-p[a+2])*n[a+2],u=Math.max(0,(k===9?.0065:cTop?.012:.009)*sc-h);np[a]+=n[a]*u;np[a+1]+=n[a+1]*u;np[a+2]+=n[a+2]*u}}
  const q=new T.BufferGeometry();q.setAttribute('position',BA(ex(A,np,3),3));q.setAttribute('normal',BA(ex(A,n,3),3));q.setAttribute('skinIndex',si);q.setAttribute('skinWeight',sw);q.setAttribute('rp',rp);const E=new Float32Array(A.r*2),l2=ex(A,lp,3);for(let i=0;i<A.r;i++){E[i*2]=sd[A.vm[i]];E[i*2+1]=id[A.vm[i]]}if(!B&&cSh)for(let i=0;i<A.r;i++){const v=A.vm[i];if(id[v]===9){l2[i*3]=np[v*3];l2[i*3+1]=np[v*3+1]/sc;l2[i*3+2]=np[v*3+2]/sc}}if(B)for(let i=0;i<A.r;i++){const v=A.vm[i];if(id[v]===7){l2[i*3]=Math.abs(A.p[v*3])-.165}}q.setAttribute('gd',BA(E,2));q.setAttribute('lp',BA(l2,3));
  const cut=I=>{const o=[];for(let i=0;i<I.length;i+=3)if(sd[A.vm[I[i]]]>-.002||sd[A.vm[I[i+1]]]>-.002||sd[A.vm[I[i+2]]]>-.002)o.push(I[i],I[i+1],I[i+2]);return BA(new Uint16Array(o),1)};
  const m=hook(new T.MeshStandardMaterial({roughness:.8,side:T.DoubleSide,envMapIntensity:.85}),'gear',{u:{...U,uT,uTeam:{value:team},uWrap:{value:new T.Color(wrapC)},uTm:{value:cLeg||cTop?1:0},uPK:{value:CS.map(c=>c?c.p[0]:0)},uPA:{value:CS.map(c=>new T.Color(c?c.p[1]:'#888'))},uPB:{value:CS.map(c=>new T.Color(c?c.p[2]:'#444'))},uPM:{value:CS.map(c=>c?c.p[3]:0)}},vh:'attribute vec3 rp,lp;attribute vec2 gd;varying vec3 vRp,vLp;varying vec2 vGd;',vb:'vRp=rp;vLp=lp;vGd=gd;',fh:'varying vec3 vRp,vLp;varying vec2 vGd;'+FPH+WND+CLO,start:FPS+'if(vGd.x<0.)discard;gear(floor(vGd.y+.5),vLp,vRp,vGd.x);',col:'diffuseColor.rgb=cG;',rough:'roughnessFactor=rG;wound(vRp,diffuseColor.rgb,roughnessFactor,1.);',metal:'metalnessFactor=mG;',emi:'totalEmissiveRadiance+=eG;',nrm:'normal=bump(normal,hG,-vViewPosition);'});
  const s=mesh(q,m);H.lods.push([s,A.ix.map(cut)]);return s};
 H.gA=layer(reg.L.A,false);H.gB=layer(reg.L.B,true);H.gA.castShadow=H.gB.castShadow=false;
 if(!cLeg)skirt(H,p,mesh,U,team,sc,g0);
 // oczy, rzęsy, brwi, włosy
 const clo=(name,mat,key)=>{const C=bin_(name),q=fit(shape(C,w)),nn=norms(C,q),e=new T.BufferGeometry();e.setAttribute('position',BA(ex(C,q,3),3));e.setAttribute('normal',BA(ex(C,nn,3),3));e.setAttribute('uv',BA(C.uv,2));e.setAttribute('skinIndex',BA(exU(C,C.si),4));e.setAttribute('skinWeight',BA(exU(C,C.sw),4,true));e.setAttribute('rp',BA(ex(C,C.p,3),3));e.setIndex(BA(C.ix[0],1));const s=mesh(e,mat);H[key]=s;return s};
 const small=H.small=[];
 small.push(clo('eyes',hook(new T.MeshStandardMaterial({map:tex('eye'),roughness:.06,envMapIntensity:1.3}),'eye',{u:{uEc:{value:new T.Color(EYES[P.eye||0])}},fh:'uniform vec3 uEc;',col:'{float s=max(diffuseColor.r-diffuseColor.b,0.)*3.,l=dot(diffuseColor.rgb,vec3(.4));vec2 q=min(abs(vMapUv-vec2(.29,.29)),abs(vMapUv-vec2(.71,.70)));float d=min(length(vMapUv-vec2(.29,.29)),length(vMapUv-vec2(.71,.70)));float ir=smoothstep(.12,.112,d)*smoothstep(.036,.04,d);diffuseColor.rgb=mix(diffuseColor.rgb*.86,uEc*(.35+l*9.),ir);}'}),'eyes'));
 const hairM=(t,al,avg,cc,rough=.55)=>hook(new T.MeshStandardMaterial({map:tex(t),side:T.DoubleSide,alphaTest:al,alphaToCoverage:true,roughness:rough,envMapIntensity:.4}),'hair',{u:{uHc:{value:cc},uAv:{value:avg}},fh:'uniform vec3 uHc;uniform float uAv;',col:'{float l=dot(diffuseColor.rgb,vec3(.3333))/uAv;diffuseColor.rgb=uHc*clamp(.35+l*.65,.25,2.6);}'});
 small.push(clo('lash',hairM('lash',.25,.02,new T.Color('#0b0807')),'lash'));small.push(clo('brow'+(P.brow||1),hairM('brow'+(P.brow||1),.22,.03,hc.clone().multiplyScalar(.75)),'brows'));
 if(HL[P.hair])clo('h_'+P.hair,hairM('h_'+P.hair,.4,HL[P.hair],hc),'hair');
 fur(H,A,reg,p,n,rp,si,sw,mesh,hc,sc,small);
 bits(H,P,team,sc);
 {const c=it('hat'),g=c&&mkHat(c.id);if(g){let y0=0,m=0,rx=0,z0=9,z1=-9,yt=0;for(let i=0;i<A.n;i++){if(reg.head[i]<.5)continue;const Y=A.p[i*3+1],x=p[i*3],y=p[i*3+1],z=p[i*3+2];if(Math.abs(Y-1.643)<.005){y0+=y;m++}if(Y>1.672&&Y<1.70){rx=Math.max(rx,Math.abs(x));z0=Math.min(z0,z);z1=Math.max(z1,z)}yt=Math.max(yt,y)}y0/=m||1;const J=j[H.names.indexOf('head')],hs=HL[P.hair]?1.07:P.hair==='mohawk'?1.02:1.0;g.position.set(-J[0],y0-J[1],(z0+z1)/2-J[2]);g.scale.set(rx/.0835*hs,(yt-y0)/.117*(HL[P.hair]?1.08:1),(z1-z0)/2/.1035*hs);H.b.head.add(g);H.hat=g}}
 H.dispose=()=>{skel.dispose();for(const m of mats)m.dispose();root.traverse(q=>{if(!q.userData.keep)q.geometry?.dispose?.()})};
 H.lod=-1;H.setLod=l=>{if(l===H.lod)return;H.lod=l;for(const[m,x]of H.lods){m.geometry.setIndex(x[Math.min(l,x.length-1)])}for(const s of small)s.visible=l<1||s===H.beard&&l<2};H.setLod(o.lod||0);
 H.eye=[0,(A.h.eye[1]-g0)*sc,A.h.eye[2]*sc];return H}
const BIN={};const bin_=n=>{if(!BIN[n])throw new Error('brak '+n);return BIN[n]};
export async function ready(P){await preload(P);for(const n of['body','eyes','lash','brow'+(P.brow||1),...(HL[P.hair]?['h_'+P.hair]:[])])BIN[n]=await load(n)}

/* ---- pasy skórzane na biodrach ---- */
function skirt(H,p,mesh,U,team,sc,g0){const N=20,rad=new Float32Array(N*2).fill(.1),rt=new Float32Array(N*2).fill(.1),A=H.A,cz=(H.j[0][2]);for(let i=0;i<A.n;i++){const y=A.p[i*3+1];if(y<.80||y>1.05||Math.abs(A.p[i*3])>.26)continue;const x=p[i*3],z=p[i*3+2]-cz,a=((Math.atan2(x,z)/6.2832+1)%1)*N*2;const r=hyp(x,z);for(const k of[Math.floor(a),(Math.floor(a)+1)%(N*2)]){if(y<1.0)rad[k]=Math.max(rad[k],r);if(y>.995)rt[k]=Math.max(rt[k],r)}}
 for(const a of[rad,rt])for(let k=0;k<2;k++){const c=a.slice(),n=c.length;for(let i=0;i<n;i++)a[i]=(Math.max(c[i],(c[(i+n-1)%n]+c[(i+1)%n])/2)+c[(i+n-1)%n]*.5+c[(i+1)%n]*.5)/2}
 const P=[],Nn=[],UV=[],SI=[],SW=[],I=[],b=H.names,hi=b.indexOf('hips'),tl=b.indexOf('thighL'),tr=b.indexOf('thighR'),top=(1.022-0)*sc;
 for(let L=0;L<2;L++)for(let s=0;s<N;s++){const c=(s+(L?.5:0))/N,wd=.5/N*(L?1.06:.86),len=(L?.235:.27)*sc,off=(L?.015:.031)*sc,b0=P.length/3,seg=6;for(let k=0;k<=seg;k++){const t=k/seg;for(const e of[-1,1]){const a=(c+e*wd)*6.2832,ri=((a/6.2832+1)%1)*N*2,i0=Math.floor(ri)%(N*2),i1=(i0+1)%(N*2),fr=ri%1,hh=ss(0,.42,t),r=(rad[i0]*(1-fr)+rad[i1]*fr)*hh+(rt[i0]*(1-fr)+rt[i1]*fr)*(1-hh)+off*(.35+.65*hh)+t*.016*sc,x=Math.sin(a)*r,z=Math.cos(a)*r+cz;P.push(x,top-t*len,z);const q=Math.sin(c*6.2832),w=Math.cos(c*6.2832);Nn.push(q,.12,w);UV.push((e+1)/2,t,L,s);const th=ss(.12,1,t)*.8*Math.min(1,Math.abs(x)/(.07*sc)*.75+.25),lf=ss(-.045*sc,.045*sc,x);SI.push(hi,tl,tr,0);SW.push(1-th,th*lf,th*(1-lf),0)}if(k<seg){const q=b0+k*2;I.push(q,q+2,q+1,q+1,q+2,q+3)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',BA(new Float32Array(P),3));g.setAttribute('normal',BA(new Float32Array(Nn),3));g.setAttribute('suv',BA(new Float32Array(UV),4));g.setAttribute('skinIndex',BA(new Uint8Array(SI),4));g.setAttribute('skinWeight',BA(new Float32Array(SW),4));g.setIndex(I);g.setAttribute('rp',g.attributes.position);
 const m=hook(new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.6}),'skirt',{u:{...U,uTeam:{value:team}},vh:'attribute vec4 suv;attribute vec3 rp;varying vec4 vS;varying vec3 vRp;',vb:'vS=suv;vRp=rp;',fh:'varying vec4 vS;varying vec3 vRp;uniform vec3 uTeam;float hK,mK;'+WND,start:'{float e=min(vS.x,1.-vS.x);if(vS.y>.9){float q=(vS.y-.9)*10.;if(length(vec2((vS.x-.5)*2.,q))>1.)discard;}hK=smoothstep(0.,.10,e)*.0022;}',
  col:`{float n=n3(vRp*70.+vS.w*7.),f=n3(vRp*300.);vec3 c=vS.z<.5?vec3(.095,.040,.015)*(.55+.85*n):uTeam*(.5+.55*n);mK=0.;float e=min(vS.x,1.-vS.x);if(vS.z<.5){float r=length(vec2((vS.x-.5)*1.25,(fract(vS.y*4.6+.15)-.5)*1.));if(r<.2&&vS.y>.08){mK=1.;c=vec3(.78,.52,.2);hK+=sqrt(max(0.,.04-r*r))*.012;}float st=smoothstep(.02,.0,abs(e-.11));c*=1.-.35*st;hK-=st*.0006;}c*=mix(.5,1.,smoothstep(0.,.08,e));diffuseColor.rgb=c;hK+=f*.0004;}`,rough:'roughnessFactor=mix(.62,.3,mK);wound(vRp,diffuseColor.rgb,roughnessFactor,1.);',metal:'metalnessFactor=mK;',nrm:'normal=bump(normal,hK,-vViewPosition);'});
 H.skirt=mesh(g,m)}

/* ---- zarost i włosy z warstw ---- */
function fur(H,A,reg,p,n,rp,si,sw,mesh,hc,sc,small){const P=H.P,add=(mask,len,layers,dens,key,grav,shapeF)=>{const I=A.ix[0],vm=A.vm,tri=[];for(let i=0;i<I.length;i+=3)if(mask[vm[I[i]]]>.02||mask[vm[I[i+1]]]>.02||mask[vm[I[i+2]]]>.02)tri.push(I[i],I[i+1],I[i+2]);const map=new Map,L=[];for(const v of tri)if(!map.has(v)){map.set(v,L.length);L.push(v)}const V=L.length,q=new Float32Array(V*layers*3),nn=new Float32Array(V*layers*3),r=new Float32Array(V*layers*3),f=new Float32Array(V*layers*2),a=new Uint8Array(V*layers*4),w=new Uint8Array(V*layers*4),ix=[];
  for(let k=0;k<layers;k++){const t=(k+.6)/layers;for(let i=0;i<V;i++){const o=k*V+i,v=L[i],b=vm[v],l=len(b,A.p)*t*sc;for(let c=0;c<3;c++){q[o*3+c]=p[b*3+c]+n[b*3+c]*l*(shapeF?1:.8)+(c===1?-grav*t*l:0);nn[o*3+c]=n[b*3+c];r[o*3+c]=A.p[b*3+c]}f[o*2]=t;f[o*2+1]=mask[b];for(let c=0;c<4;c++){a[o*4+c]=si.array[v*4+c];w[o*4+c]=sw.array[v*4+c]}}for(const v of tri)ix.push(k*V+map.get(v))}
  const g=new T.BufferGeometry();g.setAttribute('position',BA(q,3));g.setAttribute('normal',BA(nn,3));g.setAttribute('rp',BA(r,3));g.setAttribute('fu',BA(f,2));g.setAttribute('skinIndex',BA(a,4));g.setAttribute('skinWeight',BA(w,4,true));g.setIndex(ix);
  const m=hook(new T.MeshStandardMaterial({roughness:.7,envMapIntensity:.6,side:T.DoubleSide}),'fur',{u:{uHc:{value:hc},uDn:{value:dens},uTp:{value:shapeF?.25:.62}},vh:'attribute vec3 rp;attribute vec2 fu;varying vec3 vRp;varying vec2 vF;',vb:'vRp=rp;vF=fu;',fh:'varying vec3 vRp;varying vec2 vF;uniform vec3 uHc;uniform float uDn,uTp;float hv;',start:'{vec3 q=vRp*uDn;q.xz+=(n3(vRp*90.)-.5)*3.*vF.x;vec3 c=floor(q),f=fract(q)-.5;hv=h3(c+.37);float r=length(f)*1.35;if(vF.y<hv*.9+.05||r>.95-vF.x*(uTp+.3*hv)&&vF.x>.16)discard;}',col:'diffuseColor.rgb=uHc*(.32+.95*vF.x)*(.75+.5*hv);'});
  const s=mesh(g,m);s.castShadow=false;H[key]=s;small.push(s)};
 const bd={short:.006,full:.021,goat:.018,must:.008}[P.beard];if(bd&&!P.sex){const M=new Float32Array(A.n);for(let i=0;i<A.n;i++){let m=reg.beard[i];if(!m)continue;const x=Math.abs(A.p[i*3]),y=A.p[i*3+1];if(P.beard==='goat')m*=ss(.036,.022,x)*(y>1.569?.0:1);if(P.beard==='must')m*=y>1.560&&y<1.6?ss(.048,.03,x):0;M[i]=m}
  add(M,(b,r)=>{const y=r[b*3+1],x=Math.abs(r[b*3]);return bd*(P.beard==='must'?1:.35+.65*ss(1.575,1.53,y))*(P.beard==='full'?1+.7*ss(.035,.0,x)*ss(1.54,1.52,y):1)},P.beard==='short'?8:16,620,'beard',.55)}
 if(P.hair==='mohawk'){const M=new Float32Array(A.n);for(let i=0;i<A.n;i++)M[i]=reg.scalp[i]*ss(.030,.016,Math.abs(A.p[i*3]));add(M,()=>.055,26,560,'hair',.0,true)}
 if(P.hair==='buzz')add(reg.scalp,()=>.0055,7,760,'hair',.2,true)}

/* ---- nity i ozdoby na kościach ---- */
const brz=new T.MeshStandardMaterial({color:'#b9823a',metalness:1,roughness:.3}),steel=new T.MeshStandardMaterial({color:'#9a9a98',metalness:1,roughness:.35}),lea=new T.MeshStandardMaterial({color:'#2c170b',roughness:.6});
const G={stud:new T.SphereGeometry(.0068,10,6),disc:new T.CylinderGeometry(.042,.046,.012,28).rotateX(Math.PI/2),boss:new T.SphereGeometry(.024,18,10).scale(1,1,.5),buck:new T.TorusGeometry(.036,.007,8,28)};
function bits(H,P,team,sc){const add=(b,g,m,x,y,z,s=1)=>{const o=new T.Mesh(g,m),i=H.names.indexOf(b);o.position.set(x-H.j[i][0],y-H.j[i][1],z-H.j[i][2]);o.scale.setScalar(s*sc);H.b[b].add(o);H.lods.push;(H.deco=H.deco||[]).push(o);return o};
 // nity na knykciach
 for(const s of'LR'){const a=H.names.indexOf('f21'+s);for(let f=2;f<=5;f++){const k=H.j[H.names.indexOf(`f${f}1${s}`)],k2=H.j[H.names.indexOf(`f${f}2${s}`)],h=H.j[H.names.indexOf('hand'+s)],kn=[H.j[H.names.indexOf('f51'+s)],H.j[H.names.indexOf('f21'+s)]],d=[k2[0]-k[0],k2[1]-k[1],k2[2]-k[2]],l=hyp(...d),u=[kn[1][0]-kn[0][0],kn[1][1]-kn[0][1],kn[1][2]-kn[0][2]],c=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],cl=hyp(...c)*(s==='L'?-1:1);const o=.0125*sc;add(`f${f}1${s}`,G.stud,steel,k[0]+c[0]/cl*o+d[0]/l*.016,k[1]+c[1]/cl*o+d[1]/l*.016,k[2]+c[2]/cl*o+d[2]/l*.016)}}
 const front=(y,x=0)=>{let z=-9,yy=0,n=0;const p=H.p,A=H.A;for(let i=0;i<A.n;i++)if(Math.abs(A.p[i*3]-x)<.03&&Math.abs(A.p[i*3+1]-y)<.025&&A.p[i*3+2]>0){yy+=p[i*3+1];n++;if(p[i*3+2]>z)z=p[i*3+2]}return[yy/n,z]};
 {const[y,z]=front(1.053);add('hips',G.disc,brz,0,y,z+.018);add('hips',G.boss,brz,0,y,z+.022)}
 if(P.harness===2){const[y,z]=front(1.255);add('chest',G.disc,brz,0,y,z+.012,.95);add('chest',G.boss,brz,0,y,z+.018)}}

/* ---- pięści i palce ---- */
const FT=[.06,-.55,0,-.72,-.6];
const ax=new T.Vector3(),ay=new T.Vector3(),az=new T.Vector3();
export function fingers(H,s,k){ // k: 0 otwarta dłoń, 1 pięść
 const J=n=>H.j[H.names.indexOf(n+s)],v=(a,b,o)=>o.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);v(J('f51'),J('f21'),ax).normalize();if(s==='L')ax.negate();
 const o=new T.Quaternion();for(let f=2;f<=5;f++){v(J('f'+f+'1'),J('f'+f+'3'),ay).normalize();v(J('f31'),J('f33'),az).normalize();o.setFromUnitVectors(ay,az);const axf=ax.clone().addScaledVector(ay,-ax.dot(ay)).normalize();for(let q=1;q<=3;q++){const e=H.b[`f${f}${q}${s}`].quaternion.setFromAxisAngle(axf,[0,1.30,1.72,1.15][q]*k+.12*(1-k));if(q===1)e.premultiply(o.clone().slerp(new T.Quaternion(),1-.75*k))}}
 const F=FT;const d=s==='L'?1:-1,nr=new T.Vector3().crossVectors(ax,az).normalize();H.b['f11'+s].quaternion.setFromAxisAngle(ax,F[0]*k).premultiply(new T.Quaternion().setFromAxisAngle(nr,F[1]*d*k)).multiply(new T.Quaternion().setFromAxisAngle(az,F[2]*d*k));H.b['f12'+s].quaternion.setFromAxisAngle(nr,F[3]*d*k);H.b['f13'+s].quaternion.setFromAxisAngle(nr,F[4]*d*k)}
