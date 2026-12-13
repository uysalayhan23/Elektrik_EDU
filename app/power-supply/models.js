'use strict';
window.EDU_PS_MODEL=(function(C){
const choices={top:['half','center','bridge'],filter:['none','cap','pi'],reg:['off','series','pos5','pos12','neg5','neg12','adjP','adjN'],supply:[6,9,12],freq:[50,60],load:[1000,4700,10000],cap:[470,1000],ind:[.1,.5],r2:[240,720,1680],fault:['none','open'],vd:[1,2,5,10],td:[1,2,5,10],probe:[1,10],setting:[1,10],coupling:['DC','AC','GND']};
function initial(key){return {key,power:false,top:'bridge',filter:['rect','rectapp'].includes(key)?'none':'cap',reg:['chain','reg'].includes(key)?'pos5':key==='series'?'series':key==='ic'?'pos5':'off',supply:12,freq:50,load:['rect','rectapp'].includes(key)?10000:1000,cap:470,ind:.1,r2:720,fault:'none',vd:5,td:2,probe:1,setting:1,coupling:'DC'}}
function simulate(s){
const n=2000,dt=1/s.freq/n,period=1/s.freq,sign=s.reg.startsWith('neg')||s.reg==='adjN'?-1:1,peak=s.power?s.supply*Math.SQRT2:0,cap=s.cap*1e-6;
let a=0,b=0,i=0;const trace=[];const total=120*n;
const target=s.reg==='series'?5.5:s.reg.endsWith('12')?12:s.reg.startsWith('adj')?1.25*(1+s.r2/240):5;
for(let k=0;k<total;k++){const t=(k%n)*dt,ac=peak*Math.sin(2*Math.PI*s.freq*t),raw=s.top==='half'&&s.fault==='open'?0:Math.max(0,(s.top==='half'||s.fault==='open'?ac:Math.abs(ac))-(s.top==='bridge'?1.4:.7));let v=raw;
if(s.filter==='cap'){a=Math.max(raw,a*Math.exp(-dt/(s.load*cap)));v=a}
if(s.filter==='pi'){// Explicit small-step symplectic LC with 12-ohm illustrative winding resistance, ideal rectifier clamp.
 a=Math.max(raw,a);i+=(a-b-12*i)*dt/s.ind;a-=i*dt/cap;a=Math.max(raw,a);b+=(i-b/s.load)*dt/cap;v=b}
let out=v,iz=null;
if(s.reg!=='off'){if(s.reg==='series'){const baseCurrent=Math.max(0,(v-6.2)/470);const loadBase=5.5/s.load/60;iz=baseCurrent-loadBase;out=iz>=.002?5.5:Math.max(0,Math.min(5.5,(v-.7)/(1+470/(60*s.load))))}else out=Math.max(0,Math.min(target,v-2));}
if(k>=total-n)trace.push({ac,raw,filter:v,out:sign*out,loss:s.reg==='off'?0:Math.max(0,(v-out)*out/s.load),iz});}
const stats=k=>{const vs=trace.map(x=>x[k]);const min=Math.min(...vs),max=Math.max(...vs),mean=vs.reduce((a,b)=>a+b,0)/vs.length;return {min,max,mean,pp:max-min,rms:Math.sqrt(vs.reduce((a,b)=>a+b*b,0)/vs.length)}};
return {trace,period,stats:Object.fromEntries(['ac','raw','filter','out'].map(k=>[k,stats(k)])),target:sign*target,pulseHz:!s.power||s.top==='half'&&s.fault==='open'?0:s.top==='half'||s.fault==='open'?s.freq:2*s.freq,loss:trace.reduce((a,b)=>a+b.loss,0)/trace.length,iz:trace.at(-1).iz,headroom:s.reg==='off'?null:trace.every(x=>Math.abs(x.out-sign*target)<.0001)}}
function display(s,r,k,t){const p=((t/r.period)%1+1)%1,x=p*r.trace.length,j=Math.min(r.trace.length-1,Math.floor(x)),u=x-j,v=r.trace[j][k]*(1-u)+r.trace[(j+1)%r.trace.length][k]*u;return s.coupling==='GND'?0:(v-(s.coupling==='AC'?r.stats[k].mean:0))*s.setting/s.probe}
const mat={board:[.15,.35,.24,0,.65],body:[.12,.14,.16,0,.55],metal:[.72,.75,.78,1,.33],copper:[.74,.37,.16,1,.34],silver:[.8,.83,.82,1,.38],blue:[.08,.20,.45,0,.45],ceramic:[.72,.66,.49,0,.65],plastic:[.18,.19,.2,0,.62]};
function geometry(s){const o=[];o.normals=[];o.material=[];function add(fn,m){const t=[];t.normals=[];fn(t,m.slice(0,3));for(let j=0;j<t.length;j+=6){o.push(...t.slice(j,j+6));o.normals.push(...t.normals.slice(j/2,j/2+3));o.material.push(m[3],m[4])}}const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),tube=(p,r,m)=>add((a,c)=>C.tube(a,p,r,c,24),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,48),m);
box(0,-.12,0,7.6,.22,4.7,mat.board);
const diode=(x,z)=>{tube([[x-.62,.2,z],[x+.62,.2,z]],.045,mat.metal);tube([[x-.27,.2,z],[x+.27,.2,z]],.13,mat.body);tube([[x+.16,.2,z],[x+.21,.2,z]],.136,mat.silver)};
const count=s.top==='half'?1:s.top==='center'?2:4;for(let j=0;j<count;j++)diode(-2.2+(j%2)*1.35,-1.2+Math.floor(j/2)*.65);
const cap=(x,z)=>{for(const k of [-1,1])tube([[x+k*.15,.02,z],[x+k*.15,.28,z]],.045,mat.metal);cyl(x,.66,z,.38,.78,mat.blue);cyl(x,1.06,z,.35,.035,mat.silver);box(x-.21,.66,z+.34,.1,.65,.06,mat.silver)};
if(s.filter!=='none')cap(-.1,.6);
if(s.filter==='pi'){tube([[.5,.42,.6],[1.5,.42,.6]],.22,mat.body);const p=Array.from({length:385},(_,j)=>[.52+.96*j/384,.42+.26*Math.cos(j*Math.PI/12),.6+.26*Math.sin(j*Math.PI/12)]);tube(p,.035,mat.copper);cap(2.0,.6)}
if(s.reg!=='off'){box(2.4,.65,-.85,.68,.95,.24,mat.plastic);box(2.4,1.1,-.85,.68,.35,.1,mat.metal);for(let j=0;j<3;j++)tube([[2.4+(j-1)*.2,.22,-.85],[2.4+(j-1)*.2,.06,-.65]],.035,mat.metal)}
tube([[2.4,.14,1.45],[3.5,.14,1.45]],.04,mat.metal);tube([[2.66,.14,1.45],[3.24,.14,1.45]],.115,mat.ceramic);return o}
return {choices,initial,simulate,display,geometry};
})(window.EDU_CGI);