'use strict';
(function(){
const extra=[
{q:"Montaj tezgâhında bir kart hazırladın. Şimdi gerilimi değiştirince devrenin nasıl davrandığını araştırmak istiyorsun. Hangi çalışma biçimine geçiyorsun?",answers:[["Yalnızca malzeme depolamaya",false,"Malzemeleri saklamak başka bir iştir. Burada bir soruya ölçümle cevap arıyorsun."],["Laboratuvar tipi deney ve ölçüme",true,"Evet. Aynı oda kullanılabilir; amaç değiştiği için şimdi deney, ölçüm ve yorum öne çıkıyor."],["Yalnızca montaja devam etmeye",false,"Montaj ürünü oluşturur. Devrenin davranışını araştırırken ölçüm ve gözlem de gerekir."]]},
{q:"Tezgâhın ışığı açık ve fan dönüyor. Öğretmen henüz gelmedi. Gerçek elektrikli çalışmaya başlayabilir misin?",answers:[["Hayır. Öğretmenin izin ve yönlendirmesini beklerim.",true,"Doğru. Işık ve fan ortam koşullarını destekler; öğretmen denetiminin veya güvenli elektriksel kontrolün yerine geçmez."],["Evet, fan dönüyorsa bütün koşullar sağlanmıştır.",false,"Fan hareketi yeterli havalandırmayı bile tek başına kanıtlamaz. Denetim ayrıca gereklidir."],["Evet, tezgâh temizse izin gerekmez.",false,"Düzen bir önlemdir; gerçek elektrikli çalışma için tek başına yeterli değildir."]]},
{q:"Bir arkadaşın yerdeki tornavidayı fark etmedi. Bu durumdaki riski azaltmak için hangi düşünce daha uygun?",answers:[["Daha güçlü aydınlatma her şeyi çözer.",false,"Işık fark etmeye yardımcı olabilir, ama yerdeki fiziksel engeli kaldırmaz."],["Yalnız kişisel koruyucu kullanmak yeterlidir.",false,"Koruyucu donanım ortam düzeninin yerini tutmaz."],["Öğretmenin yönlendirmesiyle araçları belirlenen yerde tutmak.",true,"Evet. Engelin kaynağını ortadan kaldırmak, takılma olasılığını azaltır."]]},
{q:"İlk yardım dolabı ve yangın söndürücü mevcut, ama çıkışın önünde kutu var. Bu üç koşulu nasıl yorumlarsın?",answers:[["Her donanımın ayrı görevi var. Geçişin açık olması da gerekir.",true,"Tam olarak öyle. İlk yardım, yangınla ilgili donanım ve açık çıkış farklı ihtiyaçlara cevap verir."],["İlk yardım dolabı varsa kutu önemsizdir.",false,"Dolap, engellenen çıkışın yerini tutmaz."],["Söndürücü olduğu için öğrenciler her durumda müdahale etmelidir.",false,"Donanımın varlığı öğrenciye müdahale yetkisi vermez. Acil durum planına ve öğretmen yönlendirmesine uyulur."]]}
];
const recap=[
["Atölye ve laboratuvar","Atölyede üretim ve uygulama; laboratuvarda deney, ölçüm ve yorum öne çıkar."],
["Çalışma ortamı","Aydınlatma, işe uygun havalandırma, araçlar ve tesisat birlikte değerlendirilir."],
["Acil durum","Çıkış, söndürücü ve ilk yardım donanımı ayrı amaçlara hizmet eder."],
["Düzen ve denetim","Araçları yerinde tutmak riski azaltır. Gerçek işe başlamak için öğretmen yönlendirmesi gerekir."]
];
function restore(raw,groups,questions){
 if(!raw||!Number.isInteger(raw.completedCue))return null;
 const c=Math.max(-1,Math.min(groups.length-1,raw.completedCue)),practiceDone=c===groups.length-1&&raw.practiceDone===true,choices={};
 if(practiceDone)questions.forEach((q,i)=>{let a=raw.quizChoices?.[i];if(Number.isInteger(a)&&q.answers[a])choices[i]=a});
 const wrong=questions.findIndex((q,i)=>q.answers[choices[i]]?.[1]!==true);
 let phase=['learn','practice','quiz','finish'].includes(raw.phase)?raw.phase:'learn';
 if(!practiceDone&&['quiz','finish'].includes(phase))phase=c===groups.length-1?'practice':'learn';
 if(phase==='practice'&&c!==groups.length-1)phase='learn';
 if(phase==='finish'&&wrong>=0)phase='quiz';
 let index=Number.isInteger(raw.index)?Math.max(0,Math.min(groups.length-1,c+1,raw.index)):Math.min(groups.length-1,c+1);
 let paragraph=raw.schema===2&&Number.isInteger(raw.paragraph)?Math.max(0,Math.min(groups[index].length-1,raw.paragraph)):0;
 let question=wrong<0?questions.length-1:wrong;
 if(phase==='quiz'&&Number.isInteger(raw.question)&&raw.question>=0&&raw.question<=question)question=raw.question;
 if(c<0&&phase==='learn'&&index===0&&paragraph===0&&raw.phase==='welcome')return null;
 return {schema:2,completedCue:c,practiceDone,quizChoices:choices,phase,index,paragraph,question};
}
function description(s,groups,titles,n){if(!s)return '';if(s.phase==='finish')return 'Tamamlanan dersi yeniden gözden geçir.';if(s.phase==='practice')return 'Sanal göreve dön. Deney güvenli başlangıç koşullarından yeniden açılır.';if(s.phase==='quiz')return 'Değerlendirme · '+(s.question+1)+' / '+n+' soru';return titles[s.index]+' · anlatım '+(s.paragraph+1)+' / '+groups[s.index].length}
window.EDU_FIRST_STUDY={extra,recap,restore,description};
})();