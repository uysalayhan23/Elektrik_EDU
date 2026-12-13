'use strict';
function evaluate(step,index){const c=step.choices[index];return c?{correct:c[1]===true,message:(c[1]?"Doğru. ":"Tekrar düşün. ")+step.feedback}:null}
function aidProgress(steps,choices){const wrong=[],missing=[];let correct=0;for(const s of steps){if(!choices.has(s.id)){missing.push(s.title);continue}if(evaluate(s,choices.get(s.id))?.correct)correct++;else wrong.push(s.title)}return {correct,text:(wrong.length?' Yeniden çalış: '+wrong.join('; ')+'.':'')+(missing.length?' Henüz karar verilmedi: '+missing.join('; ')+'.':'')}}
function localVoice(voices){return voices.find(v=>v.localService===true&&/^tr(?:[-_]TR)?$/i.test(v.lang||""))||null}
function checkCall(selected){const required=["place","event","count","hazard","condition"];return required.filter(k=>!selected.includes(k))}
(function(){
const $=id=>document.getElementById(id),L=window.EDU_R6_LESSON,synth=window.speechSynthesis;
const el=(tag,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e};
let current=0,state={step:L.steps[0].id,reviewed:false},view={yaw:.35,pitch:.42,distance:15},time=0,last=0,playing=true,raf=0,closed=false,renderer=null,epoch=0,utterance=null,phase='idle';
const answers=new Map(),callSelected=new Set();
function voiceStatus(t){$('voiceStatus').textContent=t}
function buttons(){$('speak').disabled=phase==='playing';$('pause').disabled=phase!=='playing';$('resume').disabled=phase!=='paused';$('stop').disabled=phase==='idle'}
function cancel(t){window.EDU_GUIDED_AUDIO.stop();epoch++;const had=utterance;utterance=null;phase='idle';if(had&&synth)try{synth.cancel()}catch{};buttons();if(t)voiceStatus(t)}
function draw(){renderer?.draw(state,view,time)}
function tally(){$('progress').textContent=aidProgress(L.steps,answers).correct+' / '+L.steps.length+' doğru karar — eğitim değerlendirmesi, yetki belgesi değildir.'+aidProgress(L.steps,answers).text}
function show(n){cancel();current=Math.max(0,Math.min(L.steps.length-1,n));const s=L.steps[current];const saved=answers.get(s.id),previous=evaluate(s,saved);state={step:s.id,reviewed:previous?.correct===true};time=0;
 $('cueTitle').textContent=(current+1)+' / '+L.steps.length+' — '+s.title;$('caption').textContent=s.script;window.EDU_GUIDED_AUDIO.afterCue();$('caption').hidden=!$('captions').checked;$('why').textContent=s.why;$('question').textContent=s.question;$('choice').replaceChildren();$('feedback').textContent=previous?.message||'Bir karar seç.';$('feedback').className=previous?(previous.correct?'good':'warn'):'';
 for(const [i,c] of s.choices.entries()){const b=el('button',c[0]);b.type='button';b.setAttribute('aria-pressed',String(saved===i));b.onclick=()=>{cancel('Öğrenci karar uygulaması.');const result=evaluate(s,i);answers.set(s.id,i);state.reviewed=result.correct;$('feedback').textContent=result.message;$('feedback').className=result.correct?'good':'warn';for(const x of $('choice').children)x.setAttribute('aria-pressed',String(x===b));tally();draw()};$('choice').append(b)}
 for(const [i,b] of [...$('steps').children].entries())b.setAttribute('aria-pressed',String(i===current));$('prev').disabled=current===0;$('next').disabled=current===L.steps.length-1;voiceStatus('Bölüm hazır; ses isteğe bağlıdır.');draw();tally()
}
function start(){if(!$('voiceEnabled').checked){voiceStatus('Ses kapalı; metinden devam et.');return}const v=synth&&localVoice(synth.getVoices());if(!v||typeof SpeechSynthesisUtterance!=='function'){voiceStatus('Yerel Türkçe ses bulunamadı. Uzak ses kullanılmayacak.');return}cancel();const id=++epoch,u=new SpeechSynthesisUtterance(L.steps[current].script);u.voice=v;u.lang='tr-TR';u.rate=Number($('rate').value);u.volume=Number($('volume').value);utterance=u;phase='playing';buttons();voiceStatus('Yerel ses hazırlanıyor.');u.onstart=()=>{if(id===epoch)voiceStatus('Yerel Türkçe ses: '+v.name+' — dinleme kabulü bekliyor.')};u.onend=()=>{if(id===epoch){utterance=null;phase='idle';buttons();voiceStatus('Bölüm bitti. Kararını değerlendir.')}};u.onerror=()=>{if(id===epoch)cancel('Ses oynatılamadı. Metin kullanılabilir.')};try{synth.speak(u)}catch{cancel('Ses başlatılamadı.')}}
$('title').textContent=L.title;$('intro').textContent=L.intro;for(const g of L.goals)$('goals').append(el('li',g));for(const [i,s] of L.steps.entries()){const b=el('button',(i+1)+'. '+s.title);b.type='button';b.onclick=()=>show(i);$('steps').append(b);$('transcript').append(el('li',s.title+' — '+s.script))}
for(const [k,label] of L.practice.fields){const wrap=el('label'),input=el('input');input.type='checkbox';input.onchange=()=>{if(input.checked)callSelected.add(k);else callSelected.delete(k);$('callResult').textContent='Bilgilerini kontrol et.';$('callResult').className=''};wrap.append(input,document.createTextNode(' '+label));$('callFields').append(wrap)}
$('callCheck').onclick=()=>{const missing=checkCall([...callSelected]);$('callResult').textContent=missing.length?'Eksik başlıklar: '+L.practice.fields.filter(x=>missing.includes(x[0])).map(x=>x[1]).join(', ')+'. Bilmediğin durumu bilinmiyor diye bildir.':'Beş bilgi başlığı hazır. Gerçek acilde görevlinin sorularını yanıtla ve talimatlarını izle.';$('callResult').className=missing.length?'warn':'good'};
for(const item of L.supplement){const a=el('a',item.title+' (internet gerekli)');a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';const li=el('li');li.append(a);$('references').append(li)}
const save=()=>{try{localStorage.setItem('ElektrikEDU.voice.v1',JSON.stringify({enabled:$('voiceEnabled').checked,captions:$('captions').checked,rate:Number($('rate').value),volume:Number($('volume').value)}))}catch{}};
try{const p=JSON.parse(localStorage.getItem('ElektrikEDU.voice.v1')||'{}')||{};$('voiceEnabled').checked=p.enabled!==false;$('captions').checked=p.captions!==false;if([.75,1,1.25,1.5].includes(p.rate))$('rate').value=String(p.rate);if(Number.isFinite(p.volume)&&p.volume>=0&&p.volume<=1)$('volume').value=String(p.volume)}catch{}
for(const k of ['rate','volume','voiceEnabled'])$(k).onchange=()=>{save();cancel('Ses ayarı değişti. Yeniden başlatabilirsin.')};$('captions').onchange=()=>{save();$('caption').hidden=!$('captions').checked};
$('prev').onclick=()=>show(current-1);$('next').onclick=()=>show(current+1);$('speak').onclick=start;$('repeat').onclick=start;$('stop').onclick=()=>cancel('Anlatım durduruldu.');
$('pause').onclick=()=>{if(utterance&&phase==='playing')try{synth.pause();phase='paused';buttons();voiceStatus('Duraklatıldı.')}catch{cancel('Duraklatılamadı.')}};
$('resume').onclick=()=>{if(utterance&&phase==='paused')try{synth.resume();phase='playing';buttons();voiceStatus('Sürdürülüyor.')}catch{cancel('Sürdürülemedi.')}};
for(const k of ['yaw','pitch','distance'])$(k).oninput=()=>{cancel('Serbest kamera incelemesi.');view[k]=Number($(k).value);draw()};
$('motion').onclick=()=>{playing=!playing;$('motion').textContent=playing?'Hareketi duraklat':'Hareketi sürdür';last=0};
$('reset').onclick=()=>{show(current);view={yaw:.35,pitch:.42,distance:15};for(const k of ['yaw','pitch','distance'])$(k).value=String(view[k]);draw()};
try{renderer=window.EDU_R6_3D.createWorkshop($('scene'),msg=>$('sceneStatus').textContent=msg)}catch{$('sceneStatus').textContent='3D başlatılamadı; metin ve alıştırmalar kullanılabilir.'}
function frame(now){if(closed)return;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;if(playing&&!document.hidden&&renderer){time+=dt;draw()}raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden)cancel('Sekme gizlendi; anlatım durdu.')});window.addEventListener('pagehide',()=>{closed=true;cancelAnimationFrame(raf);cancel();renderer?.dispose()},{once:true});
if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){playing=false;$('motion').textContent='Hareketi sürdür'}show(0);raf=requestAnimationFrame(frame);
window.EDU_GUIDED_AUDIO.attach({show:show,current:()=>current,cancel});
})();
