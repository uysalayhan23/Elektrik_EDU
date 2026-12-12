'use strict';
window.EDU_FIRST_EXPERIMENT=(()=>{
const fields=[['blocked','Geçiş yolu',false,'Açık','Engelli'],['light','Aydınlatma',true,'Açık','Kapalı'],['air','Havalandırma',true,'Çalışıyor','Kapalı'],['tools','Araç düzeni',true,'Düzenli','Dağınık'],['supervisor','Öğretmen denetimi',true,'Var','Yok']];
function conditions(s){return fields.map(([key,title,expected,good,bad])=>({key,title,ok:s[key]===expected,label:s[key]===expected?good:bad}))}
function initial(s){return {before:Object.fromEntries(fields.map(([k])=>[k,s[k]])),prediction:null,observed:false,reason:null}}
function compare(e,s){const changed=fields.filter(([k])=>e.before[k]!==s[k]).map(([k])=>k);return {before:conditions(e.before),after:conditions(s),changed,controlled:e.before.blocked===true&&s.blocked===false&&changed.length===1&&changed[0]==='blocked'}}
function complete(e,s){return !!e&&e.prediction!==null&&e.observed&&e.reason===0&&compare(e,s).controlled}
return {conditions,initial,compare,complete};
})();