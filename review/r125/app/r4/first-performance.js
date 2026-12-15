'use strict';
(function(){
// Direction for a licensed native-Turkish actor or expressive synthesis. Not a claim of generated audio.
const profile={language:'tr-TR',ageDirection:'55–65 yaş izlenimi',style:'Sıcak, deneyimli erkek öğretim üyesi; doğal sohbet, sakin güven, yerinde merak.',opening:'İlk sözcük öncesinde en az 0.65 saniye gerçek kayıt sessizliği; ilk ve son ses birimleri korunur.',nativeAcceptance:'Ana dili Türkiye Türkçesi olan dinleyici tarafından telaffuz, vurgu, duygu, ilk harf ve tüm metin kontrolü.'};
const modes={
 welcome:{rate:.96,pitch:1.025,gesture:'open',direction:'Hafif gülümsemeyle karşıla; ilk cümle sonunda doğal nefes.'},
 explain:{rate:1,pitch:1,gesture:'explain',direction:'Önemli kavramı vurgula; cümle sonunu düşür, acele etme.'},
 question:{rate:.97,pitch:1.035,gesture:'question',direction:'Gerçekten yanıt bekliyormuş gibi sor; öğrencinin düşünmesine izin ver.'},
 compare:{rate:.98,pitch:1.015,gesture:'compare',direction:'İki farklı amacı dengeli vurgula; karşılaştırmayı anlaşılır kıl.'},
 caution:{rate:.95,pitch:.98,gesture:'caution',direction:'Sakin, kararlı ve ciddi; korkutmadan güvenlik sınırını belirt.'},
 observe:{rate:1,pitch:1.01,gesture:'point',direction:'Gözlemi göster, parçaya dikkati çek; hareketi takip edecek süre bırak.'},
 recap:{rate:.96,pitch:1.01,gesture:'open',direction:'Ana fikri toparla; sonraki aşamaya sıcak bir geçiş yap.'}
};
const matrix=[['welcome','explain','question','observe','compare','recap'],['question','observe','observe','compare','caution','recap'],['observe','question','observe','observe','caution'],['question','observe','caution','recap'],['question','observe','compare','caution','recap']];
function cue(i,j){return modes[matrix[i]?.[j]]||modes.explain}
// Procedural arm poses, not motion-capture or facial/lip sync. Local coordinates in metres.
// Fixed segment lengths; every joint is reconstructed from angles, not interpolated limb positions.
const poses={rest:[.13,.08,.24,.13,.08,.24],open:[.57,.64,.82,.57,.64,.82],explain:[.34,.34,.75,.55,.45,1.0],question:[.42,.35,.9,.30,.5,.8],compare:[.63,.45,.85,.57,.4,.95],caution:[.24,.12,.44,.34,.65,1.02],point:[.12,.08,.30,.76,.21,.52]};
function motion(old,mode,dt,enabled){let goal=poses[mode]||poses.rest;if(!old||!enabled)return [...goal];let k=1-Math.exp(-Math.max(0,Math.min(.2,dt))/.38);return old.map((x,i)=>Math.abs(x-goal[i])<.002?goal[i]:x+(goal[i]-x)*k)}
function arm(side,pose){const i=side<0?0:3,a=pose[i],b=pose[i+1],bend=pose[i+2],start=[side*.194,1.37,0],upper=[side*Math.sin(a)*Math.cos(b),-Math.cos(a)*Math.cos(b),Math.sin(b)],lower=[side*Math.sin(a*.8)*Math.cos(b+bend),-Math.cos(a*.8)*Math.cos(b+bend),Math.sin(b+bend)],add=(p,d,l)=>p.map((x,k)=>x+d[k]*l),elbow=add(start,upper,.285),wrist=add(elbow,lower,.255);return {start,elbow,wrist}}
window.EDU_FIRST_PERFORMANCE={profile,modes,cue,motion,arm};
})();