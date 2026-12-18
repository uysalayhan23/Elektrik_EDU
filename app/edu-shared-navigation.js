'use strict';
(function(){
if(document.getElementById('edu-integrated-navigation'))return;
const nav=document.createElement('nav');
nav.id='edu-integrated-navigation';nav.setAttribute('aria-label','Elektrik EDU ortak ders gezinmesi');
nav.style.cssText='display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px 18px;margin:12px auto;max-width:1180px;border:1px solid #b9caca;border-radius:10px;background:#f5faf9;color:#19343e;font:600 15px/1.5 system-ui,sans-serif';
// Keep primary navigation uncluttered; secondary destinations remain available on demand.
const makeLink=(label,path)=>{const a=document.createElement('a');a.textContent=label;a.href=path;a.style.cssText='color:#075c74;text-decoration:underline;text-underline-offset:3px';return a};
nav.append(makeLink('Kitaplık','../../index.html'),makeLink('Ders indeksi','../learning-index/index.html'));
const more=document.createElement('details');more.style.cssText='font-size:14px';
const summary=document.createElement('summary');summary.textContent='Diğer';summary.style.cursor='pointer';more.append(summary);
const moreLinks=document.createElement('div');moreLinks.style.cssText='display:flex;gap:12px;flex-wrap:wrap;padding:6px 0';
for(const [label,path] of [['Canlı modeller','../learning-index/models.html'],['R125 dersi','../../review/r125/app/simple/index.html'],['Ses ayarları','../voice/index.html']])moreLinks.append(makeLink(label,path));
more.append(moreLinks);nav.append(more);
const control=document.createElement('div');control.style.cssText='display:flex;gap:5px;align-items:center;margin-left:auto;flex-wrap:wrap';
const caption=document.createElement('span');caption.textContent='Ders görünümü';caption.style.cssText='font-size:13px;font-weight:600';control.append(caption);
const targets=()=>[...document.querySelectorAll('main,article,.narration,.narrative,.teacher-text,.lesson-text,.guide-text,.transcript,.lesson-content')].filter(x=>!x.closest('#edu-integrated-navigation'));
const key='edu-shared-lesson-text-scale';
let scale=1;try{const saved=Number(localStorage.getItem(key));if(Number.isFinite(saved)&&saved>=0.85&&saved<=1.5)scale=saved}catch{}
function apply(){document.documentElement.style.setProperty('--edu-lesson-text-scale',String(scale));for(const node of targets()){if(node.dataset.eduFontScaled==='true')continue;node.dataset.eduFontScaled='true';node.style.setProperty('font-size','calc(1em * var(--edu-lesson-text-scale))')}} 
function change(delta){scale=Math.max(0.85,Math.min(1.5,Math.round((scale+delta)*20)/20));apply();try{localStorage.setItem(key,String(scale))}catch{}}
for(const [name,delta] of [['A−',-0.05],['A+',0.05],['Sıfırla',0]]){const button=document.createElement('button');button.type='button';button.textContent=name;button.setAttribute('aria-label',name==='Sıfırla'?'Ders yazı boyutunu sıfırla':'Ders yazı boyutu '+(delta>0?'büyüt':'küçült'));button.style.cssText='border:1px solid #adc7c6;border-radius:8px;padding:5px 9px;min-height:34px;background:#fff;color:#19343e;font:600 14px system-ui,sans-serif;cursor:pointer';button.addEventListener('click',()=>{if(!delta){change(1-scale)}else change(delta)});control.append(button)}
// UI-only theme choices: do not recolor electrical diagrams, cables or CGI.
const palettes={
 original:['Orijinal','#126c63','#f3f7f7','#19343e','#e5f5ef'],
 blue:['Mavi','#175eae','#f3f7fd','#18344f','#e8f1ff'],
 purple:['Mor','#7047a6','#f8f5fd','#382b50','#f0eafd'],
 amber:['Kehribar','#96600f','#fcf8f0','#443523','#fff1d6'],
 dark:['Koyu','#80d8c6','#15262d','#e8f0f3','#273e45'],
 pastelRose:['Pastel Gül','#a95776','#fdf6f8','#503841','#f9e9ef']
};
const themeLabel=document.createElement('label');themeLabel.textContent='Tema ';themeLabel.style.cssText='font-size:13px;display:inline-flex;align-items:center;gap:5px';
const themeSelect=document.createElement('select');themeSelect.setAttribute('aria-label','Arayüz tema rengini seç');
themeSelect.style.cssText='min-height:34px;border-radius:8px;padding:5px;background:white;color:#19343e;border:1px solid #adc7c6;font:14px system-ui';
for(const [id,colors] of Object.entries(palettes)){const option=document.createElement('option');option.value=id;option.textContent=colors[0];themeSelect.append(option)}
themeLabel.append(themeSelect);control.append(themeLabel);
const themeKey='elektrik-edu-ui-theme-v1';
const style=document.createElement('style');style.textContent=`
body[data-edu-theme] {background:var(--edu-ui-bg)!important;color:var(--edu-ui-ink)}
body[data-edu-theme] > header,body[data-edu-theme] > footer{background:var(--edu-ui-accent);color:var(--edu-ui-on-accent)}
body[data-edu-theme] > main > section:not(.visual):not(.cgi),body[data-edu-theme] > main > article{border-color:var(--edu-ui-accent)}
body[data-edu-theme] button[aria-pressed=true]{background:var(--edu-ui-accent);color:var(--edu-ui-on-accent)}
`;document.head.append(style);
function applyTheme(id){const name=Object.prototype.hasOwnProperty.call(palettes,id)?id:'original';const [,accent,bg,ink,soft]=palettes[name];document.body.dataset.eduTheme=name;document.documentElement.style.setProperty('--edu-ui-accent',accent);document.documentElement.style.setProperty('--edu-ui-bg',bg);document.documentElement.style.setProperty('--edu-ui-ink',ink);document.documentElement.style.setProperty('--edu-ui-on-accent',name==='dark'?'#14252b':'#ffffff');document.documentElement.style.setProperty('--green',accent);document.documentElement.style.setProperty('--soft',soft);document.documentElement.style.setProperty('--bg',bg);document.documentElement.style.setProperty('--ink',ink);nav.style.background=soft;nav.style.color=ink;nav.style.borderColor=accent;themeSelect.value=name}
let theme='original';try{theme=localStorage.getItem(themeKey)||'original'}catch{}applyTheme(theme);
themeSelect.addEventListener('change',()=>{applyTheme(themeSelect.value);try{localStorage.setItem(themeKey,themeSelect.value)}catch{}});

nav.append(control);
const target=document.querySelector('main')||document.body;target.parentNode.insertBefore(nav,target);
apply();
})();
