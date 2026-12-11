window.EDU_PCB=[
  {
    "key": "solderapp",
    "id": "edu9-tee-u8-app1",
    "order": [
      8,
      1
    ],
    "orderText": "8.1",
    "title": "Uygulama: lehimleme ve lehim sökme",
    "pages": [
      282,
      284
    ],
    "goal": "Kablo, tel küpü, delikli plaket ve lehim sökme görevlerini ayırmak",
    "bridge": "Lehimleme ve elektronik bileşen bilgilerini bakır yolların güvenli sanal tasarımına bağlayalım.",
    "sections": [
      [
        "Kavram",
        "Kablo ucunun kalaylanması, iki çok telli ucun birleştirilmesi, 12 kenarlı tel küpü ve delikli plakete eleman montajı farklı mekanik görevlerdir. Tel küpünde sekiz köşe ve on iki kenar vardır; elektriksel süreklilik geometrik düzgünlüğü tek başına kanıtlamaz."
      ],
      [
        "Neden ve hesap",
        "Kitaptaki 8 cm kenarlı küp için ideal toplam tel boyu 12 × 8 = 96 cm; kesim ve bağlantı payı ayrıca düşünülür. Çok telli kabloda lehimin izolasyon altına fazla ilerlemesi esnekliği azaltabilir."
      ],
      [
        "Deney",
        "Görev seçerek maketi incele. Sıralı hazırlık, bağlantı, soğuma ve kontrol kararlarını tamamla. Pompa ve fitil sökme görevlerinde bileşeni serbestleşmeden kaldırma. S281 neden-sonuç alıştırması için ekipman, insan, malzeme, yöntem, çevre ve diğer başlıklara örnek yaz."
      ],
      [
        "Güvenlik ve sınır",
        "Yalnız sanal düşük gerilim ve sayısal üretim modeli. Gerçek kimyasal işlem, UV, sıcak alet, CNC ve delme işlemleri yetkili gözetim ve uygun risk kontrolü gerektirir. Fiziksel üretim tarifi veya onayı değildir."
      ]
    ],
    "cues": [
      "Kablo ucunun kalaylanması, iki çok telli ucun birleştirilmesi, 12 kenarlı tel küpü ve delikli plakete eleman montajı farklı mekanik görevlerdir. Tel küpünde sekiz köşe ve on iki kenar vardır; elektriksel süreklilik geometrik düzgünlüğü tek başına kanıtlamaz.",
      "Kitaptaki 8 cm kenarlı küp için ideal toplam tel boyu 12 × 8 = 96 cm; kesim ve bağlantı payı ayrıca düşünülür. Çok telli kabloda lehimin izolasyon altına fazla ilerlemesi esnekliği azaltabilir.",
      "Görev seçerek maketi incele. Sıralı hazırlık, bağlantı, soğuma ve kontrol kararlarını tamamla. Pompa ve fitil sökme görevlerinde bileşeni serbestleşmeden kaldırma. S281 neden-sonuç alıştırması için ekipman, insan, malzeme, yöntem, çevre ve diğer başlıklara örnek yaz."
    ],
    "questions": [
      [
        "Küpün kaç kenarı vardır?",
        [
          "8",
          "12",
          "6"
        ],
        1,
        "Kitaptaki 8 cm kenarlı küp için ideal toplam tel boyu 12 × 8 = 96 cm; kesim ve bağlantı payı ayrıca düşünülür. Çok telli kabloda lehimin izolasyon altına fazla ilerlemesi esnekliği azaltabilir."
      ],
      [
        "Bakır yolların kontrolünde farklı ağlar birleşmişse?",
        [
          "Kısa devre olasılığı vardır",
          "Her zaman normaldir",
          "Sadece renk değişir"
        ],
        0,
        "Ayrı ağların iletken bağlantısı bir hata olabilir."
      ],
      [
        "Sanal sonuç gerçek kart kabulü müdür?",
        [
          "Hayır",
          "Evet",
          "Yalnız 12 V ise evet"
        ],
        0,
        "Gerçek kart, pinout, ölçü ve güvenlik ayrı doğrulanır."
      ]
    ],
    "note": "Tahminlerini, ölçüm sonuçlarını ve neden-sonuç açıklamanı yaz."
  },
  {
    "key": "pattern",
    "id": "edu9-tee-8-2",
    "order": [
      8,
      2
    ],
    "orderText": "8.2",
    "title": "Baskı devre paterni oluşturma işlemleri",
    "pages": [
      285,
      286
    ],
    "goal": "Şema, pad, bakır yol ve ayna görünümünün ilişkisini açıklamak",
    "bridge": "Lehimleme ve elektronik bileşen bilgilerini bakır yolların güvenli sanal tasarımına bağlayalım.",
    "sections": [
      [
        "Kavram",
        "Şema elektriksel ilişkileri, PCB paterni bu ilişkilerin fiziksel yerini gösterir. Aynı elektriksel düğüme ait padler bağlanmalı, farklı düğümler birbirinden yalıtılmalıdır. Pad bacağın bağlandığı bakır alandır."
      ],
      [
        "Neden ve hesap",
        "Üst görünümden alt bakır yüzüne geçerken x koordinatı kart genişliğine göre yansıtılır; iki yansıtma özgün yerleşime döner. Yol genişliği, bakır kalınlığı, akım ve izin verilen sıcaklık artışı birlikte değerlendirilir. Kitap örnek ölçüleri genel üretim kuralı değildir."
      ],
      [
        "Deney",
        "Izgarada üç örnek ağın bakır yollarını düzenle. Açık yol ve yanlış ağ birleşimini kontrol et. Üst ve bakır yüz görünümünü değiştir; pad kimliklerinin yer değiştirmediğini gözle."
      ],
      [
        "Güvenlik ve sınır",
        "Yalnız sanal düşük gerilim ve sayısal üretim modeli. Gerçek kimyasal işlem, UV, sıcak alet, CNC ve delme işlemleri yetkili gözetim ve uygun risk kontrolü gerektirir. Fiziksel üretim tarifi veya onayı değildir."
      ]
    ],
    "cues": [
      "Şema elektriksel ilişkileri, PCB paterni bu ilişkilerin fiziksel yerini gösterir. Aynı elektriksel düğüme ait padler bağlanmalı, farklı düğümler birbirinden yalıtılmalıdır. Pad bacağın bağlandığı bakır alandır.",
      "Üst görünümden alt bakır yüzüne geçerken x koordinatı kart genişliğine göre yansıtılır; iki yansıtma özgün yerleşime döner. Yol genişliği, bakır kalınlığı, akım ve izin verilen sıcaklık artışı birlikte değerlendirilir. Kitap örnek ölçüleri genel üretim kuralı değildir.",
      "Izgarada üç örnek ağın bakır yollarını düzenle. Açık yol ve yanlış ağ birleşimini kontrol et. Üst ve bakır yüz görünümünü değiştir; pad kimliklerinin yer değiştirmediğini gözle."
    ],
    "questions": [
      [
        "Ayna görünümü elektriksel ağ kimliğini değiştirir mi?",
        [
          "Evet",
          "Hayır",
          "Her zaman kısa devre yapar"
        ],
        1,
        "Üst görünümden alt bakır yüzüne geçerken x koordinatı kart genişliğine göre yansıtılır; iki yansıtma özgün yerleşime döner. Yol genişliği, bakır kalınlığı, akım ve izin verilen sıcaklık artışı birlikte değerlendirilir. Kitap örnek ölçüleri genel üretim kuralı değildir."
      ],
      [
        "Bakır yolların kontrolünde farklı ağlar birleşmişse?",
        [
          "Kısa devre olasılığı vardır",
          "Her zaman normaldir",
          "Sadece renk değişir"
        ],
        0,
        "Ayrı ağların iletken bağlantısı bir hata olabilir."
      ],
      [
        "Sanal sonuç gerçek kart kabulü müdür?",
        [
          "Hayır",
          "Evet",
          "Yalnız 12 V ise evet"
        ],
        0,
        "Gerçek kart, pinout, ölçü ve güvenlik ayrı doğrulanır."
      ]
    ],
    "note": "Tahminlerini, ölçüm sonuçlarını ve neden-sonuç açıklamanı yaz."
  },
  {
    "key": "board",
    "id": "edu9-tee-8-3",
    "order": [
      8,
      3
    ],
    "orderText": "8.3",
    "title": "Baskı devre plaketi çıkarma işlemleri",
    "pages": [
      287,
      287
    ],
    "goal": "Bakır kaplı yalıtkan tabanın işlevini anlamak",
    "bridge": "Lehimleme ve elektronik bileşen bilgilerini bakır yolların güvenli sanal tasarımına bağlayalım.",
    "sections": [
      [
        "Kavram",
        "Bakır iletken yolları oluşturur, yalıtkan taban yolları mekanik olarak taşır ve ayrı tutar. Delikli pertinaks ve bakır kaplı laminat aynı üretim yöntemi değildir."
      ],
      [
        "Neden ve hesap",
        "Örnek 35 µm bakır kalınlığı 0,035 mm'dir. Bir yolun direnci yaklaşık ρL/A bağıntısıyla artan uzunlukta artar, genişlik ve kalınlık arttıkça azalır. Bu bir ısıl yeterlilik onayı değildir."
      ],
      [
        "Deney",
        "Ham plaket, koruyucu desen ve işlenmiş yol görünümünü karşılaştır. Sayısal maskede korunmuş hücreleri ve ayrılan bakır alanı gözle."
      ],
      [
        "Güvenlik ve sınır",
        "Yalnız sanal düşük gerilim ve sayısal üretim modeli. Gerçek kimyasal işlem, UV, sıcak alet, CNC ve delme işlemleri yetkili gözetim ve uygun risk kontrolü gerektirir. Fiziksel üretim tarifi veya onayı değildir."
      ]
    ],
    "cues": [
      "Bakır iletken yolları oluşturur, yalıtkan taban yolları mekanik olarak taşır ve ayrı tutar. Delikli pertinaks ve bakır kaplı laminat aynı üretim yöntemi değildir.",
      "Örnek 35 µm bakır kalınlığı 0,035 mm'dir. Bir yolun direnci yaklaşık ρL/A bağıntısıyla artan uzunlukta artar, genişlik ve kalınlık arttıkça azalır. Bu bir ısıl yeterlilik onayı değildir.",
      "Ham plaket, koruyucu desen ve işlenmiş yol görünümünü karşılaştır. Sayısal maskede korunmuş hücreleri ve ayrılan bakır alanı gözle."
    ],
    "questions": [
      [
        "Bakırın görevi?",
        [
          "Elektriksel bağlantı",
          "Yalıtım",
          "Yalnız dekorasyon"
        ],
        0,
        "Örnek 35 µm bakır kalınlığı 0,035 mm'dir. Bir yolun direnci yaklaşık ρL/A bağıntısıyla artan uzunlukta artar, genişlik ve kalınlık arttıkça azalır. Bu bir ısıl yeterlilik onayı değildir."
      ],
      [
        "Bakır yolların kontrolünde farklı ağlar birleşmişse?",
        [
          "Kısa devre olasılığı vardır",
          "Her zaman normaldir",
          "Sadece renk değişir"
        ],
        0,
        "Ayrı ağların iletken bağlantısı bir hata olabilir."
      ],
      [
        "Sanal sonuç gerçek kart kabulü müdür?",
        [
          "Hayır",
          "Evet",
          "Yalnız 12 V ise evet"
        ],
        0,
        "Gerçek kart, pinout, ölçü ve güvenlik ayrı doğrulanır."
      ]
    ],
    "note": "Tahminlerini, ölçüm sonuçlarını ve neden-sonuç açıklamanı yaz."
  },
  {
    "key": "transfer",
    "id": "edu9-tee-8-3-1",
    "order": [
      8,
      3,
      1
    ],
    "orderText": "8.3.1",
    "title": "Patern aktarma yöntemleri",
    "pages": [
      287,
      287
    ],
    "goal": "Kalem, toner, fotorezist ve CNC yöntemlerini karşılaştırmak",
    "bridge": "Lehimleme ve elektronik bileşen bilgilerini bakır yolların güvenli sanal tasarımına bağlayalım.",
    "sections": [
      [
        "Kavram",
        "Kalem ve toner seçili bakırı korumaya yardımcı olan desenler oluşturur. Fotografik yöntemde ışığa duyarlı katman kullanılır. CNC ise bakırı mekanik olarak ayırır; aynı kimyasal aşındırma sürecini kullanmaz."
      ],
      [
        "Neden ve hesap",
        "Desenin çözünürlüğü, aktarım kusuru, takım çapı ve yön hataları üretilebilirliği sınırlar. Fotorezistin pozitif ya da negatif oluşu maskenin anlamını değiştirir; tek yöntem bütün kartlara uygulanmaz."
      ],
      [
        "Deney",
        "Yöntem seçip sanal aktarım kusurunu aç. Korunması gereken yolun kesilmesiyle veya komşu ağın birleşmesiyle ortaya çıkan farkı ölç."
      ],
      [
        "Güvenlik ve sınır",
        "Yalnız sanal düşük gerilim ve sayısal üretim modeli. Gerçek kimyasal işlem, UV, sıcak alet, CNC ve delme işlemleri yetkili gözetim ve uygun risk kontrolü gerektirir. Fiziksel üretim tarifi veya onayı değildir."
      ]
    ],
    "cues": [
      "Kalem ve toner seçili bakırı korumaya yardımcı olan desenler oluşturur. Fotografik yöntemde ışığa duyarlı katman kullanılır. CNC ise bakırı mekanik olarak ayırır; aynı kimyasal aşındırma sürecini kullanmaz.",
      "Desenin çözünürlüğü, aktarım kusuru, takım çapı ve yön hataları üretilebilirliği sınırlar. Fotorezistin pozitif ya da negatif oluşu maskenin anlamını değiştirir; tek yöntem bütün kartlara uygulanmaz.",
      "Yöntem seçip sanal aktarım kusurunu aç. Korunması gereken yolun kesilmesiyle veya komşu ağın birleşmesiyle ortaya çıkan farkı ölç."
    ],
    "questions": [
      [
        "CNC'nin diğer yöntemlerden önemli farkı?",
        [
          "Mekanik ayırma",
          "Her zaman asit kullanma",
          "Padleri gereksiz kılma"
        ],
        0,
        "Desenin çözünürlüğü, aktarım kusuru, takım çapı ve yön hataları üretilebilirliği sınırlar. Fotorezistin pozitif ya da negatif oluşu maskenin anlamını değiştirir; tek yöntem bütün kartlara uygulanmaz."
      ],
      [
        "Bakır yolların kontrolünde farklı ağlar birleşmişse?",
        [
          "Kısa devre olasılığı vardır",
          "Her zaman normaldir",
          "Sadece renk değişir"
        ],
        0,
        "Ayrı ağların iletken bağlantısı bir hata olabilir."
      ],
      [
        "Sanal sonuç gerçek kart kabulü müdür?",
        [
          "Hayır",
          "Evet",
          "Yalnız 12 V ise evet"
        ],
        0,
        "Gerçek kart, pinout, ölçü ve güvenlik ayrı doğrulanır."
      ]
    ],
    "note": "Tahminlerini, ölçüm sonuçlarını ve neden-sonuç açıklamanı yaz."
  },
  {
    "key": "etch",
    "id": "edu9-tee-8-3-2",
    "order": [
      8,
      3,
      2
    ],
    "orderText": "8.3.2",
    "title": "Asit banyosu ve PCB kartın hazırlanması",
    "pages": [
      288,
      288
    ],
    "goal": "Seçici bakır uzaklaştırmayı ve kimyasal riskleri kavramak",
    "bridge": "Lehimleme ve elektronik bileşen bilgilerini bakır yolların güvenli sanal tasarımına bağlayalım.",
    "sections": [
      [
        "Kavram",
        "Kimyasal aşındırma, desenle korunmayan bakırı uzaklaştırır. Koruyucu katmandaki kopukluk açık devreye, istenmeyen koruma ise köprüye yol açabilir. Gerçek kimyasallar aşındırıcı ve tehlikeli gaz oluşturabilecek maddelerdir."
      ],
      [
        "Neden ve hesap",
        "Burada reaksiyon, karışım, süre veya sıcaklık tarifi yoktur. Yalnız sayısal maske üzerinden korunmuş ve kaldırılmış bakır alanı karşılaştırılır. Gerçek uygulama kurumun risk değerlendirmesi, güvenlik bilgi formları ve yetkili laboratuvar prosedürüne bağlıdır."
      ],
      [
        "Deney",
        "Sanal ham plaket üzerinde maske ve sonuç görünümünü seç. Açık yol ve köprü senaryosunu incele. Kimyasal atığın kanalizasyona dökülmemesi gerektiğini açıklayarak not al."
      ],
      [
        "Güvenlik ve sınır",
        "Yalnız sanal düşük gerilim ve sayısal üretim modeli. Gerçek kimyasal işlem, UV, sıcak alet, CNC ve delme işlemleri yetkili gözetim ve uygun risk kontrolü gerektirir. Fiziksel üretim tarifi veya onayı değildir."
      ]
    ],
    "cues": [
      "Kimyasal aşındırma, desenle korunmayan bakırı uzaklaştırır. Koruyucu katmandaki kopukluk açık devreye, istenmeyen koruma ise köprüye yol açabilir. Gerçek kimyasallar aşındırıcı ve tehlikeli gaz oluşturabilecek maddelerdir.",
      "Burada reaksiyon, karışım, süre veya sıcaklık tarifi yoktur. Yalnız sayısal maske üzerinden korunmuş ve kaldırılmış bakır alanı karşılaştırılır. Gerçek uygulama kurumun risk değerlendirmesi, güvenlik bilgi formları ve yetkili laboratuvar prosedürüne bağlıdır.",
      "Sanal ham plaket üzerinde maske ve sonuç görünümünü seç. Açık yol ve köprü senaryosunu incele. Kimyasal atığın kanalizasyona dökülmemesi gerektiğini açıklayarak not al."
    ],
    "questions": [
      [
        "Bu eğitimde kimyasal işlem nasıl yapılır?",
        [
          "Gerçek karışım hazırlayarak",
          "Yalnız sayısal modelle",
          "Evde deneyerek"
        ],
        1,
        "Burada reaksiyon, karışım, süre veya sıcaklık tarifi yoktur. Yalnız sayısal maske üzerinden korunmuş ve kaldırılmış bakır alanı karşılaştırılır. Gerçek uygulama kurumun risk değerlendirmesi, güvenlik bilgi formları ve yetkili laboratuvar prosedürüne bağlıdır."
      ],
      [
        "Bakır yolların kontrolünde farklı ağlar birleşmişse?",
        [
          "Kısa devre olasılığı vardır",
          "Her zaman normaldir",
          "Sadece renk değişir"
        ],
        0,
        "Ayrı ağların iletken bağlantısı bir hata olabilir."
      ],
      [
        "Sanal sonuç gerçek kart kabulü müdür?",
        [
          "Hayır",
          "Evet",
          "Yalnız 12 V ise evet"
        ],
        0,
        "Gerçek kart, pinout, ölçü ve güvenlik ayrı doğrulanır."
      ]
    ],
    "note": "Tahminlerini, ölçüm sonuçlarını ve neden-sonuç açıklamanı yaz."
  },
  {
    "key": "assembly",
    "id": "edu9-tee-8-4",
    "order": [
      8,
      4
    ],
    "orderText": "8.4",
    "title": "Baskı devre uygulamaları",
    "pages": [
      288,
      288
    ],
    "goal": "Montajdan önce ağ ve polarite kontrolünü yapmak",
    "bridge": "Lehimleme ve elektronik bileşen bilgilerini bakır yolların güvenli sanal tasarımına bağlayalım.",
    "sections": [
      [
        "Kavram",
        "Delikler, padler, yerleşim ve lehim bağlantıları birbiriyle uyumlu olmalıdır. Enerji verilmeden önce açık yollar, kısa devreler, bileşen yönü ve besleme bağlantıları kontrol edilir. Gerçek pin dizilimi parça veri sayfasından öğrenilir."
      ],
      [
        "Neden ve hesap",
        "Süreklilik ölçümü enerjisiz kartta ağların birleşmesini sınar. Yarı iletkenli dolu kartta ölçüm yönü ve paralel yollar sonucu etkileyebilir. Bu örnekte yalnız çıplak kart ağ grafiği doğrulanır."
      ],
      [
        "Deney",
        "Izgarada ağları tamamla, montaj ve polarite onaylarını seç. Açık veya kısa devre varsa sanal enerji engellenir."
      ],
      [
        "Güvenlik ve sınır",
        "Yalnız sanal düşük gerilim ve sayısal üretim modeli. Gerçek kimyasal işlem, UV, sıcak alet, CNC ve delme işlemleri yetkili gözetim ve uygun risk kontrolü gerektirir. Fiziksel üretim tarifi veya onayı değildir."
      ]
    ],
    "cues": [
      "Delikler, padler, yerleşim ve lehim bağlantıları birbiriyle uyumlu olmalıdır. Enerji verilmeden önce açık yollar, kısa devreler, bileşen yönü ve besleme bağlantıları kontrol edilir. Gerçek pin dizilimi parça veri sayfasından öğrenilir.",
      "Süreklilik ölçümü enerjisiz kartta ağların birleşmesini sınar. Yarı iletkenli dolu kartta ölçüm yönü ve paralel yollar sonucu etkileyebilir. Bu örnekte yalnız çıplak kart ağ grafiği doğrulanır.",
      "Izgarada ağları tamamla, montaj ve polarite onaylarını seç. Açık veya kısa devre varsa sanal enerji engellenir."
    ],
    "questions": [
      [
        "Çıplak PCB sürekliliği neyi kanıtlamaz?",
        [
          "Bakır bağlantısını",
          "Gerçek eleman pinout ve termal uygunluğunu",
          "Açık yol ihtimalini"
        ],
        1,
        "Süreklilik ölçümü enerjisiz kartta ağların birleşmesini sınar. Yarı iletkenli dolu kartta ölçüm yönü ve paralel yollar sonucu etkileyebilir. Bu örnekte yalnız çıplak kart ağ grafiği doğrulanır."
      ],
      [
        "Bakır yolların kontrolünde farklı ağlar birleşmişse?",
        [
          "Kısa devre olasılığı vardır",
          "Her zaman normaldir",
          "Sadece renk değişir"
        ],
        0,
        "Ayrı ağların iletken bağlantısı bir hata olabilir."
      ],
      [
        "Sanal sonuç gerçek kart kabulü müdür?",
        [
          "Hayır",
          "Evet",
          "Yalnız 12 V ise evet"
        ],
        0,
        "Gerçek kart, pinout, ölçü ve güvenlik ayrı doğrulanır."
      ]
    ],
    "note": "Tahminlerini, ölçüm sonuçlarını ve neden-sonuç açıklamanı yaz."
  },
  {
    "key": "ldr",
    "id": "edu9-tee-u8-app2",
    "order": [
      8,
      2
    ],
    "orderText": "8.2",
    "title": "Uygulama: LDR devresi",
    "pages": [
      289,
      291
    ],
    "goal": "Karanlıkta LED yakan bir örnek PCB devresini yorumlamak",
    "bridge": "Lehimleme ve elektronik bileşen bilgilerini bakır yolların güvenli sanal tasarımına bağlayalım.",
    "sections": [
      [
        "Kavram",
        "LDR ışık azaldıkça direnci artan bir algılayıcıdır. 68 kΩ üst direnç ve LDR alt dirençten oluşan gerilim bölücü NPN beyzini besleyen özgün örnektir. Kitap 12 V, BD139, 68 kΩ ve 1 kΩ LED direnci kullanır; kaynak şeması görüntülenemedi."
      ],
      [
        "Neden ve hesap",
        "BJT için örnek VBE=0,7 V, β=100 ve VCEsat=0,2 V alınır. Beyz bölücüsünün Thevenin eşdeğeriyle akım hesaplanır; LED akımı yaklaşık (12−2−0,2)/1000=9,8 mA üst değeriyle sınırlıdır. LDR direnci ışık şiddeti kalibrasyonu değildir."
      ],
      [
        "Deney",
        "Ağ kontrolünü tamamlayıp sanal enerji ver. 1/10/100 kΩ LDR seçerek LED akımını gözle. Karanlık seçiminin neden beyz gerilimini yükselttiğini açıkla."
      ],
      [
        "Güvenlik ve sınır",
        "Yalnız sanal düşük gerilim ve sayısal üretim modeli. Gerçek kimyasal işlem, UV, sıcak alet, CNC ve delme işlemleri yetkili gözetim ve uygun risk kontrolü gerektirir. Fiziksel üretim tarifi veya onayı değildir."
      ]
    ],
    "cues": [
      "LDR ışık azaldıkça direnci artan bir algılayıcıdır. 68 kΩ üst direnç ve LDR alt dirençten oluşan gerilim bölücü NPN beyzini besleyen özgün örnektir. Kitap 12 V, BD139, 68 kΩ ve 1 kΩ LED direnci kullanır; kaynak şeması görüntülenemedi.",
      "BJT için örnek VBE=0,7 V, β=100 ve VCEsat=0,2 V alınır. Beyz bölücüsünün Thevenin eşdeğeriyle akım hesaplanır; LED akımı yaklaşık (12−2−0,2)/1000=9,8 mA üst değeriyle sınırlıdır. LDR direnci ışık şiddeti kalibrasyonu değildir.",
      "Ağ kontrolünü tamamlayıp sanal enerji ver. 1/10/100 kΩ LDR seçerek LED akımını gözle. Karanlık seçiminin neden beyz gerilimini yükselttiğini açıkla."
    ],
    "questions": [
      [
        "Bu özgün bağlantıda LDR direnci artınca ne beklenir?",
        [
          "Beyz sürüşü artar",
          "Besleme yön değiştirir",
          "Kondansatör kapasitesi değişir"
        ],
        0,
        "BJT için örnek VBE=0,7 V, β=100 ve VCEsat=0,2 V alınır. Beyz bölücüsünün Thevenin eşdeğeriyle akım hesaplanır; LED akımı yaklaşık (12−2−0,2)/1000=9,8 mA üst değeriyle sınırlıdır. LDR direnci ışık şiddeti kalibrasyonu değildir."
      ],
      [
        "Bakır yolların kontrolünde farklı ağlar birleşmişse?",
        [
          "Kısa devre olasılığı vardır",
          "Her zaman normaldir",
          "Sadece renk değişir"
        ],
        0,
        "Ayrı ağların iletken bağlantısı bir hata olabilir."
      ],
      [
        "Sanal sonuç gerçek kart kabulü müdür?",
        [
          "Hayır",
          "Evet",
          "Yalnız 12 V ise evet"
        ],
        0,
        "Gerçek kart, pinout, ölçü ve güvenlik ayrı doğrulanır."
      ]
    ],
    "note": "Tahminlerini, ölçüm sonuçlarını ve neden-sonuç açıklamanı yaz."
  },
  {
    "key": "flip",
    "id": "edu9-tee-u8-app3",
    "order": [
      8,
      3
    ],
    "orderText": "8.3",
    "title": "Uygulama: flip flop devresi",
    "pages": [
      292,
      294
    ],
    "goal": "İki LED'in sırayla yanmasını RC zamanlamasıyla ilişkilendirmek",
    "bridge": "Lehimleme ve elektronik bileşen bilgilerini bakır yolların güvenli sanal tasarımına bağlayalım.",
    "sections": [
      [
        "Kavram",
        "İki transistörlü kararsız multivibratörde bir taraf iletimdeyken diğer taraf kesimdedir. Kondansatörlerin şarjı ile durum değişir. Kitap iki BD139, iki 220 µF, iki 10 kΩ ve iki 1 kΩ direnç kullanır."
      ],
      [
        "Neden ve hesap",
        "Yaklaşık yarım süre t=0,693RC; 10 kΩ × 220 µF = 2,2 s, yarım süre 1,525 s, toplam yaklaşık 3,05 s. Model ideal sırayla yanmayı gösterir; başlangıç, doyum, ters VBE ve gerçek devre toleransları çözülmez."
      ],
      [
        "Deney",
        "Ağ kontrolü ve sanal besleme sonrası zaman adımıyla LED durumlarını incele. R veya C değiştirilince periyodun nasıl değiştiğini tahmin et."
      ],
      [
        "Güvenlik ve sınır",
        "Yalnız sanal düşük gerilim ve sayısal üretim modeli. Gerçek kimyasal işlem, UV, sıcak alet, CNC ve delme işlemleri yetkili gözetim ve uygun risk kontrolü gerektirir. Fiziksel üretim tarifi veya onayı değildir."
      ]
    ],
    "cues": [
      "İki transistörlü kararsız multivibratörde bir taraf iletimdeyken diğer taraf kesimdedir. Kondansatörlerin şarjı ile durum değişir. Kitap iki BD139, iki 220 µF, iki 10 kΩ ve iki 1 kΩ direnç kullanır.",
      "Yaklaşık yarım süre t=0,693RC; 10 kΩ × 220 µF = 2,2 s, yarım süre 1,525 s, toplam yaklaşık 3,05 s. Model ideal sırayla yanmayı gösterir; başlangıç, doyum, ters VBE ve gerçek devre toleransları çözülmez.",
      "Ağ kontrolü ve sanal besleme sonrası zaman adımıyla LED durumlarını incele. R veya C değiştirilince periyodun nasıl değiştiğini tahmin et."
    ],
    "questions": [
      [
        "Kapasite iki katına çıkarsa yaklaşık periyot?",
        [
          "Yarıya iner",
          "İki katına çıkar",
          "Değişmez"
        ],
        1,
        "Yaklaşık yarım süre t=0,693RC; 10 kΩ × 220 µF = 2,2 s, yarım süre 1,525 s, toplam yaklaşık 3,05 s. Model ideal sırayla yanmayı gösterir; başlangıç, doyum, ters VBE ve gerçek devre toleransları çözülmez."
      ],
      [
        "Bakır yolların kontrolünde farklı ağlar birleşmişse?",
        [
          "Kısa devre olasılığı vardır",
          "Her zaman normaldir",
          "Sadece renk değişir"
        ],
        0,
        "Ayrı ağların iletken bağlantısı bir hata olabilir."
      ],
      [
        "Sanal sonuç gerçek kart kabulü müdür?",
        [
          "Hayır",
          "Evet",
          "Yalnız 12 V ise evet"
        ],
        0,
        "Gerçek kart, pinout, ölçü ve güvenlik ayrı doğrulanır."
      ]
    ],
    "note": "Tahminlerini, ölçüm sonuçlarını ve neden-sonuç açıklamanı yaz."
  }
];
