window.EDU_METERS=[
  {
    "key": "dmm",
    "id": "edu9-tee-6-5-1",
    "order": [
      6,
      5,
      1
    ],
    "orderText": "6.5.1",
    "title": "Multimetrelerin Yapısı ve Çalışması",
    "pages": [
      210,
      210
    ],
    "goal": "Multimetre gerilim, akım ve direnç gibi büyüklükleri ölçer. Ekran, kademe seçici ve prob girişlerinin görevleri farklıdır.",
    "bridge": "Önceki direnç ve devre kanunlarını ölçüm kararlarıyla birleştirelim.",
    "sections": [
      [
        "Çalışma ilkesi",
        "Multimetre gerilim, akım ve direnç gibi büyüklükleri ölçer. Ekran, kademe seçici ve prob girişlerinin görevleri farklıdır."
      ],
      [
        "Hesap örneği",
        "Gerilim iki nokta arasında, akım bir dalda ölçülür. Gerilim kanalının giriş direnci yüksek; akım kanalının seri direnci düşüktür. Gerçek giriş ve sigorta değerleri modele bağlıdır."
      ],
      [
        "Sanal deney",
        "Sanal ölçü aletinin mod, kademe ve bağlantısını seç. Yanlış akım bağlantısında enerji engellenir. Ekrandaki OL seçilen aralığın aşıldığını veya açık yolu gösterebilir."
      ],
      [
        "Güvenlik",
        "Yalnız 0–12 V ideal eğitim ağı. Gerçek cihazın girişleri, enerji kesme, sigorta, güvenli ölçüm ve üretici şartları ayrıca doğrulanır."
      ]
    ],
    "cues": [
      "Multimetre gerilim, akım ve direnç gibi büyüklükleri ölçer. Ekran, kademe seçici ve prob girişlerinin görevleri farklıdır.",
      "Gerilim iki nokta arasında, akım bir dalda ölçülür. Gerilim kanalının giriş direnci yüksek; akım kanalının seri direnci düşüktür. Gerçek giriş ve sigorta değerleri modele bağlıdır.",
      "Sanal ölçü aletinin mod, kademe ve bağlantısını seç. Yanlış akım bağlantısında enerji engellenir. Ekrandaki OL seçilen aralığın aşıldığını veya açık yolu gösterebilir."
    ],
    "questions": [
      [
        "Gerilim ölçümü hangi bağlantıda?",
        [
          "Paralel",
          "Seri"
        ],
        0,
        "Gerilim iki nokta arasında, akım bir dalda ölçülür. Gerilim kanalının giriş direnci yüksek; akım kanalının seri direnci düşüktür. Gerçek giriş ve sigorta değerleri modele bağlıdır."
      ],
      [
        "Sanal ölçüm fiziksel cihaz doğrulaması mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "İdeal sayısal modeldir."
      ],
      [
        "Bağlantı değişikliği öncesi?",
        [
          "Enerjiyi kes",
          "Akım girişini kaynağa bağla"
        ],
        0,
        "Enerjisiz güvenli hazırlık gerekir."
      ]
    ],
    "note": "Hesaplanan ve sanal ölçülen sonucu karşılaştır, kademe ve bağlantı seçimini gerekçelendir."
  },
  {
    "key": "lcr",
    "id": "edu9-tee-6-5-2",
    "order": [
      6,
      5,
      2
    ],
    "orderText": "6.5.2",
    "title": "LCR Metrelerin Yapısı ve Çalışması",
    "pages": [
      211,
      211
    ],
    "goal": "LCR metre direnç, endüktans ve kapasitansı ölçer. İdeal pasif eleman empedansı frekansa bağlı olabilir.",
    "bridge": "Önceki direnç ve devre kanunlarını ölçüm kararlarıyla birleştirelim.",
    "sections": [
      [
        "Çalışma ilkesi",
        "LCR metre direnç, endüktans ve kapasitansı ölçer. İdeal pasif eleman empedansı frekansa bağlı olabilir."
      ],
      [
        "Hesap örneği",
        "Bobin için XL=2πfL, kondansatör için XC=1/(2πfC). 10 mH ve 1 kHz için XL≈62,83 Ω. Gerçek cihaz ölçüm frekansı ve eşdeğer modeli önemlidir."
      ],
      [
        "Sanal deney",
        "Enerjisiz örnek R, L veya C seç; 100 Hz/1 kHz sinyal frekansını ve ideal empedans bileşenini incele. Gerçek LCR ölçüm sinyali ve kayıplar modellenmez."
      ],
      [
        "Güvenlik",
        "Yalnız 0–12 V ideal eğitim ağı. Gerçek cihazın girişleri, enerji kesme, sigorta, güvenli ölçüm ve üretici şartları ayrıca doğrulanır."
      ]
    ],
    "cues": [
      "LCR metre direnç, endüktans ve kapasitansı ölçer. İdeal pasif eleman empedansı frekansa bağlı olabilir.",
      "Bobin için XL=2πfL, kondansatör için XC=1/(2πfC). 10 mH ve 1 kHz için XL≈62,83 Ω. Gerçek cihaz ölçüm frekansı ve eşdeğer modeli önemlidir.",
      "Enerjisiz örnek R, L veya C seç; 100 Hz/1 kHz sinyal frekansını ve ideal empedans bileşenini incele. Gerçek LCR ölçüm sinyali ve kayıplar modellenmez."
    ],
    "questions": [
      [
        "Bobinin reaktansı frekans artınca?",
        [
          "Azalır",
          "Artar"
        ],
        1,
        "Bobin için XL=2πfL, kondansatör için XC=1/(2πfC). 10 mH ve 1 kHz için XL≈62,83 Ω. Gerçek cihaz ölçüm frekansı ve eşdeğer modeli önemlidir."
      ],
      [
        "Sanal ölçüm fiziksel cihaz doğrulaması mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "İdeal sayısal modeldir."
      ],
      [
        "Bağlantı değişikliği öncesi?",
        [
          "Enerjiyi kes",
          "Akım girişini kaynağa bağla"
        ],
        0,
        "Enerjisiz güvenli hazırlık gerekir."
      ]
    ],
    "note": "Hesaplanan ve sanal ölçülen sonucu karşılaştır, kademe ve bağlantı seçimini gerekçelendir."
  },
  {
    "key": "res",
    "id": "edu9-tee-6-6-1",
    "order": [
      6,
      6,
      1
    ],
    "orderText": "6.6.1",
    "title": "Multimetre ve LCR Metreyle Direnç Ölçme",
    "pages": [
      212,
      212
    ],
    "goal": "Direnç ölçümünde ölçü aleti kendi test sinyalini kullanır. Harici enerji kesilmeli, kondansatörler güvenli şekilde boşaltılmalı ve paralel yollar dikkate alınmalıdır.",
    "bridge": "Önceki direnç ve devre kanunlarını ölçüm kararlarıyla birleştirelim.",
    "sections": [
      [
        "Çalışma ilkesi",
        "Direnç ölçümünde ölçü aleti kendi test sinyalini kullanır. Harici enerji kesilmeli, kondansatörler güvenli şekilde boşaltılmalı ve paralel yollar dikkate alınmalıdır."
      ],
      [
        "Hesap örneği",
        "1 kΩ direnç başka 1 kΩ ile paraleldeyse uçlarından görülen eşdeğer 500 Ω olur. Tek parçayı ölçmek için gerektiğinde devreden ayrılır."
      ],
      [
        "Sanal deney",
        "Sanal enerjiyi kes, Ω modunu ve uygun kademeyi seç. Nominal ve örnek tolerans sapmasını karşılaştır."
      ],
      [
        "Güvenlik",
        "Yalnız 0–12 V ideal eğitim ağı. Gerçek cihazın girişleri, enerji kesme, sigorta, güvenli ölçüm ve üretici şartları ayrıca doğrulanır."
      ]
    ],
    "cues": [
      "Direnç ölçümünde ölçü aleti kendi test sinyalini kullanır. Harici enerji kesilmeli, kondansatörler güvenli şekilde boşaltılmalı ve paralel yollar dikkate alınmalıdır.",
      "1 kΩ direnç başka 1 kΩ ile paraleldeyse uçlarından görülen eşdeğer 500 Ω olur. Tek parçayı ölçmek için gerektiğinde devreden ayrılır.",
      "Sanal enerjiyi kes, Ω modunu ve uygun kademeyi seç. Nominal ve örnek tolerans sapmasını karşılaştır."
    ],
    "questions": [
      [
        "Enerjili devrede Ω ölçümü?",
        [
          "Uygun değil",
          "Uygun"
        ],
        0,
        "1 kΩ direnç başka 1 kΩ ile paraleldeyse uçlarından görülen eşdeğer 500 Ω olur. Tek parçayı ölçmek için gerektiğinde devreden ayrılır."
      ],
      [
        "Sanal ölçüm fiziksel cihaz doğrulaması mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "İdeal sayısal modeldir."
      ],
      [
        "Bağlantı değişikliği öncesi?",
        [
          "Enerjiyi kes",
          "Akım girişini kaynağa bağla"
        ],
        0,
        "Enerjisiz güvenli hazırlık gerekir."
      ]
    ],
    "note": "Hesaplanan ve sanal ölçülen sonucu karşılaştır, kademe ve bağlantı seçimini gerekçelendir."
  },
  {
    "key": "volt",
    "id": "edu9-tee-6-6-2",
    "order": [
      6,
      6,
      2
    ],
    "orderText": "6.6.2",
    "title": "Multimetreyle Gerilim Ölçme",
    "pages": [
      212,
      212
    ],
    "goal": "Gerilim iki nokta arasındaki potansiyel farkıdır. DC ve AC modları farklıdır; cihazın uygun gerilim girişi ve aralığı seçilir.",
    "bridge": "Önceki direnç ve devre kanunlarını ölçüm kararlarıyla birleştirelim.",
    "sections": [
      [
        "Çalışma ilkesi",
        "Gerilim iki nokta arasındaki potansiyel farkıdır. DC ve AC modları farklıdır; cihazın uygun gerilim girişi ve aralığı seçilir."
      ],
      [
        "Hesap örneği",
        "12 V DC örneğinde 2 V aralık yetersizdir; 20 V aralık uygundur. DC prob yönü ters olursa işaret değişir. Gerçek cihazın CAT sınıfı ve izin verilen sınırları ayrıca önemlidir."
      ],
      [
        "Sanal deney",
        "Sanal 0–12 V DC kaynağı seç, paralel ölçüm ve prob yönünü değiştir. Şebeke ölçümü yapılmaz."
      ],
      [
        "Güvenlik",
        "Yalnız 0–12 V ideal eğitim ağı. Gerçek cihazın girişleri, enerji kesme, sigorta, güvenli ölçüm ve üretici şartları ayrıca doğrulanır."
      ]
    ],
    "cues": [
      "Gerilim iki nokta arasındaki potansiyel farkıdır. DC ve AC modları farklıdır; cihazın uygun gerilim girişi ve aralığı seçilir.",
      "12 V DC örneğinde 2 V aralık yetersizdir; 20 V aralık uygundur. DC prob yönü ters olursa işaret değişir. Gerçek cihazın CAT sınıfı ve izin verilen sınırları ayrıca önemlidir.",
      "Sanal 0–12 V DC kaynağı seç, paralel ölçüm ve prob yönünü değiştir. Şebeke ölçümü yapılmaz."
    ],
    "questions": [
      [
        "12 V için 2 V kademe?",
        [
          "Yeterli",
          "Yetersiz"
        ],
        1,
        "12 V DC örneğinde 2 V aralık yetersizdir; 20 V aralık uygundur. DC prob yönü ters olursa işaret değişir. Gerçek cihazın CAT sınıfı ve izin verilen sınırları ayrıca önemlidir."
      ],
      [
        "Sanal ölçüm fiziksel cihaz doğrulaması mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "İdeal sayısal modeldir."
      ],
      [
        "Bağlantı değişikliği öncesi?",
        [
          "Enerjiyi kes",
          "Akım girişini kaynağa bağla"
        ],
        0,
        "Enerjisiz güvenli hazırlık gerekir."
      ]
    ],
    "note": "Hesaplanan ve sanal ölçülen sonucu karşılaştır, kademe ve bağlantı seçimini gerekçelendir."
  },
  {
    "key": "amp",
    "id": "edu9-tee-6-6-3",
    "order": [
      6,
      6,
      3
    ],
    "orderText": "6.6.3",
    "title": "Multimetreyle Akım Ölçme",
    "pages": [
      212,
      212
    ],
    "goal": "Akım ölçmek için ölçü aleti uygun akım girişiyle ölçülen dala seri yerleştirilir. Akım girişini kaynağa paralel bağlamak tehlikelidir.",
    "bridge": "Önceki direnç ve devre kanunlarını ölçüm kararlarıyla birleştirelim.",
    "sections": [
      [
        "Çalışma ilkesi",
        "Akım ölçmek için ölçü aleti uygun akım girişiyle ölçülen dala seri yerleştirilir. Akım girişini kaynağa paralel bağlamak tehlikelidir."
      ],
      [
        "Hesap örneği",
        "12 V ve 1 kΩ için 12 mA hesaplanır. Örnek 2 mA aralık aşılır, 20 mA aralık uygundur. Gerçek ölçü aletinde sigorta ve burden gerilimi vardır."
      ],
      [
        "Sanal deney",
        "Sanal seri bağlantı ve akım kanalını seç; yanlış bağlantıda enerji kapalı tutulur. Yönü ters çevirip işareti incele."
      ],
      [
        "Güvenlik",
        "Yalnız 0–12 V ideal eğitim ağı. Gerçek cihazın girişleri, enerji kesme, sigorta, güvenli ölçüm ve üretici şartları ayrıca doğrulanır."
      ]
    ],
    "cues": [
      "Akım ölçmek için ölçü aleti uygun akım girişiyle ölçülen dala seri yerleştirilir. Akım girişini kaynağa paralel bağlamak tehlikelidir.",
      "12 V ve 1 kΩ için 12 mA hesaplanır. Örnek 2 mA aralık aşılır, 20 mA aralık uygundur. Gerçek ölçü aletinde sigorta ve burden gerilimi vardır.",
      "Sanal seri bağlantı ve akım kanalını seç; yanlış bağlantıda enerji kapalı tutulur. Yönü ters çevirip işareti incele."
    ],
    "questions": [
      [
        "Akım ölçümünde doğru bağlantı?",
        [
          "Seri",
          "Paralel"
        ],
        0,
        "12 V ve 1 kΩ için 12 mA hesaplanır. Örnek 2 mA aralık aşılır, 20 mA aralık uygundur. Gerçek ölçü aletinde sigorta ve burden gerilimi vardır."
      ],
      [
        "Sanal ölçüm fiziksel cihaz doğrulaması mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "İdeal sayısal modeldir."
      ],
      [
        "Bağlantı değişikliği öncesi?",
        [
          "Enerjiyi kes",
          "Akım girişini kaynağa bağla"
        ],
        0,
        "Enerjisiz güvenli hazırlık gerekir."
      ]
    ],
    "note": "Hesaplanan ve sanal ölçülen sonucu karşılaştır, kademe ve bağlantı seçimini gerekçelendir."
  },
  {
    "key": "equiv",
    "id": "edu9-tee-u6-app1",
    "order": 1,
    "orderText": "Uygulama 6.1",
    "title": "Dirençli Devrelerde Eşdeğer Direnç Ölçümleri",
    "pages": [
      213,
      215
    ],
    "goal": "Seri, paralel ve karışık direnç ağlarında iki uçtan görülen eşdeğer direnç farklıdır.",
    "bridge": "Önceki direnç ve devre kanunlarını ölçüm kararlarıyla birleştirelim.",
    "sections": [
      [
        "Çalışma ilkesi",
        "Seri, paralel ve karışık direnç ağlarında iki uçtan görülen eşdeğer direnç farklıdır."
      ],
      [
        "Hesap örneği",
        "Kaynak uygulamasındaki 1, 2,2, 3,3, 4,7 ve 5,6 kΩ değerleri kullanılabilir. Beşinin seri toplamı 16,8 kΩ. Paralel ve karışık örnekler burada özgün bağlantı ağıdır; kitaptaki farklı ağın sonuçlarıyla özdeş değildir."
      ],
      [
        "Sanal deney",
        "Her direnç için varsayılan ±%5 tolerans senaryosu ve nominal değer arasında seçim yap. Eşdeğer direnci hesapla ve sanal ölçüm kaydı oluştur."
      ],
      [
        "Güvenlik",
        "Yalnız 0–12 V ideal eğitim ağı. Gerçek cihazın girişleri, enerji kesme, sigorta, güvenli ölçüm ve üretici şartları ayrıca doğrulanır."
      ]
    ],
    "cues": [
      "Seri, paralel ve karışık direnç ağlarında iki uçtan görülen eşdeğer direnç farklıdır.",
      "Kaynak uygulamasındaki 1, 2,2, 3,3, 4,7 ve 5,6 kΩ değerleri kullanılabilir. Beşinin seri toplamı 16,8 kΩ. Paralel ve karışık örnekler burada özgün bağlantı ağıdır; kitaptaki farklı ağın sonuçlarıyla özdeş değildir.",
      "Her direnç için varsayılan ±%5 tolerans senaryosu ve nominal değer arasında seçim yap. Eşdeğer direnci hesapla ve sanal ölçüm kaydı oluştur."
    ],
    "questions": [
      [
        "Beş direncin seri toplamı?",
        [
          "16,8 kΩ",
          "1,68 kΩ"
        ],
        0,
        "Kaynak uygulamasındaki 1, 2,2, 3,3, 4,7 ve 5,6 kΩ değerleri kullanılabilir. Beşinin seri toplamı 16,8 kΩ. Paralel ve karışık örnekler burada özgün bağlantı ağıdır; kitaptaki farklı ağın sonuçlarıyla özdeş değildir."
      ],
      [
        "Sanal ölçüm fiziksel cihaz doğrulaması mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "İdeal sayısal modeldir."
      ],
      [
        "Bağlantı değişikliği öncesi?",
        [
          "Enerjiyi kes",
          "Akım girişini kaynağa bağla"
        ],
        0,
        "Enerjisiz güvenli hazırlık gerekir."
      ]
    ],
    "note": "Hesaplanan ve sanal ölçülen sonucu karşılaştır, kademe ve bağlantı seçimini gerekçelendir."
  },
  {
    "key": "single",
    "id": "edu9-tee-u6-app2",
    "order": 2,
    "orderText": "Uygulama 6.2",
    "title": "Tek Dirençli Devrede Akım ve Gerilim Ölçümleri",
    "pages": [
      216,
      218
    ],
    "goal": "Aynı dirençte kaynak gerilimi arttığında akım artar; sabit gerilimde direnç büyüdüğünde akım azalır.",
    "bridge": "Önceki direnç ve devre kanunlarını ölçüm kararlarıyla birleştirelim.",
    "sections": [
      [
        "Çalışma ilkesi",
        "Aynı dirençte kaynak gerilimi arttığında akım artar; sabit gerilimde direnç büyüdüğünde akım azalır."
      ],
      [
        "Hesap örneği",
        "1 kΩ için 0, 6 ve 12 V değerlerinde sırasıyla 0, 6 ve 12 mA. 12 V ve 10 kΩ için 1,2 mA."
      ],
      [
        "Sanal deney",
        "Kaynak ve direnç seçimini değiştirerek V ve I modlarında ayrı gözlemler kaydet. Tahmini ölçümden önce yaz."
      ],
      [
        "Güvenlik",
        "Yalnız 0–12 V ideal eğitim ağı. Gerçek cihazın girişleri, enerji kesme, sigorta, güvenli ölçüm ve üretici şartları ayrıca doğrulanır."
      ]
    ],
    "cues": [
      "Aynı dirençte kaynak gerilimi arttığında akım artar; sabit gerilimde direnç büyüdüğünde akım azalır.",
      "1 kΩ için 0, 6 ve 12 V değerlerinde sırasıyla 0, 6 ve 12 mA. 12 V ve 10 kΩ için 1,2 mA.",
      "Kaynak ve direnç seçimini değiştirerek V ve I modlarında ayrı gözlemler kaydet. Tahmini ölçümden önce yaz."
    ],
    "questions": [
      [
        "12 V ve 10 kΩ için akım?",
        [
          "12 mA",
          "1,2 mA"
        ],
        1,
        "1 kΩ için 0, 6 ve 12 V değerlerinde sırasıyla 0, 6 ve 12 mA. 12 V ve 10 kΩ için 1,2 mA."
      ],
      [
        "Sanal ölçüm fiziksel cihaz doğrulaması mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "İdeal sayısal modeldir."
      ],
      [
        "Bağlantı değişikliği öncesi?",
        [
          "Enerjiyi kes",
          "Akım girişini kaynağa bağla"
        ],
        0,
        "Enerjisiz güvenli hazırlık gerekir."
      ]
    ],
    "note": "Hesaplanan ve sanal ölçülen sonucu karşılaştır, kademe ve bağlantı seçimini gerekçelendir."
  },
  {
    "key": "multi",
    "id": "edu9-tee-u6-app3",
    "order": 3,
    "orderText": "Uygulama 6.3",
    "title": "Çok Dirençli Devrelerde Akım ve Gerilim Ölçümleri",
    "pages": [
      219,
      221
    ],
    "goal": "Seri ağda gerilimler, paralel ağda akımlar, karışık ağda her iki ilişki birlikte kullanılır.",
    "bridge": "Önceki direnç ve devre kanunlarını ölçüm kararlarıyla birleştirelim.",
    "sections": [
      [
        "Çalışma ilkesi",
        "Seri ağda gerilimler, paralel ağda akımlar, karışık ağda her iki ilişki birlikte kullanılır."
      ],
      [
        "Hesap örneği",
        "1 kΩ ve 2,2 kΩ seri bağlıysa 12 V/3,2 kΩ=3,75 mA. Karışık örnekte 1 kΩ ortak seri, 2,2 ve 4,7 kΩ ayrı dallardır."
      ],
      [
        "Sanal deney",
        "İki dal anahtarını değiştir. Dal gerilimlerini ve akımlarını ayrı problarla incele; hesaplanan güç dengesi ve düğüm akım toplamını karşılaştır."
      ],
      [
        "Güvenlik",
        "Yalnız 0–12 V ideal eğitim ağı. Gerçek cihazın girişleri, enerji kesme, sigorta, güvenli ölçüm ve üretici şartları ayrıca doğrulanır."
      ]
    ],
    "cues": [
      "Seri ağda gerilimler, paralel ağda akımlar, karışık ağda her iki ilişki birlikte kullanılır.",
      "1 kΩ ve 2,2 kΩ seri bağlıysa 12 V/3,2 kΩ=3,75 mA. Karışık örnekte 1 kΩ ortak seri, 2,2 ve 4,7 kΩ ayrı dallardır.",
      "İki dal anahtarını değiştir. Dal gerilimlerini ve akımlarını ayrı problarla incele; hesaplanan güç dengesi ve düğüm akım toplamını karşılaştır."
    ],
    "questions": [
      [
        "Paralel düğümde kaynak akımı?",
        [
          "Dal akımlarının toplamı",
          "Dal akımlarının farkı her zaman"
        ],
        0,
        "1 kΩ ve 2,2 kΩ seri bağlıysa 12 V/3,2 kΩ=3,75 mA. Karışık örnekte 1 kΩ ortak seri, 2,2 ve 4,7 kΩ ayrı dallardır."
      ],
      [
        "Sanal ölçüm fiziksel cihaz doğrulaması mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "İdeal sayısal modeldir."
      ],
      [
        "Bağlantı değişikliği öncesi?",
        [
          "Enerjiyi kes",
          "Akım girişini kaynağa bağla"
        ],
        0,
        "Enerjisiz güvenli hazırlık gerekir."
      ]
    ],
    "note": "Hesaplanan ve sanal ölçülen sonucu karşılaştır, kademe ve bağlantı seçimini gerekçelendir."
  }
];
