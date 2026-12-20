'use strict';
// Transitional topic adapters: original lesson engines, audio, CGI and save paths remain unchanged.
window.EDU_LESSON_SHELL_REGISTRY=Object.freeze([
  // Approved 4.1.1 UI and pilot retain their original content/runtime.
  {id:'edu9-tee-4-1',title:'Ünite 4 · Elektriksel Ölçme Uygulamaları · Giriş (s. 82–83)',path:'../../review/r125/app/simple/unit41.html?lesson=intro'},
  {id:'edu9-tee-4-1-1',title:'4.1.1 · Elektrik devre elemanları',path:'../../review/r125/app/simple/unit41.html?lesson=elements'},
  {id:'edu9-tee-4-1-2',title:'4.1.2 · Elektrik devre çeşitleri',path:'../../review/r125/app/simple/unit41.html?lesson=types'},
  {id:'edu9-tee-4-7',title:'4.7 · Enerji ölçümleri',path:'../../review/r125/app/simple/index.html'},
  {
    "id": "batch:elements",
    "title": "4.1.1 · Elektrik devre elemanları (onaylı altın UI)",
    "path": "../../review/r125/app/simple/unit41.html?lesson=elements"
  },
  {
    "id": "batch:types",
    "title": "batch · types",
    "path": "../batch/lesson.html?lesson=types"
  },
  {
    "id": "batch:quantities",
    "title": "batch · quantities",
    "path": "../batch/lesson.html?lesson=quantities"
  },
  {
    "id": "batch:meters",
    "title": "batch · meters",
    "path": "../batch/lesson.html?lesson=meters"
  },
  {
    "id": "batch:terms",
    "title": "batch · terms",
    "path": "../batch/lesson.html?lesson=terms"
  },
  {
    "id": "batch:hook",
    "title": "batch · hook",
    "path": "../batch/lesson.html?lesson=hook"
  },
  {
    "id": "batch:clamp",
    "title": "batch · clamp",
    "path": "../batch/lesson.html?lesson=clamp"
  },
  {
    "id": "batch:stand",
    "title": "batch · stand",
    "path": "../batch/lesson.html?lesson=stand"
  },
  {
    "id": "batch:review",
    "title": "batch · review",
    "path": "../batch/lesson.html?lesson=review"
  },
  {
    "id": "batch:five",
    "title": "batch · five",
    "path": "../batch/lesson.html?lesson=five"
  },
  {
    "id": "measurement:volt",
    "title": "measurement · volt",
    "path": "../measurement/lesson.html?lesson=volt"
  },
  {
    "id": "measurement:amp",
    "title": "measurement · amp",
    "path": "../measurement/lesson.html?lesson=amp"
  },
  {
    "id": "measurement:units",
    "title": "measurement · units",
    "path": "../measurement/lesson.html?lesson=units"
  },
  {
    "id": "measurement:clamp",
    "title": "measurement · clamp",
    "path": "../measurement/lesson.html?lesson=clamp"
  },
  {
    "id": "measurement:freq",
    "title": "measurement · freq",
    "path": "../measurement/lesson.html?lesson=freq"
  },
  {
    "id": "measurement:watt",
    "title": "measurement · watt",
    "path": "../measurement/lesson.html?lesson=watt"
  },
  {
    "id": "measurement:cos",
    "title": "measurement · cos",
    "path": "../measurement/lesson.html?lesson=cos"
  },
  {
    "id": "measurement:energy",
    "title": "measurement · energy",
    "path": "../measurement/lesson.html?lesson=energy"
  },
  {
    "id": "installation:structure",
    "title": "installation · structure",
    "path": "../installation/lesson.html?lesson=structure"
  },
  {
    "id": "installation:types",
    "title": "installation · types",
    "path": "../installation/lesson.html?lesson=types"
  },
  {
    "id": "installation:tools",
    "title": "installation · tools",
    "path": "../installation/lesson.html?lesson=tools"
  },
  {
    "id": "installation:joints",
    "title": "installation · joints",
    "path": "../installation/lesson.html?lesson=joints"
  },
  {
    "id": "installation:review",
    "title": "installation · review",
    "path": "../installation/lesson.html?lesson=review"
  },
  {
    "id": "bell:weak",
    "title": "bell · weak",
    "path": "../bell/lesson.html?lesson=weak"
  },
  {
    "id": "bell:trafo",
    "title": "bell · trafo",
    "path": "../bell/lesson.html?lesson=trafo"
  },
  {
    "id": "bell:fuse",
    "title": "bell · fuse",
    "path": "../bell/lesson.html?lesson=fuse"
  },
  {
    "id": "bell:button",
    "title": "bell · button",
    "path": "../bell/lesson.html?lesson=button"
  },
  {
    "id": "bell:bell",
    "title": "bell · bell",
    "path": "../bell/lesson.html?lesson=bell"
  },
  {
    "id": "bell:lock",
    "title": "bell · lock",
    "path": "../bell/lesson.html?lesson=lock"
  },
  {
    "id": "bell:intercom",
    "title": "bell · intercom",
    "path": "../bell/lesson.html?lesson=intercom"
  },
  {
    "id": "bell:mount",
    "title": "bell · mount",
    "path": "../bell/lesson.html?lesson=mount"
  },
  {
    "id": "bell:drawing",
    "title": "bell · drawing",
    "path": "../bell/lesson.html?lesson=drawing"
  },
  {
    "id": "bell:basic",
    "title": "bell · basic",
    "path": "../bell/lesson.html?lesson=basic"
  },
  {
    "id": "bell:building",
    "title": "bell · building",
    "path": "../bell/lesson.html?lesson=building"
  },
  {
    "id": "lighting:distribution",
    "title": "lighting · distribution",
    "path": "../lighting/lesson.html?lesson=distribution"
  },
  {
    "id": "lighting:breaker",
    "title": "lighting · breaker",
    "path": "../lighting/lesson.html?lesson=breaker"
  },
  {
    "id": "lighting:rcd",
    "title": "lighting · rcd",
    "path": "../lighting/lesson.html?lesson=rcd"
  },
  {
    "id": "lighting:switches",
    "title": "lighting · switches",
    "path": "../lighting/lesson.html?lesson=switches"
  },
  {
    "id": "lighting:plug",
    "title": "lighting · plug",
    "path": "../lighting/lesson.html?lesson=plug"
  },
  {
    "id": "lighting:socket",
    "title": "lighting · socket",
    "path": "../lighting/lesson.html?lesson=socket"
  },
  {
    "id": "lighting:holder",
    "title": "lighting · holder",
    "path": "../lighting/lesson.html?lesson=holder"
  },
  {
    "id": "lighting:fixture",
    "title": "lighting · fixture",
    "path": "../lighting/lesson.html?lesson=fixture"
  },
  {
    "id": "lighting:led",
    "title": "lighting · led",
    "path": "../lighting/lesson.html?lesson=led"
  },
  {
    "id": "lighting:impulse",
    "title": "lighting · impulse",
    "path": "../lighting/lesson.html?lesson=impulse"
  },
  {
    "id": "lighting:video",
    "title": "lighting · video",
    "path": "../lighting/lesson.html?lesson=video"
  },
  {
    "id": "light-lab:earth",
    "title": "light-lab · earth",
    "path": "../light-lab/lesson.html?lesson=earth"
  },
  {
    "id": "light-lab:drawing",
    "title": "light-lab · drawing",
    "path": "../light-lab/lesson.html?lesson=drawing"
  },
  {
    "id": "light-lab:symbols",
    "title": "light-lab · symbols",
    "path": "../light-lab/lesson.html?lesson=symbols"
  },
  {
    "id": "light-lab:single",
    "title": "light-lab · single",
    "path": "../light-lab/lesson.html?lesson=single"
  },
  {
    "id": "light-lab:dual",
    "title": "light-lab · dual",
    "path": "../light-lab/lesson.html?lesson=dual"
  },
  {
    "id": "power-supply:chain",
    "title": "power-supply · chain",
    "path": "../power-supply/lesson.html?lesson=chain"
  },
  {
    "id": "power-supply:rect",
    "title": "power-supply · rect",
    "path": "../power-supply/lesson.html?lesson=rect"
  },
  {
    "id": "power-supply:filter",
    "title": "power-supply · filter",
    "path": "../power-supply/lesson.html?lesson=filter"
  },
  {
    "id": "power-supply:reg",
    "title": "power-supply · reg",
    "path": "../power-supply/lesson.html?lesson=reg"
  },
  {
    "id": "power-supply:series",
    "title": "power-supply · series",
    "path": "../power-supply/lesson.html?lesson=series"
  },
  {
    "id": "power-supply:ic",
    "title": "power-supply · ic",
    "path": "../power-supply/lesson.html?lesson=ic"
  }
  // Grade 9 Unit 4 onward follows the same approved course shell.
  {id:"edu9-tee-4-1-1",title:"Elektrik devre elemanları",path:"../lesson.html?lessonId=batch:elements"},
  {id:"edu9-tee-4-1-2",title:"Elektrik devre çeşitleri",path:"../lesson.html?lessonId=batch:types"},
  {id:"edu9-tee-4-2-1",title:"Elektriksel büyüklükler",path:"../lesson.html?lessonId=batch:quantities"},
  {id:"edu9-tee-4-2-2",title:"Elektriksel ölçü aleti çeşitleri",path:"../lesson.html?lessonId=batch:meters"},
  {id:"edu9-tee-4-2-3",title:"Ölçü aletlerine ait terimler",path:"../lesson.html?lessonId=batch:terms"},
  {id:"edu9-tee-4-3",title:"Voltmetreyle Gerilim Ölçümleri",path:"../lesson.html?lessonId=measurement:volt"},
  {id:"edu9-tee-4-4",title:"Ampermetreyle Akım Ölçümleri",path:"../lesson.html?lessonId=measurement:amp"},
  {id:"edu9-tee-4-4-1",title:"Akım Birim Dönüşümleri",path:"../lesson.html?lessonId=measurement:units"},
  {id:"edu9-tee-4-4-2",title:"Pens Ampermetreyle Akım Ölçümü",path:"../lesson.html?lessonId=measurement:clamp"},
  {id:"edu9-tee-4-5",title:"Frekansmetreyle Frekans Ölçümü",path:"../lesson.html?lessonId=measurement:freq"},
  {id:"edu9-tee-4-6-1",title:"Wattmetreyle Güç Ölçme",path:"../lesson.html?lessonId=measurement:watt"},
  {id:"edu9-tee-4-6-2",title:"Kosinüsfimetreyle Güç Katsayısı Ölçme",path:"../lesson.html?lessonId=measurement:cos"},
  {id:"edu9-tee-4-7",title:"Elektrik Sayacıyla Enerji Ölçümleri",path:"../lesson.html?lessonId=measurement:energy"},
  {id:"edu9-tee-5-1-1",title:"İletken ve Kabloların Özellikleri",path:"../lesson.html?lessonId=installation:structure"},
  {id:"edu9-tee-5-1-2",title:"Kablo Çeşitleri",path:"../lesson.html?lessonId=installation:types"},
  {id:"edu9-tee-5-1-3",title:"İletken Bağlantılarında Kullanılan Araç Gereç",path:"../lesson.html?lessonId=installation:tools"},
  {id:"edu9-tee-5-1-4",title:"İletken Ekleme Yöntemleri ve Bağlantı Elemanları",path:"../lesson.html?lessonId=installation:joints"},
  {id:"edu9-tee-5-2-1",title:"Zayıf Akım Tesisatları",path:"../lesson.html?lessonId=bell:weak"},
  {id:"edu9-tee-5-2-2-1",title:"Zil Trafosu",path:"../lesson.html?lessonId=bell:trafo"},
  {id:"edu9-tee-5-2-2-2",title:"Sigortalar",path:"../lesson.html?lessonId=bell:fuse"},
  {id:"edu9-tee-5-2-2-3",title:"Zil Butonu",path:"../lesson.html?lessonId=bell:button"},
  {id:"edu9-tee-5-2-2-4",title:"Elektronik (Melodili) Ziller",path:"../lesson.html?lessonId=bell:bell"},
  {id:"edu9-tee-5-2-2-5",title:"Kapı Otomatiği",path:"../lesson.html?lessonId=bell:lock"},
  {id:"edu9-tee-5-2-2-6",title:"Diyafon Sistemi",path:"../lesson.html?lessonId=bell:intercom"},
  {id:"edu9-tee-5-2-3",title:"Zil ve Diyafon Tesisatlarında Montaj Elemanları",path:"../lesson.html?lessonId=bell:mount"},
  {id:"edu9-tee-5-2-4",title:"Zil ve Diyafon Tesisatı Çizim Aşamaları",path:"../lesson.html?lessonId=bell:drawing"},
  {id:"edu9-tee-5-3-1",title:"Kuvvetli Akım Tesisatları",path:"../lesson.html?lessonId=lighting:distribution"},
  {id:"edu9-tee-5-3-2-1",title:"Otomatik Sigortalar",path:"../lesson.html?lessonId=lighting:breaker"},
  {id:"edu9-tee-5-3-2-2",title:"Kaçak Akım Koruma Rölesi",path:"../lesson.html?lessonId=lighting:rcd"},
  {id:"edu9-tee-5-3-2-3",title:"Elektrik Anahtarları",path:"../lesson.html?lessonId=lighting:switches"},
  {id:"edu9-tee-5-3-2-4",title:"Fişler",path:"../lesson.html?lessonId=lighting:plug"},
  {id:"edu9-tee-5-3-2-5",title:"Elektrik Prizleri",path:"../lesson.html?lessonId=lighting:socket"},
  {id:"edu9-tee-5-3-2-6",title:"Duylar",path:"../lesson.html?lessonId=lighting:holder"},
  {id:"edu9-tee-5-3-2-6-armatur",title:"Armatürler",path:"../lesson.html?lessonId=lighting:fixture"},
  {id:"edu9-tee-5-3-2-7",title:"LED Lambalar (LED Ampuller)",path:"../lesson.html?lessonId=lighting:led"},
  {id:"edu9-tee-5-3-2-8",title:"İmpuls Röle",path:"../lesson.html?lessonId=lighting:impulse"},
  {id:"edu9-tee-5-3-3",title:"Aydınlatma ve Priz Tesisatı Topraklama Sistemleri",path:"../lesson.html?lessonId=light-lab:earth"},
  {id:"edu9-tee-5-3-4",title:"Aydınlatma ve Priz Tesisat Devreleri Çizim Teknikleri",path:"../lesson.html?lessonId=light-lab:drawing"},
  {id:"edu9-tee-5-4",title:"Sayaçlı elektrik tesisat devreleri",path:"../lesson.html?lessonId=transition:distribution"},
  {id:"edu9-tee-6-1",title:"Breadboardun yapısı",path:"../lesson.html?lessonId=transition:bread"},
  {id:"edu9-tee-6-2-1",title:"Sabit Dirençler",path:"../lesson.html?lessonId=resistors:fixed"},
  {id:"edu9-tee-6-2-2",title:"Ayarlı Dirençler",path:"../lesson.html?lessonId=resistors:adjust"},
  {id:"edu9-tee-6-2-3",title:"Ortam Etkili Dirençler",path:"../lesson.html?lessonId=resistors:sensor"},
  {id:"edu9-tee-6-3-1",title:"Direnç Birim Dönüşümleri",path:"../lesson.html?lessonId=resistors:units"},
  {id:"edu9-tee-6-3-2",title:"Direnç Renk Kodlarının Okunması",path:"../lesson.html?lessonId=resistors:bands"},
  {id:"edu9-tee-6-4-1",title:"Ohm Kanunu",path:"../lesson.html?lessonId=resistors:ohm"},
  {id:"edu9-tee-6-4-2-1",title:"Kirşof Gerilimler Kanunu",path:"../lesson.html?lessonId=resistors:kvl"},
  {id:"edu9-tee-6-4-2-2",title:"Kirşof Akımlar Kanunu",path:"../lesson.html?lessonId=resistors:kcl"},
  {id:"edu9-tee-6-5-1",title:"Multimetrelerin Yapısı ve Çalışması",path:"../lesson.html?lessonId=meters:dmm"},
  {id:"edu9-tee-6-5-2",title:"LCR Metrelerin Yapısı ve Çalışması",path:"../lesson.html?lessonId=meters:lcr"},
  {id:"edu9-tee-6-6-1",title:"Multimetre ve LCR Metreyle Direnç Ölçme",path:"../lesson.html?lessonId=meters:res"},
  {id:"edu9-tee-6-6-2",title:"Multimetreyle Gerilim Ölçme",path:"../lesson.html?lessonId=meters:volt"},
  {id:"edu9-tee-6-6-3",title:"Multimetreyle Akım Ölçme",path:"../lesson.html?lessonId=meters:amp"},
  {id:"edu9-tee-7-1",title:"Elektronik Devre Çizimleri",path:"../lesson.html?lessonId=capacitors:drawing"},
  {id:"edu9-tee-7-2",title:"Kondansatör Devreleri",path:"../lesson.html?lessonId=capacitors:cap"},
  {id:"edu9-tee-7-2-1",title:"Kondansatör Çeşitleri",path:"../lesson.html?lessonId=capacitors:types"},
  {id:"edu9-tee-7-2-2",title:"Kondansatör Değerlerinin Okunması",path:"../lesson.html?lessonId=capacitors:codes"},
  {id:"edu9-tee-7-2-3",title:"Kondansatör Bağlantıları",path:"../lesson.html?lessonId=capacitors:connections"},
  {id:"edu9-tee-7-2-4",title:"Kondansatör Kapasite Değerinin Ölçülmesi",path:"../lesson.html?lessonId=capacitors:measure"},
  {id:"edu9-tee-7-3",title:"Bobinli devreler",path:"../lesson.html?lessonId=coil-diode:coil"},
  {id:"edu9-tee-7-3-1",title:"Bobin çeşitleri",path:"../lesson.html?lessonId=coil-diode:types"},
  {id:"edu9-tee-7-3-2",title:"Bobin bağlantıları",path:"../lesson.html?lessonId=coil-diode:connect"},
  {id:"edu9-tee-7-3-3",title:"Bobin endüktans değerinin ölçülmesi",path:"../lesson.html?lessonId=coil-diode:measure"},
  {id:"edu9-tee-7-4",title:"Diyotlu devreler",path:"../lesson.html?lessonId=coil-diode:diode"},
  {id:"edu9-tee-7-4-1",title:"Diyot çeşitleri",path:"../lesson.html?lessonId=coil-diode:diotypes"},
  {id:"edu9-tee-7-4-2",title:"Diyotların okunması ve sağlamlık kontrolü",path:"../lesson.html?lessonId=coil-diode:diocheck"},
  {id:"edu9-tee-7-5",title:"Transistörlü devreler",path:"../lesson.html?lessonId=trans-scope:trans"},
  {id:"edu9-tee-7-5-1",title:"Transistörlerin yapısı ve çalışması",path:"../lesson.html?lessonId=trans-scope:structure"},
  {id:"edu9-tee-7-5-2",title:"BJT transistör değerlerinin okunması",path:"../lesson.html?lessonId=trans-scope:rating"},
  {id:"edu9-tee-7-5-3",title:"BJT transistörün uçlarının belirlenmesi ve sağlamlık kontrolü",path:"../lesson.html?lessonId=trans-scope:check"},
  {id:"edu9-tee-7-6",title:"Röleli devreler",path:"../lesson.html?lessonId=trans-scope:relay"},
  {id:"edu9-tee-7-7",title:"Osiloskop ile sinyal ölçümleri",path:"../lesson.html?lessonId=trans-scope:scope"},
  {id:"edu9-tee-7-7-1",title:"Osiloskop ayar düğmeleri",path:"../lesson.html?lessonId=trans-scope:controls"},
  {id:"edu9-tee-7-7-2",title:"Osiloskopla sinyal ölçümleri",path:"../lesson.html?lessonId=trans-scope:signal"},
  {id:"edu9-tee-7-8",title:"Doğrultma, filtre ve regüle devreleri",path:"../lesson.html?lessonId=power-supply:chain"},
  {id:"edu9-tee-7-8-1",title:"Doğrultma devreleri",path:"../lesson.html?lessonId=power-supply:rect"},
  {id:"edu9-tee-7-8-2",title:"Filtre devreleri",path:"../lesson.html?lessonId=power-supply:filter"},
  {id:"edu9-tee-7-8-3",title:"Regüle devreleri",path:"../lesson.html?lessonId=power-supply:reg"},
  {id:"edu9-tee-7-8-3-1",title:"Transistörlü seri regüle devresi",path:"../lesson.html?lessonId=power-supply:series"},
  {id:"edu9-tee-7-8-3-2",title:"Entegreli regüle devreleri",path:"../lesson.html?lessonId=power-supply:ic"},
  {id:"edu9-tee-8-1",title:"Lehimleme uygulamaları",path:"../lesson.html?lessonId=reg-solder:solder"},
  {id:"edu9-tee-8-1-1",title:"Lehimleme elemanları",path:"../lesson.html?lessonId=reg-solder:tools"},
  {id:"edu9-tee-8-1-2",title:"Lehimleme işlemleri",path:"../lesson.html?lessonId=reg-solder:process"},
  {id:"edu9-tee-8-1-3",title:"Lehimleme özellikleri ve hataları",path:"../lesson.html?lessonId=reg-solder:faults"},
  {id:"edu9-tee-8-1-4",title:"Lehim sökme işlemleri",path:"../lesson.html?lessonId=reg-solder:remove"},
  {id:"edu9-tee-8-2",title:"Baskı devre paterni oluşturma işlemleri",path:"../lesson.html?lessonId=pcb:pattern"},
  {id:"edu9-tee-8-3",title:"Baskı devre plaketi çıkarma işlemleri",path:"../lesson.html?lessonId=pcb:board"},
  {id:"edu9-tee-8-3-1",title:"Patern aktarma yöntemleri",path:"../lesson.html?lessonId=pcb:transfer"},
  {id:"edu9-tee-8-3-2",title:"Asit banyosu ve PCB kartın hazırlanması",path:"../lesson.html?lessonId=pcb:etch"},
  {id:"edu9-tee-8-4",title:"Baskı devre uygulamaları",path:"../lesson.html?lessonId=pcb:assembly"},
].map(x=>Object.freeze(x)));
