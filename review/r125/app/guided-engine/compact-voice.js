'use strict';
(function(root){
function decision(mode,richReady,richPlaying,oldState,oldAvailable){
 const oldActive=['playing','paused','interrupted'].includes(oldState);
 const source=richPlaying?'rich':oldActive?'legacy':mode==='auto'?(richReady?'rich':'legacy'):mode;
 const state=source==='rich'?(richPlaying?'playing':'idle'):oldState;
 return {source,state,available:source==='rich'?richReady:oldAvailable};
}
function mount({teach,teacher,host,legacy,rich,toolbar}){
 const doc=teacher.ownerDocument,richNode=teacher.querySelector('.edu-rich-narration'),media=richNode.querySelector('audio'),settings=richNode.querySelector('.edu-rich-settings');
 if(!media||!settings||!legacy||!host||!toolbar)return null;
 const el=(tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n};
 const bar=el('div');bar.className='edu-voice-console';bar.setAttribute('aria-label','Öğretmen sesi');
 const row=el('div');row.className='edu-voice-actions';
 const button=(text,fn)=>{const n=el('button',text);n.type='button';n.onclick=fn;return n};
 const choice=el('select');choice.setAttribute('aria-label','Ses kaynağı');
 for(const [value,label] of [['auto','Otomatik ses seçimi'],['legacy','Önceki ses / Tolga'],['rich','Yeni Enpe kaydı']]){const o=el('option',label);o.value=value;choice.append(o)}
 const message=el('p');message.setAttribute('role','status');const source=el('p');source.className='edu-voice-source';
 const dialog=el('dialog');dialog.className='edu-voice-dialog';dialog.setAttribute('aria-label','Ses ayarları ve kayıtlar');
 const dh=el('div');dh.className='edu-voice-dialog-head';dh.append(el('strong','Ses ayarları ve kayıtlar'),button('Kapat',()=>dialog.close()));const dialogStatus=el('p');dialogStatus.setAttribute('role','status');const richStatus=richNode.querySelector('[role=status]');
 let legacyView=false,returnRow=null,disposed=false,richStarted=false,playbackError='';
 const old=id=>doc.getElementById(id),snap=()=>root.EDU_GUIDED_AUDIO.playbackSnapshot();
 function ready(){return !!media.getAttribute('src')&&media.readyState>=1&&Number.isFinite(media.duration)&&media.duration>0}
 function oldAvailable(){return !!old('guidedWhole')&&!old('guidedWhole').disabled}
 function showLegacy(){if(legacyView)return;returnRow=richNode.querySelector('.edu-active-narration');legacyView=true;rich.suspend();richNode.hidden=true;host.hidden=false;refresh()}
 function showRich(restore=true){if(!legacyView)return;if(['playing','paused','interrupted'].includes(snap().state))old('stopVoice')?.click();legacyView=false;host.hidden=true;richNode.hidden=false;const row=returnRow;returnRow=null;if(restore&&row?.isConnected)row.click();refresh()}
 function stopAll(restore=true){const selected=!legacyView&&restore?richNode.querySelector('.edu-active-narration'):null;richStarted=false;playbackError='';rich.suspend();if(media.getAttribute('src')&&media.readyState>=1)try{media.currentTime=0}catch{}old('stopVoice')?.click();if(selected?.isConnected)selected.click();refresh()}
 function current(){return decision(choice.value,ready(),!media.paused,snap().state,oldAvailable())}
 const main=button('▶ Dinle',()=>{
  const s=current();if(s.source==='rich'){
   if(!media.paused){media.pause();return}if(!ready())return;showRich(false);richStarted=true;playbackError='';Promise.resolve(media.play()).catch(()=>{richStarted=false;playbackError='Ses başlatılamadı. Ses ayarlarından kaydı kontrol et.';refresh()});
  }else{if(s.state==='playing'){old('pauseVoice')?.click();return}if(['paused','interrupted'].includes(s.state)){old('resumeVoice')?.click();return}if(s.available){showLegacy();old('guidedWhole').click()}}
  refresh();
 });main.className='primary';main.id='eduVoicePlay';
 const stop=button('■ Durdur',()=>stopAll());stop.id='eduVoiceStop';
 const back=button('Yeni metne dön',()=>{old('stopVoice')?.click();showRich()});back.hidden=true;
 const config=button('⚙ Ses ayarları',()=>{if(!dialog.open)dialog.showModal()});config.id='eduVoiceSettings';
 row.append(main,stop,config,back);bar.append(row);const sourceLabel=el('label','Ses kaynağı ');sourceLabel.append(choice);
 const common=el('div');common.className='edu-voice-common';const rate=old('rate'),volume=old('volume');for(const control of [rate,volume]){const label=control?.closest('label');if(label)common.append(label)}
 function applyLevels(){if(rate&&Number.isFinite(Number(rate.value)))media.playbackRate=Number(rate.value);if(volume&&Number.isFinite(Number(volume.value)))media.volume=Math.min(1,Math.max(0,Number(volume.value)))}
 rate?.addEventListener('change',applyLevels);volume?.addEventListener('input',applyLevels);applyLevels();
 // Keep the original controls, imports, checkpoints and exact transcript intact.
 teacher.append(host);host.hidden=true;legacy.hidden=false;settings.open=true;dialog.append(dh,sourceLabel,source,message,common,dialogStatus,settings,legacy);toolbar.append(bar);doc.body.append(dialog);
 function refresh(){if(disposed)return;const os=snap().state;
  if(['playing','paused','interrupted'].includes(os)&&!legacyView&&media.paused)showLegacy();
  if(!media.paused){richStarted=true;if(legacyView)showRich(false)}
  const s=current(),richPaused=s.source==='rich'&&richStarted&&media.paused;
  main.textContent=s.state==='playing'?'Ⅱ Duraklat':s.state==='paused'||s.state==='interrupted'||richPaused?'▶ Devam et':'▶ Dinle';
  main.disabled=s.state!=='playing'&&!['paused','interrupted'].includes(s.state)&&!s.available;
  stop.disabled=!richStarted&&media.paused&&!['playing','paused','interrupted'].includes(os);
  back.hidden=!legacyView;
  const desc=s.source==='rich'?'Yeni anlatım kaydı':old('guidedSource')?.textContent||'Önceki öğretmen sesi';
  if(source.textContent!==desc)source.textContent=desc;
  const oldStatus=old('voiceStatus')?.textContent||'',newStatus=richStatus?.textContent||'';
  const note=playbackError||(legacyView?('Önceki metin · '+(oldStatus||'Yeni metinle ses eşleştirilmez.')):s.source==='rich'?(ready()?newStatus||'Yeni anlatım kaydı hazır.':'Yeni Enpe kaydı henüz yüklenmedi.'):'Yeni metin açık. Dinle ile mevcut sesin kendi metni açılır.');
  if(message.textContent!==note)message.textContent=note;main.title=desc+' · '+note;if(dialogStatus.textContent!==newStatus)dialogStatus.textContent=newStatus;
 }
 choice.onchange=()=>{stopAll();if(choice.value==='rich')showRich();refresh()};
 const events=['loadedmetadata','loadeddata','play','playing','pause','ended','emptied','error','timeupdate'];
 const event=e=>{if(e.type==='loadedmetadata')applyLevels();if(['ended','emptied','error'].includes(e.type))richStarted=false;refresh()};
 for(const type of events)media.addEventListener(type,event);
 const observer=new MutationObserver(refresh);if(richStatus)observer.observe(richStatus,{childList:true,characterData:true,subtree:true});for(const id of ['guidedSource','voiceStatus','guidedWhole','pauseVoice','resumeVoice','stopVoice']){const n=old(id);if(n)observer.observe(n,{attributes:true,attributeFilter:['disabled'],childList:true,characterData:true,subtree:true})}
 refresh();return {setVisible(v){bar.hidden=!v},showRich:()=>showRich(),suspend(){if(dialog.open)dialog.close();stopAll(false);showRich(false)},dispose(){disposed=true;observer.disconnect();rate?.removeEventListener('change',applyLevels);volume?.removeEventListener('input',applyLevels);for(const type of events)media.removeEventListener(type,event);if(dialog.open)dialog.close();dialog.remove();bar.remove()}};
}
root.EDU_COMPACT_VOICE=Object.freeze({decision,mount});
})(window);
