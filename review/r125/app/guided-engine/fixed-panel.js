'use strict';
(function(root){
function mount({main,stage,rail,columns,visual,teach,teacher,redraw,focusPart,stopVoice}){
 const doc=main.ownerDocument,body=doc.body,audio=root.EDU_GUIDED_AUDIO,ctx=root.EDU_AUDIO_CONTEXT;
 if(!audio?.playbackSnapshot||!ctx?.groups||!root.EDU_TRANSCRIPT_FOCUS)return null;
 const el=(tag,text)=>{const e=doc.createElement(tag);if(text)e.textContent=text;return e};
 const bar=el('div');bar.className='edu-panel-bar';
 const button=(label,fn)=>{const b=el('button',label);b.type='button';b.onclick=fn;bar.append(b);return b};
 const input=(label,min,max,value,fn)=>{const l=el('label',label+' '),i=el('input');i.type='range';i.min=min;i.max=max;i.value=value;i.setAttribute('aria-label',label);i.oninput=()=>fn(i.value);l.append(i);bar.append(l);return i};
 const mq=root.matchMedia('(max-width:850px), (max-height:560px)');let selected='visual',expanded=false;
 const scene=button('3D',()=>{selected='visual';expanded=false;update(true)}),text=button('Anlatım',()=>{selected='teach';expanded=false;update(true)});
 const expand=button('3D büyüt',()=>{expanded=!expanded;selected='visual';update(true)});
 input('Sol panel %',12,30,16,v=>main.style.setProperty('--edu-rail',v+'%'));
 input('Anlatım paneli %',30,60,42,v=>columns.style.setProperty('--edu-teach',v+'%'));
 input('Yazı boyutu %',90,150,100,v=>teach.style.setProperty('--edu-transcript-size',v+'%'));
 const host=el('section');host.className='edu-transcript-host';host.append(el('h3','Tam öğretmen anlatımı'));
 const old=teacher.querySelector('#transcript')?.closest('details');if(old)old.hidden=true;
 teacher.prepend(host);
 const parts=ctx.groups.flatMap(g=>g);
 const focus=root.EDU_TRANSCRIPT_FOCUS.mount({host,parts,subscribe:f=>audio.subscribePart(f),getPlayback:()=>audio.playbackSnapshot(),timing:null,identity:null});
 const rich=root.EDU_R125_RICH_PANEL?.mount({teacher,focusPart,stopVoice});
 let voiceConsole=null;if(rich){const richNode=teacher.querySelector('.edu-rich-narration'),legacy=el('details'),summary=el('summary','Önceki ses ve gelişmiş ayarlar');legacy.className='edu-legacy-teacher';legacy.append(summary);for(const n of Array.from(teacher.children))if(n!==richNode)legacy.append(n);teacher.append(legacy);voiceConsole=root.EDU_COMPACT_VOICE?.mount({teach,teacher,host,legacy,rich,toolbar:bar});}
 const media=doc.getElementById('guidedMedia');
 const events=['timeupdate','playing','pause','seeking','seeked','waiting','ended','emptied','error','loadeddata'];
 const refresh=()=>focus.refresh();for(const event of events)media?.addEventListener(event,refresh);
 const observer=new MutationObserver(refresh);const voice=doc.getElementById('voiceStatus');if(voice)observer.observe(voice,{childList:true,characterData:true,subtree:true});
 stage.insertBefore(bar,columns);body.classList.add('edu-fixed-viewport');
 function update(draw=false){const visible=!columns.hidden,practice=teach.hidden;
  if(!visible||practice){if(voiceConsole)voiceConsole.suspend();else rich?.suspend();}
  bar.hidden=!visible;voiceConsole?.setVisible(visible&&!practice);scene.hidden=text.hidden=practice||!mq.matches;expand.hidden=!visible||practice;
  if(!visible||practice)expanded=false;
  columns.classList.toggle('edu-visual-only',visible&&!practice&&(expanded||mq.matches&&selected==='visual'));
  columns.classList.toggle('edu-teach-only',visible&&!practice&&!expanded&&mq.matches&&selected==='teach');
  expand.textContent=expanded?'3D normal görünüm':'3D büyüt';expand.setAttribute('aria-pressed',String(expanded));scene.setAttribute('aria-pressed',String(selected==='visual'));text.setAttribute('aria-pressed',String(selected==='teach'));
  if(draw&&visible&&!columns.classList.contains('edu-teach-only'))redraw();
 }
 const resize=()=>update(true);mq.addEventListener('change',resize);
 root.addEventListener('pagehide',e=>{if(e.persisted)return;observer.disconnect();mq.removeEventListener('change',resize);for(const event of events)media?.removeEventListener(event,refresh);voiceConsole?.dispose();focus.dispose();rich?.dispose()},{once:false});
 update();return Object.freeze({update,focusRichPart:id=>{voiceConsole?.showRich();return rich?.selectPart(id)===true},currentRichPart:()=>rich?.currentPart()||null});
}
root.EDU_FIXED_PANEL=Object.freeze({mount});
})(window);
