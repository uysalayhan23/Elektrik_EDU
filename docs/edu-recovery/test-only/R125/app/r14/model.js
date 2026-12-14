'use strict';
(function(){
const M=window.EDU_R13_MODEL,C=window.EDU_CGI,D=window.EDU_R14;
function diameter(i,coated){return D.samples[i][coated?'coat':'bare']}
function initial(){return {i:0,coated:true,steps:100,size:diameter(0,true),present:false,locked:false,clicks:0,zero:0,verified:null,clean:false,safe:false,aligned:true,view:'assembled',digital:false,part:'none'}}
function select(s,i,coated){return {...s,i,coated,size:diameter(i,coated),steps:Math.max(100,diameter(i,coated)+25),present:false,locked:false,clicks:0}}
function close(s){return s.locked?s:{...s,present:false,steps:0,clicks:0}}
function insert(s){return s.locked?s:{...s,present:true,steps:Math.max(s.steps,s.size+10),clicks:0}}
function zeroCheck(s){return !s.present&&s.steps===0&&s.safe&&s.clean?{...s,verified:s.zero}:s}
function move(s,delta,ratchet=false){if(s.locked||!s.safe)return s;const n=M.move(s,delta,ratchet);if(n.steps!==s.steps)n.clicks=ratchet&&n.steps===(s.present?s.size:0)?Math.max(0,(s.present?s.size:0)-(s.steps+delta)):0;return n}
function read(s){const raw=s.steps+s.zero,main=Math.floor(raw/50)*50,division=raw-main;return {raw,main,division,whole:Math.floor(main/100),half:main%100===50,corrected:s.verified===null?null:raw-s.verified}}
function eligible(s){return s.safe&&s.clean&&s.aligned&&s.present&&s.steps===s.size&&s.clicks>0&&s.locked&&s.verified===s.zero}
function record(s,records){if(!eligible(s))return records;const row=records[s.i]||{},key=s.coated?'coat':'bare';if(!s.coated&&!records.every(r=>r?.coat))return records;const r=read(s);return records.map((x,i)=>i===s.i?{...row,[key]:{raw:r.raw,zero:s.verified,value:r.corrected}}:x)}
function compare(row){if(!row?.coat||!row?.bare)return null;const diff=row.coat.value-row.bare.value;return {diff,thickness:diff<0?null:diff/200,microns:diff<0?null:diff*5,area:Math.PI*(row.bare.value/100)**2/4}}
function coatedWire(a,x,y,core,outer,length){
 const copper=[.83,.49,.24],enamel=[.68,.17,.095],N=64,lo=y-length/2,hi=y+length/2;
 C.cylinder(a,x,y,0,core,length,copper,N);
 const p=(i,r,h)=>[x+r*Math.cos(i*2*Math.PI/N),h,r*Math.sin(i*2*Math.PI/N)];
 function tri(A,B,D,n,c){for(const q of [A,B,D]){a.push(...q,...c);(a.normals||(a.normals=[])).push(...n)}}
 function quad(A,B,D,E,n){tri(A,B,D,n,enamel);tri(A,D,E,n,enamel)}
 for(let i=0;i<N;i++){const j=i+1,u=(i+.5)*2*Math.PI/N,n=[Math.cos(u),0,Math.sin(u)];quad(p(i,outer,lo),p(i,outer,hi),p(j,outer,hi),p(j,outer,lo),n);quad(p(i,outer,hi),p(i,core,hi),p(j,core,hi),p(j,outer,hi),[0,1,0]);quad(p(i,outer,lo),p(j,outer,lo),p(j,core,lo),p(i,core,lo),[0,-1,0]);}
}
function geometry(s){
 // R13 geometry is preserved; substitute a cylindrical sample at the exact same physical contact coordinates.
 const a=M.geometry({...s,present:false,zero:0}),wire=D.samples[s.i],d=diameter(s.i,s.coated)/100*.09,x=-2.25+d/2;
 if(s.present){
  // Cylinder axis Y; physical diameter exactly matches the mechanical opening. Copper cap and concentric enamel surface.
  const core=wire.bare/100*.09/2,r=d/2,col=[.72,.19,.105],copper=[.82,.45,.20];
  if(s.coated)coatedWire(a,x,1.6,core,r,1.20);else C.cylinder(a,x,1.6,0,core,1.20,copper,64);
 }
 return a
}
function sectionGeometry(s){
 const a=[],w=D.samples[s.i],factor=1.7,core=w.bare/100*factor/2,outer=w.coat/100*factor/2;
 // Separate side-by-side magnified cross sections. Same scale for both. Copper cap is above annular enamel.
 C.box(a,0,-.10,0,8,.2,4,[.65,.71,.75]);
 coatedWire(a,-1.8,.62,core,outer,1.2);
 C.cylinder(a,1.8,.62,0,core,1.2,[.83,.49,.24],64);
 // Thin scale reference equal to 1 mm at the enlarged common scale.
 C.box(a,0,.04,1.65,factor,.08,.065,[.15,.25,.32]);
 return a
}
function create(canvas,status){return C.create(canvas,status,s=>s.scene==='section'?sectionGeometry(s):geometry(s),s=>s.scene==='section'?{target:.65,plane:0,x:4,z:2,shadow:true}:{target:1.15,plane:0,x:5,z:2.25,shadow:true})}
window.EDU_R14_MODEL={initial,select,close,insert,zeroCheck,move,read,eligible,record,compare,geometry,sectionGeometry,create,diameter};
})();
