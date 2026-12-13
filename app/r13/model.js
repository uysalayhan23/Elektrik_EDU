'use strict';
(function(){
function read(s){const t=s.steps;return {gap:t/100,turns:t/50,angle:t*2*Math.PI/50,main:Math.floor(t/50)*.5,division:t%50,display:(t+s.zero)/100}}
function move(s,delta,ratchet=false){if(s.locked||!Number.isInteger(delta))return {...s};const limit=s.present?s.size:0,target=Math.max(limit,Math.min(2500,s.steps+delta));return {...s,steps:target,clicks:ratchet&&delta<0&&target===limit?s.clicks+Math.max(0,limit-(s.steps+delta)):s.clicks}}
function axial(a,x1,x2,y,z,r,inner,col,start=0,end=2*Math.PI){
 const n=Math.max(12,Math.round((end-start)*16)),p=(x,rr,u)=>[x,y+rr*Math.sin(u),z+rr*Math.cos(u)],normal=u=>[0,Math.sin(u),Math.cos(u)];
 function q(ps,ns){for(const i of [0,1,2,0,2,3]){a.push(...ps[i],...col);(a.normals||(a.normals=[])).push(...ns[i])}}
 for(let i=0;i<n;i++){const u=start+(end-start)*i/n,v=start+(end-start)*(i+1)/n,nu=normal(u),nv=normal(v);
 q([p(x1,r,u),p(x2,r,u),p(x2,r,v),p(x1,r,v)],[nu,nu,nv,nv]);
 if(inner>0)q([p(x1,inner,v),p(x2,inner,v),p(x2,inner,u),p(x1,inner,u)],[nv.map(k=>-k),nv.map(k=>-k),nu.map(k=>-k),nu.map(k=>-k)]);
 for(const [x,nx] of [[x1,-1],[x2,1]])q([p(x,r,u),p(x,r,v),p(x,inner,v),p(x,inner,u)],Array(4).fill([nx,0,0]));
 }
 if(end-start<6.28)for(const [u,sign] of [[start,-1],[end,1]])q([p(x1,inner,u),p(x2,inner,u),p(x2,r,u),p(x1,r,u)],Array(4).fill([0,sign*Math.cos(u),-sign*Math.sin(u)]));
}
function geometry(s){
 const a=[],{box,tube}=window.EDU_CGI,B=(...p)=>box(a,...p),T=(p,r,c)=>tube(a,p,r,c,12),R=read(s),S=.09,Y=1.6,z=0,fixed=-2.25,moving=fixed+R.gap*S,edge=.35+R.gap*S,sep=s.view==="exploded"?Math.max(0,Math.min(1,Number.isFinite(s.separation)?s.separation:1)):0,thimbleShift=sep*(3.25-edge),ratchetShift=thimbleShift+sep*.60,cut=s.view!=="assembled",start=cut?Math.PI*.5:0,end=cut?Math.PI*1.5:2*Math.PI;
 const steel=[.73,.78,.81],dark=[.10,.16,.21],blue=[.16,.32,.47],gold=[.76,.52,.19],green=[.24,.68,.43],orange=[.94,.52,.12],white=[.90,.92,.90],color=(id,c)=>s.part===id?orange:c;
 const cyl=(x1,x2,r,i,c,st=0,en=2*Math.PI,zz=z)=>axial(a,x1,x2,Y,zz,r,i,c,st,en);
 B(.8,-.12,0,10,.24,4.5,[.62,.68,.72]);
 // U-shaped continuous frame: curved centerline, machined bosses and badge.
 const framePts=[];for(let i=0;i<=48;i++){const u=Math.PI+i*Math.PI/48;framePts.push([-.95+1.95*Math.cos(u),1.6+1.08*Math.sin(u),0])}
 T(framePts,.27,color("frame",blue));T(framePts.map(p=>[p[0],p[1],.18]),.085,color("frame",[.22,.41,.56]));
 cyl(-3.13,-2.75,.35,0,color("frame",blue));cyl(-2.90,fixed,.16,0,color("anvil",steel));cyl(fixed-.06,fixed,.165,0,color("anvil",dark));
 cyl(.78,1.22,.38,0,color("frame",blue),start,end);
 B(-.95,.52,.28,1.35,.20,.065,dark);B(-.95,.52,.32,1.12,.11,.015,steel);
 // fixed sleeve remains in world coordinates; moving front face and spindle share opening.
 cyl(moving,.92+R.gap*S,.13,0,color("spindle",steel));
 cyl(moving,moving+.045,.135,0,color("spindle",dark));
 // Kovan 0.5 mm spacing; marks occluded by moving thimble in assembled view.
 cyl(.30,3.0,.26,.18,color("sleeve",steel),start,end);
 function mark(x,y,z,w,h,c){for(const p of [[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]]){a.push(...p,...c);(a.normals||(a.normals=[])).push(0,0,1)}}
 if(!cut){for(let i=0;i<=50;i++){const x=.35+i*.5*S;if(x>edge+1e-7)continue;mark(x,Y+(i%2===0?.09:-.09),.254,.008,.085,dark)}mark((.35+edge)/2,Y,.263,Math.max(.004,edge-.35),.009,dark)}
 // Helical thread: scaled 0.5 mm pitch, follows translation and rotation.
 if(cut){
 const p=[];for(let i=0;i<=720;i++){const t=i/24*2*Math.PI,u=t+R.angle;p.push([.94+R.gap*S+i/24*.5*S,Y+.175*Math.sin(u),.175*Math.cos(u)])}
 cyl(.90+R.gap*S,2.32+R.gap*S,.13,0,color("screw",steel));T(p,.012,color("screw",gold));
 cyl(1.12,1.46,.29,.19,color("screw",gold),Math.PI*.52,Math.PI*1.48);
 }
 // thimble sleeve follows the spindle; 50 marks rotate with angle. Back half only in section.
 cyl(edge+thimbleShift,edge+1.75+thimbleShift,.37,.28,color("thimble",steel),start,end);
 cyl(edge+1.05+thimbleShift,edge+1.85+thimbleShift,.42,.30,color("thimble",dark),start,end);
 for(let i=0;i<50;i++){const u=(i-R.division)*2*Math.PI/50;const a0=(u%(2*Math.PI)+2*Math.PI)%(2*Math.PI);if(cut&&(a0<start||a0>end))continue;const length=i%5===0?.23:.11;T([[edge+.035+thimbleShift,Y+.376*Math.sin(u),.376*Math.cos(u)],[edge+.035+length+thimbleShift,Y+.376*Math.sin(u),.376*Math.cos(u)]],.009,dark)}
 for(let i=0;i<36;i++){const u=i*Math.PI/18+R.angle;if(cut&&Math.cos(u)>0)continue;T([[edge+1.10+thimbleShift,Y+.424*Math.sin(u),.424*Math.cos(u)],[edge+1.80+thimbleShift,Y+.424*Math.sin(u),.424*Math.cos(u)]],.014,steel)}
 // Ratchet rotates independently after contact; representative teeth, not calibrated clutch.
 const rx=edge+1.88+ratchetShift; cyl(rx,rx+.55,.28,.13,color("ratchet",dark),0,2*Math.PI);
 for(let i=0;i<18;i++){const u=i*2*Math.PI/18+R.angle+s.clicks*Math.PI/9;T([[rx+.03,Y+.283*Math.sin(u),.283*Math.cos(u)],[rx+.52,Y+.283*Math.sin(u),.283*Math.cos(u)]],.012,color("ratchet",steel))}
 const markerAngle=R.angle+s.clicks*Math.PI/9;T([[rx+.12,Y+.29*Math.sin(markerAngle),.29*Math.cos(markerAngle)],[rx+.40,Y+.29*Math.sin(markerAngle),.29*Math.cos(markerAngle)]],.021,orange);
 if(cut){for(let i=0;i<12;i++){const u=i*Math.PI/6+R.angle;const zz=.23*Math.cos(u),yy=Y+.23*Math.sin(u);B(rx-.11,yy,zz,.12,.045,.045,gold)}cyl(rx-.28,rx-.04,.21,.13,color("ratchet",steel),start,end)}
 B(.78,1.98,.02,.22,.15,.23,color("lock",s.locked?orange:dark),s.locked?.8:-.6);B(1.04,1.92,.29,.16,.12,.04,color("adjust",gold));
 if(s.digital){B(.65,1.22,.37,1.20,.63,.20,dark);B(.65,1.30,.485,.95,.30,.025,[.67,.81,.62]);const digits=R.display.toFixed(2),glyph={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg','-':'g','.':'p'},seg={a:[0,.08,.08,.016],b:[.04,.04,.016,.065],c:[.04,-.04,.016,.065],d:[0,-.08,.08,.016],e:[-.04,-.04,.016,.065],f:[-.04,.04,.016,.065],g:[0,0,.08,.016],p:[.04,-.08,.018,.018]};for(const [i,ch] of [...digits].entries())for(const k of glyph[ch]||''){const [dx,dy,w,h]=seg[k];mark(.65+(i-(digits.length-1)/2)*.135+dx,1.30+dy,.502,w,h,dark)}B(.37,1.01,.49,.25,.11,.035,green);B(.92,1.01,.49,.25,.11,.035,steel)}
 if(s.present){const d=s.size/100*S;B(fixed+d/2,Y,0,d,.48,.48,[.72,.39,.16]);}
 return a;
}
function create(canvas,status){return window.EDU_CGI.create(canvas,status,geometry,s=>({target:1.15,plane:0,x:5,z:2.25,shadow:true}))}
window.EDU_R13_MODEL={read,move,geometry,create};})();
