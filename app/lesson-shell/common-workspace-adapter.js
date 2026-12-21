'use strict';
/* Runs inside each lesson document so local file:// launches need no parent DOM access. */
(()=>{
 const script=document.currentScript;
 const isGolden=location.pathname.replace(/\\/g,'/').endsWith('/review/r125/app/simple/unit41.html');
 const isFiveLamp=location.pathname.replace(/\\/g,'/').endsWith('/app/batch/lesson.html')&&new URLSearchParams(location.search).get('lesson')==='five';if(!isGolden){const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('common-workspace-v1.css?v=20261221-u41-gold-layout5',script.src).href;document.head.append(css);}
 const find=ids=>ids.map(id=>document.getElementById(id)).find(Boolean)||null;
 const ids={play:['mainVoice','play','speak'],stop:['stop','stopVoice'],prev:['eduPrevStep','prev','previous','backStep'],next:['eduNextStep','next','advance']};
 function render(){
  if(isGolden){const old=document.getElementById('edu-shell-voice-toolbar');if(old)old.style.setProperty('display','none','important');return true;}
  const main=document.body?.querySelector(':scope > main');if(!main)return false;
  const lessonRoot=main.querySelector(':scope > #lesson');
  const directLab=main.querySelector(':scope > #lab');
  const lab=directLab||lessonRoot?.querySelector(':scope > #lab');
  const teacher=lessonRoot?.querySelector(':scope > .teacher-flow')||Array.from(main.children).find(n=>n!==lab&&n.querySelector?.('#sections')&&n.querySelector?.('#cue'));
  if(isFiveLamp&&lessonRoot){
   lessonRoot.classList.add('edu-common-workspace','edu-five-lamp-workspace');
   lessonRoot.hidden=false;
  }
  if(lab&&teacher){
   lab.classList.add('edu-common-scene');teacher.classList.add('edu-common-teacher');
   const lh=lab.querySelector(':scope > h2'),th=teacher.querySelector(':scope > h2');if(lh)lh.textContent='Canlı 3D deney';if(th)th.textContent='Konu anlatımı';
  }
  if(lab&&teacher&&!main.querySelector(':scope > .edu-common-workspace')){
   const workspace=document.createElement('div');workspace.className='edu-common-workspace';workspace.setAttribute('aria-label','Ortak ders çalışma alanı');
   const host=lab.parentElement===main?lab:lessonRoot||lab;
   main.insertBefore(workspace,host);workspace.append(lab,teacher);
  }
  if(isFiveLamp){
   const stage=lab?.querySelector('.unit41-cgi-stage'),source=document.getElementById('caption'),subtitle=stage?.querySelector('#edu-stage-caption');
   if(stage&&source&&subtitle){
    const syncCaption=()=>{subtitle.textContent=source.textContent.trim();subtitle.hidden=!subtitle.textContent};
    syncCaption();new MutationObserver(syncCaption).observe(source,{subtree:true,childList:true,characterData:true});
   }
   const status=document.getElementById('eduStepStatus'),assessment=document.querySelector('.edu-assessment-after-narration');
   if(status&&assessment){
    const revealAssessment=()=>{const step=/^\s*(\d+)\s*\/\s*(\d+)/.exec(status.textContent||'');if(step&&Number(step[1])>=Number(step[2]))assessment.open=true};
    revealAssessment();new MutationObserver(revealAssessment).observe(status,{subtree:true,childList:true,characterData:true});
   }
  }
  return true;
 }
 function state(){
  const p=document.querySelector('progress');
  const label=find(['eduStepStatus','count','sentenceCount','voiceState']);
  const data={type:'edu:shared-controls-state',progress:p?Number(p.value)||0:0,max:p?Number(p.max)||1:1,text:label?.textContent?.trim()||'',disabled:{}};
  for(const a of ['prev','next'])data.disabled[a]=Boolean(find(ids[a])?.disabled);
  parent.postMessage(data,'*');
 }
 window.addEventListener('message',e=>{
  if(e.source!==parent||e.data?.type!=='edu:shared-control')return;
  const target=find(ids[e.data.action]||[]);target?.click();state();
 });
 const start=()=>{if(!render())return;const old=document.getElementById('edu-shell-voice-toolbar');if(old)old.style.setProperty('display','none','important');state();};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
 const observer=new MutationObserver(state);observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['disabled','value','max']});
 setInterval(state,700);
})();
