'use strict';
(function(g){
// Book figure 4.26: 1=L in, 2=L out, 3=N in, 4=N out. Ideal educational meter only.
const net={source:['L','N'],F:['L','protected'],S:['protected','meterL'],meterI:['meterL','loadL'],meterN:['N','loadN'],meterU:['meterL','N'],heater:['loadL','loadN']};
const initial=125.4;function step(state,minutes){if(!Number.isFinite(minutes)||minutes<0)throw new RangeError('duration');return {...state,elapsed:state.elapsed+minutes,energy:state.energy+(state.on?state.watts*minutes/60000:0)}}
function fresh(){return {on:false,watts:1000,elapsed:0,energy:0}}
function values(s){return {P:s.on?s.watts:0,I:s.on?s.watts/230:0,U:s.on?230:0,index:initial+s.energy,energy:s.energy,elapsed:s.elapsed}}
const factors={Wh:1,kWh:1000,MWh:1e6,GWh:1e9};function convert(n,a,b){return n*factors[a]/factors[b]}
const api={net,initial,fresh,step,values,convert};if(typeof module!=='undefined')module.exports=api;else g.EDUEnergy=api;
})(typeof window==='undefined'?globalThis:window);
