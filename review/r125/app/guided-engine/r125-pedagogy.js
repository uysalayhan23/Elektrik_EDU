'use strict';
(function(root){
const plans=Object.freeze(Object.fromEntries([
 ['1-1','top',null,'Ölçüm tezgâhında kaynak, yük ve sayaç kanallarını birlikte incele.'],
 ['2-1','top',null,'Güç W, biriken enerji Wh veya kWh; göstergedeki birimlere dikkat et.'],
 ['3-1','iso','iso','Örnek sayaç gövdesini ve LCD’yi incele. Uç numaraları gerçek bağlantı planı değildir.'],
 ['4-1','top',null,'P × t hesabını ve sanal endeks farkını karşılaştır.'],
 ['5-1','top',null,'Sanal hazırlık, besleme ve yük anahtarlarını gözlemle.'],
 ['6-1','iso','macro','Altı ondalıklı sanal endeks ile yuvarlanan örnek LCD arasındaki farkı incele.'],
 ['6-2','iso','macro','Son endeks azalırsa aynı sayaç oturumu varsayımını yeniden değerlendir.'],
 ['7-1','top',null,'Sabit güç ve kapalı yük aralıklarını ayrı ayrı karşılaştır.'],
 ['7-2','top',null,'Ayrı hesap senaryosu ana deneyin kayıtlarını değiştirmez.'],
 ['8-1','iso','top','Wh, kWh, MWh ve GWh birimlerini sayaç ekranındaki kWh ile ilişkilendir.'],
 ['8-2','top',null,'Enerji miktarı tek başına fatura tutarını belirlemez.']
].map(([k,view,reference,note])=>['tee-4-7-'+k,Object.freeze({view,reference,note})])));
function focus(id){return typeof id==='string'&&Object.hasOwn(plans,id)?plans[id]:null}
function validRecovery(p){return !!p&&typeof p==='object'&&!Array.isArray(p)&&Object.keys(p).length===3&&['energy','minutes','load1'].every(k=>Object.hasOwn(p,k))&&((p.minutes===0&&p.energy===0&&p.load1===true)||(p.minutes===10&&p.energy===.001&&p.load1===false))}
function recovery(s){if(s?.lesson!=='edu9-tee-4-7'||!['guidance','experiment'].includes(s.stage)||!Array.isArray(s.partial))return null;if(s.partial.length===0)return {energy:0,minutes:0,load1:true};if(s.stage==='experiment'&&s.partial.length===1){const a=s.partial[0]?.after;if(a?.minutes===10&&Number.isFinite(a.energy)&&Math.abs(a.energy-.001)<1e-10&&a.load1===true&&a.enabled===true)return {energy:.001,minutes:10,load1:false}}return null}
root.EDU_R125_PEDAGOGY=Object.freeze({focus,validRecovery,recovery,ids:Object.freeze(Object.keys(plans))});
})(typeof window==='object'?window:globalThis);
