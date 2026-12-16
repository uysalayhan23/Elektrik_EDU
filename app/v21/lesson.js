'use strict';
(function(){
const tree=[
['Düşük gerilimli haberleşme ve kontrol sistemleri zayıf akım tesisatlarına girer.',true,'Zil ve diyafon buna örnektir.'],
['İletken eklerinin yalıtılması güvenlik için önemlidir.',true,'Açık iletkenler temas ve kısa devre riski oluşturur.'],
['Kuvvetli akım tesisatlarında sigorta gerekmez.',false,'Aşırı akıma karşı uygun koruma gerekir.'],
['Zayıf akım devreleri çoğunlukla haberleşme ve kontrol içindir.',true,'Bu devreler güç dağıtımından farklı amaç taşır.'],
['Klemensler güvenli ve düzenli iletken bağlantısı sağlar.',true,'Uygun klemens ve doğru sıkma gerekir.'],
['Kuvvetli akım iletken kesiti yük akımı dikkate alınarak belirlenir.',true,'Döşeme koşulları, gerilim düşümü ve koruma da önemlidir.'],
['Enerji altında bağlantı değiştirmek güvenlidir.',false,'Enerji kesilmeli ve gerilimsizlik yetkili kişi tarafından doğrulanmalıdır.']];
const boxes=['Klemensle güvenli iletken birleştirme','Düşük gerilimli zayıf akım sistemleri','Kroşe pensinin kablo bağlantılarında kullanılması','Telefon tesisatının zayıf akıma örnek olması','Yüke göre iletken kesiti','Sigortanın aşırı akımı engelleyememesi','Kuvvetli akımda sigortayla koruma','Enerji altında bağlantı yapılması','Topraklamanın güvenlik önemi','Standart tesisat sembolleri','Hasarlı yalıtımlı kablonun kullanılmaması','Anahtarla kontrol'];
const grids=[
['Zayıf akıma doğrudan özgü doğru ifadeler',[2,4],'2 ve 4 doğrudan zayıf akımı tanımlar. Diğer genel güvenlik hükümleri de geçerli olabilir.'],
['Kuvvetli akıma doğrudan özgü doğru ifadeler',[5,7],'5 ve 7 yük ve aşırı akım korumasıyla ilgilidir.'],
['İletken bağlantılarıyla ilgili doğru ifade',[1],'Klemens ek yapar; kroşe pensi kabloyu yüzeye sabitler, elektriksel ek yapmaz.'],
['Elektrik güvenliğiyle doğrudan ilgili doğru ifadeler',[7,9,11],'Aşırı akım koruması, topraklama ve sağlam yalıtım doğrudan güvenlikle ilgilidir. 1 ve 5 gibi doğru uygulamalar da güvenliğe katkı sağlar.'],
['Yanlış veya yanıltıcı ifadeler',[3,6,8],'3 elektriksel ek anlamında yanlıştır; 6 sigortanın aşırı akımda devreyi kesme görevini yok sayar; 8 tehlikelidir. Kroşe pensi mekanik sabitlemede kullanılabilir.']];
const written=[
['Atölyede yapılan güvenlik hataları nelerdir?','Gevşek ek, enerji altında müdahale, uygunsuz kesit, sigortanın eksikliği ve sembollerin yanlış okunması.'],
['Gevşek bağlantı hangi sorunlara yol açabilir?','Temas direnci artabilir; ısınma, gerilim düşümü, ark ve yangın riski doğabilir.'],
['Sigortasız devre nasıl etkilenir?','Aşırı akımda hat uygun şekilde korunamayabilir; iletken ve donanım zarar görebilir.'],
['Sembolleri doğru okumak neden önemlidir?','Bağlantıyı doğru kurmayı, korumayı ve arıza tespitini sağlar.'],
['Zayıf ve kuvvetli akım tesisatları arasındaki fark nedir?','Zayıf akım çoğunlukla haberleşme, çağrı ve kontrol; kuvvetli akım güç dağıtımı ve alıcıları besleme içindir. Gerilim tek başına tüm güvenlik koşullarını belirlemez.']];
const mc=[
['Hangisi zayıf akım tesisatıdır?',['Asansör motoru','Üç fazlı motor','Aydınlatma panosu','İnternet','Kuvvet panosu'],3,'İnternet veri haberleşmesidir.'],
['İletkenleri birleştirmede kullanılan eleman hangisidir?',['Çektirme','Klemens','Kumpas','Matkap','Mengene'],1,'Klemens elektriksel bağlantı sağlar.'],
['Sigortanın temel görevi nedir?',['Gerilimi yükseltme','Soğutma','Aşırı akıma karşı koruma','Işığı artırma','Akımı depolama'],2,'Sigorta aşırı akımda uygun açma karakteristiğiyle devreyi keser.'],
['Tesisat çizimlerinde ne kullanılır?',['Şema sembolleri','Kaynak makinesi','Mengene','Lehim pastası','Taşlama'],0,'Standart semboller ortak bir çizim dili oluşturur.'],
['Zil ve diyafonun temel amacı nedir?',['Enerji depolama','Işık artırma','Motor hızı','Sıcaklık ölçümü','Haberleşme ve çağrı'],4,'Zil çağrı verir; diyafon haberleşmeyi sağlar.']];
function nextNode(n,yes){return n<4?{node:2*n+(yes?0:1)}:{exit:2*(n-4)+(yes?1:2)}}
function same(a,b){return a.length===b.length&&a.every(x=>b.includes(x))}
const api={tree,boxes,grids,written,mc,nextNode,same};
if(typeof module!=='undefined'){module.exports=api;return;}
const el=document.getElementById('content'),tabs=document.getElementById('tabs');let mode=0,node=1,trail=[],exit=0,idx=0,selected=[],picked=null,shown=false,answers=Array(5).fill(''),s=EDUMeterInstall.initial();
const labels=['A · Dallanmış ağaç','B · Kutucuklar','C · Açık uçlu','Ç · Çoktan seçmeli','5.4 · Sayaç deneyi'];
function button(text,fn,pressed=false){const b=document.createElement('button');b.textContent=text;b.setAttribute('aria-pressed',String(pressed));b.onclick=fn;return b}
function add(tag,text,cls){const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;el.append(x);return x}
function actions(){return add('div',undefined,'actions')}
function feedback(text){const f=add('div',text,'feedback');f.setAttribute('aria-live','polite')}
function move(d){idx=(idx+d+5)%5;selected=[];picked=null;shown=false;render()}
function paging(){const a=actions();a.append(button('← Önceki',()=>move(-1)),button('Sonraki →',()=>move(1)))}
function render(){tabs.replaceChildren();labels.forEach((x,i)=>tabs.append(button(x,()=>{mode=i;idx=0;selected=[];picked=null;shown=false;render()},mode===i)));el.replaceChildren();add('h2',labels[mode]);
if(mode===0){add('p','Birinci önermeden başlayıp D veya Y yönünde ilerle.');add('p',trail.map(x=>x.n+' '+(x.y?'D':'Y')).join(' → ')||'Başlangıç','muted');if(exit){add('h2',exit+'. çıkış');feedback(exit===1&&trail.every(x=>x.correct)?'Doğru yol: 1 → 2 → 4 → 1. çıkış.':'Seçimlerini incele ve tekrar dene.');trail.forEach(x=>add('p',x.n+'. '+(x.correct?'Doğru seçim. ':'Yanlış seçim. ')+tree[x.n-1][2]));actions().append(button('Yeniden başla',()=>{node=1;trail=[];exit=0;render()}));}else{add('h2',node+'. '+tree[node-1][0]);const a=actions();[true,false].forEach(y=>a.append(button(y?'D · Doğru':'Y · Yanlış',()=>{trail.push({n:node,y,correct:tree[node-1][1]===y});const r=nextNode(node,y);if(r.exit)exit=r.exit;else node=r.node;render()})))}}
if(mode===1){add('p',(idx+1)+'/5 · '+grids[idx][0]);add('p','Kitabın genel ifadeleri örtüşebilir. Burada doğrudan ilgili kutular hedeflenir; açıklamayı da incele.','muted');const g=add('div',undefined,'grid');boxes.forEach((x,i)=>g.append(button((i+1)+'. '+x,()=>{selected=selected.includes(i+1)?selected.filter(n=>n!==i+1):[...selected,i+1];shown=false;render()},selected.includes(i+1))));actions().append(button('Cevabı kontrol et',()=>{shown=true;render()}));if(shown)feedback((same(selected,grids[idx][1])?'Hedef seçim doğru. ':'Örnek hedef: '+grids[idx][1].join(', ')+'. ')+grids[idx][2]);paging()}
if(mode===2){add('p','Vaka: Bir öğrenci gevşek bağlantı yapıyor, enerji altında bağlantı değiştiriyor, uygunsuz kesit kullanıyor, sigortayı takmıyor ve şema sembollerini karıştırıyor.');add('h2',(idx+1)+'/5 · '+written[idx][0]);const t=add('textarea');t.setAttribute('aria-label','Kendi cevabın');t.value=answers[idx];t.oninput=()=>answers[idx]=t.value;actions().append(button('Örnek cevapla karşılaştır',()=>{shown=true;render()}));if(shown)feedback(written[idx][1]+' Kendi cevabını bu gerekçelerle karşılaştır; otomatik puanlama yapılmaz.');paging()}
if(mode===3){const q=mc[idx];add('h2',(idx+1)+'/5 · '+q[0]);q[1].forEach((x,i)=>{const b=button(String.fromCharCode(65+i)+'. '+x,()=>{picked=i;shown=true;render()},picked===i);b.className='choice';el.append(b)});if(shown)feedback((picked===q[2]?'Doğru. ':'Tekrar düşün. ')+q[3]);paging()}
if(mode===4){const r=EDUMeterInstall.solve(s);add('p','Sanal örnek: 230 V, LED başına 9 W, priz test yükü başına 60 W. İdeal güç katsayısı 1.');const m=add('div',r.index.toFixed(6)+' kWh','meter');add('p','Güç: '+r.P+' W · Akım: '+r.I.toFixed(3)+' A · Süre: '+r.minutes+' dk · Tüketim: '+r.energy.toFixed(6)+' kWh');const a=actions();[['power','Besleme'],['e1','Ana sigorta'],['e3','Linye 1'],['e4','Priz linyesi'],['e5','Linye 2'],['s1','Vaviyen 1'],['s2','Vaviyen 2'],['s3a','Komütatör A'],['s3b','Komütatör B'],['p1','Priz yükü 1'],['p2','Priz yükü 2']].forEach(([k,v])=>a.append(button(v+' · '+(s[k]?'1':'0'),()=>{s=EDUMeterInstall.transition(s,k);render()},!!s[k])));const circuit=add('div',undefined,'circuit');[['L1',r.l1],['L3',r.l3],['L4',r.l4],['Priz beslemesi',r.sockets],['KAKR',!s.tripped]].forEach(([k,on])=>{const d=document.createElement('div');d.className='device';const lamp=document.createElement('span');lamp.className='lamp'+(on?' on':'');d.append(lamp,document.createTextNode(k+' · '+(on?'Etkin':'Kapalı')));circuit.append(d)});const b=actions();[0,15,30,60].forEach(v=>b.append(button(v+' mA kaçak',()=>{s=EDUMeterInstall.transition(s,'leak',v);render()},s.leak===v)));b.append(button('KAKR sıfırla',()=>{s=EDUMeterInstall.transition(s,'reset');render()}),button('10 dakika ilerlet',()=>{s=EDUMeterInstall.transition(s,'step');render()}),button('Deneyi baştan al',()=>{s=EDUMeterInstall.initial();render()}));feedback(s.tripped?'Koruma açtı. Modelde kaçak 30 mA altına düşmeden sıfırlanamaz.':'KAKR modeli hazır. Gerçek cihazın açma süresi ve eşik toleransı ayrıca değerlendirilir.');add('p','L1, L3 ve L4 kitap çizimindeki yüklerdir. Metinde ayrıca L2 geçmesi çizimle uyuşmaz.','muted')}
}
render();
})();
