'use strict';
(function(){
 const D=window.EDU_LD,M=window.EDU_LD_MODEL,P=window.EDU_R28_PBR,$=id=>document.getElementById(id),el=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
 const d=D.find(x=>x.key===new URLSearchParams(location.search).get('lesson'))||D[0],state=M.initial(d.key),fmt=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:3});
 let renderer=null,voice=null,storage=null,raw=null,record={version:1,lesson:d.id,answers:{},note:'',observations:[]},views=[];
 const key='Elektrik_EDU:'+d.id+':coil-diode:v1';
 function validate(x){if(!x||x.version!==1||x.lesson!==d.id||typeof x.note!=='string'||x.note.length>4000||!x.answers||typeof x.answers!=='object'||Array.isArray(x.answers)||!Array.isArray(x.observations)||x.observations.length>32)throw Error('Yedek geçersiz.');const a={};for(const [k,v] of Object.entries(x.answers)){if(!/^(0|[1-9]\d*)$/.test(k)||!d.questions[Number(k)]||!Number.isInteger(v)||v<0||v>=d.questions[Number(k)][1].length)throw Error('Geçersiz cevap.');a[k]=v}const observations=x.observations.map(o=>{if(!o||o.key!==d.key||!['series','parallel'].includes(o.mode)||!['l1','l2'].every(k=>[5,10,20].includes(o[k]))||![2,3,4].includes(o.count)||![-5,0,5].includes(o.delta)||!['isolated','reverse','power','cut'].every(k=>typeof o[k]==='boolean')||![0,3].includes(o.residual)||![1,10,100,1000].includes(o.range)||![0,3,6,9,12].includes(o.voltage)||![470,1000,2200].includes(o.resistance)||!['air','ferrite','iron'].includes(o.core)||![50,100,200].includes(o.turns)||![0,.5,1,2,5].includes(o.time)||!['rect','zener','led'].includes(o.part)||![3.3,5.1,9.1].includes(o.zener)||!['red','yellow','blue'].includes(o.color)||!['none','open','short'].includes(o.fault))throw Error('Geçersiz gözlem');return Object.fromEntries(Object.keys(M.initial(d.key)).map(k=>[k,o[k]]))});return {version:1,lesson:d.id,answers:a,note:x.note,observations}}
 try{storage=window.localStorage;raw=storage.getItem(key);if(raw!==null){if(raw.length>100000)throw Error('size');record=validate(JSON.parse(raw))}$('saveStatus').textContent='Tarayıcı çalışma kaydı hazır.'}catch{storage=null;$('saveStatus').textContent='Yerel kayıt açılamadı; eski veri silinmedi. JSON yedeği kullanılabilir.'}
 function save(){if(!storage)return;try{if(storage.getItem(key)!==raw)throw Error('conflict');const val=JSON.stringify(record);storage.setItem(key,val);raw=val;$('saveStatus').textContent='Cevap, not ve uygun gözlemler kaydedildi.'}catch{storage=null;$('saveStatus').textContent='Kayıt engelli veya çakışıyor; eski kayıt silinmedi. JSON yedeği al.'}}
 $('title').textContent=d.orderText+' · '+d.title;$('source').textContent='Temel Elektrik-Elektronik 9 · s. '+d.pages.join('–');$('goal').textContent=d.goal;$('bridge').textContent=d.bridge;document.title=d.title+' — Elektrik EDU';
 const prior=el('a','← Kondansatör ölçümü');prior.href='../capacitors/lesson.html?lesson=measure';$('nav').append(prior);for(const x of D){const a=el('a',x.orderText+' '+x.title);a.href='lesson.html?lesson='+x.key;if(x===d)a.setAttribute('aria-current','page');$('nav').append(a)}
 d.sections.forEach(([h,t])=>{const a=el('article');a.append(el('h3',h),el('p',t));$('sections').append(a)});
 window.EDU_AUDIO_CONTEXT.titles.forEach((title,i)=>{const o=el('option',title);o.value=String(i);$('cue').append(o)});function stopVoice(){window.EDU_GUIDED_AUDIO.stop();if(voice){voice.onend=voice.onerror=null;voice=null;window.speechSynthesis?.cancel()}}function cue(){stopVoice();$('caption').textContent=window.EDU_AUDIO_CONTEXT.groups[Number($('cue').value)||0][0].text;window.EDU_GUIDED_AUDIO.afterCue()}$('cue').onchange=cue;cue();
 
 function answers(){let n=0;views.forEach((v,i)=>{const j=record.answers[i],q=d.questions[i];if(j===q[2])n++;v.buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)));v.f.textContent=j===undefined?'Bir seçenek seç.':(j===q[2]?'Doğru. ':'Bir daha düşünelim. ')+q[3]});$('score').textContent=n+' / '+d.questions.length+' doğru (ana sorular)' }
 d.questions.forEach(([q,opts],i)=>{const a=el('article'),f=el('p'),buttons=[];a.append(el('h3',(i+1)+'. '+q));opts.forEach((t,j)=>{const b=el('button',t);b.onclick=()=>{record.answers[i]=j;answers();save()};buttons.push(b);a.append(b)});a.append(f);views.push({buttons,f});$('quiz').append(a)});answers();
 $('noteLabel').textContent=d.note||'Vaka değerlendirmesi ve kendi açıklamaların';$('note').value=record.note;$('note').oninput=()=>{record.note=$('note').value.slice(0,4000);save()};
 $('backup').onclick=()=>{try{const url=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'})),a=el('a');a.href=url;a.download=d.id+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('saveStatus').textContent='Yedek tarayıcıya gönderildi.'}catch{$('saveStatus').textContent='Yedek oluşturulamadı.'}};
 $('import').onchange=async()=>{const f=$('import').files?.[0];if(!f)return;try{if(f.size>100000)throw Error('Yedek çok büyük.');const x=validate(JSON.parse(await f.text()));if(!confirm('Bu dersin mevcut kayıtları yerine yedek açılsın mı?'))return;record=x;$('note').value=x.note;answers();showObservations();save()}catch{$('saveStatus').textContent='Yedek reddedildi; mevcut veri korunuyor.'}finally{$('import').value=''}};











 const ctl=$('controls'),inputs={},safe=el('input');safe.type='checkbox';const lab=el('label');lab.append(safe,document.createTextNode(' Yalnız sanal düşük gerilim öğretim modeli.'));$('safety').append(lab);
 const cap=d.key==='capapp',coil=['coil','types','connect','measure','coilapp'].includes(d.key),check=d.key==='diocheck',passive=cap||['measure','coilapp'].includes(d.key)||check,active=d.key==='coil'||(!coil&&!cap&&!check);
 function select(k,t,opts){const l=el('label',t+' '),s=el('select');opts.forEach(([v,t])=>{const o=el('option',t);o.value=String(v);s.append(o)});s.value=String(state[k]);s.onchange=()=>{if(k!=='time')state.power=false;state[k]=typeof state[k]==='number'?Number(s.value):s.value;update()};l.append(s);ctl.append(l);inputs[k]=s}
 function flag(k,t){const l=el('label',t+' '),c=el('input');c.type='checkbox';c.checked=state[k];c.onchange=()=>{if(k!=='power')state.power=false;state[k]=c.checked;update()};l.append(c);ctl.append(l);inputs[k]=c}
 const nums=x=>x.map(v=>[v,String(v)]);
 function button(t,fn){const b=el('button',t);b.type='button';b.onclick=()=>{fn();update()};ctl.append(b);return b}
 if(active){select('voltage','Sanal kaynak (V)',nums([0,3,6,9,12]));flag('power','Sanal enerji')}
 if(cap||['connect','coilapp'].includes(d.key))select('mode','Bağlantı',[['series','Seri'],['parallel','Paralel']]);
 if(cap)select('count','100 nF eleman sayısı',nums([2,3,4]));
 if(coil&&d.key!=='types')select('l1','L1 (mH)',nums([5,10,20]));
 if(['connect','coilapp'].includes(d.key))select('l2','L2 (mH)',nums([5,10,20]));
 if(coil)select('core','Temsilî nüve',[['air','Hava'],['ferrite','Ferrit'],['iron','Demir']]);
 if(d.key==='types')select('turns','Hesap sarım sayısı',nums([50,100,200]));
 if(d.key==='coil')select('time','Zaman / τ',nums([0,.5,1,2,5]));
 if(passive){flag('isolated','Sanal eleman kaynaktan ayrıldı');select('residual','Varsayılan kalıntı gerilimi (V)',nums([0,3]));if(!check)select('range',cap?'Kapasite üst aralığı (nF)':'Endüktans üst aralığı (mH)',nums([1,10,100,1000]))}
 if(cap||['measure','coilapp','connect'].includes(d.key))select('delta','Örnek ortak sapma (%)',nums([-5,0,5]));
 if(!coil&&!cap){select('part','Diyot',[['rect','Doğrultucu'],['zener','Zener'],['led','LED']]);select('zener','Nominal zener (V)',nums([3.3,5.1,9.1]));select('color','LED rengi',[['red','Kırmızı'],['yellow','Sarı'],['blue','Mavi']]);flag('reverse',check?'Ters test probu':'Ters polarma');if(active)select('resistance','Seri direnç (Ω)',nums([470,1000,2200]));select('fault','Eleman durumu',[['none','Sağlam'],['open','Açık'],['short','Kısa devre']])}
 if(d.key==='measure')select('fault','Sargı durumu',[['none','Sağlam'],['open','Açık sargı']]);
 safe.onchange=()=>update();
 const f=n=>Number(n).toLocaleString('tr-TR',{maximumSignificantDigits:7});
 function result(s){const r=M.calc(s);if(cap)return r.allowed?(r.cap>s.range?'OL':f(r.cap)+' nF'):'Ölçüm engelli';if(check)return r.allowed?r.test:'Ölçüm engelli';if(['measure','coilapp'].includes(d.key)){const v=d.key==='measure'?s.l1*(1+s.delta/100):r.L*1000;return !r.allowed?'Ölçüm engelli':s.fault==='open'||v>s.range?'OL':f(v)+' mH'}if(d.key==='coil')return f(r.amp*1000)+' mA';if(d.key==='types')return f(r.solenoid*1000)+' mH';if(coil)return f(r.L*1000)+' mH';return f(r.I*1000)+' mA'}
 function table(rows,heads){const t=el('table'),h=el('tr'),th=el('thead'),b=el('tbody');heads.forEach(v=>{const c=el('th',v);c.scope='col';h.append(c)});th.append(h);t.append(th);rows.forEach(row=>{const tr=el('tr');row.forEach(v=>tr.append(el('td',String(v))));b.append(tr)});t.append(b);return t}
 const capture=button('Gözlemi kaydet',()=>{if(!safe.checked||passive&&!M.calc(state).allowed||record.observations.length>=32)return;record.observations.push({...state});showObservations();save()});
 function showObservations(){const p=$('observations');p.replaceChildren(el('h3','Kayıtlı gözlemler'));if(record.observations.length)p.append(table(record.observations.map((s,i)=>[i+1,s.mode,s.part,s.voltage,result(s)]),['No','Bağlantı','Diyot','V','Sonuç']))}
 const ns='http://www.w3.org/2000/svg',svg=(t,a={},v)=>{const n=document.createElementNS(ns,t);Object.entries(a).forEach(([k,x])=>n.setAttribute(k,String(x)));if(v!==undefined)n.textContent=v;return n},sch=$('schematic');
 function diagram(r){sch.replaceChildren();sch.hidden=false;const line=(x,y,X,Y)=>sch.append(svg('line',{x1:x,y1:y,x2:X,y2:Y,stroke:'#29485a','stroke-width':3})),txt=(x,y,t)=>sch.append(svg('text',{x,y,'text-anchor':'middle','font-size':17,fill:'#142a35'},t));
 if(d.key==='coil'){line(65,350,760,350);line(65,350,65,35);const pts=Array.from({length:101},(_,i)=>[65+680*i/100,350-280*(state.power?1-Math.exp(-5*i/100):0)]);sch.append(svg('polyline',{points:pts.map(v=>v.join(',')).join(' '),fill:'none',stroke:'#17625d','stroke-width':4}));const x=65+680*state.time/5,y=350-280*(state.power?1-Math.exp(-state.time):0);sch.append(svg('circle',{cx:x,cy:y,r:7,fill:'#a45416'}));txt(400,395,'0–5τ · '+f(r.tau*1000)+' ms / τ');txt(155,28,'I∞ = '+f(state.voltage/100*1000)+' mA');return}
 if(cap||['connect','coilapp'].includes(d.key)){const n=cap?state.count:2;for(let j=0;j<n;j++){const x=state.mode==='series'?90+(j+.5)*620/n:400,y=state.mode==='series'?190:65+j*290/Math.max(1,n-1);if(cap){line(x-9,y-24,x-9,y+24);line(x+9,y-24,x+9,y+24)}else{const pts=Array.from({length:81},(_,i)=>[x-45+90*i/80,y-12*Math.abs(Math.sin(i*Math.PI/20))]);sch.append(svg('polyline',{points:pts.map(v=>v.join(',')).join(' '),fill:'none',stroke:'#29485a','stroke-width':3}))}const gap=cap?9:45;if(state.mode==='series'){line(90+j*620/n,y,x-gap,y);line(x+gap,y,90+(j+1)*620/n,y)}else{line(90,y,x-gap,y);line(x+gap,y,710,y)}txt(x,y-35,cap?'100 nF':(j?state.l2:state.l1)+' mH')}if(state.mode==='parallel'){line(90,65,90,355);line(710,65,710,355)}txt(90,395,'A');txt(710,395,'B');return}
 sch.hidden=true}
 function draw(){if(!renderer)return;try{renderer.draw(state,{...P.presets[$('view').value],distance:Number($('zoom').value)})}catch{$('renderStatus').textContent='3D açılamadı; hesap kullanılabilir.'}}
 function update(){if(!safe.checked||!active)state.power=false;if(inputs.power){inputs.power.checked=state.power;inputs.power.disabled=!safe.checked}if(inputs.zener)inputs.zener.disabled=state.part!=='zener';if(inputs.color)inputs.color.disabled=state.part!=='led';const r=M.calc(state),p=$('measure');p.replaceChildren(el('h3',passive&&!safe.checked?'Hazırlık onayı gerekli':result(state)));
 if(cap)p.append(el('p','100 nF = 0,1 µF · eşdeğer '+f(r.cap)+' nF; kalıntı gerilimi ve ayrılma koşulu ölçüm kapısını belirler.'));
 else if(d.key==='coil')p.append(el('p','τ = '+f(r.tau*1000)+' ms · manyetik enerji '+f(r.energy*1000)+' mJ. Sabit 100 Ω ve ideal L.'));
 else if(d.key==='types')p.append(el('p','İdeal uzun solenoid yaklaşımı; etkin µr = '+({air:1,ferrite:50,iron:100}[state.core])+'. Görsel sarım sayısı azaltılmış temsil.'));
 else if(coil)p.append(el('p','L1 '+f(state.l1*(1+state.delta/100))+' mH; L2 '+f(state.l2*(1+state.delta/100))+' mH. '+(['connect','coilapp'].includes(d.key)?'1 kHz eşdeğer reaktans '+f(r.X)+' Ω.':'Tek bobin ölçüm örneği.')));
 else if(!check)p.append(el('p','Diyot gerilimi '+f(r.dv)+' V · diyot kaybı '+f(r.p)+' W · direnç kaybı '+f(r.pr)+' W. '+(r.warning?'Örnek akım/güç sınırı aşıldı.':'Örnek sınırlar içinde; fiziksel uygunluk kanıtı değil.')));
 $('message').textContent='İdeal sanal model; gerçek ölçü aleti ve parça sınırları ayrıca değerlendirilir.';$('diagramNote').textContent='3D geometriler kavramsaldır; üretici CAD ve gerçek bağlantı yerleşimi değildir.';capture.disabled=!safe.checked||passive&&!r.allowed||record.observations.length>=32;diagram(r);draw()}
 $('view').onchange=draw;$('zoom').oninput=draw;window.addEventListener('resize',draw);document.addEventListener('visibilitychange',()=>{if(document.hidden){state.power=false;stopVoice();update()}});window.addEventListener('pagehide',e=>{state.power=false;stopVoice();if(!e.persisted)renderer?.dispose()});window.addEventListener('pageshow',e=>{if(e.persisted)update()});
 try{renderer=P.create($('scene'),t=>$('renderStatus').textContent=t,M.geometry,()=>({target:.45}));}catch{$('renderStatus').textContent='3D erişilemiyor; hesap kullanılabilir.'}showObservations();update();
window.EDU_GUIDED_AUDIO.attach({show(i){$('cue').value=String(i);$('cue').onchange()},current:()=>Number($('cue').value)||0,cancel:stopVoice,voiceIds:{"repeat":"speak","pause":"pauseVoice","resume":"resumeVoice","stop":"stopVoice"}});$('voiceEnabled').onchange=stopVoice;for(const id of ['rate','volume'])$(id).onchange=stopVoice;
})();
