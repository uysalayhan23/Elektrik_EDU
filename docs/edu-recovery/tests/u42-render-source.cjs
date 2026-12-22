const fs=require('fs'),vm=require('vm'),path=require('path');const root=path.resolve(__dirname,'../../..');const c={window:{}};vm.createContext(c);
for(const p of ['app/cgi/renderer.js','app/batch/models.js','app/r28/pbr.js'])vm.runInContext(fs.readFileSync(path.join(root,p),'utf8'),c);
const M=c.window.EDU_BATCH_MODEL,P=c.window.EDU_R28_PBR;
const dir=process.argv[2];if(!dir)throw Error('Supply output directory');fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(dir+'/vertex.glsl',P.vertex);fs.writeFileSync(dir+'/fragment.glsl',P.fragment);
for(const key of ['quantities','meters','terms']){
 const s={key,kind:'electric',mode:'single',enabled:true,voltage:12,resistance:24,range:20,resolution:.01},v={...P.presets.iso,distance:key==='meters'?7.4:6.8},data=P.pack(M.geometry(s),true);
 fs.writeFileSync(dir+'/'+key+'.bin',Buffer.from(data.buffer));fs.writeFileSync(dir+'/'+key+'.json',JSON.stringify({axes:P.basis(v.yaw,v.pitch),distance:v.distance,count:data.length/15}));fs.writeFileSync(dir+'/'+key+'.svg',M.schematic(s));
}
