# Elektrik EDU → DTS V3 ANA | ortak çalışma devir kaydı

Durum: ANA_ALIM_DOGRULANMADI. Ayrı repo sınırı korunur; bu kayıt ANA'nın okuyabileceği EDU tarafı kaydıdır, DTS'ye gönderilmiş bildirim değildir.

- Koordinatör: DTS V3 ANA; salt okunur kanonik protokol `uysalayhan23/DevreTasarimStudyo:main:docs/dts-integration/PROTOCOL.md` (gözlenen DTS HEAD `814603b0b91582824cacd8cc1ac650ee3567a5e3`; her tur canlı yeniden oku).
- EDU gerçek ürün teslimi 13: commit `f50adb0feb7152d7e16ec8b65396cabb62f0c815`, tree `c3e74352d1b4e6126ffe5cf898b9105411470fca`, parent `40530062d1c7c3769350e3204a16c246e7e166e6`.
- Birikimli: 245 vaka, 48 kamera şablonu, 156/156 ses altyapısı, 218 kimlik / 211 rota. Kaynak geçmişi NEXT_TASK.md ve docs/edu-recovery/ kanıtlarında. Son delta `app/capacitors/models.js`, `app/guided-audio/measure-compare.js`; kanıt `docs/edu-recovery/EXISTING_COMPONENT_INSPECTION_13_EVIDENCE.json`. Git commit/tree üzerinden gerçek bloblar ve değişen dosyalar alınabilir.
- EDU bağımsız giriş: `index.html`, `BASLAT.bat`, file://. Mevcut renderer/model/registry ve yerel ses altyapısı korunur. Ortak DTS dashboard, navigasyon, storage veya paket adaptasyonu bu turda yapılmadı. ANA uygun görürse gerçek kaynak/bağımlılık ve açık kabulü değerlendirir; EDU tarafından DTS değişikliği yapılmaz.
- Açık kabul: gerçek Windows/GPU, Q1–Q4; model temsili ve gerçek üretim ölçüleri değil. Sonraki EDU işi: bobin/diyot/röle iç yapıları, katalog lesson eşleşmesi. Yeni konu açma.

## Teslim 14 — gerçek ürün adayı ve koordinasyon kaydı
DTS V3 Merkezi Geliştirme ve Bütünleşme Sistemi V1.0 (LOCKED) ve Geçmiş Kazanımları Toparlama Programı V1.0 bağlayıcıdır. DTS ANA koordinatördür; EDU kendi reposunda kalır. DTS gözlenen HEAD 032b2ba33f987481c07f6e5a4db31242b1fb6371; canlı yeniden oku. ANA_ALIM_DOGRULANMADI.
Ürün adayı: 06451c60087c9325a34a7e765ede35acfa58256a
Tree: cd329d3c653fcabeb1b7947e4781a5db3f816f5f
Parent: d636ff928952243632f27e2c3cb3811b6cb64bd0
Gerçek delta:
- AGENTS.md | 6f486fdf1a37e152d32c9fb8970a3025d530477d -> 667f53f0c21ee03dc2b02a8323f7ea887d8ef820
- NEXT_TASK.md | 8c753b63d79d1a8248f6a797d24a0e74cff9c3e8 -> a3a9f89899563991d39dc535975ca3b43226c6ce
- app/coil-diode/models.js | bf7f28fdc2a5c79216089af1a332e683fab79903 -> 3f45458bc680e260fb889ebb88ca68f46212eb3e
- app/guided-audio/measure-compare.js | 773d87a6d0d58e98d1e0896837a5f31627ee2666 -> ebc66af120629470adcd5dac2a41de9cdc272a84
- app/trans-scope/models.js | 2f192c1510df80a917fd1d8c945a6f617388a536 -> 688bca11ae8a7c40a3e9e08ca91a79439b167528
- docs/edu-recovery/CONTINUATION_PROTOCOL.md | b1eac5642e29c5215dbb2ed81b7444de3e2a994d -> db1374a6b566375064ad3d4474e166029981d53d
- docs/edu-recovery/EXISTING_COMPONENT_INSPECTION_14_EVIDENCE.json | NEW -> 042f3a8c5a63b7cdab6b43ecf0e536360e2b7779
Kanıt: docs/edu-recovery/EXISTING_COMPONENT_INSPECTION_14_EVIDENCE.json. Bobin nüve kesiti, diyot jonksiyon temsili, röle iç görünümü ve kontak konumu; 28 ağ ve hesap kontrolü, native/GPU NOT_RUN. Bağımlılıklar mevcut CGI/PBR ve A/B laboratuvarı, girişler app/coil-diode/lesson.html ve app/trans-scope/lesson.html. Storage, dashboard, paket yapısı değişmedi. Sıradaki iş: gerçek katalog lesson eşleşmesi ve hedefli eksik model iyileştirmeleri. Geçmişin bütünü henüz bağımsız olarak envanterlenmiş sayılmaz.

## Teslim 15 — katalog ve bağımsız EDU navigasyonu
DTS V3 ANA koordinatördür. Merkezi Geliştirme ve Bütünleşme Sistemi V1.0 (LOCKED) ve Geçmiş Kazanımları Toparlama Programı V1.0 bağlayıcı. DTS gözlenen HEAD 1f27733d36244ca3721cca6b95b147a031b2e6c9; her tur canlı yeniden oku. ANA_ALIM_DOGRULANMADI.
Ürün adayı: 6f3f784924f8c6ce3bc76a7f77188299ef78d2a4
Tree: eb4a4f8f9c04cf69c3ba24abaa5b63600fb32dd4
Parent: befe506b661a0279ab4fe19e7ccdca4fa56f6e47
Delta:
- NEXT_TASK.md | a3a9f89899563991d39dc535975ca3b43226c6ce -> ba4d54e4acd6c5dfdfbf043640656df373e0cccb
- app/dashboard.js | 4de78d45636cb7253adc9a3856de102efdb758d6 -> 16eeab14ddce6436df598268215d0b589c91d2d2
- docs/edu-recovery/EXISTING_CATALOG_NAVIGATION_15_EVIDENCE.json | NEW -> 7e4d62a05375ac3378eb0924c49839f0df50cf13
Kanıt: docs/edu-recovery/EXISTING_CATALOG_NAVIGATION_15_EVIDENCE.json. 218 katalog kimliği, 211 rota, 23 grup lesson key eşleşmesi; 7 alias için tam kimlikli son içerik kaydı, eski belirsiz kayıt seçim ekranı, birime dönüş ve sonraki içerik bağlantısı. Yerel dashboard mevcut v1 anahtarına isteğe bağlı id alanı eklendi; eski kayıt korunur, path çakışmasında tahmin edilmez. DTS dashboard/storage değişmedi. EDU giriş index.html ve BASLAT.bat file://. 23 mock kontrol; Windows/native NOT_RUN. Geçmişin tamamı arşiv/aday karşılaştırması PARTIAL. Sırada kaynak geçmişiyle karşılaştırma ve gerçek eksiklerin onarılması.

## Teslim 16 — özgün kaynak kurtarma
DTS V3 ANA koordinatördür. Merkezi Geliştirme ve Bütünleşme Sistemi V1.0 (LOCKED) ve Geçmiş Kazanımları Toparlama Programı V1.0 bağlayıcı. DTS gözlenen HEAD b41aa16313581e6a7bfc60c0ff31175ed2b533a5; her tur canlı yeniden oku. ANA_ALIM_DOGRULANMADI.
Kaynak koruma adayı: 9f07f3f8a23fa569f8e949a0e174726e918f6fc9
Tree: 63ed0311fb67af4952f73b56ab723c9d24605b21
Parent: 997dd3aea522b0e3e25c44d0d8f31aa0f6ade6d6
Delta:
- NEXT_TASK.md | ba4d54e4acd6c5dfdfbf043640656df373e0cccb -> 803e8ca2472bd5d9743695c63feedb5f649416cb
- docs/edu-recovery/HISTORICAL_PRESERVATION_16_EVIDENCE.json | NEW -> 907a50e2e3f1b659673abd71a0efab5d5a04d701
- docs/edu-recovery/historical/EDU_MANIFESTO_V2_VOICE_DRAFT_ORIGINAL.md | NEW -> 8000b7b42c4d050336e6a5da46b5924d3e15a383
- docs/edu-recovery/historical/MAIN_HISTORY_16.json | NEW -> d16af7b87dbe43398c1e5172928a3675e59478e0
- docs/edu-recovery/historical/catalog-r1-original.json | NEW -> 34a2897d7881a7ff6f7967e93ccc59108adb910e
Kanıt: docs/edu-recovery/HISTORICAL_PRESERVATION_16_EVIDENCE.json. İki özgün kaynak blobu birebir arşivlendi; 177 erişilebilir main commit envanteri, 5 checkpoint'te kayıp yol yok. Aktif katalog, runtime, ses, storage, dashboard ve paket değişmedi; giriş index.html/BASLAT.bat. Geçmiş kapsamı PARTIAL, native/GPU NOT_RUN. Sırada değişen tarihsel ürün kaynaklarının anlamsal karşılaştırması ve gerçek eksiklerin hedefli onarımı.

## Teslim 17 — anlatım devam kaydı gerçek onarım
DTS V3 ANA koordinatördür; Merkezi Geliştirme ve Bütünleşme Sistemi V1.0 (LOCKED) ve Geçmiş Kazanımları Toparlama Programı V1.0 bağlayıcı. DTS gözlenen HEAD ba38e076e874dfdd4d25b2bfa01db3480e620ac1, her tur canlı yeniden oku. ANA_ALIM_DOGRULANMADI.
Ürün adayı: b2e6ab50999ea84988a230bd6a9862c8915c1f4c
Tree: bf4369e26d6e6d7f99798ecf11b4ebbef2c606e2
Parent: c10862aa5c5f8ef642b04fe97650c24cd79f4678
Delta:
- NEXT_TASK.md | 803e8ca2472bd5d9743695c63feedb5f649416cb -> 21ff20022b93b40d715da9d0adcfe3b6d1ad7df2
- app/guided-audio/adapter.js | 701a0b086814a41334733117be120e1ac3eeacd5 -> 4f292527017ca56a65ad32038b8b2cd13d33628a
- docs/edu-recovery/HISTORICAL_NARRATION_RESUME_17_EVIDENCE.json | NEW -> 48547a1a0b3726075b33d4b56283bc5901c4693e
Kanıt: docs/edu-recovery/HISTORICAL_NARRATION_RESUME_17_EVIDENCE.json. Ortak anlatım adapteri ilk render'da önceki devam kaydını eziyordu; eski kaynakla tekrar üretildi, onarıldı. Yerel narration:v1 aynı anahtar, isteğe bağlı id/metin alanları; eski kayıtla uyumlu. İlk ders kaynakları ve sesler değişmedi. EDU giriş index.html/BASLAT.bat, mevcut ders şablonları; DTS dashboard/storage/paket değişmedi. 10 mock kontrolü, native/Windows/ses NOT_RUN. Tarihsel kapsam PARTIAL. Sırada değişen tarihsel kaynaklarda diğer gerçek işlev eksikleri ve mevcut ders iyileştirmeleri.


## Teslim 18 — katalog kaydı ve kitap filtresi
DTS ANA koordinatör; Merkezi Geliştirme ve Bütünleşme Sistemi V1.0 (LOCKED) ve Geçmiş Kazanımları Toparlama Programı V1.0 bağlayıcı. Gözlenen DTS HEAD 22a0a5b421da6f231afd10961c52eb034d24865f, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 51b6b18a6ee1bc5f784d09eecdbeae6cabb0c891
Tree: 7e9ad9a978a8ce1be26939a8555a8d75ef716e68
Parent: 71d74a72ca8cddedf4ed2c10b5d6b4024e56b2ef
Delta:
- NEXT_TASK.md | 21ff20022b93b40d715da9d0adcfe3b6d1ad7df2 -> afd934499619f810160264febbdb7ed50ab120c7
- app/dashboard.js | 16eeab14ddce6436df598268215d0b589c91d2d2 -> a37c73ac450d898bfdeba0c1f65afc33296f8136
- docs/edu-recovery/HISTORICAL_DASHBOARD_RESUME_18_EVIDENCE.json | NEW -> d46904e7eaf4d95ed7e55ee2d1663cc3f25e672f
Kanıt: docs/edu-recovery/HISTORICAL_DASHBOARD_RESUME_18_EVIDENCE.json. EDU bağımsız index.html/BASLAT.bat, dashboard.js; mevcut localStorage dashboard:v1 anahtarı ve rota allowlist korunur. Kitap filtresi tercihi kalıcı, kimlikli devam kaydı güncel izinli rota ile çözülür; eski belirsiz kayıtta seçim, geçersiz kimlikte otomatik açma yok. 2 RED, 8 GREEN V8 fonksiyon/sözdizimi; gerçek UI/Windows NOT_RUN, rota taşıma sentetik fixture. DTS dashboard/storage/paket değişmedi. 245 vaka, ilk ders, sesler ve katalog korunur. Tarihsel kapsam PARTIAL. Sıradaki iş diğer mevcut ders kusurlarının hedefli onarımı.


## Teslim 19 — mevcut gözlem ve sonuç vakalarında oturum içi ilerleme
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 804e212af7ac7d512c31c68faf9fba8a816aaf48, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 84d57e816c1c9d001a3805e34e1915082616c30b
Tree: 3d545cd57a1aa4203a67a2f9eab154d29a562734
Parent: fc05c51141fa3b3b1b5e4180f525b1c147cda235
Delta:
- NEXT_TASK.md | afd934499619f810160264febbdb7ed50ab120c7 -> 23a7ffb7d4164755dfd67bc99d51bbbee0f2a406
- app/guided-audio/reasoning.js | 7da0261b613ac999313ea44f44b41a1804085aba -> 82cd74c6f7eccc2ee2e344ab0cec2f2133959068
- docs/edu-recovery/EXISTING_REASONING_PROGRESS_19_EVIDENCE.json | NEW -> ec03e30e8e00452c2c221c18b9257f36ea71b219
Kanıt: docs/edu-recovery/EXISTING_REASONING_PROGRESS_19_EVIDENCE.json. Bağımsız EDU index.html/BASLAT.bat ve mevcut ders şablonları, app/guided-audio/reasoning.js ortak motoru. Oturum içi vaka aşaması ve tamamlanma durumu korunur; açık yeniden deneme o vakayı sıfırlar. Kalıcı depolama, içerik, ses, geometri ve DTS kaynakları değişmedi. 1 RED/10 GREEN V8 mock DOM ve kaynak kontrolleri. Windows/native NOT_RUN. Tarihsel kapsam PARTIAL; diğer mevcut ders kusurlarına devam.


## Teslim 20 — mevcut gözlem ve sonuç vakalarında yerel kayıt
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 6c1191f1a9a23644c3ae42e55439647a4ef681b5, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 5dba5d434029b45f51b76eca1d1a138bca9a7efe
Tree: cdfa4e6e1df55df30019cbd7abc26a8f4fa7b987
Parent: 2af0553ab9b9bf228b5ab4e319414d6059730c2b
Delta:
- NEXT_TASK.md | 23a7ffb7d4164755dfd67bc99d51bbbee0f2a406 -> 34801a0226de6771666c8b73e55a08f274b2b205
- app/guided-audio/reasoning.js | 82cd74c6f7eccc2ee2e344ab0cec2f2133959068 -> 47f39b2515ca893f8b5b2c73f425e9b11c72b2dc
- docs/edu-recovery/EXISTING_REASONING_PERSISTENCE_20_EVIDENCE.json | NEW -> 91f665fe31e867dbb7529af8151321b600e866a9
Kanıt: docs/edu-recovery/EXISTING_REASONING_PERSISTENCE_20_EVIDENCE.json. Bağımsız EDU index.html/BASLAT.bat ve mevcut ders şablonları, app/guided-audio/reasoning.js. Sürümlü, ders/panel/sorgu kapsamlı yerel ilerleme kaydı, tam içerik imzası doğrulaması, depolama engelinde oturum içi geri dönüş. Anahtar Elektrik_EDU:reasoning:v1; DTS ortak depolamasına yazma yok. İlk ders, içerik, ses ve geometri değişmedi. 1 RED/15 GREEN V8 mock DOM/depolama ve kaynak kontrolleri. Windows/file:// NOT_RUN, çoklu sekme senkronizasyonu yok. Tarihsel kapsam PARTIAL; diğer mevcut ders kusurlarına devam.


## Teslim 21 — A/B laboratuvarı inceleme ilerlemesi
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 1629bdc2892b4d5fc6bf7fee45dd018a646245db, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 8627f3a4880e2e19ca503bf9cdecda5001491e47
Tree: 3e275ca3f76dd86243a89a3511670ca3a7727733
Parent: b06b0b55a4316091e2c4c9123eb8dbe71c5e5db9
Delta:
- NEXT_TASK.md | 34801a0226de6771666c8b73e55a08f274b2b205 -> 26f7ebb54e57518df8f8c2d5b06f0db44ff3ffff
- app/guided-audio/measure-compare.js | ebc66af120629470adcd5dac2a41de9cdc272a84 -> 02a1f642f4aedda36187f0f7426905e9e9369b72
- docs/edu-recovery/EXISTING_COMPARE_PROGRESS_21_EVIDENCE.json | NEW -> 7be7846454a75c4bc83bacb1bcaac488fc72300f
Kanıt: docs/edu-recovery/EXISTING_COMPARE_PROGRESS_21_EVIDENCE.json. Bağımsız EDU index.html/BASLAT.bat ve mevcut ders şablonları, app/guided-audio/measure-compare.js. Vaka başına oturum içi koşul/tahmin/sonuç/ilerleme; geçersiz sayısal değerde yön değerlendirmesi yapılmaz. Kalıcı depolama, gerçek model, CGI, ses ve ilk ders değişmedi. 1 RED/11 GREEN V8 mock DOM/kaynak; R11 model stub, geçersiz değer sentetik. Windows/native/GPU NOT_RUN. Tarihsel kapsam PARTIAL; diğer mevcut ders kusurlarına devam.


