'use strict';
(function(root){
// Exact, version-bound sentence timing only. No inferred timing.
function validate(parts, timing, identity){
 if(!Array.isArray(parts)||!identity||!timing||timing.textVersion!==identity.textVersion||timing.audioSha256!==identity.audioSha256||!identity.textVersion||! /^[a-f0-9]{64}$/.test(identity.audioSha256)||!Array.isArray(timing.sentences))return null;
 if(parts.some(p=>!p||typeof p.id!=='string'||!p.id||typeof p.text!=='string'))return null;const byId=new Map(parts.map(p=>[p.id,p]));if(byId.size!==parts.length)return null;
 const result=[];let end=-1;const ids=new Set(),offsets=new Map();
 for(const s of timing.sentences){const p=byId.get(s.partId);if(!p||typeof s.id!=='string'||!s.id||ids.has(s.id)||!Number.isFinite(s.start)||!Number.isFinite(s.end)||s.start<0||s.start<end||s.end<=s.start||!Number.isInteger(s.from)||!Number.isInteger(s.to)||s.from<(offsets.get(s.partId)||0)||s.to<=s.from||s.to>p.text.length||p.text.slice(s.from,s.to)!==s.text||!s.text.trim()||!Number.isFinite(p.start)||!Number.isFinite(p.end)||s.start<p.start||s.end>p.end||typeof s.focusId!=='string'||!s.focusId)return null;ids.add(s.id);offsets.set(s.partId,s.to);end=s.end;result.push(Object.freeze({...s}));}
 return Object.freeze(result);
}
function locate(cues, time, partId){if(!Array.isArray(cues)||!Number.isFinite(time))return null;let l=0,r=cues.length;while(l<r){const m=(l+r)>>>1;if(cues[m].start<=time)l=m+1;else r=m}const c=cues[l-1];return c&&time<c.end&&c.partId===partId?c:null}
function mount({host,parts,subscribe,getPlayback,timing,identity}){
 const doc=host.ownerDocument, rows=new Map(),spans=new Map(),cues=validate(parts,timing,identity);let follow=true,partId=null,active=null,disposed=false;
 const label=doc.createElement('p'),toggle=doc.createElement('button'),list=doc.createElement('div');label.setAttribute('role','status');toggle.type='button';toggle.textContent='Otomatik takip: açık';list.className='edu-full-transcript';list.tabIndex=0;list.setAttribute('aria-label','Tam öğretmen anlatımı');
 for(const p of parts){const row=doc.createElement('p');row.dataset.partId=p.id;rows.set(p.id,row);let offset=0;for(const s of (cues||[]).filter(c=>c.partId===p.id)){row.append(doc.createTextNode(p.text.slice(offset,s.from)));const span=doc.createElement('span');span.textContent=s.text;spans.set(s.id,span);row.append(span);offset=s.to}row.append(doc.createTextNode(p.text.slice(offset)));list.append(row)}
 host.append(label,toggle,list);
 function setFollow(v){follow=v;toggle.textContent='Otomatik takip: '+(v?'açık':'kapalı');toggle.setAttribute('aria-pressed',String(v))}
 function manual(){setFollow(false)}
 function keyboard(e){if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key))manual()}
 function reveal(el){if(!follow||!el)return;const a=el.getBoundingClientRect(),b=list.getBoundingClientRect();if(a.top<b.top)list.scrollTop+=a.top-b.top;else if(a.bottom>b.bottom)list.scrollTop+=a.bottom-b.bottom}
 function refresh(){if(disposed)return;const state=getPlayback(),verified=state&&state.kind==='recorded'&&state.verified===true&&state.partId===partId&&['playing','paused'].includes(state.state);const cue=verified&&state.audioSha256===identity?.audioSha256?locate(cues,state.time,partId):null;const next=cue?spans.get(cue.id):rows.get(partId);if(active!==next){active?.classList.remove('edu-active-narration');active=next;active?.classList.add('edu-active-narration');reveal(active)}const message=cue?'Doğrulanmış cümle odağı':verified?(state.state==='paused'?'Ses duraklatıldı · paragraf konumu korundu':'Paragraf odağı — kesin cümle zamanı yok'):'Metin inceleme odağı — ses senkronu değil';if(label.textContent!==message)label.textContent=message}
 toggle.onclick=()=>{setFollow(!follow);reveal(active)};setFollow(true);list.addEventListener('wheel',manual,{passive:true});list.addEventListener('touchstart',manual,{passive:true});list.addEventListener('pointerdown',manual);list.addEventListener('keydown',keyboard);
 const unsubscribe=subscribe(id=>{partId=id;refresh()});refresh();return Object.freeze({refresh,dispose(){if(disposed)return;disposed=true;unsubscribe?.();toggle.remove();label.remove();list.remove()}})
}
root.EDU_TRANSCRIPT_FOCUS=Object.freeze({validate,locate,mount});
})(typeof window==='object'?window:globalThis);
