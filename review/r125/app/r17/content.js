window.EDU_R17={
  "id": "edu9-tee-2-5-2",
  "title": "Dijital Takometreyle Devir Ölçümleri",
  "goals": [
    "Cihaz ve numuneyi güvenli ölçüme hazırlamak",
    "Temaslı ve temassız yöntemleri kitap sırasına göre ayırmak",
    "Kararlı ölçüm, darbe/tur ayarı ve kayıt ilişkisini açıklamak",
    "İki yöntemin aynı motor için sonuçlarını ve hata kaynaklarını karşılaştırmak",
    "Güvenli kapanış ve ölçüm kayıtlarını değerlendirmek"
  ],
  "sections": [
    [
      "Bir sayının güvenilir olması",
      "R16'da motorun dönüşünü darbelere dönüştürdük. Bu derste bir bakım teknisyeninin neden ekranda görünen ilk sayıyı hemen kabul etmemesi gerektiğini keşfedeceğiz. Ölçüm cihazı, sistem ve ölçüm yöntemi doğru tanımlanırsa sonuç anlam kazanır. Aynı motoru iki yöntemle ölçmek farkların kaynağını araştırmaya yardımcı olur; tek başına kalibrasyon değildir."
    ],
    [
      "Ortak başlangıç — kitap s.50",
      "Takometrenin çalışması, pil durumu ve ekran okunabilirliği kontrol edilir; ölçülecek sistem tanımlanır. Eğitimde ayrıca üretici kılavuzu, koruyucu ve yetkili gözetimi güvenlik kapısıdır. Hazırlık enerjisiz, duruşu doğrulanmış güvenli makinede yapılır. Gerçek sistemde enerji izolasyonu ve yeniden başlatma yetkisi atölye prosedürlerine bağlıdır. Bu sanal düğmeler gerçek izolasyon kanıtı değildir."
    ],
    [
      "Temassız yöntem",
      "Kitap, yansıtıcı bant, lazer modu, uygun uzaklık ve doğrultu, ölçüm tuşu, ekranın okunması, gerektiğinde hafıza ve kapanış sırasını verir. R16'daki ışık verici ve alıcıyı hatırla: alıcıya düzenli geri dönüş olmazsa darbe sayımı güvenilmez. Eğitimde bant hazırlığı duruş ve izolasyondan sonra, algılayıcı konumu güvenli sabit düzeneğin içinde, ölçüm öncesi kontrol edilir. Üreticiye göre mesafe ve açı değişir; evrensel bir santimetre değeri yok. Lazer ışığına veya tehlikeli yansımaya bakılmaz; kitapta sözü edilen nokta kontrolü güvenli doğrulama olarak temsil edilir."
    ],
    [
      "Temaslı yöntem",
      "Kitapta uygun mekanik başlık takılır, mekanik mod seçilir, aşırı baskı olmadan ölçüm alınır, kararlı değer okunur ve kaydedilir; cihaz temizliği ve uç kontrolü yapılır. Bu eğitimde başlık montajı ve temas bağlantısı yalnız güvenli duruşta temsil edilir; ölçüm yetkili, korumalı sabit düzenekte gerçekleşir. Gerçek dönen mile elle yaklaşma veya koruyucu kaldırma talimatı verilmez. Başlık uyumu ve izinli kullanım üretici kılavuzundan doğrulanmalıdır. Kayma, başlığa aktarılan hızın motor hızından düşük olmasına neden olabilir."
    ],
    [
      "Kararlılık ve doğruluk aynı değil (ek öğretim)",
      "Sabit pencere modelinde N yükselen kenar, p darbe/tur, T saniye için RPM=60N/(pT). 1200 RPM ve 1 işaretle 1 s içinde 20 darbe, p=1 ile 1200 RPM eder. İki ardışık pencereyi bir sayım adımı içinde karşılaştırıyoruz. Bu yalnız sanal kararlılık ölçütüdür, üreticinin gerçek algoritması değildir. İki işaret ve yanlış p=1 ile 40 darbe sayıldığında 2400 RPM kararlı görünebilir; yine de yanlıştır. Kararlılık rastgele değişimi, doğruluk gerçek değere yakınlığı anlatır."
    ],
    [
      "Hafıza ve kayıt (ek öğretim)",
      "Hafıza, ölçüm anının bir kopyasıdır. Motor durdurulsa veya sonraki ölçüm değişse bile hafızadaki eski RPM yeni canlı ölçüm değildir. Eğitim kaydında sistem adı, yöntem, pencere, işaret ve ayar, iki darbe sayısı, sonuç, model referansı ve gözlem notu saklanır. Yanlış ayar ve kayma örnekleri tanı kaydıdır, geçerli saha kabulü değildir. Optik yol tamamen kesilirse sayım geçersiz; sıfır RPM olarak kaydedilmez. Kayıt yalnız oturum belleğindedir."
    ],
    [
      "Karşılaştırma ve hata teşhisi (ek öğretim)",
      "Aynı temsilî 1200 RPM motorun optik ve temaslı ideal sonuçları 1200 RPM olur. Başlığa hızın %90'ı aktarılırsa 1080 RPM beklenir. Fark 1080−1200=−120 RPM; bağıl fark −120/1200×100=−%10. Gerçek kayma oranı bilinmediği için bu farkı otomatik düzeltme olarak kullanamayız. Motor hızı sıfırsa bağıl yüzde tanımsızdır. İki yöntemin birbirine yakın çıkması da tek başına doğruluk kanıtı değildir. Önce ölçüm koşulları, mod, ayar ve bağlantı değerlendirilir."
    ],
    [
      "Güvenli kapanış ve sonraki ders",
      "Ölçüm bitince sanal motor durdurulur, yeniden izolasyon doğrulanır, takometre kapatılır, işaret veya başlık güvenli durumdayken çıkarılır, cihaz ve uçlar kontrol edilerek çalışma sonlandırılır. Kitabın optik ve temaslı kapanış adımlarına bu güvenlik sırası eklenmiştir. Bir sonraki derste desibelmetreyle ses basıncına dayalı bir ölçüme geçeceğiz; motorun RPM'i ile gürültü düzeyi farklı fiziksel büyüklüklerdir."
    ]
  ],
  "cues": [
    [
      "bridge",
      "Ekrandaki sayı yeterli mi?",
      "Önceki derste darbeleri sayarak hızı bulmuştuk. Bu kez aynı sayının hangi koşullarda anlamlı olduğunu öğreneceğiz. Bir cihazın ekranı sayı gösteriyor diye ölçümün doğru olduğuna hemen karar vermiyoruz."
    ],
    [
      "check",
      "Cihazı tanımak",
      "Pil zayıfsa veya ekran okunamıyorsa güvenilir bir kayıt oluşturamayız. Önce cihazın çalışmasını, kılavuzunu ve ölçülecek sistemi tanıyoruz. Sanal güvenlik kontrolleri gerçek makine için izin yerine geçmez."
    ],
    [
      "safe",
      "Hazırlık neden duruşta?",
      "Dönen parçaya bir işaret veya başlık hazırlamak, parça hareket halindeyken yapılacak iş değildir. Sanal düzenekte duruş ve izolasyon sağlanmadan hazırlık düğmesi ilerlemez. Gerçekte yetkili gözetim ve enerji güvenliği gerekir."
    ],
    [
      "optical",
      "Temassız hazırlık",
      "Optik sensör yansıtıcı işareti görmek ister. Bant, mod ve optik yol birbirini tamamlar. Mesafe cihazdan cihaza değişir; bu yüzden burada belirli bir gerçek mesafe önermiyoruz."
    ],
    [
      "contact",
      "Temaslı hazırlık",
      "Uygun başlık dönme hareketini algılayıcıya taşır. Eğitimde başlık bağlantısını güvenli duruşta kuruyoruz. Gerçek makinede dönen mile elle yaklaşmak yerine yalnız üreticinin izin verdiği güvenli düzenek kullanılır."
    ],
    [
      "run",
      "İki pencere",
      "İlk ölçüm penceresi bittiğinde darbeleri sayıyoruz. İkinci pencere aynı koşulda tekrar sayıyor. Aralarındaki fark bir sayım adımını aşmıyorsa sanal kararlılık sağlanmış sayılıyor. Bu gerçek cihazın kalibrasyonu değil."
    ],
    [
      "ppr",
      "Kararlı ama yanlış",
      "İki işaretli bir milin bir turda iki darbe ürettiğini hatırla. Cihazı tek darbeye ayarlarsak ekranda iki kat hız görebiliriz. Sayı değişmeden duruyor olsa bile ölçüm yanlış olabilir."
    ],
    [
      "loss",
      "Sinyal kesilirse",
      "Optik yol kesilince motor dönmeye devam edebilir ama alıcı darbe alamaz. Böyle bir ölçümü sıfır devir diye kaydetmiyoruz. Pencereyi geçersiz sayıp güvenli yeni deneye geçiyoruz."
    ],
    [
      "slip",
      "Temaslı başlık kayarsa",
      "Başlık motor hızının yalnız yüzde doksanını aktarırsa ekranda daha düşük değer görürüz. Bu bizim temsilî kayma deneyimiz. Gerçek kayma değerini bilmeden ölçümü düzeltmeye çalışmıyoruz."
    ],
    [
      "memory",
      "Hafıza eski ölçümü tutar",
      "Bir sonucu hafızaya aldığımızda o anki koşulları da saklıyoruz. Motoru durdurduğumuzda hafızadaki sayı silinmek zorunda değil. Ama artık canlı gösterge olmadığını açıkça ayırmamız gerekiyor."
    ],
    [
      "records",
      "Kayıt neden ayrıntılı?",
      "Yalnız bin iki yüz yazmak yerine hangi motoru, hangi yöntemle, hangi ayarla ölçtüğümüzü de kaydediyoruz. Daha sonra farklı bir sonuç görürsek farkın nereden geldiğini bu bilgilerle araştırabiliriz."
    ],
    [
      "compare",
      "İki yöntemi karşılaştır",
      "Aynı motor için optik ve temaslı sonuçları yan yana düşün. İdeal durumda ikisi de aynı hızı gösterir. Yanlış darbe ayarı ve kayma farklı nedenlerdir. Sonuçları yorumlarken bu farkları birbirine karıştırmayalım."
    ],
    [
      "finish",
      "Güvenli kapanış",
      "Sanal ölçüm bittiğinde motoru durduruyoruz. Duruş ve izolasyon doğrulandıktan sonra cihaz kapatılıp hazırlık parçaları çıkarılıyor. Gerçek uygulamada koruyucular ve yetkili prosedür her zaman geçerli."
    ],
    [
      "next",
      "Sonraki ölçüm",
      "Motorun dönme hızını ölçtük ama çıkardığı sesin ne kadar yüksek olduğunu henüz bilmiyoruz. Bir sonraki derste desibelmetreyle ses basıncı ve gürültü ölçümüne geçeceğiz."
    ]
  ],
  "questions": [
    [
      "Ölçümden önce cihazda ne kontrol edilir?",
      [
        "Pil, ekran ve çalışma",
        "Sadece renk",
        "Sadece marka"
      ],
      0,
      "Kitap cihazın çalışması, ekran ve pili kontrol ettirir."
    ],
    [
      "Reflektör hazırlığı ne zaman?",
      [
        "Motor dönerken",
        "Güvenli duruş ve izolasyonda",
        "Lazer açıkken"
      ],
      1,
      "Hazırlık dönen sisteme müdahale içermez."
    ],
    [
      "Temassız yöntemin modu?",
      [
        "Mekanik",
        "Lüks",
        "Optik/lazer"
      ],
      2,
      "Yansıtıcı işaret optik algılama ile sayılır."
    ],
    [
      "Gerçek mesafe ve açı nasıl belirlenir?",
      [
        "Üretici kılavuzu ve güvenli düzenekle",
        "Her zaman 10 cm",
        "Rastgele"
      ],
      0,
      "Cihazın optik aralığı modele göre değişir."
    ],
    [
      "20 darbe, 1 s, p=1?",
      [
        "20 RPM",
        "1200 RPM",
        "600 RPM"
      ],
      1,
      "60×20/(1×1)=1200 RPM."
    ],
    [
      "40 darbe, 1 s, iki işaret için p=2?",
      [
        "2400",
        "40",
        "1200 RPM"
      ],
      2,
      "40/2=20 tur/s."
    ],
    [
      "İki işaret ve p=1, sonuç sabit 2400. Motor 1200. Neden?",
      [
        "Yanlış darbe/tur ayarı",
        "Motor kesin hızlandı",
        "Pil yeni"
      ],
      0,
      "Kararlı ama yanlış ölçeklenmiş sonuç."
    ],
    [
      "Optik yol kesilirse?",
      [
        "Motor kesin durdu",
        "Geçerli hız sonucu yok",
        "Her zaman 1200"
      ],
      1,
      "Sinyal kaybı duruş kanıtı değildir."
    ],
    [
      "%10 kayma, 1200 RPM ideal aktarılan hız?",
      [
        "1320",
        "1200",
        "1080 RPM"
      ],
      2,
      "1200×0,9=1080."
    ],
    [
      "Hafızadaki değer motor durunca?",
      [
        "Eski ölçüm olarak kalabilir",
        "Canlı hızdır",
        "Mutlaka sıfır olur"
      ],
      0,
      "Hafıza ve canlı gösterge ayrıdır."
    ],
    [
      "İki kararlı ölçüm neyi garanti eder?",
      [
        "Kalibrasyonu",
        "Tek başına gerçek doğruluğu garanti etmez",
        "Arızasız motoru"
      ],
      1,
      "Kararlılık doğruluk değildir."
    ],
    [
      "Ölçüm kaydında ne olmalı?",
      [
        "Yalnız sayı",
        "Sadece tarih",
        "Yöntem, koşul, ayar ve sonuç"
      ],
      2,
      "Yeniden yorumlanabilir kayıt gerekir."
    ],
    [
      "−120 RPM fark, 1200 referans?",
      [
        "−%10",
        "−%120",
        "%1"
      ],
      0,
      "−120/1200×100=−%10."
    ],
    [
      "Referans 0 RPM iken yüzde fark?",
      [
        "%0",
        "Tanımsız",
        "%100"
      ],
      1,
      "Sıfıra bölme yapılamaz."
    ],
    [
      "Güvenli kapanış sırası?",
      [
        "Önce bant sök",
        "Koruyucu kaldır",
        "Durdur, izolasyonu doğrula, kapat, güvenli sök"
      ],
      2,
      "Hareketli sisteme müdahale edilmez."
    ],
    [
      "Lazer kontrolünde ne yapılmaz?",
      [
        "Göze veya tehlikeli yansımaya yöneltme",
        "Kılavuzu inceleme",
        "Güvenli düzenek kullanma"
      ],
      0,
      "Göz ve yansıma güvenliği zorunlu."
    ]
  ],
  "scenarios": [
    {
      "id": "opt",
      "name": "A — Optik temel",
      "mode": "optical",
      "rpm": 1200,
      "marks": 1,
      "ppr": 1,
      "slip": 0,
      "aligned": true
    },
    {
      "id": "con",
      "name": "B — Temaslı temel",
      "mode": "contact",
      "rpm": 1200,
      "marks": 1,
      "ppr": 1,
      "slip": 0,
      "aligned": true
    },
    {
      "id": "wrong",
      "name": "C — İki işaret, yanlış ayar",
      "mode": "optical",
      "rpm": 1200,
      "marks": 2,
      "ppr": 1,
      "slip": 0,
      "aligned": true
    },
    {
      "id": "slip",
      "name": "D — Temaslı %10 kayma",
      "mode": "contact",
      "rpm": 1200,
      "marks": 1,
      "ppr": 1,
      "slip": 10,
      "aligned": true
    },
    {
      "id": "loss",
      "name": "E — Optik sinyal kaybı",
      "mode": "optical",
      "rpm": 1200,
      "marks": 1,
      "ppr": 1,
      "slip": 0,
      "aligned": false
    }
  ]
};
