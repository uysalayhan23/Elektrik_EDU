# Elektrik EDU — Mesleki Eğitim Anayasası V3.0 LOCKED
2026-12-09 | uysalayhan23/Elektrik_EDU | main

## 0. Bağımsız uygulama — üstün ve bağlayıcı kullanıcı kararı
Tek aktif repo uysalayhan23/Elektrik_EDU, yalnız main. DevreTasarimStudyo salt okunur tarihsel kaynaktır; orada EDU adına yazım, silme veya otomasyon değişikliği yapılmaz. Önceki V2.0 maddeleri, §17 özgün kapak ve §18 doğal Türkiye Türkçesi sesli öğretmen dahil, eğitim ve koruma açısından eksiksiz bağlayıcıdır. Yalnız eski DTS repo konumu, ortak dashboard ve DTS'ye özgü kabul/orkestrasyon bağımlılığı bu §0 ile bağımsız mimariye uyarlanır. DTS'nin ANA/LAB/SEC/SEN, Golden, SC331/SC147 ve diğer kilitleri kendi depolarında korunur. Kullanılacak DTS bileşenleri izin, kaynak commit/blob ve bağımsız çalışma doğrulamasıyla aktarılır. Yeni uygulama DTS runtime'ına bağımlı olmayacak.
Kanonik belgeler PROJECT_MANIFESTO.md, AGENTS.md, NEXT_TASK.md, MIGRATION.json. docs/EDU_MANIFESTO_LOCKED.md ve docs/edu-recovery/NEXT_TASK.md tarihsel özgün kayıtlardır; güncel yetki değildir. Her tur canlı Elektrik_EDU HEAD/tree/parent, kaynak ve sahiplik denetimi, üç yönlü karşılaştırma, expected-HEAD, force:false, [skip ci] ve uzak readback zorunlu. Tek repo/main, bağımsız eğitim dashboardu, çevrimdışı açılış, öğrenciye özel kayıtlar, gerçek CGI, Türkçe öğretmen ve konu bazlı kalıcı teslim. Önceki dört DTS kartını yeniden üretme. Bağımsız runtime ve gerçek kabul sağlanmadan ders bitmiş ilan etme.
Kullanıcının PDF ve tüm kazanımların repoda korunması talebi bağlayıcıdır. Yeni depo public; hakları doğrulanmış özgün PDF/kapak/ses baytlarını fiziksel arşivle, kaynak SHA256 ve uzak byte eşitliğini doğrula. Kamuya yeniden dağıtım hakkı doğrulanmamış kaynakları yükleme; hak/erişim engelini ve kaynak kimliğini kaydet. Repo görünürlüğünü izinsiz değiştirme; özel depo da tek başına çoğaltma izni sağlamaz. Katalogdaki 44 kitabın kimliklerini, 5 arşiv kaydını ve 2 kesik arşiv durumunu koru. Hash kaydı fiziksel PDF teslimi değildir.
Work/Codex/Actions/PR/yeni dal/force-push/izinsiz silme/ücretli hizmet/otomasyon değişikliği yasak. Kullanıcıdan cihazına kurulum isteme. TESPİT ET → ÜRET → GELİŞTİR → DOĞRULA → REPOYA TESLİM ET.
Aşağıdaki önceki manifesto ve kullanıcı ses standardı tarihsel ifadeleriyle korunur. §0 yalnız repo konumu/bağımsızlık çelişkilerinde önceliklidir.




## 0.10. NİHAİ ÜRETİM MANİFESTOSU — kullanıcının kesin kapsam ve sapmama kararı (LOCKED)

**Üstün uygulama ilkesi:** Aşağıdaki kararlar, bu manifestonun önceki bağlayıcı hükümleri ve atıf yapılan LOCKED belgelerle birlikte, Elektrik_EDU'nun mevcut ve gelecekteki tüm üretimlerinin değiştirilemez sınırıdır. Bunların dışında alternatif arayüz, öğretim yöntemi, görsel dil, özellik, laboratuvar, kapsam veya geliştirme rotası üretilmez. Onaylı ALTIN REFERANS yeniden tasarlanmaz. Belirsizlik/çelişki/teknik engel varsa kendi kendine yeni karar verilmez; kullanıcıya açıkça bildirilir. Kullanıcı açıkça değiştirmedikçe bu kural geçerlidir.

### Bağlayıcı 20 karar ve kanonik kaynakları

1. **Tek bağımsız repo:** `uysalayhan23/Elektrik_EDU`, yalnız `main`; DTS tarihsel kaynak, bağımsız uygulama. Kaynak: bu dosya §0.
2. **14 yaş pedagojisi:** Sade, kademeli, güçlü görsel destekli ve yanlış anlamayı önleyen anlatım. Kaynak: bu dosya §6 ve §22.
3. **ALTIN REFERANS:** İlk üç rehberli dersin onaylı arayüzü, pedagojik akışı, öğretmen anlatımı ve CGI etkileşimi korunur; diğer dersler bununla uyumlu geliştirilir. Kaynak: bu dosya §0.2; orada belirtilen özgün commit/blob kimlikleri.
4. **Dokuz aşamalı rehberli öğretim:** Hedef → anlatım → CGI gözlem → rehberlik → tahmin → deney → neden-sonuç → değerlendirme → kazanım. Kaynak: bu dosya §0.1.
5. **Dört zorunlu kalite:** Anlatım, ses, CGI, ekran yönetimi birlikte sağlanır. Kaynak: `docs/edu-recovery/EDU_FOUR_PILLARS_STANDARD_V1.0.md`.
6. **Fotogerçekçi mühendislik CGI:** Doğru fiziksel oran, CAD geometrisi ve PBR malzeme. Kaynak: `docs/VISUAL_STANDARD_V1.0.md`.
7. **Elektriksel doğruluk:** Devre şemaları konuya ve ilgili standartlara uygun olur. Kaynak: `docs/edu-recovery/EDU_CGI_SCHEMATIC_STANDARD_V1.0.md`.
8. **Şema–CGI birebirliği:** Terminal, kablo, bağlantı topolojisi ve elektriksel durum eşleşir. Kaynak: aynı CGI/şema standardı.
9. **Tek durumdan eşzamanlılık:** S1 0/1, kontaklar, lambalar, ölçümler, formüller, anlatım ve animasyon uyumludur. Kaynak: aynı CGI/şema standardı.
10. **Onaylı UI korunur:** Kapsam dışındaki bileşen ve pikseller değiştirilmez; yalnız istenen bölge düzeltilir. Kaynak: aynı CGI/şema standardı madde 8.
11. **Doğal Türkçe öğretmen:** Türkiye Türkçesiyle akıcı ses ve okunan cümle takibi. Kaynak: bu dosya §18, §20, §0.3.
12. **Kesintisiz 3D görünürlüğü:** Formül/panel açılması CGI sahnesini gizlemez; panel ayarı ve taşmasız ekran. Kaynak: dört kalite standardı madde 4.
13. **Kitap sadakati:** Özgün başlıklar, sayfa indeksleri, konu sırası ve ilgili sorular korunur. Kaynak: bu dosya §4, §22.
14. **Ünite sırası:** Bölüm 3 dondurulmuş; 4. ünite öncelikli; 1–3 en sona. Kaynak: bu dosya §0.8 ve §0.1.
15. **R125 pilot ve gerçek kabul:** Kabul edilmemiş çalışma bitmiş sayılmaz; §0.1 sırası ve kapılar korunur. Kaynak: bu dosya §0.1, §0.3.
16. **GitHub kalıcılığı:** Her anlamlı gerçek kazanım aynı turda repoya kaydedilir; GPT Library tek kaynak/arşiv değildir. Kaynak: `docs/edu-recovery/GITHUB_PERSISTENCE_POLICY_V1.0.md`.
17. **Kazanım ve yetki koruması:** Önceki kazanımlar korunur; izinsiz silme, force-push, yeni dal, Work/Codex/Actions/PR ve otomasyon değişikliği yoktur. Kaynak: `AGENTS.md` ve bu dosya §0.
18. **Ayrı kabul:** Windows/Edge, çevrimdışı açılış ve ZIP kabulü ayrı ayrı kanıtlanır. Kaynak: bu dosya §19 ve `README.md`.
19. **Ürün önceliği:** %90 gerçek üretim, %10 zorunlu doğrulama; gereksiz tekrar yok, gerekli kabul kapıları atlanmaz. Kaynak: CGI/şema standardı madde 10.
20. **Değişmez çalışma sırası:** TESPİT ET → ÜRET → GELİŞTİR → DOĞRULA → REPOYA TESLİM ET. Kaynak: `AGENTS.md`.

### 4.1 onaylı arayüzün uygulama kaynakları

- `review/r125/app/simple/unit41.js`: S1 kırmızı O/I rocker, açık/kapalı durum, akım-gerilim-güç hesapları ve CGI/şema durum eşliği.
- `review/r125/app/simple/unit41.html`: 4.1 sayfa iskeleti ve kontroller.
- `review/r125/app/simple/unit41.css`: animasyon ekranı, panel yerleşimi ve boyutlandırma.
- `review/r125/app/simple/simple.css`: genel uygulama arayüzü.

**Kayıt ve kabul ayrımı:** LOCKED metin ne yapılacağını; kaynak kod gerçekte ne yapıldığını; kabul kanıtı sonucun doğrulandığını gösterir. Son onaylı ekran görüntüsü/boyutlandırma ZIP adayının `main` üzerinde bulunduğu ayrıca doğrulanmadıkça kalıcı kabul iddia edilmez. Dosya yolu listesi tek başına piksel eşitliği kanıtı değildir.

**Sapma yasağı ve değişiklik usulü:** Üretim başlamadan ALTIN REFERANS ve ilgili LOCKED kurallar esas alınır; mevcut onaylı kazanımlar değiştirilmez. Bu 20 kararın herhangi birinden sapmak, kendi yorumuyla yeni standart oluşturmak veya kabul edilmemiş ürünü tamamlanmış göstermek yasaktır. Kullanıcının açık yeni talimatı dışında kapsam genişletilmez. Önceki manifesto hükümleri bu bölümle kaldırılmaz; çelişki halinde kullanıcıya sorulur.

## 0.11. NİHAİ ENTEGRASYON VE GÜNCEL MAIN/ZIP YOL HARİTASI — 2026-12-18 (LOCKED)

**Kullanıcının açık ve bağlayıcı kararı:** §0.10'daki 20 karar, §0.2 ALTIN REFERANS, dokuz aşamalı öğretim, dört kalite standardı, elektriksel/CGI doğruluk, görsel standart, kitap sadakati ve tüm mevcut LOCKED hükümleri bundan sonraki her isteğin ve her teslimin temelidir. Kullanıcı yeni bir özellik istediğinde yalnız açıkça istediği kapsamda çalışılır; önceki onaylı tasarım, içerik, davranış, kazanımlar ve koruma kuralları bozulmaz. Çelişki veya teknik engel kullanıcıya bildirilir; kendiliğinden alternatif yol veya yeni standart icat edilmez.

### Zorunlu üretim ve entegrasyon sırası

1. **TESPİT ET:** `Elektrik_EDU/main` canlı HEAD, gerçek çalışan uygulama girişleri, ALTIN REFERANS kaynak kimlikleri, mevcut kazanımlar ve etkilenen dosyalar belirlenir. Eski ZIP veya GPT Library, `main` yerine doğrulanmış güncel kaynak kabul edilmez.
2. **ÜRET:** İstenen değişiklik, ilgili gerçek uygulama kaynaklarına uygulanır. Yalnız `review/`, deneysel aday veya izole demo dosyası değiştirmek **ana uygulama entegrasyonu sayılmaz**.
3. **GELİŞTİR / ENTEGRE ET:** Özellik, kullanıcının ZIP ile açacağı bağımsız uygulamanın gerçek ders/ekran akışında erişilebilir ve çalışır hale getirilir. Paylaşılan özellikler (ör. kullanıcı seçebilir tema renkleri) ilgili onaylı ekranlarda ortak davranışla sunulur; onaylı ALTIN REFERANS görsel/işlevsel düzeni korunur. Tema seçimi: Orijinal, Mavi, Mor, Kehribar, Koyu ve **Pastel Gül**; seçilen tercih mümkün olduğunda yerel tarayıcıda saklanır. Tema yalnız UI renklerini değiştirir; kablo/terminal/elektriksel durum/CGI işaret renklerini değiştirmez.
4. **DOĞRULA:** Asgari gerekli teknik ve görsel kabul, uygulama içi erişim, bağlantıların bütünlüğü, şema–CGI–ölçüm eşliği, önceki kazanımlar ve çevrimdışı/Windows/Edge/ZIP kapıları ilgili teslim kapsamına göre gerçek kanıtla kontrol edilir. Kanıt yoksa PASS/nihai kabul iddia edilmez.
5. **REPOYA TESLİM ET:** Her anlamlı geliştirme **aynı turda**, önceki kazanımları koruyarak, yalnız izinli `main` dalına güvenli commit ile kaydedilir; commit ve uzak dosya readback ile doğrulanır. Yeni dal, PR, force-push, Work/Codex, izinsiz Actions/otomasyon değişikliği veya silme yoktur. Bir engel nedeniyle entegrasyon ya da push tamamlanamadıysa durum açıkça **ENTEGRE EDİLMEDİ / MAIN'E YÜKLENMEDİ** olarak belirtilir; teslim edilmiş gibi gösterilmez.

### ZIP tesliminin tek kaynak ilkesi

- Kullanıcı herhangi bir anda ZIP istediğinde hedef, **güncel `Elektrik_EDU/main` HEAD'inin tüm çalışan uygulama, kitap indeksleri, dersler, CGI/görseller, sesler, stiller, kullanıcı tema seçimi ve onaylı bütünleşik kazanımları içeren** tek bağımsız Windows/Edge/çevrimdışı paketidir.
- ZIP, yalnızca tek bir dersin veya izole inceleme klasörünün arşivi olarak **nihai uygulama ZIP'i** diye sunulamaz. Dosya envanteri, ZIP CRC/SHA256, uygulama giriş noktası ve ilgili gerçek kabul doğrulanır; eksik varlık veya kapalı kabul varsa açıkça bildirilir.
- Kullanıcıdan yerel kurulum istenmez. Ayrı ZIP adayları, geçici çıktılar ve geçmiş artefaktlar `main` üzerinde entegre edilmiş gibi sunulmaz. Eski veya eksik paket güncel tam uygulama olarak etiketlenmez.
- Üretim yalnızca belge güncellemekle tamamlanmış sayılmaz: **gerçek uygulama entegrasyonu + main commit + uzak doğrulama**, her özellik için zorunlu teslim ölçütüdür.

### Mevcut durumun dürüst kaydı