## Teslim 22 — A/B laboratuvarı kalıcı inceleme ilerlemesi
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD ea4eb2555ee2d0a103c0c257c6d96a1710084da4, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 3b669e8384fd61e4393914fb87bc90c44eab5023
Tree: c57a99c142e77d0b8f93203d3eefa85f03fca64d
Parent: 6dcb26244e4fba095e0b445759de8bff38efc10b
Delta:
- NEXT_TASK.md | 26f7ebb54e57518df8f8c2d5b06f0db44ff3ffff -> e345955ad6c3bec177d7e5d20363470daacf08e9
- app/guided-audio/measure-compare.js | 02a1f642f4aedda36187f0f7426905e9e9369b72 -> 0b3cd058fc35d6c8e480b4d4f568fc55bf8fe9b1
- docs/edu-recovery/EXISTING_COMPARE_PERSISTENCE_22_EVIDENCE.json | NEW -> 64fdbce0c6126f101fe9627de6ed2f1fe6c45867
Kanıt: docs/edu-recovery/EXISTING_COMPARE_PERSISTENCE_22_EVIDENCE.json. Bağımsız EDU index.html/BASLAT.bat, mevcut ders şablonları ve app/guided-audio/measure-compare.js. Ders kapsamlı Elektrik_EDU:compare:v1 yerel kayıt; güncel hesapla geri bildirim, depolama engelinde oturum içi devam. Kamera/otomatik oynatma, DTS ortak depolama, modeller, CGI, ses ve ilk ders değişmedi. 1 RED/15 GREEN V8 mock DOM/depolama/R11 stub; Windows/file://, native/GPU NOT_RUN; çoklu sekme senkronizasyonu yok. Tarihsel kapsam PARTIAL; diğer mevcut ders kusurlarına devam.


## Teslim 23 — sesli anlatım düğmeleri
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 77c61487b8432899e9cf4f4c589b94cf63900151, ANA_ALIM_DOGRULANMADI.
Ürün adayı: a884660ea2272a58598b4622575cd5fe09e445ef
Tree: b44835464d8a746c4f46c27812099d3bd7de0205
Parent: 21e0416e7f0a5f9f0e83ff74718cdec81bfecf44
Delta:
- NEXT_TASK.md | e345955ad6c3bec177d7e5d20363470daacf08e9 -> c620e5058fc97fbb37d13f49e00ab9548006b41c
- app/guided-audio/adapter.js | 4f292527017ca56a65ad32038b8b2cd13d33628a -> 667eade7a7b7c8fb16e5d8350bfccc8f7b62072b
- docs/edu-recovery/GUIDED_AUDIO_CONTROL_SYNC_23_EVIDENCE.json | NEW -> d0f020d70e3e30f53bda210bd6924fbdd5ddc1df
Kanıt: docs/edu-recovery/GUIDED_AUDIO_CONTROL_SYNC_23_EVIDENCE.json. EDU index.html/BASLAT.bat, mevcut ders şablonları ve app/guided-audio/adapter.js. Eski ders iptali sonrası ses düğmeleri eşzamanlanır; ZIP içe aktarım ve kapanan sayfa korumaları. İlk ders ve ses varlıkları değiştirilmedi. 1 RED/10 GREEN V8 mock DOM/player ve kaynak kontrolleri; gerçek ses/Windows/file:// NOT_RUN. Tarihsel kapsam PARTIAL; diğer mevcut ders kusurlarına devam.


## Teslim 24 — saklanan ses kaynağını yeniden seçme
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 3ac775f157a0f62ffa8fd72ce8001becc06860d0, ANA_ALIM_DOGRULANMADI.
Ürün adayı: c24f349c84372d63d3ea6b20b33807b586aa3766
Tree: c0baabe154d55ae921d3081d14095b024e5dd5dd
Parent: 8a92066359e0a5d55f31f3281e2229fd92d24b0d
Delta:
- NEXT_TASK.md | c620e5058fc97fbb37d13f49e00ab9548006b41c -> 24718bf2f4d3e7c5c1e41d4b5c4cd4061615ee09
- app/guided-audio/adapter.js | 667eade7a7b7c8fb16e5d8350bfccc8f7b62072b -> fa93cdcaf953033b8839466b4966b43dc2f7cff4
- docs/edu-recovery/GUIDED_AUDIO_SOURCE_SELECTION_24_EVIDENCE.json | NEW -> efd6e83a81c8faac8f3ebf32d64bca0c247ce568
Kanıt: docs/edu-recovery/GUIDED_AUDIO_SOURCE_SELECTION_24_EVIDENCE.json. EDU index.html/BASLAT.bat, mevcut ders şablonları ve app/guided-audio/adapter.js. Merkezi klasör varsayılanı korunur; daha önce kaydedilmiş ZIP ses kaydı açık kullanıcı seçimiyle yüklenir, merkezi sese dönüş ve eşzamanlı yükleme koruması. İki kaynak da saklanır; ilk ders ve ses varlıkları değiştirilmedi. 1 RED/12 GREEN V8 mock DOM/depolama/Blob/URL ve kaynak kontrolü; gerçek ses/IndexedDB/Windows/file:// NOT_RUN. Tarihsel kapsam PARTIAL; diğer mevcut ders kusurlarına devam.


## Teslim 25 — ortak anlatımda kesintisiz paragraf navigasyonu
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD ddbbe2d72c9dce90e73cab37e25896b60504a00a, ANA_ALIM_DOGRULANMADI.
Ürün adayı: efdfdb4f1ccc4752276128805df55d720f5312ac
Tree: c914a5ed37f0177cca1d75c9aa006bd07444125b
Parent: 65dce9d1ebefdb1c1418153a4295ed5be4eb1d1a
Delta:
- NEXT_TASK.md | 24718bf2f4d3e7c5c1e41d4b5c4cd4061615ee09 -> dd3abae54b1982f45690e2ffd5a07d6237cc5c2b
- app/guided-audio/adapter.js | fa93cdcaf953033b8839466b4966b43dc2f7cff4 -> 0d3fd93616e2dd3d498b12b07c911d1c6c39ff11
- docs/edu-recovery/GUIDED_AUDIO_PARAGRAPH_NAVIGATION_25_EVIDENCE.json | NEW -> a079b451b3b0611299328daee5de7f5144dd53a0
Kanıt: docs/edu-recovery/GUIDED_AUDIO_PARAGRAPH_NAVIGATION_25_EVIDENCE.json. EDU index.html/BASLAT.bat, mevcut ders şablonları ve app/guided-audio/adapter.js. Paragraf düğmeleri bölümler arasında ilerler; iç bölüm geçişinde yalnız hedef devam konumu yazılır, mevcut anlatım ve oynatma korunur. İlk ders, metinler, sesler ve modeller değiştirilmedi. 1 RED/15 GREEN V8 mock DOM/depolama/player ve sözdizimi; gerçek ses/Windows/file:// NOT_RUN. Tarihsel kapsam PARTIAL; diğer mevcut ders kusurlarına devam.


## Teslim 26 — R28 vidalar deneyinde Türkçe sayısal giriş ve öğretici geri bildirim
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD a6ad6555462d092c475bc324b61b2356f6eedba7, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 5130ee3a5ec0a81c73a85936c9bac5db3f4fbc9b
Tree: e39007531b8aa6abea65ed6adb79bc0f0ea57dac
Parent: c8722eb5a94beeb8ef65860911de87d1cfc156eb
Delta:
- NEXT_TASK.md | d1a4781380a06b9c3897f4427f8a9fbcc7c49a00 -> b26f6dc807f69b684c385c36d07a064ad96238fe
- app/r28/lesson.html | 977d93d28b9d120d0ba02e80de80fbaa0702ceb2 -> 9f8576e450f8dd468040bc735cd9383ed1659f62
- app/r28/study-compare.js | 917e6a2061c0a4904624c9df7631ae09cffb58fb -> 7f00d5879c39b613b5a9ddf41fad5976ef02268c
- docs/edu-recovery/R28_INQUIRY_DECIMAL_FEEDBACK_26_EVIDENCE.json | NEW -> ef5367a6c1e01b2b2631f99e6cef942e1f5dcb82
Kanıt: docs/edu-recovery/R28_INQUIRY_DECIMAL_FEEDBACK_26_EVIDENCE.json. EDU index.html/BASLAT.bat → app/r28/lesson.html ve study-compare.js. Türkçe virgül/nokta girişini açık doğrula; ideal tur hesabı ve fazla/eksik tahmini açıkla. Geçerli yeni deney şartı, karşılaştırma hesabı, notebook, modeller, CGI, ilk ders ve sesler korunur. 1 RED/13 GREEN V8 gerçek işleyici/mock DOM/kayıt ve kaynak kontrolü; gerçek Windows/klavye/GPU NOT_RUN. Tarihsel kapsam PARTIAL; diğer mevcut ders kusurlarına devam.


## Teslim 27 — eğitim ilerleme kayıtlarının çakışma koruması
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD a6ad6555462d092c475bc324b61b2356f6eedba7, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 43db4d385087fce9135b41e268b1f2fcb45bcd15
Tree: c4021cc058cfffb48bbad9175f15eae2baf5d5a2
Parent: 30c36b1b55b1d01b3d46bde2815a79c0d3365d1f
Delta:
- NEXT_TASK.md | b26f6dc807f69b684c385c36d07a064ad96238fe -> aae255027976da84e36bbfda513c39870ed80b8b
- app/guided-audio/measure-compare.js | 0b3cd058fc35d6c8e480b4d4f568fc55bf8fe9b1 -> c27270cab78c022f69af4cab2cab4ec53ddb6f5c
- app/guided-audio/reasoning.js | 47f39b2515ca893f8b5b2c73f425e9b11c72b2dc -> 0bf55198792037a47542004c6a69d7d6a420f729
- docs/edu-recovery/EXISTING_PROGRESS_CONFLICT_GUARD_27_EVIDENCE.json | NEW -> c791fe4d86e7023415dbceda45a31c8ca02f9dc6
Kanıt: docs/edu-recovery/EXISTING_PROGRESS_CONFLICT_GUARD_27_EVIDENCE.json. EDU index.html/BASLAT.bat ve mevcut ders şablonları, app/guided-audio/reasoning.js ve measure-compare.js. Gözlenen değer değişirse eski sekmenin yazmasını engelle, oturum içi çalışmayı sürdür ve uyar. Dışarıdan silinen kayıt canlandırılmaz; boşta A/B sayfa kapanışı yeniden yazmaz. Mevcut v1 anahtarları ve şeması korunur, DTS ortak depolamasına yazılmaz. Kontrol/yazma atomik değildir, tam çoklu sekme eşzamanlaması yok. 2 RED/22 GREEN V8 mock DOM/depolama/R11 stub ve kaynak kontrolü; Windows/file:// ve GPU NOT_RUN. Model, CGI, içerik, ilk ders ve sesler değişmedi. Tarihsel kapsam PARTIAL; diğer mevcut ders kusurlarına devam.


## Teslim 28 — anlatım konumu çakışma koruması
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD e002af6bd7e35df4afbec4fa4017115952721bcf, ANA_ALIM_DOGRULANMADI.
Ürün adayı: a7dfff4611b9289cba35e34061c057a9132ec293
Tree: 304a30edff730364c0fb271f2ceefc86baaad08f
Parent: e634fe6cc40b3abbd7bb7267d08b0283777c127d
Delta:
- NEXT_TASK.md | aae255027976da84e36bbfda513c39870ed80b8b -> d50c73b0d25ec8a9e08852d8c5acf8cbcfef7411
- app/guided-audio/adapter.js | 0d3fd93616e2dd3d498b12b07c911d1c6c39ff11 -> 1ee4e53553b5fa810d9289a34da58e53c5848d84
- docs/edu-recovery/GUIDED_AUDIO_CHECKPOINT_CONFLICT_28_EVIDENCE.json | NEW -> 2a907dd12a30530d315fd0ebb53963a13a0015ef
Kanıt: docs/edu-recovery/GUIDED_AUDIO_CHECKPOINT_CONFLICT_28_EVIDENCE.json. EDU index.html/BASLAT.bat ve mevcut ders şablonları, app/guided-audio/adapter.js. Başlangıç ve kaynak gösterimi salt okunur, gerçek navigasyon/oynatma konumu kaydedilir. Gözlenen değer değişirse eski oturum yeni kaydın üzerine yazmaz, açık uyarı verir. Mevcut v1 anahtar ve biçim korunur, DTS ortak depolamasına yazılmaz. Kontrol/yazma atomik değildir. 2 RED/14 GREEN V8 mock DOM/depolama/player ve kaynak kontrolü; Windows/file://, gerçek ses ve GPU NOT_RUN. İlk ders, içerik, sesler ve modeller değişmedi. Tarihsel kapsam PARTIAL; diğer mevcut ders kusurlarına devam.


## Teslim 29 — dashboard son açılan dersin korunması
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 80c9c78d85e7542cf192a08723bb0d5713327f31, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 813d76b1a745497a3c7ca86dcca2fbd6828509aa
Tree: f5fac93a14108f6b06e65afa2925a3c9ee33bc84
Parent: 1e34e476db8f26079bf5024510832b0bfc30e39f
Delta:
- NEXT_TASK.md | d50c73b0d25ec8a9e08852d8c5acf8cbcfef7411 -> f34e71ad54e668be8acadd940ae05f9b63ddfeaf
- app/dashboard.js | a37c73ac450d898bfdeba0c1f65afc33296f8136 -> 6ad505a45d3646876c6c32767912006d55b0c7f6
- docs/edu-recovery/DASHBOARD_PROGRESS_MERGE_29_EVIDENCE.json | NEW -> fef5a392d418f6af40463bb20912e16597baccf4
Kanıt: docs/edu-recovery/DASHBOARD_PROGRESS_MERGE_29_EVIDENCE.json. EDU index.html/BASLAT.bat, app/dashboard.js. Güncel dashboard kaydından yalnız kullanıcı eyleminin değiştirdiği alanlar birleştirilir; son açılan ders diğer sekmenin gezinmesiyle kaybolmaz. Dış silme/okunamayan kayıt korunur; yerel kayıt engelinde oturum içinde çalışma sürer. Mevcut v1 anahtar/biçim korunur; DTS ortak depolamasına yazılmaz. Okuma-yazma atomik değildir. 1 RED/11 GREEN V8 mock DOM/depolama/katalog; Windows/file:// NOT_RUN. Rota izin listesi, dersler, içerik, sesler ve modeller değişmedi. Tarihsel kapsam PARTIAL; diğer mevcut ders kusurlarına devam.


## Teslim 30 — AKILLI TOPLU GELİŞTİRME: 23 ders grubu şablonunda hedefli tekrar
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD d8afc40418be2f7944b5bd18eee70c1b279d99a3, ANA_ALIM_DOGRULANMADI.
Ürün adayı: d94ff57e4dac28393c71e6453814cbd24c330daa
Tree: a1bc890416f275fc91f46aeec63adca074f08bbe
Parent: 0a5b78a04f549cf8ad1ec118ff4e1062b3ceec47
Başlangıç HEAD: 5dfff7709bcdc032c55c3a9c9382c810294c08a9
Delta:
- NEXT_TASK.md | f34e71ad54e668be8acadd940ae05f9b63ddfeaf -> af06ee02d683f51d18d2da54b12e89c09ff6c905
- app/batch/runtime.js | 76b7a2150f928926cad4fd578dd6dfcad881f1f4 -> 1c143cbdbbddfff722b1be1bb835d95db2a43ff6
- app/bell/runtime.js | 8fe539a7e0c4262145e07b7be82b04e043fcb0c9 -> 6c916e27d9322ec217005564a53614fac8f28e89
- app/book-end/runtime.js | cb4d5b34101cc81b858dc76af1b7b0656ce33404 -> 5e0cbd2e0c0dea3f7c44da6f9316790c0c024876
- app/capacitors/runtime.js | cece5cfdc86f6e115cc604fd69ff24635f95915a -> a543f70b7047fc17926889cdc9745229f3f75be9
- app/coil-diode/runtime.js | 5e9d3460e1901ec4de5484eb9b448877efc0e5b4 -> 089fa4bd925d68f1ad54524b837c9d6717c34363
- app/draw9/runtime.js | 2f3f067bcee14f706bd108934fea3c7994465d3f -> 55fc50dd2a8ef32e15aa7aee3cec5978bfb3c66e
- app/earth10/runtime.js | 31e258de45502e5411e14cdce75821fc4352c317 -> b0cea78f14fb2ab60d9ee810f2846318b67b1eb3
- app/install-apps/runtime.js | a3a6badfe00a77afe77eb32c548990f35833834a -> 40562aeb8bd510e03cbb9a1b3272031673a45131
- app/installation/runtime.js | 0b48494954d5b54f540b7c086e8f2ea679886afb -> 81c121e9f74ab0d02d28f75dd5f16c7d9392ee53
- app/light-lab/runtime.js | 763a551d64c11f95875070eaba58b6bb1b11b0a5 -> 11e111517ec7b7a07f19d5c1532ca75af4c54f2d
- app/lighting/runtime.js | 16c9a5eb2401c0b65a7c762ae03e8d8d7ba3498b -> 99616c659dfa780685465973e5cf3892bf1a52e9
- app/measurement/runtime.js | a6ee0235f5454eefbf40a54e5aee7a82f89ed414 -> 0ed6c6c6ed458ad702da419b103fff0909b22a10
- app/mechanics/runtime.js | 4156c0b07d4bfd9f07012b64732ab16237d45898 -> 5a63d251ce665ea53ca177c268c1f112bac7035d
- app/meters/runtime.js | 344ba6390983797ed3f3da9a8e644ee0ad8ee00f -> 3cc30aebfaa026146170188abafa634e0179fc2c
- app/paper9/runtime.js | d540140e3e7c02b8f7cfe6e1c208c26cd0a63380 -> b191f3e7ea8cc36f4c2d6b0a7b7d52bb654a1727
- app/pcb/runtime.js | b3e0028ee7d2304504ebf023ac245b126fa7ce8d -> 099fba704b969b4a0056e0537ebf88fa8dbc9585
- app/power-supply/runtime.js | 565323df948b53f6f612766762691cdd4d593247 -> eac26b793077c17fa88557554e5f6fefe3185623
- app/reg-solder/runtime.js | 9b5aea3cba33e929b50f214f48794eceee03bac3 -> bcc5e287f1cfddf83f410ccd6d3fcfce2aaf13c1
- app/resistors/runtime.js | 9cc8bbe8a99eae69891edf7593726667d3cf3b3b -> 6c576332ebcea103d3e7ddce38fa8ebb63ab2f8a
- app/review9/runtime.js | 2daeb73d7f66400cffd80192129c8ff4dcc77526 -> e18fda3308f6654702f567b49cc617a106b8d52c
- app/tools9/runtime.js | f1947082d65cce81c7421ff3ca7dd009be79a349 -> 252b4c3b859fee3cac1ef96e673d0cf3ba5db9c6
- app/trans-scope/runtime.js | 0c8dd83d613e3ce377f4f752db270a2f5102e8f9 -> bd05ca5c5eff24b5dc85268494421e4cd97adece
- app/transition/runtime.js | 25f164bc84de33b1763197508444d1333fea96ac -> 889e188e5d2d84138f8b3fbe62ebd13e4c263a50
- docs/edu-recovery/BATCH_30_IMPORT_REVIEW_RESET_EVIDENCE.json | NEW -> 8b018676a62c735a697c7d8ad76e5e0abfaa9009
- docs/edu-recovery/BATCH_30_TARGETED_QUIZ_REVIEW_EVIDENCE.json | NEW -> ba1c4090777da96e57caa3d46cba12abccad8a6a
- docs/edu-recovery/BATCH_30_TARGETED_QUIZ_REVIEW_EXTENSION_EVIDENCE.json | NEW -> 8d929018783117cdac19b11bf26cbd03e4ccd602
Kanıt: docs/edu-recovery/BATCH_30_TARGETED_QUIZ_REVIEW_EVIDENCE.json, BATCH_30_TARGETED_QUIZ_REVIEW_EXTENSION_EVIDENCE.json, BATCH_30_IMPORT_REVIEW_RESET_EVIDENCE.json. EDU index.html/BASLAT.bat → mevcut 23 grup ders şablonu; cevaplanan/yanlış/boş sayısı, yanlış ve boş sorulara tekrar, açıklama görünürlüğü, tüm sorulara dönüş ve JSON yedekten açılışta görünüm sıfırlama. Mevcut ana sorular, kayıt şeması, modeller, CGI, sesler, ilk ders ve rota izin listesi değişmedi. 222 hedefli mock DOM/sentetik soru/sözdizimi kontrolü; bunlar 222 bağımsız native kabul değildir. Windows/file://, GPU ve ses NOT_RUN, geçmiş kapsam PARTIAL. Hız beklentisi doğrultusunda aynı nitelikteki işleri toplu ele al; kalite ve kitap sırası, yetki ve bütünleşme sınırları değişmez.


