'use strict';
function spread(values){return values.length<2?null:Math.max(...values)-Math.min(...values)}
function contact(s){return s.present&&Math.abs(s.gap-s.size)<.005}
function canRecord(s){return contact(s)&&s.locked}
(function(){
const L=window.EDU_R12,M=window.EDU_R12_MODEL,$=id=>document.getElementById(id),el=(tag,txt)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n},fmt=(v,n=2)=>Number(v).toLocaleString('tr-TR',{minimumFractionDigits:n,maximumFractionDigits:n}),synth=window.speechSynthesis;
const s={mode:'outer',n:100,digital:false,gap:17.08,size:17.08,error:0,tare:0,locked:false,exploded:false,present:true};
const samples=L.practice.samples,labels={outer:'Dış çap',inner:'İç çap',length:'Uzunluk',depth:'Derinlik'};
let selected='lamba',view={yaw:0,pitch:.10,distance:10.8},renderer=null,frame=0,closed=false,cue=0,epoch=0,u=null,phase='idle',records=new Map(),answers=new Map(),reveal=true,quizMode=false;
const getSample=()=>samples[s.mode].find(x=>x[0]===selected);
function say(t){$('voiceStatus').textContent=t}
function voiceButtons(){$('speak').disabled=phase==='playing';$('pause').disabled=phase!=='playing';$('resume').disabled=phase!=='paused';$('stop').disabled=phase==='idle'}
function cancel(t){window.EDU_GUIDED_AUDIO.stop();epoch++;if(u&&synth)try{synth.cancel()}catch{};u=null;phase='idle';voiceButtons();if(t)say(t)}
function draw(){renderer?.draw(s,view,0)}
function populate(){const list=samples[s.mode];if(!list.some(x=>x[0]===selected))selected=list[0][0];$('sample').replaceChildren();for(const p of list){const o=el('option',p[1]);o.value=p[0];$('sample').append(o)}$('sample').value=selected;s.size=getSample()[2];s.sampleId=selected}
function recordTable(){
 for(const mode of ['length','outer','depth','inner']){const body=$(mode+'Rows');body.replaceChildren();for(const p of samples[mode]){const list=records.get(p[0])||[],tr=el('tr');tr.append(el('th',p[1]),el('td',list.length?list.map(r=>fmt(r.raw)).join(' / '):'—'),el('td',list.length?list.map(r=>fmt(r.corrected)).join(' / '):'—'),el('td',list.length<2?'—':fmt(spread(list.map(r=>r.corrected)))));body.append(tr)}}
 $('recordCount').textContent=[...records.values()].reduce((n,r)=>n+r.length,0)+' ölçüm kaydı; '+records.size+' / 17 numune. Tekrar yayılımı sanal model verisidir.';
}
function scale(){
 const {r,ticks}=M.scaleData(s),c=$('scaleCanvas'),ctx=c.getContext('2d');if(!ctx)return;
 const zoom=$('scaleZoom').checked,center=r.raw+r.k*r.vernierPitch,lo=zoom?Math.floor(center)-5:Math.floor(r.raw)-2,hi=zoom?lo+12:Math.ceil(r.raw+r.n*r.vernierPitch)+2,W=zoom?1100:Math.max(1100,(hi-lo)*27),H=170,x=m=>25+(m-lo)/(hi-lo)*(W-50);
 c.width=W;c.height=H;ctx.fillStyle='#dce3e7';ctx.fillRect(0,0,W,78);ctx.fillStyle='#bccbd3';ctx.fillRect(0,80,W,90);ctx.font='15px system-ui';ctx.textAlign='center';
 for(let j=lo;j<=hi;j++){ctx.strokeStyle='#263b47';ctx.beginPath();ctx.moveTo(x(j),76);ctx.lineTo(x(j),j%5===0?35:50);ctx.stroke();ctx.fillStyle='#263b47';ctx.fillText(String(j),x(j),27)}
 for(const t of ticks){if(t.x<lo||t.x>hi)continue;const active=reveal&&t.i===r.k;ctx.strokeStyle=active?'#157958':'#263b47';ctx.lineWidth=active?3:1;ctx.beginPath();ctx.moveTo(x(t.x),82);ctx.lineTo(x(t.x),t.i%5===0?125:111);ctx.stroke();ctx.fillStyle=ctx.strokeStyle;ctx.fillText(String(t.i),x(t.x),145)}
 ctx.lineWidth=1;if(reveal&&center>=lo&&center<=hi){ctx.strokeStyle='#157958';ctx.setLineDash([4,3]);ctx.beginPath();ctx.moveTo(x(center),29);ctx.lineTo(x(center),147);ctx.stroke();ctx.setLineDash([])}
}
function update(refreshTable=true){
 const r=M.reading(s),p=getSample();$('mode').value=s.mode;$('digital').checked=s.digital;$('resolution').value=String(s.n);$('resolution').disabled=s.digital||s.locked;$('gap').value=String(s.gap);$('gap').disabled=s.locked;$('error').value=String(s.error);$('error').disabled=s.locked;$('present').checked=s.present;$('present').disabled=s.locked;$('exploded').checked=s.exploded;$('lock').textContent=s.locked?'Kilidi aç':'Sabitleme vidasını kilitle';$('mode').disabled=$('sample').disabled=$('digital').disabled=s.locked;$('close').disabled=$('touch').disabled=s.locked;$('tare').disabled=s.locked||!s.digital||s.gap!==0;$('clearTare').disabled=s.locked||s.tare===0;
 $('gapOut').textContent=quizMode&&!reveal?'Gizli':fmt(s.gap)+' mm';$('errorOut').textContent=fmt(s.error)+' mm';$('sampleName').textContent=p[1]+' — '+labels[s.mode]+'; '+(s.present?'numune sahnede':'numune çıkarılmış');
 $('contact').textContent=!s.present?'Numune yok; sıfır kontrolü yapabilirsin.':contact(s)?'İdeal ölçüm yüzeyleri temas halinde.':s.gap<s.size?'Açıklık numune boyutundan küçük. '+(s.mode==='inner'?'İç çeneler duvarlara henüz ulaşmıyor.':'Modelde çakışma olabilir; bu geçerli bir ölçüm değil.'):'Açıklık numune boyutundan büyük. '+(s.mode==='inner'?'Modelde çakışma olabilir; bu geçerli ölçüm değil.':'Ölçüm yüzeyi boşlukta.');
 $('record').disabled=!canRecord(s);$('animate').disabled=s.locked;$('screen').hidden=!s.digital;$('screen').textContent=fmt(r.raw)+' mm';$('analog').hidden=s.digital;$('calculation').textContent=reveal||s.digital?'Ana '+r.main+' mm + '+r.k+' × '+fmt(r.q)+' mm = '+fmt(r.raw)+' mm':'Ana ve verniyer değerlerini kendin bulabilirsin.';
 $('correction').textContent=reveal||s.digital?'Kapalı çene göstergesi '+fmt(r.zero)+' mm; düzeltilmiş değer '+fmt(r.corrected)+' mm.':'Sonucu kontrol edince sıfır düzeltmesini göreceksin.';
 $('vernierPitch').textContent='N = '+r.n+', q = '+fmt(r.q)+' mm, verniyer aralığı '+fmt(r.vernierPitch)+' mm. Ana ölçek aralığı 1 mm.';
 $('reveal').textContent=reveal?'Sonucu gizle':'Sonucu göster';$('scaleZoom').disabled=!reveal;$('readGuess').disabled=s.digital||reveal;$('checkGuess').disabled=s.digital||reveal;scale();draw();if(refreshTable)recordTable();
}
function stopMotion(){cancelAnimationFrame(frame);frame=0}function unlock(){stopMotion();s.locked=false}
function chooseMode(v){unlock();s.mode=v;s.present=true;populate();s.gap=s.size}
$('mode').onchange=()=>{cancel('Serbest inceleme.');chooseMode($('mode').value);update()};
$('sample').onchange=()=>{stopMotion();selected=$('sample').value;s.size=getSample()[2];s.sampleId=selected;s.present=true;s.gap=Math.min(100,s.size+2);update()};
$('digital').onchange=()=>{stopMotion();s.digital=$('digital').checked;s.tare=0;update()};
$('resolution').onchange=()=>{stopMotion();s.n=Number($('resolution').value);update()};
$('gap').oninput=()=>{stopMotion();cancel('Serbest ölçüm.');s.gap=Number($('gap').value);update()};
$('error').oninput=()=>{stopMotion();s.error=Number($('error').value);s.tare=0;update()};
$('present').onchange=()=>{stopMotion();s.present=$('present').checked;update()};$('exploded').onchange=()=>{s.exploded=$('exploded').checked;update()};
$('close').onclick=()=>{stopMotion();s.present=false;s.gap=0;update()};$('touch').onclick=()=>{stopMotion();s.present=true;s.gap=s.size;update()};
$('lock').onclick=()=>{stopMotion();s.locked=!s.locked;update()};$('tare').onclick=()=>{stopMotion();if(s.digital&&s.gap===0&&!s.locked){s.tare=s.error;update()}};$('clearTare').onclick=()=>{stopMotion();s.tare=0;update()};
$('scaleZoom').onchange=scale;$('reveal').onclick=()=>{reveal=!reveal;quizMode=!reveal;$('guessFeedback').textContent='';if(!reveal)$('scaleZoom').checked=false;update()};
$('checkGuess').onclick=()=>{const v=Number($('readGuess').value.replace(',','.'));if(!$('readGuess').value.trim()||!Number.isFinite(v)){$('guessFeedback').textContent='Bir milimetre değeri yazabilirsin.';return}const r=M.reading(s);$('guessFeedback').textContent=Math.abs(v-r.raw)<.00001?'Evet, gösterge değerini doğru okudun.':'Ana cetvelin son tam milimetresini ve çakışan çizgiyi yeniden incele. Bu soru düzeltilmemiş gösterge değerini soruyor.'};
$('example').onclick=()=>{stopMotion();cancel();Object.assign(s,{mode:'outer',n:100,digital:false,error:0,tare:0,locked:false,present:true,gap:17.08,exploded:false});selected='lamba';populate();reveal=true;quizMode=false;update()};
$('record').onclick=()=>{if(!canRecord(s))return;const list=records.get(selected)||[],r=M.reading(s);if(list.length>=3){$('recordMessage').textContent='Bu numunenin üç kaydı dolu. İstersen ölçüm tablosunu temizleyebilirsin.';return}records.set(selected,[...list,{raw:r.raw,corrected:r.corrected,q:r.q,zero:r.zero}]);$('recordMessage').textContent=pName()+' kaydedildi. '+(list.length+1)+'/3 tekrar.';recordTable()};function pName(){return getSample()[1]}
$('clearRecords').onclick=()=>{records.clear();$('recordMessage').textContent='Bu oturumun ölçüm kayıtları temizlendi.';recordTable()};
$('title').textContent=L.title;for(const g of L.goals)$('goals').append(el('li',g));for(const [h,p] of L.sections){const d=el('section');d.append(el('h3',h),el('p',p));$('explain').append(d)}for(const st of L.practice.steps)$('steps').append(el('li',st));
for(const [i,q] of L.questions.entries()){const d=el('section'),f=el('p','Bir seçenek seçebilirsin.');f.setAttribute('aria-live','polite');d.append(el('h3',(i+1)+'. '+q[0]));for(const [j,v] of q[1].entries()){const b=el('button',v);b.setAttribute('aria-pressed','false');b.onclick=()=>{const ok=j===q[2];answers.set(i,ok);f.textContent=(ok?'Evet, doğru. ':'Bir ayrıntıya daha bakalım. ')+q[3];f.className=ok?'good':'warn';for(const x of d.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));$('quizCount').textContent=[...answers.values()].filter(Boolean).length+' / '+L.questions.length+' doğru.'};d.append(b)}d.append(f);$('quiz').append(d)}
$('reflectionLabel').textContent=L.practice.reflection;
for(const [i,c] of L.cues.entries()){const o=el('option',c[1]);o.value=String(i);$('cue').append(o);$('transcript').append(el('li',c[1]+' — '+c[2]))}
function show(i){cancel();cue=Math.max(0,Math.min(L.cues.length-1,i));const c=L.cues[cue];chooseMode(c[3]);s.exploded=c[0]==='parts';s.digital=c[0]==='digital';s.tare=0;if(c[0]==='zero'){s.present=false;s.gap=0;s.error=.05}else if(c[0]==='example'){$('example').onclick()}else s.error=0;$('cue').value=String(cue);$('caption').textContent=c[2];$('caption').hidden=!$('captions').checked;$('prev').disabled=cue===0;$('next').disabled=cue===L.cues.length-1;reveal=true;quizMode=false;update();say('Bu bölümü okuyabilir veya dinleyebilirsin.');window.EDU_GUIDED_AUDIO.afterCue()}
function save(){try{localStorage.setItem('ElektrikEDU.voice.v1',JSON.stringify({enabled:$('voiceEnabled').checked,captions:$('captions').checked,rate:Number($('rate').value),volume:Number($('volume').value)}))}catch{}}
try{const p=JSON.parse(localStorage.getItem('ElektrikEDU.voice.v1')||'{}')||{};$('voiceEnabled').checked=p.enabled!==false;$('captions').checked=p.captions!==false;if([.75,1,1.25,1.5].includes(p.rate))$('rate').value=String(p.rate);if(Number.isFinite(p.volume)&&p.volume>=0&&p.volume<=1)$('volume').value=String(p.volume)}catch{}
function start(){if(!$('voiceEnabled').checked){say('Ses kapalı.');return}const v=synth?.getVoices().find(v=>v.localService===true&&/^tr(?:[-_]TR)?$/i.test(v.lang||''));if(!v||typeof SpeechSynthesisUtterance!=='function'){say('Yerel Türkçe ses bulunamadı; metin kullanılabilir.');return}cancel();const token=++epoch;u=new SpeechSynthesisUtterance(L.cues[cue][2]);u.voice=v;u.lang='tr-TR';u.rate=Number($('rate').value);u.volume=Number($('volume').value);phase='playing';voiceButtons();u.onstart=()=>{if(token===epoch)say('Yerel Türkçe ses: '+v.name)};u.onend=()=>{if(token===epoch)cancel('Bölüm bitti.')};u.onerror=()=>{if(token===epoch)cancel('Ses oynatılamadı; metin kullanılabilir.')};try{synth.speak(u)}catch{cancel('Ses başlatılamadı.')}}
$('cue').onchange=()=>show(Number($('cue').value));$('prev').onclick=()=>show(cue-1);$('next').onclick=()=>show(cue+1);$('speak').onclick=$('repeat').onclick=start;$('stop').onclick=()=>cancel('Anlatım durdu.');$('pause').onclick=()=>{if(phase==='playing')try{synth.pause();phase='paused';voiceButtons()}catch{cancel()}};$('resume').onclick=()=>{if(phase==='paused')try{synth.resume();phase='playing';voiceButtons()}catch{cancel()}};
$('captions').onchange=()=>{save();$('caption').hidden=!$('captions').checked};for(const k of ['rate','volume','voiceEnabled'])$(k).onchange=()=>{save();cancel('Ses ayarı değişti.')};
for(const k of ['yaw','pitch','distance'])$(k).oninput=()=>{view[k]=Number($(k).value);draw()};
$('resetView').onclick=()=>{view={yaw:0,pitch:.10,distance:10.8};for(const k of ['yaw','pitch','distance'])$(k).value=String(view[k]);draw()};
$('animate').onclick=()=>{if(s.locked||closed)return;cancel('Hareketli çene gösterimi.');cancelAnimationFrame(frame);const from=s.gap,target=s.size,t0=performance.now();s.present=true;const duration=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?0:Number($('motionDuration').value);let lastDraw=-Infinity;function tick(t){if(closed||s.locked)return;const p=duration?Math.min(1,(t-t0)/duration):1;if(t-lastDraw>=41||p===1){s.gap=Math.round((from+(target-from)*p)*100)/100;update(false);lastDraw=t}if(p<1)frame=requestAnimationFrame(tick);else frame=0}frame=requestAnimationFrame(tick)};
$('pauseMotion').onclick=stopMotion;
try{renderer=M.create($('scene'),t=>$('sceneStatus').textContent=t)}catch(e){$('sceneStatus').textContent='3D başlatılamadı; ölçek ve hesap kullanılabilir.'}
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel();cancelAnimationFrame(frame)}});window.addEventListener('pagehide',e=>{cancel();cancelAnimationFrame(frame);if(!e.persisted){closed=true;renderer?.dispose()}});window.addEventListener('pageshow',e=>{if(e.persisted)draw()});
populate();show(0);window.EDU_GUIDED_AUDIO.attach({show,current:()=>cue,cancel});
})();
