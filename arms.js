// Broń: modele z brył, chwyt w początku układu, ostrze wzdłuż +y. Wymiary w metrach.
import * as T from 'three';
import {mergeGeometries as mg} from 'three/addons/utils/BufferGeometryUtils.js';
const S=(c,r,m,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
const steel=S('#b9bcc0',.24,1),dark=S('#4a4745',.5,.9),brz=S('#c08a45',.3,1),wood=S('#5c3b22',.75,0),lea=S('#2e180c',.7,0),clay=S('#b4623a',.85,0),clayD=S('#2a1510',.8,0),red=S('#8e1c20',.6,.1);
const sh=(p,d,b=.004)=>{const s=new T.Shape();p.forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x,y));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:1,steps:1});g.translate(0,0,-d/2);return g.toNonIndexed()};
const n=g=>{const q=g.index?g.toNonIndexed():g;return q},cy=(a,b,h,y,s=12)=>n(new T.CylinderGeometry(a,b,h,s).translate(0,y,0)),la=(p,s=20)=>n(new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),s));
// ostrze o przekroju rombu
const blade=(w,l,t,y0,tip=.16,waist=0)=>{const N=14,p=[],ix=[];for(let i=0;i<=N;i++){const u=i/N,y=y0+u*l,k=u>1-tip?(1-u)/tip:1,q=w*(1-waist*Math.sin(u*Math.PI))*Math.max(.001,k),h=t*Math.max(.02,k);p.push(-q,y,0,0,y,h,q,y,0,0,y,-h);if(i)for(let j=0;j<4;j++){const a=(i-1)*4+j,b=(i-1)*4+(j+1)%4;ix.push(a,b,a+4,b,b+4,a+4)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const q=g.toNonIndexed();q.computeVertexNormals();q.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(q.attributes.position.count*2),2));return q};
const B={
 miecz:()=>[[steel,[blade(.027,.52,.0055,.075,.2,.16)]],[brz,[n(new T.SphereGeometry(.03,16,10).scale(1.5,.55,.8).translate(0,.066,0)),n(new T.SphereGeometry(.026,16,12).translate(0,-.07,0))]],[wood,[cy(.0145,.0145,.028,-.035),cy(.017,.017,.02,-.012),cy(.0145,.0145,.03,.013),cy(.017,.017,.02,.038)]]],
 topor:()=>[[wood,[cy(.016,.019,.78,.22)]],[lea,[cy(.0205,.0205,.2,-.04)]],[steel,[sh([[.012,.44],[.05,.45],[.135,.38],[.17,.42],[.185,.5],[.17,.58],[.135,.62],[.05,.55],[.012,.56]],.012,.006)]],[dark,[cy(.029,.029,.12,.5,10),sh([[-.02,.47],[-.09,.5],[-.02,.53]],.014,.004)]]],
 mlot:()=>[[wood,[cy(.018,.021,.88,.26)]],[lea,[cy(.0225,.0225,.24,-.02)]],[dark,[n(new T.BoxGeometry(.24,.13,.13).translate(0,.64,0)),n(new T.CylinderGeometry(.078,.07,.04,8).rotateZ(Math.PI/2).translate(.135,.64,0)),n(new T.CylinderGeometry(.07,.078,.04,8).rotateZ(Math.PI/2).translate(-.135,.64,0))]],[brz,[n(new T.BoxGeometry(.03,.142,.142).translate(.07,.64,0)),n(new T.BoxGeometry(.03,.142,.142).translate(-.07,.64,0)),cy(.028,.028,.03,.715)]]],
 trojzab:()=>[[wood,[cy(.0145,.016,1.5,.12)]],[lea,[cy(.019,.019,.16,0)]],[steel,[blade(.013,.27,.006,.93,.35),blade(.011,.22,.005,.95,.35).translate(.075,0,0),blade(.011,.22,.005,.95,.35).translate(-.075,0,0),n(new T.TorusGeometry(.075,.0085,8,20,Math.PI).rotateZ(Math.PI).translate(0,.96,0))]],[brz,[cy(.021,.017,.1,.87)]]],
 maczuga:()=>[[wood,[la([[0,-.16],[.024,-.155],[.019,-.12],[.018,.05],[.026,.2],[.043,.38],[.054,.5],[.05,.58],[.028,.615],[0,.62]])]],[lea,[cy(.021,.021,.17,-.01)]],[dark,Array.from({length:18},(_,i)=>{const a=i*2.4,y=.36+(i/18)*.2;return n(new T.ConeGeometry(.0095,.045,6).rotateZ(-Math.PI/2).translate(.063,0,0).rotateY(a).translate(0,y,0))})]],
 tarcza:()=>[[red,[la([[0,.075],[.1,.07],[.2,.05],[.27,.018],[.285,0],[.27,.004],[.2,.035],[.1,.055],[0,.06]],36)]],[brz,[la([[0,.115],[.03,.11],[.055,.09],[.075,.076],[.075,.068]],28),n(new T.TorusGeometry(.283,.013,8,44).rotateX(Math.PI/2)),...Array.from({length:12},(_,i)=>n(new T.SphereGeometry(.011,8,6).translate(.225,.047,0).rotateY(i/12*6.2832)))]]],
 dzban:()=>[[clay,[la([[0,-.2],[.045,-.2],[.05,-.185],[.1,-.09],[.115,0],[.1,.08],[.05,.135],[.035,.18],[.05,.21],[.044,.212],[.03,.18]],26),n(new T.TorusGeometry(.045,.011,8,16,Math.PI*1.1).rotateZ(-1.7).translate(.07,.13,0)),n(new T.TorusGeometry(.045,.011,8,16,Math.PI*1.1).rotateZ(1.44).translate(-.07,.13,0))]],[clayD,[la([[.1165,-.01],[.118,0],[.1165,.018]],26),la([[.098,.075],[.0995,.082],[.09,.095]],26),la([[.09,-.108],[.0865,-.12],[.08,-.13]],26)]]]
};
// d: obrażenia, rng: zasięg, r: tempo, k: siła, thr: rzut, dur: wytrzymałość, tilt: kąt względem przedramienia
export const WP={
 miecz:{n:'miecz',N:'Miecz',d:15,hd:24,rng:1.75,r:1.35,k:1.3,hk:1.9,thr:30,dur:16,tilt:.62,a:['slash','thrust'],cut:1},
 topor:{n:'topór',N:'Topór',d:19,hd:32,rng:1.8,r:1.08,k:1.7,hk:2.5,thr:38,dur:14,tilt:.55,a:['slash','chop'],cut:1},
 mlot:{n:'młot',N:'Młot',d:22,hd:38,rng:1.85,r:.9,k:2.3,hk:3,thr:34,dur:20,tilt:.55,a:['slash','chop']},
 trojzab:{n:'trójząb',N:'Trójząb',d:16,hd:27,rng:2.35,r:1.2,k:1.4,hk:2,thr:42,dur:14,tilt:1.32,a:['thrust','thrust'],cut:1},
 maczuga:{n:'maczugę',N:'Maczuga',d:17,hd:29,rng:1.7,r:1.2,k:1.8,hk:2.6,thr:26,dur:20,tilt:.55,a:['slash','chop']},
 tarcza:{n:'tarczę',N:'Tarcza',d:8,hd:14,rng:1.45,r:1.3,k:1.6,hk:2.6,thr:28,dur:30,shield:1},
 dzban:{n:'dzban',N:'Dzban',d:0,hd:0,rng:0,r:1,k:2,hk:2,thr:22,dur:1,jug:1,tilt:.1}};
