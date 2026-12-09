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

function riskGeometry(s,t=0){
 const a=[],B=(...v)=>meshBox(a,...v),C=(...v)=>meshCylinder(a,...v);
 const dark=[.19,.26,.31],grey=[.55,.64,.69],gold=[.95,.68,.13],red=[.8,.22,.12],blue=[.22,.52,.77],green=[.22,.69,.44],white=[.93,.95,.96],wood=[.60,.43,.27];
 B(0,-.18,0,10,.36,7,grey);B(0,.75,0,6,.18,3,wood);
 for(const x of [-2.7,2.7])for(const z of [-1.25,1.25])B(x,.32,z,.18,.68,.18,dark);
 const color=s.reviewed?green:gold;
 function warning(x,y,z){B(x,y,z,.65,.65,.08,color,Math.PI/4);B(x,y,z+.06,.09,.29,.04,dark);B(x,y-.2,z+.06,.09,.09,.04,dark)}
 function cabinet(){B(0,1.6,-.35,2,1.55,1,dark);B(0,1.6,.18,1.85,1.4,.08,grey);B(.65,1.6,.26,.12,.38,.08,dark)}
 const k=s.risk;
 if(k==="fire"){cabinet();for(let j=0;j<5;j++)B(-.65+j*.32,2.12,.26,.18,.13,.04,[.96,.32+.12*(1+Math.sin(t*2+j)),.09]);warning(1.55,1.5,.4)}
 else if(k==="shock"){for(let j=0;j<13;j++)B(-2.1+j*.34,1.02,.1,.35,.19,.22,j===6?gold:blue);warning(0,1.65,.1)}
 else if(k==="explosion"){C(0,1.42,0,.55,1.16,grey);C(0,2.03,0,.23,.13,dark);warning(0,1.55,.60)}
 else if(k==="mechanical"){B(0,1,0,3.8,.25,1.4,grey);for(const x of [-1.55,1.55])B(x,1.5,0,.5,.75,.7,dark);for(let i=0;i<6;i++){const ang=i*Math.PI/3+t*2;B(.08,1.53,.03,.18,.78,.13,blue,ang)}for(const x of [-2,2])B(x,1.65,.82,.09,1.4,.09,gold);B(0,2.32,.82,4,.09,.09,gold);warning(1.4,1.85,.95)}
 else if(k==="fumes"){B(-.7,1.05,.2,.95,.28,.6,green);B(.6,1.15,.1,.9,.12,.12,dark,-.15);B(0,2.65,-.1,2.5,.22,1.4,grey);for(let j=0;j<5;j++){const y=1.4+((t*.5+j*.24)%1.05);C(.1+.18*Math.sin(t+j),y,.1,.10,.11,grey,10)}warning(1.6,1.65,.6)}
 else if(k==="chemical"){C(-.8,1.38,0,.37,1,white);C(-.8,1.93,0,.25,.15,blue);B(-.8,1.35,.38,.3,.3,.04,gold);B(.8,.86,.35,1.2,.035,.7,blue);warning(1.6,1.48,.6)}
 else if(k==="fall"){B(0,.02,2.3,3,.04,1.2,blue);for(let i=0;i<12;i++)B(-2+i*.36,.07,1.95+Math.sin(i*.5)*.22,.37,.08,.10,red);warning(0,.65,2.7)}
 else if(k==="fault"){cabinet();B(0,1.9,.25,.85,.18,.04,red);B(0,.87,1,.55,.035,.55,gold);warning(1.55,1.5,.4)}
 else if(k==="disaster"){for(const x of [-1.6,1.6])for(const z of [-.6,.6])B(x,1.75,z,.13,2,.13,dark);for(const y of [1,1.7,2.4])B(0,y,0,3.4,.15,1.4,grey);for(const x of [-.85,.85])B(x,2.65,0,.65,.35,.6,wood);for(const x of [-1.6,1.6])B(x,2.4,.65,.18,.75,.13,gold);warning(2.2,1.5,.6)}
 else if(k==="arc"){cabinet();warning(0,1.65,.32);B(0,.85,1.3,3.1,.04,.22,gold)}
 else if(k==="direction"){for(const z of [-.6,.6])B(0,1.0,z,4.7,.14,.3,grey);const ac=Math.sin(t*2);for(let i=0;i<5;i++){const x=-1.8+i*.9;B(x,1.25,-.6,.55,.14,.17,blue);B(x+.29,1.36,-.6,.24,.24,.17,blue,Math.PI/4);const sign=ac>=0?1:-1;B(x,1.25,.6,.55,.14,.17,gold);B(x+sign*.29,1.36,.6,.24,.24,.17,gold,Math.PI/4)}}
 else{for(const x of [-1.4,0,1.4])warning(x,1.55,0)}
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
 function draw(state,view,time){if(closed||gl.isContextLost())return;const w=Math.min(1600,Math.max(320,Math.round(canvas.clientWidth*Math.min(2,window.devicePixelRatio||1)))),h=Math.round(w*.60);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.clearColor(.88,.92,.94,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);const data=new Float32Array(riskGeometry(state,time));gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.uniform1f(uniform.yaw,view.yaw);gl.uniform1f(uniform.pitch,view.pitch);gl.uniform1f(uniform.distance,view.distance);gl.uniform1f(uniform.aspect,w/h);gl.uniform1f(uniform.illumination,1.0);gl.drawArrays(gl.TRIANGLES,0,data.length/6)}
 function dispose(){if(closed)return;closed=true;gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();onStatus('3D bağlamı kayboldu; sayfayı yeniden aç. Metin ve alıştırmalar kullanılabilir.')});canvas.addEventListener('webglcontextrestored',()=>onStatus('3D bağlamı geri geldi; kaynakları yeniden kurmak için sayfayı yeniden aç.'));
 onStatus('WebGL 3D sahne oluşturuldu; görsel kabul henüz yapılmadı.');return {draw,dispose}
}
window.EDU_R5_3D={createWorkshop,riskGeometry};
