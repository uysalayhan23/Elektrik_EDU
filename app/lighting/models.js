'use strict';
window.EDU_LIGHT_MODEL=(function(C){
function initial(key){return {key,mode:'single',power:false,a:false,b:false,c:false,latch:false,level:100,leak:0,threshold:30,limit:1,fault:'none',target:1,call:0,answer:false,cut:true}}
function result(s){const live=s.power&&s.fault!=='supply',video=s.key==='video';let on=[s.a,false,false];
if(s.key==='distribution')on=[s.a,s.b,false];
if(s.key==='switches'){if(s.mode==='dual')on=[s.a,s.b,false];if(s.mode==='triple')on=[s.a,s.b,s.c];if(s.mode==='twoWay')on=[s.a===s.b,false,false];if(s.mode==='dimmer')on=[s.a&&s.level>0,false,false]}
if(s.key==='impulse')on=[s.latch,false,false];
if(s.key==='rcd'||s.key==='breaker')on=[true,s.b,false];
if(video)on=[false,false,false];
const i=on.map((v,j)=>live&&v&&!(s.fault==='branch'&&j===0)?0.5*(s.mode==='dimmer'&&s.key==='switches'?Math.sqrt(s.level/100):1):0);
const sum=i.reduce((a,b)=>a+b,0),residual=s.key==='rcd'&&live?Math.min(s.leak,sum*1000):0,trip=s.key==='rcd'&&residual>=s.threshold;
return {live,loads:i.map((v,j)=>({id:'L'+(j+1),i:trip?0:v,p:trip?0:24*v*v})),demand:sum,actual:trip?0:sum,residual,trip,over:s.key==='breaker'&&sum>s.limit,pe:s.fault!=='pe',call:video&&live&&s.fault!=='branch'?s.call:0,talk:video&&live&&s.fault!=='branch'&&s.answer&&s.call>0};
}
const m={metal:[.70,.73,.76,1,.33],copper:[.75,.37,.15,1,.32],white:[.85,.86,.85,0,.58],dark:[.12,.16,.19,0,.59],green:[.15,.48,.30,0,.53],red:[.68,.12,.08,0,.53],blue:[.13,.28,.54,0,.55],board:[.75,.79,.81,0,.80],yellow:[.89,.70,.22,0,.45]};
function geometry(s){const o=[];o.normals=[];o.material=[];function add(fn,k){const t=[];t.normals=[];fn(t,k.slice(0,3));for(let j=0;j<t.length;j+=6){o.push(...t.slice(j,j+6));o.normals.push(...t.normals.slice(j/2,j/2+3));o.material.push(k[3],k[4])}}
const box=(x,y,z,w,h,d,k)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),k),cyl=(x,y,z,r,h,k)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,48),k),tube=(p,r,k)=>add((a,c)=>C.tube(a,p,r,c,16),k),ell=(x,y,z,rx,ry,rz,k)=>add((a,c)=>C.ellipsoid(a,x,y,z,rx,ry,rz,c),k);
const r=result(s);box(0,-.16,0,7.4,.28,4.8,m.board);
function panel(x,z,active){box(x,.38,z,1.4,.74,1.15,m.white);box(x,.765,z-.15,1.06,.035,.67,active?m.green:m.dark);for(let j=0;j<3;j++)cyl(x-.35+j*.35,.79,z+.37,.07,.045,m.metal)}
if(s.key==='video'){panel(-2.3,0,r.call>0);panel(1.65,-1.25,r.call===1);panel(1.65,1.25,r.call===2);box(-.25,.25,0,1.0,.48,.7,m.dark);for(const z of [-1.25,1.25])tube([[-1.6,.14,0],[-.25,.14,0],[-.25,.14,z],[.95,.14,z]],.06,m.blue);return o}
if(['plug','socket','holder','fixture','led'].includes(s.key)){
 if(s.key==='plug'){box(-.5,.45,0,2.2,.85,1.4,m.dark);for(const z of [-.3,.3])tube([[.60,.46,z],[1.65,.46,z]],.12,m.metal);tube([[-1.6,.40,0],[-2.8,.40,0]],.20,m.dark);if(s.cut){box(-.5,.91,0,1.6,.05,1.0,m.copper);box(-1.35,.96,0,.25,.12,.9,m.metal)}}
 else if(s.key==='socket'){
 // Representative recessed socket face, two blind contact wells; no manufacturer dimensions.
 box(0,.30,0,2.0,.60,2.0,m.white);
 const R=.74,h=.13,top=.74,bottom=top-h,radius=.13,N=96;
 function tri(A,B,C,k){const u=B.map((v,i)=>v-A[i]),v=C.map((v,i)=>v-A[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-10)return;for(const p of [A,B,C]){o.push(...p,...k.slice(0,3));o.normals.push(...n.map(v=>v/l));o.material.push(k[3],k[4])}}
 const q=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k)};
 for(const sign of [-1,1]){
 const z0=sign*.30,angles=[...Array.from({length:N},(_,i)=>i*2*Math.PI/N),...[-R,R].map(x=>(Math.atan2(-z0,x)+2*Math.PI)%(2*Math.PI))].sort((a,b)=>a-b);
 const p=(a,y,inner)=>{const x=Math.cos(a),z=Math.sin(a),circle=-z0*z+Math.sqrt(R*R-z0*z0*x*x),edge=z*sign< -1e-9?-z0/z:Infinity,l=inner?radius:Math.min(circle,edge);return [l*x,y,z0+l*z]};
 for(let i=0;i<angles.length;i++){const a=angles[i],b=angles[(i+1)%angles.length];q(p(a,top,false),p(a,top,true),p(b,top,true),p(b,top,false),m.dark);q(p(a,bottom,true),p(b,bottom,true),p(b,top,true),p(a,top,true),m.metal);tri([0,bottom,z0],p(b,bottom,true),p(a,bottom,true),m.dark)}
 }
 for(let i=0;i<N;i++){const a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N,p=(u,r,y)=>[r*Math.cos(u),y,r*Math.sin(u)];q(p(a,R,top),p(b,R,top),p(b,.91,top),p(a,.91,top),m.white);q(p(a,.91,.60),p(a,.91,top),p(b,.91,top),p(b,.91,.60),m.white)}
 for(const x of [-.67,.67])box(x,.79,0,.12,.12,.38,m.metal)
}
 else{cyl(0,.3,0,.70,.56,m.dark);if(s.cut){for(let j=0;j<5;j++){const pts=Array.from({length:65},(_,i)=>{const a=i*Math.PI/32;return [.53*Math.cos(a),.41+j*.055,.53*Math.sin(a)]});tube(pts,.035,m.metal)}cyl(0,.68,0,.14,.07,m.copper);cyl(0,.61,0,.32,.05,m.white)}else{cyl(0,.74,0,.52,.31,m.metal);ell(0,1.29,0,.63,.65,.63,r.actual>0?m.yellow:m.white)}if(s.key==='fixture')box(0,.06,0,2.6,.12,2.25,m.metal)}
 return o}
 if(s.key==='rcd'){box(-1.9,.35,0,1.45,.68,1.8,m.white);const pts=Array.from({length:81},(_,j)=>{const t=j*Math.PI/40;return [0,.8+.48*Math.cos(t),.48*Math.sin(t)]});tube(pts,.13,m.metal);for(const z of [-.17,.17])tube([[-2.6,.8,z],[2.6,.8,z]],.065,z<0?m.red:m.blue);for(let j=0;j<9;j++)cyl(0,.28+j*.05,.7,.13,.025,m.copper);box(-1.9,.78,0,.4,.16,.55,r.trip?m.red:m.green);return o}
 box(-2.8,.34,0,.72,.64,1.35,m.dark);box(-1.8,.34,0,.64,.64,1.2,m.white);box(-1.8,.72,0,.32,.14,.55,r.over?m.red:m.green);
 const count=s.key==='distribution'||s.key==='breaker'?2:s.key==='switches'&&s.mode==='triple'?3:s.key==='switches'&&s.mode==='dual'?2:1;
 for(let j=0;j<count;j++){const z=(j-(count-1)/2)*1.25,l=r.loads[j];tube([[-2.4,.15,z],[-.8,.15,z]],.045,m.red);box(-.45,.23,z,.65,.42,.62,m.white);box(-.45,.5,z,.4,.12,.34,l.i>0?m.green:m.dark);tube([[-.1,.15,z],[1.55,.15,z]],.045,m.red);cyl(1.8,.28,z,.32,.38,m.metal);ell(1.8,.78,z,.33,.39,.33,l.i>0?m.yellow:m.white);tube([[2.1,.15,z],[2.8,.15,z]],.045,m.blue)}
 return o}
return {initial,result,geometry};
})(window.EDU_CGI);
