'use strict';
(function(){
const W=window,P=W.EDU_R28_PBR;
function definitions(group,key){
 let M,target,cases;
 const make=(title,explain,unit,a,b,value,labels,motion)=>({title,explain,unit,a,b,value,labels,motion});
 if(group==='mechanics'){
 M=W.EDU_MECH_MODEL;target=1.15;const d=W.EDU_MECH_LESSONS.find(x=>x.key===key)||W.EDU_MECH_LESSONS[0];const init={...M.initial(d),flags:d.checks.map(()=>true)},opts=(x,p)=>({...x,opts:{...x.opts,...p}});
 const run=(x,t)=>{let q={...x,phase:0,progress:0};for(let i=0;i<Math.round(100*t);i++)q=M.tick(q,.04);return q};
 if(d.key==='file'){const a=opts(init,{grade:'coarse'}),b=opts(init,{grade:'fine'});cases=[make('Eğe diş yapısı','Aynı temsilî süre boyunca kaba ve ince dişli eğenin farklı ilerleme katsayılarını karşılaştır. Yüzde gerçek talaş miktarı değildir.','%',run(a,1),run(b,1),x=>100*(1-x.progress),['Kaba diş','İnce diş'],run)]}
 if(d.key==='sand'){const a=opts(init,{grit:'180'}),b=opts(init,{grit:'60'});cases=[make('Kaba yüzeye başlangıç','Dersin temsilî modelinde kaba yüzeyde ince kumla başlamak ilerleme sağlamaz. Gösterge gerçek Ra değeri değildir.','%',run(a,1),run(b,1),x=>100*x.progress,['180 kum','60 kum'],run)]}
 if(d.key==='grind'){const a=opts(init,{gap:'2'}),b=opts(init,{gap:'5'});cases=[make('Sanal güvenlik kapısı','Bu eğitim modelinde uygunsuz örnek aralık hareketi engeller. Gerçek makine ayarı için üretici ve yetkili değerlendirmesi gerekir.','(0: engel, 1: izin)',a,b,x=>M.gate(x)?0:1,['2 mm örnek','5 mm örnek'],(x,t)=>M.tick({...x,phase:0},t))]}
 if(d.key==='bend'){const a=opts(init,{radius:'10',angle:'90'}),b=opts(init,{radius:'20',angle:'90'});cases=[make('Nötr eksende yay uzunluğu','Açı aynıyken yarıçap büyürse yay uzar, düz bölüm kısalır. İdeal toplam nötr eksen 100 mm; gerçek bükme payı hesabı değildir.','mm',{...a,progress:1},{...b,progress:1},x=>M.bend(x).arc,['10 mm yarıçap','20 mm yarıçap'],(x,t)=>({...x,progress:t}))]}
 }else if(group==='measurement'){
 M=W.EDU_MEASURE_MODEL;target=.45;const d=W.EDU_MEASURE.find(x=>x.key===key)||W.EDU_MEASURE[0],s={...M.initial(d.key),enabled:true};let c;
 switch(d.key){
 case 'volt':c=make('Gerilim ve yük anahtarı','Kaynak bağlıyken ideal voltmetre, yük açık olsa da kaynak gerilimini gösterir. Yük akımı ayrı büyüklüktür.','V',s,{...s,load1:false},x=>M.calc(x).reading,['Yük bağlı','Yük açık']);break;
 case 'amp':c=make('Paralel dal akımları','İki eşit paralel dirençte kaynak gerilimi aynı kalır, toplam akım iki katına çıkar.','A',s,{...s,load2:true},x=>M.calc(x).I,['Tek dal','İki dal']);break;
 case 'units':c=make('Amperden miliampere','Aynı dirençte gerilim yükseldiğinde akım artar; 1 A = 1000 mA.','mA',s,{...s,voltage:18},x=>M.convert(M.calc(x).I,'A','mA'),['12 V','18 V']);break;
 case 'clamp':c=make('Pens: gidiş ve dönüş birlikte','İdeal eşit ve ters akımlı iki iletken aynı pens içinde olduğunda net akım sıfırdır.','A',s,{...s,clamp:'both'},x=>M.calc(x).reading,['Tek iletken','Gidiş ve dönüş']);break;
 case 'freq':c=make('Frekans ve periyot','Frekans iki katına çıkarsa bir tam çevrimin süresi yarıya iner.','ms',s,{...s,frequency:100},x=>1000*M.calc(x).period,['50 Hz','100 Hz']);break;
 case 'watt':c=make('Aktif güç: yük direnci','Sabit DC gerilimde direnç iki katına çıktığında ideal aktif güç yarıya iner.','W',s,{...s,resistance:48},x=>M.calc(x).P,['24 Ω','48 Ω']);break;
 case 'cos':c=make('Güç katsayısı: reaktif bileşen','Sinüzoidal ideal R+jX modelinde reaktif bileşen arttığında aktif/görünür güç oranı azalır.','',s,{...s,xRatio:.75},x=>M.calc(x).pf,['Saf direnç','X/R = 0,75']);break;
 case 'energy':c=make('Enerji: çalışma süresi','Aynı güçte çalışma süresi uzadıkça harcanan enerji artar. Başlangıç sayaç değeri değil tüketilen enerji gösterilir.','Wh',M.step(s,1),M.step(s,10),x=>1000*x.energy,['1 dakika','10 dakika']);break;
 }cases=[c];
 }else if(group==='batch'){
 M=W.EDU_BATCH_MODEL;target=.7;const d=W.EDU_BATCH.find(x=>x.key===key)||W.EDU_BATCH[0];if(d.kind==='project')return W.EDU_ELECTRONICS_COMPARE?.definitions(group,d.key)||null;if(d.kind==='review')return W.EDU_DRAW_EARTH_COMPARE?.definitions(group,d.key)||null;
 const s={key:d.key,kind:d.kind,stage:0,enabled:true,mode:'single',voltage:12,resistance:24,sw:[true,false,false,false,false]};let c;
 switch(d.key){
 case 'elements':c=make('Kapalı ve açık akım yolu','Anahtar açılınca ideal tek yük akımı sıfır olur. Bu durum gerçek gerilimsizlik kanıtı değildir.','A',s,{...s,mode:'open'},x=>M.simple(x).i,['Kapalı','Açık']);break;
 case 'types':c=make('Seri ve paralel devre','İki eşit yük paralel bağlandığında toplam eşdeğer direnç seri bağlantıdan küçüktür.','A',{...s,mode:'series'},{...s,mode:'parallel'},x=>M.simple(x).i,['Seri','Paralel']);break;
 case 'five':c=make('Beş lambalı ağ: ortak besleme','Ortak kaynak anahtarı açıldığında bu ideal ağın kaynak akımı sıfır olur.','A',s,{...s,sw:[false,false,false,false,false]},x=>M.network(x.sw,x.enabled).source,['S1 kapalı','S1 açık']);break;
 case 'quantities':c=make('Gerilim ve güç','Aynı ideal dirençte gerilim iki katına çıkarsa güç dört katına çıkar.','W',{...s,voltage:6},s,x=>M.simple(x).p,['6 V','12 V']);break;
 case 'meters':c=make('Akım ve direnç','Gerilim sabitken direnç arttığında ampermetre ile karşılaştırılacak ideal akım azalır.','A',s,{...s,resistance:48},x=>M.simple(x).i,['24 Ω','48 Ω']);break;
 case 'terms':c=make('Ölçülen büyüklük ve çözünürlük','İki ideal devre değerini karşılaştır. Cihaz çözünürlüğü ve hata sınırı ayrıca değerlendirilir.','V',s,{...s,voltage:18},x=>M.simple(x).u,['12 V','18 V']);break;
 }cases=[c];
 }
 if(!M)return W.EDU_INSTALL_COMPARE?.definitions(group,key)||W.EDU_ELECTRONICS_COMPARE?.definitions(group,key)||W.EDU_COMPONENT_COMPARE?.definitions(group,key)||W.EDU_POWER_COMPARE?.definitions(group,key)||W.EDU_DRAW_EARTH_COMPARE?.definitions(group,key)||W.EDU_FINAL_COMPARE?.definitions(group,key)||null;
 if(!cases?.every(Boolean))return null;
 return {M:{geometry:M.geometry,create:(canvas,status)=>P.create(canvas,status,M.geometry,()=>({target}))},view:{yaw:.45,pitch:-.48,distance:10,ortho:group!=='mechanics'},cases};
}
W.EDU_GROUP_COMPARE={definitions};
})();
