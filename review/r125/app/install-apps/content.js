window.EDU_INSTALL_APPS=[
  {
    "key": "splice",
    "id": "edu9-tee-u5-app2",
    "orderText": "Uygulama 5.2",
    "title": "Çeşitli iletken ekleri",
    "pages": [
      123,
      125
    ],
    "goal": "Düz ek, çift düz ek, T ve çift T ek aynı potansiyeldeki iletkenler arasındaki bağlantı topolojilerini öğretir. Ayrı damarlar birbirine temas etmemelidir.",
    "bridge": "Önceki iletken ve bağlantı dersindeki bilgileri yeni bir sanal incelemeyle kullan.",
    "sections": [
      [
        "Temel yapı",
        "Düz ek, çift düz ek, T ve çift T ek aynı potansiyeldeki iletkenler arasındaki bağlantı topolojilerini öğretir. Ayrı damarlar birbirine temas etmemelidir."
      ],
      [
        "Bağlantı ilişkisi",
        "Ekler, uygun mekanik dayanım ve elektriksel süreklilik gerektirir. Gevşeklik temas direncini artırabilir; I²R kaybı oluşur."
      ],
      [
        "Sanal inceleme",
        "Sanal modelde iki veya dört iletken yolunun sürekliliğini ve izolasyon ayrımını incele. Kopuk yol ile damarlar arası temas farklı arızalardır."
      ],
      [
        "Güvenlik ve sınırlar",
        "Bu inceleme çıplak sarma ekinin sabit tesisatta kullanılmasına onay vermez. Gerçek bağlantı uygun onaylı eleman ve öğretmen gözetimi gerektirir."
      ]
    ],
    "cues": [
      "Düz ek aynı hattın devamı, T bağlantısı bir dal oluşturur.",
      "Bir damarın kendi içinde sürekliliği gerekir; ayrı damarların birbirine bağlanması istenmez."
    ],
    "questions": [
      [
        "T bağlantısının amacı?",
        [
          "Dal almak",
          "Gerilim üretmek"
        ],
        0,
        "Ana yola yeni dal ekler."
      ],
      [
        "Ayrı iki damarın teması?",
        [
          "Normal",
          "Arıza olabilir"
        ],
        1,
        "İstenmeyen kısa devre yolu oluşabilir."
      ],
      [
        "Gevşek bağlantı neyi artırabilir?",
        [
          "Temas direncini",
          "Frekansı"
        ],
        0,
        "I²R kaybı artabilir."
      ],
      [
        "Süreklilik testi tek başına tesisat onayı mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Yalıtım ve diğer şartlar da doğrulanır."
      ]
    ],
    "note": "Kopukluk ve damarlar arası temas farkını açıkla.",
    "variants": [
      "Düz",
      "Çift düz",
      "T",
      "Çift T"
    ],
    "order": 2
  },
  {
    "key": "terminal",
    "id": "edu9-tee-u5-app3",
    "orderText": "Uygulama 5.3",
    "title": "Yüksük, kablo pabucu ve klemens bağlantıları",
    "pages": [
      126,
      128
    ],
    "goal": "Çok telli iletkenin uygun yüksükle hazırlanması, tellerin düzenli biçimde sonlandırılmasını sağlar. Yüksük her terminal için zorunlu veya uygun değildir.",
    "bridge": "Önceki iletken ve bağlantı dersindeki bilgileri yeni bir sanal incelemeyle kullan.",
    "sections": [
      [
        "Temel yapı",
        "Çok telli iletkenin uygun yüksükle hazırlanması, tellerin düzenli biçimde sonlandırılmasını sağlar. Yüksük her terminal için zorunlu veya uygun değildir."
      ],
      [
        "Bağlantı ilişkisi",
        "Pabuç, iletken ile bağlantı noktası arasında uygun bir mekanik ve elektriksel arayüz oluşturur. Boyut, kalıp ve iletken sınıfı uyumlu olmalıdır."
      ],
      [
        "Sanal inceleme",
        "Vidalı ve DIN raylı klemensler bağlantı noktalarını düzenler. Klemensin gövde ölçüsü, iletken giriş yönü ve sıkma torku üreticiye bağlıdır."
      ],
      [
        "Güvenlik ve sınırlar",
        "Sanal incelemede gevşek, kopuk ve istenmeyen temas durumlarını karşılaştır. Temas kaybı hesaplanır; gerçek krimp çekme dayanımı veya sıcaklık hesabı yapılmaz."
      ]
    ],
    "cues": [
      "Pabuç ve yüksük aynı görev için her zaman birbirinin yerine kullanılamaz.",
      "Bir terminalin içine oturan tel ile dışarıda kalan tel aynı şey değildir. Gerçekte üreticinin bağlantı şartları kontrol edilir."
    ],
    "questions": [
      [
        "Yüksük ne işe yarar?",
        [
          "Uygun çok telli ucu düzenler",
          "Gerilim yükseltir"
        ],
        0,
        "Tel sonlandırma elemanıdır."
      ],
      [
        "Krimp kalıbı?",
        [
          "Her terminal için aynı",
          "Terminale uygun olmalı"
        ],
        1,
        "Üretici sistemi ile eşleşmelidir."
      ],
      [
        "2 A, 0,1 Ω temas kaybı?",
        [
          "0,4 W",
          "0,2 W"
        ],
        0,
        "P=I²R."
      ],
      [
        "DIN rayı neyi kanıtlar?",
        [
          "Her klemens aynı akımı taşır",
          "Mekanik montaj biçimini"
        ],
        1,
        "Elektriksel sınır ayrıca belirlenir."
      ]
    ],
    "note": "Yüksük, pabuç ve klemens görevlerini karşılaştır.",
    "variants": [
      "Yüksük",
      "Halka pabuç",
      "Vidalı klemens",
      "Ray tipi klemens"
    ],
    "order": 3
  },
  {
    "key": "connector",
    "id": "edu9-tee-u5-app4",
    "orderText": "Uygulama 5.4",
    "title": "Özel kablolara konnektör takılması",
    "pages": [
      129,
      131
    ],
    "goal": "F konnektör koaksiyel kablonun merkez ve ekran yollarını ayrı tutar. Ekran-merkez teması arızadır.",
    "bridge": "Önceki iletken ve bağlantı dersindeki bilgileri yeni bir sanal incelemeyle kullan.",
    "sections": [
      [
        "Temel yapı",
        "F konnektör koaksiyel kablonun merkez ve ekran yollarını ayrı tutar. Ekran-merkez teması arızadır."
      ],
      [
        "Bağlantı ilişkisi",
        "RJ45 tipi ağ konnektöründe sekiz bağlantı konumu bulunur. Kitap T568B dizisini örnek verir: beyaz-turuncu, turuncu, beyaz-yeşil, mavi, beyaz-mavi, yeşil, beyaz-kahverengi, kahverengi."
      ],
      [
        "Sanal inceleme",
        "RJ11 telefon bağlantısında kullanılan aktif uçlar cihaz ve uygulamaya bağlıdır. Model yalnız iki merkez işlevsel yolu gösterir, gerçek pin numaralandırması değildir."
      ],
      [
        "Güvenlik ve sınırlar",
        "Sanal uçtan uca testte açık, çaprazlanmış ve birleşmiş yolları incele. Basit süreklilik testi veri kategorisini veya yüksek frekans performansını doğrulamaz."
      ]
    ],
    "cues": [
      "Koaksiyel kabloda ekran ile merkez ayrı yollardır.",
      "Ağ kablosunda uçtan uca harita doğru olsa bile çift yapısı ve performans ayrıca önemlidir."
    ],
    "questions": [
      [
        "F konnektör hangi kablo?",
        [
          "Koaksiyel",
          "NYAF"
        ],
        0,
        "Merkez ve ekran taşır."
      ],
      [
        "T568B kaç konum?",
        [
          "4",
          "8"
        ],
        1,
        "Sekiz iletken konumu."
      ],
      [
        "Süreklilik testi veri kategorisini kanıtlar mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "İletim karakteristikleri ayrı ölçülür."
      ],
      [
        "Merkez-ekran teması?",
        [
          "Normal",
          "Arıza"
        ],
        1,
        "İki ayrı yol birleşmiştir."
      ]
    ],
    "note": "Uçtan uca süreklilik ile sinyal kalitesi farkını yaz.",
    "variants": [
      "F",
      "RJ45",
      "RJ11"
    ],
    "order": 4
  },
  {
    "key": "extension",
    "id": "edu9-tee-u5-app5",
    "orderText": "Uygulama 5.5",
    "title": "Uzatma kablosu uygulamaları",
    "pages": [
      132,
      134
    ],
    "goal": "Tekli, grup ve anahtarlı grup prizlerin ortak amacı enerjiyi kullanım noktasına ulaştırmaktır. Model gerçek 230 V bağlantısı değil, enerjisiz bağlantı yolu incelemesidir.",
    "bridge": "Önceki iletken ve bağlantı dersindeki bilgileri yeni bir sanal incelemeyle kullan.",
    "sections": [
      [
        "Temel yapı",
        "Tekli, grup ve anahtarlı grup prizlerin ortak amacı enerjiyi kullanım noktasına ulaştırmaktır. Model gerçek 230 V bağlantısı değil, enerjisiz bağlantı yolu incelemesidir."
      ],
      [
        "Bağlantı ilişkisi",
        "Koruma iletkeninin sürekliliği, uygun yalıtım, kablo tutucu ve kapak mekanik güvenliği destekler. Koruma iletkeni normal yük akımı yolu değildir."
      ],
      [
        "Sanal inceleme",
        "Sanal testte açık yol, ayrı yollar arası temas ve mekanik sabitleme kusurlarını ayrı değerlendir. Bir cihazın çalışması bütün güvenlik koşullarının sağlandığını göstermez."
      ],
      [
        "Güvenlik ve sınırlar",
        "Kitapta verilen malzeme örnekleri bir uygulama senaryosudur; esnek uzatma kablosuna uygun kablo tipi ve bütün bileşenlerin değerleri ayrıca doğrulanmalıdır. Gerçek şebekeye bağlama talimatı verilmez."
      ]
    ],
    "cues": [
      "Koruma yolunun kopması, yükün çalışmasını her zaman engellemez; fakat güvenliği etkiler.",
      "Bir uzatma kablosunda yalnız süreklilik değil, yalıtım ve mekanik koruma da önemlidir."
    ],
    "questions": [
      [
        "Koruma iletkeni normal yük yolu mudur?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Koruma amacı taşır."
      ],
      [
        "Kablo tutucu görevi?",
        [
          "Gerilim ölçme",
          "Mekanik yükü sınırlama"
        ],
        1,
        "Çekme etkisini bağlantıdan uzaklaştırır."
      ],
      [
        "Lamba çalışması güvenli kullanım kanıtı mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Başka kusurlar olabilir."
      ],
      [
        "Ayrı yol teması?",
        [
          "Normal",
          "Arıza"
        ],
        1,
        "İstenmeyen elektriksel birleşim."
      ]
    ],
    "note": "Koruma yolu kopuk olsa da yükün neden çalışabileceğini açıkla.",
    "variants": [
      "Tekli",
      "Grup",
      "Anahtarlı grup"
    ],
    "order": 5
  },
  {
    "key": "lamp",
    "id": "edu9-tee-u5-app6",
    "orderText": "Uygulama 5.6",
    "title": "Lamba ve armatür bağlantıları",
    "pages": [
      135,
      136
    ],
    "goal": "Seyyar lamba ve sensörlü armatür enerji iletimini ışığa dönüştüren yükler içerir. Modelde yalnız ideal 12 V dirençli sanal yük kullanılır.",
    "bridge": "Önceki iletken ve bağlantı dersindeki bilgileri yeni bir sanal incelemeyle kullan.",
    "sections": [
      [
        "Temel yapı",
        "Seyyar lamba ve sensörlü armatür enerji iletimini ışığa dönüştüren yükler içerir. Modelde yalnız ideal 12 V dirençli sanal yük kullanılır."
      ],
      [
        "Bağlantı ilişkisi",
        "Sensörlü armatürde algılama ile yük kontrolü ayrı işlevlerdir. Gerçek sensörün beslemesi ve çıkış tipi üreticiye bağlıdır."
      ],
      [
        "Sanal inceleme",
        "Sanal hareket algılandığında yük kontrolü açılır; ana besleme kesildiğinde veya yük yolu kopuk olduğunda ışık göstergesi sönük kalır. Ayrı yol teması arızasında enerji engellenir."
      ],
      [
        "Güvenlik ve sınırlar",
        "Gevşek temas kaybı, yalıtım ve koruma sınıfı ayrı değerlendirilir. Bu model LED sürücüsü, gerçek sensör zamanlaması veya şebeke klemens planı değildir."
      ]
    ],
    "cues": [
      "Bir sensör algılasa bile besleme ya da yük yolu kopuksa ışık oluşmayabilir.",
      "Gevşek bir bağlantı ile arızalı sensörü birbirinden ayırmak için neden-sonuç ilişkisini incele."
    ],
    "questions": [
      [
        "Sensör algıladı, besleme yok?",
        [
          "Lamba sönük",
          "Lamba her zaman yanar"
        ],
        0,
        "Enerji yolu yoktur."
      ],
      [
        "Sanal yük gerçek LED sürücüsü mü?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "İdeal direnç yaklaşımıdır."
      ],
      [
        "Gevşek temas?",
        [
          "Isınma riski",
          "Her zaman güvenli"
        ],
        0,
        "I²R kaybı."
      ],
      [
        "Gerçek klemensler nasıl belirlenir?",
        [
          "Rastgele",
          "Üretici bilgisiyle"
        ],
        1,
        "Cihaz tipine bağlıdır."
      ]
    ],
    "note": "Algılama, besleme ve yük yolunun her birinin işlevini yaz.",
    "variants": [
      "Seyyar lamba",
      "Sensörlü armatür"
    ],
    "order": 6
  }
];