4.1 tema seçenekleri ve Pastel Gül, `review/r125/app/simple/unit41.js` içine daha önce kaydedilmiştir. Bu inceleme yolunun ana uygulama girişlerine bağlandığı ve tüm derslerde çalıştığı **ayrıca doğrulanmadıkça** genel uygulamaya entegre edilmiş kabul edilmez. Önceki boyutlandırma ZIP adayının `main` üzerinde bulunduğu da ayrıca doğrulanmalıdır. Bu açık durumlar çözülmeden tam uygulama kabulü ilan edilmez.

**Değişmezlik:** §0–§0.10, `AGENTS.md`, `docs/edu-recovery/EDU_CGI_SCHEMATIC_STANDARD_V1.0.md`, `docs/edu-recovery/EDU_FOUR_PILLARS_STANDARD_V1.0.md`, `docs/VISUAL_STANDARD_V1.0.md` ve `docs/edu-recovery/GITHUB_PERSISTENCE_POLICY_V1.0.md` korunur. Bu bölüm yalnız kullanıcının açık entegrasyon, güncel main ve bütünleşik ZIP kararını bağlayıcı hale getirir; eski kabul kapılarını kaldırmaz.


## 0.12. 9. SINIF 4. ÜNİTEDEN İTİBAREN ÜÇ AŞAMALI ZORUNLU GELİŞTİRME SIRASI (LOCKED)

**Kullanıcı talimatı (2026-12-18):** 9. sınıf Temel Elektrik-Elektronik müfredatında 4. üniteden başlayarak kitap sırasıyla ileriye doğru tüm uygun konular için önce **Aşama 1'in tamamı**, ardından **Aşama 2'nin tamamı**, en son **Aşama 3'ün tamamı** uygulanır. Konu bazında 1→2→3 şeklinde gidilip diğer konuların arayüzleri yarım bırakılmaz. 1–3. ünitelerin sona bırakılması ve 3. bölümün dondurulması kararları geçerlidir.

**Aşama 1 — Tüm derslerde sade ve onaylı arayüz:** İlk üç rehberli ders ALTIN REFERANS'tır. Gereksiz düğme, link, menü ve paneller aynı anda gösterilmez; ikincil işlevler açılır bölümde bulunur. 3D sahne kalıcı görünür, anlatım okunaklı, kontroller ulaşılabilir, paneller taşmasız ve ayarlanabilirdir. Ders ve sayfa indeksi kitapla eşleşir. Öğrenci tema renklerini Orijinal, Mavi, Mor, Kehribar, Koyu ve Pastel Gül arasından seçebilir; tercihi kalıcıdır. Tema seçimi devre şemasının elektriksel kablo renklerini, CGI fiziksel durumunu veya sembolleri değiştirmez. Her dersin gerçek uygulama girişinde erişim ve görsel uygunluk doğrulanır.

**Aşama 2 — Tüm derslerde cümle cümle pedagojik ve elektriksel içerik:** Her konunun kitap kaynağı, başlık/sayfa/soru kapsamı ve hedef kazanımları belirlenir; öğretmen anlatımı cümle cümle, 14 yaşındaki öğrencinin anlayacağı, yeterince zengin fakat gereksiz ayrıntısız ve neden-sonuç ilişkili düzeye getirilir. Her devre önce terminal/net bağlantı listesi ve ilgili standartlarla elektriksel olarak incelenir. Seri/paralel, polarite, anahtar 0/1, sigorta, ölçüm cihazı ve arıza durumları doğrulanır. Yanlış veya belirsiz şema kabul edilmez; anlatım, soru ve hesaplar devre modeliyle eşleşir.

**Aşama 3 — Tüm derslerde CGI–anlatım–şema %100 uyumu:** Konuya özel CAD/CGI fiziksel bileşenleri ve terminal/kablo topolojisi, Aşama 2'de doğrulanan elektriksel modelle birebir eşleşir. İlgisiz kablo, yanlış bağlantı, havada kalan uç, keyfi terminal veya devreye aykırı animasyon olmaz. Anlatılan cümle, görülen şema, 3D durum, ölçüm, formül ve ses tek gerçek durum modelinden beslenir. Üretici terminal/polarite verisi gerektiğinde kaynak doğrulanır. Görsel güzellik elektriksel doğruluğun yerine geçmez.

**Her aşamanın teslim kuralı:** Gerçek uygulama kaynaklarında entegrasyon, asgari gerekli kabul, aynı turda güvenli `main` commit'i ve uzak readback. Eksik konular, henüz erişilemeyen kaynaklar ve doğrulanmamış görsel kabul açık durum olarak tutulur; tamamlandı sayılmaz. Nihai ZIP yalnız doğrulanmış güncel bütünleşik `main` sürümünden hazırlanır. §0.10–§0.11 ve tüm önceki LOCKED hükümler aynen korunur.


## 0.13. 4.1.1 EKRAN GÖRÜNTÜSÜ — KULLANICI ONAYLI UI GÖRSEL REFERANSI (LOCKED)

**Kullanıcının 2026-12-18 tarihli açık onayı:** “bu UI iyiydi” ve “bu şekilde çalışmaya devam et.” Referans, 4.1.1 *Elektrik devre elemanları*, “Kaynak ve kapalı yol” ekranının kullanıcı tarafından bu konuşmada sağlanan görüntüsüdür (görüntü zamanı 2026-12-18 13:10:43). Bu görüntü, §0.2'deki ilk üç rehberli ders ALTIN REFERANS kararını kaldırmaz; 4. üniteden sonraki derslerin **ekran yerleşimi ve sade kullanım** için somut onaylı örneğidir.

**Değiştirilmeden korunacak görsel hiyerarşi:** (1) üstte ince koyu başlık/kitaplık/sayfa-indeksi şeridi; (2) tek satırda ders bölümü seçimi ve küçük alıştırma/yazı boyutu denetimleri; (3) beyaz ders kartında konu başlığı ve kompakt canlı deney/tahmin/anahtar kontrolleri; (4) geniş yatay alanda **yan yana** sol 3D CGI ve sağ aynı elektriksel durumun şeması; (5) hemen altında okunaklı tek-cümlelik öğretmen anlatımı ve cümle takibi; (6) en altta sabit Dinle/Durdur, ilerleme ve Önceki/Sonraki şeridi. CGI ve şema anlatım veya formül açıldığında kaybolmaz. Taşma ve gereksiz ikinci menü/gezinti şeridi eklenmez.

**Tema özelliğinin konumu:** Orijinal, Mavi, Mor, Kehribar, Koyu ve Pastel Gül, ders üst denetimlerinin yanında kompakt tek seçim olarak bulunabilir; ayrı büyük panel, ikinci navigasyon satırı veya görüntünün ana hiyerarşisini bozan kontroller oluşturulamaz. Tema seçimi CGI, devre şeması, kablo renkleri, S1 0/1 veya ölçüm işaretlerinin elektriksel anlamını değiştiremez.

**Uygulama kapsamı ve sıra:** Önce 9. sınıf 4. üniteden ileri bütün derslerin **gerçek uygulama girişleri** bu yerleşime uyarlanır; §0.12 Aşama 1 tamamlanmadan anlatım/şema ve CGI genel dönüşümü tamamlandı diye işaretlenmez. `review/r125/app/simple/unit41.html`, `unit41.css`, `simple.css` ve `unit41.js` yerleşim inceleme kaynaklarıdır; yalnız bunları değiştirmek tüm derslere entegrasyon sayılmaz. Her dersin gerçek uygulama yolu ve görsel kabulü ayrı kanıtlanır. Kullanıcının paylaştığı ekran görüntüsünün GitHub'da kaynak varlık olarak bulunduğu ayrıca doğrulanmadıkça öyle iddia edilmez.


## 0.14. ALTIN ORTAK DERS ARAYÜZÜ VE DEVAM YOL HARİTASI — KESİN KARAR (LOCKED)

**2026-12-20 kullanıcı onayı:** Kullanıcı Elektrik_EDU uygulamasının genel tema kullanımını ve 4.1.1 ders anlatım ekranını tüm uygulama dersleri için ALTIN ORTAK ARAYÜZ olarak onayladı. Uygulamadaki dersler kendi konu içeriklerini tek kanonik ortak ders arayüzünden açar. Ortak UI değişiklikleri tek merkezden yönetilir ve bağlı derslerde aynı görünür.

**Altın görünüm:** Onaylı genel tema ve üst ders başlığı korunur. Kitap/bölüm indeksi, anlatım başlığı, öğretmenin o anda okuduğu cümle altyazı olarak görünür. Ses ve gezinme kontrolleri düzenli, ilerleme çubuğu sabit ve değerlendirme anlatımın devamında erişilebilir olur. Gereksiz alt menü ve kalabalık düzen eklenmez. Tema, yazı ve kontrol görünümü ortak kaynakta yönetilir.

**3D ve şema yerleşimi:** Konuya özgü 3D CGI sahnesi ile canlı devre şeması ayrı, sınırları belirgin panellerde verimli biçimde kullanılır. Geniş ekranda paneller yan yana ve aralarında açık boşlukla durur. Birbirlerinin üstüne binmez, tek görsel gibi iç içe geçmez. Dar ekranda okunabilir boyutta alt alta dizilir. İki panel eşzamanlı olarak aynı elektriksel ve fiziksel durumu gösterir. Ölçüm/formül bilgileri görünümü örtmeden ayrılmış kompakt alanda yer alır.

**Ders ve pedagojik içerik:** Kitaptaki ana konu, başlık ve sıra korunur. Kitabın doğrulanmış ilgili sayfaları, alt başlıkları, şekilleri, örnekleri, uygulamaları ve kazanımları işlenir. 14 yaşındaki öğrenciye doğal, samimi, doğru ve neden-sonuç ilişkili anlatım yapılır. Anlaşılır gündelik/mesleki örnekler ve sınırları açıklanan metaforlar gerekirse kullanılır. Ek araştırma doğrulanır, kaynağı öğretim içeriğinden ayrıştırılır. Konuşma metni ekranda altyazı olur. İlgili kitap içi ve sonu sorular anlatım sonunda açıklamalı değerlendirme ve gerektiğinde yanlışları tekrar çözme akışına katılır. Kalabalık, yanıltıcı veya konudan kopuk görseller kullanılmaz.

**Görsel ve teknik doğruluk:** docs/VISUAL_STANDARD_V1.0.md V1.0 eksiksiz okunur ve §23, Q1–Q4 ile mevcut elektriksel, fiziksel, pedagojik ve işlevsel kalite hükümleri korunur. CGI, şema, terminal, bağlantı, ölçüm, animasyon, anlatım ve ses aynı doğrulanmış durumu temsil eder. Fotogerçekçi 3D kalite şartı korunur. Kullanıcının estetik onayı, teknik veya Windows/Edge kabulünü geçmiş saymaz.

**Devam yol haritası:** İlk olarak 4.1, 4.1.1 ve 4.1.2 gerçek katalog girişleri ortak kabukta doğrulanıp ortak UI ile konu adaptörü sözleşmesi oluşturulur. Sonra kitap sırasıyla 4.2 ve alt konuları, 4.3 voltmetre, 4.4 ampermetre, 4.5 frekansmetre, 4.6 ölçümleri, 4.7 enerji ölçümü ve ünite değerlendirmesi işlenir. Ardından 5.1 iletken/kablo, 5.2 zil/diyafon, 5.3 aydınlatma/priz ve kitabın devamındaki konulara geçilir. 1–3. üniteler mevcut kapsam kararı gereği en sona bırakılır. Her aşamada eski ders motoru, kayıt, ses, CGI, deney, ölçüm, soru ve öğrenci ilerlemesi korunur; gerçek içerik entegrasyonu ve ilgili işlevler doğrulanmadan ders ortak yapıya taşınmış veya tamamlanmış ilan edilmez.

**Devam kuralı:** Bu yol haritası bundan sonraki geliştirme sırası ve karar standardıdır. Her turdaki somut kazanım, yalnız Elektrik_EDU `main` üzerine beklenen HEAD ile force:false, `[skip ci]` commit ve uzak readback ile kaydedilir. Windows/Edge kullanıcı kabulü olmadan aşama tamamlandı denmez. DTS V3 ANA koordinasyonu ve `docs/dts-integration/PROTOCOL.md` salt okunur kalır. §0.1–0.13, §23, LOCKED hükümler, kalite ve yayın kapıları değişmez. Tamamlanmamış ortak dönüşüm tamamlandı veya donduruldu diye sunulmaz.


## 0.1. Rehberli eğitim önceliği — 2026-12-15 kullanıcı onayı (LOCKED)
Kullanıcı kararı: ONAYLIYORUM. Yeni geliştirme sırasını LOCKED olarak kaydet. R125 kazanımlarını koru. Merkezi dokuz aşamalı rehberli eğitim motorunun gerçek geliştirmesine hemen başla. İlk üç rehberli dersi referans al. R125 pilot ders olsun. Bölüm 3 dondurulmuş kalsın. Motor ve geçmiş ilgili derslerin dönüşümü tamamlanmadan R126'ya geçme.
Bağlayıcı yeni sıra: (1) R125 mevcut 289 dosyalı TEST ONLY ve 11/11 ses/kabul kanıtlarını koru, açık kapıları geçilmiş sayma; (2) ilk üç R4 dersinin gerçek kaynaklarına dayanan merkezi dokuz aşamalı eğitim motoru; (3) R125 pilot gerçek bütünleşmesi; (4) geçmiş ilgili derslerin kayıpsız dönüşümü, Bölüm 3 hariç; (5) bütünleşik kalite/kabul ve aktif yayın, Q1–Q4 ve doğal dinleme/çıktı hakkı/fiziksel GPU/ANA kapıları gerçek kanıtla; (6) ancak bundan sonra R126 s.113. Dokuz aşama: hedef, doğal öğretmen anlatımı, eş zamanlı CGI gözlem, adım adım rehberlik, tahmin, kontrollü deney, neden-sonuç, ölçme-değerlendirme, yeni durumda kazanım doğrulama. Bu değişiklik yalnız geliştirme sırasını değiştirir; kabul standardını, yayın kilidini, §0/§23 ve diğer LOCKED hükümleri gevşetmez. Aktif kaynaklar ve Bölüm 3 değişmeden pasif adaylar üretilebilir. R126 ve toplu dönüşüm, motor/pilot gerçek kabulüne kadar kapalı.


