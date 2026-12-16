const lessons=[
  {
    "id": "4.1",
    "title": "Temel elektrik devresi",
    "pages": "84",
    "parts": [
      [
        "Elektrik enerjisinin yolculuğu",
        "Bir el fenerini düşün. Düğmesine bastığında pilde depolanan kimyasal enerji elektrik enerjisine, lambada ise ışık ve ısıya dönüşür.",
        "Pilin artı ucundan çıkan geleneksel akım sigorta, anahtar ve lambadan geçer; siyah dönüş kablosuyla eksi uca ulaşır. Bu, tamamlanmış bir devredir.",
        "closed"
      ],
      [
        "Kapalı yol",
        "Kapalı anahtar, iletkenlerle yükün oluşturduğu yolu tamamlar. Pilin iki ucu arasında gerilim olduğu için lamba yanar.",
        "Sanal örneğimizde 12 voltluk ideal kaynak ve 24 ohmluk dirençli yük var. Akım 12 bölü 24, yani 0,5 amperdir.",
        "closed"
      ],
      [
        "Açık yol",
        "Anahtarı açtığımızda akım yolu kesilir. Lamba söner.",
        "Kaynağın artı ve eksi ucu arasında hâlâ 12 volt vardır. Anahtar açıkken yük akımı sıfırdır; gerilim ile akım aynı şey değildir.",
        "open"
      ],
      [
        "Enerji ve güvenlik",
        "Gerilim iki nokta arasındaki potansiyel farktır. Akım elektrik yükünün akış hızıdır.",
        "Gerçek deneylerde öğretmen kontrolü ve uygun koruma gerekir. Burada yalnız ideal düşük gerilimli sanal modeli inceliyoruz.",
        "closed"
      ]
    ],
    "questions": [
      [
        "Elektrik devresinde sürekli akım için ne gerekir?",
        [
          "Kapalı uygun iletken yol",
          "Yalnız pil",
          "Yalnız anahtar"
        ],
        0,
        "Kaynak ve yük arasında tamamlanmış yol gerekir.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "12 V ve 24 Ω ideal yükte akım?",
        [
          "0,5 A",
          "2 A",
          "24 A"
        ],
        0,
        "I = U/R = 12/24.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Açık devrede akım sıfırsa gerilim de kesin sıfır mıdır?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Kaynak gerilimi bulunabilir.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Lamba elektrik enerjisini neye dönüştürür?",
        [
          "Işık ve ısı",
          "Yalnız elektrik yüküne"
        ],
        0,
        "Lamba ışık ve ısı üretir.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Ayşe’nin odasında elektrik olduğu halde lamba yanmıyor. Olası nedenleri ve çalışması için gereken temel elemanları kendi cümlelerinle açıkla.",
        [],
        0,
        "Anahtar açık, iletken kopuk, sigorta açmış veya lamba arızalı olabilir. Kaynak, koruma, kontrol, yük ve iletken yolu birlikte düşün.",
        "Kitap s.84 · Hazırlık 1",
        "text"
      ],
      [
        "Mehmet’in ütü ve fırını çok kullandığı aylarda fatura neden yükseliyor?",
        [],
        0,
        "Tüketilen enerji güç ve çalışma süresiyle artar. Ütü ve fırın yüksek güçlü ısıtıcı yüklerdir.",
        "Kitap s.84 · Hazırlık 2",
        "text"
      ]
    ]
  },
  {
    "id": "4.1.1",
    "title": "Elektrik devre elemanları",
    "pages": "84",
    "parts": [
      [
        "Kaynak ve kapalı yol",
        "Bir pilin iki ucu arasında potansiyel fark oluşur. Pil kimyasal enerjiyi elektrik enerjisine dönüştürür.",
        "Piller kimyasal enerjiyi, güneş hücreleri ışık enerjisini elektrik enerjisine dönüştürür. Kaynak tek başına kapalı akım yolu oluşturmaz.",
        "closed"
      ],
      [
        "Koruma elemanı",
        "Sigorta, uygun aşırı akım koşullarında devreyi ayıran koruma elemanıdır.",
        "Sigortanın her tehlikeyi önlediğini düşünmeyelim; doğru seçim ve diğer güvenlik önlemleri de gerekir.",
        "fuse"
      ],
      [
        "Anahtar",
        "Anahtar, buton ve şalter devreyi kontrol eder. Anahtar açıldığında iletken yol kesilir; kapandığında uygun devrede akım geçer.",
        "Ekrandaki anahtarı değiştirerek lambanın davranışını gözlemle. Sigorta ile anahtar aynı görevde değildir.",
        "open"
      ],
      [
        "Yük",
        "Lamba ışık ve ısı, fırın ısı, zil ses, motor hareket üretir. Bunların hepsi elektrik enerjisini başka enerji türlerine dönüştüren alıcılardır.",
        "Yükün elektriksel özelliği akımı belirler. Bu sahnedeki lamba ideal direnç yaklaşımıdır.",
        "closed"
      ],
      [
        "İletken ve ölçme",
        "Kablolar, kaynakla yük arasındaki elektriksel bağlantıyı sağlar.",
        "Gerilim iki nokta arasında değerlendirilir; akım bir daldan geçer. Bağlantılar gerçek deneyde enerjisizken düzenlenir.",
        "closed"
      ]
    ],
    "questions": [
      [
        "Anahtarın görevi?",
        [
          "Kontrol",
          "Enerji depolama",
          "Direnci ölçme"
        ],
        0,
        "Anahtar yolu açıp kapatır.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Pil hangi görevi üstlenir?",
        [
          "Kaynak",
          "Sigorta",
          "İletken"
        ],
        0,
        "Pil elektrik enerjisi sağlar.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Açık anahtar durumunda ideal seri akım?",
        [
          "0 A",
          "Sonsuz",
          "Her zaman 1 A"
        ],
        0,
        "Kapalı yol yoktur.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Sigorta her tehlikeyi önler mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Koruma belirli koşullara ve doğru seçime bağlıdır.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "İletkenin temel görevi?",
        [
          "Bağlantı sağlamak",
          "Gerilimi her zaman sıfırlamak"
        ],
        0,
        "İletken akım yolu sağlar.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Motorun temel enerji dönüşümü?",
        [
          "Elektrikten harekete",
          "Hareketten yalnız ışığa"
        ],
        0,
        "Motor mekanik hareket üretir.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Pil hangi devre elemanı grubundadır?",
        [
          "Kaynak",
          "Koruma",
          "Kontrol",
          "Alıcı (yük)",
          "İletken"
        ],
        0,
        "Kaynak elektrik enerjisi sağlar.",
        "Kitap s.84 · Sıra Sizde (etkileşimli uyarlama)"
      ],
      [
        "LED lamba hangi devre elemanı grubundadır?",
        [
          "Kaynak",
          "Koruma",
          "Kontrol",
          "Alıcı (yük)",
          "İletken"
        ],
        3,
        "Elektrik enerjisini ışığa ve ısıya dönüştürür.",
        "Kitap s.84 · Sıra Sizde (etkileşimli uyarlama)"
      ],
      [
        "Elektrik motoru hangi devre elemanı grubundadır?",
        [
          "Kaynak",
          "Koruma",
          "Kontrol",
          "Alıcı (yük)",
          "İletken"
        ],
        3,
        "Elektrik enerjisini mekanik harekete dönüştürür.",
        "Kitap s.84 · Sıra Sizde (etkileşimli uyarlama)"
      ],
      [
        "Zil teli hangi devre elemanı grubundadır?",
        [
          "Kaynak",
          "Koruma",
          "Kontrol",
          "Alıcı (yük)",
          "İletken"
        ],
        4,
        "İletken, devre elemanlarını bağlar.",
        "Kitap s.84 · Sıra Sizde (etkileşimli uyarlama)"
      ],
      [
        "Zil butonu hangi devre elemanı grubundadır?",
        [
          "Kaynak",
          "Koruma",
          "Kontrol",
          "Alıcı (yük)",
          "İletken"
        ],
        2,
        "Kontrol elemanıdır.",
        "Kitap s.84 · Sıra Sizde (etkileşimli uyarlama)"
      ],
      [
        "Televizyon hangi devre elemanı grubundadır?",
        [
          "Kaynak",
          "Koruma",
          "Kontrol",
          "Alıcı (yük)",
          "İletken"
        ],
        3,
        "Elektrik enerjisini ışık, ses ve ısı gibi biçimlere dönüştüren alıcıdır.",
        "Kitap s.84 · Sıra Sizde (etkileşimli uyarlama)"
      ]
    ]
  },
  {
    "id": "4.1.2",
    "title": "Elektrik devre çeşitleri",
    "pages": "85–86",
    "parts": [
      [
        "Açık ve kapalı devre",
        "Kapalı yol ideal yükten akım geçmesini sağlar. Açık anahtar ya da kopuk iletken yolu kesebilir.",
        "Anahtarı aç ve lambanın sönmesini izle. Gerilimin de yok olduğunu varsayma.",
        "open"
      ],
      [
        "Kapalı devre",
        "Anahtar kapalı, sigorta sağlam ve iletken yol tamamlanmışsa lamba yanar.",
        "Bir devrenin açık ya da kapalı olması akım yolunun bütünlüğüne bağlıdır.",
        "closed"
      ],
      [
        "Kısa devre",
        "İstenmeyen düşük empedanslı bağlantı büyük akımlara neden olabilir veya yükü devre dışı bırakabilir.",
        "Akım yalnızca en kısa yoldan gitmez; yolların empedansına göre paylaşılır. Kaynağı gerçek hayatta kısa devre etmiyoruz.",
        "fault"
      ],
      [
        "Seri bağlantı",
        "Seri bağlı yüklerden aynı akım geçer. Dirençler toplanır.",
        "İki 12 ohm direnç ve 12 volt kaynak için eşdeğer 24 ohm, akım 0,5 amperdir. Her dirençte 6 volt düşer.",
        "series"
      ],
      [
        "Paralel bağlantı",
        "Paralel yükler aynı iki düğüme bağlanır. Uç gerilimleri eşittir.",
        "İki 12 ohm paralel dirençte eşdeğer 6 ohm, toplam akım 2 amper; her dal akımı 1 amperdir.",
        "parallel"
      ],
      [
        "Karışık bağlantı",
        "Bir devrede seri ve paralel bölgeler birlikte bulunabilir.",
        "İki 12 ohm paralel yükün eşdeğeri 6 ohmdur. Bunlara 12 ohm seri eklersek toplam 18 ohm, akım yaklaşık 0,667 amper olur.",
        "mixed"
      ],
      [
        "Kitaptaki karışık devre",
        "Görsel 4.4c içinde bir dalda iki lamba seri, diğer dalda bir lamba tek başına paralel bağlıdır.",
        "Eşit 12 ohm yüklerle bu iki dal 24 ve 12 ohmdur. Eşdeğer 8 ohm, 12 volt kaynakta toplam akım 1,5 amperdir.",
        "bookmixed"
      ],
      [
        "Karşılaştırma",
        "Seri yolda bir eleman koparsa bütün seri yol kesilebilir. Paralelde ayrı sağlam dal çalışmayı sürdürebilir.",
        "Devreyi anlamak için kabloların görünüşüne değil, hangi düğümlerin birbirine bağlandığına bak.",
        "parallel"
      ],
      [
        "Sigorta devreyi nasıl korur?",
        "Sağlam sigorta ile kapalı devrede lamba yanabilir. Sigorta uygun aşırı akım koşullarında açarak akım yolunu keser.",
        "Sanal koruma düğmesiyle açılmış sigortayı incele. Akım sıfır olur; kaynak gerilimi ise kalır. Gerçek sigorta elle açılıp sıfırlanmaz.",
        "fuse-demo"
      ],
      [
        "Seri devrede lamba arızası",
        "L2 filamenti koparsa tek akım yolu kesilir. L1 sağlam olsa da iki lamba da söner.",
        "İdeal kaynak ve sağlam kapalı anahtarla kopuk L2 üzerinde 12 volt, sağlam L1 üzerinde sıfır volt bulunur. Sanal arızayı kaldırarak karşılaştır.",
        "series-broken"
      ],
      [
        "Paralel devrede lamba arızası",
        "L2 filamenti koparsa sadece ikinci dalda akım kesilir. Sağlam L1 yanmaya devam eder.",
        "İki dalın uç gerilimleri 12 volttur. L2 akımı sıfır, L1 akımı 1 amperdir; toplam akım 1 ampere iner.",
        "parallel-broken"
      ],
      [
        "Karışık devrede lamba arızası",
        "Kitaptaki karışık devrede L3 açık arızalanırsa L1 ile L3 seri dalı kesilir. Tek başına paralel bağlı L2 yanar.",
        "L1 ve L3 dalının akımı sıfır, sağlam L2 akımı 1 amperdir. Açık arızalı L3 uçlarında 12 volt bulunabilir.",
        "bookmixed-broken"
      ]
    ],
    "questions": [
      [
        "İki 12 Ω seri direncin eşdeğeri?",
        [
          "24 Ω",
          "6 Ω",
          "12 Ω"
        ],
        0,
        "Seri dirençler toplanır.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "İki 12 Ω paralel eşdeğer?",
        [
          "24 Ω",
          "6 Ω",
          "0 Ω"
        ],
        1,
        "1/R=1/12+1/12.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Açık devrede kaynak uçlarında gerilim olabilir mi?",
        [
          "Evet",
          "Hayır"
        ],
        0,
        "Akımın sıfır olması gerilimi sıfır yapmaz.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Kısa devre güvenli normal durum mudur?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Düşük empedanslı arıza yolu tehlikelidir.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Seri devrede ortak büyüklük?",
        [
          "Akım",
          "Her durumda gerilim"
        ],
        0,
        "Aynı akım bütün seri elemanlardan geçer.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Paralel devrede ortak büyüklük?",
        [
          "Gerilim",
          "Her durumda akım"
        ],
        0,
        "Dallar aynı iki düğüme bağlıdır.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "12 Ω seri + iki 12 Ω paralel eşdeğeri?",
        [
          "18 Ω",
          "36 Ω",
          "6 Ω"
        ],
        0,
        "12 + 6 = 18 Ω.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Paralel devrede bir dal açılırsa diğer sağlam dal?",
        [
          "Çalışabilir",
          "Her zaman söner"
        ],
        0,
        "Diğer dalın kapalı yolu korunabilir.",
        "Önceki ders kaynağı / özgün pekiştirme"
      ],
      [
        "Şemadaki devreyi sınıflandır. Nedenini düşün.",
        [
          "Açık devre",
          "Kapalı devre",
          "Kısa devre"
        ],
        0,
        "Anahtar açık; yol kesik.",
        "Kitap s.85 · Görsel 4.3 (eşdeğer şema uyarlaması)",
        "open"
      ],
      [
        "Şemadaki devreyi sınıflandır. Nedenini düşün.",
        [
          "Açık devre",
          "Kapalı devre",
          "Kısa devre"
        ],
        2,
        "Yükü atlayan düşük empedanslı arıza yolu var.",
        "Kitap s.85 · Görsel 4.3 (eşdeğer şema uyarlaması)",
        "fault"
      ],
      [
        "Şemadaki devreyi sınıflandır. Nedenini düşün.",
        [
          "Açık devre",
          "Kapalı devre",
          "Kısa devre"
        ],
        1,
        "Anahtar kapalı; sağlam yük üzerinden kapalı yol var.",
        "Kitap s.85 · Görsel 4.3 (eşdeğer şema uyarlaması)",
        "closed"
      ],
      [
        "Gösterilen arıza durumunda L1 lambası için doğru ifade hangisidir?",
        [
          "Sağlam, yanar",
          "Sağlam, yanmaz",
          "Arızalı, yanar",
          "Arızalı, yanmaz"
        ],
        1,
        "L1 sağlam olsa da seri yol L2 kopuk olduğu için yanmaz.",
        "Kitap s.86 · Görsel 4.5 (eşdeğer arıza senaryosu)",
        "series-fault"
      ],
      [
        "Gösterilen arıza durumunda L2 lambası için doğru ifade hangisidir?",
        [
          "Sağlam, yanar",
          "Sağlam, yanmaz",
          "Arızalı, yanar",
          "Arızalı, yanmaz"
        ],
        3,
        "L2 açık arızalıdır ve yanmaz.",
        "Kitap s.86 · Görsel 4.5 (eşdeğer arıza senaryosu)",
        "series-fault"
      ],
      [
        "Gösterilen arıza durumunda L1 lambası için doğru ifade hangisidir?",
        [
          "Sağlam, yanar",
          "Sağlam, yanmaz",
          "Arızalı, yanar",
          "Arızalı, yanmaz"
        ],
        0,
        "L1 sağlamdır ve bağımsız dalında yanar.",
        "Kitap s.86 · Görsel 4.5 (eşdeğer arıza senaryosu)",
        "parallel-fault"
      ],
      [
        "Gösterilen arıza durumunda L2 lambası için doğru ifade hangisidir?",
        [
          "Sağlam, yanar",
          "Sağlam, yanmaz",
          "Arızalı, yanar",
          "Arızalı, yanmaz"
        ],
        3,
        "L2 açık arızalıdır ve yanmaz.",
        "Kitap s.86 · Görsel 4.5 (eşdeğer arıza senaryosu)",
        "parallel-fault"
      ],
      [
        "Gösterilen arıza durumunda L1 lambası için doğru ifade hangisidir?",
        [
          "Sağlam, yanar",
          "Sağlam, yanmaz",
          "Arızalı, yanar",
          "Arızalı, yanmaz"
        ],
        1,
        "L1 sağlam olsa da aynı seri daldaki L3 kopuk.",
        "Kitap s.86 · Görsel 4.5 (eşdeğer arıza senaryosu)",
        "bookmixed-fault"
      ],
      [
        "Gösterilen arıza durumunda L2 lambası için doğru ifade hangisidir?",
        [
          "Sağlam, yanar",
          "Sağlam, yanmaz",
          "Arızalı, yanar",
          "Arızalı, yanmaz"
        ],
        0,
        "L2 sağlam bağımsız paralel dalda yanar.",
        "Kitap s.86 · Görsel 4.5 (eşdeğer arıza senaryosu)",
        "bookmixed-fault"
      ],
      [
        "Gösterilen arıza durumunda L3 lambası için doğru ifade hangisidir?",
        [
          "Sağlam, yanar",
          "Sağlam, yanmaz",
          "Arızalı, yanar",
          "Arızalı, yanmaz"
        ],
        3,
        "L3 açık arızalı ve yanmaz.",
        "Kitap s.86 · Görsel 4.5 (eşdeğer arıza senaryosu)",
        "bookmixed-fault"
      ],
      [
        "Sigorta açtıktan sonra ideal seri akım kaç amperdir?",
        [
          "0 A",
          "0,5 A",
          "12 A"
        ],
        0,
        "Akım yolu kesilir; kaynak gerilimi kalabilir.",
        "Ek pekiştirme · sigorta"
      ],
      [
        "Kısa devrede teorik arıza akımı neye bağlıdır?",
        [
          "Yalnız kablonun rengine",
          "Kaynağın ve arıza yolunun toplam empedansına"
        ],
        1,
        "İdeal sıfır empedansla sonlu akım hesaplanamaz. Gerçek akım kaynak ve devreye bağlıdır.",
        "Ek pekiştirme · kısa devre"
      ],
      [
        "Seri devrede L2 açık arızalı, kaynak 12 V, anahtar kapalı. L2 uç gerilimi?",
        [
          "0 V",
          "6 V",
          "12 V"
        ],
        2,
        "Akım sıfır; sağlam ideal dirençte gerilim düşümü sıfırdır.",
        "Ek pekiştirme · açık arıza"
      ],
      [
        "Paralel devrede L2 açık arızalı iken L1 12 Ω ve kaynak 12 V. Toplam akım?",
        [
          "0 A",
          "1 A",
          "2 A"
        ],
        1,
        "Yalnız L1 dalı akım taşır: 12/12 = 1 A.",
        "Ek pekiştirme · kol akımı"
      ],
      [
        "Kitaptaki karışık devrede L3 açık arızalıysa hangi lamba yanar?",
        [
          "Yalnız L2",
          "L1 ve L3",
          "Hiçbiri"
        ],
        0,
        "L2 bağımsız paralel dalda kalır.",
        "Ek pekiştirme · karışık devre"
      ],
      [
        "Lamba sönükse uçlarında gerilim olmadığı kesin midir?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Açık arızalı lambanın iki ucu farklı potansiyelde olabilir.",
        "Ek pekiştirme · güvenlik"
      ]
    ]
  }
];
