'use strict';(function(){const W=window,P=W.EDU_R28_PBR;
function definitions(group,key){
const make=(title,explain,unit,a,b,value,labels,motion)=>({title,explain,unit,a,b,value,labels,motion});let M,c,target=.45;
if(group==='earth10'){
 M=W.EDU_EARTH10_MODEL;const d=W.EDU_EARTH10.find(x=>x.key===key)||W.EDU_EARTH10[0],s={...M.initial(d.key),power:true,fault:1},r=x=>M.calc(x);
 switch(d.key){
 case 'importance':case 'definition':c=make('Koruma yolunun sürekliliği','Bu 12 V ideal arıza modeli, sağlam ve kopuk koruma yolunda gövde potansiyelini karşılaştırır. Gerçek tesisatın dokunma güvenliği buradan belirlenmez.','V',s,{...s,pe:'open'},x=>r(x).v,['Sağlam yol','Kopuk yol']);break;
 case 'types':c=make('Topraklama düzeni ve elektrot örneği','Ayrı tek elektrot hesabında aynı boy ve çapta zemin özdirenci artınca model direnci artar. Birden çok elektrodun toplam direnci bu formülle hesaplanmaz.','Ω',{...s,topology:'single',rho:100},{...s,topology:'single',rho:300},x=>r(x).rod,['100 Ω·m','300 Ω·m']);break;
 case 'foundation':c=make('Ek çapraz iletken','Temsilî temel planında çapraz iletken eklenince model toplam şerit uzunluğunu artırır. Bu, gerçek temel topraklama projesi değildir.','m',{...s,cross:0},{...s,cross:1},x=>r(x).ringLength,['Çevre halkası','Halka ve çapraz']);break;
 case 'ring':c=make('Halka sürekliliği','İdeal modelde halka kesintisi, çevresel yolun sürekliliğini bozar; gerçek tesisat uygunluğu ölçüm ve yetkili proje değerlendirmesi gerektirir.','(0: kesik, 1: sürekli)',s,{...s,ring:0},x=>Number(r(x).continuous),['Sürekli','Kesik']);break;
 case 'equipment':case 'care':c=make('Bağlantı direnci ve kayıp','12 V temsilî arıza devresinde bağlantı direnci değişince bağlantıdaki güç kaybı değişir. Renk görünüşü gerçek temas direnci ölçümü değildir.','W',s,{...s,pe:'corroded'},x=>r(x).loss,['Sağlam örnek','Korozyon örneği']);break;
 case 'rodapp':case 'stripapp':{const a={...s,power:false,fault:0,stage:0},b={...a};for(let i=0;i<4;i++)M.step(b,i);c=make('Sanal montaj kontrolü','Bu dersin sıralı kontrolü, yalnız sağlam yol örneğinde tamamlanabilir. Sanal onay gerçek topraklama kabulü değildir.','(0: açık, 1: tamam)',a,b,x=>Number(r(x).accepted),['Başlangıç','Dört sanal adım sonrası']);break;}
 }
}else if(group==='draw9'){
 M=W.EDU_DRAW9_MODEL;const d=W.EDU_DRAW9.find(x=>x.key===key)||W.EDU_DRAW9[0],s=M.initial(d.key),r=x=>M.calc(x);
 switch(d.key){
 case 'meaning':case 'standards':c=make('Çizim ölçeği ve ölçü','Parçanın gerçek boyu değişmez. 1:2 ölçek çizimdeki uzunluğu yarıya indirir; ölçülendirme gerçek boyu ifade eder.','mm',s,{...s,scale:.5},x=>r(x).drawing[0],['1:1','1:2']);break;
 case 'sector':c=make('Montaj alanı ve parça genişliği','100 mm genişlikli temsilî alanda 120 mm parça sığmaz; çizim ölçeği fiziksel uyumu değiştirmez.','mm',{...s,width:80},{...s,width:120},x=>r(x).clearance[0],['80 mm parça','120 mm parça']);break;
 case 'history':case 'activity':case 'communication':c=make('Çizimle bilgi aktarımı','Aynı maket için ölçü, malzeme ve başlık alanlarını ayrı düşün. Eksik bilgi, parçanın 3D görünüşü aynı olsa da iletişimi zayıflatır.','adet',s,{...s,dims:0,material:0},x=>r(x).missing.length,['Bilgiler tam','Ölçü ve malzeme eksik']);break;
 case 'pens':c=make('Mekanik kalem: uç çıkması','Uç görünür değilken bu model çizgi üretmez. Uç hareketi geometrisi eğitim amaçlı büyütülmüştür.','(0: yok, 1: var)',{...s,lead:0},{...s,lead:2},x=>Number(r(x).visible),['Uç içeride','Uç dışarıda'],(x,t)=>({...x,lead:x.lead*t}));break;
 case 'features':case 'graphite':c=make('Grafit ve çizgi tonu','Aynı temsilî basınçta yumuşak grafit daha koyu iz bırakır. Sayısal ton gerçek optik yoğunluk ölçümü değildir.','%',{...s,grade:'2H'},{...s,grade:'2B'},x=>100*r(x).tone,['2H','2B']);break;
 case 'ink':c=make('Mürekkepli uç: nominal kalınlık','Uç kalınlığı artınca model çizgisi kalınlaşır. Kağıt ve mürekkep yayılması gerçek ölçümü etkileyebilir.','mm',{...s,tip:.25},{...s,tip:.7},x=>x.tip,['0,25 mm','0,70 mm']);break;
 }
}else if(group==='tools9'){
 M=W.EDU_TOOLS9_MODEL;const d=W.EDU_TOOLS9.find(x=>x.key===key)||W.EDU_TOOLS9[0],s=M.initial(d.key),r=x=>M.calc(x);
 switch(d.key){
 case 'erasers':case 'helpers':{const a={...s,tool:'plastic',shield:1},b={...a,shield:0};M.erase(a);M.erase(b);c=make('Silgi kalkanı ve komşu çizgiler','Aynı temsilî silgide kalkan yalnız hedef bölgeyi açık bırakır; modelde silinen çizgi sayısını karşılaştır.','adet',a,b,x=>3-r(x).remaining,['Kalkan var','Kalkan yok']);break;}
 case 'group':case 'features':case 'straight':c=make('Cetvelde uçların farkı','Başlangıç sıfır olmayabilir. Bitiş ve başlangıç arasındaki fark uzunluğu verir.','mm',s,{...s,start:30},x=>r(x).length,['10–90 mm','30–90 mm']);break;
 case 'scale':c=make('Ölçek cetveli','120 mm gerçek boy 1:2 çizimde 60 mm, 1:1 çizimde 120 mm olur.','mm',{...s,scale:.5},s,x=>r(x).drawing,['1:2','1:1']);break;
 case 'tee':c=make('T cetveli: dayanak sapması','Dayanağın açısal hatası çizginin eğimini değiştirir. Eğim, tanjant ile hesaplanır.','%',s,{...s,tilt:10},x=>100*r(x).slope,['0° sapma','10° sapma'],(x,t)=>({...x,tilt:x.tilt*t}));break;
 case 'curve':c=make('Pistole: eğri izi','Aynı eğri üzerinde ilerleme arttığında çizilen iz uzar; yüzde parametre ilerlemesidir, yay uzunluğu yüzdesi değildir.','%',{...s,progress:3},{...s,progress:10},x=>10*x.progress,['3/10','10/10'],(x,t)=>({...x,progress:Math.round(x.progress*t)}));break;
 case 'angle':c=make('İletki: doğru ve ters skala','Aynı 60° ışın, ters skala okunursa 120° olarak yorumlanır. Fiziksel açı değişmez.','°',s,{...s,reverse:1},x=>r(x).angle,['Doğru skala','Ters skala']);break;
 case 'square':c=make('Gönye açıları','Ayrı 30° ve 45° açıların aynı yönde geometrik toplamı 75° olur.','°',s,{...s,combine:'plus'},x=>r(x).result,['30° tek','30° + 45°']);break;
 }
}else if(group==='batch'&&key==='review'){
 M=W.EDU_BATCH_MODEL;const a={key:'hook',kind:'project',stage:2},b={...a,key:'clamp'};
 c=make('Ünite tekrarı: delik ve montaj planı','Kablo askısı ile iki parçalı kablo kelepçesinin hazırlık modellerini karşılaştır. Delik sayısının fazla olması tek başına daha sağlam bir montaj anlamına gelmez.','adet',a,b,x=>M.projectHoles(x.key,x.stage).flat().length,['Askı hazırlığı','Kelepçe hazırlığı']);
}
if(!c)return null;return {M:{geometry:M.geometry,create:(canvas,status)=>P.create(canvas,status,M.geometry,()=>({target}))},view:{yaw:.45,pitch:-.48,distance:10,ortho:true},cases:[c]};
}
W.EDU_DRAW_EARTH_COMPARE={definitions};})();