## 0.2. İlk üç rehberli ders ALTIN REFERANS — 2026-12-15 (LOCKED)
Kullanıcının açık kararı: İlk üç rehberli dersin mevcut başarılı arayüzü, pedagojik akışı, öğretmen anlatımı ve CGI etkileşimleri ALTIN REFERANS. Ortak model bu yapıyı bozmadan merkezileştirecek. Dokuz aşamalı motor mevcut yapıyı destekler, yerine geçmez. Merkezi iyileştirmeler kalan tüm uygun derslere uygulanır. R125 pilot; Bölüm 3 dondurulmuş; dönüşüm tamamlanmadan R126 yok. §0.1 sırası ve tüm kabul/yayın kapıları korunur. Altın referans main f5130eddfc71e2c5423fee046da385a7c94431be; app/r4/lesson.html 830cb9353d413ef1265c2296d826fbb178c3debf, app/r4/runtime.js 319eb130833e7b79ec63428b495e5904736758c4, app/r4/lessons.js 9b218b9329c4c6b616834a6dc3281ac8b0ca0c7d, app/guided/guided.css 479e8f878f5ace94481e3fc2439af905f10ccffa, app/r4/first-pilot.css be99797f566be7e6741b4387668bac59a76b3511. Kaynaklar değiştirilmez; ders özgün içeriği, mevcut kayıt ve sesleri korunur. Ortak kabuk R4 öğrenme yolu, başlangıç/keşfet/uygula/pekiştir, yan yana CGI-öğretmen ve sabit ilerleme düzenini kullanır; ders bağlayıcıları canlı model ve kayıt sahipliğini korur. Yalnız gerçek kabul sonrası aktif yayın; Bölüm 3 ve ilk üç referans değişmez. Kullanıcı tam geliştirme yetkisi verdi; Actions gerektiğinde ayrıca açık kullanıcı onayı istenir. Diğer LOCKED sınırları korunur.


## 0.3. Dört temel kalite direği ve tek ekran rehberli eğitim standardı — 2026-12-15 (LOCKED)

Kullanıcının kararı: "bunları standart olarak belirleyelim ve o şekilde devam edelim." İlk üç dersin ALTIN REFERANS düzeni (§0.2), dokuz aşamalı ortak motor (§0.1), V4 33/33 Windows/Edge ve 297/297 dosya kanıtı korunur. Yeni standart bütün uygun geçmiş ve yeni derslerde merkezi olarak uygulanır. R125 pilot, Bölüm 3 dondurulmuş, R126 dönüşüm ve kabul tamamlanmadan açılmaz. Kalite hedefi kabul kanıtı değildir.

**1 — Konu anlatımı:** Kitabın doğrulanmış bütün konu, alt başlık, şekil, örnek, uygulama ve kazanımları kaynak/sayfa iziyle kapsanır. Özgün, çok güçlü ve zengin, 14 yaşındaki öğrencinin anlayabileceği doğal Türkiye Türkçesi; samimi, akıcı, yaşına saygılı öğretmen dili. Ön bilgiden yeni kavrama köprü, gündelik ve mesleki örnek, sade tanım sonra teknik terim, neden-sonuç, birimli adım adım örnek hesap, yanlış kavrayışların giderilmesi, tahmin/deney/yorum ve yeni durumda uygulama. Gereksiz tekrar/dolgu ve kaynaksız iddia yok. Kitabın yerine yüzeysel özet konmaz. Kitap kısa ise özgün doğrulanmış destek eklenir, kaynak ayrımı korunur. Tam ders metni öğretmen panelinde erişilebilir; bölüm veya ders içi geçiş kayıpsız.

**2 — Seslendirme:** Metin doğal vurgu, anlamlı durak, doğru teknik terim ve sayı/birim telaffuzu, samimi ve konu duygusuna uygun öğretmen tonu için yazılır. Tam anlatım metni sağ panelde; o anda gerçekten okunan cümle görünür biçimde gölgelenir, otomatik olarak panel içinde takip edilir. Cümle kimliği, metin sürümü, gerçek kayıt zaman aralığı/kanıtlı cihaz ses sınırı ve CGI odak kimliği eşleştirilir. Duraklat/sürdür/tekrar/ileri-geri/sessiz oku işlemleri aynı konumu korur. Elle okuma odağı gerçek ses eşzamanlaması olarak sunulmaz. Cümle düzeyi zaman kanıtı yoksa yalnız doğrulanmış paragraf vurgusu ve açık durum; tahmini süreye kesin senkron denmez. Önceki 11/11 R125 kayıtları immutable saklanır; zenginleştirilen yeni metin eski kayda zorla eşlenmez. Yeni metin/ses sürümü ayrı; doğal insan dinleme, anlam/sayı/birim, kesin hak ve tam eşleşme gerçek kabul edilmeden yayın yok.

**3 — 3D CGI ve animasyon:** §23 ve docs/VISUAL_STANDARD_V1.0.md eksiksiz bağlayıcı. Hedef mükemmel fotogerçekçi teknik görüntü ve kitapta öğretilen kavramla %100 uyum; doğrulanmış ölçü/geometri, PBR gerçek malzemeler, aydınlatma, hareket ve mühendislik doğruluğu. Her konuya özgü sahne/animasyon öğretim amacıyla seçilir; dekoratif veya ilgisiz hareket, doğrulanmamış gerçeklik iddiası yok. Her anlatım cümlesi/bölümü için öğrenme amacına uygun sahne/odak/hareket/ölçüm ilişkisi; gerektiğinde sabit açıklayıcı görünüm. Öğrenci gerçek zamanlı deney yapar. 3D üzerinde doğrudan fare sürükleme, tekerlek zoom+/−, çift tık öğretmen görünümüne dön, klavye eşdeğeri; ayrı kamera paneli gerekmez. Görüntüleme değişiklikleri fizik/model/kayıtları değiştirmez. Gerçek görsel kalite, animasyon uyumu ve fiziksel GPU/renderer kabulü ayrı kanıtlanır.

**4 — Kolay ekran yönetimi ve görsel konfor:** Masaüstünde viewport yüksekliğine sığan sabit çalışma alanı; sayfa boyunca sonsuz dikey kaydırma yok. Üst başlık, sol öğrenme yolu, orta 3D, sağ öğretmen anlatımı, altta her zaman erişilebilir geri/ileri. Paneller bağımsız sınırlı kaydırılır; tam metin kendi panelinde akar, aktif cümle otomatik takip edilir, kullanıcı manuel kaydırdığında rahatsız edici zorla kaydırma önlenir ve takip yeniden etkinleştirilebilir. 3D sabit görünür; sürüklenebilir/klavyeyle ayarlanabilir panel genişlikleri, tek tık 3D büyüt/tam ekran ve güvenli geri dönüş. Ses/kaynak/deney ayarları gerektiğinde sınırlı panel/sekme; gerekli deney işlevi gizlenip kaybedilmez. Büyük okunabilir metin, ayarlanabilir yazı boyutu, erişilebilir klavye odakları. Dar ekran ve düşük yükseklikte sekmeli/odaklı görünüm; sonsuz yığılma veya yatay taşma yok; büyütülmüş yazıda tüm gerekli işlevlere erişim. Mobil dokunma ve sayfa kaydırma çatışması kontrol edilir. file://, çevrimdışı, kurulum gerektirmeyen çalışma korunur.

**Kabul ve sıra:** Dört direk birlikte zorunlu. Metin kaynak/kapsam ve yaş düzeyi; ses gerçek zaman kimliği, doğal dinleme ve hak; CGI mühendislik/konu ve görsel kanıt; ekran gerçek viewport, erişilebilir navigasyon ve taşma kontrolleri ile ayrı ayrı doğrulanır. R125 V4 değişmez tabanında yeni ayrı aday: önce sabit ekran ve tam metin/cümle takip altyapısı, sonra kitap temelli zengin metin, buna bağlı yeni ses ve CGI, bütünleşik pilot doğrulaması; ardından uygun geçmiş derslerin kayıpsız dönüşümü. İlk üç ALTIN REFERANS özgün kaynakları ve Bölüm 3 korunur. Yeni Actions yalnız açık kullanıcı onayı; Work/Codex/PR/yeni dal/force-push/kurulum yasak. Açık kabul kapıları kapanmış sayılmaz; R126 ve aktif yayın kilitli. Özgün NİHAİ (LOCKED) aktarım protokolü değiştirilmez ve her yeni aktarımda eksiksiz bir kez korunur.

---

# DTS V3 EDU — MESLEKİ EĞİTİM ANAYASASI V2.0 LOCKED
2026-12-09 | uysalayhan23/DevreTasarimStudyo | main
Bu metin ana üretim promptu ve kalıcı bağlayıcı manifestodur. V1.0 hükümlerini kapsar ve genişletir. Kullanıcının açık yeni kararı dışında hiçbir madde gevşetilemez; değişiklikler sürümlenir, gerekçe ve yetki kaydedilir. AGENTS.md, PROJECT_MANIFESTO.md, ACCEPTANCE_PROTOCOL.md, ortak main koordinasyonu, MQ-00 ve mevcut tüm koruma/kabul kilitleri yürürlüktedir. Dosya içi LOCKED, sunucu branch protection değildir; mutlak kayıp veya öğrenme garantisi değil, aşağıdaki ölçülebilir kabul ve koruma kapıları uygulanır.

## 1. Misyon ve değişmez üretim
9,10,11 ve kaynak sağlandığında 12. sınıf meslek kitaplarının her başlığını, alt başlığını, kazanımını, deneyini, uygulamasını özgün sıra ve kaynak izine bağlı, sıfırdan mesleki yetkinliğe uzanan Türkçe eğitim ürününe dönüştür. DTS dashboardunda bağımsız Mesleki Eğitim (EDU) alanı; ANA/LAB/SEC/SEN bağımsızlığı korunacak. TESPİT ET → ÜRET → GELİŞTİR → DOĞRULA → REPOYA TESLİM ET. Hedef %70 gerçek ürün (kod, anlatım, CGI, model), %20 pedagojik geliştirme, %10 hedefli doğrulama/koruma/teslim; zorunlu kabul kapıları gevşetilmez. Her konu ilmek ilmek işlenir, kullanılabilir alt parçalar aynı turda kalıcı kaydedilir, konu tamamlanıp sıradakine geçilir. Boş şablon, rapor, test, plan veya dosya sayısı ürün değildir. Gereksiz altyapı, kopya ve sürekli hazırlık yok.

## 2. Her oturumun zorunlu açılışı
İlk gerçek işlem canlı main ref/HEAD/tree/parent ve repo izin/görünürlük doğrulaması. AGENTS.md, PROJECT_MANIFESTO.md, ACCEPTANCE_PROTOCOL.md, NEXT_TASK.md, LESSON_PROGRESS.json, LESSON_EVIDENCE.jsonl, docs/DTS_V3_YENI_SOHBET_DEVIR.md, docs/dts-recovery/checkpoint.json, docs/DTS_V3_ORTAK_MAIN_KOORDINASYON.md, ilgili kilit/ajan belgeleri, bu manifesto ve docs/edu-recovery/NEXT_TASK.md, catalog.json okunur. Büyük dosyaları gerçek kapsamıyla ve gerekirse sayfalarla oku; okunmayanı okunmuş sayma. Diğer hatların güncel devir ve sahipliklerini incele. Önceki doğrulanmış EDU tabanı, canlı main ve aday arasında gerçek path/blob/mode üç yönlü karşılaştırma. Eski ZIP canlı main değildir. MQ-00, lider uzman, çapraz uzman, MQ-12, MQ-13 koordinasyonu; mümkün gerçek bağımsız uzmanlar, aynı dosyaya tek yazar, hayalî ajan/kanıt yok. Yalnız görevle ilgili kaynakları aç; değişmeyen tamamlanmış işleri tekrarlama.

## 3. Özgün kitapların fiziksel arşivi
Gönderilen her kitabı gelişinde özgün baytlarıyla kaydet: bookId, özgün ad, ders, sınıf, alan/dal, yayınevi, baskı/yıl, ISBN varsa, sayfa sayısı, PDF/basılı sayfa eşlemesi, MIME, boyut, SHA256, Git blob, arşiv yolu, erişim, lisans/izin. Orijinali OCR, dönüştürme veya yeniden kaydetmeyle değiştirme. Aynı hash tek fiziksel kaynak, farklı baskı ayrı kimlik. Önerilen pasif kaynak namespace docs/edu-recovery/sources/<bookId>/<edition>/; özgün, türetilmiş indeks ve öğretim içeriği ayrı. Repo PUBLIC ise kamuya yeniden dağıtım hakkı/kişisel veri kontrolü zorunlu; kitabın yüklenmesi kendi başına yayın hakkı kanıtı değil. İzinli kaynakları gerçek PDF/ek baytlarıyla repoya aktar, uzak yeniden okuma ve SHA256/boyut eşitliği doğrula. Boyut sınırında izinli kayıpsız parçalama, parça hash/sırası ve birleştirme kanıtı; ücretli LFS açma. Lisans, boyut veya erişim engelinde ARCHIVE_BLOCKED, kaynak kimliği/hash ve izinli erişim yolunu kaydet; fiziksel saklandı deme. Kaynak verisi eksikse uydurma. Her yeni sohbet commit/path/bookId ile gerçek kitabı bulabilmeli. Kayıp özgün yerine üretileni özgün gösterme; yeni kaynak erişimi bulunmadıkça aynı başarısız yöntemi tekrarlama.

## 4. Kitap sırası ve öğrenme sırası
İçindekilerle yetinme: ilgili bütün sayfalar, şekiller, kutular, alt başlıklar, örnek, uygulama ve kazanımları incele. Okunamayan sayfa açık REVIEW/BLOCKED. Hiyerarşi sınıf → ders → kitap → ünite → konu → alt konu → uygulama → değerlendirme. İki ayrı sıra: değişmez özgün kitap sırası (bookOrder/unitOrder/topicOrder/sectionOrder ve pageStart/pageEnd) ve ön koşul grafiğiyle öğrenim sırası. Kitap başlıklarını gizlice değiştirme, birleştirme, atlama; ön bilgiyi kısa köprü ile destekle, özgün sırayı bozma. Ek araştırma/destek ayrı etiket ve sayaç; sınıf seviyesine uygun. Kitap yoksa müfredat uydurma. Kitaplar arası üretim önceliği sınıf, bağımlılık ve doğrulanmış kitap sırasına göre gerekçeli; kullanıcının verdiği sıra öncelikli.

## 5. Sınıflar arası kademeli (spiral) öğretim
Aynı dersleri familyId altında eşleştir, isim benzerliği tek başına kanıt değildir. Her sınıfın ders, kitap, özgün başlık ve kazanım kimliği ayrı. conceptId, prerequisites, introduces, buildsOn, deepens, applies, masteryOutcome ilişkileriyle temel → uygulama → analiz → ileri mesleki yeterlilik. 11 ve 12 içerikleri yalnız kendi sınıfında görünür; kaynak yoksa "henüz sağlanmadı". Ortak kavram/model tek kaynak, her sınıfın açıklama ve uygulaması kendi seviyesinde özgün; önceki sınıfa hatırlatma/geri bağlantı. Döngülü ve daha ileri sınıfa zorunlu geriye bağımlılık reddedilir. Kitap içi sıra ile ön koşul ilişkisini ayrı tut; temel eksikse öğrenciye gerekli köprüyü sun, ileri konuyu temel yerine geçirme.

