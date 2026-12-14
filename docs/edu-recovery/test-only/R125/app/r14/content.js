window.EDU_R14={
  "id": "edu9-tee-2-3-2",
  "title": "Mikrometreyle Çap Ölçümleri",
  "goals": [
    "0,01 mm çözünürlüğün vida ve tamburdan nasıl oluştuğunu açıklamak",
    "Kovanın tam ve yarım milimetre çizgileriyle tamburu doğru okumak",
    "Temas, sıfır kontrolü ve kilitlemenin ölçümdeki rolünü açıklamak",
    "Üç telin kaplamalı ve çıplak çapını ölçüp karşılaştırmak",
    "İdeal eş merkezli kaplama için radyal kalınlığı hesaplamak ve sınırlarını açıklamak"
  ],
  "sections": [
    [
      "Önceki dersten ölçüme geçiş",
      "Kumpasta çeneyi bir cetvel boyunca kaydırmış, sonra verniyer çizgilerinin çakışmasından küçük aralıkları okumuştuk. Mikrometrede aynı ihtiyacı farklı bir mekanizma karşılar: vida dönmeyi doğrusal harekete dönüştürür. R13'te gördüğümüz örs sabit, mil hareketlidir. Bu derste artık mekanizmayı tanımakla yetinmeyip iki yüzey arasındaki açıklığı bir ölçüm sonucuna dönüştüreceğiz. Bir bobin telinin çapı küçük olduğu için yarım milimetreyi atlamak çok büyük bir bağıl hataya neden olabilir."
    ],
    [
      "Sezgisel başlangıç — telin iki farklı çapı",
      "Bakır telin dışındaki emaye, iletkenleri birbirinden elektriksel olarak ayıran ince yalıtım tabakasıdır. Bir bobinde teller birbirine değebilir; yalıtım sağlam olduğu sürece bu temas doğrudan bakır teması değildir. Mikrometre emayeli telde en dış yüzeyler arasındaki boyutu görür. Emaye kaldırıldığında ise bakırın dış yüzeyleri arasını ölçer. Bu iki sonuç farklı sorulara yanıt verir: birincisi sarımın kapladığı alanı, ikincisi iletkenin kesitini anlamamıza yardım eder. Gerçek yalıtım dayanımı yalnız kalınlıktan çıkarılamaz."
    ],
    [
      "Ölçek nereden geliyor?",
      "Vida adımı bir tam dönüşte milin aldığı yoldur. Kitaptaki örnekte p=0,5 mm/tur, tamburda N=50 eşit aralık vardır. Bir aralık için q=p/N=0,5/50=0,01 mm. Örneğin 7 aralık, 7×0,01=0,07 mm ilerlemeye karşılık gelir. Kovan, tamamlanmış yarım milimetrelik hareketleri; tambur ise son yarım milimetrenin içindeki kalan hareketi gösterir. Çözünürlük en küçük gösterge adımıdır, doğruluk garantisi değildir."
    ],
    [
      "Okuma sırası — yarım milimetre neden önemli?",
      "Tamburun sol kenarına kadar görülen son tam mm çizgisini bul. Ardından onu izleyen 0,5 mm çizgisinin açıkta olup olmadığını kontrol et. Kovan değeri K=m+h×0,5 mm; m tam milimetre sayısı, h yarım çizgi görünüyorsa 1, aksi halde 0. Yatay referansla hizalanan tambur çizgisi k, 0 ile 49 arasında bir tam sayıdır. Gösterge R=K+k×0,01 mm. Üst çizginin 9 mm ve alt çizginin 9,5 mm açıkta olduğu bir durumda kovan 9 değil 9,5 mm'dir. Tambur 49'dan 0'a geçtiğinde yeni yarım milimetre çizgisi açılır; 50 diye ayrı bir tambur çizgisi okunmaz."
    ],
    [
      "Kitap örneği 1 — 0,56 mm",
      "s.43 Görsel 2.10–2.11: K=0,50 mm. Referans çizgisi tamburun 6. çizgisindedir. 6×0,01=0,06 mm; 0,50+0,06=0,56 mm. Metinde ayrıca 8. çizgi ifadesi vardır; bu çözüm ve görselle tutarsızdır. 8 olsaydı 0,58 mm çıkardı. Öğretim örneğinde görsel ve hesapla uyumlu 6 kullanılır."
    ],
    [
      "Kitap örneği 2 — 9,57 mm",
      "s.44 Görsel 2.12: 9 mm ve yarım çizgi açıktır. K=9+0,5=9,50 mm. Tambur 7: 7×0,01=0,07 mm. R=9,50+0,07=9,57 mm. Yarım çizgiyi atlarsan 9,07 mm; tamburu 0,7 sanarsan 10,2 mm gibi yanlış sonuç çıkar. Birimleri aynı tutmak ve k'yı 0,01 ile çarpmak bu iki hatayı önler."
    ],
    [
      "Güvenilir ölçümün nedenleri",
      "Kir, iki yüzey arasında ekstra kalınlık gibi davranabilir; tel eğik veya kenarda durursa uygun temas geometrisi bozulabilir. Önce temiz ve kapalı yüzeylerde sıfır kontrolü yapılır. Enerjisiz, sabit numune ortada ve ölçüm eksenine dik tutulur. Cırcır aşırı sıkmayı sınırlamaya yardım eder; ince telin ezilmesi ölçülen çapı değiştirebilir. Kitap dokuz ölçüm adımı verir; uygulamada temas sonrası cırcır ve gerekiyorsa kilit kullanılır. Model kuvveti, sıcaklığı, kirin kalınlığını veya gerçek hizalama hatasını hesaplamaz; bu koşullar ayrı geçerlilik kontrolleridir. Pozitif sıfır sapması +0,02 mm ise gösterge 0,58 mm için ideal düzeltme 0,56 mm'dir. Sıfır düzeltmesi tek başına kalibrasyon değildir; gerçek cihaz hatası için yetkili kontrol gerekir."
    ],
    [
      "Emaye kalınlığı — neden ikiye bölüyoruz? (ek öğretim)",
      "Tel kesitini iki eş merkezli daire olarak düşün. Çıplak çap d, emayeli dış çap D ve bir yandaki radyal kaplama kalınlığı t olsun (hepsi mm). Ölçüm doğrusu soldaki kaplama, bakır çapı ve sağdaki kaplamadan geçer: D=t+d+t=d+2t. Bu yüzden t=(D−d)/2. Örneğin D=0,56 ve d=0,50 mm ise fark 0,06 mm, bir yandaki kalınlık 0,03 mm=30 µm. 1 mm=1000 µm. Bu ilişki dairesel, eş merkezli ve tekdüze kaplama, değişmemiş bakır çapı varsayar. D−d negatifse negatif fiziksel kalınlık diye yorumlama; kayıt, ölçüm ve numune durumunu incele. İki çap 0,01 mm adımla okunuyorsa türetilen kalınlıktaki 0,005 mm adımı gerçek doğruluk kanıtı değildir."
    ],
    [
      "Mesleki bağlantı ve sonraki konu",
      "Ek öğretim: bakır kesit alanı A=πd²/4 (mm²) bağıntısında d çıplak çap olmalıdır; kaplamalı çapı kullanmak bakır alanını olduğundan büyük hesaplatır. Bu ayrım ileride iletken kesiti ve direnç konularında işimize yarayacak. Şimdiye dek uzunluk ölçtük; sonraki lüksmetre dersinde aydınlık düzeyi gibi farklı bir büyüklüğü, sensörle ve uygun birimle ölçeceğiz. Ölçülen büyüklüğü doğru tanımlamak her iki durumda da ortak ilkedir."
    ]
  ],
  "cues": [
    [
      "bridge",
      "Kumpastan mikrometreye",
      "Kumpasta iki ölçeğin birbirine göre kaydığını görmüştük. Mikrometrede ise hareketi bir vida sağlıyor. Önceki dersteki örsü ve hareketli mili hatırlarsan bu derste neden açıklığı okuyacağımız daha anlaşılır olacak. Bir bobin telinde küçük bir fark bile önemli olabilir. Bugün bu farkı nasıl okuyacağımızı öğreneceğiz."
    ],
    [
      "enamel",
      "Bakır ve emaye",
      "Bir bobin telini kesitinden hayal et. Ortada bakır, dışarıda onu saran ince bir yalıtım tabakası var. Mikrometre ilk ölçümde her ikisini birlikte görüyor. Yalıtım kaldırılmış örnekteyse bakırın çapını görüyor. Bu yüzden iki farklı çapın da ne işe yaradığını bilmemiz gerekiyor."
    ],
    [
      "pitch",
      "Bir bölmenin anlamı",
      "Bir tam tur yarım milimetre hareket demek. Fakat biz tam bir tur çevirmek zorunda değiliz. Tamburun çevresinde elli eşit bölüm olduğuna göre yarım milimetreyi elliye bölebiliriz. Bir bölüm yüzde bir milimetre ediyor. Bu cihazın okuma adımı; gerçek doğruluğunu ayrıca değerlendirmeliyiz."
    ],
    [
      "half",
      "Yarım çizgiyi fark etmek",
      "Kovan üzerindeki tam milimetre çizgilerinin arasına yarım milimetre çizgileri yerleştirilmiş. Tamburun kenarına bakarken yalnız üstteki tam sayıyı okumak yetmiyor. Alt çizgi de açıksa yarım milimetreyi eklemeliyiz. Onu unutmak ince bir tel ölçümünde büyük fark yaratır."
    ],
    [
      "ex1",
      "İlk kitap örneği",
      "Örnekte yarım milimetre çizgisi görünür durumda ve tamburun altıncı çizgisi referansa denk geliyor. Altı çarpı yüzde bir, sıfır virgül sıfır altı eder. Yarım milimetreyle topladığımızda sıfır virgül elli altı milimetre buluyoruz. Kitapta sekizinci çizgi de yazılmış, fakat görsel ve verilen çözüm altıncı çizgiyle uyumlu."
    ],
    [
      "ex2",
      "İkinci kitap örneği",
      "Bu kez kovan üzerinde dokuz tam milimetre var. Yarım çizgi de görünmüş, o halde dokuz virgül elli. Tambur yediyi gösteriyor. Yedi çarpı yüzde bir, sıfır virgül sıfır yedi. İkisini toplarsak dokuz virgül elli yedi milimetre. Dokuz virgül sıfır yedi demek, yarım çizgiyi atlamak olur."
    ],
    [
      "carry",
      "Tambur devri",
      "Tambur kırk dokuzdan sıfıra dönerken ölçüm küçülmüyor. Tam tersine bir bölme daha ilerlemiş oluyoruz ve yeni yarım milimetre çizgisi ortaya çıkıyor. Tıpkı saat dakikasının elli dokuzdan sıfıra dönmesi gibi, burada da bir üst basamak değişiyor."
    ],
    [
      "prepare",
      "Ölçümü hazırlamak",
      "Küçük bir kir parçası bile ölçü yüzeyleri arasına girdiğinde sonuç değişebilir. Bu nedenle temiz yüzey ve kapalı durumda sıfır kontrolü önemli. Telin ortada ve ölçüm eksenine dik olması gerekiyor. Gerçek numunemiz enerjisiz ve sabit olmalı; sanal deneyde bu şartları ayrı ayrı kontrol edebiliyoruz."
    ],
    [
      "contact",
      "Cırcırla temas",
      "Telin yüzeyine yaklaştıkça artık boşluğu küçültmek istiyoruz, teli ezmek değil. Cırcır ölçüm kuvvetini sınırlamaya yardım eder. Modelde temas sağlandığında mil duruyor ve cırcır fazladan hareket edebiliyor. Sonra kilitleyip ölçümümüzü okuyabiliyoruz. Gerçek torku bu modelden öğrenemeyiz."
    ],
    [
      "zero",
      "Sıfır hatası",
      "Kapalı ölçü yüzeyinde sıfır yerine artı iki yüzde bir görürsek, ölçümde de bu ek değeri fark etmeliyiz. Örneğin gösterge sıfır virgül elli sekizse iki yüzde biri çıkarınca sıfır virgül elli altı buluruz. Bu yalnız sabit sıfır sapmasının düzeltmesidir, gerçek kalibrasyonun yerine geçmez."
    ],
    [
      "practice",
      "Üç tel, iki ölçüm",
      "Kitaptaki deneyde önce üç telin emayeli çaplarını kaydediyoruz. Daha sonra kaplaması kaldırılmış örnekleri yeniden ölçüyoruz. Burada emaye geçişi sanal; gerçek tel hazırlığı öğretmen gözetiminde yapılır. Sonuçları aynı tel numarasının iki sütununa yazmak önemli, yoksa farklı telleri birbirine karıştırabiliriz."
    ],
    [
      "thickness",
      "Çap farkı ve tabaka",
      "Dış çapla çıplak çap arasındaki fark, ölçüm çizgisinin iki ucundaki emayeyi birlikte içerir. Tabaka düzgün ve iki tarafta eşitse farkı ikiye böleriz. Mesela altı yüzde bir milimetrelik farkın bir tarafı üç yüzde bir milimetredir. Bu otuz mikrometre eder. Kaplama düzensizse bu hesap tek bir yerin gerçek kalınlığını garanti etmez."
    ],
    [
      "compare",
      "Sonucu yorumlamak",
      "Çıplak çap iletkenin bakır kısmını, emayeli çap ise telin toplam dış boyutunu anlatıyor. Hangisinin gerçek çap olduğu sorusuna önce neyi ölçtüğümüzü söyleyerek cevap vermeliyiz. Kazıma sırasında bakır zarar görmüşse çıplak ölçüm de başlangıçtaki bakır çapını temsil etmeyebilir. Sanal deneyde bakırın değişmediğini varsaydık."
    ],
    [
      "next",
      "Bir sonraki ölçüm",
      "Uzunluk, çap ve kalınlık için farklı ölçüm araçları kullandık. Bundan sonraki konuda ışığın bir yüzeyi ne kadar aydınlattığını ölçeceğiz. Yine önce ölçülen büyüklüğü tanımlayacağız, sonra cihazın nasıl çalıştığını ve okuduğumuz sayının hangi birimde olduğunu anlayacağız."
    ]
  ],
  "samples": [
    {
      "name": "Bobin teli 1",
      "bare": 50,
      "coat": 56
    },
    {
      "name": "Bobin teli 2",
      "bare": 95,
      "coat": 103
    },
    {
      "name": "Bobin teli 3",
      "bare": 150,
      "coat": 160
    }
  ],
  "steps": [
    "Güvenli çalışma ortamını hazırla",
    "Örs ve mil yüzeylerinin temizliğini kontrol et",
    "Kapalı yüzeyde sıfır kontrolü",
    "Üç telin kaplama durumunu incele",
    "Teli merkezde ve ölçüm eksenine dik yerleştir",
    "Cırcırla yaklaş",
    "Temas sonrası sıkmayı durdur",
    "Göstergeyi okuyup kaydet",
    "Diğer kaplamalı telleri ölç",
    "Öğretmen gözetimli tel hazırlığını sanal olarak temsil et",
    "Çıplak çapları tekrar ölç ve kaydet",
    "Aynı telin iki sonucunu karşılaştır"
  ],
  "questions": [
    [
      "Vida adımı 0,5 mm ve 50 bölme için q?",
      [
        "0,01 mm",
        "0,1 mm",
        "0,25 mm"
      ],
      0,
      "0,5/50=0,01 mm."
    ],
    [
      "Kovan 0,5 mm, tambur 6?",
      [
        "0,58",
        "0,56",
        "0,06"
      ],
      1,
      "0,50+6×0,01=0,56 mm."
    ],
    [
      "Kovan 9,5, tambur 7?",
      [
        "9,07",
        "10,20",
        "9,57"
      ],
      2,
      "Yarım çizgi dahil 9,50+0,07."
    ],
    [
      "Tambur 49'dan 0'a geçerken?",
      [
        "Yeni yarım çizgi açılır",
        "Ölçüm sıfırlanır",
        "Mil 1 mm gider"
      ],
      0,
      "50 bölüm 0,5 mm eder."
    ],
    [
      "Gösterge 0,58, sıfır +0,02?",
      [
        "0,60",
        "0,56",
        "0,58"
      ],
      1,
      "R−z=0,56 mm."
    ],
    [
      "Gösterge 1,48, sıfır −0,02?",
      [
        "1,46",
        "1,48",
        "1,50"
      ],
      2,
      "Negatifi çıkarmak eklemektir."
    ],
    [
      "Ölçüm öncesi neden yüzey temizliği?",
      [
        "Kir ekstra açıklık yaratabilir",
        "Rengi değişsin diye",
        "Tambur bölmesi artsın diye"
      ],
      0,
      "Yabancı madde temas geometrisini bozar."
    ],
    [
      "Cırcırın görevi?",
      [
        "Yalıtımı kazımak",
        "Uygun kuvveti sınırlamak",
        "Sıfırı otomatik kalibre etmek"
      ],
      1,
      "Aşırı sıkmayı önlemeye yardım eder."
    ],
    [
      "0,56 ve 0,50 mm çapta bir yandaki tabaka?",
      [
        "0,06",
        "0,60",
        "0,03"
      ],
      2,
      "İki yandaki toplam farkı ikiye böl."
    ],
    [
      "0,03 mm kaç µm?",
      [
        "30",
        "3",
        "300"
      ],
      0,
      "1 mm=1000 µm."
    ],
    [
      "D−d negatif çıktı. Ne yaparsın?",
      [
        "Negatif kalınlık kabul",
        "Kayıt ve ölçümü kontrol",
        "İkiyle çarp"
      ],
      1,
      "İdeal tabaka negatif kalınlığa sahip olamaz."
    ],
    [
      "Bakır kesiti için hangi çap?",
      [
        "Emayeli",
        "İkisi de aynı",
        "Çıplak bakır"
      ],
      2,
      "İletken alanına yalıtım dahil edilmez."
    ],
    [
      "0,01 mm çözünürlük neyi garanti eder?",
      [
        "Gösterge adımını",
        "Mutlak doğruluğu",
        "Sıfır hatası yokluğunu"
      ],
      0,
      "Doğruluk kalibrasyon ve koşullara bağlıdır."
    ],
    [
      "Telin gerçek çapı sorusuna en iyi yanıt?",
      [
        "Her zaman dış çap",
        "Neyi ölçtüğümüzü belirterek iki çapı ayırmak",
        "Her zaman iki çapın ortalaması"
      ],
      1,
      "Bakır çapı ile dış çap farklı büyüklüklerdir."
    ],
    [
      "Gerçek tel ölçümü hangi koşulda?",
      [
        "Enerjili",
        "Dönen",
        "Enerjisiz ve öğretmen gözetimli"
      ],
      2,
      "Güvenli sabit numune kullanılır."
    ],
    [
      "Kitabın 0,56 örneğinde sekizinci çizgi olsaydı?",
      [
        "0,58 mm",
        "0,56 mm",
        "0,08 mm"
      ],
      0,
      "0,50+0,08=0,58; kaynak çözümü altıncı çizgiyi kullanır."
    ]
  ]
};
