'use strict';
(function(){
function plan(parts,records,scope,selected){if(scope==='all')return parts.map((_,i)=>i);if(scope==='selected'){if(!Number.isInteger(selected)||selected<0||selected>=parts.length)throw Error('Paragraf seçimi geçersiz.');return [selected]}if(scope!=='missing')throw Error('Üretim kapsamı geçersiz.');return parts.flatMap((p,i)=>records.get(p.id)?.text===p.text?[]:[i])}
function merge(parts,existing,generated){const result=new Map();for(const p of parts){const a=generated.get(p.id),b=existing.get(p.id),r=a?.text===p.text?a:b?.text===p.text?b:null;if(r)result.set(p.id,r)}return result}
function key(p){return [p.voiceKey,p.modelPath,p.steps,p.cfgScale,p.speed,p.speakerId].join(':')}
window.EDU_VOICE_UPDATE={plan,merge,key};
})();