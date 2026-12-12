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
const $=id=>document.getElementById(id),requested=new URLSearchParams(location.search).get('lesson'),key=['1','2','3'].includes(requested)?requested:'1',baseLesson=window.EDU_R4_LESSONS?.[key],lesson=key==='1'&&baseLesson?{...baseLesson,questions:[...baseLesson.questions,...window.EDU_FIRST_STUDY.extra]}:baseLesson;
if(!lesson){$('status').textContent='Ders kaynağı yüklenemedi.';return}
const synth=window.speechSynthesis,first=key==='1'?window.EDU_FIRST:null;
if(first)document.body.classList.add('first-pilot');
let index=0,state={...lesson.cues[0][2]},view={yaw:-.35,pitch:.55,distance:15.5,x:0,y:1.3,z:0},playing=true,closed=false,lastTime=0,elapsed=0,raf=0,utterance=null,voiceEpoch=0,voicePhase='idle',firstPlayer=null,firstPlayerKind=null,firstVoiceTarget='voiceStatus',firstVoiceAll=false,activeFocus=null,paragraph=0,sceneAvailable=false;
const fields=[['blocked','Çıkışın önü kapalı',true],['light','Aydınlatma açık',false],['air','Havalandırma açık',false],['tools','Araçlar düzenli',false],['supervisor','Öğretmen denetimi var',false],['cableHazard','Yerde kablo engeli var',true],['damaged','Hasarlı araç işaretlendi',true],['running','Öğrenci koşuyor',true],['notice','Uyarı levhası var',false],['cleanup','İş sonu temizlik düzeni hazır',false],['energyOff','Enerji kapalı (sanal gösterge)',false],['panelClosed','Pano güvenli kapalı durumda (sanal)',false],['inspectionCurrent','Periyodik kontrol kaydı mevcut (sanal)',false],['ppe','İşe uygun KKD seçildi (sanal)',false],['riskReview','İş öncesi riskler değerlendirildi (sanal)',false]];
const controls=new Map();
function el(tag,txt){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n}
function loadPreference(){try{return JSON.parse(localStorage.getItem('ElektrikEDU.voice.v1')||'{}')||{}}catch{return {}}}
const pref=loadPreference();
$('voiceEnabled').checked=pref.enabled!==false;$('captionsEnabled').checked=pref.captions!==false;
if([.75,.9,1,1.25,1.5].includes(pref.rate))$('rate').value=String(pref.rate);if(first&&pref.firstRateV2!==true)$('rate').value='.9';
if(Number.isFinite(pref.volume)&&pref.volume>=0&&pref.volume<=1)$('volume').value=String(pref.volume);
function savePreference(){try{localStorage.setItem('ElektrikEDU.voice.v1',JSON.stringify({enabled:$('voiceEnabled').checked,captions:$('captionsEnabled').checked,rate:Number($('rate').value),volume:Number($('volume').value),...(first?{firstRateV2:true,firstVoiceURI:$('firstVoiceSelect').value}:{firstRateV2:pref.firstRateV2,firstVoiceURI:pref.firstVoiceURI})}))}catch{}}
function voiceStatus(t){$('voiceStatus').textContent=t}
function stopVoice(message){if(firstPlayer)firstPlayer.stop();if(first){for(const n of $('caption').children)n.className='narration-part';$('taskSpeech').textContent='';$('quizSpeech').textContent=''}voiceEpoch++;const had=!!utterance;utterance=null;voicePhase='idle';if(had&&synth)try{synth.cancel()}catch{};updateVoiceButtons();if(message)voiceStatus(message)}
function updateVoiceButtons(){if(first){const busy=['playing','paused'].includes(voicePhase);$('listenAll').disabled=busy;$('speak').disabled=busy;$('pauseVoice').disabled=voicePhase!=='playing';$('resumeVoice').disabled=!['paused','interrupted'].includes(voicePhase);$('resumeVoice').textContent=voicePhase==='interrupted'?'Kaldığı bölümden devam':'Sürdür';$('stopVoice').disabled=voicePhase==='idle';return}$('speak').disabled=voicePhase!=='idle';$('pauseVoice').disabled=voicePhase!=='playing';$('resumeVoice').disabled=voicePhase!=='paused';$('stopVoice').disabled=voicePhase==='idle'}
function manual(){stopVoice('Serbest inceleme: öğretmen anlatımı durduruldu.')}
let boxZ=null,boxOpen=null,toolOpen=null,fanAngle=0,lastAnimation=0,camera=null,firstMotion=null;function redraw(){if(renderer&&phase!=='welcome'&&phase!=='quiz'&&phase!=='finish'){const target=state.blocked?-3:2.7;if(boxZ===null||!playing)boxZ=target;else boxZ+=(target-boxZ)*.19;if(first){const ease=(v,t)=>v===null||!playing?t:Math.abs(t-v)<.002?t:v+(t-v)*.18;boxOpen=ease(boxOpen,state.blocked?0:1);toolOpen=ease(toolOpen,state.tools?1:0);const dt=Math.max(0,Math.min(.15,elapsed-lastAnimation));lastAnimation=elapsed;firstMotion=window.EDU_FIRST_LIGHT.motion(firstMotion,state,dt,playing);fanAngle=firstMotion.fanAngle;if(!camera||!playing)camera={...view};else for(const k of ['yaw','pitch','distance','x','y','z'])camera[k]=ease(camera[k],view[k]);const shown={...state,boxOpen,toolOpen,fanAngle,lightLevel:firstMotion.lightLevel},actual={...camera,pitch:-Math.abs(camera.pitch)};renderer.draw(shown,actual,elapsed);updateMarker(shown,actual)}else renderer.draw({...state,boxZ},{...view,pitch:-Math.abs(view.pitch)},elapsed)}}
function updateMarker(s,v){if(!first)return;const dot=$('focusMarker'),canvas=$('scene');dot.hidden=true;if(!sceneAvailable||!$('showMarker').checked)return;const M=window.EDU_FIRST_INSPECT,p=M.project(M.anchor(activeFocus,s),v,canvas.width/canvas.height);if(!p)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const scale=Math.min(w/canvas.width,h/canvas.height),cw=canvas.width*scale,ch=canvas.height*scale;dot.style.left=((w-cw)/2+p.u*cw)+'px';dot.style.top=((h-ch)/2+p.v*ch)+'px';dot.hidden=false}
function selectParagraph(j,resetMotion=false){const groups=window.EDU_FIRST_NARRATION,M=window.EDU_FIRST_INSPECT,entry=M.sceneAt(first,groups,lesson.cues[index][2],index,j);if(!entry)return;paragraph=j;state=entry.state;activeFocus=entry.focus;view={...entry.view};if(resetMotion){boxOpen=toolOpen=null;camera=null;fanAngle=0;firstMotion=null}for(const [k,n] of Array.from($('caption').children).entries()){n.hidden=k!==j;n.className='narration-part'+(k===j?' spoken-current':'')}$('paragraphCount').textContent=(j+1)+' / '+groups[index].length;$('caption').parentElement.scrollTop=0;}
function updateInspection(){
 const issues=inspectState(state,key);$('inspection').replaceChildren();
 if(!issues.length)$('inspection').append(el('li','Seçili sanal koşullarda eksik görünmüyor. Bu sonuç gerçek iş güvenliği veya çalışma izni değildir.'));
 else for(const x of issues)$('inspection').append(el('li',x));
 $('inspectionCount').textContent=issues.length+' sanal uyarı';
}
function syncControls(){for(const [field,input] of controls)input.checked=!!state[field];$('yaw').value=String(view.yaw);$('pitch').value=String(view.pitch);$('distance').value=String(view.distance);updateInspection();redraw()}
function showCue(i,keepVoice=false){
 if(!keepVoice)stopVoice();index=clampCue(i,lesson.cues.length);const [title,script,scene,yaw]=lesson.cues[index];state={...(key==='1'?{}:{energyOff:true,panelClosed:true,inspectionCurrent:true,ppe:true,riskReview:true}),...scene};const p=window.EDU_GUIDE_R4.plans[key][index];view={yaw:-.32,pitch:.57,distance:p[5],x:p[2],y:p[3],z:p[4]};boxZ=null;elapsed=0;if(first){Object.assign(state,first.presets[index]);view={...first.views[index]};activeFocus=['wide','work','safety','tools','blocked'][index];boxOpen=toolOpen=null;firstMotion=null;lastAnimation=0;}
 $('cueTitle').textContent=(index+1)+' / '+lesson.cues.length+' — '+title;if(first){$('caption').replaceChildren();for(const chunk of window.EDU_FIRST_NARRATION[index].map(p=>p.text)){const p=el('span',chunk);p.className='narration-part';$('caption').append(p)}selectParagraph(0,true)}else $('caption').textContent=script;$('caption').hidden=!$('captionsEnabled').checked;
 $('previous').disabled=index===0;$('next').disabled=index===lesson.cues.length-1;syncControls();refreshGuide();if(!keepVoice)voiceStatus('Metni oku veya Dinle düğmesini kullan.');
}
function speak(){if(first){startFirstVoice(false);return}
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
for(const [i,[title,script]] of lesson.cues.entries()){const li=el('li');li.append(el('strong',title+' — '),document.createTextNode(first?window.EDU_FIRST_NARRATION[i].map(p=>p.text).join(' '):script));$('transcript').append(li)}
for(const [j,q] of lesson.questions.entries()){
 const section=el('section'),feedback=el('p','Bir yanıt seç.');section.dataset.question=String(j);feedback.setAttribute('aria-live','polite');section.append(el('h3',(j+1)+'. '+q.q));
 for(const [i,a] of q.answers.entries()){const button=el('button',a[0]);button.type='button';button.onclick=()=>{if(first)stopVoice();const r=answerResult(q,i);feedback.textContent=r.feedback;feedback.className=r.correct?'good':'warn';quizAnswers[j]=r.correct;quizChoices[j]=i;refreshGuide();for(const b of section.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===button))};button.setAttribute('aria-pressed','false');section.append(button)}
 section.append(feedback);$('quiz').append(section)
}
let renderer=null;
try{renderer=(first?first.create:window.EDU_WORKSHOP?.createWorkshop)?.($('scene'),t=>{ $('status').textContent=t; if(first){sceneAvailable=t.startsWith('CGI kalite');$('visualHealth').textContent=sceneAvailable?'3D görünüm · sanal eğitim modeli':t;if(!sceneAvailable)$('focusMarker').hidden=true}})||null}catch(e){$('status').textContent='3D başlatılamadı; açıklamalar kullanılabilir.';if(first)$('visualHealth').textContent=$('status').textContent}
for(const k of ['yaw','pitch','distance'])$(k).addEventListener('input',()=>{manual();view[k]=Number($(k).value);redraw()});
$('previous').onclick=()=>showCue(index-1);$('next').onclick=()=>showCue(index+1);$('speak').onclick=speak;
$('pauseVoice').onclick=()=>{if(first){firstPlayer?.pause();return}if(utterance&&voicePhase==='playing'){try{synth.pause();voicePhase='paused';updateVoiceButtons();voiceStatus('Anlatım duraklatıldı.')}catch{stopVoice('Ses duraklatılamadı.')}}};
$('resumeVoice').onclick=()=>{if(first){firstPlayer?.resume();return}if(utterance&&voicePhase==='paused'){try{synth.resume();voicePhase='playing';updateVoiceButtons();voiceStatus('Anlatım sürüyor.')}catch{stopVoice('Ses sürdürülemedi.')}}};
$('stopVoice').onclick=()=>stopVoice('Anlatım durduruldu.');$('repeat').onclick=speak;
for(const id of ['voiceEnabled','rate','volume'])$(id).addEventListener('change',()=>{savePreference();stopVoice('Ses tercihi değişti. İstersen yeniden başlat.')});
$('captionsEnabled').onchange=()=>{savePreference();$('caption').hidden=!$('captionsEnabled').checked};
$('playScene').onclick=()=>{playing=!playing;$('playScene').textContent=playing?'3D hareketi duraklat':'3D hareketi sürdür';lastTime=0};
$('resetScene').onclick=()=>{if(phase==='practice'){startPractice();return}if(first){manual();selectParagraph(paragraph,true);syncControls();refreshGuide()}else{showCue(index);syncControls()}};
if(key==='2'){
 for(const [name,patch] of [['Kablo ve koşma',{cableHazard:true,running:true,tools:false}],['Hasarlı ölçü cihazı',{damaged:true}],['Kapalı acil çıkış',{blocked:true}],['İş sonu düzeni',{cleanup:false,tools:false}]]){
 const b=el('button',name);b.onclick=()=>{manual();state={energyOff:true,panelClosed:true,inspectionCurrent:true,ppe:true,riskReview:true,...lesson.cues[4][2],...patch};elapsed=0;syncControls()};$('scenarios').append(b)
 }
}
if(key==='3'){for(const [name,patch] of [['Kontrol kaydı eksik',{inspectionCurrent:false}],['KKD eksik',{ppe:false}],['Risk ve pano kontrolü',{riskReview:false,panelClosed:false}],['Öğretmen değerlendirmesi',{supervisor:false}]]){const b=el('button',name);b.onclick=()=>{manual();state={...lesson.cues[5][2],...patch};elapsed=0;syncControls()};$('scenarios').append(b)}}
function frame(now){if(closed)return;const dt=lastTime?Math.min(first?.15:.05,Math.max(0,(now-lastTime)/1000)):0;lastTime=now;if(playing&&!document.hidden&&renderer&&['learn','practice'].includes(phase)){elapsed+=dt;if(now-lastDraw>=65){lastDraw=now;redraw()}}raf=requestAnimationFrame(frame)}
window.addEventListener('pagehide',()=>{closed=true;cancelAnimationFrame(raf);stopVoice();renderer?.dispose()},{once:true});
document.addEventListener('visibilitychange',()=>{lastTime=0;if(document.hidden)stopVoice('Sekme gizlendiği için anlatım durdu.')});
if(synth?.addEventListener)synth.addEventListener('voiceschanged',()=>{if(first){refreshVoiceChoices();return}if(voicePhase==='idle')voiceStatus(selectLocalTurkish(synth.getVoices())?'Yerel Türkçe ses bulundu; başlatmak için oynat.':'Yerel Türkçe ses bulunamadı.')});
$('otherLesson').href='lesson.html?lesson='+(key==='3'?'2':String(Number(key)+1));$('otherLesson').textContent=key==='3'?'Önceki konu: Atölye ve Laboratuvar Kuralları':'Sonraki konu adayı: '+window.EDU_R4_LESSONS[String(Number(key)+1)].title;

