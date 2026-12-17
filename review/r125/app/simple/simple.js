'use strict';
(function(){
const R=window.EDU_R125_RICH,$=id=>document.getElementById(id);if(!R){$('caption').textContent='Ders kaynağı yüklenemedi.';return}
const S=R.sentences,parts=R.parts,fmt=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:4});
let index=0,active=false,paused=false,utter=null,epoch=0,inExercise=false,mode='lesson';
const Q=window.EDU_SIMPLE_ENERGY_QUIZ;let queue=Q.map((_,i)=>i),qi=0,checked=false,started=false,completed=false,first=new Map(),mastered=new Set();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const box=(x,y,w,h,label,value,color='#ffffff')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="18" fill="'+color+'" stroke="#a9c8c6" stroke-width="2"/><text x="'+(x+w/2)+'" y="'+(y+38)+'" text-anchor="middle" class="small">'+esc(label)+'</text><text x="'+(x+w/2)+'" y="'+(y+h/2+25)+'" text-anchor="middle" class="big">'+esc(value)+'</text>';
const txt=(x,y,s,cl='big')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" class="'+cl+'">'+esc(s)+'</text>';
const arrow=(x,y,x2,y2)=>'<path d="M'+x+' '+y+' L'+x2+' '+y2+'" stroke="#15877b" stroke-width="5" fill="none" marker-end="url(#arr)"/>';
const visuals=[
()=>box(55,100,220,150,'Elektrik','Enerji','#e0f2ef')+arrow(280,175,365,175)+box(375,50,230,120,'Lamba','Işık + ısı')+box(375,185,230,120,'Motor','Hareket + ısı')+txt(330,345,'Güç = enerji aktarım hızı','mid'),
()=>box(30,95,190,140,'1 Wh','3 600 J')+arrow(225,165,255,165)+box(260,95,180,140,'1 kWh','1 000 Wh','#e0f2ef')+arrow(445,165,475,165)+box(480,95,180,140,'1 MWh','1 000 kWh')+txt(345,300,'2 500 Wh = 2,5 kWh','mid'),
()=>'<rect x="210" y="34" width="270" height="235" rx="24" fill="#30444b"/><rect x="245" y="75" width="200" height="76" rx="9" fill="#c7d9a9"/>'+txt(345,124,'100,000 kWh','lcd')+txt(345,180,'ELEKTRONİK SAYAÇ','white')+'<circle cx="345" cy="221" r="9" fill="#e7b245"/>'+txt(345,325,'Biriken enerji · kWh','mid'),
()=>txt(345,65,'E = P × t','hero')+box(40,105,180,130,'Güç','1,5 kW')+txt(245,183,'×','big')+box(270,105,170,130,'Süre','40/60 h')+txt(460,183,'=','big')+box(490,105,160,130,'Enerji','1 kWh','#e0f2ef')+txt(345,305,'40 dakika = 2/3 saat','mid'),
()=>box(35,95,190,145,'Ölçülen','U ve I')+arrow(230,170,270,170)+box(280,95,160,145,'Hesap','P, E','#e0f2ef')+arrow(445,170,475,170)+box(485,95,170,145,'Gösterge','kWh')+txt(345,305,'İşlevsel gösterim · bağlantı talimatı değildir','small'),
()=>'<path d="M115 100 H575 V275 H115 Z" fill="none" stroke="#81999b" stroke-width="9" rx="10"/>'+box(30,140,170,95,'Sanal kaynak','12 V')+box(255,55,180,100,'Sayaç','100 kWh','#e0f2ef')+box(495,140,160,95,'Yük','24 Ω')+txt(345,330,'Başlangıç endeksini ve süreyi not et','mid'),
()=>box(35,95,265,135,'İlk endeks','82,125')+txt(345,175,'→','big')+box(390,95,265,135,'Son endeks','82,375','#e0f2ef')+txt(345,285,'Fark = 0,250 kWh','hero'),
()=>box(35,75,180,135,'Akım','0,5 A')+box(255,75,180,135,'Güç','6 W')+box(475,75,180,135,'10 dakika','1 Wh','#e0f2ef')+'<path d="M90 250 H600" stroke="#15877b" stroke-width="6" fill="none" class="flow"/>'+txt(345,310,'Yük kesilirse P = 0 → enerji artmaz','mid'),
()=>box(45,70,270,145,'600 W · 20 dk','200 Wh')+box(375,70,270,145,'300 W · 40 dk','200 Wh')+txt(345,167,'+','big')+txt(345,280,'Toplam = 400 Wh = 0,4 kWh','mid'),
()=>box(45,70,280,110,'8 000 Wh','8 kWh')+box(365,70,280,110,'0,75 kWh','750 Wh')+box(45,195,280,110,'0,6 MWh','600 kWh')+box(365,195,280,110,'0,04 GWh','40 MWh'),
()=>box(45,80,265,140,'2 saatte tüketim','2,4 kWh')+arrow(315,150,370,150)+box(385,80,265,140,'Ortalama güç','1,2 kW','#e0f2ef')+txt(345,280,'5 saatte → 6 kWh','hero')];
function picture(i){return '<svg role="img" viewBox="0 0 690 360" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><title>'+esc(parts[i].title)+'</title><defs><marker id="arr" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><path d="M0 0L10 4L0 8Z" fill="#15877b"/></marker></defs><style>text{font-family:system-ui,Segoe UI,sans-serif;fill:#19343e;font-weight:650}.small{font-size:17px;fill:#426762}.mid{font-size:23px}.big{font-size:30px}.hero{font-size:38px;fill:#126c63}.lcd{font-size:25px;fill:#273d31;font-family:monospace}.white{font-size:15px;fill:white}</style>'+visuals[i]()+'</svg>'}
const voice=()=>{try{return speechSynthesis.getVoices().find(v=>/tolga/i.test(v.name)&&/^tr/i.test(v.lang))||null}catch{return null}};
function voiceUI(){const v=voice();$('play').disabled=!v||inExercise;$('stop').disabled=!active&&!paused;$('play').textContent=active?(paused?'▶ Devam et':'Ⅱ Duraklat'):'▶ Dinle';$('voiceState').textContent=v?'Cihaz sesi · Tolga':'Tolga bulunamadı · metinden devam';}
let captionScale=1;try{const saved=Number(localStorage.getItem('edu-r125-caption-scale'));if(Number.isFinite(saved)&&saved>=0.8&&saved<=1.8)captionScale=saved}catch{}function displayScale(){document.documentElement.style.setProperty('--edu-caption-size',captionScale+'em')}function adjustScale(delta){captionScale=Math.max(0.8,Math.min(1.8,Math.round((captionScale+delta)*10)/10));displayScale();try{localStorage.setItem('edu-r125-caption-scale',String(captionScale))}catch{}}$('textSmaller').onclick=()=>adjustScale(-0.1);$('textLarger').onclick=()=>adjustScale(0.1);$('textReset').onclick=()=>adjustScale(1-captionScale);displayScale();function speakingVisual(on){$('caption').dataset.speaking=String(on);$('visual').dataset.speaking=String(on)}
function render(){speakingVisual(active&&!paused);const s=S[index],p=parts.findIndex(x=>x.id===s.partId),within=parts[p].sentences.findIndex(x=>x.id===s.id);$('chapter').value=String(p);$('title').textContent=parts[p].title;$('page').textContent='s. '+parts[p].page+' · Bölüm '+(p+1)+' / '+parts.length;$('visual').innerHTML=picture(p);$('caption').textContent=s.text;$('sentenceCount').textContent='Cümle '+(within+1)+' / '+parts[p].sentences.length;window.EDU_R125_CURRENT_SENTENCE={part:p,within,text:s.text,page:parts[p].page};document.dispatchEvent(new CustomEvent('edu:r125:sentence',{detail:window.EDU_R125_CURRENT_SENTENCE}));$('progress').value=index+1;$('count').textContent=(index+1)+' / '+S.length;$('prev').disabled=index===0||inExercise;$('next').disabled=inExercise;$('next').textContent=index===S.length-1?'Alıştırmalara geç →':'Sonraki →';voiceUI()}
function cancel(){speakingVisual(false);epoch++;active=false;paused=false;utter=null;try{window.speechSynthesis?.cancel()}catch{}voiceUI()}
function say(){const v=voice();if(!v||inExercise){cancel();return}const token=++epoch;utter=new SpeechSynthesisUtterance(S[index].text);utter.voice=v;utter.lang='tr-TR';utter.rate=0.95;active=true;paused=false;speakingVisual(true);utter.onend=()=>{if(token!==epoch||!active)return;if(index<S.length-1){index++;render();say()}else{active=false;utter=null;voiceUI();exercise(true)}};utter.onerror=()=>{if(token===epoch){cancel();$('voiceState').textContent='Ses başlatılamadı · metinden devam'}};try{speechSynthesis.speak(utter);voiceUI()}catch{cancel()}}
function go(i){cancel();index=Math.max(0,Math.min(S.length-1,i));render()}
function screen(which){cancel();mode=which;inExercise=which!=='lesson';document.body.dataset.mode=which;$('lesson').hidden=inExercise;$('exercise').hidden=which!=='quiz';$('summary').hidden=which!=='summary';$('chapter').disabled=inExercise;$('practice').disabled=inExercise;voiceUI()}
function numeric(raw){const v=String(raw).trim();if(!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(v))return null;const n=Number(v.replace(',','.'));return Number.isFinite(n)?n:null}
function correct(q,raw){if(q.choices)return raw!==null&&Number(raw)===q.answer;const n=numeric(raw);return n!==null&&Math.abs(n-q.answer)<=(q.tolerance??Math.max(1e-9,Math.abs(q.answer)*1e-9))}
function question(){const q=Q[queue[qi]];checked=false;$('quizPosition').textContent='Soru '+(qi+1)+' / '+queue.length;$('quizSource').textContent=q.origin+' · s. '+q.page;$('quizPrompt').textContent=q.prompt;$('feedback').textContent='';$('feedback').dataset.result='';$('checkAnswer').disabled=false;$('nextQuestion').disabled=true;$('nextQuestion').textContent=qi===queue.length-1?'Sonuçları gör →':'Sonraki soru →';$('answers').replaceChildren();$('quizTable').hidden=!q.table;$('quizTable').innerHTML=q.table?'<table><thead><tr><th>Süre</th><th>İlk endeks (kWh)</th><th>Son endeks (kWh)</th><th>Fark (kWh)</th></tr></thead><tbody><tr>'+q.table.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr></tbody></table>':'';
 if(q.choices){q.choices.forEach((v,i)=>{const label=document.createElement('label'),input=document.createElement('input');input.type='radio';input.name='quiz-choice';input.value=String(i);label.append(input,document.createTextNode(v));$('answers').append(label)})}
 else{const label=document.createElement('label');label.className='answer-line';const input=document.createElement('input');input.id='numericAnswer';input.inputMode='decimal';input.autocomplete='off';input.placeholder='Cevabın';input.setAttribute('aria-label','Sayısal cevap '+q.unit);const unit=document.createElement('span');unit.textContent=q.unit;label.append(input,unit);$('answers').append(label)}
 $('progress').max=queue.length;$('progress').value=qi+1;$('count').textContent=(qi+1)+' / '+queue.length}
