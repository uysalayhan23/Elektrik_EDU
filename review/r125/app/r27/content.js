window.EDU_R27={
  "id": "edu9-tee-3-2-1-3",
  "title": "Pançlar — Dairesel Kesme Atölyesi",
  "goals": [
    "Pancın dört ana parçasını ve görevlerini tanımak",
    "Pançla matkap ucunun kesme farkını açıklamak",
    "Beş kaynak aşamasını güvenli sanal sırada uygulamak",
    "Merkez, dış çap, halka kaybı ve ayrılan parça alanını hesaplamak",
    "Sac ve ahşap örneklerinin kullanım bağlamını değerlendirmek"
  ],
  "sections": [
    [
      "Neden panç?",
      "Bir pano kapağına buton veya sinyal lambası yerleştirileceğini düşün. Önceki derste küçük bir delik için merkez belirlemiştik. Daha büyük dairesel yuvalarda ise bütün iç bölgeyi talaşa dönüştürmek yerine çevresinden ayıran bir takım kullanılabilir. Kitap s.66 pançları sac ve ahşapta dairesel boşluk açan özel kesici takımlar olarak tanıtır; şalter, buton, sinyal lambası ve spot armatür yuvalarını örnekler. Her cihazın montaj açıklığı kendi teknik çizimine bağlıdır; bu dersin çapları gerçek montaj tavsiyesi değildir."
    ],
    [
      "Görsel 3.10 ve parçalar",
      "Kitaptaki sette farklı çaplı pançlar görülür. Gövde içi boş bir çanak gibi düşünülebilir. Açık ucundaki çevresel dişler halka boyunca kesme yapar; merkezdeki kılavuz matkap ucu daha önce yüzeye ulaşır. Bağlantı kısmı, gövdeyi matkaba bağlar ve dönmeyi aktarır. Kaynak genellikle sertleştirilmiş çelikten üretildiğini belirtir. Gerçek takımda farklı malzeme ve bağlantılar bulunabilir. Özgün CGI'da çanak, diş, kılavuz ve bağlantı ayrı renkte ve kesitte görülebilir."
    ],
    [
      "Merkez neden önce?",
      "R26'da merkez işaretinin iki koordinatla tanımlandığını görmüştük. Kılavuz uç bu işaretten başlayan bir boşluk oluşturur ve panç çevresinin başlangıç konumuna yardımcı olur. Dış çap büyüdüğünde de merkez aynı tanımda kalır; işaret saparsa yuva da sapar. Eğitim numunesi 120×80 mm, özgün hedef (60,40) mm'dir. Hata e=√((x−60)²+(z−40)²). R26'daki 0,5 mm görev ölçütü burada da özgün öğretim ölçütüdür, kitap veya montaj standardı değildir."
    ],
    [
      "Çap ve kenar payı",
      "D dış kesme çapı ise R=D/2. Dairenin en yakın kenara uzaklığı min(x,120−x,z,80−z)−R. Örneğin Ø40 merkezdeyse en yakın kenar 40 mm, yarıçap 20 mm ve pay 20 mm olur. Pozitif pay yalnız geometrik sığmayı gösterir; dayanım, gerçek çalışma güvenliği veya cihaz montajı kabulü değildir. Teğet ve taşan daireler bu sanal görevde engellenir."
    ],
    [
      "Halka ve ayrılan parça",
      "Panç çevresinde kaldırılan malzemenin radyal genişliğine k diyelim. İdeal dış çap D ise kalan parçanın dış çapı d=D−2k olur. Merkez kılavuz deliği p çapında. Dış boşluk alanı A=πD²/4; çevresel kayıp B=π(D²−d²)/4; kılavuz kaybı C=πp²/4; ayrılan delikli parça E=π(d²−p²)/4. A=B+C+E. Bunlar ideal düzlem alanlarıdır, gerçek diş seti, talaş biçimi ve tolerans hesabı değildir."
    ],
    [
      "Çözümlü örnek",
      "D=40, k=1, p=6 mm seçersek d=38 mm. Dış alan 400π≈1256,64 mm²; halka 39π≈122,52 mm²; kılavuz 9π≈28,27 mm²; ayrılan parça 352π≈1105,84 mm². Toplam yine 400π. Kalınlık h ise ideal hacimler alan×h olur. Halkanın genişliği çap farkının yarısıdır; 2k çap farkıdır. Bu değerler kitapta verilmemiş, matematiği açıklamak için seçilmiştir."
    ],
    [
      "Beş aşama — kitaptan uygulamaya",
      "Kitap önce iş parçasının sabitlenmesini, sonra merkezin belirlenmesini anlatır. Üçüncü aşamada kılavuz delik oluşur. Dördüncü aşamada çevresel dişler dairesel kesmeyi gerçekleştirir. Beşinci aşamada kesilen dairesel parça ayrılır. Sanal modelde kılavuz ve halka ilerlemeleri ayrı tutulur; kılavuz tamamlanmadan halka aşaması başlamaz. Kesme bittikten sonra dönme durur, takım geri çekilir, parça yerinden ayrılmış olarak gösterilir. Gerçek parçayı elle çıkarma talimatı değildir."
    ],
    [
      "Dönme ve eksenel ilerleme",
      "R25'te n dev/dak için n/60 tur/s ve ideal tur başına besleme a ile v=a×n/60 mm/s hesaplamıştık. Burada yalnız model zamanı ve animasyonun aynı fiziksel değişkenle ilerlemesi için bu ilişki yeniden kullanılır. Kılavuz ve halka ayrı ayrı h derinliğine ulaşır. Her aşamada toplam tur h/a, süre h/v. Aynı oranlar gerçek kılavuz ve panç için uygun işleme koşulu anlamına gelmez. Sıfır besleme modelde ilerleme sağlamaz."
    ],
    [
      "Sac, ahşap ve güvenli hazırlık",
      "Sanal sac ve ahşap numuneleri renk ve seçilen öğretim kalınlığıyla ayrılır. Kitapta ikisi de örnektir; her panç her malzemeye uygun değildir. R26'nın dar kollu kıyafet, bağlama, takım kontrolü, gözlük, hareketli parçaya dokunmama ve güvenli duruş sonrası fırça ilkeleri korunur. Sanal onaylardan biri geri alınırsa hareket durur; gerçek iş güvenliği değerlendirmesi yerine geçmez. Kesme gücü, ısınma, talaş, tork ve gerçek takım seçimi modellenmez."
    ],
    [
      "Gözlem ve vida konusuna geçiş",
      "Önce dış çap ve k değerini değiştirerek ayrılan parça alanını tahmin et. Ardından merkezdeki hata ile geometrik kenar payını karşılaştır. Kılavuz deliği oluştuğu halde halka kesme bitmediyse parçanın neden ayrılmadığını açıkla. Sonraki konu vidalar: orada delik ve bağlantı elemanının birlikte nasıl çalıştığını inceleyeceğiz."
    ]
  ],
  "cues": [
    [
      "intro",
      "Dairesel yuva",
      "Pano kapağındaki bir buton yuvasını düşün. Büyük bir daireyi tamamen talaşa çevirmek yerine çevresinden ayıran takım pançtır."
    ],
    [
      "parts",
      "Dört bölüm",
      "Çanağın çevresinde dişler, merkezinde kılavuz uç var. Bağlantı kısmı dönmeyi matkaptan gövdeye taşır."
    ],
    [
      "cutaway",
      "İçi boş gövde",
      "Kesitte çanağın içinin boş olduğunu görebilirsin. Kesilen parçanın gövde içinde kalabileceği bir alan var."
    ],
    [
      "center",
      "Merkezleme",
      "Kılavuz uç, R26'da belirlediğimiz merkez fikrini kullanıyor. Yanlış merkez, doğru çaplı bir deliği bile yanlış yerde bırakabilir."
    ],
    [
      "margin",
      "Kenar payı",
      "Yarıçapı en yakın kenara olan uzaklıktan çıkarıyoruz. Bu yalnız geometrik sığma hesabı, güvenlik sınırı değil."
    ],
    [
      "kerf",
      "Halka",
      "Bir milimetre radyal kayıp, ayrılan parçanın çapını iki milimetre küçültür. Çap ve yarıçap farkını karıştırmayalım."
    ],
    [
      "balance",
      "Alan dengesi",
      "Dış dairenin alanı; halka, merkez deliği ve kalan parçanın toplamıdır. Malzemenin tamamı talaş olmuyor."
    ],
    [
      "clamp",
      "Birinci aşama",
      "Sanal parçayı sabitlemeden ilerleme başlamıyor. Gerçek bağlama kuvveti bu modelde hesaplanmıyor."
    ],
    [
      "mark",
      "İkinci aşama",
      "Merkez çizgisi hangi koordinatta olduğumuzu gösteriyor. Ölçüden merkeze geçiyoruz."
    ],
    [
      "pilot",
      "Üçüncü aşama",
      "Önce kılavuz deliği oluşuyor. Çevredeki dişlerin kesme aşaması henüz başlamadı."
    ],
    [
      "ring",
      "Dördüncü aşama",
      "Çevredeki dişler bir halka boyunca ilerliyor. Merkezdeki parça henüz ayrılmadı."
    ],
    [
      "release",
      "Beşinci aşama",
      "Halka tamamlanınca dönme duruyor. Sanal takım geri çekiliyor ve delikli dairesel parça ayrı gösteriliyor."
    ],
    [
      "feed",
      "Besleme",
      "Dönme ve eksenel ilerleme ilişkisini önceki matkap dersinden biliyoruz. Buradaki süre sadece model süresi."
    ],
    [
      "safety",
      "Güvenlik",
      "Onay eksikse hareket başlamaz veya durur. Gerçek takım ve iş parçasıyla çalışma için yetkili gözetim gerekir."
    ],
    [
      "next",
      "Bağlantıya geçiş",
      "Dairesel boşluğu ve merkezlemeyi öğrendik. Sonraki derste vida ve somun gibi bağlantı elemanlarına geçiyoruz."
    ]
  ],
  "questions": [
    [
      "Panç ne için kullanılır?",
      [
        "Dairesel boşluk",
        "Gerilim ölçümü",
        "Vida sıkma"
      ],
      0,
      "Kaynak sac ve ahşap yuvalarını örnekler."
    ],
    [
      "Çevresel dişler ne yapar?",
      [
        "Merkez ölçer",
        "Halka boyunca keser",
        "Motoru besler"
      ],
      1,
      "Dış çevre kesici bölgedir."
    ],
    [
      "Kılavuz uç nerede?",
      [
        "Sapın dışında",
        "Tablada",
        "Merkezde"
      ],
      2,
      "Önce merkez deliği oluşur."
    ],
    [
      "Bağlantı kısmının görevi?",
      [
        "Takımı matkaba bağlamak",
        "Parçayı ölçmek",
        "Gözlük tutmak"
      ],
      0,
      "Dönme aktarımına yardım eder."
    ],
    [
      "Kitap hangi kullanım örneğini verir?",
      [
        "Sadece beton",
        "Pano buton yuvası",
        "Kablo direnci"
      ],
      1,
      "Ayrıca şalter, lamba ve spot yuvası örnekleri vardır."
    ],
    [
      "120×80 mm özgün hedef?",
      [
        "40,60",
        "120,80",
        "60,40"
      ],
      2,
      "Geometrik orta nokta."
    ],
    [
      "Ø40 yarıçap?",
      [
        "20 mm",
        "40 mm",
        "80 mm"
      ],
      0,
      "Çapın yarısı."
    ],
    [
      "D=40, k=1, parça dış çapı?",
      [
        "39",
        "38 mm",
        "40"
      ],
      1,
      "İki kenardan k kaybolur."
    ],
    [
      "Ø6 kılavuz alanı?",
      [
        "36π",
        "6π",
        "9π mm²"
      ],
      2,
      "π×3²."
    ],
    [
      "D40, d38 halka alanı?",
      [
        "39π mm²",
        "400π",
        "361π"
      ],
      0,
      "400π−361π."
    ],
    [
      "Dış boşluk alanı nasıl ayrılır?",
      [
        "Yalnız halka",
        "Halka+kılavuz+delikli parça",
        "Yalnız kılavuz"
      ],
      1,
      "Alan dengesi."
    ],
    [
      "İlk işlem?",
      [
        "Halka kesme",
        "Parçayı çıkarma",
        "Sabitleme"
      ],
      2,
      "Kitap sırasının başlangıcı."
    ],
    [
      "Kılavuzdan önce?",
      [
        "Merkezi işaretleme",
        "Parçayı ayırma",
        "Halkayı kesme"
      ],
      0,
      "İkinci aşama merkezdir."
    ],
    [
      "Halka tamamlanmadan parça?",
      [
        "Ayrılır",
        "Modelde bağlı kalır",
        "Çapı sıfır olur"
      ],
      1,
      "Kalan kalınlık bağlantıyı temsil eder."
    ],
    [
      "Besleme sıfırsa?",
      [
        "Derinlik artar",
        "Parça ayrılır",
        "İlerleme yok"
      ],
      2,
      "R25 ideal kinematiği."
    ],
    [
      "Pozitif kenar payı?",
      [
        "Geometrik sığma, güvenlik garantisi değil",
        "Kesin dayanım",
        "Kesin montaj kabulü"
      ],
      0,
      "Geometri ve dayanım farklıdır."
    ],
    [
      "Onay geri alınırsa?",
      [
        "Hızı artır",
        "Hareket durur",
        "Parça otomatik fırlar"
      ],
      1,
      "Sanal güvenlik kapısı."
    ],
    [
      "Ayrılan parça ne zaman gösterilir?",
      [
        "Hazırlıkta",
        "Kılavuz başında",
        "Halka bitip sanal duruş ve ayırmada"
      ],
      2,
      "Kaynağın beşinci aşaması."
    ]
  ]
};
