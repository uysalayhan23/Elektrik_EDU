'use strict';
(function(){
// UTF-16 offsets are used by SpeechSynthesisEvent.charIndex. Never estimate word timing.
function spans(text){return Array.from(text.matchAll(/[^.!?]+[.!?]+|[^.!?]+$/g),m=>({text:m[0],start:m.index,end:m.index+m[0].length})).filter(s=>s.text.trim())}
function locate(text,index){if(!Number.isInteger(index)||index<0||index>=text.length)return -1;const a=spans(text);return a.findIndex(s=>index>=s.start&&index<s.end)}
function selection(groups,i,j,scope){if(!groups[i]||!groups[i][j])return [];let out=[];for(let k=0;k<groups.length;k++){if(scope!=='all'&&k!==i)continue;groups[k].forEach((p,l)=>{if(scope==='paragraph'&&l!==j)return;out.push({...p,lesson:k,chunk:l})})}return out}
window.EDU_FIRST_FOCUS={spans,locate,selection};
})();