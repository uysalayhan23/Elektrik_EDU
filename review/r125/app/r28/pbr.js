'use strict';window.EDU_R28_PBR=(function pbr(){
 const presets={perspective:{yaw:.55,pitch:-.30,ortho:false},iso:{yaw:Math.PI/4,pitch:-Math.atan(1/Math.sqrt(2)),ortho:true},front:{yaw:0,pitch:0,ortho:true},rear:{yaw:Math.PI,pitch:0,ortho:true},right:{yaw:-Math.PI/2,pitch:0,ortho:true},left:{yaw:Math.PI/2,pitch:0,ortho:true},top:{yaw:0,pitch:-Math.PI/2,ortho:true},bottom:{yaw:0,pitch:Math.PI/2,ortho:true},ortho:{yaw:.55,pitch:-.30,ortho:true}};
 function basis(yaw,pitch){const c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);return {right:[c,0,s],up:[-s*sp,cp,c*sp],back:[-s*cp,-sp,c*cp]}}
 function project(point,v,aspect,target){const b=basis(v.yaw,v.pitch),p=[point[0],point[1]-target,point[2]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),depth=v.distance-dot(p,b.back),div=v.ortho?v.distance:depth;return [1.85*dot(p,b.right)/(aspect*div),1.85*dot(p,b.up)/div,depth]}
 function material(c){if(c[0]>.55&&c[1]<.48&&c[2]<.35)return [0,.72];if(c[0]<.2&&c[1]<.35&&c[2]<.4)return [0,.62];if(c[2]-c[0]>.12)return [.72,.48];return [1,c[0]<.45?.45:.30]}
 function pack(a,withSurface=false){if(a.length%18||a.normals?.length!==a.length/2||a.material&&a.material.length!==a.length/3)throw Error("mesh layout");const stride=withSurface?15:11,o=new Float32Array(a.length/6*stride);for(let i=0,j=0;i<a.length;i+=6,j+=stride){o.set(a.slice(i,i+6),j);o.set(a.normals.slice(i/2,i/2+3),j+6);o.set(a.material?a.material.slice(i/3,i/3+2):material(a.slice(i+3,i+6)),j+9);if(withSurface&&a.surface&&i/6*4+3<a.surface.length)o.set(a.surface.slice(i/6*4,i/6*4+4),j+11)}return o}
 const vertex=`attribute vec3 pos,col,normal;attribute vec2 mr;attribute vec4 finishCoord;uniform vec3 axisR,axisU;uniform mediump vec3 axisB;uniform float distance,aspect,target;uniform mediump float ortho;varying mediump vec3 nrm,base,eye;varying mediump vec2 material;varying mediump vec4 surfaceInfo;varying mediump float sampleDepth;void main(){vec3 p=pos-vec3(0.,target,0.);float z=distance-dot(p,axisB);float w=mix(z,distance,ortho);float ndc=(2.*z-.4-100.)/99.6;float pz=(100.4*z-80.)/99.6;gl_Position=vec4(1.85*dot(p,axisR)/aspect,1.85*dot(p,axisU),mix(pz,ndc*w,ortho),w);nrm=normal;base=col;material=mr;surfaceInfo=finishCoord;sampleDepth=w;eye=axisB*distance-p;}`;
 const fragment=`precision mediump float;
varying mediump vec3 nrm,base,eye;
varying mediump vec2 material;
varying mediump vec4 surfaceInfo;
varying mediump float sampleDepth;
uniform float pixelHeight;
uniform float illumination;
uniform mediump float ortho;
uniform mediump vec3 axisB;
const float PI=3.14159265;
vec3 light(vec3 N,vec3 V,vec3 L,vec3 albedo,vec3 F0,float metal,float rough,vec3 energy){vec3 H=normalize(V+L);float nl=max(dot(N,L),0.),nv=max(dot(N,V),.001),nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);float a=rough*rough,a2=a*a,d=nh*nh*(a2-1.)+1.;float D=a2/max(PI*d*d,.0001);float k=(rough+1.)*(rough+1.)/8.;float G=(nv/(nv*(1.-k)+k))*(nl/(nl*(1.-k)+k));vec3 F=F0+(1.-F0)*pow(1.-vh,5.);vec3 spec=D*G*F/max(4.*nv*nl,.001);vec3 diffuse=(1.-F)*(1.-metal)*albedo/PI;return (diffuse+spec)*energy*nl;}
// Analytic elliptical studio reflection lobes: roughness broadens and attenuates them.
// Not a measured HDR environment, ray tracing or surface occlusion.
float panel(vec3 R,vec3 L,vec3 U,float sx,float sy,float rough){
 vec3 X=normalize(cross(U,L)),Y=cross(L,X);float z=max(dot(R,L),0.);
 vec2 w=vec2(sx,sy),b=sqrt(w*w+vec2(.36*rough*rough));
 vec2 q=vec2(dot(R,X),dot(R,Y))/b;
 return exp(-2.*dot(q,q))*smoothstep(0.,.55,z)*(w.x*w.y)/(b.x*b.y);
}
vec3 studio(vec3 R,float rough){
 vec3 sky=mix(vec3(.095,.105,.12),vec3(.48,.52,.56),smoothstep(-.75,.85,R.y));
 float key=panel(R,normalize(vec3(.55,.85,.55)),vec3(0.,1.,0.),.32,.76,rough);
 float strip=panel(R,normalize(vec3(-.85,.20,.38)),vec3(0.,1.,0.),.17,.81,rough);
 float rim=panel(R,normalize(vec3(.25,.60,-1.)),vec3(0.,1.,0.),.48,.28,rough);
 return sky+key*vec3(1.55,1.46,1.32)+strip*vec3(.88,1.02,1.18)+rim*vec3(1.05,1.12,1.20);
}
// Illustrative machining finish in part-relative millimetre coordinates.
// Analytic low-pass attenuation reduces subpixel bands. No displacement or measured Ra.
void finishSurface(inout vec3 N,vec3 V,float metal,inout float rough,inout vec3 albedo){
 if(surfaceInfo.w<.5||metal<.5)return;
 vec3 q=surfaceInfo.xyz;float cut=step(1.5,surfaceInfo.w);
 float footprint=sampleDepth/max(.925*pixelHeight*.14*max(abs(dot(N,V)),.25),.001);
 float faceBlend=smoothstep(.55,.92,abs(N.y));
 float radius=length(q.xz);vec3 radialDir=vec3(q.x,0.,q.z)/max(radius,.001);
 vec3 direction=mix(vec3(0.,1.,0.),radialDir,faceBlend);
 float phase=9.0*mix(q.y,radius,faceBlend);
 direction=mix(direction,normalize(vec3(.65,1.,0.)),cut);
 phase=mix(phase,15.0*(q.x*.55+q.y*.85),cut);
 float filterWeight=1.-smoothstep(.35,1.6,footprint*mix(9.0,15.0,cut));
 vec3 tangent=direction-N*dot(direction,N);
 float grain=sin(phase)*filterWeight;
 N=normalize(N+tangent*cos(phase)*filterWeight*mix(.035,.027,cut));
 rough=clamp(mix(rough,max(rough,.49),cut)+grain*.022,.08,1.);
 albedo*=1.+grain*mix(.012,.012,cut);
}
void main(){
 vec3 N=normalize(nrm),V=normalize(mix(eye,axisB,ortho));
 float metal=clamp(material.x,0.,1.),rough=clamp(material.y,.08,1.);
 vec3 albedo=pow(clamp(base,0.,1.),vec3(2.2));finishSurface(N,V,metal,rough,albedo);vec3 F0=mix(vec3(.04),albedo,metal);
 vec3 lit=light(N,V,normalize(vec3(.45,1.,.65)),albedo,F0,metal,rough,vec3(2.25,2.12,1.98))+light(N,V,normalize(vec3(-.8,.5,.2)),albedo,F0,metal,rough,vec3(.85,.98,1.12))+light(N,V,normalize(vec3(.15,.65,-1.)),albedo,F0,metal,rough,vec3(1.45));
 float nv=clamp(dot(N,V),0.,1.);vec3 F=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-nv,5.);
 vec3 irradiance=mix(vec3(.19,.21,.23),vec3(.52,.55,.58),N.y*.5+.5);
 vec3 env=studio(reflect(-V,N),rough);
 lit=(lit+F*env+(1.-F)*(1.-metal)*albedo*irradiance)*illumination;
 // Tag 3 is reserved for the illustrative LCD backlight, independent of scene illumination.
 if(surfaceInfo.w>2.75&&surfaceInfo.w<3.25&&metal<.001)lit+=1.65*albedo;
 lit=lit/(lit+vec3(1.));gl_FragColor=vec4(pow(max(lit,vec3(0.)),vec3(1./2.2)),1.);
}
`;
 // All three R28 scenes use this local renderer; no shared CGI module changes.
 // Actual canvas aspect; the optional fit preserves the baseline 5:3 view on narrow panels.
 function panelFrame(width,height,dpr=1){const W=Number(width),H=Number(height),D=Math.min(2,Math.max(1,Number(dpr)||1));if(!(W>0&&H>0&&Number.isFinite(W)&&Number.isFinite(H)))return null;const scale=Math.min(D,1600/Math.max(W,H));const w=Math.max(1,Math.round(W*scale)),h=Math.max(1,Math.round(H*scale));return {width:w,height:h,aspect:w/h,fit:Math.max(1,(5/3)/(w/h))}}
 function create(canvas,status,geometry,config,onFrame){const gl=canvas.getContext('webgl',{alpha:false,antialias:true,depth:true});if(!gl){status("WebGL erişilemiyor; metin ve ölçüler kullanılabilir.");return null}
 let vs=null,fs=null,p=null,b=null,us=null,attrs=null,key=null,count=0,closed=false,ready=false,latest=null,drawFailed=false;
 function release(){if(b)gl.deleteBuffer(b);if(p)gl.deleteProgram(p);if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);forget()}
 function rejectDraw(error){key=null;count=0;drawFailed=true;status("3D çizim hatası (WebGL 0x"+error.toString(16)+"); önceki görüntü güncel olmayabilir. Sayısal inceleme kullanılabilir.");return null}
 function forget(){vs=fs=p=b=us=attrs=null;ready=false;key=null;count=0;drawFailed=false}
 function sh(t,s){const x=gl.createShader(t);if(!x)throw Error("shader kaynağı yok");gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){const m=gl.getShaderInfoLog(x);gl.deleteShader(x);throw Error(m)}return x}
 function init(){if(closed||gl.isContextLost())return false;try{vs=sh(gl.VERTEX_SHADER,vertex);fs=sh(gl.FRAGMENT_SHADER,fragment);p=gl.createProgram();if(!p)throw Error("program kaynağı yok");gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));b=gl.createBuffer();if(!b)throw Error("tampon kaynağı yok");us=Object.fromEntries(['axisR','axisU','axisB','distance','aspect','target','ortho','illumination','pixelHeight'].map(k=>[k,gl.getUniformLocation(p,k)]));attrs=['pos','col','normal','mr','finishCoord'].map(k=>gl.getAttribLocation(p,k));if(attrs.some(x=>x<0)||Object.values(us).some(x=>x===null))throw Error("shader arayüzü eksik");ready=true;status("GGX/Smith/Schlick PBR kaynak adayı; GPU/görsel kabul açık.");return true}catch(e){release();status("Shader başlatılamadı: "+e.message);return false}}
 function draw(s,v){if(closed)return null;latest={s:{...s},v:{...v}};if(!ready||gl.isContextLost())return null;const cfg=config(s),frame=cfg.panelFit?panelFrame(canvas.clientWidth,canvas.clientHeight,window.devicePixelRatio):null;if(cfg.panelFit&&!frame)return null;const w=frame?frame.width:Math.min(1600,Math.max(320,Math.round(canvas.clientWidth*Math.min(2,window.devicePixelRatio||1)))),h=frame?frame.height:Math.round(w*.6);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}const distance=v.distance*(frame?frame.fit:1),next=JSON.stringify(s),axes=basis(v.yaw,v.pitch);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,b);if(next!==key){const data=pack(geometry(s),true);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);const error=gl.getError();if(gl.isContextLost())return null;if(error!==gl.NO_ERROR)return rejectDraw(error);count=data.length/15;key=next}gl.viewport(0,0,w,h);gl.clearColor(.87,.90,.93,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);attrs.forEach((x,i)=>{gl.enableVertexAttribArray(x);gl.vertexAttribPointer(x,i===4?4:i===3?2:3,gl.FLOAT,false,60,i===4?44:i*12)});for(const [k,x] of [['axisR',axes.right],['axisU',axes.up],['axisB',axes.back]])gl.uniform3fv(us[k],x);for(const [k,x] of Object.entries({distance,aspect:w/h,target:cfg.target,ortho:v.ortho?1:0,illumination:s.light===false?.48:1,pixelHeight:h}))gl.uniform1f(us[k],x);gl.drawArrays(gl.TRIANGLES,0,count);if(gl.isContextLost())return null;const error=gl.getError();if(error!==gl.NO_ERROR)return rejectDraw(error);if(drawFailed){drawFailed=false;status("3D çizim komutları yeniden kabul edildi; GPU/görsel kabul açık.")}return {width:w,height:h,aspect:w/h}}
 const lost=e=>{e.preventDefault();forget();status("3D bağlamı kayboldu; sayısal inceleme kullanılabilir.");onFrame?.(null)},restored=()=>{if(closed)return;if(init()&&latest){try{const frame=draw(latest.s,latest.v);onFrame?.(frame)}catch(e){status("3D yeniden çizilemedi: "+e.message);onFrame?.(null)}}};
 canvas.addEventListener('webglcontextlost',lost);canvas.addEventListener('webglcontextrestored',restored);init();
 return {draw,dispose(){if(closed)return;closed=true;latest=null;canvas.removeEventListener('webglcontextlost',lost);canvas.removeEventListener('webglcontextrestored',restored);if(gl.isContextLost())forget();else release();onFrame?.(null)}}}

 return {presets,basis,project,material,pack,vertex,fragment,create,panelFrame}
})();
