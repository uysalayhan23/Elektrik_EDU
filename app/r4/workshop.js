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

function workshopGeometry(s,t=0){
 const a=[],B=(...v)=>meshBox(a,...v),C=(...v)=>meshCylinder(a,...v);
 const grey=[.38,.46,.51],wall=[.79,.84,.85],wood=[.65,.43,.23],green=[.18,.62,.37],red=[.78,.13,.12],yellow=[.94,.67,.14],blue=[.14,.35,.62],white=[.93,.94,.91],dark=[.16,.23,.28];
 B(0,-.13,0,12,.26,9,[.55,.62,.65]);
 // Rear wall has a real 1.8 m opening x=3.0..4.8; header begins above the door.
 B(-1.5,1.65,-4.45,9,3.3,.2,wall);B(5.4,1.65,-4.45,1.2,3.3,.2,wall);B(3.9,3,-4.45,1.8,.6,.2,wall);
 B(-5.9,1.65,0,.2,3.3,9,wall);
 for(const x of [2.93,4.87])B(x,1.25,-4.28,.12,2.5,.20,green);
 B(3.9,2.67,-4.22,1.7,.24,.16,green);
 B(3.9,.012,-3.55,1.65,.024,1.75,green);
 // Exit corridor and sign are visible; no wall mesh occupies the doorway.
 for(let j=0;j<4;j++)B(3.9,.027,-.35-j*.75,.12,.026,.35,green);
 for(const x of [-3.5,-.2]){
   B(x,1,0,2.6,.18,1.4,wood);
   for(const dx of [-1.12,1.12])for(const dz of [-.52,.52])B(x+dx,.46,dz,.14,.92,.14,grey);
   B(x,1.32,-.18,.83,.48,.60,dark);B(x,1.38,.135,.55,.18,.035,[.36,.78,.71]);
   for(const k of [-.22,.22])C(x+k,1.22,.19,.04,.09,yellow,12);
 }
 // emergency equipment, ventilation and lighting
 C(-4.55,.77,-4.03,.18,.65,red);B(-4.55,1.16,-4.03,.20,.12,.20,dark);B(-4.55,1.27,-4.03,.34,.06,.09,grey);
 B(-3.5,1.58,-4.27,.82,.58,.20,white);B(-3.5,1.58,-4.15,.13,.38,.04,red);B(-3.5,1.58,-4.15,.38,.13,.04,red);
 B(-.4,2.65,-4.23,1.05,1.05,.18,grey);B(-.4,2.65,-4.10,.88,.88,.08,dark);
 for(let j=0;j<4;j++){const ang=j*Math.PI/2+(s.air?t*3:0);B(-.4+.19*Math.cos(ang),2.65+.19*Math.sin(ang),-4.03,.40,.12,.07,white,ang)}
 B(0,3.12,.1,3.5,.12,.52,s.light?[1,1,.81]:grey);
 B(3.9,.45,s.blocked?-3.0:2.7,1.15,.9,.9,s.blocked?yellow:wood);
 for(let j=0;j<3;j++)B(s.tools?-3.9+j*.30:1+j*.55,s.tools?1.13:.06,s.tools?.35:1.3,.16,.12,.5,yellow);
 if(s.cableHazard)for(let j=0;j<6;j++)B(1.5+j*.35,.045,.5,.32,.055,.11,red,0);
 if(s.damaged)B(-.2,1.63,.1,.52,.09,.34,red);
 if(s.cleanup)B(-5,0.52,2.8,.58,1.04,.58,green);
 if(s.notice)B(3,1.75,-4.18,.42,.44,.08,yellow);
 function person(x,z,col){B(x,1.13,z,.42,.72,.28,col);C(x,1.70,z,.17,.32,[.78,.55,.36]);for(const dx of [-.12,.12]){B(x+dx,.40,z,.15,.75,.18,dark);B(x+dx,.07,z+.08,.18,.14,.34,dark)}for(const dx of [-.30,.30])B(x+dx,1.08,z,.14,.65,.16,col)}
 const z=s.running?1.25+Math.sin(t*3.2)*.85:1.25+.16*Math.sin(t*.8);
 person(2.4,z,blue);if(s.supervisor)person(-4.8,2.1,green);
// R4: distinct inspection cues, not energized electrical simulations.
 if(Object.prototype.hasOwnProperty.call(s,'panelClosed')){
 B(1.65,1.68,-4.13,.95,1.15,.42,grey);
 B(1.65,1.68,-3.89,.84,1.04,.07,s.panelClosed?grey:yellow);
 B(1.65,1.85,-3.83,.18,.25,.04,s.energyOff===false?red:green);
 B(1.65,1.43,-3.83,.46,.13,.04,dark);
 B(-.2,1.15,.45,.36,.035,.35,s.inspectionCurrent?green:yellow);
 if(!s.riskReview){B(2.4,.04,1.25,1.1,.055,.9,yellow)}
 if(s.ppe){B(2.4,1.72,z+.17,.30,.095,.07,dark);B(2.4,1.72,z+.22,.25,.06,.025,[.42,.79,.88])}
 }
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
 function draw(state,view,time){if(closed||gl.isContextLost())return;const w=Math.min(1600,Math.max(320,Math.round(canvas.clientWidth*Math.min(2,window.devicePixelRatio||1)))),h=Math.round(w*.60);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.clearColor(.88,.92,.94,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);const data=new Float32Array(workshopGeometry(state,time));gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.uniform1f(uniform.yaw,view.yaw);gl.uniform1f(uniform.pitch,view.pitch);gl.uniform1f(uniform.distance,view.distance);gl.uniform1f(uniform.aspect,w/h);gl.uniform1f(uniform.illumination,state.light?1.0:.66);gl.drawArrays(gl.TRIANGLES,0,data.length/6)}
 function dispose(){if(closed)return;closed=true;gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();onStatus('3D bağlamı kayboldu; sayfayı yeniden aç. Metin ve alıştırmalar kullanılabilir.')});canvas.addEventListener('webglcontextrestored',()=>onStatus('3D bağlamı geri geldi; kaynakları yeniden kurmak için sayfayı yeniden aç.'));
 onStatus('WebGL 3D sahne oluşturuldu; görsel kabul henüz yapılmadı.');return {draw,dispose}
}
window.EDU_WORKSHOP={createWorkshop,workshopGeometry};
