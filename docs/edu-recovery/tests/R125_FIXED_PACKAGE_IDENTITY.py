import sys,pathlib,json,hashlib,subprocess
root=pathlib.Path(sys.argv[1]);out=pathlib.Path(sys.argv[2])
sha=lambda b:hashlib.sha256(b).hexdigest()
def files(): return {p.relative_to(root).as_posix():sha(p.read_bytes()) for p in root.rglob('*') if p.is_file()}
before=files()
assert len(before)==297
prefix='docs/edu-recovery/candidates/R125-FIXED/'
meta_bytes="{\n  \"baseline_sha256\": \"afb9ccda0b1c2c11847293aa3589c6061827ac8b8d81242230cfa5c8510c2a75\",\n  \"baseline_entries\": 297,\n  \"unchanged\": 294,\n  \"changed\": [\n    \"app/guided-audio/adapter.js\",\n    \"app/guided-engine/golden-shell.js\",\n    \"app/measurement/lesson.html\"\n  ],\n  \"added\": [\n    \"app/guided-engine/fixed-panel.js\",\n    \"app/guided-engine/fixed-viewport.css\",\n    \"app/guided-engine/transcript-focus.js\"\n  ],\n  \"voice_paths_unchanged\": [\n    \"app/voice/ATTRIBUTION.md\",\n    \"app/voice/LICENSE-Apache-2.0.txt\",\n    \"app/voice/index.html\",\n    \"app/voice/voice-batch.js\",\n    \"app/voice/voice-disk.js\",\n    \"app/voice/voice-folder.js\",\n    \"app/voice/voice-profiles.js\",\n    \"app/voice/voice-update.js\",\n    \"audio/9/temel-elektrik-elektronik/edu9-tee-4-7/local-7d5ec46ae4dbe574751a483a2fc112fb918e4a4daf103b2be72bf5f55e6e1db0.wav\",\n    \"audio/9/temel-elektrik-elektronik/edu9-tee-4-7/local-recording.js\",\n    \"audio/README.md\"\n  ],\n  \"syntax_pass\": [\n    \"app/guided-audio/adapter.js\",\n    \"app/guided-engine/golden-shell.js\",\n    \"app/guided-engine/fixed-panel.js\",\n    \"app/guided-engine/transcript-focus.js\"\n  ],\n  \"native\": \"BLOCKED_BY_ADMINISTRATOR\",\n  \"sentence_timing\": \"not supplied; paragraph only\",\n  \"delta_sha256\": {\n    \"app/guided-audio/adapter.js\": \"8cd62ad2c12397e1bdd220cd1591db273bb0b0de6b98c74ed3b7284089920443\",\n    \"app/guided-engine/golden-shell.js\": \"7a3d1ea99575fd617cf0c6ea781d494fff7b4b118491ba1ad2ad41757794f552\",\n    \"app/measurement/lesson.html\": \"e39ef637d98d3aa9c8763749d5702eaac09850b07b445be1d0cd918c4d99e85c\",\n    \"app/guided-engine/fixed-panel.js\": \"62141a434dcda35b78763ec7ea6dec35bcadc171c2587952e02b854c9d065459\",\n    \"app/guided-engine/fixed-viewport.css\": \"61cb14e596acf1ba0a862e1b12aad95bd2715aa80e78ecf5078124a0ed21ab78\",\n    \"app/guided-engine/transcript-focus.js\": \"00030aa9f318fdf47cb2ade3e90146c4bd3451080cd28626667099c045a92c9d\"\n  }\n}"
meta=json.loads(meta_bytes)
for name,h in meta['delta_sha256'].items():
 b=subprocess.check_output(['git','cat-file','blob','HEAD:'+prefix+name])
 assert sha(b)==h,name
 p=root/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b)
(root/'R125_FIXED_VIEWPORT_OVERLAY.json').write_bytes(meta_bytes.encode())
after=files()
assert len(after)==301
assert sum(after.get(k)==v for k,v in before.items())==294
assert all(after[k]==before[k] for k in meta['voice_paths_unchanged'])
canonical=sha(''.join(n+'\t'+after[n]+'\n' for n in sorted(after)).encode())
assert canonical=='88b642049fb1ebbe1e8362fd6298885cc79ef687c937880da81a60a9e573ae56',canonical
(out/'fixed-exact-package.json').write_text(json.dumps({'entries':301,'unchanged':294,'canonicalSha256':canonical,'files':after},indent=2),encoding='utf-8')
print('FIXED_EXACT_PACKAGE='+canonical)
