'use strict';(function(){
const W=window,C=W.EDU_CGI,items=[
['Cetvel — eksen hatası','2-1','Eğik cetvelin izdüşümü gerçek boydan küçülür.','mm','140 mm × cos(30°) ≈ 121,24 mm; cetvel 1 mm adımlı.'],
['Kumpas — sıfır hatası','2-2','Sıfır sapması düzeltilmezse ölçüm kayar.','mm','17,08 mm + 0,20 mm = 17,28 mm; sıfır düzeltmesi sapmayı çıkarır.'],
['İnce tel — araç seçimi','2-3-2','Daha ince adım, küçük çap farklarını ayırmaya yardım eder.','mm','A=πd²/4; 0,56 mm kaplamalı dış çap 0,1 mm adımda 0,60 mm okunur. Bu geometrik dış alan bakır iletken kesiti değildir.'],
['Lüksmetre — gölge','2-4','Sensöre ulaşan doğrudan ışık engellendiğinde okuma düşer.','lx','E=I/r²; 40 cd / (0,2 m)²=1000 lx; ideal tam gölgede doğrudan bileşen sıfır.'],
['Takometre — yanlış p','2-5-2','İki işaret için bir darbe/tur ayarı sonucu iki kat yapar.','RPM','60×40/(1×1)=2400; doğru p=2 ile 1200 RPM.'],
['Desibelmetre — mesafe','2-6','İdeal serbest alanda iki kat mesafe yaklaşık 6 dB düşüş getirir.','dBA','20 log10(1/2)=−6,02 dB; gerçek oda yansımaları dahil değil.'],
['IR — spot taşması','2-7','Spot hedefi aştığında soğuk arka plan sonucu düşürebilir.','°C','D:S 12:1; 60 cm/12=5 cm spot, 4 cm hedef alan payı %64. Kelvin üzeri T⁴ karışımı kullanılır.']];
function scenario(i,good){
 const row=items[i];if(!row)throw Error('Bilinmeyen deney');
 let M,s,value,reference,mesh,extra='';
 if(i===0){M=W.EDU_R11_MODEL;s={mode:'ruler',part:140,offset:0,angle:good?0:30,width:3.2,length:4,axis:'width',reference:'rear',extension:1,power:false,aim:false};value=M.readings(s).rulerRead;reference=140}
 if(i===1){M=W.EDU_R12_MODEL;s={mode:'outer',n:50,digital:false,gap:17.08,size:17.08,error:good?0:.20,tare:0,locked:true,exploded:false,present:true};value=M.reading(s).raw;reference=17.08}
 if(i===2){const N=W.EDU_R14_MODEL;let q=N.initial();q=N.select(q,0,true);reference=q.size/100;if(good){M=N;s={...q,steps:q.size,present:true,locked:true,clicks:1,verified:0,safe:true,clean:true};value=N.read(s).corrected/100}else{M=W.EDU_R12_MODEL;s={mode:'outer',n:10,digital:false,gap:reference,size:reference,error:0,tare:0,present:true,locked:true,exploded:false};value=M.reading(s).raw}extra='Kaplamalı dış daire alanı: '+(Math.PI*value*value/4).toFixed(5)+' mm²; örnek referans '+(Math.PI*reference*reference/4).toFixed(5)+' mm².'}
 if(i===3){M=W.EDU_R15_MODEL;s={...M.initial(),lamp:true,warm:true,power:true,ready:true,checked:true,safe:true,shadow:!good};value=M.physics(s).total;reference=1000}
 if(i===4){M=W.EDU_R16_MODEL;s={...M.initial(),rpm:1200,marks:2,ppr:good?2:1,T:1,time:1};value=M.sample(s).rpm;reference=1200}
 if(i===5){M=W.EDU_R18_MODEL;s={...M.initial(),scene:'field',power:true,r:good?1:2,burst:false,t:4};value=M.sample(s).live;reference=M.sample({...s,r:1}).live}
 if(i===6){M=W.EDU_R19_MODEL;s={...M.initial(),temp:80,dist:good?30:60,target:4,power:true,checked:true,safe:true,aim:true};s.result=M.measure(s);value=M.infrared(s).temp;reference=80}
 return {row,s,M,value,reference,extra};
}
function geometry(state){const c=scenario(state.i,state.good);return c.M.geometry(c.s)}
function create(canvas,status){return C.create(canvas,status,geometry,s=>({target:s.i===3?2.15:1.25,plane:0,x:5.6,z:2.7,shadow:true}))}
W.EDU_R20_MODEL={items,scenario,geometry,create};})();
