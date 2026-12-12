'use strict';
(function(){
const C=window.EDU_CGI;
const views=[
{yaw:-.22,pitch:.49,distance:11.2,x:0,y:1.12,z:-.75},
{yaw:-.12,pitch:.28,distance:6.2,x:-1.85,y:1.62,z:-1.35},
{yaw:.12,pitch:.22,distance:6.9,x:3.35,y:1.45,z:-3.75},
{yaw:-.19,pitch:.35,distance:6.6,x:-2.9,y:1.15,z:-.5},
{yaw:.12,pitch:.40,distance:7.5,x:3.75,y:.87,z:-2.75}
];
const extra=[
'Burada sol taraftaki montaj tezgâhını ve sağındaki ölçüm tezgâhını görüyoruz. Montajda parçaların doğru konumlandırılması ve bir ürünün ortaya çıkması önemlidir. Ölçümde ise bir soruya cevap ararız. Örneğin bir devrenin gerilimi değişince sonucunun nasıl değiştiğini araştırabiliriz. Bu modelde örnek eğitim devresi enerjisizdir; gerçek bağlantı yapmıyoruz. İki ortamın da ortak noktası güvenli hazırlıktır.',
'Önce tezgâh aydınlatmasına bakalım. Yeterli ışık, küçük parçaların işaretlerini ayırt etmemizi kolaylaştırır. Sonra duvardaki havalandırma fanını inceleyeceğiz. Düğmelerle ışığı ve fanı ayrı ayrı çalıştırabilirsin. Fanın dönüşü yalnız havalandırma fikrini gösteriyor; gerçek hava debisini ya da duman emişini ölçmüyor. Elektrik tesisatı ve ölçü aletinin uygunluğu da öğretmen tarafından kontrol edilir.',
'Acil durumda herkesin güvenli bir yoldan ortamı terk edebilmesi gerekir. Çıkışın önünde malzeme depolamıyoruz. Yangın söndürücünün yeri ve ilk yardım dolabının yeri ayrı ayrı bilinir. Bu malzemelerin bulunması, öğrencinin tek başına müdahale etmesi gerektiği anlamına gelmez. Gerçek durumda öğretmenin ve acil durum planının yönlendirmesine uyulur.',
'Bir işi bitirdiğimizde, bir sonraki kişinin de güvenli bir ortam bulmasını isteriz. Yerdeki aleti fark etmeyen biri takılabilir. Aletin belirlenen yere dönmesi yalnız düzen değil, güvenlik açısından da önemlidir. Öğretmen denetimi ayrıca gereklidir; düzgün görünen bir tezgâh, elektrikli çalışmaya başlamak için yeterli izin değildir.',
'Şimdi küçük bir neden sonuç deneyi yapalım. Diğer koşulları aynı tutup geçiş yolunu değiştireceğiz. Sence kutu geçişe konulursa açık ışık ve çalışan fan bu engeli ortadan kaldırabilir mi? Kutunun konumunu değiştir ve uyarının nasıl değiştiğini incele. Ardından sanal görevde çıkışı yeniden açık duruma getirip öğrendiklerini sorularla pekiştireceksin.'
];
const sectionMap=[[0],[1],[],[],[2]];
function narration(lesson,plan,i){return [i===0?lesson.intro:'',lesson.cues[i][1],plan[i][1],...sectionMap[i].map(j=>lesson.sections[j][1]),extra[i]].filter(Boolean).join(' ')}
function chunks(s){const sentences=s.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[s],out=[];let p='';for(const x of sentences){let t=x.trim();if(p&&p.length+t.length>235){out.push(p);p=''}p+=(p?' ':'')+t}if(p)out.push(p);return out}
const presets=[
{blocked:false,light:true,air:true,tools:true,supervisor:true},
{blocked:false,light:false,air:false,tools:true,supervisor:true},
{blocked:false,light:true,air:true,tools:true,supervisor:true},
{blocked:false,light:true,air:true,tools:false,supervisor:false},
{blocked:false,light:true,air:true,tools:true,supervisor:true}
];
const actions=[
[['wide','Genel görünüm'],['work','Montaj tezgâhı'],['measure','Ölçüm tezgâhı']],
[['light','Aydınlatmayı aç / kapat'],['air','Fanı çalıştır / durdur']],
[['exit','Acil çıkış'],['fire','Yangın söndürücü'],['aid','İlk yardım dolabı']],
[['tools','Araçları topla / dağıt'],['supervisor','Öğretmen denetimini değiştir']],
[['blocked','Çıkışın önüne kutu koy / kaldır']]
];
const closeViews={wide:views[0],work:{yaw:-.17,pitch:.40,distance:3.25,x:-3.48,y:1.03,z:-.78},measure:{yaw:.04,pitch:.30,distance:3.15,x:-.30,y:1.10,z:-.85},exit:{yaw:.10,pitch:.26,distance:4.6,x:3.9,y:1.35,z:-3.8},fire:{yaw:.08,pitch:.14,distance:3.8,x:1.95,y:1.05,z:-4.03},aid:{yaw:.06,pitch:.12,distance:3.7,x:2.72,y:1.70,z:-4.08}};
const focusViews={...closeViews,light:{yaw:-.1,pitch:.22,distance:4.6,x:-3.25,y:1.70,z:-1.18},air:{yaw:0,pitch:.12,distance:4.1,x:-.2,y:2.38,z:-4.02},tools:{yaw:-.18,pitch:.60,distance:5.5,x:-3.0,y:.60,z:.0},supervisor:{yaw:-.08,pitch:.18,distance:4.7,x:-4.65,y:.91,z:.40},blocked:views[4],safety:views[2],outlets:{yaw:0,pitch:.14,distance:5.6,x:-2.1,y:1.40,z:-4.10}};
Object.assign(focusViews,{scope:{yaw:0,pitch:.16,distance:.76,x:-.70,y:1.065,z:-1.015},supply:{yaw:0,pitch:.18,distance:.62,x:.11,y:1.049,z:-1.025},meter:{yaw:0,pitch:1.04,distance:.43,x:-.21,y:1.013,z:-.42},board:{yaw:0,pitch:.98,distance:.46,x:-3.13,y:1.045,z:-.78},vise:{yaw:-.20,pitch:.53,distance:.58,x:-3.90,y:1.05,z:-1.0}});
const focusLabels={scope:'Osiloskop',supply:'Güç kaynağı',meter:'Dijital multimetre',board:'Baskılı devre kartı',vise:'Mengene',wide:'Atölye ve deney alanı',work:'Montaj tezgâhı',measure:'Ölçüm tezgâhı',light:'Tezgâh aydınlatması',air:'Koruyucu ızgaralı fan',exit:'Acil çıkış',fire:'Yangın söndürücü',aid:'İlk yardım dolabı',tools:'Araç düzeni',supervisor:'Öğretmen denetimi',blocked:'Geçiş yolu ve kutu',safety:'Acil durum donanımı',outlets:'Duvar tesisatı ve prizler'};
// Stable paragraph IDs: each scene is matched to the actual conversational text, not old chunk indexes.
const choreography=[
 [['wide'],['wide'],['work'],['measure'],['wide'],['wide']],
 [['work',{light:false,air:false}],['light',{light:true,air:false}],['air',{air:true}],['outlets'],['safety'],['wide']],
 [['exit'],['exit'],['fire'],['aid'],['safety']],
 [['tools',{tools:false,supervisor:false}],['tools',{tools:true}],['supervisor',{supervisor:true}],['wide']],
 [['blocked',{blocked:false,light:true,air:true,tools:true,supervisor:true}],['blocked',{blocked:true}],['blocked'],['blocked'],['blocked']]
];
const narrationEvents=Object.fromEntries(choreography.flatMap((group,i)=>group.map(([focus,state],j)=>['tee-1-1-1-'+(i+1)+'-'+(j+1),{focus,state:state||{}}])));
function narrationScene(id){const e=narrationEvents[id];return e?{focus:e.focus,label:focusLabels[e.focus],view:{...focusViews[e.focus]},state:{...e.state}}:null}
const colors={wall:[.84,.86,.84],floor:[.66,.68,.66],joint:[.53,.56,.55],metal:[.54,.59,.60],dark:[.14,.19,.21],navy:[.13,.27,.34],wood:[.59,.40,.24],white:[.92,.93,.89],green:[.12,.48,.29],red:[.72,.12,.10],yellow:[.86,.65,.20],black:[.10,.12,.13],copper:[.73,.43,.22],pcb:[.12,.40,.29],silver:[.70,.72,.71],screen:[.12,.32,.29]};
function flat(o,x,y,z,w,h,d,col){let p=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([a,b,c])=>[x+a*w/2,y+b*h/2,z+c*d/2]);for(const [f,n] of [[[0,3,2,1],[0,0,-1]],[[4,5,6,7],[0,0,1]],[[0,4,7,3],[-1,0,0]],[[1,2,6,5],[1,0,0]],[[3,7,6,2],[0,1,0]],[[0,1,5,4],[0,-1,0]]])for(const i of [f[0],f[1],f[2],f[0],f[2],f[3]]){o.push(...p[i],...col);o.normals.push(...n)}}
function primitives(o){return {F:(...v)=>flat(o,...v),B:(...v)=>C.box(o,...v),T:(p,r,c,n=12)=>C.tube(o,p,r,c,n),Y:(...v)=>C.cylinder(o,...v),E:(...v)=>C.ellipsoid(o,...v)}}
function frontDisc(o,x,y,z,r,depth,color,n=32){let p=[];for(let j=0;j<n;j++){let a=2*Math.PI*j/n,b=2*Math.PI*(j+1)/n,A=[x+r*Math.cos(a),y+r*Math.sin(a),z],B=[x+r*Math.cos(b),y+r*Math.sin(b),z],AA=[A[0],A[1],z-depth],BB=[B[0],B[1],z-depth];for(let v of [[x,y,z],A,B]){o.push(...v,...color);o.normals.push(0,0,1)}for(let [v,t] of [[A,a],[AA,a],[BB,b],[A,a],[BB,b],[B,b]]){o.push(...v,...color);o.normals.push(Math.cos(t),Math.sin(t),0)}}}
// V17: distinct unpowered instrument housings and correctly scaled training objects.
// Dimensions are illustrative envelopes, not manufacturer specifications.
const deviceEnvelopes={board:[.18,.018,.13],scope:[.36,.18,.20],supply:[.25,.15,.23],meter:[.088,.038,.175],vise:[.24,.14,.18]};
function instruments(o){const {F,B,T,Y,E}=primitives(o),c=colors,ivory=[.69,.72,.71],rubber=[.085,.105,.115],glass=[.065,.105,.12];
// Oscilloscope: unlit screen, bezel, control cluster, two representative coaxial input sockets.
const x=-.70,z=-1.04,y=1.065;
B(x,y,z,.36,.18,.20,ivory);B(x,y,z+.102,.344,.163,.018,c.dark);
F(x-.066,y+.008,z+.114,.185,.116,.008,rubber);F(x-.066,y+.008,z+.120,.173,.104,.005,glass);
for(let k=0;k<3;k++){frontDisc(o,x+.091,y+.045-k*.039,z+.132,.014,.015,ivory,24);F(x+.091,y+.05-k*.039,z+.134,.004,.008,.003,rubber)}
for(let k=0;k<2;k++){frontDisc(o,x+.045+k*.058,y-.064,z+.135,.016,.012,c.silver);frontDisc(o,x+.045+k*.058,y-.064,z+.138,.008,.004,rubber)}
for(let j=0;j<4;j++)F(x-.138+j*.044,y-.064,z+.125,.028,.014,.009,ivory);
for(const dx of [-.13,.13])B(x+dx,.972,z,.045,.014,.14,rubber);
for(let k=0;k<7;k++)F(x+.182,y-.05+k*.015,z,.004,.006,.107,rubber);
// Bench supply: separate blank display windows, adjustment knobs and insulated output terminals. No voltage value or live connection.
const a=.11,b=-1.05,d=1.049;
B(a,d,b,.25,.15,.23,[.40,.45,.47]);B(a,d,b+.116,.237,.14,.012,ivory);
for(const dy of [.035,-.012]){F(a-.045,d+dy,b+.124,.102,.034,.007,rubber);F(a-.045,d+dy,b+.129,.093,.027,.004,glass)}
for(const dy of [.035,-.012])frontDisc(o,a+.073,d+dy,b+.143,.017,.018,rubber,28);
for(const [dx,col] of [[-.065,c.red],[0,rubber],[.065,c.green]]){frontDisc(o,a+dx,d-.054,b+.137,.015,.012,col);frontDisc(o,a+dx,d-.054,b+.141,.007,.005,rubber)}
for(const dx of [-.087,.087])B(a+dx,.972,b,.038,.013,.16,rubber);
// Handheld multimeter laid on its back; protective boot, recessed blank LCD, selector and unconnected sockets.
const mx=-.21,mz=-.42;
B(mx,.989,mz,.088,.038,.175,c.yellow);B(mx,1.007,mz,.074,.012,.157,c.dark);
F(mx,1.015,mz-.051,.059,.005,.038,rubber);F(mx,1.019,mz-.051,.050,.004,.030,glass);
Y(mx,1.021,mz+.006,.023,.010,rubber,32);F(mx,1.027,mz-.003,.005,.004,.014,ivory);
for(const dx of [-.024,0,.024]){Y(mx+dx,1.015,mz+.065,.008,.004,dx===-.024?c.red:rubber,24);Y(mx+dx,1.018,mz+.065,.004,.002,rubber,24)}
// Loose probes: visible metal tips and insulating finger guards, disconnected from all instruments.
for(const [px,pz,col] of [[-.43,-.31,c.red],[-.54,-.35,rubber]]){T([[px,1.000,pz-.065],[px,1.000,pz-.008]],.007,col,12);T([[px,1.000,pz-.008],[px,1.000,pz+.036]],.003,c.silver,12);T([[px,1.000,pz-.014],[px,1.000,pz-.007]],.011,col,16);T([[px,1.000,pz-.065],[px-.035,.976,pz-.12],[px-.09,.976,pz-.13],[px-.13,.976,pz-.08]],.0035,col,12);T([[px-.13,.976,pz-.08],[px-.13,.976,pz-.055]],.006,col,12)}
}
function assemblyDetail(o){const {F,B,T,Y}=primitives(o),c=colors;
// 180 x 130 mm illustrative PCB on four standoffs; pads and tracks are decorative, not a netlist.
const x=-3.13,z=-.78,y=1.026;
B(x,y,z,.18,.018,.13,c.pcb);for(const dx of [-.076,.076])for(const dz of [-.052,.052]){Y(x+dx,1.011,z+dz,.005,.014,c.silver,16);Y(x+dx,1.038,z+dz,.004,.005,c.silver,16)}
B(x,1.045,z,.061,.016,.025,c.black);
for(let j=0;j<6;j++)for(const dz of [-.028,.028]){F(x-.025+j*.010,1.037,z+dz,.006,.003,.009,c.copper);F(x-.025+j*.010,1.039,z+dz*.65,.003,.003,.015,c.silver)}
for(const dx of [-.047,.047])for(const dz of [-.026,.026]){B(x+dx,1.041,z+dz,.013,.008,.006,[.30,.26,.21]);F(x+dx-.006,1.039,z+dz,.004,.004,.006,c.silver);F(x+dx+.006,1.039,z+dz,.004,.004,.006,c.silver)}
// Representative bench vise: base, fixed and moving jaws, open gap and screw handle.
const vx=-3.90,vz=-1.04;
B(vx,.990,vz,.24,.036,.18,c.metal);B(vx,1.037,vz-.044,.20,.056,.084,c.navy);B(vx,1.037,vz+.053,.15,.056,.061,c.navy);
for(const dz of [-.031,.038]){B(vx,1.078,vz+dz,.14,.035,.019,c.metal);for(let i=0;i<8;i++)F(vx-.060+i*.017,1.078,vz+dz+(dz<0?.011:-.011),.002,.025,.003,c.dark)}
T([[vx,1.027,vz+.08],[vx,1.027,vz+.14]],.011,c.silver,20);T([[vx-.075,1.027,vz+.14],[vx+.075,1.027,vz+.14]],.006,c.silver,16);Y(vx-.075,1.027,vz+.14,.010,.015,c.silver,16);Y(vx+.075,1.027,vz+.14,.010,.015,c.silver,16)
}

let fixed;
function staticRoom(){if(fixed)return fixed;const o=[];o.normals=[];let {F,B,T,Y,E}=primitives(o),c=colors;
F(0,-.12,0,12,.24,9,c.floor);F(-1.5,1.65,-4.45,9,3.3,.20,c.wall);F(5.4,1.65,-4.45,1.2,3.3,.2,c.wall);F(3.9,3,-4.45,1.8,.60,.2,c.wall);F(-5.9,1.65,0,.2,3.3,9,c.wall);
for(let x=-5.5;x<6;x+=1)F(x,.003,0,.015,.006,9,c.joint);for(let z=-4;z<4.5;z+=1)F(0,.004,z,12,.006,.015,c.joint);
for(const [x,w] of [[-1.5,9],[5.4,1.2]])F(x,.11,-4.32,w,.22,.08,c.dark);F(-5.77,.11,0,.07,.22,9,c.dark);
for(const x of [2.93,4.87])B(x,1.22,-4.27,.13,2.44,.2,c.green);B(3.9,2.49,-4.27,2.05,.16,.20,c.green);F(3.9,2.79,-4.28,1.15,.32,.10,c.green);
// pictogram constructed from simple solid relief, not a certified safety sign
F(3.74,2.79,-4.218,.15,.16,.015,c.white);F(3.89,2.79,-4.217,.25,.045,.015,c.white);B(4.03,2.83,-4.217,.12,.035,.015,c.white,-.65);B(4.03,2.75,-4.217,.12,.035,.015,c.white,.65);
for(let z=-3.9;z<.8;z+=.55)for(const x of [3.03,4.77])F(x,.011,z,.065,.018,.37,c.green);
F(3.9,.008,-3.90,1.66,.01,.8,[.31,.53,.36]);
for(const x of [-3.25,-.25]){B(x,.91,-.8,2.65,.11,1.5,c.wood);F(x,.84,-.8,2.6,.08,1.45,c.dark);for(const dx of [-1.14,1.14])for(const dz of [-.62,.62]){B(x+dx,.41,-.8+dz,.09,.82,.09,c.metal);F(x+dx,.035,-.8+dz,.14,.07,.15,c.black)}F(x,.25,-1.4,2.27,.065,.08,c.metal);F(x,.60,-1.4,2.27,.055,.07,c.metal);
B(x-.76,.62,-.8,.65,.38,1.24,c.navy);for(let j=0;j<2;j++){F(x-.76,.68-j*.17,-.158,.60,.145,.035,c.metal);B(x-.76,.69-j*.17,-.123,.29,.038,.055,c.dark)}
F(x,1.77,-1.46,2.55,1.18,.06,[.46,.52,.52]);for(let i=0;i<21;i++)for(let j=0;j<9;j++)F(x-1.18+i*.118,1.25+j*.12,-1.424,.024,.024,.009,c.dark);B(x,2.40,-1.45,2.65,.07,.26,c.metal);for(let i=0;i<5;i++){F(x-1.02+i*.51,1.25,-1.39,.33,.14,.05,c.navy);F(x-1.02+i*.51,1.27,-1.355,.20,.045,.015,c.white)}
}
// Distinct, unpowered generic devices on the existing benches.
B(-3.25,.987,-.73,1.45,.035,.80,[.20,.37,.36]);assemblyDetail(o);instruments(o);
// wall services and windows
for(const x of [-4.4,-2.5,-.6]){F(x,2.88,-4.31,1.48,.64,.07,c.navy);F(x,2.88,-4.264,1.37,.53,.025,[.64,.78,.82]);F(x,2.88,-4.243,.045,.53,.02,c.white)}
F(-2.2,1.1,-4.28,4.8,.10,.08,c.white);for(const x of [-4.05,-2.55,-1.05,.45]){B(x,1.10,-4.21,.20,.19,.07,c.white);for(const dx of [-.035,.035])F(x+dx,1.1,-4.165,.02,.045,.01,c.dark)}
B(-.2,2.43,-4.24,.91,.91,.17,c.metal);F(-.2,2.43,-4.136,.75,.75,.045,c.dark);// Fixed front guard: concentric rings plus radial support bars, in front of rotating blades.
for(const rr of [.12,.20,.28,.36]){const p=Array.from({length:49},(_,j)=>{let t=2*Math.PI*j/48;return [-.2+rr*Math.cos(t),2.43+rr*Math.sin(t),-4.015]});T(p,.009,c.metal,10)}for(let j=0;j<8;j++){let t=j*Math.PI/4;T([[-.2+.095*Math.cos(t),2.43+.095*Math.sin(t),-4.015],[-.2+.39*Math.cos(t),2.43+.39*Math.sin(t),-4.015]],.012,c.metal,10)}for(const dx of [-.39,.39])for(const dy of [-.39,.39])frontDisc(o,-.2+dx,2.43+dy,-4.143,.027,.016,c.silver);
for(const x of [-3.25,-.25]){B(x,2.28,-1.24,2.1,.12,.26,c.white);F(x,2.213,-1.24,1.97,.014,.20,c.metal);for(const dx of [-.83,.83]){F(x+dx,2.29,-1.424,.11,.12,.028,c.metal);F(x+dx,2.29,-1.34,.075,.065,.18,c.metal);frontDisc(o,x+dx,2.29,-1.407,.022,.008,c.dark)}}
// extinguisher and first aid cabinet near exit, mounted to wall
B(1.96,.69,-4.2,.34,.64,.09,c.dark);Y(1.96,.82,-4.03,.165,.58,c.red,40);E(1.96,1.095,-4.03,.16,.11,.16,c.red);Y(1.96,1.23,-4.03,.06,.16,c.metal,32);B(1.96,1.34,-4.03,.29,.055,.085,c.dark);T([[2.04,1.25,-4.03],[2.21,1.18,-4.03],[2.23,.88,-4.03],[2.10,.66,-3.95]],.024,c.black);F(1.96,.82,-3.86,.16,.22,.013,c.white);
B(2.70,1.66,-4.23,.70,.61,.22,c.white);B(2.70,1.66,-4.103,.65,.56,.035,c.white);F(2.7,1.66,-4.078,.115,.36,.014,c.red);F(2.7,1.66,-4.078,.36,.115,.014,c.red);B(2.96,1.66,-4.061,.04,.13,.03,c.metal);
B(5.35,.93,-1.05,.86,1.86,1.1,c.navy);for(let j=0;j<2;j++){F(5.35,.48+j*.88,-.48,.80,.81,.045,c.metal);B(5.08,.48+j*.88,-.435,.08,.23,.05,c.dark)}
fixed=o;return o}
function mix(a,b,t){return a+(b-a)*t}
function geometry(s,t){const base=staticRoom(),o=base.slice();o.normals=base.normals.slice();const {F,B,T,Y,E}=primitives(o),c=colors;
for(const x of [-3.25,-.25]){F(x,2.207,-1.24,1.97,.018,.19,c.metal.map((v,i)=>v+([.99,.98,.86][i]-v)*(Number.isFinite(s.lightLevel)?Math.max(0,Math.min(1,s.lightLevel)):s.light?1:0)))}
// rotor lies behind guard; rotation is illustrative, no flow calculation
let ang=Number.isFinite(s.fanAngle)?s.fanAngle:0;for(let j=0;j<5;j++){let a=j*Math.PI*2/5+ang;B(-.2+.19*Math.cos(a),2.43+.19*Math.sin(a),-4.091,.31,.095,.033,c.silver,a+.24)}T([[-.2,2.43,-4.114],[-.2,2.43,-4.054]],.085,c.dark,32);
let p=Math.max(0,Math.min(1,s.boxOpen??(s.blocked?0:1))),x=p<.5?mix(3.9,5.20,p*2):5.20,z=p<.5?-3.05:mix(-3.05,-2.1,(p-.5)*2);
B(x,.32,z,.80,.64,.68,c.wood);F(x,.643,z,.80,.025,.68,[.70,.52,.34]);F(x,.657,z,.075,.015,.68,[.80,.66,.44]);F(x,.42,z+.347,.29,.14,.015,c.white);
let q=Math.max(0,Math.min(1,s.toolOpen??(s.tools?1:0))),lift=.45*Math.sin(Math.PI*q);
for(let j=0;j<3;j++){let xx=mix(-2.5+j*.35,-4.20,q),yy=mix(.075,1.012,q)+lift,zz=mix(.70+j*.09,-.25-j*.15,q);T([[xx-.22,yy,zz],[xx+.06,yy,zz]],.024,c.silver);T([[xx+.06,yy,zz],[xx+.28,yy,zz]],.043,j===1?c.red:c.navy)}
// Human-scale supervision model with bounded joint poses. Not a photorealistic actor or lip-synchronised speaker.
if(s.supervisor){const x=-4.80,z=.52;for(const dx of [-.105,.105]){T([[x+dx,.14,z],[x+dx,.72,z]],.085,c.dark);B(x+dx,.07,z+.065,.18,.13,.31,c.black)}E(x,.99,z,.22,.36,.15,c.navy);Y(x,1.365,z,.067,.095,[.73,.53,.40],24);E(x,1.56,z,.13,.18,.13,[.73,.53,.40]);const P=window.EDU_FIRST_PERFORMANCE,pose=s.teacherPose||P.motion(null,'rest',0,false),skin=[.73,.53,.40],shirt=[.77,.81,.80],hair=[.39,.40,.41];E(x,1.70,z-.018,.126,.063,.116,hair);E(x-.124,1.57,z-.005,.018,.065,.06,hair);E(x+.124,1.57,z-.005,.018,.065,.06,hair);F(x,1.29,z+.119,.15,.075,.014,shirt);for(const side of [-1,1]){const arm=P.arm(side,pose),world=p=>[p[0]+x,p[1],p[2]+z];const shoulder=world(arm.start),elbow=world(arm.elbow),wrist=world(arm.wrist);E(...shoulder,.087,.092,.087,c.navy);T([shoulder,elbow],.071,c.navy);E(...elbow,.071,.071,.071,c.navy);T([elbow,wrist],.059,c.navy);E(...wrist,.044,.042,.042,shirt);const d=wrist.map((v,i)=>(v-elbow[i])/.255),hand=wrist.map((v,i)=>v+d[i]*.055);E(...hand,.039,.065,.033,skin)}}
return o}
function speechScene(i,j){const focus={ '0:3':'work','0:4':'measure','2:0':'exit','2:3':'fire','2:4':'aid' }[i+':'+j];if(focus)return {view:closeViews[focus]};if(i===1&&j===1)return {state:{light:true,air:true}};if(i===1&&j===4)return {view:{yaw:-.1,pitch:.22,distance:4.4,x:-3.25,y:1.68,z:-1.18},state:{light:true}};if(i===1&&j===5)return {view:{yaw:0,pitch:.12,distance:4.2,x:-.2,y:2.38,z:-4.02},state:{air:true}};if(i===3&&j===0)return {state:{tools:true,supervisor:true}};if(i===4&&j===1)return {state:{blocked:true}};return null}
function create(canvas,onStatus){return C.create(canvas,onStatus,geometry,()=>({target:1.25,plane:0,x:6,z:4.5,room:true,shadow:true,stateOnly:true,workshopLighting:true}))}
window.EDU_FIRST={views,closeViews,presets,actions,narration,chunks,speechScene,narrationScene,focusViews,focusLabels,deviceEnvelopes,geometry,create};
})();