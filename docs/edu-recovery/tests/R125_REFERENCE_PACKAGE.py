import hashlib,json,pathlib,zipfile,sys,subprocess,os,shutil
repo=pathlib.Path.cwd(); root=pathlib.Path(os.environ['R125_APP']); out=pathlib.Path(os.environ['R125_EVIDENCE']); out.mkdir(parents=True,exist_ok=True)
original=pathlib.Path(sys.argv[1])
def sha(b): return hashlib.sha256(b).hexdigest()
def blob(b): return hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()
assert sha(original.read_bytes())=='cc0962a40408556ec1df4326ae36f97580b8b9ca42684fa264ba4420d099d37d'
with zipfile.ZipFile(original) as z:
 assert z.testzip() is None
 items={k:z.read(k) for k in z.namelist() if not k.endswith('/')}
assert len(items)==282
prefix=next(k[:-len('index.html')] for k in items if k.endswith('index.html') and k[:-len('index.html')]+'BASLAT.bat' in items)
overlay={}
for path,source,expected in [
 ('app/measurement/models.js','measurement-models.js','2acfa1235a242d08b985e656459e8b53aba27b12'),
 ('app/measurement/runtime.js','measurement-runtime.js','a9fb0326d96e22c7a496e554557311dc9d69e06f')]:
 p='docs/edu-recovery/candidates/R125-REFERENCE/'+source
 data=subprocess.check_output(['git','cat-file','blob','HEAD:'+p])
 assert blob(data)==expected,(p,blob(data))
 assert prefix+path in items
 overlay[path]={'old':blob(items[prefix+path]),'new':blob(data),'sha256':sha(data)}
 items[prefix+path]=data;(root/path).write_bytes(data)
files={p.relative_to(root).as_posix():p for p in root.rglob('*') if p.is_file()}
assert len(files)==282
for name,p in files.items(): assert p.read_bytes()==items[prefix+name],name
js=[p for p in files.values() if p.suffix in ('.js','.cjs')]
for p in js: subprocess.run(['node','--check',str(p)],check=True,capture_output=True)
manifest={'status':'TEST_ONLY_NOT_RELEASED','originalZipSha256':sha(original.read_bytes()),'candidate':'b277fa67a5af0e4fb0e73f4dcc42519bf4d91a6d','tree':'ba53f7210eb0e83e42bac5c1ddc2d50273502a7a','changedOnly':overlay,'unchangedOriginalEntries':280,'allJsSyntax':len(js),'note':'Original archive metadata retained as baseline only. This overlay manifest supersedes its source identity for the two files. Audio, Q2, ANA and full acceptance remain separate.'}
(root/'R125_REFERENCE_OVERLAY.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
path=out/'Elektrik_EDU_R125_REFERENCE_TEST_ONLY.zip'
with zipfile.ZipFile(path,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
 for p in sorted(root.rglob('*')):
  if p.is_file(): z.write(p,p.relative_to(root).as_posix())
with zipfile.ZipFile(path) as z:
 assert z.testzip() is None
 assert len(z.namelist())==283
 for name,p in files.items(): assert z.read(name)==p.read_bytes()
manifest.update({'packageSha256':sha(path.read_bytes()),'packageBytes':path.stat().st_size,'entries':283,'crc':'PASS'})
(out/'package.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
print('PACKAGE='+json.dumps(manifest))
