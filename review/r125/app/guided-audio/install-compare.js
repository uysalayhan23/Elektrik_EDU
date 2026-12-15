'use strict';(function(){const W=window,P=W.EDU_R28_PBR;
function definitions(group,key){
const make=(title,explain,unit,a,b,value,labels)=>({title,explain,unit,a,b,value,labels});let M,target=.65,c;
if(group==='installation'){
 M=W.EDU_INSTALL_MODEL;const d=W.EDU_INSTALL.find(x=>x.key===key)||W.EDU_INSTALL[0],s=M.initial(d.key);
 switch(d.key){
 case 'review':{const a={...s,enabled:true,sw:[true,true,true,false,false,false,false,false,false,false]};c=make('Ortak besleme yolu','İdeal ağda ortak besleme kesilince kaynak akımı sıfır olur; gerçek gerilimsizlik kanıtı değildir.','A',a,{...a,sw:a.sw.map((v,i)=>i===0?false:v)},x=>M.network(x.sw,x.enabled).source,['Besleme yolu kapalı','Besleme yolu açık']);break;}
 case 'structure':c=make('Kesit ve direnç','Aynı bakır uzunluğu ve sıcaklık varsayımıyla kesit iki katına çıkınca direnç yarıya iner.','Ω',s,{...s,area:3},x=>M.calc(x).r,['1,5 mm²','3 mm²']);break;
 case 'types':c=make('Tek telli ve çok telli','NYA ve NYAF örneklerinde toplam bakır kesiti aynı. İdeal DC direnç hesabı tel sayısına değil toplam kesite bağlıdır. Gerçek ürün özellikleri ayrıca değerlendirilir.','Ω',{...s,type:'NYA'},{...s,type:'NYAF'},x=>M.calc(x).r,['Tek telli','Çok telli']);break;
 case 'tools':c=make('Hasarlı iletken','Dersin yaklaşık %20 kesit kaybı varsayımında direnç artar. Görsel tel hasarı temsilidir; gerçek hasar ölçümü değildir.','Ω',s,{...s,stage:'damaged'},x=>M.calc(x).r,['Hasarsız','Temsilî hasarlı']);break;
 case 'joints':c=make('Temas direnci ve kayıp','Aynı akımda temas direnci büyüdükçe I²R kaybı artar. Geometri sıcaklık veya gerçek kontak kalitesi ölçmez.','W',s,{...s,contact:.1},x=>M.calc(x).contactLoss,['0,01 Ω','0,10 Ω']);break;
 }
}else if(group==='bell'){
 M=W.EDU_BELL_MODEL;const d=W.EDU_BELL.find(x=>x.key===key)||W.EDU_BELL[0],s={...M.initial(d.key),power:true,buttons:[true,false,false,false,false,false,false,false,false,false]};
 const amps=x=>M.result(x).current,loads=x=>M.result(x).loads.filter(l=>l.on).length;
 switch(d.key){
 case 'trafo':c=make('İdeal alıcıda gerilim','Aynı temsilî 24 Ω alıcıda düşük gerilim değeri değişince akım değişir. Trafo maketi sargı oranı hesabı veya şebeke bağlantısı değildir.','A',s,{...s,voltage:6},amps,['12 V sanal alıcı','6 V sanal alıcı']);break;
 case 'fuse':c=make('Koruma yolunun açılması','Koruma yolu açıkken ideal modelde akım kesilir. Gerçek sigorta açma süresi hesaplanmaz.','A',s,{...s,protect:false},amps,['Koruma yolu kapalı','Koruma yolu açık']);break;
 case 'button':c=make('İki buton, tek alıcı','İdeal alternatif çağrı yollarında iki buton da basılı olsa tek alıcının akımı iki katına çıkmaz.','A',s,{...s,buttons:[true,true,...s.buttons.slice(2)]},amps,['Bir buton','İki buton']);break;
 case 'bell':c=make('İki alıcı, ortak besleme','Modelde iki alıcı aynı çağrıyla çalışır. Ortak dönüş kesilirse ikisi de durur.','adet',s,{...s,fault:'return'},loads,['Ortak dönüş var','Ortak dönüş yok']);break;
 case 'lock':c=make('Kapı otomatiği: çağrı','Buton bırakıldığında ideal bobin akımı kesilir. Gerçek kilit mekanizması ve bağlantısı ürün tipine bağlıdır.','A',s,{...s,buttons:Array(10).fill(false)},amps,['Buton basılı','Buton bırakıldı']);break;
 case 'intercom':case 'building':{const a={...s,buttons:[true,true,...s.buttons.slice(2)]};c=make('Ortak hat ve dal arızası','İki çağrı yolunda tek dal kesilirse diğer ideal alıcı çalışabilir; ortak dönüş kesilirse ikisi de durur.','adet',{...a,fault:'branch'},{...a,fault:'return'},loads,['Bir dal kopuk','Ortak dönüş kopuk']);break;}
 case 'mount':c=make('Güzergâh ve elektriksel süreklilik','Montaj maketi hat yerleşimini gösterir; dış görünüşten süreklilik anlaşılmaz. Ayrı ideal alıcı hesabında kopuk dönüş akımı keser.','A',s,{...s,fault:'return'},amps,['Dönüş yolu var','Dönüş yolu yok']);break;
 case 'drawing':c=make('Çizimde dönüş yolu','Sinyal ve dönüş yolu birlikte kapalı olmalıdır. İdeal alıcı akımını karşılaştır.','A',s,{...s,fault:'return'},amps,['Tam yol','Kopuk dönüş']);break;
 default:c=make('Çağrı ve besleme','Buton basılı kalsa bile ortak besleme kesildiğinde ideal alıcı akımı sıfıra düşer.','A',s,{...s,fault:'supply'},amps,['Besleme var','Besleme yok']);
 }
}else if(group==='lighting'){
 M=W.EDU_LIGHT_MODEL;const d=W.EDU_LIGHT.find(x=>x.key===key)||W.EDU_LIGHT[0],s={...M.initial(d.key),power:true,a:true,cut:false},r=x=>M.result(x);
 switch(d.key){
 case 'video':c=make('Çağrının yönlendirilmesi','Daire 1 seçildiğinde yalnız o daire çağrılır. İletişim yolu koparsa çağrı ulaşmaz; gerçek cihaz protokolü modellenmez.','daire (0: yok)',{...s,call:1},{...s,call:1,fault:'branch'},x=>r(x).call,['Hat sağlam','Hat kopuk']);break;
 case 'distribution':c=make('İkinci yük dalı','İki eşit bağımsız ideal dal akımı toplanır.','A',s,{...s,b:true},x=>r(x).actual,['Tek dal','İki dal']);break;
 case 'breaker':c=make('Aşırı akım uyarısı','Temsilî eşik aşıldığında uyarı oluşur; açma eğrisi, kesme kapasitesi veya gerçek koruma seçimi hesaplanmaz.','(0: yok, 1: uyarı)',{...s,limit:.75},{...s,limit:.75,b:true},x=>Number(r(x).over),['0,5 A talep','1 A talep']);break;
 case 'rcd':c=make('Artık akım ve ideal eşik','Modelde eşik altında ve üstünde yük akımının davranışını karşılaştır. Gerçek RCD açma süresi veya güvenlik kabulü değildir.','A',{...s,leak:10},{...s,leak:40},x=>r(x).actual,['10 mA artık akım','40 mA artık akım']);break;
 case 'switches':c=make('İki yerden kontrol','İdeal vavien modelinde iki konum eşitse yük enerjili, farklıysa enerjisizdir.','A',{...s,mode:'twoWay',b:true},{...s,mode:'twoWay',b:false},x=>r(x).actual,['Aynı konum','Farklı konum']);break;
 case 'impulse':c=make('İmpuls röle: kalıcı durum','Anlık komut sonrasında ideal çıkış durumu değişir. Gerçek ürünün besleme kaybı davranışı ayrıca incelenir.','A',{...s,latch:false},{...s,latch:true},x=>r(x).actual,['Çıkış kapalı','Çıkış açık']);break;
 case 'plug':case 'socket':c=make('Koruma yolu görünüşten anlaşılmaz','Aynı temsilî gövde dışarıdan aynı görünse de PE sürekliliği farklı olabilir. Modelin 0/1 göstergesi gerçek süreklilik testi değildir.','(0: kopuk, 1: var)',s,{...s,fault:'pe'},x=>Number(r(x).pe),['PE yolu var','PE yolu kopuk']);break;
 default:c=make('Alıcı ve besleme','İdeal alıcı beslemesi kesilirse akım sıfır olur. Model gerçek ışık akısını veya LED sürücüsü davranışını hesaplamaz.','A',s,{...s,fault:'supply'},x=>r(x).actual,['Besleme var','Besleme yok']);
 }
}
if(!c)return null;return {M:{geometry:M.geometry,create:(canvas,status)=>P.create(canvas,status,M.geometry,()=>({target}))},view:{yaw:.45,pitch:-.48,distance:9,ortho:true},cases:[c]};
}
W.EDU_INSTALL_COMPARE={definitions};})();
