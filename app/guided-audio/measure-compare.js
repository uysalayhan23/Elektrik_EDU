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
 make('Emaye ve bakır çapı','Dairesel kesitte tek taraf kaplama kalınlığı iki çap arasındaki farkın yarısıdır.','mm',{...s,scene:'example',present:false,steps:M.diameter(0,true)},{...s,scene:'example',present:false,steps:M.diameter(0,false)},x=>M.read(x).raw/100,['Emayeli','Çıplak']),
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
function mount(root,id){
 const D=definitions(id);if(!D||!root)return false;
 const e=(tag,text)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;return x},button=(text,action)=>{const b=e('button',text);b.type='button';b.onclick=action;return b};
 let idx=0,side=0,t=1,renderer=null,raf=0,start=null,active=false,revealed=false;
 const cur=()=>D.cases[idx],selected=()=>side?cur().b:cur().a,stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;start=null};
 const title=e('h3'),desc=e('p'),tabs=e('div'),controls=e('div'),status=e('p'),canvas=e('canvas'),result=e('p'),feedback=e('p'),prediction=e('p','B koşulunda sonuç nasıl değişir?'),answers=e('div'),table=e('table'),body=e('tbody'),scrub=e('input'),label=e('label','Hareket ilerlemesi '),camera=e('input'),cameraLabel=e('label','Kamera yönü ');
 const view={...D.view};
 const a=button('A',()=>choose(0)),b=button('B',()=>choose(1)),play=button('Oynat',()=>{stop();t=0;raf=requestAnimationFrame(frame)}),pause=button('Duraklat',stop),open=button('3D incelemeyi aç',()=>{if(active){dispose();return}active=true;canvas.hidden=false;try{renderer=D.M.create(canvas,v=>status.textContent=v)}catch(err){status.textContent='3D başlatılamadı.'}if(!renderer)status.textContent='3D erişilemiyor; sayısal inceleme kullanılabilir.';open.textContent='3D incelemeyi kapat';draw()}),reveal=button('Sonuçları göster',showResult);
 tabs.className=controls.className=answers.className='edu-compare-controls';status.setAttribute('role','status');feedback.setAttribute('aria-live','polite');canvas.setAttribute('aria-label','Seçili ölçüm koşulunun mevcut 3D modeli');canvas.hidden=true;canvas.width=900;canvas.height=540;canvas.className='edu-compare-canvas';
 scrub.type=camera.type='range';scrub.min=0;scrub.max=100;scrub.value=100;camera.min=-180;camera.max=180;camera.value=D.view.yaw*180/Math.PI;label.append(scrub);cameraLabel.append(camera);scrub.oninput=()=>{stop();t=Number(scrub.value)/100;draw()};camera.oninput=()=>{view.yaw=Number(camera.value)*Math.PI/180;draw()};
 const header=e('thead'),row=e('tr');for(const h of ['Koşul','Modelin son değeri'])row.append(e('th',h));header.append(row);table.append(header,body);table.hidden=true;
 function dispose(){stop();renderer?.dispose();renderer=null;active=false;canvas.hidden=true;open.textContent='3D incelemeyi aç';status.textContent=''}
 function draw(){const c=cur(),x=c.motion?c.motion(selected(),t):selected(),v=c.value(x);result.textContent=c.labels[side]+(c.motion?' · %'+Math.round(t*100):'')+(revealed?' · '+(v===null?'Ölçüm penceresi tamamlanmadı':fmt(v)+' '+c.unit):' · önce tahminini yap');if(renderer)try{renderer.draw(x,view,0)}catch(err){status.textContent='3D çizilemedi; sayısal sonuç korunuyor.'}}
 function frame(now){if(start===null)start=now;t=Math.min(1,(now-start)/2200);scrub.value=Math.round(t*100);draw();if(t<1)raf=requestAnimationFrame(frame);else stop()}
 function choose(i){stop();side=i;t=1;scrub.value=100;a.setAttribute('aria-pressed',String(!i));b.setAttribute('aria-pressed',String(!!i));draw()}
 function showResult(){const c=cur();revealed=true;body.replaceChildren();for(const [i,v] of [c.value(c.a),c.value(c.b)].entries()){const row=e('tr');row.append(e('td',c.labels[i]),e('td',v===null?'Ölçüm yok':fmt(v)+' '+c.unit));body.append(row)}table.hidden=false;desc.textContent=c.explain;draw()}
 for(const [i,c] of D.cases.entries())tabs.append(button((i+1)+' · '+c.title,()=>select(i)));
 for(const [i,name] of ['Azalır','Aynı kalır','Artar'].entries())answers.append(button(name,()=>{const c=cur(),delta=c.value(c.b)-c.value(c.a),correct=Math.abs(delta)<1e-8?1:delta<0?0:2;feedback.textContent=i===correct?'Evet, model de bunu gösteriyor.':'İki sonucu inceleyip nedeni birlikte düşünelim.';showResult()}));
 function select(i){stop();idx=i;revealed=false;title.textContent=cur().title;desc.textContent='A ve B koşullarını incele; önce değişimin yönünü tahmin et.';feedback.textContent='';table.hidden=true;label.hidden=play.hidden=pause.hidden=!cur().motion;Array.from(tabs.children).forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));a.textContent='A · '+cur().labels[0];b.textContent='B · '+cur().labels[1];choose(0)}
 controls.append(a,b,open,play,pause,label,cameraLabel);root.append(tabs,title,desc,controls,canvas,status,prediction,answers,reveal,table,result,feedback);select(0);
 W.addEventListener('pagehide',dispose);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});W.addEventListener('resize',()=>{if(active)draw()});return true;
}
W.EDU_MEASURE_COMPARE={definitions,mount};const root=document.getElementById('eduMeasureCompare');if(root){const id=root.dataset.lesson,group=/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id);if(!mount(root,group?id:Number(id)))root.hidden=true;}
})();
