'use strict';
function selectLocalTurkish(voices){return Array.isArray(voices)?voices.find(v=>v.localService===true&&/^tr(?:[-_]TR)?$/i.test(v.lang||""))||null:null}

function inspectState(s,lesson){
 const issues=[];
 if(s.blocked)issues.push("Acil çıkış engellenmiş. Geçiş yolunu boş tut.");
 if(!s.light)issues.push("Aydınlatma yetersiz; iş başlamadan uygun ortamı kontrol et.");
 if(!s.air)issues.push("Havalandırma kapalı. İşe uygun havalandırmayı öğretmeninle kontrol et.");
 if(!s.tools)issues.push("Araçlar yerde veya dağınık. Belirlenen yerlerine koy.");
 if(!s.supervisor)issues.push("Öğretmen denetimi yok. Çalışmaya başlama.");
 if(lesson==="2"||lesson==="3"){
 if(s.cableHazard)issues.push("Kablo geçiş yolunda. Güvenli düzenleme için öğretmene bildir.");
 if(s.damaged)issues.push("Hasarlı cihaz işaretlendi. Kullanma, öğretmene bildir.");
 if(s.running)issues.push("Koşma ve dikkati dağıtan davranışları bırak.");
 if(!s.notice)issues.push("Uyarı işareti eksik; öğretmenle kontrol et.");
 if(!s.cleanup)issues.push("İş sonunda verilen düzen ve temizlik görevini tamamla.");
 }
 if(lesson==="2"||lesson==="3"){if(s.energyOff===false)issues.push("Enerji açık işareti: bağlantı veya müdahale yapılmaz.");if(s.panelClosed===false)issues.push("Pano güvenlik durumu uygunsuz: dokunma, öğretmene bildir.");}
 if(lesson==="3"){if(!s.inspectionCurrent)issues.push("Periyodik kontrol kaydı eksik; yetkili değerlendirme beklenmeli.");if(!s.ppe)issues.push("İşe uygun KKD öğretmenle belirlenmeli.");if(!s.riskReview)issues.push("İş öncesi riskler değerlendirilmedi.");}
 return issues;
}

function clampCue(i,count){return Math.min(Math.max(0,i),Math.max(0,count-1))}

