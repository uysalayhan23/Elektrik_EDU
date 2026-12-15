'use strict';
(function(root){
const version='r125-energy-rich-v1',topic='edu9-tee-4-7';
// Original narration, not a reproduction of the textbook. Page numbers are printed pages.
const data=[
 ['1-1',109,'Enerji hayatımızda',[
 'Bir lambayı açtığında elektrik enerjisi ışığa ve bir miktar ısıya dönüşür.',
 'Bir motor ise elektrik enerjisini hareket üretmek için kullanır; kayıplar da ısı olarak ortaya çıkar.',
 'Enerji, bu dönüşümler sırasında aktarılan miktarı anlatır; güç ise enerjinin ne kadar hızlı aktarıldığını gösterir.',
 'Sanal tezgâha bak: kaynak, yük ve sayaç farklı görevler üstleniyor.']],
 ['2-1',109,'Birimleri ayıralım',[
 'Bir watt, saniyede bir joule enerji aktarımı demektir.',
 'Bir wattlık sabit güç bir saat boyunca sürerse bir watt-saat, yani üç bin altı yüz joule enerji aktarılır.',
 'Bir kilowatt-saat bin watt-saattir; bir megawatt-saat bin kilowatt-saat, bir gigawatt-saat bin megawatt-saattir.',
 'Örneğin 2500 watt-saat, iki buçuk kilowatt-saat eder; virgülü üç basamak sola kaydırdık.']],
 ['3-1',109,'Elektronik ve akıllı sayaç',[
 'Elektrik sayacını birikimli enerji göstergesi olarak düşün; ekrandaki değer yalnız o andaki gücü göstermez.',
 'Elektronik sayaç gerilim ve akım bilgilerini ölçüm biriminde işleyerek aktif enerjiyi biriktirir.',
 'Akıllı bir sayaç, modeline göre zaman dilimi kayıtları ve uzaktan haberleşme gibi ek işlevler sunabilir.',
 'Sanal sayaç gövdesini ve ekranını incele; bu temsili model gerçek bir üreticinin bağlantı talimatı değildir.']],
 ['4-1',110,'Tüketimi hesaplayalım',[
 'Sabit güç altında enerji, gücün süreyle çarpılmasıdır.',
 'Gücü watt, süreyi saat kullanırsan sonuç watt-saat; gücü kilowatt kullanırsan sonuç kilowatt-saat olur.',
 'Bir buçuk kilowattlık ısıtıcı kırk dakika tam güçte çalışırsa kırkı altmışa bölerek saati buluruz.',
 'Bir buçuk ile üçte ikiyi çarptığımızda bir kilowatt-saat elde ederiz.',
 'Bir cihazın etiket gücü her zaman gerçek ortalama gücü değildir; termostatlı bir cihaz zaman zaman durabilir.']],
 ['5-1',110,'Sayaç kanalları ve ölçüm mantığı',[
 'Sayaç içindeki ölçüm birimi, elektriksel büyüklükleri algılayan kanallar ve enerji hesabını yapan bölümle çalışır.',
 'Şemadaki sembol, cihazın işlevini gösterir; fiziksel gövdeyle aynı görünmek zorunda değildir.',
 'Gerçek sayaçların uç düzeni modele göre farklılaşabilir; burada yalnız işlevsel sanal kanalları inceliyoruz.',
 'Şebeke gerilimiyle bağlantı kurmuyoruz ve mühürlü donanıma müdahale etmiyoruz.']],
 ['6-1',111,'Sanal deneyin hazırlığı',[
 'Kitaptaki deneyin amacı bir yükün belirli sürede harcadığı enerjiyi sayaçtan gözlemlemektir.',
 'Biz bu amacı düşük gerilimli ideal sanal düzenekte gerçekleştiriyoruz; gerçek atölye uygulaması yerine geçmez.',
 'Sanal kaynak, koruma, anahtar, dirençli yük ve sayaç kanallarının hazır olduğunu kontrol et.',
 'Deneye başlamadan ilk endeksi ve süreyi not et; başlangıç değerini bilmezsek tüketimi ayıramayız.']],
 ['6-2',112,'Endeks farkını okuyalım',[
 'İlk endeksi başlangıç fotoğrafı, son endeksi bitiş fotoğrafı gibi düşün.',
 'Aynı sayaç ve kesintisiz endeks için son değerden ilk değeri çıkarırız.',
 'Örneğin 82,125 kilowatt-saatten 82,375 kilowatt-saate çıkıldıysa aradaki fark 0,250 kilowatt-saattir.',
 'Son değer daha küçükse sayaç değişimi, sıfırlanma veya kayıt hatası gibi olasılıkları araştırmadan tüketim sonucu yazmayız.',
 'Örnek LCD yuvarlanabilir; sanal hesapta daha hassas endeksin kullanıldığını unutma.']],
 ['7-1',112,'Tahmin et, gözlemle',[
 'On iki volt ve yirmi dört ohmluk ideal dirençte akım yarım amper, güç altı watt olur.',
 'On dakika, bir saatin altıda biridir; altı watt ile bu süreyi çarptığımızda bir watt-saat elde ederiz.',
 'Yük akımını kesersek ideal modelde güç sıfır olur; ikinci on dakikada enerji artmaz.',
 'İlk tahminini deneyin sonucu ile karşılaştır, sonra sonucun nedenini kendi sözlerinle açıkla.']],
 ['7-2',110,'Değişen güçte toplam enerji',[
 'Güç değişiyorsa her sabit güç aralığını ayrı hesaplayıp enerjileri toplarız.',
 'Örneğin altı yüz watt yirmi dakika, üç yüz watt kırk dakika çalışırsa her aralık iki yüz watt-saat eder.',
 'Toplam dört yüz watt-saat, yani 0,4 kilowatt-saattir.',
 'Bu ayrı düşünce deneyi gerçek sanal sayaç kaydını değiştirmez.']],
 ['8-1',109,'Yeni birim alıştırmaları',[
 'Sekiz bin watt-saat kaç kilowatt-saat eder; binle böldüğünde sekiz sonucuna ulaşırsın.',
 '0,75 kilowatt-saat yedi yüz elli watt-saattir.',
 '0,6 megawatt-saat altı yüz kilowatt-saat, 0,04 gigawatt-saat kırk megawatt-saattir.',
 'Bir kilowatt-saat üç milyon altı yüz bin jouledür; birim değiştiğinde fiziksel enerji değişmez.']],
 ['8-2',112,'Kazanım ve günlük yaşam',[
 'Aynı süre boyunca daha büyük aktif güç, daha çok enerji tüketimi demektir.',
 'Bir cihaz iki saatte 2,4 kilowatt-saat harcıyorsa sabit ortalama gücü 1,2 kilowatttır.',
 'Aynı koşul beş saat sürerse altı kilowatt-saat tüketilir; koşul değişirse hesap da değişir.',
 'Faturadaki tutar enerji miktarı yanında tarife ve diğer kalemlere bağlıdır.',
 'Deneyi güvenli şekilde bitir, sanal enerjiyi kes ve ilk-son endeks farkını yorumla.']]
];
const parts=Object.freeze(data.map(([key,page,title,lines],i)=>Object.freeze({id:version+'-p'+String(i+1).padStart(2,'0'),page,title,focusId:'tee-4-7-'+key,text:lines.join(' '),sentences:Object.freeze(lines.map((text,j)=>Object.freeze({id:version+'-p'+String(i+1).padStart(2,'0')+'-s'+String(j+1).padStart(2,'0'),text,focusId:'tee-4-7-'+key})))})));
const sentences=Object.freeze(parts.flatMap(p=>p.sentences.map(s=>Object.freeze({...s,partId:p.id}))));
function validateTiming(m){
 if(!m||m.topicId!==topic||m.textVersion!==version||typeof m.voiceId!=='string'||!m.voiceId.trim()||typeof m.evidenceRef!=='string'||!m.evidenceRef.trim()||!['recorded-alignment','sentence-clip-assembly'].includes(m.method)||! /^[a-f0-9]{64}$/.test(m.audioSha256)||!Number.isFinite(m.duration)||m.duration<=0||!Array.isArray(m.sentences)||m.sentences.length!==sentences.length)return null;
 const assembled=m.method==='sentence-clip-assembly';if(assembled&&(m.sampleRate!==24000||!Number.isSafeInteger(m.totalFrames)||m.totalFrames<1||m.duration!==m.totalFrames/24000))return null;
 let end=0,frame=0;const result=[];
 for(let i=0;i<sentences.length;i++){const s=m.sentences[i],p=sentences[i];if(!s||s.id!==p.id||s.partId!==p.partId||s.text!==p.text||s.focusId!==p.focusId||!Number.isFinite(s.start)||!Number.isFinite(s.end)||s.start<end||s.end<=s.start||s.end>m.duration)return null;if(assembled){if(!Number.isSafeInteger(s.startFrame)||!Number.isSafeInteger(s.endFrame)||s.startFrame!==frame||s.endFrame<=frame||s.start!==s.startFrame/24000||s.end!==s.endFrame/24000||! /^[a-f0-9]{64}$/.test(s.pcmSha256))return null;frame=s.endFrame;}end=s.end;result.push(Object.freeze({...p,start:s.start,end:s.end,...(assembled?{startFrame:s.startFrame,endFrame:s.endFrame,pcmSha256:s.pcmSha256}:{})}));}
 if(assembled&&frame!==m.totalFrames)return null;
 return Object.freeze({topicId:topic,textVersion:version,voiceId:m.voiceId,audioSha256:m.audioSha256,duration:m.duration,evidenceRef:m.evidenceRef,method:m.method,...(assembled?{sampleRate:24000,totalFrames:m.totalFrames}:{}),sentences:Object.freeze(result)});
}
function locate(timing,time){if(!timing||!Number.isFinite(time))return null;let l=0,r=timing.sentences.length;while(l<r){const m=(l+r)>>>1;if(timing.sentences[m].start<=time)l=m+1;else r=m}const s=timing.sentences[l-1];return s&&time<s.end?s:null}
async function verifyBytes(manifest,bytes,subtle=root.crypto?.subtle){const checked=validateTiming(manifest);if(!checked||!subtle||!(bytes instanceof Uint8Array)||bytes.length<44||bytes.length>96*1024*1024||String.fromCharCode(...bytes.slice(0,4))!=='RIFF'||String.fromCharCode(...bytes.slice(8,12))!=='WAVE')return null;const hash=Array.from(new Uint8Array(await subtle.digest('SHA-256',bytes))).map(b=>b.toString(16).padStart(2,'0')).join('');if(hash!==checked.audioSha256)return null;if(checked.method==='sentence-clip-assembly'){const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),tag=i=>String.fromCharCode(...bytes.slice(i,i+4));if(bytes.length!==44+checked.totalFrames*2||v.getUint32(4,true)!==bytes.length-8||tag(12)!=='fmt '||v.getUint32(16,true)!==16||v.getUint16(20,true)!==1||v.getUint16(22,true)!==1||v.getUint32(24,true)!==24000||v.getUint32(28,true)!==48000||v.getUint16(32,true)!==2||v.getUint16(34,true)!==16||tag(36)!=='data'||v.getUint32(40,true)!==checked.totalFrames*2)return null;for(const s of checked.sentences){const h=Array.from(new Uint8Array(await subtle.digest('SHA-256',bytes.subarray(44+s.startFrame*2,44+s.endFrame*2))),b=>b.toString(16).padStart(2,'0')).join('');if(h!==s.pcmSha256)return null}}return checked}
root.EDU_R125_RICH=Object.freeze({version,topic,parts,sentences,validateTiming,locate,verifyBytes});
})(typeof window==='object'?window:globalThis);
