// Świat od środka kuli. Gra liczy wszystko na płasko, a dopiero karta graficzna zawija punkty do wnętrza kuli wokół kamery.
import * as T from 'three';
export const GV={x:0,y:0,z:0,w:0}; // pozycja kamery i 1/promień; w=0 to zwykły, płaski świat
const G=`uniform vec4 gv;
vec3 gb(vec3 p,float R){float a=p.z*gv.w,b=p.x*gv.w;return (R-p.y)*vec3(sin(b),-cos(b)*cos(a),cos(b)*sin(a));}
vec3 bnd(vec3 p){if(gv.w==0.||projectionMatrix[2][3]==0.)return p;float R=1./gv.w,a=gv.z*gv.w,b=gv.x*gv.w;vec3 d=gb(p,R)-gb(gv.xyz,R);return gv.xyz+vec3(dot(d,vec3(cos(b),sin(b)*cos(a),-sin(b)*sin(a))),dot(d,vec3(-sin(b),cos(b)*cos(a),-cos(b)*sin(a))),dot(d,vec3(0.,sin(a),cos(a))));}
`;
const S=T.ShaderChunk;S.clipping_planes_pars_vertex=G+S.clipping_planes_pars_vertex;
{const a='mvPosition = modelViewMatrix * mvPosition;';if(!S.project_vertex.includes(a))console.warn('bend: project_vertex');S.project_vertex=S.project_vertex.replace(a,'if(gv.w==0.)mvPosition = modelViewMatrix * mvPosition;else mvPosition = viewMatrix*vec4(bnd((modelMatrix*mvPosition).xyz),1.);')}
for(const k of['standard','physical','basic','lambert','phong','sprite','points','matcap','toon'])if(T.ShaderLib[k])T.ShaderLib[k].uniforms.gv={value:GV};
{const q=T.ShaderLib.sprite;q.vertexShader=q.vertexShader.replace('vec4 mvPosition = modelViewMatrix[ 3 ];','vec4 mvPosition = viewMatrix*vec4(bnd(modelMatrix[3].xyz),1.);')}
// własne shadery: ten sam wzór dopisany do tekstu
export function bendTree(o){o.traverse(q=>{for(const m of[].concat(q.material||[])){if(!m.isShaderMaterial||m.uniforms.gv)continue;const v=m.vertexShader.replace(/modelViewMatrix\s*\*\s*vec4\((\w+),\s*1\.0?\)/g,'viewMatrix*vec4(bnd((modelMatrix*vec4($1,1.)).xyz),1.)');if(v===m.vertexShader)continue;m.vertexShader=G+v;m.uniforms.gv={value:GV};m.needsUpdate=true}})}
const B=(p,o,R)=>{const a=p.z/R,b=p.x/R,r=R-p.y;return o.set(r*Math.sin(b),-r*Math.cos(b)*Math.cos(a),r*Math.cos(b)*Math.sin(a))},A=new T.Vector3,C=new T.Vector3;
// to samo dla punktów liczonych po stronie gry (strzałka do piłki, kamera widza)
export function bp(v,c,k){if(!k)return v;const R=1/k,a=c.z*k,b=c.x*k;B(v,A,R).sub(B(c,C,R));const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);return v.set(c.x+A.x*cb+A.y*sb*ca-A.z*sb*sa,c.y-A.x*sb+A.y*cb*ca-A.z*cb*sa,c.z+A.y*sa+A.z*ca)}
// odrzucanie niewidocznych rzeczy też musi znać zawinięcie; światła rysują cienie na płasko
const F=T.Frustum.prototype,io=F.intersectsObject,is=F.intersectsSprite,sp=new T.Sphere;
F.intersectsObject=function(o){if(!GV.w||this.flat)return io.call(this,o);const s=o.boundingSphere!==undefined?(o.boundingSphere||(o.computeBoundingSphere(),o.boundingSphere)):(o.geometry.boundingSphere||(o.geometry.computeBoundingSphere(),o.geometry.boundingSphere));sp.copy(s).applyMatrix4(o.matrixWorld);if(sp.radius>34)return true;bp(sp.center,GV,GV.w);sp.radius*=1.4;return this.intersectsSphere(sp)};
F.intersectsSprite=function(o){return GV.w&&!this.flat?true:is.call(this,o)};
