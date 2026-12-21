'use strict';
(()=>{
 const palettes={
  original:['#16434a','#e4f5f2','#f3f7f7','#19343e','#e5f5ef'],
  blue:['#153d70','#eef5ff','#f3f7fd','#18344f','#e8f1ff'],
  purple:['#48316b','#f8f0ff','#f8f5fd','#382b50','#f0eafd'],
  pastelRose:['#79445a','#fff0f5','#fdf6f8','#503841','#f9e9ef'],
  amber:['#63441c','#fff3db','#fcf8f0','#443523','#fff1d6'],
  dark:['#0e1d25','#d9f7ef','#15262d','#e8f0f3','#273e45']
 };
 const root=document.documentElement;
 function setTheme(name){
  const p=palettes[name]||palettes.original;
  ['--u41-bar','--u41-link','--u41-page','--u41-ink','--u41-soft'].forEach((key,i)=>root.style.setProperty(key,p[i]));
  document.body.dataset.uiTheme=name in palettes?name:'original';
 }
 let saved='original';try{saved=localStorage.getItem('elektrik-edu-ui-theme-v1')||'original'}catch(_){}
 setTheme(saved);
 addEventListener('message',e=>{if(e.source===parent&&e.data?.type==='edu:theme-update')setTheme(e.data.name)});
 const source=document.getElementById('caption'),subtitle=document.getElementById('edu-stage-caption');
 if(source&&subtitle){
  const sync=()=>{subtitle.textContent=source.textContent.trim();subtitle.hidden=!subtitle.textContent};
  sync();new MutationObserver(sync).observe(source,{subtree:true,childList:true,characterData:true});
 }
 const dialog=document.getElementById('edu-assessment-dialog');
 const close=document.getElementById('edu-assessment-close');
 const openButton=document.getElementById('openAssessment');
 const launch=document.querySelector('.u41-assessment-launch');
 const show=()=>{if(launch)launch.hidden=false;try{dialog.showModal()}catch(_){dialog.setAttribute('open','')}};
 openButton?.addEventListener('click',show);
 close?.addEventListener('click',()=>dialog.close());
 dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 const step=document.getElementById('eduStepStatus');
 if(step){
  const reveal=()=>{
   const m=/^\s*(\d+)\s*\/\s*(\d+)/.exec(step.textContent||'');
   if(m&&Number(m[1])>=Number(m[2]))show();
  };
  new MutationObserver(reveal).observe(step,{subtree:true,childList:true,characterData:true});
 }
})();
