'use strict';
(function(){
function voices(list){return Array.from(list||[]).filter(v=>v.localService===true&&/^tr(?:[-_]TR)?$/i.test(v.lang||'')).sort((a,b)=>score(b)-score(a)||a.name.localeCompare(b.name,'tr'))}
function tolga(list){return voices(list).find(v=>/\bTolga\b/i.test(v.name||'')||/\bTolga\b/i.test(v.voiceURI||''))||null}
function score(v){return (/natural|neural|premium|enhanced|doğal/i.test(v.name+' '+v.voiceURI)?100:0)+(v.default?4:0)}
function sentences(text){return (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[text]).map(s=>s.trim()).filter(Boolean)}
function paragraphs(text){const out=[];let p='';for(const s of sentences(text)){if(p&&p.length+s.length>300){out.push(p);p=''}p+=(p?' ':'')+s}if(p)out.push(p);return out}
function create({synth,Utterance,schedule,unschedule,now,onStatus,onPart,onDone,onState,onBoundary=()=>{},onQuiet=()=>{}}){
 let list=[],at=0,attempt=0,epoch=0,active=null,timer=null,watch=null,state='idle',prefs=null,started=0,pausedAt=0,pausedTotal=0,seenBoundary=0;
 const clear=()=>{if(timer!==null)unschedule(timer);if(watch!==null)unschedule(watch);timer=watch=null};
 const change=(s)=>{state=s;onState(s)};
 function cancel(){epoch++;clear();onQuiet();const had=!!active||synth.speaking===true||synth.pending===true;active=null;if(had)try{synth.cancel()}catch{}}
 function stop(){cancel();change('idle')}
 function fail(reason){cancel();change('interrupted');onStatus('Ses kesildi: '+reason+'. '+(at+1)+' / '+list.length+' anlatım parçasından devam edebilirsin.')}
 function retry(reason){cancel();if(attempt>=1){fail(reason);return}attempt++;change('playing');onStatus('Ses kesintisi algılandı; aynı anlatım parçası yeniden okunuyor.');const e=epoch;timer=schedule(()=>{timer=null;if(e===epoch&&state==='playing')play()},350)}
 function arm(e,ms){if(watch!==null)unschedule(watch);watch=schedule(()=>{watch=null;if(e===epoch&&state==='playing')retry('ses motoru yanıt vermedi')},ms)}
 function play(){
 if(at>=list.length){clear();active=null;change('idle');onDone();return}
 if(state!=='playing')return;
 const e=++epoch,p=list[at],u=new Utterance(p.text);active=u;u.voice=prefs.voice;u.lang='tr-TR';u.rate=Math.max(.5,Math.min(2,prefs.rate*(p.delivery?.rate??1)));u.pitch=Math.max(.8,Math.min(1.2,prefs.pitch*(p.delivery?.pitch??1)));u.volume=prefs.volume;started=0;pausedTotal=0;seenBoundary=0;
 onStatus((at+1)+' / '+list.length+' anlatım parçası · '+prefs.voice.name);
 arm(e,12000);
 const valid=()=>e===epoch&&active===u;
 u.onstart=()=>{if(!valid())return;started=now();onPart(p,at,list.length);arm(e,Math.max(18000,p.text.length*260/prefs.rate+8000))};
 u.onboundary=v=>{if(valid()&&state==='playing'&&Number.isFinite(v.charIndex)){seenBoundary=Math.max(seenBoundary,v.charIndex);onBoundary(p,v)}};
 u.onend=v=>{if(!valid())return;clear();const elapsed=Number(v?.elapsedTime)>0?Number(v.elapsedTime)*1000:(started?now()-started-pausedTotal:0),words=p.text.match(/\S+/g)||[],lastStart=p.text.lastIndexOf(words.at(-1)||''),pos=Number(v?.charIndex)||0;
 // Some engines report the final word start, or no index at all. Only explicit earlier indices and implausibly short duration are considered suspect.
 if((pos>0&&pos<lastStart&&pos<p.text.length-3)||(elapsed>0&&words.length>=8&&elapsed<words.length*65/prefs.rate)){retry('anlatım parçası tamamlanmadan sonlandı');return}
 active=null;onQuiet();attempt=0;at++;onStatus(at+' / '+list.length+' anlatım parçası tamamlandı');const e2=++epoch;timer=schedule(()=>{timer=null;if(e2===epoch&&state==='playing')play()},Number.isFinite(p.pause)?p.pause:420)};
 u.onerror=v=>{if(valid())retry(v?.error||'ses hatası')};
 try{synth.speak(u)}catch{retry('başlatma hatası')}
 }
 function start(parts,p){cancel();list=parts.slice();at=0;attempt=0;prefs=p;change('playing');onStatus('Anlatıcı hazırlanıyor…');const e=epoch;timer=schedule(()=>{timer=null;if(e===epoch&&state==='playing')play()},650)}
 function pause(){if(state!=='playing')return;clear();pausedAt=now();change('paused');if(active)try{synth.pause()}catch{fail('duraklatılamadı')}}
 function resume(){if(state==='interrupted'){attempt=0;change('playing');play();return}if(state!=='paused')return;change('playing');if(active){pausedTotal+=now()-pausedAt;try{synth.resume();arm(epoch,Math.max(20000,list[at].text.length*260/prefs.rate+8000))}catch{fail('sürdürülemedi')}}else play()}
 return {start,stop,pause,resume,get state(){return state},get position(){return at},get total(){return list.length}};
}
window.EDU_FIRST_VOICE={voices,tolga,sentences,paragraphs,create};
})();