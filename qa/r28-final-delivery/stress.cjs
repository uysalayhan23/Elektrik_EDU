'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto'),{pathToFileURL}=require('node:url'),{chromium}=require('playwright-core');
const out=path.join(__dirname,'evidence'),root=path.join(process.env.RUNNER_TEMP,'Elektrik EDU R28');
const report={base:'139d1a9bb98367a0721c2db6198309d932138f77',head:process.env.GITHUB_SHA,run:process.env.GITHUB_RUN_ID,platform:process.platform,cycles:[],errors:[],network:[],limitations:['Software/physical renderer as reported, not assumed hardware. Measured actual DOM motion update intervals, not GPU FPS. Three full 9 mm forward/reverse cycles; not indefinite stress or human listening. No previous 10 group tests repeated.']};
let browser,page,context;
const stats=a=>{const b=[...a].sort((x,y)=>x-y);return {count:b.length,medianMs:b[Math.floor(b.length*.5)]??null,p95Ms:b[Math.min(b.length-1,Math.floor(b.length*.95))]??null,maxMs:b[b.length-1]??null}};
async function val(){return page.locator('#measure').innerText()}
async function wait(fn,arg){await page.waitForFunction(fn,arg,{timeout:120000})}
async function motion(id,end){
 await page.evaluate(()=>{window.__r28samples=[];const n=document.getElementById('measure');window.__r28obs=new MutationObserver(()=>{const m=n.textContent.match(/([\d.]+) tur/);if(m){const v=Number(m[1]),a=window.__r28samples;if(!a.length||a[a.length-1].turns!==v)a.push({t:performance.now(),turns:v})}});window.__r28obs.observe(n,{childList:true,subtree:true,characterData:true})});
 const started=Date.now();await page.locator('#'+id).click();
 await wait(x=>{const s=document.getElementById('measure').textContent,m=s.match(/([\d.]+) tur/);return m&&Math.abs(Number(m[1])-x)<.0005&&document.getElementById('pause').disabled},end);
 const ms=Date.now()-started;const samples=await page.evaluate(()=>{window.__r28obs.disconnect();return window.__r28samples});
 assert.ok(samples.length>20,'insufficient distinct observed motion states');
 assert.ok(samples.slice(1).every((x,i)=>id==='run'?x.turns>=samples[i].turns:x.turns<=samples[i].turns),'nonmonotonic observed motion');
 return {elapsedMs:ms,observedUpdates:samples.length,intervals:stats(samples.slice(1).map((x,i)=>x.t-samples[i].t)),first:samples[0],last:samples.at(-1)};
}
(async()=>{try{
 assert.equal(process.platform,'win32');browser=await chromium.launch({channel:'msedge',headless:true});report.browser=browser.version();
 context=await browser.newContext({viewport:{width:1280,height:900},deviceScaleFactor:1,offline:true});await context.route(/^https?:\/\//,r=>{report.network.push(r.request().url());return r.abort()});
 page=await context.newPage();page.on('pageerror',e=>report.errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text())});page.on('requestfailed',r=>report.errors.push(r.url()+': '+JSON.stringify(r.failure())));
 await page.goto(pathToFileURL(path.join(root,'app/r28/lesson.html')).href,{waitUntil:'load',timeout:60000});await wait(()=>document.querySelectorAll('#flags input').length===6);
 const gl=await page.locator('#scene').evaluate(c=>{const g=c.getContext('webgl');if(!g)return null;const e=g.getExtension('WEBGL_debug_renderer_info');return {renderer:e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER),version:g.getParameter(g.VERSION),lost:g.isContextLost(),error:g.getError()}});assert.ok(gl&&!gl.lost&&!gl.error);report.gl=gl;
 const flags=page.locator('#flags input'),controls=page.locator('#controls select');for(let i=0;i<6;i++)await flags.nth(i).check();
 const cdp=await context.newCDPSession(page);await cdp.send('Performance.enable');report.metricsBefore=(await cdp.send('Performance.getMetrics')).metrics.filter(x=>['JSHeapUsedSize','JSHeapTotalSize','Nodes','Documents'].includes(x.name));
 const begin=Date.now();
 for(const pitch of [1,1.5,2]){
   await controls.nth(4).selectOption(String(pitch));await controls.nth(5).selectOption('9');const f=await motion('run',9/pitch);assert.match(await val(),/ilerleme 9\.000 mm/);
   const r=await motion('reverse',0);assert.match(await val(),/ilerleme 0\.000 mm/);
   report.cycles.push({pitch,target:9,forward:f,reverse:r,final:await val()});console.log('EDU_R28_CYCLE '+JSON.stringify(report.cycles.at(-1)));
 }
 report.totalElapsedMs=Date.now()-begin;assert.ok(report.totalElapsedMs>=60000,'stress duration below 60s');
 report.metricsAfter=(await cdp.send('Performance.getMetrics')).metrics.filter(x=>['JSHeapUsedSize','JSHeapTotalSize','Nodes','Documents'].includes(x.name));
 await page.locator('#scene').screenshot({path:path.join(out,'stress-final.png')});report.screenshotSHA256=crypto.createHash('sha256').update(fs.readFileSync(path.join(out,'stress-final.png'))).digest('hex');
 report.finalGL=await page.locator('#scene').evaluate(c=>{const g=c.getContext('webgl');return {lost:g.isContextLost(),error:g.getError()}});assert.ok(!report.finalGL.lost&&!report.finalGL.error);assert.deepEqual(report.errors,[]);assert.deepEqual(report.network,[]);report.status='PASS';
}catch(e){report.status='FAIL';report.failure=String(e.stack||e)}finally{if(browser)await browser.close().catch(()=>{});fs.writeFileSync(path.join(out,'stress.json'),JSON.stringify(report,null,2)+'\n');console.log('EDU_R28_STRESS_RESULT '+JSON.stringify(report));if(report.status!=='PASS')process.exitCode=1}})();
