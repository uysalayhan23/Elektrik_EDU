'use strict';
(function(){
 const D=window.EDU_REVIEW9,M=window.EDU_REVIEW9_MODEL,P=window.EDU_R28_PBR,$=id=>document.getElementById(id),el=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
 const d=D.find(x=>x.key===new URLSearchParams(location.search).get('lesson'))||D[0],state=M.initial(d.key),fmt=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3});
 let renderer=null,voice=null,storage=null,raw=null,record={version:1,lesson:d.id,answers:{},note:'',observations:[]},views=[];
 const key='Elektrik_EDU:'+d.id+':review9:v1';
 function validate(x){if(!x||x.version!==1||x.lesson!==d.id||typeof x.note!=='string'||x.note.length>4000||!x.answers||typeof x.answers!=='object'||Array.isArray(x.answers)||!Array.isArray(x.observations)||x.observations.length>32)throw Error('Yedek geçersiz.');const a={};for(const [k,v] of Object.entries(x.answers)){if(!/^(0|[1-9]\d*)$/.test(k)||!d.questions[Number(k)]||!Number.isInteger(v)||v<0||v>=d.questions[Number(k)][1].length)throw Error('Geçersiz cevap.');a[k]=v}const observations=x.observations.map(o=>{if(!o||o.key!==d.key||typeof o.power!=='boolean'||Object.entries(M.choices).some(([k,v])=>!v.includes(o[k])))throw Error('Geçersiz gözlem');return Object.fromEntries(Object.keys(M.initial(d.key)).map(k=>[k,o[k]]))});return {version:1,lesson:d.id,answers:a,note:x.note,observations}}
 try{storage=window.localStorage;raw=storage.getItem(key);if(raw!==null){if(raw.length>100000)throw Error('size');record=validate(JSON.parse(raw))}$('saveStatus').textContent='Tarayıcı çalışma kaydı hazır.'}catch{storage=null;$('saveStatus').textContent='Yerel kayıt açılamadı; eski veri silinmedi. JSON yedeği kullanılabilir.'}
 function save(){if(!storage)return;try{if(storage.getItem(key)!==raw)throw Error('conflict');const val=JSON.stringify(record);storage.setItem(key,val);raw=val;$('saveStatus').textContent='Cevap, not ve uygun gözlemler kaydedildi.'}catch{storage=null;$('saveStatus').textContent='Kayıt engelli veya çakışıyor; eski kayıt silinmedi. JSON yedeği al.'}}
 $('title').textContent=d.orderText+' · '+d.title;$('source').textContent='Teknik Resim 9 · s. '+d.pages.join('–');$('goal').textContent=d.goal;$('bridge').textContent=d.bridge;document.title=d.title+' — Elektrik EDU';
 const prior=el('a','← Çizim araçlarının saklanması');prior.href='../paper9/lesson.html?lesson=storage';$('nav').append(prior);for(const x of D){const a=el('a',x.orderText+' '+x.title);a.href='lesson.html?lesson='+x.key;if(x===d)a.setAttribute('aria-current','page');$('nav').append(a)}
 d.sections.forEach(([h,t])=>{const a=el('article');a.append(el('h3',h),el('p',t));$('sections').append(a)});
 window.EDU_AUDIO_CONTEXT.titles.forEach((title,i)=>{const o=el('option',title);o.value=String(i);$('cue').append(o)});function stopVoice(){window.EDU_GUIDED_AUDIO.stop();if(voice){voice.onend=voice.onerror=null;voice=null;window.speechSynthesis?.cancel()}}function cue(){stopVoice();$('caption').textContent=window.EDU_AUDIO_CONTEXT.groups[Number($('cue').value)||0][0].text;window.EDU_GUIDED_AUDIO.afterCue()}$('cue').onchange=cue;cue();
 
 const quizReview=el('div'),quizProgress=el('p'),reviewAll=el('button','Tüm soruları göster'),reviewNeeded=el('button','Eksik veya yanlış soruları tekrar çalış'),reviewNotice=el('p');let reviewMode=false;
 quizProgress.setAttribute('role','status');reviewNotice.setAttribute('role','status');reviewAll.type=reviewNeeded.type='button';quizReview.append(quizProgress,reviewAll,reviewNeeded,reviewNotice);$('quiz').append(quizReview);
 function needsReview(i){return record.answers[i]!==d.questions[i][2]}
 function filterReview(mode){reviewMode=mode;let visible=0;views.forEach((v,i)=>{v.article.hidden=mode&&!needsReview(i);if(!v.article.hidden)visible++});reviewAll.setAttribute('aria-pressed',String(!mode));reviewNeeded.setAttribute('aria-pressed',String(mode));reviewNotice.textContent=mode?(visible?visible+' soru tekrar çalışmak için gösteriliyor. Yeniden süzmek için aynı düğmeyi kullan.':'Tüm ana sorular doğru. İstersen bütün sorulara yeniden bakabilirsin.'):'Bütün ana sorular gösteriliyor.'}
 function answers(){let n=0,answered=0;views.forEach((v,i)=>{const j=record.answers[i],q=d.questions[i];if(Number.isInteger(j)&&j>=0&&j<q[1].length)answered++;if(j===q[2])n++;v.buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)));v.f.textContent=j===undefined?'Bir seçenek seç.':(j===q[2]?'Doğru. ':'Bir daha düşünelim. ')+q[3]});$('score').textContent=n+' / '+d.questions.length+' doğru (ana sorular)';quizProgress.textContent=answered+' cevaplandı · '+(answered-n)+' yanlış · '+(d.questions.length-answered)+' boş';if(reviewMode)reviewNotice.textContent='Tekrar çalışılacak '+(d.questions.length-n)+' soru kaldı. Son cevabın ve açıklaman görünür; yeniden süzmek için tekrar çalış düğmesini kullan.'}
 d.questions.forEach(([q,opts],i)=>{const a=el('article'),f=el('p'),buttons=[];f.setAttribute('aria-live','polite');a.append(el('h3',(i+1)+'. '+q));opts.forEach((t,j)=>{const b=el('button',t);b.type='button';b.onclick=()=>{record.answers[i]=j;answers();save()};buttons.push(b);a.append(b)});a.append(f);views.push({buttons,f,article:a});$('quiz').append(a)});reviewAll.onclick=()=>filterReview(false);reviewNeeded.onclick=()=>filterReview(true);answers();filterReview(false);
 $('noteLabel').textContent=d.note||'Vaka değerlendirmesi ve kendi açıklamaların';$('note').value=record.note;$('note').oninput=()=>{record.note=$('note').value.slice(0,4000);save()};
 $('backup').onclick=()=>{try{const url=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'})),a=el('a');a.href=url;a.download=d.id+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('saveStatus').textContent='Yedek tarayıcıya gönderildi.'}catch{$('saveStatus').textContent='Yedek oluşturulamadı.'}};
 $('import').onchange=async()=>{const f=$('import').files?.[0];if(!f)return;try{if(f.size>100000)throw Error('Yedek çok büyük.');const x=validate(JSON.parse(await f.text()));if(!confirm('Bu dersin mevcut kayıtları yerine yedek açılsın mı?'))return;record=x;$('note').value=x.note;answers();filterReview(false);showObservations();save()}catch{$('saveStatus').textContent='Yedek reddedildi; mevcut veri korunuyor.'}finally{$('import').value=''}};





















 const ctl=$('controls'),writing=['letter','practice'].includes(d.key),inputs={},f=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3});
 function sel(k,t,vs,n={}){let l=el('label',t+' '),s=el('select');for(const v of vs){let o=el('option',n[v]||String(v));o.value=String(v);s.append(o)}s.value=String(state[k]);s.onchange=()=>{stopVoice();state[k]=typeof state[k]==='number'?Number(s.value):s.value;if(writing)state.step=0;update()};l.append(s);ctl.append(l);inputs[k]=s}
 function btn(t,fn){let b=el('button',t);b.onclick=()=>{stopVoice();fn();update()};ctl.append(b);return b}
 if(writing){sel('h','Harf yüksekliği mm',M.choices.h);sel('angle','Yazı açısı',M.choices.angle,{75:'75° eğik',90:'90° dik'});sel('glyph','Örnek glif',M.choices.glyph);if(d.key==='practice'){btn('Sonraki kılavuz noktası',()=>M.hit(state,state.step));btn('İzi sıfırla',()=>{state.step=0})}}
 else if(d.key==='classify')sel('tool','İncele',M.choices.tool,{compass:'Pergel',circle:'Daire şablonu',ellipse:'Elips şablonu',letters:'Yazı şablonu',symbol:'Sembol şablonu'});
 else{sel('paper','Kâğıt',M.choices.paper,{opaque:'Opak',sketch:'Eskiz',tracing:'Aydınger',grid:'Milimetrik'});sel('sheet','Boyut',M.choices.sheet,['A0','A1','A2','A3','A4','A5'])}
 if(d.key==='review'){btn('Doğru',()=>M.branch(state,true));btn('Yanlış',()=>M.branch(state,false));btn('Ağacı sıfırla',()=>{state.tree=0;state.errors=0})}
 const capture=btn('Gözlemi kaydet',()=>{if(record.observations.length<32){record.observations.push({...state});showObservations();save()}});
 function table(rows,heads){let t=el('table'),h=el('tr');heads.forEach(v=>h.append(el('th',v)));t.append(h);rows.forEach(row=>{let tr=el('tr');row.forEach(v=>tr.append(el('td',String(v))));t.append(tr)});return t}
 function summary(s){return writing?s.glyph+' · '+s.angle+'° · h='+s.h+' mm · '+s.step+'/'+M.points(s).length:d.key==='review'?'Ağaç '+s.tree+' / yanlış karar '+s.errors:M.tasks[d.key]?M.tasks[d.key].filter((_,i)=>s.flags&(1<<i)).length+'/5 hazırlık':'Araç '+s.tool}
 function showObservations(){let p=$('observations');p.replaceChildren(el('h3','Kayıtlı deneyler'));if(record.observations.length)p.append(table(record.observations.map((s,i)=>[i+1,summary(s)]),['No','Sonuç']))}
 const ns='http://www.w3.org/2000/svg',svg=(t,a={},v)=>{let n=document.createElementNS(ns,t);Object.entries(a).forEach(([k,x])=>n.setAttribute(k,String(x)));if(v!==undefined)n.textContent=v;return n},sch=$('schematic');
 function diagram(){sch.replaceChildren();sch.hidden=!writing;if(!writing)return;sch.setAttribute('viewBox','0 0 800 420');sch.append(svg('rect',{x:5,y:5,width:790,height:410,fill:'#fafaf7',stroke:'#a7b6bc'}));let r=M.calc(state),k=260/state.h,xy=([x,y])=>[230+x*k,340-y*k];for(let y of [0,.7,1]){sch.append(svg('line',{x1:60,y1:340-y*260,x2:740,y2:340-y*260,stroke:'#a4bac0','stroke-dasharray':'6 5'}));sch.append(svg('text',{x:65,y:332-y*260,'font-size':18,fill:'#334e5f'},f(y*state.h)+' mm'))}let n=0;for(let p of M.strokes(state)){for(let j=1;j<p.length;j++){let [x,y]=xy(p[j-1]),[u,v]=xy(p[j]);sch.append(svg('line',{x1:x,y1:y,x2:u,y2:v,stroke:d.key==='letter'||state.step>=n+j+1?'#203340':'#b1c6cd','stroke-width':Math.max(3,r.d*k), 'stroke-linecap':'round','stroke-dasharray':d.key==='letter'||state.step>=n+j+1?'':'8 7'}))}n+=p.length}if(d.key==='practice'){M.points(state).forEach((p,i)=>{let [x,y]=xy(p.xy);if(i<state.step)return;let c=svg('circle',{cx:x,cy:y,r:i===state.step?15:10,fill:i===state.step?'#08718f':'#dbe8eb',stroke:'#334e5f',tabindex:i===state.step?0:-1,role:'button','aria-label':'Kılavuz noktası '+(i+1)});const go=()=>{$('message').textContent=M.hit(state,i)?'Nokta kaydedildi.':'Önce sıradaki noktayı seç.';update()};c.onclick=go;c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}};sch.append(c);sch.append(svg('text',{x:x+17,y:y-12,'font-size':15,fill:'#334e5f','pointer-events':'none'},String(i+1)))})}}
 function draw(){if(!renderer)return;try{renderer.draw(state,{...P.presets[$('view').value],distance:Number($('zoom').value)})}catch{$('renderStatus').textContent='3D açılamadı; eğitim ve çizim kullanılabilir.'}}
 function explainCalculation(s,r){
if(['letter','practice'].includes(s.key))return 'Örnek yazı yüksekliği '+s.h+' mm; çizgi kalınlığı d = 0,1h = '+f(r.d)+' mm. '+(s.angle===90?'Dik yazıda yatay kayma sıfır.':'Yatay kayma h / tan('+s.angle+'°) = '+f(r.shift)+' mm.')+' Sınırlı glif modeli; tam standart uygunluğu değildir.';
if(s.key==='review')return s.tree<7?'Her ifade ayrı değerlendiriliyor; üç karar sonunda yol sonucu görülür.':'Üç karar tamamlandı; yanlış karar sayısı '+s.errors+'.';
if(M.tasks[s.key])return 'Öz değerlendirme: '+M.tasks[s.key].filter((_,i)=>s.flags&(1<<i)).length+' / '+M.tasks[s.key].length+' hazırlık maddesi işaretli. Öğretmen notu değildir.';
return 'Araçları biçimine göre değil, ölçme, çizme, silme ve kılavuzluk işlevlerine göre karşılaştır. Bu etkinlikte fiziksel araç testi yoktur.';}

