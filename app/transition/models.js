'use strict';
window.EDU_TRANSITION_MODEL=(function(C){
const holes=[];for(let j=0;j<12;j++)for(const row of 'ABCDEFGHIJPN')holes.push(row+(j+1));
function initial(key){return {key,power:false,a:true,b:false,c:false,d:false,e:false,socket2:false,main:true,pe:true,fault:'none',source:12,capacity:1,length:1,duty:100,variant:'strip',energy:0,minutes:0,split:false,cut:false,first:'A1',second:'E1',jumpers:[]}}
function connectivity(s){const p=Object.fromEntries(holes.map(h=>[h,h])),root=k=>p[k]===k?k:(p[k]=root(p[k])),union=(a,b)=>{p[root(a)]=root(b)};
for(let j=1;j<=12;j++)for(const rows of ['ABCDE','FGHIJ'])for(const r of rows)union(rows[0]+j,r+j);
for(const r of ['P','N'])for(let j=1;j<12;j++)if(!s.split||j!==6)union(r+j,r+(j+1));for(const [a,b] of s.jumpers)union(a,b);
return {same:root(s.first)===root(s.second),railShort:['P1','P7'].some(a=>['N1','N7'].some(b=>root(a)===root(b))),groups:Object.fromEntries(holes.map(h=>[h,root(h)]))}}
function calc(s){const live=s.power&&s.main&&s.fault!=='supply'&&s.fault!=='return';if(s.key==='bread')return connectivity(s);
if(s.key==='led'){const watts=s.variant==='fixture'?36:4.8*s.length,peak=watts/12,compatible=s.source===12&&peak<=s.capacity,active=live&&s.a&&compatible&&s.fault!=='branch',D=s.variant==='dimmer'?s.duty/100:1;return {watts,peak,compatible,active,current:active?peak*D:0,power:active?watts*D:0,reason:s.source!==12?'Nominal gerilim uyuşmuyor.':peak>s.capacity?'Sürücü akım kapasitesi yetersiz.':'Nominal örnek uyumlu.'}}
let on=s.key==='meter'?[s.a===s.b,s.a===s.b,s.c,s.d,s.e,s.socket2]:[s.a,s.b];
const loads=on.map((v,i)=>{const enabled=live&&v&&!(s.fault==='branch'&&i===0);return {id:'L'+(i+1),u:enabled?12:0,i:enabled?.5:0,p:enabled?6:0}});
return {loads,current:loads.reduce((a,l)=>a+l.i,0),power:loads.reduce((a,l)=>a+l.p,0),pe:s.pe,energy:s.energy,minutes:s.minutes}}
function step(s,min){if(![1,10].includes(min)||!['meter','distribution'].includes(s.key))return;const p=calc(s).power;s.energy+=p*min/60000;s.minutes+=min}
const mat={board:[.75,.78,.8,0,.78],white:[.84,.86,.85,0,.56],dark:[.13,.16,.18,0,.62],metal:[.7,.74,.78,1,.34],brass:[.78,.59,.25,1,.32],green:[.18,.43,.29,0,.61],red:[.65,.11,.08,0,.52],blue:[.13,.28,.56,0,.53],gold:[.83,.68,.28,1,.36],yellow:[.87,.72,.22,0,.45]};
function geometry(s){const o=[];o.normals=[];o.material=[];function add(fn,k){const t=[];t.normals=[];fn(t,k.slice(0,3));for(let j=0;j<t.length;j+=6){o.push(...t.slice(j,j+6));o.normals.push(...t.normals.slice(j/2,j/2+3));o.material.push(k[3],k[4])}}
const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,32),m),tube=(p,r,m)=>add((a,c)=>C.tube(a,p,r,c,16),m),ell=(x,y,z,rx,ry,rz,m)=>add((a,c)=>C.ellipsoid(a,x,y,z,rx,ry,rz,c),m);
box(0,-.17,0,7.5,.28,4.8,mat.board);
if(s.key==='bread'){const r=connectivity(s),pos=h=>{const j=Number(h.slice(1))-1,row=h[0],idx='ABCDEFGHIJ'.indexOf(row);return [-2.75+j*.5,row==='P'?-1.98:row==='N'?1.98:-1.45+idx*.29+(idx>=5?.29:0)]};
box(0,.05,0,6.25,.15,4.32,mat.white);
if(s.cut){for(let j=1;j<=12;j++)for(const [first,last] of [['A','E'],['F','J']]){const [x,z1]=pos(first+j),[,z2]=pos(last+j);box(x,.19,(z1+z2)/2,.23,.12,z2-z1+.23,mat.brass)}for(const row of ['P','N'])for(const [a,b] of s.split?[[1,6],[7,12]]:[[1,12]]){const [x1,z]=pos(row+a),[x2]=pos(row+b);box((x1+x2)/2,.19,z,x2-x1+.23,.12,.23,mat.brass)}}
else{for(const h of holes){const [x,z]=pos(h);box(x,.23,z,.43,.30,.25,mat.white);box(x,.39,z,.14,.025,.12,mat.dark)}}
for(const h of [s.first,s.second]){const [x,z]=pos(h);cyl(x,.48,z,.09,.13,r.same?mat.green:mat.red)}
for(const [a,b] of s.jumpers){const [x,z]=pos(a),[X,Z]=pos(b);tube([[x,.42,z],[x,.75,z],[X,.75,Z],[X,.42,Z]],.04,mat.blue)}return o}
if(s.key==='led'){const r=calc(s);box(-2,.35,0,1.65,.65,2,mat.metal);for(let j=0;j<8;j++)box(-2,.71,-.75+j*.21,1.2,.035,.075,mat.dark);box(-1.02,.28,0,.33,.48,1.45,mat.dark);for(let j=0;j<4;j++)cyl(-1.02,.55,-.5+j*.32,.08,.07,mat.brass);
const n=s.variant==='fixture'?2:s.length;for(let k=0;k<n;k++){const z=(k-(n-1)/2)*1.25;box(1.22,.12,z,3.6,.13,.56,s.variant==='fixture'?mat.metal:mat.green);for(let j=0;j<10;j++){const x=-.35+j*.35;box(x,.225,z,.20,.08,.25,mat.white);box(x,.275,z,.13,.025,.15,r.active&&r.power>0?mat.yellow:mat.dark);if(j%3===0)box(x+.16,.22,z,.09,.07,.14,mat.dark)}tube([[-.85,.15,0],[-.65,.15,0],[-.65,.15,z],[-.58,.15,z]],.045,mat.red)}return o}
const r=calc(s);box(-2.65,.42,0,1.1,.8,2.4,mat.dark);box(-2.65,.84,0,.75,.035,.70,mat.green);
for(let j=0;j<2;j++){const z=(j-.5)*1.22;box(-1.42,.33,z,.55,.64,1.02,mat.white);box(-1.42,.69,z,.30,.13,.37,(j?s.b:s.a)?mat.green:mat.dark);tube([[-2.08,.16,z],[-1.7,.16,z]],.045,mat.red)}
for(let i=0;i<r.loads.length;i++){const z=(i-(r.loads.length-1)/2)*Math.min(1.4,3.9/r.loads.length),l=r.loads[i];box(1.15,.17,z,1,.3,.55,mat.white);if(s.key==='socket'||s.key==='meter'&&i>=4){cyl(1.15,.35,z,.24,.07,mat.dark);for(const x of [1.02,1.28])cyl(x,.40,z,.052,.035,mat.brass)}else{cyl(1.15,.45,z,.20,.25,mat.metal);ell(1.15,.83,z,.26,.31,.26,l.i>0?mat.yellow:mat.white)}tube([[1.65,.15,z],[2.85,.15,z]],.045,mat.blue)}return o}
return {initial,holes,connectivity,calc,step,geometry};
})(window.EDU_CGI);
