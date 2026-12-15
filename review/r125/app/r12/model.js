'use strict';
(function(){
function reading(s){
 const n=s.digital?100:s.n;
 // Stabilize decimal half-step ties against floating-point cancellation.
 // Inputs can also come from other engineering models, so do not truncate them to 0.01 mm.
 const quantize=(...terms)=>{const scaled=terms.reduce((sum,v)=>sum+v*n,0),bound=terms.reduce((sum,v)=>sum+Math.abs(v*n),1);return Math.round(scaled+8*Number.EPSILON*bound)};
 const rawTicks=quantize(s.gap,s.error,-s.tare),zeroTicks=quantize(s.error,-s.tare);
 const main=Math.floor(rawTicks/n),k=rawTicks-main*n;
 return {n,q:1/n,raw:rawTicks/n,main,k,fraction:k/n,zero:zeroTicks/n,corrected:(rawTicks-zeroTicks)/n,vernierPitch:(n-1)/n};
}
function scaleData(s){
 const r=reading(s),ticks=Array.from({length:r.n+1},(_,i)=>({i,x:r.raw+i*r.vernierPitch,aligned:Math.abs(r.raw+i*r.vernierPitch-Math.round(r.raw+i*r.vernierPitch))<1e-8}));return {r,ticks};
}
function tubeZ(a,x,y,z,outer,inner,depth,col){
 const n=64,put=(p,n,c)=>{a.push(...p,...c);(a.normals||(a.normals=[])).push(...n)};
 const p=(i,r,d)=>[x+r*Math.cos(i*2*Math.PI/n),y+r*Math.sin(i*2*Math.PI/n),z+d];
 function quad(ps,ns,c){for(const k of [0,1,2,0,2,3])put(ps[k],ns[k],c)}
 for(let i=0;i<n;i++){const j=i+1,u=[Math.cos(i*2*Math.PI/n),Math.sin(i*2*Math.PI/n),0],v=[Math.cos(j*2*Math.PI/n),Math.sin(j*2*Math.PI/n),0];
 quad([p(i,outer,-depth/2),p(j,outer,-depth/2),p(j,outer,depth/2),p(i,outer,depth/2)],[u,v,v,u],col);
 if(inner>0){quad([p(j,inner,-depth/2),p(i,inner,-depth/2),p(i,inner,depth/2),p(j,inner,depth/2)],[v.map(t=>-t),u.map(t=>-t),u.map(t=>-t),v.map(t=>-t)],col)}
 for(const d of [-depth/2,depth/2]){const k=[0,0,Math.sign(d)];quad([p(i,outer,d),p(j,outer,d),p(j,inner,d),p(i,inner,d)],[k,k,k,k],col)}
 }
}
function geometry(s){
 const a=[],{box,cylinder,tube}=window.EDU_CGI,B=(...p)=>box(a,...p),C=(...p)=>cylinder(a,...p),steel=[.72,.76,.79],edge=[.50,.56,.60],dark=[.12,.17,.20],black=[.08,.12,.14],blue=[.20,.44,.68],green=[.20,.68,.44],orange=[.91,.54,.12],paper=[.88,.90,.89];
 function mark(x,y,z,w,h,col){for(const p of [[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]]){a.push(...p,...col);(a.normals||(a.normals=[])).push(0,0,1)}}
 const scale=.035,x0=-3.5,x=x0+s.gap*scale,end=x0+7,read=reading(s),v0=x0+read.raw*scale,slideWidth=Math.max(.95,read.n*scale+.2),shift=s.exploded?.46:0;
 B(.4,-.12,0,9.6,.24,4.7,[.59,.65,.69]);
 // fixed beam 0..200 mm and fixed jaw; scale and slider stay in the same coordinate system.
 B((x0+end)/2,1.55,0,7,.42,.18,steel);
 B(x0-.20,1.42,0,.4,.81,.22,steel);
 B(x0-.14,.91,.0,.28,.87,.22,steel);B(x0-.14,.48,.0,.28,.10,.22,edge);
 B(x0+.095,1.99,0,.19,.48,.20,steel);B(x0+.075,2.21,0,.15,.12,.20,edge);
 for(let i=0;i<=200;i++){const h=i%10===0?.18:i%5===0?.12:.065;mark(x0+i*scale,1.72-h/2,.099,i%10===0?.012:.007,h,dark)}
 // moving external jaw's left measuring face and internal jaw's right measuring face at x.
 B(x+.14,.91,0,.28,.87,.22,steel);B(x+.14,.48,0,.28,.10,.22,edge);B(x-.095,1.99,0,.19,.48,.20,steel);B(x-.075,2.21,0,.15,.12,.20,edge);
 B(x+slideWidth/2-.16,1.40,-.14,slideWidth,.55,.12,edge);
 B(v0+slideWidth/2-.10,1.31,.13+shift,slideWidth,.32,.12,steel);
 for(let i=0;i<=read.n;i++){const h=i%5===0?.14:.08;mark(v0+i*read.vernierPitch*scale,1.46-h/2,.20+shift,.008,h,dark)}
 C(x+.24,1.88,.02,.095,.23,edge,32);C(x+.24,2.015,.02,.14,.12,s.locked?orange:dark,32);
 for(let i=0;i<16;i++){const u=i*Math.PI/8;B(x+.24+.13*Math.cos(u),2.015,.02+.13*Math.sin(u),.025,.09,.025,steel)}
 C(x+.51,1.07,.03,.125,.13,dark,32);for(let i=0;i<12;i++){const u=i*Math.PI/6;B(x+.51+.11*Math.cos(u),1.07,.03+.11*Math.sin(u),.03,.08,.03,edge)}
 // depth rod's end travels exactly by the mechanical opening.
 B(end-.24+s.gap*scale/2,1.45,-.03,.48+s.gap*scale,.11,.10,edge);
 if(s.digital){B(x+.60,1.42,.28+shift,1.28,.61,.18,dark);B(x+.60,1.50,.39+shift,.95,.28,.035,[.64,.78,.57]);
 const glyphs={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg','-':'g','.':'p'},str=read.raw.toFixed(2),seg={a:[0,.082,.079,.017],b:[.039,.041,.017,.069],c:[.039,-.041,.017,.069],d:[0,-.082,.079,.017],e:[-.039,-.041,.017,.069],f:[-.039,.041,.017,.069],g:[0,0,.079,.017],p:[.035,-.082,.019,.019]};for(const [i,ch] of [...str].entries()){for(const key of glyphs[ch]||''){const [dx,dy,w,h]=seg[key];mark(x+.60+(i-(str.length-1)/2)*.135+dx,1.50+dy,.411+shift,w,h,black)}}for(const [i,c] of [[0,orange],[1,blue],[2,green]])B(x+.25+i*.33,1.22,.39+shift,.22,.12,.045,c)}
 if(s.present){const d=s.size*scale,center=x0+d/2;
 if(s.mode==="outer"){const id=s.sampleId||'lamba',col=id==='pil'?[.62,.67,.70]:id==='buton'?orange:id==='civataD'?edge:id==='kond'?dark:blue;tubeZ(a,center,.85,0,d/2,0,.42,col);if(id==='pil'||id==='kond')tubeZ(a,center,.85,.25,d*.22,0,.08,steel);if(id==='buton'||id==='lamba')tubeZ(a,center,.85,.25,d*.39,0,.11,id==='lamba'?green:orange);if(id==='civataD')for(let i=0;i<4;i++)tubeZ(a,center,.85,-.15+i*.09,d*.48,d*.39,.025,steel)}
 if(s.mode==="inner"){const y=2.05; tubeZ(a,center,y,0,d/2+.14,d/2,.34,orange)}
 if(s.mode==="length"){const id=s.sampleId||'role',col=id==='ahsap'?[.63,.44,.28]:id==='sigorta'?paper:id==='civataL'?edge:blue;B(center,.85,0,d,.48,.43,col);if(id==='sigorta'){B(center,.86,.24,d*.23,.19,.07,dark);for(const x1 of [center-d*.29,center+d*.29])B(x1,.85,.24,d*.12,.16,.08,edge)}else if(id==='kanal'){for(let i=0;i<8;i++)B(x0+d*(i+.5)/8,.85,.226,d*.055,.30,.025,dark)}else if(id==='civataL'){for(let i=0;i<10;i++)B(x0+d*(i+.5)/10,.85,.226,.018,.38,.025,dark)}else for(let i=0;i<3;i++)B(center,.85+(i-1)*.12,.223,d*.9,.025,.018,id==='ahsap'?edge:paper)}
 if(s.mode==="depth"){
  // transparent-by-cutaway cavity: entrance plane at beam end, bottom at end+depth, side walls separated in z.
  B(end+d+.08,1.45,0,.16,.58,.68,blue);
  for(const z of [-.32,.32])B(end+d/2,1.45,z,d,.58,.13,blue);
  B(end+d/2,1.18,0,d,.10,.68,blue);
 }
 }
 return a;
}
function create(canvas,status){return window.EDU_CGI.create(canvas,status,geometry,s=>({target:1.15,plane:0,x:5.7,z:2.4,shadow:true}))}
window.EDU_R12_MODEL={reading,scaleData,geometry,create};})();