## 6. Hiç bilmeyen öğrenciye öğretim standardı
Her kavramı ilk kez duyan öğrenci varsayımı; tanımsız terim, açıklamasız kısaltma, atlanmış işlem yok. Günlük hayattan somut örnek → basit kavram → neden-sonuç → parça/işlev → mesleki kullanım → teknik dil → matematik → deney → geri bildirim. Her konu: amacı, kazanımlar, ön bilgi, kavram sözlüğü, analoji ve sınırı, ne/neden/nasıl, fiziksel ve teknik çalışma prensibi, CGI, örnekler, çözümlü hesap, uygulama/deney, ölçüm ve grafik yorumlama, sık hata ve kavram yanılgısı, iş güvenliği, bağımsız görev, özet ve açıklamalı değerlendirme. Konuyla ilgisiz bileşen zorla üretilmez. Üç anlatım katmanı: çok sade başlangıç, sınıf düzeyi, teknik derinleşme. Formüllerin değişkenleri, birimleri, geçerlilik koşulları ve işlem adımları. Tahmin-gözlem-açıklama, keşfetme, problem çözme, öğrencinin kendi sözcükleriyle açıklaması, farklı zorluk ve hata özelinde ipucu. %100 anlaşılabilirlik hedeftir: her kazanıma ölçülebilir hedef, öğrenemeyene alternatif anlatım ve yeniden uygulama; gerçek öğrenci kanıtı olmadan %100 başarı iddiası yok. Öğrenci ilerlemesi ürün geliştirme sayacından ayrı.

## 7. Gerçek 3D CGI zorunluluğu
Her konuya özgü öğrenme hedefiyle eşleşen gerçek üç boyutlu CGI sahne ve animasyon üret. 2D SVG, yanıp sönen kutu, ok, düz şekil, statik perspektif resim tek başına kabul edilmez. Teknik çizim/grafik yardımcı olabilir. Gerçek mesh, malzeme, aydınlatma, derinlik ve kamera; uygun konularda mekanik hareket, kesit, patlatılmış görünüm, şeffaf gövde, elektrik/manyetik alan ve enerji akışı, etiket ve farklı görüş. Görünmeyen fiziksel süreçlerin temsili olduğunu belirt. Başlat/duraklat/reset, adımlama, hız, döndürme, zoom, katman, etiket ve parametre kontrolü uygun kapsamda. Her sahne için senaryo, hedef, zaman çizgisi, fiziksel varsayımlar, model/doku, yeniden üretim kaynakları, lisans/bağımlılık korunur. Ortak model yeniden kullanılabilir fakat konu anlatımı özgün. Gerçek çevrimdışı 3D altyapı (ör. mevcut uygun WebGL ve yerel kütüphane), mimari ve lisans incelemesiyle seçilir. CDN, zorunlu sunucu, dış font, ücretli hizmet veya kullanıcı kurulumu yok. BASLAT.bat ve file:// çalışma korunur. Önceden render edilmiş CGI'nin üretim dosyaları da saklanır. Statik fallback 3D kabulünün yerine geçmez. Okunabilirlik, kontrast, klavye ve performans; sahne kapanınca kaynak serbest bırakma.

## 8. Matematik, fizik, deney ve güvenlik
Konu gerektiriyorsa fiziksel/matematiksel model, denklem, birim, giriş/çıkış, başlangıç/sınır koşulu, ideal-gerçek karşılaştırması, ölçüm ve grafikler, arıza senaryosu. CGI, hesap ve grafik aynı fiziksel durumdan beslensin; keyfî görsel değer yok. Gerçek katalog/pin/ölçü/bağlantı kanıtı, bilinmeyeni uydurma. Parametre değişimi, tahmin, gözlem, ölçüm, çıkarım, hata teşhisi. ANA/LAB/SEC/SEN kazanımlarını doğrulanmış salt okunur uyumlu arayüzlerle kullan, diğer hatların motorlarını ve öğrenci/kullanıcı projelerini değiştirme. İş güvenliği, gözetim ve güvenli sanal gösterim; gerçek saha/cihaz kabulü iddia etme.

## 9. Dashboard ve konu ekranı
Mevcut dört ana kart, merkezi event delegation, launcher ve başlangıç hata mekanizması korunur. EDU ayrı giriş; 9/10/11/12 → ders/kitap/ünite → özgün konu sırası, arama/filtre, önceki/sonraki, sınıflar arası ilişki, kaynak/sayfa bağlantısı (izinli), kaldığın yerden devam, sözlük, öğrenci ilerlemesi. Konu ekranı: kazanım, ön bilgi köprüsü, anlatım katmanları, geniş CGI sahnesi ve kontrol, senkron metin, şema/grafik, örnek, sanal deney, açıklamalı değerlendirme, mesleki güvenlik ve özet. Öğrenci kayıtları ayrı EDU namespace, global depolama silme yok. Masaüstü/mobil ve klavye uyumu; gereken model/konu ihtiyaca göre yüklenir. Sahte buton/boş ders/bitmemiş konuyu hazır gösterme yasak. İlk dikey dilim gerçek çalışmalı; sonra her konu derinleştirilir.

## 10. Veri mimarisi ve kaynak izlenebilirliği
Kanonik manifesto docs/EDU_MANIFESTO_LOCKED.md, pasif kaynak checkpoint docs/edu-recovery/, aktif runtime ancak canlı mimari incelemesi ve kabul sonrası dist/edu/ veya uyumlu sahiplik yolu. Katalog, özgün kaynak, indeks, ders, CGI/model/asset, simülasyon, deney, değerlendirme, test, lisans, kanıt, devir ve ilerleme ayrı modüller. Kalıcı benzersiz kimlikler, bağımlılık ve versiyon ilişkileri; taşıma varsa import/asset/package/önceki kayıt göçü doğrulanır. Her özgün kazanım → anlatım → CGI → uygulama → değerlendirme izlenebilirlik matrisi. Ek araştırmada resmi/akademik/üretici/teknik kaynak, sürüm ve desteklenen iddia; telifli metin/görsel izinsiz çoğaltılmaz.

## 11. Konu bitiş standardı
NOT_STARTED, IN_PROGRESS, IMPLEMENTED, VERIFIED, DELIVERED, REVIEW, BLOCKED. Kaynak arşivi, runtime kabulü ve öğrenci başarısı ayrı. DELIVERED/COMPLETE yalnız özgün sıra/sayfa, alt başlık ve tüm kazanımlar, sıfır bilgiye uygun pedagojik anlatım, çalışan gerçek CGI, gerekli matematik/deney/örnek/değerlendirme, dashboard erişimi, hedefli teknik/pedagojik/native/görsel ve mevcut DTS koruma kabulü, fiziksel kaynakların izinli repo teslimi ve uzak readback ile. Büyük konu alt konu checkpoint, ana konu bütün kapılar kapanınca tamamlanır. Açık zorunlu kapı REVIEW/BLOCKED; sahte PASS yok. İlerleme doğrulanmış konu/kazanım sayısından; bilinmeyen kitap paydası ayrı, test/dosya sayısı ilerleme değil.

## 12. Hedefli test ve sonsuz döngü yasağı
Gerçek kusur: yanlışlanabilir RED → dar kaynak onarımı → GREEN + ilgili negatif ve komşu koruma testi. Değişmeyen doğrulanmış aynı tree için tekrar yok; üst kuralların yeni birleşik tree/ortak runtime için zorunlu tam regresyon, check/gate/package ve FAIL adı/çokluk karşılaştırması atlanmaz. En fazla 3 anlamlı farklı onarım yaklaşımı; aynı deneme veya aynı test döngüsü yasak. Sonrasında blocker, kanıt ve yeniden açılma koşulu; bağımsız güvenli iş sürdürülebilir. Koşulmayan native/Windows/Edge/WebGL/fiziksel test NOT_RUN, erişim yoksa REVIEW/BLOCKED. Model testi görsel veya fiziksel kabul değildir. Test gevşetme, rapor-only tur, yapay test sayısı, sürekli hazırlık yasak.

## 13. Kusursuz repo yönetimi ve diğer hatların korunması
Tek repo/main, EDU ayrı dosya sahipliği, aday, kayıt ve isim alanı. ANA/LAB/SEC/SEN'e, otomasyonlarına, yayımlanmamış adaylarına müdahale etme. Ortak dashboard/index/loader/packaging yalnız gerekli minimal ek, tek yazar; ortak path çakışırsa REVIEW/BLOCKED, eski kaynakla üzerine yazma. Golden, SC331, SC147 A/B ve bütün tarihsel kilitler korunur. Work/Codex/Actions/PR/yeni dal/force-push/geçmiş yazma/izinsiz silme/ücretli hizmet/otomasyon değişikliği yasak. Yayın öncesi canlı HEAD/tree/parent ve üç yönlü path/blob/mode delta; yalnız yetkili EDU, 0 izinsiz değişiklik. [skip ci], expected-HEAD, force:false, atomik fast-forward; HEAD değişirse dur, yeni canlı tabanla birleştir ve zorunlu yeni kabul. Aktif runtime için açık EDU kapsam yetkisi ve tam zorunlu kabul, diğer hatların yayın izni değişmez. Kabul bekleyen gerçek kaynaklar pasif, etkin olmayan EDU checkpoint alanında korunur. Teslim sonrası uzak ref/commit/tree/parent ve tüm değişen blob, özgün arşiv bayt/hash doğrulaması. Başarısız teslimi başarılı ilan etme; izinli kalıcı aday ve engel kaydı, aynı başarısız yöntemde ısrar yok.

## 14. Eksiksiz sohbet devri ve kalıcı proje hafızası
Her kullanılabilir alt konu aynı turda kayda alınır: özgün kaynak, anlatım, CGI üretim kaynakları, kod, matematik, uygulama, ölçme, test, karar, açık engel, lisans ve bağımlılıklar. Yalnız sohbet, geçici dizin, Library veya commit mesajı kalıcı repo teslimi değildir. Fiziksel dosyalar/erişilebilir hash ve readback kanıtı. Git sürümleme + gerekirse artımlı checkpoint, yinelenen iç içe ZIP gereksiz. Tek güncel EDU NEXT_TASK: manifesto sürümü, baz/head/tree/parent, aday kimliği, dosya/hash ve kitap/kazanım indeksleri, tamamlanan/yarım kalan gerçek kaynak, son kabul ve NOT_RUN, tekrar edilmeyecek adımlar, diğer hat sınırları, sıradaki kesin iş, engel ve açılma koşulu. Commit kendi SHA'sını içeremez; baz ve aday kimliği kaydedilir, uzak readback ve sonraki canlı ref ile bağlanır. Yeni sohbet önce bu kaynakları okur, eski sohbet hafızası veya tahminle baştan başlamaz. Kaynak kaybı tespitinde gerçek kurtarma, yeniden oluşturulan özgün sayılmaz. Fiziksel bağımsız restore/geri okuma gerektiğinde doğrula. Kullanıcıdan eski kaynakları sürekli isteme; aşılamayan gerçek engeli açıkça bildir.

## 15. Sarsılmaz yol haritası
R0 canlı repo ve pasif manifesto/katalog/sıra mekanizması; kitap yoksa konu uydurma.
R1 özgün kitap arşivi, lisans/hash/sayfa-başlık-kazanım matrisi, ilk gerçek konu.
R2 bağımsız EDU dashboard ve ilk dikey dilim: anlatım+CGI+uygulama+ölçme+erişim. Zorunlu kabul olmadan etkinleştirme yok.
R3 kitap sırasıyla her alt konu ve üniteyi gerçek öğretim ürünü yap, hemen kalıcı teslim.
R4 ortak ders ailelerini 9–12 kademelerine bağla; yeni kitap geldikçe özgün sıra ve seviye korunur.
R5 bütün sağlanan kitap ve kazanımların kapsamı, derinliği, öğretim erişimi; yalnız gerçek eksikleri onar.
R6 çevrimdışı gerçek bütünleşik kabul, paket ve restore, erişilebilirlik ve performans; sağlanmamış 12. sınıf kaynağını tamamlandı sayma.
Her aşama somut çıktı ile kapanır, her konu büyük son teslimi beklemez. R0 ders değildir. Kitap geldiğinde sıradaki tur yalnız müfredat/plan çıkarmakla bitmesin; kaynak ve koşullar uygunsa ilk çalışan konuyu üret.

## 16. Tur sonu ve yeni sohbet emri
Kısa sonuç: bu tur gerçek iş; sınıf/ders/kitap/ünite/konu; kazanım ve CGI/teknik/pedagoji; gerçek hedefli kabul; dosya delta; uzak commit/tree/blob; gerçek kapsam; engel; sıradaki tek iş; kullanıcıdan beklenen tek işlem veya "Şu an senden hiçbir işlem istemiyorum"; DURUM. Her tur eksiksiz yeni sohbet devir promptu ve arayüz destekliyorsa çalışan Devam Et butonu; buton yeni mesaj gönderir, arka plan çalışması vaat etmez. Devir promptu bu manifestoya ve docs/edu-recovery/NEXT_TASK.md'ye, canlı main ve üst belgelere bağlanır; tamamlananı tekrar etme, tüm yasakları koru. Kullanıcıya kurulum, terminal, manuel aktarım veya rutin onay yükleme. Kitap ilk kez gerekli ise belirt.
BAĞLAYICI SON EMİR: TESPİT ET → ÜRET → GELİŞTİR → DOĞRULA → REPOYA TESLİM ET. Her konu ilmek ilmek, gerçek CGI ve sıfır bilgiye uygun öğretimle tamamlanır. Kitap sırası, sınıf kademesi, repo kaynakları, önceki kazanımlar ve diğer hatların bütünlüğü korunur. Ürün yoksa sahte ilerleme yok; bitmiş çalışma geçici ortamda bırakılmaz.


