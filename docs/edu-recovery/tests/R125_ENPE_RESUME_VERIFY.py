import pathlib,zipfile,hashlib,json,wave,io,os,sys
root=pathlib.Path(os.environ['R125_EVIDENCE']);p=root/'R125_Enpe_Erkek4_Studio16_RESUMED_INTAKE.zip'
if not p.exists(): print('AUDIO_ARCHIVE=NOT_CREATED');sys.exit(0)
sha=lambda b:hashlib.sha256(b).hexdigest()
with zipfile.ZipFile(p) as z:
 assert z.testzip() is None
 m=json.loads(z.read('intake.json'))
 assert m['topicId']=='edu9-tee-4-7' and m['expected']==11
 mapping=json.loads(pathlib.Path('docs/edu-recovery/candidates/R125-VOICE/pronunciation.json').read_text(encoding='utf-8'))
 byid={x['id']:x for x in mapping['parts']}
 for c in m['clips']:
  b=z.read(c['id']+'.wav');assert sha(b)==c['sha256'];assert c['text']==byid[c['id']]['text'];assert c['profile']['speakerId']==435 and c['profile']['steps']==16
  with wave.open(io.BytesIO(b),'rb') as w: assert w.getframerate()==24000 and w.getnchannels()==1 and w.getsampwidth()==2
 assert sha(z.read('tee-4-7-1-1.wav'))=='c1414be430004bb91df15d930d4aa3ba5ab312cc17b700581a48c421ced3a844'
 assert len(m['clips'])==m['received']
 info={'received':m['received'],'expected':m['expected'],'firstClipPreserved':True,'archiveSha256':sha(p.read_bytes()),'bytes':p.stat().st_size,'crc':'PASS','durationSeconds':sum(x['duration'] for x in m['clips']),'naturalListening':'NOT_RUN'}
 (root/'audio-archive-verification.json').write_text(json.dumps(info,indent=2),encoding='utf-8');print('AUDIO_ARCHIVE='+json.dumps(info))