## Teslim 31 — AKILLI TOPLU GELİŞTİRME: 19 bağımsız ders
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD cf49d6e04d598eb4a1bfa154b58bd652feb728f8, ANA_ALIM_DOGRULANMADI.
Ürün adayı: ec5dab3f617d051d0d85d77618c42f79f028a438
Tree: fa0024f07c2619977c12d0a74a24332815399021
Parent: 888256eff5f7c473286fa3dbeaf9938c4866e905
Başlangıç HEAD: 6f59af52883d8b707636d74ae33a3c93101420ef
Delta:
- NEXT_TASK.md | af06ee02d683f51d18d2da54b12e89c09ff6c905 -> 20d67bc1c88e2c27f6585f39b8497fac3d5f8b1f
- app/r11/runtime.js | d57250ccfc809f7b7093c0bb4ec18d5cb1f0a3f4 -> 60e42eede8d39b64c8bb211125687d7807865423
- app/r12/runtime.js | e9c42e6346ac9abe4f35905b1bcd21e211e87815 -> 506f24b126afed54e03678f77664c7233f47f4f5
- app/r13/runtime.js | ac2a53e1b93bdd1b9fbedb311a284f72844dc020 -> 656842db2294c81a747e2402ff0c7df9e7ca32e9
- app/r14/runtime.js | bd85a73d47ecbb805c7cafea9d2eb8547d83c5c3 -> 49e7512d34fb6b5e48bcd233da64de9bde8c0ab0
- app/r15/runtime.js | fac9829798cfb7d3677a389fd30ad1a33035bffa -> 0decfada500d512082f8674f1ba5037bda4345aa
- app/r16/runtime.js | 8086b8589cc6e91d5a3a41bf9a57bb1b5e6c45bd -> 38fcf7f4ccfb053763bc02c6cac932a7a2ff3e9c
- app/r17/runtime.js | 1db15289b0cadbab52a632400ed10ad12517376b -> d1f3a3cd9a5aca807e1327b922e30c6f56faaa15
- app/r18/runtime.js | 1e83986089f90c3aaaedb23854d00db525a62d5d -> d0b24320d6fa353b2317ae6dbee5c22913fb4f2d
- app/r19/runtime.js | 48343c84c0abac06e8216c288b6485e6d4635068 -> 83ca332c0f0aadd350e9b555f0762999233eb839
- app/r21/runtime.js | 0d9df2a8ac3105f0ce2fccba0d8212558c6bf1a6 -> 52a545ec868a88645c1cbe08bf9ee417c22a2853
- app/r22/runtime.js | b9cf046ffb5e75f763bb4457561e6d923d82fcaf -> 4111dec491addbbc168b20e76b2fe77d0a461a8b
- app/r23/runtime.js | 89b2624d9d6b9bca47a0df4c2eb1edf673e8cb2e -> f2007eccd3b6d38467b84f16206c4ed0ff84a822
- app/r24/runtime.js | 21f749712e832b49ea3d5f806ef73386510667bd -> b8a10bddcc917e5db7b600c1627fba41e5c4aba5
- app/r25/runtime.js | f89824ae2a79a432413016ce3b07841930c2680a -> 70904d93145a0fe5222c919b88fcf26d41ca4c9a
- app/r26/runtime.js | 143a6de48d8290b45626b27383542f615434f6b6 -> cecc6294945e72c20388f82e1d3333f993683252
- app/r27/runtime.js | 4101ebca27528a4aee11ae4f5882346cf650f76f -> b0537d85f61142a08cde8f596eb628bc578ce586
- app/r7/runtime.js | 7a80b4b5aa92e30ae0b08aed1c2efa94c415cc92 -> dc8112e5fa8b8d67e56dcaf156d9646b480e0cfa
- app/r8/runtime.js | 1a840d46f031e1381c5fcd9dca6f075f03bf8089 -> 8e153916ff4b081b131a3d96d57a3de9384ad3ec
- app/r9/runtime.js | 576b2ecfe56676a82ca587a1b71178196b9bc16f -> dff16f3d611f254c1bf7cc3fd48505e0503e20d7
- docs/edu-recovery/BATCH_31_INDIVIDUAL_QUIZ_REVIEW_EVIDENCE.json | NEW -> a3b63c616f6a10dc45a27422929888953dff74f2
- docs/edu-recovery/BATCH_31_INDIVIDUAL_QUIZ_REVIEW_EXTENSION_EVIDENCE.json | NEW -> 5877c3d942d9228a20aed7b3ed452c80ad5b07ed
Kanıt: docs/edu-recovery/BATCH_31_INDIVIDUAL_QUIZ_REVIEW_EVIDENCE.json ve BATCH_31_INDIVIDUAL_QUIZ_REVIEW_EXTENSION_EVIDENCE.json. EDU index.html/BASLAT.bat → R7–9, R11–19, R21–27 bağımsız dersler. Yanlış/boş odaklı tekrar, ilerleme sayacı, açıklama görünürlüğü, yeniden süzme ve tüm sorulara dönüş. Önceki 23 grup şablonu korunur; soru ve model kaynakları değişmedi. Yeni kalıcı kayıt eklenmedi. 171 mock DOM/sentetik soru/sözdizimi kontrolü; gerçek Windows/file://, GPU ve ses NOT_RUN; geçmiş kapsam PARTIAL. İlk filtre hatası aday öncesinde düzeltildi, araç çağrı sınırı nedeniyle iki adayda tamamlandı. R10/R20/R28 ayrı yapıları ve ilk ders korunarak kapsam dışı bırakıldı. Sonraki toplu tur özel değerlendirme ve diğer mühendislik/pedagoji eksiklerine yönelsin.


## Teslim 32 — özel değerlendirme sistemleri
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 20ab5fbed4eafa09e564eac0f66f1154cc6012b2, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 2d8aed0d5eb0938cfd95b87fc7e1f143fe60ba2f
Tree: 8e4a86ae93dbbac90d1e6e32dbf1dadf3d5e0843
Parent: 984f7eef75fccfea6c243d792a54807dc4933923
Delta:
- NEXT_TASK.md | 20d67bc1c88e2c27f6585f39b8497fac3d5f8b1f -> 61091f6bb010c97cbe4e23cc343bdd7e153aaced
- app/r10/runtime.js | bbdbc4e649b3bab5f20381d212807a05b7331474 -> 5fcceec3b45f8f1382a0641717dbe32256deae11
- app/r20/runtime.js | 1a62621fcdab1dcb2a403623edb23bd65fc20229 -> c2554ac87c67bdc3155afb4a9a3c622b08a58fdc
- app/r28/runtime.js | e94639ae0ad833aa5647408097a14c6641faa074 -> cbf1bf195d17136413469ffe8e1adfe00e71e02d
- docs/edu-recovery/BATCH_32_SPECIAL_ASSESSMENT_REVIEW_EVIDENCE.json | NEW -> 9c7a368e0c02dd60e92206b070079a5f24998d57
Kanıt: docs/edu-recovery/BATCH_32_SPECIAL_ASSESSMENT_REVIEW_EVIDENCE.json. EDU index.html/BASLAT.bat → R10/R20/R28. Hedefli tekrar, açıklama görünürlüğü ve ilerleme; R10/R20 önceki kart sınıflandırma değerlendirmesi yeniden gösterilir, R28 yedek açılışında filtre sıfırlanır. Önceki 42 ders ve grup şablonu, ilk ders, soru içerikleri, puanlama, kayıt şeması ve modeller korunur. 35 hedefli mock DOM/sentetik soru/sözdizimi kontrolü; gerçek Windows/file://, GPU ve ses NOT_RUN. Geçmiş kapsam PARTIAL. Sonraki toplu tur mühendislik ve içerik eksiklerine yönelsin.


## Teslim 33 — ölçüm ve temas model doğruluğu
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 8904aa5f14871c90293e1f70f94ae62aa4cf5788, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 74a48a9979d27ced371b4895f2a9dd174469d7ec
Tree: c78d48da3e745c71643b656ab825f53c395fecf8
Parent: 5925af4fca316f4f29a1b95cff887a39b6bf7f57
Delta:
- NEXT_TASK.md | 61091f6bb010c97cbe4e23cc343bdd7e153aaced -> aa9b67b3a7e03fdbf9dea3ecbd1340642090cd28
- app/r12/model.js | ca34b8023ad5546e0f54166bcd55616799bd135d -> 1b016a2ab1ebbcfa3dc1206c450f46261f4f393a
- app/r13/model.js | 8c6d173e9d1947db02c4c2467317378a29464c3f -> 9e3969f23a6b9b5bb5f940a3c6746664458441dc
- app/r25/model.js | 06246b92eb550a7176a7bfa1359389b2778b949e -> 7c6d51961675ba3eb19bc6a02097a0c00226a461
- app/r25/runtime.js | 70904d93145a0fe5222c919b88fcf26d41ca4c9a -> aec62870498d269e5021365ffa077868438c8a2f
- docs/edu-recovery/BATCH_33_ENGINEERING_MEASUREMENT_EVIDENCE.json | NEW -> 936c92942756a3b76fa17396cdf4742ac98e66d0
Kanıt: docs/edu-recovery/BATCH_33_ENGINEERING_MEASUREMENT_EVIDENCE.json. EDU index.html/BASLAT.bat → R12/R13/R25. R12 kumpas yarım-adım kararlı yuvarlama, R13 açılma sonrası cırcır temas kanıtı temizliği, R25 güncel sanal hazırlık onaylarına göre kayıt kapısı ve düğme. 3 RED/20 GREEN model kontrolü, 193192 örneklenmiş ondalık kombinasyon. R12/R13 model bağımlıları aynı imzaları kullanır. Geometri/CGI, metin, ilk ders, 45 değerlendirme şablonu korunur. Gerçek ölçüm, Windows/file://, GPU ve ses NOT_RUN. Geçmiş kapsam PARTIAL; sonraki toplu tur diğer mühendislik/pedagoji eksikleri.


## Teslim 34 — altı atölye deneyinde kayıt tutarlılığı
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 7c8f4abef06400fdc03e78f572bb8b881775de52, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 1bf8d017ad6e7bf7c921988ff21c4bc4aa688103
Tree: aa328e89c7492f889a132a3f364d53d8fb3d79e9
Parent: 59e617364e72c18edca1fe735948b4d55c301166
Delta:
- NEXT_TASK.md | aa9b67b3a7e03fdbf9dea3ecbd1340642090cd28 -> 71f1b17818bfe0824eb650c09b05c8b77c0285ef
- app/r21/runtime.js | 52a545ec868a88645c1cbe08bf9ee417c22a2853 -> b987d256841e0d397e29a986dbb45ed4a8a82c21
- app/r23/runtime.js | f2007eccd3b6d38467b84f16206c4ed0ff84a822 -> b4267a3ee4884e60f23ed9164b0850165a16d982
- app/r24/runtime.js | b8a10bddcc917e5db7b600c1627fba41e5c4aba5 -> 99cdc711939921480f7fceee0e30607c93adc0bc
- app/r25/runtime.js | aec62870498d269e5021365ffa077868438c8a2f -> 4c23f8e6d85eff6d409bd0f682d19946567fa2ce
- app/r26/runtime.js | cecc6294945e72c20388f82e1d3333f993683252 -> 4b278472dc0f8486742e35ffeab7510c877f8e9c
- app/r27/runtime.js | b0537d85f61142a08cde8f596eb628bc578ce586 -> 7e8ac7f0a51638d254da88aa26327d06f321ce0f
- docs/edu-recovery/BATCH_34_WORKSHOP_RECORD_CONSISTENCY_EVIDENCE.json | NEW -> d30d6094f4f69019dfe669b20626dfaf56cf1b33
Kanıt: docs/edu-recovery/BATCH_34_WORKSHOP_RECORD_CONSISTENCY_EVIDENCE.json. EDU index.html/BASLAT.bat → R21/R23–R27. Açık tablo temizleme eylemi son deneyin tekrar kayıt iznini geri getirir; mükerrer kayıt engeli korunur. R21/R24 güncel sanal hazırlık kapıları kayıt düğmesi/işleyicisinde uygulanır. R23 etkisiz hareket kaydı/temizlik durumunu sıfırlamaz. 8 RED/34 GREEN gerçek işleyici parçaları, mock durum/kapı ve sözdizimi; gerçek Windows/file://, GPU ve ses NOT_RUN. Model/CGI, metin, ilk ders, 45 değerlendirme şablonu korunur. Geçmiş kapsam PARTIAL; sonraki toplu tur bağımlı ölçüm modeli regresyonu ve diğer mühendislik/pedagoji eksikleri.


## Teslim 35 — bağımlı model regresyonu ve yedi mini deneyin ilerlemesi
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 7c8f4abef06400fdc03e78f572bb8b881775de52, ANA_ALIM_DOGRULANMADI.
Ürün adayı: fb7ce0a9f043749373be4eb4641a38a06172ded0
Tree: c00201118f92f3eb6288319f69c2ad4edac3d4bf
Parent: 94bcc76aa0bee53238eb5d6cfaf4aea7413a4ccd
Delta:
- NEXT_TASK.md | 71f1b17818bfe0824eb650c09b05c8b77c0285ef -> 53947826de9947875ff1c13a1ffc0100e34619c0
- app/r20/runtime.js | c2554ac87c67bdc3155afb4a9a3c622b08a58fdc -> ee4e61ea2f39bb43d8825fb1cfa43a10016ef810
- docs/edu-recovery/BATCH_35_DEPENDENT_MEASUREMENT_AND_MINILAB_EVIDENCE.json | NEW -> cac354734bf82334e5c5fa911d268196ae191342
Kanıt: docs/edu-recovery/BATCH_35_DEPENDENT_MEASUREMENT_AND_MINILAB_EVIDENCE.json. R14/R20/R21/R22/R24 mevcut bağımlı modeller, gerçek ders örnekleri ve sayısal regresyon: 23.814 tolerans/kesim kombinasyonu, 156 geçerli ölçüm girişi; üç tel örneği ve yedi karşılaştırma, altı R24 malzeme/strok birleşimi. R20 mini deneylerin koşul/tahmini oturum içinde ayrı korunur; değerlendirme/doğru tahmin sayıları ayrılır. 1 RED/42 GREEN V8 model/işleyici kontrolü; gerçek Windows/file://, GPU, ses ve fiziksel ölçüm NOT_RUN. Model/CGI, metin, ilk ders, 45 değerlendirme şablonu korunur. Geçmiş kapsam PARTIAL. Sonraki toplu tur yüksek etkili mevcut ders eksiklerine.


## Teslim 36 — takometre penceresi ve sıcaklık uygulaması doğruluğu
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 03c116f65d5f06cdf2c0cf4480ba1eba516dee2f, ANA_ALIM_DOGRULANMADI.
Ürün adayı: d96dfc82dff030bfbf39041a8aebd7e9bfd7b2ee
Tree: c3f57d4a3515563f2ef149b11fcc485d664c6bbb
Parent: f3b6e4b095f74b608f89dac2482e164b5c58e1a7
Delta:
- NEXT_TASK.md | 53947826de9947875ff1c13a1ffc0100e34619c0 -> 25ab983dfc333820d01309dfcb9c4deeb23369c2
- app/r17/model.js | 96ea3dd7816cfc943a5413188889cb267f228771 -> 33fdf0c03e91f6f9bdb6210051633d5c9a81f9e9
- app/r19/model.js | 572ab93be650ef087f1ad50bb02c2796a7a5923f -> 4fe6d362fcd4ba488c2730f63887edf893eb4601
- app/r19/runtime.js | 83ca332c0f0aadd350e9b555f0762999233eb839 -> 240f13cf78c5426f024fee58b2234c936571a551
- docs/edu-recovery/BATCH_36_DIAGNOSTIC_WINDOW_AND_CLOSURE_EVIDENCE.json | NEW -> 33f6c6b1063b7462c49c0d669775051240e3ed99
Kanıt: docs/edu-recovery/BATCH_36_DIAGNOSTIC_WINDOW_AND_CLOSURE_EVIDENCE.json. R17 erken ölçüm penceresi tamamlanması engellendi; makine hassasiyetindeki sınır yuvarlaması dışında tam süre şartı. Beş gerçek ders senaryosu; 1200,1200,2400,1080 RPM ve optik sinyal yok; yanlış ayar/kayma tanı örnekleridir. R19 duruş ve doğrulanmış izolasyon ayrılır; tek tetik mükerrer kaydedilmez, yeni eşit değerli ölçüm kabul. R18 ses ve R19 sıcaklık matematiksel regresyonu. 3 RED/35 GREEN V8 model/işleyici kontrolleri; gerçek Windows/file://, GPU, ses ve fiziksel cihaz NOT_RUN. İlk ders, 245 vaka, 45 değerlendirme şablonu ve CGI korunur. Geçmiş kapsam PARTIAL; diğer yüksek etkili model ve pedagojik eksikler.