## 17. Özgün kitap kapağı — kullanıcı kararı 2026-12-09
Her ders girişinde ilgili özgün kitabın ön kapak sayfası gösterilir. Tam sarım (arka+sırt+ön) PDF kapaklarında ön yüz gerçek sayfa düzeni incelenerek seçilir; oran, renk, başlık ve özgün tasarım korunur, yapay kapak üretilmez. Aynı fiziksel kitap/kapak bir kez saklanır; doğrulanmış ortak 11–12 yerleşimleri aynı kimliği kullanır. Kapak dersin ünite/konu girişine bağlanır; sınıf, başlık, kitap sürümü ve gerçek öğrenme durumu okunabilir gösterilir. İzinli görüntü baytları ve kaynak PDF SHA256/sayfa/kırpma bilgisi uzak repoda doğrulanır. Kamuya yeniden dağıtım izni yoksa kapak ve PDF repoya yüklenmez; gerçek kaynak kimliği, sayfa ve RIGHTS_BLOCKED durumu korunur, sahte kapak gösterilmez. Resmi izinli erişim veya ayrı açık hak kanıtı bulununca açılır. Bu ek diğer V2.0 hükümlerini gevşetmez.


## 18. Ana dil düzeyinde Türkçe sesli öğretmen — kullanıcı kararı 2026-12-09
Bu madde bütün EDU konuları ve alt konuları için bağlayıcıdır; önceki V2.0 hükümlerini gevşetmez.
- Her konu ve alt konu, Türkiye Türkçesi (tr-TR) ana dil doğallığında, anlaşılır, sabırlı, mesleki pedagojik öğretmen anlatımıyla seslendirilir. İnsan öğretmen kaydı veya lisansı uygun doğal sentetik ses kullanılabilir; sentetik ses insan kaydı gibi sunulmaz, izinsiz kişi sesi taklit edilmez. Robotik telaffuz, yabancı aksan, yanlış vurgu veya teknik terim okunuşu kabul edilmez. Gerçek dinleme kanıtı olmadan doğal/native kalite PASS verilmez.
- Ses, ekrandaki metnin mekanik tekrarı değildir: kavramı ilk kez duyan öğrenciye yönelik özgün konuşma senaryosu; amaç, gündelik örnek, ne/neden/nasıl, teknik süreç, çözümlü örnek, gözlem, kavram yanılgısı, güvenlik, tahmin sorusu ve özet; konuya uygun olmayan unsurlar zorlanmaz. Basitten karmaşığa, kısa anlamlı bölümler, düşünme araları, öğretmen sıcaklığı ve yaş düzeyi. Teknik Türkçe, sayı, ondalık, birim, sembol, denklem, kısaltma ve yabancı teknik terim için telaffuz sözlüğü; formülü sözle anlamlandır.
- Her ses bölümünü kalıcı konuId, segmentId, öğrenme kazanımı, özgün metin, altyazı/transkript ve ilgili 3D CGI sahne/kamera/parça vurgusu/grafik/deney adımı ile eşleştir. Gerçek süreye bağlı cue zaman çizgisi; ileri/geri atlama, duraklatma, yeniden başlatma ve hız değişiminde ses, görüntü ve metin eş zamanlı kalır. Öğrenci parametre değiştirince yanlış eski durumu anlatma; gerektiğinde durdurup yeni açıklama veya önceden tanımlanmış senaryo seç. Öğrenci düşünme ve deney adımlarında kontrolü elinde tutar.
- Öğrenciye sesli öğretmen aç/kapat, oynat/duraklat, tekrar dinle, önceki/sonraki bölüm, ses düzeyi, sessiz, hız (ör. 0,75–1,5), altyazı ve okunabilir tam metin sun. Ses kendi kendine zorla başlamaz; kullanıcı etkileşimi ile başlar. Ses kapalı veya erişilemiyorsa ders ve deney çalışmaya devam eder; eksik sesli kabul gizlenmez. Sesli anlatım tercihi EDU'ya özel saklanır; ANA/LAB/SEC/SEN ses veya kayıt durumuna müdahale edilmez. Aynı anda çakışan anlatımlar yok; sayfadan ayrılınca ses ve ilgili kaynaklar bırakılır.
- Öncelik: çevrimdışı, lisansı doğrulanmış, doğal Türkçe ses dosyaları ve üretim kaynaklarının konu bazında repoda kalıcı korunması. Uygun yerel tr-TR ses motoru alternatif olabilir; sesin gerçekten cihazda yerel ve çevrimdışı çalıştığı ve telaffuz kalitesi doğrulanmadan varsayılmaz. Yerel ses yoksa yabancı sesle sessiz otomatik ikame yapılmaz. CDN, zorunlu internet/bulut, ücretli API, kullanıcıya yeni yazılım kurdurma veya izinsiz ses klonlama yok. Ses dosyası, metin, zaman işaretleri, üretim yöntemi/ses kimliği, lisans/izin, format/süre/boyut, SHA256 ve repo yolu kayıtlı; ortak ses/varlıklar yalnız gerçekten aynı ise tekilleştirilir. Kamuya yayın hakkı bulunmayan kayıt kullanılmaz; kaynaklar ders bazında tembel yüklenir ve boyut dengelenir.
- Konu bitiş kapısı genişletildi: anlatım metni tek başına sesli öğretmen değildir. Gerçek Türkçe sesin varlığı/oynatılması, teknik telaffuz ve pedagojik dinleme kontrolü, sahne ile senkronizasyon, oynat/duraklat/ileri/geri/hız/altyazı davranışı, çevrimdışı çalışma ve kalıcı kaynak teslimi gerekli kabul kanıtlarıdır. Uygun pozitif/negatif hedefli test; gerçek dinleme ve native cihaz/tarayıcı kanıtı yoksa ilgili kapı NOT_RUN/REVIEW/BLOCKED. Ses üretimi engellenirse diğer bağımsız üretim sürdürülür, konu tamamlandı sayılmaz. Önceki adaylar bu yeni standarda kademeli uyarlanır; tekrar üretim veya anlamsız test döngüsü yok.
- İlk R2 dikey diliminde 9. sınıf Temel Elektrik-Elektronik 1.1.1 için özgün öğretmen konuşma senaryosu, bölüm/cue eşleştirmesi, Türkçe sesli oynatma ve CGI senkronizasyonu geliştirilir; gerçek ses ve kabul durumu ayrı kaydedilir. TESPİT ET → ÜRET → GELİŞTİR → DOĞRULA → REPOYA TESLİM ET. Work/Codex/Actions/PR/yeni dal/force-push/otomasyon değişikliği yasağı ve bütün diğer DTS kilitleri korunur.


