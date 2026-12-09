'use strict';
(function(){const {box:meshBox,cylinder:meshCylinder,ellipsoid,tube,shell,ring}=window.EDU_CGI;
function riskGeometry(s,t=0){
 const a=[],B=(...v)=>meshBox(a,...v),C=(...v)=>meshCylinder(a,...v);
 const dark=[.19,.26,.31],grey=[.55,.64,.69],gold=[.95,.68,.13],red=[.8,.22,.12],blue=[.22,.52,.77],green=[.22,.69,.44],white=[.93,.95,.96],wood=[.60,.43,.27];
 B(0,-.18,0,10,.36,7,grey);B(0,.75,0,6,.18,3,wood);
 for(const x of [-2.7,2.7])for(const z of [-1.25,1.25])B(x,.32,z,.18,.68,.18,dark);
 const color=s.reviewed?green:gold;
 function warning(x,y,z){B(x,y,z,.65,.65,.08,color,Math.PI/4);B(x,y,z+.06,.09,.29,.04,dark);B(x,y-.2,z+.06,.09,.09,.04,dark)}
 function cabinet(){B(0,1.6,-.35,2,1.55,1,dark);B(0,1.6,.18,1.85,1.4,.08,grey);B(.65,1.6,.26,.12,.38,.08,dark);for(const y of [1.10,2.10])B(-.86,y,.25,.11,.25,.1,dark);for(let j=0;j<6;j++)B(-.58+j*.21,2.21,.235,.12,.035,.025,dark)}
 const k=s.risk;
 if(k==="fire"){cabinet();for(let j=0;j<5;j++)B(-.65+j*.32,2.12,.26,.18,.13,.04,[.96,.32+.12*(1+Math.sin(t*2+j)),.09]);warning(1.55,1.5,.4)}
 else if(k==="shock"){for(let j=0;j<13;j++)B(-2.1+j*.34,1.02,.1,.35,.19,.22,j===6?gold:blue);warning(0,1.65,.1)}
 else if(k==="explosion"){C(0,1.42,0,.55,1.16,grey);C(0,2.03,0,.23,.13,dark);ellipsoid(a,0,1.95,0,.52,.16,.52,grey);C(0,2.17,0,.12,.15,dark);warning(0,1.55,.60)}
 else if(k==="mechanical"){B(0,1,0,3.8,.25,1.4,grey);for(const x of [-1.55,1.55])B(x,1.5,0,.5,.75,.7,dark);for(let i=0;i<6;i++){const ang=i*Math.PI/3+t*2;B(.08,1.53,.03,.18,.78,.13,blue,ang)}for(const x of [-2,2])B(x,1.65,.82,.09,1.4,.09,gold);B(0,2.32,.82,4,.09,.09,gold);warning(1.4,1.85,.95)}
 else if(k==="fumes"){B(-.7,1.05,.2,.95,.28,.6,green);B(.6,1.15,.1,.9,.12,.12,dark,-.15);B(0,2.65,-.1,2.5,.22,1.4,grey);for(let j=0;j<5;j++){const y=1.4+((t*.5+j*.24)%1.05);C(.1+.18*Math.sin(t+j),y,.1,.10,.11,grey,10)}warning(1.6,1.65,.6)}
 else if(k==="chemical"){C(-.8,1.38,0,.37,1,white);C(-.8,1.93,0,.25,.15,blue);ellipsoid(a,-.8,1.82,0,.36,.16,.36,white);for(let j=0;j<12;j++){const u=j*Math.PI/6;B(-.8+.25*Math.cos(u),1.93,.25*Math.sin(u),.035,.12,.035,dark)}B(-.8,1.35,.38,.3,.3,.04,gold);B(.8,.86,.35,1.2,.035,.7,blue);warning(1.6,1.48,.6)}
 else if(k==="fall"){B(0,.02,2.3,3,.04,1.2,blue);for(let i=0;i<12;i++)B(-2+i*.36,.07,1.95+Math.sin(i*.5)*.22,.37,.08,.10,red);warning(0,.65,2.7)}
 else if(k==="fault"){cabinet();B(0,1.9,.25,.85,.18,.04,red);B(0,.87,1,.55,.035,.55,gold);warning(1.55,1.5,.4)}
 else if(k==="disaster"){for(const x of [-1.6,1.6])for(const z of [-.6,.6])B(x,1.75,z,.13,2,.13,dark);for(const y of [1,1.7,2.4])B(0,y,0,3.4,.15,1.4,grey);for(const x of [-.85,.85])B(x,2.65,0,.65,.35,.6,wood);for(const x of [-1.6,1.6])B(x,2.4,.65,.18,.75,.13,gold);warning(2.2,1.5,.6)}
 else if(k==="arc"){cabinet();warning(0,1.65,.32);B(0,.85,1.3,3.1,.04,.22,gold)}
 else if(k==="direction"){for(const z of [-.6,.6])B(0,1.0,z,4.7,.14,.3,grey);const ac=Math.sin(t*2);for(let i=0;i<5;i++){const x=-1.8+i*.9;B(x,1.25,-.6,.55,.14,.17,blue);B(x+.29,1.36,-.6,.24,.24,.17,blue,Math.PI/4);const sign=ac>=0?1:-1;B(x,1.25,.6,.55,.14,.17,gold);B(x+sign*.29,1.36,.6,.24,.24,.17,gold,Math.PI/4)}}
 else{for(const x of [-1.4,0,1.4])warning(x,1.55,0)}
 return a;
}

function createWorkshop(canvas,onStatus){return window.EDU_CGI.create(canvas,onStatus,riskGeometry,()=>({target:1.25,plane:0,x:5,z:3.5,shadow:true}))}
window.EDU_R5_3D={createWorkshop,riskGeometry};})();
