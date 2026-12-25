'use strict';
window.EDU_MEASURE_MODEL=(function(C,B){
 const keys=['volt','amp','units','clamp','freq','watt','cos','energy'];
 function initial(key){return {key,voltage:12,resistance:24,source:['freq','cos','clamp'].includes(key)?'AC':'DC',frequency:50,xRatio:0,main:true,load1:true,load2:false,connection:'correct',clamp:'single',sensor:'hall',enabled:false,energy:0,minutes:0,...(key==='units'?{displayUnit:'A'}:{})}}
 function gate(s){if(s.connection!=='correct')return 'Hatalı ölçüm bağlantısı; sanal enerji engellendi.';if(s.key==='cos'&&s.source!=='AC')return 'Bu deneyde sinüzoidal AC gerekir.';return ''}
 function calc(s){
 const clamp=s.key==='clamp'?clampTopology(s):null,amp=['amp','units'].includes(s.key)?ampTopology(s):null,freq=s.key==='freq'?freqTopology(s):null,power=['watt','cos'].includes(s.key)?powerTopology(s):null,topology=s.key==='volt'?voltTopology(s):freq,live=clamp?clamp.live:amp?amp.live:power?power.live:topology?topology.live:s.enabled&&s.main&&!gate(s),U=live?s.voltage:0,ac=s.source==='AC',dual=['amp','units'].includes(s.key),count=amp?amp.loadClosed.filter(Boolean).length:Number(topology?topology.loadClosed:s.load1)+(dual?Number(s.load2):0),X=power?power.X:0,Z=power?power.Z:Math.hypot(s.resistance,X);
 const base=B.simple({voltage:U,resistance:Z,enabled:live&&(power?power.loadClosed:count>0),mode:count===2?'parallel':'single'});
 const I=power?power.current:freq?freq.current:clamp?clamp.current:amp?amp.total:count?base.i:0,phi=power?power.phi:Math.atan2(X,s.resistance),S=U*I,P=I*I*s.resistance/(count||1),Q=I*I*X/(count||1),pf=S>1e-12?P/S:null,branch=I/(count||1);
 let reading=null,unit='',status='';
 if(s.key==='volt'){reading=!topology.meterConnected?null:live?U:s.enabled&&!topology.mainClosed&&!topology.loadClosed?null:0;unit='V';if(reading===null)status=topology.meterConnected?'Yalıtılmış düğüm: ideal gerilim tanımsız.':'Hatalı seçim: voltmetre ayrıldı, sanal enerji engellendi.'}
 if(dual){reading=amp&&!amp.meterConnected?null:I;unit='A';if(amp&&!amp.meterConnected)status='Hatalı seçim: ampermetre devreden ayrıldı, ana hat açık ve sanal enerji engellendi.'}
 if(clamp){reading=clamp.reading;unit='A';if(!clamp.compatible)status='AC akım trafolu pens DC için uygun değil; ölçüm geçersiz.'}
 if(freq){reading=freq.reading;unit='Hz';if(reading===null)status=!freq.meterConnected?'Hatalı bağlantı: frekansmetre ayrıldı, sanal enerji engellendi.':!freq.live?'Ölçüm düğümü beslenmiyor; geçerli AC sinyali yok.':'Sabit DC: tekrarlayan AC sinyali yok; frekans ölçümü geçersiz.'}
 if(s.key==='watt'){reading=power.meterConnected?P:null;unit='W';if(reading===null)status=gate(s)}
 if(s.key==='cos'){reading=pf;if(pf===null)status=gate(s)||'S=0: güç katsayısı tanımsız.'}
 if(s.key==='energy'){reading=100+s.energy;unit='kWh'}
 return {U,I,P,Q,S,pf,phi,branch,reading,unit,status,live,ac,period:freq?freq.period:live&&ac?1/s.frequency:null,...(amp?{branchCurrents:amp.currents}: {}),...(power?{meterConnected:power.meterConnected,currentChannel:power.currentChannel,voltageChannel:power.voltageChannel,loadClosed:power.loadClosed}: {}),...(freq?{meterConnected:freq.meterConnected,lampOn:freq.lampOn}: {}),...(clamp?{clampNet:clamp.net,clampCount:clamp.crossings.length,compatible:clamp.compatible}: {})}
 }
 function step(s,min){if(s.key!=='energy'||![1,10].includes(min)||!s.enabled||gate(s))return s;return {...s,minutes:s.minutes+min,energy:s.energy+calc(s).P*min/60000}}
 const groups=[['V','mV','kV'],['A','mA','µA','kA'],['Hz','kHz','MHz','GHz'],['W','mW','kW','MW'],['Wh','kWh','MWh','GWh']],factors={V:1,mV:.001,kV:1000,A:1,mA:.001,'µA':.000001,kA:1000,Hz:1,kHz:1e3,MHz:1e6,GHz:1e9,W:1,mW:.001,kW:1e3,MW:1e6,Wh:1,kWh:1e3,MWh:1e6,GWh:1e9};
 // Decimal point or Turkish decimal comma, optional scientific notation; no grouping or hexadecimal.
 function parseDecimal(raw){const s=String(raw).trim();if(!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:[eE][+-]?\d+)?$/.test(s))return null;const v=Number(s.replace(',','.'));return Number.isFinite(v)?v:null}
 function convert(v,a,b){if(!Number.isFinite(v)||!groups.some(g=>g.includes(a)&&g.includes(b)))return null;const n=v*factors[a]/factors[b];return Number.isFinite(n)?n:null}
 // Physical current remains in amperes; the selected unit is display-only and never persisted.
 const currentUnits=['kA','A','mA','µA'];
 function currentPresentation(s,r=calc(s)){
 const unit=currentUnits.includes(s.displayUnit)?s.displayUnit:'A',format=n=>n===null?'—':n.toLocaleString('tr-TR',{maximumSignificantDigits:12}),values=currentUnits.map(u=>{const v=convert(r.reading,'A',u);return {unit:u,value:v===null?null:Number(v.toPrecision(12)),text:format(v)}});
 const chosen=values.find(x=>x.unit===unit);
 return {...chosen,lcd:chosen.value===null?'--':String(chosen.value),equality:r.reading===null?'Ölçüm yok':values.map(v=>v.text+' '+v.unit).join(' = '),values};
 }
 // One circuit graph for 4.3 and application 4.2; V is an ideal, non-conductive measuring branch.
 function voltTopology(s){
 const nodes={P:[-3,-1.45],N:[-3,1.45],A:[-1.65,-1.45],T:[-.65,-1.45],R:[-.65,1.45],B:[2.45,-1.45],C:[2.45,1.45],VP:[-.65,-.90],VN:[-.65,.90]},edges=[];
 const add=(type,from,to,label='',closed=true)=>edges.push({type,from,to,a:nodes[from],b:nodes[to],label,closed});
 const meterConnected=s.connection==='correct',mainClosed=Boolean(s.main),loadClosed=Boolean(s.load1),live=Boolean(s.enabled&&mainClosed&&meterConnected&&!gate(s));
 add('source','P','N',s.source);add('switch','P','A','S1',mainClosed);add('wire','A','T');add('wire','N','R');add('switch','T','B','S2',loadClosed);add('load','B','C','R1');add('wire','C','R');add('meter',meterConnected?'T':'VP',meterConnected?'R':'VN','V');
 return {nodes,edges,meterConnected,mainClosed,loadClosed,live};
 }
 function voltSchematic(s){
 const t=voltTopology(s),r=calc(s),xy=a=>[360+a[0]*94,174+a[1]*83],out=[];
 const label=(x,y,v,size=16,color='#e5eff8')=>out.push('<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" text-anchor="middle">'+v+'</text>');
 const line=(a,b,col='#c9d9e8',w=3)=>out.push('<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/>');
 const circ=(x,y,n,fill='#18344f',stroke='#d1e4f5')=>out.push('<circle cx="'+x+'" cy="'+y+'" r="'+n+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>');
 const fmt=v=>v===null?'—':Number(v.toFixed(3)).toLocaleString('tr-TR');
 out.push('<rect x="12" y="12" width="696" height="366" rx="12" fill="#15324a" stroke="#46627b"/>');
 for(const e of t.edges){const a=xy(e.a),b=xy(e.b),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),u=[dx/l,dy/l];
 const upper=e.a[1]<0&&e.b[1]<0,lower=e.a[1]>0&&e.b[1]>0,wireColor=r.live?(upper?'#f18379':lower?'#a6c8e9':'#dbe5ef'):'#a5b8c9';
 out.push('<g data-from="'+e.from+'" data-to="'+e.to+'" data-type="'+e.type+'">');
 if(e.type==='wire'){line(a,b,wireColor);out.push('</g>');continue}
 const h=e.type==='switch'?23:e.type==='source'?28:e.type==='meter'?27:32,L=[x-u[0]*h,y-u[1]*h],R=[x+u[0]*h,y+u[1]*h];
 line(a,L,e.type==='meter'&&t.meterConnected&&r.live?'#f18379':wireColor);line(R,b,e.type==='meter'&&t.meterConnected&&r.live?'#a6c8e9':wireColor);
 if(e.type==='switch'){line(L,e.closed?R:[R[0]-u[1]*23,R[1]-u[0]*23],e.closed?'#f0c17c':'#b9c7d5');circ(...L,4);circ(...R,4);label(x,y+34,e.label+' · '+(e.closed?'Kapalı':'Açık'),15)}
 else if(e.type==='source'){if(s.source==='AC'){circ(x,y,28);out.push('<path d="M '+(x-18)+' '+y+' q 9 -22 18 0 t 18 0" stroke="#e5eff8" stroke-width="2.5" fill="none"/>')}else{line(L,[x,y-7]);line([x,y+7],R);line([x-24,y-7],[x+24,y-7]);line([x-13,y+7],[x+13,y+7]);label(x+35,y-9,'+',16);label(x+28,y+18,'−',16)}label(x+65,y+53,fmt(s.voltage)+' V '+s.source,15)}
 else if(e.type==='meter'){circ(x,y,27,t.meterConnected?'#214e70':'#4d3840');label(x,y+6,'V',21);label(x+65,y-4,fmt(r.reading)+' V',18);if(!t.meterConnected){circ(...a,5,'#15324a','#f18379');circ(...b,5,'#15324a','#a6c8e9');label(x+70,y+22,'Bağlı değil',13,'#ffc3bd')}}
 else{out.push('<rect x="'+(x-17)+'" y="'+(y-32)+'" width="34" height="64" rx="2" fill="#264961" stroke="#dbe5ef" stroke-width="2"/>');label(x,y+5,'R1',15);label(x+55,y+5,s.resistance+' Ω',15)}
 out.push('</g>')}
 for(const id of (t.meterConnected?['T','R']:[])){const [x,y]=xy(t.nodes[id]);circ(x,y,4,'#dbe5ef');}
 label(360,337,'U = '+fmt(r.U)+' V  ·  I = '+fmt(r.I)+' A  ·  P = '+fmt(r.P)+' W',18);
 label(360,360,s.source==='AC'?'AC etkin değer · ideal voltmetre':'DC · ideal voltmetre · özgün sanal model',13,'#b9cfe4');
 return out.join('');
 }
 // 4.5/Uyg.4.4: source, S1, two separate measurement nodes, S2 and ideal lamp.
 // Meter impedance is ideal infinite: no load bypass. Lamp is a fixed-R educational equivalent.
 function freqTopology(s){
 const nodes={P:[-3.35,-1.5],N:[-3.35,1.5],A:[-1.80,-1.5],T:[-.45,-1.5],R:[-.45,1.5],B:[2.70,-1.5],C:[2.70,1.5],FP:[-.45,-.95],FN:[-.45,.95]},edges=[];
 const meterConnected=s.connection==='correct',mainClosed=Boolean(s.main),loadClosed=Boolean(s.load1),live=Boolean(s.enabled&&mainClosed&&meterConnected&&!gate(s)),current=live&&loadClosed?s.voltage/s.resistance:0,lampOn=current>0,reading=live&&s.source==='AC'?s.frequency:null,period=reading===null?null:1/reading;
 const add=(type,from,to,label='',closed=true,currentA=current)=>edges.push({type,from,to,a:nodes[from],b:nodes[to],label,closed,current:currentA});
 add('source','P','N',s.source);add('switch','P','A','S1',mainClosed);add('wire','A','T');add('wire','R','N');add('switch','T','B','S2',loadClosed);add('lamp','B','C','L1');add('wire','C','R');add('meter',meterConnected?'T':'FP',meterConnected?'R':'FN','Hz',meterConnected,0);
 return {nodes,edges,meterConnected,mainClosed,loadClosed,live,current,lampOn,reading,period};
 }
 // Fixed real time axis: 100 ms, 480 intervals. Voltage normalized to AC peak or DC level.
 // An unpowered/disconnected measurement node is not a valid zero-frequency signal.
 function freqWave(s,t=freqTopology(s)){
 const duration=.1,intervals=480,cycles=t.reading===null?null:t.reading*duration,kind=!t.live?'none':s.source==='DC'?'dc':'ac';
 return {duration,intervals,cycles,kind,period:t.period,points:Array.from({length:intervals+1},(_,i)=>{const time=i*duration/intervals;return {time,value:kind==='ac'?Math.sin(2*Math.PI*t.reading*time):kind==='dc'?1:0}})};
 }
 function freqSchematic(s){
 const t=freqTopology(s),r=calc(s),w=freqWave(s,t),out=[],xy=a=>[360+a[0]*82,132+a[1]*48],fmt=v=>v===null?'—':Number(v.toFixed(3)).toLocaleString('tr-TR');
 const text=(x,y,v,size=15,color='#e5eff8')=>out.push('<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" text-anchor="middle">'+v+'</text>');
 const line=(a,b,col='#b8cadb',width=3)=>out.push('<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+col+'" stroke-width="'+width+'" stroke-linecap="round"/>');
 const circ=(x,y,n,fill='#18344f',stroke='#d1e4f5')=>out.push('<circle cx="'+x+'" cy="'+y+'" r="'+n+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>');
 out.push('<rect x="12" y="12" width="696" height="366" rx="12" fill="#15324a" stroke="#46627b"/>');
 text(360,35,'Frekansmetre · S1 ölçüm / S2 yük',18);
 for(const e of t.edges){const a=xy(e.a),b=xy(e.b),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),u=[dx/len,dy/len],upper=e.a[1]<0&&e.b[1]<0,lower=e.a[1]>0&&e.b[1]>0,col=e.current>0?(upper?'#f58e82':lower?'#9dc9ff':'#dbe5ef'):'#a5b8c9';
 out.push('<g data-from="'+e.from+'" data-to="'+e.to+'" data-type="'+e.type+'" data-current="'+e.current+'">');
 if(e.type==='wire'){line(a,b,col);out.push('</g>');continue}
 const h=e.type==='switch'?19:e.type==='source'?23:e.type==='meter'?23:23,L=[x-u[0]*h,y-u[1]*h],R=[x+u[0]*h,y+u[1]*h];
 line(a,L,e.type==='meter'&&t.live?'#f58e82':col);line(R,b,e.type==='meter'&&t.live?'#9dc9ff':col);
 if(e.type==='switch'){line(L,e.closed?R:[R[0],R[1]-19],e.closed?'#f0c17c':'#b9c7d5');circ(...L,3.5);circ(...R,3.5);text(x,y+28,e.label+' · '+(e.closed?'1':'0'),14)}
 else if(e.type==='source'){if(r.ac){circ(x,y,23);out.push('<path d="M '+(x-15)+' '+y+' q 7.5 -18 15 0 t 15 0" fill="none" stroke="#e5eff8" stroke-width="2.5"/>')}else{line(L,[x,y-6]);line([x,y+6],R);line([x-20,y-6],[x+20,y-6]);line([x-11,y+6],[x+11,y+6]);text(x+31,y-9,'+',14);text(x+25,y+17,'−',14)}text(x+60,y+34,fmt(s.voltage)+' V '+s.source,13)}
 else if(e.type==='meter'){circ(x,y,23,t.meterConnected?'#214e70':'#4d3840');text(x,y+6,'Hz',19);text(x+64,y-4,t.reading===null?'—':fmt(t.reading)+' Hz',16);if(!t.meterConnected){circ(...a,4,'#15324a','#ffc3bd');circ(...b,4,'#15324a','#ffc3bd');text(x+68,y+17,'Ayrıldı',13,'#ffc3bd')}}
 else{circ(x,y,23,t.lampOn?'#dca94b':'#264961',t.lampOn?'#ffdb8b':'#dbe5ef');line([x-14,y-14],[x+14,y+14],t.lampOn?'#172b3c':'#dbe5ef',2);line([x+14,y-14],[x-14,y+14],t.lampOn?'#172b3c':'#dbe5ef',2);text(x+64,y-6,'L1',15);text(x+64,y+13,s.resistance+' Ω',13)}
 out.push('</g>')}
 if(t.meterConnected)for(const id of ['T','R'])circ(...xy(t.nodes[id]),4,'#dbe5ef');
 const left=61,right=660,mid=293,span=right-left,amplitude=32;
 text(360,226,t.reading===null?(w.kind==='dc'?'Sabit DC · geçerli f yok':'AC ölçüm sinyali yok'):'f = '+fmt(t.reading)+' Hz  ·  T = 1/f = '+fmt(t.period*1000)+' ms',17);
 for(let i=0;i<=5;i++){const x=left+span*i/5;line([x,249],[x,331],'#3b556b',1);text(x,345,String(i*20),12,'#b9cfe4')}
 line([left,mid],[right,mid],'#96acc0',1.5);
 if(w.kind!=='none')out.push('<polyline data-wave-kind="'+w.kind+'" points="'+w.points.map(p=>(left+p.time/w.duration*span).toFixed(2)+','+(mid-p.value*amplitude).toFixed(2)).join(' ')+'" fill="none" stroke="#f3c76f" stroke-width="2"/>');
 if(w.kind==='ac'){const end=left+w.period/w.duration*span;line([left,251],[end,251],'#9dc9ff',2);line([left,247],[left,255],'#9dc9ff',2);line([end,247],[end,255],'#9dc9ff',2);text(360,365,fmt(w.cycles)+' çevrim / 100 ms · normalize gerilim · ms',13,'#b9cfe4')}
 else text(360,365,w.kind==='dc'?'DC sabit seviye · 100 ms · normalize gerilim':'Ölçüm düğümü enerjisiz · 100 ms',13,'#b9cfe4');
 return out.join('');
 }
 // 4.6–4.6.2/Uyg.4.5: one verified R+jX circuit graph feeds CGI, schematic and P/Q/S/PF.
 // The current channel is in series. The ideal voltage channel joins T and R only,
 // has zero branch current and therefore cannot bridge or bypass the load.
 function powerTopology(s){
 const nodes={P:[-3.45,-1.58],N:[-3.45,1.58],A:[-2.05,-1.58],T:[-.35,-1.58],B:[2.55,-1.58],C:[2.55,1.58],R:[-.35,1.58],IP:[-2.05,.15],IN:[-.35,.15],UP:[.85,-.85],UN:[.85,.85]},edges=[];
 const meterConnected=s.connection==='correct',mainClosed=Boolean(s.main),loadClosed=Boolean(s.load1),live=Boolean(s.enabled&&mainClosed&&meterConnected&&!gate(s));
 const X=s.source==='AC'?s.resistance*s.xRatio:0,Z=Math.hypot(s.resistance,X),current=live&&loadClosed?s.voltage/Z:0,phi=Math.atan2(X,s.resistance);
 const add=(type,from,to,label='',closed=true,currentA=current,channel='power')=>edges.push({type,from,to,a:nodes[from],b:nodes[to],label,closed,current:currentA,channel});
 add('source','P','N',s.source,true,current,'power');add('switch','P','A','S1',mainClosed,current,'power');
 add('meterI',meterConnected?'A':'IP',meterConnected?'T':'IN','I',meterConnected,current,'current');
 add('switch','T','B','S2',loadClosed,current,'power');add('load','B','C','R+jX',true,current,'power');add('wire','C','R','',true,current,'return');add('wire','R','N','',true,current,'return');
 add('meterU',meterConnected?'T':'UP',meterConnected?'R':'UN','U',meterConnected,0,'voltage');
 return {nodes,edges,meterConnected,mainClosed,loadClosed,live,current,phi,X,Z,currentChannel:{from:'A',to:'T',series:true,current},voltageChannel:{from:'T',to:'R',parallel:true,current:0,separateNodes:true}};
 }
 function powerSchematic(s){
 const t=powerTopology(s),r=calc(s),out=[],xy=a=>[360+a[0]*82,165+a[1]*61],fmt=v=>v===null?'—':Number(v.toFixed(3)).toLocaleString('tr-TR');
 const text=(x,y,v,size=15,color='#e5eff8')=>out.push('<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" text-anchor="middle">'+v+'</text>');
 const line=(a,b,col='#a5b8c9',w=3,dash='')=>out.push('<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>');
 const circ=(x,y,n,fill='#18344f',stroke='#d1e4f5')=>out.push('<circle cx="'+x+'" cy="'+y+'" r="'+n+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>');
 out.push('<rect x="12" y="12" width="696" height="366" rx="12" fill="#15324a" stroke="#46627b"/>');text(360,38,s.key==='watt'?'Wattmetre · seri I / paralel U':'Kosinüsfimetre · seri I / paralel U',18);
 for(const e of t.edges){const a=xy(e.a),b=xy(e.b),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),u=[dx/len,dy/len],col=e.channel==='voltage'?'#9dc9ff':e.channel==='return'?'#9dc9ff':e.current>0?'#f58e82':'#a5b8c9';out.push('<g data-from="'+e.from+'" data-to="'+e.to+'" data-type="'+e.type+'" data-current="'+e.current+'">');
 if(e.type==='wire'){line(a,b,col);out.push('</g>');continue}const h=e.type==='switch'?20:e.type==='source'?25:e.type.startsWith('meter')?24:29,L=[x-u[0]*h,y-u[1]*h],R=[x+u[0]*h,y+u[1]*h];line(a,L,col);line(R,b,col);
 if(e.type==='switch'){line(L,e.closed?R:[R[0]+u[1]*20,R[1]-u[0]*20],e.closed?'#f0c17c':'#b9c7d5');circ(...L,4);circ(...R,4);text(x,y+31,e.label+' · '+(e.closed?'1':'0'),14)}
 else if(e.type==='source'){circ(x,y,25);if(s.source==='AC')out.push('<path d="M '+(x-16)+' '+y+' q 8 -19 16 0 t 16 0" fill="none" stroke="#e5eff8" stroke-width="2.5"/>');else{text(x,y+6,'DC',14);text(x+33,y-14,'+',14);text(x+30,y+18,'−',14)}text(x+62,y+37,fmt(s.voltage)+' V '+s.source,13)}
 else if(e.type==='meterI'||e.type==='meterU'){circ(x,y,24,t.meterConnected?'#214e70':'#4d3840');text(x,y+6,e.label,20);if(!t.meterConnected)text(e.type==='meterU'?x+38:x,e.type==='meterU'?y+5:y+37,'Ayrı',12,'#ffc3bd')}
 else{out.push('<rect x="'+(x-21)+'" y="'+(y-30)+'" width="42" height="60" rx="3" fill="#264961" stroke="#dbe5ef" stroke-width="2"/>');text(x,y+5,'R+jX',13);text(x+71,y-7,'R='+s.resistance+' Ω',13);text(x+71,y+12,'X='+fmt(t.X)+' Ω',13)}out.push('</g>')}
 if(t.meterConnected){for(const id of ['A','T','R'])circ(...xy(t.nodes[id]),4,'#dbe5ef');text(400,293,'U = '+fmt(r.U)+' V   ·   I = '+fmt(r.I)+' A',16)}
 text(360,326,'P='+fmt(r.P)+' W  ·  Q='+fmt(r.Q)+' var  ·  S='+fmt(r.S)+' VA  ·  PF='+(!r.ac||r.pf===null?'—':fmt(r.pf)),17);
 text(360,354,t.meterConnected?'I kanalı seri · U kanalı T–R düğümlerine paralel ve ideal olarak akımsız':'I ve U kanalları ayrıldı · Ana akım yolu açık · Sanal enerji engelli',13,'#b9cfe4');return out.join('');
 }
 // 4.4 and application 4.3: A sits in the common series feed before two parallel loads.
 // Graph edge directions describe conventional DC current; AC values are RMS magnitudes.
 function ampTopology(s){
 const nodes={P:[-3.6,-1.7],N:[-3.6,1.7],A:[-2.10,-1.7],T:[.15,-1.7],B:[2.9,-1.7],D:[.15,-.05],E:[2.9,-.05],R:[.15,1.7],C:[2.9,1.7],AM:[-2.05,-.20],BM:[-.35,-.20]},edges=[];
 const meterConnected=s.connection==='correct',mainClosed=Boolean(s.main),loadClosed=[Boolean(s.load1),Boolean(s.load2)],live=Boolean(s.enabled&&mainClosed&&meterConnected&&!gate(s)),currents=loadClosed.map(closed=>live&&closed?s.voltage/s.resistance:0),total=currents[0]+currents[1];
 const add=(type,from,to,label='',closed=true,current=0,rail='feed')=>edges.push({type,from,to,a:nodes[from],b:nodes[to],label,closed,current,rail});
 add('source','P','N',s.source,true,total);add('switch','P','A','S1',mainClosed,total);add('meter',meterConnected?'A':'AM',meterConnected?'T':'BM','A',meterConnected,total);add('wire','T','B','',true,currents[1]);
 add('switch','T','D','S2',loadClosed[0],currents[0]);add('load','D','R','R1',true,currents[0]);add('switch','B','E','S3',loadClosed[1],currents[1]);add('load','E','C','R2',true,currents[1]);add('wire','C','R','',true,currents[1],'return');add('wire','R','N','',true,total,'return');
 return {nodes,edges,meterConnected,mainClosed,loadClosed,live,currents,total};
 }
 function ampSchematic(s){
 const t=ampTopology(s),r=calc(s),display=s.key==='units'?currentPresentation(s,r):null,xy=a=>[360+a[0]*77,170+a[1]*73],out=[];
 const label=(x,y,v,size=15,color='#e5eff8')=>out.push('<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" text-anchor="middle">'+v+'</text>');
 const line=(a,b,col='#b8cadb',w=3)=>out.push('<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/>');
 const circ=(x,y,n,fill='#18344f',stroke='#d1e4f5')=>out.push('<circle cx="'+x+'" cy="'+y+'" r="'+n+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>');
 const fmt=v=>v===null?'—':Number(v.toFixed(3)).toLocaleString('tr-TR');
 out.push('<rect x="12" y="12" width="696" height="366" rx="12" fill="#15324a" stroke="#46627b"/>');
 for(const e of t.edges){const a=xy(e.a),b=xy(e.b),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),u=[dx/l,dy/l],horizontal=Math.abs(dx)>Math.abs(dy),color=e.current>0?(e.rail==='return'?'#9dc9ff':'#f58e82'):'#a5b8c9';
 out.push('<g data-from="'+e.from+'" data-to="'+e.to+'" data-type="'+e.type+'" data-current="'+e.current+'">');
 if(e.type==='wire'){line(a,b,color);if(e.current>0&&!r.ac){const tip=[x+u[0]*8,y+u[1]*8];line([x-u[0]*5+u[1]*5,y-u[1]*5-u[0]*5],tip,color,2);line(tip,[x-u[0]*5-u[1]*5,y-u[1]*5+u[0]*5],color,2)}out.push('</g>');continue}
 const h=e.type==='switch'?20:e.type==='source'?28:e.type==='meter'?24:27,L=[x-u[0]*h,y-u[1]*h],R=[x+u[0]*h,y+u[1]*h];line(a,L,color);line(R,b,e.current>0&&['source','load'].includes(e.type)?'#9dc9ff':color);
 if(e.type==='switch'){line(L,e.closed?R:[R[0]+u[1]*20,R[1]-u[0]*20],e.closed?'#f0c17c':'#b9c7d5');circ(...L,4);circ(...R,4);label(horizontal?x:x+58,horizontal?y+34:y-8,e.label+' '+(e.closed?'· 1':'· 0'),15)}
 else if(e.type==='source'){if(r.ac){circ(x,y,28);out.push('<path d="M '+(x-18)+' '+y+' q 9 -22 18 0 t 18 0" stroke="#e5eff8" stroke-width="2.5" fill="none"/>')}else{line(L,[x,y-7]);line([x,y+7],R);line([x-24,y-7],[x+24,y-7]);line([x-13,y+7],[x+13,y+7]);label(x+34,y-9,'+',16);label(x+29,y+19,'−',16)}label(x+62,y+52,fmt(s.voltage)+' V '+s.source)}
 else if(e.type==='meter'){circ(x,y,24,t.meterConnected?'#214e70':'#4d3840');label(x,y+7,'A',21);label(x,y+47,display?display.text+' '+display.unit:fmt(r.reading)+' A',18);if(!t.meterConnected){circ(...a,4);circ(...b,4);label(x,y+67,'Devreden ayrıldı',13,'#ffc3bd')}}
 else{out.push('<rect x="'+(x-15)+'" y="'+(y-27)+'" width="30" height="54" rx="2" fill="#264961" stroke="#dbe5ef" stroke-width="2"/>');label(x,y+5,e.label,14);label(x+58,y-6,s.resistance+' Ω',14);label(x+58,y+14,fmt(e.current)+' A',14)}
 out.push('</g>')}
 for(const id of ['T','R']){const [x,y]=xy(t.nodes[id]);circ(x,y,4,'#dbe5ef')}
 if(!t.meterConnected){for(const id of ['A','T'])circ(...xy(t.nodes[id]),5,'#15324a','#ffc3bd');label(282,30,'Ana hat açık',13,'#ffc3bd')}
 if(display){label(360,335,display.equality,16);label(360,358,'Özgün pekiştirme · '+(r.ac?'AC etkin değer':'DC')+' · Birim değişir, fiziksel akım değişmez.',13,'#b9cfe4')}
 else{label(360,335,'I = I₁ + I₂ = '+fmt(t.currents[0])+' + '+fmt(t.currents[1])+' = '+fmt(t.total)+' A',17);
 label(360,358,(r.ac?'AC etkin akım':'DC geleneksel akım')+' · U = '+fmt(r.U)+' V · P = '+fmt(r.P)+' W',13,'#b9cfe4');}
 return out.join('');
 }
 // 4.4.2: one closed electrical loop and a non-contact measurement aperture.
 // Wires carry signed current relative to the jaw plane x=0; the sensor is NOT an electrical branch.
 function clampTopology(s){
 const nodes={P:[-3.65,-1.8],A:[-2.3,-1.8],B:[-.95,-1.8],F:[-.95,-.55],T:[1.15,-.55],L:[2.75,-1.8],M:[2.75,1.8],R:[1.15,.55],Q:[-.95,.55],N:[-3.65,1.8]};
 const heights={F:1.13,T:1.13,R:1.13,Q:1.13},pos=id=>[nodes[id][0],heights[id]??.13,nodes[id][1]],edges=[];
 const live=Boolean(s.enabled&&s.main&&!gate(s)),current=live&&s.load1?s.voltage/s.resistance:0;
 const add=(type,from,to,label='',closed=true,rail='feed')=>edges.push({type,from,to,a:nodes[from],b:nodes[to],points:[pos(from),pos(to)],label,closed,current,rail});
 add('source','N','P',s.source);add('switch','P','A','S1',Boolean(s.main));add('switch','A','B','S2',Boolean(s.load1));add('wire','B','F');add('wire','F','T');add('wire','T','L');add('load','L','M','R1');add('wire','M','R','',true,'return');add('wire','R','Q','',true,'return');add('wire','Q','N','',true,'return');
 const aperture={x:0,y:1.13,z:s.clamp==='both'?0:-.55,innerRadius:.65,centerRadius:.82,tubeRadius:.17,wireRadius:.048};
 const crossings=[];
 for(const e of edges.filter(e=>e.type==='wire')){const [a,b]=e.points;if((a[0]<aperture.x&&b[0]>aperture.x)||(b[0]<aperture.x&&a[0]>aperture.x)){const f=(aperture.x-a[0])/(b[0]-a[0]),y=a[1]+f*(b[1]-a[1]),z=a[2]+f*(b[2]-a[2]),distance=Math.hypot(y-aperture.y,z-aperture.z);if(distance+aperture.wireRadius<aperture.innerRadius)crossings.push({from:e.from,to:e.to,rail:e.rail,y,z,distance,signed:Math.sign(b[0]-a[0])*e.current});}}
 const net=crossings.reduce((n,e)=>n+e.signed,0),compatible=s.sensor==='hall'||s.source==='AC';
 return {nodes,heights,edges,aperture,crossings,live,current,net,compatible,reading:compatible?Math.abs(net):null};
 }
 function clampSchematic(s){
 const t=clampTopology(s),r=calc(s),out=[],xy={P:[78,105],A:[185,105],B:[290,105],F:[304,105],T:[443,105],L:[610,105],M:[610,235],R:[443,235],Q:[304,235],N:[78,235]};
 const text=(x,y,v,size=15,color='#e5eff8')=>out.push('<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" text-anchor="middle">'+v+'</text>');
 const line=(a,b,col='#b8cadb',w=3)=>out.push('<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/>');
 const circ=(x,y,n,fill='#18344f',stroke='#d1e4f5')=>out.push('<circle cx="'+x+'" cy="'+y+'" r="'+n+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>'),fmt=v=>v===null?'—':Number(v.toFixed(3)).toLocaleString('tr-TR');
 out.push('<rect x="12" y="12" width="696" height="366" rx="12" fill="#15324a" stroke="#46627b"/>');
 text(360,41,'Pens ampermetre · '+(s.sensor==='hall'?'İdeal Hall (AC/DC)':'Akım trafolu (AC)'),18);
 for(const e of t.edges){const a=xy[e.from],b=xy[e.to],x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),u=[dx/len,dy/len],color=e.current>0?(e.rail==='return'?'#9dc9ff':'#f58e82'):'#a5b8c9';
 out.push('<g data-from="'+e.from+'" data-to="'+e.to+'" data-type="'+e.type+'" data-current="'+e.current+'">');
 if(e.type==='wire'){line(a,b,color);if(e.current>0&&!r.ac&&(['F','R'].includes(e.from))){const tip=[x+u[0]*8,y];line([x-u[0]*6,y-5],tip,color,2);line(tip,[x-u[0]*6,y+5],color,2)}}
 else{const h=e.type==='switch'?20:28,A=[x-u[0]*h,y-u[1]*h],B=[x+u[0]*h,y+u[1]*h];line(a,A,e.type==='source'&&e.current>0?'#9dc9ff':color);line(B,b,e.type==='load'&&e.current>0?'#9dc9ff':color);
 if(e.type==='switch'){line(A,e.closed?B:[B[0],B[1]-23],e.closed?'#f0c17c':'#b9c7d5');circ(...A,4);circ(...B,4);text(x,y+36,e.label+' · '+(e.closed?'1':'0'))}
 else if(e.type==='source'){if(r.ac){circ(x,y,28);out.push('<path d="M '+(x-18)+' '+y+' q 9 -22 18 0 t 18 0" stroke="#e5eff8" stroke-width="2.5" fill="none"/>')}else{line([x,y-28],[x,y-7]);line([x,y+7],[x,y+28]);line([x-24,y-7],[x+24,y-7]);line([x-13,y+7],[x+13,y+7]);text(x+35,y-8,'+',16);text(x+29,y+19,'−',16)}text(x+61,y+50,fmt(s.voltage)+' V '+s.source)}
 else{out.push('<rect x="'+(x-16)+'" y="'+(y-28)+'" width="32" height="56" rx="2" fill="#264961" stroke="#dbe5ef" stroke-width="2"/>');text(x,y+5,'R1',14);text(x+61,y+5,s.resistance+' Ω',15)}}
 out.push('</g>')}
 const both=t.crossings.length===2,cx=374,cy=both?170:105,ry=both?87:40;
 out.push('<ellipse data-sense-count="'+t.crossings.length+'" cx="'+cx+'" cy="'+cy+'" rx="44" ry="'+ry+'" stroke="#f3c76f" stroke-width="3" stroke-dasharray="7 5" fill="none"/>');
 text(374,both?170:168,both?'2 iletken':'1 iletken',15,'#f3c76f');
 text(505,90,'+I',14,'#f58e82');text(505,258,'−I',14,'#9dc9ff');
 text(360,291,'Yük akımı: '+fmt(t.current)+' A  ·  Çene içi: '+(both?' +'+fmt(t.current)+' − '+fmt(t.current):' +'+fmt(t.current))+' = '+fmt(t.net)+' A',16);
 text(360,324,'Pens okuması: '+(t.compatible?fmt(t.reading)+' A':'Geçersiz ölçüm (DC)'),19,t.compatible?'#e5eff8':'#ffc3bd');
 text(360,354,(r.ac?'AC etkin değer; +/− aynı andaki zıt yönleri belirtir.':'DC geleneksel akım · Kesik çizgi elektriksel bağlantı değildir.'),13,'#b9cfe4');
 return out.join('');
 }
 function diagram(s){if(s.key==='freq')return freqTopology(s).edges;if(s.key==='clamp')return clampTopology(s).edges;if(s.key==='volt')return voltTopology(s).edges;if(['amp','units'].includes(s.key))return ampTopology(s).edges;if(['watt','cos'].includes(s.key))return powerTopology(s).edges;const n={P:[-3,-1.65],N:[-3,1.65],A:[-1.3,-1.65],T:[0,-1.65],R:[0,1.65],B:[2.65,-1.65],C:[2.65,1.65],D:[1.2,-1.65],E:[1.2,1.65],D1:[1.2,-.7],B1:[2.65,-.7]},e=[];
 const add=(type,a,b,label='',closed=true)=>e.push({type,a:n[a],b:n[b],label,closed});const dual=['amp','units'].includes(s.key),two=['watt','cos','energy'].includes(s.key);
 add('source','P','N',s.source);add('switch','P','A','S1',s.main);add(dual||two?'meter':'wire','A','T',dual?'A':two?'I':'');add('wire','N','R');
 if(['volt','freq'].includes(s.key)||two)add('meter','T','R',s.key==='volt'?'V':s.key==='freq'?'Hz':'U');
 if(dual){add('wire','T','D');add('wire','D','B');add('wire','R','E');add('wire','E','C');add('switch','D','D1','S2',s.load1);add('load','D1','E','R1');add('switch','B','B1','S3',s.load2);add('load','B1','C','R2')}
 else{add('switch','T','B','S2',s.load1);add('load','B','C','R1');add('wire','C','R')}return e}
 const mat={metal:[.7,.74,.78,1,.32],black:[.13,.16,.18,0,.65],blue:[.12,.28,.47,0,.43],red:[.66,.1,.08,0,.47],board:[.77,.8,.82,0,.78],green:[.28,.45,.32,0,.65],white:[.87,.88,.87,0,.52],yellow:[.83,.59,.12,0,.48]};
 function geometry(s){const out=[];out.normals=[];out.material=[];
 function add(fn,m){const a=[];a.normals=[];fn(a,m.slice(0,3));for(let i=0;i<a.length;i+=6){out.push(...a.slice(i,i+6));out.normals.push(...a.normals.slice(i/2,i/2+3));out.material.push(m[3],m[4])}}
 const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,48),m),tube=(p,r,m)=>add((a,c)=>C.tube(a,p,r,c,16),m),ell=(x,y,z,rx,ry,rz,m)=>add((a,c)=>C.ellipsoid(a,x,y,z,rx,ry,rz,c),m);
 // Model-driven seven-segment readouts on the existing horizontal LCD faces.
 // Digits are raised only by a small rendering clearance, not physical engraving.
 function lcdValue(s,label){const r=calc(s);return label==='source'?s.enabled&&!gate(s)?s.voltage:0:label==='A'&&s.key==='amp'?r.reading:label==='I'?r.I:label==='U'?r.U:label==='W'||label==='PF'?r.reading:label==='V'||label==='Hz'||label==='clamp'?r.reading:null}
 function lcdText(value){if(!Number.isFinite(value))return '--';return String(Number(value.toFixed(3)))}
 function lcd(x,y,z,w,d,label){const value=lcdValue(s,label),str=label==='unit-current'?currentPresentation(s).lcd:label==='A'&&s.key==='amp'&&Number.isFinite(value)?value.toFixed(3):lcdText(value),ink=[.075,.13,.10,0,.86],glyph={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg','-':'g','.':'p'},step=w/(str.length+1),H=Math.min(d*.67,step*1.48),S=step*.68,K=Math.max(.004,Math.min(S,H)*.13),seg={a:[0,-H/2,S,K],b:[S/2,-H/4,K,H/2-K],c:[S/2,H/4,K,H/2-K],d:[0,H/2,S,K],e:[-S/2,H/4,K,H/2-K],f:[-S/2,-H/4,K,H/2-K],g:[0,0,S,K],p:[S*.42,H/2,K,K]};
  for(let i=0;i<str.length;i++)for(const k of glyph[str[i]]||''){const [dx,dz,ww,dd]=seg[k];box(x+(i-(str.length-1)/2)*step+dx,y,z+dz,ww,.004,dd,ink)}
 }
 const r=calc(s),y=.13;
 if(s.key==='clamp'){
 const t=clampTopology(s),a=t.aperture,steel=[.78,.81,.83,1,.28],panel=[.74,.78,.78,0,.72],dark=[.07,.085,.10,0,.67],caseBlue=[.10,.20,.28,0,.38],yellow=[.88,.53,.075,0,.46],red=[.75,.095,.07,0,.47],black=[.08,.09,.11,0,.64],glass=[.67,.80,.63,0,.30],ceramic=[.88,.82,.66,0,.76];
 box(0,-.21,0,8.7,.22,6.55,steel);box(0,-.045,0,8.55,.10,6.38,panel);
 for(const x of [-4.08,4.08])for(const z of [-2.98,2.98]){cyl(x,.02,z,.09,.06,steel);box(x,.057,z,.10,.012,.015,dark)}
 const wire=(p,q,m)=>{if(Math.hypot(...p.map((v,i)=>v-q[i]))>.004)tube([p,q],a.wireRadius,m)};
 const term=(p,m)=>{cyl(p[0],.12,p[2],.106,.19,dark);cyl(p[0],.225,p[2],.079,.04,m);cyl(p[0],.254,p[2],.039,.018,steel)};
 const mark=(letter,x,z,y,k=.095,m=mat.white)=>{const paths={A:[[-1,1],[0,-1],[1,1]],C:[[.9,-1],[-.65,-1],[-1,0],[-.65,1],[.9,1]],D:[[-.85,1],[-.85,-1],[.2,-1],[1,-.2],[1,.2],[.2,1],[-.85,1]],H:[[-.8,-1],[-.8,1]],T:[[-1,-1],[1,-1]],S:[[.9,-1],[-.9,-1],[-.9,0],[.9,0],[.9,1],[-.9,1]],R:[[-.9,1],[-.9,-1],[.8,-1],[.8,0],[-.9,0],[1,1]],'1':[[0,-1],[0,1]],'2':[[-.85,-1],[.85,-1],[.85,0],[-.85,1],[.85,1]]};const draw=pts=>tube(pts.map(([u,v])=>[x+u*k,y,z+v*k]),.010,m);if(paths[letter])draw(paths[letter]);if(letter==='A')draw([[-.55,.25],[.55,.25]]);if(letter==='H'){draw([[.8,-1],[.8,1]]);draw([[-.8,0],[.8,0]])}if(letter==='T')draw([[0,-1],[0,1]])};
 for(const e of t.edges){const [p,q]=e.points,m=e.rail==='return'?black:red;
 if(e.type==='wire'){wire(p,q,m);continue}
 const x=(p[0]+q[0])/2,z=(p[2]+q[2])/2,dx=q[0]-p[0],dz=q[2]-p[2],len=Math.hypot(dx,dz),u=[dx/len,dz/len],h=e.type==='switch'?.23:e.type==='source'?.96:.60,b=[x-u[0]*h,.13,z-u[1]*h],c=[x+u[0]*h,.13,z+u[1]*h];
 wire(p,b,e.type==='source'?black:red);wire(c,q,e.type==='load'?black:red);
 if(e.type==='switch'){box(x,.09,z,.78,.16,.53,dark);for(const v of [b,c]){term(v,steel);cyl(v[0],.31,v[2],.064,.13,steel)}tube([[b[0],.38,b[2]],[c[0],e.closed?.38:.65,c[2]]],.045,steel);box(x+.1,e.closed?.42:.54,z,.19,.1,.15,caseBlue);mark('S',x-.13,z-.42,.035,.085,dark);mark(e.label[1],x+.12,z-.42,.035,.085,dark)}
 if(e.type==='source'){box(x,.31,z,1.08,.55,1.63,caseBlue);box(x,.60,z,.95,.035,1.47,dark);box(x,.632,z-.27,.78,.034,.53,glass);lcd(x,.653,z-.27,.70,.44,'source');mark(s.source[0],x-.14,z+.28,.65);mark('C',x+.14,z+.28,.65);term(b,black);term(c,red)}
 if(e.type==='load'){box(x,.16,z,.88,.25,1.28,dark);box(x,.34,z,.66,.30,1.06,ceramic);for(const zz of [z-.43,z+.43])box(x,.505,zz,.64,.029,.10,steel);mark('R',x-.12,z,.511,.12,dark);mark('1',x+.13,z,.511,.12,dark);term(b,steel);term(c,steel)}
 }
 // Insulated supports under the real elevated feed and return path.
 for(const id of ['F','T','R','Q']){const [x,z]=t.nodes[id];box(x,.49,z,.19,.93,.19,[.40,.44,.45,0,.75]);box(x,1.00,z,.32,.16,.30,dark)}
 // The removable sensing instrument rests on the panel, with the aperture perpendicular to the real wires.
 const z=a.z;
 box(0,.22,z-1.67,.94,.40,1.60,dark);box(0,.44,z-1.67,.83,.075,1.52,yellow);box(0,.49,z-1.67,.74,.035,1.40,dark);
 box(0,.56,z-1.64,.64,.034,.61,glass);lcd(0,.581,z-1.64,.57,.47,'clamp');
 mark('A',0,z-2.10,.515,.12);mark(s.sensor==='hall'?'H':'C',-.14,z-1.14,.515);if(s.sensor==='ct')mark('T',.14,z-1.14,.515);
 // Molded rubber grip and hinge housing; two closed insulated jaw halves (representative, no real internal CAD).
 for(const x of [-.40,.40])for(let i=0;i<5;i++)box(x,.29,z-1.99+i*.13,.09,.12,.054,dark);
 box(0,.62,z-.84,.64,.83,.48,dark);box(.37,.48,z-.94,.20,.16,.38,yellow);
 for(const side of [0,1]){const pts=Array.from({length:65},(_,i)=>{const q=side*Math.PI+.012+i*(Math.PI-.024)/64;return [a.x,a.y+a.centerRadius*Math.sin(q),z+a.centerRadius*Math.cos(q)]});tube(pts,a.tubeRadius,dark)}
 // Subtle contrasting jaw seam at the hinge-side edge. No conductor is created by the jaw.
 box(0,.99,z-.79,.34,.13,.10,[.30,.33,.34,0,.70]);
 return out;
 }
 if(['volt','amp','units','freq','watt','cos'].includes(s.key)){
 const isFreq=s.key==='freq',isUnits=s.key==='units',isAmp=['amp','units'].includes(s.key),isPower=['watt','cos'].includes(s.key),top=isPower?powerTopology(s):isFreq?freqTopology(s):isAmp?ampTopology(s):voltTopology(s),caseBlue=[.10,.19,.30,0,.39],ins=[.75,.78,.77,0,.82],chrome=[.77,.80,.82,1,.22],rubber=[.055,.067,.077,0,.9],red=[.75,.095,.07,0,.48],black=[.075,.09,.115,0,.65],glass=[.59,.76,.64,0,.29],ceramic=[.88,.82,.66,0,.76];
 box(0,-.19,0,isPower?8.6:isAmp?8.35:isFreq?8:7.25,.20,isPower?5.1:isAmp?4.8:isFreq?4.65:4.30,mat.metal);box(0,-.045,0,isPower?8.47:isAmp?8.22:isFreq?7.87:7.12,.10,isPower?4.97:isAmp?4.67:isFreq?4.52:4.17,ins);
 for(const x of (isPower?[-4.06,4.06]:isAmp?[-3.94,3.94]:isFreq?[-3.76,3.76]:[-3.39,3.39]))for(const z of (isPower?[-2.34,2.34]:isAmp?[-2.19,2.19]:isFreq?[-2.10,2.10]:[-1.94,1.94])){cyl(x,.02,z,.095,.06,chrome);box(x,.055,z,.10,.012,.018,black)}
 const lead=(a,b,m)=>{if(Math.hypot(a[0]-b[0],a[1]-b[1])>.005)tube([[a[0],.095,a[1]],[b[0],.095,b[1]]],.045,m)};
 const terminal=(p,m)=>{cyl(p[0],.095,p[1],.115,.16,rubber);cyl(p[0],.185,p[1],.083,.04,m);cyl(p[0],.214,p[1],.037,.022,chrome)};
 const glyph=(letter,x,z,y,scale=.14,m=mat.white)=>{const paths={H:[[-.8,-1],[-.8,1]],z:[[-.8,-.45],[.8,-.45],[-.8,1],[.8,1]],L:[[-.8,-1],[-.8,1],[.8,1]],V:[[-1,-1],[0,1],[1,-1]],A:[[-1,1],[0,-1],[1,1]],D:[[-.8,1],[-.8,-1],[.2,-1],[.9,-.4],[.9,.4],[.2,1],[-.8,1]],C:[[.8,-1],[-.5,-1],[-.9,-.4],[-.9,.4],[-.5,1],[.8,1]],S:[[.8,-1],[-.8,-1],[-.8,0],[.8,0],[.8,1],[-.8,1]],R:[[-.8,1],[-.8,-1],[.7,-1],[.7,0],[-.8,0],[.9,1]],'1':[[0,-1],[0,1]],'2':[[-.8,-1],[.8,-1],[.8,0],[-.8,1],[.8,1]],'3':[[-.8,-1],[.8,-1],[.8,1],[-.8,1],[.8,1],[.8,0],[-.4,0]],'+':[[-.8,0],[.8,0]],'−':[[-.8,0],[.8,0]]};if(paths[letter])tube(paths[letter].map(([a,b])=>[x+a*scale,y,z+b*scale]),.012,m);if(letter==='H'){tube([[x+scale*.8,y,z-scale],[x+scale*.8,y,z+scale]],.012,m);tube([[x-scale*.8,y,z],[x+scale*.8,y,z]],.012,m)}if(letter==='+')tube([[x,y,z-scale*.8],[x,y,z+scale*.8]],.012,m);if(isAmp&&letter==='A')tube([[x-scale*.55,y,z+scale*.25],[x+scale*.55,y,z+scale*.25]],.012,m)};
 for(const e of top.edges){const [a,b]=[e.a,e.b],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),u=[dx/len,dz/len],upper=a[1]<0&&b[1]<0,lower=a[1]>0&&b[1]>0;
 if(e.type==='wire'){lead(a,b,(isAmp||isPower)?(e.channel==='return'||e.rail==='return'?black:red):upper?red:black);continue}
 const powerMeter=e.type==='meterI'||e.type==='meterU',h=e.type==='switch'?.23:e.type==='source'?.96:e.type==='meter'||powerMeter?(isFreq?.79:isUnits?.80:isAmp?.70:isPower?.68:.73):e.type==='lamp'?.65:isPower?.70:.52,p=[x-u[0]*h,z-u[1]*h],q=[x+u[0]*h,z+u[1]*h];
 lead(a,p,(isAmp||isPower)?red:lower?black:red);lead(q,b,(isAmp||isPower)?(e.type==='source'||e.type==='load'||e.channel==='return'||e.type==='meterU'?black:red):upper?red:black);
 if(e.type==='switch'){const vertical=isAmp&&Math.abs(dz)>Math.abs(dx);box(x,.09,z,vertical?.53:.76,.16,vertical?.76:.53,rubber);for(const t of [p,q]){terminal(t,chrome);cyl(t[0],.275,t[1],.064,.13,chrome)}tube([[p[0],.35,p[1]],[q[0],e.closed?.35:.62,q[1]]],.047,chrome);box(p[0]+(q[0]-p[0])*.62,e.closed?.38:.54,isAmp?p[1]+(q[1]-p[1])*.62:z,.19,.11,.15,caseBlue);glyph('S',vertical?x+.42:x-.12,vertical?z-.12:z-.39,.04,.085,black);glyph(e.label[1],vertical?x+.60:x+.08,vertical?z-.12:z-.39,.04,.085,black)}
 if(e.type==='source'){box(x,.27,z,.98,.44,1.54,caseBlue);box(x,.501,z,.84,.04,1.30,mat.black);box(x,.532,z-.26,.68,.035,.49,glass);lcd(x,.553,z-.26,.61,.40,isFreq||isAmp?'source':'U');glyph(s.source[0],x-.16,z+.22,.54,.11);glyph('C',x+.13,z+.22,.54,.11);terminal(p,red);terminal(q,black);if(s.source==='DC'){glyph('+',x+.20,p[1],.03,.085,red);glyph('−',x+.20,q[1],.03,.085,black)}}
 if(powerMeter&&isPower){const primary=e.type==='meterI',label=primary?(s.key==='watt'?'W':'PF'):'U',shell=[.18,.25,.31,0,.48],lcdGlass=[.70,.82,.68,0,.30];
 box(x,.20,z,primary?1.42:1.08,.36,primary?1.26:1.08,rubber);box(x,.405,z,primary?1.32:.98,.055,primary?1.16:.98,shell);box(x,.448,z,primary?1.22:.88,.028,primary?1.06:.88,chrome);box(x,.479,z-.13,primary?1.08:.72,.032,primary?.52:.44,lcdGlass);lcd(x,.498,z-.13,primary?.98:.64,primary?.43:.35,label);terminal(p,red);terminal(q,primary?red:black);
 // The two modules represent the instrument’s separate measurement channels.
 if(primary){box(x,.50,z+.35,.78,.035,.13,[.87,.64,.16,1,.24]);if(s.key==='watt')tube([[x-.22,.522,z+.26],[x-.12,.522,z+.43],[x,.522,z+.30],[x+.12,.522,z+.43],[x+.22,.522,z+.26]],.012,mat.white);else glyph('C',x,z+.35,.522,.095)}else glyph('V',x,z+.30,.503,.09)}
 else if(e.type==='meter'&&isFreq){
 const shell=[.24,.32,.38,0,.47],bezel=[.045,.055,.063,0,.60],lcdGlass=[.71,.83,.67,0,.30];
 box(x,.21,z,1.46,.37,1.40,rubber);box(x,.425,z,1.34,.065,1.32,shell);box(x,.469,z,1.26,.023,1.24,chrome);box(x,.493,z,1.19,.024,1.16,bezel);
 box(x,.521,z-.16,1.08,.028,.63,lcdGlass);lcd(x,.537,z-.16,1.03,.51,'Hz');
 glyph('H',x-.12,z+.36,.522,.095);glyph('z',x+.13,z+.36,.522,.095);terminal(p,red);terminal(q,black);
 // In the wrong state, the graph ends at FP/FN, leaving a physical gap to T/R.
 }
 else if(e.type==='meter'&&isUnits){const display=currentPresentation(s,r),shell=[.20,.27,.32,0,.50],bezel=[.045,.055,.063,0,.60],lcdGlass=[.73,.82,.66,0,.30];
 box(x,.21,z,1.48,.36,1.20,rubber);box(x,.409,z,1.42,.07,1.14,shell);box(x,.453,z,1.36,.025,1.08,chrome);box(x,.475,z,1.30,.035,1.02,bezel);
 box(x,.505,z-.12,1.22,.028,.61,lcdGlass);lcd(x,.521,z-.12,1.18,.51,'unit-current');
 // Lowercase SI-prefix lettering engraved on the display badge, separated from the digits.
 const prefix=display.unit.slice(0,-1),sx=x-.13,sz=z+.35,sy=.503,k=.105;
 const mark=pts=>tube(pts.map(([a,b])=>[sx+a*k,sy,sz+b*k]),.011,mat.white);
 if(prefix==='k'){mark([[0,-1],[0,1]]);mark([[.85,-.45],[0,.3],[.9,1]])}
 if(prefix==='m')mark([[-1,1],[-1,-.5],[-.5,-.5],[0,0],[0,1],[0,0],[.5,-.5],[1,-.5],[1,1]]);
 if(prefix==='µ'){mark([[-.85,-.55],[-.85,1.4]]);mark([[-.85,.45],[-.45,.78],[.25,.78],[.70,.24],[.70,-.55],[.70,.9]])}
 glyph('A',prefix?x+.13:x,z+.35,.503,.105);
 terminal(p,red);terminal(q,black);if(s.source==='DC'){glyph('+',p[0],p[1]+.16,.03,.07,red);glyph('−',q[0],q[1]+.16,.03,.07,black)}
 }
 else if(e.type==='meter'){box(x,.22,z,1.18,.38,1.05,rubber);box(x,.425,z,1.06,.06,.94,caseBlue);box(x,.463,z,1.01,.018,.88,chrome);box(x,.48,z,.96,.025,.83,caseBlue);box(x,.508,z-.12,.86,.035,.42,glass);lcd(x,.532,z-.12,isAmp?.82:.78,.35,isAmp?'A':'V');glyph(isAmp?'A':'V',x,z+.26,.505,.11);terminal(p,red);terminal(q,black);if(isAmp&&s.source==='DC'){glyph('+',p[0],p[1]+.16,.03,.07,red);glyph('−',q[0],q[1]+.16,.03,.07,black)}}
 if(e.type==='lamp'){
 const intensity=r.P<=0?0:Math.min(1,Math.sqrt(r.P/27)),bulb=[.51+.48*intensity,.54+.27*intensity,.53-.34*intensity,0,.22],baseMetal=[.66,.62,.51,1,.35];
 box(x,.09,z,1.05,.18,1.06,rubber);box(x,.211,z,.81,.065,.81,ceramic);cyl(x,.30,z,.28,.17,baseMetal);
 for(let j=0;j<3;j++)cyl(x,.345+j*.055,z,.285,.023,chrome);
 cyl(x,.405,z,.18,.08,baseMetal);ell(x,.71,z,.28,.33,.28,bulb);cyl(x,.46,z,.19,.12,bulb);
 terminal(p,chrome);terminal(q,chrome);glyph('L',x-.10,z+.40,.254,.077,black);glyph('1',x+.10,z+.40,.254,.077,black);
 }
 if(e.type==='load'){box(x,.13,z,isPower?1.05:.76,.20,isPower?1.36:1.12,rubber);box(x,.28,z,isPower?.82:.56,.27,isPower?1.10:.89,ceramic);for(const zz of [z-(isPower?.44:.34),z+(isPower?.44:.34)])box(x,.429,zz,isPower?.82:.56,.035,.09,chrome);glyph('R',x-.15,z,.428,.084,black);glyph(isPower?'X':isAmp?e.label[1]:'1',x+.15,z,.428,.084,black);if(isPower&&top.X!==0){tube([[x+.13,.433,z-.08],[x+.29,.433,z+.08]],.012,black);tube([[x+.13,.433,z+.08],[x+.29,.433,z-.08]],.012,black)}terminal(p,chrome);terminal(q,chrome)}
 }
 if(isAmp&&!top.meterConnected){terminal(top.nodes.A,red);terminal(top.nodes.T,red)}
 if(isFreq&&!top.meterConnected){terminal(top.nodes.T,red);terminal(top.nodes.R,black)}
 if(isPower&&!top.meterConnected){for(const id of ['A','T'])terminal(top.nodes[id],red);terminal(top.nodes.R,black)}
 return out;
 }
 box(0,-.13,0,7.3,.26,4.8,mat.board);
 function wire(a,b,m=mat.black){if(Math.hypot(a[0]-b[0],a[1]-b[1])>.001)tube([[a[0],y,a[1]],[b[0],y,b[1]]],.042,m)}
 for(const e of diagram(s)){const [a,b]=[e.a,e.b],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),u=[dx/l,dz/l];if(e.type==='wire'){wire(a,b);continue}const h=e.type==='switch'?.20:e.type==='source'?.58:e.type==='meter'?.4:.34,p=[x-u[0]*h,z-u[1]*h],q=[x+u[0]*h,z+u[1]*h];wire(a,p,e.type==='source'?mat.red:mat.black);wire(q,b);
 if(e.type==='switch'){for(const t of [p,q])cyl(t[0],.22,t[1],.075,.24,mat.metal);tube([[p[0],.37,p[1]],[q[0],e.closed?.37:.68,q[1]]],.045,mat.metal)}
 if(e.type==='source'){box(x,.38,z,Math.abs(u[0])*1.15+.72,.74,Math.abs(u[1])*1.15+.72,mat.blue);box(x,.77,z,.55,.025,.33,mat.black)}
 if(e.type==='meter'){box(x,.32,z,.75,.57,.75,mat.black);box(x,.622,z,.55,.027,.37,mat.green);lcd(x,.638,z,.50,.32,e.label);for(const t of [p,q])cyl(t[0],.23,t[1],.065,.22,mat.metal)}
 if(e.type==='load'){const on=e.label==='R2'?s.load2:s.load1;box(x,.25,z,.6,.38,.67,mat.black);cyl(x,.49,z,.22,.13,mat.metal);ell(x,.72,z,.23,.27,.23,r.live&&on?mat.yellow:mat.white)}}

 return out}
 function snapshot(s){return Object.fromEntries(['key','voltage','resistance','source','frequency','xRatio','main','load1','load2','clamp','sensor','energy','minutes'].map(k=>[k,s[k]]))}
 function validSnapshot(x,key){if(!x||x.key!==key||!keys.includes(key)||![6,12,18].includes(x.voltage)||![12,24,48].includes(x.resistance)||!['AC','DC'].includes(x.source)||![20,50,60,100,400].includes(x.frequency)||![-.75,0,.75].includes(x.xRatio)||!['single','both'].includes(x.clamp)||!['hall','ct'].includes(x.sensor)||!['main','load1','load2'].every(k=>typeof x[k]==='boolean')||!Number.isFinite(x.energy)||x.energy<0||x.energy>10000||!Number.isInteger(x.minutes)||x.minutes<0||x.minutes>10000000)throw Error('Geçersiz deney kaydı');return snapshot(x)}
 return {initial,gate,calc,step,convert,parseDecimal,groups,diagram,geometry,snapshot,validSnapshot,voltTopology,voltSchematic,ampTopology,ampSchematic,currentUnits,currentPresentation,clampTopology,clampSchematic,freqTopology,freqWave,freqSchematic,powerTopology,powerSchematic};
})(window.EDU_CGI,window.EDU_BATCH_MODEL);
