'use strict';
window.EDU_CAP_MODEL=(function(C){
const values=[10,47,100,220,470],units={F:1,mF:1e-3,'µF':1e-6,nF:1e-9,pF:1e-12},parts=['R','C','U','GND','D','L','Q'],pins=['U+','U-','R1a','R1b','C1a','C1b'],expected=['R1a/U+','C1a/R1b','C1b/U-'].sort();
function initial(key){return {key,c1:100,c2:220,c3:47,count:2,mode:'series',voltage:12,rate:16,reverse:false,type:'electrolytic',cut:true,area:10,gap:1,er:3,value:470,from:'nF',to:'µF',a:1,b:0,m:4,delta:0,residual:3,isolated:false,range:200,scenario:'currentParallel',wires:[],symbols:[]}}
function calc(s){const caps=[s.c1,s.c2,s.c3].slice(0,s.count).map(x=>x*1e-6),ce=s.mode==='series'?1/caps.reduce((a,c)=>a+1/c,0):caps.reduce((a,c)=>a+c,0),q=ce*s.voltage,rows=caps.map(c=>{const u=s.mode==='series'?q/c:s.voltage;return {c,u,q:c*u,e:.5*c*u*u}});return {ce,q,e:.5*ce*s.voltage*s.voltage,rows,plate:8.8541878128e-12*s.er*s.area*1e-4/(s.gap*1e-3),converted:s.value*units[s.from]/units[s.to],code:(10*s.a+s.b)*10**s.m,compatible:s.voltage<=s.rate&&(s.type!=='electrolytic'||!s.reverse),measured:s.c1*(1+s.delta/100),allowed:s.isolated&&s.residual===0,over:s.c1*(1+s.delta/100)>s.range,correct:expected.every(w=>s.wires.includes(w))&&s.wires.length===3}}
const mat={metal:[.72,.75,.78,1,.33],foil:[.8,.83,.85,1,.35],paper:[.76,.68,.47,0,.8],dark:[.13,.18,.23,0,.62],blue:[.12,.29,.55,0,.52],ceramic:[.78,.49,.22,0,.64],film:[.25,.48,.36,0,.54],board:[.73,.78,.81,0,.8],copper:[.74,.38,.19,1,.36],stripe:[.78,.8,.81,0,.65]};
function geometry(s){const o=[];o.normals=[];o.material=[];function add(fn,m){const t=[];t.normals=[];fn(t,m.slice(0,3));for(let j=0;j<t.length;j+=6){o.push(...t.slice(j,j+6));o.normals.push(...t.normals.slice(j/2,j/2+3));o.material.push(m[3],m[4])}}const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,64),m),tube=(p,r,m)=>add((a,c)=>C.tube(a,p,r,c,24),m);
// Four separate volumetric spiral ribbons; enlarged representative geometry, not manufacturing dimensions.
function wound(x){
 const N=504,turns=7,pitch=.056,layers=[[0,.008,mat.foil],[.014,.010,mat.paper],[.028,.008,mat.metal],[.042,.010,mat.paper]];
 function tri(A,B,D,m){const u=B.map((v,i)=>v-A[i]),v=D.map((v,i)=>v-A[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-12)return;for(const q of [A,B,D]){o.push(...q,...m.slice(0,3));o.normals.push(...n.map(v=>v/l));o.material.push(m[3],m[4])}}
 const q=(a,b,c,d,m)=>{tri(a,b,c,m);tri(a,c,d,m)};
 for(const [offset,width,m] of layers){
 const p=(i,k,y)=>{const a=i/N*turns*2*Math.PI,r=.06+pitch*turns*i/N+offset+k*width;return [x+r*Math.cos(a),y,r*Math.sin(a)]},lo=.25,hi=1.70;
 for(let i=0;i<N;i++){let j=i+1;const a=p(i,1,lo),b=p(j,1,lo),c=p(j,1,hi),d=p(i,1,hi),e=p(i,0,lo),f=p(j,0,lo),g=p(j,0,hi),h=p(i,0,hi);q(a,d,c,b,m);q(e,f,g,h,m);q(d,h,g,c,m);q(a,b,f,e,m)}
 q(p(0,0,lo),p(0,0,hi),p(0,1,hi),p(0,1,lo),m);q(p(N,0,lo),p(N,1,lo),p(N,1,hi),p(N,0,hi),m);
 }
 const P=(i,r,y)=>[x+r*Math.cos(Math.PI+i*Math.PI/64),y,r*Math.sin(Math.PI+i*Math.PI/64)];
 for(let i=0;i<64;i++){const j=i+1,a=P(i,.55,.20),b=P(j,.55,.20),c=P(j,.55,1.84),d=P(i,.55,1.84),e=P(i,.52,.20),f=P(j,.52,.20),g=P(j,.52,1.84),h=P(i,.52,1.84);q(a,d,c,b,mat.blue);q(e,f,g,h,mat.metal);q(d,h,g,c,mat.metal);q(a,b,f,e,mat.metal)}
 for(const i of [0,64]){const a=P(i,.52,.20),b=P(i,.55,.20),c=P(i,.55,1.84),d=P(i,.52,1.84);if(i===0)q(a,d,c,b,mat.metal);else q(a,b,c,d,mat.metal)}
}
box(0,-.16,0,7.4,.28,4.8,mat.board);
if(s.key==='cap'){const g=.35+s.gap*.17,w=1.25*Math.sqrt(s.area/10);for(const y of [.4,.4+g])box(0,y,0,w,.06,w,mat.foil);box(0,.4+g/2,0,w*.96,g-.06,w*.96,mat.paper);return o}
if(s.key==='review'||s.key==='drawing'||s.key==='drawapp'){box(-2,.25,0,1.4,.48,1.6,mat.dark);box(-2,.51,0,1,.03,.6,mat.blue);tube([[-.8,.18,0],[1,.18,0]],.04,mat.metal);tube([[-.4,.18,0],[.6,.18,0]],.15,mat.ceramic);cyl(2,.48,0,.38,.9,mat.blue);return o}
const n=s.key==='connections'?s.count:1;for(let j=0;j<n;j++){const x=(j-(n-1)/2)*2.05,r=.55,h=1.7;
if(s.type==='electrolytic'||s.key==='connections'||s.key==='measure'){if(s.cut){wound(x)}else{cyl(x,.99,0,r,h,mat.blue);cyl(x,1.86,0,r*.94,.055,mat.metal);box(x-.40,1.90,0,.52,.015,.025,mat.dark);box(x,1.90,0,.025,.015,.50,mat.dark)}cyl(x,.15,0,r*.9,.16,mat.dark);for(const z of [-.20,.20])tube([[x,.12,z],[x,-.02,z]],.04,mat.metal)}
else if(s.type==='ceramic'){cyl(x,.61,0,.60,.19,mat.ceramic);for(const z of [-.18,.18])tube([[x,.51,z],[x,.05,z]],.04,mat.metal)}
else{if(!s.cut)box(x,.62,0,1.15,1.1,.72,mat.film);else box(x,.10,0,1.15,.15,.72,mat.film);if(s.cut)for(let i=0;i<9;i++)box(x,.24+i*.085,0,1.0,.025,.58,i%2?mat.paper:mat.foil);for(const z of [-.22,.22])tube([[x,.08,z],[x,-.02,z]],.04,mat.metal)}}
return o}
return {initial,calc,geometry,values,units,parts,pins,expected};
})(window.EDU_CGI);
