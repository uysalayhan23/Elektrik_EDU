"use strict";
lessons.push(...[
  {
    "id": "5.2",
    "title": "Zil ve diyafon tesisat devreleri",
    "pages": "137",
    "parts": [
      [
        "Kuvvetli ve zayıf akım",
        "Kapıya gelen bir ziyaretçinin zile basması, yüksek güç gerektiren bir motoru çalıştırmaktan farklı bir işlemdir. Zil ve diyafon, çağırma ve haberleşme amacıyla kullanılır.",
        "Zayıf akım sistemlerinde düşük gerilimli enerji ve işaretler kullanılır. Gerilim düşük olsa da kaynak, akım, ortam ve yalıtım güvenliği önemlidir.",
        "bell-intro"
      ]
    ],
    "questions": [
      [
        "Hangisi zayıf akım tesisatına örnektir?",
        [
          "Zil ve diyafon",
          "Fırın beslemesi",
          "Motor güç hattı"
        ],
        0,
        "Zil ve diyafon çağrı ve iletişim sağlar.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.2.1",
    "title": "Zayıf akım tesisatları",
    "pages": "137",
    "parts": [
      [
        "Düşük gerilimli sistemler",
        "Kitapta zayıf akım için 0–50 V aralığı ve yaygın 12, 24, 48 V DC sistemleri örneklenir. Zil trafosunun sekonderi ise AC olabilir.",
        "Gerilimin düşük olması tek başına güvenli olduğunu kanıtlamaz; yalıtım ve güç kaynağının özellikleri önemlidir. Bu deneyler sanaldır.",
        "bell-intro"
      ]
    ],
    "questions": [
      [
        "12 V zil trafosunun çıkışı hangi tür olabilir?",
        [
          "Yalnız DC",
          "AC",
          "Her zaman 230 V"
        ],
        1,
        "Transformatörün sekonderi alternatif gerilim üretir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.2.2",
    "title": "Zil ve diyafon tesisat malzemeleri",
    "pages": "137–139",
    "parts": [
      [
        "Elemanların görevleri",
        "Trafo gerilim düzeyini değiştirir, sigorta aşırı akıma karşı korur, buton kısa süreli komut verir.",
        "Zil bildirimi üretir, kapı otomatiği kilit mekanizmasını çalıştırır, diyafon ise iletişimi sağlar.",
        "bell-intro"
      ]
    ],
    "questions": [
      [
        "Zili çalıştırmak için kısa süreli komut veren eleman?",
        [
          "Sigorta",
          "Buton",
          "Buat"
        ],
        1,
        "Normalde açık zil butonu basıldığında kapanır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.2.2.1",
    "title": "Zil trafosu",
    "pages": "137",
    "parts": [
      [
        "Primer, nüve ve sekonder",
        "Primerdeki alternatif akım değişen manyetik akı oluşturur. Nüve bu akıyı sekondere iletir; sekonderde gerilim indüklenir.",
        "Örnek ideal modelde primer 230 V AC, sekonder 12 V AC. Primer ve sekonder elektriksel olarak ayrı çizilir.",
        "bell-trafo"
      ],
      [
        "Gerilim oranı",
        "İdeal transformatörde U1/U2 = N1/N2. 230 V ve 12 V örneğinde oran yaklaşık 19,17 olur.",
        "Gerçek cihazda anma VA değeri, yalıtım ve çıkış uçları üretici etiketine göre belirlenir; kitaptaki güç örnekleri tek başına seçim kuralı değildir.",
        "bell-trafo"
      ]
    ],
    "questions": [
      [
        "Sekonderin görevi?",
        [
          "Gerilim çıkışı sağlamak",
          "Sigorta yerine geçmek",
          "Primeri kısa devre etmek"
        ],
        0,
        "Sekonder sargı indüklenen gerilimi yük devresine verir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.2.2.2",
    "title": "Sigortalar",
    "pages": "137",
    "parts": [
      [
        "Hattın korunması",
        "Sigorta koruduğu hattın akım yolunda seri yer alır. Paralel bağlanan bir sigorta koruma görevini yerine getirmez.",
        "Örnek kitaptaki 6 A değerini gösteriyoruz; gerçek koruma seçimi devre, iletken, cihaz ve açma karakteristiğine bağlıdır.",
        "bell-fuse"
      ]
    ],
    "questions": [
      [
        "Sigorta nasıl bağlanır?",
        [
          "Seri",
          "Paralel",
          "Hiç bağlanmaz"
        ],
        0,
        "Koruduğu hattın akımı sigortadan geçer.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.2.2.3",
    "title": "Zil butonu",
    "pages": "137",
    "parts": [
      [
        "Ani temaslı buton",
        "Normalde açık zil butonu basıldığında kontağı kapatır; bırakıldığında yay mekanizmasıyla açılır.",
        "Sanal B1 butonunu değiştir ve zilin devre durumunu izle. Bu örnekte bırakıldığında besleme kesilir.",
        "bell-one"
      ]
    ],
    "questions": [
      [
        "Normalde açık buton bırakılınca ne olur?",
        [
          "Kontak açılır",
          "Kontak kilitli kalır",
          "Trafo kısa devre olur"
        ],
        0,
        "Buton yay etkisiyle açık duruma döner.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.2.2.4",
    "title": "Elektronik melodili ziller",
    "pages": "138",
    "parts": [
      [
        "Elektronik bildirim",
        "Elektronik zil, uygun giriş gerilimi geldiğinde iç devresiyle bir sesli bildirim oluşturur.",
        "Kitapta melodili zil örnekleri var. Gerçek ürünlerin tetikleme ve melodi süreleri farklı olabilir; sanal modelde zil yalnız besleme varken etkin.",
        "bell-one"
      ]
    ],
    "questions": [
      [
        "Elektronik zilin görevi nedir?",
        [
          "Gerilim yükseltmek",
          "Sesli bildirim",
          "Kablo korumak"
        ],
        1,
        "Zil çağrıyı işitilebilir hale getirir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.2.2.5",
    "title": "Kapı otomatiği",
    "pages": "138",
    "parts": [
      [
        "Bobin ve kilit mekanizması",
        "Kapı otomatiğinde bobin enerjilenince manyetik kuvvet, kilit açma mekanizmasını harekete geçirir.",
        "Sanal K1 butonu basılıyken bobin çekili, bırakıldığında enerjisizdir. Gerçek mekanik kilidin mandal davranışı modele göre değişir.",
        "bell-door"
      ]
    ],
    "questions": [
      [
        "Kapı otomatiği hangi etkiyle çalışır?",
        [
          "Manyetik kuvvet",
          "Sadece ışık",
          "Sigorta erimesi"
        ],
        0,
        "Bobin manyetik kuvvet üretir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.2.2.6",
    "title": "Diyafon sistemi",
    "pages": "139",
    "parts": [
      [
        "Çağırma, konuşma ve kapı açma",
        "Dış panel çağrı gönderir, merkez santral ilgili daireye yönlendirir. Daire paneli sesli veya görüntülü görüşme sağlayabilir.",
        "Sanal çağrı seçimi yalnız ilgili daireyi etkinleştirir. Konuşma, dinleme ve kapı açma ayrı işlemlerdir; üretici bağlantı şeması esas alınır.",
        "bell-intercom"
      ]
    ],
    "questions": [
      [
        "Diyafonun temel görevi?",
        [
          "Yalnız güç dağıtımı",
          "Bina haberleşmesi",
          "Topraklama"
        ],
        1,
        "Çağrı, iletişim ve kapı açma işlevlerini birleştirebilir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.2.3",
    "title": "Montaj elemanları",
    "pages": "139",
    "parts": [
      [
        "Boru, buat ve kasa",
        "Spiral ve düz borular kabloyu koruyarak taşır, 90° dirsek yön değiştirir, muf boruları birleştirir.",
        "Buat, bağlantı ve dağıtım noktasıdır. Kasa ise buton veya başka donanımın montajına olanak verir. DT8, DT12 ve zil teli kitapta örneklenir.",
        "bell-mount"
      ]
    ],
    "questions": [
      [
        "Kabloların birleştiği kutu hangisi?",
        [
          "Buat",
          "Dirsek",
          "Muf"
        ],
        0,
        "Buat bağlantı ve dağıtım kutusudur.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.2.4",
    "title": "Zil ve diyafon tesisatı çizim aşamaları",
    "pages": "140–141",
    "parts": [
      [
        "Açık tesisat şeması",
        "Açık şemada her iletken ayrı gösterilir. Önce enerji kaynağı, koruma ve trafo, sonra buton ile alıcılar yerleştirilir.",
        "Açık şema bağlantı ayrıntısını gösterir. Sekonderin iki hattı ayrı tutulur.",
        "bell-draw"
      ],
      [
        "Kapalı tesisat şeması",
        "Kapalı şemada tek hat kablo güzergâhını temsil eder; bu, anahtarın kapalı olduğu anlamına gelmez.",
        "İki iletken için iki eğik işaret, üç veya daha çok iletken için sayı kullanılır. Kitaptaki kesit ve boru çapı notlarını incele.",
        "bell-draw"
      ],
      [
        "Çizim kuralları",
        "Semboller hizalı ve orantılı, bağlantılar net, çizgi kalınlıkları ayırt edilebilir olmalıdır.",
        "Açık ve kapalı şemalar karşılaştırılır; kapalı şemada yatay hat işareti 60°, dikey hat işareti 30° olarak verilir.",
        "bell-draw"
      ]
    ],
    "questions": [
      [
        "Kapalı tesisat şemasındaki tek hat neyi anlatır?",
        [
          "Tek iletken zorunluluğunu",
          "Kablo güzergâhını",
          "Anahtarın kapalı olduğunu"
        ],
        1,
        "Güzergâh üzerindeki işaretler iletken sayısını gösterir.",
        "Özgün pekiştirme"
      ],
      [
        "Kitaba göre yatay iki iletken işaretinin açısı?",
        [
          "30°",
          "60°",
          "90°"
        ],
        1,
        "Tablo 5.1 yatay için 60°, dikey için 30° verir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "Uygulama 5.7",
    "title": "Zayıf akım tesisat devre sembolleri çizimi",
    "pages": "142–143",
    "parts": [
      [
        "Sembolleri tanı ve çiz",
        "Kitabın Görsel 5.34 listesinde sigorta, kaynak, zil, buton, kapı otomatiği, trafo, diyafon ve diğer montaj sembolleri gösterilir.",
        "Sembollerin açık ve kapalı şema biçimlerini incele. Kitaptaki görev, bunları A4 kâğıdında kurallara göre çizip açıklamalarını yazmaktır.",
        "bell-symbols"
      ],
      [
        "Çizim değerlendirmesi",
        "Cetvel, gönye ve daire şablonu çizimlerin düzgünlüğünü sağlar. Sembolleri ölçülü ve okunaklı çiz.",
        "Çizimini kaynak görselle karşılaştır; öğretmen değerlendirmesi ve kitap QR puanlama anahtarı ayrı fiziksel etkinliktir.",
        "bell-drawingtools"
      ]
    ],
    "questions": [
      [
        "Çizimlerde ne korunmalı?",
        [
          "Rastgele boyut",
          "Sembol ve hat hizası",
          "Kablo belirsizliği"
        ],
        1,
        "Sembol ve hatların düzeni okunabilirliği artırır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "Uygulama 5.8",
    "title": "Zil ve kapı otomatiği tesisatları",
    "pages": "144–147",
    "parts": [
      [
        "Bir buton, bir zil",
        "B1 normalde açıktır. Basıldığında Z1 üzerinden kapalı bir sekonder devresi oluşur.",
        "Bıraktığında akım yolu açılır ve ideal modelde zil susar. Kitabın Görsel 5.36 açık ve kapalı şemalarını karşılaştır.",
        "bell-one"
      ],
      [
        "Bir buton, iki zil",
        "B1 iki paralel zil kolunu birlikte besler. İki zil de aynı sekonder gerilimini alır.",
        "B1 bırakılınca iki zil de susar. Kaynak gücü gerçek zil yüklerine uygun olmalıdır.",
        "bell-two"
      ],
      [
        "İki buton, bir zil",
        "B1 ve B2 paralel kontaklardır. İkisinden herhangi biri kapandığında Z1 çalışır.",
        "İkisi de açık olduğunda zil susar. Bu düzen aynı dairenin iki ayrı çağrı noktasında kullanılabilir.",
        "bell-twobutton"
      ],
      [
        "Buton kontrollü kapı otomatiği",
        "K1 basılıyken KO1 bobini enerjilenir. Bırakıldığında bobin enerjisi kesilir.",
        "Sanal modelde hareketli kilit durumu ve devre şeması eşleşir; fiziksel uygulama öğretmen gözetimi gerektirir.",
        "bell-door"
      ]
    ],
    "questions": [
      [
        "İki buton, bir zil uygulaması bir dairede nasıl uygulanabilir? Açıklayınız.",
        [],
        0,
        "Biri bina girişine, diğeri daire kapısına ait iki paralel çağrı butonu aynı zili çalıştırabilir.",
        "Kitap s.147",
        "text"
      ],
      [
        "Bir buton, iki zil devresinde ziller nasıl bağlanır?",
        [
          "Paralel",
          "Seri",
          "Kaynaksız"
        ],
        0,
        "İki zil aynı 12 V sekonder gerilimini alır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "Uygulama 5.9",
    "title": "Aşağıdan çağırmalı zil ve kapı otomatiği tesisatları",
    "pages": "148–155",
    "parts": [
      [
        "İki kat, iki daire",
        "Her dairenin giriş ve kat butonu aynı dairenin zilini çalıştırır. B1 veya K1 yalnız Z1, B2 veya K2 yalnız Z2 için çağrı oluşturur.",
        "Her butonu ayrı dene, bırakınca ilgili zilin sustuğunu gözle. Kitap Görsel 5.40–5.41 ile karşılaştır.",
        "bell-apt2"
      ],
      [
        "İki kat, dört daire",
        "B1–B4 giriş butonları ve K1–K4 kat butonları dört bağımsız çağrı kolunu kontrol eder.",
        "Birden çok çağrı aynı anda etkin olabilir, ama yanlış daire çalmamalıdır. Görsel 5.42–5.43 kaynak şemalarını incele.",
        "bell-apt4"
      ],
      [
        "İki daire, kapı otomatikli",
        "Giriş ve kat B1/B2 butonları ilgili zili çalıştırır. K1 veya K2 ise ortak kapı otomatiğini enerjiler.",
        "Çağrı ile kapı açma farklı işlevlerdir. K1 ve K2 paralel komut verir; kitap Görsel 5.44–5.45 ile karşılaştır.",
        "bell-aptlock"
      ]
    ],
    "questions": [
      [
        "Devrelerde zillerden hiçbirinin çalışmamasının nedenleri neler olabilir? Açıklayınız.",
        [],
        0,
        "Besleme yok, koruma açmış, trafoda arıza, ortak sekonder hattında kopukluk veya ortak dağıtım bağlantısı hatalı olabilir. Enerjisiz kontrol ve öğretmen gözetimi gerekir.",
        "Kitap s.155",
        "text"
      ],
      [
        "B2 basıldığında hangi zil çalışır?",
        [
          "Z1",
          "Z2",
          "Her zaman tüm ziller"
        ],
        1,
        "Dairelere ayrılmış çağrı devresi Z2’yi seçer.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "Uygulama 5.10",
    "title": "İki katlı iki daireli görüntülü diyafon tesisatı",
    "pages": "156–158",
    "parts": [
      [
        "Açık şema ve bağlantı referansı",
        "Kitabın Görsel 5.46 şeması iki daire paneli, zil paneli, santral, kapı otomatiği ve zil trafosunu gösterir.",
        "Modelden modele terminal işlevleri değişebilir. Burada özgün kitap şeması gösteriliyor; sağdaki etkileşim yalnız işlev modelidir, üretici terminal çizimi değildir.",
        "bell-intercom"
      ],
      [
        "Kapalı şema ve işlev kontrolü",
        "Görsel 5.47 kablo güzergâhlarını ve kablo tiplerini gösterir. Sanal panelde daire çağrısı, görüşme ve kilit komutunu ayrı ayrı dene.",
        "Gerçek deneyde cihaz ayarı ve bağlantılar öğretmenin gözetiminde, üretici belgelerine göre kontrol edilir.",
        "bell-intercomclosed"
      ]
    ],
    "questions": [
      [
        "Diyafon sistemlerinde zil trafosu niçin kullanılır? Açıklayınız.",
        [],
        0,
        "Sistem tasarımında gereken düşük AC gerilimini sağlar; kapı otomatiği ve/veya ilgili düşük gerilimli donanım için kullanılır. Her diyafonun besleme türü üreticiye bağlıdır.",
        "Kitap s.158",
        "text"
      ]
    ]
  }
]);
