'use strict';
(function(g){function solve(mode,s1,s2=true){const ac=mode==='ac',basic=mode==='basic',U=ac?230:12;let lit=!!s1&&(basic||!!s2);return {U,ac,basic,s1:!!s1,s2:!!s2,lit,meter:s1?U:0,load:lit?U:0,amps:lit?(ac?100/230:10/12):0}}const api={solve};if(typeof module!=='undefined')module.exports=api;else g.EDUVolt=api})(typeof window!=='undefined'?window:globalThis);
