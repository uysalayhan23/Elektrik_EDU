'use strict';
(function(root){
// Illustrative finish within the existing 18 x 118 x 64 mm envelope.
// Not manufacturer CAD, a wiring plan, or measured surface roughness.
function refine(base,C){
 const out=base.slice();out.normals=base.normals.slice();out.material=base.material.slice();out.surface=base.surface.slice();
 for(let i=0;i<out.length;i+=6){
  const m=i/3,k=i/6*4,tag=out.surface[k+3],r=out[i+3],g=out[i+4],b=out[i+5];
  if(tag!==0||out.material[m]!==0||Math.min(r,g,b)<.70||Math.max(r,g,b)-Math.min(r,g,b)>.06)continue;
  // Low frequency moulded-polymer variation; no simulated measured Ra.
  const v=1+.012*Math.sin(17*out[i]+7*out[i+2])*Math.cos(11*out[i+1]);
  for(let j=3;j<6;j++)out[i+j]=Math.min(1,Math.max(0,out[i+j]*v));
  out.material[m+1]=.62+.035*Math.sin(9*out[i+2]);
 }
 function trim(x,y,z,w,h,d,col,rough){const a=[];a.normals=[];C.box(a,x,y,z,w,h,d,col);out.push(...a);out.normals.push(...a.normals);for(let i=0;i<a.length;i+=6){out.material.push(0,rough);out.surface.push(0,0,0,0)}}
 // Front cover seam strips on exposed shoulders, not extra terminal openings.
 for(const sign of [-1,1])trim(sign*.424,2.914,0,.018,.008,2.08,[.58,.60,.59],.70);
 // Fine matte inner surround outside LCD active digits.
 for(const sign of [-1,1])trim(sign*.318,3.070,-.14,.013,.009,1.28,[.20,.23,.22],.46);
 for(const sign of [-1,1])trim(0,3.070,-.14+sign*.659,.62,.009,.013,[.20,.23,.22],.46);
 return out;
}
root.EDU_R125_METER_FINISH=Object.freeze({refine});
})(typeof window==='object'?window:globalThis);
