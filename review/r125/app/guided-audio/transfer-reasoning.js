'use strict';(function(){const cases={
  "r4_2": [
    [
      "İşe başlamadan önce",
      "Tezgâh düzenli, ancak öğretmen henüz kontrol etmedi. Sanal ortamın diğer koşulları uygun görünse de hazırlık tamamlanmamış.",
      "Eksik olan koşul hangisi?",
      [
        "Öğretmen denetimi ve işe özgü kontrol",
        "Tezgâhın yeniden boyanması"
      ],
      0,
      "Düzen ile öğretmen kontrolü ayrı koşullardır.",
      "Bağlantı yapmaya başlanabilir mi?",
      [
        "Evet, düzen yeterli.",
        "Hayır, güvenli hazırlık ve öğretmen kontrolü beklenir."
      ],
      1,
      "Görsel düzen, gerçek enerjisizlik veya çalışma izni sağlamaz."
    ],
    [
      "İşin ortasında değişiklik",
      "Hazırlık sırasında kablo yolu açıktı. Bir süre sonra geçişe yeni bir kablo geldi.",
      "Hangi değerlendirme yenilenmeli?",
      [
        "Önceki kontrol yeterlidir.",
        "Değişen geçiş yolu ve ilgili riskler."
      ],
      1,
      "Koşullar zamanla değişebilir.",
      "Öğrenci yeni tehlikeyi fark edince ne yapar?",
      [
        "Güvenli yerde durur ve öğretmene bildirir.",
        "Enerjisi belirsiz kabloyu kendi başına taşır."
      ],
      0,
      "Önceden alınan kontrol sonucu sonraki değişiklikleri kapsamaz."
    ],
    [
      "Güvenli kapanış",
      "Bir grup işini bitirdi; cihaz kapalı görünüyor fakat araçlar ortada.",
      "Gözlenen eksiklik nedir?",
      [
        "Araçların yerinde olmaması.",
        "Cihazın kesin olarak enerjisiz olduğunun kanıtlanması."
      ],
      0,
      "Kapalı görünen cihazın enerji durumu dış görünüşten doğrulanmaz.",
      "Sonraki grup için ne gerekir?",
      [
        "Yalnız masayı silmek.",
        "Öğretmenin güvenli kapanış kontrolü ve araçların düzenlenmesi."
      ],
      1,
      "Kapanış da çalışma düzeninin bir parçasıdır."
    ]
  ],
  "r4_3": [
    [
      "Pano kapağı ve kontrol kaydı",
      "Sanal pano kapağı kapalı; kontrol kaydı güncel değil.",
      "Hangi bilgi eksik?",
      [
        "Güncel yetkili kontrol bilgisi.",
        "Pano renginin adı."
      ],
      0,
      "Kapak fiziksel erişimi sınırlar; bakım durumunu belgelemez.",
      "Kapalı kapağı güvenli çalışma onayı sayabilir miyiz?",
      [
        "Evet.",
        "Hayır, yetkili değerlendirme gerekir."
      ],
      1,
      "Görünüm, kayıt ve çalışma izni farklı kavramlardır."
    ],
    [
      "Değişen iş ve koruyucu",
      "Öğrenci önce ölçüm, ardından mekanik bir işlem yapacak.",
      "İki işin riskleri aynı olmak zorunda mı?",
      [
        "Evet, aynı masadalar.",
        "Hayır, görev değişince tehlikeler de değişebilir."
      ],
      1,
      "Koruma seçimi görev ve tehlike ile ilişkilidir.",
      "İşe özgü risk değerlendirmesinin görevi nedir?",
      [
        "Uygun araç, yöntem ve koruma ihtiyacını belirlemeye yardımcı olmak.",
        "Yalnızca aynı koruyucuyu her işte seçmek."
      ],
      0,
      "Risk değerlendirmesi ve KKD birbirini tamamlar; gerçek uygulamada öğretmen ve yetkili değerlendirmesi gerekir."
    ],
    [
      "Belirsiz enerji göstergesi",
      "Pano üzerindeki işaret enerji kapalı diyor fakat gerçek durum doğrulanmamış.",
      "Hangi ifade doğru?",
      [
        "Bir gösterge tek başına doğrulama değildir.",
        "Kapalı işareti bütün devreyi güvenli yapar."
      ],
      0,
      "Sanal gösterge yalnız bir durum temsilidir.",
      "Öğrenci ne yapmalı?",
      [
        "Bağlantıyı kendi başına denemeli.",
        "Müdahale etmeden öğretmene bildirmeli."
      ],
      1,
      "Enerji güvenliği yetkili kişiler tarafından sağlanır."
    ]
  ],
  "r10": [
    [
      "Aynı atölye, iki ayrı kontrol",
      "Atölye vakasında göz koruyucusu seçildi ama söndürücünün önü hâlâ kapalı.",
      "Hangi eksiklik kalmıştır?",
      [
        "Acil donanıma erişim engeli.",
        "Göz koruyucusu seçilmedi."
      ],
      0,
      "Göz koruması erişim engelini kaldırmaz.",
      "Birinci birimin hangi düşüncesi burada işe yarar?",
      [
        "Bir önlem bütün riskleri ortadan kaldırır.",
        "Her önlem hedeflediği tehlikeye göre değerlendirilir."
      ],
      1,
      "Çevresel kontrol ve kişisel koruyucu farklı işlevler üstlenir."
    ],
    [
      "Bir açıklama, iki kanıt",
      "Bir cihazda arıza uyarısı vardı. Uyarı etiketi artık görünmüyor; yetkili kontrol kaydı yok.",
      "Hangi bilgiye güvenemeyiz?",
      [
        "Etiketin görünmediğine.",
        "Cihazın onarıldığı sonucuna."
      ],
      1,
      "Etiketin yokluğu onarım kanıtı değildir.",
      "Güvenli sonraki davranış hangisi?",
      [
        "Cihazı kullanmadan öğretmene bildirmek.",
        "Kısa süre deneyerek karar vermek."
      ],
      0,
      "Belirsizlik sürerken cihaz kullanılmaz."
    ],
    [
      "Puanı yorumlama",
      "Bir öğrenci çoktan seçmeli soruları doğru yaptı ama sanal vakada geçiş engelini fark etmedi.",
      "Sonuç bize ne söyler?",
      [
        "Kuramsal yanıt ile uygulamadaki gözlem farklı gelişebilir.",
        "Öğrenci gerçek atölyede her zaman güvenlidir."
      ],
      0,
      "Bilgiyi yeni koşullarda kullanmak ayrı beceridir.",
      "Ne yapması yararlı olur?",
      [
        "Yalnız puanı saklamak.",
        "İlgili güvenlik dersine dönüp farklı vakada gerekçesini açıklamak."
      ],
      1,
      "Öğrenme puanı gerçek çalışma yetkisi değildir."
    ]
  ],
  "r20": [
    [
      "Kararlılık ve doğruluk",
      "Aynı referans parçası iki kez ölçülüyor; her iki sonuç da 17,28 mm. Referans 17,08 mm.",
      "Tekrarların eşit olması neyi gösterir?",
      [
        "Bu iki okumanın aynı olduğunu.",
        "Referansa kesin olarak uyulduğunu."
      ],
      0,
      "Tekrarlanabilirlik, doğruluğun tek başına kanıtı değildir.",
      "Referansa göre sapma nedir?",
      [
        "0,20 mm.",
        "0 mm."
      ],
      0,
      "17,28 − 17,08 = 0,20 mm. Sıfır hatası gibi sistematik etkiler ayrıca incelenir."
    ],
    [
      "Çap ve alan",
      "Aynı örnek çıplak tel çapı 0,50 mm; kaplamalı dış çap 0,56 mm.",
      "Bakır iletkenin ideal daire alanını hangi çap belirler?",
      [
        "Kaplamalı dış çap.",
        "Çıplak bakır çapı."
      ],
      1,
      "Kaplama dış geometrinin parçasıdır, bakır alanının değil.",
      "0,56/0,50 çap oranı 1,12. Dış daire alanı oranı nedir?",
      [
        "1,2544.",
        "1,12."
      ],
      0,
      "Alan çapın karesiyle değişir. Bu hesap akım taşıma kapasitesi seçimi değildir."
    ],
    [
      "Büyüklükleri ayır",
      "Aynı motor için devir, ses basınç düzeyi ve sıcaklık kaydedildi.",
      "Bu üç değeri neden ayrı tutarız?",
      [
        "Farklı fiziksel büyüklükleri ölçerler.",
        "Hepsi aynı büyüklüğün farklı adlarıdır."
      ],
      0,
      "RPM, dB ve °C farklı anlam taşır.",
      "Üç değerin birlikte değişmesi arızanın nedenini tek başına ispatlar mı?",
      [
        "Evet, kesin teşhistir.",
        "Hayır, koşullar ve başka kanıtlar gerekir."
      ],
      1,
      "Ölçümler teşhise ipucu verir; tek başına neden veya güvenlik kabulü değildir."
    ]
  ]
};window.EDU_TRANSFER_CASES=cases;const root=document.getElementById('eduTransfer');if(!root)return;const id=root.dataset.lesson==='r4'?'r4_'+(new URLSearchParams(location.search).get('lesson')||'1'):root.dataset.lesson;const set=cases[id];if(set&&window.EDU_REASONING.mount(root,set))root.hidden=false;})();
