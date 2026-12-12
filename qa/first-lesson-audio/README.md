# Birinci ders: doğal ses kayıtlarını bütünleştirme aracı

Bu araç **ses üretmez**. Kullanıcıya kurulum veya teknik işlem yüklemek için değildir; geliştirme ortamında, gerçek profesör ses kayıtları elde edildiğinde uygulanır. Ücretsiz, çevrimdışı ve Node.js yerleşik modülleriyle çalışır. Uygulama çalışma anında Node.js gerektirmez.

Girdi: kanonik 26 paragraf için aynı anlatıcının tek tek dinlenmiş, başı/sonu kesilmemiş 24 kHz mono PCM16 WAV kayıtları (dosya adı paragraf kimliği + .wav). Her dosyaya yeterli doğal başlangıç ve bitiş payı bırakılır. review.json gerçek ses kimliğini, yeniden dağıtım hakkını, kayıt kaynağını, dinleyen kişinin kimliğini ve tarihini içerir. Her klip için kanonik id, birebir text, gerçek SHA256, listenApproved, naturalTurkish, completeWords, correctPronunciation ve naturalProsody (yalnız dinleyerek doğrulandıysa true) gerekir. Kayıtların doğal konuşma kalitesi ve lisansının doğruluğu bu araçla otomatik kanıtlanamaz. Örnek onay verisi üretimde kullanılmaz.

Geliştirici komutu: node qa/first-lesson-audio/assemble.cjs INPUT NEW_STAGE

Çıktı yalnız yeni hazırlık dizinine yazılır: audio/first-professor.wav, first-recording-manifest.js, review-evidence.json. Gerçek PCM örnekleri değiştirilmez, yalnız ölçülü sessizlik eklenir. Paragraf süreleri gerçek örnek sayısından hesaplanır; kelime zamanlaması uydurulmaz. Mevcut kayıt oynatıcı manifesti doğrular. SHA256 ve boyut kaydedilir. Aday gerçek tarayıcıda baştan sona ve bölüm bazında dinlenmeden, yeniden dağıtım hakkı doğrulanmadan, kullanıcı nihai ses kalitesini onaylamadan tamamlandı sayılmaz.

Şu anda gerçek ses dosyası yok; mevcut çalışma zamanı manifesti AWAITING_APPROVED_AUDIO olarak kalır. Test amaçlı PCM fixture'ları konuşma veya kayıt değildir, repoya eklenmemiştir.
