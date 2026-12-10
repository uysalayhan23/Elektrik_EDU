'use strict';window.EDU_R28_PROBE=(function probes(D,P,I){
 const key=s=>JSON.stringify([s.head,s.tool,s.approach,s.angle]);
 function scan(s){const ideal=D.overlap(s);if(s.head!==s.tool||s.head==="hex"||!ideal.depth)return null;
 const a=D.mesh({...s,shadow:false,cut:false}),baseY=12-9.9*s.approach,lo=Math.max(2,baseY),hi=Math.min(4,baseY+2),rows=[];let min=null,max=null,missing=0;
 for(let j=0;j<5;j++){const y=lo+(hi-lo)*(j+.5)/5,A=I.segments(a.groups.recess,y),B=I.segments(a.groups.tip,y),row=[];for(let k=0;k<72;k++){const theta=k*Math.PI/36+s.angle,u=I.radius(A,theta),v=I.radius(B,theta);if(u===null||v===null){row.push(null);missing++;continue}const point=r=>[r*Math.cos(theta),y,r*Math.sin(theta)],record={j,k,y,angle:k*5,theta,gap:u-v,socket:point(u),bit:point(v),socketRadius:u,bitRadius:v};row.push(record);if(!min||record.gap<min.gap)min=record;if(!max||record.gap>max.gap)max=record}rows.push(row)}
 return {key:key(s),rows,min,max,missing,count:360-missing,lo,hi}}
 function select(scan,j,k){return scan&&Number.isInteger(j)&&j>=0&&j<5&&Number.isInteger(k)&&k>=0&&k<72?scan.rows[j][k]:null}
 function project(record,bounds,view,aspect){if(!record||!(aspect>0))return null;const point=p=>P.project(p.map((v,i)=>(v-bounds.center[i])*D.scale),view,aspect,0);const A=point(record.bit),B=point(record.socket);if(![...A,...B].every(Number.isFinite)||[A,B].some(q=>q[2]<.4||q[2]>100||Math.abs(q[0])>1||Math.abs(q[1])>1))return null;const xy=q=>[(q[0]+1)*500,(1-q[1])*300];return {bit:xy(A),socket:xy(B)}}
 function session(){let current=null,j=0,k=0;return {sync(s){if(current&&current.key!==key(s)){current=null;j=0;k=0}return current},measure(s){current=scan(s);j=current?.min?.j??0;k=current?.min?.k??0;return current},choose(y,dir){if(!select(current,y,dir))return false;j=y;k=dir;return true},extreme(kind){const r=kind==="min"?current?.min:kind==="max"?current?.max:null;if(!r)return false;j=r.j;k=r.k;return true},selected(){return select(current,j,k)},indices(){return {j,k}},reset(){current=null;j=0;k=0}}}
 return {key,scan,select,project,session}
})(window.EDU_R28_DRIVE,window.EDU_R28_PBR,window.EDU_R28_INSPECT);
