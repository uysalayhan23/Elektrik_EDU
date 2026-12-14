'use strict';
window.EDU_R28_MODEL=(function factory(C){
 const tau=2*Math.PI,heads=['slot','ph','pz','torx','hexsocket','hex'],types=['sheet','wood','bolt'],materials=['sheet','wood','bolt'],pitches=[1,1.5,2],targets=[3,6,9],steel=[.68,.72,.76],dark=[.36,.40,.44],zinc=[.74,.75,.70],wood=[.62,.40,.23];
 const initial=()=>({type:'bolt',material:'bolt',head:'hexsocket',tool:'hexsocket',pitch:1.5,target:6,turns:0,flags:Array(6).fill(false),cut:true,exploded:false,light:true});
 const valid=s=>!!s&&typeof s==='object'&&!Array.isArray(s)&&types.includes(s.type)&&materials.includes(s.material)&&heads.includes(s.head)&&heads.includes(s.tool)&&pitches.includes(s.pitch)&&targets.includes(s.target)&&Number.isFinite(s.turns)&&s.turns>=0&&s.turns<=s.target/s.pitch&&Array.isArray(s.flags)&&s.flags.length===6&&Array.from(s.flags).every(x=>typeof x==='boolean')&&['cut','exploded','light'].every(k=>typeof s[k]==='boolean');
 function gate(s){if(!valid(s))return ['Geçersiz model girdisi'];const e=[];if(s.type!==s.material)e.push('Malzemeye uygun vida ailesi seçilmedi.');if(s.head!==s.tool)e.push('Baş ve takım geometrisi eşleşmiyor.');if(!s.flags.every(Boolean))e.push('Altı hazırlık kontrolü tamamlanmadı.');if(s.exploded)e.push('Ayırma incelemesinde hareket kapalı.');return e}
 function physics(s){if(!valid(s))throw Error('Geçersiz durum');return {travel:s.pitch*s.turns,angle:tau*s.turns,limit:s.target/s.pitch,remaining:Math.max(0,s.target-s.pitch*s.turns),done:s.turns===s.target/s.pitch}}
 function tick(s,delta){if(gate(s).length||!Number.isFinite(delta))return s;return {...s,turns:Math.max(0,Math.min(s.target/s.pitch,s.turns+delta))}}
 function change(s,k,v){if(!valid(s))return s;if(['cut','exploded','light'].includes(k))return typeof v==='boolean'?{...s,[k]:v}:s;if(!['type','material','head','tool','pitch','target','flags'].includes(k))return s;if(s.turns!==0&&k!=='flags')return s;const n={...s,[k]:v};return valid(n)?(k==='flags'?{...n,flags:v.slice()}:n):s}
 const wrap=x=>x-Math.floor(x),radial=(a,b,p)=>wrap(b/p+a/tau);
 // +azimuth is clockwise viewed from the head (+Y); downward travel adds to local axial y.
 // Right-hand thread: local y/p + local azimuth/tau stays constant at fixed world points.
 function profile(q){return Math.max(0,Math.min(1,(.38-Math.abs(q-.5))/.26))}
 function socketRadius(h,a){const square=angle=>1/Math.max(Math.abs(Math.cos(angle)),Math.abs(Math.sin(angle)));const rect=(angle,x,y)=>1/Math.max(Math.abs(Math.cos(angle))/x,Math.abs(Math.sin(angle))/y);if(h==='slot')return rect(a,1,.22);if(h==='ph'||h==='pz'){const cross=Math.max(rect(a,1,.25),rect(a-Math.PI/2,1,.25));return h==='pz'?Math.max(cross,rect(a-Math.PI/4,.67,.11),rect(a+Math.PI/4,.67,.11)):cross}if(h==='torx')return .79+.20*Math.cos(6*a);if(h==='hexsocket'||h==='hex')return Math.cos(Math.PI/6)/Math.cos(((a+Math.PI/6)% (Math.PI/3)+Math.PI/3)%(Math.PI/3)-Math.PI/6);throw Error('head')}
 function geometry(s){const r=physics(s),out=[];out.normals=[];out.surface=[];let finish=1,origin=0;const scale=.14,N=120,ang=r.angle,offset=r.travel*scale,seat=2.44,startTop=seat+s.target*scale,top=startTop-offset,major=s.type==='bolt'?.42:s.type==='sheet'?.38:.40,minor=s.type==='bolt'?.33:s.type==='sheet'?.27:.24,pp=s.pitch*scale,len=3.0,headR=.69,headH=.40;
 origin=top;
 function tri(a,b,c,col){const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-12)return;for(const x of [a,b,c]){out.surface.push(x[0]/scale,(x[1]-origin)/scale,x[2]/scale,finish);out.push(...x,...col);out.normals.push(...n.map(x=>x/l))}}
 const quad=(a,b,c,d,col)=>{tri(a,b,c,col);tri(a,c,d,col)};
 // Both exposed faces of the retained z<=0 half must point toward +Z.
 const sectionFace=(a,b,c,d,col,flip)=>{const before=finish;finish=col===wood?0:2;if(flip){tri(a,c,b,col);tri(a,d,c,col)}else quad(a,b,c,d,col);finish=before};
 const pt=(a,y,rad)=>[rad*Math.cos(a),y,rad*Math.sin(a)];
 function surface(fn,ny,n=N,start=0,end=tau,reverse=false,col=steel){for(let j=0;j<ny;j++)for(let i=0;i<n;i++){let a=start+(end-start)*i/n,b=start+(end-start)*(i+1)/n,u=j/ny,v=(j+1)/ny;const A=fn(a,u),B=fn(b,u),D=fn(a,v),E=fn(b,v);if(reverse)quad(A,D,E,B,col);else quad(A,B,E,D,col)}}
 // A closed radial flank profile, not a round wire wound on a cylinder.
 const taper=y=>s.type==='bolt'?1:Math.min(1,.15+(.85*y/.62));
 const screwRadius=(a,y)=>(minor+(major-minor)*profile(radial(a-ang,y,pp)))*taper(y);
 surface((a,t)=>{const y=t*len;return pt(a,top-len+y,screwRadius(a,y))},Math.ceil(len/pp*10),72,0,tau,true,steel);
 surface((a,t)=>pt(a,top-len,screwRadius(a,0)*t),1,N,0,tau,true,dark);
 const outer=a=>headR*(s.head==='hex'?socketRadius('hex',a-ang):1);
 const inner=a=>s.head==='hex'?0:.40*socketRadius(s.head,a-ang);
 surface((a,t)=>pt(a,top+t*headH,outer(a)*(t<.1?.95:1)),4,N,0,tau,true,zinc);
 surface((a,t)=>pt(a,top+headH,inner(a)+(outer(a)-inner(a))*t),1,N,0,tau,false,zinc);
 surface((a,t)=>pt(a,top,minor+(outer(a)-minor)*t),1,N,0,tau,true,dark);
 if(s.head!=='hex'){surface((a,t)=>pt(a,top+headH-.24+t*.24,inner(a)),1,N,0,tau,false,dark);surface((a,t)=>pt(a,top+headH-.24,inner(a)*t),1,N,0,tau,false,dark)}
 // Exact shared angular profile for the ideal internal thread, with explicit clearance.
 const gap=s.exploded?.65:0,lower=1.05-gap,upper=1.75-gap,sector=s.cut?Math.PI:tau;
 origin=lower;
 if(s.material==='bolt'){
 const bore=(a,y)=>minor+.025+(major-minor)*profile(radial(a,y-(startTop-len),pp));
 const ext=a=>.86*socketRadius('hex',a),stations=Math.ceil((upper-lower)/pp*12);
 surface((a,t)=>pt(a,lower+(upper-lower)*t,ext(a)),1,60,Math.PI,Math.PI+sector,true,zinc);
 surface((a,t)=>{const y=lower+(upper-lower)*t;return pt(a,y,bore(a,y+gap))},stations,60,Math.PI,Math.PI+sector,false,dark);
 for(const y of [lower,upper])surface((a,t)=>pt(a,y,bore(a,y+gap)+(ext(a)-bore(a,y+gap))*t),1,60,Math.PI,Math.PI+sector,y===lower,zinc);
 if(s.cut)for(const a of [Math.PI,Math.PI+sector])for(let j=0;j<stations;j++){const y=lower+(upper-lower)*(j/stations),Y=lower+(upper-lower)*((j+1)/stations);sectionFace(pt(a,y,bore(a,y+gap)),pt(a,Y,bore(a,Y+gap)),pt(a,Y,ext(a)),pt(a,y,ext(a)),zinc,a!==Math.PI)}
 }
 // Two ideal coupons with real open bore, radial-to-square surface; section exposes fastener.
 for(const [y,h] of [[2.22,.22],[1.98-gap,.22]]){origin=y;finish=s.material==='wood'?0:1;const start=s.cut?Math.PI:0,end=s.cut?tau:tau,rr=major+.055,edge=a=>1.7/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),col=s.material==='wood'?wood:[.48,.58,.65];for(const yy of [y,y+h])surface((a,t)=>pt(a,yy,rr+(edge(a)-rr)*t),1,60,start,end,yy===y,col);surface((a,t)=>pt(a,y+h*t,rr),1,60,start,end,false,dark);surface((a,t)=>pt(a,y+h*t,edge(a)),1,60,start,end,true,col);if(s.cut)for(const a of [start,end])sectionFace(pt(a,y,rr),pt(a,y,edge(a)),pt(a,y+h,edge(a)),pt(a,y+h,rr),col,a===start)}
 // Matching tool is seated on the rotating head; incompatible tools stay apart.
 const matched=s.head===s.tool&&!s.exploded,tx=matched?0:2.65,ty=matched?top+headH-.18:2.55,toolAng=matched?ang:0;
 finish=0;origin=ty;
 const toolPt=(a,y,rad)=>[tx+rad*Math.cos(a),y,rad*Math.sin(a)];
 if(s.tool!=='hex'){
 surface((a,t)=>toolPt(a,ty+t*.30,.38*socketRadius(s.tool,a-toolAng)),2,120,0,tau,true,steel);
 surface((a,t)=>toolPt(a,ty,.38*socketRadius(s.tool,a-toolAng)*t),1,120,0,tau,true,dark);
 if(C){C.cylinder(out,tx,ty+.60,0,.21,.66,steel,48);C.cylinder(out,tx,ty+1.20,0,.40,.62,[.12,.25,.30],48)}
 }else{
 // Open-ended wrench: two parallel jaws around the hex flats, open on +X.
 // Across-flat gap is derived from the same representative head geometry.
 const y=matched?top+headH*.55:ty,half=.69*Math.cos(Math.PI/6)+.045,ca=Math.cos(toolAng-Math.PI/6),sa=Math.sin(toolAng-Math.PI/6);
 function solidBox(x,z,w,d){const first=out.length;if(C)C.box(out,x,y,z,w,.22,d,steel);else return;for(let i=first;i<out.length;i+=6){const X=out[i],Z=out[i+2],nx=out.normals[i/2],nz=out.normals[i/2+2];out[i]=tx+ca*X-sa*Z;out[i+2]=sa*X+ca*Z;out.normals[i/2]=ca*nx-sa*nz;out.normals[i/2+2]=sa*nx+ca*nz}}
 const rear=-headR-.045-.14,front=.70,left=rear-.02,jawWidth=front-left,jawCenter=(front+left)/2;
 solidBox(jawCenter,half+.13,jawWidth,.26);solidBox(jawCenter,-half-.13,jawWidth,.26);solidBox(rear,0,.28,2*(half+.26));solidBox(rear-.78,0,1.35,.32);
 }

 return out}
 return {heads,types,materials,pitches,targets,initial,valid,gate,physics,tick,change,profile,radial,socketRadius,geometry,create:(canvas,status)=>C.create(canvas,status,geometry,()=>({target:1.9,plane:0,x:4,z:3,shadow:false}))}
})(window.EDU_CGI);