function answerResult(q,i){const a=q?.answers?.[i];return a?{correct:a[1]===true,feedback:a[2]}:null}
(function(){
const $=id=>document.getElementById(id),requested=new URLSearchParams(location.search).get('lesson'),key=['1','2','3'].includes(requested)?requested:'1',lesson=window.EDU_R4_LESSONS?.[key];
if(!lesson){$('status').textContent='Ders kaynağı yüklenemedi.';return}
const synth=window.speechSynthesis;
let index=0,state={...lesson.cues[0][2]},view={yaw:-.35,pitch:.55,distance:15.5,x:0,y:1.3,z:0},playing=true,closed=false,lastTime=0,elapsed=0,raf=0,utterance=null,voiceEpoch=0,voicePhase='idle';
const fields=[['blocked','Çıkışın önü kapalı',true],['light','Aydınlatma açık',false],['air','Havalandırma açık',false],['tools','Araçlar düzenli',false],['supervisor','Öğretmen denetimi var',false],['cableHazard','Yerde kablo engeli var',true],['damaged','Hasarlı araç işaretlendi',true],['running','Öğrenci koşuyor',true],['notice','Uyarı levhası var',false],['cleanup','İş sonu temizlik düzeni hazır',false],['energyOff','Enerji kapalı (sanal gösterge)',false],['panelClosed','Pano güvenli kapalı durumda (sanal)',false],['inspectionCurrent','Periyodik kontrol kaydı mevcut (sanal)',false],['ppe','İşe uygun KKD seçildi (sanal)',false],['riskReview','İş öncesi riskler değerlendirildi (sanal)',false]];
const controls=new Map();
function el(tag,txt){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n}
function loadPreference(){try{return JSON.parse(localStorage.getItem('ElektrikEDU.voice.v1')||'{}')||{}}catch{return {}}}
const pref=loadPreference();
$('voiceEnabled').checked=pref.enabled!==false;$('captionsEnabled').checked=pref.captions!==false;
if([.75,1,1.25,1.5].includes(pref.rate))$('rate').value=String(pref.rate);
if(Number.isFinite(pref.volume)&&pref.volume>=0&&pref.volume<=1)$('volume').value=String(pref.volume);
function savePreference(){try{localStorage.setItem('ElektrikEDU.voice.v1',JSON.stringify({enabled:$('voiceEnabled').checked,captions:$('captionsEnabled').checked,rate:Number($('rate').value),volume:Number($('volume').value)}))}catch{}}
function voiceStatus(t){$('voiceStatus').textContent=t}
function stopVoice(message){voiceEpoch++;const had=!!utterance;utterance=null;voicePhase='idle';if(had&&synth)try{synth.cancel()}catch{};updateVoiceButtons();if(message)voiceStatus(message)}
function updateVoiceButtons(){$('speak').disabled=voicePhase==='playing';$('pauseVoice').disabled=voicePhase!=='playing';$('resumeVoice').disabled=voicePhase!=='paused';$('stopVoice').disabled=voicePhase==='idle'}
function manual(){stopVoice('Serbest inceleme: öğretmen anlatımı durduruldu.')}
let boxZ=null;function redraw(){if(renderer&&phase!=='welcome'&&phase!=='quiz'&&phase!=='finish'){const target=state.blocked?-3:2.7;if(boxZ===null||!playing)boxZ=target;else boxZ+=(target-boxZ)*.19;renderer.draw({...state,boxZ},{...view,pitch:-Math.abs(view.pitch)},elapsed)}}
function updateInspection(){
 const issues=inspectState(state,key);$('inspection').replaceChildren();
 if(!issues.length)$('inspection').append(el('li','Seçili sanal koşullarda eksik görünmüyor. Bu sonuç gerçek iş güvenliği veya çalışma izni değildir.'));
 else for(const x of issues)$('inspection').append(el('li',x));
 $('inspectionCount').textContent=issues.length+' sanal uyarı';
}
function syncControls(){for(const [field,input] of controls)input.checked=!!state[field];$('yaw').value=String(view.yaw);$('pitch').value=String(view.pitch);$('distance').value=String(view.distance);updateInspection();redraw()}
function showCue(i){
 stopVoice();index=clampCue(i,lesson.cues.length);const [title,script,scene,yaw]=lesson.cues[index];state={...(key==='1'?{}:{energyOff:true,panelClosed:true,inspectionCurrent:true,ppe:true,riskReview:true}),...scene};const p=window.EDU_GUIDE_R4.plans[key][index];view={yaw:-.32,pitch:.57,distance:p[5],x:p[2],y:p[3],z:p[4]};boxZ=null;elapsed=0;
 $('cueTitle').textContent=(index+1)+' / '+lesson.cues.length+' — '+title;$('caption').textContent=script;$('caption').hidden=!$('captionsEnabled').checked;
 $('previous').disabled=index===0;$('next').disabled=index===lesson.cues.length-1;syncControls();refreshGuide();voiceStatus('Metni oku veya Dinle düğmesini kullan.');
}
function speak(){
 if(!$('voiceEnabled').checked){voiceStatus('Ses kapalı. Metinden devam edebilirsin.');return}
 if(!synth||typeof SpeechSynthesisUtterance!=='function'){voiceStatus('Bu tarayıcıda ses motoru yok.');return}
 const selected=selectLocalTurkish(synth.getVoices());if(!selected){voiceStatus('Yerel Türkçe ses bulunamadı. Uzak veya yabancı ses kullanılmayacak.');return}
 showCue(index);const token=++voiceEpoch,u=new SpeechSynthesisUtterance(lesson.cues[index][1]);u.voice=selected;u.lang='tr-TR';u.rate=Number($('rate').value);u.volume=Number($('volume').value);
 utterance=u;voicePhase='playing';updateVoiceButtons();voiceStatus('Yerel Türkçe ses hazırlanıyor: '+selected.name);
 u.onstart=()=>{if(token===voiceEpoch)voiceStatus('Yerel Türkçe ses: '+selected.name+' · telaffuz kalitesi henüz kabul edilmedi.')};
 u.onend=()=>{if(token!==voiceEpoch)return;utterance=null;voicePhase='idle';updateVoiceButtons();voiceStatus('Bölüm tamamlandı; sonraki bölümü kendin seç.')};
 u.onerror=()=>{if(token!==voiceEpoch)return;utterance=null;voicePhase='idle';updateVoiceButtons();voiceStatus('Ses oynatılamadı; açıklama metni kullanılabilir.')};
 try{synth.speak(u)}catch(e){stopVoice('Ses motoru başlatılamadı.')}
}
$('title').textContent=lesson.title;$('source').textContent='9. sınıf · Temel Elektrik-Elektronik · 1.1.'+key+' · s. '+lesson.page;$('intro').textContent=lesson.intro;document.title='Elektrik EDU — '+lesson.title;
for(const g of lesson.goals)$('goals').append(el('li',g));
for(const [title,body] of lesson.sections){const section=el('section');section.append(el('h3',title),el('p',body));$('explanation').append(section)}
for(const [field,label,hazard] of fields.slice(0,key==='1'?5:key==='2'?12:15)){
 const wrap=el('label'),input=el('input');input.type='checkbox';input.addEventListener('change',()=>{manual();state[field]=input.checked;updateInspection();redraw();refreshGuide()});wrap.append(input,document.createTextNode(' '+label));if(hazard)wrap.className='hazard';$('conditions').append(wrap);controls.set(field,input)
}
for(const [title,script] of lesson.cues){const li=el('li');li.append(el('strong',title+' — '),document.createTextNode(script));$('transcript').append(li)}
for(const [j,q] of lesson.questions.entries()){
 const section=el('section'),feedback=el('p','Bir yanıt seç.');section.dataset.question=String(j);feedback.setAttribute('aria-live','polite');section.append(el('h3',(j+1)+'. '+q.q));
 for(const [i,a] of q.answers.entries()){const button=el('button',a[0]);button.type='button';button.onclick=()=>{const r=answerResult(q,i);feedback.textContent=r.feedback;feedback.className=r.correct?'good':'warn';quizAnswers[j]=r.correct;quizChoices[j]=i;refreshGuide();for(const b of section.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===button))};button.setAttribute('aria-pressed','false');section.append(button)}
 section.append(feedback);$('quiz').append(section)
}
let renderer=null;
try{renderer=window.EDU_WORKSHOP?.createWorkshop($('scene'),t=>$('status').textContent=t)||null}catch(e){$('status').textContent='3D başlatılamadı; açıklamalar kullanılabilir.'}
for(const k of ['yaw','pitch','distance'])$(k).addEventListener('input',()=>{manual();view[k]=Number($(k).value);redraw()});
$('previous').onclick=()=>showCue(index-1);$('next').onclick=()=>showCue(index+1);$('speak').onclick=speak;
$('pauseVoice').onclick=()=>{if(utterance&&voicePhase==='playing'){try{synth.pause();voicePhase='paused';updateVoiceButtons();voiceStatus('Anlatım duraklatıldı.')}catch{stopVoice('Ses duraklatılamadı.')}}};
$('resumeVoice').onclick=()=>{if(utterance&&voicePhase==='paused'){try{synth.resume();voicePhase='playing';updateVoiceButtons();voiceStatus('Anlatım sürüyor.')}catch{stopVoice('Ses sürdürülemedi.')}}};
$('stopVoice').onclick=()=>stopVoice('Anlatım durduruldu.');$('repeat').onclick=speak;
for(const id of ['voiceEnabled','rate','volume'])$(id).addEventListener('change',()=>{savePreference();stopVoice('Ses tercihi değişti. İstersen yeniden başlat.')});
$('captionsEnabled').onchange=()=>{savePreference();$('caption').hidden=!$('captionsEnabled').checked};
$('playScene').onclick=()=>{playing=!playing;$('playScene').textContent=playing?'3D hareketi duraklat':'3D hareketi sürdür';lastTime=0};
$('resetScene').onclick=()=>{showCue(index);if(phase==='practice'){startPractice();return}syncControls()};
if(key==='2'){
 for(const [name,patch] of [['Kablo ve koşma',{cableHazard:true,running:true,tools:false}],['Hasarlı ölçü cihazı',{damaged:true}],['Kapalı acil çıkış',{blocked:true}],['İş sonu düzeni',{cleanup:false,tools:false}]]){
 const b=el('button',name);b.onclick=()=>{manual();state={energyOff:true,panelClosed:true,inspectionCurrent:true,ppe:true,riskReview:true,...lesson.cues[4][2],...patch};elapsed=0;syncControls()};$('scenarios').append(b)
 }
}
if(key==='3'){for(const [name,patch] of [['Kontrol kaydı eksik',{inspectionCurrent:false}],['KKD eksik',{ppe:false}],['Risk ve pano kontrolü',{riskReview:false,panelClosed:false}],['Öğretmen değerlendirmesi',{supervisor:false}]]){const b=el('button',name);b.onclick=()=>{manual();state={...lesson.cues[5][2],...patch};elapsed=0;syncControls()};$('scenarios').append(b)}}
function frame(now){if(closed)return;const dt=lastTime?Math.min(.05,(now-lastTime)/1000):0;lastTime=now;if(playing&&!document.hidden&&renderer&&['learn','practice'].includes(phase)){elapsed+=dt;if(now-lastDraw>=65){lastDraw=now;redraw()}}raf=requestAnimationFrame(frame)}
window.addEventListener('pagehide',()=>{closed=true;cancelAnimationFrame(raf);stopVoice();renderer?.dispose()},{once:true});
document.addEventListener('visibilitychange',()=>{lastTime=0;if(document.hidden)stopVoice('Sekme gizlendiği için anlatım durdu.')});
if(synth?.addEventListener)synth.addEventListener('voiceschanged',()=>{if(voicePhase==='idle')voiceStatus(selectLocalTurkish(synth.getVoices())?'Yerel Türkçe ses bulundu; başlatmak için oynat.':'Yerel Türkçe ses bulunamadı.')});
$('otherLesson').href='lesson.html?lesson='+(key==='3'?'2':String(Number(key)+1));$('otherLesson').textContent=key==='3'?'Önceki konu: Atölye ve Laboratuvar Kuralları':'Sonraki konu adayı: '+window.EDU_R4_LESSONS[String(Number(key)+1)].title;

const plan=window.EDU_GUIDE_R4.plans[key],ex=window.EDU_GUIDE_R4.exercise[key];
let phase='welcome',question=0,quizAnswers={},quizChoices={},completedCue=-1,practiceDone=false,lastDraw=0;
const progressKey='Elektrik_EDU:guided:r4:'+key;
function persist(){try{localStorage.setItem(progressKey,JSON.stringify({completedCue,practiceDone,quizChoices,phase,question,index}))}catch{}}
function refreshGuide(){if(!$('phaseLabel'))return;const learn=phase==='learn',practice=phase==='practice',quiz=phase==='quiz',finish=phase==='finish';$('welcome').hidden=phase!=='welcome';$('learning').hidden=!(learn||practice);$('teachBody').hidden=!learn;$('task').hidden=!practice;$('assessment').hidden=!quiz;$('finish').hidden=!finish;
const total=lesson.cues.length+2,done=Math.max(0,completedCue+1)+(practiceDone?1:0)+(lesson.questions.every((_,i)=>quizAnswers[i]===true)?1:0);$('progress').value=Math.round(100*done/total);$('progressText').textContent=done+' / '+total+' öğrenme adımı';$('phaseLabel').textContent=phase==='welcome'?'BAŞLANGIÇ':learn?'KEŞFET · '+(index+1)+' / '+lesson.cues.length:practice?'UYGULA':quiz?'PEKİŞTİR · '+(question+1)+' / '+lesson.questions.length:'DERS SONU';
$('stageTitle').textContent=phase==='welcome'?'Derse hoş geldin':learn?lesson.cues[index][0]:practice?ex.title:quiz?'Bilgini kontrol et':'Bir sonraki konuya hazırsın';
$('stageHint').textContent=phase==='welcome'?'Önce konuyu keşfet, sonra tek bir sanal görev yap, en son bilgini kontrol et.':learn?'Sahneyi gözlemle, kısa açıklamayı oku veya dinle. Hazır olduğunda ilerle.':practice?'Bu görevde yalnız ilgili güvenlik koşulunu değiştir.':quiz?'Her soruda gerekçeyi okuyup doğru cevaba ulaş.':'Tamamladığın adımları gözden geçirebilirsin.';
$('focusName').textContent=practice?ex.title:plan[index][0];$('deep').textContent=plan[index][1];$('taskTitle').textContent=ex.title;$('taskPrompt').textContent=ex.prompt;$('taskAction').textContent=ex.action;
if(practice){const ok=state[ex.field]===ex.target;$('taskAction').disabled=ok;$('taskResult').textContent=ok?ex.why:'Önce görevdeki güvenlik durumunu düzelt.';$('taskResult').className=ok?'good':'warn'}
for(const node of $('quiz').children)node.hidden=Number(node.dataset.question)!==question;
$('quizHint').textContent=quizAnswers[question]===true?'Doğru! Gerekçeyi inceleyip ilerleyebilirsin.':'Bir yanıt seç; gerekçeyi oku ve gerektiğinde yeniden dene.';
$('backStep').disabled=phase==='welcome';$('advance').hidden=finish;$('advance').disabled=practice?state[ex.field]!==ex.target:quiz?quizAnswers[question]!==true:false;
$('advance').textContent=phase==='welcome'?'Derse başla →':learn?(index===lesson.cues.length-1?'Uygulamaya geç →':'Sonraki bölüm →'):practice?'Sorulara geç →':quiz?(question===lesson.questions.length-1?'Dersi tamamla ✓':'Sonraki soru →'):'';
$('stepCount').textContent=learn?'Bölüm '+(index+1)+' / '+lesson.cues.length:quiz?'Soru '+(question+1)+' / '+lesson.questions.length:'';
$('finishSummary').textContent=lesson.questions.filter((_,i)=>quizAnswers[i]===true).length+' / '+lesson.questions.length+' soru doğru tamamlandı.';
const nav=$('path');nav.replaceChildren();const add=(label,active,done,enabled,go)=>{const b=el('button',(done?'✓ ':'')+label);b.type='button';b.disabled=!enabled;if(active)b.setAttribute('aria-current','step');if(done)b.className='done';b.onclick=go;nav.append(b)};
add('Başlangıç',phase==='welcome',completedCue>=0,true,()=>setPhase('welcome'));
lesson.cues.forEach((c,i)=>add((i+1)+'. '+c[0],learn&&i===index,i<=completedCue,i<=completedCue+1,()=>{phase='learn';showCue(i);refreshGuide()}));
add('Sanal görev',practice,practiceDone,completedCue===lesson.cues.length-1,()=>startPractice());add('Konu soruları',quiz,lesson.questions.every((_,i)=>quizAnswers[i]===true),practiceDone,()=>{question=0;setPhase('quiz')});persist()}
function setPhase(p){stopVoice();phase=p;refreshGuide();if(['learn','practice'].includes(p))redraw();window.scrollTo(0,0)}
function startPractice(){phase='practice';showCue(lesson.cues.length-1);state[ex.field]=ex.initial;if(key==='2')state.deviceRemoved=false;boxZ=null;syncControls();refreshGuide();window.scrollTo(0,0)}
$('taskAction').onclick=()=>{manual();state[ex.field]=ex.target;if(key==='2')state.deviceRemoved=true;syncControls();refreshGuide()};
$('taskReset').onclick=startPractice;
$('advance').onclick=()=>{if(phase==='welcome'){phase='learn';showCue(0)}else if(phase==='learn'){completedCue=Math.max(completedCue,index);if(index+1<lesson.cues.length)showCue(index+1);else startPractice()}else if(phase==='practice'&&state[ex.field]===ex.target){practiceDone=true;question=0;setPhase('quiz')}else if(phase==='quiz'&&quizAnswers[question]===true){if(question+1<lesson.questions.length){question++;refreshGuide()}else if(lesson.questions.every((_,i)=>quizAnswers[i]===true))setPhase('finish');else{question=lesson.questions.findIndex((_,i)=>quizAnswers[i]!==true);refreshGuide()}}refreshGuide()};
$('backStep').onclick=()=>{if(phase==='learn'){if(index>0)showCue(index-1);else setPhase('welcome')}else if(phase==='practice'){phase='learn';showCue(lesson.cues.length-1)}else if(phase==='quiz'){if(question>0){question--;refreshGuide()}else startPractice()}else if(phase==='finish'){question=lesson.questions.length-1;setPhase('quiz')}refreshGuide()};
$('nextCourse').href=key==='3'?'../r5/lesson.html':'lesson.html?lesson='+String(Number(key)+1);$('nextCourse').textContent=key==='3'?'Sıradaki ders: Riskler ve kazalar →':'Sıradaki ders: '+window.EDU_R4_LESSONS[String(Number(key)+1)].title+' →';
try{const saved=JSON.parse(localStorage.getItem(progressKey)||'null');if(saved&&Number.isInteger(saved.completedCue)){completedCue=Math.max(-1,Math.min(lesson.cues.length-1,saved.completedCue));practiceDone=completedCue===lesson.cues.length-1&&saved.practiceDone===true;if(practiceDone&&saved.quizChoices){for(let j=0;j<lesson.questions.length;j++){const i=saved.quizChoices[j];if(Number.isInteger(i)&&i>=0&&i<lesson.questions[j].answers.length){$('quiz').children[j].querySelectorAll('button')[i].click()}}}}}catch{}

showCue(0);if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){playing=false;$('playScene').textContent='3D hareketi sürdür'}raf=requestAnimationFrame(frame);
})();
