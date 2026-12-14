'use strict';
(function(){const {box:meshBox,cylinder:meshCylinder,ellipsoid,tube,shell,ring}=window.EDU_CGI;
function ppeGeometry(s,t=0){
 const a=[],grey=[.55,.64,.69],dark=[.16,.23,.29],blue=[.22,.45,.68],gold=[.96,.68,.15],orange=[.96,.36,.10],white=[.92,.94,.95],lens=[.53,.79,.85],silver=[.76,.81,.84],B=(...v)=>meshBox(a,...v),E=(...v)=>ellipsoid(a,...v);
 const d=s.exploded?.55:0,k=s.gear;
 meshCylinder(a,0,.04,0,2.3,.12,grey,40);
 if(k==="eye"){for(const x of [-.68,.68]){E(x,1.55,.12,.72,.43,.14,dark);E(x,1.55,.23+d,.61,.33,.1,lens);B(x*1.85,1.55,-.45,.11,.13,1.45,dark)}B(0,1.57,.18,.35,.14,.16,dark)}
 else if(k==="resp"){E(0,1.55,0,.96,.67,.44,white);E(0,1.55,.36+d,.53,.4,.22,grey);for(const x of [-.77,.77]){E(x,1.48,.38+d,.34,.31,.24,dark);for(let j=0;j<4;j++)B(x,1.30+j*.12,.62+d,.42,.04,.04,silver)}E(0,1.83,-.33,.83,.12,.52,dark)}
 else if(k==="hand"){E(0,1.40,0,.52,.62,.18,orange);B(0,.73-d,0,.94,.74,.34,orange);for(let i=0;i<4;i++){const x=-.38+i*.25;E(x,2.03+(i===1?.12:0),0,.13,.53,.14,orange)}E(-.62,1.55,0,.16,.39,.15,orange,.58);B(0,.75-d,-.19,.62,.14,.04,white)}
 else if(k==="foot"){E(0,.76,.27,.63,.46,.97,dark);E(0,1.3,-.39,.57,.88,.52,blue);B(0,.39-d*.35,.18,1.23,.23,1.99,dark);for(let j=0;j<9;j++)B(0,.26-d*.35,-.62+j*.2,1.05,.075,.09,grey);E(0,.76,1.03+d,.57,.35,.32,silver);for(let j=0;j<5;j++)B(0,1.12+j*.10,.33,.57,.05,.08,white)}
 else if(k==="body"||k==="vest"){const col=k==="body"?blue:orange;B(0,1.52,0,1.45,1.95,.40,col);B(0,1.52,.23+d,.07,1.90,.04,dark);for(const x of [-.43,.43]){B(x,1.38,.24+d,.40,.40,.08,k==="body"?dark:col);if(k==="vest")B(x,1.53,.28+d,.15,1.88,.04,silver)}if(k==="body"){for(const x of [-.93,.93])E(x+Math.sign(x)*d,1.59,0,.25,.85,.23,blue,x>0?.32:-.32);B(0,2.46,.03,.58,.17,.44,dark)}else for(const y of [.94,1.16])B(0,y,.29+d,1.44,.13,.04,silver)}
 else if(k==="ear"){for(let j=0;j<=20;j++){const u=Math.PI*j/20;E(1.08*Math.cos(u),1.49+1.04*Math.sin(u),0,.14,.14,.18,dark)}for(const x of [-1.02,1.02]){E(x,1.35,0,.25,.46,.34,gold);E(x*.76,1.35,d,.15,.38,.27,dark)}}
 else if(k==="head"){shell(a,0,1.30+d*.45,0,1.02,1.05,.91,.06,gold);ring(a,0,1.28+d*.45,0,1.11,1.01,.09,gold);ring(a,0,.98-d,0,.73,.62,.035,dark);for(const ang of [0,Math.PI/2])tube(a,Array.from({length:17},(_,i)=>[.72*Math.cos(i*Math.PI/16)*Math.cos(ang),.98-d+.54*Math.sin(i*Math.PI/16),.63*Math.cos(i*Math.PI/16)*Math.sin(ang)]),.035,dark);for(let j=0;j<12;j++){const u=2*Math.PI*j/12;E(.73*Math.cos(u),.98-d,.62*Math.sin(u),.16,.10,.16,dark)}B(0,2.28,0,.16,.12,1.04,gold)}
 else E(0,1.4,0,.6,.6,.6,grey);
 if(s.marker)E(1.75,1.55+.10*Math.sin(t*3),.65,.12,.12,.12,gold);
 return a;
}

function createWorkshop(canvas,onStatus){return window.EDU_CGI.create(canvas,onStatus,ppeGeometry,()=>({target:1.4,plane:.10,x:1.6,z:1.6,shadow:true}))}
window.EDU_R9_3D={createWorkshop,ppeGeometry};})();
