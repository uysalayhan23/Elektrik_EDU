'use strict';
(function(root){
const stages=Object.freeze(['goal','narration','visual','guidance','prediction','experiment','reason','assessment','competence']);
const titles=Object.freeze(['Öğrenme hedefi','Öğretmen anlatımı','3B gözlem','Adım adım hazırlık','Tahmin','Sanal deney','Neden-sonuç','Ölçme ve değerlendirme','Kazanımı yeni durumda kullan']);
const copy=x=>JSON.parse(JSON.stringify(x));
function plain(v){return !!v&&typeof v==='object'&&!Array.isArray(v)&&(Object.getPrototypeOf(v)===Object.prototype||Object.getPrototypeOf(v)===null)}
function safe(v,depth=0){if(depth>8)return false;if(v===null||typeof v==='boolean'||typeof v==='string'&&v.length<=8192||typeof v==='number'&&Number.isFinite(v))return true;if(Array.isArray(v))return v.length<=128&&v.every(x=>safe(x,depth+1));return plain(v)&&Object.keys(v).length<=64&&Object.keys(v).every(k=>!['__proto__','prototype','constructor'].includes(k)&&safe(v[k],depth+1))}
function create(spec,options={}){
 if(!spec||typeof spec.id!=='string'||!/^[a-z0-9-]{1,100}$/.test(spec.id)||typeof spec.revision!=='string'||!spec.revision||!stages.every(k=>typeof spec.rules?.[k]==='function'))throw Error('Rehberli ders tanımı geçersiz.');
 if(spec.storageScope!==undefined&&(typeof spec.storageScope!=='string'||!/^[a-z0-9-]{1,100}$/.test(spec.storageScope)))throw Error('Rehberli kayıt kapsamı geçersiz.');
 const storage=options.storage||null,key='Elektrik_EDU:guided-engine:v1:'+spec.id+(spec.storageScope?':'+spec.storageScope:'');let journal=[],stage=0,partial=[],raw=null,persistent=!!storage,notice='Oturum içi çalışma.',listeners=new Set(),busy=false;
 function view(){return {lesson:spec.id,revision:spec.revision,index:stage,stage:stages[stage]||null,complete:stage===stages.length,completed:stages.slice(0,stage),partial:copy(partial),events:copy(journal),notice}}
 function reduce(event){if(stage>=stages.length||!plain(event)||Object.keys(event).length!==2||event.stage!==stages[stage]||!Object.prototype.hasOwnProperty.call(event,'data')||!safe(event.data)||journal.length>=128)return false;
 const data=copy(event.data),result=spec.rules[event.stage](data,copy(partial),copy(journal));
 if(!result||typeof result.complete!=='boolean')return false;
 journal.push({stage:event.stage,data});if(result.complete){stage++;partial=[]}else partial.push(data);return true}
 function notify(){for(const f of Array.from(listeners))try{f(view())}catch{}}
 function save(){if(!persistent)return;try{if(storage.getItem(key)!==raw)throw Error('conflict');const next=JSON.stringify({schema:1,lesson:spec.id,revision:spec.revision,events:journal});storage.setItem(key,next);raw=next;notice='Rehberli ilerleme kaydedildi.'}catch{persistent=false;notice='Kayıt engelli veya başka oturumda değişmiş; önceki veri korunuyor.'}}
 if(persistent)try{raw=storage.getItem(key);if(raw!==null){if(raw.length>200000)throw Error('size');const x=JSON.parse(raw);if(x.schema!==1||x.lesson!==spec.id||x.revision!==spec.revision||!Array.isArray(x.events)||x.events.length>128)throw Error('identity');for(const e of x.events)if(!reduce(e))throw Error('replay');notice='Doğrulanmış rehberli ilerleme geri açıldı.'}else notice='Rehberli ilerleme için yerel kayıt hazır.'}catch{journal=[];stage=0;partial=[];persistent=false;notice='Eski veya geçersiz kayıt korunuyor; bu oturum ayrı ilerler.'}
 function submit(kind,data){if(busy)return false;busy=true;try{if(!reduce({stage:kind,data}))return false;save();notify();return true}catch{return false}finally{busy=false}}
 return Object.freeze({state:view,submit,subscribe(f){if(typeof f!=='function')throw Error('listener');listeners.add(f);f(view());return()=>listeners.delete(f)}});
}
root.EDU_GUIDED_ENGINE=Object.freeze({stages,titles,create});
})(typeof window==='object'?window:globalThis);
