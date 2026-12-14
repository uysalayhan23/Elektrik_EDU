'use strict';
(function(){
const D=window.EDU_R15,M=window.EDU_R15_MODEL,$=id=>document.getElementById(id),el=(t,v)=>{const x=document.createElement(t);if(v!==undefined)x.textContent=v;return x},fmt=(v,n=1)=>Number(v).toLocaleString('tr-TR',{maximumFractionDigits:n}),synth=window.speechSynthesis;
let s=M.initial(),rows={},cam={yaw:0,pitch:.08,distance:12},renderer=null,timer=0,warmTimer=0,raf=0,anim=false,disposed=false,cue=0,epoch=0,u=null,phase='idle',answers=new Map();
function draw(t=0){renderer?.draw(s,cam,t)}
function stopMotion(){anim=false;cancelAnimationFrame(raf);raf=0}
function voiceButtons(){$('speak').disabled=phase==='playing';$('pause').disabled=phase!=='playing';$('resume').disabled=phase!=='paused';$('stop').disabled=phase==='idle'}
function cancelVoice(msg){window.EDU_GUIDED_AUDIO.stop();epoch++;if(u&&synth)try{synth.cancel()}catch{};u=null;phase='idle';voiceButtons();if(msg)$('voiceStatus').textContent=msg}
function graph(){
 const ctx=$('graph').getContext('2d');if(!ctx)return;const W=900,H=420,L=82,R=38,T=35,B=60,xx=cm=>L+(cm-10)/40*(W-L-R),yy=v=>H-B-v/4000*(H-T-B);
 $('graph').width=W;$('graph').height=H;ctx.fillStyle='#f0f5f7';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#9fb3bf';ctx.fillStyle='#263e4b';ctx.font='17px system-ui';ctx.textAlign='right';
 for(let v=0;v<=4000;v+=1000){const y=yy(v);ctx.beginPath();ctx.moveTo(L,y);ctx.lineTo(W-R,y);ctx.stroke();ctx.fillText(String(v),L-10,y+5)}
 ctx.textAlign='center';for(const cm of M.distances){ctx.fillText(String(cm),xx(cm),H-B+25)}ctx.fillText('Mesafe (cm)',W/2,H-13);ctx.textAlign='left';ctx.fillText('Aydınlık düzeyi (lx)',L,20);
 if($('idealCurve').checked){ctx.strokeStyle='#637b8b';ctx.setLineDash([6,5]);ctx.beginPath();for(let cm=10;cm<=50;cm++){const x=xx(cm),y=yy(40/(cm/100)**2);if(cm===10)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke();ctx.setLineDash([])}
 const pts=M.distances.filter(cm=>rows[cm]);ctx.strokeStyle='#167e69';ctx.fillStyle='#167e69';ctx.lineWidth=2;ctx.beginPath();for(const [i,cm] of pts.entries()){const x=xx(cm),y=yy(rows[cm].lx);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke();for(const cm of pts){ctx.beginPath();ctx.arc(xx(cm),yy(rows[cm].lx),5,0,2*Math.PI);ctx.fill()}ctx.lineWidth=1;
}
function pairFeedback(rows){const pairs=[[10,20],[20,40]];return pairs.filter(([a,b])=>rows[a]&&rows[b]&&rows[b].lx>0).map(([a,b])=>a+' → '+b+' cm: aydınlık oranı '+fmt(rows[a].lx/rows[b].lx,3)+' (ideal 4).').join(' ')}
function table(){const body=$('rows');body.replaceChildren();for(const cm of M.distances){const tr=el('tr'),r=rows[cm];tr.append(el('th',cm+' cm'),el('td',r?fmt(r.value)+' × '+r.factor:'—'),el('td',r?fmt(r.lx)+' lx':'—'),el('td',r?fmt(r.ideal,2)+' lx':'—'));body.append(tr)}$('count').textContent=Object.keys(rows).length+' / 5 ölçüm. '+pairFeedback(rows);graph()}
function recordBlockers(s,d){const reasons=[];
 if(!s.safe)reasons.push('Sanal güvenlik kontrolünü tamamla');
 if(!s.battery)reasons.push('Uygun pili tak');else if(!s.checked)reasons.push('Pil ve sağlamlığı kontrol et');
 if(!s.power)reasons.push('Cihazı aç');
 if(!s.lamp)reasons.push('Lambayı aç');else if(!s.warm)reasons.push('Lambanın kararlı olmasını bekle');
 if(s.power&&s.battery&&!s.ready)reasons.push('Göstergenin kararlı olmasını bekle');
 if(s.hold)reasons.push('HOLD değerini bırak');
 if(s.analog)reasons.push('Dijital göstergeyi seç');
 if(s.unit!=='lx')reasons.push('Birim olarak lx seç');
 if(s.I!==40)reasons.push('Işık şiddetini 40 cd yap');
 if(s.angle!==0)reasons.push('Geliş açısını 0° yap');
 if(s.ambient!==0)reasons.push('Ortam ışığını 0 lx yap');
 if(s.shadow)reasons.push('Gölgeyi kaldır');
 if(!M.distances.includes(s.cm))reasons.push('10, 20, 30, 40 veya 50 cm seç');
 if(d?.overflow)reasons.push('Gösterge aralık dışında');
 return reasons
}
function update(refresh=true){
 const p=M.physics(s),d=M.display(s);for(const k of ['safe','battery','shadow','analog','cut','bl'])$(k).checked=s[k];for(const k of ['cm','I','angle','ambient','unit','scene'])$(k).value=String(s[k]);$('power').textContent=s.power?'Cihazı kapat':'Cihazı aç';$('lamp').textContent=s.lamp?'Lambayı kapat':'Lambayı aç';$('batteryStatus').textContent=s.checked?'Pil/sağlamlık kontrolü kaydedildi.':'Pil ve sağlamlık kontrolü bekleniyor.';$('power').disabled=!s.battery;$('unit').disabled=!!s.hold;$('hold').textContent=s.hold?'HOLD bırak':'HOLD';$('hold').disabled=!canHold(s,d);$('analog').disabled=!!s.hold;$('animate').disabled=!s.lamp||s.scene!=='lab';$('cut').disabled=s.scene!=='device';$('cmOut').textContent=s.cm+' cm';$('iOut').textContent=s.I+' cd';$('angleOut').textContent=s.angle+'°';$('ambientOut').textContent=s.ambient+' lx';
 $('display').textContent=!d?'KAPALI':d.pending?'… kararlı değer bekleniyor':d.overflow?'OL — aralık dışı':fmt(d.value)+' ×'+d.factor+' '+d.unit+(d.held?' · HOLD':'');$('screen').style.background=s.bl?'#d6e8be':'#a9be9c';
 $('readout').textContent=!d||d.pending||d.overflow?'Okunabilir ölçüm bekleniyor.':'Gösterge karşılığı: '+fmt(d.lx,2)+' lx'+(d.held?' (saklanan değer)':'');
 $('physics').textContent='İdeal fizik: '+fmt(p.direct,2)+' lx doğrudan + '+fmt(s.ambient)+' lx ortam = '+fmt(p.total,2)+' lx. cosθ = '+fmt(p.cos,3)+'.';
 $('warmStatus').textContent=!s.lamp?'Lamba kapalı.':s.warm?'Sanal kaynak kararlı.':'Sanal kararlılık bekleniyor…';$('record').disabled=!M.eligible(s);$('gate').textContent=M.eligible(s)?'Kontrollü kayıt koşulları sağlandı. '+s.cm+' cm'+(rows[s.cm]?' — önceki kayıt güncellenebilir.':' — yeni ölçüm kaydedilebilir.'):'Kayıttan önce: '+(recordBlockers(s,d).join('; ')||'Okunabilir ölçüm bekleniyor')+'.';
 draw();if(refresh)table();
}
function clearTimers(){clearTimeout(timer);clearTimeout(warmTimer);timer=warmTimer=0}
function settle(){clearTimeout(timer);s.ready=false;if(s.power&&s.battery){timer=setTimeout(()=>{if(disposed)return;s.ready=true;update(false)},700)}update(false)}
function warm(){clearTimeout(warmTimer);s.warm=false;if(s.lamp){warmTimer=setTimeout(()=>{if(disposed)return;s.warm=true;settle()},1300)}settle()}
function manual(){stopMotion();cancelVoice('Serbest inceleme.')}
function change(k,v){manual();s[k]=v;settle()}
for(const k of ['cm','I','angle','ambient'])$(k).oninput=()=>change(k,Number($(k).value));
for(const k of ['safe','shadow','analog','cut','bl'])$(k).onchange=()=>{if(k==='analog'&&s.hold||k==='cut'&&s.scene!=='device'){update(false);return}if(k==='shadow')manual();s[k]=$(k).checked;if(k==='shadow')settle();else update(false)};
$('battery').onchange=()=>{manual();s.battery=$('battery').checked;s.checked=false;if(!s.battery){s.power=false;s.hold=null}settle()};
$('batteryCheck').onclick=()=>{s.checked=s.battery;update(false)};
$('power').onclick=()=>{manual();if(!s.battery)return;s.power=!s.power;s.hold=null;settle()};
$('lamp').onclick=()=>{manual();s.lamp=!s.lamp;warm()};
$('unit').onchange=()=>{if(!s.hold)change('unit',$('unit').value)};
function canHold(s,d){return !!s.hold||!!(d&&!d.pending&&!d.overflow&&!s.analog)}
$('hold').onclick=()=>{if(s.hold){s.hold=null;update(false);return}const d=M.display(s);if(canHold(s,d)){s.hold={...d};update(false)}};
$('scene').onchange=()=>{manual();s.scene=$('scene').value;cam=s.scene==='device'?{yaw:0,pitch:.08,distance:8}:{yaw:0,pitch:.08,distance:12};for(const k of ['yaw','pitch','distance'])$(k).value=String(cam[k]);update(false)};
$('controlled').onclick=()=>{manual();Object.assign(s,{I:40,angle:0,ambient:0,shadow:false,unit:'lx',analog:false,hold:null,scene:'lab'});settle()};
for(const cm of M.distances)$('d'+cm).onclick=()=>change('cm',cm);
$('record').onclick=()=>{const old=rows;rows=M.record(s,rows);$('message').textContent=old===rows?'Kayıt yapılmadı. '+(recordBlockers(s,M.display(s)).join('; ')||'Okunabilir ölçüm bekleniyor')+'.':s.cm+' cm ölçümü '+(old[s.cm]?'güncellendi.':'kaydedildi.');update()};
$('clearRecords').onclick=()=>{rows={};$('message').textContent='Bu oturumun tablosu temizlendi.';table()};
$('idealCurve').onchange=graph;
$('animate').onclick=()=>{stopMotion();if(!s.lamp||s.scene!=='lab')return;if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){draw();return}anim=true;let last=-Infinity,start=performance.now();function tick(t){if(!anim||disposed)return;if(t-last>=42){draw((t-start)/1000);last=t}raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick)};
$('pauseMotion').onclick=stopMotion;
for(const k of ['yaw','pitch','distance'])$(k).oninput=()=>{cam[k]=Number($(k).value);draw()};
$('resetView').onclick=()=>{cam={yaw:0,pitch:.08,distance:s.scene==='device'?8:12};for(const k of ['yaw','pitch','distance'])$(k).value=String(cam[k]);draw()};
$('title').textContent=D.title;for(const g of D.goals)$('goals').append(el('li',g));for(const [h,t] of D.sections){const sec=el('section');sec.append(el('h3',h),el('p',t));$('explain').append(sec)}for(const st of D.steps)$('steps').append(el('li',st));for(const [h,url] of D.sources){const a=el('a',h);a.href=url;const li=el('li');li.append(a);$('sources').append(li)}
const quizArticles=[],quizReview=el('div'),quizProgress=el('p'),reviewAll=el('button','Tüm soruları göster'),reviewNeeded=el('button','Eksik veya yanlış soruları tekrar çalış'),reviewNotice=el('p');let reviewMode=false;
quizProgress.setAttribute('role','status');reviewNotice.setAttribute('role','status');reviewAll.type=reviewNeeded.type='button';quizReview.append(quizProgress,reviewAll,reviewNeeded,reviewNotice);$('quiz').append(quizReview);
function quizSummary(){const correct=[...answers.values()].filter(Boolean).length;quizProgress.textContent=answers.size+' cevaplandı · '+(answers.size-correct)+' yanlış · '+(D.questions.length-answers.size)+' boş';if(reviewMode)reviewNotice.textContent='Tekrar çalışılacak '+(D.questions.length-correct)+' soru kaldı. Açıklaman görünür; tekrar çalış düğmesiyle yeniden süzebilirsin.'}
function filterQuiz(mode){reviewMode=mode;let visible=0;quizArticles.forEach((a,i)=>{a.hidden=mode&&answers.get(i)===true;if(!a.hidden)visible++});reviewAll.setAttribute('aria-pressed',String(!mode));reviewNeeded.setAttribute('aria-pressed',String(mode));reviewNotice.textContent=mode?(visible?visible+' soru tekrar için gösteriliyor.':'Tüm ana sorular doğru. İstersen bütün sorulara yeniden bakabilirsin.'):'Bütün ana sorular gösteriliyor.'}
for(const [i,q] of D.questions.entries()){const sec=el('section'),f=el('p','Bir seçenek seçebilirsin.');f.setAttribute('aria-live','polite');sec.append(el('h3',(i+1)+'. '+q[0]));for(const [j,t] of q[1].entries()){const b=el('button',t);b.setAttribute('aria-pressed','false');b.onclick=()=>{const ok=j===q[2];answers.set(i,ok);f.textContent=(ok?'Evet. ':'Bir ayrıntıya tekrar bakalım. ')+q[3];for(const x of sec.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));$('quizCount').textContent=[...answers.values()].filter(Boolean).length+' / '+D.questions.length+' doğru.';quizSummary()};sec.append(b)}sec.append(f);quizArticles.push(sec);$('quiz').append(sec)}
reviewAll.onclick=()=>filterQuiz(false);reviewNeeded.onclick=()=>filterQuiz(true);quizSummary();filterQuiz(false);
for(const [i,c] of D.cues.entries()){const o=el('option',c[1]);o.value=String(i);$('cue').append(o);$('transcript').append(el('li',c[1]+' — '+c[2]))}
function show(i){manual();cue=Math.max(0,Math.min(D.cues.length-1,i));const c=D.cues[cue];$('cue').value=String(cue);$('caption').textContent=c[2];$('caption').hidden=!$('captions').checked;$('prev').disabled=cue===0;$('next').disabled=cue===D.cues.length-1;$('voiceStatus').textContent='Bu bölümü okuyabilir veya dinleyebilirsin.';if(['sensor','analog'].includes(c[0])){s.scene='device';s.cut=c[0]==='sensor';cam={yaw:0,pitch:.08,distance:8};$('cueHint').textContent='Cihaz görünümü bu anlatımı destekler; ölçüm ayarların değişmedi.'}else{s.scene='lab';cam={yaw:0,pitch:.08,distance:12};$('cueHint').textContent='Laboratuvarda anlatılan parametreyi deneyebilirsin.'}for(const k of ['yaw','pitch','distance'])$(k).value=String(cam[k]);update(false);;window.EDU_GUIDED_AUDIO.afterCue()}
function save(){try{localStorage.setItem('ElektrikEDU.voice.v1',JSON.stringify({enabled:$('voiceEnabled').checked,captions:$('captions').checked,rate:Number($('rate').value),volume:Number($('volume').value)}))}catch{}}
try{const p=JSON.parse(localStorage.getItem('ElektrikEDU.voice.v1')||'{}')||{};$('voiceEnabled').checked=p.enabled!==false;$('captions').checked=p.captions!==false;if([.75,1,1.25,1.5].includes(p.rate))$('rate').value=String(p.rate);if(Number.isFinite(p.volume)&&p.volume>=0&&p.volume<=1)$('volume').value=String(p.volume)}catch{}
function start(){if(!$('voiceEnabled').checked){$('voiceStatus').textContent='Ses kapalı.';return}const v=synth?.getVoices().find(v=>v.localService===true&&/^tr(?:[-_]TR)?$/i.test(v.lang||''));if(!v||typeof SpeechSynthesisUtterance!=='function'){$('voiceStatus').textContent='Yerel Türkçe ses yok; metin kullanılabilir.';return}cancelVoice();const token=++epoch;u=new SpeechSynthesisUtterance(D.cues[cue][2]);u.voice=v;u.lang='tr-TR';u.rate=Number($('rate').value);u.volume=Number($('volume').value);phase='playing';voiceButtons();u.onstart=()=>{if(token===epoch)$('voiceStatus').textContent='Yerel Türkçe ses: '+v.name};u.onend=()=>{if(token===epoch)cancelVoice('Bölüm bitti.')};u.onerror=()=>{if(token===epoch)cancelVoice('Ses oynatılamadı; metin kullanılabilir.')};try{synth.speak(u)}catch{cancelVoice('Ses başlatılamadı.')}}
$('cue').onchange=()=>show(Number($('cue').value));$('prev').onclick=()=>show(cue-1);$('next').onclick=()=>show(cue+1);$('speak').onclick=$('repeat').onclick=start;$('stop').onclick=()=>cancelVoice('Anlatım durdu.');$('pause').onclick=()=>{if(phase==='playing')try{synth.pause();phase='paused';voiceButtons()}catch{cancelVoice()}};$('resume').onclick=()=>{if(phase==='paused')try{synth.resume();phase='playing';voiceButtons()}catch{cancelVoice()}};
$('captions').onchange=()=>{save();$('caption').hidden=!$('captions').checked};for(const k of ['rate','volume','voiceEnabled'])$(k).onchange=()=>{save();cancelVoice('Ses ayarı değişti.')};
try{renderer=M.create($('sceneCanvas'),t=>$('sceneStatus').textContent=t)}catch{$('sceneStatus').textContent='3D başlatılamadı; hesap ve metin kullanılabilir.'}
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelVoice();stopMotion()}});window.addEventListener('pagehide',e=>{cancelVoice();stopMotion();clearTimers();if(!e.persisted){disposed=true;renderer?.dispose()}});window.addEventListener('pageshow',e=>{if(e.persisted&&!disposed){if(s.lamp&&!s.warm)warm();else if(s.power&&s.battery&&!s.ready)settle();else update(false)}});show(0);window.EDU_GUIDED_AUDIO.attach({show,current:()=>cue,cancel:cancelVoice,voiceIds:{}});update();
})();
