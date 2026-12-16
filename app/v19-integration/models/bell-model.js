'use strict';
(()=>{
const defs={one:[[['B1'],['Z1']]],two:[[['B1'],['Z1','Z2']]],twobutton:[[['B1','B2'],['Z1']]],door:[[['K1'],['KO1']]],apt2:[[['B1','K1'],['Z1']],[['B2','K2'],['Z2']]],apt4:[[['B1','K1'],['Z1']],[['B2','K2'],['Z2']],[['B3','K3'],['Z3']],[['B4','K4'],['Z4']]],aptlock:[[['B1','Kat B1'],['Z1']],[['B2','Kat B2'],['Z2']],[['K1','K2'],['KO1']]]};
function model(type,buttons={},power=true){const rows=defs[type];if(!rows)throw Error('unknown circuit');const loads={},rowOn=rows.map(([bs,zs])=>{const on=!!power&&bs.some(b=>!!buttons[b]);zs.forEach(z=>loads[z]=on);return on});return {rows,buttons:rows.flatMap(r=>r[0]),loads,rowOn,power:!!power,secondary:power?12:0}}
window.EDUBell={defs,model};if(typeof module!=='undefined')module.exports=window.EDUBell;
})();
