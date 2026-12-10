window.EDU_R19={
  "id": "edu9-tee-2-7",
  "title": "Termometre Ölçümleri",
  "goals": [
    "Isı ve sıcaklığı ayırmak, °C/°F/K dönüşümlerini yapmak",
    "Beş termometre türünün ölçme prensibini tanımak",
    "NTC termistörün direnç ve ısıl tepki ilişkisini açıklamak",
    "IR görüş alanı, emissivite ve yansıma hatasını deneyle incelemek",
    "Uygulama 2.5 kapsamında üç fiziksel büyüklüğü ayrı kaydetmek ve güvenli yorumlamak"
  ],
  "sections": [
    [
      "Sıcaklık neden ölçülür?",
      "Takometreyle dönüş hızını, desibelmetreyle ses basınç düzeyini ölçtük. Motorun gövdesi ne kadar sıcak, bunu bu iki cihazdan öğrenemeyiz. Sıcaklık bir sistemin ısıl durumunu anlatır; ısı ise sıcaklık farkından dolayı aktarılan enerjidir ve joule ile ifade edilir. Aynı sıcaklıktaki büyük ve küçük parçanın toplam iç enerjisi aynı olmak zorunda değildir. Bakımda gövde sıcaklığı bir ipucudur; sargının iç sıcaklığı veya motorun sağlamlığı doğrudan bu tek sayıdan anlaşılmaz."
    ],
    [
      "Üç sıcaklık ölçeği",
      "Celsius günlük ve teknik ölçümlerde yaygındır. Kelvin mutlak sıcaklık ölçeğidir, derece işareti kullanılmaz; Fahrenheit başka bir ölçek. T_K=T_C+273,15 ve T_F=1,8T_C+32. Örneğin 25 °C=298,15 K=77 °F. Bir sıcaklık farkı 10 °C ise fark 10 K veya 18 °F olur; fark için 32 eklenmez. Radyasyon hesabı gibi mutlak sıcaklık isteyen bağıntılarda Kelvin kullanılır."
    ],
    [
      "Kitaptaki beş tür (açıklayıcı ek öğretim)",
      "Sıvılı termometrede sıvının genleşmesi, gazlı tipte örneğin sabit hacimde gaz basıncının değişmesi, bimetalde iki metalin farklı genleşmesiyle eğilme kullanılır. Dijital bir cihaz termistör gibi elektriksel sensörün sinyalini işler; kızılötesi cihaz ise yüzeyden gelen ısıl ışınımı algılar. Dijital, ekran ve işleme biçimidir; IR de dijital olabilir. Kitap Görsel 2.19'da kızılötesi sensör, lazer çıkışı, LCD, ayar tuşları, tetik, kabza ve pil bölmesini gösteriyor. Temaslı sensör ve IR aynı ölçüm mekanizması değildir."
    ],
    [
      "NTC termistör ve gecikme (ek öğretim)",
      "Bir NTC'nin direnci ısındıkça azalır. Modelde R25=10 kΩ ve B=3950 K seçtik; bunlar örnek parametre, gerçek parça kataloğu değildir. R(T)=R25 exp[B(1/T−1/298,15)], T Kelvin. 25 °C'de 10 kΩ, daha sıcak olduğunda daha küçük direnç. 3,3 V ile 10 kΩ üst direnç ve NTC alt dirençli ideal bölücüde V=3,3 R/(10000+R). Sensörün sıcaklığı yüzeye temas eder etmez eşit olmaz: T_s(t)=T_y+(T_ilk−T_y)e^(−t/τ). τ=3 s öğretim varsayımıdır; gerçek temas basıncı, termal direnç, ortam ve öz ısınma sonucu değiştirir. Sanal temas hazırlığı güvenli, enerjisiz numunede yapılır."
    ],
    [
      "Kızılötesi ölçüm ve hedefleme",
      "IR termometrenin optiği gelen kızılötesi enerjiyi algılayıcıya yönlendirir. Tetik ölçüm başlatır; lazer yalnız hedef işaretidir, sıcaklığı lazer ölçmez. Cihazın gördüğü alan tek nokta değildir. İdeal D:S=12:1 örneğinde 30 cm'de nominal çap 2,5 cm, 60 cm'de 5 cm. Gerçek optik enerji dağılımı keskin sınırlı daire değildir; üretici kılavuzu hedefi spot çapından daha büyük tutmayı isteyebilir. Sanal model merkezde eş eksenli daireler ve düzgün alan ağırlığı kullanır."
    ],
    [
      "Emissivite ve yansıma (ek öğretim)",
      "Emissivite (yayma katsayısı ε), yüzeyin aynı sıcaklıktaki kara cisme göre ısıl ışınım yayma etkinliğidir. Opak gri yüzey için basitleştirilmiş toplam ışınım modeli L/σ=εT⁴+(1−ε)T_ref⁴ kullanılır; tüm sıcaklıklar K. Hedef küçükse spotun geri kalanı farklı sıcaklıktaki arka planı görür. Cihaz seçili ε_ayar ile gelen ışınımdan ters hesap yapar. Örneğin 80 °C yüzey ve 20 °C yansıyan çevrede ε düşükse, yanlış yüksek ε ayarı genellikle daha düşük sıcaklık gösterir. Çevre daha sıcaksa yön tersine dönebilir. Bu geniş bant gri cisim örneği gerçek IR sensörün spektral kalibrasyonu değildir."
    ],
    [
      "Kitabın yedi ölçüm adımı",
      "Pil ve açılış, birim ayarı, hedefleme, sensör yönü, uygun mesafe, tetik, LCD okuma ve kayıt. Sanal deneyde cihaz kontrolü, güvenli hedef doğrulaması ve ölçüm türü ayrı kapılardır. IR ölçümünde spot/hedef boyutu ve emissivite uyumu tanı için değerlendirilir; hatalı örnek kaydı gerçek uygunluk sayılmaz. Gerçekte sıcak veya hareketli parçalara dokunulmaz, lazer göze yöneltilmez, elektriksel bağlantıya müdahale edilmez. Cihaz kılavuzu ve yetkili prosedür esas alınır."
    ],
    [
      "Uygulama 2.5 — üç büyüklük, tek motor",
      "Kitap s.53–55 asenkron motorun devir, ses düzeyi ve sıcaklık ölçümünü 40 dakikada birleştiriyor. Malzemeler deney seti, 230 V AC kaynak, üç dijital ölçer ve reflektör bant. Bu ders gerçek şebeke bağlantısı yaptırmaz. R16'nın ideal darbe modelinden 1200 RPM, R18'in 1 m sabit tek ton modelinden yaklaşık 60 dBA, yeni IR modelinden 60 °C temsilî gövde örneği alınır. Kitaptaki yaklaşık 1 m ses ve 30 cm sıcaklık mesafesi sanal referanstır; gerçek cihaz/güvenlik kılavuzunun yerine geçmez. Önce sanal İSG/pil/izolasyon ve hazırlık; ardından devir, ses, sıcaklık, durdurma ve izolasyon, sanal söküm ve düzen. Tablo 2.5'in başlıkları önceki lüksmetre tablosundan kalmış görünüyor; üç gerçek büyüklüğe uyarlanır. Sayısal sonuç kitabın ölçümü değildir."
    ],
    [
      "Sonuçları yorumlama ve sonraki konu",
      "Reflektörün konumu ve doğru darbe/tur ayarı sayımı etkiler. Ses düzeyi yorumunda süre, frekans ağırlığı, kalibrasyon ve geçerli İSG kuralları gerekir. Aşırı sıcaklık izolasyon ömrünü ve mekanik parçaları etkileyebilir; üreticinin sınırları, yük ve ortam bilinmeden 60 °C için uygun veya uygunsuz denemez. Üç büyüklük ayrı birimlerdir, birbirine çevrilmez. Kitapta QR analitik puanlama anahtarı var; edinilmedi, gerçek not hesaplanmıyor. Sonraki s.56–57 öğrenme birimi ölçme ve değerlendirmesidir."
    ]
  ],
  "cues": [
    [
      "bridge",
      "Motorun ısıl durumu",
      "Motorun devrini ve sesini ölçtük. Şimdi gövdesinin sıcaklığına bakıyoruz. Aynı hızda dönen iki motorun sıcaklığı farklı olabilir; bu yüzden üçünü ayrı ayrı ölçmek anlamlı."
    ],
    [
      "heat",
      "Isı ile sıcaklık",
      "Sıcaklık parçanın ısıl durumunu anlatır. Isıysa sıcaklık farkından dolayı aktarılan enerjidir. Büyük bir metal parça ile küçük bir parça aynı sıcaklıkta olsa bile iç enerjileri aynı olmayabilir."
    ],
    [
      "units",
      "Ölçekler",
      "Yirmi beş derece Selsiyus, iki yüz doksan sekiz virgül on beş kelvin, yetmiş yedi derece Fahrenheit eder. Üçü aynı sıcaklığı farklı ölçekle anlatır."
    ],
    [
      "types",
      "Farklı termometreler",
      "Sıvı genleşebilir, gazın basıncı değişebilir, iki metal birlikte eğilebilir. Bunların hepsi sıcaklığa tepki veren fiziksel olaylar. Elektronik cihazlarda bu değişim bir elektrik sinyali olarak da okunabilir."
    ],
    [
      "ntc",
      "Termistör",
      "NTC ısındığında direnci azalıyor. Direnç değişimini bir gerilim bölücüyle okuyabiliriz. Grafikteki eğri düz değil; sıcaklıkla direnç arasında üstel bir ilişki var."
    ],
    [
      "lag",
      "Sensörün bekleme süresi",
      "Termistör sıcak yüzeye temas ettiğinde kendi sıcaklığı hemen değişmez. Bir süre sonra yüzeye yaklaşır. Bu nedenle erken okuma ile kararlı okuma farklı olabilir."
    ],
    [
      "ir",
      "IR sensör",
      "Kızılötesi cihaz yüzeyden gelen ışınımı algılıyor. Lazer sadece hedeflemeye yardım eder. Lazer noktası ölçülen alanın tamamı değildir."
    ],
    [
      "spot",
      "Ölçüm alanı",
      "Cihazı uzaklaştırdıkça gördüğü alan büyür. Küçük parçayı ölçüyorsak arka plan da sonuca karışabilir. Otuz santimetre her cihaz için doğru uzaklık demek değil."
    ],
    [
      "eps",
      "Yayma katsayısı",
      "Parlak bir metal ve mat bir yüzey aynı sıcaklıkta farklı miktarda ışınım yayabilir. Yansıyan çevre de sensöre ulaşabilir. Cihaz ayarı yüzeye uymadığında ekrandaki sayı şaşırtabilir."
    ],
    [
      "trigger",
      "Cihazla ölçüm",
      "Pil ve birimi kontrol ettikten sonra ölçüm konumunu doğruluyoruz. Sanal tetik ile sonuç ekrana geliyor. Gerçekte sıcak, hareketli ve enerjili parçalara müdahale etmiyoruz."
    ],
    [
      "rpm",
      "Birinci kayıt",
      "Kitaptaki birleşik uygulamada önce devir ölçümü var. Reflektör ve doğru darbe ayarı, motor hızının doğru ölçeklenmesini sağlıyor."
    ],
    [
      "sound",
      "İkinci kayıt",
      "Sesi yaklaşık bir metre uzaklıkta, aynı ölçüm koşullarıyla karşılaştırıyoruz. Ses düzeyi tek başına çalışma ortamının güvenli olduğunu kanıtlamıyor."
    ],
    [
      "temp",
      "Üçüncü kayıt",
      "Termometrede motorun gövde yüzeyini hedefliyoruz. Gövde sıcaklığı sargının iç sıcaklığı değildir. Mesafe ve yayma katsayısı ölçümün yorumunu etkiler."
    ],
    [
      "finish",
      "Üç sonucu birlikte düşün",
      "Motorun hızını, sesini ve sıcaklığını artık ayrı ayrı yorumlayabiliyoruz. Deneyin güvenli kapanışı da ölçüm kadar önemli. Bir sonraki bölümde bu ölçü aletlerini birlikte değerlendireceğiz."
    ]
  ],
  "questions": [
    [
      "Sıcaklık ve ısı aynı mı?",
      [
        "Hayır, ısı enerji aktarımıdır",
        "Evet",
        "İkisi de joule"
      ],
      0,
      "Sıcaklık ısıl durumu, ısı aktarılan enerjiyi ifade eder."
    ],
    [
      "25 °C kaç K?",
      [
        "25",
        "298,15",
        "77"
      ],
      1,
      "25+273,15."
    ],
    [
      "25 °C kaç °F?",
      [
        "298",
        "45",
        "77"
      ],
      2,
      "25×1,8+32."
    ],
    [
      "NTC ısındığında direnç?",
      [
        "Azalır",
        "Artar",
        "Sabit"
      ],
      0,
      "Negatif sıcaklık katsayısı."
    ],
    [
      "NTC modelinde T birimi?",
      [
        "°F",
        "K",
        "RPM"
      ],
      1,
      "Beta bağıntısında mutlak sıcaklık."
    ],
    [
      "Temaslı sensör ilk anda?",
      [
        "Kesin yüzey sıcaklığında",
        "Sıfır kelvin",
        "Isıl gecikme gösterebilir"
      ],
      2,
      "Isı aktarımı zaman alır."
    ],
    [
      "IR cihaz ne ölçer?",
      [
        "Yüzey ışınımından sıcaklığı tahmin eder",
        "Sargı içini doğrudan",
        "Motor devrini"
      ],
      0,
      "IR yüzeyi görür."
    ],
    [
      "Lazerin görevi?",
      [
        "Sıcaklık algılamak",
        "Hedef işaretlemek",
        "Yüzeyi ısıtmak"
      ],
      1,
      "IR sensör ayrı bileşendir."
    ],
    [
      "D:S 12:1, D=30 cm spot?",
      [
        "30 cm",
        "12 cm",
        "2,5 cm"
      ],
      2,
      "30/12."
    ],
    [
      "Spot hedefi aşarsa?",
      [
        "Arka plan karışabilir",
        "Hata kesin sıfır",
        "Lazer genişler ve ölçer"
      ],
      0,
      "Görüş alanındaki başka yüzeyler de etkiler."
    ],
    [
      "Emissivite neyi belirtir?",
      [
        "Motor hızı",
        "Yüzeyin ışınım yayma özelliği",
        "Pil kapasitesi"
      ],
      1,
      "Kara cisme göre yayma etkinliği."
    ],
    [
      "Yanlış ε ayarı?",
      [
        "Hiç etkilemez",
        "Her zaman aynı fark",
        "Sıcaklık hatası oluşturabilir"
      ],
      2,
      "Yansıma ve yüzey koşulları önemlidir."
    ],
    [
      "Bimetal prensibi?",
      [
        "Farklı genleşme",
        "Işık darbesi",
        "Ses basıncı"
      ],
      0,
      "İki metalin farklı genleşmesi eğilme oluşturur."
    ],
    [
      "1200 RPM ile 60 °C dönüştürülebilir mi?",
      [
        "Evet",
        "Hayır, farklı büyüklükler",
        "Sadece motor için"
      ],
      1,
      "Dönme hızı ve sıcaklık ayrı ölçülür."
    ],
    [
      "Gövde sıcaklığı neyi kanıtlamaz?",
      [
        "Yüzeydeki ölçümü",
        "Cihazın gösterdiğini",
        "Sargı iç sıcaklığı ve güvenliği tek başına"
      ],
      2,
      "İç sıcaklık farklı olabilir."
    ],
    [
      "Gerçek 230 V deneyinde?",
      [
        "Yetkili güvenli prosedür; burada yalnız sanal",
        "Bağlantıyı öğrenci kendi kurar",
        "Koruyucu kaldırılır"
      ],
      0,
      "Sanal deney gerçek çalışma yetkisi vermez."
    ],
    [
      "Ses düzeyi değerlendirmesinde?",
      [
        "Sadece bir sayı",
        "Süre, yöntem ve geçerli sınırlar",
        "Sadece RPM"
      ],
      1,
      "Tek ölçüm yeterli değildir."
    ],
    [
      "Reflektör ne zaman sökülür?",
      [
        "Motor çalışırken",
        "Lazer açıkken",
        "Güvenli duruş ve izolasyon sonrası"
      ],
      2,
      "Dönen parçaya müdahale yok."
    ]
  ],
  "sources": [
    [
      "NTC beta yaklaşımı — Murata",
      "https://www.murata.com/en-global/products/thermistor/library/basic/fundamentals"
    ],
    [
      "IR ölçüm, emissivite ve D:S — Fluke",
      "https://www.fluke.com/en-us/learn/blog/temperature-calibration/infrared-temperature-calibration-101"
    ]
  ],
  "steps": [
    "Sanal İSG ve cihaz pil kontrolü",
    "Duruş ve izolasyonda reflektör hazırlığı",
    "Devir ölçümü ve kayıt (R16)",
    "1 m ses ölçümü ve kayıt (R18)",
    "30 cm yüzey sıcaklığı ölçümü ve kayıt (R19)",
    "Motoru durdur, izolasyonu doğrula",
    "Reflektörü güvenli çıkar, cihazları kapat ve ortamı düzenle"
  ]
};