const plan=window.EDU_GUIDE_R4.plans[key],ex=window.EDU_GUIDE_R4.exercise[key];
let firstExperiment=null;const experiment=window.EDU_FIRST_EXPERIMENT;
let phase='welcome',question=0,quizAnswers={},quizChoices={},completedCue=-1,practiceDone=false,lastDraw=0;
const progressKey='Elektrik_EDU:guided:r4:'+key;let savedFirst=null,restoringFirst=false,saveUnavailable=false;

function refreshVoiceChoices(){
 if(!first)return;const s=$('firstVoiceSelect'),old=s.value||pref.firstVoiceURI||'',vs=window.EDU_FIRST_VOICE.voices(synth?.getVoices?.());s.replaceChildren();for(const v of vs){const o=el('option',v.name);o.value=v.voiceURI||v.name;s.append(o)}if(vs.some(v=>(v.voiceURI||v.name)===old))s.value=old;else if(vs.length)s.value=vs[0].voiceURI||vs[0].name;s.disabled=!vs.length;
 $('voiceQualityNote').textContent=recordingReady()?'Ders anlatımında kayıtlı ses kullanılır. Görev ve soru anlatımlarında cihazdaki yerel ses kullanılır.':vs.length?'Geçici seslendirme: cihazdaki yerel Türkçe ses. Profesör tonunda doğal ses kaydı henüz mevcut değil.':'Bu cihazda yerel Türkçe ses bulunamadı. Metin kullanılabilir.';
}
function voicePrefs(){
 if(!$('voiceEnabled').checked||!synth||typeof SpeechSynthesisUtterance!=='function')return null;
 const vs=window.EDU_FIRST_VOICE.voices(synth.getVoices()),selected=vs.find(v=>(v.voiceURI||v.name)===$('firstVoiceSelect').value)||vs[0];return selected?{voice:selected,rate:Number($('rate').value),volume:Number($('volume').value),pitch:1}:null
}
function recordingReady(){const groups=window.EDU_FIRST_NARRATION;return !!window.EDU_RECORDED_VOICE?.validate(window.EDU_FIRST_RECORDING,groups.flatMap((g,i)=>g.map((p,j)=>({...p,lesson:i,chunk:j}))))}
function initFirstPlayer(kind='local'){if(firstPlayer&&firstPlayerKind===kind)return;firstPlayer?.stop();firstPlayerKind=kind;const options={schedule:(f,ms)=>setTimeout(f,ms),unschedule:id=>clearTimeout(id),now:()=>performance.now(),onState:s=>{voicePhase=s;updateVoiceButtons();for(const id of ['taskVoicePause','quizVoicePause']){$(id).textContent=s==='paused'?'Sürdür':s==='interrupted'?'Kaldığı bölümden devam':'Duraklat';$(id).disabled=s==='idle'}},onStatus:t=>{$(firstVoiceTarget).textContent=t},onPart:p=>{
 if(p.lesson===undefined)return;if(p.lesson!==index){completedCue=Math.max(completedCue,p.lesson-1);showCue(p.lesson,true)}selectParagraph(p.chunk);syncControls();refreshGuide();
 },onDone:()=>{if(firstVoiceTarget==='voiceStatus'&&firstVoiceAll){completedCue=lesson.cues.length-1;startPractice();voiceStatus('Tam öğretmen anlatımı tamamlandı. Sanal görev seni bekliyor.');$('taskSpeech').textContent=firstPlayerKind==='recorded'?'Kayıtlı anlatım sonuna ulaşıldı.':'Beş öğretim bölümünün tüm anlatım parçaları yerel ses motoruna iletildi.'}else $(firstVoiceTarget).textContent='Anlatım tamamlandı.'}};firstPlayer=kind==='recorded'?window.EDU_RECORDED_VOICE.create({...options,media:$('firstRecordedAudio'),manifest:window.EDU_FIRST_RECORDING}):window.EDU_FIRST_VOICE.create({...options,synth,Utterance:SpeechSynthesisUtterance})}