## Teslim 37 — elektriksel devre modellerinin doğruluğu
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 1810f2b3553d3e20995d7ec831633174a0485e23, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 227e71041c722ef1e6b2fdf1a0005010eef9c092
Tree: 8130dc9e1582c91f43ce7a1999970f93a224a765
Parent: e6c0589eacb99cdd974db8960ded65c569a59a6b
Delta:
- NEXT_TASK.md | 25ab983dfc333820d01309dfcb9c4deeb23369c2 -> d6dbfd15fdcb5c3a19288ec6a1985aa6970775d0
- app/meters/models.js | b9a826cf6e07e62731a2764630f1d706d1cf18d8 -> 0931a5576fc951bc910e1b306d40ca8484c161d1
- app/meters/runtime.js | 3cc30aebfaa026146170188abafa634e0179fc2c -> d8dfd9eaa6efbc43c8997a458bbe5ed75cbdb239
- app/resistors/models.js | 5f3566f2fef76527aff5d5bb26998a5614db8a25 -> b9ef4fadffd1033b48604636c60246db9d977597
- docs/edu-recovery/BATCH_37_ELECTRONICS_NETWORK_EVIDENCE.json | NEW -> 89b97a8b3f317c7711d1fab97f1f700431ca3ae5
Kanıt: docs/edu-recovery/BATCH_37_ELECTRONICS_NETWORK_EVIDENCE.json. Direnç ağında birim gerilim çözümü ve gerçek kaynak ölçeklemesi; enerjisiz ağın eşdeğer direnci korunur, açık devre tanımsız. Çok dirençli seri ağda iki anahtardan herhangi biri açılınca akım kesilir; seri anahtar açıklaması. 11664 direnç, 360 ölçü aleti, 2000 kondansatör, 270 diyot kombinasyonu; toplam 14294. 2 RED/11 GREEN V8 model/kaynak kontrolü. Kondansatör ve diyot modelleri regresyonla doğrulandı, değiştirilmedi. Gerçek Windows/file://, GPU, ses ve fiziksel cihaz NOT_RUN. İlk ders, CGI, soru, ses ve önceki kazanımlar korunur. Geçmiş kapsam PARTIAL; sonraki toplu tur elektronik ve mühendislik/pedagoji eksikleri.


## Teslim 38 — doğrultucu açık arıza ve tesisat regresyonu
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 2836acb87c50f5f65c1c1136ae32b09903545046, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 5eea187fde176d25a64710baec36e2dd0689522b
Tree: d1b7c0489a563475d5e8275fdab06a86ae84acfc
Parent: 9735ab6903f8176f270e736480b963acd558b01d
Delta:
- NEXT_TASK.md | d6dbfd15fdcb5c3a19288ec6a1985aa6970775d0 -> 888d7dbcaf7d9e04666d09592d369df794127162
- app/power-supply/models.js | f9b769c37834803bdb1cfedf1e1bd2d5caa8b0dc -> d617c22bc3939a9df40fc80fd85fba71dd25bc6f
- app/power-supply/runtime.js | eac26b793077c17fa88557554e5f6fefe3185623 -> d54016c8c0f1b5cf502d960051bd44457c3440ef
- docs/edu-recovery/BATCH_38_RECTIFIER_AND_INSTALLATION_EVIDENCE.json | NEW -> 4bf279661dbab0a83b89bcb12c62b3fd64dc25cf
Kanıt: docs/edu-recovery/BATCH_38_RECTIFIER_AND_INSTALLATION_EVIDENCE.json. Yarım dalga açık diyot artık sıfır doğrultulmuş çıkış, enerjisiz/tek yol kopuk halde darbe yok; osiloskop interpolasyon sınır koruması, enerji kapalı regülasyon metni. 72 doğrultucu, 2048 tesisat, 1920 aydınlatma, 96 lamba kombinasyonu; 4136 toplam. 2 RED/87 GREEN. Tesisat/aydınlatma/lamba kaynakları değiştirilmedi. Gerçek Windows/file://, GPU, ses, fiziksel cihaz NOT_RUN. İlk ders, CGI, soru, ses ve önceki kazanımlar korunur. Geçmiş kapsam PARTIAL; sonraki toplu tur elektriksel ölçme ve öğretici içerik eksikleri.


## Teslim 39 — elektriksel ölçme yorumları ve sayı girişi
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 4e2529614f9a144714b3f2fa69d06f718231ef3b, ANA_ALIM_DOGRULANMADI.
Ürün adayı: e0232a06f98832f9f67dde083b748ae693877823
Tree: f881139c04723367b594d6d6a8ccc8ebc477c967
Parent: b5c0c9ec065614552b79b614c1932e6ee3fe1b27
Delta:
- NEXT_TASK.md | 888d7dbcaf7d9e04666d09592d369df794127162 -> 1b0b41255afe76e8f30adc5fb9916b6098421fcf
- app/measurement/models.js | 5dce43d5e2f58cbb7efdecc1566e02975cffc9bd -> 6b72ab92fc120027960ba36480a58156e9afa5dc
- app/measurement/runtime.js | 0ed6c6c6ed458ad702da419b103fff0909b22a10 -> 32cc0ccbe80ee8a20f9fff5581ffa3b9efcfd86c
- docs/edu-recovery/BATCH_39_MEASUREMENT_EXPLANATION_EVIDENCE.json | NEW -> cfcea80fdc21ab6c6704ec8603ed2964961b0bb3
Kanıt: docs/edu-recovery/BATCH_39_MEASUREMENT_EXPLANATION_EVIDENCE.json. Sekiz mevcut elektriksel ölçme dersinde gerçek model çıktılarından anlık hesap/yorum, Türkçe virgül veya nokta ile sayı girişi, açıkça etiketlenmiş aktif güç ve tüketim farkı aktarımı. 6912 sayısal kombinasyon, 1 RED/28 GREEN V8 hedefli kontrol. Önceki formüller, soru, anlatım/ses ve CGI kaynakları değişmedi. Gerçek Windows/file://, GPU, ses, fiziksel cihaz NOT_RUN. Geçmiş kapsam PARTIAL; sonraki toplu tur mevcut derslerin yüksek etkili mühendislik/pedagoji eksiklerine.


## Teslim 40 — 31 mevcut derste hesap açıklamaları
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 07c3c59c31440397270ed0f202356bea8746ba2a, ANA_ALIM_DOGRULANMADI.
Ürün adayı: da52659dff213b376ee5da9ee71090d0f8d7cfcc
Tree: b0bf87c4df4f32553a8e426e0e9d6189cdc0c8ae
Parent: 53bbf503415353a14cb97bb74abc32aaf6cd909f
Başlangıç HEAD: 101d8047f278d68c6e83ae271a39a0332a1cbd5d
Delta:
- NEXT_TASK.md | 1b0b41255afe76e8f30adc5fb9916b6098421fcf -> 0ea42bb23d6d1816054e5af1b22b0578e6c99936
- app/capacitors/runtime.js | a543f70b7047fc17926889cdc9745229f3f75be9 -> 65e6e6cb338c3dafee5fc43773f01c283bc67e42
- app/coil-diode/runtime.js | 089fa4bd925d68f1ad54524b837c9d6717c34363 -> 045ebb4581dcff8981aec75ff446609d6bec5ebf
- app/meters/runtime.js | d8dfd9eaa6efbc43c8997a458bbe5ed75cbdb239 -> 6e8e93886871803a34482688e1c6f53023873f6f
- app/resistors/runtime.js | 6c576332ebcea103d3e7ddce38fa8ebb63ab2f8a -> 9e9c46474a0a3b0f5292c6397e51ae9472d34016
- docs/edu-recovery/BATCH_40_COIL_METER_CALCULATION_EVIDENCE.json | NEW -> cab75f94c7a40e09c7d184b1ab100141460566ed
- docs/edu-recovery/BATCH_40_COMPONENT_CALCULATION_EVIDENCE.json | NEW -> a69c9e60f31c12502c4b13bc1d01eeecf296992e
Kanıt: docs/edu-recovery/BATCH_40_COMPONENT_CALCULATION_EVIDENCE.json ve BATCH_40_COIL_METER_CALCULATION_EVIDENCE.json. 8 direnç, 5 kondansatör, 10 bobin/diyot, 8 ölçü aleti dersi: anlık model değerlerinden formül ve işlem basamakları; açık devre, ölçüm koşulu, OL ve HOLD ayrımı. 78 hedefli açıklama/model/sözdizimi kontrolü, gerçek Windows/file://, GPU, ses ve fiziksel cihaz NOT_RUN. Üç kondansatör grubu çizim/değerlendirme dersi kapsam dışı. Formüller, soru, ses, CGI, ilk ders ve kayıt biçimi korunur. Geçmiş kapsam PARTIAL. Sonraki toplu tur yüksek etkili mevcut ders eksikleri.


## Teslim 41 — 29 mevcut ders/uygulamada anlık hesap açıklaması
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 82a513d1462896f651c4ba22d5ca91de74e9acee, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 7d66c24d429d7bbebeefa09f3a71f9c84b996f12
Tree: 8ad914779230a52dcce251deba0e559d9e858034
Parent: 2dcdb275ec522582fafa083d92321223d73c32eb
Delta:
- NEXT_TASK.md | 0ea42bb23d6d1816054e5af1b22b0578e6c99936 -> 2bd1cfc0081aefcc356922e6cf7621c86da95e72
- app/install-apps/runtime.js | 40562aeb8bd510e03cbb9a1b3272031673a45131 -> 66ce0623daa323a28266e14394c5d92b25a31f78
- app/installation/runtime.js | 81c121e9f74ab0d02d28f75dd5f16c7d9392ee53 -> 08d3b6976d6b4bada674996e2665ce924d9318f8
- app/lighting/runtime.js | 99616c659dfa780685465973e5cf3892bf1a52e9 -> 28a8cdee9eeebb8c277a679d16fb6725c185d5b9
- app/power-supply/runtime.js | d54016c8c0f1b5cf502d960051bd44457c3440ef -> bc11f97eeb8f98f98878831bd0fa1a0dd4ac2ff8
- docs/edu-recovery/BATCH_41_INSTALLATION_SUPPLY_EXPLANATIONS_EVIDENCE.json | NEW -> 0901aadfe525cf903b68fcd33c2aec2ff4617864
Kanıt: docs/edu-recovery/BATCH_41_INSTALLATION_SUPPLY_EXPLANATIONS_EVIDENCE.json. 5 tesisat/iletken, 11 aydınlatma/koruma, 5 bağlantı, 8 güç kaynağı mevcut dersinde anlık hesap ve model koşulu açıklaması. Ünite değerlendirmesinde açıklama yalnız tahmin açıldıktan sonra gösterilir. 68 hedefli gerçek model girdisi/açıklama fonksiyonu/sözdizimi kontrolü; gerçek Windows/file://, GPU, ses ve fiziksel cihaz NOT_RUN. Mevcut hesaplar, CGI, soru, ses ve kayıt biçimi korunur. Geçmiş kapsam PARTIAL; sonraki toplu tur diğer mevcut ders gruplarının yüksek etkili mühendislik/pedagoji eksikleri.


## Teslim 42 — 37 mevcut ders/uygulamada tanı ve hesap açıklaması
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD e9ffd0e0566c1700353ae704a8e4547080cccbfc, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 680d248ebc3ae520a1152a9605bf19cdc5062075
Tree: ade8305ec12eadb194b704b3def3a696aeaec760
Parent: fc6712b6408eda55aad32423f7005afe1e813c3a
Delta:
- NEXT_TASK.md | 2bd1cfc0081aefcc356922e6cf7621c86da95e72 -> 0a7736327e068c7d051a269d2a84d3f41be0e407
- app/bell/runtime.js | 6c916e27d9322ec217005564a53614fac8f28e89 -> 8ec64c602a2bddebe810b8cdbaac68a6c2a0bb73
- app/earth10/runtime.js | b0cea78f14fb2ab60d9ee810f2846318b67b1eb3 -> 4aeacc98fa7e11aafdcd12834a914b56742f38d3
- app/light-lab/runtime.js | 11e111517ec7b7a07f19d5c1532ca75af4c54f2d -> 86309c1a29a86bbe41bbee18bf0f7f4efdbe1860
- app/trans-scope/runtime.js | bd05ca5c5eff24b5dc85268494421e4cd97adece -> 52779bfb49d13c5b7ada4aed3e1a44f36ef7dc77
- docs/edu-recovery/BATCH_42_DIAGNOSTIC_AND_CONTROL_EXPLANATIONS_EVIDENCE.json | NEW -> 2f52944ad9e62e7feb99bb31555513093fadeb86
Kanıt: docs/edu-recovery/BATCH_42_DIAGNOSTIC_AND_CONTROL_EXPLANATIONS_EVIDENCE.json. 9 transistör/röle/osiloskop, 8 aydınlatma laboratuvarı, 9 topraklama, 11 zil/diyafon mevcut dersinde anlık model hesabı ve koşul açıklaması. 86 hedefli gerçek model girdisi/açıklama fonksiyonu/sözdizimi kontrolü. Gerçek Windows/file://, GPU, ses ve fiziksel cihaz NOT_RUN. Mevcut formüller, CGI, soru, ses ve kayıt biçimi korunur. Geçmiş kapsam PARTIAL; sonraki toplu tur kalan ders eksikleri ve kazanım envanteri.


## Teslim 43 — 30 mevcut ders/uygulamada atölye ve çizim açıklaması
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. Gözlenen DTS HEAD 5d2997b24ab38752ecd565cd93bb04a85f292e61, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 3cdd92eeb9d550447e4e65929db4af44e8b3b94a
Tree: 837a339b11b7959a32b2083c039fed31165f4331
Parent: 22b83274546e9b5ad85837e5300296bd8d430cff
Başlangıç HEAD: 75963ca34f85503a6389697d82305216121debda
Delta:
- NEXT_TASK.md | 0a7736327e068c7d051a269d2a84d3f41be0e407 -> 7999d1bc86a7cb494da2774b6ae790d8db9f0bc1
- app/mechanics/runtime.js | 5a63d251ce665ea53ca177c268c1f112bac7035d -> cba5ea1f29a6259d9236ca30bc73560f6cfe20fe
- app/pcb/runtime.js | 099fba704b969b4a0056e0537ebf88fa8dbc9585 -> a78cf69a6fabc55e9402d0977f4adde51d68e2ec
- app/reg-solder/runtime.js | bcc5e287f1cfddf83f410ccd6d3fcfce2aaf13c1 -> 5ef4e7d9373d3b06379a43ac869f418fc51e0ac2
- app/tools9/runtime.js | 252b4c3b859fee3cac1ef96e673d0cf3ba5db9c6 -> 201d9831b34fc0fe849eab9a2e695e407216f456
- docs/edu-recovery/BATCH_43_MECHANICS_EXPLANATIONS_EVIDENCE.json | NEW -> 32e4838fb98ebff6c5196f829ca67f791e380a87
- docs/edu-recovery/BATCH_43_WORKSHOP_DRAWING_EXPLANATIONS_EVIDENCE.json | NEW -> 634924ef54be52cc20ea6e17cb71ea4eee9df3a3
Kanıt: docs/edu-recovery/BATCH_43_WORKSHOP_DRAWING_EXPLANATIONS_EVIDENCE.json ve BATCH_43_MECHANICS_EXPLANATIONS_EVIDENCE.json. 8 regüle/lehim, 8 PCB, 10 çizim aracı, 4 mekanik mevcut dersinde anlık hesap ve süreç açıklaması. 72 hedefli gerçek model girdisi/açıklama fonksiyonu/sözdizimi kontrolü. Gerçek Windows/file://, GPU, ses ve fiziksel cihaz NOT_RUN. Mevcut formüller, CGI, soru, ses ve kayıt biçimi korunur. Geçmiş kapsam PARTIAL; sonraki toplu tur diğer grup şablonları ve kazanım envanteri.


## Teslim 44 — üretilmiş ses önceliği, Tolga geri dönüşü
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. DTS HEAD 8a7e69b2ae73388da7cb351283e614558ebcb9d6, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 4db19064f8f0c57fafcc47889efabcbece12716c
Tree: d6d234776ffe3b616ccde1b8b180ca8db2bf42df
Parent: 93d9ad0aac435ca0fb2c590263f252486a7a0b6d
Delta:
- NEXT_TASK.md | 7999d1bc86a7cb494da2774b6ae790d8db9f0bc1 -> 6f97700635a79eec9c6449acc7ad020e1e5ff32f
- app/guided-audio/adapter.js | 1ee4e53553b5fa810d9289a34da58e53c5848d84 -> fbe3dab779c3bf4b8813b9df31a1bad55485e849
- app/r4/first-voice.js | 9430b2b8eb613a8d4464c83fecc88ee0d8da2d23 -> e4ca9e561f1be1401274166ddc9621d8b620c7db
- app/r4/runtime.js | 7dd11fa9096b01aae3185de407e6dcb3d31b2fd7 -> 319eb130833e7b79ec63428b495e5904736758c4
- docs/edu-recovery/BATCH_44_RECORDED_FIRST_TOLGA_FALLBACK_EVIDENCE.json | NEW -> 152dd0c7e36ceb91bb3b7217468bdad4995cdbb8
Kullanıcı talebi: üretilmiş kayıt öncelikli, kayıt yoksa yalnız yerel Türkçe Tolga. Ortak guided adapter ve r4 yolunda politika uygulanır. Kayıt araması sürerken erken fallback yok; bilinen geçerli manifestli fakat okunamayan medya hata bildirir, başka sese sessizce geçilmez. Eski WAV/ZIP ve kayıt doğrulaması, konum ve atölye korunur. Görev/soru için açık izin sürer. 1 RED/13 GREEN kaynak ve seçim kontrolleri, sözdizimi. Gerçek Windows/Edge, Tolga erişimi ve sesli dinleme NOT_RUN; kişisel kayıtlar depoda yok ve değişmedi. Kanıt docs/edu-recovery/BATCH_44_RECORDED_FIRST_TOLGA_FALLBACK_EVIDENCE.json. Geçmiş kapsam PARTIAL. Sonraki tur gerçek etkileşim regresyonu, kalan gruplar ve kazanım envanteri.


