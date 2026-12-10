'use strict';window.EDU_R28_DRIVE=(function drive(){
 const records={ph:{label:"PH2 — Wera 851/1 RH",length:25,af:6.35,shaft:4.2,source:"https://www.wera.de/en/tools/851-1-rh-bits",known:"PH2, 25 mm, Ø4,2 mm gövde, ¼ inç altıgen",estimated:"Uç kanat geometrisi, boyuna geçişler, örnek baş yuvası ve boşluk",finish:"steel"},pz:{label:"PZ2 — Wera 855/1 TiN",length:25,af:6.35,source:"https://www.wera.de/en/tools/855-1-tin-bits",known:"PZ2, 25 mm, ¼ inç altıgen, TiN kaplama",estimated:"Uç kanatları, ek çapraz kanatlar, geçişler, örnek yuva ve boşluk",finish:"tin"},torx:{label:"T25 — Wiha 01719",length:25,af:6.35,source:"https://st.sw.erp.digicat.wiha.com/int/en/tools/bits/wiha-sb-bits/wiha-standard-bit/torx/bit-set-standard-25-mm/24748",known:"T25, 25 mm, ¼ inç C6,3; Wiha tipik P-P 4,43 mm",pointToPoint:4.43,profileSource:"https://www.wihatools.com/pages/torx-sizes",estimated:"4,43 mm tipik karşılıklı tepe ölçüsü kaynaklı; kök, lob geçişi ve yuva temsilî, lisanslı hassas profil değil",finish:"steel"},hex:{label:"ISO 4017 M6 + GEDORE 894 10",af:10,headHeight:4,headHeightMin:3.85,headHeightMax:4.15,afMin:9.64,cornerMin:10.89,pitch:1,d:6,wrenchLength:105,wrenchNominalLength:106,jawAngle:15,jawWidth:22,jawThickness:4.5,source:"https://eshop.boellhoff.de/out/media/pdf/ISO_4017_Stahl_8.8_zdpb1___en.pdf",toolSource:"https://shop.gedore.com/en-at/6574090/",known:"M6 baş: s=10 mm azami, k=4 mm nominal, P=1 mm; anahtar: 10 mm, toplam 105 mm, nominal 106 mm, 15°, baş 22×4,5 mm",estimated:"Baş pahı, çene eğrileri, sap konturu; kaynaklı nominal ölçü gerçek toleranslı uyum değildir",finish:"phosphate"}};
 const tau=Math.PI*2,scale=.14,wrap=x=>x-Math.floor(x),hex=t=>Math.cos(Math.PI/6)/Math.cos(wrap(t/(Math.PI/3))*Math.PI/3-Math.PI/6),ids=Object.keys(records);
 const mats={steel:[.64,.68,.72,1,.32],tin:[.80,.63,.24,1,.28],zinc:[.73,.74,.70,1,.38],phosphate:[.25,.27,.29,.7,.66],floor:[.84,.87,.90,0,.9]};
 const rect=(a,x,z)=>1/Math.max(Math.abs(Math.cos(a))/x,Math.abs(Math.sin(a))/z);
 function profile(id,a){if(id==="ph"||id==="pz"){const main=Math.max(rect(a,2,.50),rect(a-Math.PI/2,2,.50));return id==="pz"?Math.max(main,rect(a-Math.PI/4,1.43,.27),rect(a+Math.PI/4,1.43,.27)):main}if(id==="torx")return (1.88+.43*Math.cos(6*a)+.045*Math.cos(12*a))*(records.torx.pointToPoint/2)/(1.88+.43+.045);if(id==="hex")return 5/Math.cos(Math.PI/6)*hex(a);throw Error("profile")}
 function taper(id,u){return id==="torx"?.94+.06*u:.63+.37*u}
 const tip=(id,a,u)=>profile(id,a)*taper(id,u);
 const recess=(id,a,u)=>tip(id,a,u)+.10;
 function initial(){return {head:"ph",tool:"ph",approach:0,angle:0,shadow:true,cut:false,cutAngle:0}}
 function valid(s){return ids.includes(s.head)&&ids.includes(s.tool)&&Number.isFinite(s.approach)&&s.approach>=0&&s.approach<=1&&Number.isFinite(s.angle)&&typeof s.shadow==="boolean"&&(s.cut===undefined||typeof s.cut==="boolean")&&(s.cutAngle===undefined||Number.isFinite(s.cutAngle))}
 function change(s,k,v){if(!["head","tool","approach","angle","shadow","cut","cutAngle"].includes(k))return s;const n={...s,[k]:v};if(!valid(n))return s;if(k==="head"||k==="tool")n.approach=0;if(n.head!==n.tool)n.approach=0;return n}
 function clearance(head,tool){if(head!==tool)return null;if(head==="hex")return 0;let min=Infinity;for(let i=0;i<360;i++)for(let j=0;j<=8;j++){let a=tau*i/360,u=j/8;min=Math.min(min,recess(head,a,u)-tip(tool,a,u))}return min}
 // Ideal mouth clearance in jaw-local coordinates; positive X is the open side.
 function jawClearance(approach){let min=Infinity;for(let i=0;i<720;i++){const a=tau*i/720,r=profile('hex',a),x=r*Math.cos(a)+20*(1-approach),z=r*Math.sin(a);if(x<=9){const back=x>=-4?5:Math.max(0,2.5*(x+6));min=Math.min(min,back-Math.abs(z))}}return min===Infinity?null:min}
 // Binary triangle silhouettes on the receiver, averaged over a finite set of light directions.
 function shadowRaster(a,extent=18,steps=72,directions=[[.45,.65],[.34,.65],[.56,.65],[.45,.54],[.45,.76]]){if(a.length%18||!(extent>0)||!Number.isInteger(steps)||steps<1||!directions.length)throw Error("shadow inputs");const n=steps+1,sum=new Float32Array(n*n),cell=2*extent/steps;for(const [lx,lz] of directions){const hit=new Uint8Array(n*n),project=i=>[(a[i]-(a[i+1]+.04)*lx+extent)/cell,(a[i+2]-(a[i+1]+.04)*lz+extent)/cell];for(let i=0;i<a.length;i+=18){const A=project(i),B=project(i+6),C=project(i+12),cross=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]),area=cross(A,B,C);if(Math.abs(area)<1e-10)continue;const xmin=Math.max(0,Math.ceil(Math.min(A[0],B[0],C[0]))),xmax=Math.min(steps,Math.floor(Math.max(A[0],B[0],C[0]))),zmin=Math.max(0,Math.ceil(Math.min(A[1],B[1],C[1]))),zmax=Math.min(steps,Math.floor(Math.max(A[1],B[1],C[1]))),sign=Math.sign(area);for(let z=zmin;z<=zmax;z++)for(let x=xmin;x<=xmax;x++){const p=[x,z];if(sign*cross(A,B,p)>=-1e-8&&sign*cross(B,C,p)>=-1e-8&&sign*cross(C,A,p)>=-1e-8)hit[z*n+x]=1}}for(let i=0;i<hit.length;i++)sum[i]+=hit[i]/directions.length}return sum}
 function wrenchSpan(mesh,angle=0){const t=angle+records.hex.jawAngle*Math.PI/180,c=Math.cos(t),s=Math.sin(t),a=[...(mesh.groups.jaw||[]),...(mesh.groups.handle||[])];let lo=Infinity,hi=-Infinity;for(let i=0;i<a.length;i+=3){const v=a[i]*c+a[i+2]*s;lo=Math.min(lo,v);hi=Math.max(hi,v)}return hi-lo}
 function mesh(s){if(!valid(s))throw Error("state");const a=[];a.normals=[];a.material=[];a.groups={};let group="head",mat=mats.zinc;
 function tri(A,B,C,material=mat){const u=B.map((x,i)=>x-A[i]),v=C.map((x,i)=>x-A[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-10)return;for(const p of [A,B,C]){a.push(...p,...material.slice(0,3));a.normals.push(...n.map(x=>x/l));a.material.push(...material.slice(3));(a.groups[group]||(a.groups[group]=[])).push(...p)}}
 const quad=(A,B,C,D,m)=>{tri(A,B,C,m);tri(A,C,D,m)};
 const pt=(t,y,r,x=0,z=0)=>[x+r*Math.cos(t),y,z+r*Math.sin(t)];
 function surface(fn,steps=1,N=144,rev=false,start=0,end=tau){for(let j=0;j<steps;j++)for(let i=0;i<N;i++){const t=start+(end-start)*i/N,T=start+(end-start)*(i+1)/N,u=j/steps,U=(j+1)/steps,A=fn(t,u),B=fn(T,u),C=fn(T,U),D=fn(t,U);rev?quad(A,D,C,B):quad(A,B,C,D)}}
 function flat(y,inner,outer,rev,x=0,z=0,start=0,end=tau){surface((t,u)=>pt(t,y,inner(t)+(outer(t)-inner(t))*u,x,z),1,144,rev,start,end)}
 const ang=s.angle,head=s.head,tool=s.tool,match=head===tool,approach=match?s.approach:0,hexHead=head==="hex",hr=hexHead?5/Math.cos(Math.PI/6):4.6,H=4;
 const out=(t,u)=>hexHead?profile("hex",t-ang)*(u>.85?1-.12*(u-.85)/.15:1):hr*(u>.9?1-.05*(u-.9)/.1:1);
 const start=s.cut?(s.cutAngle||0):0,end=start+(s.cut?Math.PI:tau);
 group="headOuter";surface((t,u)=>pt(t,H*u,out(t,u)),20,144,true,start,end);flat(0,()=>0,t=>out(t,0),true,0,0,start,end);
 if(hexHead){flat(H,()=>0,t=>out(t,1),false,0,0,start,end)}else{group="headRim";flat(H,t=>recess(head,t-ang,1),t=>out(t,1),false,0,0,start,end);group="recess";surface((t,u)=>pt(t,2+2*u,recess(head,t-ang,u)),12,144,false,start,end);flat(2,()=>0,t=>recess(head,t-ang,0),false,0,0,start,end)}
 // Section faces are solid radial strips, not a painted plane across the open socket.
 if(s.cut){group="section";const cutMat=[.60,.63,.67,1,.56];for(const t of [start,end])for(const [lo,hi,n,voided] of (hexHead?[[0,4,20,false]]:[[0,2,10,false],[2,4,60,true]])){for(let i=0;i<n;i++){const y=lo+(hi-lo)*i/n,Y=lo+(hi-lo)*(i+1)/n,inner=h=>voided?recess(head,t-ang,(h-2)/2):0,A=pt(t,y,inner(y)),B=pt(t,y,out(t,y/H)),C=pt(t,Y,out(t,Y/H)),D=pt(t,Y,inner(Y));if(t===start)quad(A,D,C,B,cutMat);else quad(A,B,C,D,cutMat)}}}
 if(tool!=="hex"){
 const d=records[tool],x=match?0:18,y=match?12-9.9*approach:0,toolAngle=match?ang:0,shaft=d.shaft?d.shaft/2:2.35,af=d.af,hexR=t=>af/(2*Math.cos(Math.PI/6))*hex(t-toolAngle);
 mat=mats[d.finish];group="tip";surface((t,u)=>pt(t,y+2*u,tip(tool,t-toolAngle,u),x),12,144,true);flat(y,()=>0,t=>tip(tool,t-toolAngle,0),true,x);
 group="transition";surface((t,u)=>pt(t,y+2+4*u,(1-u)*tip(tool,t-toolAngle,1)+u*shaft,x),12,144,true);
 group="shaft";surface((t,u)=>pt(t,y+6+8*u,shaft,x),1,144,true);
 group="driveTransition";surface((t,u)=>pt(t,y+14+2*u,(1-u)*shaft+u*hexR(t),x),6,144,true);
 group="drive";surface((t,u)=>pt(t,y+16+9*u,hexR(t),x),1,144,true);flat(y+25,()=>0,hexR,false,x);
 }else{
 // Open polygon with two jaws: head center at local origin, +X mouth. Shaft bends by 15°.
 const d=records.hex,y=match?0.15:0,theta=match?ang:0,cos=Math.cos(theta),sin=Math.sin(theta),bend=d.jawAngle*Math.PI/180,travel=match?-20*(1-approach):-22,x=travel*cos,z=travel*sin;
 // Jaw and handle share a seam. Length is the caliper span along the handle axis, not the former mouth-axis X span.
 const jaw=[[9,11],[-7,11],[-11,4],[-11,-4],[-7,-11],[9,-11],[9,-5],[-4,-5],[-6,0],[-4,5],[9,5]];
 const ca=Math.cos(bend),sa=Math.sin(bend),front=Math.max(...jaw.map(([x,z])=>x*ca+z*sa)),rear=front-d.wrenchLength,along=-11*ca-rear,endX=-11-along*ca,endZ=-along*sa,handle=[[-11,4],[endX-3*sa,endZ+3*ca],[endX+3*sa,endZ-3*ca],[-11,-4]];
 function polygon(poly,thick){const transform=(p,h)=>[x+p[0]*cos-p[1]*sin,y+h,z+p[0]*sin+p[1]*cos];let area=poly.reduce((sum,p,i)=>{const q=poly[(i+1)%poly.length];return sum+p[0]*q[1]-q[0]*p[1]},0);if(area<0)poly=poly.slice().reverse();const cross=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);const inside=(p,A,B,C)=>cross(A,B,p)>=-1e-9&&cross(B,C,p)>=-1e-9&&cross(C,A,p)>=-1e-9;let ix=poly.map((_,i)=>i),guard=0;
 while(ix.length>2&&guard++<100){let found=false;for(let k=0;k<ix.length;k++){const i=ix[(k+ix.length-1)%ix.length],j=ix[k],l=ix[(k+1)%ix.length],A=poly[i],B=poly[j],C=poly[l];if(cross(A,B,C)<=1e-9||ix.some(v=>v!==i&&v!==j&&v!==l&&inside(poly[v],A,B,C)))continue;tri(transform(A,0),transform(B,0),transform(C,0));tri(transform(A,thick),transform(C,thick),transform(B,thick));ix.splice(k,1);found=true;break}if(!found)throw Error("polygon triangulation")}
 for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length];if(A[0]===-11&&B[0]===-11)continue;quad(transform(A,0),transform(A,thick),transform(B,thick),transform(B,0))}}
 mat=mats.phosphate;group="jaw";polygon(jaw,d.jawThickness);group="handle";polygon(handle,d.jawThickness);
 }
 // Project actual triangles onto a bounded receiver plane from five nearby light directions.
 if(s.shadow){group="shadow";const extent=18,steps=72,mask=shadowRaster(a,extent,steps),col=[.84,.87,.90],step=2*extent/steps;function groundTri(A,B,C){for(const p of [A,B,C]){const i=Math.round((p[0]+extent)/step),j=Math.round((p[2]+extent)/step),f=1-.57*mask[j*(steps+1)+i];a.push(...p,...col.map(v=>v*f));a.normals.push(0,1,0);a.material.push(0,.95);(a.groups[group]||(a.groups[group]=[])).push(...p)}}for(let i=0;i<steps;i++)for(let j=0;j<steps;j++){const x=-extent+step*i,X=x+step,z=-extent+step*j,Z=z+step,A=[x,-.04,z],B=[x,-.04,Z],C=[X,-.04,Z],D=[X,-.04,z];groundTri(A,B,C);groundTri(A,C,D)}}

 return a}
 function scene(s){const a=mesh(s);for(let i=0;i<a.length;i+=6)for(let j=0;j<3;j++)a[i+j]*=scale;return a}
 return {records,ids,scale,profile,tip,recess,initial,valid,change,clearance,jawClearance,shadowRaster,wrenchSpan,mesh,scene}
})();
