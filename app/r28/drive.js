'use strict';window.EDU_R28_DRIVE=(function drive(){
 const records={ph:{label:"PH2 — Wera 851/1 RH",length:25,af:6.35,shaft:4.2,source:"https://www.wera.de/en/tools/851-1-rh-bits",known:"PH2, 25 mm, Ø4,2 mm gövde, ¼ inç altıgen",estimated:"Uç kanat geometrisi, boyuna geçişler, örnek baş yuvası ve boşluk",finish:"steel"},pz:{label:"PZ2 — Wera 855/1 TiN",length:25,af:6.35,source:"https://www.wera.de/en/tools/855-1-tin-bits",known:"PZ2, 25 mm, ¼ inç altıgen, TiN kaplama",estimated:"Uç kanatları, ek çapraz kanatlar, geçişler, örnek yuva ve boşluk",finish:"tin"},torx:{label:"T25 — Wiha 01719",length:25,af:6.35,source:"https://st.sw.erp.digicat.wiha.com/int/en/tools/bits/wiha-sb-bits/wiha-standard-bit/torx/bit-set-standard-25-mm/24748",known:"T25, 25 mm, ¼ inç C6,3",estimated:"Altı lobun radyüsü, uç çapı, geçişler ve örnek yuva; lisanslı hassas profil değil",finish:"steel"},hex:{label:"ISO 4017 M6 + GEDORE 894 10",af:10,headHeight:4,headHeightMin:3.85,headHeightMax:4.15,afMin:9.64,cornerMin:10.89,pitch:1,d:6,wrenchLength:105,jawAngle:15,jawWidth:22,jawThickness:4.5,source:"https://eshop.boellhoff.de/out/media/pdf/ISO_4017_Stahl_8.8_zdpb1___en.pdf",toolSource:"https://shop.gedore.com/en-at/6574090/",known:"M6 baş: s=10 mm azami, k=4 mm nominal, P=1 mm; anahtar: 10 mm, 105 mm, 15°, baş 22×4,5 mm",estimated:"Baş pahı, çene eğrileri, sap konturu; kaynaklı nominal ölçü gerçek toleranslı uyum değildir",finish:"phosphate"}};
 const tau=Math.PI*2,scale=.14,wrap=x=>x-Math.floor(x),hex=t=>Math.cos(Math.PI/6)/Math.cos(wrap(t/(Math.PI/3))*Math.PI/3-Math.PI/6),ids=Object.keys(records);
 const mats={steel:[.64,.68,.72,1,.32],tin:[.80,.63,.24,1,.28],zinc:[.73,.74,.70,1,.38],phosphate:[.25,.27,.29,.7,.66],floor:[.84,.87,.90,0,.9]};
 const rect=(a,x,z)=>1/Math.max(Math.abs(Math.cos(a))/x,Math.abs(Math.sin(a))/z);
 function profile(id,a){if(id==="ph"||id==="pz"){const main=Math.max(rect(a,2,.50),rect(a-Math.PI/2,2,.50));return id==="pz"?Math.max(main,rect(a-Math.PI/4,1.43,.27),rect(a+Math.PI/4,1.43,.27)):main}if(id==="torx")return 1.88+.43*Math.cos(6*a)+.045*Math.cos(12*a);if(id==="hex")return 5/Math.cos(Math.PI/6)*hex(a);throw Error("profile")}
 function taper(id,u){return id==="torx"?.94+.06*u:.63+.37*u}
 const tip=(id,a,u)=>profile(id,a)*taper(id,u);
 const recess=(id,a,u)=>tip(id,a,u)+.10;
 function initial(){return {head:"ph",tool:"ph",approach:0,angle:0,shadow:true}}
 function valid(s){return ids.includes(s.head)&&ids.includes(s.tool)&&Number.isFinite(s.approach)&&s.approach>=0&&s.approach<=1&&Number.isFinite(s.angle)&&typeof s.shadow==="boolean"}
 function change(s,k,v){if(!["head","tool","approach","angle","shadow"].includes(k))return s;const n={...s,[k]:v};if(!valid(n))return s;if(k==="head"||k==="tool")n.approach=0;if(n.head!==n.tool)n.approach=0;return n}
 function clearance(head,tool){if(head!==tool)return null;if(head==="hex")return 0;let min=Infinity;for(let i=0;i<360;i++)for(let j=0;j<=8;j++){let a=tau*i/360,u=j/8;min=Math.min(min,recess(head,a,u)-tip(tool,a,u))}return min}
 // Ideal mouth clearance in jaw-local coordinates; positive X is the open side.
 function jawClearance(approach){let min=Infinity;for(let i=0;i<720;i++){const a=tau*i/720,r=profile('hex',a),x=r*Math.cos(a)+20*(1-approach),z=r*Math.sin(a);if(x<=9){const back=x>=-4?5:Math.max(0,2.5*(x+6));min=Math.min(min,back-Math.abs(z))}}return min===Infinity?null:min}
 function mesh(s){if(!valid(s))throw Error("state");const a=[];a.normals=[];a.material=[];a.groups={};let group="head",mat=mats.zinc;
 function tri(A,B,C,material=mat){const u=B.map((x,i)=>x-A[i]),v=C.map((x,i)=>x-A[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-10)return;for(const p of [A,B,C]){a.push(...p,...material.slice(0,3));a.normals.push(...n.map(x=>x/l));a.material.push(...material.slice(3));(a.groups[group]||(a.groups[group]=[])).push(...p)}}
 const quad=(A,B,C,D,m)=>{tri(A,B,C,m);tri(A,C,D,m)};
 const pt=(t,y,r,x=0,z=0)=>[x+r*Math.cos(t),y,z+r*Math.sin(t)];
 function surface(fn,steps=1,N=144,rev=false){for(let j=0;j<steps;j++)for(let i=0;i<N;i++){const t=tau*i/N,T=tau*(i+1)/N,u=j/steps,U=(j+1)/steps,A=fn(t,u),B=fn(T,u),C=fn(T,U),D=fn(t,U);rev?quad(A,D,C,B):quad(A,B,C,D)}}
 function flat(y,inner,outer,rev,x=0,z=0){surface((t,u)=>pt(t,y,inner(t)+(outer(t)-inner(t))*u,x,z),1,144,rev)}
 const ang=s.angle,head=s.head,tool=s.tool,match=head===tool,approach=match?s.approach:0,hexHead=head==="hex",hr=hexHead?5/Math.cos(Math.PI/6):4.6,H=4;
 const out=(t,u)=>hexHead?profile("hex",t-ang)*(u>.85?1-.12*(u-.85)/.15:1):hr*(u>.9?1-.05*(u-.9)/.1:1);
 group="headOuter";surface((t,u)=>pt(t,H*u,out(t,u)),20,144,true);flat(0,()=>0,t=>out(t,0),true);
 if(hexHead){flat(H,()=>0,t=>out(t,1),false)}else{group="headRim";flat(H,t=>recess(head,t-ang,1),t=>out(t,1),false);group="recess";surface((t,u)=>pt(t,2+2*u,recess(head,t-ang,u)),12,144,false);flat(2,()=>0,t=>recess(head,t-ang,0),false)}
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
 // Jaw shape and handle use disjoint shared edge at x=-11. Handle endpoint chosen so overall X span in local frame equals 105 mm.
 const jaw=[[9,11],[-7,11],[-11,4],[-11,-4],[-7,-11],[9,-11],[9,-5],[-4,-5],[-6,0],[-4,5],[9,5]];
 const endX=9-d.wrenchLength,endZ=(endX+11)*Math.tan(bend),handle=[[-11,4],[endX,endZ+3],[endX,endZ-3],[-11,-4]];
 function polygon(poly,thick){const transform=(p,h)=>[x+p[0]*cos-p[1]*sin,y+h,z+p[0]*sin+p[1]*cos];let area=poly.reduce((sum,p,i)=>{const q=poly[(i+1)%poly.length];return sum+p[0]*q[1]-q[0]*p[1]},0);if(area<0)poly=poly.slice().reverse();const cross=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);const inside=(p,A,B,C)=>cross(A,B,p)>=-1e-9&&cross(B,C,p)>=-1e-9&&cross(C,A,p)>=-1e-9;let ix=poly.map((_,i)=>i),guard=0;
 while(ix.length>2&&guard++<100){let found=false;for(let k=0;k<ix.length;k++){const i=ix[(k+ix.length-1)%ix.length],j=ix[k],l=ix[(k+1)%ix.length],A=poly[i],B=poly[j],C=poly[l];if(cross(A,B,C)<=1e-9||ix.some(v=>v!==i&&v!==j&&v!==l&&inside(poly[v],A,B,C)))continue;tri(transform(A,0),transform(B,0),transform(C,0));tri(transform(A,thick),transform(C,thick),transform(B,thick));ix.splice(k,1);found=true;break}if(!found)throw Error("polygon triangulation")}
 for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length];if(A[0]===-11&&B[0]===-11)continue;quad(transform(A,0),transform(A,thick),transform(B,thick),transform(B,0))}}
 mat=mats.phosphate;group="jaw";polygon(jaw,d.jawThickness);group="handle";polygon(handle,d.jawThickness);
 }
 // Smooth footprint-aware ground darkening, not a ray-traced or shadow-map result.
 if(s.shadow){group="shadow";const extent=12,steps=48;function colorAt(x,z){const theta=Math.atan2(z,x)-ang,r=Math.hypot(x,z),edge=hexHead?profile('hex',theta):hr,d=Math.max(0,r-edge),f=1-.48*Math.exp(-d*d/2.5);return [...mats.floor.slice(0,3).map(v=>v*f),0,.95]}
 function groundTri(A,B,C){for(const p of [A,B,C]){const m=colorAt(p[0],p[2]);a.push(...p,...m.slice(0,3));a.normals.push(0,1,0);a.material.push(m[3],m[4]);(a.groups[group]||(a.groups[group]=[])).push(...p)}}
 for(let i=0;i<steps;i++)for(let j=0;j<steps;j++){const x=-extent+2*extent*i/steps,X=-extent+2*extent*(i+1)/steps,z=-extent+2*extent*j/steps,Z=-extent+2*extent*(j+1)/steps,A=[x,-.04,z],B=[x,-.04,Z],C=[X,-.04,Z],D=[X,-.04,z];groundTri(A,B,C);groundTri(A,C,D)}}

 return a}
 function scene(s){const a=mesh(s);for(let i=0;i<a.length;i+=6)for(let j=0;j<3;j++)a[i+j]*=scale;return a}
 return {records,ids,scale,profile,tip,recess,initial,valid,change,clearance,jawClearance,mesh,scene}
})();
