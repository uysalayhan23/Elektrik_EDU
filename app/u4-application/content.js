window.EDU_U4_APPLICATION=[{
 key:"application1",
 id:"edu9-tee-u4-app1-rebuilt",
 title:"Uyg. 4.1 · Devre elemanları ve bağlantı türleri",
 pages:[84,88],
 goal:"Devre elemanlarının görevini ve seri, paralel, karma bağlantıların temel davranışını güvenli sanal modelde karşılaştırmak.",
 bridge:"4.1.1’de devre elemanlarının görevini, 4.1.2’de bağlantı biçimlerini öğrendin. Şimdi bu bilgileri bir sanal devrede birlikte kullanacağız.",
 cues:["Kaynak enerji sağlar, iletkenler bağlantı kurar, anahtar yolu kontrol eder; yük enerjiyi dönüştürür.","Seri devrede tek ortak yol vardır. Yol açılırsa bütün seri yüklerden akım kesilir.","Paralel yükler aynı iki düğüme bağlanır. Karma devrede seri bölümle paralel kollar bir aradadır.","Bu üç eşit dirençli örnek özgün pekiştirmedir. Sayısal sonuçlar ideal direnç hesabına dayanır."],
 sections:[
  ["Kitap kapsamı · devre elemanları","Elektrik devresinde kaynak enerji sağlar; iletkenler elemanları bağlar; anahtar yolu açar veya kapatır; yük elektrik enerjisini başka biçimlere dönüştürür. Koruma elemanı, aşırı akımda devreyi ayırmaya yardım eder."],
  ["Kitap kapsamı · seri bağlantı","Seri bağlantıda elemanlar aynı akım yolunu paylaşır. Bir eleman veya bağlantı açılırsa bu ortak yol kesilir."],
  ["Kitap kapsamı · paralel ve karma bağlantı","Paralel kollarda her yük kaynağın aynı iki düğümüne bağlanır; bir koldaki açıklık diğer kolları zorunlu olarak kesmez. Karma devre, seri ve paralel bölümleri birlikte içerir."],
  ["Özgün pekiştirme · üç durumun karşılaştırması","Aynı üç 24 Ω ideal yükü sırayla seri, paralel ve karma bağlayıp gerilim ile akımın nasıl dağıldığını karşılaştır. Bu sanal örnek kitapta aynen verilmiş bir deney değildir."],
  ["Güvenlik ve model sınırı","Sanal devreyi gerçek şebekeye veya fiziksel düzeneğe bağlama. Gerçek devre bağlantısı enerji kesikken ve öğretmen gözetiminde yapılır. Ekrandaki yükler ideal direnç modelidir; gerçek lamba sürücüsü ve ölçüm cihazı davranışı taklit edilmez."]
 ],
 questions:[
  {q:"Aynı akım yolundaki seri yüklerden biri ayrılırsa ne olur?",a:["Yol kesilir ve akım durur","Diğerleri paralel kola dönüşür"],ok:0,why:"Seri bağlantıda akımın geçtiği ortak yol açılmış olur."},
  {q:"Paralel yüklerin uçları hangi noktalara bağlanır?",a:["Kaynağın aynı iki düğümüne","Birbirinden bağımsız, rastgele noktalara"],ok:0,why:"Her paralel kol aynı iki düğüm arasındadır."},
  {q:"Karma bağlantı neyi bir araya getirir?",a:["Seri ve paralel bölümleri","Yalnız açık devreleri"],ok:0,why:"Karma devrede seri yol ve paralel kollar birlikte yer alır."}
 ]
}];