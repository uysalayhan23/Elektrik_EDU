'use strict';
function meshBox(out,x,y,z,w,h,d,color,angle=0){
 const points=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
 const faces=[[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]];
 const c=Math.cos(angle),s=Math.sin(angle);
 const p=points.map(([a,b,k])=>[x+a*w/2*c-b*h/2*s,y+a*w/2*s+b*h/2*c,z+k*d/2]);
 for(const f of faces){const a=p[f[0]],b=p[f[1]],q=p[f[2]],u=b.map((v,j)=>v-a[j]),v=q.map((v,j)=>v-a[j]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n)||1;const light=.50+.48*Math.max(0,(n[0]*.35+n[1]*.85+n[2]*.38)/len);for(const k of [f[0],f[1],f[2],f[0],f[2],f[3]])out.push(...p[k],...color.map(v=>v*light))}
}

function meshCylinder(out,x,y,z,r,h,color,segments=24){
 for(let i=0;i<segments;i++){const a=i*2*Math.PI/segments,b=(i+1)*2*Math.PI/segments;const p=[x+r*Math.cos(a),y-h/2,z+r*Math.sin(a)],q=[x+r*Math.cos(b),y-h/2,z+r*Math.sin(b)],u=[p[0],y+h/2,p[2]],v=[q[0],y+h/2,q[2]];const shade=.58+.38*Math.max(0,Math.cos((a+b)/2)*.5+Math.sin((a+b)/2)*.75);for(const k of [p,q,v,p,v,u])out.push(...k,...color.map(c=>c*shade));for(const k of [[x,y+h/2,z],u,v,[x,y-h/2,z],q,p])out.push(...k,...color.map(c=>c*.95))}
}

function ellipsoid(a,x,y,z,rx,ry,rz,col,tilt=0){
 const c=Math.cos(tilt),s=Math.sin(tilt),n=24,m=14;
 function p(i,j){const u=i*2*Math.PI/n,v=j*Math.PI/m,xx=rx*Math.sin(v)*Math.cos(u),yy=ry*Math.cos(v),zz=rz*Math.sin(v)*Math.sin(u);const nx=Math.sin(v)*Math.cos(u),ny=Math.cos(v),nz=Math.sin(v)*Math.sin(u),light=.53+.43*Math.max(0,.35*(nx*c-ny*s)+.8*(nx*s+ny*c)+.45*nz);return [x+xx*c-yy*s,y+xx*s+yy*c,z+zz,...col.map(k=>k*light)]}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=p(i,j),B=p(i+1,j),C=p(i+1,j+1),D=p(i,j+1);a.push(...A,...B,...C,...A,...C,...D)}
}
function bodyGeometry(state,t=0){
 const a=[],blue=[.26,.49,.69],skin=[.79,.65,.51],dark=[.21,.30,.38],highlight=[1,.56,.09],muted=[.62,.69,.73];
 const E=(id,x,y,z,rx,ry,rz,col,angle=0)=>ellipsoid(a,x,y,z,rx,ry,rz,state.region===id?highlight:col,angle);
 meshCylinder(a,0,.02,0,1.65,.12,muted,48);
 E("head",0,4.95,0,.37,.45,.34,skin);
 E("face",0,4.89,.235,.28,.29,.17,skin);
 E("neck",0,4.45,0,.17,.24,.17,skin);
 E("chest",0,3.83,0,.64,.70,.36,blue);
 E("abdomen",0,3.10,0,.47,.45,.30,blue);
 E("pelvis",0,2.71,0,.52,.34,.32,dark);
 for(const d of [-1,1]){
 E("arm",d*.78,3.91,0,.19,.46,.19,blue,d*.25);
 E("arm",d*.96,3.15,0,.16,.41,.16,blue,d*.13);
 E("hand",d*1.04,2.69,.02,.15,.24,.10,skin,d*.10);
 E("leg",d*.28,2.04,0,.24,.65,.25,dark,d*.025);
 E("leg",d*.31,1.02,0,.18,.52,.20,dark);
 E("foot",d*.31,.26,.17,.22,.19,.40,blue);
 }
 if(state.region){const targets={head:[0,5.46,0],face:[0,4.9,.65],chest:[0,3.85,.62],arm:[1.36,3.6,0],hand:[1.42,2.69,0],leg:[.75,1.5,0],foot:[.74,.3,.45]};const [x,y,z]=targets[state.region]||[0,5.55,0];const r=.13+.025*Math.sin(t*3);ellipsoid(a,x,y,z,r,r,r,highlight);}
 return a;
}
function createWorkshop(canvas,onStatus){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:true,depth:true});
 if(!gl){onStatus('WebGL kullanılamıyor. Metin ve alıştırmalar çalışır; 3D kabulü eksik.');return null}
 function shader(type,source){const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
 let vs,fs,program,buffer;
 try{
 vs=shader(gl.VERTEX_SHADER,'attribute vec3 pos; attribute vec3 col; uniform float yaw; uniform float pitch; uniform float distance; uniform float aspect; uniform float illumination; varying vec3 color; void main(){float c=cos(yaw),s=sin(yaw); vec3 p=vec3(c*pos.x+s*pos.z,pos.y-1.15,-s*pos.x+c*pos.z); float cp=cos(pitch),sp=sin(pitch); float y=cp*p.y+sp*p.z; float z=distance+sp*p.y-cp*p.z; gl_Position=vec4(1.85*p.x/aspect,1.85*y,1.004008*z-0.400802,z); color=col*illumination;}');
 fs=shader(gl.FRAGMENT_SHADER,'precision mediump float; varying vec3 color; void main(){gl_FragColor=vec4(color,1.0);}');
 program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 buffer=gl.createBuffer();gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 const pos=gl.getAttribLocation(program,'pos'),col=gl.getAttribLocation(program,'col');gl.enableVertexAttribArray(pos);gl.enableVertexAttribArray(col);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(col,3,gl.FLOAT,false,24,12);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 }catch(e){if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);onStatus('3D başlatma hatası: '+e.message);return null}
 const uniform=Object.fromEntries(['yaw','pitch','distance','aspect','illumination'].map(k=>[k,gl.getUniformLocation(program,k)]));
 let closed=false;
 function draw(state,view,time){if(closed||gl.isContextLost())return;const w=Math.min(1600,Math.max(320,Math.round(canvas.clientWidth*Math.min(2,window.devicePixelRatio||1)))),h=Math.round(w*.60);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.clearColor(.88,.92,.94,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);const data=new Float32Array(bodyGeometry(state,time));gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.uniform1f(uniform.yaw,view.yaw);gl.uniform1f(uniform.pitch,view.pitch);gl.uniform1f(uniform.distance,view.distance);gl.uniform1f(uniform.aspect,w/h);gl.uniform1f(uniform.illumination,1.0);gl.drawArrays(gl.TRIANGLES,0,data.length/6)}
 function dispose(){if(closed)return;closed=true;gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();onStatus('3D bağlamı kayboldu; sayfayı yeniden aç. Metin ve alıştırmalar kullanılabilir.')});canvas.addEventListener('webglcontextrestored',()=>onStatus('3D bağlamı geri geldi; kaynakları yeniden kurmak için sayfayı yeniden aç.'));
 onStatus('WebGL 3D sahne oluşturuldu; görsel kabul henüz yapılmadı.');return {draw,dispose}
}
window.EDU_R8_3D={createWorkshop,bodyGeometry};
