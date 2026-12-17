# Özgün EDU arşiv kurtarma — V20 / V28 / V29
17.12.2026. GitHub öncelikli kazanım güvencesi V1.0. Bu klasör tarihsel kaynakları arşivler; aktif uygulama, LOCKED standartları ve yayın koşulları değişmez.

- V20: 187 özgün dosyanın 154'ü main tabanında aynen mevcut; 31 özgün kod/devir dosyası arşive birebir eklendi. Kalan iki gömülü görselli JS dosyası, özgün metin şablonları ve mevcut 14 varlığın doğrulanmış baytlarından tam olarak oluşturulur. Özgün iki JS blobu doğrudan public depoya eklenmemiştir.
- V28: 131 özgün görsel aynen mevcut; 2 özgün metadata/okuma dosyası arşivlendi.
- V29: Orijinal_V20 dizini 187/187 V20 ile aynı; 5 özgün bütünleştirme yardımcısı arşivlendi. Tarihsel betikler aktif başlatma dosyaları değildir.
- Arşiv ZIP'lerinin SHA256 kimlikleri ve bütün dosyaların yolu, boyutu, SHA256, Git blob kimliği, kaynak yolu ve gerekiyorsa sabit commit/yeniden oluşturma reçetesi ARCHIVE_MANIFEST_V20_V28_V29.json içindedir.
- Public depoya yeni görsel/kitap PDF baytı eklenmemiştir. 14 görselin tamamı önceki main'deki varlıklarla birebir olup kopyalanmadan bağlanmıştır. Yayın hakkı doğrulanmamış içeriklere ilişkin mevcut kısıt sürer.
- restore_archive.py geliştirici tarafında, Python 3 ve kaynak repo ile çalışır; kullanıcı kurulumu veya yeni otomasyon gerektirmez. Örnek: `python3 docs/edu-recovery/historical/archives/restore_archive.py V20 /yeni/kurtarma/klasoru`. Hedef varsa işlem durur; mevcut dosya silinmez veya üzerine yazılmaz. Kaynak path değişirse sabit base commit kullanılır.
- Yerel geri yükleme: V20 187/187, V28 133/133, V29 192/192 dosya adı ve ham bayt eşitliği PASS; üç özgün ZIP CRC PASS. Bu kontrol yeniden üretilen dosya içeriği içindir, ZIP kapsayıcısının sıkıştırma/entry metadata baytlarının aynısını veya uygulamanın Windows/Edge/CGI/ses kabulünü iddia etmez.
- Önceki V20_ORIGINAL_FILE_AUDIT.json tarihsel denetim olarak korunur. Bu manifest sonraki gerçek kurtarma kaynaklarını içerir; eski denetim tarihi değiştirilmez.
