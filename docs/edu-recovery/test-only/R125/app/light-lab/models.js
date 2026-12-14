'use strict';
window.EDU_LIGHT_LAB_MODEL=(function(C){
 const expected=['P-Sin','Sout-Lin','Lout-N'].map(x=>x.split('-').sort().join('-'));
 function initial(key){return {key,power:false,a:false,b:false,group:1,duty:50,earth:5,pe:true,fault:'none',latch:false,buttons:[false,false,false],wires:[],symbols:[]}}
 function press(s,i,down){const before=s.buttons.some(Boolean);s.buttons[i]=down;if(s.power&&s.fault!=='supply'&&s.fault!=='control'&&!before&&s.buttons.some(Boolean))s.latch=!s.latch}
 function checkDrawing(s){const got=new Set(s.wires);return {correct:got.size===expected.length&&expected.every(x=>got.has(x)),missing:expected.filter(x=>!got.has(x)),extra:[...got].filter(x=>!expected.includes(x))}}
 function calc(s){const drawing=checkDrawing(s),live=s.power&&s.fault!=='supply',group=s.group,mode=s.key;let on=[];
 if(mode==='single')on=Array(group).fill(s.a);
 if(mode==='dual')on=[...Array(group).fill(s.a),...Array(group).fill(s.b)];
 if(mode==='twoWay')on=Array(group).fill(s.a===s.b&&!(s.fault==='traveler'&&s.a));
 if(mode==='dimmer')on=[s.a&&s.duty>0];
 if(mode==='pulse')on=Array(3).fill(s.latch);
 if(mode==='drawing')on=[s.a&&drawing.correct];
 const D=mode==='dimmer'?s.duty/100:1,loads=on.map((v,i)=>{const active=live&&v&&!(s.fault==='branch'&&i===0);return {id:'L'+(i+1),on:active,i:active?.5*D:0,rms:active?.5*Math.sqrt(D):0,p:active?6*D:0}});
 const earthI=mode==='earth'&&live&&s.a&&s.pe?12/(24+s.earth):0;
 return {loads,total:loads.reduce((a,l)=>a+l.i,0),power:loads.reduce((a,l)=>a+l.p,0),earthI,caseV:mode==='earth'&&live&&s.a?(s.pe?earthI*s.earth:12):0,draw:drawing}}
 const mat={board:[.74,.78,.81,0,.8],white:[.84,.85,.84,0,.56],dark:[.12,.16,.2,0,.6],metal:[.7,.73,.76,1,.32],copper:[.75,.39,.18,1,.34],red:[.67,.12,.09,0,.49],blue:[.12,.29,.58,0,.53],green:[.15,.46,.28,0,.59],yellow:[.87,.68,.18,0,.42],soil:[.39,.29,.20,0,.9]};
 function geometry(s){const o=[];o.normals=[];o.material=[];function add(fn,k){const t=[];t.normals=[];fn(t,k.slice(0,3));for(let j=0;j<t.length;j+=6){o.push(...t.slice(j,j+6));o.normals.push(...t.normals.slice(j/2,j/2+3));o.material.push(k[3],k[4])}}
 const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,48),m),tube=(p,r,m)=>add((a,c)=>C.tube(a,p,r,c,20),m),ell=(x,y,z,rx,ry,rz,m)=>add((a,c)=>C.ellipsoid(a,x,y,z,rx,ry,rz,c),m);
 const r=calc(s);box(0,-.18,0,7.6,.3,4.8,mat.board);
 if(s.key==='earth'){box(1.9,-.01,0,2.6,.48,3.7,mat.soil);cyl(1.9,.53,0,.085,1.55,mat.copper);box(-1.8,.7,0,2.1,1.4,1.8,mat.metal);box(-1.8,.72,-.91,1.7,1.05,.055,mat.dark);tube([[-.75,.52,0],[.1,.52,0],[.1,.35,0]],.06,mat.green);if(s.pe)tube([[.1,.35,0],[1.9,.35,0],[1.9,1.32,0]],.06,mat.green);if(s.a)cyl(-.8,1.42,.5,.11,.08,mat.red);return o}
 box(-3,.36,0,.76,.7,1.6,mat.dark);
 if(s.key==='twoWay'){for(const [x,on] of [[-1.95,s.a],[-.25,s.b]]){box(x,.22,0,.85,.40,1.4,mat.white);for(const z of [-.48,.48])cyl(x,.51,z,.085,.16,mat.metal);tube([[x-.27,.62,0],[x,.62,on?.48:-.48]],.055,mat.metal)}for(const z of [-.48,.48]){if(s.fault==='traveler'&&z>0){tube([[-1.95,.3,z],[-1.23,.3,z]],.05,mat.copper);tube([[-.97,.3,z],[-.25,.3,z]],.05,mat.copper)}else tube([[-1.95,.3,z],[-.25,.3,z]],.05,mat.copper)}}
 else if(s.key==='pulse'){for(let j=0;j<3;j++){const z=(j-1)*.75;box(-1.9,.24,z,.68,.44,.62,mat.white);cyl(-1.9,s.buttons[j]?.48:.55,z,.19,.12,mat.red)}box(-.65,.36,0,.76,.7,1.45,mat.white);box(-.65,.77,0,.36,.12,.50,s.latch?mat.green:mat.dark)}
 else{const n=s.key==='dual'?2:1;for(let j=0;j<n;j++){const z=(j-(n-1)/2)*1.0;box(-1.35,.23,z,.82,.42,.78,mat.white);box(-1.35,.49,z,.5,.12,.48,(j?s.b:s.a)?mat.green:mat.dark)}}
 const loads=r.loads;for(let i=0;i<loads.length;i++){const z=(i-(loads.length-1)/2)*Math.min(1.04,3.5/loads.length),l=loads[i];box(1.65,.17,z,.8,.3,.77,mat.dark);cyl(1.65,.48,z,.25,.33,mat.metal);ell(1.65,.93,z,.33,.40,.33,l.on?mat.yellow:mat.white);tube([[2.06,.15,z],[2.85,.15,z]],.05,mat.blue)}
 return o}
 return {initial,press,calc,geometry,expected,checkDrawing};
})(window.EDU_CGI);