function answer(raw){if(checked||mode!=='quiz')return false;const q=Q[queue[qi]];if(q.choices?raw===null: numeric(raw)===null){$('feedback').textContent=q.choices?'Bir seçenek işaretle.':'Geçerli bir sayı gir. Virgül veya nokta kullanabilirsin.';return false}const ok=correct(q,raw);checked=true;if(!first.has(q.id))first.set(q.id,ok);if(ok)mastered.add(q.id);$('feedback').dataset.result=ok?'correct':'wrong';$('feedback').textContent=(ok?'Doğru! ':'Bu kez olmadı. ')+q.explain;$('checkAnswer').disabled=true;for(const el of $('answers').querySelectorAll('input'))el.disabled=true;$('nextQuestion').disabled=false;return true}
function finish(){completed=true;screen('summary');const total=Q.length,score=[...first.values()].filter(Boolean).length,remaining=total-mastered.size;$('firstScore').textContent=score+' / '+total;$('masteryScore').textContent=mastered.size+' / '+total;$('remainingScore').textContent=String(remaining);$('summaryTitle').textContent=remaining?'Alıştırma turu tamamlandı!':'Tebrikler, tüm soruları doğru çözdün!';$('summaryMessage').textContent=remaining?'İstersen eksik kalan soruları tekrar çöz veya kitap sırasındaki uygulamaya geç.':'Şimdi öğrendiklerini uygulamada kullanabilir veya ünite değerlendirmesine geçebilirsin.';$('retry').hidden=remaining===0}
function exercise(on){if(!on){screen('lesson');$('progress').max=S.length;render();return}if(completed){finish();return}if(!started){started=true;qi=0;queue=Q.map((_,i)=>i)}screen('quiz');question()}
function retry(onlyWrong){if(onlyWrong){queue=Q.map((q,i)=>mastered.has(q.id)?-1:i).filter(i=>i>=0);if(!queue.length)return}else{queue=Q.map((_,i)=>i);first.clear();mastered.clear()}qi=0;started=true;completed=false;screen('quiz');question()}
parts.forEach((p,i)=>{const o=document.createElement('option');o.value=i;o.textContent=(i+1)+'. '+p.title+' · s. '+p.page;$('chapter').append(o)});
$('chapter').onchange=()=>go(S.findIndex(s=>s.partId===parts[Number($('chapter').value)].id));$('prev').onclick=()=>go(index-1);$('next').onclick=()=>index===S.length-1?exercise(true):go(index+1);$('practice').onclick=()=>exercise(true);$('returnLesson').onclick=()=>exercise(false);
$('play').onclick=()=>{if(!active){say();return}if(paused){speechSynthesis.resume();paused=false;speakingVisual(true)}else{speechSynthesis.pause();paused=true;speakingVisual(false)}voiceUI()};$('stop').onclick=cancel;
$('answerForm').onsubmit=e=>{e.preventDefault();const q=Q[queue[qi]],raw=q.choices?($('answers').querySelector('input:checked')?.value??null):$('numericAnswer').value;answer(raw)};
$('nextQuestion').onclick=()=>{if(mode!=='quiz'||!checked)return;if(qi+1<queue.length){qi++;question()}else finish()};
$('retry').onclick=()=>retry(true);$('restart').onclick=()=>retry(false);$('reviewLesson').onclick=()=>{exercise(false);go(0)};

