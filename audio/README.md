# Elektrik EDU — yerel ses arşivi

Üretilmiş kişisel sesler `audio/<sınıf>/<kitap-kodu>/<konu-kimliği>/` altında saklanır. Birinci ders: `audio/9/temel-elektrik-elektronik/edu9-tee-1-1-1/`.

Ana dashboard → Ses ayarları → Kaynak klasörünü seç / mevcut sesleri al: ilk kullanımda `index.html`, `BASLAT.bat` ve `app/` bulunan Elektrik EDU kök klasörünü seç. Tarayıcı izin verirse klasör tanıtıcısı IndexedDB'de saklanır. Sonraki kullanımda aynı klasör tekrar açılır, izin gerekiyorsa tarayıcı sorar. Başka klasör seç düğmesi mümkünse son klasörden başlar. Tarayıcı file:// veya depolama erişimini engellerse elle seçim / ZIP kullanılabilir; kesin bir Windows klasör yolu zorlanamaz.

`local-recording.js` ve `local-<sha256>.wav` atölye tarafından üretilir. Elle kopyalama gerekli değildir. Eski `app/r4/audio/` etkin sesleri okunur; tam paket merkezi hedefe yazılıp geri okunduğunda önceki etkin eski işaretçi ve WAV doğrulanarak kaldırılır. İlgisiz dosyalar ve eski bağımsız yedekler korunur. Yeni kayıt başarısız olursa eski aktif ses silinmez. Git ignore kişisel kayıtları kapsar; yayın hakkı doğrulanmadan GitHub'a yüklenmez. Bu dizinde üretim yapılmış bir ses yoktur.
