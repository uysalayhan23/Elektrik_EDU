'use strict';
(function(){
if(document.getElementById('edu-integrated-navigation'))return;
const nav=document.createElement('nav');
nav.id='edu-integrated-navigation';nav.setAttribute('aria-label','Elektrik EDU ortak ders gezinmesi');
nav.style.cssText='display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px 18px;margin:12px auto;max-width:1180px;border:1px solid #b9caca;border-radius:10px;background:#f5faf9;color:#19343e;font:600 15px/1.5 system-ui,sans-serif';
for(const [label,path] of [['Ana uygulama','../../index.html'],['Ders ve sayfa indeksi','../learning-index/index.html'],['Canlı elektriksel modeller','../learning-index/models.html'],['R125 onaylı ders','../../review/r125/app/simple/index.html'],['Ses ayarları','../voice/index.html']]){
const a=document.createElement('a');a.textContent=label;a.href=path;a.style.cssText='color:#075c74;text-decoration:underline;text-underline-offset:3px';nav.append(a);
}
const control=document.createElement('div');control.style.cssText='display:flex;gap:5px;align-items:center;margin-left:auto;flex-wrap:wrap';
const caption=document.createElement('span');caption.textContent='Ders görünümü';caption.style.cssText='font-size:13px;font-weight:600';control.append(caption);
const targets=()=>[...document.querySelectorAll('main,article,.narration,.narrative,.teacher-text,.lesson-text,.guide-text,.transcript,.lesson-content')].filter(x=>!x.closest('#edu-integrated-navigation'));
const key='edu-shared-lesson-text-scale';
let scale=1;try{const saved=Number(localStorage.getItem(key));if(Number.isFinite(saved)&&saved>=0.85&&saved<=1.5)scale=saved}catch{}
function apply(){document.documentElement.style.setProperty('--edu-lesson-text-scale',String(scale));for(const node of targets()){if(node.dataset.eduFontScaled==='true')continue;node.dataset.eduFontScaled='true';node.style.setProperty('font-size','calc(1em * var(--edu-lesson-text-scale))')}} 
function change(delta){scale=Math.max(0.85,Math.min(1.5,Math.round((scale+delta)*20)/20));apply();try{localStorage.setItem(key,String(scale))}catch{}}
for(const [name,delta] of [['A−',-0.05],['A+',0.05],['Sıfırla',0]]){const button=document.createElement('button');button.type='button';button.textContent=name;button.setAttribute('aria-label',name==='Sıfırla'?'Ders yazı boyutunu sıfırla':'Ders yazı boyutu '+(delta>0?'büyüt':'küçült'));button.style.cssText='border:1px solid #adc7c6;border-radius:8px;padding:5px 9px;min-height:34px;background:#fff;color:#19343e;font:600 14px system-ui,sans-serif;cursor:pointer';button.addEventListener('click',()=>{if(!delta){change(1-scale)}else change(delta)});control.append(button)}
nav.append(control);
const target=document.querySelector('main')||document.body;target.parentNode.insertBefore(nav,target);
apply();
})();
