window.EDU_NEXT=[
  {
    "key": "fixed",
    "id": "edu9-tee-u7-app8",
    "order": [
      7,
      8
    ],
    "orderText": "7.8",
    "title": "Uygulama: sabit gerilimli regüle devreleri",
    "pages": [
      267,
      269
    ],
    "goal": "Seri, pozitif ve negatif regüle devrelerini DC voltmetreyle karşılaştırmak",
    "bridge": "Doğrultma ve filtreleme deneyimizi DC ölçümlerine bağlayalım.",
    "sections": [
      [
        "Kavram",
        "Önceki derste filtre çıkışının dalgalı kaldığını görmüştük. Şimdi üç regülatörün giriş ve çıkışını aynı ortak referansa göre ölçüyoruz. Negatif beslemede referans pozitif uçtur; eksi uç referans değildir."
      ],
      [
        "Neden ve teknik ayrıntı",
        "Kitabın seri regüle örneğinde 12 V zener, 1 kΩ referans direnci, 10 kΩ yük ve BC237 bulunur. İdeal emiter izleyicide 12−0,7=11,3 V beklenir. 12 V etkin AC köprüden yaklaşık 15,57 V tepe verir; zenerin akımı ve ısı kaybı ayrıca kontrol edilir."
      ],
      [
        "Deney",
        "Seri, 7805 ve 7905 seçeneklerinin C (filtre girişi) ve D (regüle çıkışı) ölçümünü kaydet. C/D burada işlevsel düğüm adıdır; kaynak çiziminin terminal doğrulaması yapılamadı. 10 kΩ yükte üç sonucu karşılaştır."
      ],
      [
        "Güvenlik",
        "Sanal model gerçek atölye yetkisi değildir. Enerji kesilmeden bağlantı değiştirilmez; kondansatör gerilimi doğrulanır. Lehimleme öğretmen gözetiminde, uygun duman emişi, göz koruması, sıcak uç standı ve el hijyeniyle yapılır."
      ]
    ],
    "cues": [
      "Önceki derste filtre çıkışının dalgalı kaldığını görmüştük. Şimdi üç regülatörün giriş ve çıkışını aynı ortak referansa göre ölçüyoruz. Negatif beslemede referans pozitif uçtur; eksi uç referans değildir.",
      "Kitabın seri regüle örneğinde 12 V zener, 1 kΩ referans direnci, 10 kΩ yük ve BC237 bulunur. İdeal emiter izleyicide 12−0,7=11,3 V beklenir. 12 V etkin AC köprüden yaklaşık 15,57 V tepe verir; zenerin akımı ve ısı kaybı ayrıca kontrol edilir.",
      "Seri, 7805 ve 7905 seçeneklerinin C (filtre girişi) ve D (regüle çıkışı) ölçümünü kaydet. C/D burada işlevsel düğüm adıdır; kaynak çiziminin terminal doğrulaması yapılamadı. 10 kΩ yükte üç sonucu karşılaştır."
    ],
    "questions": [
      [
        "12 V zenerli emiter izleyicinin örnek çıkışı?",
        [
          "12,7 V",
          "11,3 V",
          "5 V"
        ],
        1,
        "Kitabın seri regüle örneğinde 12 V zener, 1 kΩ referans direnci, 10 kΩ yük ve BC237 bulunur. İdeal emiter izleyicide 12−0,7=11,3 V beklenir. 12 V etkin AC köprüden yaklaşık 15,57 V tepe verir; zenerin akımı ve ısı kaybı ayrıca kontrol edilir."
      ],
      [
        "Gerçek atölyede bağlantı değişiminden önce?",
        [
          "Enerjiyi kesip güvenli durumu doğrulamak",
          "Enerjili bırakmak",
          "Sadece ekranı kapatmak"
        ],
        0,
        "Sanal kabul fiziksel güvenlik onayı değildir."
      ],
      [
        "Deneyden çıkarım yaparken?",
        [
          "Tahmin ve gözlemi karşılaştırmak",
          "Yalnız rengi değerlendirmek",
          "Tüm değişkenleri aynı anda değiştirmek"
        ],
        0,
        "Bir değişkeni değiştirip sonucu kaydetmek neden-sonuç bağını ortaya çıkarır."
      ]
    ],
    "note": "Gözlem, tahmin ve kendi açıklamanı yaz."
  },
  {
    "key": "adjust",
    "id": "edu9-tee-u7-app9",
    "order": [
      7,
      9
    ],
    "orderText": "7.9",
    "title": "Uygulama: ayarlanabilir gerilimli regüle devreleri",
    "pages": [
      270,
      272
    ],
    "goal": "Potansiyometrenin ayarlanabilir pozitif ve negatif çıkışa etkisini görmek",
    "bridge": "Doğrultma ve filtreleme deneyimizi DC ölçümlerine bağlayalım.",
    "sections": [
      [
        "Kavram",
        "LM317 ve LM337 çıkış büyüklüğünü direnç oranıyla ayarlar. 240 Ω sabit direnç ve 1 kΩ potansiyometre kullanıldığında küçük ayar ucu akımını ihmal eden modelde iki uç konumu hesaplanabilir."
      ],
      [
        "Neden ve teknik ayrıntı",
        "|Vout| = 1,25(1+R2/240). R2=0 Ω için 1,25 V, 1000 Ω için 6,4583 V. İşaret besleme ve regülatör ailesine bağlıdır. Giriş payı yetersizse hedefe ulaşılamaz. Gerçek minimum yük ve kondansatör koşulları veri sayfasına bağlıdır."
      ],
      [
        "Deney",
        "Potansiyometreyi sıfır ve bin ohma getirip her iki polaritede C/D değerlerini kaydet. Ara değerleri de deneyebilirsin. 6 V etkin AC seçerek giriş payı yetersizliği ihtimalini incele."
      ],
      [
        "Güvenlik",
        "Sanal model gerçek atölye yetkisi değildir. Enerji kesilmeden bağlantı değiştirilmez; kondansatör gerilimi doğrulanır. Lehimleme öğretmen gözetiminde, uygun duman emişi, göz koruması, sıcak uç standı ve el hijyeniyle yapılır."
      ]
    ],
    "cues": [
      "LM317 ve LM337 çıkış büyüklüğünü direnç oranıyla ayarlar. 240 Ω sabit direnç ve 1 kΩ potansiyometre kullanıldığında küçük ayar ucu akımını ihmal eden modelde iki uç konumu hesaplanabilir.",
      "|Vout| = 1,25(1+R2/240). R2=0 Ω için 1,25 V, 1000 Ω için 6,4583 V. İşaret besleme ve regülatör ailesine bağlıdır. Giriş payı yetersizse hedefe ulaşılamaz. Gerçek minimum yük ve kondansatör koşulları veri sayfasına bağlıdır.",
      "Potansiyometreyi sıfır ve bin ohma getirip her iki polaritede C/D değerlerini kaydet. Ara değerleri de deneyebilirsin. 6 V etkin AC seçerek giriş payı yetersizliği ihtimalini incele."
    ],
    "questions": [
      [
        "R2=1000 Ω için ideal çıkış büyüklüğü?",
        [
          "1,25 V",
          "6,46 V",
          "37 V"
        ],
        1,
        "|Vout| = 1,25(1+R2/240). R2=0 Ω için 1,25 V, 1000 Ω için 6,4583 V. İşaret besleme ve regülatör ailesine bağlıdır. Giriş payı yetersizse hedefe ulaşılamaz. Gerçek minimum yük ve kondansatör koşulları veri sayfasına bağlıdır."
      ],
      [
        "Gerçek atölyede bağlantı değişiminden önce?",
        [
          "Enerjiyi kesip güvenli durumu doğrulamak",
          "Enerjili bırakmak",
          "Sadece ekranı kapatmak"
        ],
        0,
        "Sanal kabul fiziksel güvenlik onayı değildir."
      ],
      [
        "Deneyden çıkarım yaparken?",
        [
          "Tahmin ve gözlemi karşılaştırmak",
          "Yalnız rengi değerlendirmek",
          "Tüm değişkenleri aynı anda değiştirmek"
        ],
        0,
        "Bir değişkeni değiştirip sonucu kaydetmek neden-sonuç bağını ortaya çıkarır."
      ]
    ],
    "note": "Gözlem, tahmin ve kendi açıklamanı yaz."
  },
  {
    "key": "review",
    "id": "edu9-tee-u7-assessment",
    "order": [
      7
    ],
    "orderText": "7",
    "title": "Elektronik devre uygulamaları — ölçme ve değerlendirme",
    "pages": [
      273,
      273
    ],
    "goal": "Elektronik bileşenlerin görevini ve arıza nedenini ayırt etmek",
    "bridge": "Elektronik bileşenleri ve ölçümleri bir arada düşünelim.",
    "sections": [
      [
        "Kavram",
        "Kondansatör elektrik alanında, bobin manyetik alanda enerji depolar. Diyot yön seçicidir; zener ters kırılma bölgesinde referans olarak çalışabilir. Transistör kontrol elemanı, röle elektromekanik anahtar, osiloskop zamanla değişimi gösteren ölçü aracıdır."
      ],
      [
        "Neden ve teknik ayrıntı",
        "Bir güç kaynağında köprü doğrultma, kondansatör filtre ve regülatör sırasıyla farklı işleri yapar. Girişte AC, çıkışta hedef DC görülmesi tek başına doğru regülasyon kanıtı değildir."
      ],
      [
        "Deney",
        "Yedi kavram eşleştirme sorusunu tamamla ve özgün tanılayıcı ağaçta yolunu seç. Kitabın s273 ağaç şekli okunamadığı için burada ayrı öğretim ağacı kullanılır."
      ],
      [
        "Güvenlik",
        "Sanal model gerçek atölye yetkisi değildir. Enerji kesilmeden bağlantı değiştirilmez; kondansatör gerilimi doğrulanır. Lehimleme öğretmen gözetiminde, uygun duman emişi, göz koruması, sıcak uç standı ve el hijyeniyle yapılır."
      ]
    ],
    "cues": [
      "Kondansatör elektrik alanında, bobin manyetik alanda enerji depolar. Diyot yön seçicidir; zener ters kırılma bölgesinde referans olarak çalışabilir. Transistör kontrol elemanı, röle elektromekanik anahtar, osiloskop zamanla değişimi gösteren ölçü aracıdır.",
      "Bir güç kaynağında köprü doğrultma, kondansatör filtre ve regülatör sırasıyla farklı işleri yapar. Girişte AC, çıkışta hedef DC görülmesi tek başına doğru regülasyon kanıtı değildir.",
      "Yedi kavram eşleştirme sorusunu tamamla ve özgün tanılayıcı ağaçta yolunu seç. Kitabın s273 ağaç şekli okunamadığı için burada ayrı öğretim ağacı kullanılır."
    ],
    "questions": [
      [
        "Elektrik alanında enerji depolayan eleman?",
        [
          "Kondansatör",
          "Röle",
          "Bobin"
        ],
        0,
        "Kondansatörde enerji elektrik alanındadır."
      ],
      [
        "Manyetik alanda enerji depolayan eleman?",
        [
          "LED",
          "Bobin",
          "Zener"
        ],
        1,
        "Bobinin akımı manyetik alan oluşturur."
      ],
      [
        "Ters kırılmada referans oluşturabilen diyot?",
        [
          "LED",
          "Röle",
          "Zener"
        ],
        2,
        "Zener, uygun akım sınırlamasıyla ters kırılmada çalışabilir."
      ],
      [
        "Doğru polarmada ışık üreten eleman?",
        [
          "LED",
          "Bobin",
          "Transistör"
        ],
        0,
        "LED akım geçtiğinde ışık üretir."
      ],
      [
        "Küçük kontrol sinyaliyle yükü yönetebilen yarı iletken?",
        [
          "Kondansatör",
          "Transistör",
          "Röle"
        ],
        1,
        "BJT akım kontrolüyle yükü yönetebilir."
      ],
      [
        "Zaman ekseninde sinyal gösteren cihaz?",
        [
          "Röle",
          "Sigorta",
          "Osiloskop"
        ],
        2,
        "Osiloskop gerilim-zaman izini gösterir."
      ],
      [
        "Bobinle kontak hareketi üreten eleman?",
        [
          "Röle",
          "LED",
          "Zener"
        ],
        0,
        "Röle elektromekanik anahtardır."
      ]
    ],
    "note": "Gözlem, tahmin ve kendi açıklamanı yaz."
  },
  {
    "key": "solder",
    "id": "edu9-tee-8-1",
    "order": [
      8,
      1
    ],
    "orderText": "8.1",
    "title": "Lehimleme uygulamaları",
    "pages": [
      276,
      276
    ],
    "goal": "Lehimlemenin kalıcı elektriksel ve mekanik bağlantıdaki görevini anlamak",
    "bridge": "Geçici breadboard bağlantısından kalıcı ve güvenilir devre bağlantısına geçiyoruz.",
    "sections": [
      [
        "Kavram",
        "Breadboard geçici denemelerde çok kullanışlıdır. Fakat kablolar gevşeyebilir. Kalıcı bağlantıda lehim alaşımı, eleman bacağıyla bakır pedi birleştirir; parçaların kendisini eritmek gerekmez."
      ],
      [
        "Neden ve teknik ayrıntı",
        "Isı birleşim bölgesine aktarılır. Islanan yüzeyde lehim yayılır; soğurken sabit tutulduğunda bağlantı oluşur. Elektriksel süreklilik tek başına mekanik dayanım kanıtı değildir."
      ],
      [
        "Deney",
        "Sanal pad ve bacak maketinde sağlam, açık ve köprülü birleşimleri karşılaştır. İki ayrı pad arasında istenmeyen sürekliliği kontrol et."
      ],
      [
        "Güvenlik",
        "Sanal model gerçek atölye yetkisi değildir. Enerji kesilmeden bağlantı değiştirilmez; kondansatör gerilimi doğrulanır. Lehimleme öğretmen gözetiminde, uygun duman emişi, göz koruması, sıcak uç standı ve el hijyeniyle yapılır."
      ]
    ],
    "cues": [
      "Breadboard geçici denemelerde çok kullanışlıdır. Fakat kablolar gevşeyebilir. Kalıcı bağlantıda lehim alaşımı, eleman bacağıyla bakır pedi birleştirir; parçaların kendisini eritmek gerekmez.",
      "Isı birleşim bölgesine aktarılır. Islanan yüzeyde lehim yayılır; soğurken sabit tutulduğunda bağlantı oluşur. Elektriksel süreklilik tek başına mekanik dayanım kanıtı değildir.",
      "Sanal pad ve bacak maketinde sağlam, açık ve köprülü birleşimleri karşılaştır. İki ayrı pad arasında istenmeyen sürekliliği kontrol et."
    ],
    "questions": [
      [
        "Lehimlemede asıl erimesi gereken?",
        [
          "Bakır yol",
          "Lehim alaşımı",
          "PCB tabanı"
        ],
        1,
        "Isı birleşim bölgesine aktarılır. Islanan yüzeyde lehim yayılır; soğurken sabit tutulduğunda bağlantı oluşur. Elektriksel süreklilik tek başına mekanik dayanım kanıtı değildir."
      ],
      [
        "Gerçek atölyede bağlantı değişiminden önce?",
        [
          "Enerjiyi kesip güvenli durumu doğrulamak",
          "Enerjili bırakmak",
          "Sadece ekranı kapatmak"
        ],
        0,
        "Sanal kabul fiziksel güvenlik onayı değildir."
      ],
      [
        "Deneyden çıkarım yaparken?",
        [
          "Tahmin ve gözlemi karşılaştırmak",
          "Yalnız rengi değerlendirmek",
          "Tüm değişkenleri aynı anda değiştirmek"
        ],
        0,
        "Bir değişkeni değiştirip sonucu kaydetmek neden-sonuç bağını ortaya çıkarır."
      ]
    ],
    "note": "Gözlem, tahmin ve kendi açıklamanı yaz."
  },
  {
    "key": "tools",
    "id": "edu9-tee-8-1-1",
    "order": [
      8,
      1,
      1
    ],
    "orderText": "8.1.1",
    "title": "Lehimleme elemanları",
    "pages": [
      276,
      277
    ],
    "goal": "Havya, sıcak hava, tel, pompa, fitil, flux ve pirinç temizleyicinin işlevlerini ayırt etmek",
    "bridge": "Geçici breadboard bağlantısından kalıcı ve güvenilir devre bağlantısına geçiyoruz.",
    "sections": [
      [
        "Kavram",
        "Havya ısı aktarır; lehim teli alaşımı sağlar. Flux oksitleri gidermeye ve ıslanmaya yardımcı olur. Pompa sıvı lehimi çeker, bakır örgü fitil kapiler etkiyle emer. Sıcak hava özellikle SMD çalışmasına uygundur. Pirinç temizleyici ucu temizler."
      ],
      [
        "Neden ve teknik ayrıntı",
        "Kalay-kurşun alaşımında erime sıcaklığı bileşime bağlıdır; kalay arttıkça her koşulda düşmez. Örneğin Sn63/Pb37 ötektik yaklaşık 183 °C, saf kalay yaklaşık 232 °C erir. Kurşunsuz alaşım ve üretici tavsiyesi ayrı değerlendirilir."
      ],
      [
        "Deney",
        "Araç seçiciden her aracın maketini ve görevini incele. Hangi aracı ısıtma, oksit temizleme veya fazla lehimi uzaklaştırma için kullanacağını düşün."
      ],
      [
        "Güvenlik",
        "Sanal model gerçek atölye yetkisi değildir. Enerji kesilmeden bağlantı değiştirilmez; kondansatör gerilimi doğrulanır. Lehimleme öğretmen gözetiminde, uygun duman emişi, göz koruması, sıcak uç standı ve el hijyeniyle yapılır."
      ]
    ],
    "cues": [
      "Havya ısı aktarır; lehim teli alaşımı sağlar. Flux oksitleri gidermeye ve ıslanmaya yardımcı olur. Pompa sıvı lehimi çeker, bakır örgü fitil kapiler etkiyle emer. Sıcak hava özellikle SMD çalışmasına uygundur. Pirinç temizleyici ucu temizler.",
      "Kalay-kurşun alaşımında erime sıcaklığı bileşime bağlıdır; kalay arttıkça her koşulda düşmez. Örneğin Sn63/Pb37 ötektik yaklaşık 183 °C, saf kalay yaklaşık 232 °C erir. Kurşunsuz alaşım ve üretici tavsiyesi ayrı değerlendirilir.",
      "Araç seçiciden her aracın maketini ve görevini incele. Hangi aracı ısıtma, oksit temizleme veya fazla lehimi uzaklaştırma için kullanacağını düşün."
    ],
    "questions": [
      [
        "Bakır örgü fitilin görevi?",
        [
          "Lehimi kapiler etkiyle emmek",
          "Gerilimi yükseltmek",
          "Pad delmek"
        ],
        0,
        "Kalay-kurşun alaşımında erime sıcaklığı bileşime bağlıdır; kalay arttıkça her koşulda düşmez. Örneğin Sn63/Pb37 ötektik yaklaşık 183 °C, saf kalay yaklaşık 232 °C erir. Kurşunsuz alaşım ve üretici tavsiyesi ayrı değerlendirilir."
      ],
      [
        "Gerçek atölyede bağlantı değişiminden önce?",
        [
          "Enerjiyi kesip güvenli durumu doğrulamak",
          "Enerjili bırakmak",
          "Sadece ekranı kapatmak"
        ],
        0,
        "Sanal kabul fiziksel güvenlik onayı değildir."
      ],
      [
        "Deneyden çıkarım yaparken?",
        [
          "Tahmin ve gözlemi karşılaştırmak",
          "Yalnız rengi değerlendirmek",
          "Tüm değişkenleri aynı anda değiştirmek"
        ],
        0,
        "Bir değişkeni değiştirip sonucu kaydetmek neden-sonuç bağını ortaya çıkarır."
      ]
    ],
    "note": "Gözlem, tahmin ve kendi açıklamanı yaz."
  },
  {
    "key": "process",
    "id": "edu9-tee-8-1-2",
    "order": [
      8,
      1,
      2
    ],
    "orderText": "8.1.2",
    "title": "Lehimleme işlemleri",
    "pages": [
      277,
      278
    ],
    "goal": "Güvenli işlem sırasını ve ıslanmanın rolünü kavramak",
    "bridge": "Geçici breadboard bağlantısından kalıcı ve güvenilir devre bağlantısına geçiyoruz.",
    "sections": [
      [
        "Kavram",
        "Temiz yüzey, uygun flux, doğru uç ve kontrollü ısı ile pad ve bacak birlikte ısınır. Lehim ısıtılan birleşime verilir. Önce tel sonra havya uzaklaştırılır ve bağlantı soğuyana dek hareketsiz tutulur."
      ],
      [
        "Neden ve teknik ayrıntı",
        "Fazla sıcaklık veya süre pad kalkması ve yarı iletken hasarı oluşturabilir. Uç sıcaklığı, pad sıcaklığıyla aynı değildir. Kurşunsuz bağlantı mat görünebilir; parlaklık tek başına kalite ölçütü değildir."
      ],
      [
        "Deney",
        "Sanal sıralama tezgâhında hazırlık, ısıtma, lehim verme, uzaklaştırma, soğuma ve kontrol adımlarını seç. Yanlış sıra ilerlemez. Gerçek sıcaklık veya süre onayı değildir."
      ],
      [
        "Güvenlik",
        "Sanal model gerçek atölye yetkisi değildir. Enerji kesilmeden bağlantı değiştirilmez; kondansatör gerilimi doğrulanır. Lehimleme öğretmen gözetiminde, uygun duman emişi, göz koruması, sıcak uç standı ve el hijyeniyle yapılır."
      ]
    ],
    "cues": [
      "Temiz yüzey, uygun flux, doğru uç ve kontrollü ısı ile pad ve bacak birlikte ısınır. Lehim ısıtılan birleşime verilir. Önce tel sonra havya uzaklaştırılır ve bağlantı soğuyana dek hareketsiz tutulur.",
      "Fazla sıcaklık veya süre pad kalkması ve yarı iletken hasarı oluşturabilir. Uç sıcaklığı, pad sıcaklığıyla aynı değildir. Kurşunsuz bağlantı mat görünebilir; parlaklık tek başına kalite ölçütü değildir.",
      "Sanal sıralama tezgâhında hazırlık, ısıtma, lehim verme, uzaklaştırma, soğuma ve kontrol adımlarını seç. Yanlış sıra ilerlemez. Gerçek sıcaklık veya süre onayı değildir."
    ],
    "questions": [
      [
        "Lehim nereye uygulanır?",
        [
          "Soğuk plastik gövdeye",
          "Isınmış pad ve bacağın birleşimine",
          "Yalnız havya sapına"
        ],
        1,
        "Fazla sıcaklık veya süre pad kalkması ve yarı iletken hasarı oluşturabilir. Uç sıcaklığı, pad sıcaklığıyla aynı değildir. Kurşunsuz bağlantı mat görünebilir; parlaklık tek başına kalite ölçütü değildir."
      ],
      [
        "Gerçek atölyede bağlantı değişiminden önce?",
        [
          "Enerjiyi kesip güvenli durumu doğrulamak",
          "Enerjili bırakmak",
          "Sadece ekranı kapatmak"
        ],
        0,
        "Sanal kabul fiziksel güvenlik onayı değildir."
      ],
      [
        "Deneyden çıkarım yaparken?",
        [
          "Tahmin ve gözlemi karşılaştırmak",
          "Yalnız rengi değerlendirmek",
          "Tüm değişkenleri aynı anda değiştirmek"
        ],
        0,
        "Bir değişkeni değiştirip sonucu kaydetmek neden-sonuç bağını ortaya çıkarır."
      ]
    ],
    "note": "Gözlem, tahmin ve kendi açıklamanı yaz."
  },
  {
    "key": "faults",
    "id": "edu9-tee-8-1-3",
    "order": [
      8,
      1,
      3
    ],
    "orderText": "8.1.3",
    "title": "Lehimleme özellikleri ve hataları",
    "pages": [
      279,
      279
    ],
    "goal": "Altı kusur tipini ve elektriksel belirtilerini karşılaştırmak",
    "bridge": "Geçici breadboard bağlantısından kalıcı ve güvenilir devre bağlantısına geçiyoruz.",
    "sections": [
      [
        "Kavram",
        "Soğuk lehim zayıf ıslanma, yetersiz lehim az tutunma, aşırı lehim taşma riski, köprü istenmeyen iletim, çatlak aralıklı temas, sivri uç kötü yayılma gösterebilir. Görsel kusurlar her zaman elektriksel açık veya kısa demek değildir."
      ],
      [
        "Neden ve teknik ayrıntı",
        "Sanal süreklilik modeli seçilen kusurun örnek arıza senaryosunu gösterir; gerçek direnç kusurun şiddetine, alaşıma ve ölçüm koşuluna bağlıdır. Köprü iki ayrı ağı birleştirebilir."
      ],
      [
        "Deney",
        "Her kusuru seçip maket şeklini, iki pad arasındaki örnek süreklilik durumunu ve bacak-pad bağlantısını incele. Çatlak için sanal hareket etkisini karşılaştır."
      ],
      [
        "Güvenlik",
        "Sanal model gerçek atölye yetkisi değildir. Enerji kesilmeden bağlantı değiştirilmez; kondansatör gerilimi doğrulanır. Lehimleme öğretmen gözetiminde, uygun duman emişi, göz koruması, sıcak uç standı ve el hijyeniyle yapılır."
      ]
    ],
    "cues": [
      "Soğuk lehim zayıf ıslanma, yetersiz lehim az tutunma, aşırı lehim taşma riski, köprü istenmeyen iletim, çatlak aralıklı temas, sivri uç kötü yayılma gösterebilir. Görsel kusurlar her zaman elektriksel açık veya kısa demek değildir.",
      "Sanal süreklilik modeli seçilen kusurun örnek arıza senaryosunu gösterir; gerçek direnç kusurun şiddetine, alaşıma ve ölçüm koşuluna bağlıdır. Köprü iki ayrı ağı birleştirebilir.",
      "Her kusuru seçip maket şeklini, iki pad arasındaki örnek süreklilik durumunu ve bacak-pad bağlantısını incele. Çatlak için sanal hareket etkisini karşılaştır."
    ],
    "questions": [
      [
        "Komşu iki pad arasında istenmeyen iletken bağlantı?",
        [
          "Lehim köprüsü",
          "Normal ıslanma",
          "Yalıtkan"
        ],
        0,
        "Sanal süreklilik modeli seçilen kusurun örnek arıza senaryosunu gösterir; gerçek direnç kusurun şiddetine, alaşıma ve ölçüm koşuluna bağlıdır. Köprü iki ayrı ağı birleştirebilir."
      ],
      [
        "Gerçek atölyede bağlantı değişiminden önce?",
        [
          "Enerjiyi kesip güvenli durumu doğrulamak",
          "Enerjili bırakmak",
          "Sadece ekranı kapatmak"
        ],
        0,
        "Sanal kabul fiziksel güvenlik onayı değildir."
      ],
      [
        "Deneyden çıkarım yaparken?",
        [
          "Tahmin ve gözlemi karşılaştırmak",
          "Yalnız rengi değerlendirmek",
          "Tüm değişkenleri aynı anda değiştirmek"
        ],
        0,
        "Bir değişkeni değiştirip sonucu kaydetmek neden-sonuç bağını ortaya çıkarır."
      ]
    ],
    "note": "Gözlem, tahmin ve kendi açıklamanı yaz."
  },
  {
    "key": "remove",
    "id": "edu9-tee-8-1-4",
    "order": [
      8,
      1,
      4
    ],
    "orderText": "8.1.4",
    "title": "Lehim sökme işlemleri",
    "pages": [
      280,
      280
    ],
    "goal": "Pompa, fitil ve sıcak hava ile sökme mantığını ayırt etmek",
    "bridge": "Geçici breadboard bağlantısından kalıcı ve güvenilir devre bağlantısına geçiyoruz.",
    "sections": [
      [
        "Kavram",
        "Pompa erimiş lehimi çeker; fitil kapiler etkiyle sıvı lehimi alır. SMD için uygun sıcak hava yöntemi birden çok bağlantıyı birlikte ısıtabilir. Bacak serbestleşmeden çekmek pad ve yolu kaldırabilir."
      ],
      [
        "Neden ve teknik ayrıntı",
        "Isı aktarımı ve lehimin sıvılaşması sökme için gereklidir; model gerçek alaşım sıcaklığı, süre veya kuvvet hesabı yapmaz. Fazla tekrar ısıtma hasar riski taşır."
      ],
      [
        "Deney",
        "Sökme tezgâhında yöntemi seç, sanal lehimi erit ve temizle, sonra parçayı kaldır. Katı lehim veya dolu bağlantıyla çekmeye çalışıldığında işlem engellenir."
      ],
      [
        "Güvenlik",
        "Sanal model gerçek atölye yetkisi değildir. Enerji kesilmeden bağlantı değiştirilmez; kondansatör gerilimi doğrulanır. Lehimleme öğretmen gözetiminde, uygun duman emişi, göz koruması, sıcak uç standı ve el hijyeniyle yapılır."
      ]
    ],
    "cues": [
      "Pompa erimiş lehimi çeker; fitil kapiler etkiyle sıvı lehimi alır. SMD için uygun sıcak hava yöntemi birden çok bağlantıyı birlikte ısıtabilir. Bacak serbestleşmeden çekmek pad ve yolu kaldırabilir.",
      "Isı aktarımı ve lehimin sıvılaşması sökme için gereklidir; model gerçek alaşım sıcaklığı, süre veya kuvvet hesabı yapmaz. Fazla tekrar ısıtma hasar riski taşır.",
      "Sökme tezgâhında yöntemi seç, sanal lehimi erit ve temizle, sonra parçayı kaldır. Katı lehim veya dolu bağlantıyla çekmeye çalışıldığında işlem engellenir."
    ],
    "questions": [
      [
        "Parça ne zaman kaldırılabilir?",
        [
          "Lehim bağlantıları serbestleştiğinde",
          "Lehim katıyken zorlayarak",
          "Kart enerjiliyken"
        ],
        0,
        "Isı aktarımı ve lehimin sıvılaşması sökme için gereklidir; model gerçek alaşım sıcaklığı, süre veya kuvvet hesabı yapmaz. Fazla tekrar ısıtma hasar riski taşır."
      ],
      [
        "Gerçek atölyede bağlantı değişiminden önce?",
        [
          "Enerjiyi kesip güvenli durumu doğrulamak",
          "Enerjili bırakmak",
          "Sadece ekranı kapatmak"
        ],
        0,
        "Sanal kabul fiziksel güvenlik onayı değildir."
      ],
      [
        "Deneyden çıkarım yaparken?",
        [
          "Tahmin ve gözlemi karşılaştırmak",
          "Yalnız rengi değerlendirmek",
          "Tüm değişkenleri aynı anda değiştirmek"
        ],
        0,
        "Bir değişkeni değiştirip sonucu kaydetmek neden-sonuç bağını ortaya çıkarır."
      ]
    ],
    "note": "Gözlem, tahmin ve kendi açıklamanı yaz."
  }
];
