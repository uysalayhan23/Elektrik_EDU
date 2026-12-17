'use strict';
(function(){
const section=document.getElementById('sections'),prev=document.getElementById('eduPrevStep'),next=document.getElementById('eduNextStep'),status=document.getElementById('eduStepStatus'),cue=document.getElementById('cue');
if(!section||!prev||!next||!status)return;
const items=Array.from(section.querySelectorAll('article'));
if(!items.length)return;
let current=0;
function show(index){
 current=Math.max(0,Math.min(items.length-1,index));
 items.forEach((item,i)=>{item.hidden=i!==current;item.setAttribute('aria-current',i===current?'step':'false')});
 prev.disabled=current===0;next.disabled=current===items.length-1;
 status.textContent=(current+1)+' / '+items.length+' · '+(items[current].querySelector('h3')?.textContent||'');
 if(cue&&cue.options.length){cue.selectedIndex=Math.min(current,cue.options.length-1);cue.dispatchEvent(new Event('change',{bubbles:true}))}
}
prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));
show(0);
})();
