'use strict';(function(){const W=window,P=W.EDU_R28_PBR;
function definitions(group,key){
const make=(title,explain,unit,a,b,value,labels)=>({title,explain,unit,a,b,value,labels});let M,c,target=.55;
if(group==='batch'){
 M=W.EDU_BATCH_MODEL;const d=W.EDU_BATCH.find(x=>x.key===key);if(!d||d.kind!=='project')return null;target=.7;
 const s={key:d.key,kind:d.kind,stage:0,enabled:false,mode:'single',voltage:12,resistance:24,sw:Array(5).fill(false)};
 c=make('İşaretleme ve delik geometrisi','Ham parça ile delikli hazırlık aşamasını karşılaştır. Modeldeki gerçek delik sayısı işleme sırasını gösterir; imalat resmi, dayanım veya çalışma izni değildir.','adet',s,{...s,stage:2},x=>M.projectHoles(x.key,x.stage).flat().length,['Ham parça','Delikli hazırlık']);
}else if(group==='light-lab'){
 M=W.EDU_LIGHT_LAB_MODEL;const d=W.EDU_LIGHT_LAB.find(x=>x.key===key)||W.EDU_LIGHT_LAB[0],s={...M.initial(d.key),power:true,a:true},r=x=>M.calc(x);
 switch(d.key){
 case 'earth':c=make('Gövde potansiyeli ve koruma yolu','Yalnız dersin 12 V ideal arıza devresinde koruma yolu kesilince gövde gerilimi değişir. Bu hesap dokunma güvenliği veya gerçek topraklama tasarımı değildir.','V',s,{...s,pe:false},x=>r(x).caseV,['Koruma yolu var','Koruma yolu yok']);break;
 case 'drawing':{const a={...s,wires:M.expected.slice()};c=make('Bağlantı bütünlüğü','Modelin beklediği üç bağlantıdan biri eksikse ideal yük çalışmaz; gerçek tesisat doğrulaması değildir.','W',a,{...a,wires:a.wires.slice(0,2)},x=>r(x).power,['Tam sanal yol','Bir bağlantı eksik']);break;}
 case 'symbols':{const a={...s,wires:M.expected.slice()};c=make('Sembol ile bağlantı farklıdır','Aynı bağlantı listesinde sembol seçimi tek başına elektriksel bağlantıyı değiştirmez. Sembol alıştırması ayrı değerlendirilir.','adet',a,{...a,symbols:['switch']},x=>M.checkDrawing(x).missing.length,['Sembol seçilmedi','Sembol seçildi']);break;}
 case 'single':c=make('Tek anahtar, birden çok yük','Aynı ideal paralel yük grubunda ikinci yük kaynak akımını artırır.','A',s,{...s,group:2},x=>r(x).total,['Bir yük','İki yük']);break;
 case 'dual':c=make('Komütatör: bağımsız gruplar','İkinci grup açılınca ideal toplam güç iki grubun toplamı olur.','W',s,{...s,b:true},x=>r(x).power,['Bir grup','İki grup']);break;
 case 'twoWay':c=make('Vaviyen: anahtar konumu','Bu ideal bağlantı modelinde eş konumlar yükü enerjiler, farklı konumlar enerjisiz bırakır.','W',{...s,b:true},{...s,b:false},x=>r(x).power,['Eş konum','Farklı konum']);break;
 case 'dimmer':c=make('Görev oranı ve ortalama güç','İdeal dirençli PWM örneğinde ortalama güç görev oranıyla değişir; gerçek şebeke dimmeri veya LED sürücüsü değildir.','W',{...s,duty:25},{...s,duty:75},x=>r(x).power,['%25','%75']);break;
 case 'pulse':{const a={...s,buttons:s.buttons.slice()},b={...a,buttons:a.buttons.slice()};M.press(b,0,true);M.press(b,0,false);c=make('İmpuls: kısa komut, kalıcı çıkış','Buton bırakıldıktan sonra ideal kilitli çıkış durumu korunur.','W',a,b,x=>r(x).power,['Komuttan önce','Bas-bırak sonrası']);break;}
 }
}else if(group==='transition'){
 M=W.EDU_TRANSITION_MODEL;const d=W.EDU_TRANSITION.find(x=>x.key===key)||W.EDU_TRANSITION[0],s={...M.initial(d.key),power:true,capacity:1},r=x=>M.calc(x);
 switch(d.key){
 case 'led':c=make('LED örneği: yük ve kaynak kapasitesi','İdeal 12 V şerit örneğinde iki kat uzunluk iki kat nominal akım ister. Gerçek sürücü seçimi değildir.','A',s,{...s,length:2},x=>r(x).peak,['Bir uzunluk birimi','İki uzunluk birimi']);break;
 case 'socket':c=make('Priz yükleri: ayrı dal','İkinci temsilî yük devreye girince toplam akım artar. Gerçek priz tesisatı değildir.','A',s,{...s,b:true},x=>r(x).current,['Tek yük','İki yük']);break;
 case 'distribution':case 'meter':{const a={...s,b:d.key==='meter'?s.a:s.b},b={...a};M.step(a,1);M.step(b,10);c=make('Sayaç: süre etkisi','Aynı ideal yükte enerji tüketimi süreyle orantılıdır.','Wh',a,b,x=>1000*r(x).energy,['1 dakika','10 dakika']);break;}
 case 'review':c=make('Besleme ve yük ayrımı','Ortak besleme kesilince yüklerin ideal akımı sıfıra iner. Bu gerçek gerilimsizlik kanıtı değildir.','A',s,{...s,fault:'supply'},x=>r(x).current,['Besleme var','Besleme yok']);break;
 case 'bread':c=make('Breadboard: bölünmüş besleme rayı','Aynı rayın iki ucunu seç. Orta ayrım bulunuyorsa süreklilik kesilir; gerçek kartın yapısı ayrıca ölçülür.','(0: ayrı, 1: bağlı)',{...s,power:false,cut:true,first:'P1',second:'P12'},{...s,power:false,cut:true,split:true,first:'P1',second:'P12'},x=>Number(M.connectivity(x).same),['Sürekli ray','Ortadan ayrılmış ray']);break;
 }
}else if(group==='resistors'){
 M=W.EDU_RESIST_MODEL;const d=W.EDU_RESIST.find(x=>x.key===key)||W.EDU_RESIST[0],s={...M.initial(d.key),power:true},r=x=>M.calc(x);
 switch(d.key){
 case 'fixed':case 'ohm':c=make('Direnç ve akım','Aynı ideal DC kaynak geriliminde direnç arttıkça akım azalır.','mA',s,{...s,r1:470},x=>1000*r(x).I,['220 Ω','470 Ω']);break;
 case 'adjust':c=make('Potansiyometre: konum','Yüksüz ideal gerilim bölücüde sürgü konumu çıkış gerilimini değiştirir.','V',{...s,position:25},{...s,position:75},x=>r(x).out,['%25','%75']);break;
 case 'sensor':c=make('NTC: sıcaklık etkisi','Bu ideal NTC bağıntısında sıcaklık artınca direnç azalır; gerçek parça verisi değildir.','Ω',{...s,temp:25},{...s,temp:50},x=>r(x).R,['25 °C','50 °C']);break;
 case 'units':c=make('Direnç birimi','1 kΩ = 1000 Ω. Aynı birimde daha büyük giriş değeri daha büyük sonuç verir.','Ω',{...s,value:1,from:'kΩ',to:'Ω'},{...s,value:2.2,from:'kΩ',to:'Ω'},x=>r(x).converted,['1 kΩ','2,2 kΩ']);break;
 case 'bands':c=make('Renk kodu: çarpan','İlk iki rakam aynı kalırken çarpan bir onluk artarsa nominal direnç on katına çıkar.','Ω',{...s,mult:2},{...s,mult:3},x=>r(x).R,['Kırmızı çarpan','Turuncu çarpan']);break;
 case 'kvl':c=make('Seri devrede gerilim bölüşümü','Seri dirençler toplamı değişince ilk direncin üzerindeki gerilim değişir; toplam gerilim kaynağa eşittir.','V',s,{...s,r2:1000},x=>r(x).loads[0].u,['R2 = 330 Ω','R2 = 1000 Ω']);break;
 case 'kcl':c=make('Akım dengesi','Paralel dallardan birinin direnci yükselince kaynak akımı azalır; ideal düğümde gelen ve giden akımlar dengededir.','mA',s,{...s,r3:1000},x=>1000*r(x).I,['R3 = 470 Ω','R3 = 1000 Ω']);break;
 }
}else if(group==='meters'){
 M=W.EDU_METERS_MODEL;const d=W.EDU_METERS.find(x=>x.key===key)||W.EDU_METERS[0],s=M.initial(d.key),r=x=>M.calc(x);
 switch(d.key){
 case 'dmm':case 'volt':c=make('DC polaritesi','Aynı ideal DC gerilimin ölçüm yönü ters çevrilince işaret değişir.','V',{...s,power:true},{...s,power:true,reverse:true},x=>r(x).value,['Normal yön','Ters yön']);break;
 case 'lcr':{const a={...s,mode:'L',part:'L',range:.02,freq:100},b={...a,freq:1000};c=make('Bobin: frekans ve reaktans','İdeal bobinin endüktansı sabit; reaktans frekansla artar. LCD endüktansı, tablo reaktansı gösterir.','Ω',a,b,x=>r(x).reactance,['100 Hz','1000 Hz']);break;}
 case 'res':c=make('Direnç ölçümü: tolerans örneği','Enerjisiz ideal dirençte nominal değere +%5 sapma eklendiğinde okuma artar.','Ω',s,{...s,delta:5},x=>r(x).value,['Nominal','+%5']);break;
 case 'amp':c=make('Seri akım ölçümü','İdeal seri ölçümde aynı gerilimle daha büyük direnç daha küçük akım verir.','mA',{...s,power:true},{...s,power:true,r:2200},x=>1000*r(x).value,['1 kΩ','2,2 kΩ']);break;
 case 'equiv':c=make('Eşdeğer direnç','Aynı beş direnç seri ve paralel bağlandığında eşdeğer değer farklıdır.','Ω',s,{...s,topology:'parallel'},x=>r(x).req,['Seri','Paralel']);break;
 case 'single':c=make('Tek direnç: gerilim ve akım','Aynı dirençte ideal kaynak gerilimi arttıkça akım artar. LCD gerilimi, tablo akımı gösterir.','mA',{...s,power:true},{...s,power:true,voltage:12},x=>1000*r(x).I,['6 V','12 V']);break;
 case 'multi':c=make('Çok direnç: açık dal','İki paralel ideal yükten biri çıkarılınca kaynak akımı azalır.','mA',{...s,power:true,topology:'parallel'},{...s,power:true,topology:'parallel',s2:false},x=>1000*r(x).I,['İki dal','Bir dal']);break;
 }
}
if(!c)return null;return {M:{geometry:M.geometry,create:(canvas,status)=>P.create(canvas,status,M.geometry,()=>({target}))},view:{yaw:.45,pitch:-.48,distance:9,ortho:true},cases:[c]};
}
W.EDU_ELECTRONICS_COMPARE={definitions};})();
