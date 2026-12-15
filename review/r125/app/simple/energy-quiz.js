'use strict';
window.EDU_SIMPLE_ENERGY_QUIZ=Object.freeze([
  {
    "id": "units-1",
    "page": 109,
    "origin": "Kitap örneği · 4.7.1",
    "prompt": "4500 Wh kaç kWh eder?",
    "unit": "kWh",
    "answer": 4.5,
    "explain": "Wh değerini 1000'e böl: 4500 ÷ 1000 = 4,5 kWh."
  },
  {
    "id": "units-2",
    "page": 109,
    "origin": "Kitap örneği · 4.7.1",
    "prompt": "3,2 kWh değerini Wh cinsinden yaz.",
    "unit": "Wh",
    "answer": 3200,
    "explain": "3,2 × 1000 = 3200 Wh."
  },
  {
    "id": "units-3",
    "page": 109,
    "origin": "Kitap örneği · 4.7.1",
    "prompt": "5 MWh kaç kWh eder?",
    "unit": "kWh",
    "answer": 5000,
    "explain": "Bir MWh 1000 kWh olduğundan 5 × 1000 = 5000 kWh."
  },
  {
    "id": "units-4",
    "page": 109,
    "origin": "Kitap örneği · 4.7.1",
    "prompt": "2,5 GWh değerini MWh cinsinden bul.",
    "unit": "MWh",
    "answer": 2500,
    "explain": "2,5 × 1000 = 2500 MWh."
  },
  {
    "id": "example",
    "page": 110,
    "origin": "Kitap örneği · 4.7.3",
    "prompt": "2 kW gücünde bir ısıtıcı 120 dakika çalışıyor. Enerji tüketimi nedir?",
    "unit": "kWh",
    "answer": 4,
    "explain": "120 ÷ 60 = 2 saat. Enerji = 2 × 2 = 4 kWh."
  },
  {
    "id": "practice-1",
    "page": 110,
    "origin": "Sıra Sizde · 1",
    "prompt": "1500 W gücündeki ısıtıcının 2 saatlik tüketimini hesapla.",
    "unit": "kWh",
    "answer": 3,
    "explain": "1500 W = 1,5 kW. E = 1,5 × 2 = 3 kWh."
  },
  {
    "id": "practice-2",
    "page": 110,
    "origin": "Sıra Sizde · 2",
    "prompt": "2000 W gücündeki bir ısıtıcı 60 dakika çalışıyor. Tüketimi kaç kWh olur?",
    "unit": "kWh",
    "answer": 2,
    "explain": "2000 W = 2 kW, 60 dakika = 1 saat. E = 2 × 1 = 2 kWh."
  },
  {
    "id": "practice-3",
    "page": 110,
    "origin": "Sıra Sizde · 3",
    "prompt": "1200 W gücünde bir ısıtıcı günde 3 saat çalışırsa günlük tüketimi ne olur?",
    "unit": "kWh",
    "answer": 3.6,
    "explain": "1,2 kW × 3 saat = 3,6 kWh."
  },
  {
    "id": "practice-4",
    "page": 110,
    "origin": "Sıra Sizde · 4",
    "prompt": "Bir ısıtıcı 2 saatte 3,6 kWh tüketiyor. Aynı güçte 5 saat çalışırsa kaç kWh tüketir?",
    "unit": "kWh",
    "answer": 9,
    "explain": "Ortalama güç 3,6 ÷ 2 = 1,8 kW. 1,8 × 5 = 9 kWh."
  },
  {
    "id": "table-1",
    "page": 112,
    "origin": "Uygulama 4.6 · Tablo 4.11 uyarlaması",
    "prompt": "1000 W gücündeki yük 10 dakika çalışıyor. Teorik enerji tüketimini Wh cinsinden hesapla.",
    "unit": "Wh",
    "answer": 166.66666666666666,
    "tolerance": 0.051,
    "explain": "1000 × (10 ÷ 60) = 166,666… Wh; yaklaşık 166,67 Wh."
  },
  {
    "id": "table-2",
    "page": 112,
    "origin": "Tablo 4.11 · sanal endeks örneği",
    "prompt": "İlk endeks 100,000 kWh; son endeks 100,167 kWh. Gösterilen endeks farkını hesapla.",
    "unit": "kWh",
    "answer": 0.167,
    "table": [
      "10 dk",
      "100,000",
      "100,167",
      "?"
    ],
    "explain": "Son − ilk = 100,167 − 100,000 = 0,167 kWh. LCD yuvarlaması teorik değerden küçük fark oluşturabilir."
  },
  {
    "id": "interpret",
    "page": 112,
    "origin": "Kitap yorum sorusu · etkileşimli uyarlama",
    "prompt": "Çalışma süresi değişmezken alıcının aktif gücü iki katına çıkarsa enerji tüketimi nasıl değişir?",
    "choices": [
      "Yarıya iner",
      "İki katına çıkar",
      "Değişmez"
    ],
    "answer": 1,
    "explain": "E = P × t. Süre sabitse güç iki katına çıktığında enerji de iki katına çıkar."
  },
  {
    "id": "extra",
    "page": 110,
    "origin": "Ek pekiştirme · özgün soru",
    "prompt": "600 W gücünde bir cihaz 20 dakika çalışıyor. Enerji tüketimi ne olur?",
    "unit": "Wh",
    "answer": 200,
    "explain": "600 × (20 ÷ 60) = 200 Wh."
  }
].map(q=>Object.freeze(q)));
