'use strict';
function conditionIssues(controls,state){return controls.filter(x=>state[x[0]]!==true).map(x=>x[2])}
function advanceSequence(steps,index,id){return {correct:index<steps.length&&steps[index][0]===id,next:index<steps.length&&steps[index][0]===id?index+1:index}}
function sequenceFeedback(steps,index,id){const out=advanceSequence(steps,index,id);if(index>=steps.length)return {...out,message:'Dört görsel tamamlandı. Yeniden denemek için sıfırlayabilirsin.',kind:'good'};if(out.correct)return {...out,message:steps[index][2]+(out.next===steps.length?' Dört görseli doğru sıraya yerleştirdin.':''),kind:'good'};return {...out,message:'Bu parça da önemli; önce '+steps[index][1].toLocaleLowerCase('tr-TR')+' basamağını düşünelim.',kind:'warn'}}
function pickVoice(voices){return voices.find(v=>v.localService===true&&/^tr(?:[-_]TR)?$/i.test(v.lang||""))||null}
(function(){
const L=window.EDU_R7,$=id=>document.getElementById(id),synth=window.speechSynthesis;
const el=(tag,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e};
const healthy=()=>Object.fromEntries(L.controls.map(x=>[x[0],true]));
let state={mode:'room',...healthy()},view={yaw:.42,pitch:.42,distance:17},cue=0,seq=0,elapsed=0,last=0,playing=true,closed=false,raf=0,renderer=null,epoch=0,utterance=null,phase='idle';
const fields=new Map(),answers=new Map();
function status(t){$('voiceStatus').textContent=t}
function buttons(){$('speak').disabled=phase==='playing';$('pause').disabled=phase!=='playing';$('resume').disabled=phase!=='paused';$('stop').disabled=phase==='idle'}
function cancel(t){window.EDU_GUIDED_AUDIO.stop();epoch++;const had=utterance;utterance=null;phase='idle';if(had&&synth)try{synth.cancel()}catch{};buttons();if(t)status(t)}
function draw(){renderer?.draw(state,view,elapsed)}
function inspect(){
 const issues=conditionIssues(L.controls,state);$('issues').replaceChildren();
 for(const item of issues)$('issues').append(el('li',item));
 if(!issues.length)$('issues').append(el('li','Bu maketteki on koşul sağlandı. Bu, gerçek iş güvenliği onayı veya çalışma izni değildir.'));
 $('count').textContent=(L.controls.length-issues.length)+' / '+L.controls.length+' sanal koşul sağlandı.';
 for(const [id,input] of fields){input.checked=!!state[id];input.disabled=state.mode!=='room'}
 $('roomState').hidden=state.mode!=='room';$('mockState').hidden=state.mode==='room';
}
function show(i){cancel();cue=Math.max(0,Math.min(L.cues.length-1,i));const [id,title,script,mode,patch,yaw]=L.cues[cue];state={mode,...healthy(),...patch};elapsed=0;view={yaw,pitch:.42,distance:mode==='room'?17:9};for(const k of ['yaw','pitch','distance'])$(k).value=String(view[k]);
 $('cueTitle').textContent=(cue+1)+' / '+L.cues.length+' — '+title;$('caption').textContent=script;window.EDU_GUIDED_AUDIO.afterCue();$('caption').hidden=!$('captions').checked;$('prev').disabled=cue===0;$('next').disabled=cue===L.cues.length-1;
 for(const [n,b] of [...$('chapters').children].entries())b.setAttribute('aria-pressed',String(n===cue));
 inspect();draw();status('Bu bölümü okuyabilir veya öğretmenin anlatımını dinleyebilirsin.')}
function start(){if(!$('voiceEnabled').checked){status('Ses kapalı; metin kullanılabilir.');return}const v=synth&&pickVoice(synth.getVoices());if(!v||typeof SpeechSynthesisUtterance!=='function'){status('Yerel Türkçe ses bulunamadı. Metinle devam edebilirsin.');return}
 show(cue);const token=++epoch,u=new SpeechSynthesisUtterance(L.cues[cue][2]);u.voice=v;u.lang='tr-TR';u.rate=Number($('rate').value);u.volume=Number($('volume').value);utterance=u;phase='playing';buttons();status('Yerel ses hazırlanıyor.');
 u.onstart=()=>{if(token===epoch)status('Yerel Türkçe ses: '+v.name+' — dinleme kabulü bekliyor.')};
 u.onend=()=>{if(token===epoch){utterance=null;phase='idle';buttons();status('Bölüm bitti. Sonraki bölüme hazır olduğunda geçebilirsin.')}};u.onerror=()=>{if(token===epoch)cancel('Ses oynatılamadı; metin kullanılabilir.')};try{synth.speak(u)}catch{cancel('Ses başlatılamadı.')}}
$('title').textContent=L.title;for(const g of L.goals)$('goals').append(el('li',g));for(const [title,body] of L.sections){const s=el('section');s.append(el('h3',title),el('p',body));$('explain').append(s)}
for(const [i,c] of L.cues.entries()){const b=el('button',c[1]);b.type='button';b.onclick=()=>show(i);$('chapters').append(b);$('transcript').append(el('li',c[1]+' — '+c[2]))}
for(const [id,label] of L.controls){const wrap=el('label'),input=el('input');input.type='checkbox';input.onchange=()=>{cancel('Serbest inceleme: anlatım durdu.');state[id]=input.checked;inspect();draw()};wrap.append(input,document.createTextNode(' '+label));$('conditions').append(wrap);fields.set(id,input)}
function refreshSequence(){for(const b of $('sequenceChoices').children)b.disabled=Number(b.dataset.index)<seq;$('sequenceCount').textContent=seq+' / '+L.steps.length+' görsel doğru sırada.'}
for(const id of ['lever','seal','sweep','pin']){const i=L.steps.findIndex(x=>x[0]===id),b=el('button',L.steps[i][1]);b.dataset.index=String(i);b.type='button';b.onclick=()=>{const out=sequenceFeedback(L.steps,seq,id);seq=out.next;if(out.correct)show(L.cues.findIndex(c=>c[0]===id));$('sequenceFeedback').textContent=out.message;$('sequenceFeedback').className=out.kind;refreshSequence()};$('sequenceChoices').append(b)}
$('sequenceReset').onclick=()=>{seq=0;refreshSequence();$('sequenceFeedback').textContent='Dört görseli kitap sırasına göre seçebilirsin.';$('sequenceFeedback').className=''};
const quizArticles=[],quizReview=el('div'),quizProgress=el('p'),reviewAll=el('button','Tüm soruları göster'),reviewNeeded=el('button','Eksik veya yanlış soruları tekrar çalış'),reviewNotice=el('p');let reviewMode=false;
quizProgress.setAttribute('role','status');reviewNotice.setAttribute('role','status');reviewAll.type=reviewNeeded.type='button';quizReview.append(quizProgress,reviewAll,reviewNeeded,reviewNotice);$('quiz').append(quizReview);
function quizSummary(){const correct=[...answers.values()].filter(Boolean).length;quizProgress.textContent=answers.size+' cevaplandı · '+(answers.size-correct)+' yanlış · '+(L.questions.length-answers.size)+' boş';if(reviewMode)reviewNotice.textContent='Tekrar çalışılacak '+(L.questions.length-correct)+' soru kaldı. Açıklaman görünür; tekrar çalış düğmesiyle yeniden süzebilirsin.'}
function filterQuiz(mode){reviewMode=mode;let visible=0;quizArticles.forEach((a,i)=>{a.hidden=mode&&answers.get(i)===true;if(!a.hidden)visible++});reviewAll.setAttribute('aria-pressed',String(!mode));reviewNeeded.setAttribute('aria-pressed',String(mode));reviewNotice.textContent=mode?(visible?visible+' soru tekrar için gösteriliyor.':'Tüm ana sorular doğru. İstersen bütün sorulara yeniden bakabilirsin.'):'Bütün ana sorular gösteriliyor.'}
for(const [i,q] of L.questions.entries()){const [question,right,wrong,reason]=q,s=el('section'),fb=el('p','Bir yanıt seçebilirsin.');fb.setAttribute('aria-live','polite');s.append(el('h3',(i+1)+'. '+question));for(const [ok,label] of (i%2?[[false,wrong],[true,right]]:[[true,right],[false,wrong]])){const b=el('button',label);b.setAttribute('aria-pressed','false');b.onclick=()=>{answers.set(i,ok);fb.textContent=(ok?'Evet, tam olarak bu yüzden. ':'Burada başka bir ayrıntı var. ')+reason;fb.className=ok?'good':'warn';for(const x of s.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));$('quizCount').textContent=[...answers.values()].filter(Boolean).length+' / '+L.questions.length+' doğru yanıt.';quizSummary()};s.append(b)}s.append(fb);quizArticles.push(s);$('quiz').append(s)}
reviewAll.onclick=()=>filterQuiz(false);reviewNeeded.onclick=()=>filterQuiz(true);quizSummary();filterQuiz(false);
const save=()=>{try{localStorage.setItem('ElektrikEDU.voice.v1',JSON.stringify({enabled:$('voiceEnabled').checked,captions:$('captions').checked,rate:Number($('rate').value),volume:Number($('volume').value)}))}catch{}};
try{const p=JSON.parse(localStorage.getItem('ElektrikEDU.voice.v1')||'{}')||{};$('voiceEnabled').checked=p.enabled!==false;$('captions').checked=p.captions!==false;if([.75,1,1.25,1.5].includes(p.rate))$('rate').value=String(p.rate);if(Number.isFinite(p.volume)&&p.volume>=0&&p.volume<=1)$('volume').value=String(p.volume)}catch{}
for(const k of ['rate','volume','voiceEnabled'])$(k).onchange=()=>{save();cancel('Ses ayarı değişti. Yeniden başlatabilirsin.')};$('captions').onchange=()=>{save();$('caption').hidden=!$('captions').checked};
$('prev').onclick=()=>show(cue-1);$('next').onclick=()=>show(cue+1);$('speak').onclick=start;$('repeat').onclick=start;$('stop').onclick=()=>cancel('Anlatım durdu.');
$('pause').onclick=()=>{if(utterance&&phase==='playing')try{synth.pause();phase='paused';buttons();status('Duraklatıldı.')}catch{cancel('Ses duraklatılamadı.')}};
$('resume').onclick=()=>{if(utterance&&phase==='paused')try{synth.resume();phase='playing';buttons();status('Anlatım sürüyor.')}catch{cancel('Ses sürdürülemedi.')}};
for(const k of ['yaw','pitch','distance'])$(k).oninput=()=>{cancel('Serbest kamera incelemesi.');view[k]=Number($(k).value);draw()};
$('motion').onclick=()=>{playing=!playing;$('motion').textContent=playing?'Hareketi duraklat':'Hareketi sürdür';last=0};
$('reset').onclick=()=>show(cue);$('room').onclick=()=>show(0);$('challenge').onclick=()=>{show(0);cancel('Serbest uygulama: sanal atölyede eksikleri bulabilirsin.');state={mode:'room',...Object.fromEntries(L.controls.map(x=>[x[0],false]))};inspect();draw()};
try{renderer=window.EDU_R7_3D.createWorkshop($('scene'),msg=>$('sceneStatus').textContent=msg)}catch{$('sceneStatus').textContent='3D başlatılamadı; metin ve uygulamalar kullanılabilir.'}
function frame(now){if(closed)return;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;if(playing&&!document.hidden&&renderer){elapsed+=dt*Number($('sceneSpeed').value);draw()}raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden)cancel('Sekme gizlendi; anlatım durdu.')});window.addEventListener('pagehide',e=>{cancelAnimationFrame(raf);raf=0;last=0;cancel();if(!e.persisted){closed=true;renderer?.dispose()}});window.addEventListener('pageshow',e=>{if(e.persisted&&!closed){last=0;draw();if(!raf)raf=requestAnimationFrame(frame)}});
if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){playing=false;$('motion').textContent='Hareketi sürdür'}show(0);refreshSequence();raf=requestAnimationFrame(frame);
window.EDU_GUIDED_AUDIO.attach({show:show,current:()=>cue,cancel});
})();
