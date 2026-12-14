'use strict';
(function(){
const C=window.EDU_CGI,TAU=Math.PI*2,mod=(x,m)=>((x%m)+m)%m;
function initial(){return {rpm:1200,marks:1,ppr:1,T:.5,mode:'optical',aligned:true,slip:0,scene:'lab',cut:false,phase:.37,time:0}}
function rates(s){const p=s.mode==='contact'?1:s.marks,shaft=s.rpm/60,driven=s.mode==='contact'?shaft*(1-s.slip/100):shaft,valid=s.mode==='contact'||s.aligned;return {p,shaft,driven,frequency:valid?driven*p:0,valid}}
function count(s,t=s.time){const r=rates(s),a=s.phase,b=a+r.frequency*Math.max(0,Math.min(t,s.T));return r.valid?Math.floor(b+1e-10)-Math.floor(a+1e-10):0}
function sample(s,t=s.time){const r=rates(s),x=Math.max(0,Math.min(t,s.T)),N=count(s,x),done=x>=s.T-1e-10,high=r.valid&&r.frequency>0&&mod(s.phase+r.frequency*x,1)<.18,step=60/(s.ppr*s.T);return {N,done,high,valid:r.valid,step,rpm:done&&r.valid?N*step:null,frequency:r.frequency,shaftAngle:TAU*(r.shaft*x+s.phase/r.p),headAngle:TAU*(r.driven*x+s.phase/r.p)}}
function edges(s){const f=rates(s).frequency;if(f<=0)return [];const a=[];for(let k=Math.floor(s.phase)+1;k<=Math.floor(s.phase+f*s.T+1e-10);k++){const t=(k-s.phase)/f;if(t>0&&t<=s.T+1e-10)a.push(Math.min(t,s.T))}return a}
function rotateZ(mesh,x,y,z,ang){const c=Math.cos(ang),s=Math.sin(ang);for(let i=0,j=0;i<mesh.length;i+=6,j+=3){const X=mesh[i]-x,Y=mesh[i+1]-y,nx=mesh.normals[j],ny=mesh.normals[j+1];mesh[i]=x+X*c-Y*s;mesh[i+1]=y+X*s+Y*c;mesh.normals[j]=nx*c-ny*s;mesh.normals[j+1]=nx*s+ny*c}return mesh}
function append(a,b){for(const v of b)a.push(v);for(const n of b.normals)(a.normals||(a.normals=[])).push(n)}
function axial(a,x,y,z,r,h,col,n=48){const b=[];C.cylinder(b,x,0,0,r,h,col,n);for(let i=0,j=0;i<b.length;i+=6,j+=3){const yy=b[i+1],zz=b[i+2],ny=b.normals[j+1],nz=b.normals[j+2];b[i+1]=y-zz;b[i+2]=z+yy;b.normals[j+1]=-nz;b.normals[j+2]=ny}append(a,b)}
function mark(a,x,y,z,w,h,col){for(const p of [[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]]){a.push(...p,...col);(a.normals||(a.normals=[])).push(0,0,1)}}
function digits(a,str,x,y,z,scale,col){const glyph={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg','-':'g','.':'p'},seg={a:[0,.082,.079,.017],b:[.039,.041,.017,.069],c:[.039,-.041,.017,.069],d:[0,-.082,.079,.017],e:[-.039,-.041,.017,.069],f:[-.039,.041,.017,.069],g:[0,0,.079,.017],p:[.04,-.082,.018,.018]};for(const [i,ch] of [...str].entries())for(const k of glyph[ch]||''){const [dx,dy,w,h]=seg[k];mark(a,x+((i-(str.length-1)/2)*.135+dx)*scale,y+dy*scale,z,w*scale,h*scale,col)}}
function geometry(s){const a=[],B=(...p)=>C.box(a,...p),Z=(...p)=>axial(a,...p),T=(p,r,c)=>C.tube(a,p,r,c,12),steel=[.72,.77,.81],navy=[.13,.29,.42],dark=[.08,.12,.16],gold=[.85,.62,.21],green=[.18,.48,.30],silver=[.91,.94,.94],red=[.85,.19,.12],v=sample(s),disp=v.rpm===null?'----':String(v.rpm);
 B(0,-.12,0,8,.24,5,[.58,.65,.69]);
 if(s.scene==='device'){
 B(-.7,1.65,0,1.85,2.8,.60,navy);B(-.7,1.65,.32,1.62,2.57,.10,dark);
 if(s.cut){B(-.7,1.64,.42,1.42,2.37,.075,green);if(s.mode==='contact'){Z(-.7,2.63,.55,.31,.20,steel);Z(-.7,2.63,.69,.13,.14,dark);const b=[];C.box(b,-.7,2.85,.68,.09,.11,.08,gold);append(a,rotateZ(b,-.7,2.63,.68,-v.headAngle));T([[-.7,2.32,.49],[-.7,1.65,.48]],.014,gold)}else for(const x of [-1.03,-.37]){Z(x,2.65,.55,.15,.24,x<-.7?red:steel);B(x,2.35,.48,.23,.20,.08,dark);T([[x,2.23,.48],[x,1.65,.48],[-.7,1.65,.48]],.014,gold)}B(-.7,1.65,.49,.45,.43,.12,dark);for(let i=0;i<8;i++){B(-1+i*.085,1.90,.49,.035,.14,.035,gold);B(-1+i*.085,1.40,.49,.035,.14,.035,gold)}for(const x of [-1.05,-.35]){C.cylinder(a,x,.68,.48,.16,.62,steel,32);C.cylinder(a,x,1.01,.48,.07,.05,gold,32)}B(1.65,1.65,.1,1.68,2.65,.18,navy);B(1.65,2.15,.22,1.30,.49,.06,[.68,.80,.56]);digits(a,disp,1.65,2.15,.26,1.8,dark);B(1.65,1.45,.23,.45,.35,.12,gold)}
 else{B(-.7,2.12,.39,1.36,.55,.07,[.66,.80,.56]);digits(a,disp,-.7,2.12,.44,1.8,dark);B(-.7,1.40,.4,.56,.34,.12,gold);for(const x of [-1.05,-.35])B(x,.90,.40,.35,.24,.10,steel);if(s.mode==='optical'){Z(-1.02,2.81,.39,.15,.19,red);Z(-.38,2.81,.39,.15,.19,steel)}else{Z(-.7,2.85,.38,.24,.18,steel);C.cylinder(a,-.7,3.2,.38,.14,.58,dark,32)}}return a}
 // Induction motor teaching geometry, z-axis shaft, rigid frame and cooling fins.
 const cx=-.90,cy=1.65;B(cx,.32,-.65,2.75,.36,2.15,navy);Z(cx,cy,-.63,1.08,1.75,navy,64);Z(cx,cy,.29,1.12,.18,steel,64);Z(cx,cy,-1.56,1.03,.14,dark);
 for(let i=0;i<20;i++){const u=i*TAU/20;T([[cx+1.10*Math.sin(u),cy+1.10*Math.cos(u),-1.38],[cx+1.10*Math.sin(u),cy+1.10*Math.cos(u),.12]],.045,steel)}
 for(let i=0;i<6;i++){const u=i*TAU/6;Z(cx+.93*Math.sin(u),cy+.93*Math.cos(u),.405,.065,.10,dark,32)}
 B(cx,2.87,-.60,.83,.46,.85,navy);B(cx,3.12,-.60,.92,.10,.94,steel);
 Z(cx,cy,.77,.21,.80,steel);Z(cx,cy,1.13,.81,.15,dark,64);Z(cx,cy,1.23,.23,.12,steel);
 // Disk marks occupy the same phase interval as the ideal pulse train; first edge enters fixed top sensing point.
 const p=s.mode==='contact'?1:s.marks;
 for(let k=0;k<p;k++){const b=[],ang=v.shaftAngle+k*TAU/p,arc=.18*TAU/p,rr=.65;const n=12;for(let i=0;i<n;i++){const u=ang-arc*i/n,w=ang-arc*(i+1)/n;const P=(r,t)=>[cx+r*Math.sin(t),cy+r*Math.cos(t),1.214];for(const q of [P(rr-.09,u),P(rr+.09,u),P(rr+.09,w),P(rr-.09,u),P(rr+.09,w),P(rr-.09,w)]){b.push(...q,...silver);(b.normals||(b.normals=[])).push(0,0,1)}}append(a,b)}
 if(s.mode==='optical'){
 const tx=cx,ty=cy+.65;B(tx,ty,2.05,.72,.47,.55,navy);Z(tx-.15,ty,1.74,.07,.10,red);Z(tx+.15,ty,1.74,.08,.10,steel);B(tx,ty+.35,2.14,.95,.22,.52,navy);T([[tx+.37,ty,2.1],[1.7,ty,2.1],[1.7,.45,2.1]],.045,steel);
 if(s.aligned){T([[tx-.15,ty,1.68],[tx,ty,1.22]],.012,red);if(v.high)T([[tx,ty,1.22],[tx+.15,ty,1.68]],.019,[.25,.83,.45])}else B(tx,ty,1.50,.45,.32,.065,[.39,.32,.25]);
 }else{Z(cx,cy,1.45,.19,.30,dark);Z(cx,cy,1.72,.28,.27,steel);const b=[];C.box(b,cx,cy+.21,1.86,.13,.14,.07,gold);append(a,rotateZ(b,cx,cy,1.86,-v.headAngle));B(cx,cy,2.10,.70,.58,.45,navy)}
 B(1.92,1.22,.53,1.32,1.88,.40,navy);B(1.92,1.62,.77,1.12,.42,.06,[.67,.79,.58]);digits(a,disp,1.92,1.62,.81,1.4,dark);B(1.92,1.03,.77,.48,.28,.10,gold);return a
}
function create(canvas,status){return C.create(canvas,status,geometry,s=>({target:s.scene==='device'?1.65:1.6,plane:0,x:4,z:2.5,shadow:true}))}
window.EDU_R16_MODEL={initial,rates,count,sample,edges,geometry,create};
})();
