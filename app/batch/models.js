'use strict';
window.EDU_BATCH_MODEL=(function(C){
 // Unit 4.2: one terminal/edge graph for solver, 3D bench and standard-symbol diagram.
 const gold42=key=>['quantities','meters','terms'].includes(key);
 function topology(s){
  const nodes={P:[-2.8,-1.35],S:[-1.35,-1.35],A:[-.35,-1.35],R:[-.35,1.35],N:[-2.8,1.35],B:[1.7,-1.35],D:[1.7,1.35],M:[1.7,0],VP:[3,-1.35],VN:[3,1.35]};
  const edges=[],add=(id,kind,a,b)=>edges.push({id,kind,a,b});
  const fault=s.mode==='short',closed=Boolean(s.enabled)&&s.mode!=='open'&&!fault;
  add('DC','source','N','P');add('S1','switch','P','S');add('A1','ammeter','S','A');
  add('W1','positive','A','B');add('W2','return','D','R');add('W3','return','R','N');
  const branches=fault?[]:s.mode==='series'?[['L1','L2']]:s.mode==='parallel'?[['L1'],['L2']]:[['L1']];
  if(fault)add('FAULT','fault','B','D');
  else if(s.mode==='series'){add('L1','lamp','B','M');add('L2','lamp','M','D')}
  else{add('L1','lamp','B','D');if(s.mode==='parallel')add('L2','lamp','A','R')}
  add('W4','positive','B','VP');add('V1','voltmeter','VP','VN');add('W5','return','VN','D');
  return {nodes,edges,branches,closed,fault};
 }
 function solve42(s,t=topology(s)){
  if(t.fault)return {warning:'Kısa devre arızası: ideal kaynak ve sıfır direnç için sonlu akım hesaplanamaz. Sayısal model enerjiyi engeller.',u:0,i:0,p:0,loads:[]};
  const r=Number(s.resistance),u=t.closed?Number(s.voltage):0,i=t.branches.reduce((sum,b)=>sum+u/(r*b.length),0);
  const loads=t.branches.flatMap(b=>b.map(id=>({id,u:u/b.length,i:u/(r*b.length),p:u*u/(r*b.length*b.length)})));
  return {u,i,p:u*i,loads};
 }
 // Split the conductor at each component's actual two terminals. Never draw a
 // continuous cable behind a lamp, contact, ammeter or voltmeter.
 function terminals(a,b,gap){const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;return {x,z,l:[x-dx/len*gap,z-dz/len*gap],r:[x+dx/len*gap,z+dz/len*gap]}}
 const gaps={source:.65,switch:.20,lamp:.26,ammeter:.24,voltmeter:.25};
 function schematic(s){
  const t=topology(s),m=solve42(s,t),fmt=v=>Number(v).toLocaleString('tr-TR',{maximumFractionDigits:3});
  const map=p=>[Math.round(320+p[0]*88),Math.round(166+p[1]*82)],point=p=>map(p).join(' '),line=(a,b,c='#e1eaf2',w=3)=>'<path d="M '+point(a)+' L '+point(b)+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
  const label=(x,y,txt,size=15)=>'<text x="'+x+'" y="'+y+'" fill="#eef5ff" font-size="'+size+'" text-anchor="middle">'+txt+'</text>';
  let html='<svg viewBox="0 0 640 342" role="img" aria-label="Canlı DC devre şeması, kaynak, anahtar, seri ampermetre, yükler ve paralel voltmetre" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="630" height="332" rx="12" fill="#15303e" stroke="#627f91"/>';
  for(const e of t.edges){
   const a=t.nodes[e.a],b=t.nodes[e.b],g=gaps[e.kind];
   html+='<g data-edge="'+e.id+'" data-kind="'+e.kind+'" data-from="'+e.a+'" data-to="'+e.b+'">';
   if(!g){html+=line(a,b,e.kind==='positive'?'#ed6761':e.kind==='fault'?'#f8a55a':'#e1eaf2');if(e.kind==='fault'){const [x,y]=map([(a[0]+b[0])/2,(a[1]+b[1])/2]);html+=label(x-50,y,'Arıza',14)}html+='</g>';continue}
   const q=terminals(a,b,g),[x,y]=map([q.x,q.z]),[lx,ly]=map(q.l),[rx,ry]=map(q.r);
   html+=line(a,q.l)+line(q.r,b);
   if(e.kind==='source'){
    html+='<path d="M '+lx+' '+ly+' V '+(y+9)+' M '+(x-12)+' '+(y+9)+' H '+(x+12)+' M '+(x-21)+' '+(y-9)+' H '+(x+21)+' M '+rx+' '+ry+' V '+(y-9)+'" stroke="#eef5ff" stroke-width="3" fill="none"/>'+label(x+39,y-21,'+',18)+label(x+39,y+23,'−',18)+label(x+48,y+3,fmt(s.voltage)+' V',12);
   }else if(e.kind==='switch'){
    html+='<circle cx="'+lx+'" cy="'+ly+'" r="4" fill="#f3d39a"/><circle cx="'+rx+'" cy="'+ry+'" r="4" fill="#f3d39a"/><path d="M '+lx+' '+ly+' L '+rx+' '+(t.closed?ry:ry-22)+'" stroke="#f3d39a" stroke-width="4" fill="none"/>'+label(x,y-29,'S1 · '+(t.closed?'1':'0'),13);
   }else{
    const l=m.loads.find(v=>v.id===e.id),radius=e.kind==='lamp'?21:20,lit=Boolean(l?.p);
    html+='<circle cx="'+x+'" cy="'+y+'" r="'+radius+'" fill="'+(lit?'#ffd27b':'#15303e')+'" stroke="'+(lit?'#ffeac0':'#e1eaf2')+'" stroke-width="2.5"/>';
    if(e.kind==='lamp'){html+='<path d="M '+(x-13)+' '+(y-13)+' L '+(x+13)+' '+(y+13)+' M '+(x+13)+' '+(y-13)+' L '+(x-13)+' '+(y+13)+'" stroke="'+(lit?'#754b21':'#eef5ff')+'" stroke-width="2.5"/>'+label(x-47,y-8,e.id,13)+label(x-47,y+10,fmt(l?.u||0)+' V',13)}
    else{html+=label(x,y+6,e.kind==='ammeter'?'A':'V',19)+label(e.kind==='ammeter'?x:x-40,e.kind==='ammeter'?y-28:y+34,fmt(e.kind==='ammeter'?m.i:m.u)+(e.kind==='ammeter'?' A':' V'),13)}
   }
   html+='</g>';
  }
  for(const n of ['A','B','D','R']){const [x,y]=map(t.nodes[n]);html+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="#eef5ff"/>'}
  if(m.i>0){html+='<path d="M 382 44 h 45 l -8 -5 m 8 5 l -8 5" stroke="#f6ce82" stroke-width="2" fill="none"/>'+label(405,31,fmt(m.i)+' A',12)}
  html+=label(320,316,t.fault?'Arıza senaryosu · enerji engelli': 'İdeal DC model · '+(t.closed?'S1 kapalı':'S1 açık')+' · P = '+fmt(m.p)+' W',15)+'</svg>';
  return html;
 }
 function simple(s){if(gold42(s.key))return solve42(s);const u=Number(s.voltage),r=Number(s.resistance),on=s.enabled&&s.mode!=='open';if(s.mode==='short')return {warning:'Kısa devre arızası: ideal kaynak ve sıfır direnç için sonlu akım hesaplanamaz. Sayısal model enerjiyi engeller.',u:0,i:0,p:0,loads:[]};const req=s.mode==='series'?2*r:s.mode==='parallel'?r/2:r,i=on?u/req:0,ul=on?(s.mode==='series'?u/2:u):0,il=ul/r;const loads=Array.from({length:['series','parallel'].includes(s.mode)?2:1},(_,k)=>({id:'L'+(k+1),u:ul,i:il,p:ul*il}));return {u:on?u:0,i,p:on?u*i:0,loads}}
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
  if(gold42(s.key)){
   const t=topology(s),m=solve42(s,t),y=.18,wire=(a,b,mat=mats.black)=>tube([[a[0],y,a[1]],[b[0],y,b[1]]],.035,mat);
   box(0,-.17,0,7.4,.32,4.8,mats.floor);
   for(const e of t.edges){
    const a=t.nodes[e.a],b=t.nodes[e.b],g=gaps[e.kind];
    if(!g){wire(a,b,e.kind==='positive'?mats.red:e.kind==='fault'?mats.mark:mats.black);continue}
    const q=terminals(a,b,g),{x,z,l,r}=q;
    wire(a,l,e.kind==='source'?mats.black:e.kind==='voltmeter'?mats.red:e.kind==='lamp'?mats.black:mats.red);
    wire(r,b,e.kind==='source'?mats.red:e.kind==='voltmeter'?mats.black:e.kind==='lamp'?mats.black:mats.red);
    // Component terminals are separate; only the component spans the gap.
    for(const p of [l,r])cyl(p[0],.20,p[1],.055,.09,mats.steel);
    if(e.kind==='source'){box(x,.36,z,.82,.68,1.30,mats.blue);box(x,.715,z,.56,.03,.7,mats.dark);for(const p of [l,r])cyl(p[0],.32,p[1],.065,.28,mats.steel)}
    else if(e.kind==='switch'){box(x,.11,z,.68,.19,.44,mats.dark);for(const p of [l,r])cyl(p[0],.27,p[1],.07,.20,mats.steel);tube([[l[0],.39,l[1]],[r[0],t.closed?.39:.69,r[1]]],.045,mats.steel)}
    else if(e.kind==='lamp'){const load=m.loads.find(v=>v.id===e.id),power=Math.min(1,(load?.p||0)/10);
     cyl(x,.24,z,.24,.19,mats.dark);cyl(x,.39,z,.14,.16,mats.steel);ell(x,.62,z,.23,.27,.23,[.34+.62*power,.36+.42*power,.39-.17*power,0,.28]);for(const p of [l,r])tube([[p[0],.18,p[1]],[p[0],.32,p[1]]],.026,mats.steel)
    }else{box(x,.33,z,e.kind==='ammeter'?.48:.48,.48,.48,mats.dark);box(x,.585,z,.37,.025,.31,mats.green);for(const p of [l,r])tube([[p[0],.18,p[1]],[p[0],.37,p[1]]],.028,mats.steel)}
   }
   return out;
  }
  // 3D teaching bench: nodes and physical wire routing use the same edge table as solver.
  box(0,-.17,0,7.4,.32,4.8,mats.floor);const y=.18;
  const res=simple(s);
  function wire(a,b,color=mats.black){tube([[a[0],y,a[1]],[b[0],y,b[1]]],.045,color)}
  function lamp(a,b,l){const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;wire(a,[x,z]);wire([x,z],b);cyl(x,.32,z,.23,.30,mats.dark);const power=Math.min(1,(l?.p||0)/10),c=[.33+.62*power,.35+.40*power,.37-.14*power,0,.33];ell(x,.61,z,.23,.28,.23,c)}
  function sw(a,b,closed){const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,horiz=Math.abs(a[0]-b[0])>=Math.abs(a[1]-b[1]),dx=horiz?.19:0,dz=horiz?0:.19;wire(a,[x-dx,z-dz]);wire([x+dx,z+dz],b);cyl(x-dx,.30,z-dz,.075,.26,mats.steel);cyl(x+dx,.30,z+dz,.075,.26,mats.steel);tube([[x-dx,.44,z-dz],[x+dx,closed?.44:.77,z+dz]],.045,mats.steel)}
  box(-2.7,.35,0,.68,.65,1.30,mats.blue);const p=[-2.7,-1.35],n=[-2.7,1.35],a=[-.5,-1.35],b=[2.1,-1.35],d=[2.1,1.35],e=[-.5,1.35];wire(p,[-2.7,-.65],mats.red);wire([-2.7,.65],n);sw(p,a,s.enabled&&s.mode!=='open'&&s.mode!=='short');wire(a,b);if(s.mode==='series'){const mid=[2.1,0];lamp(b,mid,res.loads[0]);lamp(mid,d,res.loads[1])}else{lamp(b,d,res.loads[0]);if(s.mode==='parallel')lamp(a,e,res.loads[1])}wire(d,e);wire(e,n);
  if(['meters','terms','quantities'].includes(s.key)){box(.1,.42,0,1.12,.75,.84,mats.dark);box(.1,.81,0,.80,.035,.50,mats.green);cyl(.1,.85,.29,.12,.055,mats.steel)}
  return out;
 }
 return {simple,geometry,projectHoles,topology,schematic,gold42};
})(window.EDU_CGI);
