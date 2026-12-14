window.EDU_R18={
  "id": "edu9-tee-2-6",
  "title": "Desibelmetre Ölçümleri",
  "goals": [
    "Ses basıncı, frekans ve etkin değeri açıklamak",
    "dB ve dBA ile FAST/SLOW arasındaki farkı deneyle göstermek",
    "Mikrofon, ekran, tuşlar ve pilin işlevini tanımak",
    "HOLD, MAX/MIN ve BL ile ölçüm kaydetmek",
    "Aynı sanal kaynağı farklı noktalarda ölçüp sonuçların sınırlarını yorumlamak"
  ],
  "sections": [
    [
      "Motor sesi neden ayrı ölçülür?",
      "Takometre bize motorun dakikadaki tur sayısını söylemişti. Aynı hızdaki iki motorun sesi farklı olabilir; rulman, fan, yük ve çevre bunu etkiler. Ses, havanın ortalama basıncı etrafındaki küçük değişimlerin yayılmasıdır. Desibelmetre bu değişimi ölçer, RPM'i değil. Kitapta analog ve dijital türler tanıtılır; dijital türün mikrofon, LCD ekran, kontrol tuşları ve pil bölmesi Görsel 2.18'de gösterilir."
    ],
    [
      "Mikrofon ve ses dalgası",
      "Bir hoparlörün veya titreşen yüzeyin havayı ileri geri ittiğini düşün. Hava parçacıkları denge konumu etrafında hareket eder, basınç dalgası ilerler. Tek bir hava parçacığı kaynaktan kulağa kadar gitmez. Frekans bir saniyedeki çevrim sayısıdır (Hz); 1000 Hz saniyede bin çevrimdir. İdeal sinüste basınç p(t)=√2·p_rms·sin(2πft). Mikrofon diyaframı basınçla hareket eder, algılayıcı bunu elektriksel sinyale dönüştürür; devre yükseltir, filtreler ve hesaplar. Kesitteki diyafram hareketi anlaşılması için büyütülmüş, yavaşlatılmış temsildir."
    ],
    [
      "Etkin değer ve desibel (ek öğretim)",
      "Sinüsün artı ve eksi basınçları birbirini götürür; basit ortalama sıfıra yakın olur. Bu yüzden karesinin ortalamasının karekökü olan RMS (etkin değer) kullanılır. Havadaki ses basınç düzeyinde p₀=20 µPa=0,00002 Pa referans alınır. Lp=20 log₁₀(p_rms/p₀) dB. Örneğin 0,02 Pa, referansın 1000 katıdır: log₁₀(1000)=3, sonuç 60 dB. 0,04 Pa iki kat basınçtır, sonuç yaklaşık 66,02 dB; 0 dB mutlak sessizlik değildir. Gerçek sıfır basınç değişiminde logaritmik sonuç sonlu değildir. Kitap 'ses şiddeti' der; burada teknik olarak ses basınç düzeyi ölçülür, W/m² cinsinden fiziksel ses şiddeti değil."
    ],
    [
      "Frekans ağırlığı (ek öğretim)",
      "İki ses aynı etkin basınca sahip olsa da frekansları farklı olabilir. A ağırlığı insan işitmesinin frekans duyarlılığını yaklaşık olarak temsil eden standart bir frekans filtresidir; duyulan kişisel ses yüksekliğinin tam modeli değildir. Tek ton için L_A=Lp+A(f). 1000 Hz'de düzeltme yaklaşık 0 dB, 100 Hz'de −19,1 dB'dir; 60 dB'lik 100 Hz ton yaklaşık 40,9 dBA olur. Z seçeneği ideal düz ağırlık olarak modellenir. Çok frekanslı gerçek gürültüye tek bir frekans düzeltmesi uygulanamaz; gerçek filtreleme gerekir."
    ],
    [
      "FAST ve SLOW (ek öğretim)",
      "A/Z frekansla ilgilidir. FAST/SLOW ise göstergenin zamana tepkisini değiştirir. Önce ağırlıklandırılmış basıncın karesinden enerji benzeri büyüklük q hesaplanır. Sabit girişli bir zaman aralığında q(t)=q_hedef+(q_ilk−q_hedef)·exp(−t/τ). FAST için τ=0,125 s, SLOW için τ=1 s; sonra 10 log₁₀(q/p₀²) uygulanır. Model sinüsün çevrim ortalamasını kullanır; gerçek örneklenmiş dalganın filtre geçişleri ve cihaz toleransları dahil değildir. Kısa ses artışına FAST daha hızlı tepki verir; SLOW daha yumuşak değişir. Bu değerler Leq (enerji eşdeğer ortalama) ya da anlık tepe değildir."
    ],
    [
      "Ölçüm cihazını kullanmak",
      "Kitabın pil kontrolü, açma, dBA seçimi, mikrofon yönü, kararlı okuma, FAST/SLOW, MAX/MIN, HOLD/BL, farklı nokta ve kapanış sırası korunur. HOLD yalnız ekrandaki anı saklar; fiziksel model ilerleyebilir. MAX/MIN seçili zaman ağırlıklı göstergenin oturum içi uç değerleridir, gerçek anlık tepe değildir. BL yalnız ekran ışığıdır. Sanal MAX/MIN her analitik bölümün monoton uçlarından hesaplanır; gerçek cihaz farklı örnekleme kullanabilir. Ayarlar değişince yeni sanal oturum başlar; eski kayıtlar korunur."
    ],
    [
      "Mesafe ve kayıt (ek öğretim)",
      "İdeal serbest alanda noktasal kaynağın basınç genliği 1/r ile azalır. Uzaklığı iki katına çıkarınca düzey 20 log₁₀(1/2)=−6,02 dB değişir. Model 1 m referansında 60 dB olan tek tonu ve seçilebilir 20 dB'lik 0,25 s artışı kullanır. Oda yansımaları, yönlülük, çevre sesi ve yakın alan dahil değildir. 1,2,4 m kayıtlarını aynı kaynak, frekans ve ağırlıkla karşılaştır; farklı ayarları aynı seri gibi yorumlama. Sonuçların hepsi temsilîdir, kitapta sayısal ölçüm sonucu verilmez."
    ],
    [
      "Sıra Sizde ve güvenlik",
      "Kitap öğrencinin ortamda bir cihaz belirlemesini, ses düzeyini ölçmesini ve ortam açısından yorumlamasını ister. Sanal görevde vantilatör benzeri temsilî tek ton seçip mesafe ve ağırlığı kaydedebilirsin. Gerçek bir cihazın spektrumu tek ton olmayabilir. Gerçek ortam uygunluğu için ölçüm süresi, yöntem, kalibrasyon ve geçerli yerel mevzuat gerekir; tek dBA sayısı yeterli değildir. Bu uygulama ses üretmez, mikrofon izni istemez. Sonraki termometrede başka bir fiziksel büyüklüğü, sıcaklığı, sensörle ölçmeye geçeceğiz."
    ]
  ],
  "cues": [
    [
      "bridge",
      "Devir ve ses",
      "Aynı hızda dönen iki motorun sesi aynı olmak zorunda değil. Takometre dönmeyi ölçüyordu, desibelmetre ise havadaki basınç değişimini ölçüyor."
    ],
    [
      "wave",
      "Hava nasıl titreşir?",
      "Bir yüzey titreştiğinde havada sıkışma ve seyrelme oluşur. Bu değişim ilerler ama hava parçacıkları kaynaktan kulağına kadar taşınmaz. Sahnedeki dalga işaretleri bunu büyüterek anlatıyor."
    ],
    [
      "mic",
      "Diyafram",
      "Mikrofonun içindeki ince zar basınç değişimine tepki veriyor. Bu hareketin elektriksel karşılığı cihazın işlem devresine gidiyor. Kesitte hareketi görebilmen için ölçeği büyüttük."
    ],
    [
      "rms",
      "Neden etkin değer?",
      "Basıncın pozitif ve negatif kısımları ortalamada birbirini götürür. Karelerini aldığımızda işaret farkı ortadan kalkar. Ortalamanın karekökü bize etkin basıncı verir."
    ],
    [
      "db",
      "Desibel hesabı",
      "Sıfır virgül sıfır iki paskal, yirmi mikropaskalın bin katı. On tabanında logaritması üç. Yirmiyle çarpınca altmış desibel elde ediyoruz."
    ],
    [
      "double",
      "İki kat basınç",
      "Basıncı iki katına çıkardığında düzey iki kat olmaz. Yaklaşık altı desibel artar. Logaritmik gösterim geniş bir basınç aralığını okunabilir sayılara dönüştürüyor."
    ],
    [
      "a",
      "A ağırlığı",
      "Yüz hertz ve bin hertz aynı basınçta olabilir. A filtresi bu iki frekansa farklı ağırlık verir. Bu nedenle desibel ve A ağırlıklı desibel sayıları aynı olmak zorunda değil."
    ],
    [
      "fast",
      "Hızlı tepki",
      "Kısa bir ses artışı geldiğinde FAST daha çabuk yükselir ve düşer. Zaman sabiti saniyenin sekizde biri, yani sıfır virgül yüz yirmi beş saniye."
    ],
    [
      "slow",
      "Yavaş tepki",
      "SLOW bir saniyelik zaman sabitiyle daha yumuşak tepki veriyor. Bu yüzden kısa artışı daha küçük gösterebilir. Bu bir frekans filtresi değil."
    ],
    [
      "hold",
      "HOLD ve BL",
      "HOLD ekrandaki sayıyı saklıyor. Arkadaki ölçüm değişebilir. BL ise ekranı aydınlatır, ses basıncını değiştirmez."
    ],
    [
      "max",
      "Uç değerler",
      "MAX ve MIN, seçilen zaman ağırlığıyla elde edilen en yüksek ve en düşük gösterge değerlerini saklar. Bunları anlık basınç tepe değeriyle karıştırmıyoruz."
    ],
    [
      "distance",
      "Uzaklık",
      "İdeal noktasal kaynaktan iki kat uzağa gittiğinde basınç yarıya düşüyor. Düzey yaklaşık altı desibel azalıyor. Gerçek odada duvarlardan yansıyan ses bu ilişkiyi değiştirebilir."
    ],
    [
      "practice",
      "Kayıt ve yorum",
      "Aynı kaynağı bir, iki ve dört metrede karşılaştırırken frekans ve cihaz ayarını sabit tutuyoruz. Böylece farkın hangi değişkenden geldiğini anlayabiliyoruz."
    ],
    [
      "next",
      "Sonraki ölçüm",
      "Burada basınç değişimini ölçtük. Bir sonraki derste sıcaklığı ölçen sensörlere bakacağız. Cihazlar farklı, ama güvenilir ölçüm için doğru birim ve yöntem her zaman önemli."
    ]
  ],
  "questions": [
    [
      "Desibelmetrenin algıladığı temel büyüklük?",
      [
        "Ses basıncı değişimi",
        "Motor devri",
        "Lüks"
      ],
      0,
      "Mikrofon basınç değişimini elektrik sinyaline dönüştürür."
    ],
    [
      "1000 Hz ne demek?",
      [
        "1000 Pa",
        "Saniyede 1000 çevrim",
        "1000 RPM"
      ],
      1,
      "Frekans çevrim/saniye."
    ],
    [
      "Havadaki referans basıncı?",
      [
        "1 Pa",
        "20 Pa",
        "20 µPa"
      ],
      2,
      "Ses basınç düzeyi için 0,00002 Pa."
    ],
    [
      "0,02 Pa RMS kaç dB?",
      [
        "60",
        "20",
        "1000"
      ],
      0,
      "20 log10(1000)=60."
    ],
    [
      "Basınç iki kat olursa?",
      [
        "20 dB artar",
        "Yaklaşık 6 dB artar",
        "Düzey iki kat olur"
      ],
      1,
      "20 log10(2)≈6,02."
    ],
    [
      "0 dB ne demek?",
      [
        "Mutlak sessizlik",
        "Sıfır Pa",
        "Referans RMS basıncı"
      ],
      2,
      "0 dB oran 1 olduğunda elde edilir."
    ],
    [
      "A ağırlığı neyi değiştirir?",
      [
        "Frekansa göre ağırlığı",
        "Pil gerilimini",
        "Mesafeyi"
      ],
      0,
      "A filtresi frekansa bağlıdır."
    ],
    [
      "100 Hz'de 60 dB yaklaşık kaç dBA?",
      [
        "60",
        "40,9",
        "79,1"
      ],
      1,
      "A düzeltmesi yaklaşık −19,1 dB."
    ],
    [
      "FAST zaman sabiti?",
      [
        "1 s",
        "10 s",
        "0,125 s"
      ],
      2,
      "FAST kısa değişimlere daha hızlı tepki verir."
    ],
    [
      "SLOW ne yapar?",
      [
        "Zaman tepkisini yumuşatır",
        "Frekansı düşürür",
        "Sesi kısar"
      ],
      0,
      "Enerji benzeri kare büyüklüğün süzülmesi daha yavaştır."
    ],
    [
      "HOLD sırasında canlı model?",
      [
        "Durdurulur",
        "İlerleyebilir",
        "Sıfırlanır"
      ],
      1,
      "Yalnız gösterge anı saklanır."
    ],
    [
      "MAX zaman ağırlıklı değer ne değildir?",
      [
        "Gösterge maksimumu",
        "Oturum değeri",
        "Anlık basınç tepesi"
      ],
      2,
      "Zaman ağırlığı tepeleri yumuşatabilir."
    ],
    [
      "BL'nin görevi?",
      [
        "Ekran ışığı",
        "A filtresi",
        "Ses kaynağı"
      ],
      0,
      "Matematiksel ses modelini değiştirmez."
    ],
    [
      "İdeal mesafe iki kat?",
      [
        "+6 dB",
        "−6,02 dB",
        "−20 dB"
      ],
      1,
      "Basınç 1/r ile azalır."
    ],
    [
      "Tek dBA ile ortam uygunluğu kesinleşir mi?",
      [
        "Evet",
        "Her zaman",
        "Hayır"
      ],
      2,
      "Süre, yöntem, kalibrasyon ve geçerli kurallar gerekir."
    ],
    [
      "Bu sanal laboratuvar neyi yapmaz?",
      [
        "Gerçek gürültü üretmez veya ölçmez",
        "Matematik hesaplar",
        "Kayıt karşılaştırır"
      ],
      0,
      "Gerçek ses ve mikrofon erişimi yoktur."
    ]
  ],
  "steps": [
    "Pil durumunu kontrol et",
    "Cihazı aç",
    "A/Z ağırlığını seç (kitapta dBA)",
    "Mikrofon yönünü güvenli sanal konumda doğrula",
    "Kararlı model değerini bekle",
    "FAST veya SLOW seç",
    "MAX/MIN ile uç değerleri incele",
    "HOLD ile göstergeyi sakla ve not al",
    "BL ile ekran ışığını değiştir",
    "Farklı ölçüm noktalarını karşılaştır",
    "Cihazı kapat"
  ],
  "sources": [
    [
      "OSHA teknik kılavuzu: frekans ve zaman ağırlığı",
      "https://www.osha.gov/otm/section-3-health-hazards/chapter-5"
    ],
    [
      "A ağırlığı bağıntısı (teknik makale)",
      "https://www.sciencedirect.com/science/article/pii/S0263226825020792"
    ]
  ]
};
