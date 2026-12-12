'use strict';(function(){const W=window,P=W.EDU_R28_PBR;
function definitions(group,key){
const make=(title,explain,unit,a,b,value,labels,motion)=>({title,explain,unit,a,b,value,labels,motion});let M,c,target=.65;
if(group==='capacitors'){
 M=W.EDU_CAP_MODEL;const d=W.EDU_CAP.find(x=>x.key===key)||W.EDU_CAP[0],s=M.initial(d.key),r=x=>M.calc(x);
 switch(d.key){
 case 'review':c=make('Yük ve enerji farkı','Aynı eşdeğer kapasitede gerilim iki katına çıkarsa depolanan ideal enerji dört katına çıkar. Bu, gerçek kondansatörü enerjilendirme talimatı değildir.','mJ',{...s,voltage:3},{...s,voltage:6},x=>1000*r(x).e,['3 V','6 V']);break;
 case 'drawing':case 'drawapp':c=make('Çizim: eksik bağlantı','Sanal RC bağlantı listesinde bir bağlantı eksildiğinde doğrulama başarısız olur. Maket bağlantı şeması değildir.','(0: eksik, 1: doğru)',{...s,wires:M.expected.slice()},{...s,wires:M.expected.slice(0,2)},x=>Number(r(x).correct),['Tam liste','Eksik liste']);break;
 case 'cap':c=make('Levha aralığı ve kapasite','İdeal paralel levhalarda alan aynıyken aralık iki katına çıkarsa kapasite yarıya iner.','pF',s,{...s,gap:2},x=>1e12*r(x).plate,['1 mm','2 mm'],(x,t)=>({...x,gap:1+(x.gap-1)*t}));break;
 case 'types':c=make('Kutuplu kondansatör: yön','Aynı elektrolitik örnekte ters kutup ideal uyumluluk kontrolünden geçmez. Gerçekte bileşen yönü ve gerilim sınırı doğrulanır.','(0: uyumsuz, 1: uyumlu)',s,{...s,reverse:true},x=>Number(r(x).compatible),['Doğru yön','Ters yön']);break;
 case 'codes':c=make('Kondansatör kodu','İlk iki rakam aynıyken çarpan bir onluk artarsa pF cinsinden nominal değer on katına çıkar.','pF',s,{...s,m:5},x=>r(x).code,['104','105']);break;
 case 'connections':c=make('Seri ve paralel kapasite','İdeal seri eşdeğer en küçük kapasiteden küçüktür; paralel eşdeğer kapasite toplamıdır.','µF',s,{...s,mode:'parallel'},x=>1e6*r(x).ce,['Seri','Paralel']);break;
 case 'measure':c=make('Kapasite ölçümü: tolerans','Enerjisiz ve izole ideal örnekte +%5 sapma nominal değeri değiştirir. Gerçek ölçüm güvenliği ve kalibrasyonu ayrı konulardır.','µF',{...s,isolated:true,residual:0},{...s,isolated:true,residual:0,delta:5},x=>r(x).measured,['Nominal','+%5']);break;
 }
}else if(group==='coil-diode'){
 M=W.EDU_LD_MODEL;const d=W.EDU_LD.find(x=>x.key===key)||W.EDU_LD[0],s={...M.initial(d.key),power:true},r=x=>M.calc(x);
 switch(d.key){
 case 'capapp':c=make('Dört eşit kondansatör','Seri bağlanan dört eşit kapasitenin eşdeğeri tek kapasitenin dörtte biri, paralel eşdeğeri dört katıdır.','µF',s,{...s,mode:'parallel'},x=>r(x).cap,['Seri','Paralel']);break;
 case 'coil':c=make('RL geçici rejimi','Zaman, L/R zaman sabitinin katı olarak verilir. İdeal akım üstel olarak kararlı değere yaklaşır.','mA',{...s,time:1},{...s,time:4},x=>1000*r(x).amp,['1 zaman sabiti','4 zaman sabiti'],(x,t)=>({...x,time:x.time*t}));break;
 case 'types':c=make('Sarım sayısı ve endüktans','İdeal solenoid bağıntısında diğer koşullar sabitken sarım sayısı iki katına çıkarsa endüktans dört katına çıkar.','mH',s,{...s,turns:200},x=>1000*r(x).solenoid,['100 sarım','200 sarım']);break;
 case 'connect':case 'coilapp':c=make('Bağımsız bobinlerin eşdeğeri','Manyetik kuplaj ihmal edilen iki eşit bobinin seri eşdeğeri toplam, paralel eşdeğeri yarı değer olur.','mH',s,{...s,mode:'parallel'},x=>1000*r(x).L,['Seri','Paralel']);break;
 case 'measure':c=make('Endüktans toleransı','Enerjisiz izole ideal örnekte aynı yüzde sapma eşdeğer endüktansı değiştirir.','mH',{...s,power:false,isolated:true,residual:0},{...s,power:false,isolated:true,residual:0,delta:5},x=>1000*r(x).L,['Nominal','+%5']);break;
 case 'diode':c=make('Diyot: iletim yönü','İdeal sabit ileri gerilim düşümlü doğrultucu modelinde ters yönde akım sıfırdır. Gerçek ters kaçak ve kırılma modellenmez.','mA',s,{...s,reverse:true},x=>1000*r(x).I,['İleri yön','Ters yön']);break;
 case 'diotypes':c=make('LED: ileri gerilim farkı','Aynı ideal kaynak ve dirençte daha büyük varsayılan ileri gerilim düşümü akımı azaltır.','mA',{...s,part:'led',color:'red'},{...s,part:'led',color:'blue'},x=>1000*r(x).I,['Kırmızı LED','Mavi LED']);break;
 case 'diocheck':c=make('Diyot kontrolü: açık arıza','Enerjisiz örnekte ideal test sonucu sağlam ileri yönde sayısal değer, açık arızada OL verir. Gerçek cihaz test gerilimi değişebilir.','(0: OL, 1: değer)',{...s,power:false,isolated:true,residual:0},{...s,power:false,isolated:true,residual:0,fault:'open'},x=>Number(r(x).test!=='OL'),['Sağlam örnek','Açık arıza']);break;
 case 'dioapp':c=make('Seri direnç ve diyot akımı','Aynı ideal kaynakta seri direnç arttığında diyot akımı azalır. Model gerçek güç ve ısı tasarımı değildir.','mA',s,{...s,resistance:1000},x=>1000*r(x).I,['470 Ω','1000 Ω']);break;
 }
}else if(group==='trans-scope'){
 M=W.EDU_TR_MODEL;const d=W.EDU_TR.find(x=>x.key===key)||W.EDU_TR[0],s={...M.initial(d.key),power:true},r=x=>M.calc(x);
 switch(d.key){
 case 'trans':case 'structure':c=make('BJT: taban sürmesi','Basitleştirilmiş NPN modelinde taban akımı kolektör akımını kontrol eder; kolektör devresi akımı sınırlar.','mA',s,{...s,drive:3},x=>1000*r(x).ic,['Taban sürmesi yok','3 V ideal sürme']);break;
 case 'rating':c=make('BJT: akım kazancı','Aktif bölge ideal modelinde aynı taban akımı daha büyük beta ile daha büyük kolektör akımı verir; doyum sınırı geçerlidir.','mA',{...s,drive:1,beta:50},{...s,drive:1,beta:100},x=>1000*r(x).ic,['β = 50','β = 100']);break;
 case 'check':c=make('BJT: açık arıza','Enerjisiz modelin ideal jonksiyon testinde NPN tabanından diğer uca sağlam örnek değer verir; açık arıza OL gösterir. Bu gerçek pin dizilimi değildir.','(0: OL, 1: değer)',{...s,power:false,isolated:true},{...s,power:false,isolated:true,fault:'open'},x=>Number(r(x).test!=='OL'),['Sağlam örnek','Açık arıza']);break;
 case 'relay':case 'relayapp':{const a={...s,power:false},b={...s,drive:5,rb:1000};M.settle(a);M.settle(b);c=make('Röle: çekme ve bırakma','Modelin ideal bobin eşiği aşıldığında NO kontak kapanır. Geçiş süresi ve gerçek kontak dayanımı hesaplanmaz.','(0: açık, 1: kapalı)',a,b,x=>Number(r(x).no),['Enerjisiz','Sanal bobin enerjili']);break;}
 case 'scope':c=make('Osiloskop: genlik','Sinüsün genliği iki katına çıkınca tepeden tepeye gerilim iki katına çıkar.','V',{...s,amp:1},{...s,amp:2},x=>M.scope(x).displayPP,['1 V genlik','2 V genlik']);break;
 case 'controls':c=make('Osiloskop: prob ayarı','Prob oranı aynıyken cihaz ayarı yanlış seçilirse görüntülenen genlik ölçeği değişir. Gerçek sinyal değişmez.','V',{...s,probe:10,setting:10},{...s,probe:10,setting:1},x=>M.scope(x).displayPP,['10× doğru ayar','1× yanlış ayar']);break;
 case 'signal':c=make('Osiloskop: frekans ve periyot','Frekans iki katına çıkınca periyot yarıya iner; aynı yatay zaman penceresine daha fazla çevrim sığar.','ms',s,{...s,freq:2000},x=>1000*M.scope(x).period,['1 kHz','2 kHz']);break;
 }
}
if(!c)return null;return {M:{geometry:M.geometry,create:(canvas,status)=>P.create(canvas,status,M.geometry,()=>({target}))},view:{yaw:.45,pitch:-.48,distance:9,ortho:true},cases:[c]};
}
W.EDU_COMPONENT_COMPARE={definitions};})();
