'use strict';
window.EDU_METERS_MODEL=(function(C){
const values=[1000,2200,3300,4700,5600,10000],ranges={V:[2,20],I:[.002,.02,.2],R:[200,2000,20000,200000],L:[.02,.2],C:[.000001,.0001]};
function initial(key){return {key,voltage:6,r:1000,mode:key==='amp'?'I':['res','equiv','lcr'].includes(key)?'R':'V',range:key==='amp'?.02:['res','equiv','lcr'].includes(key)?20000:20,port:key==='amp'?'I':'VΩ',connection:key==='amp'?'series':['res','equiv','lcr'].includes(key)?'isolated':'parallel',power:false,reverse:false,topology:'series',s1:true,s2:true,delta:0,freq:1000,part:'R',probe:0,hold:false}}
function network(s){const five=s.key==='equiv',multi=s.key==='multi',R=(five?[1000,2200,3300,4700,5600]:multi?[1000,2200,4700]:[s.r]).map(v=>v*(1+s.delta/100));let branches;if(five)branches=s.topology==='series'?[R]:s.topology==='parallel'?R.map(r=>[r]):[[R[0]],[...R.slice(1)]];else if(multi)branches=s.topology==='series'?(s.s1&&s.s2?[[R[0],R[1]]]:[]):s.topology==='parallel'?[...(s.s1?[[R[0]]]:[]),...(s.s2?[[R[1]]]:[])]:[...(s.s1?[[R[1]]]:[]),...(s.s2?[[R[2]]]:[])];else branches=[[R[0]]];
const common=multi&&s.topology==='mixed'?R[0]:0,rs=branches.map(b=>b.reduce((a,v)=>a+v,0)),p=rs.length?1/rs.reduce((a,v)=>a+1/v,0):Infinity,req=common+p,U=s.power?s.voltage:0,I=Number.isFinite(req)?U/req:0,branchV=Number.isFinite(req)?U-I*common:0,loads=[];if(common)loads.push({r:common,u:I*common,i:I});for(let k=0;k<branches.length;k++){const i=branchV/rs[k];for(const r of branches[k])loads.push({r,u:i*r,i})}return {req,I,U,loads,branchV,common,branchCurrents:rs.map(r=>branchV/r)}}
function calc(s){const n=network(s),lcr=s.key==='lcr',m=s.mode,passive=['R','L','C'].includes(m),wrong=(m==='I'?(s.port!=='I'||s.connection!=='series'):s.port!=='VΩ'||s.connection!==(passive?'isolated':'parallel')),invalid=wrong||passive&&s.power||lcr&&(!passive||m!==s.part)||!lcr&&['L','C'].includes(m);let value=null,reactance=null;
if(!invalid){if(m==='R')value=lcr?1000:n.req;else if(m==='L'){value=.01;reactance=2*Math.PI*s.freq*value}else if(m==='C'){value=1e-6;reactance=-1/(2*Math.PI*s.freq*value)}else{const selected=s.probe===0?null:n.loads[s.probe-1];value=s.probe!==0&&!selected?null:(m==='V'?(selected?selected.u:n.U):(selected?selected.i:n.I))*(s.reverse?-1:1)}}
const over=value!==null&&(!Number.isFinite(value)||Math.abs(value)>s.range);return {...n,value,reactance,invalid,over,wrong,passive}}
const mat={rubber:[.14,.17,.19,0,.8],shell:[.84,.54,.12,0,.65],face:[.18,.21,.23,0,.52],lcd:[.46,.58,.46,0,.65],metal:[.72,.75,.78,1,.35],red:[.67,.1,.07,0,.62],black:[.07,.08,.09,0,.65],board:[.73,.77,.8,0,.8],ceramic:[.72,.61,.44,0,.63]};
function geometry(s){const o=[];o.normals=[];o.material=[];function add(fn,m){const t=[];t.normals=[];fn(t,m.slice(0,3));for(let j=0;j<t.length;j+=6){o.push(...t.slice(j,j+6));o.normals.push(...t.normals.slice(j/2,j/2+3));o.material.push(m[3],m[4])}}
const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m),cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,64),m),tube=(p,r,m)=>add((a,c)=>C.tube(a,p,r,c,24),m);
box(0,-.17,0,7.6,.28,4.8,mat.board);box(-1.9,.29,0,2.3,.55,3.7,mat.rubber);box(-1.9,.6,0,2.15,.15,3.45,mat.shell);box(-1.9,.70,0,1.92,.10,3.19,mat.face);box(-1.9,.77,-1.03,1.55,.04,.77,mat.lcd);
cyl(-1.9,.87,.17,.57,.22,mat.black);const a={V:-1.2,I:.7,R:2.2,L:-2.2,C:1.5}[s.mode];tube([[-1.9,1,.17],[-1.9+.45*Math.cos(a),1,.17+.45*Math.sin(a)]],.035,mat.metal);
for(let j=0;j<3;j++)cyl(-2.52+j*.62,.79,1.25,.15,.07,j===0?mat.black:mat.red);
const r=calc(s),n=s.key==='lcr'?1:Math.max(1,r.loads.length);
 // Live calculated display, rounded to fit; never claims physical meter accuracy.
 const factor=s.mode==='I'||s.mode==='L'?1000:s.mode==='C'?1e6:1;
 const str=r.invalid||r.value===null?'--':r.over||!Number.isFinite(r.value)?'OL':String(Number((r.value*factor).toFixed(5)));
 const glyph={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg','O':'abcdef','L':'def','-':'g','.':'p','e':'adeg','+':'gbc'},ink=[.075,.12,.08,0,.85],step=1.36/(str.length+1),H=Math.min(.50,step*1.6),S=step*.70,K=Math.min(H,S)*.14,seg={a:[0,-H/2,S,K],b:[S/2,-H/4,K,H/2-K],c:[S/2,H/4,K,H/2-K],d:[0,H/2,S,K],e:[-S/2,H/4,K,H/2-K],f:[-S/2,-H/4,K,H/2-K],g:[0,0,S,K],p:[S*.43,H/2,K,K]};
 for(let i=0;i<str.length;i++)for(const k of glyph[str[i]]||''){const [dx,dz,ww,dd]=seg[k];box(-1.9+(i-(str.length-1)/2)*step+dx,.793,-1.03+dz,ww,.004,dd,ink)}

for(let j=0;j<n;j++){const z=(j-(n-1)/2)*Math.min(.64,3.0/n);tube([[.55,.20,z],[3.05,.20,z]],.042,mat.metal);if(s.key==='lcr'&&s.part==='L'){const p=Array.from({length:161},(_,i)=>[1.1+1.35*i/160,.23+.18*Math.cos(i*Math.PI/10),z+.18*Math.sin(i*Math.PI/10)]);tube(p,.035,mat.metal)}else if(s.key==='lcr'&&s.part==='C'){cyl(1.8,.42,z,.27,.6,mat.face)}else tube([[1.13,.20,z],[2.47,.20,z]],.16,mat.ceramic)}
tube([[-2.52,.85,1.25],[-2.52,.27,2],[-.15,.27,2],[.05,.3,.32]],.055,mat.black);tube([[s.port==='I'?-1.28:-1.9,.85,1.25],[-1.1,.26,1.95],[3.3,.26,1.95],[3.3,.31,-.32]],.055,mat.red);return o}
return {initial,values,ranges,calc,network,geometry};
})(window.EDU_CGI);
