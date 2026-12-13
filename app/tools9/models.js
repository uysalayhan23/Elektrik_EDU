'use strict';
window.EDU_TOOLS9_MODEL=(function(C){
const choices={tool:['plastic','kneaded','pen','electric','shield','brush','straight','scale','tee','curve','angle','square'],mask:[0,1,2,3,4,5,6,7],crumbs:[0,1,2,3],shield:[0,1],center:[-8,0,8],start:[0,10,20,30,40,50],end:[0,40,60,80,90,100,120],real:[40,80,120,200],scale:[.1,.5,1,2],height:[-40,-20,0,20,40],tilt:[0,5,10],lines:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],bend:[0,1,2],progress:[0,1,2,3,4,5,6,7,8,9,10],angle:[15,30,45,60,75,90,120,150],reverse:[0,1],aligned:[0,1],square:[30,45,60],combine:['single','plus','minus']};
function initial(key){return {key,power:false,tool:({erasers:'plastic',helpers:'shield',scale:'scale',tee:'tee',curve:'curve',angle:'angle',square:'square'}[key]||'straight'),mask:7,crumbs:0,shield:1,center:0,start:10,end:90,real:120,scale:1,height:0,tilt:0,lines:0,bend:1,progress:0,angle:60,reverse:0,aligned:1,square:30,combine:'single'}}
function erase(s){let width=({plastic:12,kneaded:5,pen:2,electric:3,shield:3,brush:0}[s.tool]||0);if(!width)return false;let n=s.mask;[-8,0,8].forEach((x,i)=>{if(Math.abs(x-s.center)<=width&&(!s.shield||Math.abs(x-s.center)<=3))n&=~(1<<i)});if(n===s.mask)return false;s.mask=n;s.crumbs=Math.min(3,s.crumbs+1);return true}
function brush(s){s.crumbs=0}
function curve(s,t){let b=[25,55,85][s.bend],u=1-t;return [3*u*u*t*35+3*u*t*t*85+120*t*t*t,3*u*u*t*b-3*u*t*t*b]}
function calc(s){return {length:Math.abs(s.end-s.start),drawing:s.real*s.scale,remaining:[0,1,2].filter(i=>s.mask&(1<<i)).length,angle:s.aligned?(s.reverse?180-s.angle:s.angle):null,result:s.combine==='single'?s.square:s.combine==='plus'?s.square+45:Math.abs(s.square-45),slope:Math.tan(s.tilt*Math.PI/180)}}
function geometry(s){const o=[];o.normals=[];o.material=[];function add(fn,m){const t=[];t.normals=[];fn(t,m.slice(0,3));for(let i=0;i<t.length;i+=6){o.push(...t.slice(i,i+6));o.normals.push(...t.normals.slice(i/2,i/2+3));o.material.push(m[3],m[4])}}const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),tube=(p,r,m,n=24)=>add((a,c)=>C.tube(a,p,r,c,n),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,48),m);const paper=[.95,.94,.89,0,.88],metal=[.68,.72,.74,1,.32],blue=[.12,.28,.48,0,.46],dark=[.17,.19,.21,0,.75],rubber=[.85,.85,.78,0,.8],wood=[.66,.43,.24,0,.64],plastic=[.55,.71,.73,0,.4];box(0,-.12,0,7,.2,5,paper);
if(['erasers','helpers'].includes(s.key)){[-8,0,8].forEach((x,i)=>{if(s.mask&(1<<i))tube([[-2,.015,x*.045],[2,.015,x*.045]],.018,dark)});if(s.shield){for(const a of [-1,1])box(0,.06,s.center*.045+a*.47,4.6,.05,.65,metal);for(const a of [-1,1])box(a*2.15,.06,s.center*.045,.3,.05,.3,metal)}
let z=-1.5;if(s.tool==='plastic'){box(0,.24,z,2,.46,.85,rubber);box(-.25,.24,z,1.05,.5,.89,blue)}else if(s.tool==='kneaded'){add((a,c)=>C.ellipsoid(a,0,.22,z,.8,.22,.5,c),[.38,.4,.42,0,.88])}else if(s.tool==='brush'){tube([[-1,.3,z],[.6,.3,z]],.12,wood);for(let i=0;i<35;i++)tube([[.6,.3,z+(i-17)*.011],[1.55,.08,z+(i-17)*.025]],.012,dark,8)}else{tube([[-2,.22,z],[1.7,.22,z]],s.tool==='electric'?.23:.12,blue);tube([[1.7,.22,z],[2,.22,z]],.09,rubber)}for(let i=0;i<s.crumbs*5;i++)box(-1.8+i*.21,.025,1.2+(i%3)*.09,.05,.035,.04,rubber);return o}
const k=.045;let t=s.tool;if(t==='straight'||t==='scale'){box(0,.12,-.8,6,.16,.65,t==='scale'?blue:metal);for(let j=0;j<=120;j++)box((j-60)*k,.207,-.8-.25+(j%10===0?.10:.04),.012,.009,j%10===0?.20:.08,dark)}else if(t==='tee'){let z=s.height*k,ang=s.tilt*Math.PI/180;box(-3.12,.15,z,.28,.24,2.9,blue);tube([[-3,.18,z],[3,.18,z+6*Math.tan(ang)]],.14,metal)}else if(t==='curve'){let p=Array.from({length:81},(_,i)=>{let [x,y]=curve(s,i/80);return [(x-60)*k,.09,y*k]});tube(p,.11,plastic);if(s.progress>0)tube(p.slice(0,s.progress*8+1).map(v=>[v[0],.018,v[2]+.13]),.018,dark)}else if(t==='angle'){// Solid semicircular scale band, actual angular graduation mesh and reading rays.
const N=180,inner=1.63,outer=2.2,lo=.055,hi=.13,pt=(i,r,y)=>[r*Math.cos(i*Math.PI/N),y,-r*Math.sin(i*Math.PI/N)];
function tri(A,B,D,m){const u=B.map((v,i)=>v-A[i]),v=D.map((v,i)=>v-A[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-12)return;for(const q of [A,B,D]){o.push(...q,...m.slice(0,3));o.normals.push(...n.map(x=>x/l));o.material.push(m[3],m[4])}}
const q=(a,b,c,d)=>{tri(a,b,c,plastic);tri(a,c,d,plastic)};
for(let i=0;i<N;i++){const j=i+1;
q(pt(i,outer,hi),pt(j,outer,hi),pt(j,inner,hi),pt(i,inner,hi));
q(pt(i,outer,lo),pt(i,inner,lo),pt(j,inner,lo),pt(j,outer,lo));
q(pt(i,outer,lo),pt(j,outer,lo),pt(j,outer,hi),pt(i,outer,hi));
q(pt(i,inner,lo),pt(i,inner,hi),pt(j,inner,hi),pt(j,inner,lo));}
q(pt(0,inner,lo),pt(0,outer,lo),pt(0,outer,hi),pt(0,inner,hi));
q(pt(N,inner,lo),pt(N,inner,hi),pt(N,outer,hi),pt(N,outer,lo));
box(0,.0925,.03,4.4,.075,.14,plastic);
for(let i=0;i<=180;i++){let len=i%10===0?.27:i%5===0?.18:.09; if(i%5===0||i%10===0||i%1===0)tube([pt(i,outer-.04-len,.137),pt(i,outer-.04,.137)],i%10===0?.012:.006,dark,8)}
const origin=s.aligned?0:.22,ray=s.angle*Math.PI/180;
tube([[origin,.16,0],[origin+1.53,.16,0]],.016,blue,12);
tube([[origin,.16,0],[origin+1.53*Math.cos(ray),.16,-1.53*Math.sin(ray)]],.022,blue,12);
cyl(origin,.16,0,.043,.035,s.aligned?dark:[.65,.11,.08,0,.65]);
}else if(t==='square'){let a=s.square*Math.PI/180,pts=[[-2,.11,1.1],[2,.11,1.1],[-2,.11,1.1-4*Math.tan(a)],[-2,.11,1.1]];tube(pts,.075,plastic);if(s.combine!=='single')tube([[-1,.14,1.4],[1.3,.14,1.4],[-1,.14,-.9],[-1,.14,1.4]],.065,blue)}
return o}
return {choices,initial,erase,brush,curve,calc,geometry};})(window.EDU_CGI);