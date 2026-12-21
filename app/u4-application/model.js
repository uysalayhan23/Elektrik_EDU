window.EDU_U4_MODEL={geometry:function(s){
 const C=window.EDU_CGI,out=[];out.normals=[];out.material=[];
 function add(fn,m){const q=[];q.normals=[];fn(q,m.slice(0,3));for(let i=0;i<q.length;i+=6){out.push(...q.slice(i,i+3),...m.slice(0,3));out.normals.push(...q.normals.slice(i/2,i/2+3));out.material.push(m[3],m[4])}}
 const box=(x,y,z,w,h,d,m)=>add((a,c)=>C.box(a,x,y,z,w,h,d,c),m);
 const cyl=(x,y,z,r,h,m)=>add((a,c)=>C.cylinder(a,x,y,z,r,h,c,32),m);
 const ball=(x,y,z,rx,ry,rz,m)=>add((a,c)=>C.ellipsoid(a,x,y,z,rx,ry,rz,c),m);
 const tube=(pts,r,m)=>add((a,c)=>C.tube(a,pts,r,c,12),m);
 const board=[.78,.85,.88,.38,.18],metal=[.58,.66,.69,.3,.7],red=[.78,.13,.10,.42,.1],black=[.08,.12,.14,.45,.08],base=[.13,.2,.22,.36,.2],bulb=s.closed?[1,.82,.39,.2,.08]:[.72,.81,.84,.2,.2];
 box(0,-.18,0,7.7,.32,4.5,board);box(-3.12,.22,0,.72,.68,1.1,[.1,.3,.5,.32,.3]);
 cyl(-3.12,.62,-.26,.21,.08,metal);cyl(-3.12,.62,.26,.21,.08,metal);
 tube([[-3.12,.18,-.55],[-2.65,.06,-1.35]],.045,red);tube([[-3.12,.18,.55],[-2.65,.06,1.35]],.045,black);
 cyl(-2.35,.13,-1.35,.075,.16,metal);cyl(-2.05,.13,-1.35,.075,.16,metal);tube([[-2.65,.06,-1.35],[-2.35,.06,-1.35]],.045,red);if(s.closed)tube([[-2.35,.06,-1.35],[-2.05,.06,-1.35]],.045,red);tube([[-2.35,.27,-1.35],[-2.05,s.closed?.27:.43,-1.35]],.04,metal);
 const lamp=(x,z)=>{cyl(x,.13,z,.21,.18,base);cyl(x,.25,z,.15,.12,metal);cyl(x,.32,z,.105,.06,[.68,.73,.74,.24,.45]);ball(x,.49,z,.20,.27,.20,bulb);tube([[x-.07,.42,z],[x-.04,.56,z],[x+.04,.56,z],[x+.07,.42,z]],.012,s.closed?[1,.62,.14,.18,.08]:[.38,.31,.20,.4,.12])};
 if(s.mode==="series"){
  const xs=[-1.45,-.75,-.05,.65,1.35];tube([[-2.05,.06,-1.35],[xs[0]-.22,.06,-1.35]],.045,red);
  xs.forEach((x,i)=>{lamp(x,-1.35);if(i<xs.length-1)tube([[x+.22,.06,-1.35],[xs[i+1]-.22,.06,-1.35]],.045,red)});
  tube([[xs[4]+.22,.06,-1.35],[2.45,.06,-1.35],[2.45,.06,1.35],[-2.65,.06,1.35]],.045,black);
 }else if(s.mode==="parallel"){
  const xs=[-1.9,-1.1,-.3,.5,1.3];tube([[-2.05,.06,-1.35],[2.45,.06,-1.35]],.045,red);tube([[-2.65,.06,1.35],[2.45,.06,1.35]],.045,black);
  for(const x of xs){tube([[x,.06,-1.35],[x,.06,-.28]],.04,red);lamp(x,.15);tube([[x,.06,.58],[x,.06,1.35]],.04,black)}
 }else{
  const xs=[-1.15,1.2];tube([[-2.65,.06,-1.35],[2.45,.06,-1.35]],.045,red);tube([[-2.65,.06,1.35],[2.45,.06,1.35]],.045,black);
  const zs= [[-.62,.65],[-.85,0,.85]];
  xs.forEach((x,b)=>{const arr=zs[b];tube([[x,.06,-1.35],[x,.06,arr[0]-.22]],.04,red);arr.forEach((z,i)=>{lamp(x,z);if(i<arr.length-1)tube([[x,.06,z+.22],[x,.06,arr[i+1]-.22]],.04,red)});tube([[x,.06,arr[arr.length-1]+.22],[x,.06,1.35]],.04,black)})
 }
 return out;
}};