## Teslim 45 — ses önceliği gerçek işleyici regresyonu
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. DTS HEAD b3f478deb574c8352fc66670ff6fb441cf191d24, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 93f98bd12db988819b627433e78a6200119880fb
Tree: afe69bb325c352564f7dad767549d2c75aebe2fb
Parent: 31d81dcfc27ce3ee31eb671a0d38a65da5ee083a
Delta:
- NEXT_TASK.md | 6f97700635a79eec9c6449acc7ad020e1e5ff32f -> 6cb1e2c991cc64cfe4a8fdcf7d3e5f5df83e723b
- app/guided-audio/adapter.js | fbe3dab779c3bf4b8813b9df31a1bad55485e849 -> b8be65a67460ab75ef159a49b10ab1c02875d830
- docs/edu-recovery/BATCH_45_VOICE_INTERACTION_EVIDENCE.json | NEW -> 5e5aa9e47a26c7fa1463050194841377fe0c9f5d
Ortak adapter: sessiz mod düğmeleri, kapanış sonrası oynatma koruması, ses listesi hata yönetimi ve Tolga seçiminin tekrar kontrolü. Üretilmiş merkezi/ZIP kayıt önceliği, geç gelen ses listesi, geçersiz ZIP, kayıtlı ZIP otomatik açılış ve duraklat/sürdür/durdur işleyicileri 1 RED/23 GREEN. Gerçek adapter kaynak kodu, mock DOM ve oynatıcı uçları; gerçek Windows/Edge ses NOT_RUN. R4 özel yol değişmedi ve tam işleyici regresyonu açık. Kişisel sesler, konum, mevcut dersler ve CGI korunur. Kanıt docs/edu-recovery/BATCH_45_VOICE_INTERACTION_EVIDENCE.json. Geçmiş kapsam PARTIAL. Sonraki: kalan altı grup ve kazanım envanteri; R4 etkileşim doğrulaması.


## Teslim 46 — kalan altı grup şablonunda 46 ders/uygulama açıklaması
DTS ANA koordinatör; iki bağlayıcı program yürürlükte. DTS HEAD 1398b8a602a551134628449baa262c849c20cc10, ANA_ALIM_DOGRULANMADI.
Ürün adayı: 5231da866137b202b258854f771fcdd24aa74af5
Tree: 546cff895a3ce932df6ac8c25cc904c1fc42e946
Parent: b8a9e69201d64105a1d6c5f4f060ecd5e32cc527
Başlangıç HEAD: e383a01ff27096abde284704dd52bf4d3c6f3595
Delta:
- NEXT_TASK.md | 6cb1e2c991cc64cfe4a8fdcf7d3e5f5df83e723b -> 86a4b8f53bf792c7a2b38f9aebf3855b9fbbfcd6
- app/batch/runtime.js | 1c143cbdbbddfff722b1be1bb835d95db2a43ff6 -> faab3eae03029a070601b2b28f2efea6f6049355
- app/book-end/runtime.js | 5e0cbd2e0c0dea3f7c44da6f9316790c0c024876 -> da2c2eb46a970978bd266a87a87058c4597db64a
- app/draw9/runtime.js | 55fc50dd2a8ef32e15aa7aee3cec5978bfb3c66e -> 8b2cfc2069ec86a67ee5c91a30fe360f04dc3f0b
- app/paper9/runtime.js | b191f3e7ea8cc36f4c2d6b0a7b7d52bb654a1727 -> 21e1431af92bb35757b46bb2462419bfddbef60a
- app/review9/runtime.js | e18fda3308f6654702f567b49cc617a106b8d52c -> 8503424ba37941b0e9e37d46dbb511604c45c137
- app/transition/runtime.js | 889e188e5d2d84138f8b3fbe62ebd13e4c263a50 -> 43a42b364b3098aeabd78e0362883589c7e00953
- docs/edu-recovery/BATCH_46_REMAINING_GROUP_EXPLANATIONS_EVIDENCE.json | NEW -> 6f87561c6b218fc249cf2446b92adf5f8b6834c4
10 batch, 4 book-end, 10 draw9, 10 paper9, 6 review9, 6 transition ders/uygulama girdisinde anlık hesap/süreç açıklamaları. Book-end mevcut hesap sonucu yeniden kullanılır. 99 hedefli gerçek model girdisi/açıklama fonksiyonu/sözdizimi ve kaynak kontrolü. 44–45 ses önceliği korunur. Gerçek Windows/file://, GPU, ses ve fiziksel cihaz NOT_RUN. Mevcut modeller, CGI, sorular ve kayıt biçimi değişmedi. Kanıt docs/edu-recovery/BATCH_46_REMAINING_GROUP_EXPLANATIONS_EVIDENCE.json. Geçmiş kapsam PARTIAL. Sonraki tur ders kimliği bazlı kapsam/kazanım envanteri ve eksiklikler; R4 özel ses yolu etkileşim doğrulaması açık.


2026-12-13 — R47 ADAY / KALICI KORUMA: 184 grup dersi/181 önceki açıklama eşleşmesi, 3 eksik capacitors review/drawing/drawapp açıklaması üretildi. 47 kontrol (3 eski boş sonuç RED, 44 GREEN/koruma; exact function + actual model, V8 syntax). Aday 90d8242b8f5bf3fc27f91fa4ea4909c122ebf98a, tree 1bd3c29e0331124810c3c5ee221135acc5ac7d2e, parent 1c9d52182eddd10b61ce6d5a4b1aaa78305f6aaa, base tree 3ebf3818476ed52a5262656096242ab96b131310. Runtime dd47028ec9799281352c5d02e08ee09eda416a10, kanıt 07b6b7ae4949f4a7d403437a55a50609005b5e41. Aktif runtime değiştirilmedi: native Windows/file://, tarayıcı, GPU ve ses NOT_RUN; geçmiş kapsam PARTIAL. Pasif kaynak docs/edu-recovery/candidates/R47/capacitors-runtime.js, kanıt docs/edu-recovery/BATCH_47_CAPACITOR_COVERAGE_EVIDENCE.json. ANA_ALIM_DOGRULANMADI. Sırada izinli hedefli gerçek kabul ve R4 özel ses etkileşim regresyonu; önceki testleri tekrarlama, yeni konu açma. AGENTS.md, PROJECT_MANIFESTO.md V3.0 LOCKED, MIGRATION.json, docs/edu-recovery/CONTINUATION_PROTOCOL.md, iki bağlayıcı program, DTS ANA koordinatörü (uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md; EDU yalnız kendi bağımsız reposuna yazar), §23 ve docs/VISUAL_STANDARD_V1.0.md V1.0 19 bölüm ilk görsel üretim öncesi tam okuma, Q1–Q4, kişisel ses > Tolga, WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback. Kısa rapor ve ayrı kısa aktarım dosyası, arşiv referansı korunur.


2026-12-13 — R48 ADAY / KALICI KORUMA: R4 ses listesi erişim istisnası, kapanmış sayfada yeniden oynatma ve sessiz mod pause/resume düğmeleri: 3 RED/16 GREEN (gerçek kaynak fonksiyonları, mock DOM/oynatıcı uçları, V8 syntax). Kişisel kayıt > yerel Tolga, bekleyen ZIP, yabancı/uzak ses reddi korundu. Aday 7daf8143d75516626f4ffaa68a0274771e90935b, tree 82662dd1ba10cb67cea258f2a8545bc80afbdea7, parent 6591bb712c27762d68a0cb3bbd5bf64cb8389053, base tree 51a7f10d6b968d900f13c7f8f8a85b00d89c214b. Runtime blob 150ca2e8707615b31fca0f7059e5ccd8ddad2a67, kanıt f23a1768412d7bd3af625d63f3c64987fe030e39. Pasif kaynak docs/edu-recovery/candidates/R48/r4-runtime.js, kanıt docs/edu-recovery/BATCH_48_R4_VOICE_GUARDS_EVIDENCE.json. Aktif runtime değişmedi; gerçek Windows/file://, tarayıcı, medya ve GPU NOT_RUN. R47 pasif aday korundu. ANA_ALIM_DOGRULANMADI. Geçmiş kapsam PARTIAL. Sırada R47/R48 birikimli aday karşılaştırması ve izinli gerçek kabul; native kapıları atlama, aynı engelli yöntemleri tekrarlama. AGENTS.md, PROJECT_MANIFESTO.md V3.0 LOCKED, MIGRATION.json, docs/edu-recovery/CONTINUATION_PROTOCOL.md, iki bağlayıcı program, DTS ANA koordinatörü uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md; EDU yalnız kendi bağımsız reposuna yazar. §23, docs/VISUAL_STANDARD_V1.0.md V1.0, ilk görsel üretim öncesi 19 bölüm tam okuma ve Q1–Q4. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback. Kısa rapor ve ayrı kısa aktarım dosyası, arşiv referansı korunur.


2026-12-13 — R49 BIRIKIMLI ADAY: R47/R48 pasif kaynaklar birebir blob eşleşmesiyle tek adayda birleşti. Aday 68a7a8c4b9458e4288bdf89e6f109a3ffeba628e, tree 4c3113d015ef661e17f1b394090408b75cb7f350, parent 6783f75414053ce9ce5fea41be11597cb03a632b, base tree 3d0ba1d8588969b8008b618df56ecd62aad69933. Yalnız app/capacitors/runtime.js (dd47028ec9799281352c5d02e08ee09eda416a10) ve app/r4/runtime.js (150ca2e8707615b31fca0f7059e5ccd8ddad2a67) değişti, silme yok. Her iki tam JS kaynağı syntax PASS, iki kaynak/temel eşleşmesi ve tam tree delta PASS; eski 47 ve 19 hedefli kontrol önceki adayların kanıtıdır, yeni native kabul değildir. Pasif kaynaklar main'de kalıcı; aktif runtime değişmedi. Gerçek Windows/file://, tarayıcı, GPU, medya NOT_RUN; ANA_ALIM_DOGRULANMADI; tarihsel kapsam PARTIAL. Sırada izinli gerçek kabul ortamı bulunursa birikimli aday üzerinde test; bulunamazsa açık kapıları koru ve bağımsız reg-solder performans kusurunu kaynakla doğrula. AGENTS.md, PROJECT_MANIFESTO.md V3.0 LOCKED, MIGRATION.json, docs/edu-recovery/CONTINUATION_PROTOCOL.md, NEXT_TASK.md, iki bağlayıcı program, DTS ANA koordinatörü uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md; EDU yalnız kendi repo main. §23, görsel standart Q1–Q4; kişisel kayıt > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback. Kısa rapor ve ayrı kısa aktarım, arşiv referansı korunur.


