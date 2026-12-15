'use strict';
(function(root){
const id='edu9-tee-4-7',revision='r125-guided-v1';
const done=Object.freeze({complete:true}),more=Object.freeze({complete:false});
const exact=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.prototype.hasOwnProperty.call(v,k));
const near=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<1e-10;
function definition(ctx,d,M,rich=null){
 if(ctx.topicId!==id||d.id!==id||d.key!=='energy')throw Error('Pilot ders kimliği');
 if(rich&&(rich.topic!==id||rich.version!=='r125-energy-rich-v1'||rich.sentences?.length!==47))throw Error('Zengin anlatım sürümü');
 const parts=(rich?rich.parts:ctx.groups.flat()).map(p=>({id:p.id,text:p.text}));
 if(parts.length!==11||new Set(parts.map(p=>p.id)).size!==11||d.questions.length!==8)throw Error('Özgün pilot içerik değişmiş');
 const base=s=>exact(s,['voltage','resistance','source','main','load1','enabled','connection','energy','minutes','prepared'])&&s.voltage===12&&s.resistance===24&&s.source==='DC'&&s.main===true&&s.connection==='correct'&&s.prepared===true&&typeof s.load1==='boolean'&&typeof s.enabled==='boolean'&&Number.isFinite(s.energy)&&Number.isInteger(s.minutes);
 function stepProof(e,loaded){
  if(!exact(e,['before','after','minutes'])||e.minutes!==10||!base(e.before)||!base(e.after)||!e.before.enabled||!e.after.enabled||e.before.load1!==loaded||e.after.load1!==loaded)return false;
  const s={...M.initial('energy'),...e.before},next=M.step(s,10);
  return e.after.minutes===next.minutes&&near(e.after.energy,next.energy)&&near(M.calc(s).P,loaded?6:0);
 }
 const rules={
 goal:e=>exact(e,['ack'])&&e.ack===true?done:null,
 narration:(e,p)=>exact(e,['id','text','mode'])&&['read','reviewed'].includes(e.mode)&&parts[p.length]?.id===e.id&&parts[p.length]?.text===e.text?(p.length+1===parts.length?done:more):null,
 visual:e=>exact(e,['rendered','observed'])&&e.rendered===true&&e.observed===true?done:null,
 guidance:e=>base(e)&&e.load1===true&&e.enabled===false&&near(e.energy,0)&&e.minutes===0?done:null,
 prediction:e=>exact(e,['choice'])&&[0,1,2].includes(e.choice)?done:null,
 experiment:(e,p)=>{
  if(p.length===0)return stepProof(e,true)&&near(e.before.energy,0)&&e.before.minutes===0&&near(e.after.energy,.001)?more:null;
  return p.length===1&&stepProof(e,false)&&e.before.minutes===p[0].after.minutes&&near(e.before.energy,p[0].after.energy)&&near(e.after.energy,.001)?done:null;
 },
 reason:e=>exact(e,['choice'])&&e.choice===0?done:null,
 assessment:(e,p)=>exact(e,['question','choice'])&&e.question===p.length&&d.questions[e.question]?.[2]===e.choice?(p.length+1===d.questions.length?done:more):null,
 competence:e=>exact(e,['choice'])&&e.choice===1?done:null
 };
 return {id,revision:rich?revision+':'+rich.version:revision,...(rich?{storageScope:rich.version}:{}),rules,parts};
}
function mount({ctx,d,M,readLab,selectPart,renderReady,focus,host,makeShell,subscribePart,currentPart,recoverLab,inspectVisual}){
 const rich=new URLSearchParams(root.location.search).get('narration')==='rich-v1'?root.EDU_R125_RICH:null;
 const spec=definition(ctx,d,M,rich),P=root.EDU_R125_PEDAGOGY;if(spec.parts.some((p,i)=>!P.focus(rich?rich.parts[i].focusId:p.id)))throw Error('Anlatım odağı eksik.');let store=null;try{store=root.localStorage}catch{}
 const engine=root.EDU_GUIDED_ENGINE.create(spec,{storage:store});const doc=host.ownerDocument;
 function node(tag,text){const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n}
 const h=node('h2','Öğretmenle adım adım öğren'),status=node('p'),path=node('ol'),body=node('div'),feedback=node('p');status.setAttribute('role','status');feedback.setAttribute('aria-live','polite');host.append(body);const ui=makeShell();let primary=null,lastNarration=null;const releasePart=subscribePart(id=>{if(!rich&&['narration','visual'].includes(engine.state().stage))ui.focusPart(id)});
 const openPart=p=>rich?ui.focusRichPart(p.id):((selectPart(p.id),ui.focusPart(p.id,true)),true);
 const activePart=()=>rich?ui.currentRichPart():currentPart();
 function button(label,fn,advance=false){const b=node('button',label);b.type='button';b.onclick=fn;body.append(b);if(advance)primary=b;return b}
 function say(t){body.append(node('p',t))}
 function recoveryButton(s){if(!P.recovery(s))return;button('Sanal deneyi güvenli kontrol noktasına döndür',()=>{const plan=P.recovery(engine.state());if(!plan||!recoverLab(plan)){ui.feedback.textContent='Kontrol noktası açılamadı.';return}ui.feedback.textContent='Sanal enerji kapalı. İki hazırlık kontrolünü yeniden değerlendir; geçmiş ölçüm ve cevap kayıtları korunuyor.';focus('controls')})}
 function attempt(stage,e,fail){if(!engine.submit(stage,e)){ui.feedback.textContent=fail||'Bu adımın koşulları henüz sağlanmadı.';return false}ui.feedback.textContent='';return true}
 function options(prompt,opts,action){say(prompt);opts.forEach((t,i)=>button(t,()=>action(i)))}
 function paint(s){primary=null;body.replaceChildren();
 switch(s.stage){
 case 'goal':say(d.goal);say('Bu ders sonunda gücü enerjiden ayıracak, sayaç farkını hesaplayacak ve kapalı yükü yorumlayacaksın.');button('Hazırım, anlatıma geçelim',()=>attempt('goal',{ack:true}),true);break;
 case 'narration':{const p=spec.parts[s.partial.length];if(lastNarration!==p.id){lastNarration=p.id;openPart(p)}say((s.partial.length+1)+' / '+spec.parts.length+' · Öğretmen anlatımını ve ilgili sahneyi incele.');button(rich?'Bu anlatım bölümünü ve ilgili sahneyi aç':'Özgün öğretmen anlatımını ve ilgili sahneyi aç',()=>{openPart(p);if(!rich)focus('cue')});button('Bu paragrafı okudum / dinleyerek inceledim',()=>{if(activePart()!==p.id){ui.feedback.textContent='Önce bu adımın anlatım paragrafına dön. Diğer paragrafı tamamlandı saymıyoruz.';return}attempt('narration',{...p,mode:'reviewed'})},true);say('İlerleme kişisel inceleme beyanıdır; doğal ses kalitesi kabulü değildir.');break}
 case 'visual':say('Sanal tezgâhı, sayaç göstergesini ve işlevsel bağlantıyı incele. 3B görüntü açılamazsa bu kontrol geçilmez.');button('Tezgâhı ve sayaç LCD’sini incele',inspectVisual);button('Görüntüyü inceledim',()=>attempt('visual',{rendered:renderReady(),observed:true},'3B çizim henüz doğrulanmadı.'),true);break;
 case 'guidance':say('Yeni sanal deney: DC, 12 V, 24 Ω, ana besleme ve yük 1 kapalı devre konumunda, enerji henüz kapalı, iki sanal hazırlık kontrolü işaretli. Endeks 100 kWh, süre 0.');button('Tezgâhı hazırlamaya git',()=>focus('controls'));recoveryButton(s);button('Hazırlığı kontrol et',()=>attempt('guidance',readLab(),'Bu koşulları gerçek sanal tezgâhta ayarla.'),true);break;
 case 'prediction':options('6 W yük 10 dakika çalışırsa endeks nasıl değişir?',['1 Wh artar','10 Wh artar','Değişmez'],i=>attempt('prediction',{choice:i}));break;
 case 'experiment':say(s.partial.length===0?'Enerjiyi ver. Yük 1 açık devre değil, kapalı devre konumundayken +10 sanal dakika uygula.':'S2 yük 1 işaretini kaldır (açık devre). Enerji açık göstergesi korunurken +10 sanal dakika uygula.');say('Sadece gerçek tezgâh zaman adımı kabul edilir. Başka ölçümler geçmiş kayıtları değiştirmez.');button('Deneye git',()=>focus('controls'));recoveryButton(s);if(s.partial.length) say('İlk gözlem: 100,000000 → 100,001000 kWh (1 Wh). İkinci 10 dakikada endeksin sabit kalmasını gözlemle.');break;
 case 'reason':{const pred=s.events.find(e=>e.stage==='prediction')?.data.choice;say('Gözlem 1: 100,000000 → 100,001000 kWh. Gözlem 2: 100,001000 → 100,001000 kWh. Ölçüm: 6 W × 10/60 saat = 1 Wh. Yük açık devre olduğunda P=0 ve ikinci 10 dakikada enerji artmaz. İlk tahminin '+(pred===0?'ölçümle uyuştu.':'ölçümle uyuşmadı; sonucu inceleyelim.'));options('İkinci aralıkta enerji niçin artmadı?',['Güç sıfır olduğu için E=P×t sıfırdır.','Sayaç her zaman kendini sıfırlar.','Zaman ilerlemedi.'],i=>attempt('reason',{choice:i},'Güç ile süre ilişkisini yeniden düşün.'));break}
 case 'assessment':{const i=s.partial.length,q=d.questions[i];options((i+1)+' / '+d.questions.length+' · '+q[0],q[1],choice=>attempt('assessment',{question:i,choice},q[3]));break}
 case 'competence':options('Yeni durum: 18 V DC, 24 Ω omik yük, 10 dakika. İdeal güç 13,5 W. Tüketim kaç Wh?',['13,5 Wh','2,25 Wh','135 Wh'],i=>attempt('competence',{choice:i},'13,5 W × 10/60 saat işlemini yap.'));break;
 default:say('Dokuz sanal eğitim adımını tamamladın. Bu kişisel öğrenme kaydıdır; gerçek çalışma izni, mesleki sertifika veya ürün yayın kabulü değildir.');break
 }ui.update(s,primary)}
 engine.subscribe(paint);return {engine,releasePart,observeStep(before,after,minutes){if(engine.state().stage==='experiment')attempt('experiment',{before,after,minutes},'Kontrollü deney koşulları uyuşmadı. Önceki geçerli gözlem korunuyor.')}};
}
root.EDU_R125_GUIDED_PILOT=Object.freeze({definition,mount});
})(typeof window==='object'?window:globalThis);
