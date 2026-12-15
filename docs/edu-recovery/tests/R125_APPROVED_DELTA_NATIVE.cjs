'use strict';
// Run only on an explicitly authorized Windows/Edge acceptance environment.
// R125_APP must be an exact checkout/copy plus the existing private audio fixture.
// No synthesis, publication, changes to application source, or old suite repetition.
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto'),{pathToFileURL}=require('node:url');
const root=path.resolve(process.env.R125_APP||'.'),out=path.resolve(process.env.R125_EVIDENCE||'r125-approved-evidence');
const M=JSON.parse(fs.readFileSync(path.join(root,'docs/edu-recovery/tests/R125_VOICE_UI_SOURCE_MANIFEST.json'),'utf8'));
const checks=[],errors=[],http=[];let browser,group='identity';
const hash=(b,alg='sha256')=>createHash(alg).update(b).digest('hex');
const blob=b=>hash(Buffer.concat([Buffer.from('blob '+b.length+'\0'),b]),'sha1');
function ck(name,ok,detail){const item={group,name,pass:!!ok,detail};checks.push(item);console.log(JSON.stringify(item));if(!ok)throw Error(name)}
function file(p){return fs.readFileSync(path.join(root,p))}
async function run(){
 fs.mkdirSync(out,{recursive:true});
 const differences=M.files.filter(x=>!fs.existsSync(path.join(root,x.path))||blob(file(x.path))!==x.sha);
 ck('exact owner-approved application source',differences.length===0,{files:M.files.length,differences});
 ck('accepted original audio fixture SHA256',hash(file(M.fixture.path+'/'+M.fixture.wav))===M.fixture.wavSha256&&hash(file(M.fixture.path+'/local-recording.js'))===M.fixture.pointerSha256);
 const {chromium}=require('playwright');browser=await chromium.launch({channel:'msedge',headless:true});
 const url=(p,q='')=>pathToFileURL(path.join(root,p)).href+q;
 const legacy=url('app/measurement/lesson.html','?lesson=energy'),target=url('review/r125/app/measurement/lesson.html','?lesson=energy&narration=rich-v1'),workshop=url('review/r125/app/voice/index.html','?topic=edu9-tee-4-7&narration=rich-v1');
 const journalKey='Elektrik_EDU:guided-engine:v1:edu9-tee-4-7:r125-energy-rich-v1';
 async function section(name,fn){group=name;const ctx=await browser.newContext({offline:true,viewport:{width:1728,height:815}});await ctx.route(/^https?:\/\//,r=>{http.push(r.request().url());return r.abort()});const p=await ctx.newPage();p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push({group,message:e.message}));try{await fn(p)}catch(e){checks.push({group,name:'execution',pass:false,detail:String(e.stack||e)});try{await p.screenshot({path:path.join(out,'failure-'+name+'.png')})}catch{}}finally{await ctx.close()}}
 const phase=p=>p.locator('.stagehead h1').innerText(),next=p=>p.locator('.bottom .primary').click(),btn=(p,t)=>p.getByRole('button',{name:t,exact:true});
 const shot=(p,n)=>p.screenshot({path:path.join(out,n+'.png')});
 async function open(p){await p.goto(legacy);await p.waitForURL(target);await p.locator('.edu-golden-shell').waitFor();if(await phase(p)==='Öğrenme hedefi')await next(p);await p.locator('.edu-rich-narration').waitFor({state:'visible'});}
 async function canvasFit(p,id){const r=await p.locator(id).evaluate(e=>({width:e.clientWidth,height:e.clientHeight,bufferW:e.width,bufferH:e.height}));ck(id+' visible canvas and matching physical buffer aspect',r.width>80&&r.height>80&&Math.abs(r.width/r.height-r.bufferW/r.bufferH)<.025,r);}
 await section('canonical-navigation',async p=>{
  await p.goto(legacy);await p.waitForURL(target);await p.locator('.edu-golden-shell').waitFor();ck('legacy direct path opens owner-approved view',await p.locator('.edu-printed-page').innerText()==='s. 109–112');
  await p.goto(url('app/measurement/lesson.html','?lesson=energy&entry=edu9-tee-u4-app6'));await p.waitForURL(/review\/r125\/app\/measurement\/lesson\.html\?.*narration=rich-v1/);await p.locator('.edu-golden-shell').waitFor();ck('application identity and printed pages preserved',await p.locator('.edu-printed-page').innerText()==='s. 111–112'&&p.url().includes('entry=edu9-tee-u4-app6'));
  await p.goto(url('review/r125/app/measurement/lesson.html','?lesson=amp'));await p.waitForURL(url('app/measurement/lesson.html','?lesson=amp'));ck('other lesson returns to original app',/Ampermetreyle Akım/.test(await p.locator('#title').innerText()));
  await p.goto(url('app/measurement/lesson.html','?lesson=volt&entry=edu9-tee-u4-app3'));ck('mismatched lesson identity rejected',await p.locator('main').isHidden()&&/Seçilen ders bulunamadı/.test(await p.locator('#title').innerText()));
 });
 await section('approved-viewport-and-render',async p=>{
  await open(p);ck('rich teacher and scene visible',await p.locator('.edu-full-transcript').isVisible()&&await p.locator('#scene').isVisible());
  for(const [w,h] of [[1728,815],[1440,900],[1280,720],[1024,600]]){await p.setViewportSize({width:w,height:h});await p.waitForFunction(()=>{const e=document.getElementById('scene');return e.clientHeight>80&&Math.abs(e.width/e.height-e.clientWidth/e.clientHeight)<.025});const r=await p.evaluate(()=>{const r=s=>{const b=document.querySelector(s).getBoundingClientRect();return {top:b.top,bottom:b.bottom,height:b.height}};return {header:r('body>header'),scene:r('#scene'),text:r('.edu-rich-narration .edu-full-transcript'),bottom:r('.bottom'),h:innerHeight,w:innerWidth,docH:document.documentElement.scrollHeight,docW:document.documentElement.scrollWidth}});ck(w+' x '+h+' meaningful working area',r.header.height<=90&&r.scene.height>100&&r.text.height>100&&r.bottom.bottom<=r.h+1&&r.docH<=r.h+1&&r.docW<=r.w+1,r);}
  await p.setViewportSize({width:1728,height:815});await p.waitForFunction(()=>{const e=document.getElementById('scene');return Math.abs(e.width/e.height-e.clientWidth/e.clientHeight)<.025});await canvasFit(p,'#scene');
  const scene=p.locator('#scene'),before=hash(await scene.screenshot()),bb=await scene.boundingBox(),record=await p.evaluate(k=>localStorage.getItem(k),journalKey);
  await p.mouse.move(bb.x+bb.width*.45,bb.y+bb.height*.45);await p.mouse.down();await p.mouse.move(bb.x+bb.width*.63,bb.y+bb.height*.55,{steps:6});await p.mouse.up();const drag=hash(await scene.screenshot());ck('direct camera changes rendered pixels',drag!==before);await p.mouse.wheel(0,-180);await p.waitForTimeout(160);ck('wheel changes rendered pixels',hash(await scene.screenshot())!==drag);await scene.dblclick();ck('camera reset restores pixels without progress mutation',hash(await scene.screenshot())===before&&await p.evaluate(k=>localStorage.getItem(k),journalKey)===record);
  await p.locator('.edu-reference-pane>summary').click();await p.locator('#energyReferenceScene').waitFor({state:'visible'});await p.waitForFunction(()=>{const e=document.getElementById('energyReferenceScene');return e.clientHeight>80&&Math.abs(e.width/e.height-e.clientWidth/e.clientHeight)<.025});await canvasFit(p,'#energyReferenceScene');await canvasFit(p,'#scene');await shot(p,'approved-dual-scene');
  await btn(p,'3D büyüt').click();ck('scene enlarge retains fixed navigation',await p.locator('.teach').isHidden()&&await p.locator('.bottom').isVisible());await btn(p,'3D normal görünüm').click();ck('restore approved split',await p.locator('.teach').isVisible());
 });
 await section('moved-laboratory-controls',async p=>{
  await open(p);const parts=await p.evaluate(()=>EDU_R125_RICH.parts.length);
  for(let i=0;i<parts;i++)await next(p);
  ck('reaches observation through unchanged narration',await phase(p)==='3B gözlem');await btn(p,'Tezgâhı ve sayaç LCD’sini incele').click();await p.locator('#energyReferenceScene').waitFor({state:'visible'});await next(p);
  ck('moved practice controls accessible',await phase(p)==='Adım adım hazırlık'&&await p.locator('.edu-lab-details').evaluate(e=>e.open));
  await next(p);ck('safety gate still blocks',await phase(p)==='Adım adım hazırlık');for(const l of await p.locator('#safety input[type=checkbox]').all())await l.check();await next(p);await btn(p,'Değişmez').click();await btn(p,'Sanal enerjiyi ver').click();await btn(p,'+10 sanal dakika').click();
  const ev=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).events.filter(x=>x.stage==='experiment'),journalKey);ck('actual moved experiment retains 6 W / 10 min calculation',ev.length===1&&ev[0].data.after.minutes===10&&Math.abs(ev[0].data.after.energy-.001)<1e-12,ev);await shot(p,'approved-practice');
 });
 await section('central-audio-and-workshop-return',async p=>{
  await open(p);ck('fixed voice controls in upper toolbar',await p.locator('.edu-panel-bar #eduVoicePlay').isVisible()&&await p.locator('.teach .edu-voice-console').count()===0);await p.locator('#eduVoicePlay').click();await p.waitForFunction(()=>EDU_GUIDED_AUDIO.playbackSnapshot().verified,{},{timeout:20000});const s=await p.evaluate(()=>EDU_GUIDED_AUDIO.playbackSnapshot());ck('original central WAV actually plays from main audio tree',s.audioSha256===M.fixture.wavSha256&&s.verified);ck('visible original transcript only while previous audio plays',await p.locator('.edu-transcript-host').isVisible()&&await p.locator('.edu-rich-narration').isHidden());await p.locator('#eduVoicePlay').click();await p.waitForFunction(()=>EDU_GUIDED_AUDIO.playbackSnapshot().state==='paused');await p.locator('#eduVoicePlay').click();await p.waitForFunction(()=>EDU_GUIDED_AUDIO.playbackSnapshot().verified);await p.locator('#eduVoiceStop').click();await btn(p,'Yeni metne dön').click();ck('rich text restored without mixing audio',await p.locator('.edu-rich-narration').isVisible()&&await p.locator('.edu-transcript-host').isHidden());await p.locator('#eduVoiceSettings').click();ck('single settings dialog contains preserved controls',await p.locator('.edu-voice-dialog').isVisible()&&await p.locator('.edu-voice-dialog #rate').isVisible()&&await p.locator('.edu-voice-dialog #volume').isVisible());await btn(p,'Kapat').click();await shot(p,'approved-voice-console');
  await p.goto(workshop);await p.locator('#richVoiceWorkshop').waitFor({state:'visible'});ck('existing Enpe workshop and return preserved',await p.locator('#richVoiceWorkshop select').nth(2).locator('option').count()===47);await p.locator('#lessonReturn').click();await p.waitForURL(target);await p.locator('.edu-golden-shell').waitFor();
 });
 group='global';ck('offline and page error boundary',http.length===0&&errors.length===0,{http,errors});
}
(async()=>{try{await run()}catch(e){checks.push({group,name:'execution',pass:false,detail:String(e.stack||e)})}finally{await browser?.close();fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'approved-delta-native.json'),JSON.stringify({checks,errors,http,scope:'Windows Edge targeted delta only; no new speech, no physical GPU or final Q1–Q4 approval'},null,2));if(checks.some(x=>!x.pass)||!checks.some(x=>x.group==='global'&&x.pass))process.exitCode=1}})();
