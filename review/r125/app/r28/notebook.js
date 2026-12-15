'use strict';
window.EDU_R28_NOTEBOOK=(function(){
 const key='Elektrik_EDU:edu9-tee-3-2-2:study:v1',lesson='edu9-tee-3-2-2',limit=200,maxBytes=1048576;
 const blank=()=>({version:1,lesson,records:[],choices:[],notes:['','',''],voice:{cue:0,rate:1,volume:1}});
 const own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k),obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const number=(x,a,b)=>typeof x==='number'&&Number.isFinite(x)&&x>=a&&x<=b;
 const copy=x=>JSON.parse(JSON.stringify(x));
 // UTF-8 byte length, including astral characters and replacement of lone surrogates.
 const utf8Bytes=text=>{let n=0;for(const c of text){const u=c.codePointAt(0);n+=u<=0x7f?1:u<=0x7ff?2:u<=0xffff?3:4}return n};
 function create(M,D,storage){
  const validRecord=r=>obj(r)&&M.types.includes(r.type)&&M.materials.includes(r.material)&&r.type===r.material&&M.heads.includes(r.head)&&r.head===r.tool&&M.pitches.includes(r.pitch)&&M.targets.includes(r.target)&&number(r.turns,0,r.target/r.pitch)&&Math.abs(r.turns*r.pitch-r.target)<1e-8&&typeof r.at==='string'&&r.at.length<=30&&Number.isFinite(Date.parse(r.at));
  const normalize=x=>{
   if(!obj(x)||x.version!==1||x.lesson!==lesson||!Array.isArray(x.records)||x.records.length>limit||!Array.from(x.records).every(validRecord)||!Array.isArray(x.choices)||x.choices.length>D.questions.length||!Array.isArray(x.notes)||x.notes.length!==3||!Array.from(x.notes).every(t=>typeof t==='string'&&t.length<=4000)||!obj(x.voice))throw Error('Bu dosya geçerli bir R28 çalışma defteri değil.');
   const seen=new Set();for(const c of x.choices){if(!Array.isArray(c)||c.length!==2||!Number.isInteger(c[0])||!Number.isInteger(c[1])||c[0]<0||c[0]>=D.questions.length||c[1]<0||c[1]>=D.questions[c[0]][1].length||seen.has(c[0]))throw Error('Soru kayıtları geçersiz.');seen.add(c[0])}
   const v=x.voice;if(!Number.isInteger(v.cue)||v.cue<0||v.cue>=D.cues.length||!number(v.rate,.75,1.5)||!number(v.volume,0,1))throw Error('Anlatım ayarları geçersiz.');
   return {version:1,lesson,records:x.records.map(r=>({type:r.type,material:r.material,head:r.head,tool:r.tool,pitch:r.pitch,target:r.target,turns:r.turns,at:r.at})),choices:x.choices.map(c=>c.slice()).sort((a,b)=>a[0]-b[0]),notes:x.notes.slice(),voice:{cue:v.cue,rate:v.rate,volume:v.volume}};
  };
  let data=blank(),raw=null,mode='memory',message='Kayıtlar bu oturumda tutuluyor; JSON yedeği alabilirsin.',writable=false;
  try{if(storage){raw=storage.getItem(key);if(raw!==null){if(utf8Bytes(raw)>maxBytes)throw Error('Kayıt çok büyük.');data=normalize(JSON.parse(raw))}writable=true;mode='local';message=raw===null?'Bu tarayıcıda yeni çalışma defteri hazır.':'Önceki çalışma defterin açıldı.'}}catch{message='Önceki kayıt okunamadı veya depolama engelli. Mevcut kayıt silinmedi; JSON yedeği kullanabilirsin.'}
  function persist(){
   if(!writable)return false;
   try{if(storage.getItem(key)!==raw){writable=false;mode='memory';message='Başka bir oturum kayıtları değiştirdi. Üzerine yazılmadı; bu çalışmayı JSON olarak yedekle.';return false}
    const next=JSON.stringify(data);if(utf8Bytes(next)>maxBytes)throw Error('size');storage.setItem(key,next);raw=next;mode='local';message='Çalışma defterin bu tarayıcıya kaydedildi.';return true
   }catch{writable=false;mode='memory';message='Tarayıcı kaydı yapılamadı; çalışma oturumda duruyor. JSON yedeği al.';return false}
  }
  function change(fn){const n=copy(data);fn(n);data=normalize(n);persist();return copy(data)}
  return {key,limit,maxBytes,state:()=>copy(data),status:()=>({mode,message}),parse(text){if(typeof text!=='string'||utf8Bytes(text)>maxBytes)throw Error('Yedek dosyası çok büyük.');return normalize(JSON.parse(text))},
   add(s){if(data.records.length>=limit||!M.valid(s))return false;const r={type:s.type,material:s.material,head:s.head,tool:s.tool,pitch:s.pitch,target:s.target,turns:s.turns,at:new Date().toISOString()};if(!validRecord(r)||M.gate(s).length||!M.physics(s).done)return false;change(n=>n.records.push(r));return true},
   answer(i,j){change(n=>{n.choices=n.choices.filter(c=>c[0]!==i);n.choices.push([i,j])})},
   note(i,t){if(!Number.isInteger(i)||i<0||i>2)return;change(n=>{n.notes[i]=String(t).slice(0,4000)})},
   voice(v){change(n=>{n.voice={...n.voice,...v}})},
   replace(x){data=normalize(x);persist();return copy(data)},export(){return JSON.stringify(data,null,2)+'\n'}};
 }
 return {create,key,limit,maxBytes};
})();
