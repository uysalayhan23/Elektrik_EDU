import sys,pathlib,json,hashlib,subprocess
root=pathlib.Path(sys.argv[1]);out=pathlib.Path(sys.argv[2])
sha=lambda b:hashlib.sha256(b).hexdigest()
gitsha=lambda b:hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()
def files(): return {p.relative_to(root).as_posix():sha(p.read_bytes()) for p in root.rglob('*') if p.is_file()}
def canonical(f): return sha(''.join(n+'\t'+f[n]+'\n' for n in sorted(f)).encode())
before=files()
assert len(before)==301 and canonical(before)=='88b642049fb1ebbe1e8362fd6298885cc79ef687c937880da81a60a9e573ae56'
changes={'app/guided-engine/golden-shell.js':('7fc110eb821afe33d92854a4987789634578f92a','10ecfe7398ce756794615ba5acb89173665f0fc4'),'app/guided-engine/fixed-viewport.css':('2a96958635b501e470a1d581d2be32dd82e40a60','9392e525c86e13d317db3e2a5bad679e1597a53b')}
for name,(old,new) in changes.items():
 p=root/name;assert gitsha(p.read_bytes())==old,name
 b=subprocess.check_output(['git','cat-file','blob','HEAD:docs/edu-recovery/candidates/R125-FIXED-V2/'+name]);assert gitsha(b)==new,name;p.write_bytes(b)
after=files()
assert set(before)==set(after) and len(after)==301
assert {k for k in after if after[k]!=before[k]}==set(changes)
assert canonical(after)=='78e0df6fe6bc3cb642f81f733e829085c98c94dfcc6f7345d9578098e1cd93fa',canonical(after)
(out/'fixed-v2-exact-package.json').write_text(json.dumps({'entries':301,'unchanged':299,'canonicalSha256':canonical(after),'files':after},indent=2),encoding='utf-8')
print('FIXED_V2_EXACT_PACKAGE='+canonical(after))
