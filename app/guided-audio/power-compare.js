'use strict';(function(){const W=window,P=W.EDU_R28_PBR;
function definitions(group,key){
const make=(title,explain,unit,a,b,value,labels,motion)=>({title,explain,unit,a,b,value,labels,motion});let M,c,target=.6;
if(group==='power-supply'){
 M=W.EDU_PS_MODEL;const d=W.EDU_PS.find(x=>x.key===key)||W.EDU_PS[0],s={...M.initial(d.key),power:true},cache=new Map(),r=x=>{const k=JSON.stringify(x);if(!cache.has(k)){if(cache.size>=16)cache.clear();cache.set(k,M.simulate(x))}return cache.get(k)};
 switch(d.key){
 case 'chain':c=make('Regüle katı ve dalgalanma','Aynı filtrelenmiş girişte ideal regülatör yeterli gerilim payı varsa çıkış dalgalanmasını azaltır.','Vpp',{...s,reg:'off'},{...s,reg:'pos5'},x=>r(x).stats.out.pp,['Regülesiz','5 V ideal regüle']);break;
 case 'rect':case 'rectapp':c=make('Doğrultma: darbe frekansı','50 Hz girişte yarım dalga 50, tam dalga 100 Hz darbe üretir. Maket gerçek şebeke bağlantısı değildir.','Hz',{...s,top:'half'},{...s,top:'bridge'},x=>r(x).pulseHz,['Yarım dalga','Köprü']);break;
 case 'filter':c=make('Filtre ve dalgalanma','Aynı ideal yükte kondansatör filtre, doğrultulmuş gerilimin tepe arası düşüşünü azaltır.','Vpp',{...s,filter:'none'},{...s,filter:'cap'},x=>r(x).stats.filter.pp,['Filtresiz','Kondansatörlü']);break;
 case 'filterapp':c=make('Filtre kapasitesi','Aynı yükte daha büyük ideal filtre kapasitesi daha az dalgalanma verir. Gerçek kapasite ve darbe akımı seçimi değildir.','Vpp',s,{...s,cap:1000},x=>r(x).stats.filter.pp,['470 µF','1000 µF']);break;
 case 'reg':case 'ic':c=make('Regülatör: giriş gerilimi payı','12 V hedefli ideal regülatörün yeterli giriş payı olmadan hedefe ulaşamadığını incele.','V',{...s,reg:'pos12',supply:6},{...s,reg:'pos12',supply:12},x=>r(x).stats.out.mean,['6 V AC örnek','12 V AC örnek']);break;
 case 'series':c=make('Seri regüle: yük etkisi','İdeal seri regüle modelinde yük akımı değişince regülatör kaybı değişebilir. Gerçek soğutucu boyutlandırması değildir.','mW',{...s,load:1000},{...s,load:4700},x=>1000*r(x).loss,['1 kΩ','4,7 kΩ']);break;
 }
}else if(group==='reg-solder'){
 M=W.EDU_NEXT_MODEL;const d=W.EDU_NEXT.find(x=>x.key===key)||W.EDU_NEXT[0],s=M.initial(d.key);
 const bridge=x=>Number(M.continuity(x).bridge.startsWith('İletim'));
 switch(d.key){
 case 'fixed':c=make('Sabit regüle: giriş değişimi','İdeal 5 V regülatörün yeterli giriş payı olduğunda çıkışı yaklaşık sabit kalır.','V',{...s,power:true,reg:'pos5',supply:9},{...s,power:true,reg:'pos5',supply:12},x=>M.regulator(x).d,['9 V AC örnek','12 V AC örnek']);break;
 case 'adjust':c=make('Ayarlı regüle: direnç oranı','İdeal ayarlı regülatör modelinde ayar direnci büyüyünce hedef gerilim artar. Gerçek cihaz sınırları ayrıca değerlendirilir.','V',{...s,power:true,pot:0},{...s,power:true,pot:720},x=>M.regulator(x).d,['0 Ω örnek','720 Ω örnek']);break;
 case 'review':case 'solder':case 'faults':c=make('Lehim köprüsü ve istenmeyen bağlantı','Görünür lehim köprüsü örneği iki ayrı pad arasında istenmeyen elektriksel yol oluşturur. Gerçek ölçüm değildir.','(0: açık, 1: iletim)',s,{...s,fault:'bridge'},bridge,['Normal örnek','Köprü örneği']);break;
 case 'tools':case 'process':{const a={...s,key:'process'},b={...a};for(let j=0;j<3;j++)M.step(b,j);c=make('İşlem sırası ve birleşim','Öğretim modelinde hazırlık aşaması ile lehim birleşiminin oluştuğu aşama farklıdır. Gerçek sıcaklık veya çalışma izni değildir.','adım',a,b,x=>x.stage,['Başlangıç','Üçüncü aşama sonrası']);break;}
 case 'remove':{const a={...s},b={...s};for(let j=0;j<3;j++)M.remove(b,j);c=make('Lehim sökme: aşama ilerlemesi','Sanal aşamalar ilerlediğinde modelde lehim ve bacak ayrılır. Gerçek sökme tekniği ve güvenli sıcaklık cihaz ve malzemeye bağlıdır.','adım',a,b,x=>x.removed,['Başlangıç','Sanal söküm tamam']);break;}
 }
}else if(group==='pcb'){
 M=W.EDU_PCB_MODEL;const d=W.EDU_PCB.find(x=>x.key===key)||W.EDU_PCB[0],s=M.initial(d.key),r=x=>M.calc(x);
 switch(d.key){
 case 'solderapp':{const b={...s,task:'pad'};M.step(b,0);M.step(b,1);c=make('Pad ve lehim birleşimi','Sanal hazırlık ile birleşim aşaması arasındaki farkı incele. Gerçek işleme talimatı değildir.','adım',{...s,task:'pad'},b,x=>x.stage,['Başlangıç','İki adım sonrası']);break;}
 case 'pattern':case 'board':case 'etch':c=make('PCB: açık yol','İdeal bağlantı grafiğinde bir gerekli bakır yol eksilirse süreklilik bozulur. Kimyasal işlem tarifi değildir.','adet',s,{...s,fault:'open'},x=>r(x).open,['Doğru ağ','Açık yol']);break;
 case 'transfer':c=make('Patern aynalama ve bağlantı','Geometrik aynalama koordinatları değiştirir ancak aynı ideal bağlantı listesinin sürekliliğini değiştirmez. Gerçek kart yüzü ve ayak dizilimi ayrı doğrulanır.','adet',s,{...s,mirror:1},x=>r(x).open,['Normal','Aynalanmış']);break;
 case 'assembly':c=make('PCB: istenmeyen köprü','Ayrı ağlar arasında ek yol oluşursa ideal bağlantı denetimi kısa devre bildirir. Gerçek devreye enerji verme talimatı değildir.','adet',s,{...s,fault:'bridge'},x=>r(x).short,['Doğru ağ','Köprü']);break;
 case 'ldr':c=make('LDR: direnç ve LED akımı','Dersin ideal gerilim bölücü ve transistör modelinde LDR direnci değişince LED akımı değişir.','mA',{...s,power:true,placed:1,polarity:1,ldr:1000},{...s,power:true,placed:1,polarity:1,ldr:100000},x=>1000*r(x).led,['1 kΩ','100 kΩ']);break;
 case 'flip':c=make('Flip-flop: RC periyodu','İdeal RC zamanlama modelinde kapasite arttığında periyot artar. Gerçek osilatör toleransları modellenmez.','s',{...s,power:true,placed:1,polarity:1,cap:100},{...s,power:true,placed:1,polarity:1,cap:470},x=>r(x).period,['100 µF','470 µF'],(x,t)=>({...x,tick:Math.round(r(x).period*8*t)}));break;
 }
}
if(!c)return null;return {M:{geometry:M.geometry,create:(canvas,status)=>P.create(canvas,status,M.geometry,()=>({target}))},view:{yaw:.45,pitch:-.48,distance:9,ortho:true},cases:[c]};
}
W.EDU_POWER_COMPARE={definitions};})();
