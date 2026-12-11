'use strict';
window.EDU_BELL_MODEL=(function(C){
 function initial(key){return {key,variant:0,voltage:12,power:false,protect:true,fault:'none',buttons:Array(10).fill(false),viewMode:'open',talk:false}}
 function config(s){if(s.key==='building'||s.key==='intercom'){const n=s.variant===1?4:2,loads=Array.from({length:n},(_,i)=>({id:'Z'+(i+1),buttons:[i,n+i],r:24}));if(s.variant===2)loads.push({id:'KO',buttons:[4,5],r:24});return {n,loads,building:true}}const v=s.key==='basic'?s.variant:s.key==='bell'?1:s.key==='button'?2:s.key==='lock'?3:0;return {n:1,building:false,loads:v===1?[{id:'Z1',buttons:[0],r:24},{id:'Z2',buttons:[0],r:24}]:v===2?[{id:'Z1',buttons:[0,1],r:24}]:[{id:v===3?'KO':'Z1',buttons:[0],r:24}]}}
 function result(s){const c=config(s),live=s.power&&s.protect&&s.fault!=='return'&&s.fault!=='supply',loads=c.loads.map((l,i)=>{const on=live&&!(s.fault==='branch'&&i===0)&&l.buttons.some(k=>s.buttons[k]),u=on?s.voltage:0;return {...l,on,u,i:u/l.r,p:u*u/l.r}});return {loads,current:loads.reduce((a,l)=>a+l.i,0),talk:s.key==='intercom'&&live&&s.talk&&loads.some(l=>l.id!=='KO'&&l.on),live}}
 const m={metal:[.67,.71,.74,1,.36],dark:[.15,.19,.23,0,.65],body:[.78,.8,.79,0,.61],copper:[.72,.37,.19,1,.32],red:[.65,.12,.09,0,.48],blue:[.13,.28,.62,0,.52],green:[.2,.49,.31,0,.52],off:[.59,.62,.63,0,.57],board:[.72,.77,.8,0,.81]};
 function geometry(s){const out=[];out.normals=[];out.material=[];
 function add(fn,mat){const t=[];t.normals=[];fn(t,mat.slice(0,3));for(let i=0;i<t.length;i+=6){out.push(...t.slice(i,i+6));out.normals.push(...t.normals.slice(i/2,i/2+3));out.material.push(mat[3],mat[4])}}
 const box=(x,y,z,w,h,d,k)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),k),cyl=(x,y,z,r,h,k)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,48),k),tube=(p,r,k)=>add((a,c)=>C.tube(a,p,r,c,16),k),ell=(x,y,z,rx,ry,rz,k)=>add((a,c)=>C.ellipsoid(a,x,y,z,rx,ry,rz,c),k);
 const r=result(s),c=config(s);
 box(0,-.16,0,7.5,.28,4.8,m.board);
 if(s.key==='trafo'){for(const x of [-1.1,1.1])for(let j=0;j<18;j++)box(x,.6,-.45+j*.05,.48,1.2,.047,m.metal);for(const y of [.12,1.08])box(0,y,0,2.65,.22,1,m.metal);for(const [x,col,n] of [[-1.1,m.copper,16],[1.1,m.red,8]]){for(let j=0;j<n;j++){const pts=Array.from({length:33},(_,i)=>{const a=i*Math.PI/16;return [x+.43*Math.cos(a),.25+.65*j/n,.62*Math.sin(a)]});tube(pts,.024,col)}}return out}
 if(s.key==='mount'){box(-2.2,.2,-1.2,1.5,.4,1.5,m.body);box(-2.2,.44,-1.2,1.4,.08,1.4,m.metal);const pts=[[-1.45,.3,-1.2],[.8,.3,-1.2],...[0,1,2,3,4,5,6,7,8].map(i=>{const a=-Math.PI/2+i*Math.PI/16;return [.8+.65*Math.cos(a),.3,-.55+.65*Math.sin(a)]}),[1.45,.3,1.4]];tube(pts,.17,m.body);tube(pts.map(p=>[p[0],p[1]+.2,p[2]]),.05,m.red);for(let i=0;i<7;i++)cyl(-1.4+i*.29,.3,1.25,.15,.07,m.dark);box(1.45,.2,1.55,.8,.4,.7,m.body);return out}
 box(-3,.34,0,.7,.65,1.6,m.dark);box(-3,.69,0,.48,.04,.8,m.body);
 const n=r.loads.length;for(let i=0;i<n;i++){const z=(i-(n-1)/2)*Math.min(.92,3.5/n),l=r.loads[i];tube([[-2.7,.15,z],[-2,.15,z]],.045,m.red);tube([[1.8,.15,z],[2.9,.15,z]],.045,m.blue);
 box(-1.8,.23,z,.56,.4,.57,m.body);cyl(-1.8,s.buttons[l.buttons[0]]?.44:.51,z,.19,.13,m.red);
 if(l.buttons.length>1){box(-.95,.23,z,.56,.4,.57,m.body);cyl(-.95,s.buttons[l.buttons[1]]?.44:.51,z,.19,.13,m.red)}
 tube([[-.48,.15,z],[1.25,.15,z]],.045,m.red);
 if(l.id==='KO'){box(1.55,.33,z,.8,.62,.68,m.metal);for(let j=0;j<7;j++)cyl(1.55,.4+j*.065,z,.24,.035,m.copper);box(1.55+(l.on?.22:0),.94,z,.52,.16,.42,m.metal)}
 else if(s.key==='intercom'){box(1.55,.39,z,.76,.74,.68,m.body);box(1.55,.78,z,.49,.035,.42,l.on?m.green:m.dark);for(let j=0;j<5;j++)box(1.55,.79,z-.22+j*.055,.30,.025,.018,m.dark)}
 else{box(1.55,.32,z,.69,.6,.70,m.body);cyl(1.55,.65,z,.25,.07,m.dark);for(let j=0;j<5;j++)box(1.55,.70,z-.14+j*.07,.34,.025,.025,m.metal);ell(1.55,.74,z,.08,.035,.08,l.on?m.green:m.off)}}
 if(s.key==='fuse'){box(-2.65,.36,1.65,.55,.70,.64,m.body);box(-2.65,.75,1.65,.28,.14,.33,s.protect?m.green:m.red)}
 return out}
 return {initial,config,result,geometry};
})(window.EDU_CGI);
