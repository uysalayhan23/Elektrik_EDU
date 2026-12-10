window.EDU_R26={
  "id": "edu9-tee-3-2-1-2",
  "title": "Matkap Uçları ve Merkezleme Atölyesi",
  "goals": [
    "Dört uç türünü kesici baş ve malzeme ilişkisiyle ayırt etmek",
    "Sap, kesici baş ve helisel kanalların işlevini açıklamak",
    "Noktanın üç bölümünü ve merkezlemenin amacını tanımak",
    "100 × 20 mm lamada Ø10 mm için merkez konumu ve kenar payını hesaplamak",
    "Altı kaynak güvenlik kuralını sanal uygulamada gerekçeleriyle değerlendirmek"
  ],
  "sections": [
    [
      "Makineden kesici takıma",
      "R25'te motorun dönmesini mil ve mandrenle uca aktarmıştık. Ancak makine tek başına delik oluşturmaz: malzemeyle temas eden kesici takımın biçimi de önemlidir. Kitap s.65 matkap ucunu dönerken malzemeden talaş kaldıran takım olarak tanıtır; karbonlu çelik ve yüksek hız çeliği (HSS) örneklerini verir. Ucun sapı mandrende tutulur, kesici bölüm malzemeye etki eder. Devir ve ilerleme seçiminin uygun olması gerekir; gerçek değerler bu dersin ideal modelinden çıkarılamaz."
    ],
    [
      "Helisel kanal ve çap",
      "Burgulu uçtaki spiral kanallar talaşın kesme bölgesinden uzaklaşmasına yardımcı olur. Sanal modelde iki karşılıklı oluk, silindirik gövde üzerinde gerçekten oyuk yüzey olarak oluşturuldu. Ucun çapı D, yarıçapı D/2'dir. İdeal daire alanı A=π(D/2)². Ø10 mm için yarıçap 5 mm, alan yaklaşık 78,54 mm². Oluk geometrisi, kesici ağız bilemesi ve gerçek delik toleransı üreticiye özgüdür. Cam/seramik mızrak uç modelinin gövdesinde helisel kanal yok; bütün uçların aynı yapıda olmadığını gör."
    ],
    [
      "Ahşap ucu — Görsel 3.8a",
      "Ahşap, MDF ve sunta örneklerinde kitap merkezleme iğnesini vurgular. Modelde merkezde ileri uzanan sivri çıkıntı, iki dış kesici çıkıntı ve oluklu gövde farklı renklerde gösterilir. Merkez iğnesi başlangıç konumunu korumaya yardımcı olur; tek başına doğru delik veya güvenlik garantisi değildir."
    ],
    [
      "Beton ucu — Görsel 3.8b",
      "Tuğla, beton ve taş için kaynak sert karbür plakalı uç örneğini anlatır. Modelde geniş yassı plaka, gövdenin ucunda ayrı altın renkli parça olarak görülür. Kitap bu uçların genellikle darbeli matkaplarla kullanıldığını söyler; her duvar, uç ve makine için darbe zorunlu değildir. Burada darbe veya gerçek malzeme kırılması simüle edilmez."
    ],
    [
      "Metal ucu — Görsel 3.8c",
      "HSS, yüksek hız çeliği anlamına gelir. Kitap çelik ve alüminyum gibi metallerde yaygın helisel uçları örnekler. İdeal metal ucunun konik başı ile iki helisel oluğu diğerlerinden ayrılır. HSS etiketi gerçek hız sınırı vermez; çap, malzeme ve takım üreticisinin önerileri gerekir. Kesici uç geometrisi bu dersin özgün görselidir, imalat çizimi değildir."
    ],
    [
      "Cam ve seramik — Görsel 3.8ç",
      "Sert ve kırılgan yüzeyler için kaynak özel sivri uç biçimini, düşük devir ve darbesiz kullanım ilkesini anlatır. Modelde yassı mızrak başı ve düz sap var. Her cam veya seramik ürün delinmeye uygun değildir; örneğin temperli camı sonradan delmeye çalışmak tehlikelidir. Burada yalnız uç biçimi karşılaştırılır; gerçek işlem yapılmaz."
    ],
    [
      "Nokta ve merkezleme",
      "Metal yüzeyde hedef koordinatı çizgilerle belirlemek ile o noktada küçük bir çukur oluşturmak farklı aşamalardır. Kitap nokta el aletinin sivri ucu, tutulan gövdesi ve darbenin uygulandığı başını tanıtır. Noktanın bıraktığı küçük çukur matkap ucunun ilk konumunu bulmasına yardımcı olur. Sanal animasyonda alet yaklaşır, çukur görünür ve alet geri çekilir; gerçek çekiç darbesi, kuvvet veya malzeme deformasyonu hesaplanmaz. Nokta ile matkap aynı takım değildir."
    ],
    [
      "100 × 20 mm lama — kaynak etkinliği",
      "Kitap s.66'da 100 × 20 mm demir lama üzerinde Ø10 mm delik merkezi işaretlemeyi ister; merkez koordinatını vermez. Bu özgün görevde sol uç x=0, ön kenar y=0 ve hedef x=50, y=10 mm seçildi. 10 mm çapın yarıçapı 5 mm. İdeal dairenin en küçük kenar payı min(x,100−x,y,20−y)−5. Merkezde pay 5 mm olur. Bu geometrik pay dayanım veya güvenli delme sınırı değildir."
    ],
    [
      "Merkez hatası ve teşhis",
      "İşaret x,y ile hedef (50,10) arasındaki farklar Δx=x−50, Δy=y−10. Düzlemde merkez hatası e=√(Δx²+Δy²). Örneğin (53,6) işareti için farklar 3 ve −4 mm, hata 5 mm; kenar payı 1 mm. Daire dışarı taşıyorsa sanal işaretleme engellenir. Tam kenar teğeti de görevde reddedilir. Pozitif payı olan yanlış merkez kaydedilebilir ve teşhis edilir; seçilen 0,5 mm görev toleransı kitap veya imalat standardı değildir."
    ],
    [
      "Tezgâh güvenliği — s.66",
      "Kaynak altı önlem verir: dar veya lastikli kollu iş kıyafeti, iş parçasının uygun bağlanması, hasarlı/körelmiş ucun kullanılmaması, koruyucu gözlük, hareketli bölümlere dokunmama, bez/üstüpü yerine fırçayla temizlik. Temizlik yalnız makine durdurulup güvenli duruma getirildiğinde, yetkili gözetiminde yapılır. Sanal kontrol listesi gerçek risk değerlendirmesinin yerine geçmez. Dönen takımda eldiven ve gevşek kıyafet dolanma riski doğurabilir."
    ],
    [
      "Gözlem ve sonraki konu",
      "Dört uç türünü döndürerek başlarını karşılaştır. Seçili malzeme ile kitap örneğinin eşleşmesini açıklayabilir, ardından metal lama görevini yapabilirsin. Sanal işaretlemeyi tamamladıktan sonra merkez farkı ve geometrik payı kontrol et. Sonraki R27 konusu pançlar; geniş dairesel boşluklarda merkez kılavuzunun neden önemli olduğu tekrar karşımıza çıkacak."
    ]
  ],
  "cues": [
    [
      "intro",
      "Kesici takım",
      "Motoru ve mandreni önceki dersten biliyoruz. Bu kez malzemeye temas eden uca yakından bakıyoruz. Ucun biçimi işlevini anlamamıza yardım ediyor."
    ],
    [
      "flute",
      "Helisel kanallar",
      "Burgulu ucun üzerindeki iki spiral kanalı görüyorsun. Talaşın kesme bölgesinden uzaklaşmasına yardım ediyorlar. Mızrak biçimli uçta aynı oluk yapısı yok."
    ],
    [
      "wood",
      "Ahşap",
      "Merkezdeki ince iğne ahşap ucunu tanımayı kolaylaştırıyor. Dıştaki kesici çıkıntılar da merkez iğnesinden ayrı görev görüyor."
    ],
    [
      "concrete",
      "Beton",
      "Beton ucunun başındaki sert karbür plakaya bak. Metal ucunun konik başından farklı. Kitap darbeli makineleri örnekliyor, ama her durumda darbe kullanılır demiyor."
    ],
    [
      "metal",
      "Metal",
      "Metal ucunda konik baş ve helisel oluklar var. HSS ifadesi yüksek hız çeliğini anlatıyor. Bu ad tek başına uygun çalışma hızını belirlemez."
    ],
    [
      "glass",
      "Cam ve seramik",
      "Bu uç daha yassı ve mızrak biçiminde. Kırılgan malzemeler için kaynak darbesiz ve düşük devirli kullanım ilkesini anlatıyor. Gerçek işlem yapmıyoruz."
    ],
    [
      "diameter",
      "Çap ve yarıçap",
      "On milimetre çap demek, merkezden kenara beş milimetre demek. Deliğin iş parçasında nereye sığacağını hesaplarken bu yarıçapı kullanacağız."
    ],
    [
      "punch",
      "Nokta",
      "Nokta, matkap ucundan farklı bir el aleti. Baş, gövde ve sivri uçtan oluşuyor. Küçük merkez çukuru başlangıç konumuna yardımcı oluyor."
    ],
    [
      "task",
      "Kitap etkinliği",
      "Kitap yüz milimetreye yirmi milimetrelik lama ve on milimetre çapında bir delik istiyor. Konumu vermediği için bu deneyde tam ortayı seçtik."
    ],
    [
      "coordinates",
      "Koordinat",
      "Sol uçtan elli, ön kenardan on milimetre ölçersek örnek hedefe ulaşırız. Bir çizgi tek başına iki boyutlu konumu belirlemeye yetmez."
    ],
    [
      "error",
      "Merkez farkı",
      "Elli üçe altı noktasında üç ve eksi dört milimetre fark var. Pisagor bağıntısıyla merkez hatası beş milimetre çıkar. Deliğin çapı değişmese de yeri değişiyor."
    ],
    [
      "edge",
      "Kenar payı",
      "Merkez kenara çok yakınsa dairenin bir bölümü parçanın dışına taşabilir. Bu hesap sadece geometrik sığmayı gösterir, parçanın dayanımını değil."
    ],
    [
      "safety",
      "Hazırlık",
      "Dar kollu kıyafet, bağlama, sağlam uç, gözlük ve dönen kısımlara dokunmamak kaynak kuralları. Bunları sanal görevde ayrı ayrı doğruluyoruz."
    ],
    [
      "clean",
      "Temizlik",
      "Kitap bez yerine fırça kullanmayı anlatıyor. Temizlik, tezgâh durup güvenli duruma getirildikten sonra yapılır. Ekrandaki seçim gerçek çalışma yetkisi değil."
    ],
    [
      "next",
      "Pança geçiş",
      "Merkez konumunu doğru belirlemek, büyük dairesel kesicilerde de önemli. Sonraki derste panç ve merkez kılavuzunu inceleyeceğiz."
    ]
  ],
  "questions": [
    [
      "Matkap ucunun görevi?",
      [
        "Malzemeden talaş kaldırmak",
        "Motoru beslemek",
        "Boy ölçmek"
      ],
      0,
      "Kesici takım malzemeye etki eder."
    ],
    [
      "Helisel kanal neye yardımcı olur?",
      [
        "Mil devrini artırmaya",
        "Talaş uzaklaşmasına",
        "Gözlük seçimine"
      ],
      1,
      "Kanal talaş için çıkış yolu sağlar."
    ],
    [
      "Ahşap ucunun kaynak özelliği?",
      [
        "Karbür yassı plaka",
        "Düz mızrak",
        "Merkezleme iğnesi"
      ],
      2,
      "Görsel 3.8a."
    ],
    [
      "Beton ucunun özelliği?",
      [
        "Karbür plaka",
        "Mikrometre tamburu",
        "Cetvel ölçeği"
      ],
      0,
      "Kaynak sert plaka örneğini verir."
    ],
    [
      "HSS ne demek?",
      [
        "Hız sensörü",
        "Yüksek hız çeliği",
        "Hassas sap"
      ],
      1,
      "Metal uçlarda yaygın takım malzemesi."
    ],
    [
      "Cam/seramik için kaynak ilkesi?",
      [
        "Darbeyi artır",
        "Her camı del",
        "Darbesiz, düşük devir"
      ],
      2,
      "Kırılgan malzeme için kaynak ilkesi."
    ],
    [
      "Ø10 mm yarıçap?",
      [
        "5 mm",
        "10 mm",
        "20 mm"
      ],
      0,
      "Çapın yarısı."
    ],
    [
      "Ø10 mm ideal alan?",
      [
        "100π",
        "25π mm²",
        "10π"
      ],
      1,
      "πr²."
    ],
    [
      "Noktanın başı?",
      [
        "Çukuru doğrudan açan sivri uç",
        "Gövdenin ortası",
        "Darbenin uygulandığı bölüm"
      ],
      2,
      "Uç, gövde, baş ayrı görevler."
    ],
    [
      "Kitap merkez koordinatı veriyor mu?",
      [
        "Hayır, 50/10 özgün örnek",
        "Evet 50/10",
        "Evet 10/50"
      ],
      0,
      "Kitap yalnız lama ve çapı verir."
    ],
    [
      "100×20 lama geometrik ortası?",
      [
        "20,100",
        "50,10",
        "100,20"
      ],
      1,
      "İki boyutun yarısı."
    ],
    [
      "(53,6) ile (50,10) farkının büyüklüğü?",
      [
        "7 mm",
        "1 mm",
        "5 mm"
      ],
      2,
      "√(3²+4²)=5."
    ],
    [
      "50,10 merkezinde Ø10 kenar payı?",
      [
        "5 mm",
        "10 mm",
        "0 mm"
      ],
      0,
      "En yakın kenara 10 mm, yarıçap 5 mm."
    ],
    [
      "50,4 merkezinde kenar payı?",
      [
        "4 mm",
        "−1 mm",
        "5 mm"
      ],
      1,
      "4−5=−1, daire taşar."
    ],
    [
      "İş parçası bağlanmamışsa?",
      [
        "Çalıştır",
        "Elle tut",
        "Sanal hareketi engelle"
      ],
      2,
      "Kaynak bağlama zorunluluğu."
    ],
    [
      "Körelmiş veya hasarlı uç?",
      [
        "Kullanılmaz",
        "Hız artırılır",
        "Bezle tutulur"
      ],
      0,
      "Takım kontrolü gerekir."
    ],
    [
      "Temizlik hangi koşulda?",
      [
        "Dönerken bezle",
        "Durdurulmuş güvenli tezgâhta fırça",
        "Dönerken fırça"
      ],
      1,
      "Kaynak fırça, ek güvenlik durdurma."
    ],
    [
      "Pozitif geometrik kenar payı neyi kanıtlamaz?",
      [
        "Dairenin sınır içinde kaldığını",
        "Yarıçap hesabını",
        "Gerçek parça dayanımını"
      ],
      2,
      "Dayanım ve güvenlik ayrı değerlendirilir."
    ]
  ]
};
