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
let index=0,state={...lesson.cues[0][2]},view={yaw:lesson.cues[0][3],pitch:.43,distance:18},playing=true,closed=false,lastTime=0,elapsed=0,raf=0,utterance=null,voiceEpoch=0,voicePhase='idle';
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
function redraw(){if(renderer)renderer.draw(state,view,elapsed)}
function updateInspection(){
 const issues=inspectState(state,key);$('inspection').replaceChildren();
 if(!issues.length)$('inspection').append(el('li','Seçili sanal koşullarda eksik görünmüyor. Bu sonuç gerçek iş güvenliği veya çalışma izni değildir.'));
 else for(const x of issues)$('inspection').append(el('li',x));
 $('inspectionCount').textContent=issues.length+' sanal uyarı';
}
function syncControls(){for(const [field,input] of controls)input.checked=!!state[field];$('yaw').value=String(view.yaw);$('pitch').value=String(view.pitch);$('distance').value=String(view.distance);updateInspection();redraw()}
function showCue(i){
 stopVoice();index=clampCue(i,lesson.cues.length);const [title,script,scene,yaw]=lesson.cues[index];state={...(key==='1'?{}:{energyOff:true,panelClosed:true,inspectionCurrent:true,ppe:true,riskReview:true}),...scene};view.yaw=yaw;elapsed=0;
 $('cueTitle').textContent=(index+1)+' / '+lesson.cues.length+' — '+title;$('caption').textContent=script;$('caption').hidden=!$('captionsEnabled').checked;
 $('previous').disabled=index===0;$('next').disabled=index===lesson.cues.length-1;syncControls();voiceStatus('Bölüm seçildi. Öğretmen anlatımını isteğe bağlı başlat.');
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
 const wrap=el('label'),input=el('input');input.type='checkbox';input.addEventListener('change',()=>{manual();state[field]=input.checked;updateInspection();redraw()});wrap.append(input,document.createTextNode(' '+label));if(hazard)wrap.className='hazard';$('conditions').append(wrap);controls.set(field,input)
}
for(const [title,script] of lesson.cues){const li=el('li');li.append(el('strong',title+' — '),document.createTextNode(script));$('transcript').append(li)}
for(const [j,q] of lesson.questions.entries()){
 const section=el('section'),feedback=el('p','Bir yanıt seç.');feedback.setAttribute('aria-live','polite');section.append(el('h3',(j+1)+'. '+q.q));
 for(const [i,a] of q.answers.entries()){const button=el('button',a[0]);button.type='button';button.onclick=()=>{const r=answerResult(q,i);feedback.textContent=r.feedback;feedback.className=r.correct?'good':'warn';for(const b of section.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===button))};button.setAttribute('aria-pressed','false');section.append(button)}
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
$('resetScene').onclick=()=>{showCue(index);view.pitch=.43;view.distance=18;syncControls()};
if(key==='2'){
 for(const [name,patch] of [['Kablo ve koşma',{cableHazard:true,running:true,tools:false}],['Hasarlı ölçü cihazı',{damaged:true}],['Kapalı acil çıkış',{blocked:true}],['İş sonu düzeni',{cleanup:false,tools:false}]]){
 const b=el('button',name);b.onclick=()=>{manual();state={energyOff:true,panelClosed:true,inspectionCurrent:true,ppe:true,riskReview:true,...lesson.cues[4][2],...patch};elapsed=0;syncControls()};$('scenarios').append(b)
 }
}
if(key==='3'){for(const [name,patch] of [['Kontrol kaydı eksik',{inspectionCurrent:false}],['KKD eksik',{ppe:false}],['Risk ve pano kontrolü',{riskReview:false,panelClosed:false}],['Öğretmen değerlendirmesi',{supervisor:false}]]){const b=el('button',name);b.onclick=()=>{manual();state={...lesson.cues[5][2],...patch};elapsed=0;syncControls()};$('scenarios').append(b)}}
function frame(now){if(closed)return;const dt=lastTime?Math.min(.05,(now-lastTime)/1000):0;lastTime=now;if(playing&&!document.hidden&&renderer){elapsed+=dt;redraw()}raf=requestAnimationFrame(frame)}
window.addEventListener('pagehide',()=>{closed=true;cancelAnimationFrame(raf);stopVoice();renderer?.dispose()},{once:true});
document.addEventListener('visibilitychange',()=>{lastTime=0;if(document.hidden)stopVoice('Sekme gizlendiği için anlatım durdu.')});
if(synth?.addEventListener)synth.addEventListener('voiceschanged',()=>{if(voicePhase==='idle')voiceStatus(selectLocalTurkish(synth.getVoices())?'Yerel Türkçe ses bulundu; başlatmak için oynat.':'Yerel Türkçe ses bulunamadı.')});
$('otherLesson').href='lesson.html?lesson='+(key==='3'?'2':String(Number(key)+1));$('otherLesson').textContent=key==='3'?'Önceki konu: Atölye ve Laboratuvar Kuralları':'Sonraki konu adayı: '+window.EDU_R4_LESSONS[String(Number(key)+1)].title;
showCue(0);if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){playing=false;$('playScene').textContent='3D hareketi sürdür'}raf=requestAnimationFrame(frame);
})();
