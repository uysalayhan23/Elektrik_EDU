'use strict';(function(){
const C=window.EDU_CGI,OPEN=80,MIN=15,TAU=2*Math.PI;
function initial(){return {pitch:4,part:30,placement:'center',shim:30,overhang:20,elbow:105,height:98,manual:true,safe:false,cut:false,turns:0}}
function physics(s){const use=s.placement==='shim',first=Math.max(MIN,s.part,use?s.shim:0),limit=(OPEN-first)/s.pitch,n=Math.max(0,Math.min(limit,s.turns)),gap=OPEN-s.pitch*n,contact=Math.abs(gap-first)<1e-7,partGap=Math.max(0,gap-s.part),shimGap=use?Math.max(0,gap-s.shim):null,balanced=s.placement==='center'||use&&s.part===s.shim,dh=s.elbow-s.height;return {first,limit,n,gap,travel:OPEN-gap,angle:n*TAU,contact,partGap,shimGap,balanced,dh,ergonomic:dh>=5&&dh<=8,ratio:s.overhang/20,task:contact&&partGap<1e-7&&balanced&&dh>=5&&dh<=8&&s.overhang===20&&s.manual&&s.safe}}
function change(s,k,v){if(!['pitch','part','placement','shim','overhang','elbow','height','manual'].includes(k))return s;return {...s,[k]:v,turns:0}}
function tick(s,d){if(!s.safe||!s.manual||!Number.isFinite(d))return s;const r=physics(s);return {...s,turns:Math.max(0,Math.min(r.limit,r.n+d))}}
function record(s){const r=physics(s);return s.safe&&s.manual&&r.contact?{...s,...r}:null}
function geometry(s){const a=[],B=(...p)=>C.box(a,...p),T=(p,r,c)=>C.tube(a,p,r,c,10),E=(...p)=>C.ellipsoid(a,...p),Y=(...p)=>C.cylinder(a,...p),r=physics(s),sc=.025,x=.55,m=x-r.gap*sc,y=1.05,z=0,blue=[.13,.32,.48],deep=[.08,.20,.32],steel=[.67,.73,.77],edge=[.43,.48,.53],bronze=[.77,.53,.22],dark=[.10,.14,.17],wood=[.57,.40,.27],green=[.19,.57,.36],red=[.78,.26,.17];
 function axial(x1,x2,rr,col){const p=a.length;Y(0,0,0,rr,x2-x1,col,40);for(let i=p;i<a.length;i+=6){const xx=a[i],yy=a[i+1],nx=a.normals[i/2],ny=a.normals[i/2+1];a[i]=(x1+x2)/2+yy;a[i+1]=y-xx;a[i+2]+=z;a.normals[i/2]=ny;a.normals[i/2+1]=-nx}}
 function helix(x1,length,rad,phase,color,tubeR){const steps=Math.ceil(length/(s.pitch*sc)*16),p=Array.from({length:steps+1},(_,i)=>{const d=length*i/steps,u=phase+TAU*d/(s.pitch*sc);return [x1+d,y+rad*Math.cos(u),z+rad*Math.sin(u)]});T(p,tubeR,color)}
 B(0,-.12,0,10,.24,6.5,wood);B(.6,.18,0,5.6,.30,3.5,deep);Y(.5,.39,0,1.42,.25,blue,48);
 for(const xx of [-1.8,2.8])for(const zz of [-1.2,1.2]){Y(xx,.34,zz,.19,.12,steel,32);Y(xx,.45,zz,.115,.12,edge,32)}
 // fixed body and open tunnel; cutaway omits front wall and upper cover only
 B(2,.63,0,2.9,.36,2.1,blue);B(2,1.07,-.91,2.9,.66,.30,blue);if(!s.cut)B(2,1.07,.91,2.9,.66,.30,blue);
 if(!s.cut)B(2,1.47,0,2.9,.17,2.1,blue);else B(2,1.47,-.73,2.9,.17,.64,blue);
 // fixed tower and plate at exact x contact plane
 B(x+.36,1.88,0,.72,.73,2.5,blue);B(x+.06,2.29,0,.12,.44,2.5,steel);
 B(2.40,1.61,0,1.60,.19,1.64,edge); // anvil
 // moving slide side rails expose shaft in cutaway
 for(const zz of [-.59,.59])B(m+1.22,.91,zz,2.80,.20,.30,edge);
 B(m-.42,1.55,0,.84,1.34,2.48,blue);B(m-.06,2.29,0,.12,.44,2.5,steel);
 for(const face of [x+.001,m-.001])for(let i=0;i<17;i++){const zz=-1.16+i*.145;B(face+(face>x?.001:-.001),2.29,zz,.009,.36,.015,dark)}
 // translating shaft, rotating helix phase cancels translation at fixed nut
 const start=m-.67,end=start+4.65;axial(start,end,.125,steel);helix(start+.18,4.26,.137,r.angle,steel,.025);
 // Hollow fixed nut: six-sided outer shell, circular bore, cutaway of front half.
 const nx=1.15,nw=.46,point=(i,xx,inner)=>{const u=TAU*i/48,rr=inner?.164:.30*Math.cos(Math.PI/6)/Math.cos(((u+Math.PI/6)%(Math.PI/3))-Math.PI/6);return [xx,y+rr*Math.cos(u),rr*Math.sin(u)]};function quad(ps){const U=ps[1].map((v,i)=>v-ps[0][i]),V=ps[2].map((v,i)=>v-ps[0][i]),k=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]],L=Math.hypot(...k);if(!L)return;for(const j of [0,1,2,0,2,3]){a.push(...ps[j],...bronze);(a.normals||(a.normals=[])).push(...k.map(v=>v/L))}}const a0=nx-nw/2,a1=nx+nw/2;for(let i=s.cut?24:0;i<48;i++){let j=i+1;quad([point(i,a0,false),point(j,a0,false),point(j,a1,false),point(i,a1,false)]);quad([point(j,a0,true),point(i,a0,true),point(i,a1,true),point(j,a1,true)]);quad([point(j,a0,false),point(i,a0,false),point(i,a0,true),point(j,a0,true)]);quad([point(i,a1,false),point(j,a1,false),point(j,a1,true),point(i,a1,true)])}if(s.cut)for(const i of [24,48])quad([point(i,a0,false),point(i,a1,false),point(i,a1,true),point(i,a0,true)]);
 // fixed nut bore follows the same pitch; only rear half shown in cutaway
 const refStart=x-OPEN*sc-.67+.18,phase=TAU*(a0-refStart)/(s.pitch*sc);const steps=Math.ceil(nw/(s.pitch*sc)*24);let seg=[];for(let i=0;i<=steps;i++){const d=nw*i/steps,u=phase+TAU*d/(s.pitch*sc),p=[a0+d,y+.178*Math.cos(u),.178*Math.sin(u)];if(!s.cut||p[2]<=0)seg.push(p);else{if(seg.length>1)T(seg,.014,bronze);seg=[]}}if(seg.length>1)T(seg,.014,bronze);
 // collar and rotating hand bar, same angle as shaft
 axial(start-.28,start+.02,.26,edge);const u=r.angle,hy=.79*Math.cos(u),hz=.79*Math.sin(u);T([[start-.30,y-hy,-hz],[start-.30,y+hy,hz]],.065,steel);for(const k of [-1,1])E(start-.30,y+k*hy,k*hz,.105,.105,.105,steel);
 const thickness=s.part*sc,py=2.07+(s.overhang*sc+.44)/2,pH=s.overhang*sc+.44,pz=s.placement==='center'?0:-.69;
 B(x-thickness/2,py,pz,thickness,pH,s.placement==='center'?1.20:.86,[.78,.69,.42]);
 if(s.placement==='shim')B(x-s.shim*sc/2,2.29,.69,s.shim*sc,.44,.86,bronze);
 // contact indicators on moving faces, no force colors
 for(const [gap,zz] of [[r.partGap,pz],...(s.placement==='shim'?[[r.shimGap,.69]]:[])]){const col=gap<1e-7?green:red;B(m+.018,2.31,zz,.035,.19,.22,col)}
 return a}
function create(canvas,status){return C.create(canvas,status,geometry,()=>({target:1.4,plane:0,x:5,z:3.2,shadow:true}))}
window.EDU_R23_MODEL={OPEN,MIN,initial,physics,change,tick,record,geometry,create};})();
