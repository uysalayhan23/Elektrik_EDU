'use strict';
function chooseVoice(voices){return voices.find(v=>v.localService===true&&/^tr(?:[-_]TR)?$/i.test(v.lang||""))||null}
function reviewDecision(risk,choice){return {correct:choice==="safe",feedback:choice==="safe"?risk.action+" "+risk.effect:"Bu davranış güvenli değildir. "+risk.cause+" "+risk.action}}
function riskProgress(risks,choices){const wrong=risks.filter(r=>choices.has(r.id)&&choices.get(r.id)!=='safe'),missing=risks.filter(r=>!choices.has(r.id));return (wrong.length?' Yeniden çalış: '+wrong.map(r=>r.title).join('; ')+'.':'')+(missing.length?' Henüz karar verilmedi: '+missing.map(r=>r.title).join('; ')+'.':'')}
function cueIndex(i,n){return Math.max(0,Math.min(n-1,i))}
(function(){
const $=id=>document.getElementById(id),risks=window.EDU_R5_RISKS,lesson=window.EDU_R5_LESSON,synth=window.speechSynthesis;
const el=(tag,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e};
let state={risk:null,reviewed:false},view={yaw:.45,pitch:.35,distance:13},cue=0,time=0,last=0,playing=true,closed=false,raf=0,epoch=0,utterance=null,phase='idle',renderer=null;
const solved=new Set(),riskChoices=new Map(),quizSolved=new Set();
function status(msg){$('voiceStatus').textContent=msg}
function voiceControls(){$('speak').disabled=phase==='playing';$('pause').disabled=phase!=='playing';$('resume').disabled=phase!=='paused';$('stop').disabled=phase==='idle'}
function cancel(msg){window.EDU_GUIDED_AUDIO.stop();epoch++;const had=utterance;utterance=null;phase='idle';if(had&&synth)try{synth.cancel()}catch{};voiceControls();if(msg)status(msg)}
function draw(){renderer?.draw(state,view,time);if(state.risk==='direction')$('direction').textContent='Soyut yön modeli: mavi DC →; sarı AC '+(Math.sin(time*2)>=0?'→':'←')+' (yavaşlatılmış gösterim, gerçek şebeke frekansı değil).';else $('direction').textContent=''}
function tally(){$('progress').textContent=solved.size+' / '+risks.length+' risk kararı doğru; '+quizSolved.size+' / '+lesson.questions.length+' değerlendirme sorusu doğru.'+riskProgress(risks,riskChoices)}
function renderRisk(){
 const r=risks.find(x=>x.id===state.risk);$('riskTitle').textContent=r?r.title:state.risk==='direction'?'AC ve DC yön gösterimi':'Riskleri tanımaya hazırlan';
 $('object').textContent=r?r.object:'Gerçek elektrik veya insan üzerinde deney yoktur.';
 $('cause').textContent=r?r.cause:'';$('effect').textContent=r?r.effect:'';$('decision').replaceChildren();
 $('feedback').textContent=r?'Güvenli davranışı seç.':'Bu bölümde anlatımı dinle veya oku.';
 if(r){const saved=riskChoices.get(r.id);if(saved!==undefined){const out=reviewDecision(r,saved);state.reviewed=out.correct;$('feedback').textContent=out.feedback;$('feedback').className=out.correct?'good':'warn'}const options=risks.indexOf(r)%2?[['wrong',r.wrong],['safe',r.action]]:[['safe',r.action],['wrong',r.wrong]];for(const [k,label] of options){const b=el('button',label);b.type='button';b.onclick=()=>{cancel('Öğrenci karar uygulaması.');riskChoices.set(r.id,k);const out=reviewDecision(r,k);state.reviewed=out.correct;if(out.correct)solved.add(r.id);else solved.delete(r.id);$('feedback').textContent=out.feedback;$('feedback').className=out.correct?'good':'warn';for(const x of $('decision').children)x.setAttribute('aria-pressed',String(x===b));tally();draw()};b.setAttribute('aria-pressed',String(saved===k));$('decision').append(b)}}
 for(const b of $('riskList').children)b.setAttribute('aria-pressed',String(b.dataset.risk===state.risk));draw()
}
function showCue(n){cancel();cue=cueIndex(n,lesson.cues.length);const [title,script,risk]=lesson.cues[cue];state={risk,reviewed:false};time=0;$('cueTitle').textContent=(cue+1)+' / '+lesson.cues.length+' — '+title;$('caption').textContent=script;window.EDU_GUIDED_AUDIO.afterCue();$('caption').hidden=!$('captions').checked;$('prev').disabled=cue===0;$('next').disabled=cue===lesson.cues.length-1;$('feedback').className='';renderRisk();status('Bölüm hazır; anlatım isteğe bağlıdır.')}
function start(){if(!$('voiceEnabled').checked){status('Ses kapalı; metinden devam et.');return}const voice=synth&&chooseVoice(synth.getVoices());if(!voice||typeof SpeechSynthesisUtterance!=='function'){status('Yerel Türkçe ses bulunamadı. Uzak veya yabancı ses kullanılmaz.');return}
 showCue(cue);const id=++epoch,u=new SpeechSynthesisUtterance(lesson.cues[cue][1]);u.voice=voice;u.lang='tr-TR';u.rate=Number($('rate').value);u.volume=Number($('volume').value);utterance=u;phase='playing';voiceControls();status('Yerel ses hazırlanıyor.');
 u.onstart=()=>{if(epoch===id)status('Yerel Türkçe ses: '+voice.name+' — dinleme kabulü bekliyor.')};u.onend=()=>{if(epoch===id){utterance=null;phase='idle';voiceControls();status('Bölüm bitti. Sonraki bölümü seç.')}};u.onerror=()=>{if(epoch===id){utterance=null;phase='idle';voiceControls();status('Ses oynatılamadı; metin kullanılabilir.')}};try{synth.speak(u)}catch{cancel('Ses başlatılamadı.')}
}
$('title').textContent=lesson.title;for(const x of lesson.goals)$('goals').append(el('li',x));for(const [title,body] of lesson.sections){const s=el('section');s.append(el('h3',title),el('p',body));$('explain').append(s)}
for(const r of risks){const b=el('button',r.title);b.dataset.risk=r.id;b.onclick=()=>showCue(lesson.cues.findIndex(x=>x[2]===r.id));$('riskList').append(b)}
for(const [i,q] of lesson.questions.entries()){const [question,safe,wrong,explanation]=q,section=el('section'),feedback=el('p','Yanıt seç.');feedback.setAttribute('aria-live','polite');section.append(el('h3',question));for(const [correct,label] of (i%2?[[false,wrong],[true,safe]]:[[true,safe],[false,wrong]])){const b=el('button',label);b.setAttribute('aria-pressed','false');b.onclick=()=>{if(correct)quizSolved.add(i);else quizSolved.delete(i);feedback.textContent=(correct?'Doğru. ':'Tekrar düşün. ')+explanation;feedback.className=correct?'good':'warn';for(const x of section.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));tally()};section.append(b)}section.append(feedback);$('quiz').append(section)}
for(const [title,script] of lesson.cues)$('transcript').append(el('li',title+' — '+script));
for(const k of ['yaw','pitch','distance'])$(k).oninput=()=>{cancel('Serbest kamera incelemesi.');view[k]=Number($(k).value);draw()};
$('prev').onclick=()=>showCue(cue-1);$('next').onclick=()=>showCue(cue+1);$('speak').onclick=start;$('repeat').onclick=start;$('stop').onclick=()=>cancel('Anlatım durduruldu.');
$('pause').onclick=()=>{if(utterance&&phase==='playing')try{synth.pause();phase='paused';voiceControls();status('Duraklatıldı.')}catch{cancel('Duraklatılamadı.')}};
$('resume').onclick=()=>{if(utterance&&phase==='paused')try{synth.resume();phase='playing';voiceControls();status('Sürdürülüyor.')}catch{cancel('Sürdürülemedi.')}};
const save=()=>{try{localStorage.setItem('ElektrikEDU.voice.v1',JSON.stringify({enabled:$('voiceEnabled').checked,captions:$('captions').checked,rate:Number($('rate').value),volume:Number($('volume').value)}))}catch{}};
try{const p=JSON.parse(localStorage.getItem('ElektrikEDU.voice.v1')||'{}')||{};$('voiceEnabled').checked=p.enabled!==false;$('captions').checked=p.captions!==false;if([.75,1,1.25,1.5].includes(p.rate))$('rate').value=String(p.rate);if(Number.isFinite(p.volume)&&p.volume>=0&&p.volume<=1)$('volume').value=String(p.volume)}catch{}
for(const k of ['rate','volume','voiceEnabled'])$(k).onchange=()=>{save();cancel('Ses ayarı değişti. Yeniden başlatabilirsin.')};$('captions').onchange=()=>{save();$('caption').hidden=!$('captions').checked};
$('motion').onclick=()=>{playing=!playing;$('motion').textContent=playing?'Hareketi duraklat':'Hareketi sürdür';last=0};
$('reset').onclick=()=>{showCue(cue);view={yaw:.45,pitch:.35,distance:13};for(const k of ['yaw','pitch','distance'])$(k).value=String(view[k]);draw()};
$('directionButton').onclick=()=>showCue(lesson.cues.findIndex(x=>x[2]==='direction'));
try{renderer=window.EDU_R5_3D.createWorkshop($('scene'),msg=>$('sceneStatus').textContent=msg)}catch{$('sceneStatus').textContent='3D başlatılamadı; metin ve alıştırmalar kullanılabilir.'}
function frame(now){if(closed)return;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;if(playing&&!document.hidden){time+=dt;draw()}raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden)cancel('Sekme gizlendi; anlatım durdu.')});window.addEventListener('pagehide',e=>{cancelAnimationFrame(raf);raf=0;last=0;cancel();if(!e.persisted){closed=true;renderer?.dispose()}});window.addEventListener('pageshow',e=>{if(e.persisted&&!closed){last=0;draw();if(!raf)raf=requestAnimationFrame(frame)}});
if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){playing=false;$('motion').textContent='Hareketi sürdür'}showCue(0);tally();raf=requestAnimationFrame(frame);
window.EDU_GUIDED_AUDIO.attach({show:showCue,current:()=>cue,cancel});
})();
