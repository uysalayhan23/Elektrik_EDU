# GitHub öncelikli kazanım güvencesi — V1.0

Kullanıcı talimatı: 16.12.2026. Mevcut §0.8, §0.9 LOCKED ve Altın Referans hükümlerini değiştirmeden uygulanır. Bu belge bir otomasyon veya iş akışı değişikliği değildir.

## Zorunlu teslim yöntemi

1. GitHub ana depo tek yetkili geliştirme kaynağıdır. GPT Library yalnız geçici çalışma alanı/ikincil kurtarma kopyasıdır; tek kalıcı kaynak olamaz.
2. Her geliştirme turunda önce mevcut main ve önceki teslim envanteri okunur. Yeni ders, indeks, kod, özgün CGI, animasyon, ses ve ilgili test/kanıtların gerçek dosyaları aynı turda kalıcılaştırılır. Büyük işlerde anlamlı, çalışır ara teslimler yapılır; yalnız son sürümü beklemek yoktur.
3. Metin ve binary dosyalar için ad, yol, boyut, SHA256 (mevcut baytlar erişilebilir ise) ve Git blob kimliği kaydedilir. Gerçek kaynak dosyasının depoda bulunması şarttır; başlık/bağlantı/manifest tek başına kaynak teslimi değildir.
4. Önceki kazanımlar, özellikle onaylı referanslar ve LOCKED dosyaları, karşılaştırmalı olarak korunur. Bir dosyanın yerine başka sürüm konması açıkça kaydedilir. Silme, force push, yeni dal, PR, Actions veya otomasyon değişikliği için mevcut izin politikası aynen geçerlidir. Main güncellemesi beklenen HEAD kontrolü ve non-force ile yapılır.
5. Her tur sonunda uzak main tekrar okunur. Yeni/değişen dosyaların kimlikleri, bağımlılıkları ve önceki kaynakların korunması doğrulanır. Ana uygulama bağlantısı ve çalıştırılabilir paket ayrı kabul kapılarıdır; kaynak aktarımı native kabul veya fotogerçekçi kalite anlamına gelmez.
6. Aktarım engeli varsa aynı turda açıkça dosya adı, boyutu, nedeni ve doğrulanabilir kurtarma kopyası belirtilir. Kullanıcıya gerekiyorsa yalnız eksik kaynakların manuel yükleme adımı verilir. Bir sonraki geliştirme grubundan önce açık aktarım kaydı uzlaştırılır. Kopya doğrulanmadan geçici dosya silinmez.
7. Yayın hakkı doğrulanmamış üçüncü taraf görselleri veya kitap PDF'leri kamuya açık depoya yeniden yayımlanmaz. Kullanıcı özel erişimli depo veya yetkili saklama alanı kullanmalıdır. Özel görünürlük tek başına telif izni değildir. Depo görünürlüğü ve erişim değişikliği ayrı kullanıcı kararıdır.
8. Uzak kaynak doğrulaması, gerçek Windows/Edge kabulü, doğal ses ve fotogerçekçi CGI ayrı durumlarla raporlanır. Eksik kaynaklar için tamamlandı ifadesi kullanılmaz. Verilerin mutlak kayıpsızlığı garanti edilemez; düzenli Git geçmişi, doğrulanmış yedek ve tekrar okunabilir envanter riski azaltır.

## Başlangıç kanıtı

- Kullanıcının görsel yüklemesi: 7756e4d28274beda9a937b17a998bda68ff4c1f7
- 131/131 görsel: dosya adı, byte boyutu ve Git blob kimliği üzerinden V28 yerel arşiviyle birebir manifest eşleşmesi.
- Önceki 1.713/1.713 Git blob değişmedi.
- Manifest: V28_VISUAL_ASSET_MANIFEST.json (bu klasör).
- Bir adet ek `assets/silinecek` işaret dosyası bulundu; kullanıcıdan açık silme talimatı gelmediği için korunmuştur.
- Depo kontrol anında public; yayın hakkı ve özel görünürlük konusu kullanıcıya bildirildi.
- 75 ders, 203 bölüm, 220 soru ve 1.411 ek indeks kaydı önceki kaynaklarından korunur. Doğal ses üretimi, tam CGI, eksik kitap indeksleri ve Windows kabulü açık.

Her tur kısa teslim özeti: main SHA, gerçek yeni kaynaklar, önceki kaynak koruması, açık aktarım engelleri ve kısa devam promptu.
