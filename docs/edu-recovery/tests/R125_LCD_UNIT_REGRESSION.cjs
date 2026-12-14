const fs=require('node:fs');
function verify(old,model,cgi,batch,pbr){
 const setup=s=>{const w={};for(const x of [cgi,batch,pbr,s])new Function("window",x)(w);return w};
 const A=setup(old),B=setup(model),O=A.EDU_MEASURE_MODEL,M=B.EDU_MEASURE_MODEL,P=B.EDU_R28_PBR;
 let n=0;const ck=(v,k)=>{n++;if(!v)throw Error(k)};
 const s={...M.initial("energy"),enabled:true},valid=[s,M.step(s,10),{...s,energy:.013},{...s,energy:9900}];
 const glyphs=[['10000','10000','10010','10100','11000','10100','10010'],['10001','10001','10001','10101','10101','10101','01010'],['10000','10000','10110','11001','10001','10001','10001']];
 const pixels=glyphs.flat().join("").split("1").length-1,extra=pixels*36;
 const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);let label=null;
 for(const st of valid){const a=O.energyReferenceGeometry(st),b=M.energyReferenceGeometry(st);
 ck(b.length===a.length+extra,"exact glyph vertex count");ck(same(a,b.slice(0,a.length)),"prior geometry prefix unchanged");ck(same(a.normals,b.normals.slice(0,a.normals.length)),"normals prefix");ck(same(a.material,b.material.slice(0,a.material.length)),"materials prefix");const g=b.slice(a.length);ck(label===null||same(g,label),"fixed label independent of reading");label=g;ck(P.pack(b,true).every(Number.isFinite),"finite PBR buffer");
 const ext=[0,1,2].map(axis=>{let min=Infinity,max=-Infinity;for(let i=axis;i<b.length;i+=6){min=Math.min(min,b[i]);max=Math.max(max,b[i])}return (max-min)*20});ck(ext.every((v,i)=>Math.abs(v-[18,64,118][i])<1e-8),"18 x 64 x 118 envelope");}
 let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity,plane=true;for(let i=0;i<label.length;i+=6){minX=Math.min(minX,label[i]);maxX=Math.max(maxX,label[i]);minZ=Math.min(minZ,label[i+2]);maxZ=Math.max(maxZ,label[i+2]);plane&&=label[i+1]===3.1;}ck(plane,"unit plane above LCD");ck(minX>=-.29&&maxX<-.12&&minZ>-.76&&maxZ<.48,"legend contained and clear of digits");
 for(const k of ["volt","amp","units","freq","watt","cos","clamp","energy"])for(const enabled of [false,true]){const st={...M.initial(k),enabled};const x=O.geometry(st),y=M.geometry(st);ck(same(x,y)&&same(x.normals,y.normals)&&same(x.material,y.material),"main mesh "+k);ck(JSON.stringify(O.calc(st))===JSON.stringify(M.calc(st)),"engineering "+k);ck(JSON.stringify(O.snapshot(st))===JSON.stringify(M.snapshot(st)),"snapshot "+k)}
 for(const bad of [{...s,energy:1000000},{...s,energy:NaN},{...s,connection:"unknown"},null]){let oldReject=false,newReject=false;try{O.energyReferenceReading(bad)}catch(e){oldReject=e.message==="Geçersiz sayaç durumu"}try{M.energyStudy(bad)}catch(e){newReject=e.message==="Geçersiz sayaç durumu"}ck(oldReject&&newReject,"strict engineering validation preserved");ck(M.energyReferenceReading(bad)==="--","invalid display fallback");const b=M.energyReferenceGeometry(bad);ck(P.pack(b,true).every(Number.isFinite),"invalid mesh finite");ck(same(b.slice(-extra),label),"invalid retains unit");}
 let mx=0,my=0;for(let i=0;i<label.length;i+=6){const q=P.project(label.slice(i,i+3),{...P.presets.top,yaw:Math.PI/2,distance:4.2},5/3,1.6);mx=Math.max(mx,Math.abs(q[0]));my=Math.max(my,Math.abs(q[1]))}ck(mx<1&&my<1,"legend inside macro camera");
 return {checks:n,unitPixels:pixels,addedTriangles:extra/18,labelBounds:{minX,maxX,minZ,maxZ},unchangedMainKeys:8,validPrefix:true,invalidDisplayPitchFixed:true,macro:{mx,my}};
}
const base='docs/edu-recovery/test-only/R125/app/',old='docs/edu-recovery/candidates/R125-PHOTO-REFERENCE/',next='docs/edu-recovery/candidates/R125-LCD-UNIT/';const read=p=>fs.readFileSync(p,'utf8');console.log(JSON.stringify(verify(read(old+'measurement-models.js'),read(next+'measurement-models.js'),read(base+'cgi/renderer.js'),read(base+'batch/models.js'),read(base+'r28/pbr.js'))));
