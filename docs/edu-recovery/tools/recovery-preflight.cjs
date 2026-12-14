'use strict';
// Git SHA-1 object identity preflight. No writes, external packages or network.
// SHA-1 is used solely to reproduce the repository's Git object format.
const hex40=x=>typeof x==='string'&&/^[0-9a-f]{40}$/.test(x);
function utf8(s){const out=[];for(const c of s){const n=c.codePointAt(0);if(n>=0xd800&&n<=0xdfff)throw Error('Invalid UTF-16');if(n<128)out.push(n);else if(n<2048)out.push(192|(n>>6),128|(n&63));else if(n<65536)out.push(224|(n>>12),128|((n>>6)&63),128|(n&63));else out.push(240|(n>>18),128|((n>>12)&63),128|((n>>6)&63),128|(n&63))}return out}
function sha1(input){
 const a=Array.from(input),bits=a.length*8,high=Math.floor(bits/4294967296),low=bits>>>0;a.push(128);while(a.length%64!==56)a.push(0);
 for(const n of [high,low])for(let i=24;i>=0;i-=8)a.push((n>>>i)&255);
 let h=[0x67452301,0xefcdab89,0x98badcfe,0x10325476,0xc3d2e1f0];const rol=(x,n)=>(x<<n)|(x>>>(32-n)),w=new Int32Array(80);
 for(let o=0;o<a.length;o+=64){for(let i=0;i<16;i++)w[i]=(a[o+4*i]<<24)|(a[o+4*i+1]<<16)|(a[o+4*i+2]<<8)|a[o+4*i+3];for(let i=16;i<80;i++)w[i]=rol(w[i-3]^w[i-8]^w[i-14]^w[i-16],1);let [A,B,C,D,E]=h;for(let i=0;i<80;i++){const f=i<20?(B&C)|(~B&D):i<40?B^C^D:i<60?(B&C)|(B&D)|(C&D):B^C^D,k=i<20?0x5a827999:i<40?0x6ed9eba1:i<60?0x8f1bbcdc:0xca62c1d6,T=(rol(A,5)+f+E+k+w[i])|0;E=D;D=C;C=rol(B,30);B=A;A=T}h=h.map((x,i)=>(x+[A,B,C,D,E][i])|0)}
 return h.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('');
}
function treeHash(entries){const keyed=entries.map(e=>({...e,key:utf8(e.name+(e.type==='tree'?'/':''))}));keyed.sort((a,b)=>{for(let i=0;i<Math.min(a.key.length,b.key.length);i++)if(a.key[i]!==b.key[i])return a.key[i]-b.key[i];return a.key.length-b.key.length});const bytes=[];for(const e of keyed){const mode=e.type==='tree'?'40000':e.mode;bytes.push(...utf8(mode+' '+e.name),0);for(let i=0;i<40;i+=2)bytes.push(parseInt(e.sha.slice(i,i+2),16))}return sha1([...utf8('tree '+bytes.length),0,...bytes])}
function appTree(tree,overlays=[]){
 if(!tree||tree.truncated!==false||!hex40(tree.sha)||!Array.isArray(tree.tree))throw Error('Incomplete tree');
 const root=tree.tree.filter(e=>e.path==='app');if(root.length!==1||root[0].type!=='tree'||root[0].mode!=='040000'||!hex40(root[0].sha))throw Error('Invalid app root');
 const m=new Map(),dirs=new Map([['app',[]]]);for(const e of tree.tree){if(!e.path.startsWith('app/'))continue;const parts=e.path.split('/');if(parts.some(p=>!p||p==='.'||p==='..'||p.includes('\\')||p.includes(String.fromCharCode(0)))||m.has(e.path)||!hex40(e.sha))throw Error('Invalid app path or identity');if(e.type==='tree'&&e.mode==='040000')dirs.set(e.path,[]);else if(!(e.type==='blob'&&['100644','100755','120000'].includes(e.mode)))throw Error('Unsupported app entry');m.set(e.path,e)}
 for(const e of m.values()){const i=e.path.lastIndexOf('/'),parent=e.path.slice(0,i),name=e.path.slice(i+1);if(!dirs.has(parent))throw Error('Missing parent directory');dirs.get(parent).push({...e,name})}
 const replacement=new Map();for(const e of overlays){const old=m.get(e.path);if(!old||old.type!=='blob'||e.type!=='blob'||old.mode!==e.mode||!hex40(e.sha)||replacement.has(e.path))throw Error('Invalid replacement');replacement.set(e.path,e.sha)}
 function calculate(path,apply){const children=dirs.get(path).map(e=>({...e,sha:e.type==='tree'?calculate(e.path,apply):(apply?replacement.get(e.path)||e.sha:e.sha)}));const hash=treeHash(children);if(!apply&&hash!==(path==='app'?root[0].sha:m.get(path).sha))throw Error('Source subtree identity mismatch: '+path);return hash}
 const source=calculate('app',false),target=replacement.size?calculate('app',true):source;return {source,target,files:[...m.values()].filter(e=>e.type==='blob').length,overlays:replacement.size};
}
function preflight(live,manifest,planner){
 if(!planner||typeof planner.plan!=='function')throw Error('Recovery planner required');
 const entries=planner.plan(live,manifest),proof=appTree(live,entries);
 if(proof.source!==manifest.sourceAppTree||proof.target!==manifest.expectedAppTree||proof.files!==manifest.appCount||proof.overlays!==manifest.entries.length)throw Error('Manifest cannot reconstruct expected app tree');
 return {entries,proof};
}
module.exports={sha1,utf8,treeHash,appTree,preflight};
