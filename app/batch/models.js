'use strict';
window.EDU_BATCH_MODEL=(function(C){
 // Unit 4.2: one terminal/edge graph for solver, 3D bench and standard-symbol diagram.
 const gold42=key=>['quantities','meters','terms'].includes(key);
 function topology(s){
  const instruments=s.key==='meters',accuracy=s.key==='terms',bx=instruments?.9:accuracy?1.05:1.7,vx=instruments?2.15:accuracy?2.75:3;
  const fault=s.mode==='short',closed=Boolean(s.enabled)&&s.mode!=='open'&&!fault,firstOnly=accuracy&&s.mode==='series';
  const nodes={P:[-2.9,-1.45],S:[-1.55,-1.45],A:[-.45,-1.45],R:[-.45,1.45],N:[-2.9,1.45],B:[bx,-1.45],D:[bx,1.45],M:[bx,0],VP:[vx,-1.45],VN:[vx,firstOnly?0:1.45]};
  const edges=[],add=(id,kind,a,b)=>edges.push({id,kind,a,b});
  add('DC','source','N','P');add('S1','switch','P','S');add('A1','ammeter','S','A');
  add('W1','positive','A','B');add('W2','return','D','R');add('W3','return','R','N');
  const branches=fault?[]:s.mode==='series'?[['L1','L2']]:s.mode==='parallel'?[['L1'],['L2']]:[['L1']];
  const load=accuracy?'resistor':'lamp';
  if(fault)add('FAULT','fault','B','D');
  else if(s.mode==='series'){add('L1',load,'B','M');add('L2',load,'M','D')}
  else{add('L1',load,'B','D');if(s.mode==='parallel')add('L2',load,'A','R')}
  // Only 4.2.3 measures the first resistor individually; 4.2.2 compares
  // two different voltmeters on exactly the same pair of nodes.
  add('W4','positive','B','VP');add('V1','voltmeter','VP','VN');add('W5',firstOnly?'intermediate':'return','VN',firstOnly?'M':'D');
  if(instruments){nodes.V2P=[3.42,-1.45];nodes.V2N=[3.42,1.45];add('W6','positive','VP','V2P');add('V2','voltmeter','V2P','V2N');add('W7','return','V2N','VN')}
  return {nodes,edges,branches,closed,fault,firstOnly};
 }
 function solve42(s,t=topology(s)){
  if(t.fault)return {warning:'Kısa devre arızası: ideal kaynak ve sıfır direnç için sonlu akım hesaplanamaz. Sayısal model enerjiyi engeller.',u:0,i:0,p:0,loads:[]};
  const r=Number(s.resistance),u=t.closed?Number(s.voltage):0,i=t.branches.reduce((sum,b)=>sum+u/(r*b.length),0);
  const loads=t.branches.flatMap(b=>b.map(id=>({id,u:u/b.length,i:u/(r*b.length),p:u*u/(r*b.length*b.length)})));
  return {u,i,p:u*i,loads};
 }
 // All meter values and tolerances are from the same model as the schematic.
 function instrument(s,m=solve42(s)){
  const range=s.key==='terms'&&[10,20,200].includes(Number(s.range))?Number(s.range):20;
  const step=s.key==='terms'&&Number(s.resolution)===.1?.1:.01;
  const voltage=s.key==='terms'?(m.loads[0]?.u||0):m.u;
  const digital=Math.round(voltage/step)*step;
  return {voltage,range,step,digital,overRange:voltage>range,analogError:range*.015,digitalError:Math.abs(digital)*.01+2*step,needle:Math.min(1,voltage/range)};
 }
 const topic42={
  quantities:{title:'Gerilim, akım, direnç ve güç',scene:'Ayarlanabilir DC kaynak · lamba yükleri',caption:'A seri, V yük grubuna paralel; güç ve enerji aynı ideal modelden hesaplanır.'},
  meters:{title:'Analog ve dijital voltmetre karşılaştırması',scene:'İbreli voltmetre · dijital voltmetre',caption:'V1 analog ve V2 dijital, aynı iki noktaya paralel; A seri ölçer. İki gösterim aynı ideal gerilimi okur.'},
  terms:{title:'Ölçme aralığı ve doğruluk',scene:'Direnç tezgâhı · kademeli analog ölçü aleti',caption:'V1 yalnız R1 uçlarını ölçer. 10/20/200 V kademesi ibre oranını ve hata sınırını değiştirir; dijital örnek karşılaştırması bağımsızdır.'}
 };
 // Split leads: symbol drawings and physical terminal gaps are independent in
 // scale, but never in connectivity.
 function terminals(a,b,gap){const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;return {x,z,l:[x-dx/len*gap,z-dz/len*gap],r:[x+dx/len*gap,z+dz/len*gap]}}
 const gaps={source:.65,switch:.20,lamp:.26,resistor:.33,ammeter:.24,voltmeter:.25};
 function schematic(s){
  const t=topology(s),m=solve42(s,t),v=instrument(s,m),fmt=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3});
  const map=p=>[Math.round(340+p[0]*84),Math.round(150+p[1]*76)],point=p=>map(p).join(' '),line=(a,b,c='#d4e5f4',w=3)=>'<path d="M '+point(a)+' L '+point(b)+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
  const label=(x,y,txt,size=15,color='#e8f1fa')=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" font-family="Segoe UI,Arial,sans-serif" text-anchor="middle">'+txt+'</text>';
  let html='<svg viewBox="0 0 680 365" role="img" aria-label="'+topic42[s.key].title+' canlı devre şeması" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="672" height="357" rx="11" fill="#132c3d" stroke="#426477"/>';
  for(const e of t.edges){
   const a=t.nodes[e.a],b=t.nodes[e.b],g=gaps[e.kind];
   html+='<g data-edge="'+e.id+'" data-kind="'+e.kind+'" data-from="'+e.a+'" data-to="'+e.b+'">';
   if(!g){html+=line(a,b,e.kind==='positive'?'#ed7770':e.kind==='fault'?'#f8a55a':'#d4e5f4');if(e.kind==='fault'){const [x,y]=map([(a[0]+b[0])/2,(a[1]+b[1])/2]);html+=label(x-37,y,'Arıza',12,'#f8a55a')}html+='</g>';continue}
   const q=terminals(a,b,g),[x,y]=map([q.x,q.z]),[lx,ly]=map(q.l),[rx,ry]=map(q.r);
   const c=e.kind==='source'?'#d4e5f4':e.kind==='voltmeter'?'#a4cfeb':'#d4e5f4';
   html+=line(a,q.l,c)+line(q.r,b,c);
   if(e.kind==='source'){
    html+='<path d="M '+lx+' '+ly+' V '+(y+9)+' M '+(x-12)+' '+(y+9)+' H '+(x+12)+' M '+(x-21)+' '+(y-9)+' H '+(x+21)+' M '+rx+' '+ry+' V '+(y-9)+'" stroke="#eef5ff" stroke-width="3" fill="none"/>'+label(x-31,y-17,'+',17)+label(x-31,y+23,'−',17)+label(x+44,y+5,fmt(s.voltage)+' V',13);
   }else if(e.kind==='switch'){
    html+='<circle cx="'+lx+'" cy="'+ly+'" r="4" fill="#f3d39a"/><circle cx="'+rx+'" cy="'+ry+'" r="4" fill="#f3d39a"/><path d="M '+lx+' '+ly+' L '+rx+' '+(t.closed?ry:ry-18)+'" stroke="#f3d39a" stroke-width="4" fill="none"/>'+label(x,y-23,'S1 · '+(t.closed?'1':'0'),12);
   }else if(e.kind==='resistor'){
    const l=m.loads.find(o=>o.id===e.id);
    html+='<rect x="'+(x-13)+'" y="'+Math.min(ly,ry)+'" width="26" height="'+Math.abs(ly-ry)+'" rx="2" fill="#183b4c" stroke="#e4f0f8" stroke-width="2.5"/>'+label(x-47,y-6,e.id.replace('L','R')+' · '+fmt(s.resistance)+' Ω',12)+label(x-45,y+11,fmt(l?.u||0)+' V',12);
   }else{
    const l=m.loads.find(o=>o.id===e.id),radius=e.kind==='lamp'?20:19,lit=Boolean(l?.p);
    html+='<circle cx="'+x+'" cy="'+y+'" r="'+radius+'" fill="'+(lit?'#ffcc79':'#132c3d')+'" stroke="'+(lit?'#ffeac0':'#cddfeb')+'" stroke-width="2.5"/>';
    if(e.kind==='lamp'){html+='<path d="M '+(x-12)+' '+(y-12)+' L '+(x+12)+' '+(y+12)+' M '+(x+12)+' '+(y-12)+' L '+(x-12)+' '+(y+12)+'" stroke="'+(lit?'#754b21':'#eef5ff')+'" stroke-width="2.5"/>'+label(x-47,y-8,e.id,12)+label(x-47,y+10,fmt(l?.u||0)+' V',12)}
    else if(e.kind==='ammeter')html+=label(x,y+6,'A',18)+label(x,y-25,fmt(m.i)+' A',12);
    else {html+=label(x,y+6,'V',18)+label(x-42,y-8,e.id,12)+label(x-42,y+10,s.key==='terms'&&v.overRange?'Aralık dışı':fmt(v.voltage)+' V',12,'#aee6ff')}
   }
   html+='</g>';
  }
  // Draw junction dots only where at least three branches actually meet.
  for(const n of Object.keys(t.nodes)){if(t.edges.filter(e=>e.a===n||e.b===n).length>=3){const [x,y]=map(t.nodes[n]);html+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="#eef5ff"/>'}}
  const status=t.fault?'Arıza · enerji engelli':t.closed?'S1 kapalı':'S1 açık';
  html+='<path d="M 18 274 H 662" stroke="#426477"/>'+label(340,291,status+' · ideal DC',12,'#b6cddd');
  if(s.key==='quantities')html+=label(340,317,'U yük = '+fmt(m.u)+' V     I = '+fmt(m.i)+' A     P = '+fmt(m.p)+' W',17)+label(340,342,'E (2 saat) = '+fmt(m.p*2)+' Wh',14,'#aadbf6');
  if(s.key==='meters'){
   html+=label(170,317,'V1 analog · '+fmt(v.voltage)+' V',15)+label(510,317,'V2 dijital · '+v.digital.toFixed(2).replace('.',',')+' V',15,'#aadbf6')+label(340,342,'İki voltmetre aynı iki ölçüm düğümüne paralel',13);
  }
  if(s.key==='terms'){
   html+=label(340,314,'V1: '+(t.fault?'arıza uçları':'R1 uçları')+' · 0–'+v.range+' V · '+(v.overRange?'Aralık dışı':fmt(v.voltage)+' V'),16)+label(340,342,'Analog sınır ±'+fmt(v.analogError)+' V   ·   Dijital örnek ±'+fmt(v.digitalError)+' V',13,'#aadbf6');
  }
  return html+'</svg>';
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
   const t=topology(s),m=solve42(s,t),v=instrument(s,m),y=.155;
   const brass=[.72,.48,.20,.83,.34],ceramic=[.88,.87,.80,0,.65],slate=[.20,.24,.28,0,.41],alum=[.62,.68,.72,1,.34],trim=[.08,.11,.15,0,.54],lcdBack=[.68,.77,.63,0,.45],lcdInk=[.045,.10,.075,0,.8],rubber=[.11,.13,.15,0,.75],white=[.94,.94,.88,0,.44];
   const width=s.key==='meters'?8.35:7.45;
   // Layered bench, insulated mounting surface, screw heads and raised feet.
   box(.10,-.18,0,width,.24,4.45,alum);box(.10,-.045,0,width-.13,.11,4.26,slate);box(.10,.02,0,width-.24,.065,4.12,[.76,.80,.80,0,.72]);
   for(const xx of [.10-width/2+.21,.10+width/2-.21])for(const zz of [-1.91,1.91]){cyl(xx,.071,zz,.074,.035,alum);box(xx,.091,zz,.105,.007,.013,trim);box(xx,-.32,zz,.22,.09,.22,rubber)}
   function wire(a,b,color){tube([[a[0],y,a[1]],[b[0],y,b[1]]],.038,color)}
   function terminal(p,color,height=.23){cyl(p[0],.13,p[1],.088,.12,rubber);cyl(p[0],height,p[1],.05,.15,brass);cyl(p[0],height+.055,p[1],.072,.042,color);box(p[0],height+.078,p[1],.08,.009,.016,trim)}
   // Seven-segment LCD surface geometry, every displayed digit driven by model.
   function lcd(x,z,Y,w,d,value){
    const str=String(value),glyph={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg','.':'p','-':'g','O':'abcdef','L':'def'};
    const step=w/(str.length+.65),H=Math.min(d*.72,step*1.6),S=step*.69,K=Math.max(.009,Math.min(S,H)*.14),seg={a:[0,-H/2,S,K],b:[S/2,-H/4,K,H/2-K],c:[S/2,H/4,K,H/2-K],d:[0,H/2,S,K],e:[-S/2,H/4,K,H/2-K],f:[-S/2,-H/4,K,H/2-K],g:[0,0,S,K],p:[S*.43,H/2,K,K]};
    box(x,Y-.025,z,w+.055,.035,d+.055,trim);box(x,Y,z,w,.018,d,lcdBack);
    for(let i=0;i<str.length;i++)for(const k of glyph[str[i]]||''){const [dx,dz,ww,dd]=seg[k];box(x+(i-(str.length-1)/2)*step+dx,Y+.012,z+dz,ww,.004,dd,lcdInk)}
   }
   // Physical high-contrast device legends, not floating screen-space tags.
   function mark(x,z,Y,str,H,mat=trim){
    const paths={A:[[[0,1],[.5,0],[1,1]],[[.22,.58],[.78,.58]]],V:[[[0,0],[.5,1],[1,0]]],L:[[[0,0],[0,1],[1,1]]],R:[[[0,1],[0,0],[1,0],[1,.5],[0,.5],[1,1]]],S:[[[1,0],[0,0],[0,.5],[1,.5],[1,1],[0,1]]],'1':[[[.4,.1],[.65,0],[.65,1]]],'2':[[[0,0],[1,0],[1,.5],[0,.5],[0,1],[1,1]]],'0':[[[0,0],[1,0],[1,1],[0,1],[0,0]]],'5':[[[1,0],[0,0],[0,.5],[1,.5],[1,1],[0,1]]]};
    const W=H*.58,step=W+H*.23;
    for(let i=0;i<str.length;i++)for(const path of paths[str[i]]||[]){tube(path.map(([a,b])=>[x+(i-(str.length-1)/2)*step+(a-.5)*W,Y,z+(b-.5)*H]),H*.052,mat)}
   }
   function analog(x,z,value,max,big,id){
    const W=big?1.14:.96,D=big?.97:.92,Y=.62,R=big?.43:.37,pivot=z+.18;
    box(x,.32,z,W,.54,D,trim);box(x,.565,z,W-.07,.08,D-.07,slate);box(x,.611,z,W-.14,.036,D-.14,white);
    for(let i=0;i<=20;i++){const angle=-Math.PI*.38+Math.PI*.76*i/20,rad=i%5===0?R-.085:R-.042;
     tube([[x+rad*Math.sin(angle),Y+.018,pivot-rad*Math.cos(angle)],[x+R*Math.sin(angle),Y+.018,pivot-R*Math.cos(angle)]],i%5===0?.012:.006,trim)}
    const angle=-Math.PI*.38+Math.PI*.76*Math.min(1,Math.max(0,value/max));tube([[x,Y+.045,pivot],[x+(R-.028)*Math.sin(angle),Y+.045,pivot-(R-.028)*Math.cos(angle)]],.013,mats.red);
    cyl(x,Y+.045,pivot,.044,.035,alum);
    // Small LCD identifies the selected full-scale range; scale itself is mechanical.
    lcd(x,z+.33,Y+.025,.29,.095,String(max));mark(x-.32,z+.31,Y+.017,id,.10);mark(x-.32,z+.04,Y+.017,'0',.09);
   }
   function digital(x,z,value,big,id){
    const W=big?.99:.77,D=big?.95:.72;
    box(x,.315,z,W,.51,D,rubber);box(x,.57,z,W-.07,.07,D-.07,slate);lcd(x,z-.075,.625,W-.19,D*.43,value);
    for(let i=0;i<3;i++)box(x+(i-1)*.15,.624,z+D*.22,.10,.035,.075,i===1?mats.mark:trim);mark(x,z+D*.39,.616,id,.10,white);
   }
   for(const e of t.edges){
    const a=t.nodes[e.a],b=t.nodes[e.b],g=gaps[e.kind];
    if(!g){wire(a,b,e.kind==='positive'?mats.red:e.kind==='fault'?mats.mark:e.kind==='intermediate'?slate:mats.black);continue}
    const analogMeter=e.kind==='voltmeter'&&(s.key==='terms'||s.key==='meters'&&e.id==='V1');
    const physicalGap=e.kind==='source'?.72:e.kind==='switch'?.23:e.kind==='resistor'?.39:e.kind==='lamp'?.32:analogMeter?.54:e.kind==='ammeter'?.43:.51;
    const {x,z,l,r}=terminals(a,b,physicalGap);
    wire(a,l,e.kind==='source'?mats.black:e.kind==='voltmeter'?mats.red:e.kind==='lamp'||e.kind==='resistor'?slate:mats.red);
    wire(r,b,e.kind==='source'?mats.red:e.kind==='voltmeter'?mats.black:e.kind==='lamp'||e.kind==='resistor'?slate:mats.red);
    if(e.kind==='source'){
     box(x,.43,z,.98,.73,1.34,slate);box(x,.79,z,.89,.075,1.20,alum);lcd(x,z-.20,.85,.62,.37,String(s.voltage));
     for(let i=0;i<5;i++)box(x,.841,z+.20+i*.045,.56,.012,.013,trim);
     terminal(l,mats.black,.31);terminal(r,mats.red,.31);mark(x+.30,z-.20,.849,'V',.10,trim);
    }else if(e.kind==='switch'){
     box(x,.11,z,.76,.13,.47,trim);for(const p of [l,r])terminal(p,brass,.25);
     tube([[l[0],.34,l[1]],[r[0],t.closed?.34:.65,r[1]]],.046,brass);
     const yHandle=t.closed?.34:.62;box(r[0]-.047,yHandle,z,.18,.085,.075,trim);mark(x,z+.39,.066,'S1',.17);
    }else if(e.kind==='lamp'){
     const load=m.loads.find(o=>o.id===e.id),pwr=Math.min(1,(load?.p||0)/8);
     box(x,.115,z,.63,.14,.63,ceramic);for(const p of [l,r])terminal(p,brass,.19);
     cyl(x,.25,z,.229,.18,trim);cyl(x,.39,z,.163,.15,brass);
     for(let j=0;j<4;j++)cyl(x,.335+j*.035,z,.175,.018,alum);
     cyl(x,.49,z,.115,.10,alum);
     ell(x,.72,z,.252,.282,.252,[.54+.42*pwr,.58+.19*pwr,.61-.36*pwr,.10,.17]);mark(x-.48,z+.25,.066,e.id,.18);
    }else if(e.kind==='resistor'){
     box(x,.11,z,.59,.14,.76,trim);for(const p of [l,r])terminal(p,brass,.19);
     box(x,.29,z,.38,.23,.54,ceramic);
     for(let j=0;j<5;j++)box(x,.415,z-.19+j*.095,.32,.024,.045,[.65,.64,.60,0,.63]);
     for(const p of [l,r])tube([[p[0],.23,p[1]],[p[0],.30,p[1]],[x,.30,z+(p[1]-z)*.65]],.029,alum);mark(x-.43,z+.20,.066,e.id.replace('L','R'),.18);
    }else{
     if(analogMeter)analog(x,z,v.voltage,v.range,s.key==='terms',e.id);
     else digital(x,z,e.kind==='ammeter'?Number(m.i.toFixed(3)).toString():v.digital.toFixed(2),e.kind==='voltmeter'&&s.key==='meters',e.kind==='ammeter'?'A':e.id);
     terminal(l,mats.red,.24);terminal(r,mats.black,.24);
    }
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
 return {simple,geometry,projectHoles,topology,schematic,gold42,instrument,topic42};
})(window.EDU_CGI);