export const KIND=Object.keys(WP);
const cache={};
export function mesh(k){const L=cache[k]||(cache[k]=B[k]().map(([m,g])=>[m,mg(g.map(x=>{for(const a of Object.keys(x.attributes))if(!['position','normal','uv'].includes(a))x.deleteAttribute(a);return x}))]));const g=new T.Group();for(const[m,q]of L){const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;g.add(o)}return g}
const x=new T.Vector3,y=new T.Vector3,z=new T.Vector3,m4=new T.Matrix4;
// uchwyt w dłoni wyliczony ze stawów palców
export function attach(H,k,g){const D=WP[k],s=D.shield?'L':'R',J=n=>new T.Vector3(...H.j[H.names.indexOf(n+s)]),h=J('hand'),f2=J('f21'),f5=J('f51'),f3=J('f31'),fo=J('fore');x.copy(f2).sub(f5).normalize();y.copy(f3).sub(h).normalize();z.crossVectors(x,y).normalize();if(s==='L')z.negate(); // z: od dłoni w stronę wnętrza
 if(D.shield){const up=J('hand').sub(fo).normalize(),out=z.clone().negate();m4.makeBasis(new T.Vector3().crossVectors(out,up).normalize(),out,up);g.quaternion.setFromRotationMatrix(m4);g.position.copy(f3).sub(h).multiplyScalar(.1).addScaledVector(out,.055*H.sc).addScaledVector(up,-.08)}
 else{const ax=x.clone().applyAxisAngle(z.clone(),0),dir=x.clone().multiplyScalar(Math.cos(D.tilt)).addScaledVector(y,Math.sin(D.tilt)).normalize(),n=z.clone().addScaledVector(dir,-z.dot(dir)).normalize();m4.makeBasis(new T.Vector3().crossVectors(dir,n),dir,n);g.quaternion.setFromRotationMatrix(m4);g.position.copy(f3).sub(h).multiplyScalar(.86).addScaledVector(z,.034*H.sc);if(D.jug)g.position.addScaledVector(z,.06)}
 H.b['hand'+s].add(g);g.scale.setScalar(H.sc)}