function update(){let p=$('measure');p.replaceChildren(el('h3',summary(state)));if(writing){let r=M.calc(state);p.append(table(Object.entries(r).map(([k,v])=>[k,f(v)+' mm']),['Ölçü','Değer']),el('p','Özgün sınırlı glif geometrisi. c2/c3 bağımsız uzantı ölçüsü uygulanmadı. Ekran ölçeği fiziksel ölçüm değildir.'))}
 if(M.tasks[d.key]){let g=el('fieldset');g.append(el('legend','Öz değerlendirme — hazırlık listesi'));M.tasks[d.key].forEach((t,i)=>{let l=el('label'),c=el('input');c.type='checkbox';c.checked=!!(state.flags&(1<<i));c.onchange=()=>{state.flags^=1<<i;update()};l.append(c,document.createTextNode(' '+t));g.append(l,el('br'))});p.append(g,el('p','Öğretmen notu değildir; gözlem kaydı ile saklanabilir.'))}
 if(d.key==='review')p.append(el('p',state.tree<7?M.tree[state.tree][0]:'Çıkış '+(state.tree-6)+' · '+(state.errors?'Kararları tekrar incele.':'Seçilen yol doğru.')));
 if(d.key==='classify')p.append(el('p','Araç sınıflandırma soruları aşağıda. Pergel ve şablon maketleri önceki dersin geometrisini yeniden kullanır.'));p.append(el('p',explainCalculation(state,M.calc(state))));$('diagramNote').textContent='Özgün öğretim örneği; gerçek ISO, yazı kalitesi, fiziksel araç veya öğretmen kabulü değildir.';capture.disabled=record.observations.length>=32;diagram();draw()}
 $('safety').textContent='Sanal öğretim ve öz değerlendirme; fiziksel araç kullanımı yok.';$('labTitle').textContent='Teknik resim değerlendirme ve yazı tezgâhı';$('view').onchange=draw;$('zoom').oninput=draw;window.addEventListener('resize',draw);document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice()});window.addEventListener('pagehide',e=>{stopVoice();if(!e.persisted)renderer?.dispose()});window.addEventListener('pageshow',e=>{if(e.persisted)update()});try{renderer=P.create($('scene'),t=>$('renderStatus').textContent=t,M.geometry,()=>({target:.2}))}catch{$('renderStatus').textContent='3D erişilemiyor; eğitim kullanılabilir.'}showObservations();update();
window.EDU_GUIDED_AUDIO.attach({show(i){$('cue').value=String(i);$('cue').onchange()},current:()=>Number($('cue').value)||0,cancel:stopVoice,voiceIds:{"repeat":"speak","pause":"pauseVoice","resume":"resumeVoice","stop":"stopVoice"}});$('voiceEnabled').onchange=stopVoice;for(const id of ['rate','volume'])$(id).onchange=stopVoice;
})();