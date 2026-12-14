'use strict';(function(){
const C=window.EDU_CGI,R11=window.EDU_R11_MODEL,R12=window.EDU_R12_MODEL,STOCK=180,cycles=10,eps=1e-8;
function initial(){return {nominal:100,tolerance:.5,kerf:1,allowance:0,error:0,compensate:true,safe:false,stage:'setup',phase:0,result:null}}
function plan(s){const center=s.nominal+s.allowance+s.error+(s.compensate?s.kerf/2:0),left=center-s.kerf/2,right=STOCK-center-s.kerf/2;return {center,left,right,low:s.nominal-s.tolerance,high:s.nominal+s.tolerance,stock:R11.readings({mode:'ruler',part:STOCK,offset:0,angle:0,width:3,length:4,axis:'width',reference:'rear'}).rulerRead}}
function progress(p){p=Math.max(0,Math.min(cycles,p));return Math.min(1,(Math.floor(p)+Math.min(1,2*(p-Math.floor(p))))/cycles)}
function change(s,k,v){if(!['nominal','tolerance','kerf','allowance','error','compensate'].includes(k))return s;return {...s,[k]:v,stage:'setup',phase:0,result:null}}
function advance(s){if(!s.safe)return s;const next={setup:'measured',measured:'marked',marked:'clamped',clamped:'cutting',cut:'checked'}[s.stage];if(!next)return s;return {...s,stage:next,result:next==='checked'?check(s):null}}
function tick(s,dt){if(!s.safe||s.stage!=='cutting'||!Number.isFinite(dt)||dt<0)return s;const phase=Math.min(cycles,s.phase+dt);return {...s,phase,stage:phase>=cycles?'cut':'cutting'}}
function check(s){if(!['cut','checked'].includes(s.stage))return null;const p=plan(s),r=R12.reading({gap:p.left,n:10,digital:false,error:0,tare:0}),v=r.raw,half=r.q/2,a=v-half,b=v+half;return {value:v,actual:p.left,delta:v-s.nominal,lo:a,hi:b,q:r.q,decision:a>=p.low-eps&&b<=p.high+eps?'KABUL':b<p.low-eps||a>p.high+eps?'RED':'SINIR BELİRSİZ'}}
function geometry(s){if(s.stage==='checked'){const p=plan(s);return R12.geometry({mode:'length',n:10,digital:false,gap:p.left,size:p.left,error:0,tare:0,locked:true,exploded:false,present:true})}const a=[],B=(...p)=>C.box(a,...p),Y=(...p)=>C.cylinder(a,...p),T=(p,r,c)=>C.tube(a,p,r,c,12),E=(...p)=>C.ellipsoid(a,...p),steel=[.68,.74,.78],dark=[.12,.18,.22],blue=[.16,.34,.49],wood=[.51,.36,.24],gold=[.85,.60,.22],red=[.76,.20,.15],green=[.16,.58,.36],p=plan(s),scale=.035,x0=-3.15,x=x0+p.center*scale,k=s.kerf*scale,lo=x-k/2,hi=x+k/2,y=1.44,h=.32,z=.40,top=y+h/2,pr=progress(s.phase),depth=h*pr,finished=['cut','checked'].includes(s.stage),held=['clamped','cutting','cut'].includes(s.stage),mark=!['setup','measured'].includes(s.stage);
 B(0,.0,0,9,.28,5,wood);B(0,-.25,0,9,.22,5,dark);
 // Bench vice: fixed and moving jaws along z; no force calculation.
 const vx=x0+(p.left*scale)*.65,jaw=held?.48:.82;
 B(vx,.36,0,1.55,.44,1.70,blue);Y(vx,.22,0,.74,.16,blue,48);B(vx,.85,-.61,1.50,.58,.50,blue);B(vx,1.35,-.49,1.48,.33,.18,steel);B(vx,.85,jaw+.12,1.50,.58,.48,blue);B(vx,1.35,jaw,1.48,.33,.16,steel);B(vx,1.0,0,1.25,.12,1.6,dark);
 T([[vx,.75,.7],[vx,.75,1.32]],.095,steel);T([[vx-.48,.75,1.32],[vx+.48,.75,1.32]],.047,steel);for(const v of [-.48,.48])E(vx+v,.75,1.32,.08,.08,.08,gold);for(const zz of [-.49,jaw])for(let i=0;i<12;i++)B(vx-.66+i*.12,1.40,zz+(zz<0?.10:-.09),.018,.18,.025,dark);
 // Workpiece length in common scale. Kerf exists only once removal begins.
 const end=x0+STOCK*scale,off=finished?.20:0;
 if(depth<=0)B((x0+end)/2,y,0,STOCK*scale,h,z*2,steel);
 else {B((x0+lo)/2,y,0,p.left*scale,h,z*2,steel);B((hi+end)/2+off,y,0,p.right*scale,h,z*2,steel);if(depth<h-eps)B(x,y-depth/2,0,k,h-depth,z*2,steel)}
 if(mark&&!finished)B(x,top+.012,0,.014,.015,z*2,red);
 // Scale and two endpoints for measurement/control, physically separate from blade.
 if(['setup','measured','marked','checked'].includes(s.stage)){const endM=finished?lo:end;B((x0+endM)/2,.96,1.35,endM-x0,.12,.44,steel);for(let mm=0;mm<=(finished?p.left:STOCK);mm+=5){const tx=x0+mm*scale;B(tx,1.032,1.22,.012,.012,mm%10===0?.24:.13,dark)}for(const tx of [x0,endM])B(tx,1.08,1.35,.018,.20,.42,green)}
 if(s.stage==='cutting'||s.stage==='clamped'){
 const f=s.phase-Math.floor(s.phase),travel=.75*(f<.5?2*f:2*(1-f))-.375,bottom=top-depth+.015,bladeLen=2.75,zz=travel;
 B(x,bottom+.08,zz,k,.16,bladeLen,steel);for(let i=0;i<24;i++){const tz=zz-1.30+i*.11;B(x,bottom-.008,tz,k,.028,.043,dark)}
 T([[x,bottom+.16,zz-1.38],[x,bottom+1.28,zz-1.38],[x,bottom+1.47,zz-.95],[x,bottom+1.47,zz+1.12],[x,bottom+.16,zz+1.38]],.075,blue);
 T([[x,bottom+.30,zz+1.38],[x,bottom+.08,zz+1.55],[x,bottom+.67,zz+1.88],[x,bottom+1.08,zz+1.45],[x,bottom+.65,zz+1.36]],.095,red);T([[x,bottom+.16,zz-1.58],[x,bottom+.16,zz-1.32]],.046,gold)
 }
 
 return a}
function create(canvas,status){return C.create(canvas,status,geometry,()=>({target:1.15,plane:.14,x:4.5,z:2.5,shadow:true}))}
window.EDU_R21_MODEL={STOCK,cycles,initial,plan,progress,change,advance,tick,check,geometry,create};})();
