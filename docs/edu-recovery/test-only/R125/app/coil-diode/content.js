window.EDU_LD=[
  {
    "key": "capapp",
    "id": "edu9-tee-u7-app2",
    "order": 2,
    "orderText": "Uygulama 7.2",
    "title": "Kondansatörlerin bağlantısı ve ölçümleri",
    "pages": [
      234,
      235
    ],
    "goal": "Dört 100 nF kondansatörün seri eşdeğeri 25 nF, paralel eşdeğeri 400 nF olur. Seri bağlantıda aynı yük, paralelde aynı gerilim vardır.",
    "bridge": "Önceki direnç ve kondansatör bilgilerini yeni elemanların davranışıyla ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Dört 100 nF kondansatörün seri eşdeğeri 25 nF, paralel eşdeğeri 400 nF olur. Seri bağlantıda aynı yük, paralelde aynı gerilim vardır."
      ],
      [
        "Hesap",
        "Kapasite ölçümü öncesinde kaynak ayrılır ve kalıntı gerilimin güvenli biçimde giderildiği doğrulanır. Sanal ölçüm ideal nominal değer ve seçilen örnek tolerans üzerinden yapılır."
      ],
      [
        "Deney",
        "Dört kondansatörü seri veya paralel seç; 100 nF = 0,1 µF dönüşümünü ve eşdeğer kapasiteyi karşılaştır."
      ],
      [
        "Sınırlar",
        "Yalnız ideal düşük gerilim öğretim modeli; gerçek cihaz ölçümü veya parça uygunluğu değildir."
      ]
    ],
    "cues": [
      "Dört 100 nF kondansatörün seri eşdeğeri 25 nF, paralel eşdeğeri 400 nF olur. Seri bağlantıda aynı yük, paralelde aynı gerilim vardır.",
      "Kapasite ölçümü öncesinde kaynak ayrılır ve kalıntı gerilimin güvenli biçimde giderildiği doğrulanır. Sanal ölçüm ideal nominal değer ve seçilen örnek tolerans üzerinden yapılır.",
      "Dört kondansatörü seri veya paralel seç; 100 nF = 0,1 µF dönüşümünü ve eşdeğer kapasiteyi karşılaştır."
    ],
    "questions": [
      [
        "Dört eşit 100 nF seri?",
        [
          "25 nF",
          "400 nF"
        ],
        0,
        "Kapasite ölçümü öncesinde kaynak ayrılır ve kalıntı gerilimin güvenli biçimde giderildiği doğrulanır. Sanal ölçüm ideal nominal değer ve seçilen örnek tolerans üzerinden yapılır."
      ],
      [
        "Gerçek ölçüm için model tek başına yeterli mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Ürün ve ölçüm koşulları ayrıca doğrulanır."
      ],
      [
        "Bağlantı değiştirmeden önce?",
        [
          "Enerjiyi kes ve güvenli durumu doğrula",
          "Enerjili bırak"
        ],
        0,
        "Depolanmış enerji de değerlendirilir."
      ]
    ],
    "note": "Tahmin, hesap ve sanal gözlem arasındaki ilişkiyi açıkla."
  },
  {
    "key": "coil",
    "id": "edu9-tee-7-3",
    "order": [
      7,
      3
    ],
    "orderText": "7.3",
    "title": "Bobinli devreler",
    "pages": [
      236,
      236
    ],
    "goal": "Bobin akım geçtiğinde manyetik alanda enerji depolar. Endüktans L birimi henridir (H); 1 mH=1000 µH.",
    "bridge": "Önceki direnç ve kondansatör bilgilerini yeni elemanların davranışıyla ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Bobin akım geçtiğinde manyetik alanda enerji depolar. Endüktans L birimi henridir (H); 1 mH=1000 µH."
      ],
      [
        "Hesap",
        "İdeal bobinde u=L·di/dt ve W=LI²/2. Akımın ani değişmesi sonlu gerilimle mümkün değildir. Gerçek bobinde tel direnci ve çekirdek kayıpları vardır."
      ],
      [
        "Deney",
        "10 mH bobinin 100 Ω seri dirençle 6 V DC basamak yanıtını incele. Zaman sabiti L/R=0,1 ms. Grafik gerçek anahtarlama aşırı gerilimi içermez."
      ],
      [
        "Sınırlar",
        "Yalnız ideal düşük gerilim öğretim modeli; gerçek cihaz ölçümü veya parça uygunluğu değildir."
      ]
    ],
    "cues": [
      "Bobin akım geçtiğinde manyetik alanda enerji depolar. Endüktans L birimi henridir (H); 1 mH=1000 µH.",
      "İdeal bobinde u=L·di/dt ve W=LI²/2. Akımın ani değişmesi sonlu gerilimle mümkün değildir. Gerçek bobinde tel direnci ve çekirdek kayıpları vardır.",
      "10 mH bobinin 100 Ω seri dirençle 6 V DC basamak yanıtını incele. Zaman sabiti L/R=0,1 ms. Grafik gerçek anahtarlama aşırı gerilimi içermez."
    ],
    "questions": [
      [
        "10 mH ve 100 Ω zaman sabiti?",
        [
          "0,1 ms",
          "100 ms"
        ],
        0,
        "İdeal bobinde u=L·di/dt ve W=LI²/2. Akımın ani değişmesi sonlu gerilimle mümkün değildir. Gerçek bobinde tel direnci ve çekirdek kayıpları vardır."
      ],
      [
        "Gerçek ölçüm için model tek başına yeterli mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Ürün ve ölçüm koşulları ayrıca doğrulanır."
      ],
      [
        "Bağlantı değiştirmeden önce?",
        [
          "Enerjiyi kes ve güvenli durumu doğrula",
          "Enerjili bırak"
        ],
        0,
        "Depolanmış enerji de değerlendirilir."
      ]
    ],
    "note": "Tahmin, hesap ve sanal gözlem arasındaki ilişkiyi açıkla."
  },
  {
    "key": "types",
    "id": "edu9-tee-7-3-1",
    "order": [
      7,
      3,
      1
    ],
    "orderText": "7.3.1",
    "title": "Bobin çeşitleri",
    "pages": [
      237,
      237
    ],
    "goal": "Hava, ferrit ve demir nüveli bobinler farklı manyetik özelliklere sahiptir. Sarım sayısı, geometri ve malzeme endüktansı etkiler.",
    "bridge": "Önceki direnç ve kondansatör bilgilerini yeni elemanların davranışıyla ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Hava, ferrit ve demir nüveli bobinler farklı manyetik özelliklere sahiptir. Sarım sayısı, geometri ve malzeme endüktansı etkiler."
      ],
      [
        "Hesap",
        "Uzun ideal solenoid için L≈µ0µrN²A/l; çekirdek geçirgenliği sabit kabul edilmiştir. Gerçek ferrit ve demirde doyum, hava aralığı, frekans ve kayıp önemlidir."
      ],
      [
        "Deney",
        "Aynı örnek 100 sarım, 100 mm² kesit ve 50 mm uzunluk için üç varsayımsal etkin geçirgenliği karşılaştır. Gerçek ürün datası değildir."
      ],
      [
        "Sınırlar",
        "Yalnız ideal düşük gerilim öğretim modeli; gerçek cihaz ölçümü veya parça uygunluğu değildir."
      ]
    ],
    "cues": [
      "Hava, ferrit ve demir nüveli bobinler farklı manyetik özelliklere sahiptir. Sarım sayısı, geometri ve malzeme endüktansı etkiler.",
      "Uzun ideal solenoid için L≈µ0µrN²A/l; çekirdek geçirgenliği sabit kabul edilmiştir. Gerçek ferrit ve demirde doyum, hava aralığı, frekans ve kayıp önemlidir.",
      "Aynı örnek 100 sarım, 100 mm² kesit ve 50 mm uzunluk için üç varsayımsal etkin geçirgenliği karşılaştır. Gerçek ürün datası değildir."
    ],
    "questions": [
      [
        "Aynı ideal geometride sarım iki kat olursa L?",
        [
          "Dört kat",
          "Yarı"
        ],
        0,
        "Uzun ideal solenoid için L≈µ0µrN²A/l; çekirdek geçirgenliği sabit kabul edilmiştir. Gerçek ferrit ve demirde doyum, hava aralığı, frekans ve kayıp önemlidir."
      ],
      [
        "Gerçek ölçüm için model tek başına yeterli mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Ürün ve ölçüm koşulları ayrıca doğrulanır."
      ],
      [
        "Bağlantı değiştirmeden önce?",
        [
          "Enerjiyi kes ve güvenli durumu doğrula",
          "Enerjili bırak"
        ],
        0,
        "Depolanmış enerji de değerlendirilir."
      ]
    ],
    "note": "Tahmin, hesap ve sanal gözlem arasındaki ilişkiyi açıkla."
  },
  {
    "key": "connect",
    "id": "edu9-tee-7-3-2",
    "order": [
      7,
      3,
      2
    ],
    "orderText": "7.3.2",
    "title": "Bobin bağlantıları",
    "pages": [
      237,
      237
    ],
    "goal": "Manyetik olarak birbirinden bağımsız ideal bobinlerde seri endüktanslar toplanır; paralelde ters değerler toplanır.",
    "bridge": "Önceki direnç ve kondansatör bilgilerini yeni elemanların davranışıyla ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Manyetik olarak birbirinden bağımsız ideal bobinlerde seri endüktanslar toplanır; paralelde ters değerler toplanır."
      ],
      [
        "Hesap",
        "10 ve 10 mH seri 20 mH, paralel 5 mH olur. Manyetik kuplaj varsa karşılıklı endüktans nedeniyle bu basit bağıntılar geçerli olmayabilir."
      ],
      [
        "Deney",
        "İki bobin değerini ve bağlantıyı değiştir, eşdeğer L ve 1 kHz reaktansını karşılaştır."
      ],
      [
        "Sınırlar",
        "Yalnız ideal düşük gerilim öğretim modeli; gerçek cihaz ölçümü veya parça uygunluğu değildir."
      ]
    ],
    "cues": [
      "Manyetik olarak birbirinden bağımsız ideal bobinlerde seri endüktanslar toplanır; paralelde ters değerler toplanır.",
      "10 ve 10 mH seri 20 mH, paralel 5 mH olur. Manyetik kuplaj varsa karşılıklı endüktans nedeniyle bu basit bağıntılar geçerli olmayabilir.",
      "İki bobin değerini ve bağlantıyı değiştir, eşdeğer L ve 1 kHz reaktansını karşılaştır."
    ],
    "questions": [
      [
        "İki 10 mH paralel?",
        [
          "20 mH",
          "5 mH"
        ],
        1,
        "10 ve 10 mH seri 20 mH, paralel 5 mH olur. Manyetik kuplaj varsa karşılıklı endüktans nedeniyle bu basit bağıntılar geçerli olmayabilir."
      ],
      [
        "Gerçek ölçüm için model tek başına yeterli mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Ürün ve ölçüm koşulları ayrıca doğrulanır."
      ],
      [
        "Bağlantı değiştirmeden önce?",
        [
          "Enerjiyi kes ve güvenli durumu doğrula",
          "Enerjili bırak"
        ],
        0,
        "Depolanmış enerji de değerlendirilir."
      ]
    ],
    "note": "Tahmin, hesap ve sanal gözlem arasındaki ilişkiyi açıkla."
  },
  {
    "key": "measure",
    "id": "edu9-tee-7-3-3",
    "order": [
      7,
      3,
      3
    ],
    "orderText": "7.3.3",
    "title": "Bobin endüktans değerinin ölçülmesi",
    "pages": [
      238,
      238
    ],
    "goal": "LCR metre uygun frekansta endüktans ölçebilir. Bobin enerjili devreden ayrılır; ölçüm koşulları cihaz ve parçaya bağlıdır.",
    "bridge": "Önceki direnç ve kondansatör bilgilerini yeni elemanların davranışıyla ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "LCR metre uygun frekansta endüktans ölçebilir. Bobin enerjili devreden ayrılır; ölçüm koşulları cihaz ve parçaya bağlıdır."
      ],
      [
        "Hesap",
        "Yanık izi veya açık sargı arıza belirtisi olabilir; tek başına endüktans değeri yalıtım veya sarımlar arası kısa devre hakkında kesin kanıt değildir."
      ],
      [
        "Deney",
        "Sanal L ölçümünü izolasyon ve kademe koşuluyla yap. Açık sargı durumunda OL gösterilir; gerçek cihaz modeli değildir."
      ],
      [
        "Sınırlar",
        "Yalnız ideal düşük gerilim öğretim modeli; gerçek cihaz ölçümü veya parça uygunluğu değildir."
      ]
    ],
    "cues": [
      "LCR metre uygun frekansta endüktans ölçebilir. Bobin enerjili devreden ayrılır; ölçüm koşulları cihaz ve parçaya bağlıdır.",
      "Yanık izi veya açık sargı arıza belirtisi olabilir; tek başına endüktans değeri yalıtım veya sarımlar arası kısa devre hakkında kesin kanıt değildir.",
      "Sanal L ölçümünü izolasyon ve kademe koşuluyla yap. Açık sargı durumunda OL gösterilir; gerçek cihaz modeli değildir."
    ],
    "questions": [
      [
        "Enerjili bobinde LCR ölçümü?",
        [
          "Yapılmaz",
          "Daima yapılır"
        ],
        0,
        "Yanık izi veya açık sargı arıza belirtisi olabilir; tek başına endüktans değeri yalıtım veya sarımlar arası kısa devre hakkında kesin kanıt değildir."
      ],
      [
        "Gerçek ölçüm için model tek başına yeterli mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Ürün ve ölçüm koşulları ayrıca doğrulanır."
      ],
      [
        "Bağlantı değiştirmeden önce?",
        [
          "Enerjiyi kes ve güvenli durumu doğrula",
          "Enerjili bırak"
        ],
        0,
        "Depolanmış enerji de değerlendirilir."
      ]
    ],
    "note": "Tahmin, hesap ve sanal gözlem arasındaki ilişkiyi açıkla."
  },
  {
    "key": "coilapp",
    "id": "edu9-tee-u7-app3",
    "order": 3,
    "orderText": "Uygulama 7.3",
    "title": "Bobin bağlantıları ve ölçümleri",
    "pages": [
      239,
      240
    ],
    "goal": "İki 10 mH bobini ayrı ayrı, seri ve paralel incele. Nominal ile varsayılan sapmayı ayırt et.",
    "bridge": "Önceki direnç ve kondansatör bilgilerini yeni elemanların davranışıyla ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "İki 10 mH bobini ayrı ayrı, seri ve paralel incele. Nominal ile varsayılan sapmayı ayırt et."
      ],
      [
        "Hesap",
        "10 mH=0,01 H=10000 µH. Ortak +%5 sapmada seri 21 mH ve paralel 5,25 mH olur; manyetik kuplaj yok kabul edilir."
      ],
      [
        "Deney",
        "İki endüktans ve ölçüm aralığını seç; enerji kesme koşulu sağlanınca sanal değeri kaydet."
      ],
      [
        "Sınırlar",
        "Yalnız ideal düşük gerilim öğretim modeli; gerçek cihaz ölçümü veya parça uygunluğu değildir."
      ]
    ],
    "cues": [
      "İki 10 mH bobini ayrı ayrı, seri ve paralel incele. Nominal ile varsayılan sapmayı ayırt et.",
      "10 mH=0,01 H=10000 µH. Ortak +%5 sapmada seri 21 mH ve paralel 5,25 mH olur; manyetik kuplaj yok kabul edilir.",
      "İki endüktans ve ölçüm aralığını seç; enerji kesme koşulu sağlanınca sanal değeri kaydet."
    ],
    "questions": [
      [
        "10 mH kaç H?",
        [
          "0,01",
          "10"
        ],
        0,
        "10 mH=0,01 H=10000 µH. Ortak +%5 sapmada seri 21 mH ve paralel 5,25 mH olur; manyetik kuplaj yok kabul edilir."
      ],
      [
        "Gerçek ölçüm için model tek başına yeterli mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Ürün ve ölçüm koşulları ayrıca doğrulanır."
      ],
      [
        "Bağlantı değiştirmeden önce?",
        [
          "Enerjiyi kes ve güvenli durumu doğrula",
          "Enerjili bırak"
        ],
        0,
        "Depolanmış enerji de değerlendirilir."
      ]
    ],
    "note": "Tahmin, hesap ve sanal gözlem arasındaki ilişkiyi açıkla."
  },
  {
    "key": "diode",
    "id": "edu9-tee-7-4",
    "order": [
      7,
      4
    ],
    "orderText": "7.4",
    "title": "Diyotlu devreler",
    "pages": [
      241,
      241
    ],
    "goal": "Diyot anot ve katot uçlarına sahiptir. PN birleşiminde ileri polarma akımı kolaylaştırır, ters polarmada küçük kaçak akım olabilir.",
    "bridge": "Önceki direnç ve kondansatör bilgilerini yeni elemanların davranışıyla ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Diyot anot ve katot uçlarına sahiptir. PN birleşiminde ileri polarma akımı kolaylaştırır, ters polarmada küçük kaçak akım olabilir."
      ],
      [
        "Hesap",
        "İleri düşüm sabit değildir; akım, sıcaklık ve parça türüne bağlıdır. Öğretim hesabında 0,7 V sabit düşüm kullanılır. 50 V ters tepe anma değeri ile gerçek kırılma gerilimi aynı şey değildir."
      ],
      [
        "Deney",
        "6 V kaynak ve 470 Ω seri dirençte ileri ve ters yönü karşılaştır. Ters kaçak ve kırılma bu ideal modelde yoktur."
      ],
      [
        "Sınırlar",
        "Yalnız ideal düşük gerilim öğretim modeli; gerçek cihaz ölçümü veya parça uygunluğu değildir."
      ]
    ],
    "cues": [
      "Diyot anot ve katot uçlarına sahiptir. PN birleşiminde ileri polarma akımı kolaylaştırır, ters polarmada küçük kaçak akım olabilir.",
      "İleri düşüm sabit değildir; akım, sıcaklık ve parça türüne bağlıdır. Öğretim hesabında 0,7 V sabit düşüm kullanılır. 50 V ters tepe anma değeri ile gerçek kırılma gerilimi aynı şey değildir.",
      "6 V kaynak ve 470 Ω seri dirençte ileri ve ters yönü karşılaştır. Ters kaçak ve kırılma bu ideal modelde yoktur."
    ],
    "questions": [
      [
        "Diyot ileri yönde 6 V ve 470 Ω örneğinde akım?",
        [
          "Yaklaşık 11,28 mA",
          "0 A"
        ],
        0,
        "İleri düşüm sabit değildir; akım, sıcaklık ve parça türüne bağlıdır. Öğretim hesabında 0,7 V sabit düşüm kullanılır. 50 V ters tepe anma değeri ile gerçek kırılma gerilimi aynı şey değildir."
      ],
      [
        "Gerçek ölçüm için model tek başına yeterli mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Ürün ve ölçüm koşulları ayrıca doğrulanır."
      ],
      [
        "Bağlantı değiştirmeden önce?",
        [
          "Enerjiyi kes ve güvenli durumu doğrula",
          "Enerjili bırak"
        ],
        0,
        "Depolanmış enerji de değerlendirilir."
      ]
    ],
    "note": "Tahmin, hesap ve sanal gözlem arasındaki ilişkiyi açıkla."
  },
  {
    "key": "diotypes",
    "id": "edu9-tee-7-4-1",
    "order": [
      7,
      4,
      1
    ],
    "orderText": "7.4.1",
    "title": "Diyot çeşitleri",
    "pages": [
      241,
      242
    ],
    "goal": "Doğrultucu diyot akımı yönlendirir, zener uygun ters çalışma bölgesinde gerilim sınırlamaya yardım eder, LED ışık yayar.",
    "bridge": "Önceki direnç ve kondansatör bilgilerini yeni elemanların davranışıyla ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Doğrultucu diyot akımı yönlendirir, zener uygun ters çalışma bölgesinde gerilim sınırlamaya yardım eder, LED ışık yayar."
      ],
      [
        "Hesap",
        "Zenerin gerilimi ve LED ileri düşümü çalışma akımına bağlıdır. Seri direnç akımı sınırlar. 12 V, 5,1 V zener ve 1 kΩ için yüksüz ideal akım 6,9 mA olur."
      ],
      [
        "Deney",
        "Doğrultucu, zener ve kırmızı/sarı/mavi LED seç; doğru ve ters yönü ve akım sınırını incele. Gerçek optik verim ve dinamikler modellenmez."
      ],
      [
        "Sınırlar",
        "Yalnız ideal düşük gerilim öğretim modeli; gerçek cihaz ölçümü veya parça uygunluğu değildir."
      ]
    ],
    "cues": [
      "Doğrultucu diyot akımı yönlendirir, zener uygun ters çalışma bölgesinde gerilim sınırlamaya yardım eder, LED ışık yayar.",
      "Zenerin gerilimi ve LED ileri düşümü çalışma akımına bağlıdır. Seri direnç akımı sınırlar. 12 V, 5,1 V zener ve 1 kΩ için yüksüz ideal akım 6,9 mA olur.",
      "Doğrultucu, zener ve kırmızı/sarı/mavi LED seç; doğru ve ters yönü ve akım sınırını incele. Gerçek optik verim ve dinamikler modellenmez."
    ],
    "questions": [
      [
        "5,1 V zener örneğinde seri direncin görevi?",
        [
          "Akımı sınırlamak",
          "Akımı sonsuz artırmak"
        ],
        0,
        "Zenerin gerilimi ve LED ileri düşümü çalışma akımına bağlıdır. Seri direnç akımı sınırlar. 12 V, 5,1 V zener ve 1 kΩ için yüksüz ideal akım 6,9 mA olur."
      ],
      [
        "Gerçek ölçüm için model tek başına yeterli mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Ürün ve ölçüm koşulları ayrıca doğrulanır."
      ],
      [
        "Bağlantı değiştirmeden önce?",
        [
          "Enerjiyi kes ve güvenli durumu doğrula",
          "Enerjili bırak"
        ],
        0,
        "Depolanmış enerji de değerlendirilir."
      ]
    ],
    "note": "Tahmin, hesap ve sanal gözlem arasındaki ilişkiyi açıkla."
  },
  {
    "key": "diocheck",
    "id": "edu9-tee-7-4-2",
    "order": [
      7,
      4,
      2
    ],
    "orderText": "7.4.2",
    "title": "Diyotların okunması ve sağlamlık kontrolü",
    "pages": [
      242,
      242
    ],
    "goal": "Parça kodu veri sayfasından okunur. Yaygın eksenel diyotlarda şerit katodu belirtir; bütün paketler aynı işarete sahip değildir.",
    "bridge": "Önceki direnç ve kondansatör bilgilerini yeni elemanların davranışıyla ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Parça kodu veri sayfasından okunur. Yaygın eksenel diyotlarda şerit katodu belirtir; bütün paketler aynı işarete sahip değildir."
      ],
      [
        "Hesap",
        "Enerjisiz diyot testinde ileri düşüm ve ters yönde OL görülebilir. İki yönde düşük değer kısa devre, iki yönde OL açık devre olasılığıdır. Paralel devre yolları sonucu etkileyebilir."
      ],
      [
        "Deney",
        "Sağlam, açık ve kısa devre örneklerini iki prob yönünde karşılaştır. Sanal cihaz 2 V test sınırı kullanır; yüksek ileri gerilimli LED veya zener kırılması bu testle doğrulanmaz."
      ],
      [
        "Sınırlar",
        "Yalnız ideal düşük gerilim öğretim modeli; gerçek cihaz ölçümü veya parça uygunluğu değildir."
      ]
    ],
    "cues": [
      "Parça kodu veri sayfasından okunur. Yaygın eksenel diyotlarda şerit katodu belirtir; bütün paketler aynı işarete sahip değildir.",
      "Enerjisiz diyot testinde ileri düşüm ve ters yönde OL görülebilir. İki yönde düşük değer kısa devre, iki yönde OL açık devre olasılığıdır. Paralel devre yolları sonucu etkileyebilir.",
      "Sağlam, açık ve kısa devre örneklerini iki prob yönünde karşılaştır. Sanal cihaz 2 V test sınırı kullanır; yüksek ileri gerilimli LED veya zener kırılması bu testle doğrulanmaz."
    ],
    "questions": [
      [
        "İki yönde düşük düşüm neyi düşündürür?",
        [
          "Kısa devre olasılığı",
          "Kesin sağlam"
        ],
        0,
        "Enerjisiz diyot testinde ileri düşüm ve ters yönde OL görülebilir. İki yönde düşük değer kısa devre, iki yönde OL açık devre olasılığıdır. Paralel devre yolları sonucu etkileyebilir."
      ],
      [
        "Gerçek ölçüm için model tek başına yeterli mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Ürün ve ölçüm koşulları ayrıca doğrulanır."
      ],
      [
        "Bağlantı değiştirmeden önce?",
        [
          "Enerjiyi kes ve güvenli durumu doğrula",
          "Enerjili bırak"
        ],
        0,
        "Depolanmış enerji de değerlendirilir."
      ]
    ],
    "note": "Tahmin, hesap ve sanal gözlem arasındaki ilişkiyi açıkla."
  },
  {
    "key": "dioapp",
    "id": "edu9-tee-u7-app4",
    "order": 4,
    "orderText": "Uygulama 7.4",
    "title": "Diyot uygulamaları",
    "pages": [
      243,
      245
    ],
    "goal": "Doğrultucu, zener ve LED uygulamalarında yön, seri direnç ve besleme birlikte değerlendirilir.",
    "bridge": "Önceki direnç ve kondansatör bilgilerini yeni elemanların davranışıyla ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Doğrultucu, zener ve LED uygulamalarında yön, seri direnç ve besleme birlikte değerlendirilir."
      ],
      [
        "Hesap",
        "12 V, 470 Ω ve 2 V LED örneğinde 21,28 mA ve dirençte yaklaşık 0,213 W oluşur. Bu değer seçilen 20 mA öğretim sınırını aşar; gerçek ürün sınırı veri sayfasına bağlıdır."
      ],
      [
        "Deney",
        "3,3/5,1/9,1 V zener ve üç LED rengi seç. Kaynak ve direnç değişikliklerinde enerji kesilir; akım ve güç uyarısı gösterilir. Kitap şemalarının birebir kopyası değildir."
      ],
      [
        "Sınırlar",
        "Yalnız ideal düşük gerilim öğretim modeli; gerçek cihaz ölçümü veya parça uygunluğu değildir."
      ]
    ],
    "cues": [
      "Doğrultucu, zener ve LED uygulamalarında yön, seri direnç ve besleme birlikte değerlendirilir.",
      "12 V, 470 Ω ve 2 V LED örneğinde 21,28 mA ve dirençte yaklaşık 0,213 W oluşur. Bu değer seçilen 20 mA öğretim sınırını aşar; gerçek ürün sınırı veri sayfasına bağlıdır.",
      "3,3/5,1/9,1 V zener ve üç LED rengi seç. Kaynak ve direnç değişikliklerinde enerji kesilir; akım ve güç uyarısı gösterilir. Kitap şemalarının birebir kopyası değildir."
    ],
    "questions": [
      [
        "12 V ve 2 V LED ile 1 kΩ akım?",
        [
          "10 mA",
          "12 A"
        ],
        0,
        "12 V, 470 Ω ve 2 V LED örneğinde 21,28 mA ve dirençte yaklaşık 0,213 W oluşur. Bu değer seçilen 20 mA öğretim sınırını aşar; gerçek ürün sınırı veri sayfasına bağlıdır."
      ],
      [
        "Gerçek ölçüm için model tek başına yeterli mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Ürün ve ölçüm koşulları ayrıca doğrulanır."
      ],
      [
        "Bağlantı değiştirmeden önce?",
        [
          "Enerjiyi kes ve güvenli durumu doğrula",
          "Enerjili bırak"
        ],
        0,
        "Depolanmış enerji de değerlendirilir."
      ]
    ],
    "note": "Tahmin, hesap ve sanal gözlem arasındaki ilişkiyi açıkla."
  }
];
