const fs=require('node:fs');
function verify(old,model,cgi,batch,pbr){
 const setup=s=>{const w={};for(const x of [cgi,batch,pbr,s])new Function("window",x)(w);return w};
 const A=setup(old),B=setup(model),O=A.EDU_MEASURE_MODEL,M=B.EDU_MEASURE_MODEL,P=B.EDU_R28_PBR;
 let n=0;const ck=(v,k)=>{n++;if(!v)throw Error(k)};const eq=(x,y)=>x.length===y.length&&x.every((v,i)=>v===y[i]);
 const s={...M.initial("energy"),enabled:true};
 let baseline=null,active=0,zero=0,maxLocal=0;
 for(const st of [s,M.step(s,10),{...s,energy:.013},{...s,energy:9900},{...s,energy:NaN},null]){
  const a=O.energyReferenceGeometry(st),b=M.energyReferenceGeometry(st);
  ck(eq(a,b)&&eq(a.normals,b.normals)&&eq(a.material,b.material),"all prior geometry, normals, materials identical");
  ck(b.surface.length===b.length/6*4&&b.surface.every(Number.isFinite),"surface layout finite");
  let valid=true,k=0,j=0,ml=0;
  for(let i=0;i<b.length/6;i++){const q=b.surface.slice(i*4,i*4+4),metal=b.material[i*2];if(metal===1){k++;ml=Math.max(ml,...q.slice(0,3).map(Math.abs));valid&&=q[3]===1&&q.slice(0,3).every(v=>Math.abs(v)<2.3)}else{j++;valid&&=q.every(v=>v===0)}}
  ck(valid&&k>0&&j>0,"only ten steel parts receive local mm finish");
  if(baseline===null){baseline=k;active=k;zero=j;maxLocal=ml}ck(k===baseline,"metal finish independent of LCD state");
  const u=P.pack(a,true),v=P.pack(b,true);let same=true,changed=0;for(let i=0;i<v.length;i+=15){for(let j=0;j<11;j++)same&&=u[i+j]===v[i+j];if(v[i+14]===1)changed++}
  ck(same&&changed===k&&v.every(Number.isFinite),"PBR vertex layout preserves base and activates finish");
 }
 for(const k of ["volt","amp","units","freq","watt","cos","clamp","energy"])for(const enabled of [false,true]){const st={...M.initial(k),enabled};const a=O.geometry(st),b=M.geometry(st);ck(eq(a,b)&&eq(a.normals,b.normals)&&eq(a.material,b.material)&&JSON.stringify(a.surface)===JSON.stringify(b.surface),"main geometry "+k);ck(JSON.stringify(O.calc(st))===JSON.stringify(M.calc(st))&&JSON.stringify(O.snapshot(st))===JSON.stringify(M.snapshot(st)),"calculation and record "+k)}
 return {checks:n,activeMetalVertices:active,otherVertices:zero,maxLocalMm:maxLocal,geometryAddedTriangles:0,extraPackedBytes:0,unchangedMainKeys:8};
}
const base='docs/edu-recovery/test-only/R125/app/',old='docs/edu-recovery/candidates/R125-LCD-UNIT/',next='docs/edu-recovery/candidates/R125-MATERIAL-FINISH/';const read=p=>fs.readFileSync(p,'utf8');console.log(JSON.stringify(verify(read(old+'measurement-models.js'),read(next+'measurement-models.js'),read(base+'cgi/renderer.js'),read(base+'batch/models.js'),read(base+'r28/pbr.js'))));
