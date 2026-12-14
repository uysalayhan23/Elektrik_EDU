'use strict';
(function(){
const L=window.EDU_R14,M=window.EDU_R14_MODEL,$=id=>document.getElementById(id),el=(tag,t)=>{const e=document.createElement(tag);if(t!==undefined)e.textContent=t;return e},fmt=(v,n=2)=>Number(v).toLocaleString('tr-TR',{minimumFractionDigits:n,maximumFractionDigits:n}),mm=v=>fmt(v/100)+' mm',synth=window.speechSynthesis;
let s=M.initial(),rows=[{},{},{}],example=56,sectionI=0,scene='example',reveal=true,guessKey=null,cam={yaw:0,pitch:.12,distance:12},renderer=null,raf=0,cue=0,epoch=0,u=null,phase='idle',closed=false,answers=new Map();
function stopMotion(){cancelAnimationFrame(raf);raf=0}
function voiceButtons(){$('speak').disabled=phase==='playing';$('pause').disabled=phase!=='playing';$('resume').disabled=phase!=='paused';$('stop').disabled=phase==='idle'}
function cancel(msg){window.EDU_GUIDED_AUDIO.stop();epoch++;if(u&&synth)try{synth.cancel()}catch{};u=null;phase='idle';voiceButtons();if(msg)$('voiceStatus').textContent=msg}
function manual(){stopMotion();cancel('Serbest deney ve inceleme.')}
function setScene(v){if(v!==scene){cam=v==='section'?{yaw:0,pitch:.85,distance:7}:{yaw:0,pitch:.12,distance:12};for(const k of ['yaw','pitch','distance'])$(k).value=String(cam[k])}scene=v;$('sceneMode').value=v}
function state(){return scene==='example'?{...s,steps:example,present:false,locked:false,zero:0,scene}: scene==='section'?{...s,i:sectionI,scene}:{...s,scene}}
function draw(){renderer?.draw(state(),cam,0)}
function scale(r){
 const c=$('scale'),ctx=c.getContext('2d');if(!ctx)return;c.width=1000;c.height=200;ctx.fillStyle='#dce5e9';ctx.fillRect(0,0,1000,200);ctx.strokeStyle='#29434f';ctx.fillStyle='#29434f';ctx.font='23px system-ui';ctx.textAlign='center';
 if(r.raw<0){ctx.fillText('Negatif sıfır sapması: '+mm(r.raw),500,100);return}
 const lo=Math.max(0,Math.floor(r.main/100)-2),x=v=>35+(v-lo*100)*1.6,edge=x(r.raw);
 ctx.beginPath();ctx.moveTo(20,96);ctx.lineTo(edge,96);ctx.stroke();
 for(let i=lo*100;i<=r.main;i+=50){const xx=x(i),yy=i%100===0?52:137;ctx.beginPath();ctx.moveTo(xx,96);ctx.lineTo(xx,yy);ctx.stroke();if(i%100===0)ctx.fillText(String(i/100),xx,43)}
 ctx.fillStyle='#a5b8c4';ctx.fillRect(edge,8,1000-edge,184);ctx.strokeStyle='#29434f';for(let j=-4;j<=4;j++){const k=(r.division+j+50)%50,y=96-j*20;ctx.beginPath();ctx.moveTo(edge,y);ctx.lineTo(edge+75,y);ctx.stroke();ctx.fillStyle='#29434f';ctx.fillText(String(k),edge+105,y+7)}
 if(reveal){ctx.strokeStyle='#197d5d';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(edge-12,96);ctx.lineTo(edge+75,96);ctx.stroke();ctx.lineWidth=1}
}
function table(){
 const body=$('rows');body.replaceChildren();for(const [i,w] of L.samples.entries()){const row=rows[i],r=M.compare(row),tr=el('tr');tr.append(el('th',w.name));for(const k of ['coat','bare']){const v=row[k],td=el('td',v?mm(v.value):'—');if(v)td.title='Gösterge '+mm(v.raw)+'; sıfır sapması '+mm(v.zero);tr.append(td)}tr.append(el('td',r?mm(r.diff):'—'),el('td',r?r.thickness===null?'Kontrol gerekli':fmt(r.thickness,3)+' mm / '+fmt(r.microns,0)+' µm':'—'),el('td',r?fmt(r.area,4)+' mm²':'—'));body.append(tr)}
 $('progress').textContent=rows.reduce((n,r)=>n+Number(!!r.coat)+Number(!!r.bare),0)+' / 6 ölçüm kaydedildi.';
}
function readingKey(){return scene==='example'?JSON.stringify([scene,example]):scene==='practice'?JSON.stringify([scene,s.i,s.coated,s.present,s.steps,s.zero,s.verified]):null}
function update(refreshTable=true){
 if(reveal||scene==='section'||guessKey!==readingKey()){$('guessFeedback').textContent='';guessKey=null;}
 $('sceneMode').value=scene;$('view').value=s.view;$('sample').value=String(s.i);$('coated').checked=s.coated;$('coated').disabled=s.locked||!rows.every(r=>r.coat);$('safe').checked=s.safe;$('clean').checked=s.clean;$('aligned').checked=s.aligned;$('zero').value=String(s.zero);$('zeroOut').textContent=mm(s.zero);$('gap').value=String(s.steps);$('gapOut').textContent=reveal?mm(s.steps):'Gizli';$('example').value=String(example);
 $('exampleControls').hidden=scene!=='example';$('practiceControls').hidden=scene!=='practice';$('sectionControls').hidden=scene!=='section';$('view').disabled=scene==='section';$('scalePanel').hidden=scene==='section';
 $('wireName').textContent=L.samples[s.i].name+(s.coated?' — emayeli':' — çıplak');$('sectionName').textContent=L.samples[sectionI].name+' · Sol emayeli, sağ çıplak. Büyütme her ikisinde aynı.';
 for(const id of ['sample','safe','clean','aligned','zero','gap','close','insert','zeroCheck','plus','minus','ratchet','animate'])$(id).disabled=s.locked;
 $('sectionSample').value=String(sectionI);$('lock').textContent=s.locked?'Kilidi aç':'Konumu kilitle';$('record').disabled=!canRecordPractice();
 $('status').textContent=(!s.safe?'Güvenli ortam kontrolü gerekli. ':!s.clean?'Yüzey temizliği gerekli. ':!s.aligned?'Tel merkezde ve dik değil; kayıt yapılamaz. ':'')+(s.verified===null?'Sıfır kontrolü yapılmadı. ':'Kapalı yüzeyde kaydedilen sıfır sapması '+mm(s.verified)+'. ')+(s.present?s.steps===s.size?'İdeal temas; cırcır ek adımı '+s.clicks+'.':'Tel ile mil arasında boşluk var.':'Numune çıkarılmış.');
 $('stripHint').textContent=rows.every(r=>r.coat)?'Üç emayeli ölçüm kaydedildi. Emayesiz seçeneği açıldı.':'Önce üç emayeli ölçümü kaydedelim; sonra emayesiz ölçüme geçebiliriz.';
 const r=scene==='example'?M.read({...s,steps:example,zero:0,verified:0}):M.read(s);
 $('reading').textContent=reveal?(r.raw<0?'Negatif gösterge sapması '+mm(r.raw):'Kovan '+mm(r.main)+' + '+r.division+' × 0,01 mm = '+mm(r.raw)):'Kovanı ve tamburu okuyup sonucunu kendin bul.';
 $('correction').textContent=reveal&&scene==='practice'?(r.corrected===null?'Düzeltilmiş değer için kapalı yüzeyde sıfır kontrolü yap.':'Düzeltilmiş gösterge: '+mm(r.raw)+' − ('+mm(s.verified)+') = '+mm(r.corrected)):'';
 $('reveal').textContent=reveal?'Yanıtı gizle':'Yanıtı göster';$('guess').disabled=reveal||scene==='section';$('checkGuess').disabled=reveal||scene==='section';$('reveal').disabled=scene==='section';scale(r);draw();if(refreshTable)table();
}
function act(fn){manual();s=fn(s);setScene('practice');update()}
$('sceneMode').onchange=()=>{manual();setScene($('sceneMode').value);update()};
$('view').onchange=()=>{s.view=$('view').value;update(false)};
$('example').oninput=()=>{manual();example=Number($('example').value);setScene('example');update(false)};
for(const [id,v] of [['ex1',56],['ex2',957],['carry',49],['carryNext',50]])$(id).onclick=()=>{manual();example=v;setScene('example');update(false)};
$('reveal').onclick=()=>{if(scene==='section')return;reveal=!reveal;$('guessFeedback').textContent='';update(false)};
$('guess').oninput=()=>{$('guessFeedback').textContent='';guessKey=null};
$('checkGuess').onclick=()=>{if(reveal||scene==='section')return;guessKey=readingKey();const v=Number($('guess').value.trim().replace(',','.')),r=scene==='example'?example:M.read(s).raw;$('guessFeedback').textContent=!$('guess').value.trim()||!Number.isFinite(v)?'Milimetre cinsinden bir sayı yaz.':Math.abs(v*100-r)<.00001?'Evet, gösterge değerini doğru okudun.':'Son görünen yarım milimetre çizgisini ve tambur bölmesini tekrar kontrol edebiliriz.'};
$('sample').onchange=()=>act(v=>M.select(v,Number($('sample').value),v.coated));
$('sectionSample').onchange=()=>{manual();sectionI=Number($('sectionSample').value);setScene('section');update()};
$('coated').onchange=()=>act(v=>!$('coated').checked&&!rows.every(r=>r.coat)?v:M.select(v,v.i,$('coated').checked));
for(const k of ['safe','clean','aligned'])$(k).onchange=()=>act(v=>({...v,[k]:$(k).checked,verified:k==='aligned'?v.verified:null,clicks:0}));
$('zero').oninput=()=>act(v=>({...v,zero:Number($('zero').value),verified:null}));
$('close').onclick=()=>act(M.close);$('zeroCheck').onclick=()=>act(M.zeroCheck);$('insert').onclick=()=>act(M.insert);
$('gap').oninput=()=>act(v=>M.move(v,Number($('gap').value)-v.steps));
$('plus').onclick=()=>act(v=>M.move(v,1));$('minus').onclick=()=>act(v=>M.move(v,-1));$('ratchet').onclick=()=>act(v=>M.move(v,-10,true));
function canRecordPractice(){return scene==='practice'&&M.eligible(s)&&(s.coated||rows.every(r=>r.coat))}
$('lock').onclick=()=>act(v=>({...v,locked:!v.locked}));$('record').onclick=()=>{if(!canRecordPractice())return;const old=rows;rows=M.record(s,rows);$('recordMessage').textContent=old===rows?'Kayıt koşulları henüz sağlanmadı.':L.samples[s.i].name+' ölçümü kaydedildi.';update()};
$('reset').onclick=()=>{manual();s=M.initial();sectionI=0;rows=[{},{},{}];$('recordMessage').textContent='Sanal deney baştan başlatıldı.';update()};
$('animate').onclick=()=>{manual();if(s.locked||!s.safe||!s.present)return;const start=s.steps,end=s.size,t0=performance.now(),duration=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?0:1800;let last=-Infinity;function tick(t){if(closed||s.locked)return;const p=duration?Math.min(1,(t-t0)/duration):1;if(t-last>=42||p===1){s=M.move(s,Math.round(start+(end-start)*p)-s.steps);update(false);last=t}if(p<1)raf=requestAnimationFrame(tick);else raf=0}raf=requestAnimationFrame(tick)};
$('pauseMotion').onclick=stopMotion;
for(const k of ['yaw','pitch','distance'])$(k).oninput=()=>{cam[k]=Number($(k).value);draw()};$('resetView').onclick=()=>{cam=scene==='section'?{yaw:0,pitch:.85,distance:7}:{yaw:0,pitch:.12,distance:12};for(const k of ['yaw','pitch','distance'])$(k).value=String(cam[k]);draw()};
$('title').textContent=L.title;for(const g of L.goals)$('goals').append(el('li',g));for(const [h,t] of L.sections){const sec=el('section');sec.append(el('h3',h),el('p',t));$('explain').append(sec)}for(const st of L.steps)$('steps').append(el('li',st));
for(const [i,w] of L.samples.entries())for(const id of ['sample','sectionSample']){const o=el('option',w.name);o.value=String(i);$(id).append(o)}
const quizArticles=[],quizReview=el('div'),quizProgress=el('p'),reviewAll=el('button','Tüm soruları göster'),reviewNeeded=el('button','Eksik veya yanlış soruları tekrar çalış'),reviewNotice=el('p');let reviewMode=false;
quizProgress.setAttribute('role','status');reviewNotice.setAttribute('role','status');reviewAll.type=reviewNeeded.type='button';quizReview.append(quizProgress,reviewAll,reviewNeeded,reviewNotice);$('quiz').append(quizReview);
function quizSummary(){const correct=[...answers.values()].filter(Boolean).length;quizProgress.textContent=answers.size+' cevaplandı · '+(answers.size-correct)+' yanlış · '+(L.questions.length-answers.size)+' boş';if(reviewMode)reviewNotice.textContent='Tekrar çalışılacak '+(L.questions.length-correct)+' soru kaldı. Açıklaman görünür; tekrar çalış düğmesiyle yeniden süzebilirsin.'}
function filterQuiz(mode){reviewMode=mode;let visible=0;quizArticles.forEach((a,i)=>{a.hidden=mode&&answers.get(i)===true;if(!a.hidden)visible++});reviewAll.setAttribute('aria-pressed',String(!mode));reviewNeeded.setAttribute('aria-pressed',String(mode));reviewNotice.textContent=mode?(visible?visible+' soru tekrar için gösteriliyor.':'Tüm ana sorular doğru. İstersen bütün sorulara yeniden bakabilirsin.'):'Bütün ana sorular gösteriliyor.'}
for(const [i,q] of L.questions.entries()){const sec=el('section'),f=el('p','Bir seçenek seçebilirsin.');f.setAttribute('aria-live','polite');sec.append(el('h3',(i+1)+'. '+q[0]));for(const [j,t] of q[1].entries()){const b=el('button',t);b.setAttribute('aria-pressed','false');b.onclick=()=>{const ok=j===q[2];answers.set(i,ok);f.textContent=(ok?'Evet. ':'Bir ayrıntıyı tekrar düşünelim. ')+q[3];for(const x of sec.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));$('quizCount').textContent=[...answers.values()].filter(Boolean).length+' / '+L.questions.length+' doğru.';quizSummary()};sec.append(b)}sec.append(f);quizArticles.push(sec);$('quiz').append(sec)}
reviewAll.onclick=()=>filterQuiz(false);reviewNeeded.onclick=()=>filterQuiz(true);quizSummary();filterQuiz(false);
for(const [i,c] of L.cues.entries()){const o=el('option',c[1]);o.value=String(i);$('cue').append(o);$('transcript').append(el('li',c[1]+' — '+c[2]))}
function show(i){manual();cue=Math.max(0,Math.min(L.cues.length-1,i));const c=L.cues[cue];if(['enamel','thickness','compare'].includes(c[0]))setScene('section');else if(['prepare','contact','zero','practice'].includes(c[0]))setScene('practice');else{setScene('example');if(c[0]==='ex1')example=56;if(c[0]==='ex2'||c[0]==='half')example=957;if(c[0]==='carry')example=49;if(c[0]==='pitch')example=50}reveal=true;$('cue').value=String(cue);$('caption').textContent=c[2];$('caption').hidden=!$('captions').checked;$('prev').disabled=cue===0;$('next').disabled=cue===L.cues.length-1;update();$('voiceStatus').textContent='Bu bölümü okuyabilir veya dinleyebilirsin.';window.EDU_GUIDED_AUDIO.afterCue()}
function save(){try{localStorage.setItem('ElektrikEDU.voice.v1',JSON.stringify({enabled:$('voiceEnabled').checked,captions:$('captions').checked,rate:Number($('rate').value),volume:Number($('volume').value)}))}catch{}}
try{const p=JSON.parse(localStorage.getItem('ElektrikEDU.voice.v1')||'{}')||{};$('voiceEnabled').checked=p.enabled!==false;$('captions').checked=p.captions!==false;if([.75,1,1.25,1.5].includes(p.rate))$('rate').value=String(p.rate);if(Number.isFinite(p.volume)&&p.volume>=0&&p.volume<=1)$('volume').value=String(p.volume)}catch{}
function start(){if(!$('voiceEnabled').checked){$('voiceStatus').textContent='Ses kapalı.';return}const v=synth?.getVoices().find(v=>v.localService===true&&/^tr(?:[-_]TR)?$/i.test(v.lang||''));if(!v||typeof SpeechSynthesisUtterance!=='function'){$('voiceStatus').textContent='Yerel Türkçe ses yok; metin kullanılabilir.';return}show(cue);const token=++epoch;u=new SpeechSynthesisUtterance(L.cues[cue][2]);u.voice=v;u.lang='tr-TR';u.rate=Number($('rate').value);u.volume=Number($('volume').value);phase='playing';voiceButtons();u.onstart=()=>{if(token===epoch)$('voiceStatus').textContent='Yerel Türkçe ses: '+v.name};u.onend=()=>{if(token===epoch)cancel('Bölüm bitti.')};u.onerror=()=>{if(token===epoch)cancel('Ses oynatılamadı; metin kullanılabilir.')};try{synth.speak(u)}catch{cancel('Ses başlatılamadı.')}}
$('cue').onchange=()=>show(Number($('cue').value));$('prev').onclick=()=>show(cue-1);$('next').onclick=()=>show(cue+1);$('speak').onclick=$('repeat').onclick=start;$('stop').onclick=()=>cancel('Anlatım durdu.');$('pause').onclick=()=>{if(phase==='playing')try{synth.pause();phase='paused';voiceButtons()}catch{cancel()}};$('resume').onclick=()=>{if(phase==='paused')try{synth.resume();phase='playing';voiceButtons()}catch{cancel()}};
$('captions').onchange=()=>{save();$('caption').hidden=!$('captions').checked};for(const k of ['rate','volume','voiceEnabled'])$(k).onchange=()=>{save();cancel('Ses ayarı değişti.')};
try{renderer=M.create($('scene'),t=>$('sceneStatus').textContent=t)}catch{$('sceneStatus').textContent='3D başlatılamadı; hesap ve metin kullanılabilir.'}
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel();stopMotion()}});window.addEventListener('pagehide',e=>{cancel();stopMotion();if(!e.persisted){closed=true;renderer?.dispose()}});window.addEventListener('pageshow',e=>{if(e.persisted)draw()});show(0);window.EDU_GUIDED_AUDIO.attach({show,current:()=>cue,cancel});
})();
