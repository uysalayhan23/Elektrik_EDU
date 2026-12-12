'use strict';
(function(){
const items=[
 ['work','Montaj tezgâhı','Burada bir parçayı sabitlemek, bileşenleri düzenlemek ve montaj yapmak için çalışma yüzeyi bulunur. Maket kartı enerjisizdir.','Montaj yaparken hangi ürünü ortaya çıkarmak istediğini düşün.'],
 ['measure','Ölçüm tezgâhı','Solda ekranlı osiloskop modeli, yanında güç kaynağı, tezgâh üzerinde el tipi multimetre ve bağlantısız problar bulunur. Ekranlar kapalıdır. Boyutlar ve ön paneller temsilîdir; gerçek ölçüm için doğru büyüklük, ölçüm aralığı ve bağlantı yöntemi seçilir.','Deneyde neyi ölçmek istediğini önceden belirle.'],
 ['light','Aydınlatma','Tezgâh üzerindeki küçük işaretlerin ve ölçü ekranlarının okunmasını kolaylaştırır. Maketteki ışık, gerçek lüks ölçümü değildir.','Bir işareti okuyamıyorsan tahmin etmeden önce çalışma koşulunu kontrol et.'],
 ['air','Havalandırma','Koruyucu ızgaranın arkasındaki kanatların dönüşü gösterilir. Gerçek havalandırma yeterliliği yalnızca fanın dönmesine bakılarak belirlenemez.','Işık ile havalandırmanın farklı amaçları olduğunu hatırla.'],
 ['outlets','Duvar tesisatı','Duvar üzerindeki priz ve tesisat hattı konum örneğidir; elektriksel bağlantı veya enerjilendirme şeması değildir.','Gerçek cihazı çalıştırmadan önce öğretmenin kontrolünü bekle.'],
 ['exit','Acil çıkış','Acil durumda kullanılacak geçişi temsil eder. Çıkış önünde depolama yapılmaz.','Geçiş yolunda bir kutu varsa diğer donanımların bulunması bu engeli kaldırmaz.'],
 ['fire','Yangın söndürücü','Gövde, hortum ve valf, donanımın tanınmasına yardımcı olan temsilî parçalar.','Gerçek yangında okulun acil durum planına ve yetkili yönlendirmeye uy.'],
 ['aid','İlk yardım dolabı','İlk yardım donanımının bilinen ve erişilebilir konumunu temsil eder.','İlk yardım dolabı ile yangın söndürücünün amaçları aynı değildir.'],
 ['tools','Araç düzeni','Aletlerin yerde değil, belirlenmiş çalışma ve saklama alanlarında bulunması güvenli hareketi destekler.','Düzen, sonraki arkadaşının da güvenli başlamasını sağlar.']
].map(([key,title,text,remember],i)=>({key,title,text,remember,number:i+1}));
function get(key){return items.find(x=>x.key===key)||null}
function positions(inspect,state,view,canvasWidth,canvasHeight,width,height){
 if(![canvasWidth,canvasHeight,width,height].every(v=>Number.isFinite(v)&&v>0))return [];
 const scale=Math.min(width/canvasWidth,height/canvasHeight),cw=canvasWidth*scale,ch=canvasHeight*scale,placed=[];
 // The markers are projected teaching anchors, not ray-cast object/occlusion detection.
 for(const item of items){const p=inspect.project(inspect.anchor(item.key,state),view,canvasWidth/canvasHeight);if(!p)continue;
 const x=(width-cw)/2+p.u*cw,y=(height-ch)/2+p.v*ch;if(placed.some(q=>Math.hypot(q.x-x,q.y-y)<32))continue;placed.push({key:item.key,x,y})}
 return placed
}
window.EDU_FIRST_TOUR={items,get,positions};
})();