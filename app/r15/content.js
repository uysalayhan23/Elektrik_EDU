window.EDU_R15={
  "id": "edu9-tee-2-4",
  "title": "Lüksmetre Ölçümleri",
  "goals": [
    "Aydınlık düzeyi, ışık akısı, ışık şiddeti ve elektrik gücünü birbirinden ayırmak",
    "Lüksmetrenin sensör, işleme, gösterge ve besleme bölümlerini tanımak",
    "Birim, HOLD, ekran ışığı ve çarpanı doğru yorumlamak",
    "Beş mesafede kontrollü sanal ölçüm yapıp grafik oluşturmak",
    "Uzaklık, geliş açısı, gölge ve ortam ışığının sonuçlarını neden-sonuç ilişkisiyle açıklamak"
  ],
  "sections": [
    [
      "Önceki ölçümden ışığa",
      "Mikrometrede iki yüzey arasındaki mesafeyi milimetre cinsinden okuyorduk. Bir çalışma masasının ne kadar aydınlandığını ise cetvelle anlayamayız. Aynı lambanın altında masaya yaklaştığında daha aydınlık bir bölge görebilirsin. Bu kez ölçmek istediğimiz şey, yüzeyin birim alanına gelen ışık akısıdır. Lüksmetre bunu bir sayı olarak gösterir. Elektrik atölyesinde küçük bağlantı noktalarını, renkleri ve işaretleri görebilmek için aydınlatmanın uygun olması önemlidir; tek bir ölçüm çalışma ortamının bütün güvenlik şartlarını kanıtlamaz."
    ],
    [
      "Lümen, kandela, lüks, watt (ek öğretim)",
      "Lümen (lm) insan gözünün gündüz görme duyarlılığına göre ağırlıklandırılmış ışık akısının birimidir. Kandela (cd) belirli yöndeki ışık şiddetini, lüks (lx) yüzeye gelen ışık akısının alan başına değerini belirtir. Bir metrekareye düzgün dağılmış bir lümen, bir lüks eder. Örneğin 100 lm gerçekten 2 m² yüzeye düzgün geliyorsa E=100/2=50 lx. Watt elektrik gücüdür. Kitaptaki 10 W LED için ışık akısı ve yön dağılımı verilmediğinden 10 W'tan lüks hesaplanamaz. Kitap 'aydınlatma şiddeti' ifadesini kullanıyor; teknik olarak lüksmetrenin ölçtüğü aydınlık düzeyidir, kandela cinsinden ışık şiddeti değildir."
    ],
    [
      "Cihazın içinde ne oluyor?",
      "Dijital lüksmetrenin ışık girişinde bir difüzör bulunabilir: bu parça ışığı sensöre uygun biçimde dağıtır ve cihazın açısal yanıtına yardımcı olur. Fotoalgılayıcı ışığa bağlı elektriksel sinyal üretir. İşleme devresi bu sinyali yükseltip sayısallaştırır ve kalibrasyon ilişkisiyle ölçüm değerine dönüştürür. LCD ekranda sayıyı okuruz; pil ise devreye enerji sağlar. Analog tipte ibre bir ölçek üzerinde değer gösterir. Bu dersin büyütülmüş cihaz kesiti örnek bir fotoalgılayıcı ve devreyi temsil eder; gerçek cihazın devre şeması değildir. Sensörün dalga boyu ve açı yanıtı gerçek doğruluğu etkiler."
    ],
    [
      "Uzaklığın karesi neden var? (ek öğretim)",
      "Noktasal bir kaynağın belirli yönündeki ışık şiddeti I kandela, yüzeye olan uzaklık r metre ve geliş açısı θ (yüzey normaliyle ışık kaynağına doğru yön arasındaki açı) ise ideal doğrudan aydınlık E=I cosθ/r² lüks olur. Aynı ışık demeti uzaklık iki kat olduğunda yaklaşık dört kat alana yayılır; alan arttığı için birim alana düşen akı dörtte bire iner. Örneğin 40 cd, 0,2 m ve dik gelişte 40/0,04=1000 lx; 0,4 m'de 250 lx. Santimetreyi metreye çevirmeden kare almak büyük hata doğurur. Kitabın yakın masa lambası deneyinde gerçek LED geniş bir kaynak olabilir: özellikle 10 cm'de noktasal kaynak yaklaşımı geçerli olmayabilir. Bu simülasyon gerçek 10 W LED ölçümü değildir."
    ],
    [
      "Açı, gölge ve diğer ışıklar (ek öğretim)",
      "Sensör ışığa dönükse normali kaynak yönüyle aynı doğrultudadır ve θ=0°. Eğildiğinde aynı ışık daha büyük yüzeye yayılır; ideal kosinüs yanıtında 60° için cos60°=0,5. Dik gelişte 1000 lx olan doğrudan bileşen 60°'de 500 lx olur. Bir engel doğrudan yolu tamamen keserse bu bileşen sıfırlanır; çevreden gelen ışık hâlâ olabilir. Model E_toplam=E_ortam+E_doğrudan kullanır, gölge tam kesme, ortam ise sensör düzleminde sabit ek bileşendir. Gerçek odada yansıma, kısmi gölge ve açısal dağılım farklıdır. Lambaya dönük ölçümle yatay çalışma düzlemi ölçümünü karıştırma; ölçüm amacına göre sensör düzlemi seçilir."
    ],
    [
      "Ekranı doğru okumak",
      "Kitapta pil kontrolü, açma, LUX/FC, sabitlenmeyi bekleme, HOLD/BL ve ×10/×100 çarpanı anlatılır. fc (foot-candle) başka bir aydınlık birimidir: 1 fc yaklaşık 10,76391 lx. Ekranda 40,0 ×100 lx yazarsa 4000 lx okunur. Çarpan cihazın gösterge aralığına aittir, lambayı güçlendirmez. HOLD o andaki göstergeyi tutar, ışık değişimini durdurmaz. BL ekran arka ışığıdır, ölçülen ışığı değiştirmemelidir. Eğitim cihazının otomatik aralığı temsilîdir: 0–999,9 gösterge, ×1/10/100. Gerçek tuş işlevi ve aralık kılavuzdan doğrulanır."
    ],
    [
      "Kontrollü deney ve grafik",
      "Kitabın Uygulama 2.4'ünde 10 W LED masa lambası, dijital lüksmetre ve 3 m şerit metreyle 10,20,30,40,50 cm'de ölçüm yapılır. Diğer ışıklar azaltılır, lamba kararlı hale gelir, sensör gölgelenmeden ve aynı yönelimle ölçülür. Sanal kontrollü seride I=40 cd temsilî değerini kullanırız; açı 0°, ortam 0 lx, engel yok ve lamba kararlı. Bu koşullar sabitken sadece uzaklığı değiştiririz. Beş kaydı x ekseninde cm, y ekseninde lx olarak çizeriz. Eğri doğrusal değildir; 10'dan 20 cm'ye değişim ile 40'tan 50 cm'ye değişim aynı değildir. Kitap s.49 Tablo 2.4 başlığında mikrometre yazılmıştır; görev ve tablo sütunları lüksmetreye aittir. Kaynak grafiği boş, değerler gerçek ölçüm için ayrılmıştır."
    ],
    [
      "Ölçüm sınırları ve sonraki konu",
      "Dijital gösterge yuvarlaması ile fiziksel model değerini ayrı tutarız. Bir lüks değeri yeterlilik hükmü değildir; çalışma düzlemi, ölçüm noktaları ve ilgili standartlar gerekir. Gerçek deney öğretmen gözetiminde, sağlam ve güvenli cihazla yapılır; ışık kaynağına uzun süre doğrudan bakılmaz, sıcak parçalara dokunulmaz ve elektrik bağlantıları değiştirilmez. Sonraki takometre dersinde ışık sensörünün bir başka kullanımına, dönen yüzeyden gelen optik darbeleri sayarak hızı belirlemeye geçeceğiz. Lüksmetre aydınlık ölçer, takometre devir sayar."
    ]
  ],
  "cues": [
    [
      "bridge",
      "Yeni ölçülen büyüklük",
      "Mikrometrede milimetreleri okuyorduk. Masanın ne kadar aydınlandığını anlamak içinse ışığa duyarlı bir cihaz lazım. Bir lambayı yakına getirdiğinde aynı masanın daha aydınlık olduğunu fark edebilirsin. Lüksmetre bu farkı sayıya dönüştürüyor."
    ],
    [
      "units",
      "Lümen, kandela ve lüks",
      "Lümen ışık akısını anlatır, kandela belirli bir yöndeki ışık şiddetini. Lüks ise yüzeye ne kadar ışık akısı düştüğünü, alanı da hesaba katarak söyler. Watt elektrik gücüdür. On watt yazan iki lambanın aynı lüksü vermesi gerekmez."
    ],
    [
      "sensor",
      "Fotoalgılayıcının görevi",
      "Sensörün içine ışık ulaştığında fotoalgılayıcı bir elektriksel sinyal oluşturur. Cihaz bunu işler ve kalibrasyon ilişkisiyle ekrana taşır. Kesitte gördüğümüz devre bir öğretim modelidir. Gerçek sensörün renk ve açı duyarlılığı sonucu etkileyebilir."
    ],
    [
      "analog",
      "Analog ve dijital",
      "Analog cihazda ibre ölçek üzerinde hareket eder. Dijital olanı sayıyı doğrudan gösterir. İkisinde de asıl önemli olan sensöre gelen ışığın doğru koşullarda ölçülmesi. Sayı ekranda daha kolay okunuyor diye cihazın mutlaka daha doğru olduğunu söyleyemeyiz."
    ],
    [
      "power",
      "Pil ve lamba",
      "Ölçüme başlamadan önce lüksmetrenin pilini kontrol ediyoruz. Lamba ise kendi beslemesiyle çalışıyor. Modelde lambanın kararlı hale gelmesi kısa bir simülasyonla temsil ediliyor. Bu süre gerçek LED'in ısınma süresi değil."
    ],
    [
      "distance",
      "Uzaklık ve alan",
      "Bir ışık demetini iki kat uzağa taşıdığımızı düşün. İdeal noktasal kaynakta demetin kapladığı alan dört katına çıkar. Bu yüzden dik gelen ışığın aydınlık düzeyi dörtte bire düşer. Gerçek masa lambası özellikle yakından bakıldığında bu ideale uymayabilir."
    ],
    [
      "angle",
      "Açı neden değiştiriyor?",
      "Sensör ışığa tam dönükken en büyük doğrudan bileşeni alıyor. Sensörü eğdiğimizde ışık daha büyük bir alana yayılmış oluyor. Altmış derece eğimde ideal kosinüs yarıya düşer. Ölçtüğümüz yüzeyi temsil edecek yönü seçmeliyiz."
    ],
    [
      "shadow",
      "Gölge ve ortam",
      "Elimiz ışığın önüne gelirse sensöre doğrudan gelen ışığı engelleyebilir. Ama başka lambalardan veya duvarlardan ışık gelebilir. Modelde engel doğrudan yolu tamamen kesiyor; ortam bileşeni ayrı. Gerçek gölge kısmi de olabilir."
    ],
    [
      "unit",
      "Birim ve çarpan",
      "Cihazı lüks biriminde tutuyoruz. Ekrandaki çarpanı unutursak sonuç on ya da yüz kat hatalı olabilir. Mesela kırk çarpı yüz, dört bin lüks demektir. Foot-candle başka bir birim; bir foot-candle yaklaşık on virgül yetmiş altı lükstür."
    ],
    [
      "hold",
      "HOLD ve ekran ışığı",
      "HOLD düğmesine bastığında cihaz o anki sayıyı saklar. Lambayı uzaklaştırırsan gerçek aydınlık değişir, ama ekrandaki saklanan sayı aynı kalır. Yeni ölçümde HOLD'u bırakmak önemli. Ekran ışığı ise sadece sayıyı daha kolay görmemize yardım eder."
    ],
    [
      "practice",
      "Kontrollü deney",
      "Kitap beş mesafe seçmiş: on, yirmi, otuz, kırk ve elli santimetre. Karşılaştırma yapabilmek için lambanın şiddetini, ortam ışığını ve sensör açısını değiştirmiyoruz. Yalnızca mesafeyi değiştirip değer kararlı olduğunda kaydediyoruz."
    ],
    [
      "graph",
      "Grafiği yorumlamak",
      "On santimetredeki değerle yirmi santimetredeki değere bak. Mesafe iki katına çıktığında modelde doğrudan aydınlık dörtte bire iniyor. Grafiğin başında düşüş daha hızlı. Noktaları düz bir eğilim gibi yorumlamak yerine ışığın uzaklığın karesiyle ilişkisini hatırlayalım."
    ],
    [
      "limits",
      "Gerçek oda ile model",
      "Kitabın lambası on watt. Bizim kırk kandela değerimiz temsilî bir seçim. Gerçek lambanın ışık dağılımı, duvar yansımaları ve sensörün özellikleri ölçümü değiştirir. Bu yüzden simülasyonun sayıları gerçek atölyenin aydınlatma raporu değil."
    ],
    [
      "next",
      "Sonraki ölçüm",
      "Lüksmetre ışığa bağlı elektriksel sinyali bir aydınlık değerine dönüştürdü. Takometrede ise ışık algılayıcı dönen bir parçadan gelen darbeleri algılayabilir. Bir sonraki derste darbelerin sayısından dönme hızını bulmayı öğreneceğiz."
    ]
  ],
  "steps": [
    "Güvenli ortamı hazırla",
    "Pil ve cihaz sağlamlığını kontrol et",
    "Cihazı aç, lx birimini seç",
    "Dış ışıkları sabitle",
    "Lambayı aç ve kararlı olmasını bekle",
    "Sensörü aynı doğrultuda, gölgesiz yerleştir",
    "10 cm ölçümünü kaydet",
    "20, 30, 40 ve 50 cm ölçümlerini tekrarla",
    "Cihaz ve lambayı kapat",
    "Mesafe-aydınlık grafiğini oluştur",
    "Ortamı temiz ve düzenli bırak"
  ],
  "questions": [
    [
      "Lüksmetre ne ölçer?",
      [
        "Aydınlık düzeyi",
        "Elektrik gücü",
        "Devir"
      ],
      0,
      "Lüks, yüzeye gelen ışık akısının alan başına değeridir."
    ],
    [
      "1 lx hangi birime eşittir?",
      [
        "1 W/m²",
        "1 lm/m²",
        "1 cd/m²"
      ],
      1,
      "Lüks birim alan başına gelen lümendir."
    ],
    [
      "Kandela neyi belirtir?",
      [
        "Gerilim",
        "Toplam elektrik gücü",
        "Belirli yöndeki ışık şiddeti"
      ],
      2,
      "Kandela ışık şiddetinin birimidir."
    ],
    [
      "10 W LED'den tek başına lx bulunur mu?",
      [
        "Hayır",
        "Evet, 10 lx",
        "Evet, 1000 lx"
      ],
      0,
      "Optik dağılım, uzaklık ve geometri bilinmelidir."
    ],
    [
      "40 cd, 0,2 m, dik geliş?",
      [
        "200 lx",
        "1000 lx",
        "40 lx"
      ],
      1,
      "40/0,2²=1000 lx."
    ],
    [
      "Mesafe iki kat olursa ideal doğrudan E?",
      [
        "İki kat",
        "Yarı",
        "Dörtte bir"
      ],
      2,
      "Uzaklığın karesi dört katına çıkar."
    ],
    [
      "60° gelişte ideal cos etkisi?",
      [
        "Yarı",
        "Sıfır",
        "İki kat"
      ],
      0,
      "cos60°=0,5."
    ],
    [
      "Tam gölgede ortam ışığı?",
      [
        "Mutlaka sıfır",
        "Kalabilir",
        "İki kat olur"
      ],
      1,
      "Doğrudan ve ortam bileşeni ayrıdır."
    ],
    [
      "40,0 ×100 lx ne demektir?",
      [
        "40 lx",
        "400 lx",
        "4000 lx"
      ],
      2,
      "Gösterge çarpanı uygulanır."
    ],
    [
      "HOLD ne yapar?",
      [
        "Göstergeyi tutar",
        "Lambayı kapatır",
        "Işığı sabitler"
      ],
      0,
      "Fiziksel aydınlık değişmeye devam edebilir."
    ],
    [
      "1 fc yaklaşık kaç lx?",
      [
        "1",
        "10,76",
        "100"
      ],
      1,
      "1 fc≈10,76391 lx."
    ],
    [
      "BL neyi değiştirir?",
      [
        "Işık şiddetini",
        "Sensör mesafesini",
        "Ekran arka ışığını"
      ],
      2,
      "Modelde aydınlık hesabına etki etmez."
    ],
    [
      "Fotoalgılayıcı ne yapar?",
      [
        "Işığı elektriksel sinyale çevirir",
        "Sıcaklığı doğrudan ölçer",
        "Devir miline temas eder"
      ],
      0,
      "Sinyal işlenerek göstergeye dönüştürülür."
    ],
    [
      "Kontrollü mesafe deneyinde ne değişmeli?",
      [
        "Açı ve lamba birlikte",
        "Yalnız uzaklık",
        "Her şey"
      ],
      1,
      "Diğer koşullar sabitlenir."
    ],
    [
      "10 cm'de gerçek LED mutlaka noktasal mı?",
      [
        "Evet",
        "Gücü 10 W ise evet",
        "Hayır"
      ],
      2,
      "Kaynak boyutu ve uzaklık yaklaşımı belirler."
    ],
    [
      "Bir lüks sonucu atölyenin uygunluğunu kanıtlar mı?",
      [
        "Hayır, koşullar ve standart gerekir",
        "Evet",
        "HOLD açıksa evet"
      ],
      0,
      "Tek ölçüm tüm çalışma alanını temsil etmez."
    ]
  ],
  "sources": [
    [
      "CIE photometric distance law",
      "https://cie.co.at/eilvterm/17-25-104"
    ],
    [
      "NIST lux",
      "https://www.nist.gov/glossary-term/26871"
    ],
    [
      "NIST SI conversion",
      "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9"
    ]
  ]
};
