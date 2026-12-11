window.EDU_CAP=[
  {
    "key": "review",
    "id": "edu9-tee-u6-assessment",
    "order": 0,
    "orderText": "6. Ünite",
    "title": "Elektronik devrelerde temel ölçümler — değerlendirme",
    "pages": [
      222,
      223
    ],
    "goal": "Bir ölçüm sonucunu yorumlamadan önce bağlantının, giriş kanalının ve kademenin doğru olduğundan emin olmalıyız.",
    "bridge": "Önceki ölçme ve devre bağlantısı bilgilerini bu yeni örnekle ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Bir ölçüm sonucunu yorumlamadan önce bağlantının, giriş kanalının ve kademenin doğru olduğundan emin olmalıyız."
      ],
      [
        "Hesap ve yorum",
        "12 V ve 2,2 kΩ için ideal akım 5,455 mA. 2 mA kademe yetersizdir; akım girişinin paralel bağlanması ise ölçüm hatasından daha ciddi bir kusurdur."
      ],
      [
        "Sanal inceleme",
        "Tanılayıcı sorularla breadboard, direnç, Ohm ve Kirchhoff ilişkilerini değerlendir; sanal ölçüm senaryosunda hatayı seç ve nedenini açıkla."
      ],
      [
        "Güvenlik sınırı",
        "Yalnız düşük gerilimli öğretim modeli. Gerçek kondansatörün enerjisizliği, polaritesi ve ürün sınırları ayrıca doğrulanır. Şebeke güç kaynağı açılmaz."
      ]
    ],
    "cues": [
      "Bir ölçüm sonucunu yorumlamadan önce bağlantının, giriş kanalının ve kademenin doğru olduğundan emin olmalıyız.",
      "12 V ve 2,2 kΩ için ideal akım 5,455 mA. 2 mA kademe yetersizdir; akım girişinin paralel bağlanması ise ölçüm hatasından daha ciddi bir kusurdur.",
      "Tanılayıcı sorularla breadboard, direnç, Ohm ve Kirchhoff ilişkilerini değerlendir; sanal ölçüm senaryosunda hatayı seç ve nedenini açıkla."
    ],
    "questions": [
      [
        "Akım girişinin paralel bağlanması doğru mudur?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Akım kanalı seri kullanılır."
      ],
      [
        "Gerçek cihazın güvenliği sadece sanal hesapla doğrulanır mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve çalışma şartları ayrıca değerlendirilir."
      ],
      [
        "Bir kondansatörde enerji kalabilir mi?",
        [
          "Evet",
          "Hayır"
        ],
        0,
        "Besleme kesilse de depolanmış enerji kalabilir."
      ],
      [
        "A3 ve E3 aynı beşli gruptaysa?",
        [
          "Süreklilik var",
          "Kesinlikle açık"
        ],
        0,
        "Önceki breadboard modelinin aynı sütun grubu."
      ],
      [
        "12 V / 2,2 kΩ?",
        [
          "5,455 mA",
          "54,55 mA"
        ],
        0,
        "I=U/R."
      ],
      [
        "NTC sıcaklığı arttığında tipik direnç?",
        [
          "Artar",
          "Azalır"
        ],
        1,
        "Negatif sıcaklık katsayısı."
      ],
      [
        "Düğüm akım dengesi?",
        [
          "Giren=çıkan",
          "Giren iki kat"
        ],
        0,
        "Yük korunumu."
      ],
      [
        "Direnç ölçümü için?",
        [
          "Enerjisiz",
          "Enerjili"
        ],
        0,
        "Harici enerji ve depolanmış enerji kontrol edilir."
      ],
      [
        "Gerilim ölçümü bağlantısı?",
        [
          "Seri",
          "Paralel"
        ],
        1,
        "İki düğüm arasındaki fark ölçülür."
      ]
    ],
    "note": "Tahmin, hesap, gözlem ve hata nedenini kendi sözlerinle açıkla."
  },
  {
    "key": "drawing",
    "id": "edu9-tee-7-1",
    "order": [
      7,
      1
    ],
    "orderText": "7.1",
    "title": "Elektronik Devre Çizimleri",
    "pages": [
      226,
      227
    ],
    "goal": "Şemada sembol elemanın işlevini, hatlar elektriksel bağlantıyı gösterir. Bağlantı noktası ile yalnız kesişen çizgiyi ayırt ederiz.",
    "bridge": "Önceki ölçme ve devre bağlantısı bilgilerini bu yeni örnekle ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Şemada sembol elemanın işlevini, hatlar elektriksel bağlantıyı gösterir. Bağlantı noktası ile yalnız kesişen çizgiyi ayırt ederiz."
      ],
      [
        "Hesap ve yorum",
        "R1 ve R2 gibi benzersiz adlar ve değerler şemayı okunabilir kılar. Hatları yatay ve dikey düzenlemek takip etmeyi kolaylaştırır."
      ],
      [
        "Sanal inceleme",
        "Sanal ızgarada bileşen seçip yerleştir, iki uç arasına bağlantı ekle. Bu özgün basit RC şeması tam IEC sembol kataloğu değildir."
      ],
      [
        "Güvenlik sınırı",
        "Yalnız düşük gerilimli öğretim modeli. Gerçek kondansatörün enerjisizliği, polaritesi ve ürün sınırları ayrıca doğrulanır. Şebeke güç kaynağı açılmaz."
      ]
    ],
    "cues": [
      "Şemada sembol elemanın işlevini, hatlar elektriksel bağlantıyı gösterir. Bağlantı noktası ile yalnız kesişen çizgiyi ayırt ederiz.",
      "R1 ve R2 gibi benzersiz adlar ve değerler şemayı okunabilir kılar. Hatları yatay ve dikey düzenlemek takip etmeyi kolaylaştırır.",
      "Sanal ızgarada bileşen seçip yerleştir, iki uç arasına bağlantı ekle. Bu özgün basit RC şeması tam IEC sembol kataloğu değildir."
    ],
    "questions": [
      [
        "İki çizgi kesişiyor, birleşme noktası yok. Kesin bağlı mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Bağlantı açıkça belirtilmelidir."
      ],
      [
        "Gerçek cihazın güvenliği sadece sanal hesapla doğrulanır mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve çalışma şartları ayrıca değerlendirilir."
      ],
      [
        "Bir kondansatörde enerji kalabilir mi?",
        [
          "Evet",
          "Hayır"
        ],
        0,
        "Besleme kesilse de depolanmış enerji kalabilir."
      ]
    ],
    "note": "Tahmin, hesap, gözlem ve hata nedenini kendi sözlerinle açıkla."
  },
  {
    "key": "drawapp",
    "id": "edu9-tee-u7-app1",
    "order": 1,
    "orderText": "Uygulama 7.1",
    "title": "Elektronik devre çizimi — uygulama",
    "pages": [
      228,
      229
    ],
    "goal": "Kitap flip-flop, LDR kontrollü transistör ve güç kaynağı şemalarını çizme çalışması içerir.",
    "bridge": "Önceki ölçme ve devre bağlantısı bilgilerini bu yeni örnekle ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Kitap flip-flop, LDR kontrollü transistör ve güç kaynağı şemalarını çizme çalışması içerir."
      ],
      [
        "Hesap ve yorum",
        "Bu özgün uygulamada devreyi temsil eden bir RC çizimi üzerinde adlandırma, bağlantı ve düzen kurallarını uygularız. Kitabın üç özgün çiziminin birebir kopyası değildir."
      ],
      [
        "Sanal inceleme",
        "Sembol yerleşimini ve iki uç arasındaki bağlantıları düzenle. Çizim bir elektriksel çözümleyici değil; bağlantı listesi kontrolü ve öğretim çalışmasıdır."
      ],
      [
        "Güvenlik sınırı",
        "Yalnız düşük gerilimli öğretim modeli. Gerçek kondansatörün enerjisizliği, polaritesi ve ürün sınırları ayrıca doğrulanır. Şebeke güç kaynağı açılmaz."
      ]
    ],
    "cues": [
      "Kitap flip-flop, LDR kontrollü transistör ve güç kaynağı şemalarını çizme çalışması içerir.",
      "Bu özgün uygulamada devreyi temsil eden bir RC çizimi üzerinde adlandırma, bağlantı ve düzen kurallarını uygularız. Kitabın üç özgün çiziminin birebir kopyası değildir.",
      "Sembol yerleşimini ve iki uç arasındaki bağlantıları düzenle. Çizim bir elektriksel çözümleyici değil; bağlantı listesi kontrolü ve öğretim çalışmasıdır."
    ],
    "questions": [
      [
        "Aynı iki dirence aynı kimliği vermek?",
        [
          "Uygun değil",
          "Uygun"
        ],
        0,
        "Her eleman benzersiz kimlik taşır."
      ],
      [
        "Gerçek cihazın güvenliği sadece sanal hesapla doğrulanır mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve çalışma şartları ayrıca değerlendirilir."
      ],
      [
        "Bir kondansatörde enerji kalabilir mi?",
        [
          "Evet",
          "Hayır"
        ],
        0,
        "Besleme kesilse de depolanmış enerji kalabilir."
      ]
    ],
    "note": "Tahmin, hesap, gözlem ve hata nedenini kendi sözlerinle açıkla."
  },
  {
    "key": "cap",
    "id": "edu9-tee-7-2",
    "order": [
      7,
      2
    ],
    "orderText": "7.2",
    "title": "Kondansatör Devreleri",
    "pages": [
      230,
      231
    ],
    "goal": "Kondansatör iki iletken ve aradaki dielektrikle elektrik alanında enerji depolar. C kapasiteyi, Q yükü ifade eder.",
    "bridge": "Önceki ölçme ve devre bağlantısı bilgilerini bu yeni örnekle ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Kondansatör iki iletken ve aradaki dielektrikle elektrik alanında enerji depolar. C kapasiteyi, Q yükü ifade eder."
      ],
      [
        "Hesap ve yorum",
        "Q=CU, E=½CU². 100 µF ve 12 V için Q=1,2 mC, E=7,2 mJ. 1 µF=1000 nF; 1 nF=1000 pF."
      ],
      [
        "Sanal inceleme",
        "Levha aralığı ve alanı ile ideal paralel levha kapasitesini karşılaştır. Birim dönüştürücüyle F, mF, µF, nF, pF arasında geçiş yap."
      ],
      [
        "Güvenlik sınırı",
        "Yalnız düşük gerilimli öğretim modeli. Gerçek kondansatörün enerjisizliği, polaritesi ve ürün sınırları ayrıca doğrulanır. Şebeke güç kaynağı açılmaz."
      ]
    ],
    "cues": [
      "Kondansatör iki iletken ve aradaki dielektrikle elektrik alanında enerji depolar. C kapasiteyi, Q yükü ifade eder.",
      "Q=CU, E=½CU². 100 µF ve 12 V için Q=1,2 mC, E=7,2 mJ. 1 µF=1000 nF; 1 nF=1000 pF.",
      "Levha aralığı ve alanı ile ideal paralel levha kapasitesini karşılaştır. Birim dönüştürücüyle F, mF, µF, nF, pF arasında geçiş yap."
    ],
    "questions": [
      [
        "470 nF kaç µF?",
        [
          "470",
          "0,47"
        ],
        1,
        "1000 nF=1 µF."
      ],
      [
        "Gerçek cihazın güvenliği sadece sanal hesapla doğrulanır mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve çalışma şartları ayrıca değerlendirilir."
      ],
      [
        "Bir kondansatörde enerji kalabilir mi?",
        [
          "Evet",
          "Hayır"
        ],
        0,
        "Besleme kesilse de depolanmış enerji kalabilir."
      ]
    ],
    "note": "Tahmin, hesap, gözlem ve hata nedenini kendi sözlerinle açıkla."
  },
  {
    "key": "types",
    "id": "edu9-tee-7-2-1",
    "order": [
      7,
      2,
      1
    ],
    "orderText": "7.2.1",
    "title": "Kondansatör Çeşitleri",
    "pages": [
      231,
      232
    ],
    "goal": "Seramik, film ve elektrolitik kondansatörler farklı yapıda ve kullanım amaçlarındadır. Ayarlanabilir kondansatörlerde etkin geometri değişebilir.",
    "bridge": "Önceki ölçme ve devre bağlantısı bilgilerini bu yeni örnekle ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Seramik, film ve elektrolitik kondansatörler farklı yapıda ve kullanım amaçlarındadır. Ayarlanabilir kondansatörlerde etkin geometri değişebilir."
      ],
      [
        "Hesap ve yorum",
        "Kutuplu alüminyum elektrolitiklerde ters polarite ve anma gerilimi aşımı tehlikelidir. Kutupsuz kondansatörlerde yine gerilim ve diğer ürün sınırlarına uyulmalıdır."
      ],
      [
        "Sanal inceleme",
        "Temsilî gövde ve iç yapı arasında geç; kutup ve anma gerilimi seçimiyle sanal uyumsuzluk uyarısını gözle."
      ],
      [
        "Güvenlik sınırı",
        "Yalnız düşük gerilimli öğretim modeli. Gerçek kondansatörün enerjisizliği, polaritesi ve ürün sınırları ayrıca doğrulanır. Şebeke güç kaynağı açılmaz."
      ]
    ],
    "cues": [
      "Seramik, film ve elektrolitik kondansatörler farklı yapıda ve kullanım amaçlarındadır. Ayarlanabilir kondansatörlerde etkin geometri değişebilir.",
      "Kutuplu alüminyum elektrolitiklerde ters polarite ve anma gerilimi aşımı tehlikelidir. Kutupsuz kondansatörlerde yine gerilim ve diğer ürün sınırlarına uyulmalıdır.",
      "Temsilî gövde ve iç yapı arasında geç; kutup ve anma gerilimi seçimiyle sanal uyumsuzluk uyarısını gözle."
    ],
    "questions": [
      [
        "Kutuplu kondansatör ters bağlanabilir mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Ters polarite hasara yol açabilir."
      ],
      [
        "Gerçek cihazın güvenliği sadece sanal hesapla doğrulanır mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve çalışma şartları ayrıca değerlendirilir."
      ],
      [
        "Bir kondansatörde enerji kalabilir mi?",
        [
          "Evet",
          "Hayır"
        ],
        0,
        "Besleme kesilse de depolanmış enerji kalabilir."
      ]
    ],
    "note": "Tahmin, hesap, gözlem ve hata nedenini kendi sözlerinle açıkla."
  },
  {
    "key": "codes",
    "id": "edu9-tee-7-2-2",
    "order": [
      7,
      2,
      2
    ],
    "orderText": "7.2.2",
    "title": "Kondansatör Değerlerinin Okunması",
    "pages": [
      232,
      232
    ],
    "goal": "Yaygın üç rakamlı kapasite kodunda ilk iki rakam anlamlı değer, üçüncü rakam pF cinsinden onluk çarpandır. Üretici farklı kod kullanabilir.",
    "bridge": "Önceki ölçme ve devre bağlantısı bilgilerini bu yeni örnekle ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Yaygın üç rakamlı kapasite kodunda ilk iki rakam anlamlı değer, üçüncü rakam pF cinsinden onluk çarpandır. Üretici farklı kod kullanabilir."
      ],
      [
        "Hesap ve yorum",
        "104=10×10⁴ pF=100 nF=0,1 µF. 5n6=5,6 nF; 47p=47 pF. Ondalık yazının birimi ürün işaretine göre doğrulanır."
      ],
      [
        "Sanal inceleme",
        "Üç rakamı seç; pF, nF ve µF eşitliğini karşılaştır. İşaretin gerilim sınıfını tek başına belirtmediğini hatırla."
      ],
      [
        "Güvenlik sınırı",
        "Yalnız düşük gerilimli öğretim modeli. Gerçek kondansatörün enerjisizliği, polaritesi ve ürün sınırları ayrıca doğrulanır. Şebeke güç kaynağı açılmaz."
      ]
    ],
    "cues": [
      "Yaygın üç rakamlı kapasite kodunda ilk iki rakam anlamlı değer, üçüncü rakam pF cinsinden onluk çarpandır. Üretici farklı kod kullanabilir.",
      "104=10×10⁴ pF=100 nF=0,1 µF. 5n6=5,6 nF; 47p=47 pF. Ondalık yazının birimi ürün işaretine göre doğrulanır.",
      "Üç rakamı seç; pF, nF ve µF eşitliğini karşılaştır. İşaretin gerilim sınıfını tek başına belirtmediğini hatırla."
    ],
    "questions": [
      [
        "473 kodu?",
        [
          "470 pF",
          "47 nF"
        ],
        1,
        "47×1000 pF."
      ],
      [
        "Gerçek cihazın güvenliği sadece sanal hesapla doğrulanır mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve çalışma şartları ayrıca değerlendirilir."
      ],
      [
        "Bir kondansatörde enerji kalabilir mi?",
        [
          "Evet",
          "Hayır"
        ],
        0,
        "Besleme kesilse de depolanmış enerji kalabilir."
      ]
    ],
    "note": "Tahmin, hesap, gözlem ve hata nedenini kendi sözlerinle açıkla."
  },
  {
    "key": "connections",
    "id": "edu9-tee-7-2-3",
    "order": [
      7,
      2,
      3
    ],
    "orderText": "7.2.3",
    "title": "Kondansatör Bağlantıları",
    "pages": [
      233,
      233
    ],
    "goal": "Paralelde kapasiteler toplanır; seride terslerinin toplamı alınır. Seri kondansatörlerde ideal yük büyüklüğü aynıdır.",
    "bridge": "Önceki ölçme ve devre bağlantısı bilgilerini bu yeni örnekle ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Paralelde kapasiteler toplanır; seride terslerinin toplamı alınır. Seri kondansatörlerde ideal yük büyüklüğü aynıdır."
      ],
      [
        "Hesap ve yorum",
        "100 µF ve 220 µF için paralel 320 µF, seri 68,75 µF. Seride küçük kapasite daha yüksek gerilim alır. Gerçek seri gerilim dayanımı değerleri koşulsuz toplanmaz; kaçak ve dengeleme önemlidir."
      ],
      [
        "Sanal inceleme",
        "İki veya üç kondansatörün seri/paralel durumunu, her bir gerilimi, yükü ve toplam enerjiyi hesapla."
      ],
      [
        "Güvenlik sınırı",
        "Yalnız düşük gerilimli öğretim modeli. Gerçek kondansatörün enerjisizliği, polaritesi ve ürün sınırları ayrıca doğrulanır. Şebeke güç kaynağı açılmaz."
      ]
    ],
    "cues": [
      "Paralelde kapasiteler toplanır; seride terslerinin toplamı alınır. Seri kondansatörlerde ideal yük büyüklüğü aynıdır.",
      "100 µF ve 220 µF için paralel 320 µF, seri 68,75 µF. Seride küçük kapasite daha yüksek gerilim alır. Gerçek seri gerilim dayanımı değerleri koşulsuz toplanmaz; kaçak ve dengeleme önemlidir.",
      "İki veya üç kondansatörün seri/paralel durumunu, her bir gerilimi, yükü ve toplam enerjiyi hesapla."
    ],
    "questions": [
      [
        "100 ve 220 µF seri?",
        [
          "68,75 µF",
          "320 µF"
        ],
        0,
        "Ceq=1/(1/C1+1/C2)."
      ],
      [
        "Gerçek cihazın güvenliği sadece sanal hesapla doğrulanır mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve çalışma şartları ayrıca değerlendirilir."
      ],
      [
        "Bir kondansatörde enerji kalabilir mi?",
        [
          "Evet",
          "Hayır"
        ],
        0,
        "Besleme kesilse de depolanmış enerji kalabilir."
      ]
    ],
    "note": "Tahmin, hesap, gözlem ve hata nedenini kendi sözlerinle açıkla."
  },
  {
    "key": "measure",
    "id": "edu9-tee-7-2-4",
    "order": [
      7,
      2,
      4
    ],
    "orderText": "7.2.4",
    "title": "Kondansatör Kapasite Değerinin Ölçülmesi",
    "pages": [
      233,
      233
    ],
    "goal": "Kapasite ölçümünden önce harici enerji kesilir, parça güvenli şekilde ayrılır ve depolanmış enerjinin güvenli boşaltıldığı doğrulanır.",
    "bridge": "Önceki ölçme ve devre bağlantısı bilgilerini bu yeni örnekle ilişkilendirelim.",
    "sections": [
      [
        "Kavram",
        "Kapasite ölçümünden önce harici enerji kesilir, parça güvenli şekilde ayrılır ve depolanmış enerjinin güvenli boşaltıldığı doğrulanır."
      ],
      [
        "Hesap ve yorum",
        "Kapasite ölçümü tek başına ESR, kaçak ve gerilim dayanımını doğrulamaz. 100 µF ±%20 örneğinin aralığı 80–120 µF."
      ],
      [
        "Sanal inceleme",
        "Sanal kalıntı gerilimini ve kapasite kademesini seç. Boşalma doğrulanmadan ölçüm engellenir. Bu bir gerçek boşaltma talimatı değildir."
      ],
      [
        "Güvenlik sınırı",
        "Yalnız düşük gerilimli öğretim modeli. Gerçek kondansatörün enerjisizliği, polaritesi ve ürün sınırları ayrıca doğrulanır. Şebeke güç kaynağı açılmaz."
      ]
    ],
    "cues": [
      "Kapasite ölçümünden önce harici enerji kesilir, parça güvenli şekilde ayrılır ve depolanmış enerjinin güvenli boşaltıldığı doğrulanır.",
      "Kapasite ölçümü tek başına ESR, kaçak ve gerilim dayanımını doğrulamaz. 100 µF ±%20 örneğinin aralığı 80–120 µF.",
      "Sanal kalıntı gerilimini ve kapasite kademesini seç. Boşalma doğrulanmadan ölçüm engellenir. Bu bir gerçek boşaltma talimatı değildir."
    ],
    "questions": [
      [
        "Kapasite doğru çıktıysa ESR kesin sağlam mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Farklı özellikler ayrı ölçülür."
      ],
      [
        "Gerçek cihazın güvenliği sadece sanal hesapla doğrulanır mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Ürün ve çalışma şartları ayrıca değerlendirilir."
      ],
      [
        "Bir kondansatörde enerji kalabilir mi?",
        [
          "Evet",
          "Hayır"
        ],
        0,
        "Besleme kesilse de depolanmış enerji kalabilir."
      ]
    ],
    "note": "Tahmin, hesap, gözlem ve hata nedenini kendi sözlerinle açıkla."
  }
];
