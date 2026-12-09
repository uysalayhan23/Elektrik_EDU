'use strict';
(function(){
const C=window.EDU_CGI,FC=10.76391,distances=[10,20,30,40,50];
function initial(){return {cm:20,I:40,angle:0,ambient:0,shadow:false,lamp:false,warm:false,power:false,battery:true,checked:false,ready:false,hold:null,unit:'lx',bl:false,analog:false,scene:'lab',cut:false,safe:false}}
function physics(s){const r=s.cm/100,cos=s.angle===90?0:Math.max(0,Math.cos(s.angle*Math.PI/180)),direct=s.lamp&&!s.shadow?s.I*cos/(r*r):0;return {r,cos,direct,total:direct+s.ambient}}
function display(s){if(!s.power||!s.battery)return null;if(s.hold)return {...s.hold,held:true};if(!s.ready||s.lamp&&!s.warm)return {pending:true};const lx=physics(s).total,v=s.unit==='fc'?lx/FC:lx;let factor=v>=10000?100:v>=1000?10:1,scaled=Math.round(v/factor*10)/10;if(scaled>=1000&&factor<100){factor*=10;scaled=Math.round(v/factor*10)/10}return scaled>=1000?{overflow:true}:{value:scaled,factor,unit:s.unit,lx:scaled*factor*(s.unit==='fc'?FC:1),held:false}}
function eligible(s){const d=display(s);return !!(s.safe&&s.checked&&s.battery&&s.power&&s.lamp&&s.warm&&s.ready&&!s.hold&&!s.analog&&s.unit==='lx'&&s.I===40&&s.angle===0&&s.ambient===0&&!s.shadow&&distances.includes(s.cm)&&d&&!d.pending&&!d.overflow)}
function record(s,rows){if(!eligible(s))return rows;const d=display(s);return {...rows,[s.cm]:{lx:d.lx,ideal:physics(s).total,value:d.value,factor:d.factor}}}
function point(a,p,n,col){a.push(...p,...col);(a.normals||(a.normals=[])).push(...n)}
function mark(a,x,y,z,w,h,col){for(const p of [[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]])point(a,p,[0,0,1],col)}
function digits(a,str,x,y,z,scale,col){const glyph={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg','-':'g','.':'p'},seg={a:[0,.082,.079,.017],b:[.039,.041,.017,.069],c:[.039,-.041,.017,.069],d:[0,-.082,.079,.017],e:[-.039,-.041,.017,.069],f:[-.039,.041,.017,.069],g:[0,0,.079,.017],p:[.035,-.082,.019,.019]};for(const [i,ch] of [...str].entries())for(const k of glyph[ch]||''){const [dx,dy,w,h]=seg[k];mark(a,x+((i-(str.length-1)/2)*.135+dx)*scale,y+dy*scale,z,w*scale,h*scale,col)}}
function rotateMesh(a,x,y,ang){const c=Math.cos(ang),s=Math.sin(ang);for(let i=0,j=0;i<a.length;i+=6,j+=3){const X=a[i]-x,Y=a[i+1]-y,nx=a.normals[j],ny=a.normals[j+1];a[i]=x+X*c-Y*s;a[i+1]=y+X*s+Y*c;a.normals[j]=nx*c-ny*s;a.normals[j+1]=nx*s+ny*c}return a}
function append(a,b){for(const v of b)a.push(v);for(const n of b.normals)(a.normals||(a.normals=[])).push(n)}
function geometry(s,t=0){
 const a=[],B=(...p)=>C.box(a,...p),Y=(...p)=>C.cylinder(a,...p),T=(p,r,c)=>C.tube(a,p,r,c,12),steel=[.72,.76,.80],navy=[.12,.26,.40],dark=[.08,.13,.18],white=[.90,.93,.94],gold=[.90,.72,.30],green=[.15,.43,.29],lampCol=s.lamp?[1,.86,.44]:[.56,.59,.61],d=display(s),ph=physics(s);
 if(s.scene==='device'){
 B(0,-.12,0,8,.24,4.5,[.61,.68,.72]);B(0,1.62,0,1.85,2.7,.55,navy);B(0,1.62,.30,1.62,2.43,.12,dark);
 if(s.cut){B(0,1.60,.40,1.46,2.25,.09,green);B(0,1.4,.48,.42,.36,.10,dark);for(let i=0;i<8;i++){B(-.30+i*.085,1.66,.48,.035,.11,.035,gold);B(-.30+i*.085,1.14,.48,.035,.11,.035,gold)}
 for(let i=0;i<5;i++)T([[-.61,2.55-i*.22,.48],[-.30,2.55-i*.22,.48],[-.30,1.4+i*.035,.48]],.012,gold);
 for(let i=0;i<2;i++){Y(-.36+i*.72,.65,.49,.17,.57,s.battery?steel:[.45,.39,.34],32);Y(-.36+i*.72,.96,.49,.08,.05,gold)}
 B(0,2.55,.49,.45,.35,.09,[.14,.20,.28]);B(0,2.55,.55,.24,.20,.04,[.31,.48,.65]);
 B(2.20,1.62,0,1.72,2.55,.18,navy);B(2.20,1.62,.11,1.42,.47,.06,[.65,.78,.57]);C.ellipsoid(a,2.20,2.48,.13,.48,.48,.14,white);
 }else{C.ellipsoid(a,0,2.52,.38,.51,.51,.16,steel);C.ellipsoid(a,0,2.52,.49,.43,.43,.13,white);B(0,1.74,.39,1.40,.53,.06,s.bl?[.78,.91,.64]:[.53,.67,.50]);
 if(s.analog){const v=d&&!d.pending&&!d.overflow?Math.min(1,d.lx/4000):0;for(let i=0;i<=20;i++){const u=Math.PI*(.15+i*.7/20);mark(a,.55*Math.cos(u),1.63+.28*Math.sin(u),.425,.018,.045,dark)}T([[0,1.62,.43],[.48*Math.cos(Math.PI*(.85-.7*v)),1.62+.26*Math.sin(Math.PI*(.85-.7*v)),.43]],.013,[.8,.18,.12])}
 else if(d)digits(a,d.pending||d.overflow?'---':d.value.toFixed(1),0,1.76,.427,1.65,dark);
 for(const [x,y,col] of [[-.42,1.16,[.74,.24,.15]],[.42,1.16,steel],[-.42,.73,steel],[.42,.73,steel]])B(x,y,.39,.53,.25,.12,col)}
 return a}
 const sy=3.9-6*ph.r,ly=3.9;
 B(0,-.12,0,9,.24,5,[.61,.68,.72]);B(0,.30,0,7,.14,3.6,[.50,.39,.27]);
 B(-2.65,.43,0,1.1,.18,1.0,dark);T([[-2.65,.50,0],[-2.65,4.15,0],[-1.3,4.3,0],[0,4.3,0]],.075,steel);Y(-2.65,2.0,0,.12,.18,dark);
 Y(0,ly+.18,0,.48,.24,navy,48);Y(0,ly+.035,0,.40,.07,lampCol,48);Y(0,ly+.32,0,.19,.18,steel,32);
 const b=[],theta=s.angle*Math.PI/180;C.box(b,0,sy-.22,0,.72,.40,.72,navy);C.cylinder(b,0,sy-.05,0,.28,.10,steel,40);C.cylinder(b,0,sy-.012,0,.23,.024,white,48);C.box(b,0,sy-.25,.38,.48,.17,.04,s.bl?[.77,.91,.65]:[.48,.62,.47]);if(d&&!d.pending&&!d.overflow)digits(b,d.value.toFixed(1),0,sy-.25,.405,.53,dark);append(a,rotateMesh(b,0,sy,theta));
 T([[1.1,.38,0],[1.1,sy-.25,0],[.30*Math.cos(theta)+.25*Math.sin(theta),sy+.30*Math.sin(theta)-.25*Math.cos(theta),0]],.045,steel);B(1.1,.43,0,.75,.12,.65,dark);
 B(1.72,(ly+sy)/2,-.30,.09,ly-sy,.075,gold);for(let i=0;i<=s.cm/5;i++)B(1.68,ly-i*.3,-.30,.15,.016,.08,dark);
 if(s.shadow)B(0,(ly+sy)/2,0,.95,.055,.95,[.26,.31,.36]);
 if(s.lamp){const stop=s.shadow?(ly+sy)/2+.04:sy+.025;for(let i=0;i<9;i++){const ang=i*2*Math.PI/9,u=i===0?0:.16;T([[u*Math.cos(ang),ly-.015,u*Math.sin(ang)],[u*Math.cos(ang)*.65,stop,u*Math.sin(ang)*.65]],.009,[.97,.78,.20])}const frac=(t*.8)%1;if(ly-stop>.10)Y(0,ly-(ly-stop)*frac,0,.024,.05,[1,.91,.50],32)}
 T([[0,sy,0],[-.58*Math.sin(theta),sy+.58*Math.cos(theta),0]],.018,[.18,.67,.58]);return a
}
function create(canvas,status){return C.create(canvas,status,geometry,s=>({target:s.scene==='device'?1.55:2.15,plane:0,x:5,z:2.5,shadow:true}))}
window.EDU_R15_MODEL={FC,distances,initial,physics,display,eligible,record,geometry,create};
})();
