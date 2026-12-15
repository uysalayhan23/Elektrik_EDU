'use strict';(function(){
const C=window.EDU_CGI,R11=window.EDU_R11_MODEL,R12=window.EDU_R12_MODEL, samples=[{id:'A',head:150,flat:90,headDepth:44,headHeight:26,handle:240,width:38.4,depth:32.6},{id:'B',head:168,flat:98,headDepth:48.2,headHeight:30.4,handle:285,width:41.6,depth:35.8}];
const fields=[['A','Baş toplam boyu','head','front','x'],['B','Baş düz bölüm boyu','flat','front','x'],['C','Sap genişliği','width','front','x'],['D','Baş derinliği','headDepth','side','z'],['E','Baş yüksekliği','headHeight','side','y'],['F','Açıkta kalan sap boyu','handle','side','y'],['G','Sap yan genişliği','depth','side','z'],['H','Sap genişliği (alt görünüş)','width','bottom','x'],['I','Baş derinliği (alt görünüş)','headDepth','bottom','z']];
function initial(){return {sample:0,field:0,tool:'ruler',angle:0,offset:0,subtract:true,zero:.2,correct:true,n:50,safe:false,progress:0}}
function dimensions(s){return samples[s.sample]}
function endpoints(s){const d=dimensions(s),h=d.handle,t=d.headHeight,l=d.head/2,z=d.headDepth/2,w=d.width/2,g=d.depth/2;return [
[[-l,h+t,0],[l,h+t,0]],[[-l,h+t,0],[-l+d.flat,h+t,0]],[[-w,0,0],[w,0,0]],[[0,h+t,-z],[0,h+t,z]],[[0,h,-z],[0,h+t,-z]],[[0,0,-g],[0,h,-g]],[[0,0,-g],[0,0,g]],[[-w,0,0],[w,0,0]],[[0,h,-z],[0,h,z]]
][s.field]}
function measure(s){const d=dimensions(s),f=fields[s.field],L=d[f[2]],theta=s.angle*Math.PI/180;let value,q,start=0,end=0,raw=null,closed=null,range=s.tool==='caliper'?200:s.tool==='ruler'?300:1000,valid=L<=range;
 if(s.tool==='ruler'){const r=R11.readings({angle:s.angle,part:L,offset:s.offset,width:1,length:1,axis:'width',reference:'rear'});start=s.offset;end=Math.round(r.rulerEnd);value=s.subtract?r.rulerRead:end;q=1;valid=valid&&r.rulerEnd<=range}
 else if(s.tool==='tape'){const r=R11.readings({angle:s.angle,part:L,offset:0,width:L/1000,length:1,axis:'width',reference:'rear'});value=Math.round(r.tape*1000);end=value;q=1;valid=valid&&L/Math.cos(theta)<=range}
 else {const r=R12.reading({gap:L,n:s.n,digital:false,error:s.zero,tare:0});raw=r.raw;closed=r.zero;q=r.q;value=s.correct?r.corrected:r.raw}
 return {L,value,q,range,valid,start,end,raw,closed,delta:value-L};
}
function change(s,k,v){return {...s,[k]:v,progress:0}}
function tick(s,dt){return s.safe&&measure(s).valid&&Number.isFinite(dt)&&dt>=0?{...s,progress:Math.min(1,s.progress+dt)}:s}
function entry(s,answer){const r=measure(s),v=String(answer).trim();if(!s.safe||!r.valid||s.progress<1||!/^[-+]?\d+(?:[.,]\d+)?$/.test(v))return null;const x=Number(v.replace(',','.'));return Number.isFinite(x)&&Math.abs(x-r.value)<1e-7?{sample:s.sample,field:s.field,tool:s.tool,value:r.value,q:r.q,actual:r.L,delta:r.delta,angle:s.angle,offset:s.offset,subtract:s.subtract,zero:s.zero,correct:s.correct,n:s.n}:null}
function save(rows,r){return r?[...rows.filter(x=>x.sample!==r.sample||x.field!==r.field),r]:rows}
function compare(rows,sample,a,b){const x=rows.find(r=>r.sample===sample&&r.field===a),y=rows.find(r=>r.sample===sample&&r.field===b);if(!x||!y)return null;return {delta:Math.abs(x.value-y.value),overlap:Math.abs(x.value-y.value)<=(x.q+y.q)/2+1e-8}}
function geometry(s){const a=[],B=(...p)=>C.box(a,...p),T=(p,r,c)=>C.tube(a,p,r,c,12),d=dimensions(s),r=measure(s),steel=[.65,.71,.75],edge=[.43,.49,.54],wood=[.72,.49,.25],dark=[.10,.15,.19],blue=[.16,.38,.54],gold=[.88,.69,.22],green=[.15,.56,.38],red=[.76,.24,.16],sc=.016,h=d.handle,t=d.headHeight,l=d.head/2,w=d.width/2,g=d.depth/2,z=d.headDepth/2;
 // Hammer local mm coordinates. Rotate all geometry into front/side/bottom view with unit normals.
 const view=fields[s.field][3],map=(p)=>view==='side'?[p[2],p[1],-p[0]]:view==='bottom'?[p[0],p[2],-p[1]]:p;
 const focus=view==='bottom'?0:(h+t)/2,world=p=>{const q=map(p);return [q[0]*sc-1.2,(q[1]-focus)*sc+2.5,q[2]*sc+(view==='bottom'?h*sc*.5:0)]};
 const raw=[],put=(p,col,n)=>{raw.push(...p,...col);(raw.normals||(raw.normals=[])).push(...n)};
 function prism(rings,col){const n=rings[0].length;function tri(p,q,r,c){const u=q.map((x,i)=>x-p[i]),v=r.map((x,i)=>x-p[i]),k=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...k);if(len<1e-9)return;for(const x of [p,q,r])put(x,c,k.map(y=>y/len))}for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n,A=rings[j][i],B=rings[j][k],C=rings[j+1][k],D=rings[j+1][i];tri(A,B,C,col);tri(A,C,D,col)}for(const j of [0,rings.length-1])for(let i=1;i<n-1;i++)tri(rings[j][0],rings[j][j===0?i+1:i],rings[j][j===0?i:i+1],col)}
 // Constant-size oval grip with subtly tapered neck, end face uses exact widths.
 const grip=[0,3,h*.22,h*.80,h-4,h+t*.45].map((y,j)=>Array.from({length:40},(_,i)=>{const u=-2*Math.PI*i/40,k=j>=4?.86:1;return [w*k*Math.cos(u),y,g*k*Math.sin(u)]}));
 prism(grip,wood);const headR=[[-l,t,z],[-l+d.flat,t,z],[l,t*.28,z*.92]].map(([x,hh,zz])=>[[x,h+(t-hh)/2,-zz],[x,h+(t+hh)/2,-zz],[x,h+(t+hh)/2,zz],[x,h+(t-hh)/2,zz]]);prism(headR,steel);
 // Visible wood grain on grip; deterministic lines near surface, not dimension-changing.
 for(let j=0;j<16;j++){const u=j*Math.PI/8,p=[];for(let k=0;k<10;k++){const yy=8+k*(h*.76)/9,angle=u+.018*Math.sin(k+j);p.push(world([w*1.001*Math.cos(angle),yy,g*1.001*Math.sin(angle)]))}T(p,.003,[.49,.32,.16])}
 for(let i=0;i<raw.length;i+=6){const p=world(raw.slice(i,i+3)),n=map(raw.normals.slice(i/2,i/2+3));a.push(...p,...raw.slice(i+3,i+6));(a.normals||(a.normals=[])).push(...n)}
 B(0,-.12,0,10,.24,7,[.55,.63,.67]);
 // Exact dimension endpoints and offset double arrow, independent of instrument errors.
 const ep=endpoints(s).map(world),v=ep[1].map((x,i)=>x-ep[0][i]),len=Math.hypot(...v),u=v.map(x=>x/len),shift=[0,0,.55],p=ep[0].map((x,i)=>x+shift[i]),q=ep[1].map((x,i)=>x+shift[i]),side=Math.abs(u[1])>.5?[.1,0,0]:[0,.1,0];T([ep[0],p],.009,green);T([ep[1],q],.009,green);T([p,q],.012,green);for(const [tip,sign] of [[p,1],[q,-1]])for(const k of [-1,1])T([tip,tip.map((x,i)=>x+sign*.10*u[i]+k*side[i])],.014,green);
 // Separate reading plane at x-axis: instruments share mm scaling, not direct physical contact with hammer.
 const scale=.016,origin=-2.4,baseY=.62,Z=2.9,dist=r.L*scale,frac=s.progress,ang=s.angle*Math.PI/180;
 if(s.tool==='caliper'){
 const gap=r.valid?(r.L+(Math.min(200,r.L+28)-r.L)*(1-frac))*scale:3.2,xx=origin+gap;B(origin+1.6,baseY,Z,3.2,.24,.15,steel);for(let i=0;i<=200;i++)B(origin+i*scale,baseY+.08,Z+.081,.006,i%10===0?.08:.035,.009,dark);
 B(origin-.09,baseY+.34,Z,.18,.70,.21,steel);B(xx+.09,baseY+.34,Z,.18,.70,.21,steel);B(xx+Math.max(.80,s.n*.016+.18)/2-.04,baseY,Z+.11,Math.max(.80,s.n*.016+.18),.32,.15,blue);B(xx+.26,baseY+.22,Z,.19,.18,.20,edge);const vr=R12.reading({gap:gap/scale,n:s.n,digital:false,error:s.zero,tare:0}),vx=origin+vr.raw*scale;for(let i=0;i<=s.n;i++)B(vx+i*vr.vernierPitch*scale,baseY-.09,Z+.19,.006,i%5===0?.085:.04,.009,dark);
 if(r.valid)B(origin+dist/2,baseY+.42,Z,dist,.19,.18,wood);
 }else if(s.tool==='ruler'){
 const start=origin+s.offset*scale,end=start+dist*Math.cos(ang);B(origin+2.4,baseY,Z,4.8,.26,.14,steel);for(let i=0;i<=300;i++)B(origin+i*scale,baseY+.07,Z+.08,.006,i%10===0?.09:.04,.008,dark);
 B(start+dist/2*Math.cos(ang),baseY+.42+dist/2*Math.sin(ang),Z,dist,.11,.13,blue,ang);T([[start,baseY+.26,Z+.12],[start,baseY+.45,Z+.12]],.012,green);if(r.valid&&frac>0)B(start+(end-start)*frac,baseY+.14,Z+.13,.014,.25,.10,red);
 }else{
 const ext=r.valid?r.L/Math.cos(ang)*scale*frac:0,ex=origin+ext*Math.cos(ang),ez=Z-ext*Math.sin(ang);B(origin,baseY+.12,Z,.08,.21,.20,steel);if(ext>.0001)T([[origin,baseY+.14,Z],[ex,baseY+.14,ez]],.055,gold);B(ex,baseY+.38,ez,.55,.53,.36,gold);B(ex,baseY+.38,ez+.20,.40,.38,.07,dark);if(ext>.02)for(let i=0;i<Math.floor(ext/.16);i++){const x=origin+i*.16*Math.cos(ang),zz=Z-i*.16*Math.sin(ang);B(x,baseY+.20,zz,.01,.018,.08,dark)}
 }
 return a}
function create(canvas,status){return C.create(canvas,status,geometry,()=>({target:2,plane:0,x:5,z:3.5,shadow:true}))}
window.EDU_R22_MODEL={samples,fields,initial,dimensions,endpoints,measure,change,tick,entry,save,compare,geometry,create};})();
