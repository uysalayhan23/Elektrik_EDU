'use strict';
window.EDU_LD_MODEL=(function(C){
function initial(key){return {key,mode:'series',l1:10,l2:10,count:4,delta:0,isolated:false,residual:3,range:100,voltage:6,resistance:470,core:'air',turns:100,time:1,part:'rect',zener:5.1,color:'red',reverse:false,fault:'none',power:false,cut:true}}
function calc(s){const l=[s.l1,s.l2].map(v=>v*(1+s.delta/100)/1000),L=s.mode==='series'?l[0]+l[1]:1/(1/l[0]+1/l[1]),cap=100*(1+s.delta/100)*(s.mode==='series'?1/s.count:s.count),tau=s.l1/1000/100,amp=s.power?s.voltage/100*(1-Math.exp(-s.time)):0;
const mu={air:1,ferrite:50,iron:100}[s.core],solenoid=4*Math.PI*1e-7*mu*s.turns*s.turns*1e-4/.05;
const vf=s.part==='led'?{red:2,yellow:2.2,blue:3.2}[s.color]:s.part==='zener'&&s.reverse?s.zener:.7,conduct=!s.reverse||s.part==='zener',V=s.power?s.voltage:0,I=s.fault==='open'?0:s.fault==='short'?V/s.resistance:conduct?Math.max(0,(V-vf)/s.resistance):0,dv=s.fault==='short'?0:I>0?vf:V;
const test=s.fault==='short'?'0,00 V':s.fault==='open'||s.reverse||vf>2?'OL':vf.toFixed(2)+' V';
return {L,cap,tau,amp,energy:.5*s.l1/1000*amp*amp,solenoid,X:2*Math.PI*1000*L,allowed:s.isolated&&s.residual===0&&!s.power,I,dv,p:I*dv,pr:I*I*s.resistance,test,warning:s.part==='led'&&I>.02||I*I*s.resistance>.25}}
const copper=[.75,.38,.17,1,.32],metal=[.73,.76,.8,1,.35],dark=[.12,.16,.19,0,.68],ferrite=[.22,.24,.26,0,.75],ceramic=[.76,.59,.37,0,.65],board=[.74,.78,.81,0,.8],red=[.65,.08,.06,0,.48],stripe=[.77,.79,.81,0,.55];
function geometry(s){const o=[];o.normals=[];o.material=[];function add(fn,m){const t=[];t.normals=[];fn(t,m.slice(0,3));for(let j=0;j<t.length;j+=6){o.push(...t.slice(j,j+6));o.normals.push(...t.normals.slice(j/2,j/2+3));o.material.push(m[3],m[4])}}
const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),tube=(p,r,m)=>add((a,c)=>C.tube(a,p,r,c,24),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,48),m),ell=(x,y,z,rx,ry,rz,m)=>add((a,c)=>C.ellipsoid(a,x,y,z,rx,ry,rz,c),m);
box(0,-.16,0,7.4,.28,4.8,board);
if(s.key==='capapp'){for(let i=0;i<s.count;i++){const z=(i-(s.count-1)/2)*.95;box(0,.48,z,1.3,.7,.65,ceramic);for(const x of [-.48,.48])tube([[x,.17,z],[x,.02,z]],.045,metal)}return o}
if(['coil','types','connect','measure','coilapp'].includes(s.key)){const n=['connect','coilapp'].includes(s.key)?2:1;for(let j=0;j<n;j++){const z=(j-(n-1)/2)*1.7,N=s.key==='types'?s.turns/10:16;if(s.core!=='air')tube([[-1.7,.67,z],[1.7,.67,z]],.32,s.core==='iron'?metal:ferrite);const pts=Array.from({length:Math.ceil(N*32)+1},(_,i)=>{const a=2*Math.PI*N*i/Math.ceil(N*32);return [-1.5+3*i/Math.ceil(N*32),.67+.43*Math.cos(a),z+.43*Math.sin(a)]});tube(pts,.047,copper);tube([pts[0],[-2,.67,z],[-2,.1,z]],.047,metal);tube([pts.at(-1),[2,.67,z],[2,.1,z]],.047,metal)}return o}
const r=calc(s);if(s.part==='led'){const col=s.color==='red'?[.65,.06,.04,0,.38]:s.color==='yellow'?[.85,.68,.05,0,.38]:[.08,.24,.75,0,.38];cyl(0,.45,0,.52,.7,col);ell(0,.80,0,.52,.38,.52,col);cyl(0,.16,0,.62,.12,col);for(const x of [-.22,.22])tube([[x,.1,0],[x,-.05,0]],.055,metal);if(r.I>0)cyl(0,.99,0,.15,.04,[.95,.82,.45,0,.3])}
else{tube([[-2.7,.65,0],[-1.1,.65,0]],.055,metal);tube([[1.1,.65,0],[2.7,.65,0]],.055,metal);tube([[-1.1,.65,0],[1.1,.65,0]],.34,s.part==='zener'?ceramic:dark);const x=s.reverse?-.8:.8;tube([[x-.12,.65,0],[x+.12,.65,0]],.35,stripe)}return o}
return {initial,calc,geometry};
})(window.EDU_CGI);
