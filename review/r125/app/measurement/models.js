'use strict';
window.EDU_MEASURE_MODEL=(function(C,B){
 const keys=['volt','amp','units','clamp','freq','watt','cos','energy'];
 function initial(key){return {key,voltage:12,resistance:24,source:['freq','cos','clamp'].includes(key)?'AC':'DC',frequency:50,xRatio:0,main:true,load1:true,load2:false,connection:'correct',clamp:'single',sensor:'hall',enabled:false,energy:0,minutes:0}}
 function gate(s){if(s.connection!=='correct')return 'Hatalı ölçüm bağlantısı; sanal enerji engellendi.';if(['freq','cos'].includes(s.key)&&s.source!=='AC')return 'Bu deneyde sinüzoidal AC gerekir.';return ''}
 function calc(s){
 const live=s.enabled&&s.main&&!gate(s),U=live?s.voltage:0,ac=s.source==='AC',dual=['amp','units'].includes(s.key),count=Number(s.load1)+(dual?Number(s.load2):0),X=ac&&['watt','cos'].includes(s.key)?s.resistance*s.xRatio:0,Z=Math.hypot(s.resistance,X);
 const base=B.simple({voltage:U,resistance:Z,enabled:live&&count>0,mode:count===2?'parallel':'single'});
 const I=count?base.i:0,phi=Math.atan2(X,s.resistance),S=U*I,P=I*I*s.resistance/(count||1),Q=I*I*X/(count||1),pf=S>1e-12?P/S:null,branch=I/(count||1);
 let reading=null,unit='',status='';
 if(s.key==='volt'){reading=live?U:s.enabled&&!s.main&&!s.load1?null:0;unit='V';if(reading===null)status='Yalıtılmış düğüm: ideal gerilim tanımsız.'}
 if(dual){reading=I;unit='A'}
 if(s.key==='clamp'){reading=s.sensor==='ct'&&!ac?null:s.clamp==='both'?0:branch;unit='A';if(reading===null)status='AC akım trafolu pens DC için uygun değil.'}
 if(s.key==='freq'){reading=live&&ac?s.frequency:null;unit='Hz';if(reading===null)status='Geçerli AC sinyali yok.'}
 if(s.key==='watt'){reading=P;unit='W'}
 if(s.key==='cos'){reading=pf;if(pf===null)status='S=0: güç katsayısı tanımsız.'}
 if(s.key==='energy'){reading=100+s.energy;unit='kWh'}
 return {U,I,P,Q,S,pf,phi,branch,reading,unit,status,live,ac,period:live&&ac?1/s.frequency:null}
 }
 function step(s,min){if(s.key!=='energy'||![1,10].includes(min)||!s.enabled||gate(s))return s;return {...s,minutes:s.minutes+min,energy:s.energy+calc(s).P*min/60000}}
 const groups=[['V','mV','kV'],['A','mA','µA','kA'],['Hz','kHz','MHz','GHz'],['W','mW','kW','MW'],['Wh','kWh','MWh','GWh']],factors={V:1,mV:.001,kV:1000,A:1,mA:.001,'µA':.000001,kA:1000,Hz:1,kHz:1e3,MHz:1e6,GHz:1e9,W:1,mW:.001,kW:1e3,MW:1e6,Wh:1,kWh:1e3,MWh:1e6,GWh:1e9};
 // Decimal point or Turkish decimal comma, optional scientific notation; no grouping or hexadecimal.
 function parseDecimal(raw){const s=String(raw).trim();if(!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:[eE][+-]?\d+)?$/.test(s))return null;const v=Number(s.replace(',','.'));return Number.isFinite(v)?v:null}
 function convert(v,a,b){if(!Number.isFinite(v)||!groups.some(g=>g.includes(a)&&g.includes(b)))return null;const n=v*factors[a]/factors[b];return Number.isFinite(n)?n:null}
 function diagram(s){const n={P:[-3,-1.65],N:[-3,1.65],A:[-1.3,-1.65],T:[0,-1.65],R:[0,1.65],B:[2.65,-1.65],C:[2.65,1.65],D:[1.2,-1.65],E:[1.2,1.65],D1:[1.2,-.7],B1:[2.65,-.7]},e=[];
 const add=(type,a,b,label='',closed=true)=>e.push({type,a:n[a],b:n[b],label,closed});const dual=['amp','units'].includes(s.key),two=['watt','cos','energy'].includes(s.key);
 add('source','P','N',s.source);add('switch','P','A','S1',s.main);add(dual||two?'meter':'wire','A','T',dual?'A':two?'I':'');add('wire','N','R');
 if(['volt','freq'].includes(s.key)||two)add('meter','T','R',s.key==='volt'?'V':s.key==='freq'?'Hz':'U');
 if(dual){add('wire','T','D');add('wire','D','B');add('wire','R','E');add('wire','E','C');add('switch','D','D1','S2',s.load1);add('load','D1','E','R1');add('switch','B','B1','S3',s.load2);add('load','B1','C','R2')}
 else{add('switch','T','B','S2',s.load1);add('load','B','C','R1');add('wire','C','R')}return e}
 const mat={metal:[.7,.74,.78,1,.32],black:[.13,.16,.18,0,.65],blue:[.12,.28,.47,0,.43],red:[.66,.1,.08,0,.47],board:[.77,.8,.82,0,.78],green:[.28,.45,.32,0,.65],white:[.87,.88,.87,0,.52],yellow:[.83,.59,.12,0,.48]};
 function energyDisplayText(s){if(!s||s.key!=='energy'||!Number.isFinite(s.energy)||s.energy<0||s.energy>10000)return '--';return energyStudy(s).last.toFixed(6)}

 // Manufacturer V1.0 external dimensions only; representative face, not wiring or internal CAD.
 const energyReferenceDimensions=Object.freeze({widthMm:18,heightMm:118,depthMm:64,railMm:35,scaleMm:20,photo:'https://www.eastrongroup.com/eastrongroup/2024/04/25/sdm120-m-5-1.png',source:'https://es.eastrongroup.com/eastrongroup/2025/03/22/eastronsdm120-musermanualv1.0.pdf'});
 function energyReferenceReading(s){let v;try{v=energyStudy(s).last}catch(e){if(e?.message==='Geçersiz sayaç durumu')return '--';throw e}return Number.isFinite(v)&&v>=0&&v<=99999.9?v.toFixed(v<10000?2:1):'--'}

 function energyReferenceGeometry(s){
  const a=[];a.normals=[];a.material=[];a.surface=[];
  const append=(fn,m,r,finish=null)=>{const b=[];b.normals=[];fn(b);a.push(...b);a.normals.push(...b.normals);for(let i=0;i<b.length;i+=6){a.material.push(m,r);if(finish&&m===1){const [x,y,z]=finish;a.surface.push((b[i]-x)*20,(b[i+1]-y)*20,(b[i+2]-z)*20,1)}else a.surface.push(0,0,0,0)}};
  const box=(x,y,z,w,h,d,c,m=0,r=.58)=>append(b=>C.box(b,x,y,z,w,h,d,c),m,r);
  const cyl=(x,y,z,radius,h,c,m=0,r=.5)=>append(b=>C.cylinder(b,x,y,z,radius,h,c,48),m,r,m===1?[x,y,z]:null);
  const shell=[.88,.89,.87],face=[.93,.93,.9],edge=[.72,.74,.73],dark=[.095,.12,.14],screen=[.77,.8,.78],ink=[.055,.07,.065],steel=[.64,.69,.72],blue=[.07,.22,.44],rubber=[.16,.17,.17];
  // SDM120-M photographed stepped exterior; secondary dimensions are illustrative.
  // 20 mm/unit; 18 x 118 x 64 mm envelope, 35 mm nominal rail opening.
  box(0,.9,0,.9,1.30,5.9,shell);
  for(const sign of [-1,1]){
   box(0,.125,sign*1.9125,.9,.25,2.075,shell);
   box(0,1.78,sign*1.98,.9,.46,1.94,shell);
   box(0,2.18,sign*1.50,.9,.34,.79,face);
   // Recess appearances reproduced from the photo only; no conductor bores or wiring model.
   for(const x of [-.21,.21]){cyl(x,2.016,sign*2.48,.107,.024,dark);cyl(x,2.033,sign*2.48,.079,.022,steel,1,.31);box(x,2.047,sign*2.48,.106,.005,.019,dark);box(x,2.047,sign*2.48,.019,.005,.106,dark)}
   for(const x of [-.25,0,.25]){cyl(x,2.366,sign*1.53,.083,.022,dark);cyl(x,2.381,sign*1.53,.059,.018,steel,1,.32);box(x,2.392,sign*1.53,.08,.004,.014,dark);box(x,2.392,sign*1.53,.014,.004,.08,dark)}
  }
  box(0,2.23,0,.9,1.36,2.25,face);
  box(0,2.925,0,.8,.05,2.13,edge,0,.45);
  box(0,3.02,-.91,.76,.14,.27,blue,0,.4);
  box(0,3.01,-.14,.66,.11,1.35,dark,0,.38);
  // The LCD backlight is a separate educational emissive material (tag 3).
  const lcdStart=a.surface.length;box(0,3.079,-.14,.58,.028,1.24,screen,0,.28);
  for(let i=lcdStart+3;i<a.surface.length;i+=4)a.surface[i]=3;
  cyl(0,3.06,.79,.145,.12,edge,0,.42);cyl(0,3.15,.79,.108,.1,rubber,0,.67);cyl(.27,3.03,.79,.044,.06,dark);
  // Digits run lengthwise as shown in the manufacturer's product photo.
  const raw=energyReferenceReading(s),str=raw==='--'?raw:raw.padStart(7,'0'),glyph={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg','-':'g','.':'p'};
  const step=1.14/(Math.max(7,str.length)+1),H=step*1.55,S=step*.71,K=step*.13,seg={a:[0,-H/2,S,K],b:[S/2,-H/4,K,H/2-K],c:[S/2,H/4,K,H/2-K],d:[0,H/2,S,K],e:[-S/2,H/4,K,H/2-K],f:[-S/2,-H/4,K,H/2-K],g:[0,0,S,K],p:[S*.42,H/2,K,K]};
  for(let i=0;i<str.length;i++)for(const k of glyph[str[i]]||''){const [du,dv,w,d]=seg[k];box(-dv,3.096,-.14+(i-(str.length-1)/2)*step+du,d,.006,w,ink,0,.82)}
  // Educational unit legend on LCD; not a reproduction of manufacturer firmware.
  const unitGlyphs=[['10000','10000','10010','10100','11000','10100','10010'],['10001','10001','10001','10101','10101','10101','01010'],['10000','10000','10110','11001','10001','10001','10001']];
  const pixel=.017,originZ=.105,originX=-.158;
  for(let c=0;c<unitGlyphs.length;c++)for(let row=0;row<7;row++)for(let col=0;col<5;col++)if(unitGlyphs[c][row][col]==='1'){
   const x=originX-row*pixel,z=originZ+(c*6+col)*pixel,h=pixel/2;
   for(const [dx,dz] of [[-h,-h],[-h,h],[h,h],[-h,-h],[h,h],[h,-h]]){a.push(x+dx,3.1,z+dz,...ink);a.normals.push(0,1,0);a.material.push(0,.82);a.surface.push(0,0,0,0)}
  }
  return a;
 }
 function geometry(s){const out=[];out.normals=[];out.material=[];
 function add(fn,m){const a=[];a.normals=[];fn(a,m.slice(0,3));for(let i=0;i<a.length;i+=6){out.push(...a.slice(i,i+6));out.normals.push(...a.normals.slice(i/2,i/2+3));out.material.push(m[3],m[4])}}
 const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,48),m),tube=(p,r,m)=>add((a,c)=>C.tube(a,p,r,c,16),m),ell=(x,y,z,rx,ry,rz,m)=>add((a,c)=>C.ellipsoid(a,x,y,z,rx,ry,rz,c),m);
 // Model-driven seven-segment readouts on the existing horizontal LCD faces.
 // Digits are raised only by a small rendering clearance, not physical engraving.
 function lcdValue(s,label){const r=calc(s);return label==='I'?r.I:label==='U'?r.U:label==='V'||label==='Hz'||label==='clamp'?r.reading:null}
 function lcdText(value){if(!Number.isFinite(value))return '--';return String(Number(value.toFixed(3)))}
 function lcd(x,y,z,w,d,label,overrideText=null){const str=overrideText??lcdText(lcdValue(s,label)),ink=[.075,.13,.10,0,.86],glyph={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg','-':'g','.':'p'},step=w/(str.length+1),H=Math.min(d*.67,step*1.48),S=step*.68,K=Math.max(.004,Math.min(S,H)*.13),seg={a:[0,-H/2,S,K],b:[S/2,-H/4,K,H/2-K],c:[S/2,H/4,K,H/2-K],d:[0,H/2,S,K],e:[-S/2,H/4,K,H/2-K],f:[-S/2,-H/4,K,H/2-K],g:[0,0,S,K],p:[S*.42,H/2,K,K]};
  for(let i=0;i<str.length;i++)for(const k of glyph[str[i]]||''){const [dx,dz,ww,dd]=seg[k];box(x+(i-(str.length-1)/2)*step+dx,y,z+dz,ww,.004,dd,ink)}
 }
 const r=calc(s),y=.13;
 // R125 training bench: illustrative laminated panel and underside supports; no electrical changes.
 if(s.key==='energy'){const base=[.23,.28,.31,0,.69],edge=[.43,.48,.51,0,.62];box(0,-.22,0,7.3,.08,4.8,base);box(0,-.145,0,7.3,.07,4.8,edge);box(0,-.075,0,7.28,.15,4.78,mat.board);for(const x of [-3.15,3.15])for(const z of [-1.92,1.92])cyl(x,-.30,z,.15,.08,mat.black);}else box(0,-.13,0,7.3,.26,4.8,mat.board);
 function wire(a,b,m=mat.black){if(Math.hypot(a[0]-b[0],a[1]-b[1])>.001)tube([[a[0],y,a[1]],[b[0],y,b[1]]],.042,m)}
 for(const e of diagram(s)){const [a,b]=[e.a,e.b],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),u=[dx/l,dz/l];if(e.type==='wire'){wire(a,b);continue}const h=e.type==='switch'?.20:e.type==='source'?.58:e.type==='meter'?.4:.34,p=[x-u[0]*h,z-u[1]*h],q=[x+u[0]*h,z+u[1]*h];wire(a,p,e.type==='source'?mat.red:mat.black);wire(q,b);
 if(e.type==='switch'){for(const t of [p,q])cyl(t[0],.22,t[1],.075,.24,mat.metal);tube([[p[0],.37,p[1]],[q[0],e.closed?.37:.68,q[1]]],.045,mat.metal)}
 if(e.type==='source'){box(x,.38,z,Math.abs(u[0])*1.15+.72,.74,Math.abs(u[1])*1.15+.72,mat.blue);box(x,.77,z,.55,.025,.33,mat.black);
 if(s.key==='energy'){const panel=[.22,.27,.30,0,.58],glass=[.55,.66,.48,0,.38];box(x,.79,z,.50,.012,.28,glass);lcd(x,.801,z,.46,.25,'V',lcdText(s.voltage));for(const side of [-1,1]){box(x,.754,z+side*.64,.50,.028,.30,panel);cyl(x,.786,z+side*.64,.095,.05,mat.black);cyl(x,.816,z+side*.64,.056,.012,side===-1?mat.red:mat.black);}cyl(x+.20,.76,z+.25,.055,.045,r.live?[.18,.64,.31,0,.40]:mat.black);}}

 if(e.type==='meter'){box(x,.32,z,.75,.57,.75,mat.black);box(x,.622,z,.55,.027,.37,mat.green);lcd(x,.638,z,.50,.32,e.label);for(const t of [p,q])cyl(t[0],.23,t[1],.065,.22,mat.metal);
 if(s.key==='energy'){const bezel=[.25,.30,.33,0,.49];for(const side of [-1,1])box(x+side*.31,.617,z,.044,.04,.59,bezel);for(const side of [-1,1])box(x,.617,z+side*.27,.58,.04,.036,bezel);}}

 if(e.type==='load'){const on=e.label==='R2'?s.load2:s.load1;box(x,.25,z,.6,.38,.67,mat.black);cyl(x,.49,z,.22,.13,mat.metal);ell(x,.72,z,.23,.27,.23,r.live&&on?mat.yellow:mat.white)}}
 // Separate pedagogical display, not a wired meter or a manufacturer-specific housing.
 if(s.key==='energy'){const x=-1.50,z=0,frame=[.18,.26,.33,0,.52],bezel=[.055,.075,.09,0,.48],display=[.56,.67,.47,0,.76];
  box(x,.14,z,2.04,.28,.98,frame);box(x,.30,z,1.96,.045,.86,bezel);box(x,.334,z,1.86,.025,.66,display);
  lcd(x,.349,z,1.80,.61,'E',energyDisplayText(s));
 }
 if(s.key==='clamp'){const x=-1.1,z=.55;box(x,.26,z,.56,.52,.92,mat.black);for(const side of [0,1]){const pts=Array.from({length:49},(_,i)=>{const a=side*Math.PI+i*Math.PI/48;return [x+.40*Math.cos(a),.77+.40*Math.sin(a),z]});tube(pts,.092,mat.metal)}for(const [i,m] of [[0,mat.red],[1,mat.blue]]){const xx=x+(i===0?-.13:s.clamp==='both'?.13:.70);tube([[xx,.77,-.28],[xx,.77,1.52]],.058,m)}box(x,.53,z+.31,.39,.025,.31,mat.green);lcd(x,.545,z+.31,.35,.27,'clamp')}
 return out}
 function snapshot(s){return Object.fromEntries(['key','voltage','resistance','source','frequency','xRatio','main','load1','load2','clamp','sensor','energy','minutes'].map(k=>[k,s[k]]))}
 function validSnapshot(x,key){if(!x||x.key!==key||!keys.includes(key)||![6,12,18].includes(x.voltage)||![12,24,48].includes(x.resistance)||!['AC','DC'].includes(x.source)||![20,50,60,100,400].includes(x.frequency)||![-.75,0,.75].includes(x.xRatio)||!['single','both'].includes(x.clamp)||!['hall','ct'].includes(x.sensor)||!['main','load1','load2'].every(k=>typeof x[k]==='boolean')||!Number.isFinite(x.energy)||x.energy<0||x.energy>10000||!Number.isInteger(x.minutes)||x.minutes<0||x.minutes>10000000)throw Error('Geçersiz deney kaydı');return snapshot(x)}
 function voltageStudy(s){
 if(!s||s.key!=='volt'||![6,12,18].includes(s.voltage)||![12,24,48].includes(s.resistance)||!['DC','AC'].includes(s.source)||typeof s.enabled!=='boolean'||typeof s.main!=='boolean'||typeof s.load1!=='boolean'||!['correct','wrong'].includes(s.connection))throw Error('Geçersiz gerilim deney durumu');
 if(gate(s))return {blocked:true,rows:[],reading:null};
 const rows=[[true,true],[true,false],[false,true],[false,false]].map(([main,load1])=>{const r=calc({...s,main,load1});return {main,load1,reading:r.reading,loadV:r.live&&load1?r.U:0,loadA:r.I,loadW:r.P,peak:s.source==='AC'&&r.reading!==null?r.reading*Math.SQRT2:null}});
 return {blocked:false,rows,reading:calc(s).reading};
}
 function voltagePolarity(s,probe){
 if(!['normal','reverse'].includes(probe))throw Error('Geçersiz prob yönü');
 const q=voltageStudy(s);if(q.blocked||!s.enabled||q.reading===null)return {status:q.blocked?'blocked':!s.enabled?'off':'floating',reading:null,rms:null,peak:null,phase:null};
 const v=q.reading,sign=probe==='reverse'?-1:1;
 if(s.source==='DC')return {status:'ok',reading:v===0?0:sign*v,rms:null,peak:null,phase:null};
 return {status:'ok',reading:v,rms:v,peak:v*Math.SQRT2,phase:v===0?null:probe==='reverse'?180:0};
}
 function currentStudy(s){
 if(!s||!['amp','units'].includes(s.key)||![6,12,18].includes(s.voltage)||![12,24,48].includes(s.resistance)||!['DC','AC'].includes(s.source)||!['enabled','main','load1','load2'].every(k=>typeof s[k]==='boolean')||!['correct','wrong'].includes(s.connection))throw Error('Geçersiz akım deney durumu');
 if(gate(s)||!s.enabled)return {status:gate(s)?'blocked':'off',rows:[],actual:null};
 const sample=(a,b)=>{const v=calc({...s,load1:a,load2:b}),i1=a&&v.live?v.U/s.resistance:0,i2=b&&v.live?v.U/s.resistance:0;return {a,b,i1,i2,total:v.I,req:a||b?s.resistance/(Number(a)+Number(b)):null,p:v.P}};
 return {status:'ok',rows:[[false,false],[true,false],[false,true],[true,true]].map(([a,b])=>sample(a,b)),actual:sample(s.load1,s.load2)};
}
 function conversionExercise(key,index,raw){
 const sets={volt:[[380,'V','kV'],[.6,'V','mV'],[.22,'kV','V'],[-12,'V','mV'],[2500,'mV','V']],units:[[3.5,'kA','A'],[750,'mA','A'],[2.4,'A','mA'],[320,'µA','mA'],[.5,'A','µA']],freq:[[20,'MHz','Hz'],[86,'Hz','kHz'],[4500,'kHz','MHz'],[.025,'GHz','kHz'],[50,'Hz','kHz']],watt:[[3.5,'kW','W'],[750,'W','kW'],[2.4,'MW','kW'],[500,'mW','W'],[3.2,'MW','kW']],energy:[[4500,'Wh','kWh'],[3.2,'kWh','Wh'],[5,'MWh','kWh'],[2.5,'GWh','MWh'],[.5,'kWh','Wh']]};
 if(!Object.hasOwn(sets,key)||!Number.isInteger(index)||index<0||index>=sets[key].length)throw Error('Geçersiz alıştırma');
 const [value,from,to]=sets[key][index],expected=convert(value,from,to),answer=parseDecimal(raw),valid=answer!==null;
 return {value,from,to,expected,answer,valid,correct:valid&&Math.abs(answer-expected)<=Math.abs(expected)*1e-10};
}
 function clampStudy(s){
 if(!s||s.key!=='clamp'||![6,12,18].includes(s.voltage)||![12,24,48].includes(s.resistance)||!['DC','AC'].includes(s.source)||!['enabled','main','load1'].every(k=>typeof s[k]==='boolean')||!['correct','wrong'].includes(s.connection))throw Error('Geçersiz pens deneyi');
 if(gate(s)||!s.enabled)return {status:gate(s)?'blocked':'off',rows:[],loadA:null};
 const loadA=calc(s).branch;
 const rows=['DC','AC'].flatMap(source=>['hall','ct'].flatMap(sensor=>['single','return','both'].map(jaw=>{
 const valid=sensor==='hall'||source==='AC',out=jaw==='return'?0:loadA,back=jaw==='single'?0:-loadA,net=out+back;
 return {source,sensor,jaw,out,back,net,valid,reading:valid?Math.abs(net):null,dcSigned:valid&&source==='DC'?net:null,acPeak:valid&&source==='AC'?Math.abs(net)*Math.SQRT2:null};
 })));
 return {status:'ok',rows,loadA};
}
 function currentApplication(s){
 if(!s||s.key!=='amp')throw Error('Geçersiz akım uygulaması');
 const q=currentStudy(s);if(q.status!=='ok')return {status:q.status,rows:[],deltaA:null};
 if(!s.main)return {status:'main-open',rows:[],deltaA:null};
 const rows=['DC','AC'].flatMap(source=>[false,true].map(load2=>{
 const r=calc({...s,source,main:true,load1:true,load2});
 return {source,load2,i1:r.U/s.resistance,i2:load2?r.U/s.resistance:0,total:r.I,p:r.P,req:s.resistance/(load2?2:1)};
 }));
 return {status:'ok',rows,deltaA:rows[1].total-rows[0].total};
}
 function frequencyStudy(s){
 if(!s||s.key!=='freq'||![6,12,18].includes(s.voltage)||![12,24,48].includes(s.resistance)||!['DC','AC'].includes(s.source)||!Number.isFinite(s.frequency)||s.frequency<=0||!['enabled','main','load1'].every(k=>typeof s[k]==='boolean')||!['correct','wrong'].includes(s.connection))throw Error('Geçersiz frekans deney durumu');
 const status=s.connection!=='correct'?'blocked':s.source!=='AC'?'dc':!s.enabled?'off':!s.main?'no-signal':s.frequency<20||s.frequency>400?'out-of-range':'ok';
 if(status!=='ok')return {status,frequency:null,periodMs:null,rows:[],counters:[]};
 const frequency=s.frequency,periodMs=1000/frequency;
 const rows=[true,false].map(load1=>{const r=calc({...s,load1});return {load1,reading:r.reading,current:r.I,power:r.P,periodMs:r.period*1000}});
 const counters=[100,250,1000].map(windowMs=>{const cycles=frequency*windowMs/1000,edges=Math.floor(cycles),estimateHz=edges*1000/windowMs;return {windowMs,cycles,edges,estimateHz,errorHz:estimateHz-frequency,stepHz:1000/windowMs}});
 return {status,frequency,periodMs,rows,counters};
}
 function powerStudy(s){
 if(!s||!['watt','cos'].includes(s.key)||![6,12,18].includes(s.voltage)||![12,24,48].includes(s.resistance)||!['DC','AC'].includes(s.source)||![-.75,0,.75].includes(s.xRatio)||!['enabled','main','load1'].every(k=>typeof s[k]==='boolean')||!['correct','wrong'].includes(s.connection))throw Error('Geçersiz güç deneyi');
 const status=gate(s)?'blocked':!s.enabled?'off':!s.main?'main-open':'ok';
 if(status!=='ok')return {status,actual:null,rows:[],application:null};
 const sample=(source,xRatio)=>{
 const r=calc({...s,key:'watt',source,xRatio}),X=source==='AC'?s.resistance*xRatio:0,phi=Math.atan2(X,s.resistance),N=128;
 let mean=0,min=Infinity,max=-Infinity;
 for(let k=0;k<N;k++){const t=2*Math.PI*k/N,p=source==='AC'?2*r.U*r.I*Math.sin(t)*Math.sin(t-phi):r.U*r.I;mean+=p/N;min=Math.min(min,p);max=Math.max(max,p);}
 return {source,xRatio:source==='AC'?xRatio:0,U:r.U,I:r.I,R:s.resistance,X,Z:Math.hypot(s.resistance,X),P:r.P,Q:r.Q,S:r.S,pf:source==='AC'?r.pf:null,phiDeg:source==='AC'&&r.S>0?phi*180/Math.PI:null,mean,min,max,triangleResidual:r.S*r.S-r.P*r.P-r.Q*r.Q};
 };
 const actual=sample(s.source,s.xRatio),rows=[sample('DC',0),sample('AC',0),sample('AC',.75),sample('AC',-.75)];
 const application=s.source==='AC'?{voltmeter:actual.U,ammeter:actual.I,clamp:actual.I,wattmeter:actual.P,cos:actual.pf,calculated:actual.pf===null?null:actual.U*actual.I*actual.pf,difference:actual.pf===null?null:actual.P-actual.U*actual.I*actual.pf}:null;
 return {status,actual,rows,application};
}
 function indexDifference(first,last){
 const micro=raw=>{const t=String(raw).trim();if(!/^\d{1,7}(?:[.,]\d{1,6})?$/.test(t))return null;const [a,b='']=t.replace(',','.').split('.'),n=Number(a)*1000000+Number(b.padEnd(6,'0'));return n<=1000000000000?n:null;};
 const a=micro(first),b=micro(last);
 if(a===null||b===null)return {status:'invalid',kWh:null,Wh:null,J:null};
 if(b<a)return {status:'decrease',kWh:null,Wh:null,J:null};
 const d=b-a;return {status:'ok',kWh:d/1000000,Wh:d/1000,J:d*3.6};
}
 function energySchedule(initial,segments){
 if(!Number.isFinite(initial)||initial<0||initial>1000000||!Array.isArray(segments)||segments.length<1||segments.length>12||!segments.every(x=>x&&Number.isFinite(x.powerW)&&x.powerW>=0&&x.powerW<=10000&&Number.isInteger(x.minutes)&&x.minutes>=0&&x.minutes<=1440))throw Error('Geçersiz enerji senaryosu');
 let totalWh=0,minutes=0;const rows=segments.map(x=>{const Wh=x.powerW*x.minutes/60;totalWh+=Wh;minutes+=x.minutes;return {powerW:x.powerW,minutes:x.minutes,Wh,kWh:Wh/1000,elapsedMinutes:minutes,index:initial+totalWh/1000};});
 return {initial,rows,minutes,Wh:totalWh,kWh:totalWh/1000,J:totalWh*3600,last:initial+totalWh/1000};
}
 function energyStudy(s){
 if(!s||s.key!=='energy'||![6,12,18].includes(s.voltage)||![12,24,48].includes(s.resistance)||!['DC','AC'].includes(s.source)||!['enabled','main','load1'].every(k=>typeof s[k]==='boolean')||!['correct','wrong'].includes(s.connection)||!Number.isFinite(s.energy)||s.energy<0||s.energy>10000||!Number.isInteger(s.minutes)||s.minutes<0||s.minutes>10000000)throw Error('Geçersiz sayaç durumu');
 const status=gate(s)?'blocked':!s.enabled?'off':!s.main?'main-open':!s.load1?'load-open':'ok';
 return {status,initial:100,last:100+s.energy,kWh:s.energy,Wh:s.energy*1000,J:s.energy*3600000,minutes:s.minutes,powerW:status==='ok'?calc(s).P:0,book:energySchedule(100,[{powerW:1000,minutes:10}])};
}
 return {initial,gate,calc,step,convert,parseDecimal,groups,diagram,geometry,snapshot,validSnapshot,voltageStudy,voltagePolarity,currentStudy,conversionExercise,clampStudy,currentApplication,frequencyStudy,powerStudy,indexDifference,energySchedule,energyStudy,energyDisplayText,energyReferenceDimensions,energyReferenceReading,energyReferenceGeometry};
})(window.EDU_CGI,window.EDU_BATCH_MODEL);
