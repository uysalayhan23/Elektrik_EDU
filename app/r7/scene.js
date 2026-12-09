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

function preventionGeometry(s,t=0){
 const a=[],B=(...v)=>meshBox(a,...v),C=(...v)=>meshCylinder(a,...v);
 const red=[.78,.15,.13],green=[.19,.61,.35],amber=[.92,.65,.14],grey=[.48,.58,.63],wall=[.84,.89,.90],dark=[.15,.23,.28],white=[.95,.96,.96],blue=[.16,.40,.68],wood=[.62,.43,.25];
 if(s.mode!=="room"){
  B(0,-.1,0,8,.2,6,grey);
  C(0,1.30,0,.66,2.60,red,40);C(0,2.60,0,.51,.22,red,40);C(0,2.79,0,.21,.21,dark,32);
  B(0,2.99,0,.54,.23,.40,dark);B(.42,3.07,0,.95,.13,.32,dark);
  const k=["seal","pin","lever","sweep"].indexOf(s.mode),progress=Math.max(0,Math.min(1,t/1.8));
  B(.40,3.30-(k===2?.13*progress:0),0,.92,.11,.32,dark,k===2?-.13*progress:0);
  if(k<=1){B(-.12-(k===1?.9*progress:0),3.10,.26,.76,.08,.09,grey);C(-.49-(k===1?.9*progress:0),3.10,.26,.13,.08,grey,24)}
  if(k===0)B(-.48-.35*progress,2.94,.29,.13,.25,.09,amber);
  B(0,1.54,.655,.78,.72,.035,white);B(0,1.74,.68,.52,.12,.035,dark);B(0,1.46,.68,.48,.07,.035,grey);
  const ang=k===3?.48*Math.sin(t*2):0;const pts=[];for(let j=0;j<=18;j++){const u=j/18;pts.push([.15+1.8*u,2.79-1.9*u+.4*Math.sin(Math.PI*u),.08+Math.sin(ang)*u*1.7]);}
  for(let j=0;j<pts.length;j++){const [x,y,z]=pts[j];C(x,y,z,.095,.18,dark,12)}
  const end=pts.at(-1);B(end[0]+.23,end[1],end[2],.44,.18,.19,dark,0);
  // A separate marker identifies the current part; no flame, pressure or discharge simulation.
  const marks=[[-.7,3.5,.35],[-.4,3.5,.35],[.55,3.67,.35],[2.15,1.18,.4]];
  if(k>=0){const [x,y,z]=marks[k];B(x,y+.22+.08*Math.sin(t*3),z,.24,.24,.16,amber,Math.PI/4)}
  return a;
 }
 B(0,-.13,0,12,.26,9,grey);B(-1.5,1.65,-4.45,9,3.3,.18,wall);B(5.4,1.65,-4.45,1.2,3.3,.18,wall);B(3.9,3,-4.45,1.8,.6,.18,wall);
 B(-5.9,1.65,0,.18,3.3,9,wall);
 for(const x of [2.94,4.86])B(x,1.25,-4.3,.12,2.5,.18,green);
 B(3.9,2.67,-4.22,1.7,.24,.16,green);
 for(let j=0;j<6;j++)B(3.9,.03,-3.7+j*.64,.12,.03,.35,green);
 for(const x of [-3.4,.15]){
  B(x,1,0,2.7,.16,1.45,wood);
  for(const dx of [-1.16,1.16])for(const dz of [-.55,.55])B(x+dx,.46,dz,.15,.92,.15,dark);
 }
 B(-3.4,1.38,-.15,.95,.58,.55,dark);B(-3.4,1.48,.14,.65,.22,.04,s.device?green:red);
 for(let j=0;j<4;j++){const x=s.tidy?-.7+j*.4:-.9+j*.59;const z=s.tidy?.1:.9+j*.13;B(x,s.tidy?1.14:.08,z,.17,.13,.5,j===2&&!s.tool?red:amber)}
 if(!s.tool)B(.15,1.16,-.35,.75,.16,.17,red);else B(.15,1.16,-.35,.56,.12,.13,green);
 C(-4.9,.84,-3.89,.20,.9,red,32);B(-4.9,1.36,-3.89,.30,.12,.15,dark);
 B(-4.05,1.67,-4.18,.85,.65,.22,white);B(-4.05,1.67,-4.04,.15,.43,.04,red);B(-4.05,1.67,-4.04,.43,.15,.04,red);
 if(!s.fire)B(-4.9,.53,-3.19,.9,1.06,.80,wood);if(!s.aid)B(-4.05,.9,-3.30,.85,1.8,.7,wood);
 if(!s.path)B(3.9,.55,.15,1.4,1.1,1.1,wood);if(!s.exit)B(3.9,.48,-3.55,1.4,.96,1.0,wood);
 B(-1.9,2.2,-4.23,.72,.72,.1,s.sign?amber:grey,Math.PI/4);if(s.sign){B(-1.9,2.25,-4.16,.1,.31,.04,dark);B(-1.9,2.01,-4.16,.1,.1,.04,dark)}
 B(.40,2.00,-4.23,1.22,.82,.12,s.plan?white:grey);
 if(s.plan){for(let j=0;j<3;j++)B(.40,2.23-j*.23,-4.14,.84,.045,.035,green);B(.12,1.95,-4.12,.075,.50,.035,blue)}
 const z=1.82;B(1.55,1.13,z,.43,.75,.29,blue);C(1.55,1.73,z,.17,.32,[.78,.57,.40],24);
 for(const dx of [-.13,.13])B(1.55+dx,.40,z,.17,.8,.20,dark);
 for(const dx of [-.31,.31])B(1.55+dx,1.10,z,.14,.67,.16,blue);
 if(s.ppe){B(1.55,1.76,z+.16,.31,.09,.075,dark);B(1.55,1.76,z+.205,.25,.06,.035,[.43,.80,.88])}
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
 function draw(state,view,time){if(closed||gl.isContextLost())return;const w=Math.min(1600,Math.max(320,Math.round(canvas.clientWidth*Math.min(2,window.devicePixelRatio||1)))),h=Math.round(w*.60);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.clearColor(.88,.92,.94,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);const data=new Float32Array(preventionGeometry(state,time));gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.uniform1f(uniform.yaw,view.yaw);gl.uniform1f(uniform.pitch,view.pitch);gl.uniform1f(uniform.distance,view.distance);gl.uniform1f(uniform.aspect,w/h);gl.uniform1f(uniform.illumination,1.0);gl.drawArrays(gl.TRIANGLES,0,data.length/6)}
 function dispose(){if(closed)return;closed=true;gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();onStatus('3D bağlamı kayboldu; sayfayı yeniden aç. Metin ve alıştırmalar kullanılabilir.')});canvas.addEventListener('webglcontextrestored',()=>onStatus('3D bağlamı geri geldi; kaynakları yeniden kurmak için sayfayı yeniden aç.'));
 onStatus('WebGL 3D sahne oluşturuldu; görsel kabul henüz yapılmadı.');return {draw,dispose}
}
window.EDU_R7_3D={createWorkshop,preventionGeometry};
