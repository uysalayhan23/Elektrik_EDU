'use strict';
(function(root){
const phases=Object.freeze({goal:'welcome',narration:'learn',visual:'learn',guidance:'practice',prediction:'practice',experiment:'practice',reason:'practice',assessment:'quiz',competence:'quiz'});
const groups=Object.freeze({welcome:'BAŞLANGIÇ',learn:'KEŞFET',practice:'UYGULA',quiz:'PEKİŞTİR',finish:'DERS TAMAMLANDI'});
function mount({host,lab,teacher,goal,assessment,compare,title,source,stopVoice,focusPart,redraw}){
 const doc=host.ownerDocument,main=host.parentNode,nodes=[host,lab,teacher,goal,assessment,compare];
 if(new Set(nodes).size!==nodes.length||nodes.some(n=>!n||n.parentNode!==main))throw Error('Rehberli kabuk yuvaları geçersiz.');
 function el(tag,cls,text){const n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
 function btn(text,action){const b=el('button','',text);b.type='button';b.onclick=action;return b}
 const rail=el('aside','rail'),stage=el('div','stage'),head=el('div','stagehead'),phase=el('span','eyebrow'),heading=el('h1'),hint=el('p'),progress=el('progress'),status=el('p','fine'),path=el('nav'),welcome=el('section','card'),columns=el('div','columns'),visual=el('div','visual card'),teach=el('div','teach card'),task=el('section','card'),bottom=el('div','bottom'),stepCount=el('span','fine'),feedback=el('p','fine'),review=el('section','card'),extras=el('details','details');
 const info=el('details','details'),infoSummary=el('summary','','Kazanımlar ve kaynak'),sourceLabel=el('p','fine',source),detailSummary=el('summary','','Ek uygulamalar, özgün sorular ve çalışma kayıtları');
 let state=null,primary=null,reviewIndex=null,activePhase=null,part=null;
 const prev=btn('← Önceki adımı incele',()=>openReview()),next=btn('İlerle →',()=>{if(primary&&!next.disabled&&!next.hidden)primary.onclick()});next.className='primary';
 progress.max=9;progress.value=0;progress.setAttribute('aria-label','Öğrenme ilerlemesi');status.setAttribute('role','status');feedback.setAttribute('aria-live','polite');path.setAttribute('aria-label','Ders adımları');
 rail.append(el('span','eyebrow','ÖĞRENME YOLU'),el('h2','',title),status,progress,path,info);info.append(infoSummary,sourceLabel,goal);
 head.append(phase,heading,hint);welcome.append(el('h2','','Bu derste neler öğreneceğiz?'));const cards=el('div','startcards');
 for(const [name,desc] of [['01 · Keşfet','Öğretmenle sahneyi adım adım incele.'],['02 · Uygula','Tahmin et ve kontrollü sanal deney yap.'],['03 · Pekiştir','Sorularla bilgini yeni durumda kullan.']]){const c=el('div');c.append(el('strong','',name),el('p','',desc));cards.append(c)}welcome.append(cards);
 visual.append(el('span','eyebrow','3D SANAL LABORATUVAR'),lab);teach.append(el('span','eyebrow','ÖĞRETMEN ANLATIMI'),teacher);columns.append(visual,teach);task.append(host);extras.append(detailSummary,assessment,compare);bottom.append(prev,stepCount,next);stage.append(head,welcome,columns,task,review,extras,bottom,feedback);
 // Preserve the remaining original lesson sections inside the source/limits panel.
 // A direct third grid child would create an implicit row and collapse the working area.
 for(const remaining of Array.from(main.children))info.append(remaining);
 main.classList.add('shell','edu-golden-shell');main.prepend(rail,stage);doc.body.classList.add('first-pilot','edu-golden-pilot','edu-owner-review');
 const top=doc.querySelector('body>header');if(top){const menu=el('details','edu-lesson-menu'),contents=el('div');menu.append(el('summary','','Ders bilgisi / diğer konular'),contents);for(const n of Array.from(top.children))if(!n.matches('a,h1'))contents.append(n);top.append(menu);}
 const fixed=root.EDU_FIXED_PANEL?.mount({main,stage,rail,columns,visual,teach,teacher,redraw,focusPart,stopVoice});
 function openReview(index){if(!state||!state.completed.length)return;const i=Number.isInteger(index)?index:(reviewIndex===null?state.completed.length-1:Math.max(0,reviewIndex-1));if(i<0||i>=state.completed.length)return;reviewIndex=i;stopVoice();review.replaceChildren(el('h2','',root.EDU_GUIDED_ENGINE.titles[i]),el('p','','Bu adım tamamlandı. Geri inceleme kayıtları değiştirmez.'));for(const e of state.events.filter(e=>e.stage===state.completed[i])){if(e.data?.text)review.append(el('p','',e.data.text));else if(e.stage==='experiment')review.append(el('p','',e.data.minutes+' sanal dakika · '+((e.data.after.energy-e.data.before.energy)*1000).toFixed(3)+' Wh artış'))}review.append(btn('→ Kaldığım adıma dön',()=>{reviewIndex=null;layout()}));layout()}
 function layout(){const p=phases[state.stage]||'finish',reviewing=reviewIndex!==null;stage.dataset.phase=reviewing?'review':p;stage.dataset.step=state.stage||'finish';phase.textContent=reviewing?'TEKRAR İNCELE':groups[p];heading.textContent=reviewing?root.EDU_GUIDED_ENGINE.titles[reviewIndex]:state.complete?'Ders adımlarını tamamladın':root.EDU_GUIDED_ENGINE.titles[state.index];hint.textContent=reviewing?'Tamamlanan adımları kayıt kaybı olmadan incele.':p==='learn'?'Sahneyi gözlemle, öğretmenin açıklamasını oku veya dinle.':p==='practice'?'Tahminini gerçek sanal deneyle karşılaştır.':p==='quiz'?'Her soruda doğru gerekçeye ulaş.':'Kendi hızında, adım adım öğren.';
 welcome.hidden=reviewing||p!=='welcome';columns.hidden=reviewing||!['learn','practice'].includes(p);teach.hidden=p!=='learn';columns.classList.toggle('edu-practice-columns',p==='practice');task.hidden=reviewing;review.hidden=!reviewing;extras.hidden=reviewing;prev.disabled=state.completed.length===0||reviewing&&reviewIndex===0;next.hidden=reviewing||!primary;next.disabled=reviewing||!primary;stepCount.textContent=state.completed.length+' / 9 adım';status.textContent=state.notice;progress.value=state.completed.length;
 path.replaceChildren();root.EDU_GUIDED_ENGINE.titles.forEach((t,i)=>{const b=btn((i<state.index?'✓ ':'')+t,()=>openReview(i));b.disabled=i>=state.index;b.classList.toggle('done',i<state.index);if(i===state.index)b.setAttribute('aria-current','step');path.append(b)});
 fixed?.update();const visiblePhase=reviewing?null:p;if(activePhase!==visiblePhase){activePhase=visiblePhase;if(['learn','practice'].includes(visiblePhase))redraw()}
 }
 return Object.freeze({update(s,primaryAction){const old=state;state=s;primary=primaryAction||null;if(old&&old.stage==='narration'&&s.stage!=='narration')stopVoice();if(primary){next.textContent=primary.textContent;primary.hidden=true}else next.textContent='İlerle →';layout()},focusPart(id,force=false){if(id===part&&!force)return;part=id;focusPart(id)},focusRichPart:id=>fixed?.focusRichPart(id)===true,currentRichPart:()=>fixed?.currentRichPart()||null,feedback,review:openReview});
}
root.EDU_GOLDEN_SHELL=Object.freeze({phases,groups,mount});
})(typeof window==='object'?window:globalThis);
