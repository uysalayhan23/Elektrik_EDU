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

function aidGeometry(s,t=0){
 const a=[],B=(...v)=>meshBox(a,...v),C=(...v)=>meshCylinder(a,...v),grey=[.49,.58,.63],dark=[.18,.26,.30],white=[.92,.94,.95],red=[.81,.18,.16],green=[.21,.66,.44],amber=[.97,.69,.18],blue=[.19,.43,.72],skin=[.78,.56,.39];
 B(0,-.13,0,10,.26,7,grey);B(0,1.6,-3.45,10,3.2,.15,white);B(-2.7,1.2,-2.9,1.5,1.6,.55,dark);B(-2.7,1.2,-2.58,1.35,1.45,.08,grey);B(-2.7,1.65,-2.5,.22,.22,.05,amber);
 for(let i=0;i<12;i++)B(-2.5+i*.42,.025,-.9,.35,.035,.13,amber);
 function person(x,z,col){B(x,1.12,z,.45,.78,.31,col);C(x,1.72,z,.18,.32,skin);for(const dx of [-.13,.13])B(x+dx,.39,z,.17,.78,.2,dark);for(const dx of [-.31,.31])B(x+dx,1.10,z,.15,.65,.18,col)}
 person(3.1,1.85,blue);person(3.8,-.25,green);
 B(-1.2,.19,-1.85,1.05,.28,.43,blue);C(-1.85,.19,-1.85,.19,.30,skin);for(const z of [-2.01,-1.69])B(-.24,.13,z,.79,.19,.16,dark);
 // The student remains outside the symbolic hazard region, regardless of answer.
 if(s.step==="secure"||s.step==="power"){for(let j=0;j<4;j++)B(-3.7+j*.95,.04,-.4,.68,.06,.08,amber);B(1.2,.85,-.7,.14,1.7,.14,amber);B(1.2,1.7,-.7,.55,.55,.08,amber,Math.PI/4)}
 if(s.step==="power"){B(-2.7,1.22,-2.49,.62,.42,.05,amber);B(-2.7,1.22,-2.44,.09,.29,.035,dark);B(-2.7,1.02,-2.44,.09,.09,.035,dark);B(-2.7,2.17,-2.5,.8,.18,.07,amber)}
 if(s.step==="call"){B(1.9,1.25,1.7,.68,1.05,.13,dark);B(1.9,1.25,1.78,.56,.82,.04,white);for(let j=0;j<3;j++)B(1.72+j*.18,1.45,1.81,.10,.19,.025,red);for(let j=0;j<3;j++)B(1.9,1.19-j*.13,1.81,.42,.065,.025,blue)}
 if(s.step==="check"||s.step==="support"){B(.5,.92,-2.8,1.3,.18,.7,grey);B(.5,1.37,-2.8,1.1,.7,.17,dark);B(.5,1.37,-2.69,.88,.51,.035,white);for(let j=0;j<5;j++)B(.14+j*.18,1.35,-2.66,.11,.07,.025,j===Math.floor(t*2)%5?green:grey);if(s.step==="support"){B(2.1,.6,-2.7,.62,.55,.38,red);B(2.1,.6,-2.48,.12,.36,.04,white);B(2.1,.6,-2.48,.36,.12,.04,white)}}
 if(s.step==="burn"){B(1.7,.75,.15,1.7,.17,1.2,grey);B(1.7,.88,.15,.9,.09,.64,white);B(2.3,1.17,.15,.23,.4,.23,blue);B(2.3,1.17,.29,.37,.08,.05,red,Math.PI/4)}
 B(3.1,2.3,1.85,.43,.27,.08,s.reviewed?green:amber);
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
 function draw(state,view,time){if(closed||gl.isContextLost())return;const w=Math.min(1600,Math.max(320,Math.round(canvas.clientWidth*Math.min(2,window.devicePixelRatio||1)))),h=Math.round(w*.60);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.clearColor(.88,.92,.94,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);const data=new Float32Array(aidGeometry(state,time));gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.uniform1f(uniform.yaw,view.yaw);gl.uniform1f(uniform.pitch,view.pitch);gl.uniform1f(uniform.distance,view.distance);gl.uniform1f(uniform.aspect,w/h);gl.uniform1f(uniform.illumination,1.0);gl.drawArrays(gl.TRIANGLES,0,data.length/6)}
 function dispose(){if(closed)return;closed=true;gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();onStatus('3D bağlamı kayboldu; sayfayı yeniden aç. Metin ve alıştırmalar kullanılabilir.')});canvas.addEventListener('webglcontextrestored',()=>onStatus('3D bağlamı geri geldi; kaynakları yeniden kurmak için sayfayı yeniden aç.'));
 onStatus('WebGL 3D sahne oluşturuldu; görsel kabul henüz yapılmadı.');return {draw,dispose}
}
window.EDU_R6_3D={createWorkshop,aidGeometry};