2026-12-13 — R50: reg-solder update hesap tekrarları kaldırıldı. 101 durum, model çağrıları 175→74, aynı çıktı, gerçek model + mock DOM, syntax PASS; süre ölçümü değil. Aday 000219a273b43b4af1d7a16dc523b8efa0a23844, tree 0f756c99db7e538283b0721da8425eca7d089c43, parent 6348a6f1dfb0be3764e11a24a1344fee28238432, base 3c1be5b3e6ee424ca7f47b1a8cb3693e599fe216. R47/R48 birebir dahil. Pasif kaynak docs/edu-recovery/candidates/R50/reg-solder-runtime.js (066c2f8513fd3a204759064ebe72045724dcfb12), kanıt docs/edu-recovery/BATCH_50_REG_SOLDER_PERFORMANCE_EVIDENCE.json (71211e0d623f45252a8d249bef6521aacbf4ee62). Aktif runtime değişmedi; native Windows/file://, GPU, medya NOT_RUN, ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada izinli gerçek kabul ve bağımsız ders iyileştirmesi. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R51: Meters 720, light-lab 960 karşılaştırmalı durum PASS; 1424→1072 meter hesap çağrısı, light-lab dış doğrulama 120→120 (azalma yok), model içi tekrar kaldırıldı. İlk aday null/boolean farkı reddedildi ve giderildi. Gerçek model + kaynak işlev öneki, mock kontrol, tam JS syntax; gerçek süre/native kabul değil. Birikimli aday c4fadb1dda997828a6d63ef3803f32e75c3b2897, tree 9b90b03e1f5c5e7bff0bfe8c808d1e2196aa2270, parent 53d679b4a907fbc4d88ef61625463169ebf1eaef, base ada45848313428c811885d830a01eefdf424c7d9; R47/R48/R50 kaynakları birebir dahil. Pasif R51 kaynak ve kanıt: [{"path":"docs/edu-recovery/candidates/R51/meters-runtime.js","sha":"6727989131a0391c14baad569026327869be82db"},{"path":"docs/edu-recovery/candidates/R51/light-lab-runtime.js","sha":"ed559ee544049f13e6354afa634a9e6b6b37925e"},{"path":"docs/edu-recovery/candidates/R51/light-lab-models.js","sha":"67baaca4e8784caaeaeeee87ead6f1fdb2b18143"},{"path":"docs/edu-recovery/BATCH_51_METER_LIGHT_PERFORMANCE_EVIDENCE.json","sha":"d415443b5c67b6d2a7a416c1c4c82d4cfcba4b5f"}]. Aktif runtime değişmedi. Windows/file://, GPU, medya NOT_RUN, ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada bağımsız işlev geliştirmesi ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R52: HOLD bırakma düğmesi geçersiz/OL sonrasında kullanılabilir; güvenlik onayı olmadan yeni HOLD engelli; bırakırken hesap tekrarı yok. 2 RED/17 GREEN, gerçek kaynak handler/disabled ifadesi + mock kontroller, tam JS syntax. Birikimli aday 66abd25f669e4234ad2448114d9bc08fc7823da1, tree b1439f0ee7529ff92af7be0284553a41b1429f3c, parent 41e6d78f41f22f0c9b4ef102218ab166934515de, base 7f9669385d18765ce3113f878542829d2f3e4d66. R47/R48/R50/R51 önceki kaynakları birebir dahil, meters R51 üzerine R52 delta. Pasif kaynak docs/edu-recovery/candidates/R52/meters-runtime.js (c4064abb3dd6d828369585438b9f4768de7dfa7f), kanıt docs/edu-recovery/BATCH_52_METER_HOLD_EVIDENCE.json (b57eb79c35e6e4b0a3bbd8ad4dde655428f71c76). Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN, ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada bağımsız ders işlevleri ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R53: Reg-solder ve power-supply gözlem özetleri WeakMap ile yeniden kullanılır; nesne değişimi/imza değişimi sonrası hesap yenilenir; kayıt şeması değişmedi. 26/26 karşılaştırma PASS, 88→16 çağrı (sekiz kayıt ve tekrar gösterim senaryosu), gerçek model + mock DOM, tam JS syntax; süre ölçümü değil. Birikimli aday 5d2f2303134c18905bc94afa983e846c3a7bf55a, tree 942a7b60efa9931b0d740f4085fe63fd36ea83c2, parent 0e9c15e02127eefc7cab79ff074e4b1ef6843caa, base b216b6c9f097baebcdefe8a908d5f8ef3a018f10. R47–R52 dahil; reg-solder R50 üzerine delta. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R53/reg-solder-runtime.js","sha":"9955baa4cb2587c283f65907d83dcdd7be8b64d6"},{"path":"docs/edu-recovery/candidates/R53/power-supply-runtime.js","sha":"03ed9d3fbd08e8f29d135be89de2abe4b1535885"},{"path":"docs/edu-recovery/BATCH_53_OBSERVATION_CACHE_EVIDENCE.json","sha":"d3b71358140dcc2bb739db4be1c191aed94a6816"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada bağımsız ders geliştirmesi ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R54: Reg-solder ve power-supply son iki gözlem için işaretli gerilim/dalgalanma farkları, tek/çoklu girdi değişimi ve ölçüm noktası/kademe uyarısı. R53 önbellek korunuyor. 23/23 karşılaştırma PASS (gerçek model, çıkarılmış gözlem fonksiyonları ve mock DOM, syntax); tam tarayıcı kabulü değil. Birikimli aday 08ebf9be48f43aea840ca0588ac67d9a4f008092, tree 113833dd9e87d70c8bea46d2b98d15838ff7a0a5, parent 8615f3f705b3b05e19f28b4a6afbb4f3a21d5bda, base 8b5e5ce40e90e024bcce0d753aa4687078408389. R47–R53 dahil; R53 üzerine iki kaynak delta. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R54/reg-solder-runtime.js","sha":"4c4a910ec3c094c69574b9c59b7730c69fbe455c"},{"path":"docs/edu-recovery/candidates/R54/power-supply-runtime.js","sha":"73ea23a4dde0651c88d585b172461945c48e4878"},{"path":"docs/edu-recovery/BATCH_54_OBSERVATION_COMPARISON_EVIDENCE.json","sha":"5cbc9e1fd787d7cd0a0defd84bd2d4aadfe0377b"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada bağımsız ders geliştirmesi ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R55: Meters ve light-lab son iki kayıt karşılaştırmaları; işlev/nokta/OL/geçersiz ölçüm korumaları, arıza akımı ve gövde gerilimi farkları, çizim bağlantı ve sembol geri bildirimi. 19/19 hedefli kontrol PASS (gerçek model, çıkarılmış kayıt fonksiyonu, mock DOM, tam JS syntax). Birikimli aday 1a0fdca5ce8350bc1f85c14f99de42407acc96b9, tree ab9659d73295b441286982fa26c245065d0ad11a, parent 7ea9e96da754998a6a2407951f3eb98b12c3dcb0, base c6a80fe78a00c6a245dabb90347a9bd2bd6c9a7b. R47–R54 dahil; R52 meters ve R51 light-lab üzerine delta. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R55/meters-runtime.js","sha":"fa38dc7abe71a03ace5e303d4ee89c96eb874541"},{"path":"docs/edu-recovery/candidates/R55/light-lab-runtime.js","sha":"87db36a81dc707fe3ce4de6a8a8f49313ed24e51"},{"path":"docs/edu-recovery/BATCH_55_MEASUREMENT_LIGHT_COMPARISON_EVIDENCE.json","sha":"79e24f238fb4e9ec1848c330c93b00cd35c854aa"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada diğer ölçüm modülleri ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R56: Kondansatör, bobin/diyot, transistör/röle/osiloskop son iki gözlem karşılaştırmaları; kapasite/endüktans/akım/enerji/gerilim farkları, engelli ve OL ölçüm koruması, RC çizim eksik/fazla, röle NO durumu, osiloskop kaynak RMS/Vpp ve prob/kuplaj/kırpılma uyarıları. 35/35 hedefli kontrol PASS (gerçek model, çıkarılmış işlevler, mock tablo entegrasyonu, tam JS syntax). Birikimli aday 421143cfdc334c6fd4f7d5a7b208c202c0215a0c, tree bb656fc256b423f541178b68e08a6e207a429eec, parent 8a3f5a5b4bb024cf07d8e181f2585c3c73b36e58, base f5076d33a0daa5ef66724d72bf3261f194d16433. R47–R55 dahil; R47 capacitor üzerine delta, coil-diode/trans-scope temel runtime üzerine delta. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R56/capacitors-runtime.js","sha":"7076e185b6e8451ad607d6473473fdc0bed62da2"},{"path":"docs/edu-recovery/candidates/R56/coil-diode-runtime.js","sha":"6a0a779076b9ac741edbdbea9241451baad6a549"},{"path":"docs/edu-recovery/candidates/R56/trans-scope-runtime.js","sha":"c69a13c69dfe8e2c528502f53eab2a538a8241d8"},{"path":"docs/edu-recovery/BATCH_56_COMPONENT_COMPARISON_EVIDENCE.json","sha":"df5846a13144bd3bb1be0965b34d3aa3203edbfd"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada diğer deney modüllerindeki karşılaştırma ve bağımsız işlev geliştirmeleri ile izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R57: Direnç ve ölçüm derslerinde son iki kayıt karşılaştırması: tolerans aralığı, ortak ohm birimi, sensör ve sürgü, kaynak akımı/güç/eşdeğer direnç, ölçüm göstergesi ve Wh farkı. Açık yol, engelli ve tanımsız ölçüm koruması. Mevcut hazır A/B karşılaştırma korunuyor. 20/20 hedefli kontrol PASS (gerçek modeller, çıkarılmış fonksiyonlar, mock DOM, tam JS syntax). Birikimli aday 575acc38b1ac5f801c3847fdd762b47580c2d239, tree 0a8cd566e427670fbe44a72211d12b0b7be4597f, parent b354f828f8651bcffd6a406c0390808affb130a0, base ad4e762c909197807788a36f472e604c05f771e2. R47–R56 dahil; iki yeni runtime delta. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R57/resistors-runtime.js","sha":"cfb6246743ef3e693e1105b88277a3b5502fbcf5"},{"path":"docs/edu-recovery/candidates/R57/measurement-runtime.js","sha":"b0eb8a3bc7b6406b4c79f3a204e1dfab81cde388"},{"path":"docs/edu-recovery/BATCH_57_RESISTOR_MEASUREMENT_COMPARISON_EVIDENCE.json","sha":"7b23e9a8bce0f4f790a170792f81ff1ef427f4c1"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada diğer deney modüllerindeki işlev geliştirmeleri ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R58: Tesisat ve aydınlatma son iki kayıt karşılaştırmaları; kaynak akımı, yük gücü, anahtar değişiklikleri, artık akım eşik durumu, akım talebi ve sanal görüntülü diafon. Gerçek koruma uygunluğu iddiası yok. 18/18 hedefli kontrol PASS (gerçek modeller, çıkarılmış fonksiyonlar, mock DOM, tam JS syntax). Birikimli aday 3324155558a5ed77ecf3663693f23d4788e5e473, tree 07a2cb98ccd28136d25e55bc2a31664313b53307, parent de40984157952c85c667a60ddd3204c0eee2f839, base dda998a459286cebb390dfd4aece0b59ff73ca7b. R47–R57 dahil; iki yeni runtime delta. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R58/installation-runtime.js","sha":"da2da80e6d7f182e2d03de457122593b39107195"},{"path":"docs/edu-recovery/candidates/R58/lighting-runtime.js","sha":"b8728e7d97065f542d4090bbd2a7e6430730d401"},{"path":"docs/edu-recovery/BATCH_58_INSTALL_LIGHT_COMPARISON_EVIDENCE.json","sha":"c8fb950d70e8d7acf71371c5e48aefe21e4fe2e8"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada kalan deney modüllerindeki kayıt karşılaştırmaları ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R59: Temel devre, zil/diafon, topraklama ve tesisat uygulamaları son iki gözlem karşılaştırmaları; kaynak akımı ve güç, etkin alıcılar, PE açık yol uyarısı, gövde gerilimi ve ideal çubuk direnci, montaj ve temas kaybı geri bildirimi. Gerçek tesisat uygunluğu iddiası yok. 29/29 hedefli kontrol PASS (gerçek modeller, çıkarılmış işlevler, mock DOM, tam JS syntax). Birikimli aday a07ac61ac44396f87f2d41d23b481d95f878ed86, tree fd8d036c3520c10f98e0bb2224effc6daa6d697c, parent b008615c33fbfed171f1250d3f7e49b269922be4, base 92d33e672a653f92edd176260bcaada3e1aaa69f. R47–R58 dahil; dört yeni runtime delta. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R59/batch-runtime.js","sha":"6d515af11d3c3bf60119e2637871a534890787de"},{"path":"docs/edu-recovery/candidates/R59/bell-runtime.js","sha":"740505044d451c80661e0a67d1d6b7a3279dec4d"},{"path":"docs/edu-recovery/candidates/R59/earth10-runtime.js","sha":"52f23265dee56386123736a975891c7af1d27a6c"},{"path":"docs/edu-recovery/candidates/R59/install-apps-runtime.js","sha":"c2f037c04c2726068ae8c9673ab07aab507ac33c"},{"path":"docs/edu-recovery/BATCH_59_INSTALL_APPLICATION_COMPARISON_EVIDENCE.json","sha":"e9879018e8bafc9401c573b1b8ec6a501f9de075"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada mekanik, PCB ve geçiş deneylerindeki işlev geliştirmeleri ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R60: Mekanik atölyede ilerlemeyen zımpara aşamalarında sanal hareketin durdurulması, düğme ve öğretici uyarı; PCB ve geçiş derslerinde kayıtlı deney karşılaştırmaları (açık/kısa ağ, LED akımı, hesaplanan periyot, breadboard, akım/güç/enerji). 32/32 hedefli kontrol PASS: gerçek model ve ders tanımları, kaynak bağlantı kontrolleri, çıkarılmış işlev ve mock DOM, JS syntax. Birikimli aday ea886317d482a27913dc5ff6dea1c55b84161a9e, tree ea56b26d9ec38e13a72777af18369069893e4444, parent 50c5e26cb623c4aa225f9df09355f7322761d54d, base 354ede369a50b2a8aceb6ef5e627545c291d61c3. R47–R59 dahil; üç yeni runtime delta, toplam 20 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R60/mechanics-runtime.js","sha":"a561b88bf362d9f31a75913aa7b8b03b7b297d10"},{"path":"docs/edu-recovery/candidates/R60/pcb-runtime.js","sha":"d6e3b40b8afa5d420898f72962c61be38d8403e0"},{"path":"docs/edu-recovery/candidates/R60/transition-runtime.js","sha":"f4e470d47eb53076784cb7480e655476ddc037c0"},{"path":"docs/edu-recovery/BATCH_60_WORKSHOP_TRANSITION_EVIDENCE.json","sha":"58a173fc48dd1f0989fbc4f7d64257468979f3b7"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada kalan kayıtlı deney işlevlerinin kapsam tespiti ve eksik kazanımların gerçek üretimi; izinli gerçek kabul şartları aynen korunur. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R61: Teknik resim, çizim araçları ve kâğıt derslerinde son iki kayıt karşılaştırması; ölçek/ölçü, eksik çizim bilgisi, uç/ton, silgi, cetvel/açı/gönye, pergel/elips, kâğıt boyutu ve saklama. 29/29 hedefli kontrol PASS (gerçek modeller, çıkarılmış işlevler, mock DOM, tam JS syntax; ilk test metni büyük/küçük harf beklentisi düzeltilip tekrarlandı). Birikimli aday e5214ed8e1da23ff3c032cc74f4c48b2f3426f4f, tree c32bcf0cbcacedc233389a3e13ea33b9b501024e, parent 44c6384c1bf1f1f7d808d546d992dd7bb25390b6, base 0783504e839ac0cbdeae614f9020ff134f5b51cf. R47–R60 dahil; üç yeni runtime delta, toplam 23 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R61/draw9-runtime.js","sha":"6790980a13c640a98bf2e5ca7b0d907ffe8fea8c"},{"path":"docs/edu-recovery/candidates/R61/tools9-runtime.js","sha":"2317405ee14e4450f2389cbfbce323b8d292b5c3"},{"path":"docs/edu-recovery/candidates/R61/paper9-runtime.js","sha":"7a6eaf504cc24cdd6934a26580714dd4c94230db"},{"path":"docs/edu-recovery/BATCH_61_DRAWING_TOOLS_EVIDENCE.json","sha":"43dbbfdafb517fc86fb90908f8d457e71f8ba702"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada review9 ve book-end kayıtlı deney işlevleri, sonra R11–R28 ölçüm/atölye derslerinde eksik işlevler. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R62: Review9 ve book-end kayıtlı deney karşılaştırmaları; yazı adımları ve boyut/eğim, karar ağacı ve hazırlık değişimleri, güç kaynağı çıkış/dalgalanma, PCB alanı, direnç toleransı. Book-end gözlem hesaplarında nesne/imza kontrollü önbellek. 21/21 hedefli kontrol PASS (gerçek modeller, çıkarılmış işlevler, mock DOM, syntax). Birikimli aday 64b383af2c7a66b626792272e3053281777d33a3, tree f6f74340fddd757ec5da9182ca3eeb8138394731, parent e8edd03c4e468d9e24789278c1a61b67dc9f8f5d, base 89327907b8408809b3927898bae6f3eb6d60417d. R47–R61 dahil; iki yeni runtime delta, toplam 25 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R62/review9-runtime.js","sha":"b7072f8640031cec8a3f9059df574c843b4ea78e"},{"path":"docs/edu-recovery/candidates/R62/book-end-runtime.js","sha":"ef7eb0a74f868d94e758cac871efce15b5377136"},{"path":"docs/edu-recovery/BATCH_62_REVIEW_COMPARISON_EVIDENCE.json","sha":"438f9421777095906c6668b3f5622d959abca0c1"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada R11–R28 ölçüm/atölye derslerindeki eksik işlevler ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R63: R11 lazer alan ölçümünde boydan başlanabilmesi, eksik eksene geçiş, tablo temizliğinde eski okumanın geçersizleştirilmesi ve kayıt koşulları; R14 mikrometre uygulama sahnesi dışında ölçüm kaydının engellenmesi. 26 hedefli kontrol (14 R11: eski hata yeniden üretimi dahil, 12 R14) başarılı; R14 gerçek model ve ders içeriği, R11 çıkarılmış geçiş işlevi, JS syntax. Birikimli aday 5d089033f79be93a8a1ffe55e47dc19cf5cf1135, tree f33556990ed76e4565e401449bfa3b6a578ec4a1, parent 40f07431aff85de129da76312d71a9cc1b89b6df, base 496f3a7a9e9ab034211ac1451780d9755f6e182f. R47–R62 dahil; iki yeni runtime delta, toplam 27 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R63/r11-runtime.js","sha":"8ae18829bc3279b92e71d907d916d069d5272812"},{"path":"docs/edu-recovery/candidates/R63/r14-runtime.js","sha":"41f6cb4ec3a7301da466dd27cc5690cd7d9397f7"},{"path":"docs/edu-recovery/BATCH_63_MEASUREMENT_RECORD_GUARDS_EVIDENCE.json","sha":"eb58e7ccd0351bb4c4033bc1c816627aaba41676"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada R12–R13 ve R15–R28 ölçüm/atölye işlevleri ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R64: 9. sınıf Temel Elektrik-Elektronik, 2.2 Kumpas ve 2.3.1 Mikrometre Yapısı mevcut derslerinde geliştirme (yeni ders değil). Kumpasta tekrar ölçüm farkı ve yayılım, çözünürlük/sıfır sapması uyarısı, kilitliyken dara temizleme engeli. Mikrometre öğretici geçişlerinde numune ile milin çakışmasına karşı açıklık alt sınırı. 127 hedefli kontrol (6 R12, 121 R13; 30 eski çakışma aday durumunun tespiti dahil); gerçek modeller, çıkarılmış işlevler, mock DOM, syntax. Birikimli aday ec91d78af281d56004fbc9eb60385b3189389430, tree c8f43b2b1e533bff59a815ac3a5975684e1a002a, parent e2d98b2bcaad1647454dd2919ee643858507f0f8, base 8890854f4cd99d2400bd78d1891b2ff3ea7d6f74. R47–R63 dahil; iki yeni runtime delta, toplam 29 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R64/r12-runtime.js","sha":"e29bba72775db566508def12006b9c384e79bc1f"},{"path":"docs/edu-recovery/candidates/R64/r13-runtime.js","sha":"44038141e8b92b9baedfc6ce4655b42be1b390d4"},{"path":"docs/edu-recovery/BATCH_64_CALIPER_MICROMETER_EVIDENCE.json","sha":"75f20d33193204ab8055db66a65f421c6fa56a55"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada R15–R19 (lüksmetre, takometre, desibelmetre, termometre) mevcut derslerinde ölçüm işlevleri, ardından R20–R28 atölye işlevleri ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R65: 9. sınıf Temel Elektrik-Elektronik, 2.4 Lüksmetre ve 2.5.1 Dijital Takometre Yapısı mevcut dersleri geliştirildi; yeni ders değil. Lüksmetrede analog modda HOLD engeli, saklanan değeri bırakma ve çift mesafe aydınlık oranları; takometrede darbe/tur, temas kayması ve pencere sayım çözünürlüğü ayrıştırılmış geri bildirim. 423/423 hedefli kontrol (15 R15, 408 R16; gerçek modeller, çıkarılmış işlevler, JS syntax). Birikimli aday 75113f4fe3c19aebecd3a9fc813b39dca7ce1418, tree e13b712434a7847c6a571156306bb8eb48d91e41, parent fdb4427a7257aee5c2216af4ef1221c1e282d382, base e997bc6e0508ff72070f8ecbdffce9257fe2dbff. R47–R64 dahil; iki yeni runtime delta, toplam 31 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R65/r15-runtime.js","sha":"487f76a1388aa63de4fea89451f38f99eec7c28c"},{"path":"docs/edu-recovery/candidates/R65/r16-runtime.js","sha":"4a73d93b1d022498df99589e424369d2b926571d"},{"path":"docs/edu-recovery/BATCH_65_LUX_TACHOMETER_EVIDENCE.json","sha":"d3bb5fbfd0479be7c26b584ec03c3b9f1f810a02"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada R17–R19 takometre ölçümü, desibelmetre ve termometre işlevleri, sonra R20–R28 atölye işlevleri ve izinli gerçek kabul. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R66: 9. sınıf Temel Elektrik-Elektronik, 2.5.2 Dijital Takometreyle Devir Ölçümleri, 2.6 Desibelmetre ve Termometre Ölçümleri mevcut dersleri geliştirildi. Takometre tanı kayıtları, eş koşullu ses ölçümünde iki kat mesafe karşılaştırması, sıcaklık ölçümlerinde yöntem/hedef/spot/bekleme ayrımı. 23/23 hedefli kontrol PASS (7 R17, 9 R18, 7 R19; gerçek model kayıtları, çıkarılmış işlevler, Türkçe sayı biçimi, JS syntax). Birikimli aday 2cf7c80ea780b44f0625c025a20a2d36dd359ed8, tree e307fe35b5028ec3888ce6590294ad3b56d8ba36, parent 5eb0d1f76f7c20e3e14fd444e02dd6c0c311043d, base b3d25518f19714ea29d15c7c2d136df0f3863758. R47–R65 dahil; üç yeni runtime delta, toplam 34 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R66/r17-runtime.js","sha":"9f5b1af21825d383f28bb3a85f2dafb63cd97754"},{"path":"docs/edu-recovery/candidates/R66/r18-runtime.js","sha":"0bcb5f59b41fca180892146df682afe3cabd512e"},{"path":"docs/edu-recovery/candidates/R66/r19-runtime.js","sha":"5d82f25a11c08afa9ee571a35e97eaef59615a09"},{"path":"docs/edu-recovery/BATCH_66_TACHOMETER_SOUND_TEMPERATURE_EVIDENCE.json","sha":"7d66c09a2f80ccac17dccaaae0e78b00e8d79bcb"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada R20–R28 atölye derslerindeki eksik işlevler ve izinli gerçek kabul. Kullanıcı yeni bağlayıcı raporlama talebi: HER TURDA GELİŞTİRİLEN DERSİN ADINI, sınıfını ve mümkünse kitap konu numarasını açıkça belirt; yeni ders üretimi ile mevcut ders geliştirmesini ayır. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R67: 9. sınıf Temel Elektrik-Elektronik, 3.1.1 Ölçme, Kesme ve Kontrol Kavramları, 3.1.2 Uzunluk Ölçümü — Çekiç Ölçüm Atölyesi, 3.1.3 Mengeneler ve Özellikleri mevcut dersleri geliştirildi. Kesme kayıtları arası tolerans ve değişken karşılaştırması; çekiç ölçümünde numuneye özgü ideal yarım adım sınırı geri bildirimi; mengene temas turu ve parça boşluğu karşılaştırması. 22/22 hedefli kontrol PASS (7+7+8; gerçek model kayıtları, çıkarılmış işlevler, Türkçe sayı biçimi, JS syntax). Birikimli aday 0efd305390da06fceb714c2f01b6f878f53070d4, tree 2e99dff2d57f9af587d76d294d133a8b92b65751, parent 10cea2cfdeb327b7e59a99e88fdcc0ab3daac879, base 1e8bbbb9177e4ad523f75d529d693a25a845433d. R47–R66 dahil; üç yeni runtime delta, toplam 37 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R67/r21-runtime.js","sha":"ca44ae10dfe68719dca3c7b1d4221bad2e81b5a4"},{"path":"docs/edu-recovery/candidates/R67/r22-runtime.js","sha":"7c8735cbaa5ba6d88a2f56a9a0fdc38560ded250"},{"path":"docs/edu-recovery/candidates/R67/r23-runtime.js","sha":"0fc9af01a5ceb35d245ab162d773363053b9296e"},{"path":"docs/edu-recovery/BATCH_67_WORKSHOP_MEASUREMENT_EVIDENCE.json","sha":"43015ad1e29087f1a943138e76fb9511faad8d34"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada R24–R28 atölye dersleri ve R20 ölçüm değerlendirmesi; izinli gerçek kabul şartları korunur. Her tur geliştirilen ders adı, sınıfı ve mümkünse kitap konu numarası belirtilir; yeni ders ile mevcut ders geliştirmesi ayrılır. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R68: 9. sınıf Temel Elektrik-Elektronik, 3.1.4 El Testeresi ve Özellikleri, 3.2.1.1 Matkaplar — Dönme ve Besleme Atölyesi, 3.2.1.2 Matkap Uçları ve Merkezleme Atölyesi, 3.2.1.3 Pançlar — Dairesel Kesme Atölyesi mevcut dersleri geliştirildi. Kesim çevrimi ve boy farkı, delme süresi/tur karşılaştırması, merkez ve kenar payı, halka ve ayrılan parça hacmi geri bildirimi. 27/27 hedefli kontrol PASS (7+6+7+7; gerçek model kayıtları, çıkarılmış işlevler, Türkçe sayı biçimi, JS syntax). Birikimli aday 387ec69450da8688c529a6d94891b27f24f0e7b2, tree 5624b2a2f4cba24c350636342a649639bf3958bb, parent 5cb6918678ef02cbebc7560ff6b9578a25a1ca2c, base 686027c23f88567c709ea23c1472b213272ad106. R47–R67 dahil; dört yeni runtime delta, toplam 41 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R68/r24-runtime.js","sha":"bd52d1e727cd094da7455f2400d474f0e86cd8a3"},{"path":"docs/edu-recovery/candidates/R68/r25-runtime.js","sha":"031b729aba9fe3fe4c47754906d9b4dd3dbd5721"},{"path":"docs/edu-recovery/candidates/R68/r26-runtime.js","sha":"f25478a17700a9860b5fa89c30e3287542c120e1"},{"path":"docs/edu-recovery/candidates/R68/r27-runtime.js","sha":"138abab008aa87c03680c4d4f56510de0a3abcb9"},{"path":"docs/edu-recovery/BATCH_68_WORKSHOP_TOOL_EVIDENCE.json","sha":"832ea5611112bb14c2e3da0438637f47f751ac7a"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada R28 vida atölyesi ve R20 ölçüm değerlendirmesi; izinli gerçek kabul şartları korunur. Her tur geliştirilen ders adı, sınıfı ve mümkünse kitap konu numarası belirtilir; yeni ders ile mevcut ders geliştirmesi ayrılır. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R69: 9. sınıf Temel Elektrik-Elektronik, 2. öğrenme birimi ölçme-değerlendirme (s.56–57) ve 3.2.2 Vidalar ve Vidalama İşlemleri mevcut dersleri geliştirildi. Yedi mini deneyde yanlış/eksik tahminlerin isimli tekrar listesi; vida deneyinde hareket uç sınırları ve hareket sırasında kayıt engeli, doğrudan olay işleyicilerinde de koşul kontrolü. 290/290 hedefli kontrol PASS (19 R20, 271 R28; gerçek ders envanteri, vida modeli, çıkarılmış işlevler, JS syntax). Birikimli aday ee52b7aa3013aa5c87ae48bab79efe5c104aa8c8, tree 20848a2393777c10a65edbfa82ea4215a496aad8, parent d68e967e3824d5337464973bc9a6547dfa664f07, base 380fb4f1604c096bdfc281ab552d9e5d5ac506ee. R47–R68 dahil; iki yeni runtime delta, toplam 43 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R69/r20-runtime.js","sha":"aef4787084c88cd9ec87eeec3de2fa485451cec6"},{"path":"docs/edu-recovery/candidates/R69/r28-runtime.js","sha":"087aeee4f712a956fc493707907ac8f8433498a3"},{"path":"docs/edu-recovery/BATCH_69_ASSESSMENT_SCREW_EVIDENCE.json","sha":"b05cac45285f76af3f56ff2ca18afdf0abc2bca9"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada R29 ve sonraki mevcut derslerin canlı envanterinden eksik işlevlerin tespiti ve gerçek geliştirme; izinli gerçek kabul şartları korunur. Her tur geliştirilen ders adı, sınıfı ve mümkünse kitap konu numarası belirtilir; yeni ders ile mevcut ders geliştirmesi ayrılır. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R70: 9. sınıf Temel Elektrik-Elektronik, 1.1.6 Atölyede İSG Tedbirlerinin Alınması ve Korunma İşlemleri, 1.2.1 İş Kazalarının İnsan Vücuduna Etkileri, 1.2.2 Kişisel Koruyucu Donanım Türleri mevcut dersleri geliştirildi. Sıra etkinliği tamamlandıktan sonraki olay koruması, incelenmeyen bölgelerin isimli geri bildirimi ve geçersiz karşılaştırma koruması, KKD eşleştirmelerinde kontrol edilen seçimin oturumda korunması ve yanlış/eksik örneklerin ayrı listesi. 119/119 hedefli kontrol PASS (41+58+20; gerçek ders tanımları, çıkarılmış işlevler, JS syntax; native değil). Birikimli aday d422c0c3ae56187a7f126147e1963cf8065c96bd, tree f81051f54a9f00a2210618b8919caca1bd38cbd9, parent de2bb43694feab87cf424d8b05e6e632ff530669, base 85f56b54aff0d045597b7a8606a47fe436886cbb. R47–R69 dahil; üç runtime delta, toplam 46 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R70/r7-runtime.js","sha":"4bdd9a6bf434e445f15d9f111194b808682ced3e"},{"path":"docs/edu-recovery/candidates/R70/r8-runtime.js","sha":"04d68b078646afc84404904c66e854d29e4c0279"},{"path":"docs/edu-recovery/candidates/R70/r9-runtime.js","sha":"2d74190a8c984a224259e9c6a6e7a3e83e3fd143"},{"path":"docs/edu-recovery/BATCH_70_ISG_REVIEW_EVIDENCE.json","sha":"e25bef28e20098fff4fedf6fdb339b37cd730449"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Canlı envanterde R29 klasörü yok; kalan aktif runtime kaynaklarından R3 ve R10 işlevleri, ardından bütünleşik adayın kaynak düzeyi kabulü ve izinli gerçek kabul. Her tur geliştirilen ders adı, sınıfı ve mümkünse kitap konu numarası belirtilir; yeni ders ile mevcut ders geliştirmesi ayrılır. Tüm LOCKED kurallar, AGENTS.md, PROJECT_MANIFESTO.md, MIGRATION.json, NEXT_TASK.md, docs/edu-recovery/CONTINUATION_PROTOCOL.md, DTS ANA uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, §23 görsel Q1–Q4, kişisel kayıt > Tolga. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor/ayrı aktarım.


