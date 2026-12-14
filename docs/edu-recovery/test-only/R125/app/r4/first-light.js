'use strict';
(function(){
const centres=[-3.25,-.25];
function contribution(x,y,z,nx,ny,nz,c){const dx=Math.max(c-.98,Math.min(c+.98,x))-x,dy=2.207-y,dz=-1.24-z,d=Math.hypot(dx,dy,dz);if(d<.001||dy<=0)return 0;return Math.max(0,(nx*dx+ny*dy+nz*dz)/d)*Math.max(0,dy/d)/(1+.9*d*d)}
function levelAt(p,n,level){return Math.max(0,Math.min(1,level))*centres.reduce((v,c)=>v+contribution(...p,...n,c),0)}
function step(v,target,dt,tau){return v+(target-v)*(1-Math.exp(-Math.max(0,Math.min(.2,dt))/tau))}
function motion(old,s,dt,animate){const target=s.light?1:0,spin=s.air?3.4:0;if(!old||!animate)return {lightLevel:target,fanSpeed:spin,fanAngle:old?.fanAngle||0};let lightLevel=step(old.lightLevel,target,dt,.14),fanSpeed=step(old.fanSpeed,spin,dt,s.air?.34:.65);if(Math.abs(lightLevel-target)<.002)lightLevel=target;if(Math.abs(fanSpeed-spin)<.005)fanSpeed=spin;return {lightLevel,fanSpeed,fanAngle:(old.fanAngle+(old.fanSpeed+fanSpeed)*.5*Math.max(0,Math.min(.2,dt)))%(2*Math.PI)}}
window.EDU_FIRST_LIGHT={levelAt,motion};
})();