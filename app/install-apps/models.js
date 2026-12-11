'use strict';
window.EDU_INSTALL_APPS_MODEL=(function(C){
 const variants={splice:[1,2,1,2],terminal:[1,1,2,2],connector:[2,8,2],extension:[3,3,3],lamp:[2,2]};
 function initial(key){return {key,variant:0,fault:'none',power:false,motion:false,secured:true,contact:.01}}
 function size(s){return variants[s.key][s.variant]}
 function map(s){const n=size(s),paths=Array.from({length:n},(_,i)=>[i]);if(s.fault==='open')paths[0]=[];if(s.fault==='cross'&&n>1){paths[0]=[1];paths[1]=[0]}if(s.fault==='short'&&n>1){paths[0]=[0,1];paths[1]=[0,1]}return paths}
 function result(s){const paths=map(s),n=size(s),correct=paths.every((p,i)=>p.length===1&&p[0]===i),short=paths.some(p=>p.length>1),open=paths.some(p=>!p.length),cross=!short&&!open&&!correct;const active=s.key==='lamp'&&s.power&&correct&&(s.variant===0||s.motion);const current=active?12/(24+s.contact):0;return {paths,correct,short,open,cross,active,current,loadPower:current*current*24,contactPower:current*current*s.contact,mechanical:s.secured}}
 const mat={metal:[.68,.71,.75,1,.33],copper:[.76,.39,.2,1,.36],body:[.22,.29,.34,0,.54],plastic:[.77,.79,.81,0,.65],dark:[.12,.15,.17,0,.7],base:[.73,.78,.8,0,.8],lamp:[.86,.65,.17,0,.35],off:[.8,.82,.8,0,.5],bad:[.72,.12,.09,0,.55]};
 const colors=[[.91,.48,.13,0,.62],[.24,.47,.23,0,.62],[.14,.32,.69,0,.62],[.56,.31,.17,0,.62],[.88,.88,.85,0,.62],[.15,.37,.65,0,.62],[.8,.75,.22,0,.62],[.45,.24,.14,0,.62]];
 function geometry(s){const out=[];out.normals=[];out.material=[];
 function add(fn,m){const a=[];a.normals=[];fn(a,m.slice(0,3));for(let i=0;i<a.length;i+=6){out.push(...a.slice(i,i+6));out.normals.push(...a.normals.slice(i/2,i/2+3));out.material.push(m[3],m[4])}}
 const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,48),m),tube=(p,r,m)=>{if(p.length>1)add((a,c)=>C.tube(a,p,r,c,16),m)},ell=(x,y,z,rx,ry,rz,m)=>add((a,c)=>C.ellipsoid(a,x,y,z,rx,ry,rz,c),m);
 const r=result(s),n=size(s),z=i=>(i-(n-1)/2)*Math.min(.7,3.0/n),y=.48;
 box(0,-.17,0,7.4,.28,4.7,mat.base);
 // Accessible, separated functional paths, not manufacturer pinouts or a mains wiring replica.
 for(let i=0;i<n;i++){const zz=z(i);tube([[-3,y,zz],[-1.05,y,zz]],.09,colors[i]);tube([[1.05,y,zz],[3,y,zz]],.09,colors[i]);for(const x of [-1.05,1.05])cyl(x,y,zz,.115,.15,mat.copper);for(const j of r.paths[i])tube([[-1.05,y+.12,zz],[0,y+.22,(zz+z(j))/2],[1.05,y+.12,z(j)]],.045,r.short?mat.bad:mat.copper)}
 if(s.key==='splice'&&s.variant>=2)for(let i=0;i<n;i++)tube([[0,y+.22,z(i)],[0,y+.22,z(i)-.3],[0,y+.82,z(i)-.3]],.055,mat.copper);
 if(s.key==='terminal'){for(let i=0;i<n;i++){box(0,.18,z(i),2.2,.32,.42,mat.body);for(const x of [-.55,.55])cyl(x,.78,z(i),.13,.16,mat.metal)}if(s.variant===3){box(0,.03,0,2.8,.1,2.7,mat.metal);for(const k of [-1,1])box(0,.15,k*1.3,2.8,.16,.09,mat.metal)}if(s.variant===1){const pts=Array.from({length:65},(_,i)=>{const t=i*2*Math.PI/64;return [0+.30*Math.cos(t),.95,z(0)+.30*Math.sin(t)]});tube(pts,.095,mat.metal)}}
 if(s.key==='connector'){box(-.73,.15,0,.65,.3,Math.max(.8,n*.38),mat.body);box(.73,.15,0,.65,.3,Math.max(.8,n*.38),mat.body);if(s.variant===0){for(const x of [-.73,.73]){const pts=Array.from({length:65},(_,i)=>{const a=i*2*Math.PI/64;return [x,.65+.38*Math.cos(a),.38*Math.sin(a)]});tube(pts,.08,mat.metal)}}}
 if(s.key==='extension'){const count=s.variant===0?1:3;box(2,.18,0,1.9,.45,Math.max(1.2,count*1.05),mat.plastic);for(let i=0;i<count;i++){const zz=(i-(count-1)/2)*.95;cyl(2,.43,zz,.39,.05,mat.dark);for(const x of [1.86,2.14])cyl(x,.47,zz,.068,.04,mat.metal)}if(s.variant===2)box(2.66,.47,0,.25,.13,.45,mat.bad);box(-2,.21,0,1,.45,1.1,mat.body);if(s.secured)box(-2.65,.52,0,.25,.18,1.2,mat.metal)}
 if(s.key==='lamp'){box(2,.22,0,1.8,.4,1.8,mat.body);cyl(2,.6,0,.36,.36,mat.metal);ell(2,1.13,0,.45,.51,.45,r.active?mat.lamp:mat.off);if(s.variant===1){box(2,.5,1.1,.7,.3,.4,mat.body);ell(2,.75,1.1,.27,.19,.21,mat.plastic)}}
 return out}
 return {initial,size,result,geometry};
})(window.EDU_CGI);
