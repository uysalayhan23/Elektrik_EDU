'use strict';
window.EDU_TR_MODEL=(function(C){
const scopeKeys=['scope','controls','signal'];
function initial(key){return {key,power:false,type:'NPN',supply:12,drive:0,rb:10000,rc:1000,beta:100,isolated:false,red:2,black:1,fault:'none',pulled:false,cut:true,wave:'sine',freq:1000,amp:2,offset:0,duty:50,vd:1,td:1,probe:1,setting:1,coupling:'DC',trigger:0,edge:'rise',t1:2,t2:4,v1:-1,v2:1}}
function calc(s){const V=s.power?s.supply:0,drive=s.power?s.drive:0,relay=s.key==='relay'||s.key==='relayapp',rc=relay?400:s.rc,ib=s.fault==='open'?0:Math.max(0,drive-.7)/s.rb,imax=Math.max(0,V-.2)/rc,ic=s.fault==='short'?V/rc:s.fault==='open'?0:Math.min(s.beta*ib,imax),vce=Math.max(0,V-ic*rc),coil=s.key==='relay'?(s.fault==='open'?0:V):ic*rc,region=!ic?'Kesim':s.fault==='short'?'Kısa devre':s.beta*ib>=imax?'Doyum':'Aktif';
const no=s.fault==='weld'||s.pulled,nc=!no;
const test=(r,b)=>r===b?'—':s.fault==='open'?'OL':s.fault==='short'?'0,00 V':s.type==='NPN'&&r===2||s.type==='PNP'&&b===2?'0,65 V':'OL';
return {ib,ic,vce,region,coil,no,nc,coilI:coil/400,test:test(s.red,s.black),matrix:[1,2,3].flatMap(r=>[1,2,3].filter(b=>r!==b).map(b=>[r,b,test(r,b)])),sign:s.type==='NPN'?1:-1}}
function settle(s){if(!['relay','relayapp'].includes(s.key))return;const v=calc(s).coil;if(!s.power||s.fault==='open'||v<=3)s.pulled=false;else if(v>=9)s.pulled=true}
function wave(s,t){if(!s.power)return 0;const p=((t*s.freq)%1+1)%1;return s.wave==='dc'?s.offset:s.offset+s.amp*(s.wave==='sine'?Math.sin(2*Math.PI*p):s.wave==='square'?(p<s.duty/100?1:-1):1-4*Math.abs(p-.5))}
function scope(s){const scale=s.setting/s.probe,d=s.duty/100,mean=s.power?s.offset+(s.wave==='square'?s.amp*(2*d-1):0):0,pp=s.power&&s.wave!=='dc'?2*s.amp:0,ac2=!s.power||s.wave==='dc'?0:s.wave==='sine'?s.amp*s.amp/2:s.wave==='triangle'?s.amp*s.amp/3:4*s.amp*s.amp*d*(1-d),rms=Math.sqrt(mean*mean+ac2),val=t=>s.coupling==='GND'?0:(wave(s,t)-(s.coupling==='AC'?mean:0))*scale,T=s.td*.001*10,periodic=s.power&&s.wave!=='dc'&&s.amp>0&&s.coupling!=='GND';
let start=0,locked=false;if(periodic){const step=1/s.freq/1024;for(let i=1;i<=1024;i++){const a=val((i-1)*step),b=val(i*step);if(s.edge==='rise'?a<s.trigger&&b>=s.trigger:a>s.trigger&&b<=s.trigger){start=i*step;locked=true;break}}}
const samples=Array.from({length:2001},(_,i)=>val(start+T*i/2000)),dt=Math.abs(s.t2-s.t1)*s.td/1000,dv=Math.abs(s.v2-s.v1)*s.vd;
return {samples,locked,pp,mean,rms,displayPP:s.coupling==='GND'?0:pp*scale,displayRms:s.coupling==='GND'?0:Math.sqrt((s.coupling==='AC'?0:mean*mean)+ac2)*scale,period:periodic?1/s.freq:null,dt,dv,f:dt?1/dt:null,clipped:samples.some(v=>Math.abs(v)>4*s.vd),undersampled:periodic&&T*s.freq>100}}
const mat={board:[.73,.77,.8,0,.8],body:[.1,.13,.16,0,.58],metal:[.72,.75,.78,1,.33],copper:[.74,.37,.16,1,.34],green:[.16,.44,.29,0,.58],white:[.83,.85,.84,0,.63],red:[.68,.13,.08,0,.46],silicon:[.35,.42,.52,0,.42],screen:[.07,.19,.16,0,.45]};
function geometry(s){const o=[];o.normals=[];o.material=[];function add(fn,m){const t=[];t.normals=[];fn(t,m.slice(0,3));for(let j=0;j<t.length;j+=6){o.push(...t.slice(j,j+6));o.normals.push(...t.normals.slice(j/2,j/2+3));o.material.push(m[3],m[4])}}const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),tube=(p,r,m)=>add((a,c)=>C.tube(a,p,r,c,24),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,48),m);
box(0,-.16,0,7.4,.28,4.8,mat.board);
if(scopeKeys.includes(s.key)){box(0,.42,0,6.5,.82,4,mat.body);box(0,.86,0,6.25,.08,3.8,mat.white);box(-1.25,.93,-.25,3.5,.07,2.65,mat.screen);
// The physical screen mesh shows the same voltage samples and time window as scope().
// Clip line segments to the eight-division voltage window; do not flatten out-of-range peaks.
const grid=[.20,.34,.28,0,.8],axis=[.33,.47,.38,0,.75],trace=[.34,.95,.48,0,.38],sx=3.28,sz=2.4,x0=-1.25-sx/2,z0=-.25,y=.969;
for(let j=0;j<=10;j++)box(x0+j*sx/10,y,z0,.009,.003,sz,j===5?axis:grid);
for(let j=0;j<=8;j++)box(-1.25,y,z0-sz/2+j*sz/8,sx,.003,.009,j===4?axis:grid);
const samples=scope(s).samples,lim=4*s.vd,point=(i,v)=>[x0+sx*i/(samples.length-1),y+.012,z0-sz*v/(2*lim)];
let line=[];const flush=()=>{if(line.length>1)tube(line,.009,trace);line=[]};
for(let i=1;i<samples.length;i++){
 const a=samples[i-1],b=samples[i],dv=b-a;let lo=0,hi=1;
 if(Math.abs(dv)<1e-15){if(Math.abs(a)>lim){flush();continue}}
 else{const p=(-lim-a)/dv,q=(lim-a)/dv;lo=Math.max(0,Math.min(p,q));hi=Math.min(1,Math.max(p,q));if(hi<=lo){flush();continue}}
 const A=point(i-1+lo,a+dv*lo),B=point(i-1+hi,a+dv*hi);
 if(line.length&&Math.hypot(...A.map((v,k)=>v-line.at(-1)[k]))>1e-7)flush();
 if(!line.length)line.push(A);line.push(B);if(hi<1)flush();
}flush();for(let i=0;i<4;i++)cyl(1.65+(i%2)*.75,.99,-.85+Math.floor(i/2)*.9,.23,.18,mat.body);for(let i=0;i<2;i++)cyl(1.65+i*.75,.96,1.25,.15,.16,mat.metal);return o}
if(['relay','relayapp'].includes(s.key)){box(0,.13,0,5,.25,3.1,mat.body);if(!s.cut){box(0,.95,0,4.8,1.4,2.9,mat.white);return o}
// Open rear shell retains base, fixed contacts and coil in a single coordinate frame.
box(0,.95,-1.40,4.8,1.4,.10,mat.white);for(const x of [-2.35,2.35])box(x,.95,-.72,.10,1.4,1.36,mat.white);tube([[-1.85,.7,0],[.3,.7,0]],.35,mat.metal);const p=Array.from({length:513},(_,i)=>[-1.6+1.7*i/512,.7+.51*Math.cos(i*Math.PI/16),.51*Math.sin(i*Math.PI/16)]);tube(p,.035,mat.copper);box(.48,.75,0,.24,.95,1.25,mat.metal);const r=calc(s),z=r.no?.32:-.32;const pivot=[.72,.90,0],tip=[1.90,.90,z];tube([pivot,tip],.075,mat.metal);cyl(1.90,.86,z,.10,.06,mat.metal);for(const q of [-.32,.32]){cyl(1.9,.77,q,.13,.12,mat.copper);tube([[1.9,.71,q],[1.9,.27,q]],.08,mat.metal)}tube([[.72,.90,0],[.72,.27,0]],.065,mat.metal);return o}
for(let j=0;j<3;j++)tube([[(j-1)*.48,.35,0],[(j-1)*.48,.05,0],[(j-1)*.48,-.02,1.15]],.055,mat.metal);
if(s.cut){box(0,.62,0,1.4,.45,1,mat.metal);for(let j=0;j<3;j++)box(0,.9+j*.12,0,1.02,.11,.75,(j===1)===(s.type==='NPN')?mat.red:mat.silicon);for(let j=0;j<3;j++)tube([[(j-1)*.34,1.17,0],[(j-1)*.48,.65,.35],[(j-1)*.48,.35,0]],.026,mat.copper)}else{cyl(0,.95,0,.91,1.2,mat.body);box(0,.95,.62,1.45,1.2,.58,mat.body)}return o}
return {initial,calc,settle,scope,geometry};
})(window.EDU_CGI);
