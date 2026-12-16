"use strict";
lessons.push(...[
  {
    "id": "5.1",
    "title": "İletken ve kablo bağlantıları",
    "pages": "116",
    "parts": [
      [
        "Tesisatın görevi",
        "Bir evde lambayı yakmak, bir cihazı beslemek ve kapı zilini çalıştırmak farklı ihtiyaçlardır. Hepsinde iletkenler enerji veya işaret taşır.",
        "Bağlantının sağlamlığı ve yalıtımı güvenli kullanım için önemlidir. Bu ünitede yalnız enerjisiz eğitim parçaları ve sanal deneylerle çalışacağız.",
        "wire-intro"
      ]
    ],
    "questions": [
      [
        "Evlerde kullanılan aydınlatma, priz ve zil tesisatlarının görevleri sizce nelerdir? Bu tesisatların birbirinden hangi yönleriyle farklı olduğunu düşünüyorsunuz?",
        [],
        0,
        "Aydınlatma ışık sağlar, priz cihazlara enerji sunar, zil ise çağrı bildirimi yapar. Zil genellikle zayıf akım sistemidir.",
        "Kitap s.116 hazırlık 1",
        "text"
      ],
      [
        "Elektrik enerjisinin bina girişinden başlayarak kullanım noktalarına kadar nasıl ulaştığını düşünüyorsunuz?",
        [],
        0,
        "Enerji, uygun koruma ve dağıtım elemanlarından geçerek tesisatın iletkenleriyle kullanım noktalarına ulaşır.",
        "Kitap s.116 hazırlık 2",
        "text"
      ]
    ]
  },
  {
    "id": "5.1.1",
    "title": "İletken ve kabloların özellikleri",
    "pages": "116",
    "parts": [
      [
        "İletken ve yalıtkan",
        "Bakır ve alüminyum elektrik akımını iyi iletir; plastik, cam ve kauçuk uygun koşullarda yalıtkan olarak kullanılır.",
        "İletkenin üstündeki yalıtkan, istenmeyen temasları engeller. Yalıtkan hasarı normal bağlantı değildir.",
        "wire-layers"
      ],
      [
        "Tek telli ve çok telli",
        "Tek telli iletken tek metal telden oluşur. Çok telli iletkende birden fazla ince tel birlikte akım taşır.",
        "Çok telli yapı daha esnek olabilir. Ancak kesit, tel sayısı değil metalin toplam kesit alanıdır.",
        "wire-strands"
      ],
      [
        "Damar ve dış kılıf",
        "Bir damar, iletken ve onu çevreleyen yalıtımdan oluşur. Bir kabloda bir veya birden fazla damar bulunabilir.",
        "Dış kılıf birden çok damarı bir arada tutabilir. Görselde bakır iletken, damar yalıtımı ve dış kılıfı ayrı ayrı incele.",
        "wire-layers"
      ]
    ],
    "questions": [
      [
        "Damar neyi içerir?",
        [
          "Yalnız dış kılıf",
          "İletken ve kendi yalıtımı",
          "Yalnız hava"
        ],
        1,
        "Damar, iletken ve etrafındaki yalıtım katmanıdır.",
        "Özgün pekiştirme"
      ],
      [
        "Hangi yapı genellikle daha esnektir?",
        [
          "Çok telli",
          "Tek telli",
          "Cam"
        ],
        0,
        "Çok ince tel birlikte bükülebilir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.1.2",
    "title": "Kablo çeşitleri",
    "pages": "116–117",
    "parts": [
      [
        "Kesit neyi anlatır?",
        "Kesit, iletken metalin enine alanıdır ve mm² ile belirtilir. Dış plastik kılıf bu alana dahil değildir.",
        "Daha büyük kesit genellikle daha fazla akım taşıyabilir; gerçek seçimde döşeme biçimi, sıcaklık, yalıtım ve koruma da önemlidir.",
        "wire-area"
      ],
      [
        "Zil teli ve NYFAZ",
        "Kitaptaki zil telleri 0,50 ve 0,75 mm² örnekleridir; düşük akımlı zil devrelerinde kullanılır.",
        "NYFAZ kordon kablo, esnek çok telli yapısıyla taşınabilir cihazlarda kullanılır.",
        "wire-types-a"
      ],
      [
        "NYA ve NYAF",
        "NYA tek damarlı tesisat iletkenidir. NYAF çok telli tek damarlı ve esnek yapıdadır.",
        "NYAF pano içi ve dar alanlarda kullanılır; gerçek seçim üretici anma değerlerine göre yapılır.",
        "wire-types-b"
      ],
      [
        "TTR ve NYM",
        "TTR olarak da adlandırılan NYMHY çok damarlı esnek kablo ailesidir. NYM dış kılıflı tesisat kablosudur.",
        "Kablonun kullanım yeri ve damar sayısı etiketinden ve teknik özelliklerinden belirlenir.",
        "wire-types-c"
      ],
      [
        "Koaksiyel, diyafon ve telefon",
        "Koaksiyel kablonun merkez iletkeni, dielektriği ve ekranı vardır. DT8 ve DT12 diyafon kablolarında birden fazla ince damar bulunur.",
        "Telefon kabloları haberleşmede kullanılır. Veri iletimi için tasarlanmış kabloları güç kablosuyla karıştırmayalım.",
        "wire-types-d"
      ],
      [
        "CAT5e ve CAT6",
        "Data kablosunda dört bükümlü çift bulunur. Bükümlü çiftler parazit etkisini azaltmaya yardımcı olur.",
        "Konnektör takıldığında damar sırası ve her iki uçtaki bağlantılar test edilmelidir.",
        "wire-types-e"
      ]
    ],
    "questions": [
      [
        "Kesitin birimi nedir?",
        [
          "mm²",
          "V",
          "Hz"
        ],
        0,
        "Metal kesit alanı mm² ile belirtilir.",
        "Özgün pekiştirme"
      ],
      [
        "Pano içindeki esnek tek damarlı kablo örneği?",
        [
          "NYAF",
          "Koaksiyel",
          "Telefon kablosu"
        ],
        0,
        "NYAF çok telli ve esnektir.",
        "Özgün pekiştirme"
      ],
      [
        "Ekran ve dielektrik hangi kabloya özgüdür?",
        [
          "NYA",
          "Koaksiyel",
          "Zil teli"
        ],
        1,
        "Koaksiyel yapıda merkez iletken ve ekran ayrı katmanlardır.",
        "Özgün pekiştirme"
      ],
      [
        "CAT6 hangi iş için tasarlanır?",
        [
          "Isıtıcı besleme",
          "Bilgisayar ağı",
          "Motor sargısı"
        ],
        1,
        "CAT6 veri iletimi için kullanılır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.1.3",
    "title": "İletken ek ve bağlantılarında kullanılan araç gereç",
    "pages": "118",
    "parts": [
      [
        "Tutma ve kesme araçları",
        "Pense tutar, sıkar ve büker. Yan keski keser, kargaburnu dar yerde tutmaya yardımcı olur.",
        "Kablo makası kalın kabloya uygundur. Kesilecek iletken ve aletin uygunluğu öğretmenle kontrol edilir.",
        "wire-tools"
      ],
      [
        "Soyma ve krimp",
        "Kablo soyucu ve otomatik soyucu yalıtımı kaldırmak için, krimp pensesi terminali sıkmak için kullanılır.",
        "İletken tellerini zedelemek veya kesmek bağlantının güvenilirliğini azaltır. Falçata kesici bir alettir, öğrenciler için güvenli soyucu tercih edilir.",
        "wire-tools"
      ],
      [
        "Vida ve yardımcı araçlar",
        "Düz ve yıldız tornavida, klemens tornavidası, alyan seti vidaları uygun uçla işler; kurbağacık somunları, çekiç darbe gereken işleri destekler.",
        "Kontrol kalemi tek başına gerilimsizliği kanıtlamaz. İzole bant uygun yalıtım için kullanılır.",
        "wire-tools"
      ]
    ],
    "questions": [
      [
        "Kablo yüksüğünü sıkmak için hangisi kullanılır?",
        [
          "Krimp pensesi",
          "Çekiç",
          "Kontrol kalemi"
        ],
        0,
        "Uygun krimp kalıbı terminali sıkıştırır.",
        "Özgün pekiştirme"
      ],
      [
        "Kontrol kalemi tek başına gerilimsizliği kanıtlar mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Güvenli gerilimsizlik doğrulaması yetkin kişi ve uygun cihaz gerektirir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.1.4",
    "title": "İletken ekleme yöntemleri ve bağlantı elemanları",
    "pages": "119–120",
    "parts": [
      [
        "Düz ek ve çift düz ek",
        "Düz ek aynı doğrultudaki iki iletkeni birleştirir. Çift düz ekte iki bağımsız damar çifti birbirine karıştırılmadan birleştirilir.",
        "Eklerin birbirine temas etmemesi gerekir. Gerçek tesisatta uygun onaylı bağlantı elemanı ve muhafaza tercih edilir.",
        "wire-joint"
      ],
      [
        "T ek, düğümlü T ve çift T",
        "T ek bir ana iletkenden dal oluşturur. Düğümlü T, kitapta mekanik dayanımı artıran örnek olarak gösterilir.",
        "Çift T ek daha fazla dallanma sağlar. Ayrı damarlar asla birbirine kısa devre edilmez.",
        "wire-tee"
      ],
      [
        "Klemensler",
        "Vidalı, yaylı, ray tipi ve geçmeli klemensler iletkenleri mekanik olarak tutar ve elektriksel temas oluşturur.",
        "Bağlantı elemanı iletken tipine, kesitine ve anma değerlerine uygun olmalıdır.",
        "wire-terminal"
      ],
      [
        "Pabuç ve yüksük",
        "Pabuçlar uygun bağlantı noktalarına, yüksükler çok telli iletkenlerin uçlarına takılabilir.",
        "Doğru boyut ve krimp aracı tellerin düzenli ve sağlam şekilde tutulmasına yardımcı olur.",
        "wire-ferrule"
      ],
      [
        "Konnektör ve makaron",
        "F konnektörü koaksiyel, RJ11 telefon ve RJ45 veri kablolarında kullanılır.",
        "Makaron yalıtım sağlar; tek başına elektriksel veya mekanik ek oluşturmaz.",
        "wire-connector"
      ]
    ],
    "questions": [
      [
        "Gevşek bağlantı neye yol açabilir?",
        [
          "Aşırı ısınma ve ark",
          "Her zaman daha düşük direnç",
          "Kablo kesitinin artması"
        ],
        0,
        "Temas direnci artabilir ve ısınma ortaya çıkabilir.",
        "Özgün pekiştirme"
      ],
      [
        "Makaronun görevi nedir?",
        [
          "Enerji üretmek",
          "Yalıtmak",
          "Akımı ölçmek"
        ],
        1,
        "Makaron yalıtım kılıfıdır.",
        "Özgün pekiştirme"
      ],
      [
        "Çift düz ekte damarlar nasıl olmalıdır?",
        [
          "Birbirine değmeli",
          "Ayrı ve yalıtılmış",
          "Hepsi aynı düğüm"
        ],
        1,
        "Ayrı devre damarları elektriksel olarak ayrılmış kalmalıdır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "Uygulama 5.1",
    "title": "İletkenlerde kesme, soyma ve yalıtma işlemleri",
    "pages": "121–122",
    "parts": [
      [
        "Kesme ve soyma",
        "Kitap, tek ve çok telli 1,5 mm² eğitim iletkenleriyle kesme ve soyma çalışması yapmayı ister.",
        "Enerjisiz numunede yalıtım kaldırılırken metal teller zarar görmemelidir. Uygun el aleti ve öğretmen gözetimi gerekir.",
        "wire-cut"
      ],
      [
        "Makaronla yalıtma",
        "Makaron açılmış bölgeyi örtecek şekilde konumlandırılır. Isıyla daralan makaron ısı etkisiyle küçülür.",
        "Isı işlemi öğretmen gözetiminde, uygun araçla yapılır. Sanal sahnede yalıtımın açık ve kapalı durumunu karşılaştır.",
        "wire-shrink"
      ]
    ],
    "questions": [
      [
        "Soyma sonrasında hangisi kabul edilmez?",
        [
          "Sağlam bakır teller",
          "Kesilmiş veya zedelenmiş teller",
          "Uygun yalıtım"
        ],
        1,
        "Tellerde kesilme ve zedelenme kabul edilmez.",
        "Özgün pekiştirme"
      ],
      [
        "Makaron neyi örtmelidir?",
        [
          "Açıkta kalan bölgeyi",
          "Alet sapını",
          "Sadece kablo etiketini"
        ],
        0,
        "Uygun yalıtım açık bölgeyi bütünüyle kapsamalıdır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "Uygulama 5.2",
    "title": "Çeşitli iletken ekleri",
    "pages": "123–125",
    "parts": [
      [
        "Düz ek",
        "Kitaptaki fotoğraflarda iki enerjisiz eğitim iletkeninin aynı doğrultuda birleştirilmesi gösterilir.",
        "Sanal süreklilik testinde doğru ek kapalı yol, ayrılmış ek açık yol oluşturur.",
        "wire-jointlab"
      ],
      [
        "Çift düz ek",
        "İki damar çifti ayrı ayrı birleştirilir. Bir damarın bağlantısı diğerine değmemelidir.",
        "Ayrı damarların birbirine temas etmesi kısa devreye sebep olabilir. Her damar kendi hattında kalır.",
        "wire-double"
      ],
      [
        "T ek",
        "T biçiminde bağlantıda tek düğümden bir dal çıkar. Düğüm noktası şemada açıkça belirtilir.",
        "Bir dal ayrıldığında ana iletkenin sürekliliği korunabilir.",
        "wire-teelab"
      ],
      [
        "Çift T ek",
        "Kitap iki damarın T biçiminde eklenmesini fotoğraflarla gösterir. Her damar kendi elektriksel hattında kalmalıdır.",
        "Bağlantı ve yalıtım öğretmen tarafından kontrol edilmelidir.",
        "wire-doubletee"
      ]
    ],
    "questions": [
      [
        "Çift düz ve çift T ek işlemlerinde iletkenlerin birbirine temas etmemesinin önemini açıklayınız.",
        [],
        0,
        "Farklı damarların istemeden birleşmesi kısa devre, elektrik çarpması veya hasar tehlikesi yaratabilir. Bağlantılar ayrı ve yalıtılmış kalmalıdır.",
        "Kitap s.125",
        "text"
      ]
    ]
  },
  {
    "id": "Uygulama 5.3",
    "title": "Yüksük, kablo pabucu ve klemens bağlantıları",
    "pages": "126–128",
    "parts": [
      [
        "Yüksük montajı",
        "Kitap çok telli kablo uçlarına uygun yüksük takılması ve krimp edilmesini gösterir.",
        "Teller yüksüğün içinde kalmalı; uygun boyut ve aletle mekanik bağlantı kontrol edilmelidir.",
        "wire-ferrulelab"
      ],
      [
        "Vidalı klemens",
        "Klemens iki iletkenin elektriksel temasını sağlamak için kullanılabilir.",
        "Klemens tipine uygun iletken hazırlığı ve sıkma koşulları gerekir. Çıplak metal dışarı taşmamalıdır.",
        "wire-screw"
      ],
      [
        "Ray tipi klemens",
        "DIN rayı klemensi taşır; normal geçiş klemensinde iletkenler kendi metal temas parçası üzerinden birleşir.",
        "Rayın kendisi otomatik olarak her klemensin elektriksel hattı değildir. PE klemensleri ayrı işlevdedir.",
        "wire-rail"
      ],
      [
        "Pabuç montajı",
        "Kablo pabucu bağlantı noktasına uygun şekil ve kesitte seçilir.",
        "Sıkma işlemi doğru aletle yapılır ve bağlantı gevşeklik açısından kontrol edilir.",
        "wire-lug"
      ]
    ],
    "questions": [
      [
        "Kablo pabuçları ve klemensler niçin farklı şekillerde ve ölçülerde üretilmiştir? Açıklayınız.",
        [],
        0,
        "Farklı iletken kesitleri, terminal şekilleri, mekanik ve elektriksel anma koşulları için uygun bağlantı gerekir.",
        "Kitap s.128",
        "text"
      ]
    ]
  },
  {
    "id": "Uygulama 5.4",
    "title": "Özel kablolara çeşitli konnektörlerin takılması",
    "pages": "129–131",
    "parts": [
      [
        "F konnektör",
        "Koaksiyel kablonun merkez iletkeni ile ekranı farklı işlevdedir. F konnektörü bu katmanlara uygun bağlantı sağlar.",
        "Ekran teli merkez iletkene temas etmemelidir. Uygun konnektör ve test cihazıyla bağlantı doğrulanır.",
        "wire-coax"
      ],
      [
        "RJ45 ve T568B",
        "Kitaptaki T568B sırası beyaz-turuncu, turuncu, beyaz-yeşil, mavi, beyaz-mavi, yeşil, beyaz-kahverengi ve kahverengidir.",
        "Sanal test cihazıyla uçların 1–8 eşleşmesini incele. Damar sırasının değişmesi bağlantı hatası oluşturabilir.",
        "wire-rj45"
      ],
      [
        "RJ11 telefon konnektörü",
        "RJ11 telefon kablosunda kullanılan konnektördür. Kitap kullanılan kablo tipine göre iki veya dört damarı gösterir.",
        "Bağlantı tipi cihaza uygun olmalı ve test cihazıyla doğrulanmalıdır.",
        "wire-rj11"
      ]
    ],
    "questions": [
      [
        "CAT6 kablo uç bağlantılarında damar sıralamasının yanlışlıkla değiştirilmesi hangi olumsuz sonuçlara sebep olur? Açıklayınız.",
        [],
        0,
        "Uç eşleşmeleri bozulabilir; bağlantı kurulamayabilir, veri hataları veya hız düşüşü görülebilir. Kablo test cihazı ile kontrol edilir.",
        "Kitap s.131",
        "text"
      ]
    ]
  },
  {
    "id": "Uygulama 5.5",
    "title": "Uzatma kablosu uygulamaları",
    "pages": "132–134",
    "parts": [
      [
        "Dişi fişli uzatma kablosu",
        "Kitap topraklı erkek ve dişi fişli uzatma kablosunu gösterir. Bu çalışmada iletkenlerin bağlantısı enerjisiz örnekle incelenir.",
        "Koruma iletkeni PE, faz ve nötrden ayrıdır. Fiş ve muhafaza tipine uygunluk ve mekanik sabitleme önemlidir.",
        "wire-extension"
      ],
      [
        "Grup priz",
        "Grup prizde yükler birbirine paralel bağlanır. PE koruma hattı yük akımının normal dönüş yolu değildir.",
        "Sanal modelde ayrı L, N ve PE hatlarını izle. Fiziksel şebeke bağlantısı yalnız yetkili öğretmen kontrolünde yapılır.",
        "wire-strip"
      ],
      [
        "Anahtarlı grup priz",
        "Anahtar, modelde yük beslemesini keser; PE kesilmez. Gerçek cihazlarda anahtarın kutup sayısı ve fişin ters takılabilmesi dikkate alınmalıdır.",
        "Anahtar kapalı olsa dahi cihazın gerilimsiz olduğu varsayılmaz. Sanal kontrol, gerçek güvenlik ölçümünün yerine geçmez.",
        "wire-strip-sw"
      ]
    ],
    "questions": [
      [
        "Bağlantılarda, iletken uçlarının belirlenen uzunluktan fazla açılmasının sakıncaları nelerdir? Açıklayınız.",
        [],
        0,
        "Çıplak metal dışarıda kalabilir; temas, kısa devre ve elektrik çarpması tehlikesi artar. Üretici tarafından belirlenen uygun soyma uzunluğu gerekir.",
        "Kitap s.134",
        "text"
      ]
    ]
  },
  {
    "id": "Uygulama 5.6",
    "title": "Lamba ve armatür bağlantıları",
    "pages": "135–136",
    "parts": [
      [
        "Seyyar lamba",
        "Kitap uzatmalı seyyar lamba ve E27 duy kullanımını gösterir. Sanal devrede iki besleme iletkeni lambayı çalıştırır.",
        "Duy, kablo ve muhafaza güvenliği cihaz sınıfına göre değerlendirilir; koruma iletkeni gerekli cihazlarda kullanılır.",
        "wire-portable"
      ],
      [
        "Sensörlü armatür",
        "Hareket sensörü algılama sonucunda armatürün lambalarını çalıştırabilir. Kitap sensörlü armatür uygulamasını gösterir.",
        "Sanal modelde hareket algılama durumunu değiştir; lambaların yanma durumu değişir. Gerçek sensörün terminal bağlantısı üretici şemasına göre değişir.",
        "wire-sensor"
      ]
    ],
    "questions": [
      [
        "Armatürdeki kablo bağlantılarının gevşek olmasının sakıncaları nelerdir? Açıklayınız.",
        [],
        0,
        "Gevşek temas direnç artışı, ısınma, ark, kesintili çalışma ve yangın tehlikesi oluşturabilir. Enerjisiz bağlantı uygun şekilde kontrol edilir.",
        "Kitap s.136",
        "text"
      ]
    ]
  }
]);
