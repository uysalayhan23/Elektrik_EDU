window.EDU_RESIST=[
  {
    "key": "fixed",
    "id": "edu9-tee-6-2-1",
    "order": [
      6,
      2,
      1
    ],
    "orderText": "6.2.1",
    "title": "Sabit Dirençler",
    "pages": [
      200,
      200
    ],
    "goal": "Direnç akımın geçişine karşı elektriksel zorluktur. R=U/I, birimi ohm (Ω). Karbon, metal film ve telli dirençler farklı malzeme ve yapıda olabilir.",
    "bridge": "Breadboard üzerindeki bağlantıların neden farklı elektriksel sonuçlar verdiğini birlikte inceleyelim.",
    "sections": [
      [
        "Kavram",
        "Direnç akımın geçişine karşı elektriksel zorluktur. R=U/I, birimi ohm (Ω). Karbon, metal film ve telli dirençler farklı malzeme ve yapıda olabilir."
      ],
      [
        "Hesap ve yorum",
        "Nominal direnç, tolerans ve güç sınırı ayrı özelliklerdir. 1 kΩ dirençten 10 mA geçerse 0,1 W harcanır. Metal film çoğu hassas uygulamada tercih edilir; kesin tolerans ürüne bağlıdır."
      ],
      [
        "Deney",
        "Karbon, metal film ve tel sarımlı örnek gövdeleri seç; hesaplanan P=U²/R değerini varsayılan 0,25 W sınırıyla karşılaştır. Isıl dağılım gerçek ölçüm değildir."
      ],
      [
        "Sınırlar",
        "İdeal düşük gerilimli sanal hesap; gerçek parça gücü, sıcaklık, tolerans ve üretici sınırları ayrıca değerlendirilir."
      ]
    ],
    "cues": [
      "Direnç akımın geçişine karşı elektriksel zorluktur. R=U/I, birimi ohm (Ω). Karbon, metal film ve telli dirençler farklı malzeme ve yapıda olabilir.",
      "Nominal direnç, tolerans ve güç sınırı ayrı özelliklerdir. 1 kΩ dirençten 10 mA geçerse 0,1 W harcanır. Metal film çoğu hassas uygulamada tercih edilir; kesin tolerans ürüne bağlıdır.",
      "Karbon, metal film ve tel sarımlı örnek gövdeleri seç; hesaplanan P=U²/R değerini varsayılan 0,25 W sınırıyla karşılaştır. Isıl dağılım gerçek ölçüm değildir."
    ],
    "questions": [
      [
        "1 kΩ, 10 V altında güç?",
        [
          "0,1 W",
          "10 W"
        ],
        0,
        "Nominal direnç, tolerans ve güç sınırı ayrı özelliklerdir. 1 kΩ dirençten 10 mA geçerse 0,1 W harcanır. Metal film çoğu hassas uygulamada tercih edilir; kesin tolerans ürüne bağlıdır."
      ],
      [
        "Direnç değeri tek başına güvenli güç sınırını belirler mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Güç sınıfı da bilinmelidir."
      ],
      [
        "Sanal sonuç gerçek ölçüm müdür?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Hesaplanan ideal sonuçtur."
      ]
    ],
    "note": "Tahminini, hesabını ve deney sonucunun nedenini yaz."
  },
  {
    "key": "adjust",
    "id": "edu9-tee-6-2-2",
    "order": [
      6,
      2,
      2
    ],
    "orderText": "6.2.2",
    "title": "Ayarlı Dirençler",
    "pages": [
      200,
      201
    ],
    "goal": "Trimpot genellikle hassas ayar, potansiyometre elle sık ayar, reosta uygun güç sınıfında akım ayarı içindir.",
    "bridge": "Breadboard üzerindeki bağlantıların neden farklı elektriksel sonuçlar verdiğini birlikte inceleyelim.",
    "sections": [
      [
        "Kavram",
        "Trimpot genellikle hassas ayar, potansiyometre elle sık ayar, reosta uygun güç sınıfında akım ayarı içindir."
      ],
      [
        "Hesap ve yorum",
        "İdeal doğrusal 10 kΩ potansiyometrede sürgü %25 konumdaysa iki bölüm 2,5 ve 7,5 kΩ olur. Yüksüz orta uç gerilimi 12 V ×0,25=3 V. Yük bağlandığında oran değişebilir."
      ],
      [
        "Deney",
        "Sürgü konumunu değiştir, iki bölümün toplamını ve yüksüz çıkışı gözle. Reosta örneğinde bir uç ile sürgü kullanımı ayrı gösterilir; gerçek kontak direnci ve güç sınırı ürüne bağlıdır."
      ],
      [
        "Sınırlar",
        "İdeal düşük gerilimli sanal hesap; gerçek parça gücü, sıcaklık, tolerans ve üretici sınırları ayrıca değerlendirilir."
      ]
    ],
    "cues": [
      "Trimpot genellikle hassas ayar, potansiyometre elle sık ayar, reosta uygun güç sınıfında akım ayarı içindir.",
      "İdeal doğrusal 10 kΩ potansiyometrede sürgü %25 konumdaysa iki bölüm 2,5 ve 7,5 kΩ olur. Yüksüz orta uç gerilimi 12 V ×0,25=3 V. Yük bağlandığında oran değişebilir.",
      "Sürgü konumunu değiştir, iki bölümün toplamını ve yüksüz çıkışı gözle. Reosta örneğinde bir uç ile sürgü kullanımı ayrı gösterilir; gerçek kontak direnci ve güç sınırı ürüne bağlıdır."
    ],
    "questions": [
      [
        "10 kΩ, %25 konumda alt bölüm?",
        [
          "7,5 kΩ",
          "2,5 kΩ"
        ],
        1,
        "İdeal doğrusal 10 kΩ potansiyometrede sürgü %25 konumdaysa iki bölüm 2,5 ve 7,5 kΩ olur. Yüksüz orta uç gerilimi 12 V ×0,25=3 V. Yük bağlandığında oran değişebilir."
      ],
      [
        "Direnç değeri tek başına güvenli güç sınırını belirler mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Güç sınıfı da bilinmelidir."
      ],
      [
        "Sanal sonuç gerçek ölçüm müdür?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Hesaplanan ideal sonuçtur."
      ]
    ],
    "note": "Tahminini, hesabını ve deney sonucunun nedenini yaz."
  },
  {
    "key": "sensor",
    "id": "edu9-tee-6-2-3",
    "order": [
      6,
      2,
      3
    ],
    "orderText": "6.2.3",
    "title": "Ortam Etkili Dirençler",
    "pages": [
      201,
      201
    ],
    "goal": "LDR aydınlık arttığında, NTC sıcaklık arttığında genellikle daha az direnç gösterir. PTC seçilen çalışma bölgesinde sıcaklıkla artan direnç gösterir.",
    "bridge": "Breadboard üzerindeki bağlantıların neden farklı elektriksel sonuçlar verdiğini birlikte inceleyelim.",
    "sections": [
      [
        "Kavram",
        "LDR aydınlık arttığında, NTC sıcaklık arttığında genellikle daha az direnç gösterir. PTC seçilen çalışma bölgesinde sıcaklıkla artan direnç gösterir."
      ],
      [
        "Hesap ve yorum",
        "Örnek NTC: R25=10 kΩ, B=3950 K; R=R25 exp[B(1/T−1/298,15)] ve T kelvin. Örnek LDR 10 kΩ @100 lx ve üstel katsayı 0,7; PTC için sınırlı doğrusal 0,004/K varsayımı. Bunlar ürün datası değil öğretim eğrileridir."
      ],
      [
        "Deney",
        "Işık ve sıcaklık seç; eğri ve gerilim bölücü sonucunu karşılaştır. Kendiliğinden ısınma ve gerçek sensör toleransı hesaplanmaz."
      ],
      [
        "Sınırlar",
        "İdeal düşük gerilimli sanal hesap; gerçek parça gücü, sıcaklık, tolerans ve üretici sınırları ayrıca değerlendirilir."
      ]
    ],
    "cues": [
      "LDR aydınlık arttığında, NTC sıcaklık arttığında genellikle daha az direnç gösterir. PTC seçilen çalışma bölgesinde sıcaklıkla artan direnç gösterir.",
      "Örnek NTC: R25=10 kΩ, B=3950 K; R=R25 exp[B(1/T−1/298,15)] ve T kelvin. Örnek LDR 10 kΩ @100 lx ve üstel katsayı 0,7; PTC için sınırlı doğrusal 0,004/K varsayımı. Bunlar ürün datası değil öğretim eğrileridir.",
      "Işık ve sıcaklık seç; eğri ve gerilim bölücü sonucunu karşılaştır. Kendiliğinden ısınma ve gerçek sensör toleransı hesaplanmaz."
    ],
    "questions": [
      [
        "NTC sıcaklığı artarsa örnek R?",
        [
          "Azalır",
          "Artar"
        ],
        0,
        "Örnek NTC: R25=10 kΩ, B=3950 K; R=R25 exp[B(1/T−1/298,15)] ve T kelvin. Örnek LDR 10 kΩ @100 lx ve üstel katsayı 0,7; PTC için sınırlı doğrusal 0,004/K varsayımı. Bunlar ürün datası değil öğretim eğrileridir."
      ],
      [
        "Direnç değeri tek başına güvenli güç sınırını belirler mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Güç sınıfı da bilinmelidir."
      ],
      [
        "Sanal sonuç gerçek ölçüm müdür?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Hesaplanan ideal sonuçtur."
      ]
    ],
    "note": "Tahminini, hesabını ve deney sonucunun nedenini yaz."
  },
  {
    "key": "units",
    "id": "edu9-tee-6-3-1",
    "order": [
      6,
      3,
      1
    ],
    "orderText": "6.3.1",
    "title": "Direnç Birim Dönüşümleri",
    "pages": [
      202,
      202
    ],
    "goal": "1 kΩ=1000 Ω; 1 MΩ=1000 kΩ=1.000.000 Ω. Birim değişince fiziksel direnç değişmez.",
    "bridge": "Breadboard üzerindeki bağlantıların neden farklı elektriksel sonuçlar verdiğini birlikte inceleyelim.",
    "sections": [
      [
        "Kavram",
        "1 kΩ=1000 Ω; 1 MΩ=1000 kΩ=1.000.000 Ω. Birim değişince fiziksel direnç değişmez."
      ],
      [
        "Hesap ve yorum",
        "330 Ω=0,33 kΩ; 0,47 MΩ=470 kΩ. Önce değeri ohma çevirip hedef birime bölmek karışıklığı önler."
      ],
      [
        "Deney",
        "Dönüştürücüde değer ve iki birim seç; aynı direncin farklı birimle gösterimini incele. Ölçü aletinin çözünürlüğü dönüşümle artmaz."
      ],
      [
        "Sınırlar",
        "İdeal düşük gerilimli sanal hesap; gerçek parça gücü, sıcaklık, tolerans ve üretici sınırları ayrıca değerlendirilir."
      ]
    ],
    "cues": [
      "1 kΩ=1000 Ω; 1 MΩ=1000 kΩ=1.000.000 Ω. Birim değişince fiziksel direnç değişmez.",
      "330 Ω=0,33 kΩ; 0,47 MΩ=470 kΩ. Önce değeri ohma çevirip hedef birime bölmek karışıklığı önler.",
      "Dönüştürücüde değer ve iki birim seç; aynı direncin farklı birimle gösterimini incele. Ölçü aletinin çözünürlüğü dönüşümle artmaz."
    ],
    "questions": [
      [
        "4,7 MΩ kaç kΩ?",
        [
          "4,7",
          "4700"
        ],
        1,
        "330 Ω=0,33 kΩ; 0,47 MΩ=470 kΩ. Önce değeri ohma çevirip hedef birime bölmek karışıklığı önler."
      ],
      [
        "Direnç değeri tek başına güvenli güç sınırını belirler mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Güç sınıfı da bilinmelidir."
      ],
      [
        "Sanal sonuç gerçek ölçüm müdür?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Hesaplanan ideal sonuçtur."
      ]
    ],
    "note": "Tahminini, hesabını ve deney sonucunun nedenini yaz."
  },
  {
    "key": "bands",
    "id": "edu9-tee-6-3-2",
    "order": [
      6,
      3,
      2
    ],
    "orderText": "6.3.2",
    "title": "Direnç Renk Kodlarının Okunması",
    "pages": [
      202,
      205
    ],
    "goal": "Dört bantta iki anlamlı rakam, çarpan, tolerans; beş bantta üç anlamlı rakam, çarpan, tolerans bulunur. Renk adları erişilebilir metinle de gösterilir.",
    "bridge": "Breadboard üzerindeki bağlantıların neden farklı elektriksel sonuçlar verdiğini birlikte inceleyelim.",
    "sections": [
      [
        "Kavram",
        "Dört bantta iki anlamlı rakam, çarpan, tolerans; beş bantta üç anlamlı rakam, çarpan, tolerans bulunur. Renk adları erişilebilir metinle de gösterilir."
      ],
      [
        "Hesap ve yorum",
        "Kahverengi-siyah-kırmızı-altın 1000 Ω ±%5, aralık 950–1050 Ω. Turuncu-beyaz-siyah-kahverengi-kahverengi 3900 Ω ±%1. Kitabın s204 sayısal satırındaki 3-0-9 yazımı renklerle uyuşmaz; doğru rakam 3-9-0."
      ],
      [
        "Deney",
        "Dört/beş bant seç, rakamları, çarpanı ve toleransı değiştir. Altın çarpan 0,1; gümüş 0,01. İlk rakam sıfır olamaz. Renkler ve tolerans aralığı birlikte değişir."
      ],
      [
        "Sınırlar",
        "İdeal düşük gerilimli sanal hesap; gerçek parça gücü, sıcaklık, tolerans ve üretici sınırları ayrıca değerlendirilir."
      ]
    ],
    "cues": [
      "Dört bantta iki anlamlı rakam, çarpan, tolerans; beş bantta üç anlamlı rakam, çarpan, tolerans bulunur. Renk adları erişilebilir metinle de gösterilir.",
      "Kahverengi-siyah-kırmızı-altın 1000 Ω ±%5, aralık 950–1050 Ω. Turuncu-beyaz-siyah-kahverengi-kahverengi 3900 Ω ±%1. Kitabın s204 sayısal satırındaki 3-0-9 yazımı renklerle uyuşmaz; doğru rakam 3-9-0.",
      "Dört/beş bant seç, rakamları, çarpanı ve toleransı değiştir. Altın çarpan 0,1; gümüş 0,01. İlk rakam sıfır olamaz. Renkler ve tolerans aralığı birlikte değişir."
    ],
    "questions": [
      [
        "Turuncu-beyaz-siyah, çarpan 10?",
        [
          "3900 Ω",
          "3090 Ω"
        ],
        0,
        "Kahverengi-siyah-kırmızı-altın 1000 Ω ±%5, aralık 950–1050 Ω. Turuncu-beyaz-siyah-kahverengi-kahverengi 3900 Ω ±%1. Kitabın s204 sayısal satırındaki 3-0-9 yazımı renklerle uyuşmaz; doğru rakam 3-9-0."
      ],
      [
        "Direnç değeri tek başına güvenli güç sınırını belirler mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Güç sınıfı da bilinmelidir."
      ],
      [
        "Sanal sonuç gerçek ölçüm müdür?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Hesaplanan ideal sonuçtur."
      ]
    ],
    "note": "Tahminini, hesabını ve deney sonucunun nedenini yaz."
  },
  {
    "key": "ohm",
    "id": "edu9-tee-6-4-1",
    "order": [
      6,
      4,
      1
    ],
    "orderText": "6.4.1",
    "title": "Ohm Kanunu",
    "pages": [
      206,
      206
    ],
    "goal": "Omik elemanda sabit koşullarda U=RI; U volt, R ohm, I amperdir. Gerilim artarsa aynı dirençte akım artar.",
    "bridge": "Breadboard üzerindeki bağlantıların neden farklı elektriksel sonuçlar verdiğini birlikte inceleyelim.",
    "sections": [
      [
        "Kavram",
        "Omik elemanda sabit koşullarda U=RI; U volt, R ohm, I amperdir. Gerilim artarsa aynı dirençte akım artar."
      ],
      [
        "Hesap ve yorum",
        "6 V ve 330 Ω için I=6/330≈18,182 mA, P≈0,109 W. Direnç iki kat olursa akım yarıya iner. LED gibi doğrusal olmayan elemanlarda sabit R yaklaşımı genel olarak geçerli değildir."
      ],
      [
        "Deney",
        "Düşük gerilimli sanal kaynak ve direnç seç. I-U grafiğinin eğimini ve güç sınırını incele. İdeal kaynak, sabit sıcaklık ve nominal direnç varsayılır."
      ],
      [
        "Sınırlar",
        "İdeal düşük gerilimli sanal hesap; gerçek parça gücü, sıcaklık, tolerans ve üretici sınırları ayrıca değerlendirilir."
      ]
    ],
    "cues": [
      "Omik elemanda sabit koşullarda U=RI; U volt, R ohm, I amperdir. Gerilim artarsa aynı dirençte akım artar.",
      "6 V ve 330 Ω için I=6/330≈18,182 mA, P≈0,109 W. Direnç iki kat olursa akım yarıya iner. LED gibi doğrusal olmayan elemanlarda sabit R yaklaşımı genel olarak geçerli değildir.",
      "Düşük gerilimli sanal kaynak ve direnç seç. I-U grafiğinin eğimini ve güç sınırını incele. İdeal kaynak, sabit sıcaklık ve nominal direnç varsayılır."
    ],
    "questions": [
      [
        "6 V / 330 Ω?",
        [
          "1,818 A",
          "18,182 mA"
        ],
        1,
        "6 V ve 330 Ω için I=6/330≈18,182 mA, P≈0,109 W. Direnç iki kat olursa akım yarıya iner. LED gibi doğrusal olmayan elemanlarda sabit R yaklaşımı genel olarak geçerli değildir."
      ],
      [
        "Direnç değeri tek başına güvenli güç sınırını belirler mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Güç sınıfı da bilinmelidir."
      ],
      [
        "Sanal sonuç gerçek ölçüm müdür?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Hesaplanan ideal sonuçtur."
      ]
    ],
    "note": "Tahminini, hesabını ve deney sonucunun nedenini yaz."
  },
  {
    "key": "kvl",
    "id": "edu9-tee-6-4-2-1",
    "order": [
      6,
      4,
      2,
      1
    ],
    "orderText": "6.4.2.1",
    "title": "Kirşof Gerilimler Kanunu",
    "pages": [
      206,
      206
    ],
    "goal": "Kapalı çevrede işaretli gerilimlerin toplamı sıfırdır. Seri dirençlerde aynı akım akar; toplam dirençler toplanır.",
    "bridge": "Breadboard üzerindeki bağlantıların neden farklı elektriksel sonuçlar verdiğini birlikte inceleyelim.",
    "sections": [
      [
        "Kavram",
        "Kapalı çevrede işaretli gerilimlerin toplamı sıfırdır. Seri dirençlerde aynı akım akar; toplam dirençler toplanır."
      ],
      [
        "Hesap ve yorum",
        "12 V, 220+330+470 Ω: Rtop=1020 Ω, I≈11,765 mA; gerilim düşümlerinin toplamı 12 V. Kitaptaki s208 yaklaşık 11 mA yerine hesaplanan daha hassas değer gösterilir."
      ],
      [
        "Deney",
        "Ortak breadboard bağlantı grupları üzerinde seri devreyi çöz. Düğüm gerilimleri, her elemanın düşümü ve güç kaybını karşılaştır."
      ],
      [
        "Sınırlar",
        "İdeal düşük gerilimli sanal hesap; gerçek parça gücü, sıcaklık, tolerans ve üretici sınırları ayrıca değerlendirilir."
      ]
    ],
    "cues": [
      "Kapalı çevrede işaretli gerilimlerin toplamı sıfırdır. Seri dirençlerde aynı akım akar; toplam dirençler toplanır.",
      "12 V, 220+330+470 Ω: Rtop=1020 Ω, I≈11,765 mA; gerilim düşümlerinin toplamı 12 V. Kitaptaki s208 yaklaşık 11 mA yerine hesaplanan daha hassas değer gösterilir.",
      "Ortak breadboard bağlantı grupları üzerinde seri devreyi çöz. Düğüm gerilimleri, her elemanın düşümü ve güç kaybını karşılaştır."
    ],
    "questions": [
      [
        "Seri iki direncin akımları?",
        [
          "Aynı",
          "Her zaman farklı"
        ],
        0,
        "12 V, 220+330+470 Ω: Rtop=1020 Ω, I≈11,765 mA; gerilim düşümlerinin toplamı 12 V. Kitaptaki s208 yaklaşık 11 mA yerine hesaplanan daha hassas değer gösterilir."
      ],
      [
        "Direnç değeri tek başına güvenli güç sınırını belirler mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Güç sınıfı da bilinmelidir."
      ],
      [
        "Sanal sonuç gerçek ölçüm müdür?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Hesaplanan ideal sonuçtur."
      ]
    ],
    "note": "Tahminini, hesabını ve deney sonucunun nedenini yaz."
  },
  {
    "key": "kcl",
    "id": "edu9-tee-6-4-2-2",
    "order": [
      6,
      4,
      2,
      2
    ],
    "orderText": "6.4.2.2",
    "title": "Kirşof Akımlar Kanunu",
    "pages": [
      207,
      209
    ],
    "goal": "Bir düğüme giren akımların işaretli toplamı çıkanlara eşittir. Paralel dallarda gerilim aynı, akım dirençlere göre bölünür.",
    "bridge": "Breadboard üzerindeki bağlantıların neden farklı elektriksel sonuçlar verdiğini birlikte inceleyelim.",
    "sections": [
      [
        "Kavram",
        "Bir düğüme giren akımların işaretli toplamı çıkanlara eşittir. Paralel dallarda gerilim aynı, akım dirençlere göre bölünür."
      ],
      [
        "Hesap ve yorum",
        "470 Ω ile 1 kΩ paralelde Reş≈319,728 Ω. Karışık 470+(330∥670) Ω devresinde Reş=691,1 Ω; 12 V için I≈17,364 mA. LED için (U−Vf)/I hesabı sabit Vf varsayımıdır; gerçek toleranslar ve güç sınırı ayrıca gerekir."
      ],
      [
        "Deney",
        "Seri, paralel ve karışık topolojiyi seç. Gerçek ideal DC düğüm denklemiyle akım, gerilim ve güç çözülür; dal kopuğunu değiştir. Kaynak kısa devreleri engellenir."
      ],
      [
        "Sınırlar",
        "İdeal düşük gerilimli sanal hesap; gerçek parça gücü, sıcaklık, tolerans ve üretici sınırları ayrıca değerlendirilir."
      ]
    ],
    "cues": [
      "Bir düğüme giren akımların işaretli toplamı çıkanlara eşittir. Paralel dallarda gerilim aynı, akım dirençlere göre bölünür.",
      "470 Ω ile 1 kΩ paralelde Reş≈319,728 Ω. Karışık 470+(330∥670) Ω devresinde Reş=691,1 Ω; 12 V için I≈17,364 mA. LED için (U−Vf)/I hesabı sabit Vf varsayımıdır; gerçek toleranslar ve güç sınırı ayrıca gerekir.",
      "Seri, paralel ve karışık topolojiyi seç. Gerçek ideal DC düğüm denklemiyle akım, gerilim ve güç çözülür; dal kopuğunu değiştir. Kaynak kısa devreleri engellenir."
    ],
    "questions": [
      [
        "470 Ω ve 1 kΩ paralel yaklaşık?",
        [
          "1470 Ω",
          "319,728 Ω"
        ],
        1,
        "470 Ω ile 1 kΩ paralelde Reş≈319,728 Ω. Karışık 470+(330∥670) Ω devresinde Reş=691,1 Ω; 12 V için I≈17,364 mA. LED için (U−Vf)/I hesabı sabit Vf varsayımıdır; gerçek toleranslar ve güç sınırı ayrıca gerekir."
      ],
      [
        "Direnç değeri tek başına güvenli güç sınırını belirler mi?",
        [
          "Hayır",
          "Evet"
        ],
        0,
        "Güç sınıfı da bilinmelidir."
      ],
      [
        "Sanal sonuç gerçek ölçüm müdür?",
        [
          "Evet",
          "Hayır"
        ],
        1,
        "Hesaplanan ideal sonuçtur."
      ]
    ],
    "note": "Tahminini, hesabını ve deney sonucunun nedenini yaz."
  }
];
