// Nierówności boiska: podesty, rampy, schody i górki jako jedna funkcja wysokości. Wspólna dla fizyki i rysowania.
const {sin,cos,abs,max,PI,hypot:hyp}=Math;
const prep=q=>{if(q.rr===undefined){q.c_=cos(q.a||0);q.s_=sin(q.a||0);q.rr=(q.w*q.w+q.d*q.d)/4+.01}return q};
// q: {x,z,w,d,a,h0,h1,st,qp}: w wzdłuż spadku, d w poprzek, a obrót, st schody, qp łuk jak w rampie
export const boxH=(q,x,z)=>{prep(q);const X=x-q.x,Z=z-q.z;if(X*X+Z*Z>q.rr)return 0;const u=X*q.c_-Z*q.s_,v=X*q.s_+Z*q.c_;if(abs(u)>q.w/2||abs(v)>q.d/2)return 0;const t=u/q.w+.5;return q.qp?q.h0+(q.h1-q.h0)*(1-cos(t*PI/2)):q.h0+(q.h1-q.h0)*t};
export const hillH=(r,x,z)=>{let h=0;for(const q of r.hill||[]){const d=hyp(x-q.x,z-q.z);if(d<q.r)h+=q.rim?q.h*(d<q.r*.62?-.55+1.55*Math.pow(d/(q.r*.62),2):.5+.5*cos(PI*(d/q.r-.62)/.38)):q.h*(.5+.5*cos(PI*d/q.r))}return h};
export const relH=(r,x,z)=>{let h=0;for(const q of r.box||[])h=max(h,boxH(q,x,z));return h+hillH(r,x,z)};
export const stairAt=(r,x,z)=>(r.box||[]).some(q=>q.st&&boxH(q,x,z)>0);
