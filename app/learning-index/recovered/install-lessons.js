"use strict";
lessons.push(...[
  {
    "id": "5.3",
    "title": "Aydınlatma ve priz tesisat devreleri",
    "pages": "159",
    "parts": [
      [
        "Tesisatın dört bölümü",
        "Elektrik enerjisi bina girişinden sayaçlara, ardından daire panosuna ulaşır. Ana kolon, kolon, linye ve sorti farklı görevler üstlenir.",
        "Linye, panodan bir alıcı grubuna; sorti ise dağıtım noktasından tek alıcıya giden son bağlantıdır.",
        "install-ref48"
      ]
    ],
    "questions": [
      [
        "Sayaçtan daire panosuna uzanan hat?",
        [
          "Kolon",
          "Sorti",
          "Nötr barası"
        ],
        0,
        "Kolon hattı sayaç sonrası panoya ulaşır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.1",
    "title": "Kuvvetli akım tesisatları",
    "pages": "159",
    "parts": [
      [
        "Linye ve sorti",
        "Aydınlatma ve priz grupları ayrı linyelerle beslenir. Kitapta aydınlatma için 1,5 mm², priz için 2,5 mm² bakır iletken örnekleri verilir.",
        "Kesit ve koruma seçimi gerçek projede yük, döşeme koşulları ve yürürlükteki kurallarla doğrulanır. N mavi, PE yeşil-sarı, L kahverengi/siyah/gri olarak ayrılır.",
        "install-ref48"
      ]
    ],
    "questions": [
      [
        "PE iletkeninin rengi?",
        [
          "Mavi",
          "Yeşil-sarı",
          "Kahverengi"
        ],
        1,
        "PE koruma iletkenidir; nötr değildir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.2",
    "title": "Tesisat malzemeleri",
    "pages": "160–163",
    "parts": [
      [
        "Koruma, anahtar ve alıcı",
        "Sigorta hattı aşırı akıma karşı korur; kaçak akım koruması farklı bir iş yapar. Anahtar, lambayı kontrol eder.",
        "Fiş ve priz enerji bağlantısı, duy ve armatür ise lambanın bağlantı ve mekanik desteğini sağlar.",
        "install-ref50"
      ]
    ],
    "questions": [
      [
        "Kaçak akım koruması aşırı akım sigortasının yerine geçer mi?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "İşlevleri farklıdır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.2.1",
    "title": "Otomatik sigortalar",
    "pages": "160",
    "parts": [
      [
        "Açma karakteristiği",
        "Sigorta normal akımı taşır, aşırı akımda akımın büyüklüğüne ve süresine bağlı olarak açar.",
        "B ve C karakteristikleri farklı kalkış akımlarına uygundur; nominal akım tek başına doğru seçim için yeterli değildir.",
        "install-ref48"
      ]
    ],
    "questions": [
      [
        "Sigorta hangi hatta seri olur?",
        [
          "Koruduğu aktif hat",
          "PE",
          "L ve N arasına paralel"
        ],
        0,
        "Korunan aktif hatta seri bağlanır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.2.2",
    "title": "Kaçak akım koruma rölesi",
    "pages": "160–161",
    "parts": [
      [
        "Giden ve dönen akım",
        "Sağlam devrede fazdan giden akım nötrden döner. Fark akımı oluştuğunda koruma cihazı bunu algılar.",
        "Sanal örnekte 30 mA sınırına ulaşan kaçak, iki kutuplu kontağı açtırır. Bu ideal öğretim modeli, gerçek cihazın zaman-akım eğrisi değildir.",
        "install-rcd"
      ]
    ],
    "questions": [
      [
        "KAKR hangi büyüklüğü izler?",
        [
          "Faz ve nötr akımlarının farkı",
          "Lamba rengi",
          "Toprak iletkeni uzunluğu"
        ],
        0,
        "Fark akımı algılanır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.2.3",
    "title": "Elektrik anahtarları",
    "pages": "161",
    "parts": [
      [
        "Adi ve komütatör",
        "Adi anahtar bir yük grubunu kontrol eder. Komütatör iki ayrı grubu bağımsız yönetir.",
        "Vaviyen iki konumlu değiştirici kontağa sahiptir; iki ayrı noktadan kontrol için iki adet kullanılır.",
        "install-ref50"
      ]
    ],
    "questions": [
      [
        "İki grubu tek noktadan ayrı ayrı kontrol etmek için?",
        [
          "Komütatör",
          "Sigorta",
          "Priz"
        ],
        0,
        "İki bağımsız anahtarlama kolu vardır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.2.4",
    "title": "Fişler",
    "pages": "162",
    "parts": [
      [
        "Fiş ve enerji bağlantısı",
        "Fiş cihazın enerji bağlantısını prize taşır. Topraklama gerektiren cihazlarda koruma kontağı bulunmalıdır.",
        "Hasarlı fiş ve kablo kullanılmaz. Fiziksel işlem enerji kesilmiş halde yetkin gözetimle yapılır.",
        "install-ref51"
      ]
    ],
    "questions": [
      [
        "Hasarlı fişle ne yapılır?",
        [
          "Kullanılmaz",
          "Islatılır",
          "Enerjiliyken açılır"
        ],
        0,
        "Hasarlı yalıtım tehlikelidir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.2.5",
    "title": "Elektrik prizleri",
    "pages": "162",
    "parts": [
      [
        "Sıva altı, sıva üstü ve etanj",
        "Prizler cihazların beslenmesi için bağlantı noktasıdır. Nemli ve tozlu yerlerde uygun koruma sınıfı seçilir.",
        "Topraklı prizde PE ayrı koruma hattıdır; çalışma nötrü olarak kullanılmaz.",
        "install-ref52"
      ]
    ],
    "questions": [
      [
        "Etanj prizin farkı?",
        [
          "Uygun muhafaza ile dış etkilere karşı koruma",
          "PE gerektirmez",
          "Gerilimi otomatik düşürür"
        ],
        0,
        "Koruma derecesi model ve montaja bağlıdır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.2.6",
    "title": "Duylar ve armatürler",
    "pages": "162–163",
    "parts": [
      [
        "Duy",
        "Vidalı duylarda anahtarlanan fazın merkez kontağa, nötrün dişli kısma gelmesi güvenli tasarım ilkesidir.",
        "Lamba değiştirmeden önce enerji kesilir; yalnız anahtarın konumuna güvenilmez.",
        "install-ref53"
      ],
      [
        "Armatür",
        "Armatür lambayı taşır ve ortam koşullarına göre mekanik koruma sağlar.",
        "Metal gövdeli sınıf I cihazın koruma bağlantısı ile çift yalıtımlı sınıf II cihazın yapısı farklıdır.",
        "install-ref54"
      ]
    ],
    "questions": [
      [
        "Vidalı duyda anahtarlanan fazın hedefi?",
        [
          "Merkez kontak",
          "PE",
          "Dış diş"
        ],
        0,
        "Merkez kontak tercih edilir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.2.7",
    "title": "LED lambalar",
    "pages": "163",
    "parts": [
      [
        "Işık ve enerji",
        "LED lamba elektrik enerjisini ışığa dönüştürür. Aynı aydınlık için daha az güç kullanabilen modeller bulunur.",
        "LED sürücüsü LED’in gereksinimlerine uygun akım veya gerilim sağlamalıdır.",
        "install-ref55"
      ]
    ],
    "questions": [
      [
        "LED sürücüsü neye göre seçilir?",
        [
          "LED özellikleri",
          "Sadece renk",
          "Kablo boyası"
        ],
        0,
        "Gerilim, akım ve güç uyumu gerekir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.2.8",
    "title": "İmpuls röle",
    "pages": "163",
    "parts": [
      [
        "Darbe ve hafıza",
        "İmpuls röle her yeni buton darbesinde yük kontağının konumunu değiştirir.",
        "Buton bırakıldığında kontak son konumunu korur. Böylece çok noktadan aydınlatma kontrolü yapılır.",
        "install-impulse"
      ]
    ],
    "questions": [
      [
        "Buton bırakılırsa impuls röle kontağı?",
        [
          "Son konumu korur",
          "Daima açılır",
          "Daima kapanır"
        ],
        0,
        "Darbe akım rölesi durum değiştirir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.3",
    "title": "Topraklama sistemleri",
    "pages": "164",
    "parts": [
      [
        "Koruma, işletme ve fonksiyon",
        "Koruma topraklaması erişilebilir metal bölümlerde arıza durumunda korumayı destekler. İşletme topraklaması sistemin referansını, fonksiyon topraklaması belirli işlevleri destekler.",
        "PE normal yük akımının dönüş hattı değildir. Topraklama düzeni ve koruma cihazları birlikte değerlendirilir.",
        "install-ref57"
      ]
    ],
    "questions": [
      [
        "PE normal yük akımını taşımak için kullanılır mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "PE koruma amaçlıdır.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "5.3.4",
    "title": "Açık ve kapalı şema çizim teknikleri",
    "pages": "165–166",
    "parts": [
      [
        "İki gösterim",
        "Açık şemada her iletken ayrı çizilir; kapalı şemada tesisat yolu ve iletken sayıları gösterilir.",
        "Önce bağlantıların doğruluğu, sonra yerleşim ve hat açıklamaları kontrol edilir. Kapalı şema, açık kontak anlamına gelmez.",
        "install-ref58"
      ]
    ],
    "questions": [
      [
        "Kapalı tesisat şemasında tek çizgi neyi temsil eder?",
        [
          "İletkenlerin tesisat yolunu",
          "Mutlaka tek iletkeni",
          "Mutlaka kapalı anahtarı"
        ],
        0,
        "Hat üzerindeki işaretler iletken sayısını belirtir.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "Uygulama 5.11",
    "title": "Kuvvetli akım sembolleri çizimi",
    "pages": "167–169",
    "parts": [
      [
        "Sembol tablosu 1",
        "Kitabın Görsel 5.59 tablosunu incele. Elemanların açık ve kapalı şema gösterimlerini karşılaştır.",
        "A4 çizimde hizalama, ölçü ve çizgi kalınlıklarını kontrol et.",
        "install-ref59"
      ],
      [
        "Sembol tablosu 2",
        "Görsel 5.60 ikinci sembol grubunu gösterir.",
        "Sembolün işlevini açıklayarak çizimini kaynakla karşılaştır.",
        "install-ref60"
      ]
    ],
    "questions": [
      [
        "Şemalar hangi sembolleri kullanmalı?",
        [
          "Standart sembolleri",
          "Rastgele şekilleri"
        ],
        0,
        "Standart semboller okunabilirlik sağlar.",
        "Özgün pekiştirme"
      ]
    ]
  },
  {
    "id": "Uygulama 5.12",
    "title": "Adi anahtarlı aydınlatma",
    "pages": "170–172",
    "parts": [
      [
        "Tek lamba",
        "S1 kapandığında L1 enerjilenir; açıldığında söner. Faz kontrol edilir, nötr dönüşü kesilmez.",
        "Sanal anahtarı değiştirerek şemadaki kontakla lamba durumunu karşılaştır.",
        "install-single"
      ],
      [
        "Lamba grubu",
        "Lambalar paralel bağlıdır ve tek anahtarla birlikte çalışır.",
        "Bir lambanın kopması diğerinin çalışmasını zorunlu olarak engellemez.",
        "install-group"
      ],
      [
        "Kitap açık ve kapalı şemaları",
        "Görsel 5.61 ve 5.62 kitap uygulamalarını gösterir.",
        "Gerçek tesisat işlemleri yalnız öğretmen gözetiminde; burada sanal model kullanıyoruz.",
        "install-ref62"
      ]
    ],
    "questions": [
      [
        "Tesisat devrelerinde lamba grubu kullanılmasının nedeni nedir? Açıklayınız.",
        [],
        0,
        "Birden fazla ışık noktasını birlikte kontrol etmek ve gerekli aydınlık düzeyini sağlamak.",
        "Kitap s. 172",
        "text"
      ]
    ]
  },
  {
    "id": "Uygulama 5.13",
    "title": "Komütatör anahtarlı aydınlatma",
    "pages": "173–175",
    "parts": [
      [
        "İki bağımsız lamba",
        "S1 ve S2 ortak beslemeden ayrı lamba kollarını kontrol eder.",
        "Her iki kol da bağımsız açılıp kapanabilir.",
        "install-dual"
      ],
      [
        "İki lamba grubu",
        "Her çıkış bir paralel lamba grubunu yönetir.",
        "Birinci grubu kapatmak ikinci grubun durumunu değiştirmez.",
        "install-dualgroup"
      ],
      [
        "Kitap şeması",
        "Görsel 5.64 grup bağlantısını gösterir.",
        "Açık ve kapalı şema aynı tesisatı farklı biçimde gösterir.",
        "install-ref64"
      ]
    ],
    "questions": [
      [
        "Komütatör anahtarın kullanım amacını açıklayınız.",
        [],
        0,
        "İki ayrı lambayı veya lamba grubunu aynı noktadan bağımsız kontrol etmek.",
        "Kitap s. 175",
        "text"
      ]
    ]
  },
  {
    "id": "Uygulama 5.14",
    "title": "Vaviyen anahtarlı aydınlatma",
    "pages": "176–178",
    "parts": [
      [
        "İki konumlu kontak",
        "İki değiştirici anahtarın ortak uçları ve iki gezgin hat vardır.",
        "Bu düz gezgin bağlantısı modelinde iki anahtar aynı gezgin hattı seçerse lamba yanar. Herhangi birini değiştirince durum tersine döner.",
        "install-two-way"
      ],
      [
        "Lamba grubu",
        "İki noktadan kontrol edilen paralel lamba grubu aynı mantıkla çalışır.",
        "Her iki anahtarın dört olası konumunu dene.",
        "install-two-way-group"
      ],
      [
        "Kitap şeması",
        "Görsel 5.66 grup tesisatını gösterir.",
        "Kapalı şema hat güzergâhlarını, açık şema ayrı iletkenleri gösterir.",
        "install-ref66"
      ]
    ],
    "questions": [
      [
        "Her bir vaviyen anahtarının görevini ve çalışma şeklini açıklayınız.",
        [],
        0,
        "Birinci değiştirici fazı iki gezgin hattan birine, ikinci değiştirici seçtiği gezgin hattı lamba koluna aktarır. Herhangi biri değiştirilince ışığın durumu tersine döner.",
        "Kitap s. 178",
        "text"
      ]
    ]
  },
  {
    "id": "Uygulama 5.15",
    "title": "Dimmer anahtarlı aydınlatma",
    "pages": "179–180",
    "parts": [
      [
        "Işık şiddeti",
        "Dimmer uyumlu lambanın gücünü ve ışık şiddetini ayarlar.",
        "Bu sanal model yalnız göreli parlaklığı gösterir; gerçek faz kesme dalga şekli ve güç hesabı değildir.",
        "install-dimmer"
      ],
      [
        "Kitap şeması",
        "Görsel 5.67 bağlantıyı gösterir.",
        "Dimmer ile lamba türünün uyumlu olması gerekir.",
        "install-ref67"
      ]
    ],
    "questions": [
      [
        "Görsel 5.67’de verilen devrenin çalışmasını açıklayınız.",
        [],
        0,
        "Dimmer, uyumlu lambaya aktarılan gücü ayarlayarak ışık şiddetini değiştirir; kapatıldığında lamba söner.",
        "Kitap s. 180",
        "text"
      ]
    ]
  },
  {
    "id": "Uygulama 5.16",
    "title": "İmpuls röleli aydınlatma",
    "pages": "181–183",
    "parts": [
      [
        "Üç noktadan kontrol",
        "Üç buton aynı kontrol bobinine darbe verir. Röle yük kontağını her yeni darbede tersler.",
        "Bir butona bas ve bırak. Lamba son durumunu korur; başka butona basınca değişir.",
        "install-impulse"
      ],
      [
        "Kitap açık şeması",
        "Görsel 5.68 kontrol ve yük devrelerini gösterir.",
        "Gerçek rölenin bobin gerilimi ve terminal dizilimi üretici belgesine bağlıdır.",
        "install-ref68"
      ],
      [
        "Kapalı şema",
        "Görsel 5.69 tesisat güzergâhını gösterir.",
        "Açık ve kapalı şemaları karşılaştır.",
        "install-ref69"
      ]
    ],
    "questions": [
      [
        "Bir impuls röle nerelerde kullanılır? Açıklayınız.",
        [],
        0,
        "Merdiven, koridor, salon gibi birden çok noktadan aydınlatma kontrolü gereken yerlerde.",
        "Kitap s. 183",
        "text"
      ]
    ]
  },
  {
    "id": "Uygulama 5.17",
    "title": "LED armatürlü aydınlatma",
    "pages": "184–186",
    "parts": [
      [
        "LED şerit ve sürücü",
        "Kitap Görsel 5.70 şerit LED ve sürücü bağlantısını gösterir. Klipsle uç uca ekleme, LED modüllerinin elektriksel olarak seri olduğu anlamına gelmez.",
        "Gerçek gerilim, akım ve polarite sürücü ve LED etiketine uygun olmalıdır.",
        "install-ref70"
      ],
      [
        "LED dimmer",
        "Görsel 5.71 LED dimmer uygulamasıdır.",
        "Uyumlu sabit gerilim şeridi için örnek sanal PWM modelinde görev oranı ışık seviyesini değiştirir.",
        "install-led"
      ],
      [
        "LED armatür",
        "Görsel 5.72 armatür bağlantısıdır.",
        "Armatürün sürücü ve şebeke bağlantısı üreticiye göre doğrulanır.",
        "install-ref72"
      ]
    ],
    "questions": [
      [
        "LED’li armatürlerin LED lambalara göre avantaj ve dezavantajlarını açıklayınız.",
        [],
        0,
        "Entegre armatür optik dağılım ve mekanik bütünlük sağlayabilir; LED modülü veya sürücü arızalandığında onarım/değişim daha zor olabilir. Bu özellikler modele bağlıdır.",
        "Kitap s. 186",
        "text"
      ]
    ]
  },
  {
    "id": "Uygulama 5.18",
    "title": "İki linyeli priz tesisatı",
    "pages": "187–188",
    "parts": [
      [
        "Ayrı linyeler",
        "Kitapta P2/P4 ve P1/P3 ayrı priz gruplarıdır. Her grup ayrı sigortayla kontrol edilir.",
        "Sanal devrede faz ve nötr KAKR üzerinden geçer; PE ayrı koruma hattıdır. Gerilim gösterimi ideal L–N ölçümüdür.",
        "install-socket"
      ],
      [
        "Kitap açık ve kapalı şemaları",
        "Görsel 5.73 iki linyeli tesisatı gösterir.",
        "Priz ve USB prizi gerçek bağlantısı cihazın belgesine göre yapılır; 230 V fiziksel deney burada yapılmaz.",
        "install-ref73"
      ]
    ],
    "questions": [
      [
        "Etanj ile normal topraklı prizler arasında ne gibi farklar bulunur? Açıklayınız.",
        [],
        0,
        "Etanj priz, uygun montaj ve kapakla su/toz etkilerine karşı belirtilen IP korumasını sağlar. Her iki tipte de koruma topraklaması bulunabilir; ortam ve IP derecesi seçimi belirler.",
        "Kitap s. 188",
        "text"
      ]
    ]
  }
]);
