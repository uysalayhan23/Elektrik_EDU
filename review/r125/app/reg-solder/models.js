'use strict';
window.EDU_NEXT_MODEL=(function(C,PS){
const choices={reg:['series','pos5','neg5','adjP','adjN'],supply:[6,9,12],pot:[0,250,500,750,1000],range:[2,20,200],point:['C','D'],tool:['iron','hotair','wire','pump','wick','flux','brass'],fault:['good','cold','low','excess','bridge','crack','spike'],method:['pump','wick','hotair'],stage:[0,1,2,3,4,5,6],removed:[0,1,2,3],motion:[0,1],tree:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]};
function initial(key){return {key,power:false,reg:key==='adjust'?'adjP':'series',supply:12,pot:0,range:20,point:'C',tool:'iron',fault:'good',method:'pump',stage:0,removed:0,motion:0,tree:0}}
function regulator(s){
 const sign=s.reg==='neg5'||s.reg==='adjN'?-1:1,target=s.reg==='series'?11.3:s.reg.startsWith('adj')?1.25*(1+s.pot/240):5,R=10000,dt=1e-5,Cf=.001,peak=s.power?Math.SQRT2*s.supply:0;let v=0,sumC=0,sumD=0,minD=Infinity,maxD=-Infinity,sumP=0,sumZ=0;const n=2000,cycles=100;
 for(let k=0;k<cycles*n;k++){const t=(k%n)*dt,raw=Math.max(0,Math.abs(peak*Math.sin(2*Math.PI*50*t))-1.4);v=Math.max(raw,v);let out=0,iz=0,current=0;
 if(s.power){if(s.reg==='series'){const base=Math.max(0,Math.min(12,(v+1000*.7/(60*R))/(1+1000/(60*R))));out=Math.max(0,base-.7);iz=Math.max(0,(v-base)/1000-out/(60*R));current=out/R+iz;}else{out=Math.max(0,Math.min(target,v-2));current=out/R+(s.reg.startsWith('adj')?Math.min(1.25,out)/240:0);}}
 if(k>=(cycles-1)*n){sumC+=v;sumD+=out;minD=Math.min(minD,out);maxD=Math.max(maxD,out);sumP+=Math.max(0,(v-out)*out/R);sumZ+=iz;}v=Math.max(0,v-current*dt/Cf);}
 const c=sign*sumC/n,d=sign*sumD/n;return {c,d,target:sign*target,ripple:maxD-minD,power:sumP/n,zener:sumZ/n,meter:Math.abs(s.point==='C'?c:d)>s.range?'OL':(s.point==='C'?c:d),regulated:s.power&&Math.abs(minD-target)<1e-4&&(s.reg!=='series'||sumZ/n>=.002)}}
const steps=['Hazırlık ve temizlik','Pad ve bacağı ısıt','Lehimi birleşime ver','Tel ve havyayı uzaklaştır','Hareketsiz soğut','Görsel ve süreklilik kontrolü'];
function step(s,n){if(n!==s.stage||s.stage>=steps.length)return false;s.stage++;return true}
function remove(s,n){if(n!==s.removed||s.removed>=3)return false;s.removed++;return true}
function continuity(s){return {pin:s.fault==='cold'||s.fault==='low'?'Zayıf / belirsiz':s.fault==='crack'&&s.motion?'Açık':'İletim (örnek)',bridge:s.fault==='bridge'?'İletim (istenmeyen)':'Açık',note:s.fault==='excess'?'Taşma riski; örnekte köprü yok.':s.fault==='spike'?'Sivri şekil, gerçek bağlantı ayrıca incelenir.':'Örnek senaryo; ölçülmüş direnç değildir.'}}
const tree=[['Kondansatör elektrik alanında enerji depolar.',true],['Zener ters kırılmada kullanılabilir.',true],['Bobin elektrik alanında enerji depolar.',false],['Köprü doğrultma 50 Hz girişte 100 Hz darbe oluşturur.',true],['Röle bir direnç ölçerdir.',false],['Transistör yük akımını yönetebilir.',true],['Osiloskop yalnız sabit direnç ölçer.',false]];
function branch(s,answer){if(s.tree>=7)return false;s.tree=2*s.tree+(answer===tree[s.tree][1]?1:2);return true}
const mat={pcb:[.08,.31,.18,0,.68],copper:[.76,.36,.13,1,.35],tin:[.75,.79,.82,1,.24],dark:[.23,.25,.28,1,.68],handle:[.11,.15,.19,0,.58],blue:[.12,.27,.53,0,.5],brass:[.74,.56,.22,1,.38],cream:[.83,.78,.64,0,.64]};
function geometry(s){
 if(s.key==='fixed'||s.key==='adjust'){const st=PS.initial('chain');st.reg=s.reg;st.filter='cap';return PS.geometry(st)}
 const o=[];o.normals=[];o.material=[];function add(fn,m){const t=[];t.normals=[];fn(t,m.slice(0,3));for(let j=0;j<t.length;j+=6){o.push(...t.slice(j,j+6));o.normals.push(...t.normals.slice(j/2,j/2+3));o.material.push(m[3],m[4])}}const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),tube=(p,r,m)=>add((a,c)=>C.tube(a,p,r,c,32),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,64),m);
 box(0,-.13,0,6.5,.24,4.2,mat.pcb);for(const x of [-.7,.7]){box(x,.02,1.1,.42,.035,1.6,mat.copper);cyl(x,.04,0,.48,.05,mat.copper)}
 const free=s.key==='remove'&&s.removed===3,has=s.key==='process'?s.stage>=3:s.key==='remove'?s.removed<2:true;
 for(const x of [-.7,.7])tube([[x,free?.8:.05,0],[x,free?2.05:1.3,0]],.09,mat.tin);
 if(has){for(const x of [-.7,.7]){const bad=x<0?s.fault:'good',height=bad==='spike'?.95:bad==='low'?.16:bad==='excess'?.75:.48,rad=bad==='low'?.24:bad==='excess'?.63:.43;// Continuous curved solder fillet around the lead, with true interrupted surface for crack example.
 const m=bad==='cold'?mat.dark:mat.tin,N=64,K=24,rr=u=>rad+(.10-rad)*Math.pow(u,.65),p=(j,i)=>{const u=j/K,a=i*2*Math.PI/N,r=rr(u);return [x+r*Math.cos(a),.065+height*u,r*Math.sin(a)]};
 const tri=(a,b,c)=>{const u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-12)return;for(const q of [a,b,c]){o.push(...q,...m.slice(0,3));o.normals.push(...n.map(v=>v/l));o.material.push(m[3],m[4])}};
 for(let j=0;j<K;j++)for(let i=0;i<N;i++){if(bad==='crack'&&j===12)continue;const A=p(j,i),B=p(j+1,i),D=p(j,i+1),E=p(j+1,i+1);tri(A,B,D);tri(B,E,D)}
 // Annular end faces close the material up to the existing lead, not through it.
 const inner=(j,i)=>{const a=i*2*Math.PI/N;return [x+.09*Math.cos(a),.065+height*j/K,.09*Math.sin(a)]};
 for(const [j,up] of [[0,false],[K,true],...(bad==='crack'?[[12,true],[13,false]]:[])])for(let i=0;i<N;i++){const A=p(j,i),B=p(j,i+1),D=inner(j,i),E=inner(j,i+1);if(up){tri(A,D,B);tri(B,D,E)}else{tri(A,B,D);tri(B,E,D)}}
 }if(s.fault==='bridge')tube([[-.7,.15,0],[.7,.15,0]],.16,mat.tin)}
 if(s.key==='tools'||s.key==='process'||s.key==='remove'){
 const t=s.key==='tools'?s.tool:s.key==='remove'?s.method:'iron';
 if(t==='iron'){tube([[1.5,1.45,-1.5],[3.1,1.45,-1.5]],.25,mat.handle);tube([[.45,1.45,-1.5],[1.5,1.45,-1.5]],.105,mat.tin);tube([[.05,1.45,-1.5],[.45,1.45,-1.5]],.055,mat.tin)}
 if(t==='hotair'||t==='pump'){tube([[1.0,1.1,-1.5],[2.9,1.1,-1.5]],.3,mat.blue);tube([[.35,1.1,-1.5],[1.0,1.1,-1.5]],.16,mat.tin);if(t==='pump')tube([[2.9,1.1,-1.5],[3.3,1.1,-1.5]],.12,mat.tin)}
 if(t==='wire'||t==='wick'){cyl(2.1,.35,-1.2,.65,.45,mat.handle);const p=Array.from({length:513},(_,j)=>[2.1+.51*Math.cos(j*Math.PI/32),.24+.22*j/512,-1.2+.51*Math.sin(j*Math.PI/32)]);tube(p,.036,t==='wire'?mat.tin:mat.copper);tube([[2.6,.5,-1.2],[3.1,.5,-.5]],.06,t==='wire'?mat.tin:mat.copper)}
 if(t==='flux'){cyl(2.1,.4,-1.2,.52,.7,mat.cream);cyl(2.1,.8,-1.2,.54,.14,mat.handle)}
 if(t==='brass'){cyl(2.1,.35,-1.2,.65,.6,mat.handle);for(let j=0;j<12;j++){const p=Array.from({length:65},(_,i)=>[2.1+.45*Math.cos(i*Math.PI/16+j),.65+.12*Math.sin(i*Math.PI/8+j),-1.2+.45*Math.sin(i*Math.PI/16+j)]);tube(p,.028,mat.brass)}}
 }return o}
return {choices,initial,regulator,steps,step,remove,continuity,tree,branch,geometry};
})(window.EDU_CGI,window.EDU_PS_MODEL);