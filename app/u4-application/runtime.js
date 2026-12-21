(()=>{"use strict";
const D=window.EDU_U4_APPLICATION[0],$=id=>document.getElementById(id);
const s={mode:"series",closed:false,step:0,records:[],answers:{}};let renderer=null,renderFailed=false;
try{const saved=JSON.parse(localStorage.getItem("edu-u4-application-rebuilt-v2")||"null");if(Array.isArray(saved?.records))s.records=saved.records.slice(-80);if(saved?.answers&&typeof saved.answers==="object")s.answers=saved.answers}catch{}
const steps=D.sections;
const themeMap={original:{accent:"#1765a6",page:"#f2f7fc",ink:"#173c54",soft:"#e8f1ff"},blue:{accent:"#1765a6",page:"#f2f7fc",ink:"#173c54",soft:"#e8f1ff"},purple:{accent:"#7047a6",page:"#f8f5fd",ink:"#382b50",soft:"#f0eafd"},amber:{accent:"#96600f",page:"#fcf8f0",ink:"#443523",soft:"#fff1d6"},dark:{accent:"#80d8c6",page:"#15262d",ink:"#e8f0f3",soft:"#273e45"},pastelRose:{accent:"#a95776",page:"#fdf6f8",ink:"#503841",soft:"#f9e9ef"}};
function theme(name){const t=themeMap[name]||themeMap.original,r=document.documentElement;for(const [k,v]of Object.entries({"--theme-primary":t.accent,"--theme-bar":t.accent,"--theme-link":"#fff","--theme-surface":"#fff","--theme-panel":t.ink,"--line":"#d6e2e4","--bg":t.page,"--ink":t.ink,"--soft":t.soft,"--green":t.accent}))r.style.setProperty(k,v);document.body.dataset.eduTheme=themeMap[name]?name:"original"}
try{theme(localStorage.getItem("elektrik-edu-ui-theme-v1")||"original")}catch{theme("original")}
window.addEventListener("message",e=>{if(e.source===parent&&e.data?.type==="edu:theme-update")theme(e.data.name)});
function calc(){const V=s.closed?12:0,R=24;let req,current,volts;
if(s.mode==="series"){req=5*R;current=V/req;volts=Array(5).fill(V/5)}
else if(s.mode==="parallel"){req=R/5;current=V/req;volts=Array(5).fill(V)}
else{const ia=V/(2*R),ib=V/(3*R);req=V?V/(ia+ib):7.2;current=ia+ib;volts=[ia*R,ia*R,ib*R,ib*R,ib*R]}
return{req,current,volts,amps:volts.map(v=>v/R)}}
function svgDiagram(c){const paths=[],lamps=[];if(s.mode==="series"){paths.push("M95 55H150","M205 55H245","M300 55H340","M395 55H435","M490 55H530","M585 55H635V190H95V150","M95 105V55");[177,272,367,462,557].forEach((x,i)=>lamps.push([x,55,i]))}
else if(s.mode==="parallel"){paths.push("M95 55H635","M95 190H635","M95 55V104","M95 150V190","M635 55V190");[180,275,370,465,560].forEach((x,i)=>{paths.push("M"+x+" 55V104","M"+x+" 150V190");lamps.push([x,127,i])})}
else{paths.push("M95 55H635","M95 190H635","M95 55V104","M95 150V190","M635 55V190");const branch=(x,ys,offset)=>{let y0=55;ys.forEach((y,i)=>{paths.push("M"+x+" "+y0+"V"+(y-21));lamps.push([x,y,offset+i]);y0=y+21});paths.push("M"+x+" "+y0+"V190")};branch(270,[91,151],0);branch(500,[77,122,167],2)}
const lampSvg=lamps.map(([x,y,i])=>'<circle cx="'+x+'" cy="'+y+'" r="21" fill="'+(s.closed?"#ffe38a":"#fff")+'" stroke="#24677d" stroke-width="4"/><text x="'+(x-13)+'" y="'+(y+6)+'" font-size="14" fill="#183b50">L'+(i+1)+'</text>').join("");
const switchSvg=s.closed?'<path d="M95 104V150" stroke="#198754" stroke-width="5"/>':'<path d="M95 104L118 125" stroke="#3a5260" stroke-width="4"/>';
return '<svg viewBox="0 0 720 235" role="img" aria-label="Beş yüklü '+s.mode+' bağlantı şeması"><g fill="none" stroke="#273f4a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">'+paths.map(d=>'<path d="'+d+'"/>').join("")+'</g>'+switchSvg+'<text x="22" y="135" font-size="17" fill="#183b50">12 V</text>'+lampSvg+'</svg>'}
function persist(){try{localStorage.setItem("edu-u4-application-rebuilt-v2",JSON.stringify({records:s.records,answers:s.answers}))}catch{}}
function renderRecords(){$("recordings").textContent=s.records.map((x,i)=>"Gözlem "+(i+1)+": "+x.modeLabel+" · R="+x.req.toFixed(1)+" Ω · I="+x.current.toFixed(3)+" A").join("  |  ")}
function update(){
 const c=calc();$("req").textContent=c.req.toFixed(1)+" Ω";$("current").textContent=c.current.toFixed(3)+" A";
 $("loadValues").textContent=c.volts.map((v,i)=>"L"+(i+1)+" "+v.toFixed(1)+" V").join(" · ");
 $("diagram").innerHTML=svgDiagram(c);$("switch").checked=s.closed;
 const m={series:"seri",parallel:"paralel",mixed:"karma"}[s.mode];
 $("caption").textContent=steps[s.step].label+" — "+steps[s.step].text;
 $("cue").textContent=steps[s.step].text;$("stepCount").textContent=(s.step+1)+" / "+steps.length;
 $("progress").textContent="Anlatım "+(s.step+1)+" / "+steps.length;
 document.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===s.mode)));
 if(renderer&&!renderFailed){try{renderer.draw({mode:s.mode,closed:s.closed,values:c},{...window.EDU_R28_PBR.presets.iso,distance:7});$("renderStatus").hidden=true;$("fallback").hidden=true}catch(e){renderFailed=true;$("renderStatus").textContent="3B görünüm açılamadı; etkileşimli devre şeması gösteriliyor.";$("fallback").innerHTML=svgDiagram(c);$("fallback").hidden=false}}
 else if(renderFailed){$("fallback").innerHTML=svgDiagram(c)}
 window.parent.postMessage({type:"edu:shared-controls-state",progress:s.step,max:steps.length-1,text:(s.step+1)+" / "+steps.length+" · "+steps[s.step].label,disabled:{prev:s.step===0,next:false}},"*");
}
document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{s.mode=b.dataset.mode;update()});
$("switch").onchange=e=>{s.closed=e.target.checked;update()};
$("record").onclick=()=>{const c=calc();s.records.push({mode:s.mode,modeLabel:{series:"Seri",parallel:"Paralel",mixed:"Karma"}[s.mode],req:c.req,current:c.current,closed:s.closed});s.records=s.records.slice(-80);persist();$("recordStatus").textContent="Kaydedildi · "+s.records.length+" gözlem";renderRecords()};
$("play").onclick=()=>{if($("speak"))$("speak").click()};
$("closeQuiz").onclick=()=>$("quiz").close();
window.addEventListener("message",e=>{if(e.source!==parent||e.data?.type!=="edu:shared-control")return;const a=e.data.action;if(a==="prev"){s.step=Math.max(0,s.step-1);update()}else if(a==="next"){if(s.step<steps.length-1){s.step++;update();if(s.step===steps.length-1&&!$("quiz").open)$("quiz").showModal()}else $("quiz").showModal()}else if(a==="play")$("play").click();else if(a==="stop"&&$("stop"))$("stop").click()});
D.questions.forEach((q,i)=>{const box=document.createElement("div");box.className="question";const title=document.createElement("strong");title.textContent=(i+1)+". "+q.q;box.append(title);q.a.forEach((a,j)=>{const b=document.createElement("button");b.type="button";b.textContent=a;b.onclick=()=>{box.querySelectorAll("button").forEach(x=>x.disabled=true);const ok=j===q.ok;s.answers[i]=ok;const note=document.createElement("p");note.textContent=(ok?"Doğru. ":"Bir kez daha düşün. ")+q.why;box.append(note);$("score").textContent=Object.values(s.answers).filter(Boolean).length+" / "+D.questions.length+" doğru";persist()};box.append(b)});$("questions").append(box)});
if(window.EDU_GUIDED_AUDIO?.attach)try{window.EDU_GUIDED_AUDIO.attach({show(){},current(){return s.step},cancel(){},voiceIds:{repeat:"speak",pause:"pause",resume:"resume",stop:"stop"},host:"#voiceStatus"})}catch(e){$("recordStatus").textContent="Sesli anlatım açılamadı; metin ve deney kullanılabilir."}
try{renderer=window.EDU_R28_PBR.create($("scene"),x=>{$("renderStatus").textContent=x},window.EDU_U4_MODEL.geometry,()=>({target:.55}))}catch(e){renderFailed=true;$("renderStatus").textContent="3B görünüm açılamadı; etkileşimli devre şeması gösteriliyor.";$("fallback").innerHTML=svgDiagram(calc());$("fallback").hidden=false}
renderRecords();update();
})();