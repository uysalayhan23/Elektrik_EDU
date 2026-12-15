'use strict';
(function(){
const details={
scope:['Osiloskop','Gerilimin zamana göre nasıl değiştiğini ekranda görmemizi sağlar. Modelin ekranı kapalıdır.'],
supply:['Güç kaynağı','Deney devresine uygun elektrik enerjisi sağlar. Bu makette çıkışlar bağlı değildir.'],
meter:['Dijital multimetre','Seçilen işleve göre elektriksel büyüklükleri ölçer. Makette ölçüm yapılmaz.'],
board:['Baskılı devre kartı','Bileşenleri taşır ve bakır yollarla bağlantı kurar. Bu örnek gerçek bir devre şeması değildir.'],
vise:['Mengene','İş parçasını mekanik olarak sabitlemeye yarar. Modeldeki çeneler açık konumdadır.'],
wide:['İki farklı çalışma alanı','Montajda ürün, deneyde ölçüm ve yorum öne çıkar.'],
work:['Montaj tezgâhı','Enerjisiz örnek baskılı devre kartı, açık çeneli mengene ve araçların bulunduğu çalışma yüzeyi. Boyutlar temsilîdir.'],
measure:['Ölçüm tezgâhı','Osiloskop, güç kaynağı ve el tipi multimetreyi temsil eden ayrı gövdeler. Ekranlar kapalı, problar bağlantısız; gerçek ölçüm veya bağlantı şeması değildir.'],
light:['Tezgâh aydınlatması','Küçük işaretleri ve ölçü ekranlarını okumayı kolaylaştırır.'],
air:['Havalandırma fanı','Koruyucu ızgaranın arkasındaki kanatlar döner. Maket hava debisini ölçmez.'],
exit:['Acil çıkış','Geçiş yolunun açık kalması gerekir.'],
fire:['Yangın söndürücü','Temsilî gövde, valf ve hortum; gerçek müdahale yetkisi vermez.'],
aid:['İlk yardım dolabı','İlk yardım donanımının belirlenmiş yerini temsil eder.'],
tools:['Araç düzeni','Araçlar yerde bırakılmaz; çalışma bitince belirlenen yere konur.'],
supervisor:['Öğretmen denetimi','Maket, öğretmen gözetimini temsil eder. Gerçek çalışma izni değildir.'],
blocked:['Geçiş yolu','Kutu fiziksel bir engeldir; aydınlatma ve fan onu ortadan kaldırmaz.'],
safety:['Acil durum donanımı','Çıkış, söndürücü ve ilk yardım dolabı farklı amaçlara hizmet eder.'],
outlets:['Duvar tesisatı','Prizler ve tesisat temsili gösterilir. Gerçek elektrik güvenliği ölçülmez.']
};
function anchor(key,s){const fixed={scope:[-.766,1.073,-.92],supply:[.11,1.049,-.92],meter:[-.21,1.027,-.414],board:[-3.13,1.045,-.78],vise:[-3.90,1.078,-1.04],work:[-3.13,1.045,-.78],measure:[-.70,1.073,-.92],light:[-3.25,2.207,-1.24],air:[-.2,2.43,-4.015],exit:[3.9,2.49,-4.17],fire:[1.96,.82,-3.86],aid:[2.70,1.66,-4.078],outlets:[-2.55,1.1,-4.16]};if(fixed[key])return fixed[key];if(key==='supervisor')return s.supervisor?[-4.8,1.56,.52]:null;if(key==='tools'){const q=s.toolOpen??(s.tools?1:0);return [-2.15+(-4.2+2.15)*q,.075+(1.012-.075)*q+.45*Math.sin(Math.PI*q),.79+(-.40-.79)*q]}if(key==='blocked'){const p=s.boxOpen??(s.blocked?0:1);return [p<.5?3.9+(5.2-3.9)*p*2:5.2,.643,p<.5?-3.05:-3.05+.95*(p-.5)*2]}return null}
// Same view transform and focal coefficient as the existing WebGL vertex shader.
function project(point,v,aspect=5/3){if(!point)return null;const c=Math.cos(v.yaw),s=Math.sin(v.yaw),cp=Math.cos(v.pitch),sp=Math.sin(v.pitch),x=point[0]-(v.x??0),y=point[1]-(v.y??0),z=point[2]-(v.z??0),xx=c*x+s*z,zz=-s*x+c*z,yy=cp*y+sp*zz,depth=v.distance+sp*y-cp*zz;if(depth<=.2)return null;const u=.5+1.85*xx/(2*aspect*depth),w=.5-1.85*yy/(2*depth);return u>=.04&&u<=.96&&w>=.04&&w<=.96?{u,v:w}:null}
function sceneAt(first,groups,base,i,j){if(!groups[i]||!Number.isInteger(j)||j<0||j>=groups[i].length)return null;let state={...base,...first.presets[i]},event=null;for(let k=0;k<=j;k++){event=first.narrationScene(groups[i][k].id);if(!event)return null;Object.assign(state,event.state)}return {state,focus:event.focus,view:event.view}}
function description(key,s){let d=details[key]||details.wide;let status=key==='blocked'||key==='exit'?(s.blocked?'Geçiş engelli':'Geçiş açık'):key==='light'?(s.light?'Işık açık':'Işık kapalı'):key==='air'?(s.air?'Fan dönüyor':'Fan duruyor'):key==='tools'?(s.tools?'Araçlar toplandı':'Araçlar yerde'):key==='supervisor'?(s.supervisor?'Denetim var':'Denetim yok'):null;return {title:d[0],text:d[1],status}}
window.EDU_FIRST_INSPECT={anchor,project,sceneAt,description};
})();