function startFirstVoice(all){
 if(phase!=='learn'||!$('voiceEnabled').checked)return;const recorded=recordingReady(),p=recorded?{rate:Number($('rate').value),volume:Number($('volume').value)}:voicePrefs();if(!p){voiceStatus('Türkçe ses kullanılamıyor; metinle devam edebilirsin.');return}
 stopVoice();if(all)showCue(0);else{selectParagraph(0,true);syncControls();refreshGuide()}firstVoiceTarget='voiceStatus';firstVoiceAll=all;let parts=[];
 for(const i of all?lesson.cues.map((_,i)=>i):[index])window.EDU_FIRST_NARRATION[i].forEach((p,j)=>parts.push({...p,lesson:i,chunk:j}));
 initFirstPlayer(recorded?'recorded':'local');firstPlayer.start(parts,p)
}
function speakExtra(text,id){const p=voicePrefs();if(!p){$(id).textContent='Yerel Türkçe ses kullanılamıyor.';return}stopVoice();firstVoiceTarget=id;firstVoiceAll=false;initFirstPlayer();firstPlayer.start(window.EDU_FIRST_VOICE.paragraphs(text).map(text=>({text,pause:420})),p)}
function firstActions(){if(!first)return;const root=$('focusActions');root.replaceChildren();if(phase!=='learn')return;for(const [k,label] of first.actions[index]){const labels={light:state.light?'Işığı kapat':'Işığı aç',air:state.air?'Fanı durdur':'Fanı çalıştır',tools:state.tools?'Araçları dağıt':'Araçları topla',supervisor:state.supervisor?'Denetimi kaldır':'Öğretmen denetimini göster',blocked:state.blocked?'Kutuyu kaldır':'Çıkışa kutu koy'};let b=el('button',labels[k]||label);b.type='button';if(k in labels)b.setAttribute('aria-pressed',String(!!state[k]));else b.setAttribute('aria-pressed',String(activeFocus===k));b.onclick=()=>{manual();if(k in labels)state[k]=!state[k];if(first.focusViews[k]){activeFocus=k;view={...first.focusViews[k]}}syncControls();refreshGuide()};root.append(b)}}
if(first){
 $('focusInfo').hidden=false;$('paragraphNav').hidden=false;$('lightCompare').onclick=()=>{manual();activeFocus='light';view={...first.focusViews.light};state.light=!state.light;syncControls();refreshGuide()};$('fanCompare').onclick=()=>{manual();activeFocus='air';view={...first.focusViews.air};state.air=!state.air;syncControls();refreshGuide()};$('showMarker').checked=true;$('markerOption').hidden=false;$('showMarker').onchange=()=>redraw();$('paragraphPrev').onclick=()=>{manual();selectParagraph(paragraph-1,true);syncControls();refreshGuide()};$('paragraphNext').onclick=()=>{manual();selectParagraph(paragraph+1);syncControls();refreshGuide()};refreshVoiceChoices();$('voiceSourceLabel').hidden=false;$('voiceSourceLabel').textContent=recordingReady()?'Kayıtlı öğretmen anlatımı · çevrimdışı':'Geçici cihaz sesi · doğal profesör kaydı henüz eklenmedi';$('voiceChoiceBox').hidden=false;$('firstVoiceSelect').onchange=()=>{stopVoice();savePreference()};for(const id of ['taskVoicePause','quizVoicePause']){$(id).hidden=false;$(id).disabled=true;$(id).onclick=()=>{if(firstPlayer?.state==='playing')firstPlayer.pause();else firstPlayer?.resume()}}for(const id of ['taskVoiceStop','quizVoiceStop']){$(id).hidden=false;$(id).onclick=()=>stopVoice()}
 $('listenAll').hidden=false;$('listenAll').textContent='▶ Baştan sona dinle';$('listenAll').onclick=()=>startFirstVoice(true);$('focusActions').hidden=false;$('visualHealth').hidden=false;$('distance').min='3';$('pitch').min='.1';$('listenTask').hidden=false;$('listenQuestion').hidden=false;
 $('listenTask').onclick=()=>speakExtra(ex.prompt+(state[ex.field]===ex.target?' '+ex.why:''),'taskSpeech');$('listenQuestion').onclick=()=>{const q=lesson.questions[question];let msg=q.q+' '+q.answers.map((a,i)=>'Seçenek '+(i+1)+'. '+a[0]).join('. ');if(Number.isInteger(quizChoices[question]))msg+=' '+q.answers[quizChoices[question]][2];speakExtra(msg,'quizSpeech')};
 for(const [id,buttonId] of [['cameraDialog','openCamera'],['transcriptDialog','openTranscript'],['voiceDialog','openVoice'],['detailDialog','openDetails']]){
 const box=$(id);$(buttonId).hidden=false;$(buttonId).onclick=()=>{box.showModal()};box.querySelector('button.close-dialog').onclick=()=>box.close();
 }
 // Move the existing controls, transcript and source information into separate dialogs only for lesson one.
 for(const [from,to] of [['cameraDetails','cameraBody'],['transcriptDetails','transcriptBody'],['voiceDetails','voiceBody'],['sourceDetails','detailBody'],['explainDetails','detailBody']]){const n=$(from);$(to).append(n);n.open=true}
}

