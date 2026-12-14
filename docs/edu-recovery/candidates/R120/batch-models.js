'use strict';
window.EDU_BATCH_MODEL=(function(C){
 const R=14.4,V=12,scale=.025;
 const lamps=[['L1','A','B'],['L2','D','E'],['L3','B','C'],['L4','E','F'],['L5','C','N']],switches=[['P','A'],['A','D'],['B','E'],['C','F'],['A','C']];
 function network(sw,enabled=true,openLamp=null){
  if(openLamp!==null&&(!Array.isArray(sw)||sw.length!==5||Array.from(sw).some(v=>typeof v!=='boolean')||typeof enabled!=='boolean'||!lamps.some(([id])=>id===openLamp)))throw Error('Geçersiz açık arıza senaryosu');
  const names=['P','N','A','B','C','D','E','F'],parent=Object.fromEntries(names.map(x=>[x,x]));
  const root=x=>parent[x]===x?x:(parent[x]=root(parent[x]));
  switches.forEach(([a,b],i)=>{if(sw[i])parent[root(a)]=root(b)});
  const p=root('P'),n=root('N'),allEdges=lamps.map(([id,a,b])=>[id,root(a),root(b)]),edges=openLamp===null?allEdges:allEdges.filter(([id])=>id!==openLamp),adj={};for(const x of names)adj[root(x)]=new Set();
  for(const [,a,b] of edges){adj[a].add(b);adj[b].add(a)}
  const reach=new Set([p,n]),queue=[p,n];while(queue.length){for(const x of adj[queue.shift()])if(!reach.has(x)){reach.add(x);queue.push(x)}}
  if(p===n)throw Error('invalid source short in model');
  const unknown=[...reach].filter(x=>x!==p&&x!==n),idx=new Map(unknown.map((x,i)=>[x,i])),m=unknown.map(()=>Array(unknown.length+1).fill(0)),volts={[p]:enabled?V:0,[n]:0};
  for(const [,a,b] of edges){if(a===b)continue;for(const [x,y] of [[a,b],[b,a]]){if(!idx.has(x))continue;const row=m[idx.get(x)];row[idx.get(x)]+=1/R;if(idx.has(y))row[idx.get(y)]-=1/R;else row[unknown.length]+=(volts[y]||0)/R}}
  for(let i=0;i<m.length;i++){let k=i;for(let j=i+1;j<m.length;j++)if(Math.abs(m[j][i])>Math.abs(m[k][i]))k=j;[m[k],m[i]]=[m[i],m[k]];const d=m[i][i];if(Math.abs(d)<1e-12)throw Error('singular network');for(let j=i;j<=m.length;j++)m[i][j]/=d;for(let k=0;k<m.length;k++)if(k!==i){const f=m[k][i];for(let j=i;j<=m.length;j++)m[k][j]-=f*m[i][j]}}
  unknown.forEach((x,i)=>volts[x]=m[i][m.length]);let source=0;const loads=edges.map(([id,a,b])=>{const u=(volts[a]||0)-(volts[b]||0),i=u/R;if(a===p)source+=i;if(b===p)source-=i;return {id,u,i,p:u*i}});if(openLamp!==null){const [,a,b]=allEdges.find(([id])=>id===openLamp),u=a===b?0:reach.has(a)&&reach.has(b)?volts[a]-volts[b]:null;loads.push({id:openLamp,u,i:0,p:0,open:true});loads.sort((a,b)=>a.id.localeCompare(b.id))}
  return {loads,source,nodes:Object.fromEntries(names.map(x=>[x,reach.has(root(x))?volts[root(x)]??0:null]))}
 }
 function simple(s){const u=Number(s.voltage),r=Number(s.resistance),on=s.enabled&&s.mode!=='open';if(s.mode==='short')return {warning:'Kısa devre arızası: ideal kaynak ve sıfır direnç için sonlu akım hesaplanamaz. Sayısal model enerjiyi engeller.',u:0,i:0,p:0,loads:[]};const req=s.mode==='series'?2*r:s.mode==='parallel'?r/2:r,i=on?u/req:0,ul=on?(s.mode==='series'?u/2:u):0,il=ul/r;const loads=Array.from({length:['series','parallel'].includes(s.mode)?2:1},(_,k)=>({id:'L'+(k+1),u:ul,i:il,p:ul*il}));return {u:on?u:0,i,p:on?u*i:0,loads}}
 const mats={steel:[.72,.75,.79,1,.33],wood:[.55,.34,.19,0,.76],dark:[.17,.21,.24,0,.65],mark:[.89,.42,.09,0,.6],blue:[.1,.28,.50,0,.43],red:[.65,.12,.10,0,.45],black:[.12,.14,.16,0,.58],green:[.15,.5,.3,0,.62],floor:[.76,.79,.81,0,.8]};
 function projectHoles(key,stage){if(stage!==2)return [];return key==='hook'?[[-48,-18]]:key==='clamp'?[[-30,30],[-20,20]]:key==='stand'?[[-75,-45]]:[]}
 function geometry(s){
  const out=[];out.normals=[];out.material=[];
  function add(fn,mat,rot){const tmp=[];tmp.normals=[];fn(tmp,mat.slice(0,3));for(let i=0;i<tmp.length;i+=6){let p=tmp.slice(i,i+3),n=tmp.normals.slice(i/2,i/2+3);if(rot)[p,n]=rot(p,n);out.push(...p,...mat.slice(0,3));out.normals.push(...n);out.material.push(mat[3],mat[4])}}
  const box=(x,y,z,w,h,d,mat,angle=0)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c,angle),mat);
  const cyl=(x,y,z,r,h,mat,axis='y')=>add((a,c)=>C.cylinder(a,0,0,0,r,h,c,48),mat,(p,n)=>{const tr=v=>axis==='x'?[v[1],-v[0],v[2]]:v;return [tr(p).map((v,j)=>v+[x,y,z][j]),tr(n)]});
  const ell=(x,y,z,rx,ry,rz,mat)=>add((a,c)=>C.ellipsoid(a,x,y,z,rx,ry,rz,c),mat);
  const tube=(pts,r,mat)=>add((a,c)=>C.tube(a,pts,r,c,20),mat);
  function tri(a,b,c,mat){const u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-9)return;for(const p of [a,b,c]){out.push(...p,...mat.slice(0,3));out.normals.push(...n.map(x=>x/l));out.material.push(mat[3],mat[4])}}
  function quad(a,b,c,d,mat){tri(a,b,c,mat);tri(a,c,d,mat)}
  // Flat plate with actual through-holes, per-hole rectangular cell and annular surface.
  function plate(x,y,z,L,W,T,holes,mat){const length=L*scale,width=W*scale,t=T*scale;
   if(!holes.length){box(x,y,z,length,t,width,mat);return}
   const hs=holes.map(h=>h*scale);const left=x-length/2,right=x+length/2,bottom=z-width/2,top=z+width/2;
   for(let k=0;k<hs.length;k++){const cx=x+hs[k],a=k?(x+(hs[k-1]+hs[k])/2):left,b=k+1<hs.length?x+(hs[k]+hs[k+1])/2:right;const angles=Array.from({length:64},(_,i)=>i*Math.PI/32);for(const X of [a,b])for(const Z of [bottom,top])angles.push((Math.atan2(Z-z,X-cx)+Math.PI*2)%(Math.PI*2));angles.sort((a,b)=>a-b);const th=[...new Set(angles)];function pt(t,Y,inner){const dx=Math.cos(t),dz=Math.sin(t),rad=inner?2*scale:Math.min(dx>1e-9?(b-cx)/dx:dx< -1e-9?(a-cx)/dx:Infinity,dz>1e-9?(top-z)/dz:dz< -1e-9?(bottom-z)/dz:Infinity);return [cx+rad*dx,Y,z+rad*dz]}
    for(let j=0;j<th.length;j++){const u=th[j],v=th[(j+1)%th.length],lo=y-t/2,hi=y+t/2;quad(pt(u,hi,false),pt(u,hi,true),pt(v,hi,true),pt(v,hi,false),mat);quad(pt(u,lo,false),pt(v,lo,false),pt(v,lo,true),pt(u,lo,true),mat);quad(pt(u,lo,true),pt(v,lo,true),pt(v,hi,true),pt(u,hi,true),mat);const A=pt(u,lo,false),B=pt(v,lo,false);if((Math.abs(A[0]-B[0])<1e-7&&(Math.abs(A[0]-left)<1e-7||Math.abs(A[0]-right)<1e-7))||Math.abs(A[2]-B[2])<1e-7)quad(A,[A[0],hi,A[2]],[B[0],hi,B[2]],B,mat)}
   }
  }
  function strip(points,W,T,mat){const w=W*scale/2,t=T*scale/2;function ring(p,i){const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*t,ny=dx/l*t;return [[p[0]+nx,p[1]+ny,p[2]-w],[p[0]+nx,p[1]+ny,p[2]+w],[p[0]-nx,p[1]-ny,p[2]+w],[p[0]-nx,p[1]-ny,p[2]-w]]}const rings=points.map(ring);for(let i=0;i<rings.length-1;i++)for(let j=0;j<4;j++)quad(rings[i][j],rings[i+1][j],rings[i+1][(j+1)%4],rings[i][(j+1)%4],mat);quad(...rings[0],mat);quad(...rings.at(-1).slice().reverse(),mat)}
  if(s.kind==='project'){
   box(0,-.22,0,7.6,.3,4.4,mats.floor);const stage=s.stage;
   if(s.key==='hook'){if(stage<3){plate(0,.18,0,120,20,3,projectHoles(s.key,stage)[0]||[],mats.steel);if(stage===1)for(const x of [-48,-18])cyl(x*scale,.223,0,.035,.009,mats.mark)}else{// Representative final bend, 120 mm neutral centreline. Both holes remain in the straight leg.
 const x=-.8,y=.18,R=4*scale,L=60*scale,F=35*scale,tail=(120-60-35-4*Math.PI)*scale;
 const start=out.length;plate(0,0,0,60,20,3,projectHoles('hook',2)[0].map(v=>v+30),mats.steel);
 for(let i=start;i<out.length;i+=6){const px=out[i],py=out[i+1],nx=out.normals[i/2],ny=out.normals[i/2+1];out[i]=x+py;out[i+1]=y+R+L/2-px;out.normals[i/2]=ny;out.normals[i/2+1]=-nx}
 const pts=[[x,y+R,0]];for(let j=1;j<=24;j++){const a=j*Math.PI/48;pts.push([x+R*(1-Math.cos(a)),y+R-R*Math.sin(a),0])}
 pts.push([x+R+F,y,0]);for(let j=1;j<=24;j++){const a=j*Math.PI/48;pts.push([x+R+F+R*Math.sin(a),y+R*(1-Math.cos(a)),0])}
 pts.push([x+2*R+F,y+R+tail,0]);strip(pts,20,3,mats.steel);}}
   if(s.key==='clamp'){if(stage===0)plate(0,.18,0,140,20,2,[],mats.steel);else if(stage<3){plate(0,.19,-.55,80,20,2,projectHoles(s.key,stage)[0]||[],mats.steel);plate(0,.19,.55,60,20,2,projectHoles(s.key,stage)[1]||[],mats.steel)}else{plate(0,.19,0,60,20,2,[-20,20],mats.steel);strip([[-.75,.28,0],[-.43,.28,0],[-.43,.62,0],[.43,.62,0],[.43,.28,0],[.75,.28,0]],20,2,mats.steel);for(const x of [-.50,.50]){cyl(x,.25,0,.05,.30,mats.steel);cyl(x,.43,0,.10,.06,mats.steel);cyl(x,.09,0,.09,.06,mats.steel)}}}
   if(s.key==='stand'){if(stage<3){plate(0,.25,-.25,250,120,20,[],mats.wood);plate(-1.6,.55,-.25,100,100,1,[],mats.steel);plate(.45,.60,1.40,180,20,3,projectHoles(s.key,stage)[0]||[],mats.steel);if(stage===1)for(const x of [-1.425,-.675])cyl(x,.65,1.4,.035,.01,mats.mark)}else{plate(0,.25,0,250,120,20,[],mats.wood);plate(-1.65,.52,0,100,100,1,[],mats.steel);strip([[-2.15,.56,0],[-.95,.56,0],[-1.85,2.35,0]],20,3,mats.steel);for(const x of [-2.65,-.65])for(const z of [-1,1])cyl(x,.56,z,.07,.055,mats.steel);for(const x of [-2.05,-1.05])cyl(x,.61,0,.07,.055,mats.steel);tube([[-2.35,2.25,0],[-1.65,2.02,0],[-.8,1.75,0]],.085,mats.steel);tube([[-.8,1.75,0],[1.65,.94,0]],.19,mats.blue);ell(1.65,.94,0,.20,.18,.18,mats.black);tube([[1.65,.94,0],[2.25,.75,0],[2.70,.45,.35]],.065,mats.black)}}
   return out;
  }
  // 3D teaching bench: nodes and physical wire routing use the same edge table as solver.
  box(0,-.17,0,7.4,.32,4.8,mats.floor);const y=.18;
  const five=s.key==='five',res=five?network(s.sw,s.enabled):simple(s);
  function wire(a,b,color=mats.black){tube([[a[0],y,a[1]],[b[0],y,b[1]]],.045,color)}
  function lamp(a,b,l){const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;wire(a,[x,z]);wire([x,z],b);cyl(x,.32,z,.23,.30,mats.dark);const power=Math.min(1,(l?.p||0)/10),c=[.33+.62*power,.35+.40*power,.37-.14*power,0,.33];ell(x,.61,z,.23,.28,.23,c)}
  function sw(a,b,closed){const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,horiz=Math.abs(a[0]-b[0])>=Math.abs(a[1]-b[1]),dx=horiz?.19:0,dz=horiz?0:.19;wire(a,[x-dx,z-dz]);wire([x+dx,z+dz],b);cyl(x-dx,.30,z-dz,.075,.26,mats.steel);cyl(x+dx,.30,z+dz,.075,.26,mats.steel);tube([[x-dx,.44,z-dz],[x+dx,closed?.44:.77,z+dz]],.045,mats.steel)}
  if(five){const nodes={P:[-3,-1.65],A:[-.8,-1.65],B:[-.8,0],C:[-.8,1.65],D:[2.6,-1.65],E:[2.6,0],F:[2.6,1.65],N:[-3,1.65]};box(-3,.34,0,.64,.60,1.2,mats.blue);wire(nodes.P,[-3,-.60],mats.red);wire([-3,.60],nodes.N,mats.black);const tap=[-1.90,-1.65],end=[-1.90,1.65];sw(nodes.P,nodes.A,s.sw[0]);wire(tap,nodes.A);wire(end,nodes.C);sw(tap,end,s.sw[4]);sw(nodes.A,nodes.D,s.sw[1]);sw(nodes.B,nodes.E,s.sw[2]);sw(nodes.C,nodes.F,s.sw[3]);lamps.forEach(([id,a,b],i)=>lamp(nodes[a],nodes[b],res.loads[i]));}
  else{box(-2.7,.35,0,.68,.65,1.30,mats.blue);const p=[-2.7,-1.35],n=[-2.7,1.35],a=[-.5,-1.35],b=[2.1,-1.35],d=[2.1,1.35],e=[-.5,1.35];wire(p,[-2.7,-.65],mats.red);wire([-2.7,.65],n);sw(p,a,s.enabled&&s.mode!=='open'&&s.mode!=='short');wire(a,b);if(s.mode==='series'){const mid=[2.1,0];lamp(b,mid,res.loads[0]);lamp(mid,d,res.loads[1])}else{lamp(b,d,res.loads[0]);if(s.mode==='parallel')lamp(a,e,res.loads[1])}wire(d,e);wire(e,n);}
  if(['meters','terms','quantities'].includes(s.key)){box(.1,.42,0,1.12,.75,.84,mats.dark);box(.1,.81,0,.80,.035,.50,mats.green);cyl(.1,.85,.29,.12,.055,mats.steel)}
  return out;
 }
 function simpleDiagnostics(s){
 const voltage=Number(s.voltage),r=Number(s.resistance),mode=s.mode;
 if(!Number.isFinite(voltage)||voltage<0||!Number.isFinite(r)||r<=0||!['single','open','series','parallel','short'].includes(mode)||typeof s.enabled!=='boolean')throw Error('Geçersiz ideal devre parametresi');
 if(mode==='short')return {blocked:true,sourceV:null,switchV:null,equivalentOhm:0,sourceA:null,sourceW:null};
 const sourceV=s.enabled?voltage:0,equivalentOhm=mode==='open'?null:mode==='series'?2*r:mode==='parallel'?r/2:r;
 const sourceA=equivalentOhm===null?0:sourceV/equivalentOhm;
 return {blocked:false,sourceV,switchV:mode==='open'?sourceV:0,equivalentOhm,sourceA,sourceW:sourceV*sourceA};
}
 function topologyComparison(s){
 const d=simpleDiagnostics(s);if(d.blocked||!s.enabled)return [];
 const v=d.sourceV,r=Number(s.resistance),normal=(label,req,loads)=>({label,req,sourceA:v/req,loads:loads.map((u,i)=>({id:'L'+(i+1),u,i:u/r,p:u*u/r,open:false}))}),open=(label,loads)=>({label,req:null,sourceA:0,loads});
 const dead=(id,u=0)=>({id,u,i:0,p:0,open:true}),healthy=(id,u)=>({id,u,i:u/r,p:u*u/r,open:false});
 return [
 normal('Seri: iki sağlam yük',2*r,[v/2,v/2]),
 open('Seri: L2 açık arıza',[healthy('L1',0),dead('L2',v)]),
 normal('Paralel: iki sağlam yük',r/2,[v,v]),
 {label:'Paralel: L2 açık arıza',req:r,sourceA:v/r,loads:[healthy('L1',v),dead('L2',v)]},
 normal('Karışık: L1 + (L2 ∥ L3)',1.5*r,[2*v/3,v/3,v/3]),
 {label:'Karışık: L3 açık arıza',req:2*r,sourceA:v/(2*r),loads:[healthy('L1',v/2),healthy('L2',v/2),dead('L3',v/2)]}
 ];
}
 function faultStudy(sw,enabled,openLamp){
 if(!Array.isArray(sw)||sw.length!==5||Array.from(sw).some(v=>typeof v!=='boolean')||typeof enabled!=='boolean'||!['L1','L2','L3','L4','L5'].includes(openLamp))throw Error('Geçersiz arıza seçimi');
 const before=network(sw,enabled),after=network(sw,enabled,openLamp);
 return {before,after,deltaA:after.source-before.source,deltaW:after.loads.reduce((n,l)=>n+l.p,0)-before.loads.reduce((n,l)=>n+l.p,0)};
}
 function quantityStudy(s,hours,hz){
 if(![.5,1,2,4].includes(hours)||![25,50,60,100].includes(hz))throw Error('Geçersiz örnek süresi veya frekans');
 const d=simpleDiagnostics(s);
 return {dc:d.blocked?null:{u:d.sourceV,i:d.sourceA,r:d.equivalentOhm,p:d.sourceW,wh:d.sourceW*hours,kwh:d.sourceW*hours/1000},ac:{hz,periodMs:1000/hz},hours};
}
 function measurementChoice(task,instrument,mode){
 const tasks={dcU:{name:'DC gerilim',tools:['volt','multi'],mode:'DC',unit:'V',rule:'İki nokta arasındaki potansiyel farkı ölçülür.'},acI:{name:'AC akım',tools:['amp','multi'],mode:'AC',unit:'A',rule:'Uygun seri bağlantı veya uygun pens yöntemi kullanılır.'},res:{name:'Direnç',tools:['ohm','multi'],mode:'OFF',unit:'Ω',rule:'Enerji kesilmiş ve uygun biçimde ayrılmış devre gerekir.'},freq:{name:'AC frekans',tools:['freq','analyzer'],mode:'AC',unit:'Hz',rule:'Uygun frekans girişinin sınırları kontrol edilir.'},power:{name:'DC güç',tools:['watt','analyzer'],mode:'DC',unit:'W',rule:'Gerilim ve akım birlikte değerlendirilir.'},energy:{name:'AC enerji',tools:['energy','analyzer'],mode:'AC',unit:'Wh',rule:'Güç zaman boyunca değerlendirilir.'}};
 const t=Object.hasOwn(tasks,task)?tasks[task]:null;
 if(!t||!['volt','amp','ohm','multi','freq','watt','energy','analyzer'].includes(instrument)||!['DC','AC','OFF'].includes(mode))throw Error('Geçersiz ölçü aleti seçimi');
 const toolOK=t.tools.includes(instrument),modeOK=mode===t.mode;
 return {name:t.name,unit:t.unit,toolOK,modeOK,ok:toolOK&&modeOK,rule:t.rule};
}
 function meterTerms(value,range,accuracyClass,resolution){
 if(!Number.isFinite(value)||value<0||![10,20,50].includes(range)||![.5,1,1.5,2.5].includes(accuracyClass)||![.01,.1].includes(resolution))throw Error('Geçersiz örnek ölçüm parametresi');
 const over=value>range,analogLimit=range*accuracyClass/100;
 if(over)return {over,range,accuracyClass,resolution,analogLimit,reading:null,digitalLimit:null,lower:null,upper:null,headroom:range-value};
 const reading=Number((Math.round(value/resolution)*resolution).toFixed(2)),digitalLimit=reading*.01+2*resolution;
 return {over,range,accuracyClass,resolution,analogLimit,reading,digitalLimit,lower:reading-digitalLimit,upper:reading+digitalLimit,headroom:range-value};
}
 return {network,simple,geometry,projectHoles,simpleDiagnostics,topologyComparison,faultStudy,quantityStudy,measurementChoice,meterTerms};
})(window.EDU_CGI);
