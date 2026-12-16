'use strict';
(function(g){
const $=id=>document.getElementById(id),M=g.EDUBell,old=g.scene,oldReset=g.resetMeasurement;
let active='',key='',power=true,buttons={},call=0,talk=false,unlock=false;
const clear=()=>{power=true;buttons={};call=0;talk=false;unlock=false};
const ink='#193a42',red='#9e5632',blue='#2169a5',green='#248447';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const path=(d,c=ink,w=3)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
const rect=(x,y,w,h,c='#fff')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+c+'" stroke="'+ink+'" stroke-width="1.5"/>';
const circle=(x,y,r,c='#fff')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="1.5"/>';
const tx=(x,y,t,c=ink,size=14)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Arial,sans-serif" font-size="'+size+'" fill="'+c+'">'+esc(t)+'</text>';
const dot=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+c+'"/>';
const pin=(x,y)=>circle(x,y,3);
const coil=(x,y)=>path('M'+x+' '+y+'v6q-15 6 0 12q-15 6 0 12q-15 6 0 12v6');
const svg=(d,h=300)=>'<svg viewBox="0 0 900 '+h+'" role="img" aria-label="Yalıtılmış trafo ve zil devresi teknik şeması"><rect width="900" height="'+h+'" rx="10" fill="#f7fafb"/>'+d+'</svg>';
function primary(m){return tx(110,20,'Primer')+path('M45 90V45H90',red)+rect(90,35,48,20)+path('M90 45H138 M138 45H170V70',red)+tx(114,29,'F')+circle(45,115,25)+tx(45,122,'~',ink,23)+path('M45 140V170H170V118',blue)+coil(170,70)+path('M190 72V116 M198 72V116',ink,2)+coil(222,70)+tx(198,147,'TR1')+tx(45,190,m.power?'230 V~':'0 V~')+tx(222,170,'12 V~')+tx(198,202,'Primer / sekonder ayrı',ink,12)}
function diagram(m){const ys=m.rows.map((r,i)=>80+i*102),h=Math.max(250,ys.at(-1)+65),bottom=h-32;let d=primary(m)+path('M222 70V35H280V'+ys.at(-1),red)+path('M222 118H251V'+bottom+'H855V'+ys[0],blue)+tx(280,23,'A · '+m.secondary+' V~',red)+tx(827,bottom+19,'B · dönüş',blue);
for(let i=0;i<m.rows.length;i++){const [bs,zs]=m.rows[i],y=ys[i],by=bs.length===2?[y-20,y+20]:[y],zy=zs.length===2?[y-20,y+20]:[y],c=m.rowOn[i]?green:'#687f83';
d+=path('M280 '+y+'H310 M310 '+by[0]+'V'+by.at(-1),red)+dot(280,y,red)+path('M495 '+by[0]+'V'+by.at(-1)+' M495 '+y+'H565 M565 '+zy[0]+'V'+zy.at(-1),c)+path('M785 '+zy[0]+'V'+zy.at(-1)+' M785 '+y+'H855',blue)+dot(855,y,blue);
if(bs.length>1)d+=dot(310,y,red)+dot(495,y,c);if(zs.length>1)d+=dot(565,y,c)+dot(785,y,blue);
bs.forEach((b,j)=>{const a=by[j],on=!!buttons[b];d+=path('M310 '+a+'H360',red)+pin(360,a)+pin(445,a)+path('M363 '+a+'L442 '+(on?a:a-12))+tx(402,a-16,b,ink,12)+path('M445 '+a+'H495',c)});
zs.forEach((z,j)=>{const a=zy[j],on=m.loads[z],door=z.startsWith('KO');d+=path('M565 '+a+'H620',c)+path('M720 '+a+'H785',blue);if(door)d+=rect(620,a-13,100,26,on?'#bce4ca':'white')+tx(670,a+5,z)+rect(on?688:706,a-7,14,14,on?'#3c9360':'#9ba9aa');else d+=rect(620,a-15,100,30,on?'#d1f0d8':'white')+tx(657,a+5,z)+circle(701,a,5,on?'#258c50':'#aebbbc');if(on&&!door)d+=path('M727 '+(a-6)+'q9 6 0 12 M733 '+(a-11)+'q17 11 0 22',green,2)});
d+=tx(530,y+43,m.rowOn[i]?'Kapalı yol · alıcı etkin':m.power?'Açık yol':'Besleme kesik',c,12);
}
return svg(d,h)}
function row(items){return '<div class="metrics">'+items.map(([k,v])=>'<div class="metric">'+esc(k)+'<strong>'+esc(v)+'</strong></div>').join('')+'</div>'}
function button(id,t,disabled=false){return '<button id="'+id+'" '+(disabled?'disabled':'')+'>'+esc(t)+'</button>'}
function bind(id,fn){$(id).onclick=()=>{fn();render(active)}}
function render(k){active=k;const el=$('scene');el.className='scene-content';$('toggle').hidden=true;$('faultAction').hidden=true;$('readout').hidden=true;
const type=k.slice(5),mapped=M.defs[type]?type:['intro','trafo','fuse','draw'].includes(type)?'one':null;
if(mapped){const m=M.model(mapped,buttons,power);el.innerHTML=diagram(m)+'<div class="row">'+button('bellPower','Besleme · '+(power?'etkin':'kesik'))+m.buttons.map((b,i)=>button('bellB'+i,b+' · '+(buttons[b]?'Bırak':'Bas'))).join('')+'</div>'+row([['Sekonder',m.secondary+' V~'],...Object.entries(m.loads).map(([k,v])=>[k,v?(k.startsWith('KO')?'Çekili':'Çalıyor'):(k.startsWith('KO')?'Bırakmış':'Sessiz')])])+(type==='draw'?'<p>Açık şema her iletkeni ayrı gösterir. Kapalı şemadaki tek çizgi bir güzergâhtır. Kitap: yatay işaret 60°, dikey 30°.</p>':'')+'<p class="muted">İdeal 230/12 V trafo · sanal devre. Buton durumu tıklamayla tutulur, tekrar tıklamayla bırakılır. Fiziksel üretici terminal modeli değildir.</p>';bind('bellPower',()=>power=!power);m.buttons.forEach((b,i)=>bind('bellB'+i,()=>buttons[b]=!buttons[b]));return}
if(type.startsWith('intercom')){let d=rect(30,90,165,90,'#eaf1f3')+tx(112,117,'DIŞ PANEL')+tx(112,150,'Çağrı')+rect(350,90,200,90,'#eaf1f3')+tx(450,117,'SANTRAL')+tx(450,150,call?'Daire '+call:'Beklemede')+rect(690,28,180,85,call===1?'#d0ead7':'#eaf1f3')+tx(780,56,'DAİRE 1')+tx(780,86,call===1?(talk?'Görüşme':'Çağrı'):'Beklemede')+rect(690,165,180,85,call===2?'#d0ead7':'#eaf1f3')+tx(780,193,'DAİRE 2')+tx(780,223,call===2?(talk?'Görüşme':'Çağrı'):'Beklemede')+path('M195 135H350',call?green:ink)+path('M550 115H635V70H690',call===1?green:ink)+path('M550 155H635V207H690',call===2?green:ink);
el.innerHTML=svg(d)+'<div class="row">'+button('bellCall1','Daire 1 çağır')+button('bellCall2','Daire 2 çağır')+button('bellTalk',talk?'Görüşmeyi durdur':'Görüşme',!call)+button('bellUnlock',unlock?'Kilit komutunu bırak':'Kapı açma komutu',!call)+button('bellHang','Çağrıyı bitir')+'</div>'+row([['Seçilen daire',call||'Yok'],['Kilit komutu',unlock?'Etkin':'Kesik']])+'<p class="muted">İşlev bloklarıdır, elektrik terminal şeması değildir. Gerçek ses/video akışı veya üretici pinleri modellenmez.</p>';bind('bellCall1',()=>{call=1;talk=unlock=false});bind('bellCall2',()=>{call=2;talk=unlock=false});bind('bellTalk',()=>{if(call)talk=!talk});bind('bellUnlock',()=>{if(call)unlock=!unlock});bind('bellHang',()=>{call=0;talk=unlock=false});return}
if(type==='mount'){el.innerHTML=svg(rect(70,100,120,85,'#dfe7e8')+tx(130,145,'Buat')+path('M190 142H400',ink,20)+path('M400 142Q465 142 465 207',ink,20)+rect(430,207,70,70,'#dfe7e8')+tx(465,247,'Kasa')+tx(295,110,'Düz boru')+tx(505,155,'Dirsek')+tx(320,205,'Koruyucu güzergâh'))+'<p>Temsili montaj yerleşimi: boru iletkeni korur, buat bağlantı noktasıdır. Bu çizim elektrik bağlantısı değildir.</p>';return}
if(type==='symbols'||type==='drawingtools'){const m=M.model('one',{},true);el.innerHTML=diagram(m)+'<p>Trafo, sigorta, normalde açık kontak ve zilin örnek açık şemasını incele. A4, cetvel ve gönye ile sembol hizası çalışması yap. Üretici ve kaynak sembol listesi ayrıca gereklidir.</p>';return}
throw Error('Bilinmeyen zil sahnesi '+type)}
g.scene=(k,l,p,i)=>{if(!k.startsWith('bell-')){active=key='';old(k,l,p,i);return}if(!active)old('closed',l,p,i);const id=l+':'+p;if(id!==key){clear();key=id}render(k)};
g.resetMeasurement=()=>{if(active){clear();render(active)}else oldReset()};
})(window);
