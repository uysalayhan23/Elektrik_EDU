'use strict';(function(){
const C=window.EDU_CGI,R=window.EDU_R25_MODEL,TAU=2*Math.PI,types={wood:'Ahşap',concrete:'Beton',metal:'Metal (HSS)',glass:'Cam/seramik'},materials={wood:'Ahşap/MDF/sunta',concrete:'Tuğla/beton/taş',metal:'Çelik/alüminyum',glass:'Cam/seramik'};
function initial(){return {view:'bits',bit:'metal',material:'metal',diameter:10,x:50,z:10,flags:[false,false,false,false,false,false],stage:'setup',progress:0,turns:0,cut:false}}
function measure(s){const dx=s.x-50,dz=s.z-10,edge=Math.min(s.x,100-s.x,s.z,20-s.z)-5,error=Math.hypot(dx,dz);return {dx,dz,edge,error,area:25*Math.PI,fit:edge>0,aligned:error<=.5,match:s.bit===s.material,inspectionRPM:R.rates({...R.initial(),motor:60,ratio:1}).rpm}}
function gate(s){const r=measure(s);return [...s.flags.map((v,i)=>v?null:['Kıyafet','Bağlama','Takım','Gözlük','Temas yasağı','Temizlik yöntemi'][i]+' onayı eksik'),s.bit!=='metal'||s.material!=='metal'?'Lama görevi metal uç ve metal örnek gerektirir':null,s.diameter!==10?'Kaynak görevi Ø10 gerektirir':null,!r.fit?'Daire kenara taşıyor veya teğet':null].filter(Boolean)}
function change(s,k,v){if(!['view','cut','flags'].includes(k)&&s.stage!=='setup')return s;if(k==='x'&&(!Number.isFinite(v)||v<0||v>100)||k==='z'&&(!Number.isFinite(v)||v<0||v>20)||k==='diameter'&&![6,10,12].includes(v)||k==='bit'&&!Object.hasOwn(types,v)||k==='material'&&!Object.hasOwn(materials,v)||k==='view'&&!['bits','mark','machine'].includes(v)||k==='flags'&&(!Array.isArray(v)||v.length!==6||v.some(x=>typeof x!=='boolean')))return s;if(!['view','cut','flags','x','z','diameter','bit','material'].includes(k))return s;return {...s,[k]:v,...(k==='view'&&v==='mark'&&s.stage==='setup'?{diameter:10}:{})}}
function start(s){return s.stage==='setup'&&s.view==='mark'&&!gate(s).length?{...s,stage:'marking',progress:0}:s}
function tick(s,dt){if(!Number.isFinite(dt)||dt<0)return s;if(s.view==='bits')return {...s,turns:(s.turns+dt*measure(s).inspectionRPM/60)%1};if(s.stage!=='marking'||s.view!=='mark'||gate(s).length)return s;const progress=Math.min(1,s.progress+dt);return {...s,progress,stage:progress>=1?'marked':'marking'}}
function clean(s){return s.stage==='marked'&&s.view==='mark'&&!gate(s).length?{...s,stage:'checked'}:s}
function record(s){return s.stage==='checked'&&!gate(s).length?{x:s.x,z:s.z,...measure(s)}:null}
function geometry(s){
if(s.view==='machine')return R.geometry({...R.initial(),type:'bench',clamped:s.flags[1],cut:s.cut});
const a=[],B=(...p)=>C.box(a,...p),Y=(...p)=>C.cylinder(a,...p),E=(...p)=>C.ellipsoid(a,...p),T=(p,r,c)=>C.tube(a,p,r,c,12),steel=[.68,.75,.80],grey=[.38,.46,.52],gold=[.84,.62,.24],blue=[.15,.35,.51],dark=[.11,.16,.19],green=[.16,.55,.35],red=[.82,.25,.18],wood=[.56,.40,.25],theta=s.turns*TAU;
function tri(P,Q,R,col){const u=Q.map((v,i)=>v-P[i]),v=R.map((v,i)=>v-P[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-12)return;for(const p of [P,Q,R]){a.push(...p,...col);(a.normals||(a.normals=[])).push(...n.map(v=>v/l))}}
function quad(P,Q,R,S,c){tri(P,Q,R,c);tri(P,R,S,c)}
function cone(x,y,z,r0,r1,h,col,n=48){const P=(i,r,dy)=>[x+r*Math.cos(i*TAU/n),y+dy,z+r*Math.sin(i*TAU/n)];for(let i=0;i<n;i++){let j=i+1;quad(P(i,r0,0),P(i,r1,h),P(j,r1,h),P(j,r0,0),col);if(r0)tri([x,y,z],P(i,r0,0),P(j,r0,0),col);if(r1)tri([x,y+h,z],P(j,r1,h),P(i,r1,h),col)}}
function rotate(P){return [P[0]*Math.cos(theta)+P[2]*Math.sin(theta),P[1],-P[0]*Math.sin(theta)+P[2]*Math.cos(theta)]}
function prism(points,thick,col){const low=points.map(([x,y])=>rotate([x,y,-thick/2])),high=points.map(([x,y])=>rotate([x,y,thick/2]));for(let i=1;i<points.length-1;i++){tri(low[0],low[i+1],low[i],col);tri(high[0],high[i],high[i+1],col)}for(let i=0;i<points.length;i++){const j=(i+1)%points.length;quad(low[i],low[j],high[j],high[i],col)}}
if(s.view==='bits'){const r=s.diameter*.065,base=.65,top=3.55,N=72,H=48,span=top-base;
B(0,-.12,0,7,.24,5,[.54,.63,.67]);Y(0,.04,0,1.2,.08,blue,48);Y(0,4.02,0,r*.80,.94,steel,48);
if(s.bit==='glass'){Y(0,2.13,0,r*.48,2.85,steel,48);prism([[0,.18],[r,.91],[r*.7,1.35],[-r*.7,1.35],[-r,.91]],r*.32,gold)}
else{const P=(i,j)=>{const u=i*TAU/N,t=j/H,y=base+span*t,phase=u-t*TAU*2,groove=Math.pow(Math.max(0,Math.cos(2*phase)),3),rr=r*(1-.37*groove);return rotate([rr*Math.cos(u),y,rr*Math.sin(u)])};for(let j=0;j<H;j++)for(let i=0;i<N;i++){if(s.cut&&i>=N/2)continue;const col=Math.cos(2*(i*TAU/N-j/H*TAU*2))>.55?grey:steel;quad(P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j),col)}for(let i=0;i<N;i++){if(s.cut&&i>=N/2)continue;tri([0,base,0],P(i,0),P(i+1,0),steel);tri([0,top,0],P(i+1,H),P(i,H),steel)}if(s.cut)for(const i of [0,N/2])for(let j=0;j<H;j++)quad([0,base+j*span/H,0],[0,base+(j+1)*span/H,0],P(i,j+1),P(i,j),gold);
if(s.bit==='metal')cone(0,base-r*.65,0,0,r, r*.65,steel);
if(s.bit==='wood'){cone(0,base-.42,0,0,r*.22,.42,gold);for(const k of [-1,1]){const p=[[k*r,.30],[k*r,.65],[k*r*.50,.65]];prism(k>0?p:p.reverse(),r*.18,steel)}}
if(s.bit==='concrete')prism([[-r,.65],[-r,.40],[0,.22],[r,.40],[r,.65]],r*.44,gold)}
const mark=rotate([r*.65,4.18,0]);B(...mark,.08,.15,.08,red);return a}
const sc=.06,xx=(s.x-50)*sc,zz=(s.z-10)*sc,top=.78,base=.54,depth=.045,marked=s.progress>=.5,rr=.075;
B(0,-.12,0,8,.24,5,wood);B(0,.28,0,6.3,.52,2.3,blue);
if(s.flags[1]||s.stage!=='setup'){for(const z of [-.75,.75])B(0,.66,z,5.8,.35,.30,steel);for(const x of [-2.7,2.7]){Y(x,.38,0,.16,.30,grey);Y(x,.56,0,.12,.12,steel)}}
if(!marked)B(0,(top+base)/2,0,6,top-base,1.2,steel);else{
const angles=[...Array.from({length:64},(_,i)=>i*TAU/64),...[-3,3].flatMap(x=>[-.6,.6].map(z=>(Math.atan2(z-zz,x-xx)+TAU)%TAU))].sort((a,b)=>a-b);angles.push(angles[0]+TAU);quad([-3,base,-.6],[3,base,-.6],[3,base,.6],[-3,base,.6],steel);const ring=i=>{const u=angles[i];return [xx+rr*Math.cos(u),top,zz+rr*Math.sin(u)]};const outer=i=>{const u=angles[i],dx=Math.cos(u),dz=Math.sin(u),t=Math.min(dx>1e-9?(3-xx)/dx:dx< -1e-9?(-3-xx)/dx:Infinity,dz>1e-9?(.6-zz)/dz:dz< -1e-9?(-.6-zz)/dz:Infinity);return [xx+t*dx,top,zz+t*dz]};for(let i=0;i<angles.length-1;i++){const j=i+1;quad(ring(i),ring(j),outer(j),outer(i),steel);tri(ring(j),ring(i),[xx,top-depth,zz],grey);const p=outer(i),q=outer(j);quad(p,q,[q[0],base,q[2]],[p[0],base,p[2]],steel)}}
const cross=(x,z,c)=>{T([[x-.12,top+.012,z],[x+.12,top+.012,z]],.008,c);T([[x,top+.012,z-.12],[x,top+.012,z+.12]],.008,c)};cross(0,0,green);if(!marked)cross(xx,zz,red);else{for(const k of [-1,1]){T([[xx+k*.09,top+.012,zz],[xx+k*.16,top+.012,zz]],.008,red);T([[xx,top+.012,zz+k*.09],[xx,top+.012,zz+k*.16]],.008,red)}}
const circle=Array.from({length:65},(_,i)=>[xx+.30*Math.cos(i*TAU/64),top+.018,zz+.30*Math.sin(i*TAU/64)]);T(circle,.008,measure(s).fit?blue:red);
B(0,.40,-1.25,6.05,.12,.45,grey);for(let i=0;i<=100;i+=2)B((i-50)*sc,.468,-1.22,.009,.015,i%10===0?.23:.11,steel);
if(s.stage==='checked'){B(2.4,top+.09,1.55,.65,.14,.26,wood);for(let i=0;i<12;i++)B(2.15+i*.045,top-.02,1.55,.022,.14,.24,dark);B(3.0,top+.09,1.55,.67,.12,.13,wood)}const p=s.progress,lift=p<=.5?1-2*p:2*p-1,tip=top+(1.12*lift)-(marked?depth:0);cone(xx,tip,zz,0,.15,.42,steel);Y(xx,tip+.95,zz,.15,1.06,grey,40);for(let i=0;i<12;i++){const u=i*TAU/12;T([[xx+.15*Math.cos(u),tip+.46,zz+.15*Math.sin(u)],[xx+.15*Math.cos(u),tip+1.40,zz+.15*Math.sin(u)]],.012,steel)}Y(xx,tip+1.55,zz,.19,.18,steel,48);
return a}
function create(canvas,status){return C.create(canvas,status,geometry,s=>({target:s.view==='machine'?2:s.view==='bits'?2.1:1.25,plane:0,x:4,z:3,shadow:true}))}
window.EDU_R26_MODEL={types,materials,initial,measure,gate,change,start,tick,clean,record,geometry,create};})();
