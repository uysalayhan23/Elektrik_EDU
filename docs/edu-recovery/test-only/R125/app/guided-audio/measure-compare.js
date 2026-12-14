'use strict';
(function(){
const W=window,fmt=x=>Number(x).toLocaleString('tr-TR',{maximumFractionDigits:3});
function definitions(id){
 if(typeof id==='string')return W.EDU_GROUP_COMPARE?.definitions(id,new URLSearchParams(location.search).get('lesson'))||null;
 const M=W['EDU_R'+id+'_MODEL'],I=()=>M.initial(),make=(title,explain,unit,a,b,value,labels,motion)=>({title,explain,unit,a,b,value,labels,motion});
 switch(id){
 case 11:{const s={mode:'ruler',part:140,offset:0,angle:0,width:3.2,length:4,axis:'width',reference:'rear',extension:1,exploded:false,power:false,aim:false};return {M,view:{yaw:0,pitch:.12,distance:9},cases:[
 make('Cetvel: doğrultu hatası','Parça aynı uzunlukta; eğik yerleşimde cetvel doğrultusundaki izdüşüm kısalır.','mm',s,{...s,angle:15},x=>M.readings(x).rulerRead,['Hizalı','15° eğik'],(x,t)=>({...x,angle:x.angle*t})),
 make('Metre: eğik ölçme','Oda genişliği sabittir. Eğik ölçüm yolu dik mesafeden daha uzundur.','m',{...s,mode:'tape'},{...s,mode:'tape',angle:15},x=>M.readings(x).tape,['Dik doğrultu','15° eğik'],(x,t)=>({...x,angle:x.angle*t}))]};}
 case 12:{const s={mode:'outer',n:100,digital:false,gap:17.08,size:17.08,error:0,tare:0,locked:false,exploded:false,present:true,sampleId:'lamba'};return {M,view:{yaw:0,pitch:.10,distance:10.8},cases:[
 make('Kumpas: sıfır hatası','Çene açıklığı aynı kalır; ham okuma sıfır sapması kadar değişir.','mm',s,{...s,error:.12},x=>M.reading(x).raw,['Sapma yok','+0,12 mm sapma']),
 make('Kumpas: çözünürlük','Aynı açıklığın farklı bölüntülerde yuvarlanması farklı sonuç verebilir.','mm',{...s,n:20},s,x=>M.reading(x).raw,['0,05 mm','0,01 mm'])]};}
 case 13:{const s={steps:250,size:250,zero:0,present:false,locked:false,clicks:0,view:'assembled',digital:false,part:'frame'};return {M,view:{yaw:0,pitch:.12,distance:12},cases:[
 make('Mikrometre: bir tam tur','50 tambur bölüntüsü bir tur ve 0,50 mm ideal ilerleme demektir.','mm',s,{...s,steps:300},x=>M.read(x).gap,['2,50 mm','Bir tur açık'],(x,t)=>({...x,steps:250+Math.round((x.steps-250)*t)})),
 make('Mikrometre: tek bölüntü','Bir bölüntü 0,01 mm ideal mil ilerlemesine karşılık gelir.','mm',s,{...s,steps:251},x=>M.read(x).gap,['Başlangıç','Bir bölüntü açık'])]};}
 case 14:{const s=I();return {M,view:{yaw:0,pitch:.12,distance:12},cases:[
 make('Emaye ve bakır çapı','Dairesel kesitte tek taraf kaplama kalınlığı iki çap arasındaki farkın yarısıdır.','mm',{...s,scene:'example',coated:true,present:true,size:M.diameter(0,true),steps:M.diameter(0,true)},{...s,scene:'example',coated:false,present:true,size:M.diameter(0,false),steps:M.diameter(0,false)},x=>M.read(x).raw/100,['Emayeli','Çıplak']),
 make('Ham okuma ve sıfır hatası','Mekanik açıklık değişmez; sıfır sapması ham okumayı değiştirir.','mm',{...s,scene:'example',present:false,steps:103,zero:0},{...s,scene:'example',present:false,steps:103,zero:2},x=>M.read(x).raw/100,['Sapma yok','+0,02 mm'])]};}
 case 15:{const s={...I(),lamp:true,warm:true,power:true,ready:true,safe:true,checked:true};return {M,view:{yaw:0,pitch:.08,distance:12},cases:[
 make('Lüksmetre: mesafe','İdeal noktasal kaynakta mesafe iki katına çıktığında doğrudan aydınlık dörtte bire iner.','lx',s,{...s,cm:40},x=>M.physics(x).total,['20 cm','40 cm'],(x,t)=>({...x,cm:20+(x.cm-20)*t})),
 make('Lüksmetre: geliş açısı','Mesafe sabitken ideal kosinüs etkisi aydınlığı değiştirir.','lx',s,{...s,angle:60},x=>M.physics(x).total,['0°','60°'],(x,t)=>({...x,angle:x.angle*t}))]};}
 case 16:{const s={...I(),T:1,time:1};return {M,view:{yaw:0,pitch:.08,distance:11},cases:[
 make('Takometre: darbe/tur','İki işaret algılanıp cihaz bir işaret varsayarsa ideal gösterge iki katına çıkar.','dev/dak',s,{...s,marks:2},x=>M.sample(x).rpm,['1 işaret','2 işaret / yanlış ayar'],(x,t)=>({...x,time:x.T*t})),
 make('Takometre: başlık kayması','Temaslı başlığın temsilî kayması okunan devri azaltır.','dev/dak',{...s,mode:'contact'},{...s,mode:'contact',slip:10},x=>M.sample(x).rpm,['Kayma yok','%10 kayma'],(x,t)=>({...x,time:x.T*t}))]};}
 case 17:{const R=W.EDU_R16_MODEL,s={...I(),prepared:true,motor:true,fixture:true,stage:'complete',elapsed:2};return {M,view:{yaw:0,pitch:.08,distance:11},cases:[
 make('Optik ölçüm: yanlış işaret','Aynı referans devrinde yanlış darbe/tur ayarı farklı sonuç verir.','dev/dak',s,{...s,scenario:2},x=>R.sample(M.frame(x)).rpm,['Optik temel','Yanlış ayar']),
 make('Temaslı ölçüm: kayma','Aynı referans devrinde kayma okunan değeri azaltır.','dev/dak',{...s,scenario:1},{...s,scenario:3},x=>R.sample(M.frame(x)).rpm,['Temaslı temel','%10 kayma'])]};}
 case 18:{const s={...I(),scene:'field',power:true,checked:true,aim:true,burst:false,t:4,weight:'Z'};return {M,view:{yaw:0,pitch:.08,distance:11},cases:[
 make('Desibelmetre: mesafe','İdeal serbest alan noktasal kaynakta mesafe iki katına çıkınca yaklaşık 6 dB azalma olur.','dB',s,{...s,r:2},x=>M.sample(x).live,['1 m','2 m'],(x,t)=>({...x,r:1+(x.r-1)*t})),
 make('Desibelmetre: kısa olay','Hızlı ve yavaş zaman ağırlıkları aynı kısa ses olayına farklı tepe tepkileri verir.','dB',{...s,burst:true,speed:'F',t:1.25},{...s,burst:true,speed:'S',t:1.25},x=>M.sample(x).max,['Fast','Slow'],(x,t)=>({...x,t:1.25*t}))]};}
 case 19:{const s={...I(),power:true,checked:true,safe:true,aim:true};return {M,view:{yaw:-.35,pitch:.12,distance:12},cases:[
 make('IR termometre: spot','Spot hedefi aştığında arka plan da ideal ölçüm modeline katılır.','°C',s,{...s,dist:90},x=>M.infrared(x).temp,['30 cm','90 cm'],(x,t)=>({...x,dist:30+(x.dist-30)*t})),
 make('Temaslı termometre: bekleme','Sensör sıcaklığı hedefe zamanla yaklaşır; bunlar ideal anlık sensör değerleridir.','°C',{...s,mode:'contact',scene:'contact',t:3},{...s,mode:'contact',scene:'contact',t:12},x=>M.contact(x).temp,['3 saniye','12 saniye'],(x,t)=>({...x,t:x.t*t}))]};}
 default:return W.EDU_MECHANICAL_COMPARE?.definitions(id)||null;
 }
}
// Inspection transforms only presentation state; comparison calculations use the untouched model state.
const INSPECTIONS={
 'coil-diode':{modes:[['normal','Dış görünüş'],['cut','Nüve veya jonksiyon kesiti (temsilî)']],available:s=>['coil','types','connect','measure','coilapp','diode','diocheck','dioapp'].includes(s.key)&&s.part!=='led'&&(!['coil','types','connect','measure','coilapp'].includes(s.key)||s.core!=='air'),apply:(s,v)=>({...s,cut:v.mode==='cut'})},
 'trans-scope':{modes:[['normal','Röle dış görünüşü'],['cut','Bobin ve kontak iç düzeni (temsilî)']],available:s=>['relay','relayapp'].includes(s.key),apply:(s,v)=>({...s,cut:v.mode==='cut'})},
 23:{modes:[['normal','Birleşik mengene'],['cut','Vida ve sabit somun kesiti']],apply:(s,v)=>({...s,cut:v.mode==='cut'})},
 25:{modes:[['normal','Matkap dış görünüşü'],['cut','Aktarma ve motor iç düzeni (temsilî)']],apply:(s,v)=>({...s,cut:v.mode==='cut'})},
 27:{modes:[['normal','Birleşik panç'],['cut','Panç ve pilot uç kesiti']],apply:(s,v)=>({...s,cut:v.mode==='cut'})},
 capacitors:{modes:[['normal','Dış görünüş'],['cut','Sargı ve dielektrik kesiti']],available:s=>['types','codes','connections','measure'].includes(s.key),apply:(s,v)=>({...s,cut:v.mode==='cut'})},
 12:{modes:[['normal','Birleşik'],['scale','Ayrılmış verniyer plakası']],apply:(s,v)=>({...s,exploded:v.mode==='scale'})},
 13:{modes:[['normal','Birleşik'],['cut','Boyuna kesit'],['explode','Eksen boyunca ayrılmış kesit']],parts:[['none','Tüm parçalar'],['frame','Gövde'],['anvil','Sabit örs'],['spindle','Mil'],['sleeve','Kovan'],['thimble','Tambur'],['screw','Vida ve somun'],['ratchet','Cırcır'],['lock','Kilit'],['adjust','Ayar bölgesi']],apply:(s,v)=>({...s,view:v.mode==='explode'?'exploded':v.mode==='cut'||v.part==='screw'?'cutaway':'assembled',part:v.part,separation:v.separation})},
 14:{modes:[['normal','Mikrometre ve numune'],['cut','Boyuna kesit'],['explode','Eksen boyunca ayrılmış kesit'],['section','Büyütülmüş bakır ve emaye kesitleri']],parts:[['none','Tüm parçalar'],['spindle','Mil'],['sleeve','Kovan'],['thimble','Tambur'],['screw','Vida'],['ratchet','Cırcır']],apply:(s,v)=>({...s,scene:v.mode==='section'?'section':'example',view:v.mode==='explode'?'exploded':v.mode==='cut'||v.part==='screw'?'cutaway':'assembled',part:v.part,separation:v.separation})},
 16:{modes:[['normal','Ölçüm maketi'],['device','Cihaz dış görünüşü'],['cut','Cihaz iç düzeni (temsilî)']],apply:(s,v)=>({...s,scene:v.mode==='normal'?'lab':'device',cut:v.mode==='cut'})},
 19:{modes:[['normal','Ölçüm maketi'],['device','IR cihaz dış görünüşü'],['cut','IR cihaz iç düzeni (temsilî)']],allowed:(s,v)=>s.mode==='ir'||v.mode==='normal',apply:(s,v)=>({...s,scene:v.mode==='normal'?s.scene:'device',cut:v.mode==='cut'})}
};
function inspectionState(id,s,v){const d=INSPECTIONS[id];return d&&(!d.available||d.available(s))&&(!d.allowed||d.allowed(s,v))?d.apply(s,v):s}
// Shared camera and playback are independent of the original lesson state.
const radians=d=>d*Math.PI/180, degrees=r=>r*180/Math.PI,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const VIEWS={
 perspective:{yaw:.55,pitch:-.30,ortho:false},
 iso:{yaw:Math.PI/4,pitch:-Math.atan(1/Math.sqrt(2)),ortho:true},
 front:{yaw:0,pitch:0,ortho:true},rear:{yaw:Math.PI,pitch:0,ortho:true},
 right:{yaw:-Math.PI/2,pitch:0,ortho:true},left:{yaw:Math.PI/2,pitch:0,ortho:true},
 top:{yaw:0,pitch:-Math.PI/2,ortho:true},bottom:{yaw:0,pitch:Math.PI/2,ortho:true}
};
function mount(root,id){
 const D=definitions(id);if(!D||!root)return false;
 const e=(tag,text)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;return x},button=(text,action)=>{const b=e('button',text);b.type='button';b.onclick=action;return b};
 let idx=0,side=0,t=1,renderer=null,raf=0,last=null,active=false,revealed=false,speed=1,displayKey='',modelState=null,modelValue=null,valueKey='';
 const progress=D.cases.map(()=>({side:0,t:1,revealed:false,prediction:null,feedback:''}));
 const key='Elektrik_EDU:compare:v1:'+JSON.stringify([root.id||'',id,typeof location==='undefined'?'':location.search]);
 const signature=JSON.stringify(D.cases.map(c=>[c.title,c.explain,c.unit,c.labels,c.a,c.b,String(c.value),String(c.motion||'')]));
 let restoredIndex=0,observed=null,readable=false,conflict=false,restored=false;
 try{observed=localStorage.getItem(key);readable=true;const saved=JSON.parse(observed||'null');if(saved?.version===1&&saved.signature===signature&&Number.isInteger(saved.index)&&saved.index>=0&&saved.index<progress.length&&Array.isArray(saved.states)&&saved.states.length===progress.length&&saved.states.every(p=>p&&(p.side===0||p.side===1)&&Number.isFinite(p.t)&&p.t>=0&&p.t<=1&&typeof p.revealed==='boolean'&&(p.prediction===null||p.revealed&&[0,1,2].includes(p.prediction)))){
  saved.states.forEach((p,i)=>Object.assign(progress[i],{side:p.side,t:p.t,revealed:p.revealed,prediction:p.prediction,feedback:predictionFeedback(D.cases[i],p.prediction)}));restoredIndex=saved.index;restored=true;
 }}catch{}
 function remember(){Object.assign(progress[idx],{side,t,revealed,feedback:feedback.textContent});if(!conflict&&readable)try{if(localStorage.getItem(key)!==observed)conflict=true;else{const next=JSON.stringify({version:1,signature,index:idx,states:progress.map(({side,t,revealed,prediction})=>({side,t,revealed,prediction}))});if(next!==observed)localStorage.setItem(key,next);observed=next;saveStatus.textContent='İnceleme ilerlemesi bu tarayıcıya kaydedildi.';return}}catch{readable=false}saveStatus.textContent=conflict?'Başka oturumdaki kayıt korundu; bu oturum kaydedilmiyor.':'Yerel kayıt kullanılamıyor; ilerleme bu oturumda korunur.'}
 function predictionFeedback(c,i){if(i===null)return '';const av=c.value(c.a),bv=c.value(c.b);if(!Number.isFinite(av)||!Number.isFinite(bv))return 'İki geçerli sayısal sonuç olmadığından değişimin yönü değerlendirilemez.';const delta=bv-av,correct=Math.abs(delta)<1e-8?1:delta<0?0:2;return i===correct?'Evet, model de bunu gösteriyor.':'İki sonucu inceleyip nedeni birlikte düşünelim.'}
 const cur=()=>D.cases[idx],selected=()=>side?cur().b:cur().a;
 const title=e('h3'),desc=e('p'),tabs=e('div'),controls=e('div'),status=e('p'),canvas=e('canvas'),result=e('p'),feedback=e('p'),prediction=e('p','B koşulunda sonuç nasıl değişir?'),answers=e('div'),table=e('table'),body=e('tbody'),motion=e('div'),cameraDock=e('details'),cameraBody=e('div'),cameraStatus=e('p'),motionStatus=e('p'),saveStatus=e('p',restored?'Önceki inceleme kaydı açıldı.':'İnceleme ilerlemesi oturum içinde korunur.');
 const view={...D.view,ortho:D.view.ortho===true},initial={...view},inspection=INSPECTIONS[id],inspect={mode:'normal',part:'none',separation:1};
 const minDistance=Math.max(2,initial.distance*.4),maxDistance=Math.min(60,initial.distance*2.4);
 function range(name,min,max,step,value,action){const label=e('label',name+' '),input=e('input');input.type='range';input.min=min;input.max=max;input.step=step;input.value=value;input.oninput=()=>action(Number(input.value));label.append(input);return {label,input}}
 function selectBox(name,options,action){const label=e('label',name+' '),input=e('select');for(const [value,title] of options){const o=e('option',title);o.value=value;input.append(o)}input.onchange=()=>action(input.value);label.append(input);return {label,input}}
 const az=range('Yön',-180,180,.5,degrees(view.yaw),v=>{view.yaw=radians(v);custom()}),tilt=range('Bakış eğimi',-90,90,.5,degrees(view.pitch),v=>{view.pitch=radians(v);custom()}),zoom=range('Yakınlaştırma',minDistance,maxDistance,.1,view.distance,v=>{view.distance=v;syncCamera();draw()});
 const preset=selectBox('Teknik görünüş',[['custom','Serbest görünüş'],['perspective','Üç çeyrek perspektif'],['iso','İzometrik'],['front','Ön (+Z)'],['rear','Arka (−Z)'],['right','Sağ (+X)'],['left','Sol (−X)'],['top','Üst (+Y)'],['bottom','Alt (−Y)']],v=>{if(VIEWS[v])Object.assign(view,VIEWS[v]);syncCamera();draw()});
 const projection=selectBox('İzdüşüm',[['perspective','Perspektif'],['ortho','Ortografik']],v=>{view.ortho=v==='ortho';custom()});
 const reset=button('Başlangıç görünümü',()=>{Object.assign(view,initial);custom()});
 const inspectMode=inspection?selectBox('Model incelemesi',inspection.modes,v=>{inspect.mode=v;syncInspect();draw()}):null;
 const inspectPart=inspection?.parts?selectBox('Vurgulanan parça',inspection.parts,v=>{inspect.part=v;draw()}):null;
 const spacing=inspection?.parts?range('Eksen boyunca ayırma (%)',0,100,1,100,v=>{inspect.separation=v/100;draw()}):null;
 const note=e('p','İnceleme yalnız görünümü değiştirir. Ayrılmış kesit, temsili kısmi montaj incelemesidir; gerçek sökme talimatı değildir. R14 kesit büyütmesi iki numuneyi aynı ölçekle gösterir.');
 function syncInspect(){if(!inspection)return;const available=!inspection.available||inspection.available(selected());inspectMode.label.hidden=!available;note.hidden=!available;const valid=!inspection.allowed||inspection.allowed(selected(),inspect);if(!valid){inspect.mode='normal';inspectMode.input.value='normal'}if(spacing)spacing.label.hidden=inspect.mode!=='explode';if(inspectPart)inspectPart.label.hidden=inspect.mode==='section';note.textContent=id==='capacitors'?'İki folyo ve iki ayırıcı tabaka, büyütülmüş temsilî sargı geometrisidir. Gerçek üretim ölçüleri veya iç bağlantı şeması değildir.':id===19&&selected().mode!=='ir'?'Temaslı ölçümde IR cihaz görünüşü kullanılmaz.':id===14&&inspect.mode==='section'?'İki telin büyütülmüş kesiti yan yana; aynı ölçek. Ölçüm hesabı seçili koşula aittir.':'İnceleme yalnız görünümü değiştirir; temsilî model gerçek sökme veya kalibrasyon talimatı değildir.'}
 function syncCamera(){az.input.value=degrees(view.yaw);tilt.input.value=degrees(view.pitch);zoom.input.value=view.distance;projection.input.value=view.ortho?'ortho':'perspective';cameraStatus.textContent='Yön '+Math.round(degrees(view.yaw))+'° · eğim '+Math.round(degrees(view.pitch))+'° · yakınlık '+(initial.distance/view.distance).toFixed(2)+'×'}
 function custom(){preset.input.value='custom';syncCamera();draw()}
 const scrub=range('Hareket ilerlemesi',0,100,1,100,v=>{stop();t=v/100;draw();remember()});
 const rate=selectBox('Öğretim hızı',[['0.25','¼×'],['0.5','½×'],['1','1×'],['2','2×']],v=>{speed=Number(v);last=null;syncMotion()});rate.input.value='1';
 const play=button('Oynat',()=>{if(!cur().motion||raf)return;if(t>=1)t=0;last=null;draw();raf=requestAnimationFrame(frame);syncMotion()}),pause=button('Duraklat',()=>{stop();remember()}),restart=button('Başa dön',()=>{stop();t=0;draw();remember()}),back=button('− %5',()=>step(-.05)),forward=button('+ %5',()=>step(.05));
 function step(delta){stop();t=clamp(Math.round((t+delta)*100)/100,0,1);draw();remember()}
 function syncMotion(){scrub.input.value=Math.round(t*100);play.disabled=!!raf;pause.disabled=!raf;back.disabled=t<=0;forward.disabled=t>=1;motionStatus.textContent='İlerleme %'+Math.round(t*100)+' · '+(raf?'oynatılıyor':'duraklatıldı')+' · '+speed.toLocaleString('tr-TR')+'× eğitim hızı (gerçek işlem süresi değildir).'}
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=null;syncMotion()}
 function frame(now){if(last!==null)t=clamp(t+Math.max(0,now-last)*speed/2200,0,1);last=now;draw();if(t<1)raf=requestAnimationFrame(frame);else{stop();remember()}}
 const a=button('A',()=>{choose(0);remember()}),b=button('B',()=>{choose(1);remember()}),open=button('3D incelemeyi aç',()=>{if(active){dispose();return}active=true;canvas.hidden=false;cameraDock.hidden=false;try{renderer=D.M.create(canvas,v=>status.textContent=v)}catch(err){status.textContent='3D başlatılamadı.'}if(!renderer){status.textContent='3D erişilemiyor; sayısal inceleme kullanılabilir.';canvas.hidden=true;cameraDock.hidden=true;active=false;return}open.textContent='3D incelemeyi kapat';draw()}),reveal=button('Sonuçları göster',()=>{showResult();remember()});
 tabs.className=controls.className=answers.className=motion.className=cameraBody.className='edu-compare-controls';cameraDock.className='edu-compare-camera';cameraDock.hidden=true;cameraDock.append(e('summary','3D kamera ve teknik görünüşler'),cameraBody,cameraStatus);cameraBody.append(preset.label,projection.label,az.label,tilt.label,zoom.label,reset);if(inspectMode){cameraBody.append(inspectMode.label);if(inspectPart)cameraBody.append(inspectPart.label);if(spacing)cameraBody.append(spacing.label);cameraBody.append(note);inspectMode.input.value='normal';if(inspectPart)inspectPart.input.value='none';syncInspect()}
 motion.append(play,pause,restart,back,forward,rate.label,scrub.label,motionStatus);status.setAttribute('role','status');feedback.setAttribute('aria-live','polite');canvas.setAttribute('aria-label','Seçili ölçüm koşulunun mevcut 3D modeli');canvas.hidden=true;canvas.width=900;canvas.height=540;canvas.className='edu-compare-canvas';
 const header=e('thead'),row=e('tr');for(const h of ['Koşul','Modelin son değeri'])row.append(e('th',h));header.append(row);table.append(header,body);table.hidden=true;
 function dispose(){stop();renderer?.dispose();renderer=null;active=false;canvas.hidden=true;cameraDock.hidden=true;open.textContent='3D incelemeyi aç';status.textContent=''}
 function draw(){const c=cur(),key=idx+':'+side+':'+(c.motion?t:1);if(displayKey!==key){modelState=c.motion?c.motion(selected(),t):selected();displayKey=key;valueKey=''}if(revealed&&valueKey!==key){modelValue=c.value(modelState);valueKey=key}result.textContent=c.labels[side]+(c.motion?' · %'+Math.round(t*100):'')+(revealed?' · '+(!Number.isFinite(modelValue)?'Geçerli ölçüm henüz yok':fmt(modelValue)+' '+c.unit):' · önce tahminini yap');syncMotion();if(renderer)try{renderer.draw(inspectionState(id,modelState,inspect),view,0)}catch(err){status.textContent='3D çizilemedi; sayısal sonuç korunuyor.'}}
 function choose(i,position=1){stop();side=i;t=position;syncInspect();a.setAttribute('aria-pressed',String(!i));b.setAttribute('aria-pressed',String(!!i));draw()}
 function showResult(){const c=cur();revealed=true;body.replaceChildren();for(const [i,v] of [c.value(c.a),c.value(c.b)].entries()){const row=e('tr');row.append(e('td',c.labels[i]),e('td',!Number.isFinite(v)?'Geçerli ölçüm yok':fmt(v)+' '+c.unit));body.append(row)}table.hidden=false;desc.textContent=c.explain;draw()}
 for(const [i,c] of D.cases.entries())tabs.append(button((i+1)+' · '+c.title,()=>select(i,true)));
 function markPrediction(){Array.from(answers.children).forEach((x,i)=>x.setAttribute('aria-pressed',String(progress[idx].prediction===i)))}
 for(const [i,name] of ['Azalır','Aynı kalır','Artar'].entries())answers.append(button(name,()=>{progress[idx].prediction=i;markPrediction();feedback.textContent=predictionFeedback(cur(),i);showResult();remember()}));
 function select(i,user=false){stop();if(user)Object.assign(progress[idx],{side,t,revealed,feedback:feedback.textContent});idx=i;const p=progress[i];revealed=p.revealed;title.textContent=cur().title;desc.textContent='A ve B koşullarını incele; önce değişimin yönünü tahmin et.';feedback.textContent=p.feedback;table.hidden=true;motion.hidden=!cur().motion;Array.from(tabs.children).forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));a.textContent='A · '+cur().labels[0];b.textContent='B · '+cur().labels[1];markPrediction();choose(p.side,p.t);if(p.revealed)showResult();if(user)remember()}
 controls.append(a,b,open);root.append(tabs,title,desc,controls,canvas,cameraDock,motion,status,prediction,answers,reveal,table,result,feedback,saveStatus);saveStatus.setAttribute('role','status');syncCamera();select(restoredIndex);
 W.addEventListener('pagehide',()=>{const playing=!!raf;dispose();if(playing)remember()});document.addEventListener('visibilitychange',()=>{if(document.hidden){const playing=!!raf;stop();if(playing)remember()}});W.addEventListener('resize',()=>{if(active)draw()});return true;
}
W.EDU_MEASURE_COMPARE={definitions,mount,inspectionState,inspections:INSPECTIONS};const root=document.getElementById('eduMeasureCompare');if(root){const id=root.dataset.lesson,group=/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id);if(!mount(root,group?id:Number(id)))root.hidden=true;}
})();
