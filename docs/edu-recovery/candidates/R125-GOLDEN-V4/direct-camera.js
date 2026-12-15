'use strict';
(function(root){
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
 function attach(canvas,{base,redraw,min=2,max=30}){
  if(!canvas||typeof base!=='function'||typeof redraw!=='function'||!Number.isFinite(min)||!Number.isFinite(max)||min<=0||max<min)throw Error('Kamera tanımı geçersiz');
  let override=null,drag=null,closed=false;const listeners=[];
  const on=(type,fn,options)=>{canvas.addEventListener(type,fn,options);listeners.push([type,fn,options])};
  const view=()=>({... (override||base())});
  function cancel(){const d=drag;drag=null;canvas.classList.remove('edu-camera-dragging');if(d&&canvas.hasPointerCapture?.(d.id))try{canvas.releasePointerCapture(d.id)}catch{}}
  function reset(draw=true){cancel();override=null;if(draw&&!closed)redraw()}
  function change(v){if(closed)return;override=v;redraw()}
  function rotate(dx,dy){const v=view();change({...v,yaw:wrap(v.yaw+dx),pitch:clamp(v.pitch+dy,-Math.PI/2,Math.PI/2)})}
  function zoom(f){const v=view();change({...v,distance:clamp(v.distance*f,min,max)})}
  canvas.classList.add('edu-direct-camera');canvas.tabIndex=0;canvas.setAttribute('aria-description','Sol tuşla sürükle: döndür. Tekerlek: yakınlaş veya uzaklaş. Çift tık: ders görünümüne dön. Klavyede oklar, artı, eksi, Home.');
  on('pointerdown',e=>{if(closed||drag||e.button!==0||e.isPrimary===false||!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return;try{canvas.setPointerCapture(e.pointerId)}catch{return}drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.classList.add('edu-camera-dragging');canvas.focus({preventScroll:true});e.preventDefault()});
  on('pointermove',e=>{if(!drag||e.pointerId!==drag.id||!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;if(dx||dy)rotate(dx*.009,dy*.009);e.preventDefault()});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])on(type,e=>{if(drag?.id===e.pointerId)cancel()});
  on('wheel',e=>{if(closed||!Number.isFinite(e.deltaY)||e.deltaY===0)return;e.preventDefault();const dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?400:1);zoom(Math.exp(clamp(dy,-600,600)*.0018))},{passive:false});
  on('dblclick',e=>{e.preventDefault();reset()});
  on('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const k=e.key;const d=.12;if(k==='ArrowLeft')rotate(-d,0);else if(k==='ArrowRight')rotate(d,0);else if(k==='ArrowUp')rotate(0,-d);else if(k==='ArrowDown')rotate(0,d);else if(k==='+'||k==='=')zoom(.85);else if(k==='-')zoom(1/.85);else if(k==='Home')reset();else return;e.preventDefault()});
  return Object.freeze({view,reset,dispose(){if(closed)return;cancel();closed=true;for(const [t,f,o] of listeners)canvas.removeEventListener(t,f,o);canvas.classList.remove('edu-direct-camera')}});
 }
 root.EDU_DIRECT_CAMERA=Object.freeze({attach});
})(typeof window==='object'?window:globalThis);
