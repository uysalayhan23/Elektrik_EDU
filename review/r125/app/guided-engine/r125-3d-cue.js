'use strict';
(function(root){
function pose(f){if(!f||!f.plan||!["source","switch","meter","lcd","load"].includes(f.plan.target))return null;
 if(f.mode==="manual")return Object.freeze({target:f.plan.target,phase:0,mode:"manual"});
 if(!["playing","paused"].includes(f.mode)||!Number.isFinite(f.progress)||f.progress<0||f.progress>=1)return null;
 return Object.freeze({target:f.plan.target,phase:Math.min(11,Math.floor(f.progress*12)),mode:f.mode});
}
function boxes(p,kind){
 if(!p||!Number.isInteger(p.phase)||p.phase<0||p.phase>11||!["source","switch","meter","lcd","load"].includes(p.target))return [];
 const t=p.target,shrink=.08*(1-p.phase/11),gloss=.32+.12*p.phase/11;
 let bounds;
 if(kind==="reference"){if(t==="lcd")bounds=[[0,3.13,-.14,.72,1.40]];else if(t==="meter")bounds=[[0,2.94,0,1.04,2.44]];else return []}
 else if(kind==="main"){bounds=({source:[[-3,.16,0,1.0,4.05]],switch:[[-2.15,.16,-1.65,.85,.70],[1.325,.16,-1.65,.85,.70]],meter:[[-.65,.16,-1.65,.91,.91],[0,.16,0,.91,.91]],lcd:[[-1.5,.38,0,2.15,1.08]],load:[[2.65,.16,0,.85,.94]]})[t]}else return [];
 const color=[.10,.64,.49],out=[];
 for(const [x,y,z,w,d] of bounds){const X=w/2+shrink,Z=d/2+shrink,L=Math.min(.22,w*.27,d*.27),T=.038;
 for(const sx of [-1,1])for(const sz of [-1,1]){
 out.push({x:x+sx*(X-L/2),y,z:z+sz*Z,w:L,h:T,d:T,color,metal:.22,rough:gloss});
 out.push({x:x+sx*X,y,z:z+sz*(Z-L/2),w:T,h:T,d:L,color,metal:.22,rough:gloss});
 }}
 return out;
}
function decorate(base,C,p,kind){
 const additions=boxes(p,kind);if(!additions.length)return base;
 const out=base.slice();out.normals=base.normals.slice();out.material=base.material.slice();if(base.surface)out.surface=base.surface.slice();
 for(const q of additions){const mesh=[];mesh.normals=[];C.box(mesh,q.x,q.y,q.z,q.w,q.h,q.d,q.color);if(mesh.length%18||mesh.normals.length!==mesh.length/2)throw Error("Marker mesh layout");out.push(...mesh);out.normals.push(...mesh.normals);for(let i=0;i<mesh.length;i+=6){out.material.push(q.metal,q.rough);if(out.surface)out.surface.push(0,0,0,0)}}
 return out;
}
root.EDU_R125_3D_CUE=Object.freeze({pose,boxes,decorate});
})(typeof window==='object'?window:globalThis);
