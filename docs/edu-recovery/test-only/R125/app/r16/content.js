window.EDU_R16={
  "id": "edu9-tee-2-5-1",
  "title": "Dijital Takometrenin Yapısı ve Çalışması",
  "goals": [
    "Devir, devir/saniye ve RPM kavramlarını ayırmak",
    "Optik ve temaslı takometrenin parçalarını ve sinyal zincirini açıklamak",
    "Dönme hareketiyle darbe grafiğini ilişkilendirmek",
    "Darbe sayısı, işaret sayısı ve ölçüm süresinden RPM hesaplamak",
    "Sayım çözünürlüğü, yanlış ayar ve sinyal kaybını yorumlamak"
  ],
  "sections": [
    [
      "Neden dönme hızını ölçüyoruz?",
      "Bir fanı düşün. Döndüğünü gözümüzle görebiliriz ama bir dakikada kaç tur yaptığını gözle saymak kolay değildir. Mikrometrede boyutu, lüksmetrede yüzeye gelen ışığı ölçmüştük. Şimdi motor, fan ve diğer dönen sistemlerde hızın büyüklüğünü ölçüyoruz. Takometre hız kontrolünün ve bakımın bir ölçüm aracıdır; tek başına motorun sağlıklı olduğunu kanıtlamaz."
    ],
    [
      "Devir ve zaman",
      "Mil üzerindeki bir noktanın başladığı yere bir kez dönmesi bir devirdir. RPM (revolutions per minute), dakikadaki devir sayısıdır. 600 RPM, bir dakikada 600 tur, bir saniyede 10 tur demektir. Bir tur 360° olduğundan bu örnekte her tur 0,1 s sürer. Motorun dönüş frekansı f=RPM/60 Hz olur. Buradaki Hz mekanik tur frekansıdır; şebekenin elektrik frekansı değildir."
    ],
    [
      "Kitaptaki iki ölçüm türü",
      "s.50, 2.5 ve 2.5.1 ile Görsel 2.17 dijital göstergeli, temaslı ve temassız takometreleri tanıtır. Optik tipte ışık verici ve alıcı, dönen yüzeydeki yansıtıcı işaretin geçişini algılar. Temaslı tipte uygun ölçüm başlığı, dönme hareketini cihazın iç algılayıcısına aktarır. LCD sonuç gösterir; pil ve elektronik devre ölçüm zincirini besler. Modelde temaslı başlığın 1:1 ve kaymasız aktarımı varsayılır; gerçek başlık ve hız sınırları kılavuzdan öğrenilir."
    ],
    [
      "Fotoalgılayıcıdan darbeye (ek öğretim)",
      "Lüksmetrede fotoalgılayıcıdan gelen sinyal aydınlık düzeyini belirliyordu. Takometrede ise yansıtıcı işaret ışığı alıcıya geri gönderdiğinde algılayıcı sinyali değişir. İşleme devresi uygun eşiği geçen değişimi bir sayısal darbe olarak yorumlayabilir. Bir sürekli ışık seviyesiyle bir geçiş olayının aynı şey olmadığını fark et: burada zaman başına geçiş sayısı önemlidir. Maket, darbenin yükselen kenarını sayar; yüksek kaldığı sürenin her anını ayrı darbe saymaz. Gerçek cihazlar farklı optik ve sayım algoritmaları kullanabilir."
    ],
    [
      "Darbe hesabı (ek öğretim)",
      "N sayılan yükselen kenar, p bir turda algılanan darbe sayısı ve T saniye cinsinden ölçüm penceresi olsun. N/p tur, N/(pT) tur/s eder. Dakikada 60 saniye olduğundan RPM=60N/(pT). Örneğin 0,5 s boyunca 10 darbe ve tur başına 1 darbe varsa 60×10/(1×0,5)=1200 RPM. İki eşit işaret aynı hızda 20 darbe üretir. p=2 seçilirse yine 1200 RPM; yanlışlıkla p=1 girilirse 2400 RPM görülür. Bu fark motor hızından değil ayardan kaynaklanır."
    ],
    [
      "Sayı neden basamaklı değişiyor? (ek öğretim)",
      "Sabit süreli sayımda N tam sayıdır. Bir darbelik değişim 60/(pT) RPM adımına karşılık gelir. 1 s, p=1 için 60 RPM; 2 s için 30 RPM. Daha uzun pencere çözünürlüğü artırabilir ancak güncellemeyi geciktirir. Pencerenin başındaki ve sonundaki işaret konumu sayıyı etkileyebilir. İdeal düzenli darbe treni için sayım farkı bir darbeden küçüktür; bu gerçek cihaz doğruluk garantisi değildir. Başka yöntemlerde periyot ölçümü kullanılır. Bu ders sabit pencere sayımını öğretir."
    ],
    [
      "Sinyal kaybı ve sıfır",
      "Optik yol engellenirse motor dönse bile alıcıda darbe görülmeyebilir. Sayacın sıfır darbe görmesi, motorun durduğunu tek başına kanıtlamaz. Model bağlantı kaybını ayrı uyarıyla gösterir; kesintili bir pencereyi geçerli sonuç olarak sunmaz. Temaslı modelde kayma, aktarılan hızın motor hızından farklı olması demektir; gerçek kayma oranı bilinmedikçe düzeltme yapılamaz."
    ],
    [
      "Güvenlik ve sonraki ders",
      "Sahne tamamen sanaldır. Gerçek makinede reflektör veya başlık takma işlemi yalnız enerjisi kesilmiş ve güvenli duruma getirilmiş sistemde yetkili gözetimle yapılır. Hareketli parçalara yaklaşma, koruyucuyu kaldırma ve lazeri göze ya da yansıtıcı göz hizasına yöneltme. Cihazın kendi kılavuzu ve atölye güvenlik prosedürü bağlayıcıdır. R17'de kitaptaki 2.5.2 ölçüm sırası ve kayıt uygulaması ayrı ele alınacak. Sonrasında desibelmetrede sensörün farklı bir fiziksel olayı nasıl algıladığını öğreneceğiz."
    ]
  ],
  "cues": [
    [
      "intro",
      "Dönüşü saymak",
      "Bir fanın döndüğünü görürüz ama gözle bir dakikada kaç tur yaptığını sayamayız. Takometre bu işi bizim yerimize yapıyor. Önceki derslerde ölçtüğümüz boyut ve aydınlık gibi, burada da önce hangi büyüklüğün ölçüldüğünü anlamamız gerekiyor."
    ],
    [
      "rpm",
      "Bir dakika, bir tur",
      "Milin üzerindeki işaret başladığı yere geri gelirse bir tur tamamlanır. Altı yüz devir bölü dakika dediğimizde, saniyede on turdan söz ediyoruz. Bir dakikada altmış saniye olduğu için altı yüzü altmışa böldük."
    ],
    [
      "motor",
      "Motorun hareketi",
      "Sahnedeki mil dönüyor, motor gövdesi yerinde duruyor. İşaretin hareketini ağır çekimde izleyebilirsin. Bu gösterim gerçek motorun yavaşladığı anlamına gelmiyor; hesapta fiziksel saniye kullanıyoruz."
    ],
    [
      "optical",
      "Optik tür",
      "Lüksmetrede ışığın algılayıcıya ulaştığını öğrenmiştik. Burada ışık, dönen işaretten geri geldiğinde algılayıcının sinyali değişiyor. Cihaz bu geçişi sayabileceği bir darbeye dönüştürüyor."
    ],
    [
      "contact",
      "Temaslı tür",
      "Bu türde dönme hareketini cihazın uygun başlığına aktarıyoruz. Sanal başlık kaymadan döndüğünde motorla aynı hızı taşıyor. Gerçek sistemde kayma ve yanlış başlık sonucu etkileyebilir. Sahne bir çalışma talimatı değil."
    ],
    [
      "parts",
      "Cihazın içi",
      "Büyütülmüş görünümde verici, alıcı, işlem devresi ve pil ayrı parçalar olarak gösteriliyor. Algılayıcıdan gelen sinyal sayım devresine, oradan göstergeye gidiyor. Gerçek üretici tasarımı bundan farklı olabilir."
    ],
    [
      "pulse",
      "Bir darbe, bir kenar",
      "Grafikteki yüksek bölüm işaretin algılandığı aralığı temsil ediyor. Yükselen kenar gerçekleştiğinde sayacı bir artırıyoruz. Sinyal yüksek kaldığı sürece tekrar tekrar saymıyoruz. Böylece motor hareketiyle sayım arasında ilişki kurabiliyoruz."
    ],
    [
      "window",
      "Ölçüm penceresi",
      "Saymaya belli bir süre için izin veriyoruz. Yarım saniyede on darbe görürsek saniyede yirmi darbe eder. Her turda bir darbe varsa dakikada bin iki yüz tur buluruz."
    ],
    [
      "ppr",
      "İki işaret",
      "Bir turda iki işaret alıcıdan geçerse iki darbe oluşur. Motor aynı hızda kalmıştır, yalnız darbe sayısı artmıştır. Hesapta tur başına iki darbe olduğunu belirtmezsek hız iki kat görünür."
    ],
    [
      "resolution",
      "Çözünürlük",
      "Sayacın bir darbe fazla ya da eksik görmesi, kısa ölçüm penceresinde daha büyük fark oluşturur. Pencereyi uzattığımızda bir darbenin devir cinsinden karşılığı küçülür, ama yeni sonucu daha geç görürüz."
    ],
    [
      "loss",
      "Darbe gelmezse",
      "Motor hâlâ dönerken ışık yolunu kapatırsak darbe alamayabiliriz. Sıfır sayımı görünce hemen motor durdu demek doğru olmaz. Önce sinyalin güvenilir olup olmadığına bakarız."
    ],
    [
      "slip",
      "Kaymanın etkisi",
      "Temaslı başlık motorla aynı hızda dönmezse cihaz aktarılan hareketi ölçer. Sanal kayma seçeneği bu farkı anlamamız için var. Gerçekte kaymanın ne kadar olduğunu bilmeden sonuç düzeltilemez."
    ],
    [
      "safety",
      "Güvenli ölçüm",
      "Gerçek makinenin dönen kısımlarına müdahale etmiyoruz. İşaret ve başlık hazırlığı enerjisi kesilmiş güvenli durumda, öğretmen veya yetkili kişiyle yapılır. Lazer ışığı göze yöneltilmez. Buradaki deney güvenli sanal ortamda."
    ],
    [
      "next",
      "Ölçüm dersine geçiş",
      "Artık motor hareketinden darbe, darbeden devir sayısı elde edildiğini biliyoruz. Bir sonraki derste kitabın temaslı ve temassız ölçüm sıralarını, uygun koşulları ve ölçüm sonuçlarını değerlendireceğiz."
    ]
  ],
  "questions": [
    [
      "600 RPM kaç tur/s?",
      [
        "10",
        "60",
        "600"
      ],
      0,
      "600/60=10 tur/s."
    ],
    [
      "Takometre neyi ölçer?",
      [
        "Aydınlık",
        "Dönme hızı",
        "Gerilim"
      ],
      1,
      "RPM dakikadaki tur sayısıdır."
    ],
    [
      "Optik alıcı hangi olayı algılar?",
      [
        "Pil kapasitesi",
        "Sıcaklık",
        "Yansıtıcı işaret geçişi"
      ],
      2,
      "İşaret geçerken geri dönen ışık değişir."
    ],
    [
      "Temaslı başlık neyi aktarır?",
      [
        "Dönme hareketini",
        "Lümeni",
        "Şebeke frekansını"
      ],
      0,
      "Uygun başlık dönmeyi cihazın algılayıcısına aktarır."
    ],
    [
      "0,5 s, 10 darbe, p=1?",
      [
        "600",
        "1200",
        "20"
      ],
      1,
      "60×10/(1×0,5)=1200 RPM."
    ],
    [
      "0,5 s, 20 darbe, p=2?",
      [
        "2400",
        "600",
        "1200"
      ],
      2,
      "20/2 tur, 0,5 s içinde."
    ],
    [
      "İki işaret varken p=1 girilirse?",
      [
        "İdeal sonuç iki kat",
        "Yarı",
        "Değişmez"
      ],
      0,
      "Darbe/tur ayarı yanlış."
    ],
    [
      "1 s ve p=1 sayım adımı?",
      [
        "1 RPM",
        "60 RPM",
        "0,1 RPM"
      ],
      1,
      "60/(1×1)=60 RPM."
    ],
    [
      "Pencere 2 s olursa?",
      [
        "120 RPM adım",
        "Aynı",
        "30 RPM adım"
      ],
      2,
      "Adım küçülür, güncelleme yavaşlar."
    ],
    [
      "Yüksek darbe boyunca kaç kez sayılır?",
      [
        "Yükselen kenarda bir kez",
        "Her karede",
        "Sonsuz"
      ],
      0,
      "Olay sayımı yapılır."
    ],
    [
      "Sinyal yok, motor dönüyor. Neden?",
      [
        "Mutlaka durdu",
        "Optik yol kapalı olabilir",
        "RPM kesin sıfır"
      ],
      1,
      "Sinyal yokluğu duruş kanıtı değildir."
    ],
    [
      "Temaslı aktarım %90 ise 1000 RPM motor?",
      [
        "1100",
        "1000",
        "900 RPM ideal aktarılan"
      ],
      2,
      "0,9×1000=900; gerçek kayma bilinmeyebilir."
    ],
    [
      "RPM/60 neyi verir?",
      [
        "Mekanik tur/s",
        "Şebeke gerilimi",
        "Lüks"
      ],
      0,
      "Dakikayı saniyeye dönüştürür."
    ],
    [
      "Gerçek reflektör hazırlığı?",
      [
        "Dönerken",
        "Enerjisi kesilmiş güvenli sistemde yetkili gözetimle",
        "Koruyucuyu kaldırıp çalışırken"
      ],
      1,
      "Dönen parçaya müdahale edilmez."
    ],
    [
      "Ağır çekim hızı hesapta fiziksel zamanı değiştirir mi?",
      [
        "Evet",
        "Her zaman iki kat",
        "Hayır"
      ],
      2,
      "Sanal zaman ile ekran zamanı ayrıdır."
    ],
    [
      "Lazer güvenliği?",
      [
        "Göze veya tehlikeli yansımaya yöneltmemek",
        "Yansımaya bakarak hizala",
        "Göz hizasında dene"
      ],
      0,
      "Lazer ve yansıma için üretici güvenlik kurallarına uy."
    ]
  ],
  "sources": [
    [
      "Kitap s.50, Görsel 2.17",
      ""
    ],
    [
      "Optik darbeler ve tur başına darbe — NI teknik örneği",
      "https://forums.ni.com/t5/Example-Code/Decoding-Tachometer-Signals-Using-CompactRIO-and-LabVIEW-FPGA/ta-p/3996131"
    ],
    [
      "Temaslı ve optik tip — üretici kılavuzu",
      "https://www.lineseiki.com/wp-content/uploads/2023/03/TM5000manualE.pdf"
    ]
  ]
};
