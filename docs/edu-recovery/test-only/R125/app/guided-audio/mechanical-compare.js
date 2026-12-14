'use strict';
(function(){
const W=window;
const palettes={
21:[[.68,.74,.78],[.12,.18,.22]],22:[[.65,.71,.75],[.43,.49,.54]],23:[[.67,.73,.77],[.43,.48,.53],[.77,.53,.22]],24:[[.67,.73,.76]],25:[[.70,.77,.80],[.42,.49,.54]],26:[[.68,.75,.80],[.38,.46,.52]],27:[[.68,.75,.80],[.56,.64,.69]]};
function materialize(mesh,id){
 if(id===28)return mesh;
 // Explicit model palette entries for known metal faces; other faces use matte dielectric.
 // These are illustrative surface parameters, not measured material constants.
 const colors=palettes[id]||[],material=[];
 for(let i=0;i<mesh.length;i+=6){const c=mesh.slice(i+3,i+6),k=colors.findIndex(p=>p.every((v,j)=>Math.abs(v-c[j])<1e-8));material.push(k<0?0:1,k<0?.72:k===0?.30:.48)}
 mesh.material=material;return mesh;
}
function definitions(id){
 const M=W['EDU_R'+id+'_MODEL'],P=W.EDU_R28_PBR;if(!M||!P)return null;
 const I=()=>M.initial(),make=(title,explain,unit,a,b,value,labels,motion)=>({title,explain,unit,a,b,value,labels,motion});
 let cases,target,distance=10;
 switch(id){
 case 21:{target=1.15;const s={...I(),safe:true},run=(x,t)=>{let q={...x,stage:'setup',phase:0};for(let i=0;i<4;i++)q=M.advance(q);return M.tick(q,M.cycles*t)};const a=run(s,1),b=run({...s,compensate:false},1);
 cases=[make('Kesme payı: telafi etkisi','Testere kesme genişliğinin yarısını telafi etmek, ideal sol parçanın hedef boyda kalmasını sağlar. Kesme genişliği sıfır değildir.','mm',a,b,x=>M.plan(x).left,['Telafili','Telafisiz'],run),
 make('Markalama sapması','Aynı kesme payında markanın 1 mm kayması, ideal kalan boyu aynı miktarda değiştirir.','mm',a,run({...s,error:1},1),x=>M.plan(x).left,['Sapma yok','+1 mm markalama'],run)];break;}
 case 22:{target=2;const s={...I(),safe:true,progress:1};
 cases=[make('Cetvel: başlangıç değeri','Cetvel sıfırdan başlamadığında iki uç değerinin farkı alınmalıdır. Aynı çekiç ölçülür.','mm',{...s,offset:20},{...s,offset:20,subtract:false},x=>M.measure(x).value,['Başlangıç çıkarıldı','Yalnız son değer okundu']),
 make('Kumpas: sıfır düzeltmesi','Sap genişliği aynı; sıfır sapması düzeltilmediğinde ham okuma farklıdır.','mm',{...s,field:2,tool:'caliper',correct:true},{...s,field:2,tool:'caliper',correct:false},x=>M.measure(x).value,['Düzeltilmiş','Ham okuma'])];break;}
 case 23:{target=1.4;const s={...I(),safe:true,cut:true};const run=(x,t)=>M.tick({...x,turns:0},x.turns*t);
 cases=[make('Mengenede vida adımı','Aynı tur sayısında daha büyük adım daha fazla doğrusal hareket üretir. Kesit, vida ve çene ilişkisini gösterir.','mm',{...s,turns:2},{...s,pitch:6,turns:2},x=>M.physics(x).gap,['4 mm adım / 2 tur','6 mm adım / 2 tur'],run),
 make('Parça ve takoz teması','Daha kalın takoz çeneyi önce durdurabilir; iş parçasıyla temas gerçekleşmeyebilir. Model sıkma kuvveti hesaplamaz.','mm',{...s,placement:'shim',shim:30,turns:12.5},{...s,placement:'shim',shim:40,turns:10},x=>M.physics(x).partGap,['Eş kalınlıkta takoz','Daha kalın takoz'],run)];break;}
 case 24:{target=1.7;const s={...I(),safe:true,cutaway:true};const run=(x,t)=>{let q={...x,stage:'setup',phase:0};for(let i=0;i<3;i++)q=M.advance(q);return M.tick(q,M.physics(q).cycles*t)};
 cases=[make('Testere: strok uzunluğu','Bu ideal eğitim modelinde kısa strok, aynı kesim için daha çok çevrim gerektirir. Bu değer gerçek üretim süresi değildir.','çevrim',run(s,1),run({...s,stroke:100},1),x=>M.physics(x).cycles,['200 mm strok','100 mm strok'],run),
 make('Testere: kesme genişliği','Aynı hedef ve telafi kapalıyken daha geniş kesme aralığı kalan boyu azaltır.','mm',run({...s,compensate:false},1),run({...s,compensate:false,kerf:2},1),x=>M.plan(x).left,['1 mm kesme genişliği','2 mm kesme genişliği'],run)];break;}
 case 25:{target=2;const s={...I(),safe:true,clamped:true,ppe:true,toolOK:true,cut:true};const run=(x,t)=>M.tick(M.start({...x,stage:'setup',time:0,depth:0,turns:0}),2*t);
 cases=[make('Matkap: ilerleme hızı','Aynı ideal mil devrinde tur başına ilerleme artarsa iki saniyedeki derinlik artar. Model gerçek kesme kuvveti veya uygun işleme parametresi vermez.','mm',run(s,1),run({...s,feed:.2},1),x=>x.depth,['0,10 mm/tur','0,20 mm/tur'],run),
 make('Matkap: aktarma oranı','Motor devri aynı kalırken aktarma oranı arttığında ideal mil devri azalır.','dev/dak',run(s,1),run({...s,ratio:4},1),x=>M.rates(x).rpm,['2:1','4:1'],run)];break;}
 case 26:{target=1.25;const s={...I(),view:'mark',flags:Array(6).fill(true)};const run=(x,t)=>M.tick(M.start({...x,stage:'setup',progress:0}),t);
 cases=[make('Merkez işaretleme: konum sapması','İdeal hedef merkezinden uzaklaşmak konum hatasını büyütür. Bu yalnız sanal işaretleme incelemesidir.','mm',run(s,1),run({...s,x:53},1),x=>M.measure(x).error,['Merkez','3 mm yanal sapma'],run),
 make('Kenar payı','Aynı Ø10 mm daire, parçanın kenarına yaklaştıkça daha az kenar payı bırakır.','mm',run(s,1),run({...s,z:7},1),x=>M.measure(x).edge,['Orta hat','Kenara daha yakın'],run)];break;}
 case 27:{target=1.9;const s={...I(),flags:Array(6).fill(true),cut:true};const run=(x,t)=>{let q={...x,stage:'setup',pilot:0,ring:0,release:0,approach:0,turns:0,time:0};q=M.advance(M.advance(M.advance(q)));q=M.tick(q,100);q=M.advance(q);return M.tick(q,1+M.measure(q).eta*t)};
 cases=[make('Panç: kesme halkası','Dış çap aynı, kesme halkası kalınlaştıkça çıkarılan ideal halka alanı artar.','mm²',run(s,1),run({...s,k:2},1),x=>M.measure(x).B,['1 mm halka','2 mm halka'],run),
 make('Panç: ayrılan parça çapı','Aynı dış çapta daha geniş kesme halkası, içeride kalan ideal parça çapını azaltır.','mm',run(s,1),run({...s,k:2},1),x=>M.measure(x).d,['1 mm halka','2 mm halka'],run)];break;}
 case 28:{target=2.3;distance=7.4;const s={...I(),flags:Array(6).fill(true)},run=(x,t)=>M.tick({...x,turns:0},x.turns*t);
 cases=[make('Vida: aynı ilerleme, farklı adım','6 mm ideal ilerleme için daha büyük adım daha az tur gerektirir. Bu sonuç sıkma torku veya dayanım değildir.','tur',{...s,pitch:1,turns:6},{...s,pitch:2,turns:3},x=>x.turns,['1 mm adım','2 mm adım'],run),
 make('Vida: aynı tur, farklı ilerleme','Aynı iki turda ilerleme vida adımıyla orantılıdır.','mm',{...s,pitch:1,turns:2},{...s,pitch:2,turns:2},x=>M.physics(x).travel,['1 mm adım','2 mm adım'],run)];break;}
 default:return null;
 }
 const geometry=x=>materialize(M.geometry(x,0),id);
 const rendererModel={geometry,create(canvas,status){return P.create(canvas,status,geometry,()=>({target}))}};
 return {M:rendererModel,view:{yaw:.45,pitch:-.35,distance,ortho:false},cases};
}
W.EDU_MECHANICAL_COMPARE={definitions,materialize};
})();
