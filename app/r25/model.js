'use strict';(function(){
const C=window.EDU_CGI,T=window.EDU_R16_MODEL,V=window.EDU_R23_MODEL,TAU=Math.PI*2,types={corded:'Kablolu el matkabı',battery:'Akülü el matkabı',bench:'Masa matkabı',pillar:'Sütunlu matkap'};
function initial(){return {type:'bench',motor:1200,ratio:2,feed:.1,diameter:8,thickness:12,target:8,safe:false,clamped:false,ppe:false,toolOK:false,cut:false,stage:'setup',time:0,depth:0,turns:0}}
function rates(s){const rpm=s.motor/s.ratio,f=T.rates({...T.initial(),rpm}).shaft;return {rpm,f,v:f*s.feed,omega:TAU*f}}
function gate(s){return [!s.safe?'Sanal hazırlık eksik':null,!s.clamped?'Bağlama doğrulanmalı':null,!s.ppe?'Gözlük onayı eksik':null,!s.toolOK?'Takım kontrolü eksik':null,s.target>s.thickness?'Hedef kalınlığı aşıyor':null,s.motor<=0?'Motor devri sıfır':null].filter(Boolean)}
function physics(s){const r=rates(s),clamp=V.physics({...V.initial(),part:40,safe:s.safe,turns:s.clamped||s.stage!=='setup'?10:0});return {...r,angle:TAU*s.turns,motorAngle:TAU*s.turns*s.ratio,depth:s.depth,volume:Math.PI*(s.diameter/2)**2*s.depth,eta:r.v>0?s.target/r.v:null,kind:s.target>s.thickness?'Aralık dışı':s.target===s.thickness?'Geçişli':'Kör',clamp}}
function change(s,k,v){if(s.stage!=='setup')return s;return {...s,[k]:v,time:0,depth:0,turns:0}}
function start(s){return s.stage==='setup'&&!gate(s).length?{...s,stage:'running'}:s}
function tick(s,dt){if(s.stage!=='running'||gate(s).length||!Number.isFinite(dt)||dt<0)return s;const r=rates(s),elapsed=r.v>0?Math.min(dt,Math.max(0,(s.target-s.depth)/r.v)):dt,depth=Math.min(s.target,s.depth+r.v*elapsed),done=depth>=s.target-1e-9;return {...s,time:s.time+elapsed,turns:s.turns+r.f*elapsed,depth:done?s.target:depth,stage:done?'done':'running'}}
function retract(s){return s.stage==='done'&&!gate(s).length?{...s,stage:'retracting',withdraw:0}:s}
function withdraw(s,dt){if(s.stage!=='retracting'||gate(s).length||!Number.isFinite(dt)||dt<0)return s;const v=Math.min(1,s.withdraw+dt);return {...s,withdraw:v,stage:v>=1?'checked':'retracting'}}
function record(s){return s.stage==='checked'&&!gate(s).length?{...s,...physics(s)}:null}
function geometry(s){const a=[],B=(...p)=>C.box(a,...p),Y=(...p)=>C.cylinder(a,...p),E=(...p)=>C.ellipsoid(a,...p),L=(p,r,c)=>C.tube(a,p,r,c,12),r=physics(s),hand=s.type==='corded'||s.type==='battery',pillar=s.type==='pillar',blue=[.13,.34,.51],dark=[.10,.15,.20],steel=[.70,.77,.80],grey=[.42,.49,.54],gold=[.83,.57,.22],red=[.79,.20,.15],green=[.20,.57,.38],wood=[.61,.43,.25],sc=.035,table=hand?1.10:pillar?2.10:1.30,top=table+.20+s.thickness*sc,tip=top+(s.stage==='setup'||s.stage==='checked'?.23:s.stage==='retracting'?-s.depth*sc+(s.depth*sc+.23)*s.withdraw:-s.depth*sc),head=top+2.1,bodyY=hand?tip+2.05:head,rad=s.diameter*sc/2;
function annulus(x,y,z,inner,outer,h,col){const point=(i,R,Y)=>[x+R*Math.cos(i*TAU/48),Y,z+R*Math.sin(i*TAU/48)];function tri(P,Q,R){const u=Q.map((v,i)=>v-P[i]),v=R.map((v,i)=>v-P[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-10)return;for(const p of [P,Q,R]){a.push(...p,...col);(a.normals||(a.normals=[])).push(...n.map(x=>x/l))}}function q(P,Q,R,S){tri(P,Q,R);tri(P,R,S)}for(let i=0;i<48;i++){const j=i+1,b=y-h/2,t=y+h/2,A=point(i,outer,b),B=point(j,outer,b),C=point(j,outer,t),D=point(i,outer,t),e=point(i,inner,b),f=point(j,inner,b),g=point(j,inner,t),k=point(i,inner,t);q(A,D,C,B);
q(e,f,g,k);q(D,k,g,C);q(A,B,f,e)}}
 B(0,-.12,0,9,.24,7,[.56,.42,.30]);
 if(hand){B(0,table-.16,0,4.8,.32,3.6,wood);for(const x of [-1.8,1.8])B(x,table/2-.15,0,.3,table-.3,2.9,grey);if(!s.cut){E(0,bodyY+.25,0,.49,.92,.46,blue);B(0,bodyY-.39,0,.78,.54,.79,dark)}else{B(-.28,bodyY+.25,-.28,.25,1.65,.45,blue);B(.28,bodyY+.25,-.28,.25,1.65,.45,blue)}
 B(-.65,bodyY+.05,0,.38,1.02,.44,blue,-.27);B(-.47,bodyY-.1,.27,.18,.24,.13,red);if(s.type==='battery')B(-.80,bodyY-.56,0,.80,.30,.66,dark);else L([[-.85,bodyY-.52,0],[-1.20,bodyY-.90,.2],[-2.0,table+.2,.6],[-3,table-.3,.9]],.045,dark);
 }else{const colX=1.65,H=pillar?5.2:3.75;B(1,.20,0,3.8,.4,2.8,grey);Y(colX,H/2+.35,0,.19,H,steel,48);B(.45,table-.10,0,3.25,.2,2.5,grey);B(colX,table-.22,0,.62,.46,.72,blue);for(const z of [-.76,.76])B(.45,table+.008,z,2.4,.025,.055,dark);
 B(.75,head+.34,0,2.45,.32,1.1,blue);if(!s.cut)B(.67,head+.82,0,2.65,.70,1.18,blue);else B(.67,head+.82,-.44,2.65,.70,.30,blue);
 Y(1.18,head+.15,0,.39,.78,grey,48);for(let i=0;i<16;i++){const a=i*TAU/16;B(1.18+.39*Math.cos(a),head+.15,.39*Math.sin(a),.055,.63,.055,dark)}
 const pivot=[.65,head-.40,.65],angle=-(top-tip)*.17/sc;for(let i=0;i<3;i++){const u=angle+i*TAU/3,end=[pivot[0]+.62*Math.cos(u),pivot[1]+.62*Math.sin(u),pivot[2]];L([pivot,end],.038,steel);E(...end,.08,.08,.08,dark)}Y(colX,head-.46,0,.30,.25,blue);
 }
 if(s.cut){const my=hand?bodyY+.28:head+.82,mx=hand?0:1.16;Y(mx,my,0,.25,.60,steel);for(let i=0;i<12;i++){const u=i*TAU/12;L([[mx+.31*Math.cos(u),my-.29,.31*Math.sin(u)],[mx+.31*Math.cos(u),my+.29,.31*Math.sin(u)]],.032,gold)}const u=r.motorAngle;B(mx+.23*Math.cos(u),my+.33,.23*Math.sin(u),.09,.07,.09,red);if(!hand)L([[mx,my+.36,0],[0,my+.36,0]],.045,gold)}
 const chuck=tip+1.02;Y(0,chuck+.19+(bodyY-chuck-.19)/2,0,.15,bodyY-chuck-.19,steel);Y(0,chuck,0,.31,.38,dark);Y(0,chuck-.19,0,.24,.13,steel);for(let i=0;i<3;i++){const u=r.angle+i*TAU/3;B(.19*Math.cos(u),chuck-.13,.19*Math.sin(u),.095,.19,.095,steel)}for(let i=0;i<12;i++){const u=r.angle+i*TAU/12;B(.306*Math.cos(u),chuck,.306*Math.sin(u),.025,.23,.025,grey)}B(.27*Math.cos(r.angle),chuck+.08,.27*Math.sin(r.angle),.07,.07,.07,red);
 Y(0,tip+.42,0,rad*.76,.84,steel,48);for(const phase of [0,Math.PI]){const pts=Array.from({length:45},(_,i)=>{const t=i/44,u=r.angle+phase+t*TAU*2;return [rad*.82*Math.cos(u),tip+.045+t*.72,rad*.82*Math.sin(u)]});L(pts,rad*.18,grey)}
 // table-mounted educational vise, contact uses R23 gap; no force.
 const half=r.clamp.gap*sc/2;B(0,table+.10,0,2.65,.20,2.02,blue);for(const z of [-.82,half+.12])B(0,table+.30,z,2.25,.40,.24,steel);L([[0,table+.12,.70],[0,table+.12,half+.65]],.07,steel);L([[-.4,table+.12,half+.65],[.4,table+.12,half+.65]],.04,steel);
 const h=s.thickness*sc,base=table+.20,depth=s.depth*sc,outer=.70;
 // circular teaching coupon matches 40 mm width. annular cut at top, remaining solid underneath.
 if(h-depth>1e-8)Y(0,base+(h-depth)/2,0,outer,h-depth,[.68,.65,.51],48);if(depth>1e-8)annulus(0,top-depth/2,0,rad,outer,depth,[.68,.65,.51]);
 if(s.depth===0){L([[-.24,top+.008,0],[.24,top+.008,0]],.008,green);L([[0,top+.008,-.24],[0,top+.008,.24]],.008,green)}
 return a}
function create(canvas,status){return C.create(canvas,status,geometry,s=>({target:s.type==='pillar'?2.9:2,plane:0,x:4.5,z:3.5,shadow:true}))}
window.EDU_R25_MODEL={types,initial,rates,gate,physics,change,start,tick,retract,withdraw,record,geometry,create};})();
