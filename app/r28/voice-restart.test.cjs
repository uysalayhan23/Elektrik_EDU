'use strict';
const fs=require('node:fs'),path=require('node:path');
const verify=function voiceRestart(source){
 const assert=(x,m)=>{if(!x)throw Error(m)},results={};
 const stop=source.slice(source.indexOf("function voiceStop()"),source.indexOf("function draw()"));
 const start=source.indexOf("function cue()"),end=source.indexOf("\nD.questions",start);
 assert(start>=0&&end>start&&stop.includes("cancel()"),"source anchors");
 function scenario(kind){
  const nodes=Object.fromEntries(["cue","speak","caption","rate","volume","voiceStatus","voicePause","voiceResume","voiceStop"].map(k=>[k,{textContent:"",value:"0"}]));nodes.rate.value=nodes.volume.value="1";
  let paused=false,queue=[],started=[],calls=[],local=true;
  const synth={get paused(){return paused},getVoices(){return local?[{localService:true,lang:"tr-TR"}]:[{localService:false,lang:"tr-TR"}]},cancel(){calls.push("cancel");queue=[]},pause(){calls.push("pause");paused=true},resume(){calls.push("resume");paused=false;for(const u of queue)if(!started.includes(u))started.push(u)},speak(u){calls.push("speak");queue.push(u);if(!paused)started.push(u)}};
  const D={cues:[["A","Birinci bölüm"],["B","İkinci bölüm"]]};
  const f=new Function("window","$","SpeechSynthesisUtterance","stop","update","D","let u=null;"+stop+source.slice(start,end)+";return {current:()=>u}");
  const ctx=f({speechSynthesis:synth},k=>nodes[k],function(t){this.text=t},()=>{},()=>{},D);
  const click=k=>nodes[k].onclick();
  click("speak");const first=ctx.current(),late=first.onend;
  if(kind==="normal"){assert(started.length===1&&calls.join(",")==="speak","normal start");return true}
  click("voicePause");assert(synth.paused,"pause");
  if(kind==="stop"){click("voiceStop");assert(queue.length===0&&started.length===1&&ctx.current()===null&&paused,"stop must not resume");}
  if(kind==="cue"){nodes.cue.value="1";nodes.cue.onchange();assert(queue.length===0&&started.length===1&&paused,"cue must not autoplay");}
  if(kind==="noVoice"){click("voiceStop");local=false;click("speak");assert(started.length===1&&queue.length===0&&paused&&ctx.current()===null&&nodes.voiceStatus.textContent.includes("Yerel Türkçe ses yok"),"no remote fallback or resume");return true}
  click("speak");const second=ctx.current();late();
  assert(second!==first&&ctx.current()===second,"stale callback");
  assert(!paused&&started.length===2&&started[1]===second&&queue.length===1&&queue[0]===second,"restart remains paused");
  assert(calls.slice(-2).join(",")==="resume,speak","resume before explicit speak");
  if(kind==="cue")assert(second.text==="İkinci bölüm","new cue");
  return true
 }
 for(const k of ["normal","stop","cue","direct","noVoice"]){try{scenario(k);results[k]="PASS"}catch(e){results[k]="FAIL: "+e.message}}
 return results
};
const result=verify(fs.readFileSync(path.join(__dirname,'runtime.js'),'utf8'));console.log(JSON.stringify(result,null,2));if(Object.values(result).some(x=>x!=='PASS'))process.exitCode=1;
