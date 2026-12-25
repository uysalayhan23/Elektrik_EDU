'use strict';
// Transitional topic adapters: original lesson engines, audio, CGI and save paths remain unchanged.
window.EDU_LESSON_SHELL_REGISTRY=Object.freeze([
  // Approved 4.1.1 UI and pilot retain their original content/runtime.
  {id:'edu9-tee-4-1',title:'Ünite 4 · Elektriksel Ölçme Uygulamaları · Giriş (s. 82–83)',path:'../../review/r125/app/simple/unit41.html?lesson=intro'},
  {id:'edu9-tee-4-1-1',title:'4.1.1 · Elektrik devre elemanları',path:'../../review/r125/app/simple/unit41.html?lesson=elements'},
  {id:'edu9-tee-4-1-2',title:'4.1.2 · Elektrik devre çeşitleri',path:'../../review/r125/app/simple/unit41.html?lesson=types'},
  {id:'edu9-tee-4-7',title:'4.7 · Enerji ölçümleri',path:'../measurement/lesson.html?lesson=energy'},
  {id:'edu9-tee-u4-app6',title:'Uyg. 4.6 · Elektrik sayacıyla enerji ölçme uygulaması',path:'../measurement/lesson.html?lesson=energy&entry=edu9-tee-u4-app6'},
  {
    "id": "batch:elements",
    "title": "4.1.1 · Elektrik devre elemanları (onaylı altın UI)",
    "path": "../../review/r125/app/simple/unit41.html?lesson=elements"
  },
  {
    "id": "batch:types",
    "title": "4.1.2 · Elektrik devre çeşitleri",
    "path": "../../review/r125/app/simple/unit41.html?lesson=types"
  },
  {
    "id": "batch:quantities",
    "title": "4.2.1 · Elektriksel büyüklükler",
    "path": "../batch/lesson.html?lesson=quantities"
  },
  {
    "id": "batch:meters",
    "title": "4.2.2 · Elektriksel ölçü aleti çeşitleri",
    "path": "../batch/lesson.html?lesson=meters"
  },
  {
    "id": "batch:terms",
    "title": "4.2.3 · Ölçü aletlerine ait terimler",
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
    "id": "u4-application:application1",
    "title": "Uyg. 4.1 · Beş lambalı devre elemanları ve bağlantı türleri deneyi",
    "path": "../../review/r125/app/simple/unit41.html?lesson=application1"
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
  },
  // Grade 9 Unit 4 onward follows the same approved course shell.
  {id:"edu9-tee-4-2-1",title:"4.2.1 · Elektriksel büyüklükler",path:"../batch/lesson.html?lesson=quantities"},
  {id:"edu9-tee-4-2-2",title:"4.2.2 · Elektriksel ölçü aleti çeşitleri",path:"../batch/lesson.html?lesson=meters"},
  {id:"edu9-tee-4-2-3",title:"4.2.3 · Ölçü aletlerine ait terimler",path:"../batch/lesson.html?lesson=terms"},
  {id:"edu9-tee-4-3",title:"Voltmetreyle Gerilim Ölçümleri",path:"../measurement/lesson.html?lesson=volt"},
  {id:"edu9-tee-u4-app2",title:"Uyg. 4.2 · Gerilim ölçme uygulaması",path:"../measurement/lesson.html?lesson=volt&entry=edu9-tee-u4-app2"},
  {id:"edu9-tee-4-4",title:"Ampermetreyle Akım Ölçümleri",path:"../measurement/lesson.html?lesson=amp"},
  {id:"edu9-tee-u4-app3",title:"Uyg. 4.3 · Akım ölçme uygulaması",path:"../measurement/lesson.html?lesson=amp&entry=edu9-tee-u4-app3"},
  {id:"edu9-tee-4-4-1",title:"Akım Birim Dönüşümleri",path:"../measurement/lesson.html?lesson=units"},
  {id:"edu9-tee-4-4-2",title:"Pens Ampermetreyle Akım Ölçümü",path:"../measurement/lesson.html?lesson=clamp"},
  {id:"edu9-tee-4-5",title:"Frekansmetreyle Frekans Ölçümü",path:"../measurement/lesson.html?lesson=freq"},
  {id:"edu9-tee-u4-app4",title:"Uyg. 4.4 · Frekans ölçme uygulaması",path:"../measurement/lesson.html?lesson=freq&entry=edu9-tee-u4-app4"},
  {id:"edu9-tee-4-6",title:"Güç ve Güç Katsayısı Ölçme",path:"../measurement/lesson.html?lesson=watt&entry=edu9-tee-4-6"},
  {id:"edu9-tee-4-6-1",title:"Wattmetreyle Güç Ölçme",path:"../measurement/lesson.html?lesson=watt"},
  {id:"edu9-tee-4-6-2",title:"Kosinüsfimetreyle Güç Katsayısı Ölçme",path:"../measurement/lesson.html?lesson=cos"},
  {id:"edu9-tee-u4-app5",title:"Uyg. 4.5 · Güç ve güç katsayısı uygulaması",path:"../measurement/lesson.html?lesson=cos&entry=edu9-tee-u4-app5"},
  {id:"edu9-tee-5-1-1",title:"İletken ve Kabloların Özellikleri",path:"../installation/lesson.html?lesson=structure"},
  {id:"edu9-tee-5-1-2",title:"Kablo Çeşitleri",path:"../installation/lesson.html?lesson=types"},
  {id:"edu9-tee-5-1-3",title:"İletken Bağlantılarında Kullanılan Araç Gereç",path:"../installation/lesson.html?lesson=tools"},
  {id:"edu9-tee-5-1-4",title:"İletken Ekleme Yöntemleri ve Bağlantı Elemanları",path:"../installation/lesson.html?lesson=joints"},
  {id:"edu9-tee-5-2-1",title:"Zayıf Akım Tesisatları",path:"../bell/lesson.html?lesson=weak"},
  {id:"edu9-tee-5-2-2-1",title:"Zil Trafosu",path:"../bell/lesson.html?lesson=trafo"},
  {id:"edu9-tee-5-2-2-2",title:"Sigortalar",path:"../bell/lesson.html?lesson=fuse"},
  {id:"edu9-tee-5-2-2-3",title:"Zil Butonu",path:"../bell/lesson.html?lesson=button"},
  {id:"edu9-tee-5-2-2-4",title:"Elektronik (Melodili) Ziller",path:"../bell/lesson.html?lesson=bell"},
  {id:"edu9-tee-5-2-2-5",title:"Kapı Otomatiği",path:"../bell/lesson.html?lesson=lock"},
  {id:"edu9-tee-5-2-2-6",title:"Diyafon Sistemi",path:"../bell/lesson.html?lesson=intercom"},
  {id:"edu9-tee-5-2-3",title:"Zil ve Diyafon Tesisatlarında Montaj Elemanları",path:"../bell/lesson.html?lesson=mount"},
  {id:"edu9-tee-5-2-4",title:"Zil ve Diyafon Tesisatı Çizim Aşamaları",path:"../bell/lesson.html?lesson=drawing"},
  {id:"edu9-tee-5-3-1",title:"Kuvvetli Akım Tesisatları",path:"../lighting/lesson.html?lesson=distribution"},
  {id:"edu9-tee-5-3-2-1",title:"Otomatik Sigortalar",path:"../lighting/lesson.html?lesson=breaker"},
  {id:"edu9-tee-5-3-2-2",title:"Kaçak Akım Koruma Rölesi",path:"../lighting/lesson.html?lesson=rcd"},
  {id:"edu9-tee-5-3-2-3",title:"Elektrik Anahtarları",path:"../lighting/lesson.html?lesson=switches"},
  {id:"edu9-tee-5-3-2-4",title:"Fişler",path:"../lighting/lesson.html?lesson=plug"},
  {id:"edu9-tee-5-3-2-5",title:"Elektrik Prizleri",path:"../lighting/lesson.html?lesson=socket"},
  {id:"edu9-tee-5-3-2-6",title:"Duylar",path:"../lighting/lesson.html?lesson=holder"},
  {id:"edu9-tee-5-3-2-6-armatur",title:"Armatürler",path:"../lighting/lesson.html?lesson=fixture"},
  {id:"edu9-tee-5-3-2-7",title:"LED Lambalar (LED Ampuller)",path:"../lighting/lesson.html?lesson=led"},
  {id:"edu9-tee-5-3-2-8",title:"İmpuls Röle",path:"../lighting/lesson.html?lesson=impulse"},
  {id:"edu9-tee-5-3-3",title:"Aydınlatma ve Priz Tesisatı Topraklama Sistemleri",path:"../light-lab/lesson.html?lesson=earth"},
  {id:"edu9-tee-5-3-4",title:"Aydınlatma ve Priz Tesisat Devreleri Çizim Teknikleri",path:"../light-lab/lesson.html?lesson=drawing"},
  {id:"edu9-tee-5-4",title:"Sayaçlı elektrik tesisat devreleri",path:"../transition/lesson.html?lesson=distribution"},
  {id:"edu9-tee-6-1",title:"Breadboardun yapısı",path:"../transition/lesson.html?lesson=bread"},
  {id:"edu9-tee-6-2-1",title:"Sabit Dirençler",path:"../resistors/lesson.html?lesson=fixed"},
  {id:"edu9-tee-6-2-2",title:"Ayarlı Dirençler",path:"../resistors/lesson.html?lesson=adjust"},
  {id:"edu9-tee-6-2-3",title:"Ortam Etkili Dirençler",path:"../resistors/lesson.html?lesson=sensor"},
  {id:"edu9-tee-6-3-1",title:"Direnç Birim Dönüşümleri",path:"../resistors/lesson.html?lesson=units"},
  {id:"edu9-tee-6-3-2",title:"Direnç Renk Kodlarının Okunması",path:"../resistors/lesson.html?lesson=bands"},
  {id:"edu9-tee-6-4-1",title:"Ohm Kanunu",path:"../resistors/lesson.html?lesson=ohm"},
  {id:"edu9-tee-6-4-2-1",title:"Kirşof Gerilimler Kanunu",path:"../resistors/lesson.html?lesson=kvl"},
  {id:"edu9-tee-6-4-2-2",title:"Kirşof Akımlar Kanunu",path:"../resistors/lesson.html?lesson=kcl"},
  {id:"edu9-tee-6-5-1",title:"Multimetrelerin Yapısı ve Çalışması",path:"../meters/lesson.html?lesson=dmm"},
  {id:"edu9-tee-6-5-2",title:"LCR Metrelerin Yapısı ve Çalışması",path:"../meters/lesson.html?lesson=lcr"},
  {id:"edu9-tee-6-6-1",title:"Multimetre ve LCR Metreyle Direnç Ölçme",path:"../meters/lesson.html?lesson=res"},
  {id:"edu9-tee-6-6-2",title:"Multimetreyle Gerilim Ölçme",path:"../meters/lesson.html?lesson=volt"},
  {id:"edu9-tee-6-6-3",title:"Multimetreyle Akım Ölçme",path:"../meters/lesson.html?lesson=amp"},
  {id:"edu9-tee-7-1",title:"Elektronik Devre Çizimleri",path:"../capacitors/lesson.html?lesson=drawing"},
  {id:"edu9-tee-7-2",title:"Kondansatör Devreleri",path:"../capacitors/lesson.html?lesson=cap"},
  {id:"edu9-tee-7-2-1",title:"Kondansatör Çeşitleri",path:"../capacitors/lesson.html?lesson=types"},
  {id:"edu9-tee-7-2-2",title:"Kondansatör Değerlerinin Okunması",path:"../capacitors/lesson.html?lesson=codes"},
  {id:"edu9-tee-7-2-3",title:"Kondansatör Bağlantıları",path:"../capacitors/lesson.html?lesson=connections"},
  {id:"edu9-tee-7-2-4",title:"Kondansatör Kapasite Değerinin Ölçülmesi",path:"../capacitors/lesson.html?lesson=measure"},
  {id:"edu9-tee-7-3",title:"Bobinli devreler",path:"../coil-diode/lesson.html?lesson=coil"},
  {id:"edu9-tee-7-3-1",title:"Bobin çeşitleri",path:"../coil-diode/lesson.html?lesson=types"},
  {id:"edu9-tee-7-3-2",title:"Bobin bağlantıları",path:"../coil-diode/lesson.html?lesson=connect"},
  {id:"edu9-tee-7-3-3",title:"Bobin endüktans değerinin ölçülmesi",path:"../coil-diode/lesson.html?lesson=measure"},
  {id:"edu9-tee-7-4",title:"Diyotlu devreler",path:"../coil-diode/lesson.html?lesson=diode"},
  {id:"edu9-tee-7-4-1",title:"Diyot çeşitleri",path:"../coil-diode/lesson.html?lesson=diotypes"},
  {id:"edu9-tee-7-4-2",title:"Diyotların okunması ve sağlamlık kontrolü",path:"../coil-diode/lesson.html?lesson=diocheck"},
  {id:"edu9-tee-7-5",title:"Transistörlü devreler",path:"../trans-scope/lesson.html?lesson=trans"},
  {id:"edu9-tee-7-5-1",title:"Transistörlerin yapısı ve çalışması",path:"../trans-scope/lesson.html?lesson=structure"},
  {id:"edu9-tee-7-5-2",title:"BJT transistör değerlerinin okunması",path:"../trans-scope/lesson.html?lesson=rating"},
  {id:"edu9-tee-7-5-3",title:"BJT transistörün uçlarının belirlenmesi ve sağlamlık kontrolü",path:"../trans-scope/lesson.html?lesson=check"},
  {id:"edu9-tee-7-6",title:"Röleli devreler",path:"../trans-scope/lesson.html?lesson=relay"},
  {id:"edu9-tee-7-7",title:"Osiloskop ile sinyal ölçümleri",path:"../trans-scope/lesson.html?lesson=scope"},
  {id:"edu9-tee-7-7-1",title:"Osiloskop ayar düğmeleri",path:"../trans-scope/lesson.html?lesson=controls"},
  {id:"edu9-tee-7-7-2",title:"Osiloskopla sinyal ölçümleri",path:"../trans-scope/lesson.html?lesson=signal"},
  {id:"edu9-tee-7-8",title:"Doğrultma, filtre ve regüle devreleri",path:"../power-supply/lesson.html?lesson=chain"},
  {id:"edu9-tee-7-8-1",title:"Doğrultma devreleri",path:"../power-supply/lesson.html?lesson=rect"},
  {id:"edu9-tee-7-8-2",title:"Filtre devreleri",path:"../power-supply/lesson.html?lesson=filter"},
  {id:"edu9-tee-7-8-3",title:"Regüle devreleri",path:"../power-supply/lesson.html?lesson=reg"},
  {id:"edu9-tee-7-8-3-1",title:"Transistörlü seri regüle devresi",path:"../power-supply/lesson.html?lesson=series"},
  {id:"edu9-tee-7-8-3-2",title:"Entegreli regüle devreleri",path:"../power-supply/lesson.html?lesson=ic"},
  {id:"edu9-tee-8-1",title:"Lehimleme uygulamaları",path:"../reg-solder/lesson.html?lesson=solder"},
  {id:"edu9-tee-8-1-1",title:"Lehimleme elemanları",path:"../reg-solder/lesson.html?lesson=tools"},
  {id:"edu9-tee-8-1-2",title:"Lehimleme işlemleri",path:"../reg-solder/lesson.html?lesson=process"},
  {id:"edu9-tee-8-1-3",title:"Lehimleme özellikleri ve hataları",path:"../reg-solder/lesson.html?lesson=faults"},
  {id:"edu9-tee-8-1-4",title:"Lehim sökme işlemleri",path:"../reg-solder/lesson.html?lesson=remove"},
  {id:"edu9-tee-8-2",title:"Baskı devre paterni oluşturma işlemleri",path:"../pcb/lesson.html?lesson=pattern"},
  {id:"edu9-tee-8-3",title:"Baskı devre plaketi çıkarma işlemleri",path:"../pcb/lesson.html?lesson=board"},
  {id:"edu9-tee-8-3-1",title:"Patern aktarma yöntemleri",path:"../pcb/lesson.html?lesson=transfer"},
  {id:"edu9-tee-8-3-2",title:"Asit banyosu ve PCB kartın hazırlanması",path:"../pcb/lesson.html?lesson=etch"},
  {id:"edu9-tee-8-4",title:"Baskı devre uygulamaları",path:"../pcb/lesson.html?lesson=assembly"},
].map(x=>Object.freeze(x)));
