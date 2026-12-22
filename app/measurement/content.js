window.EDU_MEASURE=[
  {
    "key": "volt",
    "id": "edu9-tee-4-3",
    "order": [
      4,
      3
    ],
    "orderText": "4.3",
    "title": "Voltmetreyle Gerilim Ölçümleri",
    "pages": [
      92,
      95
    ],
    "goal": "Voltmetrenin görevini ve paralel bağlantısını açıkla; gerilim birimlerini dönüştür ve AC/DC deneyinde yük açıkken göstergeyi yorumla.",
    "bridge": "Önceki dersin ölçme alanı ve doğruluk kavramlarını gerçek devre davranışıyla ilişkilendirelim.",
    "sections": [
      [
        "Kitap kapsamı · Voltmetrenin görevi ve bağlantısı",
        "Voltmetre, iki nokta arasındaki gerilim farkını ölçer. Şemada daire içindeki V ile gösterilir; DC ve AC devrelerinde ölçülecek iki nokta arasına paralel bağlanır. Gerçek cihazın ölçüm kademesi ve girişleri üretici yönergesine göre seçilir."
      ],
      [
        "Kitap kapsamı · Gerilim birimleri",
        "Kilo (k) bin katı, mili (m) binde biri anlamına gelir: 1 kV = 1000 V, 1 V = 1000 mV. Birimi dönüştürürken aynı gerilimi başka bir ölçekle yazarız."
      ],
      [
        "Kitap kapsamı · Dönüşüm örneği",
        "Örnek olarak 5 kV = 5000 V; 2500 mV = 2,5 V; 0,75 V = 750 mV. Önce kademenin çarpanını belirle, sonra sayıyı uygun yönde 1000 ile çarp veya böl."
      ],
      [
        "Kitap kapsamı · AC/DC uygulamasında yük anahtarı",
        "Kitap deneyinde önce S1 ve S2 kapatılır ve voltmetrenin gösterdiği değer okunur. S2 açılınca yük akımı kesilir ve lamba söner. S1 kapalı kaldığı için voltmetrenin bağlı olduğu iki nokta arasında kaynak gerilimi sürer. Aynı gözlem DC ve AC için ayrı ayrı yapılır."
      ],
      [
        "Özgün pekiştirme · İki anahtarı karşılaştır",
        "Sanal DC kaynak 12 V ve yük 24 Ω olsun. S1 ile S2 kapalıyken ideal voltmetre 12 V, yük akımı 0,5 A gösterir. S2 açılırsa yük akımı 0 A olur, voltmetre 12 V göstermeyi sürdürür. S1 de açıldığında iki anahtarın ayırdığı ölçüm düğümü ideal modelde yalıtılmış kalır ve gerilimi tanımsız olabilir."
      ],
      [
        "Özgün pekiştirme · Okumayı yorumla",
        "DC ölçümünde uçların yönü gösterge işaretini etkileyebilir; AC ölçümünde ekranda çoğunlukla etkin değer okunur. Açık yük anahtarı, voltmetrenin uçlarında gerilim bulunmadığını tek başına kanıtlamaz. İki nokta arasındaki değeri ve gerçek cihazın özelliklerini ayrıca değerlendir."
      ],
      [
        "Sanal model sınırı · Uygulama koşulları",
        "Kitaptaki 12 V DC ve 230 V AC deney düzeneği burada düşük gerilimli sanal kaynakla sadeleştirilmiştir. Simülasyon, gerçek şebeke bağlantısı veya ölçüm izni değildir; üretici kılavuzu ve öğretmen gözetimi gerekir."
      ]
    ],
    "cues": [
      "S2 yükü ayırır. S1 bağlı kaldığında ölçüm noktaları kaynak uçlarına bağlı kalır.",
      "Voltmetre iki düğüm arasındaki potansiyel farkı ölçer. Paralel bağlanır; ideal giriş direnci sonsuzdur, gerçek cihazın giriş direnci sonludur.",
      "Kitap şemasında S1 ölçme düğümünü, S2 yükü kontrol eder. S1 kapalı ve S2 açıkken ideal voltmetre kaynak gerilimini gösterirken yük akımı sıfırdır. İki anahtar açıkken tamamen yalıtılmış ölçüm düğümü tanımsız olabilir.",
      "DC polaritesi ve AC etkin değer farklı ölçümlerdir. 1 kV=1000 V; 1 V=1000 mV. 350 mV=0,35 V."
    ],
    "questions": [
      ["Özgün pekiştirme · S1 kapalı, S2 açık, kaynak 12 V. İdeal voltmetre ne gösterir?", ["12 V", "0 V", "24 V"], 0, "S2 yalnız yük yolunu keser. Voltmetre kaynak düğümleri arasında kalır."],
      ["Özgün pekiştirme · Aynı durumda yük akımı kaçtır?", ["0,5 A", "0 A", "12 A"], 1, "Yük yolu açık olduğu için ideal yük akımı sıfırdır."],
      ["Özgün pekiştirme · DC voltmetre uçları ters bağlanırsa işaret nasıl değişir?", ["Değişmez", "Tersine döner"], 1, "Aynı iki düğümün potansiyel farkı ters yönde okunur."],
      [
        "Kitap kapsamı uyarlaması · Voltmetre bağlantısı?",
        [
          "Paralel",
          "Seri"
        ],
        0,
        "İki düğümün farkını okur."
      ],
      [
        "Kitap uygulaması uyarlaması · S1 kapalı ve S2 açıkken ne olabilir?",
        [
          "Daima sıfır",
          "Kaynak gerilimi"
        ],
        1,
        "Ölçüm düğümü yük anahtarından önce."
      ],
      [
        "Özgün pekiştirme · 350 mV kaç V?",
        [
          "0,35",
          "350"
        ],
        0,
        "1000'e böl."
      ],
      [
        "Özgün pekiştirme · Açık anahtar gerilimsizlik kanıtı mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Gerilim ayrıca doğrulanır."
      ],
      [
        "Kitap örneği uyarlaması · 5 kV kaç V eder?",
        ["500 V", "5000 V", "0,005 V"],
        1,
        "1 kV = 1000 V olduğundan 5 × 1000 = 5000 V."
      ],
      [
        "Kitap örneği uyarlaması · 2500 mV kaç V eder?",
        ["25 V", "250 V", "2,5 V"],
        2,
        "1000 mV = 1 V; 2500 mV ÷ 1000 = 2,5 V."
      ],
      [
        "Kitap örneği uyarlaması · 0,75 V kaç mV eder?",
        ["750 mV", "75 mV", "7500 mV"],
        0,
        "1 V = 1000 mV; 0,75 × 1000 = 750 mV."
      ],
      [
        "Kitaptaki Sıra Sizde uyarlaması · 380 V kaç kV eder?",
        ["0,38 kV", "3,8 kV", "3800 kV"],
        0,
        "1 kV = 1000 V; 380 V ÷ 1000 = 0,38 kV."
      ],
      [
        "Kitaptaki Sıra Sizde uyarlaması · 0,60 V kaç mV eder?",
        ["600 mV", "60 mV", "6000 mV"],
        0,
        "0,60 V × 1000 = 600 mV."
      ],
      [
        "Kitaptaki Sıra Sizde uyarlaması · 0,22 kV kaç V eder?",
        ["220 V", "22 V", "2200 V"],
        0,
        "0,22 kV × 1000 = 220 V."
      ]
    ],
    "note": "S2 açıkken voltmetre ile yük akımını karşılaştır.",
    "assessmentLabel": "Kitap örnekleri ve Sıra Sizde uyarlamaları + özgün pekiştirme",
    "kind": "measurement",
    "app": {
      "order": 2,
      "pages": [
        93,
        95
      ],
      "title": "Gerilim ölçme uygulaması"
    }
  },
  {
    "key": "amp",
    "id": "edu9-tee-4-4",
    "order": [
      4,
      4
    ],
    "orderText": "4.4",
    "title": "Ampermetreyle Akım Ölçümleri",
    "pages": [
      96,
      96
    ],
    "goal": "Ampermetrenin görevini, sembolünü ve AC/DC devresinde seri bağlantısını açıkla; paralel kollardaki toplam akımı karşılaştır.",
    "bridge": "Bir önceki ölçüm yönteminden yola çıkarak bu büyüklüğü ortak sanal tezgâhta inceleyelim.",
    "sections": [
      [
        "Kitap kapsamı · Ampermetrenin görevi ve bağlantısı",
        "Ampermetre akımı ölçer; şemada daire içindeki A ile gösterilir. Hem DC hem AC devresinde, ölçülecek akımın geçtiği kola seri bağlanır. İdeal ampermetrenin iç direnci sıfır kabul edilir; gerçek cihazın doğru girişi ve kademesi kullanım kılavuzuna göre seçilir."
      ],
      [
        "Kitap kapsamı · Akımın temel davranışları",
        "DC devresinde geleneksel akım yönü dış devrede pozitiften negatife kabul edilir; metallerde elektron hareketi ters yöndedir. AC devresinde akım yönü periyodik olarak değişir. Akım için kapalı devre yolu gerekir. Değeri gerilim ve dirence bağlıdır; paralel kollara bölünür. Akım iletkende ısı, çevresinde manyetik alan oluşturabilir; uygun elemanlarda ışık ve kimyasal etkiler de görülebilir."
      ],
      [
        "Kitap kapsamı · İki paralel yüklü uygulama",
        "Kitaptaki DC ve AC deneylerinde S1 ilk lamba dalını, S2 ikinci dalı kontrol eder. Ampermetre, dallanma öncesindeki ana hatta seri bağlıdır. Önce bir dalı, sonra iki dalı birlikte gözlemle. Ana akım, çalışan kolların akımları toplamıdır. Eşit iki yükte ikinci dal devreye girince toplam akım iki katına çıkar."
      ],
      [
        "Özgün pekiştirme ve model sınırı",
        "12 V ideal kaynak ve 24 Ω direnç modelinde tek dal 0,5 A, iki eşit paralel dal toplam 1 A çeker. Bu hesap kitaptaki 10 W LED’lerin gerçek sürücü davranışı değildir; yalnızca dal eklenince toplam akımın neden arttığını gösterir. Kitabın 230 V AC devresi burada gerçek gerilimle modellenmez; sanal AC deneyi düşük gerilim sınırında kalır."
      ],
      [
        "Özgün pekiştirme · Kitap ve sanal tezgâh anahtarları",
        "Sanal tezgâhta S1 ana beslemeyi kontrol eder. Kitaptaki iki yük anahtarı sanal tezgâhta S2 ve S3 olarak gösterilir. Sanal enerji verilmiş, S1 kontağı kapalı (1) ve kaynak 12 V iken her 24 Ω ideal dal 0,5 A çeker. S2 ve S3 ikisi açıkken ana akım 0 A olur. Yalnız biri kapalıyken 0,5 A, ikisi de kapalıyken 1 A okunur. Bir dal açıldığında diğer kapalı dalın akımı 0,5 A olarak kalır."
      ]
    ],
    "cues": [
      "Ampermetre akım yoluna seri bağlanır. İdeal iç direnci sıfırdır. Gerçek akım girişini kaynağa doğrudan paralel bağlamak tehlikeli kısa devre oluşturabilir; sanal deney bunu engeller.",
      "DC dış devresinde geleneksel akım yönü pozitiften negatife kabul edilir. Metalde elektron hareketi ters yönlüdür. AC'de akım yönü değişir. Akım ısıl ve manyetik etkiler oluşturur.",
      "12 V ideal kaynakta 24 Ω yük 0,5 A çeker. İkinci eşit paralel yük eklenirse ana akım 1 A olur. Her dalın gerilimi aynı kalır."
    ],
    "questions": [
      [
        "Kitap kapsamı uyarlaması · Ampermetre nasıl bağlanır?",
        [
          "Paralel",
          "Seri"
        ],
        1,
        "Akım cihazdan geçer."
      ],
      [
        "Özgün pekiştirme · 12 V/24 Ω?",
        [
          "0,5 A",
          "2 A"
        ],
        0,
        "I=U/R."
      ],
      [
        "Kitap uygulaması uyarlaması · İkinci eşit paralel dal eklenirse ana akım?",
        [
          "Toplam akım yarısı",
          "Toplam akım iki katı"
        ],
        1,
        "Dalların akımları toplanır."
      ],
      [
        "Özgün güvenlik pekiştirmesi · Akım girişi doğrudan kaynağa?",
        [
          "Bağlanmaz",
          "Bağlanır"
        ],
        0,
        "Kısa devre riski."
      ],
      [
        "Kitaptaki akım özelliklerine göre paralel devrede toplam akım nasıl oluşur?",
        ["Kol akımlarının toplamıdır", "Her zaman tek kol akımına eşittir", "Kollar açılsa da değişmez"],
        0,
        "Akım paralel kollara bölünür; ana hatta ölçülen toplam, çalışan kol akımlarının toplamıdır."
      ],
      [
        "Kitap uygulamasındaki iki eşit ideal 24 Ω sanal dal, 12 V kaynağa paralel bağlanırsa ampermetre ana hatta yaklaşık ne okur?",
        ["1 A", "0,5 A", "24 A"],
        0,
        "Her dal 12/24 = 0,5 A çeker; ana hat toplamı 0,5 + 0,5 = 1 A olur. Bu, kitap uygulamasının ideal dirençli sanal uyarlamasıdır."
      ],
      [
        "Özgün pekiştirme · 12 V/24 Ω sanal tezgâhta S1 ve S3 kapalı, S2 açık. Ana ampermetre ne okur?",
        ["0 A", "1 A", "0,5 A"],
        2,
        "Yalnız ikinci dal çalışır. Ana akım 12/24 = 0,5 A olur."
      ],
      [
        "Özgün pekiştirme · İki eşit paralel dal çalışırken bir dal açılırsa diğer dalın akımı nasıl değişir?",
        ["İki katına çıkar", "Aynı kalır", "Sıfır olur"],
        1,
        "İdeal kaynak gerilimi sabittir. Diğer dalın direnci değişmediği için akımı aynı kalır. Ana akım ise azalır."
      ]
    ],
    "note": "Sanal enerji verilmiş ve S1 kontağı kapalı (1) iken S2/S3 için dört açık-kapalı durumunu tahmin et. Ölçümleri gözlem kaydına al ve toplam akımı karşılaştır.",
    "assessmentLabel": "Kitap uygulamasının uyarlanmış soruları + özgün pekiştirme",
    "kind": "measurement",
    "app": {
      "order": 3,
      "pages": [
        98,
        100
      ],
      "title": "Akım ölçme uygulaması"
    }
  },
  {
    "key": "units",
    "id": "edu9-tee-4-4-1",
    "order": [
      4,
      4,
      1
    ],
    "orderText": "4.4.1",
    "title": "Akım Birim Dönüşümleri",
    "pages": [
      96,
      96
    ],
    "goal": "kA, A, mA ve µA arasında doğru yönde dönüşüm yapmak; sanal ampermetre okumasının farklı birimlerde aynı akımı anlattığını göstermek.",
    "bridge": "Önceki derste ampermetreyle akımı ölçtün. Şimdi aynı akımı farklı birimlerle ifade ederek cihazın gösterdiği sayıyı doğru yorumlayalım.",
    "sections": [
      [
        "Kitap kapsamı · Akım birimleri",
        "Akımın temel birimi amperdir (A). Büyük akımlarda kiloamper (kA), küçük akımlarda miliamper (mA) ve mikroamper (µA) kullanılır. 1 kA = 1000 A, 1 A = 1000 mA, 1 mA = 1000 µA ve 1 µA = 0,000001 A. Birim değişirken fiziksel akım aynı kalır."
      ],
      [
        "Kitap örnekleri · Dönüşümler",
        "Kitap kapsamındaki örneklerin sonuçları: 3,5 kA = 3500 A; 750 mA = 0,75 A; 2,4 A = 2400 mA; 320 µA = 0,32 mA."
      ],
      [
        "Özgün pekiştirme · Dönüşüm yönünü belirle",
        "Birimleri büyükten küçüğe kA, A, mA, µA olarak sırala. Her bir adımda küçük birime geçerken sayıyı 1000 ile çarp, büyük birime geçerken 1000’e böl. Örneğin 320 µA, iki adımda 320 ÷ 1000 ÷ 1000 = 0,000320 A olur. Sonucu ters dönüşümle kontrol edebilirsin."
      ],
      [
        "Özgün pekiştirme · Eşdeğer gösterim",
        "0,5 A ve 500 mA aynı akımdır. Birim dönüşümü cihazın gerçek doğruluğunu artırmaz."
      ],
      [
        "Özgün pekiştirme · Birim ve kademe seçimi",
        "Sanal tezgâhta 12 V ve bir adet 24 Ω yük seçildiğinde, devre enerjili ve yük yolu kapalıysa ana akım 0,5 A olur. Ölçümü “Gösterge değerini aktar” ile dönüştürücüye al. Hedef birim olarak mA seçersen 500 mA, µA seçersen 500 000 µA okursun. İkinci aynı yükü devreye alınca ana akım 1 A olur. Bu örnek ideal düşük gerilimli sanal modeldir. Gerçek cihazın uygun ölçüm aralığı ve giriş sınırları ayrıca değerlendirilir."
      ]
    ],
    "cues": [
      "1 kA=1000 A, 1 A=1000 mA, 1 mA=1000 µA. Fiziksel değer aynı kalırken sayı değişir.",
      "Önce amper cinsinden yaz, sonra hedef birime geç. 420 µA=0,000420 A=0,42 mA.",
      "0,5 A ve 500 mA aynı akımdır. Birim dönüşümü cihazın gerçek doğruluğunu artırmaz."
    ],
    "questions": [
      [
        "Kitap örneği uyarlaması · 750 mA?",
        [
          "0,75 A",
          "750 A"
        ],
        0,
        "1000'e böl."
      ],
      [
        "Kitap örneği uyarlaması · 2,4 A?",
        [
          "2,4 mA",
          "2400 mA"
        ],
        1,
        "1000 ile çarp."
      ],
      [
        "Özgün pekiştirme · 420 µA?",
        [
          "0,42 mA",
          "420 mA"
        ],
        0,
        "1000'e böl."
      ],
      [
        "Özgün pekiştirme · 1,8 kA?",
        [
          "1,8 A",
          "1800 A"
        ],
        1,
        "1000 ile çarp."
      ],
      [
        "Kitap örneği uyarlaması · 3,5 kA kaç A eder?",
        ["3500 A", "350 A", "0,0035 A"],
        0,
        "1 kA = 1000 A; 3,5 × 1000 = 3500 A."
      ],
      [
        "Kitap örneği uyarlaması · 320 µA kaç mA eder?",
        ["0,32 mA", "3,2 mA", "320 mA"],
        0,
        "1 mA = 1000 µA; 320 ÷ 1000 = 0,32 mA."
      ],
      [
        "Özgün pekiştirme · 0,5 A kaç µA eder?",
        ["500 µA", "500 000 µA", "0,0005 µA"],
        1,
        "A’dan mA’ya ve oradan µA’ya iki adım vardır: 0,5 × 1000 × 1000 = 500 000 µA."
      ],
      [
        "Özgün pekiştirme · 0,002 A ile 2 mA karşılaştırıldığında hangisi doğrudur?",
        ["0,002 A daha büyüktür", "2 mA daha büyüktür", "İki değer eşittir"],
        2,
        "0,002 A × 1000 = 2 mA. Birim seçimi akımın büyüklüğünü değiştirmez."
      ]
    ],
    "note": "Bir ve iki paralel yükün ampermetre okumalarını dönüştürücüye aktar; A, mA ve µA değerlerini karşılaştır. Sonucu ters dönüşümle doğrula.",
    "assessmentLabel": "Kitap örneklerinin uyarlanmış soruları + özgün pekiştirme",
    "kind": "measurement",
    "app": null
  },
  {
    "key": "clamp",
    "id": "edu9-tee-4-4-2",
    "order": [
      4,
      4,
      2
    ],
    "orderText": "4.4.2",
    "title": "Pens Ampermetreyle Akım Ölçümü",
    "pages": [
      97,
      97
    ],
    "goal": "Seri ampermetre ile pens ampermetreyi karşılaştır, tek ve çift iletkeni çevreleyen pensin okumasını yorumla ve AC/DC sensör uyumunu ayırt et.",
    "bridge": "Önceki derste akımı ampermetreyle ölçtün ve birimleri dönüştürdün. Şimdi iletkenin çevresindeki manyetik alanın aynı akımı nasıl ölçmemize yardım ettiğini inceleyelim.",
    "sections": [
      [
        "Kitap kapsamı · Pens ampermetrenin görevi",
        "Pens ampermetre, üzerinden akım geçen iletkenin çevresindeki manyetik alanı algılayarak akım değerini gösterir. Ölçmek için iletkenin elektriksel devre yolunu kesmesi gerekmez."
      ],
      [
        "Kitap kapsamı · Tek iletken",
        "Normal yük akımını ölçerken pensin çenesi uygun tek iletkeni çevreler. Tek gidiş iletkenini çevreleyen ideal pens, bu iletkenden geçen akımı algılar."
      ],
      [
        "Kitap kapsamı · İki yöntemin farkı",
        "Normal ampermetre akım yoluna seri bağlanır. Pens ampermetre ise tek iletkeni çevreleyerek akımı algılar. İki cihaz da aynı kolun akımını ölçebilir, fakat bağlantı yöntemleri farklıdır."
      ],
      [
        "Kitap kapsamı · Gidiş ve dönüş iletkeni uyarısı",
        "Normal yük akımını ölçmek için gidiş ve dönüş iletkenlerini birlikte pensin içine alma. İki iletkenden eşit büyüklükte ve zıt yönde akım geçiyorsa oluşturdukları manyetik etkiler birbirini götürür."
      ],
      [
        "Özgün pekiştirme · Sensör türü ve güvenlik",
        "Akım trafolu pens değişen manyetik akıyı algılar. Bu nedenle sürekli DC akımı ölçemez. Uygun Hall etkili bir cihaz sabit manyetik alanı da algılayabilir. Sanal tezgâhtaki AC/DC ideal Hall ve yalnız AC akım trafolu seçenekleri bu farkı gösterir. Gerçek cihazın AC/DC uygunluğu üretici bilgisine bağlıdır. Sıfır gösterge gerilimsizlik kanıtı değildir. Kaçak akım ölçümü ayrı uygun cihaz ve yöntem gerektirir."
      ],
      [
        "Özgün pekiştirme · Sanal pensle ölçümleri karşılaştır",
        "12 V sanal kaynak ve 24 Ω yükte, sanal enerji verilmiş ve S1 ile S2 kontakları kapalıyken akım 0,5 A olur. DC ve ideal Hall sensörüyle tek gidiş iletkeni 0,5 A, gidiş ve dönüş birlikte 0 A gösterir. Sinüzoidal AC kaynağın etkin gerilimi 12 V iken ideal AC akım trafolu sensör de tek iletkende 0,5 A etkin değerini gösterir. Aynı sensörü DC kaynağa seçtiğinde ölçüm geçersiz olur. Pensin okuması 0 A iken devrede hâlâ 0,5 A akım geçebilir. Sahnedeki pens ve iki iletken ayrı bir algılama incelemesidir. Çene içi seçimi devrenin yük bağlantısını değiştirmez. Bu karşılaştırma yalnız düşük gerilimli sanal tezgâh içindir."
      ]
    ],
    "cues": [
      "Pens akımı, iletken çevresindeki manyetik alan aracılığıyla algılar. Akım trafolu sensör AC için uygundur. Uygun Hall sensörü DC de ölçebilir.",
      "Tek gidiş iletkenini çevreleyen ideal pens o iletkenin akımını gösterir. AC için etkin değer kullanılır.",
      "Eşit zıt yönlü gidiş ve dönüş aynı çenede ise net ideal ölçüm sıfırdır. Bu, yük akımının sıfır olduğu veya gerilim bulunmadığı anlamına gelmez."
    ],
    "questions": [
      [
        "Kitap kapsamı uyarlaması · Normal yük akımı pensle nasıl ölçülür?",
        [
          "Gidiş ve dönüş birlikte",
          "Tek iletken"
        ],
        1,
        "Zıt akımlar iptal olabilir."
      ],
      [
        "Kitap uyarısı uyarlaması · +I−I?",
        [
          "0",
          "2I"
        ],
        0,
        "İşaretli toplam."
      ],
      [
        "Özgün teknik pekiştirme · Her pens DC ölçer mi?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Sensör tipine bağlı."
      ],
      [
        "Sıfır gösterge gerilimsizlik kanıtı mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Gerilim farklı büyüklüktür."
      ],
      [
        "Kitaptaki karşılaştırmaya göre pens ampermetrenin önemli farkı nedir?",
        ["Akım ölçmek için devreyi açmadan tek iletkeni çeneye alabilir", "Ampermetreden farklı olarak hiçbir iletken çevrelemez", "Her tür akımı her koşulda ölçer"],
        0,
        "Pens iletken çevresindeki manyetik alanı algılar; normal ampermetre gibi devreye seri sokulması gerekmez. Uygun ölçüm için tek iletken alınır."
      ],
      [
        "Özgün pekiştirme · Sanal devrede 0,5 A yük akımı varken Hall pensi gidiş ve dönüşü birlikte çevreliyor. Ne okunur?",
        ["1 A", "0 A", "0,5 A"],
        1,
        "Eşit ve zıt yönlü akımların manyetik etkileri birbirini götürür. Yük akımı 0,5 A olarak kalabilir."
      ],
      [
        "Özgün pekiştirme · Yalnız AC akım trafolu pens DC kaynağa seçilirse gösterge nasıl yorumlanır?",
        ["Kesin olarak akım yoktur", "Akım DC olduğu için iki katına çıkar", "Ölçüm geçersizdir"],
        2,
        "Akım trafolu sensör sürekli DC akımını ölçemez. Uyumsuz ölçümün geçersiz olması, sıfır akım anlamına gelmez."
      ]
    ],
    "note": "Sanal tezgâhta AC/DC ideal Hall ve yalnız AC akım trafolu seçeneklerini, tek gidiş ve gidiş+dönüş konumlarında karşılaştır. Kaynak akımı ile pens okumasını ayrı kaydet. Sıfır okumanın ve geçersiz ölçümün farkını açıkla.",
    "assessmentLabel": "Kitap karşılaştırma ve uyarısının uyarlanmış soruları + özgün pekiştirme",
    "kind": "measurement",
    "app": null
  },
  {
    "key": "freq",
    "id": "edu9-tee-4-5",
    "order": [
      4,
      5
    ],
    "orderText": "4.5",
    "title": "Frekansmetreyle Frekans Ölçümü",
    "pages": [
      101,
      103
    ],
    "goal": "Frekans ve periyodu birimleriyle ilişkilendir; AC frekansını paralel bağlı frekansmetreyle yorumla ve sabit DC’de frekans olmadığını açıkla.",
    "bridge": "Bir önceki ölçüm yönteminden yola çıkarak bu büyüklüğü ortak sanal tezgâhta inceleyelim.",
    "sections": [
      [
        "Kitap kapsamı · Frekans ve periyot",
        "AC dalgasının bir tam çevrimi bir periyottur; T ile ve saniye cinsinden gösterilir. Bir saniyedeki çevrim sayısı frekanstır; f ile ve hertz (Hz) ile gösterilir. Türkiye’deki 50 Hz şebeke için T = 1/50 s = 0,02 s = 20 ms olur."
      ],
      [
        "Kitap kapsamı · AC/DC ve frekansmetre",
        "Kitapta sabit DC akımının yönü ve değeri değişmediği için frekansı olmadığı açıklanır. AC frekansı frekansmetreyle ölçülür; cihaz devreye paralel bağlanır. Gerçek cihazın ölçüm aralığı ve sinyal türü uygun olmalıdır."
      ],
      [
        "Kitap örnekleri · Frekans birim dönüşümleri",
        "k, M ve G önekleri sırasıyla 10³, 10⁶ ve 10⁹ katı belirtir. Kitap örneklerini doğru çarpanla hesapla: 20 MHz = 20 000 000 Hz; 86 Hz = 0,086 kHz; 4500 kHz = 4,5 MHz; 0,025 GHz = 25 000 kHz. Kitapta iki örneğin sonuç satırındaki üs/sonuç uyuşmazlığı düzeltilmiştir."
      ],
      [
        "Kitap uygulaması · Yük anahtarı ve frekans",
        "Kitabın şemasında S1 frekansmetre ölçüm düğümünü, S2 lambayı kontrol eder. S1 ve S2 kapalıyken lamba yanar. S2 açılınca lamba söner; S1 kapalı ve AC kaynak mevcutsa ideal frekansmetre kaynak frekansını okumayı sürdürür. Yükün açılması kaynak frekansını değiştirmez."
      ],
      [
        "Özgün pekiştirme · Farklı frekansta periyot",
        "Şebeke dışındaki sinüzoidal bir 60 Hz kaynakta T = 1/60 s ≈ 16,67 ms olur. Bu ek örnek Türkiye’deki kitap uygulamasının 50 Hz değerinden farklıdır."
      ],
      [
        "Sanal model sınırı · AC deney",
        "Kitapta 230 V AC kaynaklı uygulama yer alır. Bu uygulamadaki grafik ve ölçüm yalnızca sanal düşük gerilimli AC modelidir; gerçek şebeke kaynağı, bağlantı veya çalışma izni değildir."
      ]
    ],
    "cues": [
      "Özgün pekiştirme · f=1/T. 50 Hz için T=20 ms; 60 Hz için yaklaşık 16,67 ms. Sabit DC'nin tekrarlayan AC bileşeni yoktur.",
      "Kitap kapsamı · Frekansmetre uygun AC sinyaline paralel bağlanır. S1 ölçüm düğümünü, S2 yükü kontrol eder; S2 açıldığında S1 kapalıysa ideal kaynak frekansı kalır.",
      "Kitap örnekleri · 1 kHz=1000 Hz, 1 MHz=1000 kHz, 1 GHz=1000 MHz. Basılı örneklerdeki iki sonuç/üs uyumsuzluğu düzeltilmiştir: 20 MHz=20.000.000 Hz ve 0,025 GHz=25.000 kHz."
    ],
    "questions": [
      [
        "Kitap kapsamı uyarlaması · 50 Hz periyodu?",
        [
          "20 ms",
          "50 ms"
        ],
        0,
        "T=1/f."
      ],
      [
        "Kitap örneği uyarlaması · 20 MHz kaç Hz?",
        [
          "20000",
          "20000000"
        ],
        1,
        "MHz×10^6."
      ],
      [
        "Kitap örneği uyarlaması · 0,025 GHz kaç kHz?",
        [
          "25000",
          "2500"
        ],
        0,
        "GHz→kHz ×10^6."
      ],
      [
        "Kitap uygulaması uyarlaması · S2 açılınca frekans?",
        [
          "Sıfır olur",
          "Değişmez"
        ],
        1,
        "Ölçüm düğümü besleniyor."
      ],
      [
        "Kitap örneği uyarlaması · 86 Hz kaç kHz eder?",
        ["0,086 kHz", "0,86 kHz", "86 kHz"],
        0,
        "1 kHz = 1000 Hz; 86 Hz ÷ 1000 = 0,086 kHz."
      ],
      [
        "Kitap örneği uyarlaması · 4500 kHz kaç MHz eder?",
        ["4,5 MHz", "45 MHz", "0,45 MHz"],
        0,
        "1 MHz = 1000 kHz; 4500 kHz ÷ 1000 = 4,5 MHz."
      ]
    ],
    "note": "Yük açık ve kapalı durumlarında frekansı karşılaştır.",
    "assessmentLabel": "Kitap dönüşüm örnekleri ve uygulamanın uyarlanmış soruları + özgün pekiştirme",
    "kind": "measurement",
    "app": {
      "order": 4,
      "pages": [
        102,
        103
      ],
      "title": "Frekans ölçme uygulaması"
    }
  },
  {
    "key": "watt",
    "id": "edu9-tee-4-6-1",
    "order": [
      4,
      6,
      1
    ],
    "orderText": "4.6.1",
    "title": "Wattmetreyle Güç Ölçme",
    "pages": [
      104,
      105
    ],
    "goal": "Güç ile güç katsayısını ve wattmetrenin iki ölçüm yolunu açıkla; DC/AC güç bağıntılarını doğru koşullarda kullan.",
    "bridge": "Bir önceki ölçüm yönteminden yola çıkarak bu büyüklüğü ortak sanal tezgâhta inceleyelim.",
    "sections": [
      [
        "Kitap kapsamı · Güç, birimi ve bağıntısı",
        "Güç birim zamanda yapılan iştir; P harfiyle ve watt (W) birimiyle gösterilir. Sabit DC’de P = U × I; sinüzoidal AC’de aktif güç P = Uₑₜₖ × Iₑₜₖ × cosφ bağıntısıyla bulunur. AC devresinde görünür güç ile aktif gücü karıştırma."
      ],
      [
        "Kitap kapsamı · Wattmetre ve bağlantı",
        "Wattmetre şemada daire içindeki W ile gösterilir. Analog cihazda akım bobini devreye seri, gerilim bobini ölçülecek noktalara paralel bağlanır. Dijital cihaz bu değerleri elektronik ölçüm yollarıyla işler; gerçek uç düzeni üretici kılavuzundan doğrulanır."
      ],
      [
        "Kitap kapsamı · Güç katsayısı",
        "Güç katsayısı cosφ ile gösterilir, birimsizdir ve AC devresinde kullanılır. Sinüzoidal durumda aktif gücün görünür güce oranı cosφ’yi verir. Bu oran motorun mekanik verimiyle aynı kavram değildir."
      ],
      [
        "Özgün pekiştirme · İdeal R+jX hesabı",
        "12 V etkin gerilim, 12 Ω direnç ve +9 Ω reaktans için |Z|=15 Ω, I=0,8 A; P=7,68 W, Q=5,76 var, S=9,6 VA olur. Bu ideal R+jX modeli gerçek motor iç yapısı veya ölçer hatası değildir."
      ],
      [
        "Sanal model sınırı · AC ölçüm",
        "Kitaptaki uygulamada 230 V AC motor kullanılır. Buradaki motor davranışı düşük gerilimli, ideal sanal yük modeliyle gösterilir; gerçek şebeke bağlantısı veya ölçüm izni vermez."
      ]
    ],
    "cues": [
      "Sabit DC'de P=UI. Sinüzoidal tek fazlı AC'de P=Urms Irms cosφ. Genel durumda aktif güç anlık u(t)i(t) ortalamasıdır.",
      "Wattmetrenin akım kanalı seri, gerilim kanalı paralel ölçer. Gerçek cihaz uçları üreticiye göre doğrulanır; sanal model işlevsel kanallardır.",
      "12 V etkin gerilim, 12 Ω direnç ve +9 Ω reaktans için |Z|=15 Ω, I=0,8 A; P=7,68 W, Q=5,76 var, S=9,6 VA. 1 kW=1000 W."
    ],
    "questions": [
      [
        "Özgün pekiştirme · 12 V DC, 0,5 A?",
        [
          "24 W",
          "6 W"
        ],
        1,
        "P=UI."
      ],
      [
        "Özgün pekiştirme · 12 V AC, 0,8 A, PF 0,8?",
        [
          "7,68 W",
          "9,6 W"
        ],
        0,
        "UI×PF."
      ],
      [
        "Kitap kapsamı · Wattmetrenin akım kanalı?",
        [
          "Paralel",
          "Seri"
        ],
        1,
        "Yük akımı geçer."
      ],
      [
        "Özgün pekiştirme · 1500 W kaç kW?",
        [
          "1,5",
          "1500"
        ],
        0,
        "1000'e böl."
      ],
      [
        "Kitap örneği uyarlaması · 12 V ve 1,75 A çeken oto ampulünün gücü?",
        ["21 W", "6,86 W", "0,15 W"],
        0,
        "DC için P=U×I; 12×1,75 = 21 W."
      ],
      [
        "Kitap örneği uyarlaması · 230 V, 3 A ve cosφ=0,8 olan AC motorun aktif gücü?",
        ["552 W", "690 W", "7,5 W"],
        0,
        "Sinüzoidal AC için P=U×I×cosφ; 230×3×0,8 = 552 W. Bu yalnız sayısal öğretim örneğidir."
      ],
      [
        "Kitaptaki Sıra Sizde uyarlaması · 3,5 kW kaç W eder?",
        ["3500 W", "350 W", "0,0035 W"],
        0,
        "1 kW=1000 W; 3,5×1000=3500 W."
      ],
      [
        "Kitaptaki Sıra Sizde uyarlaması · 750 W kaç kW eder?",
        ["0,75 kW", "7,5 kW", "750 000 kW"],
        0,
        "750÷1000=0,75 kW."
      ],
      [
        "Kitaptaki Sıra Sizde uyarlaması · 2,4 MW kaç kW eder?",
        ["2400 kW", "24 kW", "0,0024 kW"],
        0,
        "1 MW=1000 kW; 2,4×1000=2400 kW."
      ],
      [
        "Kitaptaki Sıra Sizde uyarlaması · 500 mW kaç W eder?",
        ["0,5 W", "5 W", "500 000 W"],
        0,
        "500 mW÷1000=0,5 W."
      ]
    ],
    "note": "Omik ve reaktif yükte P, Q ve S ilişkisini karşılaştır.",
    "assessmentLabel": "Kitap örnekleri ve Sıra Sizde uyarlamaları + özgün pekiştirme",
    "kind": "measurement",
    "app": null
  },
  {
    "key": "cos",
    "id": "edu9-tee-4-6-2",
    "order": [
      4,
      6,
      2
    ],
    "orderText": "4.6.2",
    "title": "Kosinüsfimetreyle Güç Katsayısı Ölçme",
    "pages": [
      105,
      108
    ],
    "goal": "AC’de güç katsayısının anlamını, sembolünü, aralığını ve ölçüm yöntemini açıkla; ölçülen ve hesaplanan gücü karşılaştır.",
    "bridge": "Bir önceki ölçüm yönteminden yola çıkarak bu büyüklüğü ortak sanal tezgâhta inceleyelim.",
    "sections": [
      [
        "Kitap kapsamı · Güç katsayısı ve ölçer",
        "Güç katsayısı cosφ ile gösterilir, birimi yoktur ve değeri 0 ile 1 arasındadır. AC devresinde wattmetre gibi akım ve gerilim bilgilerini birlikte kullanır. Yükün aldığı gücün nasıl kullanıldığı hakkında bilgi verir; 1’e yaklaşması tek başına motor verimliliğini göstermez."
      ],
      [
        "Kitap kapsamı · Kosinüsfimetrenin sembolü ve bağlantısı",
        "Kosinüsfimetre AC güç katsayısını ölçer; şemada daire içinde cosφ ile gösterilir. Yapısı ve bağlantı mantığı wattmetreye benzer. Kompanzasyon panoları ve enerji izleme uygulamalarında kullanılabilir."
      ],
      [
        "Kitap uygulaması · Ölçülen ve hesaplanan güç",
        "Kitap uygulaması AC motorun gerilimini ve güç katsayısını ölçer; akım pens ampermetreyle alınır. Sonra P=U×I×cosφ ile güç hesaplanıp wattmetre sonucuyla karşılaştırılır. Gerçek deneyde fark varsa cihaz sınıfı, ölçüm koşulu ve motorun değişimi gibi nedenler incelenir."
      ],
      [
        "Özgün pekiştirme · Faz ve güç üçgeni",
        "Sinüzoidal doğrusal yükte cosφ=P/S; endüktif yükte akım geride, kapasitif yükte ileridedir. P²+Q²=S² bağıntısı güç üçgenini açıklar. Dalga şekli bozulduğunda toplam güç katsayısı yalnızca cosφ olmayabilir."
      ],
      [
        "Sanal model sınırı · AC motor",
        "Bu sanal motor R+jX modeliyle temsil edilir. Ölçülen ve hesaplanan sonuçlar aynı ideal modelden türediği için gerçek cihazlar arasında bağımsız doğrulama sayılmaz. Gerçek 230 V motor deneyi yalnız uygun atölyede, öğretmen gözetiminde yapılır."
      ]
    ],
    "cues": [
      "Sinüzoidal AC'de cosφ=P/S. Endüktif yükte akım geride, kapasitif yükte ileridedir. S=0 durumunda oran tanımsızdır.",
      "Kosinüsfimetre gerilim ve akım sinyallerini birlikte kullanır. İşlevsel akım kanalı seri, gerilim kanalı paraleldir.",
      "Z=R+jX; |Z|=√(R²+X²), φ=atan2(X,R), I=U/|Z|; P=I²R, Q=I²X. P²+Q²=S². X'in işareti değişince Q ve faz işareti değişir."
    ],
    "questions": [
      [
        "Özgün pekiştirme · P=7,68 W S=9,6 VA?",
        [
          "0,8",
          "1,25"
        ],
        0,
        "P/S."
      ],
      [
        "Özgün pekiştirme · X pozitif?",
        [
          "Kapasitif",
          "Endüktif"
        ],
        1,
        "Akım geride."
      ],
      [
        "Özgün pekiştirme · S=0?",
        [
          "PF tanımsız",
          "PF kesin 0"
        ],
        0,
        "Sıfıra bölünmez."
      ],
      [
        "Kitap kapsamı · PF motor verimi mi?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Farklı büyüklükler."
      ],
      [
        "Kitaptaki ölçüm mantığında güç katsayısı neden AC devresinde ele alınır?",
        ["Gerilim-akım faz ilişkisini ve aktif/görünür güç oranını anlatır", "DC’de akım hiçbir zaman ölçülemez", "Yalnız lambanın rengini belirler"],
        0,
        "Bu dersteki cosφ, sinüzoidal AC gerilim ve akım arasındaki faz ilişkisini ifade eder."
      ],
      [
        "Wattmetre gücü ile P=U×I×cosφ hesabı farklı çıkarsa ilk doğru yaklaşım hangisidir?",
        ["Ölçüm koşullarını ve cihaz doğruluğunu incelemek", "Farkı saklayıp sonuçları eşitlemek", "Güç katsayısını her durumda 1 yapmak"],
        0,
        "Ölçülen ve hesaplanan değerler karşılaştırılır; cihaz, koşul ve model varsayımları farkı açıklayabilir."
      ]
    ],
    "note": "Endüktif ve kapasitif yüklerin fazını ve Q işaretini yorumla.",
    "assessmentLabel": "Kitap uygulama sorularının uyarlanmış değerlendirmesi + özgün pekiştirme",
    "kind": "measurement",
    "app": {
      "order": 5,
      "pages": [
        106,
        108
      ],
      "title": "Güç ve güç katsayısı uygulaması"
    }
  },
  {
    "key": "energy",
    "id": "edu9-tee-4-7",
    "order": [
      4,
      7
    ],
    "orderText": "4.7",
    "title": "Elektrik Sayacıyla Enerji Ölçümleri",
    "pages": [
      109,
      112
    ],
    "goal": "Elektrik sayacının enerji kaydını açıkla; güç ve süreyle enerji tüketimini hesapla, sayaç endeks farkını yorumla.",
    "bridge": "Bir önceki ölçüm yönteminden yola çıkarak bu büyüklüğü ortak sanal tezgâhta inceleyelim.",
    "sections": [
      [
        "Kitap kapsamı · Elektrik enerjisi ve birimler",
        "Elektrik enerjisi alıcılarda ısı, ışık veya harekete dönüşebilir. Temel enerji birimi joule (J), sayaçlarda yaygın gösterim kilowatt-saat (kWh) olur. 1 kWh=1000 Wh, 1 MWh=1000 kWh, 1 GWh=1000 MWh. Güç (W veya kW) ile enerji (Wh veya kWh) farklı büyüklüklerdir."
      ],
      [
        "Kitap kapsamı · Sayacın görevi ve türleri",
        "Elektrik sayacı tüketilen enerjiyi ölçüp kWh cinsinden gösterir. Dijital ve akıllı türleri vardır. İç ölçüm birimi devre gerilimi ve akımından harcanan enerjiyi hesaplar; bağlantı sayaç üzerindeki giriş ve çıkış uçlarından yapılır. Uç numaraları modele göre değiştiğinden gerçek bağlantı üretici şemasına göre yapılır."
      ],
      [
        "Kitap kapsamı · Güç ve çalışma süresinden enerji",
        "Kitap formülü W=P×t olarak yazılır. P watt, t saat ise sonuç Wh olur; P kW ve t saat ise sonuç kWh olur. Örneğin 2 kW ısıtıcı 120 dakika=2 saat çalışırsa 2×2=4 kWh enerji kullanır."
      ],
      [
        "Kitap uygulaması · Sayaç endeksi ve tüketim",
        "Uygulamada önce ilk endeks, çalışma sonrası son endeks kaydedilir. Fark endeks F.E.=S.E.−İ.E. eşitliğidir ve tüketilen enerjiyi verir. Kitapta 230 V kaynakla 1000 W ısıtıcının öğretmen gözetimli deneyi anlatılır; buradaki uygulama yalnız düşük gerilimli sanal modeldir, şebeke bağlantısı veya mühürlü sayaca müdahale değildir."
      ],
      [
        "Özgün pekiştirme · Sanal sayaç sınırı",
        "İlk endeksi 100 kWh olan sanal sayaçta farklı güçlerle 1 veya 10 sanal dakika ekle. Enerji kesilince tüketim artmaz. Süre hızlandırılmış sayısal adımdır; gösterim gerçek sayaç kalibrasyonu veya fatura doğrulaması değildir."
      ]
    ],
    "cues": [
      "Kitap kapsamı · Enerji birimleri: 1 kWh=1000 Wh; 1 MWh=1000 kWh; 1 GWh=1000 MWh. Güç watt, enerji watt-saat cinsinden yazılır.",
      "Kitap kapsamı · Dijital ve akıllı sayaç türleri, gerilim/akım ölçümü, giriş-çıkış uçları ve modele özel bağlantı şeması.",
      "Kitap kapsamı · W=P×t; güç ve süre birimleri sonucu belirler. F.E.=S.E.−İ.E. tüketilen enerjidir. Gerçek uygulamadaki şebeke ve ısıtıcı burada sanal düşük gerilim sınırındadır."
    ],
    "questions": [
      [
        "1000 W, 10 dakika?",
        [
          "10 kWh",
          "0,166667 kWh"
        ],
        1,
        "1×10/60."
      ],
      [
        "İlk 100 son 100,25 kWh?",
        [
          "0,25 kWh",
          "200,25 kWh"
        ],
        0,
        "Son−ilk."
      ],
      [
        "1 kWh kaç Wh?",
        [
          "1",
          "1000"
        ],
        1,
        "1000 ile çarp."
      ],
      [
        "2 kW 30 dakika?",
        [
          "1 kWh",
          "60 kWh"
        ],
        0,
        "2×0,5."
      ],
      [
        "Kitap örneği uyarlaması · 4500 Wh kaç kWh eder?",
        ["4,5 kWh", "45 kWh", "0,0045 kWh"],
        0,
        "Wh’den kWh’ye geçerken 1000’e böl: 4500÷1000=4,5 kWh."
      ],
      [
        "Kitap örneği uyarlaması · 3,2 kWh kaç Wh eder?",
        ["3200 Wh", "320 Wh", "32 000 Wh"],
        0,
        "kWh’den Wh’ye geçerken 1000 ile çarp: 3,2×1000=3200 Wh."
      ],
      [
        "Kitap örneği uyarlaması · 5 MWh kaç kWh eder?",
        ["5000 kWh", "500 kWh", "5 000 000 kWh"],
        0,
        "1 MWh=1000 kWh; 5×1000=5000 kWh."
      ],
      [
        "Kitap örneği uyarlaması · 2,5 GWh kaç MWh eder?",
        ["2500 MWh", "250 MWh", "25 000 MWh"],
        0,
        "1 GWh=1000 MWh; 2,5×1000=2500 MWh."
      ],
      [
        "Kitap örneği uyarlaması · 2 kW ısıtıcı 120 dakika çalışırsa tüketim?",
        ["4 kWh", "2 kWh", "240 kWh"],
        0,
        "120 dakika=2 saat; W=P×t=2×2=4 kWh."
      ],
      [
        "Kitaptaki Sıra Sizde uyarlaması · 1500 W ısıtıcı 2 saatte kaç kWh tüketir?",
        ["3 kWh", "0,75 kWh", "3000 kWh"],
        0,
        "1500 W=1,5 kW; 1,5×2=3 kWh."
      ],
      [
        "Kitaptaki Sıra Sizde uyarlaması · 2000 W ısıtıcı 60 dakikada kaç kWh tüketir?",
        ["2 kWh", "0,2 kWh", "120 kWh"],
        0,
        "2000 W=2 kW ve 60 dakika=1 saat; 2×1=2 kWh."
      ],
      [
        "Kitaptaki Sıra Sizde uyarlaması · 1200 W ısıtıcı 3 saatte kaç kWh tüketir?",
        ["3,6 kWh", "0,36 kWh", "3600 kWh"],
        0,
        "1200 W=1,2 kW; 1,2×3=3,6 kWh."
      ],
      [
        "Kitaptaki Sıra Sizde uyarlaması · 2 saatte 3,6 kWh tüketen ısıtıcı 5 saatte kaç kWh tüketir?",
        ["9 kWh", "7,2 kWh", "18 kWh"],
        0,
        "Aynı güçte tüketim süreyle orantılıdır: 3,6×(5÷2)=9 kWh."
      ],
      [
        "Kitap uygulaması uyarlaması · İlk endeks 125,40 kWh, son endeks 126,05 kWh ise tüketim?",
        ["0,65 kWh", "251,45 kWh", "1,65 kWh"],
        0,
        "F.E.=S.E.−İ.E.=126,05−125,40=0,65 kWh."
      ]
    ],
    "note": "Güç, süre ve ilk-son sayaç endeksi arasındaki ilişkiyi yorumla.",
    "assessmentLabel": "Kitap örnekleri, Sıra Sizde problemleri ve sayaç uygulamasının uyarlanmış soruları + özgün pekiştirme",
    "kind": "measurement",
    "app": {
      "order": 6,
      "pages": [
        111,
        112
      ],
      "title": "Elektrik sayacıyla enerji ölçme uygulaması"
    }
  }
];
