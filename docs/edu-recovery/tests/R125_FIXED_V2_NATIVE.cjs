'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const root=process.env.R125_APP,out=process.env.R125_EVIDENCE,checks=[],errors=[],http=[],groups=[];
let group='startup';
const ck=(name,ok,detail)=>{checks.push({group,name,pass:!!ok,detail});console.log(JSON.stringify(checks.at(-1)))};
(async()=>{let b,c,p;try{
 b=await chromium.launch({channel:'msedge',headless:true});
 const url=pathToFileURL(path.join(root,'app/measurement/lesson.html')).href+'?lesson=energy';
 const workshopURL=pathToFileURL(path.join(root,'app/voice/index.html')).href+'?topic=edu9-tee-4-7';
 async function section(name,fn,lesson=true){group=name;let context;try{
 context=await b.newContext({offline:true,viewport:{width:1440,height:900}});c=context;await c.route(/^https?:\/\//,r=>{http.push(r.request().url());return r.abort()});
 p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.message));
 if(lesson){await p.goto(url);await p.locator('body.edu-fixed-viewport').waitFor();await p.locator('.bottom .primary').click();await p.locator('.edu-full-transcript').waitFor();}
 await fn();groups.push({name,completed:true});
 }catch(e){ck('execution',false,String(e));groups.push({name,completed:false,error:String(e)});if(p)await p.screenshot({path:path.join(out,'failure-'+name+'.png')}).catch(()=>{})}
 finally{if(context)await context.close();p=null}}
 const btn=t=>p.getByRole('button',{name:t,exact:true}),status=()=>p.locator('.edu-transcript-host [role=status]').innerText();
 const bounded=()=>p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1);
 const bottom=()=>p.locator('.bottom').evaluate(e=>e.getBoundingClientRect().bottom<=innerHeight+1&&e.getBoundingClientRect().top>=0);
 const shot=n=>p.screenshot({path:path.join(out,n+'.png')});
 await section('layout',async()=>{
 ck('only two direct grid children',await p.locator('main.edu-golden-shell').evaluate(e=>e.children.length===2&&Array.from(e.children).every(x=>x.matches('.rail,.stage'))));
 ck('source limits retained',await p.locator('.rail .details').evaluate(e=>e.textContent.includes('Kaynak ve sınırlar')));
 ck('full transcript 11 exact paragraphs',await p.evaluate(()=>Array.from(document.querySelectorAll('.edu-full-transcript>p')).map(n=>n.textContent).join('\n')===EDU_AUDIO_CONTEXT.groups.flat().map(x=>x.text).join('\n')));
 ck('desktop scene and teacher',await p.locator('.visual').isVisible()&&await p.locator('.teach').isVisible());ck('desktop bounded',await bounded());ck('desktop bottom',await bottom());ck('manual label',(await status()).startsWith('Metin'));await shot('desktop');
 await btn('3D büyüt').click();ck('expand',await p.locator('.teach').isHidden());await btn('3D normal görünüm').click();ck('restore',await p.locator('.teach').isVisible());
 await p.getByRole('slider',{name:'Anlatım paneli %',exact:true}).fill('55');ck('width control',await p.locator('.columns').evaluate(e=>e.style.getPropertyValue('--edu-teach')==='55%'));
 await p.getByRole('slider',{name:'Yazı boyutu %',exact:true}).fill('140');ck('font control',await p.locator('.teach').evaluate(e=>e.style.getPropertyValue('--edu-transcript-size')==='140%'));
 await p.locator('.edu-full-transcript').hover();await p.mouse.wheel(0,120);await p.waitForFunction(()=>Array.from(document.querySelectorAll('.edu-transcript-host button')).some(b=>b.textContent==='Otomatik takip: kapalı'));ck('manual follow off',await btn('Otomatik takip: kapalı').count()===1);await btn('Otomatik takip: kapalı').click();ck('follow on',await btn('Otomatik takip: açık').count()===1);

 });
 await section('audio',async()=>{ await p.locator('#speak').click();await p.waitForFunction(()=>EDU_GUIDED_AUDIO.playbackSnapshot().verified,{},{timeout:20000});await p.waitForFunction(()=>document.querySelector('.edu-transcript-host [role=status]').textContent.startsWith('Paragraf odağı'));const snap=await p.evaluate(()=>({s:EDU_GUIDED_AUDIO.playbackSnapshot(),duration:document.getElementById('guidedMedia').duration,src:document.getElementById('guidedMedia').currentSrc}));ck('real recorded paragraph',snap.s.verified&&snap.s.audioSha256==='7d5ec46ae4dbe574751a483a2fc112fb918e4a4daf103b2be72bf5f55e6e1db0'&&Math.abs(snap.duration-183.61)<.05&&snap.src.startsWith('file:'),snap);
 await p.locator('#pauseVoice').click();await p.waitForFunction(()=>EDU_GUIDED_AUDIO.playbackSnapshot().state==='paused'&&document.querySelector('.edu-transcript-host [role=status]').textContent.startsWith('Ses duraklatıldı'));ck('pause position',(await status()).startsWith('Ses duraklatıldı'));
 await p.locator('#resumeVoice').click();await p.waitForFunction(()=>EDU_GUIDED_AUDIO.playbackSnapshot().state==='playing');ck('resume',true);await p.locator('#stopVoice').click();await p.waitForFunction(()=>document.querySelector('.edu-transcript-host [role=status]').textContent.startsWith('Metin'));ck('stop manual label',true);
});
 await section('settings',async()=>{ const details=p.locator('#guidedWorkshop').locator('xpath=ancestor::details[1]');await details.locator('summary').click();
 ck('settings access',await p.locator('#guidedWorkshop').isVisible()&&await p.locator('#guidedZip').isVisible()&&await p.locator('#guidedSavedZip').isVisible());const old=await p.evaluate(()=>EDU_GUIDED_AUDIO.playbackSnapshot().audioSha256);
 await p.locator('#guidedZip').setInputFiles({name:'invalid.zip',mimeType:'application/zip',buffer:Buffer.from('invalid')});await p.waitForFunction(()=>document.getElementById('guidedPackStatus').textContent.includes('Mevcut ses korunuyor')||document.getElementById('guidedPackStatus').textContent.includes('mevcut ses korunuyor'));ck('invalid ZIP preserves audio',old===await p.evaluate(()=>EDU_GUIDED_AUDIO.playbackSnapshot().audioSha256));const workshop=await p.locator('#guidedWorkshop').evaluate(e=>e.href);ck('workshop link identity',workshop===workshopURL,workshop);
});
 await section('narrow',async()=>{ for(const [width,height] of [[390,844],[900,500],[1024,768]]){await p.setViewportSize({width,height});await p.waitForTimeout(250);ck(width+'x'+height+' bounded',await bounded());ck(width+'x'+height+' navigation',await bottom());if(width<=850||height<=560){await btn('Anlatım').click();ck(width+' transcript tab',await p.locator('.teach').isVisible()&&await p.locator('.visual').isHidden());await btn('3D').click();ck(width+' scene tab',await p.locator('.visual').isVisible()&&await p.locator('.teach').isHidden())}await shot('viewport-'+width+'x'+height)}
});
 await section('enpe',async()=>{ const w=await c.newPage();w.on('pageerror',e=>errors.push(e.message));await w.goto(workshopURL);await w.locator('#voiceChoice option').first().waitFor({state:'attached'});
 ck('Enpe voice workshop correct topic',workshopURL.includes('edu9-tee-4-7')&&(await w.locator('h1').innerText()).includes('Ses Üretim Atölyesi'));
 const options=await w.locator('#voiceChoice option').evaluateAll(ns=>ns.map(n=>n.value));ck('multiple Enpe voices',options.length>1);const first=await w.locator('#voiceChoice').inputValue(),other=options.find(x=>x!==first);await w.locator('#voiceChoice').selectOption(other);ck('voice profile selectable',await w.locator('#voiceChoice').inputValue()===other&&(await w.locator('#st').innerText()).includes('Yeni üretimler'));
 await w.locator('#qualityChoice').selectOption('studio14');await w.locator('#speedChoice').fill('1.15');await w.locator('#speedChoice').dispatchEvent('change');ck('quality and speed settings',await w.locator('#qualityChoice').inputValue()==='studio14'&&(await w.locator('#speedValue').innerText()).includes('1.15'));
 ck('production and import controls retained',await w.locator('#all').isVisible()&&await w.locator('#resumeZip').isVisible()&&await w.locator('#rebuild').isVisible());await w.screenshot({path:path.join(out,'enpe-settings.png')});
},false);
 }catch(e){ck('startup execution',false,String(e))}finally{group='global';ck('zero page errors',errors.length===0,errors);ck('zero HTTP during offline UI test',http.length===0,http);if(b)await b.close();fs.writeFileSync(path.join(out,'fixed-v2-native.json'),JSON.stringify({checks,groups,errors,http,scope:'Actual V2 Windows Edge layout, local WAV, offline Enpe controls; no synthesis, natural listening, physical GPU or release acceptance'},null,2));if(groups.length!==5||groups.some(x=>!x.completed)||checks.some(x=>!x.pass))process.exitCode=1}})();
