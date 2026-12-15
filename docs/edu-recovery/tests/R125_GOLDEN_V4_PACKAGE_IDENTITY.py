import sys,pathlib,json,hashlib,subprocess
root=pathlib.Path(sys.argv[1]);out=pathlib.Path(sys.argv[2]);sha=lambda b:hashlib.sha256(b).hexdigest()
gitsha=lambda b:hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()
meta_bytes=b'{\n  "status": "TEST_ONLY_NOT_RELEASED",\n  "baseSha256": "2caad7c80947fa2f34b1d799ca299530b9296d7b9cf1d5c0c3c2d0359fcd4007",\n  "changes": {\n    "app/guided-engine/golden-shell.css": {\n      "gitBlob": "517d8e8a1717ae46d67e7accde5c4ce9b0a41fbf",\n      "sha256": "8c17d206d1e7ac700c117f95916a3ee4b7e49e7a4e4ed9493f397899a588aa4b"\n    },\n    "app/measurement/lesson.html": {\n      "gitBlob": "3ecc0e4df2d928a364c52f6bccbb58c08525ffd8",\n      "sha256": "6ca8e99df4b4e95405bbc64ead3601e7718b27ee8d1a0b1f3a436e198b70ac08"\n    },\n    "app/measurement/runtime.js": {\n      "gitBlob": "10d91e0a1eeda0c95ddb2daecee491b2c2a14c16",\n      "sha256": "7e1dfa7b29d9a0a624b852912e9af62bd6565e68a3fd0bfa756e91cc73ef8959"\n    },\n    "app/guided-engine/direct-camera.js": {\n      "gitBlob": "7a3482a32d2ab702f3ffb8d9495c399f08695ccc",\n      "sha256": "c651efc5226215cc8c10a9073752529e9be9fa241a641cf9a9dcd5532e12d8fc"\n    }\n  },\n  "scope": "Direct mouse and keyboard camera only; native acceptance NOT_RUN; first three reference lessons unchanged."\n}\n'
meta=json.loads(meta_bytes)
olds={'app/guided-engine/golden-shell.css': '1bca8fcefb67b886deebf2cb2c8464725c2fccb8', 'app/measurement/lesson.html': '4960682b255b87c696a9ddfb17fff9dafe8f03db', 'app/measurement/runtime.js': '3870c7a1251a7666b57d66c56f5868c6051a6388'}
for name,v in meta['changes'].items():
 p=root/name
 if name in olds: assert gitsha(p.read_bytes())==olds[name],name
 else: assert not p.exists(),name
 src={'app/measurement/runtime.js':'measurement-runtime.js','app/measurement/lesson.html':'measurement-lesson.html'}.get(name,p.name)
 b=subprocess.check_output(['git','cat-file','blob','HEAD:docs/edu-recovery/candidates/R125-GOLDEN-V4/'+src]);assert gitsha(b)==v['gitBlob'] and sha(b)==v['sha256'],name
 p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b)
(root/'R125_DIRECT_CAMERA_OVERLAY.json').write_bytes(meta_bytes)
files={p.relative_to(root).as_posix():sha(p.read_bytes()) for p in root.rglob('*') if p.is_file()}
assert len(files)==297,len(files)
canonical=sha(''.join(n+'\t'+files[n]+'\n' for n in sorted(files)).encode());assert canonical=='43b33a0947ca48631c9e56836c0a512ca8d59227874c27a2558ca84666d05387',canonical
(out/'v4-exact-package.json').write_text(json.dumps({'entries':len(files),'canonicalSha256':canonical,'files':files},indent=2),encoding='utf-8');print('V4_EXACT_PACKAGE='+canonical)