function persist(){if(first&&(restoringFirst||phase==='welcome'))return;const payload={completedCue,practiceDone,quizChoices:{...quizChoices},phase,question,index,...(first?{schema:2,paragraph}:{})};if(first)savedFirst=window.EDU_FIRST_STUDY.restore(payload,window.EDU_FIRST_NARRATION,lesson.questions);try{localStorage.setItem(progressKey,JSON.stringify(payload));saveUnavailable=false}catch{if(first)saveUnavailable=true}if(first)$('checkpointStatus').textContent=saveUnavailable?'Bu tarayıcı yerel kayda izin vermiyor; ders açık kaldığı sürece ilerleyebilirsin.':'İlerleme bu tarayıcıda yerel olarak kaydedildi.'}
function refreshFirstExperiment(){
if(!first)return;const box=$('sceneConditions');box.hidden=false;box.replaceChildren();
for(const c of experiment.conditions(state)){const n=el('div');n.className='condition '+(c.ok?'condition-ok':'condition-risk');n.append(el('strong',c.title),el('span',(c.ok?'✓ ':'! ')+c.label));box.append(n)}
const root=$('experimentSteps');root.hidden=phase!=='practice';root.replaceChildren();if(phase!=='practice'||!firstExperiment)return;
const e=firstExperiment,cmp=experiment.compare(e,state);
function choice(t,fn,selected){const b=el('button',t);b.type='button';b.className='experiment-choice';b.setAttribute('aria-pressed',String(selected));b.onclick=fn;return b}
const p=el('section');p.append(el('h3','1 · Tahmin et'),el('p','Işık ve fan açıkken kutuyu kaldırırsak geçiş yolunun durumu ne olur?'));
['Geçiş yolu açılır.','Hiçbir şey değişmez.'].forEach((t,i)=>p.append(choice(t,()=>{manual();e.prediction=i;refreshGuide()},e.prediction===i)));root.append(p);if(e.prediction===null)return;
const q=el('section');q.append(el('h3','2 · Gözlemle'),el('p','Diğer koşulları değiştirmeden kutuyu kaldır. Sonuçları karşılaştır.'));
const table=el('table'),hr=el('tr');['Koşul','Önce','Şimdi'].forEach(t=>hr.append(el('th',t)));table.append(hr);
cmp.before.forEach((c,i)=>{const tr=el('tr');tr.append(el('th',c.title),el('td',c.label),el('td',cmp.after[i].label));if(cmp.changed.includes(c.key))tr.className='condition-changed';table.append(tr)});q.append(table);root.append(q);
if(!e.observed){if(!state.blocked)q.append(el('p','Kutuyu başka bir kontrolle kaldırdın. Yeniden dene düğmesiyle deney koşullarını sıfırla.'));return}
if(!cmp.controlled){q.append(el('p','Deneyde yalnız geçiş yolu değişmeli. Yeniden dene ve diğer koşulları değiştirme.'));return}
q.append(el('p',e.prediction===0?'Tahminin gözlemle uyuştu.':'Tahminin farklıydı; kutu kaldırılınca yol açıldı.'));
const z=el('section');z.append(el('h3','3 · Nedenini açıkla'),el('p','Neden yalnızca geçiş yolu değişti?'));
['Kutu fiziksel engeldi; ışık ve fan onu kaldırmaz.','Işık açıkken çıkış her durumda güvenlidir.'].forEach((t,i)=>z.append(choice(t,()=>{manual();e.reason=i;refreshGuide()},e.reason===i)));
if(e.reason!==null)z.append(el('p',e.reason===0?'Doğru. Her çevresel önlemin ayrı görevi vardır.':'Bir daha düşün: ışık ve fan çalışsa bile kutu geçişi engelleyebilir.'));root.append(z)
}
function refreshGuide(){if(!$('phaseLabel'))return;if(first){$('resumeLesson').hidden=phase!=='welcome'||!savedFirst;$('resumeDescription').textContent=savedFirst?window.EDU_FIRST_STUDY.description(savedFirst,window.EDU_FIRST_NARRATION,lesson.cues.map(c=>c[0]),lesson.questions.length):'';}const learn=phase==='learn',practice=phase==='practice',quiz=phase==='quiz',finish=phase==='finish';$('welcome').hidden=phase!=='welcome';$('learning').hidden=!(learn||practice);$('teachBody').hidden=!learn;$('task').hidden=!practice;$('assessment').hidden=!quiz;$('finish').hidden=!finish;
const total=lesson.cues.length+2,done=Math.max(0,completedCue+1)+(practiceDone?1:0)+(lesson.questions.every((_,i)=>quizAnswers[i]===true)?1:0);$('progress').value=Math.round(100*done/total);$('progressText').textContent=done+' / '+total+' öğrenme adımı';$('phaseLabel').textContent=phase==='welcome'?'BAŞLANGIÇ':learn?'KEŞFET · '+(index+1)+' / '+lesson.cues.length:practice?'UYGULA':quiz?'PEKİŞTİR · '+(question+1)+' / '+lesson.questions.length:'DERS SONU';
$('stageTitle').textContent=phase==='welcome'?'Derse hoş geldin':learn?lesson.cues[index][0]:practice?ex.title:quiz?'Bilgini kontrol et':'Bir sonraki konuya hazırsın';
$('stageHint').textContent=phase==='welcome'?'Önce konuyu keşfet, sonra tek bir sanal görev yap, en son bilgini kontrol et.':learn?'Sahneyi gözlemle, kısa açıklamayı oku veya dinle. Hazır olduğunda ilerle.':practice?'Bu görevde yalnız ilgili güvenlik koşulunu değiştir.':quiz?'Her soruda gerekçeyi okuyup doğru cevaba ulaş.':'Tamamladığın adımları gözden geçirebilirsin.';
$('focusName').textContent=first?(practice?'Geçiş yolu ve kutu':first.focusLabels[activeFocus]||plan[index][0]):practice?ex.title:plan[index][0];$('deep').textContent=first?'Bu bölümde gördüğün değişiklikleri aşağıdaki düğmelerle inceleyebilirsin.':plan[index][1];if(first){firstActions();$('focusActions').hidden=!learn;$('visualHint').textContent=practice?'Kutuyu güvenli depolama alanına taşı.':index===1?'Işık ve fanı ayrı ayrı deneyebilirsin.':index===3?'Araç düzenini değiştir ve farkı gözle.':index===4?'Geçiş yolunu açık ve kapalı durumlarda karşılaştır.':'İncelemek istediğin alanı seç.'}$('taskTitle').textContent=ex.title;$('taskPrompt').textContent=ex.prompt;$('taskAction').textContent=ex.action;
if(first){$('environmentCompare').hidden=!(learn&&index===1);$('lightCompare').textContent=state.light?'Işığı kapat ve karşılaştır':'Işığı aç ve karşılaştır';$('fanCompare').textContent=state.air?'Fanı durdur ve karşılaştır':'Fanı çalıştır ve karşılaştır';$('lightCompare').setAttribute('aria-pressed',String(state.light));$('fanCompare').setAttribute('aria-pressed',String(state.air));refreshFirstExperiment();const d=window.EDU_FIRST_INSPECT.description(activeFocus,state);$('focusInfoTitle').textContent=d.title;$('focusInfoText').textContent=d.text;$('focusInfoStatus').textContent=d.status||'';$('focusInfoStatus').hidden=!d.status;$('paragraphPrev').disabled=paragraph===0;$('paragraphNext').disabled=paragraph===window.EDU_FIRST_NARRATION[index].length-1;}
if(practice){const ok=state[ex.field]===ex.target;$('taskAction').disabled=ok||(first&&firstExperiment?.prediction==null);$('taskResult').textContent=first&&firstExperiment?.prediction==null?'Önce tahminini seç.':ok?ex.why:'Önce görevdeki güvenlik durumunu düzelt.';$('taskResult').className=ok?'good':'warn'}
for(const node of $('quiz').children)node.hidden=Number(node.dataset.question)!==question;
$('quizHint').textContent=quizAnswers[question]===true?'Doğru! Gerekçeyi inceleyip ilerleyebilirsin.':'Bir yanıt seç; gerekçeyi oku ve gerektiğinde yeniden dene.';
$('backStep').disabled=phase==='welcome';$('advance').hidden=finish;$('advance').disabled=practice?(first?!experiment.complete(firstExperiment,state):state[ex.field]!==ex.target):quiz?quizAnswers[question]!==true:false;
$('advance').textContent=phase==='welcome'?(first&&savedFirst?'Baştan başla →':'Derse başla →'):learn?(first&&paragraph<window.EDU_FIRST_NARRATION[index].length-1?'Sonraki anlatım →':index===lesson.cues.length-1?'Uygulamaya geç →':'Sonraki bölüm →'):practice?'Sorulara geç →':quiz?(question===lesson.questions.length-1?'Dersi tamamla ✓':'Sonraki soru →'):'';
$('stepCount').textContent=learn?(first?'Anlatım '+(window.EDU_FIRST_NARRATION.slice(0,index).reduce((n,g)=>n+g.length,0)+paragraph+1)+' / '+window.EDU_FIRST_NARRATION.flat().length:'Bölüm '+(index+1)+' / '+lesson.cues.length):quiz?'Soru '+(question+1)+' / '+lesson.questions.length:'';
$('finishSummary').textContent=lesson.questions.filter((_,i)=>quizAnswers[i]===true).length+' / '+lesson.questions.length+' soru doğru tamamlandı.';
const nav=$('path');nav.replaceChildren();const add=(label,active,done,enabled,go)=>{const b=el('button',(done?'✓ ':'')+label);b.type='button';b.disabled=!enabled;if(active)b.setAttribute('aria-current','step');if(done)b.className='done';b.onclick=go;nav.append(b)};
add('Başlangıç',phase==='welcome',completedCue>=0,true,()=>setPhase('welcome'));
lesson.cues.forEach((c,i)=>add((i+1)+'. '+c[0],learn&&i===index,i<=completedCue,i<=completedCue+1,()=>{phase='learn';showCue(i);refreshGuide()}));
add('Sanal görev',practice,practiceDone,completedCue===lesson.cues.length-1,()=>startPractice());add('Konu soruları',quiz,lesson.questions.every((_,i)=>quizAnswers[i]===true),practiceDone,()=>{question=0;setPhase('quiz')});persist()}
function setPhase(p){stopVoice();phase=p;refreshGuide();if(['learn','practice'].includes(p))redraw();window.scrollTo(0,0)}
function startPractice(){phase='practice';firstExperiment=null;showCue(lesson.cues.length-1);state[ex.field]=ex.initial;if(first){activeFocus='blocked';view={...first.focusViews.blocked};boxOpen=0;camera=null;firstMotion=null;firstExperiment=experiment.initial(state)}if(key==='2')state.deviceRemoved=false;boxZ=null;syncControls();refreshGuide();window.scrollTo(0,0)}
$('taskAction').onclick=()=>{if(first&&firstExperiment?.prediction==null)return;manual();state[ex.field]=ex.target;if(first&&firstExperiment)firstExperiment.observed=true;if(key==='2')state.deviceRemoved=true;syncControls();refreshGuide()};
$('taskReset').onclick=startPractice;
$('advance').onclick=()=>{if(first)stopVoice();if(phase==='welcome'){if(first){completedCue=-1;practiceDone=false;quizAnswers={};quizChoices={};savedFirst=null;clearFirstQuestions()}phase='learn';showCue(0)}else if(phase==='learn'){if(first&&paragraph<window.EDU_FIRST_NARRATION[index].length-1){selectParagraph(paragraph+1);syncControls();refreshGuide();return}completedCue=Math.max(completedCue,index);if(index+1<lesson.cues.length)showCue(index+1);else startPractice()}else if(phase==='practice'&&state[ex.field]===ex.target&&(!first||experiment.complete(firstExperiment,state))){practiceDone=true;question=0;setPhase('quiz')}else if(phase==='quiz'&&quizAnswers[question]===true){if(question+1<lesson.questions.length){question++;refreshGuide()}else if(lesson.questions.every((_,i)=>quizAnswers[i]===true))setPhase('finish');else{question=lesson.questions.findIndex((_,i)=>quizAnswers[i]!==true);refreshGuide()}}refreshGuide()};
$('backStep').onclick=()=>{if(first)stopVoice();if(phase==='learn'){if(first&&paragraph>0){selectParagraph(paragraph-1,true);syncControls()}else if(index>0){showCue(index-1);if(first){selectParagraph(window.EDU_FIRST_NARRATION[index].length-1,true);syncControls()}}else setPhase('welcome')}else if(phase==='practice'){phase='learn';showCue(lesson.cues.length-1);if(first){selectParagraph(window.EDU_FIRST_NARRATION[index].length-1,true);syncControls()}}else if(phase==='quiz'){if(question>0){question--;refreshGuide()}else startPractice()}else if(phase==='finish'){question=lesson.questions.length-1;setPhase('quiz')}refreshGuide()};
function clearFirstQuestions(){for(const section of $('quiz').children){for(const b of section.querySelectorAll('button'))b.setAttribute('aria-pressed','false');const feedback=section.children[section.children.length-1];feedback.textContent='Bir yanıt seç.';feedback.className=''}}
function restoreFirst(){const s=savedFirst;if(!s)return;restoringFirst=true;try{completedCue=s.completedCue;practiceDone=s.practiceDone;quizAnswers={};quizChoices={};clearFirstQuestions();for(const [j,i] of Object.entries(s.quizChoices))$('quiz').children[Number(j)].querySelectorAll('button')[i].click();if(s.phase==='practice')startPractice();else if(s.phase==='quiz'||s.phase==='finish'){question=s.question;setPhase(s.phase)}else{phase='learn';showCue(s.index);selectParagraph(s.paragraph,true);syncControls()}}finally{restoringFirst=false;refreshGuide()}}
$('nextCourse').href=key==='3'?'../r5/lesson.html':'lesson.html?lesson='+String(Number(key)+1);$('nextCourse').textContent=key==='3'?'Sıradaki ders: Riskler ve kazalar →':'Sıradaki ders: '+window.EDU_R4_LESSONS[String(Number(key)+1)].title+' →';
if(first){try{savedFirst=window.EDU_FIRST_STUDY.restore(JSON.parse(localStorage.getItem(progressKey)||'null'),window.EDU_FIRST_NARRATION,lesson.questions)}catch{saveUnavailable=true}$('checkpointStatus').hidden=false;$('checkpointStatus').textContent=saveUnavailable?'Yerel ilerleme kaydı erişilebilir değil.':'İlerlemen bu tarayıcıda saklanabilir.';$('resumeLesson').onclick=restoreFirst;$('firstRecap').hidden=false;for(const [title,body] of window.EDU_FIRST_STUDY.recap){const box=el('div');box.append(el('strong',title),el('p',body));$('firstRecap').append(box)}}else try{const saved=JSON.parse(localStorage.getItem(progressKey)||'null');if(saved&&Number.isInteger(saved.completedCue)){completedCue=Math.max(-1,Math.min(lesson.cues.length-1,saved.completedCue));practiceDone=completedCue===lesson.cues.length-1&&saved.practiceDone===true;if(practiceDone&&saved.quizChoices){for(let j=0;j<lesson.questions.length;j++){const i=saved.quizChoices[j];if(Number.isInteger(i)&&i>=0&&i<lesson.questions[j].answers.length){$('quiz').children[j].querySelectorAll('button')[i].click()}}}}}catch{}

showCue(0);if(first)updateVoiceButtons();if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){playing=false;$('playScene').textContent='3D hareketi sürdür'}raf=requestAnimationFrame(frame);
})();
