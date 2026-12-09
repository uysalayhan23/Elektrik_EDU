'use strict';
(function(){const {box:meshBox,cylinder:meshCylinder,ellipsoid,tube,shell,ring}=window.EDU_CGI;
function bodyGeometry(state,t=0){
 const a=[],blue=[.26,.49,.69],skin=[.79,.65,.51],dark=[.21,.30,.38],highlight=[1,.56,.09],muted=[.62,.69,.73];
 const E=(id,x,y,z,rx,ry,rz,col,angle=0)=>ellipsoid(a,x,y,z,rx,ry,rz,state.region===id?highlight:col,angle);
 meshCylinder(a,0,.02,0,1.65,.12,muted,48);
 E("head",0,4.95,0,.37,.45,.34,skin);
 E("face",0,4.89,.235,.28,.29,.17,skin);E("face",0,4.89,.39,.065,.10,.075,skin);for(const dx of [-.115,.115]){E("face",dx,4.98,.355,.060,.035,.025,[.94,.94,.92]);E("face",dx,4.98,.379,.022,.023,.013,dark);E("head",dx*3.35,4.88,0,.066,.115,.075,skin)}E("face",0,4.75,.36,.10,.017,.018,[.45,.30,.25]);
 E("neck",0,4.45,0,.17,.24,.17,skin);
 E("chest",0,3.83,0,.64,.70,.36,blue);
 E("abdomen",0,3.10,0,.47,.45,.30,blue);meshBox(a,0,3.84,.355,.035,1.15,.026,state.region==="chest"?highlight:dark);for(const dx of [-.32,.32])meshBox(a,dx,3.83,.30,.25,.23,.045,state.region==="chest"?highlight:[.20,.39,.56]);
 E("pelvis",0,2.71,0,.52,.34,.32,dark);
 for(const d of [-1,1]){
 E("arm",d*.78,3.91,0,.19,.46,.19,blue,d*.25);
 E("arm",d*.96,3.15,0,.16,.41,.16,blue,d*.13);
 E("hand",d*1.04,2.69,.02,.15,.24,.10,skin,d*.10);
 E("leg",d*.28,2.04,0,.24,.65,.25,dark,d*.025);
 E("leg",d*.31,1.02,0,.18,.52,.20,dark);
 E("foot",d*.31,.26,.17,.22,.19,.40,blue);meshBox(a,d*.31,.125,.19,.43,.09,.71,state.region==="foot"?highlight:dark);for(let j=0;j<4;j++)E("hand",d*1.04+(j-1.5)*.054,2.48,.05,.030,.10,.035,skin);
 }
 if(state.region){const targets={head:[0,5.46,0],face:[0,4.9,.65],chest:[0,3.85,.62],arm:[1.36,3.6,0],hand:[1.42,2.69,0],leg:[.75,1.5,0],foot:[.74,.3,.45]};const [x,y,z]=targets[state.region]||[0,5.55,0];const r=.13+.025*Math.sin(t*3);ellipsoid(a,x,y,z,r,r,r,highlight);}
 return a;
}

function createWorkshop(canvas,onStatus){return window.EDU_CGI.create(canvas,onStatus,bodyGeometry,()=>({target:2.65,plane:.08,x:1.1,z:1.1,shadow:true}))}
window.EDU_R8_3D={createWorkshop,bodyGeometry};})();
