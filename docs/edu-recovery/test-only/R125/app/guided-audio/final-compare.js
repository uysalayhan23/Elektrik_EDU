'use strict';(function(){const W=window,P=W.EDU_R28_PBR;
function definitions(group,key){
 const make=(title,explain,unit,a,b,value,labels,motion)=>({title,explain,unit,a,b,value,labels,motion});let M,c,target=.55;
 if(group==='paper9'){
 M=W.EDU_PAPER9_MODEL;const d=W.EDU_PAPER9.find(x=>x.key===key)||W.EDU_PAPER9[0],s=M.initial(d.key),r=x=>M.calc(x);
 switch(d.key){
 case 'intro':case 'features':c=make('Pergel açıklığı ve çap','Açıklık yarıçaptır. Aynı çemberde çap yarıçapın iki katıdır.','mm',{...s,radius:10,angle:360},{...s,radius:20,angle:360},x=>r(x).d,['10 mm açıklık','20 mm açıklık']);break;
 case 'compass':c=make('Pergel: yay uzunluğu','Aynı açıklıkta iki kat dönme açısı iki kat yay uzunluğu verir.','mm',{...s,angle:90},{...s,angle:180},x=>r(x).arc,['90° yay','180° yay'],(x,t)=>({...x,angle:x.angle*t}));break;
 case 'templates':c=make('Elips: küçük eksen','Bu ideal izdüşüm modelinde eğim büyüdükçe küçük eksen kısalır. Gerçek şablonun işaretleri ayrıca okunur.','mm',{...s,tool:'ellipse',tilt:30},{...s,tool:'ellipse',tilt:60},x=>r(x).minor,['30°','60°'],(x,t)=>({...x,tilt:30+(x.tilt-30)*t}));break;
 case 'paper':case 'properties':case 'types':c=make('Alt çizimin izlenmesi','Modelde aydınger alt çizimi görünür kılar, opak kâğıt göstermez. Bu optik geçirgenlik ölçümü değildir.','(0: görünmez, 1: görünür)',{...s,paper:'tracing'},{...s,paper:'opaque'},x=>Number(!!r(x).below),['Aydınger','Opak']);break;
 case 'sizes':c=make('A3 ve A4 alanı','Standart nominal kenar ölçülerini kullanarak A3 ve A4 alanlarını karşılaştır. 3D sahne görüntüye sığdırılır; gerçek boyut tabloda okunur.','m²',{...s,sheet:3},{...s,sheet:4},x=>r(x).area,['A3','A4']);break;
 case 'title':c=make('Katlama ve dosyalama','Bu temsilî katlama modelinde genişlik değişir; çizimin gerçek ölçüleri değişmez.','mm',{...s,fold:0},{...s,fold:2},x=>r(x).foldWidth,['Açık','İki katlama']);break;
 case 'storage':c=make('Saklama koşulları','Temizlik, kuruluk, düz saklama ve dosyalama birbirinden bağımsız kontrol edilir. Risk sayısı gerçek hasar olasılığı değildir.','adet',s,{...s,clean:0,flat:0},x=>r(x).risks.length,['Dört koşul uygun','İki koşul eksik']);break;
 }
 }else if(group==='review9'){
 M=W.EDU_REVIEW9_MODEL;const d=W.EDU_REVIEW9.find(x=>x.key===key)||W.EDU_REVIEW9[0],s=M.initial(d.key),r=x=>M.calc(x);
 switch(d.key){
 case 'classify':c=make('Araç sınıfı: pergel ve şablon','Pergel ayarlanabilir yarıçapla, daire şablonu seçilen açıklıkla çalışır. Bu örnekte her iki aracın nominal çapı aynıdır.','mm',s,{...s,tool:'circle'},x=>{const p=W.EDU_PAPER9_MODEL.initial('intro');p.tool=x.tool;return W.EDU_PAPER9_MODEL.calc(p).d},['Pergel','Daire şablonu']);break;
 case 'paperactivity':c=make('Kâğıt alanlarını karşılaştır','Nominal kenar ölçüleriyle alan hesaplanır; maket kamera ölçeği gerçek kâğıt boyu değildir.','m²',{...s,sheet:3},{...s,sheet:4},x=>{const p=W.EDU_PAPER9_MODEL.initial('sizes');p.sheet=x.sheet;return W.EDU_PAPER9_MODEL.calc(p).area},['A3','A4']);break;
 case 'careactivity':{const a={...s,flags:0},b={...s,flags:31};c=make('Araştırma panosu: kapsam','Beş hazırlık alanının tamamlanması araştırma içeriğinin doğruluğunu tek başına kanıtlamaz.','adet',a,b,x=>M.tasks.careactivity.filter((_,i)=>x.flags&(1<<i)).length,['Başlangıç','Beş alan işaretli']);break;}
 case 'review':c=make('Teknik çizimde ölçü aktarımı','Aynı nominal kağıt boyutunda kâğıt türü değişse de fiziksel alan değişmez.','m²',s,{...s,paper:'opaque'},x=>{const p=W.EDU_PAPER9_MODEL.initial('sizes');p.sheet=x.sheet;p.paper=x.paper;return W.EDU_PAPER9_MODEL.calc(p).area},['Aydınger','Opak']);break;
 case 'letter':c=make('Dik ve eğik yazı','Aynı harf yüksekliğinde eğik yazının üst noktaları yatay yönde yer değiştirir.','mm',s,{...s,angle:75},x=>r(x).shift,['90°','75°'],(x,t)=>({...x,angle:90+(x.angle-90)*t}));break;
 case 'practice':{const b={...s};for(let i=0;i<M.points(b).length;i++)M.hit(b,i);c=make('Kılavuzlu yazı ilerlemesi','Harfin kılavuz noktaları sırayla tamamlandığında çizgiler ortaya çıkar.','adet',s,b,x=>x.step,['Başlangıç','Harf tamamlandı'],(x,t)=>({...x,step:Math.round(x.step*t)}));break;}
 }
 }else if(group==='install-apps'){
 M=W.EDU_INSTALL_APPS_MODEL;const d=W.EDU_INSTALL_APPS.find(x=>x.key===key)||W.EDU_INSTALL_APPS[0],s=M.initial(d.key),r=x=>M.result(x);
 switch(d.key){
 case 'splice':case 'terminal':c=make('Bağlantı sürekliliği','Sanal iletkenin kopuk olması bağlantı yolunu keser. Dış görünüş gerçek ölçüm yerine geçmez.','(0: kesik, 1: doğru)',s,{...s,fault:'open'},x=>Number(r(x).correct),['Doğru yol','Açık yol']);break;
 case 'connector':c=make('Konnektör: uç eşleşmesi','İki yolun çaprazlanması süreklilik bulunsa bile doğru eşleşmeyi bozar. Bu model üretici pin dizilimi değildir.','(0: hatalı, 1: doğru)',s,{...s,fault:'cross'},x=>Number(r(x).correct),['Doğru eşleşme','Çapraz']);break;
 case 'extension':c=make('Mekanik kablo sabitleme','Aynı elektriksel yol, mekanik kablo tutucusu bulunmasa da modelde sürekli olabilir. Bu sanal kontrol gerçek uzatma kablosu güvenlik kabulü değildir.','(0: yok, 1: var)',s,{...s,secured:false},x=>Number(r(x).mechanical),['Sabitleme var','Sabitleme yok']);break;
 case 'lamp':c=make('Sanal 12 V lamba: temas kaybı','İdeal düşük gerilimli modelde temas direnci arttığında yük gücü azalır. Gerçek armatür bağlantısı veya sıcaklık hesabı değildir.','W',{...s,power:true},{...s,power:true,contact:2},x=>r(x).loadPower,['0,01 Ω','2 Ω temas']);break;
 }
 }else if(group==='book-end'){
 M=W.EDU_END_MODEL;const d=W.EDU_END.find(x=>x.key===key)||W.EDU_END[0],s=M.initial(d.key);
 switch(d.key){
 case 'supply':{const a={...s,power:true,placed:1,polarity:1};c=make('İdeal güç kaynağı: ayarlı çıkış','Aynı girişte ayar direnci artınca ikinci çıkışın hedefi değişir. Bu bir gerçek güç kaynağı tasarım onayı değildir.','V',a,{...a,pot:500},x=>M.supply(x).b,['0 Ω','500 Ω']);break;}
 case 'review':c=make('Lehim köprüsü kontrolü','Görsel örnekte iki ağ arasında köprü oluşması istenmeyen iletim yoludur. Gerçek ölçüm veya kusur teşhisi değildir.','(0: yok, 1: var)',s,{...s,fault:'bridge'},x=>Number(W.EDU_NEXT_MODEL.continuity({...W.EDU_NEXT_MODEL.initial('faults'),fault:x.fault}).bridge.startsWith('İletim')),['Normal','Köprü']);break;
 case 'dimensions':c=make('PCB kenar payı','100×80 mm nominal kartta kenar payı büyüdüğünde iç dikdörtgen alanı küçülür. Delikler kenar payına göre yer değiştirir.','mm²',s,{...s,margin:15},x=>M.dims(x).area,['5 mm pay','15 mm pay'],(x,t)=>({...x,margin:5+(x.margin-5)*t}));break;
 case 'colors':c=make('Renk kodu: çarpan','İlk iki rakam aynı kalır; çarpanın bir onluk artması nominal direnci on katına çıkarır.','Ω',s,{...s,exp:3},x=>M.resistor(x).n,['Kırmızı çarpan','Turuncu çarpan']);break;
 }
 }
 if(!c)return null;return {M:{geometry:M.geometry,create:(canvas,status)=>P.create(canvas,status,M.geometry,()=>({target}))},view:{yaw:.45,pitch:-.48,distance:10,ortho:true},cases:[c]};
}
W.EDU_FINAL_COMPARE={definitions};})();
