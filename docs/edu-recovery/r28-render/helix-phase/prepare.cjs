'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path'),os=require('node:os');
const repo=path.resolve(__dirname,'../../../..');
function source(rel,expected){const b=fs.readFileSync(path.join(repo,rel)),sha=crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');if(sha!==expected)throw Error(rel+' exact source identity mismatch: '+sha);return b}
const model=source('app/r28/model.js','4809c41a43cf3273d1febdbdbd162460f0e433e4');
const cgi=source('app/cgi/renderer.js','4443f875f0815a7897660344ea62def74cec7048').toString('utf8');
const pbr=source('app/r28/pbr.js','493bd1e999a6039a4dfd98daf9c296cae06a2267').toString('utf8');
const out=fs.mkdtempSync(path.join(os.tmpdir(),'edu-r28-helix-visual-'));
fs.writeFileSync(path.join(out,'model.js'),model);
fs.writeFileSync(path.join(out,'cgi-extract.js'),cgi.slice(cgi.indexOf('function unit('),cgi.indexOf('function ellipsoid(')));
fs.writeFileSync(path.join(out,'pbr-extract.js'),pbr.slice(pbr.indexOf(' function basis('),pbr.indexOf(' // All three')));
for(const n of ['pack.cjs','render.py','verify.py'])fs.copyFileSync(path.join(__dirname,n),path.join(out,n));
console.log(out);
