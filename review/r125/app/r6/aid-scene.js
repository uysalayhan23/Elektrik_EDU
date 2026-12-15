'use strict';
(function(){const {box:meshBox,cylinder:meshCylinder,ellipsoid,tube,shell,ring}=window.EDU_CGI;
function aidGeometry(s,t=0){
 const a=[],B=(...v)=>meshBox(a,...v),C=(...v)=>meshCylinder(a,...v),grey=[.49,.58,.63],dark=[.18,.26,.30],white=[.92,.94,.95],red=[.81,.18,.16],green=[.21,.66,.44],amber=[.97,.69,.18],blue=[.19,.43,.72],skin=[.78,.56,.39];
 B(0,-.13,0,10,.26,7,grey);B(0,1.6,-3.45,10,3.2,.15,white);B(-2.7,1.2,-2.9,1.5,1.6,.55,dark);B(-2.7,1.2,-2.58,1.35,1.45,.08,grey);B(-2.7,1.65,-2.5,.22,.22,.05,amber);B(-2.14,1.2,-2.51,.09,.35,.07,dark);for(const y of [.6,1.8])B(-3.29,y,-2.52,.10,.21,.10,dark);
 for(let i=0;i<12;i++)B(-2.5+i*.42,.025,-.9,.35,.035,.13,amber);
 function person(x,z,col){B(x,1.12,z,.45,.78,.31,col);ellipsoid(a,x,1.72,z,.18,.21,.17,skin);ellipsoid(a,x,1.87,z-.035,.177,.085,.16,dark);for(const dx of [-.13,.13])B(x+dx,.39,z,.17,.78,.2,dark);for(const dx of [-.31,.31])B(x+dx,1.10,z,.15,.65,.18,col)}
 person(3.1,1.85,blue);person(3.8,-.25,green);
 B(-1.2,.19,-1.85,1.05,.28,.43,blue);ellipsoid(a,-1.85,.19,-1.85,.21,.16,.17,skin);ellipsoid(a,-1.94,.25,-1.85,.14,.11,.16,dark);for(const dz of [-.29,.29])B(-1.18,.16,-1.85+dz,.66,.18,.14,blue);for(const z of [-2.01,-1.69])B(-.24,.13,z,.79,.19,.16,dark);
 // The student remains outside the symbolic hazard region, regardless of answer.
 if(s.step==="secure"||s.step==="power"){for(let j=0;j<4;j++)B(-3.7+j*.95,.04,-.4,.68,.06,.08,amber);B(1.2,.85,-.7,.14,1.7,.14,amber);B(1.2,1.7,-.7,.55,.55,.08,amber,Math.PI/4)}
 if(s.step==="power"){B(-2.7,1.22,-2.49,.62,.42,.05,amber);B(-2.7,1.22,-2.44,.09,.29,.035,dark);B(-2.7,1.02,-2.44,.09,.09,.035,dark);B(-2.7,2.17,-2.5,.8,.18,.07,amber)}
 if(s.step==="call"){B(1.9,1.25,1.7,.68,1.05,.13,dark);B(1.9,1.25,1.78,.56,.82,.04,white);for(let j=0;j<3;j++)B(1.72+j*.18,1.45,1.81,.10,.19,.025,red);for(let j=0;j<3;j++)B(1.9,1.19-j*.13,1.81,.42,.065,.025,blue)}
 if(s.step==="check"||s.step==="support"){B(.5,.92,-2.8,1.3,.18,.7,grey);B(.5,1.37,-2.8,1.1,.7,.17,dark);B(.5,1.37,-2.69,.88,.51,.035,white);for(let j=0;j<5;j++)B(.14+j*.18,1.35,-2.66,.11,.07,.025,j===Math.floor(t*2)%5?green:grey);if(s.step==="support"){B(2.1,.6,-2.7,.62,.55,.38,red);B(2.1,.6,-2.48,.12,.36,.04,white);B(2.1,.6,-2.48,.36,.12,.04,white)}}
 if(s.step==="burn"){B(1.7,.75,.15,1.7,.17,1.2,grey);B(1.7,.88,.15,.9,.09,.64,white);B(2.3,1.17,.15,.23,.4,.23,blue);B(2.3,1.17,.29,.37,.08,.05,red,Math.PI/4)}
 B(3.1,2.3,1.85,.43,.27,.08,s.reviewed?green:amber);
 return a;
}

function createWorkshop(canvas,onStatus){return window.EDU_CGI.create(canvas,onStatus,aidGeometry,()=>({target:1.35,plane:0,x:5,z:3.5,room:true,shadow:true}))}
window.EDU_R6_3D={createWorkshop,aidGeometry};})();