2026-12-13 — R71: 9. sınıf Temel Elektrik-Elektronik, 1. öğrenme birimi ölçme-değerlendirme (s.30–31) ve 2. öğrenme birimi ölçme-değerlendirme (s.56–57) mevcut dersleri geliştirildi. Karar ağacı, kart kategorileri ve çoktan seçmeli sorularda yanlış/eksik görevlerin isimli çalışma özeti. R69 mini deney geri bildirimi korundu. R3 tarihsel kaynak; güncel katalog ilk iki dersi R4'e yönlendiriyor, mükerrer R3 geliştirmesi yapılmadı. 53/53 hedefli kontrol PASS (26+27, gerçek ders tanımları, çıkarılmış işlevler, JS syntax; native değil). Birikimli aday 8a5d98011319e3a82941eb927987af509308a6e6, tree 54b2c3ce3ac251ad51d7dab285a38e292e026fb4, parent 8d7663e3c11e088e53114a57c988805c8b47468e, base 274fb8d00fc7bfe8ef81f8f5c12f28c1b8d10b5a. R47–R70 dahil; iki runtime delta (bir mevcut aday güncellendi), toplam 47 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R71/r10-runtime.js","sha":"9822ccd5096209c57bb3008a0056d49184f1d10c"},{"path":"docs/edu-recovery/candidates/R71/r20-runtime.js","sha":"21a1d32e7d4cb976bb2c0fcf3cf59296a132b96c"},{"path":"docs/edu-recovery/BATCH_71_ASSESSMENT_REVIEW_EVIDENCE.json","sha":"e24c5b1d5dfe9a5553d22dcf1168accc919432f4"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada bütünleşik aday kaynak düzeyi kabulü, katalog kapsamındaki sonraki ders işlevleri ve izinli gerçek kabul. Her tur ders adı, sınıfı ve mümkünse kitap konu numarası belirtilir; yeni ders ile mevcut geliştirme ayrılır. Tüm LOCKED kurallar geçerli. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback.


2026-12-13 — R72: 9. sınıf Temel Elektrik-Elektronik, 1.1.4 Atölye Ortamındaki Riskler, Kazalar ve Yaralanmalar ve 1.1.5 Atölyede İlk Yardım İşlemleri mevcut dersleri geliştirildi. Risk ve ilk yardım kararlarında son seçimin oturumda geri yüklenmesi, yanlış ve henüz cevaplanmamış etkinliklerin ayrı isimli listesi. Tıbbi/İSG ders içeriği değiştirilmedi. 34/34 hedefli kontrol PASS (21+13, gerçek ders tanımları, çıkarılmış geri bildirim işlevleri, JS syntax; seçim geri yükleme native kabulü açık). Birikimli aday 19d32e7a41da87a098a3a869c4ed4987e4cc3cbe, tree 3f69e15ba9752e1a79d056dc6020f368f8b0c784, parent 6a8a270f2d2eea7f0728ac661954e3a9daf8310f, base 97fed5cf71a7d6f258c0293e7d2d93bee9b9d8f3. R47–R71 dahil; iki yeni aday runtime, toplam 49 uygulama dosyası. Pasif kaynaklar ve kanıt: [{"path":"docs/edu-recovery/candidates/R72/risk-runtime.js","sha":"647b9bd4fbfe8504f2d2694af6463015e3a8b8af"},{"path":"docs/edu-recovery/candidates/R72/aid-runtime.js","sha":"4a3a4668efa1942b8f11cbbb92d4a129cf146f28"},{"path":"docs/edu-recovery/BATCH_72_RISK_AID_REVIEW_EVIDENCE.json","sha":"01976b092bf12515227d10fb6369d5f9ab4eea05"}]. Aktif runtime değişmedi; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada 49 aday uygulama dosyasının bütünleşik kaynak düzeyi kabulü, katalog rotaları ve izinli gerçek kabul. Her tur ders adı, sınıfı ve konu numarası belirtilir; yeni ders ile mevcut geliştirme ayrılır. Tüm LOCKED kurallar geçerli. Yalnız EDU main; WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback.


2026-12-14 — R73: 9. sınıf Temel Elektrik-Elektronik 1.1.4 Atölye Ortamındaki Riskler, Kazalar ve Yaralanmalar ve 1.1.5 Atölyede İlk Yardım İşlemleri R72 adaylarının tam runtime mock DOM regresyonu: eski sürüm 48/80, aday 80/80; 32 seçim/geri bildirim geri yükleme hatası eski sürümde yeniden üretildi ve adayda geçmedi. 49/49 birikimli uygulama dosyası V8 syntax ve pasif blob eşleşmesi PASS, güncel katalog 218/218 benzersiz aday rota dosyası mevcut (gerçek navigasyon testi değil), 48 dizin. Yeniden kullanılabilir mock test docs/edu-recovery/tests/R73_DECISION_RESTORE_MOCK.js, blob 2bbe42007f3f0fc988f02308721fc5f3c0617435; kanıt docs/edu-recovery/BATCH_73_INTEGRATED_SOURCE_EVIDENCE.json, blob 687661489d9602c804183222980f241d780f337f. Birikimli R72 aday 19d32e7a41da87a098a3a869c4ed4987e4cc3cbe, tree 3f69e15ba9752e1a79d056dc6020f368f8b0c784 değişmedi. Yeni ders veya aktif runtime değişikliği yok; Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı; geçmiş kapsam PARTIAL. Sırada katalog/registry eşleşmeleri ve adayların bütünleşik davranış doğrulaması; gerçek kabul kapısı korunur. Her tur ders adı/sınıfı/konu numarası, yeni ders ile geliştirme ayrımı; LOCKED, WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak, yalnız main expected-HEAD force:false [skip ci].


2026-12-14 — R74: 9. sınıf Temel Elektrik-Elektronik 1.2.2 Kişisel Koruyucu Donanım (KKD) Türleri mevcut dersinde sekiz eşleştirme örneğinin önceki kontrol edilmiş seçimiyle birlikte doğru/yanlış geri bildiriminin geri yüklenmesi düzeltildi. Tam runtime mock DOM regresyonunda önceki R70 aday 24/40, yeni aday 40/40; 16 eski hata yeniden üretildi ve giderildi. İSG içeriği değişmedi. Birikimli aday 2af57f6a5f441e719aca77e006a3b0f1842cde2e, tree b3531e42ec57cdf13d87bc7b9ef91659f4500828, parent 6daedbb46e2fd22dff45c46ea74cb02826746468, base 41fd5fd80b4d5bb28a4e7d33a3988ab45f560791; 49 aday uygulama dosyası (R9 güncellendi). Pasif kaynak, tekrar çalıştırılabilir test ve kanıt: [{"path":"docs/edu-recovery/candidates/R74/r9-runtime.js","sha":"10b652f01d24145567e6293a5567bb9c06f49ff9"},{"path":"docs/edu-recovery/tests/R74_KKD_RESTORE_MOCK.js","sha":"8c218886c7a8b16c424ae190ad93f314c9b4d0e0"},{"path":"docs/edu-recovery/BATCH_74_KKD_RESTORE_EVIDENCE.json","sha":"303bd477d8776051429bdbd451a2b3a936c188a2"}]. R73 kaynak kabulü ve önceki kazanımlar korunur. Aktif runtime değiştirilmedi; Windows/file://, GPU, medya NOT_RUN, ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada katalog/registry eşleşmeleri ve bütünleşik davranış doğrulaması. Her tur ders adı/sınıfı/konu numarası, yeni ders ile geliştirme ayrımı; tüm LOCKED kurallar geçerli, WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak, yalnız main expected-HEAD force:false [skip ci].


2026-12-14 — R75: 9. sınıf Temel Elektrik-Elektronik 1.2.2 Kişisel Koruyucu Donanım (KKD) Türleri mevcut dersinde kontrol edilmemiş yeni seçimin eski yeşil/kırmızı geri bildirimi göstermesi giderildi; boş seçim nötr, aynı kontrol edilmiş seçime dönüşte önceki açıklama geri gelir, puan yalnız kontrol ile değişir. R74 40/40 korunur; genişletilmiş tam runtime mock DOM 64/80 RED → 80/80 GREEN, 16 eski hata. 218/218 katalog rota kimliği (208 ortak kayıt +7 alias +3 R4 özel), 208/208 gerçek ders kaynağından ortak ses context üretimi PASS; gerçek ses/navigasyon değil. Birikimli aday 6b60281e2844077b774a4b2cea6f0013458f5bf9, tree 1358a1cf7528f0de82d5655eda30717af96e472c, parent/base 6bdb1a9dcca22ea113d76617d912659132e12a01; 49 uygulama delta, R9 blob e850e84be9972dd71a6cc6df95d7fa81da0c080d, diğer R74 uygulama blobları ve canlı non-app kaynaklar korunur. Pasif runtime docs/edu-recovery/candidates/R75/r9-runtime.js; test docs/edu-recovery/tests/R75_KKD_PENDING_MOCK.js; kanıt docs/edu-recovery/BATCH_75_KKD_PENDING_EVIDENCE.json. Aktif runtime değişmedi. Q1–Q4 ve PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretim öncesi okunacak. Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada diğer aday işleyicilerinin hedefli bütünleşik davranış kabulü ve izinli gerçek kabul. R47–R74 korunur. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor, her tur ders adı ve ayrı aktarım, DEVAM ET.


2026-12-14 — R76: 9. sınıf Temel Elektrik-Elektronik, 1. öğrenme birimi ölçme-değerlendirme (s.30–31) ve 2. öğrenme birimi ölçme-değerlendirme (s.56–57) mevcut derslerinde kart kategorilerinin değerlendirilmemiş değişiklikleri açıkça belirtilir; başka kategoriye geçişte bekleyen seçimler korunur; son değerlendirilen kart kümesine birebir dönüş önceki sonucu ve puanı geri getirir, farklı küme yeni kontrol olmadan puanlanmaz. Her iki derste beş kategori, gerçek içerik ve V8 runtime mock DOM: eski 40/80, yeni 80/80, 40 hata senaryosu. R20 mini deney modeli test fixture; fizik/3D/ses değerlendirilmedi. Birikimli aday 7ba7e50d983fef6beca2d74d54454b791a97e8ff, tree a8ec385bf186f025ce500e3ebed34d693261d1ed, parent/base 1b0a24161c479935ca87229f30d186541c6157f0; 49 uygulama delta, yalnız R10/R20 güncellendi, diğer R75 uygulama blobları ve canlı non-app kaynakları korunur. Pasif kaynaklar [{"path":"docs/edu-recovery/candidates/R76/r10-runtime.js","sha":"5b2109d01381a0dae506c5fc301f1445dd26c7e3"},{"path":"docs/edu-recovery/candidates/R76/r20-runtime.js","sha":"34f3b682f315c0004c9b1887cb2c46dc75433f87"}]; test docs/edu-recovery/tests/R76_GRID_RESTORE_MOCK.js, kanıt docs/edu-recovery/BATCH_76_GRID_RESTORE_EVIDENCE.json. Aktif runtime değişmedi. Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada diğer aday işleyicilerinin hedefli bütünleşik davranış kabulü ve izinli gerçek kabul; yeni konu açma. R47–R75 korunur. PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretimden önce okunur, Q1–Q4 bağlayıcı. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor, her tur ders adı ve ayrı aktarım, DEVAM ET.


