window.EDU_TRANSITION=[
  {
    "key": "led",
    "id": "edu9-tee-u5-app17",
    "order": 17,
    "orderText": "Uygulama 5.17",
    "title": "LED armatürlü aydınlatma uygulamaları",
    "pages": [
      184,
      186
    ],
    "goal": "Bir LED sürücüsünün çıkış türü ve gerilimi yükle uyumlu olmalıdır. Sabit gerilimli şerit ile sabit akımlı LED modülü aynı şekilde beslenmez.",
    "bridge": "Daha önce öğrendiğimiz ölçüm ve bağlantı ilişkilerini yeni bir örnek üzerinde birleştirelim.",
    "sections": [
      [
        "Temel kavram",
        "Bir LED sürücüsünün çıkış türü ve gerilimi yükle uyumlu olmalıdır. Sabit gerilimli şerit ile sabit akımlı LED modülü aynı şekilde beslenmez."
      ],
      [
        "Neden ve hesap",
        "12 V, 4,8 W/m varsayılan şerit bir metre başına 0,4 A çeker. İki metre için 0,8 A ve 9,6 W gerekir. Uygun sabit gerilim şeritlerinin uç uca uzatılması, iç LED gruplarının elektriksel olarak seri bağlanması anlamına gelmez."
      ],
      [
        "Sanal deney",
        "Modelde 12 V nominal yük, 12/24 V kaynak, 1/2 metre, akım kapasitesi ve ideal PWM seçilir. Uyumsuz gerilim ve kapasite aşımı sanal enerjiyi engeller. 36 W armatür için yalnız varsayımsal 12 V modül hesabı; kitaptaki armatürün gerçek sürücü tipine ilişkin iddia yoktur."
      ],
      [
        "Güvenlik sınırı",
        "Bu çalışma gerçek şebeke bağlantısı, cihaz uygunluğu veya güvenlik onayı değildir. Model varsayımları sonuçlarla birlikte gösterilir."
      ]
    ],
    "cues": [
      "Bir LED sürücüsünün çıkış türü ve gerilimi yükle uyumlu olmalıdır. Sabit gerilimli şerit ile sabit akımlı LED modülü aynı şekilde beslenmez.",
      "12 V, 4,8 W/m varsayılan şerit bir metre başına 0,4 A çeker. İki metre için 0,8 A ve 9,6 W gerekir. Uygun sabit gerilim şeritlerinin uç uca uzatılması, iç LED gruplarının elektriksel olarak seri bağlanması anlamına gelmez.",
      "Modelde 12 V nominal yük, 12/24 V kaynak, 1/2 metre, akım kapasitesi ve ideal PWM seçilir. Uyumsuz gerilim ve kapasite aşımı sanal enerjiyi engeller. 36 W armatür için yalnız varsayımsal 12 V modül hesabı; kitaptaki armatürün gerçek sürücü tipine ilişkin iddia yoktur."
    ],
    "questions": [
      [
        "İki metre 4,8 W/m şerit 12 V altında kaç amper ister?",
        [
          "0,8 A",
          "0,4 A",
          "9,6 A"
        ],
        0,
        "9,6/12=0,8 A."
      ],
      [
        "Model sonucu gerçek tesisat uygunluğunu tek başına kanıtlar mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve kurulum koşulları ayrıca değerlendirilir."
      ],
      [
        "Bağlantı değişikliği öncesi gerçek devrede ne gerekir?",
        [
          "Güvenli enerjisizlik doğrulaması",
          "Yalnız lambanın sönmesi"
        ],
        0,
        "Sönen lamba gerilimsizlik kanıtı değildir."
      ]
    ],
    "note": "Önce tahminini, sonra gözlemini ve farkın nedenini yaz."
  },
  {
    "key": "socket",
    "id": "edu9-tee-u5-app18",
    "order": 18,
    "orderText": "Uygulama 5.18",
    "title": "Priz tesisat devresi",
    "pages": [
      187,
      188
    ],
    "goal": "İki ayrı linye aynı ana kaynaktan beslenebilir. Her linyenin koruma elemanı ve yük yolu ayrı değerlendirilir.",
    "bridge": "Daha önce öğrendiğimiz ölçüm ve bağlantı ilişkilerini yeni bir örnek üzerinde birleştirelim.",
    "sections": [
      [
        "Temel kavram",
        "İki ayrı linye aynı ana kaynaktan beslenebilir. Her linyenin koruma elemanı ve yük yolu ayrı değerlendirilir."
      ],
      [
        "Neden ve hesap",
        "12 V ve 24 Ω sanal yük bir dalda 0,5 A çeker. İki bağımsız dal birlikte 1 A çeker. Bir dal ayrıldığında diğer dal çalışabilir. Koruma iletkeni normal akım yolu değildir."
      ],
      [
        "Sanal deney",
        "İki linyeyi açıp kapat, gerilim ve akımı karşılaştır. Ortak dönüş arızası iki dalı etkiler. Koruma yolu kopukluğunda yük çalışsa bile sanal güvenlik uyarısı oluşur. USB prizi için ayrı bir 5 V dönüştürme işlevi gerekir; model USB protokolü değildir."
      ],
      [
        "Güvenlik sınırı",
        "Bu çalışma gerçek şebeke bağlantısı, cihaz uygunluğu veya güvenlik onayı değildir. Model varsayımları sonuçlarla birlikte gösterilir."
      ]
    ],
    "cues": [
      "İki ayrı linye aynı ana kaynaktan beslenebilir. Her linyenin koruma elemanı ve yük yolu ayrı değerlendirilir.",
      "12 V ve 24 Ω sanal yük bir dalda 0,5 A çeker. İki bağımsız dal birlikte 1 A çeker. Bir dal ayrıldığında diğer dal çalışabilir. Koruma iletkeni normal akım yolu değildir.",
      "İki linyeyi açıp kapat, gerilim ve akımı karşılaştır. Ortak dönüş arızası iki dalı etkiler. Koruma yolu kopukluğunda yük çalışsa bile sanal güvenlik uyarısı oluşur. USB prizi için ayrı bir 5 V dönüştürme işlevi gerekir; model USB protokolü değildir."
    ],
    "questions": [
      [
        "Bir linye ayrılırsa sağlam diğer linye?",
        [
          "Kesinlikle söner",
          "Çalışabilir",
          "Gerilimi iki katına çıkar"
        ],
        1,
        "Bağımsız dalın kaynağı ve dönüşü sağlamsa çalışır."
      ],
      [
        "Model sonucu gerçek tesisat uygunluğunu tek başına kanıtlar mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve kurulum koşulları ayrıca değerlendirilir."
      ],
      [
        "Bağlantı değişikliği öncesi gerçek devrede ne gerekir?",
        [
          "Güvenli enerjisizlik doğrulaması",
          "Yalnız lambanın sönmesi"
        ],
        0,
        "Sönen lamba gerilimsizlik kanıtı değildir."
      ]
    ],
    "note": "Önce tahminini, sonra gözlemini ve farkın nedenini yaz."
  },
  {
    "key": "distribution",
    "id": "edu9-tee-5-4",
    "order": [
      5,
      4
    ],
    "orderText": "5.4",
    "title": "Sayaçlı elektrik tesisat devreleri",
    "pages": [
      189,
      189
    ],
    "goal": "Sayaç tüketilen enerjiyi ölçer; dağıtım tablosu enerjiyi ayrı linyelere iletir. Sayaç tek başına aşırı akım veya artık akım koruması değildir.",
    "bridge": "Daha önce öğrendiğimiz ölçüm ve bağlantı ilişkilerini yeni bir örnek üzerinde birleştirelim.",
    "sections": [
      [
        "Temel kavram",
        "Sayaç tüketilen enerjiyi ölçer; dağıtım tablosu enerjiyi ayrı linyelere iletir. Sayaç tek başına aşırı akım veya artık akım koruması değildir."
      ],
      [
        "Neden ve hesap",
        "Güç anlık enerji aktarım hızıdır. Enerji E=P×t ile birikir. Örneğin 12 W yük yarım saatte 6 Wh tüketir. Linyeler arası bağımsızlık ve ortak ana besleme ilişkisini ayırt et."
      ],
      [
        "Sanal deney",
        "Sanal ana kaynak, iki linye ve sayaç endeksiyle çalış. Gerçek şebekede sayaç, mühür, koruma ve dağıtım düzeni yetkili şartlara bağlıdır; burada yalnız düşük gerilimli fonksiyon modeli var."
      ],
      [
        "Güvenlik sınırı",
        "Bu çalışma gerçek şebeke bağlantısı, cihaz uygunluğu veya güvenlik onayı değildir. Model varsayımları sonuçlarla birlikte gösterilir."
      ]
    ],
    "cues": [
      "Sayaç tüketilen enerjiyi ölçer; dağıtım tablosu enerjiyi ayrı linyelere iletir. Sayaç tek başına aşırı akım veya artık akım koruması değildir.",
      "Güç anlık enerji aktarım hızıdır. Enerji E=P×t ile birikir. Örneğin 12 W yük yarım saatte 6 Wh tüketir. Linyeler arası bağımsızlık ve ortak ana besleme ilişkisini ayırt et.",
      "Sanal ana kaynak, iki linye ve sayaç endeksiyle çalış. Gerçek şebekede sayaç, mühür, koruma ve dağıtım düzeni yetkili şartlara bağlıdır; burada yalnız düşük gerilimli fonksiyon modeli var."
    ],
    "questions": [
      [
        "Sayaç hangi büyüklüğü biriktirir?",
        [
          "Frekans",
          "Akımın karesi",
          "Aktif enerji"
        ],
        2,
        "Gücün zamana göre integralini."
      ],
      [
        "Model sonucu gerçek tesisat uygunluğunu tek başına kanıtlar mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve kurulum koşulları ayrıca değerlendirilir."
      ],
      [
        "Bağlantı değişikliği öncesi gerçek devrede ne gerekir?",
        [
          "Güvenli enerjisizlik doğrulaması",
          "Yalnız lambanın sönmesi"
        ],
        0,
        "Sönen lamba gerilimsizlik kanıtı değildir."
      ]
    ],
    "note": "Önce tahminini, sonra gözlemini ve farkın nedenini yaz."
  },
  {
    "key": "meter",
    "id": "edu9-tee-u5-app19",
    "order": 19,
    "orderText": "Uygulama 5.19",
    "title": "Elektrik sayaçlı aydınlatma ve priz tesisatı",
    "pages": [
      190,
      193
    ],
    "goal": "Bir dağıtım sisteminde vaviyen, komütatör ve priz linyeleri farklı kontrol işlevleri taşır. Sayaç tüm beslenen yüklerin aktif enerjisini toplar.",
    "bridge": "Daha önce öğrendiğimiz ölçüm ve bağlantı ilişkilerini yeni bir örnek üzerinde birleştirelim.",
    "sections": [
      [
        "Temel kavram",
        "Bir dağıtım sisteminde vaviyen, komütatör ve priz linyeleri farklı kontrol işlevleri taşır. Sayaç tüm beslenen yüklerin aktif enerjisini toplar."
      ],
      [
        "Neden ve hesap",
        "Bu sanal ağda vaviyen iki lambayı, komütatör iki bağımsız lambayı, iki ayrı priz linyesi iki yükü kontrol eder. Her direnç 24 Ω, besleme 12 V. Altı yükün toplamı 36 W olabilir."
      ],
      [
        "Sanal deney",
        "Anahtarları ve linye durumlarını değiştir. 1 veya 10 sanal dakika ekleyerek endeks farkını izle. Ortak besleme veya dönüş kopuksa güç sıfır olur; önceki enerji kaydı korunur. Fiziksel tesisat ve kablo kesiti seçimi bu deneyin kapsamı değildir."
      ],
      [
        "Güvenlik sınırı",
        "Bu çalışma gerçek şebeke bağlantısı, cihaz uygunluğu veya güvenlik onayı değildir. Model varsayımları sonuçlarla birlikte gösterilir."
      ]
    ],
    "cues": [
      "Bir dağıtım sisteminde vaviyen, komütatör ve priz linyeleri farklı kontrol işlevleri taşır. Sayaç tüm beslenen yüklerin aktif enerjisini toplar.",
      "Bu sanal ağda vaviyen iki lambayı, komütatör iki bağımsız lambayı, iki ayrı priz linyesi iki yükü kontrol eder. Her direnç 24 Ω, besleme 12 V. Altı yükün toplamı 36 W olabilir.",
      "Anahtarları ve linye durumlarını değiştir. 1 veya 10 sanal dakika ekleyerek endeks farkını izle. Ortak besleme veya dönüş kopuksa güç sıfır olur; önceki enerji kaydı korunur. Fiziksel tesisat ve kablo kesiti seçimi bu deneyin kapsamı değildir."
    ],
    "questions": [
      [
        "36 W yük 10 dakikada?",
        [
          "6 Wh",
          "360 Wh",
          "0,36 Wh"
        ],
        0,
        "36×10/60=6 Wh."
      ],
      [
        "Model sonucu gerçek tesisat uygunluğunu tek başına kanıtlar mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve kurulum koşulları ayrıca değerlendirilir."
      ],
      [
        "Bağlantı değişikliği öncesi gerçek devrede ne gerekir?",
        [
          "Güvenli enerjisizlik doğrulaması",
          "Yalnız lambanın sönmesi"
        ],
        0,
        "Sönen lamba gerilimsizlik kanıtı değildir."
      ]
    ],
    "note": "Önce tahminini, sonra gözlemini ve farkın nedenini yaz."
  },
  {
    "key": "review",
    "id": "edu9-tee-u5-assessment",
    "order": 0,
    "orderText": "5. Ünite",
    "title": "Elektrik tesisat uygulamaları — ölçme ve değerlendirme",
    "pages": [
      194,
      195
    ],
    "goal": "Tesisatın çalışması, elektriksel güvenliğin sağlandığı anlamına gelmez. İletken seçimi, temas, koruma, yalıtım ve doğru şema birlikte önemlidir.",
    "bridge": "Daha önce öğrendiğimiz ölçüm ve bağlantı ilişkilerini yeni bir örnek üzerinde birleştirelim.",
    "sections": [
      [
        "Temel kavram",
        "Tesisatın çalışması, elektriksel güvenliğin sağlandığı anlamına gelmez. İletken seçimi, temas, koruma, yalıtım ve doğru şema birlikte önemlidir."
      ],
      [
        "Neden ve hesap",
        "Zayıf akımda haberleşme ve kontrol; kuvvetli akımda enerji dağıtımı ağırlıklıdır. Gevşek bağlantıda I²R kaybı artar. Enerjili devrede bağlantı değiştirilmez."
      ],
      [
        "Sanal deney",
        "Özgün senaryo ve çoklu seçimli grid ile hata nedenlerini ayır. İki dalın sürekliliğini ve koruma yolunu incele, seçimini gerekçelendir. Kitap değerlendirmesinin özgün uyarlamasıdır."
      ],
      [
        "Güvenlik sınırı",
        "Bu çalışma gerçek şebeke bağlantısı, cihaz uygunluğu veya güvenlik onayı değildir. Model varsayımları sonuçlarla birlikte gösterilir."
      ]
    ],
    "cues": [
      "Tesisatın çalışması, elektriksel güvenliğin sağlandığı anlamına gelmez. İletken seçimi, temas, koruma, yalıtım ve doğru şema birlikte önemlidir.",
      "Zayıf akımda haberleşme ve kontrol; kuvvetli akımda enerji dağıtımı ağırlıklıdır. Gevşek bağlantıda I²R kaybı artar. Enerjili devrede bağlantı değiştirilmez.",
      "Özgün senaryo ve çoklu seçimli grid ile hata nedenlerini ayır. İki dalın sürekliliğini ve koruma yolunu incele, seçimini gerekçelendir. Kitap değerlendirmesinin özgün uyarlamasıdır."
    ],
    "questions": [
      [
        "Lamba yanıyor, koruma yolu kopuk. Sonuç?",
        [
          "Güvenlik kanıtlandı",
          "Koruma kusuru sürüyor",
          "Kesinlikle akım yok"
        ],
        1,
        "Normal yük yolu koruma yolundan farklıdır."
      ],
      [
        "Model sonucu gerçek tesisat uygunluğunu tek başına kanıtlar mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve kurulum koşulları ayrıca değerlendirilir."
      ],
      [
        "Bağlantı değişikliği öncesi gerçek devrede ne gerekir?",
        [
          "Güvenli enerjisizlik doğrulaması",
          "Yalnız lambanın sönmesi"
        ],
        0,
        "Sönen lamba gerilimsizlik kanıtı değildir."
      ]
    ],
    "note": "Önce tahminini, sonra gözlemini ve farkın nedenini yaz."
  },
  {
    "key": "bread",
    "id": "edu9-tee-6-1",
    "order": [
      6,
      1
    ],
    "orderText": "6.1",
    "title": "Breadboardun yapısı",
    "pages": [
      198,
      199
    ],
    "goal": "Breadboard, lehim yapmadan geçici elektronik bağlantılar kurmaya yarar. Orta kanal iki tarafın kontak gruplarını ayırır. Her delik her deliğe bağlı değildir.",
    "bridge": "Daha önce öğrendiğimiz ölçüm ve bağlantı ilişkilerini yeni bir örnek üzerinde birleştirelim.",
    "sections": [
      [
        "Temel kavram",
        "Breadboard, lehim yapmadan geçici elektronik bağlantılar kurmaya yarar. Orta kanal iki tarafın kontak gruplarını ayırır. Her delik her deliğe bağlı değildir."
      ],
      [
        "Neden ve hesap",
        "Bu 12 sütunlu eğitim örneğinde A–E ve F–J delikleri her sütunda ayrı beşli grup oluşturur. İki dış besleme rayı yataydır; kesintili ray seçeneğinde iki yarı birbirinden ayrılır. Gerçek kartların ray yapısı değişebilir."
      ],
      [
        "Sanal deney",
        "İki deliği seçip sürekliliği incele; kısa devre oluşturmadan köprü ekle veya kaldır. Alt kontakları gösteren kesit görünümü seç. Gerçek kartta enerjisiz süreklilik kontrolü yapılır; breadboard şebeke gerilimi için kullanılmaz."
      ],
      [
        "Güvenlik sınırı",
        "Bu çalışma gerçek şebeke bağlantısı, cihaz uygunluğu veya güvenlik onayı değildir. Model varsayımları sonuçlarla birlikte gösterilir."
      ]
    ],
    "cues": [
      "Breadboard, lehim yapmadan geçici elektronik bağlantılar kurmaya yarar. Orta kanal iki tarafın kontak gruplarını ayırır. Her delik her deliğe bağlı değildir.",
      "Bu 12 sütunlu eğitim örneğinde A–E ve F–J delikleri her sütunda ayrı beşli grup oluşturur. İki dış besleme rayı yataydır; kesintili ray seçeneğinde iki yarı birbirinden ayrılır. Gerçek kartların ray yapısı değişebilir.",
      "İki deliği seçip sürekliliği incele; kısa devre oluşturmadan köprü ekle veya kaldır. Alt kontakları gösteren kesit görünümü seç. Gerçek kartta enerjisiz süreklilik kontrolü yapılır; breadboard şebeke gerilimi için kullanılmaz."
    ],
    "questions": [
      [
        "A3 ile E3 arasındaki iç bağlantı?",
        [
          "Var",
          "Orta kanal üzerinden geçer",
          "Her zaman yok"
        ],
        0,
        "A–E aynı sütun grubundadır."
      ],
      [
        "Model sonucu gerçek tesisat uygunluğunu tek başına kanıtlar mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve kurulum koşulları ayrıca değerlendirilir."
      ],
      [
        "Bağlantı değişikliği öncesi gerçek devrede ne gerekir?",
        [
          "Güvenli enerjisizlik doğrulaması",
          "Yalnız lambanın sönmesi"
        ],
        0,
        "Sönen lamba gerilimsizlik kanıtı değildir."
      ]
    ],
    "note": "Önce tahminini, sonra gözlemini ve farkın nedenini yaz."
  }
];