/* ---- skórki: ten sam kształt, inne materiały ---- */
const cvT=(f,w=128,h=128)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return t};
// wzór liczony z położenia, bo ostrza nie mają współrzędnych tekstury
const pos=(m,code,key)=>{m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;');s.fragmentShader='varying vec3 vO;float hh(vec3 p){p=fract(p*.3183+vec3(.71,.11,.42));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float nn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+code)};m.customProgramCacheKey=()=>'sk'+key;return m};
const SK={
 braz:()=>[S('#a9713a',.34,1),S('#5d7d5c',.6,.6),S('#3a2618',.8,0)],
 kosc:()=>[S('#e4d9bd',.55,0),S('#8f7448',.6,.2),S('#6b5a44',.85,0)],
 mieta:()=>[pos(S('#5fae94',.5,.7),'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.17,.07),smoothstep(.5,.72,nn(vO*46.)));','mi'),S('#c08a45',.3,1),S('#22403a',.7,0)],
 roz:()=>[S('#f3a3bd',.12,.15,{emissive:'#6a1838',emissiveIntensity:.35}),S('#f2d6a0',.2,1),S('#f0e6e2',.6,0)],
 obsydian:()=>[S('#0c0b12',.06,.4),S('#6b1f9a',.25,.8,{emissive:'#3a0a66',emissiveIntensity:.8}),S('#17141a',.5,0)],
 tygrys:()=>[pos(S('#e58a22',.45,.35),'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.02,.012,.008),smoothstep(.1,.35,sin(vO.y*88.+nn(vO*24.)*9.+vO.x*60.)));','ty'),S('#201510',.5,.3),S('#d9791c',.8,0)],
 lod:()=>[S('#bfeaff',.05,.1,{emissive:'#1f6fb0',emissiveIntensity:.55}),S('#e9f8ff',.15,.5),S('#4e86a8',.4,0)],
 lawa:()=>[pos(S('#1a1210',.8,.1),'float q=nn(vO*34.)*.65+nn(vO*80.)*.35;totalEmissiveRadiance+=vec3(3.4,.75,.06)*smoothstep(.09,.0,abs(q-.5));','la'),S('#3a1a10',.6,.3,{emissive:'#ff4a08',emissiveIntensity:.9}),S('#160e0c',.85,0)],
 neon:()=>[pos(S('#120a2a',.25,.5),'float q=step(.72,fract(vO.y*17.+abs(vO.x)*9.));totalEmissiveRadiance+=mix(vec3(.05,2.4,2.6),vec3(2.6,.1,2.2),smoothstep(0.,.7,vO.y))*q;','ne'),S('#0a0a12',.3,.4,{emissive:'#10e6ff',emissiveIntensity:1.6}),S('#1a1030',.5,.2)],
 zloto:()=>[S('#f7c244',.13,1,{emissive:'#4a2800',emissiveIntensity:.4}),S('#fff0c0',.12,1),S('#7a1230',.5,.1)]};
const skc={},ROLE=new Map([[steel,0],[dark,0],[brz,1],[red,1],[wood,2],[lea,2],[clay,0],[clayD,1]]);
export function reskin(g,id){const k=(id||'').replace('arm_','');for(const o of g.children){o.userData.m=o.userData.m||o.material;const L=SK[k]&&(skc[k]=skc[k]||SK[k]());o.material=L?L[ROLE.get(o.userData.m)??0]:o.userData.m}}
