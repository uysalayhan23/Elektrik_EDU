'use strict';
/* Runs inside each lesson document so local file:// launches need no parent DOM access. */
(()=>{
 const script=document.currentScript;
 const isGolden=location.pathname.replace(/\\/g,'/').endsWith('/review/r125/app/simple/unit41.html');
 const isLegacyFiveLamp=location.pathname.replace(/\\/g,'/').endsWith('/app/batch/lesson.html')&&new URLSearchParams(location.search).get('lesson')==='five';if(!isGolden){const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('common-workspace-v1.css?v=20261221-shared-shell',script.src).href;document.head.append(css);}
 const find=ids=>ids.map(id=>document.getElementById(id)).find(Boolean)||null;
 const lessonKey=new URLSearchParams(location.search).get('lesson');
 const unit4Guided=location.pathname.endsWith('/app/measurement/lesson.html')||location.pathname.endsWith('/app/batch/lesson.html')&&['quantities','meters','terms','review'].includes(lessonKey);
 const gold42=location.pathname.endsWith('/app/batch/lesson.html')&&['quantities','meters','terms'].includes(lessonKey)||location.pathname.endsWith('/app/measurement/lesson.html')&&['volt','amp','units','clamp','freq','watt','cos'].includes(lessonKey);
 const guided=()=>unit4Guided&&Boolean(document.getElementById('guidedCount'));
 const ids={play:['mainVoice','play','speak'],stop:['stop','stopVoice'],prev:['eduPrevStep','prev','previous','backStep'],next:['eduNextStep','next','advance']};
 function render(){
  if(isGolden){const old=document.getElementById('edu-shell-voice-toolbar');if(old)old.style.setProperty('display','none','important');return true;}
  const main=document.body?.querySelector(':scope > main');if(!main)return false;
  const lessonRoot=main.querySelector(':scope > #lesson');
  const directLab=main.querySelector(':scope > #lab');
  const lab=directLab||lessonRoot?.querySelector(':scope > #lab');
  const teacher=lessonRoot?.querySelector(':scope > .teacher-flow')||Array.from(main.children).find(n=>n!==lab&&n.querySelector?.('#sections')&&n.querySelector?.('#cue'));
  if(lab&&teacher){
   lab.classList.add('edu-common-scene');teacher.classList.add('edu-common-teacher');
   const lh=lab.querySelector(':scope > h2'),th=teacher.querySelector(':scope > h2');if(lh)lh.textContent='Canlı 3D deney';if(th)th.textContent='Konu anlatımı';
  }
  if(lab&&teacher&&!main.querySelector(':scope > .edu-common-workspace')){
   const workspace=document.createElement('div');workspace.className='edu-common-workspace';workspace.setAttribute('aria-label','Ortak ders çalışma alanı');
   const host=lab.parentElement===main?lab:lessonRoot||lab;
   main.insertBefore(workspace,host);workspace.append(lab,teacher);
  }

  // The batch teacher panel is visually collapsed; retain its settings and mount the live caption under the experiment.
  const stage=document.getElementById('edu-stage-caption'),caption=document.getElementById('caption');
  if(unit4Guided&&stage&&caption&&lab){lab.after(stage);stage.append(caption);stage.hidden=false;if(gold42){const count=document.createElement('small');count.id='gold42CaptionCount';stage.prepend(count);}}
  return true;
 }

 function applyLessonTheme(name){
  const palettes={
   original:{accent:'#126c63',page:'#f3f7f7',ink:'#19343e',soft:'#e5f5ef'},
   blue:{accent:'#175eae',page:'#f3f7fd',ink:'#18344f',soft:'#e8f1ff'},
   purple:{accent:'#7047a6',page:'#f8f5fd',ink:'#382b50',soft:'#f0eafd'},
   amber:{accent:'#96600f',page:'#fcf8f0',ink:'#443523',soft:'#fff1d6'},
   dark:{accent:'#80d8c6',page:'#15262d',ink:'#e8f0f3',soft:'#273e45'},
   pastelRose:{accent:'#a95776',page:'#fdf6f8',ink:'#503841',soft:'#f9e9ef'}
  };
  const palette=palettes[name]||palettes.original,root=document.documentElement;
  document.body.dataset.eduTheme=name in palettes?name:'original';document.body.dataset.uiTheme=document.body.dataset.eduTheme;
  for(const [key,value] of Object.entries({
   '--theme-primary':palette.accent,'--theme-bar':gold42&&name==='blue'?'#153d70':palette.accent,'--theme-link':'#ffffff',
   '--theme-surface':'#ffffff','--theme-panel':palette.ink,'--line':'#d6e2e4',
   '--bg':palette.page,'--ink':palette.ink,'--soft':palette.soft,'--green':palette.accent
  }))root.style.setProperty(key,value);
 }
 window.addEventListener('message',e=>{if(e.source===parent&&e.data?.type==='edu:theme-update')applyLessonTheme(e.data.name)});
 let savedTheme='original';try{savedTheme=localStorage.getItem('elektrik-edu-ui-theme-v1')||'original'}catch(_){}
 applyLessonTheme(savedTheme);
 function target(action){if(gold42&&action==='next'&&document.getElementById('guidedNext')?.disabled){const open=document.getElementById('eduAssessmentOpen');if(open)return open;}if(guided()){const id={play:'guidedWhole',stop:'stopVoice',prev:'guidedPrevious',next:'guidedNext'}[action];if(id){const n=document.getElementById(id);if(n)return n;}}return find(ids[action]||[]);}
 function state(){
  const p=document.querySelector('progress');
  const label=find(['eduStepStatus','count','sentenceCount','voiceState']);
  const data={type:'edu:shared-controls-state',progress:p?Number(p.value)||0:0,max:p?Number(p.max)||1:1,text:label?.textContent?.trim()||'',disabled:{}};
  if(guided()){const count=document.getElementById('guidedCount')?.textContent||'';const m=count.match(/(\d+)\s*\/\s*(\d+)/);if(m){data.progress=Number(m[1]);data.max=Number(m[2]);data.text=count;}const voice=document.getElementById('guidedSource')?.textContent||'';if(target('play')?.disabled&&target('stop')?.disabled&&voice)data.text+=' · '+voice;}
  if(gold42){const next=document.getElementById('guidedNext'),open=document.getElementById('eduAssessmentOpen'),count=document.getElementById('gold42CaptionCount');if(open&&next){const end=next.disabled;if(open.hidden===end)open.hidden=!end;data.nextLabel=end?'Alıştırmalara geç →':'Sonraki →';}if(count&&count.textContent!==data.text)count.textContent=data.text;}
  for(const action of unit4Guided?['play','stop','prev','next']:['prev','next']){const n=target(action);data.disabled[action]=unit4Guided?(!n||Boolean(n.disabled)):Boolean(n?.disabled);}
  parent.postMessage(data,'*');
 }
 window.addEventListener('message',e=>{
  if(e.source!==parent||e.data?.type!=='edu:shared-control')return;
  const control=target(e.data.action);if(control&&!control.disabled)control.click();state();
 });
 const start=()=>{if(!render())return;const old=document.getElementById('edu-shell-voice-toolbar');if(old)old.style.setProperty('display','none','important');state();};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
 const observer=new MutationObserver(state);observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['disabled','value','max']});
 setInterval(state,700);
})();
