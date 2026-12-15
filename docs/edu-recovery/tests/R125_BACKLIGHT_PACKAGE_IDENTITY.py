import sys,pathlib,json,hashlib,subprocess,shutil
root=pathlib.Path(sys.argv[1]); out=pathlib.Path(sys.argv[2]); old=root.parent/'old'
sha=lambda b:hashlib.sha256(b).hexdigest()
shutil.copytree(root,old)
metadata=json.loads("{\"status\":\"TEST_ONLY_NOT_RELEASED\",\"baselineSha256\":\"a41e6f946750dc88ef349b704c39121d5fc41158e277aaac8fc14ae62a509913\",\"candidate\":\"0ced4e2a6475173c6f7af09578187d9ffc01b7c3\",\"changes\":{\"app/measurement/models.js\":{\"oldBlob\":\"945433cdad825cb11f5102a67614f27abe9442f1\",\"newBlob\":\"000affb2c19ae35d4b1a0142b643c3419c8eb7a6\",\"sha256\":\"323456223fa158d3feb4b29c4892d8729e8f5ac758c0e43d3a8992077cc177fd\"},\"app/measurement/runtime.js\":{\"oldBlob\":\"0a7556547941d4be2cc709a28b46cd1305f245ad\",\"newBlob\":\"68eef1c1e1c9412d1c9d66046dd4537a1ef27f55\",\"sha256\":\"4fc2a88f532a990e65e883ceccb1c50bf490562a48962aa030945862a93f8adf\"},\"app/r28/pbr.js\":{\"oldBlob\":\"253860c57255f7f1ee63fef56db1522dac051a46\",\"newBlob\":\"35416cc0e52590068b1285fec83476b10d64ff03\",\"sha256\":\"613e6892c2e4ce07c1797e5ea1b812f5777ec9f050596f6ce52c44ec63725dc4\"}},\"unchangedEntries\":285,\"audioPreserved\":true,\"priorNativeScope\":\"previous baseline only\",\"newNative\":\"NOT_RUN\",\"physicalGpu\":\"NOT_RUN\",\"rights\":\"OPEN\",\"naturalListening\":\"NOT_RUN\",\"Q2\":\"OPEN\",\"ANA\":\"OPEN\"}")
b=(json.dumps(metadata,ensure_ascii=False,indent=2)+'\n').encode()
assert sha(b)=='bdc57d6dfe9d102f784efafe17b34e79f9c1808a4b509587996ae6aa2607f5d4'
(root/'R125_LCD_BACKLIGHT_OVERLAY.json').write_bytes(b)
for name,source in [('app/measurement/models.js','measurement-models.js'),('app/measurement/runtime.js','measurement-runtime.js'),('app/r28/pbr.js','pbr.js')]:
 m=metadata['changes'][name];p=root/name;oldbytes=p.read_bytes()
 assert hashlib.sha1(b'blob '+str(len(oldbytes)).encode()+b'\0'+oldbytes).hexdigest()==m['oldBlob']
 b=subprocess.check_output(['git','cat-file','blob','HEAD:docs/edu-recovery/candidates/R125-LCD-BACKLIGHT/'+source])
 assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==m['newBlob'] and sha(b)==m['sha256']
 p.write_bytes(b)
files={p.relative_to(root).as_posix():sha(p.read_bytes()) for p in root.rglob('*') if p.is_file()}
assert len(files)==289,len(files)
canonical=sha(''.join(n+'\t'+files[n]+'\n' for n in sorted(files)).encode())
assert canonical=='e33033cbcd0fa0af6db563ec41b8d6c2fe9d6363ee64ec95443a946addc713de',canonical
(out/'backlight-exact-package.json').write_text(json.dumps({'entries':len(files),'canonicalSha256':canonical,'files':files},indent=2),encoding='utf-8')
print('BACKLIGHT_EXACT_PACKAGE='+canonical)
