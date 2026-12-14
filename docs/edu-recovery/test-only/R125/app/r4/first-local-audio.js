'use strict';
(function(){
function createFor(context){
const TOPIC=context?.topicId||'edu9-tee-1-1-1',ID=new RegExp('^'+TOPIC.replace(/^edu[0-9]+-/,'')+'-[0-9]+-[0-9]+$'),RATE=24000,LIMIT=96*1024*1024;
function fail(m){throw Error(m)}
const table=Uint32Array.from({length:256},(_,i)=>{for(let k=0;k<8;k++)i=(i>>>1)^((i&1)?0xedb88320:0);return i>>>0});
function crc32(b){let c=0xffffffff;for(const x of b)c=(c>>>8)^table[(c^x)&255];return(c^0xffffffff)>>>0}
function readZip(bytes,parts,partial=false){
 if(!(bytes instanceof Uint8Array)||bytes.length<22||bytes.length>LIMIT)fail('ZIP boyutu geçersiz.');
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true),end=bytes.length-22;
 if(u32(end)!==0x06054b50||u16(end+4)||u16(end+6)||u16(end+20))fail('Atölyenin özgün ZIP dosyası gerekli.');
 const count=u16(end+10),size=u32(end+12),start=u32(end+16);
 if((partial?count<2||count>501:count!==parts.length+1)||u16(end+8)!==count||start+size!==end)fail('Paket eksik veya bozuk. Önce tüm güncel paragrafları üret.');
 const expected=new Set(['intake.json',...parts.map(p=>p.id+'.wav')]),files=new Map(),spans=[];
 const ascii=(a,b)=>String.fromCharCode(...bytes.subarray(a,b));
 for(let i=start,k=0;k<count;k++){
  if(i+46>end||u32(i)!==0x02014b50||u16(i+8)||u16(i+10)||u16(i+34))fail('Desteklenmeyen ZIP girdisi.');
  const crc=u32(i+16),n=u32(i+20),nn=u16(i+28),extra=u16(i+30),comment=u16(i+32),off=u32(i+42),next=i+46+nn+extra+comment;
  if(!nn||nn>100||next>end||n!==u32(i+24)||off+30>start)fail('ZIP sınırı geçersiz.');
  const name=ascii(i+46,i+46+nn);
  if(!(expected.has(name)||partial&&name.endsWith('.wav')&&ID.test(name.slice(0,-4)))||files.has(name)||u32(off)!==0x04034b50||u16(off+6)||u16(off+8)||u32(off+14)!==crc||u32(off+18)!==n||u32(off+22)!==n||u16(off+26)!==nn)fail('ZIP adı veya başlığı geçersiz.');
  const data=off+30+nn+u16(off+28);
  if(data+n>start||ascii(off+30,off+30+nn)!==name||!n)fail('ZIP dosya sınırı geçersiz.');
  if(name==='intake.json'?n>200000:n>120*RATE*2+4096)fail('ZIP girdi boyutu aşırı.');
  const b=bytes.subarray(data,data+n);if(crc32(b)!==crc)fail('ZIP CRC hatası: '+name);
  files.set(name,b);spans.push([off,data+n]);i=next;if(k===count-1&&i!==end)fail('ZIP dizin uzunluğu geçersiz.');
 }
 spans.sort((a,b)=>a[0]-b[0]);let last=0;for(const s of spans){if(s[0]!==last)fail('ZIP girdileri çakışıyor veya eksik.');last=s[1]}if(last!==start)fail('ZIP yerel boyut hatası.');
 return files;
}
function wav(b){
 if(b.length<44)fail('WAV eksik.');
 const v=new DataView(b.buffer,b.byteOffset,b.byteLength),tag=i=>String.fromCharCode(...b.subarray(i,i+4));
 if(tag(0)!=='RIFF'||tag(8)!=='WAVE'||v.getUint32(4,true)+8!==b.length)fail('WAV RIFF başlığı bozuk.');
 let fmt=false,pcm=null;
 for(let i=12;i<b.length;){if(i+8>b.length)fail('WAV başlığı eksik.');const n=v.getUint32(i+4,true),e=i+8+n;if(e+(n&1)>b.length)fail('WAV verisi eksik.');
  if(tag(i)==='fmt '){if(fmt||n<16||v.getUint16(i+8,true)!==1||v.getUint16(i+10,true)!==1||v.getUint32(i+12,true)!==RATE||v.getUint32(i+16,true)!==RATE*2||v.getUint16(i+20,true)!==2||v.getUint16(i+22,true)!==16)fail('24 kHz mono PCM16 WAV gerekli.');fmt=true}
  if(tag(i)==='data'){if(pcm||!n||n%2)fail('WAV veri alanı bozuk.');pcm=b.subarray(i+8,e)}i=e+(n&1);
 }
 if(!fmt||!pcm)fail('WAV veri alanı yok.');
 const pv=new DataView(pcm.buffer,pcm.byteOffset,pcm.byteLength),frames=pcm.length/2;let peak=0,first=-1,last=-1;
 for(let i=0;i<frames;i++){const n=Math.abs(pv.getInt16(i*2,true));peak=Math.max(n,peak);if(n>=128){if(first<0)first=i;last=i}}
 if(peak<256||peak>=32767||first<RATE*.12||frames-1-last<RATE*.18||frames<RATE||frames>RATE*120)fail('Sessiz, kırpılmış veya başlangıç/bitiş payı yetersiz WAV.');
 return {pcm,frames};
}
function validateClip(bytes,text,duration){const w=wav(bytes),sec=w.frames/RATE,words=text.trim().split(/\s+/).length;if(!Number.isFinite(duration)||Math.abs(duration-sec)>.005||sec<words/4.5||sec>Math.max(12,words/.7))fail('Paragraf süresi metinle uyuşmuyor.');return w}
function makeWav(chunks){const n=chunks.reduce((a,c)=>a+c.length,0),b=new Uint8Array(44+n),v=new DataView(b.buffer),tag=(i,s)=>{for(let j=0;j<s.length;j++)b[i+j]=s.charCodeAt(j)};
 tag(0,'RIFF');v.setUint32(4,n+36,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,RATE,true);v.setUint32(28,RATE*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,n,true);let i=44;for(const c of chunks){b.set(c,i);i+=c.length}return b}
async function hash(b){if(!globalThis.crypto?.subtle)fail('Tarayıcı SHA-256 doğrulamasına izin vermiyor.');return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('')}
async function prepare(bytes,parts,digest=hash,decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b)){
 const f=readZip(bytes,parts),m=JSON.parse(decode(f.get('intake.json')));
 if(![1,2].includes(m.schema)||m.status!=='UNVERIFIED_INTAKE'||m.topicId!==TOPIC||m.model!=='Enpeai/enpe-ai-tts'||m.sampleRate!==RATE||m.expected!==parts.length||m.received!==parts.length||!Array.isArray(m.clips)||m.clips.length!==parts.length)fail('Paket ders veya üretim ayarlarıyla eşleşmiyor.');
 const legacy=m.schema===1?window.EDU_VOICE_PROFILES.fromIntake(m):null,profiles=new Map();
 let frames=RATE*.75;const chunks=[new Uint8Array(frames*2)],cues=[];
 for(let i=0;i<parts.length;i++){
  const p=parts[i],r=m.clips[i],b=f.get(p.id+'.wav');
  if(!r||r.id!==p.id||r.text!==p.text||r.lesson!==p.lesson||r.chunk!==p.chunk||r.bytes!==b.length||!(/^[a-f0-9]{64}$/).test(r.sha256)||await digest(b)!==r.sha256)fail('Paragraf veya SHA-256 uyuşmuyor: '+p.id);
  const profile=legacy||window.EDU_VOICE_PROFILES.fromIntake(r.profile||{});profiles.set([profile.voiceKey,profile.modelPath,profile.steps,profile.cfgScale,profile.speed,profile.speakerId].join(':'),profile);
  const w=wav(b),sec=w.frames/RATE,words=p.text.trim().split(/\s+/).length;
  if(!Number.isFinite(r.duration)||Math.abs(r.duration-sec)>.005||sec<words/4.5||sec>Math.max(12,words/.7))fail('Paragraf süresi uyuşmuyor: '+p.id);
  const start=frames/RATE;chunks.push(w.pcm);frames+=w.frames;cues.push({id:p.id,text:p.text,lesson:p.lesson,chunk:p.chunk,start,end:frames/RATE,profile,clipSha256:r.sha256});
  const pause=Math.round(RATE*Math.max(650,Number(p.pause)||0)/1000);chunks.push(new Uint8Array(pause*2));frames+=pause;
 }
 const audio=makeWav(chunks),single=profiles.size===1?[...profiles.values()][0]:null;
 return {audio,manifest:{schema:1,status:'LOCAL_PREVIEW',topicId:TOPIC,asset:{path:'audio/first-professor.wav',sha256:await digest(audio),bytes:audio.length,duration:frames/RATE,voiceId:single?'Enpe '+single.voice+' ('+single.speakerId+')':'Enpe · karma anlatıcılar ('+new Set([...profiles.values()].map(p=>p.voiceKey)).size+' ses)',...(single?{profile:single}:{})},cues}};
}
async function recover(bytes,parts,digest=hash,decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b)){
 const f=readZip(bytes,parts,true);if(!f.has('intake.json'))fail('Paket manifesti yok.');const m=JSON.parse(decode(f.get('intake.json')));
 if(![1,2].includes(m.schema)||m.status!=='UNVERIFIED_INTAKE'||m.topicId!==TOPIC||m.model!=='Enpeai/enpe-ai-tts'||m.sampleRate!==RATE||!Number.isInteger(m.expected)||m.expected<1||m.expected>500||!Number.isInteger(m.received)||m.received<1||m.received>m.expected||!Array.isArray(m.clips)||m.clips.length!==m.received||f.size!==m.received+1)fail('Yedek paket tanınmıyor.');
 const legacy=m.schema===1?window.EDU_VOICE_PROFILES.fromIntake(m):null,byId=new Map(parts.map(p=>[p.id,p])),result=new Map(),seen=new Set();let stale=0;
 for(const r of m.clips){
  if(!r||typeof r.id!=='string'||!ID.test(r.id)||seen.has(r.id)||typeof r.text!=='string'||!r.text.trim()||r.text.length>12000)fail('Yedek paragraf kimliği geçersiz.');seen.add(r.id);
  const b=f.get(r.id+'.wav');if(!b||r.bytes!==b.length||!(/^[a-f0-9]{64}$/).test(r.sha256)||await digest(b)!==r.sha256)fail('Yedek kayıt SHA-256 uyuşmuyor: '+r.id);
  const profile=legacy||window.EDU_VOICE_PROFILES.fromIntake(r.profile||{}),w=wav(b),duration=w.frames/RATE,words=r.text.trim().split(/\s+/).length;
  if(!Number.isFinite(r.duration)||Math.abs(r.duration-duration)>.005||duration<words/4.5||duration>Math.max(12,words/.7))fail('Yedek kayıt süresi uyuşmuyor: '+r.id);
  const part=byId.get(r.id);if(!part||part.text!==r.text){stale++;continue}
  result.set(r.id,{text:part.text,bytes:b.slice(),duration,sha256:r.sha256,profile,sentenceCount:Number.isSafeInteger(r.sentenceCount)?r.sentenceCount:null});
 }
 return {records:result,stale};
}
function openDb(){return new Promise((resolve,reject)=>{let req,settled=false;const end=(err,db)=>{if(settled){db?.close();return}settled=true;clearTimeout(timer);err?reject(err):resolve(db)};const timer=setTimeout(()=>end(Error('Yerel depolama zaman aşımı.')),3500);try{req=indexedDB.open('ElektrikEDU.firstAudio.v1',1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('packs'))req.result.createObjectStore('packs')};req.onsuccess=()=>end(null,req.result);req.onerror=()=>end(req.error);req.onblocked=()=>end(Error('Yerel depolama engellendi.'))}catch(e){end(e)}})}
async function dbOp(mode,op){const db=await openDb();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('packs',mode),req=op(tx.objectStore('packs'));tx.oncomplete=()=>resolve(req.result);tx.onerror=()=>reject(tx.error||req.error||Error('Yerel depolama hatası.'));tx.onabort=()=>reject(tx.error||Error('Yerel işlem kesildi.'));})}finally{db.close()}}
return {prepare,recover,readZip,wav,validateClip,makeWav,crc32,load:()=>dbOp('readonly',s=>s.get(TOPIC)),save:blob=>dbOp('readwrite',s=>s.put(blob,TOPIC)),clear:()=>dbOp('readwrite',s=>s.delete(TOPIC)),loadDraft:()=>dbOp('readonly',s=>s.get(TOPIC+':batchDraft')),saveDraft:blob=>dbOp('readwrite',s=>s.put(blob,TOPIC+':batchDraft')),clearDraft:()=>dbOp('readwrite',s=>s.delete(TOPIC+':batchDraft'))};}
window.EDU_LOCAL_AUDIO={...createFor(window.EDU_AUDIO_CONTEXT),createFor};
})();