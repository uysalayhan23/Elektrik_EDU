'use strict';
// Internal release utility. Does not generate speech. No network or external dependencies.
// node assemble.cjs <input-directory> <new-staging-directory>
// Input: review.json + one untrimmed mono PCM16/24000 Hz WAV per canonical paragraph.
// Output: staging only; no changes to the running app or Git. Review actual audio before publication.
const RATE=24000;
function parseWav(bytes){
 if(!(bytes instanceof Uint8Array)||bytes.length<44)throw Error('WAV missing or too short');
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),tag=i=>String.fromCharCode(...bytes.subarray(i,i+4));
 if(tag(0)!=='RIFF'||tag(8)!=='WAVE'||v.getUint32(4,true)+8!==bytes.length)throw Error('Invalid RIFF length or format');
 let fmt=false,data=null;
 for(let i=12;i<bytes.length;){
  if(i+8>bytes.length)throw Error('Truncated chunk');
  const n=v.getUint32(i+4,true),end=i+8+n;if(end+(n&1)>bytes.length)throw Error('Truncated chunk payload');
  if(tag(i)==='fmt '){
   if(fmt||n<16||v.getUint16(i+8,true)!==1||v.getUint16(i+10,true)!==1||v.getUint32(i+12,true)!==RATE||v.getUint32(i+16,true)!==RATE*2||v.getUint16(i+20,true)!==2||v.getUint16(i+22,true)!==16)throw Error('Expected mono PCM16 24000 Hz');
   fmt=true;
  }else if(tag(i)==='data'){
   if(data||n%2!==0||!n)throw Error('Invalid data chunk');
   data=bytes.subarray(i+8,end);
  }
  i=end+(n&1);
 }
 if(!fmt||!data)throw Error('Missing WAV format or data');
 const dv=new DataView(data.buffer,data.byteOffset,data.byteLength);let peak=0,first=-1,last=-1;
 for(let i=0;i<data.length;i+=2){const x=Math.abs(dv.getInt16(i,true));peak=Math.max(peak,x);if(x>=128){if(first<0)first=i/2;last=i/2}}
 const frames=data.length/2;
 if(peak>=32767||peak<256||first<0)throw Error('Silent or full-scale clipped input');
 if(first<RATE*.12||frames-1-last<RATE*.18)throw Error('Preserve at least 120 ms leading and 180 ms trailing low-level audio');
 if(frames<RATE||frames>RATE*120)throw Error('Unexpected paragraph duration');
 return {data,frames,peak,first,last};
}
function makeWav(chunks){
 const n=chunks.reduce((a,c)=>a+c.length,0);if(n%2||n>0xffffffff-36)throw Error('Invalid output length');
 const b=new Uint8Array(44+n),v=new DataView(b.buffer),tag=(i,s)=>{for(let j=0;j<4;j++)b[i+j]=s.charCodeAt(j)};
 tag(0,'RIFF');v.setUint32(4,36+n,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,RATE,true);v.setUint32(28,RATE*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,n,true);
 let i=44;for(const c of chunks){b.set(c,i);i+=c.length}return b;
}
function assemble(canonical,review,read,hash){
 if(!Array.isArray(canonical)||canonical.length!==26)throw Error('Expected current 26 canonical paragraphs');
 if(!review||review.topicId!=='edu9-tee-1-1-1'||!review.rights||review.rights.redistributionApproved!==true||!['license','source'].every(k=>typeof review.rights[k]==='string'&&review.rights[k].trim())||typeof review.voiceId!=='string'||!review.voiceId.trim()||typeof review.reviewer!=='string'||!review.reviewer.trim()||typeof review.reviewDate!=='string'||!review.reviewDate.trim())throw Error('Document voice identity, reviewer and public redistribution rights');
 if(!Array.isArray(review.clips)||review.clips.length!==canonical.length)throw Error('All paragraphs require real listening review');
 const chunks=[new Uint8Array(RATE*2*.75)],cues=[];let frames=RATE*.75;
 for(let i=0;i<canonical.length;i++){
  const p=canonical[i],r=review.clips[i];
  if(!r||r.id!==p.id||r.text!==p.text||!/^tee-1-1-1-\d+-\d+$/.test(p.id)||r.listenApproved!==true||!r.naturalTurkish||r.completeWords!==true||r.correctPronunciation!==true||r.naturalProsody!==true||!(/^[a-f0-9]{64}$/).test(r.sha256))throw Error('Missing or mismatched listening review: '+p.id);
  const bytes=read(p.id+'.wav');if(hash(bytes)!==r.sha256)throw Error('Input hash mismatch: '+p.id);
  const w=parseWav(bytes),start=frames/RATE;
  const seconds=w.frames/RATE,words=p.text.trim().split(/\s+/).length;
  if(seconds<words/4.5||seconds>Math.max(12,words/0.7))throw Error('Implausible reading duration: '+p.id);
  chunks.push(w.data);frames+=w.frames;
  cues.push({id:p.id,text:p.text,lesson:p.lesson,chunk:p.chunk,start,end:frames/RATE});
  const pause=Math.max(650,Number(p.pause)||0);const silence=Math.round(RATE*pause/1000);chunks.push(new Uint8Array(silence*2));frames+=silence;
 }
 const wav=makeWav(chunks);
 return {wav,manifest:{schema:1,status:'READY',topicId:review.topicId,voiceProfile:'Native Türkiye Türkçesi; olgun, samimi profesör anlatımı',asset:{path:'audio/first-professor.wav',sha256:hash(wav),bytes:wav.length,duration:frames/RATE,voiceId:review.voiceId},rights:review.rights,cues},review:{reviewer:review.reviewer,reviewDate:review.reviewDate,voiceId:review.voiceId,inputHashes:review.clips.map(r=>({id:r.id,sha256:r.sha256})),outputSha256:hash(wav),limitations:'Timing is paragraph-level only. No invented word timestamps. Listening declarations must be independently verified; WAV checks do not prove voice quality or legal rights.'}};
}
function main(){
 const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
 const args=process.argv.slice(2);if(args.length!==2)throw Error('Usage: node assemble.cjs <input-directory> <new-staging-directory>');
 const [input,output]=args.map(x=>path.resolve(x));if(fs.existsSync(output))throw Error('Staging directory already exists');
 const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../app/r4/first-narration.js'),'utf8'),ctx);
 const canonical=ctx.window.EDU_FIRST_NARRATION.flatMap((g,lesson)=>g.map((p,chunk)=>({...p,lesson,chunk})));
 const review=JSON.parse(fs.readFileSync(path.join(input,'review.json'),'utf8'));
 const result=assemble(canonical,review,f=>fs.readFileSync(path.join(input,f)),bytes=>crypto.createHash('sha256').update(bytes).digest('hex'));
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../app/r4/first-recorded-voice.js'),'utf8'),ctx);
 if(!ctx.window.EDU_RECORDED_VOICE.validate(result.manifest,canonical))throw Error('Existing runtime rejected candidate manifest');
 fs.mkdirSync(output);fs.mkdirSync(path.join(output,'audio'));
 fs.writeFileSync(path.join(output,result.manifest.asset.path),result.wav,{flag:'wx'});
 fs.writeFileSync(path.join(output,'first-recording-manifest.js'),"'use strict';\nwindow.EDU_FIRST_RECORDING="+JSON.stringify(result.manifest,null,2)+";\n",{flag:'wx'});
 fs.writeFileSync(path.join(output,'review-evidence.json'),JSON.stringify(result.review,null,2)+"\n",{flag:'wx'});
 console.log('Staging only: '+result.manifest.cues.length+' paragraphs; '+result.manifest.asset.duration.toFixed(2)+' s. No publication or user acceptance implied.');
}
if(typeof module!=='undefined'){module.exports={parseWav,makeWav,assemble};if(require.main===module)main()}
