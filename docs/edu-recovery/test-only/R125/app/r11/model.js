'use strict';
(function(){
function readings(s){
 const rad=s.angle*Math.PI/180,room=s.axis==="width"?s.width:s.length;
 const rulerEnd=s.offset+s.part*Math.cos(rad);
 const tape=room/Math.cos(rad);
 const optical=room/Math.cos(rad)-.12;
 return {room,rulerEnd,rulerRead:Math.round(rulerEnd)-s.offset,tape:Math.round(tape*1000)/1000,optical,laser:Math.round((optical+(s.reference==="rear"?.12:0))*1000)/1000,ns:2*optical/299792458*1e9};
}
function geometry(s,time=0){
 const {box,cylinder,ellipsoid,tube,ring}=window.EDU_CGI,a=[],steel=[.72,.76,.80],dark=[.13,.18,.22],black=[.08,.11,.13],gold=[.96,.72,.12],blue=[.20,.43,.65],wood=[.67,.48,.31],white=[.94,.95,.93],green=[.25,.75,.48],red=[.87,.21,.15];
 const B=(...p)=>box(a,...p),C=(...p)=>cylinder(a,...p),E=(...p)=>ellipsoid(a,...p),T=(p,r,c)=>tube(a,p,r,c,12);const r=readings(s),angle=s.angle*Math.PI/180;
 B(0,-.11,0,8,.22,5,[.59,.67,.71]);
 if(s.mode==="ruler"||s.mode==="square"){
  const scale=.02,x0=-3;
  B(0,.63,-.04,6.22,.69,.15,steel);
  for(let i=0;i<=300;i++){let h=i%10===0?.29:i%5===0?.19:.11;B(x0+i*scale,.91-h/2,.045,i%10===0?.013:.008,h,.012,dark)}
  for(let i=0;i<=30;i++)B(x0+i*.2,.36,.045,.052,.052,.012,i%5===0?blue:steel);
  const l=s.part*scale,xx=x0+s.offset*scale;
  if(s.mode==="ruler"){
   B(xx+l*Math.cos(angle)/2,1.11+l*Math.sin(angle)/2,.16,l,.28,.32,blue,angle);
   E(xx,1.11,.35,.044,.044,.035,green);E(xx+l*Math.cos(angle),1.11+l*Math.sin(angle),.35,.044,.044,.035,red);
   for(const x of [xx,x0+r.rulerEnd*scale])B(x,.94,.075,.014,.12,.025,red);
  }else{
   B(-2,1.98,.12,.32,2.6,.30,dark);B(-.65,.85,.12,3,.32,.30,dark);
   B(-1.74,1.50,.31,.10,1.02,.08,steel);B(-1.19,.99,.31,1.02,.10,.08,steel);
   B(-.15,1.16,.23,2.3,.28,.31,blue,angle);
  }
 }else{
  const sc=1.16,x0=-r.room*sc/2,wall=x0+r.room*sc,zEnd=r.room*Math.tan(angle)*sc;
  B(wall+.10,1.15,0,.20,2.30,4.8,wood);for(let j=0;j<5;j++)B(wall-.012,.25+j*.44,0,.024,.024,4.6,dark);
  if(s.mode==="tape"){
   const ext=r.room/Math.cos(angle)*sc*s.extension,ex=x0+ext*Math.cos(angle),ez=ext*Math.sin(angle);
   // Casing travels while hook remains at origin. Rotating drum has a constant effective radius in this teaching model.
   B(x0,.19,0,.10,.38,.38,steel);B(x0-.04,.40,0,.18,.08,.37,steel);
   const mid=[(x0+ex)/2,.19,ez/2];
   // ribbon built from 1 cm visual scale segments, with crosswise tick geometry.
   const dx=Math.cos(angle),dz=Math.sin(angle),half=.11,n=Math.floor(r.room/Math.cos(angle)*s.extension*100);
   const strip=(u,v,col,y)=>{const p=[x0+u*dx,y,u*dz],q=[x0+v*dx,y,v*dz],A=[p[0]-half*dz,y,p[2]+half*dx],D=[p[0]+half*dz,y,p[2]-half*dx],B1=[q[0]-half*dz,y,q[2]+half*dx],C1=[q[0]+half*dz,y,q[2]-half*dx];for(const k of [A,B1,C1,A,C1,D]){a.push(...k,...col);(a.normals||(a.normals=[])).push(0,1,0)}};
   strip(0,ext,gold,.19);
   for(let i=0;i<=n;i++){const u=i*.01*sc;if(u>ext)break;strip(u,Math.min(ext,u+.0018),dark,.193)}
   B(ex,.76,ez,.86,1.02,.60,gold);B(ex,.28,ez,.90,.18,.64,black);
   const dzcover=s.exploded?.92:.32;
   B(ex,.76,ez+dzcover,.90,.98,.12,black);
   if(s.exploded){
    // Reel axis is z; ring and spokes lie in the x-y plane.
    const turn=r.room/Math.cos(angle)*s.extension/.025;
    const p=Array.from({length:49},(_,i)=>[ex+.36*Math.cos(i*Math.PI/24),.76+.36*Math.sin(i*Math.PI/24),ez+.33]);
    T(p,.052,steel);
    for(let i=0;i<6;i++){const u=turn+i*Math.PI/3;T([[ex,.76,ez+.33],[ex+.31*Math.cos(u),.76+.31*Math.sin(u),ez+.33]],.036,dark)}
    const spring=Array.from({length:85},(_,i)=>{const u=i/84*Math.PI*7+turn,rr=.07+.22*i/84;return [ex+rr*Math.cos(u),.76+rr*Math.sin(u),ez+.40]});T(spring,.014,steel);
   }
   B(ex-.39,.23,ez,.12,.17,.30,steel);B(ex,.99,ez+.29,.30,.19,.04,red);
  }else{
   const front=x0+.12*sc,ze=r.room*Math.tan(angle)*sc;const first=a.length;
   B((x0+front)/2,.62,0,.12*sc,.28,.43,dark);B((x0+front)/2,.78,0,.12*sc,.04,.39,blue);
   // Exaggerated casing detail is labeled; reference marks retain exact axial geometry.
   B((x0+front)/2,.56,0,.13,.10,.37,black);
   E(front+.008,.65,-.11,.022,.053,.053,red);E(front+.008,.65,.11,.022,.065,.065,steel);
   B((x0+front)/2,.812,-.07,.10,.015,.17,green);B((x0+front)/2,.815,.11,.075,.02,.09,red);
   E(s.reference==="rear"?x0:front,.43,0,.035,.035,.035,green);
   // Rotate the device and its normals about the rear reference in the floor plane.
   for(let i=first;i<a.length;i+=6){const x=a[i]-x0,z=a[i+2],n=i/2,nx=a.normals[n],nz=a.normals[n+2];a[i]=x0+x*Math.cos(angle)-z*Math.sin(angle);a[i+2]=x*Math.sin(angle)+z*Math.cos(angle);a.normals[n]=nx*Math.cos(angle)-nz*Math.sin(angle);a.normals[n+2]=nx*Math.sin(angle)+nz*Math.cos(angle)}
   const fx=x0+.12*sc*Math.cos(angle),fz=.12*sc*Math.sin(angle);
   if(s.power&&s.aim){T([[fx,.65,fz],[wall,.65,ze]],.013,red);const f=1-Math.abs((time%2)-1);E(fx+(wall-fx)*f,.65,fz+(ze-fz)*f,.045,.045,.045,white);E(wall-.018,.65,ze,.024,.075,.075,red)}
  }
 }
 return a;
}
function create(canvas,status){return window.EDU_CGI.create(canvas,status,geometry,s=>({target:.85,plane:0,x:4,z:2.5,shadow:true}))}
window.EDU_R11_MODEL={readings,geometry,create};})();
