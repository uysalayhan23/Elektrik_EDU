# Önceki EDU arşivleri — özgün dosya kurtarma
17.12.2026. 25 erişilebilir ZIP kopyasında 20 farklı arşiv SHA256 kimliği ve 5 birebir ZIP tekrarı. İnceleme, V3–V19 ve V19 yerel bütünleşme; V8'in iki farklı özgün arşivi ayrı korunur. 1.345 farklı arşiv içi dosya kaydı / 227 benzersiz Git blob kimliği.
- 177 benzersiz kaynak önceki GitHub ağacında birebir mevcut.
- 48 benzersiz eksik kaynak gerçek özgün baytlarıyla arşivlendi: 41 kod/devir + 7 geçmiş proje CGI görseli. Görseller V3/V4/V8 devre prototiplerine ait, tarihsel taslak ve aktif kabul değildir.
- İki gömülü görselli kaynak, V20'deki metin şablonu ve 14 zaten mevcut özgün varlık ile tam aynı baytları üretebilir. Yeni kitap görseli/PDF/ses yayımlanmadı.
- EARLIER_ARCHIVE_MANIFEST.json dosya yolu, byte, SHA256, Git blob, kaynak konumu ve arşiv kimliği: aynı isimli farklı ZIP kopyaları ayırt edilir. Kaynaklar gerektiğinde sabit commit üzerinden alınır.
- Geliştirici geri yükleme: `python3 docs/edu-recovery/historical/archives/restore_earlier.py --list` ardından gösterilen anahtarla `python3 docs/edu-recovery/historical/archives/restore_earlier.py ARSIV_ANAHTARI YENI_KLASOR`.
- 20/20 arşiv yerel CRC PASS; 1.345/1.345 dosya yolu ve ham bayt eşitliği PASS. ZIP kapsayıcı baytları (sıkıştırma ve metadata) yeniden üretilmez. Uygulama kaynakları, testler, görüntü/ses ve yayın kapıları değiştirilmedi.
- Kapsam sadece bu sohbette kimliği ve baytları erişilebilir 25 ZIP kopyasıdır; başka konuşmalardaki veya arşiv dışındaki tekil dosyaların tamamına ilişkin iddia yoktur.
