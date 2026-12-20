window.EDU_INSTALL=[
  {
    "key": "review",
    "id": "edu9-tee-u4-assessment",
    "orderText": "4. Ünite",
    "title": "Elektriksel ölçme — ünite değerlendirmesi",
    "pages": [
      113,
      113
    ],
    "goal": "Devre davranışını, ölçüm yöntemlerini ve hesaplamaları birlikte değerlendirmek.",
    "bridge": "Sekiz ölçüm dersinde öğrendiğimiz yöntemleri tek devrede ve karar ağacında kullanalım.",
    "sections": [
      [
        "Karar ağacı",
        "Bir önermeyi doğru veya yanlış değerlendirip sonraki soruya geç. Ulaştığın çıkış tek başına bilgi düzeyini belirlemez; her kararın gerekçesini incele."
      ],
      [
        "Yedi yük, on anahtar",
        "Kitapta yedi lamba ve on anahtarlı bir şema var. Bu sayfadaki özgün eğitim ağı aynı sayıda elemanla seri, paralel, bypass ve ortak düğüm davranışlarını öğretir; kitabın küçük çiziminin birebir çözümü değildir."
      ],
      [
        "Tahmin ve çözüm",
        "Anahtarları değiştir, önce hangi yüklerin güç alacağını tahmin et, sonra ideal düğüm hesabını göster. Kaynak 12 V, her yük 24 Ω. Gerçek LED parlaklığı modellenmez."
      ],
      [
        "Ölçüm ilişkisi",
        "Gerilim iki düğüm arasında, akım bir dalda, güç P=UI, enerji ise güç ve süre üzerinden hesaplanır. Açık devre veya sönen lamba güvenli gerilimsizlik anlamına gelmez."
      ]
    ],
    "cues": [
      "Önce tahmin et; anahtarların hangi düğümleri birleştirdiğini düşün.",
      "Bir lambanın iki ucu aynı potansiyeldeyse ideal güç sıfırdır. Başka dallar çalışabilir.",
      "Hesabın sonucu ile güvenli çalışma prosedürü farklıdır."
    ],
    "questions": [
      [
        "Voltmetre bağlantısı?",
        [
          "Paralel",
          "Seri"
        ],
        0,
        "İki düğümün gerilimi ölçülür."
      ],
      [
        "Açık devrede kaynak gerilimi olabilir mi?",
        [
          "Hayır",
          "Evet"
        ],
        1,
        "Akım olmadan gerilim bulunabilir."
      ],
      [
        "12 V/24 Ω?",
        [
          "0,5 A",
          "2 A"
        ],
        0,
        "I=U/R."
      ],
      [
        "İki eşit paralel yükte toplam akım?",
        [
          "Yarıya iner",
          "İki katına çıkar"
        ],
        1,
        "Dal akımları toplanır."
      ],
      [
        "50 Hz periyodu?",
        [
          "20 ms",
          "50 ms"
        ],
        0,
        "T=1/f."
      ],
      [
        "PF verim midir?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "PF=P/S; verim farklıdır."
      ],
      [
        "1 kW, yarım saat?",
        [
          "0,5 kWh",
          "2 kWh"
        ],
        0,
        "P×t."
      ],
      [
        "Akım girişi kaynağa paralel?",
        [
          "Uygundur",
          "Uygun değildir"
        ],
        1,
        "Kısa devre riski."
      ],
      [
        "İki zıt eşit akımı aynı pens içine alırsak?",
        [
          "Net sıfır",
          "İki kat akım"
        ],
        0,
        "İşaretli akımlar toplanır."
      ],
      [
        "Sıfır görünür güçte PF?",
        [
          "0",
          "Tanımsız"
        ],
        1,
        "Sıfıra bölme olmaz."
      ]
    ],
    "note": "Tahmininle hesaplanan lamba durumunu karşılaştır ve farklılığın sebebini açıkla."
  },
  {
    "key": "structure",
    "id": "edu9-tee-5-1-1",
    "order": [
      5,
      1,
      1
    ],
    "orderText": "5.1.1",
    "title": "İletken ve Kabloların Özellikleri",
    "pages": [
      116,
      116
    ],
    "goal": "İletken, yalıtım, damar ve dış kılıf ayrımını öğrenmek.",
    "bridge": "Ölçüm devrelerindeki bağlantılar, uygun iletken ve yalıtım olmadan güvenli çalışamaz.",
    "sections": [
      [
        "Kitap kapsamı · İletken ve yalıtkan",
        "Bakır ve alüminyum elektrik akımını iletebilir. Plastik ve kauçuk gibi yalıtkanlar uygun koşullarda akım yolunu sınırlar. Yalıtım dayanımı sıcaklık, gerilim ve çevre koşullarına bağlıdır."
      ],
      [
        "Kitap kapsamı · Tek tel ve çok tel",
        "Aynı nominal metal kesitinde tek katı tel ile çok ince telli iletken farklı mekanik davranır. Çok telli yapı genellikle daha esnektir; uygun uç bağlantısı gerekir."
      ],
      [
        "Kitap kapsamı · Damar ve kablo",
        "Bir iletken ve kendi yalıtımı bir damar oluşturur. Bir veya birkaç damar ek dış kılıfla kablo haline getirilebilir. Dış kılıf çapı metal kesiti değildir."
      ],
      [
        "Özgün pekiştirme · Kesit hesabı",
        "Yuvarlak tek telde A=πd²/4. 1,5 mm² metal alanında eşdeğer çap yaklaşık 1,382 mm. Çok telli modelde metal alanı tel alanlarının toplamıdır; aradaki boşluklar bakır değildir."
      ],
      [
        "Özgün pekiştirme · Direnç ve ısı",
        "İdeal 20 °C bakır örneğinde ρ=0,01724 Ω·mm²/m, R=ρL/A. Gidiş ve dönüş uzunluğu ayrı sayılır. Bu hesap kablo akım taşıma kapasitesi ya da tesisat uygunluğu belirlemez."
      ]
    ],
    "cues": [
      "Dış çap ile metal kesitini karıştırma. Yalıtım metal alanına dahil değildir.",
      "Tek tel ve çok tel aynı metal alanına sahip olabilir; mekanik davranışları farklıdır.",
      "Kablo uzarsa direnç artar, metal alanı büyürse azalır. Gerçek kablo seçimi ayrıca ortam ve koruma hesabı gerektirir."
    ],
    "questions": [
      [
        "1,5 mm² hangi alan?",
        [
          "Metal kesiti",
          "Dış kılıf alanı"
        ],
        0,
        "İletken metal alanıdır."
      ],
      [
        "Damar nedir?",
        [
          "Yalnız kılıf",
          "İletken ve kendi yalıtımı"
        ],
        1,
        "Damar kendi yalıtımıyla birlikte değerlendirilir."
      ],
      [
        "Aynı metal alanında çok tel?",
        [
          "Genellikle daha esnek",
          "Her zaman daha yüksek gerilim"
        ],
        0,
        "Mekanik esneklik artabilir."
      ],
      [
        "Uzunluk iki katına çıkarsa R?",
        [
          "Yarı",
          "İki kat"
        ],
        1,
        "R=ρL/A."
      ],
      [
        "İdeal direnç hesabı akım kapasitesini belirler mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Termal ve kurulum koşulları ayrıca gerekir."
      ]
    ],
    "note": "Metal alanı ile dış çap arasındaki farkı açıkla."
  },
  {
    "key": "types",
    "id": "edu9-tee-5-1-2",
    "order": [
      5,
      1,
      2
    ],
    "orderText": "5.1.2",
    "title": "Kablo Çeşitleri",
    "pages": [
      116,
      117
    ],
    "goal": "Kablo yapılarını ve kullanım amaçlarını birbirinden ayırmak.",
    "bridge": "Damar yapısını öğrendik. Şimdi farklı kullanım alanlarının neden farklı kablo yapıları gerektirdiğini inceleyelim.",
    "sections": [
      [
        "Kitap kapsamı · Sabit ve esnek tesisat",
        "NYA tek damarlı katı telli örnek, NYAF ince çok telli esnek örnek, NYFAZ kordon tipidir. Gerçek ürünün gerilim sınıfı ve döşeme koşulu üzerindeki işaret ve katalogla belirlenir."
      ],
      [
        "Kitap kapsamı · Çok damarlı güç kabloları",
        "NYM dış kılıflı sabit tesisat kablosu, NYMHY/TTR esnek çok damarlı örnektir. Kullanım ortamı, mekanik koruma ve üretici bilgisi seçimi belirler; nemli ortamda her kablo otomatik uygun değildir."
      ],
      [
        "Kitap kapsamı · Zayıf akım",
        "Zil teli, DT8/DT12 ve telefon kabloları sinyal veya zayıf akım amaçlıdır. Aynı görünümde olmak güç tesisatı için uygunluk anlamına gelmez."
      ],
      [
        "Kitap kapsamı · Koaksiyel ve veri",
        "Koaksiyelde merkez iletken, dielektrik, ekran ve dış kılıf farklı görev yapar. CAT5e/CAT6 ağ kabloları bükümlü çiftlerden oluşur; kategori sadece görüntüyle belirlenemez."
      ],
      [
        "Özgün pekiştirme · Kablo seçimi sınırı",
        "Sanal kesitte yapıları karşılaştır. Gerçek kesit, dış çap, damar sayısı, sıcaklık, gerilim ve akım sınırları ürün datasına göre doğrulanır. Model örnek yapıdır."
      ]
    ],
    "cues": [
      "Sabit bağlantı ve hareketli bağlantı farklı mekanik özellikler gerektirir.",
      "Koaksiyel kablonun ekranı merkez iletkenden yalıtılmıştır.",
      "Bükümlü çiftlerin yapısını incele; bir kablonun kategorisini yalnız görünüşünden belirleyemeyiz."
    ],
    "questions": [
      [
        "Esnek tek damar örneği?",
        [
          "NYAF",
          "Koaksiyel"
        ],
        0,
        "Çok telli yapı."
      ],
      [
        "Koaksiyel ekran nerede?",
        [
          "Merkez iletkenin içinde",
          "Dielektrik dışında"
        ],
        1,
        "Ekran merkezi çevreler."
      ],
      [
        "Veri kablosunda?",
        [
          "Bükümlü çiftler",
          "Yalnız tek tel"
        ],
        0,
        "Çiftli iletim yapısı."
      ],
      [
        "Zil teli güç kablosu yerine otomatik geçer mi?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Gerilim ve akım uygunluğu farklıdır."
      ],
      [
        "NYMHY/TTR örneği?",
        [
          "Esnek çok damarlı",
          "Tek ekranlı koaksiyel"
        ],
        0,
        "Çok damarlı esnek örnektir."
      ]
    ],
    "note": "Sabit tesisat, hareketli cihaz ve veri hattı için yapı farkını anlat."
  },
  {
    "key": "tools",
    "id": "edu9-tee-5-1-3",
    "order": [
      5,
      1,
      3
    ],
    "orderText": "5.1.3",
    "title": "İletken Bağlantılarında Kullanılan Araç Gereç",
    "pages": [
      118,
      118
    ],
    "goal": "Kablo hazırlama aracını işlevine göre seçmek ve iletken hasarını tanımak.",
    "bridge": "Uygun kabloyu seçmek ilk adım. İletkeni zedelemeden bağlantıya hazırlamak da önemlidir.",
    "sections": [
      [
        "Kitap kapsamı · Tutma, kesme, soyma",
        "Pense tutma ve bükme; yan keski tel kesme; kargaburnu dar alanda tutma; kablo makası uygun kalın kabloyu kesme görevindedir. Uygun kablo soyucu yalıtımı metalden ayırır."
      ],
      [
        "Kitap kapsamı · Uç hazırlama",
        "Krimp pensesi uygun pabuç veya yüksüğü üreticinin belirlediği kalıpla sıkıştırır. Her kalıp her terminale uygun değildir. Hatalı sıkma gevşekliğe veya tel hasarına yol açabilir."
      ],
      [
        "Kitap kapsamı · Bağlantı araçları",
        "Düz/yıldız/klemens tornavidaları ve alyan uygun vida başına seçilir. Kurbağacık uygun somunda kullanılır. Çekiç darbe aracıdır; bağlantı sıkma aracı değildir."
      ],
      [
        "Özgün pekiştirme · Güvenlik sınırı",
        "Kontrol kalemi tek başına gerilimsizlik doğrulaması değildir. Maket bıçağıyla çalışmak yaralanma ve iletken hasarı riski taşır; uygun soyucu tercih edilir. Uygun yalıtım bandı her hasarlı kabloyu onaylı hale getirmez."
      ],
      [
        "Özgün pekiştirme · Sanal hazırlama",
        "Ham, soyulmuş, hasarlı ve temsili makaronlu kesiti seç. Bu model kesme veya ısıtma işlemini gerçek alette yaptırmaz. Gerçek hazırlama yalnız enerjisiz, gözetimli ve uygun ekipmanla yapılır."
      ]
    ],
    "cues": [
      "Takımı görevine göre seç. Kablo soyucunun amacı metali değil yalıtımı kaldırmaktır.",
      "Kopan tel metal kesitini azaltır; direnç artabilir ve bağlantı zarar görebilir.",
      "Kontrol kalemi tek başına gerilimsizlik kanıtı değildir. Gerçek işlem öncesi yetkili güvenli çalışma yöntemi gerekir."
    ],
    "questions": [
      [
        "Uygun yüksük için?",
        [
          "Krimp pensesi",
          "Çekiç"
        ],
        0,
        "Uygun kalıp kullanılır."
      ],
      [
        "Kargaburnu?",
        [
          "Gerilim ölçme",
          "Dar yerde tutma"
        ],
        1,
        "İnce uçlu el aletidir."
      ],
      [
        "Soymada metal hasarı?",
        [
          "Kabul edilmez",
          "Daima yararlıdır"
        ],
        0,
        "Kesit ve mekanik dayanım azalabilir."
      ],
      [
        "Kontrol kalemi tek başına yeterli mi?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Gerilimsizlik güvenli prosedürle doğrulanır."
      ],
      [
        "Makaron neyi sağlar?",
        [
          "Uygun koşulda yalıtım",
          "Metal kesitini artırır"
        ],
        0,
        "Koruyucu kılıftır."
      ]
    ],
    "note": "Soyma sırasında metal hasarı ve yalıtım hasarını ayırt et.",
    "app": {
      "order": 1,
      "pages": [
        121,
        122
      ],
      "title": "Kesme, soyma ve yalıtma incelemesi"
    }
  },
  {
    "key": "joints",
    "id": "edu9-tee-5-1-4",
    "order": [
      5,
      1,
      4
    ],
    "orderText": "5.1.4",
    "title": "İletken Ekleme Yöntemleri ve Bağlantı Elemanları",
    "pages": [
      119,
      120
    ],
    "goal": "Ek türleri ile klemens, terminal, konnektör ve makaronun görevlerini ayırmak.",
    "bridge": "İletkenin ucu hazır. Elektriksel sürekliliği güvenli ve sağlam biçimde sağlamak gerekiyor.",
    "sections": [
      [
        "Kitap kapsamı · Ek türleri",
        "Kitap düz ek, çift düz ek, T ek, düğümlü T ve çift T yapılarını tanıtır. Bunlar bağlantı topolojilerini öğretir; çıplak sarma eklerinin modern sabit tesisatta onaylı yöntem olduğu anlamına gelmez."
      ],
      [
        "Özgün pekiştirme · Temas ve ısınma",
        "Gevşek veya uygunsuz bağlantı temas direncini artırabilir. P=I²R üzerinden aynı akımdaki temas kaybını karşılaştır. Ark, temas basıncı, sıcaklık ve yangın sınırı bu ideal modelde çözülmez."
      ],
      [
        "Kitap kapsamı · Klemens ve terminal",
        "Vidalı, yaylı ve DIN rayına takılan klemensler uygun iletkeni üretici şartlarında bağlar. Pabuç ve yüksük, uygun krimp sistemiyle hazırlanır. Kesit, tel sınıfı ve sıkma yöntemi uyumlu olmalıdır."
      ],
      [
        "Kitap kapsamı · Konnektör",
        "F koaksiyel, RJ11 telefon, RJ45 tipi ağ konnektörü örnekleridir. Fiziksel uyum tek başına doğru pin dizilimi veya kategori uygunluğu kanıtı değildir."
      ],
      [
        "Kitap kapsamı ve özgün güvenlik pekiştirmesi · Yalıtım ve kontrol",
        "Makaron uygun ölçü ve malzeme şartlarında açık bölgeyi korur; tek başına kötü elektriksel bağlantıyı onarmaz. Sanal düz ve T bağlantı modelleri topolojiyi gösterir, gerçek ek sarım talimatı veya tesisat onayı değildir."
      ]
    ],
    "cues": [
      "Düz ek aynı doğrultuda süreklilik, T ek bir dal alma fikrini gösterir. Gerçek bağlantı onaylı elemanla yapılır.",
      "Temas direnci büyüdüğünde aynı akımda kayıp güç artar. Isınma riskinin nedenini hesapla.",
      "Yalıtım kılıfı sağlam olmayan elektriksel teması düzeltmez; bağlantı ve koruma ayrı kontrol edilir."
    ],
    "questions": [
      [
        "T ek hangi amaç?",
        [
          "Ana yoldan dal alma",
          "Frekans ölçümü"
        ],
        0,
        "Topoloji dal oluşturur."
      ],
      [
        "Gevşek temas?",
        [
          "Her zaman güvenli",
          "Direnç ve ısınma riski"
        ],
        1,
        "I²R kaybı artabilir."
      ],
      [
        "RJ45 tipi konnektör?",
        [
          "Veri ağı",
          "Isıtıcı"
        ],
        0,
        "Ağ bağlantısı örneğidir."
      ],
      [
        "Makaron kötü teması düzeltir mi?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Yalıtım ve elektriksel temas farklıdır."
      ],
      [
        "2 A, 0,1 Ω temas kaybı?",
        [
          "0,4 W",
          "0,2 W"
        ],
        0,
        "I²R=4×0,1."
      ]
    ],
    "note": "Temas direncinin artmasıyla kayıp gücün değişimini yorumla."
  }
];
