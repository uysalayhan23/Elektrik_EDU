import pathlib,subprocess,zipfile,hashlib,json,os
root=pathlib.Path(__file__).resolve().parents[2]
out=pathlib.Path(__file__).resolve().parent/'evidence'
out.mkdir(exist_ok=True)
base='139d1a9bb98367a0721c2db6198309d932138f77'
tree='f6df935643e4a1bcca8611f8782abd73459e9e6c'
def git(*args): return subprocess.check_output(['git',*args],cwd=root)
assert git('rev-parse',base+'^{tree}').decode().strip()==tree
expected={}
for entry in git('ls-tree','-rz',base).split(b'\0'):
 if not entry: continue
 meta,name=entry.split(b'\t',1);mode,kind,sha=meta.decode().split()
 assert kind=='blob' and mode in ('100644','100755')
 expected[name.decode('utf-8')]=sha
assert len(expected)==300
zpath=out/'Elektrik-EDU-R28-139d1a9-Tam-Urun.zip'
# Raw Git objects avoid Windows checkout/archive EOL transformations.
with zipfile.ZipFile(zpath,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
 for name,sha in sorted(expected.items()):
  b=git('cat-file','blob',sha)
  assert hashlib.sha1(('blob %d\0'%len(b)).encode()+b).hexdigest()==sha,name
  info=zipfile.ZipInfo(name,date_time=(2026,12,11,0,0,0))
  info.compress_type=zipfile.ZIP_DEFLATED
  info.external_attr=0o100644<<16
  z.writestr(info,b)
target=pathlib.Path(os.environ['RUNNER_TEMP'])/'Elektrik EDU R28'
target.mkdir()
manifest=[]
with zipfile.ZipFile(zpath) as z:
 assert z.testzip() is None
 names=[x.filename for x in z.infolist() if not x.is_dir()]
 assert len(names)==len(set(names))==len(expected) and set(names)==set(expected)
 for name in sorted(names):
  p=pathlib.PurePosixPath(name);assert not p.is_absolute() and '..' not in p.parts
  b=z.read(name);h=hashlib.sha1(('blob %d\0'%len(b)).encode()+b).hexdigest()
  assert h==expected[name],name
  dest=target.joinpath(*p.parts);dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(b)
  manifest.append(dict(path=name,bytes=len(b),gitBlob=h,sha256=hashlib.sha256(b).hexdigest()))
for item in manifest:
 assert hashlib.sha256((target/item['path']).read_bytes()).hexdigest()==item['sha256']
assert sum(x['bytes'] for x in manifest)==2111260
assert (target/'BASLAT.bat').exists() and (target/'index.html').exists()
b=zpath.read_bytes()
report=dict(base=base,tree=tree,archive=zpath.name,bytes=len(b),sha256=hashlib.sha256(b).hexdigest(),files=len(manifest),sourceBytes=sum(x['bytes'] for x in manifest),crc='PASS',gitBlobIdentity='300/300 PASS',restore='300/300 PASS',manifest=manifest)
(out/'source-manifest.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('EDU_R28_PACKAGE_RESULT '+json.dumps({k:v for k,v in report.items() if k!='manifest'}))