2026-12-14 — R77: 9. sınıf Temel Elektrik-Elektronik, 2.2 Kumpas mevcut dersinde okuma alıştırması geri bildiriminin güncel ölçüme/cevaba bağlanması. Açıklık, sıfır, çözünürlük, numune, ölçüm modu veya yeni cevap değişince eski doğru/yanlış açıklaması temizlenir; yalnız görsel değişiklikte korunur; sonuç açık veya dijital iken gizli okuma değerlendirme işleyicisi engellenir. Gerçek ders içeriği ve sayısal ölçüm modeli, V8 mock DOM: eski 10/20, yeni 20/20, 10 hata senaryosu. Model, içerik ve CGI değişmedi. Birikimli aday 3731325817fc954ed0186fc98ff0d6e1ee2955d4, tree 8ba9869425bcd6848a80d5a36d5d3a024f9e9279, parent/base dfde597926972e55e68f7a5459d72d0030571442; 49 uygulama delta, yalnız R12 güncellendi, diğer R76 uygulama blobları ve canlı non-app kaynakları korundu. Pasif kaynak docs/edu-recovery/candidates/R77/r12-runtime.js blob 6607f932c0374c987153c80b690745dd5daecac4; test docs/edu-recovery/tests/R77_CALIPER_GUESS_MOCK.js; kanıt docs/edu-recovery/BATCH_77_CALIPER_GUESS_EVIDENCE.json. Aktif runtime değişmedi. Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada diğer aday ölçüm işleyicilerindeki somut kusurlar ve izinli gerçek kabul; yeni konu açma. R47–R76 korunur. PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretimden önce okunur, Q1–Q4 bağlayıcı. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor, her tur ders adı ve ayrı aktarım, DEVAM ET.


2026-12-14 — R78: 9. sınıf Temel Elektrik-Elektronik, 2.3.2 Mikrometreyle Çap Ölçümleri mevcut dersinde okuma alıştırmasının geri bildirimi güncel örnek veya uygulama ölçümüne bağlandı; cevap değişimi, 0,49→0,50 mm, numune, sıfır sapması, sahne değişimi ve reset eski sonucu temizler. Yalnız görsel değişiklik sonucu korur; kesit görünümü ve sonuç açıkken değerlendirme engellenir. Gerçek ders içeriği, R14 ve R13 sayısal modelleri, V8 mock DOM: eski 13/26, yeni 26/26, 13 hata senaryosu. Fiziksel model, içerik ve CGI değiştirilmedi. Birikimli aday 54194be9a5e092ce7fee9bb3a83e47277095fc4a, tree 3fce32d77825edb96fabd950aef946e41b7a669f, parent/base 08892db687c1a3aacf2c40e09525d2e8175e27f7; 49 uygulama delta, yalnız R14 güncellendi, diğer R77 uygulama blobları ve canlı non-app kaynakları korundu. Pasif kaynak docs/edu-recovery/candidates/R78/r14-runtime.js blob 4f6c1026927f30f38d5cd51bcd5d2f268f8316e5; test docs/edu-recovery/tests/R78_MICROMETER_GUESS_MOCK.js; kanıt docs/edu-recovery/BATCH_78_MICROMETER_GUESS_EVIDENCE.json. Aktif runtime değişmedi. Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada diğer aday ölçüm işleyicilerindeki somut kusurlar ve izinli gerçek kabul; yeni konu açma. R47–R77 korunur. PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretimden önce okunur, Q1–Q4 bağlayıcı. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor, her tur ders adı ve ayrı aktarım, DEVAM ET.


2026-12-14 — R79: 9. sınıf Temel Elektrik-Elektronik, 2.4 Lüksmetre Ölçümleri mevcut dersinde kayıt engelleri güncel ve ayrı ayrı açıklanır: güvenlik, pil kontrolü, cihaz/lamba, kararlılık, HOLD, analog/dijital, birim, 40 cd, açı, ortam, gölge, mesafe ve aralık dışı. Yeni ölçüm ile önceki kaydı güncelleme ayrıldı; kayıt reddinde gerçek eksikler gösterilir. Gerçek ders içeriği ve R15 sayısal modeli, V8 mock DOM ve sanal zamanlayıcı: eski 9/29, yeni 29/29, 20 önceki kontrol eksikliği. Beş mesafenin kaydı, HOLD ve kararlılık geçişleri doğrulandı. Sayısal model, kayıt uygunluk koşulu, içerik ve CGI değişmedi. Birikimli aday 889fe80f457ac2bde895b65eafacd77d9ff542e0, tree 76d0daacb5df705ef6c24b7a9acb2dd3ae2d0db2, parent/base 67ad668f54fb29c23b829be19c04e4d8d5312b6b; 49 uygulama delta, yalnız R15 güncellendi, diğer R78 uygulama blobları ve canlı non-app kaynakları korundu. Pasif kaynak docs/edu-recovery/candidates/R79/r15-runtime.js blob af351bbd0bed9dc030c0cfe262646f383f101156; test docs/edu-recovery/tests/R79_LUXMETER_GATE_MOCK.js; kanıt docs/edu-recovery/BATCH_79_LUXMETER_GATE_EVIDENCE.json. Aktif runtime değişmedi. Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada 2.5.1–2.5.2 dijital takometre aday işleyicilerindeki somut kusurlar ve izinli gerçek kabul; yeni konu açma. R47–R78 korunur. PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretimden önce okunur, Q1–Q4 bağlayıcı. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor, her tur ders adı ve ayrı aktarım, DEVAM ET.


2026-12-14 — R80: 9. sınıf Temel Elektrik-Elektronik, 2.5.1 Dijital Takometrenin Yapısı ve Çalışması mevcut dersinde sahne ve kapak değişimleri yürüyen darbe sayımını durdurmaz, duraklatılmış sayımı başlatmaz; fiziksel ayarlar değişince pencere sıfırlanır. Optik sinyal yokluğu hesapta açıkça geçersiz olarak belirtilir; motorun durduğunun kanıtı değildir. Gerçek ders içeriği ve R16 sayısal modeli, V8 mock DOM ve sanal animasyon kareleri: eski 9/17, yeni 17/17, 8 önceki hata senaryosu. 1200 RPM/10 darbe, iki işaret/2400 RPM, temas kayması/1080 RPM ve 600 RPM doğrulandı. Sayısal model, içerik ve CGI değişmedi. Birikimli aday 473ab5cb29b1c5492699217300a03f7ec58294d2, tree c959ef263eb3f3595bb1c2e4fbba9468476cb0ac, parent/base 040dff233583347e990912bff8b03f58008c2eff; 49 uygulama delta, yalnız R16 güncellendi, diğer R79 uygulama blobları ve canlı non-app kaynakları korundu. Pasif kaynak docs/edu-recovery/candidates/R80/r16-runtime.js blob 6d039279406c28dbdd2f49c95f930153254edc6d; test docs/edu-recovery/tests/R80_TACHOMETER_CONTINUITY_MOCK.js; kanıt docs/edu-recovery/BATCH_80_TACHOMETER_CONTINUITY_EVIDENCE.json. Aktif runtime değişmedi. Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada 2.5.2 dijital takometre ölçüm uygulaması ve izinli gerçek kabul; yeni konu açma. R47–R79 korunur. PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretimden önce okunur, Q1–Q4 bağlayıcı. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; kısa rapor, her tur ders adı ve ayrı aktarım, DEVAM ET.


2026-12-14 — R81: 9. sınıf Temel Elektrik-Elektronik 2.5.2 Dijital Takometreyle Devir Ölçümleri mevcut dersinde eski hafızayı kaydetme ve silme işlemleri yürüyen ölçümü durdurmaz; devre dışı işlemler sayımı kesmez. Sinyal kaybı ve kesilmiş pencere formülde geçersiz olarak açıklanır. Gerçek ders içeriği ve R17/R16 modelleriyle V8 mock DOM ve sanal kareler: eski 13/21, yeni 21/21; A/B/C/D/E, kesinti, mükerrer kayıt ve geçmiş kayıt koruması. Model, içerik, CGI değişmedi. Birikimli aday 2e51eafa000d77e273c6848a28f4e5e225563864, tree 54072e5eb2f8597964d28d209149c5a6a6567891, parent/base 81a10627b0ed58d95f4452b146c1aae9ca571775; 49 uygulama delta, yalnız R17 güncellendi, diğer R80 uygulama blobları ve canlı non-app kaynakları korundu. Pasif kaynak docs/edu-recovery/candidates/R81/r17-runtime.js blob 6dee0279b9d748e7ad7de7bfba42c9fcc0e52116; test docs/edu-recovery/tests/R81_TACHOMETER_MEMORY_MOCK.js; kanıt docs/edu-recovery/BATCH_81_TACHOMETER_MEMORY_EVIDENCE.json. Aktif runtime değişmedi. Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada 2.6 Desibelmetre aday işleyicileri ve izinli gerçek kabul; yeni konu açma. R47–R80 korunur. PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretimden önce okunur, Q1–Q4 bağlayıcı. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; her tur kısa rapor, ders adı ve kısa aktarım promptu, DEVAM ET.


2026-12-14 — R82: 9. sınıf Temel Elektrik-Elektronik 2.6 Desibelmetre Ölçümleri mevcut dersinde HOLD, MAX/MIN ekran modu, sahne, kapak, arka ışık ve kayıt işlemleri yürüyen ölçümü kesmez; fiziksel ölçüm ayarı değişince pencere sıfırlanır. Kayıt için güncel eksik koşullar ayrı gösterilir. Gerçek ders içeriği ve R18 modeli, V8 mock DOM ve sanal kareler: eski 7/17, yeni 17/17, 10 hata/eksiklik senaryosu. MAX test edildi, MIN ortak işleyici üzerinden korunur fakat ayrı test edilmedi. İki mesafe kaydı, −6,02 dB ideal fark ve tekrar kayıt güncellemesi doğrulandı. Sayısal model, içerik, CGI değişmedi. Birikimli aday e799b6d2a432581cd97965d11aa89364a75b5ef7, tree 07a19e6cb2fe5fc6f309c2d1758850b740a87f61, parent/base 33e89923c402b9b9cebec6f5f59f3dfe3130d47c; 49 uygulama delta, yalnız R18 güncellendi, diğer R81 uygulama blobları ve canlı non-app kaynakları korundu. Pasif kaynak docs/edu-recovery/candidates/R82/r18-runtime.js blob dc9b50de38514c2ec9b3c113345ed31d3b8df479; test docs/edu-recovery/tests/R82_SOUND_METER_CONTINUITY_MOCK.js; kanıt docs/edu-recovery/BATCH_82_SOUND_METER_CONTINUITY_EVIDENCE.json. Aktif runtime değişmedi. Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada 2.7 Sıcaklık Ölçümü aday işleyicileri (ders adı canlı kaynaktan teyit edilecek) ve izinli gerçek kabul; yeni konu açma. R47–R81 korunur. PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretimden önce okunur, Q1–Q4 bağlayıcı. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; her tur kısa rapor, ders adı ve kısa aktarım promptu, DEVAM ET.


2026-12-14 — R83: 9. sınıf Temel Elektrik-Elektronik 2.7 Termometre Ölçümleri mevcut dersinde birim, sahne, kapak, kayıt ve bağımsız Uygulama 2.5 adımları temaslı ölçümün ısıl bekleme süresini kesmez; erken tetikleme engellenir; hazırlık aşaması bittikten sonra kilitli güvenlik seçimleri değiştirilemez ve kapanış doğrulaması korunur. Gerçek ders içeriği, R19/R16/R18 modelleri, V8 mock DOM ve sanal kareler: eski 9/21, yeni 21/21, 12 hata senaryosu. Temaslı ve IR sonuçları, birim dönüşümü, mükerrer kayıt engeli ve üç büyüklük içeren uygulama kaydı doğrulandı. Model, içerik, CGI değişmedi. Birikimli aday 21021ecf0fb11a005096e06526a79dbcc793a5ed, tree 8446fa700b24eff2e3f283e22a85d24574c8efdf, parent/base eccaa1151db509e2258a1a71af59e38e501d5f52; 49 uygulama delta, yalnız R19 güncellendi, diğer R82 uygulama blobları ve canlı non-app kaynakları korundu. Pasif kaynak docs/edu-recovery/candidates/R83/r19-runtime.js blob 8f07c7261613199c19de3bad3ec7f606004a2af5; test docs/edu-recovery/tests/R83_THERMOMETER_CONTINUITY_MOCK.js; kanıt docs/edu-recovery/BATCH_83_THERMOMETER_CONTINUITY_EVIDENCE.json. Aktif runtime değişmedi. Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada 2. öğrenme birimi ölçme-değerlendirme (R20, canlı kaynakla teyit), mevcut kusurların giderilmesi ve izinli gerçek kabul; yeni konu açma. R47–R82 korunur. PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretimden önce okunur, Q1–Q4 bağlayıcı. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; her tur kısa rapor, ders adı ve kısa aktarım promptu, DEVAM ET.


2026-12-14 — R84: 9. sınıf Temel Elektrik-Elektronik 2. öğrenme birimi Ölçme ve Değerlendirme (s.56–57) mevcut dersinde yedi mini deneyin ilk tahmini ile geri bildirim sonrası güncel tahmini ayrıldı. İlk tahmin sonucu deneyler arasında ve güncel tahmin silindiğinde sayfa oturumunda korunur; ayrı başarı toplamı gösterilir. Gerçek ders içeriği ve dokuz sayısal model, V8 mock DOM: eski 29/56, yeni 56/56; 27 yeni kontrol farkı, yedi gerçek model yönü doğrulandı; örnek testte ilk 3/7, güncel 7/7. Kalıcı depolama, içerik, model ve CGI değişmedi. Birikimli aday 0677b2a39abe42a3948f8cbe15516dd155c7b96d, tree 003e604ce9e95d14b7a088e8165528683ff3228b, parent/base bd7b9f773512b6897b23555f3c7c06002eb1a727; 49 uygulama delta, yalnız R20 güncellendi, diğer R83 uygulama blobları ve canlı non-app kaynakları korundu. Pasif kaynak docs/edu-recovery/candidates/R84/r20-runtime.js blob 2b9088f9e754586beb300b2cfe3661448c7e5bb3; test docs/edu-recovery/tests/R84_FIRST_PREDICTION_MOCK.js; kanıt docs/edu-recovery/BATCH_84_FIRST_PREDICTION_EVIDENCE.json. Aktif runtime değişmedi. Windows/file://, GPU, medya NOT_RUN; ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada birikimli adayın gerçek kabul engellerini mevcut izinlerle azaltma, mevcut işlev kusurlarının giderilmesi; yeni konu açma. R47–R83 korunur. PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretimden önce okunur, Q1–Q4 bağlayıcı. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; her tur kısa rapor, ders adı ve kısa aktarım promptu, DEVAM ET.


2026-12-14 — R85: 9. sınıf Temel Elektrik-Elektronik 1. öğrenme birimi Ölçme ve Değerlendirme (s.30–31) mevcut dersinde geri/ileri önbelleği olayları için 3D atölye yaşam döngüsü düzeltildi; persisted pagehide çiziciyi korur, persisted pageshow yeniden çizim çağırır, kalıcı çıkışta dispose yapılır; ses iptali her çıkışta sürer. Gerçek R10 runtime/içerik, V8 mock DOM ve renderer/audio fixture: eski 2/7, yeni 7/7. Ayrı gerçek Chromium 144.0.7559.96 in-memory HTML olay testi, exact listener snippet ve renderer fixture: eski 1/6, yeni 6/6. Tam file:// gezinme ERR_BLOCKED_BY_ADMINISTRATOR; doğrudan repo indirme DNS engelli; gerçek BFCache navigasyonu, gerçek GPU/ses/Windows NOT_RUN. Bu test tam uygulama veya 3D kabulü değildir. Model, içerik, CGI değişmedi. Birikimli aday 3de743d94c53f656129234f37a7ef29efffe8251, tree 9542873521d88715c367bd99c439b564473b0baf, parent/base 6172f2d6d4a6f0b687a2fdcbea0ce52793f90361; 49 uygulama delta, yalnız R10 güncellendi, diğer R84 uygulama blobları ve canlı non-app kaynakları korundu. Pasif kaynak docs/edu-recovery/candidates/R85/r10-runtime.js blob 25b62e6459b0745eaf86f3d8abc67f25e990afc1; test docs/edu-recovery/tests/R85_PAGE_LIFECYCLE_MOCK.js; kanıt docs/edu-recovery/BATCH_85_PAGE_LIFECYCLE_EVIDENCE.json. Aktif runtime değişmedi. ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada birikimli adayın gerçek kabul engellerini mevcut izinlerle azaltma, diğer mevcut yaşam döngüsü kusurlarını giderme; yeni konu açma. R47–R84 korunur. PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretimden önce okunur, Q1–Q4 bağlayıcı. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; her tur kısa rapor, ders adı ve kısa aktarım promptu, DEVAM ET.


2026-12-14 — R86: 9. sınıf Temel Elektrik-Elektronik İSG dersleri 1.1.6 Atölyede İSG Tedbirleri, 1.2.1 İş Kazalarının İnsan Vücuduna Etkileri, 1.2.2 KKD Türleri: geri/ileri önbelleğinde çizici korunur, animasyon karesi durur, dönüşte tek RAF yeniden başlar; zaman sıçraması ve duraklatma tercihi korunur, kalıcı çıkışta dispose ve ses iptali yapılır. Gerçek üç runtime ve içerik, V8 mock DOM/RAF/renderer/audio fixture: eski 18/36, yeni 36/36. Model, içerik, CGI değişmedi. Birikimli aday b68b9004077f18892e7360ebfbb359f2fb370ad9, tree b1a5be2a3502946aeb53c3539a46843ef84792a4, parent/base 920cb954c7746400fdb560cbc9f472350f366e5d; 49 uygulama delta, yalnız R7/R8/R9 değişti, diğer R85 uygulama blobları ve canlı non-app kaynakları korundu. Pasif kaynaklar docs/edu-recovery/candidates/R86/r7-runtime.js, r8-runtime.js, r9-runtime.js; test docs/edu-recovery/tests/R86_ISG_PAGE_LIFECYCLE_MOCK.js; kanıt docs/edu-recovery/BATCH_86_ISG_PAGE_LIFECYCLE_EVIDENCE.json. Aktif runtime değişmedi. Tam file:// önceki turda engelli, gerçek BFCache/GPU/ses/Windows NOT_RUN, ANA alımı doğrulanmadı, geçmiş kapsam PARTIAL. Sırada R4 ilk dersin sayfa yaşam döngüsü ve izinli kabul; yeni konu açma. R47–R85 korunur. PROJECT_MANIFESTO.md §23, docs/VISUAL_STANDARD_V1.0.md V1.0 tamamı ilk görsel üretimden önce okunur, Q1–Q4 bağlayıcı. Yalnız EDU main, DTS V3 ANA koordinatörü salt okunur uysalayhan23/DevreTasarimStudyo main docs/dts-integration/PROTOCOL.md, iki bağlayıcı program, kişisel ses > Tolga. WORK/Codex/Actions/PR/yeni dal/force-push/kurulum/ücretli servis yasak. Expected-HEAD force:false [skip ci], readback; her tur kısa rapor, ders adı ve kısa aktarım promptu, DEVAM ET.
