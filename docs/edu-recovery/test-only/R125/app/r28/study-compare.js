'use strict';
window.EDU_R28_STUDY_COMPARE=(function(){
 const fmt=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3});
 const labels={bolt:'Cıvata/somun',sheet:'Sac',wood:'Ahşap',hexsocket:'Alyan',hex:'Dış altıgen',ph:'PH',pz:'PZ',slot:'Düz',torx:'Torx'};
 const completed=r=>!!r&&typeof r.pitch==='number'&&Number.isFinite(r.pitch)&&r.pitch>0&&typeof r.target==='number'&&Number.isFinite(r.target)&&r.target>0&&typeof r.turns==='number'&&Number.isFinite(r.turns)&&r.turns>0&&r.turns===r.target/r.pitch;
 function compare(a,b){
  if(!a||!b)return {error:'İki tamamlanmış deney seç.'};
  if(!completed(a)||!completed(b))return {error:'Yalnız geçerli, tamamlanmış ideal deney kayıtları karşılaştırılabilir.'};
  if(['type','material','head','tool','target'].some(k=>a[k]!==b[k]))return {error:'Adımı tek başına incelemek için vida ailesi, bağlantı ailesi, baş, takım ve hedef aynı olmalı.'};
  if(a.pitch===b.pitch)return {error:'Farklı iki vida adımı seç.'};
  const fast=a.pitch>b.pitch?a:b,slow=fast===a?b:a;
  return {a,b,delta:Math.abs(a.turns-b.turns),reduction:100*(1-fast.turns/slow.turns),fast:fast.pitch,target:a.target};
 }
 // Turkish decimal input must work the same way in offline browsers.
 function parsePrediction(raw){if(typeof raw!=='string')return NaN;const s=raw.trim();if(!/^\d+(?:[,.]\d+)?$/.test(s))return NaN;return Number(s.replace(',','.'))}
 function plan(M,pitch,target,prediction){
  if(!M.pitches.includes(pitch)||!M.targets.includes(target)||typeof prediction!=='number'||!Number.isFinite(prediction)||prediction<0||prediction>20)return null;
  return {pitch,target,prediction};
 }
 function match(p,r){return !!p&&completed(r)&&r.type==='bolt'&&r.material==='bolt'&&r.head==='hexsocket'&&r.tool==='hexsocket'&&r.pitch===p.pitch&&r.target===p.target}
 function attach({M,P,prepare,teacher}){
  const $=id=>document.getElementById(id),el=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
  let data=[],identity='',pending=null,baseline=0,selected=null,renderers=[],visible=false,suspended=false,closed=false;
  const A=$('compareRecordA'),B=$('compareRecordB'),status=$('compareFeedback'),visual=$('compareVisual');
  if(!A||!B||!status||!visual)return null;
  function state(r){return {...M.initial(),type:r.type,material:r.material,head:r.head,tool:r.tool,pitch:r.pitch,target:r.target,turns:r.turns,cut:$('compareCut').checked,exploded:false,light:true,flags:Array(6).fill(false)}}
  function hide(){visible=false;visual.hidden=true}
  function selectedPair(){const a=A.value===''?null:data[Number(A.value)],b=B.value===''?null:data[Number(B.value)];return compare(a,b)}
  function draw(){
   if(suspended||closed||!visible||!selected)return;
   const view={...P.presets[$('compareView').value],distance:7.4};
   for(let i=0;i<2;i++){
    const record=i?selected.b:selected.a,canvas=$('compareCanvas'+i),stat=$('compareStatus'+i);
    $('compareTitle'+i).textContent=(i?'B':'A')+' · '+fmt(record.pitch)+' mm adım · '+fmt(record.turns)+' tur';
    try{if(!renderers[i])renderers[i]=P.create(canvas,t=>{if(!suspended&&!closed)stat.textContent=t},M.geometry,()=>({target:2.3}));const frame=renderers[i]?.draw(state(record),view);stat.textContent=frame?'Kayıtlı ideal son konum · ortak kamera ve ölçek.':'3D erişilemiyor; sayısal karşılaştırma kullanılabilir.'}catch(e){stat.textContent='3D karşılaştırma açılamadı; sayısal sonuç korunuyor.'}
   }
  }
  function update(){
   const r=selectedPair();selected=r.error?null:r;$('compareShow').disabled=!!r.error;$('compareResults').hidden=!!r.error;
   if(r.error){status.textContent=r.error;hide();return}
   for(const [i,v] of [r.a,r.b].entries()){$('compareValue'+i).textContent=fmt(v.pitch)+' mm adım → '+fmt(v.turns)+' tur';$('compareBar'+i).value=v.turns}
   status.textContent='Aynı '+fmt(r.target)+' mm ilerlemede '+fmt(r.fast)+' mm adımlı vida '+fmt(r.delta)+' tur daha az döndü (%'+fmt(r.reduction)+' daha az tur). Tek başlangıçlı ideal modelde n = x / p. Bu sonuç tork, dayanım veya gerçek malzeme uygunluğu anlamına gelmez.';
   if(visible)draw()
  }
  function refresh(records){
   const key=JSON.stringify(records);if(key===identity)return;
   const appended=records.length>=data.length&&data.every((r,i)=>JSON.stringify(r)===JSON.stringify(records[i]));
   if(!appended){A.value=B.value='';hide();if(pending){pending=null;$('inquiryFeedback').textContent='Deney kayıtları değişti; yeni bir tahmin hazırlayabilirsin.'}baseline=0}
   identity=key;data=records.slice();
   for(const select of [A,B]){const prior=select.value;select.replaceChildren();const empty=el('option','Deney seç');empty.value='';select.append(empty);data.forEach((r,i)=>{const o=el('option',(i+1)+'. '+labels[r.type]+' / '+labels[r.head]+' · '+fmt(r.pitch)+' mm · hedef '+fmt(r.target)+' mm'+(completed(r)?'':' · Eski, tamamlanmamış kayıt'));o.value=String(i);o.disabled=!completed(r);select.append(o)});select.value=prior!==''&&data[Number(prior)]?prior:''}
   if(pending){const found=data.slice(baseline).find(r=>match(pending,r));if(found){const difference=pending.prediction-found.turns,error=Math.abs(difference);$('inquiryFeedback').textContent='Tahminin '+fmt(pending.prediction)+' tur; kayıtlı deney '+fmt(found.turns)+' tur. '+(error<.001?'Tahminin ideal sonuçla örtüşüyor.':'Tahminin '+fmt(error)+' tur '+(difference>0?'fazla':'eksik')+'.')+' İdeal hesap: '+fmt(found.target)+' mm ÷ '+fmt(found.pitch)+' mm/tur = '+fmt(found.turns)+' tur. Bu sonuç gerçek tork veya montaj güvenliği hesabı değildir.';pending=null}}
   update()
  }
  A.onchange=B.onchange=update;
  $('compareShow').onclick=()=>{if(suspended||closed||!selected)return;visible=true;visual.hidden=false;draw()};
  $('compareHide').onclick=hide;
  $('compareCut').onchange=draw;$('compareView').onchange=draw;
  $('inquiryPrepare').onclick=()=>{if(suspended||closed)return;const raw=$('inquiryPrediction').value.trim(),p=plan(M,Number($('inquiryPitch').value),Number($('inquiryTarget').value),parsePrediction(raw));if(!p){$('inquiryFeedback').textContent='Önce 0–20 arasında bir tur tahmini yaz (örneğin 1,5).';return}if(!prepare(p)){$('inquiryFeedback').textContent='Önce mevcut deneyi durdur ve başlangıç konumuna dön; hareketli deney değiştirilmedi.';return}pending=p;baseline=data.length;$('inquiryFeedback').textContent='Tahminin bu oturum için alındı. Deney ayarlandı; altı hazırlık kontrolünü kendin değerlendir, ilerlet ve tamamlanınca Deney kaydet düğmesini kullan.'};
  $('inquiryTeacher').onclick=()=>{if(!suspended&&!closed)teacher(6)};
  $('compareTeacher').onclick=()=>{if(!suspended&&!closed)teacher(7)};
  window.addEventListener('resize',draw);window.addEventListener('pagehide',e=>{suspended=true;if(!e.persisted&&!closed){closed=true;const old=renderers;renderers=[];for(const r of old)r?.dispose()}});window.addEventListener('pageshow',e=>{if(e.persisted&&!closed){suspended=false;draw()}});
  return {refresh,reset(){pending=null;baseline=0;identity='';data=[];A.value=B.value='';A.replaceChildren();B.replaceChildren();hide();update();$('inquiryFeedback').textContent='Yeni çalışma defteri açıldı; tahminler oturumluk tutulur.'}};
 }
 return {compare,plan,match,parsePrediction,attach};
})();
