'use strict';
const assert=require('node:assert/strict'),path=require('node:path');
const root=process.argv[2];if(!root)throw Error('Candidate app root required');
for(const f of ['engine.js','r125-pedagogy.js','r125-rich-narration.js','r125-pilot.js'])require(path.resolve(root,'app/guided-engine',f));
const E=globalThis.EDU_GUIDED_ENGINE,R=globalThis.EDU_R125_RICH,P=globalThis.EDU_R125_GUIDED_PILOT;
const id=R.topic,ctx={topicId:id,groups:R.parts.map((p,i)=>[{id:p.focusId,text:'Legacy fixture '+i}])},d={id,key:'energy',goal:'Goal fixture',questions:Array.from({length:8},()=>['Q',['A','B'],0])},M={};
const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};globalThis.localStorage=storage;
const baseKey='Elektrik_EDU:guided-engine:v1:'+id,richKey=baseKey+':'+R.version;let n=0;
function ck(name,fn){fn();n++;console.log('PASS '+name)}
const old=P.definition(ctx,d,M),fresh=P.definition(ctx,d,M,R);
ck('legacy identity unchanged',()=>{assert.equal(old.revision,'r125-guided-v1');assert.equal(old.storageScope,undefined)});
ck('rich exact version and parts',()=>{assert.equal(fresh.storageScope,R.version);assert.deepEqual(fresh.parts,R.parts.map(({id,text})=>({id,text})))});
const legacy=E.create(old,{storage});legacy.submit('goal',{ack:true});legacy.submit('narration',{...old.parts[0],mode:'reviewed'});const oldBytes=data.get(baseKey);
ck('existing legacy journal is persistent',()=>assert.equal(legacy.state().partial.length,1));
const rich=E.create(fresh,{storage});
ck('rich opens separate journal without replaying legacy',()=>{assert.equal(rich.state().stage,'goal');assert.equal(data.get(baseKey),oldBytes)});
rich.submit('goal',{ack:true});
ck('old narration rejected in rich stage',()=>assert.equal(rich.submit('narration',{...old.parts[0],mode:'reviewed'}),false));
ck('wrong rich order rejected',()=>assert.equal(rich.submit('narration',{...fresh.parts[1],mode:'reviewed'}),false));
ck('wrong rich text rejected',()=>assert.equal(rich.submit('narration',{...fresh.parts[0],text:'wrong',mode:'reviewed'}),false));
ck('valid rich first part',()=>assert.equal(rich.submit('narration',{...fresh.parts[0],mode:'reviewed'}),true));
ck('rich reload exact replay',()=>{const again=E.create(fresh,{storage});assert.equal(again.state().partial[0].text,fresh.parts[0].text);assert.equal(again.state().partial.length,1)});
ck('legacy journal byte exact',()=>assert.equal(data.get(baseKey),oldBytes));
for(const p of fresh.parts.slice(1))assert.equal(rich.submit('narration',{...p,mode:'reviewed'}),true);
ck('11 rich paragraphs advance to visual stage',()=>assert.equal(rich.state().stage,'visual'));
ck('legacy reload preserved',()=>assert.equal(E.create(old,{storage}).state().partial.length,1));
ck('invalid storage scope blocked',()=>assert.throws(()=>E.create({...fresh,storageScope:'../old'},{storage})));
// Actual pilot mount with a controlled DOM/shell fixture: no browser or real audio claim.
class Node{constructor(tag){this.tag=tag;this.children=[];this.textContent='';this.ownerDocument=doc}setAttribute(){}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}}
const doc={createElement:tag=>new Node(tag)};const host=new Node('section');data.delete(richKey);globalThis.location={search:'?lesson=energy&narration=rich-v1'};
let active=null,primary=null,legacyFocus=0,oldSelect=0,sub=null;const feedback={textContent:''};
const ui={focusRichPart(id){active=id;return true},currentRichPart(){return active},focusPart(){legacyFocus++},update(s,b){primary=b},feedback};
const mounted=P.mount({ctx,d,M,host,makeShell:()=>ui,selectPart(){oldSelect++},currentPart:()=>old.parts[0].id,subscribePart(f){sub=f;return ()=>{}},focus(){},readLab(){},recoverLab(){},renderReady(){return false},inspectVisual(){}});
primary.onclick();ck('mount opens rich first paragraph',()=>assert.equal(active,fresh.parts[0].id));
active=fresh.parts[1].id;primary.onclick();ck('wrong active rich paragraph blocks progression',()=>assert.equal(mounted.engine.state().partial.length,0));
active=fresh.parts[0].id;primary.onclick();ck('correct active rich paragraph advances',()=>{assert.equal(mounted.engine.state().partial.length,1);assert.equal(active,fresh.parts[1].id)});
sub(old.parts[0].id);ck('legacy callback cannot steal guided rich focus',()=>{assert.equal(legacyFocus,0);assert.equal(oldSelect,0);assert.equal(active,fresh.parts[1].id)});
ck('mount still preserves old stored bytes',()=>assert.equal(data.get(baseKey),oldBytes));
console.log(JSON.stringify({pass:n,scope:'Exact engine/pilot/rich narration, journal and controlled DOM/shell fixture; no native browser, media or GPU acceptance'}));
