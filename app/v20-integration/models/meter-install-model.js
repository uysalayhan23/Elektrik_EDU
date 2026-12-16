'use strict';
(function(g){
const initial=()=>({power:true,e1:true,tripped:false,leak:0,e3:true,e4:true,e5:true,s1:0,s2:0,s3a:false,s3b:false,p1:false,p2:false,energy:0,minutes:0});
function solve(s){const live=s.power&&s.e1&&!s.tripped;const l1=live&&s.e3&&s.s1===s.s2,l3=live&&s.e5&&s.s3a,l4=live&&s.e5&&s.s3b;const sockets=live&&s.e4;const P=9*(Number(l1)+Number(l3)+Number(l4))+60*(Number(sockets&&s.p1)+Number(sockets&&s.p2));return {live,l1,l3,l4,sockets,P,I:P/230,energy:s.energy,index:125.4+s.energy,minutes:s.minutes};}
function transition(s,event,value){s={...s};if(['power','e1','e3','e4','e5','s3a','s3b','p1','p2'].includes(event))s[event]=!s[event];else if(event==='s1'||event==='s2')s[event]=1-s[event];else if(event==='leak'){s.leak=Number(value);if(![0,15,30,60].includes(s.leak))throw RangeError('leak');}else if(event==='reset'){if(s.leak<30)s.tripped=false;}else if(event==='step'){s.energy+=solve(s).P/6000;s.minutes+=10;}else throw Error('unknown event');if(s.power&&s.e1&&s.leak>=30)s.tripped=true;return s;}
const api={initial,solve,transition};if(typeof module!=='undefined')module.exports=api;else g.EDUMeterInstall=api;
})(typeof window==='undefined'?globalThis:window);