window.speechSynthesis?.addEventListener?.('voiceschanged',voiceUI);document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});window.addEventListener('pagehide',cancel);render();
})();

/* Existing measurement engine is reused. Narration selects its experiment, not simulated values. */
(function(){
const toggle=document.getElementById('labToggle'),panel=document.getElementById('labPanel'),frame=document.getElementById('labFrame'),topic=document.getElementById('labTopic'),status=document.getElementById('labStatus');
if(!toggle||!panel||!frame||!topic||!status)return;
const allowed=new Set(['volt','amp','freq','watt','cos','energy']);
let loaded='',manual=false,lastPart=-1,lastCue=null;
let lastReading=null;
const prediction=document.getElementById('labPrediction'),predictionUnit=document.getElementById('labPredictionUnit'),compare=document.getElementById('labCompare'),compareResult=document.getElementById('labCompareResult');
const units={volt:'V',amp:'A',freq:'Hz',watt:'W',cos:'pf',energy:'kWh'};
function updateUnit(){predictionUnit.value=units[topic.value]||'kWh';prediction.value='';compareResult.textContent='';lastReading=null}
function compareReading(){
 const raw=prediction.value.trim();
 if(!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(raw)){compareResult.textContent='Tahminini yalnız sayı olarak yaz (örnek: 0,001).';return}
 if(!lastReading||lastReading.topic!==topic.value){compareResult.textContent='Önce canlı ölçümü başlat ve sonuç al.';return}
 const value=Number(raw.replace(',','.'));if(!Number.isFinite(value))return;
 const actual=topic.value==='volt'?lastReading.voltage:topic.value==='amp'?lastReading.current:topic.value==='watt'?lastReading.power:topic.value==='energy'?lastReading.energy:topic.value==='freq'?lastReading.frequency:lastReading.pf;
 if(!Number.isFinite(actual)){compareResult.textContent='Bu ölçüm için geçerli gösterge henüz yok.';return}
 const diff=Math.abs(actual-value),tolerance=Math.max(Math.abs(actual)*0.05,topic.value==='energy'?0.000001:0.001);
 const close=diff<=tolerance;
 const fmt=v=>v.toLocaleString('tr-TR',{maximumFractionDigits:6});
 compareResult.dataset.result=close?'close':'review';
 compareResult.textContent='Tahmin: '+fmt(value)+' '+predictionUnit.value+' · Ölçüm: '+fmt(actual)+' '+predictionUnit.value+' · Fark: '+fmt(diff)+'. '+(close?'Tahminin ölçüme yakın.':'Devredeki anahtar, yük ve birimleri incele; sonra yeniden tahmin et.');
}
compare.addEventListener('click',compareReading);

function stageFor(part,within,text){
 const t=String(text).toLocaleLowerCase('tr-TR');
 if(/akımını kes|güç sıfır|yükü kapat|anahtar açık|enerji artmaz/.test(t))return 'open';
 if(/başlangıç|hazırlık|kontrol et|ilk endeks/.test(t))return 'prepare';
 if(/yük|direnç|akım|güç|ölç/.test(t))return 'load';
 return 'observe';
}
function sendCue(){
 if(panel.hidden||!frame.contentWindow||!lastCue||!loaded)return;
 try{frame.contentWindow.postMessage({type:'edu:r125:measurement-preset',version:1,preset:lastCue},'*')}catch{}
}
const minute1=document.getElementById('labMinute1'),minute10=document.getElementById('labMinute10');
function minuteStep(minutes){
 if(panel.hidden){status.textContent='Önce canlı deneyi aç, güvenlik onaylarını tamamla ve sanal enerjiyi ver.';return}
 if(topic.value!=='energy'){status.textContent='Zaman ilerletme yalnız enerji sayacı deneyinde kullanılabilir.';return}
 if(!frame.contentWindow||!loaded){status.textContent='Sanal sayaç henüz hazır değil.';return}
 frame.contentWindow.postMessage({type:'edu:r125:measurement-step',version:1,minutes,sentence:lastCue?.sentence??0},'*');
}
minute1.addEventListener('click',()=>minuteStep(1));minute10.addEventListener('click',()=>minuteStep(10));
frame.addEventListener('load',sendCue);
window.addEventListener('message',event=>{
 if(event.source!==frame.contentWindow||!event.data||event.data.type!=='edu:r125:measurement-reading'||event.data.version!==1||!lastCue)return;
 const r=event.data;
 if(r.topic!==lastCue.topic||r.sentence!==lastCue.sentence)return;
 lastReading=r;
 const number=v=>Number.isFinite(v)?v.toLocaleString('tr-TR',{maximumFractionDigits:4}):'—';
 status.textContent=(r.stage==='time'?(r.delta>0?'Sayaç tüketimi arttı · ':r.enabled?'Zaman ilerledi, tüketim artmadı (yük veya anahtar açık olabilir) · ':'Sanal enerji kapalı; süre ilerlemedi · '):'Sanal model · ')+(r.enabled?'Enerji açık':'Enerji kapalı')+' · U '+number(r.voltage)+' V · I '+number(r.current)+' A · P '+number(r.power)+' W · ΔE '+number(r.energy)+' kWh. Enerji verme işlemi öğrencinin onayını gerektirir.';
});
function show(){const lesson=topic.value;if(!allowed.has(lesson))return;const url='../measurement/lesson.html?lesson='+encodeURIComponent(lesson)+'&narration=rich-v1';if(loaded!==url){frame.src=url;loaded=url}}
function expand(){if(!panel.hidden)return;panel.hidden=false;toggle.setAttribute('aria-expanded','true');toggle.textContent='Canlı deneyi kapat';show();sendCue()}
function recommended(part,text){
const t=String(text).toLocaleLowerCase('tr-TR');
if(/frekans|hertz|periyot/.test(t))return 'freq';
if(/güç katsayısı|cos.?φ|reaktif/.test(t))return 'cos';
if(/gerilim|volt/.test(t)&&!/akım/.test(t))return 'volt';
if(/akım|amper/.test(t)&&!/gerilim/.test(t))return 'amp';
if(/güç|watt/.test(t)&&!/enerji|sayaç|endeks/.test(t))return 'watt';
return 'energy';
}
document.addEventListener('edu:r125:sentence',event=>{
const d=event.detail;if(!d||!Number.isInteger(d.part))return;
if(d.part!==lastPart){manual=false;lastPart=d.part}
if(!manual){const key=recommended(d.part,d.text);if(topic.value!==key){topic.value=key;updateUnit();if(!panel.hidden)show()}}
status.textContent='s. '+d.page+' · Bölüm '+(d.part+1)+' · Cümle '+(d.within+1)+' · '+topic.options[topic.selectedIndex].text+' · Sanal model; gerçek şebeke bağlantısı değildir.';
/* Keep the original diagram visible; defer heavy CGI until the practical chapters. */
lastCue={topic:topic.value,stage:stageFor(d.part,d.within,d.text),sentence:d.part*10+d.within};lastReading=null;compareResult.textContent='';
if(!panel.hidden){show();sendCue()}
});
toggle.addEventListener('click',()=>{if(panel.hidden){expand()}else{panel.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.textContent='Canlı deneyi aç'}});
topic.addEventListener('change',()=>{manual=true;updateUnit();if(lastCue)lastCue={...lastCue,topic:topic.value};if(!panel.hidden){show();sendCue()}});
// The main lesson renders its first sentence before this listener is installed.
const first=window.EDU_R125_CURRENT_SENTENCE;
if(first)document.dispatchEvent(new CustomEvent('edu:r125:sentence',{detail:first}));
})();
