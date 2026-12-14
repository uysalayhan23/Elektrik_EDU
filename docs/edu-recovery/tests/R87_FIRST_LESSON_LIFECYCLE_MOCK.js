'use strict';
function exercise(source){
 const lines=source.split('\n').filter(x=>x.startsWith("window.addEventListener('pagehide'"));if(lines.length!==1)throw Error('lifecycle listener missing');
 const events={},stats={stop:0,revoke:0,dispose:0,draw:0};let seq=1;const frames=new Map([[1,()=>{}]]);
 const w={addEventListener(k,fn,opts){(events[k]??=[]).push({fn,once:opts?.once})}};
 const init=new Function('window','cancelAnimationFrame','requestAnimationFrame','URL','stats',`let closed=false,raf=1,lastTime=123,lastDraw=123,localAudioUrl='blob:personal',playing=false,renderer={dispose(){stats.dispose++}};function stopVoice(){stats.stop++}function redraw(){stats.draw++}function frame(){} ${lines[0]} return ()=>({closed,raf,lastTime,lastDraw,localAudioUrl,playing});`);
 const state=init(w,id=>frames.delete(id),fn=>{frames.set(++seq,fn);return seq},{revokeObjectURL(){stats.revoke++}},stats);
 const fire=(k,persisted)=>{for(const x of [...(events[k]||[])]){x.fn({persisted});if(x.once)events[k]=events[k].filter(y=>y!==x)}},results=[],check=(name,ok)=>results.push({name,ok:!!ok});
 fire('pagehide',true);check('cached renderer alive',!state().closed&&stats.dispose===0);check('personal recording URL retained',state().localAudioUrl==='blob:personal'&&stats.revoke===0);check('frame suspended',frames.size===0);check('voice stopped',stats.stop===1);fire('pageshow',true);check('redraw after return',stats.draw===1);check('single frame restored',frames.size===1);check('timestamps reset',state().lastTime===0&&state().lastDraw===0);check('paused motion retained',state().playing===false);fire('pageshow',true);check('no duplicate frame',frames.size===1);fire('pagehide',true);fire('pageshow',true);check('second return retained recording',stats.revoke===0&&frames.size===1);fire('pagehide',false);check('terminal cleanup',state().closed&&stats.dispose===1&&frames.size===0&&stats.revoke===1&&state().localAudioUrl===null);check('voice stopped every hide',stats.stop===3);fire('pageshow',true);check('closed page cannot restart',frames.size===0);return results
}
if(typeof module!=='undefined')module.exports={exercise};
