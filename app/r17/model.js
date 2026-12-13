'use strict';
(function(){
const D=window.EDU_R17,M=window.EDU_R16_MODEL,C=window.EDU_CGI;
function initial(){return {scenario:0,stage:'idle',power:false,checked:false,battery:true,screen:true,system:false,safe:false,isolated:false,prepared:false,configured:false,fixture:false,motor:false,elapsed:0,windows:[],result:null,memory:null,records:[],serial:0,message:'Cihazı ve sanal çalışma koşullarını hazırlayabiliriz.'}}
function config(s){return D.scenarios[s.scenario]}
function frame(s){const q=config(s),T=1,stage=s.stage,elapsed=s.elapsed,second=elapsed>=T&&stage!=='complete',time=stage==='complete'?T:second?elapsed-T:Math.min(T,elapsed),base={...M.initial(),...q,T,scene:'lab',cut:false,phase:.37,time:0};const f=M.rates(base).frequency;return {...base,phase:second||stage==='complete'?(.37+f*T)%1:.37,time:Math.max(0,Math.min(T,time)),rpm:s.motor?q.rpm:0,aligned:s.motor&&s.fixture&&q.aligned}}
function reading(s){return s.result}
function fail(s,msg){return {...s,message:msg}}
function snapshot(s){const q=config(s),a=s.windows[0],b=s.windows[1],delta=b.rpm-q.rpm;return {id:s.serial,scenario:q.id,name:q.name,method:q.mode,reference:q.rpm,marks:q.mode==='contact'?1:q.marks,ppr:q.ppr,T:1,N1:a.N,N2:b.N,rpm:b.rpm,step:b.step,delta,percent:q.rpm?100*delta/q.rpm:null,stable:Math.abs(a.rpm-b.rpm)<=b.step+1e-8,diagnosis:q.ppr!==(q.mode==='contact'?1:q.marks)?'Yanlış darbe/tur':q.slip?'Temsilî kayma':'İdeal model koşulları'}}
function allowed(s,a){const st=s.stage;switch(a){case 'scenario':return st==='idle'&&!s.power&&!s.prepared||st==='closed';case 'battery':case 'screen':return st==='idle'&&!s.checked;case 'power':return st==='idle'&&!s.power;case 'check':return st==='idle'&&s.power&&s.battery&&s.screen;case 'system':return st==='idle'&&s.checked;case 'safe':return st==='idle'&&s.system;case 'isolate':return (st==='idle'&&s.safe||st==='stopped')&&!s.motor;case 'prepare':return st==='idle'&&s.isolated&&s.checked;case 'configure':return st==='idle'&&s.prepared;case 'fixture':return st==='idle'&&s.configured;case 'start':return st==='idle'&&s.fixture&&s.safe&&s.isolated&&s.power;case 'measure':return st==='running'&&s.motor&&s.power;case 'advance':return st==='measuring';case 'interrupt':return st==='measuring';case 'memory':return st==='complete'&&!!s.result;case 'record':return !!s.result&&!s.records.some(r=>r.id===s.result.id);case 'recordMemory':return !!s.memory&&!s.records.some(r=>r.id===s.memory.id);case 'stop':return ['running','measuring','complete','invalid'].includes(st);case 'off':return st==='stopped'&&s.isolated&&s.power;case 'remove':return st==='stopped'&&s.isolated&&!s.power&&s.prepared;case 'clean':return st==='stopped'&&s.isolated&&!s.power&&!s.prepared;case 'new':return st==='closed';default:return false}}
function action(s,a,v){if(!allowed(s,a))return fail(s,'Bu adım için önce gerekli koşulları tamamlayalım.');const q=config(s);switch(a){
case 'scenario':{if(!Number.isInteger(v)||!D.scenarios[v])return s;return {...initial(),scenario:v,records:s.records,memory:s.memory,serial:s.serial}}
case 'battery':case 'screen':return {...s,[a]:!!v,message:'Sanal cihaz kontrol koşulu değişti.'};
case 'power':return {...s,power:true,message:'Cihaz açık; pil, ekran ve çalışma kontrolü bekleniyor.'};
case 'check':return {...s,checked:true,message:'Sanal pil/ekran/çalışma kontrolü tamamlandı.'};
case 'system':return {...s,system:true,message:'Temsilî motor A tanımlandı.'};
case 'safe':return {...s,safe:true,message:'Sanal kılavuz, yetkili gözetim ve koruyucu kontrolü tamamlandı.'};
case 'isolate':return {...s,isolated:true,message:'Sanal duruş ve izolasyon doğrulandı.'};
case 'prepare':return {...s,prepared:true,message:q.mode==='optical'?'Reflektör güvenli duruşta temsil edildi.':'Uygun başlık güvenli duruşta temsil edildi.'};
case 'configure':return {...s,configured:true,message:q.mode==='optical'?'Optik mod seçildi.':'Mekanik mod seçildi.'};
case 'fixture':return {...s,fixture:true,message:'Sanal korumalı ölçüm düzeneği hazır. Gerçek mesafe/başlık ayarı değildir.'};
case 'start':return {...s,stage:'running',motor:true,isolated:false,elapsed:0,windows:[],result:null,message:'Sanal motor çalışıyor; ölçüm düğmesi bekleniyor.'};
case 'measure':return {...s,stage:'measuring',elapsed:0,windows:[],result:null,serial:s.serial+1,message:'Birinci ölçüm penceresi açık.'};
case 'advance':{if(!Number.isFinite(v)||v<=0)return s;const sum=Math.min(2,s.elapsed+v),nearest=Math.round(sum),elapsed=Math.abs(sum-nearest)<=8*Number.EPSILON*Math.max(1,Math.abs(sum))?nearest:sum,windows=s.windows.slice(),base={...M.initial(),...q,T:1,time:1},f=M.rates(base).frequency;
if(!q.aligned&&q.mode==='optical')return {...s,elapsed,stage:'invalid',windows:[],result:null,message:'Optik sinyal yok. Motor dönüyor olabilir; geçerli RPM yok.'};
for(let i=windows.length;i<Math.floor(elapsed);i++){const p=(base.phase+i*f)%1;windows.push(M.sample({...base,phase:p}));}
if(elapsed>=2){const n={...s,elapsed,windows,stage:'complete'},r=snapshot(n);return r.stable?{...n,result:r,message:r.diagnosis==='İdeal model koşulları'?'İki pencere sanal kararlılık ölçütünü sağladı.':'Kararlı tanı sonucu: '+r.diagnosis+'. Saha kabulü değildir.'}:{...n,stage:'invalid',result:null,message:'Pencereler uyuşmuyor; geçerli kararlı sonuç yok.'}}
return {...s,elapsed,windows,message:windows.length?'İkinci ölçüm penceresi açık.':'Birinci ölçüm penceresi açık.'}}
case 'interrupt':return {...s,stage:'invalid',result:null,message:'Pencere kesildi; tamamlanmamış ölçüm kaydedilemez.'};
case 'memory':return {...s,memory:{...s.result},message:'Hafıza anlık ölçümün ayrı kopyasını saklıyor.'};
case 'record':case 'recordMemory':{const r=a==='recordMemory'?s.memory:s.result;return {...s,records:[...s.records,{...r,origin:a==='recordMemory'?'Hafıza':'Canlı'}],message:'Kayıt eklendi: '+r.name+(a==='recordMemory'?' (hafıza)':' (tamamlanan ölçüm)')}}
case 'stop':return {...s,stage:'stopped',motor:false,isolated:false,result:null,message:'Motor durduruldu. Sökümden önce izolasyonu yeniden doğrula.'};
case 'off':return {...s,power:false,message:'Takometre kapalı; hafıza canlı değer değildir.'};
case 'remove':return {...s,prepared:false,fixture:false,message:'Hazırlık parçası güvenli sanal durumda çıkarıldı.'};
case 'clean':return {...s,stage:'closed',message:'Cihaz ve uç kontrolü tamamlandı. Yeni senaryo seçilebilir.'};
case 'new':return {...initial(),scenario:s.scenario,records:s.records,memory:s.memory,serial:s.serial};
}}
function clearMemory(s){return {...s,memory:null,message:'Hafıza temizlendi; mevcut kayıtlar korunuyor.'}}
function geometry(s){const f=frame(s);if(s.stage==='invalid')f.time=0;if(!s.prepared||!s.motor){f.scene='device';f.cut=false;f.time=0;f.rpm=0;f.aligned=false}return M.geometry(f)}
function create(canvas,status){return C.create(canvas,status,geometry,s=>({target:!s.prepared||!s.motor?1.65:1.6,plane:0,x:4,z:2.5,shadow:true}))}
window.EDU_R17_MODEL={initial,config,frame,reading,allowed,action,clearMemory,geometry,create};
})();
