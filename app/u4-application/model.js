window.EDU_U4_MODEL={geometry:function(s){
 const C=window.EDU_CGI,out=[];out.normals=[];out.material=[];
 function add(fn,m){const q=[];q.normals=[];fn(q,m.slice(0,3));for(let i=0;i<q.length;i+=6){out.push(...q.slice(i,i+3),...m.slice(0,3));out.normals.push(...q.normals.slice(i/2,i/2+3));out.material.push(m[3],m[4])}}
 const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m);
 const cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,32),m);
 const ball=(x,y,z,rx,ry,rz,m)=>add((a,c)=>C.ellipsoid(a,x,y,z,rx,ry,rz,c),m);
 const tube=(pts,r,m)=>add((a,c)=>C.tube(a,pts,r,c,12),m);
 const board=[.69,.77,.78,.48,.12],dark=[.12,.18,.22,.35,.25],metal=[.58,.66,.69,.3,.7],red=[.74,.12,.10,.4,.1],black=[.09,.12,.14,.45,.08],glow=s.closed?[.96,.68,.12,.27,.05]:[.2,.3,.34,.35,.1];
 box(0,-.18,0,7.7,.32,4.5,board);box(-3,.22,0,.75,.68,1.15,[.11,.31,.51,.32,.3]);
 for(let i=0;i<2;i++)cyl(-3,.62,i?-.26:.26,.22,.08,metal);
 const A=[-1.95,.06,-1.45],B=[-.2,.06,-1.45],C1=[1.45,.06,-1.45],D=[1.45,.06,1.45],F=[-1.95,.06,1.45];
 tube([[-3,.18,-.58],A],.045,red);tube([F,[-3,.18,.58]],.045,black);
 const sw=(a,b)=>{const x=(a[0]+b[0])/2,z=(a[2]+b[2])/2;cyl(x-.11,.16,z,.07,.16,metal);cyl(x+.11,.16,z,.07,.16,metal);tube([[x-.11,.3,z],[x+.11,s.closed?.3:.48,z]],.045,metal)};
 sw(A,B);
 const lamp=(x,z)=>{cyl(x,.16,z,.20,.23,dark);ball(x,.43,z,.23,.25,.23,glow)};
 if(s.mode==="series"){
  tube([B,[-.9,.06,-1.45]],.045,red);lamp(-.9,-1.45);tube([[-.9,.06,-1.45],[.1,.06,-1.45]],.045,red);lamp(.1,-1.45);tube([[.1,.06,-1.45],[1.1,.06,-1.45],C1,[1.45,.06,0],D,F],.045,black);
  lamp(1.1,-1.45);
 }else if(s.mode==="parallel"){
  tube([B,C1],.045,red);tube([F,D],.045,black);
  for(const x of [-1.1,-.2,.8]){tube([[x,.06,-1.45],[x,.06,1.45]],.04,red);lamp(x,0)}
 }else{
  const mid=[.55,.06,-1.45];tube([B,[-.35,.06,-1.45]],.045,red);lamp(-.35,-1.45);tube([[-.35,.06,-1.45],mid,C1],.045,red);tube([F,D],.045,black);
  for(const x of [.55,1.05]){tube([C1,[x,.06,-1.45]],.04,red);tube([[x,.06,1.45],D],.04,black);tube([[x,.06,-1.45],[x,.06,1.45]],.04,black);lamp(x,0)}
 }
 return out
}};