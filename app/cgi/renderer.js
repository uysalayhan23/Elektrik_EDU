'use strict';
(function(){
function unit(v){const l=Math.hypot(...v)||1;return v.map(x=>x/l)}
function put(out,p,c,n){out.push(...p,...c);(out.normals||(out.normals=[])).push(...n)}
function box(out,x,y,z,w,h,d,color,angle=0){
 const half=[w/2,h/2,d/2],r=Math.min(.055,Math.min(...half)*.18),c=Math.cos(angle),s=Math.sin(angle);
 const axes=half.map(h=>[-h,-h+r,h-r,h]);
 function v(q){const inner=q.map((p,i)=>Math.max(-half[i]+r,Math.min(half[i]-r,p))),n=unit(q.map((p,i)=>p-inner[i])),p=inner.map((k,i)=>k+r*n[i]);return [[x+p[0]*c-p[1]*s,y+p[0]*s+p[1]*c,z+p[2]],[n[0]*c-n[1]*s,n[0]*s+n[1]*c,n[2]]]}
 for(let k=0;k<3;k++)for(const sign of [-1,1]){
  const a=(k+1)%3,b=(k+2)%3;
  function point(i,j){const p=[0,0,0];p[k]=sign*half[k];p[a]=axes[a][i];p[b]=axes[b][j];return v(p)}
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){const A=point(i,j),B=point(i+1,j),C=point(i+1,j+1),D=point(i,j+1);for(const q of sign>0?[A,B,C,A,C,D]:[A,C,B,A,D,C])put(out,q[0],color,q[1])}
 }
}
function cylinder(out,x,y,z,r,h,color,segments=24){
 const n=Math.max(32,segments),rim=Math.min(r*.12,h*.12,.045),rings=[[-h/2,r-rim],[-h/2+rim,r],[h/2-rim,r],[h/2,r-rim]],norm=[-.707,0,0,.707];
 function p(i,j){const a=2*Math.PI*i/n,ca=Math.cos(a),sa=Math.sin(a),[yy,rr]=rings[j],ny=norm[j],nn=Math.sqrt(1-ny*ny);return [[x+rr*ca,y+yy,z+rr*sa],[ca*nn,ny,sa*nn]]}
 for(let i=0;i<n;i++){for(let j=0;j<3;j++){const A=p(i,j),B=p(i+1,j),C=p(i+1,j+1),D=p(i,j+1);for(const q of [A,C,B,A,D,C])put(out,q[0],color,q[1])}
  for(const j of [0,3]){const top=j===3,normal=[0,top?1:-1,0],center=[x,y+(top?1:-1)*h/2,z];for(const pos of [center,p(i+(top?1:0),j)[0],p(i+(top?0:1),j)[0]])put(out,pos,color,normal)}
 }
}
function ellipsoid(out,x,y,z,rx,ry,rz,col,tilt=0){
 const c=Math.cos(tilt),s=Math.sin(tilt),n=32,m=18;
 function p(i,j){const u=i*2*Math.PI/n,v=j*Math.PI/m,xx=rx*Math.sin(v)*Math.cos(u),yy=ry*Math.cos(v),zz=rz*Math.sin(v)*Math.sin(u),a=unit([xx/(rx*rx),yy/(ry*ry),zz/(rz*rz)]);return [[x+xx*c-yy*s,y+xx*s+yy*c,z+zz],[a[0]*c-a[1]*s,a[0]*s+a[1]*c,a[2]]]}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=p(i,j),B=p(i+1,j),C=p(i+1,j+1),D=p(i,j+1);for(const q of [A,B,C,A,C,D])put(out,q[0],col,q[1])}
}
// Continuous tubular mesh for hoses and cables, circular cross-section oriented along tangent.
function tube(out,points,r,col,segments=16){
 const rings=points.map((p,i)=>{const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],t=unit(b.map((v,j)=>v-a[j])),ref=Math.abs(t[1])>.9?[1,0,0]:[0,1,0],u=unit([t[1]*ref[2]-t[2]*ref[1],t[2]*ref[0]-t[0]*ref[2],t[0]*ref[1]-t[1]*ref[0]]),v=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]];return Array.from({length:segments},(_,j)=>{const ang=2*Math.PI*j/segments,n=u.map((x,k)=>x*Math.cos(ang)+v[k]*Math.sin(ang));return [p.map((x,k)=>x+r*n[k]),n]})});
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<segments;j++){const k=(j+1)%segments,A=rings[i][j],B=rings[i][k],C=rings[i+1][k],D=rings[i+1][j];for(const q of [A,B,C,A,C,D])put(out,q[0],col,q[1])}
}
function shell(out,x,y,z,rx,ry,rz,thick,col){
 const n=40,m=12;
 function p(i,j,inside){const u=i*Math.PI*2/n,v=j*Math.PI/2/m,a=rx-(inside?thick:0),b=ry-(inside?thick:0),c=rz-(inside?thick:0),q=[a*Math.sin(v)*Math.cos(u),b*Math.cos(v),c*Math.sin(v)*Math.sin(u)],nr=unit([q[0]/(a*a),q[1]/(b*b),q[2]/(c*c)]);return [[x+q[0],y+q[1],z+q[2]],nr.map(k=>inside?-k:k)]}
 for(const inside of [false,true])for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=p(i,j,inside),B=p(i+1,j,inside),C=p(i+1,j+1,inside),D=p(i,j+1,inside);for(const q of inside?[A,C,B,A,D,C]:[A,B,C,A,C,D])put(out,q[0],col,q[1])}
 for(let i=0;i<n;i++){const A=p(i,m,false)[0],B=p(i+1,m,false)[0],C=p(i+1,m,true)[0],D=p(i,m,true)[0];for(const q of [A,B,C,A,C,D])put(out,q,col,[0,-1,0])}
}
function ring(out,x,y,z,rx,rz,r,col){const p=Array.from({length:49},(_,i)=>[x+rx*Math.cos(i*Math.PI/24),y,z+rz*Math.sin(i*Math.PI/24)]);tube(out,p,r,col,12)}
function pack(a){if(a.length%6||!a.normals||a.normals.length!==a.length/2)throw Error('Mesh normal contract');const f=new Float32Array(a.length/6*9);for(let i=0,j=0;i<a.length;i+=6,j+=9){for(let k=0;k<6;k++)f[j+k]=a[i+k];for(let k=0;k<3;k++)f[j+6+k]=a.normals[i/2+k]}return f}
function shadow(a,plane,limits){const f=[];for(let i=0;i<a.length;i+=18){const p=[a.slice(i,i+3),a.slice(i+6,i+9),a.slice(i+12,i+15)];if(p.every(v=>v[1]<plane+.045))continue;if(limits.room&&p.every(v=>v[0]<-limits.x+.24||v[2]<-limits.z+.24))continue;for(const v of p){const h=Math.max(0,v[1]-plane);f.push(v[0]-.34*h,plane+.008,v[2]-.38*h,0,0,0,0,1,0)}}return new Float32Array(f)}
const vertex='attribute vec3 pos;attribute vec3 col;attribute vec3 normal;uniform float yaw,pitch,distance,aspect,target,targetX,targetZ,orthographicMode;varying vec3 color,nrm,world,eye;void main(){float c=cos(yaw),s=sin(yaw),cp=cos(pitch),sp=sin(pitch);vec3 q=pos-vec3(targetX,0.,targetZ);vec3 p=vec3(c*q.x+s*q.z,q.y-target,-s*q.x+c*q.z);float y=cp*p.y+sp*p.z;float z=distance+sp*p.y-cp*p.z;float w=mix(z,distance,orthographicMode);float ndc=(2.0*z-100.4)/99.6;gl_Position=vec4(1.85*p.x/aspect,1.85*y,mix(1.004008*z-0.400802,ndc*w,orthographicMode),w);world=pos;color=col;nrm=normal;eye=mix(vec3(targetX-s*distance*cp,target-distance*sp,targetZ+c*distance*cp)-pos,vec3(-s*cp,-sp,c*cp),orthographicMode);}';
const fragment='precision mediump float;varying vec3 color,nrm,world,eye;uniform float illumination,shadowPass,shadowX,shadowZ,workshopLighting,workshopLightLevel;float lamp(float cx,vec3 n){vec3 q=vec3(clamp(world.x,cx-.98,cx+.98),2.207,-1.24)-world;float d=max(length(q),.001);return max(dot(n,q/d),0.)*max(q.y/d,0.)/(1.+.9*d*d);}void main(){if(shadowPass>0.5){if(abs(world.x)>shadowX||abs(world.z)>shadowZ)discard;gl_FragColor=vec4(.10,.14,.19,.20);return;}vec3 n=normalize(nrm);vec3 l=normalize(vec3(.34,1.,.38));vec3 v=normalize(eye);vec3 h=normalize(l+v);float sat=max(max(color.r,color.g),color.b)-min(min(color.r,color.g),color.b);float metal=(1.-smoothstep(.035,.20,sat))*smoothstep(.24,.70,max(max(color.r,color.g),color.b));float diffuse=max(dot(n,l),0.);float fill=max(dot(n,normalize(vec3(-.8,.45,.2))),0.);float rim=pow(1.-max(dot(n,v),0.),3.);float spec=pow(max(dot(n,h),0.),mix(20.,70.,metal))*mix(.14,.44,metal);float grain=sin(world.x*119.+world.z*3.)*sin(world.y*143.)*.018;vec3 base=pow(max(color,vec3(.001)),vec3(2.2));vec3 lit=base*(.35+.53*diffuse+.17*fill+grain)*illumination+vec3(spec*.55+rim*.045);if(workshopLighting>.5){float local=(lamp(-3.25,n)+lamp(-.25,n))*workshopLightLevel;lit=base*(.28+.36*diffuse+.13*fill+grain)+base*vec3(1.,.96,.87)*local*1.75+vec3(spec*.30+rim*.025);}gl_FragColor=vec4(pow(clamp(lit,0.,1.),vec3(.4545)),1.);}';
function create(canvas,onStatus,geometry,config){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:true,depth:true,stencil:true});if(!gl){onStatus('WebGL kullanılamıyor; metin ve alıştırmalar kullanılabilir.');return null}
 let vs,fs,program,buffer,closed=false;function shader(type,source){const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(sh);gl.deleteShader(sh);throw Error(msg)}return sh}
 function release(){if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs)}
 try{vs=shader(gl.VERTEX_SHADER,vertex);fs=shader(gl.FRAGMENT_SHADER,fragment);program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));buffer=gl.createBuffer();}catch(e){release();onStatus('3D başlatma hatası: '+e.message);return null}
 const uniforms=Object.fromEntries(['yaw','pitch','distance','aspect','target','targetX','targetZ','orthographicMode','illumination','shadowPass','shadowX','shadowZ','workshopLighting','workshopLightLevel'].map(k=>[k,gl.getUniformLocation(program,k)])),attrs=['pos','col','normal'].map(k=>gl.getAttribLocation(program,k)),set=(k,v)=>gl.uniform1f(uniforms[k],v);
 function upload(data){gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);attrs.forEach((loc,i)=>{gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,36,i*12)});gl.drawArrays(gl.TRIANGLES,0,data.length/9)}
 let key=null,dataCache=null,shadowCache=null;
 function draw(state,view,time){if(closed||gl.isContextLost())return;const w=Math.min(1600,Math.max(320,Math.round(canvas.clientWidth*Math.min(2,window.devicePixelRatio||1)))),h=Math.round(w*.60);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}const cfg=config(state),sample=Math.floor((Number.isFinite(time)?time:0)*24)/24,nextKey=JSON.stringify(state)+'|'+(cfg.stateOnly?'state':sample);if(nextKey!==key){const a=geometry(state,sample);dataCache=pack(a);shadowCache=cfg.shadow?shadow(a,cfg.plane,cfg):null;key=nextKey}const data=dataCache;gl.viewport(0,0,w,h);gl.clearColor(.86,.90,.93,1);gl.stencilMask(255);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.STENCIL_TEST);set('yaw',view.yaw);set('pitch',view.pitch);set('distance',view.distance);set('orthographicMode',view.ortho===true?1:0);set('aspect',w/h);set('target',Number.isFinite(view.y)?view.y:cfg.target);set('targetX',Number.isFinite(view.x)?view.x:0);set('targetZ',Number.isFinite(view.z)?view.z:0);set('illumination',state.light===false?.56:1);set('workshopLighting',cfg.workshopLighting?1:0);set('workshopLightLevel',Number.isFinite(state.lightLevel)?Math.max(0,Math.min(1,state.lightLevel)):state.light===false?0:1);set('shadowPass',0);upload(data);
 if(gl.getParameter(gl.STENCIL_BITS)>0&&cfg.shadow){set('shadowPass',1);set('shadowX',cfg.x);set('shadowZ',cfg.z);gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);upload(shadowCache);gl.disable(gl.BLEND);gl.disable(gl.STENCIL_TEST);gl.depthMask(true);set('shadowPass',0)}}
 const lost=e=>{e.preventDefault();onStatus('3D bağlamı kayboldu; sayfayı yeniden aç. Metin kullanılabilir.')},restored=()=>onStatus('3D bağlamı geri geldi; kaynakları yeniden kurmak için sayfayı yeniden aç.');
 canvas.addEventListener('webglcontextlost',lost);canvas.addEventListener('webglcontextrestored',restored);onStatus('CGI kalite adayı: normal tabanlı aydınlatma ve temsili düzlemsel gölge; gerçek görsel kabul bekliyor.');
 return {draw,dispose(){if(closed)return;closed=true;canvas.removeEventListener('webglcontextlost',lost);canvas.removeEventListener('webglcontextrestored',restored);release()}}
}
window.EDU_CGI={box,cylinder,ellipsoid,tube,shell,ring,pack,shadow,create,vertex,fragment};
})();