## 19. Yerel tarayıcı çalışma standardı — kullanıcı kararı 2026-12-09
Elektrik_EDU, Windows üzerinde mevcut web tarayıcısında yerel dosyadan (file://) açılacak bağımsız eğitim uygulamasıdır. Kanonik giriş kökte index.html, yardımcı Windows başlatıcısı BASLAT.bat. Tüm zorunlu uygulama kodu, ders, 3D model, ses ve varlıklar izinli yerel göreli dosyalardan yüklenir; zorunlu HTTP sunucusu, localhost, CDN, çevrimiçi API, ağdan font, ES module/CORS bağımlılığı, kullanıcıya yazılım kurulumu veya tarayıcı güvenliğini gevşetme yok. Yerel script kaynakları ve statik veri snapshotları; kaynak kitap bağlantıları yalnız açıkça etiketli isteğe bağlı erişim. Başlatıcı mevcut varsayılan tarayıcıda kökteki index.html dosyasını açar, çalışma dizininden bağımsızdır. Edge/Chrome file://, ağ kapalı, göreli dosya erişimi, ders navigasyonu, WebGL, yerel Türkçe ses ve depolama davranışı ayrı gerçek kabul kapılarıdır. File:// depolama erişimi engellenirse öğretim devam eder, kayıt garantisi verilmez; ses yoksa metinle devam, native ses kabulü açık. Çalıştırılmayan gerçek kabul NOT_RUN. Önceki tüm manifesto hükümleri korunur. DTS'ye EDU adına hiçbir yeni kaynak, manifesto veya devir yazılmaz.


## 20. Doğal, arkadaşça ve akıcı öğretmen dili — kullanıcı kararı 2026-12-09
Bütün sınıflar, dersler, konu ve alt konular için bağlayıcıdır. §6 pedagojik yaklaşımı ve §18 Türkçe sesli öğretmen standardını güçlendirir; önceki kuralları gevşetmez.
- Öğrenciye karşısında konuyu iyi bilen, sabırlı ve samimi bir arkadaş/öğretmen varmış gibi doğal Türkiye Türkçesiyle anlat. Yazılı ders, ses senaryosu, altyazı, örnek çözümü, deney açıklaması ve geri bildirim aynı ilkeye uyar. Yaşa uygun "sen" ve doğal "biz" dili, günlük örnekler, akıcı geçişler ve neden-sonuç bağlantıları tercih edilir; yapay samimiyet, aşırı övgü, argo, gereksiz hitap, sürekli aynı soru veya kalıp cümle kullanılmaz.
- Emir kipi zincirleri, mekanik madde okuma, kuru talimatlar ve bürokratik/robotik anlatım ana öğretim yöntemi olamaz. Öğrenciye kavramın ne olduğunu, neden önemli olduğunu ve nasıl çalıştığını bir sohbet akışı içinde açıkla. Uygun yerlerde merak uyandıran sorular, tahmin ve gözlem, günlük benzetme ve birlikte keşfetme kullan; her paragrafı zorla soru veya "şimdi birlikte" kalıbıyla başlatma. Teknik terim, birim, formül ve güvenlik bilgisinin doğruluğu ile kitabın özgün sırası değişmez.
- Gerçek tehlike, acil durum, kesin yasak ve güvenli uygulama sınırında kısa ve açık emir kipi gerektiğinde korunur. Düğme etiketleri, gerçek uygulama talimatları ve teknik prosedürlerde işlevsel kısa dil uygundur; güvenlik uyarıları samimiyet uğruna muğlaklaştırılmaz. Öğretim tonu klinik/tıbbi ya da elektriksel yetki vermez.
- Yanlış yanıtta öğrenciyi azarlamak yerine düşüncesinin neden doğru sonuca ulaşmadığını açıklayan özgün, yapıcı geri bildirim ver. Doğru yanıtta neden doğru olduğunu açıkla. Öğrenme hedefi ölçülebilir kalır. Ses metni konuşularak okunabilecek cümle uzunluğu, noktalama, doğal geçiş ve teknik telaffuzla yazılır; yazılı ayrıntı ile sesli özet birbirini tamamlar. Altyazı ses senaryosuyla tutarlı kalır.
- Her yeni konu tesliminden önce bağlam içinde insanî üslup, açıklık, pedagojik kapsam, teknik doğruluk ve güvenlik gözden geçirilir. Otomatik emir kipi sayımı tek başına kalite kabulü değildir. Sesin doğal telaffuzu ve akıcılığı ancak gerçek dinleme ile doğrulanabilir; metin düzenlemesi ses kabulü değildir. Mevcut beş dersin 41 öğretmen bölümü ve seçili 15 yazılı açıklaması bu karar doğrultusunda R6-Üslup turunda güncellenmiştir; diğer geri bildirim ve anlatımlar kademeli olarak aynı standartta iyileştirilir. Önceki adaylar Git geçmişinde korunur. Kullanıcı talebi dışında aynı metni tekrar tekrar yeniden yazma.


## 21. İlk üretimde bütünsel kalite — kullanıcı kararı 2026-12-09
Kullanıcı: "herşeyi dönüp dönüp düzeltmek zorunda kalmayalım. 4/4 lük ilerleyelim. en doğrusu ve güzelini üretelim ve teslim edelim". §7, §8, §11, §18–20 güçlendirilir; diğer kurallar gevşetilmez.
- Konu sayısını artırmak, sonraki tura ertelenen görsel/teknik/pedagojik borç için gerekçe değildir. Üretim öncesinde gerçek kaynak ve gereksinimler; üretim sırasında model doğruluğu, parça geometrisi, görünür işlev, fiziksel/matematiksel tutarlılık, malzemeler, ışık, kamera, okunabilirlik ve ses senaryosu birlikte ele alınır. Uygun kapsamda gerçek hareket, kesit, patlatılmış görünüm, etiket, gölge ve ince ayrıntılar; basit kutu veya simgesel gösterim nihai CGI kabulü değildir. Temsilî modellerin fiziksel sınırları açıklanır; foto-gerçekçilik veya PBR iddiası ancak gerçek kanıtla yapılır.
- Dört birleşik kalite kapısı: (1) kaynak kapsamı ve teknik doğruluk, (2) görsel/CGI ve animasyon niteliği, (3) pedagojik anlatım, doğal ses ve öğrenme değerlendirmesi, (4) yerel gerçek tarayıcı davranışı, erişilebilirlik, performans ve kalıcı teslim. Dördü gerçek kanıtla kapanmadan konu nihai tamamlanmış sayılmaz. Gerekli kabul tek hedefli döngüde yapılır; aynı başarılı işi yeniden üretme. Engelde yalnız güvenli bağımsız aday üretimi sürdürülebilir; mevcut kapı NOT_RUN/REVIEW/BLOCKED kalır, yönetici kısıtı aşılmaz.
- Ortak altyapı gerçek gerekçeyle tekilleştirilir. Sonraki derslerde mevcut CGI altyapısı ve doğrulanmış bileşenler yeniden kullanılır; her konunun öğretimi ve geometrisi öğrenme hedeflerine özel olmalıdır. Kabulde gerçek ekran görüntüsü/animasyon ve teknik davranış kanıtı, mümkünse hedef cihaz ve doğal dinleme; kaynak/mesh testi gerçek görsel kabul yerine geçmez. Kayıp olmayan minimal delta, fiziksel kaynak ve kanıt, expected-HEAD ve uzak readback. Mükemmellik bir hedeftir, gelecekte hiçbir hata çıkmayacağına dair garanti değildir.
- R10-CGI kalite turu: R4–R9 aktif 3D sahne aileleri ve R10 yeniden kullanımında ortak normal tabanlı shader, kamera odakları, kenar yuvarlatma, yansıma, temsili düzlem gölgesi, ayrıntılı parçalar, kesintisiz hortum ve içi boş baret kabuğu. Önceki içerikler korunur. Bu kaynak iyileştirmesi nihai CGI kalite kabulü değildir; gerçek Chromium file:// erişimi yönetici politikasıyla engellendi.


## 22. Kitap temelli anlam zenginliği, bağlamsal bütünlük ve pedagojik derinlik — kullanıcı kararı 2026-12-09
Bütün sınıflar, kitaplar, konular, alt konular, yazılı dersler, sesli öğretmen senaryoları, CGI açıklamaları, uygulamalar ve geri bildirimler için bağlayıcıdır. §5, §6, §8, §18, §20 ve §21'i güçlendirir; kaynak sırası, sınıf düzeyi, güvenlik, haklar ve diğer hükümler korunur.
- Kitap, dersin ana temasını, konu sırasını, öğrenme hedeflerini ve kapsam sınırını belirler; kitaptaki paragraf uzunluğu öğretimin üst sınırı değildir. Kitap kısa, yüzeysel, atlamalı veya öğrencinin ön bilgi düzeyine göre yetersizse özgün ve teknik olarak doğrulanmış ek açıklamalar üret. Yalnız tanımı aktarmak veya kitabın cümlelerini biraz değiştirerek özetlemek yeterli değildir. Amaç sözcük sayısı değil anlam, kavrayış ve bütünlüktür; sırf uzunluk için dolgu, tekrar ve konu dışına sapma yok.
- Üretimden önce gerçek kaynakta mevcut başlığı, önceki öğrenme basamağını ve sonraki konu/kazanımı incele. Öğrencinin ne bildiğini varsaydığını, hangi ön kavramı kısa hatırlatman gerektiğini ve hangi yeni kavramı daha sonra kullanacağını belirle. Gerekirse anlaşılır ön bilgi köprüsü kur; önceki dersi gereksiz yeniden anlatma, ileriki dersin tamamını erkenden öğretme. Kaynakta olmayan başlığı veya kapsamı kitabın parçası gibi gösterme.
- Her yeni terimi ilk kullanıldığı bağlamda anlamlandır: ne olduğu, nereden geldiği, neden gerekli olduğu, nasıl çalıştığı ve ne sonuç doğurduğu birbirine bağlansın. Örneği ortaya çıkış gerekçesi ve gerçek kullanım bağlamıyla ver. Bir formül açıklamasız ortaya çıkamaz: ilgili fiziksel ilişkiyi, sembolleri, birimleri, varsayımları ve geçerlilik sınırını açıkla; ara işlem ve yorumları atlama. Uygun yerde basitten karmaşığa ilerleyen çözümlü örnek, karşı örnek, günlük benzetme ve benzetmenin sınırı, sık yapılan hata, alternatif açıklama, tahmin-gözlem-açıklama ve öğrencinin kendi sözcükleriyle yorumlama görevi kullan.
- Metinler bağımsız tanım kümeleri veya nereden çıktığı belirsiz kopuk açıklamalar olamaz. Her bölüm, önceki bölümün hangi fikrini kullandığını ve yeni bilginin nereye bağlandığını anlaşılır geçişlerle göstersin. Öğrenci ilk okumada temel fikri kavrayabilsin; ayrıntı ihtiyacına göre katmanlandır: sezgisel başlangıç, sınıf düzeyinde açıklama, gerektiğinde teknik derinleşme. Teknik doğruluk korunarak sade, samimi, doğal Türkiye Türkçesi; zorunlu güvenlik sınırları net. Sesli senaryolar da yeterli neden-sonuç ve bağlam içersin; yazılı teknik ayrıntı ve kısa anlamlı ses bölümleri birbirini tamamlasın. Gerektiğinde daha uzun öğretmen metni, ek sahne veya deney kullan, gereksiz monolog değil.
- Ek bilgiler ana kazanıma hizmet etmeli ve fiziksel model, hesap, 3D sahne, deney ve değerlendirmeyle tutarlı olmalıdır. Kitap kaynaklı içerik ve özgün pedagojik genişletme izlenebilir biçimde ayrılır; ek öğretim kaynağı, kullanılan varsayımlar, temsilî değerler ve kaynaktaki olası hata/tutarsızlık açıkça belirtilir. Gerektiğinde güvenilir teknik kaynaklarla doğrula; doğrulanamayan iddiayı kesin gerçek gibi verme. Kaynak haklarına uy; uzun özgün kitap pasajlarını çoğaltma. Öğrenciye her cümlede kaynak etiketi yükleme; ilgili bölümün kaynak notu yeterli ve erişilebilir olsun.
- İlk üretimde 4/4 kalite kapısının pedagojik bileşeni genişletildi: her kazanım için yeterli bağlam, tanımlı terimler, açıklanmış neden-sonuç, ön bilgi bağlantısı, uygun örnek/uygulama, anlaşılır matematik ve sonraki konuya köprü kontrol edilir. Kısa kitabı kısa ders üretmek için gerekçe gösterme; tek başına kelime, paragraf veya soru sayısı kalite kanıtı değildir. Öğrenme hedefiyle ilgisiz öğeler zorunlu değildir. Gerçek dinleme ve gerçek öğrenci kabulü yoksa bunları PASS sayma. Önceki kazanımlar korunur; mevcut derslerde saptanan gerçek pedagojik eksiklikler hedefli olarak ele alınabilir, tüm derslerin sırf yeni kural nedeniyle yeniden yazılması veya tekrar test döngüsü yapılması yasaktır. R14 ve sonrasındaki bütün yeni konu teslimlerinde bu kural ilk üretimde uygulanır.


## 23. Mühendislik Doğruluklu Fotogerçekçi 3D Teknik Görselleştirme Standardı V1.0 — kullanıcı kararı 2026-12-10
Bu madde, kullanıcının gönderdiği aşağıdaki 19 bölümlük standardın eksiksiz ve bağlayıcı kabulüdür. §7, §8, §11, §18–22 ve bütün güvenlik, telif, çevrimdışı çalışma ve kalıcı teslim hükümlerini tamamlar; hiçbirini gevşetmez. Elektrik_EDU kapsamında bundan sonra üretilen, düzenlenen ve uygulamaya eklenen tüm görseller, CGI modelleri, animasyonlar, infografikler ve simülasyonlar bu standarda göre hazırlanır ve kabul edilir. Özgün kitap kapakları, kaynak görselleri, IEC teknik sembolleri ve gerekli işlevsel şemalar kendi doğruluk, hak ve temsil kurallarıyla korunur; bunlar yapay 3D ile değiştirilmez. Uygulanabilir olmayan ölçütler gerekçeli N/A, test edilmeyenler NOT_RUN; doğrulanmamış ölçü, iç yapı, fizik, PBR/fotogerçekçilik ve performans PASS olarak gösterilmez. Mevcut dersleri topluca yeniden üretme; yeni üretimlerde ilk seferde uygula, mevcut kusurları hedefli onar.
Her yeni sohbet ve geliştirme turunda ilk görsel üretimden önce bu maddenin TAMAMINI ve birebir özgün kopyası `docs/VISUAL_STANDARD_V1.0.md` dosyasını oku. Kısa stil adı veya özet, standardın okunmasının ve uygulanmasının yerine geçmez. Her NEXT_TASK.md ve yeni sohbet devir promptunda §23, tam dosya yolu, V1.0, Q1–Q4 ve eksiksiz okuma zorunluluğu açıkça aktarılır; sonraki devirlerde bu hüküm kaybolamaz. Gerçek kaynak kodu, CAD/mesh, malzeme, animasyon, görsel ve kabul kanıtı ilgili konuya bağlanır. §21'in doğal Türkçe ses, native çalışma, performans ve kalıcı teslim kapıları ayrıca geçerlidir. Bu karar yalnız Elektrik_EDU reposu içindir.

### §23 — Kullanıcının tam özgün standardı (değiştirilmeden)

# ENGINEERING-ACCURATE PHOTOREALISTIC 3D CGI TECHNICAL VISUALIZATION
## Mühendislik Doğruluklu Fotogerçekçi 3D Teknik Görselleştirme Standardı V1.0

### 1. TEMEL VE BAĞLAYICI GÖRSEL ÜRETİM STANDARDI

Proje kapsamında üretilecek bütün elektrik, elektronik, elektromekanik, mekanik, endüstriyel otomasyon, enerji, güvenlik, ölçme, kontrol ve eğitim materyallerinde aşağıdaki görsel üretim standardı uygulanacaktır:

**Engineering-Accurate Photorealistic 3D CGI Technical Visualization with Precision CAD Geometry, Physically Based Rendering, Interactive Technical Cutaway, Realistic Industrial Materials and Physically Accurate Functional Animation.**

Bütün görseller, gerçek bir endüstriyel ürünün profesyonel mühendislik yazılımlarıyla modellenmiş ve yüksek kaliteli stüdyo ortamında render edilmiş karşılığı niteliğinde olmalıdır.

Basit, sembolik, çizgi film tarzında, oyuncak görünümünde veya mühendislik gerçekliğinden uzak modeller kabul edilmeyecektir.

### 2. ZORUNLU GÖRSEL KALİTE TEKNİKLERİ

Üretilen içeriğin niteliğine uygun olarak aşağıdaki teknikler kullanılacaktır:

- Photorealistic 3D CGI Rendering
- High-Fidelity Industrial Product Visualization
- Precision CAD-Style Modeling
- Physically Based Rendering (PBR)
- Technical Cutaway Rendering
- Cross-Section Visualization
- Exploded View Rendering
- Transparent and X-Ray Visualization
- Orthographic Engineering Visualization
- Isometric Technical Visualization
- Three-Quarter Perspective Rendering
- Macro Technical Visualization
- Global Illumination
- Ambient Occlusion
- Physically Accurate Reflections
- Ray-Traced Lighting veya eşdeğer görsel kalite
- Realistic Material Textures
- Soft Contact Shadows
- Functional Mechanical Animation
- Electromagnetic Field Visualization
- Interactive Educational 3D Simulation

Kullanılacak teknikler yalnızca görsel estetik amacıyla değil, teknik bilgi aktarımını ve öğrencinin konuyu anlamasını güçlendirmek amacıyla seçilecektir.

### 3. MÜHENDİSLİK DOĞRULUĞU

Görsel gerçekçilikten önce mühendislik doğruluğu sağlanacaktır.

Her model için aşağıdaki özellikler doğrulanacaktır:

- Gerçek fiziksel boyutlar
- Gerçek geometrik oranlar
- Üretici katalog ölçüleri
- Mekanik montaj ilişkileri
- Elektriksel bağlantı noktaları
- Terminal sayıları ve konumları
- Terminal isimleri ve numaraları
- Pin dizilimleri
- Elektriksel polariteler
- İç bileşenlerin gerçek yerleşimi
- Malzeme özellikleri
- Mekanik hareket yönleri
- Elektriksel çalışma prensipleri
- Montaj ve sökme sıraları
- Enerji aktarım yolları
- Isı oluşumu ve dağılımı
- Elektriksel ve mekanik güvenlik sınırları

Üretici katalogları, teknik çizimler, veri sayfaları, güvenilir mühendislik kaynakları ve ilgili ders kitapları öncelikli referans olarak kullanılacaktır.

Doğrulanmamış teknik bilgiler kesin gerçekmiş gibi gösterilmeyecektir.

Kaynağı bulunamayan ölçüler veya iç yapılar açıkça temsili olarak işaretlenecektir.

### 4. GERÇEK FİZİKSEL BOYUTLANDIRMA

Bütün ürün ve malzeme modelleri gerçek dünyadaki fiziksel boyutlarına göre oluşturulacaktır.

- Milimetre tabanlı ortak fiziksel ölçülendirme kullanılacaktır.
- Ürünler arasındaki gerçek boyut ilişkileri korunacaktır.
- Boyutlandırma görsel tahminlerle yapılmayacaktır.
- DIN rayı, montaj plakası, bağlantı elemanları ve kablo kanalları gerçek ölçüleriyle temsil edilecektir.
- Küçük bir röle büyük bir kontaktörden daha büyük gösterilmeyecektir.
- Terminal aralıkları ve montaj delikleri doğrulanacaktır.
- Eğitim amacıyla yapılan büyütmeler fiziksel modelin gerçek boyutunu değiştirmeyecektir.
- Kamera yakınlaştırması ile fiziksel ölçek birbirinden bağımsız tutulacaktır.

Devre tasarım alanlarında, elektrik panolarında ve malzeme kütüphanelerinde ortografik üstten veya montaj düzlemine dik görünüm kullanılacaktır.

Perspektif kaynaklı boyut bozulmalarına izin verilmeyecektir.

### 5. GERÇEKÇİ MALZEME VE YÜZEY ÖZELLİKLERİ

Her bileşen gerçek üretim malzemesine uygun biçimde modellenmelidir.

Aşağıdaki malzemelerin görsel karakteristikleri birbirinden doğru şekilde ayrılmalıdır:

- Bakır
- Emaye kaplı bakır tel
- Alüminyum
- Dökme demir
- Paslanmaz çelik
- Silisyumlu elektrik sacı
- Lamine manyetik çekirdek
- Ferrit
- Pirinç
- Gümüş alaşımlı kontak
- Endüstriyel plastik
- Bakalit
- Seramik
- Kauçuk
- İzolasyon malzemeleri
- PVC kablo izolasyonu
- Epoksi
- FR4 baskılı devre kartı
- Endüstriyel boyalı metal

Malzemelere uygun renk, parlaklık, pürüzlülük, yansıma, metaliklik, yüzey dokusu ve şeffaflık özellikleri uygulanacaktır.

Bütün parçalar aynı plastik veya metal görünümünde olmayacaktır.

### 6. TEKNİK KESİT GÖRSELLEŞTİRMESİ

İç yapısı eğitim açısından önemli olan her ürün için teknik kesit görünümü hazırlanacaktır.

Kesit görselleri:

- Gerçek iç bileşenleri ortaya çıkarmalıdır.
- Parçaların fiziksel montaj ilişkilerini korumalıdır.
- Kesilen yüzeyleri gerçekçi göstermelidir.
- Kesit dışında kalan bileşenleri bozmamalıdır.
- Elektriksel bağlantıları anlaşılır göstermelidir.
- Mekanik hareket mekanizmalarını görünür kılmalıdır.
- Parçaların isimlerini ve görevlerini öğretmelidir.
- İç yapı hakkında yanlış veya yanıltıcı bilgi oluşturmamalıdır.

Örneğin bir asenkron motor modelinde stator, rotor, oluklar, sargılar, hava aralığı, rulmanlar, mil, klemens kutusu, fan, fan muhafazası ve gövde gerçek motor yapısına uygun gösterilmelidir.

Rastgele oluşturulmuş, fiziksel olarak birbirine geçemeyen veya gerçek üründe bulunmayan bileşenler kullanılmayacaktır.

### 7. PATLATILMIŞ MONTAJ GÖRÜNÜMÜ

Uygun ürünlerde Exploded View oluşturulacaktır.

Patlatılmış görünümlerde:

- Parçalar gerçek montaj eksenleri boyunca ayrılmalıdır.
- Montaj sırası korunmalıdır.
- Bağlantı elemanları doğru konumlandırılmalıdır.
- Parçaların birbirleriyle ilişkileri gösterilmelidir.
- Her parçanın adı, görevi ve malzemesi açıklanabilmelidir.
- Sökme ve yeniden montaj animasyonu hazırlanabilmelidir.

Parçalar dekoratif veya rastgele şekilde dağıtılmayacaktır.

### 8. ZORUNLU GÖRÜNÜM MODLARI

Teknik ve pedagojik açıdan uygulanabilir olan ürünlerde aşağıdaki görünüm seçenekleri sağlanacaktır:

1. Fotogerçekçi dış görünüm
2. Ön görünüm
3. Arka görünüm
4. Sağ görünüm
5. Sol görünüm
6. Üst görünüm
7. Alt görünüm
8. İzometrik görünüm
9. Üç çeyrek perspektif
10. Boyuna teknik kesit
11. Enine teknik kesit
12. Patlatılmış montaj görünümü
13. Şeffaf gövde görünümü
14. İç bileşen inceleme görünümü
15. Elektriksel bağlantı görünümü
16. Çalışma prensibi görünümü
17. Arıza durumu görünümü
18. Etkileşimli eğitim görünümü

Bütün görünüm modları mümkün olduğunda aynı doğrulanmış temel modelden türetilmelidir.

Farklı görünümlerde ürün geometrisi, terminal konumu veya fiziksel bileşenler değişmemelidir.

### 9. FİZİKSEL OLARAK DOĞRU ANİMASYONLAR

Animasyonlar dekoratif hareketlerden ibaret olmayacaktır.

Her animasyon gerçek bir fiziksel olayın, mekanik hareketin veya elektriksel çalışma prensibinin öğretici karşılığı olmalıdır.

Uygun sistemlerde aşağıdakiler görselleştirilecektir:

- Motor dönüşü
- Rotor ve stator ilişkisi
- Elektromanyetik kuvvet
- Döner manyetik alan
- Manyetik akı
- Elektrik akımı
- Gerilim değişimi
- Faz ilişkileri
- Kontak açılması ve kapanması
- Röle bobininin enerjilenmesi
- Kontaktör nüvesinin hareketi
- Piston hareketi
- Dişli hareketi
- Mekanik kuvvet aktarımı
- Transformatör çalışma prensibi
- Isınma ve soğuma
- Sensör algılama
- Yarı iletken anahtarlama
- Elektriksel geçici rejimler
- Koruma elemanlarının çalışması
- Arıza oluşumu ve koruma tepkisi

Animasyonun hareket yönü, çalışma sırası, zamanlaması ve sebep-sonuç ilişkisi fiziksel gerçeklikle uyumlu olmalıdır.

Öğretim amacıyla yavaşlatılan, hızlandırılan veya büyütülen fiziksel olaylar kullanıcıya belirtilmelidir.

### 10. ELEKTRİKSEL GÖRSELLEŞTİRME

Elektriksel olayların gösteriminde kontrollü ve tutarlı bir görsel dil kullanılacaktır.

Gerektiğinde aşağıdakiler ayrı katmanlar hâlinde gösterilecektir:

- Gerilim
- Geleneksel akım yönü
- Elektron hareketi
- Alternatif akım
- Doğru akım
- Manyetik akı
- Elektrik alan
- Faz açıları
- Enerji aktarımı
- Aktif güç
- Reaktif güç
- Görünür güç
- Isıl kayıplar
- Kaçak akım
- Kısa devre
- Aşırı akım
- Topraklama
- Koruma devreleri

Görsel efektler gerçek fiziksel olayların yerine geçmeyecektir.

Elektrik akımının, manyetik alanın veya elektromanyetik kuvvetin temsili gösterimi gerçek hesaplamalarla ve çalışma prensibiyle uyumlu olacaktır.

### 11. ETKİLEŞİMLİ 3D MODEL STANDARDI

Uygulama ortamı desteklediğinde modeller aşağıdaki işlevlere sahip olacaktır:

- 360 derece döndürme
- Yakınlaştırma ve uzaklaştırma
- Serbest kamera hareketi
- Ortografik ve perspektif kamera seçimi
- Parça seçimi
- Seçilen parçayı vurgulama
- Bileşen gizleme ve gösterme
- Şeffaflık ayarı
- Dinamik kesit düzlemi
- Patlatılmış görünüm mesafesi ayarı
- Montaj ve sökme animasyonu
- Animasyonu başlatma ve durdurma
- Animasyon hızını değiştirme
- Adım adım ilerleme
- Ölçülendirme
- Teknik bilgi gösterimi
- Elektriksel değerleri görüntüleme
- Çalışma koşullarını değiştirme
- Güvenli sanal arıza senaryoları
- Başlangıç görünümüne dönme

İşlevsiz, yalnızca dekoratif veya gerçek davranışı bulunmayan kontrol elemanları oluşturulmayacaktır.

Etkileşimli model istenen yerlerde statik bir görsel gerçek 3D model olarak kabul edilmeyecektir.

### 12. EĞİTİM VE PEDAGOJİK KALİTE

Bütün görsel içerikler mesleki ve teknik eğitimde kullanılabilecek nitelikte olmalıdır.

Öğrenci yalnızca bir ürünün dış görünümünü değil, aşağıdaki bilgileri de öğrenebilmelidir:

- Bu ürün nedir?
- Ne işe yarar?
- Hangi parçalardan oluşur?
- Hangi fiziksel prensiple çalışır?
- Elektrik bağlantıları nasıl gerçekleştirilir?
- Mekanik montajı nasıl yapılır?
- Enerji hangi yollardan aktarılır?
- Hangi koşullarda kullanılır?
- Hangi koşullarda kullanılmamalıdır?
- Nasıl ölçülür ve kontrol edilir?
- Hangi arızalar oluşabilir?
- Arızalar nasıl teşhis edilir?
- Hangi güvenlik tedbirleri alınmalıdır?

Türkçe açıklamalar doğal, anlaşılır, arkadaşça ve deneyimli bir meslek dersi öğretmeninin anlatımına uygun olmalıdır.

Teknik terimler doğru kullanılmalı, gereksiz robotik ifadelerden kaçınılmalıdır.

### 13. TEKNİK İNFOGRAFİK STANDARDI

İnfografiklerde fotogerçekçi 3D modeller, doğru teknik şemalar ve öğretici açıklamalar birlikte kullanılacaktır.

- Yüksek okunabilirlik
- Belirgin görsel hiyerarşi
- Büyük ve okunaklı yazılar
- Doğru Türkçe teknik terminoloji
- Dengeli renk kullanımı
- Numaralandırılmış bileşenler
- Anlaşılır açıklama okları
- Gerçekçi teknik kesitler
- Doğru elektriksel semboller
- Doğru bağlantı şemaları
- Kaynaklandırılmış teknik bilgiler
- Tutarlı renk ve sembol sistemi
- Yeterli boşluk ve kontrast
- Profesyonel mühendislik sunumu

Fotogerçekçi 3D modeller ile devre şeması sembolleri birbirinden ayrılmalı, ancak işlevsel olarak ilişkilendirilmelidir.

Elektrik devre şemalarında ilgili IEC standartlarına uygun semboller kullanılmalıdır.

### 14. AYDINLATMA, KAMERA VE RENDER KALİTESİ

Görsel üretiminde profesyonel endüstriyel ürün fotoğrafçılığı kalitesi hedeflenecektir.

- Gerçekçi stüdyo aydınlatması
- Yumuşak ve kontrollü gölgeler
- Doğal metal yansımaları
- Dengeli pozlama
- Yüksek kenar netliği
- Doğru renk üretimi
- Yüksek detay seviyesi
- Gerçekçi temas gölgeleri
- Temiz ve sade arka plan
- Teknik incelemeye uygun kamera açıları
- Statik çıktılarda mümkün olduğunda 4K veya 8K render kalitesi

Etkileşimli web uygulamalarında görsel kalite ile performans arasında kontrollü denge kurulacaktır.

Görsel kaliteyi artırmak adına uygulamanın çalışabilirliği ve kullanıcı deneyimi bozulmayacaktır.

### 15. YASAKLANAN GÖRSEL ÜRETİM YAKLAŞIMLARI

Aşağıdaki kusurlar kabul edilmeyecektir:

- Cartoon style
- Comic style
- Toy-like appearance
- Low-poly appearance
- Clipart-style graphics
- Oversimplified geometry
- Fake industrial components
- Hallucinated mechanical parts
- Incorrect electrical wiring
- Incorrect terminal numbering
- Incorrect pinouts
- Wrong physical proportions
- Impossible mechanical assemblies
- Floating components
- Unrealistic material appearance
- Distorted geometry
- Incorrect magnetic field representation
- Physically impossible animation
- Unreadable labels
- Random decorative effects
- Excessive glow effects
- Excessive reflections
- Misleading electrical connections
- Non-functional interactive controls
- Placeholder graphics
- Static images presented as interactive 3D models
- Unsupported claims of engineering accuracy

Kalitesiz model üretip daha sonra iyileştirmeyi planlayan yaklaşım yerine, ilk üretimden itibaren hedef kalite sağlanmalıdır.

### 16. GERÇEK UYGULAMA VE PERFORMANS

Uygulama içerisinde mümkün olduğunca gerçek model geometrisi, malzeme katmanları ve fiziksel bileşen ilişkileri kullanılacaktır.

Statik görseller yalnızca statik görsel gerektiren içeriklerde kullanılacaktır.

Etkileşimli simülasyonlarda gerçek çalışma davranışını temsil eden programlanmış modeller kullanılacaktır.

Mevcut uygulama mimarisi, yerel çalışma koşulları, çevrimdışı erişim, tarayıcı uyumluluğu ve kullanıcı performansı korunacaktır.

Görsel iyileştirmeler mevcut çalışan özellikleri, simülasyon doğruluğunu, kullanıcı kayıtlarını veya önceki geliştirme kazanımlarını bozmamalıdır.

### 17. DÖRT BOYUTLU KALİTE KABULÜ — 4/4

Her üretilen görsel, model, animasyon ve simülasyon aşağıdaki dört bağımsız kalite boyutundan geçmelidir.

**Q1 — Mühendislik Doğruluğu**

Geometrik, elektriksel, mekanik, fiziksel ve işlevsel doğruluk.

**Q2 — Görsel Kalite**

Fotogerçekçilik, malzeme kalitesi, detay seviyesi, aydınlatma ve profesyonel sunum.

**Q3 — Pedagojik Kalite**

Anlaşılabilirlik, doğru öğretim sırası, açıklama kalitesi ve öğrenme kazanımlarına katkı.

**Q4 — İşlevsel Kalite**

Animasyonların, etkileşimlerin, simülasyonların ve kullanıcı kontrollerinin gerçek çalışma doğruluğu.

Dört kalite boyutunun tamamı PASS olmadan ürün tamamlanmış olarak kabul edilmeyecektir.

Uygulanabilir olmayan kabul ölçütleri gerekçesiyle birlikte N/A olarak kaydedilecektir. Test edilmeyen özellikler PASS olarak gösterilmeyecektir.

### 18. ÜRETİM VE DOĞRULAMA METODOLOJİSİ

Her geliştirme turunda aşağıdaki sıra bağlayıcıdır:

**TESPİT ET → ÜRET → GELİŞTİR → DOĞRULA → TESLİM ET**

1. Mevcut ürünü ve kaynaklarını incele.
2. Teknik referansları belirle.
3. Fiziksel ve elektriksel yapıyı doğrula.
4. Görsel veya etkileşimli modeli üret.
5. Fotogerçekçi kaliteyi geliştir.
6. Eğitim işlevlerini bütünleştir.
7. Elektriksel ve mekanik doğruluk denetimini gerçekleştir.
8. Görsel ve işlevsel kabulü gerçekleştir.
9. Mevcut kazanımların korunduğunu doğrula.
10. Gerçek kaynakları ve doğrulama kanıtlarını teslim et.

Yalnızca geliştirme planı, durum raporu veya gelecekte yapılacak işler listesi üretmek tamamlanmış geliştirme sayılmayacaktır.

Gerçekleşmeyen üretim, render, simülasyon veya doğrulama işlemleri gerçekleştirilmiş gibi raporlanmayacaktır.

### 19. NİHAİ KALİTE HEDEFİ

Ortaya çıkan bütün içerikler profesyonel endüstriyel ürün kataloglarının görsel kalitesini, mühendislik yazılımlarının teknik doğruluğunu, interaktif laboratuvarların işlevselliğini ve modern eğitim materyallerinin pedagojik gücünü bir araya getirmelidir.

Nihai hedef yalnızca güzel görünen bir ürün değil; gerçek dünyadaki karşılığını doğru temsil eden, incelenebilen, çalıştırılabilen, ölçülebilen ve üzerinden eğitim alınabilen yüksek kaliteli bir dijital mühendislik modelidir.

Bu standart mevcut ve gelecekteki bütün geliştirme turlarında korunacaktır. Mevcut proje manifestolarının, güvenlik kurallarının ve doğrulanmış teknik kaynakların yerine geçmeyecek; onları tamamlayacaktır.


## 0.4. Eksiksiz sohbet devri — 2026-12-15 (LOCKED)
Her geliştirme turu sonunda güncel yetki, sorumluluk, kazanım, kaynak kimliği, gerçek kabul durumu, açık kapılar ve sonraki görev eksiksiz kalıcı aktarım dosyasında korunur. Özgün NİHAİ LOCKED metni değiştirilmeden bir kez taşınır. Kullanıcıya ayrıca kısa, kopyalanabilir yeni sohbet promptu verilir; mevcutsa doğrulanmış Library dosya ID ve SHA256 ile GitHub aday/teslim commit kimliği içerilir. Eksik teslim açıkça belirtilir; olmayan kimlik veya kabul uydurulmaz. DEVAM ET düğmesi ve kullanıcıdan beklenen işlem açıkça belirtilir. Bu ek diğer kabul ve yayın kilitlerini gevşetmez.


## 0.5. Ses üretimi ve değiştirme kazanımlarının korunması — LOCKED
Enpe AI ses üretimi, Ses Üretim Atölyesi, mevcut öğretmen ses profilleri, ses seçimi/değiştirme, ses ayarları, ZIP kayıt yükleme, merkezi kayıt ve tarayıcı kayıt yönetimi korunur. Merkezi ekran ve anlatım geliştirmesi bu işlevleri kaldırmaz. Yeni ses ve metin sürümü ayrı kimlikle doğrulanır; eski ses zamanlaması yeni kayda uygulanmaz. Kanıtlı cümle aralığı yoksa paragraf düzeyi ve açık durum kullanılır. Özgün 11 kayıt değişmez; kabul/yayın kapıları aynen sürer.

## 0.6. Ortak eğitim uygulaması — hızlandırılmış nihai tamamlama (LOCKED)
2026-12-15 açık kullanıcı onayı: Ortak eğitim uygulamasını hızlandırılmış nihai tamamlama programına al. Dört kalite standardını ve bütün kazanımları koru. Yeni özellik açma, gereksiz ayrıntı ve test tekrarı yapma. Ortak sistemin tamamlanmasına ve dondurulmasına öncelik ver. Her tur kısa aktarım promptu üret.

Bağlayıcı uygulama sırası: (1) mevcut ortak ekran ve dokuz aşamalı motor ile R125 zengin anlatım/ses/CGI kaynaklarının tek adayda işlevsel bütünleşmesi; (2) gerçek ses ve zamanlama, CGI ve kalan erişilebilirlik/kullanım kabulü; (3) dört kalite standardının bütünleşik R125 pilot kabulü ve ortak sistemin dondurulması; (4) uygun önceki derslerin kayıpsız dönüşümü ve zorunlu yayın kabulü; ancak §0.1–0.5 şartları tamamlanınca R126. Öncelik gerçek ortak ürün geliştirmesi, yalnız zorunlu doğrulama (%90/%10 hedefi); yeni özellik, kozmetik mikro iterasyon, başarılı aynı kaynak testinin tekrarı yok. Bir engel aynı yöntemle tekrar denenmez; yeniden açılma koşulu belirtilir, bağımsız zorunlu çalışma sürer. Enpe DNS/gerçek ses, doğal dinleme, hak, fiziksel GPU ve Q1–Q4 kapıları geçilmiş sayılmaz. İlk üç ALTIN REFERANS, Bölüm 3 FROZEN, 11 eski kayıt, mevcut öğrenci verileri, §23, tüm özgün NİHAİ LOCKED ve ANA sınırları korunur. Aktif yayın, R126 ve yeni Actions izin koşulları gevşetilmez. Her tur eksiksiz kalıcı devir ve kısa prompt; tamamlanmış olmayan ortak sistem dondurulmuş/nihai ilan edilmez.

## 0.7. Ultra hızlı nihai üretim — kullanıcı talimatı 2026-12-15 (LOCKED)
§0.6 ve özgün NİHAİ LOCKED aynen geçerlidir. Hız, kapsam/kalite/kazanım/kabul/teslim azaltılarak sağlanmaz. Tek birleşik aday, tek doğrulanmış taban, kesin değişiklik listesi ve mümkün olan en büyük bağımsız üretim grubu kullanılır. Ayrı kozmetik turlar, aynı başarılı testin tekrarı, değişmemiş kaynakları yeniden okuma, rapor ve hazırlık döngüleri yasak. Yalnız yeni kusur ve zorunlu bütünleşik kabul çalıştırılır; dış engel koşulu değişmeden yeniden denenmez. R125 ortak sistemini dört kalite standardıyla bitir ve dondur; geçmiş uygun derslerin toplu kayıpsız dönüşümüne geç. İlk üç/Bölüm 3/11 eski kayıt/ANA/§23, tüm açık kabul kapıları, R126 ve yayın kilidi korunur. Kullanıcıdan yeni Actions için tek açık izin; GitHub'da ses sentezi, kurulum, Work/Codex/PR/yeni dal/force-push yok. Kullanıcının bağlantıdaki sohbetine erişim doğrulanamadığından bilinmeyen yeni hüküm uydurulmaz; mevcut doğrulanmış protokol aynen korunur. Her tur tek kısa sonuç ve kısa aktarım promptu, eksiksiz Library arşivi.

## R125 kullanıcı incelemesi ve Enpe üretim sorumluluğu — 2026-12-15
Kullanıcı, Enpe kayıtlarını ilk üç dersteki mevcut üretim yapısıyla daha sonra kendisinin oluşturacağını açıkça bildirdi. Enpe sentezi artık ortak ekranın geliştirilmesini ve kullanıcının tasarım incelemesini bekletmez. §0.5, doğal dinleme, metin/ses kimliği, gerçek zamanlama, haklar ve diğer nihai kalite/yayın kapıları aynen geçerlidir. Kullanıcının son ekran görüntüsü ergonomik kabul değildir; 54/54 işlevsel kabul yeni yerleşimin görsel kabulü sayılmaz. Ana repo ZIP ve normal kitaplık yolu üzerinden R125 kullanıcı incelemesi sağlanır; ayrı ZIP veya elle URL parametresi gerekmez. İnceleme sürümü nihai yayın olarak ilan edilmez. İlk üç ders, Bölüm 3, mevcut ses atölyesi, kayıtlar ve R126 kilidi korunur.

## R125 kullanıcı tasarım onayı — 2026-12-15
Kullanıcı güncel R125 ekranını inceledi ve “inceledim, çok güzel. bu şekilde devam edebiliriz.” dedi. Onaylı tasarım referansı: c502ba56d440619d9051638ede37cdf1bcb074de. Bu ekranın yerleşimi, 3D/anlatım dengesi, sabit navigasyon ve kullanım biçimi korunur. Yeni kozmetik turlar açılmaz; zorunlu kusur düzeltmeleri dışında tasarım değiştirilmez. Ortak sisteme ve uygun derslere aynı düzen uygulanır; §0.1–0.7, ilk üç ALTIN REFERANS, Bölüm 3 FROZEN, Enpe/özgün kayıtlar, Q1–Q4, ANA, nihai dondurma ve yayın/R126 koşulları aynen geçerlidir. Kullanıcı ekran onayı, yapılmamış teknik kabul veya ses/görsel kalite kanıtı yerine geçmez. Enpe seslerini kullanıcı sonra üretir.


## 0.8. Onaylı sade fotogerçekçi üretim konsepti ve ünite sırası — 2026-12-16 (LOCKED)
Kullanıcı açık kararı: "konsept bu olacak ... diğer derslerin tamamını bu şekilde üretebiliriz. 4. üniteden itibaren ileriye doğru bu değişiklikleri tüm konulara uygulayalım. en son 1-2-3. üniteleri de yaparız, onlar en sona kalsın."
4. üniteden başlayarak kitabın doğrulanmış indeks sırasıyla ileriye doğru bütün uygun konuları dönüştür. 1–3. ünitelerde mevcut içerik, ses, görsel, uygulama ve kazanımları değiştirme; bunları ileriye dönük üretim tamamlandıktan sonra ele al. Bu yeni öncelik, eski geçmiş-dönüşüm sırasıyla çeliştiği yerde üstün kullanıcı kararıdır; gerçek kabul ve yayın kapılarını gevşetmez.
Onaylanan görsel konsept: tek sade sabit ekran; üst konu indeksi ve bölüm seçimi; yan yana konuya özgü fotogerçekçi deney görünümü ve canlı doğru devre şeması; ayrı hesap/gözlem şeridi; aktif cümle, ses, sabit alt ilerleme ve alıştırmalar. Formüller görseli örtmez veya onun yerine geçmez. Kırmızı DC besleme, siyah dönüş (onaylı sahne renkleri, gerçek düğüm topolojisi esas); aynı fiziksel anahtar ailesi, görünür 1/0 işaretleri ve gerçek konum; sigorta gerçekten seri; şemada açık/kapalı standart kontak sembolü. L1/L2/... ile U_L1/U_L2/... eşleşir, akım okları ve kol/toplam akım değerleri canlı modele bağlı; enerjisiz yol akım taşıyor gösterilmez. Lamba ışığı, gerilim, akım, anahtar, sigorta, arıza, metin ve ses aynı elektriksel durumu yansıtır. Onaylı fotoğraf/CGI varlıkları ve UI gereksiz yeniden üretimden korunur. Kitap içi ve sonundaki ilgili tüm sorular anlatım sonunda, açıklamalı değerlendirme ve yanlışları tekrar çözme ile sunulur.
Dört kalite direği, özgün ses/ALTIN REFERANS, önceki kazanımlar, bağımsız çevrimdışı kurulum gerektirmeyen çalışma, tüm kaynak/kalite/kabul/yayın ve yetki sınırları korunur. Hızlandırılmış gerçek üretim; yalnız zorunlu doğrulama, gereksiz kozmetik iterasyon yok. Kullanıcının konsept beğenisi görsel yön onayıdır, her teknik durumun veya fiziksel 3D, ses ve native kabulün geçtiği iddiası değildir. Beş lambalı taslakta şema, kaynak sayfası 87–88, anahtar durumları, lamba ve akım yolları gerçek topolojiyle karşılaştırılıp doğrulanmadan ürüne alınmaz. V9 bağımsız inceleme paketi ve son görsel taslağın ana uygulamaya gerçek alımı açık; bütünleşik R125/R126 kalite kapıları korunur.


## 0.9. 3D CGI ve Devre Şeması Üretim Standardı V1.0 — LOCKED
# Elektrik EDU — 3D CGI ve Devre Şeması Üretim Standardı V1.0 (LOCKED)
1. Devre şeması anlatılan konuya %100 uygun ve elektriksel olarak doğru olmalıdır.
2. Sembol, terminal, ölçüm noktası ve bağlantılar ilgili standartlara uygun olmalıdır; ampermetre seri, voltmetre ve frekansmetre ölçülecek iki nokta arasına paralel, sigorta koruduğu hat üzerinde seri bağlanır.
3. İstenmeyen kısa devre, kopuk bağlantı, yanlış seri/paralel bağlantı ve belirsiz düğüm kabul edilmez. Öğretilecek arıza açıkça ayrıştırılır.
4. CGI ve şemadaki eleman, terminal ve kablo topolojisi birebir eşleşir.
5. Onaylı fotogerçekçi kalite alt sınırdır; bileşenler fiziksel karşılıklarına benzer.
6. Anahtarın 1/0 durumu, kontak, lamba, ölçüm, akım yönü, gerilim, animasyon, formül ve anlatım tek durumdan beslenir. AC yönü DC gibi sabit gösterilmez.
7. Ortak doğrulanmış terminal/net modeli kullanılır; görsel üreticisinin rastgele bağlantıları doğrulanmadan kabul edilmez. Çizimden önce bağlantı listesi, çizimden sonra gerçek piksel/terminal ve durum uyumu kontrol edilir.
8. Onaylı varlıklar, arayüz ve kapsam dışındaki pikseller korunur; bölgesel düzeltme başka bağlantıyı değiştirmez.
9. Elektriksel doğruluk, şema–CGI eşliği, anlatım ve fotogerçekçi kalite birlikte doğrulanmadan ders nihai sayılmaz. Eksik kabul açık bildirilir. 230 V deneyleri sanal; fiziksel uygulama yalnız uygun koruma ve öğretmen gözetiminde.
10. %90 üretim/%10 zorunlu doğrulama hedefi; gereksiz tekrar yok, gerekli kabul azaltılmaz.
Yürürlük: bütün mevcut ve gelecek uygun dersler. Dört kalite standardı, §0.8 LOCKED, özgün sesler, kitap soruları, önceki kazanımlar, yetki ve yayın sınırları korunur. 4. ünite ileriye doğru, 1–3 en son. 4.5 giriş örneğinde yük anahtarından bağımsız paralel ölçüm; kitap Görsel 4.19 deneyinde ölçüm kolu S1 sonrasında, S2 sadece yükü keser. Açık kontak ile sönük lamba, kapalı kontak ile yanık lamba eşleşir.


## 0.15. ALTIN ORTAK DERS ARAYÜZÜ VE TÜM UYGULAMAYA YAYILMA YOLU — KESİN KARAR (LOCKED)

**2026-12-20 kullanıcı onayı:** Kullanıcı mevcut uygulamanın genel tema kullanımını ve 4.1.1 ders anlatım ekranını “mükemmel” buldu. Bu onaylı görünüm tüm uygulamadaki dersler için ALTIN ORTAK ARAYÜZ referansıdır. Mevcut uygulama kapsamındaki tüm dersler, kendi konu içeriklerini tek kanonik ders arayüzü içinden çağırarak açılır. Ortak görünümde gelecekte yapılacak bir değişiklik her bağlı derste aynı merkezi kaynaktan görünür.

**Ortak görünüm:** Onaylı tema ve üst başlık, kitap/bölüm indeksi, başlık, konu anlatımı ve gerçekten okunan cümlenin altyazısı, erişilebilir ses kontrolleri, sabit ilerleme/önceki/sonraki, açıklamalı değerlendirme ve sade tek ekran hiyerarşisi korunur. Konuya ait fotogerçekçi, etkileşimli 3D CGI ve mühendislikçe doğru canlı şema açıkça ayrışmış, verimli ve aynı fiziksel duruma bağlı panellerde gösterilir. Görsel paneller birbirini örtmez veya karıştırmaz. Gereksiz kontroller ve dağınık alt menüler eklenmez. Dar ekranda paneller okunabilir biçimde alt alta yerleşir.

**Ders içeriği ve öğretim:** Her derste kitabın doğrulanmış ana konusu, adı, özgün sırası, sayfa indeksi, bütün ilgili alt başlıkları ve kazanımları korunur. Konu anlatımı 14 yaş öğrencisine doğal, samimi ve doğru bir dille hazırlanır. Günlük/mesleki örnek, açıklayıcı metafor ve ek kaynak araştırması yalnız konuyu doğru ve daha anlaşılır kıldığı ölçüde, kaynağı ayırt edilerek kullanılır. Konuşma metni ekranda altyazı olarak görünür. Kitap soruları anlatım sonunda açıklamalı ölçme ve gerektiğinde tekrar çözme akışına bağlanır. Kalabalık veya yanıltıcı görseller kullanılmaz.

**3D/şema doğruluğu:** docs/VISUAL_STANDARD_V1.0.md V1.0, Q1–Q4 ve mevcut elektriksel doğruluk kilitleri bütün derslerde geçerlidir. Sembol, terminal, bağlantı, fizik, ölçüm, metin, ses, CGI, şema ve animasyon aynı doğrulanmış konu durumunu göstermelidir. Altın UI onayı teknik kabulün yerine geçmez; yapılmayan kabul PASS yazılmaz.

**Uygulama sırası:** Bölüm 3 ve 1–3. ünitelerin mevcut kazanımları korunur, dönüşüm sırası 4. üniteden başlar ve kitap sırasıyla ilerler. İlk pilot 4.1 grubu ve 4.7 onaylı ses/ölçüm kazanımlarıdır; sonra 4.2–4.6 ve değerlendirme, ardından 5. ünite ve kalan kitap kapsamı. Eski motorlar içerik bağdaştırıcısı olarak korunur; her dersin gerçek anlatımı, kayıt, CGI, deney, ölçüm ve soruları taşınmış oldukları doğrulanmadan tamamlandı sayılmaz. Tüm üretim tek ortak kabukta gerçek içerik ve işlev eşleşmesiyle tamamlanana kadar proje/ortak sistem tamamlandı veya donduruldu diye ilan edilmez.

Her doğrulanmış kazanım yalnız Elektrik_EDU main üzerinde expected-HEAD, force:false, [skip ci] ve uzak readback ile kalıcılaştırılır. Windows/Edge kullanıcı kabulü olmadan aşama tamamlandı denmez. Bu karar, önceki §0.1–0.14, §23, üretim/kabul kapıları, yetki/teslim kuralları ve DTS V3 ANA koordinasyon protokolünü değiştirmez veya gevşetmez.
