'use strict';
(function(root){
function makeCore(R,local,digest){
 const rate=24000,limit=96*1024*1024;
 const key=p=>JSON.stringify([p?.voiceKey,p?.modelPath,p?.steps,p?.cfgScale,p?.speed,p?.speakerId]);
 async function inspect(s,r){
  if(!r||r.text!==s.text||!r.blob||!r.profile||(!Number.isSafeInteger(r.profile.speakerId)||r.profile.speakerId<0||(r.profile.voiceKey==='erkek_4'&&r.profile.speakerId!==435))||!r.profile.voiceKey||!r.profile.modelPath||!Number.isFinite(r.profile.speed)||!Number.isInteger(r.profile.steps))throw Error('Cümle/kayıt profili uyuşmuyor: '+s.id);
  const bytes=new Uint8Array(await r.blob.arrayBuffer());
  if(await digest(bytes)!==r.sha256)throw Error('Cümle SHA256 uyuşmuyor: '+s.id);
  const w=local.validateClip(bytes,s.text,r.duration);return {pcm:w.pcm,frames:w.frames,profile:r.profile,bytes};
 }
 async function assemble(records){
  const snapshot=new Map(records);if(snapshot.size!==R.sentences.length)throw Error('Bütün cümleleri tamamla.');
  let offset=0,profile=null;const chunks=[],sentences=[];
  for(const s of R.sentences){const w=await inspect(s,snapshot.get(s.id));if(profile&&key(profile)!==key(w.profile))throw Error('Karışık anlatıcı/kalite/hız paketi reddedildi.');profile=w.profile;
   const startFrame=offset,endFrame=offset+w.frames;if(endFrame*2+44>limit)throw Error('WAV sınırı aşıldı.');
   chunks.push(w.pcm);sentences.push({...s,startFrame,endFrame,start:startFrame/rate,end:endFrame/rate,pcmSha256:await digest(w.pcm)});offset=endFrame;
  }
  const wav=local.makeWav(chunks),audioSha256=await digest(wav);
  const manifest={topicId:R.topic,textVersion:R.version,voiceId:'Enpe '+profile.voiceKey+' ('+profile.speakerId+')',profile:{...profile},evidenceRef:'Enpeai/enpe-ai-tts · independently produced sentence clips · PCM frame boundaries',method:'sentence-clip-assembly',sampleRate:rate,totalFrames:offset,audioSha256,duration:offset/rate,sentences,acousticAcceptance:'NOT_RUN',outputRights:'VERIFY_BEFORE_PUBLICATION'};
  if(!R.validateTiming(manifest))throw Error('Birleştirilmiş zaman çizelgesi geçersiz.');
  return {wav,manifest};
 }
 return Object.freeze({assemble,inspect,key});
}
async function mount({R,local,profiles,generate,download,zipStore,doc=root.document}){
 const el=(tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n};
 const host=el('section');host.className='card';host.id='richVoiceWorkshop';const title=el('h2','R125 zengin anlatım · ayrı cümle kayıtları');
 const info=el('p','Bu mod eski 11 kayda, merkezi ses klasörüne ve ders ilerlemesine yazmaz. Cümleler ayrı üretilir. WAV zamanları gerçek PCM örneklerinden alınır; doğal dinleme ve dilsel hizalama kabulü ayrıca yapılır.');
 const status=el('p','Anlatıcı seç ve üretime başla.');status.setAttribute('role','status');const fields=el('div'),progress=el('progress');progress.max=R.sentences.length;progress.value=0;
 function select(label,entries){const l=el('label',label+' '),n=el('select');for(const [v,t] of entries){const o=el('option',t);o.value=v;n.append(o)}l.append(n);fields.append(l);return n}
 const v=select('Anlatıcı',Object.entries(profiles.voices)),q=select('Kalite',[['studio16','Studio 16'],['studio14','Studio 14'],['studio10','Studio 10'],['turbo6','Turbo 6']]);v.value='erkek_4';
 const speed=el('input');speed.type='range';speed.min='.75';speed.max='1.30';speed.step='.05';speed.value='1';const sl=el('label','Hız '),speedLabel=el('output','1.00×');sl.append(speed,speedLabel);fields.append(sl);
 const pick=select('Cümle',R.sentences.map((s,i)=>[s.id,(i+1)+'. '+s.text]));const preview=el('audio');preview.controls=true;preview.preload='metadata';
 const row=el('div');row.className='row';function button(t,fn){const b=el('button',t);b.type='button';b.onclick=fn;row.append(b);return b}
 const digest=async bytes=>Array.from(new Uint8Array(await root.crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 const core=makeCore(R,local,digest),banks=new Map();let busy=false,stop=false,url=null,exported=null;
 const selector=()=>JSON.stringify([v.value,q.value,Number(speed.value)]),bank=()=>{const k=selector();if(!banks.has(k))banks.set(k,new Map());return banks.get(k)};
 const selected=()=>R.sentences.find(s=>s.id===pick.value);
 const p=()=>profiles.profile(v.value,q.value,Number(speed.value));
 function clearPreview(){preview.pause();preview.removeAttribute('src');if(url)URL.revokeObjectURL(url);url=null;preview.load()}
 function update(){const b=bank();progress.value=b.size;speedLabel.textContent=Number(speed.value).toFixed(2)+'×';for(const n of [v,q,speed,pick,one,all,listen,backup,restore])n.disabled=busy;halt.disabled=!busy||stop;listen.disabled=busy||!b.has(pick.value);backup.disabled=busy||!b.size;exportBtn.disabled=busy||b.size!==R.sentences.length;wavBtn.disabled=jsonBtn.disabled=busy||!exported;status.textContent=busy?status.textContent:b.size+' / '+R.sentences.length+' cümle hazır · '+(exported?'WAV + JSON hazır':'yeni kayıtlar ayrı tutuluyor');}
 function change(){clearPreview();exported=null;update()}
 async function run(items){if(busy)return;busy=true;stop=false;exported=null;clearPreview();update();const b=bank(),profile=p();try{for(const s of items){if(stop)break;status.textContent='Üretiliyor: '+s.id;const r=await generate(profile,s);const checked=await core.inspect(s,r);if([...b.values()].some(x=>core.key(x.profile)!==core.key(checked.profile)))throw Error('Model/konuşmacı kimliği değişti; mevcut kayıtlar korunuyor.');b.set(s.id,r);progress.value=b.size;} }catch(e){busy=false;update();status.textContent='Üretim durdu: '+e.message;return}finally{busy=false;update()}}
 const one=button('Seçili cümleyi üret / yenile',()=>run([selected()])),all=button('Yalnız eksik cümleleri üret',()=>run(R.sentences.filter(s=>!bank().has(s.id)))),halt=button('Cümle sonunda dur',()=>{stop=true;update()}),listen=button('Seçili kaydı dinle',()=>{const r=bank().get(pick.value);if(!r)return;clearPreview();url=URL.createObjectURL(r.blob);preview.src=url;preview.play().catch(()=>{})});
 const backup=button('Cümle ZIP yedeği',async()=>{if(busy)return;busy=true;update();try{const entries=[],clips=[];for(const s of R.sentences){const r=bank().get(s.id);if(!r)continue;const w=await core.inspect(s,r);entries.push({name:s.id+'.wav',bytes:w.bytes});clips.push({id:s.id,text:s.text,duration:r.duration,sha256:r.sha256,profile:r.profile})}entries.push({name:'intake.json',bytes:new TextEncoder().encode(JSON.stringify({topic:R.topic,version:R.version,selector:selector(),clips}))});download(zipStore(entries),R.version+'-sentence-backup.zip')}catch(e){status.textContent=e.message}finally{busy=false;update()}});
 const restore=el('input');restore.type='file';restore.accept='.zip,application/zip';restore.setAttribute('aria-label','Cümle ZIP yedeğini geri al');restore.onchange=async()=>{const f=restore.files?.[0];if(!f||busy)return;busy=true;update();let failure=null;try{if(f.size>96*1024*1024)throw Error('ZIP boyutu');const bytes=new Uint8Array(await f.arrayBuffer()),files=local.readZip(bytes,R.sentences,true),m=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(files.get('intake.json')));if(m.topic!==R.topic||m.version!==R.version||m.selector!==selector()||!Array.isArray(m.clips)||!m.clips.length||files.size!==m.clips.length+1)throw Error('Yedek sürüm/profil uyuşmuyor.');const incoming=new Map(),b=bank();let profileKey=b.size?core.key(b.values().next().value.profile):null;for(const c of m.clips){const s=R.sentences.find(x=>x.id===c.id),data=files.get(c.id+'.wav');if(!s||!data||incoming.has(c.id)||c.profile?.voiceKey!==v.value||c.profile?.steps!==p().steps||c.profile?.speed!==p().speed||c.profile?.modelPath!==p().modelPath||c.profile?.cfgScale!==p().cfgScale)throw Error('Yedek cümle/profil geçersiz.');const r={...c,blob:new Blob([data],{type:'audio/wav'})};await core.inspect(s,r);const k=core.key(r.profile);if(profileKey!==null&&k!==profileKey)throw Error('Karışık profil yedeği');profileKey=k;incoming.set(c.id,r)}for(const [id,r] of incoming)if(!b.has(id))b.set(id,r);exported=null}catch(e){failure=e.message}finally{restore.value='';busy=false;update();if(failure)status.textContent='Yedek reddedildi: '+failure}};
 const exportBtn=button('WAV ve zamanlama JSON hazırla',async()=>{if(busy)return;busy=true;update();let failure=null;try{exported=await core.assemble(bank())}catch(e){failure=e.message;exported=null}finally{busy=false;update();if(failure)status.textContent=failure}});
 const wavBtn=button('WAV indir',()=>{if(exported)download(new Blob([exported.wav],{type:'audio/wav'}),R.version+'.wav')}),jsonBtn=button('Zamanlama JSON indir',()=>{if(exported)download(new Blob([JSON.stringify(exported.manifest,null,2)],{type:'application/json'}),R.version+'.json')});
 const back=el('a','Zengin anlatım dersine dön');back.href='../measurement/lesson.html?lesson=energy&narration=rich-v1';host.append(title,info,fields,progress,status,row,el('p','Aynı anlatıcı, kalite ve hız seçiliyken yedeği geri yükle:'),restore,preview,el('p',''),back);
 const main=doc.querySelector('main');for(const n of Array.from(main.children))if(n.tagName!=='FOOTER')n.hidden=true;main.prepend(host);
 v.onchange=q.onchange=speed.onchange=change;pick.onchange=()=>{clearPreview();update()};root.addEventListener('beforeunload',e=>{if(busy||[...banks.values()].some(b=>b.size)){e.preventDefault();e.returnValue=''}});root.addEventListener('pagehide',()=>{if(url)URL.revokeObjectURL(url)},{once:true});update();
}
root.EDU_R125_RICH_WORKSHOP=Object.freeze({makeCore,mount});
})(typeof window==='object'?window:globalThis);
