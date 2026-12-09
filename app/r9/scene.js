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
function ppeGeometry(s,t=0){
 const a=[],grey=[.55,.64,.69],dark=[.16,.23,.29],blue=[.22,.45,.68],gold=[.96,.68,.15],orange=[.96,.36,.10],white=[.92,.94,.95],lens=[.53,.79,.85],silver=[.76,.81,.84],B=(...v)=>meshBox(a,...v),E=(...v)=>ellipsoid(a,...v);
 const d=s.exploded?.55:0,k=s.gear;
 meshCylinder(a,0,.04,0,2.3,.12,grey,40);
 if(k==="eye"){for(const x of [-.68,.68]){E(x,1.55,.12,.72,.43,.14,dark);E(x,1.55,.23+d,.61,.33,.1,lens);B(x*1.85,1.55,-.45,.11,.13,1.45,dark)}B(0,1.57,.18,.35,.14,.16,dark)}
 else if(k==="resp"){E(0,1.55,0,.96,.67,.44,white);E(0,1.55,.36+d,.53,.4,.22,grey);for(const x of [-.77,.77]){E(x,1.48,.38+d,.34,.31,.24,dark);for(let j=0;j<4;j++)B(x,1.30+j*.12,.62+d,.42,.04,.04,silver)}E(0,1.83,-.33,.83,.12,.52,dark)}
 else if(k==="hand"){E(0,1.40,0,.52,.62,.18,orange);B(0,.73-d,0,.94,.74,.34,orange);for(let i=0;i<4;i++){const x=-.38+i*.25;E(x,2.03+(i===1?.12:0),0,.13,.53,.14,orange)}E(-.62,1.55,0,.16,.39,.15,orange,.58);B(0,.75-d,-.19,.62,.14,.04,white)}
 else if(k==="foot"){E(0,.76,.27,.63,.46,.97,dark);E(0,1.3,-.39,.57,.88,.52,blue);B(0,.39-d*.35,.18,1.23,.23,1.99,dark);E(0,.76,1.03+d,.57,.35,.32,silver);for(let j=0;j<5;j++)B(0,1.12+j*.10,.33,.57,.05,.08,white)}
 else if(k==="body"||k==="vest"){const col=k==="body"?blue:orange;B(0,1.52,0,1.45,1.95,.40,col);B(0,1.52,.23+d,.07,1.90,.04,dark);for(const x of [-.43,.43]){B(x,1.38,.24+d,.40,.40,.08,k==="body"?dark:col);if(k==="vest")B(x,1.53,.28+d,.15,1.88,.04,silver)}if(k==="body"){for(const x of [-.93,.93])E(x+Math.sign(x)*d,1.59,0,.25,.85,.23,blue,x>0?.32:-.32);B(0,2.46,.03,.58,.17,.44,dark)}else for(const y of [.94,1.16])B(0,y,.29+d,1.44,.13,.04,silver)}
 else if(k==="ear"){for(let j=0;j<=20;j++){const u=Math.PI*j/20;E(1.08*Math.cos(u),1.49+1.04*Math.sin(u),0,.14,.14,.18,dark)}for(const x of [-1.02,1.02]){E(x,1.35,0,.25,.46,.34,gold);E(x*.76,1.35,d,.15,.38,.27,dark)}}
 else if(k==="head"){E(0,1.61,0,1.02,.75,.91,gold);E(0,1.18,.12,1.21,.11,1.12,gold);for(let j=0;j<12;j++){const u=2*Math.PI*j/12;E(.73*Math.cos(u),.98-d,.62*Math.sin(u),.16,.10,.16,dark)}B(0,2.28,0,.16,.12,1.04,gold)}
 else E(0,1.4,0,.6,.6,.6,grey);
 if(s.marker)E(1.75,1.55+.10*Math.sin(t*3),.65,.12,.12,.12,gold);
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
 function draw(state,view,time){if(closed||gl.isContextLost())return;const w=Math.min(1600,Math.max(320,Math.round(canvas.clientWidth*Math.min(2,window.devicePixelRatio||1)))),h=Math.round(w*.60);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.clearColor(.88,.92,.94,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);const data=new Float32Array(ppeGeometry(state,time));gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.uniform1f(uniform.yaw,view.yaw);gl.uniform1f(uniform.pitch,view.pitch);gl.uniform1f(uniform.distance,view.distance);gl.uniform1f(uniform.aspect,w/h);gl.uniform1f(uniform.illumination,1.0);gl.drawArrays(gl.TRIANGLES,0,data.length/6)}
 function dispose(){if(closed)return;closed=true;gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();onStatus('3D bağlamı kayboldu; sayfayı yeniden aç. Metin ve alıştırmalar kullanılabilir.')});canvas.addEventListener('webglcontextrestored',()=>onStatus('3D bağlamı geri geldi; kaynakları yeniden kurmak için sayfayı yeniden aç.'));
 onStatus('WebGL 3D sahne oluşturuldu; görsel kabul henüz yapılmadı.');return {draw,dispose}
}
window.EDU_R9_3D={createWorkshop,ppeGeometry};
