window.EDU_END=[
  {
    "key": "supply",
    "id": "edu9-tee-u8-app4",
    "orderText": "8.4 uygulama",
    "title": "Baskı devre montajlı güç kaynağı",
    "pages": [
      295,
      299
    ],
    "goal": "Sabit ve ayarlanabilir pozitif çıkışı, besleme payını ve montaj denetimini anlamak.",
    "sections": [
      [
        "Kaynak ve tutarsızlık",
        "Kitap malzeme listesinde 7812, LM317, 12 V AC sekonder, dört diyot, 1000 µF filtre, 220 Ω ve 5 kΩ potansiyometre vardır. Ölçüm tablosunda ise −12 V çıkış belirtilmiştir. Bu iki pozitif regülatör tek başına negatif besleme oluşturmaz. Şema görüntüsü erişilemedi; bu nedenle kaynak çizimi doğrulanmış sayılmamıştır."
      ],
      [
        "Gerilim sınırı",
        "12 V etkin sinüs, yaklaşık 16,97 V tepe verir. Köprüde varsayımsal 1,4 V düşümden sonra 15,57 V tepe kalır. Dalgalanma ve örnek 2 V giriş payı çıkışı sınırlar. LM317 tek pozitif beslemede yaklaşık 1,25 V altına inmez; bu kaynakla 24 V da elde edilemez."
      ],
      [
        "İki yükün etkisi",
        "1000 µF kondansatörün iki darbe arasında verdiği akım arttıkça gerilimi düşer. Her iki çıkışın toplam yük akımı ortak filtreyi etkiler. 220 Ω ayar direnci üzerinden geçen akım da hesaba katılır. Model gerçek ısıl koruma, akım sınırlaması veya transformatör gerilim düşümünü çözmez."
      ],
      [
        "Sanal kontrol",
        "Örnek ağ, montaj ve yön denetimini tamamlayarak sanal enerji ver. Sabit ve ayarlı çıkışları farklı yüklerde ölç. Potansiyometreyi en yüksek konuma getirip hedef ile gerçekleşen gerilimi karşılaştır."
      ],
      [
        "Güvenlik",
        "Gerçek 230 V bağlantısı, kimyasal aşındırma, kutu izolasyonu ve üretime hazır PCB bu sanal uygulamanın kapsamı dışındadır. Gerçek kartın güvenliği yetkili öğretmen ve uygun laboratuvar tarafından doğrulanır."
      ]
    ],
    "cues": [
      "Bu güç kaynağında önce alternatif gerilim doğrultulur, sonra filtrelenir. Aynı filtreyi iki regülatör paylaşır. İki pozitif regülatörden negatif on iki volt elde edemeyiz.",
      "Potansiyometreyi büyüttüğünde hedef artar ama giriş gerilimi buna yetişmeyebilir. On iki volt etkin alternatif gerilim, yirmi dört volt doğru gerilim sağlayamaz.",
      "Yükleri değiştirince filtre geriliminin en düşük noktasına bak. Regülatörün yeterli giriş payına ihtiyacı olduğunu göreceksin."
    ],
    "questions": [
      [
        "7812 ve LM317 tek pozitif kaynaktan doğrudan −12 V sağlar mı?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "İkisi de pozitif doğrusal regülatördür."
      ],
      [
        "12 V RMS köprü sonrası örnek yüksüz tepe?",
        [
          "15,57 V",
          "24 V",
          "0 V"
        ],
        0,
        "12√2−1,4≈15,57 V."
      ],
      [
        "Filtre yükü artınca tipik dalgalanma?",
        [
          "Artar",
          "Daima sıfır olur",
          "Frekans iki katına çıkar"
        ],
        0,
        "Aynı kapasite daha fazla akım verir."
      ],
      [
        "LM317 ayar hedefi giriş payından büyükse?",
        [
          "Hedef mutlaka gerçekleşir",
          "Çıkış sınırlanır"
        ],
        1,
        "Doğrusal regülatör yükseltici değildir."
      ]
    ],
    "note": "Giriş minimumu, iki çıkış ve yük değişiminin etkisini karşılaştır.",
    "bridge": "Önceki elektronik ve PCB derslerinin kavramlarını kullanarak kitabın son uygulamasını ve başvuru konularını pekiştirelim."
  },
  {
    "key": "review",
    "id": "edu9-tee-u8-assessment",
    "orderText": "8",
    "title": "Lehimleme ve PCB — ölçme ve değerlendirme",
    "pages": [
      300,
      302
    ],
    "goal": "Lehim, patern, hata teşhisi ve güvenli atölye kararlarını birlikte değerlendirmek.",
    "sections": [
      [
        "Kavram",
        "Lehim, pad ile bacak arasındaki elektriksel ve mekanik bağlantıyı oluşturur. Islanma, yeterli bağlantı alanı ve çatlak olmaması önemlidir. Kurşunsuz lehimde mat görünüm tek başına kusur değildir."
      ],
      [
        "PCB",
        "Patern, elektriksel ağların fiziksel yerleşimidir. Üretim yönü kullanılan yöntem ve görünümle birlikte doğrulanır; farklı ağlar arasında gerekli boşluk bırakılır."
      ],
      [
        "Tanı",
        "Köprü, kopukluk ve çatlak farklı sonuçlar doğurabilir. Görüntü incelemesi ve enerjisiz uygun ölçüm birlikte değerlendirilir."
      ],
      [
        "Vaka",
        "Öğrenci yön kontrolü yapmadan kartı üretiyor, yollar arası boşluğu azaltıyor ve enerji vermeden önce kontrol etmiyor. Her hatanın hangi riski oluşturduğunu kendi cümlelerinle açıkla. Kaynak görsel ağacı okunamadığından özgün ağaç ve kusur maketleri kullanılır."
      ]
    ],
    "cues": [
      "Bir lehim bağlantısının güzel görünmesi her şeyi kanıtlamaz. Bacağın ve padin gerçekten ıslanmasına, çatlak ve köprü olmamasına bak.",
      "Baskı devrede önce elektriksel ağları düşün, sonra yerleşimi. İki farklı ağın birbirine değmesi devrenin davranışını değiştirebilir.",
      "Atölyede kimyasal ve sıcak alet güvenliği, enerji kesme ve son kontrol ayrı ayrı önemlidir."
    ],
    "questions": [
      [
        "Isıyı birleşime aktaran alet?",
        [
          "Havya",
          "Multimetre",
          "Fitil"
        ],
        0,
        "Havya kontrollü ısı aktarır."
      ],
      [
        "Fitil lehimi hangi ilkeyle alır?",
        [
          "Kılcallık",
          "Manyetik alan",
          "Kaldırma kuvveti"
        ],
        0,
        "Bakır örgü sıvı lehimi emer."
      ],
      [
        "Köprü neye yol açabilir?",
        [
          "İstenmeyen kısa devre",
          "Kapasite kodu",
          "Daha iyi izolasyon"
        ],
        0,
        "Farklı ağlar birleşebilir."
      ],
      [
        "Mat kurşunsuz lehim her durumda kusurlu mudur?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Islanma ve bağlantı geometrisi de incelenir."
      ],
      [
        "Enerjili kartta lehim sökülür mü?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Enerji kesilir ve güvenli durum doğrulanır."
      ],
      [
        "CNC ayırma yöntemi?",
        [
          "Mekanik",
          "Kimyasal karışım",
          "Lehimleme"
        ],
        0,
        "Bakırı mekanik olarak ayırır."
      ],
      [
        "Kaynak dumanına karşı?",
        [
          "Uygun yerel emiş",
          "Daha yüksek sıcaklık",
          "Dumanı solumak"
        ],
        0,
        "Dumanın solunması azaltılır."
      ],
      [
        "Lehim temizlenmeden parça çekilirse?",
        [
          "Pad hasarı olabilir",
          "Mutlaka iyileşir"
        ],
        0,
        "Mekanik kuvvet bakırı kaldırabilir."
      ],
      [
        "Ayna görünümü ağ adını değiştirir mi?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Geometri yansır; elektriksel kimlik korunur."
      ],
      [
        "45° köşe tek başına kısa devreyi önler mi?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Boşluk ve ağ kontrolü gereklidir."
      ],
      [
        "Kimyasal atık kanalizasyona dökülür mü?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Yetkili atık prosedürü uygulanır."
      ],
      [
        "Gerçek PCB son kontrolü?",
        [
          "Enerjiden önce",
          "Yalnız çalıştıktan sonra"
        ],
        0,
        "Açık, kısa, yön ve montaj kontrolü önce yapılır."
      ]
    ],
    "note": "Vaka hatalarını, sonuçlarını ve güvenli alternatiflerini açıkla.",
    "bridge": "Önceki elektronik ve PCB derslerinin kavramlarını kullanarak kitabın son uygulamasını ve başvuru konularını pekiştirelim."
  },
  {
    "key": "dimensions",
    "id": "edu9-tee-extra-a",
    "orderText": "EK-A",
    "title": "PCB ölçüleri — özgün ölçülendirme alıştırması",
    "pages": [
      303,
      303
    ],
    "goal": "Kart boyutu, kenar boşluğu ve delik koordinatlarını yorumlamak.",
    "sections": [
      [
        "Kaynak sınırı",
        "EK-A görseli erişilemedi; LDR, flip flop ve güç kaynağının özgün kart ölçüleri doğrulanmadı. Kitabın s297 malzeme listesinde 8×10 cm plaket örneği bulunur. Bu alıştırma o malzeme boyutunu kullanır, kaynak paterni değildir."
      ],
      [
        "Geometri",
        "100×80 mm örnek kartta 5 mm kenar payıyla kullanılabilir dikdörtgen 90×70 mm olur. Delik merkezleri kartın kenarına ve diğer deliklere göre kontrol edilir."
      ],
      [
        "Deney",
        "Kenar payını değiştir. Örnek dört montaj deliğinin x/y koordinatlarını ve ayna dönüşümünü incele. Kullanılabilir alanın nasıl değiştiğini hesapla."
      ],
      [
        "Sınır",
        "Mekanik alıştırma üretime hazır çizim, izolasyon mesafesi veya gerçek delme izni değildir."
      ]
    ],
    "cues": [
      "Kartı yerleştirmeden önce fiziksel ölçülerini düşün. Kenar payı, bileşen ve montaj alanını sınırlar.",
      "Yüz milimetre genişlikte bir karttan iki yanda beşer milimetre ayırırsak doksan milimetre kalır.",
      "Ayna görünümünde delik kimliği aynı kalır, yalnız yatay konumu değişir."
    ],
    "questions": [
      [
        "100 mm genişlik ve iki tarafta 5 mm pay?",
        [
          "95 mm",
          "90 mm",
          "80 mm"
        ],
        1,
        "100−2×5=90 mm."
      ],
      [
        "EK-A kaynak kartı doğrulanmış mı?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Görsel erişilemedi; özgün alıştırma."
      ],
      [
        "Ayna dönüşümünde x=10 mm ve genişlik 100 mm ise?",
        [
          "90 mm",
          "10 mm",
          "0 mm"
        ],
        0,
        "x'=100−x."
      ]
    ],
    "note": "Örnek ölçüleri ve kaynak sınırlamasını yaz.",
    "bridge": "Önceki elektronik ve PCB derslerinin kavramlarını kullanarak kitabın son uygulamasını ve başvuru konularını pekiştirelim."
  },
  {
    "key": "colors",
    "id": "edu9-tee-extra-b",
    "orderText": "EK-B",
    "title": "Direnç renk kodları — etkileşimli başvuru",
    "pages": [
      304,
      304
    ],
    "goal": "Dört ve beş bantlı direncin nominal değerini ve toleransını hesaplamak.",
    "sections": [
      [
        "Kaynak sınırı",
        "EK-B görsel tablosu erişilemedi. Buradaki özgün hesap aracı standart temel renk kodu ilişkisini öğretir; kaynak tablonun kopyası değildir."
      ],
      [
        "Okuma",
        "Dört bantta iki, beş bantta üç anlamlı rakam vardır. Sonraki bant onluk çarpanı, son bant toleransı gösterir. Altın çarpanı 0,1; gümüş 0,01 değerindedir."
      ],
      [
        "Örnek",
        "Kahverengi, siyah, kırmızı ve altın: 10×100 = 1000 Ω, yüzde 5 tolerans. Nominal sınırlar 950–1050 Ω olur."
      ],
      [
        "Deney",
        "Bant sayısını, rakamları, çarpanı ve toleransı değiştir. Çıkan aralığı yorumla. Bu renk okuması gerçek multimetre ölçümü değildir."
      ]
    ],
    "cues": [
      "İlk bantlar sayıyı, çarpan kaç kat büyüteceğimizi söyler. Son bant ise üretim toleransını gösterir.",
      "Bin ohmluk yüzde beş direnç, nominal değerin çevresinde elli ohmluk fark gösterebilir.",
      "Beş bantlı dirençte üç anlamlı rakam vardır. Renk sırasını karıştırmamaya dikkat et."
    ],
    "questions": [
      [
        "Kahverengi-siyah-kırmızı-altın?",
        [
          "100 Ω",
          "1000 Ω ±%5",
          "10 kΩ"
        ],
        1,
        "10×100=1000 Ω."
      ],
      [
        "Altın çarpanı?",
        [
          "0,1",
          "10",
          "100"
        ],
        0,
        "Altın çarpan ondalık 0,1."
      ],
      [
        "5 bantta anlamlı rakam sayısı?",
        [
          "2",
          "3",
          "4"
        ],
        1,
        "Üç rakam, çarpan ve tolerans."
      ]
    ],
    "note": "Üç farklı renk kodu örneği ve tolerans aralığını kaydet.",
    "bridge": "Önceki elektronik ve PCB derslerinin kavramlarını kullanarak kitabın son uygulamasını ve başvuru konularını pekiştirelim."
  }
];
