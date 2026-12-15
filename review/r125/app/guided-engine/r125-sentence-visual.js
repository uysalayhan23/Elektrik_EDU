'use strict';
(function(root){
const data=[[["load","Işık ve ısı","Elektrik → ışık + ısı"],["load","Motor ve kayıplar","Elektrik → hareket + ısı"],["meter","Güç ve enerji","P = E / t"],["source","Kaynak, sayaç, yük","Kaynak → sayaç → yük"]],[["meter","Watt ve joule","1 W = 1 J/s"],["meter","Bir saatlik enerji","1 Wh = 3600 J"],["lcd","Enerji birimleri","1 GWh = 1000 MWh = 1 000 000 kWh"],["lcd","Birim dönüşümü","2500 Wh = 2,5 kWh"]],[["lcd","Birikimli endeks","kWh ≠ kW"],["meter","Ölçüm birimi","U, I → aktif güç → enerji"],["lcd","Akıllı sayaç","Enerji kaydı + iletişim (modele bağlı)"],["meter","Temsilî gövde","Gerçek bağlantı planı değildir"]],[["load","Sabit güç","E = P × t"],["lcd","Doğru birimler","W × h → Wh; kW × h → kWh"],["load","Dakika → saat","40/60 h = 2/3 h"],["lcd","Isıtıcı örneği","1,5 kW × 2/3 h = 1 kWh"],["switch","Termostat","Etiket gücü ≠ her anki ortalama güç"]],[["meter","Sayaç işlevi","Algılama → hesap → kayıt"],["meter","Sembol ve gövde","Şema, fiziksel gövde değildir"],["meter","Uç düzeni","Üreticiye özgü; sanal işlevsel kanallar"],["source","Güvenlik sınırı","Yalnız düşük gerilimli ideal simülasyon"]],[["load","Deney hedefi","Enerji farkını gözlemle"],["source","Sanal düzenek","Gerçek şebekeye bağlantı yok"],["switch","Hazırlık","Kaynak · koruma · anahtar · yük · sayaç"],["lcd","Başlangıç","İlk endeks ve süreyi kaydet"]],[["lcd","İki endeks","İlk ve son okuma"],["lcd","Tüketim farkı","E = son endeks − ilk endeks"],["lcd","Sayısal örnek","82,375 − 82,125 = 0,250 kWh"],["lcd","Azalan endeks","Aynı sayaç / kesintisiz kayıt kontrolü"],["lcd","Gösterge hassasiyeti","Yuvarlama ≠ hesap hatası"]],[["load","Ohmik yük","12 V / 24 Ω = 0,5 A; P = 6 W"],["lcd","Yüklü aralık","6 W × 10/60 h = 1 Wh"],["switch","Açık devre","P = 0 W; E = 0 Wh"],["lcd","Neden-sonuç","İlk ve ikinci aralığı karşılaştır"]],[["load","Parçalı güç","E = Σ Pᵢ × tᵢ"],["load","İki aralık","600 × 20/60 = 300 × 40/60 = 200 Wh"],["lcd","Toplam enerji","200 + 200 = 400 Wh = 0,4 kWh"],["source","Ayrı senaryo","Ana deney kaydı değişmez"]],[["lcd","Wh → kWh","8000 Wh = 8 kWh"],["lcd","kWh → Wh","0,75 kWh = 750 Wh"],["lcd","Büyük birimler","0,6 MWh = 600 kWh; 0,04 GWh = 40 MWh"],["lcd","Joule dönüşümü","1 kWh = 3 600 000 J"]],[["load","Gücün etkisi","Aynı t: büyük P → büyük E"],["meter","Ortalama güç","2,4 kWh / 2 h = 1,2 kW"],["lcd","Yeni süre","1,2 kW × 5 h = 6 kWh"],["lcd","Fatura","Enerji + tarife + diğer kalemler"],["switch","Güvenli bitiş","Sanal enerjiyi kes; endeks farkını yorumla"]]];
const views={"source":["top",null],"load":["top",null],"switch":["top",null],"meter":["iso","iso"],"lcd":["iso","macro"]};
function makePlans(R,data,views){
 const by=new Map();if(!R||R.parts.length!==data.length)throw Error("Anlatım sürümü");
 for(let i=0;i<data.length;i++){const p=R.parts[i];if(p.sentences.length!==data[i].length)throw Error("Cümle kapsamı");
 for(let j=0;j<data[i].length;j++){const s=p.sentences[j],[target,title,formula]=data[i][j],v=views[target];if(!v||by.has(s.id))throw Error("Görsel plan");by.set(s.id,Object.freeze({id:s.id,focusId:s.focusId,target,title,formula,view:v[0],reference:v[1]}));}}
 return Object.freeze({get:id=>by.get(id)||null,size:by.size});
}
function frame(plan,cue,time,mode){
 if(!plan||!cue||cue.id!==plan.id||cue.focusId!==plan.focusId)return null;
 if(mode==="manual")return Object.freeze({plan,mode,progress:null});
 if(!["playing","paused"].includes(mode)||!Number.isFinite(time)||!Number.isFinite(cue.start)||!Number.isFinite(cue.end)||cue.end<=cue.start||time<cue.start||time>=cue.end)return null;
 return Object.freeze({plan,mode,progress:(time-cue.start)/(cue.end-cue.start)});
}
function mount(canvas){
 const doc=canvas.ownerDocument,el=(tag,t)=>{const n=doc.createElement(tag);if(t!==undefined)n.textContent=t;return n};
 const host=el("section");host.id="richSentenceVisual";host.hidden=true;host.style.cssText="margin:8px 0;padding:9px;border:1px solid #9dbdb6;border-radius:10px;background:#f0f8f5;color:#183b42";
 const label=el("small","Cümleye bağlı açıklama · ana deneyden bağımsız"),title=el("strong"),formula=el("p"),diagram=el("div"),track=el("progress"),status=el("small");title.style.display="block";diagram.style.cssText="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:5px 0";track.max=1;track.style.width="100%";track.setAttribute("aria-label","Ses parçası ilerlemesi");status.setAttribute("role","status");
 const nodes={};for(const [k,t] of [["source","Kaynak"],["switch","Anahtar"],["meter","Sayaç"],["load","Yük"]]){const n=el("span",t);n.style.cssText="min-width:0;padding:5px 2px;text-align:center;border:1px solid #adc5c0;border-radius:5px;font-size:12px;overflow-wrap:anywhere";nodes[k]=n;diagram.append(n)}
 host.append(label,title,formula,diagram,track,status);canvas.after(host);
 let last=null;
 function clear(){last=null;host.hidden=true;host.removeAttribute("data-sentence");track.hidden=true;}
 function update(f){if(!f){clear();return}host.hidden=false;host.dataset.sentence=f.plan.id;const k=f.plan.target==="lcd"?"meter":f.plan.target;
 if(last!==f.plan.id){title.textContent=f.plan.title;formula.textContent=f.plan.formula;for(const [id,n] of Object.entries(nodes)){const on=id===k;n.style.background=on?"#d1e8db":"#fff";n.style.borderColor=on?"#17675e":"#adc5c0";n.style.fontWeight=on?"700":"400"}last=f.plan.id;}
 track.hidden=f.progress===null;if(f.progress!==null)track.value=f.progress;
 const message=f.mode==="manual"?"Elle seçilen görsel açıklama · ses yok":f.mode==="paused"?"Duraklatıldı · ses parçası konumu sabit":"Ses parçası ilerlemesi · fiziksel ölçüm değildir";
 if(status.textContent!==message)status.textContent=message;
 }
 return Object.freeze({update,clear});
}
root.EDU_R125_SENTENCE_VISUAL=Object.freeze({plans:()=>makePlans(root.EDU_R125_RICH,data,views),frame,mount});
})(typeof window==='object'?window:globalThis);
