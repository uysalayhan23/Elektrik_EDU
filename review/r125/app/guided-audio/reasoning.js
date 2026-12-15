'use strict';
(function(){
const CASES={
  "r5": [
    [
      "Kablo ve ıslak zemin",
      "Elektrik çarpması ve Kayma ve düşme maketlerini ayrı ayrı incele. Sonra bu iki tehlikenin aynı geçişte bulunduğunu düşün.",
      "Hangi gözlem iki tehlikenin birlikte bulunduğunu gösterir?",
      [
        "Hasarlı yalıtım ile ıslak, engelli geçişin birlikte görülmesi",
        "Yalnızca kablonun renginin farklı olması"
      ],
      0,
      "Kablo hasarı elektrikle temas, ıslak ve engelli geçiş ise kayma tehlikesini gösterir.",
      "Geçiş yolu kurutulsa kablo da güvenli olur mu?",
      [
        "Evet, bütün tehlikeler ortadan kalkar.",
        "Hayır, yalıtım hasarı ayrı bir tehlike olarak kalır."
      ],
      1,
      "Bir önlem yalnız hedeflediği tehlikeyi azaltır. Hasarlı kabloya dokunmadan öğretmene bildir; diğer tehlike de ayrıca değerlendirilir."
    ],
    [
      "Görünmeyen arıza",
      "Yangın ve Ekipman arızaları maketlerini karşılaştır. Isınma uyarısı ile bakım kontrolü eksikliğine dikkat et.",
      "Güvenilir olmayan çıkarım hangisi?",
      [
        "Uyarılar farklı türde sorunlara işaret edebilir.",
        "Dış yüzey sağlam görünüyorsa iç arıza yoktur."
      ],
      1,
      "Dış görünüş, cihazın elektriksel veya mekanik sağlamlığını tek başına kanıtlamaz.",
      "Uyarı işareti kaldırıldığında arıza giderilmiş olur mu?",
      [
        "Hayır, işaretin kaldırılması cihazı onarmaz.",
        "Evet, uyarı görünmüyorsa cihaz güvenlidir."
      ],
      0,
      "Uyarı ile tehlikenin kaynağı farklıdır. Yetkili kontrol olmadan kullanıma dönülmez."
    ],
    [
      "Hareket ve elektrik",
      "Mekanik yaralanmalar ile AC/DC yön gösterimini incele. İkisi de hareket gösteriyor fakat hareketin anlamı farklı.",
      "Hangi gözlem doğru?",
      [
        "Milde mekanik dönme, AC/DC sahnesinde soyut akım yönü gösteriliyor.",
        "İki sahne de gerçek motor hızını ölçüyor."
      ],
      0,
      "Akım yönünü gösteren oklar bir eğitim temsilidir; milin dönmesi ayrı mekanik olaydır.",
      "Animasyon duraklatılınca gerçek cihazın enerjisi kesilmiş sayılır mı?",
      [
        "Evet, görüntü duruyorsa enerji yoktur.",
        "Hayır, ekran hareketi gerçek elektrik durumunu kanıtlamaz."
      ],
      1,
      "Görsel hareket ile enerji güvenliği birbirine karıştırılmaz. Gerçek enerjinin durumu yetkili kişilerce değerlendirilir."
    ]
  ],
  "r6": [
    [
      "Belirsizlik altında güvenlik",
      "Güvenliği sağla ve Gücü güvenli biçimde kesme aşamalarına dön. Panodaki uyarının neyi temsil ettiğini incele.",
      "Hangi bilgi eksik?",
      [
        "Enerjinin güvenli biçimde kesildiğinin doğrulanması",
        "Kazazedenin giysisinin rengi"
      ],
      0,
      "Maketin uyarısı gerçek elektrik durumunun bilinmediğini hatırlatır.",
      "Acil yardım çağrısı bu doğrulamayı beklemek zorunda mı?",
      [
        "Evet, önce tüm ayrıntılar bilinmeli.",
        "Hayır, güvenli bir yerden hemen yardım istenebilir."
      ],
      1,
      "Güvenli yerde kalmak ve acil yardım çağrısını geciktirmemek birlikte mümkündür."
    ],
    [
      "112'ye doğru bilgi",
      "Sanal 112 çağrı provasında konum ve olay türü alanlarını incele. Solunum durumunun bilinmediğini varsay.",
      "Hangi ifade doğru bilgi aktarır?",
      [
        "Normal soluduğunu varsayıyorum.",
        "Solunum durumunu bilmiyorum."
      ],
      1,
      "Bilinmeyen durumu bilinmiyor diye bildirmek, tahminle yanlış bilgi vermeyi önler.",
      "Görevli başka bir soru sorarsa ne yaparsın?",
      [
        "Güvenli yerden bildiğim bilgileri aktarır ve talimatını izlerim.",
        "Hazırladığım metin bittiği için görüşmeyi kapatırım."
      ],
      0,
      "Çağrı provası bir bilgi aktarımı alıştırmasıdır; gerçek acilde 112 görevlisinin yönlendirmesi esas alınır."
    ],
    [
      "Görüntü ve değerlendirme",
      "Yanıkları koruma aşamasındaki açıklamayı tekrar oku. Elektrik kazası ile yalnız dış görünüşü karşılaştır.",
      "Küçük görünen bir iz neyi kanıtlamaz?",
      [
        "Yaralanmanın hafif olduğunu",
        "Yaralanmanın dışarıdan görülebildiğini"
      ],
      0,
      "Elektrik yaralanmasının ciddiyeti yalnız dış görünüşten anlaşılamaz.",
      "Sanal dersi tamamlamak gerçek tıbbi değerlendirme yerine geçer mi?",
      [
        "Evet, ek değerlendirme gereksizdir.",
        "Hayır, gerçek elektrik kazasında acil sağlık değerlendirmesi gerekir."
      ],
      1,
      "Ders güvenlik kararlarını öğretir; gerçek müdahalede güvenli ortam ve 112 yönlendirmesi önemlidir."
    ]
  ],
  "r7": [
    [
      "Bir önlem, iki engel",
      "Eksikleri bulma uygulamasını aç. Yalnız Tezgâh düzenli koşulunu değiştir; Geçiş yolu açık ve Acil çıkış açık koşullarını ayrı incele.",
      "Hangi sonuç beklenir?",
      [
        "Tezgâh düzelir ama diğer iki koşul ayrı kalır.",
        "Tezgâh düzenlenince bütün koşullar otomatik sağlanır."
      ],
      0,
      "Modelde her koşul ayrı bir güvenlik ihtiyacını temsil eder.",
      "Bütün işlerin güvenli olduğunu yalnız düzenli tezgâhtan çıkarabilir miyiz?",
      [
        "Evet.",
        "Hayır, diğer riskler ve işe özgü kontroller de değerlendirilir."
      ],
      1,
      "Tek bir olumlu koşul, bütün risklerin ortadan kalktığını göstermez."
    ],
    [
      "Erişim ile işaret farkı",
      "Söndürücü erişilebilir ve Uyarı levhaları görünür koşullarını karşılaştır. Birini açık, diğerini kapalı tut.",
      "Levha görünürken erişim kapalıysa ne gözlemlenir?",
      [
        "Erişim engeli ortadan kalkmıştır.",
        "Uyarı görülebilir fakat donanıma erişim hâlâ engelli olabilir."
      ],
      1,
      "Uyarı bilgiyi iletir; fiziksel erişim engelini kaldırmaz.",
      "İkisini ayrı kontrol etmek neden önemli?",
      [
        "Birinin görevi bilgilendirme, diğerinin görevi erişim sağlamaktır.",
        "İkisi aynı işlevi yaptığı için yalnız biri yeterlidir."
      ],
      0,
      "Acil durumda hem donanımın yeri bilinmeli hem erişim açık kalmalıdır; öğrenci güvenli uzaklaşma ve yardım çağrısını önceler."
    ],
    [
      "Araç ve koruyucu",
      "İşe uygun el aleti seçildi ve İşe uygun KKD belirlendi koşullarını ayrı değiştir.",
      "KKD seçiliyken yanlış alet koşulu neyi gösterir?",
      [
        "Alet seçimi sorunu devam eder.",
        "KKD yanlış aleti uygun hâle getirir."
      ],
      0,
      "Koruyucu donanım, iş için uygun olmayan aleti değiştirmez.",
      "Hangi yaklaşım daha tutarlıdır?",
      [
        "Yalnız koruyucu donanımla yetinmek.",
        "Uygun araç, çevre koşulları ve koruyucuyu birlikte değerlendirmek."
      ],
      1,
      "Farklı önlemler farklı nedenlere karşı çalışır. Modeldeki onaylar gerçek çalışma izni değildir."
    ]
  ],
  "r8": [
    [
      "Eşit pay, farklı risk",
      "Baş ve El bölgelerini tabloda karşılaştır; ardından modelde iki farklı bölgeyi seç.",
      "Tabloda ne ortak?",
      [
        "Her ikisi de %15 paya sahip.",
        "Her ikisi de aynı vücut bölgesidir."
      ],
      0,
      "Kitap dağılımında iki kategorinin sayısal payı eşittir.",
      "Eşit pay, her işte aynı tehlike ve koruma mı demektir?",
      [
        "Evet, koruma aynı olmalıdır.",
        "Hayır, tehlike ve gereken koruma işin özelliğine bağlıdır."
      ],
      1,
      "Aynı yüzde, aynı yaralanma mekanizması veya kişisel risk anlamına gelmez."
    ],
    [
      "Toplam ve kalan",
      "Ayak (%34) ve Göğüs (%10) satırlarını gözlemle. Kaynak tablonun toplamı %100.",
      "İki kategorinin toplam payı nedir?",
      [
        "%24",
        "%44"
      ],
      1,
      "34 + 10 = 44. Fark alınırsa 24 yüzde puan bulunur, ancak burada toplam soruluyor.",
      "Geri kalan beş kategorinin toplamı nedir?",
      [
        "%56",
        "%66"
      ],
      0,
      "100 − 44 = 56. Bu, kitaptaki dağılım için geçerlidir; kişisel kaza olasılığı değildir."
    ],
    [
      "Pay ile olasılığı ayır",
      "Kol ve Ayak kategorilerini modelde incele. Kol %3, Ayak %34 olarak gösteriliyor.",
      "Bu veriler hangi bilgiyi verir?",
      [
        "Kitabın verdiği kategorilerin dağılımdaki payını",
        "Yeni bir atölyede yarın kimin yaralanacağını"
      ],
      0,
      "Tablo bir dağılımı anlatır; yeni bir çalışma ortamının risk hesabı değildir.",
      "Kolun payı küçük diye hareketli parçalarla ilgili önlemleri kaldırabilir miyiz?",
      [
        "Evet, küçük pay koruma gerektirmez.",
        "Hayır, gerçek görevdeki tehlike ayrı değerlendirilir."
      ],
      1,
      "Koruma gereksinimi yalnız geçmişteki kategori payına bakılarak belirlenmez."
    ]
  ],
  "r9": [
    [
      "Görünüş ve koruma özelliği",
      "İş ayakkabısı ile El ve kol koruyucu maketlerini incele. Koruyucuların açıklamalarındaki farklı işlevleri oku.",
      "Hangi çıkarım geçerlidir?",
      [
        "Burun darbe koruması ve elektriksel yalıtım farklı özelliklerdir.",
        "Ayakkabının kalın görünmesi elektriksel yalıtımı kanıtlar."
      ],
      0,
      "Koruyucu görünümü, elektriksel sınıfı veya uygunluğu kanıtlamaz.",
      "Yalıtkan olarak tanımlanan donanım öğrencinin enerjili panoya müdahalesini sağlar mı?",
      [
        "Evet, tek başına yeterlidir.",
        "Hayır, donanım çalışma izni değildir."
      ],
      1,
      "Uygunluk ve güvenli çalışma koşullarının değerlendirilmesi yetkili kişilere aittir."
    ],
    [
      "Duman ve filtre",
      "Solunum koruyucu maketini incele. Açıklamada toz ve gazın aynı olmadığına dikkat et.",
      "Hangi bilgi gerekir?",
      [
        "Yalnız maskenin rengi.",
        "Kirleticinin türü ve koruyucunun uygunluğu."
      ],
      1,
      "Bir filtrenin işe uygunluğu kirleticiye ve donanımın özelliklerine bağlıdır.",
      "Uygun filtre kullanılıyorsa kaynakta emiş artık gereksiz mi?",
      [
        "Hayır, kaynakta emiş ayrı bir önlemdir.",
        "Evet, her durumda gereksizdir."
      ],
      0,
      "Kaynak kontrolü ile kişisel koruyucu farklı işlevlere sahiptir; yetkili değerlendirme gerekir."
    ],
    [
      "Statik yük ve yalıtım",
      "Gövde koruyucu maketini seç. Antistatik giysinin amacını ve koruma sınırını oku.",
      "Antistatik özellik neye yardımcı olur?",
      [
        "Statik yük kontrolüne.",
        "Her gerilimde elektrik çarpmasını önlemeye."
      ],
      0,
      "Statik yük kontrolü ile elektriksel yalıtım aynı özellik değildir.",
      "Hassas elektronik devreye uygun giysi ark korumasını da kanıtlar mı?",
      [
        "Evet, antistatik ise ark koruması vardır.",
        "Hayır, ark koruması ayrı özellik ve uygunluk gerektirir."
      ],
      1,
      "Bir koruyucunun belirli işlevi diğer koruma sınıflarını garanti etmez."
    ]
  ]
};
function validate(c){return Array.isArray(c)&&c.length===10&&[0,1,2,5,6,9].every(i=>typeof c[i]==='string'&&c[i].trim())&&[3,7].every(i=>Array.isArray(c[i])&&c[i].length===2&&c[i].every(x=>typeof x==='string'&&x.trim()))&&[4,8].every(i=>c[i]===0||c[i]===1)}
function mount(root,cases){
 if(!root||!cases?.length||!cases.every(validate))return false;
 const el=(tag,t)=>{const e=document.createElement(tag);if(t!==undefined)e.textContent=t;return e};
 const states=cases.map(()=>({stage:0,answered:false}));let index=0,stored=false,observed=null,readable=false,conflict=false;
 // Scope the record to this lesson and panel; reject progress if case text or order changed.
 const key='Elektrik_EDU:reasoning:v1:'+JSON.stringify([root.id||'',root.dataset?.lesson||'',typeof location==='undefined'?'':location.search]);
 const signature=JSON.stringify(cases);
 try{observed=localStorage.getItem(key);readable=true;const saved=observed?JSON.parse(observed):null;
  if(saved?.version===1&&saved.signature===signature&&Array.isArray(saved.states)&&saved.states.length===states.length&&saved.states.every(s=>s&&(s.stage===0||s.stage===1)&&typeof s.answered==='boolean')&&Number.isInteger(saved.index)&&saved.index>=0&&saved.index<states.length){
   saved.states.forEach((s,i)=>{states[i]={stage:s.stage,answered:s.answered}});index=saved.index;stored=true;
  }
 }catch{}
 function persist(){stored=false;if(conflict||!readable)return;try{if(localStorage.getItem(key)!==observed){conflict=true;return}const next=JSON.stringify({version:1,signature,states,index});if(next!==observed)localStorage.setItem(key,next);observed=next;stored=true}catch{readable=false}}
 const nav=el('div'),status=el('p'),title=el('h3'),observation=el('p'),question=el('p'),choices=el('div'),feedback=el('p'),evidence=el('p'),next=el('button'),retry=el('button');
 nav.className='edu-reason-nav';choices.className='edu-reason-choices';status.setAttribute('aria-live','polite');feedback.setAttribute('aria-live','polite');evidence.className='edu-reason-evidence';next.type=retry.type='button';retry.textContent='Bu vakayı yeniden düşün';
 const links=cases.map((c,i)=>{const b=el('button');b.type='button';b.onclick=()=>select(i,true);nav.append(b);return b});
 function progress(){status.textContent=states.filter(s=>s.stage===1&&s.answered).length+' / '+cases.length+' vaka tamamlandı · '+(conflict?'Başka oturumdaki kayıt korundu; bu oturum kaydedilmiyor.':stored?'yerel kayıt':'bu oturum');links.forEach((b,i)=>{const s=states[i];b.textContent=String(i+1)+' · '+cases[i][0]+(s.stage===1&&s.answered?' · Tamamlandı':s.stage===1||s.answered?' · Başlandı':'');b.setAttribute('aria-pressed',String(i===index))})}
 function select(i,remember=false){index=i;title.textContent=cases[i][0];observation.textContent=cases[i][1];if(remember)persist();render()}
 function render(){
  const c=cases[index],s=states[index],stage=s.stage;
  question.textContent=(stage===0?'1 · Gözlem: ':'2 · Sonuç: ')+c[stage===0?2:6];choices.replaceChildren();next.hidden=true;retry.hidden=true;
  evidence.textContent=stage===1||s.answered?'Gözlemden çıkan bilgi: '+c[5]:'';
  feedback.textContent=s.answered?'Evet. '+c[stage===0?5:9]:'';
  const options=c[stage===0?3:7],correct=c[stage===0?4:8];
  options.forEach((opt,i)=>{const b=el('button',opt);b.type='button';b.disabled=s.answered;b.onclick=()=>{if(states[index]!==s||s.stage!==stage||s.answered)return;if(i!==correct){feedback.textContent='Bir kez daha düşün. Gözlem ile sonucu birbirinden ayırmayı dene.';return}s.answered=true;persist();render()};choices.append(b)});
  if(s.answered){next.textContent=stage===0?'Sonucu değerlendirelim':index===cases.length-1?'İlk vakaya dön':'Sonraki vaka';next.hidden=false;retry.hidden=stage!==1}
  progress();
 }
 next.onclick=()=>{const s=states[index];if(!s.answered)return;if(s.stage===0){s.stage=1;s.answered=false;persist();render()}else select((index+1)%cases.length,true)};
 retry.onclick=()=>{const s=states[index];if(s.stage!==1||!s.answered)return;states[index]={stage:0,answered:false};persist();render()};
 root.append(nav,status,title,observation,question,choices,evidence,feedback,next,retry);select(index);return true;
}
window.EDU_REASONING={cases:CASES,mount,validate};
const root=document.getElementById('eduReasoning');if(root)mount(root,CASES[root.dataset.lesson]);
})();
