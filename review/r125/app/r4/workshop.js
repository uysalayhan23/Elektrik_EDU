'use strict';
(function(){const {box:meshBox,cylinder:meshCylinder,ellipsoid,tube,shell,ring}=window.EDU_CGI;
function workshopGeometry(s,t=0){
 const a=[],B=(...v)=>meshBox(a,...v),C=(...v)=>meshCylinder(a,...v);
 const grey=[.38,.46,.51],wall=[.79,.84,.85],wood=[.65,.43,.23],green=[.18,.62,.37],red=[.78,.13,.12],yellow=[.94,.67,.14],blue=[.14,.35,.62],white=[.93,.94,.91],dark=[.16,.23,.28];
 B(0,-.13,0,12,.26,9,[.55,.62,.65]);
 // Rear wall has a real 1.8 m opening x=3.0..4.8; header begins above the door.
 B(-1.5,1.65,-4.45,9,3.3,.2,wall);B(5.4,1.65,-4.45,1.2,3.3,.2,wall);B(3.9,3,-4.45,1.8,.6,.2,wall);
 B(-5.9,1.65,0,.2,3.3,9,wall);
 for(const x of [2.93,4.87])B(x,1.25,-4.28,.12,2.5,.20,green);
 B(3.9,2.67,-4.22,1.7,.24,.16,green);
 B(3.9,.012,-3.55,1.65,.024,1.75,green);for(let j=0;j<7;j++)B(-4.9+j*1.45,.003,3.7,.72,.008,.05,[.78,.79,.75]);for(const x of [-3.5,-.2]){B(x,.73,-.65,2.36,.065,.1,grey);B(x,.29,.52,2.27,.09,.11,grey);B(x,1.08,-.62,2.35,.09,.07,grey)}
 // Exit corridor and sign are visible; no wall mesh occupies the doorway.
 for(let j=0;j<4;j++)B(3.9,.027,-.35-j*.75,.12,.026,.35,green);
 for(const x of [-3.5,-.2]){
   B(x,1,0,2.6,.18,1.4,wood);
   for(const dx of [-1.12,1.12])for(const dz of [-.52,.52])B(x+dx,.46,dz,.14,.92,.14,grey);
   B(x,.91,0,2.57,.07,1.35,grey);B(x,.29,-.52,2.27,.09,.11,grey);if(!(s.deviceRemoved&&x===-.2)){B(x,1.32,-.18,.83,.48,.60,dark);B(x,1.29,.145,.76,.31,.025,grey);B(x,1.38,.135,.55,.18,.035,[.36,.78,.71]);for(let n=0;n<3;n++)C(x-.24+n*.24,1.19,.16,.055,.04,dark,24)}else{B(x,.99,-.35,.55,.06,.4,grey)}
   for(const k of [-.22,.22])C(x+k,1.22,.19,.04,.09,yellow,12);
 }
 // emergency equipment, ventilation and lighting
 C(-4.55,.77,-4.03,.18,.65,red);B(-4.55,1.16,-4.03,.20,.12,.20,dark);B(-4.55,1.27,-4.03,.34,.06,.09,grey);ellipsoid(a,-4.55,1.08,-4.03,.18,.12,.18,red);B(-4.55,.79,-3.84,.21,.23,.02,white);tube(a,[[-4.46,1.18,-3.99],[-4.29,1.07,-3.98],[-4.26,.86,-3.98],[-4.34,.67,-3.98]],.025,dark);
 B(-3.5,1.58,-4.27,.82,.58,.20,white);B(-3.5,1.58,-4.15,.13,.38,.04,red);B(-3.5,1.58,-4.15,.38,.13,.04,red);
 B(-.4,2.65,-4.23,1.05,1.05,.18,grey);B(-.4,2.65,-4.10,.88,.88,.08,dark);
 for(let j=0;j<4;j++){const ang=j*Math.PI/2+(s.air?t*3:0);B(-.4+.19*Math.cos(ang),2.65+.19*Math.sin(ang),-4.03,.40,.12,.07,white,ang)}
 B(0,3.12,-3.9,3.5,.12,.52,s.light?[1,1,.81]:grey);for(const x of [-1.25,1.25]){B(x,3.05,-4.18,.09,.13,.54,grey);B(x,2.98,-4.33,.12,.18,.1,grey)}
 B(3.9,.45,Number.isFinite(s.boxZ)?s.boxZ:(s.blocked?-3.0:2.7),1.15,.9,.9,s.blocked?yellow:wood);
 for(let j=0;j<3;j++)B(s.tools?-3.9+j*.30:1+j*.55,s.tools?1.13:.06,s.tools?.35:1.3,.16,.12,.5,yellow);
 if(s.cableHazard)for(let j=0;j<6;j++)B(1.5+j*.35,.045,.5,.32,.055,.11,red,0);
 if(s.damaged)B(-.2,1.63,.1,.52,.09,.34,red);
 if(s.cleanup)B(-5,0.52,2.8,.58,1.04,.58,green);
 if(s.notice)B(3,1.75,-4.18,.42,.44,.08,yellow);
 function person(x,z,col){B(x,1.13,z,.42,.72,.28,col);ellipsoid(a,x,1.70,z,.17,.20,.16,[.78,.55,.36]);ellipsoid(a,x,1.85,z-.025,.167,.075,.15,dark);for(const dx of [-.12,.12]){B(x+dx,.40,z,.15,.75,.18,dark);B(x+dx,.07,z+.08,.18,.14,.34,dark)}for(const dx of [-.30,.30])B(x+dx,1.08,z,.14,.65,.16,col)}
 const z=s.running?1.25+Math.sin(t*3.2)*.85:1.25+.16*Math.sin(t*.8);
 person(2.4,z,blue);if(s.supervisor)person(-4.8,2.1,green);
// R4: distinct inspection cues, not energized electrical simulations.
 if(Object.prototype.hasOwnProperty.call(s,'panelClosed')){
 B(1.65,1.68,-4.13,.95,1.15,.42,grey);
 B(1.65,1.68,-3.89,.84,1.04,.07,s.panelClosed?grey:yellow);
 B(1.65,1.85,-3.83,.18,.25,.04,s.energyOff===false?red:green);
 B(1.65,1.43,-3.83,.46,.13,.04,dark);
 B(-.2,1.15,.45,.36,.035,.35,s.inspectionCurrent?green:yellow);
 if(!s.riskReview){B(2.4,.04,1.25,1.1,.055,.9,yellow)}
 if(s.ppe){B(2.4,1.72,z+.17,.30,.095,.07,dark);B(2.4,1.72,z+.22,.25,.06,.025,[.42,.79,.88])}
 }
 return a;
}

function createWorkshop(canvas,onStatus){return window.EDU_CGI.create(canvas,onStatus,workshopGeometry,()=>({target:1.45,plane:0,x:6,z:4.5,room:true,shadow:true}))}
window.EDU_WORKSHOP={createWorkshop,workshopGeometry};})();
