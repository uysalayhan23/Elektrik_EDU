'use strict';
(function(){const {box:meshBox,cylinder:meshCylinder,ellipsoid,tube,shell,ring}=window.EDU_CGI;
function preventionGeometry(s,t=0){
 const a=[],B=(...v)=>meshBox(a,...v),C=(...v)=>meshCylinder(a,...v);
 const red=[.78,.15,.13],green=[.19,.61,.35],amber=[.92,.65,.14],grey=[.48,.58,.63],wall=[.84,.89,.90],dark=[.15,.23,.28],white=[.95,.96,.96],blue=[.16,.40,.68],wood=[.62,.43,.25];
 if(s.mode!=="room"){
  B(0,-.1,0,8,.2,6,grey);
  C(0,1.30,0,.66,2.60,red,40);ellipsoid(a,0,2.54,0,.65,.26,.65,red);C(0,2.70,0,.27,.14,red,40);ring(a,0,.13,0,.60,.60,.05,dark);C(0,2.79,0,.21,.21,dark,32);
  B(0,2.99,0,.54,.23,.40,dark);B(.42,3.07,0,.95,.13,.32,dark);
  const k=["seal","pin","lever","sweep"].indexOf(s.mode),progress=Math.max(0,Math.min(1,t/1.8));
  B(.40,3.30-(k===2?.13*progress:0),0,.92,.11,.32,dark,k===2?-.13*progress:0);
  if(k<=1){B(-.12-(k===1?.9*progress:0),3.10,.26,.76,.08,.09,grey);C(-.49-(k===1?.9*progress:0),3.10,.26,.13,.08,grey,24)}
  if(k===0)B(-.48-.35*progress,2.94,.29,.13,.25,.09,amber);
  B(0,1.54,.655,.78,.72,.035,white);B(0,1.74,.68,.52,.12,.035,dark);B(0,1.46,.68,.48,.07,.035,grey);
  const ang=k===3?.48*Math.sin(t*2):0;const pts=[];for(let j=0;j<=18;j++){const u=j/18;pts.push([.15+1.8*u,2.79-1.9*u+.4*Math.sin(Math.PI*u),.08+Math.sin(ang)*u*1.7]);}
  tube(a,pts,.095,dark,20);
  const end=pts.at(-1);B(end[0]+.23,end[1],end[2],.44,.18,.19,dark,0);
  // A separate marker identifies the current part; no flame, pressure or discharge simulation.
  const marks=[[-.7,3.5,.35],[-.4,3.5,.35],[.55,3.67,.35],[2.15,1.18,.4]];
  if(k>=0){const [x,y,z]=marks[k];B(x,y+.22+.08*Math.sin(t*3),z,.24,.24,.16,amber,Math.PI/4)}
  return a;
 }
 B(0,-.13,0,12,.26,9,grey);B(-1.5,1.65,-4.45,9,3.3,.18,wall);B(5.4,1.65,-4.45,1.2,3.3,.18,wall);B(3.9,3,-4.45,1.8,.6,.18,wall);
 B(-5.9,1.65,0,.18,3.3,9,wall);
 for(const x of [2.94,4.86])B(x,1.25,-4.3,.12,2.5,.18,green);
 B(3.9,2.67,-4.22,1.7,.24,.16,green);
 for(let j=0;j<6;j++)B(3.9,.03,-3.7+j*.64,.12,.03,.35,green);
 for(const x of [-3.4,.15]){
  B(x,1,0,2.7,.16,1.45,wood);B(x,.91,0,2.65,.055,1.40,grey);B(x,.32,-.55,2.29,.09,.13,dark);
  for(const dx of [-1.16,1.16])for(const dz of [-.55,.55])B(x+dx,.46,dz,.15,.92,.15,dark);
 }
 B(-3.4,1.38,-.15,.95,.58,.55,dark);B(-3.4,1.48,.14,.65,.22,.04,s.device?green:red);
 for(let j=0;j<4;j++){const x=s.tidy?-.7+j*.4:-.9+j*.59;const z=s.tidy?.1:.9+j*.13;B(x,s.tidy?1.14:.08,z,.17,.13,.5,j===2&&!s.tool?red:amber)}
 if(!s.tool)B(.15,1.16,-.35,.75,.16,.17,red);else B(.15,1.16,-.35,.56,.12,.13,green);
 C(-4.9,.84,-3.89,.20,.9,red,32);B(-4.9,1.36,-3.89,.30,.12,.15,dark);
 B(-4.05,1.67,-4.18,.85,.65,.22,white);B(-4.05,1.67,-4.04,.15,.43,.04,red);B(-4.05,1.67,-4.04,.43,.15,.04,red);
 if(!s.fire)B(-4.9,.53,-3.19,.9,1.06,.80,wood);if(!s.aid)B(-4.05,.9,-3.30,.85,1.8,.7,wood);
 if(!s.path)B(3.9,.55,.15,1.4,1.1,1.1,wood);if(!s.exit)B(3.9,.48,-3.55,1.4,.96,1.0,wood);
 B(-1.9,2.2,-4.23,.72,.72,.1,s.sign?amber:grey,Math.PI/4);if(s.sign){B(-1.9,2.25,-4.16,.1,.31,.04,dark);B(-1.9,2.01,-4.16,.1,.1,.04,dark)}
 B(.40,2.00,-4.23,1.22,.82,.12,s.plan?white:grey);
 if(s.plan){for(let j=0;j<3;j++)B(.40,2.23-j*.23,-4.14,.84,.045,.035,green);B(.12,1.95,-4.12,.075,.50,.035,blue)}
 const z=1.82;B(1.55,1.13,z,.43,.75,.29,blue);ellipsoid(a,1.55,1.73,z,.17,.20,.16,[.78,.57,.40]);ellipsoid(a,1.55,1.87,z-.03,.165,.075,.15,dark);
 for(const dx of [-.13,.13])B(1.55+dx,.40,z,.17,.8,.20,dark);
 for(const dx of [-.31,.31])B(1.55+dx,1.10,z,.14,.67,.16,blue);
 if(s.ppe){B(1.55,1.76,z+.16,.31,.09,.075,dark);B(1.55,1.76,z+.205,.25,.06,.035,[.43,.80,.88])}
 return a;
}

function createWorkshop(canvas,onStatus){return window.EDU_CGI.create(canvas,onStatus,preventionGeometry,s=>s.mode==='room'?({target:1.45,plane:0,x:6,z:4.5,room:true,shadow:true}):({target:1.7,plane:0,x:4,z:3,shadow:true}))}
window.EDU_R7_3D={createWorkshop,preventionGeometry};})();
