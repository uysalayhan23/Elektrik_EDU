'use strict';
(function(){
if(document.getElementById('edu-integrated-navigation'))return;
const nav=document.createElement('nav');
nav.id='edu-integrated-navigation';nav.setAttribute('aria-label','Elektrik EDU ortak ders gezinmesi');
nav.style.cssText='display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px 18px;margin:12px auto;max-width:1180px;border:1px solid #b9caca;border-radius:10px;background:#f5faf9;color:#19343e;font:600 15px/1.5 system-ui,sans-serif';
// Keep primary navigation uncluttered; secondary destinations remain available on demand.
const makeLink=(label,path)=>{const a=document.createElement('a');a.textContent=label;a.href=path;a.target='_top';a.style.cssText='color:#075c74;text-decoration:underline;text-underline-offset:3px';return a};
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
// Stage 1 shared layout for the actual Unit 4+ lesson entry points.
// Keep lesson content, schematics, model state and existing controls intact.
if(document.querySelector('main > #lab') && document.querySelector('main > section:nth-child(3)')){
 document.body.classList.add('edu-approved-unit4');
 const approved=document.createElement('style');approved.id='edu-approved-unit4-layout';
 approved.textContent=`
 body.edu-approved-unit4 {font:17px/1.45 system-ui,Segoe UI,sans-serif}
 body.edu-approved-unit4 > header{max-width:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:9px 18px;background:#16434a;color:white}
 body.edu-approved-unit4 > header h1{font-size:clamp(17px,1.7vw,24px);margin:0;flex:1}
 body.edu-approved-unit4 > header a{color:#e4f5f2}
 body.edu-approved-unit4 > header .notice{display:none}
 body.edu-approved-unit4 > main{max-width:1550px;display:grid;grid-template-columns:minmax(0,1.55fr) minmax(320px,1fr);grid-template-areas:'lab teacher' 'lab quiz' 'goal quiz' 'source source' 'compare compare';gap:10px;padding:12px 18px;align-items:start}
 body.edu-approved-unit4 > main > section{min-width:0;margin:0;padding:13px 16px;border:1px solid var(--line,#d4e3e4);border-radius:12px;background:#fff}
 body.edu-approved-unit4 > main > section:nth-child(1){grid-area:goal}
 body.edu-approved-unit4 > main > #lab{grid-area:lab;position:sticky;top:8px;max-height:calc(100vh - 16px);overflow:auto}
 body.edu-approved-unit4 > main > section:nth-child(3){grid-area:teacher;min-width:0;overflow-wrap:anywhere}
 body.edu-approved-unit4 > main > section:nth-child(4){grid-area:quiz}
 body.edu-approved-unit4 > main > section:nth-child(5){grid-area:source}
 body.edu-approved-unit4 > main > #eduMeasureCompare{grid-area:compare}
 body.edu-approved-unit4 > main h2{font-size:clamp(19px,1.8vw,26px);margin:0 0 10px}
 body.edu-approved-unit4 #scene{display:block;width:100%;height:auto;min-height:230px;max-height:48vh;object-fit:contain}
 /* Approved lesson visual pair: preserve live canvas and SVG IDs, data and event handlers. */
 body.edu-approved-unit4 #lab:has(> #scene):has(> #schematic){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px 12px;align-items:start}
 body.edu-approved-unit4 #lab:has(> #scene):has(> #schematic)>*{grid-column:1/-1;min-width:0}
 body.edu-approved-unit4 #lab:has(> #scene):has(> #schematic)>#scene{grid-column:1;grid-row:auto;max-height:none;min-height:230px;aspect-ratio:4/3}
 body.edu-approved-unit4 #lab:has(> #scene):has(> #schematic)>#schematic{grid-column:2;grid-row:auto;max-width:100%;height:auto;min-height:230px;align-self:stretch;background:#f8fbfa;border:1px solid var(--line,#d4e3e4);border-radius:10px}
 body.edu-approved-unit4 #schematic{max-width:100%;height:auto}
 @media(max-width:680px){body.edu-approved-unit4 #lab:has(> #scene):has(> #schematic){grid-template-columns:minmax(0,1fr)}body.edu-approved-unit4 #lab:has(> #scene):has(> #schematic)>#scene,body.edu-approved-unit4 #lab:has(> #scene):has(> #schematic)>#schematic{grid-column:1;min-height:180px}}

 body.edu-approved-unit4 #caption{padding:12px;background:var(--soft,#e5f5ef);border-left:4px solid var(--green,#126c63);border-radius:8px;font-size:clamp(17px,1.6vw,22px);line-height:1.55}
 body.edu-approved-unit4 button,body.edu-approved-unit4 select{border-radius:8px}
 body.edu-approved-unit4 details.edu-camera-dock{margin:6px 0}
 /* Keep actual lesson step buttons and status visible above the existing voice dock. */
 body.edu-approved-unit4:has(#eduPrevStep):has(#eduNextStep):has(#speak){padding-bottom:126px}
 body.edu-approved-unit4 > main > section:nth-child(3) .edu-lesson-steps:has(#eduPrevStep):has(#eduNextStep){position:fixed;bottom:55px;left:0;right:0;z-index:31;display:flex;align-items:center;justify-content:center;gap:12px;margin:0;padding:7px 12px;background:var(--edu-ui-bg,#f3f7f7);border-top:1px solid var(--line,#d4e3e4)}
 body.edu-approved-unit4 > main > section:nth-child(3) .edu-lesson-steps #eduStepStatus{min-width:120px;text-align:center;font-size:13px;font-weight:700}
 body.edu-approved-unit4 > main > section:nth-child(3) .edu-lesson-steps button{min-height:34px;padding:4px 12px}
 @media(max-width:600px){body.edu-approved-unit4:has(#eduPrevStep):has(#eduNextStep):has(#speak){padding-bottom:166px}body.edu-approved-unit4 > main > section:nth-child(3) .edu-lesson-steps:has(#eduPrevStep):has(#eduNextStep){bottom:92px;padding:6px;gap:5px}body.edu-approved-unit4 > main > section:nth-child(3) .edu-lesson-steps button{font-size:13px;padding:4px 7px}}
 /* Reuse the real speech controls; do not create duplicate buttons or change audio state. */
 body.edu-approved-unit4:has(#speak) {padding-bottom:76px}
 body.edu-approved-unit4 > main > section:nth-child(3) .controls:has(> #speak){position:fixed;bottom:0;left:0;right:0;z-index:30;display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px;margin:0;padding:9px 16px max(9px,env(safe-area-inset-bottom));background:var(--edu-ui-accent,#16434a);box-shadow:0 -3px 14px rgba(0,0,0,.15);border-top:1px solid rgba(255,255,255,.2)}
 body.edu-approved-unit4 > main > section:nth-child(3) .controls:has(> #speak) button{min-height:36px;padding:5px 14px;background:#fff;color:#19343e;border:1px solid #b9d1cd}
 body.edu-approved-unit4 > main > section:nth-child(3) .controls:has(> #speak) button:focus-visible{outline:3px solid #f2c45e;outline-offset:2px}
 @media(max-width:600px){body.edu-approved-unit4:has(#speak){padding-bottom:112px}body.edu-approved-unit4 > main > section:nth-child(3) .controls:has(> #speak){gap:4px;padding:7px 5px max(7px,env(safe-area-inset-bottom))}body.edu-approved-unit4 > main > section:nth-child(3) .controls:has(> #speak) button{padding:5px 7px;font-size:13px}}

 @media(max-width:850px){body.edu-approved-unit4 > main{display:flex;flex-direction:column;padding:10px}body.edu-approved-unit4 > main > section{width:100%}body.edu-approved-unit4 > main > #lab{position:static;max-height:none;overflow:visible}body.edu-approved-unit4 #scene{max-height:none}}
 `;
 document.head.append(approved);
}
const target=document.querySelector('main')||document.body;target.parentNode.insertBefore(nav,target);
apply();
})();
