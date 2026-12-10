'use strict';
const fs=require('node:fs'),path=require('node:path');
const verify=function verify(source){
 const w={devicePixelRatio:1};new Function("window",source)(w);const P=w.EDU_R28_PBR;const results={};
 function scenario(kind){let err=0,uploadFail=false,drawFail=false,uploads=0,draws=0,events={},statuses=[],frames=[];const obj=()=>({});const gl={VERTEX_SHADER:1,FRAGMENT_SHADER:2,COMPILE_STATUS:3,LINK_STATUS:4,ARRAY_BUFFER:5,DYNAMIC_DRAW:6,COLOR_BUFFER_BIT:1,DEPTH_BUFFER_BIT:2,DEPTH_TEST:7,LEQUAL:8,FLOAT:9,TRIANGLES:10,NO_ERROR:0,isContextLost:()=>false,getError(){const e=err;err=0;return e},createShader:obj,shaderSource(){},compileShader(){},getShaderParameter:()=>true,getShaderInfoLog:()=>"",deleteShader(){},createProgram:obj,attachShader(){},linkProgram(){},getProgramParameter:()=>true,getProgramInfoLog:()=>"",deleteProgram(){},createBuffer:obj,deleteBuffer(){},getUniformLocation:(p,k)=>k,getAttribLocation:(p,k)=>["pos","col","normal","mr"].indexOf(k),useProgram(){},bindBuffer(){},bufferData(){uploads++;if(uploadFail)err=0x505},viewport(){},clearColor(){},clear(){},enable(){},depthFunc(){},enableVertexAttribArray(){},vertexAttribPointer(){},uniform3fv(){},uniform1f(){},drawArrays(){draws++;if(drawFail)err=0x502}};
 const canvas={clientWidth:500,width:0,height:0,getContext:()=>gl,addEventListener(k,f){events[k]=f},removeEventListener(k){delete events[k]}};
 const mesh=[0,0,0,.5,.5,.5,1,0,0,.5,.5,.5,0,1,0,.5,.5,.5];mesh.normals=[0,0,1,0,0,1,0,0,1];const r=P.create(canvas,x=>statuses.push(x),()=>mesh,()=>({target:0}),f=>frames.push(f));const v={...P.presets.iso,distance:6};const ck=(x,m)=>{if(!x)throw Error(m)};
 ck(r.draw({a:1},v)?.width===500,"initial");
 if(kind==="normal"){ck(r.draw({a:1},{...v,distance:7})&&uploads===1&&draws===2,"camera cache");return}
 if(kind==="upload"){uploadFail=true;const f=r.draw({a:2},v);ck(f===null&&draws===1&&statuses.at(-1).includes("505"),"upload failure reported as frame");uploadFail=false;ck(r.draw({a:2},v)&&uploads===3&&draws===2&&statuses.at(-1).includes("yeniden"),"upload retry");return}
 if(kind==="draw"){drawFail=true;ck(r.draw({a:1},v)===null&&statuses.at(-1).includes("502"),"draw failure reported as frame");drawFail=false;ck(r.draw({a:1},v)&&uploads===2&&statuses.at(-1).includes("yeniden"),"draw retry");return}
 if(kind==="persistent"){uploadFail=true;ck(r.draw({a:2},v)===null&&r.draw({a:2},v)===null&&uploads===3&&draws===1,"failed cache committed");return}
 if(kind==="restore"){events.webglcontextlost({preventDefault(){}});uploadFail=true;events.webglcontextrestored();ck(frames.at(-1)===null&&draws===1,"restore false frame");uploadFail=false;ck(r.draw({a:1},v)&&uploads===3,"restore retry");return}
 }
 for(const k of ["normal","upload","draw","persistent","restore"]){try{scenario(k);results[k]="PASS"}catch(e){results[k]="FAIL: "+e.message}}return results
};
const results=verify(fs.readFileSync(path.join(__dirname,'pbr.js'),'utf8'));console.log(JSON.stringify(results,null,2));if(Object.values(results).some(x=>x!=='PASS'))process.exitCode=1;
