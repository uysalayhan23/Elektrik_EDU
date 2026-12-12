'use strict';
(function(){
function validateIntervals(c){if(c.speech===undefined)return true;if(!Array.isArray(c.speech)||!c.speech.length)return false;let last=c.start,offset=-1;for(const s of c.speech){if(!Number.isFinite(s.start)||!Number.isFinite(s.end)||s.start<last||s.end<=s.start||s.end>c.end||!Number.isInteger(s.charIndex)||s.charIndex<=offset||s.charIndex>=c.text.length)return false;last=s.end;offset=s.charIndex}return c.speech[0].charIndex===0}
function validateStructure(m,parts,topic=window.EDU_AUDIO_CONTEXT?.topicId||'edu9-tee-1-1-1'){
 if(!m||m.schema!==1||m.topicId!==topic||!parts.length)return false;
 const a=m.asset;if(!a||typeof a.voiceId!=='string'||!a.voiceId.trim()||!/^audio\/[a-zA-Z0-9_-]+\.(mp3|wav|ogg)$/.test(a.path)||!(/^[a-f0-9]{64}$/).test(a.sha256)||!Number.isSafeInteger(a.bytes)||a.bytes<=0||!Number.isFinite(a.duration)||a.duration<=0)return false;
 if(!Array.isArray(m.cues)||m.cues.length!==parts.length)return false;
 let last=0;for(let i=0;i<parts.length;i++){let c=m.cues[i],p=parts[i];if(c.id!==p.id||c.text!==p.text||c.lesson!==p.lesson||c.chunk!==p.chunk||!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<last||c.end<=c.start||c.end>a.duration||!validateIntervals(c))return false;last=c.end}
 return m.cues[0].start>=.65&&a.duration-last>=.25;
}
function validate(m,parts){const r=m?.rights;return !!(m?.status==='READY'&&r?.redistributionApproved===true&&typeof r.license==='string'&&r.license.trim()&&typeof r.source==='string'&&r.source.trim()&&validateStructure(m,parts))}
function validateLocal(m,parts,topic){return m?.status==='LOCAL_PREVIEW'&&validateStructure(m,parts,topic)}
function create({media,manifest,mediaSource=manifest.asset.path,schedule,unschedule,onState,onStatus,onPart,onDone,onBoundary=()=>{},onQuiet=()=>{},onSpeaking=()=>{}}){
 let epoch=0,state='idle',parts=[],first=-1,last=-1,active=-1,timer=null,from=0,to=0,desiredRate=1,desiredVolume=1,handlers=null,ready=false,speaking=false,boundary=-1;
 function quiet(){if(speaking){speaking=false;onQuiet()}boundary=-1}
 function set(s){state=s;if(s!=='playing')quiet();onState(s)}
 function clear(){if(timer!==null)unschedule(timer);timer=null}
 function unbind(){if(handlers){for(const [name,fn] of Object.entries(handlers))media.removeEventListener(name,fn);handlers=null}}
 function stop(){epoch++;clear();unbind();media.pause();ready=false;set('idle')}
 function fail(s){epoch++;clear();unbind();media.pause();ready=false;set('interrupted');onStatus(s+' Kaldığı anlatım parçasından sürdürebilir veya metinle ilerleyebilirsin.')}
 function finish(){epoch++;clear();unbind();media.pause();set('idle');ready=false;onDone()}
 function locate(t){let found=first-1;for(let i=first;i<=last;i++){if(t>=manifest.cues[i].start)found=i;else break}return found}
 function update(){if(state!=='playing')return;let t=media.currentTime;if(!Number.isFinite(t))return;if(t>=to-.015){if(active!==last)fail('Ses kaydı bütün anlatım işaretlerinden geçmedi.');else finish();return}let i=locate(t);if(i>=first&&i!==active){if(i>active+1){fail('Ses zaman çizgisi bir anlatım bölümünü atladı.');return}quiet();active=i;onPart(parts[i-first],i-first,parts.length);onStatus((i-first+1)+' / '+parts.length+' anlatım parçası · kayıtlı ses')}if(active<first)return;const c=manifest.cues[active],p=parts[active-first];if(t<c.start||t>=c.end){quiet();return}if(!c.speech){quiet();return}const s=c.speech.find(x=>t>=x.start&&t<x.end);if(!s){quiet();return}if(!speaking){speaking=true;onSpeaking(p)}if(boundary!==s.charIndex){boundary=s.charIndex;onBoundary(p,{charIndex:boundary})}}
 function watchdog(e,ms){clear();timer=schedule(()=>{timer=null;if(e===epoch&&state==='playing')fail('Ses dosyası zamanında açılamadı.')},ms)}
 function begin(e){
 if(e!==epoch||state!=='playing'||ready)return;const duration=Number(media.duration);
 if(!Number.isFinite(duration)||Math.abs(duration-manifest.asset.duration)>.35){fail('Ses dosyasının süresi kayıtla uyuşmuyor.');return}
 ready=true;media.playbackRate=desiredRate;media.volume=desiredVolume;
 try{media.currentTime=from;const p=media.play();if(p&&typeof p.catch==='function')p.catch(()=>{if(e===epoch)fail('Kayıt başlatılamadı.')})}catch{fail('Kayıt başlatılamadı.')}
 }
 function start(list,prefs){
 stop();parts=list.slice();if(!parts.length){onDone();return}
 first=manifest.cues.findIndex(c=>c.id===parts[0].id);last=first+parts.length-1;if(first<0||last>=manifest.cues.length||parts.some((p,i)=>p.id!==manifest.cues[first+i].id||p.text!==manifest.cues[first+i].text)){fail('Ses ve ders metni eşleşmiyor.');return}
 desiredRate=prefs.rate;desiredVolume=prefs.volume;active=first-1;from=first===0?0:Math.max(manifest.cues[first-1].end,manifest.cues[first].start-.65);to=last===manifest.cues.length-1?manifest.asset.duration:manifest.cues[last].end;
 const e=++epoch;set('playing');onStatus('Kayıtlı öğretmen sesi hazırlanıyor…');
 handlers={loadedmetadata:()=>begin(e),playing:()=>{if(e!==epoch)return;clear();update()},timeupdate:()=>{if(e===epoch)update()},ended:()=>{if(e!==epoch)return;if(media.currentTime<to-.05||active!==last)fail('Kayıt beklenenden erken bitti.');else finish()},error:()=>{if(e===epoch)fail('Yerel ses dosyası okunamadı.')},waiting:()=>{if(e===epoch&&state==='playing')watchdog(e,10000)},stalled:()=>{if(e===epoch&&state==='playing')watchdog(e,10000)}};
 for(const [name,fn] of Object.entries(handlers))media.addEventListener(name,fn);
 watchdog(e,12000);
 try{media.src=mediaSource;media.load();if(media.readyState>=1)begin(e)}catch{fail('Yerel kayıt yüklenemedi.')}
 }
 function pause(){if(state!=='playing')return;clear();media.pause();set('paused')}
 function resume(){if(state==='interrupted'){start(parts.slice(Math.max(0,active-first)),{rate:desiredRate,volume:desiredVolume});return}if(state!=='paused')return;set('playing');const e=epoch;if(!ready){watchdog(e,12000);if(media.readyState>=1)begin(e);return}watchdog(e,10000);try{const p=media.play();if(p&&typeof p.catch==='function')p.catch(()=>{if(e===epoch)fail('Kayıt sürdürülemedi.')})}catch{fail('Kayıt sürdürülemedi.')}}
 return {start,stop,pause,resume,get state(){return state}};
}
window.EDU_RECORDED_VOICE={validate,validateLocal,create};
})();