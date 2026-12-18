'use strict';
(()=>{
const $=id=>document.getElementById(id),D=window.EDU_BATCH||[],key=new URLSearchParams(location.search).get('lesson')||'elements';
const base=D.find(x=>x.key==='elements');
const intro=base&&{...base,key:'intro',order:'4.1',title:'Temel Elektrik Devresi · Giriş',pages:[82,83],goal:'Devrenin temel elemanlarını ve açık-kapalı yol ilişkisini tanımak.',sections:[['Elektrik devresi nedir?','Bir elektrik devresinde kaynak, iletken, kontrol elemanı ve yük birlikte çalışır. Kaynak uçları arasında gerilim bulunur. Yükten akım geçebilmesi için uygun kapalı yol gerekir.'],['Devreyi tanı','Kaynağı, anahtarı ve yükü sanal devre üzerinde bul. Anahtar açıkken ideal yük akımı sıfırdır. Anahtar kapandığında akım, gerilim ve eşdeğer dirence bağlıdır.'],['Ölçmeden önce tahmin et','Kaynak gerilimini ve direnci değiştirerek akımın nasıl değişeceğini tahmin et. Ardından sanal ölçümle karşılaştır. Bu model gerçek şebekede çalışma talimatı değildir.']],questions:base.questions};
const lesson=key==='intro'?intro:D.find(x=>x.key===key&&['elements','types'].includes(x.key))||base;
if(!lesson){$('caption').textContent='Ders içeriği bulunamadı.';return;}
const chapters=lesson.sections.map(([title,text],i)=>({title,page:lesson.pages[0]+(lesson.key==='types'&&i>=2?1:0),sentences:text.split(/(?<=[.!?])\s+/).filter(Boolean)}));
const sentences=chapters.flatMap((p,i)=>p.sentences.map((text,j)=>({text,part:i,within:j})));
let index=0,quizIndex=0,correctCount=0,wrong=[],reviewQueue=[],reviewOnly=false,answered=false,voice=null,playing=false,voiceEpoch=0,voltage=12,resistance=6,closed=false,mode='series',minutes=0,energyWh=0,scale=1;
$('title').textContent=lesson.title;document.querySelector('header h1').textContent=lesson.order+' · '+lesson.title;document.querySelector('header .pages').textContent='s. '+lesson.pages.join('–');document.title=lesson.order+' '+lesson.title+' · Elektrik EDU';
$('summaryTitle').textContent=lesson.order+' · Alıştırmalar tamamlandı';$('summaryMessage').textContent='Yanıtlarını gözden geçir, ardından konu indeksine dön.';
$('labTopic').innerHTML='<option value="volt">Gerilim (V)</option><option value="amp">Akım (A)</option><option value="watt">Güç (W)</option><option value="energy">Enerji (Wh)</option>';
$('labTopic').value='amp';$('labPredictionUnit').innerHTML='<option value="V">V</option><option value="A">A</option><option value="W">W</option><option value="Wh">Wh</option>';
$('labPredictionUnit').value='A';$('labPredictionHelp').textContent='Önce anahtarı açıp kapat, sonra ölçümü tahmin et.';
$('labToggle').textContent='Canlı deneyi aç';$('labPanel').hidden=true;
const toolbar=document.createElement('div');toolbar.className='unit41-controls';toolbar.innerHTML='<label>Anahtar <button id="circuitSwitch" type="button">0 · Açık</button></label><label>Bağlantı <select id="circuitMode"><option value="single">Tek yük</option><option value="series" selected>İki lamba seri</option><option value="parallel">İki direnç paralel</option></select></label><label>Kaynak <select id="circuitVoltage"><option value="6">6 V</option><option value="12" selected>12 V</option><option value="24">24 V</option></select></label><label>Her direnç <select id="circuitResistance"><option value="6" selected>6 Ω</option><option value="12">12 Ω</option><option value="24">24 Ω</option><option value="48">48 Ω</option></select></label><span id="circuitReadout" role="status"></span>';
$('visual').before(toolbar);
const fmt=x=>Number(x).toLocaleString('tr-TR',{maximumFractionDigits:4});
const value=()=>{const R=mode==='series'?2*resistance:mode==='parallel'?resistance/2:resistance;const I=closed?voltage/R:0;return {R,I,P:voltage*I,Wh:energyWh}};
const svg=()=>{
const {R,I,P}=value(),live=closed&&I>0,measuredV=closed?voltage:0;
const path=(d,color='#b8d1d5',width=6,extra='')=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const flow=d=>live?path(d,'#ffbb42',3,'stroke-dasharray="10 12" class="flow"'):'';
const lampSymbol=(x,y,label)=>'<circle cx="'+x+'" cy="'+y+'" r="20" fill="#fff2d2" stroke="#82684e" stroke-width="3"/><path d="M'+(x-12)+' '+(y-12)+' L'+(x+12)+' '+(y+12)+' M'+(x+12)+' '+(y-12)+' L'+(x-12)+' '+(y+12)+'" stroke="#a55c35" stroke-width="3"/><text x="'+(x+27)+'" y="'+(y+5)+'" class="small">'+label+'</text>';
const resistor=(x,y,label)=>'<rect x="'+(x-19)+'" y="'+(y-22)+'" width="38" height="44" rx="7" fill="url(#load)" stroke="#82684e" stroke-width="3"/><path d="M'+(x-11)+' '+(y-18)+' V'+(y+18)+' M'+(x-3)+' '+(y-18)+' V'+(y+18)+' M'+(x+5)+' '+(y-18)+' V'+(y+18)+'" stroke="#a55c35" stroke-width="3"/><text x="'+(x+27)+'" y="'+(y+5)+'" class="small">'+label+'</text>';
let load='',loadFlow='';
if(mode==='single'){load=path('M550 95 V154 M550 206 V270')+resistor(550,180,'R');loadFlow=flow('M550 96 V151')+flow('M550 208 V269');}
else if(mode==='series'){load=path('M550 95 V126 M550 166 V204 M550 244 V270')+lampSymbol(550,146,'L₁ · '+fmt(resistance)+' Ω')+lampSymbol(550,224,'L₂ · '+fmt(resistance)+' Ω');loadFlow=flow('M550 96 V124')+flow('M550 169 V201')+flow('M550 246 V269');}
else{load=path('M550 95 H465 V141 M550 95 H635 V141 M465 183 V270 H550 M635 183 V270 H550')+resistor(465,162,'R₁')+resistor(635,162,'R₂');loadFlow=flow('M550 95 H465 V139')+flow('M550 95 H635 V139')+flow('M465 184 V270 H550')+flow('M635 184 V270 H550');}
return '<svg role="img" viewBox="0 0 700 360" xmlns="http://www.w3.org/2000/svg"><title>'+lesson.title+' · S1 pozitif hatta, ampermetre seri, voltmetre yük grubuna paralel, dönüş hattı siyah</title><defs><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#e5f4f3"/><stop offset=".5" stop-color="#9bb8b7"/><stop offset="1" stop-color="#4c7072"/></linearGradient><linearGradient id="load" x2="0" y2="1"><stop stop-color="#fff5db"/><stop offset=".5" stop-color="#d8ad72"/><stop offset="1" stop-color="#a17c53"/></linearGradient></defs><style>text{font-family:system-ui,sans-serif;fill:#e7f4f4;font-weight:650}.small{font-size:16px}.big{font-size:23px}.flow{animation:eduCurrent 1.4s linear infinite}@keyframes eduCurrent{to{stroke-dashoffset:-44}}@media(prefers-reduced-motion:reduce){.flow{animation:none}}</style><rect width="700" height="360" rx="15" fill="#183438"/><rect x="16" y="16" width="668" height="325" rx="12" fill="none" stroke="#436366" stroke-width="2"/>'+
path('M165 95 H260','#e53d35',7)+path('M335 95 H410','#e53d35',7)+path('M475 95 H550','#e53d35',7)+path('M550 270 H165 V218','#202629',8)+path('M165 142 V95','#e53d35',7)+
'<rect x="105" y="142" width="120" height="76" rx="12" fill="url(#metal)" stroke="#a3c1c0" stroke-width="3"/><rect x="121" y="159" width="89" height="42" rx="5" fill="#173033"/><text x="165" y="176" text-anchor="middle" class="small">DC + / −</text><text x="165" y="194" text-anchor="middle" class="small">'+voltage+' V</text>'+
'<circle cx="260" cy="95" r="7" fill="#f6c0a0"/><circle cx="335" cy="95" r="7" fill="#f6c0a0"/>'+path(closed?'M260 95 H335':'M260 95 L323 54','#e7a261',8)+'<text x="285" y="35" class="small">S1 '+(closed?'1':'0')+'</text>'+
'<circle cx="442" cy="95" r="31" fill="#c1d7d6" stroke="#587e80" stroke-width="5"/><circle cx="442" cy="95" r="24" fill="#183b37"/><text x="442" y="102" text-anchor="middle" class="big">A</text><text x="435" y="47" class="small">'+fmt(I)+' A</text>'+
load+path('M550 95 H580 V55 H585','#e53d35',4)+path('M635 55 H660 V270 H550','#202629',4)+
'<text x="610" y="18" text-anchor="middle" class="small">'+fmt(measuredV)+' V</text><circle cx="610" cy="55" r="25" fill="#c1d7d6" stroke="#587e80" stroke-width="4"/><circle cx="610" cy="55" r="19" fill="#183b37"/><text x="610" y="62" text-anchor="middle" class="big">V</text>'+
flow('M168 95 H255')+flow('M338 95 H406')+flow('M479 95 H546')+loadFlow+flow('M545 270 H170 V220')+
'<text x="350" y="312" text-anchor="middle" class="big">Rₑş = '+fmt(R)+' Ω · I = '+fmt(I)+' A · P = '+fmt(P)+' W</text><text x="350" y="334" text-anchor="middle" class="small">E = '+fmt(energyWh)+' Wh · ideal DC eğitim modeli</text></svg>';
};
const cgi=()=>{
if(mode!=='series')return '';
const {I,P}=value(),on=closed&&I>0,vm=on?voltage:0,perLampPower=P/2,glow=on?Math.min(1,perLampPower/6):0;
const wire=(d,color,w=8)=>'<path d="'+d+'" stroke="#263b3b" stroke-width="'+(w+5)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" stroke="#fff" stroke-opacity=".26" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -1.5)" pointer-events="none"/>';
const bulb=(y,n)=>'<g filter="url(#cgishadow)">'+(on?'<circle cx="570" cy="'+y+'" r="'+(44+glow*30)+'" fill="#ffd16b" opacity="'+(0.08+glow*0.2)+'"/>':'')+'<rect x="548" y="'+(y-53)+'" width="44" height="21" rx="5" fill="#344e50" stroke="#d8e5e5" stroke-width="2"/><circle cx="570" cy="'+(y-53)+'" r="5" fill="#c79048" stroke="#fff2d1" stroke-width="1.5"/><rect x="555" y="'+(y-47)+'" width="30" height="15" rx="3" fill="url(#chrome)" stroke="#516a6d" stroke-width="2"/><circle cx="570" cy="'+y+'" r="38" fill="'+(on?'url(#light)':'url(#bulbOff)')+'" stroke="#f0f6f5" stroke-width="5"/><ellipse cx="559" cy="'+(y-14)+'" rx="15" ry="10" fill="url(#glass)"/><path d="M556 '+(y+10)+' L570 '+(y-13)+' L584 '+(y+10)+'" fill="none" stroke="'+(on?'#fff9c6':'#796f69')+'" stroke-width="5" stroke-linecap="round"/><path d="M557 '+(y+9)+' Q563 '+(y+3)+' 570 '+(y+9)+' T583 '+(y+9)+'" fill="none" stroke="'+(on?'#fff6a4':'#63564d')+'" stroke-width="2.5"/><path d="M553 '+(y+13)+' Q570 '+(y+22)+' 587 '+(y+13)+'" stroke="#eaf6f5" stroke-opacity=".6" fill="none" stroke-width="3"/><rect x="548" y="'+(y+32)+'" width="44" height="21" rx="5" fill="#344e50" stroke="#d8e5e5" stroke-width="2"/><circle cx="570" cy="'+(y+53)+'" r="5" fill="#c79048" stroke="#fff2d1" stroke-width="1.5"/><rect x="555" y="'+(y+33)+'" width="30" height="14" rx="3" fill="url(#chrome)" stroke="#516a6d" stroke-width="2"/><text x="626" y="'+(y+6)+'" class="cgilabel">L'+n+' · '+fmt(resistance)+' Ω · '+fmt(vm/2)+' V · '+fmt(perLampPower)+' W</text></g>';
return '<svg class="unit41-cgi" viewBox="0 0 900 490" role="img" aria-label="Seri devre: S1 '+(closed?'kapalı':'açık')+', iki lamba '+(on?'yanıyor':'sönük')+', ampermetre '+fmt(I)+' A, voltmetre '+fmt(vm)+' V"><defs><linearGradient id="board" x2="1" y2="1"><stop stop-color="#e2ebea"/><stop offset="1" stop-color="#91aba9"/></linearGradient><linearGradient id="chrome" x2="1" y2="1"><stop stop-color="#f7ffff"/><stop offset=".5" stop-color="#789296"/><stop offset="1" stop-color="#30464a"/></linearGradient><radialGradient id="light"><stop stop-color="#fffef1"/><stop offset=".5" stop-color="#ffdf80"/><stop offset="1" stop-color="#ec9d2d"/></radialGradient><radialGradient id="bulbOff"><stop stop-color="#eaf2f1" stop-opacity=".92"/><stop offset=".72" stop-color="#b3c2c4"/><stop offset="1" stop-color="#738d90"/></radialGradient><filter id="cgishadow" x="-35%" y="-35%" width="170%" height="180%"><feDropShadow dx="3" dy="7" stdDeviation="6" flood-color="#243c3d" flood-opacity=".45"/></filter><linearGradient id="panelEdge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f9ffff"/><stop offset=".26" stop-color="#a3b8ba"/><stop offset=".7" stop-color="#516e72"/><stop offset="1" stop-color="#203b40"/></linearGradient><radialGradient id="glass"><stop stop-color="#ffffff" stop-opacity=".65"/><stop offset=".65" stop-color="#ffffff" stop-opacity=".08"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><style>.cgilabel{font:700 18px system-ui;fill:#173b3c}.cgidigit{font:700 24px monospace;fill:#afffd2}.cgi-current{animation:cgiflow 1.4s linear infinite}@keyframes cgiflow{to{stroke-dashoffset:-46}}@media(prefers-reduced-motion:reduce){.cgi-current{animation:none}}</style><rect width="900" height="490" rx="18" fill="url(#board)"/><rect x="22" y="22" width="856" height="445" rx="18" fill="#f6faf9" opacity=".3"/><path d="M40 43 H859 M40 43 V449" fill="none" stroke="#ffffff" stroke-opacity=".45" stroke-width="3"/><path d="M42 449 H858 V44" fill="none" stroke="#294c50" stroke-opacity=".4" stroke-width="3"/><circle cx="43" cy="43" r="8" fill="url(#panelEdge)"/><circle cx="856" cy="43" r="8" fill="url(#panelEdge)"/><circle cx="43" cy="446" r="8" fill="url(#panelEdge)"/><circle cx="856" cy="446" r="8" fill="url(#panelEdge)"/>'+
wire('M180 110 H260','#d63a32')+wire('M330 110 H570 V133','#d63a32')+wire('M570 227 V253','#d63a32')+wire('M570 347 V390 H482','#23272b')+wire('M398 390 H180 V222','#23272b')+
(on?'<path d="M180 110 H260 M260 110 H330 M330 110 H570 V133 M570 227 V253 M570 347 V390 H482 M398 390 H180 V222" fill="none" stroke="#ffca62" stroke-width="3" stroke-dasharray="7 16" class="cgi-current" pointer-events="none"/>':'')+
'<rect filter="url(#cgishadow)" x="78" y="110" width="137" height="112" rx="13" fill="url(#chrome)" stroke="#e8f2f2" stroke-width="3"/><rect x="93" y="133" width="107" height="62" rx="5" fill="#173536"/><path d="M94 134 H199 L178 146 H94 Z" fill="#ffffff" opacity=".12"/><text x="146" y="158" text-anchor="middle" class="cgidigit">'+fmt(voltage)+' V</text><text x="146" y="183" text-anchor="middle" fill="#e8f4f2" font-size="15">DC KAYNAK</text><circle cx="180" cy="110" r="11" fill="#3b4b4e" stroke="#f1f6f4" stroke-width="2"/><circle cx="180" cy="110" r="6" fill="#d63a32"/><circle cx="180" cy="222" r="11" fill="#3b4b4e" stroke="#f1f6f4" stroke-width="2"/><circle cx="180" cy="222" r="6" fill="#25282b"/>'+
'<rect filter="url(#cgishadow)" x="247" y="77" width="96" height="68" rx="8" fill="#222a2d" stroke="#7e9395" stroke-width="3"/><rect x="255" y="84" width="80" height="54" rx="5" fill="#10191c" stroke="#637579" stroke-width="2"/><path d="'+(closed?'M260 110 H330':'M260 110')+'" stroke="#b97040" stroke-width="5" stroke-linecap="round"/><circle cx="260" cy="110" r="7" fill="#b77b42" stroke="#e6c99b" stroke-width="1.5"/><circle cx="330" cy="110" r="7" fill="#b77b42" stroke="#e6c99b" stroke-width="1.5"/><g transform="'+(closed?'rotate(-7 295 109)':'rotate(7 295 109)')+'"><rect x="264" y="90" width="62" height="38" rx="4" fill="#e4372b" stroke="#9e221e" stroke-width="2"/><path d="M266 94 H324 L316 101 H267 Z" fill="#ff8a79" opacity=".65"/><text x="280" y="115" font-size="18" font-weight="800" fill="#fff">O</text><text x="310" y="115" font-size="18" font-weight="800" fill="#fff">I</text></g><text x="290" y="60" class="cgilabel">S1 · '+(closed?'1':'0')+'</text>'+
bulb(180,1)+bulb(300,2)+
'<circle cx="398" cy="390" r="9" fill="#263c3f" stroke="#e8f1f0" stroke-width="2"/><circle cx="398" cy="390" r="5" fill="#25282b"/><circle cx="482" cy="390" r="9" fill="#263c3f" stroke="#e8f1f0" stroke-width="2"/><circle cx="482" cy="390" r="5" fill="#25282b"/><rect filter="url(#cgishadow)" x="398" y="357" width="84" height="67" rx="12" fill="url(#chrome)" stroke="#eaf5f5" stroke-width="3"/><rect x="408" y="366" width="64" height="45" rx="5" fill="#173536"/><path d="M409 367 H471 L457 377 H409 Z" fill="#ffffff" opacity=".12"/><text x="440" y="396" text-anchor="middle" class="cgidigit">'+fmt(I)+'</text><text x="440" y="446" text-anchor="middle" class="cgilabel">A · SERİ</text>'+
wire('M570 110 H688 V88 H706','#d63a32',5)+wire('M798 88 H812 V347 H570','#23272b',5)+'<circle cx="570" cy="110" r="7" fill="#d63a32" stroke="#f8e7e1" stroke-width="2"/><circle cx="570" cy="347" r="7" fill="#23272b" stroke="#e8efef" stroke-width="2"/>'+
'<circle cx="706" cy="88" r="9" fill="#283b3f" stroke="#f2f7f6" stroke-width="2"/><circle cx="706" cy="88" r="5" fill="#d63a32"/><circle cx="798" cy="88" r="9" fill="#283b3f" stroke="#f2f7f6" stroke-width="2"/><circle cx="798" cy="88" r="5" fill="#23272b"/><rect filter="url(#cgishadow)" x="706" y="53" width="92" height="71" rx="11" fill="url(#chrome)" stroke="#edf7f7" stroke-width="3"/><rect x="718" y="64" width="69" height="46" rx="5" fill="#173536"/><path d="M719 65 H786 L771 75 H719 Z" fill="#ffffff" opacity=".12"/><text x="752" y="94" text-anchor="middle" class="cgidigit">'+fmt(vm)+'</text><text x="747" y="146" text-anchor="middle" class="cgilabel">V · PARALEL</text>'+
'<text x="450" y="472" text-anchor="middle" class="cgilabel">S1 '+(closed?'KAPALI':'AÇIK')+' · I '+fmt(I)+' A · P '+fmt(P)+' W · ideal DC model</text></svg>';
};
function renderCircuit(){const v=value();$('visual').innerHTML=(mode==='series'?'<div class="unit41-cgi-stage"><p class="unit41-schematic-title">Canlı CGI sahnesi · S1, iki lamba, A ve V</p>'+cgi()+'</div>':'')+'<div class="unit41-live-schematic"><p class="unit41-schematic-title">Aynı elektriksel model · devre şeması</p>'+svg()+'</div>';$('visual').setAttribute('aria-label','S1 '+(closed?'kapalı':'açık')+'; '+mode+' yük; ampermetre '+fmt(v.I)+' A; voltmetre '+fmt(closed?voltage:0)+' V; siyah negatif dönüş hattı');$('circuitSwitch').textContent=closed?'1 · Kapalı':'0 · Açık';$('circuitReadout').textContent='Rₑş = '+fmt(v.R)+' Ω · A = '+fmt(v.I)+' A · V = '+fmt(closed?voltage:0)+' V · P = '+fmt(v.P)+' W · E = '+fmt(v.Wh)+' Wh';$('labStatus').textContent='Geçen sanal süre: '+minutes+' dk · Biriken enerji: '+fmt(energyWh)+' Wh. Yük veya anahtar değişirse önceki tüketim korunur. Gerçek şebeke bağlantısı değildir.';}
$('circuitSwitch').onclick=()=>{closed=!closed;renderCircuit()};$('circuitMode').onchange=e=>{mode=e.target.value;renderCircuit()};$('circuitVoltage').onchange=e=>{voltage=Number(e.target.value);renderCircuit()};$('circuitResistance').onchange=e=>{resistance=Number(e.target.value);renderCircuit()};
const advance=delta=>{energyWh+=value().P*delta/60;minutes+=delta;renderCircuit()};$('labMinute1').onclick=()=>advance(1);$('labMinute10').onclick=()=>advance(10);
$('labToggle').onclick=()=>{const p=$('labPanel');p.hidden=!p.hidden;$('labToggle').setAttribute('aria-expanded',String(!p.hidden));$('labToggle').textContent=p.hidden?'Canlı deneyi aç':'Deney açıklamasını kapat';$('labFrame').hidden=true;renderCircuit()};
$('labCompare').onclick=()=>{const n=Number($('labPrediction').value.replace(',','.'));if(!$('labPrediction').value.trim()||!Number.isFinite(n)){$('labCompareResult').textContent='Geçerli bir tahmin gir.';return}const v=value(),unit=$('labPredictionUnit').value,actual=unit==='V'?(closed?voltage:0):unit==='W'?v.P:unit==='Wh'?v.Wh:v.I;$('labCompareResult').textContent='Tahmin: '+fmt(n)+' '+unit+' · Hesaplanan: '+fmt(actual)+' '+unit+' · Fark: '+fmt(Math.abs(n-actual))+' '+unit};
chapters.forEach((p,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=(i+1)+'. '+p.title;$('chapter').append(o)});
function stop(){voiceEpoch++;playing=false;try{speechSynthesis.cancel()}catch{}$('play').textContent='▶ Dinle';$('voiceState').textContent='Anlatım durduruldu'}
function render(){const s=sentences[index],p=chapters[s.part];$('chapter').value=String(s.part);$('title').textContent=p.title;$('page').textContent='s. '+p.page+' · Bölüm '+(s.part+1)+' / '+chapters.length;$('caption').textContent=s.text;$('sentenceCount').textContent='Cümle '+(s.within+1)+' / '+p.sentences.length;$('progress').max=sentences.length;$('progress').value=index+1;$('count').textContent=(index+1)+' / '+sentences.length;$('prev').disabled=index===0;$('next').textContent=index===sentences.length-1?'Alıştırmalara geç →':'Sonraki →';renderCircuit()}
function showLesson(){stop();$('lesson').hidden=false;$('exercise').hidden=true;$('summary').hidden=true;render()}
function showQuiz(review=false){stop();reviewOnly=review===true;if(!reviewOnly)reviewQueue=[];wrong=[];$('lesson').hidden=true;$('exercise').hidden=false;$('summary').hidden=true;quizIndex=0;correctCount=0;question()}
function question(){answered=false;const q=lesson.questions[reviewOnly?reviewQueue[quizIndex]:quizIndex];$('quizPosition').textContent='Soru '+(quizIndex+1)+' / '+(reviewOnly?reviewQueue.length:lesson.questions.length);$('quizSource').textContent=lesson.order+' · s. '+lesson.pages[0];$('quizPrompt').textContent=q[0];$('quizTable').hidden=true;$('answers').replaceChildren();q[1].forEach((t,i)=>{const label=document.createElement('label'),radio=document.createElement('input');radio.type='radio';radio.name='answer';radio.value=i;label.append(radio,document.createTextNode(t));$('answers').append(label)});$('feedback').textContent='';$('nextQuestion').disabled=true;$('checkAnswer').disabled=false;$('progress').max=reviewOnly?reviewQueue.length:lesson.questions.length;$('progress').value=quizIndex+1;$('count').textContent=(quizIndex+1)+' / '+(reviewOnly?reviewQueue.length:lesson.questions.length)}
$('answerForm').onsubmit=e=>{e.preventDefault();if(answered)return;const chosen=$('answers').querySelector('input:checked');if(!chosen){$('feedback').textContent='Bir cevap seç.';return}answered=true;const q=lesson.questions[reviewOnly?reviewQueue[quizIndex]:quizIndex],ok=Number(chosen.value)===q[2];if(ok)correctCount++;else wrong.push(reviewOnly?reviewQueue[quizIndex]:quizIndex);$('feedback').textContent=(ok?'Doğru! ':'Tekrar düşün. ')+q[3];$('feedback').dataset.result=ok?'correct':'wrong';$('nextQuestion').disabled=false;$('checkAnswer').disabled=true};
$('nextQuestion').onclick=()=>{if(++quizIndex<(reviewOnly?reviewQueue.length:lesson.questions.length)){question();return}$('exercise').hidden=true;$('summary').hidden=false;$('summaryTitle').textContent=lesson.order+' · Alıştırmalar tamamlandı';$('firstScore').textContent=correctCount+'/'+(reviewOnly?reviewQueue.length:lesson.questions.length);$('masteryScore').textContent=correctCount;$('remainingScore').textContent=wrong.length;reviewQueue=[...new Set(wrong)]};
$('prev').onclick=()=>{stop();index=Math.max(0,index-1);render()};$('next').onclick=()=>{if(index===sentences.length-1)showQuiz(false);else{stop();index++;render()}};
$('chapter').onchange=e=>{stop();index=sentences.findIndex(s=>s.part===Number(e.target.value));render()};
$('practice').onclick=()=>showQuiz(false);$('returnLesson').onclick=showLesson;$('reviewLesson').onclick=showLesson;$('retry').onclick=()=>{if(!reviewQueue.length){$('summaryMessage').textContent='Tekrar gerektiren soru yok.';return}showQuiz(true)};$('restart').onclick=()=>showQuiz(false);
$('play').onclick=()=>{if(playing){stop();return}if(!('speechSynthesis'in window)){$('voiceState').textContent='Tarayıcıda ses desteği yok.';return}playing=true;const token=++voiceEpoch;const speak=()=>{if(!playing||token!==voiceEpoch)return;const u=new SpeechSynthesisUtterance(sentences[index].text);const tr=speechSynthesis.getVoices().filter(v=>/^tr/i.test(v.lang));u.voice=tr.find(v=>/tolga/i.test(v.name))||tr[0]||null;u.lang='tr-TR';u.rate=.95;u.onend=()=>{if(!playing||token!==voiceEpoch)return;if(index<sentences.length-1){index++;render();speak()}else stop()};u.onerror=()=>{if(token!==voiceEpoch)return;stop();$('voiceState').textContent='Ses kullanılamıyor; metinden devam edebilirsin'};speechSynthesis.speak(u)};speak();$('voiceState').textContent='Türkçe anlatım';$('play').textContent='■ Durdur'};
$('stop').onclick=stop;
$('textSmaller').onclick=()=>{scale=Math.max(.8,scale-.1);$('caption').style.fontSize=scale+'em'};$('textLarger').onclick=()=>{scale=Math.min(1.8,scale+.1);$('caption').style.fontSize=scale+'em'};$('textReset').onclick=()=>{scale=1;$('caption').style.fontSize=''};
$('labPredictionUnit').onchange=()=>{$('labPrediction').value='';$('labCompareResult').textContent=''};
$('labTopic').onchange=()=>{const units={volt:'V',amp:'A',watt:'W',energy:'Wh'};$('labPredictionUnit').value=units[$('labTopic').value];$('labCompareResult').textContent=''};
// User-selectable UI palette; electrical symbols, CGI, wire colors and measurements remain untouched.
const themeChoices={
  original:{label:'Orijinal (yeşil)',ink:'#19343e',green:'#126c63',soft:'#e5f5ef',line:'#d4e3e4',bg:'#f3f7f7',bar:'#16434a',link:'#e4f5f2'},
  blue:{label:'Mavi',ink:'#18344f',green:'#175eae',soft:'#e8f1ff',line:'#cbdcf1',bg:'#f3f7fd',bar:'#153d70',link:'#eef5ff'},
  purple:{label:'Mor',ink:'#382b50',green:'#7047a6',soft:'#f0eafd',line:'#ddd0ef',bg:'#f8f5fd',bar:'#48316b',link:'#f8f0ff'},
  pastelRose:{label:'Pastel gül',ink:'#503841',green:'#a95776',soft:'#f9e9ef',line:'#e8ced9',bg:'#fdf6f8',bar:'#79445a',link:'#fff0f5'},
  amber:{label:'Kehribar',ink:'#443523',green:'#96600f',soft:'#fff1d6',line:'#e8d7b9',bg:'#fcf8f0',bar:'#63441c',link:'#fff3db'},
  dark:{label:'Koyu',ink:'#e8f0f3',green:'#80d8c6',soft:'#273e45',line:'#40545d',bg:'#15262d',bar:'#0e1d25',link:'#d9f7ef'}
};
const themeStyle=document.createElement('style');
themeStyle.id='edu-user-theme-style';
themeStyle.textContent=`body[data-ui-theme] {background:var(--bg);color:var(--ink)}
body[data-ui-theme] header,body[data-ui-theme] footer{background:var(--theme-bar)}
body[data-ui-theme] header a{color:var(--theme-link)}
body[data-ui-theme] .lesson,body[data-ui-theme] .exercise{background:var(--theme-surface);color:var(--ink);border-color:var(--line)}
body[data-ui-theme] button:not(.primary),body[data-ui-theme] select{background:var(--theme-surface);color:var(--ink);border-color:var(--line)}
body[data-ui-theme] .primary{background:var(--theme-primary);color:var(--theme-primary-text);border-color:var(--theme-primary)}
body[data-ui-theme] .lesson-top .edu-theme-picker{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font-size:14px}
body[data-ui-theme] .lesson-top .edu-theme-picker select{min-height:36px;max-width:150px;padding:4px 8px}
body[data-ui-theme] .slidehead p{color:var(--theme-primary)}
@media(max-width:700px){body[data-ui-theme] .lesson-top{flex-wrap:wrap}body[data-ui-theme] .edu-theme-picker{margin-left:auto}}`;
document.head.appendChild(themeStyle);
const themePicker=document.createElement('label');
themePicker.className='edu-theme-picker';
themePicker.textContent='Tema rengi ';
const themeSelect=document.createElement('select');
themeSelect.id='eduThemeChoice';
themeSelect.setAttribute('aria-label','Arayüz tema rengini seç');
Object.entries(themeChoices).forEach(([value,choice])=>{const option=document.createElement('option');option.value=value;option.textContent=choice.label;themeSelect.appendChild(option)});
themePicker.appendChild(themeSelect);
document.querySelector('.lesson-top').appendChild(themePicker);
const themeStorageKey='elektrik-edu-ui-theme-v1';
const setTheme=name=>{
  const choice=themeChoices[name]||themeChoices.original;
  const root=document.documentElement;
  root.style.setProperty('--ink',choice.ink);
  root.style.setProperty('--green',choice.green);
  root.style.setProperty('--soft',choice.soft);
  root.style.setProperty('--line',choice.line);
  root.style.setProperty('--bg',choice.bg);
  root.style.setProperty('--theme-bar',choice.bar);
  root.style.setProperty('--theme-link',choice.link);
  root.style.setProperty('--theme-surface',name==='dark'?'#21343d':'#ffffff');
  root.style.setProperty('--theme-primary',name==='dark'?'#29685f':choice.green);
  root.style.setProperty('--theme-primary-text','#ffffff');
  document.body.dataset.uiTheme=name;
  themeSelect.value=name;
};
let storedTheme='original';
try{storedTheme=localStorage.getItem(themeStorageKey)||'original'}catch(_){}
setTheme(Object.hasOwn(themeChoices,storedTheme)?storedTheme:'original');
themeSelect.addEventListener('change',()=>{setTheme(themeSelect.value);try{localStorage.setItem(themeStorageKey,themeSelect.value)}catch(_){}});

// Compact top controls: expose existing experiment tools on demand, without
// moving/removing any CGI, schematic, narration, or measurement elements.
const toolsToggle=document.createElement('button');
toolsToggle.id='eduLessonToolsToggle';toolsToggle.type='button';
toolsToggle.setAttribute('aria-controls','labPrediction labTopic');
toolsToggle.setAttribute('aria-expanded','false');
toolsToggle.textContent='Deney ve ölçüm ayarları ▾';
document.querySelector('.lesson-top').appendChild(toolsToggle);
document.body.classList.add('edu-lesson-tools-collapsed');
toolsToggle.addEventListener('click',()=>{
 const expanded=document.body.classList.toggle('edu-lesson-tools-collapsed')===false;
 toolsToggle.setAttribute('aria-expanded',String(expanded));
 toolsToggle.textContent=expanded?'Deney ve ölçüm ayarlarını gizle ▴':'Deney ve ölçüm ayarları ▾';
});

showLesson();
})();